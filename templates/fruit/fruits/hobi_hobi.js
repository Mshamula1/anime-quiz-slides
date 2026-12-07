// Devil Fruit Files #26: Hobi Hobi no Mi. One sketch per narration line (same order as hobi_hobi.json).
// Original drawings: an original round pink-and-lilac fruit with candy swirls (colour nod only, no official pattern or shape),
// a skull flag, a wind-up tin toy, empty photo frames, a contract scroll, a growth chart, a factory island, a helmet and arena arch,
// a broken chain, flaming grapes, confetti and hearts. No characters, no official designs.
(function () {
  const { pen, ellPoly } = globalThis.Sketch;
  const lumpPoly = (cx, cy, rx, ry, lump = 0.05, lumps = 6, rot = 0.3) => { const p = []; for (let i = 0; i <= 72; i++) { const a = rot + i / 72 * Math.PI * 2, r = 1 + lump * Math.sin(a * lumps); p.push([cx + Math.cos(a) * rx * r, cy + Math.sin(a) * ry * r]); } return p; };
  const starPoly = (cx, cy, r, n = 5, k = 0.45, rot = -Math.PI / 2) => { const p = []; for (let i = 0; i <= n * 2; i++) { const a = rot + i * Math.PI / n, rr = i % 2 ? r * k : r; p.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]); } return p; };
  function sparkle(P, x, y, r, color = 'sky') { const s = starPoly(x, y, r, 4, 0.3, 0); P.fill(s, { color, alpha: 0.95, speed: 6 }); P.path(s, { w: 3.5, overshoot: false, speed: 3 }); }
  function heart(P, x, y, s, color = 'pink') { const h = []; for (let i = 0; i <= 40; i++) { const t = i / 40 * Math.PI * 2; h.push([x + s * 16 * Math.pow(Math.sin(t), 3), y - s * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t))]); } P.fill(h, { color }); P.path(h, { w: 4, overshoot: false }); }
  // generic wind-up tin toy: a boxy robot body with a key (no character)
  function tinToy(P, x, y, s = 1) {
    const b = [[x - 70 * s, y - 120 * s], [x + 70 * s, y - 120 * s], [x + 70 * s, y + 40 * s], [x - 70 * s, y + 40 * s]]; P.fill(b, { color: 'sky' }); P.path([...b, b[0]], { w: 6, overshoot: false });
    const h = [[x - 50 * s, y - 210 * s], [x + 50 * s, y - 210 * s], [x + 50 * s, y - 120 * s], [x - 50 * s, y - 120 * s]]; P.fill(h, { color: 'cream' }); P.path([...h, h[0]], { w: 6, overshoot: false });
    P.fill(ellPoly(x - 20 * s, y - 170 * s, 10 * s, 10 * s), { color: 'graphite' }); P.fill(ellPoly(x + 20 * s, y - 170 * s, 10 * s, 10 * s), { color: 'graphite' });
    P.line(x, y - 210 * s, x, y - 240 * s, { w: 5 }); P.fill(ellPoly(x, y - 248 * s, 10 * s, 10 * s), { color: 'red' });
    for (let i = 0; i < 3; i++) P.fill(ellPoly(x, y - 90 * s + i * 40 * s, 9 * s, 9 * s), { color: 'gold' });
    P.rect(x - 60 * s, y + 40 * s, 40 * s, 50 * s, { w: 5 }); P.rect(x + 20 * s, y + 40 * s, 40 * s, 50 * s, { w: 5 });
  }
  function key(P, x, y, s = 1) { P.line(x, y, x + 60 * s, y, { w: 9, color: 'gold' }); P.circle(x + 80 * s, y - 18 * s, 18 * s, { w: 8, color: 'gold' }); P.circle(x + 80 * s, y + 18 * s, 18 * s, { w: 8, color: 'gold' }); }
  // the original fruit: a round pink body with lilac candy swirls and a curly stem
  function fruit(P, cx, cy, r, { sparkles = true } = {}) {
    const body = lumpPoly(cx, cy, r, r * 0.95, 0.05, 7);
    P.path(body, { w: 7, overshoot: false });
    P.curve([[cx - 4, cy - r * 0.92], [cx + 16, cy - r * 1.2], [cx - r * 0.1, cy - r * 1.35], [cx + r * 0.12, cy - r * 1.42]], { w: 8, color: 'brown' });
    const leaf = [[cx + 6, cy - r * 1.0], [cx + r * 0.45, cy - r * 1.32], [cx + r * 0.85, cy - r * 1.15], [cx + r * 0.6, cy - r * 0.97], [cx + 6, cy - r * 1.0]];
    P.curve(leaf, { w: 5.5 });
    P.fill(body, { color: '#f27bb5', alpha: 0.95 });
    P.fill(lumpPoly(cx + r * 0.2, cy + r * 0.25, r * 0.65, r * 0.55, 0.05, 4), { color: 'purple', alpha: 0.22, speed: 6 });
    for (const [dx, dy, s, rot] of [[-0.32, -0.1, 0.3, 0.2], [0.3, 0.28, 0.28, 2.2], [0.34, -0.38, 0.17, 4], [-0.28, 0.48, 0.17, 1]]) { const x = cx + dx * r, y = cy + dy * r, rr = s * r; const c = []; for (let i = 0; i <= 34; i++) { const a = rot + i / 34 * 9, q = rr * (i / 34); c.push([x + Math.cos(a) * q, y + Math.sin(a) * q]); } P.curve(c, { w: 7, color: 'lilac' }); }
    P.fill(ellPoly(cx - r * 0.42, cy - r * 0.6, r * 0.2, r * 0.1), { color: 'white', alpha: 0.7 });
    P.fill(leaf.slice(0, 4), { color: 'green', alpha: 0.9 });
    P.fill(ellPoly(cx + r * 0.1, cy + r * 1.05, r * 0.85, r * 0.13), { color: 'rgba(20,25,40,0.3)', alpha: 1, speed: 6 });
    if (sparkles) { sparkle(P, cx - r * 1.15, cy - r * 0.6, 26, 'pink'); sparkle(P, cx + r * 1.2, cy - r * 0.2, 20, 'gold'); sparkle(P, cx + r * 0.95, cy + r * 0.85, 16, 'sky'); }
  }
  const cl = (v) => Math.max(0, Math.min(1, v));
  const eio = (u) => (u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2), eout = (u) => 1 - Math.pow(1 - u, 3);
  const S = [];

  // 0 intro: the fruit floats, toy blocks drift up around it
  S.push({ draw: () => {
    const P = pen(2601);
    P.text('Hobi Hobi no Mi', 500, 400, { size: 96, speed: 3 });
    P.group('fruit'); fruit(P, 500, 770, 190);
    const block = (x, y, c, l) => { const b = [[x - 40, y - 40], [x + 40, y - 40], [x + 40, y + 40], [x - 40, y + 40]]; P.fill(b, { color: c }); P.path([...b, b[0]], { w: 5, overshoot: false }); P.text(l, x, y + 18, { size: 50, color: 'white' }); };
    P.group('_b1'); block(220, 960, 'red', 'T'); P.group('_b2'); block(790, 990, 'blue', 'O'); P.group('_b3'); block(820, 620, 'green', 'Y');
    P.group(null); P.stamp('HOBBY-HOBBY!', 500, 1170, { size: 104, color: 'pink', rot: -0.04 });
    return P;
  }, anim: (g, k) => { if (g === 'fruit') return { ox: 500, oy: 770, y: Math.sin(k * 2.4) * 14, rot: Math.sin(k * 1.8) * 0.05 }; const o = { _b1: 0, _b2: 0.33, _b3: 0.66 }[g]; if (o !== undefined) { const u = (k * 0.35 + o) % 1; return { y: -240 * u, x: Math.sin(k * 3 + o * 6) * 18, alpha: Math.sin(u * Math.PI) }; } return null; }, sfx: [{ f: 0.0, kind: 'swell' }] });

  // 1 a skull flag on a pole and a wrapped candy
  S.push({ draw: () => {
    const P = pen(2602);
    P.line(110, 1080, 890, 1080, { w: 6, color: 'graphite' });
    P.line(300, 1080, 300, 560, { w: 12, color: 'brown' });
    P.group('flag'); const fl = [[300, 570], [620, 590], [600, 780], [300, 770]]; P.fill(fl, { color: 'graphite' }); P.path([...fl, fl[0]], { w: 6, overshoot: false });
    P.fill(ellPoly(450, 660, 50, 46), { color: 'white' }); P.fill(ellPoly(432, 655, 12, 12), { color: 'graphite' }); P.fill(ellPoly(468, 655, 12, 12), { color: 'graphite' });
    P.line(390, 720, 510, 760, { w: 10, color: 'white' }); P.line(510, 720, 390, 760, { w: 10, color: 'white' });
    P.group('candy'); const c = ellPoly(700, 980, 70, 50); P.fill(c, { color: 'pink' }); P.path(c, { w: 6, overshoot: false }); P.fill([[630, 980], [570, 940], [580, 1020]], { color: 'purple' }); P.fill([[770, 980], [830, 940], [820, 1020]], { color: 'purple' });
    for (let i = 0; i < 3; i++) P.line(670 + i * 25, 940, 660 + i * 25, 1020, { w: 5, color: 'white' });
    P.group(null); P.stamp('PARAMECIA', 500, 440, { size: 120, color: 'navy', rot: -0.04 }); P.stamp('PIRATE OFFICER', 500, 1170, { size: 96, color: 'pink', rot: 0.03 });
    return P;
  }, anim: (g, k) => g === 'flag' ? { ox: 300, oy: 670, sx: 1 + 0.05 * Math.sin(k * 5), rot: Math.sin(k * 3) * 0.03 } : g === 'candy' ? { ox: 700, oy: 980, rot: Math.sin(k * 2.5) * 0.15, y: -Math.abs(Math.sin(k * 2.5)) * 20 } : null, sfx: [{ f: 0.1, kind: 'flap' }] });

  // 2 a magic spark zaps a top hat, which pops into a wind-up toy
  S.push({ draw: () => {
    const P = pen(2603);
    P.line(110, 1080, 890, 1080, { w: 6, color: 'graphite' });
    P.group('_hat'); const h = [[400, 1060], [600, 1060], [580, 860], [420, 860]]; P.fill(h, { color: 'graphite' }); P.path([...h, h[0]], { w: 6, overshoot: false }); P.fill([[340, 1060], [660, 1060], [660, 1080], [340, 1080]], { color: 'graphite' });
    P.group('_toy'); tinToy(P, 500, 990, 1); key(P, 570, 920, 0.8);
    P.group('_zap'); const z = [[150, 560], [260, 640], [220, 660], [340, 760], [300, 780], [440, 880]]; P.path(z, { w: 10, color: 'pink' }); sparkle(P, 150, 560, 30, 'pink');
    P.group(null); P.stamp('ONE TOUCH', 500, 440, { size: 130, color: 'pink', rot: -0.04 }); P.stamp('= A TOY!', 500, 1170, { size: 130, color: 'navy', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => { const t = D * 0.35; if (g === '_zap') return { alpha: cl(1 - Math.abs(k - t * 0.8) / (D * 0.15)) }; if (g === '_hat') return { ox: 500, oy: 1060, alpha: 1 - cl((k - t) / (D * 0.05)), s: 1 + 0.05 * Math.sin(k * 20) * (k < t ? 1 : 0) }; if (g === '_toy') { const v = cl((k - t) / (D * 0.08)); return { ox: 500, oy: 1080, alpha: v, s: 0.3 + 0.7 * eout(v), x: v >= 1 ? Math.sin(k * 6) * 40 : 0, rot: v >= 1 ? Math.sin(k * 12) * 0.04 : 0 }; } return null; }, sfx: [{ f: 0.25, kind: 'zip' }, { f: 0.36, kind: 'boing' }] });

  // 3 a row of photo frames; the pictures fade to blank question marks
  S.push({ draw: () => {
    const P = pen(2604);
    const frames = [[260, 760], [500, 700], [740, 760]];
    for (const [x, y] of frames) { const f = [[x - 100, y - 120], [x + 100, y - 120], [x + 100, y + 120], [x - 100, y + 120]]; P.fill(f, { color: 'brown' }); P.path([...f, f[0]], { w: 7, overshoot: false }); P.fill([[x - 80, y - 100], [x + 80, y - 100], [x + 80, y + 100], [x - 80, y + 100]], { color: 'cream' }); }
    P.group('_pics'); for (const [x, y] of frames) { heart(P, x, y - 10, 3.2, 'red'); }
    P.group('_q'); for (const [x, y] of frames) P.text('?', x, y + 40, { size: 120, color: 'gray' });
    P.group(null); P.stamp('FORGOTTEN', 500, 440, { size: 130, color: 'purple', rot: -0.04 }); P.stamp('EVEN BY FAMILY', 500, 1170, { size: 100, color: 'navy', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => { const v = cl((k - D * 0.3) / (D * 0.3)); if (g === '_pics') return { alpha: 1 - v, s: 1 }; if (g === '_q') return { alpha: v, y: -8 * Math.sin(k * 3) }; return null; }, sfx: [{ f: 0.3, kind: 'swell' }] });

  // 4 a contract scroll with a seal stamp coming down
  S.push({ draw: () => {
    const P = pen(2605);
    P.group('scroll'); const s = [[230, 580], [770, 580], [770, 1060], [230, 1060]]; P.fill(s, { color: 'cream' }); P.path([...s, s[0]], { w: 6, overshoot: false });
    P.fill([[200, 560], [800, 560], [800, 600], [200, 600]], { color: 'brown' }); P.fill([[200, 1040], [800, 1040], [800, 1080], [200, 1080]], { color: 'brown' });
    P.text('CONTRACT', 500, 680, { size: 64, color: 'navy' }); for (let i = 0; i < 5; i++) P.line(290, 740 + i * 44, 710, 740 + i * 44, { w: 4, color: 'gray' });
    P.line(300, 990, 520, 990, { w: 4 });
    P.group('_seal'); P.fill(ellPoly(640, 970, 60, 60), { color: 'red' }); P.circle(640, 970, 60, { w: 5 }); heart(P, 640, 960, 1.8, 'white');
    P.group(null); P.stamp('MUST OBEY', 500, 440, { size: 130, color: 'red', rot: -0.04 }); P.stamp('NO WAY OUT', 500, 1170, { size: 110, color: 'navy', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => { if (g === 'scroll') return { ox: 500, oy: 820, sy: 0.1 + 0.9 * eout(cl(k / (D * 0.3))) }; if (g === '_seal') { const v = cl((k - D * 0.45) / (D * 0.08)); return { ox: 640, oy: 970, alpha: v, s: 2 - eout(v) }; } return null; }, sfx: [{ f: 0.05, kind: 'flap' }, { f: 0.5, kind: 'thud' }] });

  // 5 a growth chart on the wall; the marker stops low, and a "no" sign appears
  S.push({ draw: () => {
    const P = pen(2606);
    P.group('chart'); const c = [[380, 540], [560, 540], [560, 1080], [380, 1080]]; P.fill(c, { color: 'yellow' }); P.path([...c, c[0]], { w: 6, overshoot: false });
    for (let i = 0; i < 12; i++) P.line(380, 1080 - i * 45, i % 2 ? 420 : 450, 1080 - i * 45, { w: 4 });
    P.group('_mark'); const m = [[560, 0], [620, -26], [620, 26]]; P.fill(m.map(([a, b]) => [a, 1080 + b]), { color: 'red' }); P.path([...m, m[0]].map(([a, b]) => [a, 1080 + b]), { w: 5, overshoot: false });
    P.group('_stop'); P.circle(760, 820, 90, { w: 14, color: 'red' }); P.line(700, 760, 820, 880, { w: 14, color: 'red' }); P.text('UP', 760, 800, { size: 46, color: 'navy' });
    P.group(null); P.stamp('SIDE EFFECT', 500, 440, { size: 120, color: 'purple', rot: -0.04 }); P.stamp('STOPPED GROWING', 500, 1170, { size: 72, color: 'red', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => { if (g === '_mark') { const u = eout(cl(k / (D * 0.35))); return { y: -330 * u + (k > D * 0.35 ? Math.sin(k * 20) * 3 : 0) }; } if (g === '_stop') { const v = cl((k - D * 0.4) / (D * 0.08)); return { ox: 760, oy: 820, alpha: v, s: 1.4 - 0.4 * eout(v) }; } return null; }, sfx: [{ f: 0.4, kind: 'thud' }] });

  // 6 an island with a factory, smoke and spinning gears
  S.push({ draw: () => {
    const P = pen(2607);
    P.group('_sea'); P.curve([[60, 1060], [200, 1030], [340, 1070], [480, 1030], [620, 1070], [760, 1030], [940, 1060]], { w: 8, color: 'blue' });
    P.group(null); const isl = lumpPoly(500, 1020, 380, 70, 0.06, 5); P.fill(isl, { color: 'green' }); P.path(isl, { w: 6, overshoot: false });
    const f = [[300, 980], [300, 800], [420, 860], [420, 800], [540, 860], [540, 800], [660, 860], [660, 980]]; P.fill(f, { color: 'gray' }); P.path([...f, f[0]], { w: 6, overshoot: false });
    P.rect(690, 640, 50, 340, { w: 6 }); P.fill([[690, 640], [740, 640], [740, 980], [690, 980]], { color: 'brown' });
    P.group('_smoke'); for (const [x, y, r] of [[715, 600, 40], [745, 540, 50], [700, 480, 58]]) { const s = ellPoly(x, y, r, r * 0.8); P.fill(s, { color: 'cream', alpha: 0.8 }); P.path(s, { w: 4, overshoot: false }); }
    P.group('_g1'); P.fill(starPoly(240, 700, 70, 8, 0.75, 0), { color: 'gold' }); P.circle(240, 700, 22, { w: 5 });
    P.group('_g2'); P.fill(starPoly(860, 720, 55, 8, 0.75, 0), { color: 'sky' }); P.circle(860, 720, 18, { w: 5 });
    P.group(null); P.stamp('DRESSROSA', 500, 440, { size: 130, color: 'red', rot: -0.04 }); P.stamp('FORCED TO WORK', 500, 1170, { size: 96, color: 'navy', rot: 0.03 });
    return P;
  }, anim: (g, k) => g === '_g1' ? { ox: 240, oy: 700, rot: k * 2 } : g === '_g2' ? { ox: 860, oy: 720, rot: -k * 2.6 } : g === '_smoke' ? { y: -((k * 40) % 80), alpha: 0.5 + 0.5 * Math.abs(Math.sin(k)) } : g === '_sea' ? { x: Math.sin(k * 2) * 25 } : null, sfx: [{ f: 0.1, kind: 'clink' }] });

  // 7 an arena arch with a crossed sword and a plumed helmet; a heart cracks
  S.push({ draw: () => {
    const P = pen(2608);
    P.line(110, 1080, 890, 1080, { w: 6, color: 'graphite' });
    const arch = [[180, 1080], [180, 700], [260, 600], [740, 600], [820, 700], [820, 1080], [700, 1080], [700, 760], [300, 760], [300, 1080]]; P.fill(arch, { color: '#c9a77a' }); P.path([...arch, arch[0]], { w: 6, overshoot: false });
    P.group('helm'); const hm = [[410, 1000], [410, 880], [450, 830], [550, 830], [590, 880], [590, 1000]]; P.fill(hm, { color: 'gray' }); P.path([...hm, hm[0]], { w: 6, overshoot: false }); P.line(440, 920, 560, 920, { w: 8, color: 'graphite' });
    P.fill([[470, 830], [500, 740], [530, 830]], { color: 'red' }); P.path([[470, 830], [500, 740], [530, 830]], { w: 4 });
    P.group('_sw'); P.line(300, 1060, 420, 820, { w: 10, color: 'gray' }); P.line(290, 1010, 330, 1030, { w: 10, color: 'gold' });
    P.group('_ht'); heart(P, 720, 520, 3.2, 'pink'); P.path([[720, 470], [700, 510], [730, 540], [710, 580]], { w: 5 });
    P.group(null); P.stamp('A LEGEND...', 500, 440, { size: 120, color: 'brown', rot: -0.04 }); P.stamp('FORGOTTEN DAD', 500, 1170, { size: 100, color: 'red', rot: 0.03 });
    return P;
  }, anim: (g, k) => g === 'helm' ? { ox: 500, oy: 1000, rot: Math.sin(k * 2) * 0.03 } : g === '_sw' ? { ox: 300, oy: 1060, rot: Math.sin(k * 3) * 0.05 } : g === '_ht' ? { ox: 720, oy: 520, s: 1 + 0.08 * Math.sin(k * 6), alpha: 0.6 + 0.4 * Math.abs(Math.sin(k * 2)) } : null, sfx: [{ f: 0.1, kind: 'clink' }] });

  // 8 a chain linking toy blocks; a "Zzz" appears and the chain snaps apart
  S.push({ draw: () => {
    const P = pen(2609);
    P.group('_l'); for (let i = 0; i < 3; i++) P.circle(230 + i * 70, 820, 36, { w: 10, color: 'gray' });
    P.group('_r'); for (let i = 0; i < 3; i++) P.circle(630 + i * 70, 820, 36, { w: 10, color: 'gray' });
    P.group('_z'); P.text('Zzz', 500, 660, { size: 110, color: 'blue' });
    P.group('_boom'); P.fill(starPoly(500, 820, 90, 8, 0.5), { color: 'yellow' }); P.path(starPoly(500, 820, 90, 8, 0.5), { w: 5, overshoot: false });
    P.group(null); P.stamp('WEAKNESS', 500, 440, { size: 130, color: 'red', rot: -0.04 }); P.stamp('KNOCKED OUT = FREE', 500, 1170, { size: 70, color: 'navy', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => { const v = eout(cl((k - D * 0.45) / (D * 0.2))); if (g === '_l') return { x: -60 * v, rot: -0.1 * v, ox: 300, oy: 820 }; if (g === '_r') return { x: 60 * v, rot: 0.1 * v, ox: 700, oy: 820 }; if (g === '_z') return { y: -20 * Math.sin(k * 2), alpha: cl(k / (D * 0.2)) * (0.6 + 0.4 * Math.sin(k * 3)) }; if (g === '_boom') { const b = cl((k - D * 0.45) / (D * 0.06)); return { ox: 500, oy: 820, alpha: b * (1 - cl((k - D * 0.6) / (D * 0.1))), s: 0.5 + b }; } return null; }, sfx: [{ f: 0.45, kind: 'thud' }] });

  // 9 a bunch of grapes in flames, with big exclamation marks
  S.push({ draw: () => {
    const P = pen(2610);
    P.group('_fire'); for (const [x, y, s] of [[380, 760, 1.2], [500, 700, 1.5], [620, 760, 1.2]]) { const f = [[x - 50 * s, y + 60], [x - 25 * s, y - 60 * s], [x, y - 20 * s], [x + 20 * s, y - 100 * s], [x + 50 * s, y + 60]]; P.fill(f, { color: 'orange' }); P.path([...f, f[0]], { w: 4, overshoot: false }); }
    P.group('grapes'); P.curve([[500, 740], [510, 700], [540, 680]], { w: 7, color: 'brown' });
    for (const [x, y] of [[440, 790], [500, 790], [560, 790], [470, 850], [530, 850], [500, 910], [410, 850], [590, 850], [470, 960], [530, 960], [500, 1020]]) { const g = ellPoly(x, y, 34, 34); P.fill(g, { color: 'red' }); P.path(g, { w: 4, overshoot: false }); P.fill(ellPoly(x - 10, y - 12, 8, 6), { color: 'white', alpha: 0.7 }); }
    P.group('_ex'); P.text('!!', 210, 860, { size: 160, color: 'red' }); P.text('!!', 800, 860, { size: 160, color: 'red' });
    P.group(null); P.stamp('SPICY GRAPE', 500, 440, { size: 120, color: 'orange', rot: -0.04 }); P.stamp('SHE FAINTED!', 500, 1170, { size: 110, color: 'red', rot: 0.03 });
    return P;
  }, anim: (g, k) => g === '_fire' ? { sy: 1 + 0.1 * Math.sin(k * 12), ox: 500, oy: 820, alpha: 0.75 + 0.25 * Math.sin(k * 9) } : g === 'grapes' ? { ox: 500, oy: 900, x: Math.sin(k * 30) * 4, rot: Math.sin(k * 3) * 0.05 } : g === '_ex' ? { ox: 500, oy: 820, s: 1 + 0.1 * Math.abs(Math.sin(k * 6)) } : null, sfx: [{ f: 0.1, kind: 'chomp' }, { f: 0.6, kind: 'boing' }] });

  // 10 toy blocks burst into confetti and hearts
  S.push({ draw: () => {
    const P = pen(2611);
    P.group('_conf'); const cols = ['red', 'blue', 'gold', 'green', 'pink', 'purple']; for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2, d = 160 + (i % 3) * 90; const x = 500 + Math.cos(a) * d, y = 800 + Math.sin(a) * d * 0.8; P.fill([[x, y], [x + 26, y + 6], [x + 20, y + 22], [x - 6, y + 16]], { color: cols[i % 6] }); }
    P.group('hearts'); heart(P, 500, 800, 5, 'pink'); heart(P, 330, 700, 2.4, 'red'); heart(P, 680, 920, 2.4, 'red');
    P.group('_sp'); sparkle(P, 260, 940, 26, 'gold'); sparkle(P, 760, 640, 26, 'gold'); sparkle(P, 520, 600, 18, 'sky');
    P.group(null); P.stamp('ALL BACK!', 500, 440, { size: 110, color: 'green', rot: -0.04 }); P.stamp('MEMORIES RETURN', 500, 1170, { size: 84, color: 'navy', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => { if (g === '_conf') { const v = eout(cl(k / (D * 0.4))); return { ox: 500, oy: 800, s: 0.2 + 0.8 * v, rot: k * 0.3, alpha: cl(k / (D * 0.1)) }; } if (g === 'hearts') return { ox: 500, oy: 800, s: 1 + 0.06 * Math.sin(k * 6) }; if (g === '_sp') return { alpha: 0.4 + 0.6 * Math.abs(Math.sin(k * 4)) }; return null; }, sfx: [{ f: 0.05, kind: 'swell' }, { f: 0.3, kind: 'beat' }] });

  // 11 outro
  S.push({ draw: () => {
    const P = pen(2612);
    P.group('fruit'); fruit(P, 360, 720, 170);
    P.group('q'); P.stamp('?', 770, 650, { size: 380, color: 'pink', rot: 0.12 });
    P.group(null);
    P.stamp('WHICH FRUIT NEXT?', 480, 1030, { size: 80, color: 'navy', rot: -0.03 });
    P.stamp('COMMENT!', 480, 1160, { size: 76, color: 'red', rot: 0.04 });
    return P;
  }, anim: (g, k) => g === 'fruit' ? { ox: 360, oy: 720, y: Math.sin(k * 3) * 14, rot: Math.sin(k * 2) * 0.06 } : g === 'q' ? { ox: 770, oy: 760, rot: Math.sin(k * 5) * 0.12 } : null, sfx: [] });

  globalThis.FRUIT_SCENES = S;
})();
