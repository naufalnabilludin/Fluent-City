// Uji dunia 2.0 (Tahap 5) di browser (bukan Node): buka http://localhost:5174/?world=2 , klik "mulai", lalu jalankan
//   fetch('/tools/test-world2.js').then(r => r.text()).then(t => (0, eval)(t))
// Hasil bertahap di window.W2 ({ done, ok, failures[], detail }); tunggu W2.done. JANGAN di 5173 (simpanan pemain). Butuh ± 2 menit.
// Memeriksa: pose tiap gedung = target; tidak ada tabrakan gedung dengan jalan atau gedung lain; setiap pintu bisa dimasuki dan
// dikeluarkan di titik yang benar; rute taksi ada ke semua tempat dari semua halte; satu perjalanan taksi sungguhan sampai;
// lalu lintas berjalan tanpa galat dan tanpa mobil yang macet.
(async () => {
  const L = window.LINGO, sleep = (ms) => new Promise((r) => setTimeout(r, ms)), close = (a, b, t = 0.05) => Math.abs(a - b) < t;
  const W2 = window.W2 = { done: false, ok: false, failures: [], detail: {}, step: 'mulai' };
  const fail = (m) => W2.failures.push(m);
  const errs = []; const onErr = (e) => errs.push(String(e.message || e)); window.addEventListener('error', onErr);
  if (!L.WORLD2) { fail('bukan dunia 2.0 (tambahkan ?world=2)'); W2.done = true; return; }
  let t = 9000; const frames = (n, dt = 1 / 30) => { for (let i = 0; i < n; i++) { t += dt; L.step(dt, t, false); } };
  const lay = L.CITY_LAYOUT;

  // ---- A. pose, tabrakan ----
  W2.step = 'A: pose dan tabrakan';
  for (const e of lay.buildings.filter((b) => b.target)) { const b = L.BUILDINGS[e.id]; if (!b) { fail(`${e.id}: tidak ada akar`); continue; } if (!close(b.pose.x, e.target.x) || !close(b.pose.z, e.target.z) || !close(b.pose.rot, e.target.rotation, 1e-6)) fail(`${e.id}: pose bukan target`); }
  const boxes = [];                                         // collider kotak milik gedung (bukan lampu/pohon), dalam dunia sekarang
  for (const [id, b] of Object.entries(L.BUILDINGS)) for (const c of b.cols) if (c.type === 'box' && (c.maxX - c.minX) * (c.maxZ - c.minZ) > 6) boxes.push({ id, c });
  const ov = (a, b) => Math.min(a.maxX, b.maxX) - Math.max(a.minX, b.minX) > 0.2 && Math.min(a.maxZ, b.maxZ) - Math.max(a.minZ, b.minZ) > 0.2;
  const roadRects = L.ROADS.filter((r) => !/^simpul|Kampus ·|P · /.test(r.name || ''));
  let n1 = 0, n2 = 0;
  for (const { id, c } of boxes) {
    for (const r of roadRects) if (r.name && Math.min(c.maxX, r.x1) - Math.max(c.minX, r.x0) > 0.2 && Math.min(c.maxZ, r.z1) - Math.max(c.minZ, r.z0) > 0.2) { fail(`${id}: collider menimpa jalan ${r.name}`); n1++; }
  }
  for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) if (boxes[i].id !== boxes[j].id && ov(boxes[i].c, boxes[j].c)) { fail(`${boxes[i].id} dan ${boxes[j].id}: collider saling menimpa`); n2++; }
  W2.detail.colliderBoxes = boxes.length; W2.detail.overlapRoad = n1; W2.detail.overlapEachOther = n2;
  frames(30);

  // ---- B. pintu ----
  W2.step = 'B: pintu masuk dan keluar';
  L.save.player.level = 'C1'; if (L.syncUnlocks) L.syncUnlocks(); for (const k of Object.keys(L.INTERIOR)) if (!L.save.world.unlocked.includes(k)) L.save.world.unlocked.push(k);
  const hit = (x, z) => L.colliders.some((c) => !c.off && !c.wall && c.type === 'box' && x > c.minX && x < c.maxX && z > c.minZ && z < c.maxZ);
  const doorResults = {};
  for (const p of L.CITY_PLACES.filter((q) => q.door)) {
    const din = L.DOORS.find((d) => d.id === p.key + '_in'), dout = L.DOORS.find((d) => d.id === p.key + '_out'); if (!din || !dout) { fail(`${p.key}: pintu tidak lengkap`); continue; }
    L.ui.mode === 'play' || (L.ui.mode = 'play');
    const fx = dout.to[0], fz = dout.to[1];                   // titik 1,3 m di depan pintu luar (arrive tempat bisa lebih jauh: itu titik perjalanan cepat)
    if (hit(fx, fz)) fail(`${p.key}: titik di depan pintu berada di dalam collider`);
    L.P.pos.set(fx, 0, fz); L.P.vel.set(0, 0, 0); L.P.face = Math.atan2(din.x - fx, din.z - fz);
    const f = L.findDoor();
    if (!f || f.id !== din.id) { fail(`${p.key}: pintu masuk tidak ditemukan dari depan pintu (${f && f.id})`); continue; }
    L.useDoor(f); await sleep(1000); frames(2);
    if (L.P.inside !== p.key) { fail(`${p.key}: tidak masuk (inside=${L.P.inside})`); L.P.inside = null; continue; }
    L.P.pos.set(dout.x, 0, dout.z - 1.3); L.P.face = 0; const fo = L.findDoor();
    if (!fo || fo.id !== dout.id) { fail(`${p.key}: pintu keluar tidak ditemukan`); L.P.inside = null; continue; }
    L.useDoor(fo); await sleep(1000); frames(2);
    const dd = Math.hypot(L.P.pos.x - din.x, L.P.pos.z - din.z);
    if (L.P.inside !== null || dd > 4) fail(`${p.key}: keluar tidak di depan pintu luar (jarak ${dd.toFixed(1)} m)`);
    if (hit(L.P.pos.x, L.P.pos.z)) fail(`${p.key}: keluar di dalam collider`);
    doorResults[p.key] = +dd.toFixed(2);
  }
  W2.detail.doors = doorResults;
  // ---- C. rute taksi ----
  W2.step = 'C: rute taksi';
  let routes = 0;
  for (const s of L.TAXI_STOPS) for (const p of L.CITY_PLACES) { if (p.key === s.key) continue; const r = L.buildRoute({ x: s.start[1][0], z: s.start[1][1] }, L.taxiDest(p)); routes++; if (!r || !(r.len > 0) || !Number.isFinite(r.len)) fail(`rute ${s.key} → ${p.key} tidak ada`); }
  const cd = L.campusTaxiDests(); for (const s of L.TAXI_STOPS) for (const d of cd) { const r = L.buildRoute({ x: s.start[1][0], z: s.start[1][1] }, d); routes++; if (!r || !(r.len > 0)) fail(`rute ${s.key} → ${d.key} tidak ada`); }
  W2.detail.routes = routes; W2.detail.stops = L.TAXI_STOPS.map((s) => s.key);
  // ---- D. satu perjalanan taksi sungguhan: dari stasiun ke Bank ----
  W2.step = 'D: perjalanan taksi';
  L.P.inside = null; const st = L.TAXI_STOPS.find((s) => s.key === 'station');
  L.P.pos.set(st.sign[0] + 0.5, 0, st.sign[1]); L.ui.mode === 'play' || (L.ui.mode = 'play');
  L.callTaxi({ stopKey: 'station' }); let guard = 0;
  while ((L.ride.state === 'coming' || L.ride.state === 'waiting') && guard++ < 1500) frames(1);   // tiba → menunggu → pemain di dekat taksi naik otomatis
  if (L.ride.state !== 'choose') fail(`taksi tidak tiba di halte stasiun (state ${L.ride.state})`);
  else {
    const dest = L.ride.opts.findIndex((o) => o.key === 'bank'); L.chooseTaxiDest(dest >= 0 ? dest : 0);
    guard = 0; while (L.ride.state !== 'idle' && guard++ < 9000) { frames(1); if (L.dlg && L.dlg.active) { for (let i = 0; i < 6 && L.dlg.active; i++) L.advanceDialog(); if (L.dlg.active) L.closeDialog(false); } if (L.ride.state === 'talk' && !(L.dlg && L.dlg.active)) frames(2); }
    const bank = L.CITY_PLACES.find((q) => q.key === 'bank'); const dd = Math.hypot(L.P.pos.x - bank.x, L.P.pos.z - bank.z);
    W2.detail.taxi = { state: L.ride.state, frames: guard, distToBankDoor: +dd.toFixed(1) };
    if (L.ride.state !== 'idle') fail(`taksi tidak sampai (state ${L.ride.state})`); else if (dd > 25) fail(`turun terlalu jauh dari pintu Bank (${dd.toFixed(1)} m)`);
  }
  // ---- E. lalu lintas ----
  W2.step = 'E: lalu lintas';
  const s0 = { ...L.TRAFFIC.stats }, p0 = L.TRAFFIC.cars.map((c) => c.tr.moved); L.P.pos.set(L.START.x, 0, L.START.z); L.P.inside = null;
  frames(30 * 90);
  const moved = L.TRAFFIC.cars.map((c, i) => c.tr.moved - p0[i]), d = Object.fromEntries(Object.entries(L.TRAFFIC.stats).map(([k, v]) => [k, v - s0[k]]));
  W2.detail.traffic = { cars: L.TRAFFIC.cars.length, movedMin: Math.round(Math.min(...moved)), movedMax: Math.round(Math.max(...moved)), ...d };
  if (L.TRAFFIC.cars.length < 12) fail('mobil NPC kurang dari 12'); if (Math.min(...moved) < 40) fail(`ada mobil yang nyaris diam (${Math.round(Math.min(...moved))} m dalam 90 dtk)`);
  if (d.crashes > 6) fail(`terlalu banyak tabrakan (${d.crashes})`);
  window.removeEventListener('error', onErr); W2.detail.jsErrors = errs.slice(0, 5); if (errs.length) fail(`galat JS: ${errs[0]}`);
  W2.ok = W2.failures.length === 0; W2.done = true; W2.step = 'selesai';
})();
