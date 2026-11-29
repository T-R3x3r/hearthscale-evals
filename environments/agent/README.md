# Agent environment

Every trial runs in a fresh copy of the platform, so nothing carries over from one trial to the next.

## Setup

- A new data root for the platform's daemon, so memory, skills and past conversations start empty. The build is the one named in the run header.
- A home folder with `Desktop`, `Documents`, `Downloads`, `Music` and `Pictures`, copied from [home](home/).
- The task's files, copied into a temporary folder and attached to the conversation. The tasks call this "the folder the person attached".
- The app under test, with its chat on the model being measured: Ash in evaluations 01 and 02, Hearthy in 03 and 04. The model runs on the Hearthscale Server on the same computer.
- For some tasks: a recorded website and the Hearthscale Browser, scripted answers to the agent's questions, and follow-up requests.

The agent runs at Full access unless the task asks for less. Trials run one at a time on Windows 11 with an AMD Ryzen 9 5900X, an RTX 3080 with 10 GB and 32 GB of memory. A trial that fails because of the setup, such as a model that does not load, runs once more and never counts against the model.

## Tools

Calls in the 360 trials of the two final Qwen 3.5 4B runs:

| Tool | Calls | What it does |
| ---- | ----- | ------------ |
| `bash` | 939 | Runs a shell command |
| `read` | 626 | Reads a file, including the text of PDF and, after tuning, Office files |
| `python` | 134 | Runs Python |
| `write` | 86 | Creates or replaces a file |
| `grep` | 63 | Searches file contents |
| `exec` | 59 | Starts a long-running command |
| `find` | 57 | Finds files by name |
| `edit` | 36 | Replaces exact text in a file |
| `memory` | 32 | Saves and recalls facts across conversations |
| `generate` | 26 | Makes media with other local models |
| `bash_wait` | 26 | Waits for a long command |
| `file_search` | 17 | Searches the shared index of the person's files |
| `ask` | 16 | Asks the person a question |
| `tool_search` | 9 | Loads the full definition of a deferred tool |
| `summarise` | 5 | Hands a long text to a helper |
| `browser_search` | 3 | Searches the web |

The other 6 calls went to helper agents and two rarely used tools. The voice agent's 25 tools are in its [captured request](../../evaluations/04-voice-spoken-requests/captured/).

## Harness

The harness is the system prompt, the tool definitions and the loop that runs the calls. It is small because local models run with short context windows: after tuning, the prompt and all tool definitions take about 6,000 tokens, down from 10,400.

The tuning listed the attached folder first and started commands in it, used the context window the Server actually loaded, let `read` return the text of Office files, repaired malformed tool calls, sent back a reply that stopped too early, and gave models under 15B parameters shorter tool definitions. The [harness tuning report](../../reports/harness-tuning/) shows what each step was worth.
