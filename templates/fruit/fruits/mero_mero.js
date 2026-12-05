// Devil Fruit Files #23: Mero Mero no Mi. One sketch per narration line (same order as mero_mero.json).
// Original drawings: an original round pink fruit with pale swirl curls (colour nod only, no official pattern or shape),
// hearts, a jungle island and crown, a stone block, a heart beam, heart-tipped arrows, a cannon, a shield, a generic boxy robot,
// a ship and a wave, test tubes. No characters, no official designs.
(function () {
  const { pen, ellPoly } = globalThis.Sketch;
  const lumpPoly = (cx, cy, rx, ry, lump = 0.05, lumps = 6, rot = 0.3) => { const p = []; for (let i = 0; i <= 72; i++) { const a = rot + i / 72 * Math.PI * 2, r = 1 + lump * Math.sin(a * lumps); p.push([cx + Math.cos(a) * rx * r, cy + Math.sin(a) * ry * r]); } return p; };
  const starPoly = (cx, cy, r, n = 5, k = 0.45, rot = -Math.PI / 2) => { const p = []; for (let i = 0; i <= n * 2; i++) { const a = rot + i * Math.PI / n, rr = i % 2 ? r * k : r; p.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]); } return p; };
  const heartPoly = (cx, cy, s) => { const p = []; for (let i = 0; i <= 60; i++) { const t = i / 60 * Math.PI * 2; p.push([cx + 16 * Math.pow(Math.sin(t), 3) * s / 16, cy - (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * s / 16]); } return p; };
  function sparkle(P, x, y, r, color = 'pink') { const s = starPoly(x, y, r, 4, 0.3, 0); P.fill(s, { color, alpha: 0.95, speed: 6 }); P.path(s, { w: 3.5, overshoot: false, speed: 3 }); }
  function heart(P, x, y, s, color = 'pink', w = 5) { const h = heartPoly(x, y, s); P.fill(h, { color }); P.path(h, { w, overshoot: false }); }
  const STONE = '#9a958c';
  // a generic stone block "statue": a tall rounded block with cracks
  function stoneBlock(P, cx, cy, s = 1, color = STONE, cracks = true) {
    const b = [[cx - 70 * s, cy + 110 * s], [cx - 80 * s, cy - 40 * s], [cx - 55 * s, cy - 110 * s], [cx, cy - 130 * s], [cx + 55 * s, cy - 110 * s], [cx + 80 * s, cy - 40 * s], [cx + 70 * s, cy + 110 * s]];
    P.fill(b, { color }); P.path([...b, b[0]], { w: 6, overshoot: false });
    if (cracks) { P.path([[cx - 20 * s, cy - 120 * s], [cx - 5 * s, cy - 80 * s], [cx - 25 * s, cy - 50 * s], [cx - 10 * s, cy - 10 * s]], { w: 4 }); P.path([[cx + 40 * s, cy + 40 * s], [cx + 25 * s, cy + 70 * s], [cx + 45 * s, cy + 100 * s]], { w: 4 }); }
    P.fill([[cx - 100 * s, cy + 110 * s], [cx + 100 * s, cy + 110 * s], [cx + 90 * s, cy + 140 * s], [cx - 90 * s, cy + 140 * s]], { color: '#7d786f' });
  }
  function arrow(P, x, y, ang, len = 190, color = 'pink') {
    const dx = Math.cos(ang), dy = Math.sin(ang);
    P.line(x - dx * len, y - dy * len, x, y, { w: 7, color: 'brown' });
    const hx = x + dx * 26, hy = y + dy * 26; const h = heartPoly(0, 0, 30).map(([a, b]) => [hx + a * Math.cos(ang - Math.PI / 2) - b * Math.sin(ang - Math.PI / 2), hy + a * Math.sin(ang - Math.PI / 2) + b * Math.cos(ang - Math.PI / 2)]);
    P.fill(h, { color }); P.path(h, { w: 4, overshoot: false });
    const tx = x - dx * len, ty = y - dy * len; P.line(tx, ty, tx - dx * 30 + dy * 22, ty - dy * 30 - dx * 22, { w: 5, color: 'red' }); P.line(tx, ty, tx - dx * 30 - dy * 22, ty - dy * 30 + dx * 22, { w: 5, color: 'red' });
  }
  // the original fruit: round pink body with pale curl marks and a little leaf
  function fruit(P, cx, cy, r, { sparkles = true } = {}) {
    const body = lumpPoly(cx, cy, r, r * 0.95, 0.04, 6);
    P.path(body, { w: 7, overshoot: false });
    P.curve([[cx + 4, cy - r * 0.92], [cx + 14, cy - r * 1.18], [cx - r * 0.05, cy - r * 1.32], [cx - r * 0.2, cy - r * 1.28]], { w: 8, color: 'brown' });
    const leaf = [[cx + 8, cy - r * 1.0], [cx + r * 0.42, cy - r * 1.34], [cx + r * 0.85, cy - r * 1.18], [cx + r * 0.6, cy - r * 0.98], [cx + 8, cy - r * 1.0]];
    P.curve(leaf, { w: 5.5 });
    P.fill(body, { color: 'pink', alpha: 0.98 });
    P.fill(lumpPoly(cx + r * 0.2, cy + r * 0.25, r * 0.65, r * 0.55, 0.05, 4), { color: 'red', alpha: 0.3, speed: 6 });
    for (const [dx, dy, s] of [[-0.35, -0.1, 0.3], [0.32, 0.28, 0.26], [0.3, -0.42, 0.18], [-0.25, 0.5, 0.16]]) { const x = cx + dx * r, y = cy + dy * r, rr = s * r; const c = []; for (let i = 0; i <= 30; i++) { const a = i / 30 * 4.6, q = rr * (1 - i / 40); c.push([x + Math.cos(a) * q, y + Math.sin(a) * q]); } P.curve(c, { w: 7, color: 'cream' }); }
    P.fill(ellPoly(cx - r * 0.42, cy - r * 0.6, r * 0.2, r * 0.1), { color: 'white', alpha: 0.7 });
    P.fill(leaf.slice(0, 4), { color: 'green', alpha: 0.9 });
    P.fill(ellPoly(cx + r * 0.1, cy + r * 1.05, r * 0.85, r * 0.13), { color: 'rgba(20,25,40,0.3)', alpha: 1, speed: 6 });
    if (sparkles) { sparkle(P, cx - r * 1.15, cy - r * 0.6, 26, 'pink'); sparkle(P, cx + r * 1.2, cy - r * 0.2, 20, 'gold'); sparkle(P, cx + r * 0.95, cy + r * 0.85, 16, 'pink'); }
  }
  const cl = (v) => Math.max(0, Math.min(1, v));
  const eio = (u) => (u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2), eout = (u) => 1 - Math.pow(1 - u, 3);
  const S = [];

  // 0 intro: the fruit floats, little hearts drift up around it
  S.push({ draw: () => {
    const P = pen(2301);
    P.text('Mero Mero no Mi', 500, 400, { size: 96, speed: 3 });
    P.group('fruit'); fruit(P, 500, 760, 190);
    P.group('_h1'); heart(P, 250, 900, 34, 'pink'); P.group('_h2'); heart(P, 770, 960, 28, 'red'); P.group('_h3'); heart(P, 820, 620, 24, 'pink');
    P.group(null); P.stamp('LOVE-LOVE!', 500, 1170, { size: 110, color: 'pink', rot: -0.04 });
    return P;
  }, anim: (g, k) => { if (g === 'fruit') return { ox: 500, oy: 760, y: Math.sin(k * 2.4) * 14, rot: Math.sin(k * 1.8) * 0.05 }; const o = { _h1: 0, _h2: 0.33, _h3: 0.66 }[g]; if (o !== undefined) { const u = (k * 0.35 + o) % 1; return { y: -260 * u, x: Math.sin(k * 3 + o * 6) * 18, alpha: Math.sin(u * Math.PI) }; } return null; }, sfx: [{ f: 0.0, kind: 'swell' }] });

  // 1 a jungle island with a palm tree and a crown on top
  S.push({ draw: () => {
    const P = pen(2302);
    P.curve([[90, 1060], [300, 1040], [500, 1070], [700, 1040], [920, 1060]], { w: 6, color: 'blue' });
    const isl = [[180, 1050], [300, 900], [520, 860], [740, 910], [840, 1050]]; P.fill(isl, { color: 'green', alpha: 0.8 }); P.curve(isl, { w: 6 });
    P.group('palm'); P.curve([[360, 900], [350, 780], [380, 660]], { w: 12, color: 'brown' }); for (const [ex, ey] of [[260, 680], [300, 620], [460, 620], [500, 690]]) { const lf = [[380, 660], [(380 + ex) / 2, Math.min(660, ey) - 40], [ex, ey]]; P.curve(lf, { w: 9, color: 'green' }); }
    P.group('crown'); const cr = [[560, 860], [760, 860], [790, 720], [720, 780], [660, 690], [600, 780], [530, 720]]; P.fill(cr, { color: 'gold' }); P.path([...cr, cr[0]], { w: 7, overshoot: false }); for (const x of [600, 660, 720]) P.fill(ellPoly(x, 830, 13, 13), { color: 'pink' });
    P.group('_sp'); sparkle(P, 820, 680, 26, 'gold'); sparkle(P, 500, 760, 18, 'gold');
    P.group(null); P.stamp('PARAMECIA', 500, 440, { size: 120, color: 'navy', rot: -0.04 }); P.stamp('PIRATE EMPRESS', 500, 1170, { size: 84, color: 'pink', rot: 0.03 });
    return P;
  }, anim: (g, k) => g === 'palm' ? { ox: 360, oy: 900, rot: Math.sin(k * 1.8) * 0.05 } : g === 'crown' ? { ox: 660, oy: 860, rot: Math.sin(k * 2.2) * 0.07, y: -Math.abs(Math.sin(k * 2.2)) * 16 } : g === '_sp' ? { alpha: 0.4 + 0.6 * Math.abs(Math.sin(k * 4)) } : null, sfx: [{ f: 0.15, kind: 'clink' }] });

  // 2 a heart flies into a colourful block, which turns to grey stone
  S.push({ draw: () => {
    const P = pen(2303);
    P.line(80, 1060, 920, 1060, { w: 6, color: 'graphite' });
    P.group('stone'); stoneBlock(P, 380, 920, 1.05);
    P.group('warm'); stoneBlock(P, 380, 920, 1.05, '#ffb36b', false);
    P.group('heart'); heart(P, 780, 640, 70, 'pink');
    P.group(null); P.stamp('FALL FOR HER...', 500, 440, { size: 92, color: 'pink', rot: -0.04 }); P.stamp('STONE!', 720, 1170, { size: 110, color: 'graphite', rot: 0.05 });
    return P;
  }, anim: (g, k, D) => { const u = eio(cl(k / (D * 0.4))); if (g === 'heart') return { ox: 780, oy: 640, x: -400 * u, y: 250 * u, s: 1 - 0.5 * u, alpha: 1 - cl((k - D * 0.38) / (D * 0.06)) }; if (g === 'warm') return { alpha: 1 - cl((k - D * 0.4) / (D * 0.25)) }; if (g === 'stone') { const v = cl((k - D * 0.45) / (D * 0.1)); return { ox: 380, oy: 1060, rot: v * (1 - v) * 0.2 * Math.sin(k * 30) }; } return null; }, sfx: [{ f: 0.05, kind: 'whoosh' }, { f: 0.42, kind: 'thud' }] });

  // 3 a heart-shaped frame shoots a pink beam across the page
  S.push({ draw: () => {
    const P = pen(2304);
    P.group('frame'); P.path(heartPoly(250, 780, 140), { w: 12, color: 'red', overshoot: false }); P.path(heartPoly(250, 780, 100), { w: 6, color: 'pink', overshoot: false });
    P.group('_beam'); const bm = [[330, 720], [900, 640], [900, 920], [330, 840]]; P.fill(bm, { color: 'pink', alpha: 0.75 }); P.path([[330, 720], [900, 640]], { w: 5, color: 'red' }); P.path([[330, 840], [900, 920]], { w: 5, color: 'red' }); for (const [x, y] of [[500, 780], [650, 760], [800, 800]]) heart(P, x, y, 30, 'white', 3);
    P.group('_sp'); sparkle(P, 180, 600, 26, 'pink'); sparkle(P, 380, 960, 20, 'gold');
    P.group(null); P.stamp('MELLOW!', 500, 440, { size: 130, color: 'pink', rot: -0.04 }); P.stamp('HEART BEAM', 500, 1170, { size: 100, color: 'red', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => { if (g === 'frame') return { ox: 250, oy: 780, s: 1 + 0.05 * Math.sin(k * 6) }; if (g === '_beam') { const u = eout(cl((k - D * 0.15) / (D * 0.3))); return { ox: 330, oy: 780, sx: 0.02 + 0.98 * u, sy: 1 + 0.06 * Math.sin(k * 12), alpha: u }; } if (g === '_sp') return { alpha: 0.4 + 0.6 * Math.abs(Math.sin(k * 4)) }; return null; }, sfx: [{ f: 0.15, kind: 'zip' }, { f: 0.3, kind: 'swell' }] });

  // 4 heart-tipped arrows rain down; a kick-mark star cracks a stone block
  S.push({ draw: () => {
    const P = pen(2305);
    P.line(80, 1070, 920, 1070, { w: 6, color: 'graphite' });
    P.group('rock'); stoneBlock(P, 720, 940, 0.85);
    P.group('_star'); const st = starPoly(720, 860, 90, 8, 0.5); P.fill(st, { color: 'yellow', alpha: 0.85 }); P.path(st, { w: 5, overshoot: false });
    P.group('arrows'); for (const [x, y] of [[260, 640], [400, 580], [180, 820], [330, 760], [470, 720], [260, 950]]) arrow(P, x, y, 1.05, 150);
    P.group(null); P.stamp('SLAVE ARROW', 500, 440, { size: 110, color: 'pink', rot: -0.04 }); P.stamp('PERFUME FEMUR', 500, 1170, { size: 90, color: 'purple', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => { if (g === 'arrows') { const u = (k * 0.9) % 1; return { x: 90 * u, y: 160 * u, alpha: Math.min(1, Math.sin(u * Math.PI) * 2) }; } if (g === '_star') { const u = cl((k - D * 0.45) / (D * 0.15)); return { ox: 720, oy: 860, s: 0.2 + 0.9 * eout(u) + 0.04 * Math.sin(k * 10), alpha: u }; } if (g === 'rock') { const v = cl((k - D * 0.5) / (D * 0.2)); return { ox: 720, oy: 1070, rot: v * (1 - v) * 0.25 * Math.sin(k * 25) }; } return null; }, sfx: [{ f: 0.05, kind: 'zip' }, { f: 0.25, kind: 'zip' }, { f: 0.47, kind: 'thud' }] });

  // 5 a cannon fires; the ball turns to stone mid-air and shatters
  S.push({ draw: () => {
    const P = pen(2306);
    P.group('cannon');
    const br = [[150, 900], [380, 820], [400, 880], [170, 960]]; P.fill(br, { color: 'graphite', alpha: 0.85 }); P.path([...br, br[0]], { w: 7, overshoot: false });
    P.fill(ellPoly(230, 980, 60, 60), { color: 'brown' }); P.circle(230, 980, 60, { w: 6 }); P.circle(230, 980, 14, { w: 5 });
    P.group('ball'); P.fill(ellPoly(450, 830, 46, 46), { color: 'graphite' }); P.circle(450, 830, 46, { w: 5 });
    P.group('_stoneball'); P.fill(ellPoly(450, 830, 46, 46), { color: STONE }); P.circle(450, 830, 46, { w: 5 }); P.path([[430, 800], [450, 830], [440, 860]], { w: 4 });
    P.group('_pieces'); for (const [x, y] of [[700, 760], [760, 720], [800, 790], [740, 830], [690, 820]]) { const pc = lumpPoly(x, y, 22, 16, 0.2, 3); P.fill(pc, { color: STONE }); P.path(pc, { w: 4, overshoot: false }); }
    P.group(null); P.stamp('EVEN OBJECTS!', 500, 440, { size: 82, color: 'navy', rot: -0.04 }); P.stamp('SMASH!', 640, 1170, { size: 120, color: 'red', rot: 0.05 });
    return P;
  }, anim: (g, k, D) => { const u = eout(cl((k - D * 0.08) / (D * 0.4))); const flyX = 300 * u, flyY = -60 * u; if (g === 'cannon') return { ox: 230, oy: 980, x: -20 * Math.max(0, 1 - k / (D * 0.12)) * (k > D * 0.08 ? 1 : 0) }; if (g === 'ball') return { x: flyX, y: flyY, alpha: 1 - cl((k - D * 0.3) / (D * 0.1)) }; if (g === '_stoneball') { const show = cl((k - D * 0.3) / (D * 0.1)); return { x: flyX, y: flyY, alpha: show * (1 - cl((k - D * 0.55) / (D * 0.04))) }; } if (g === '_pieces') { const v = eout(cl((k - D * 0.55) / (D * 0.35))); return { ox: 750, oy: 780, s: 0.4 + 0.9 * v, y: 120 * v * v, alpha: cl((k - D * 0.55) / (D * 0.04)) }; } return null; }, sfx: [{ f: 0.08, kind: 'thud' }, { f: 0.55, kind: 'clink' }] });

  // 6 a stone block; little hearts float over and it turns warm and colourful again
  S.push({ draw: () => {
    const P = pen(2307);
    P.line(80, 1060, 920, 1060, { w: 6, color: 'graphite' });
    P.group('stone'); stoneBlock(P, 640, 920, 1.05);
    P.group('_warm'); stoneBlock(P, 640, 920, 1.05, '#ffb36b', false); sparkle(P, 760, 720, 26, 'gold'); sparkle(P, 520, 760, 20, 'pink');
    P.group('_k1'); heart(P, 220, 760, 32, 'pink'); P.group('_k2'); heart(P, 200, 860, 26, 'red'); P.group('_k3'); heart(P, 260, 680, 22, 'pink');
    P.group(null); P.stamp('BLOWN KISS', 500, 440, { size: 120, color: 'pink', rot: -0.04 }); P.stamp('ONLY HER!', 500, 1170, { size: 110, color: 'navy', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => { const o = { _k1: 0, _k2: 0.08, _k3: 0.16 }[g]; if (o !== undefined) { const u = eio(cl((k - D * o) / (D * 0.4))); return { x: 400 * u, y: Math.sin(u * Math.PI) * -80 + 60 * u, alpha: cl(k / (D * 0.05)) * (1 - cl((k - D * (o + 0.4)) / (D * 0.06))) }; } if (g === '_warm') { const v = cl((k - D * 0.5) / (D * 0.2)); return { alpha: v, ox: 640, oy: 1060, y: -Math.abs(Math.sin(k * 5)) * 14 * v }; } if (g === 'stone') return { alpha: 1 - cl((k - D * 0.5) / (D * 0.2)) }; return null; }, sfx: [{ f: 0.05, kind: 'swell' }, { f: 0.5, kind: 'boing' }] });

  // 7 a pink beam hits a glowing heart shield and bounces away
  S.push({ draw: () => {
    const P = pen(2308);
    P.group('shield'); const sh = [[560, 600], [860, 600], [860, 820], [710, 1000], [560, 820]]; P.fill(sh, { color: 'sky', alpha: 0.85 }); P.path([...sh, sh[0]], { w: 8, overshoot: false }); heart(P, 710, 770, 80, 'white', 5);
    P.group('_glow'); sparkle(P, 900, 620, 28, 'gold'); sparkle(P, 540, 980, 22, 'gold'); sparkle(P, 880, 940, 18, 'white');
    P.group('beam'); const bm = [[100, 760], [520, 770], [520, 830], [100, 840]]; P.fill(bm, { color: 'pink', alpha: 0.8 }); P.path([[100, 760], [520, 770]], { w: 5, color: 'red' }); P.path([[100, 840], [520, 830]], { w: 5, color: 'red' });
    P.group('_bounce'); heart(P, 480, 760, 34, 'pink'); heart(P, 470, 860, 26, 'pink');
    P.group(null); P.stamp('PURE HEART', 500, 440, { size: 120, color: 'blue', rot: -0.04 }); P.stamp('IMMUNE!', 500, 1170, { size: 120, color: 'green', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => { if (g === 'shield') return { ox: 710, oy: 800, s: 1 + 0.03 * Math.sin(k * 6) }; if (g === '_glow') return { alpha: 0.4 + 0.6 * Math.abs(Math.sin(k * 4)) }; if (g === 'beam') return { ox: 100, oy: 800, sx: 0.05 + 0.95 * eout(cl(k / (D * 0.25))) }; if (g === '_bounce') { const u = (k * 0.7) % 1; return { x: -380 * u, y: (u < 0.5 ? -1 : 1) * 0 + Math.sin(u * Math.PI) * -160, alpha: cl((k - D * 0.25) / (D * 0.05)) * (1 - u) }; } return null; }, sfx: [{ f: 0.1, kind: 'zip' }, { f: 0.28, kind: 'boing' }] });

  // 8 a generic boxy robot marching, frozen grey mid-step
  S.push({ draw: () => {
    const P = pen(2309);
    P.line(80, 1080, 920, 1080, { w: 6, color: 'graphite' });
    const robot = (col) => {
      const hd = [[430, 600], [570, 600], [570, 700], [430, 700]]; P.fill(hd, { color: col }); P.path([...hd, hd[0]], { w: 6, overshoot: false }); P.line(500, 600, 500, 560, { w: 6 }); P.fill(ellPoly(500, 552, 12, 12), { color: 'red' });
      P.fill(ellPoly(470, 650, 14, 14), { color: 'yellow' }); P.fill(ellPoly(530, 650, 14, 14), { color: 'yellow' });
      const bd = [[400, 710], [600, 710], [600, 900], [400, 900]]; P.fill(bd, { color: col }); P.path([...bd, bd[0]], { w: 6, overshoot: false }); P.rect(450, 760, 100, 60, { w: 4 });
      P.line(400, 740, 330, 850, { w: 14 }); P.line(600, 740, 670, 850, { w: 14 }); P.line(450, 900, 430, 1070, { w: 16 }); P.line(550, 900, 590, 1070, { w: 16 });
    };
    P.group('_stone'); robot(STONE); P.path([[460, 720], [480, 790], [460, 860]], { w: 4 });
    P.group('bot'); robot('sky');
    P.group('_h'); heart(P, 760, 600, 40, 'pink');
    P.group(null); P.stamp('MARINEFORD', 500, 440, { size: 120, color: 'navy', rot: -0.04 }); P.stamp('ROBOTS FROZEN', 500, 1170, { size: 96, color: 'graphite', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => { const frozen = cl((k - D * 0.45) / (D * 0.12)); const step = (1 - frozen) * Math.sin(k * 7); if (g === 'bot') return { ox: 500, oy: 1070, x: -120 + 60 * cl(k / (D * 0.45)), rot: step * 0.04, alpha: 1 - frozen }; if (g === '_stone') return { ox: 500, oy: 1070, x: -60, alpha: frozen }; if (g === '_h') { const u = eio(cl((k - D * 0.15) / (D * 0.3))); return { x: -300 * u, y: 120 * u, alpha: cl((k - D * 0.15) / (D * 0.05)) * (1 - cl((k - D * 0.44) / (D * 0.04))) }; } return null; }, sfx: [{ f: 0.05, kind: 'beat' }, { f: 0.45, kind: 'thud' }] });

  // 9 a dark-sailed ship heads for the island; a big wave pushes it back
  S.push({ draw: () => {
    const P = pen(2310);
    P.curve([[70, 1070], [300, 1050], [500, 1080], [700, 1050], [940, 1070]], { w: 6, color: 'blue' });
    const isl = [[100, 1060], [180, 900], [320, 860], [420, 1060]]; P.fill(isl, { color: 'green', alpha: 0.8 }); P.curve(isl, { w: 6 }); P.curve([[230, 880], [225, 790], [250, 720]], { w: 9, color: 'brown' }); P.curve([[250, 720], [190, 700], [160, 740]], { w: 7, color: 'green' }); P.curve([[250, 720], [310, 700], [340, 740]], { w: 7, color: 'green' });
    P.group('ship'); const hull = [[620, 980], [900, 980], [860, 1060], [660, 1060]]; P.fill(hull, { color: 'brown' }); P.path([...hull, hull[0]], { w: 7, overshoot: false }); P.line(760, 980, 760, 720, { w: 10, color: 'brown' }); const sail = [[680, 740], [840, 740], [850, 940], [670, 940]]; P.fill(sail, { color: 'graphite', alpha: 0.85 }); P.path([...sail, sail[0]], { w: 5, overshoot: false }); P.line(720, 800, 800, 880, { w: 8, color: 'white' }); P.line(800, 800, 720, 880, { w: 8, color: 'white' });
    P.group('_wave'); const wv = [[460, 1070], [500, 900], [580, 820], [660, 840], [600, 880], [580, 960], [640, 1070]]; P.fill(wv, { color: 'sky' }); P.curve(wv, { w: 6, color: 'blue' });
    P.group(null); P.stamp('AMAZON LILY', 500, 440, { size: 110, color: 'green', rot: -0.04 }); P.stamp('HANDS OFF!', 500, 1170, { size: 110, color: 'red', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => { const a = eio(cl(k / (D * 0.45))), b = eio(cl((k - D * 0.55) / (D * 0.35))); if (g === 'ship') return { ox: 760, oy: 1060, x: -120 * a + 300 * b, rot: Math.sin(k * 3) * 0.04 }; if (g === '_wave') { const v = cl((k - D * 0.45) / (D * 0.15)); return { ox: 560, oy: 1070, s: 0.3 + 0.7 * eout(v), x: 260 * b, alpha: v * (1 - cl((k - D * 0.85) / (D * 0.1))) }; } return null; }, sfx: [{ f: 0.1, kind: 'whoosh' }, { f: 0.5, kind: 'thud' }] });

  // 10 a heart goes into a test tube; a small cute heart with a bow pops out of the flask
  S.push({ draw: () => {
    const P = pen(2311);
    P.group('tube'); const tb = [[230, 600], [310, 600], [310, 960], [270, 1000], [230, 960]]; P.fill([[234, 800], [306, 800], [306, 960], [270, 996], [234, 960]], { color: 'green', alpha: 0.7 }); P.path([...tb], { w: 6, overshoot: false });
    P.group('flask'); const fl = [[640, 620], [720, 620], [720, 760], [840, 1040], [520, 1040], [640, 760]]; P.fill([[600, 880], [760, 880], [840, 1040], [520, 1040]], { color: 'green', alpha: 0.6 }); P.path([...fl, fl[0]], { w: 6, overshoot: false });
    P.line(310, 640, 640, 640, { w: 6, color: 'gray' });
    P.group('big'); heart(P, 270, 520, 50, 'pink');
    P.group('_cute'); heart(P, 680, 520, 46, 'pink'); P.fill([[650, 470], [680, 485], [650, 500]], { color: 'red' }); P.fill([[710, 470], [680, 485], [710, 500]], { color: 'red' }); P.fill(ellPoly(680, 485, 8, 8), { color: 'red' }); sparkle(P, 760, 470, 18, 'gold');
    P.group('_bub'); for (const [x, y] of [[680, 940], [650, 980], [720, 990]]) P.circle(x, y, 12, { w: 4, color: 'green' });
    P.group(null); P.stamp('COPIED!', 500, 410, { size: 120, color: 'green', rot: -0.04 }); P.stamp('CUTENESS POWER', 500, 1170, { size: 86, color: 'pink', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => { if (g === 'big') { const u = eio(cl(k / (D * 0.3))); return { ox: 270, oy: 520, y: 260 * u, s: 1 - 0.6 * u, alpha: 1 - cl((k - D * 0.28) / (D * 0.05)) }; } if (g === '_cute') { const u = eout(cl((k - D * 0.45) / (D * 0.25))); return { ox: 680, oy: 520, y: 220 * (1 - u) - Math.abs(Math.sin(k * 4)) * 14 * u, s: 0.3 + 0.7 * u, alpha: cl((k - D * 0.45) / (D * 0.05)) }; } if (g === '_bub') { const u = (k * 1.2) % 1; return { y: -120 * u, alpha: 1 - u }; } if (g === 'flask') return { ox: 680, oy: 1040, rot: cl((k - D * 0.3) / (D * 0.15)) * (1 - cl((k - D * 0.45) / (D * 0.1))) * Math.sin(k * 30) * 0.04 }; return null; }, sfx: [{ f: 0.1, kind: 'whoosh' }, { f: 0.45, kind: 'boing' }] });

  // 11 outro
  S.push({ draw: () => {
    const P = pen(2312);
    P.group('fruit'); fruit(P, 360, 720, 170);
    P.group('q'); P.stamp('?', 770, 650, { size: 380, color: 'pink', rot: 0.12 });
    P.group(null);
    P.stamp('WHICH FRUIT NEXT?', 480, 1030, { size: 80, color: 'navy', rot: -0.03 });
    P.stamp('COMMENT!', 480, 1160, { size: 76, color: 'red', rot: 0.04 });
    return P;
  }, anim: (g, k) => g === 'fruit' ? { ox: 360, oy: 720, y: Math.sin(k * 3) * 14, rot: Math.sin(k * 2) * 0.06 } : g === 'q' ? { ox: 770, oy: 760, rot: Math.sin(k * 5) * 0.12 } : null, sfx: [] });

  globalThis.FRUIT_SCENES = S;
})();
