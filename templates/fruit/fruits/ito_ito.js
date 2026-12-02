// Devil Fruit Files #17: Ito Ito no Mi. One sketch per narration line (same order as ito_ito.json).
// Original drawings: an original round lilac fruit wrapped in thread swirls (colour nod only, no official pattern or shape), a crown and anchor,
// a birthday candle, clouds, a wooden marionette, a generic castle, a sliced block, a dome over an island, a needle and thread, a blue stone.
// No characters, no official designs.
(function () {
  const { pen, ellPoly } = globalThis.Sketch;
  const lumpPoly = (cx, cy, rx, ry, lump = 0.05, lumps = 6, rot = 0.3) => { const p = []; for (let i = 0; i <= 72; i++) { const a = rot + i / 72 * Math.PI * 2, r = 1 + lump * Math.sin(a * lumps); p.push([cx + Math.cos(a) * rx * r, cy + Math.sin(a) * ry * r]); } return p; };
  const starPoly = (cx, cy, r, n = 5, k = 0.45, rot = -Math.PI / 2) => { const p = []; for (let i = 0; i <= n * 2; i++) { const a = rot + i * Math.PI / n, rr = i % 2 ? r * k : r; p.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]); } return p; };
  function sparkle(P, x, y, r, color = 'pink') { const s = starPoly(x, y, r, 4, 0.3, 0); P.fill(s, { color, alpha: 0.95, speed: 6 }); P.path(s, { w: 3.5, overshoot: false, speed: 3 }); }
  const THREAD = '#ff4fa8';
  function cloud(P, cx, cy, rx, ry) { const c = lumpPoly(cx, cy, rx, ry, 0.13, 7); P.fill(c, { color: 'white' }); P.path(c, { w: 5, overshoot: false }); P.fill(ellPoly(cx, cy + ry * 0.4, rx * 0.8, ry * 0.3), { color: 'sky', alpha: 0.35, speed: 6 }); }
  function block(P, pts, color = 'gray') { P.fill(pts, { color }); P.path([...pts, pts[0]], { w: 6, overshoot: false }); P.hatch(pts, { gap: 18, alpha: 0.3 }); }
  // the original fruit: round lilac body wound with pink thread swirls
  function fruit(P, cx, cy, r, { sparkles = true } = {}) {
    const body = lumpPoly(cx, cy, r, r * 0.96, 0.04, 6);
    P.path(body, { w: 7, overshoot: false });
    P.curve([[cx + 4, cy - r * 0.92], [cx + 16, cy - r * 1.18], [cx - r * 0.05, cy - r * 1.32], [cx - r * 0.22, cy - r * 1.26]], { w: 8, color: 'green' });
    const leaf = [[cx + 8, cy - r * 1.0], [cx + r * 0.42, cy - r * 1.34], [cx + r * 0.85, cy - r * 1.18], [cx + r * 0.6, cy - r * 0.98], [cx + 8, cy - r * 1.0]];
    P.curve(leaf, { w: 5.5 });
    P.fill(body, { color: 'lilac', alpha: 0.98 });
    for (let j = 0; j < 4; j++) { const pts = []; for (let i = 0; i <= 30; i++) { const t = i / 30; pts.push([cx - r * 0.85 + t * r * 1.7, cy - r * 0.5 + j * r * 0.33 + Math.sin(t * Math.PI * 2 + j) * r * 0.12]); } P.curve(pts, { w: 5, color: THREAD }); }
    P.fill(ellPoly(cx - r * 0.42, cy - r * 0.6, r * 0.2, r * 0.1), { color: 'white', alpha: 0.75 });
    P.fill(leaf.slice(0, 4), { color: 'green', alpha: 0.9 });
    P.fill(ellPoly(cx + r * 0.1, cy + r * 1.05, r * 0.85, r * 0.13), { color: 'rgba(20,25,40,0.25)', alpha: 1, speed: 6 });
    if (sparkles) { sparkle(P, cx - r * 1.15, cy - r * 0.6, 26); sparkle(P, cx + r * 1.2, cy - r * 0.2, 20, 'gold'); sparkle(P, cx + r * 0.95, cy + r * 0.85, 16); }
  }

  const cl = (v) => Math.max(0, Math.min(1, v));
  const eio = (u) => (u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2), eout = (u) => 1 - Math.pow(1 - u, 3);
  const S = [];

  // 0 intro: the fruit hangs on strings that sway
  S.push({ draw: () => {
    const P = pen(601);
    P.text('Ito Ito no Mi', 500, 400, { size: 104, speed: 3 });
    P.group('fruit'); for (const x of [-120, 0, 120]) P.line(500 + x, 470, 500 + x * 0.4, 600, { w: 4, color: THREAD }); fruit(P, 500, 810, 190);
    P.group(null); P.stamp('SNIP! SNAP!', 500, 1170, { size: 90, color: 'pink', rot: -0.04 });
    return P;
  }, anim: (g, k) => g === 'fruit' ? { ox: 500, oy: 470, rot: Math.sin(k * 2.2) * 0.06 } : null, sfx: [{ f: 0.0, kind: 'swell' }] });

  // 1 a crown on an anchor, with a sea under it
  S.push({ draw: () => {
    const P = pen(602);
    P.curve([[60, 1080], [250, 1050], [500, 1090], [750, 1050], [940, 1080]], { w: 6, color: 'blue' });
    P.group('anchor'); P.path([[500, 640], [500, 1000]], { w: 14, color: 'navy', overshoot: false }); P.line(410, 720, 590, 720, { w: 12, color: 'navy' }); P.curve([[350, 900], [410, 1010], [500, 1020], [590, 1010], [650, 900]], { w: 14, color: 'navy' });
    P.group('crown'); const c = [[380, 640], [620, 640], [640, 520], [570, 580], [500, 490], [430, 580], [360, 520]]; P.fill(c, { color: 'gold' }); P.path([...c, c[0]], { w: 6, overshoot: false }); for (const x of [430, 500, 570]) P.fill(ellPoly(x, 612, 14, 14), { color: 'pink' });
    P.group(null); P.stamp('WARLORD', 500, 440, { size: 130, color: 'navy', rot: -0.04 }); P.stamp('OF THE SEA', 500, 1170, { size: 88, color: 'pink', rot: 0.03 });
    return P;
  }, anim: (g, k) => g === 'crown' ? { ox: 500, oy: 600, y: Math.sin(k * 3) * 10, rot: Math.sin(k * 2) * 0.06 } : g === 'anchor' ? { ox: 500, oy: 640, rot: Math.sin(k * 1.6) * 0.04 } : null, sfx: [{ f: 0.15, kind: 'clink' }] });

  // 2 a "10" candle sending out shockwave rings; a small fruit on a cushion
  S.push({ draw: () => {
    const P = pen(603);
    P.group('_rings'); for (const r of [120, 200, 280]) P.circle(330, 800, r, { w: 6, color: 'red' });
    P.group('cake'); const cake = [[200, 880], [460, 880], [460, 1050], [200, 1050]]; P.fill(cake, { color: 'cream' }); P.path([...cake, cake[0]], { w: 6, overshoot: false }); P.curve([[200, 920], [260, 950], [330, 915], [400, 950], [460, 920]], { w: 8, color: 'pink' });
    P.stamp('10', 330, 820, { size: 120, color: 'red', rot: 0 }); P.fill([[320, 700], [340, 700], [330, 660]], { color: 'orange' });
    P.group('gift'); const cu = lumpPoly(720, 1000, 150, 40, 0.05, 4); P.fill(cu, { color: 'red' }); P.path(cu, { w: 5, overshoot: false }); fruit(P, 720, 880, 90, { sparkles: false });
    P.group(null); P.stamp("CONQUEROR'S HAKI", 500, 450, { size: 84, color: 'navy', rot: -0.04 }); P.stamp('A GIFT', 720, 1170, { size: 84, color: 'pink', rot: 0.03 });
    return P;
  }, anim: (g, k) => g === '_rings' ? { ox: 330, oy: 800, s: 0.6 + ((k * 0.8) % 1) * 0.7, alpha: 1 - ((k * 0.8) % 1) } : g === 'gift' ? { ox: 720, oy: 1000, y: Math.sin(k * 3) * 8 } : null, sfx: [{ f: 0.1, kind: 'swell' }] });

  // 3 clouds with strings hooked on them, footprints walking across the sky
  S.push({ draw: () => {
    const P = pen(604);
    P.group('_clouds'); cloud(P, 240, 640, 140, 60); cloud(P, 560, 600, 120, 54); cloud(P, 830, 680, 120, 54);
    for (const [x, y] of [[240, 690], [560, 646], [830, 726]]) P.line(x, y, x - 40, y + 260, { w: 4, color: THREAD });
    P.group('steps'); for (let i = 0; i < 5; i++) { const x = 180 + i * 160, y = 960 - i * 40; P.fill(ellPoly(x, y, 30, 16), { color: 'pink', alpha: 0.85 }); P.fill(ellPoly(x + 40, y + 6, 12, 10), { color: 'pink', alpha: 0.85 }); }
    P.group(null); P.stamp('SKY WALK', 500, 440, { size: 108, color: 'navy', rot: -0.04 }); P.stamp('NO WINGS!', 500, 1170, { size: 86, color: 'pink', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => g === '_clouds' ? { x: Math.sin(k * 1.4) * 25 } : g === 'steps' ? { ox: 500, oy: 900, sx: eio(cl(k / (D * 0.6))) } : null, sfx: [{ f: 0.1, kind: 'whoosh' }] });

  // 4 a wooden marionette dancing on pink strings from a crossbar
  S.push({ draw: () => {
    const P = pen(605);
    P.group('bar'); P.line(320, 560, 680, 560, { w: 14, color: 'brown' }); P.line(500, 500, 500, 620, { w: 14, color: 'brown' });
    P.group('doll');
    for (const [x0, x1, y1] of [[320, 360, 820], [680, 640, 820], [420, 450, 1040], [580, 550, 1040], [500, 500, 650]]) P.line(x0, 570, x1, y1, { w: 3, color: THREAD });
    P.fill(ellPoly(500, 690, 50, 50), { color: '#e8c08a' }); P.circle(500, 690, 50, { w: 6 }); P.circle(480, 682, 6, { w: 5 }); P.circle(520, 682, 6, { w: 5 });
    const b = [[450, 750], [550, 750], [560, 920], [440, 920]]; P.fill(b, { color: 'sky' }); P.path([...b, b[0]], { w: 6, overshoot: false });
    P.line(450, 770, 360, 820, { w: 12, color: '#e8c08a' }); P.line(550, 770, 640, 820, { w: 12, color: '#e8c08a' }); P.line(470, 920, 450, 1040, { w: 12, color: '#e8c08a' }); P.line(530, 920, 550, 1040, { w: 12, color: '#e8c08a' });
    P.group(null); P.stamp('PARASITE', 500, 440, { size: 130, color: 'pink', rot: -0.04 }); P.stamp('DANCE!', 800, 1100, { size: 86, color: 'navy', rot: 0.06 });
    return P;
  }, anim: (g, k) => g === 'bar' ? { ox: 500, oy: 560, rot: Math.sin(k * 4) * 0.12 } : g === 'doll' ? { ox: 500, oy: 570, rot: Math.sin(k * 4) * 0.1, y: Math.abs(Math.sin(k * 4)) * -20 } : null, sfx: [{ f: 0.2, kind: 'boing' }, { f: 0.6, kind: 'boing' }] });

  // 5 a generic castle with puppet strings dropping onto it from a crossbar in the sky
  S.push({ draw: () => {
    const P = pen(606);
    const c = [[260, 1060], [260, 820], [330, 820], [330, 760], [400, 760], [400, 820], [600, 820], [600, 760], [670, 760], [670, 820], [740, 820], [740, 1060]]; P.fill(c, { color: 'cream' }); P.path([...c, c[0]], { w: 6, overshoot: false });
    for (const x of [330, 670]) { const r = [[x - 40, 760], [x + 40, 760], [x, 680]]; P.fill(r, { color: 'red' }); P.path([...r, r[0]], { w: 5, overshoot: false }); }
    P.fill([[460, 1060], [460, 940], [500, 900], [540, 940], [540, 1060]], { color: 'brown' });
    P.group('_strings'); P.line(300, 560, 700, 560, { w: 12, color: 'brown' }); for (const x of [330, 420, 500, 580, 670]) P.line(x, 570, x, 800, { w: 3, color: THREAD });
    P.group(null); P.stamp('DRESSROSA', 500, 440, { size: 120, color: 'navy', rot: -0.04 }); P.stamp('PUPPET KINGDOM', 500, 1170, { size: 78, color: 'pink', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => g === '_strings' ? { y: -300 * (1 - eout(cl(k / (D * 0.4)))) + Math.sin(k * 3) * 8 } : null, sfx: [{ f: 0.05, kind: 'zip' }] });

  // 6 a concrete block sliced in two by a pink string; a string-doll double pops up
  S.push({ draw: () => {
    const P = pen(607);
    P.group('top'); block(P, [[220, 700], [560, 700], [560, 820], [220, 860]]);
    P.group('bottom'); block(P, [[220, 860], [560, 820], [560, 1040], [220, 1040]]);
    P.group('_cut'); P.line(120, 880, 680, 800, { w: 5, color: THREAD });
    P.group('clone'); P.fill(ellPoly(790, 760, 46, 46), { color: 'lilac' }); P.circle(790, 760, 46, { w: 5 }); const b = [[740, 820], [840, 820], [860, 1040], [720, 1040]]; P.fill(b, { color: 'lilac' }); P.path([...b, b[0]], { w: 5, overshoot: false });
    for (let i = 0; i < 6; i++) P.line(730 + i * 4, 840 + i * 34, 850 - i * 2, 840 + i * 34, { w: 3, color: THREAD });
    P.group(null); P.stamp('SLICE!', 390, 450, { size: 130, color: 'red', rot: -0.04 }); P.stamp('STRING CLONE', 640, 1170, { size: 76, color: 'navy', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => { const u = eio(cl((k - D * 0.2) / (D * 0.4))); if (g === 'top') return { x: 60 * u, y: -30 * u }; if (g === '_cut') return { x: -400 + 400 * eout(cl(k / (D * 0.2))), alpha: 1 - u * 0.7 }; if (g === 'clone') return { ox: 790, oy: 1040, sy: 0.2 + 0.8 * eout(cl((k - D * 0.4) / (D * 0.3))) }; return null; }, sfx: [{ f: 0.15, kind: 'zip' }, { f: 0.45, kind: 'thud' }] });

  // 7 the ground and houses unravel into waves of pink string
  S.push({ draw: () => {
    const P = pen(608);
    P.group('houses'); for (const [x, h] of [[220, 180], [420, 240], [620, 200], [800, 160]]) { const b = [[x - 70, 960], [x + 70, 960], [x + 70, 960 - h], [x - 70, 960 - h]]; P.fill(b, { color: 'cream' }); P.path([...b, b[0]], { w: 5, overshoot: false }); for (let i = 1; i < 5; i++) P.line(x - 70, 960 - h * i / 5, x + 70, 960 - h * i / 5, { w: 3, color: THREAD }); }
    P.group('_ground'); for (let j = 0; j < 5; j++) { const pts = []; for (let i = 0; i <= 30; i++) { const t = i / 30; pts.push([60 + t * 880, 990 + j * 20 + Math.sin(t * 14 + j) * 10]); } P.curve(pts, { w: 5, color: THREAD }); }
    P.group(null); P.stamp('AWAKENED!', 500, 440, { size: 130, color: 'pink', rot: -0.04 }); P.stamp('ALL STRINGS', 500, 1170, { size: 86, color: 'navy', rot: 0.03 });
    return P;
  }, anim: (g, k) => g === '_ground' ? { x: Math.sin(k * 3) * 20, y: Math.sin(k * 5) * 6 } : g === 'houses' ? { ox: 500, oy: 960, sx: 1 + 0.03 * Math.sin(k * 6), sy: 1 - 0.04 * Math.abs(Math.sin(k * 3)) } : null, sfx: [{ f: 0.1, kind: 'whoosh' }, { f: 0.5, kind: 'zip' }] });

  // 8 the Birdcage: a dome of strings over an island, shrinking
  S.push({ draw: () => {
    const P = pen(609);
    P.curve([[40, 1050], [250, 1020], [500, 1060], [750, 1020], [960, 1050]], { w: 6, color: 'blue' });
    const isl = lumpPoly(500, 1010, 300, 50, 0.05, 5); P.fill(isl, { color: 'green' }); P.path(isl, { w: 5, overshoot: false });
    for (const [x, h] of [[420, 90], [500, 130], [580, 100]]) { P.fill([[x - 30, 990], [x + 30, 990], [x + 30, 990 - h], [x - 30, 990 - h]], { color: 'cream' }); P.rect(x - 30, 990 - h, 60, h, { w: 4 }); }
    P.group('cage');
    for (let i = 0; i <= 10; i++) { const x = 100 + i * 80, pts = []; for (let j = 0; j <= 16; j++) { const t = j / 16; const y = 1000 - 460 * Math.sin(t * Math.PI / 2); pts.push([500 + (x - 500) * Math.cos(t * Math.PI / 2), y]); } P.curve(pts, { w: 3.5, color: THREAD }); }
    for (const yy of [0.35, 0.65, 0.88]) { const r = Math.cos(Math.asin(yy)) * 400; P.ellipse(500, 1000 - 460 * yy, r, 22, { w: 3, color: THREAD }); }
    P.group(null); P.stamp('BIRDCAGE', 500, 440, { size: 130, color: 'red', rot: -0.04 }); P.stamp('CLOSING IN', 500, 1170, { size: 86, color: 'navy', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => g === 'cage' ? { ox: 500, oy: 1000, s: 1.06 - 0.22 * eio(cl(k / D)) } : null, sfx: [{ f: 0.05, kind: 'zip' }, { f: 0.6, kind: 'beat' }] });

  // 9 a needle and pink thread stitching a heart back together
  S.push({ draw: () => {
    const P = pen(610);
    const h = []; for (let i = 0; i <= 40; i++) { const t = i / 40 * Math.PI * 2; h.push([480 + 14 * 16 * Math.pow(Math.sin(t), 3) / 1.3, 800 - 14 * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) / 1.3]); }
    P.fill(h, { color: 'red' }); P.path(h, { w: 7, overshoot: false }); P.fill(ellPoly(400, 730, 30, 18), { color: 'white', alpha: 0.6 });
    P.path([[480, 700], [450, 760], [500, 820], [460, 900]], { w: 5, color: 'graphite', overshoot: false });
    for (let i = 0; i < 5; i++) P.line(440 + (i % 2) * 10, 720 + i * 40, 500 + (i % 2) * 10, 740 + i * 40, { w: 5, color: THREAD });
    P.group('needle'); P.path([[560, 620], [740, 460]], { w: 9, color: 'gray', overshoot: false }); P.ellipse(735, 466, 12, 6, { w: 4 }); P.curve([[740, 460], [800, 520], [700, 600], [560, 620]], { w: 4, color: THREAD });
    P.group(null); P.stamp('STITCH!', 500, 440, { size: 130, color: 'pink', rot: -0.04 }); P.stamp('PATCHED UP', 500, 1170, { size: 86, color: 'navy', rot: 0.03 });
    return P;
  }, anim: (g, k) => g === 'needle' ? { x: Math.sin(k * 6) * 30, y: Math.sin(k * 6) * -25 } : null, sfx: [{ f: 0.2, kind: 'zip' }, { f: 0.55, kind: 'zip' }] });

  // 10 a blue stone that strings bounce off, and the cage strings falling away
  S.push({ draw: () => {
    const P = pen(611);
    P.group('stone'); block(P, [[160, 860], [420, 860], [440, 1040], [140, 1040]], 'sky');
    P.group('_bounce'); P.line(300, 600, 300, 830, { w: 5, color: THREAD }); const s = starPoly(300, 840, 40, 6, 0.5); P.fill(s, { color: 'yellow' });
    P.group('_fall'); for (let i = 0; i < 6; i++) P.curve([[560 + i * 55, 620], [580 + i * 55, 760], [550 + i * 55, 900]], { w: 4, color: THREAD });
    P.group(null); P.stamp('SEASTONE', 290, 1110, { size: 62, color: 'navy', rot: -0.04 }); P.stamp('KNOCKED OUT', 720, 1190, { size: 58, color: 'red', rot: 0.04 }); P.stamp('WEAKNESS', 500, 440, { size: 130, color: 'red', rot: -0.04 });
    return P;
  }, anim: (g, k, D) => { if (g === '_bounce') return { y: -40 * Math.abs(Math.sin(k * 4)) }; if (g === '_fall') { const u = eio(cl((k - D * 0.3) / (D * 0.6))); return { y: 600 * u, alpha: 1 - u }; } return null; }, sfx: [{ f: 0.15, kind: 'clink' }, { f: 0.5, kind: 'whoosh' }] });

  // 11 outro
  S.push({ draw: () => {
    const P = pen(612);
    P.group('fruit'); fruit(P, 360, 720, 170);
    P.group('q'); P.stamp('?', 770, 650, { size: 380, color: 'pink', rot: 0.12 });
    P.group(null);
    P.stamp('WHICH FRUIT NEXT?', 480, 1030, { size: 80, color: 'navy', rot: -0.03 });
    P.stamp('COMMENT!', 480, 1160, { size: 76, color: 'red', rot: 0.04 });
    return P;
  }, anim: (g, k) => g === 'fruit' ? { ox: 360, oy: 720, y: Math.sin(k * 3) * 14, rot: Math.sin(k * 2) * 0.06 } : g === 'q' ? { ox: 770, oy: 760, rot: Math.sin(k * 5) * 0.12 } : null, sfx: [] });

  globalThis.FRUIT_SCENES = S;
})();
