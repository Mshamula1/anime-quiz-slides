// Devil Fruit Files #10: Suna Suna no Mi. One sketch per narration line (same order as suna_suna.json).
// Original drawings: an original tan swirled fruit (colour nod only, no official pattern or shape), generic deserts, sand, swords, barrels, no characters.
(function () {
  const { pen, ellPoly } = globalThis.Sketch;
  const lumpPoly = (cx, cy, rx, ry, lump = 0.05, lumps = 6, rot = 0.3) => { const p = []; for (let i = 0; i <= 72; i++) { const a = rot + i / 72 * Math.PI * 2, r = 1 + lump * Math.sin(a * lumps); p.push([cx + Math.cos(a) * rx * r, cy + Math.sin(a) * ry * r]); } return p; };
  const starPoly = (cx, cy, r, n = 5, k = 0.45, rot = -Math.PI / 2) => { const p = []; for (let i = 0; i <= n * 2; i++) { const a = rot + i * Math.PI / n, rr = i % 2 ? r * k : r; p.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]); } return p; };
  function sparkle(P, x, y, r, color = 'yellow') { const s = starPoly(x, y, r, 4, 0.3, 0); P.fill(s, { color, alpha: 0.95, speed: 6 }); P.path(s, { w: 3.5, overshoot: false, speed: 3 }); }
  const rotP = (pts, cx, cy, a) => pts.map(([x, y]) => [cx + (x - cx) * Math.cos(a) - (y - cy) * Math.sin(a), cy + (x - cx) * Math.sin(a) + (y - cy) * Math.cos(a)]);
  const SAND = '#e3b96a', DUNE = '#c9964a', DARK = '#8a5a22';
  // sand grains: little dots
  function grains(P, x0, y0, w, h, n, seed = 1, color = DUNE) { let s = seed; const r = () => (s = (s * 9301 + 49297) % 233280) / 233280; for (let i = 0; i < n; i++) P.fill(ellPoly(x0 + r() * w, y0 + r() * h, 5 + r() * 4, 4 + r() * 3), { color, alpha: 0.9, speed: 8 }); }
  // swirl line for sand / wind
  function swirl(P, cx, cy, r, color = DARK, w = 5) { const pts = []; for (let i = 0; i <= 30; i++) { const t = i / 30, a = t * Math.PI * 3.2; pts.push([cx + Math.cos(a) * r * t, cy + Math.sin(a) * r * t * 0.8]); } P.curve(pts, { w, color }); }
  function dunes(P, y, color = SAND) { const d = [[60, y + 40], [220, y - 50], [400, y + 10], [600, y - 70], [780, y], [940, y - 40], [940, y + 200], [60, y + 200]]; P.fill(d, { color, alpha: 0.75 }); P.curve(d.slice(0, 6), { w: 5, color: DARK }); }
  // the original fruit: round, tan, with flowing sand-ripple swirls, short stem, leaf
  function fruit(P, cx, cy, r, { sparkles = true } = {}) {
    const body = lumpPoly(cx, cy, r, r * 0.95, 0.05, 7);
    P.path(body, { w: 7, overshoot: false });
    P.curve([[cx - 4, cy - r * 0.9], [cx - 8, cy - r * 1.12], [cx + r * 0.08, cy - r * 1.25], [cx + r * 0.22, cy - r * 1.22]], { w: 8, color: 'brown' });
    const leaf = [[cx + 8, cy - r * 1.0], [cx + r * 0.4, cy - r * 1.32], [cx + r * 0.85, cy - r * 1.2], [cx + r * 0.6, cy - r * 0.98], [cx + 8, cy - r * 1.0]];
    P.curve(leaf, { w: 5.5 });
    P.fill(body, { color: SAND, alpha: 0.95 });
    for (const [sx, sy, rr] of [[-0.35, -0.2, 0.3], [0.35, 0.05, 0.28], [-0.1, 0.45, 0.25]]) swirl(P, cx + sx * r, cy + sy * r, rr * r, DARK, 5);
    P.fill(ellPoly(cx - r * 0.38, cy - r * 0.5, r * 0.24, r * 0.13), { color: 'white', alpha: 0.6 });
    P.fill(leaf.slice(0, 4), { color: 'green', alpha: 0.9 });
    P.fill(ellPoly(cx + r * 0.1, cy + r * 1.04, r * 0.85, r * 0.13), { color: 'rgba(90,50,10,0.25)', alpha: 1, speed: 6 });
    if (sparkles) { sparkle(P, cx - r * 1.15, cy - r * 0.6, 26); sparkle(P, cx + r * 1.2, cy - r * 0.2, 20, 'orange'); sparkle(P, cx + r * 0.95, cy + r * 0.85, 16); }
  }
  function sword(P, x, y, len, rot) { const b = rotP([[x, y - 10], [x + len, y - 6], [x + len + 30, y], [x + len, y + 6], [x, y + 10]], x, y, rot); P.fill(b, { color: '#d8dde6' }); P.path([...b, b[0]], { w: 5, overshoot: false }); const h = rotP([[x - 90, y - 9], [x, y - 9], [x, y + 9], [x - 90, y + 9]], x, y, rot); P.fill(h, { color: 'brown' }); P.path([...h, h[0]], { w: 4, overshoot: false }); const g = rotP([[x - 6, y - 32], [x + 6, y - 32], [x + 6, y + 32], [x - 6, y + 32]], x, y, rot); P.fill(g, { color: 'gold' }); }
  function cactus(P, x, y, s = 1, color = 'green') { const c = [[x - 25 * s, y], [x - 25 * s, y - 200 * s], [x + 25 * s, y - 200 * s], [x + 25 * s, y]]; P.fill(c, { color }); P.path([...c, c[0]], { w: 5, overshoot: false }); const a = [[x + 25 * s, y - 90 * s], [x + 70 * s, y - 90 * s], [x + 70 * s, y - 150 * s], [x + 50 * s, y - 150 * s], [x + 50 * s, y - 110 * s], [x + 25 * s, y - 110 * s]]; P.fill(a, { color }); P.path([...a, a[0]], { w: 4, overshoot: false }); }
  function barrel(P, x, y, w, h) { const b = [[x - w / 2, y - h / 2], [x + w / 2, y - h / 2], [x + w / 2 + 14, y], [x + w / 2, y + h / 2], [x - w / 2, y + h / 2], [x - w / 2 - 14, y]]; P.fill(b, { color: '#b5773a' }); P.path([...b, b[0]], { w: 6, overshoot: false }); for (const f of [-0.3, 0.3]) P.line(x - w / 2 - 8, y + f * h, x + w / 2 + 8, y + f * h, { w: 6, color: 'graphite' }); for (const f of [-0.25, 0, 0.25]) P.line(x + f * w, y - h / 2, x + f * w, y + h / 2, { w: 3, color: DARK }); }
  function drop(P, x, y, r, color = 'blue') { const d = []; for (let i = 0; i <= 40; i++) { const t = i / 40 * Math.PI * 2; d.push([x + Math.sin(t) * r * (1 - Math.cos(t)) * 0.55, y - Math.cos(t) * r * 1.1]); } P.fill(d, { color, alpha: 0.9, speed: 6 }); P.path(d, { w: 3.5, overshoot: false, speed: 4 }); }

  const cl = (v) => Math.max(0, Math.min(1, v));
  const eio = (u) => (u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2), eout = (u) => 1 - Math.pow(1 - u, 3);
  const pop = (k, t0, d = 0.35) => eout(cl((k - t0) / d));
  const S = [];

  // 0 intro: the fruit + its name, sand swirling around it
  S.push({ draw: () => {
    const P = pen(141);
    P.text('Suna Suna no Mi', 500, 390, { size: 104, speed: 3 });
    P.group('swirl'); for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; P.fill(ellPoly(500 + Math.cos(a) * 320, 800 + Math.sin(a) * 280, 12, 8), { color: DUNE, speed: 8 }); } P.curve([[180, 800], [300, 560], [500, 520], [720, 580], [820, 800]], { w: 4, color: DUNE }); P.curve([[820, 820], [700, 1040], [500, 1080], [300, 1030], [180, 820]], { w: 4, color: DUNE });
    P.group('fruit'); fruit(P, 500, 800, 200);
    P.group(null); P.stamp('SAND-SAND!', 500, 1160, { size: 90, color: DARK, rot: -0.04 });
    return P;
  }, anim: (g, k) => g === 'swirl' ? { ox: 500, oy: 800, rot: k * 0.5 } : g === 'fruit' ? { ox: 500, oy: 800, y: Math.sin(k * 3) * 16, rot: Math.sin(k * 2.2) * 0.05 } : null, sfx: [{ f: 0.0, kind: 'swell' }] });

  // 1 Logia: a sword swinging through a pile of sand that just reforms
  S.push({ draw: () => {
    const P = pen(142);
    P.group('pile'); const pl = lumpPoly(500, 900, 230, 170, 0.08, 9); P.fill(pl, { color: SAND }); P.path(pl, { w: 6, overshoot: false }); grains(P, 320, 780, 360, 240, 40, 3); swirl(P, 470, 880, 90);
    P.group('sword'); sword(P, 150, 600, 380, 0.25);
    P.group('_puff'); for (let i = 0; i < 10; i++) P.fill(ellPoly(330 + i * 38, 840 + Math.sin(i) * 30, 14, 10), { color: DUNE, speed: 8 });
    P.group(null); P.stamp('LOGIA', 500, 430, { size: 130, color: 'orange', rot: -0.04 }); P.stamp('SWISH... NOTHING!', 500, 1170, { size: 64, color: DARK, rot: 0.03 });
    return P;
  }, anim: (g, k, D) => { const ph = (k % (D / 2)) / (D / 2), sw = eio(cl(ph / 0.5));
    if (g === 'sword') return { ox: 150, oy: 600, x: 420 * sw - 60, y: 280 * sw, rot: 0.3 * sw };
    if (g === '_puff') return { alpha: ph > 0.3 && ph < 0.8 ? 1 : 0, y: -30 * ph };
    if (g === 'pile') return { ox: 500, oy: 1070, sx: 1 + (ph > 0.3 && ph < 0.6 ? 0.06 : 0), sy: 1 - (ph > 0.3 && ph < 0.6 ? 0.08 : 0) };
    return null; }, sfx: [{ f: 0.12, kind: 'whoosh' }, { f: 0.62, kind: 'whoosh' }] });

  // 2 a Warlord and secret boss: a top-secret folder and a crown
  S.push({ draw: () => {
    const P = pen(143);
    P.group('folder'); const f = [[220, 640], [460, 640], [500, 690], [780, 690], [780, 1080], [220, 1080]]; P.fill(f, { color: '#e8c48a' }); P.path([...f, f[0]], { w: 6, overshoot: false });
    P.stamp('TOP SECRET', 500, 880, { size: 70, color: 'red', rot: -0.12 });
    for (let i = 0; i < 3; i++) P.line(280, 960 + i * 34, 720, 960 + i * 34, { w: 3, color: 'gray' });
    P.group('crown'); const c = [[380, 560], [400, 430], [450, 500], [500, 410], [550, 500], [600, 430], [620, 560]]; P.fill(c, { color: 'gold' }); P.path([...c, c[0]], { w: 6, overshoot: false }); for (const x of [450, 500, 550]) P.fill(ellPoly(x, 530, 12, 12), { color: 'red' });
    P.group(null); P.stamp('WARLORD', 230, 420, { size: 70, color: 'navy', rot: -0.1 }); P.stamp('BAROQUE WORKS', 500, 1170, { size: 70, color: DARK, rot: 0.03 });
    return P;
  }, anim: (g, k) => g === 'crown' ? { ox: 500, oy: 560, y: Math.sin(k * 3) * 14, rot: Math.sin(k * 2) * 0.06 } : g === 'folder' ? { ox: 500, oy: 1080, rot: Math.sin(k * 1.6) * 0.02 } : null, sfx: [{ f: 0.15, kind: 'thud' }] });

  // 3 drains water: a lush plant withers and a stone crumbles, water drops fly off into a dry hand-print
  S.push({ draw: () => {
    const P = pen(144);
    P.line(90, 1060, 910, 1060, { w: 6 }); P.fill([[90, 1060], [910, 1060], [910, 1130], [90, 1130]], { color: SAND, alpha: 0.7 });
    P.group('plant'); P.line(300, 1060, 300, 760, { w: 9, color: 'green' }); for (let i = 0; i < 4; i++) { const y = 820 + i * 55, s = i % 2 ? 1 : -1; const l = ellPoly(300 + s * 60, y, 60, 22, s * 0.4); P.fill(l, { color: 'green' }); P.path(l, { w: 4, overshoot: false }); }
    P.group('_dry'); P.curve([[300, 1060], [310, 950], [360, 880], [420, 860]], { w: 8, color: 'brown' }); for (let i = 0; i < 3; i++) { const l = ellPoly(340 + i * 30, 960 - i * 30, 36, 14, 1.2); P.fill(l, { color: '#a07a3a' }); P.path(l, { w: 3.5, overshoot: false }); }
    P.group('stone'); const st = lumpPoly(700, 970, 140, 90, 0.08, 5); P.fill(st, { color: 'gray' }); P.path(st, { w: 6, overshoot: false }); P.curve([[640, 920], [680, 960], [660, 1010]], { w: 4 });
    P.group('_crumb'); for (let i = 0; i < 14; i++) P.fill(ellPoly(580 + (i * 37) % 240, 1000 + (i * 23) % 50, 16, 11), { color: SAND });
    P.group('_drops'); for (let i = 0; i < 5; i++) drop(P, 260 + i * 120, 700, 22);
    P.group(null); P.stamp('DRAINED!', 500, 440, { size: 120, color: DARK, rot: -0.04 });
    return P;
  }, anim: (g, k, D) => { const t = D * 0.45;
    if (g === 'plant') return { alpha: k < t ? 1 : 0 };
    if (g === '_dry') return { alpha: k >= t ? 1 : 0 };
    if (g === 'stone') return { alpha: k < t ? 1 : 0, ox: 700, oy: 1060, x: k > t * 0.6 ? Math.sin(k * 40) * 4 : 0 };
    if (g === '_crumb') return { alpha: k >= t ? 1 : 0 };
    if (g === '_drops') return { alpha: k > D * 0.15 && k < t ? 1 : 0, y: -260 * eout(cl((k - D * 0.15) / (t - D * 0.15))) };
    return null; }, sfx: [{ f: 0.15, kind: 'zip' }, { f: 0.45, kind: 'thud' }] });

  // 4 Sables: a giant tornado of sand over the dunes, spinning
  S.push({ draw: () => {
    const P = pen(145);
    dunes(P, 1000);
    P.group('tornado'); for (let i = 0; i < 9; i++) { const y = 560 + i * 55, w = 260 - i * 26; const e = ellPoly(500, y, w, 26); P.fill(e, { color: i % 2 ? SAND : DUNE, alpha: 0.85 }); P.path(e, { w: 4, overshoot: false, color: DARK }); }
    grains(P, 240, 520, 520, 520, 30, 7, DARK);
    P.group(null); P.stamp('SABLES!', 500, 420, { size: 140, color: 'orange', rot: -0.04 });
    return P;
  }, anim: (g, k) => g === 'tornado' ? { ox: 500, oy: 1040, x: Math.sin(k * 1.4) * 60, rot: Math.sin(k * 7) * 0.03, sx: 1 + 0.04 * Math.sin(k * 9) } : null, sfx: [{ f: 0.05, kind: 'whoosh' }, { f: 0.5, kind: 'whoosh' }] });

  // 5 Desert Spada: a crack racing across the ground, cactus split
  S.push({ draw: () => {
    const P = pen(146);
    P.fill([[60, 820], [940, 820], [940, 1120], [60, 1120]], { color: SAND, alpha: 0.7 }); P.line(60, 820, 940, 820, { w: 6 });
    P.group('cactusL'); cactus(P, 800, 860, 1.1);
    P.group('_blade'); const b = [[130, 980], [240, 900], [250, 980], [360, 960]]; P.fill([[110, 1000], [250, 880], [270, 1000]], { color: DUNE }); P.path([[110, 1000], [250, 880], [270, 1000], [110, 1000]], { w: 5, overshoot: false }); grains(P, 90, 940, 200, 80, 10, 4, DARK);
    P.group('_crack'); P.curve([[120, 1000], [300, 980], [450, 1010], [620, 970], [800, 1000], [920, 980]], { w: 8, color: DARK });
    P.group(null); P.stamp('DESERT SPADA!', 500, 440, { size: 100, color: DARK, rot: -0.04 });
    return P;
  }, anim: (g, k, D) => { const u = eio(cl(k / (D * 0.55)));
    if (g === '_blade') return { x: 640 * u, alpha: u < 1 ? 1 : 0 };
    if (g === '_crack') return { alpha: k > D * 0.1 ? 1 : 0, ox: 120, oy: 990, sx: Math.max(0.01, u) };
    if (g === 'cactusL') return { ox: 800, oy: 860, rot: u >= 1 ? -0.5 * eout(cl((k - D * 0.55) / (D * 0.2))) : 0 };
    return null; }, sfx: [{ f: 0.1, kind: 'zip' }, { f: 0.55, kind: 'thud' }] });

  // 6 Ground Secco: a palm print in the middle, the land drying in rings, a little house sinking
  S.push({ draw: () => {
    const P = pen(147);
    P.group('_rings'); for (let i = 0; i < 4; i++) { const e = ellPoly(500, 900, 120 + i * 100, 50 + i * 40); P.path(e, { w: 4, overshoot: false, color: DARK }); }
    P.group('ground'); P.fill(ellPoly(500, 900, 430, 210), { color: SAND, alpha: 0.6 });
    P.group('palm'); const pm = [[440, 900], [440, 830], [470, 790], [500, 780], [530, 790], [560, 830], [560, 900]]; P.fill(pm, { color: '#c9a070' }); P.path([...pm, pm[0]], { w: 5, overshoot: false });
    P.group('house'); const h = [[700, 860], [700, 760], [760, 710], [820, 760], [820, 860]]; P.fill(h, { color: 'cream' }); P.path([...h, h[0]], { w: 5, overshoot: false }); P.fill([[745, 860], [775, 860], [775, 810], [745, 810]], { color: 'brown' });
    P.group(null); P.stamp('GROUND SECCO!', 500, 440, { size: 100, color: 'orange', rot: -0.04 });
    return P;
  }, anim: (g, k, D) => { if (g === '_rings') return { ox: 500, oy: 900, s: 0.3 + 0.7 * ((k * 0.6) % 1), alpha: 1 }; if (g === 'house') return { ox: 760, oy: 860, y: 90 * eio(cl((k - D * 0.3) / (D * 0.6))), rot: 0.15 * eio(cl((k - D * 0.3) / (D * 0.6))) }; return null; }, sfx: [{ f: 0.1, kind: 'thud' }, { f: 0.4, kind: 'swell' }] });

  // 7 weakness: water. A drop hits sand and it clumps into a solid ball
  S.push({ draw: () => {
    const P = pen(148);
    P.group('drop'); drop(P, 500, 560, 70);
    P.group('loose'); const pl = lumpPoly(500, 960, 260, 110, 0.1, 9); P.fill(pl, { color: SAND }); P.path(pl, { w: 5, overshoot: false }); grains(P, 280, 880, 440, 160, 30, 9);
    P.group('_wet'); const wt = lumpPoly(500, 960, 200, 100, 0.03, 4); P.fill(wt, { color: '#9a6a32' }); P.path(wt, { w: 6, overshoot: false }); P.fill(ellPoly(440, 920, 50, 18), { color: 'white', alpha: 0.4 });
    P.group(null); P.stamp('WATER!', 500, 420, { size: 140, color: 'blue', rot: -0.04 }); P.stamp('CLUMP!', 500, 1170, { size: 90, color: DARK, rot: 0.04 });
    return P;
  }, anim: (g, k, D) => { const t = D * 0.4; const u = cl(k / t);
    if (g === 'drop') return { alpha: k < t ? 1 : 0, y: 330 * u * u };
    if (g === 'loose') return { alpha: k < t ? 1 : 0 };
    if (g === '_wet') return { alpha: k >= t ? 1 : 0, ox: 500, oy: 1060, sy: 0.85 + 0.15 * pop(k, t) };
    return null; }, sfx: [{ f: 0.4, kind: 'thud' }] });

  // 8 the water barrel: a giant barrel tipping, gulp, drops into a jug
  S.push({ draw: () => {
    const P = pen(149);
    P.group('barrel'); barrel(P, 500, 800, 300, 400);
    P.fill(ellPoly(500, 600, 150, 30), { color: 'sky' }); P.path(ellPoly(500, 600, 150, 30), { w: 5, overshoot: false });
    P.group('_drops'); for (let i = 0; i < 6; i++) drop(P, 300 + i * 80, 520, 20);
    P.group(null); P.stamp('GULP!', 800, 520, { size: 110, color: 'blue', rot: 0.08 }); P.stamp('ROUND 2', 500, 1150, { size: 90, color: DARK, rot: -0.03 });
    return P;
  }, anim: (g, k, D) => { if (g === 'barrel') return { ox: 500, oy: 1000, rot: 0.12 * Math.sin(k * 2.5), sy: 1 - 0.06 * cl(k / D) }; if (g === '_drops') return { y: -((k * 140) % 200), alpha: 1 }; return null; }, sfx: [{ f: 0.2, kind: 'chomp' }, { f: 0.6, kind: 'chomp' }] });

  // 9 third try, the rain returns: three tally marks then rain clouds over dunes
  S.push({ draw: () => {
    const P = pen(150);
    dunes(P, 1010);
    P.group('_t1'); P.line(180, 580, 200, 760, { w: 12, color: 'red' });
    P.group('_t2'); P.line(260, 580, 280, 760, { w: 12, color: 'red' });
    P.group('_t3'); P.line(340, 580, 360, 760, { w: 12, color: 'red' });
    P.group('cloud'); const c = lumpPoly(680, 620, 220, 90, 0.12, 6); P.fill(c, { color: '#9aa4b8' }); P.path(c, { w: 6, overshoot: false });
    P.group('_rain'); for (let i = 0; i < 14; i++) P.line(500 + (i % 7) * 60, 740 + Math.floor(i / 7) * 120, 485 + (i % 7) * 60, 800 + Math.floor(i / 7) * 120, { w: 5, color: 'blue' });
    P.group(null); P.stamp('3RD TRY!', 270, 440, { size: 90, color: 'red', rot: -0.06 }); P.stamp('RAIN!', 720, 440, { size: 110, color: 'blue', rot: 0.05 });
    return P;
  }, anim: (g, k, D) => { const m = { _t1: 0.05, _t2: 0.2, _t3: 0.35 }; if (g in m) return { alpha: k > D * m[g] ? 1 : 0 }; if (g === '_rain') return { alpha: k > D * 0.5 ? 1 : 0, y: (k * 200) % 60 }; if (g === 'cloud') return { ox: 680, oy: 620, x: Math.sin(k * 1.5) * 20 }; return null; }, sfx: [{ f: 0.05, kind: 'thud' }, { f: 0.2, kind: 'thud' }, { f: 0.35, kind: 'thud' }, { f: 0.5, kind: 'swell' }] });

  // 10 fun fact: "suna" = sand, an hourglass flipping
  S.push({ draw: () => {
    const P = pen(151);
    P.group('glass'); const top = [[380, 560], [620, 560], [520, 780], [620, 1000], [380, 1000], [480, 780]]; P.fill([[400, 580], [600, 580], [510, 760], [490, 760]], { color: SAND }); P.fill([[420, 990], [580, 990], [520, 900], [480, 900]], { color: SAND }); P.path([...top, top[0]], { w: 6, overshoot: false });
    P.fill([[350, 540], [650, 540], [650, 565], [350, 565]], { color: 'brown' }); P.fill([[350, 995], [650, 995], [650, 1020], [350, 1020]], { color: 'brown' });
    P.group(null); P.stamp('SUNA = SAND', 500, 430, { size: 110, color: DARK, rot: -0.04 }); P.stamp('FUN FACT', 500, 1150, { size: 80, color: 'orange', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => g === 'glass' ? { ox: 500, oy: 780, rot: Math.PI * eio(cl((k - D * 0.5) / (D * 0.3))) } : null, sfx: [{ f: 0.5, kind: 'whoosh' }] });

  // 11 outro
  S.push({ draw: () => {
    const P = pen(152);
    P.group('fruit'); fruit(P, 360, 720, 170);
    P.group('q'); P.stamp('?', 770, 650, { size: 380, color: 'orange', rot: 0.12 });
    P.group(null);
    P.stamp('WHICH FRUIT NEXT?', 480, 1030, { size: 80, color: DARK, rot: -0.03 });
    P.stamp('COMMENT!', 480, 1160, { size: 76, color: 'red', rot: 0.04 });
    return P;
  }, anim: (g, k) => g === 'fruit' ? { ox: 360, oy: 720, y: Math.sin(k * 3) * 14, rot: Math.sin(k * 2) * 0.06 } : g === 'q' ? { ox: 770, oy: 760, rot: Math.sin(k * 5) * 0.12 } : null, sfx: [] });

  globalThis.FRUIT_SCENES = S;
})();
