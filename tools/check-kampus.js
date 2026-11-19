// Validasi data kampus Fluent University (Tahap 2). Jalankan dari folder proyek:  node tools/check-kampus.js
// Memeriksa: dialog intro NPC kampus (node/next, rating best/ok/rude lengkap, accept untuk best & ok, new_words ada di
// vocab.json dengan tempat yang sama dengan gedung NPC, dialog_ids profil ada), gabungan kosakata kampus di vocab.json,
// anchor benda di index.html, dan teks papan penghormatan sama dengan tabel kampus_dosen_dan_papan_penghormatan.md.
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const J = (f) => JSON.parse(fs.readFileSync(path.join(root, f), 'utf8'));
const errors = [], warns = [];
const err = (m) => errors.push(m);

const profiles = J('data/campus/npc_kampus_profiles.json'), dialogs = J('data/campus/npc_kampus_dialog_intro.json'), vocab = J('data/config/vocab.json'), campus = J('data/config/campus_layout.json');
const byId = new Map(vocab.map((w) => [w.id, w]));
const PLACES = { rectorate: 'rekt_', faculty_communication: 'fkom_', faculty_psychology: 'fpsy_', faculty_anthropology: 'fant_',
  faculty_economics: 'fecon_', faculty_cultural_studies: 'fbud_', faculty_philosophy: 'ffil_' };

// --- tempat tiap NPC dari campus_layout.json ---
const npcPlace = {};
for (const f of campus.faculty_slots) npcPlace[f.lecturer_npc] = f.vocab_place;
const rk = campus.landmarks.find((l) => l.id === 'rektorat');
for (const id of rk.npcs || []) npcPlace[id] = rk.vocab_place;

// --- profil ---
const dlgIds = new Set(dialogs.map((d) => d.dialog_id));
if (profiles.length !== 8) err(`profil: ${profiles.length}, harus 8`);
for (const p of profiles) {
  if (!npcPlace[p.npc_id]) err(`profil ${p.npc_id}: tidak punya gedung di campus_layout.json`);
  for (const id of p.dialog_ids || []) if (!dlgIds.has(id)) err(`profil ${p.npc_id}: dialog_id "${id}" tidak ada di npc_kampus_dialog_intro.json`);
  if (!(p.dialog_ids || []).length) err(`profil ${p.npc_id}: dialog_ids kosong`);
  for (const k of ['rendah_0_1', 'sedang_2', 'akrab_3_plus']) if (!Array.isArray((p.relasi_sapaan || {})[k]) || !p.relasi_sapaan[k].length) err(`profil ${p.npc_id}: relasi_sapaan.${k} kosong`);
}
// --- dialog ---
const profIds = new Set(profiles.map((p) => p.npc_id));
const seen = new Set();
let choices = 0, words = 0;
for (const d of dialogs) {
  const tag = d.dialog_id;
  if (seen.has(tag)) err(`${tag}: dialog_id ganda`); seen.add(tag);
  if (!profIds.has(d.npc)) err(`${tag}: npc "${d.npc}" tidak ada di profil`);
  if (!d.nodes || !d.nodes[d.start]) { err(`${tag}: start "${d.start}" tidak ada`); continue; }
  const place = npcPlace[d.npc];
  const reach = new Set([d.start]), queue = [d.start];
  for (const [nid, n] of Object.entries(d.nodes)) {
    if (!n.npc_en || !n.npc_id) err(`${tag}.${nid}: npc_en/npc_id kosong`);
    const ch = n.choices || [];
    if (!ch.length) err(`${tag}.${nid}: tidak ada pilihan`);
    const ratings = ch.map((c) => c.rating).sort().join(',');
    if (ratings !== 'best,ok,rude') err(`${tag}.${nid}: rating "${ratings}", harus best, ok, rude`);
    for (const c of ch) {
      choices++;
      if (!c.text_en || !c.text_id || !c.feedback_id) err(`${tag}.${nid} (${c.rating}): text_en/text_id/feedback_id kosong`);
      if (c.next !== 'end' && !d.nodes[c.next]) err(`${tag}.${nid} (${c.rating}): next "${c.next}" tidak ada`);
      if ((c.rating === 'best' || c.rating === 'ok') && !(Array.isArray(c.accept) && c.accept.length && c.accept.every((a) => typeof a === 'string' && a.trim())))
        err(`${tag}.${nid} (${c.rating}): accept kosong`);
      for (const w of c.new_words || []) {
        words++;
        const v = byId.get(w);
        if (!v) err(`${tag}.${nid}: new_words "${w}" tidak ada di vocab.json`);
        else if (v.place !== place) err(`${tag}.${nid}: new_words "${w}" bertempat ${v.place}, NPC di ${place}`);
      }
    }
  }
  while (queue.length) { const n = d.nodes[queue.shift()]; for (const c of (n && n.choices) || []) if (c.next !== 'end' && d.nodes[c.next] && !reach.has(c.next)) { reach.add(c.next); queue.push(c.next); } }
  for (const nid of Object.keys(d.nodes)) if (!reach.has(nid)) err(`${tag}.${nid}: node tidak terjangkau dari start`);
  if (!Object.values(d.nodes).some((n) => (n.choices || []).some((c) => c.next === 'end'))) err(`${tag}: tidak ada jalan ke "end"`);
}
for (const p of profiles) if (!dialogs.some((d) => d.npc === p.npc_id)) err(`profil ${p.npc_id}: tidak punya dialog`);

// --- kosakata kampus di vocab.json ---
const ids = new Set();
for (const w of vocab) { if (ids.has(w.id)) err(`vocab.json: id ganda ${w.id}`); ids.add(w.id); }
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const itemsBlock = (html.match(/const CAMPUS_ITEMS = \{([\s\S]*?)\n\};/) || [])[1] || '';
if (!itemsBlock) err('index.html: blok CAMPUS_ITEMS tidak ditemukan');
let total = 0;
for (const [place, prefix] of Object.entries(PLACES)) {
  const list = vocab.filter((w) => w.place === place);
  total += list.length;
  if (list.length !== 50) err(`vocab.json: ${place} punya ${list.length} kata, harus 50`);
  for (const w of list) if (!w.id.startsWith(prefix)) err(`vocab.json: ${w.id} (${place}) tidak berawalan ${prefix}`);
  const anchors = list.filter((w) => w.object_anchor).map((w) => w.object_anchor);
  if (anchors.length !== 10) err(`vocab.json: ${place} punya ${anchors.length} anchor, harus 10`);
  // anchor di index.html: bagian CAMPUS_ITEMS milik tempat ini
  const sec = (itemsBlock.split(new RegExp(`\\n  ${place}: \\[`))[1] || '').split(/\n  \],?\n/)[0];
  for (const a of anchors) if (!sec.includes(`'${a}'`)) err(`index.html: anchor ${a} (${place}) tidak dipasang di CAMPUS_ITEMS`);
  const file = place === 'rectorate' ? 'data/campus/campus_vocab_rectorate.json' : `data/campus/campus_vocab_${place}.json`;
  if (fs.existsSync(path.join(root, file))) {
    const src = J(file);
    for (const w of src) { const v = byId.get(w.id); if (!v || JSON.stringify(v) !== JSON.stringify(w)) err(`vocab.json: ${w.id} tidak sama dengan ${file}`); }
  } else warns.push(`${file} tidak ada (sumber tidak dibandingkan)`);
}
if (total !== 350) err(`vocab.json: total kata kampus ${total}, harus 350`);

// --- papan penghormatan sama dengan tabel di kampus_dosen_dan_papan_penghormatan.md ---
const md = fs.readFileSync(path.join(root, 'data/campus/kampus_dosen_dan_papan_penghormatan.md'), 'utf8');
const rows = md.split('\n').filter((l) => /^\| (Gedung \d|Rektorat) \|/.test(l)).map((l) => l.split('|').map((x) => x.trim()).filter(Boolean));
const boards = [...campus.faculty_slots.map((f) => [f.name_id, f.honor]), ['(administrasi)', rk.honor]];
for (const [name, h] of boards) {
  const row = rows.find((r) => r[1] === name);
  if (!row) { err(`papan ${name}: baris tabel tidak ditemukan`); continue; }
  if (!h) { err(`papan ${name}: honor kosong di campus_layout.json`); continue; }
  if (h.name !== row[2]) err(`papan ${name}: nama "${h.name}" ≠ tabel "${row[2]}"`);
  // catatan penulis di tabel (Emil Salim: "Masih hidup per 2026, jadi jangan tulis "wafat".") tidak ditulis di papan
  const expect = row[3].replace(/\s*Masih hidup per 2026, jadi jangan tulis "wafat"\.\s*$/, '');
  if (h.text !== expect) err(`papan ${name}: teks berbeda dari tabel`);
  if (name !== '(administrasi)' && /wafat/i.test(h.name + h.text) && /Emil Salim/.test(h.name)) err('papan Ekonomi: jangan tulis "wafat"');
}
// tokoh nyata tidak boleh menjadi NPC
for (const [, h] of boards) if (h) { const nm = h.name.replace(/\s*\(.*\)$/, ''); if (profiles.some((p) => p.nama.includes(nm))) err(`tokoh nyata "${nm}" dipakai sebagai NPC`); }

console.log(`Kampus: ${profiles.length} profil, ${dialogs.length} dialog, ${choices} pilihan, ${words} new_words, ${total} kata kampus, ${boards.length} papan penghormatan`);
for (const w of warns) console.log('PERINGATAN: ' + w);
if (errors.length) { for (const e of errors) console.log('GALAT: ' + e); console.log(`GAGAL: ${errors.length} galat`); process.exit(1); }
console.log('LOLOS: 0 galat');
