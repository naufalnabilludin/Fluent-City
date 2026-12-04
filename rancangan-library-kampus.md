# Rancangan Library Kampus (Fluent University Library)

Dibuat: 29 Nov 2026. Denah acuan: denah 4 lantai dengan pintu dan lift yang sudah disetujui (lantai 1 Main Library, lantai 2 Faculty Reading Rooms A, lantai 3 Faculty Reading Rooms B, lantai 4 Research & Creative Hub).

Lingkup dokumen ini: bangunan, interior, pintu, dan lift saja. NPC, dialog, dan kosakata akan dibahas setelah 5 tahap ini selesai.

## Prasyarat

- Tahap 0 pemindahan kampus sudah selesai: Asrama Mahasiswa B diganti menjadi library, Perpustakaan Kampus lama dihapus, dan Student Center sudah berupa kotak kosong di u 76..104, v 33..49.
- Asrama Mahasiswa A tidak diubah.
- Gedung Rektorat, gedung jurusan, Language Academy, dan Gedung Olahraga tidak diubah.

## Perubahan dari masterplan v3

| Item | v3 | Sekarang |
|---|---|---|
| Nama | Perpustakaan Kampus | Fluent University Library |
| Footprint | u 23,5..35, v 32..52 (11,5 x 20 m) | u 23,5..35, v 32..55 (11,5 x 23 m) |
| Tinggi | 11 m | 16 m (4 lantai x 4 m) |
| Akses vertikal | Tidak ditentukan | Lift saja, tanpa tangga |

Jarak ke Asrama A (2 m) dan ke Komunikasi (5 m) dibiarkan dulu sesuai keputusan.

## Data posisi

- Footprint world: x -172,11 s.d. -160,61 dan z -163,61 s.d. -140,61.
- Konversi lokal: x = -172,11 + a, z = -163,61 + b. a = 0..11,5 dari barat ke timur. b = 0..23 dari utara ke selatan.
- Ketinggian (y): lantai 1 = 0, lantai 2 = 4, lantai 3 = 8, lantai 4 = 12, atap = 16.
- Fasad selatan (b = 23) adalah sisi pintu masuk.

## Peta lantai

Koordinat a0..a1 dan b0..b1 dalam meter. Lorong tengah 1,5 m di a 5..6,5 (untuk lantai 1 membentang b 0..19, untuk lantai 2 sampai 4 membentang b 0..23).

### Lantai 1: Main Library & Public Services

| Ruang | a | b | Catatan |
|---|---|---|---|
| General Collection | 0..5 | 0..12 | Rak buku umum |
| Layanan Peminjaman | 0..5 | 12..19 | Counter peminjaman dan pengembalian |
| Ruang Komputer | 6,5..11,5 | 2,5..8 | Komputer dan katalog digital |
| Ruang Serbaguna | 6,5..11,5 | 8..14 | Seminar literasi |
| Area Baca Umum | 6,5..11,5 | 14..19 | Area baca |
| Hall lift | 6,5..9 | 0..2,5 | Ruang depan lift |
| Lift | 9..11,5 | 0..2,5 | Shaft menempel dinding timur dan utara |
| Main Lobby | 0..11,5 | 19..23 | Lobi, resepsionis di a 1..4, b 19,5..21 |

### Lantai 2: Faculty Reading Rooms A

| Ruang | a | b | Catatan |
|---|---|---|---|
| Communication Reading Room | 0..5 | 0..7,5 | Ruang baca jurusan |
| Psychology Reading Room | 0..5 | 7,5..15 | Ruang baca jurusan |
| Anthropology Reading Room | 0..5 | 15..23 | Ruang baca jurusan |
| Hall lift | 6,5..9 | 0..2,5 | Ruang depan lift |
| Lift | 9..11,5 | 0..2,5 | Sama dengan lantai 1 |
| Shared Seating | 6,5..11,5 | 2,5..23 | Area terbuka tanpa pintu |

### Lantai 3: Faculty Reading Rooms B

| Ruang | a | b | Catatan |
|---|---|---|---|
| Economics Reading Room | 0..5 | 0..7,5 | Ruang baca jurusan |
| Cultural Studies Reading Room | 0..5 | 7,5..15 | Ruang baca jurusan |
| Philosophy Reading Room | 0..5 | 15..23 | Ruang baca jurusan |
| Hall lift | 6,5..9 | 0..2,5 | Ruang depan lift |
| Lift | 9..11,5 | 0..2,5 | Sama dengan lantai 1 |
| Shared Seating | 6,5..11,5 | 2,5..23 | Area terbuka tanpa pintu |

### Lantai 4: Research & Creative Hub

| Ruang | a | b | Catatan |
|---|---|---|---|
| Podcast Studio | 0..5 | 0..5,75 | Ruang rekam speaking dan wawancara |
| Research Room | 0..5 | 5,75..11,5 | Penelitian dan diskusi akademik |
| Silent Reading Room | 0..5 | 11,5..17 | Membaca dalam suasana tenang |
| Thesis Room | 0..5 | 17..23 | Pengerjaan skripsi |
| Study Lounge | 6,5..11,5 | 2,5..12 | Belajar santai |
| Discussion Room | 6,5..11,5 | 12..23 | Diskusi kelompok |
| Hall lift | 6,5..9 | 0..2,5 | Ruang depan lift |
| Lift | 9..11,5 | 0..2,5 | Sama dengan lantai 1 |

## Pintu

| Lokasi | Lantai | Posisi (a, b) | Lebar | Tipe | Arah buka |
|---|---|---|---|---|---|
| Pintu masuk utama | 1 | a 3,7..7,7, b 23 | 4 m | Kaca ganda, dua daun | Dua arah |
| General Collection | 1 | a 5, b 6 | 1,2 m | Ayun tunggal | Ke dalam ruang |
| Layanan Peminjaman | 1 | a 5, b 15,5 | 1,2 m | Ayun tunggal | Ke dalam ruang |
| Ruang Komputer | 1 | a 6,5, b 5,25 | 1,2 m | Ayun tunggal | Ke dalam ruang |
| Ruang Serbaguna | 1 | a 6,5, b 11 | 1,2 m | Ayun tunggal | Ke dalam ruang |
| Area Baca Umum | 1 | a 6,5, b 16,5 | 1,2 m | Ayun tunggal | Ke dalam ruang |
| Lift lantai 1 | 1 | a 9, b 1,25 | 1,2 m | Geser | Ke hall |
| Communication Reading Room | 2 | a 5, b 3,75 | 1,2 m | Ayun tunggal | Ke dalam ruang |
| Psychology Reading Room | 2 | a 5, b 11,25 | 1,2 m | Ayun tunggal | Ke dalam ruang |
| Anthropology Reading Room | 2 | a 5, b 19 | 1,2 m | Ayun tunggal | Ke dalam ruang |
| Lift lantai 2 | 2 | a 9, b 1,25 | 1,2 m | Geser | Ke hall |
| Economics Reading Room | 3 | a 5, b 3,75 | 1,2 m | Ayun tunggal | Ke dalam ruang |
| Cultural Studies Reading Room | 3 | a 5, b 11,25 | 1,2 m | Ayun tunggal | Ke dalam ruang |
| Philosophy Reading Room | 3 | a 5, b 19 | 1,2 m | Ayun tunggal | Ke dalam ruang |
| Lift lantai 3 | 3 | a 9, b 1,25 | 1,2 m | Geser | Ke hall |
| Podcast Studio | 4 | a 5, b 2,9 | 1,2 m | Ayun tunggal | Ke dalam ruang |
| Research Room | 4 | a 5, b 8,6 | 1,2 m | Ayun tunggal | Ke dalam ruang |
| Silent Reading Room | 4 | a 5, b 14,25 | 1,2 m | Ayun tunggal | Ke dalam ruang |
| Thesis Room | 4 | a 5, b 20 | 1,2 m | Ayun tunggal | Ke dalam ruang |
| Study Lounge | 4 | a 6,5, b 7,25 | 1,2 m | Ayun tunggal | Ke dalam ruang |
| Discussion Room | 4 | a 6,5, b 17,5 | 1,2 m | Ayun tunggal | Ke dalam ruang |
| Lift lantai 4 | 4 | a 9, b 1,25 | 1,2 m | Geser | Ke hall |

Pintu ruang di sisi barat menghadap lorong dari a 5. Pintu ruang di sisi timur menghadap lorong dari a 6,5.

## Warna dan gaya

- Fasad: biru tua #2F5FA8, trim putih. Berbeda dengan asrama yang krem atau cokelat.
- Jendela kaca gelap-biru, lebar 2 m dan tinggi 2,2 m, jarak 1,5 m. Lantai 1 di sisi selatan memakai kaca penuh.
- Interior: kayu terang, dinding putih, aksen biru dan kuning.
- Lantai lobi dan lorong: ubin terang.
- Teks game dalam bahasa Inggris.

## Nama papan (English)

Main Lobby, Reception, Loan & Return Desk, General Collection, Computer & Digital Catalog, Multipurpose Hall, Reading Area, Communication Reading Room, Psychology Reading Room, Anthropology Reading Room, Economics Reading Room, Cultural Studies Reading Room, Philosophy Reading Room, Shared Seating, Podcast Studio, Research Room, Silent Reading Room, Thesis Room, Study Lounge, Discussion Room, Lift, Fluent University Library.

## Aturan umum

- Backup index.html dan campus_layout.json ke backups/ sebelum setiap tahap.
- Jangan jalankan tes game. Cek dengan node tools/check-city.js dan node tools/sync-dialog.js.
- Setiap tahap berhenti setelah cek dan laporan. Saya cek di game dulu sebelum tahap berikutnya.
- Status bangunan tetap locked (segera dibuka) sampai pengguna minta dibuka.
- Jangan ubah bangunan lain.

## Tahap 1: Kulit bangunan dari luar

Tujuan: bangunan berdiri utuh dari luar, tanpa interior.

Kerjakan:
1. Dinding luar di keempat sisi footprint, tinggi 16 m, tebal 0,3 m.
2. Pelat atap di y 16, tebal 0,5 m, menutup seluruh footprint.
3. Ground slab di footprint dan 2 m sekitarnya, sama dengan tanah blok campus.
4. Fasad sesuai bagian "Warna dan gaya".
5. Shaft lift a 9..11,5 b 0..2,5 menempel ke fasad timur dan utara. Tidak menambah footprint.
6. Papan "Fluent University Library" di fasad selatan, di atas pintu utama, y 5.
7. Collider untuk dinding luar. Kaca juga diberi collider.

Cek:
- Keempat sisi utuh dan tinggi 16 m.
- Tidak ada area biru di bawah bangunan.
- Footprint tidak menabrak Asrama A dan Rektorat.

## Tahap 2: Struktur dan pintu

Tujuan: layout ruang dan lorong terbentuk, pintu sudah terpasang, belum ada isi ruang.

Kerjakan:
1. Plat lantai setebal 0,2 m di y 0 (lantai 1), y 4 (lantai 2), y 8 (lantai 3), dan y 12 (lantai 4).
2. Dinding pembatas sesuai peta lantai di bagian sebelumnya. Tebal 0,15 m, tinggi 4 m per lantai.
3. Lorong 1,5 m di a 5..6,5. Lantai 1 membentang b 0..19. Lantai 2 sampai 4 membentang b 0..23.
4. Dinding hall dan shaft lift. Hall a 6,5..9 b 0..2,5 terbuka ke lorong. Shaft lift tertutup.
5. Shared Seating di lantai 2 dan 3 adalah area terbuka tanpa dinding ke lorong.
6. Pintu sesuai tabel "Pintu". Pintu masuk utama kaca ganda dengan dua daun. Pintu ruang ayun tunggal 1,2 m. Pintu lift geser 1,2 m.
7. Collider untuk dinding dan pintu tertutup.

Cek:
- Setiap ruang punya pintu yang menghadap lorong.
- Lobi bisa dimasuki dari pintu utama dan terhubung ke lorong.
- Lift terlihat di keempat lantai.
- Tidak ada dinding yang tumpang tindih.

## Tahap 3: Lantai 1 (Main Library & Public Services)

Tujuan: lantai 1 selesai dan bisa dipakai sebagai pintu masuk utama library.

Kerjakan:
1. Main Lobby: resepsionis (meja 3 x 0,9 m, a 1..4, b 19,5..21), dua kursi tunggu, dua pot tanaman besar. Papan "Main Lobby" dan "Reception".
2. Loan & Return Desk (a 0..5, b 12..19): counter 4 x 0,9 m, dua komputer, rak pengembalian. Papan.
3. General Collection (a 0..5, b 0..12): enam rak buku tinggi 2,2 m, tiga lorong antar rak lebar 1,2 m, dua meja baca kecil. Papan.
4. Computer & Digital Catalog (a 6,5..11,5, b 2,5..8): delapan meja komputer dan delapan kursi, satu kiosk katalog di dinding. Papan.
5. Multipurpose Hall (a 6,5..11,5, b 8..14): podium 2 x 1 m, 20 kursi lipat tanpa collider, layar putih di dinding. Papan.
6. Reading Area (a 6,5..11,5, b 14..19): enam meja baca, dua belas kursi, dua rak. Papan.
7. Lift di hall lantai 1: tombol panggil di sisi hall dan papan "Lift".
8. Papan petunjuk di hall lift: "Level 2: Faculty Reading Rooms A", "Level 3: Faculty Reading Rooms B", "Level 4: Research & Creative Hub".
9. Collider untuk meja, rak, counter, dan kiosk.

Cek:
- Semua papan terbaca.
- Pemain tidak tersangkut di antara rak dan meja.
- Jalur dari pintu utama ke setiap ruang bebas minimal 1,2 m.

## Tahap 4: Lantai 2 dan 3 (Faculty Reading Rooms A dan B)

Tujuan: enam ruang baca jurusan selesai, masing-masing punya koleksi dan perabot sesuai bidang.

Kerjakan untuk setiap ruang baca jurusan (ukuran sekitar 5 x 7,5 m):
1. Empat rak buku tinggi 2,2 m. Setiap rak diberi label kategori bidang (misalnya "Communication", "Psychology").
2. Tiga meja belajar 1,2 x 0,6 m dengan enam kursi.
3. Dua komputer katalog.
4. Satu sofa baca dua dudukan dengan meja kopi kecil.
5. Papan nama ruang di dekat pintu.
6. Jarak 1,2 m di depan pintu harus bebas.

Shared Seating (lantai 2 dan 3):
1. Dua sofa, empat meja kecil, dua rak, satu tanaman besar.
2. Tidak boleh menghalangi lift atau lorong.

Lift di lantai 2 dan 3: tombol panggil dan papan "Lift" di hall, sama seperti lantai 1.

Cek:
- Setiap ruang baca bisa dimasuki dan koleksinya terlihat.
- Shared Seating tidak menghalangi lift.
- Tiga ruang per lantai punya perabot yang berbeda dan tidak identik.

## Tahap 5: Lantai 4, lift, dan penyelesaian

Tujuan: lantai 4 selesai, lift berjalan di keempat lantai, dan library masuk ke peta.

Kerjakan:
1. Podcast Studio (a 0..5, b 0..5,75): dua mic stand, meja rekam, dua kursi, satu layar kecil. Papan.
2. Research Room (a 0..5, b 5,75..11,5): meja panjang 2,4 x 1 m, delapan kursi, papan tulis, dua rak. Papan.
3. Silent Reading Room (a 0..5, b 11,5..17): delapan meja single dengan kursi. Papan.
4. Thesis Room (a 0..5, b 17..23): enam meja, enam kursi, empat loker kecil dengan collider. Papan.
5. Study Lounge (a 6,5..11,5, b 2,5..12): dua sofa, dua meja kopi, satu rak buku, satu tanaman. Papan.
6. Discussion Room (a 6,5..11,5, b 12..23): meja bundar diameter 1,6 m, enam kursi, layar 1,6 m di dinding. Papan.
7. Lift berfungsi di empat lantai: tombol panggil di setiap lantai, pilihan lantai 1 sampai 4, dan titik berhenti di depan pintu lift (a 8, b 1,25).
8. Semua pintu ruang bisa dibuka dengan tombol E, sama seperti pintu di game lainnya.
9. Peta mini dan peta penuh: tambahkan footprint library (CAMPUS_BLD). Hapus Perpustakaan lama jika masih tampil.
10. Perbarui campus_layout.json dan masterplan (tinggi 16 m, footprint v 32..55).
11. Status tetap locked sampai pengguna minta dibuka.

Cek:
- Lift berhenti di keempat lantai.
- Semua pintu bisa dibuka.
- check-city.js dan sync-dialog.js lolos.
- Library tampil di peta.

## Setelah 5 tahap selesai

Tahap berikutnya adalah NPC, dialog, dan kosakata. Usulan awal: pustakawan di Layanan Peminjaman dan Main Lobby, penjaga Computer & Digital Catalog, dan satu NPC mahasiswa di setiap ruang baca jurusan. Ini belum dibahas.
