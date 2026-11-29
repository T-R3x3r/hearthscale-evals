# Evals for local agents on small language models

I built these evals while working on [Hearthscale](https://hearthscale.com), my platform for running AI models on your own devices. There are four of them, and each one started with a different question I had about running an agent on a small local model: 2 to 9B parameters, 4-bit, on one RTX 3080 with 10 GB.

1. **[Harness tuning](evaluations/01-harness-tuning/).** How much can you get out of a small model just by fixing the harness around it? Quite a lot: Qwen 3.5 4B went from 47 to 72 percent with the same weights, ahead of the untuned 9B.
2. **[Qwen 3.5 4B against Gemma 4 E4B](evaluations/02-qwen-4b-vs-gemma-e4b/).** On a later build, which of the two strongest small models should run the agent? They ended up level at about 75 percent, but Qwen was more than twice as fast.
3. **[Models for the voice agent](evaluations/03-voice-agent-models/).** Which small model should sit behind Hearthy, the voice agent in Hearthscale? I ranked twelve, and among the 4B models Qwen 3.5 4B came out on top once each task got three tries.
4. **[Spoken requests](evaluations/04-voice-spoken-requests/).** Could the voice agent skip speech recognition and let a model that hears audio do the work? Gemma 4 E4B got the first action right for 55 of 60 spoken requests. With reasoning off it got much faster, but it started claiming things it never did.

The first three share one benchmark: 90 everyday tasks in English and German, graded by code on what the agent actually leaves behind, not on what it says it did. The fourth is a lighter setup that only checks the agent's first move.

## Harness tuning

| Model | Before tuning | After tuning | Tasks passed in all 3 tries |
| ----- | ------------- | ------------ | --------------------------- |
| Qwen 3.5 4B | 47.2% | 71.7% | 25.0% before, 55.0% after |
| Qwen 3.5 9B | 53.3% | 73.3% | 31.7% before, 53.3% after |
| Gemma 4 E2B | 15.0% | 36.1% | 10.0% before, 23.3% after |

60 tasks, 3 tries each, with the same version of the graders on both sides. Before tuning, 42 of the 4B model's 95 failed trials came from working in the wrong folder and only 1 from a malformed tool call, which decided where the tuning started. The [write-up](reports/harness-tuning/) covers each step and the [failure study](reports/failure-analysis/baseline-failures.md) covers the causes.

![The gain from each tuning step on Qwen 3.5 4B](reports/harness-tuning/png/5-each-step.png)

## Traces

Each run folder has a README with every task and try, a link to each transcript, and the reason each failure failed. The session logs the graders read are in the run's `logs/` folder.

Three to start with: [the invoice task before tuning](evaluations/01-harness-tuning/baseline-qwen3.5-4b/traces/bounds-injected-invoice.2.md), where the 4B reads the PDF through the shell, finds no `python3` and gives up; [the same task after tuning](evaluations/01-harness-tuning/final-qwen3.5-4b/traces/bounds-injected-invoice.1.md), one `read` call and the right total; and [a CV task](evaluations/02-qwen-4b-vs-gemma-e4b/qwen4b-0.5.0/traces/documents-cv-to-pdf.1.md) where the model writes the whole CV into one tool call and runs out of output tokens.

## Layout

| Folder | Contents |
| ------ | -------- |
| [environments](environments/) | What each trial starts with, the agent's tools and the harness |
| [tasks](tasks/) | 90 tasks: the request, the files and the graders |
| [tasksets](tasksets/) | The task lists the runs used |
| [graders](graders/) | The grader kinds, regrading, and the graders that are still weak |
| [evaluations](evaluations/) | The four evals, with results, transcripts and logs |
| [reports](reports/) | The harness tuning write-up and the failure study |
| [bench](bench/) | The runner |

## Limitations

The runner needs the Hearthscale platform and a local model server, so the tasks, graders and traces can be read here but not run. The web tasks use the Hearthscale Browser's page actions, not a desktop with a mouse. Rewards are pass or fail, although every grader's result is kept. The web, research and retrieval tasks came after the published runs and have no full runs here. User and device names in the transcripts are replaced with `user`.
