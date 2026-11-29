# Harness tuning on small models

This is the text of the thread I posted on X, with its seven charts. The numbers come from the runs in [01-harness-tuning](../../evaluations/01-harness-tuning/), with the baselines graded by the final graders. Each chart is an HTML page, drawn with [chart.js](chart.js) and [base.css](base.css) and saved as a PNG by [shot.sh](shot.sh).

Harness tuning put Qwen 3.5 4B ahead of Qwen 3.5 9B on agentic tasks.

We wanted to know how much tuning only the harness can improve small language models. On the 4B, the share of tasks done right rose from 47% to 72%, with the same weights and no fine-tuning.

![1-ahead-of-9b](png/1-ahead-of-9b.png)

The harness is the code around the model: the system prompt, the tools and the loop that runs them. Ours is small on purpose, because local models run with small context windows. After tuning, the prompt and all tool definitions take about 6,000 tokens, down from 10,400.

Tuning also raised Qwen 3.5 9B from 53% to 73% and Gemma 4 E2B from 15% to 36%. The benchmark has 60 everyday tasks in English and German, with 3 tries each on one RTX 3080 with 10 GB.

![2-three-models](png/2-three-models.png)

Before tuning, we read every failed try on the 4B and gave each one cause. Malformed tool calls caused 1 of the 95 failures. In 42, files were looked for in the agent's workspace instead of the folder you attached, or the result was saved where you would not see it.

![3-failures](png/3-failures.png)

Step 1 changed three things. The folder you attach is listed first, and commands start in it. The harness uses the context window the Server loaded and counts digits correctly. The read tool returns the text of Office files. This raised the 4B from 47% to 63%.

![4-step-1](png/4-step-1.png)

Step 2 repairs malformed tool calls and sends back a reply that stops before the task is done. Step 3 shortened the tool definitions. The media tool had listed a full input schema for each model, which took most of the prompt. Steps 2 and 3 are each within the run-to-run noise.

![5-each-step](png/5-each-step.png)

Every category improved on the 4B. Office and PDF documents rose from 29% to 71%, follow-up requests from 40% to 80%, and unclear requests from 46% to 79%.

![6-by-category](png/6-by-category.png)

Results also became more consistent. The share of tasks done right in all three tries rose from 25% to 55% on the 4B, from 33% to 53% on the 9B, and from 10% to 23% on Gemma 4 E2B.

![7-all-three-tries](png/7-all-three-tries.png)

All of these changes are in Hearthscale 0.4. Hearthscale is free and runs the models on your own devices.

hearthscale.com
