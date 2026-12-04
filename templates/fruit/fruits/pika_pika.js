// Devil Fruit Files #20: Pika Pika no Mi. One sketch per narration line (same order as pika_pika.json).
// Original drawings: an original round golden fruit with white light rays (colour nod only, no official pattern or shape),
// a navy cap with a badge, a light bulb and lightning-fast arrows, mirrors, a kicking boot, lasers, a mirror, a jewel and a sword,
// a glowing sword, a bubble island, a sword cutting a beam, a robot silhouette with a laser eye. No characters, no official designs.
(function () {
  const { pen, ellPoly } = globalThis.Sketch;
  const lumpPoly = (cx, cy, rx, ry, lump = 0.05, lumps = 6, rot = 0.3) => { const p = []; for (let i = 0; i <= 72; i++) { const a = rot + i / 72 * Math.PI * 2, r = 1 + lump * Math.sin(a * lumps); p.push([cx + Math.cos(a) * rx * r, cy + Math.sin(a) * ry * r]); } return p; };
  const starPoly = (cx, cy, r, n = 5, k = 0.45, rot = -Math.PI / 2) => { const p = []; for (let i = 0; i <= n * 2; i++) { const a = rot + i * Math.PI / n, rr = i % 2 ? r * k : r; p.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]); } return p; };
  function sparkle(P, x, y, r, color = 'yellow') { const s = starPoly(x, y, r, 4, 0.3, 0); P.fill(s, { color, alpha: 0.95, speed: 6 }); P.path(s, { w: 3.5, overshoot: false, speed: 3 }); }
  function rays(P, cx, cy, r1, r2, n = 12, color = 'gold', w = 5) { for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; P.line(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1, cx + Math.cos(a) * r2, cy + Math.sin(a) * r2, { w, color }); } }
  // the original fruit: round golden body with white light-ray swirls
  function fruit(P, cx, cy, r, { sparkles = true } = {}) {
    const body = lumpPoly(cx, cy, r, r * 0.95, 0.04, 6);
    P.path(body, { w: 7, overshoot: false });
    P.curve([[cx + 4, cy - r * 0.92], [cx + 14, cy - r * 1.18], [cx - r * 0.05, cy - r * 1.32], [cx - r * 0.22, cy - r * 1.26]], { w: 8, color: 'brown' });
    const leaf = [[cx + 8, cy - r * 1.0], [cx + r * 0.42, cy - r * 1.34], [cx + r * 0.85, cy - r * 1.18], [cx + r * 0.6, cy - r * 0.98], [cx + 8, cy - r * 1.0]];
    P.curve(leaf, { w: 5.5 });
    P.fill(body, { color: 'yellow', alpha: 0.98 });
    P.fill(lumpPoly(cx + r * 0.15, cy + r * 0.2, r * 0.7, r * 0.6, 0.05, 5), { color: 'gold', alpha: 0.5, speed: 6 });
    for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 + 0.3; P.line(cx + Math.cos(a) * r * 0.15, cy + Math.sin(a) * r * 0.15, cx + Math.cos(a) * r * 0.7, cy + Math.sin(a) * r * 0.7, { w: 7, color: 'white' }); }
    P.fill(ellPoly(cx - r * 0.42, cy - r * 0.6, r * 0.2, r * 0.1), { color: 'white', alpha: 0.75 });
    P.fill(leaf.slice(0, 4), { color: 'green', alpha: 0.9 });
    P.fill(ellPoly(cx + r * 0.1, cy + r * 1.05, r * 0.85, r * 0.13), { color: 'rgba(20,25,40,0.25)', alpha: 1, speed: 6 });
    if (sparkles) { sparkle(P, cx - r * 1.15, cy - r * 0.6, 26, 'gold'); sparkle(P, cx + r * 1.2, cy - r * 0.2, 20, 'sky'); sparkle(P, cx + r * 0.95, cy + r * 0.85, 16, 'gold'); }
  }
  const cl = (v) => Math.max(0, Math.min(1, v));
  const eio = (u) => (u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2), eout = (u) => 1 - Math.pow(1 - u, 3);
  const S = [];

  // 0 intro: the glowing fruit, rays pulsing behind it
  S.push({ draw: () => {
    const P = pen(801);
    P.text('Pika Pika no Mi', 500, 400, { size: 96, speed: 3 });
    P.group('_rays'); rays(P, 500, 790, 250, 330, 16, 'gold', 6);
    P.group('fruit'); fruit(P, 500, 790, 190);
    P.group(null); P.stamp('FLASH!', 500, 1170, { size: 110, color: 'orange', rot: -0.04 });
    return P;
  }, anim: (g, k) => g === 'fruit' ? { ox: 500, oy: 790, y: Math.sin(k * 2.4) * 14, rot: Math.sin(k * 1.8) * 0.05 } : g === '_rays' ? { ox: 500, oy: 790, rot: k * 0.4, s: 1 + 0.06 * Math.sin(k * 5), alpha: 0.6 + 0.4 * Math.abs(Math.sin(k * 3)) } : null, sfx: [{ f: 0.0, kind: 'swell' }] });

  // 1 a navy cap with an anchor badge and a long coat on a hanger
  S.push({ draw: () => {
    const P = pen(802);
    P.group('coat');
    P.curve([[420, 600], [500, 560], [580, 600]], { w: 7, color: 'graphite' }); P.line(500, 540, 500, 560, { w: 6 });
    const coat = [[400, 610], [600, 610], [680, 1060], [320, 1060]]; P.fill(coat, { color: 'white' }); P.path([...coat, coat[0]], { w: 7, overshoot: false });
    P.line(500, 610, 500, 1060, { w: 5 }); P.fill([[460, 610], [540, 610], [500, 720]], { color: 'sky', alpha: 0.6 });
    for (const y of [760, 840, 920]) P.circle(520, y, 9, { w: 4, color: 'gold' });
    P.group('cap');
    const cap = [[180, 850], [190, 780], [300, 750], [410, 780], [420, 850]]; P.fill(cap, { color: 'white' }); P.path([...cap, cap[0]], { w: 6, overshoot: false });
    P.fill([[170, 850], [430, 850], [440, 880], [160, 880]], { color: 'navy' }); P.path([[170, 850], [430, 850], [440, 880], [160, 880], [170, 850]], { w: 5, overshoot: false });
    P.circle(300, 810, 22, { w: 5, color: 'gold' }); P.line(300, 795, 300, 825, { w: 4, color: 'gold' }); P.curve([[285, 815], [300, 828], [315, 815]], { w: 4, color: 'gold' });
    P.group('_sp'); sparkle(P, 760, 640, 30, 'gold'); sparkle(P, 820, 900, 22, 'sky'); sparkle(P, 170, 640, 24, 'gold');
    P.group(null); P.stamp('LOGIA', 500, 440, { size: 130, color: 'navy', rot: -0.04 }); P.stamp('ADMIRAL', 500, 1170, { size: 96, color: 'blue', rot: 0.03 });
    return P;
  }, anim: (g, k) => g === 'coat' ? { ox: 500, oy: 550, rot: Math.sin(k * 1.8) * 0.04 } : g === 'cap' ? { ox: 300, oy: 860, y: -Math.abs(Math.sin(k * 2.2)) * 18, rot: Math.sin(k * 2.2) * 0.05 } : g === '_sp' ? { ox: 500, oy: 780, s: 1 + 0.1 * Math.sin(k * 6), alpha: 0.5 + 0.5 * Math.abs(Math.sin(k * 3)) } : null, sfx: [{ f: 0.15, kind: 'clink' }] });

  // 2 a shining light bulb, glimmer sparkles all around
  S.push({ draw: () => {
    const P = pen(803);
    P.group('_glow'); rays(P, 500, 760, 190, 270, 14, 'yellow', 7);
    P.group('bulb');
    const glass = lumpPoly(500, 740, 150, 160, 0.02, 3); P.fill(glass, { color: 'yellow' }); P.path(glass, { w: 7, overshoot: false });
    P.curve([[460, 820], [470, 740], [500, 780], [530, 740], [540, 820]], { w: 6, color: 'orange' });
    P.fill(ellPoly(440, 680, 40, 22), { color: 'white', alpha: 0.8 });
    const base = [[440, 900], [560, 900], [550, 990], [450, 990]]; P.fill(base, { color: 'gray' }); P.path([...base, base[0]], { w: 6, overshoot: false });
    for (const y of [925, 950, 975]) P.line(445, y, 555, y, { w: 4 });
    P.group('_sp'); sparkle(P, 230, 600, 30); sparkle(P, 780, 560, 34); sparkle(P, 800, 960, 24, 'gold'); sparkle(P, 210, 980, 22, 'gold');
    P.group(null); P.stamp('PIKA PIKA = SHINE', 500, 440, { size: 84, color: 'orange', rot: -0.04 }); P.stamp('LIGHT HUMAN', 500, 1170, { size: 96, color: 'navy', rot: 0.03 });
    return P;
  }, anim: (g, k) => g === 'bulb' ? { ox: 500, oy: 990, rot: Math.sin(k * 2) * 0.05 } : g === '_glow' ? { ox: 500, oy: 760, s: 1 + 0.12 * Math.sin(k * 6), alpha: 0.5 + 0.5 * Math.abs(Math.sin(k * 4)) } : g === '_sp' ? { alpha: 0.4 + 0.6 * Math.abs(Math.sin(k * 5)) } : null, sfx: [{ f: 0.1, kind: 'clink' }] });

  // 3 a streak of light zips between two mirrors
  S.push({ draw: () => {
    const P = pen(804);
    for (const [x, y, r] of [[200, 700, -0.2], [800, 980, 0.2]]) { const m = [[x - 60, y - 110], [x + 60, y - 110], [x + 60, y + 110], [x - 60, y + 110]]; P.fill(m, { color: 'sky', alpha: 0.7 }); P.path([...m, m[0]], { w: 7, overshoot: false }); P.line(x - 30, y - 80, x + 10, y - 40, { w: 5, color: 'white' }); P.line(x - 30, y - 40, x - 10, y - 20, { w: 5, color: 'white' }); }
    P.group('streak');
    P.fill(ellPoly(500, 840, 120, 34), { color: 'yellow' }); P.ellipse(500, 840, 120, 34, { w: 5 });
    for (const dy of [-20, 0, 20]) P.line(240, 840 + dy, 370, 840 + dy, { w: 5, color: 'gold' });
    P.group(null); P.stamp('LIGHT SPEED', 500, 440, { size: 110, color: 'orange', rot: -0.04 }); P.stamp('ZIP!', 500, 1170, { size: 110, color: 'navy', rot: 0.04 });
    return P;
  }, anim: (g, k, D) => { if (g === 'streak') { const u = (k / (D / 3)) % 1; return { x: -800 + 1600 * u, y: Math.sin(u * Math.PI * 2) * 40 }; } return null; }, sfx: [{ f: 0.05, kind: 'zip' }, { f: 0.38, kind: 'zip' }, { f: 0.71, kind: 'zip' }] });

  // 4 a boot kicking with speed lines; laser beams shooting out of a finger-point glove
  S.push({ draw: () => {
    const P = pen(805);
    P.group('boot');
    const b = [[200, 700], [290, 700], [300, 860], [420, 880], [430, 940], [200, 940]]; P.fill(b, { color: 'brown' }); P.path([...b, b[0]], { w: 7, overshoot: false }); P.line(200, 910, 430, 910, { w: 5 });
    for (const y of [730, 790]) P.line(120, y, 180, y, { w: 5, color: 'gray' });
    P.group('glove');
    const gl = lumpPoly(720, 1010, 70, 55, 0.06, 4); P.fill(gl, { color: 'white' }); P.path(gl, { w: 6, overshoot: false });
    P.fill([[640, 990], [560, 985], [560, 1015], [640, 1020]], { color: 'white' }); P.path([[640, 990], [560, 985], [560, 1015], [640, 1020]], { w: 6, overshoot: false });
    P.group('_laser'); P.line(540, 1000, 120, 1000, { w: 14, color: 'yellow' }); P.line(540, 1000, 120, 1000, { w: 5, color: 'white' }); sparkle(P, 120, 1000, 30, 'gold');
    P.group(null); P.stamp('LIGHT KICK', 640, 600, { size: 104, color: 'orange', rot: -0.04 }); P.stamp('PEW PEW!', 500, 1170, { size: 96, color: 'red', rot: 0.03 });
    return P;
  }, anim: (g, k) => g === 'boot' ? { ox: 240, oy: 940, rot: -0.35 * Math.abs(Math.sin(k * 3)), x: 40 * Math.abs(Math.sin(k * 3)) } : g === '_laser' ? { alpha: Math.sin(k * 7) > -0.2 ? 1 : 0 } : g === 'glove' ? { y: Math.sin(k * 7) * 3 } : null, sfx: [{ f: 0.1, kind: 'whoosh' }, { f: 0.5, kind: 'zip' }] });

  // 5 the three treasures: a round mirror, a curved jewel, a straight sword, on a cushion
  S.push({ draw: () => {
    const P = pen(806);
    const cush = lumpPoly(500, 1010, 380, 60, 0.04, 6); P.fill(cush, { color: 'red' }); P.path(cush, { w: 6, overshoot: false });
    P.group('mirror'); P.fill(ellPoly(230, 780, 110, 110), { color: 'gold' }); P.circle(230, 780, 110, { w: 7 }); P.fill(ellPoly(230, 780, 80, 80), { color: 'sky' }); P.fill(ellPoly(200, 750, 26, 14), { color: 'white', alpha: 0.8 });
    P.group('jewel'); const j = [[500, 720], [560, 760], [570, 840], [520, 900], [470, 880], [510, 830], [480, 780]]; P.fill(j, { color: 'green' }); P.path([...j, j[0]], { w: 6, overshoot: false }); P.circle(515, 760, 14, { w: 5 }); P.fill(ellPoly(540, 800, 10, 20), { color: 'white', alpha: 0.7 });
    P.group('sword'); P.fill([[770, 560], [800, 560], [800, 900], [785, 940], [770, 900]], { color: 'gray' }); P.path([[770, 560], [800, 560], [800, 900], [785, 940], [770, 900], [770, 560]], { w: 6, overshoot: false }); P.line(740, 560, 830, 560, { w: 10, color: 'gold' }); P.line(785, 470, 785, 555, { w: 14, color: 'brown' });
    P.group(null); P.stamp('3 TREASURES', 500, 440, { size: 116, color: 'navy', rot: -0.04 }); P.stamp('MIRROR · JEWEL · SWORD', 500, 1170, { size: 64, color: 'purple', rot: 0.03 });
    return P;
  }, anim: (g, k) => g === 'mirror' ? { ox: 230, oy: 780, y: Math.sin(k * 2.2) * 12 } : g === 'jewel' ? { ox: 520, oy: 810, rot: Math.sin(k * 2.6) * 0.12 } : g === 'sword' ? { ox: 785, oy: 700, y: Math.sin(k * 2 + 1) * 12, rot: Math.sin(k * 1.6) * 0.04 } : null, sfx: [{ f: 0.15, kind: 'clink' }] });

  // 6 a mirror portal on the left, a rain of light bullets on the right
  S.push({ draw: () => {
    const P = pen(807);
    P.group('portal'); const pr = lumpPoly(250, 830, 120, 200, 0.03, 4); P.fill(pr, { color: 'sky', alpha: 0.75 }); P.path(pr, { w: 7, overshoot: false }); rays(P, 250, 830, 60, 100, 8, 'white', 5);
    P.group('_bullets'); for (let i = 0; i < 9; i++) { const x = 520 + (i % 3) * 140, y = 560 + Math.floor(i / 3) * 140; P.fill(ellPoly(x, y, 16, 34), { color: 'yellow' }); P.ellipse(x, y, 16, 34, { w: 4 }); P.line(x, y - 40, x, y - 80, { w: 4, color: 'gold' }); }
    P.line(470, 1060, 960, 1060, { w: 6, color: 'graphite' });
    P.group(null); P.stamp('MIRROR TRAVEL', 330, 440, { size: 80, color: 'blue', rot: -0.04 }); P.stamp('LIGHT RAIN', 700, 1170, { size: 96, color: 'orange', rot: 0.03 });
    return P;
  }, anim: (g, k) => g === 'portal' ? { ox: 250, oy: 830, sx: 1 + 0.06 * Math.sin(k * 4), alpha: 0.7 + 0.3 * Math.abs(Math.sin(k * 3)) } : g === '_bullets' ? { y: ((k * 1.4) % 1) * 150, alpha: 1 - ((k * 1.4) % 1) * 0.5 } : null, sfx: [{ f: 0.1, kind: 'swell' }, { f: 0.45, kind: 'beat' }] });

  // 7 a sword made of light, glowing
  S.push({ draw: () => {
    const P = pen(808);
    P.group('_aura'); P.fill(ellPoly(500, 760, 90, 330), { color: 'yellow', alpha: 0.35 });
    P.group('sword');
    const bl = [[480, 460], [520, 460], [530, 960], [500, 1010], [470, 960]]; P.fill(bl, { color: 'yellow' }); P.path([...bl, bl[0]], { w: 7, overshoot: false }); P.line(500, 480, 500, 960, { w: 6, color: 'white' });
    P.line(400, 460, 600, 460, { w: 14, color: 'gold' }); P.line(500, 330, 500, 450, { w: 20, color: 'brown' }); P.circle(500, 320, 14, { w: 6, color: 'gold' });
    P.group('_sp'); sparkle(P, 300, 600, 30); sparkle(P, 700, 700, 34); sparkle(P, 680, 980, 24, 'gold'); sparkle(P, 300, 920, 26, 'gold');
    P.group(null); P.stamp('LIGHT SWORD', 500, 1170, { size: 110, color: 'orange', rot: 0.03 });
    return P;
  }, anim: (g, k) => g === 'sword' ? { ox: 500, oy: 700, rot: Math.sin(k * 1.8) * 0.12 } : g === '_aura' ? { ox: 500, oy: 760, s: 1 + 0.08 * Math.sin(k * 5), alpha: 0.5 + 0.5 * Math.abs(Math.sin(k * 3)) } : g === '_sp' ? { alpha: 0.4 + 0.6 * Math.abs(Math.sin(k * 4)) } : null, sfx: [{ f: 0.1, kind: 'swell' }] });

  // 8 bubble-tree island, a snail racing a lightning bolt
  S.push({ draw: () => {
    const P = pen(809);
    P.line(60, 1060, 940, 1060, { w: 6, color: 'green' });
    P.curve([[240, 1060], [230, 900], [260, 760], [250, 640]], { w: 16, color: 'brown' });
    P.group('_bub'); for (const [x, y, r] of [[300, 560, 50], [400, 620, 34], [190, 600, 30], [330, 700, 24]]) { P.circle(x, y, r, { w: 5, color: 'sky' }); P.fill(ellPoly(x - r * 0.35, y - r * 0.35, r * 0.25, r * 0.15), { color: 'white', alpha: 0.8 }); }
    P.group('snail'); P.fill(ellPoly(760, 1000, 70, 60), { color: 'orange' }); P.ellipse(760, 1000, 70, 60, { w: 6 }); P.curve([[760, 1000], [790, 990], [780, 960], [745, 975], [750, 1015], [800, 1020]], { w: 4 }); P.path([[690, 1058], [860, 1058], [880, 1040]], { w: 6, overshoot: false }); P.line(870, 1040, 890, 1000, { w: 4 });
    P.group('bolt'); const bt = [[0, -80], [40, -80], [10, -10], [50, -10], [-20, 90], [5, 10], [-30, 10]].map(([x, y]) => [120 + x, 860 + y]); P.fill(bt, { color: 'yellow' }); P.path([...bt, bt[0]], { w: 6, overshoot: false });
    P.group(null); P.stamp('SABAODY', 500, 440, { size: 124, color: 'navy', rot: -0.04 }); P.stamp('TOO SLOW!', 500, 1170, { size: 100, color: 'red', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => g === 'bolt' ? { x: 1100 * eio(cl(k / (D * 0.5))), alpha: k < D * 0.55 ? 1 : 0 } : g === 'snail' ? { x: -40 * cl(k / D) } : g === '_bub' ? { y: -((k * 0.6) % 1) * 160, alpha: 1 - ((k * 0.6) % 1) } : null, sfx: [{ f: 0.05, kind: 'zip' }] });

  // 9 a sword slicing a beam of light in two
  S.push({ draw: () => {
    const P = pen(810);
    P.group('beamL'); P.line(80, 820, 440, 820, { w: 30, color: 'yellow' }); P.line(80, 820, 440, 820, { w: 8, color: 'white' });
    P.group('beamR'); P.line(560, 820, 920, 820, { w: 30, color: 'yellow' }); P.line(560, 820, 920, 820, { w: 8, color: 'white' });
    P.group('sword'); P.fill([[485, 560], [515, 560], [515, 1000], [500, 1040], [485, 1000]], { color: 'gray' }); P.path([[485, 560], [515, 560], [515, 1000], [500, 1040], [485, 1000], [485, 560]], { w: 6, overshoot: false }); P.line(450, 560, 550, 560, { w: 12, color: 'gold' }); P.line(500, 460, 500, 555, { w: 18, color: 'graphite' });
    P.group('_sp'); sparkle(P, 450, 760, 26, 'gold'); sparkle(P, 560, 880, 22, 'gold');
    P.group(null); P.stamp('SLICED!', 500, 440, { size: 130, color: 'red', rot: -0.04 }); P.stamp('OLD LEGEND', 500, 1170, { size: 92, color: 'navy', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => { const u = eout(cl((k - D * 0.3) / (D * 0.4))); if (g === 'beamL') return { y: -60 * u, rot: -0.05 * u, ox: 440, oy: 820 }; if (g === 'beamR') return { y: 60 * u, rot: -0.05 * u, ox: 560, oy: 820 }; if (g === 'sword') return { ox: 500, oy: 1000, rot: 0.25 - 0.25 * eio(cl(k / (D * 0.35))) }; if (g === '_sp') return { alpha: u, s: 1 + 0.1 * Math.sin(k * 8), ox: 500, oy: 820 }; return null; }, sfx: [{ f: 0.3, kind: 'whoosh' }] });

  // 10 a lab flask and a generic boxy robot with a glowing mouth laser
  S.push({ draw: () => {
    const P = pen(811);
    P.group('flask'); const fl = [[200, 620], [260, 620], [260, 760], [330, 1000], [130, 1000], [200, 760]]; P.fill([[215, 820], [245, 820], [310, 990], [150, 990]], { color: 'green', alpha: 0.7 }); P.path([...fl, fl[0]], { w: 6, overshoot: false });
    P.group('_bub'); for (const [x, y] of [[220, 900], [245, 860], [230, 810]]) P.circle(x, y, 10, { w: 4, color: 'green' });
    P.group('robot');
    const hd = [[520, 600], [800, 600], [800, 780], [520, 780]]; P.fill(hd, { color: 'gray' }); P.path([...hd, hd[0]], { w: 7, overshoot: false });
    P.fill(ellPoly(600, 670, 30, 30), { color: 'white' }); P.fill(ellPoly(720, 670, 30, 30), { color: 'white' }); P.fill(ellPoly(600, 670, 12, 12), { color: 'graphite' }); P.fill(ellPoly(720, 670, 12, 12), { color: 'graphite' });
    P.fill(ellPoly(660, 740, 40, 16), { color: 'yellow' }); P.ellipse(660, 740, 40, 16, { w: 5 });
    const bd = [[540, 790], [780, 790], [800, 1040], [520, 1040]]; P.fill(bd, { color: 'gray', alpha: 0.85 }); P.path([...bd, bd[0]], { w: 7, overshoot: false }); for (const y of [860, 930]) P.circle(660, y, 16, { w: 5, color: 'red' });
    P.line(660, 600, 660, 550, { w: 6 }); P.circle(660, 540, 12, { w: 5, color: 'red' });
    P.group('_laser'); P.line(620, 742, 380, 600, { w: 14, color: 'yellow' }); P.line(620, 742, 380, 600, { w: 5, color: 'white' });
    P.group(null); P.stamp('COPIED!', 500, 440, { size: 130, color: 'purple', rot: -0.04 }); P.stamp('CYBORG LASERS', 500, 1170, { size: 84, color: 'orange', rot: 0.03 });
    return P;
  }, anim: (g, k) => g === 'robot' ? { ox: 660, oy: 1040, rot: Math.sin(k * 2.4) * 0.03 } : g === '_laser' ? { alpha: Math.sin(k * 6) > 0 ? 1 : 0 } : g === '_bub' ? { y: -((k * 1.2) % 1) * 120, alpha: 1 - ((k * 1.2) % 1) } : g === 'flask' ? { ox: 230, oy: 1000, rot: Math.sin(k * 2) * 0.04 } : null, sfx: [{ f: 0.2, kind: 'zip' }] });

  // 11 outro
  S.push({ draw: () => {
    const P = pen(812);
    P.group('fruit'); fruit(P, 360, 720, 170);
    P.group('q'); P.stamp('?', 770, 650, { size: 380, color: 'orange', rot: 0.12 });
    P.group(null);
    P.stamp('WHICH FRUIT NEXT?', 480, 1030, { size: 80, color: 'navy', rot: -0.03 });
    P.stamp('COMMENT!', 480, 1160, { size: 76, color: 'red', rot: 0.04 });
    return P;
  }, anim: (g, k) => g === 'fruit' ? { ox: 360, oy: 720, y: Math.sin(k * 3) * 14, rot: Math.sin(k * 2) * 0.06 } : g === 'q' ? { ox: 770, oy: 760, rot: Math.sin(k * 5) * 0.12 } : null, sfx: [] });

  globalThis.FRUIT_SCENES = S;
})();
