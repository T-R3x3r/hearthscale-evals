# Voice agent environment

Hearthy is the voice agent in Hearthscale. You speak, it answers out loud, and it works in the background with 25 tools.

## Model ranking

[Evaluation 03](../../evaluations/03-voice-agent-models/) runs the [agent environment](../agent/) with Hearthy in place of Ash, on the 20 tasks of [voice-agent-20](../../tasksets/voice-agent-20.json). The requests are typed. It ranks which small model works best behind the voice agent.

## Spoken requests

[Evaluation 04](../../evaluations/04-voice-spoken-requests/) sends audio straight to a model that accepts it, with no speech recognition in between. [voice-run.mjs](../../evaluations/04-voice-spoken-requests/voice-run.mjs) takes the exact request Hearthy sends to its model, with the full system prompt and tool definitions, and puts each of the 20 requests in as text, as audio, or as audio with reasoning off.

Ten requests are in German and ten in English, some read with a German accent. The audio was synthesized with Supertonic 3, so no real voice is used.

Only the first action is graded: the right tool call with matching arguments, or a matching answer when no tool is needed. The tools are not run, so this tests understanding and the first step, not the finished task.
