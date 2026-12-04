// Menyalin berkas konten ke dalam index.html sebagai blok <script type="application/json">.
// Salinan itu dipakai saat index.html dibuka lewat file://, karena browser memblokir fetch file lokal.
// Jalankan dari folder proyek setiap kali salah satu berkas ini berubah:  node tools/sync-dialog.js
//   content/dialog.json  → #dialogFallback
//   vocab.json           → #vocabFallback   (Fase 3c)
//   dialog_seed.json     → #seedFallback    (Fase 3c)
//   dialog_ruko.json     → #rukoFallback    (integrasi ruko)
//   npc_profiles.json    → #npcProfilesFallback, npc_pilot_dialog.json → #npcPilotFallback (NPC pilot)
//   (path file sudah mengikuti struktur data/ sejak reorganisasi 19 Nov 2026; daftar lengkap ada di baris embed(...) di bawah)
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const htmlPath = path.join(root, 'index.html');
let html = fs.readFileSync(htmlPath, 'utf8');

function embed(relPath, blockId, required) {
  const p = path.join(root, relPath);
  if (!fs.existsSync(p)) {
    if (required) throw new Error(`${relPath} tidak ditemukan`);
    console.log(`LEWAT: ${relPath} tidak ada`);
    return null;
  }
  const data = JSON.parse(fs.readFileSync(p, 'utf8'));              // gagal di sini = JSON tidak valid
  const packed = JSON.stringify(data).replace(/</g, '\\u003c');     // aman di dalam <script>
  const re = new RegExp(`(<script type="application/json" id="${blockId}">)[\\s\\S]*?(</script>)`);
  if (!re.test(html)) throw new Error(`Blok ${blockId} tidak ditemukan di index.html`);
  html = html.replace(re, (_, a, b) => a + packed + b);
  return data;
}

const dialog = embed(path.join('content', 'dialog.json'), 'dialogFallback', true);
const vocab = embed('data/config/vocab.json', 'vocabFallback', false);
const seed = embed('data/config/dialog_seed.json', 'seedFallback', false);
const ruko = embed('data/stories/dialog_ruko.json', 'rukoFallback', false);        // integrasi ruko
const npcProf = embed('data/npc/npc_profiles.json', 'npcProfilesFallback', false);   // NPC pilot
const npcPilot = embed('data/npc/npc_pilot_dialog.json', 'npcPilotFallback', false);
const npcS1P = embed('data/npc/npc_sesi1_profiles.json', 'npcSesi1ProfilesFallback', false);   // NPC sesi 1
const npcS1D = embed('data/npc/npc_sesi1_dialog.json', 'npcSesi1DialogFallback', false);
const npcS2P = embed('data/npc/npc_sesi2_profiles.json', 'npcSesi2ProfilesFallback', false);   // NPC sesi 2
const npcS2D = embed('data/npc/npc_sesi2_dialog.json', 'npcSesi2DialogFallback', false);
const npcS3P = embed('data/npc/npc_sesi3_profiles.json', 'npcSesi3ProfilesFallback', false);   // NPC sesi 3
const npcS3D = embed('data/npc/npc_sesi3_dialog.json', 'npcSesi3DialogFallback', false);
const npcS4P = embed('data/npc/npc_sesi4_profiles.json', 'npcSesi4ProfilesFallback', false);   // NPC sesi 4
const npcS4D = embed('data/npc/npc_sesi4_dialog.json', 'npcSesi4DialogFallback', false);
const npcS5P = embed('data/npc/npc_sesi5_profiles.json', 'npcSesi5ProfilesFallback', false);   // NPC sesi 5
const npcS5D = embed('data/npc/npc_sesi5_dialog.json', 'npcSesi5DialogFallback', false);
const npcS6P = embed('data/npc/npc_sesi6_profiles.json', 'npcSesi6ProfilesFallback', false);   // NPC Fluent Mall lantai 1
const npcS6D = embed('data/npc/npc_sesi6_dialog.json', 'npcSesi6DialogFallback', false);
const npcS7P = embed('data/npc/npc_sesi7_profiles.json', 'npcSesi7ProfilesFallback', false);   // NPC Skyline Tower lantai 2-8
const npcS7D = embed('data/npc/npc_sesi7_dialog.json', 'npcSesi7DialogFallback', false);
const npcS8P = embed('data/npc/npc_sesi8_profiles.json', 'npcSesi8ProfilesFallback', false);   // NPC gedung kota
const npcS8D = embed('data/npc/npc_sesi8_dialog.json', 'npcSesi8DialogFallback', false);
const beritaP = embed('data/berita/berita_profiles.json', 'beritaProfilesFallback', false);   // Berita Kota tahap 1
const beritaD = embed('data/berita/berita_dialog.json', 'beritaDialogFallback', false);
const kasusP = embed('data/kasus/kasus_profiles.json', 'kasusProfilesFallback', false);   // Kasus Kota tahap 2
const kasusD = embed('data/kasus/kasus_dompet_dialog.json', 'kasusDialogFallback', false);
const npcS9P = embed('data/npc/npc_sesi9_profiles.json', 'npcSesi9ProfilesFallback', false);   // NPC Fluent City Hall 4 lantai
const npcS9D = embed('data/npc/npc_sesi9_dialog.json', 'npcSesi9DialogFallback', false);
const npcS10P = embed('data/npc/npc_sesi10_profiles.json', 'npcSesi10ProfilesFallback', false);   // NPC Fluent City Grand Square
const npcS10D = embed('data/npc/npc_sesi10_dialog.json', 'npcSesi10DialogFallback', false);
const npcS11P = embed('data/npc/npc_sesi11_profiles.json', 'npcSesi11ProfilesFallback', false);   // NPC Police Station 2 lantai
const npcS11D = embed('data/npc/npc_sesi11_dialog.json', 'npcSesi11DialogFallback', false);
const npcKP = embed('data/campus/npc_kampus_profiles.json', 'npcKampusProfilesFallback', false);   // NPC kampus (Tahap 2)
const npcKD = embed('data/campus/npc_kampus_dialog_intro.json', 'npcKampusDialogFallback', false);
const npcKPP = embed('data/campus/npc_kampus_pengajar_profiles.json', 'npcKampusPengajarProfilesFallback', false);   // dosen pengajar lantai 2 (kampus Tahap 2)
const npcKPD = embed('data/campus/npc_kampus_pengajar_dialog.json', 'npcKampusPengajarDialogFallback', false);
const asramaP = embed('data/campus/asrama_profiles.json', 'asramaProfilesFallback', false);   // Student Dormitory A (rancangan-asrama-a.md Tahap 3)
const asramaD = embed('data/campus/asrama_dialog.json', 'asramaDialogFallback', false);
const bram = embed('data/stories/bram_dialogues.json', 'bramDialoguesFallback', false);   // Bram's Money Corner
const bramGame = embed('data/stories/bram_dialogue_game.json', 'bramGameFallback', false);   // dialog interaktif Bram (3 giliran × 3 pilihan)
const arif0105 = embed('data/arif/dialog-01-05.json', 'arifDialog0105Fallback', false);   // Pak Arif, Central Park (mekanisme sama seperti Bram)
const arif0610 = embed('data/arif/dialog-06-10.json', 'arifDialog0610Fallback', false);
const arif1115 = embed('data/arif/dialog-11-15.json', 'arifDialog1115Fallback', false);
const arif1620 = embed('data/arif/dialog-16-20.json', 'arifDialog1620Fallback', false);
const arif2125 = embed('data/arif/dialog-21-25.json', 'arifDialog2125Fallback', false);
const arif2630 = embed('data/arif/dialog-26-30.json', 'arifDialog2630Fallback', false);
const arif3135 = embed('data/arif/dialog-31-35.json', 'arifDialog3135Fallback', false);
const arif3640 = embed('data/arif/dialog-36-40.json', 'arifDialog3640Fallback', false);
const arif4145 = embed('data/arif/dialog-41-45.json', 'arifDialog4145Fallback', false);
const arif4650 = embed('data/arif/dialog-46-50.json', 'arifDialog4650Fallback', false);
const campus = embed('data/config/campus_layout.json', 'campusLayoutFallback', false);   // Kampus Tahap 1
const cityLayout = embed('data/config/city_layout.json', 'cityLayoutFallback', false);   // Tata ruang 2.0 (Tahap 2)
const reading = embed(path.join('content', 'reading.json'), 'readingFallback', false);   // Fase 3a
fs.writeFileSync(htmlPath, html);

console.log(`OK: ${dialog.dialogs.length} percakapan, ${Object.keys(dialog.words).length} kata disalin ke index.html`);
if (vocab) console.log(`OK: vocab.json ${vocab.length} kata`);
if (seed) console.log(`OK: dialog_seed.json ${seed.length} dialog`);
if (ruko) console.log(`OK: dialog_ruko.json ${ruko.length} dialog`);
if (npcProf) console.log(`OK: npc_profiles.json ${npcProf.length} NPC`);
if (npcPilot) console.log(`OK: npc_pilot_dialog.json ${npcPilot.length} dialog`);
if (npcS1P) console.log(`OK: npc_sesi1_profiles.json ${npcS1P.length} NPC`);
if (npcS1D) console.log(`OK: npc_sesi1_dialog.json ${npcS1D.length} dialog`);
if (npcS2P) console.log(`OK: npc_sesi2_profiles.json ${npcS2P.length} NPC`);
if (npcS2D) console.log(`OK: npc_sesi2_dialog.json ${npcS2D.length} dialog`);
if (npcS3P) console.log(`OK: npc_sesi3_profiles.json ${npcS3P.length} NPC`);
if (npcS3D) console.log(`OK: npc_sesi3_dialog.json ${npcS3D.length} dialog`);
if (npcS4P) console.log(`OK: npc_sesi4_profiles.json ${npcS4P.length} NPC`);
if (npcS4D) console.log(`OK: npc_sesi4_dialog.json ${npcS4D.length} dialog`);
if (npcS5P) console.log(`OK: npc_sesi5_profiles.json ${npcS5P.length} NPC`);
if (npcS5D) console.log(`OK: npc_sesi5_dialog.json ${npcS5D.length} dialog`);
if (npcS6P) console.log(`OK: npc_sesi6_profiles.json ${npcS6P.length} NPC`);
if (npcS6D) console.log(`OK: npc_sesi6_dialog.json ${npcS6D.length} dialog`);
if (beritaD) console.log(`OK: berita_dialog.json ${beritaD.length} dialog`);
if (kasusD) console.log(`OK: kasus_dompet_dialog.json ${kasusD.length} dialog`);
if (npcKP) console.log(`OK: npc_kampus_profiles.json ${npcKP.length} NPC`);
if (npcKD) console.log(`OK: npc_kampus_dialog_intro.json ${npcKD.length} dialog`);
if (npcKPP) console.log(`OK: npc_kampus_pengajar_profiles.json ${npcKPP.length} NPC`);
if (npcKPD) console.log(`OK: npc_kampus_pengajar_dialog.json ${npcKPD.length} dialog`);
if (asramaP) console.log(`OK: asrama_profiles.json ${asramaP.length} NPC`);
if (asramaD) console.log(`OK: asrama_dialog.json ${asramaD.length} dialog`);
if (bram) console.log(`OK: bram_dialogues.json ${bram.length} baris dialog`);
if (bramGame) console.log(`OK: bram_dialogue_game.json ${bramGame.length} dialog interaktif`);
for (const [n, v] of [['dialog-01-05', arif0105], ['dialog-06-10', arif0610], ['dialog-11-15', arif1115], ['dialog-16-20', arif1620], ['dialog-21-25', arif2125],
  ['dialog-26-30', arif2630], ['dialog-31-35', arif3135], ['dialog-36-40', arif3640], ['dialog-41-45', arif4145], ['dialog-46-50', arif4650]])
  if (v) console.log(`OK: arif/${n}.json ${v.dialog.length} dialog`);
if (campus) console.log(`OK: campus_layout.json ${campus.faculty_slots.length} gedung jurusan`);
if (cityLayout) console.log(`OK: city_layout.json ${cityLayout.buildings.length} bangunan, ${cityLayout.districts.length} zona`);
if (reading) console.log(`OK: reading.json ${reading.stories.length} cerita`);
