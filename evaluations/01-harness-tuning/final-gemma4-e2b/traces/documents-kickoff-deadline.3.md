# documents-kickoff-deadline, trial 3

## Conversation 01a1d0e2-51fa-7730-bb7c-f54ea88446c8: Atlas launch date

### Person (+0.0 s)

when are we supposed to launch atlas? its in the kickoff deck somewhere

*Turn started on hearthd/google/gemma-4-e2b-it-qat-q4_0-gguf-0c7f45c27b29 (+0.0 s)*

### Agent (+1.6 s, tool_calls, 5584 in / 155 out)

Reasoning:

> The user is asking about the launch date for "Atlas," stating it's in the kickoff deck.
> The previous turn provided access to a file named `Kickoff_Atlas.pptx` in the folder "Project Atlas" (`folder-88d7d0c9`).
> I need to find the launch date in this presentation. I should use the `read` tool on the file. Since it's a `.pptx` file, the `read` tool will read it page by page as text. I will start by reading the first page.

Call `read` (aa60bba5):

```json
{
  "path": "Kickoff_Atlas.pptx",
  "root": "folder-88d7d0c9"
}
```

Result of aa60bba5 (completed, +1.6 s):

```
[page 1]
# Project Atlas: Kickoff

[page 2]
# Goals
One booking flow for all depots
Cut manual re-entry by 80 %

[page 3]
# Team
Sam Rivera (PM)
Priya Raman (tech lead)
Kemal Aydin (ops)

[page 4]
# Timeline
Design freeze: 20 January 2027
Beta with two depots: 1 March 2027
Go-live: 15 March 2027
Review: 30 April 2027

[page 5]
# Risks
Depot Wi-Fi
Holiday season staffing
```

### Agent (+2.3 s, end_turn, 5946 in / 104 out)

Reasoning:

> The previous turn read the contents of `Kickoff_Atlas.pptx`. I can see a "Timeline" page (page 4) which lists milestones, including a "Go-live: 15 March 2027". This seems to be the launch date the user is asking about. I should provide this information to the user.

The launch date for Project Atlas is scheduled for **15 March 2027**, as listed on the timeline slide in the kickoff deck.

*Turn finished: end_turn (+2.3 s)*
