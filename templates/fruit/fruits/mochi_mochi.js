// Devil Fruit Files #14: Mochi Mochi no Mi. One sketch per narration line (same order as mochi_mochi.json).
// Original drawings: an original cream-and-pink fruit with swirl marks (colour nod only, no official pattern or shape), mochi blobs, donuts, a generic trident, a fortress, cannons, a teapot. No characters, no official designs.
(function () {
  const { pen, ellPoly } = globalThis.Sketch;
  const lumpPoly = (cx, cy, rx, ry, lump = 0.05, lumps = 6, rot = 0.3) => { const p = []; for (let i = 0; i <= 72; i++) { const a = rot + i / 72 * Math.PI * 2, r = 1 + lump * Math.sin(a * lumps); p.push([cx + Math.cos(a) * rx * r, cy + Math.sin(a) * ry * r]); } return p; };
  const starPoly = (cx, cy, r, n = 5, k = 0.45, rot = -Math.PI / 2) => { const p = []; for (let i = 0; i <= n * 2; i++) { const a = rot + i * Math.PI / n, rr = i % 2 ? r * k : r; p.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]); } return p; };
  function sparkle(P, x, y, r, color = 'pink') { const s = starPoly(x, y, r, 4, 0.3, 0); P.fill(s, { color, alpha: 0.95, speed: 6 }); P.path(s, { w: 3.5, overshoot: false, speed: 3 }); }
  const MOCHI = '#fff6ea', ROSE = '#e98bb0';
  function blob(P, cx, cy, rx, ry, color = MOCHI) { const b = lumpPoly(cx, cy, rx, ry, 0.08, 5); P.fill(b, { color }); P.path(b, { w: 6, overshoot: false }); P.fill(ellPoly(cx - rx * 0.35, cy - ry * 0.4, rx * 0.25, ry * 0.14), { color: 'white', alpha: 0.9 }); }
  function donut(P, cx, cy, r, glaze = 'pink') {
    const o = lumpPoly(cx, cy, r, r * 0.9, 0.03, 7); P.fill(o, { color: '#e2b07a' }); P.fill(lumpPoly(cx, cy - r * 0.05, r * 0.88, r * 0.76, 0.08, 9), { color: glaze, alpha: 0.95 });
    P.fill(ellPoly(cx, cy, r * 0.32, r * 0.26), { color: 'white' }); P.path(o, { w: 6, overshoot: false }); P.ellipse(cx, cy, r * 0.32, r * 0.26, { w: 5 });
    for (const [a, c] of [[0.4, 'yellow'], [1.5, 'sky'], [2.6, 'green'], [3.7, 'yellow'], [4.8, 'sky'], [5.6, 'green']]) { const x = cx + Math.cos(a) * r * 0.6, y = cy + Math.sin(a) * r * 0.52; P.line(x - 8, y - 4, x + 8, y + 4, { w: 6, color: c }); }
  }
  // the original fruit: round, cream with pink swirls, curly stem
  function fruit(P, cx, cy, r, { sparkles = true } = {}) {
    const body = lumpPoly(cx, cy, r, r * 0.95, 0.05, 8);
    P.path(body, { w: 7, overshoot: false });
    P.curve([[cx + 4, cy - r * 0.9], [cx + 14, cy - r * 1.15], [cx - r * 0.05, cy - r * 1.3], [cx - r * 0.22, cy - r * 1.24]], { w: 8, color: 'brown' });
    const leaf = [[cx + 8, cy - r * 1.0], [cx + r * 0.42, cy - r * 1.34], [cx + r * 0.85, cy - r * 1.18], [cx + r * 0.6, cy - r * 0.98], [cx + 8, cy - r * 1.0]];
    P.curve(leaf, { w: 5.5 });
    P.fill(body, { color: MOCHI, alpha: 0.98 });
    for (const [sx, sy] of [[-0.45, -0.2], [0.2, -0.35], [-0.1, 0.35], [0.5, 0.25], [-0.55, 0.4]]) { const x = cx + sx * r, y = cy + sy * r, u = r * 0.13; P.curve([[x - u, y], [x, y - u], [x + u, y], [x, y + u * 0.6], [x - u * 0.3, y]], { w: 5, color: ROSE }); }
    P.fill(ellPoly(cx - r * 0.38, cy - r * 0.52, r * 0.24, r * 0.13), { color: 'white', alpha: 0.9 });
    P.fill(leaf.slice(0, 4), { color: 'green', alpha: 0.9 });
    P.fill(ellPoly(cx + r * 0.1, cy + r * 1.04, r * 0.85, r * 0.13), { color: 'rgba(80,30,50,0.22)', alpha: 1, speed: 6 });
    if (sparkles) { sparkle(P, cx - r * 1.15, cy - r * 0.6, 26); sparkle(P, cx + r * 1.2, cy - r * 0.2, 20, 'gold'); sparkle(P, cx + r * 0.95, cy + r * 0.85, 16); }
  }
  function trident(P, x, y0, y1) {
    P.line(x, y0 + 60, x, y1, { w: 10, color: 'brown' });
    const h = [[x - 60, y0 + 70], [x + 60, y0 + 70]]; P.path(h, { w: 9, color: 'gray', overshoot: false });
    for (const dx of [-60, 0, 60]) { const t = [[x + dx - 12, y0 + 70], [x + dx, y0 - (dx ? 0 : 30)], [x + dx + 12, y0 + 70]]; P.fill(t, { color: 'gray' }); P.path([...t, t[0]], { w: 5, overshoot: false }); }
  }

  const cl = (v) => Math.max(0, Math.min(1, v));
  const eio = (u) => (u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2), eout = (u) => 1 - Math.pow(1 - u, 3);
  const pop = (k, t0, d = 0.35) => eout(cl((k - t0) / d));
  const S = [];

  // 0 intro
  S.push({ draw: () => {
    const P = pen(301);
    P.text('Mochi Mochi no Mi', 500, 400, { size: 96, speed: 3 });
    P.group('fruit'); fruit(P, 500, 790, 200);
    P.group(null); P.stamp('STICKY POWER!', 500, 1160, { size: 84, color: 'navy', rot: -0.04 });
    return P;
  }, anim: (g, k) => g === 'fruit' ? { ox: 500, oy: 790, y: Math.sin(k * 3) * 16, sx: 1 + 0.04 * Math.sin(k * 4), sy: 1 - 0.04 * Math.sin(k * 4) } : null, sfx: [{ f: 0.0, kind: 'swell' }] });

  // 1 create, control, become: three mochi blobs
  S.push({ draw: () => {
    const P = pen(302);
    P.group('b1'); blob(P, 220, 800, 120, 100);
    P.group('b2'); blob(P, 500, 820, 130, 110);
    P.group('b3'); blob(P, 780, 800, 120, 100);
    P.group(null);
    P.text('CREATE', 220, 990, { size: 52, color: 'navy' }); P.text('CONTROL', 500, 1010, { size: 52, color: 'navy' }); P.text('BECOME', 780, 990, { size: 52, color: 'navy' });
    P.stamp('SPECIAL PARAMECIA', 500, 460, { size: 80, color: ROSE, rot: -0.04 });
    return P;
  }, anim: (g, k) => { const ph = { b1: 0, b2: 1, b3: 2 }[g]; if (ph === undefined) return null; const ox = [220, 500, 780][ph]; return { ox, oy: 900, sx: 1 + 0.1 * Math.sin(k * 4 + ph), sy: 1 - 0.1 * Math.sin(k * 4 + ph) }; }, sfx: [{ f: 0.15, kind: 'boing' }, { f: 0.45, kind: 'boing' }] });

  // 2 a son of Big Mom, a Sweet Commander: a cake with three candles and a commander star
  S.push({ draw: () => {
    const P = pen(303);
    const t1 = [[260, 900], [740, 900], [740, 1080], [260, 1080]]; P.fill(t1, { color: 'pink' }); P.path([...t1, t1[0]], { w: 6, overshoot: false });
    const t2 = [[330, 760], [670, 760], [670, 900], [330, 900]]; P.fill(t2, { color: MOCHI }); P.path([...t2, t2[0]], { w: 6, overshoot: false });
    for (let i = 0; i < 7; i++) P.curve([[270 + i * 68, 900], [304 + i * 68, 935], [338 + i * 68, 900]], { w: 5, color: 'white' });
    P.fill(ellPoly(500, 1090, 300, 26), { color: 'gray', alpha: 0.4 });
    for (const x of [400, 500, 600]) { P.fill([[x - 10, 660], [x + 10, 660], [x + 10, 760], [x - 10, 760]], { color: 'sky' }); P.line(x, 660, x, 640, { w: 4 }); }
    P.group('_flames'); for (const x of [400, 500, 600]) { const f = [[x, 590], [x + 16, 625], [x, 645], [x - 16, 625]]; P.fill(f, { color: 'orange' }); P.path([...f, f[0]], { w: 4, overshoot: false }); }
    P.group('star'); const st = starPoly(820, 620, 90, 5, 0.45); P.fill(st, { color: 'gold' }); P.path(st, { w: 6, overshoot: false });
    P.group(null); P.stamp('SWEET COMMANDER', 480, 440, { size: 82, color: 'red', rot: -0.04 });
    return P;
  }, anim: (g, k) => g === '_flames' ? { ox: 500, oy: 645, sy: 1 + 0.12 * Math.sin(k * 14), sx: 1 + 0.04 * Math.sin(k * 11) } : g === 'star' ? { ox: 820, oy: 620, rot: k * 0.8, s: 1 + 0.06 * Math.sin(k * 5) } : null, sfx: [{ f: 0.15, kind: 'swell' }] });

  // 3 made by people, not nature: a wooden mallet pounding rice in a mortar vs a little cloud labelled nature
  S.push({ draw: () => {
    const P = pen(304);
    const m = [[300, 900], [620, 900], [580, 1080], [340, 1080]]; P.fill(m, { color: 'brown', alpha: 0.85 }); P.path([...m, m[0]], { w: 6, overshoot: false });
    blob(P, 460, 890, 130, 40);
    P.group('mallet'); P.line(700, 520, 520, 760, { w: 12, color: 'brown' }); const hd = [[460, 720], [560, 650], [620, 730], [520, 800]]; P.fill(hd, { color: '#c08850' }); P.path([...hd, hd[0]], { w: 6, overshoot: false });
    P.group(null);
    const c = lumpPoly(800, 900, 110, 60, 0.13, 7); P.fill(c, { color: 'sky', alpha: 0.6 }); P.path(c, { w: 5, overshoot: false });
    P.line(720, 840, 880, 960, { w: 9, color: 'red' }); P.line(880, 840, 720, 960, { w: 9, color: 'red' });
    P.stamp('MAN-MADE', 400, 440, { size: 110, color: 'navy', rot: -0.04 }); P.stamp('NOT A LOGIA', 500, 1170, { size: 82, color: 'red', rot: 0.03 });
    return P;
  }, anim: (g, k) => g === 'mallet' ? { ox: 700, oy: 520, rot: -0.35 * Math.pow(Math.abs(Math.sin(k * 3)), 0.6) } : null, sfx: [{ f: 0.2, kind: 'thud' }, { f: 0.55, kind: 'thud' }] });

  // 4 attack sinks into mochi: a generic fist-shaped boxing glove sinking into a blob
  S.push({ draw: () => {
    const P = pen(305);
    P.group('blob'); blob(P, 640, 820, 230, 210);
    P.group('glove'); const gl = lumpPoly(260, 820, 110, 90, 0.08, 4); P.fill(gl, { color: 'red' }); P.path(gl, { w: 6, overshoot: false }); const cuff = [[110, 770], [160, 770], [160, 870], [110, 870]]; P.fill(cuff, { color: 'white' }); P.path([...cuff, cuff[0]], { w: 5, overshoot: false });
    P.group(null); P.stamp('NO HAKI?', 500, 450, { size: 120, color: 'red', rot: -0.04 }); P.stamp('SQUISH!', 600, 1150, { size: 100, color: ROSE, rot: 0.04 });
    return P;
  }, anim: (g, k, D) => { const u = eio(cl(k / (D * 0.5))); if (g === 'glove') return { x: 260 * u }; if (g === 'blob') return { ox: 640, oy: 820, sx: 1 - 0.08 * u + 0.03 * Math.sin(k * 8) * u, sy: 1 + 0.06 * u }; return null; }, sfx: [{ f: 0.15, kind: 'whoosh' }, { f: 0.5, kind: 'boing' }] });

  // 5 stretchy tendrils and a huge mochi fist
  S.push({ draw: () => {
    const P = pen(306);
    P.group('tendril'); const pts = []; for (let i = 0; i <= 20; i++) { const t = i / 20; pts.push([120 + t * 520, 1060 - t * 360 + Math.sin(t * 7) * 60]); }
    P.curve(pts, { w: 44, color: MOCHI }); P.curve(pts, { w: 6 });
    P.group('fist'); const f = lumpPoly(720, 640, 150, 130, 0.07, 4); P.fill(f, { color: MOCHI }); P.path(f, { w: 7, overshoot: false }); for (let i = 0; i < 3; i++) P.curve([[640 + i * 55, 560], [660 + i * 55, 600], [650 + i * 55, 650]], { w: 5 });
    P.group(null); P.stamp('STRETCH!', 300, 450, { size: 110, color: ROSE, rot: -0.05 }); P.stamp('MOCHI FIST', 620, 1150, { size: 90, color: 'navy', rot: 0.03 });
    return P;
  }, anim: (g, k) => g === 'fist' ? { ox: 720, oy: 640, s: 1 + 0.08 * Math.sin(k * 4), y: Math.sin(k * 3) * 14 } : g === 'tendril' ? { ox: 120, oy: 1060, rot: Math.sin(k * 2) * 0.04 } : null, sfx: [{ f: 0.2, kind: 'boing' }] });

  // 6 donut-shaped arms: a ring of donuts
  S.push({ draw: () => {
    const P = pen(307);
    P.group('ring'); const pos = [[500, 620], [690, 720], [690, 920], [500, 1020], [310, 920], [310, 720]];
    pos.forEach(([x, y], i) => donut(P, x, y, 78, ['pink', 'gold', 'lilac'][i % 3]));
    P.group('heart'); const h = []; for (let i = 0; i <= 40; i++) { const t = i / 40 * Math.PI * 2; h.push([500 + 60 * Math.pow(Math.sin(t), 3), 812 - (48 * Math.cos(t) - 18 * Math.cos(2 * t) - 8 * Math.cos(3 * t) - 4 * Math.cos(4 * t))]); }
    P.fill(h, { color: 'red' }); P.path(h, { w: 5, overshoot: false });
    P.group(null); P.stamp('DONUT LOVER', 500, 450, { size: 100, color: ROSE, rot: -0.04 });
    return P;
  }, anim: (g, k) => g === 'ring' ? { ox: 500, oy: 820, rot: k * 0.5 } : g === 'heart' ? { ox: 500, oy: 812, s: 1 + 0.15 * Math.abs(Math.sin(k * 4)) } : null, sfx: [{ f: 0.25, kind: 'beat' }, { f: 0.6, kind: 'beat' }] });

  // 7 a trident pulled out of a mochi blob
  S.push({ draw: () => {
    const P = pen(308);
    P.group('blob'); blob(P, 500, 960, 260, 130);
    P.group('tri'); trident(P, 500, 560, 980);
    P.group(null); P.stamp('MOGURA', 500, 440, { size: 120, color: 'navy', rot: -0.04 }); sparkle(P, 680, 560, 30, 'gold'); sparkle(P, 320, 620, 22, 'sky');
    return P;
  }, anim: (g, k, D) => { if (g === 'tri') { const u = eio(cl(k / (D * 0.6))); return { y: 360 * (1 - u), ox: 500, oy: 760, rot: Math.sin(k * 3) * 0.03 * u }; } if (g === 'blob') return { ox: 500, oy: 960, sx: 1 + 0.04 * Math.sin(k * 5), sy: 1 - 0.04 * Math.sin(k * 5) }; return null; }, sfx: [{ f: 0.1, kind: 'zip' }, { f: 0.6, kind: 'clink' }] });

  // 8 awakening: a room whose floor, walls and ceiling droop into mochi
  S.push({ draw: () => {
    const P = pen(309);
    const room = [[140, 560], [860, 560], [860, 1100], [140, 1100]]; P.fill(room, { color: '#d9cbb8', alpha: 0.6 }); P.path([...room, room[0]], { w: 6, overshoot: false });
    for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) P.rect(170 + c * 170 + (r % 2) * 40, 620 + r * 110, 130, 70, { w: 3, color: 'gray' });
    P.group('drip'); for (const x of [260, 440, 620, 780]) { const d = [[x - 40, 560], [x + 40, 560], [x + 24, 650], [x, 700], [x - 24, 650]]; P.fill(d, { color: MOCHI }); P.path([...d, d[0]], { w: 5, overshoot: false }); }
    P.group('floor'); for (const x of [250, 500, 750]) { const w = lumpPoly(x, 1080, 110, 50, 0.15, 5); P.fill(w, { color: MOCHI }); P.path(w, { w: 5, overshoot: false }); }
    P.group(null); P.stamp('AWAKENED!', 500, 440, { size: 120, color: ROSE, rot: -0.04 }); P.stamp('EVERYTHING IS MOCHI', 500, 1180, { size: 66, color: 'navy', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => { const u = eio(cl(k / (D * 0.7))); if (g === 'drip') return { ox: 500, oy: 560, sy: 1 + 0.6 * u + 0.05 * Math.sin(k * 5) }; if (g === 'floor') return { ox: 500, oy: 1100, sy: 1 + 0.6 * u, sx: 1 + 0.03 * Math.sin(k * 4) }; return null; }, sfx: [{ f: 0.2, kind: 'swell' }] });

  // 9 a fortress cannon plugged with mochi, then it blows
  S.push({ draw: () => {
    const P = pen(310);
    const w = [[120, 700], [880, 700], [880, 1100], [120, 1100]]; P.fill(w, { color: 'gray', alpha: 0.7 }); P.path([...w, w[0]], { w: 6, overshoot: false });
    for (let i = 0; i < 6; i++) { const b = [[120 + i * 130, 640], [190 + i * 130, 640], [190 + i * 130, 700], [120 + i * 130, 700]]; P.fill(b, { color: 'gray', alpha: 0.7 }); P.path([...b, b[0]], { w: 5, overshoot: false }); }
    P.group('can'); const c = [[300, 860], [600, 820], [600, 900], [300, 940]]; P.fill(c, { color: 'graphite' }); P.path([...c, c[0]], { w: 6, overshoot: false }); blob(P, 610, 860, 50, 50);
    P.group('_boom'); const b = starPoly(560, 860, 230, 12, 0.55); P.fill(b, { color: 'orange' }); P.fill(starPoly(560, 860, 140, 10, 0.55), { color: 'yellow' }); P.path(b, { w: 6, color: 'red', overshoot: false });
    P.group(null); P.stamp('PLUGGED!', 400, 450, { size: 110, color: ROSE, rot: -0.04 });
    return P;
  }, anim: (g, k, D) => { const t = D * 0.45; if (g === '_boom') return { alpha: k > t ? 1 : 0, ox: 560, oy: 860, s: (pop(k, t, 0.3) || 0.01) * (1 + 0.04 * Math.sin(k * 20)) }; if (g === 'can') return { ox: 450, oy: 880, x: k < t ? Math.sin(k * 30) * 4 * (k / t) : 0 }; return null; }, sfx: [{ f: 0.45, kind: 'thud' }, { f: 0.47, kind: 'swell' }] });

  // 10 weakness: a teapot pours liquid on a mochi blob, it goes runny
  S.push({ draw: () => {
    const P = pen(311);
    P.group('pot'); const pot = lumpPoly(330, 600, 130, 100, 0.03, 4); P.fill(pot, { color: 'sky' }); P.path(pot, { w: 6, overshoot: false }); P.path([[450, 580], [560, 520], [575, 545], [455, 625]], { w: 6, overshoot: false }); P.ellipse(330, 495, 40, 14, { w: 5 }); P.curve([[200, 560], [150, 600], [205, 650]], { w: 6 });
    P.group('_pour'); P.curve([[570, 540], [610, 640], [620, 800]], { w: 16, color: 'sky' });
    P.group('blob'); blob(P, 640, 960, 200, 110);
    P.group(null); P.stamp('LESS STICKY', 500, 1160, { size: 100, color: 'red', rot: 0.03 }); P.stamp('LIQUID!', 760, 450, { size: 100, color: 'navy', rot: 0.05 });
    return P;
  }, anim: (g, k, D) => { const u = eio(cl(k / (D * 0.8))); if (g === 'pot') return { ox: 330, oy: 600, rot: 0.15 * eio(cl(k / (D * 0.2))) }; if (g === '_pour') return { alpha: k > D * 0.2 ? 1 : 0, ox: 600, oy: 540, sy: 1 + 0.05 * Math.sin(k * 12) }; if (g === 'blob') return { ox: 640, oy: 1070, sx: 1 + 0.35 * u, sy: 1 - 0.4 * u }; return null; }, sfx: [{ f: 0.25, kind: 'swell' }] });

  // 11 outro
  S.push({ draw: () => {
    const P = pen(312);
    P.group('fruit'); fruit(P, 360, 720, 170);
    P.group('q'); P.stamp('?', 770, 650, { size: 380, color: ROSE, rot: 0.12 });
    P.group(null);
    P.stamp('WHICH FRUIT NEXT?', 480, 1030, { size: 80, color: 'navy', rot: -0.03 });
    P.stamp('COMMENT!', 480, 1160, { size: 76, color: 'red', rot: 0.04 });
    return P;
  }, anim: (g, k) => g === 'fruit' ? { ox: 360, oy: 720, y: Math.sin(k * 3) * 14, rot: Math.sin(k * 2) * 0.06 } : g === 'q' ? { ox: 770, oy: 760, rot: Math.sin(k * 5) * 0.12 } : null, sfx: [] });

  globalThis.FRUIT_SCENES = S;
})();
