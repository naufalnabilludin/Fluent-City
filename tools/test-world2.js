// Uji dunia 2.0 (Tahap 5) di browser (bukan Node): buka http://localhost:5174/ (dunia 2.0 bawaan; ?world=1 = dunia 1.0), klik "mulai", lalu jalankan
//   fetch('/tools/test-world2.js').then(r => r.text()).then(t => (0, eval)(t))
// Hasil bertahap di window.W2 ({ done, ok, failures[], detail }); tunggu W2.done. JANGAN di 5173 (simpanan pemain). Butuh ± 2 menit.
// Memeriksa: pose tiap gedung = target; tidak ada tabrakan gedung dengan jalan atau gedung lain; setiap pintu bisa dimasuki dan
// dikeluarkan di titik yang benar; rute taksi ada ke semua tempat dari semua halte; satu perjalanan taksi sungguhan sampai;
// lalu lintas berjalan tanpa galat dan tanpa mobil yang macet; (Tahap 6) collider rel tanpa celah di luar terowongan, pemain sungguhan tidak bisa menembus rel
// tetapi bisa lewat tiap terowongan, mengikuti spine dari gerbang kampus sampai Harbor Market tanpa tersangkut dan tanpa menyusuri jalan kendaraan,
// lalu pengisi blok, pejalan kaki, kantong parkir, dan tinggi Skyline Tower. Butuh ± 6 menit.
(async () => {
  const L = window.LINGO, sleep = (ms) => new Promise((r) => setTimeout(r, ms)), close = (a, b, t = 0.05) => Math.abs(a - b) < t;
  const W2 = window.W2 = { done: false, ok: false, failures: [], detail: {}, step: 'mulai' };
  const fail = (m) => W2.failures.push(m);
  const errs = []; const onErr = (e) => errs.push(String(e.message || e)); window.addEventListener('error', onErr);
  if (!L.WORLD2) { fail('bukan dunia 2.0 (hapus ?world=1)'); W2.done = true; return; }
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
  for (const [k, o] of Object.entries(L.INTERIOR)) if (Math.abs(o.x) < 215 && Math.abs(o.z) < 215) fail(`ruang dalam ${k} (x ${o.x}, z ${o.z}) berada di dalam wilayah kota`);   // ruang dalam harus jauh di luar peta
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
    if (L.P.inside !== (p.key === 'apartment' ? 'apartment_lobby' : p.key)) { fail(`${p.key}: tidak masuk (inside=${L.P.inside})`); L.P.inside = null; continue; }
    { const ar = din.to, dd0 = Math.hypot(L.P.pos.x - ar[0], L.P.pos.z - ar[1]); if (dd0 > 2.5) { fail(`${p.key}: di dalam ruangan, pemain terdorong keluar titik masuk (${L.P.pos.x.toFixed(1)}, ${L.P.pos.z.toFixed(1)} vs ${ar[0].toFixed(1)}, ${ar[1].toFixed(1)}): dinding dunia menelan ruangan?`); L.P.inside = null; continue; } }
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
  // ---- D2. halte taksi dipanggil dengan tombol E sungguhan dari tiap tiang; mobil pribadi bisa dinaiki, dikendarai, dan ditinggalkan ----
  W2.step = 'D2: halte dan mobil pribadi';
  const keyE = () => window.dispatchEvent(new KeyboardEvent('keydown', { code: 'KeyE', key: 'e' }));
  const standRes = {};
  for (const st of L.TAXI_STOPS.filter((q) => q.stand)) {
    if (L.ride.state !== 'idle') { L.ride.state = 'idle'; L.taxi.hidden = true; }
    L.ui.mode = 'play'; L.P.inside = null; L.P.pos.set(st.sign[0] + 1.2, 0, st.sign[1] + 0.2); L.P.vel.set(0, 0, 0); L.P.face = Math.atan2(-1.2, -0.2);
    frames(6); keyE(); await sleep(150); frames(2);
    standRes[st.key] = L.ride.state; if (L.ride.state !== 'coming') fail(`halte ${st.key}: E dari tiang tidak memanggil taksi (state ${L.ride.state})`);
    const bd = L.interiorBoards.find((q) => q.kind === 'taxi' && q.stopKey === st.key); if (!bd || Math.hypot(bd.x - st.sign[0], bd.z - st.sign[1]) > 0.1) fail(`halte ${st.key}: papan E tidak di tiang`);
  }
  L.ride.state = 'idle'; L.taxi.hidden = true; L.ui.mode = 'play';
  W2.detail.stands = standRes;
  if (L.TAXI_STOPS.filter((q) => q.stand).length < 7) fail('halte taksi kurang dari 7 (stasiun, terminal, Skyline, Bank, Apartemen, gerbang kampus, Harbor Market)');
  const carRes = [];
  if (L.parked.length < 2) fail(`mobil pribadi hanya ${L.parked.length}`);
  for (const c of L.parked) {
    const x0 = c.pos.x, z0 = c.pos.z; L.ui.mode = 'play'; L.P.inside = null; L.P.pos.set(x0 + 0.1, 0, z0 + 2.2); L.P.vel.set(0, 0, 0); L.P.face = Math.PI; frames(6);
    keyE(); await sleep(150); frames(2);
    if (L.ui.mode !== 'drive') { fail(`mobil di (${x0.toFixed(0)}, ${z0.toFixed(0)}): E tidak menaikkan pemain (mode ${L.ui.mode})`); continue; }
    L.keys.add('KeyW'); for (let i = 0; i < 60; i++) { t += 1 / 30; L.step(1 / 30, t, false); } L.keys.delete('KeyW');
    const moved = Math.hypot(c.pos.x - x0, c.pos.z - z0); carRes.push(+moved.toFixed(1));
    if (moved < 3) fail(`mobil di (${x0.toFixed(0)}, ${z0.toFixed(0)}): hanya bergerak ${moved.toFixed(1)} m dalam 2 dtk (terhalang)`);
    for (let i = 0; i < 60; i++) { t += 1 / 30; L.step(1 / 30, t, false); }
    keyE(); await sleep(150); frames(2);
    if (L.ui.mode !== 'play') fail('turun dari mobil gagal (mode ' + L.ui.mode + ')');
    c.pos.x = x0; c.pos.z = z0; c.v = 0;                       // kembalikan ke tempat parkir
  }
  W2.detail.cars = carRes;
  L.ui.mode = 'play'; L.P.pos.set(L.START.x, 0, L.START.z);
  // ---- D3. kereta: E di lift tiap stasiun, perjalanan antar semua pasangan stasiun, tiba di lift tujuan dan bisa berjalan ----
  W2.step = 'D3: kereta';
  { const sts = lay.road_network_2_0.rail_line.stations, trips = {}, hitC = (x, z) => L.colliders.some((c) => !c.off && c.type === 'box' && x > c.minX - 0.3 && x < c.maxX + 0.3 && z > c.minZ - 0.3 && z < c.maxZ + 0.3);
    if (sts.length !== 4) fail('stasiun kereta bukan 4');
    for (let a = 0; a < sts.length; a++) for (let b = 0; b < sts.length; b++) {
      if (a === b) continue; const A = sts[a], B = sts[b];
      L.ui.mode = 'play'; L.P.inside = null; L.P.pos.set(A.board.x + 0.3, 0, A.board.z + 0.8); L.P.vel.set(0, 0, 0); L.P.face = Math.PI; frames(10);
      keyE(); await sleep(1500); frames(5);
      if (L.RAIL.state !== 'platform' && L.RAIL.state !== 'choose') { fail(`kereta ${A.id}: E di lift tidak membawa ke peron (state ${L.RAIL.state})`); L.RAIL.state = 'idle'; continue; }
      let n = 0; while (L.RAIL.state === 'platform' && n++ < 30 * 90) frames(1);
      if (L.RAIL.state !== 'choose') { fail(`kereta ${A.id}: kereta tidak tiba (state ${L.RAIL.state})`); L.closeBoard && 0; L.RAIL.state = 'idle'; L.ui.mode = 'play'; continue; }
      const k = L.RAIL.opts.findIndex((o) => o.q.id === B.id); if (k < 0) { fail(`kereta ${A.id}: tujuan ${B.id} tidak ada di daftar`); L.RAIL.state = 'idle'; L.ui.mode = 'play'; continue; }
      window.dispatchEvent(new KeyboardEvent('keydown', { code: 'Digit' + (k + 1), key: String(k + 1) }));
      if (L.RAIL.state !== 'moving') { fail(`kereta ${A.id}→${B.id}: pilihan tujuan tidak memberangkatkan (state ${L.RAIL.state})`); L.RAIL.state = 'idle'; L.ui.mode = 'play'; continue; }
      n = 0; while (L.RAIL.state === 'moving' && n++ < 30 * 120) frames(1);
      frames(5); await sleep(2500); frames(5);
      const ok = L.RAIL.state === 'idle' && L.ui.mode === 'play' && Math.abs(L.P.pos.x - B.lift.x) < 0.5 && Math.abs(L.P.pos.z - B.lift.z) < 0.5 && !hitC(L.P.pos.x, L.P.pos.z);
      trips[A.id + '>' + B.id] = +(n / 30).toFixed(0); if (!ok) fail(`kereta ${A.id}→${B.id}: tidak tiba di lift tujuan (state ${L.RAIL.state}, mode ${L.ui.mode}, pos ${L.P.pos.x.toFixed(1)}, ${L.P.pos.z.toFixed(1)})`);
    }
    W2.detail.trips = trips; L.ui.mode = 'play'; L.P.pos.set(L.START.x, 0, L.START.z); }
  // ---- D4. bus: lima rute, tiap bus bergerak, E di halte -> menunggu -> naik -> tiba di halte berikut ----
  W2.step = 'D4: bus';
  { const B = L.BUS; if (B.routes.length < 4 || B.buses.length < 8) fail(`bus kurang: ${B.routes.length} rute, ${B.buses.length} bus`);
    const bres = {}, prev = B.buses.map((b) => b.s), dist = B.buses.map(() => 0);
    L.ui.mode = 'play'; L.P.pos.set(L.START.x, 0, L.START.z);
    for (let i = 0; i < 30 * 150; i++) { t += 1 / 30; L.step(1 / 30, t, false); B.buses.forEach((b, k) => { let d = b.s - prev[k]; if (d < -b.route.len / 2) d += b.route.len; dist[k] += Math.max(0, d); prev[k] = b.s; }); }
    W2.detail.busMoved = dist.map((d) => Math.round(d)); if (Math.min(...dist) < 300) fail(`ada bus yang nyaris diam (${Math.round(Math.min(...dist))} m dalam 150 dtk)`);
    for (const r of B.routes) {
      const st = r.stops[0]; L.ui.mode = 'play'; L.P.inside = null; L.P.pos.set(st.board.x - st.nx * 0.6, 0, st.board.z - st.nz * 0.6); L.P.vel.set(0, 0, 0); frames(8);
      keyE(); await sleep(150); frames(2);
      if (B.state !== 'waiting' && B.state !== 'choose') { fail(`bus ${r.id}: E di halte tidak memulai (state ${B.state})`); B.state = 'idle'; continue; }
      let n = 0; while (B.state === 'waiting' && n++ < 30 * 180) frames(1);
      if (B.state !== 'choose') { fail(`bus ${r.id}: bus tidak tiba di halte (state ${B.state})`); B.state = 'idle'; L.ui.mode = 'play'; continue; }
      const dest = B.opts[0].st; window.dispatchEvent(new KeyboardEvent('keydown', { code: 'Digit1', key: '1' }));
      if (B.state !== 'riding') { fail(`bus ${r.id}: memilih tujuan tidak berangkat (state ${B.state})`); B.state = 'idle'; L.ui.mode = 'play'; continue; }
      n = 0; while (B.state === 'riding' && n++ < 30 * 240) frames(1);
      const dd = Math.hypot(L.P.pos.x - dest.board.x, L.P.pos.z - dest.board.z), ok = B.state === 'idle' && L.ui.mode === 'play' && dd < 0.5;
      bres[r.id] = [dest.name, Math.round(n / 30)]; if (!ok) fail(`bus ${r.id}: tidak turun di halte ${dest.name} (state ${B.state}, mode ${L.ui.mode}, jarak ${dd.toFixed(1)} m)`);
    }
    W2.detail.busRides = bres; L.ui.mode = 'play'; L.P.pos.set(L.START.x, 0, L.START.z); }
  // ---- E. lalu lintas ----
  W2.step = 'E: lalu lintas';
  const s0 = { ...L.TRAFFIC.stats }, p0 = L.TRAFFIC.cars.map((c) => c.tr.moved); L.P.pos.set(L.START.x, 0, L.START.z); L.P.inside = null;
  frames(30 * 90);
  const moved = L.TRAFFIC.cars.map((c, i) => c.tr.moved - p0[i]), d = Object.fromEntries(Object.entries(L.TRAFFIC.stats).map(([k, v]) => [k, v - s0[k]]));
  W2.detail.traffic = { cars: L.TRAFFIC.cars.length, movedMin: Math.round(Math.min(...moved)), movedMax: Math.round(Math.max(...moved)), ...d };
  if (L.TRAFFIC.cars.length < 12) fail('mobil NPC kurang dari 12'); if (Math.min(...moved) < 40) fail(`ada mobil yang nyaris diam (${Math.round(Math.min(...moved))} m dalam 90 dtk)`);
  if (d.crashes > 6) fail(`terlalu banyak tabrakan (${d.crashes})`);
  // ---- F. rel, terowongan, spine (Tahap 6) ----
  W2.step = 'F: rel dan terowongan';
  const NET = lay.road_network_2_0, RAIL = NET.rail_line, U6 = lay.masterplan_meters_per_unit, rzc = RAIL.z, rz0 = rzc - RAIL.half_width_units * U6, rz1 = rzc + RAIL.half_width_units * U6;
  const gaps = RAIL.tunnels.map((q) => [q.x - q.width_m / 2, q.x + q.width_m / 2]);
  const inGap = (x, m = 0) => gaps.some(([a, b]) => x > a - m && x < b + m);
  const blockedAt = (x, z) => L.colliders.some((c) => !c.off && c.type === 'box' && x > c.minX && x < c.maxX && z > c.minZ && z < c.maxZ);
  let railHoles = 0, gapBlocked = 0;
  for (let x = -208; x <= 208; x += 0.5) { if (!inGap(x, 0.3) && !blockedAt(x, rzc)) railHoles++; if (inGap(x, -0.8) && blockedAt(x, rzc)) gapBlocked++; }
  if (railHoles) fail(`rel: ${railHoles} titik di sepanjang rel tanpa collider di luar terowongan`);
  if (gapBlocked) fail(`rel: ${gapBlocked} titik di dalam mulut terowongan terhalang collider`);
  W2.detail.rail = { tunnels: RAIL.tunnels.map((q) => q.id), railHoles, gapBlocked };
  const keys = L.keys, SP = NET.pedestrian_spine, SW = SP.width_m;
  const walk = (x0, z0, x1, z1, maxF, run = true, dt = 1 / 20) => {                    // pemain sungguhan: kunci W menuju titik, collider memutuskan
    if (L.ui.mode !== 'play') { if (L.closeAnnouncement) L.closeAnnouncement(); L.ui.mode = 'play'; }
    L.P.inside = null; L.P.pos.set(x0, 0, z0); L.P.vel.set(0, 0, 0); let f = 0, reached = false;
    keys.add('KeyW'); if (run) keys.add('ShiftLeft');
    while (f++ < maxF) { const dx = x1 - L.P.pos.x, dz = z1 - L.P.pos.z; if (Math.hypot(dx, dz) < 0.8) { reached = true; break; } L.cam.yaw = Math.atan2(dx, dz); t += dt; L.step(dt, t, false); }
    keys.clear(); return { reached, frames: f };
  };
  L.ui.mode = 'play'; L.P.inside = null;
  { walk(-100, rz0 - 8, -100, rz0 - 4, 40, false); if (Math.abs(L.P.pos.z - (rz0 - 8)) < 1) fail('gerak pemain tidak berfungsi di uji (permainan belum dimulai? klik mulai dulu)'); }
  const tryBlock = (x, zFrom, zTo, label) => { const w = walk(x, zFrom, x, zTo, 140); const crossed = zFrom < zTo ? L.P.pos.z > rz1 - 0.1 : L.P.pos.z < rz0 + 0.1; if (w.reached || crossed) fail(`rel: pemain menembus rel di ${label} (x ${x})`); };
  const freeXs = [-190, -150, -100, -30, 15, 80, 120, 170, 4.5, -4.5].filter((x) => ![rz0 - 6, rz0 - 3, rz1 + 3, rz1 + 6].some((z) => blockedAt(x, z)));
  W2.detail.railTestXs = freeXs; if (freeXs.length < 6) fail('terlalu sedikit titik uji rel yang bebas');
  for (const x of freeXs) { tryBlock(x, rz0 - 1.5, rz1 + 3, 'utara→selatan'); tryBlock(x, rz1 + 1.5, rz0 - 3, 'selatan→utara'); }
  const passes = {};
  for (const q of RAIL.tunnels) { const a = walk(q.x, rz0 - 6, q.x, rz1 + 6, 200), b = walk(q.x, rz1 + 6, q.x, rz0 - 6, 200); passes[q.id] = [a.reached, b.reached]; if (!a.reached || !b.reached) fail(`terowongan ${q.id}: pemain tidak bisa lewat (${a.reached}/${b.reached})`); }
  W2.detail.rail.tunnelWalk = passes;
  W2.step = 'F: mengikuti spine';
  const crossZone = (x, z) => SP.crossings.some((c) => (c.dir === 'x' ? Math.abs(z - c.z) < SW / 2 + 1 && Math.abs(x - c.x) < c.length_m / 2 + 1.6 : Math.abs(x - c.x) < SW / 2 + 1 && Math.abs(z - c.z) < c.length_m / 2 + 1.6));
  const vroads = L.ROADS.filter((r) => r.name && !/^Parkir|^Kampus ·|^P · /.test(r.name));
  const onVRoad = (x, z) => vroads.some((r) => x > r.x0 && x < r.x1 && z > r.z0 && z < r.z1);
  let stuckAt = null, offRoad = 0, frames6 = 0, passedNodes = [];
  const wasOff = L.walkers.map((w) => w.col.off); for (const w of L.walkers) w.col.off = true;       // pejalan kaki NPC boleh dilewati (pemain sungguhan menyingkir); yang diuji jalurnya
  L.P.inside = null; L.P.pos.set(SP.points[0][0], 0, SP.points[0][1]);
  for (let i = 1; i < SP.points.length && !stuckAt; i++) {
    const a = SP.points[i - 1], b = SP.points[i], dist = Math.hypot(b[0] - a[0], b[1] - a[1]); let f = 0, ok = false;
    keys.add('KeyW'); keys.add('ShiftLeft');
    while (f++ < dist / 0.15 + 120) {                       // lari 4,5 m/dtk = 0,225 m per frame (1/20 dtk); batas waktu 1,5x
      const dx = b[0] - L.P.pos.x, dz = b[1] - L.P.pos.z; if (Math.hypot(dx, dz) < 0.9) { ok = true; break; }
      L.cam.yaw = Math.atan2(dx, dz); t += 1 / 20; L.step(1 / 20, t, false); frames6++;
      if (onVRoad(L.P.pos.x, L.P.pos.z) && !crossZone(L.P.pos.x, L.P.pos.z)) offRoad++;
      if (f % 400 === 0) await sleep(0);
    }
    keys.clear();
    if (!ok) stuckAt = { segment: i, at: [+L.P.pos.x.toFixed(1), +L.P.pos.z.toFixed(1)], target: b };
    SP.nodes.forEach((n) => { if (n.index === i && ok) passedNodes.push(n.id); });
  }
  keys.clear(); L.walkers.forEach((w, i) => { w.col.off = wasOff[i]; });
  W2.detail.spine = { points: SP.points.length, lengthM: SP.length_m, frames: frames6, simSeconds: +(frames6 / 20).toFixed(0), nodesReached: passedNodes, framesOnRoadOutsideZebra: offRoad, stuckAt };
  if (stuckAt) fail(`spine: pemain tersangkut di ruas ${stuckAt.segment} di ${stuckAt.at} menuju ${stuckAt.target}`);
  if (offRoad) fail(`spine: ${offRoad} frame pemain berada di jalan kendaraan di luar zebra`);
  if (!stuckAt && passedNodes.length < 5) fail(`spine: hanya ${passedNodes.length} node tercapai`);
  // ---- G. isi blok: pengisi, pejalan kaki, kantong parkir, Skyline Tower ----
  W2.step = 'G: isi blok';
  const inWorld = (c) => c.minX > -212 && c.maxX < 212 && c.minZ > -212 && c.maxZ < 212;           // tanpa ruang dalam jauh dan dinding tepi dunia
  const allBoxes = L.colliders.filter((c) => c.type === 'box' && !c.off && !c.wall && inWorld(c) && (c.maxX - c.minX) * (c.maxZ - c.minZ) > 6);
  const roadsG = L.ROADS.filter((r) => r.name && !/^simpul|^Kampus ·|^P · /.test(r.name));
  let ovRoad = 0, ovBox = 0; const ov2 = (a, b) => Math.min(a.maxX, b.maxX) - Math.max(a.minX, b.minX) > 0.2 && Math.min(a.maxZ, b.maxZ) - Math.max(a.minZ, b.minZ) > 0.2;
  for (const c of allBoxes) for (const r of roadsG) if (Math.min(c.maxX, r.x1) - Math.max(c.minX, r.x0) > 0.2 && Math.min(c.maxZ, r.z1) - Math.max(c.minZ, r.z0) > 0.2) { ovRoad++; if (ovRoad < 4) fail(`collider (${c.minX.toFixed(0)},${c.minZ.toFixed(0)}) menimpa jalan ${r.name}`); }
  for (let i = 0; i < allBoxes.length; i++) for (let j = i + 1; j < allBoxes.length; j++) if (ov2(allBoxes[i], allBoxes[j])) { ovBox++; if (ovBox < 4) fail(`collider (${allBoxes[i].minX.toFixed(0)},${allBoxes[i].minZ.toFixed(0)}) dan (${allBoxes[j].minX.toFixed(0)},${allBoxes[j].minZ.toFixed(0)}) saling menimpa`); }
  const nFill = (L.filler.bodies || []).length;
  W2.detail.isi = { colliderBoxes: allBoxes.length, overlapRoad: ovRoad, overlapEachOther: ovBox, fillers: nFill, walkers: L.walkers.length, bays: L.TRAFFIC.bays.length, parkedInBays: L.TRAFFIC.stats.parked };
  if (nFill < 40) fail(`pengisi blok hanya ${nFill} (blok terlihat lengang)`);
  if (L.walkers.length < 12) fail(`pejalan kaki hanya ${L.walkers.length}`);
  for (const w of L.walkers) if (blockedAt(w.ch.root.position.x, w.ch.root.position.z)) { fail('pejalan kaki berada di dalam collider'); break; }
  if (L.TRAFFIC.bays.length < 5) fail(`kantong parkir ruko hanya ${L.TRAFFIC.bays.length}`);
  if ((L.TRAFFIC.log || []).some((m) => /kantong parkir/.test(m))) fail('kantong parkir gagal: ' + L.TRAFFIC.log.filter((m) => /kantong parkir/.test(m)).join('; '));
  { const root = L.BUILDINGS.office.root; root.updateMatrixWorld(true); let top = 0; root.traverse((o) => { if (o.isMesh && o.geometry) { o.geometry.computeBoundingBox(); const bb = o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld); top = Math.max(top, bb.max.y); } }); W2.detail.skylineTopM = +top.toFixed(1); if (top < 29) fail(`Skyline Tower hanya ${top.toFixed(1)} m (T11: 30 m)`); }
  window.removeEventListener('error', onErr); W2.detail.jsErrors = errs.slice(0, 5); if (errs.length) fail(`galat JS: ${errs[0]}`);
  W2.ok = W2.failures.length === 0; W2.done = true; W2.step = 'selesai';
})();
