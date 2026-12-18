# Daily "Guess That Character" TikTok posts

Each daily run makes **two** One Piece "Guess That Character" photo carousels and schedules them in Metricool
for **9:50 AM** and **5:50 PM America/New_York** (owner change 2026-12-17: posts should appear at **10 AM and 6 PM**, the audience's peak hours; scheduled 10 minutes early because TikTok takes ~10 min to process a carousel) on TikTok account @theanimecontenthub (Metricool blogId `7999182`). **YouTube is handled separately (owner's request 2026-12-17):** the brand's YouTube channel now gets ONE animated **One Piece Lore** Short a day at 12:00 PM ET, made by its own scheduled task following `lore/LORE_WORKFLOW.md`. The TikTok runs following this file make NO YouTube posts. (Theory of the Day, Devil Fruit Files and the old quiz Shorts are all retired on YouTube.)

## Fixed pieces (never change these)
**TikTok carousel v2 (owner-approved 2026-11-24):** 8 slides = cover + 6 painted clue slides + the new final slide.
- **Slide 1, the cover: ROTATING, one cover per day (owner request 2026-12-17).** Six covers live in `slides/covers/cover_1.jpg` … `cover_6.jpg` (cover_1 = the original sunset cover; 2-6 = Only Real Fans / Who Is This? / Name Them By Clue 3 / 99% Of Fans Fail This / Bet You Can't Get It, source `templates/covers/make_covers.py`). Both posts on the same day use that day's cover. Pick it with: `N = ((post_date - 2026-12-17).days % 6) + 1` (post_date in America/New_York), so Dec 18 = cover_2, Dec 19 = cover_3 … Dec 22 = cover_6, Dec 23 = cover_1, and the loop repeats forever. Use the files as they are; never redraw them. **Owner rule (2026-12-18): every cover must clearly show a big "ONE PIECE" plus a "GUESS THAT CHARACTER" banner in TikTok's visible zone (about y 400-1000 of 1920); nothing important in the top ~350 px or bottom ~450 px, which TikTok's header and caption cover.** Covers were redesigned that day after "ONE PIECE" got hidden under TikTok's top bar. (`slides/cover.jpg` and `slides/cover_v1.jpg` are old; don't use them directly.)
- **Slide 8, the ending:** `templates/v2/final.html` (blurred cover photo, gold "?", "WHO DO YOU THINK IT WAS?", "Comment your answer 👇", six clue tiles 🧠🔥😎👍🙂😅, "answer pinned soon 👀"). `templates/v2/build6.py` adds it identically each run.
- **Layout:** the clue-card CSS in `templates/base.html`; the full-bleed painted art + card shell exactly as in `templates/v2/example_quiz.py` (Bon Clay, the reference for quality).

## Steps for each run
1. **Pick 2 characters.** Normally pick characters NOT in `used.txt`.
   - **Duplicate check must catch spelling variants:** compare names case-insensitively, ignoring titles ("Dr.", "Mr.") and punctuation, and treat alternate romanizations as the same person (e.g. Hiriluk = Hiluluk). Hiluluk was accidentally repeated on 2026-12-14; don't let that happen by accident again.
   - **Planned repeats of fan favorites (owner request 2026-12-17):** about 2-3 times a week (never more than one per day), ONE of the two slots may repeat a very famous, popular character the audience loves, e.g. Bon Clay (the owner says people are obsessed with him), Trafalgar Law, Brook, Buggy, Crocodile, Doflamingo, Enel, Rob Lucci, Kizaru, Smoker, Ace, Shanks, Whitebeard. The repeat must be at least 14 days after that character's last post, and use 6 NEW clues (different from the clues recorded in `answers.md` for that character). The main Straw Hats may also be used this way occasionally.
   - Otherwise lean toward side characters fans actually remember (memorable villains and early-arc characters did best: Gin, Gedatsu, Kuro, Miss Goldenweek); keep the ultra-obscure deep cuts for the EXTREME slot and no more than about once every two days.
   - Make the two posts different difficulty levels: one "HARD MODE" and one "EXTREME MODE".
2. **Write 6 clues per character,** ordered hardest to easiest.
   - Clue 1 is obscure trivia; clue 6 is a near-giveaway (an epithet, power or iconic moment). Make sure an earlier clue never gives away a later one.
   - **Verify every clue with WebSearch** (One Piece wiki / fandom) before using it. If a fact can't be verified, drop it.
   - Write in first person, 50–90 characters each (max 4 lines on the card), and wrap the key phrase in `<em>`.
   - Never use the character's name in a clue.
3. **Write the quiz generator** `work/gen_<name>.py`: copy `templates/v2/example_quiz.py` and replace its scene functions and `CLUES` list. Keep the helpers (`common_defs`, `svg`, `finish`, `bokeh`, `motes`, `godrays`, `sparkle`, `stars`) and the slide shell:
   - header tag + "CLUE N/6"; parchment card with "CLUE #N" ribbon and the clue text
   - rank badge, in order: 🧠 GENIUS / 🔥 TRUE FAN / 😎 SOLID / 👍 NOT BAD / 🙂 FAIR / 😅 ...it's ok
   - swipe label: "next clue →" ×4, "last clue →", "answer time →"
   - one scene function per clue returning `svg(p, bg, defs, body, fx)` with a unique id prefix per slide (`s1`…`s6`) and the slide's dark background colour as the fade colour.
4. **Art (v2 painted style).** Each clue gets a full-bleed, cinematic illustration (viewBox 0 0 1080 1260, fades into the slide behind the card) of original objects, places, animals or ideas that fit the clue. Quality bar = the Bon Clay example:
   - a real scene with depth: background (sky/walls with gradient and texture), midground, and a hero object in the light; atmospheric perspective and a clear focal point under the header
   - lighting: glows, god rays, rim light, reflections, soft drop shadows; plus particles (bokeh, dust motes, sparkles, rain, petals, confetti) generated in Python loops
   - richness: many shaped details (bricks with highlights and cracks, rivets, ripples, foam, flames...), gradients on every surface; no flat clip-art, no comic text labels like "YUM!"
   - the `paint` and `canvas` filters, grain and vignette come from `svg()` automatically.
   - Note (not an owner rule): Claude, which runs this automation, doesn't draw copyrighted characters, recreate official One Piece designs, or pull official artwork from the web, so every illustration is an original drawing of that kind.
5. **Render:**
   - `python3 work/gen_<name>.py work/clues_<name>.html`
   - `python3 templates/v2/build6.py work/clues_<name>.html work/<name>.html`
   - `python3 templates/shoot.py work/<name>.html work/<name>` → `slide_1..slide_7.png` (6 clues + final)
6. **Check:** make a side-by-side contact sheet of the 7 rendered slides and look at it. Look for:
   - text overflowing the card (max 4 lines) or the swipe label being covered
   - elements cut off at the edges, or art detail hidden behind the header pills
   - badges covering text
   - anything that depicts a character

   Fix and re-render as needed.
7. **Publish the images:**
   - Convert the 7 rendered slides to JPEG (quality 92) as `slides/<YYYY-MM-DD>-<name>/slide_2.jpg … slide_8.jpg` (rendered slide_1 → slide_2.jpg, …, rendered slide_7 → slide_8.jpg). TikTok's API doesn't accept PNG. Also copy `work/clues_<name>.html` to that folder as `clues.html`.
   - Commit and push to `main`.
   - Use **commit-pinned** URLs (`https://raw.githubusercontent.com/Mshamula1/anime-quiz-slides/<commit-sha>/slides/...`) for every media item, and confirm each returns HTTP 200 before scheduling.
8. **Schedule in Metricool** with `createScheduledPost` (blogId `7999182`):
   - **providers:** tiktok
   - **autoPublish:** true
   - **privacyOption:** PUBLIC_TO_EVERYONE
   - **photoCoverIndex:** 0
   - **autoAddMusic:** true. REQUIRED on every post, so TikTok attaches a trending sound to the carousel; posts without it publish silent. The owner wants sound on every post. (The Metricool API can't pick a specific song for TikTok; only this random-music option is available.)
   - **media**, 8 items in this order: `.../slides/covers/cover_N.jpg` (today's rotating cover, see Fixed pieces), then slide_2 … slide_8 of that character
   - **times:** 09:50 and 17:50 America/New_York that day (owner change 2026-12-17; they appear at ~10:00 and ~18:00 after TikTok's ~10-minute processing). Never 11:50/19:50 any more.
     - If a slot is less than 10 minutes away or already past, skip it, and make only as many characters as there are open slots.
     - First call `getScheduledPosts` for that day; if a slot already has a TikTok post, don't add another.
   - **tiktokData.title (required by Metricool):** `Guess That Character: HARD MODE 💀` or `Guess That Character: EXTREME MODE 💀💀`. Never put the answer in the title.
   - **Caption: always a LONG description,** 1,000–1,800 characters (owner's standing request), no line breaks (the TikTok API strips them), ending with
     `#onepiece #guessthecharacter #animequiz #anime #animetiktok #onepiecefan`.
     Fill the length with engagement copy, not answer hints: a vague teaser about the character type (never names, places, crews or devil fruits that give it away), how the clues get easier, a "no googling" challenge, a brag prompt using the rank ladder (clue 1 genius, 2 true fan, 3 solid, 4 not bad, 5 fair, 6 ok), a tag-a-friend line, and "Follow for a new Guess That Character quiz every day at 10 AM and 6 PM ET."
     It must still include the style of the earlier captions:
     - a mode label ("HARD MODE 💀" / "EXTREME MODE 💀💀")
     - a challenge hook
     - "swipe through all 6 clues"
     - "comment your answer AND which clue you got it on"
     - "I'll pin the answer later"
     - "who should I do next?"
   - **firstCommentText:** leave empty. Don't reveal the answer.
8b. **RETIRED 2026-12-17: do NOT make Theory of the Day videos.** YouTube now gets One Piece Lore Shorts from a separate task (`lore/LORE_WORKFLOW.md`). The rest of this step is kept for history only. **(Old: YouTube: Theory of the Day, owner-approved 2026-12-10.)** TikTok is NOT affected by this step. Each video is a ~40-55 s vertical Short about ONE One Piece fan theory: a "brainrot" ball-escaping-the-rings game plays as the background the whole time, a female voice reads the script, big captions highlight each spoken word, and evidence cards pop in at the top. Reference: `templates/theory/scripts/imu_future_luffy.json` (the approved first episode, "Is Imu Luffy from the future?") and `templates/theory/README.md`.
   - **Pick 1 theory** (one YouTube video a day) not in `theories/used_theories.txt`: popular or viral One Piece theories that fans are arguing about right now. Find them on r/OnePiece (reddit.com may refuse; the mirror `https://reddit.sudovanilla.org/r/OnePiece/top` or `/hot` works, plus web search for news about viral One Piece theories). Prefer theories with real evidence you can check. Skip anything the manga has already confirmed or debunked: check the latest chapter with web search first.
   - **Never mention where the theory came from** (no "Reddit", "a fan posted", "a viral post", usernames, subreddits) anywhere: script, cards, title or description. Owner's rule.
   - **Verify every fact** in the script with web search (One Piece wiki/fandom plus a second site). Drop anything you can't verify. Write the narration yourself; never copy text.
   - **Script** `templates/theory/scripts/<id>.json` (same shape as imu_future_luffy.json), exactly this structure, 7 lines:
     1. Hook, phrased as a yes/no question: "Is <X> <Y>?" / "Is <X> secretly <Y>?" / "Did <X> ...?" (e.g. "Is Imu Luffy from the future?"). Card `title`.
     2. "The theory! ..." one or two sentences. Card `theory`.
     3-5. "Exhibit one! ...", "Exhibit two! ...", "Exhibit three! ..." the 3 strongest pieces of evidence, each a verified fact. Cards `evidence` n=1..3 (1-2 items with an emoji + short label, a `vs` pair, or a `count` number; `on` = the word that reveals it).
     6. "But here's the problem! ..." the biggest hole in the theory. Card `but` with 1-2 short bullets.
     7. "So... real or reach? Comment below!" (say: "So... Real, or reach?! Comment below!"). Card `verdict` with your honest `percent` (0-100).
     Short, punchy sentences with "!" for energy. Keep the whole video under 55 s.
   - **Pronunciation:** names are spoken from `templates/theory/pronounce.json` (Japanese-based: Luffy = "Loofy", Imu = "Eemoo", Mary Geoise = "Mah-ree Jo-ah", Elbaf = "El-bahf", Toki = "Toh-kee", ...). Before rendering, read every `say:` line the build prints. If a name in your script isn't in pronounce.json, look up its Japanese (katakana) pronunciation, add a respelling and check it with `k.tokenizer.phonemize(word, 'en-us')`. Spell numbers out in a `say` override when needed ("eight hundred").
   - **Render** (background with nohup, ~6 min; poll the log): `bash templates/theory/make_theory.sh <id> theories/<YYYY-MM-DD>-<id>/video.mp4`. Then check the printed frame sheet (cards readable, nothing clipped, the reveal timing matches the words) and the audio (mean around -17 dB). Fix and re-render if anything is wrong.
   - The look and sound are owner-approved: female voice af_bella at speed 0.98 with pauses between sentences, the ring game background, quiet bounce notes and soft shatter chimes, NO drum beat/ticking, only a quiet low bass under the voice. Don't change them without the owner.
   - Commit and push, then schedule with `createScheduledPost` (blogId `7999182`), **providers:** youtube, **autoPublish:** true, **media:** the commit-pinned raw URL `https://raw.githubusercontent.com/Mshamula1/anime-quiz-slides/<sha>/theories/<date>-<id>/video.mp4` (confirm HTTP 200 first).
   - **time:** 12:00 America/New_York only (one YouTube post a day since 2026-12-11). Check `getScheduledPosts` first; if 12:00 already has a YouTube post (e.g. one made in advance), don't add another; skip it if it's under 10 minutes away or past.
   - **youtubeData:** `{"title": "<the hook question> 🤯 #onepiece #shorts" (max 100 chars), "type": "short", "privacy": "public", "madeForKids": false, "category": "ENTERTAINMENT", "tags": ["one piece","one piece theory","<character>","one piece manga","anime theory","anime"], "isAiGeneratedContent": false}`.
   - **text:** 300-800 characters, no line breaks: the hook question, a 2-3 sentence teaser of the evidence (no source mentioned), "Real or reach? Tell me in the comments!", "Subscribe for a new One Piece theory every day at 12 PM ET." + `#onepiece #onepiecetheory #anime #shorts #youtubeshorts` (plus one character tag).
   - Append each theory to `theories/used_theories.txt` (`<hook question> (<id>) - #N - <date> <time> ET`).
   - If the video fails to render after one fix attempt, make a different theory for the slot instead; if nothing renders, leave the YouTube slot empty and report the error. Never post Devil Fruit Files or the old quiz Shorts to YouTube again.
9. **Record:**
   - Append both names to `used.txt` with the date and scheduled time (mark planned fan-favorite repeats with "(repeat)").
   - Add the answers to `answers.md` (date, time, character, clues), so the owner can pin them.
   - (YouTube theories are recorded in `theories/used_theories.txt`, step 8b.)
   - Commit and push.
10. **Report** in one short message: the TikTok times with each character (the answer to pin), the YouTube times with each theory (the hook question), and the Metricool planner link.
