// Devil Fruit Files #11: Goro Goro no Mi. One sketch per narration line (same order as goro_goro.json).
// Original drawings: an original yellow fruit with zig-zag marks (colour nod only, no official pattern or shape), generic clouds, bolts, a bell, an ark, the moon, no characters.
(function () {
  const { pen, ellPoly } = globalThis.Sketch;
  const lumpPoly = (cx, cy, rx, ry, lump = 0.05, lumps = 6, rot = 0.3) => { const p = []; for (let i = 0; i <= 72; i++) { const a = rot + i / 72 * Math.PI * 2, r = 1 + lump * Math.sin(a * lumps); p.push([cx + Math.cos(a) * rx * r, cy + Math.sin(a) * ry * r]); } return p; };
  const starPoly = (cx, cy, r, n = 5, k = 0.45, rot = -Math.PI / 2) => { const p = []; for (let i = 0; i <= n * 2; i++) { const a = rot + i * Math.PI / n, rr = i % 2 ? r * k : r; p.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]); } return p; };
  function sparkle(P, x, y, r, color = 'yellow') { const s = starPoly(x, y, r, 4, 0.3, 0); P.fill(s, { color, alpha: 0.95, speed: 6 }); P.path(s, { w: 3.5, overshoot: false, speed: 3 }); }
  const DEEP = '#b07a00';
  // a lightning bolt polygon from (x,y) pointing down, height h
  function bolt(P, x, y, h, color = 'yellow', w = 1) { const s = h / 300; const b = [[x - 20 * s * w, y], [x + 50 * s * w, y], [x + 10 * s * w, y + 120 * s], [x + 60 * s * w, y + 120 * s], [x - 30 * s * w, y + 300 * s], [x - 5 * s * w, y + 160 * s], [x - 50 * s * w, y + 160 * s]]; P.fill(b, { color }); P.path([...b, b[0]], { w: 5, overshoot: false }); }
  function zig(P, pts, color = 'yellow', w = 10) { P.path(pts, { w: w + 6, color: 'orange', overshoot: false }); P.path(pts, { w, color, overshoot: false }); }
  function cloud(P, cx, cy, rx, ry, color = '#8f98b0') { const c = lumpPoly(cx, cy, rx, ry, 0.13, 7); P.fill(c, { color }); P.path(c, { w: 6, overshoot: false }); }
  // the original fruit: round, bright yellow, with zig-zag marks and a curly stem
  function fruit(P, cx, cy, r, { sparkles = true } = {}) {
    const body = lumpPoly(cx, cy, r, r * 0.96, 0.04, 9);
    P.path(body, { w: 7, overshoot: false });
    P.curve([[cx + 4, cy - r * 0.9], [cx + 12, cy - r * 1.15], [cx - r * 0.05, cy - r * 1.3], [cx - r * 0.22, cy - r * 1.24]], { w: 8, color: 'brown' });
    const leaf = [[cx + 8, cy - r * 1.0], [cx + r * 0.42, cy - r * 1.34], [cx + r * 0.85, cy - r * 1.18], [cx + r * 0.6, cy - r * 0.98], [cx + 8, cy - r * 1.0]];
    P.curve(leaf, { w: 5.5 });
    P.fill(body, { color: 'yellow', alpha: 0.97 });
    for (const [sx, sy] of [[-0.55, -0.25], [-0.2, 0.15], [0.15, -0.35], [0.0, 0.5], [0.45, 0.2]]) { const x = cx + sx * r, y = cy + sy * r, u = r * 0.1; P.path([[x - 2 * u, y], [x - u, y - u], [x, y], [x + u, y - u], [x + 2 * u, y]], { w: 5, color: DEEP, overshoot: false }); }
    P.fill(ellPoly(cx - r * 0.38, cy - r * 0.52, r * 0.24, r * 0.13), { color: 'white', alpha: 0.65 });
    P.fill(leaf.slice(0, 4), { color: 'green', alpha: 0.9 });
    P.fill(ellPoly(cx + r * 0.1, cy + r * 1.04, r * 0.85, r * 0.13), { color: 'rgba(70,50,0,0.25)', alpha: 1, speed: 6 });
    if (sparkles) { sparkle(P, cx - r * 1.15, cy - r * 0.6, 26); sparkle(P, cx + r * 1.2, cy - r * 0.2, 20, 'sky'); sparkle(P, cx + r * 0.95, cy + r * 0.85, 16); }
  }

  const cl = (v) => Math.max(0, Math.min(1, v));
  const eio = (u) => (u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2), eout = (u) => 1 - Math.pow(1 - u, 3);
  const pop = (k, t0, d = 0.35) => eout(cl((k - t0) / d));
  const flick = (k, rate = 7) => (Math.sin(k * rate) + Math.sin(k * rate * 2.3)) > 0.2 ? 1 : 0;
  const S = [];

  // 0 intro: the fruit + its name, small sparks flickering
  S.push({ draw: () => {
    const P = pen(161);
    P.text('Goro Goro no Mi', 500, 390, { size: 104, speed: 3 });
    P.group('_sparks'); zig(P, [[180, 640], [220, 690], [190, 720], [240, 780]], 'yellow', 7); zig(P, [[820, 620], [780, 680], [820, 700], [770, 770]], 'yellow', 7); zig(P, [[200, 960], [250, 940], [240, 990], [300, 980]], 'sky', 6); zig(P, [[800, 960], [750, 990], [790, 1010], [730, 1040]], 'sky', 6);
    P.group('fruit'); fruit(P, 500, 800, 200);
    P.group(null); P.stamp('RUMBLE-RUMBLE!', 500, 1160, { size: 82, color: 'navy', rot: -0.04 });
    return P;
  }, anim: (g, k) => g === '_sparks' ? { alpha: flick(k, 9) } : g === 'fruit' ? { ox: 500, oy: 800, y: Math.sin(k * 3) * 16, rot: Math.sin(k * 2.2) * 0.05 } : null, sfx: [{ f: 0.0, kind: 'swell' }] });

  // 1 "goro goro" = thunder rumbling: a storm cloud with sound waves and a bolt
  S.push({ draw: () => {
    const P = pen(162);
    P.group('cloud'); cloud(P, 500, 680, 280, 120);
    P.group('_bolt'); bolt(P, 500, 760, 340);
    P.group(null); P.stamp('GORO GORO...', 500, 450, { size: 110, color: 'navy', rot: -0.04 }); P.stamp('LOGIA', 500, 1170, { size: 100, color: DEEP, rot: 0.03 });
    return P;
  }, anim: (g, k) => g === 'cloud' ? { ox: 500, oy: 680, x: Math.sin(k * 25) * (flick(k, 3) ? 6 : 0), s: 1 + 0.02 * Math.sin(k * 3) } : g === '_bolt' ? { alpha: flick(k, 3) } : null, sfx: [{ f: 0.2, kind: 'thud' }, { f: 0.6, kind: 'thud' }] });

  // 2 ruled a sky island calling himself god: an island on clouds, a halo-crown above
  S.push({ draw: () => {
    const P = pen(163);
    P.group('island'); cloud(P, 500, 1000, 340, 80, 'white'); const isl = [[250, 960], [750, 960], [680, 860], [560, 820], [400, 840], [300, 890]]; P.fill(isl, { color: 'green' }); P.path([...isl, isl[0]], { w: 6, overshoot: false });
    for (const x of [380, 470, 600]) { P.fill([[x - 20, 880], [x + 20, 880], [x + 20, 820], [x - 20, 820]], { color: 'cream' }); P.path([[x - 20, 880], [x - 20, 820], [x + 20, 820], [x + 20, 880]], { w: 4, overshoot: false }); }
    P.group('halo'); P.ellipse(500, 640, 140, 40, { w: 10, color: 'gold' }); for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; zig(P, [[500 + Math.cos(a) * 160, 640 + Math.sin(a) * 50], [500 + Math.cos(a) * 200, 640 + Math.sin(a) * 70]], 'yellow', 6); }
    P.group(null); P.stamp('"GOD"', 500, 440, { size: 130, color: DEEP, rot: -0.04 }); P.stamp('SKY ISLAND', 500, 1170, { size: 80, color: 'navy', rot: 0.03 });
    return P;
  }, anim: (g, k) => g === 'island' ? { ox: 500, oy: 960, y: Math.sin(k * 1.8) * 14 } : g === 'halo' ? { ox: 500, oy: 640, rot: Math.sin(k * 2) * 0.05, s: 1 + 0.04 * Math.sin(k * 5) } : null, sfx: [{ f: 0.1, kind: 'swell' }] });

  // 3 lightning speed + sensing: a bolt zipping between two points, radar rings
  S.push({ draw: () => {
    const P = pen(164);
    P.group('_rings'); for (let i = 0; i < 3; i++) P.ellipse(500, 860, 120 + i * 110, 70 + i * 60, { w: 4, color: 'sky' });
    P.group('map'); P.fill(lumpPoly(500, 860, 380, 220, 0.08, 5), { color: '#cfe8c0', alpha: 0.6 });
    for (const [x, y] of [[300, 780], [700, 800], [420, 980], [640, 960], [520, 720]]) { P.fill(ellPoly(x, y, 16, 16), { color: 'red' }); P.circle(x, y, 16, { w: 4 }); }
    P.group('zap'); zig(P, [[100, 600], [180, 560], [160, 620], [260, 580]], 'yellow', 10);
    P.group(null); P.stamp('ZAP!', 500, 440, { size: 130, color: DEEP, rot: -0.04 }); P.stamp('I CAN HEAR YOU', 500, 1170, { size: 70, color: 'navy', rot: 0.03 });
    return P;
  }, anim: (g, k) => g === 'zap' ? { x: ((k * 900) % 1400) - 300, y: Math.sin(k * 6) * 30 } : g === '_rings' ? { ox: 500, oy: 860, s: 0.4 + 0.6 * ((k * 0.7) % 1) } : null, sfx: [{ f: 0.2, kind: 'zip' }, { f: 0.6, kind: 'zip' }] });

  // 4 El Thor: a huge pillar of lightning from a cloud onto the ground
  S.push({ draw: () => {
    const P = pen(165);
    P.line(80, 1080, 920, 1080, { w: 6 }); P.fill([[80, 1080], [920, 1080], [920, 1130], [80, 1130]], { color: 'brown', alpha: 0.5 });
    P.group('cloud'); cloud(P, 500, 560, 320, 100, '#6c7590');
    P.group('_pillar'); const p = [[420, 640], [580, 640], [600, 1080], [400, 1080]]; P.fill(p, { color: 'yellow', alpha: 0.9 }); P.fill([[470, 640], [530, 640], [540, 1080], [460, 1080]], { color: 'white', alpha: 0.9 }); P.path([...p, p[0]], { w: 6, overshoot: false, color: 'orange' });
    P.group('_blast'); P.fill(ellPoly(500, 1080, 260, 50), { color: 'orange', alpha: 0.7 }); for (let i = 0; i < 8; i++) { const a = Math.PI + i / 7 * Math.PI; P.line(500 + Math.cos(a) * 200, 1080 + Math.sin(a) * 40, 500 + Math.cos(a) * 320, 1080 + Math.sin(a) * 120, { w: 6, color: 'orange' }); }
    P.group(null); P.stamp('EL THOR!', 500, 420, { size: 140, color: DEEP, rot: -0.04 });
    return P;
  }, anim: (g, k, D) => { const t = D * 0.3; if (g === '_pillar') return { alpha: k > t ? flick(k, 14) || (k < t + 0.6 ? 1 : 0) : 0, ox: 500, oy: 640, sy: pop(k, t, 0.2) || 0.01 }; if (g === '_blast') return { alpha: k > t + 0.15 ? 1 : 0, ox: 500, oy: 1080, s: 0.4 + 0.6 * pop(k, t + 0.15) }; if (g === 'cloud') return { ox: 500, oy: 560, x: k < t ? Math.sin(k * 20) * 6 : 0 }; return null; }, sfx: [{ f: 0.3, kind: 'thud' }, { f: 0.32, kind: 'swell' }] });

  // 5 200 million volts: a meter needle slamming to max
  S.push({ draw: () => {
    const P = pen(166);
    P.group('dial'); const arc = []; for (let i = 0; i <= 40; i++) { const a = Math.PI + i / 40 * Math.PI; arc.push([500 + Math.cos(a) * 300, 960 + Math.sin(a) * 300]); } P.fill([...arc, [500, 960]], { color: 'cream' }); P.path(arc, { w: 7, overshoot: false }); P.line(200, 960, 800, 960, { w: 7 });
    for (let i = 0; i <= 8; i++) { const a = Math.PI + i / 8 * Math.PI; P.line(500 + Math.cos(a) * 250, 960 + Math.sin(a) * 250, 500 + Math.cos(a) * 295, 960 + Math.sin(a) * 295, { w: 5, color: i > 6 ? 'red' : 'graphite' }); }
    P.group('needle'); P.fill([[495, 960], [505, 960], [502, 700], [498, 700]], { color: 'red' }); P.path([[495, 960], [498, 700], [502, 700], [505, 960]], { w: 4, overshoot: false }); P.fill(ellPoly(500, 960, 24, 24), { color: 'graphite' });
    P.group('_max'); zig(P, [[780, 640], [830, 600], [820, 660], [880, 620]], 'yellow', 8); zig(P, [[220, 640], [170, 600], [180, 660], [120, 620]], 'yellow', 8);
    P.group(null); P.stamp('200,000,000 V', 500, 430, { size: 100, color: DEEP, rot: -0.04 }); P.stamp('AMARU!', 500, 1100, { size: 110, color: 'navy', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => { const u = eio(cl(k / (D * 0.5))); if (g === 'needle') return { ox: 500, oy: 960, rot: -1.4 + 2.6 * u + (u >= 1 ? Math.sin(k * 30) * 0.03 : 0) }; if (g === '_max') return { alpha: u >= 1 ? flick(k, 10) : 0 }; return null; }, sfx: [{ f: 0.5, kind: 'thud' }] });

  // 6 restarted his heart: a heart with a flat line, a spark, then a beating heart and pulse
  S.push({ draw: () => {
    const P = pen(167);
    const H = (cx, cy, s) => { const h = []; for (let i = 0; i <= 60; i++) { const t = i / 60 * Math.PI * 2; h.push([cx + 16 * Math.pow(Math.sin(t), 3) * s, cy - (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * s]); } return h; };
    P.group('heart'); const h = H(500, 720, 11); P.fill(h, { color: 'red' }); P.path(h, { w: 6, overshoot: false });
    P.group('_flat'); P.line(150, 1000, 850, 1000, { w: 7, color: 'green' });
    P.group('_beat'); P.path([[150, 1000], [380, 1000], [420, 920], [460, 1080], [500, 880], [540, 1040], [580, 1000], [850, 1000]], { w: 7, color: 'green', overshoot: false });
    P.group('_zap'); zig(P, [[300, 560], [360, 620], [330, 640], [400, 700]], 'yellow', 9); zig(P, [[700, 560], [640, 620], [670, 640], [600, 700]], 'yellow', 9);
    P.group(null); P.stamp('ZZT!', 500, 440, { size: 120, color: DEEP, rot: -0.04 }); P.stamp('BA-DUM!', 500, 1150, { size: 90, color: 'red', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => { const t = D * 0.4; if (g === '_flat') return { alpha: k < t ? 1 : 0 }; if (g === '_beat') return { alpha: k >= t ? 1 : 0 }; if (g === '_zap') return { alpha: k > t - 0.5 && k < t + 0.3 ? 1 : 0 }; if (g === 'heart') return { ox: 500, oy: 720, s: k < t ? 0.92 : 1 + 0.08 * Math.max(0, Math.sin(k * 7)) }; return null; }, sfx: [{ f: 0.38, kind: 'zip' }, { f: 0.5, kind: 'beat' }, { f: 0.7, kind: 'beat' }] });

  // 7 the golden flying ark Maxim: a golden ship with propeller oars flying over clouds
  S.push({ draw: () => {
    const P = pen(168);
    P.group('clouds'); cloud(P, 250, 1060, 180, 50, 'white'); cloud(P, 760, 1080, 200, 55, 'white');
    P.group('ark'); const hull = [[200, 800], [800, 800], [740, 920], [260, 920]]; P.fill(hull, { color: 'gold' }); P.path([...hull, hull[0]], { w: 7, overshoot: false });
    for (let i = 0; i < 5; i++) P.circle(300 + i * 100, 860, 18, { w: 4 });
    P.line(500, 800, 500, 560, { w: 9, color: 'brown' }); const sail = [[510, 580], [700, 700], [510, 760]]; P.fill(sail, { color: 'cream' }); P.path([...sail, sail[0]], { w: 5, overshoot: false });
    P.group('_props'); for (const x of [240, 760]) { P.line(x - 80, 790, x + 80, 790, { w: 7 }); P.line(x, 790, x, 810, { w: 6 }); }
    P.group('_volts'); zig(P, [[440, 540], [480, 500], [470, 560], [520, 520]], 'yellow', 7);
    P.group(null); P.stamp('MAXIM', 500, 430, { size: 140, color: DEEP, rot: -0.04 });
    return P;
  }, anim: (g, k) => g === 'ark' || g === '_volts' ? { ox: 500, oy: 860, y: Math.sin(k * 2) * 20, rot: Math.sin(k * 1.5) * 0.03, alpha: g === '_volts' ? flick(k, 8) : 1 } : g === '_props' ? { ox: 500, oy: 860, y: Math.sin(k * 2) * 20, sx: 0.3 + 0.7 * Math.abs(Math.sin(k * 14)) } : g === 'clouds' ? { x: -((k * 60) % 300) + 150 } : null, sfx: [{ f: 0.1, kind: 'whoosh' }] });

  // 8 Raigo: a huge ball of thunderclouds swelling
  S.push({ draw: () => {
    const P = pen(169);
    P.group('island'); const isl = [[300, 1110], [700, 1110], [640, 1060], [360, 1060]]; P.fill(isl, { color: 'green' }); P.path([...isl, isl[0]], { w: 5, overshoot: false });
    P.group('ball'); const b = lumpPoly(500, 740, 270, 250, 0.1, 11); P.fill(b, { color: '#4d5570' }); P.path(b, { w: 7, overshoot: false }); for (let i = 0; i < 4; i++) P.curve([[330 + i * 40, 640 + i * 60], [500, 600 + i * 60], [670 - i * 30, 660 + i * 60]], { w: 4, color: '#9aa2bd' });
    P.group('_inner'); zig(P, [[400, 700], [460, 660], [450, 730], [540, 690]], 'yellow', 8); zig(P, [[520, 820], [580, 780], [570, 850], [640, 800]], 'yellow', 8);
    P.group(null); P.stamp('RAIGO!', 500, 420, { size: 140, color: 'navy', rot: -0.04 });
    return P;
  }, anim: (g, k, D) => g === 'ball' || g === '_inner' ? { ox: 500, oy: 740, s: 0.6 + 0.4 * eio(cl(k / D)) + 0.02 * Math.sin(k * 6), rot: k * 0.1, alpha: g === '_inner' ? flick(k, 9) : 1 } : null, sfx: [{ f: 0.1, kind: 'swell' }, { f: 0.6, kind: 'thud' }] });

  // 9 rubber doesn't conduct: a bolt hitting a rubber ball and bouncing off harmlessly
  S.push({ draw: () => {
    const P = pen(170);
    P.group('ball'); P.fill(ellPoly(500, 900, 170, 170), { color: 'red' }); P.circle(500, 900, 170, { w: 7 }); P.fill(ellPoly(440, 840, 50, 30), { color: 'white', alpha: 0.5 }); P.curve([[360, 960], [500, 1010], [640, 960]], { w: 5, color: '#a01f18' });
    P.group('_bolt'); bolt(P, 500, 480, 230);
    P.group('_spark'); for (let i = 0; i < 6; i++) { const a = -Math.PI * 0.9 + i / 5 * Math.PI * 0.8; P.line(500 + Math.cos(a) * 190, 730 + Math.sin(a) * 40, 500 + Math.cos(a) * 300, 730 + Math.sin(a) * 110, { w: 6, color: 'orange' }); }
    P.group(null); P.stamp('RUBBER!', 220, 1150, { size: 90, color: 'red', rot: -0.06 }); P.stamp('NO EFFECT', 720, 1150, { size: 76, color: 'navy', rot: 0.05 }); P.stamp('?!', 820, 520, { size: 160, color: DEEP, rot: 0.1 });
    return P;
  }, anim: (g, k) => { const ph = (k % 1.4) / 1.4; if (g === '_bolt') return { alpha: ph < 0.3 ? 1 : 0, y: -60 * (1 - ph / 0.3) }; if (g === '_spark') return { alpha: ph > 0.25 && ph < 0.5 ? 1 : 0 }; if (g === 'ball') return { ox: 500, oy: 1070, sy: ph > 0.25 && ph < 0.45 ? 0.9 : 1, sx: ph > 0.25 && ph < 0.45 ? 1.07 : 1 }; return null; }, sfx: [{ f: 0.2, kind: 'boing' }, { f: 0.6, kind: 'boing' }] });

  // 10 the golden bell rings, then off to the moon
  S.push({ draw: () => {
    const P = pen(171);
    P.group('bell'); const b = [[300, 900], [340, 860], [360, 680], [420, 610], [480, 610], [540, 680], [560, 860], [600, 900]]; P.fill(b, { color: 'gold' }); P.path([...b, b[0]], { w: 7, overshoot: false }); P.fill(ellPoly(450, 920, 30, 30), { color: DEEP }); P.line(450, 610, 450, 560, { w: 9, color: 'brown' });
    P.group('_rings'); for (let i = 0; i < 3; i++) P.curve([[260 - i * 40, 700 + i * 10], [230 - i * 40, 760], [260 - i * 40, 820 - i * 10]], { w: 6, color: 'orange' });
    P.group('moon'); P.fill(ellPoly(780, 560, 110, 110), { color: 'cream' }); P.circle(780, 560, 110, { w: 6 }); for (const [x, y, r] of [[750, 530, 20], [810, 600, 14], [800, 520, 10]]) P.circle(x, y, r, { w: 4, color: 'gray' });
    P.group('_ship'); P.fill([[620, 880], [720, 880], [700, 910], [640, 910]], { color: 'gold' }); P.path([[620, 880], [720, 880], [700, 910], [640, 910], [620, 880]], { w: 4, overshoot: false });
    P.group(null); P.stamp('DONG!', 300, 440, { size: 120, color: DEEP, rot: -0.05 }); P.stamp('TO THE MOON', 640, 1150, { size: 80, color: 'navy', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => { if (g === 'bell') return { ox: 450, oy: 560, rot: Math.sin(k * 4) * 0.15 * Math.max(0.2, 1 - k / D) }; if (g === '_rings') return { alpha: Math.sin(k * 4) > 0.3 ? 1 : 0 }; if (g === '_ship') { const u = eio(cl((k - D * 0.4) / (D * 0.55))); return { x: 140 * u, y: -330 * u, ox: 670, oy: 895, s: 1 - 0.6 * u, alpha: k > D * 0.4 ? 1 : 0 }; } if (g === 'moon') return { ox: 780, oy: 560, s: 1 + 0.02 * Math.sin(k * 3) }; return null; }, sfx: [{ f: 0.05, kind: 'clink' }, { f: 0.4, kind: 'whoosh' }] });

  // 11 outro
  S.push({ draw: () => {
    const P = pen(172);
    P.group('fruit'); fruit(P, 360, 720, 170);
    P.group('q'); P.stamp('?', 770, 650, { size: 380, color: DEEP, rot: 0.12 });
    P.group(null);
    P.stamp('WHICH FRUIT NEXT?', 480, 1030, { size: 80, color: 'navy', rot: -0.03 });
    P.stamp('COMMENT!', 480, 1160, { size: 76, color: 'red', rot: 0.04 });
    return P;
  }, anim: (g, k) => g === 'fruit' ? { ox: 360, oy: 720, y: Math.sin(k * 3) * 14, rot: Math.sin(k * 2) * 0.06 } : g === 'q' ? { ox: 770, oy: 760, rot: Math.sin(k * 5) * 0.12 } : null, sfx: [] });

  globalThis.FRUIT_SCENES = S;
})();
