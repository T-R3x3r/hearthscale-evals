// Prints the median prompt tokens of the first model request of each trial in
// a run's logs folder: node first-request.mjs <run>/logs
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const dir = process.argv[2];
const firsts = [];
for (const name of readdirSync(dir)) {
  if (!name.endsWith('.json')) continue;
  const log = JSON.parse(readFileSync(join(dir, name), 'utf8'));
  const entries = Array.isArray(log) ? log.flatMap((s) => s.entries ?? []) : log.entries ?? [];
  const msg = entries.find((e) => e.type === 'agent.message' && e.usage);
  const tokens = msg?.usage?.prompt ?? msg?.usage?.promptTokens ?? msg?.usage?.input;
  if (typeof tokens === 'number') firsts.push(tokens);
}
firsts.sort((a, b) => a - b);
const at = (q) => firsts[Math.floor(q * (firsts.length - 1))];
console.log(`${dir}: ${firsts.length} trials, first request min ${at(0)} median ${at(0.5)} max ${at(1)}`);
