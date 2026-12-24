#!/usr/bin/env bash
# npm run video -- ep02     builds timeline, sound, video and thumbnail for one episode
set -euo pipefail
e=$1; B=${BROWSER:+--browser-executable=$BROWSER}
node scripts/build-timeline.mjs "$e"
python3 scripts/make_audio.py "$e"
npx remotion render src/index.jsx "$e" "out/$e-raw.mp4" --crf=18 --log=error $B
npx remotion still src/index.jsx "$e-thumb" "out/$e-thumbnail.png" --log=error $B
ffmpeg -y -loglevel error -i "out/$e-raw.mp4" -c:v copy -af loudnorm=I=-15:TP=-1.5:LRA=7 -ar 48000 -c:a aac -b:a 192k -movflags +faststart "out/$e.mp4"
rm "out/$e-raw.mp4"
