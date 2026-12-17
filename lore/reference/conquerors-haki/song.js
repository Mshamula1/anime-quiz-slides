// SONG: dark epic trailer score for the Conqueror's Haki short. Every hit comes from score.js events.
const path = require('path');
const { SR, Bus, reverb, pingpong } = require('./engine/audio/dsp');
const I = require('./engine/audio/instruments');
const MIX = require('./engine/audio/mix');
const sc = require('./score');
const { T, BEAT, DURATION, m, ev, clock } = sc;

const N = Math.ceil(DURATION * SR);
const bus = () => new Bus(N);
const drums = bus(), perc = bus(), bass = bus(), strg = bus(), brass = bus(), fx = bus(), hits = bus();
const verb = bus(), dly = bus();

const K = I.kick({ punch: 1.3, tail: 0.45 }), SN = I.snare({ tone: 0.8, snap: 1.2 }), CR = I.crash(18);
const HC = [I.hat(false, 11), I.hat(false, 12)];
const TOM = [I.tom(70, 0.45, 3), I.tom(95, 0.35, 4), I.tom(130, 0.3, 5)];
const inBreath = (t) => t >= ev.breath - 1e-6 && t < ev.drop - 1e-6;

// a big cinematic hit = timpani + low tom + sub + crash
function bigHit(t, g = 1, withCrash = true) {
  const tp = I.timpani(m('D2'), { decay: 1.6 });
  hits.addMono(tp, t, 0.8 * g); verb.addMono(tp, t, 0.35 * g);
  hits.addMono(TOM[0], t, 0.9 * g);
  hits.addMono(I.subBoom(2.4, 70, 26), t, 0.9 * g);
  hits.addMono(K, t, 0.9 * g);
  if (withCrash) { hits.addMono(CR, t, 0.35 * g); verb.addMono(CR, t, 0.15 * g); }
}
const kicks = [];

// ---------- HOOK (bar 0): four word stamps ----------
ev.hook.forEach((t, i) => {
  const g = i === 2 ? 1.1 : 0.75;
  hits.addMono(TOM[i === 2 ? 0 : 1], t + 0.004, 0.9 * g);
  hits.addMono(K, t + 0.004, 0.8 * g); kicks.push(t);
  hits.addMono(I.thwack(), t + 0.004, 0.25 * g);
  verb.addMono(TOM[1], t, 0.25);
});
hits.addMono(I.subBoom(1.8, 65, 30), ev.hook[2] + 0.004, 0.7);

// ---------- TENSION (bars 1-4): heartbeat kick + ticking 8ths, a hit on each line ----------
clock.eachStep(1, 5, 8, (t, b, s) => {
  if (s === 0 || s === 3) { drums.addMono(K, t, s === 0 ? 0.55 : 0.3); kicks.push(t); }
  drums.addMono(HC[s % 2], t, s % 2 ? 0.07 : 0.11, 0.25);
});
for (const t of [ev.noTrain, ev.noFruit, ev.born]) { hits.addMono(TOM[1], t, 0.6); hits.addMono(I.timpani(m('A1'), { decay: 0.9 }), t, 0.45); }
bigHit(ev.not, 0.7, false);

// ---------- TITLE + POWER (bars 5-9): half-time war drums ----------
bigHit(ev.title, 1.15);
fx.addMono(I.noiseSweep(1.5, 300, 4000, { q: 0.8, shape: (x) => x * x * x, pink: true }), ev.title - 1.5, 0.35); // inhale into the title
clock.eachStep(5, 10, 8, (t, b, s) => {
  if (t < ev.title + 0.01) return;
  if (s === 0 || s === 3 || s === 5) { drums.addMono(K, t, 0.6); kicks.push(t); }
  if (s === 4) { drums.addMono(SN, t, 0.5); verb.addMono(SN, t, 0.3); }
  if (s === 6 || s === 7) perc.addMono(TOM[s === 6 ? 2 : 1], t, 0.35, s === 6 ? -0.4 : 0.4);
  drums.addMono(HC[s % 2], t, 0.06, -0.2);
});
bigHit(ev.unleash, 1.0);
fx.addMono(I.noiseSweep(1.2, 5000, 200, { q: 0.7, shape: (x) => Math.exp(-x * 3), pink: true }), ev.unleash, 0.5); // shockwave whoosh
bigHit(ev.drops, 0.9, false);
fx.addMono(I.bwomp(), ev.drops, 0.35);
fx.addMono(I.heartbeat(), ev.beasts + 0.25, 0.5);
fx.addMono(I.heartbeat(), ev.beasts + 1.25, 0.4);

// ---------- BUILD (bars 10-11): riser + accelerating snare roll, then one beat of silence ----------
fx.addMono(I.noiseSweep(ev.breath - ev.build, 150, 9000, { q: 0.9, shape: (x) => x * x, pink: true }), ev.build, 0.5);
for (let i = 0; i < 24; i++) {
  const u = i / 24, t = ev.build + (ev.breath - ev.build) * (1 - Math.pow(1 - u, 1.6));
  if (t < ev.breath - 0.06) drums.addMono(SN, t, 0.12 + 0.35 * u, 0.05);
}
clock.eachStep(10, 12, 4, (t) => { if (t < ev.breath - 0.05) { drums.addMono(K, t, 0.5); kicks.push(t); } });

// ---------- DROP (bars 12-15) ----------
bigHit(ev.drop, 1.25);
clock.eachStep(12, 16, 8, (t, b, s) => {
  if (s % 2 === 0) { drums.addMono(K, t, 0.75); kicks.push(t); }
  if (s === 4) { drums.addMono(SN, t, 0.6); verb.addMono(SN, t, 0.25); }
  drums.addMono(HC[s % 2], t, s % 2 ? 0.12 : 0.08, 0.3);
  if (s === 7) perc.addMono(TOM[2], t, 0.35, 0.4);
});
fx.addMono(I.noiseSweep(0.5, 200, 6000, { q: 1.1, pink: true }), ev.noTouch - 0.5, 0.3);
hits.addMono(I.thwack(), ev.noTouch, 0.35); hits.addMono(TOM[1], ev.noTouch, 0.5);
fx.addMono(I.noiseSweep(2, 200, 7000, { q: 0.9, shape: (x) => x * x, pink: true }), ev.split - 2, 0.4);
bigHit(ev.split, 1.3);
hits.addMono(I.glass(3, { size: 1.6 }), ev.split, 0.3); // the sky cracks
bigHit(ev.cta, 0.6, false);

// ---------- bass ----------
clock.eachStep(1, 16, 8, (t, b, s) => {
  if (inBreath(t) || t < ev.noTrain) return;
  const c = sc.chordAt(t); if (!c) return;
  if (b >= 12) { if (s % 2 === 0) bass.addMono(I.bass808(c.bass + 12, BEAT * 0.9, { drive: 2 }), t, 0.55); }
  else if (b >= 5) { if (s === 0 || s === 3 || s === 5) bass.addMono(I.bass(c.bass + 12, BEAT * 0.7, { sub: 1 }), t, 0.5); }
  else if (s % 2 === 0) bass.addMono(I.bass(c.bass + 24, BEAT * 0.4, { sub: 0.6 }), t, 0.35);
});
bass.addMono(I.bass808(m('D1'), 3.5, { drive: 1.4, decay: 2.5 }), ev.cta, 0.5);

// ---------- strings: low ostinato (tension) + sustained chords ----------
for (const c of sc.chords) {
  if (c.t0 >= ev.cta + 4) continue;
  let t1 = c.t1; if (c.t0 < ev.breath && c.t1 > ev.breath) t1 = ev.breath;
  for (const n of c.notes) { const s = I.strings(n, t1 - c.t0, { attack: 0.3, release: 0.6, bright: c.t0 >= ev.drop ? 1.2 : 0.7 }); strg.addStereo(s.L || s, s.R || s, c.t0, 0.07); }
}
clock.eachStep(1, 11, 8, (t) => {
  if (t >= ev.breath) return;
  const c = sc.chordAt(t); if (!c) return;
  const p = I.pluck ? I.pluck(c.bass + 36, BEAT * 0.45) : null;
  if (p) { strg.addMono(p, t, 0.16); dly.addMono(p, t, 0.05); }
});

// ---------- brass hook on the drop ----------
for (const n of sc.brass) {
  const a = I.brassNote(n.midi, n.dur * 0.92), b = I.brassNote(n.midi - 12, n.dur * 0.92, { bright: 0.8, seed: 99 });
  brass.addStereo(a.L, a.R, n.t, 0.28); brass.addStereo(b.L, b.R, n.t, 0.18);
  verb.addStereo(a.L, a.R, n.t, 0.12);
}
// a brass stab on the title and the split
for (const t of [ev.title, ev.split]) for (const n of ['D3', 'A3', 'D4']) { const s = I.brassNote(m(n), 1.2, { stab: true, bright: 1.2 }); brass.addStereo(s.L, s.R, t, 0.25); }

// ---------- mix ----------
MIX.sidechain([strg, bass], kicks.filter((t) => t >= ev.drop));
const stems = {
  hits, drums, perc, bass, strg, brass, fx,
  verb: reverb(verb, { room: 0.9, damp: 0.35 }),
  dly: pingpong(dly, BEAT * 0.75, 0.35, 3000),
};
const GAIN = { hits: 0.55, drums: 0.6, perc: 0.7, bass: 0.8, strg: 2.6, brass: 1.9, fx: 0.9, verb: 1.0, dly: 1.6 };
const out = path.join(__dirname, 'out');
const mix = MIX.mixdown(stems, GAIN, { stemDir: process.env.STEMS ? out : null });
MIX.highpass(mix, 25);
MIX.gate(mix, ev.breath, ev.drop);
MIX.fadeOut(mix, DURATION - 1.2, DURATION);
const M = MIX.master(mix, parseFloat(process.env.DRIVE || '0.8'), undefined, { lufs: process.env.LUFS ? parseFloat(process.env.LUFS) : null });
MIX.writeWav(path.join(out, 'music.wav'), mix);
console.log(`wrote out/music.wav (${DURATION.toFixed(2)}s${M.lufs !== undefined ? `, ${M.lufs.toFixed(1)} LUFS at drive ${M.drive.toFixed(2)}` : ''})`);
