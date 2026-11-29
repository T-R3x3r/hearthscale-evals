// Sends each request of requests.json to the owner's Server inside the captured request of Hearthy's agent: as
// text, or as audio in place of the words, and records the first action (tool call or answer) and its timing.
// It does not run the tools: each request is the first round of a turn.
//
//   node voice-run.mjs <captured request json> <out.jsonl> <model id> <text|audio|both> [trials]
import { appendFileSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';

const [capturedFile, out, model, modes = 'both', trialsArg = '3'] = process.argv.slice(2);
const trials = Number(trialsArg);
const PLACEHOLDER = 'What time is it?';
const require = createRequire('E:/Coding_Projects/Hearthscale/apps/desktop/package.json');
const { Entry } = require('@napi-rs/keyring');
const token = new Entry('hearthscale', 'inference-token').getPassword();
if (!token) throw new Error('no install token in the keychain');

const captured = JSON.parse(readFileSync(capturedFile, 'utf8'));
const requests = JSON.parse(readFileSync(join(import.meta.dirname, 'requests.json'), 'utf8'));

/** The captured body with the words of `request` as text, or with its audio where the words stood. */
function bodyFor(request, mode) {
  const body = structuredClone(captured);
  body.model = model;
  body.stream = true;
  body.stream_options = { include_usage: true };
  body.max_tokens = 768;
  if (process.env.REASONING) body.reasoning_effort = process.env.REASONING;
  const user = body.messages.findLast((m) => m.role === 'user');
  const parts = typeof user.content === 'string' ? [{ type: 'text', text: user.content }] : user.content;
  const at = parts.findIndex((p) => p.type === 'text' && p.text.includes(PLACEHOLDER));
  if (at < 0) throw new Error('the captured user message does not hold the placeholder');
  if (mode === 'text') {
    parts[at] = { ...parts[at], text: parts[at].text.replace(PLACEHOLDER, request.text) };
  } else {
    const [before, after] = parts[at].text.split(PLACEHOLDER);
    const audio = readFileSync(join(import.meta.dirname, 'audio', `${request.id}.wav`)).toString('base64');
    parts.splice(
      at,
      1,
      ...(before ? [{ type: 'text', text: before }] : []),
      { type: 'input_audio', input_audio: { data: audio, format: 'wav' } },
      ...(after ? [{ type: 'text', text: after }] : []),
    );
  }
  user.content = parts;
  return body;
}

async function send(body) {
  const started = performance.now();
  const res = await fetch('http://127.0.0.1:7283/v1/chat/completions', {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${token}` },
    body: JSON.stringify(body),
  });
  if (!res.ok) return { error: `${res.status} ${await res.text()}`, ms: performance.now() - started };
  const seen = { firstAny: null, firstVisible: null, reasoning: '', content: '', calls: [], usage: null, timings: null };
  const decoder = new TextDecoder();
  let buffer = '';
  for await (const chunk of res.body) {
    buffer += decoder.decode(chunk, { stream: true });
    let cut;
    while ((cut = buffer.indexOf('\n')) >= 0) {
      const line = buffer.slice(0, cut).trim();
      buffer = buffer.slice(cut + 1);
      if (!line.startsWith('data:')) continue;
      const data = line.slice(5).trim();
      if (data === '[DONE]') continue;
      let event;
      try {
        event = JSON.parse(data);
      } catch {
        continue;
      }
      if (event.error) return { error: JSON.stringify(event.error), ms: performance.now() - started };
      if (event.usage) seen.usage = event.usage;
      if (event.timings) seen.timings = event.timings;
      const delta = event.choices?.[0]?.delta ?? {};
      const now = performance.now() - started;
      if (delta.reasoning_content) {
        seen.reasoning += delta.reasoning_content;
        seen.firstAny ??= now;
      }
      if (delta.content) {
        seen.content += delta.content;
        seen.firstAny ??= now;
        seen.firstVisible ??= now;
      }
      for (const call of delta.tool_calls ?? []) {
        seen.firstAny ??= now;
        seen.firstVisible ??= now;
        const slot = (seen.calls[call.index ?? 0] ??= { name: '', arguments: '' });
        if (call.function?.name) slot.name += call.function.name;
        if (call.function?.arguments) slot.arguments += call.function.arguments;
      }
    }
  }
  return { ...seen, ms: performance.now() - started };
}

function grade(request, result) {
  if (result.error) return false;
  const { tool, answer, args } = request.expect;
  const calls = result.calls.filter((c) => c.name);
  const argsText = calls.map((c) => `${c.name} ${c.arguments}`).join(' ');
  const called = calls.length > 0 && (!args || new RegExp(args, 'i').test(argsText));
  const answered = calls.length === 0 && (!answer || new RegExp(answer, 'i').test(result.content));
  if (tool === true) return called;
  if (tool === false) return answered;
  return called || answered;
}

const modeList = modes === 'both' ? ['text', 'audio'] : [modes];
const warm = await send(bodyFor(requests[0], modeList[0]));
console.log(`warm-up: ${warm.error ?? `${Math.round(warm.ms)} ms`}`);
for (let trial = 1; trial <= trials; trial++) {
  for (const request of requests) {
    for (const mode of modeList) {
      const result = await send(bodyFor(request, mode));
      const pass = grade(request, result);
      const row = {
        model,
        mode,
        trial,
        id: request.id,
        lang: request.lang,
        words: request.text,
        pass,
        error: result.error,
        ms: Math.round(result.ms),
        firstAnyMs: result.firstAny && Math.round(result.firstAny),
        firstVisibleMs: result.firstVisible && Math.round(result.firstVisible),
        calls: result.calls,
        content: result.content,
        reasoningChars: result.reasoning?.length ?? 0,
        usage: result.usage,
        timings: result.timings,
      };
      appendFileSync(out, `${JSON.stringify(row)}\n`);
      const action = result.error
        ? `ERROR ${result.error.slice(0, 120)}`
        : result.calls.length
          ? result.calls.map((c) => `${c.name}(${c.arguments.slice(0, 90)})`).join('; ')
          : `says: ${result.content.replace(/\s+/g, ' ').slice(0, 90)}`;
      console.log(`${trial} ${request.id} ${mode.padEnd(5)} ${pass ? 'pass' : 'FAIL'} first ${row.firstVisibleMs ?? '-'} ms | ${action}`);
    }
  }
}
