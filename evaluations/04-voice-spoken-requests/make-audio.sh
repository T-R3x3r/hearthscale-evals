#!/usr/bin/env bash
# Speaks each request of requests.json with Supertonic 3 on the processor and writes it as a 16 kHz mono WAV
# into audio/<id>.wav. The language option is the accent: "de" reads English words with a German accent.
set -u
here=/c/Users/user/hs-verify/voice-test
rig=/e/Coding_Projects/_scratch/audiocpp-tts
mkdir -p "$here/audio" "$here/audio/raw"
node -e 'for (const r of require(process.argv[1])) console.log([r.id, r.voice, r.accent, r.text].join("\t"))' "$here/requests.json" |
while IFS=$'\t' read -r id voice accent text; do
  "$rig/rt/audiocpp_cli.exe" --task tts --family supertonic --model "$rig/models/Supertonic-3-GGUF" --backend cpu \
    --threads 8 --language "$accent" --voice-id "$voice" --text "$text" --out "$here/audio/raw/$id.wav" \
    > "$here/audio/raw/$id.log" 2>&1
  status=$?
  ffmpeg -loglevel error -y -i "$here/audio/raw/$id.wav" -ac 1 -ar 16000 -sample_fmt s16 "$here/audio/$id.wav"
  echo "$id exit $status $(grep -E 'audio_duration_ms' "$here/audio/raw/$id.log" | tail -1)"
done
