// Ball-escapes-the-rings game: deterministic physics, run once in Node. Writes sim.json (per-frame state) + events (bounces, breaks).
const fs = require('fs');
const TL = JSON.parse(fs.readFileSync(__dirname + '/timeline.json'));
const FPS = 30, DUR = TL.dur, SUB = 8, dt = 1 / (FPS * SUB);
const CX = 540, CY = 1170, BR = 17, G = 1500, RW = 12, NR = 11, RMIN = 120, RMAX = 455;
let seed = 11 + [...(TL.id || 'x')].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 100000, 7); const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const wrap = (a) => { a = (a + Math.PI) % (2 * Math.PI); if (a < 0) a += 2 * Math.PI; return a - Math.PI; };
let level = 0, rings = [], ball, resetAt = null;
function newLevel(t) {
  level++; rings = [];
  for (let i = 0; i < NR; i++) {
    const r = RMIN + (RMAX - RMIN) * i / (NR - 1);
    rings.push({ r, a0: rnd() * 6.28, om: (0.7 + rnd() * 0.9) * (i % 2 ? 1 : -1) * (1 + level * 0.08), gap: 0.42, born: t, broke: null, hue: (level * 70 + i * 26) % 360 });
  }
  ball = { x: CX + (rnd() - 0.5) * 20, y: CY - 30, vx: (rnd() - 0.5) * 300, vy: -200 };
}
newLevel(0);
const frames = [], events = [];
let t = 0, trail = [];
for (let f = 0; f < Math.ceil(DUR * FPS); f++) {
  for (let s = 0; s < SUB; s++) {
    t += dt;
    if (resetAt !== null && t >= resetAt) { resetAt = null; newLevel(t); events.push({ t, kind: 'level', level }); }
    ball.vy += G * dt; ball.x += ball.vx * dt; ball.y += ball.vy * dt;
    const act = rings.find((r) => r.broke === null);
    if (!act) continue;
    const dx = ball.x - CX, dy = ball.y - CY, d = Math.hypot(dx, dy);
    // a ring that holds out too long slowly opens its gap wider
    const age = t - Math.max(act.born, ...rings.filter((r) => r.broke !== null).map((r) => r.broke), act.born);
    const gap = act.gap + Math.max(0, age - 1.4) * 0.35; act.eg = gap;
    const ga = act.a0 + act.om * (t - act.born), rel = wrap(Math.atan2(dy, dx) - ga);
    const inGap = Math.abs(rel) < gap - BR / act.r * 0.6;
    if (d - BR > act.r + RW / 2) { act.broke = t; events.push({ t, kind: 'break', i: rings.indexOf(act), level }); if (rings.every((r) => r.broke !== null)) resetAt = t + 1.1; continue; }
    if (!inGap && d + BR > act.r - RW / 2 && d < act.r) {
      const nx = dx / d, ny = dy / d, vn = ball.vx * nx + ball.vy * ny;
      if (vn > 0) {
        ball.vx -= 2 * vn * nx; ball.vy -= 2 * vn * ny;
        // a little spin off the moving ring + keep it lively
        const tx = -ny, ty = nx, kick = act.om * act.r * 0.12 + (rnd() - 0.5) * 140;
        ball.vx += tx * kick; ball.vy += ty * kick;
        const sp = Math.hypot(ball.vx, ball.vy), want = Math.min(1500, Math.max(950, sp));
        ball.vx *= want / sp; ball.vy *= want / sp;
        events.push({ t, kind: 'bounce', i: rings.indexOf(act), level, v: Math.min(1, Math.abs(vn) / 1500) });
      }
      const k = (act.r - RW / 2 - BR) / d; ball.x = CX + dx * k; ball.y = CY + dy * k;
    }
  }
  trail.push([Math.round(ball.x), Math.round(ball.y)]); if (trail.length > 10) trail.shift();
  frames.push({ t: +t.toFixed(4), level, ball: [+ball.x.toFixed(1), +ball.y.toFixed(1)], trail: trail.slice(),
    rings: rings.map((r) => [r.r, +(r.a0 + r.om * (t - r.born)).toFixed(4), +(r.eg || r.gap).toFixed(3), r.broke === null ? -1 : +r.broke.toFixed(3), r.hue]) });
}
const score = events.filter((e) => e.kind !== 'level').length;
fs.writeFileSync(__dirname + '/sim.json', JSON.stringify({ CX, CY, BR, RW, frames, events }));
console.log('frames', frames.length, 'bounces', events.filter((e) => e.kind === 'bounce').length, 'breaks', events.filter((e) => e.kind === 'break').length, 'levels', level);
