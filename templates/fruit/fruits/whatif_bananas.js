// WHAT IF...? #1: Can Luffy protect a village from 1,000,000 falling bananas? One sketch per narration line (same order as whatif_bananas.json).
// Original drawings only: bananas, houses, a plain straw hat as an object, generic fists/arms, clouds, a whale outline, a balloon,
// a bakery, a big "5". The character himself is never drawn.
(function () {
  const { pen, ellPoly } = globalThis.Sketch;
  const close = (p) => [...p, p[0]];
  const starPoly = (cx, cy, r, n = 5, k = 0.45, rot = -Math.PI / 2) => { const p = []; for (let i = 0; i <= n * 2; i++) { const a = rot + i * Math.PI / n, rr = i % 2 ? r * k : r; p.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]); } return p; };
  const cl = (v) => Math.max(0, Math.min(1, v));
  const eout = (u) => 1 - Math.pow(1 - u, 3);
  const eio = (u) => (u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2);
  const SKIN = '#f3c9a2', STRAW = '#ecc45c';
  function sparkle(P, x, y, r, color = 'gold') { const s = starPoly(x, y, r, 4, 0.3, 0); P.fill(s, { color, alpha: 0.95, speed: 6 }); P.path(s, { w: 3.5, overshoot: false, speed: 3 }); }
  const xf = (pts, cx, cy, s, rot) => pts.map(([x, y]) => [cx + (x * Math.cos(rot) - y * Math.sin(rot)) * s, cy + (x * Math.sin(rot) + y * Math.cos(rot)) * s]);
  // a banana: crescent, yellow, brown tips
  function banana(P, cx, cy, s = 1, rot = 0, o = {}) {
    const loc = [];
    for (let i = 0; i <= 16; i++) { const a = 0.35 + i / 16 * 2.45; loc.push([Math.cos(a) * 80, -50 + Math.sin(a) * 80]); }
    for (let i = 16; i >= 0; i--) { const a = 0.35 + i / 16 * 2.45, r = 80 - 26 * Math.sin(a); loc.push([Math.cos(a) * r, -50 + Math.sin(a) * r - 4]); }
    const poly = xf(loc, cx, cy, s, rot);
    P.fill(poly, { color: o.color || 'yellow', alpha: 0.95, speed: 7 });
    P.path(close(poly), { w: o.w || 4.5, overshoot: false, speed: 2.4 });
    const tip = xf([[Math.cos(0.35) * 80, -50 + Math.sin(0.35) * 80], [Math.cos(0.35) * 80 + 14, -50 + Math.sin(0.35) * 80 - 12]], cx, cy, s, rot);
    P.line(tip[0][0], tip[0][1], tip[1][0], tip[1][1], { w: 7 * s + 2, color: 'brown', speed: 3 });
    const end = xf([[Math.cos(2.8) * 76, -50 + Math.sin(2.8) * 76]], cx, cy, s, rot)[0];
    P.fill(ellPoly(end[0], end[1], 6 * s + 2, 6 * s + 2), { color: 'graphite', speed: 6 });
  }
  function house(P, x, y, w, h, roof = 'red', o = {}) {
    const wall = [[x, y], [x + w, y], [x + w, y - h], [x, y - h]];
    P.fill(wall, { color: o.wall || 'cream' }); P.path(close(wall), { w: 5, overshoot: false });
    const r = [[x - 18, y - h], [x + w / 2, y - h - w * 0.55], [x + w + 18, y - h]];
    P.fill(r, { color: roof }); P.path(close(r), { w: 5, overshoot: false });
    const d = [[x + w * 0.4, y], [x + w * 0.4, y - h * 0.5], [x + w * 0.62, y - h * 0.5], [x + w * 0.62, y]];
    P.fill(d, { color: 'brown' }); P.path(d, { w: 4 });
    if (w > 110) { const wi = [[x + w * 0.1, y - h * 0.55], [x + w * 0.3, y - h * 0.55], [x + w * 0.3, y - h * 0.8], [x + w * 0.1, y - h * 0.8]]; P.fill(wi, { color: 'sky' }); P.path(close(wi), { w: 4, overshoot: false }); }
  }
  // a plain straw hat (an object)
  function hat(P, cx, cy, s = 1) {
    P.fill(ellPoly(cx, cy, 150 * s, 38 * s), { color: STRAW }); P.ellipse(cx, cy, 150 * s, 38 * s, { w: 5 });
    const crown = [[cx - 80 * s, cy - 6 * s], [cx - 76 * s, cy - 70 * s], [cx - 40 * s, cy - 100 * s], [cx + 40 * s, cy - 100 * s], [cx + 76 * s, cy - 70 * s], [cx + 80 * s, cy - 6 * s]];
    P.fill(crown, { color: STRAW }); P.path(crown, { w: 5 });
    const band = [[cx - 80 * s, cy - 8 * s], [cx - 79 * s, cy - 34 * s], [cx + 79 * s, cy - 34 * s], [cx + 80 * s, cy - 8 * s]];
    P.fill(band, { color: 'red' }); P.path(close(band), { w: 4, overshoot: false });
    for (let i = -3; i <= 3; i++) P.line(cx + i * 30 * s, cy - 40 * s, cx + i * 22 * s, cy - 92 * s, { w: 2.5, color: 'brown', alpha: 0.5, speed: 3 });
  }
  function fist(P, cx, cy, s = 1) {
    const f = [[cx - 50 * s, cy - 40 * s], [cx + 40 * s, cy - 44 * s], [cx + 56 * s, cy - 10 * s], [cx + 50 * s, cy + 40 * s], [cx - 46 * s, cy + 44 * s], [cx - 58 * s, cy]];
    P.fill(f, { color: SKIN }); P.path(close(f), { w: 5, overshoot: false });
    for (const dy of [-18, 6, 28]) P.line(cx + 18 * s, cy + dy * s, cx + 48 * s, cy + dy * s, { w: 3.5 });
  }
  function cloud(P, cx, cy, s = 1, color = 'white') {
    const bumps = [[-90, 10, 60], [-30, -20, 70], [40, -10, 64], [90, 16, 50]];
    for (const [dx, dy, r] of bumps) P.fill(ellPoly(cx + dx * s, cy + dy * s, r * s, r * 0.8 * s), { color, alpha: 0.95 });
    for (const [dx, dy, r] of bumps) P.ellipse(cx + dx * s, cy + dy * s, r * s, r * 0.8 * s, { w: 4, a0: 3.4, sweep: 3.0 });
    P.line(cx - 150 * s, cy + 50 * s, cx + 140 * s, cy + 50 * s, { w: 4 });
  }
  const rainY = (k, i, span = 420, sp = 260) => { const u = ((k * sp + i * span / 4) % span) / span; return { y: u * span - 80, alpha: Math.sin(u * Math.PI) }; };
  const S = [];

  // 0 title: bananas rain on a little village, a straw hat waits in front
  S.push({ draw: () => {
    const P = pen(5101);
    P.text('1,000,000 BANANAS', 500, 400, { size: 86, speed: 3 });
    P.text('vs one village', 500, 480, { size: 60, color: 'red', speed: 3 });
    P.group('village'); house(P, 130, 1050, 170, 140, 'red'); house(P, 400, 1050, 200, 190, 'blue'); house(P, 690, 1050, 170, 150, 'green');
    P.line(80, 1052, 920, 1052, { w: 6 });
    for (let r = 0; r < 4; r++) { P.group('r' + r); for (let j = 0; j < 4; j++) banana(P, 150 + j * 220 + (r % 2) * 100, 620 + (r * 37 % 60), 0.55, (r + j) * 0.9); }
    P.group('hat'); hat(P, 500, 1140, 0.75);
    P.group(null); P.stamp('CAN HE SAVE IT?', 500, 1210, { size: 76, color: 'red', rot: -0.03 });
    return P;
  }, anim: (g, k, D) => {
    if (g[0] === 'r') { const i = +g[1], q = rainY(k, i, 300, 220); return { y: q.y, alpha: q.alpha, ox: 500, oy: 650 }; }
    if (g === 'hat') return { ox: 500, oy: 1140, rot: Math.sin(k * 2) * 0.05, y: -Math.abs(Math.sin(k * 3)) * 10 };
    if (g === 'village') return { ox: 500, oy: 1050, sy: 1 + 0.01 * Math.sin(k * 6) };
    return null;
  }, sfx: [{ f: 0.0, kind: 'swell' }, { f: 0.4, kind: 'whoosh' }] });

  // 1 weight: a seesaw, a banana heap on one side, a whale outline on the other
  S.push({ draw: () => {
    const P = pen(5102);
    P.text('1 banana = 120 g', 500, 420, { size: 74, speed: 3 });
    P.group('fulcrum'); const tri = [[500, 1000], [440, 1110], [560, 1110]]; P.fill(tri, { color: 'gray' }); P.path(close(tri), { w: 5, overshoot: false });
    P.group('beam'); const bm = [[110, 985], [890, 985], [890, 1005], [110, 1005]]; P.fill(bm, { color: 'brown' }); P.path(close(bm), { w: 5, overshoot: false });
    for (let i = 0; i < 9; i++) banana(P, 170 + (i % 4) * 70 + (i > 3 ? 35 : 0) + (i > 7 ? 35 : 0), 975 - Math.floor(i / 4) * 55, 0.5, i * 0.7);
    const wh = [[600, 970], [620, 900], [700, 860], [800, 870], [860, 910], [880, 960], [900, 930], [930, 900], [920, 960], [930, 990], [880, 975], [600, 975]];
    P.fill(wh, { color: 'sky' }); P.path(close(wh), { w: 5, overshoot: false }); P.fill(ellPoly(660, 925, 8, 8), { color: 'graphite' });
    P.curve([[700, 860], [690, 830], [710, 800]], { w: 4, color: 'blue' }); P.curve([[700, 860], [720, 830], [740, 815]], { w: 4, color: 'blue' });
    P.group(null); P.stamp('x 1,000,000', 500, 560, { size: 90, color: 'orange', rot: -0.04 }); P.stamp('= 120 TONNES', 500, 1200, { size: 96, color: 'red', rot: 0.02 });
    return P;
  }, anim: (g, k, D) => {
    if (g === 'beam') return { ox: 500, oy: 1000, rot: Math.sin(k * 1.6) * 0.04 };
    return null;
  }, sfx: [{ f: 0.1, kind: 'thud' }] });

  // 2 speed: a banana drops from a cloud with speed lines; a speedometer; a brick lands on a boot
  S.push({ draw: () => {
    const P = pen(5103);
    P.group('cloud'); cloud(P, 260, 470, 0.9);
    P.group('_fall'); banana(P, 260, 650, 0.8, 1.2); for (const dx of [-30, 0, 30]) P.line(260 + dx, 520, 260 + dx, 590, { w: 4, color: 'gray' });
    P.group('meter'); P.fill(ellPoly(700, 700, 150, 150, Math.PI, Math.PI * 2), { color: 'cream' }); P.ellipse(700, 700, 150, 150, { a0: Math.PI, sweep: Math.PI, w: 7 }); P.line(550, 700, 850, 700, { w: 6 });
    for (let i = 0; i <= 6; i++) { const a = Math.PI + i / 6 * Math.PI; P.line(700 + Math.cos(a) * 120, 700 + Math.sin(a) * 120, 700 + Math.cos(a) * 145, 700 + Math.sin(a) * 145, { w: 4 }); }
    P.text('50 km/h', 700, 760, { size: 56, color: 'red' });
    P.group('_needle'); P.line(700, 700, 700, 580, { w: 8, color: 'red' }); P.fill(ellPoly(700, 700, 14, 14), { color: 'graphite' });
    P.group('boot'); const bt = [[520, 1100], [520, 990], [610, 990], [620, 1050], [780, 1060], [800, 1100]]; P.fill(bt, { color: 'brown' }); P.path(close(bt), { w: 6, overshoot: false });
    P.group('brick'); const br = [[600, 900], [760, 900], [760, 960], [600, 960]]; P.fill(br, { color: '#c0503a' }); P.path(close(br), { w: 5, overshoot: false }); P.line(650, 900, 650, 960, { w: 3 }); P.line(600, 930, 760, 930, { w: 3 }); P.line(710, 930, 710, 960, { w: 3 });
    P.group(null); P.stamp('OUCH!', 300, 1180, { size: 110, color: 'red', rot: -0.05 });
    return P;
  }, anim: (g, k, D) => {
    if (g === '_fall') { const u = (k * 0.9) % 1; return { y: u * 380, alpha: Math.sin(u * Math.PI) }; }
    if (g === '_needle') return { ox: 700, oy: 700, rot: -1.2 + 1.9 * eout(cl(k / (D * 0.4))) + Math.sin(k * 14) * 0.03 };
    if (g === 'brick') { const u = (k * 0.8) % 1; return { y: -Math.abs(Math.sin(u * Math.PI)) * 60 }; }
    if (g === 'boot') { const u = (k * 0.8) % 1; return { ox: 600, oy: 1100, sy: u < 0.08 ? 0.92 : 1 }; }
    if (g === 'cloud') return { x: Math.sin(k * 0.8) * 16 };
    return null;
  }, sfx: [{ f: 0.15, kind: 'whoosh' }, { f: 0.5, kind: 'thud' }] });

  // 3 plan A: a blur of fists, a clock reading 3 hrs
  S.push({ draw: () => {
    const P = pen(5104);
    P.text('PLAN A', 500, 410, { size: 90, color: 'red', speed: 3 });
    for (let i = 0; i < 6; i++) { P.group('f' + (i % 2)); const x = 230 + (i % 3) * 150, y = 640 + Math.floor(i / 3) * 170 + (i % 3) * 20; fist(P, x, y, 0.9); for (const dx of [70, 100, 130]) P.line(x - dx, y - 10, x - dx - 40, y - 10, { w: 4, color: 'gray', speed: 3 }); }
    for (let i = 0; i < 6; i++) { P.group('b' + i); banana(P, 680 + (i % 2) * 120, 560 + i * 80, 0.45, i); }
    P.group('clock'); P.fill(ellPoly(400, 1100, 90, 90), { color: 'cream' }); P.circle(400, 1100, 90, { w: 6 });
    P.text('3 hrs', 400, 1100, { size: 54, color: 'red' });
    P.group(null); P.stamp('100 PUNCHES/SEC', 650, 1220, { size: 62, color: 'orange', rot: -0.03 });
    return P;
  }, anim: (g, k, D) => {
    if (g === 'f0') return { x: Math.abs(Math.sin(k * 22)) * 24 };
    if (g === 'f1') return { x: Math.abs(Math.cos(k * 22)) * 24 };
    if (g[0] === 'b') { const i = +g[1], t0 = D * (0.1 + i * 0.12), u = cl((k - t0) / 0.7); return { x: 500 * eout(u), y: -200 * u, rot: u * 6, ox: 700, oy: 700, alpha: 1 - u }; }
    if (g === 'clock') return { ox: 400, oy: 1100, rot: Math.sin(k * 3) * 0.04 };
    return null;
  }, sfx: [{ f: 0.1, kind: 'beat' }, { f: 0.3, kind: 'beat' }, { f: 0.5, kind: 'beat' }, { f: 0.7, kind: 'beat' }] });

  // 4 plan B: bananas bounce off a rubbery ball under the hat and smash into the houses beside it
  S.push({ draw: () => {
    const P = pen(5105);
    P.text('PLAN B: rubber', 500, 410, { size: 80, color: 'red', speed: 3 });
    P.group('lh'); house(P, 100, 1080, 160, 150, 'green'); P.group('rh'); house(P, 740, 1080, 160, 150, 'blue');
    P.group('ball'); P.fill(ellPoly(500, 900, 140, 150), { color: SKIN }); P.ellipse(500, 900, 140, 150, { w: 6 }); hat(P, 500, 770, 0.8);
    for (const a of [2.6, 3.0, 0.5, 0.15]) P.curve([[500 + Math.cos(a) * 160, 900 + Math.sin(a) * 160], [500 + Math.cos(a) * 185, 900 + Math.sin(a) * 175]], { w: 4, color: 'gray' });
    P.group('_bl'); banana(P, 420, 620, 0.55, 2.2); P.group('_br'); banana(P, 580, 620, 0.55, 0.8);
    P.group(null); P.stamp('BONK!', 210, 820, { size: 80, color: 'orange', rot: -0.15 }); P.stamp('BONK!', 800, 820, { size: 80, color: 'orange', rot: 0.15 });
    P.stamp('OOPS', 500, 1200, { size: 100, color: 'red', rot: 0.02 });
    return P;
  }, anim: (g, k, D) => {
    const u = (k * 0.7) % 1;
    if (g === '_bl') return u < 0.4 ? { y: 160 * (u / 0.4), alpha: 1 } : { x: -260 * ((u - 0.4) / 0.6), y: 160 + 160 * ((u - 0.4) / 0.6), rot: -4 * (u - 0.4), ox: 420, oy: 620, alpha: 1 - Math.max(0, u - 0.85) / 0.15 };
    if (g === '_br') return u < 0.4 ? { y: 160 * (u / 0.4), alpha: 1 } : { x: 260 * ((u - 0.4) / 0.6), y: 160 + 160 * ((u - 0.4) / 0.6), rot: 4 * (u - 0.4), ox: 580, oy: 620, alpha: 1 - Math.max(0, u - 0.85) / 0.15 };
    if (g === 'ball') return { ox: 500, oy: 1050, sx: u > 0.38 && u < 0.5 ? 1.08 : 1, sy: u > 0.38 && u < 0.5 ? 0.92 : 1 };
    if (g === 'lh' || g === 'rh') return { ox: g === 'lh' ? 180 : 820, oy: 1080, rot: u > 0.9 ? (g === 'lh' ? -0.04 : 0.04) : 0 };
    return null;
  }, sfx: [{ f: 0.1, kind: 'boing' }, { f: 0.45, kind: 'thud' }, { f: 0.6, kind: 'boing' }] });

  // 5 plan C: a giant balloon covers one street of a 20-street village map
  S.push({ draw: () => {
    const P = pen(5106);
    P.text('PLAN C: balloon', 500, 410, { size: 78, color: 'red', speed: 3 });
    P.group('map'); for (let r = 0; r < 5; r++) for (let c = 0; c < 4; c++) { const x = 170 + c * 180, y = 800 + r * 85, b = [[x, y], [x + 120, y], [x + 120, y + 55], [x, y + 55]]; P.fill(b, { color: r === 0 ? 'green' : 'cream', speed: 8 }); P.path(close(b), { w: 3.5, overshoot: false, speed: 3 }); }
    P.group('balloon'); P.fill(ellPoly(500, 620, 230, 140), { color: SKIN }); P.ellipse(500, 620, 230, 140, { w: 6 }); hat(P, 500, 500, 0.6);
    P.fill(ellPoly(410, 580, 40, 20), { color: 'white', alpha: 0.7 });
    P.group('_shadow'); P.fill(ellPoly(500, 828, 360, 30), { color: 'rgba(30,30,40,0.25)', speed: 6 });
    P.group(null); P.stamp('1 / 20 STREETS', 500, 1270, { size: 70, color: 'red', rot: -0.02 });
    return P;
  }, anim: (g, k, D) => {
    if (g === 'balloon') return { ox: 500, oy: 620, y: Math.sin(k * 1.5) * 12, s: 1 + 0.03 * Math.sin(k * 2.2) };
    if (g === '_shadow') return { ox: 500, oy: 828, sx: 1 - 0.03 * Math.sin(k * 1.5), alpha: 1 };
    return null;
  }, sfx: [{ f: 0.1, kind: 'swell' }] });

  // 6 plan D: stretched arms make a rubber net between two rooftops; it sags onto the bakery
  S.push({ draw: () => {
    const P = pen(5107);
    P.text('PLAN D: rubber net', 500, 410, { size: 74, color: 'red', speed: 3 });
    P.group('lt'); house(P, 90, 1140, 150, 380, 'red', { wall: '#f0d9b5' }); P.group('rt'); house(P, 760, 1140, 150, 380, 'blue', { wall: '#f0d9b5' });
    P.group('bakery'); house(P, 400, 1140, 200, 170, 'orange'); P.text('BAKERY', 500, 1010, { size: 38, color: 'brown' });
    P.group('net');
    for (const off of [0, 22]) { P.curve([[240, 690 + off], [380, 740 + off], [500, 755 + off], [620, 740 + off], [760, 690 + off]], { w: 30, color: 'graphite' }); P.curve([[240, 690 + off], [380, 740 + off], [500, 755 + off], [620, 740 + off], [760, 690 + off]], { w: 22, color: SKIN }); }
    fist(P, 230, 700, 0.6); fist(P, 770, 700, 0.6);
    banana(P, 420, 720, 0.45, 0.3); banana(P, 520, 735, 0.45, 2.5); banana(P, 610, 715, 0.45, 1.2);
    P.group(null); P.stamp('SAG...', 500, 560, { size: 90, color: 'orange', rot: -0.03 });
    return P;
  }, anim: (g, k, D) => {
    if (g === 'net') { const v = eio(cl((k - D * 0.3) / (D * 0.5))); return { ox: 500, oy: 690, sy: 1 + 1.4 * v, sx: 1 - 0.04 * v }; }
    if (g === 'bakery') { const v = cl((k - D * 0.78) / (D * 0.1)); return { ox: 500, oy: 1140, sy: 1 - 0.12 * v, sx: 1 + 0.06 * v }; }
    return null;
  }, sfx: [{ f: 0.3, kind: 'zip' }, { f: 0.8, kind: 'thud' }] });

  // 7 gear 5: a huge "5", puffy clouds, and wobbly rubbery ground
  S.push({ draw: () => {
    const P = pen(5108);
    P.group('c1'); cloud(P, 230, 480, 0.8); P.group('c2'); cloud(P, 770, 520, 0.7);
    P.group('five'); P.text('5', 500, 760, { size: 380, color: 'white', font: '400 380px "Permanent Marker", sans-serif', speed: 2 });
    P.text('5', 500, 760, { size: 380, color: 'gold', font: '400 360px "Permanent Marker", sans-serif', speed: 2 });
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; P.line(500 + Math.cos(a) * 230, 740 + Math.sin(a) * 230, 500 + Math.cos(a) * 290, 740 + Math.sin(a) * 290, { w: 6, color: 'gold' }); }
    P.group('ground'); for (let j = 0; j < 3; j++) { const pts = []; for (let i = 0; i <= 12; i++) pts.push([90 + i * 68, 1040 + j * 50 + Math.sin(i * 1.3 + j) * 22]); P.curve(pts, { w: 6, color: j === 1 ? 'green' : 'graphite' }); }
    P.group(null); sparkle(P, 250, 700, 30, 'gold'); sparkle(P, 760, 820, 26, 'pink'); P.stamp('RUBBER WORLD', 500, 1210, { size: 88, color: 'purple', rot: -0.03 });
    return P;
  }, anim: (g, k, D) => {
    if (g === 'five') return { ox: 500, oy: 740, s: 1 + 0.06 * Math.sin(k * 4), rot: Math.sin(k * 2) * 0.06 };
    if (g === 'ground') return { ox: 500, oy: 1090, sy: 1 + 0.5 * Math.sin(k * 5), sx: 1 + 0.02 * Math.sin(k * 5 + 1) };
    if (g === 'c1') return { ox: 230, oy: 480, sx: 1 + 0.08 * Math.sin(k * 3), sy: 1 - 0.08 * Math.sin(k * 3) };
    if (g === 'c2') return { ox: 770, oy: 520, sx: 1 - 0.08 * Math.sin(k * 3), sy: 1 + 0.08 * Math.sin(k * 3) };
    return null;
  }, sfx: [{ f: 0.05, kind: 'swell' }, { f: 0.4, kind: 'boing' }] });

  // 8 bounce-house rooftops launch every banana back into the sky
  S.push({ draw: () => {
    const P = pen(5109);
    for (const [i, x, roof] of [[0, 110, 'red'], [1, 410, 'blue'], [2, 710, 'green']]) {
      P.group('h' + i); const wall = [[x, 1120], [x + 180, 1120], [x + 180, 960], [x, 960]]; P.fill(wall, { color: 'cream' }); P.path(close(wall), { w: 5, overshoot: false });
      const pr = [[x - 20, 965], [x - 10, 900], [x + 40, 850], [x + 140, 850], [x + 190, 900], [x + 200, 965]]; P.fill(pr, { color: roof }); P.path(close(pr), { w: 5, overshoot: false });
      for (const dx of [50, 90, 130]) P.curve([[x + dx, 860], [x + dx - 6, 910], [x + dx, 955]], { w: 3, color: 'white' });
    }
    for (let i = 0; i < 6; i++) { P.group('u' + i); banana(P, 170 + (i % 3) * 300 + (i > 2 ? 60 : 0), 800 - (i > 2 ? 60 : 0), 0.5, i * 1.1); }
    P.group(null); P.stamp('BOING!', 500, 520, { size: 130, color: 'red', rot: -0.05 }); P.stamp('BOUNCE HOUSE', 500, 1210, { size: 84, color: 'purple', rot: 0.02 });
    return P;
  }, anim: (g, k, D) => {
    if (g[0] === 'u') { const i = +g[1], t0 = D * (0.08 + (i % 3) * 0.12 + (i > 2 ? 0.2 : 0)), u = cl((k - t0) / (D * 0.35)); return { y: -1100 * eio(u), rot: u * 8, ox: 400, oy: 760 }; }
    if (g[0] === 'h') { const i = +g[1], ph = Math.sin(k * 6 + i * 2); return { ox: 200 + i * 300, oy: 1120, sy: 1 - 0.05 * Math.max(0, ph), sx: 1 + 0.03 * Math.max(0, ph) }; }
    return null;
  }, sfx: [{ f: 0.1, kind: 'boing' }, { f: 0.3, kind: 'boing' }, { f: 0.5, kind: 'boing' }] });

  // 9 verdict: village saved, a tick, a pile of peels and one bitten banana
  S.push({ draw: () => {
    const P = pen(5110);
    P.text('VERDICT', 500, 410, { size: 92, speed: 3 });
    P.group('tick'); P.fill(ellPoly(500, 640, 150, 150), { color: 'green', alpha: 0.85 }); P.circle(500, 640, 150, { w: 7 }); P.path([[420, 640], [480, 710], [600, 570]], { w: 22, color: 'white' });
    P.group('village'); house(P, 150, 1080, 150, 120, 'red'); house(P, 700, 1080, 150, 120, 'blue');
    P.group('peels'); for (let i = 0; i < 5; i++) banana(P, 400 + i * 50, 1060 - (i % 2) * 30, 0.5, i * 1.3, { color: '#f3dc7a' });
    P.group('bite'); banana(P, 520, 920, 0.8, 0.2); P.fill(ellPoly(468, 870, 26, 26), { color: '#fbf8f1', speed: 8 }); P.fill(ellPoly(500, 862, 22, 22), { color: '#fbf8f1', speed: 8 });
    P.group(null); P.stamp('SAVED!', 500, 1200, { size: 110, color: 'green', rot: -0.03 });
    return P;
  }, anim: (g, k, D) => {
    if (g === 'tick') return { ox: 500, oy: 640, s: 1 + 0.05 * Math.sin(k * 4) };
    if (g === 'bite') return { ox: 520, oy: 900, rot: Math.sin(k * 3) * 0.1, y: -Math.abs(Math.sin(k * 3)) * 12 };
    if (g === 'peels') return { ox: 500, oy: 1060, rot: Math.sin(k * 5) * 0.02 };
    return null;
  }, sfx: [{ f: 0.1, kind: 'clink' }, { f: 0.5, kind: 'chomp' }] });

  // 10 call to action: the hat, a speech bubble with a question mark
  S.push({ draw: () => {
    const P = pen(5111);
    P.text('What next?', 500, 420, { size: 96, speed: 3 });
    P.group('bubble'); const b = ellPoly(500, 720, 300, 180); P.fill(b, { color: 'white' }); P.path(b, { w: 7, overshoot: false }); const tail = [[380, 880], [330, 990], [450, 890]]; P.fill(tail, { color: 'white' }); P.path(tail, { w: 7 });
    P.text('?', 500, 730, { size: 200, color: 'red', font: '400 200px "Permanent Marker", sans-serif' });
    P.group('hat'); hat(P, 660, 1060, 0.9);
    for (let i = 0; i < 3; i++) { P.group('b' + i); banana(P, 180 + i * 90, 1100 - i * 20, 0.5, i * 1.5); }
    P.group(null); P.stamp('COMMENT BELOW!', 500, 1220, { size: 84, color: 'red', rot: -0.02 });
    return P;
  }, anim: (g, k, D) => {
    if (g === 'bubble') return { ox: 500, oy: 720, s: 1 + 0.03 * Math.sin(k * 3), rot: Math.sin(k * 1.5) * 0.03 };
    if (g === 'hat') return { ox: 660, oy: 1060, rot: Math.sin(k * 2) * 0.08, y: -Math.abs(Math.sin(k * 2)) * 14 };
    if (g[0] === 'b') return { y: Math.sin(k * 3 + +g[1]) * 8 };
    return null;
  }, sfx: [{ f: 0.1, kind: 'boing' }] });

  globalThis.FRUIT_SCENES = S;
})();
