// Devil Fruit Files #33: Sube Sube no Mi. One sketch per narration line (same order as sube_sube.json).
// Original drawings: an original glossy pink fruit with lilac swirls (colour nod only, no official pattern or shape),
// a ship, a generic spiked mace, a hand mirror, a mop and bucket, a spring glove, a shiny bubble, a tape measure,
// a magnifying glass, a dumbbell, a circus tent. No characters, no official designs.
(function () {
  const { pen, ellPoly } = globalThis.Sketch;
  const lumpPoly = (cx, cy, rx, ry, lump = 0.05, lumps = 6, rot = 0.3) => { const p = []; for (let i = 0; i <= 72; i++) { const a = rot + i / 72 * Math.PI * 2, r = 1 + lump * Math.sin(a * lumps); p.push([cx + Math.cos(a) * rx * r, cy + Math.sin(a) * ry * r]); } return p; };
  const starPoly = (cx, cy, r, n = 5, k = 0.45, rot = -Math.PI / 2) => { const p = []; for (let i = 0; i <= n * 2; i++) { const a = rot + i * Math.PI / n, rr = i % 2 ? r * k : r; p.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]); } return p; };
  function sparkle(P, x, y, r, color = 'gold') { const s = starPoly(x, y, r, 4, 0.3, 0); P.fill(s, { color, alpha: 0.95, speed: 6 }); P.path(s, { w: 3.5, overshoot: false, speed: 3 }); }
  const box = (P, pts, color, w = 6) => { P.fill(pts, { color }); P.path([...pts, pts[0]], { w, overshoot: false }); };
  // a water droplet
  function drop(P, cx, cy, s, color = 'sky') { const d = [[cx, cy - 40 * s], [cx + 22 * s, cy], [cx + 18 * s, cy + 18 * s], [cx, cy + 26 * s], [cx - 18 * s, cy + 18 * s], [cx - 22 * s, cy], [cx, cy - 40 * s]]; P.fill(d, { color, alpha: 0.85 }); P.path(d, { w: 3.5, overshoot: false }); P.fill(ellPoly(cx - 7 * s, cy + 2 * s, 5 * s, 8 * s), { color: 'white', alpha: 0.9 }); }
  // a generic spiked iron mace (club with studs)
  function mace(P, cx, cy, s) {
    P.line(cx, cy + 40 * s, cx, cy + 260 * s, { w: 22 * s, color: 'brown' });
    P.line(cx - 14 * s, cy + 230 * s, cx + 14 * s, cy + 230 * s, { w: 6 * s });
    const head = lumpPoly(cx, cy - 40 * s, 80 * s, 110 * s, 0.03, 5); P.fill(head, { color: 'gray' }); P.path(head, { w: 7, overshoot: false });
    for (const [ox, oy] of [[-50, -110], [0, -150], [50, -110], [-80, -40], [80, -40], [-60, 40], [60, 40], [0, -40]]) {
      const sp = starPoly(cx + ox * s, cy + oy * s, 18 * s, 4, 0.4); P.fill(sp, { color: 'graphite', alpha: 0.9, speed: 6 });
    }
    P.curve([[cx - 50 * s, cy - 110 * s], [cx - 60 * s, cy - 40 * s], [cx - 44 * s, cy + 30 * s]], { w: 6, color: 'white' });
  }
  // a hand mirror
  function mirror(P, cx, cy, s) {
    P.line(cx, cy + 150 * s, cx, cy + 330 * s, { w: 28 * s, color: 'gold' });
    P.fill(ellPoly(cx, cy, 150 * s, 175 * s), { color: 'gold' }); P.ellipse(cx, cy, 150 * s, 175 * s, { w: 7 });
    P.fill(ellPoly(cx, cy, 120 * s, 145 * s), { color: 'sky', alpha: 0.85 }); P.ellipse(cx, cy, 120 * s, 145 * s, { w: 5 });
    P.line(cx - 70 * s, cy - 60 * s, cx - 20 * s, cy - 110 * s, { w: 10, color: 'white' }); P.line(cx - 70 * s, cy - 10 * s, cx + 10 * s, cy - 90 * s, { w: 6, color: 'white' });
  }
  // the original fruit: glossy pink body with lilac swirls
  function fruit(P, cx, cy, r, { sparkles = true, bite = false } = {}) {
    const body = lumpPoly(cx, cy, r, r * 1.05, 0.04, 5);
    P.path(body, { w: 7, overshoot: false });
    P.curve([[cx, cy - r * 0.95], [cx + 10, cy - r * 1.22], [cx - r * 0.06, cy - r * 1.34]], { w: 8, color: 'brown' });
    const leaf = [[cx + 4, cy - r * 1.04], [cx + r * 0.45, cy - r * 1.36], [cx + r * 0.85, cy - r * 1.2], [cx + r * 0.5, cy - r * 1.0], [cx + 4, cy - r * 1.04]];
    P.curve(leaf, { w: 5.5 });
    P.fill(body, { color: 'pink', alpha: 0.95 });
    P.fill(lumpPoly(cx + r * 0.25, cy + r * 0.3, r * 0.6, r * 0.5, 0.05, 4), { color: 'purple', alpha: 0.18, speed: 6 });
    for (const [ox, oy, rr] of [[-0.38, -0.25, 0.26], [0.3, 0.05, 0.3], [-0.15, 0.5, 0.22]]) {
      const c = []; for (let i = 0; i <= 26; i++) { const a = i / 26 * Math.PI * 3.0, q = rr * r * (1 - i / 34); c.push([cx + ox * r + Math.cos(a) * q, cy + oy * r + Math.sin(a) * q]); }
      P.curve(c, { w: 6, color: 'lilac' });
    }
    P.fill(ellPoly(cx - r * 0.42, cy - r * 0.55, r * 0.22, r * 0.12), { color: 'white', alpha: 0.9 });
    P.fill(ellPoly(cx + r * 0.5, cy + r * 0.55, r * 0.1, r * 0.06), { color: 'white', alpha: 0.8 });
    P.fill(leaf.slice(0, 4), { color: 'green', alpha: 0.9 });
    if (bite) { const b = ellPoly(cx + r * 0.95, cy - r * 0.2, r * 0.32, r * 0.36); P.fill(b, { color: '#fbf6ec', alpha: 1, speed: 6 }); P.curve(b.slice(18, 56), { w: 5 }); }
    P.fill(ellPoly(cx + r * 0.1, cy + r * 1.1, r * 0.85, r * 0.13), { color: 'rgba(20,25,40,0.3)', alpha: 1, speed: 6 });
    if (sparkles) { sparkle(P, cx - r * 1.15, cy - r * 0.6, 26, 'gold'); sparkle(P, cx + r * 1.2, cy - r * 0.2, 20, 'pink'); sparkle(P, cx + r * 0.95, cy + r * 0.85, 16, 'sky'); }
  }
  const cl = (v) => Math.max(0, Math.min(1, v));
  const eio = (u) => (u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2), eout = (u) => 1 - Math.pow(1 - u, 3);
  const S = [];

  // 0 intro: the fruit bobs, water drops slide off its glossy skin
  S.push({ draw: () => {
    const P = pen(3301);
    P.text('Sube Sube no Mi', 500, 400, { size: 96, speed: 3 });
    P.group('fruit'); fruit(P, 500, 770, 180);
    P.group('_d1'); drop(P, 380, 560, 1.0);
    P.group('_d2'); drop(P, 640, 560, 0.8);
    P.group(null); P.stamp('SLIP-SLIP!', 500, 1170, { size: 120, color: 'pink', rot: -0.04 });
    return P;
  }, anim: (g, k, D) => {
    if (g === 'fruit') return { ox: 500, oy: 770, y: Math.sin(k * 2.2) * 16, rot: Math.sin(k * 1.6) * 0.05 };
    const sl = (o, dir) => { const u = ((k / (D * 0.5)) + o) % 1; return { x: dir * 220 * u * u, y: 380 * u, alpha: Math.sin(u * Math.PI) }; };
    if (g === '_d1') return sl(0, -1);
    if (g === '_d2') return sl(0.5, 1);
    return null;
  }, sfx: [{ f: 0.0, kind: 'swell' }] });

  // 1 a pirate ship rocking on waves with a heart flag, a mace crossed behind a "captain" plate
  S.push({ draw: () => {
    const P = pen(3302);
    P.group('ship');
    box(P, [[220, 900], [780, 900], [700, 1010], [300, 1010]], 'brown');
    for (const x of [300, 400, 500, 600, 700]) P.circle(x, 950, 14, { w: 4 });
    P.line(500, 900, 500, 560, { w: 12, color: 'brown' });
    box(P, [[330, 600], [670, 600], [690, 860], [310, 860]], 'cream', 5);
    P.fill(starPoly(500, 720, 70, 5, 0.45), { color: 'pink' }); P.path(starPoly(500, 720, 70, 5, 0.45), { w: 5, overshoot: false });
    P.group('_flag'); box(P, [[500, 520], [610, 535], [500, 560]], 'red', 4);
    P.group('_waves'); for (let i = 0; i < 6; i++) P.curve([[120 + i * 140, 1040], [170 + i * 140, 1010], [220 + i * 140, 1040], [260 + i * 140, 1020]], { w: 6, color: 'blue' });
    P.group(null); P.stamp('PARAMECIA', 500, 440, { size: 120, color: 'navy', rot: -0.04 }); P.stamp('IRON MACE', 500, 1170, { size: 120, color: 'red', rot: 0.03 });
    return P;
  }, anim: (g, k) => {
    if (g === 'ship') return { ox: 500, oy: 1000, rot: Math.sin(k * 1.8) * 0.05, y: Math.sin(k * 2.2) * 8 };
    if (g === '_flag') return { ox: 500, oy: 1000, rot: Math.sin(k * 1.8) * 0.05, y: Math.sin(k * 2.2) * 8, sy: 1 };
    if (g === '_waves') return { x: Math.sin(k * 2) * 30 };
    return null;
  }, sfx: [{ f: 0.15, kind: 'swell' }] });

  // 2 the heavy mace slams the deck, planks crack, freckle-dots of dust fly
  S.push({ draw: () => {
    const P = pen(3303);
    P.group('deck'); box(P, [[120, 960], [880, 960], [880, 1060], [120, 1060]], 'brown', 5); for (const x of [260, 420, 580, 740]) P.line(x, 960, x, 1060, { w: 4 });
    P.group('_crack'); P.curve([[500, 960], [470, 1000], [520, 1020], [490, 1060]], { w: 6 }); P.curve([[500, 960], [560, 990], [600, 980]], { w: 5 });
    P.group('_mace'); mace(P, 500, 640, 1.0);
    P.group('_dust'); for (const [x, y] of [[330, 920], [370, 880], [640, 900], [690, 930], [300, 860], [700, 860]]) P.fill(ellPoly(x, y, 14, 12), { color: 'orange', alpha: 0.85 });
    P.group(null); P.stamp('HEAVY HITTER', 500, 440, { size: 110, color: 'navy', rot: -0.04 }); P.stamp('SMASH!', 500, 1170, { size: 140, color: 'red', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => {
    const ph = (k / (D * 0.5)) % 1, hit = ph > 0.45 && ph < 0.75;
    if (g === '_mace') { const a = ph < 0.45 ? -0.9 * Math.sin(ph / 0.45 * Math.PI / 2) : ph < 0.55 ? -0.9 + 0.9 * eout((ph - 0.45) / 0.1) : 0; return { ox: 500, oy: 900, rot: a }; }
    if (g === '_crack') return { alpha: hit || ph >= 0.75 ? 1 : 0 };
    if (g === '_dust') { const u = cl((ph - 0.5) / 0.4); return { ox: 500, oy: 960, s: 0.6 + 0.8 * u, alpha: hit ? 1 - u * 0.6 : 0 }; }
    if (g === 'deck') return { y: hit ? Math.sin(k * 40) * 4 : 0 };
    return null;
  }, sfx: [{ f: 0.27, kind: 'thud' }, { f: 0.77, kind: 'thud' }] });

  // 3 a hand mirror with a crown above it and a big question mark
  S.push({ draw: () => {
    const P = pen(3304);
    P.group('mirror'); mirror(P, 440, 720, 1.0);
    P.group('_crown'); const c = [[340, 560], [360, 470], [400, 520], [440, 450], [480, 520], [520, 470], [540, 560]]; P.fill([...c, [340, 560]], { color: 'gold' }); P.path([...c, [340, 560]], { w: 5, overshoot: false }); for (const [x, y] of [[360, 470], [440, 450], [520, 470]]) P.fill(ellPoly(x, y, 10, 10), { color: 'red' });
    P.group('_q'); P.stamp('?', 780, 720, { size: 320, color: 'pink', rot: 0.12 });
    P.group(null); P.stamp('MOST BEAUTIFUL?', 500, 400, { size: 96, color: 'navy', rot: -0.04 }); P.stamp('ANSWER RIGHT!', 500, 1170, { size: 110, color: 'red', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => {
    if (g === 'mirror') return { ox: 440, oy: 1050, rot: Math.sin(k * 1.7) * 0.05 };
    if (g === '_crown') return { ox: 440, oy: 510, y: Math.sin(k * 2.6) * 12 - 30 * (1 - eout(cl(k / (D * 0.3)))) };
    if (g === '_q') return { ox: 780, oy: 640, rot: Math.sin(k * 5) * 0.12, s: 1 + 0.05 * Math.sin(k * 3) };
    return null;
  }, sfx: [{ f: 0.1, kind: 'swell' }] });

  // 4 a mop scrubbing the deck next to a bucket, bubbles rise, a star badge pops in
  S.push({ draw: () => {
    const P = pen(3305);
    P.line(100, 1040, 900, 1040, { w: 6, color: 'brown' });
    P.group('bucket'); box(P, [[160, 880], [320, 880], [300, 1040], [180, 1040]], 'gray'); P.curve([[160, 880], [240, 800], [320, 880]], { w: 6 }); P.fill(ellPoly(240, 882, 78, 16), { color: 'sky' });
    P.group('_mop'); P.line(520, 560, 470, 960, { w: 14, color: 'brown' }); box(P, [[410, 960], [530, 960], [560, 1030], [380, 1030]], 'cream', 5); for (const x of [400, 440, 480, 520]) P.line(x, 990, x - 6, 1030, { w: 4 });
    P.group('_bub'); for (const [x, y, r] of [[600, 980, 20], [650, 940, 14], [560, 920, 12], [700, 990, 16]]) { P.fill(ellPoly(x, y, r, r), { color: 'sky', alpha: 0.5 }); P.circle(x, y, r, { w: 3.5 }); }
    P.group('_badge'); P.fill(starPoly(760, 680, 100, 5, 0.45), { color: 'gold' }); P.path(starPoly(760, 680, 100, 5, 0.45), { w: 6, overshoot: false }); P.circle(760, 690, 34, { w: 5 });
    P.group(null); P.stamp('CABIN BOY', 500, 440, { size: 130, color: 'navy', rot: -0.04 }); P.stamp('FUTURE HERO', 500, 1170, { size: 120, color: 'blue', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => {
    if (g === '_mop') return { x: Math.sin(k * 5) * 90, rot: Math.sin(k * 5) * 0.08, ox: 500, oy: 560 };
    if (g === '_bub') { const u = (k * 0.6) % 1; return { y: -300 * u, alpha: Math.sin(u * Math.PI) }; }
    if (g === '_badge') { const v = eout(cl((k - D * 0.45) / (D * 0.15))); return { ox: 760, oy: 680, alpha: v, s: 0.3 + 0.7 * v, rot: Math.sin(k * 3) * 0.08 * v }; }
    return null;
  }, sfx: [{ f: 0.1, kind: 'zip' }, { f: 0.47, kind: 'boing' }] });

  // 5 a spring-loaded boxing glove punches the mace, which flies off the top-right of the frame
  S.push({ draw: () => {
    const P = pen(3306);
    P.group('_spring'); const sp = []; for (let i = 0; i <= 60; i++) { const x = 120 + i * 5; sp.push([x, 820 + Math.sin(i * 0.9) * 40]); } P.curve(sp, { w: 7, color: 'graphite' });
    P.group('_glove'); const gl = lumpPoly(470, 820, 95, 80, 0.05, 3); P.fill(gl, { color: 'red' }); P.path(gl, { w: 6, overshoot: false }); P.curve([[430, 770], [470, 750], [510, 770]], { w: 5, color: 'white' }); box(P, [[360, 780], [400, 780], [400, 860], [360, 860]], 'white', 5);
    P.group('_mace'); mace(P, 700, 760, 0.65);
    P.group('_pow'); P.fill(starPoly(600, 800, 110, 10, 0.55, 0), { color: 'yellow', alpha: 0.9 }); P.path(starPoly(600, 800, 110, 10, 0.55, 0), { w: 5, overshoot: false });
    P.group(null); P.stamp('ONE PUNCH', 500, 440, { size: 130, color: 'red', rot: -0.04 }); P.stamp('BOING!', 500, 1170, { size: 140, color: 'orange', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => {
    const pu = eout(cl((k - D * 0.15) / (D * 0.12)));
    if (g === '_spring') return { ox: 120, oy: 820, sx: 1 + 0.35 * pu };
    if (g === '_glove') return { x: 105 * pu };
    if (g === '_pow') { const v = cl((k - D * 0.25) / (D * 0.08)); return { ox: 600, oy: 800, alpha: v * (1 - cl((k - D * 0.5) / (D * 0.15))), s: 0.5 + 0.6 * v }; }
    if (g === '_mace') { const f = eio(cl((k - D * 0.27) / (D * 0.4))); return { ox: 700, oy: 800, x: 700 * f, y: -900 * f, rot: 6 * f }; }
    return null;
  }, sfx: [{ f: 0.18, kind: 'boing' }, { f: 0.27, kind: 'thud' }, { f: 0.3, kind: 'whoosh' }] });

  // 6 a glossy shiny bubble of skin; a fist, a sword and a ball fly in and slide off out of frame
  S.push({ draw: () => {
    const P = pen(3307);
    P.group('orb'); const o = ellPoly(500, 800, 210, 210); P.fill(o, { color: 'pink', alpha: 0.85 }); P.path(o, { w: 7, overshoot: false });
    P.fill(ellPoly(430, 710, 70, 36), { color: 'white', alpha: 0.9 }); P.fill(ellPoly(590, 900, 30, 16), { color: 'white', alpha: 0.7 }); sparkle(P, 640, 640, 26, 'white');
    P.group('_sword'); P.line(-90, 0, 90, 0, { w: 14, color: 'gray' }); P.line(-90, -30, -90, 30, { w: 10, color: 'gold' }); P.line(-150, 0, -95, 0, { w: 16, color: 'brown' });
    P.group('_ball'); P.fill(ellPoly(0, 0, 50, 50), { color: 'graphite' }); P.circle(0, 0, 50, { w: 5 }); P.fill(ellPoly(-16, -16, 12, 8), { color: 'white', alpha: 0.7 });
    P.group('_fist'); const fs = lumpPoly(0, 0, 60, 50, 0.06, 3); P.fill(fs, { color: 'orange' }); P.path(fs, { w: 5, overshoot: false }); for (const y of [-20, 0, 20]) P.line(20, y, 50, y, { w: 4 });
    P.group(null); P.stamp('SLIDES OFF!', 500, 440, { size: 120, color: 'pink', rot: -0.04 }); P.stamp('NO GRIP', 500, 1170, { size: 130, color: 'navy', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => {
    if (g === 'orb') return { ox: 500, oy: 800, s: 1 + 0.02 * Math.sin(k * 4) };
    // each object comes in toward the orb, touches its edge, then skids past along a tangent and leaves the frame
    const path = (t0, from, touch, exit, spin) => { const u = cl((k - D * t0) / (D * 0.3)); if (u <= 0) return { x: from[0], y: from[1], alpha: 0 }; const a = u < 0.5 ? eio(u / 0.5) : 0, b = u >= 0.5 ? eio((u - 0.5) / 0.5) : 0; const x = u < 0.5 ? from[0] + (touch[0] - from[0]) * a : touch[0] + (exit[0] - touch[0]) * b; const y = u < 0.5 ? from[1] + (touch[1] - from[1]) * a : touch[1] + (exit[1] - touch[1]) * b; return { x, y, rot: spin * u, alpha: 1 }; };
    if (g === '_fist') return path(0.05, [-120, 820], [270, 790], [1200, 520], 0.6);
    if (g === '_sword') return path(0.3, [1200, 700], [760, 740], [-250, 600], -0.4);
    if (g === '_ball') return path(0.55, [500, 1300], [520, 1040], [1200, 1150], 3);
    return null;
  }, sfx: [{ f: 0.2, kind: 'zip' }, { f: 0.45, kind: 'zip' }, { f: 0.7, kind: 'zip' }] });

  // 7 freckle dots fade off a round mirror, a tape measure tightens
  S.push({ draw: () => {
    const P = pen(3308);
    P.group('mirror'); mirror(P, 320, 700, 0.8);
    P.group('_dots'); for (const [x, y] of [[280, 690], [310, 720], [345, 680], [300, 650], [360, 720], [330, 750]]) P.fill(ellPoly(x, y, 9, 9), { color: 'brown' });
    P.group('_tape'); const t = ellPoly(700, 800, 150, 80); P.curve(t, { w: 16, color: 'yellow' }); for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2; P.line(700 + Math.cos(a) * 150, 800 + Math.sin(a) * 80, 700 + Math.cos(a) * 140, 800 + Math.sin(a) * 74, { w: 3 }); }
    P.group('_sp'); sparkle(P, 300, 600, 26, 'gold'); sparkle(P, 380, 790, 18, 'pink');
    P.group(null); P.stamp('SIDE EFFECT', 500, 430, { size: 120, color: 'navy', rot: -0.04 }); P.stamp('SLID AWAY!', 500, 1170, { size: 130, color: 'pink', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => {
    const v = eio(cl((k - D * 0.15) / (D * 0.5)));
    if (g === '_dots') return { alpha: 1 - v, y: 40 * v };
    if (g === '_tape') return { ox: 700, oy: 800, sx: 1 - 0.35 * v, rot: Math.sin(k * 2) * 0.03 };
    if (g === '_sp') return { alpha: v, ox: 320, oy: 700, s: 0.6 + 0.4 * v + 0.05 * Math.sin(k * 6) };
    if (g === 'mirror') return { ox: 320, oy: 980, rot: Math.sin(k * 1.5) * 0.04 };
    return null;
  }, sfx: [{ f: 0.2, kind: 'swell' }] });

  // 8 a magnifying glass sweeps over a blank "?" poster
  S.push({ draw: () => {
    const P = pen(3309);
    P.group('poster'); box(P, [[260, 560], [740, 560], [740, 1060], [260, 1060]], 'cream'); P.text('WHO?!', 500, 660, { size: 80, color: 'navy' }); P.stamp('?', 500, 900, { size: 260, color: 'gray', rot: 0.05 });
    P.group('_glass'); P.circle(0, 0, 90, { w: 12, color: 'graphite' }); P.fill(ellPoly(0, 0, 82, 82), { color: 'sky', alpha: 0.35 }); P.line(64, 64, 170, 170, { w: 22, color: 'brown' }); P.line(-40, -40, -10, -64, { w: 6, color: 'white' });
    P.group(null); P.stamp('DIDN’T RECOGNIZE', 500, 440, { size: 84, color: 'red', rot: -0.04 }); P.stamp('TOTALLY NEW', 500, 1170, { size: 120, color: 'pink', rot: 0.03 });
    return P;
  }, anim: (g, k) => {
    if (g === '_glass') return { x: 500 + Math.sin(k * 1.6) * 170, y: 820 + Math.sin(k * 3.2) * 90 };
    if (g === 'poster') return { ox: 500, oy: 560, rot: Math.sin(k * 1.3) * 0.02 };
    return null;
  }, sfx: [{ f: 0.15, kind: 'whoosh' }] });

  // 9 a heavy dumbbell lifted up and down, a mace leaning beside it
  S.push({ draw: () => {
    const P = pen(3310);
    P.line(100, 1060, 900, 1060, { w: 6, color: 'brown' });
    P.group('_bell'); P.line(330, 900, 670, 900, { w: 16, color: 'gray' });
    for (const x of [300, 700]) { box(P, [[x - 40, 820], [x + 40, 820], [x + 40, 980], [x - 40, 980]], 'graphite', 5); box(P, [[x - 70, 845], [x - 40, 845], [x - 40, 955], [x - 70, 955]].map(([a, b]) => [x < 500 ? a : 2 * x - a, b]), 'graphite', 5); }
    P.text('HEAVY', 500, 860, { size: 60, color: 'red' });
    P.group('mace'); mace(P, 820, 760, 0.55);
    P.group(null); P.stamp('STILL STRONG', 500, 440, { size: 120, color: 'navy', rot: -0.04 }); P.stamp('IRON MACE', 500, 1170, { size: 130, color: 'red', rot: 0.03 });
    return P;
  }, anim: (g, k) => {
    if (g === '_bell') { const u = Math.abs(Math.sin(k * 2.2)); return { y: -260 * u + 80, ox: 500, oy: 900, rot: Math.sin(k * 2.2) * 0.04 }; }
    if (g === 'mace') return { ox: 820, oy: 1050, rot: 0.25 + Math.sin(k * 2) * 0.05 };
    return null;
  }, sfx: [{ f: 0.3, kind: 'thud' }, { f: 0.75, kind: 'thud' }] });

  // 10 two ships side by side under a striped circus tent banner; a handshake of two flags
  S.push({ draw: () => {
    const P = pen(3311);
    P.group('tent'); const tp = [[260, 820], [500, 560], [740, 820]]; P.fill([...tp, [260, 820]], { color: 'red' }); for (const x of [340, 420, 580, 660]) P.line(500, 560, x, 820, { w: 18, color: 'white' }); P.path([...tp, [260, 820]], { w: 6, overshoot: false });
    box(P, [[300, 820], [700, 820], [700, 1000], [300, 1000]], 'yellow'); box(P, [[460, 880], [540, 880], [540, 1000], [460, 1000]], 'navy', 5);
    P.line(500, 560, 500, 500, { w: 6 });
    P.group('_flag'); box(P, [[500, 500], [580, 515], [500, 530]], 'pink', 4);
    P.group('_bL'); P.fill(ellPoly(160, 640, 40, 40), { color: 'blue' }); P.circle(160, 640, 40, { w: 5 });
    P.group('_bR'); P.fill(ellPoly(840, 640, 40, 40), { color: 'green' }); P.circle(840, 640, 40, { w: 5 });
    P.group(null); P.stamp('TEAM UP!', 500, 440, { size: 140, color: 'navy', rot: -0.04 }); P.stamp('BUGGY’S CREW', 500, 1170, { size: 110, color: 'red', rot: 0.03 });
    return P;
  }, anim: (g, k) => {
    if (g === 'tent') return { ox: 500, oy: 1000, sy: 1 + 0.015 * Math.sin(k * 3) };
    if (g === '_flag') return { ox: 500, oy: 515, sx: 1 + 0.15 * Math.sin(k * 6) };
    const j = (ph) => { const u = Math.abs(Math.sin(k * 2.8 + ph)); return { y: -140 * u + 60 }; };
    if (g === '_bL') return j(0); if (g === '_bR') return j(1.5);
    return null;
  }, sfx: [{ f: 0.12, kind: 'beat' }, { f: 0.5, kind: 'beat' }] });

  // 11 outro
  S.push({ draw: () => {
    const P = pen(3312);
    P.group('fruit'); fruit(P, 360, 720, 170);
    P.group('q'); P.stamp('?', 770, 650, { size: 380, color: 'pink', rot: 0.12 });
    P.group(null);
    P.stamp('WHICH FRUIT NEXT?', 480, 1030, { size: 80, color: 'navy', rot: -0.03 });
    P.stamp('COMMENT!', 480, 1160, { size: 76, color: 'red', rot: 0.04 });
    return P;
  }, anim: (g, k) => g === 'fruit' ? { ox: 360, oy: 720, y: Math.sin(k * 3) * 14, rot: Math.sin(k * 2) * 0.06 } : g === 'q' ? { ox: 770, oy: 760, rot: Math.sin(k * 5) * 0.12 } : null, sfx: [] });

  globalThis.FRUIT_SCENES = S;
})();
