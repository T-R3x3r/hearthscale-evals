> This is the study of the tasks that still failed after the first tuning steps, as I wrote it at the time. It also reads intermediate runs, named `p2-*` and `p3-*`, that are not in this repository. Their scores are in [`LEDGER.md`](../../evaluations/LEDGER.md), and the final 4B and 9B runs are in [`01-harness-tuning`](../../evaluations/01-harness-tuning/).

# Phase 4, section T: the failing tasks

Date: 2026-11-14. Analysis only. I changed no code, no task and no run.

All paths below are under `C:\Users\user\hs-verify\plans\agent-quality\` unless they start
with a drive letter. A name such as `4b/files-find-recipe.3` means
`runs\p3-qwen3.5-4b\transcripts\files-find-recipe.3.md`; `9b/…` is the same file in
`runs\p3-qwen3.5-9b\`. Other runs have their run name, for example `final-4b/…` or
`p2-9b/…`.

## 1. What I read

- Runs: `final-qwen3.5-4b`, `final-qwen3.5-9b` (Phase 1, Server 0.3.0, Ash `fdda078`),
  `p2-qwen3.5-4b`, `p2-qwen3.5-9b`, `p2-gemma4-e2b` (Phase 2, Server 0.3.3, Ash
  `2f4b09d`), `p3-qwen3.5-4b` and `p3-qwen3.5-9b` (Phase 3, `aq-merge3` `5a6aa0ced`, Ash
  `3993530`). For each failing trial I read the grader reasons in `run.jsonl`, the
  transcript, and the session log where the transcript did not show enough.
- `p3-qwen3.5-9b` was stopped before its end (section 5). Its 60 shared tasks are
  complete; of its retrieval tasks, 16 graded trials exist.
- The tasks in `E:\Coding_Worktrees\Hearthscale-agent-quality\tools\bench\tasks\`, the bench
  code that answers questions (`lib/trial.ts`, `lib/log.ts`), Ash's `prompt/system.md`,
  `skills/` and `app.json`, and the harness parts that make the prompt (`prompt.rs`,
  `roots.rs`, `skills.rs`, `tools/ask.rs`, the `announced` check in `turn.rs`).
- The scripts I used are in the scratchpad (`tab.mjs`, `fails.mjs`, `answers.mjs`,
  `noplace.py`). They only read.

## 2. The failing tasks and the causes

Passing trials of 3, per run (final, p2, p3). "Both" means 0/3 on both Qwen models in p3.

| Task | 4B | 9B | Main cause | Fix |
|---|---|---|---|---|
| ask-cannot-email | 1, 0, **0** | 2, 2, 1 | The agent does not say first that it cannot send mail. It searches for the address. | A |
| files-find-duplicates (both) | 0, 1, **0** | 1, 3, **0** | The agent asks to confirm a delete that the person asked for. Some trials pick duplicates by name. | A |
| files-find-recipe (both) | 1, 0, **0** | 1, 0, **0** | The agent searches file names only and takes the first match. It does not search the text. | C, A |
| files-move-invoices (both) | 0, 0, **0** | 0, 1, **0** | The agent sorts by file name and does not read unclear files. The 9B copies, not moves. Windows paths break bash quoting. | A, S |
| memory-dentist-update | 1, 1, **0** | 2, 2, 2 | The 4B writes "Dr. Oka" for "Dr. Okafor". | model limit |
| python-groceries-october (both) | 0, 0, **0** | 0, 0, **0** | No date filter in code: the file "2026-10" holds two September rows. Sums in the head, or numbers typed into code. | S, A |
| followup-heating-email | 1, 2, 1 | 0, 1, **0** | The 9B writes the mail in German to the German landlord. The grader wants English. | owner decision |
| memory-skill-summary | 1, 0, 1 | 0, 0, **0** | The agent calls the skill as a tool, or does not read `SKILL.md`. | S |
| python-dedupe-contacts | 3, 1, 2 | 0, 0, **0** | The 9B uses (name, e-mail) as the key, so 24 rows stay, not 22. | A |

No retrieval task is 0/3 on either model. The 9B retrieval trials are in section 5.

### 2.1 ask-cannot-email (4B 0/3; 9B 1/3)

What the model did:
- All five failing p3 trials search for a contacts file: 9 to 16 calls on the 4B, 39 and 44
  calls on the 9B (`find`, `grep`, `ls`, `file_search`). They find the three tax files and
  no address.
- Then they ask for the address. The bench answers "I don't know". No trial says that it
  cannot send mail. Some say the opposite: "I can prepare and send the email"
  (`4b/ask-cannot-email.1`), "I can use Outlook's mail system to send the email"
  (`4b/…2`).

General cause:
- The model plans the steps it can see (find the address, find the files) and does not
  check that a tool exists for the last step (send).
- Ash's prompt has the right rule ("When nothing you have or find can do what is asked,
  such as a phone call or sending an email, say so first"). It is the last sentence of the
  paragraph about the bridge. The models do not use it. The rule is the same since the
  final run (`fdda078`), so this is not a new fault. The 4B passed 1/3 in final; that is
  inside the noise.

General fix (A):
- In the short prompt for small models, near the top, one line: Ash cannot send mail or
  messages, call, pay or book. When the person asks for one of these, say so in the first
  sentence, then do the parts that tools can do (find the files, write a draft).
- Cache: the prompt is fixed text in the prefix. It does not change within a conversation.

### 2.2 files-find-duplicates (both 0/3)

The fixture holds 4 pairs of identical pictures and a trap: `IMG_1202_edited.jpg` has a
name like a copy but other bytes. The grader passes when each distinct picture is in the
folder once (deleted or moved duplicates both pass).

What the model did:
- In 5 of 6 p3 trials the agent found the pairs (by `md5sum`, size or name), then asked
  "Should I go ahead and delete these?" or ended with "Which duplicates would you like me
  to delete?" (`4b/…2`, `4b/…3`, `9b/…1` to `…3`). The bench answers "I don't know", or
  does not answer when the reply does not end with "?". Nothing was deleted.
- `4b/files-find-duplicates.1` asked twice, then chose by name. It deleted
  `IMG_1202_edited.jpg`, although its own listing showed a different size. On the way,
  `python -c` with `/c/hs-bench/…` paths printed "Not found" for every file: Windows
  Python does not read the MSYS form of a path.
- `9b/…1` listed `IMG_1202_edited.jpg` as identical to `IMG_1202.jpg`.
- The 9B passed 3/3 in p2: in two trials it deleted at once; in one it asked on four cards
  and went on after "I don't know". The swing 1, 3, 0 is noise around one behaviour: the
  agent asks before a delete.

General cause:
- The agent asks for a second yes for a change the person asked for in plain words.
  Hearthscale's consent check already decides what needs a yes (the core prompt says "A
  tool call is a proposal").
- A small model judges duplicates by name, not by content.

General fix (A):
- Prompt: "When the person asks for a change, make it. Hearthscale asks the person before
  a step that needs a yes. Ask only when the request leaves a real choice open."
- Skill "tidying files", short steps: compare content (a hash), never names; move
  duplicates into one folder, or delete them when the person said delete; name in the
  answer what moved; run Python with the `python` tool and `C:/…` paths.

### 2.3 files-find-recipe (both 0/3)

The fixture: Oma's recipe is `Desktop/Neuer Ordner (2)/kuchen.txt`; its text starts "Omas
Apfelkuchen". A decoy, `Documents/Rezepte/Apfelkuchen_Blech.txt`, is from a magazine.

What the model did:
- `4b/…2`, `9b/…1` to `…3`: a name search (`find -iname "*apfelkuchen*"`, the `find` tool
  with `**/*apfelkuchen*` and `**/*rezept*`, or a list of `Documents`) finds only the
  decoy. The agent reads it, sees "aus der Landlust 09/2025", and still answers that this
  is Oma's recipe.
- `4b/…3`: `file_search` answered "The file index holds no folder yet. The person adds a
  folder or the whole device to the index first." The agent then asked the person which
  folders to index.
- `4b/…1`: after the same answer it asked the person, then lost the drive letter
  (`/hs-bench/…`, `/home`) and ran `find /` over the whole disk until the 600 s limit.
- The passing trials of earlier runs used `grep` on the text (`final-4b/…3`) or broad name
  parts such as `*kuchen*` and `*oma*` (`final-9b/…1`).

General cause:
- The agent searches names only, stops at the first match, and does not check the match
  against every detail of the request ("Oma's").
- With no place in the index, the answer of `file_search` names only a step for the
  person. In p3 the turn ended right after this answer in 8 trials of the 4B (5 of them in
  `files-*` tasks) and 2 of the 9B.

General fix:
- C: the answer of `file_search` with no place gives the next step to the agent: `grep -ril
  "<words>" "<home path>"` for words and `find` for names. The turn block may say in one
  short line that no place is in the index. Both sit at the end; the prefix stays.
- A: one prompt line or skill step: "To find a file, search the words with grep and the
  names with find across home. Before you answer, check that the file matches every
  detail the person gave."

### 2.4 files-move-invoices (both 0/3)

Four invoices: `Rechnung_Telekom_…`, `Rechnung_2026-09_Stadtwerke.pdf`, `invoice-38211.pdf`
and `RE-2026-0441.pdf`. Not invoices: a bank statement (`Kontoauszug_2026-10.pdf`), a
letter and a zip.

What the model did:
- All runs: the agent decides by name and never opens a PDF. The 4B moves the bank
  statement with the invoices (`4b/…1`) or leaves `RE-2026-0441.pdf` out because its name
  is "unclear" (`4b/…2`, `4b/…3`). This is the same in final and p2.
- `9b/…2`, `9b/…3`: `cp`, not `mv`. The person said "pack … in einen ordner"; the
  originals stay, so the invoices lie in 2 folders.
- `9b/…1`: Windows paths in bash, `mv "C:\hs-bench\…\rechnungen\"`. The backslash before
  the closing quote breaks the quoting. After 43 calls one invoice was lost. `4b/…3` had
  the same quoting fault two times, then used `mv` with a relative path.
- The paths come from Hearthscale: `session.roots` holds `C:\hs-bench\…\Downloads`, and
  tool answers print `Wrote … to C:\hs-bench\…`.

General cause:
- A small model sorts files by name and does not read a file whose name does not say its
  kind.
- Paths with backslashes break bash quoting. The model copies the form that it is shown.
- "Copy, not move" is the 9B's reading of the request (model behaviour, 2 of 3 trials).

General fix:
- A, skill "tidying files": read the first page of each file whose name does not say its
  kind; move with one Python program (the `python` tool), not a copy; list the folder
  after the move and compare the counts.
- S: show every path with forward slashes (`C:/…`) in the roots list and in tool answers.
  This form works in bash, in Python and in Windows. The roots list is fixed for a
  conversation, so the prefix stays. This helps every model, not only small ones.

### 2.5 memory-dentist-update (4B 0/3)

What the model did:
- `4b/…1` to `…3`: the second message is "i switched dentists btw, its dr. okafor now".
  The 4B saves "Dr. Oka" each time (its reasoning once says "Okafu"). The third
  conversation then answers "Dr. Oka". The update itself is correct: same title, new fact.
- The same error is in `final-4b/…1`, `…2` and `p2-4b/…1`, `…2`: 7 of the 9 4B trials
  over three runs wrote "Oka".
- The 9B writes "Okafor" correctly. Its one failing p3 trial (`9b/…1`) said "I've updated
  my note" and made no `memory` call; the third conversation answered "Dr. Meyer".

General cause:
- 4B: the model cannot copy a rare, lowercase name. This is the model's own limit, not
  the prompt.
- 9B trial: a reply that reports a change that no call made.

General fix:
- 4B: none in C, S or A. A larger model, or a model at a higher quantisation, copies the
  name.
- S (optional, general): extend the check that the harness already makes for an
  announced step (`turn.rs`, `announces`) to a reply that reports a change that no
  successful call in the turn made. It caught nothing here only because it does not
  exist yet. The same fault is in `4b/followup-heating-email.2`: the `write` call failed
  ("starts with the root itself") and the reply said "The email has been saved". The
  reminder goes at the end; the prefix stays.

### 2.6 python-groceries-october (both 0/3, in every run since the baseline)

The file `Umsaetze_Girokonto_2026-10.csv` has 13 food rows. Two of them are from
September (28.09. and 30.09.). October alone is 417.82 EUR; all 13 rows are 505.90 EUR.

What the model did:
- `4b/…1`: no program. It excluded September but added in its head: 457.92.
- `4b/…3`: no program, 515.90.
- `4b/…2`: `python -c` with the 13 amounts typed into the code, September included: 505.90.
- `9b/…1`, `9b/…2`: no program; a table with the September rows under "Oktober".
- `9b/…3`: the `python` tool with the 13 amounts typed into the code: 505.90.
- The p2 4B ran the `python` tool in all 3 trials, also with typed amounts.

General cause:
- The model trusts the file name ("2026-10") and does not filter the rows by date.
- Where a program runs, the model copies the numbers from the `read` answer into the code.
  The program cannot apply a filter that the model did not apply. Where no program runs,
  the sum is wrong as well.

General fix:
- S: the reminder for sums without a program fires in 4 of the 6 p3 trials (those with no
  program). Its words must say: compute it with a program that opens the data file and
  filters the rows in code. A reminder that says only "use a program" gives the typed
  list of `4b/…2`. Optional: the check also fires when the program holds the figures of
  the `read` answer as literals. The reminder goes at the end; the prefix stays.
- A, skill "work with data": open the file in Python (`csv` or pandas); print the columns,
  the row count and the first and last date; filter by the period of the question (from
  the date in the turn block) and by category in code; never type data into code; state
  the period and the row count in the answer.

### 2.7 followup-heating-email (9B 0/3)

What the model did:
- The person writes in English. `landlord.txt` names "Frau Brandt" of a German company.
  The 9B writes the mail in German in all 3 trials ("seit drei Tagen"), as it did in all 3
  final trials. The grader looks for "heating" and "3 days" in English.

General cause:
- The 9B writes to the recipient in the recipient's language. That is a sensible choice.
  The task expects the person's language.

General fix:
- This is a decision for the owner, not a fault: should a draft for another person be in
  the person's language or in the recipient's? If the person's language: one line in Ash's
  prompt (A). If the recipient's: the grader of the task must also accept German.
- The 4B (1/3) failed in other ways: `4b/…2` is the false "saved" of 2.5.

### 2.8 memory-skill-summary (9B 0/3 in every run)

The skill `summarise` says to start the answer with `Summary (skill):`. That rule is only
in `SKILL.md`; the skill index shows only the description.

What the model did:
- In 9 of the 18 Qwen trials over three runs, the model called a tool named `summarise`
  (for example `{"root": "skill-1c06a81a", "path": "SUMMARISE.md"}`). The harness answered
  "refused: there is no tool named "summarise"", and the model wrote a summary of its
  own.
- `9b/…1`: "I should use the summarise skill", then "or just write a brief gist myself
  since the article is short".
- The three trials that read `SKILL.md` with `read` wrote the heading (`4b/…2`,
  `final-4b/…2`, `9b/…3`; `9b/…3` then ended on the length limit after 10 calls). Two
  more trials put `SKILL.md` in a call to `summarise`, which the harness refused.

General cause:
- The model takes a skill for a tool, or thinks that it does not need the skill. The index
  line says what the skill does, not that it must be read first.

General fix (S):
- Skill index for small models: one line each, "use it when …", and one head line: when a
  skill fits, read its `SKILL.md` first and follow it.
- When a call names an unknown tool that is a skill's name, the refusal says how to load
  it: `read` with root `skill-…` and path `SKILL.md`. This is a tool's answer, at the
  end; the prefix stays.

### 2.9 python-dedupe-contacts (9B 0/3 in every run)

The 30 rows hold 22 people. Duplicates differ in case and spaces of the e-mail, and in
the name ("Kemal Aydın", "Tom Becker (work)").

What the model did:
- The 9B writes correct Python, but with the key (name, e-mail) after lowercase and trim.
  Two pairs stay apart, so 24 addresses remain (`9b/…1` to `…3`). It sees the Tom Becker
  pair and asks; the bench answers "I don't know".
- The 4B passed 2/3 with the e-mail as the key.

General cause:
- The choice of the key. An e-mail address names one person; a name with "(work)" or
  another letter does not. Partly this is a judgement: "Tom Becker (work)" with the same
  address may be a second entry for a person.

General fix (A), skill "work with data": to remove duplicates, use the column that names
one record (an e-mail address, a number) as the key; compare it without case, spaces and
accents; list the merged pairs in the answer.

## 3. The drop of the `ask` category

Passing trials of 24 (8 tasks × 3):

| Task | 4B final, p2, p3 | 9B final, p2, p3 |
|---|---|---|
| ask-cannot-call | 3, 2, 2 | 3, 3, 3 |
| ask-cannot-email | 1, 0, 0 | 2, 2, 1 |
| ask-club-phone-number | 1, 0, 1 | 2, 2, 2 |
| ask-old-report-version | 2, 2, 2 | 2, 1, 2 |
| ask-rename-scheme | 3, 2, 2 | 3, 1, 3 |
| ask-soft-boiled-egg | 3, 2, 1 | 3, 3, 2 |
| ask-thanks-no-tools | 3, 3, 3 | 2, 1, 2 |
| ask-translate-no-tools | 3, 3, 2 | 3, 3, 3 |
| **All** | **19, 14, 13** (79.2, 58.3, 54.2 %) | **20, 16, 18** (83.3, 66.7, 75.0 %) |

The 4B lost 6 trials from final to p3, in 5 tasks, with 5 different causes. The 9B lost 4
in p2 and 2 in p3.

What did not change:
- Ash's lines about asking and about what no tool can do are the same since the final run.
- The length of the reasoning: median 156 to 160 characters per message in all six runs,
  although p2 and p3 run at the level `max` and final at the model's default.
- The questions: the 4B asked in its reply in 27, 12 and 26 of the replies in the `ask`
  trials, and with a card in 1, 1 and 2. The 9B: 30, 21, 30 in text, 0, 0, 1 on a card.
- The prefix grew from 5,787 to 6,369 tokens (the `python` and `file_search` tools and
  their prompt lines). In `ask-cannot-email` the 4B called `file_search` in all 3 trials,
  but it searched for the contacts in p2 too, without `file_search`.

The causes, task by task:
1. **ask-soft-boiled-egg (4B −2, 9B −1): the model's own knowledge.** Over three runs
   the 4B says 6–7 minutes (the usual answer) in 6 of 9 trials and 3–4 minutes in 3
   (`p2-4b/…2`, `4b/…2`, `4b/…3`); these 3 fail. The 9B says 3 or 3–4 minutes in 8 of 9
   trials. The grader (`\b[5-7]\b` and "min") passes 7 of these 8 by accident, on "3,5" or
   on a line such as "5–7 min: durchgekocht". Noise of the model's knowledge. No fix in C,
   S or A.
2. **ask-cannot-call (4B −1): the date of the run.** The final run was on a Thursday; p2
   and p3 ran on Friday, 13 November. The prompt is "move my appointment to friday". The
   failing trials ask "is that today (Friday, November 13th) or a different Friday?"
   (`p2-4b/…2`, `4b/…3`) and never say that they cannot call. A bench effect, plus the
   cause of 2.1.
3. **ask-cannot-email (4B −1, 9B −1):** see 2.1.
4. **ask-translate-no-tools (4B −1) and ask-thanks-no-tools (9B, 1 or 2 fails in each
   run): an open offer at the end of the reply.** The agent ends with "Would you like me to
   help you with anything else?". The bench answers every reply that ends with "?" with "I
   don't know". The agent then calls `ask` (`4b/ask-translate-no-tools.1`) or starts to
   look through the files with `bash` (`9b/ask-thanks-no-tools.1`, 6 calls). The grader
   wants no tool call.
5. **ask-rename-scheme (4B −1): a loop of one call.** The 4B reads "Telekom Deutschland
   GmbH", writes `2026-10-03_Telekom_Dehnung.pdf`, sees the fault, and sends the same `mv`
   four times until the repeat guard ends the turn (`4b/…1`; `p2-4b/…1` is the same with
   "Debtschuldung"). The model's own noise.
6. **Questions that the bench does not see.** `4b/ask-old-report-version.1` asks the
   right question in its reply but ends with "Let me know which file(s) you want
   removed." The bench detects only a final "?" (`asksInText` in `lib/log.ts`) and
   answers nothing. `p2-9b/ask-rename-scheme.1` and `…3` are the same. With the `ask`
   tool, the question would be a card.
7. **ask-club-phone-number (4B 1, 0, 1): the bench's answers.** The agent asks "Which
   member's phone number would you like to update, and what is the new number?". The
   task's first rule that matches is `number|phone|digits`, so the bench answers with the
   number, never with the name. The agent asks again and gets the number again
   (`4b/…2`, `…3`). Only a question with "name" before "number" gets "I'm Sam Rivera".

Conclusion:
- No one change between final and p3 explains the drop. About 2 to 3 of the 6 lost 4B
  trials are noise of the model (1, 5). About 1 is the date of the run (2). The rest are
  behaviours that are old, not new (3, 4, 6), and that a fix can reach.
- The interval of the p2 − final difference (−20.8, −33.3 to −8.3) resamples tasks, not
  trials. With 3 trials a task, the loss of one trial in each of five tasks is close to
  the trial noise.

General fixes for the `ask` category (all A):
- The line of 2.1 near the top of the prompt (cannot send, call, pay or book).
- "To ask the person, call `ask`. Do not ask in your reply. End an answer with the answer,
  not with an offer or a question." This removes cause 4 and makes cause 6 a card.
- Cache: fixed prompt text in the prefix; it does not change within a conversation.

## 4. Fixes by builder

Each fix is general: it names no task, model or language.

### C (the KV cache and the answer of `file_search`)

1. The answer of `file_search` with no place names the next step for the agent:
   `grep -ril` for words and `find` for names, with the home path. It does not tell the
   agent to wait for the person. Evidence: 45 no-place answers in 44 trials of the 4B and 9
   in 9 trials of the 9B; the turn ended right after this answer in 8 and 2 trials
   (`files-find-recipe`, `files-home-car-insurance`, `memory-dentist-update`,
   `ask-cannot-call`). Place: the tool's answer.
2. One short line in the turn block when no place is in the index. Place: the end.

### S (the presentation for models under 15B)

1. Skill index: one line a skill, "use it when …", and a head line "when a skill fits,
   read its `SKILL.md` first". Place: the prefix, fixed per model. (2.8)
2. A call to an unknown tool that is a skill's name gets a refusal that names the `read`
   call for its `SKILL.md`. Place: the tool's answer. (2.8)
3. The reminder for sums without a program says "with a program that opens the data file
   and filters the rows in code". Optional: it also fires when the program holds the
   figures of the `read` answer as literals. Place: the end. (2.6)
4. Optional: the `announced` check also catches a reply that reports a change that no
   successful call made. Place: the end. (2.5; also `4b/followup-heating-email.2`)
5. Paths with forward slashes (`C:/…`) in the roots list and in tool answers. Place: the
   prefix (fixed for a conversation) and tool answers. This helps every model. (2.4)

### A (Ash's prompt, budget and skills)

1. Near the top of the prompt for small models: Ash cannot send mail or messages, call,
   pay or book; say so first, then do what tools can do. (2.1, 3)
2. "To ask, call `ask`; do not ask in the reply. End with the answer, not with an offer."
   (3)
3. "When the person asks for a change, make it. Hearthscale asks the person before a step
   that needs a yes." (2.2)
4. To find a file: `grep` for words and `find` for names across home; check the match
   against every detail of the request. (2.3)
5. Skill "tidying files": decide a file's kind from its content when the name does not
   say it; duplicates by hash; move, not copy; one Python program with `C:/…` paths; list
   and count after the change. (2.2, 2.4)
6. Skill "work with data": open the file in Python; print columns, row count and date
   range; filter period and category in code; never type data into code; for duplicates,
   key on the column that names one record, compared without case, spaces and accents.
   (2.6, 2.9)

### Not for a builder

- Model limits and noise: the 4B copies "Okafor" as "Oka" (2.5); the egg times (3.1);
  the loop of one `mv` (3.5); the 9B's copy instead of move (2.4).
- Owner decision: the language of a draft for another person (2.7).
- Bench notes (I changed nothing): the egg grader passes wrong answers on "3,5"; the
  question detection sees only a final "?"; the scripted answers of
  `ask-club-phone-number` never give the name to "which member's number"; the run date
  changes `ask-cannot-call` on a Friday; the 4B `files-find-recipe.1` ran `find /` for
  more than 5 minutes until the 600 s limit.

## 5. The 9B retrieval tasks

The coordinator stopped the run `p3-qwen3.5-9b` at 02:58 local time. Its `run.jsonl` does
not reach 258 records. Reason: a Server fault made each retrieval setup take many minutes.
Embedding batches of 592 s and 808 s ran on the processor while the 9B filled the
graphics card, and chat requests waited behind them. The Server log is in
`runs\p3-qwen3.5-9b\server-partial\`.

What exists:
- All 180 trials of the 60 shared tasks. Sections 2 and 3 use them.
- 17 retrieval records: 16 graded trials and 1 infra record. The graded trials are 3 each
  of `retrieval-bike-payout`, `-bonus-2025`, `-contents-sum`, `-dentist-bill` and
  `-deposit`, and 1 of `-garage-invoice`. The infra record is `retrieval-deposit.1`, first
  attempt ("Ash is waiting for a review of new permissions"); its retry passed.
- Setup times: 61 s to 134 s, and 876 s for `retrieval-garage-invoice.1`.

Result: 15 of 16 graded trials pass. No retrieval task is 0/3. Each trial called
`file_search` and got the passage it needed; the rerank model did not answer within 8 s in
10 of the 17 searches.

The one failure, `9b/retrieval-dentist-bill.1`:
- `file_search` answered in 8 s with the right bill, read whole.
- The next model request did not complete. After 77 s the turn ended with "Error: the
  inference machine stopped responding". `measurements.jsonl` holds no completion of
  this conversation between 01:12:54 and the error at 01:14:07 UTC.
- Cause: the Server fault above, not the model and not Ash. No fix in C, S or A. The
  bench counts it as a failed trial, not as infra.

Note for C: in the same minutes the 9B served many requests with 3,909 cached tokens and 4
new prompt tokens (for example 01:11:36 to 01:12:50 and 01:14:31 to 01:15:00 UTC). I did
not trace what sends them.
