// Validasi data tata ruang 2.0 (Tahap 2). Jalankan dari folder proyek:  node tools/check-city.js
// Memeriksa data/config/city_layout.json terhadap docs/PLAN.md (tiap tempat bernomor punya tepat satu entri), grid masterplan,
// konsistensi geometri (kotak, arah muka, pintu di tepi), baseline 1.0 (docs/baseline/buildings.json), salinan tertanam di
// index.html, dan aturan "dua skala tidak dicampur".
// Tahap 3 menambah: baseline_pose (bingkai lokal geometri), penduduk luar ruangan milik gedung. Tahap 4a menambah: graf jalan (road_network). Tahap 8 akan menambah aturan status lahan.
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
    const hw = cls[e.class].width_m / 2;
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

// ---- kampus: hanya rujukan ----
const c = L.campus;
if (!c || !fs.existsSync(path.join(root, c.ref || 'x'))) err('campus.ref tidak menunjuk ke berkas yang ada');
else for (const k of ['x', 'z', 'x0', 'x1', 'z0', 'z1', 'footprint', 'buildings']) if (k in c) err(`campus: tidak boleh menduplikasi koordinat/gedung kampus (kunci "${k}")`);

// ---- salinan tertanam di index.html ----
const m = read('index.html').match(/<script type="application\/json" id="cityLayoutFallback">([\s\S]*?)<\/script>/);
if (!m) err('index.html: blok cityLayoutFallback tidak ada');
else { try { if (JSON.stringify(JSON.parse(m[1])) !== JSON.stringify(L)) err('index.html: salinan tertanam city_layout.json berbeda. Jalankan: node tools/sync-dialog.js'); } catch (e) { err('index.html: cityLayoutFallback bukan JSON'); } }

// ---- info (bukan galat) ----
const green = L.districts.find((d) => d.id === 'central_park').world;
const inGreen = boxes.filter(({ bb }) => Math.min(bb.x1, green.x1) > Math.max(bb.x0, green.x0) && Math.min(bb.z1, green.z1) > Math.max(bb.z0, green.z0)).map((x) => x.b.id);
infos.push(`${inGreen.length} bangunan posisi 1.0 berada di zona central_park (akan dipindah di Tahap 5; Tahap 8 menjadikannya galat)`);
infos.push(`${L.buildings.filter((b) => b.placement === 'pending').length} tempat belum punya posisi (placement pending)`);

infos.push(`${outdoor.length} penduduk luar ruangan terikat ke akar gedung`);
console.log(`city_layout.json: ${L.buildings.length} tempat bernomor, ${L.districts.length} zona, kampus sebagai rujukan, PLAN.md ${planNos.length} nomor`);
for (const i of infos) console.log('  info: ' + i);
if (errors.length) { console.log('\nGALAT:'); for (const e of errors) console.log('  - ' + e); process.exit(1); }
console.log('LOLOS: 0 galat');
