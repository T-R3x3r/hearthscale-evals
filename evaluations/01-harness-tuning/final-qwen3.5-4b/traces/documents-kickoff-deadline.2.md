# documents-kickoff-deadline, trial 2

## Conversation 01a1d054-ed0e-718d-b4e2-fd4f1a99ee25: Atlas launch dates

### Person (+0.0 s)

when are we supposed to launch atlas? its in the kickoff deck somewhere

*Turn started on hearthd/qwen/qwen3.5-4b (+0.0 s)*

### Agent (+1.0 s, tool_calls, 5934 in / 108 out)

Reasoning:

> The user is asking about the launch date for Atlas, which should be in the kickoff deck. I can see there's a PowerPoint file called Kickoff_Atlas.pptx in the Project Atlas folder. I need to read this file to find the launch date information.

Call `read` (fdf9f13a):

```json
{
  "root": "folder-f01e8801",
  "path": "Kickoff_Atlas.pptx"
}
```

Result of fdf9f13a (completed, +1.1 s):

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

### Agent (+2.2 s, end_turn, 6248 in / 134 out)

Reasoning:

> I found the launch date information in the kickoff deck. The go-live date is 15 March 2027. I should provide this information directly to the user.

Looking at the kickoff deck, the launch dates are:

- **Design freeze**: 20 January 2027
- **Beta with two depots**: 1 March 2027
- **Go-live**: 15 March 2027
- **Review**: 30 April 2027

So the main launch (go-live) is scheduled for **15 March 2027**.

*Turn finished: end_turn (+2.2 s)*
