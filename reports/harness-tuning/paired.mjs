// Prints pass@1 of two benchmark runs and their paired difference over tasks,
// with a 95 % bootstrap interval: node paired.mjs <a/run.jsonl> <b/run.jsonl>
import { readFileSync } from 'node:fs';

function rates(path) {
  const by = new Map();
  for (const line of readFileSync(path, 'utf8').split('\n')) {
    if (!line.trim()) continue;
    const r = JSON.parse(line);
    if (r.kind !== 'trial' || r.notRun || r.variant) continue;
    const t = by.get(r.task) ?? { pass: 0, n: 0 };
    t.n += 1;
    if (r.pass) t.pass += 1;
    by.set(r.task, t);
  }
  return new Map([...by].map(([k, v]) => [k, v.pass / v.n]));
}

const [a, b] = process.argv.slice(2).map(rates);
const tasks = [...a.keys()].filter((k) => b.has(k));
const mean = (xs) => xs.reduce((s, x) => s + x, 0) / xs.length;
const diffs = tasks.map((k) => b.get(k) - a.get(k));
let seed = 7;
const rand = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
const boots = [];
for (let i = 0; i < 10000; i++) boots.push(mean(tasks.map(() => diffs[Math.floor(rand() * diffs.length)])));
boots.sort((x, y) => x - y);
const pct = (x) => (100 * x).toFixed(1);
console.log(`tasks ${tasks.length}  A ${pct(mean(tasks.map((k) => a.get(k))))}  B ${pct(mean(tasks.map((k) => b.get(k))))}  B-A ${pct(mean(diffs))} (${pct(boots[250])} to ${pct(boots[9750])})`);
