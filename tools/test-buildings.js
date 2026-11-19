// Uji akar gedung (Tahap 3) di browser (bukan Node): buka http://localhost:5174, klik "mulai", lalu jalankan
//   fetch('/tools/test-buildings.js').then(r => r.text()).then(t => (0, eval)(t))
// Hasil: window.BUILDINGS_RESULT ({ ok, failures[], detail }). JANGAN di 5173 (itu simpanan pemain).
// Memindahkan tiap gedung 40 m ke timur dan 30 m ke utara lalu mengembalikannya, dan memutarnya, lalu memeriksa: mesh eksterior, collider,
// pintu luar, titik keluar pintu, ikon peta (CITY_PLACES), titik tiba, penduduk luar ruangan, titik label luar ruangan. Juga memeriksa
// pemain bisa masuk lewat pintu di lokasi baru dan keluar di titik baru, lokasi lama tidak lagi memblokir, dan semua kembali PERSIS
// seperti semula setelah gedung dikembalikan. Pose gedung tidak disimpan (hanya di memori halaman).
(async () => {
  const L = window.LINGO, sleep = (ms) => new Promise((r) => setTimeout(r, ms)), close = (a, b, t = 1e-6) => Math.abs(a - b) < t;
  const fails = [], detail = {}, V3 = L.camera.position.constructor;
  if (L.STROLL) { L.STROLL.on = false; L.STROLL.park(); }          // penduduk yang berjalan-jalan dikembalikan ke posisi terikat gedung supaya uji deterministik
  const LIM = L.WORLD2 ? 250 : 150;                                 // batas objek luar ruangan: ruang dalam jauh dimulai di x 150 (1.0) atau 260 (2.0, kota sampai x 210 dan terjemahan +40)
  const fail = (m) => fails.push(m);
  if (!L.BUILDINGS) { window.BUILDINGS_RESULT = { ok: false, failures: ['LINGO.BUILDINGS tidak ada'] }; return; }
  const ids = Object.keys(L.BUILDINGS).filter((id) => L.BUILDINGS[id].inner.children.length || L.BUILDINGS[id].cols.length);
  const dump = () => JSON.stringify([L.colliders.filter((c) => c.type === 'box' || c.bld).map((c) => c.type === 'box' ? [c.minX, c.maxX, c.minZ, c.maxZ] : [c.x, c.z, c.r]), L.DOORS.map((d) => [d.id, d.x, d.z, d.to]),
    L.NPCS.map((n) => [n.id, n.x, n.z, n.home, n.col.x, n.col.z]), L.PLACES.map((p) => p.arrive), L.RUKO.map((r) => [r.out, r.arrive]), L.CITY_PLACES.map((p) => [p.x, p.z]),
    L.interiorObjects.map((o) => [o.x, o.z]), L.interiorBoards.map((o) => [o.x, o.z])]);
  const meshes = (b) => { const out = []; b.root.updateMatrixWorld(true); b.inner.traverse((o) => { if (o.isMesh && !o.isInstancedMesh) out.push(new V3().setFromMatrixPosition(o.matrixWorld)); }); return out; };
  const val = (id) => { const d = L.DOORS.find((q) => q.id === id + '_in'), o = L.DOORS.find((q) => q.id === id + '_out'), c = L.CITY_PLACES.find((p) => p.key === id), pl = L.PLACES.find((p) => p.key === id), rk = L.RUKO.find((r) => r.key === id), b = L.BUILDINGS[id];
    return { door: d && [d.x, d.z], outTo: o && o.to.slice(), city: c && [c.x, c.z], arrive: pl && pl.arrive.slice(), rukoOut: rk && rk.out.slice(), rukoArr: rk && rk.arrive.slice(),
      npcs: (b.entry && b.entry.npcs || []).map((n) => { const q = L.NPCS.find((m) => m.id === n); return [q.x, q.z, q.pos.x, q.pos.z, q.anchor.x, q.anchor.z, q.ch.root.position.x, q.ch.root.position.z, q.col.x, q.col.z]; }),
      objs: L.interiorObjects.concat(L.interiorBoards).filter((o2) => o2.place === id && o2.x < LIM).map((o2) => [o2.x, o2.z]), cols: b.cols.map((c2) => c2.type === 'box' ? [c2.minX, c2.maxX, c2.minZ, c2.maxZ] : [c2.x, c2.z]) }; };
  const before = dump();
  const DX = 40, DZ = -30;
  for (const id of ids) {                                                       // 1. translasi
    const b = L.BUILDINGS[id], p0 = { ...b.pose }, m0 = meshes(b), a0 = val(id);
    L.moveBuilding(id, p0.x + DX, p0.z + DZ);
    const m1 = meshes(b), a1 = val(id), bad = [];
    m0.forEach((m, i) => { if (!close(m1[i].x - m.x, DX) || !close(m1[i].z - m.z, DZ) || !close(m1[i].y, m.y)) bad.push('mesh'); });
    for (const k of ['door', 'city', 'arrive', 'rukoOut', 'rukoArr', 'outTo']) if (a0[k] && (!close(a1[k][0] - a0[k][0], DX) || !close(a1[k][1] - a0[k][1], DZ))) bad.push(k);
    ['npcs', 'objs', 'cols'].forEach((k) => a0[k].forEach((row, i) => row.forEach((v, j) => { const isX = (k === 'cols' && row.length === 4) ? j < 2 : j % 2 === 0; if (!close(a1[k][i][j] - v, isX ? DX : DZ)) bad.push(k + i); })));
    if (a0.outTo && a1.outTo[2] !== a0.outTo[2]) bad.push('outToYaw');
    L.moveBuilding(id, p0.x, p0.z);
    if (bad.length) fail(`${id}: translasi gagal (${[...new Set(bad)].join(', ')})`);
    detail[id] = { meshes: m0.length, cols: a0.cols.length, npcs: a0.npcs.length, labels: a0.objs.length };
  }
  if (dump() !== before) fail('setelah translasi lalu kembali, data tidak PERSIS sama dengan semula');
  for (const id of ids.filter((q) => L.DOORS.some((d) => d.id === q + '_in')).slice(0, 8)) {   // 2. rotasi
    const b = L.BUILDINGS[id], p0 = { ...b.pose }, d0 = L.DOORS.find((d) => d.id === id + '_in'), door0 = [d0.x, d0.z], to0 = L.DOORS.find((d) => d.id === id + '_out').to.slice();
    for (const rot of [Math.PI / 2, Math.PI, -Math.PI / 2]) {
      L.moveBuilding(id, p0.x + 10, p0.z + 5, p0.rot + rot);
      const d = L.DOORS.find((q) => q.id === id + '_in'), to = L.DOORS.find((q) => q.id === id + '_out').to;
      const rx = door0[0] - p0.x, rz = door0[1] - p0.z, c = Math.cos(rot), s = Math.sin(rot);   // relatif terhadap pose saat ini (sama dengan pose dasar di dunia 1.0)
      if (!close(d.x, p0.x + 10 + rx * c + rz * s, 0.01) || !close(d.z, p0.z + 5 - rx * s + rz * c, 0.01)) fail(`${id}: pintu salah setelah rotasi ${rot.toFixed(2)}`);
      let near = 1e9; for (const v of meshes(b)) if (v.y > 0.5 && v.y < 2.5) near = Math.min(near, Math.hypot(v.x - d.x, v.z - d.z));
      if (near > 0.5) fail(`${id}: tidak ada mesh pintu di titik pintu baru (rotasi ${rot.toFixed(2)})`);
      if (!close(Math.hypot(to[0] - d.x, to[1] - d.z), Math.hypot(to0[0] - door0[0], to0[1] - door0[1]), 0.01)) fail(`${id}: jarak titik keluar berubah setelah rotasi`);
    }
    L.moveBuilding(id, p0.x, p0.z, p0.rot);
  }
  if (dump() !== before) fail('setelah rotasi lalu kembali, data tidak PERSIS sama dengan semula');
  {                                                                             // 3. fungsional: Apartemen (A0, terbuka) dipindah; semua posisi relatif terhadap pose awalnya (berlaku di dunia 1.0 dan 2.0)
    const b = L.BUILDINGS.apartment, p0 = { ...b.pose };
    const din0 = L.DOORS.find((d) => d.id === 'apartment_in'), dout0 = L.DOORS.find((d) => d.id === 'apartment_out'), to0 = dout0.to.slice(), door0 = [din0.x, din0.z];
    const main = b.cols.filter((c) => c.type === 'box').reduce((m, c) => (!m || (c.maxX - c.minX) * (c.maxZ - c.minZ) > (m.maxX - m.minX) * (m.maxZ - m.minZ) ? c : m), null), oldC = [(main.minX + main.maxX) / 2, (main.minZ + main.maxZ) / 2];
    L.moveBuilding('apartment', p0.x + DX, p0.z + DZ);
    const din = L.DOORS.find((d) => d.id === 'apartment_in'), dout = L.DOORS.find((d) => d.id === 'apartment_out');
    L.ui.mode === 'play' || (L.ui.mode = 'play'); L.P.inside = null;
    L.P.pos.set(to0[0], 0, to0[1]); L.P.face = Math.atan2(door0[0] - to0[0], door0[1] - to0[1]); if (L.findDoor()) fail('pintu lama masih ditemukan di lokasi lama');
    L.P.pos.set(dout.to[0], 0, dout.to[1]); L.P.face = Math.atan2(din.x - dout.to[0], din.z - dout.to[1]); const f = L.findDoor();
    if (!f || f.id !== 'apartment_in') fail('pintu baru tidak ditemukan'); else { L.useDoor(f); await sleep(1800); if (L.P.inside !== (L.WORLD2 ? 'apartment_lobby' : 'apartment')) fail('tidak masuk apartemen lewat pintu baru'); }
    L.P.pos.set(dout.x, 0, dout.z - 1.3); L.P.face = 0; const fo = L.findDoor(); if (fo) { L.useDoor(fo); await sleep(1800); }
    if (L.P.inside !== null || !close(L.P.pos.x, to0[0] + DX, 0.05) || !close(L.P.pos.z, to0[1] + DZ, 0.05)) fail(`keluar apartemen tidak di titik baru: ${L.P.pos.x.toFixed(2)}, ${L.P.pos.z.toFixed(2)}`);
    const hit = (x, z) => L.colliders.some((c) => !c.off && !c.wall && c.type === 'box' && x >= c.minX && x <= c.maxX && z >= c.minZ && z <= c.maxZ);
    if (hit(oldC[0], oldC[1])) fail('lokasi lama apartemen masih memblokir'); if (!hit(oldC[0] + DX, oldC[1] + DZ)) fail('lokasi baru apartemen tidak memblokir');
    L.moveBuilding('apartment', p0.x, p0.z); L.P.inside = null; L.P.pos.set(to0[0], 0, to0[1]);
    if (!hit(oldC[0], oldC[1])) fail('lokasi lama apartemen tidak memblokir lagi setelah dikembalikan');
  }
  if (dump() !== before) fail('setelah uji fungsional, data tidak PERSIS sama dengan semula');
  window.BUILDINGS_RESULT = { ok: fails.length === 0, failures: fails, buildingsTested: ids.length, detail };
  console.log('[uji gedung] selesai', fails.length ? 'GAGAL ' + fails.length : 'LOLOS');
})();
