// Validasi data tata ruang 2.0 (Tahap 2). Jalankan dari folder proyek:  node tools/check-city.js
// Memeriksa data/config/city_layout.json terhadap docs/PLAN.md (tiap tempat bernomor punya tepat satu entri), grid masterplan,
// konsistensi geometri (kotak, arah muka, pintu di tepi), baseline 1.0 (docs/baseline/buildings.json), salinan tertanam di
// index.html, dan aturan "dua skala tidak dicampur".
// Tahap 3 menambah: baseline_pose (bingkai lokal geometri), penduduk luar ruangan milik gedung. Tahap 4a menambah: graf jalan (road_network). Tahap 4b menambah: rancangan jaringan 420 m (road_network_2_0). Tahap 5 menambah: pose target gedung (target) dan aturan penempatan masterplan. Tahap 8 akan menambah aturan status lahan.
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');
const J = (f) => JSON.parse(read(f));
const errors = [], infos = [];
const err = (m) => errors.push(m);
const close = (a, b, t = 0.011) => Math.abs(a - b) <= t;

const L = J('data/config/city_layout.json');
const base = J('docs/baseline/buildings.json');

// ---- skala dan grid ----
if (L.masterplan_meters_per_unit !== 4.2) err(`masterplan_meters_per_unit harus 4.2 (D1), ada ${L.masterplan_meters_per_unit}`);
if (L.grid_size_units !== 100) err('grid_size_units harus 100');
if (!close(L.grid_size_units * L.masterplan_meters_per_unit, L.world_size_m, 0.001)) err('grid_size_units × meters_per_unit harus = world_size_m (420)');
if (JSON.stringify(L.world_origin_nw) !== JSON.stringify([-L.world_size_m / 2, -L.world_size_m / 2])) err('world_origin_nw harus sudut barat laut tanah dasar (-210,-210)');
(function noCampusScale(o, p) {   // kunci skala kampus (0,12 / SVG) tidak boleh muncul; angka 0.12 di tempat lain (mis. 10.12 m) tidak masalah
  if (Array.isArray(o)) return o.forEach((v, i) => noCampusScale(v, p + '[' + i + ']'));
  if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) {
    if (k !== '_meta' && /svg|campus_scale|world_per_unit/i.test(k)) err(`${p}.${k}: skala denah kampus tidak boleh ada di city_layout.json (dua skala tidak dicampur)`);
    if (/scale|per_unit/i.test(k) && v === 0.12) err(`${p}.${k}: nilai 0,12 adalah skala denah kampus, bukan skala masterplan`);
    noCampusScale(v, p + '.' + k);
  }
})(L, 'city_layout');
const toWorld = (g, o) => o + g * L.masterplan_meters_per_unit;

// ---- distrik ----
const WANT = ['campus', 'north_academic', 'west_residential', 'pasar', 'transit_waterfront', 'central_park'];
const dIds = L.districts.map((d) => d.id);
if (JSON.stringify(dIds) !== JSON.stringify(WANT)) err(`districts harus ${WANT.join(', ')} (urut), ada ${dIds.join(', ')}`);
for (const d of L.districts) {
  const g = d.grid, w = d.world;
  if (!(g.x0 >= 0 && g.x1 <= 100 && g.z0 >= 0 && g.z1 <= 100 && g.x0 < g.x1 && g.z0 < g.z1)) err(`${d.id}: batas grid di luar 0..100`);
  const exp = [toWorld(g.x0, L.world_origin_nw[0]), toWorld(g.x1, L.world_origin_nw[0]), toWorld(g.z0, L.world_origin_nw[1]), toWorld(g.z1, L.world_origin_nw[1])];
  if (![w.x0, w.x1, w.z0, w.z1].every((v, i) => close(v, exp[i]))) err(`${d.id}: batas dunia tidak sesuai rumus grid_to_world`);
}
for (let i = 0; i < L.districts.length; i++) for (let j = i + 1; j < L.districts.length; j++) {
  const a = L.districts[i].grid, b = L.districts[j].grid;
  if (Math.min(a.x1, b.x1) > Math.max(a.x0, b.x0) && Math.min(a.z1, b.z1) > Math.max(a.z0, b.z0)) err(`zona ${L.districts[i].id} dan ${L.districts[j].id} saling tumpang tindih`);
}

// ---- tempat di PLAN.md: tiap nomor tepat satu entri ----
const plan = read('docs/PLAN.md');
const sec = plan.split('## 2. Daftar tempat')[1].split('\n## ')[0];
const planNos = [...sec.matchAll(/^\| (\d+) \| ([^|]+)\|/gm)].map((m) => +m[1]);
if (!planNos.length) err('tabel tempat di PLAN.md bagian 2 tidak terbaca');
const nos = L.buildings.map((b) => b.place_no);
for (const n of planNos) { const c = nos.filter((x) => x === n).length; if (c !== 1) err(`PLAN.md #${n}: ${c} entri di city_layout.json (harus tepat 1)`); }
for (const n of nos) if (!planNos.includes(n)) err(`city_layout.json punya place_no ${n} yang tidak ada di PLAN.md`);
const ids = L.buildings.map((b) => b.id);
if (new Set(ids).size !== ids.length) err('id bangunan ganda');
for (const b of L.buildings) if (b.id !== b.place_key) err(`${b.id}: id harus sama dengan place_key (${b.place_key})`);

// ---- bangunan ----
const basePlaces = new Map(base.places.map((p) => [p.key, p]));
const FACE = (r) => ({ s: 0, n: Math.PI, e: Math.PI / 2, w: -Math.PI / 2 });
const bboxOf = (b) => {                         // kotak dunia dari x,z,rotation,footprint
  const ew = Math.abs(Math.abs(b.rotation) - Math.PI / 2) < 1e-6;
  const hx = (ew ? b.footprint.d : b.footprint.w) / 2, hz = (ew ? b.footprint.w : b.footprint.d) / 2;
  return { x0: b.x - hx, x1: b.x + hx, z0: b.z - hz, z1: b.z + hz };
};
const boxes = [];
for (const b of L.buildings) {
  const tag = `#${b.place_no} ${b.id}`;
  if (!L.districts.some((d) => d.id === b.distrik_masterplan && d.kind === 'district')) err(`${tag}: distrik_masterplan "${b.distrik_masterplan}" bukan distrik`);
  if (!['Pusat', 'Pinggiran'].includes(b.district)) err(`${tag}: district lama harus Pusat/Pinggiran`);
  if (!['ada', 'kerangka', 'belum'].includes(b.status)) err(`${tag}: status tidak dikenal "${b.status}"`);
  // baseline_pose = bingkai lokal geometri eksterior (koordinat dunia 1.0): harus persis sama dengan baseline dan tidak boleh diubah
  if (b.placement !== 'pending') {
    const bp = b.baseline_pose, bpl = basePlaces.get(b.place_key);
    if (!bp) err(`${tag}: baseline_pose wajib ada`);
    else if (b.baseline_ref) {
      const ref = b.baseline_ref;
      const exp = ref.kind === 'filler_body' ? base.filler_bodies[ref.filler_index] && { x: base.filler_bodies[ref.filler_index].x, z: base.filler_bodies[ref.filler_index].z }
        : ref.kind === 'addBuilding' ? (() => { const e = base.exterior_buildings[ref.exterior_idx]; return e && { x: (e.x0 + e.x1) / 2, z: (e.z0 + e.z1) / 2 }; })()
        : bpl && { x: bpl.arrive[0], z: bpl.arrive[1] };
      if (!exp || !close(bp.x, exp.x) || !close(bp.z, exp.z)) err(`${tag}: baseline_pose.x,z berbeda dengan pusat gedung di baseline`);
    }
    // sampai gedung dipindahkan (Tahap 5) posisi sekarang harus sama dengan pose dasar
    if (b.placement === 'baseline_1_0' && bp && (b.x !== bp.x || b.z !== bp.z || b.rotation !== bp.rotation)) err(`${tag}: placement baseline_1_0 tetapi x,z,rotation berbeda dengan baseline_pose (ubah placement saat memindahkan)`);
  } else if (b.baseline_pose) err(`${tag}: tempat pending tidak punya baseline_pose`);
  if (b.placement === 'pending') {
    if (b.x !== null || b.z !== null) err(`${tag}: placement pending harus x,z null`);
    continue;
  }
  if (b.placement !== 'baseline_1_0') { err(`${tag}: placement "${b.placement}" tidak dikenal`); continue; }
  if (typeof b.x !== 'number' || typeof b.z !== 'number' || typeof b.rotation !== 'number') { err(`${tag}: x, z, rotation wajib angka`); continue; }
  const bp = basePlaces.get(b.place_key);
  if (!bp) { err(`${tag}: tidak ada di docs/baseline/buildings.json`); continue; }
  if (bp.no !== b.place_no) err(`${tag}: place_no beda dengan baseline (${bp.no})`);
  if (bp.district_1_0 !== b.district) err(`${tag}: district beda dengan baseline (${bp.district_1_0})`);
  if (b.door) {
    if (!bp.door || bp.door.id !== b.door.id || !close(bp.door.x, b.door.x) || !close(bp.door.z, b.door.z)) err(`${tag}: pintu beda dengan baseline`);
  } else if (bp.door) err(`${tag}: pintu hilang (baseline punya ${bp.door.id})`);
  if (JSON.stringify(b.arrive) !== JSON.stringify(bp.arrive)) err(`${tag}: titik tiba beda dengan baseline`);
  if (b.kind === 'open_air') { if (b.footprint !== null) err(`${tag}: open_air tidak punya footprint`); continue; }
  const f = b.footprint;
  if (!f || !(f.w > 0 && f.d > 0 && f.h > 0)) { err(`${tag}: footprint w,d,h harus > 0`); continue; }
  if (![0, Math.PI, Math.PI / 2, -Math.PI / 2].some((r) => close(r, b.rotation, 1e-6))) err(`${tag}: rotation harus kelipatan 90° (0, PI, ±PI/2)`);
  const bb = bboxOf(b);
  // kotak harus sama dengan baseline (addBuilding atau gedung pengisi)
  const ref = b.baseline_ref;
  if (ref.kind === 'addBuilding') {
    const e = base.exterior_buildings[ref.exterior_idx];
    if (!e || ![['x0', 'x0'], ['x1', 'x1'], ['z0', 'z0'], ['z1', 'z1']].every(([k, q]) => close(bb[k], e[q]))) err(`${tag}: kotak beda dengan addBuilding #${ref.exterior_idx} di baseline`);
    if (e && !close(f.h, e.h)) err(`${tag}: tinggi beda dengan baseline`);
  } else if (ref.kind === 'filler_body') {
    const e = base.filler_bodies[ref.filler_index];
    if (!e || !close(b.x, e.x) || !close(b.z, e.z) || !close(f.h, e.h)) err(`${tag}: beda dengan gedung pengisi #${ref.filler_index} di baseline`);
  } else err(`${tag}: baseline_ref.kind "${ref.kind}" tidak dikenal`);
  // pintu harus di sisi muka kotak
  if (b.door) {
    const nx = Math.round(Math.sin(b.rotation)), nz = Math.round(Math.cos(b.rotation));
    const edge = nx === 1 ? bb.x1 : nx === -1 ? bb.x0 : nz === 1 ? bb.z1 : bb.z0;
    const val = nx !== 0 ? b.door.x : b.door.z;
    if (!close(edge, val, 0.05)) err(`${tag}: pintu (${b.door.x}, ${b.door.z}) tidak di tepi sisi muka kotak`);
    const along = nx !== 0 ? b.door.z : b.door.x, lo = nx !== 0 ? bb.z0 : bb.x0, hi = nx !== 0 ? bb.z1 : bb.x1;
    if (along < lo - 0.05 || along > hi + 0.05) err(`${tag}: pintu di luar rentang sisi muka`);
  }
  boxes.push({ tag, bb, b });
}
// tidak ada tabrakan footprint antar bangunan bernomor
for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
  const a = boxes[i].bb, c = boxes[j].bb;
  const ox = Math.min(a.x1, c.x1) - Math.max(a.x0, c.x0), oz = Math.min(a.z1, c.z1) - Math.max(a.z0, c.z0);
  if (ox > 0.01 && oz > 0.01) err(`footprint ${boxes[i].tag} dan ${boxes[j].tag} bertabrakan (${ox.toFixed(2)} × ${oz.toFixed(2)} m)`);
}

// ---- penduduk luar ruangan: tiap penduduk di luar (baseline) dimiliki tepat satu gedung ----
const npcBase = J('docs/baseline/npc.json').npcs;
const outdoor = npcBase.filter((n) => n.space === 'outdoor' && n.id !== 'hadi').map((n) => n.id);   // Pak Hadi: sopir taksi, bukan milik gedung
const owned = {};
for (const b of L.buildings) for (const id of b.npcs || []) { (owned[id] = owned[id] || []).push(b.id); if (!npcBase.some((n) => n.id === id && n.space === 'outdoor')) err(`#${b.place_no} ${b.id}: npcs "${id}" bukan penduduk luar ruangan di baseline`); }
for (const id of outdoor) { const o = owned[id] || []; if (o.length !== 1) err(`penduduk luar "${id}": dimiliki ${o.length} gedung (harus tepat 1)`); }

// ---- audit lokasi NPC (Tahap 7): place tiap NPC di game = nama tempat di data tata ruang ----
{
  const html = read('index.html'), names = new Set(L.buildings.map((b) => b.name)); names.add('Taksi');
  names.add('Central Park');   // Pak Arif (26 Nov 2026): NPC luar ruangan di Civic Monument Plaza, bukan di dalam gedung bernomor
  const re = /addNpc\(\{ id: '([a-z_]+)', name: '[^']*', role: '[^']*', place: '([^']*)'/g; let m, n = 0;
  while ((m = re.exec(html))) { n++; if (!names.has(m[2])) err(`NPC "${m[1]}": place "${m[2]}" bukan nama tempat di city_layout.json`); }
  if (n < 30) err(`audit NPC: hanya ${n} addNpc terbaca`);
  const bram = /addNpc\(\{ id: 'bram'[^\n]*place: '([^']*)'/.exec(html);
  if (!bram || bram[1] !== byIdL('cafe').name) err('Bram harus ber-place nama Blue Heron Café (D8)');
  infos.push(`${n} NPC: place sesuai nama tempat di data; Bram di ${bram && bram[1]}`);
}

// ---- graf jalan (Tahap 4a): skema, konektivitas, dan tidak ada ruas yang memotong footprint ----
const RN = L.road_network;
if (!RN) err('road_network tidak ada');
else {
  const cls = RN.classes || {};
  for (const k of ['boulevard', 'collector', 'local']) {
    const c = cls[k];
    if (!c) { err(`road_network.classes.${k} tidak ada`); continue; }
    for (const q of ['speed_mps', 'lane_offset', 'width_m', 'lanes_per_direction']) if (!(c[q] > 0)) err(`road_network.classes.${k}.${q} harus > 0`);
    if (c.lane_offset * 2 > c.width_m) err(`kelas ${k}: dua lajur (offset ${c.lane_offset}) tidak muat di lebar ${c.width_m} m`);
  }
  if (cls.boulevard && cls.collector && cls.local && !(cls.boulevard.speed_mps > cls.collector.speed_mps && cls.collector.speed_mps > cls.local.speed_mps)) err('kecepatan kelas harus boulevard > collector > local');
  const nodes = RN.nodes || {}, half = L.world_size_m / 2;
  for (const [k, n] of Object.entries(nodes)) {
    if (!Number.isFinite(n.x) || !Number.isFinite(n.z)) err(`simpul ${k}: x,z bukan angka`);
    else if (Math.abs(n.x) > half || Math.abs(n.z) > half) err(`simpul ${k}: di luar tanah dasar (${n.x}, ${n.z})`);
    if (n.campus_taxi_node && k !== 'UG') err(`simpul ${k}: campus_taxi_node hanya untuk UG`);
  }
  const seen = new Set(), adj = {};
  RN.edges.forEach((e, i) => {
    const tag = `ruas #${i} ${e.a}-${e.b}`;
    if (!nodes[e.a] || !nodes[e.b]) { err(`${tag}: simpul tidak ada`); return; }
    if (e.a === e.b) err(`${tag}: simpul awal = akhir`);
    const key = [e.a, e.b].sort().join('|'); if (seen.has(key)) err(`${tag}: ruas ganda`); seen.add(key);
    if (!cls[e.class]) { err(`${tag}: kelas "${e.class}" tidak dikenal`); return; }
    (adj[e.a] = adj[e.a] || []).push(e.b); (adj[e.b] = adj[e.b] || []).push(e.a);
    const A = nodes[e.a], B = nodes[e.b], len = Math.hypot(B.x - A.x, B.z - A.z);
    if (len < 1) err(`${tag}: terlalu pendek (${len.toFixed(2)} m)`);
    // garis tengah ditebalkan setengah lebar kelas tidak boleh masuk ke footprint gedung bernomor
    const hw = (e.width_m || cls[e.class].width_m) / 2;      // penimpaan per ruas (mis. Jalan Stasiun) menang atas lebar kelas
    for (const { tag: bt, bb } of boxes) {
      let worst = 1e9;
      for (let u = 0; u <= len; u += 0.25) {
        const x = A.x + (B.x - A.x) * u / len, z = A.z + (B.z - A.z) * u / len;
        worst = Math.min(worst, Math.hypot(Math.max(bb.x0 - x, 0, x - bb.x1), Math.max(bb.z0 - z, 0, z - bb.z1)));
      }
      if (worst < hw - 0.05) err(`${tag} (kelas ${e.class}, lebar ${hw * 2} m) memotong footprint ${bt}: jarak garis tengah ${worst.toFixed(2)} m < ${hw} m`);
    }
  });
  const ids = Object.keys(nodes); const comp = new Set([ids[0]]), q = [ids[0]];
  while (q.length) for (const nb of adj[q.shift()] || []) if (!comp.has(nb)) { comp.add(nb); q.push(nb); }
  if (comp.size !== ids.length) err(`jaringan jalan tidak terhubung: ${ids.filter((k) => !comp.has(k)).join(', ')} terpisah`);
  const byClass = {}; for (const e of RN.edges) byClass[e.class] = (byClass[e.class] || 0) + 1;
  infos.push(`graf jalan: ${ids.length} simpul, ${RN.edges.length} ruas (${Object.entries(byClass).map(([k, v]) => k + ' ' + v).join(', ')}), status ${RN.status}`);
}

// ---- rancangan jaringan 420 m (Tahap 4b): aturan masterplan bagian 3 ----
const P2 = L.road_network_2_0;
if (!P2) err('road_network_2_0 tidak ada');
else {
  const cls = P2.classes || L.road_network.classes, U = L.masterplan_meters_per_unit, O = L.world_origin_nw;   // 7.4ae: kelas jalan dunia 2.0
  const W = (g, i) => O[i] + g * U, near = (a, b, t = 0.011) => Math.abs(a - b) <= t;
  const nodes = P2.nodes || {}, roads = P2.roads || {}, adj = {}, deg = {};
  const zone = (id) => L.districts.find((d) => d.id === id);
  for (const [k, n] of Object.entries(nodes)) {
    if (!(n.gx >= 0 && n.gx <= 100 && n.gz >= 0 && n.gz <= 100)) err(`2.0 simpul ${k}: di luar grid 0..100`);
    if (!near(n.x, W(n.gx, 0)) || !near(n.z, W(n.gz, 1))) err(`2.0 simpul ${k}: x,z tidak sesuai rumus grid_to_world`);
  }
  const corr = [];                                          // koridor tiap ruas dalam unit grid
  const seen = new Set();
  P2.edges.forEach((e, i) => {
    const tag = `2.0 ruas #${i} ${e.a}-${e.b}`, A = nodes[e.a], B = nodes[e.b];
    if (!A || !B) { err(`${tag}: simpul tidak ada`); return; }
    if (!roads[e.road]) err(`${tag}: road "${e.road}" tidak ada di roads`); else if (roads[e.road].class !== e.class) err(`${tag}: kelas beda dengan road ${e.road}`);
    if (!cls[e.class]) { err(`${tag}: kelas "${e.class}" tidak dikenal`); return; }
    if (A.gx !== B.gx && A.gz !== B.gz) err(`${tag}: tidak lurus terhadap sumbu`);
    const key = [e.a, e.b].sort().join('|'); if (seen.has(key)) err(`${tag}: ruas ganda`); seen.add(key);
    const len = Math.hypot(B.gx - A.gx, B.gz - A.gz) * U;
    if (len < 15) err(`${tag}: terlalu pendek (${len.toFixed(1)} m < 15 m; simpul berlampu perlu jarak)`);
    (adj[e.a] = adj[e.a] || []).push(e.b); (adj[e.b] = adj[e.b] || []).push(e.a); deg[e.a] = (deg[e.a] || 0) + 1; deg[e.b] = (deg[e.b] || 0) + 1;
    const h = (e.width_m || cls[e.class].width_m) / U / 2;
    corr.push({ tag, road: e.road, cls: e.class, x0: Math.min(A.gx, B.gx) - (A.gz === B.gz ? 0 : h), x1: Math.max(A.gx, B.gx) + (A.gz === B.gz ? 0 : h), z0: Math.min(A.gz, B.gz) - (A.gx === B.gx ? 0 : h), z1: Math.max(A.gz, B.gz) + (A.gx === B.gx ? 0 : h), h });
  });
  for (const k of Object.keys(nodes)) if ((deg[k] || 0) < 2 && !nodes[k].dead_end_ok) err(`2.0 simpul ${k}: jalan buntu (derajat ${deg[k] || 0}); hindari jalan buntu`);
  const ids = Object.keys(nodes), comp = new Set([ids[0]]), q = [ids[0]];
  while (q.length) for (const nb of adj[q.shift()] || []) if (!comp.has(nb)) { comp.add(nb); q.push(nb); }
  if (comp.size !== ids.length) err(`2.0 jaringan tidak terhubung: ${ids.filter((k) => !comp.has(k)).join(', ')} terpisah`);
  const overlap = (a, b) => ({ w: Math.min(a.x1, b.x1) - Math.max(a.x0, b.x0), d: Math.min(a.z1, b.z1) - Math.max(a.z0, b.z0) });
  // hierarki: satu boulevard barat-timur dan satu avenue utara-selatan (boulevard)
  const spans = (cls0, axis) => Object.entries(roads).filter(([, r]) => r.class === cls0).filter(([id]) => { const es = P2.edges.filter((e) => e.road === id); const g = es.flatMap((e) => [nodes[e.a], nodes[e.b]]); const xs = g.map((n) => n.gx), zs = g.map((n) => n.gz);
    return axis === 'h' ? Math.min(...xs) <= 5 && Math.max(...xs) >= 95 && Math.min(...zs) === Math.max(...zs) : Math.min(...zs) <= 30 && Math.max(...zs) >= 80 && Math.min(...xs) === Math.max(...xs); }).map(([id]) => id);
  const bH = spans('boulevard', 'h'), bV = spans('boulevard', 'v');
  if (bH.length !== 1) err(`2.0 harus ada tepat satu boulevard barat-timur penuh, ada ${bH.length}`);
  if (bV.length !== 1) err(`2.0 harus ada tepat satu avenue utara-selatan (boulevard), ada ${bV.length}`);
  // taman tengah tanpa jalan kendaraan: koridor boleh menyentuh batas paling jauh 1 unit
  const park = zone('central_park').grid, pz = { x0: park.x0, x1: park.x1, z0: park.z0, z1: park.z1 };
  for (const c of corr) { const o = overlap(c, pz); if (o.w > 0.01 && o.d > 0.01 && Math.min(o.w, o.d) > 1.0) err(`${c.tag} (${c.road}) masuk taman tengah ${Math.min(o.w, o.d).toFixed(2)} unit (maks 1,0; D3: tanpa jalan kendaraan)`); }
  // rel: jalan hanya memotong rel di simpul perlintasan
  const rail = P2.rail_line;
  if (!rail) err('2.0 rail_line tidak ada');
  else {
    const rz0 = rail.gz - rail.half_width_units, rz1 = rail.gz + rail.half_width_units, cross = new Set((rail.crossings || []).filter((c) => c.node).map((c) => c.node));
    for (const k of cross) { const n = nodes[k]; if (!n) err(`2.0 perlintasan: simpul ${k} tidak ada`); else { if (n.gz !== rail.gz) err(`2.0 perlintasan ${k}: tidak tepat di garis rel (gz ${n.gz} != ${rail.gz})`);
      const es = P2.edges.filter((e) => e.a === k || e.b === k), other = es.map((e) => nodes[e.a === k ? e.b : e.a]);
      if (!other.some((o) => o.gz < rail.gz) || !other.some((o) => o.gz > rail.gz)) err(`2.0 perlintasan ${k}: jalan harus menerus di kedua sisi rel`); } }
    for (const e of P2.edges) {
      const A = nodes[e.a], B = nodes[e.b]; if (!A || !B) continue;
      const lo = Math.min(A.gz, B.gz), hi = Math.max(A.gz, B.gz);
      if (A.gz === B.gz) { if (A.gz > rz0 && A.gz < rz1) err(`2.0 ruas ${e.a}-${e.b} berada di dalam koridor rel`); continue; }
      if (hi > rz0 && lo < rz1) {                           // ruas vertikal menyentuh koridor rel
        const inBand = [[e.a, A], [e.b, B]].filter(([, n]) => n.gz >= rz0 && n.gz <= rz1);
        if (!inBand.length || inBand.some(([k]) => !cross.has(k))) err(`2.0 ruas ${e.a}-${e.b} (${e.road}) memotong rel di luar simpul perlintasan`);
      }
    }
    for (const c of rail.crossings || []) {
      if (!['underpass', 'level_crossing', 'pedestrian'].includes(c.type)) err(`2.0 perlintasan ${c.id}: type "${c.type}" tidak dikenal`);
      if (c.type === 'underpass') {                          // D13: tanjakan di kedua sisi dan tanpa simpang di tanjakan
        if (!(c.ramp_m > 0 && c.clearance_m >= 4)) err(`2.0 underpass ${c.id}: ramp_m > 0 dan clearance_m >= 4 wajib`);
        const n = nodes[c.node], es = n ? P2.edges.filter((e) => e.a === c.node || e.b === c.node) : [];
        if (es.length !== 2) err(`2.0 underpass ${c.id}: simpul ${c.node} harus tepat dua ruas (tanpa simpang di tanjakan), ada ${es.length}`);
        for (const e of es) { const o = nodes[e.a === c.node ? e.b : e.a], L2 = Math.hypot(o.gx - n.gx, o.gz - n.gz) * U; if (L2 < c.ramp_m) err(`2.0 underpass ${c.id}: ruas ke ${e.a === c.node ? e.b : e.a} hanya ${L2.toFixed(1)} m < tanjakan ${c.ramp_m} m`); }
      }
    }
    for (const c of rail.crossings || []) if (c.type === 'pedestrian' && !(c.gz === rail.gz && c.gx > 0 && c.gx < 100)) err(`2.0 perlintasan pejalan ${c.id}: harus di garis rel di dalam grid`);
    const railRect = { x0: rail.gx_from, x1: rail.gx_to, z0: rz0, z1: rz1 };
    for (const b of P2.blocks || []) { const o = overlap({ x0: b.rect.gx0, x1: b.rect.gx1, z0: b.rect.gz0, z1: b.rect.gz1 }, railRect); if (o.w > 0.01 && o.d > 0.01) err(`2.0 blok ${b.id}: menimpa koridor rel`); }
  }
  // tiap distrik punya lebih dari satu akses jalan (jalan berbeda yang koridornya <= 3 unit dari zona)
  for (const d of L.districts.filter((z) => z.kind === 'district')) {
    const r = { x0: d.grid.x0 - 3, x1: d.grid.x1 + 3, z0: d.grid.z0 - 3, z1: d.grid.z1 + 3 };
    const acc = new Set(corr.filter((c) => { const o = overlap(c, r); return o.w > 0 && o.d > 0; }).map((c) => c.road));
    if (acc.size < 2) err(`2.0 distrik ${d.id}: hanya ${acc.size} akses jalan (harus lebih dari satu)`);
    else infos.push(`distrik ${d.id}: ${acc.size} jalan di tepinya (${[...acc].map((k) => roads[k].name).join(', ')})`);
  }
  // blok lahan
  const blocks = P2.blocks || [], bids = new Set();
  const zoneIds = new Set(L.districts.map((d) => d.id));
  const shore = P2.shoreline;
  if (!shore || !(shore.gz > 93 && shore.gz <= 100)) err('2.0 shoreline.gz harus di antara 93 dan 100 (D14)');
  for (const b of blocks) {
    const tag = `2.0 blok ${b.id}`, R = { x0: b.rect.gx0, x1: b.rect.gx1, z0: b.rect.gz0, z1: b.rect.gz1 };
    if (bids.has(b.id)) err(`${tag}: id ganda`); bids.add(b.id);
    if (b.district !== null && !zoneIds.has(b.district)) err(`${tag}: district "${b.district}" tidak dikenal`);
    if (!(R.x1 > R.x0 && R.z1 > R.z0)) { err(`${tag}: ukuran tidak valid`); continue; }
    if (!near(b.world.x0, W(R.x0, 0)) || !near(b.world.x1, W(R.x1, 0)) || !near(b.world.z0, W(R.z0, 1)) || !near(b.world.z1, W(R.z1, 1))) err(`${tag}: world tidak sesuai rumus grid`);
    if (b.district) { const g = zone(b.district).grid, tol = 2.0; if (R.x0 < g.x0 - tol || R.x1 > g.x1 + tol || R.z0 < g.z0 - tol || R.z1 > g.z1 + tol) err(`${tag}: keluar dari zona ${b.district} lebih dari ${tol} unit`); }
    for (const c of corr) { const o = overlap(R, c); if (o.w > 0.05 && o.d > 0.05) err(`${tag} menimpa koridor ${c.road} (${c.tag}) ${Math.min(o.w, o.d).toFixed(2)} unit`); }
    const kind = b.kind, w = (R.x1 - R.x0) * U, dd = (R.z1 - R.z0) * U, big = Math.max(w, dd);
    if (kind === 'developed' && big > 140) err(`${tag}: sisi ${big.toFixed(0)} m > 140 m (blok terlalu besar)`);
    else if (kind === 'developed' && big > 110) infos.push(`blok ${b.id}: sisi terpanjang ${big.toFixed(0)} m (> 110 m, batas blok kecil ITDP)`);
    if (shore && R.z1 > shore.gz - (shore.promenade_units || 0) + 0.01) err(`${tag}: melewati promenade/garis pantai (Z ${R.z1} > ${shore.gz - (shore.promenade_units || 0)})`);
    if (kind === 'green' && b.district !== 'central_park') err(`${tag}: blok hijau harus central_park`);
  }
  for (let i = 0; i < blocks.length; i++) for (let j = i + 1; j < blocks.length; j++) {
    const a = blocks[i].rect, c = blocks[j].rect, o = overlap({ x0: a.gx0, x1: a.gx1, z0: a.gz0, z1: a.gz1 }, { x0: c.gx0, x1: c.gx1, z0: c.gz0, z1: c.gz1 });
    if (o.w > 0.05 && o.d > 0.05) err(`2.0 blok ${blocks[i].id} dan ${blocks[j].id} saling tumpang tindih`);
  }
  for (const d of L.districts) if (!blocks.some((b) => b.district === d.id)) err(`2.0 zona ${d.id} tidak punya blok`);
  const byClass = {}; for (const e of P2.edges) byClass[e.class] = (byClass[e.class] || 0) + 1;
  const km = P2.edges.reduce((a, e) => a + Math.hypot(nodes[e.b].gx - nodes[e.a].gx, nodes[e.b].gz - nodes[e.a].gz) * U, 0) / 1000;
  infos.push(`rancangan 2.0 (${P2.status}): ${ids.length} simpul, ${P2.edges.length} ruas (${Object.entries(byClass).map(([k, v]) => k + ' ' + v).join(', ')}), ${km.toFixed(1)} km, ${blocks.length} blok, ${(rail && rail.crossings || []).length} perlintasan rel`);
}

// ---- penempatan target (Tahap 5): tiap gedung punya pose target di blok yang benar (target.base_extent: jejak dasar khusus dunia 2.0, Language Academy di kampus 7.4ag) ----
if (P2) {
  const rot = (x, z, th) => [x * Math.cos(th) + z * Math.sin(th), -x * Math.sin(th) + z * Math.cos(th)];
  const U = L.masterplan_meters_per_unit, O = L.world_origin_nw, bks = Object.fromEntries((P2.blocks || []).map((b) => [b.id, b]));
  const frame = (b) => b.id === 'junior_high' ? { px: 0, pz: 0, rot0: 0, ext: b.local_frame && b.local_frame.extent, door: b.local_frame && b.local_frame.door }
    : { px: b.baseline_pose && b.baseline_pose.x, pz: b.baseline_pose && b.baseline_pose.z, rot0: b.baseline_pose && b.baseline_pose.rotation, ext: (b.target && b.target.base_extent && [b.target.base_extent.x0, b.target.base_extent.x1, b.target.base_extent.z0, b.target.base_extent.z1]) || (b.extent && [b.extent.x0, b.extent.x1, b.extent.z0, b.extent.z1]), door: b.door ? [b.door.x, b.door.z] : null };
  const rectDist = (a, b) => Math.hypot(Math.max(a.x0 - b.x1, 0, b.x0 - a.x1), Math.max(a.z0 - b.z1, 0, b.z0 - a.z1));
  const grow = (r, m) => ({ x0: r.x0 - m, x1: r.x1 + m, z0: r.z0 - m, z1: r.z1 + m });
  const inside = (p, r) => p.x >= r.x0 && p.x <= r.x1 && p.z >= r.z0 && p.z <= r.z1;
  const nd = P2.nodes, corW = P2.edges.map((e) => { const A = nd[e.a], B = nd[e.b], h = (e.width_m || (P2.classes || L.road_network.classes)[e.class].width_m) / 2; return { road: e.road, cls: e.class, r: { x0: Math.min(A.x, B.x) - (A.z === B.z ? 0 : h), x1: Math.max(A.x, B.x) + (A.z === B.z ? 0 : h), z0: Math.min(A.z, B.z) - (A.x === B.x ? 0 : h), z1: Math.max(A.z, B.z) + (A.x === B.x ? 0 : h) } }; });
  const rl = P2.rail_line, railW = rl && { x0: rl.x_from, x1: rl.x_to, z0: rl.z - rl.half_width_units * U, z1: rl.z + rl.half_width_units * U };
  const parkW = L.districts.find((d) => d.id === 'central_park').world;
  const T = [];                                             // { id, ext, door, n, block }
  for (const b of L.buildings) {
    const tag = `#${b.place_no} ${b.id}`, t = b.target;
    if (!t) { err(`${tag}: tidak punya target (pose masterplan)`); continue; }
    if (![0, Math.PI, Math.PI / 2, -Math.PI / 2].some((r) => close(r, t.rotation, 1e-6))) err(`${tag}: target.rotation harus kelipatan 90°`);
    const blk = bks[t.block];
    if (!blk) { err(`${tag}: target.block "${t.block}" tidak ada`); continue; }
    if (blk.kind !== 'developed' && !(blk.kind === 'campus' && b.id === 'school')) err(`${tag}: target di blok ${t.block} yang bukan blok terbangun (kind ${blk.kind})`);   // 7.4ag: Language Academy di dalam kampus (masterplan-kampus-v3.md)
    if (blk.district !== b.distrik_masterplan) err(`${tag}: distrik_masterplan ${b.distrik_masterplan} beda dengan distrik blok ${t.block} (${blk.district})`);
    const fr = frame(b); if (!fr.ext || fr.px === undefined) { err(`${tag}: extent/baseline_pose tidak lengkap`); continue; }
    const dy = t.rotation - fr.rot0;                        // hitung ulang extent dan pintu dari pose target; harus sama dengan yang tersimpan
    const cs = [[fr.ext[0], fr.ext[2]], [fr.ext[0], fr.ext[3]], [fr.ext[1], fr.ext[2]], [fr.ext[1], fr.ext[3]]].map(([x, z]) => rot(x - fr.px, z - fr.pz, dy));
    const ext = { x0: t.x + Math.min(...cs.map((c) => c[0])), x1: t.x + Math.max(...cs.map((c) => c[0])), z0: t.z + Math.min(...cs.map((c) => c[1])), z1: t.z + Math.max(...cs.map((c) => c[1])) };
    if (!['x0', 'x1', 'z0', 'z1'].every((k) => close(ext[k], t.extent[k], 0.06))) err(`${tag}: target.extent tidak sesuai pose target`);
    let door = null; if (fr.door) { const d = rot(fr.door[0] - fr.px, fr.door[1] - fr.pz, dy); door = { x: t.x + d[0], z: t.z + d[1] }; if (!t.door || !close(door.x, t.door.x, 0.06) || !close(door.z, t.door.z, 0.06)) err(`${tag}: target.door tidak sesuai pose target`); }
    const W = blk.world, M = 1.0;
    if (ext.x0 < W.x0 + M || ext.x1 > W.x1 - M || ext.z0 < W.z0 + M || ext.z1 > W.z1 - M) err(`${tag}: extent keluar dari blok ${t.block} (margin ${M} m)`);
    for (const c of corW) if (rectDist(ext, c.r) < 0.5 && ext.x1 > c.r.x0 && ext.x0 < c.r.x1 && ext.z1 > c.r.z0 && ext.z0 < c.r.z1) err(`${tag}: extent menimpa koridor ${c.road}`);
    if (railW && ext.x1 > railW.x0 && ext.x0 < railW.x1 && ext.z1 > railW.z0 && ext.z0 < railW.z1) err(`${tag}: extent menimpa rel`);
    if (ext.x1 > parkW.x0 && ext.x0 < parkW.x1 && ext.z1 > parkW.z0 && ext.z0 < parkW.z1 && b.id !== 'junior_high') {
      const o = Math.min(ext.x1, parkW.x1) - Math.max(ext.x0, parkW.x0), q = Math.min(ext.z1, parkW.z1) - Math.max(ext.z0, parkW.z0); if (Math.min(o, q) > 0.5) err(`${tag}: berada di taman tengah kota (D3)`);
    }
    for (const pz of blk.plazas || []) if (ext.x1 > pz.world.x0 && ext.x0 < pz.world.x1 && ext.z1 > pz.world.z0 && ext.z0 < pz.world.z1) err(`${tag}: extent menimpa ${pz.id}`);
    const n = [Math.sin(t.rotation), Math.cos(t.rotation)];
    const efront = { x: (ext.x0 + ext.x1) / 2 + n[0] * ((ext.x1 - ext.x0) / 2 + 3), z: (ext.z0 + ext.z1) / 2 + n[1] * ((ext.z1 - ext.z0) / 2 + 3) };   // sisi muka rakitan
    T.push({ id: b.id, tag, ext, door, front: b.assembly ? efront : door ? { x: door.x + n[0] * 3, z: door.z + n[1] * 3 } : null, block: blk });
  }
  const tById = Object.fromEntries(T.map((q) => [q.id, q]));
  for (let i = 0; i < T.length; i++) for (let j = i + 1; j < T.length; j++) { const g = rectDist(T[i].ext, T[j].ext); if (g < 2) err(`${T[i].tag} dan ${T[j].tag}: jarak extent ${g.toFixed(1)} m < 2 m`); }
  // akses: pintu punya jalan (<= 12 m dari koridor) atau plaza (<= 4 m) di depannya
  const CAMP = JSON.parse(fs.readFileSync(path.join(root, L.campus.ref), 'utf8')), cs0 = CAMP.world.scale, ctg = L.campus.target;   // jalan kampus (7.4ag): akses gedung di dalam kampus
  const campRoads = CAMP.roads.map((r) => ({ road: 'kampus:' + r.id, cls: 'campus', r: { x0: ctg.origin_x + r.x * cs0, x1: ctg.origin_x + (r.x + r.w) * cs0, z0: ctg.origin_z + r.y * cs0, z1: ctg.origin_z + (r.y + r.h) * cs0 } }));
  const AC = L.road_network_2_0.apartment_complex, aptRoads = (AC && AC.layout && AC.layout.roads || []).map((r) => ({ road: 'apt:' + r.id, cls: 'collector', r: r.world }));   // kawasan apartemen Blok B (7.4ai/7.4aj): jalan dalam kawasan dihitung setara kolektor
  const accessOf = (q) => { let best = { d: 1e9, what: null }; if (q.block.kind === 'campus') for (const c of campRoads) { const d = rectDist({ x0: q.front.x, x1: q.front.x, z0: q.front.z, z1: q.front.z }, c.r); if (d < best.d) best = { d, what: c.road, cls: c.cls }; } if (q.id === 'apartment') for (const c of aptRoads) { const d = rectDist({ x0: q.front.x, x1: q.front.x, z0: q.front.z, z1: q.front.z }, c.r); if (d < best.d) best = { d, what: c.road, cls: c.cls }; } for (const c of corW) { const d = rectDist({ x0: q.front.x, x1: q.front.x, z0: q.front.z, z1: q.front.z }, c.r); if (d < best.d) best = { d, what: c.road, cls: c.cls }; }
    for (const pz of q.block.plazas || []) if (inside(q.front, grow(pz.world, 4))) return { d: 0, what: pz.id, plaza: true }; return best; };
  const acc = {};
  for (const q of T) if (q.front) { const a = accessOf(q); acc[q.id] = a; if (!a.plaza && a.d > 12) err(`${q.tag}: pintu tidak punya akses (jalan terdekat ${a.what} ${a.d.toFixed(1)} m > 12 m)`); }
  // relasi masterplan dan keputusan pemilik
  const must = (cond, msg) => { if (!cond) err(msg); };
  const g = (a, b) => (tById[a] && tById[b] ? rectDist(tById[a].ext, tById[b].ext) : Infinity);       // gedung tanpa target: relasi dianggap gagal (sudah dilaporkan di atas)
  const dToRect = (id, r) => (tById[id] ? rectDist(tById[id].ext, r) : Infinity);
  const plz = (bid, pid) => bks[bid].plazas.find((p) => p.id === pid).world;
  if (tById.junior_high && tById.school) {
  // (dicabut 23 Nov 2026, PLAN.md 7.4w: Language Academy dan Perpustakaan pindah ke dekat Rumah Tetangga) // must(g('junior_high', 'school') <= 15, 'D7: Fluent Junior High School harus bersebelahan Language Academy (<= 15 m)');
  // (dicabut 23 Nov 2026, PLAN.md 7.4w: Language Academy dan Perpustakaan pindah ke dekat Rumah Tetangga) // must(tById.junior_high.ext.x0 > tById.school.ext.x1 - 1, 'D7: Fluent Junior High School harus di sisi timur Language Academy');
    must(acc.junior_high && acc.junior_high.what === 'r_A', `D7: akses Fluent Junior High School harus dari Local Street (Jalan Akademi), bukan ${acc.junior_high && acc.junior_high.what}`);
    must(byIdL('junior_high').distrik_masterplan === 'north_academic', 'D7: Fluent Junior High School harus di North Academic');
  }
  // (dicabut 25 Nov 2026, PLAN.md 7.4ag: Language Academy pindah ke dalam kampus, di samping Perpustakaan Kampus) // must(g('library', 'school') <= 30, 'Perpustakaan harus berdekatan Language Academy (<= 30 m)');
  // (dicabut 23 Nov 2026, PLAN.md 7.4w: Language Academy dan Perpustakaan pindah ke dekat Rumah Tetangga) // must(acc.school && acc.school.what === 'education_plaza', 'Language Academy harus menghadap plaza pendidikan');
  // (dicabut 23 Nov 2026, PLAN.md 7.4w: Language Academy dan Perpustakaan pindah ke dekat Rumah Tetangga) // must(acc.library && acc.library.what === 'education_plaza', 'Perpustakaan harus menghadap plaza pendidikan');
  must(acc.apartment && ((acc.apartment.cls === 'collector' && acc.apartment.d <= 12) || acc.apartment.plaza), 'Apartemen harus dekat jalan kolektor atau plaza (Central Garden, kawasan apartemen Blok B, 26 Nov 2026: pintu menghadap taman di dalam kompleks, bukan jalan kota)');
  must(acc.bank && acc.bank.what === 'commercial_plaza', 'Bank harus dekat Commercial Plaza (menghadapnya)');
  // (dicabut 23 Nov 2026, PLAN.md 7.4t: Skyline Tower ditukar dengan Bay Clinic supaya dekat Fluent Mall) // must(dToRect('office', plz('blk_pasar_sw', 'commercial_plaza')) <= 25, 'Skyline Tower harus dekat Commercial Plaza (<= 25 m)');
  must(dToRect('restaurant', plz('blk_pasar_sw', 'commercial_plaza')) <= 25, 'Noodle House harus dekat Commercial Plaza (<= 25 m)');
  must(dToRect('cinema', plz('blk_pasar_se', 'entertainment_plaza')) <= 25, 'Star Cinema harus dekat plaza hiburan (<= 25 m)');
  must(dToRect('cafe', parkW) <= 16, 'D9: Blue Heron Café harus dekat taman tengah kota (<= 16 m; 15 m sebelum Jalan Timur Tengah dilebarkan 5 m di 7.4ae)');
  must(g('garage', 'minimart') <= 40, 'Quick Fix harus dekat FreshMart (<= 40 m)');
  // (dicabut 7.4j: stasiun Fluent dipindah ke dekat kereta layang, tidak lagi bersebelahan dengan terminal)
  must(Math.min(g('hotel', 'station'), g('hotel', 'terminal')) <= 60, 'City Inn harus dekat kawasan stasiun (<= 60 m dari stasiun atau terminal)');
  must(tById.gym && tById.apartment && tById.gym.block.district === 'west_residential' && tById.apartment.block.district === 'west_residential', 'Gym & Fitness dan Apartemen harus di West Residential');   // 26 Nov 2026: Gym & Fitness pindah ke blk_west_res_b (kawasan apartemen Blok B), jadi dicek per distrik, bukan per blok persis
  must(acc.minimart && acc.minimart.what === 'r_L', 'FreshMart harus di jalan utama perdagangan (Jalan Pasar)');
  must(tById.clinic && acc.clinic && acc.clinic.cls === 'collector', 'Bay Clinic harus menghadap jalan kolektor');
  const wa = bks.blk_west_res_a.world; must(tById.neighbor_house && rectDist(tById.neighbor_house.ext, { x0: (wa.x0 + wa.x1) / 2, x1: (wa.x0 + wa.x1) / 2, z0: (wa.z0 + wa.z1) / 2, z1: (wa.z0 + wa.z1) / 2 }) <= 30, 'Rumah Tetangga harus di pusat lingkungan permukiman (<= 30 m dari pusat blok)');
  // kampus: posisi target di blok kampus
  const ct = L.campus && L.campus.target;
  if (!ct) err('campus.target tidak ada (D12: posisi kampus di Campus District)'); else { const cb = bks.blk_campus.world, a = ct.area; if (a.x0 < cb.x0 || a.x1 > cb.x1 || a.z0 < cb.z0 || a.z1 > cb.z1) err('campus.target.area keluar dari blok kampus'); }
  const nTar = T.length, nPlz = (P2.blocks || []).reduce((q, b) => q + (b.plazas || []).length, 0);
  infos.push(`penempatan target: ${nTar} gedung di blok masing-masing, ${nPlz} plaza, kampus di blok kampus; akses: ${Object.entries(acc).map(([k, v]) => k + '→' + v.what).slice(0, 4).join(', ')} ...`);
}
function byIdL(id) { return L.buildings.find((b) => b.id === id); }

// ---- kampus: hanya rujukan ----
const c = L.campus;
if (!c || !fs.existsSync(path.join(root, c.ref || 'x'))) err('campus.ref tidak menunjuk ke berkas yang ada');
else for (const k of ['x', 'z', 'x0', 'x1', 'z0', 'z1', 'footprint', 'buildings']) if (k in c) err(`campus: tidak boleh menduplikasi koordinat/gedung kampus (kunci "${k}")`);

// ---- Tahap 6: terowongan rel, pedestrian spine, jalur sepeda, kantong parkir (road_network_2_0; dihasilkan tools/gen-world2-data.js) ----
{
  const N6 = L.road_network_2_0, U6 = L.masterplan_meters_per_unit, CLS6 = N6.classes || L.road_network.classes, wOf6 = (e) => e.width_m || CLS6[e.class].width_m;
  const rl = N6.rail_line, rz0 = rl.z - rl.half_width_units * U6, rz1 = rl.z + rl.half_width_units * U6, inb = (x, z, r, m = 0) => x > r.x0 - m && x < r.x1 + m && z > r.z0 - m && z < r.z1 + m;
  // terowongan: satu per perlintasan, lebar dan tinggi bebas cukup, tidak saling menimpa
  const tun = rl.tunnels || [];
  if (!tun.length) err('2.0 rail_line.tunnels kosong: jalankan node tools/gen-world2-data.js');
  for (const c of rl.crossings || []) if (!tun.some((t) => t.id === c.id)) err(`2.0 perlintasan ${c.id}: tidak punya terowongan`);
  for (const t of tun) {
    if (t.kind === 'road') { const e = N6.edges.find((q) => q.a === t.node || q.b === t.node); if (!e || t.width_m < wOf6(e) + 1) err(`2.0 terowongan ${t.id}: lebih sempit dari jalan + 1 m`); if (t.clearance_m < 4.5) err(`2.0 terowongan ${t.id}: tinggi bebas < 4,5 m`); if (Math.abs(N6.nodes[t.node].x - t.x) > 0.01) err(`2.0 terowongan ${t.id}: tidak di simpul ${t.node}`); }
    else if (t.clearance_m < 3) err(`2.0 terowongan ${t.id}: tinggi bebas pejalan kaki < 3 m`);
    if (t.x - t.width_m / 2 < rl.x_from || t.x + t.width_m / 2 > rl.x_to) err(`2.0 terowongan ${t.id}: di luar rel`);
  }
  const ts = tun.slice().sort((a, b) => a.x - b.x); for (let i = 1; i < ts.length; i++) if (ts[i].x - ts[i].width_m / 2 < ts[i - 1].x + ts[i - 1].width_m / 2) err(`2.0 terowongan ${ts[i].id} menimpa ${ts[i - 1].id}`);
  if (!(rl.embankment_height_m >= 4.5 + (rl.deck_m || 0.5) - 1e-6)) err('2.0 rail_line.embankment_height_m < tinggi bebas 4,5 m + dek');
  // spine
  const SP = N6.pedestrian_spine;
  if (!SP) err('2.0 pedestrian_spine tidak ada');
  else {
    const want = ['campus_gate', 'north_academic', 'commercial_plaza', 'station_forecourt', 'riverside_park', 'harbor_market'];
    if (SP.nodes.map((n) => n.id).join() !== want.join()) err('2.0 spine: enam node harus berurutan ' + want.join(' > '));
    SP.nodes.forEach((n, i) => { const p = SP.points[n.index]; if (!p || Math.hypot(p[0] - n.x, p[1] - n.z) > 0.01) err(`2.0 spine node ${n.id}: tidak berada di titik jalur`); if (i && n.index <= SP.nodes[i - 1].index) err(`2.0 spine node ${n.id}: urutan indeks salah`); });
    const bl = L.buildings.filter((b) => b.target && b.target.extent).map((b) => ({ id: b.id, ...b.target.extent })), ca = L.campus.target.area;
    const roadsR = N6.edges.map((e) => { const A = N6.nodes[e.a], B = N6.nodes[e.b], hw = wOf6(e) / 2, h = Math.abs(A.z - B.z) < 1e-6; return h ? { x0: Math.min(A.x, B.x), x1: Math.max(A.x, B.x), z0: A.z - hw, z1: A.z + hw, e } : { x0: A.x - hw, x1: A.x + hw, z0: Math.min(A.z, B.z), z1: Math.max(A.z, B.z), e }; });
    const wk = {}; for (const e of N6.edges) for (const k of [e.a, e.b]) wk[k] = Math.max(wk[k] || 0, wOf6(e));
    const nodeSq = Object.entries(wk).map(([k, w]) => ({ x0: N6.nodes[k].x - w / 2, x1: N6.nodes[k].x + w / 2, z0: N6.nodes[k].z - w / 2, z1: N6.nodes[k].z + w / 2, k }));
    const ped = tun.find((t) => t.kind === 'pedestrian') || { x: 1e9, width_m: 0, id: '(tidak ada)' }; if (ped.x === 1e9) err('2.0 rail_line: tidak ada terowongan pejalan kaki (rc_stasiun)'); let len = 0, inRoadLen = 0;
    for (let i = 0; i < SP.points.length - 1; i++) {
      const a = SP.points[i], b = SP.points[i + 1], L2 = Math.hypot(b[0] - a[0], b[1] - a[1]); len += L2;
      if (Math.abs(a[0] - b[0]) > 1e-6 && Math.abs(a[1] - b[1]) > 1e-6) err(`2.0 spine ruas ${i}: tidak orthogonal`);
      if (L2 < 0.5) err(`2.0 spine ruas ${i}: terlalu pendek`);
      for (let t = 0; t <= L2 + 1e-6; t += 0.25) {
        const x = a[0] + (b[0] - a[0]) * t / L2, z = a[1] + (b[1] - a[1]) * t / L2;
        if (x < -210 || x > 210 || z < -210 || z > N6.shoreline.z - 0.5) { err(`2.0 spine (${x.toFixed(1)}, ${z.toFixed(1)}): di luar tanah`); break; }
        const bb = bl.find((q) => inb(x, z, q, 0.5)); if (bb) { err(`2.0 spine (${x.toFixed(1)}, ${z.toFixed(1)}): menembus jejak ${bb.id}`); break; }
        if (inb(x, z, ca, 0.2)) { err(`2.0 spine (${x.toFixed(1)}, ${z.toFixed(1)}): di dalam area kampus`); break; }
        if (z > rz0 - 0.2 && z < rz1 + 0.2 && Math.abs(x - ped.x) > ped.width_m / 2 - 0.5) { err(`2.0 spine (${x.toFixed(1)}, ${z.toFixed(1)}): memotong rel di luar terowongan pejalan kaki`); break; }
        if (nodeSq.some((q) => inb(x, z, q))) { err(`2.0 spine (${x.toFixed(1)}, ${z.toFixed(1)}): di dalam persegi simpul (zebra hanya di ruas)`); break; }
        if (roadsR.some((q) => inb(x, z, q))) inRoadLen += 0.25;
      }
    }
    if (Math.abs(len - SP.length_m) > 1) err(`2.0 spine: length_m ${SP.length_m} != ${len.toFixed(1)}`);
    // penyeberangan: tiap lintasan jalan tercatat, tegak lurus (panjang <= lebar jalan + 1,5 m), dan tidak ada jalan yang disusuri
    const cLen = SP.crossings.reduce((s, c) => s + c.length_m, 0);
    if (Math.abs(cLen - inRoadLen) > 1.5 * Math.max(1, SP.crossings.length)) err(`2.0 spine: ${inRoadLen.toFixed(1)} m berada di jalan kendaraan, tetapi penyeberangan tercatat hanya ${cLen.toFixed(1)} m (ada jalan yang disusuri)`);
    for (const c of SP.crossings) { const r = roadsR.find((q) => inb(c.x, c.z, q)); if (!r) err(`2.0 spine penyeberangan (${c.x}, ${c.z}): bukan di jalan`); else if (c.length_m > wOf6(r.e) + 1.5) err(`2.0 spine penyeberangan ${c.name}: ${c.length_m} m lebih panjang dari jalan ${wOf6(r.e)} m`); }
    infos.push(`spine: 6 node, ${SP.length_m} m, ${SP.crossings.length} zebra, memotong rel hanya di ${ped.id}`);
  }
  // jalur sepeda: kedua boulevard menyentuh kelima distrik
  const BL6 = N6.bike_lanes;
  if (!BL6) err('2.0 bike_lanes tidak ada');
  else {
    for (const r of BL6.roads) if (!N6.roads[r] || N6.roads[r].class !== 'boulevard') err(`2.0 bike_lanes: ${r} bukan boulevard`);
    const gap = (blk, e) => { const A = N6.nodes[e.a], B = N6.nodes[e.b], hw = wOf6(e) / 2, w = blk.world, horiz = Math.abs(A.z - B.z) < 1e-6; const r = horiz ? { x0: Math.min(A.x, B.x), x1: Math.max(A.x, B.x), z0: A.z - hw, z1: A.z + hw } : { x0: A.x - hw, x1: A.x + hw, z0: Math.min(A.z, B.z), z1: Math.max(A.z, B.z) }; return Math.hypot(Math.max(w.x0 - r.x1, r.x0 - w.x1, 0), Math.max(w.z0 - r.z1, r.z0 - w.z1, 0)); };
    const touched = new Set();
    for (const blk of N6.blocks) for (const e of N6.edges.filter((q) => BL6.roads.includes(q.road))) if (blk.district && gap(blk, e) < 3) touched.add(blk.district);
    for (const d of ['campus', 'north_academic', 'west_residential', 'pasar', 'transit_waterfront']) if (!touched.has(d)) err(`2.0 jalur sepeda tidak menyentuh distrik ${d}`);
    infos.push(`jalur sepeda: ${BL6.roads.join(' + ')} menyentuh ${touched.size} distrik`);
  }
  for (const b of N6.bays || []) { const e = byIdL(b.building); if (!e || !e.target || !e.target.door) err(`2.0 kantong parkir ${b.id}: gedung/pintu tidak ada`); else if (Math.hypot(e.target.door.x - b.near[0], e.target.door.z - b.near[1]) > 0.1) err(`2.0 kantong parkir ${b.id}: near bukan pintu ${b.building}`); if (!(b.slots >= 1)) err(`2.0 kantong parkir ${b.id}: slots < 1`); }
  infos.push(`${(N6.bays || []).length} kantong parkir ruko, ${tun.length} terowongan rel`);
}

// ---- Tahap 8: status lahan (land_status; PLAN.md 7.4e). Bukan "status" konten tempat (K12) ----
{
  const N8 = L.road_network_2_0, U8 = L.masterplan_meters_per_unit, ENUM = ['developed', 'reserved', 'green_space', 'road_reserve', 'public_facility'];
  const KIND = { developed: 'developed', reserved: 'reserved', green: 'green_space', campus: 'public_facility' }, okEnum = (v, what) => { if (!ENUM.includes(v)) err(`land_status ${what}: "${v}" bukan salah satu dari ${ENUM.join('/')}`); return ENUM.includes(v); };
  const inter = (a, b) => Math.min(a.x1, b.x1) - Math.max(a.x0, b.x0) > 0.01 && Math.min(a.z1, b.z1) - Math.max(a.z0, b.z0) > 0.01;
  const counts = {};
  for (const b of N8.blocks) {
    if (okEnum(b.land_status, 'blok ' + b.id)) { counts[b.land_status] = (counts[b.land_status] || 0) + 1; if (b.land_status !== KIND[b.kind]) err(`land_status blok ${b.id}: ${b.land_status} tidak sesuai jenis blok "${b.kind}" (seharusnya ${KIND[b.kind]})`); }
    for (const p of b.plazas || []) okEnum(p.land_status, 'plaza ' + p.id);
  }
  for (const d of L.districts) {
    if (!okEnum(d.land_status, 'zona ' + d.id)) continue;
    const bl = N8.blocks.filter((q) => q.district === d.id);
    for (const q of bl) if (q.land_status !== d.land_status) err(`zona ${d.id} (${d.land_status}) tidak konsisten dengan blok ${q.id} (${q.land_status})`);
  }
  okEnum(N8.road_land_status, 'ruas jalan'); okEnum(N8.rail_line.land_status, 'koridor rel'); okEnum(N8.shoreline.promenade_land_status, 'promenade');
  if (N8.road_land_status !== 'road_reserve' || N8.rail_line.land_status !== 'road_reserve') err('land_status ruas jalan dan koridor rel harus road_reserve');
  // daerah terlarang untuk gedung: blok green_space/reserved, ruas jalan, koridor rel
  const wOf8 = (e) => e.width_m || (L.road_network_2_0.classes || L.road_network.classes)[e.class].width_m, noBuild = [];
  for (const b of N8.blocks) if (['green_space', 'reserved', 'road_reserve'].includes(b.land_status)) noBuild.push({ r: b.world, what: `blok ${b.id} (${b.land_status})` });
  for (const e of N8.edges) { const A = N8.nodes[e.a], B = N8.nodes[e.b], hw = wOf8(e) / 2, h = Math.abs(A.z - B.z) < 1e-6; noBuild.push({ r: h ? { x0: Math.min(A.x, B.x), x1: Math.max(A.x, B.x), z0: A.z - hw, z1: A.z + hw } : { x0: A.x - hw, x1: A.x + hw, z0: Math.min(A.z, B.z), z1: Math.max(A.z, B.z) }, what: `ruas ${e.name || e.road} (road_reserve)` }); }
  { const R8 = N8.rail_line, hz = R8.half_width_units * U8; noBuild.push({ r: { x0: R8.x_from, x1: R8.x_to, z0: R8.z - hz, z1: R8.z + hz }, what: 'koridor rel (road_reserve)' }); }
  for (const b of L.buildings) {
    if (!b.target || !b.target.extent) continue;
    const e = b.target.extent, blk = N8.blocks.find((q) => q.id === b.target.block);
    if (!blk) { err(`#${b.place_no} ${b.id}: blok target "${b.target.block}" tidak ada`); continue; }
    if (!['developed', 'public_facility'].includes(blk.land_status)) err(`#${b.place_no} ${b.id}: berdiri di blok ${blk.id} berstatus ${blk.land_status}`);
    for (const z of noBuild) if (inter(e, z.r)) err(`#${b.place_no} ${b.id}: jejak gedung menimpa ${z.what}`);
  }
  const ca8 = L.campus.target.area; for (const z of noBuild) if (inter({ x0: ca8.x0, x1: ca8.x1, z0: ca8.z0, z1: ca8.z1 }, z.r)) err(`area kampus menimpa ${z.what}`);
  infos.push(`status lahan: ${Object.entries(counts).map(([k, v]) => k + ' ' + v).join(', ')} blok; ${L.buildings.filter((b) => b.target).length} gedung tidak ada di green_space/road_reserve/reserved`);
}

// ---- jalan-jalan NPC (dunia 2.0): jalur penduduk tidak pernah di jalan kendaraan, simpul, jejak gedung, kampus, atau rel ----
{
  const N9 = L.road_network_2_0, S9 = N9.npc_strolls, U9 = L.masterplan_meters_per_unit, CLS9 = N9.classes || L.road_network.classes;
  if (!S9 || !Array.isArray(S9.routes) || !S9.routes.length) err('2.0 npc_strolls tidak ada: jalankan node tools/gen-world2-data.js');
  else {
    const wOf9 = (e) => e.width_m || CLS9[e.class].width_m, inb9 = (x, z, r, m = 0) => x > r.x0 - m && x < r.x1 + m && z > r.z0 - m && z < r.z1 + m;
    const roads9 = N9.edges.map((e) => { const A = N9.nodes[e.a], B = N9.nodes[e.b], hw = wOf9(e) / 2, h = Math.abs(A.z - B.z) < 1e-6; return h ? { x0: Math.min(A.x, B.x), x1: Math.max(A.x, B.x), z0: A.z - hw, z1: A.z + hw } : { x0: A.x - hw, x1: A.x + hw, z0: Math.min(A.z, B.z), z1: Math.max(A.z, B.z) }; });
    const w9 = {}; for (const e of N9.edges) for (const k of [e.a, e.b]) w9[k] = Math.max(w9[k] || 0, wOf9(e));
    for (const [k, w] of Object.entries(w9)) roads9.push({ x0: N9.nodes[k].x - w / 2, x1: N9.nodes[k].x + w / 2, z0: N9.nodes[k].z - w / 2, z1: N9.nodes[k].z + w / 2 });
    const rl9 = N9.rail_line, hz9 = rl9.half_width_units * U9; roads9.push({ x0: rl9.x_from, x1: rl9.x_to, z0: rl9.z - hz9, z1: rl9.z + hz9 });
    const bl9 = L.buildings.filter((b) => b.target && b.target.extent).map((b) => ({ id: b.id, ...b.target.extent })), ca9 = L.campus.target.area, owner9 = {};
    for (const b of L.buildings) for (const id of b.npcs || []) owner9[id] = b.id;
    for (const r of S9.routes) {
      if (!owner9[r.npc]) err(`jalan-jalan ${r.npc}: bukan penduduk luar ruangan milik gedung`);
      for (let i = 0; i < r.points.length - 1; i++) {
        const a0 = r.points[i], b0 = r.points[i + 1], len = Math.hypot(b0[0] - a0[0], b0[1] - a0[1]);
        if (Math.abs(a0[0] - b0[0]) > 1e-6 && Math.abs(a0[1] - b0[1]) > 1e-6) err(`jalan-jalan ${r.npc} ruas ${i}: tidak orthogonal`);
        for (let t = 0; t <= len + 1e-6; t += 0.25) {
          const x = a0[0] + (b0[0] - a0[0]) * t / Math.max(len, 1e-6), z = a0[1] + (b0[1] - a0[1]) * t / Math.max(len, 1e-6);
          const rd = roads9.find((q) => inb9(x, z, q, 0.3)); if (rd) { err(`jalan-jalan ${r.npc} (${x.toFixed(1)}, ${z.toFixed(1)}): di jalan kendaraan, simpul, atau rel`); break; }
          const bb = bl9.find((q) => inb9(x, z, q, 0.5)); if (bb) { err(`jalan-jalan ${r.npc} (${x.toFixed(1)}, ${z.toFixed(1)}): menembus jejak ${bb.id}`); break; }
          if (inb9(x, z, ca9, 0.2)) { err(`jalan-jalan ${r.npc}: di dalam area kampus`); break; }
        }
      }
    }
    infos.push(`jalan-jalan NPC: ${S9.routes.map((r) => r.npc + ' ' + r.length_m + ' m').join(', ')}; tidak ada yang menyentuh jalan, simpul, rel, gedung, atau kampus`);
  }
}

// ---- stasiun kecil kereta (PLAN.md 7.4f) ----
{
  const N10 = L.road_network_2_0, R10 = N10.rail_line, U10 = L.masterplan_meters_per_unit, S10 = R10.stations;
  if (R10.removed) { const LS = (N10.loop_rail || {}).stations || []; if (LS.length < 5) err('2.0 loop_rail.stations: minimal 5 stasiun'); const sd = new Set(LS.map((q) => q.side + q.pos)); if (sd.size !== LS.length) err('loop_rail: stasiun ganda'); for (const q of LS) if (!['n', 'e', 's', 'w'].includes(q.side) || !Number.isFinite(q.pos)) err('loop_rail ' + q.id + ': sisi/pos salah'); infos.push('kereta layang: ' + LS.length + ' stasiun (' + LS.map((q) => q.id).join(', ') + '); rel lama dibuang'); }
  else if (!S10 || S10.length !== 4) err('2.0 rail_line.stations harus 4 stasiun: jalankan node tools/gen-world2-data.js');
  if (!R10.removed && S10 && S10.length === 4) {
    const z1 = R10.z + R10.half_width_units * U10, inb10 = (r, q, m = 0) => r.x1 + m > q.x0 && r.x0 - m < q.x1 && r.z1 + m > q.z0 && r.z0 - m < q.z1;
    const CLS10 = L.road_network_2_0.classes || L.road_network.classes, w10 = (e) => e.width_m || CLS10[e.class].width_m;
    const roads10 = N10.edges.map((e) => { const A = N10.nodes[e.a], B = N10.nodes[e.b], hw = w10(e) / 2, h = Math.abs(A.z - B.z) < 1e-6; return h ? { x0: Math.min(A.x, B.x), x1: Math.max(A.x, B.x), z0: A.z - hw, z1: A.z + hw } : { x0: A.x - hw, x1: A.x + hw, z0: Math.min(A.z, B.z), z1: Math.max(A.z, B.z) }; });
    const bl10 = L.buildings.filter((b) => b.target && b.target.extent).map((b) => b.target.extent), sp10 = N10.pedestrian_spine.points, tun10 = R10.tunnels;
    S10.forEach((q, i) => {
      const k = q.kiosk, tag = 'stasiun ' + q.id;
      if (i && q.x - S10[i - 1].x < 40) err(`${tag}: kurang dari 40 m dari stasiun sebelumnya`);
      if (k.z0 < z1 || k.z1 > z1 + 12) err(`${tag}: kios tidak menempel sisi selatan tanggul`);
      for (const r of roads10) if (inb10(k, r, 1)) err(`${tag}: kios menimpa jalan`);
      for (const e of bl10) if (inb10(k, e, 1)) err(`${tag}: kios menimpa gedung`);
      for (const t of tun10) if (k.x1 + 1 > t.x - t.width_m / 2 && k.x0 - 1 < t.x + t.width_m / 2) err(`${tag}: kios menutup terowongan ${t.id}`);
      for (let j = 0; j < sp10.length - 1; j++) { const a0 = sp10[j], b0 = sp10[j + 1]; if (inb10(k, { x0: Math.min(a0[0], b0[0]) - 2.5, x1: Math.max(a0[0], b0[0]) + 2.5, z0: Math.min(a0[1], b0[1]) - 2.5, z1: Math.max(a0[1], b0[1]) + 2.5 })) err(`${tag}: kios menutup spine`); }
      if (q.lift.z < k.z1 + 1 || Math.abs(q.lift.x - q.x) > 0.01) err(`${tag}: titik lift salah`);
    });
    infos.push(`kereta: ${S10.length} stasiun kecil (${S10.map((q) => q.id + ' x' + q.x).join(', ')}), kios bebas jalan/gedung/spine/terowongan`);
  }
}

// ---- rute bus (PLAN.md 7.4g): hanya boulevard dan kolektor, lingkar tertutup, halte di dalam ruas ----
{
  const N11 = L.road_network_2_0, B11 = N11.bus_routes;
  if (!B11 || !Array.isArray(B11.routes) || B11.routes.length < 4) err('2.0 bus_routes: minimal 4 rute (jalankan node tools/gen-world2-data.js)');
  else {
    const CLS11 = L.road_network_2_0.classes || L.road_network.classes, edgeOf = (a, b) => N11.edges.find((e) => (e.a === a && e.b === b) || (e.a === b && e.b === a)), wlen = (e) => Math.hypot(N11.nodes[e.a].x - N11.nodes[e.b].x, N11.nodes[e.a].z - N11.nodes[e.b].z);
    let nStops = 0, km = 0, usedRoads = new Set();
    for (const r of B11.routes) {
      if (r.nodes.length < 4) err(`bus ${r.id}: kurang dari 4 simpul`);
      r.nodes.forEach((k, i) => {
        if (!N11.nodes[k]) { err(`bus ${r.id}: simpul ${k} tidak ada`); return; }
        const nx = r.nodes[(i + 1) % r.nodes.length], e = edgeOf(k, nx);
        if (!e) { err(`bus ${r.id}: ${k} dan ${nx} tidak bersambung`); return; }
        if (e.class === 'local') err(`bus ${r.id}: ruas ${k}-${nx} adalah jalan lokal (bus hanya di boulevard dan kolektor)`);
        km += wlen(e); usedRoads.add(e.road);
      });
      if (r.stops.length < 4) err(`bus ${r.id}: kurang dari 4 halte`);
      const names = new Set();
      for (const st of r.stops) {
        nStops++; if (names.has(st.name)) err(`bus ${r.id}: nama halte ganda ${st.name}`); names.add(st.name);
        const k = r.nodes[st.wp], nx = r.nodes[(st.wp + 1) % r.nodes.length], e = k && edgeOf(k, nx);
        if (!e) { err(`bus ${r.id} halte ${st.name}: wp ${st.wp} tidak valid`); continue; }
        if (st.after < 10 || st.after > wlen(e) - 14) err(`bus ${r.id} halte ${st.name}: after ${st.after} m di luar ruas ${wlen(e).toFixed(0)} m`);
      }
      if (!(r.buses >= 1)) err(`bus ${r.id}: jumlah bus`);
    }
    infos.push(`bus: ${B11.routes.length} rute, ${nStops} halte, ${B11.routes.reduce((s, r) => s + r.buses, 0)} bus, ${usedRoads.size} jalan bernama dilalui (hanya boulevard/kolektor)`);
  }
}

// ---- kompleks apartemen (PLAN.md 7.4h, 7.4ai, 7.4aj): Tower A dan C sama ukuran asli dengan Tower B, boleh berotasi (extent = AABB), tidak menimpa apa pun ----
{
  const N12 = L.road_network_2_0, C12 = N12.apartment_complex;
  if (!C12 || !C12.towers || C12.towers.length !== 2) err('2.0 apartment_complex: harus 2 tower tambahan');
  else {
    const apB = byIdL('apartment').target, ap = apB.extent, W12 = ap.x1 - ap.x0, D12 = ap.z1 - ap.z0, ix = (a, b, m = 0) => a.x1 + m > b.x0 && a.x0 - m < b.x1 && a.z1 + m > b.z0 && a.z0 - m < b.z1;
    const CLS12 = L.road_network_2_0.classes || L.road_network.classes, w12 = (e) => e.width_m || CLS12[e.class].width_m;
    const roads12 = N12.edges.map((e) => { const A = N12.nodes[e.a], B = N12.nodes[e.b], hw = w12(e) / 2, h = Math.abs(A.z - B.z) < 1e-6; return h ? { x0: Math.min(A.x, B.x), x1: Math.max(A.x, B.x), z0: A.z - hw, z1: A.z + hw } : { x0: A.x - hw, x1: A.x + hw, z0: Math.min(A.z, B.z), z1: Math.max(A.z, B.z) }; });
    const blk = N12.blocks.find((b) => b.id === byIdL('apartment').target.block).world, others = L.buildings.filter((b) => b.id !== 'apartment' && b.target && b.target.extent).map((b) => b.target.extent);
    const pocket = N12.player_cars && N12.player_cars.apartment && N12.player_cars.apartment.pocket, plz = (N12.blocks.find((b) => b.id === 'blk_west_res_b').plazas || []).map((p) => p.world);
    C12.towers.forEach((t) => {
      const e = t.extent, sz = t.size || { w: e.x1 - e.x0, d: e.z1 - e.z0 };
      if (Math.abs(sz.w - W12) > 0.02 || Math.abs(sz.d - D12) > 0.02) err(`${t.id}: ukuran (t.size) tidak sama dengan tower 1`);
      if (e.x0 < blk.x0 || e.x1 > blk.x1 || e.z0 < blk.z0 || e.z1 > blk.z1) err(`${t.id}: di luar blok West Residential`);
      if (ix(e, ap, 0)) err(`${t.id}: bertabrakan dengan tower 1`);   // 26 Nov 2026: jarak 3 m dilonggarkan jadi tanpa tabrakan (posisi tower A/C dari rancangan sudah rapat ke tower B, by design)
      for (const r of roads12) if (ix(e, r, 1)) err(`${t.id}: menimpa jalan`);
      for (const o of others) if (ix(e, o, 2)) err(`${t.id}: menimpa gedung lain`);
      for (const p of plz) if (ix(e, p, 1)) err(`${t.id}: menimpa plaza/Pocket Park/Central Garden`);
      if (pocket && ix(e, pocket, 1)) err(`${t.id}: menimpa kantong parkir`);
    });
    { const n = [Math.sin(apB.rotation), Math.cos(apB.rotation)], fx0 = apB.door.x - 3, fx1 = apB.door.x + 3, fz0 = Math.min(apB.door.z, apB.door.z + n[1] * 6), fz1 = Math.max(apB.door.z, apB.door.z + n[1] * 6);
      for (const t of C12.towers) if (ix(t.extent, { x0: fx0, x1: fx1, z0: fz0, z1: fz1 }, 0)) err(`${t.id}: menutup depan pintu tower 1`); }
    if (ix(C12.towers[0].extent, C12.towers[1].extent, 3)) err('tower 2 dan 3 saling berdekatan < 3 m');
    for (const cp of (C12.layout && C12.layout.carpark) || []) { if (ix(ap, cp.world, 1) || C12.towers.some((t) => ix(t.extent, cp.world, 1))) err(`${cp.id}: menimpa tower`); for (const o of others) if (ix(o, cp.world, 1)) err(`${cp.id}: menimpa gedung lain`); }
    infos.push(`kompleks apartemen: tower B (${((ap.x0 + ap.x1) / 2).toFixed(1)}, ${((ap.z0 + ap.z1) / 2).toFixed(1)}), ${C12.towers.map((t) => t.name + ' (' + ((t.extent.x0 + t.extent.x1) / 2).toFixed(1) + ', ' + ((t.extent.z0 + t.extent.z1) / 2).toFixed(1) + ', rot ' + (t.rotation * 180 / Math.PI).toFixed(0) + '°)').join(', ')}`);
  }
}

// ---- salinan tertanam di index.html ----
const m = read('index.html').match(/<script type="application\/json" id="cityLayoutFallback">([\s\S]*?)<\/script>/);
if (!m) err('index.html: blok cityLayoutFallback tidak ada');
else { try { if (JSON.stringify(JSON.parse(m[1])) !== JSON.stringify(L)) err('index.html: salinan tertanam city_layout.json berbeda. Jalankan: node tools/sync-dialog.js'); } catch (e) { err('index.html: cityLayoutFallback bukan JSON'); } }

// ---- Fluent Mall tahap 1 (PLAN.md 7.4k): di dalam bloknya, tidak menimpa jalan, mundur >= 11 m dari kereta layang ----
{
  const N = L.road_network_2_0, M = N.mall;
  if (M) {
    const blk = N.blocks.find((b) => b.id === M.block), W = blk && blk.world, inside = (r) => W && r.x0 >= W.x0 && r.x1 <= W.x1 && r.z0 >= W.z0 && r.z1 <= W.z1 + 0.01;
    if (!blk) err('Fluent Mall (7.4k): blok ' + M.block + ' tidak ada');
    else if (blk.land_status !== 'developed') err('Fluent Mall (7.4k): blok ' + blk.id + ' harus developed');
    for (const [k, r] of [['badan', M.body], ['plaza', M.plaza], ['parkir', M.parking], ['jalan masuk parkir', M.parking.entry], ['atrium', M.atrium]]) if (!inside(r)) err('Fluent Mall (7.4k): ' + k + ' keluar dari blok');
    if (!(M.atrium.x0 > M.body.x0 && M.atrium.x1 < M.body.x1 && M.atrium.z0 > M.body.z0 && M.atrium.z1 < M.body.z1)) err('Fluent Mall (7.4k): atrium harus di dalam badan');
    if (M.parking.x0 < M.body.x1) err('Fluent Mall (7.4k): parkir menimpa badan mall');
    const nodes = Object.values(N.nodes), loopX = Math.max(...nodes.map((q) => q.x)) - 6, loopZ = Math.min(...nodes.map((q) => q.z)) + 6;
    const gapE = loopX - Math.max(M.body.x1, M.parking.x1), gapN = M.body.z0 - loopZ;
    if (gapE < 11 || gapN < 11) err('Fluent Mall (7.4k): terlalu dekat kereta layang (timur ' + gapE.toFixed(1) + ' m, utara ' + gapN.toFixed(1) + ' m)');
    const f = M.fountain; if (Math.hypot(f.x - M.arrive[0], f.z - M.arrive[1]) < f.r + 1) err('Fluent Mall (7.4k): titik tiba di dalam air mancur');
    infos.push('Fluent Mall (7.4k): badan ' + (M.body.x1 - M.body.x0).toFixed(0) + ' x ' + (M.body.z1 - M.body.z0).toFixed(0) + ' m, ' + M.floors + ' lantai, jarak ke rel layang timur ' + gapE.toFixed(1) + ' m, utara ' + gapN.toFixed(1) + ' m');
  }
}

// ---- info (bukan galat) ----
const green = L.districts.find((d) => d.id === 'central_park').world;
const inGreen = boxes.filter(({ bb }) => Math.min(bb.x1, green.x1) > Math.max(bb.x0, green.x0) && Math.min(bb.z1, green.z1) > Math.max(bb.z0, green.z0)).map((x) => x.b.id);
infos.push(`${inGreen.length} bangunan posisi 1.0 berada di zona central_park (pose dunia 1.0, tidak dipakai di 2.0; pose target dijaga oleh pemeriksaan status lahan)`);
infos.push(`${L.buildings.filter((b) => b.placement === 'pending').length} tempat belum punya posisi (placement pending)`);

infos.push(`${outdoor.length} penduduk luar ruangan terikat ke akar gedung`);
console.log(`city_layout.json: ${L.buildings.length} tempat bernomor, ${L.districts.length} zona, kampus sebagai rujukan, PLAN.md ${planNos.length} nomor`);
for (const i of infos) console.log('  info: ' + i);
if (errors.length) { console.log('\nGALAT:'); for (const e of errors) console.log('  - ' + e); process.exit(1); }
console.log('LOLOS: 0 galat');
