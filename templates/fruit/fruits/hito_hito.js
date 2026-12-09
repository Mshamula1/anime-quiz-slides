// Devil Fruit Files #31: Hito Hito no Mi. One sketch per narration line (same order as hito_hito.json).
// Original drawings: an original pale blue fruit with white swirls (colour nod only, no official pattern or shape),
// a generic reindeer silhouette made of simple shapes, snowy mountains, a doctor's bag, cherry blossoms, pills,
// a clock, a coin. No characters, no official designs.
(function () {
  const { pen, ellPoly } = globalThis.Sketch;
  const lumpPoly = (cx, cy, rx, ry, lump = 0.05, lumps = 6, rot = 0.3) => { const p = []; for (let i = 0; i <= 72; i++) { const a = rot + i / 72 * Math.PI * 2, r = 1 + lump * Math.sin(a * lumps); p.push([cx + Math.cos(a) * rx * r, cy + Math.sin(a) * ry * r]); } return p; };
  const starPoly = (cx, cy, r, n = 5, k = 0.45, rot = -Math.PI / 2) => { const p = []; for (let i = 0; i <= n * 2; i++) { const a = rot + i * Math.PI / n, rr = i % 2 ? r * k : r; p.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]); } return p; };
  function sparkle(P, x, y, r, color = 'sky') { const s = starPoly(x, y, r, 4, 0.3, 0); P.fill(s, { color, alpha: 0.95, speed: 6 }); P.path(s, { w: 3.5, overshoot: false, speed: 3 }); }
  // a simple generic reindeer (side view) drawn around (cx, cy), facing right; nose colour optional
  function deer(P, cx, cy, s, body = 'brown', nose = 'graphite') {
    const b = lumpPoly(cx, cy, 120 * s, 60 * s, 0.03, 4); P.fill(b, { color: body }); P.path(b, { w: 5, overshoot: false });
    for (const dx of [-80, -40, 50, 90]) P.line(cx + dx * s, cy + 40 * s, cx + dx * s, cy + 140 * s, { w: 9 * s + 2 });
    P.line(cx + 90 * s, cy - 30 * s, cx + 140 * s, cy - 110 * s, { w: 22 * s + 4, color: body });
    const h = lumpPoly(cx + 170 * s, cy - 130 * s, 50 * s, 34 * s, 0.03, 3); P.fill(h, { color: body }); P.path(h, { w: 5, overshoot: false });
    P.fill(ellPoly(cx + 220 * s, cy - 126 * s, 14 * s, 12 * s), { color: nose }); P.circle(cx + 220 * s, cy - 126 * s, 14 * s, { w: 3 });
    P.fill(ellPoly(cx + 180 * s, cy - 142 * s, 6 * s, 6 * s), { color: 'graphite' });
    for (const sx of [-1, 1]) P.curve([[cx + 150 * s, cy - 160 * s], [cx + (130 + sx * 10) * s, cy - 220 * s], [cx + (100 + sx * 20) * s, cy - 250 * s]], { w: 6, color: 'brown' });
    P.line(cx + 128 * s, cy - 215 * s, cx + 100 * s, cy - 215 * s, { w: 5, color: 'brown' });
  }
  // a pill (capsule) / small ball
  function pill(P, cx, cy, r, color = 'yellow') { P.fill(ellPoly(cx, cy, r, r), { color }); P.circle(cx, cy, r, { w: 5 }); P.fill(ellPoly(cx - r * 0.35, cy - r * 0.35, r * 0.25, r * 0.18), { color: 'white', alpha: 0.9 }); }
  // a cherry blossom
  function blossom(P, cx, cy, r) { for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2 - Math.PI / 2; P.fill(ellPoly(cx + Math.cos(a) * r * 0.6, cy + Math.sin(a) * r * 0.6, r * 0.5, r * 0.5), { color: 'pink', alpha: 0.95, speed: 6 }); } P.fill(ellPoly(cx, cy, r * 0.25, r * 0.25), { color: 'yellow' }); }
  // the original fruit: pale blue body with white swirls
  function fruit(P, cx, cy, r, { sparkles = true } = {}) {
    const body = lumpPoly(cx, cy, r, r * 0.95, 0.06, 5);
    P.path(body, { w: 7, overshoot: false });
    P.curve([[cx, cy - r * 0.9], [cx - 8, cy - r * 1.22], [cx + r * 0.1, cy - r * 1.32]], { w: 8, color: 'brown' });
    const leaf = [[cx - 6, cy - r * 1.02], [cx + r * 0.38, cy - r * 1.36], [cx + r * 0.8, cy - r * 1.22], [cx + r * 0.52, cy - r * 1.0], [cx - 6, cy - r * 1.02]];
    P.curve(leaf, { w: 5.5 });
    P.fill(body, { color: 'sky', alpha: 0.9 });
    P.fill(lumpPoly(cx + r * 0.2, cy + r * 0.25, r * 0.65, r * 0.55, 0.05, 4), { color: 'blue', alpha: 0.22, speed: 6 });
    for (const [ox, oy, rr] of [[-0.3, -0.25, 0.3], [0.32, 0.05, 0.28], [-0.05, 0.45, 0.24]]) {
      const c = []; for (let i = 0; i <= 26; i++) { const a = i / 26 * Math.PI * 3.2, q = rr * r * (1 - i / 34); c.push([cx + ox * r + Math.cos(a) * q, cy + oy * r + Math.sin(a) * q]); }
      P.curve(c, { w: 6, color: 'white' });
    }
    P.fill(ellPoly(cx - r * 0.42, cy - r * 0.58, r * 0.2, r * 0.1), { color: 'white', alpha: 0.8 });
    P.fill(leaf.slice(0, 4), { color: 'green', alpha: 0.9 });
    P.fill(ellPoly(cx + r * 0.1, cy + r * 1.05, r * 0.85, r * 0.13), { color: 'rgba(20,25,40,0.3)', alpha: 1, speed: 6 });
    if (sparkles) { sparkle(P, cx - r * 1.15, cy - r * 0.6, 26, 'sky'); sparkle(P, cx + r * 1.2, cy - r * 0.2, 20, 'gold'); sparkle(P, cx + r * 0.95, cy + r * 0.85, 16, 'pink'); }
  }
  const cl = (v) => Math.max(0, Math.min(1, v));
  const eio = (u) => (u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2), eout = (u) => 1 - Math.pow(1 - u, 3);
  const S = [];

  // 0 intro: the fruit bobs, snowflakes drift
  S.push({ draw: () => {
    const P = pen(3101);
    P.text('Hito Hito no Mi', 500, 400, { size: 96, speed: 3 });
    P.group('fruit'); fruit(P, 500, 770, 180);
    P.group('_q'); P.stamp('?', 830, 640, { size: 160, color: 'blue', rot: 0.15 });
    P.group(null); P.stamp('HUMAN-HUMAN!', 500, 1170, { size: 94, color: 'blue', rot: -0.04 });
    return P;
  }, anim: (g, k) => {
    if (g === 'fruit') return { ox: 500, oy: 770, y: Math.sin(k * 2.2) * 16, rot: Math.sin(k * 1.6) * 0.05 };
    if (g === '_q') return { ox: 830, oy: 600, rot: Math.sin(k * 4) * 0.15 };
    return null;
  }, sfx: [{ f: 0.0, kind: 'swell' }] });

  // 1 a little reindeer walks in and takes a bite of the fruit
  S.push({ draw: () => {
    const P = pen(3102);
    P.line(100, 1060, 900, 1060, { w: 6, color: 'graphite' });
    P.group('_deer'); deer(P, 0, 0, 0.9, 'brown', 'blue');
    P.group('_fr'); fruit(P, 720, 940, 70, { sparkles: false });
    P.group(null); P.stamp('ZOAN', 500, 440, { size: 150, color: 'green', rot: -0.04 }); P.stamp('CHOMP!', 760, 720, { size: 100, color: 'red', rot: 0.1 }); P.stamp('A REINDEER ATE IT', 500, 1170, { size: 90, color: 'navy', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => {
    const v = eio(cl(k / (D * 0.45)));
    if (g === '_deer') return { x: -350 + 780 * v, y: 925 + (v < 1 ? Math.abs(Math.sin(k * 8)) * -10 : 0) };
    if (g === '_fr') { const e = cl((k - D * 0.5) / (D * 0.3)); return { ox: 720, oy: 940, s: 1 - e, alpha: 1 - e }; }
    return null;
  }, sfx: [{ f: 0.5, kind: 'chomp' }] });

  // 2 a herd on a snowy hill turns away; the blue-nosed one is left alone
  S.push({ draw: () => {
    const P = pen(3103);
    P.curve([[60, 900], [300, 820], [600, 860], [940, 800]], { w: 6, color: 'sky' }); P.fill([[60, 900], [300, 820], [600, 860], [940, 800], [940, 1080], [60, 1080]], { color: 'white', alpha: 0.7 });
    P.group('_herd'); deer(P, 620, 760, 0.45, 'brown'); deer(P, 800, 720, 0.45, 'brown'); deer(P, 700, 900, 0.45, 'brown');
    P.group('lone'); deer(P, 220, 960, 0.5, 'brown', 'blue');
    P.group('_tear'); P.fill([[330, 920], [340, 945], [330, 955], [320, 945]], { color: 'sky' });
    P.group(null); P.stamp('BLUE NOSE', 300, 640, { size: 100, color: 'blue', rot: -0.06 }); P.stamp('SHUNNED', 500, 1170, { size: 140, color: 'navy', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => {
    const v = eio(cl((k - D * 0.25) / (D * 0.6)));
    if (g === '_herd') return { x: 140 * v, alpha: 1 - cl((k - D * 0.7) / (D * 0.2)) };
    if (g === 'lone') return { ox: 220, oy: 1100, sy: 1 - 0.03 * Math.abs(Math.sin(k * 3)) };
    if (g === '_tear') { const u = (k * 0.8) % 1; return { y: 60 * u, alpha: Math.sin(u * Math.PI) }; }
    return null;
  }, sfx: [{ f: 0.3, kind: 'whoosh' }] });

  // 3 a doctor's bag opens, cherry blossoms float out, a little heart
  S.push({ draw: () => {
    const P = pen(3104);
    P.group('bag'); const b = [[300, 800], [700, 800], [740, 1060], [260, 1060]]; P.fill(b, { color: 'brown' }); P.path([...b, b[0]], { w: 6, overshoot: false });
    P.curve([[420, 800], [420, 740], [580, 740], [580, 800]], { w: 10, color: 'graphite' });
    P.fill([[470, 880], [530, 880], [530, 920], [570, 920], [570, 970], [530, 970], [530, 1010], [470, 1010], [470, 970], [430, 970], [430, 920], [470, 920]], { color: 'white' });
    P.group('_b1'); blossom(P, 400, 700, 36); P.group('_b2'); blossom(P, 560, 660, 44); P.group('_b3'); blossom(P, 680, 720, 30);
    P.group('_heart'); const h = [[500, 640], [440, 580], [440, 540], [470, 520], [500, 545], [530, 520], [560, 540], [560, 580]]; P.fill(h, { color: 'red' }); P.path([...h, h[0]], { w: 5, overshoot: false });
    P.group(null); P.stamp('A KIND DOCTOR', 500, 440, { size: 110, color: 'red', rot: -0.04 }); P.stamp('LIKE A SON', 500, 1170, { size: 130, color: 'pink', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => {
    const f = (o, dx) => { const u = ((k * 0.35 + o) % 1); return { x: dx * u + Math.sin(k * 2 + o * 6) * 20, y: -280 * u, alpha: Math.sin(u * Math.PI) }; };
    if (g === '_b1') return f(0, -120); if (g === '_b2') return f(0.33, 40); if (g === '_b3') return f(0.66, 140);
    if (g === '_heart') { const v = eout(cl((k - D * 0.3) / (D * 0.15))); return { ox: 500, oy: 580, alpha: v, s: v * (1 + 0.08 * Math.sin(k * 6)) }; }
    if (g === 'bag') return { ox: 500, oy: 1060, rot: Math.sin(k * 2) * 0.02 };
    return null;
  }, sfx: [{ f: 0.3, kind: 'swell' }] });

  // 4 a snowy mountain with a castle-like hut on top; books and a stethoscope; study montage
  S.push({ draw: () => {
    const P = pen(3105);
    const m = [[80, 1060], [500, 560], [920, 1060]]; P.fill(m, { color: 'sky', alpha: 0.6 }); P.path([...m, m[0]], { w: 6, overshoot: false });
    P.fill([[420, 655], [500, 560], [580, 655], [540, 640], [500, 670], [460, 640]], { color: 'white' });
    P.group('books'); for (let i = 0; i < 4; i++) { const y = 1000 - i * 50, c = ['red', 'green', 'blue', 'gold'][i]; const bk = [[300, y], [500, y], [500, y + 44], [300, y + 44]]; P.fill(bk, { color: c }); P.path([...bk, bk[0]], { w: 5, overshoot: false }); }
    P.group('_steth'); P.curve([[620, 760], [600, 860], [660, 920], [720, 860], [700, 760]], { w: 8, color: 'graphite' }); P.fill(ellPoly(660, 960, 30, 30), { color: 'gray' }); P.circle(660, 960, 30, { w: 5 }); P.line(660, 920, 660, 930, { w: 6 });
    P.group('_snow'); for (let i = 0; i < 14; i++) P.fill(ellPoly(100 + (i * 137) % 800, 520 + (i * 71) % 500, 7, 7), { color: 'white', speed: 8 });
    P.group(null); P.stamp('TRAINING', 500, 440, { size: 140, color: 'navy', rot: -0.04 }); P.stamp('A REAL DOCTOR', 500, 1170, { size: 110, color: 'green', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => {
    if (g === '_snow') return { y: ((k * 60) % 120), x: Math.sin(k * 1.5) * 20 };
    if (g === 'books') return { ox: 400, oy: 1044, sy: 0.6 + 0.4 * eout(cl(k / (D * 0.4))) };
    if (g === '_steth') return { ox: 660, oy: 760, rot: Math.sin(k * 2.5) * 0.12 };
    return null;
  }, sfx: [{ f: 0.1, kind: 'flap' }] });

  // 5 three silhouettes side by side growing in sequence: reindeer, little hybrid, big muscle form
  S.push({ draw: () => {
    const P = pen(3106);
    P.line(80, 1060, 920, 1060, { w: 6, color: 'graphite' });
    P.group('_f1'); deer(P, 140, 900, 0.5, 'brown', 'blue');
    P.group('_f2'); const sb = lumpPoly(500, 980, 60, 75, 0.04, 4); P.fill(sb, { color: 'brown' }); P.path(sb, { w: 5, overshoot: false }); const sh = lumpPoly(500, 870, 55, 50, 0.04, 3); P.fill(sh, { color: 'brown' }); P.path(sh, { w: 5, overshoot: false });
    P.fill([[450, 830], [550, 830], [560, 800], [440, 800]], { color: 'pink' }); P.fill(ellPoly(500, 885, 10, 9), { color: 'blue' });
    for (const x of [470, 530]) P.line(x, 1050, x, 1058, { w: 12 });
    P.group('_f3'); const big = [[700, 640], [860, 640], [900, 860], [850, 1060], [710, 1060], [660, 860]]; P.fill(big, { color: 'brown' }); P.path([...big, big[0]], { w: 6, overshoot: false });
    P.fill(ellPoly(780, 590, 56, 50), { color: 'brown' }); P.circle(780, 590, 54, { w: 5 }); P.fill(ellPoly(780, 610, 10, 9), { color: 'blue' });
    for (const s of [-1, 1]) P.curve([[780 + s * 20, 545], [780 + s * 40, 500], [780 + s * 70, 480]], { w: 6, color: 'brown' });
    P.group(null); P.stamp('3 FORMS', 500, 440, { size: 150, color: 'blue', rot: -0.04 }); P.stamp('SPEECH + SMARTS', 500, 1170, { size: 88, color: 'navy', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => {
    const pop = (d, ox, oy) => { const v = eout(cl((k - D * d) / (D * 0.12))); return { ox, oy, alpha: v, s: 0.4 + 0.6 * v + 0.02 * Math.sin(k * 4) }; };
    if (g === '_f1') return pop(0.05, 200, 1060); if (g === '_f2') return pop(0.25, 500, 1060); if (g === '_f3') return pop(0.45, 780, 1060);
    return null;
  }, sfx: [{ f: 0.05, kind: 'boing' }, { f: 0.25, kind: 'boing' }, { f: 0.45, kind: 'boing' }] });

  // 6 a yellow pill drops into a flask that bubbles; a stopwatch shows 3:00
  S.push({ draw: () => {
    const P = pen(3107);
    P.group('flask'); const f = [[440, 620], [560, 620], [560, 760], [700, 1040], [300, 1040], [440, 760]]; P.fill([[420, 880], [580, 880], [700, 1040], [300, 1040]], { color: 'green', alpha: 0.7 }); P.path([...f, f[0]], { w: 6, overshoot: false });
    P.group('_bub'); for (const [x, y, r] of [[470, 960, 16], [530, 920, 12], [500, 860, 10]]) P.circle(x, y, r, { w: 4, color: 'white' });
    P.group('_pill'); pill(P, 500, 0, 36, 'yellow');
    P.group('watch'); P.fill(ellPoly(800, 760, 90, 90), { color: 'cream' }); P.circle(800, 760, 90, { w: 7 }); P.line(800, 650, 800, 670, { w: 10 }); P.text('3:00', 800, 785, { size: 64, color: 'red' });
    P.group(null); P.stamp('RUMBLE BALL', 500, 440, { size: 110, color: 'gold', rot: -0.04 }); P.stamp('3 MINUTES', 500, 1170, { size: 130, color: 'red', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => {
    if (g === '_pill') { const u = eio(cl((k - D * 0.1) / (D * 0.3))); return { y: 520 + 400 * u, alpha: 1 - cl((k - D * 0.42) / (D * 0.06)) }; }
    if (g === '_bub') { const u = (k * 1.2) % 1; return { y: -120 * u, alpha: cl((k - D * 0.4) / (D * 0.1)) * Math.sin(u * Math.PI) }; }
    if (g === 'flask') return { ox: 500, oy: 1040, rot: k > D * 0.4 ? Math.sin(k * 14) * 0.02 : 0 };
    if (g === 'watch') return { ox: 800, oy: 760, rot: Math.sin(k * 6) * 0.04 };
    return null;
  }, sfx: [{ f: 0.4, kind: 'clink' }] });

  // 7 three pills line up, then a giant furry shadow grows with an alarm
  S.push({ draw: () => {
    const P = pen(3108);
    P.group('pills'); pill(P, 320, 1000, 34); pill(P, 500, 1000, 34); pill(P, 680, 1000, 34);
    P.group('_giant'); const g = lumpPoly(500, 760, 300, 260, 0.08, 11); P.fill(g, { color: 'brown', alpha: 0.85 }); P.path(g, { w: 7, overshoot: false });
    P.fill(ellPoly(410, 700, 30, 20), { color: 'red' }); P.fill(ellPoly(590, 700, 30, 20), { color: 'red' });
    for (const s of [-1, 1]) P.curve([[500 + s * 120, 520], [500 + s * 200, 420], [500 + s * 300, 380]], { w: 12, color: 'brown' });
    P.group('_warn'); const t = [[880, 560], [960, 700], [800, 700]]; P.fill(t, { color: 'yellow' }); P.path([...t, t[0]], { w: 6, overshoot: false }); P.text('!', 880, 690, { size: 90, color: 'graphite' });
    P.group(null); P.stamp('MONSTER POINT', 500, 440, { size: 110, color: 'red', rot: -0.04 }); P.stamp('NO CONTROL', 500, 1170, { size: 130, color: 'red', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => {
    const v = eout(cl((k - D * 0.3) / (D * 0.35)));
    if (g === '_giant') return { ox: 500, oy: 1020, alpha: v, s: 0.3 + 0.7 * v + 0.02 * Math.sin(k * 7), rot: Math.sin(k * 3) * 0.03 * v };
    if (g === 'pills') return { ox: 500, oy: 1000, alpha: 1 - v };
    if (g === '_warn') return { ox: 880, oy: 650, alpha: 0.4 + 0.6 * Math.abs(Math.sin(k * 6)) };
    return null;
  }, sfx: [{ f: 0.3, kind: 'thud' }, { f: 0.5, kind: 'beat' }] });

  // 8 a calendar flipping "2 YEARS", then six stars light up while a crossed-out pill fades
  S.push({ draw: () => {
    const P = pen(3109);
    P.group('cal'); const c = [[180, 620], [420, 620], [420, 860], [180, 860]]; P.fill(c, { color: 'white' }); P.path([...c, c[0]], { w: 6, overshoot: false }); P.fill([[180, 620], [420, 620], [420, 680], [180, 680]], { color: 'red' }); P.text('2 YRS', 300, 800, { size: 70, color: 'navy' });
    P.group('_pill'); pill(P, 300, 980, 40); P.line(240, 920, 360, 1040, { w: 10, color: 'red' }); P.line(360, 920, 240, 1040, { w: 10, color: 'red' });
    for (let i = 0; i < 6; i++) { P.group('_s' + i); const x = 560 + (i % 3) * 130, y = 700 + Math.floor(i / 3) * 200; P.fill(starPoly(x, y, 50), { color: 'gold' }); P.path(starPoly(x, y, 50), { w: 5, overshoot: false }); }
    P.group(null); P.stamp('6 FORMS', 500, 440, { size: 150, color: 'gold', rot: -0.04 }); P.stamp('NO PILLS NEEDED', 500, 1170, { size: 100, color: 'navy', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => {
    if (g === 'cal') return { ox: 300, oy: 620, rot: Math.sin(k * 2) * 0.04 };
    if (g === '_pill') { const v = cl((k - D * 0.15) / (D * 0.15)); return { alpha: v, ox: 300, oy: 980, s: 1 + 0.05 * Math.sin(k * 5) }; }
    if (g.startsWith('_s')) { const i = +g.slice(2), x = 560 + (i % 3) * 130, y = 700 + Math.floor(i / 3) * 200; const v = eout(cl((k - D * (0.25 + i * 0.08)) / (D * 0.08))); return { ox: x, oy: y, alpha: v, s: 0.3 + 0.7 * v, rot: k * 0.5 }; }
    return null;
  }, sfx: [{ f: 0.25, kind: 'beat' }, { f: 0.5, kind: 'beat' }] });

  // 9 a wanted-style poster with a coin "50" and a pet collar crossed out
  S.push({ draw: () => {
    const P = pen(3110);
    P.group('poster'); const p = [[220, 580], [560, 580], [560, 1060], [220, 1060]]; P.fill(p, { color: 'cream' }); P.path([...p, p[0]], { w: 6, overshoot: false });
    P.text('BOUNTY', 390, 650, { size: 60, color: 'brown' }); P.fill(ellPoly(390, 820, 110, 110), { color: 'gold' }); P.circle(390, 820, 110, { w: 6 }); P.text('50', 390, 860, { size: 110, color: 'brown' });
    P.text('berries', 390, 1010, { size: 54, color: 'brown' });
    P.group('_collar'); P.ellipse(760, 820, 110, 50, { w: 16, color: 'red' }); P.fill(ellPoly(760, 890, 26, 26), { color: 'gold' }); P.text('PET', 760, 760, { size: 56, color: 'navy' });
    P.group('_no'); P.circle(760, 830, 150, { w: 10, color: 'red' }); P.line(655, 725, 865, 935, { w: 10, color: 'red' });
    P.group(null); P.stamp('ONLY 50?!', 500, 440, { size: 140, color: 'gold', rot: -0.04 }); P.stamp("I'M A DOCTOR!", 500, 1170, { size: 120, color: 'red', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => {
    if (g === 'poster') return { ox: 390, oy: 580, rot: Math.sin(k * 2.2) * 0.04 };
    if (g === '_collar') return { ox: 760, oy: 820, rot: Math.sin(k * 3) * 0.1 };
    if (g === '_no') { const v = cl((k - D * 0.4) / (D * 0.1)); return { ox: 760, oy: 830, alpha: v, s: 1.4 - 0.4 * eout(v) }; }
    return null;
  }, sfx: [{ f: 0.4, kind: 'thud' }] });

  // 10 a little ship sails off with a doctor's cross flag, sun rising
  S.push({ draw: () => {
    const P = pen(3111);
    P.group('_sun'); P.fill(ellPoly(500, 900, 160, 160), { color: 'gold', alpha: 0.6 }); P.circle(500, 900, 160, { w: 5, color: 'orange' });
    P.group('_sea'); P.curve([[80, 960], [250, 930], [420, 960], [590, 930], [760, 960], [920, 930]], { w: 6, color: 'blue' }); P.fill([[80, 960], [920, 950], [920, 1080], [80, 1080]], { color: 'sky', alpha: 0.7 });
    P.group('ship'); const h = [[300, 940], [700, 940], [640, 1020], [360, 1020], [300, 940]]; P.fill(h, { color: 'brown' }); P.path(h, { w: 6, overshoot: false });
    P.line(500, 940, 500, 640, { w: 10, color: 'brown' }); const s = [[510, 660], [660, 760], [510, 880]]; P.fill(s, { color: 'cream' }); P.path([...s, s[0]], { w: 5, overshoot: false });
    P.fill([[500, 600], [580, 600], [580, 640], [500, 640]], { color: 'white' }); P.path([[500, 600], [580, 600], [580, 640], [500, 640]], { w: 4, overshoot: false });
    P.line(540, 606, 540, 634, { w: 6, color: 'red' }); P.line(526, 620, 554, 620, { w: 6, color: 'red' });
    P.group(null); P.stamp('PIRATE DOCTOR', 500, 440, { size: 98, color: 'green', rot: -0.04 }); P.stamp('ONE BITE', 500, 1170, { size: 140, color: 'blue', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => {
    if (g === 'ship') return { ox: 500, oy: 1000, x: -60 + 120 * eio(cl(k / D)), y: Math.sin(k * 2.5) * 10, rot: Math.sin(k * 2.5) * 0.04 };
    if (g === '_sun') return { ox: 500, oy: 900, y: -60 * eio(cl(k / D)), alpha: 1 };
    if (g === '_sea') return { x: Math.sin(k * 2) * 12 };
    return null;
  }, sfx: [{ f: 0.1, kind: 'swell' }] });

  // 11 outro
  S.push({ draw: () => {
    const P = pen(3112);
    P.group('fruit'); fruit(P, 360, 720, 170);
    P.group('q'); P.stamp('?', 770, 650, { size: 380, color: 'blue', rot: 0.12 });
    P.group(null);
    P.stamp('WHICH FRUIT NEXT?', 480, 1030, { size: 80, color: 'navy', rot: -0.03 });
    P.stamp('COMMENT!', 480, 1160, { size: 76, color: 'red', rot: 0.04 });
    return P;
  }, anim: (g, k) => g === 'fruit' ? { ox: 360, oy: 720, y: Math.sin(k * 3) * 14, rot: Math.sin(k * 2) * 0.06 } : g === 'q' ? { ox: 770, oy: 760, rot: Math.sin(k * 5) * 0.12 } : null, sfx: [] });

  globalThis.FRUIT_SCENES = S;
})();
