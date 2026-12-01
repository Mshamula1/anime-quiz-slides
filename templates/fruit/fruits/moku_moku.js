// Devil Fruit Files #15: Moku Moku no Mi. One sketch per narration line (same order as moku_moku.json).
// Original drawings: an original grey cloud-puffed fruit (colour nod only, no official pattern or shape), smoke clouds, a generic motorbike, a generic platform, flames, a generic jitte, two hearts, a lock. No characters, no official designs.
(function () {
  const { pen, ellPoly } = globalThis.Sketch;
  const lumpPoly = (cx, cy, rx, ry, lump = 0.05, lumps = 6, rot = 0.3) => { const p = []; for (let i = 0; i <= 72; i++) { const a = rot + i / 72 * Math.PI * 2, r = 1 + lump * Math.sin(a * lumps); p.push([cx + Math.cos(a) * rx * r, cy + Math.sin(a) * ry * r]); } return p; };
  const starPoly = (cx, cy, r, n = 5, k = 0.45, rot = -Math.PI / 2) => { const p = []; for (let i = 0; i <= n * 2; i++) { const a = rot + i * Math.PI / n, rr = i % 2 ? r * k : r; p.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]); } return p; };
  function sparkle(P, x, y, r, color = 'sky') { const s = starPoly(x, y, r, 4, 0.3, 0); P.fill(s, { color, alpha: 0.95, speed: 6 }); P.path(s, { w: 3.5, overshoot: false, speed: 3 }); }
  const SMOKE = '#eef0f4', GREY = '#a9adb8';
  function puff(P, cx, cy, rx, ry, color = SMOKE) { const c = lumpPoly(cx, cy, rx, ry, 0.14, 7); P.fill(c, { color }); P.path(c, { w: 5, overshoot: false }); P.curve([[cx - rx * 0.4, cy], [cx - rx * 0.1, cy - ry * 0.3], [cx + rx * 0.2, cy - ry * 0.05]], { w: 3.5, color: 'gray' }); }
  function heart(P, cx, cy, s, color = 'red') { const h = []; for (let i = 0; i <= 40; i++) { const t = i / 40 * Math.PI * 2; h.push([cx + s * 16 * Math.pow(Math.sin(t), 3), cy - s * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t))]); } P.fill(h, { color }); P.path(h, { w: 6, overshoot: false }); P.fill(ellPoly(cx - s * 7, cy - s * 6, s * 3.5, s * 2.2), { color: 'white', alpha: 0.7 }); }
  function jitte(P, x, y, len) {
    P.fill([[x - 12, y + len * 0.55], [x + 12, y + len * 0.55], [x + 12, y + len], [x - 12, y + len]], { color: 'brown' }); P.path([[x - 12, y + len * 0.55], [x + 12, y + len * 0.55], [x + 12, y + len], [x - 12, y + len], [x - 12, y + len * 0.55]], { w: 5, overshoot: false });
    for (let i = 0; i < 5; i++) P.line(x - 12, y + len * 0.6 + i * 18, x + 12, y + len * 0.6 + i * 18 + 10, { w: 3 });
    const rod = [[x - 10, y], [x + 10, y], [x + 10, y + len * 0.55], [x - 10, y + len * 0.55]]; P.fill(rod, { color: 'gray' }); P.path([...rod, rod[0]], { w: 5, overshoot: false });
    const tip = [[x - 14, y + 10], [x, y - 40], [x + 14, y + 10]]; P.fill(tip, { color: 'sky' }); P.path([...tip, tip[0]], { w: 5, overshoot: false });
    P.path([[x + 10, y + len * 0.45], [x + 50, y + len * 0.42], [x + 50, y + len * 0.25]], { w: 7, overshoot: false });
  }
  // the original fruit: grey with puffy cloud swirls, green stem
  function fruit(P, cx, cy, r, { sparkles = true } = {}) {
    const body = lumpPoly(cx, cy, r, r * 0.95, 0.07, 7);
    P.path(body, { w: 7, overshoot: false });
    P.curve([[cx + 4, cy - r * 0.9], [cx + 14, cy - r * 1.15], [cx - r * 0.05, cy - r * 1.3], [cx - r * 0.22, cy - r * 1.24]], { w: 8, color: 'green' });
    const leaf = [[cx + 8, cy - r * 1.0], [cx + r * 0.42, cy - r * 1.34], [cx + r * 0.85, cy - r * 1.18], [cx + r * 0.6, cy - r * 0.98], [cx + 8, cy - r * 1.0]];
    P.curve(leaf, { w: 5.5 });
    P.fill(body, { color: GREY, alpha: 0.98 });
    for (const [sx, sy, rr] of [[-0.35, -0.25, 0.3], [0.3, 0.1, 0.32], [-0.2, 0.45, 0.26]]) { const c = lumpPoly(cx + sx * r, cy + sy * r, rr * r, rr * r * 0.6, 0.16, 6); P.fill(c, { color: SMOKE, alpha: 0.9 }); P.path(c, { w: 4, color: 'gray', overshoot: false }); }
    P.fill(ellPoly(cx - r * 0.42, cy - r * 0.6, r * 0.2, r * 0.1), { color: 'white', alpha: 0.75 });
    P.fill(leaf.slice(0, 4), { color: 'green', alpha: 0.9 });
    P.fill(ellPoly(cx + r * 0.1, cy + r * 1.04, r * 0.85, r * 0.13), { color: 'rgba(20,25,40,0.25)', alpha: 1, speed: 6 });
    if (sparkles) { sparkle(P, cx - r * 1.15, cy - r * 0.6, 26); sparkle(P, cx + r * 1.2, cy - r * 0.2, 20, 'gold'); sparkle(P, cx + r * 0.95, cy + r * 0.85, 16); }
  }

  const cl = (v) => Math.max(0, Math.min(1, v));
  const eio = (u) => (u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2), eout = (u) => 1 - Math.pow(1 - u, 3);
  const pop = (k, t0, d = 0.35) => eout(cl((k - t0) / d));
  const S = [];

  // 0 intro
  S.push({ draw: () => {
    const P = pen(401);
    P.text('Moku Moku no Mi', 500, 400, { size: 100, speed: 3 });
    P.group('_wisp'); for (const [x, y] of [[230, 640], [780, 600], [820, 980]]) puff(P, x, y, 70, 40);
    P.group('fruit'); fruit(P, 500, 800, 195);
    P.group(null); P.stamp('POOF! SMOKE!', 500, 1160, { size: 86, color: 'navy', rot: -0.04 });
    return P;
  }, anim: (g, k) => g === 'fruit' ? { ox: 500, oy: 800, y: Math.sin(k * 3) * 16, rot: Math.sin(k * 2.2) * 0.05 } : g === '_wisp' ? { y: -((k * 40) % 90), alpha: 1 - ((k * 40) % 90) / 120 } : null, sfx: [{ f: 0.0, kind: 'swell' }] });

  // 1 White Hunter: a ring of smoke circling an anchor
  S.push({ draw: () => {
    const P = pen(402);
    P.group('anchor'); const a = [[500, 620], [500, 960]]; P.path(a, { w: 12, color: 'navy', overshoot: false }); P.ellipse(500, 600, 30, 30, { w: 10, color: 'navy' }); P.line(420, 700, 580, 700, { w: 12, color: 'navy' }); P.curve([[360, 880], [420, 990], [500, 1000], [580, 990], [640, 880]], { w: 12, color: 'navy' });
    P.group('_smoke'); for (let i = 0; i < 7; i++) { const t = i / 7 * Math.PI * 2; puff(P, 500 + Math.cos(t) * 300, 810 + Math.sin(t) * 260, 80, 46); }
    P.group(null); P.stamp('WHITE HUNTER', 500, 440, { size: 110, color: 'navy', rot: -0.04 }); P.stamp('MARINE', 500, 1170, { size: 90, color: 'sky', rot: 0.03 });
    return P;
  }, anim: (g, k) => g === '_smoke' ? { ox: 500, oy: 810, rot: k * 0.6, s: 1 + 0.05 * Math.sin(k * 3) } : g === 'anchor' ? { ox: 500, oy: 800, rot: Math.sin(k * 2) * 0.05 } : null, sfx: [{ f: 0.15, kind: 'whoosh' }] });

  // 2 thick smoke grabs a treasure chest and holds it tight
  S.push({ draw: () => {
    const P = pen(403);
    P.group('chest'); const c = [[600, 860], [820, 860], [820, 1020], [600, 1020]]; P.fill(c, { color: 'brown' }); P.path([...c, c[0]], { w: 6, overshoot: false }); P.fill([[600, 860], [820, 860], [800, 790], [620, 790]], { color: '#c08850' }); P.path([[600, 860], [620, 790], [800, 790], [820, 860]], { w: 6, overshoot: false }); P.fill([[695, 880], [725, 880], [725, 920], [695, 920]], { color: 'gold' });
    P.group('arm'); const pts = []; for (let i = 0; i <= 16; i++) { const t = i / 16; pts.push([120 + t * 470, 700 + Math.sin(t * 5) * 70 + t * 140]); }
    for (let i = 0; i < pts.length; i += 2) puff(P, pts[i][0], pts[i][1], 52, 40);
    P.group('_wrap'); P.ellipse(710, 910, 150, 70, { w: 26, color: SMOKE }); P.ellipse(710, 910, 150, 70, { w: 4, color: 'gray' });
    P.group(null); P.stamp('GRAB!', 360, 450, { size: 140, color: 'navy', rot: -0.05 }); P.stamp('NO ESCAPE', 600, 1170, { size: 86, color: 'red', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => { const t = D * 0.4; if (g === 'arm') return { ox: 120, oy: 700, sx: 0.4 + 0.6 * eio(cl(k / t)) }; if (g === '_wrap') return { alpha: k > t ? 1 : 0, ox: 710, oy: 910, s: 1.3 - 0.3 * pop(k, t, 0.4) }; if (g === 'chest') return { ox: 710, oy: 910, y: k > t ? -60 * eio(cl((k - t) / (D * 0.5))) : 0, rot: k > t ? Math.sin(k * 18) * 0.03 : 0 }; return null; }, sfx: [{ f: 0.05, kind: 'whoosh' }, { f: 0.4, kind: 'zip' }] });

  // 3 rocketing through the sky on a smoke trail
  S.push({ draw: () => {
    const P = pen(404);
    for (const [x, y] of [[180, 1040], [800, 1000]]) { const c = lumpPoly(x, y, 120, 40, 0.12, 7); P.fill(c, { color: 'sky', alpha: 0.4 }); }
    P.group('rocket'); const r = [[440, 760], [560, 760], [560, 600], [500, 500], [440, 600]]; P.fill(r, { color: 'white' }); P.path([...r, r[0]], { w: 6, overshoot: false }); P.fill(ellPoly(500, 640, 26, 26), { color: 'sky' }); P.circle(500, 640, 26, { w: 5 });
    P.fill([[440, 700], [390, 790], [440, 760]], { color: 'red' }); P.fill([[560, 700], [610, 790], [560, 760]], { color: 'red' });
    for (let i = 0; i < 5; i++) puff(P, 500 + (i % 2 ? 30 : -30), 820 + i * 70, 60 + i * 12, 38 + i * 6);
    P.group(null); P.stamp('WHOOSH!', 500, 440, { size: 130, color: 'navy', rot: -0.04 });
    return P;
  }, anim: (g, k, D) => g === 'rocket' ? { y: -160 * eio(cl(k / D)) + Math.sin(k * 20) * 3, ox: 500, oy: 800, rot: Math.sin(k * 2) * 0.04 } : null, sfx: [{ f: 0.1, kind: 'whoosh' }, { f: 0.5, kind: 'whoosh' }] });

  // 4 a generic motorbike puffing smoke
  S.push({ draw: () => {
    const P = pen(405);
    P.line(60, 1060, 940, 1060, { w: 6 });
    P.group('bike');
    for (const x of [340, 700]) { P.fill(ellPoly(x, 980, 80, 80), { color: 'graphite' }); P.circle(x, 980, 80, { w: 7 }); P.fill(ellPoly(x, 980, 30, 30), { color: 'gray' }); }
    const b = [[320, 900], [480, 820], [640, 820], [740, 900], [600, 950], [420, 950]]; P.fill(b, { color: 'sky' }); P.path([...b, b[0]], { w: 6, overshoot: false });
    P.line(640, 820, 700, 740, { w: 8 }); P.line(680, 740, 740, 740, { w: 8 }); P.fill([[480, 800], [600, 800], [590, 820], [490, 820]], { color: 'graphite' });
    P.group('_puff'); puff(P, 230, 900, 60, 40); puff(P, 150, 860, 46, 30);
    P.group(null); P.stamp('BILLOWER BIKE', 500, 450, { size: 96, color: 'navy', rot: -0.04 }); P.stamp('VROOM!', 700, 1160, { size: 90, color: 'red', rot: 0.04 });
    return P;
  }, anim: (g, k) => g === 'bike' ? { y: Math.abs(Math.sin(k * 14)) * -6, x: Math.sin(k * 1.5) * 20 } : g === '_puff' ? { x: -((k * 120) % 160), alpha: 1 - ((k * 120) % 160) / 180, ox: 200, oy: 880, s: 1 + ((k * 120) % 160) / 300 } : null, sfx: [{ f: 0.1, kind: 'zip' }] });

  // 5 smoke wraps around an execution platform
  S.push({ draw: () => {
    const P = pen(406);
    const base = [[300, 860], [700, 860], [700, 1080], [300, 1080]]; P.fill(base, { color: 'brown', alpha: 0.85 }); P.path([...base, base[0]], { w: 6, overshoot: false });
    for (let i = 0; i < 4; i++) P.line(310, 900 + i * 50, 690, 900 + i * 50, { w: 3, color: 'graphite' });
    P.line(360, 860, 360, 600, { w: 10, color: 'brown' }); P.line(640, 860, 640, 600, { w: 10, color: 'brown' }); P.line(330, 600, 670, 600, { w: 12, color: 'brown' });
    P.group('_smoke'); for (let i = 0; i < 6; i++) puff(P, 220 + i * 115, 760 + Math.sin(i * 1.7) * 40, 80, 46);
    P.group(null); P.stamp('LOGUETOWN', 500, 440, { size: 120, color: 'navy', rot: -0.04 }); P.stamp('CAUGHT!', 500, 1170, { size: 90, color: 'red', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => g === '_smoke' ? { ox: 500, oy: 760, sx: 0.3 + 0.7 * eio(cl(k / (D * 0.5))), x: Math.sin(k * 2) * 12 } : null, sfx: [{ f: 0.1, kind: 'whoosh' }] });

  // 6 a sudden storm gust blows the smoke away; a question mark in the clouds
  S.push({ draw: () => {
    const P = pen(407);
    P.group('cloud'); const c = lumpPoly(500, 640, 340, 120, 0.14, 8); P.fill(c, { color: 'graphite', alpha: 0.75 }); P.path(c, { w: 6, overshoot: false });
    const bolt = [[520, 720], [460, 860], [520, 860], [470, 1000], [600, 820], [540, 820], [590, 720]]; P.fill(bolt, { color: 'yellow' }); P.path([...bolt, bolt[0]], { w: 5, overshoot: false });
    P.group('_gust'); for (let i = 0; i < 4; i++) P.curve([[120, 900 + i * 50], [400, 880 + i * 50], [600, 920 + i * 50], [720, 890 + i * 50]], { w: 6, color: 'sky' });
    P.group('_smoke'); puff(P, 780, 950, 70, 40); puff(P, 860, 1030, 60, 34);
    P.group(null); P.stamp('?!', 820, 470, { size: 150, color: 'red', rot: 0.08 }); P.stamp('DRAGON', 360, 450, { size: 110, color: 'navy', rot: -0.04 }); P.stamp('ESCAPE!', 500, 1170, { size: 86, color: 'green', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => { if (g === '_gust') return { x: ((k * 300) % 400) - 100, alpha: 1 }; if (g === '_smoke') { const u = eio(cl(k / D)); return { x: 300 * u, alpha: 1 - u }; } if (g === 'cloud') return { ox: 500, oy: 640, x: Math.sin(k * 2) * 10, s: 1 + 0.02 * Math.sin(k * 6) }; return null; }, sfx: [{ f: 0.15, kind: 'whoosh' }, { f: 0.5, kind: 'thud' }] });

  // 7 smoke meets fire: a smoke cloud and a flame push against each other
  S.push({ draw: () => {
    const P = pen(408);
    P.group('smoke'); for (const [x, y, r] of [[260, 820, 140], [200, 700, 80], [220, 960, 90]]) puff(P, x, y, r, r * 0.8);
    P.group('fire'); const f = [[740, 1000], [620, 880], [660, 760], [700, 820], [740, 640], [800, 790], [850, 720], [870, 880]]; P.fill(f, { color: 'orange' }); P.fill([[740, 990], [680, 890], [740, 780], [800, 890]], { color: 'yellow' }); P.path([...f, f[0]], { w: 6, color: 'red', overshoot: false });
    P.group('_clash'); const s = starPoly(500, 830, 90, 8, 0.5); P.fill(s, { color: 'white' }); P.path(s, { w: 5, overshoot: false });
    P.group(null); P.stamp('SMOKE vs FIRE', 500, 450, { size: 96, color: 'navy', rot: -0.04 }); P.stamp('DRAW!', 500, 1160, { size: 110, color: 'red', rot: 0.03 });
    return P;
  }, anim: (g, k) => { const p = Math.sin(k * 3); if (g === 'smoke') return { x: 60 + 30 * p, ox: 240, oy: 820, s: 1 + 0.04 * Math.sin(k * 7) }; if (g === 'fire') return { x: -60 + 30 * p, ox: 740, oy: 1000, sy: 1 + 0.08 * Math.sin(k * 13) }; if (g === '_clash') return { ox: 500, oy: 830, x: 30 * p, s: 0.8 + 0.3 * Math.abs(Math.sin(k * 6)), rot: k }; return null; }, sfx: [{ f: 0.2, kind: 'thud' }, { f: 0.6, kind: 'thud' }] });

  // 8 a generic jitte with a glowing blue tip; a fruit fades next to it
  S.push({ draw: () => {
    const P = pen(409);
    P.group('jit'); jitte(P, 500, 600, 520);
    P.group('_glow'); for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; P.line(500 + Math.cos(a) * 50, 580 + Math.sin(a) * 50, 500 + Math.cos(a) * 90, 580 + Math.sin(a) * 90, { w: 5, color: 'sky' }); }
    P.group('fruit'); fruit(P, 780, 960, 80, { sparkles: false });
    P.group(null); P.stamp('SEASTONE', 500, 440, { size: 110, color: 'navy', rot: -0.04 }); P.stamp('WEAK...', 780, 1150, { size: 70, color: 'gray', rot: 0.05 });
    return P;
  }, anim: (g, k, D) => { if (g === 'jit') return { ox: 500, oy: 860, rot: Math.sin(k * 2) * 0.08 }; if (g === '_glow') return { ox: 500, oy: 580, s: 1 + 0.15 * Math.sin(k * 6), rot: Math.sin(k * 2) * 0.08 }; if (g === 'fruit') { const u = eio(cl(k / D)); return { ox: 780, oy: 1040, sy: 1 - 0.25 * u, alpha: 1 - 0.5 * u }; } return null; }, sfx: [{ f: 0.2, kind: 'clink' }] });

  // 9 two hearts swap places
  S.push({ draw: () => {
    const P = pen(410);
    P.group('h1'); heart(P, 280, 800, 7, 'red');
    P.group('h2'); heart(P, 720, 800, 7, 'pink');
    P.group(null);
    P.curve([[300, 620], [500, 540], [700, 620]], { w: 7, color: 'navy' }); P.path([[680, 590], [705, 625], [665, 640]], { w: 7, color: 'navy', overshoot: false });
    P.curve([[700, 990], [500, 1070], [300, 990]], { w: 7, color: 'navy' }); P.path([[320, 1020], [295, 985], [335, 970]], { w: 7, color: 'navy', overshoot: false });
    P.stamp('PUNK HAZARD', 500, 440, { size: 100, color: 'navy', rot: -0.04 }); P.stamp('SWAPPED!', 500, 1180, { size: 96, color: 'red', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => { const u = eio(cl((k - D * 0.25) / (D * 0.5))); const b = 1 + 0.08 * Math.abs(Math.sin(k * 5)); if (g === 'h1') return { x: 440 * u, y: -Math.sin(u * Math.PI) * 120, ox: 280, oy: 800, s: b }; if (g === 'h2') return { x: -440 * u, y: Math.sin(u * Math.PI) * 120, ox: 720, oy: 800, s: b }; return null; }, sfx: [{ f: 0.25, kind: 'whoosh' }, { f: 0.75, kind: 'beat' }] });

  // 10 weakness: a smoke puff locked in a shackle; a fist with a dark Haki coat
  S.push({ draw: () => {
    const P = pen(411);
    P.group('puff'); puff(P, 330, 840, 170, 120);
    P.group('lock'); P.curve([[270, 720], [270, 600], [390, 600], [390, 720]], { w: 14, color: 'gray' }); const l = [[230, 720], [430, 720], [430, 860], [230, 860]]; P.fill(l, { color: 'sky' }); P.path([...l, l[0]], { w: 6, overshoot: false }); P.circle(330, 780, 16, { w: 6 });
    P.group('fist'); const f = lumpPoly(720, 840, 120, 100, 0.08, 4); P.fill(f, { color: 'graphite' }); P.path(f, { w: 7, overshoot: false }); for (let i = 0; i < 3; i++) P.curve([[650 + i * 50, 770], [670 + i * 50, 800], [660 + i * 50, 840]], { w: 5, color: 'white' });
    P.group(null); P.stamp('HAKI', 720, 1060, { size: 110, color: 'navy', rot: 0.04 }); P.stamp('SEASTONE', 330, 1060, { size: 80, color: 'sky', rot: -0.04 }); P.stamp('WEAKNESS', 500, 440, { size: 120, color: 'red', rot: -0.04 });
    return P;
  }, anim: (g, k) => g === 'puff' ? { ox: 330, oy: 840, sx: 1 + 0.05 * Math.sin(k * 6), x: Math.sin(k * 9) * 4 } : g === 'fist' ? { ox: 720, oy: 840, x: -30 * Math.abs(Math.sin(k * 2.5)), s: 1 + 0.03 * Math.sin(k * 5) } : null, sfx: [{ f: 0.3, kind: 'clink' }, { f: 0.6, kind: 'thud' }] });

  // 11 outro
  S.push({ draw: () => {
    const P = pen(412);
    P.group('fruit'); fruit(P, 360, 720, 170);
    P.group('q'); P.stamp('?', 770, 650, { size: 380, color: 'navy', rot: 0.12 });
    P.group(null);
    P.stamp('WHICH FRUIT NEXT?', 480, 1030, { size: 80, color: 'navy', rot: -0.03 });
    P.stamp('COMMENT!', 480, 1160, { size: 76, color: 'red', rot: 0.04 });
    return P;
  }, anim: (g, k) => g === 'fruit' ? { ox: 360, oy: 720, y: Math.sin(k * 3) * 14, rot: Math.sin(k * 2) * 0.06 } : g === 'q' ? { ox: 770, oy: 760, rot: Math.sin(k * 5) * 0.12 } : null, sfx: [] });

  globalThis.FRUIT_SCENES = S;
})();
