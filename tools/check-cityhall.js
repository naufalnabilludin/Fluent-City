// Validasi Fluent City Hall (PLAN.md 7.4y). Jalankan dari folder proyek:  node tools/check-cityhall.js
// Memeriksa: kosakata per lantai (4 tempat x 50 kata, 10 benda berlabel, id berawalan ch1_..ch4_, anchor di index.html,
// sama dengan data/npc/cityhall_vocab.json); dialog NPC City Hall (3 pilihan best/ok/rude, accept, new_words berada di
// lantai NPC), dan dialog_ids profil ada; setiap NPC punya topik menu; topik wajib Wali Kota dan Wakil Wali Kota lengkap.
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const J = (f) => JSON.parse(fs.readFileSync(path.join(root, f), 'utf8'));
const errors = [], err = (m) => errors.push(m);

// lantai tiap NPC menurut npc() di index.html (buildCityHallInterior)
const NPC_PLACE = { ch_mayor: 'cityhall_4f', ch_deputy: 'cityhall_4f', ch_secretary: 'cityhall_4f', ch_security: 'cityhall_1f',
  ch_finance: 'cityhall_2f', ch_planner: 'cityhall_2f', ch_hr: 'cityhall_2f', ch_service: 'cityhall_3f', ch_records: 'cityhall_3f',
  ch_licensing: 'cityhall_3f', ch_support: 'cityhall_3f' };
const REQ_TOPICS = { ch_mayor: ['ch_mayor_policy', 'ch_mayor_development', 'ch_mayor_budget', 'ch_mayor_vision'],
  ch_deputy: ['ch_deputy_service', 'ch_deputy_districts', 'ch_deputy_complaint'] };

// --- kosakata ---
const vocab = J('data/config/vocab.json'), src = J('data/npc/cityhall_vocab.json');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const block = (html.match(/const CH_VOCAB = \[([\s\S]*?)\n  \];/) || [])[1] || '';
if (!block) err('index.html: blok CH_VOCAB tidak ditemukan');
let total = 0;
for (let n = 1; n <= 4; n++) {
  const place = `cityhall_${n}f`, pre = `ch${n}_`;
  const list = vocab.filter((w) => w.place === place);
  total += list.length;
  if (list.length !== 50) err(`vocab.json: ${place} punya ${list.length} kata, harus 50`);
  for (const w of list) if (!w.id.startsWith(pre)) err(`vocab.json: ${w.id} (${place}) tidak berawalan ${pre}`);
  const anchors = list.filter((w) => w.object_anchor).map((w) => w.object_anchor);
  if (anchors.length !== 10) err(`vocab.json: ${place} punya ${anchors.length} anchor, harus 10`);
  if (new Set(anchors).size !== anchors.length) err(`vocab.json: anchor ganda di ${place}`);
  const sec = block.split(`place: '${place}'`)[1] || '';
  for (const a of anchors) if (!sec.includes(`'${a}'`)) err(`index.html: anchor ${a} (${place}) tidak dipasang di CH_VOCAB`);
  for (const w of list) {
    const s = src.find((x) => x.id === w.id);
    if (!s || JSON.stringify(s) !== JSON.stringify(w)) err(`vocab.json: ${w.id} tidak sama dengan cityhall_vocab.json`);
  }
}
if (src.length !== 200) err(`cityhall_vocab.json: ${src.length} kata, harus 200`);
if (total !== 200) err(`vocab.json: total kosakata City Hall ${total}, harus 200`);
const ids = new Set(); for (const w of vocab) { if (ids.has(w.id)) err(`vocab.json: id ganda ${w.id}`); ids.add(w.id); }

// --- profil dan dialog ---
const profiles = J('data/npc/npc_sesi9_profiles.json').filter((p) => p.npc_id.startsWith('ch_'));
const dialogs = J('data/npc/npc_sesi9_dialog.json');
const byId = new Map(dialogs.map((d) => [d.dialog_id, d]));
if (profiles.length !== 11) err(`profil City Hall: ${profiles.length}, harus 11`);
for (const p of profiles) {
  if (!NPC_PLACE[p.npc_id]) err(`profil ${p.npc_id}: lantai tidak dikenal`);
  for (const id of p.dialog_ids || []) if (!byId.has(id)) err(`profil ${p.npc_id}: dialog_id "${id}" tidak ada`);
  const topics = (p.dialog_ids || []).filter((id) => byId.get(id) && byId.get(id).kind === 'topic');
  if (!topics.length) err(`profil ${p.npc_id}: tidak punya topik menu`);
  for (const k of ['rendah_0_1', 'sedang_2', 'akrab_3_plus']) if (!(p.relasi_sapaan || {})[k] || !p.relasi_sapaan[k].length) err(`profil ${p.npc_id}: relasi_sapaan.${k} kosong`);
  for (const [npc, need] of Object.entries(REQ_TOPICS)) if (p.npc_id === npc) for (const t of need) if (!(p.dialog_ids || []).includes(t)) err(`profil ${npc}: topik wajib "${t}" tidak ada`);
}
for (const d of dialogs.filter((x) => x.npc.startsWith('ch_'))) {
  const at = d.dialog_id, place = NPC_PLACE[d.npc];
  if (!place) { err(`${at}: npc "${d.npc}" tidak dikenal`); continue; }
  if (!d.nodes || !d.nodes[d.start]) { err(`${at}: start tidak ada`); continue; }
  for (const [nid, n] of Object.entries(d.nodes)) {
    const ch = n.choices || [];
    if (ch.map((c) => c.rating).sort().join(',') !== 'best,ok,rude') err(`${at}.${nid}: rating harus best, ok, rude`);
    for (const c of ch) {
      if (!c.text_en || !c.text_id || !c.feedback_id) err(`${at}.${nid} (${c.rating}): teks atau feedback kosong`);
      if (c.next !== 'end' && !d.nodes[c.next]) err(`${at}.${nid}: next "${c.next}" tidak ada`);
      if ((c.rating === 'best' || c.rating === 'ok') && !(Array.isArray(c.accept) && c.accept.length)) err(`${at}.${nid}: accept kosong`);
      for (const w of c.new_words || []) {
        const v = vocab.find((x) => x.id === w);
        if (!v) err(`${at}.${nid}: new_words "${w}" tidak ada di vocab.json`);
        else if (v.place !== place) err(`${at}.${nid}: new_words "${w}" bertempat ${v.place}, NPC di ${place}`);
      }
    }
  }
  if (d.kind === 'topic' && d.requires && d.requires.after && !byId.has(d.requires.after)) err(`${at}: requires.after tidak ada`);
}
const chNpc = new Set(profiles.map((p) => p.npc_id));
for (const d of dialogs) if (d.npc.startsWith('ch_') && !chNpc.has(d.npc)) err(`${d.dialog_id}: npc tidak ada di profil`);

console.log(`City Hall: ${profiles.length} NPC, ${dialogs.filter((x) => x.npc.startsWith('ch_')).length} dialog, ${total} kata, 4 lantai`);
if (errors.length) { for (const e of errors) console.log('GALAT: ' + e); console.log(`GAGAL: ${errors.length} galat`); process.exit(1); }
console.log('LOLOS: 0 galat');
