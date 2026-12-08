// Devil Fruit Files #28: Zushi Zushi no Mi. One sketch per narration line (same order as zushi_zushi.json).
// Original drawings: an original round purple fruit with navy rings (colour nod only, no official pattern or shape),
// weights, feathers, a crowd of generic pins, boats and rocks, meteors, a cane sword, dice, a scale, gravity rings.
// No characters, no official designs.
(function () {
  const { pen, ellPoly } = globalThis.Sketch;
  const lumpPoly = (cx, cy, rx, ry, lump = 0.05, lumps = 6, rot = 0.3) => { const p = []; for (let i = 0; i <= 72; i++) { const a = rot + i / 72 * Math.PI * 2, r = 1 + lump * Math.sin(a * lumps); p.push([cx + Math.cos(a) * rx * r, cy + Math.sin(a) * ry * r]); } return p; };
  const starPoly = (cx, cy, r, n = 5, k = 0.45, rot = -Math.PI / 2) => { const p = []; for (let i = 0; i <= n * 2; i++) { const a = rot + i * Math.PI / n, rr = i % 2 ? r * k : r; p.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]); } return p; };
  function sparkle(P, x, y, r, color = 'lilac') { const s = starPoly(x, y, r, 4, 0.3, 0); P.fill(s, { color, alpha: 0.95, speed: 6 }); P.path(s, { w: 3.5, overshoot: false, speed: 3 }); }
  // purple gravity rings
  function rings(P, cx, cy, r, n = 3, color = 'purple') { for (let i = 0; i < n; i++) P.ellipse(cx, cy, r + i * 40, (r + i * 40) * 0.32, { w: 6, color }); }
  // a rock
  function rock(P, cx, cy, r, color = 'gray', seed = 0.3) { const b = lumpPoly(cx, cy, r, r * 0.75, 0.14, 5, seed); P.fill(b, { color, alpha: 0.95 }); P.path(b, { w: 5, overshoot: false }); P.curve([[cx - r * 0.4, cy - r * 0.1], [cx - r * 0.1, cy + r * 0.15], [cx + r * 0.2, cy]], { w: 3.5, color: 'graphite' }); }
  // a meteor with a fiery tail pointing up-right
  function meteor(P, cx, cy, r) {
    const tail = [[cx - r * 0.7, cy - r * 0.6], [cx + r * 2.8, cy - r * 3.2], [cx + r * 3.4, cy - r * 2.6], [cx + r * 0.7, cy + r * 0.5]];
    P.fill(tail, { color: 'orange', alpha: 0.75 }); P.fill([[cx - r * 0.4, cy - r * 0.4], [cx + r * 2.2, cy - r * 2.6], [cx + r * 2.6, cy - r * 2.2], [cx + r * 0.4, cy + r * 0.3]], { color: 'yellow', alpha: 0.85 });
    rock(P, cx, cy, r, 'brown', 1.1);
  }
  // a small boat
  function boat(P, cx, cy, s, color = 'brown') {
    const h = [[cx - 110 * s, cy], [cx + 110 * s, cy], [cx + 80 * s, cy + 50 * s], [cx - 80 * s, cy + 50 * s], [cx - 110 * s, cy]];
    P.fill(h, { color }); P.path(h, { w: 5, overshoot: false });
    P.line(cx, cy, cx, cy - 150 * s, { w: 6, color: 'brown' }); const sl = [[cx + 6, cy - 140 * s], [cx + 90 * s, cy - 30 * s], [cx + 6, cy - 30 * s]]; P.fill(sl, { color: 'cream' }); P.path([...sl, sl[0]], { w: 4, overshoot: false });
  }
  // a weight with "1t"
  function weight(P, cx, cy, s, label = '1t') {
    const w = [[cx - 90 * s, cy + 70 * s], [cx - 60 * s, cy - 50 * s], [cx + 60 * s, cy - 50 * s], [cx + 90 * s, cy + 70 * s], [cx - 90 * s, cy + 70 * s]];
    P.fill(w, { color: 'graphite', alpha: 0.85 }); P.path(w, { w: 6, overshoot: false }); P.ellipse(cx, cy - 70 * s, 30 * s, 22 * s, { w: 7 });
    P.text(label, cx, cy + 40 * s, { size: 70 * s, color: 'white' });
  }
  // the original fruit: round purple body with navy rings
  function fruit(P, cx, cy, r, { sparkles = true } = {}) {
    const body = lumpPoly(cx, cy, r, r * 0.96, 0.04, 8);
    P.path(body, { w: 7, overshoot: false });
    P.curve([[cx, cy - r * 0.92], [cx - 10, cy - r * 1.2], [cx + r * 0.08, cy - r * 1.32]], { w: 8, color: 'brown' });
    const leaf = [[cx - 6, cy - r * 1.02], [cx + r * 0.38, cy - r * 1.36], [cx + r * 0.8, cy - r * 1.22], [cx + r * 0.52, cy - r * 1.0], [cx - 6, cy - r * 1.02]];
    P.curve(leaf, { w: 5.5 });
    P.fill(body, { color: 'purple', alpha: 0.9 });
    P.fill(lumpPoly(cx + r * 0.2, cy + r * 0.25, r * 0.65, r * 0.55, 0.05, 4), { color: 'navy', alpha: 0.25, speed: 6 });
    for (const [rr, w] of [[0.75, 7], [0.5, 6], [0.25, 5]]) P.ellipse(cx, cy + r * 0.05, r * rr, r * rr * 0.9, { w, color: 'navy' });
    P.fill(ellPoly(cx - r * 0.42, cy - r * 0.58, r * 0.2, r * 0.1), { color: 'white', alpha: 0.7 });
    P.fill(leaf.slice(0, 4), { color: 'green', alpha: 0.9 });
    P.fill(ellPoly(cx + r * 0.1, cy + r * 1.05, r * 0.85, r * 0.13), { color: 'rgba(20,25,40,0.3)', alpha: 1, speed: 6 });
    if (sparkles) { sparkle(P, cx - r * 1.15, cy - r * 0.6, 26, 'lilac'); sparkle(P, cx + r * 1.2, cy - r * 0.2, 20, 'gold'); sparkle(P, cx + r * 0.95, cy + r * 0.85, 16, 'sky'); }
  }
  const cl = (v) => Math.max(0, Math.min(1, v));
  const eio = (u) => (u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2), eout = (u) => 1 - Math.pow(1 - u, 3);
  const S = [];

  // 0 intro: the fruit floats inside slowly spinning gravity rings, pebbles orbit
  S.push({ draw: () => {
    const P = pen(2801);
    P.text('Zushi Zushi no Mi', 500, 400, { size: 92, speed: 3 });
    P.group('_rings'); rings(P, 500, 800, 230, 2, 'lilac');
    P.group('fruit'); fruit(P, 500, 770, 180);
    P.group('_p1'); rock(P, 0, 0, 28, 'gray', 0.2); P.group('_p2'); rock(P, 0, 0, 22, 'brown', 0.9);
    P.group(null); P.stamp('PRESS-PRESS!', 500, 1170, { size: 110, color: 'purple', rot: -0.04 });
    return P;
  }, anim: (g, k) => {
    if (g === 'fruit') return { ox: 500, oy: 770, y: Math.sin(k * 2.2) * 16, rot: Math.sin(k * 1.6) * 0.05 };
    if (g === '_rings') return { ox: 500, oy: 800, s: 1 + 0.05 * Math.sin(k * 2), alpha: 0.6 + 0.4 * Math.abs(Math.sin(k * 1.5)) };
    if (g === '_p1') { const a = k * 1.6; return { x: 500 + Math.cos(a) * 300, y: 800 + Math.sin(a) * 90 }; }
    if (g === '_p2') { const a = k * 1.6 + Math.PI; return { x: 500 + Math.cos(a) * 300, y: 800 + Math.sin(a) * 90 }; }
    return null;
  }, sfx: [{ f: 0.0, kind: 'swell' }] });

  // 1 a Navy-style cap (generic white cap with anchor) and an admiral's coat on a hook
  S.push({ draw: () => {
    const P = pen(2802);
    P.group('coat'); const c = [[360, 620], [640, 620], [720, 1060], [280, 1060]]; P.fill(c, { color: 'white' }); P.path([...c, c[0]], { w: 6, overshoot: false });
    P.line(500, 620, 500, 1060, { w: 4, color: 'gray' }); P.fill([[360, 620], [440, 620], [500, 720], [560, 620], [640, 620], [600, 660], [400, 660]], { color: 'purple', alpha: 0.8 });
    P.line(500, 560, 500, 620, { w: 6, color: 'graphite' }); P.curve([[480, 560], [500, 540], [520, 560]], { w: 6 });
    P.group('_anchor'); P.line(500, 760, 500, 900, { w: 10, color: 'navy' }); P.line(450, 790, 550, 790, { w: 10, color: 'navy' }); P.curve([[430, 860], [460, 920], [500, 930], [540, 920], [570, 860]], { w: 10, color: 'navy' });
    P.group(null); P.stamp('PARAMECIA', 500, 440, { size: 120, color: 'navy', rot: -0.04 }); P.stamp('NAVY ADMIRAL', 500, 1170, { size: 100, color: 'purple', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => {
    if (g === 'coat') return { ox: 500, oy: 560, rot: Math.sin(k * 1.8) * 0.05 };
    if (g === '_anchor') { const v = eout(cl((k - D * 0.2) / (D * 0.2))); return { ox: 500, oy: 840, alpha: v, s: 0.5 + 0.5 * v, rot: Math.sin(k * 1.8) * 0.05 }; }
    return null;
  }, sfx: [{ f: 0.05, kind: 'whoosh' }] });

  // 2 a seesaw: a feather floats up on one side, a huge weight slams down on the other
  S.push({ draw: () => {
    const P = pen(2803);
    P.fill([[460, 1060], [540, 1060], [500, 990]], { color: 'gray' }); P.path([[460, 1060], [500, 990], [540, 1060], [460, 1060]], { w: 5, overshoot: false });
    P.group('board'); P.line(200, 990, 800, 990, { w: 14, color: 'brown' });
    P.group('_w'); weight(P, 700, 900, 0.9, '1000t');
    P.group('_f'); const f = [[280, 920], [330, 840], [360, 760], [340, 840], [300, 925]]; P.fill(f, { color: 'sky' }); P.curve([[270, 940], [320, 860], [360, 760]], { w: 4 });
    P.group(null); P.stamp('FLOAT...', 300, 600, { size: 90, color: 'sky', rot: -0.08 }); P.stamp('CRUSH!', 720, 640, { size: 110, color: 'red', rot: 0.06 });
    P.stamp('GRAVITY CONTROL', 500, 1170, { size: 90, color: 'purple', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => {
    const v = eout(cl((k - D * 0.15) / (D * 0.25)));
    const tilt = 0.25 * v;
    if (g === 'board') return { ox: 500, oy: 990, rot: tilt };
    if (g === '_w') return { alpha: 1, x: 0, y: -400 * (1 - v) + Math.sin(tilt) * 200 };
    if (g === '_f') return { alpha: 1, x: Math.sin(k * 3) * 20, y: -Math.sin(tilt) * 200 - 120 * cl((k - D * 0.4) / (D * 0.6)), rot: Math.sin(k * 3) * 0.2, ox: 320, oy: 850 };
    return null;
  }, sfx: [{ f: 0.38, kind: 'thud' }] });

  // 3 a crowd of little round pins pressed flat under purple rings
  S.push({ draw: () => {
    const P = pen(2804);
    P.line(120, 1040, 880, 1040, { w: 6, color: 'graphite' });
    P.group('crowd'); const cols = ['blue', 'red', 'green', 'orange', 'pink', 'sky', 'gold'];
    for (let i = 0; i < 7; i++) { const x = 170 + i * 110; P.fill(ellPoly(x, 1000, 40, 40), { color: cols[i] }); P.circle(x, 1000, 40, { w: 5 }); P.fill(ellPoly(x, 940, 24, 24), { color: cols[i] }); P.circle(x, 940, 24, { w: 5 }); }
    P.group('_press'); rings(P, 500, 780, 260, 3, 'purple'); for (const x of [260, 500, 740]) { P.line(x, 600, x, 820, { w: 12, color: 'purple' }); P.fill([[x - 30, 800], [x + 30, 800], [x, 850]], { color: 'purple' }); }
    P.group(null); P.stamp('PINNED DOWN', 500, 440, { size: 120, color: 'purple', rot: -0.04 }); P.stamp("CAN'T MOVE!", 500, 1170, { size: 110, color: 'red', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => {
    const v = eout(cl((k - D * 0.2) / (D * 0.2)));
    if (g === '_press') return { alpha: v, y: -120 * (1 - v) + Math.sin(k * 6) * 6 * v };
    if (g === 'crowd') return { ox: 500, oy: 1040, sy: 1 - 0.35 * v + 0.02 * Math.sin(k * 8) * v };
    return null;
  }, sfx: [{ f: 0.25, kind: 'thud' }] });

  // 4 rocks and two boats rising off the sea inside gravity rings
  S.push({ draw: () => {
    const P = pen(2805);
    P.group('_sea'); P.curve([[100, 1040], [250, 1010], [400, 1040], [550, 1010], [700, 1040], [900, 1010]], { w: 6, color: 'blue' }); P.fill([[100, 1040], [900, 1030], [900, 1080], [100, 1080]], { color: 'sky', alpha: 0.6 });
    P.group('_b1'); boat(P, 300, 920, 0.9, 'brown');
    P.group('_b2'); boat(P, 700, 900, 1.2, 'graphite');
    P.group('_r1'); rock(P, 500, 980, 50, 'gray', 0.4); P.group('_r2'); rock(P, 160, 980, 36, 'brown', 1.3); P.group('_r3'); rock(P, 860, 990, 40, 'gray', 2.2);
    P.group('_ring'); rings(P, 500, 1010, 330, 2, 'lilac');
    P.group(null); P.stamp('LIFT OFF', 500, 440, { size: 130, color: 'purple', rot: -0.04 }); P.stamp('EVEN BATTLESHIPS', 500, 1170, { size: 90, color: 'navy', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => {
    const up = (d, h) => -h * eio(cl((k - D * d) / (D * 0.6)));
    const bob = (o) => Math.sin(k * 2 + o) * 10;
    if (g === '_sea') return { alpha: 1 };
    if (g === '_ring') return { alpha: 0.5 + 0.5 * Math.abs(Math.sin(k * 2)) };
    if (g === '_b1') return { y: up(0.1, 260) + bob(0), rot: Math.sin(k * 2) * 0.05, ox: 300, oy: 920 };
    if (g === '_b2') return { y: up(0.2, 300) + bob(1), rot: Math.sin(k * 2 + 1) * 0.05, ox: 700, oy: 900 };
    if (g === '_r1') return { y: up(0.05, 360) + bob(2), rot: k * 0.4, ox: 500, oy: 980 };
    if (g === '_r2') return { y: up(0.15, 320) + bob(3), rot: -k * 0.5, ox: 160, oy: 980 };
    if (g === '_r3') return { y: up(0.25, 380) + bob(4), rot: k * 0.3, ox: 860, oy: 990 };
    return null;
  }, sfx: [{ f: 0.1, kind: 'swell' }] });

  // 5 a sword slash across the sky, then a meteor streaks down and hits the ground
  S.push({ draw: () => {
    const P = pen(2806);
    P.line(100, 1050, 900, 1050, { w: 6, color: 'brown' }); P.fill([[100, 1050], [900, 1050], [900, 1080], [100, 1080]], { color: 'brown', alpha: 0.5 });
    P.group('_slash'); P.curve([[180, 760], [400, 640], [700, 600], [860, 620]], { w: 14, color: 'lilac' }); P.curve([[200, 790], [420, 680], [720, 640]], { w: 6, color: 'purple' });
    P.group('_met'); meteor(P, 0, 0, 70);
    P.group('_boom'); const b = starPoly(500, 1020, 170, 10, 0.55); P.fill(b, { color: 'orange' }); P.path(b, { w: 6, overshoot: false }); P.fill(starPoly(500, 1020, 90, 8, 0.55), { color: 'yellow' });
    P.group(null); P.stamp('FROM SPACE', 500, 440, { size: 130, color: 'red', rot: -0.04 }); P.stamp('METEOR!', 500, 1170, { size: 130, color: 'orange', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => {
    if (g === '_slash') { const v = cl(k / (D * 0.15)); return { alpha: v * (1 - cl((k - D * 0.35) / (D * 0.15))) }; }
    const u = cl((k - D * 0.25) / (D * 0.35));
    if (g === '_met') return { alpha: u > 0 && u < 1 ? 1 : 0, x: 900 - 400 * u, y: 380 + 600 * u };
    if (g === '_boom') { const b = cl((k - D * 0.6) / (D * 0.1)); return { ox: 500, oy: 1020, alpha: b, s: 0.5 + 0.5 * b + 0.04 * Math.sin(k * 10) }; }
    return null;
  }, sfx: [{ f: 0.05, kind: 'zip' }, { f: 0.3, kind: 'whoosh' }, { f: 0.6, kind: 'thud' }] });

  // 6 a person-free floating rock used as a platform; a little arrow on it, rings beneath, the "self" crossed out
  S.push({ draw: () => {
    const P = pen(2807);
    P.group('plat'); rock(P, 500, 900, 150, 'gray', 0.7); P.fill([[420, 830], [580, 830], [560, 860], [440, 860]], { color: 'brown', alpha: 0.6 });
    P.group('_ring'); rings(P, 500, 1000, 140, 2, 'purple');
    P.group('arrow'); P.line(500, 800, 500, 620, { w: 10, color: 'green' }); P.fill([[460, 640], [540, 640], [500, 580]], { color: 'green' });
    P.group('_no'); P.circle(780, 650, 80, { w: 10, color: 'red' }); P.line(725, 595, 835, 705, { w: 10, color: 'red' }); P.text('SELF', 780, 670, { size: 50, color: 'navy' });
    P.group(null); P.stamp('THE CATCH', 500, 440, { size: 130, color: 'red', rot: -0.04 }); P.stamp('RIDE A ROCK', 500, 1170, { size: 110, color: 'purple', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => {
    if (g === 'plat' || g === 'arrow') return { ox: 500, oy: 900, y: Math.sin(k * 2) * 18 - 60 * eio(cl(k / (D * 0.5))), rot: Math.sin(k * 1.5) * 0.03 };
    if (g === '_ring') return { ox: 500, oy: 1000, alpha: 0.5 + 0.5 * Math.abs(Math.sin(k * 2.5)), s: 1 + 0.06 * Math.sin(k * 2.5) };
    if (g === '_no') { const v = cl((k - D * 0.3) / (D * 0.1)); return { ox: 780, oy: 650, alpha: v, s: 1.4 - 0.4 * eout(v) }; }
    return null;
  }, sfx: [{ f: 0.3, kind: 'boing' }] });

  // 7 three crossed swords (generic) clash into the rings, the rings crack apart
  S.push({ draw: () => {
    const P = pen(2808);
    P.group('_ring'); rings(P, 500, 800, 200, 3, 'purple');
    P.group('_crack'); P.path([[420, 700], [470, 760], [440, 820], [500, 880], [470, 940]], { w: 8, color: 'red' }); P.path([[600, 690], [560, 760], [610, 820]], { w: 8, color: 'red' });
    P.group('blade'); P.line(180, 1040, 560, 660, { w: 10, color: 'gray' }); P.line(200, 1060, 160, 1020, { w: 18, color: 'brown' }); P.line(150, 980, 240, 1070, { w: 10, color: 'gold' });
    P.group(null); P.stamp('ONE HARD HIT', 500, 440, { size: 96, color: 'red', rot: -0.04 }); P.stamp('HOLD BROKEN!', 500, 1170, { size: 110, color: 'navy', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => {
    const hit = D * 0.35, v = eio(cl(k / hit));
    if (g === 'blade') return { x: -150 * (1 - v), y: 150 * (1 - v) + (k > hit ? Math.sin(k * 20) * 4 * Math.max(0, 1 - (k - hit)) : 0) };
    if (g === '_ring') return { ox: 500, oy: 800, alpha: k < hit ? 1 : Math.max(0, 1 - (k - hit) / (D * 0.3)), s: k < hit ? 1 : 1 + 0.4 * cl((k - hit) / (D * 0.3)) };
    if (g === '_crack') return { alpha: k < hit ? 0 : Math.max(0, 1 - (k - hit) / (D * 0.4)) };
    return null;
  }, sfx: [{ f: 0.35, kind: 'clink' }] });

  // 8 a gravity wave rolling outward with a striped tiger-tail swirl
  S.push({ draw: () => {
    const P = pen(2809);
    P.group('_w1'); P.curve([[120, 900], [300, 760], [500, 720], [700, 760], [880, 900]], { w: 12, color: 'purple' });
    P.group('_w2'); P.curve([[120, 900], [300, 760], [500, 720], [700, 760], [880, 900]], { w: 10, color: 'lilac' });
    P.group('_w3'); P.curve([[120, 900], [300, 760], [500, 720], [700, 760], [880, 900]], { w: 8, color: 'purple' });
    P.group('tail'); const t = []; for (let i = 0; i <= 30; i++) { const a = i / 30 * 5.5, r = 150 - i * 4; t.push([500 + Math.cos(a) * r, 880 + Math.sin(a) * r * 0.6]); } P.curve(t, { w: 26, color: 'orange' });
    for (let i = 2; i < 28; i += 5) P.line(t[i][0] - 10, t[i][1] - 12, t[i][0] + 10, t[i][1] + 12, { w: 8, color: 'graphite' });
    P.group(null); P.stamp('GRAVITY BLADE', 500, 440, { size: 110, color: 'purple', rot: -0.04 }); P.stamp('RAGING TIGER', 500, 1170, { size: 110, color: 'orange', rot: 0.03 });
    return P;
  }, anim: (g, k) => {
    const w = (o) => { const u = (k * 0.5 + o) % 1; return { ox: 500, oy: 880, s: 0.4 + 1.0 * u, alpha: Math.sin(u * Math.PI) }; };
    if (g === '_w1') return w(0); if (g === '_w2') return w(0.33); if (g === '_w3') return w(0.66);
    if (g === 'tail') return { ox: 500, oy: 880, rot: Math.sin(k * 3) * 0.15 };
    return null;
  }, sfx: [{ f: 0.1, kind: 'whoosh' }, { f: 0.55, kind: 'whoosh' }] });

  // 9 an X-shaped scar over closed eyes drawn as two closed-eye curves on a blank, a tear-shaped drop; balanced scale
  S.push({ draw: () => {
    const P = pen(2810);
    P.curve([[260, 720], [330, 760], [400, 720]], { w: 9 }); P.curve([[600, 720], [670, 760], [740, 720]], { w: 9 });
    for (const x of [280, 310, 340, 370]) P.line(x, 750, x - 8, 775, { w: 5 }); for (const x of [620, 650, 680, 710]) P.line(x, 750, x - 8, 775, { w: 5 });
    P.group('_x'); P.line(240, 620, 760, 860, { w: 12, color: 'red' }); P.line(760, 620, 240, 860, { w: 12, color: 'red' });
    P.group('scale'); P.line(500, 880, 500, 1060, { w: 8, color: 'gold' }); P.line(340, 900, 660, 900, { w: 8, color: 'gold' });
    for (const x of [340, 660]) { P.line(x, 900, x - 50, 980, { w: 4, color: 'gold' }); P.line(x, 900, x + 50, 980, { w: 4, color: 'gold' }); P.fill(ellPoly(x, 985, 60, 16), { color: 'gold' }); }
    P.fill([[440, 1060], [560, 1060], [540, 1040], [460, 1040]], { color: 'gold' });
    P.group(null); P.stamp('BLIND', 500, 440, { size: 150, color: 'navy', rot: -0.04 }); P.stamp('BY CHOICE', 500, 1170, { size: 120, color: 'red', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => {
    if (g === '_x') { const v = cl((k - D * 0.15) / (D * 0.15)); return { alpha: v }; }
    if (g === 'scale') return { ox: 500, oy: 900, rot: Math.sin(k * 2) * 0.08 };
    return null;
  }, sfx: [{ f: 0.15, kind: 'zip' }] });

  // 10 a cane that slides open to reveal a blade, and a torn certificate floating away
  S.push({ draw: () => {
    const P = pen(2811);
    P.group('cane'); const c = [[200, 980], [800, 640], [814, 664], [214, 1004]]; P.fill(c, { color: 'brown' }); P.path([...c, c[0]], { w: 5, overshoot: false }); P.curve([[200, 980], [160, 960], [150, 920], [180, 900]], { w: 14, color: 'brown' });
    P.group('_blade'); const b = [[520, 800], [760, 660], [770, 676], [530, 816]]; P.fill(b, { color: 'sky' }); P.path([...b, b[0]], { w: 4, overshoot: false }); sparkle(P, 740, 640, 24, 'white');
    P.group('_doc'); const d = [[620, 900], [820, 900], [820, 1060], [620, 1060]]; P.fill(d, { color: 'cream' }); P.path([...d, d[0]], { w: 4, overshoot: false }); for (const y of [940, 980, 1020]) P.line(650, y, 790, y, { w: 3, color: 'gray' }); P.line(600, 880, 840, 1080, { w: 10, color: 'red' });
    P.group(null); P.stamp('HIDDEN BLADE', 500, 440, { size: 120, color: 'navy', rot: -0.04 }); P.stamp('NO MORE WARLORDS', 500, 1170, { size: 84, color: 'red', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => {
    if (g === 'cane') return { ox: 500, oy: 820, rot: Math.sin(k * 1.5) * 0.03 };
    if (g === '_blade') { const v = eout(cl((k - D * 0.1) / (D * 0.25))); return { alpha: v, x: -120 * (1 - v), y: 70 * (1 - v) }; }
    if (g === '_doc') { const v = cl((k - D * 0.5) / (D * 0.12)); const u = eio(cl((k - D * 0.65) / (D * 0.35))); return { ox: 720, oy: 980, alpha: v * (1 - u), y: -200 * u, rot: u * 0.8 }; }
    return null;
  }, sfx: [{ f: 0.12, kind: 'zip' }, { f: 0.5, kind: 'thud' }] });

  // 11 outro
  S.push({ draw: () => {
    const P = pen(2812);
    P.group('fruit'); fruit(P, 360, 720, 170);
    P.group('q'); P.stamp('?', 770, 650, { size: 380, color: 'purple', rot: 0.12 });
    P.group(null);
    P.stamp('WHICH FRUIT NEXT?', 480, 1030, { size: 80, color: 'navy', rot: -0.03 });
    P.stamp('COMMENT!', 480, 1160, { size: 76, color: 'red', rot: 0.04 });
    return P;
  }, anim: (g, k) => g === 'fruit' ? { ox: 360, oy: 720, y: Math.sin(k * 3) * 14, rot: Math.sin(k * 2) * 0.06 } : g === 'q' ? { ox: 770, oy: 760, rot: Math.sin(k * 5) * 0.12 } : null, sfx: [] });

  globalThis.FRUIT_SCENES = S;
})();
