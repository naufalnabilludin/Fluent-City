// Menghasilkan tabel perubahan lokasi gedung dan NPC untuk docs/CHANGELOG.md dari city_layout.json + docs/baseline/npc.json.
// node tools/gen-changelog.js  → cetak dua tabel Markdown (disalin ke CHANGELOG.md di Tahap 10).
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const L = JSON.parse(fs.readFileSync(path.join(root, 'data/config/city_layout.json'), 'utf8'));
const base = JSON.parse(fs.readFileSync(path.join(root, 'docs/baseline/npc.json'), 'utf8')).npcs;
const DIST = { campus: 'Campus', north_academic: 'North Academic', west_residential: 'West Residential', pasar: 'Pasar', transit_waterfront: 'South Transit & Waterfront' };
const blockDist = Object.fromEntries(L.road_network_2_0.blocks.map((b) => [b.id, b.district]));
const f1 = (v) => (Math.round(v * 10) / 10).toFixed(1);
const deg = (r) => Math.round(r * 180 / Math.PI);
console.log('| # | Tempat | Distrik 2.0 | Blok | Posisi 1.0 (x, z) | Posisi 2.0 (x, z) | Putar |');
console.log('|---|---|---|---|---|---|---|');
for (const b of L.buildings.slice().sort((a, c) => a.place_no - c.place_no)) {
  if (!b.target) continue;
  const p = b.baseline_pose, t = b.target;
  console.log(`| ${b.place_no} | ${b.name} | ${DIST[blockDist[t.block]] || blockDist[t.block]} | ${t.block.replace('blk_', '')} | ${p ? `${f1(p.x)}, ${f1(p.z)}` : 'baru'} | ${f1(t.x)}, ${f1(t.z)} | ${p ? `${deg(t.rotation - p.rotation)}°` : `${deg(t.rotation)}°`} |`);
}
console.log('\n| NPC | Tempat | Kondisi 2.0 |');
console.log('|---|---|---|');
const owner = {}; for (const b of L.buildings) for (const id of b.npcs || []) owner[id] = b.name;
for (const n of base) {
  if (n.id === 'bram') console.log(`| ${n.name} (bram) | Harbor Market → **Blue Heron Café** | dipindah (D8, K49) |`);
  else if (owner[n.id]) console.log(`| ${n.name} (${n.id}) | ${n.place} | luar ruangan, ikut pose gedung ${owner[n.id]} |`);
}
