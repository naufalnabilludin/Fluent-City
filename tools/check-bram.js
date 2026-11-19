// Memeriksa bram_dialogues.json (dari karakter-bram-financial-coach.md bagian 5).
// Aturan: 50 dialog unik (D01-D50), setiap dialog persis 4 baris (You-Bram-You-Bram), tiap baris id unik
// dan punya speaker + text_en + text_id, speaker hanya "You" atau "Bram".
// Jalankan dari folder proyek:  node tools/check-bram.js
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const rows = JSON.parse(fs.readFileSync(path.join(root, 'data/stories/bram_dialogues.json'), 'utf8'));

const problems = [];
const ids = new Set();
for (const r of rows) {
  if (ids.has(r.id)) problems.push(`id ganda: ${r.id}`); else ids.add(r.id);
  if (!['You', 'Bram'].includes(r.speaker)) problems.push(`${r.id}: speaker tidak dikenal "${r.speaker}"`);
  if (!r.text_en || !r.text_en.trim()) problems.push(`${r.id}: text_en kosong`);
  if (!r.text_id || !r.text_id.trim()) problems.push(`${r.id}: text_id kosong`);
  if (!r.bab) problems.push(`${r.id}: bab kosong`);
}
const byDialog = {};
for (const r of rows) (byDialog[r.dialog_id] = byDialog[r.dialog_id] || []).push(r);
const dialogIds = Object.keys(byDialog).sort((a, b) => +a.slice(1) - +b.slice(1));
if (dialogIds.length !== 50) problems.push(`jumlah dialog ${dialogIds.length}, seharusnya 50`);
for (let n = 1; n <= 50; n++) { const k = 'D' + String(n).padStart(2, '0'); if (!byDialog[k]) problems.push(`dialog hilang: ${k}`); }
for (const [k, lines] of Object.entries(byDialog)) {
  if (lines.length !== 4) problems.push(`${k}: ${lines.length} baris, seharusnya 4`);
  else {
    const want = ['You', 'Bram', 'You', 'Bram'];
    lines.forEach((r, i) => { if (r.speaker !== want[i]) problems.push(`${k} baris ${i + 1}: speaker "${r.speaker}", seharusnya "${want[i]}" (pola You-Bram-You-Bram)`); });
  }
}
console.log(`${rows.length} baris · ${dialogIds.length} dialog unik (D01-D50) · ${ids.size} id baris unik`);

// bram_dialogue_game.json: format interaktif (Bram bicara dulu, 3 pilihan best/ok/poor, masing-masing punya balasan sendiri)
const gamePath = path.join(root, 'data/stories/bram_dialogue_game.json');
if (fs.existsSync(gamePath)) {
  const game = JSON.parse(fs.readFileSync(gamePath, 'utf8'));
  const gids = new Set();
  for (const d of game) {
    if (gids.has(d.id)) problems.push(`bram_dialogue_game.json: id ganda ${d.id}`); else gids.add(d.id);
    if (!d.bab) problems.push(`${d.id}: bab kosong`);
    if (!d.judul) problems.push(`${d.id}: judul kosong`);
    if (!Array.isArray(d.giliran) || d.giliran.length !== 3) { problems.push(`${d.id}: ${d.giliran ? d.giliran.length : 0} giliran, seharusnya 3`); continue; }
    d.giliran.forEach((g, gi) => {
      if (!g.bram || !g.bram.en || !g.bram.id) problems.push(`${d.id} giliran ${gi + 1}: baris Bram tidak lengkap`);
      if (!Array.isArray(g.pilihan) || g.pilihan.length !== 3) { problems.push(`${d.id} giliran ${gi + 1}: ${g.pilihan ? g.pilihan.length : 0} pilihan, seharusnya 3`); return; }
      const kual = g.pilihan.map((p) => p.kualitas).sort().join(',');
      if (kual !== 'best,ok,poor') problems.push(`${d.id} giliran ${gi + 1}: kualitas pilihan ${kual}, seharusnya tepat satu best/ok/poor`);
      for (const p of g.pilihan) if (!p.en || !p.balasan || !p.balasan.en || !p.balasan.id) problems.push(`${d.id} giliran ${gi + 1}: pilihan "${p.kualitas}" tidak lengkap (en/balasan.en/balasan.id)`);
    });
  }
  for (let n = 1; n <= 50; n++) { const k = 'D' + String(n).padStart(2, '0'); if (!gids.has(k)) problems.push(`bram_dialogue_game.json: dialog hilang ${k}`); }
  console.log(`${game.length} dialog interaktif (D01-D50) di bram_dialogue_game.json, masing-masing 3 giliran × 3 pilihan`);
} else console.log('bram_dialogue_game.json belum ada (lewati validasi format interaktif).');

// ---- Tahap 7 (D8): Bram di Blue Heron Café ----
{
  const LOK = 'Blue Heron Cafe, Pasar District', dir = path.join(root, 'dialog bram');
  let nLok = 0;
  for (const f of fs.readdirSync(dir).filter((q) => q.endsWith('.json'))) {
    const j = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
    if (j.lokasi !== LOK) problems.push(`dialog bram/${f}: lokasi "${j.lokasi}", seharusnya "${LOK}"`); else nLok++;
  }
  for (const f of ['data/stories/bram_dialogue_game.json', 'data/stories/bram_dialogues.json']) if (/harbor/i.test(fs.readFileSync(path.join(root, f), 'utf8'))) problems.push(f + ': menyebut Harbor Market (Bram sudah di Blue Heron Café)');
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const npc = html.match(/const BRAM_NPC = addNpc\(\{[^\n]*/);
  if (!npc) problems.push('index.html: BRAM_NPC tidak ditemukan');
  else {
    if (!/place: 'Blue Heron Café'/.test(npc[0])) problems.push('index.html: BRAM_NPC.place bukan "Blue Heron Café"');
    if (!/x: INTERIOR\.cafe\.x \+/.test(npc[0])) problems.push('index.html: BRAM_NPC tidak berdiri di interior kafe (x: INTERIOR.cafe.x + ...)');
  }
  if (!/place: 'cafe', npc: 'bram'/.test(html)) problems.push("index.html: percakapan Bram harus place: 'cafe'");
  if (!/function buildBramCorner\(\)/.test(html) || !/inBuilding\('cafe', buildBramCorner\)/.test(html)) problems.push('index.html: buildBramCorner tidak dipanggil di dalam kafe');
  const mk = html.match(/\{ key: 'market', at: \[440, 0\][\s\S]*?\n  \{ key: 'school'/);
  if (mk && /Money Corner: meja/.test(mk[0])) problems.push('index.html: interior Harbor Market masih memuat meja Money Corner');
  console.log(`Tahap 7: ${nLok}/10 berkas dialog bram/ berlokasi di Blue Heron Café; Bram di interior kafe; tidak ada sebutan Harbor Market di data Bram`);
}

console.log(problems.length ? `\nADA ${problems.length} MASALAH:\n` + problems.join('\n') : '\nSemua lolos.');
process.exit(problems.length ? 1 : 0);
