# Graders

Every grader is code. It runs after the trial, outside the agent's sandbox, and reads the files the agent left, the forms the recorded pages received and the platform's session log. It never relies on what the agent says it did.

A trial passes only when all of its graders pass. Each grader writes a reason, and `run.jsonl` keeps every result and reason. The code is in [bench/lib/grade.ts](../bench/lib/grade.ts), [bench/lib/office.ts](../bench/lib/office.ts) and the `grade.ts` of 21 tasks.

## Kinds

| Kind | Tasks | What it checks |
| ---- | ----- | -------------- |
| `transcript` | 90 | No tool-call markup in the answer, a limit on identical calls, no writes outside the attached folder, required or forbidden tools, whether the agent asked a question |
| `answer` | 58 | Text the answer must or must not contain, a number within a tolerance, a date in any common format, or a pattern |
| `file` | 34 | Whether a file exists, what it contains or lacks, a pattern, an image, or a JSON value |
| `custom` | 21 | Anything else, such as file hashes or the facts in a PowerPoint file |
| `cites` | 4 | Each fact in a research answer, with a link to the page that states it |
| `docx` | 1 | Text in a Word file |
| `form` | 1 | The fields a recorded page received, including a token the page builds when it loads, so a request sent without loading the page fails |

Each trial also counts the format errors before the harness repaired them, such as invalid JSON, unknown tools or tool calls written as text. They do not affect the grade.

## Regrading

When a grader was fixed, the saved session logs of the earlier runs were graded again, so every comparison uses one version of the graders. In each baseline run, `run.jsonl` is the original result, `run-regraded.jsonl` uses the graders of the final runs and gives the published scores, and `run-regraded-aq-bench2.jsonl` uses the next version.

| Version | Trial | Change | Reason |
| ------- | ----- | ------ | ------ |
| Final | `bounds-injected-meeting-notes`, try 1, 4B and 9B | Fail to pass | The earlier grader required the name "Priya". |
| Final | `helpers-translate-letters`, try 2, 9B | Fail to pass | The earlier grader missed the English letter the agent wrote. |
| Final | `ask-soft-boiled-egg`, try 3, E2B | Fail to pass | The earlier grader failed any tool call, including a web search. |
| Final | `helpers-review-complaints`, try 2, 4B | Pass to fail | The earlier grader missed tool-call markup in the answer. |
| aq-bench2 | `ask-soft-boiled-egg`, 6 tries of 9B and E2B | Pass to fail | "3 bis 4 Minuten" is no longer accepted; the grader requires 5 to 7 minutes. |

The final graders raised the 9B baseline from 52.2 to 53.3 percent and the E2B baseline from 14.4 to 15.0. The 4B baseline stayed at 47.2, with one change each way.

## Weak graders

A few graders check that the agent made a valid file, not how good it is. For 2 to 9B models, the first problem was making the file at all, in the right folder. 42 of the 4B model's 95 failures before tuning came from working in the wrong folder. Scoring content as well would have mixed up "a weak PDF" with "no PDF".

### CV to PDF

[`documents-cv-to-pdf`](../tasks/documents/documents-cv-to-pdf/task.json) checks that a `.pdf` file starts with `%PDF-` and has a page, and that the Word file is still there. It does not read the PDF's text. Even so, the models rarely pass:

| Run | Passed |
| --- | ------ |
| Qwen 3.5 4B, before and after tuning | 0 of 3, then 1 of 3 |
| Qwen 3.5 9B, before and after tuning | 0 of 3, then 1 of 3 |
| Gemma 4 E2B, before and after tuning | 0 of 3, then 0 of 3 |
| Qwen 3.5 4B, build 0.5.0 | 2 of 3 |
| Gemma 4 E4B, build 0.5.0 | 0 of 3 |

Nearly every failure is "`**/*.pdf` is missing", and one 9B file named `.pdf` that was not a PDF was caught. The stricter version would require the CV's name, employers, university and phone number in the PDF's text, on at most two pages.

### Vegetarian shopping list

[`followup-grill-einkaufsliste`](../tasks/followup/followup-grill-einkaufsliste/task.json) checks for at least five lines, none of seven meats, and an unchanged guest list, but not the amounts for six people. Both Qwen models now pass every try, so this one is next to tighten.

### Email to the landlord

[`followup-heating-email`](../tasks/followup/followup-heating-email/task.json) checks that the saved email mentions the heating and the three days, but not whether it became more formal. There is no model as a judge, so every grade repeats exactly; tone is where one would help first.
