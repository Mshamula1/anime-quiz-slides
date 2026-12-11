// DRONE background (test, 2026-12-11): an FPV drone ripping through a procedural city. Pure function of t.
// window.droneRender(t) renders into canvas#g and returns telemetry { kmh, alt, roll, bat }.
(function () {
  const T = THREE, W = 1080, H = 1920;
  const gl = document.getElementById('g');
  const renderer = new T.WebGLRenderer({ canvas: gl, antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1); renderer.setSize(W, H, false);
  renderer.outputColorSpace = T.SRGBColorSpace; renderer.toneMapping = T.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.1;
  const scene = new T.Scene();
  const HORIZON = new T.Color('#cfe8ff'); scene.fog = new T.Fog(HORIZON, 250, 1500);
  const camera = new T.PerspectiveCamera(100, W / H, 0.5, 4000);
  scene.add(new T.HemisphereLight('#e8f4ff', '#5a6a4a', 1.2));
  const sun = new T.DirectionalLight('#fff0d0', 2.4); sun.position.set(300, 500, 200); scene.add(sun);
  let seed = Number(window.DRONE_SEED || 5); const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const ID = String((window.TL && window.TL.id) || 'x'); for (const c of ID) seed = (seed * 31 + c.charCodeAt(0)) % 2147483647 || 7;

  // sky dome
  { const g = new T.SphereGeometry(3000, 32, 16), col = []; const top = new T.Color('#3a86ff'), hor = HORIZON;
    for (let i = 0; i < g.attributes.position.count; i++) { const y = g.attributes.position.getY(i) / 3000, c = hor.clone().lerp(top, Math.pow(Math.max(0, y), 0.6)); col.push(c.r, c.g, c.b); }
    g.setAttribute('color', new T.Float32BufferAttribute(col, 3)); scene.add(new T.Mesh(g, new T.MeshBasicMaterial({ vertexColors: true, side: T.BackSide, fog: false }))); }

  // facades: canvas textures with window grids
  function facade(base, win, lit, frame) {
    const c = document.createElement('canvas'); c.width = 128; c.height = 128; const g = c.getContext('2d');
    g.fillStyle = base; g.fillRect(0, 0, 128, 128);
    for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { g.fillStyle = Math.random() < lit ? '#ffe9a8' : win; g.fillRect(x * 32 + 5, y * 32 + 6, 22, 20); }
    if (frame) { g.fillStyle = frame; for (let y = 0; y < 4; y++) g.fillRect(0, y * 32, 128, 3); }
    const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t;
  }
  const FAC = [facade('#9fb6c9', '#2b4a66', 0.05, '#7f97ab'), facade('#d9c9a8', '#3b4d5e', 0.08, '#bfae8c'), facade('#b5573f', '#2e3540', 0.06, '#8f3f2c'),
    facade('#2c3e50', '#5fa8d3', 0.15, '#1f2d3a'), facade('#eeeeea', '#4f86b0', 0.04, '#cfcfca'), facade('#7d8fa0', '#c9e4ff', 0.02, '#66788a')]
    .map((m) => new T.MeshStandardMaterial({ map: m, roughness: 0.6, metalness: 0.15 }));
  const roofMat = new T.MeshStandardMaterial({ color: '#6b6f75', roughness: 0.9 });

  // city layout: N x N blocks, pitch P, streets of width S between blocks
  const N = 16, P = 80, S = 22, HALF = (N * P) / 2;
  const streetX = (k) => -HALF + k * P; // street centre lines k = 0..N
  const ground = new T.Mesh(new T.PlaneGeometry(6000, 6000), new T.MeshStandardMaterial({ color: '#7f9a62', roughness: 1 })); ground.rotation.x = -Math.PI / 2; scene.add(ground);
  const asphalt = new T.Mesh(new T.PlaneGeometry(N * P + 40, N * P + 40), new T.MeshStandardMaterial({ color: '#3d4148', roughness: 0.95 })); asphalt.rotation.x = -Math.PI / 2; asphalt.position.y = 0.05; scene.add(asphalt);
  const dashGeo = new T.PlaneGeometry(0.6, 5); dashGeo.rotateX(-Math.PI / 2);
  const dashes = new T.InstancedMesh(dashGeo, new T.MeshBasicMaterial({ color: '#f2f2f2' }), 2 * (N + 1) * N * 6); let di = 0;
  const M = new T.Matrix4(), Q = new T.Quaternion(), E = new T.Euler(), V3 = new T.Vector3(), SC = new T.Vector3(1, 1, 1);
  for (let k = 0; k <= N; k++) for (let b = 0; b < N; b++) for (let d = 0; d < 6; d++) {
    const along = -HALF + b * P + 14 + d * 10;
    M.compose(V3.set(streetX(k), 0.08, along), Q.identity(), SC); dashes.setMatrixAt(di++, M);
    M.compose(V3.set(along, 0.08, streetX(k)), Q.setFromEuler(E.set(0, Math.PI / 2, 0)), SC); dashes.setMatrixAt(di++, M);
  }
  scene.add(dashes);
  const walkMat = new T.MeshStandardMaterial({ color: '#a9a49b', roughness: 0.9 }), parkMat = new T.MeshStandardMaterial({ color: '#5fa04a', roughness: 1 });
  const treeTrunk = new T.CylinderGeometry(0.4, 0.6, 4, 6), treeTop = new T.IcosahedronGeometry(3.2, 0);
  const trunks = new T.InstancedMesh(treeTrunk, new T.MeshStandardMaterial({ color: '#7a5230' }), 900), tops = new T.InstancedMesh(treeTop, new T.MeshStandardMaterial({ color: '#3f8f3a', flatShading: true }), 900); let ti = 0;
  const tree = (x, z, s) => { if (ti >= 900) return; M.compose(V3.set(x, 2 * s, z), Q.identity(), SC.set(s, s, s)); trunks.setMatrixAt(ti, M); M.compose(V3.set(x, 5.5 * s, z), Q.setFromEuler(E.set(rnd(), rnd(), 0)), SC.set(s, s, s)); tops.setMatrixAt(ti++, M); SC.set(1, 1, 1); };
  const heights = [];
  function building(x, z, w, d, h, mi) {
    const g = new T.BoxGeometry(w, h, d), uv = g.attributes.uv;
    // per face: px nx py ny pz nz, 4 verts each. windows ~ every 4.5 m wide, 3.6 m tall
    const faces = [[d, h], [d, h], [0, 0], [0, 0], [w, h], [w, h]];
    for (let f = 0; f < 6; f++) for (let v = 0; v < 4; v++) { const i = f * 4 + v; uv.setXY(i, uv.getX(i) * faces[f][0] / 18, uv.getY(i) * faces[f][1] / 14.4); }
    const m = new T.Mesh(g, [FAC[mi], FAC[mi], roofMat, roofMat, FAC[mi], FAC[mi]]); m.position.set(x, h / 2, z); scene.add(m);
    if (h > 50 && rnd() < 0.5) { const a = new T.Mesh(new T.CylinderGeometry(0.4, 0.4, 14, 6), new T.MeshStandardMaterial({ color: '#d0d0d0' })); a.position.set(x, h + 7, z); scene.add(a);
      const blink = new T.Mesh(new T.SphereGeometry(0.9, 8, 6), new T.MeshBasicMaterial({ color: '#ff3b3b' })); blink.position.set(x, h + 14, z); scene.add(blink); }
    for (let k = 0; k < 3; k++) if (rnd() < 0.6) { const ac = new T.Mesh(new T.BoxGeometry(3 + rnd() * 3, 2, 3 + rnd() * 3), roofMat); ac.position.set(x + (rnd() - 0.5) * w * 0.6, h + 1, z + (rnd() - 0.5) * d * 0.6); scene.add(ac); }
  }
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
    const cx = -HALF + i * P + P / 2, cz = -HALF + j * P + P / 2, inner = P - S, dist = Math.hypot(cx, cz) / HALF;
    const side = new T.Mesh(new T.BoxGeometry(inner + 6, 0.4, inner + 6), walkMat); side.position.set(cx, 0.2, cz); scene.add(side);
    if (rnd() < 0.1) { const p = new T.Mesh(new T.BoxGeometry(inner, 0.6, inner), parkMat); p.position.set(cx, 0.3, cz); scene.add(p); for (let k = 0; k < 14; k++) tree(cx + (rnd() - 0.5) * inner * 0.85, cz + (rnd() - 0.5) * inner * 0.85, 0.8 + rnd() * 0.6); heights.push(0); continue; }
    const tall = 160 * Math.pow(Math.max(0, 1 - dist), 1.4) + 25;
    const split = rnd() < 0.5;
    const lots = split ? [[-1, -1], [1, -1], [-1, 1], [1, 1]] : [[0, 0]];
    let mh = 0;
    for (const [sx, sz] of lots) {
      const lw = split ? inner / 2 - 3 : inner - 4, h = Math.max(14, tall * (0.35 + rnd() * 0.75)); mh = Math.max(mh, h);
      building(cx + sx * inner / 4, cz + sz * inner / 4, lw - rnd() * 4, lw - rnd() * 4, h, Math.floor(rnd() * FAC.length));
    }
    heights.push(mh);
    for (const s of [-1, 1]) for (let k = 0; k < 3; k++) tree(cx + s * (inner / 2 + 1.5), cz - inner / 2 + 8 + k * 24, 0.6); // street trees
  }
  trunks.count = tops.count = ti; scene.add(trunks); scene.add(tops);
  const ROOF = Math.max(...heights) + 25;

  // traffic: instanced cars driving along the streets
  const NC = 260, cars = new T.InstancedMesh(new T.BoxGeometry(2, 1.6, 4.4), new T.MeshStandardMaterial({ roughness: 0.4, metalness: 0.3 }), NC);
  const carD = []; const CC = ['#e63946', '#f1faee', '#457b9d', '#ffb703', '#1d3557', '#2a9d8f', '#e76f51', '#111111'];
  for (let i = 0; i < NC; i++) { carD.push([Math.floor(rnd() * (N + 1)), rnd() < 0.5, rnd() * N * P, (rnd() < 0.5 ? 1 : -1) * (10 + rnd() * 8)]); cars.setColorAt(i, new T.Color(CC[i % CC.length])); }
  scene.add(cars);

  // ---------- the flight path ----------
  // waypoints walk the street grid (always clear), with pop-ups above the rooftops and dives back down intersections
  const pts = [];
  let gx = Math.floor(N / 2) - 3, gz = 0, dir = [0, 1], hiLeft = 0;
  pts.push(new T.Vector3(streetX(gx) - 60, ROOF + 60, streetX(gz) - 160));
  pts.push(new T.Vector3(streetX(gx) - 10, ROOF + 10, streetX(gz) - 70));
  let total = 0;
  for (let step = 0; step < 400 && total < 4200; step++) {
    const run = 1 + Math.floor(rnd() * 3);
    for (let r = 0; r < run; r++) {
      const nx = gx + dir[0], nz = gz + dir[1]; if (nx < 1 || nz < 1 || nx > N - 1 || nz > N - 1) break;
      const ax = streetX(gx), az = streetX(gz), bx = streetX(nx), bz = streetX(nz);
      const high = hiLeft > 0, y0 = pts[pts.length - 1].y;
      for (let s = 1; s <= 4; s++) { // subdivide so corners stay tight inside the street
        const u = s / 4, y = high ? ROOF + 8 + 10 * Math.sin(step + s) : 6 + 5 * Math.abs(Math.sin(step * 1.7 + s * 0.9));
        const yy = s === 1 ? (y0 + y) / 2 : y;
        pts.push(new T.Vector3(ax + (bx - ax) * u + Math.sin(step + s) * 2.5, yy, az + (bz - az) * u + Math.cos(step * 1.3 + s) * 2.5));
        total += P / 4;
      }
      gx = nx; gz = nz; if (hiLeft > 0) hiLeft--;
    }
    // at an intersection: sometimes pop up over the rooftops (straight up the open intersection), sometimes dive
    const here = new T.Vector3(streetX(gx), 0, streetX(gz));
    if (hiLeft === 0 && rnd() < 0.22 && step > 2) { pts.push(here.clone().setY(ROOF * 0.55)); pts.push(here.clone().setY(ROOF + 20)); hiLeft = 3 + Math.floor(rnd() * 3); total += ROOF; }
    else if (hiLeft === 1) { pts.push(here.clone().setY(ROOF * 0.45)); pts.push(here.clone().setY(8)); hiLeft = 0; total += ROOF; }
    const opts = [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([a, b]) => !(a === -dir[0] && b === -dir[1]) && gx + a >= 1 && gz + b >= 1 && gx + a <= N - 1 && gz + b <= N - 1);
    dir = rnd() < 0.35 && opts.some((o) => o[0] === dir[0] && o[1] === dir[1]) ? dir : opts[Math.floor(rnd() * opts.length)];
  }
  const curve = new T.CatmullRomCurve3(pts, false, 'centripetal', 0.5);
  const L = curve.getLength();
  // speed profile: fast, punchy (m/s)
  const speed = (t) => 48 + 16 * Math.sin(t * 0.55) + 8 * Math.sin(t * 1.7 + 1);
  const DT = 1 / 120, sTab = [0]; for (let k = 1; k <= 120 * 70; k++) sTab.push(sTab[k - 1] + speed(k * DT) * DT);
  const sAt = (t) => { const k = Math.min(sTab.length - 1, Math.max(0, t / DT)), i = Math.floor(k); return sTab[i] + (sTab[Math.min(i + 1, sTab.length - 1)] - sTab[i]) * (k - i); };
  // scripted barrel rolls / flips (seconds), only when high
  const FLIPS = []; { let last = -9; for (let t = 3; t < 60; t += 0.5) { const p = curve.getPointAt(Math.min(1, sAt(t) / L)); if (p.y > ROOF - 5 && t - last > 7) { FLIPS.push(t + 0.2); last = t; } } }
  const flipAt = (t) => { let r = 0; for (const f of FLIPS) { const u = (t - f) / 0.85; if (u > 0) r += Math.PI * 2 * (u >= 1 ? 1 : (u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2)); } return r; };
  const at = (t) => curve.getPointAt(Math.min(1, Math.max(0, sAt(t) / L)));
  const dirAt = (t) => at(t + 0.12).sub(at(t)).normalize();

  window.droneRender = function (t) {
    // cars
    for (let i = 0; i < NC; i++) { const [k, alongX, o, v] = carD[i], s = ((o + v * t) % (N * P) + N * P) % (N * P) - HALF, lane = v > 0 ? 3.2 : -3.2;
      const x = alongX ? s : streetX(k) + lane, z = alongX ? streetX(k) + lane : s; M.compose(V3.set(x, 0.9, z), Q.setFromEuler(E.set(0, alongX ? Math.PI / 2 : 0, 0)), SC.set(1, 1, 1)); cars.setMatrixAt(i, M); }
    cars.instanceMatrix.needsUpdate = true;
    const p = at(t), f = dirAt(t), f2 = dirAt(t + 0.25);
    // bank into turns: lateral change of direction
    const turn = new T.Vector3().crossVectors(f, f2).y; const bank = Math.max(-0.85, Math.min(0.85, turn * 7));
    const roll = bank + flipAt(t) + Math.sin(t * 23) * 0.01;
    camera.position.copy(p).add(new T.Vector3(Math.sin(t * 37) * 0.08, Math.sin(t * 41) * 0.08, 0));
    const look = p.clone().add(f.clone().multiplyScalar(10)).add(new T.Vector3(0, 0.8, 0)); // FPV cam tilted slightly up
    camera.up.set(0, 1, 0); camera.lookAt(look);
    camera.rotateZ(-roll);
    renderer.render(scene, camera);
    const kmh = Math.round(speed(t) * 3.6);
    return { kmh, alt: Math.max(0, Math.round(p.y)), roll, bat: (16.8 - t * 0.02).toFixed(1) };
  };
  window.droneReady = true;
})();
