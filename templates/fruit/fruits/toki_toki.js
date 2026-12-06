// Devil Fruit Files #25: Toki Toki no Mi. One sketch per narration line (same order as toki_toki.json).
// Original drawings: an original round teal fruit with pale clock-hand swirls (colour nod only, no official pattern or shape),
// clocks, an hourglass, a stone tablet, road signs, a sapling growing into a tree, glowing hops, rings and blossoms,
// a generic ship with a skull flag, a burning castle silhouette, a portal, a scroll, swords and a trophy. No characters, no official designs.
(function () {
  const { pen, ellPoly } = globalThis.Sketch;
  const lumpPoly = (cx, cy, rx, ry, lump = 0.05, lumps = 6, rot = 0.3) => { const p = []; for (let i = 0; i <= 72; i++) { const a = rot + i / 72 * Math.PI * 2, r = 1 + lump * Math.sin(a * lumps); p.push([cx + Math.cos(a) * rx * r, cy + Math.sin(a) * ry * r]); } return p; };
  const starPoly = (cx, cy, r, n = 5, k = 0.45, rot = -Math.PI / 2) => { const p = []; for (let i = 0; i <= n * 2; i++) { const a = rot + i * Math.PI / n, rr = i % 2 ? r * k : r; p.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]); } return p; };
  function sparkle(P, x, y, r, color = 'sky') { const s = starPoly(x, y, r, 4, 0.3, 0); P.fill(s, { color, alpha: 0.95, speed: 6 }); P.path(s, { w: 3.5, overshoot: false, speed: 3 }); }
  // a clock face (hands drawn in their own group so they can spin)
  function clockFace(P, x, y, r, color = 'cream') {
    const f = ellPoly(x, y, r, r); P.fill(f, { color }); P.circle(x, y, r, { w: 7 });
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; P.line(x + Math.cos(a) * r * 0.78, y + Math.sin(a) * r * 0.78, x + Math.cos(a) * r * 0.9, y + Math.sin(a) * r * 0.9, { w: i % 3 ? 3 : 6 }); }
  }
  function hands(P, x, y, r) { P.line(x, y, x, y - r * 0.7, { w: 7 }); P.line(x, y, x + r * 0.45, y + r * 0.1, { w: 9, color: 'red' }); P.fill(ellPoly(x, y, 9, 9), { color: 'graphite' }); }
  function petal(P, x, y, s = 1) { const p = ellPoly(x, y, 14 * s, 8 * s); P.fill(p, { color: 'pink' }); P.path(p, { w: 3, overshoot: false }); }
  // the original fruit: a round teal body with pale swirls shaped like clock hands
  function fruit(P, cx, cy, r, { sparkles = true } = {}) {
    const body = lumpPoly(cx, cy, r, r * 0.95, 0.04, 8);
    P.path(body, { w: 7, overshoot: false });
    P.curve([[cx - 4, cy - r * 0.92], [cx - 14, cy - r * 1.18], [cx + r * 0.06, cy - r * 1.32], [cx + r * 0.2, cy - r * 1.28]], { w: 8, color: 'brown' });
    const leaf = [[cx - 8, cy - r * 1.0], [cx - r * 0.42, cy - r * 1.34], [cx - r * 0.85, cy - r * 1.18], [cx - r * 0.6, cy - r * 0.98], [cx - 8, cy - r * 1.0]];
    P.curve(leaf, { w: 5.5 });
    P.fill(body, { color: '#2fb5a8', alpha: 0.95 });
    P.fill(lumpPoly(cx + r * 0.2, cy + r * 0.25, r * 0.65, r * 0.55, 0.05, 4), { color: 'navy', alpha: 0.25, speed: 6 });
    for (const [dx, dy, s, rot] of [[-0.3, -0.05, 0.34, 0.5], [0.34, 0.3, 0.26, 3], [0.3, -0.4, 0.18, 2], [-0.25, 0.52, 0.16, 5]]) { const x = cx + dx * r, y = cy + dy * r, rr = s * r; const c = []; for (let i = 0; i <= 30; i++) { const a = rot + i / 30 * 4.8, q = rr * (1 - i / 40); c.push([x + Math.cos(a) * q, y + Math.sin(a) * q]); } P.curve(c, { w: 7, color: 'cream' }); P.line(x, y, x + Math.cos(rot) * rr * 0.6, y + Math.sin(rot) * rr * 0.6, { w: 5, color: 'gold' }); }
    P.fill(ellPoly(cx - r * 0.42, cy - r * 0.6, r * 0.2, r * 0.1), { color: 'white', alpha: 0.7 });
    P.fill(leaf.slice(0, 4), { color: 'green', alpha: 0.9 });
    P.fill(ellPoly(cx + r * 0.1, cy + r * 1.05, r * 0.85, r * 0.13), { color: 'rgba(20,25,40,0.3)', alpha: 1, speed: 6 });
    if (sparkles) { sparkle(P, cx - r * 1.15, cy - r * 0.6, 26, 'sky'); sparkle(P, cx + r * 1.2, cy - r * 0.2, 20, 'gold'); sparkle(P, cx + r * 0.95, cy + r * 0.85, 16, 'sky'); }
  }
  const cl = (v) => Math.max(0, Math.min(1, v));
  const eio = (u) => (u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2), eout = (u) => 1 - Math.pow(1 - u, 3);
  const S = [];

  // 0 intro: the fruit floats, little clocks drift up around it
  S.push({ draw: () => {
    const P = pen(2501);
    P.text('Toki Toki no Mi', 500, 400, { size: 96, speed: 3 });
    P.group('fruit'); fruit(P, 500, 770, 190);
    P.group('_c1'); clockFace(P, 230, 930, 40); hands(P, 230, 930, 40); P.group('_c2'); clockFace(P, 790, 970, 34, 'sky'); hands(P, 790, 970, 34); P.group('_c3'); clockFace(P, 820, 630, 30, 'gold'); hands(P, 820, 630, 30);
    P.group(null); P.stamp('TIME-TIME!', 500, 1170, { size: 110, color: 'blue', rot: -0.04 });
    return P;
  }, anim: (g, k) => { if (g === 'fruit') return { ox: 500, oy: 770, y: Math.sin(k * 2.4) * 14, rot: Math.sin(k * 1.8) * 0.05 }; const o = { _c1: 0, _c2: 0.33, _c3: 0.66 }[g]; if (o !== undefined) { const u = (k * 0.35 + o) % 1; return { y: -240 * u, x: Math.sin(k * 3 + o * 6) * 18, alpha: Math.sin(u * Math.PI) }; } return null; }, sfx: [{ f: 0.0, kind: 'swell' }] });

  // 1 an ancient stone tablet with a blank, cracked face; dust and "800+ YEARS"
  S.push({ draw: () => {
    const P = pen(2502);
    P.line(110, 1080, 890, 1080, { w: 6, color: 'graphite' });
    P.group('tab'); const t = [[300, 1070], [300, 700], [340, 640], [660, 640], [700, 700], [700, 1070]]; P.fill(t, { color: '#9a958c' }); P.path([...t, t[0]], { w: 7, overshoot: false });
    P.text('? ? ?', 500, 790, { size: 90, color: 'graphite' }); P.path([[420, 880], [450, 930], [430, 980], [470, 1040]], { w: 4 }); P.path([[610, 680], [590, 730], [620, 780]], { w: 4 });
    for (let i = 0; i < 4; i++) P.line(340, 860 + i * 40, 660, 860 + i * 40, { w: 3, color: 'gray' });
    P.group('_dust'); for (const [x, y] of [[250, 1040], [760, 1030], [230, 980], [780, 960]]) P.fill(ellPoly(x, y, 22, 14), { color: 'cream', alpha: 0.7 });
    P.group(null); P.stamp('PARAMECIA', 500, 440, { size: 120, color: 'navy', rot: -0.04 }); P.stamp('800+ YEARS AGO', 500, 1170, { size: 96, color: 'brown', rot: 0.03 });
    return P;
  }, anim: (g, k) => g === 'tab' ? { ox: 500, oy: 1070, rot: Math.sin(k * 1.5) * 0.012 } : g === '_dust' ? { y: -((k * 30) % 60), alpha: 0.4 + 0.4 * Math.abs(Math.sin(k * 2)) } : null, sfx: [{ f: 0.1, kind: 'thud' }] });

  // 2 a big clock whose hands whirl forward while a counter climbs to 20
  S.push({ draw: () => {
    const P = pen(2503);
    P.group('clock'); clockFace(P, 500, 790, 230);
    P.group('_hands'); hands(P, 500, 790, 230);
    P.group('_arrow'); P.curve([[260, 520], [400, 470], [560, 480], [700, 540]], { w: 10, color: 'green' }); P.fill([[690, 500], [750, 560], [670, 580]], { color: 'green' });
    P.group(null); P.stamp('FORWARD', 500, 440, { size: 130, color: 'green', rot: -0.04 }); P.stamp('UP TO 20 YEARS', 500, 1170, { size: 96, color: 'navy', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => { if (g === '_hands') return { ox: 500, oy: 790, rot: eio(cl(k / D)) * Math.PI * 6 }; if (g === 'clock') return { ox: 500, oy: 790, s: 1 + 0.02 * Math.sin(k * 10) }; if (g === '_arrow') return { ox: 500, oy: 520, x: 30 * Math.sin(k * 3), alpha: 0.6 + 0.4 * Math.abs(Math.sin(k * 3)) }; return null; }, sfx: [{ f: 0.1, kind: 'whoosh' }, { f: 0.6, kind: 'clink' }] });

  // 3 a one-way road sign; a back arrow gets crossed out
  S.push({ draw: () => {
    const P = pen(2504);
    P.line(110, 1080, 890, 1080, { w: 6, color: 'graphite' });
    P.group('sign'); P.line(330, 1080, 330, 640, { w: 14, color: 'gray' }); const s = [[200, 600], [560, 600], [640, 680], [560, 760], [200, 760]]; P.fill(s, { color: 'green' }); P.path([...s, s[0]], { w: 7, overshoot: false }); P.text('FUTURE', 400, 680, { size: 66, color: 'white' });
    P.group('back'); const b = [[800, 820], [620, 820], [620, 780], [520, 870], [620, 960], [620, 920], [800, 920]]; P.fill(b, { color: 'sky' }); P.path([...b, b[0]], { w: 6, overshoot: false }); P.text('PAST', 720, 870, { size: 46, color: 'navy' });
    P.group('_x'); P.line(520, 760, 820, 990, { w: 16, color: 'red' }); P.line(820, 760, 520, 990, { w: 16, color: 'red' });
    P.group(null); P.stamp('ONE WAY', 500, 440, { size: 130, color: 'green', rot: -0.04 }); P.stamp('NO RETURN!', 500, 1170, { size: 120, color: 'red', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => { if (g === 'sign') return { ox: 330, oy: 1080, rot: Math.sin(k * 2) * 0.02 }; if (g === 'back') return { x: -20 * Math.abs(Math.sin(k * 3)) }; if (g === '_x') { const v = cl((k - D * 0.4) / (D * 0.1)); return { ox: 670, oy: 875, alpha: v, s: 1.5 - 0.5 * eout(v) }; } return null; }, sfx: [{ f: 0.4, kind: 'thud' }] });

  // 4 an X on the ground: a tiny sprout grows into a big tree on the very same spot
  S.push({ draw: () => {
    const P = pen(2505);
    P.line(110, 1080, 890, 1080, { w: 6, color: 'graphite' });
    P.line(450, 1050, 550, 1100, { w: 10, color: 'red' }); P.line(550, 1050, 450, 1100, { w: 10, color: 'red' });
    P.group('_sprout'); P.line(500, 1075, 500, 1010, { w: 6, color: 'green' }); P.fill(ellPoly(480, 1010, 22, 12), { color: 'green' }); P.fill(ellPoly(520, 1000, 22, 12), { color: 'green' });
    P.group('_tree'); P.fill([[480, 1075], [520, 1075], [515, 840], [485, 840]], { color: 'brown' }); P.rect(480, 840, 40, 235, { w: 5 }); const c = lumpPoly(500, 720, 190, 150, 0.12, 8); P.fill(c, { color: 'green' }); P.path(c, { w: 6, overshoot: false });
    P.group('_cal'); P.text('+20 yrs', 790, 640, { size: 74, color: 'blue' });
    P.group(null); P.stamp('SAME SPOT', 500, 440, { size: 130, color: 'red', rot: -0.04 }); P.stamp('YEARS LATER', 500, 1170, { size: 110, color: 'navy', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => { const v = eout(cl((k - D * 0.2) / (D * 0.5))); if (g === '_sprout') return { alpha: 1 - cl((k - D * 0.2) / (D * 0.08)) }; if (g === '_tree') return { ox: 500, oy: 1075, s: 0.1 + 0.9 * v, alpha: cl((k - D * 0.2) / (D * 0.05)), rot: Math.sin(k * 2) * 0.02 * v }; if (g === '_cal') return { alpha: cl((k - D * 0.3) / (D * 0.1)), y: -10 * Math.sin(k * 4) }; return null; }, sfx: [{ f: 0.2, kind: 'swell' }] });

  // 5 a glowing spark hops from clock to clock, away from a danger sign
  S.push({ draw: () => {
    const P = pen(2506);
    for (const [x, y, r] of [[200, 950, 70], [450, 820, 80], [720, 700, 90]]) { clockFace(P, x, y, r); hands(P, x, y, r); }
    P.group('warn'); const w = [[200, 560], [290, 720], [110, 720]]; P.fill(w, { color: 'yellow' }); P.path([...w, w[0]], { w: 6, overshoot: false }); P.text('!', 200, 690, { size: 90, color: 'red' });
    P.group('hop'); const sp = starPoly(0, 0, 40, 4, 0.35, 0); P.fill(sp.map(([a, b]) => [200 + a, 860 + b]), { color: 'gold' }); P.path(sp.map(([a, b]) => [200 + a, 860 + b]), { w: 4, overshoot: false });
    P.group(null); P.stamp('DANGER? JUMP!', 500, 440, { size: 110, color: 'red', rot: -0.04 }); P.stamp('CENTURY HOPPING', 500, 1170, { size: 90, color: 'blue', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => { if (g === 'hop') { const u = (k / (D * 0.55)) % 1; const seg = u < 0.5 ? 0 : 1, t = (u % 0.5) * 2; const pts = [[0, 0], [250, -130], [520, -250]]; const a = pts[seg], b = pts[seg + 1]; return { ox: 200, oy: 860, x: a[0] + (b[0] - a[0]) * t, y: a[1] + (b[1] - a[1]) * t - Math.sin(t * Math.PI) * 150, rot: k * 4 }; } if (g === 'warn') return { ox: 200, oy: 680, s: 1 + 0.08 * Math.sin(k * 10) }; return null; }, sfx: [{ f: 0.05, kind: 'boing' }, { f: 0.28, kind: 'boing' }, { f: 0.55, kind: 'boing' }] });

  // 6 two linked gold rings under falling blossom petals
  S.push({ draw: () => {
    const P = pen(2507);
    P.group('rings'); P.circle(420, 800, 120, { w: 22, color: 'gold' }); P.circle(580, 800, 120, { w: 22, color: 'gold' }); P.circle(420, 800, 120, { w: 5 }); P.circle(580, 800, 120, { w: 5 });
    P.group('_sp'); sparkle(P, 300, 640, 26, 'gold'); sparkle(P, 720, 960, 22, 'pink'); sparkle(P, 740, 640, 18, 'white');
    P.group('_p'); for (const [x, y] of [[180, 560], [330, 520], [640, 560], [820, 600], [250, 760], [780, 820], [160, 980], [860, 1000]]) petal(P, x, y, 1.2);
    P.group(null); P.stamp('STOPPED HERE', 500, 440, { size: 110, color: 'navy', rot: -0.04 }); P.stamp('MARRIED!', 500, 1170, { size: 130, color: 'pink', rot: 0.03 });
    return P;
  }, anim: (g, k) => g === 'rings' ? { ox: 500, oy: 800, s: 1 + 0.03 * Math.sin(k * 4), rot: Math.sin(k * 1.6) * 0.05 } : g === '_p' ? { y: (k * 60) % 120, x: Math.sin(k * 2) * 20 } : g === '_sp' ? { alpha: 0.4 + 0.6 * Math.abs(Math.sin(k * 4)) } : null, sfx: [{ f: 0.1, kind: 'clink' }] });

  // 7 a ship with a skull-and-bones flag rides the waves
  S.push({ draw: () => {
    const P = pen(2508);
    P.group('ship'); const hull = [[250, 960], [760, 960], [700, 1060], [310, 1060]]; P.fill(hull, { color: 'brown' }); P.path([...hull, hull[0]], { w: 7, overshoot: false });
    P.line(500, 960, 500, 600, { w: 12, color: 'brown' }); const sail = [[360, 640], [640, 640], [660, 920], [340, 920]]; P.fill(sail, { color: 'cream' }); P.path([...sail, sail[0]], { w: 6, overshoot: false });
    const fl = [[500, 600], [620, 610], [610, 680], [500, 670]]; P.fill(fl, { color: 'graphite' }); P.fill(ellPoly(558, 632, 18, 16), { color: 'white' }); P.line(535, 660, 580, 680, { w: 5, color: 'white' }); P.line(580, 660, 535, 680, { w: 5, color: 'white' });
    P.group('_waves'); P.curve([[80, 1060], [200, 1030], [320, 1070], [440, 1030], [560, 1070], [680, 1030], [800, 1070], [920, 1040]], { w: 8, color: 'blue' });
    P.group(null); P.stamp('ROGER PIRATES', 500, 440, { size: 110, color: 'navy', rot: -0.04 }); P.stamp('ONLY WOMAN!', 500, 1170, { size: 110, color: 'pink', rot: 0.03 });
    return P;
  }, anim: (g, k) => g === 'ship' ? { ox: 500, oy: 1060, rot: Math.sin(k * 2.4) * 0.05, y: Math.sin(k * 2.4 + 1) * 10 } : g === '_waves' ? { x: Math.sin(k * 2) * 30 } : null, sfx: [{ f: 0.1, kind: 'whoosh' }] });

  // 8 a castle silhouette burns; five glowing sparks fly into a swirling portal
  S.push({ draw: () => {
    const P = pen(2509);
    P.line(90, 1080, 910, 1080, { w: 6, color: 'graphite' });
    const c = [[110, 1080], [110, 900], [160, 860], [210, 900], [210, 820], [270, 760], [330, 820], [330, 900], [380, 860], [430, 900], [430, 1080]]; P.fill(c, { color: 'graphite', alpha: 0.85 }); P.path(c, { w: 6 });
    P.group('_fire'); for (const [x, y, s] of [[160, 860, 1], [270, 740, 1.3], [380, 850, 1]]) { const f = [[x - 40 * s, y], [x - 20 * s, y - 70 * s], [x, y - 40 * s], [x + 15 * s, y - 100 * s], [x + 40 * s, y]]; P.fill(f, { color: 'orange' }); P.path([...f, f[0]], { w: 4, overshoot: false }); }
    P.group('portal'); for (let i = 0; i < 3; i++) P.circle(720, 760, 140 - i * 40, { w: 8, color: i % 2 ? 'sky' : 'purple' }); clockFace(P, 720, 760, 50, 'sky');
    P.group('_s'); for (let i = 0; i < 5; i++) { const sp = starPoly(300 + i * 18, 1000 - i * 30, 22, 4, 0.35, 0); P.fill(sp, { color: 'gold' }); P.path(sp, { w: 3, overshoot: false }); }
    P.group(null); P.stamp('LAST JUMP', 500, 440, { size: 130, color: 'red', rot: -0.04 }); P.stamp('20 YEARS AHEAD', 500, 1170, { size: 96, color: 'purple', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => { if (g === '_fire') return { sy: 1 + 0.08 * Math.sin(k * 12), alpha: 0.75 + 0.25 * Math.sin(k * 9) }; if (g === 'portal') return { ox: 720, oy: 760, rot: k * 1.5, s: 1 + 0.04 * Math.sin(k * 6) }; if (g === '_s') { const u = eio(cl((k - D * 0.15) / (D * 0.55))); return { ox: 340, oy: 940, x: 380 * u, y: -180 * u, s: 1 - 0.8 * u, alpha: 1 - cl((k - D * 0.68) / (D * 0.06)) }; } return null; }, sfx: [{ f: 0.15, kind: 'whoosh' }, { f: 0.7, kind: 'swell' }] });

  // 9 a scroll unrolls showing nine little swords
  S.push({ draw: () => {
    const P = pen(2510);
    P.group('scroll'); const s = [[170, 620], [830, 620], [830, 1000], [170, 1000]]; P.fill(s, { color: 'cream' }); P.path([...s, s[0]], { w: 6, overshoot: false }); P.fill([[140, 600], [200, 600], [200, 1020], [140, 1020]], { color: 'brown' }); P.fill([[800, 600], [860, 600], [860, 1020], [800, 1020]], { color: 'brown' });
    for (let i = 0; i < 9; i++) { const x = 250 + i * 62; P.line(x, 900, x, 680, { w: 7, color: 'gray' }); P.line(x - 16, 900, x + 16, 900, { w: 7, color: 'gold' }); P.line(x, 900, x, 950, { w: 9, color: 'red' }); }
    P.group('_moon'); P.fill(ellPoly(780, 560, 46, 46), { color: 'yellow' }); P.fill(ellPoly(800, 545, 40, 40), { color: 'white', alpha: 1 });
    P.group(null); P.stamp('PROPHECY', 500, 440, { size: 130, color: 'purple', rot: -0.04 }); P.stamp('9 SAMURAI', 500, 1170, { size: 130, color: 'red', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => g === 'scroll' ? { ox: 500, oy: 810, sx: 0.1 + 0.9 * eout(cl(k / (D * 0.35))) } : g === '_moon' ? { alpha: cl((k - D * 0.35) / (D * 0.1)), y: Math.sin(k * 2) * 8 } : null, sfx: [{ f: 0.05, kind: 'flap' }, { f: 0.4, kind: 'clink' }] });

  // 10 a trophy with "810 YEARS" and a ticking clock that keeps going
  S.push({ draw: () => {
    const P = pen(2511);
    P.group('trophy'); const cup = [[330, 600], [670, 600], [640, 820], [560, 880], [440, 880], [360, 820]]; P.fill(cup, { color: 'gold' }); P.path([...cup, cup[0]], { w: 7, overshoot: false });
    P.curve([[340, 640], [260, 650], [270, 760], [370, 790]], { w: 10, color: 'gold' }); P.curve([[660, 640], [740, 650], [730, 760], [630, 790]], { w: 10, color: 'gold' });
    P.fill([[470, 880], [530, 880], [540, 960], [460, 960]], { color: 'gold' }); P.fill([[380, 960], [620, 960], [620, 1040], [380, 1040]], { color: 'brown' }); P.rect(380, 960, 240, 80, { w: 6 });
    P.text('810 yrs', 500, 730, { size: 72, color: 'navy' });
    P.group('clock'); clockFace(P, 800, 980, 70); P.group('_h'); hands(P, 800, 980, 70);
    P.group('_sp'); sparkle(P, 260, 560, 28, 'gold'); sparkle(P, 740, 560, 22, 'gold'); sparkle(P, 200, 900, 18, 'sky');
    P.group(null); P.stamp('STILL WORKS', 500, 440, { size: 120, color: 'blue', rot: -0.04 }); P.stamp('RECORD!', 500, 1170, { size: 130, color: 'gold', rot: 0.03 });
    return P;
  }, anim: (g, k) => g === 'trophy' ? { ox: 500, oy: 1040, rot: Math.sin(k * 2) * 0.03, y: -Math.abs(Math.sin(k * 2)) * 10 } : g === '_h' ? { ox: 800, oy: 980, rot: k * 2 } : g === '_sp' ? { alpha: 0.4 + 0.6 * Math.abs(Math.sin(k * 4)) } : null, sfx: [{ f: 0.1, kind: 'swell' }, { f: 0.5, kind: 'clink' }] });

  // 11 outro
  S.push({ draw: () => {
    const P = pen(2512);
    P.group('fruit'); fruit(P, 360, 720, 170);
    P.group('q'); P.stamp('?', 770, 650, { size: 380, color: 'blue', rot: 0.12 });
    P.group(null);
    P.stamp('WHICH FRUIT NEXT?', 480, 1030, { size: 80, color: 'navy', rot: -0.03 });
    P.stamp('COMMENT!', 480, 1160, { size: 76, color: 'red', rot: 0.04 });
    return P;
  }, anim: (g, k) => g === 'fruit' ? { ox: 360, oy: 720, y: Math.sin(k * 3) * 14, rot: Math.sin(k * 2) * 0.06 } : g === 'q' ? { ox: 770, oy: 760, rot: Math.sin(k * 5) * 0.12 } : null, sfx: [] });

  globalThis.FRUIT_SCENES = S;
})();
