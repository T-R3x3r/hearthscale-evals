# documents-kickoff-deadline, trial 3

## Conversation 01a1d054-fce9-7799-b790-1ae2d3e80835: New conversation

### Person (+0.0 s)

when are we supposed to launch atlas? its in the kickoff deck somewhere

*Turn started on hearthd/qwen/qwen3.5-4b (+0.0 s)*

### Agent (+1.0 s, tool_calls, 5937 in / 93 out)

Reasoning:

> I need to read the Kickoff_Atlas.pptx file to find the launch date for Atlas. I'll use the read tool with the path to this file in the Project Atlas folder.

Call `read` (75a97dd9):

```json
{
  "root": "folder-931df9ae",
  "path": "Kickoff_Atlas.pptx"
}
```

Result of 75a97dd9 (completed, +1.0 s):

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

### Agent (+2.0 s, end_turn, 6235 in / 112 out)

Reasoning:

> I found the timeline in the kickoff deck. Let me provide the launch dates clearly to the person.

According to the kickoff deck, **Go-live is scheduled for 15 March 2027**.

Here's the full timeline:
- Design freeze: 20 January 2027
- Beta with two depots: 1 March 2027
- **Go-live: 15 March 2027**
- Review: 30 April 2027

*Turn finished: end_turn (+2.0 s)*
