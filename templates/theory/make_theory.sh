#!/usr/bin/env bash
# THEORY OF THE DAY (YouTube Short, owner-approved 2026-12-10): ball-escaping-rings "brainrot" game background,
# female voice (af_bella) with names respelled from pronounce.json, highlighted captions, evidence cards from the script.
# usage: [BG=drone] bash templates/theory/make_theory.sh <id> <out.mp4>     reads templates/theory/scripts/<id>.json
# needs: node 22+ with playwright (chromium), ffmpeg, python3 numpy/soundfile/kokoro-onnx, model files in ~/tts.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"; ID="$1"; mkdir -p "$(dirname "$2")"; OUT="$(cd "$(dirname "$2")" && pwd)/$(basename "$2")"
P="${KEEP_PROJ:-$(mktemp -d)}/proj"; mkdir -p "$P"
cp "$HERE"/{sim.js,draw.js,render.js,mix.py,index.html,Bungee-Regular.ttf} "$P/"
if [ "${BG:-rings}" = "drone" ]; then cp "$HERE"/{three.min.js,drone.js} "$P/"; cp "$HERE/index_drone.html" "$P/index.html"; fi  # BG=drone: FPV drone background (test)
python3 "$HERE/vo.py" "$HERE/scripts/$ID.json" "$P"
cd "$P"
node sim.js
node -e "const fs=require('fs');fs.writeFileSync('data.js','window.SIM='+fs.readFileSync('sim.json')+';window.TL='+fs.readFileSync('timeline.json')+';')"
python3 mix.py
node render.js video.mp4
ffmpeg -loglevel error -y -i video.mp4 -i mix.wav -c:v libx264 -crf 19 -preset medium -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart "$OUT"
ffmpeg -loglevel error -y -i "$OUT" -vf "fps=1/2,scale=180:320,tile=13x2" -frames:v 1 "$P/frames.png"
echo "theory ok: $OUT ($(du -h "$OUT" | cut -f1), $(ffprobe -v error -show_entries format=duration -of csv=p=0 "$OUT")s), frame sheet: $P/frames.png"
ffmpeg -i "$OUT" -af volumedetect -f null - 2>&1 | grep mean_volume || true
