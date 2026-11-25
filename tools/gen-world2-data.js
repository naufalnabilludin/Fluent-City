// Tahap 6: menghitung data turunan dunia 2.0 dan menuliskannya ke data/config/city_layout.json (road_network_2_0):
//   rail_line.tunnels, pedestrian_spine (A*), bike_lanes, bays (kantong parkir ruko).
// Jalankan: node tools/gen-world2-data.js   (lalu node tools/sync-dialog.js dan node tools/check-city.js)
// Idempoten: hasil sama bila masukan sama. Aturan ada di docs/PLAN.md 7.4c.
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const file = path.join(root, 'data/config/city_layout.json');
const L = JSON.parse(fs.readFileSync(file, 'utf8'));
const CAMPUS = JSON.parse(fs.readFileSync(path.join(root, 'data/config/campus_layout.json'), 'utf8'));
const NET = L.road_network_2_0, CLS = NET.classes || L.road_network.classes, U = L.masterplan_meters_per_unit;   // 7.4ae: kelas jalan dunia 2.0 sendiri
const r2 = (v) => Math.round(v * 100) / 100;
const wOf = (e) => e.width_m || CLS[e.class].width_m;

// ---------- 1. rel: terowongan (underpass jalan + lintasan pejalan kaki) ----------
const rail = NET.rail_line;
rail.embankment_height_m = 5.6;          // tinggi permukaan rel di atas tanah = tinggi bebas 4,5 m + dek 1,1 m (D13, K25)
rail.deck_m = 1.1;
rail.tunnels = [];
for (const c of rail.crossings) {
  if (c.type === 'underpass') {
    const n = NET.nodes[c.node], e = NET.edges.find((q) => q.a === c.node || q.b === c.node);
    rail.tunnels.push({ id: c.id, kind: 'road', node: c.node, x: n.x, width_m: wOf(e) + 2, clearance_m: c.clearance_m, ramp_m: c.ramp_m });
  } else rail.tunnels.push({ id: c.id, kind: 'pedestrian', x: c.x, width_m: 4, clearance_m: 3.2 });
}
const railZ0 = rail.z - rail.half_width_units * U, railZ1 = rail.z + rail.half_width_units * U;

// ---------- 2. rintangan untuk spine ----------
const byId = Object.fromEntries(L.buildings.map((b) => [b.id, b]));
const obst = [];                                                    // kotak terlarang [x0,x1,z0,z1]
const CLEAR = 2.2, CLEAR_TIGHT = 0.6;                              // gedung bersetback 1,3 m (stasiun, terminal, pasar): margin kecil
const clearOf = (b) => (b.target.setback_m < 2 ? CLEAR_TIGHT : CLEAR);
for (const b of L.buildings) if (b.target && b.target.extent) { const e = b.target.extent, c = clearOf(b); obst.push([e.x0 - c, e.x1 + c, e.z0 - c, e.z1 + c, b.id]); }
const ca = L.campus.target.area; obst.push([ca.x0 - 0.5, ca.x1 + 0.5, ca.z0 - 0.5, ca.z1 + 0.5, 'campus']);
// Grand Square: spine dari kampus menyusuri tepi barat taman (x -49,5) di luar lintasan jogging (6 m dari tepi); bagian dalam sisi barat taman tertutup
{ const pk = NET.blocks.find((b) => b.id === 'blk_central_park').world; obst.push([pk.x0 + 3.2, -9, pk.z0 + 3.2, pk.z1 - 3.2, 'taman_barat'], [pk.x0 + 3.2, pk.x0 + 10, -133, pk.z0 + 3.2, 'spine_lurus']); }   // spine_lurus: tetap di x -49,5 sampai belakang City Hall
// tanggul rel: seluruh lebar kecuali celah terowongan pejalan kaki (jalan kendaraan tidak untuk spine)
const ped = rail.tunnels.find((t) => t.kind === 'pedestrian');
obst.push([-211, ped.x - ped.width_m / 2 + 0.8, railZ0 - 0.5, railZ1 + 0.5, 'rel']);
obst.push([ped.x + ped.width_m / 2 - 0.8, 211, railZ0 - 0.5, railZ1 + 0.5, 'rel']);
obst.push([-211, 211, NET.shoreline.z - 0.8, 211, 'laut']);
// lahan blok yang ditutup: gedung pengisi mengisi blok "developed", tetapi spine tetap boleh lewat (pengisi menghindari spine)
const roadRects = [];                                               // jalan kendaraan [x0,x1,z0,z1, edge]
for (const e of NET.edges) {
  const A = NET.nodes[e.a], B = NET.nodes[e.b], hw = wOf(e) / 2, horiz = Math.abs(A.z - B.z) < 1e-6;
  roadRects.push(horiz ? [Math.min(A.x, B.x), Math.max(A.x, B.x), A.z - hw, A.z + hw, e] : [A.x - hw, A.x + hw, Math.min(A.z, B.z), Math.max(A.z, B.z), e]);
}
const junc = {};                                                    // persegi simpul
for (const e of NET.edges) for (const k of [e.a, e.b]) junc[k] = Math.max(junc[k] || 0, wOf(e));
const nodeRects = Object.entries(junc).map(([k, w]) => [NET.nodes[k].x - w / 2, NET.nodes[k].x + w / 2, NET.nodes[k].z - w / 2, NET.nodes[k].z + w / 2, k]);
const inR = (x, z, r) => x > r[0] && x < r[1] && z > r[2] && z < r[3];
const plazas = []; for (const b of NET.blocks) for (const p of b.plazas || []) plazas.push([p.world.x0, p.world.x1, p.world.z0, p.world.z1, p.id || p.kind]);

// ---------- 3. A* di grid 1 m, jalan orthogonal dengan penalti belok ----------
const X0 = -210, N = 420;
const cellX = (i) => X0 + i + 0.5;
const idx = (i, j) => j * N + i;
const blocked = new Uint8Array(N * N), cost = new Float32Array(N * N).fill(1);
for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
  const x = cellX(i), z = cellX(j);
  if (obst.some((o) => inR(x, z, o))) blocked[idx(i, j)] = 1;
  else if (nodeRects.some((r) => inR(x, z, r))) cost[idx(i, j)] = 600;
  else if (roadRects.some((r) => inR(x, z, r))) cost[idx(i, j)] = 45;
  else if (roadRects.some((r) => inR(x, z, [r[0] - 3, r[1] + 3, r[2] - 3, r[3] + 3]))) cost[idx(i, j)] = 3;   // jangan menyusuri tepi jalan
  else if (plazas.some((r) => inR(x, z, r))) cost[idx(i, j)] = 0.8;
}
const DIRS = [[1, 0], [0, 1], [-1, 0], [0, -1]];
function astar(sx, sz, gx, gz) {
  const si = Math.floor(sx - X0), sj = Math.floor(sz - X0), gi = Math.floor(gx - X0), gj = Math.floor(gz - X0);
  if (blocked[idx(si, sj)] || blocked[idx(gi, gj)]) throw new Error(`titik awal/tujuan terblokir: ${sx},${sz} -> ${gx},${gz}`);
  const key = (i, j, d) => (idx(i, j) * 4 + d), g = new Map(), from = new Map(), open = [];
  const h = (i, j) => Math.abs(i - gi) + Math.abs(j - gj);
  const push = (k, f) => { open.push([f, k]); let c = open.length - 1; while (c > 0) { const p = (c - 1) >> 1; if (open[p][0] <= open[c][0]) break; [open[p], open[c]] = [open[c], open[p]]; c = p; } };
  const pop = () => { const top = open[0], last = open.pop(); if (open.length) { open[0] = last; let c = 0; for (;;) { let l = 2 * c + 1, r = l + 1, m = c; if (l < open.length && open[l][0] < open[m][0]) m = l; if (r < open.length && open[r][0] < open[m][0]) m = r; if (m === c) break; [open[m], open[c]] = [open[c], open[m]]; c = m; } } return top; };
  for (let d = 0; d < 4; d++) { g.set(key(si, sj, d), 0); push(key(si, sj, d), h(si, sj)); }
  while (open.length) {
    const [, k] = pop(), d = k % 4, cell = (k - d) / 4, i = cell % N, j = (cell - i) / N;
    if (i === gi && j === gj) { const pts = []; let cur = k; while (cur !== undefined) { const dd = cur % 4, cc = (cur - dd) / 4; pts.push([cellX(cc % N), cellX((cc - (cc % N)) / N)]); cur = from.get(cur); } return pts.reverse(); }
    const gk = g.get(k);
    for (let nd = 0; nd < 4; nd++) {
      const ni = i + DIRS[nd][0], nj = j + DIRS[nd][1]; if (ni < 0 || nj < 0 || ni >= N || nj >= N || blocked[idx(ni, nj)]) continue;
      const nk = key(ni, nj, nd), ng = gk + cost[idx(ni, nj)] + (nd === d ? 0 : 6);
      if (!g.has(nk) || ng < g.get(nk)) { g.set(nk, ng); from.set(nk, k); push(nk, ng + h(ni, nj)); }
    }
  }
  throw new Error('tidak ada jalur');
}

// ---------- 4. enam node spine ----------
function front(id, dist = 3.2) {                                      // titik di depan pintu gedung, di luar jejak
  const b = byId[id], t = b.target, e = t.extent, f = [Math.sin(t.rotation), Math.cos(t.rotation)];
  let x = t.door ? t.door.x : (e.x0 + e.x1) / 2, z = t.door ? t.door.z : (e.z0 + e.z1) / 2;   // taman dan pasar tanpa pintu di data: pusat jejak
  for (let k = 0; k < 200; k++) { if (x < e.x0 - CLEAR || x > e.x1 + CLEAR || z < e.z0 - CLEAR || z > e.z1 + CLEAR) break; x += f[0] * 0.5; z += f[1] * 0.5; }
  return [x + f[0] * dist, z + f[1] * dist];
}
const cg = (() => { const t = L.campus.target, tr = (CAMPUS.sidewalks || []).find((q) => q.id === 'trotoar_timur'), s = CAMPUS.world.scale; return tr ? [t.origin_x + (tr.x + tr.w / 2) * s, t.area.z1 + 1.0] : [t.origin_x + (CAMPUS.gate.x + CAMPUS.gate.w / 2) * s, t.area.z1 + 1.6]; })();   // kampus v3: trotoar timur jalan masuk gerbang
const plazaC = (id) => { const p = plazas.find((q) => q[4] === id); return [(p[0] + p[1]) / 2, (p[2] + p[3]) / 2]; };
const snap = (v) => Math.floor(v) + 0.5;                            // pusat sel grid
const sn = (p) => [snap(p[0]), snap(p[1])];
const eOf = (id) => byId[id].target.extent;
const nodes = [
  { id: 'campus_gate', name: 'Gerbang Kampus', en: 'Campus Gate', at: sn(cg) },
  { id: 'north_academic', name: 'North Academic (Education Plaza)', en: 'Education Plaza', at: sn([plazaC('education_plaza')[0], -138.5]) },
  { id: 'commercial_plaza', name: 'Commercial Plaza', en: 'Commercial Plaza', at: sn([plazaC('commercial_plaza')[0], 30.5]) },
  { id: 'station_forecourt', name: 'Stasiun Fluent Central', en: 'Fluent Central Station', at: sn(front('station', 2.5)) },   // 7.4ae: Jalan Pelabuhan 12 m, pelataran stasiun lebih sempit
  { id: 'riverside_park', name: 'Taman Riverside', en: 'Riverside Park', at: sn([eOf('park').x1 + CLEAR + 1.3, (eOf('park').z0 + eOf('park').z1) / 2]) },   // sisi timur taman, di jalur ke pantai
  { id: 'harbor_market', name: 'Harbor Market', en: 'Harbor Market', at: sn([eOf('market').x0 - CLEAR_TIGHT - 1.3, byId.market.target.door.z]) },   // sisi barat pasar
];
// titik antara: lintasan pejalan kaki di bawah rel, supaya A* tidak mencari jalan memutar
const viaTunnel = [ped.x, railZ0 - 3], viaTunnelS = [ped.x, railZ1 + 3];
let poly = [];
function leg(a, b, via) {
  let pts = [];
  const seq = [a, ...(via || []), b];
  for (let i = 0; i < seq.length - 1; i++) { const p = astar(seq[i][0], seq[i][1], seq[i + 1][0], seq[i + 1][1]); pts = pts.concat(i ? p.slice(1) : p); }
  for (const p of pts.slice(1, -1)) cost[idx(Math.floor(p[0] - X0), Math.floor(p[1] - X0))] += 30;   // jangan menapak ulang jalur yang sudah dipakai
  return pts;
}
const legs = [[0, 1, [[-49.5, -55.5], [-49.5, -133.5]]], [1, 2, [[18.5, -110.5], [18.5, -85.5]]], [2, 3], [3, 4], [4, 5]];   // 7.4ac: spine tetap menyeberang Jalan Akademi di x 18,5 (jalan kini boulevard 14 m); 7.4ag: dari gerbang kampus lewat tepi barat Grand Square
const nodeIdx = [];
for (const [a, b, via] of legs) { const p = leg(nodes[a].at, nodes[b].at, via); if (!poly.length) nodeIdx.push(0); poly = poly.length ? poly.concat(p.slice(1)) : p; nodeIdx.push(poly.length - 1); }
// sederhanakan: buang titik segaris
const simp = [poly[0]], keepIdx = new Set(nodeIdx);
const simpIdx = [0];
for (let i = 1; i < poly.length - 1; i++) {
  const a = poly[i - 1], b = poly[i], c = poly[i + 1];
  if (keepIdx.has(i) || (b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0]) !== 0) { simp.push(b); simpIdx.push(i); }
}
simp.push(poly[poly.length - 1]); simpIdx.push(poly.length - 1);
// tiap node → indeks titik di simp
const spineNodes = nodes.map((n, k) => { const pi = nodeIdx[k], si = simpIdx.indexOf(pi); return { id: n.id, name: n.name, en: n.en, x: r2(simp[si][0]), z: r2(simp[si][1]), index: si }; });

// penyeberangan jalan: rangkaian sel di dalam persegi jalan
const crossings = [];
for (let i = 0; i < simp.length - 1; i++) {
  const a = simp[i], b = simp[i + 1], len = Math.hypot(b[0] - a[0], b[1] - a[1]), d = [(b[0] - a[0]) / len, (b[1] - a[1]) / len];
  let inside = null;
  for (let t = 0; t <= len + 1e-6; t += 0.25) {
    const x = a[0] + d[0] * t, z = a[1] + d[1] * t, r = roadRects.find((q) => inR(x, z, q)) || nodeRects.find((q) => inR(x, z, q));
    if (r && !inside) inside = { t0: t, r };
    if ((!r || t + 0.25 > len + 1e-6) && inside) {
      const t1 = r ? t : t - 0.25, run = t1 - inside.t0 + 0.25, tc = (inside.t0 + t1) / 2;
      const road = inside.r[4]; const name = typeof road === 'string' ? 'simpul ' + road : (NET.roads[road.road] || {}).name || road.road;
      crossings.push({ x: r2(a[0] + d[0] * tc), z: r2(a[1] + d[1] * tc), dir: Math.abs(d[0]) > 0.5 ? 'x' : 'z', length_m: r2(run), road: typeof road === 'string' ? road : road.road, name, segment: i });
      inside = null;
    }
  }
}
NET.pedestrian_spine = {
  note: 'Dihasilkan tools/gen-world2-data.js (A* orthogonal, 1 m): jalur pejalan kaki dari gerbang kampus sampai Harbor Market. Memotong jalan kendaraan hanya di crossings (zebra); memotong rel hanya di terowongan rc_stasiun.',
  width_m: 3.2, nodes: spineNodes, points: simp.map((p) => [r2(p[0]), r2(p[1])]), crossings,
  length_m: r2(simp.reduce((s, p, i) => i ? s + Math.hypot(p[0] - simp[i - 1][0], p[1] - simp[i - 1][1]) : 0, 0)),
};

// ---------- 5. jalur sepeda ----------
NET.bike_lanes = {
  note: 'Jalur sepeda dicat di tepi luar aspal kedua boulevard (Avenue Tengah dan Boulevard Utama) yang menghubungkan kelima distrik. Terputus di simpang dan di terowongan rel.',
  width_m: 1.6, gap_m: 0.15, roads: ['r_V', 'r_B'],
};

// ---------- 6. kantong parkir ruko (traffic.js memilih lajur terdekat di sisi gedung) ----------
const bayDefs = [['cafe', 'Cafe', 3, 1], ['minimart', 'Mini Mart', 3, 1], ['restaurant', 'Restaurant', 3, 1], ['clinic', 'Clinic', 3, 1], ['hotel', 'Hotel', 3, 2]];
NET.bays = bayDefs.map(([id, name, slots, pocket]) => ({ id: 'bay_' + id, name, building: id, near: [r2(byId[id].target.door.x), r2(byId[id].target.door.z)], slots, pocket }));

// ---------- 7b. kompleks apartemen: tower 2 (timur tower 1) dan tower 3 (selatan tower 1), ukuran sama (PLAN.md 7.4h) ----------
{
  const ap = byId.apartment.target.extent, w = ap.x1 - ap.x0, d = ap.z1 - ap.z0, GAP = 5.5;
  const T = (id, name, x0, z0) => ({ id, name, extent: { x0: r2(x0), x1: r2(x0 + w), z0: r2(z0), z1: r2(z0 + d) }, floors: 5, height_m: 15, sign: 'Akan Dibuka' });
  NET.apartment_complex = { note: 'Tower 1 = Apartemen (#1, interior di index.html). Tower 2 dan 3: bangunan kosong "Akan Dibuka", bukan tempat di peta.', tower1: { id: 't1', extent: { ...ap }, floors: 5, height_m: 15 }, towers: [T('t2', 'Tower 2', ap.x1 + GAP, ap.z0), T('t3', 'Tower 3', ap.x0, ap.z1 + GAP)] };
  for (const t of NET.apartment_complex.towers) obst.push([t.extent.x0 - CLEAR, t.extent.x1 + CLEAR, t.extent.z0 - CLEAR, t.extent.z1 + CLEAR, t.id]);
}

// ---------- 8. jalan-jalan penduduk apartemen (Naufal, Ruby, Ai): dari samping Apartemen ke Pocket Park, tidak pernah di jalan kendaraan ----------
// Jalur A* orthogonal di sel bebas (jalan dan simpul dilarang), lalu sepanjang sisi utara plaza Pocket Park; dilalui bolak-balik oleh game (index.html updateStrolls).
{
  for (let i = 0; i < N * N; i++) if (cost[i] >= 45) blocked[i] = 1;      // sejak di sini jalan kendaraan dan simpul tertutup untuk A*
  for (const t of NET.apartment_complex.towers) for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const x = cellX(i), z = cellX(j); if (x > t.extent.x0 - CLEAR && x < t.extent.x1 + CLEAR && z > t.extent.z0 - CLEAR && z < t.extent.z1 + CLEAR) blocked[idx(i, j)] = 1; }   // tower 2 dan 3
  const ap = byId.apartment.target, pkz = NET.blocks.find((b) => b.id === 'blk_west_res_b').plazas.find((p) => p.kind === 'pocket_park').world, pcx = (pkz.x0 + pkz.x1) / 2;
  const nearestFree = (x, z) => { for (let r = 0; r < 14; r++) for (let dj = -r; dj <= r; dj++) for (let di = -r; di <= r; di++) { if (Math.max(Math.abs(di), Math.abs(dj)) !== r) continue; const i = Math.floor(x - X0) + di, j = Math.floor(z - X0) + dj; if (i >= 0 && j >= 0 && i < N && j < N && !blocked[idx(i, j)]) return [cellX(i), cellX(j)]; } throw new Error('tidak ada sel bebas dekat ' + x + ',' + z); };
  const sx = ap.extent.x1 + CLEAR + 0.4, wx = ap.extent.x0 - CLEAR - 0.4, zs = ap.extent.z0 + 1;
  const plan = [['naufal', nearestFree(wx, zs), [pcx - 10, pkz.z0 - 1.5], [pcx - 12, pkz.z0 + 3], [pcx - 2, pkz.z0 + 3], 0],
    ['ruby', nearestFree(sx, zs), [pcx + 10, pkz.z0 - 1.5], [pcx + 2, pkz.z0 + 3], [pcx + 12, pkz.z0 + 3], 0.35],
    ['ai', nearestFree(sx + 1, zs + 2), [pcx, pkz.z0 - 1.5], [pcx - 5, pkz.z0 + 3], [pcx + 5, pkz.z0 + 3], 0.65]];
  NET.npc_strolls = { note: 'Dihasilkan tools/gen-world2-data.js. Penduduk berjalan bolak-balik di jalur ini (kecepatan speed_m_s), berhenti bila pemain dekat atau sedang berbicara. start_fraction = posisi awal sepanjang jalur.', speed_m_s: 1.1, routes: [] };
  for (const [npc, home, entry, p1, p2, frac] of plan) {
    const snap2 = (p) => nearestFree(p[0], p[1]);
    const seq = [home, snap2(entry), snap2(p1), snap2(p2)];
    let pts = []; for (let i = 0; i < seq.length - 1; i++) { const p = astar(seq[i][0], seq[i][1], seq[i + 1][0], seq[i + 1][1]); pts = pts.concat(i ? p.slice(1) : p); }
    const out = [pts[0]]; for (let i = 1; i < pts.length - 1; i++) { const a0 = pts[i - 1], b0 = pts[i], c0 = pts[i + 1]; if ((b0[0] - a0[0]) * (c0[1] - b0[1]) - (b0[1] - a0[1]) * (c0[0] - b0[0]) !== 0) out.push(b0); } out.push(pts[pts.length - 1]);
    NET.npc_strolls.routes.push({ npc, start_fraction: frac, points: out.map((p) => [r2(p[0]), r2(p[1])]), length_m: r2(out.reduce((sum, p, i) => i ? sum + Math.hypot(p[0] - out[i - 1][0], p[1] - out[i - 1][1]) : 0, 0)) });
  }
  console.log('jalan-jalan NPC:', NET.npc_strolls.routes.map((r) => r.npc + ' ' + r.length_m + ' m').join(', '));
}

// ---------- 9. mobil pribadi pemain (dunia 2.0): satu di kantong parkir samping Apartemen, satu di parkiran kampus (dihitung saat game dimuat) ----------
{
  const ap = byId.apartment.target, edge = NET.blocks.find((b) => b.id === 'blk_west_res_b').world.z0, cx = ap.door.x - 12.8;
  NET.player_cars = { note: 'Mobil pribadi pemain (E untuk naik). apartment: kantong parkir di strip antara jalan dan Apartemen; campus: di Parkir mobil kampus (posisi dari campus_layout).', apartment: { x: r2(cx), z: r2(edge + 1.45), h: -Math.PI / 2, pocket: { x0: r2(ap.door.x - 18.3), x1: r2(ap.door.x - 7.3), z0: r2(edge), z1: r2(ap.extent.z0 - 0.2) } } };
}

// ---------- 10. stasiun kecil kereta (PLAN.md 7.4f): kios dengan lift di sisi selatan tanggul; kereta bolak-balik berhenti di keempatnya ----
{
  const st = [['barat', 'Stasiun Barat', 'West Station', -130], ['central', 'Fluent Central', 'Fluent Central', -9], ['pasar', 'Pasar Timur', 'East Market', 134], ['harbor', 'Harbor', 'Harbor Station', 185]];
  rail.stations = st.map(([id, name, en, x]) => ({ id, name, en, x, kiosk: { x0: x - 2.5, x1: x + 2.5, z0: r2(railZ1 + 1.5), z1: r2(railZ1 + 5.5) }, lift: { x, z: r2(railZ1 + 7.5) }, board: { x, z: r2(railZ1 + 6.9) } }));
  rail.train = { speed_m_s: 17, dwell_s: 12, length_m: 50.4 };
}

// ---------- 11. rute bus (PLAN.md 7.4g): lima lingkar di jalan boulevard dan kolektor (tanpa jalan lokal); stop = {wp: indeks simpul awal ruas, after: m setelah simpul itu} ----------
{
  const R = (id, name, color, seq, stops) => ({ id, name, color, nodes: seq.split(' '), buses: 2, stops: stops.map(([wp, after, nm]) => { const seqN = seq.split(' '), e = NET.edges.find((q) => (q.a === seqN[wp] && q.b === seqN[(wp + 1) % seqN.length]) || (q.b === seqN[wp] && q.a === seqN[(wp + 1) % seqN.length])), L = Math.hypot(NET.nodes[e.a].x - NET.nodes[e.b].x, NET.nodes[e.a].z - NET.nodes[e.b].z); return { wp, after: Math.round(Math.max(12, Math.min(after, L - 16))), name: nm }; }).sort((p, q) => p.wp - q.wp || p.after - q.after) });
  NET.bus_routes = { note: 'Dihasilkan tools/gen-world2-data.js. Bus berjalan di lajur kanan lingkar tertutup (simpul terakhir tersambung ke simpul pertama), berhenti di tiap halte, dan bisa dinaiki (E di halte).', speed_note: 'kecepatan mengikuti VEH.speed (7 m/dtk) dan lampu lalu lintas', dwell_s: 8, routes: [
    R('r1', 'Garis Biru · Lingkar Boulevard', 0x2f80ed, 'NV AV GV BV BE BL BO PO KO NO NE', [[0, 60, 'North Academic'], [1, 60, 'Central Park Utara'], [3, 60, 'Stasiun Fluent Central'], [4, 60, 'Terminal Bus'], [6, 110, 'Pasar Timur'], [9, 60, 'Jalan Utara Timur'], [10, 40, 'Education Plaza']]),
    R('r2', 'Garis Hijau · Kampus dan Hunian', 0x27ae60, 'GW GM GV BV BM BW', [[0, 70, 'Gerbang Kampus'], [1, 12, 'Apartemen'], [2, 60, 'Taman Tengah Barat'], [3, 40, 'Pocket Park'], [5, 50, 'Hunian Barat']]),
    R('r3', 'Garis Kuning · Pasar', 0xf2c94c, 'KE KL KO PO BO BL BE PE AE', [[0, 45, 'Bay Clinic'], [2, 80, 'Star Cinema'], [5, 32, 'City Inn'], [6, 80, 'Skyline Tower'], [7, 49, 'Blue Heron Café']]),
    R('r4', 'Garis Merah · Stasiun dan Harbor', 0xeb5757, 'BV BE RE SE SO RO BO BL BE', [[0, 70, 'Taman Tengah Selatan'], [2, 14, 'Jalan Pelabuhan Barat'], [3, 80, 'Harbor Market'], [4, 14, 'Stasiun Harbor'], [6, 70, 'Pasar Selatan'], [8, 40, 'Stasiun Fluent Central Barat']]),
    R('r5', 'Garis Ungu · Avenue Tengah', 0x9b51e0, 'NV AV GV BV RV SV SE RE BE PE AE KE NE', [[1, 40, 'Education Plaza Barat'], [2, 45, 'Gerbang Kampus Timur'], [3, 40, 'Boulevard Barat'], [5, 45, 'Taman Riverside'], [7, 12, 'Terminal Bus Barat'], [9, 40, 'Pasar Barat'], [11, 40, 'Jalan Niaga']])
  ] };
}

// ---------- 12. rel lama dibuang; kereta layang lingkar punya enam stasiun (PLAN.md 7.4j) ----------
{
  rail.removed = true; delete rail.stations; delete rail.train;
  NET.loop_rail = { note: 'Satu-satunya rel di dunia 2.0 (kereta layang lingkar, geometri di index.html buildElevatedLoop). Stasiun diurutkan searah jarum jam dari barat laut. side n/e/s/w = sisi lintasan, pos = x (n, s) atau z (e, w).', stations: [
    { id: 'north', name: 'Stasiun North Academic', en: 'North Academic Station', side: 'n', pos: 0 },
    { id: 'mall', name: 'Stasiun Fluent Mall', en: 'Fluent Mall Station', side: 'e', pos: -115.1 },   // 7.4ae: simpul KO pindah ke z -115,1   // perempatan Jalan Niaga x Jalan Timur, dekat mall (PLAN.md 7.4t)
    { id: 'pasar', name: 'Stasiun Pasar Timur', en: 'East Market Station', side: 'e', pos: 0 },
    { id: 'harbor', name: 'Stasiun Harbor', en: 'Harbor Station', side: 's', pos: 121 },
    { id: 'central', name: 'Stasiun Fluent Central', en: 'Fluent Central Station', side: 's', pos: 30, building: 'station' },
    { id: 'hunian', name: 'Stasiun Hunian Barat', en: 'West Residential Station', side: 'w', pos: 50 },
    { id: 'kampus', name: 'Stasiun Kampus', en: 'Campus Station', side: 'w', pos: -46.6 } ], train: { cars: 3, speed_m_s: 15, call_speed_m_s: 40, ride_speed_m_s: 26, dwell_s: 8 } };
}

// ---------- 13. Fluent Mall tahap 1 (PLAN.md 7.4k): blok cadangan timur laut menjadi lahan mall ----------
{
  const blk = NET.blocks.find((q) => q.id === 'blk_ne_reserved'), W = blk.world, RAIL_IN = 195.6 - 11, ROAD_Z = W.z1;   // rel layang di x 195,6 dan z -195,6; gedung mundur >= 11 m
  blk.kind = 'developed'; blk.district = null; blk.note = 'Lahan Fluent Mall (PLAN.md 7.4k). Dulu cadangan: X 66-97 Z 0-24 belum ditetapkan di masterplan.';
  const body = { x0: r2(W.x0 + 3.5), x1: 162, z0: -182, z1: -136 }, cx = r2((body.x0 + body.x1) / 2);
  NET.mall = {
    note: 'Fluent Mall tahap 1: bangunan luar saja. Interior dan NPC belum. Muka menghadap selatan (Jalan Niaga).',
    block: blk.id, body, floors: 4, floor_h_m: 6, height_m: 24,
    atrium: { x0: cx - 24, x1: cx + 24, z0: -170, z1: -148 },
    plaza: { x0: body.x0, x1: body.x1, z0: body.z1, z1: r2(ROAD_Z) },
    fountain: { x: cx, z: r2((body.z1 + ROAD_Z) / 2 + 2.95), r: 3.2 },   // maju ke arah jalan: jalur lobi melengkung di utaranya (7.4x)
    walkway: { x0: cx - 3, x1: cx + 3, z0: body.z1, z1: r2(ROAD_Z) },
    door: { x: cx, z: body.z1, face: 0 }, arrive: [cx, -133.6, Math.PI],
    parking: { x0: 163, x1: r2(Math.min(184.3, RAIL_IN - 0.3)), z0: -184.5, z1: body.z1, levels: 3, level_h_m: 3.6,   // P1 (dasar) + 3 dek; spiral naik di utara, ramp turun di lajur timur (PLAN.md 7.4p)
      entry: { x0: 163.4, x1: 170.0, z0: body.z1, z1: r2(ROAD_Z) }, exit: { x0: 177.6, x1: 184.3, z0: r2(ROAD_Z - 3), z1: r2(ROAD_Z) } },   // revisi 7.4q: masuk di barat, spiral turun di depan dan keluar ke jalan
    skybridge_anchor: { side: 's', x: r2(cx - 28), z: body.z1, y: 6, toward: 'office', note: 'Ujung skybridge ke Skyline Tower lantai 2 (PLAN.md 7.4t); pintu dalam mall di lantai 2, x lokal -28' },
  };
  obst.push([body.x0 - CLEAR, NET.mall.parking.x1 + CLEAR, body.z0 - CLEAR, ROAD_Z, 'mall']);
}

// ---------- 14. gedung pemerintahan dan layanan (PLAN.md 7.4u): blok cadangan barat daya ----------
{
  for (const id of ['blk_sw_reserved_n', 'blk_sw_reserved_s']) { const b = NET.blocks.find((q) => q.id === id); b.kind = 'developed'; b.district = null; b.note = 'Lahan kota: gedung pemerintahan dan layanan (PLAN.md 7.4u)'; }
  NET.civic = {
    note: 'Revisi pemilik 23 Nov 2026: City Hall di utara Central Park (bekas Perpustakaan + Language Academy, menghadap taman), Police Station di selatan Central Park (blok bekas stasiun, menghadap Boulevard Utama), RS maju ke Avenue Tengah. Interior ruang jauh x 6600+.',
    cityhall: { key: 'cityhall', name: 'Fluent City Hall', en: 'Fluent City Hall', body: { x0: -40, x1: 2, z0: -130.4, z1: -118.4 }, h: 14, face: 's', door: { x: -19, z: -118.4 }, plaza: { x0: -42, x1: 4, z0: -118.4, z1: -103.6 } },   // 7.4ac: mundur lagi 8 m karena Jalan Akademi jadi boulevard 14 m   // revisi 24 Nov: mundur, pelataran 15 m untuk teras + jalur lobi setengah lingkaran + 3 parkir VIP (PLAN.md 7.4aa)
    police: { key: 'police', name: 'Police Station', en: 'Police Station', body: { x0: -40, x1: -14, z0: 107.5, z1: 124.5 }, h: 9, face: 'n', door: { x: -27, z: 107.5 }, lot: { x0: -9, x1: 13, z0: 106, z1: 134 } },
    hospital: { key: 'hospital', name: 'RS Fluent City', en: 'Fluent City Hospital', body: { x0: -132, x1: -78, z0: 152, z1: 184 }, h: 18, face: 'e', door: { x: -78, z: 168 }, plaza: { x0: -78, x1: -66.5, z0: 156, z1: 180 } },
  };
  // spine di belakang City Hall digeser ke z -133,5 (7.4ac; dulu -125) (gedung mundur; bangunan pengisi di x -47..-39, z -136..-127 membatasi): titik dan penyeberangan Avenue Tengah
  { const SPN = NET.pedestrian_spine; for (const p of SPN.points) if ((p[0] === -69.5 || p[0] === 0.5) && p[1] < -100 && p[1] > -137) p[1] = -133.5;
    for (const c of SPN.crossings) if (c.road === 'r_V' && c.z < -100 && c.z > -140) c.z = -133.5;
    SPN.length_m = Math.round(SPN.points.reduce((s, p, k) => k ? s + Math.hypot(p[0] - SPN.points[k - 1][0], p[1] - SPN.points[k - 1][1]) : 0, 0) * 100) / 100; }

}

// ---------- 7. status lahan (Tahap 8, PLAN.md 7.4e): data saja, field land_status (status = status konten tempat, K12) ----------
const LAND_OF_KIND = { developed: 'developed', reserved: 'reserved', green: 'green_space', campus: 'public_facility' };
for (const b of NET.blocks) {
  b.land_status = LAND_OF_KIND[b.kind];
  for (const p of b.plazas || []) p.land_status = p.kind === 'pocket_park' ? 'green_space' : 'public_facility';
}
for (const d of L.districts) d.land_status = d.id === 'central_park' ? 'green_space' : d.id === 'campus' ? 'public_facility' : 'developed';
NET.road_land_status = 'road_reserve';                                // semua ruas (lebar dari kelas jalan)
NET.rail_line.land_status = 'road_reserve';                           // koridor rel
NET.shoreline.promenade_land_status = 'public_facility';

fs.writeFileSync(file, JSON.stringify(L, null, 1) + '\n');
console.log(`spine: ${spineNodes.length} node, ${simp.length} titik, ${NET.pedestrian_spine.length_m} m, ${crossings.length} penyeberangan`);
for (const c of crossings) console.log('  zebra', c.name, `(${c.x}, ${c.z})`, c.dir, c.length_m + ' m');
console.log('terowongan:', rail.tunnels.map((t) => `${t.id}@x${r2(t.x)} lebar ${t.width_m}`).join(', '));
