# Brief untuk Claude Code: Fluent City 2.0 (v4, sesuai repo)

Status: v4 · 2026-11-19 · Pemilik: Naufal
Menggantikan: `handoff-claude-code-fluent-city-2.md` (v3). Jika berbeda, pakai file ini.

Folder kerja: `Fluent City/` (repo game, server: `PORT=5174 node tools/serve.js`).

---

## 1. Tujuan

Menyusun ulang tata ruang kota Lingo District / Fluent City sesuai masterplan Compact University City (lihat `docs/masterplan-2.0.txt`). Fungsi bangunan, NPC, kosakata, dialog, dan progres save tidak boleh hilang. Aset tidak dibuat ulang.

---

## 2. Aturan wajib dari repo (baca dulu)

1. **`docs/PLAN.md` adalah dokumen acuan tunggal.** Perubahan tempat, NPC, atau objek harus diedit di PLAN.md dulu, baru diterapkan di kode. Jangan mengubah daftar tempat dari dalam kode.
2. **`docs/CATATAN.md` dicatat setiap tahap**, sesuai kebiasaan yang sudah ada.
3. **Setelah mengubah JSON data, jalankan `node tools/sync-dialog.js`.** Data disalin ke `index.html` supaya game bisa dibuka lewat `file://`. Setiap file JSON baru harus didaftarkan di `tools/sync-dialog.js`.
4. **Uji sebelum commit:** `node tools/check-kampus.js`, `node tools/check-npc.js`, `node tools/check-bram.js`, `node tools/test-traffic.js`, dan `node tools/test-kampus.js` harus lolos.
5. **Dua skala berbeda, jangan dicampur.** Skala masterplan adalah 1 unit = 4,2 m. Skala denah kampus di `campus_layout.json` adalah 0,12 (dunia per unit SVG). Beri nama field yang jelas, misalnya `masterplan_meters_per_unit`.
6. **Jangan menghapus file tanpa izin.** Backup yang sudah ada di `backups/` tetap dipertahankan.

---

## 3. Keputusan (FINAL)

| No | Keputusan | Keterangan |
|---|---|---|
| D1 | Skala masterplan | 1 unit = 4,2 m. Grid 100 × 100 unit = 420 m, sama dengan tanah dasar sekarang. Blok 70–100 m setara 17–24 unit. |
| D2 | Nama distrik komersial | "Central & East Commercial" menjadi **Pasar District**. |
| D3 | Blok tengah (X 38–64, Z 28–72) | Taman tengah kota dengan jalur dan air mancur. Tidak ada bangunan. |
| D4 | Rel kereta | **Dibangun baru** di 2.0. Rel belum ada di `index.html`. Dibuat bersama Stasiun Fluent Central, termasuk collider dan penyeberangan. |
| D5 | Peta penuh | Semua bangunan aktif sejak awal. Tidak ada fase visibilitas kota. |
| D6 | Nama sekolah | **Fluent Junior High School**, tempat baru (bukan ganti nama). |
| D7 | Lokasi sekolah | North Academic, sisi timur, bersebelahan Language Academy, akses dari Local Street. |
| D8 | Lokasi Bram | Bram dipindah dari Harbor Market ke **Blue Heron Café** (Pasar District). Harbor Market tetap ada sebagai tempat. |
| D9 | Blue Heron Café | Dipindah ke Pasar District, dekat taman dan jalur pejalan kaki. |

Catatan: "Fase build" di PLAN.md adalah urutan pengerjaan konten game, bukan tahap pertumbuhan kota. Tidak perlu diubah.

---

## 4. Kondisi repo saat ini (dari pemeriksaan)

- **Tidak ada git.** Tahap 0 harus `git init` dan commit baseline sebelum apa pun.
- **Backup 1.0 sudah ada** di `backups/` (index.backup-*, traffic.backup-jalur4.js). Tidak perlu membuat folder backup baru, cukup catat hash commit baseline.
- **Kampus sudah dibangun** (Tahap 1 dan 2 selesai): Rektorat, enam jurusan, gerbang, lapangan, parkir, plaza, dan taman. Data ada di `data/config/campus_layout.json`. Lokasinya di barat kota.
- **Dua distrik di game:** "Pusat" dan "Pinggiran" (kolom Distrik di PLAN.md). Masterplan memakai lima distrik. Default: tambahkan field `distrik_masterplan` tanpa mengganti field lama, supaya logika game lama tidak rusak.
- **Bram** tercatat di Harbor Market di PLAN.md dan CATATAN.md. Setelah D8, ini harus diubah. Lokasi di file dialog sudah menyebut "Blue Heron Cafe, Pasar District", jadi sebagian besar sudah sesuai.
- **Sumber dialog Bram ada tiga**: `dialog bram/` (10 berkas asli), `data/stories/bram_dialogue_game.json` (gabungan 50 dialog, yang dipakai game), dan `data/stories/bram_dialogues.json` (format lama, hanya cadangan). Sumber utama adalah `bram_dialogue_game.json`. Sumber lain dibiarkan dan ditandai di CATATAN.md.
- **Language Academy** sudah tercatat sebagai "Sekolah Language Academy" (#4 di PLAN.md, fase 2b). Ini tetap ada, dan Fluent Junior High School dibuat sebagai tempat tambahan.
- **Rel kereta** belum ada. Kosakata "kereta" ada di `vocab.json`, tetapi tidak ada geometri rel.
- **Save** disimpan lewat `SAVE_KEY` di `index.html`. Tidak ada file format save terpisah.

---

## 5. Pemetaan masterplan ke game

Kolom "Di game" mengacu ke nomor di PLAN.md. "Baru" berarti belum ada di PLAN.md dan perlu ditambahkan dulu ke PLAN.md.

| Masterplan | Di game (PLAN.md) | Status | Aksi |
|---|---|---|---|
| Rektorat, 6 jurusan, gerbang, lapangan, parkir, plaza, taman kampus | Fluent University (campus_layout.json) | Selesai Tahap 1–2 | Pertahankan posisi. Cek kesesuaian dengan masterplan. |
| Perpustakaan | #9 Perpustakaan | Belum (fase 3a) | Tempatkan di North Academic, berdekatan Language Academy. |
| Language Academy | #4 Sekolah Language Academy | Belum (fase 2b) | Tempatkan di North Academic, menghadap plaza pendidikan. |
| Fluent Junior High School | Baru | — | Tambahkan ke PLAN.md, lalu tempatkan di North Academic sisi timur (D6, D7). |
| Rumah Tetangga | #13 Rumah Tetangga (Pak Budi) | Kerangka | Tempatkan di West Residential. |
| Apartemen | #1 Apartemen | Ada | Pindahkan ke West Residential, dekat jalan kolektor. |
| Iron Gym | #20 Gym "Iron Gym" | Kerangka | Tepi kawasan hunian. |
| Blue Heron Café | #2 Kafe Blue Heron | Ada | Pindahkan ke Pasar District (D9). Bram pindah ke sini (D8). |
| Pocket Park | Baru | — | Satu per kawasan hunian. |
| Skyline Tower | #10 Kantor Skyline Tower | Belum (fase 3a) | Landmark Pasar District, 8–12 lantai. |
| Bank | #11 Bank | Belum (fase 2d) | Dekat plaza komersial. |
| Kantor Pos | #15 Kantor Pos | Kerangka | Koridor komersial. |
| FreshMart | #12 Minimarket "FreshMart" | Kerangka | Jalan utama perdagangan. |
| Quick Fix | #18 Bengkel & SPBU "Quick Fix" | Kerangka | Dekat FreshMart. |
| Fresh Cut | #16 Salon "Fresh Cut" | Kerangka | Koridor pertokoan. |
| Noodle House | #14 Restoran "Noodle House" | Kerangka | Jalan komersial aktif. |
| Star Cinema | #19 Bioskop "Star Cinema" | Kerangka | Dekat plaza hiburan. |
| City Inn | #17 Hotel "City Inn" | Kerangka | Dekat kawasan stasiun. |
| Bay Clinic | #8 Klinik Bay Clinic | Belum (fase 2b) | Dekat jalan kolektor utama. Dialog D46. |
| Commercial Plaza | Baru | — | Node ketiga pedestrian spine. |
| Taman tengah kota | Baru | — | Taman tengah (D3). |
| Harbor Market | #3 Pasar Harbor Market | Ada | Pertahankan. |
| Taman Riverside | #7 Taman Riverside | Belum (fase 2a) | Sepanjang tepian air. |
| Waterfront Promenade | Baru | — | Jalur rekreasi tepi air. |
| Stasiun Fluent Central | #5 Stasiun Fluent Central | Belum (fase 2a) | Pusat transit selatan. Dialog D47. Penyeberangan rel di sini. |
| Terminal Bus | #6 Terminal Bus | Belum (fase 2a) | Tenggara, terhubung stasiun. |
| Rel kereta (D4) | Baru | — | Dibangun bersama stasiun. |
| Bike Lane | Baru | — | Menghubungkan semua distrik. |

Catatan: 20 tempat di PLAN.md sudah ada di daftar. Entri baru harus masuk PLAN.md dulu.

---

## 6. Yang masih harus disediakan (selain yang sudah ada)

| Item | Kenapa | Cara |
|---|---|---|
| Screenshot peta 1.0 (tampak atas dan dua sudut) | Baseline regresi | Jalankan `PORT=5174 node tools/serve.js`, lalu ambil screenshot. Bisa dikerjakan Claude Code di Tahap 0. |
| Repo git | Riwayat dan rollback | `git init` di Tahap 0. |

---

## 7. Tahapan

### Tahap 0: Baseline
- `git init`, commit kondisi 1.0 sebagai `chore: baseline 1.0`. Catat hash di CATATAN.md.
- Simpan screenshot peta 1.0 ke `docs/baseline/`.
- Catat daftar NPC dan posisi ke `docs/baseline/npc.json`, dan daftar bangunan dan koordinat ke `docs/baseline/buildings.json`.
- **Syarat selesai:** commit baseline dan dua file baseline ada.

### Tahap 1: Dokumentasi
- Tambahkan D1–D9 ke PLAN.md (bagian keputusan atau bagian baru).
- Tambahkan Fluent Junior High School dan entri baru lain (Bagian 5) ke daftar tempat di PLAN.md.
- Buat `docs/DECISIONS.md` sebagai ringkasan. Catat juga default yang dipakai.
- **Syarat selesai:** PLAN.md dan DECISIONS.md diperbarui. Commit `docs: plan 2.0`.

### Tahap 2: Data tata ruang
- Buat `data/config/city_layout.json` berisi: `masterplan_meters_per_unit: 4.2`, lima distrik dengan batas X/Z (grid 100 × 100), daftar bangunan dengan `id`, `name`, `district`, `distrik_masterplan`, `x`, `z`, `rotation`, `footprint`, `status`, dan `place_no` (nomor di PLAN.md).
- Jangan menduplikasi koordinat kampus. Kampus tetap di `campus_layout.json`, dan `city_layout.json` hanya merujuk ke sana.
- Daftarkan `city_layout.json` di `tools/sync-dialog.js`, lalu jalankan sync.
- **Syarat selesai:** JSON valid, sync berjalan, setiap tempat di PLAN.md punya tepat satu entri. Commit `feat: city layout data`.

### Tahap 3: Root gedung di `index.html`
- Setiap gedung dijadikan root group dengan posisi dan rotasi dari `city_layout.json`. Pintu, papan, dan NPC memakai koordinat lokal.
- Refactor dulu dengan posisi yang sama dengan 1.0. Jangan pindahkan gedung sebelum tes lolos.
- **Syarat selesai:** screenshot sama dengan baseline. Semua tes lolos. Commit `refactor: building roots`.

### Tahap 4: Jaringan jalan
- Baca `traffic.js` dulu. File ini mungkin sudah punya logika rute. Jangan mengasumsikan dari awal.
- Buat graf node dan edge di `city_layout.json` dengan kelas `boulevard`, `collector`, `local`. Kecepatan mengikuti kelas.
- Jalan yang memotong rel hanya boleh di titik perlintasan atau underpass.
- Jalan penghubung kampus yang sudah ada (`WS–UG`) dipertahankan.
- **Syarat selesai:** `node tools/test-traffic.js` lolos. Tidak ada edge yang memotong footprint. Commit `feat: road graph`.

### Tahap 5: Penempatan per distrik
- Urutan: Campus (sudah ada, cek saja) → North Academic → West Residential → Pasar District → Transit & Waterfront.
- Pindahkan gedung sesuai Bagian 5. Tempatkan entri baru setelah PLAN.md diperbarui.
- Setiap distrik diuji sebelum lanjut.
- **Syarat selesai per distrik:** tidak ada tabrakan footprint, setiap gedung punya akses jalan, dan screenshot distrik sudah diperiksa. Commit per distrik.

### Tahap 6: Rel, stasiun, spine, dan taman
- Bangun rel (D4) dan Stasiun Fluent Central dengan penyeberangan. Pasang collider sepanjang rel.
- Buat taman tengah (D3), pedestrian spine dengan enam node dari masterplan, Pocket Park, Bike Lane, dan Waterfront Promenade.
- **Syarat selesai:** spine bisa diikuti dari gerbang kampus sampai Harbor Market tanpa melewati jalan kendaraan. Pemain tidak bisa menembus rel di luar penyeberangan. Commit `feat: rail and spine`.

### Tahap 7: Re-binding NPC dan dialog
- Setiap NPC menjadi anak dari root gedung tempatnya berada.
- Bram: pindahkan ke Blue Heron Café (D8). Perbarui field `lokasi` di `bram_dialogue_game.json` dan `dialog bram/` menjadi "Blue Heron Cafe, Pasar District" (sudah sesuai untuk sebagian besar file), lalu jalankan `tools/sync-dialog.js` dan `tools/check-bram.js`.
- Dialog lain: audit lokasi terhadap PLAN.md. Jangan mengubah ID.
- **Syarat selesai:** `check-npc.js` dan `check-bram.js` lolos. Tidak ada NPC tanpa dialog atau dialog tanpa NPC. Commit `feat: npc rebinding`.

### Tahap 8: Status lahan (opsional)
- Tambahkan `status` lahan (`developed`, `reserved`, `green_space`, `road_reserve`, `public_facility`) sebagai data. Tidak ada fase visibilitas.
- **Syarat selesai:** tidak ada bangunan di `green_space` atau `road_reserve`. Commit `feat: land status`.

### Tahap 9: QA dan regresi
- Jalankan semua tes di Bagian 2 nomor 4.
- Bandingkan dengan baseline.
- Save lama harus tetap bisa dimuat (uji dengan save dari 1.0 melalui `SAVE_KEY`).
- Hasil dicatat di `docs/KNOWN_ISSUES.md` bila ada yang belum lolos.

### Tahap 10: Rilis 2.0
- Tulis `docs/CHANGELOG.md` yang mencatat perubahan lokasi bangunan dan NPC.
- Tag `v2.0.0`.

---

## 8. Checklist QA

- [ ] Setiap NPC bisa didekati dari jalur pejalan kaki.
- [ ] Setiap dialog bisa dipicu dari NPC-nya. Tiga pilihan (best/ok/poor) berfungsi.
- [ ] Bram berada di Blue Heron Café dan dialognya berjalan.
- [ ] Tidak ada gedung yang bertabrakan dengan gedung atau jalan.
- [ ] Setiap distrik punya minimal dua akses jalan.
- [ ] Rute kendaraan berhasil dari setiap titik ke titik lain (`test-traffic.js`).
- [ ] Rel punya collider dan penyeberangan. Pemain tidak bisa menembus rel.
- [ ] Taman tengah tidak punya bangunan dan bisa dilewati pejalan kaki.
- [ ] Kampus tetap berfungsi (`check-kampus.js`, `test-kampus.js`).
- [ ] Save dari 1.0 bisa dimuat.
- [ ] Setelah edit JSON, `sync-dialog.js` sudah dijalankan.
- [ ] Setiap keputusan dan default tercatat di `docs/DECISIONS.md`.
- [ ] `docs/CHANGELOG.md` sudah ditulis.

---

## 9. Prompt pembuka untuk Claude Code

> Baca `docs/handoff-claude-code-v4.md` sebagai brief utama, lalu `docs/PLAN.md` dan `docs/CATATAN.md`. Ikuti aturan di Bagian 2. Mulai dari Tahap 0. Jangan pindahkan gedung sebelum Tahap 3 lulus. Setelah tiap tahap, laporkan perubahan, hasil tes, dan hal yang masih terbuka. Jika ada file yang kurang, berhenti dan minta.
