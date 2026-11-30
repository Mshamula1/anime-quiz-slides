// Devil Fruit Files #12: Bari Bari no Mi. One sketch per narration line (same order as bari_bari.json).
// Original drawings: an original pale-blue glassy fruit with square facet marks (colour nod only, no official pattern or shape), generic glass panes, crossed fingers, arena, stairs, fists, a cage of strings. No characters.
(function () {
  const { pen, ellPoly } = globalThis.Sketch;
  const lumpPoly = (cx, cy, rx, ry, lump = 0.05, lumps = 6, rot = 0.3) => { const p = []; for (let i = 0; i <= 72; i++) { const a = rot + i / 72 * Math.PI * 2, r = 1 + lump * Math.sin(a * lumps); p.push([cx + Math.cos(a) * rx * r, cy + Math.sin(a) * ry * r]); } return p; };
  const starPoly = (cx, cy, r, n = 5, k = 0.45, rot = -Math.PI / 2) => { const p = []; for (let i = 0; i <= n * 2; i++) { const a = rot + i * Math.PI / n, rr = i % 2 ? r * k : r; p.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]); } return p; };
  function sparkle(P, x, y, r, color = 'sky') { const s = starPoly(x, y, r, 4, 0.3, 0); P.fill(s, { color, alpha: 0.95, speed: 6 }); P.path(s, { w: 3.5, overshoot: false, speed: 3 }); }
  const GLASS = '#bfe6ff', DEEP = '#1d6fa8';
  // a glass pane (barrier): rectangle with shine streaks
  function pane(P, x, y, w, h, { tint = GLASS } = {}) {
    const r = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
    P.fill(r, { color: tint, alpha: 0.55 }); P.path([...r, r[0]], { w: 6, color: DEEP, overshoot: false });
    P.line(x + w * 0.15, y + h * 0.25, x + w * 0.35, y + h * 0.08, { w: 6, color: 'white' }); P.line(x + w * 0.15, y + h * 0.45, x + w * 0.55, y + h * 0.1, { w: 4, color: 'white' });
  }
  function fist(P, cx, cy, s = 1, color = 'cream') {
    const b = [[cx - 70 * s, cy - 50 * s], [cx + 60 * s, cy - 60 * s], [cx + 80 * s, cy + 40 * s], [cx - 60 * s, cy + 60 * s]];
    P.fill(b, { color }); P.path([...b, b[0]], { w: 6, overshoot: false });
    for (let i = 0; i < 3; i++) P.line(cx - 40 * s + i * 40 * s, cy - 55 * s, cx - 36 * s + i * 40 * s, cy - 10 * s, { w: 4 });
  }
  // the original fruit: round, pale blue, with little square facet marks and a curly stem
  function fruit(P, cx, cy, r, { sparkles = true } = {}) {
    const body = lumpPoly(cx, cy, r, r * 0.97, 0.035, 8);
    P.path(body, { w: 7, overshoot: false });
    P.curve([[cx + 4, cy - r * 0.9], [cx + 12, cy - r * 1.15], [cx - r * 0.05, cy - r * 1.3], [cx - r * 0.22, cy - r * 1.24]], { w: 8, color: 'brown' });
    const leaf = [[cx + 8, cy - r * 1.0], [cx + r * 0.42, cy - r * 1.34], [cx + r * 0.85, cy - r * 1.18], [cx + r * 0.6, cy - r * 0.98], [cx + 8, cy - r * 1.0]];
    P.curve(leaf, { w: 5.5 });
    P.fill(body, { color: GLASS, alpha: 0.97 });
    for (const [sx, sy] of [[-0.5, -0.2], [-0.1, 0.2], [0.3, -0.3], [0.05, 0.55], [0.5, 0.25], [-0.45, 0.45]]) { const x = cx + sx * r, y = cy + sy * r, u = r * 0.09; P.path([[x - u, y - u], [x + u, y - u], [x + u, y + u], [x - u, y + u], [x - u, y - u]], { w: 5, color: DEEP, overshoot: false }); }
    P.fill(ellPoly(cx - r * 0.38, cy - r * 0.52, r * 0.24, r * 0.13), { color: 'white', alpha: 0.7 });
    P.fill(leaf.slice(0, 4), { color: 'green', alpha: 0.9 });
    P.fill(ellPoly(cx + r * 0.1, cy + r * 1.04, r * 0.85, r * 0.13), { color: 'rgba(20,50,80,0.25)', alpha: 1, speed: 6 });
    if (sparkles) { sparkle(P, cx - r * 1.15, cy - r * 0.6, 26); sparkle(P, cx + r * 1.2, cy - r * 0.2, 20, 'white'); sparkle(P, cx + r * 0.95, cy + r * 0.85, 16); }
  }

  const cl = (v) => Math.max(0, Math.min(1, v));
  const eio = (u) => (u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2), eout = (u) => 1 - Math.pow(1 - u, 3);
  const pop = (k, t0, d = 0.35) => eout(cl((k - t0) / d));
  const S = [];

  // 0 intro: the fruit + its name, a pane shimmering in front
  S.push({ draw: () => {
    const P = pen(181);
    P.text('Bari Bari no Mi', 500, 390, { size: 104, speed: 3 });
    P.group('fruit'); fruit(P, 500, 800, 200);
    P.group('_shine'); P.line(250, 560, 330, 480, { w: 8, color: 'white' }); P.line(700, 1040, 780, 960, { w: 8, color: 'white' });
    P.group(null); P.stamp('BARRIER-BARRIER!', 500, 1160, { size: 78, color: 'navy', rot: -0.04 });
    return P;
  }, anim: (g, k) => g === 'fruit' ? { ox: 500, oy: 800, y: Math.sin(k * 3) * 16, rot: Math.sin(k * 2.2) * 0.05 } : g === '_shine' ? { alpha: Math.sin(k * 4) > 0 ? 1 : 0.2 } : null, sfx: [{ f: 0.0, kind: 'swell' }] });

  // 1 crossed fingers make a glass pane appear
  S.push({ draw: () => {
    const P = pen(182);
    P.group('hand'); const palm = [[380, 1150], [380, 930], [560, 930], [580, 1150]]; P.fill(palm, { color: 'cream' }); P.path([...palm, palm[0]], { w: 6, overshoot: false });
    const f1 = [[410, 940], [440, 700], [480, 700], [470, 940]]; P.fill(f1, { color: 'cream' }); P.path([...f1, f1[0]], { w: 6, overshoot: false });
    const f2 = [[470, 940], [400, 720], [440, 705], [520, 930]]; P.fill(f2, { color: 'cream' }); P.path([...f2, f2[0]], { w: 6, overshoot: false });
    P.group('pane'); pane(P, 150, 520, 700, 300);
    P.group(null); P.stamp('PARAMECIA', 500, 440, { size: 100, color: DEEP, rot: -0.03 }); P.stamp('BARI!', 780, 1060, { size: 110, color: 'red', rot: 0.08 });
    return P;
  }, anim: (g, k, D) => g === 'pane' ? { ox: 500, oy: 670, s: 0.2 + 0.8 * pop(k, D * 0.15, 0.4), alpha: k > D * 0.15 ? 1 : 0 } : g === 'hand' ? { ox: 480, oy: 1150, rot: Math.sin(k * 3) * 0.03 } : null, sfx: [{ f: 0.15, kind: 'clink' }] });

  // 2 earlier owner in Wano: a dome barrier shielding a small castle while a slash hits it
  S.push({ draw: () => {
    const P = pen(183);
    P.line(100, 1080, 900, 1080, { w: 6 }); P.fill([[100, 1080], [900, 1080], [900, 1120], [100, 1120]], { color: 'brown', alpha: 0.5 });
    P.group('castle'); const c = [[400, 1080], [400, 900], [360, 900], [500, 800], [640, 900], [600, 900], [600, 1080]]; P.fill(c, { color: 'purple', alpha: 0.75 }); P.path([...c, c[0]], { w: 6, overshoot: false }); P.fill([[470, 1080], [470, 990], [530, 990], [530, 1080]], { color: 'navy' });
    P.group('dome'); const d = []; for (let i = 0; i <= 40; i++) { const a = Math.PI + i / 40 * Math.PI; d.push([500 + Math.cos(a) * 280, 1080 + Math.sin(a) * 340]); } P.fill(d, { color: GLASS, alpha: 0.45 }); P.path(d, { w: 6, color: DEEP, overshoot: false });
    P.group('_slash'); P.curve([[120, 560], [300, 640], [380, 760]], { w: 12, color: 'red' });
    P.group(null); P.stamp('WANO', 500, 440, { size: 130, color: DEEP, rot: -0.04 }); P.stamp('CLANG!', 210, 860, { size: 80, color: 'red', rot: -0.1 });
    return P;
  }, anim: (g, k) => { const ph = (k % 1.6) / 1.6; if (g === '_slash') return { alpha: ph < 0.35 ? 1 : 0, x: 60 * ph }; if (g === 'dome') return { ox: 500, oy: 1080, s: ph > 0.3 && ph < 0.45 ? 1.03 : 1 }; return null; }, sfx: [{ f: 0.2, kind: 'clink' }, { f: 0.7, kind: 'clink' }] });

  // 3 years later, eaten by a new owner: a fruit on a plate with a bite missing, a skull-and-crossbones flag behind
  S.push({ draw: () => {
    const P = pen(184);
    P.group('flag'); P.line(220, 1100, 220, 520, { w: 9, color: 'brown' }); const f = [[226, 530], [480, 560], [460, 700], [226, 690]]; P.fill(f, { color: 'graphite', alpha: 0.85 }); P.path([...f, f[0]], { w: 5, overshoot: false }); P.circle(345, 600, 34, { w: 5, color: 'white' }); P.line(300, 660, 390, 640, { w: 6, color: 'white' });
    P.group('plate'); P.fill(ellPoly(620, 1030, 240, 50), { color: 'white' }); P.ellipse(620, 1030, 240, 50, { w: 6 });
    P.group('fruit'); fruit(P, 620, 860, 140, { sparkles: false }); P.fill(ellPoly(735, 800, 50, 55), { color: 'white', alpha: 1 });
    P.group(null); P.stamp('CHOMP!', 700, 470, { size: 120, color: 'red', rot: 0.05 }); P.stamp('THE CANNIBAL', 500, 1170, { size: 76, color: 'navy', rot: -0.03 });
    return P;
  }, anim: (g, k) => g === 'fruit' ? { ox: 620, oy: 960, rot: Math.sin(k * 6) * 0.04, y: -Math.abs(Math.sin(k * 3)) * 18 } : g === 'flag' ? { ox: 220, oy: 600, sx: 1 + 0.04 * Math.sin(k * 5) } : null, sfx: [{ f: 0.3, kind: 'chomp' }] });

  // 4 colosseum battle royale: a ring with a glass cube in the middle, small balls bouncing off it
  S.push({ draw: () => {
    const P = pen(185);
    const ring = ellPoly(500, 960, 400, 140); P.fill(ring, { color: '#e6c38a' }); P.path(ring, { w: 6, overshoot: false });
    for (let i = 0; i < 9; i++) { const x = 120 + i * 95; P.fill([[x, 560], [x + 70, 560], [x + 70, 720], [x, 720]], { color: '#d9b77a', alpha: 0.6 }); P.path([[x, 720], [x, 600], [x + 35, 560], [x + 70, 600], [x + 70, 720]], { w: 4, overshoot: false }); }
    P.group('cube'); pane(P, 400, 780, 200, 200);
    P.group('_b1'); P.fill(ellPoly(250, 900, 26, 26), { color: 'red' }); P.circle(250, 900, 26, { w: 4 });
    P.group('_b2'); P.fill(ellPoly(750, 880, 26, 26), { color: 'orange' }); P.circle(750, 880, 26, { w: 4 });
    P.group('_b3'); P.fill(ellPoly(500, 640, 26, 26), { color: 'green' }); P.circle(500, 640, 26, { w: 4 });
    P.group(null); P.stamp('BOING!', 500, 440, { size: 120, color: DEEP, rot: -0.04 }); P.stamp('NOT MOVING AN INCH', 500, 1170, { size: 64, color: 'navy', rot: 0.02 });
    return P;
  }, anim: (g, k) => { const b = (ph) => Math.abs(Math.sin(k * 3 + ph)); if (g === '_b1') return { x: 140 * b(0) }; if (g === '_b2') return { x: -140 * b(1) }; if (g === '_b3') return { y: 130 * b(2) }; return null; }, sfx: [{ f: 0.2, kind: 'boing' }, { f: 0.5, kind: 'boing' }, { f: 0.8, kind: 'boing' }] });

  // 5 Barrier Crash: a pane flies right and flattens a target
  S.push({ draw: () => {
    const P = pen(186);
    P.line(80, 1080, 920, 1080, { w: 6 });
    P.group('target'); const t = [[700, 1080], [700, 760], [860, 760], [860, 1080]]; P.fill(t, { color: 'orange', alpha: 0.7 }); P.path([...t, t[0]], { w: 6, overshoot: false }); P.circle(780, 880, 50, { w: 6, color: 'red' }); P.circle(780, 880, 18, { w: 6, color: 'red' });
    P.group('pane'); pane(P, 120, 720, 80, 340);
    P.group('_lines'); for (let i = 0; i < 4; i++) P.line(60, 780 + i * 80, 110, 780 + i * 80, { w: 5, color: DEEP });
    P.group(null); P.stamp('BARRIER CRASH!', 500, 450, { size: 100, color: DEEP, rot: -0.04 }); P.stamp('SMASH!', 760, 640, { size: 90, color: 'red', rot: 0.08 });
    return P;
  }, anim: (g, k, D) => { const u = eio(cl(k / (D * 0.45))); if (g === 'pane') return { x: 500 * u }; if (g === '_lines') return { x: 500 * u, alpha: u > 0 && u < 1 ? 1 : 0 }; if (g === 'target') return { ox: 860, oy: 1080, sx: u >= 1 ? 0.45 : 1 }; return null; }, sfx: [{ f: 0.1, kind: 'whoosh' }, { f: 0.45, kind: 'thud' }] });

  // 6 Barrier Bulls: a curved wall plowing a row of pins
  S.push({ draw: () => {
    const P = pen(187);
    P.line(60, 1080, 940, 1080, { w: 6 });
    P.group('pins'); for (let i = 0; i < 5; i++) { const x = 560 + i * 80; const p = [[x - 18, 1080], [x - 24, 980], [x - 10, 930], [x + 10, 930], [x + 24, 980], [x + 18, 1080]]; P.fill(p, { color: 'white' }); P.path([...p, p[0]], { w: 4, overshoot: false }); P.line(x - 20, 970, x + 20, 970, { w: 5, color: 'red' }); }
    P.group('wall'); const w = []; for (let i = 0; i <= 20; i++) { const yy = 700 + i * 19; w.push([260 + 40 * Math.sin(i / 20 * Math.PI), yy]); } const w2 = [...w, ...w.slice().reverse().map(([x, y]) => [x - 40, y])]; P.fill(w2, { color: GLASS, alpha: 0.6 }); P.path(w, { w: 6, color: DEEP, overshoot: false });
    P.group(null); P.stamp('BARRIER BULLS!', 500, 450, { size: 100, color: DEEP, rot: -0.04 }); P.stamp('VROOOM', 300, 620, { size: 80, color: 'red', rot: -0.06 });
    return P;
  }, anim: (g, k, D) => { const u = cl(k / (D * 0.7)); const wx = 520 * eio(u); if (g === 'wall') return { x: wx }; if (g === 'pins') return { x: u > 0.45 ? 600 * eio(cl((u - 0.45) / 0.55)) : 0, ox: 720, oy: 1080, rot: u > 0.45 ? 0.6 * cl((u - 0.45) * 3) : 0 }; return null; }, sfx: [{ f: 0.1, kind: 'whoosh' }, { f: 0.4, kind: 'thud' }] });

  // 7 barrier stairs in the sky up to a high palace on a plateau
  S.push({ draw: () => {
    const P = pen(188);
    P.group('plateau'); const pl = [[560, 1100], [620, 620], [900, 620], [940, 1100]]; P.fill(pl, { color: '#c9a77a' }); P.path([...pl, pl[0]], { w: 6, overshoot: false });
    const pal = [[660, 620], [660, 520], [720, 470], [780, 520], [840, 470], [860, 520], [860, 620]]; P.fill(pal, { color: 'cream' }); P.path([...pal, pal[0]], { w: 5, overshoot: false });
    P.group('_stairs'); for (let i = 0; i < 6; i++) { const x = 100 + i * 80, y = 1040 - i * 78; P.fill([[x, y], [x + 90, y], [x + 90, y + 24], [x, y + 24]], { color: GLASS, alpha: 0.65 }); P.path([[x, y], [x + 90, y], [x + 90, y + 24], [x, y + 24], [x, y]], { w: 4, color: DEEP, overshoot: false }); }
    P.group('_dot'); P.fill(ellPoly(140, 1015, 18, 18), { color: 'red' }); P.circle(140, 1015, 18, { w: 4 });
    P.group(null); P.stamp('STAIRS!', 330, 460, { size: 120, color: DEEP, rot: -0.04 }); P.stamp('ALL THE WAY UP', 500, 1170, { size: 72, color: 'navy', rot: 0.02 });
    return P;
  }, anim: (g, k, D) => { if (g === '_stairs') return { alpha: 1 }; if (g === '_dot') { const u = cl(k / (D * 0.85)); return { x: 480 * u, y: -470 * u + -Math.abs(Math.sin(u * 6 * Math.PI)) * 30 }; } return null; }, sfx: [{ f: 0.2, kind: 'boing' }, { f: 0.5, kind: 'boing' }, { f: 0.8, kind: 'boing' }] });

  // 8 barrier punch tribute: a fist wrapped in a glass ball, punching
  S.push({ draw: () => {
    const P = pen(189);
    P.group('fist'); P.fill([[120, 830], [330, 820], [330, 900], [120, 910]], { color: 'cream' }); P.path([[120, 830], [330, 820], [330, 900], [120, 910]], { w: 6, overshoot: false }); fist(P, 400, 860, 1.1);
    P.fill(ellPoly(410, 860, 140, 140), { color: GLASS, alpha: 0.45 }); P.circle(410, 860, 140, { w: 6, color: DEEP }); P.line(340, 790, 380, 750, { w: 6, color: 'white' });
    P.group('_pow'); const st = starPoly(760, 860, 130, 8, 0.5); P.fill(st, { color: 'yellow' }); P.path(st, { w: 5, overshoot: false });
    P.group(null); P.stamp('PISTOL!', 500, 460, { size: 130, color: 'red', rot: -0.04 }); P.stamp('TRIBUTE TO HIS HERO', 500, 1170, { size: 64, color: 'navy', rot: 0.02 });
    return P;
  }, anim: (g, k) => { const ph = (k % 1.2) / 1.2; const out = ph < 0.25 ? eout(ph / 0.25) : 1 - eio(cl((ph - 0.5) / 0.5)); if (g === 'fist') return { x: 160 * out }; if (g === '_pow') return { ox: 760, oy: 860, alpha: ph > 0.2 && ph < 0.55 ? 1 : 0, s: 0.6 + 0.5 * cl((ph - 0.2) / 0.2) }; return null; }, sfx: [{ f: 0.2, kind: 'thud' }, { f: 0.6, kind: 'thud' }] });

  // 9 limits: one pane, a giant stone fist bigger than the pane cracks past it
  S.push({ draw: () => {
    const P = pen(190);
    P.group('pane'); pane(P, 340, 640, 120, 380);
    P.group('stone'); const s = lumpPoly(760, 830, 200, 230, 0.08, 5); P.fill(s, { color: 'gray' }); P.path(s, { w: 7, overshoot: false }); for (let i = 0; i < 3; i++) P.curve([[640, 700 + i * 90], [700, 690 + i * 90], [760, 710 + i * 90]], { w: 5 });
    P.hatch(s, { gap: 22, color: '#55555c', alpha: 0.4 });
    P.group('_crack'); P.path([[400, 700], [380, 780], [420, 840], [390, 920]], { w: 5, color: 'red', overshoot: false });
    P.group(null); P.stamp('ONLY ONE!', 500, 450, { size: 120, color: DEEP, rot: -0.04 }); P.stamp('TOO BIG!', 500, 1170, { size: 96, color: 'red', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => { const u = eio(cl(k / (D * 0.5))); if (g === 'stone') return { x: -180 * u, ox: 760, oy: 830 }; if (g === '_crack') return { alpha: u >= 1 ? 1 : 0 }; if (g === 'pane') return { ox: 400, oy: 1020, rot: u >= 1 ? -0.12 : 0, x: u >= 1 ? Math.sin(k * 30) * 4 : 0 }; return null; }, sfx: [{ f: 0.5, kind: 'thud' }] });

  // 10 the cage of strings closing in, pushing the barrier back
  S.push({ draw: () => {
    const P = pen(191);
    P.group('_left'); for (let i = 0; i < 6; i++) P.line(60 + i * 30, 500, 60 + i * 30, 1120, { w: 4, color: 'pink' });
    P.group('_right'); for (let i = 0; i < 6; i++) P.line(790 + i * 30, 500, 790 + i * 30, 1120, { w: 4, color: 'pink' });
    P.group('pane'); pane(P, 420, 640, 160, 400);
    P.group(null); P.stamp('PUSHED BACK!', 500, 440, { size: 110, color: 'red', rot: -0.04 }); P.stamp('"UNBREAKABLE"?', 500, 1170, { size: 80, color: 'navy', rot: 0.02 });
    return P;
  }, anim: (g, k, D) => { const u = eio(cl(k / D)); if (g === '_left') return { x: 200 * u }; if (g === '_right') return { x: -200 * u }; if (g === 'pane') return { ox: 500, oy: 840, sx: 1 - 0.35 * u, x: Math.sin(k * 25) * 3 * u }; return null; }, sfx: [{ f: 0.1, kind: 'zip' }, { f: 0.6, kind: 'thud' }] });

  // 11 outro
  S.push({ draw: () => {
    const P = pen(192);
    P.group('fruit'); fruit(P, 360, 720, 170);
    P.group('q'); P.stamp('?', 770, 650, { size: 380, color: DEEP, rot: 0.12 });
    P.group(null);
    P.stamp('WHICH FRUIT NEXT?', 480, 1030, { size: 80, color: 'navy', rot: -0.03 });
    P.stamp('COMMENT!', 480, 1160, { size: 76, color: 'red', rot: 0.04 });
    return P;
  }, anim: (g, k) => g === 'fruit' ? { ox: 360, oy: 720, y: Math.sin(k * 3) * 14, rot: Math.sin(k * 2) * 0.06 } : g === 'q' ? { ox: 770, oy: 760, rot: Math.sin(k * 5) * 0.12 } : null, sfx: [] });

  globalThis.FRUIT_SCENES = S;
})();
