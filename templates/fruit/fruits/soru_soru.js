// Devil Fruit Files #24: Soru Soru no Mi. One sketch per narration line (same order as soru_soru.json).
// Original drawings: an original round violet fruit with pale ghostly wisps (colour nod only, no official pattern or shape),
// soul wisps, a cake castle and crown, a jar, an hourglass, a tree / house / candy with little faces, a sun, a cloud, a hat and a sword,
// a calendar, an anchor, a staff, a megaphone, mountains and a horned helmet. No characters, no official designs.
(function () {
  const { pen, ellPoly } = globalThis.Sketch;
  const lumpPoly = (cx, cy, rx, ry, lump = 0.05, lumps = 6, rot = 0.3) => { const p = []; for (let i = 0; i <= 72; i++) { const a = rot + i / 72 * Math.PI * 2, r = 1 + lump * Math.sin(a * lumps); p.push([cx + Math.cos(a) * rx * r, cy + Math.sin(a) * ry * r]); } return p; };
  const starPoly = (cx, cy, r, n = 5, k = 0.45, rot = -Math.PI / 2) => { const p = []; for (let i = 0; i <= n * 2; i++) { const a = rot + i * Math.PI / n, rr = i % 2 ? r * k : r; p.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]); } return p; };
  function sparkle(P, x, y, r, color = 'lilac') { const s = starPoly(x, y, r, 4, 0.3, 0); P.fill(s, { color, alpha: 0.95, speed: 6 }); P.path(s, { w: 3.5, overshoot: false, speed: 3 }); }
  // a soul wisp: a teardrop with a curly tail
  function wisp(P, x, y, s = 1, color = 'pink') {
    const b = []; for (let i = 0; i <= 40; i++) { const t = i / 40 * Math.PI * 2; b.push([x + Math.sin(t) * 34 * s, y - (Math.cos(t) * 30 + 6) * s - Math.max(0, Math.cos(t)) * 0]); }
    const tail = [[x - 30 * s, y - 2 * s], [x - 20 * s, y + 40 * s], [x + 10 * s, y + 60 * s], [x + 30 * s, y + 90 * s]];
    P.fill(b, { color, alpha: 0.75 }); P.path(b, { w: 4.5, overshoot: false }); P.curve(tail, { w: 5, color });
    P.fill(ellPoly(x - 10 * s, y - 16 * s, 8 * s, 5 * s), { color: 'white', alpha: 0.8 });
  }
  function face(P, x, y, s = 1, mood = 'happy') {
    P.fill(ellPoly(x - 18 * s, y, 7 * s, 9 * s), { color: 'graphite' }); P.fill(ellPoly(x + 18 * s, y, 7 * s, 9 * s), { color: 'graphite' });
    if (mood === 'happy') P.curve([[x - 16 * s, y + 18 * s], [x, y + 28 * s], [x + 16 * s, y + 18 * s]], { w: 4 });
    else P.circle(x, y + 22 * s, 7 * s, { w: 4 });
  }
  function sun(P, x, y, r) {
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; P.line(x + Math.cos(a) * (r + 12), y + Math.sin(a) * (r + 12), x + Math.cos(a) * (r + 50), y + Math.sin(a) * (r + 50), { w: 8, color: 'orange' }); }
    const b = lumpPoly(x, y, r, r, 0.08, 9); P.fill(b, { color: 'yellow' }); P.path(b, { w: 6, overshoot: false }); P.fill(ellPoly(x + r * 0.2, y + r * 0.25, r * 0.6, r * 0.5), { color: 'orange', alpha: 0.4, speed: 6 });
  }
  function cloud(P, x, y, s = 1, color = 'graphite') {
    const c = []; const bumps = [[-90, 10, 50], [-40, -30, 60], [30, -40, 65], [90, 0, 50], [40, 30, 55], [-30, 30, 55]];
    const poly = []; for (let i = 0; i <= 80; i++) { const a = i / 80 * Math.PI * 2; let best = 0; for (const [bx, by, br] of bumps) { const d = Math.cos(a) * bx + Math.sin(a) * by; best = Math.max(best, d + br); } poly.push([x + Math.cos(a) * best * s * 0.95, y + Math.sin(a) * best * s * 0.7]); }
    P.fill(poly, { color, alpha: 0.85 }); P.path(poly, { w: 6, overshoot: false });
  }
  function bolt(P, x, y, s = 1) { const b = [[x, y], [x + 30 * s, y], [x + 10 * s, y + 60 * s], [x + 40 * s, y + 60 * s], [x - 10 * s, y + 150 * s], [x + 2 * s, y + 80 * s], [x - 26 * s, y + 80 * s]]; P.fill(b, { color: 'yellow' }); P.path([...b, b[0]], { w: 5, overshoot: false }); }
  function crown(P, x, y, s = 1) { const cr = [[x - 100 * s, y], [x + 100 * s, y], [x + 125 * s, y - 130 * s], [x + 55 * s, y - 70 * s], [x, y - 160 * s], [x - 55 * s, y - 70 * s], [x - 125 * s, y - 130 * s]]; P.fill(cr, { color: 'gold' }); P.path([...cr, cr[0]], { w: 7, overshoot: false }); for (const dx of [-55, 0, 55]) P.fill(ellPoly(x + dx * s, y - 30 * s, 13 * s, 13 * s), { color: 'pink' }); }
  // the original fruit: a round violet body with pale curling wisps and a curled stem
  function fruit(P, cx, cy, r, { sparkles = true } = {}) {
    const body = lumpPoly(cx, cy, r, r * 0.95, 0.045, 7);
    P.path(body, { w: 7, overshoot: false });
    P.curve([[cx, cy - r * 0.92], [cx + 18, cy - r * 1.15], [cx + 4, cy - r * 1.32], [cx - r * 0.16, cy - r * 1.3]], { w: 8, color: 'brown' });
    const leaf = [[cx + 6, cy - r * 1.0], [cx - r * 0.45, cy - r * 1.32], [cx - r * 0.8, cy - r * 1.12], [cx - r * 0.55, cy - r * 0.97], [cx + 6, cy - r * 1.0]];
    P.curve(leaf, { w: 5.5 });
    P.fill(body, { color: 'purple', alpha: 0.95 });
    P.fill(lumpPoly(cx - r * 0.2, cy - r * 0.2, r * 0.6, r * 0.5, 0.05, 4), { color: 'lilac', alpha: 0.45, speed: 6 });
    for (const [dx, dy, s, rot] of [[-0.3, 0.15, 0.32, 0], [0.35, -0.2, 0.26, 2], [0.25, 0.48, 0.2, 4], [-0.45, -0.45, 0.16, 1]]) { const x = cx + dx * r, y = cy + dy * r, rr = s * r; const c = []; for (let i = 0; i <= 30; i++) { const a = rot + i / 30 * 5.2, q = rr * (1 - i / 38); c.push([x + Math.cos(a) * q, y + Math.sin(a) * q]); } P.curve(c, { w: 7, color: 'cream' }); }
    P.fill(ellPoly(cx + r * 0.42, cy - r * 0.58, r * 0.18, r * 0.09), { color: 'white', alpha: 0.7 });
    P.fill(leaf.slice(0, 4), { color: 'green', alpha: 0.9 });
    P.fill(ellPoly(cx + r * 0.1, cy + r * 1.05, r * 0.85, r * 0.13), { color: 'rgba(20,25,40,0.3)', alpha: 1, speed: 6 });
    if (sparkles) { sparkle(P, cx - r * 1.15, cy - r * 0.6, 26, 'lilac'); sparkle(P, cx + r * 1.2, cy - r * 0.2, 20, 'gold'); sparkle(P, cx + r * 0.95, cy + r * 0.85, 16, 'pink'); }
  }
  const cl = (v) => Math.max(0, Math.min(1, v));
  const eio = (u) => (u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2), eout = (u) => 1 - Math.pow(1 - u, 3);
  const S = [];

  // 0 intro: the fruit floats, soul wisps drift up around it
  S.push({ draw: () => {
    const P = pen(2401);
    P.text('Soru Soru no Mi', 500, 400, { size: 96, speed: 3 });
    P.group('fruit'); fruit(P, 500, 770, 190);
    P.group('_w1'); wisp(P, 230, 940, 0.9); P.group('_w2'); wisp(P, 780, 980, 0.8, 'lilac'); P.group('_w3'); wisp(P, 820, 640, 0.7);
    P.group(null); P.stamp('SOUL-SOUL!', 500, 1170, { size: 110, color: 'purple', rot: -0.04 });
    return P;
  }, anim: (g, k) => { if (g === 'fruit') return { ox: 500, oy: 770, y: Math.sin(k * 2.4) * 14, rot: Math.sin(k * 1.8) * 0.05 }; const o = { _w1: 0, _w2: 0.33, _w3: 0.66 }[g]; if (o !== undefined) { const u = (k * 0.35 + o) % 1; return { y: -240 * u, x: Math.sin(k * 3 + o * 6) * 20, alpha: Math.sin(u * Math.PI) }; } return null; }, sfx: [{ f: 0.0, kind: 'swell' }] });

  // 1 a tiered cake castle with a crown bobbing on top
  S.push({ draw: () => {
    const P = pen(2402);
    P.line(110, 1070, 890, 1070, { w: 6, color: 'graphite' });
    P.group('cake');
    const tiers = [[260, 940, 480, 130, 'pink'], [320, 830, 360, 110, 'cream'], [380, 740, 240, 90, 'lilac']];
    for (const [x, y, w, h, c] of tiers) { const t = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]]; P.fill(t, { color: c }); P.path([...t, t[0]], { w: 6, overshoot: false }); const drip = []; for (let i = 0; i <= 12; i++) drip.push([x + w * i / 12, y + 18 + (i % 2) * 18]); P.curve(drip, { w: 5, color: 'white' }); }
    for (const x of [300, 420, 580, 700]) { P.line(x, 940, x, 890, { w: 5, color: 'brown' }); P.fill(ellPoly(x, 880, 10, 14), { color: 'orange' }); }
    P.group('crown'); crown(P, 500, 720, 0.75);
    P.group('_sp'); sparkle(P, 760, 640, 26, 'gold'); sparkle(P, 240, 700, 20, 'pink');
    P.group(null); P.stamp('PARAMECIA', 500, 440, { size: 120, color: 'navy', rot: -0.04 }); P.stamp('EMPEROR!', 500, 1170, { size: 110, color: 'purple', rot: 0.03 });
    return P;
  }, anim: (g, k) => g === 'crown' ? { ox: 500, oy: 720, rot: Math.sin(k * 2.2) * 0.07, y: -Math.abs(Math.sin(k * 2.2)) * 18 } : g === 'cake' ? { ox: 500, oy: 1070, sy: 1 + 0.015 * Math.sin(k * 4) } : g === '_sp' ? { alpha: 0.4 + 0.6 * Math.abs(Math.sin(k * 4)) } : null, sfx: [{ f: 0.15, kind: 'clink' }] });

  // 2 a trembling glass jar; a pink soul wisp is pulled up out of it
  S.push({ draw: () => {
    const P = pen(2403);
    P.line(110, 1080, 890, 1080, { w: 6, color: 'graphite' });
    P.group('jar'); const j = [[380, 760], [620, 760], [650, 820], [650, 1060], [350, 1060], [350, 820]]; P.fill(j, { color: 'sky', alpha: 0.35 }); P.path([...j, j[0]], { w: 7, overshoot: false }); P.fill([[370, 730], [630, 730], [630, 770], [370, 770]], { color: 'brown' }); P.rect(370, 730, 260, 40, { w: 5 }); P.line(390, 840, 390, 1000, { w: 6, color: 'white' });
    P.group('_shake'); for (const [x, y] of [[300, 860], [700, 860], [310, 960], [690, 960]]) P.curve([[x, y - 26], [x + (x < 500 ? -14 : 14), y], [x, y + 26]], { w: 5, color: 'graphite' });
    P.group('soul'); wisp(P, 500, 920, 1.5);
    P.group(null); P.stamp('SCARED?', 500, 440, { size: 130, color: 'navy', rot: -0.04 }); P.stamp('SOUL OUT!', 500, 1170, { size: 110, color: 'pink', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => { const u = eio(cl((k - D * 0.25) / (D * 0.45))); if (g === 'jar') return { ox: 500, oy: 1060, rot: Math.sin(k * 40) * 0.015 }; if (g === '_shake') return { alpha: 0.5 + 0.5 * Math.abs(Math.sin(k * 8)) }; if (g === 'soul') return { ox: 500, oy: 920, y: -360 * u + Math.sin(k * 3) * 8, x: Math.sin(k * 2.5) * 30 * u, s: 1 + 0.15 * u }; return null; }, sfx: [{ f: 0.25, kind: 'whoosh' }] });

  // 3 an hourglass drains while years float away; a big scale "OBEY / PAY"
  S.push({ draw: () => {
    const P = pen(2404);
    P.group('glass');
    P.fill([[330, 600], [670, 600], [670, 630], [330, 630]], { color: 'brown' }); P.rect(330, 600, 340, 30, { w: 5 });
    P.fill([[330, 1040], [670, 1040], [670, 1070], [330, 1070]], { color: 'brown' }); P.rect(330, 1040, 340, 30, { w: 5 });
    const g = [[360, 630], [640, 630], [520, 835], [640, 1040], [360, 1040], [480, 835]]; P.fill(g, { color: 'sky', alpha: 0.3 }); P.path([...g, g[0]], { w: 6, overshoot: false });
    P.group('_top'); P.fill([[400, 680], [600, 680], [510, 830], [490, 830]], { color: 'gold' });
    P.group('_bot'); P.fill([[400, 1035], [600, 1035], [540, 960], [460, 960]], { color: 'gold' });
    P.group('_stream'); P.line(500, 835, 500, 1030, { w: 6, color: 'gold' });
    P.group('_y1'); P.text('-10 yrs', 790, 760, { size: 70, color: 'red' }); P.group('_y2'); P.text('-1 yr', 210, 900, { size: 70, color: 'red' });
    P.group(null); P.stamp('OBEY...', 500, 440, { size: 130, color: 'navy', rot: -0.04 }); P.stamp('...OR PAY!', 500, 1170, { size: 120, color: 'red', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => { const u = cl(k / D); if (g === '_top') return { ox: 500, oy: 830, sy: 1 - 0.75 * u, sx: 1 - 0.5 * u }; if (g === '_bot') return { ox: 500, oy: 1035, sy: 0.2 + 0.8 * u }; if (g === '_stream') return { alpha: 0.5 + 0.5 * Math.abs(Math.sin(k * 10)) }; if (g === 'glass') return { ox: 500, oy: 835, rot: Math.sin(k * 1.5) * 0.03 }; const o = { _y1: 0, _y2: 0.5 }[g]; if (o !== undefined) { const v = (k * 0.4 + o) % 1; return { y: -160 * v, alpha: Math.sin(v * Math.PI) }; } return null; }, sfx: [{ f: 0.1, kind: 'clink' }, { f: 0.6, kind: 'swell' }] });

  // 4 a tree, a little house and a candy wake up with faces and hop
  S.push({ draw: () => {
    const P = pen(2405);
    P.line(90, 1080, 910, 1080, { w: 6, color: 'graphite' });
    P.group('tree'); P.fill([[215, 1080], [255, 1080], [250, 900], [220, 900]], { color: 'brown' }); P.rect(215, 900, 40, 180, { w: 5 }); const crownT = lumpPoly(235, 800, 130, 120, 0.12, 7); P.fill(crownT, { color: 'green' }); P.path(crownT, { w: 6, overshoot: false }); face(P, 235, 800, 1.2);
    P.group('house'); const h = [[430, 1080], [590, 1080], [590, 900], [510, 820], [430, 900]]; P.fill(h, { color: 'cream' }); P.path([...h, h[0]], { w: 6, overshoot: false }); P.fill([[410, 905], [510, 800], [610, 905]], { color: 'red' }); P.path([[410, 905], [510, 800], [610, 905]], { w: 6 }); face(P, 510, 950, 1); P.rect(490, 1010, 40, 70, { w: 5 });
    P.group('candy'); const c = ellPoly(770, 960, 85, 70); P.fill(c, { color: 'pink' }); P.path(c, { w: 6, overshoot: false }); P.fill([[685, 960], [630, 915], [630, 1005]], { color: 'yellow' }); P.path([[685, 960], [630, 915], [630, 1005], [685, 960]], { w: 5 }); P.fill([[855, 960], [910, 915], [910, 1005]], { color: 'yellow' }); P.path([[855, 960], [910, 915], [910, 1005], [855, 960]], { w: 5 }); face(P, 770, 950, 1);
    P.group('_w'); wisp(P, 380, 640, 0.6); wisp(P, 640, 660, 0.6, 'lilac');
    P.group(null); P.stamp('ALIVE!', 500, 440, { size: 130, color: 'green', rot: -0.04 }); P.stamp('HOMIES', 500, 1170, { size: 120, color: 'purple', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => { const hop = (ph) => -Math.abs(Math.sin(k * 4 + ph)) * 26 * cl((k - D * 0.15) / (D * 0.1)); if (g === 'tree') return { ox: 235, oy: 1080, rot: Math.sin(k * 3) * 0.04, y: hop(0) }; if (g === 'house') return { ox: 510, oy: 1080, y: hop(1) }; if (g === 'candy') return { ox: 770, oy: 960, y: hop(2), rot: Math.sin(k * 4) * 0.1 }; if (g === '_w') { const u = eio(cl(k / (D * 0.2))); return { y: 200 * u, alpha: 1 - u }; } return null; }, sfx: [{ f: 0.15, kind: 'boing' }, { f: 0.45, kind: 'boing' }] });

  // 5 a blazing sun, a thundercloud and a hat that flips into a sword
  S.push({ draw: () => {
    const P = pen(2406);
    P.group('sun'); sun(P, 230, 720, 95);
    P.group('cloud'); cloud(P, 690, 650, 0.95); bolt(P, 660, 720, 0.9);
    P.group('hat'); const ht = [[350, 1000], [650, 1000], [600, 920], [500, 880], [400, 920]]; P.fill(ht, { color: 'navy' }); P.path([...ht, ht[0]], { w: 6, overshoot: false }); P.fill(ellPoly(500, 905, 18, 18), { color: 'gold' });
    P.group('_sword'); P.fill([[470, 1010], [530, 1010], [530, 1030], [470, 1030]], { color: 'gold' }); P.line(500, 1010, 500, 850, { w: 14, color: 'gray' }); P.line(500, 1030, 500, 1080, { w: 12, color: 'brown' });
    P.group(null); P.stamp('SUN!', 230, 470, { size: 100, color: 'orange', rot: -0.06 }); P.stamp('STORM!', 720, 470, { size: 100, color: 'blue', rot: 0.05 }); P.stamp('HAT = SWORD', 500, 1170, { size: 100, color: 'navy', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => { if (g === 'sun') return { ox: 230, oy: 720, rot: k * 0.4, s: 1 + 0.04 * Math.sin(k * 5) }; if (g === 'cloud') return { ox: 690, oy: 650, x: Math.sin(k * 1.6) * 20, s: 1 + 0.03 * Math.sin(k * 7) }; const v = cl((k - D * 0.45) / (D * 0.12)); if (g === 'hat') return { ox: 500, oy: 950, alpha: 1 - v, rot: v * 1.5 }; if (g === '_sword') return { ox: 500, oy: 1030, alpha: v, s: 0.5 + 0.5 * eout(v), rot: Math.sin(k * 5) * 0.06 * v }; return null; }, sfx: [{ f: 0.05, kind: 'swell' }, { f: 0.45, kind: 'zip' }] });

  // 6 a calendar page flips; a soul wisp drops into a tax jar
  S.push({ draw: () => {
    const P = pen(2407);
    P.group('cal'); const c = [[170, 620], [470, 620], [470, 960], [170, 960]]; P.fill(c, { color: 'white' }); P.path([...c, c[0]], { w: 6, overshoot: false }); P.fill([[170, 620], [470, 620], [470, 700], [170, 700]], { color: 'red' }); P.text('6 months', 320, 660, { size: 54, color: 'white' }); for (let r = 0; r < 3; r++) for (let q = 0; q < 4; q++) P.rect(195 + q * 68, 725 + r * 75, 50, 55, { w: 3 }); P.line(195, 780, 245, 725, { w: 5, color: 'red' });
    P.group('jar'); const j = [[600, 820], [820, 820], [840, 860], [840, 1060], [580, 1060], [580, 860]]; P.fill(j, { color: 'lilac', alpha: 0.4 }); P.path([...j, j[0]], { w: 6, overshoot: false }); P.text('TAX', 710, 960, { size: 64, color: 'navy' });
    P.group('_w'); wisp(P, 710, 620, 0.8);
    P.group(null); P.stamp('SOUL TAX', 500, 440, { size: 130, color: 'purple', rot: -0.04 }); P.stamp('1 MONTH OF LIFE', 500, 1170, { size: 90, color: 'red', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => { if (g === 'cal') return { ox: 320, oy: 620, rot: Math.sin(k * 2) * 0.04 }; if (g === '_w') { const u = (k / (D * 0.5)) % 1; return { y: 300 * eio(u), alpha: Math.sin(u * Math.PI) }; } if (g === 'jar') return { ox: 710, oy: 1060, sy: 1 + 0.02 * Math.sin(k * 6) }; return null; }, sfx: [{ f: 0.1, kind: 'flap' }, { f: 0.5, kind: 'clink' }] });

  // 7 pink soul tendrils grab at a heavy anchor, but it won't budge; they slide off
  S.push({ draw: () => {
    const P = pen(2408);
    P.line(110, 1090, 890, 1090, { w: 6, color: 'graphite' });
    P.group('anchor'); P.circle(500, 640, 36, { w: 10, color: 'navy' }); P.line(500, 676, 500, 1040, { w: 22, color: 'navy' }); P.line(400, 760, 600, 760, { w: 16, color: 'navy' }); P.curve([[310, 930], [360, 1040], [500, 1060], [640, 1040], [690, 930]], { w: 22, color: 'navy' }); P.fill([[290, 940], [330, 900], [345, 960]], { color: 'navy' }); P.fill([[710, 940], [670, 900], [655, 960]], { color: 'navy' });
    P.group('_t1'); P.curve([[120, 700], [220, 760], [300, 720], [380, 780]], { w: 14, color: 'pink' }); P.group('_t2'); P.curve([[880, 820], [780, 860], [700, 830], [620, 880]], { w: 14, color: 'pink' });
    P.group('_sp'); sparkle(P, 640, 600, 26, 'gold'); sparkle(P, 360, 620, 20, 'sky');
    P.group(null); P.stamp('NO FEAR', 500, 440, { size: 130, color: 'blue', rot: -0.04 }); P.stamp('IMMUNE!', 500, 1170, { size: 120, color: 'green', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => { if (g === 'anchor') return { ox: 500, oy: 1060, rot: Math.sin(k * 20) * 0.006 }; const u = eio(cl(k / (D * 0.35))), v = eio(cl((k - D * 0.5) / (D * 0.35))); if (g === '_t1') return { x: 60 * u - 320 * v, y: 200 * v, alpha: 1 - v }; if (g === '_t2') return { x: -60 * u + 320 * v, y: 200 * v, alpha: 1 - v }; if (g === '_sp') return { alpha: 0.3 + 0.7 * Math.abs(Math.sin(k * 4)) }; return null; }, sfx: [{ f: 0.1, kind: 'whoosh' }, { f: 0.5, kind: 'boing' }] });

  // 8 a little thundercloud flies away from a crown toward a staff with an orange
  S.push({ draw: () => {
    const P = pen(2409);
    P.group('crown'); crown(P, 210, 920, 0.6);
    P.group('staff'); P.line(800, 1080, 800, 720, { w: 14, color: 'sky' }); P.line(800, 720, 800, 690, { w: 18, color: 'blue' }); const o = lumpPoly(800, 640, 46, 44, 0.04, 5); P.fill(o, { color: 'orange' }); P.path(o, { w: 5, overshoot: false }); P.fill([[800, 596], [830, 570], [840, 596]], { color: 'green' });
    P.group('cloud'); cloud(P, 240, 680, 0.55); bolt(P, 225, 720, 0.5);
    P.group('_m'); cloud(P, 650, 840, 0.25, 'gray');
    P.group(null); P.stamp('BETRAYED!', 500, 440, { size: 130, color: 'red', rot: -0.04 }); P.stamp('NEW BOSS', 500, 1170, { size: 110, color: 'orange', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => { const u = eio(cl((k - D * 0.1) / (D * 0.5))); if (g === 'cloud') return { ox: 240, oy: 680, x: 400 * u, y: 120 * u * (1 - u) * -2 + 40 * u, rot: Math.sin(k * 5) * 0.05 }; if (g === '_m') { const v = cl((k - D * 0.6) / (D * 0.15)); return { ox: 650, oy: 840, s: 1 - 0.8 * v, x: -10 * v, y: -120 * v, alpha: 1 - v }; } if (g === 'crown') return { ox: 210, oy: 920, rot: Math.sin(k * 14) * 0.05 * cl((k - D * 0.3) / (D * 0.1)) }; if (g === 'staff') return { ox: 800, oy: 1080, rot: Math.sin(k * 2) * 0.03 }; return null; }, sfx: [{ f: 0.1, kind: 'whoosh' }, { f: 0.65, kind: 'chomp' }] });

  // 9 a megaphone booms sound waves; then a big mute sign cuts them off
  S.push({ draw: () => {
    const P = pen(2410);
    P.group('mega'); const m = [[200, 780], [330, 780], [560, 640], [560, 980], [330, 860], [200, 860]]; P.fill(m, { color: 'red' }); P.path([...m, m[0]], { w: 7, overshoot: false }); P.fill([[230, 860], [280, 860], [290, 960], [240, 960]], { color: 'graphite' });
    P.group('_waves'); for (const r of [70, 130, 190]) P.curve([[600 + r * 0.5, 810 - r], [620 + r, 810], [600 + r * 0.5, 810 + r]], { w: 8, color: 'orange' });
    P.group('_mute'); P.circle(740, 810, 150, { w: 16, color: 'red' }); P.line(640, 710, 845, 915, { w: 16, color: 'red' });
    P.group(null); P.stamp('SOUL POCUS?', 500, 440, { size: 110, color: 'purple', rot: -0.04 }); P.stamp('MUTED!', 500, 1170, { size: 130, color: 'red', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => { const v = cl((k - D * 0.45) / (D * 0.1)); if (g === 'mega') return { ox: 380, oy: 810, s: 1 + 0.04 * Math.sin(k * 14) * (1 - v) }; if (g === '_waves') return { ox: 560, oy: 810, s: 0.9 + 0.15 * ((k * 2) % 1), alpha: (1 - v) * (0.5 + 0.5 * Math.abs(Math.sin(k * 6))) }; if (g === '_mute') return { ox: 740, oy: 810, alpha: v, s: 1.4 - 0.4 * eout(v) }; return null; }, sfx: [{ f: 0.05, kind: 'beat' }, { f: 0.45, kind: 'thud' }] });

  // 10 a fake sun on a pole rises over giant mountains; a giant horned helmet looks up
  S.push({ draw: () => {
    const P = pen(2411);
    const mt = [[80, 1080], [250, 760], [380, 900], [520, 700], [700, 920], [820, 790], [930, 1080]]; P.fill(mt, { color: 'gray', alpha: 0.6 }); P.path(mt, { w: 6 }); P.fill([[250, 760], [215, 830], [290, 830]], { color: 'white' }); P.fill([[520, 700], [480, 770], [560, 770]], { color: 'white' });
    P.group('helm'); const h = [[200, 1080], [210, 990], [280, 950], [350, 990], [360, 1080]]; P.fill(h, { color: 'gray' }); P.path([...h, h[0]], { w: 6, overshoot: false }); P.curve([[210, 1000], [150, 960], [150, 890]], { w: 14, color: 'cream' }); P.curve([[350, 1000], [410, 960], [410, 890]], { w: 14, color: 'cream' });
    P.group('sun'); P.line(680, 1080, 680, 760, { w: 10, color: 'brown' }); sun(P, 680, 660, 70);
    P.group('_q'); P.stamp('?!', 300, 860, { size: 90, color: 'red', rot: -0.1 });
    P.group(null); P.stamp('FAKE SUN', 500, 440, { size: 130, color: 'orange', rot: -0.04 }); P.stamp('FOOLED!', 500, 1170, { size: 120, color: 'navy', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => { const u = eout(cl(k / (D * 0.45))); if (g === 'sun') return { ox: 680, oy: 1080, y: 160 * (1 - u), rot: Math.sin(k * 2) * 0.02 }; if (g === 'helm') return { ox: 280, oy: 1080, rot: Math.sin(k * 2.5) * 0.04 }; if (g === '_q') return { ox: 300, oy: 860, alpha: cl((k - D * 0.5) / (D * 0.08)), s: 1 + 0.08 * Math.sin(k * 8) }; return null; }, sfx: [{ f: 0.05, kind: 'swell' }, { f: 0.5, kind: 'boing' }] });

  // 11 outro
  S.push({ draw: () => {
    const P = pen(2412);
    P.group('fruit'); fruit(P, 360, 720, 170);
    P.group('q'); P.stamp('?', 770, 650, { size: 380, color: 'purple', rot: 0.12 });
    P.group(null);
    P.stamp('WHICH FRUIT NEXT?', 480, 1030, { size: 80, color: 'navy', rot: -0.03 });
    P.stamp('COMMENT!', 480, 1160, { size: 76, color: 'red', rot: 0.04 });
    return P;
  }, anim: (g, k) => g === 'fruit' ? { ox: 360, oy: 720, y: Math.sin(k * 3) * 14, rot: Math.sin(k * 2) * 0.06 } : g === 'q' ? { ox: 770, oy: 760, rot: Math.sin(k * 5) * 0.12 } : null, sfx: [] });

  globalThis.FRUIT_SCENES = S;
})();
