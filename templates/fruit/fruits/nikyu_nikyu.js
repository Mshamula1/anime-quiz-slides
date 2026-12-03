// Devil Fruit Files #18: Nikyu Nikyu no Mi. One sketch per narration line (same order as nikyu_nikyu.json).
// Original drawings: an original round sky-blue fruit with soft pink dots (colour nod only, no official pattern or shape), generic paw prints,
// a ship's wheel with a star, broken chains and a trophy pedestal, crates and barrels, a brick wall, an air bomb, pain bubbles,
// a sword in the ground on a gloomy island, a cottage, a globe with a flight path, bubbles and giant roots.
// No characters, no official designs.
(function () {
  const { pen, ellPoly } = globalThis.Sketch;
  const lumpPoly = (cx, cy, rx, ry, lump = 0.05, lumps = 6, rot = 0.3) => { const p = []; for (let i = 0; i <= 72; i++) { const a = rot + i / 72 * Math.PI * 2, r = 1 + lump * Math.sin(a * lumps); p.push([cx + Math.cos(a) * rx * r, cy + Math.sin(a) * ry * r]); } return p; };
  const starPoly = (cx, cy, r, n = 5, k = 0.45, rot = -Math.PI / 2) => { const p = []; for (let i = 0; i <= n * 2; i++) { const a = rot + i * Math.PI / n, rr = i % 2 ? r * k : r; p.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]); } return p; };
  function sparkle(P, x, y, r, color = 'pink') { const s = starPoly(x, y, r, 4, 0.3, 0); P.fill(s, { color, alpha: 0.95, speed: 6 }); P.path(s, { w: 3.5, overshoot: false, speed: 3 }); }
  const PAD = '#ff8fb8';
  // a generic paw print: one big pad and four toe beans
  function paw(P, cx, cy, s, color = PAD) {
    const big = lumpPoly(cx, cy + 20 * s, 70 * s, 56 * s, 0.08, 3, -Math.PI / 2);
    P.fill(big, { color }); P.path(big, { w: 6, overshoot: false });
    for (const [dx, dy] of [[-78, -48], [-30, -86], [30, -86], [78, -48]]) { const t = ellPoly(cx + dx * s, cy + dy * s, 24 * s, 30 * s); P.fill(t, { color }); P.path(t, { w: 5, overshoot: false }); }
  }
  function bubble(P, cx, cy, r) { P.fill(ellPoly(cx, cy, r, r), { color: 'sky', alpha: 0.3, speed: 6 }); P.circle(cx, cy, r, { w: 5, color: 'blue' }); P.curve([[cx - r * 0.6, cy - r * 0.3], [cx - r * 0.45, cy - r * 0.6], [cx - r * 0.15, cy - r * 0.72]], { w: 5, color: 'white' }); }
  function bolt(P, x, y, s, color = 'red') { const b = [[x, y - 50 * s], [x + 22 * s, y - 6 * s], [x + 4 * s, y - 4 * s], [x + 18 * s, y + 50 * s], [x - 20 * s, y + 2 * s], [x - 2 * s, y], [x, y - 50 * s]]; P.fill(b, { color }); P.path(b, { w: 4, overshoot: false }); }
  function crate(P, x, y, w, h) { const c = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]]; P.fill(c, { color: '#d9a066' }); P.path([...c, c[0]], { w: 6, overshoot: false }); P.line(x, y, x + w, y + h, { w: 5, color: 'brown' }); P.line(x + w, y, x, y + h, { w: 5, color: 'brown' }); }
  // the original fruit: round sky-blue body with soft pink dots and a curly stem
  function fruit(P, cx, cy, r, { sparkles = true } = {}) {
    const body = lumpPoly(cx, cy, r, r * 0.94, 0.05, 5);
    P.path(body, { w: 7, overshoot: false });
    P.curve([[cx + 4, cy - r * 0.9], [cx + 14, cy - r * 1.15], [cx - r * 0.06, cy - r * 1.3], [cx - r * 0.24, cy - r * 1.22]], { w: 8, color: 'green' });
    const leaf = [[cx + 8, cy - r * 0.98], [cx + r * 0.42, cy - r * 1.32], [cx + r * 0.86, cy - r * 1.16], [cx + r * 0.6, cy - r * 0.96], [cx + 8, cy - r * 0.98]];
    P.curve(leaf, { w: 5.5 });
    P.fill(body, { color: 'sky', alpha: 0.98 });
    for (const [dx, dy, rr] of [[-0.4, -0.15, 0.17], [0.25, -0.35, 0.13], [0.45, 0.2, 0.16], [-0.1, 0.45, 0.14], [-0.55, 0.35, 0.1], [0.05, 0.02, 0.11]]) { const d = ellPoly(cx + dx * r, cy + dy * r, rr * r, rr * r * 0.85); P.fill(d, { color: PAD, alpha: 0.9 }); P.path(d, { w: 3.5, overshoot: false }); }
    P.fill(ellPoly(cx - r * 0.45, cy - r * 0.58, r * 0.2, r * 0.1), { color: 'white', alpha: 0.75 });
    P.fill(leaf.slice(0, 4), { color: 'green', alpha: 0.9 });
    P.fill(ellPoly(cx + r * 0.1, cy + r * 1.05, r * 0.85, r * 0.13), { color: 'rgba(20,25,40,0.25)', alpha: 1, speed: 6 });
    if (sparkles) { sparkle(P, cx - r * 1.15, cy - r * 0.6, 26); sparkle(P, cx + r * 1.2, cy - r * 0.2, 20, 'gold'); sparkle(P, cx + r * 0.95, cy + r * 0.85, 16); }
  }

  const cl = (v) => Math.max(0, Math.min(1, v));
  const eio = (u) => (u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2), eout = (u) => 1 - Math.pow(1 - u, 3);
  const S = [];

  // 0 intro: the fruit bobs, a paw print pulses beside it
  S.push({ draw: () => {
    const P = pen(701);
    P.text('Nikyu Nikyu no Mi', 500, 400, { size: 92, speed: 3 });
    P.group('fruit'); fruit(P, 470, 790, 200);
    P.group('paw'); paw(P, 820, 1000, 0.7);
    P.group(null); P.stamp('PUSH!', 500, 1170, { size: 100, color: 'pink', rot: -0.04 });
    return P;
  }, anim: (g, k) => g === 'fruit' ? { ox: 470, oy: 790, y: Math.sin(k * 2.6) * 14, rot: Math.sin(k * 1.8) * 0.05 } : g === 'paw' ? { ox: 820, oy: 1000, s: 1 + 0.08 * Math.sin(k * 5) } : null, sfx: [{ f: 0.0, kind: 'swell' }] });

  // 1 a ship's wheel with a gold star at its hub (a Warlord of the Sea)
  S.push({ draw: () => {
    const P = pen(702);
    P.curve([[60, 1080], [250, 1050], [500, 1090], [750, 1050], [940, 1080]], { w: 6, color: 'blue' });
    P.group('wheel');
    P.circle(500, 800, 190, { w: 12, color: 'brown' }); P.circle(500, 800, 150, { w: 8, color: 'brown' });
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; P.line(500 + Math.cos(a) * 40, 800 + Math.sin(a) * 40, 500 + Math.cos(a) * 250, 800 + Math.sin(a) * 250, { w: 10, color: 'brown' }); }
    const st = starPoly(500, 800, 70); P.fill(st, { color: 'gold' }); P.path(st, { w: 5, overshoot: false });
    P.group(null); P.stamp('PARAMECIA', 500, 440, { size: 120, color: 'navy', rot: -0.04 }); P.stamp('WARLORD', 500, 1170, { size: 96, color: 'pink', rot: 0.03 });
    return P;
  }, anim: (g, k) => g === 'wheel' ? { ox: 500, oy: 800, rot: Math.sin(k * 1.3) * 0.5 } : null, sfx: [{ f: 0.15, kind: 'clink' }] });

  // 2 a trophy pedestal with the fruit, and a chain snapping apart
  S.push({ draw: () => {
    const P = pen(703);
    const ped = [[620, 1060], [880, 1060], [840, 960], [660, 960]]; P.fill(ped, { color: 'gold' }); P.path([...ped, ped[0]], { w: 6, overshoot: false });
    P.fill([[690, 960], [810, 960], [790, 900], [710, 900]], { color: 'gold' }); P.rect(700, 900, 100, 60, { w: 5 });
    P.group('prize'); fruit(P, 750, 780, 90, { sparkles: false }); sparkle(P, 640, 700, 22, 'gold'); sparkle(P, 870, 720, 18);
    P.group('chainL'); for (let i = 0; i < 4; i++) P.ellipse(140 + i * 60, 820, 34, 20, { w: 8, color: 'gray' });
    P.group('chainR'); for (let i = 0; i < 3; i++) P.ellipse(380 + i * 60, 820, 34, 20, { w: 8, color: 'gray' });
    P.group(null); P.stamp('GOD VALLEY', 500, 440, { size: 120, color: 'navy', rot: -0.04 }); P.stamp('BREAK FREE!', 500, 1170, { size: 92, color: 'red', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => { const u = eout(cl((k - D * 0.25) / (D * 0.35))); if (g === 'chainL') return { ox: 230, oy: 820, x: -60 * u, rot: -0.3 * u + Math.sin(k * 3) * 0.03 }; if (g === 'chainR') return { ox: 440, oy: 820, x: 40 * u, y: 120 * u, rot: 0.5 * u }; if (g === 'prize') return { ox: 750, oy: 780, y: Math.sin(k * 3) * 10, s: 1 + 0.04 * Math.sin(k * 6) }; return null; }, sfx: [{ f: 0.3, kind: 'clink' }] });

  // 3 a paw print, and a crate, a barrel and gusts of air sent flying off the right edge
  S.push({ draw: () => {
    const P = pen(704);
    P.group('paw'); paw(P, 200, 820, 1.0);
    P.group('crate'); crate(P, 420, 640, 150, 130);
    P.group('barrel'); const b = lumpPoly(520, 930, 70, 90, 0.04, 2); P.fill(b, { color: 'brown' }); P.path(b, { w: 6, overshoot: false }); for (const y of [870, 990]) P.line(452, y, 588, y, { w: 6, color: 'graphite' });
    P.group('air'); for (const y of [620, 760, 900]) P.curve([[640, y], [720, y - 30], [800, y + 10], [880, y - 20]], { w: 6, color: 'sky' });
    P.group(null); P.stamp('SEND FLYING!', 500, 440, { size: 110, color: 'pink', rot: -0.04 }); P.stamp('EVEN AIR', 500, 1170, { size: 90, color: 'navy', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => { if (g === 'paw') return { ox: 200, oy: 820, x: 30 * Math.sin(Math.min(1, k / (D * 0.25)) * Math.PI) }; const u = eio(cl((k - D * 0.2) / (D * 0.5))); if (g === 'crate') return { x: 800 * u, rot: 0.6 * u, ox: 495, oy: 705 }; if (g === 'barrel') return { x: 760 * eio(cl((k - D * 0.3) / (D * 0.5))), ox: 520, oy: 930, rot: 0.8 * u }; if (g === 'air') return { x: 500 * u + Math.sin(k * 4) * 10 }; return null; }, sfx: [{ f: 0.2, kind: 'whoosh' }, { f: 0.35, kind: 'whoosh' }] });

  // 4 Pad Ho: air rings flying at a brick wall that gets paw-shaped holes
  S.push({ draw: () => {
    const P = pen(705);
    P.group('wall'); const w = [[560, 600], [900, 600], [900, 1060], [560, 1060]]; P.fill(w, { color: '#e08a5a' }); P.path([...w, w[0]], { w: 6, overshoot: false });
    for (let r = 0; r < 6; r++) { const y = 600 + r * 77; P.line(560, y, 900, y, { w: 4, color: 'brown' }); for (let c = 0; c < 3; c++) { const x = 560 + (c + (r % 2 ? 0.5 : 0)) * 113; if (x > 565 && x < 895) P.line(x, y, x, y + 77, { w: 4, color: 'brown' }); } }
    P.group('_holes'); paw(P, 730, 830, 0.95, '#2a2030');
    P.group('_wave'); for (const r of [50, 90, 130]) P.ellipse(200, 830, r * 0.5, r, { w: 6, color: 'sky' });
    P.group(null); P.stamp('PAD HO', 500, 440, { size: 130, color: 'navy', rot: -0.04 }); P.stamp('PAW-SHAPED HOLES', 500, 1170, { size: 76, color: 'pink', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => { const c = (k / (D * 0.5)) % 1; if (g === '_wave') return { x: 380 * c, alpha: 1 - c * 0.6 }; if (g === '_holes') return { ox: 730, oy: 830, s: 0.3 + 0.7 * eout(cl((k - D * 0.25) / (D * 0.25))), alpha: cl((k - D * 0.25) / (D * 0.1)) }; if (g === 'wall') return { x: Math.sin(k * 30) * 4 * (k > D * 0.25 && k < D * 0.4 ? 1 : 0) + Math.sin(k * 2) * 2 }; return null; }, sfx: [{ f: 0.25, kind: 'thud' }, { f: 0.75, kind: 'thud' }] });

  // 5 Ursus Shock: a tiny squeezed ball of air, then a huge blast ring
  S.push({ draw: () => {
    const P = pen(706);
    P.group('ball'); P.fill(ellPoly(500, 820, 60, 60), { color: 'sky' }); P.circle(500, 820, 60, { w: 7, color: 'blue' }); P.curve([[470, 800], [490, 780], [520, 790]], { w: 5, color: 'white' });
    P.group('pawL'); paw(P, 250, 820, 0.6); P.group('pawR'); paw(P, 750, 820, 0.6);
    P.group('_boom'); const st = starPoly(500, 820, 300, 12, 0.6); P.fill(st, { color: 'orange', alpha: 0.85 }); P.path(st, { w: 6, overshoot: false }); P.fill(starPoly(500, 820, 170, 10, 0.6), { color: 'yellow' });
    P.group(null); P.stamp('URSUS SHOCK', 500, 440, { size: 110, color: 'red', rot: -0.04 }); P.stamp('BOOM!', 500, 1170, { size: 110, color: 'orange', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => { const sq = eio(cl(k / (D * 0.45))), b = cl((k - D * 0.5) / (D * 0.15)); if (g === 'ball') return { ox: 500, oy: 820, s: (1 - 0.6 * sq) * (1 - b) + 0.001, rot: k * 3 }; if (g === 'pawL') return { x: 120 * sq - 200 * b }; if (g === 'pawR') return { x: -120 * sq + 200 * b }; if (g === '_boom') return { ox: 500, oy: 820, s: 0.2 + 0.85 * eout(b) + 0.04 * Math.sin(k * 8) * b, alpha: b }; return null; }, sfx: [{ f: 0.1, kind: 'swell' }, { f: 0.5, kind: 'beat' }] });

  // 6 a paw pushing out a bubble full of red pain bolts
  S.push({ draw: () => {
    const P = pen(707);
    P.group('paw'); paw(P, 200, 860, 0.8);
    P.group('bub'); bubble(P, 620, 800, 150); bolt(P, 580, 790, 1.1); bolt(P, 670, 830, 0.8, 'orange'); P.stamp('Zz', 640, 720, { size: 50, color: 'navy', rot: 0.1 });
    P.group(null); P.stamp('PAIN BUBBLE', 500, 440, { size: 110, color: 'red', rot: -0.04 }); P.stamp('+ FATIGUE', 500, 1170, { size: 90, color: 'navy', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => g === 'bub' ? { ox: 620, oy: 800, x: -120 + 120 * eout(cl(k / (D * 0.4))), y: Math.sin(k * 2.5) * 16, s: 1 + 0.04 * Math.sin(k * 4) } : g === 'paw' ? { ox: 200, oy: 860, x: 40 * Math.sin(Math.min(1, k / (D * 0.4)) * Math.PI) } : null, sfx: [{ f: 0.1, kind: 'boing' }] });

  // 7 a gloomy island at night: a sword planted in the ground, the pain bubble pressing down on it
  S.push({ draw: () => {
    const P = pen(708);
    P.fill(ellPoly(800, 600, 70, 70), { color: 'cream' }); P.circle(800, 600, 70, { w: 5 });
    const isl = lumpPoly(500, 1040, 380, 60, 0.05, 5); P.fill(isl, { color: '#6b5a7a' }); P.path(isl, { w: 5, overshoot: false });
    for (const x of [200, 820]) { P.curve([[x, 1010], [x + 10, 900], [x - 20, 820], [x + 10, 760]], { w: 8, color: 'graphite' }); P.line(x - 6, 860, x - 50, 820, { w: 5, color: 'graphite' }); P.line(x + 2, 820, x + 50, 790, { w: 5, color: 'graphite' }); }
    P.group('sword'); P.line(500, 1000, 500, 780, { w: 10, color: 'gray' }); P.line(460, 780, 540, 780, { w: 12, color: 'gold' }); P.line(500, 780, 500, 700, { w: 14, color: 'navy' });
    P.group('_bub'); bubble(P, 500, 560, 80); bolt(P, 500, 560, 0.8);
    P.group(null); P.stamp('THRILLER BARK', 500, 440, { size: 96, color: 'purple', rot: -0.04 }); P.stamp('STILL STANDING', 500, 1170, { size: 80, color: 'red', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => { const u = eio(cl(k / (D * 0.5))); if (g === '_bub') return { ox: 500, oy: 560, y: 120 * u, s: 1 - 0.75 * cl((k - D * 0.5) / (D * 0.2)), alpha: 1 - cl((k - D * 0.55) / (D * 0.2)) }; if (g === 'sword') return { ox: 500, oy: 1000, rot: k > D * 0.5 ? Math.sin(k * 25) * 0.02 * (1 - cl((k - D * 0.5) / (D * 0.4))) : 0 }; return null; }, sfx: [{ f: 0.5, kind: 'thud' }] });

  // 8 a cottage with pain bubbles drifting out of the window, floating away and fading
  S.push({ draw: () => {
    const P = pen(709);
    const h = [[300, 1060], [300, 820], [700, 820], [700, 1060]]; P.fill(h, { color: 'cream' }); P.path([...h, h[0]], { w: 6, overshoot: false });
    const roof = [[260, 830], [500, 640], [740, 830]]; P.fill(roof, { color: 'red' }); P.path([...roof, roof[0]], { w: 6, overshoot: false });
    P.fill([[460, 1060], [460, 940], [540, 940], [540, 1060]], { color: 'brown' }); P.rect(580, 880, 80, 70, { w: 5 });
    P.group('heart'); const hp = []; for (let i = 0; i <= 40; i++) { const t = i / 40 * Math.PI * 2; hp.push([380 + 3 * 16 * Math.pow(Math.sin(t), 3), 910 - 3 * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t))]); } P.fill(hp, { color: 'pink' }); P.path(hp, { w: 4, overshoot: false });
    P.group('_b1'); bubble(P, 640, 840, 34); bolt(P, 640, 840, 0.4);
    P.group('_b2'); bubble(P, 700, 820, 26); bolt(P, 700, 820, 0.3, 'orange');
    P.group(null); P.stamp('HEALING PAWS', 500, 440, { size: 104, color: 'pink', rot: -0.04 }); P.stamp('PAIN GONE', 500, 1170, { size: 90, color: 'navy', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => { if (g === '_b1' || g === '_b2') { const c = ((k / (D * 0.5)) + (g === '_b2' ? 0.5 : 0)) % 1; return { x: 180 * c, y: -260 * c, alpha: 1 - c }; } if (g === 'heart') return { ox: 380, oy: 910, s: 1 + 0.1 * Math.sin(k * 6) }; return null; }, sfx: [{ f: 0.2, kind: 'swell' }] });

  // 9 a globe with a dotted flight path; a tiny parcel zooms along it to a pin
  S.push({ draw: () => {
    const P = pen(710);
    P.fill(ellPoly(500, 840, 220, 220), { color: 'sky' }); P.circle(500, 840, 220, { w: 7, color: 'blue' });
    for (const [cx, cy, rx, ry] of [[420, 780, 80, 50], [580, 900, 70, 60], [560, 720, 50, 30]]) { const l = lumpPoly(cx, cy, rx, ry, 0.15, 5); P.fill(l, { color: 'green' }); P.path(l, { w: 4, overshoot: false }); }
    for (let i = 0; i < 12; i++) { const t = i / 11, x = 220 + t * 560, y = 760 - Math.sin(t * Math.PI) * 220; P.fill(ellPoly(x, y, 6, 6), { color: 'graphite' }); }
    P.fill([[780, 760], [760, 700], [800, 700]], { color: 'red' }); P.circle(780, 690, 22, { w: 6, color: 'red' });
    P.group('_parcel'); const pc = [[-26, -20], [26, -20], [26, 20], [-26, 20]].map(([x, y]) => [220 + x, 760 + y]); P.fill(pc, { color: '#d9a066' }); P.path([...pc, pc[0]], { w: 5, overshoot: false });
    P.group(null); P.stamp('NOT TELEPORT', 500, 440, { size: 104, color: 'navy', rot: -0.04 }); P.stamp("ONLY PLACES HE'S BEEN", 500, 1170, { size: 64, color: 'pink', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => { if (g === '_parcel') { const t = eio(((k / (D * 0.5)) % 1)); return { x: t * 560, y: -Math.sin(t * Math.PI) * 220, alpha: t < 0.95 ? 1 : 0 }; } return null; }, sfx: [{ f: 0.1, kind: 'whoosh' }, { f: 0.6, kind: 'whoosh' }] });

  // 10 bubbles rising from an archipelago of giant roots; small paw prints fly off in every direction
  S.push({ draw: () => {
    const P = pen(711);
    P.curve([[40, 1060], [250, 1030], [500, 1070], [750, 1030], [960, 1060]], { w: 6, color: 'blue' });
    for (const x of [300, 500, 700]) { P.curve([[x - 50, 1050], [x - 20, 900], [x - 40, 760]], { w: 12, color: 'brown' }); P.curve([[x + 50, 1050], [x + 20, 900], [x + 40, 760]], { w: 12, color: 'brown' }); }
    P.group('bubs'); bubble(P, 300, 680, 50); bubble(P, 520, 620, 38); bubble(P, 700, 700, 44);
    P.group('_b1'); paw(P, 0, 0, 0.25); P.group('_b2'); paw(P, 0, 0, 0.25); P.group('_b3'); paw(P, 0, 0, 0.25); P.group('_b4'); paw(P, 0, 0, 0.25);
    P.group(null); P.stamp('SCATTERED!', 500, 440, { size: 124, color: 'red', rot: -0.04 }); P.stamp('STRAW HATS', 500, 1170, { size: 90, color: 'navy', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => { if (g === 'bubs') return { y: Math.sin(k * 2) * 14 }; const dirs = { _b1: [-700, -300], _b2: [700, -250], _b3: [-650, 300], _b4: [650, 350] }; const d = dirs[g]; if (d) { const i = Object.keys(dirs).indexOf(g); const u = eio(cl((k - D * (0.1 + i * 0.15)) / (D * 0.3))); return { x: 500 + d[0] * u, y: 860 + d[1] * u, alpha: u > 0 && u < 1 ? 1 : 0 }; } return null; }, sfx: [{ f: 0.1, kind: 'whoosh' }, { f: 0.4, kind: 'whoosh' }, { f: 0.6, kind: 'whoosh' }] });

  // 11 outro
  S.push({ draw: () => {
    const P = pen(712);
    P.group('fruit'); fruit(P, 360, 720, 170);
    P.group('q'); P.stamp('?', 770, 650, { size: 380, color: 'pink', rot: 0.12 });
    P.group(null);
    P.stamp('WHICH FRUIT NEXT?', 480, 1030, { size: 80, color: 'navy', rot: -0.03 });
    P.stamp('COMMENT!', 480, 1160, { size: 76, color: 'red', rot: 0.04 });
    return P;
  }, anim: (g, k) => g === 'fruit' ? { ox: 360, oy: 720, y: Math.sin(k * 3) * 14, rot: Math.sin(k * 2) * 0.06 } : g === 'q' ? { ox: 770, oy: 760, rot: Math.sin(k * 5) * 0.12 } : null, sfx: [] });

  globalThis.FRUIT_SCENES = S;
})();
