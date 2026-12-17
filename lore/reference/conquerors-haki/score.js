// SCORE: One Piece Lore, Conqueror's Haki (9:16 YouTube Short, 36s)
// Single source of truth: every word stamp, shockwave and hit is timed here and read by song.js AND film.js.
(function () {
  const node = typeof require !== 'undefined';
  const U = node ? require('./engine/util') : globalThis.U;
  const MU = node ? require('./engine/music') : globalThis.MUSIC;
  const { m, makeClock, makeChords } = MU;

  const FPS = 30;
  const FORMAT = U.pickFormat('9:16');
  const STYLE = 'flat';
  const [W, H] = U.formatSize(FORMAT);
  const SAFE = U.safeArea(W, H);
  const WIDE = W / H > 1.2;
  const clock = makeClock({ bpm: 120, offset: 0 }); // 1 beat = 0.5s, 1 bar = 2s
  const { T, BEAT } = clock;
  const DURATION = T(18); // 36s

  const ev = {
    hook: [T(0, 0), T(0, 1), T(0, 2), T(0, 3)], // ONLY 1 IN / SEVERAL / MILLION / ARE BORN WITH THIS
    noTrain: T(1, 0),
    noFruit: T(2, 0),
    born: T(3, 0),
    not: T(4, 0),
    title: T(5, 0), // CONQUEROR'S HAKI stamp
    unleash: T(7, 0), // shockwave leaves the centre
    drops: T(8, 0), // DROPS. INSTANTLY.
    beasts: T(9, 0),
    build: T(10, 0),
    breath: T(11, 3), // one beat of silence
    drop: T(12, 0), // COAT their attacks
    noTouch: T(13, 2),
    clash: T(14, 0),
    split: T(15, 0), // the sky splits
    cta: T(16, 0),
    end: DURATION,
  };

  const S = {
    hook: [0, T(1)], tension: [T(1), T(5)], title: [T(5), T(7)], power: [T(7), T(10)],
    build: [T(10), ev.breath], breath: [ev.breath, ev.drop], drop: [ev.drop, T(16)], outro: [T(16), DURATION],
  };

  // dark, epic minor progression, one chord per bar
  const prog = ['Dm', 'Dm', 'Bb', 'Gm', 'A', 'Dm', 'Bb', 'Dm', 'Bb', 'Gm', 'Bb', 'A', 'Dm', 'Bb', 'Gm', 'A', 'Dm', 'Dm'];
  const { chords, chordAt } = makeChords(clock, {
    Dm: { notes: ['D3', 'F3', 'A3'], bass: 'D1' },
    Bb: { notes: ['D3', 'F3', 'Bb3'], bass: 'Bb0' },
    Gm: { notes: ['D3', 'G3', 'Bb3'], bass: 'G1' },
    A: { notes: ['C#3', 'E3', 'A3'], bass: 'A0' },
  }, prog.map((c, i) => [i, 0, 4, c]));

  // brass hook on the drop (8th grid per bar: [note, start8th, len8ths])
  const BRASS = [
    ['D4', 0, 3], ['F4', 3, 1], ['A4', 4, 2], ['G4', 6, 2],
    ['F4', 0, 3], ['D4', 3, 1], ['Bb4', 4, 4],
    ['G4', 0, 3], ['A4', 3, 1], ['Bb4', 4, 2], ['A4', 6, 2],
    ['A4', 0, 6], ['C#5', 6, 2],
  ];
  const brass = [];
  { let bar = 12, last = -1; for (const [n, s, l] of BRASS) { if (s <= last) bar++; last = s; brass.push({ t: T(bar) + s * BEAT / 2, dur: l * BEAT / 2, midi: m(n) }); } }

  const markers = {
    hook: { t: ev.hook[0], sync: 'v' },
    title: { t: ev.title, sync: 'av' },
    unleash: { t: ev.unleash, sync: 'av' },
    drops: { t: ev.drops, sync: 'av' },
    breath: ev.breath,
    drop: { t: ev.drop, sync: 'av' },
    split: { t: ev.split, sync: 'av' },
    cta: { t: ev.cta, sync: 'av' },
  };

  const SCORE = { FPS, FORMAT, STYLE, W, H, SAFE, WIDE, DURATION, clock, T, BEAT, S, m, chords, chordAt, ev, markers, brass };
  if (node) module.exports = SCORE; else globalThis.SCORE = SCORE;
})();
