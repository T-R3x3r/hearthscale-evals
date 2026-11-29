# Models for the voice agent

Small models behind the Hearthy voice agent, on the 20 tasks of voice-agent-20. Round 1 gave ten models one try per task, round 2 gave the best four three tries, `big` and `big2` hold the 9B models, and `smoke` is the first check of the setup.

Each run lists every task and try, linked to its transcript.

| Run | Model and app | Trials passed | Pass rate |
| --- | ------------- | ------------- | --------- |
| [big2/neohorse-9b](big2/neohorse-9b/) | NeoHorse 1 9B on Hearthy 0.13.0 | 31 of 40 | 77.5% |
| [big/neohorse-9b](big/neohorse-9b/) | NeoHorse 1 9B on Hearthy 0.13.0 | 18 of 20 | 90.0% |
| [big/qwen35-9b](big/qwen35-9b/) | Qwen 3.5 9B on Hearthy 0.13.0 | 15 of 20 | 75.0% |
| [round1/agents-a1-4b](round1/agents-a1-4b/) | Agents-A1 4B on Hearthy 0.13.0 | 17 of 20 | 85.0% |
| [round1/lfm3-17b](round1/lfm3-17b/) | LFM3 1.7B on Hearthy 0.13.0 | 14 of 20 | 70.0% |
| [round1/nanbeige42-3b](round1/nanbeige42-3b/) | Nanbeige 4.2 3B on Hearthy 0.13.0 | 13 of 20 | 65.0% |
| [round1/nemotron3-4b](round1/nemotron3-4b/) | Nemotron 3 Nano 4B on Hearthy 0.13.0 | 9 of 20 | 45.0% |
| [round1/neohorse-4b](round1/neohorse-4b/) | NeoHorse 1 4B on Hearthy 0.13.0 | 14 of 20 | 70.0% |
| [round1/qclaw-4b](round1/qclaw-4b/) | QClaw 4B on Hearthy 0.13.0 | 2 of 20 | 10.0% |
| [round1/qwen35-2b](round1/qwen35-2b/) | Qwen 3.5 2B on Hearthy 0.13.0 | 5 of 20 | 25.0% |
| [round1/qwen35-4b](round1/qwen35-4b/) | Qwen 3.5 4B on Hearthy 0.13.0 | 13 of 20 | 65.0% |
| [round1/qwen38-distill](round1/qwen38-distill/) | Qwen3.8 4B distill on Hearthy 0.13.0 | 14 of 20 | 70.0% |
| [round1/qwenpaw-4b](round1/qwenpaw-4b/) | QwenPaw Flash 4B on Hearthy 0.13.0 | 10 of 20 | 50.0% |
| [round2/agents-a1-4b](round2/agents-a1-4b/) | Agents-A1 4B on Hearthy 0.13.0 | 41 of 60 | 68.3% |
| [round2/neohorse-4b](round2/neohorse-4b/) | NeoHorse 1 4B on Hearthy 0.13.0 | 40 of 60 | 66.7% |
| [round2/qwen35-4b](round2/qwen35-4b/) | Qwen 3.5 4B on Hearthy 0.13.0 | 44 of 60 | 73.3% |
| [round2/qwen38-distill](round2/qwen38-distill/) | Qwen3.8 4B distill on Hearthy 0.13.0 | 38 of 60 | 63.3% |
| [smoke](smoke/) | Qwen 3.5 4B on Hearthy 0.13.0 | 2 of 2 | 100.0% |
| [voice/neohorse-9b](voice/neohorse-9b/) | NeoHorse 1 9B on Hearthy 0.13.0 | 18 of 20 | 90.0% |
| [voice/qwen35-4b](voice/qwen35-4b/) | Qwen 3.5 4B on Hearthy 0.13.0 | 14 of 20 | 70.0% |
