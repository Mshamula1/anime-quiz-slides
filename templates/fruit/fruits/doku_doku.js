// Devil Fruit Files #16: Doku Doku no Mi. One sketch per narration line (same order as doku_doku.json).
// Original drawings: an original purple fruit with green drips (colour nod only, no official pattern or shape), a generic prison tower,
// a watering can and flower, flasks, a shield, a three-headed poison serpent, fog, bars, a heartbeat line, a generic horned shadow, a toilet and clock.
// No characters, no official designs.
(function () {
  const { pen, ellPoly } = globalThis.Sketch;
  const lumpPoly = (cx, cy, rx, ry, lump = 0.05, lumps = 6, rot = 0.3) => { const p = []; for (let i = 0; i <= 72; i++) { const a = rot + i / 72 * Math.PI * 2, r = 1 + lump * Math.sin(a * lumps); p.push([cx + Math.cos(a) * rx * r, cy + Math.sin(a) * ry * r]); } return p; };
  const starPoly = (cx, cy, r, n = 5, k = 0.45, rot = -Math.PI / 2) => { const p = []; for (let i = 0; i <= n * 2; i++) { const a = rot + i * Math.PI / n, rr = i % 2 ? r * k : r; p.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]); } return p; };
  function sparkle(P, x, y, r, color = 'lilac') { const s = starPoly(x, y, r, 4, 0.3, 0); P.fill(s, { color, alpha: 0.95, speed: 6 }); P.path(s, { w: 3.5, overshoot: false, speed: 3 }); }
  const VENOM = '#7a3fb8', SLIME = '#7ccf4a';
  function bubble(P, x, y, r, color = SLIME) { P.fill(ellPoly(x, y, r, r), { color, alpha: 0.85, speed: 6 }); P.circle(x, y, r, { w: 4 }); P.fill(ellPoly(x - r * 0.35, y - r * 0.35, r * 0.25, r * 0.16), { color: 'white', alpha: 0.8, speed: 6 }); }
  function drip(P, x, y, len, color = SLIME) { const d = [[x - 14, y], [x + 14, y], [x + 12, y + len], [x, y + len + 22], [x - 12, y + len]]; P.fill(d, { color }); P.path([...d, d[0]], { w: 4, overshoot: false }); }
  function puddle(P, cx, cy, rx, ry, color = VENOM) { const c = lumpPoly(cx, cy, rx, ry, 0.1, 7); P.fill(c, { color, alpha: 0.85 }); P.path(c, { w: 5, overshoot: false }); }
  function skull(P, cx, cy, s, color = 'white') {
    const h = lumpPoly(cx, cy, 40 * s, 36 * s, 0.03, 4); P.fill(h, { color }); P.path(h, { w: 5, overshoot: false });
    const j = [[cx - 22 * s, cy + 26 * s], [cx + 22 * s, cy + 26 * s], [cx + 18 * s, cy + 52 * s], [cx - 18 * s, cy + 52 * s]]; P.fill(j, { color }); P.path([...j, j[0]], { w: 5, overshoot: false });
    P.fill(ellPoly(cx - 15 * s, cy + 2 * s, 10 * s, 11 * s), { color: 'graphite' }); P.fill(ellPoly(cx + 15 * s, cy + 2 * s, 10 * s, 11 * s), { color: 'graphite' });
    for (let i = -1; i <= 1; i++) P.line(cx + i * 10 * s, cy + 30 * s, cx + i * 10 * s, cy + 50 * s, { w: 3 });
  }
  // the original fruit: plump purple body, green drip swirls, curly stem
  function fruit(P, cx, cy, r, { sparkles = true } = {}) {
    const body = lumpPoly(cx, cy, r * 0.95, r, 0.05, 5);
    P.path(body, { w: 7, overshoot: false });
    P.curve([[cx, cy - r * 0.95], [cx - 10, cy - r * 1.2], [cx + r * 0.1, cy - r * 1.35], [cx + r * 0.25, cy - r * 1.25]], { w: 8, color: 'green' });
    const leaf = [[cx - 8, cy - r * 1.02], [cx - r * 0.45, cy - r * 1.36], [cx - r * 0.85, cy - r * 1.2], [cx - r * 0.6, cy - r * 1.0], [cx - 8, cy - r * 1.02]];
    P.curve(leaf, { w: 5.5 });
    P.fill(body, { color: VENOM, alpha: 0.98 });
    for (const [sx, sy, a] of [[-0.45, -0.2, 0], [0.25, 0.15, 1], [-0.1, 0.55, 2]]) { const sw = []; for (let i = 0; i <= 24; i++) { const t = i / 24 * Math.PI * 1.7 + a; sw.push([cx + sx * r + Math.cos(t) * r * 0.22 * (i / 24 + 0.3), cy + sy * r + Math.sin(t) * r * 0.16 * (i / 24 + 0.3)]); } P.curve(sw, { w: 7, color: SLIME }); }
    P.fill(ellPoly(cx - r * 0.4, cy - r * 0.55, r * 0.2, r * 0.1), { color: 'white', alpha: 0.75 });
    P.fill(leaf.slice(0, 4), { color: 'green', alpha: 0.9 });
    drip(P, cx + r * 0.55, cy + r * 0.6, r * 0.25); drip(P, cx - r * 0.3, cy + r * 0.85, r * 0.18);
    P.fill(ellPoly(cx + r * 0.1, cy + r * 1.1, r * 0.85, r * 0.13), { color: 'rgba(20,25,40,0.25)', alpha: 1, speed: 6 });
    if (sparkles) { sparkle(P, cx - r * 1.15, cy - r * 0.6, 26); sparkle(P, cx + r * 1.2, cy - r * 0.2, 20, 'green'); sparkle(P, cx + r * 0.95, cy + r * 0.85, 16); }
  }

  const cl = (v) => Math.max(0, Math.min(1, v));
  const eio = (u) => (u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2), eout = (u) => 1 - Math.pow(1 - u, 3);
  const pop = (k, t0, d = 0.35) => eout(cl((k - t0) / d));
  const S = [];

  // 0 intro
  S.push({ draw: () => {
    const P = pen(501);
    P.text('Doku Doku no Mi', 500, 400, { size: 100, speed: 3 });
    P.group('_bub'); for (const [x, y, r] of [[230, 900, 30], [800, 860, 24], [180, 700, 18], [840, 1000, 20]]) bubble(P, x, y, r);
    P.group('fruit'); fruit(P, 500, 800, 190);
    P.group(null); P.stamp('TOXIC!', 500, 1170, { size: 100, color: 'purple', rot: -0.04 });
    return P;
  }, anim: (g, k) => g === 'fruit' ? { ox: 500, oy: 800, y: Math.sin(k * 3) * 16, rot: Math.sin(k * 2.2) * 0.05 } : g === '_bub' ? { y: -((k * 60) % 140), alpha: 1 - ((k * 60) % 140) / 160 } : null, sfx: [{ f: 0.0, kind: 'swell' }] });

  // 1 a stone prison tower with barred windows, rising from the sea; keys swing
  S.push({ draw: () => {
    const P = pen(502);
    P.curve([[60, 1080], [250, 1050], [500, 1090], [750, 1050], [940, 1080]], { w: 6, color: 'blue' });
    const t = [[360, 1070], [640, 1070], [610, 640], [390, 640]]; P.fill(t, { color: 'gray' }); P.path([...t, t[0]], { w: 7, overshoot: false });
    P.hatch(t, { gap: 22, alpha: 0.35 });
    for (const [x, y] of [[450, 740], [550, 740], [450, 900], [550, 900]]) { const w = [[x - 30, y - 40], [x + 30, y - 40], [x + 30, y + 40], [x - 30, y + 40]]; P.fill(w, { color: 'graphite' }); for (let i = -1; i <= 1; i++) P.line(x + i * 15, y - 40, x + i * 15, y + 40, { w: 4, color: 'white' }); }
    const roof = [[370, 640], [630, 640], [500, 540]]; P.fill(roof, { color: 'red' }); P.path([...roof, roof[0]], { w: 6, overshoot: false });
    P.group('keys'); P.circle(780, 720, 40, { w: 8, color: 'gold' }); for (let i = 0; i < 3; i++) { const x = 755 + i * 25; P.line(x, 760, x, 860, { w: 7, color: 'gold' }); P.line(x, 850, x + 14, 850, { w: 6, color: 'gold' }); }
    P.group(null); P.stamp('IMPEL DOWN', 500, 440, { size: 110, color: 'navy', rot: -0.04 }); P.stamp('CHIEF WARDEN', 500, 1170, { size: 84, color: 'purple', rot: 0.03 });
    return P;
  }, anim: (g, k) => g === 'keys' ? { ox: 780, oy: 690, rot: Math.sin(k * 3) * 0.3 } : null, sfx: [{ f: 0.2, kind: 'clink' }, { f: 0.6, kind: 'clink' }] });

  // 2 a watering can pours over a little flower, which wilts
  S.push({ draw: () => {
    const P = pen(503);
    P.line(140, 1060, 860, 1060, { w: 6, color: 'brown' });
    P.group('can'); const c = [[200, 640], [380, 640], [400, 800], [180, 800]]; P.fill(c, { color: 'sky' }); P.path([...c, c[0]], { w: 6, overshoot: false });
    P.curve([[390, 700], [470, 640], [520, 600]], { w: 14, color: 'sky' }); P.curve([[390, 700], [470, 640], [520, 600]], { w: 4 }); P.curve([[200, 670], [140, 700], [190, 770]], { w: 7 });
    P.group('_drops'); for (let i = 0; i < 5; i++) drip(P, 540 + i * 22, 640 + i * 40, 20, 'sky');
    P.group('flower'); P.line(640, 1060, 640, 880, { w: 8, color: 'green' }); P.fill([[640, 960], [700, 930], [650, 990]], { color: 'green' });
    for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; P.fill(ellPoly(640 + Math.cos(a) * 34, 860 + Math.sin(a) * 34, 24, 24), { color: 'pink' }); }
    P.fill(ellPoly(640, 860, 20, 20), { color: 'yellow' }); P.circle(640, 860, 20, { w: 4 });
    P.group(null); P.stamp('OOPS...', 500, 450, { size: 130, color: 'purple', rot: -0.04 }); P.stamp('AS A KID', 500, 1170, { size: 86, color: 'navy', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => { const u = eio(cl((k - D * 0.3) / (D * 0.5))); if (g === 'can') return { ox: 300, oy: 720, rot: 0.15 * Math.sin(k * 2) }; if (g === '_drops') return { y: (k * 160) % 120, alpha: 1 - u * 0.6 }; if (g === 'flower') return { ox: 640, oy: 1060, rot: 0.6 * u, sy: 1 - 0.2 * u }; return null; }, sfx: [{ f: 0.1, kind: 'zip' }, { f: 0.55, kind: 'thud' }] });

  // 3 three flasks: liquid, gas, and a drop that melts a stone block
  S.push({ draw: () => {
    const P = pen(504);
    P.group('f1'); const f1 = [[180, 700], [240, 700], [240, 780], [300, 960], [120, 960], [180, 780]]; P.fill(f1.slice(2), { color: VENOM }); P.path([...f1, f1[0]], { w: 6, overshoot: false });
    P.group('_gas'); for (const [x, y, r] of [[500, 700, 70], [440, 640, 46], [560, 630, 50]]) { const c = lumpPoly(x, y, r, r * 0.75, 0.14, 7); P.fill(c, { color: SLIME, alpha: 0.7 }); P.path(c, { w: 4, overshoot: false }); }
    P.group('f2'); const f2 = [[470, 780], [530, 780], [530, 840], [590, 960], [410, 960], [470, 840]]; P.fill(f2.slice(2), { color: SLIME, alpha: 0.6 }); P.path([...f2, f2[0]], { w: 6, overshoot: false });
    P.group('stone'); const s = [[700, 840], [880, 840], [880, 980], [700, 980]]; P.fill(s, { color: 'gray' }); P.path([...s, s[0]], { w: 6, overshoot: false }); P.hatch(s, { gap: 18, alpha: 0.35 });
    P.group('_drop'); drip(P, 790, 700, 30, 'red');
    P.group(null); P.stamp('LIQUID', 210, 1060, { size: 64, color: 'purple', rot: -0.05 }); P.stamp('GAS', 500, 1060, { size: 70, color: 'green', rot: 0.03 }); P.stamp('MELT!', 790, 1060, { size: 72, color: 'red', rot: -0.03 }); P.stamp('ANY POISON', 500, 450, { size: 110, color: 'navy', rot: -0.04 });
    return P;
  }, anim: (g, k, D) => { const u = cl(k / (D * 0.45)); if (g === '_gas') return { ox: 500, oy: 680, y: -20 * Math.sin(k * 2), s: 1 + 0.08 * Math.sin(k * 4) }; if (g === '_drop') return { y: 130 * eio(u), alpha: u < 1 ? 1 : 0 }; if (g === 'stone') { const m = eio(cl((k - D * 0.45) / (D * 0.5))); return { ox: 790, oy: 980, sy: 1 - 0.55 * m }; } if (g === 'f1') return { ox: 210, oy: 960, rot: Math.sin(k * 3) * 0.05 }; return null; }, sfx: [{ f: 0.45, kind: 'zip' }] });

  // 4 a shield; poison bubbles bounce off it
  S.push({ draw: () => {
    const P = pen(505);
    P.group('shield'); const sh = [[500, 600], [680, 660], [660, 900], [500, 1020], [340, 900], [320, 660]]; P.fill(sh, { color: VENOM }); P.path([...sh, sh[0]], { w: 8, overshoot: false });
    P.path([[420, 800], [480, 870], [600, 720]], { w: 18, color: SLIME, overshoot: false }); P.path([[420, 800], [480, 870], [600, 720]], { w: 4, overshoot: false });
    P.group('_b1'); skull(P, 160, 760, 0.8, SLIME);
    P.group('_b2'); bubble(P, 850, 820, 40);
    P.group(null); P.stamp('IMMUNE!', 500, 450, { size: 130, color: 'purple', rot: -0.04 }); P.stamp('EVEN HIS OWN', 500, 1170, { size: 84, color: 'navy', rot: 0.03 });
    return P;
  }, anim: (g, k) => { const p = Math.abs(Math.sin(k * 2.5)); if (g === 'shield') return { ox: 500, oy: 810, s: 1 + 0.04 * Math.sin(k * 5) }; if (g === '_b1') return { x: 120 * p, ox: 160, oy: 780, rot: -0.3 * p }; if (g === '_b2') return { x: -130 * p }; return null; }, sfx: [{ f: 0.2, kind: 'boing' }, { f: 0.6, kind: 'boing' }] });

  // 5 Hydra: three poison serpent heads rising from a puddle
  S.push({ draw: () => {
    const P = pen(506);
    P.group('_pool'); puddle(P, 500, 1040, 360, 60);
    const head = (x0, x1, y1, grp) => { P.group(grp);
      const L = [], R = []; for (let i = 0; i <= 12; i++) { const t = i / 12, x = x0 + (x1 - x0) * t + Math.sin(t * 6) * 30 * (1 - t), y = 1030 - (1030 - y1) * t, w = 46 - t * 16; L.push([x - w, y]); R.unshift([x + w, y]); }
      const n = [...L, ...R]; P.fill(n, { color: VENOM }); P.path([...n, n[0]], { w: 6, overshoot: false });
      const h = lumpPoly(x1, y1 - 30, 70, 46, 0.04, 3); P.fill(h, { color: VENOM }); P.path(h, { w: 6, overshoot: false });
      P.fill(ellPoly(x1 - 22, y1 - 46, 12, 9), { color: 'yellow' }); P.fill(ellPoly(x1 + 22, y1 - 46, 12, 9), { color: 'yellow' });
      P.path([[x1 - 50, y1 - 14], [x1, y1 + 4], [x1 + 50, y1 - 14]], { w: 5, overshoot: false }); drip(P, x1 + 30, y1 + 6, 18);
    };
    head(300, 220, 700, 'h1'); head(500, 500, 600, 'h2'); head(700, 790, 720, 'h3');
    P.group(null); P.stamp('HYDRA!', 500, 440, { size: 140, color: 'purple', rot: -0.04 }); P.stamp('NO ESCAPE', 500, 1170, { size: 86, color: 'red', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => { const r = eout(cl(k / (D * 0.35))); if (g === 'h1') return { ox: 300, oy: 1030, sy: 0.3 + 0.7 * r, rot: Math.sin(k * 2.4) * 0.07 }; if (g === 'h2') return { ox: 500, oy: 1030, sy: 0.3 + 0.7 * r, rot: Math.sin(k * 2 + 1) * 0.05 }; if (g === 'h3') return { ox: 700, oy: 1030, sy: 0.3 + 0.7 * r, rot: Math.sin(k * 2.6 + 2) * 0.07 }; if (g === '_pool') return { ox: 500, oy: 1040, sx: 1 + 0.04 * Math.sin(k * 4) }; return null; }, sfx: [{ f: 0.05, kind: 'whoosh' }, { f: 0.4, kind: 'chomp' }] });

  // 6 poison fog rolls in over a closed eye and a muted ear (a crossed-out speaker wave)
  S.push({ draw: () => {
    const P = pen(507);
    P.group('eye'); P.curve([[200, 760], [300, 700], [400, 760]], { w: 7 }); P.curve([[200, 760], [300, 800], [400, 760]], { w: 7 }); for (let i = 0; i < 4; i++) P.line(230 + i * 45, 790, 222 + i * 45, 825, { w: 5 });
    P.group('arm'); const a = [[620, 700], [700, 700], [700, 860], [620, 860]]; P.fill(a, { color: 'pink' }); P.path([...a, a[0]], { w: 6, overshoot: false }); P.curve([[600, 700], [560, 640], [620, 610]], { w: 6 }); P.stamp('ZZZ', 800, 700, { size: 60, color: 'gray', rot: 0.1 });
    P.group('_fog'); for (let i = 0; i < 7; i++) { const c = lumpPoly(120 + i * 125, 900 + Math.sin(i * 1.3) * 40, 110, 60, 0.14, 7); P.fill(c, { color: SLIME, alpha: 0.55 }); P.path(c, { w: 4, color: 'green', overshoot: false }); }
    P.group(null); P.stamp('DOKU GUMO', 500, 450, { size: 120, color: 'green', rot: -0.04 }); P.stamp('SO WEAK...', 500, 1170, { size: 86, color: 'purple', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => { if (g === '_fog') return { x: -400 + 400 * eio(cl(k / (D * 0.6))) + Math.sin(k * 2) * 15, alpha: 1 }; if (g === 'arm') return { ox: 660, oy: 860, sy: 1 - 0.25 * eio(cl(k / D)) }; if (g === 'eye') return { ox: 300, oy: 760, sy: 1 - 0.3 * Math.abs(Math.sin(k * 1.5)) }; return null; }, sfx: [{ f: 0.05, kind: 'whoosh' }] });

  // 7 a prison gate burst open, then a poison wave crashes over it
  S.push({ draw: () => {
    const P = pen(508);
    P.group('gate'); const g = [[260, 620], [740, 620], [740, 1060], [260, 1060]]; P.path([...g, g[0]], { w: 10, color: 'graphite', overshoot: false }); for (let i = 1; i < 8; i++) P.line(260 + i * 60, 620, 260 + i * 60 + (i === 4 ? 40 : 0), 1060, { w: 8, color: 'gray' });
    const bang = starPoly(500, 830, 110, 10, 0.55); P.fill(bang, { color: 'yellow' }); P.path(bang, { w: 6, overshoot: false });
    P.group('_wave'); const w = []; for (let i = 0; i <= 20; i++) w.push([1000 - i * 50, 700 + Math.sin(i * 1.2) * 50]); const wp = [...w, [0, 1080], [1000, 1080]]; P.fill(wp, { color: VENOM, alpha: 0.85 }); P.path(w, { w: 6, overshoot: false });
    P.group(null); P.stamp('BREAK-IN!', 500, 450, { size: 120, color: 'navy', rot: -0.04 }); P.stamp('POISONED!', 500, 1170, { size: 96, color: 'purple', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => { if (g === 'gate') return { ox: 500, oy: 840, rot: Math.sin(k * 16) * 0.02 * (1 - cl(k / D)) }; if (g === '_wave') { const u = eio(cl((k - D * 0.25) / (D * 0.55))); return { x: 1400 - 1400 * u, alpha: u > 0 ? 0.8 : 0 }; } return null; }, sfx: [{ f: 0.05, kind: 'thud' }, { f: 0.35, kind: 'whoosh' }] });

  // 8 a heartbeat line that recovers, and a medicine bottle with a shield badge
  S.push({ draw: () => {
    const P = pen(509);
    P.group('beat'); const hb = [[120, 820], [300, 820], [340, 740], [380, 900], [420, 640], [470, 960], [510, 820], [880, 820]]; P.path(hb, { w: 9, color: 'red', overshoot: false });
    P.group('bottle'); const b = [[640, 900], [800, 900], [800, 1070], [640, 1070]]; P.fill(b, { color: 'sky' }); P.path([...b, b[0]], { w: 6, overshoot: false }); P.fill([[680, 860], [760, 860], [760, 900], [680, 900]], { color: 'brown' });
    const sh = [[720, 940], [770, 960], [762, 1010], [720, 1040], [678, 1010], [670, 960]]; P.fill(sh, { color: SLIME }); P.path([...sh, sh[0]], { w: 4, overshoot: false });
    P.group(null); P.stamp('SURVIVED!', 500, 450, { size: 120, color: 'green', rot: -0.04 }); P.stamp('RESISTANT', 330, 1170, { size: 84, color: 'navy', rot: 0.03 });
    return P;
  }, anim: (g, k) => g === 'beat' ? { ox: 500, oy: 820, sy: 0.6 + 0.4 * Math.abs(Math.sin(k * 4)) } : g === 'bottle' ? { ox: 720, oy: 1070, rot: Math.sin(k * 3) * 0.08 } : null, sfx: [{ f: 0.2, kind: 'beat' }, { f: 0.5, kind: 'beat' }] });

  // 9 a giant crimson poison demon shape with horns rising behind a tower
  S.push({ draw: () => {
    const P = pen(510);
    P.group('demon'); const d = [[220, 1060], [240, 760], [310, 640], [330, 540], [400, 610], [500, 590], [600, 610], [670, 540], [690, 640], [760, 760], [780, 1060]]; P.fill(d, { color: '#b0233a' }); P.path([...d, d[0]], { w: 7, overshoot: false });
    P.fill(ellPoly(430, 700, 36, 20), { color: 'yellow' }); P.fill(ellPoly(570, 700, 36, 20), { color: 'yellow' }); P.path([[400, 800], [450, 830], [500, 810], [550, 830], [600, 800]], { w: 6, overshoot: false });
    drip(P, 300, 900, 40, '#b0233a'); drip(P, 700, 920, 50, '#b0233a');
    P.group('tower'); const t = [[440, 1080], [560, 1080], [545, 900], [455, 900]]; P.fill(t, { color: 'gray' }); P.path([...t, t[0]], { w: 6, overshoot: false }); const r = [[445, 900], [555, 900], [500, 850]]; P.fill(r, { color: 'navy' });
    P.group(null); P.stamp("HELL'S JUDGEMENT", 500, 440, { size: 88, color: 'red', rot: -0.04 }); P.stamp('FORBIDDEN', 500, 1170, { size: 90, color: 'purple', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => g === 'demon' ? { ox: 500, oy: 1060, sy: 0.4 + 0.6 * eout(cl(k / (D * 0.4))), s: 1 + 0.03 * Math.sin(k * 5) } : g === 'tower' ? { x: Math.sin(k * 20) * 2 } : null, sfx: [{ f: 0.05, kind: 'swell' }, { f: 0.45, kind: 'thud' }] });

  // 10 a rattling toilet and a clock showing 10 hours
  S.push({ draw: () => {
    const P = pen(511);
    P.group('toilet'); const tank = [[240, 640], [420, 640], [420, 780], [240, 780]]; P.fill(tank, { color: 'white' }); P.path([...tank, tank[0]], { w: 6, overshoot: false });
    const bowl = [[200, 800], [460, 800], [430, 900], [380, 940], [380, 1060], [280, 1060], [280, 940], [230, 900]]; P.fill(bowl, { color: 'white' }); P.path([...bowl, bowl[0]], { w: 6, overshoot: false }); P.line(200, 800, 460, 800, { w: 10 });
    P.group('clock'); P.fill(ellPoly(720, 820, 140, 140), { color: 'cream' }); P.circle(720, 820, 140, { w: 7 }); for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; P.line(720 + Math.cos(a) * 115, 820 + Math.sin(a) * 115, 720 + Math.cos(a) * 130, 820 + Math.sin(a) * 130, { w: 4 }); }
    P.group('_hand'); P.line(720, 820, 720, 710, { w: 7, color: 'red' });
    P.group(null); P.stamp('10 HRS A DAY', 720, 1040, { size: 66, color: 'red', rot: 0.04 }); P.stamp('THE TWIST', 500, 450, { size: 120, color: 'purple', rot: -0.04 }); P.stamp('RUMBLE...', 330, 1170, { size: 76, color: 'navy', rot: -0.03 });
    return P;
  }, anim: (g, k) => g === 'toilet' ? { ox: 330, oy: 1060, x: Math.sin(k * 30) * 3, rot: Math.sin(k * 25) * 0.01 } : g === '_hand' ? { ox: 720, oy: 820, rot: k * 2 } : null, sfx: [{ f: 0.2, kind: 'boing' }] });

  // 11 outro
  S.push({ draw: () => {
    const P = pen(512);
    P.group('fruit'); fruit(P, 360, 720, 170);
    P.group('q'); P.stamp('?', 770, 650, { size: 380, color: 'purple', rot: 0.12 });
    P.group(null);
    P.stamp('WHICH FRUIT NEXT?', 480, 1030, { size: 80, color: 'navy', rot: -0.03 });
    P.stamp('COMMENT!', 480, 1160, { size: 76, color: 'red', rot: 0.04 });
    return P;
  }, anim: (g, k) => g === 'fruit' ? { ox: 360, oy: 720, y: Math.sin(k * 3) * 14, rot: Math.sin(k * 2) * 0.06 } : g === 'q' ? { ox: 770, oy: 760, rot: Math.sin(k * 5) * 0.12 } : null, sfx: [] });

  globalThis.FRUIT_SCENES = S;
})();
