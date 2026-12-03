// Devil Fruit Files #19: Horo Horo no Mi. One sketch per narration line (same order as horo_horo.json).
// Original drawings: an original round pink fruit with white ghostly wisps (colour nod only, no official pattern or shape),
// generic cartoon sheet-ghosts, a tiara, a haunted ship, a brick wall and fist, a wilting flower and rain cloud, bombs,
// a bed, a hammer and toy beetles, a gloomy island castle, crossed swords, iron bars and a key.
// No characters, no official designs.
(function () {
  const { pen, ellPoly } = globalThis.Sketch;
  const lumpPoly = (cx, cy, rx, ry, lump = 0.05, lumps = 6, rot = 0.3) => { const p = []; for (let i = 0; i <= 72; i++) { const a = rot + i / 72 * Math.PI * 2, r = 1 + lump * Math.sin(a * lumps); p.push([cx + Math.cos(a) * rx * r, cy + Math.sin(a) * ry * r]); } return p; };
  const starPoly = (cx, cy, r, n = 5, k = 0.45, rot = -Math.PI / 2) => { const p = []; for (let i = 0; i <= n * 2; i++) { const a = rot + i * Math.PI / n, rr = i % 2 ? r * k : r; p.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]); } return p; };
  function sparkle(P, x, y, r, color = 'pink') { const s = starPoly(x, y, r, 4, 0.3, 0); P.fill(s, { color, alpha: 0.95, speed: 6 }); P.path(s, { w: 3.5, overshoot: false, speed: 3 }); }
  const GHOSTW = '#f4f1ff';
  // a generic cartoon sheet ghost: dome top, wavy hem, dot eyes
  function ghost(P, cx, cy, r, { mood = 'happy', color = GHOSTW } = {}) {
    const pts = [];
    for (let i = 0; i <= 24; i++) { const a = Math.PI + i / 24 * Math.PI; pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); }
    pts.push([cx + r, cy + r * 1.1]);
    for (let i = 0; i <= 16; i++) { const t = i / 16; pts.push([cx + r - t * 2 * r, cy + r * 1.1 + Math.sin(t * Math.PI * 4) * r * 0.16]); }
    pts.push([cx - r, cy]);
    P.fill(pts, { color }); P.path(pts, { w: 6, overshoot: false });
    P.fill(ellPoly(cx - r * 0.34, cy - r * 0.05, r * 0.11, r * 0.16), { color: 'graphite' }); P.fill(ellPoly(cx + r * 0.34, cy - r * 0.05, r * 0.11, r * 0.16), { color: 'graphite' });
    if (mood === 'happy') P.curve([[cx - r * 0.2, cy + r * 0.3], [cx, cy + r * 0.42], [cx + r * 0.2, cy + r * 0.3]], { w: 4.5 });
    else if (mood === 'sad') { P.curve([[cx - r * 0.2, cy + r * 0.42], [cx, cy + r * 0.3], [cx + r * 0.2, cy + r * 0.42]], { w: 4.5 }); P.fill(ellPoly(cx + r * 0.36, cy + r * 0.25, r * 0.06, r * 0.1), { color: 'sky' }); }
    else P.circle(cx, cy + r * 0.38, r * 0.1, { w: 4.5 });
    P.fill(ellPoly(cx - r * 0.5, cy + r * 0.45, r * 0.12, r * 0.07), { color: 'pink', alpha: 0.6, speed: 6 }); P.fill(ellPoly(cx + r * 0.5, cy + r * 0.45, r * 0.12, r * 0.07), { color: 'pink', alpha: 0.6, speed: 6 });
  }
  // the original fruit: round pink body with white ghostly wisps
  function fruit(P, cx, cy, r, { sparkles = true } = {}) {
    const body = lumpPoly(cx, cy, r, r * 0.96, 0.05, 5);
    P.path(body, { w: 7, overshoot: false });
    P.curve([[cx + 4, cy - r * 0.92], [cx + 16, cy - r * 1.18], [cx - r * 0.05, cy - r * 1.32], [cx - r * 0.22, cy - r * 1.26]], { w: 8, color: 'green' });
    const leaf = [[cx + 8, cy - r * 1.0], [cx + r * 0.42, cy - r * 1.34], [cx + r * 0.85, cy - r * 1.18], [cx + r * 0.6, cy - r * 0.98], [cx + 8, cy - r * 1.0]];
    P.curve(leaf, { w: 5.5 });
    P.fill(body, { color: 'pink', alpha: 0.98 });
    for (let j = 0; j < 3; j++) { const pts = []; for (let i = 0; i <= 30; i++) { const t = i / 30, a = t * Math.PI * 1.6 + j * 2.1; pts.push([cx + Math.cos(a) * r * (0.25 + t * 0.5), cy + Math.sin(a) * r * (0.25 + t * 0.5)]); } P.curve(pts, { w: 7, color: 'white' }); }
    P.fill(ellPoly(cx - r * 0.42, cy - r * 0.6, r * 0.2, r * 0.1), { color: 'white', alpha: 0.75 });
    P.fill(leaf.slice(0, 4), { color: 'green', alpha: 0.9 });
    P.fill(ellPoly(cx + r * 0.1, cy + r * 1.05, r * 0.85, r * 0.13), { color: 'rgba(20,25,40,0.25)', alpha: 1, speed: 6 });
    if (sparkles) { sparkle(P, cx - r * 1.15, cy - r * 0.6, 26, 'lilac'); sparkle(P, cx + r * 1.2, cy - r * 0.2, 20, 'gold'); sparkle(P, cx + r * 0.95, cy + r * 0.85, 16, 'lilac'); }
  }
  function cloud(P, cx, cy, rx, ry, color = 'gray') { const c = lumpPoly(cx, cy, rx, ry, 0.13, 7); P.fill(c, { color }); P.path(c, { w: 5, overshoot: false }); }

  const cl = (v) => Math.max(0, Math.min(1, v));
  const eio = (u) => (u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2), eout = (u) => 1 - Math.pow(1 - u, 3);
  const S = [];

  // 0 intro: the fruit floats, two little ghosts circle it
  S.push({ draw: () => {
    const P = pen(701);
    P.text('Horo Horo no Mi', 500, 400, { size: 96, speed: 3 });
    P.group('fruit'); fruit(P, 500, 790, 190);
    P.group('g1'); ghost(P, 190, 620, 55);
    P.group('g2'); ghost(P, 820, 960, 50);
    P.group(null); P.stamp('BOO!', 500, 1170, { size: 100, color: 'purple', rot: -0.04 });
    return P;
  }, anim: (g, k) => g === 'fruit' ? { ox: 500, oy: 790, y: Math.sin(k * 2.4) * 14, rot: Math.sin(k * 1.8) * 0.05 } : g === 'g1' ? { x: Math.sin(k * 1.7) * 40, y: Math.cos(k * 2.1) * 30 } : g === 'g2' ? { x: Math.cos(k * 1.5) * 40, y: Math.sin(k * 2.3) * 30 } : null, sfx: [{ f: 0.0, kind: 'swell' }] });

  // 1 a ghost wearing a little tiara
  S.push({ draw: () => {
    const P = pen(702);
    P.group('ghost'); ghost(P, 500, 800, 170);
    const t = [[420, 640], [580, 640], [600, 560], [550, 600], [500, 530], [450, 600], [400, 560]]; P.fill(t, { color: 'gold' }); P.path([...t, t[0]], { w: 6, overshoot: false }); for (const x of [450, 500, 550]) P.fill(ellPoly(x, 620, 11, 11), { color: 'pink' });
    P.group('_sp'); sparkle(P, 300, 600, 30, 'gold'); sparkle(P, 720, 560, 24, 'lilac'); sparkle(P, 740, 900, 20, 'gold');
    P.group(null); P.stamp('PARAMECIA', 500, 440, { size: 120, color: 'navy', rot: -0.04 }); P.stamp('GHOST PRINCESS', 500, 1170, { size: 80, color: 'pink', rot: 0.03 });
    return P;
  }, anim: (g, k) => g === 'ghost' ? { ox: 500, oy: 900, y: Math.sin(k * 2.5) * 16, rot: Math.sin(k * 1.6) * 0.04 } : g === '_sp' ? { ox: 500, oy: 700, s: 1 + 0.08 * Math.sin(k * 6), alpha: 0.6 + 0.4 * Math.abs(Math.sin(k * 3)) } : null, sfx: [{ f: 0.15, kind: 'clink' }] });

  // 2 a giant haunted ship with tattered sails, gravestones on deck, bats
  S.push({ draw: () => {
    const P = pen(703);
    P.curve([[40, 1090], [250, 1060], [500, 1100], [750, 1060], [960, 1090]], { w: 6, color: 'blue' });
    P.group('ship');
    const hull = [[150, 900], [850, 900], [780, 1060], [220, 1060]]; P.fill(hull, { color: 'brown' }); P.path([...hull, hull[0]], { w: 7, overshoot: false }); P.hatch(hull, { gap: 20, alpha: 0.3 });
    for (const x of [320, 500, 680]) P.circle(x, 980, 18, { w: 5 });
    P.line(500, 900, 500, 560, { w: 12, color: 'brown' }); const sail = [[400, 600], [600, 600], [620, 820], [560, 790], [500, 830], [440, 790], [380, 820]]; P.fill(sail, { color: 'cream' }); P.path([...sail, sail[0]], { w: 5, overshoot: false });
    for (const x of [230, 760]) { const g = [[x - 30, 900], [x - 30, 840], [x, 815], [x + 30, 840], [x + 30, 900]]; P.fill(g, { color: 'gray' }); P.path(g, { w: 5, overshoot: false }); P.line(x, 840, x, 880, { w: 4 }); P.line(x - 12, 855, x + 12, 855, { w: 4 }); }
    P.group('bats'); for (const [x, y] of [[230, 640], [770, 600], [820, 720]]) P.path([[x - 40, y], [x - 20, y - 18], [x - 10, y - 4], [x, y - 14], [x + 10, y - 4], [x + 20, y - 18], [x + 40, y]], { w: 6, color: 'purple' });
    P.group(null); P.stamp('THRILLER BARK', 500, 440, { size: 108, color: 'navy', rot: -0.04 }); P.stamp('ZOMBIES!', 500, 1170, { size: 90, color: 'green', rot: 0.03 });
    return P;
  }, anim: (g, k) => g === 'ship' ? { ox: 500, oy: 1000, rot: Math.sin(k * 1.6) * 0.03, y: Math.sin(k * 2) * 6 } : g === 'bats' ? { x: Math.sin(k * 2.2) * 30, y: Math.sin(k * 7) * 10 } : null, sfx: [{ f: 0.1, kind: 'flap' }] });

  // 3 a ghost drifting through a brick wall, a fist swinging through it
  S.push({ draw: () => {
    const P = pen(704);
    const wall = [[430, 600], [570, 600], [570, 1080], [430, 1080]]; P.fill(wall, { color: 'red', alpha: 0.75 }); P.path([...wall, wall[0]], { w: 6, overshoot: false });
    for (let y = 660; y < 1080; y += 60) P.line(430, y, 570, y, { w: 4 }); for (let y = 600, r = 0; y < 1080; y += 60, r++) P.line(r % 2 ? 470 : 520, y, r % 2 ? 470 : 520, y + 60, { w: 4 });
    P.group('ghost'); ghost(P, 500, 780, 120, { mood: 'happy', color: 'rgba(244,241,255,0.82)' });
    P.group('fist'); const f = lumpPoly(220, 1000, 70, 55, 0.08, 4); P.fill(f, { color: '#e8c08a' }); P.path(f, { w: 6, overshoot: false }); for (let i = 0; i < 3; i++) P.line(175 + i * 30, 960, 175 + i * 30, 990, { w: 4 }); for (const y of [970, 1000, 1030]) P.line(60, y, 130, y, { w: 4, color: 'gray' });
    P.group(null); P.stamp('THROUGH WALLS', 500, 440, { size: 100, color: 'purple', rot: -0.04 }); P.stamp("CAN'T HIT!", 760, 1170, { size: 84, color: 'red', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => g === 'ghost' ? { x: -260 + 520 * eio(cl(k / D)), y: Math.sin(k * 3) * 14 } : g === 'fist' ? { x: 260 * Math.abs(Math.sin(k * 2.2)) } : null, sfx: [{ f: 0.1, kind: 'whoosh' }, { f: 0.5, kind: 'whoosh' }] });

  // 4 Negative Hollow: a rain cloud, a drooping flower and a dropped sword
  S.push({ draw: () => {
    const P = pen(705);
    P.group('cloud'); cloud(P, 520, 600, 200, 70);
    P.group('_rain'); for (let i = 0; i < 9; i++) P.line(360 + i * 40, 690, 345 + i * 40, 740, { w: 4, color: 'blue' });
    P.group('flower'); P.curve([[300, 1080], [300, 960], [320, 900], [360, 880]], { w: 7, color: 'green' }); for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; P.fill(ellPoly(360 + Math.cos(a) * 26, 880 + Math.sin(a) * 26, 22, 22), { color: 'yellow' }); } P.fill(ellPoly(360, 880, 16, 16), { color: 'orange' });
    P.group('sword'); P.path([[560, 1060], [860, 1000]], { w: 10, color: 'gray', overshoot: false }); P.line(570, 1020, 590, 1090, { w: 10, color: 'brown' });
    P.group('ghost'); ghost(P, 780, 820, 80, { mood: 'sad' });
    P.group(null); P.stamp('NEGATIVE HOLLOW', 500, 440, { size: 92, color: 'purple', rot: -0.04 }); P.stamp('I GIVE UP...', 500, 1170, { size: 86, color: 'navy', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => g === '_rain' ? { y: ((k * 2.5) % 1) * 160, alpha: 1 - ((k * 2.5) % 1) * 0.6 } : g === 'cloud' ? { x: Math.sin(k * 1.5) * 20 } : g === 'flower' ? { ox: 300, oy: 1080, rot: 0.5 * eio(cl(k / (D * 0.7))) } : g === 'ghost' ? { y: Math.sin(k * 2.6) * 16, x: Math.sin(k * 1.3) * 18 } : g === 'sword' ? { ox: 710, oy: 1030, rot: Math.sin(k * 2) * 0.02 } : null, sfx: [{ f: 0.15, kind: 'swell' }] });

  // 5 little bomb ghosts, a burst
  S.push({ draw: () => {
    const P = pen(706);
    P.group('_boom'); const b = starPoly(500, 820, 230, 12, 0.6); P.fill(b, { color: 'orange' }); P.path(b, { w: 6, overshoot: false }); P.fill(starPoly(500, 820, 130, 10, 0.6), { color: 'yellow' });
    P.group('ga'); ghost(P, 220, 700, 60, { mood: 'o' }); P.curve([[220, 640], [240, 605], [230, 580]], { w: 4, color: 'brown' }); P.fill(starPoly(230, 575, 14, 6, 0.5), { color: 'orange' });
    P.group('gb'); ghost(P, 790, 650, 60, { mood: 'o' }); P.curve([[790, 590], [810, 555], [800, 530]], { w: 4, color: 'brown' }); P.fill(starPoly(800, 525, 14, 6, 0.5), { color: 'orange' });
    P.group('gc'); ghost(P, 780, 960, 55, { mood: 'o' }); P.curve([[780, 905], [800, 870], [790, 845]], { w: 4, color: 'brown' }); P.fill(starPoly(790, 840, 14, 6, 0.5), { color: 'orange' });
    P.group(null); P.stamp('GHOST BOMBS', 500, 440, { size: 110, color: 'navy', rot: -0.04 }); P.stamp('KA-BOOM!', 500, 1170, { size: 100, color: 'red', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => { if (g === '_boom') { const u = cl((k - D * 0.05) / (D * 0.25)); return { ox: 500, oy: 820, s: 0.2 + 0.85 * eout(u) + 0.04 * Math.sin(k * 12), alpha: u > 0 ? 1 : 0 }; } if (g === 'ga') return { x: Math.sin(k * 2) * 20, y: Math.cos(k * 2.6) * 18 }; if (g === 'gb') return { x: Math.cos(k * 2.2) * 20, y: Math.sin(k * 2.4) * 18 }; if (g === 'gc') return { x: Math.sin(k * 2.8) * 18, y: Math.cos(k * 2) * 16 }; return null; }, sfx: [{ f: 0.1, kind: 'thud' }] });

  // 6 a bed with a sleeping lump under the blanket; a ghost rises out of it
  S.push({ draw: () => {
    const P = pen(707);
    P.group('bed');
    const frame = [[180, 960], [820, 960], [820, 1040], [180, 1040]]; P.fill(frame, { color: 'brown' }); P.path([...frame, frame[0]], { w: 6, overshoot: false });
    P.line(190, 1040, 190, 1090, { w: 10, color: 'brown' }); P.line(810, 1040, 810, 1090, { w: 10, color: 'brown' }); P.line(180, 860, 180, 1040, { w: 12, color: 'brown' });
    const pil = lumpPoly(260, 930, 60, 32, 0.06, 4); P.fill(pil, { color: 'white' }); P.path(pil, { w: 5, overshoot: false });
    const bl = [[300, 960], [330, 900], [480, 880], [700, 900], [810, 960]]; P.fill(bl, { color: 'lilac' }); P.curve(bl, { w: 6 });
    P.group('ghost'); ghost(P, 520, 700, 100, { mood: 'happy', color: 'rgba(244,241,255,0.85)' });
    for (let i = 0; i < 4; i++) P.fill(ellPoly(520 + (i % 2 ? 14 : -14), 840 + i * 26, 7, 7), { color: 'lilac' });
    P.group(null); P.stamp('OUT OF BODY', 500, 440, { size: 110, color: 'purple', rot: -0.04 }); P.stamp('Zzz', 300, 820, { size: 70, color: 'navy', rot: -0.1 });
    return P;
  }, anim: (g, k, D) => g === 'ghost' ? { y: 120 - 150 * eio(cl(k / (D * 0.7))) + Math.sin(k * 3) * 10, alpha: cl(k / (D * 0.25)) } : g === 'bed' ? { ox: 500, oy: 960, sy: 1 + 0.015 * Math.sin(k * 2.2) } : null, sfx: [{ f: 0.15, kind: 'swell' }] });

  // 7 a ghost that came out gloomy: slumped on the ground under its own tiny rain cloud
  S.push({ draw: () => {
    const P = pen(708);
    P.curve([[100, 1060], [500, 1050], [900, 1060]], { w: 6, color: 'graphite' });
    P.group('ghost'); ghost(P, 500, 940, 120, { mood: 'sad', color: '#d9d6e6' });
    P.group('cloud'); cloud(P, 500, 640, 140, 50, 'gray');
    P.group('_rain'); for (let i = 0; i < 6; i++) P.line(400 + i * 40, 700, 390 + i * 40, 740, { w: 4, color: 'blue' });
    P.group(null); P.stamp('IMMUNE!', 500, 440, { size: 130, color: 'green', rot: -0.04 }); P.stamp('TOO GLOOMY', 500, 1170, { size: 86, color: 'navy', rot: 0.03 });
    return P;
  }, anim: (g, k) => g === '_rain' ? { y: ((k * 2.2) % 1) * 120, alpha: 1 - ((k * 2.2) % 1) * 0.7 } : g === 'ghost' ? { ox: 500, oy: 1070, sy: 1 - 0.05 * Math.abs(Math.sin(k * 1.8)), sx: 1 + 0.03 * Math.abs(Math.sin(k * 1.8)) } : g === 'cloud' ? { x: Math.sin(k * 1.4) * 12 } : null, sfx: [{ f: 0.2, kind: 'boing' }] });

  // 8 a big inflatable "10t" hammer swinging, toy beetles scurrying across
  S.push({ draw: () => {
    const P = pen(709);
    P.group('hammer'); P.line(500, 560, 500, 900, { w: 16, color: 'brown' }); const h = [[330, 480], [670, 480], [670, 620], [330, 620]]; P.fill(h, { color: 'sky' }); P.path([...h, h[0]], { w: 7, overshoot: false }); P.fill(ellPoly(400, 510, 40, 12), { color: 'white', alpha: 0.7 }); P.stamp('10t', 500, 570, { size: 80, color: 'navy', rot: 0 });
    P.group('_bugs'); for (const [x, y] of [[300, 1010], [450, 1040], [600, 1000], [720, 1050]]) { P.fill(ellPoly(x, y, 30, 16), { color: 'brown' }); P.ellipse(x, y, 30, 16, { w: 4 }); for (const s of [-1, 1]) for (const d of [-14, 0, 14]) P.line(x + d, y + s * 14, x + d - 6, y + s * 26, { w: 3 }); P.line(x + 28, y - 4, x + 48, y - 18, { w: 3 }); }
    P.group(null); P.stamp('10 TONS?!', 500, 440, { size: 120, color: 'red', rot: -0.04 }); P.stamp('EEK!', 820, 1170, { size: 90, color: 'pink', rot: 0.06 });
    return P;
  }, anim: (g, k, D) => g === 'hammer' ? { ox: 500, oy: 900, rot: -0.5 + 0.7 * Math.abs(Math.sin(k * 2.4)) } : g === '_bugs' ? { x: -800 + 1600 * cl(k / D), y: Math.sin(k * 20) * 3 } : null, sfx: [{ f: 0.1, kind: 'zip' }, { f: 0.55, kind: 'thud' }] });

  // 9 a little ghost flies across the sea to a gloomy island castle; crossed swords
  S.push({ draw: () => {
    const P = pen(710);
    P.curve([[40, 1060], [250, 1030], [500, 1070], [750, 1030], [960, 1060]], { w: 6, color: 'blue' });
    P.group('isle'); const isl = lumpPoly(700, 1010, 230, 50, 0.05, 5); P.fill(isl, { color: 'green', alpha: 0.7 }); P.path(isl, { w: 5, overshoot: false });
    const c = [[600, 990], [600, 800], [640, 800], [640, 760], [680, 760], [680, 800], [720, 800], [720, 740], [760, 740], [760, 800], [800, 800], [800, 990]]; P.fill(c, { color: 'gray' }); P.path([...c, c[0]], { w: 6, overshoot: false });
    P.fill([[685, 990], [685, 920], [700, 900], [715, 920], [715, 990]], { color: 'graphite' });
    P.curve([[870, 990], [880, 900], [860, 850], [900, 820]], { w: 6, color: 'brown' });
    P.group('swords'); P.line(240, 740, 400, 900, { w: 8, color: 'gray' }); P.line(400, 740, 240, 900, { w: 8, color: 'gray' }); P.line(265, 880, 290, 905, { w: 10, color: 'brown' }); P.line(375, 880, 350, 905, { w: 10, color: 'brown' });
    P.group('flier'); ghost(P, 160, 640, 45);
    P.group(null); P.stamp('KURAIGANA', 500, 440, { size: 120, color: 'navy', rot: -0.04 }); P.stamp('2 YEARS', 320, 1170, { size: 86, color: 'purple', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => { if (g === 'flier') { const u = eio(cl(k / (D * 0.8))); return { x: 520 * u, y: -60 * Math.sin(u * Math.PI) + 40 * u }; } if (g === 'swords') return { ox: 320, oy: 820, rot: Math.sin(k * 2) * 0.06 }; if (g === 'isle') return { y: Math.sin(k * 1.5) * 5 }; return null; }, sfx: [{ f: 0.05, kind: 'whoosh' }] });

  // 10 a cell door swings open; a ghost carries the key
  S.push({ draw: () => {
    const P = pen(711);
    const wall = [[160, 620], [560, 620], [560, 1080], [160, 1080]]; P.fill(wall, { color: 'gray', alpha: 0.5 }); P.hatch(wall, { gap: 22, alpha: 0.25 });
    P.group('door'); P.rect(200, 640, 320, 420, { w: 8, color: 'graphite' }); for (const x of [260, 320, 380, 440]) P.line(x, 640, x, 1060, { w: 8, color: 'graphite' }); P.line(200, 850, 520, 850, { w: 8, color: 'graphite' });
    P.group('ghost'); ghost(P, 760, 760, 90);
    P.circle(860, 860, 22, { w: 7, color: 'gold' }); P.line(860, 882, 860, 980, { w: 8, color: 'gold' }); P.line(860, 950, 885, 950, { w: 8, color: 'gold' }); P.line(860, 975, 880, 975, { w: 8, color: 'gold' });
    P.group(null); P.stamp('BREAKOUT!', 500, 440, { size: 124, color: 'red', rot: -0.04 }); P.stamp('RESCUE', 740, 1170, { size: 86, color: 'navy', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => g === 'door' ? { ox: 200, oy: 850, sx: 1 - 0.75 * eio(cl((k - D * 0.25) / (D * 0.45))) } : g === 'ghost' ? { y: Math.sin(k * 2.8) * 16, rot: Math.sin(k * 2) * 0.05, ox: 760, oy: 800 } : null, sfx: [{ f: 0.3, kind: 'clink' }] });

  // 11 outro
  S.push({ draw: () => {
    const P = pen(712);
    P.group('fruit'); fruit(P, 360, 720, 170);
    P.group('q'); P.stamp('?', 770, 650, { size: 380, color: 'purple', rot: 0.12 });
    P.group(null);
    P.stamp('WHICH FRUIT NEXT?', 480, 1030, { size: 80, color: 'navy', rot: -0.03 });
    P.stamp('COMMENT!', 480, 1160, { size: 76, color: 'red', rot: 0.04 });
    return P;
  }, anim: (g, k) => g === 'fruit' ? { ox: 360, oy: 720, y: Math.sin(k * 3) * 14, rot: Math.sin(k * 2) * 0.06 } : g === 'q' ? { ox: 770, oy: 760, rot: Math.sin(k * 5) * 0.12 } : null, sfx: [] });

  globalThis.FRUIT_SCENES = S;
})();
