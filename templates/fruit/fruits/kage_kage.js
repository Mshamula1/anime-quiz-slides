// Devil Fruit Files #21: Kage Kage no Mi. One sketch per narration line (same order as kage_kage.json).
// Original drawings: an original round dark-purple fruit with grey crescent marks (colour nod only, no official pattern or shape),
// a crown, giant scissors and a shadow, a mirror and a sun, a stitched rag doll, a salt shaker, bats, a haunted ship, a moon,
// a ten-minute clock, shadow wisps flying home, a throne. No characters, no official designs.
(function () {
  const { pen, ellPoly } = globalThis.Sketch;
  const lumpPoly = (cx, cy, rx, ry, lump = 0.05, lumps = 6, rot = 0.3) => { const p = []; for (let i = 0; i <= 72; i++) { const a = rot + i / 72 * Math.PI * 2, r = 1 + lump * Math.sin(a * lumps); p.push([cx + Math.cos(a) * rx * r, cy + Math.sin(a) * ry * r]); } return p; };
  const starPoly = (cx, cy, r, n = 5, k = 0.45, rot = -Math.PI / 2) => { const p = []; for (let i = 0; i <= n * 2; i++) { const a = rot + i * Math.PI / n, rr = i % 2 ? r * k : r; p.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]); } return p; };
  function sparkle(P, x, y, r, color = 'lilac') { const s = starPoly(x, y, r, 4, 0.3, 0); P.fill(s, { color, alpha: 0.95, speed: 6 }); P.path(s, { w: 3.5, overshoot: false, speed: 3 }); }
  const SHADOW = 'rgba(30,25,50,0.85)';
  // a generic flat shadow blob shaped like a little person-silhouette blob (no character)
  function blob(P, cx, cy, s = 1, color = SHADOW) {
    const b = [[cx - 40 * s, cy + 90 * s], [cx - 45 * s, cy], [cx - 25 * s, cy - 40 * s], [cx - 30 * s, cy - 80 * s], [cx, cy - 105 * s], [cx + 30 * s, cy - 80 * s], [cx + 25 * s, cy - 40 * s], [cx + 45 * s, cy], [cx + 40 * s, cy + 90 * s]];
    P.fill(b, { color }); P.path(b, { w: 4, overshoot: false, color: 'purple' });
    P.fill(ellPoly(cx - 12 * s, cy - 75 * s, 6 * s, 8 * s), { color: 'white' }); P.fill(ellPoly(cx + 12 * s, cy - 75 * s, 6 * s, 8 * s), { color: 'white' });
  }
  function bat(P, x, y, s = 1, color = 'purple') { P.fill([[x - 50 * s, y], [x - 25 * s, y - 22 * s], [x - 12 * s, y - 6 * s], [x, y - 18 * s], [x + 12 * s, y - 6 * s], [x + 25 * s, y - 22 * s], [x + 50 * s, y], [x + 25 * s, y - 4 * s], [x, y + 10 * s], [x - 25 * s, y - 4 * s]], { color }); P.path([[x - 50 * s, y], [x - 25 * s, y - 22 * s], [x - 12 * s, y - 6 * s], [x, y - 18 * s], [x + 12 * s, y - 6 * s], [x + 25 * s, y - 22 * s], [x + 50 * s, y]], { w: 4, overshoot: false }); }
  // the original fruit: round dark-purple body with grey crescent marks
  function fruit(P, cx, cy, r, { sparkles = true } = {}) {
    const body = lumpPoly(cx, cy, r, r * 0.96, 0.05, 5);
    P.path(body, { w: 7, overshoot: false });
    P.curve([[cx + 4, cy - r * 0.92], [cx + 16, cy - r * 1.18], [cx - r * 0.05, cy - r * 1.32], [cx - r * 0.22, cy - r * 1.26]], { w: 8, color: 'graphite' });
    const leaf = [[cx + 8, cy - r * 1.0], [cx + r * 0.42, cy - r * 1.34], [cx + r * 0.85, cy - r * 1.18], [cx + r * 0.6, cy - r * 0.98], [cx + 8, cy - r * 1.0]];
    P.curve(leaf, { w: 5.5 });
    P.fill(body, { color: 'purple', alpha: 0.98 });
    P.fill(lumpPoly(cx + r * 0.2, cy + r * 0.25, r * 0.65, r * 0.55, 0.05, 4), { color: 'navy', alpha: 0.45, speed: 6 });
    for (const [dx, dy, s] of [[-0.35, -0.15, 0.32], [0.3, 0.3, 0.28], [0.25, -0.4, 0.2]]) { const x = cx + dx * r, y = cy + dy * r, rr = s * r; const c = []; for (let i = 0; i <= 20; i++) { const a = -0.6 + i / 20 * 3.6; c.push([x + Math.cos(a) * rr, y + Math.sin(a) * rr]); } P.curve(c, { w: 7, color: 'gray' }); }
    P.fill(ellPoly(cx - r * 0.42, cy - r * 0.6, r * 0.2, r * 0.1), { color: 'white', alpha: 0.6 });
    P.fill(leaf.slice(0, 4), { color: 'green', alpha: 0.9 });
    P.fill(ellPoly(cx + r * 0.1, cy + r * 1.05, r * 0.85, r * 0.13), { color: 'rgba(20,25,40,0.3)', alpha: 1, speed: 6 });
    if (sparkles) { sparkle(P, cx - r * 1.15, cy - r * 0.6, 26, 'lilac'); sparkle(P, cx + r * 1.2, cy - r * 0.2, 20, 'gray'); sparkle(P, cx + r * 0.95, cy + r * 0.85, 16, 'lilac'); }
  }
  const cl = (v) => Math.max(0, Math.min(1, v));
  const eio = (u) => (u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2), eout = (u) => 1 - Math.pow(1 - u, 3);
  const S = [];

  // 0 intro: the fruit floats, its shadow stretches and wobbles on its own
  S.push({ draw: () => {
    const P = pen(901);
    P.text('Kage Kage no Mi', 500, 400, { size: 96, speed: 3 });
    P.group('_shadow'); P.fill(lumpPoly(560, 1040, 260, 50, 0.08, 5), { color: SHADOW, alpha: 0.6 });
    P.group('fruit'); fruit(P, 500, 760, 190);
    P.group(null); P.stamp('SNIP!', 500, 1170, { size: 110, color: 'purple', rot: -0.04 });
    return P;
  }, anim: (g, k) => g === 'fruit' ? { ox: 500, oy: 760, y: Math.sin(k * 2.4) * 14, rot: Math.sin(k * 1.8) * 0.05 } : g === '_shadow' ? { ox: 500, oy: 1040, sx: 1 + 0.12 * Math.sin(k * 2.6), x: Math.sin(k * 1.3) * 30 } : null, sfx: [{ f: 0.0, kind: 'swell' }] });

  // 1 a tilted crown and a pirate flag with crossed bones
  S.push({ draw: () => {
    const P = pen(902);
    P.group('flag'); P.line(260, 560, 260, 1060, { w: 12, color: 'brown' });
    const fl = [[270, 580], [560, 600], [540, 780], [270, 760]]; P.fill(fl, { color: 'graphite' }); P.path([...fl, fl[0]], { w: 6, overshoot: false });
    P.line(340, 640, 480, 720, { w: 9, color: 'white' }); P.line(480, 640, 340, 720, { w: 9, color: 'white' });
    P.group('crown'); const cr = [[580, 980], [840, 980], [870, 820], [790, 890], [710, 790], [630, 890], [550, 820]]; P.fill(cr, { color: 'gold' }); P.path([...cr, cr[0]], { w: 7, overshoot: false }); for (const x of [640, 710, 780]) P.fill(ellPoly(x, 945, 14, 14), { color: 'red' });
    P.group('_sp'); sparkle(P, 900, 760, 26, 'gold'); sparkle(P, 520, 880, 20, 'gold');
    P.group(null); P.stamp('PARAMECIA', 500, 440, { size: 120, color: 'navy', rot: -0.04 }); P.stamp('EX-WARLORD', 500, 1170, { size: 96, color: 'purple', rot: 0.03 });
    return P;
  }, anim: (g, k) => g === 'flag' ? { ox: 260, oy: 1060, rot: Math.sin(k * 2) * 0.03, sx: 1 + 0.03 * Math.sin(k * 5) } : g === 'crown' ? { ox: 710, oy: 980, rot: Math.sin(k * 2.2) * 0.08, y: -Math.abs(Math.sin(k * 2.2)) * 14 } : g === '_sp' ? { alpha: 0.4 + 0.6 * Math.abs(Math.sin(k * 4)) } : null, sfx: [{ f: 0.15, kind: 'clink' }] });

  // 2 giant scissors snip a shadow off the ground; the shadow peels up
  S.push({ draw: () => {
    const P = pen(903);
    P.line(80, 1060, 920, 1060, { w: 6, color: 'graphite' });
    P.group('shadow'); blob(P, 330, 940, 1.1);
    P.group('bladeA'); P.fill([[620, 930], [900, 700], [915, 715], [640, 950]], { color: 'gray' }); P.path([[620, 930], [900, 700], [915, 715], [640, 950], [620, 930]], { w: 6, overshoot: false }); P.circle(585, 980, 40, { w: 10, color: 'red' });
    P.group('bladeB'); P.fill([[620, 950], [900, 1040], [895, 1060], [630, 970]], { color: 'gray' }); P.path([[620, 950], [900, 1040], [895, 1060], [630, 970], [620, 950]], { w: 6, overshoot: false }); P.circle(560, 1020, 40, { w: 10, color: 'red' });
    P.group(null); P.stamp('SCISSORS', 500, 440, { size: 124, color: 'red', rot: -0.04 }); P.stamp('SNIP!', 760, 1170, { size: 100, color: 'purple', rot: 0.05 });
    return P;
  }, anim: (g, k, D) => { const c = Math.abs(Math.sin(k * 4)); if (g === 'bladeA') return { ox: 625, oy: 945, rot: 0.15 * c }; if (g === 'bladeB') return { ox: 625, oy: 955, rot: -0.15 * c }; if (g === 'shadow') { const u = eio(cl((k - D * 0.3) / (D * 0.6))); return { ox: 330, oy: 1030, y: -120 * u, rot: -0.15 * u, x: Math.sin(k * 3) * 8 * u }; } return null; }, sfx: [{ f: 0.1, kind: 'zip' }, { f: 0.3, kind: 'zip' }] });

  // 3 a mirror showing nothing; a sun rising, a little shadowless flower fading
  S.push({ draw: () => {
    const P = pen(904);
    const fr = [[160, 560], [460, 560], [460, 1000], [160, 1000]]; P.fill(fr, { color: 'brown' }); P.path([...fr, fr[0]], { w: 7, overshoot: false });
    P.fill([[190, 590], [430, 590], [430, 970], [190, 970]], { color: 'sky', alpha: 0.8 }); P.line(220, 640, 290, 710, { w: 6, color: 'white' }); P.line(230, 700, 260, 730, { w: 6, color: 'white' });
    P.stamp('?', 310, 790, { size: 160, color: 'navy', rot: 0.05 });
    P.group('sun'); P.fill(ellPoly(740, 760, 110, 110), { color: 'yellow' }); P.circle(740, 760, 110, { w: 6 }); for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; P.line(740 + Math.cos(a) * 130, 760 + Math.sin(a) * 130, 740 + Math.cos(a) * 175, 760 + Math.sin(a) * 175, { w: 6, color: 'orange' }); }
    P.group('zz'); P.stamp('Zzz', 740, 1010, { size: 70, color: 'lilac', rot: -0.1 });
    P.group(null); P.stamp('NO REFLECTION', 500, 440, { size: 96, color: 'navy', rot: -0.04 }); P.stamp('SUN = POOF!', 500, 1170, { size: 92, color: 'orange', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => g === 'sun' ? { ox: 740, oy: 760, y: 140 - 140 * eio(cl(k / (D * 0.6))), rot: k * 0.3 } : g === 'zz' ? { y: -Math.abs(Math.sin(k * 2)) * 20, alpha: 1 - cl((k - D * 0.4) / (D * 0.3)) } : null, sfx: [{ f: 0.4, kind: 'swell' }] });

  // 4 a stitched rag doll on a lab table, a shadow wisp diving into it
  S.push({ draw: () => {
    const P = pen(905);
    const tb = [[150, 960], [850, 960], [850, 1000], [150, 1000]]; P.fill(tb, { color: 'brown' }); P.path([...tb, tb[0]], { w: 6, overshoot: false }); P.line(200, 1000, 200, 1080, { w: 10, color: 'brown' }); P.line(800, 1000, 800, 1080, { w: 10, color: 'brown' });
    P.group('doll');
    P.fill(ellPoly(500, 720, 80, 80), { color: 'green', alpha: 0.6 }); P.circle(500, 720, 80, { w: 6 });
    P.line(440, 690, 470, 700, { w: 5 }); P.line(440, 700, 470, 690, { w: 5 }); P.circle(540, 700, 14, { w: 5 }); for (let i = 0; i < 4; i++) P.line(470 + i * 20, 750, 470 + i * 20, 765, { w: 4 }); P.line(460, 757, 540, 757, { w: 4 });
    const bd = [[430, 800], [570, 800], [600, 950], [400, 950]]; P.fill(bd, { color: 'lilac' }); P.path([...bd, bd[0]], { w: 6, overshoot: false }); for (let i = 0; i < 5; i++) P.line(480 + i * 10, 820 + i * 25, 500 + i * 10, 830 + i * 25, { w: 4 });
    P.group('wisp'); blob(P, 790, 620, 0.6);
    P.group(null); P.stamp('ZOMBIE MAKER', 500, 440, { size: 104, color: 'green', rot: -0.04 }); P.stamp('IT MOVES!', 500, 1170, { size: 96, color: 'purple', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => { if (g === 'wisp') { const u = eio(cl(k / (D * 0.5))); return { x: -290 * u, y: 120 * u, s: 1 - 0.6 * u, alpha: 1 - cl((k - D * 0.45) / (D * 0.1)), ox: 790, oy: 620 }; } if (g === 'doll') { const on = cl((k - D * 0.55) / (D * 0.1)); return { ox: 500, oy: 950, rot: on * Math.sin(k * 6) * 0.08, y: -on * Math.abs(Math.sin(k * 6)) * 20 }; } return null; }, sfx: [{ f: 0.05, kind: 'whoosh' }, { f: 0.6, kind: 'boing' }] });

  // 5 a salt shaker pouring; a shadow wisp pops out and flies off
  S.push({ draw: () => {
    const P = pen(906);
    P.group('shaker');
    const sh = [[260, 640], [400, 640], [420, 900], [240, 900]]; P.fill(sh, { color: 'white' }); P.path([...sh, sh[0]], { w: 7, overshoot: false });
    const cap = [[255, 580], [405, 580], [400, 640], [260, 640]]; P.fill(cap, { color: 'gray' }); P.path([...cap, cap[0]], { w: 6, overshoot: false }); P.stamp('SALT', 330, 780, { size: 54, color: 'navy', rot: 0 });
    P.group('_grains'); for (let i = 0; i < 10; i++) P.fill(ellPoly(450 + (i % 4) * 22, 560 + Math.floor(i / 4) * 30 + (i % 2) * 10, 6, 6), { color: 'white' });
    P.group('wisp'); blob(P, 680, 900, 0.75);
    P.group(null); P.stamp('THE CURE', 500, 440, { size: 124, color: 'blue', rot: -0.04 }); P.stamp('POP!', 760, 1170, { size: 110, color: 'red', rot: 0.05 });
    return P;
  }, anim: (g, k, D) => { if (g === 'shaker') return { ox: 330, oy: 900, rot: 0.6 + 0.12 * Math.sin(k * 8) }; if (g === '_grains') return { x: 160 + ((k * 1.5) % 1) * 60, y: 280 * ((k * 1.5) % 1), alpha: 1 - ((k * 1.5) % 1) * 0.5 }; if (g === 'wisp') { const u = eio(cl((k - D * 0.4) / (D * 0.5))); return { x: 400 * u, y: -500 * u, rot: 0.5 * u }; } return null; }, sfx: [{ f: 0.1, kind: 'clink' }, { f: 0.45, kind: 'boing' }] });

  // 6 a big shadow figure bursts into a swarm of bats
  S.push({ draw: () => {
    const P = pen(907);
    P.group('big'); blob(P, 500, 860, 1.9);
    P.group('bats'); for (const [x, y, s] of [[260, 620, 1], [740, 600, 1.1], [180, 820, 0.8], [820, 820, 0.9], [330, 1000, 0.8], [690, 1000, 0.9], [500, 560, 0.7]]) bat(P, x, y, s);
    P.group(null); P.stamp('DOPPELMAN', 500, 440, { size: 120, color: 'purple', rot: -0.04 }); P.stamp('BAT SWARM!', 500, 1170, { size: 96, color: 'navy', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => { const u = eout(cl((k - D * 0.35) / (D * 0.3))); if (g === 'big') return { ox: 500, oy: 1030, s: 1 - 0.9 * u, alpha: 1 - u }; if (g === 'bats') return { ox: 500, oy: 800, s: 0.2 + 0.8 * u + 0.03 * Math.sin(k * 9), alpha: u, y: Math.sin(k * 8) * 8 * u }; return null; }, sfx: [{ f: 0.35, kind: 'flap' }, { f: 0.55, kind: 'flap' }] });

  // 7 a haunted ship under the moon, a huge shadow bulging out of the sea of shadows
  S.push({ draw: () => {
    const P = pen(908);
    P.group('moon'); P.fill(ellPoly(800, 600, 70, 70), { color: 'cream' }); P.circle(800, 600, 70, { w: 5 });
    P.curve([[40, 1080], [250, 1050], [500, 1090], [750, 1050], [960, 1080]], { w: 6, color: 'blue' });
    const hull = [[120, 960], [560, 960], [510, 1070], [170, 1070]]; P.fill(hull, { color: 'brown' }); P.path([...hull, hull[0]], { w: 7, overshoot: false }); P.line(340, 960, 340, 720, { w: 10, color: 'brown' }); const sail = [[260, 740], [420, 740], [430, 900], [250, 900]]; P.fill(sail, { color: 'cream', alpha: 0.8 }); P.path([...sail, sail[0]], { w: 5, overshoot: false });
    P.group('_wisps'); for (const [x, y] of [[700, 980], [780, 1020], [860, 960], [640, 1030]]) P.fill(lumpPoly(x, y, 30, 22, 0.1, 4), { color: SHADOW });
    P.group('giant'); blob(P, 740, 870, 1.6);
    P.group(null); P.stamp('1,000 SHADOWS', 500, 440, { size: 100, color: 'purple', rot: -0.04 }); P.stamp('GIANT!', 500, 1170, { size: 110, color: 'red', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => { if (g === 'giant') { const u = eio(cl(k / (D * 0.7))); return { ox: 740, oy: 1020, s: 0.5 + 0.6 * u }; } if (g === '_wisps') { const u = (k * 0.8) % 1; return { ox: 740, oy: 1000, x: 0, y: -40 * u, s: 1 - 0.5 * u, alpha: 1 - u }; } if (g === 'moon') return { alpha: 0.7 + 0.3 * Math.abs(Math.sin(k * 2)) }; return null; }, sfx: [{ f: 0.1, kind: 'swell' }, { f: 0.6, kind: 'thud' }] });

  // 8 a stopwatch counting ten minutes, a fist growing bigger and blue
  S.push({ draw: () => {
    const P = pen(909);
    P.group('watch'); P.fill(ellPoly(300, 800, 150, 150), { color: 'cream' }); P.circle(300, 800, 150, { w: 7 }); P.line(300, 650, 300, 610, { w: 10 }); P.rect(275, 590, 50, 20, { w: 6 });
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; P.line(300 + Math.cos(a) * 125, 800 + Math.sin(a) * 125, 300 + Math.cos(a) * 140, 800 + Math.sin(a) * 140, { w: 4 }); }
    P.stamp('10', 300, 880, { size: 60, color: 'red', rot: 0 });
    P.group('hand'); P.line(300, 800, 300, 690, { w: 8, color: 'red' });
    P.group('fist'); const f = lumpPoly(720, 820, 140, 110, 0.08, 4); P.fill(f, { color: 'blue', alpha: 0.85 }); P.path(f, { w: 7, overshoot: false }); for (let i = 0; i < 3; i++) P.line(650 + i * 60, 740, 650 + i * 60, 800, { w: 5 });
    P.group('_sp'); sparkle(P, 880, 640, 26, 'lilac'); sparkle(P, 560, 980, 22, 'lilac');
    P.group(null); P.stamp('100 SHADOWS', 500, 440, { size: 110, color: 'navy', rot: -0.04 }); P.stamp('NIGHTMARE MODE', 500, 1170, { size: 84, color: 'purple', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => g === 'hand' ? { ox: 300, oy: 800, rot: (k / D) * Math.PI * 2 } : g === 'fist' ? { ox: 720, oy: 820, s: 0.7 + 0.35 * eio(cl(k / (D * 0.6))) + 0.03 * Math.sin(k * 7) } : g === '_sp' ? { alpha: 0.4 + 0.6 * Math.abs(Math.sin(k * 4)) } : null, sfx: [{ f: 0.1, kind: 'beat' }, { f: 0.5, kind: 'swell' }] });

  // 9 a burst: shadow wisps fly out in every direction toward the dawn
  S.push({ draw: () => {
    const P = pen(910);
    P.fill(ellPoly(500, 1080, 260, 90), { color: 'orange', alpha: 0.6 }); P.curve([[60, 1060], [500, 1050], [940, 1060]], { w: 6, color: 'orange' });
    P.group('_boom'); const b = starPoly(500, 800, 170, 12, 0.6); P.fill(b, { color: 'yellow' }); P.path(b, { w: 6, overshoot: false });
    P.group('w1'); blob(P, 500, 800, 0.45); P.group('w2'); blob(P, 500, 800, 0.45); P.group('w3'); blob(P, 500, 800, 0.45); P.group('w4'); blob(P, 500, 800, 0.45); P.group('w5'); blob(P, 500, 800, 0.45);
    P.group(null); P.stamp('SET FREE!', 500, 440, { size: 130, color: 'orange', rot: -0.04 }); P.stamp('GO HOME!', 500, 1170, { size: 100, color: 'navy', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => { const u = eout(cl((k - D * 0.15) / (D * 0.75))); const dirs = { w1: [-1, -0.6], w2: [1, -0.7], w3: [-1, 0.5], w4: [1, 0.4], w5: [0.1, -1.6] }; if (dirs[g]) return { x: dirs[g][0] * 700 * u, y: dirs[g][1] * 600 * u, rot: dirs[g][0] * 0.4 * u }; if (g === '_boom') { const v = cl(k / (D * 0.2)); return { ox: 500, oy: 800, s: 0.3 + 0.8 * eout(v) + 0.04 * Math.sin(k * 10) }; } return null; }, sfx: [{ f: 0.05, kind: 'thud' }, { f: 0.2, kind: 'whoosh' }] });

  // 10 a spooky throne with a little crown, zombie hands rising from the ground
  S.push({ draw: () => {
    const P = pen(911);
    P.group('throne');
    const back = [[400, 560], [600, 560], [620, 900], [380, 900]]; P.fill(back, { color: 'purple' }); P.path([...back, back[0]], { w: 7, overshoot: false });
    const seat = [[360, 900], [640, 900], [640, 960], [360, 960]]; P.fill(seat, { color: 'red' }); P.path([...seat, seat[0]], { w: 6, overshoot: false }); P.line(380, 960, 380, 1060, { w: 12, color: 'brown' }); P.line(620, 960, 620, 1060, { w: 12, color: 'brown' });
    const cr = [[440, 560], [560, 560], [575, 490], [530, 520], [500, 470], [470, 520], [425, 490]]; P.fill(cr, { color: 'gold' }); P.path([...cr, cr[0]], { w: 5, overshoot: false });
    P.group('_hands'); for (const x of [170, 820]) { const h = [[x - 30, 1080], [x - 30, 1000], [x - 45, 960], [x - 25, 965], [x - 15, 930], [x, 965], [x + 15, 930], [x + 25, 965], [x + 40, 950], [x + 30, 1000], [x + 30, 1080]]; P.fill(h, { color: 'green', alpha: 0.7 }); P.path(h, { w: 5, overshoot: false }); }
    P.line(60, 1080, 940, 1080, { w: 6, color: 'graphite' });
    P.group(null); P.stamp('RULER OF SHADOWS', 500, 400, { size: 80, color: 'navy', rot: -0.04 }); P.stamp('ZOMBIE RACE', 500, 1170, { size: 96, color: 'green', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => g === 'throne' ? { ox: 500, oy: 1060, rot: Math.sin(k * 1.6) * 0.02 } : g === '_hands' ? { y: 120 - 120 * eio(cl(k / (D * 0.5))) + Math.sin(k * 5) * 6 } : null, sfx: [{ f: 0.1, kind: 'swell' }] });

  // 11 outro
  S.push({ draw: () => {
    const P = pen(912);
    P.group('fruit'); fruit(P, 360, 720, 170);
    P.group('q'); P.stamp('?', 770, 650, { size: 380, color: 'purple', rot: 0.12 });
    P.group(null);
    P.stamp('WHICH FRUIT NEXT?', 480, 1030, { size: 80, color: 'navy', rot: -0.03 });
    P.stamp('COMMENT!', 480, 1160, { size: 76, color: 'red', rot: 0.04 });
    return P;
  }, anim: (g, k) => g === 'fruit' ? { ox: 360, oy: 720, y: Math.sin(k * 3) * 14, rot: Math.sin(k * 2) * 0.06 } : g === 'q' ? { ox: 770, oy: 760, rot: Math.sin(k * 5) * 0.12 } : null, sfx: [] });

  globalThis.FRUIT_SCENES = S;
})();
