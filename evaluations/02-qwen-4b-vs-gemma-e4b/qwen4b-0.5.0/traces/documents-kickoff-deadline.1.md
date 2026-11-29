# documents-kickoff-deadline, trial 1

## Conversation 01a1eb4a-a894-738e-a23c-0bb7730aeaf8: Atlas launch date

### Person (+0.0 s)

when are we supposed to launch atlas? its in the kickoff deck somewhere

*Turn started on hearthd/qwen/qwen3.5-4b (+0.0 s)*

### Agent (+1.3 s, tool_calls, 5263 in / 132 out)

Reasoning:

> The user is asking about when Atlas should be launched, mentioning it's in the kickoff deck. I can see there's a file called "Kickoff_Atlas.pptx" in the Project Atlas folder. I should read this PowerPoint file to find the launch date information.

I'll help you find the launch date in the kickoff deck. Let me read the PowerPoint file.

Call `read` (c193e0d8):

```json
{
  "root": "folder-4b7a4386",
  "path": "Kickoff_Atlas.pptx"
}
```

Result of c193e0d8 (completed, +1.3 s):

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

### Agent (+2.7 s, end_turn, 5860 in / 140 out)

Reasoning:

> I found the launch date information in the kickoff deck. The "Go-live" date is listed as 15 March 2027. I should present this clearly to the user.

According to the kickoff deck (page 4), the launch dates are:

- **Design freeze**: 20 January 2027
- **Beta launch** (with two depots): 1 March 2027
- **Full go-live**: 15 March 2027
- **Review**: 30 April 2027

So the main launch date is **15 March 2027**.

*Turn finished: end_turn (+2.8 s)*
