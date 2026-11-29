// An OpenAI-compatible endpoint that lists one model, writes the body of each chat completion it is sent to
// captured/<n>.json, and answers "OK." so that the turn ends.
//
//   node capture.mjs [port]
import { mkdirSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { join } from 'node:path';

const port = Number(process.argv[2] ?? 8799);
const folder = join(import.meta.dirname, 'captured');
mkdirSync(folder, { recursive: true });
let count = 0;

createServer((req, res) => {
  let body = '';
  req.on('data', (chunk) => (body += chunk));
  req.on('end', () => {
    if (req.method === 'GET' && req.url.endsWith('/models')) {
      res.writeHead(200, { 'content-type': 'application/json' });
      res.end(JSON.stringify({ object: 'list', data: [{ id: 'capture', object: 'model', owned_by: 'capture' }] }));
      return;
    }
    if (req.method === 'POST' && req.url.endsWith('/chat/completions')) {
      count += 1;
      writeFileSync(join(folder, `${count}.json`), body);
      console.log(`captured ${count}: ${body.length} bytes`);
      const request = JSON.parse(body);
      const chunk = (delta, finish) =>
        `data: ${JSON.stringify({ id: `c${count}`, object: 'chat.completion.chunk', created: 0, model: 'capture', choices: [{ index: 0, delta, finish_reason: finish }] })}\n\n`;
      if (request.stream) {
        res.writeHead(200, { 'content-type': 'text/event-stream' });
        res.write(chunk({ role: 'assistant', content: 'OK.' }, null));
        res.write(chunk({}, 'stop'));
        res.write(`data: ${JSON.stringify({ id: `c${count}`, object: 'chat.completion.chunk', created: 0, model: 'capture', choices: [], usage: { prompt_tokens: 1, completion_tokens: 1, total_tokens: 2 } })}\n\n`);
        res.end('data: [DONE]\n\n');
      } else {
        res.writeHead(200, { 'content-type': 'application/json' });
        res.end(JSON.stringify({ id: `c${count}`, object: 'chat.completion', created: 0, model: 'capture', choices: [{ index: 0, message: { role: 'assistant', content: 'OK.' }, finish_reason: 'stop' }], usage: { prompt_tokens: 1, completion_tokens: 1, total_tokens: 2 } }));
      }
      return;
    }
    console.log(`not served: ${req.method} ${req.url}`);
    res.writeHead(404);
    res.end();
  });
}).listen(port, '127.0.0.1', () => console.log(`capture on 127.0.0.1:${port}`));
