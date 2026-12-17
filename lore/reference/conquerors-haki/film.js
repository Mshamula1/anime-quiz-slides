// FILM: One Piece Lore, Conqueror's Haki. Every frame is a pure function of t, timed from score.js.
// Original visuals only: dots, generic silhouettes, lightning, a generic fist, a sky and a crown. No series characters.
(function () {
  const U = globalThis.U, G = globalThis.G, S = globalThis.SCORE, Studio = globalThis.Studio;
  const { BEAT, ev, clock } = S;
  const { clamp, lerp, ease } = U;
  const W = G.W, H = G.H, SA = S.SAFE;
  const CX = SA.x + SA.w / 2; // text column centre (the safe box sits left of TikTok/Shorts buttons)
  const MAXW = SA.w - 20;
  const C = { bg: '#0A0610', red: '#E5383B', crim: '#9D0208', purp: '#7B2CBF', gold: '#FFC53D', white: '#F7F1E8', grey: '#6C6478' };
  const H1 = (x) => U.hash(x, 1), H2 = (x) => U.hash(x, 2), H3 = (x) => U.hash(x, 3);
  const beatPulse = (t) => Math.exp(-clock.phase(t) * BEAT * 6); // 1 on each beat, decays fast
  const after = (t, t0, d) => clamp((t - t0) / d);

  // ---------- text ----------
  function fit(ctx, str, size, fam, weight) { const w = G.measure(ctx, str, size, fam, weight); return w > MAXW ? size * MAXW / w : size; }
  // a word block that slams in (scale 1.7 -> 1) and fades out at t1
  function stamp(ctx, t, t0, t1, str, y, { size = 120, color = C.white, fam = 'Bungee', weight = 400, stroke = '#000', x = CX } = {}) {
    if (t < t0 || t > t1) return;
    const p = after(t, t0, 0.16), out = 1 - after(t, t1 - 0.2, 0.2);
    const s = fit(ctx, str, size, fam, weight);
    const k = lerp(1.7, 1, ease.outBack(p, 2));
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    G.text(ctx, str, 0, 0, { size: s, fam, weight, color, align: 'center', baseline: 'middle', boil: 0, stroke, strokeW: s * 0.14, alpha: Math.min(p * 2, 1) * out });
    ctx.restore();
  }
  const small = (ctx, t, t0, t1, str, y, color = C.white) => stamp(ctx, t, t0, t1, str, y, { size: 64, fam: 'Inter', weight: 800, color });

  function tag(ctx, t) { // "ONE PIECE LORE" pill, top of the safe area, the whole video
    const a = 1;
    const txt = 'ONE PIECE LORE', s = 40, w = G.measure(ctx, txt, s, 'Inter', 800) + 56;
    ctx.save(); ctx.globalAlpha = a;
    ctx.fillStyle = C.red; roundRect(ctx, CX - w / 2, SA.y + 6, w, 70, 35); ctx.fill();
    G.text(ctx, txt, CX, SA.y + 42, { size: s, fam: 'Inter', weight: 800, color: C.white, align: 'center', baseline: 'middle', boil: 0 });
    ctx.restore();
  }
  function roundRect(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }

  // ---------- effects ----------
  function glow(ctx, x, y, r, color, a) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, color); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.save(); ctx.globalAlpha = a; ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); ctx.restore();
  }
  function bolt(ctx, x0, y0, x1, y1, seed, w, color, segs = 14) { // jagged black core + coloured glow (Conqueror's lightning look)
    const pts = [[x0, y0]];
    const dx = x1 - x0, dy = y1 - y0, len = Math.hypot(dx, dy), nx = -dy / len, ny = dx / len;
    for (let i = 1; i < segs; i++) { const u = i / segs, off = (U.hash(i, seed) * 2 - 1) * len * 0.09; pts.push([x0 + dx * u + nx * off, y0 + dy * u + ny * off]); }
    pts.push([x1, y1]);
    const path = () => { ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); };
    ctx.save(); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    ctx.globalCompositeOperation = 'lighter';
    for (const [lw, a] of [[w * 5, 0.12], [w * 2.6, 0.3]]) { path(); ctx.strokeStyle = color; ctx.globalAlpha = a; ctx.lineWidth = lw; ctx.stroke(); }
    ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
    path(); ctx.strokeStyle = color; ctx.lineWidth = w * 1.4; ctx.stroke();
    path(); ctx.strokeStyle = '#050205'; ctx.lineWidth = w * 0.7; ctx.stroke();
    ctx.restore();
  }
  function burst(ctx, t, x, y, n, seed, rMax, color, w = 8) { // lightning radiating from a point, reshuffled every beat
    const b = Math.floor((t + 0.0001) / BEAT);
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + U.hash(i, b + seed) * 0.6, r = rMax * (0.55 + 0.45 * U.hash(i + 50, b + seed));
      bolt(ctx, x + Math.cos(a) * rMax * 0.12, y + Math.sin(a) * rMax * 0.12, x + Math.cos(a) * r, y + Math.sin(a) * r, seed * 100 + b * 7 + i, w, color, 10);
    }
  }
  function ring(ctx, x, y, r, w, color, a) {
    if (a <= 0.01 || r <= 0) return;
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (const [lw, aa] of [[w * 4, 0.15], [w * 1.8, 0.4], [w * 0.7, 1]]) { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.strokeStyle = color; ctx.globalAlpha = a * aa; ctx.lineWidth = lw; ctx.stroke(); }
    ctx.restore();
  }
  function embers(ctx, t, color, n = 60, seed = 5) {
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < n; i++) {
      const sp = 40 + 120 * H1(i + seed), x = (H2(i + seed) * W + Math.sin(t * 0.8 + i) * 30) % W;
      const y = H - ((H3(i + seed) * H + t * sp) % (H + 100)) + 50, r = 2 + 4 * H1(i * 7 + seed);
      ctx.globalAlpha = 0.25 + 0.5 * H2(i * 3 + seed); ctx.fillStyle = color;
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }
  function bg(ctx, t, inner, outer = C.bg, cy = 0.45) {
    const g = ctx.createRadialGradient(W / 2, H * cy, 0, W / 2, H * cy, H * 0.75);
    g.addColorStop(0, inner); g.addColorStop(1, outer);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  }

  // ---------- scene 1: one gold dot in a crowd of millions (0-10s) ----------
  const DOTS = []; { const cols = 46, rows = 82; for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { const k = j * cols + i; DOTS.push([(i + 0.5 + (H1(k) - 0.5) * 0.7) * W / cols, (j + 0.5 + (H2(k) - 0.5) * 0.7) * H / rows, 3 + 3 * H3(k)]); } }
  function dotCrowd(ctx, t) {
    bg(ctx, t, '#1A0F26');
    const zoom = lerp(1, 2.6, ease.inOutQuad(clamp(t / (ev.title - 0.2))));
    const gx = W / 2, gy = H * 0.62;
    const dim = t >= ev.not ? lerp(1, 0.18, after(t, ev.not, 0.3)) : 1;
    ctx.save(); ctx.translate(gx, gy); ctx.scale(zoom, zoom); ctx.translate(-gx, -gy);
    ctx.fillStyle = C.grey; ctx.globalAlpha = 0.55 * dim;
    for (const [x, y, r] of DOTS) { if (Math.abs(x - gx) < 12 && Math.abs(y - gy) < 12) continue; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); }
    ctx.globalAlpha = 1;
    const pr = 1 + 0.35 * beatPulse(t);
    glow(ctx, gx, gy, 90 * pr, 'rgba(255,197,61,0.9)', 0.9);
    ctx.fillStyle = C.gold; ctx.beginPath(); ctx.arc(gx, gy, 9 * pr, 0, Math.PI * 2); ctx.fill();
    for (const h of [...ev.hook, ev.noTrain, ev.noFruit, ev.born, ev.not]) if (t >= h) ring(ctx, gx, gy, 20 + (t - h) * 900, 6, h === ev.not ? C.red : C.gold, 1 - after(t, h, 0.7));
    ctx.restore();
    if (t >= ev.not) glow(ctx, gx, gy, 420, 'rgba(229,56,59,0.6)', 0.6 * after(t, ev.not, 0.3));
  }

  // ---------- scene 2: title (10-14s) ----------
  function titleScene(ctx, t) {
    bg(ctx, t, '#3A0710', '#050205', 0.42);
    const u = t - ev.title, cy = H * 0.42;
    const pr = beatPulse(t);
    glow(ctx, W / 2, cy, 700 + 120 * pr, 'rgba(229,56,59,0.75)', 0.55 + 0.3 * pr);
    glow(ctx, W / 2, cy, 380, 'rgba(123,44,191,0.8)', 0.5);
    burst(ctx, t, W / 2, cy, 9, 3, 620 + 140 * pr, C.red, 9);
    ring(ctx, W / 2, cy, 80 + u * 1400, 14, C.red, 1 - after(t, ev.title, 0.9));
    embers(ctx, t, C.red, 70, 11);
  }

  // ---------- scene 3: the shockwave and the falling crowd (14-18s) ----------
  const CROWD = []; { let k = 0; for (let row = 0; row < 4; row++) { const n = 6 + row; for (let i = 0; i < n; i++) { const x = W * ((i + 0.5) / n) + (H1(k) - 0.5) * 50; const y = H * (0.6 + row * 0.07); CROWD.push({ x, y, s: 0.75 + row * 0.13, k: k++ }); } } }
  function person(ctx, x, y, s, fall, shade) { // generic featureless silhouette
    ctx.save(); ctx.translate(x, y); ctx.rotate(fall * (Math.PI / 2) * 0.92); ctx.scale(s, s);
    ctx.fillStyle = shade; ctx.strokeStyle = '#000'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.ellipse(0, -150, 30, 34, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    roundRect(ctx, -38, -112, 76, 112, 30); ctx.fill(); ctx.stroke();
    ctx.restore();
  }
  function crowdScene(ctx, t) {
    bg(ctx, t, '#2A0A20');
    const u = t - ev.unleash, ox = W / 2, oy = H * 0.4, R = u * 1500;
    glow(ctx, ox, oy, 380, 'rgba(229,56,59,0.9)', 0.7 + 0.3 * beatPulse(t));
    burst(ctx, t, ox, oy, 7, 7, 300, C.red, 7);
    ring(ctx, ox, oy, R, 18, C.red, 1 - after(t, ev.unleash + 0.6, 0.8));
    ring(ctx, ox, oy, R * 0.75, 10, C.purp, 1 - after(t, ev.unleash + 0.5, 0.8));
    for (const p of [...CROWD].sort((a, b) => a.y - b.y)) {
      const d = Math.hypot(p.x - ox, p.y - 120 * p.s - oy), hitT = ev.unleash + d / 1500;
      const f = ease.inQuad(clamp((t - hitT) / 0.35));
      person(ctx, p.x, p.y, p.s, f * (p.k % 2 ? 1 : -1), f > 0 ? '#3B3148' : '#5C5070');
    }
    // the ground line
    ctx.fillStyle = '#120A18'; ctx.fillRect(0, H * 0.83, W, H * 0.2);
  }

  // ---------- scene 4: beasts back down (18-20s) ----------
  function beastScene(ctx, t) {
    bg(ctx, t, '#120A1A', '#020103');
    const u = t - ev.beasts;
    const eyes = [[W * 0.28, H * 0.55, 1.0], [W * 0.7, H * 0.48, 1.25], [W * 0.5, H * 0.68, 0.8]];
    eyes.forEach(([x, y, s], i) => {
      const close = clamp((u - 0.5 - i * 0.25) / 0.5), back = 1 - 0.35 * close;
      const open = (1 - close) * (1 - 0.8 * Math.max(0, Math.sin((u + i) * 3) > 0.97 ? 1 : 0));
      for (const dx of [-60, 60]) {
        glow(ctx, x + dx * s * back, y, 90 * s * back, 'rgba(255,197,61,0.7)', 0.5 * (1 - close));
        ctx.save(); ctx.translate(x + dx * s * back, y); ctx.scale(s * back, s * back * Math.max(0.06, open));
        ctx.fillStyle = C.gold; ctx.beginPath(); ctx.ellipse(0, 0, 30, 16, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#000'; ctx.beginPath(); ctx.ellipse(0, 0, 6, 14, 0, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
    });
    glow(ctx, W / 2, H * 0.3, 500, 'rgba(229,56,59,0.6)', 0.35 + 0.2 * beatPulse(t));
  }

  // ---------- scene 5: the build, energy gathers (20-24s) ----------
  function buildScene(ctx, t) {
    bg(ctx, t, '#1C0A22', '#030104');
    const u = clamp((t - ev.build) / (ev.breath - ev.build)), cx = W / 2, cy = H * 0.5;
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 140; i++) {
      const a = H1(i) * Math.PI * 2, sp = 0.6 + H2(i), ph = (H3(i) + t * sp * (0.5 + 1.5 * u)) % 1;
      const r = (1 - ph) * 900, x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r;
      ctx.globalAlpha = 0.6 * ph; ctx.fillStyle = i % 3 ? C.red : C.purp;
      ctx.beginPath(); ctx.arc(x, y, 3 + 5 * ph, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
    glow(ctx, cx, cy, 150 + 300 * u, 'rgba(229,56,59,0.9)', 0.4 + 0.5 * u);
    if (u > 0.4) burst(ctx, t, cx, cy, 5, 21, 160 + 260 * u, C.red, 5);
  }

  // ---------- scene 6: coat your attacks (24-28s) ----------
  function fist(ctx, x, y, s) { // a generic clenched fist, knuckles to camera
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = '#0B0B0E'; ctx.strokeStyle = '#000'; ctx.lineWidth = 8; ctx.lineJoin = 'round';
    roundRect(ctx, -120, 60, 240, 260, 60); ctx.fill(); ctx.stroke(); // wrist/forearm
    roundRect(ctx, -170, -150, 340, 260, 80); ctx.fill(); ctx.stroke(); // back of the hand
    for (let i = 0; i < 4; i++) { roundRect(ctx, -165 + i * 84, -190, 78, 120, 38); ctx.fill(); ctx.stroke(); } // knuckles
    ctx.beginPath(); ctx.moveTo(-170, 20); ctx.quadraticCurveTo(-60, -10, 40, 40); ctx.lineTo(40, 90); ctx.quadraticCurveTo(-80, 70, -170, 90); ctx.closePath(); ctx.fill(); ctx.stroke(); // thumb
    ctx.strokeStyle = 'rgba(229,56,59,0.55)'; ctx.lineWidth = 5;
    for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(-150 + i * 84, -150); ctx.lineTo(-110 + i * 84, -100); ctx.stroke(); } // red sheen on knuckles
    ctx.restore();
  }
  function coatScene(ctx, t) {
    bg(ctx, t, '#40060F', '#050103', 0.5);
    const u = t - ev.drop, pr = beatPulse(t), cx = W / 2, cy = H * 0.56;
    glow(ctx, cx, cy, 650 + 100 * pr, 'rgba(229,56,59,0.85)', 0.6 + 0.3 * pr);
    ring(ctx, cx, cy, u * 1800, 20, '#FFFFFF', 1 - after(t, ev.drop, 0.6));
    ring(ctx, cx, cy, u * 1300, 12, C.red, 1 - after(t, ev.drop, 0.9));
    const sc = lerp(1.25, 1, ease.outBack(clamp(u / 0.3), 2)) * (1 + 0.03 * pr);
    fist(ctx, cx, cy + 60, sc);
    burst(ctx, t, cx, cy - 40, 8, 31, 430, C.red, 7);
    if (t >= ev.noTouch) { // two strikes meet in empty air
      const v = after(t, ev.noTouch, 0.25);
      ring(ctx, cx, H * 0.3, 60 + v * 500, 12, C.purp, 1 - after(t, ev.noTouch + 0.2, 0.8));
      glow(ctx, cx, H * 0.3, 300, 'rgba(255,255,255,0.9)', 0.8 * (1 - after(t, ev.noTouch, 0.4)));
    }
    embers(ctx, t, C.red, 80, 17);
  }

  // ---------- scene 7: two kings clash, the sky splits (28-32s) ----------
  function cloud(ctx, x, y, s, color) {
    ctx.save(); ctx.fillStyle = color;
    for (const [dx, dy, r] of [[0, 0, 70], [70, 10, 55], [-70, 12, 55], [130, 25, 40], [-130, 25, 40], [30, -35, 50]]) { ctx.beginPath(); ctx.arc(x + dx * s, y + dy * s, r * s, 0, Math.PI * 2); ctx.fill(); }
    ctx.restore();
  }
  function skyScene(ctx, t) {
    const split = t >= ev.split, v = split ? ease.outCubic(after(t, ev.split, 0.6)) : 0;
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#120318'); g.addColorStop(0.55, '#5A0E2A'); g.addColorStop(1, '#E0703E');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    // the split: a jagged dark rift running corner to corner, the two halves of the sky pushed apart
    const sx0 = W * 0.04, sy0 = H * 0.40, sx1 = W * 0.96, sy1 = H * 0.80;
    const halves = [[-1, '#2B0A24'], [1, '#3A0D2C']];
    for (const [side, col] of halves) {
      ctx.save(); ctx.translate(side * v * 60, side * v * -30);
      ctx.beginPath(); if (side < 0) { ctx.moveTo(-200, -200); ctx.lineTo(sx0, sy0); ctx.lineTo(sx1, sy1); ctx.lineTo(-200, sy1 + 400); } else { ctx.moveTo(W + 200, -200); ctx.lineTo(sx0, sy0); ctx.lineTo(sx1, sy1); ctx.lineTo(W + 200, sy1 + 400); }
      ctx.closePath(); ctx.clip();
      for (let i = 0; i < 9; i++) cloud(ctx, ((H1(i + 40) * W * 1.3 + t * 25 * (i % 2 ? 1 : -1)) % (W + 300)) - 150, H * (0.08 + 0.5 * H2(i + 40)), 0.9 + 0.8 * H3(i + 40), col);
      ctx.restore();
    }
    // two auras rushing together before the split
    if (!split) {
      const u = after(t, ev.clash, ev.split - ev.clash), e = ease.inQuad(u);
      const lx = lerp(-100, W / 2 - 40, e), rx = lerp(W + 100, W / 2 + 40, e), y = H * 0.42;
      glow(ctx, lx, y, 380, 'rgba(229,56,59,0.95)', 0.9); glow(ctx, rx, y, 380, 'rgba(123,44,191,0.95)', 0.9);
      burst(ctx, t, lx, y, 5, 41, 240, C.red, 6); burst(ctx, t, rx, y, 5, 43, 240, C.purp, 6);
    } else {
      bolt(ctx, sx0, sy0, sx1, sy1, 777, 16 + 10 * (1 - v), C.red, 22);
      bolt(ctx, sx0 + 40, sy0, sx1 - 30, sy1, 778, 7, '#FFFFFF', 18);
      ring(ctx, W / 2, H * 0.42, after(t, ev.split, 1) * 1600, 24, '#FFFFFF', 1 - after(t, ev.split, 0.8));
      glow(ctx, W / 2, H * 0.42, 600, 'rgba(255,240,220,0.95)', 0.9 * (1 - after(t, ev.split, 0.5)));
    }
    // the sea at the bottom
    ctx.fillStyle = '#0A0612'; ctx.fillRect(0, H * 0.83, W, H * 0.2);
  }

  // ---------- scene 8: CTA with a crown (32-36s) ----------
  function crown(ctx, x, y, s) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = C.gold; ctx.strokeStyle = '#3A2205'; ctx.lineWidth = 10; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(-200, 90); ctx.lineTo(-220, -90); ctx.lineTo(-110, 0); ctx.lineTo(0, -130); ctx.lineTo(110, 0); ctx.lineTo(220, -90); ctx.lineTo(200, 90); ctx.closePath(); ctx.fill(); ctx.stroke();
    roundRect(ctx, -210, 80, 420, 60, 14); ctx.fill(); ctx.stroke();
    ctx.fillStyle = C.red; for (const [dx, dy] of [[0, -40], [-120, 40], [120, 40]]) { ctx.beginPath(); ctx.arc(dx, dy, 20, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); }
    ctx.fillStyle = '#FFE79A'; for (const [dx, dy] of [[-220, -90], [0, -130], [220, -90]]) { ctx.beginPath(); ctx.arc(dx, dy, 16, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); }
    ctx.restore();
  }
  function ctaScene(ctx, t) {
    bg(ctx, t, '#2A0F06', '#050203', 0.4);
    const u = t - ev.cta, pr = beatPulse(t);
    glow(ctx, CX, H * 0.36, 520 + 60 * pr, 'rgba(255,197,61,0.8)', 0.6);
    crown(ctx, CX, H * 0.33 + Math.sin(t * 2.4) * 10, lerp(1.5, 1, ease.outBack(clamp(u / 0.35), 2)) * 1.05);
    embers(ctx, t, C.gold, 60, 23);
  }

  // ---------- captions per section ----------
  function captions(ctx, t) {
    const y1 = H * 0.24, y2 = H * 0.31;
    // hook (stacked, all on screen by 1.5s)
    stamp(ctx, t, ev.hook[0] - 0.12, ev.noTrain, 'ONLY 1 IN', H * 0.22, { size: 120 });
    stamp(ctx, t, ev.hook[1], ev.noTrain, 'SEVERAL', H * 0.30, { size: 160, color: C.gold });
    stamp(ctx, t, ev.hook[2], ev.noTrain, 'MILLION', H * 0.385, { size: 190, color: C.gold });
    stamp(ctx, t, ev.hook[3], ev.noTrain, 'ARE BORN WITH THIS', H * 0.46, { size: 74, fam: 'Inter', weight: 800 });
    // tension
    small(ctx, t, ev.noTrain, ev.noFruit, "you can't", y1); stamp(ctx, t, ev.noTrain, ev.noFruit, 'TRAIN FOR IT', y2, { size: 130 });
    small(ctx, t, ev.noFruit, ev.born, "you can't", y1); stamp(ctx, t, ev.noFruit, ev.born, 'EAT A FRUIT FOR IT', y2, { size: 130 });
    small(ctx, t, ev.born, ev.not, "you're either", y1); stamp(ctx, t, ev.born, ev.not, 'BORN WITH IT', y2, { size: 140, color: C.gold });
    small(ctx, t, ev.not, ev.title, '...or you are', y1); stamp(ctx, t, ev.not, ev.title, 'NOT.', y2, { size: 200, color: C.red });
    // title
    stamp(ctx, t, ev.title, ev.unleash, "CONQUEROR'S", H * 0.27, { size: 150, color: C.white });
    stamp(ctx, t, ev.title, ev.unleash, 'HAKI', H * 0.38, { size: 260, color: C.red });
    small(ctx, t, ev.title + 1, ev.unleash, 'the Color of the Supreme King', H * 0.66, C.gold);
    // power
    small(ctx, t, ev.unleash, ev.drops, 'unleash it, and everyone', y1); stamp(ctx, t, ev.unleash, ev.drops, 'WEAK-WILLED', y2, { size: 140, color: C.gold });
    small(ctx, t, ev.drops, ev.beasts, 'around you', y1); stamp(ctx, t, ev.drops, ev.beasts, 'PASSES OUT', y2, { size: 150, color: C.red });
    small(ctx, t, ev.beasts, ev.build, 'it even makes', y1); stamp(ctx, t, ev.beasts, ev.build, 'WILD BEASTS', y2, { size: 160, color: C.gold }); small(ctx, t, ev.beasts + 0.25, ev.build, 'back down', H * 0.38);
    // build
    small(ctx, t, ev.build, ev.breath + 0.4, 'but the strongest ones', y1); stamp(ctx, t, ev.build + 1, ev.breath + 0.4, 'LEARNED A SECRET', y2, { size: 130, color: C.gold });
    // drop
    small(ctx, t, ev.drop, ev.noTouch, 'they can', y1); stamp(ctx, t, ev.drop, ev.noTouch, 'COAT THEIR ATTACKS', y2, { size: 130, color: C.red }); small(ctx, t, ev.drop + 0.5, ev.noTouch, 'with it', H * 0.38, C.gold);
    small(ctx, t, ev.noTouch, ev.clash, 'so their hits clash', H * 0.42); stamp(ctx, t, ev.noTouch, ev.clash, 'WITHOUT TOUCHING', H * 0.49, { size: 120, color: C.gold });
    // clash
    small(ctx, t, ev.clash, ev.split, 'when two of them clash...', y1);
    stamp(ctx, t, ev.split, ev.cta, 'THE SKY', H * 0.22, { size: 170 }); stamp(ctx, t, ev.split, ev.cta, 'SPLITS', H * 0.31, { size: 220, color: C.red });
    // CTA
    stamp(ctx, t, ev.cta, ev.end + 1, 'WOULD YOU BE', H * 0.52, { size: 110 });
    stamp(ctx, t, ev.cta + 0.25, ev.end + 1, 'BORN WITH IT?', H * 0.60, { size: 130, color: C.gold });
    if (t >= ev.cta + 1) {
      const p = ease.outBack(after(t, ev.cta + 1, 0.3), 2), s = 58, txt = 'COMMENT YES OR NO';
      const w = G.measure(ctx, txt, s, 'Inter', 800) + 80;
      ctx.save(); ctx.translate(CX, H * 0.70); ctx.scale(p, p); ctx.rotate(-0.03);
      ctx.fillStyle = C.gold; roundRect(ctx, -w / 2, -52, w, 104, 26); ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = '#000'; ctx.stroke();
      G.text(ctx, txt, 0, 2, { size: s, fam: 'Inter', weight: 800, color: '#111', align: 'center', baseline: 'middle', boil: 0 });
      ctx.restore();
    }
    small(ctx, t, ev.cta + 1.6, ev.end + 1, 'follow for daily One Piece lore', H * 0.765, C.white);
  }

  Studio.film({
    draw(ctx, t) {
      const kick = Math.max(...[ev.title, ev.unleash, ev.drops, ev.drop, ev.split].map((h) => (t >= h ? Math.exp(-(t - h) * 6) : 0)));
      const shake = 26 * kick;
      ctx.save();
      ctx.translate(U.noise1(t * 30, 1) * shake, U.noise1(t * 30, 2) * shake);
      if (t < ev.title) dotCrowd(ctx, t);
      else if (t < ev.unleash) titleScene(ctx, t);
      else if (t < ev.beasts) crowdScene(ctx, t);
      else if (t < ev.build) beastScene(ctx, t);
      else if (t < ev.drop) buildScene(ctx, t);
      else if (t < ev.clash) coatScene(ctx, t);
      else if (t < ev.cta) skyScene(ctx, t);
      else ctaScene(ctx, t);
      ctx.restore();
      if (t >= ev.breath && t < ev.drop) { ctx.fillStyle = 'rgba(0,0,0,0.75)'; ctx.fillRect(0, 0, W, H); } // the held breath
      // white flash on the big hits
      const fl = Math.max(...[ev.title, ev.drop, ev.split].map((h) => (t >= h ? 0.85 * Math.exp(-(t - h) * 14) : 0)));
      if (fl > 0.01) { ctx.fillStyle = `rgba(255,248,240,${fl})`; ctx.fillRect(0, 0, W, H); }
      if (t >= ev.drops) { const rf = 0.55 * Math.exp(-(t - ev.drops) * 14); if (rf > 0.01) { ctx.fillStyle = `rgba(229,56,59,${rf})`; ctx.fillRect(0, 0, W, H); } }
      captions(ctx, t);
      tag(ctx, t);
    },
    post: { paper: 0, vignette: 0.45, grain: 0.05 },
    fadeOut: 0,
  });
})();
