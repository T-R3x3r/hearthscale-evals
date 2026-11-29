# documents-kickoff-deadline, trial 3

## Conversation 01a1d0a4-d185-73e9-a85f-2d7c4c076f04: New conversation

### Person (+0.0 s)

when are we supposed to launch atlas? its in the kickoff deck somewhere

*Turn started on hearthd/qwen/qwen3.5-9b (+0.0 s)*

### Agent (+3.9 s, tool_calls, 5944 in / 117 out)

Reasoning:

> The user wants to know the Atlas launch date, which should be in the kickoff deck. I can see there's a PowerPoint file Kickoff_Atlas.pptx in the project folder. I need to read that file to find the launch date.

Let me check the kickoff deck for the launch date.

Call `read` (83c11442):

```json
{
  "root": "folder-64a66479",
  "path": "Kickoff_Atlas.pptx"
}
```

Result of 83c11442 (completed, +4.0 s):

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

### Agent (+5.7 s, end_turn, 6269 in / 53 out)

Reasoning:

> I found the launch date in the timeline slide (page 4). Let me extract this information for the user.

According to the kickoff deck, the Atlas launch is scheduled for **15 March 2027** (Go-live).

*Turn finished: end_turn (+5.7 s)*
