// Devil Fruit Files #22: Bara Bara no Mi. One sketch per narration line (same order as bara_bara.json).
// Original drawings: an original round red-violet fruit with cream swirls and dotted "cut" lines (colour nod only, no official pattern or shape),
// a circus tent, a pirate ship and a treasure chest, a fruit in a startled mouth-bubble, floating gloves and boots, a sword passing through,
// a flying fist, boots on the ground with a range ring, a feather tickling a glove, ropes tying pieces, a crown and a wanted-style poster with no face.
// No characters, no official designs.
(function () {
  const { pen, ellPoly } = globalThis.Sketch;
  const lumpPoly = (cx, cy, rx, ry, lump = 0.05, lumps = 6, rot = 0.3) => { const p = []; for (let i = 0; i <= 72; i++) { const a = rot + i / 72 * Math.PI * 2, r = 1 + lump * Math.sin(a * lumps); p.push([cx + Math.cos(a) * rx * r, cy + Math.sin(a) * ry * r]); } return p; };
  const starPoly = (cx, cy, r, n = 5, k = 0.45, rot = -Math.PI / 2) => { const p = []; for (let i = 0; i <= n * 2; i++) { const a = rot + i * Math.PI / n, rr = i % 2 ? r * k : r; p.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]); } return p; };
  function sparkle(P, x, y, r, color = 'yellow') { const s = starPoly(x, y, r, 4, 0.3, 0); P.fill(s, { color, alpha: 0.95, speed: 6 }); P.path(s, { w: 3.5, overshoot: false, speed: 3 }); }
  const VIOLET = '#b0306a';
  // the original fruit: round red-violet body, cream swirls, dotted cut lines
  function fruit(P, cx, cy, r, { sparkles = true } = {}) {
    const body = lumpPoly(cx, cy, r, r * 0.95, 0.06, 6);
    P.path(body, { w: 7, overshoot: false });
    P.curve([[cx + 4, cy - r * 0.92], [cx + 14, cy - r * 1.16], [cx - r * 0.06, cy - r * 1.3], [cx - r * 0.2, cy - r * 1.24]], { w: 8, color: 'graphite' });
    const leaf = [[cx + 8, cy - r * 1.0], [cx + r * 0.42, cy - r * 1.34], [cx + r * 0.85, cy - r * 1.18], [cx + r * 0.6, cy - r * 0.98], [cx + 8, cy - r * 1.0]];
    P.curve(leaf, { w: 5.5 });
    P.fill(body, { color: VIOLET, alpha: 0.95 });
    P.fill(lumpPoly(cx + r * 0.2, cy + r * 0.25, r * 0.62, r * 0.52, 0.05, 4), { color: 'purple', alpha: 0.4, speed: 6 });
    for (const [dx, dy, s] of [[-0.35, -0.2, 0.28], [0.32, 0.25, 0.3], [-0.2, 0.42, 0.18]]) { const x = cx + dx * r, y = cy + dy * r, rr = s * r; const c = []; for (let i = 0; i <= 26; i++) { const a = i / 26 * Math.PI * 3.2, q = rr * (1 - i / 34); c.push([x + Math.cos(a) * q, y + Math.sin(a) * q]); } P.curve(c, { w: 6, color: 'cream' }); }
    for (const [x1, y1, x2, y2] of [[-0.9, -0.1, 0.9, 0.05], [0.05, -0.9, -0.1, 0.9]]) for (let i = 0; i < 9; i++) { const u = i / 9, v = (i + 0.5) / 9; P.line(cx + r * (x1 + (x2 - x1) * u), cy + r * (y1 + (y2 - y1) * u), cx + r * (x1 + (x2 - x1) * v), cy + r * (y1 + (y2 - y1) * v), { w: 4, color: 'white' }); }
    P.fill(ellPoly(cx - r * 0.42, cy - r * 0.6, r * 0.2, r * 0.1), { color: 'white', alpha: 0.6 });
    P.fill(leaf.slice(0, 4), { color: 'green', alpha: 0.9 });
    P.fill(ellPoly(cx + r * 0.1, cy + r * 1.05, r * 0.85, r * 0.13), { color: 'rgba(20,25,40,0.3)', alpha: 1, speed: 6 });
    if (sparkles) { sparkle(P, cx - r * 1.15, cy - r * 0.6, 26, 'yellow'); sparkle(P, cx + r * 1.2, cy - r * 0.2, 20, 'pink'); sparkle(P, cx + r * 0.95, cy + r * 0.85, 16, 'yellow'); }
  }
  // a generic white glove (no character)
  function glove(P, x, y, s = 1, color = 'white') {
    const g = [[x - 40 * s, y + 50 * s], [x - 45 * s, y - 10 * s], [x - 55 * s, y - 40 * s], [x - 38 * s, y - 45 * s], [x - 28 * s, y - 20 * s], [x - 26 * s, y - 70 * s], [x - 10 * s, y - 72 * s], [x - 6 * s, y - 30 * s], [x - 2 * s, y - 78 * s], [x + 14 * s, y - 76 * s], [x + 14 * s, y - 30 * s], [x + 22 * s, y - 68 * s], [x + 36 * s, y - 64 * s], [x + 34 * s, y - 20 * s], [x + 45 * s, y - 40 * s], [x + 55 * s, y - 30 * s], [x + 42 * s, y + 10 * s], [x + 40 * s, y + 50 * s]];
    P.fill(g, { color }); P.path([...g, g[0]], { w: 5, overshoot: false });
    const cuff = [[x - 48 * s, y + 50 * s], [x + 48 * s, y + 50 * s], [x + 50 * s, y + 78 * s], [x - 50 * s, y + 78 * s]]; P.fill(cuff, { color: 'red' }); P.path([...cuff, cuff[0]], { w: 5, overshoot: false });
  }
  function boot(P, x, y, s = 1, color = 'brown') {
    const b = [[x - 30 * s, y - 110 * s], [x + 30 * s, y - 110 * s], [x + 32 * s, y - 20 * s], [x + 80 * s, y - 10 * s], [x + 85 * s, y + 20 * s], [x - 34 * s, y + 20 * s]];
    P.fill(b, { color }); P.path([...b, b[0]], { w: 5, overshoot: false }); P.line(x - 34 * s, y + 4 * s, x + 84 * s, y + 4 * s, { w: 4 });
  }
  function rope(P, pts) { P.curve(pts, { w: 10, color: '#c8a060' }); for (let i = 0; i < pts.length - 1; i++) { const [a, b] = [pts[i], pts[i + 1]]; P.line((a[0] + b[0]) / 2 - 8, (a[1] + b[1]) / 2 - 8, (a[0] + b[0]) / 2 + 8, (a[1] + b[1]) / 2 + 8, { w: 3, color: 'brown' }); } }
  const cl = (v) => Math.max(0, Math.min(1, v));
  const eio = (u) => (u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2), eout = (u) => 1 - Math.pow(1 - u, 3);
  const S = [];

  // 0 intro: the fruit floats, then splits in two along its cut line and bobs back together
  S.push({ draw: () => {
    const P = pen(2201);
    P.text('Bara Bara no Mi', 500, 400, { size: 96, speed: 3 });
    P.group('fruit'); fruit(P, 500, 760, 190);
    P.group(null); P.stamp('CHOP CHOP!', 500, 1170, { size: 104, color: 'red', rot: -0.04 });
    return P;
  }, anim: (g, k) => g === 'fruit' ? { ox: 500, oy: 760, y: Math.sin(k * 2.4) * 14, rot: Math.sin(k * 1.8) * 0.06, s: 1 + 0.03 * Math.sin(k * 4) } : null, sfx: [{ f: 0.0, kind: 'swell' }] });

  // 1 a striped circus tent with a flag, a juggling ball bouncing
  S.push({ draw: () => {
    const P = pen(2202);
    P.group('tent');
    const roof = [[260, 760], [500, 560], [740, 760]]; P.fill(roof, { color: 'red' }); P.path([...roof, roof[0]], { w: 7, overshoot: false });
    for (const x of [340, 420, 580, 660]) P.line(500, 560, x, 760, { w: 5, color: 'white' });
    const wall = [[280, 760], [720, 760], [720, 1060], [280, 1060]]; P.fill(wall, { color: 'cream' }); P.path([...wall, wall[0]], { w: 7, overshoot: false });
    for (let i = 0; i < 5; i++) { const st = [[300 + i * 88, 760], [344 + i * 88, 760], [344 + i * 88, 1060], [300 + i * 88, 1060]]; P.fill(st, { color: 'red', alpha: 0.85 }); }
    const door = [[450, 1060], [500, 900], [550, 1060]]; P.fill(door, { color: 'graphite' }); P.path(door, { w: 5, overshoot: false });
    P.line(500, 560, 500, 500, { w: 6 }); P.group('flag'); const fl = [[500, 500], [580, 515], [500, 535]]; P.fill(fl, { color: 'yellow' }); P.path([...fl, fl[0]], { w: 4, overshoot: false });
    P.group('ball'); P.fill(ellPoly(840, 980, 55, 55), { color: 'red' }); P.circle(840, 980, 55, { w: 6 }); P.fill(ellPoly(822, 962, 14, 9), { color: 'white', alpha: 0.7 });
    P.group('_sp'); sparkle(P, 180, 640, 26, 'yellow'); sparkle(P, 820, 620, 22, 'pink');
    P.group(null); P.stamp('PARAMECIA', 500, 440, { size: 120, color: 'navy', rot: -0.04 }); P.stamp('THE CLOWN', 500, 1170, { size: 104, color: 'red', rot: 0.03 });
    return P;
  }, anim: (g, k) => g === 'ball' ? { ox: 840, oy: 1035, y: -Math.abs(Math.sin(k * 3.2)) * 180, sy: 1 - 0.12 * Math.max(0, Math.cos(k * 3.2) ** 8) } : g === 'flag' ? { ox: 500, oy: 517, sx: 1 + 0.15 * Math.sin(k * 6) } : g === 'tent' ? { ox: 500, oy: 1060, sy: 1 + 0.01 * Math.sin(k * 2) } : g === '_sp' ? { alpha: 0.4 + 0.6 * Math.abs(Math.sin(k * 4)) } : null, sfx: [{ f: 0.1, kind: 'boing' }, { f: 0.5, kind: 'boing' }] });

  // 2 a ship's deck with a treasure chest; the fruit sits on top, a price tag swings
  S.push({ draw: () => {
    const P = pen(2203);
    P.curve([[40, 1080], [250, 1050], [500, 1090], [750, 1050], [960, 1080]], { w: 6, color: 'blue' });
    const hull = [[100, 960], [900, 960], [820, 1070], [180, 1070]]; P.fill(hull, { color: 'brown' }); P.path([...hull, hull[0]], { w: 7, overshoot: false });
    for (let x = 160; x < 880; x += 90) P.line(x, 960, x + 10, 1060, { w: 3, color: 'graphite' });
    const ch = [[330, 820], [570, 820], [570, 960], [330, 960]]; P.fill(ch, { color: 'brown' }); P.path([...ch, ch[0]], { w: 7, overshoot: false });
    const lid = [[320, 820], [580, 820], [560, 760], [340, 760]]; P.fill(lid, { color: '#7a4420' }); P.path([...lid, lid[0]], { w: 6, overshoot: false });
    P.rect(430, 840, 40, 40, { w: 5, color: 'gold' }); for (const x of [360, 540]) P.line(x, 760, x, 960, { w: 8, color: 'gold' });
    P.group('fruit'); fruit(P, 450, 660, 80, { sparkles: false });
    P.group('tag'); P.line(560, 640, 680, 700, { w: 4 }); const tg = [[680, 670], [880, 670], [900, 730], [880, 790], [680, 790]]; P.fill(tg, { color: 'cream' }); P.path([...tg, tg[0]], { w: 5, overshoot: false }); P.stamp('100,000,000', 785, 735, { size: 40, color: 'green', rot: 0 });
    P.group('_coins'); for (const [x, y] of [[180, 700], [240, 610], [860, 560], [140, 820]]) { P.fill(ellPoly(x, y, 24, 24), { color: 'gold' }); P.circle(x, y, 24, { w: 4 }); }
    P.group(null); P.stamp('ROGER\'S SHIP', 500, 440, { size: 110, color: 'navy', rot: -0.04 }); P.stamp('$$$ BERRIES', 500, 1170, { size: 96, color: 'green', rot: 0.03 });
    return P;
  }, anim: (g, k) => g === 'tag' ? { ox: 560, oy: 640, rot: Math.sin(k * 3) * 0.12 } : g === 'fruit' ? { ox: 450, oy: 740, y: -Math.abs(Math.sin(k * 2.5)) * 18 } : g === '_coins' ? { y: Math.sin(k * 3) * 10, alpha: 0.6 + 0.4 * Math.abs(Math.sin(k * 4)) } : null, sfx: [{ f: 0.2, kind: 'clink' }, { f: 0.55, kind: 'clink' }] });

  // 3 a big startled "!" and the fruit dropping down into a gulp swirl
  S.push({ draw: () => {
    const P = pen(2204);
    P.group('bang'); const b = starPoly(280, 700, 170, 10, 0.6); P.fill(b, { color: 'yellow' }); P.path(b, { w: 6, overshoot: false }); P.stamp('!', 280, 760, { size: 200, color: 'red', rot: 0.05 });
    P.group('_swirl'); const sw = []; for (let i = 0; i <= 60; i++) { const a = i / 60 * Math.PI * 5, q = 130 * (1 - i / 64); sw.push([700 + Math.cos(a) * q, 900 + Math.sin(a) * q * 0.6]); } P.curve(sw, { w: 7, color: 'navy' });
    P.group('fruit'); fruit(P, 700, 620, 75, { sparkles: false });
    P.group(null); P.stamp('BOO!', 500, 440, { size: 130, color: 'red', rot: -0.04 }); P.stamp('GULP!', 600, 1170, { size: 120, color: 'purple', rot: 0.04 });
    return P;
  }, anim: (g, k, D) => { if (g === 'fruit') { const u = eio(cl((k - D * 0.3) / (D * 0.45))); return { ox: 700, oy: 620, y: 280 * u, s: 1 - 0.9 * u, rot: 4 * u, alpha: 1 - cl((k - D * 0.7) / (D * 0.1)) }; } if (g === 'bang') { const v = eout(cl(k / (D * 0.15))); return { ox: 280, oy: 700, s: 0.3 + 0.7 * v + 0.05 * Math.sin(k * 12) }; } if (g === '_swirl') return { ox: 700, oy: 900, rot: k * 2 }; return null; }, sfx: [{ f: 0.02, kind: 'thud' }, { f: 0.5, kind: 'chomp' }] });

  // 4 a pair of gloves and boots and a coat drift apart and float
  S.push({ draw: () => {
    const P = pen(2205);
    P.group('coat'); const ct = [[400, 660], [600, 660], [650, 900], [350, 900]]; P.fill(ct, { color: 'blue' }); P.path([...ct, ct[0]], { w: 7, overshoot: false }); P.line(500, 660, 500, 900, { w: 5 }); for (const y of [720, 780, 840]) P.fill(ellPoly(520, y, 9, 9), { color: 'gold' });
    P.group('gl'); glove(P, 230, 700, 1);
    P.group('gr'); glove(P, 770, 700, 1);
    P.group('bl'); boot(P, 380, 1040, 0.9);
    P.group('br'); boot(P, 610, 1040, 0.9);
    P.line(80, 1062, 920, 1062, { w: 6, color: 'graphite' });
    P.group(null); P.stamp('SPLIT!', 500, 440, { size: 140, color: 'red', rot: -0.04 }); P.stamp('FLOATING PARTS', 500, 1170, { size: 86, color: 'navy', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => { const u = eio(cl(k / (D * 0.4))); if (g === 'gl') return { x: -40 * u + Math.sin(k * 2.2) * 14, y: -60 * u + Math.sin(k * 3) * 18, rot: -0.2 * u }; if (g === 'gr') return { x: 40 * u + Math.sin(k * 2.6) * 14, y: -80 * u + Math.cos(k * 2.7) * 18, rot: 0.2 * u }; if (g === 'coat') return { ox: 500, oy: 780, y: -40 * u + Math.sin(k * 2) * 12, rot: Math.sin(k * 1.6) * 0.05 }; return null; }, sfx: [{ f: 0.05, kind: 'whoosh' }, { f: 0.3, kind: 'flap' }] });

  // 5 a sword swings through a floating glove: the glove splits and comes back together
  S.push({ draw: () => {
    const P = pen(2206);
    P.group('top'); glove(P, 600, 760, 1.5);
    P.group('sword'); const bl = [[160, 980], [520, 620], [545, 640], [185, 1000]]; P.fill(bl, { color: 'gray' }); P.path([...bl, bl[0]], { w: 6, overshoot: false }); P.line(130, 950, 215, 1035, { w: 12, color: 'gold' }); P.line(100, 1060, 160, 1000, { w: 16, color: 'brown' });
    P.group('_slash'); P.curve([[360, 900], [600, 780], [860, 700]], { w: 10, color: 'sky' }); P.curve([[380, 930], [620, 810], [870, 740]], { w: 5, color: 'white' });
    P.group(null); P.stamp('SLASH-PROOF', 500, 440, { size: 110, color: 'navy', rot: -0.04 }); P.stamp('NO DAMAGE!', 500, 1170, { size: 100, color: 'green', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => { const sw = eio(cl((k - D * 0.1) / (D * 0.2))); const sep = Math.sin(Math.PI * cl((k - D * 0.25) / (D * 0.6))); if (g === 'sword') return { ox: 120, oy: 1040, rot: -0.5 + 0.7 * sw }; if (g === '_slash') return { alpha: cl(1 - Math.abs(k - D * 0.3) / (D * 0.12)) }; if (g === 'top') return { ox: 600, oy: 760, x: 60 * sep, y: -70 * sep, rot: 0.1 * sep }; return null; }, sfx: [{ f: 0.18, kind: 'zip' }, { f: 0.6, kind: 'boing' }] });

  // 6 a fist rockets across the page like a cannonball, speed lines behind it
  S.push({ draw: () => {
    const P = pen(2207);
    P.group('_lines'); for (let i = 0; i < 6; i++) P.line(80, 660 + i * 40, 360, 660 + i * 40, { w: 5, color: 'gray' });
    P.group('fist');
    const f = lumpPoly(470, 760, 110, 90, 0.08, 4); P.fill(f, { color: 'white' }); P.path(f, { w: 7, overshoot: false });
    for (let i = 0; i < 3; i++) P.line(510 + i * 25, 690, 510 + i * 25, 760, { w: 5 });
    const cuff = [[340, 700], [380, 700], [380, 820], [340, 820]]; P.fill(cuff, { color: 'red' }); P.path([...cuff, cuff[0]], { w: 5, overshoot: false });
    P.group('target'); for (const [r, c] of [[140, 'red'], [100, 'white'], [60, 'red'], [22, 'white']]) { P.fill(ellPoly(820, 900, r * 0.6, r), { color: c }); } P.ellipse(820, 900, 84, 140, { w: 6 });
    P.group(null); P.stamp('CHOP-CHOP CANNON', 500, 440, { size: 74, color: 'red', rot: -0.04 }); P.stamp('POW!', 500, 1170, { size: 120, color: 'orange', rot: 0.04 });
    return P;
  }, anim: (g, k, D) => { const c = (k / (D / 2.5)) % 1; const u = eout(c); if (g === 'fist') return { x: -260 + 560 * u, y: 120 * u, alpha: 1 - cl((c - 0.85) / 0.15) }; if (g === '_lines') return { x: -200 + 560 * u, y: 120 * u, alpha: 0.7 * (1 - cl((c - 0.7) / 0.3)) }; if (g === 'target') return { ox: 820, oy: 900, x: c > 0.6 ? Math.sin(k * 40) * 8 * (1 - c) : 0 }; return null; }, sfx: [{ f: 0.05, kind: 'whoosh' }, { f: 0.3, kind: 'thud' }, { f: 0.45, kind: 'whoosh' }, { f: 0.7, kind: 'thud' }] });

  // 7 two boots planted on the ground, a dashed range ring around floating pieces
  S.push({ draw: () => {
    const P = pen(2208);
    P.line(80, 1062, 920, 1062, { w: 6, color: 'graphite' });
    boot(P, 420, 1040, 1); boot(P, 600, 1040, 1);
    P.fill(ellPoly(520, 1070, 220, 18), { color: 'rgba(20,25,40,0.3)' });
    P.group('ring'); for (let i = 0; i < 40; i += 2) { const a = i / 40 * Math.PI * 2, b = (i + 1) / 40 * Math.PI * 2; P.line(500 + Math.cos(a) * 340, 760 + Math.sin(a) * 260, 500 + Math.cos(b) * 340, 760 + Math.sin(b) * 260, { w: 6, color: 'red' }); }
    P.group('gl'); glove(P, 330, 700, 0.8);
    P.group('gr'); glove(P, 680, 660, 0.8);
    P.group('_pins'); for (const x of [380, 640]) { P.line(x - 30, 1075, x + 30, 1075, { w: 6, color: 'red' }); }
    P.group(null); P.stamp('THE CATCH', 500, 440, { size: 124, color: 'navy', rot: -0.04 }); P.stamp('FEET STAY DOWN', 500, 1170, { size: 90, color: 'red', rot: 0.03 });
    return P;
  }, anim: (g, k) => g === 'gl' ? { ox: 330, oy: 700, x: Math.sin(k * 2) * 60, y: Math.cos(k * 2.3) * 40 } : g === 'gr' ? { ox: 680, oy: 660, x: Math.sin(k * 2.4 + 1) * 60, y: Math.cos(k * 1.9) * 40 } : g === 'ring' ? { ox: 500, oy: 760, s: 1 + 0.03 * Math.sin(k * 5), rot: k * 0.1 } : g === '_pins' ? { alpha: 0.5 + 0.5 * Math.abs(Math.sin(k * 4)) } : null, sfx: [{ f: 0.15, kind: 'thud' }] });

  // 8 a feather tickles a floating glove; it wiggles and giggle marks pop
  S.push({ draw: () => {
    const P = pen(2209);
    P.group('glove'); glove(P, 380, 780, 1.6);
    P.group('feather'); P.curve([[600, 940], [700, 800], [800, 640]], { w: 6, color: 'graphite' });
    for (let i = 0; i < 8; i++) { const u = 0.2 + i * 0.1, x = 600 + 200 * u, y = 940 - 300 * u; P.line(x, y, x - 50, y - 30, { w: 5, color: 'sky' }); P.line(x, y, x + 40, y + 30, { w: 5, color: 'sky' }); }
    P.group('_ha'); P.stamp('ha', 220, 560, { size: 70, color: 'pink', rot: -0.2 }); P.stamp('ha!', 560, 560, { size: 70, color: 'pink', rot: 0.2 });
    P.group(null); P.stamp('HE FEELS IT', 500, 440, { size: 120, color: 'navy', rot: -0.04 }); P.stamp('TICKLE TICKLE', 500, 1170, { size: 92, color: 'pink', rot: 0.03 });
    return P;
  }, anim: (g, k) => g === 'feather' ? { ox: 600, oy: 940, rot: Math.sin(k * 9) * 0.15, x: Math.sin(k * 4.5) * 20 } : g === 'glove' ? { ox: 380, oy: 780, rot: Math.sin(k * 14) * 0.06, y: Math.sin(k * 7) * 6 } : g === '_ha' ? { y: -Math.abs(Math.sin(k * 3)) * 26, alpha: 0.5 + 0.5 * Math.abs(Math.sin(k * 3)) } : null, sfx: [{ f: 0.2, kind: 'boing' }] });

  // 9 a pile of gloves and boots wrapped tight in rope, struggling; a knot pulls tight
  S.push({ draw: () => {
    const P = pen(2210);
    P.line(80, 1062, 920, 1062, { w: 6, color: 'graphite' });
    P.group('pile');
    boot(P, 360, 1030, 0.9); boot(P, 560, 1030, 0.9); glove(P, 400, 870, 0.9); glove(P, 600, 860, 0.9);
    rope(P, [[280, 820], [420, 760], [580, 780], [720, 840]]); rope(P, [[270, 940], [440, 900], [600, 920], [740, 960]]);
    P.group('knot'); P.fill(ellPoly(740, 900, 30, 30), { color: '#c8a060' }); P.circle(740, 900, 30, { w: 5 }); P.curve([[760, 920], [820, 980], [800, 1040]], { w: 9, color: '#c8a060' }); P.curve([[760, 880], [840, 860], [880, 900]], { w: 9, color: '#c8a060' });
    P.group('_drops'); for (const [x, y] of [[250, 720], [770, 720], [500, 680]]) P.fill([[x, y - 22], [x + 12, y], [x, y + 12], [x - 12, y]], { color: 'sky' });
    P.group(null); P.stamp('ORANGE TOWN', 500, 440, { size: 120, color: 'orange', rot: -0.04 }); P.stamp('ALL TIED UP!', 500, 1170, { size: 100, color: 'brown', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => g === 'pile' ? { ox: 500, oy: 1060, rot: Math.sin(k * 10) * 0.02, x: Math.sin(k * 13) * 6 } : g === 'knot' ? { ox: 740, oy: 900, s: 1.2 - 0.2 * eout(cl(k / (D * 0.3))), rot: Math.sin(k * 3) * 0.1 } : g === '_drops' ? { y: ((k * 0.9) % 1) * 60, alpha: 1 - ((k * 0.9) % 1) } : null, sfx: [{ f: 0.1, kind: 'zip' }, { f: 0.35, kind: 'thud' }] });

  // 10 a golden crown drops onto a poster with a big "?" and a long bounty number
  S.push({ draw: () => {
    const P = pen(2211);
    P.group('poster');
    const ps = [[300, 600], [700, 600], [700, 1080], [300, 1080]]; P.fill(ps, { color: 'cream' }); P.path([...ps, ps[0]], { w: 7, overshoot: false });
    P.rect(340, 640, 320, 260, { w: 5 }); P.stamp('?', 500, 830, { size: 200, color: 'graphite', rot: 0.04 });
    P.stamp('3,189,000,000', 500, 990, { size: 50, color: 'graphite', rot: 0 });
    P.group('crown'); const cr = [[400, 600], [600, 600], [625, 480], [560, 540], [500, 450], [440, 540], [375, 480]]; P.fill(cr, { color: 'gold' }); P.path([...cr, cr[0]], { w: 6, overshoot: false }); for (const x of [450, 500, 550]) P.fill(ellPoly(x, 575, 12, 12), { color: 'red' });
    P.group('_sp'); sparkle(P, 200, 620, 30, 'gold'); sparkle(P, 820, 560, 26, 'gold'); sparkle(P, 800, 900, 22, 'yellow'); sparkle(P, 190, 960, 20, 'yellow');
    P.group(null); P.stamp('EMPEROR?!', 500, 400, { size: 130, color: 'purple', rot: -0.04 }); P.stamp('3 BILLION+', 500, 1170, { size: 110, color: 'red', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => g === 'crown' ? { ox: 500, oy: 600, y: -130 * (1 - eout(cl(k / (D * 0.35)))) - Math.abs(Math.sin(k * 3)) * 8 * cl((k - D * 0.35) / 0.1), alpha: cl(k / (D * 0.15)), rot: Math.sin(k * 3) * 0.05 } : g === 'poster' ? { ox: 500, oy: 1080, rot: Math.sin(k * 1.5) * 0.02 } : g === '_sp' ? { alpha: 0.3 + 0.7 * Math.abs(Math.sin(k * 4)) } : null, sfx: [{ f: 0.3, kind: 'clink' }, { f: 0.4, kind: 'swell' }] });

  // 11 outro
  S.push({ draw: () => {
    const P = pen(2212);
    P.group('fruit'); fruit(P, 360, 720, 170);
    P.group('q'); P.stamp('?', 770, 650, { size: 380, color: 'red', rot: 0.12 });
    P.group(null);
    P.stamp('WHICH FRUIT NEXT?', 480, 1030, { size: 80, color: 'navy', rot: -0.03 });
    P.stamp('COMMENT!', 480, 1160, { size: 76, color: 'red', rot: 0.04 });
    return P;
  }, anim: (g, k) => g === 'fruit' ? { ox: 360, oy: 720, y: Math.sin(k * 3) * 14, rot: Math.sin(k * 2) * 0.06 } : g === 'q' ? { ox: 770, oy: 760, rot: Math.sin(k * 5) * 0.12 } : null, sfx: [] });

  globalThis.FRUIT_SCENES = S;
})();
