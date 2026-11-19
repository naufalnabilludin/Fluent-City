// Menggambar rancangan jaringan jalan 420 m (road_network_2_0) dari data/config/city_layout.json menjadi SVG untuk ditinjau.
// Jalankan dari folder proyek:  node tools/draw-roads.js   → docs/jaringan-jalan-2.0.svg
// Opsi:  node tools/draw-roads.js --live   menggambar jaringan 1.0 (road_network) pada grid yang sama, untuk perbandingan.
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const L = JSON.parse(fs.readFileSync(path.join(root, 'data/config/city_layout.json'), 'utf8'));
const live = process.argv.includes('--live'), place = process.argv.includes('--placement');
const U = L.masterplan_meters_per_unit, O = L.world_origin_nw, S = 6, M = 50, SIZE = 100 * S;   // 6 px per unit grid
const px = (g) => M + g * S;
const toG = (x, i) => (x - O[i]) / U;
const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const COLOR = { boulevard: '#1f2a44', collector: '#5b6478', local: '#9aa3b5' };
const ZCOL = { campus: ['#FAECE7', '#D85A30'], north_academic: ['#EEEDFE', '#7F77DD'], west_residential: ['#EAF3DE', '#639922'], pasar: ['#FAEEDA', '#BA7517'], transit_waterfront: ['#E1F5EE', '#1D9E75'], central_park: ['#E3F2D2', '#639922'] };
const out = [];
out.push(`<svg xmlns="http://www.w3.org/2000/svg" width="${SIZE + 2 * M}" height="${SIZE + 2 * M + 70}" viewBox="0 0 ${SIZE + 2 * M} ${SIZE + 2 * M + 70}" font-family="sans-serif">`);
out.push(`<title>${live ? 'Jaringan jalan 1.0' : 'Rancangan jaringan jalan 2.0'} pada grid Fluent City 100 x 100</title>`);
out.push(`<rect width="100%" height="100%" fill="#ffffff"/>`);
out.push(`<text x="${M}" y="26" font-size="16" font-weight="600" fill="#1f2a44">${live ? 'Jaringan jalan 1.0 (aktif) pada grid masterplan' : place ? 'Penempatan target gedung 2.0 (Tahap 5, belum aktif)' : 'Rancangan jaringan jalan 2.0 (Tahap 4b, belum aktif)'}</text>`);
out.push(`<text x="${M}" y="42" font-size="11" fill="#5F5E5A">1 unit grid = ${U} m · utara di atas · titik (0,0) = barat laut · koordinat dunia = ${O[0]} + unit × ${U}</text>`);
out.push(`<rect x="${M}" y="${M}" width="${SIZE}" height="${SIZE}" fill="#f7f6f2" stroke="#888780" stroke-width="0.5"/>`);
const SH = (L.road_network_2_0.shoreline || { gz: 93 }).gz;
out.push(`<rect x="${M}" y="${px(SH)}" width="${SIZE}" height="${(100 - SH) * S}" fill="#cfe6f7"/><text x="${M + SIZE / 2}" y="${px(SH) + (100 - SH) * S / 2 + 3}" font-size="10" fill="#0C447C" text-anchor="middle">perairan (Z ${SH}-100)</text>`);
for (let g = 10; g < 100; g += 10) { out.push(`<line x1="${px(g)}" y1="${M}" x2="${px(g)}" y2="${M + SIZE}" stroke="#e6e4dc" stroke-width="0.5"/><line x1="${M}" y1="${px(g)}" x2="${M + SIZE}" y2="${px(g)}" stroke="#e6e4dc" stroke-width="0.5"/>`); out.push(`<text x="${px(g)}" y="${M - 4}" font-size="8" fill="#888780" text-anchor="middle">${g}</text><text x="${M - 4}" y="${px(g) + 3}" font-size="8" fill="#888780" text-anchor="end">${g}</text>`); }
for (const d of L.districts) {
  const [fill, stroke] = ZCOL[d.id] || ['#eee', '#999'], g = d.grid;
  out.push(`<rect x="${px(g.x0)}" y="${px(g.z0)}" width="${(g.x1 - g.x0) * S}" height="${(g.z1 - g.z0) * S}" fill="${fill}" fill-opacity="0.55" stroke="${stroke}" stroke-width="0.8" ${d.kind === 'green' ? 'stroke-dasharray="4 3"' : ''}/>`);
  out.push(`<text x="${px(g.x0) + 5}" y="${px(g.z0) + 13}" font-size="10" font-weight="600" fill="#3a3a36">${esc(d.name.replace(' District', ''))}</text>`);
}
const net = live ? L.road_network : L.road_network_2_0, cls = L.road_network.classes;
if (!live) for (const b of net.blocks) {
  const r = b.rect, fill = b.kind === 'reserved' ? 'none' : b.kind === 'green' ? '#bfe6b0' : '#ffffff';
  out.push(`<rect x="${px(r.gx0)}" y="${px(r.gz0)}" width="${(r.gx1 - r.gx0) * S}" height="${(r.gz1 - r.gz0) * S}" fill="${fill}" fill-opacity="0.6" stroke="#8b8b83" stroke-width="0.6" stroke-dasharray="${b.kind === 'reserved' ? '2 3' : 'none'}"/>`);
  out.push(`<text x="${px((r.gx0 + r.gx1) / 2)}" y="${px((r.gz0 + r.gz1) / 2) + 3}" font-size="7.5" fill="#6b6b64" text-anchor="middle">${esc(b.id.replace('blk_', ''))}</text>`);
}
// rel
if (!live && net.rail_line) {
  const r = net.rail_line, y = px(r.gz), w = r.half_width_units * 2 * S;
  out.push(`<rect x="${px(r.gx_from)}" y="${y - w / 2}" width="${(r.gx_to - r.gx_from) * S}" height="${w}" fill="#e9e6df"/>`);
  out.push(`<line x1="${px(r.gx_from)}" y1="${y}" x2="${px(r.gx_to)}" y2="${y}" stroke="#222" stroke-width="2.5"/><line x1="${px(r.gx_from)}" y1="${y}" x2="${px(r.gx_to)}" y2="${y}" stroke="#fff" stroke-width="1.2" stroke-dasharray="6 6"/>`);
  out.push(`<text x="${px(3)}" y="${y - w / 2 - 3}" font-size="9" fill="#222">rel kereta (Tahap 6)</text>`);
}
// jalan
const pos = (k) => { const n = net.nodes[k]; return live ? [px(toG(n.x, 0)), px(toG(n.z, 1))] : [px(n.gx), px(n.gz)]; };
for (const e of net.edges) {
  const [x1, y1] = pos(e.a), [x2, y2] = pos(e.b), c = cls[e.class], wpx = (e.width_m || c.width_m) / U * S;
  out.push(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${COLOR[e.class]}" stroke-width="${wpx.toFixed(2)}" stroke-linecap="butt" ${e.optional ? 'stroke-dasharray="5 3"' : ''}/>`);
  if (e.class === 'boulevard') out.push(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#7fbf7f" stroke-width="1.6"/>`);   // median hijau
}
if (!live) {
  const labeled = new Set();
  for (const [rid, r] of Object.entries(net.roads)) {
    const es = net.edges.filter((e) => e.road === rid); if (!es.length || labeled.has(rid)) continue; labeled.add(rid);
    const e = es[Math.floor(es.length / 2)], [x1, y1] = pos(e.a), [x2, y2] = pos(e.b), mx = (x1 + x2) / 2, my = (y1 + y2) / 2, vert = x1 === x2;
    out.push(`<text x="${mx}" y="${my}" font-size="8" font-weight="600" fill="#fff" stroke="${COLOR[e.class]}" stroke-width="2.4" paint-order="stroke" text-anchor="middle" ${vert ? `transform="rotate(-90 ${mx} ${my})"` : ''} dy="${vert ? 3 : -3}">${esc(r.name)}</text>`);
  }
  for (const c of net.rail_line.crossings) {
    if (c.node && c.type === 'underpass') { const [x, y] = pos(c.node); const rp = (c.ramp_m || 26) / U * S; out.push(`<line x1="${x}" y1="${y - rp}" x2="${x}" y2="${y + rp}" stroke="#2c7be5" stroke-width="2" stroke-dasharray="2 2"/><rect x="${x - 6}" y="${y - 6}" width="12" height="12" fill="#2c7be5" fill-opacity="0.25" stroke="#2c7be5" stroke-width="1.6"/>`); }
    else if (c.node) { const [x, y] = pos(c.node); out.push(`<rect x="${x - 6}" y="${y - 6}" width="12" height="12" fill="none" stroke="#c0392b" stroke-width="1.6"/><line x1="${x - 6}" y1="${y - 6}" x2="${x + 6}" y2="${y + 6}" stroke="#c0392b" stroke-width="1.4"/><line x1="${x - 6}" y1="${y + 6}" x2="${x + 6}" y2="${y - 6}" stroke="#c0392b" stroke-width="1.4"/>`); }
    else out.push(`<polygon points="${px(c.gx)},${px(c.gz) - 9} ${px(c.gx) + 8},${px(c.gz) + 6} ${px(c.gx) - 8},${px(c.gz) + 6}" fill="#f1c40f" stroke="#222" stroke-width="1"/><text x="${px(c.gx)}" y="${px(c.gz) - 12}" font-size="8" text-anchor="middle" fill="#222">jalan kaki</text>`);
  }
}
for (const [k, n] of Object.entries(net.nodes)) {
  const [x, y] = pos(k); out.push(`<circle cx="${x}" cy="${y}" r="2.2" fill="#fff" stroke="#1f2a44" stroke-width="0.8"/>`);
  if (live) out.push(`<text x="${x + 4}" y="${y - 3}" font-size="7" fill="#1f2a44">${k}</text>`);
  else if (n.campus_gate) out.push(`<text x="${x}" y="${y + 14}" font-size="8" fill="#D85A30" text-anchor="middle">gerbang kampus</text>`);
}
// penempatan target gedung (Tahap 5): kotak = footprint, putus-putus = jejak rakitan (extent), titik = pintu
if (place) {
  const gm = (x, i) => px(toG(x, i));
  for (const b of net.blocks) for (const pz of b.plazas || []) out.push(`<rect x="${gm(pz.world.x0, 0)}" y="${gm(pz.world.z0, 1)}" width="${(pz.world.x1 - pz.world.x0) / U * S}" height="${(pz.world.z1 - pz.world.z0) / U * S}" fill="#fff3c4" stroke="#d4a017" stroke-width="0.8"/><text x="${gm((pz.world.x0 + pz.world.x1) / 2, 0)}" y="${gm((pz.world.z0 + pz.world.z1) / 2, 1) + 3}" font-size="7" fill="#8a6d00" text-anchor="middle">${esc(pz.id.replace('_', ' '))}</text>`);
  const ct = L.campus.target; if (ct) out.push(`<rect x="${gm(ct.area.x0, 0)}" y="${gm(ct.area.z0, 1)}" width="${(ct.area.x1 - ct.area.x0) / U * S}" height="${(ct.area.z1 - ct.area.z0) / U * S}" fill="#FAECE7" stroke="#D85A30" stroke-width="1"/><text x="${gm((ct.area.x0 + ct.area.x1) / 2, 0)}" y="${gm((ct.area.z0 + ct.area.z1) / 2, 1)}" font-size="9" font-weight="600" fill="#993C1D" text-anchor="middle">Fluent University (target)</text>`);
  const DC = { campus: '#D85A30', north_academic: '#7F77DD', west_residential: '#639922', pasar: '#BA7517', transit_waterfront: '#1D9E75' };
  for (const b of L.buildings.filter((q) => q.target)) {
    const t = b.target, e = t.extent, col = DC[b.distrik_masterplan] || '#555', ew = Math.abs(Math.abs(t.rotation) - Math.PI / 2) < 1e-6;
    out.push(`<rect x="${gm(e.x0, 0)}" y="${gm(e.z0, 1)}" width="${(e.x1 - e.x0) / U * S}" height="${(e.z1 - e.z0) / U * S}" fill="none" stroke="${col}" stroke-width="0.7" stroke-dasharray="3 2"/>`);
    if (b.footprint) { const fw = ew ? b.footprint.d : b.footprint.w, fd = ew ? b.footprint.w : b.footprint.d; out.push(`<rect x="${gm(t.x - fw / 2, 0)}" y="${gm(t.z - fd / 2, 1)}" width="${fw / U * S}" height="${fd / U * S}" fill="${col}" fill-opacity="0.75" stroke="#222" stroke-width="0.6"/>`); }
    if (t.door) out.push(`<circle cx="${gm(t.door.x, 0)}" cy="${gm(t.door.z, 1)}" r="2" fill="#fff" stroke="#c0392b" stroke-width="1.3"/>`);
    out.push(`<text x="${gm((e.x0 + e.x1) / 2, 0)}" y="${gm(e.z0, 1) - 2}" font-size="6.5" font-weight="600" fill="#222" text-anchor="middle" paint-order="stroke" stroke="#fff" stroke-width="2">${esc(b.name.replace('Language Academy', 'Lang. Academy').replace('Fluent Junior High School', 'Junior High'))}</text>`);
  }
}
// legenda
const ly = M + SIZE + 22;
out.push(`<g font-size="10" fill="#333">`);
[['boulevard', 'Boulevard (9 m/dtk, 14 m, median)'], ['collector', 'Collector (7 m/dtk, 7 m)'], ['local', 'Local (4,5 m/dtk, 6 m)']].forEach(([k, t], i) => out.push(`<line x1="${M + i * 200}" y1="${ly}" x2="${M + i * 200 + 28}" y2="${ly}" stroke="${COLOR[k]}" stroke-width="${k === 'boulevard' ? 6 : k === 'collector' ? 4 : 3}"/><text x="${M + i * 200 + 34}" y="${ly + 3}">${t}</text>`));
if (!live) out.push(`<rect x="${M}" y="${ly + 14}" width="11" height="11" fill="#2c7be5" fill-opacity="0.25" stroke="#2c7be5" stroke-width="1.6"/><text x="${M + 16}" y="${ly + 23}">underpass di bawah rel (garis biru = tanjakan)</text><polygon points="${M + 215},${ly + 14} ${M + 223},${ly + 26} ${M + 207},${ly + 26}" fill="#f1c40f" stroke="#222"/><text x="${M + 229}" y="${ly + 23}">lintasan pejalan kaki di stasiun</text><text x="${M + 420}" y="${ly + 23}">kotak putus-putus = blok lahan</text>`);
out.push(`</g></svg>`);
const target = path.join(root, live ? 'docs/jaringan-jalan-1.0.svg' : place ? 'docs/penempatan-2.0.svg' : 'docs/jaringan-jalan-2.0.svg');
fs.writeFileSync(target, out.join('\n') + '\n');
console.log('tulis', path.relative(root, target));
