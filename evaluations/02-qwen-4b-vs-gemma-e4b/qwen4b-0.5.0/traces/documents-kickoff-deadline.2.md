# documents-kickoff-deadline, trial 2

## Conversation 01a1eb4a-bafe-71ed-a9eb-c29ec6b9af06: Atlas Launch Date

### Person (+0.0 s)

when are we supposed to launch atlas? its in the kickoff deck somewhere

*Turn started on hearthd/qwen/qwen3.5-4b (+0.0 s)*

### Agent (+1.1 s, tool_calls, 5254 in / 108 out)

Reasoning:

> The user is asking about the launch date for Atlas, which should be in the kickoff deck. I can see there's a file called "Kickoff_Atlas.pptx" in the Project Atlas folder. I need to read this PowerPoint file to find the launch date information.

Call `read` (11610997):

```json
{
  "path": "Kickoff_Atlas.pptx",
  "root": "folder-eca4afe8"
}
```

Result of 11610997 (completed, +1.2 s):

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

### Agent (+3.1 s, end_turn, 5834 in / 204 out)

Reasoning:

> I found the kickoff deck. On page 4 under the Timeline section, I can see the launch dates:
> - Design freeze: 20 January 2027
> - Beta with two depots: 1 March 2027
> - Go-live: 15 March 2027
> - Review: 30 April 2027
> 
> The main launch (Go-live) is scheduled for 15 March 2027.

Based on the Kickoff deck, **atlas is scheduled to go-live on March 15, 2027**.

Here's the timeline from the deck:
- Design freeze: January 20, 2027
- Beta launch (two depots): March 1, 2027
- **Go-live: March 15, 2027**
- Review: April 30, 2027

*Turn finished: end_turn (+3.1 s)*
