# Evaluations

Four evals, each answering its own question. Each folder inside them is one run: one model, one taskset, one build. [LEDGER.md](LEDGER.md) lists all 217 runs made during this work; the ones below are included.

## Run folders

```
<run>/
  README.md     every task and try, linked to its transcript, and why each failure failed
  run.jsonl     the run's header, then one line per trial
  report.html   pass rate with a bootstrap interval, categories, format errors and cost
  traces/       a readable transcript per trial, <task>.<try>.md
  logs/         the session log per trial, which the graders read
```

The header records the model file, quantization and context window, the platform commit, the app and Server versions, and the computer. Each trial line records the grader results and reasons, turns, tool calls, tokens, first-token times and format errors.

## 01 Harness tuning

How far can changes to the harness alone take a small model? Qwen 3.5 4B, Qwen 3.5 9B and Gemma 4 E2B with the Ash agent on [full-60](../tasksets/full-60.json), 3 tries each. Baselines on 11 November 2026 at commit `49547c4`, final runs on 12 November at `dbe97c2`.

| Model | File | Before tuning | After tuning | Tasks passed in all 3 tries |
| ----- | ---- | ------------- | ------------ | --------------------------- |
| Qwen 3.5 4B | Q4_K_M | 47.2% | 71.7% | 25.0% before, 55.0% after |
| Qwen 3.5 9B | Q4_K_M | 53.3% | 73.3% | 31.7% before, 53.3% after |
| Gemma 4 E2B | QAT Q4_0 | 15.0% | 36.1% | 10.0% before, 23.3% after |

The scores before tuning come from `run-regraded.jsonl` (see [regrading](../graders/README.md#regrading)). On the 4B, documents rose from 29 to 71 percent, follow-ups from 40 to 80, unclear requests from 46 to 79, Python from 29 to 57, and finding files only from 25 to 42.

## 02 Qwen 3.5 4B against Gemma 4 E4B

How do the two strongest small models compare on a later build? The same 60 tasks on Ash 6.3.0 and Server 0.5.0, 17 November 2026.

| Model | Pass rate | Tasks passed in all 3 tries | Median time per trial |
| ----- | --------- | --------------------------- | --------------------- |
| Qwen 3.5 4B | 75.0% | 51.7% | 12.4 s |
| Gemma 4 E4B | 75.6% | 56.7% | 27.7 s |

Level on quality; Qwen takes less than half the time.

## 03 Models for the voice agent

Which small model works best behind the voice agent? The Hearthy voice agent on [voice-agent-20](../tasksets/voice-agent-20.json), 17 and 18 November. Ten models got one try per task, then the best four got three.

| Model | One try | Three tries |
| ----- | ------- | ----------- |
| Agents-A1 4B (InternScience) | 85% | 68.3% |
| Qwen 3.5 4B | 65% | 73.3% |
| NeoHorse 1 4B (TokenRhythm) | 70% | 66.7% |
| Qwen3.8 4B distill (empero-ai) | 70% | 63.3% |
| LFM3 1.7B | 70% | |
| Nanbeige 4.2 3B | 65% | |
| QwenPaw Flash 4B | 50% | |
| Nemotron 3 Nano 4B | 45% | |
| Qwen 3.5 2B | 25% | |
| QClaw 4B | 10% | |

NeoHorse 1 9B passed 90 percent with one try and 77.5 with two; Qwen 3.5 9B passed 75 with one. Agents-A1 led with one try and fell to second with three, which is why one try is not enough to rank models.

## 04 Spoken requests

Can a model that hears audio drive the voice agent without speech recognition? The 20 requests of [spoken-20](../tasksets/spoken-20.json), 3 tries each, graded on the first action only.

| Setup | Correct first action | First visible word, median | Slowest 10 percent |
| ----- | -------------------- | -------------------------- | ------------------ |
| Gemma 4 E4B, audio | 55 of 60 | 1.19 s | 2.35 s |
| Gemma 4 E4B, same request as text | 51 of 60 | 1.29 s | 2.21 s |
| Qwen 3.5 4B, text | 56 of 60 | 0.51 s | 0.72 s |
| Gemma 4 E4B, audio, reasoning off | 26 of 40 | 0.21 s | 0.25 s |

Gemma understood speech as well as text and answered in the language it heard. With reasoning off it was fast but unreliable: it said "A reminder is set for 8 AM tomorrow" without calling the tool, said it could not check disk space despite having a shell, and answered German in English. The grader checks the tool call, so the false claim fails.
