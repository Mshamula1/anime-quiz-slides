// THEORY OF THE DAY: draws frame f = the ring game (background, always moving) + captions + the evidence cards from the script.
// Cards come from each line's "card" in the script JSON (see templates/theory/README.md).
(function () {
  const W = 1080, H = 1920, cv = document.getElementById('c'), ctx = cv.getContext('2d');
  const SIM = window.SIM, TL = window.TL, { CX, CY, BR, RW } = SIM;
  const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, u) => a + (b - a) * u;
  const eout = (u) => 1 - Math.pow(1 - cl(u), 3);
  const back = (u) => { u = cl(u); const c = 2.2; return 1 + (c + 1) * Math.pow(u - 1, 3) + c * Math.pow(u - 1, 2); };
  const hash = (a, b = 0) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };
  const FONT = '"Bungee", "Noto Color Emoji", sans-serif';
  const evs = SIM.events;
  const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
  // time a word is spoken in line i (first word starting with `on`), or the line start
  const wt = (i, on) => { if (!on) return TL.lines[i].t; const w = TL.lines[i].words.find((w) => norm(w.w).startsWith(norm(on))); return w ? w.t : TL.lines[i].t; };

  function bg(t) {
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0d0820'); g.addColorStop(1, '#170b2e'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.strokeStyle = 'rgba(140,90,255,0.10)'; ctx.lineWidth = 2;
    const off = (t * 40) % 80; for (let y = -80 + off; y < H; y += 80) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
    for (let x = 0; x < W; x += 80) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
    ctx.restore();
  }
  function game(fr) {
    const t = fr.t;
    fr.rings.forEach(([r, ang, gap, broke, hue], i) => {
      if (broke >= 0) {
        const a = t - broke; if (a > 1.2) return;
        for (let k = 0; k < 18; k++) {
          const a0 = ang + gap + (k / 18) * (Math.PI * 2 - 2 * gap), a1 = a0 + (Math.PI * 2 - 2 * gap) / 18 * 0.8, sp = 260 + hash(i, k) * 380;
          ctx.save(); ctx.globalAlpha = 1 - a / 1.2; ctx.strokeStyle = `hsl(${hue},100%,62%)`; ctx.lineWidth = RW; ctx.lineCap = 'round';
          ctx.beginPath(); ctx.arc(CX + Math.cos(a0) * sp * a, CY + Math.sin(a0) * sp * a + 600 * a * a, r, a0, a1); ctx.stroke(); ctx.restore();
        }
        return;
      }
      ctx.save(); ctx.strokeStyle = `hsl(${hue},100%,60%)`; ctx.lineWidth = RW; ctx.lineCap = 'round';
      ctx.shadowColor = `hsl(${hue},100%,60%)`; ctx.shadowBlur = 22;
      ctx.beginPath(); ctx.arc(CX, CY, r, ang + gap, ang - gap + Math.PI * 2); ctx.stroke(); ctx.restore();
    });
    fr.trail.forEach(([x, y], k) => { ctx.save(); ctx.globalAlpha = (k + 1) / fr.trail.length * 0.35; ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(x, y, BR * (0.4 + 0.6 * (k + 1) / fr.trail.length), 0, 7); ctx.fill(); ctx.restore(); });
    const [bx, by] = fr.ball;
    ctx.save(); ctx.shadowColor = '#fff'; ctx.shadowBlur = 30; const g = ctx.createRadialGradient(bx - 5, by - 6, 2, bx, by, BR); g.addColorStop(0, '#ffffff'); g.addColorStop(1, '#ffd34d');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(bx, by, BR, 0, 7); ctx.fill(); ctx.restore();
    const sc = evs.filter((e) => e.t <= t && e.kind !== 'level').reduce((s, e) => s + (e.kind === 'break' ? 100 : 10), 0);
    ctx.save(); ctx.font = `44px ${FONT}`; ctx.textBaseline = 'middle';
    ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.textAlign = 'left'; ctx.fillText(`LVL ${fr.level}`, 60, 1700);
    ctx.textAlign = 'right'; ctx.fillText(String(sc).padStart(5, '0'), 1020, 1700); ctx.restore();
    const lv = evs.find((e) => e.kind === 'level' && t >= e.t && t < e.t + 1.0);
    if (lv) { const u = (t - lv.t); word(`LEVEL ${lv.level}!`, CX, CY, 110, '#7bff5a', back(u * 4), 1 - cl((u - 0.7) / 0.3)); }
  }
  function word(s, x, y, size, color, k = 1, alpha = 1, rot = 0) {
    ctx.save(); ctx.globalAlpha = alpha; ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k); ctx.font = `${size}px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
    ctx.lineWidth = size * 0.2; ctx.strokeStyle = '#120a1f'; ctx.strokeText(s, 0, 0); ctx.fillStyle = color; ctx.fillText(s, 0, 0); ctx.restore();
  }
  function captions(t) {
    for (const l of TL.lines) {
      if (t < l.t || t > l.t + l.d + 0.15) continue;
      const ch = []; let cur = [];
      l.words.forEach((w) => { cur.push(w); if (cur.length >= 3 || /[.,!?:]$/.test(w.w)) { ch.push(cur); cur = []; } }); if (cur.length) ch.push(cur);
      const c = ch.find((c, k) => t < (ch[k + 1] ? ch[k + 1][0].t : 1e9)); if (!c) return;
      ctx.save(); ctx.font = `76px ${FONT}`; ctx.textBaseline = 'middle';
      const sp = 22, ws = c.map((w) => ctx.measureText(w.w.toUpperCase()).width), tot = ws.reduce((a, b) => a + b, 0) + sp * (c.length - 1);
      const k = Math.min(1, 980 / tot), pop = 1 + 0.12 * Math.exp(-(t - c[0].t) * 18);
      ctx.translate(540, 640); ctx.scale(k * pop, k * pop); let x = -tot / 2;
      c.forEach((w, i) => { const on = t >= w.t && t < w.e + 0.05; ctx.lineJoin = 'round'; ctx.lineWidth = 16; ctx.strokeStyle = '#120a1f'; ctx.textAlign = 'left';
        ctx.strokeText(w.w.toUpperCase(), x, 0); ctx.fillStyle = on ? '#ffe14d' : '#ffffff'; ctx.fillText(w.w.toUpperCase(), x, 0); x += ws[i] + sp; });
      ctx.restore(); return;
    }
  }
  function panel(x, y, w, h, t0, t, color = '#ffffff', tilt = 0) {
    const u = t - t0, s = back(u * 3.5), wob = Math.sin(t * 2.4) * 0.012 + tilt;
    ctx.save(); ctx.translate(x + w / 2, y + h / 2); ctx.rotate(wob); ctx.scale(s, s); ctx.translate(-w / 2, -h / 2);
    ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.roundRect(10, 14, w, h, 34); ctx.fill();
    ctx.fillStyle = color; ctx.beginPath(); ctx.roundRect(0, 0, w, h, 34); ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = '#120a1f'; ctx.stroke();
    return () => ctx.restore();
  }
  // text that shrinks to fit maxW
  function txt(s, x, y, size, color = '#120a1f', maxW = 820, align = 'center') {
    ctx.font = `${size}px ${FONT}`; const w = ctx.measureText(s).width; const k = Math.min(1, maxW / Math.max(1, w));
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillStyle = color; ctx.fillText(s, 0, 0); ctx.restore();
  }
  function figure(x, y, s, col) { ctx.save(); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y - 70 * s, 34 * s, 0, 7); ctx.fill(); ctx.beginPath(); ctx.roundRect(x - 42 * s, y - 30 * s, 84 * s, 110 * s, 30 * s); ctx.fill(); ctx.restore(); }

  const X = 90, Y = 150, Wd = 900, Hd = 360;
  function item(it, i, cx, t, vs) {
    const on = wt(i, it.on), shown = !it.on || t >= on;
    if (!shown) { if (vs) txt('?', cx, 200, 120, '#bbbbbb'); return; }
    if (it.count !== undefined) {
      const n = Math.round(it.count * eout((t - on) / 1.2));
      txt(`${n.toLocaleString('en-US')}${it.suffix || ''}`, cx, 180, 76, it.color || '#3a7bff', 400);
      if (it.sub) txt(it.sub, cx, 280, 50, '#120a1f', 400);
      return;
    }
    if (it.emoji) {
      ctx.save(); ctx.translate(cx, 195);
      if (it.spin) ctx.rotate(Math.floor(t * 1.5) * Math.PI + cl((t * 1.5 % 1) * 3) * Math.PI);
      else ctx.translate(0, Math.sin(t * (it.shake ? 30 : 6) + cx) * (it.shake ? 4 : 6));
      txt(it.emoji, 0, 0, 120); ctx.restore();
    }
    if (it.label) txt(it.label, cx, 302, it.big ? 52 : 40, it.color || '#120a1f', 380);
    if (it.slash) { ctx.save(); ctx.strokeStyle = '#e8473c'; ctx.lineWidth = 14; const u = cl((t - on) / 0.3); ctx.beginPath(); ctx.moveTo(cx - 80, 130); ctx.lineTo(cx - 80 + 170 * u, 130 + 150 * u); ctx.stroke(); ctx.restore(); }
  }
  function card(c, i, t) {
    const t0 = TL.lines[i].t, u = t - t0;
    if (c.type === 'title') {
      const end = panel(X, Y, Wd, Hd, t0, t, c.color || '#ffe14d', -0.02);
      const ls = c.lines || [c.text]; ls.forEach((s, k) => txt(s, Wd / 2, Hd / 2 + (k - (ls.length - 1) / 2) * 110, 92, '#120a1f', 760));
      if (c.emoji) txt(c.emoji, Wd - 90, 70, 90); end(); return;
    }
    if (c.type === 'theory') {
      const end = panel(X, Y, Wd, Hd, t0, t, '#ffffff'); txt('THE THEORY', Wd / 2, 60, 62, '#e8473c');
      if (c.figures) {
        const m = cl((t - wt(i, c.on)) / 1.6), [a, b] = c.figures;
        figure(lerp(220, 400, m), 235, 1.0, '#3a7bff'); figure(lerp(680, 500, m), 235, 1.0, 'rgba(200,30,60,0.85)');
        txt(a, lerp(220, 400, m), 340, 36, '#3a7bff', 300); txt(b, lerp(680, 500, m), 340, 36, '#c81e3c', 300); txt('➜', 450, 220, 70, '#120a1f');
      } else {
        const ls = c.lines || [c.text]; ls.forEach((s, k) => txt(s, Wd / 2, 200 + (k - (ls.length - 1) / 2) * 90, 70, '#120a1f', 800));
        if (c.emoji) txt(c.emoji, Wd - 80, 60, 70);
      }
      end(); return;
    }
    if (c.type === 'evidence') {
      const end = panel(X, Y, Wd, Hd, t0, t, '#ffffff'); txt(`EXHIBIT #${c.n}`, Wd / 2, 60, 62, '#e8473c');
      const its = c.items || [];
      if (its.length === 1) item(its[0], i, Wd / 2, t, false);
      else { item(its[0], i, 220, t, c.vs); item(its[1], i, 680, t, c.vs); }
      if (c.vs) txt('VS', 450, 200, 60);
      end(); return;
    }
    if (c.type === 'but') {
      const end = panel(X, Y, Wd, Hd, t0, t, '#1b0d12'); txt(c.title || 'BUT...', Wd / 2, 110, 120, '#ff4a4a');
      (c.bullets || []).forEach((b, k) => { if (t >= wt(i, b.on)) txt(b.text, Wd / 2, 225 + k * 75, 48, '#ffffff', 820); });
      end(); if (u > 0.2 && u < 0.9) word('❌', 900, 170, 160, '#ff4a4a', back((u - 0.2) * 4), 1, 0.2); return;
    }
    if (c.type === 'verdict') {
      const end = panel(X, Y, Wd, Hd, t0, t, '#ffffff'); txt('PLAUSIBILITY METER', Wd / 2, 60, 50, '#120a1f');
      ctx.save(); ctx.translate(Wd / 2, 300); for (let k = 0; k < 20; k++) { ctx.strokeStyle = `hsl(${k * 6},85%,52%)`; ctx.lineWidth = 34; ctx.beginPath(); ctx.arc(0, 0, 170, Math.PI + k * Math.PI / 20, Math.PI + (k + 1) * Math.PI / 20); ctx.stroke(); }
      const target = cl((c.percent ?? 50) / 100), sw = target + (1 - target) * Math.exp(-u * 2.2) * Math.cos(u * 9) * 0.6;
      const a = Math.PI + Math.PI * cl(sw); ctx.strokeStyle = '#120a1f'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * 150, Math.sin(a) * 150); ctx.stroke(); ctx.fillStyle = '#120a1f'; ctx.beginPath(); ctx.arc(0, 0, 18, 0, 7); ctx.fill(); ctx.restore();
      txt('REACH 🤡', 150, 300, 40, '#e8473c', 260); txt('REAL 🔥', Wd - 150, 300, 40, '#2bb34a', 260);
      if (u > 1.0) { ctx.save(); ctx.translate(Wd / 2, 215); const k = back((u - 1.0) * 4); ctx.scale(k, k); txt(`${c.percent}% REAL`, 0, 0, 56, target < 0.5 ? '#e8473c' : '#2bb34a'); ctx.restore(); }
      end(); return;
    }
  }
  function cards(t) {
    let i = -1; TL.lines.forEach((l, k) => { if (t >= l.t) i = k; });
    if (i < 0) return; const c = TL.lines[i].card; if (c) card(c, i, t);
  }
  // FPV drone on-screen display (drone background)
  function osd(t, tel) {
    ctx.save(); ctx.font = `38px ${FONT}`; ctx.textBaseline = 'middle'; ctx.fillStyle = '#ffffff'; ctx.shadowColor = 'rgba(0,0,0,0.8)'; ctx.shadowBlur = 8;
    ctx.textAlign = 'left'; ctx.fillText(`🔋 ${tel.bat}V`, 60, 1690); ctx.fillText(`ALT ${String(tel.alt).padStart(3, ' ')}m`, 60, 1745);
    ctx.textAlign = 'right'; ctx.fillText(`${tel.kmh} KM/H`, 1020, 1690); const s = Math.floor(t); ctx.fillText(`00:${String(s).padStart(2, '0')}`, 1020, 1745);
    if (Math.floor(t * 2) % 2 === 0) { ctx.fillStyle = '#ff3b3b'; ctx.beginPath(); ctx.arc(1000, 95, 12, 0, 7); ctx.fill(); }
    ctx.fillStyle = '#ffffff'; ctx.textAlign = 'right'; ctx.font = `30px ${FONT}`; ctx.fillText('REC', 978, 96);
    // crosshair + artificial horizon that tilts with the roll
    ctx.translate(540, 1180); ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(-30, 0); ctx.lineTo(-10, 0); ctx.moveTo(10, 0); ctx.lineTo(30, 0); ctx.moveTo(0, -10); ctx.lineTo(0, 10); ctx.stroke();
    ctx.rotate(tel.roll % (Math.PI * 2)); ctx.beginPath(); ctx.moveTo(-170, 0); ctx.lineTo(-70, 0); ctx.moveTo(70, 0); ctx.lineTo(170, 0); ctx.stroke();
    ctx.restore();
  }
  window.drawFrame = (f) => {
    const fr = SIM.frames[Math.min(f, SIM.frames.length - 1)], t = fr.t;
    if (window.droneRender) { const tel = window.droneRender(t); ctx.drawImage(document.getElementById('g'), 0, 0); window.TEL = tel; osd(t, tel); }
    else { bg(t); game(fr); }
    cards(t); captions(t);
    if (t > TL.dur - 0.5) { ctx.fillStyle = `rgba(0,0,0,${(t - TL.dur + 0.5) / 0.5})`; ctx.fillRect(0, 0, W, H); }
  };
  window.ready = true;
})();
