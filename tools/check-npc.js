// Memeriksa data NPC berformat pilot terhadap vocab.json.
// Berkas: npc_profiles.json + npc_pilot_dialog.json, dan npc_sesiN_profiles.json + npc_sesiN_dialog.json kalau ada.
// Aturan tiap dialog:
//   - dialog_id unik di semua berkas; npc ada di profil berkas yang sama; start menunjuk node yang ada
//   - tiap node punya tepat 3 pilihan: satu best, satu ok, satu rude
//   - tiap next berisi node yang ada di dialog itu, atau "end"
//   - pilihan best dan ok punya accept (daftar tidak kosong)
//   - tiap id di new_words ada di vocab.json; untuk Ai/Naufal/Jodi place-nya harus apartment
//   - requires.after (kalau ada) menunjuk dialog_id yang ada (di berkas NPC atau di dialog_seed.json, mis. apartment_dialog_01)
// Aturan tiap kartu profil: npc_id unik; semua dialog_ids dan intro_dialog_id ada.
// Jalankan dari folder proyek:  node tools/check-npc.js
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const read = (f) => JSON.parse(fs.readFileSync(path.join(root, f), 'utf8'));
const vocab = read('data/config/vocab.json');
const byId = new Map(vocab.map((w) => [w.id, w]));
const seedIds = fs.existsSync(path.join(root, 'data/config/dialog_seed.json')) ? read('data/config/dialog_seed.json').map((d) => d.dialog_id) : [];
const PLACE_OF = { ai: 'apartment', naufal: 'apartment', jodi: 'apartment' };   // tempat wajib untuk NPC pilot apartemen

const sets = [['data/npc/npc_profiles.json', 'data/npc/npc_pilot_dialog.json']];
for (let n = 1; n < 20; n++) if (fs.existsSync(path.join(root, `data/npc/npc_sesi${n}_profiles.json`))) sets.push([`data/npc/npc_sesi${n}_profiles.json`, `data/npc/npc_sesi${n}_dialog.json`]);
if (fs.existsSync(path.join(root, 'data/campus/npc_kampus_profiles.json'))) sets.push(['data/campus/npc_kampus_profiles.json', 'data/campus/npc_kampus_dialog_intro.json']);
if (fs.existsSync(path.join(root, 'data/campus/npc_kampus_pengajar_profiles.json'))) sets.push(['data/campus/npc_kampus_pengajar_profiles.json', 'data/campus/npc_kampus_pengajar_dialog.json']);   // dosen pengajar lantai 2   // Kampus Tahap 2 (cek khusus: tools/check-kampus.js)

const problems = [];
const allDialogs = new Map(), allProfiles = new Map();
for (const [pf, df] of sets) {
  const P = read(pf), D = read(df);
  for (const p of P) { if (allProfiles.has(p.npc_id)) problems.push(`${pf}: npc_id ganda ${p.npc_id}`); allProfiles.set(p.npc_id, { p, pf, df }); }
  for (const d of D) { if (allDialogs.has(d.dialog_id)) problems.push(`${df}: dialog_id ganda ${d.dialog_id}`); allDialogs.set(d.dialog_id, { d, df, profiles: P }); }
}
const known = (id) => allDialogs.has(id) || seedIds.includes(id);

for (const [id, { d, df, profiles }] of allDialogs) {
  const at = `${df} · ${id}`;
  if (!profiles.some((p) => p.npc_id === d.npc)) problems.push(`${at}: npc "${d.npc}" tidak ada di profil berkas ini`);
  if (!d.nodes || !d.nodes[d.start]) problems.push(`${at}: start "${d.start}" tidak ada`);
  for (const [k, n] of Object.entries(d.nodes || {})) {
    const ch = n.choices || [];
    if (ch.length !== 3 || !['best', 'ok', 'rude'].every((r) => ch.filter((c) => c.rating === r).length === 1)) problems.push(`${at}/${k}: harus 3 pilihan best/ok/rude`);
    for (const c of ch) {
      if (!(c.next === 'end' || (d.nodes && d.nodes[c.next]))) problems.push(`${at}/${k}: next tidak valid "${c.next}"`);
      if ((c.rating === 'best' || c.rating === 'ok') && !(Array.isArray(c.accept) && c.accept.length)) problems.push(`${at}/${k}: accept kosong pada pilihan ${c.rating}`);
      for (const w of c.new_words || []) {
        if (!byId.has(w)) problems.push(`${at}/${k}: new_words "${w}" tidak ada di vocab.json`);
        else if (PLACE_OF[d.npc] && byId.get(w).place !== PLACE_OF[d.npc]) problems.push(`${at}/${k}: new_words "${w}" place ${byId.get(w).place}, harus ${PLACE_OF[d.npc]}`);
      }
    }
  }
  const after = d.requires && d.requires.after;
  if (after && !known(after)) problems.push(`${at}: requires.after "${after}" tidak ditemukan`);
}
for (const [nid, { p, pf }] of allProfiles) {
  for (const id of p.dialog_ids || []) if (!known(id)) problems.push(`${pf} · ${nid}: dialog_ids "${id}" tidak ditemukan`);
  if (p.intro_dialog_id && !known(p.intro_dialog_id)) problems.push(`${pf} · ${nid}: intro_dialog_id "${p.intro_dialog_id}" tidak ditemukan`);
}
const count = (f) => read(f).length;
for (const [pf, df] of sets) console.log(`${df}: ${count(df)} dialog · ${pf}: ${count(pf)} profil`);
console.log(problems.length ? `\nADA ${problems.length} MASALAH:\n` + problems.join('\n') : '\nSemua lolos.');
process.exit(problems.length ? 1 : 0);
