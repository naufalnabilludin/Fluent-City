# Brief untuk Claude Code: Fluent City 2.0 (Tata Ruang)

Status: draft v1 · Dibuat: 2026-11-19 · Pemilik: Naufal

Dokumen ini adalah instruksi kerja untuk Claude Code. Isinya: tujuan, keputusan yang sudah dan belum final, file yang dibutuhkan, tahapan kerja dengan syarat selesai, dan tabel penempatan bangunan.

---

## 1. Tujuan

Mengubah tata kota Fluent City dari versi 1.0 (bangunan ditambahkan satu per satu) menjadi versi 2.0 yang tersusun berdasarkan masterplan Compact University City: lima distrik, jaringan jalan berhierarki, pedestrian spine, dan sistem root per gedung.

Batasan utama: fungsi bangunan, NPC, dan dialog tidak boleh hilang. Aset tidak dibuat ulang.

---

## 2. Status keputusan

| No | Keputusan | Status | Default kerja (jika belum final) |
|---|---|---|---|
| D1 | Skala: 1 unit = berapa meter | PENDING | 1 unit = 10 m |
| D2 | Nama "Pasar District" | PENDING | Jangan ubah nama di file dulu. Tandai sebagai `lokasi_legacy` |
| D3 | Pemakaian blok tengah (X 38–64, Z 28–72) | PENDING | Taman/Central Plaza, belum ada gedung |
| D4 | Rel kereta: visual saja atau ada di engine | PENDING | Visual saja, tidak ada collider |
| D5 | Peta 2.0 penuh atau bertahap | PENDING | Peta penuh. Tahap dicatat sebagai metadata, belum mengubah visibilitas |
| D6 | Nama sekolah | FINAL | Fluent Junior High School |
| D7 | Lokasi sekolah | FINAL | North Academic, sisi timur, bersebelahan Language Academy |

Aturan: keputusan PENDING boleh dipakai sebagai default, tetapi setiap default wajib ditandai di `DECISIONS.md` dan dilaporkan ke Naufal sebelum rilis.

---

## 3. Dokumen dan file yang dibutuhkan

### 3.1 Sudah tersedia

| File | Isi | Dipakai untuk |
|---|---|---|
| Masterplan Baru Fluent City (teks) | Distrik, jalan, spine, koordinat konseptual, tahap kota, prioritas | Sumber utama tata ruang |
| Gambar peta arah desain | Visual 3D, hanya arah desain | Referensi visual, bukan koordinat |
| Karakter Bram + dialog JSON (D01–D50) | Dialog dengan field `lokasi` | Re-binding NPC dan dialog |

### 3.2 Belum tersedia (wajib sebelum Tahap 2)

| File | Fungsi | Catatan |
|---|---|---|
| `index.html` | Penempatan bangunan 1.0 | Sumber koordinat lama |
| `traffic.js` | Rute kendaraan 1.0 | Akan dirombak ke graf node dan edge |
| `campus_layout.json` | Data khusus kampus | Akan dipecah |
| Screenshot peta 1.0 (tampak atas dan beberapa sudut) | Baseline regresi | Dipakai untuk membandingkan sebelum dan sesudah |
| Daftar save/progress (jika ada) | Format penyimpanan progres | Dipakai untuk memastikan kompatibilitas |
| Repo git | Riwayat perubahan | Tiap tahap menjadi satu commit |

Jika file belum tersedia saat mulai, kerjakan Tahap 0 dan Tahap 1 dulu, lalu berhenti dan minta file yang kurang.

---

## 4. Aturan kerja (wajib)

1. **ID tidak berubah.** ID NPC dan dialog (D01–D50) tetap. Yang boleh berubah hanya posisi dan label lokasi.
2. **Satu sumber koordinat per gedung.** Koordinat utama ada di `city_layout.json`. Pintu, papan, dan NPC memakai koordinat lokal terhadap root gedung. Jangan menduplikasi koordinat.
3. **Data dulu, visual kemudian.** Urutan: data tata ruang → jaringan jalan → penempatan gedung → visual dan NPC.
4. **Jangan membuat ulang aset.** Model gedung dan tekstur dipakai ulang. Yang berubah hanya transformasi.
5. **Setiap tahap berakhir dengan commit dan laporan.** Laporan berisi apa yang berubah, apa yang diuji, dan apa yang masih terbuka.
6. **Jangan menghapus file tanpa izin.** Jika perlu menghapus, minta izin lebih dulu.
7. **Keputusan PENDING** hanya diterapkan sebagai default dan dicatat di `DECISIONS.md`.

---

## 5. Tahapan kerja

### Tahap 0: Baseline dan backup
- Buat branch `fluent-city-2.0` dari kondisi 1.0.
- Salin `index.html`, `traffic.js`, `campus_layout.json`, dan semua file dialog ke folder `backup-1.0/`.
- Catat daftar NPC beserta posisi dan lokasi saat ini ke `baseline_npc.json`.
- Catat daftar bangunan beserta koordinat saat ini ke `baseline_buildings.json`.
- **Syarat selesai:** backup dan dua file baseline sudah ada. Commit `chore: baseline 1.0`.

### Tahap 1: Finalisasi keputusan
- Buat `DECISIONS.md` berisi D1–D7 dengan status dan default kerja.
- Tanyakan ke Naufal untuk keputusan PENDING sebelum masuk Tahap 3.
- **Syarat selesai:** `DECISIONS.md` ada dan keputusan yang blocking sudah dijawab. Commit `docs: decision log`.

### Tahap 2: Pisahkan data tata ruang
- Buat `city_layout.json` yang memuat:
  - `scale`: nilai D1.
  - `districts`: lima distrik dengan batas X/Z dari masterplan.
  - `buildings`: setiap bangunan dengan `id`, `name`, `district`, `x`, `z`, `rotation`, `footprint` (lebar dan dalam), `status`, dan `phase`.
  - `roads`: hanya placeholder, diisi di Tahap 4.
  - `spine`: enam node dari masterplan.
- Pecah `campus_layout.json`: data kampus pindah ke `city_layout.json`. Sisanya tetap di `campus_layout.json` sebagai data internal kampus, tanpa koordinat duplikat.
- Isi `buildings` dari tabel penempatan di Bagian 6.
- **Syarat selesai:** JSON valid. Setiap bangunan di tabel punya tepat satu entri. Tidak ada koordinat yang tercatat di dua tempat. Commit `feat: city layout data`.

### Tahap 3: Refactor root gedung di `index.html`
- Ubah setiap gedung menjadi satu root group dengan posisi dan rotasi dari `city_layout.json`.
- Pintu, papan, dan NPC dipindah ke dalam root gedung dengan koordinat lokal.
- Lakukan refactor dengan posisi yang sama dengan 1.0 dulu. Jangan pindahkan gedung sebelum tes lolos.
- **Syarat selesai:** screenshot sebelum dan sesudah identik (toleransi piksel sesuai kesepakatan). Semua NPC tetap di posisi lama. Commit `refactor: building roots`.

### Tahap 4: Jaringan jalan di `traffic.js`
- Isi `roads` di `city_layout.json` dengan graf node dan edge.
- Setiap edge punya `class`: `boulevard`, `collector`, `local`. Kecepatan mengikuti kelas.
- Buat rute kendaraan sebagai rangkaian edge. Rute tidak boleh melewati pedestrian path.
- Hierarki jalan dari masterplan: Primary Boulevard (4 lajur, median), Secondary Collector (2 lajur), Local Street, Pedestrian Path.
- **Syarat selesai:** tidak ada edge yang memotong footprint gedung mana pun. Setiap distrik punya minimal dua akses. Semua rute kendaraan berhasil dari titik A ke B. Commit `feat: road graph`.

### Tahap 5: Penempatan gedung per distrik
- Pindahkan gedung ke posisi baru mengikuti tabel di Bagian 6, distrik demi distrik.
- Urutan distrik: Campus → North Academic → West Residential → Commercial → Transit & Waterfront.
- Tambahkan entri baru: gerbang kampus, lapangan, parkir, plaza kampus, taman tengah, Commercial Plaza, Fluent Junior High School, dan fasilitas lain yang belum ada.
- Setiap distrik diuji sebelum lanjut ke distrik berikutnya.
- **Syarat selesai per distrik:** tidak ada tabrakan footprint, setiap gedung punya akses jalan, jarak dari jalan utama sesuai setback, dan screenshot distrik tersebut sudah diperiksa. Commit per distrik: `feat(layout): campus district`, dan seterusnya.

### Tahap 6: Pedestrian spine, taman, dan ruang publik
- Buat jalur pedestrian dengan enam node dari masterplan.
- Tambahkan pohon, lampu, bangku, zebra cross, papan petunjuk, dan plaza kecil.
- Tambahkan Pocket Park di setiap kawasan hunian, Central Plaza (sesuai D3), Bike Lane, dan Waterfront Promenade.
- Di titik rel (D4), sediakan zebra cross atau underpass sesuai keputusan.
- **Syarat selesai:** spine bisa diikuti dari gerbang sampai Harbor Market tanpa melewati jalan kendaraan. Commit `feat: pedestrian spine`.

### Tahap 7: Re-binding NPC dan dialog
- Setiap NPC dipasang sebagai anak dari root gedung tempat dia berada.
- Perbarui field `lokasi` di semua file dialog:
  - D01–D05, D43, D45: Blue Heron Café (West Residential). Hapus "Pasar District" sesuai D2.
  - D46: Bay Clinic (Commercial).
  - D47: Stasiun Fluent Central (Transit).
  - D06–D42 dan D48–D50: audit dulu, catat lokasi yang sesuai dan yang tidak.
- Pastikan semua ID NPC dan dialog tidak berubah.
- **Syarat selesai:** `baseline_npc.json` dibandingkan dengan hasil akhir. Setiap NPC punya lokasi valid. Tidak ada NPC tanpa dialog atau dialog tanpa NPC. Commit `feat: npc rebinding`.

### Tahap 8: Sistem pertumbuhan kota (opsional, bisa ditunda)
- Tambahkan status lahan: `developed`, `reserved`, `green_space`, `road_reserve`, `public_facility`.
- Tambahkan tahap kota (`phase` 1–3) sebagai metadata. Visibilitas mengikuti D5.
- **Syarat selesai:** status setiap lahan tercatat dan tidak ada bangunan di lahan `green_space` atau `road_reserve`. Commit `feat: growth status`.

### Tahap 9: QA dan regresi
- Jalankan checklist di Bagian 7.
- Bandingkan hasil dengan `baseline_npc.json` dan `baseline_buildings.json`.
- **Syarat selesai:** semua checklist lolos atau masalahnya tercatat di `KNOWN_ISSUES.md`.

### Tahap 10: Rilis 2.0
- Tulis `CHANGELOG.md` yang mencatat perubahan lokasi bangunan dan NPC.
- Tandai tag `v2.0.0`.
- **Syarat selesai:** changelog lengkap dan semua keputusan PENDING sudah dikonfirmasi atau tercatat sebagai default.

---

## 6. Tabel penempatan bangunan

Koordinat final belum ada. Kolom X/Z diisi di Tahap 2 setelah D1 final. Setiap entri wajib punya distrik, penataan, dan footprint.

| Distrik | Bangunan | Penataan | Status |
|---|---|---|---|
| Campus | Rektorat | Dekat gerbang utama | Pindah |
| Campus | Komunikasi, Psikologi, Antropologi, Ekonomi, Ilmu Budaya, Filsafat | Mengelilingi halaman tengah | Pindah |
| Campus | Gerbang utama (University Main Gate) | Titik awal pedestrian spine | Baru |
| Campus | Lapangan, parkir, plaza kampus, taman tengah | Sesuai denah kampus | Baru |
| North Academic | Perpustakaan | Berdekatan dengan Language Academy | Pindah |
| North Academic | Language Academy | Menghadap plaza pendidikan | Pindah |
| North Academic | Fluent Junior High School | Sisi timur, bersebelahan Language Academy, akses dari Local Street, halaman menghadap plaza pendidikan | Baru |
| West Residential | Rumah Tetangga | Pusat lingkungan permukiman | Pindah |
| West Residential | Apartemen | Dekat jalan kolektor | Pindah |
| West Residential | Iron Gym | Tepi kawasan hunian | Pindah |
| West Residential | Blue Heron Café (Bram) | Dekat taman dan jalur pejalan kaki | Pindah |
| West Residential | Pocket Park | Satu per lingkungan hunian | Baru |
| Commercial | Skyline Tower | Landmark pusat kota, 8–12 lantai | Pindah |
| Commercial | Bank | Dekat plaza komersial | Pindah |
| Commercial | Kantor Pos | Koridor komersial | Pindah |
| Commercial | FreshMart | Jalan utama perdagangan | Pindah |
| Commercial | Quick Fix | Dekat FreshMart | Pindah |
| Commercial | Fresh Cut | Koridor pertokoan | Pindah |
| Commercial | Noodle House | Jalan komersial aktif | Pindah |
| Commercial | Star Cinema | Dekat plaza hiburan | Pindah |
| Commercial | City Inn | Dekat kawasan stasiun | Pindah |
| Commercial | Bay Clinic (Klinik, D46) | Dekat jalan kolektor utama | Pindah |
| Commercial | Commercial Plaza | Node ketiga pedestrian spine | Baru |
| Central (D3) | Central Plaza | Pusat pertemuan, usulan | Baru, PENDING |
| Waterfront | Harbor Market | Tepi laut dan area publik | Pindah |
| Waterfront | Taman Riverside | Sepanjang tepian air | Pindah |
| Waterfront | Waterfront Promenade | Jalur rekreasi tepi air | Baru |
| Transit | Stasiun Fluent Central (D47) | Pusat transit selatan | Pindah |
| Transit | Terminal Bus | Tenggara, terhubung dengan stasiun | Pindah |
| Lintas distrik | Bike Lane | Menghubungkan seluruh distrik | Baru |

Catatan: "Pindah" berarti gedung sudah ada di 1.0 dan posisinya berubah. "Baru" berarti belum ada di 1.0 dan perlu model baru atau model yang dipakai ulang dari aset yang ada.

---

## 7. Checklist QA

- [ ] Setiap NPC bisa didekati dari jalur pejalan kaki.
- [ ] Setiap dialog bisa dipicu dari NPC-nya.
- [ ] Tiga pilihan jawaban (best/ok/poor) berfungsi dan membalas sesuai.
- [ ] Tidak ada gedung yang bertabrakan dengan gedung atau jalan lain.
- [ ] Setiap distrik punya minimal dua akses jalan.
- [ ] Rute kendaraan berhasil dari setiap titik ke titik lain.
- [ ] Spine bisa diikuti dari gerbang kampus sampai Harbor Market.
- [ ] Rel kereta punya penyeberangan di titik yang sudah ditentukan.
- [ ] Save progres lama bisa dimuat (jika format save ada).
- [ ] Tidak ada koordinat duplikat di file mana pun.
- [ ] Semua keputusan PENDING sudah tercatat di `DECISIONS.md`.
- [ ] Changelog sudah ditulis.

---

## 8. Prompt pembuka untuk Claude Code

Salin teks ini ke Claude Code saat membuka repo:

> Baca `claude/handoff-claude-code-fluent-city-2.md` dari project ini sebagai brief utama. Mulai dari Tahap 0 dan Tahap 1. Jangan pindahkan gedung sebelum Tahap 3 lulus. Untuk setiap tahap, laporkan perubahan, hasil tes, dan hal yang masih terbuka. Jika ada file yang belum tersedia, berhenti dan minta file itu sebelum lanjut.
