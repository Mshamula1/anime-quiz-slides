// Devil Fruit Files #29: Gasu Gasu no Mi. One sketch per narration line (same order as gasu_gasu.json).
// Original drawings: an original round lime-green fruit with lilac wisps (colour nod only, no official pattern or shape),
// gas clouds, flasks, a skull-free hazard sign, matches and explosions, bubbles of air, a metal pipe, a volcano-like island,
// a crown, a hot air balloon. No characters, no official designs.
(function () {
  const { pen, ellPoly } = globalThis.Sketch;
  const lumpPoly = (cx, cy, rx, ry, lump = 0.05, lumps = 6, rot = 0.3) => { const p = []; for (let i = 0; i <= 72; i++) { const a = rot + i / 72 * Math.PI * 2, r = 1 + lump * Math.sin(a * lumps); p.push([cx + Math.cos(a) * rx * r, cy + Math.sin(a) * ry * r]); } return p; };
  const starPoly = (cx, cy, r, n = 5, k = 0.45, rot = -Math.PI / 2) => { const p = []; for (let i = 0; i <= n * 2; i++) { const a = rot + i * Math.PI / n, rr = i % 2 ? r * k : r; p.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]); } return p; };
  function sparkle(P, x, y, r, color = 'lilac') { const s = starPoly(x, y, r, 4, 0.3, 0); P.fill(s, { color, alpha: 0.95, speed: 6 }); P.path(s, { w: 3.5, overshoot: false, speed: 3 }); }
  // a puffy gas cloud
  function cloud(P, cx, cy, s, color = 'lilac') {
    const c = lumpPoly(cx, cy, 120 * s, 70 * s, 0.18, 7, 0.2);
    P.fill(c, { color, alpha: 0.75 }); P.path(c, { w: 5, overshoot: false });
    P.curve([[cx - 50 * s, cy], [cx - 20 * s, cy - 20 * s], [cx + 10 * s, cy]], { w: 3.5, color: 'purple' });
  }
  // a lab flask
  function flask(P, cx, cy, s, liquid = 'green') {
    const f = [[cx - 25 * s, cy - 120 * s], [cx + 25 * s, cy - 120 * s], [cx + 25 * s, cy - 50 * s], [cx + 90 * s, cy + 60 * s], [cx - 90 * s, cy + 60 * s], [cx - 25 * s, cy - 50 * s]];
    P.fill([[cx - 60 * s, cy + 10 * s], [cx + 60 * s, cy + 10 * s], [cx + 90 * s, cy + 60 * s], [cx - 90 * s, cy + 60 * s]], { color: liquid, alpha: 0.8 });
    P.path([...f, f[0]], { w: 6, overshoot: false }); P.line(cx - 35 * s, cy - 120 * s, cx + 35 * s, cy - 120 * s, { w: 7 });
  }
  // a match
  function match(P, x, y, s = 1) { P.line(x, y, x + 120 * s, y - 120 * s, { w: 10, color: 'cream' }); P.fill(ellPoly(x + 124 * s, y - 124 * s, 14 * s, 18 * s), { color: 'red' }); const fl = [[x + 124 * s, y - 210 * s], [x + 150 * s, y - 150 * s], [x + 124 * s, y - 135 * s], [x + 98 * s, y - 150 * s]]; P.fill(fl, { color: 'orange' }); P.path([...fl, fl[0]], { w: 4, overshoot: false }); }
  // the original fruit: round lime-green body with lilac wisps
  function fruit(P, cx, cy, r, { sparkles = true } = {}) {
    const body = lumpPoly(cx, cy, r, r * 0.95, 0.06, 5);
    P.path(body, { w: 7, overshoot: false });
    P.curve([[cx + 4, cy - r * 0.92], [cx + 14, cy - r * 1.18], [cx - r * 0.06, cy - r * 1.32]], { w: 8, color: 'brown' });
    const leaf = [[cx + 8, cy - r * 1.0], [cx + r * 0.42, cy - r * 1.34], [cx + r * 0.85, cy - r * 1.18], [cx + r * 0.6, cy - r * 0.98], [cx + 8, cy - r * 1.0]];
    P.curve(leaf, { w: 5.5 });
    P.fill(body, { color: '#a6d84a', alpha: 0.95 });
    P.fill(lumpPoly(cx + r * 0.2, cy + r * 0.25, r * 0.65, r * 0.55, 0.05, 4), { color: 'green', alpha: 0.25, speed: 6 });
    for (const [dy, a] of [[-0.35, 0.2], [0.05, -0.15], [0.42, 0.1]]) P.curve([[cx - r * 0.7, cy + dy * r], [cx - r * 0.3, cy + (dy - 0.15) * r + a * r], [cx + r * 0.1, cy + dy * r], [cx + r * 0.5, cy + (dy - 0.12) * r], [cx + r * 0.75, cy + dy * r]], { w: 7, color: 'lilac' });
    P.fill(ellPoly(cx - r * 0.42, cy - r * 0.6, r * 0.2, r * 0.1), { color: 'white', alpha: 0.7 });
    P.fill(leaf.slice(0, 4), { color: 'green', alpha: 0.9 });
    P.fill(ellPoly(cx + r * 0.1, cy + r * 1.05, r * 0.85, r * 0.13), { color: 'rgba(20,25,40,0.3)', alpha: 1, speed: 6 });
    if (sparkles) { sparkle(P, cx - r * 1.15, cy - r * 0.6, 26, 'lilac'); sparkle(P, cx + r * 1.2, cy - r * 0.2, 20, 'gold'); sparkle(P, cx + r * 0.95, cy + r * 0.85, 16, 'green'); }
  }
  const cl = (v) => Math.max(0, Math.min(1, v));
  const eio = (u) => (u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2), eout = (u) => 1 - Math.pow(1 - u, 3);
  const S = [];

  // 0 intro: the fruit floats, little gas puffs drift up around it
  S.push({ draw: () => {
    const P = pen(2901);
    P.text('Gasu Gasu no Mi', 500, 400, { size: 96, speed: 3 });
    P.group('fruit'); fruit(P, 500, 770, 185);
    P.group('_c1'); cloud(P, 210, 980, 0.45, 'lilac'); P.group('_c2'); cloud(P, 800, 1000, 0.4, 'green'); P.group('_c3'); cloud(P, 820, 640, 0.35, 'lilac');
    P.group(null); P.stamp('GAS-GAS!', 500, 1170, { size: 120, color: 'green', rot: -0.04 });
    return P;
  }, anim: (g, k) => {
    if (g === 'fruit') return { ox: 500, oy: 770, y: Math.sin(k * 2.4) * 14, rot: Math.sin(k * 1.8) * 0.05 };
    const o = { _c1: 0, _c2: 0.33, _c3: 0.66 }[g];
    if (o !== undefined) { const u = (k * 0.35 + o) % 1; return { y: -220 * u, x: Math.sin(k * 3 + o * 6) * 18, alpha: Math.sin(u * Math.PI) }; }
    return null;
  }, sfx: [{ f: 0.0, kind: 'swell' }] });

  // 1 a lab bench: flasks bubbling, a test-tube rack, goggles
  S.push({ draw: () => {
    const P = pen(2902);
    P.line(120, 1040, 880, 1040, { w: 8, color: 'brown' }); P.fill([[120, 1040], [880, 1040], [880, 1070], [120, 1070]], { color: 'brown', alpha: 0.6 });
    P.group('f1'); flask(P, 300, 980, 1.1, 'green');
    P.group('f2'); flask(P, 700, 990, 0.9, 'purple');
    P.group('_b'); for (const [x, y, r] of [[300, 820, 14], [320, 760, 10], [290, 710, 8], [700, 850, 12], [690, 790, 9]]) P.circle(x, y, r, { w: 4, color: 'green' });
    P.group('gog'); P.circle(450, 1000, 34, { w: 7, color: 'navy' }); P.circle(550, 1000, 34, { w: 7, color: 'navy' }); P.line(484, 1000, 516, 1000, { w: 7, color: 'navy' });
    P.group(null); P.stamp('MAD SCIENTIST', 500, 440, { size: 96, color: 'purple', rot: -0.04 }); P.stamp('EX-VEGAPUNK COLLEAGUE', 500, 1170, { size: 70, color: 'navy', rot: 0.03 });
    return P;
  }, anim: (g, k) => {
    if (g === '_b') return { y: -((k * 80) % 120), alpha: 1 - ((k * 80) % 120) / 140 };
    if (g === 'f1') return { ox: 300, oy: 1040, rot: Math.sin(k * 6) * 0.02 };
    if (g === 'f2') return { ox: 700, oy: 1040, rot: Math.sin(k * 6 + 1) * 0.02 };
    if (g === 'gog') return { ox: 500, oy: 1000, y: -Math.abs(Math.sin(k * 3)) * 10 };
    return null;
  }, sfx: [{ f: 0.1, kind: 'beat' }] });

  // 2 a gas cloud swirls up and pours itself into a flask
  S.push({ draw: () => {
    const P = pen(2903);
    P.group('fl'); flask(P, 500, 960, 1.4, 'lilac'); P.line(380, 820, 380, 780, { w: 3, color: 'gray' });
    P.group('_cl'); cloud(P, 500, 640, 1.1, 'lilac');
    P.group('_stream'); P.curve([[500, 700], [460, 740], [540, 770], [500, 800]], { w: 16, color: 'lilac' });
    P.group(null); P.stamp('FLOAT + FLY', 500, 440, { size: 120, color: 'green', rot: -0.04 }); P.stamp('HIDE IN A FLASK', 500, 1170, { size: 90, color: 'purple', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => {
    const v = eio(cl((k - D * 0.15) / (D * 0.55)));
    if (g === '_cl') return { ox: 500, oy: 640, alpha: 1 - v * 0.9, s: 1 - 0.6 * v, x: Math.sin(k * 2) * 30 * (1 - v), y: 180 * v };
    if (g === '_stream') return { alpha: Math.sin(cl((k - D * 0.15) / (D * 0.6)) * Math.PI), ox: 500, oy: 750, rot: Math.sin(k * 6) * 0.2 };
    if (g === 'fl') return { ox: 500, oy: 1020, rot: Math.sin(k * 3) * 0.03 };
    return null;
  }, sfx: [{ f: 0.2, kind: 'whoosh' }] });

  // 3 a hazard sign and a poison-green cloud; a shield (immune) glows beside it
  S.push({ draw: () => {
    const P = pen(2904);
    P.group('_cl'); cloud(P, 380, 820, 1.4, 'green'); cloud(P, 300, 680, 0.8, 'green');
    P.group('sign'); const t = [[700, 600], [860, 880], [540, 880], [700, 600]]; P.fill(t, { color: 'yellow' }); P.path(t, { w: 7, overshoot: false }); P.line(700, 680, 700, 790, { w: 14, color: 'graphite' }); P.fill(ellPoly(700, 835, 12, 12), { color: 'graphite' });
    P.group('_sh'); const s = [[600, 920], [800, 920], [790, 1000], [700, 1060], [610, 1000], [600, 920]]; P.fill(s, { color: 'sky' }); P.path(s, { w: 6, overshoot: false }); P.path([[650, 990], [690, 1020], [750, 950]], { w: 9, color: 'green' });
    P.group(null); P.stamp('POISON GAS', 500, 440, { size: 130, color: 'green', rot: -0.04 }); P.stamp('HE’S IMMUNE', 500, 1170, { size: 110, color: 'navy', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => {
    if (g === '_cl') return { ox: 380, oy: 800, s: 0.8 + 0.2 * eout(cl(k / (D * 0.3))) + 0.04 * Math.sin(k * 3), alpha: 0.9, x: Math.sin(k * 1.5) * 20 };
    if (g === 'sign') return { ox: 700, oy: 880, rot: Math.sin(k * 4) * 0.05 };
    if (g === '_sh') { const v = cl((k - D * 0.45) / (D * 0.12)); return { ox: 700, oy: 990, alpha: v, s: 1.3 - 0.3 * eout(v) }; }
    return null;
  }, sfx: [{ f: 0.45, kind: 'clink' }] });

  // 4 a match flies into a gas cloud: BOOM
  S.push({ draw: () => {
    const P = pen(2905);
    P.group('_cl'); cloud(P, 600, 760, 1.5, 'lilac');
    P.group('_m'); match(P, 0, 0, 1);
    P.group('_boom'); const b = starPoly(600, 760, 260, 12, 0.55); P.fill(b, { color: 'orange' }); P.path(b, { w: 7, overshoot: false }); P.fill(starPoly(600, 760, 150, 10, 0.55), { color: 'yellow' });
    P.group(null); P.stamp('ONE SPARK...', 500, 440, { size: 120, color: 'orange', rot: -0.04 }); P.stamp('KA-BOOM!', 500, 1170, { size: 130, color: 'red', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => {
    const hit = D * 0.4;
    if (g === '_cl') return { ox: 600, oy: 760, alpha: k < hit ? 1 : 0, s: 1 + 0.04 * Math.sin(k * 3) };
    if (g === '_m') { const u = eio(cl((k - D * 0.08) / (hit - D * 0.08))); return { alpha: k < hit ? 1 : 0, x: 120 + 360 * u, y: 1060 - 180 * u }; }
    if (g === '_boom') { const b = cl((k - hit) / (D * 0.1)); return { ox: 600, oy: 760, alpha: b, s: 0.4 + 0.6 * b + 0.05 * Math.sin(k * 12), rot: Math.sin(k * 2) * 0.05 }; }
    return null;
  }, sfx: [{ f: 0.1, kind: 'zip' }, { f: 0.4, kind: 'thud' }] });

  // 5 air bubbles labelled O2 get sucked into a swirling vortex
  S.push({ draw: () => {
    const P = pen(2906);
    P.group('vort'); const v = []; for (let i = 0; i <= 50; i++) { const a = i / 50 * 12, r = 10 + i * 3.6; v.push([500 + Math.cos(a) * r, 780 + Math.sin(a) * r * 0.8]); } P.curve(v, { w: 8, color: 'purple' });
    const bub = [[200, 620], [820, 640], [180, 940], [830, 960], [330, 1030], [680, 560]];
    bub.forEach(([x, y], i) => { P.group('_o' + i); P.fill(ellPoly(x, y, 48, 48), { color: 'sky', alpha: 0.7 }); P.circle(x, y, 48, { w: 5, color: 'blue' }); P.text('O₂', x, y + 16, { size: 46, color: 'navy' }); });
    P.group(null); P.stamp('NO OXYGEN', 500, 440, { size: 130, color: 'purple', rot: -0.04 }); P.stamp("CAN'T BREATHE!", 500, 1170, { size: 110, color: 'red', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => {
    if (g === 'vort') return { ox: 500, oy: 780, rot: -k * 3 };
    if (g && g.startsWith('_o')) { const i = +g.slice(2); const u = eio(cl((k - D * (0.1 + i * 0.08)) / (D * 0.35))); const bx = [200, 820, 180, 830, 330, 680][i], by = [620, 640, 940, 960, 1030, 560][i]; return { alpha: 1 - u, x: (500 - bx) * u, y: (780 - by) * u, ox: bx, oy: by, s: 1 - 0.8 * u }; }
    return null;
  }, sfx: [{ f: 0.1, kind: 'whoosh' }, { f: 0.5, kind: 'whoosh' }] });

  // 6 a straw-colored generic hat with "Zzz" floating up; poison bottle with a check mark beside it
  S.push({ draw: () => {
    const P = pen(2907);
    P.group('hat'); P.fill(ellPoly(420, 960, 230, 50), { color: 'yellow' }); P.ellipse(420, 960, 230, 50, { w: 6 }); const top = lumpPoly(420, 900, 120, 70, 0.02, 3); P.fill(top.filter((p) => p[1] <= 920), { color: 'yellow' }); P.path(top.filter((p) => p[1] <= 920), { w: 6, overshoot: false }); P.fill([[300, 910], [540, 910], [540, 940], [300, 940]], { color: 'red' });
    P.group('_z'); P.text('Z', 600, 800, { size: 80, color: 'navy' }); P.text('z', 660, 720, { size: 64, color: 'navy' }); P.text('z', 710, 650, { size: 50, color: 'navy' });
    P.group('bot'); const b = [[760, 1040], [860, 1040], [860, 900], [830, 870], [830, 820], [790, 820], [790, 870], [760, 900]]; P.fill(b, { color: 'purple', alpha: 0.85 }); P.path([...b, b[0]], { w: 5, overshoot: false }); P.path([[770, 960], [800, 990], [850, 920]], { w: 9, color: 'green' });
    P.group(null); P.stamp('KNOCKED OUT', 500, 440, { size: 120, color: 'navy', rot: -0.04 }); P.stamp('POISON-PROOF... STILL!', 500, 1170, { size: 76, color: 'red', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => {
    if (g === 'hat') return { ox: 420, oy: 960, rot: Math.sin(k * 1.2) * 0.03 };
    if (g === '_z') { const u = (k * 0.5) % 1; return { alpha: Math.sin(u * Math.PI), y: -60 * u, x: 10 * Math.sin(k * 3) }; }
    if (g === 'bot') return { ox: 810, oy: 1040, rot: Math.sin(k * 3) * 0.06 };
    return null;
  }, sfx: [{ f: 0.2, kind: 'boing' }] });

  // 7 a metal pipe swings in, the gas cloud splits and O2 bubbles return
  S.push({ draw: () => {
    const P = pen(2908);
    P.group('_cl'); cloud(P, 600, 760, 1.3, 'lilac');
    P.group('pipe'); const p = [[130, 1040], [560, 700], [585, 728], [155, 1068]]; P.fill(p, { color: 'gray' }); P.path([...p, p[0]], { w: 6, overshoot: false }); P.line(200, 1010, 220, 1035, { w: 5 }); P.line(420, 838, 440, 862, { w: 5 });
    P.group('_bang'); const b = starPoly(600, 740, 120, 9, 0.5); P.fill(b, { color: 'yellow' }); P.path(b, { w: 6, overshoot: false });
    const bub = [[760, 600], [820, 860], [680, 1000]];
    bub.forEach(([x, y], i) => { P.group('_o' + i); P.fill(ellPoly(x, y, 40, 40), { color: 'sky', alpha: 0.7 }); P.circle(x, y, 40, { w: 5, color: 'blue' }); P.text('O₂', x, y + 14, { size: 40, color: 'navy' }); });
    P.group(null); P.stamp('ONLY WHEN SOLID', 500, 440, { size: 88, color: 'red', rot: -0.04 }); P.stamp('AIR IS BACK!', 500, 1170, { size: 120, color: 'blue', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => {
    const hit = D * 0.35, v = eio(cl(k / hit));
    if (g === 'pipe') return { ox: 130, oy: 1050, rot: -0.6 * (1 - v) };
    if (g === '_cl') return { ox: 600, oy: 760, alpha: k < hit ? 1 : Math.max(0, 1 - (k - hit) / (D * 0.2)), sx: k < hit ? 1 : 1 + (k - hit) / D };
    if (g === '_bang') { const b = k < hit ? 0 : Math.max(0, 1 - (k - hit) / (D * 0.25)); return { ox: 600, oy: 740, alpha: b, s: 0.7 + 0.3 * b }; }
    if (g && g.startsWith('_o')) { const i = +g.slice(2); const u = eout(cl((k - hit - i * D * 0.06) / (D * 0.2))); return { alpha: u, y: Math.sin(k * 3 + i) * 10, ox: 760, oy: 800, s: 0.5 + 0.5 * u }; }
    return null;
  }, sfx: [{ f: 0.35, kind: 'clink' }] });

  // 8 an island half-burning, half-frozen, with a toxic cloud rising
  S.push({ draw: () => {
    const P = pen(2909);
    P.curve([[100, 1040], [300, 1020], [500, 1045], [700, 1020], [900, 1040]], { w: 6, color: 'blue' });
    const isl = [[160, 1030], [300, 820], [500, 760], [700, 820], [840, 1030]]; P.fill(isl.slice(0, 3).concat([[500, 1030]]), { color: 'orange', alpha: 0.85 }); P.fill(isl.slice(2).concat([[500, 1030]]), { color: 'sky', alpha: 0.85 }); P.path(isl, { w: 6 });
    for (const [x, y] of [[260, 940], [340, 900], [420, 960]]) { const f = [[x, y - 60], [x + 22, y], [x - 22, y]]; P.fill(f, { color: 'red' }); }
    for (const [x, y] of [[600, 930], [690, 960], [760, 990]]) { P.line(x - 20, y, x + 20, y, { w: 4, color: 'white' }); P.line(x, y - 20, x, y + 20, { w: 4, color: 'white' }); }
    P.group('_cl'); cloud(P, 500, 640, 1.2, 'green');
    P.group(null); P.stamp('PUNK HAZARD', 500, 440, { size: 120, color: 'red', rot: -0.04 }); P.stamp('ISLAND DESTROYED', 500, 1170, { size: 90, color: 'navy', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => g === '_cl' ? { ox: 500, oy: 700, alpha: eout(cl(k / (D * 0.3))), s: 0.6 + 0.4 * eout(cl(k / (D * 0.5))) + 0.04 * Math.sin(k * 2), y: -40 * Math.sin(k * 0.8) } : null, sfx: [{ f: 0.1, kind: 'swell' }] });

  // 9 a purple gas cloud inhaled into a growing blob that grows a crown
  S.push({ draw: () => {
    const P = pen(2910);
    P.group('_in'); cloud(P, 200, 640, 0.6, 'purple'); cloud(P, 820, 620, 0.55, 'purple'); cloud(P, 800, 1000, 0.5, 'purple');
    P.group('blob'); const b = lumpPoly(500, 860, 150, 160, 0.12, 6); P.fill(b, { color: 'lilac', alpha: 0.85 }); P.path(b, { w: 6, overshoot: false });
    P.group('_crown'); const c = [[420, 720], [410, 600], [455, 650], [500, 580], [545, 650], [590, 600], [580, 720]]; P.fill(c, { color: 'gold' }); P.path([...c, c[0]], { w: 6, overshoot: false }); for (const x of [450, 500, 550]) P.fill(ellPoly(x, 690, 12, 12), { color: 'red' });
    P.group(null); P.stamp('SHINOKUNI', 500, 440, { size: 130, color: 'purple', rot: -0.04 }); P.stamp('GIANT + CROWNED', 500, 1170, { size: 88, color: 'gold', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => {
    const v = eio(cl((k - D * 0.1) / (D * 0.5)));
    if (g === '_in') return { ox: 500, oy: 860, alpha: 1 - v, s: 1 - 0.8 * v };
    if (g === 'blob') return { ox: 500, oy: 1020, s: 0.75 + 0.35 * v + 0.02 * Math.sin(k * 4) };
    if (g === '_crown') { const c = eout(cl((k - D * 0.6) / (D * 0.15))); return { ox: 500, oy: 720, alpha: c, y: -120 * (1 - c) - 60 * v + 50, rot: Math.sin(k * 3) * 0.05 }; }
    return null;
  }, sfx: [{ f: 0.1, kind: 'whoosh' }, { f: 0.62, kind: 'clink' }] });

  // 10 a hot air balloon (puffy gas envelope) lifting a basket with five little round heads
  S.push({ draw: () => {
    const P = pen(2911);
    P.group('bal'); const e = lumpPoly(500, 700, 210, 190, 0.05, 8); P.fill(e, { color: 'lilac', alpha: 0.9 }); P.path(e, { w: 7, overshoot: false });
    for (const dx of [-120, 0, 120]) P.curve([[500 + dx * 0.4, 515], [500 + dx, 700], [500 + dx * 0.4, 885]], { w: 4, color: 'purple' });
    P.line(410, 870, 440, 960, { w: 4 }); P.line(590, 870, 560, 960, { w: 4 });
    const bk = [[420, 960], [580, 960], [565, 1050], [435, 1050]]; P.fill(bk, { color: 'brown' }); P.path([...bk, bk[0]], { w: 5, overshoot: false });
    ['red', 'orange', 'pink', 'blue', 'green'].forEach((c, i) => { P.fill(ellPoly(440 + i * 30, 948, 15, 15), { color: c }); P.circle(440 + i * 30, 948, 15, { w: 3 }); });
    P.group('_cl'); cloud(P, 180, 620, 0.5, 'white'); cloud(P, 840, 900, 0.45, 'white');
    P.group(null); P.stamp('BALLOON MODE', 500, 440, { size: 120, color: 'purple', rot: -0.04 }); P.stamp('LIFTS FIVE!', 500, 1170, { size: 120, color: 'green', rot: 0.03 });
    return P;
  }, anim: (g, k, D) => {
    if (g === 'bal') return { ox: 500, oy: 1000, y: -80 * eio(cl(k / (D * 0.6))) + Math.sin(k * 2) * 10, rot: Math.sin(k * 1.5) * 0.04 };
    if (g === '_cl') return { alpha: 0.9, x: -40 * Math.sin(k * 0.6) };
    return null;
  }, sfx: [{ f: 0.15, kind: 'boing' }] });

  // 11 outro
  S.push({ draw: () => {
    const P = pen(2912);
    P.group('fruit'); fruit(P, 360, 720, 170);
    P.group('q'); P.stamp('?', 770, 650, { size: 380, color: 'green', rot: 0.12 });
    P.group(null);
    P.stamp('WHICH FRUIT NEXT?', 480, 1030, { size: 80, color: 'navy', rot: -0.03 });
    P.stamp('COMMENT!', 480, 1160, { size: 76, color: 'red', rot: 0.04 });
    return P;
  }, anim: (g, k) => g === 'fruit' ? { ox: 360, oy: 720, y: Math.sin(k * 3) * 14, rot: Math.sin(k * 2) * 0.06 } : g === 'q' ? { ox: 770, oy: 760, rot: Math.sin(k * 5) * 0.12 } : null, sfx: [] });

  globalThis.FRUIT_SCENES = S;
})();
