// Devil Fruit Files #32: Noro Noro no Mi. One sketch per narration line (same order as noro_noro.json).
// Original drawings: an original lilac fruit with purple spiral spots (colour nod only, no official pattern or shape),
// a snail, a trophy, a fox-head beam emitter (an animal, not a character), a stopwatch, a cannonball, rowing boats,
// a punching bag, fists/impact stars, a mirror racket, hand mirrors, a heart beam. No characters, no official designs.
(function () {
  const { pen, ellPoly } = globalThis.Sketch;
  const lumpPoly = (cx, cy, rx, ry, lump = 0.05, lumps = 6, rot = 0.3) => { const p = []; for (let i = 0; i <= 72; i++) { const a = rot + i / 72 * Math.PI * 2, r = 1 + lump * Math.sin(a * lumps); p.push([cx + Math.cos(a) * rx * r, cy + Math.sin(a) * ry * r]); } return p; };
  const starPoly = (cx, cy, r, n = 5, k = 0.45, rot = -Math.PI / 2) => { const p = []; for (let i = 0; i <= n * 2; i++) { const a = rot + i * Math.PI / n, rr = i % 2 ? r * k : r; p.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]); } return p; };
  const close = (p) => [...p, p[0]];
  function sparkle(P, x, y, r, color = 'gold') { const s = starPoly(x, y, r, 4, 0.3, 0); P.fill(s, { color, alpha: 0.95, speed: 6 }); P.path(s, { w: 3.5, overshoot: false, speed: 3 }); }
  function spiral(P, cx, cy, r, turns = 2.4, color = 'purple', w = 5) { const c = []; for (let i = 0; i <= 30; i++) { const a = i / 30 * Math.PI * 2 * turns, q = r * (1 - i / 36); c.push([cx + Math.cos(a) * q, cy + Math.sin(a) * q]); } P.curve(c, { w, color }); }
  // a purple beam band from (x1,y1) to (x2,y2)
  function beam(P, x1, y1, x2, y2, th = 26, color = 'purple') {
    const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), nx = -dy / L * th / 2, ny = dx / L * th / 2;
    const b = [[x1 + nx, y1 + ny], [x2 + nx, y2 + ny], [x2 - nx, y2 - ny], [x1 - nx, y1 - ny]];
    P.fill(b, { color, alpha: 0.85, speed: 5 }); P.line(x1, y1, x2, y2, { w: 4, color: 'lilac', speed: 3 });
    P.path(close(b), { w: 3.5, overshoot: false, speed: 3 });
  }
  // a generic fox head (animal), facing right, centred at cx,cy
  function foxHead(P, cx, cy, s = 1) {
    const h = [[cx - 90 * s, cy - 40 * s], [cx - 70 * s, cy - 130 * s], [cx - 30 * s, cy - 60 * s], [cx + 20 * s, cy - 70 * s], [cx + 40 * s, cy - 140 * s], [cx + 70 * s, cy - 50 * s], [cx + 150 * s, cy + 10 * s], [cx + 60 * s, cy + 60 * s], [cx - 60 * s, cy + 60 * s], [cx - 100 * s, cy + 10 * s]];
    P.fill(h, { color: 'orange' }); P.path(close(h), { w: 6, overshoot: false });
    P.fill([[cx + 20 * s, cy + 20 * s], [cx + 150 * s, cy + 10 * s], [cx + 60 * s, cy + 60 * s], [cx - 20 * s, cy + 60 * s]], { color: 'cream' });
    P.fill(ellPoly(cx + 150 * s, cy + 8 * s, 14 * s, 12 * s), { color: 'graphite' });
    P.fill(ellPoly(cx + 30 * s, cy - 20 * s, 10 * s, 12 * s), { color: 'graphite' });
  }
  // an original lilac fruit with purple spiral spots
  function fruit(P, cx, cy, r, { sparkles = true } = {}) {
    const body = lumpPoly(cx, cy, r, r * 0.95, 0.04, 5);
    P.path(body, { w: 7, overshoot: false });
    P.curve([[cx, cy - r * 0.9], [cx + 14, cy - r * 1.2], [cx + r * 0.1, cy - r * 1.32]], { w: 8, color: 'brown' });
    const leaf = [[cx + 6, cy - r * 1.02], [cx + r * 0.45, cy - r * 1.34], [cx + r * 0.85, cy - r * 1.18], [cx + r * 0.5, cy - r * 0.98], [cx + 6, cy - r * 1.02]];
    P.curve(leaf, { w: 5.5 });
    P.fill(body, { color: 'lilac', alpha: 0.95 });
    P.fill(lumpPoly(cx + r * 0.25, cy + r * 0.3, r * 0.6, r * 0.5, 0.05, 4), { color: 'purple', alpha: 0.25, speed: 6 });
    for (const [ox, oy, rr] of [[-0.4, -0.25, 0.26], [0.35, -0.05, 0.3], [-0.05, 0.48, 0.24], [-0.55, 0.3, 0.16]]) spiral(P, cx + ox * r, cy + oy * r, rr * r, 2.4, 'purple', 6);
    P.fill(ellPoly(cx - r * 0.42, cy - r * 0.62, r * 0.2, r * 0.1), { color: 'white', alpha: 0.8 });
    P.fill(leaf.slice(0, 4), { color: 'green', alpha: 0.9 });
    P.fill(ellPoly(cx + r * 0.1, cy + r * 1.05, r * 0.85, r * 0.13), { color: 'rgba(20,25,40,0.3)', alpha: 1, speed: 6 });
    if (sparkles) { sparkle(P, cx - r * 1.15, cy - r * 0.6, 26, 'lilac'); sparkle(P, cx + r * 1.2, cy - r * 0.2, 20, 'gold'); sparkle(P, cx + r * 0.95, cy + r * 0.85, 16, 'pink'); }
  }
  // a snail (slow!)
  function snail(P, cx, cy, s = 1) {
    const b = [[cx - 110 * s, cy], [cx + 90 * s, cy], [cx + 110 * s, cy - 30 * s], [cx + 100 * s, cy - 60 * s], [cx + 80 * s, cy - 40 * s], [cx + 60 * s, cy - 20 * s], [cx - 100 * s, cy - 14 * s]];
    P.fill(b, { color: 'cream' }); P.path(close(b), { w: 5, overshoot: false });
    P.line(cx + 96 * s, cy - 54 * s, cx + 90 * s, cy - 100 * s, { w: 4 }); P.line(cx + 106 * s, cy - 50 * s, cx + 120 * s, cy - 92 * s, { w: 4 });
    P.fill(ellPoly(cx - 10 * s, cy - 70 * s, 70 * s, 62 * s), { color: 'lilac' }); P.circle(cx - 10 * s, cy - 70 * s, 66 * s, { w: 5 });
    spiral(P, cx - 10 * s, cy - 70 * s, 54 * s, 2.2, 'purple', 5);
  }
  const cl = (v) => Math.max(0, Math.min(1, v));
  const eio = (u) => (u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2), eout = (u) => 1 - Math.pow(1 - u, 3);
  const S = [];

  // 0 intro: the fruit bobs, a snail creeps along underneath
  S.push({ draw: () => {
    const P = pen(3201);
    P.text('Noro Noro no Mi', 500, 400, { size: 96, speed: 3 });
    P.group('fruit'); fruit(P, 500, 720, 175);
    P.group('snail'); snail(P, 260, 1040, 0.8);
    P.group(null); P.stamp('SLOW-SLOW!', 560, 1170, { size: 120, color: 'purple', rot: -0.04 });
    return P;
  }, anim: (g, k, D) => {
    if (g === 'fruit') return { ox: 500, oy: 720, y: Math.sin(k * 1.4) * 14, rot: Math.sin(k * 1.0) * 0.05 };
    if (g === 'snail') return { x: 420 * cl(k / D), ox: 260, oy: 1040, sy: 1 + 0.03 * Math.sin(k * 3) };
    return null;
  }, sfx: [{ f: 0.0, kind: 'swell' }] });

  // 1 Paramecia + a pirate who lives for the Davy Back Fight: a golden trophy with crossed oars
  S.push({ draw: () => {
    const P = pen(3202);
    P.group('oars'); P.line(260, 1060, 740, 600, { w: 14, color: 'brown' }); P.line(740, 1060, 260, 600, { w: 14, color: 'brown' });
    for (const [x, y] of [[740, 600], [260, 600]]) { const b = ellPoly(x, y, 34, 60); P.fill(b, { color: 'brown' }); P.path(b, { w: 5, overshoot: false }); }
    P.group('cup');
    const c = [[380, 620], [620, 620], [600, 760], [540, 820], [460, 820], [400, 760]]; P.fill(c, { color: 'gold' }); P.path(close(c), { w: 6, overshoot: false });
    P.curve([[380, 650], [320, 660], [330, 730], [400, 740]], { w: 8 }); P.curve([[620, 650], [680, 660], [670, 730], [600, 740]], { w: 8 });
    const st = [[480, 820], [520, 820], [530, 900], [470, 900]]; P.fill(st, { color: 'gold' }); P.path(close(st), { w: 5, overshoot: false });
    const ba = [[420, 900], [580, 900], [600, 960], [400, 960]]; P.fill(ba, { color: 'brown' }); P.path(close(ba), { w: 6, overshoot: false });
    P.text('DBF', 500, 700, { size: 70, color: 'navy' });
    P.group('_shine'); sparkle(P, 420, 650, 30, 'white');
    P.group(null); P.stamp('PARAMECIA', 500, 450, { size: 120, color: 'purple', rot: -0.04 }); P.stamp('DAVY BACK FIGHT', 500, 1170, { size: 90, color: 'red', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => {
    if (g === 'cup') return { ox: 500, oy: 960, rot: Math.sin(k * 1.8) * 0.03 };
    if (g === 'oars') return { ox: 500, oy: 830, rot: Math.sin(k * 1.2) * 0.02 };
    if (g === '_shine') { const u = (k * 0.8) % 1; return { x: 160 * u, y: 40 * u, alpha: Math.sin(u * Math.PI) }; }
    return null;
  }, sfx: [{ f: 0.15, kind: 'clink' }] });

  // 2 a fox head made of light fires a purple beam of photons
  S.push({ draw: () => {
    const P = pen(3203);
    P.group('fox'); foxHead(P, 240, 800, 1);
    P.group('_beam'); beam(P, 400, 810, 940, 810, 40);
    for (let i = 0; i < 8; i++) P.fill(ellPoly(430 + i * 64, 810 + (i % 2 ? 34 : -34), 9, 9), { color: 'lilac' });
    P.group(null); P.stamp('NOROMA PHOTONS', 500, 470, { size: 90, color: 'purple', rot: -0.04 }); P.stamp('FOX SIGN', 500, 1170, { size: 120, color: 'orange', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => {
    if (g === 'fox') return { ox: 240, oy: 860, rot: Math.sin(k * 2) * 0.04, y: k < D * 0.25 ? 0 : -6 * Math.sin(k * 10) };
    if (g === '_beam') { const v = eout(cl((k - D * 0.2) / (D * 0.25))); return { ox: 400, oy: 810, sx: v, alpha: v > 0 ? 0.6 + 0.4 * Math.abs(Math.sin(k * 6)) : 0 }; }
    return null;
  }, sfx: [{ f: 0.2, kind: 'zip' }] });

  // 3 a stopwatch counting 30 seconds while a cannonball hangs in mid-air in a purple glow
  S.push({ draw: () => {
    const P = pen(3204);
    P.group('watch'); P.fill(ellPoly(300, 800, 160, 160), { color: 'cream' }); P.circle(300, 800, 160, { w: 8 }); P.line(300, 640, 300, 600, { w: 14 }); P.fill(ellPoly(300, 590, 30, 16), { color: 'gray' });
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; P.line(300 + Math.cos(a) * 130, 800 + Math.sin(a) * 130, 300 + Math.cos(a) * 150, 800 + Math.sin(a) * 150, { w: 5 }); }
    P.text('30', 300, 880, { size: 60, color: 'red' });
    P.group('_hand'); P.line(300, 800, 300, 680, { w: 8, color: 'red' }); P.fill(ellPoly(300, 800, 12, 12), { color: 'graphite' });
    P.group('ball'); P.fill(ellPoly(720, 760, 130, 130), { color: 'lilac', alpha: 0.5 }); P.fill(ellPoly(720, 760, 80, 80), { color: 'graphite', alpha: 0.85 }); P.circle(720, 760, 80, { w: 6 }); P.fill(ellPoly(690, 730, 20, 12), { color: 'white', alpha: 0.6 });
    for (const dx of [-120, -170, -220]) P.line(720 + dx, 760, 720 + dx - 40, 760, { w: 5, color: 'lilac' });
    P.group(null); P.stamp('30 SECONDS', 500, 450, { size: 130, color: 'red', rot: -0.04 }); P.stamp('SLOWED!', 600, 1170, { size: 130, color: 'purple', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => {
    if (g === '_hand') return { ox: 300, oy: 800, rot: (k / D) * Math.PI * 2 };
    if (g === 'ball') return { x: 30 * k / D, y: Math.sin(k * 1.2) * 8, ox: 720, oy: 760 };
    if (g === 'watch') return { ox: 300, oy: 800, rot: Math.sin(k * 8) * 0.01 };
    return null;
  }, sfx: [{ f: 0.1, kind: 'beat' }, { f: 0.5, kind: 'beat' }] });

  // 4 a rowing race: one boat zips off, three boats crawl in purple slow-glow
  function boat(P, cx, cy, s, color) {
    const h = [[cx - 90 * s, cy], [cx + 90 * s, cy], [cx + 60 * s, cy + 40 * s], [cx - 60 * s, cy + 40 * s]];
    P.fill(h, { color }); P.path(close(h), { w: 5, overshoot: false });
    P.line(cx - 40 * s, cy - 10 * s, cx - 110 * s, cy + 50 * s, { w: 5, color: 'brown' }); P.line(cx + 40 * s, cy - 10 * s, cx + 110 * s, cy + 50 * s, { w: 5, color: 'brown' });
  }
  S.push({ draw: () => {
    const P = pen(3205);
    for (let y = 640; y <= 1080; y += 110) P.curve([[100, y], [250, y - 18], [400, y], [550, y - 18], [700, y], [900, y - 18]], { w: 4, color: 'sky' });
    P.group('fast'); boat(P, 200, 620, 0.8, 'orange');
    P.group('s1'); P.fill(ellPoly(260, 790, 130, 60), { color: 'lilac', alpha: 0.5 }); boat(P, 260, 770, 0.8, 'cream');
    P.group('s2'); P.fill(ellPoly(230, 900, 130, 60), { color: 'lilac', alpha: 0.5 }); boat(P, 230, 880, 0.8, 'cream');
    P.group('s3'); P.fill(ellPoly(280, 1010, 130, 60), { color: 'lilac', alpha: 0.5 }); boat(P, 280, 990, 0.8, 'cream');
    P.group(null); P.stamp('DONUT RACE', 500, 450, { size: 130, color: 'orange', rot: -0.04 }); P.stamp('SO... SLOW...', 560, 1170, { size: 110, color: 'purple', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => {
    if (g === 'fast') { const v = eio(cl((k - D * 0.15) / (D * 0.5))); return { x: 900 * v, y: Math.sin(k * 6) * 4 }; }
    if (g === 's1') return { x: 60 * k / D, y: Math.sin(k * 1.5) * 4 };
    if (g === 's2') return { x: 40 * k / D, y: Math.sin(k * 1.5 + 1) * 4 };
    if (g === 's3') return { x: 50 * k / D, y: Math.sin(k * 1.5 + 2) * 4 };
    return null;
  }, sfx: [{ f: 0.2, kind: 'whoosh' }] });

  // 5 a punching bag frozen in purple glow; hits stack up as tally marks, then it all lands at once
  S.push({ draw: () => {
    const P = pen(3206);
    P.line(330, 540, 330, 620, { w: 8, color: 'gray' });
    P.group('bag'); P.fill(ellPoly(330, 640, 180, 60), { color: 'lilac', alpha: 0.4 });
    const b = [[250, 620], [410, 620], [420, 960], [330, 1000], [240, 960]]; P.fill(b, { color: 'red' }); P.path(close(b), { w: 7, overshoot: false });
    P.line(250, 700, 410, 700, { w: 5, color: 'graphite' }); P.line(245, 900, 415, 900, { w: 5, color: 'graphite' });
    P.group('_t1'); P.line(620, 680, 620, 800, { w: 10, color: 'navy' });
    P.group('_t2'); P.line(660, 680, 660, 800, { w: 10, color: 'navy' });
    P.group('_t3'); P.line(700, 680, 700, 800, { w: 10, color: 'navy' });
    P.group('_t4'); P.line(740, 680, 740, 800, { w: 10, color: 'navy' });
    P.group('_t5'); P.line(600, 790, 770, 690, { w: 10, color: 'navy' });
    P.group('_boom'); const st = starPoly(330, 800, 230, 10, 0.55); P.fill(st, { color: 'yellow', alpha: 0.85 }); P.path(st, { w: 6, overshoot: false }); P.stamp('ALL AT ONCE!', 600, 1000, { size: 100, color: 'red', rot: -0.06 });
    P.group(null); P.stamp('SAVED UP...', 500, 450, { size: 130, color: 'purple', rot: -0.04 });
    return P;
  }, anim: (g, k, D) => {
    const t = k / D;
    if (g.startsWith('_t')) { const i = +g[2]; return { alpha: cl((t - 0.05 - i * 0.1) / 0.05) * (1 - cl((t - 0.72) / 0.08)) }; }
    if (g === '_boom') { const v = cl((t - 0.7) / 0.08); return { ox: 330, oy: 800, alpha: v, s: 0.6 + 0.4 * eout(v) }; }
    if (g === 'bag') { const sw = t > 0.7 ? Math.sin((k - D * 0.7) * 10) * 0.35 * Math.exp(-(k - D * 0.7) * 1.2) : Math.sin(k * 0.6) * 0.01; return { ox: 330, oy: 620, rot: sw }; }
    return null;
  }, sfx: [{ f: 0.72, kind: 'thud' }] });

  // 6 nine impact stars pop up around a target, frozen, then they all burst together
  S.push({ draw: () => {
    const P = pen(3207);
    P.group('target'); for (const [r, c] of [[170, 'red'], [120, 'white'], [70, 'red']]) { P.fill(ellPoly(500, 800, r, r), { color: c }); P.circle(500, 800, r, { w: 5 }); }
    P.fill(ellPoly(500, 800, 210, 210), { color: 'lilac', alpha: 0.3 });
    for (let i = 0; i < 9; i++) { const a = -Math.PI / 2 + i / 9 * Math.PI * 2, x = 500 + Math.cos(a) * 250, y = 800 + Math.sin(a) * 230; P.group('_h' + i); const s = starPoly(x, y, 46, 6, 0.5); P.fill(s, { color: i % 2 ? 'orange' : 'yellow' }); P.path(s, { w: 4, overshoot: false }); }
    P.group(null); P.stamp('NINE-TAILS RUSH', 500, 460, { size: 88, color: 'orange', rot: -0.04 }); P.stamp('x9', 500, 1170, { size: 140, color: 'red', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => {
    const t = k / D;
    if (g.startsWith('_h')) { const i = +g.slice(2), v = cl((t - 0.05 - i * 0.06) / 0.04), b = cl((t - 0.7) / 0.15); return { ox: 500, oy: 800, alpha: v * (1 - b), s: 1 - 0.6 * eio(b) }; }
    if (g === 'target') { const b = t > 0.78 ? Math.sin((k - D * 0.78) * 30) * 10 * Math.exp(-(k - D * 0.78) * 3) : 0; return { x: b, ox: 500, oy: 800, s: t > 0.78 ? 1.05 : 1 }; }
    return null;
  }, sfx: [{ f: 0.78, kind: 'thud' }] });

  // 7 a racket with a mirror face; the beam zig-zags between two walls of a box trap
  S.push({ draw: () => {
    const P = pen(3208);
    P.rect(140, 560, 720, 520, { w: 8, color: 'graphite' });
    P.group('racket'); P.fill(ellPoly(220, 820, 60, 90), { color: 'sky' }); P.ellipse(220, 820, 60, 90, { w: 7 }); P.fill(ellPoly(205, 790, 14, 30), { color: 'white', alpha: 0.8 }); P.line(220, 910, 220, 1040, { w: 14, color: 'brown' });
    const zz = [[280, 820], [820, 600], [460, 1060], [820, 820]];
    for (let i = 0; i < 3; i++) { P.group('_z' + i); beam(P, zz[i][0], zz[i][1], zz[i + 1][0], zz[i + 1][1], 22); }
    P.group(null); P.stamp('MIRROR RACKET', 500, 460, { size: 98, color: 'navy', rot: -0.04 }); P.stamp('BOING!', 560, 1170, { size: 130, color: 'purple', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => {
    const t = k / D;
    if (g === 'racket') return { ox: 220, oy: 1040, rot: Math.sin(k * 3) * 0.1 };
    if (g.startsWith('_z')) { const i = +g[2], zz = [[280, 820], [820, 600], [460, 1060]]; const v = eout(cl((t - 0.1 - i * 0.2) / 0.18)); return { ox: zz[i][0], oy: zz[i][1], s: v, alpha: v > 0 ? 1 : 0 }; }
    return null;
  }, sfx: [{ f: 0.1, kind: 'boing' }, { f: 0.3, kind: 'boing' }, { f: 0.5, kind: 'boing' }] });

  // 8 light bounces off a mirror: incoming beam and reflected beam
  S.push({ draw: () => {
    const P = pen(3209);
    P.group('mirror'); const m = [[470, 1040], [530, 1040], [540, 1000], [460, 1000]]; P.fill(ellPoly(500, 960, 160, 34), { color: 'sky' }); P.ellipse(500, 960, 160, 34, { w: 7 }); P.fill(m, { color: 'gold' }); P.path(close(m), { w: 5, overshoot: false });
    P.group('_in'); beam(P, 140, 600, 500, 950, 30);
    P.group('_out'); beam(P, 500, 950, 860, 600, 30);
    P.group(null); sparkle(P, 500, 940, 36, 'white');
    P.stamp('LIGHT REFLECTS', 500, 450, { size: 98, color: 'purple', rot: -0.04 }); P.stamp('WEAKNESS: MIRRORS', 500, 1170, { size: 76, color: 'red', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => {
    const t = k / D;
    if (g === '_in') { const v = eout(cl((t - 0.05) / 0.25)); return { ox: 140, oy: 600, s: v, alpha: v > 0 ? 1 : 0 }; }
    if (g === '_out') { const v = eout(cl((t - 0.32) / 0.25)); return { ox: 500, oy: 950, s: v, alpha: v > 0 ? 1 : 0 }; }
    if (g === 'mirror') return { ox: 500, oy: 960, rot: Math.sin(k * 2) * 0.03 };
    return null;
  }, sfx: [{ f: 0.05, kind: 'zip' }, { f: 0.32, kind: 'clink' }] });

  // 9 the fox fires, a mirror shard bounces the beam straight back, the fox ends up in slow-glow
  S.push({ draw: () => {
    const P = pen(3210);
    P.group('fox'); foxHead(P, 230, 800, 0.9);
    P.group('_slow'); P.fill(ellPoly(260, 790, 230, 170), { color: 'lilac', alpha: 0.45 }); for (const [x, y] of [[140, 640], [380, 640], [260, 980]]) spiral(P, x, y, 34, 2, 'purple', 5);
    P.group('shard'); const s = [[800, 640], [860, 700], [840, 960], [790, 900], [770, 760]]; P.fill(s, { color: 'sky' }); P.path(close(s), { w: 6, overshoot: false }); P.line(795, 700, 820, 880, { w: 4, color: 'white' });
    P.group('_out'); beam(P, 380, 770, 780, 770, 30);
    P.group('_back'); beam(P, 780, 830, 380, 830, 30);
    P.group(null); P.stamp('MIRROR SHARD', 500, 450, { size: 120, color: 'navy', rot: -0.04 }); P.stamp('SLOWED BY HIS OWN BEAM', 500, 1170, { size: 58, color: 'purple', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => {
    const t = k / D;
    if (g === '_out') { const v = eout(cl((t - 0.05) / 0.2)); return { ox: 380, oy: 770, sx: v, alpha: v > 0 ? 1 - cl((t - 0.5) / 0.1) : 0 }; }
    if (g === '_back') { const v = eout(cl((t - 0.3) / 0.2)); return { ox: 780, oy: 830, sx: v, alpha: v > 0 ? 1 - cl((t - 0.6) / 0.1) : 0 }; }
    if (g === '_slow') return { ox: 260, oy: 790, alpha: cl((t - 0.5) / 0.1), rot: Math.sin(k * 0.8) * 0.03 };
    if (g === 'fox') return t < 0.5 ? { ox: 230, oy: 860, rot: Math.sin(k * 6) * 0.04 } : { ox: 230, oy: 860, rot: Math.sin(k * 0.7) * 0.03 };
    if (g === 'shard') return { ox: 815, oy: 800, rot: Math.sin(k * 2) * 0.04 };
    return null;
  }, sfx: [{ f: 0.05, kind: 'zip' }, { f: 0.3, kind: 'clink' }, { f: 0.5, kind: 'swell' }] });

  // 10 a pink heart beam vs. the purple slow beam: "same thing?"
  S.push({ draw: () => {
    const P = pen(3211);
    P.group('heart'); const h = []; for (let i = 0; i <= 60; i++) { const a = i / 60 * Math.PI * 2; h.push([270 + 110 * Math.pow(Math.sin(a), 3) * 1.1, 780 - (90 * Math.cos(a) - 36 * Math.cos(2 * a) - 14 * Math.cos(3 * a) - 6 * Math.cos(4 * a)) * 1.1]); }
    P.fill(h, { color: 'pink' }); P.path(h, { w: 6, overshoot: false });
    P.group('slow'); beam(P, 600, 640, 900, 940, 50); spiral(P, 750, 790, 40, 2, 'lilac', 5);
    P.text('=', 470, 790, { size: 110, color: 'graphite' });
    P.group('_q'); P.stamp('?', 470, 650, { size: 160, color: 'orange', rot: 0.1 });
    P.group('_x'); P.line(420, 740, 520, 840, { w: 12, color: 'red' }); P.line(520, 740, 420, 840, { w: 12, color: 'red' });
    P.group(null); P.stamp('MIX-UP!', 500, 450, { size: 140, color: 'pink', rot: -0.04 }); P.stamp('DIFFERENT FRUIT', 500, 1170, { size: 86, color: 'navy', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => {
    const t = k / D;
    if (g === 'heart') return { ox: 270, oy: 780, s: 1 + 0.06 * Math.sin(k * 5) };
    if (g === 'slow') return { ox: 750, oy: 790, rot: Math.sin(k * 1.5) * 0.04 };
    if (g === '_q') return { ox: 470, oy: 650, alpha: cl((t - 0.1) / 0.1) * (1 - cl((t - 0.55) / 0.1)), rot: Math.sin(k * 5) * 0.15 };
    if (g === '_x') { const v = cl((t - 0.6) / 0.1); return { ox: 470, oy: 790, alpha: v, s: 1.4 - 0.4 * eout(v) }; }
    return null;
  }, sfx: [{ f: 0.6, kind: 'thud' }] });

  // 11 outro
  S.push({ draw: () => {
    const P = pen(3212);
    P.group('fruit'); fruit(P, 360, 720, 170);
    P.group('q'); P.stamp('?', 770, 650, { size: 380, color: 'purple', rot: 0.12 });
    P.group(null);
    P.stamp('WHICH FRUIT NEXT?', 480, 1030, { size: 80, color: 'navy', rot: -0.03 });
    P.stamp('COMMENT!', 480, 1160, { size: 76, color: 'red', rot: 0.04 });
    return P;
  }, anim: (g, k) => g === 'fruit' ? { ox: 360, oy: 720, y: Math.sin(k * 3) * 14, rot: Math.sin(k * 2) * 0.06 } : g === 'q' ? { ox: 770, oy: 760, rot: Math.sin(k * 5) * 0.12 } : null, sfx: [] });

  globalThis.FRUIT_SCENES = S;
})();
