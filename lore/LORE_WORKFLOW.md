# YouTube: One Piece Lore Shorts (owner-approved 2026-12-17)

This replaces **everything** that used to post to the YouTube channel: the Theory of the Day, Devil Fruit Files and old quiz Shorts are all retired on YouTube. **TikTok is not affected by anything in this file**: the TikTok quizzes keep following `WORKFLOW.md` steps 1-9.

- **What:** ONE animated lore Short per day on the brand's YouTube channel (Metricool blogId `7999182`, provider `youtube`).
- **When:** auto-published at **12:00 PM America/New_York**.

## The format (reference: `lore/reference/conquerors-haki/`, the approved first episode)

A ~30-40 s vertical (1080x1920, 30 fps) animated explainer about ONE famous One Piece power, concept or mystery. Everything is drawn and synthesized in code with the animation engine in `lore/kit/`, and a single `score.js` times both picture and sound.

**Why this format:** channel data showed famous subjects got 900-1,066 views while deep cuts and theories got under 70, and that people who didn't stay past the first 2 seconds killed reach.

The look:
- dark background, red / purple / gold aura glows, black-cored lightning, embers, shockwave rings, screen shake and white flashes on the big hits
- a red "ONE PIECE LORE" pill at the top the whole time
- huge Bungee captions with thick black strokes, a small Inter 800 line above each, key words in gold or red
- a dark epic trailer score at 120 BPM: timpani / tom / sub-boom hits, ticking 8ths, strings, a riser and snare roll, ONE beat of total silence, then a drop with 808 bass, drums and a brass hook

The structure (bars of 2 s):
1. **Bar 0, the hook.** The most shocking fact, slammed in word by word with a hit on each word. It must be readable on the very FIRST frame (start the first stamp ~0.12 s before t=0).
2. **Bars 1-4, tension.** 3-4 short lines ("you can't… / you're either… / or you're NOT.") with a hit on each.
3. **Bar 5, the title stamp.** The power's name, with a big hit, lightning and a flash.
4. **Bars 7-9:** 2-3 "what it does" beats, each with its own visual.
5. **Bars 10-11, build.** "but the strongest…", riser, then 1 beat of silence.
6. **Bar 12, the drop.** The most impressive use of the power.
7. **Bars 14-15:** the biggest moment, with the biggest hit.
8. **Bars 16-17, CTA.** A question to the viewer ("WOULD YOU…?" / "COMMENT YES OR NO") plus "follow for daily One Piece lore".

## Rules

- **Topic.** Pick ONE topic not in `lore/used_topics.tsv`.
  - Prefer the backlog in `lore/topics_backlog.md` (top first).
  - FAMOUS subjects only: powers, Haki, Gears, Admirals, Yonko, big mysteries. Never obscure deep cuts.
  - Timely topics are fine (the current manga arc, a recent reveal), but avoid spoilers for the newest chapter in the hook.
- **Facts.** Verify EVERY on-screen fact with WebSearch (One Piece wiki / fandom first, a second source if unsure) and drop anything you can't verify. No fan theories presented as fact.
- **ART RULE (strict).** Visuals are original drawings of generic shapes, effects, objects, places and featureless silhouettes only: dots, auras, lightning, rings, a generic fist, a crown, a sky, faceless pill-shaped people, glowing eyes in the dark.
  - Never draw any One Piece character (no faces, recognizable silhouettes, outfits, hairstyles).
  - Never draw their signature items (straw hat, named swords, jolly rogers, devil fruit swirl patterns, Gear 5's look), the logo, or any official or web image.
- **Text.**
  - Keep all text inside `G.SAFE` (x 60-940, y 221-1498 on 1080x1920); the right edge and bottom are covered by YouTube UI.
  - Max 4 words per big line (auto-fit), with a caption change every ~2 s.
- **Sound.**
  - Synthesized only (no songs).
  - Master with `LUFS=-14 node song.js`.
  - Check `STEMS=1` levels: the hits must not bury the bed; the silence beat must read `-inf`.
- **Variety.** Vary the colours, the scene visuals and the hook wording each day, so the channel never looks mass-produced (YouTube's inauthentic-content policy). Re-use the engine and structure, not identical scenes.

## Steps

1. **Set up the project.**
   - `mkdir -p /home/claude/lore-work && cp -r lore/kit /home/claude/lore-work/<id>`. Keep the work folder OUTSIDE the repo; never commit `lore/kit/engine/out` or frames.
   - Copy `lore/reference/conquerors-haki/{score.js,song.js,film.js}` into it as the starting point, then rewrite all three for the new topic.
   - If the animation-studio skill is available, read its `references/engine-api.md` for engine calls.
2. **Score.** Write `score.js` (events, sections, markers with `sync: 'av'` on the hits) and `song.js`.
   - Run `LUFS=-14 STEMS=1 node song.js`, then `node engine/tools/levels.js out/music.wav out/stem-*.wav`.
   - Rebalance with the `GAIN` table until every section is clear.
3. **Picture.** Write `film.js`.
   - Render `node engine/render.js sheet 0 <DURATION> 24 6` and LOOK at `out/sheet.png`.
   - Check for: text on the first frame, overlaps (keep effects BEHIND headline text), clipping, legibility, any accidental character look.
   - Fix, then re-check the changed moments with `node engine/render.js stills <times>`.
4. **Render.** Run `node engine/render.js video` in the background (nohup) and poll; it takes about 4 min.
   - Then run `node engine/render.js mux` and `node engine/render.js verify`. Every `sync: 'av'` marker must be ✓. A ✗ means the picture or sound has no sharp change there: add a flash or a hit in `score.js` and film.js; never nudge one side by hand.
5. **Compress and publish the file.**
   - `ffmpeg -i out/<id>.mp4 -c:v libx264 -preset slow -crf 25 -maxrate 6M -bufsize 12M -pix_fmt yuv420p -c:a copy -movflags +faststart lore/videos/<YYYY-MM-DD>-<id>/video.mp4`. That gives about 8 MB.
   - Copy the final `score.js`, `song.js` and `film.js` into `lore/reference/<id>/`.
   - Commit and push to main (`git -c push.negotiate=true push`).
   - Confirm `https://raw.githubusercontent.com/Mshamula1/anime-quiz-slides/<commit-sha>/lore/videos/<date>-<id>/video.mp4` returns HTTP 200.
6. **Schedule** with `createScheduledPost`.
   - Settings: blogId `7999182`, **providers:** `[{"network":"youtube"}]`, **autoPublish:** true, **date** 12:00:00 America/New_York, **media:** that commit-pinned raw URL.
   - **text** (the YouTube description): 2-3 sentences recapping the verified facts, then the CTA question with "Comment below 👇", then "Follow for daily One Piece lore." and the hashtags `#onepiece #onepiecelore #anime #shorts #<topic tag>`.
   - **youtubeData:** `{"title": "One Piece: <hook phrased as a curiosity line> <emoji> #shorts" (max 100 chars, MUST start with "One Piece"), "type": "short", "privacy": "public", "madeForKids": false, "category": "ENTERTAINMENT", "tags": ["one piece","one piece lore","<topic>","<related term>","anime","shorts"], "isAiGeneratedContent": false}`.
   - **Before scheduling:** call `getScheduledPosts` for that day and never double-book: if a YouTube post already exists at 12:00, make nothing.
7. **Record.**
   - Append `<id>\t<date>\t<title>` to `lore/used_topics.tsv` and remove the topic from the backlog.
   - Commit and push.
