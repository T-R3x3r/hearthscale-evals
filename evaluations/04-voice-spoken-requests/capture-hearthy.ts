// Starts a scratch platform of the Hearthy core build with the bench's home tree, links Hearthy, points its chat
// at the capture endpoint on 127.0.0.1:8799 as an OpenAI-compatible provider, sends one message and waits until
// the capture endpoint holds a request. The endpoint must already run (node capture.mjs).
//
//   node --experimental-transform-types capture-hearthy.ts
import { cp, mkdir, readdir, rm } from 'node:fs/promises';
import { join } from 'node:path';
import { startDaemon } from 'file:///E:/Coding_Worktrees/hearthy-core/tools/bench/lib/daemon.ts';

const HEARTHY = 'E:\\Coding_Projects\\hearthscale-hearthy';
const BENCH_HOME = 'E:\\Coding_Worktrees\\hearthy-core\\tools\\bench\\home';
const captured = join(import.meta.dirname, 'captured');
const base = `C:\\hs-bench\\voice-capture-${Date.now()}`;
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

await mkdir(base, { recursive: true });
await cp(BENCH_HOME, join(base, 'home'), { recursive: true });
const daemon = await startDaemon(base, false);
try {
  const provider = await daemon.client.providers.create({
    kind: 'openai-compatible',
    label: 'Capture',
    baseUrl: 'http://127.0.0.1:8799/v1',
    contextTokens: 131072,
    tools: true,
    vision: true,
  } as never);
  console.log('provider', JSON.stringify(provider).slice(0, 300));

  const linking = daemon.client.apps.dev(HEARTHY);
  const end = Date.now() + 30_000;
  for (;;) {
    const card = (await daemon.client.asks.list()).find((a) => a.kind === 'app.dev');
    if (card) {
      await daemon.client.asks.answer(card.id, { allow: true, option: 'yes' });
      break;
    }
    if (Date.now() > end) throw new Error('no link card');
    await sleep(100);
  }
  await linking;

  console.log('check', JSON.stringify(await daemon.client.providers.check('capture')).slice(0, 400));
  const all = JSON.stringify(await daemon.client.models.list());
  console.log('capture ids in models.list:', [...new Set(all.match(/"[^"]*capture[^"]*"/gi) ?? [])].join(' '));
  const cardId = 'capture/capture';
  console.log('card', cardId);
  await daemon.client.levels.set('hearthy', 'skip' as never);
  await daemon.client.models.setAppCard('hearthy', 'chat', cardId);

  const session = (await daemon.client.sessions.create({ app: 'hearthy' } as never)).id;
  console.log('session', session);
  await daemon.client.sessions.post(session, { type: 'user.message', parts: [{ kind: 'text', text: 'What time is it?' }] } as never);
  await sleep(8_000);
  for (const entry of await daemon.client.sessions.entries(session))
    console.log('entry', entry.type, JSON.stringify(entry).slice(0, 300));
  console.log('daemon output tail:', daemon.output.join('').split('\n').filter((l) => /error|warn|refus|fail|capture|provider/i.test(l)).slice(-15).join('\n'));
  const until = Date.now() + 60_000;
  while (Date.now() < until && (await readdir(captured)).length === 0) await sleep(500);
  await sleep(5_000);
  console.log('captured files', (await readdir(captured)).join(', '));
} finally {
  await daemon.stop();
  await rm(base, { recursive: true, force: true }).catch(() => {});
}
