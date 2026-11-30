// Devil Fruit Files #13: Uo Uo no Mi, Model: Seiryu. One sketch per narration line (same order as uo_seiryu.json).
// Original drawings: an original azure fruit with swirl marks (colour nod only, no official pattern or shape), a generic serpentine eastern dragon, a carp and waterfall, clouds, an island, a tornado. No characters, no official designs.
(function () {
  const { pen, ellPoly } = globalThis.Sketch;
  const lumpPoly = (cx, cy, rx, ry, lump = 0.05, lumps = 6, rot = 0.3) => { const p = []; for (let i = 0; i <= 72; i++) { const a = rot + i / 72 * Math.PI * 2, r = 1 + lump * Math.sin(a * lumps); p.push([cx + Math.cos(a) * rx * r, cy + Math.sin(a) * ry * r]); } return p; };
  const starPoly = (cx, cy, r, n = 5, k = 0.45, rot = -Math.PI / 2) => { const p = []; for (let i = 0; i <= n * 2; i++) { const a = rot + i * Math.PI / n, rr = i % 2 ? r * k : r; p.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]); } return p; };
  function sparkle(P, x, y, r, color = 'sky') { const s = starPoly(x, y, r, 4, 0.3, 0); P.fill(s, { color, alpha: 0.95, speed: 6 }); P.path(s, { w: 3.5, overshoot: false, speed: 3 }); }
  const AZ = '#3d8fe0', DEEP = '#1a4f9a';
  function cloud(P, cx, cy, rx, ry, color = 'white') { const c = lumpPoly(cx, cy, rx, ry, 0.13, 7); P.fill(c, { color }); P.path(c, { w: 6, overshoot: false }); }
  function flameCloud(P, cx, cy, rx, ry) { cloud(P, cx, cy, rx, ry, 'orange'); P.fill(lumpPoly(cx, cy - ry * 0.2, rx * 0.6, ry * 0.5, 0.15, 6), { color: 'yellow', alpha: 0.85 }); }
  // a generic serpentine dragon: wavy body from (x0,y) to the right, head at the end
  function dragon(P, x0, y0, len, amp, s = 1) {
    const top = [], bot = [];
    for (let i = 0; i <= 30; i++) { const t = i / 30, x = x0 + t * len, y = y0 + Math.sin(t * Math.PI * 2.2) * amp, th = (8 + 34 * Math.sin(Math.min(1, t * 1.4) * Math.PI / 2)) * s; top.push([x, y - th]); bot.push([x, y + th]); }
    const body = [...top, ...bot.reverse()]; P.fill(body, { color: AZ }); P.path([...body, body[0]], { w: 6, overshoot: false });
    for (let i = 4; i < 29; i += 2) { const t = i / 30, x = x0 + t * len, y = y0 + Math.sin(t * Math.PI * 2.2) * amp; P.curve([[x - 12 * s, y - 6 * s], [x, y + 8 * s], [x + 12 * s, y - 6 * s]], { w: 3.5, color: DEEP }); }
    const hx = x0 + len, hy = y0 + Math.sin(Math.PI * 2.2) * amp;
    const head = [[hx - 20 * s, hy - 45 * s], [hx + 60 * s, hy - 40 * s], [hx + 110 * s, hy - 10 * s], [hx + 110 * s, hy + 15 * s], [hx + 50 * s, hy + 30 * s], [hx - 20 * s, hy + 45 * s]];
    P.fill(head, { color: AZ }); P.path([...head, head[0]], { w: 6, overshoot: false });
    P.fill(ellPoly(hx + 40 * s, hy - 18 * s, 10 * s, 8 * s), { color: 'yellow' }); P.circle(hx + 40 * s, hy - 18 * s, 10 * s, { w: 4 });
    P.curve([[hx, hy - 42 * s], [hx - 30 * s, hy - 90 * s], [hx - 70 * s, hy - 100 * s]], { w: 6, color: 'cream' }); P.curve([[hx + 20 * s, hy - 42 * s], [hx + 10 * s, hy - 95 * s], [hx - 20 * s, hy - 120 * s]], { w: 6, color: 'cream' });
    P.curve([[hx + 100 * s, hy + 5 * s], [hx + 150 * s, hy + 20 * s], [hx + 170 * s, hy - 10 * s]], { w: 4, color: DEEP });
    return [hx + 110 * s, hy];
  }
  // the original fruit: round, azure, swirl marks, curly stem
  function fruit(P, cx, cy, r, { sparkles = true } = {}) {
    const body = lumpPoly(cx, cy, r, r * 0.96, 0.04, 9);
    P.path(body, { w: 7, overshoot: false });
    P.curve([[cx + 4, cy - r * 0.9], [cx + 12, cy - r * 1.15], [cx - r * 0.05, cy - r * 1.3], [cx - r * 0.22, cy - r * 1.24]], { w: 8, color: 'brown' });
    const leaf = [[cx + 8, cy - r * 1.0], [cx + r * 0.42, cy - r * 1.34], [cx + r * 0.85, cy - r * 1.18], [cx + r * 0.6, cy - r * 0.98], [cx + 8, cy - r * 1.0]];
    P.curve(leaf, { w: 5.5 });
    P.fill(body, { color: AZ, alpha: 0.97 });
    for (const [sx, sy] of [[-0.45, -0.2], [0.2, -0.3], [-0.1, 0.35], [0.5, 0.25]]) { const x = cx + sx * r, y = cy + sy * r, u = r * 0.13; P.curve([[x - u, y], [x, y - u], [x + u, y], [x, y + u * 0.6], [x - u * 0.3, y]], { w: 5, color: DEEP }); }
    P.fill(ellPoly(cx - r * 0.38, cy - r * 0.52, r * 0.24, r * 0.13), { color: 'white', alpha: 0.65 });
    P.fill(leaf.slice(0, 4), { color: 'green', alpha: 0.9 });
    P.fill(ellPoly(cx + r * 0.1, cy + r * 1.04, r * 0.85, r * 0.13), { color: 'rgba(10,30,70,0.25)', alpha: 1, speed: 6 });
    if (sparkles) { sparkle(P, cx - r * 1.15, cy - r * 0.6, 26); sparkle(P, cx + r * 1.2, cy - r * 0.2, 20, 'yellow'); sparkle(P, cx + r * 0.95, cy + r * 0.85, 16); }
  }

  const cl = (v) => Math.max(0, Math.min(1, v));
  const eio = (u) => (u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2), eout = (u) => 1 - Math.pow(1 - u, 3);
  const pop = (k, t0, d = 0.35) => eout(cl((k - t0) / d));
  const S = [];

  // 0 intro
  S.push({ draw: () => {
    const P = pen(201);
    P.text('Uo Uo no Mi', 500, 370, { size: 100, speed: 3 }); P.text('Model: Seiryu', 500, 470, { size: 72, speed: 3 });
    P.group('fruit'); fruit(P, 500, 810, 190);
    P.group(null); P.stamp('FISH → DRAGON?!', 500, 1160, { size: 80, color: 'navy', rot: -0.04 });
    return P;
  }, anim: (g, k) => g === 'fruit' ? { ox: 500, oy: 810, y: Math.sin(k * 3) * 16, rot: Math.sin(k * 2.2) * 0.05 } : null, sfx: [{ f: 0.0, kind: 'swell' }] });

  // 1 carp leaping up a waterfall
  S.push({ draw: () => {
    const P = pen(202);
    const fall = [[380, 520], [620, 520], [640, 1080], [360, 1080]]; P.fill(fall, { color: 'sky', alpha: 0.75 }); P.path([...fall, fall[0]], { w: 6, overshoot: false });
    for (let i = 0; i < 6; i++) P.line(410 + i * 40, 540, 405 + i * 42, 1060, { w: 3, color: 'white' });
    P.fill([[120, 520], [380, 520], [360, 1080], [120, 1080]], { color: 'gray', alpha: 0.6 }); P.fill([[620, 520], [880, 520], [880, 1080], [640, 1080]], { color: 'gray', alpha: 0.6 });
    P.fill(ellPoly(500, 1090, 260, 40), { color: 'white', alpha: 0.8 });
    P.group('carp'); const c = [[440, 1000], [520, 960], [570, 990], [520, 1030]]; P.fill(c, { color: 'orange' }); P.path([...c, c[0]], { w: 5, overshoot: false }); P.fill([[440, 1000], [400, 970], [405, 1035]], { color: 'red' }); P.circle(545, 988, 5, { w: 4 });
    P.group(null); P.stamp('LEAP!', 780, 440, { size: 120, color: 'red', rot: 0.06 });
    return P;
  }, anim: (g, k, D) => { if (g === 'carp') { const u = eio(cl(k / (D * 0.8))); return { y: -470 * u, ox: 500, oy: 995, rot: -1.3 * u, s: 1 + 0.4 * u }; } return null; }, sfx: [{ f: 0.1, kind: 'whoosh' }] });

  // 2 Mythical Zoan / strongest creature: a crown-like set of horns over the word
  S.push({ draw: () => {
    const P = pen(203);
    P.group('badge'); const st = starPoly(500, 800, 260, 10, 0.75); P.fill(st, { color: 'gold' }); P.path(st, { w: 6, overshoot: false }); P.fill(ellPoly(500, 800, 170, 170), { color: 'cream' }); P.circle(500, 800, 170, { w: 6 });
    P.text('No. 1', 500, 830, { size: 110, color: DEEP });
    P.group(null); P.stamp('MYTHICAL ZOAN', 500, 440, { size: 100, color: DEEP, rot: -0.04 }); P.stamp('STRONGEST CREATURE', 500, 1170, { size: 68, color: 'red', rot: 0.03 });
    return P;
  }, anim: (g, k) => g === 'badge' ? { ox: 500, oy: 800, rot: Math.sin(k * 2) * 0.08, s: 1 + 0.04 * Math.sin(k * 5) } : null, sfx: [{ f: 0.1, kind: 'swell' }] });

  // 3 a giant eastern dragon flying across the sky
  S.push({ draw: () => {
    const P = pen(204);
    P.group('clouds'); cloud(P, 220, 1060, 170, 50); cloud(P, 780, 1080, 190, 55);
    P.group('dragon'); dragon(P, 100, 820, 600, 110, 1.1);
    P.group(null); P.stamp('ROAAAR!', 500, 450, { size: 130, color: DEEP, rot: -0.04 });
    return P;
  }, anim: (g, k) => g === 'dragon' ? { ox: 500, oy: 820, y: Math.sin(k * 2) * 24, rot: Math.sin(k * 1.5) * 0.04 } : g === 'clouds' ? { x: Math.sin(k * 0.9) * 30 } : null, sfx: [{ f: 0.2, kind: 'thud' }] });

  // 4 Bolo Breath: a fire blast from the dragon head
  S.push({ draw: () => {
    const P = pen(205);
    P.group('dragon'); dragon(P, 60, 850, 300, 70, 0.9);
    P.group('_fire'); const f = [[500, 790], [900, 640], [940, 820], [900, 1000], [500, 830]]; P.fill(f, { color: 'orange' }); P.fill([[500, 800], [860, 730], [880, 820], [860, 910], [500, 820]], { color: 'yellow' }); P.path([...f, f[0]], { w: 5, color: 'red', overshoot: false });
    P.group(null); P.stamp('BOLO BREATH!', 500, 450, { size: 120, color: 'red', rot: -0.04 });
    return P;
  }, anim: (g, k, D) => { const t = D * 0.25; if (g === '_fire') return { alpha: k > t ? 1 : 0, ox: 500, oy: 810, sx: pop(k, t, 0.3) * (1 + 0.05 * Math.sin(k * 20)) || 0.01, sy: 1 + 0.06 * Math.sin(k * 17) }; if (g === 'dragon') return { ox: 400, oy: 850, rot: k < t ? -0.08 * (k / t) : 0.02 * Math.sin(k * 25) }; return null; }, sfx: [{ f: 0.25, kind: 'whoosh' }, { f: 0.3, kind: 'swell' }] });

  // 5 walking on flame clouds; a rock floats after a cloud touches it
  S.push({ draw: () => {
    const P = pen(206);
    P.group('c1'); flameCloud(P, 250, 1000, 130, 45);
    P.group('c2'); flameCloud(P, 520, 860, 130, 45);
    P.group('c3'); flameCloud(P, 790, 720, 130, 45);
    P.group('rock'); const r = lumpPoly(790, 620, 80, 60, 0.12, 5); P.fill(r, { color: 'gray' }); P.path(r, { w: 6, overshoot: false });
    P.group(null); P.stamp('FLAME CLOUDS', 500, 440, { size: 100, color: 'orange', rot: -0.04 }); P.stamp('FLOAT!', 500, 1160, { size: 100, color: DEEP, rot: 0.03 });
    return P;
  }, anim: (g, k) => { if (g === 'c1') return { y: Math.sin(k * 3) * 10 }; if (g === 'c2') return { y: Math.sin(k * 3 + 1) * 10 }; if (g === 'c3') return { y: Math.sin(k * 3 + 2) * 10 }; if (g === 'rock') return { y: -40 - Math.sin(k * 2) * 25, ox: 790, oy: 620, rot: Math.sin(k * 1.5) * 0.15 }; return null; }, sfx: [{ f: 0.2, kind: 'swell' }] });

  // 6 a whole island floating above the sea on flame clouds
  S.push({ draw: () => {
    const P = pen(207);
    P.fill([[60, 1080], [940, 1080], [940, 1140], [60, 1140]], { color: 'sky', alpha: 0.7 }); for (let i = 0; i < 6; i++) P.curve([[100 + i * 140, 1100], [135 + i * 140, 1085], [170 + i * 140, 1100]], { w: 4, color: DEEP });
    P.group('island'); const isl = [[220, 760], [780, 760], [700, 900], [560, 960], [420, 950], [290, 880]]; P.fill(isl, { color: 'brown', alpha: 0.85 }); P.path([...isl, isl[0]], { w: 6, overshoot: false });
    P.fill([[240, 760], [760, 760], [740, 720], [260, 720]], { color: 'green' }); const m = [[420, 720], [500, 580], [580, 720]]; P.fill(m, { color: 'gray' }); P.path([...m, m[0]], { w: 5, overshoot: false });
    flameCloud(P, 340, 960, 110, 36); flameCloud(P, 640, 970, 120, 38);
    P.group(null); P.stamp('A FLYING ISLAND', 500, 450, { size: 96, color: DEEP, rot: -0.04 });
    return P;
  }, anim: (g, k, D) => g === 'island' ? { ox: 500, oy: 860, y: 120 * (1 - eio(cl(k / (D * 0.5)))) + Math.sin(k * 1.8) * 14, rot: Math.sin(k * 1.2) * 0.02 } : null, sfx: [{ f: 0.1, kind: 'swell' }] });

  // 7 Kaifu: crescent wind blades slicing a stone pillar
  S.push({ draw: () => {
    const P = pen(208);
    P.line(80, 1080, 920, 1080, { w: 6 });
    P.group('top'); const t = [[680, 640], [820, 640], [820, 820], [680, 860]]; P.fill(t, { color: 'gray' }); P.path([...t, t[0]], { w: 6, overshoot: false });
    P.group('base'); const b = [[680, 860], [820, 820], [820, 1080], [680, 1080]]; P.fill(b, { color: 'gray' }); P.path([...b, b[0]], { w: 6, overshoot: false });
    P.group('_blade'); P.curve([[120, 760], [200, 820], [220, 920]], { w: 12, color: 'sky' }); P.curve([[150, 770], [215, 830], [230, 900]], { w: 5, color: 'white' });
    P.group(null); P.stamp('KAIFU!', 400, 450, { size: 140, color: DEEP, rot: -0.04 }); P.stamp('SLICE!', 750, 560, { size: 80, color: 'red', rot: 0.08 });
    return P;
  }, anim: (g, k, D) => { const u = cl(k / (D * 0.4)); if (g === '_blade') return { x: 520 * eio(u), alpha: u < 1 ? 1 : 0 }; if (g === 'top') { const v = eio(cl((k - D * 0.4) / (D * 0.5))); return { x: 60 * v, y: 30 * v, ox: 750, oy: 840, rot: 0.25 * v }; } return null; }, sfx: [{ f: 0.05, kind: 'whoosh' }, { f: 0.4, kind: 'zip' }] });

  // 8 Tatsumaki: a spinning tornado
  S.push({ draw: () => {
    const P = pen(209);
    P.group('tw'); for (let i = 0; i < 8; i++) { const y = 560 + i * 65, w = 300 - i * 32; P.ellipse(500, y, w, 26, { w: 7, color: i % 2 ? DEEP : 'sky' }); }
    P.group('_debris'); for (const [x, y] of [[200, 620], [800, 700], [240, 900], [780, 960]]) { const r = lumpPoly(x, y, 22, 18, 0.2, 4); P.fill(r, { color: 'brown' }); P.path(r, { w: 4, overshoot: false }); }
    P.group(null); P.stamp('TATSUMAKI!', 500, 440, { size: 120, color: DEEP, rot: -0.04 }); P.stamp('WHOOOSH', 500, 1160, { size: 90, color: 'red', rot: 0.03 });
    return P;
  }, anim: (g, k) => g === 'tw' ? { ox: 500, oy: 800, sx: 1 + 0.08 * Math.sin(k * 9), x: Math.sin(k * 3) * 30 } : g === '_debris' ? { ox: 500, oy: 800, rot: k * 2.2, s: 0.95 } : null, sfx: [{ f: 0.1, kind: 'whoosh' }, { f: 0.55, kind: 'whoosh' }] });

  // 9 a copy: a lab flask with a fruit inside, a smaller dragon coming out
  S.push({ draw: () => {
    const P = pen(210);
    P.group('flask'); const f = [[240, 600], [320, 600], [320, 760], [420, 1060], [140, 1060], [240, 760]]; P.fill(f, { color: 'sky', alpha: 0.4 }); P.path([...f, f[0]], { w: 6, overshoot: false }); P.fill([[175, 980], [385, 980], [420, 1060], [140, 1060]], { color: 'green', alpha: 0.7 });
    P.group('_bub'); for (const [x, y] of [[250, 940], [300, 900], [270, 860]]) P.circle(x, y, 12, { w: 4, color: 'green' });
    P.group('dragon'); dragon(P, 460, 860, 260, 60, 0.6);
    P.group(null); P.stamp('ARTIFICIAL COPY', 500, 450, { size: 90, color: DEEP, rot: -0.04 }); P.stamp('A DRAGON TOO!', 600, 1160, { size: 84, color: 'red', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => { if (g === '_bub') return { y: -((k * 80) % 120), alpha: 1 }; if (g === 'dragon') { const u = pop(k, D * 0.3, 0.6); return { ox: 460, oy: 860, s: 0.3 + 0.7 * u, alpha: k > D * 0.3 ? 1 : 0, y: Math.sin(k * 3) * 12 }; } return null; }, sfx: [{ f: 0.3, kind: 'boing' }] });

  // 10 weakness: a fruit sinking in water with a "no swim" sign, a cracked scale
  S.push({ draw: () => {
    const P = pen(211);
    P.fill([[60, 760], [940, 760], [940, 1120], [60, 1120]], { color: 'sky', alpha: 0.55 }); P.path([[60, 760], [940, 760]], { w: 6, color: DEEP, overshoot: false });
    P.group('fruit'); fruit(P, 320, 900, 100, { sparkles: false });
    P.group('scale'); const s = [[640, 860], [800, 860], [860, 960], [720, 1060], [580, 960]]; P.fill(s, { color: AZ }); P.path([...s, s[0]], { w: 6, overshoot: false });
    P.group('_crack'); P.path([[720, 870], [700, 930], [740, 970], [715, 1040]], { w: 6, color: 'graphite', overshoot: false });
    P.group(null); P.stamp("CAN'T SWIM", 320, 450, { size: 100, color: 'red', rot: -0.05 }); P.stamp('HAKI!', 730, 600, { size: 110, color: DEEP, rot: 0.06 });
    return P;
  }, anim: (g, k, D) => { if (g === 'fruit') return { y: 120 * eio(cl(k / D)), ox: 320, oy: 900, rot: Math.sin(k * 2) * 0.1 }; if (g === '_crack') return { alpha: k > D * 0.4 ? 1 : 0 }; if (g === 'scale') return { ox: 720, oy: 960, x: k > D * 0.4 && k < D * 0.5 ? Math.sin(k * 40) * 6 : 0 }; return null; }, sfx: [{ f: 0.4, kind: 'clink' }] });

  // 11 outro
  S.push({ draw: () => {
    const P = pen(212);
    P.group('fruit'); fruit(P, 360, 720, 170);
    P.group('q'); P.stamp('?', 770, 650, { size: 380, color: DEEP, rot: 0.12 });
    P.group(null);
    P.stamp('WHICH FRUIT NEXT?', 480, 1030, { size: 80, color: 'navy', rot: -0.03 });
    P.stamp('COMMENT!', 480, 1160, { size: 76, color: 'red', rot: 0.04 });
    return P;
  }, anim: (g, k) => g === 'fruit' ? { ox: 360, oy: 720, y: Math.sin(k * 3) * 14, rot: Math.sin(k * 2) * 0.06 } : g === 'q' ? { ox: 770, oy: 760, rot: Math.sin(k * 5) * 0.12 } : null, sfx: [] });

  globalThis.FRUIT_SCENES = S;
})();
