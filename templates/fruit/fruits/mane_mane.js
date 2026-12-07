// Devil Fruit Files #27: Mane Mane no Mi. One sketch per narration line (same order as mane_mane.json).
// Original drawings: an original round orange fruit with lilac swirls (colour nod only, no official pattern or shape),
// theatre masks, a stage, a mirror and generic hands, a dumbbell, a crown in a desert, prison gates, a warden cap and keys,
// a disco ball and confetti. No characters, no official designs.
(function () {
  const { pen, ellPoly } = globalThis.Sketch;
  const lumpPoly = (cx, cy, rx, ry, lump = 0.05, lumps = 6, rot = 0.3) => { const p = []; for (let i = 0; i <= 72; i++) { const a = rot + i / 72 * Math.PI * 2, r = 1 + lump * Math.sin(a * lumps); p.push([cx + Math.cos(a) * rx * r, cy + Math.sin(a) * ry * r]); } return p; };
  const starPoly = (cx, cy, r, n = 5, k = 0.45, rot = -Math.PI / 2) => { const p = []; for (let i = 0; i <= n * 2; i++) { const a = rot + i * Math.PI / n, rr = i % 2 ? r * k : r; p.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]); } return p; };
  function sparkle(P, x, y, r, color = 'sky') { const s = starPoly(x, y, r, 4, 0.3, 0); P.fill(s, { color, alpha: 0.95, speed: 6 }); P.path(s, { w: 3.5, overshoot: false, speed: 3 }); }
  function heart(P, x, y, s, color = 'pink') { const h = []; for (let i = 0; i <= 40; i++) { const t = i / 40 * Math.PI * 2; h.push([x + s * 16 * Math.pow(Math.sin(t), 3), y - s * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t))]); } P.fill(h, { color }); P.path(h, { w: 4, overshoot: false }); }
  // a theatre mask (happy or sad)
  function mask(P, x, y, s, color = 'white', happy = true) {
    const m = [[x - 80 * s, y - 70 * s], [x, y - 100 * s], [x + 80 * s, y - 70 * s], [x + 85 * s, y + 10 * s], [x, y + 90 * s], [x - 85 * s, y + 10 * s], [x - 80 * s, y - 70 * s]];
    P.fill(m, { color }); P.path(m, { w: 6, overshoot: false });
    P.curve([[x - 55 * s, y - 20 * s], [x - 35 * s, y - (happy ? 40 : 5) * s], [x - 15 * s, y - 20 * s]], { w: 6 }); P.curve([[x + 15 * s, y - 20 * s], [x + 35 * s, y - (happy ? 40 : 5) * s], [x + 55 * s, y - 20 * s]], { w: 6 });
    P.curve(happy ? [[x - 40 * s, y + 25 * s], [x, y + 60 * s], [x + 40 * s, y + 25 * s]] : [[x - 40 * s, y + 50 * s], [x, y + 20 * s], [x + 40 * s, y + 50 * s]], { w: 6, color: 'red' });
  }
  // a generic open hand (palm toward viewer); flip = -1 mirrors it
  function hand(P, x, y, s = 1, flip = 1, color = 'cream') {
    const X = (dx) => x + dx * s * flip, Y = (dy) => y + dy * s;
    const palm = [[X(-70), Y(0)], [X(70), Y(0)], [X(64), Y(120)], [X(30), Y(170)], [X(-40), Y(170)], [X(-70), Y(110)]];
    P.fill(palm, { color }); P.path([...palm, palm[0]], { w: 6, overshoot: false });
    for (const [dx, h] of [[-52, 130], [-17, 160], [18, 150], [52, 115]]) { const f = [[X(dx - 16), Y(4)], [X(dx - 16), Y(-h)], [X(dx + 16), Y(-h)], [X(dx + 16), Y(4)]]; P.fill(f, { color }); P.path([[X(dx - 16), Y(0)], [X(dx - 16), Y(-h + 10)], [X(dx), Y(-h - 6)], [X(dx + 16), Y(-h + 10)], [X(dx + 16), Y(0)]], { w: 5, overshoot: false }); }
    const th = [[X(-70), Y(60)], [X(-130), Y(10)], [X(-150), Y(30)], [X(-80), Y(120)]]; P.fill(th, { color }); P.path([...th], { w: 5, overshoot: false });
  }
  // the original fruit: a round orange body with lilac swirls
  function fruit(P, cx, cy, r, { sparkles = true } = {}) {
    const body = lumpPoly(cx, cy, r, r * 0.95, 0.05, 6);
    P.path(body, { w: 7, overshoot: false });
    P.curve([[cx - 4, cy - r * 0.92], [cx - 14, cy - r * 1.18], [cx + r * 0.06, cy - r * 1.32], [cx + r * 0.2, cy - r * 1.28]], { w: 8, color: 'brown' });
    const leaf = [[cx - 8, cy - r * 1.0], [cx - r * 0.42, cy - r * 1.34], [cx - r * 0.85, cy - r * 1.18], [cx - r * 0.6, cy - r * 0.98], [cx - 8, cy - r * 1.0]];
    P.curve(leaf, { w: 5.5 });
    P.fill(body, { color: 'orange', alpha: 0.95 });
    P.fill(lumpPoly(cx + r * 0.2, cy + r * 0.25, r * 0.65, r * 0.55, 0.05, 4), { color: 'brown', alpha: 0.22, speed: 6 });
    for (const [dx, dy, s, rot] of [[-0.3, -0.1, 0.32, 0.4], [0.32, 0.3, 0.27, 2.6], [0.3, -0.4, 0.18, 1.5], [-0.26, 0.5, 0.16, 4]]) { const x = cx + dx * r, y = cy + dy * r, rr = s * r; const c = []; for (let i = 0; i <= 34; i++) { const a = rot + i / 34 * 9, q = rr * (i / 34); c.push([x + Math.cos(a) * q, y + Math.sin(a) * q]); } P.curve(c, { w: 7, color: 'lilac' }); }
    P.fill(ellPoly(cx - r * 0.42, cy - r * 0.6, r * 0.2, r * 0.1), { color: 'white', alpha: 0.7 });
    P.fill(leaf.slice(0, 4), { color: 'green', alpha: 0.9 });
    P.fill(ellPoly(cx + r * 0.1, cy + r * 1.05, r * 0.85, r * 0.13), { color: 'rgba(20,25,40,0.3)', alpha: 1, speed: 6 });
    if (sparkles) { sparkle(P, cx - r * 1.15, cy - r * 0.6, 26, 'lilac'); sparkle(P, cx + r * 1.2, cy - r * 0.2, 20, 'gold'); sparkle(P, cx + r * 0.95, cy + r * 0.85, 16, 'sky'); }
  }
  const cl = (v) => Math.max(0, Math.min(1, v));
  const eio = (u) => (u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2), eout = (u) => 1 - Math.pow(1 - u, 3);
  const S = [];

  // 0 intro: the fruit floats, little masks drift up around it
  S.push({ draw: () => {
    const P = pen(2701);
    P.text('Mane Mane no Mi', 500, 400, { size: 96, speed: 3 });
    P.group('fruit'); fruit(P, 500, 770, 190);
    P.group('_m1'); mask(P, 220, 950, 0.45, 'white', true); P.group('_m2'); mask(P, 800, 990, 0.4, 'lilac', false); P.group('_m3'); mask(P, 830, 630, 0.35, 'yellow', true);
    P.group(null); P.stamp('CLONE-CLONE!', 500, 1170, { size: 110, color: 'purple', rot: -0.04 });
    return P;
  }, anim: (g, k) => { if (g === 'fruit') return { ox: 500, oy: 770, y: Math.sin(k * 2.4) * 14, rot: Math.sin(k * 1.8) * 0.05 }; const o = { _m1: 0, _m2: 0.33, _m3: 0.66 }[g]; if (o !== undefined) { const u = (k * 0.35 + o) % 1; return { y: -240 * u, x: Math.sin(k * 3 + o * 6) * 18, alpha: Math.sin(u * Math.PI) }; } return null; }, sfx: [{ f: 0.0, kind: 'swell' }] });

  // 1 a stage with curtains and a spotlight on a big "2"
  S.push({ draw: () => {
    const P = pen(2702);
    const st = [[120, 1000], [880, 1000], [880, 1080], [120, 1080]]; P.fill(st, { color: 'brown' }); P.path([...st, st[0]], { w: 6, overshoot: false });
    P.group('_curL'); const cL = [[110, 560], [300, 560], [250, 760], [300, 1000], [110, 1000]]; P.fill(cL, { color: 'red' }); P.path([...cL, cL[0]], { w: 6, overshoot: false });
    P.group('_curR'); const cR = [[890, 560], [700, 560], [750, 760], [700, 1000], [890, 1000]]; P.fill(cR, { color: 'red' }); P.path([...cR, cR[0]], { w: 6, overshoot: false });
    P.group('_spot'); P.fill([[470, 560], [530, 560], [640, 1000], [360, 1000]], { color: 'yellow', alpha: 0.4 });
    P.group('two'); P.text('2', 500, 920, { size: 300, color: 'navy' });
    P.group(null); P.stamp('PARAMECIA', 500, 440, { size: 120, color: 'navy', rot: -0.04 }); P.stamp('BAROQUE WORKS', 500, 1170, { size: 100, color: 'purple', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => { const v = eout(cl(k / (D * 0.35))); if (g === '_curL') return { ox: 110, oy: 780, sx: 1 - 0.4 * v }; if (g === '_curR') return { ox: 890, oy: 780, sx: 1 - 0.4 * v }; if (g === '_spot') return { alpha: 0.5 + 0.5 * Math.abs(Math.sin(k * 2)) }; if (g === 'two') return { ox: 500, oy: 820, s: 0.6 + 0.4 * v, rot: Math.sin(k * 3) * 0.04 }; return null; }, sfx: [{ f: 0.05, kind: 'whoosh' }] });

  // 2 a right hand pressed to a mirror that glows and saves a face
  S.push({ draw: () => {
    const P = pen(2703);
    P.group('mirror'); const m = ellPoly(600, 740, 220, 280); P.fill(m, { color: 'sky', alpha: 0.6 }); P.path(m, { w: 12, color: 'gold', overshoot: false }); P.text('?', 600, 720, { size: 200, color: 'white' });
    P.group('hand'); hand(P, 360, 900, 1.05, 1);
    const t = [[260, 1060], [380, 1060], [380, 1120], [260, 1120]]; P.fill(t, { color: 'yellow' }); P.path([...t, t[0]], { w: 5, overshoot: false }); P.text('R', 320, 1108, { size: 52, color: 'navy' });
    P.group('_glow'); for (let i = 0; i < 3; i++) P.circle(600, 740, 90 + i * 60, { w: 6, color: 'lilac' });
    P.group(null); P.stamp('RIGHT HAND', 500, 440, { size: 130, color: 'red', rot: -0.04 }); P.stamp('MEMORIZE!', 500, 1180, { size: 110, color: 'purple', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => { if (g === 'hand') { const v = eio(cl(k / (D * 0.3))); return { x: 80 * v + (v >= 1 ? Math.sin(k * 4) * 6 : 0) }; } if (g === '_glow') return { ox: 600, oy: 740, s: 0.8 + 0.3 * ((k * 0.8) % 1), alpha: cl((k - D * 0.3) / (D * 0.1)) * (1 - (k * 0.8) % 1) }; if (g === 'mirror') return { ox: 600, oy: 1020, rot: Math.sin(k * 1.5) * 0.015 }; return null; }, sfx: [{ f: 0.3, kind: 'swell' }] });

  // 3 one mask swaps into a totally different one, with a puff
  S.push({ draw: () => {
    const P = pen(2704);
    P.group('_a'); mask(P, 500, 780, 1.6, 'white', true);
    P.group('_b'); mask(P, 500, 780, 1.6, 'lilac', false); P.fill(ellPoly(500, 600, 120, 40), { color: 'navy' });
    P.group('_puff'); for (const [x, y, r] of [[340, 700, 60], [660, 690, 70], [380, 900, 70], [640, 920, 60], [500, 620, 50]]) { const c = ellPoly(x, y, r, r * 0.8); P.fill(c, { color: 'cream', alpha: 0.9 }); P.path(c, { w: 4, overshoot: false }); }
    P.group(null); P.stamp('PERFECT COPY', 500, 440, { size: 120, color: 'purple', rot: -0.04 }); P.stamp('BODY + VOICE', 500, 1170, { size: 110, color: 'navy', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => { const t = D * 0.45; const p = cl(1 - Math.abs(k - t) / (D * 0.12)); if (g === '_a') return { alpha: k < t ? 1 : 0, ox: 500, oy: 780, rot: Math.sin(k * 2) * 0.04 }; if (g === '_b') return { alpha: k < t ? 0 : 1, ox: 500, oy: 780, rot: Math.sin(k * 2) * 0.04 }; if (g === '_puff') return { ox: 500, oy: 780, alpha: p, s: 0.6 + 0.6 * p }; return null; }, sfx: [{ f: 0.42, kind: 'boing' }] });

  // 4 a left hand with a looping arrow back to the start
  S.push({ draw: () => {
    const P = pen(2705);
    P.group('hand'); hand(P, 640, 860, 1.05, -1);
    const t = [[580, 1060], [700, 1060], [700, 1120], [580, 1120]]; P.fill(t, { color: 'sky' }); P.path([...t, t[0]], { w: 5, overshoot: false }); P.text('L', 640, 1108, { size: 52, color: 'navy' });
    P.group('_arrow'); P.curve([[330, 960], [180, 860], [200, 640], [360, 600], [440, 680]], { w: 12, color: 'green' }); P.fill([[420, 640], [470, 700], [400, 720]], { color: 'green' });
    P.group(null); P.stamp('LEFT HAND', 500, 440, { size: 130, color: 'blue', rot: -0.04 }); P.stamp('BACK TO ME!', 500, 1180, { size: 110, color: 'green', rot: 0.03 });
    return P;
  }, anim: (g, k) => g === 'hand' ? { ox: 640, oy: 900, rot: Math.sin(k * 3) * 0.08 } : g === '_arrow' ? { ox: 310, oy: 780, rot: Math.sin(k * 2) * 0.1, alpha: 0.6 + 0.4 * Math.abs(Math.sin(k * 2)) } : null, sfx: [{ f: 0.2, kind: 'whoosh' }] });

  // 5 a dumbbell and a fruit, both crossed out; a mask stays
  S.push({ draw: () => {
    const P = pen(2706);
    P.group('db'); P.line(180, 720, 420, 720, { w: 16, color: 'gray' }); for (const x of [190, 410]) { const b = [[x - 30, 640], [x + 30, 640], [x + 30, 800], [x - 30, 800]]; P.fill(b, { color: 'graphite' }); P.path([...b, b[0]], { w: 5, overshoot: false }); }
    P.group('fr'); const f = ellPoly(700, 730, 90, 85); P.fill(f, { color: 'red' }); P.path(f, { w: 6, overshoot: false }); P.curve([[700, 645], [710, 610], [740, 600]], { w: 6, color: 'brown' });
    P.group('_x'); P.line(160, 620, 440, 830, { w: 14, color: 'red' }); P.line(440, 620, 160, 830, { w: 14, color: 'red' }); P.line(580, 620, 820, 840, { w: 14, color: 'red' }); P.line(820, 620, 580, 840, { w: 14, color: 'red' });
    P.group('m'); mask(P, 500, 980, 0.6, 'white', true);
    P.group(null); P.stamp('LOOKS ONLY', 500, 440, { size: 130, color: 'red', rot: -0.04 }); P.stamp('NO POWERS COPIED', 500, 1180, { size: 76, color: 'navy', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => { if (g === '_x') { const v = cl((k - D * 0.3) / (D * 0.1)); return { ox: 500, oy: 730, alpha: v, s: 1.4 - 0.4 * eout(v) }; } if (g === 'db') return { ox: 300, oy: 720, y: -Math.abs(Math.sin(k * 3)) * 20 }; if (g === 'fr') return { ox: 700, oy: 730, rot: Math.sin(k * 3) * 0.08 }; if (g === 'm') return { ox: 500, oy: 980, rot: Math.sin(k * 2.5) * 0.06 }; return null; }, sfx: [{ f: 0.3, kind: 'thud' }] });

  // 6 a crown on a cushion in the desert, a pointing finger accusing it
  S.push({ draw: () => {
    const P = pen(2707);
    P.curve([[80, 1000], [300, 960], [520, 1010], [720, 960], [940, 1000]], { w: 6, color: 'brown' });
    P.fill([[100, 1000], [220, 820], [340, 1000]], { color: 'yellow', alpha: 0.7 }); P.path([[100, 1000], [220, 820], [340, 1000]], { w: 5 });
    P.group('_sun'); P.fill(ellPoly(800, 640, 70, 70), { color: 'orange', alpha: 0.85 });
    P.group('crown'); const cu = [[400, 960], [600, 960], [620, 1010], [380, 1010]]; P.fill(cu, { color: 'purple' }); P.path([...cu, cu[0]], { w: 5, overshoot: false });
    const cr = [[410, 940], [400, 790], [450, 860], [500, 770], [550, 860], [600, 790], [590, 940]]; P.fill(cr, { color: 'gold' }); P.path([...cr, cr[0]], { w: 6, overshoot: false }); for (const x of [450, 500, 550]) P.fill(ellPoly(x, 905, 14, 14), { color: 'red' });
    P.group('_mask'); mask(P, 680, 850, 0.45, 'white', false);
    P.group(null); P.stamp('THE KING?', 500, 440, { size: 130, color: 'gold', rot: -0.04 }); P.stamp('STIRS UP ANGER', 500, 1170, { size: 100, color: 'red', rot: 0.03 });
    return P;
  }, anim: (g, k) => g === 'crown' ? { ox: 500, oy: 1000, y: -Math.abs(Math.sin(k * 2)) * 12, rot: Math.sin(k * 2) * 0.03 } : g === '_sun' ? { ox: 800, oy: 640, s: 1 + 0.05 * Math.sin(k * 3) } : g === '_mask' ? { ox: 680, oy: 850, x: Math.sin(k * 2.2) * 60, rot: Math.sin(k * 4) * 0.12 } : null, sfx: [{ f: 0.15, kind: 'clink' }] });

  // 7 two hands meeting in a handshake, hearts popping
  S.push({ draw: () => {
    const P = pen(2708);
    P.group('_l'); hand(P, 300, 820, 0.8, 1, 'cream'); P.fill([[160, 860], [240, 860], [240, 1000], [160, 1000]], { color: 'blue' });
    P.group('_r'); hand(P, 700, 820, 0.8, -1, 'cream'); P.fill([[760, 860], [840, 860], [840, 1000], [760, 1000]], { color: 'pink' });
    P.group('_h'); heart(P, 500, 640, 3, 'red'); heart(P, 380, 560, 1.6, 'pink'); heart(P, 620, 560, 1.6, 'pink');
    P.group(null); P.stamp('NEW FRIENDS', 500, 440, { size: 120, color: 'green', rot: -0.04 }); P.stamp('NOW SAVING THEM', 500, 1170, { size: 80, color: 'navy', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => { const v = eio(cl(k / (D * 0.35))); if (g === '_l') return { x: 70 * v, y: v >= 1 ? Math.sin(k * 8) * 6 : 0 }; if (g === '_r') return { x: -70 * v, y: v >= 1 ? Math.sin(k * 8) * 6 : 0 }; if (g === '_h') { const a = cl((k - D * 0.35) / (D * 0.1)); return { ox: 500, oy: 620, alpha: a, s: 0.6 + 0.4 * a + 0.05 * Math.sin(k * 6), y: -10 * Math.sin(k * 2) }; } return null; }, sfx: [{ f: 0.35, kind: 'beat' }] });

  // 8 a warden cap on a stone wall with a swinging ring of keys
  S.push({ draw: () => {
    const P = pen(2709);
    for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) P.rect(140 + c * 190 + (r % 2) * 90, 560 + r * 120, 170, 100, { w: 4, color: 'gray' });
    P.group('cap'); const cp = [[300, 820], [320, 720], [400, 680], [500, 690], [560, 740], [580, 820]]; P.fill(cp, { color: 'graphite' }); P.path([...cp, cp[0]], { w: 6, overshoot: false });
    P.fill([[290, 820], [590, 820], [600, 850], [280, 850]], { color: 'red' }); P.fill([[260, 850], [500, 850], [470, 890], [250, 880]], { color: 'graphite' }); P.fill(ellPoly(440, 760, 26, 26), { color: 'gold' });
    P.group('keys'); P.line(720, 600, 720, 760, { w: 6, color: 'graphite' }); P.circle(720, 800, 44, { w: 10, color: 'gold' });
    for (let i = 0; i < 5; i++) { const a = 1.1 + i * 0.25, x = 720 + Math.cos(a) * 44, y = 800 + Math.sin(a) * 44; P.line(x, y, x + Math.cos(a) * 110, y + Math.sin(a) * 110, { w: 10, color: 'gold' }); }
    P.group(null); P.stamp('IMPEL DOWN', 500, 440, { size: 130, color: 'navy', rot: -0.04 }); P.stamp('FAKE WARDEN', 500, 1170, { size: 120, color: 'red', rot: 0.03 });
    return P;
  }, anim: (g, k) => g === 'keys' ? { ox: 720, oy: 600, rot: Math.sin(k * 3) * 0.25 } : g === 'cap' ? { ox: 440, oy: 850, rot: Math.sin(k * 1.6) * 0.03 } : null, sfx: [{ f: 0.1, kind: 'clink' }, { f: 0.5, kind: 'clink' }] });

  // 9 two giant gates swing open, light pours through, a little ship sails out
  S.push({ draw: () => {
    const P = pen(2710);
    P.group('_light'); P.fill([[470, 560], [530, 560], [800, 1080], [200, 1080]], { color: 'yellow', alpha: 0.5 });
    P.group('_ship'); const h = [[440, 1000], [560, 1000], [540, 1040], [460, 1040]]; P.fill(h, { color: 'brown' }); P.path([...h, h[0]], { w: 5, overshoot: false }); P.line(500, 1000, 500, 900, { w: 6, color: 'brown' }); P.fill([[504, 910], [560, 980], [504, 980]], { color: 'cream' });
    P.group('_gL'); const gl = [[130, 560], [500, 560], [500, 1080], [130, 1080]]; P.fill(gl, { color: 'gray' }); P.path([...gl, gl[0]], { w: 7, overshoot: false }); for (const y of [650, 800, 950]) P.line(130, y, 500, y, { w: 8, color: 'graphite' });
    P.group('_gR'); const gr = [[500, 560], [870, 560], [870, 1080], [500, 1080]]; P.fill(gr, { color: 'gray' }); P.path([...gr, gr[0]], { w: 7, overshoot: false }); for (const y of [650, 800, 950]) P.line(500, y, 870, y, { w: 8, color: 'graphite' });
    P.group(null); P.stamp('GATES OPEN', 500, 440, { size: 130, color: 'gold', rot: -0.04 }); P.stamp('ESCAPE!', 500, 1170, { size: 130, color: 'green', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => { const v = eio(cl((k - D * 0.15) / (D * 0.4))); if (g === '_gL') return { ox: 130, oy: 820, sx: 1 - 0.8 * v }; if (g === '_gR') return { ox: 870, oy: 820, sx: 1 - 0.8 * v }; if (g === '_light') return { alpha: v }; if (g === '_ship') { const u = eio(cl((k - D * 0.5) / (D * 0.45))); return { ox: 500, oy: 1040, y: -140 * u, s: 1 - 0.7 * u, rot: Math.sin(k * 4) * 0.06 }; } return null; }, sfx: [{ f: 0.15, kind: 'thud' }, { f: 0.5, kind: 'whoosh' }] });

  // 10 behind prison bars: a disco ball, a crown and confetti
  S.push({ draw: () => {
    const P = pen(2711);
    P.group('_conf'); const cols = ['red', 'blue', 'gold', 'green', 'pink', 'purple']; for (let i = 0; i < 22; i++) { const x = 180 + (i * 137) % 640, y = 560 + (i * 211) % 480; P.fill([[x, y], [x + 24, y + 6], [x + 18, y + 20], [x - 6, y + 14]], { color: cols[i % 6] }); }
    P.group('ball'); P.line(500, 540, 500, 620, { w: 5, color: 'gray' }); const b = ellPoly(500, 720, 100, 100); P.fill(b, { color: 'lilac' }); P.path(b, { w: 6, overshoot: false }); for (let i = -2; i <= 2; i++) { P.line(410, 720 + i * 36, 590, 720 + i * 36, { w: 3, color: 'white' }); P.line(500 + i * 36, 625, 500 + i * 36, 815, { w: 3, color: 'white' }); }
    P.group('crown'); const cr = [[420, 990], [410, 880], [460, 930], [500, 860], [540, 930], [590, 880], [580, 990]]; P.fill(cr, { color: 'gold' }); P.path([...cr, cr[0]], { w: 6, overshoot: false });
    P.group(null); for (const x of [150, 290, 710, 850]) { P.fill([[x - 14, 540], [x + 14, 540], [x + 14, 1080], [x - 14, 1080]], { color: 'graphite' }); }
    P.stamp('QUEEN!', 500, 440, { size: 140, color: 'pink', rot: -0.04 }); P.stamp('PARTY PARADISE', 500, 1170, { size: 100, color: 'purple', rot: 0.03 });
    return P;
  }, anim: (g, k) => g === 'ball' ? { ox: 500, oy: 540, rot: Math.sin(k * 2) * 0.08 } : g === 'crown' ? { ox: 500, oy: 990, y: -Math.abs(Math.sin(k * 3)) * 18 } : g === '_conf' ? { y: (k * 70) % 140 - 40, x: Math.sin(k * 2) * 20 } : null, sfx: [{ f: 0.1, kind: 'beat' }, { f: 0.5, kind: 'swell' }] });

  // 11 outro
  S.push({ draw: () => {
    const P = pen(2712);
    P.group('fruit'); fruit(P, 360, 720, 170);
    P.group('q'); P.stamp('?', 770, 650, { size: 380, color: 'purple', rot: 0.12 });
    P.group(null);
    P.stamp('WHICH FRUIT NEXT?', 480, 1030, { size: 80, color: 'navy', rot: -0.03 });
    P.stamp('COMMENT!', 480, 1160, { size: 76, color: 'red', rot: 0.04 });
    return P;
  }, anim: (g, k) => g === 'fruit' ? { ox: 360, oy: 720, y: Math.sin(k * 3) * 14, rot: Math.sin(k * 2) * 0.06 } : g === 'q' ? { ox: 770, oy: 760, rot: Math.sin(k * 5) * 0.12 } : null, sfx: [] });

  globalThis.FRUIT_SCENES = S;
})();
