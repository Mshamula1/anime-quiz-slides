// Devil Fruit Files #30: Doru Doru no Mi. One sketch per narration line (same order as doru_doru.json).
// Original drawings: an original pale cream fruit with gold curls (colour nod only, no official pattern or shape),
// candles, wax drips, steel, a cake, a generic battle suit, keys, a wall, a snake-like poison cloud, chains.
// No characters, no official designs.
(function () {
  const { pen, ellPoly } = globalThis.Sketch;
  const lumpPoly = (cx, cy, rx, ry, lump = 0.05, lumps = 6, rot = 0.3) => { const p = []; for (let i = 0; i <= 72; i++) { const a = rot + i / 72 * Math.PI * 2, r = 1 + lump * Math.sin(a * lumps); p.push([cx + Math.cos(a) * rx * r, cy + Math.sin(a) * ry * r]); } return p; };
  const starPoly = (cx, cy, r, n = 5, k = 0.45, rot = -Math.PI / 2) => { const p = []; for (let i = 0; i <= n * 2; i++) { const a = rot + i * Math.PI / n, rr = i % 2 ? r * k : r; p.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]); } return p; };
  function sparkle(P, x, y, r, color = 'gold') { const s = starPoly(x, y, r, 4, 0.3, 0); P.fill(s, { color, alpha: 0.95, speed: 6 }); P.path(s, { w: 3.5, overshoot: false, speed: 3 }); }
  // a candle with a flame
  function candle(P, cx, by, w, h, color = 'cream', flame = true) {
    const b = [[cx - w / 2, by], [cx - w / 2, by - h], [cx + w / 2, by - h], [cx + w / 2, by], [cx - w / 2, by]];
    P.fill(b, { color }); P.path(b, { w: 5, overshoot: false });
    P.curve([[cx - w / 2, by - h + 6], [cx - w / 2 + 6, by - h + 30], [cx - w / 2 + 12, by - h + 8]], { w: 4, color: 'gray' });
    P.line(cx, by - h, cx, by - h - 16, { w: 4 });
    if (flame) { const f = [[cx, by - h - 70], [cx + 18, by - h - 30], [cx, by - h - 12], [cx - 18, by - h - 30], [cx, by - h - 70]]; P.fill(f, { color: 'orange' }); P.fill([[cx, by - h - 50], [cx + 8, by - h - 28], [cx, by - h - 18], [cx - 8, by - h - 28]], { color: 'yellow' }); P.path(f, { w: 3.5, overshoot: false }); }
  }
  // a wax drip blob
  function drip(P, cx, cy, s, color = 'cream') { const d = [[cx - 30 * s, cy], [cx + 30 * s, cy], [cx + 26 * s, cy + 40 * s], [cx + 10 * s, cy + 50 * s], [cx + 8 * s, cy + 90 * s], [cx - 8 * s, cy + 90 * s], [cx - 10 * s, cy + 40 * s], [cx - 26 * s, cy + 38 * s], [cx - 30 * s, cy]]; P.fill(d, { color }); P.path(d, { w: 4, overshoot: false }); }
  // a generic key
  function key(P, cx, cy, s, color = 'cream') {
    P.fill(ellPoly(cx - 90 * s, cy, 40 * s, 40 * s), { color }); P.circle(cx - 90 * s, cy, 40 * s, { w: 6 }); P.circle(cx - 90 * s, cy, 14 * s, { w: 5 });
    const sh = [[cx - 50 * s, cy - 10 * s], [cx + 110 * s, cy - 10 * s], [cx + 110 * s, cy + 10 * s], [cx - 50 * s, cy + 10 * s]]; P.fill(sh, { color }); P.path([...sh, sh[0]], { w: 5, overshoot: false });
    for (const x of [60, 95]) { const t = [[cx + x * s, cy + 10 * s], [cx + (x + 16) * s, cy + 10 * s], [cx + (x + 16) * s, cy + 40 * s], [cx + x * s, cy + 40 * s]]; P.fill(t, { color }); P.path([...t, t[0]], { w: 4, overshoot: false }); }
  }
  // the original fruit: pale cream body with gold curls
  function fruit(P, cx, cy, r, { sparkles = true } = {}) {
    const body = lumpPoly(cx, cy, r, r * 0.94, 0.05, 7);
    P.path(body, { w: 7, overshoot: false });
    P.curve([[cx, cy - r * 0.9], [cx + 12, cy - r * 1.2], [cx - r * 0.05, cy - r * 1.32]], { w: 8, color: 'brown' });
    const leaf = [[cx + 4, cy - r * 1.0], [cx - r * 0.4, cy - r * 1.34], [cx - r * 0.8, cy - r * 1.2], [cx - r * 0.5, cy - r * 0.98], [cx + 4, cy - r * 1.0]];
    P.curve(leaf, { w: 5.5 });
    P.fill(body, { color: 'cream', alpha: 0.95 });
    P.fill(lumpPoly(cx + r * 0.2, cy + r * 0.25, r * 0.65, r * 0.55, 0.05, 4), { color: 'gold', alpha: 0.22, speed: 6 });
    for (const [ox, oy, rr] of [[-0.35, -0.2, 0.28], [0.35, 0.1, 0.3], [-0.1, 0.45, 0.25]]) {
      const c = []; for (let i = 0; i <= 26; i++) { const a = i / 26 * Math.PI * 3.2, q = rr * r * (1 - i / 34); c.push([cx + ox * r + Math.cos(a) * q, cy + oy * r + Math.sin(a) * q]); }
      P.curve(c, { w: 6, color: 'gold' });
    }
    P.fill(ellPoly(cx - r * 0.4, cy - r * 0.6, r * 0.2, r * 0.1), { color: 'white', alpha: 0.8 });
    P.fill(leaf.slice(0, 4), { color: 'green', alpha: 0.9 });
    P.fill(ellPoly(cx + r * 0.1, cy + r * 1.05, r * 0.85, r * 0.13), { color: 'rgba(20,25,40,0.3)', alpha: 1, speed: 6 });
    if (sparkles) { sparkle(P, cx - r * 1.15, cy - r * 0.6, 26, 'gold'); sparkle(P, cx + r * 1.2, cy - r * 0.2, 20, 'orange'); sparkle(P, cx + r * 0.95, cy + r * 0.85, 16, 'sky'); }
  }
  const cl = (v) => Math.max(0, Math.min(1, v));
  const eio = (u) => (u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2), eout = (u) => 1 - Math.pow(1 - u, 3);
  const S = [];

  // 0 intro: the fruit bobs, two candles flicker beside it
  S.push({ draw: () => {
    const P = pen(3001);
    P.text('Doru Doru no Mi', 500, 400, { size: 96, speed: 3 });
    P.group('_c1'); candle(P, 170, 1020, 70, 200, 'cream');
    P.group('_c2'); candle(P, 830, 1020, 70, 160, 'lilac');
    P.group('fruit'); fruit(P, 500, 770, 180);
    P.group(null); P.stamp('WAX-WAX!', 500, 1170, { size: 120, color: 'orange', rot: -0.04 });
    return P;
  }, anim: (g, k) => {
    if (g === 'fruit') return { ox: 500, oy: 770, y: Math.sin(k * 2.2) * 16, rot: Math.sin(k * 1.6) * 0.05 };
    if (g === '_c1') return { ox: 170, oy: 1020, rot: Math.sin(k * 3) * 0.03, s: 1 + 0.02 * Math.sin(k * 9) };
    if (g === '_c2') return { ox: 830, oy: 1020, rot: Math.sin(k * 3 + 1) * 0.03, s: 1 + 0.02 * Math.sin(k * 9 + 2) };
    return null;
  }, sfx: [{ f: 0.0, kind: 'swell' }] });

  // 1 a secret-agent folder stamped "3" with a candle on top
  S.push({ draw: () => {
    const P = pen(3002);
    P.group('folder'); const f = [[260, 640], [740, 640], [740, 1040], [260, 1040]]; P.fill(f, { color: 'cream' }); P.path([...f, f[0]], { w: 6, overshoot: false });
    P.fill([[260, 640], [400, 640], [420, 610], [260, 610]], { color: 'cream' }); P.path([[260, 640], [260, 610], [420, 610], [400, 640]], { w: 5, overshoot: false });
    for (const y of [740, 790, 840]) P.line(300, y, 520, y, { w: 4, color: 'gray' });
    P.text('3', 630, 900, { size: 220, color: 'red' });
    P.group('_tag'); P.circle(630, 830, 110, { w: 8, color: 'red' });
    P.group(null); P.stamp('PARAMECIA', 500, 440, { size: 120, color: 'navy', rot: -0.04 }); P.stamp('SECRET AGENT', 500, 1170, { size: 110, color: 'red', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => {
    if (g === 'folder') return { ox: 500, oy: 840, rot: Math.sin(k * 1.8) * 0.03 };
    if (g === '_tag') { const v = eout(cl((k - D * 0.2) / (D * 0.15))); return { ox: 630, oy: 830, alpha: v, s: 1.6 - 0.6 * v, rot: Math.sin(k * 1.8) * 0.03 }; }
    return null;
  }, sfx: [{ f: 0.22, kind: 'thud' }] });

  // 2 wax pours from a spout into a mold, hardens into a steel bar that a hammer bounces off
  S.push({ draw: () => {
    const P = pen(3003);
    P.group('_pour'); drip(P, 300, 600, 1.2, 'cream'); drip(P, 300, 700, 1.0, 'cream');
    P.group('bar'); const b = [[200, 900], [800, 900], [760, 1040], [240, 1040]]; P.fill(b, { color: 'gray' }); P.path([...b, b[0]], { w: 6, overshoot: false }); P.line(260, 930, 740, 930, { w: 5, color: 'white' }); sparkle(P, 700, 930, 24, 'white');
    P.group('_ham'); const h = [[560, 640], [760, 640], [760, 720], [560, 720]]; P.fill(h, { color: 'graphite', alpha: 0.85 }); P.path([...h, h[0]], { w: 6, overshoot: false }); P.line(660, 720, 660, 860, { w: 14, color: 'brown' });
    P.group(null); P.stamp('CLANG!', 780, 560, { size: 110, color: 'red', rot: 0.08 }); P.stamp('HARD AS STEEL', 500, 1170, { size: 110, color: 'navy', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => {
    if (g === '_pour') { const u = cl(k / (D * 0.4)); return { alpha: 1 - cl((k - D * 0.4) / (D * 0.1)), y: 260 * u }; }
    if (g === 'bar') { const v = cl((k - D * 0.3) / (D * 0.2)); return { ox: 500, oy: 970, sy: 0.6 + 0.4 * eout(v) }; }
    if (g === '_ham') { const ph = (k * 1.6) % 1; return { ox: 660, oy: 860, alpha: cl((k - D * 0.45) / (D * 0.08)), rot: -0.6 + 0.6 * Math.sin(ph * Math.PI) }; }
    return null;
  }, sfx: [{ f: 0.1, kind: 'swell' }, { f: 0.6, kind: 'clink' }] });

  // 3 a candle wick of fire curling into a "3" shape, burning happily
  S.push({ draw: () => {
    const P = pen(3004);
    candle(P, 500, 1060, 160, 260, 'cream', false);
    P.group('_fl'); const f = [[500, 420], [600, 600], [560, 760], [500, 790], [440, 760], [400, 600], [500, 420]]; P.fill(f, { color: 'orange' }); P.fill([[500, 540], [550, 650], [500, 760], [450, 650]], { color: 'yellow' }); P.path(f, { w: 5, overshoot: false });
    P.group('_ok'); P.circle(800, 600, 80, { w: 9, color: 'green' }); P.curve([[760, 600], [790, 640], [850, 560]], { w: 10, color: 'green' });
    P.group(null); P.stamp('NO BURN!', 500, 1170, { size: 130, color: 'orange', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => {
    if (g === '_fl') return { ox: 500, oy: 790, sx: 1 + 0.08 * Math.sin(k * 7), sy: 1 + 0.1 * Math.sin(k * 5 + 1), rot: Math.sin(k * 4) * 0.06 };
    if (g === '_ok') { const v = eout(cl((k - D * 0.35) / (D * 0.15))); return { ox: 800, oy: 600, alpha: v, s: 0.5 + 0.5 * v }; }
    return null;
  }, sfx: [{ f: 0.05, kind: 'whoosh' }] });

  // 4 a giant wax cake with candles; a ring of wax creeps up three little pins on top
  S.push({ draw: () => {
    const P = pen(3005);
    const t1 = [[160, 1060], [840, 1060], [840, 900], [160, 900]]; P.fill(t1, { color: 'pink' }); P.path([...t1, t1[0]], { w: 6, overshoot: false });
    const t2 = [[260, 900], [740, 900], [740, 780], [260, 780]]; P.fill(t2, { color: 'cream' }); P.path([...t2, t2[0]], { w: 6, overshoot: false });
    for (let x = 180; x < 840; x += 60) P.curve([[x, 900], [x + 15, 930], [x + 30, 900]], { w: 4, color: 'white' });
    P.group('_cand'); for (const x of [200, 800]) candle(P, x, 900, 40, 110, 'lilac');
    P.group('pins'); const cols = ['sky', 'green', 'orange'];
    for (let i = 0; i < 3; i++) { const x = 380 + i * 120; P.fill(ellPoly(x, 740, 34, 40), { color: cols[i] }); P.circle(x, 740, 36, { w: 5 }); P.fill(ellPoly(x, 680, 22, 22), { color: cols[i] }); P.circle(x, 680, 22, { w: 5 }); }
    P.group('_wax'); for (let i = 0; i < 3; i++) { const x = 380 + i * 120; const w = [[x - 42, 780], [x + 42, 780], [x + 42, 650], [x - 42, 650]]; P.fill(w, { color: 'white', alpha: 0.85 }); }
    P.group(null); P.stamp('WAX STATUES', 500, 460, { size: 120, color: 'navy', rot: -0.04 }); P.stamp('CANDLE CAKE', 500, 1170, { size: 120, color: 'pink', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => {
    if (g === '_cand') return { s: 1 + 0.015 * Math.sin(k * 8) , ox: 500, oy: 900 };
    if (g === '_wax') { const v = eio(cl((k - D * 0.15) / (D * 0.7))); return { ox: 500, oy: 780, sy: v, alpha: v > 0 ? 1 : 0 }; }
    if (g === 'pins') return { ox: 500, oy: 780, sy: 1 - 0.02 * Math.sin(k * 6) };
    return null;
  }, sfx: [{ f: 0.2, kind: 'swell' }] });

  // 5 a big blocky wax battle suit, painted in colours, stomping
  S.push({ draw: () => {
    const P = pen(3006);
    P.group('suit');
    const body = [[360, 640], [640, 640], [680, 900], [320, 900]]; P.fill(body, { color: 'cream' }); P.path([...body, body[0]], { w: 7, overshoot: false });
    P.fill([[380, 680], [620, 680], [600, 760], [400, 760]], { color: 'blue', alpha: 0.8 });
    P.fill([[380, 780], [620, 780], [610, 860], [390, 860]], { color: 'red', alpha: 0.7 });
    const head = [[420, 520], [580, 520], [580, 640], [420, 640]]; P.fill(head, { color: 'cream' }); P.path([...head, head[0]], { w: 6, overshoot: false }); P.line(445, 580, 555, 580, { w: 10, color: 'graphite' });
    for (const s of [-1, 1]) { const a = [[500 + s * 140, 660], [500 + s * 240, 700], [500 + s * 250, 860], [500 + s * 170, 860]]; P.fill(a, { color: 'gold', alpha: 0.9 }); P.path([...a, a[0]], { w: 6, overshoot: false }); }
    for (const s of [-1, 1]) { const l = [[500 + s * 40, 900], [500 + s * 160, 900], [500 + s * 170, 1050], [500 + s * 30, 1050]]; P.fill(l, { color: 'cream' }); P.path([...l, l[0]], { w: 6, overshoot: false }); }
    P.group('_brush'); P.line(820, 520, 720, 700, { w: 12, color: 'brown' }); P.fill(ellPoly(714, 712, 22, 30), { color: 'red' });
    P.group(null); P.stamp('CANDLE CHAMPION', 500, 440, { size: 82, color: 'red', rot: -0.04 }); P.stamp('PAINTED ARMOR', 500, 1170, { size: 96, color: 'blue', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => {
    if (g === 'suit') { const st = Math.abs(Math.sin(k * 2.4)); return { ox: 500, oy: 1050, y: -20 * st, rot: Math.sin(k * 2.4) * 0.03 }; }
    if (g === '_brush') { const v = cl(k / (D * 0.6)); return { x: -40 * Math.sin(k * 6), y: 30 * Math.sin(k * 3), alpha: 1 - cl((k - D * 0.7) / (D * 0.2)) * v }; }
    return null;
  }, sfx: [{ f: 0.25, kind: 'thud' }, { f: 0.6, kind: 'thud' }] });

  // 6 a wax block melting under a flame, drips falling
  S.push({ draw: () => {
    const P = pen(3007);
    P.group('block'); const b = [[300, 620], [700, 620], [700, 900], [300, 900]]; P.fill(b, { color: 'cream' }); P.path([...b, b[0]], { w: 6, overshoot: false });
    P.group('_d1'); drip(P, 360, 900, 0.8); P.group('_d2'); drip(P, 520, 900, 1.0); P.group('_d3'); drip(P, 650, 900, 0.7);
    P.group('_fire'); for (const x of [340, 500, 660]) { const f = [[x, 960], [x + 50, 1040], [x, 1070], [x - 50, 1040]]; P.fill(f, { color: 'orange' }); P.fill([[x, 1000], [x + 20, 1040], [x, 1060], [x - 20, 1040]], { color: 'yellow' }); P.path([...f, f[0]], { w: 4, overshoot: false }); }
    P.group(null); P.stamp('WEAKNESS: FIRE', 500, 440, { size: 110, color: 'red', rot: -0.04 }); P.stamp('MELT!', 500, 1170, { size: 130, color: 'orange', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => {
    const m = eio(cl((k - D * 0.1) / (D * 0.8)));
    if (g === 'block') return { ox: 500, oy: 900, sy: 1 - 0.5 * m, sx: 1 + 0.12 * m };
    if (g === '_fire') return { ox: 500, oy: 1070, sy: 1 + 0.12 * Math.sin(k * 8), alpha: 1 };
    const d = (o) => { const u = ((k * 0.7 + o) % 1); return { y: -60 + 160 * u, alpha: Math.sin(u * Math.PI) * cl(k / (D * 0.15)) }; };
    if (g === '_d1') return d(0); if (g === '_d2') return d(0.35); if (g === '_d3') return d(0.7);
    return null;
  }, sfx: [{ f: 0.1, kind: 'whoosh' }] });

  // 7 prison bars, a wax key slides into a lock and it pops open
  S.push({ draw: () => {
    const P = pen(3008);
    P.group('door'); for (let x = 200; x <= 800; x += 100) P.line(x, 560, x, 1060, { w: 12, color: 'graphite' }); P.line(180, 580, 820, 580, { w: 14, color: 'graphite' }); P.line(180, 1040, 820, 1040, { w: 14, color: 'graphite' });
    const lk = [[440, 760], [560, 760], [560, 880], [440, 880]]; P.fill(lk, { color: 'gold' }); P.path([...lk, lk[0]], { w: 6, overshoot: false }); P.circle(500, 810, 14, { w: 6 }); P.line(500, 820, 500, 850, { w: 6 });
    P.group('_shk'); P.curve([[460, 760], [460, 690], [540, 690], [540, 760]], { w: 12, color: 'gray' });
    P.group('_key'); key(P, 0, 0, 1.1, 'cream');
    P.group(null); P.stamp('WAX KEY', 500, 440, { size: 140, color: 'navy', rot: -0.04 }); P.stamp('CLICK!', 760, 680, { size: 90, color: 'green', rot: 0.1 }); P.stamp('IMPEL DOWN', 500, 1170, { size: 120, color: 'red', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => {
    const v = eio(cl(k / (D * 0.45)));
    if (g === '_key') return { x: -240 + 610 * v, y: 815, rot: v >= 1 ? Math.min(1, (k - D * 0.45) * 3) * 0.5 : 0 };
    if (g === '_shk') return { y: -40 * eout(cl((k - D * 0.55) / (D * 0.12))) };
    if (g === 'door') { const o = eio(cl((k - D * 0.65) / (D * 0.3))); return { ox: 180, oy: 800, sx: 1 - 0.35 * o }; }
    return null;
  }, sfx: [{ f: 0.1, kind: 'zip' }, { f: 0.55, kind: 'clink' }] });

  // 8 a green poison cloud shaped like a three-headed serpent hits a wax wall and stops
  S.push({ draw: () => {
    const P = pen(3009);
    P.group('wall'); for (let r = 0; r < 5; r++) for (let c = 0; c < 3; c++) { const x = 300 + c * 80 + (r % 2) * 20, y = 620 + r * 90; const b = [[x, y], [x + 76, y], [x + 76, y + 86], [x, y + 86]]; P.fill(b, { color: 'cream' }); P.path([...b, b[0]], { w: 4, overshoot: false }); }
    P.group('_hyd'); for (const [dy, s] of [[-140, 0.9], [0, 1.1], [140, 0.9]]) { const cx = 760, cy = 820 + dy; const h = lumpPoly(cx, cy, 90 * s, 55 * s, 0.12, 6); P.fill(h, { color: 'green', alpha: 0.8 }); P.path(h, { w: 5, overshoot: false }); P.fill(ellPoly(cx - 40 * s, cy - 14 * s, 10, 10), { color: 'red' }); }
    P.fill([[800, 700], [900, 700], [900, 960], [800, 960]], { color: 'green', alpha: 0.5 });
    P.group(null); P.stamp('CANDLE WALL', 500, 440, { size: 130, color: 'navy', rot: -0.04 }); P.stamp('POISON BLOCKED', 500, 1170, { size: 100, color: 'green', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => {
    const v = eio(cl(k / (D * 0.4)));
    if (g === '_hyd') return { x: 120 * (1 - v) + (v >= 1 ? Math.sin(k * 12) * 6 : 0), alpha: 1 };
    if (g === 'wall') return { x: v >= 1 ? Math.sin(k * 14) * 3 : 0 };
    return null;
  }, sfx: [{ f: 0.38, kind: 'thud' }] });

  // 9 a broken key in pieces, then a new white wax key flies up and chains snap
  S.push({ draw: () => {
    const P = pen(3010);
    P.group('_broken'); P.line(220, 1000, 300, 980, { w: 12, color: 'gray' }); P.line(330, 1010, 400, 1030, { w: 12, color: 'gray' }); P.circle(180, 1000, 28, { w: 8, color: 'gray' });
    P.group('_chainL'); for (let i = 0; i < 4; i++) P.ellipse(330 + i * 46, 700, 26, 16, { w: 7, color: 'graphite' });
    P.group('_chainR'); for (let i = 0; i < 4; i++) P.ellipse(530 + i * 46, 700, 26, 16, { w: 7, color: 'graphite' });
    P.group('_key'); key(P, 0, 0, 1.2, 'white');
    P.group(null); P.stamp('NEW KEY!', 500, 440, { size: 140, color: 'navy', rot: -0.04 }); P.stamp('FREED!', 500, 1170, { size: 140, color: 'orange', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => {
    const fly = eio(cl((k - D * 0.15) / (D * 0.3)));
    if (g === '_broken') return { alpha: 1 - cl((k - D * 0.6) / (D * 0.2)) };
    if (g === '_key') return { x: 500, y: 1000 - 300 * fly, rot: (1 - fly) * 2, alpha: cl((k - D * 0.1) / (D * 0.08)) };
    const br = eout(cl((k - D * 0.5) / (D * 0.3)));
    if (g === '_chainL') return { x: -260 * br, rot: -0.4 * br, ox: 400, oy: 700, alpha: 1 - br };
    if (g === '_chainR') return { x: 260 * br, rot: 0.4 * br, ox: 600, oy: 700, alpha: 1 - br };
    return null;
  }, sfx: [{ f: 0.15, kind: 'whoosh' }, { f: 0.5, kind: 'clink' }] });

  // 10 a wax hand pours wax (makes it) vs a crossed-out wax person outline
  S.push({ draw: () => {
    const P = pen(3011);
    P.group('_tap'); const t = [[220, 640], [380, 640], [380, 700], [320, 700], [320, 760], [280, 760], [280, 700], [220, 700]]; P.fill(t, { color: 'gray' }); P.path([...t, t[0]], { w: 5, overshoot: false });
    P.group('_flow'); drip(P, 300, 770, 1.0); drip(P, 300, 870, 0.9);
    P.group('pile'); P.fill(lumpPoly(300, 1030, 140, 40, 0.1, 5), { color: 'cream' }); P.path(lumpPoly(300, 1030, 140, 40, 0.1, 5), { w: 5, overshoot: false });
    P.text('LOGIA?', 720, 650, { size: 70, color: 'navy' });
    P.group('_no'); P.circle(720, 860, 130, { w: 10, color: 'red' }); P.line(630, 770, 810, 950, { w: 10, color: 'red' });
    P.fill(ellPoly(720, 810, 34, 34), { color: 'cream' }); P.fill([[680, 850], [760, 850], [780, 960], [660, 960]], { color: 'cream' });
    P.group(null); P.stamp('MAKES WAX', 330, 470, { size: 80, color: 'green', rot: -0.04 }); P.stamp('NOT A LOGIA', 500, 1170, { size: 110, color: 'red', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => {
    if (g === '_flow') { const u = (k * 1.2) % 1; return { y: 80 * u, alpha: Math.sin(u * Math.PI) }; }
    if (g === 'pile') return { ox: 300, oy: 1060, s: 0.6 + 0.4 * eout(cl(k / (D * 0.7))) };
    if (g === '_tap') return { alpha: 1 };
    if (g === '_no') { const v = cl((k - D * 0.35) / (D * 0.12)); return { ox: 720, oy: 860, alpha: v, s: 1.4 - 0.4 * eout(v) }; }
    return null;
  }, sfx: [{ f: 0.35, kind: 'zip' }] });

  // 11 outro
  S.push({ draw: () => {
    const P = pen(3012);
    P.group('fruit'); fruit(P, 360, 720, 170);
    P.group('q'); P.stamp('?', 770, 650, { size: 380, color: 'orange', rot: 0.12 });
    P.group(null);
    P.stamp('WHICH FRUIT NEXT?', 480, 1030, { size: 80, color: 'navy', rot: -0.03 });
    P.stamp('COMMENT!', 480, 1160, { size: 76, color: 'red', rot: 0.04 });
    return P;
  }, anim: (g, k) => g === 'fruit' ? { ox: 360, oy: 720, y: Math.sin(k * 3) * 14, rot: Math.sin(k * 2) * 0.06 } : g === 'q' ? { ox: 770, oy: 760, rot: Math.sin(k * 5) * 0.12 } : null, sfx: [] });

  globalThis.FRUIT_SCENES = S;
})();
