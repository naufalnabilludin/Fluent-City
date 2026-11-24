// Validasi Police Station 2 lantai (PLAN.md 7.4ab). Jalankan dari folder proyek:  node tools/check-police.js
// Memeriksa: kosakata per lantai (police_1f, police_2f: 50 kata, 10 benda berlabel, id berawalan pol1_/pol2_, anchor dipasang
// di POL_VOCAB index.html, sama dengan data/npc/police_vocab.json); dialog NPC polisi (3 pilihan best/ok/rude, accept,
// new_words berada di lantai NPC), dialog_ids profil ada, dan Bu Sari punya dialog baru.
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const J = (f) => JSON.parse(fs.readFileSync(path.join(root, f), 'utf8'));
const errors = [], err = (m) => errors.push(m);

// lantai tiap NPC menurut npc() di index.html (buildPoliceInterior) dan antrean Bu Sari di buildCivic
const NPC_PLACE = { sari_polisi: 'police_1f', pol_patrol: 'police_1f', pol_wati: 'police_1f', pol_rudi: 'police_1f', pol_detective: 'police_2f', pol_chief: 'police_2f' };

const vocab = J('data/config/vocab.json'), src = J('data/npc/police_vocab.json');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const block = (html.match(/const POL_VOCAB = \[([\s\S]*?)\n  \];/) || [])[1] || '';
if (!block) err('index.html: blok POL_VOCAB tidak ditemukan');
if (!/function buildPoliceInterior\(/.test(html)) err('index.html: buildPoliceInterior tidak ada');
let total = 0;
for (let n = 1; n <= 2; n++) {
  const place = `police_${n}f`, pre = `pol${n}_`;
  const list = vocab.filter((w) => w.place === place);
  total += list.length;
  if (list.length !== 50) err(`vocab.json: ${place} punya ${list.length} kata, harus 50`);
  for (const w of list) if (!w.id.startsWith(pre)) err(`vocab.json: ${w.id} (${place}) tidak berawalan ${pre}`);
  const anchors = list.filter((w) => w.object_anchor).map((w) => w.object_anchor);
  if (anchors.length !== 10) err(`vocab.json: ${place} punya ${anchors.length} anchor, harus 10`);
  if (new Set(anchors).size !== anchors.length) err(`vocab.json: anchor ganda di ${place}`);
  const sec = block.split(`place: '${place}'`)[1] || '';
  for (const a of anchors) if (!sec.includes(`'${a}'`)) err(`index.html: anchor ${a} (${place}) tidak dipasang di POL_VOCAB`);
  if (new Set(list.map((w) => w.word.toLowerCase())).size !== list.length) err(`vocab.json: kata ganda di ${place}`);
  for (const w of list) {
    const s = src.find((x) => x.id === w.id);
    if (!s || JSON.stringify(s) !== JSON.stringify(w)) err(`vocab.json: ${w.id} tidak sama dengan police_vocab.json`);
  }
}
if (src.length !== 100) err(`police_vocab.json: ${src.length} kata, harus 100`);
const ids = new Set(); for (const w of vocab) { if (ids.has(w.id)) err(`vocab.json: id ganda ${w.id}`); ids.add(w.id); }

const profiles = J('data/npc/npc_sesi11_profiles.json').concat(J('data/npc/npc_sesi8_profiles.json').filter((p) => p.npc_id === 'sari_polisi'));
const dialogs = J('data/npc/npc_sesi11_dialog.json').concat(J('data/npc/npc_sesi8_dialog.json').filter((d) => d.npc === 'sari_polisi'));
const byId = new Map(dialogs.map((d) => [d.dialog_id, d]));
if (profiles.length !== 6) err(`profil polisi: ${profiles.length}, harus 6 (5 baru + Bu Sari)`);
for (const p of profiles) {
  if (!NPC_PLACE[p.npc_id]) err(`profil ${p.npc_id}: lantai tidak dikenal`);
  for (const id of p.dialog_ids || []) if (!byId.has(id)) err(`profil ${p.npc_id}: dialog_id "${id}" tidak ada`);
  if (!(p.dialog_ids || []).some((id) => byId.get(id) && byId.get(id).kind === 'intro')) err(`profil ${p.npc_id}: tidak punya dialog pembuka`);
  for (const k of ['rendah_0_1', 'sedang_2', 'akrab_3_plus']) if (!(p.relasi_sapaan || {})[k] || !p.relasi_sapaan[k].length) err(`profil ${p.npc_id}: relasi_sapaan.${k} kosong`);
  if (!html.includes(`id: '${p.npc_id}'`)) err(`index.html: NPC ${p.npc_id} tidak dibuat`);
}
if (!byId.has('sari_polisi_report')) err('Bu Sari: dialog baru sari_polisi_report tidak ada');
for (const d of dialogs) {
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
        else if (v.place.startsWith('police_') && v.place !== place) err(`${at}.${nid}: new_words "${w}" bertempat ${v.place}, NPC di ${place}`);
      }
    }
  }
  if (d.kind === 'topic' && d.requires && d.requires.after && !byId.has(d.requires.after)) err(`${at}: requires.after tidak ada`);
}

console.log(`Police Station: ${profiles.length} NPC, ${dialogs.length} dialog, ${total} kata, 2 lantai`);
if (errors.length) { for (const e of errors) console.log('GALAT: ' + e); console.log(`GAGAL: ${errors.length} galat`); process.exit(1); }
console.log('LOLOS: 0 galat');
