# Theory of the Day (YouTube Shorts, owner-approved 2026-12-10)

`bash templates/theory/make_theory.sh <id> theories/<date>-<id>/video.mp4` builds a vertical Short from `scripts/<id>.json`:
narration (vo.py, Kokoro af_bella, names respelled from pronounce.json) -> ball-escaping-rings game physics (sim.js, seeded by the id)
-> frames in Chromium (draw.js + render.js) -> soundtrack (mix.py: voice, quiet bounce notes, soft shatter chimes, low bass, no drums) -> mp4 + frame sheet.

## Script format (see scripts/imu_future_luffy.json)
`{"id", "number", "title", "checked_chapter", "sources": [...], "lines": [{"show": "...", "say": "(optional override)", "card": {...}}, ...]}`
Lines: hook question / "The theory! ..." / "Exhibit one! ..." / "Exhibit two! ..." / "Exhibit three! ..." / "But here's the problem! ..." / "So... real or reach? Comment below!"
Sentences are split on . ! ? : and spoken with a short pause, so "show" and "say" must have the same sentence breaks.

## Cards (one per line, shown while the line plays)
- `{"type":"title","lines":["IMU =","FUTURE LUFFY?"],"emoji":"🤯"}`
- `{"type":"theory","lines":["SHANKS ➜ IM'S AGENT"],"emoji":"🕵️"}` or `{"type":"theory","figures":["NOW","FUTURE"],"on":"becomes"}` (two silhouettes merge on that word)
- `{"type":"evidence","n":1,"items":[{"emoji":"🎩","label":"GIANT HAT","on":"giant"},{"emoji":"📜","label":"SLASHED","on":"slashed","slash":true}]}`
  item options: `emoji`, `label`, `on` (reveal word), `big`, `color`, `spin`, `shake`, `slash`, or `count` + `suffix` + `sub` (a number counting up). `"vs": true` puts VS between two items.
- `{"type":"but","bullets":[{"text":"⏩ ONLY FORWARD","on":"forward"},{"text":"😈 HORNS","on":"horns"}]}`
- `{"type":"verdict","percent":8}` (plausibility meter)
Keep labels short (they shrink to fit, but 1-3 words read best). Emoji render with Noto Color Emoji.
