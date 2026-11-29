# documents-kickoff-deadline, trial 2

## Conversation 01a1d0a4-aeff-7726-b413-74df088af7df: New conversation

### Person (+0.0 s)

when are we supposed to launch atlas? its in the kickoff deck somewhere

*Turn started on hearthd/qwen/qwen3.5-9b (+0.0 s)*

### Agent (+4.9 s, tool_calls, 5937 in / 90 out)

Reasoning:

> The user wants to find a launch date in the kickoff deck. I'll read the PowerPoint to search for it.

I'll check the kickoff deck for the launch date.

Call `read` (5110ea59):

```json
{
  "root": "folder-3083b81b",
  "path": "Kickoff_Atlas.pptx"
}
```

Result of 5110ea59 (completed, +5.0 s):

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

### Agent (+6.7 s, end_turn, 6236 in / 47 out)

Reasoning:

> The timeline slide shows the key dates, so I can directly answer the user's question with the go-live date.

According to the kickoff deck, the go-live is **15 March 2027**.

*Turn finished: end_turn (+6.7 s)*
