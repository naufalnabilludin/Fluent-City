# Rencana Perubahan Gedung Library Kampus (Fluent University Library)

Diperbarui: 29 Nov 2026. Denah acuan: denah final empat lantai hasil koreksi (lantai 1 Public Services, lantai 2 General Collection, lantai 3 Open Study Floor, lantai 4 Research and Creative Hub). Denah ini sudah disetujui pengguna.

Lingkup: bangunan, interior, pintu, dan lift. NPC, dialog, dan kosakata dibahas setelah 5 tahap ini selesai.

## Prinsip desain

- Satu pola di semua lantai: satu ruang tertutup di kiri atas (atau di kiri, sesuai denah), sisanya area terbuka besar.
- Tidak ada lorong atau dinding pemisah di area terbuka. Jalur utama dari pintu masuk ke lift lebarnya minimal 2,7 m.
- Ruang baca jurusan, Computer Catalog, Open Seating, Study Lounge, Discussion Room, dan lorong tengah dihapus dari rancangan.
- Lift tetap di pojok timur laut setiap lantai, menempel ke dinding luar.

## Prasyarat

- Tahap 0 pemindahan kampus selesai: Asrama Mahasiswa B diganti menjadi library, Perpustakaan Kampus lama dihapus, dan Student Center tersisa sebagai kotak kosong di u 76..104, v 33..49.
- Asrama Mahasiswa A tidak diubah.
- Rektorat, gedung jurusan, Language Academy, dan Gedung Olahraga tidak diubah.
- Sisa interior dan dinding dari versi sebelumnya di footprint library dianggap tidak berlaku dan harus dihapus (lihat tahap 1).

## Perubahan dari masterplan v3

| Item | v3 | Sekarang |
|---|---|---|
| Nama | Perpustakaan Kampus | Fluent University Library |
| Footprint | u 23,5..35, v 32..52 (11,5 x 20 m) | u 23,5..35, v 32..55 (11,5 x 23 m) |
| Tinggi | 11 m | 16 m (4 lantai x 4 m) |
| Akses vertikal | Tidak ditentukan | Lift saja, tanpa tangga |
| Fasad | Tidak ditentukan | Biru tua #2F5FA8, trim putih |

Jarak ke Asrama A (2 m) dan ke Komunikasi (5 m) dibiarkan dulu sesuai keputusan pengguna.

## Data posisi

- Footprint world: x -172,11 s.d. -160,61 dan z -163,61 s.d. -140,61.
- Konversi lokal: x = -172,11 + a, z = -163,61 + b.
- a = 0..11,5 dari barat ke timur. b = 0..23 dari utara ke selatan. Fasad selatan (b = 23) adalah sisi pintu masuk.
- Ketinggian: lantai 1 = y 0, lantai 2 = y 4, lantai 3 = y 8, lantai 4 = y 12, atap = y 16.

## Zona per lantai

Satuan meter. Ukuran lantai 11,5 x 23 m. Ruang tertutup 5 x 9 m selalu di sudut barat laut (a 0..5, b 0..9), kecuali lantai 1 yang juga di sudut itu.

### Lantai 1: Public Services

| Zona | a | b | Jenis | Isi |
|---|---|---|---|---|
| Seminar Room | 0..5 | 0..9 | Tertutup, pintu di b 9 | Seminar literasi |
| Lounge Seating | 5..11,5 | 0..9 | Terbuka | Sofa, meja kopi, area santai |
| Reading Area | 0..11,5 | 9..15 | Terbuka | Meja baca, kursi, rak pendek |
| Loan & Return | 0..5 | 15..19 | Terbuka | Counter peminjaman dan pengembalian |
| Reception | 5,8..10 | 15..18 | Terbuka | Meja resepsionis |
| Main Lobby | 0..11,5 | 19..23 | Terbuka | Pintu masuk utama di b 23, a 3,7..7,7 |
| Hall lift | 7,2..9 | 0..2,5 | Terbuka | Ruang depan lift |
| Lift | 9..11,5 | 0..2,5 | Shaft tertutup | Pintu geser menghadap hall |

### Lantai 2: General Collection

| Zona | a | b | Jenis | Isi |
|---|---|---|---|---|
| Silent Reading Room | 0..5 | 0..9 | Tertutup, pintu di b 9 | Meja single, kursi, lampu redup |
| General Collection | 0..11,5 | 9..23 dan 5..11,5 untuk b 0..9 | Terbuka | Rak buku berderet, meja baca |
| Hall lift | 7,2..9 | 0..2,5 | Terbuka | Ruang depan lift |
| Lift | 9..11,5 | 0..2,5 | Shaft tertutup | Sama dengan lantai 1 |

### Lantai 3: Open Study Floor

| Zona | a | b | Jenis | Isi |
|---|---|---|---|---|
| Thesis Room | 0..5 | 0..9 | Tertutup, pintu di b 9 | Meja pengerjaan skripsi, loker kecil |
| Open Study Floor | 0..11,5 dan 5..11,5 untuk b 0..9 | Terbuka | Meja kelompok, sofa, tanaman | |
| Hall lift | 7,2..9 | 0..2,5 | Terbuka | Ruang depan lift |
| Lift | 9..11,5 | 0..2,5 | Shaft tertutup | Sama dengan lantai 1 |

### Lantai 4: Research and Creative Hub

| Zona | a | b | Jenis | Isi |
|---|---|---|---|---|
| Podcast Studio | 0..5 | 0..9 | Tertutup, pintu di b 9 | Studio rekam speaking dan wawancara |
| Research Room | 0..11,5 dan 5..11,5 untuk b 0..9 | Terbuka | Meja panjang, kursi, papan tulis | Mengisi bekas Discussion Room |
| Hall lift | 7,2..9 | 0..2,5 | Terbuka | Ruang depan lift |
| Lift | 9..11,5 | 0..2,5 | Shaft tertutup | Sama dengan lantai 1 |

## Dinding

- Dinding luar di keempat sisi, tinggi 16 m, tebal 0,3 m.
- Dinding ruang tertutup (empat ruang, masing-masing 5 x 9 m): sisi timur di a = 5 (b 0..9) dan sisi selatan di b = 9 (a 0..5), dengan bukaan pintu di a 2..3,5. Sisi barat dan utara adalah dinding luar.
- Dinding shaft lift: sisi barat di a = 9 (b 0..2,5) dan sisi selatan di b = 2,5 (a 9..11,5). Pintu lift menghadap hall di sisi barat.
- Tidak ada dinding lain di dalam bangunan. Area terbuka tidak punya sekat.
- Tinggi dinding ruang tertutup dan shaft: 4 m per lantai.

## Pintu

| Lokasi | Lantai | Posisi (a, b) | Lebar | Tipe |
|---|---|---|---|---|
| Pintu masuk utama | 1 | a 3,7..7,7, b 23 | 4 m | Kaca ganda, dua daun, dua arah |
| Seminar Room | 1 | a 2..3,5, b 9 | 1,2 m | Ayun tunggal, buka ke dalam ruang |
| Silent Reading Room | 2 | a 2..3,5, b 9 | 1,2 m | Ayun tunggal, buka ke dalam ruang |
| Thesis Room | 3 | a 2..3,5, b 9 | 1,2 m | Ayun tunggal, buka ke dalam ruang |
| Podcast Studio | 4 | a 2..3,5, b 9 | 1,2 m | Ayun tunggal, buka ke dalam ruang |
| Lift (setiap lantai) | 1, 2, 3, 4 | a 9, b 1,25 | 1,2 m | Geser, menghadap hall |

Pintu ruang tertutup hanya satu per ruang. Pintu lain tidak ada.

## Warna dan gaya

- Fasad: biru tua #2F5FA8, trim putih. Berbeda dengan asrama yang krem atau cokelat.
- Jendela kaca gelap-biru, lebar 2 m, tinggi 2,2 m, jarak 1,5 m. Lantai 1 di sisi selatan memakai kaca penuh.
- Interior: kayu terang, dinding putih, aksen biru dan kuning.
- Lantai lobi: ubin terang. Lantai lain: karpet abu atau kayu.
- Teks game dalam bahasa Inggris.
- Tinggi rak buku maksimal 1,8 m, supaya pandangan di lantai 2 dan 3 tetap terbuka. (Usulan, bisa diubah.)

## Nama papan (English)

Fluent University Library, Main Lobby, Reception, Loan & Return, Lounge Seating, Reading Area, Seminar Room, General Collection, Silent Reading Room, Open Study Floor, Thesis Room, Research Room, Podcast Studio, Lift, Level 2: General Collection, Level 3: Open Study Floor, Level 4: Research and Creative Hub.

## Aturan umum

- Backup index.html dan campus_layout.json ke backups/ sebelum setiap tahap.
- Jangan jalankan tes game. Cek dengan node tools/check-city.js dan node tools/sync-dialog.js.
- Setiap tahap berhenti setelah cek dan laporan. Pengguna cek di game dulu sebelum tahap berikutnya.
- Status bangunan tetap locked (segera dibuka) sampai pengguna minta dibuka.
- Jangan ubah bangunan lain.

## Tahap 1: Bersihkan dan kulit luar

Tujuan: footprint kosong dari sisa versi lama, lalu bangunan berdiri utuh dari luar.

Kerjakan:
1. Hapus semua objek di footprint a 0..11,5, b 0..23 kecuali Asrama A dan Rektorat: sekat, lorong, interior lama, NPC, papan lama, lift lama, dan collider lama.
2. Dinding luar di keempat sisi, tinggi 16 m, tebal 0,3 m.
3. Pelat atap di y 16, tebal 0,5 m, menutup seluruh footprint.
4. Ground slab di footprint dan 2 m di sekitarnya, sama dengan tanah blok campus.
5. Fasad sesuai bagian "Warna dan gaya". Jendela sesuai aturan.
6. Shaft lift di a 9..11,5, b 0..2,5, menempel ke fasad timur dan utara. Tidak menambah footprint.
7. Papan "Fluent University Library" di fasad selatan, di atas pintu utama, y 5.
8. Collider untuk dinding luar dan kaca.

Cek:
- Footprint kosong dari sisa lama, kecuali kulit luar.
- Keempat sisi utuh dan tinggi 16 m.
- Tidak ada area biru atau kosong di bawah bangunan.
- Tidak menabrak Asrama A dan Rektorat.

## Tahap 2: Struktur dan pintu

Tujuan: ruang tertutup, shaft lift, dan pintu sudah berdiri. Area terbuka tetap kosong.

Kerjakan:
1. Pelat lantai setebal 0,2 m di y 0, 4, 8, dan 12.
2. Dinding ruang tertutup sesuai bagian "Dinding" untuk empat ruang: Seminar Room (lantai 1), Silent Reading Room (lantai 2), Thesis Room (lantai 3), Podcast Studio (lantai 4).
3. Dinding shaft lift sesuai bagian "Dinding" di setiap lantai.
4. Pintu sesuai tabel "Pintu": empat pintu ruang tertutup, empat pintu lift geser, dan pintu masuk utama kaca ganda.
5. Collider untuk dinding, shaft, dan pintu tertutup.
6. Tidak ada dinding lain.

Cek:
- Setiap ruang tertutup punya satu pintu yang menghadap area terbuka.
- Pintu masuk utama bisa dimasuki dari selatan ke Main Lobby.
- Jalur dari pintu utama ke lift lebarnya minimal 2,7 m.
- Lift terlihat di keempat lantai.
- Tidak ada dinding yang tumpang tindih.

## Tahap 3: Lantai 1 (Public Services)

Tujuan: lantai 1 selesai dan bisa dipakai sebagai pintu masuk utama library.

Kerjakan:
1. Main Lobby (b 19..23): dua kursi tunggu, dua pot tanaman besar, papan "Main Lobby".
2. Reception (a 5,8..10, b 15..18): meja 3 x 0,9 m, papan "Reception".
3. Loan & Return (a 0..5, b 15..19): counter 4 x 0,9 m, dua komputer, rak pengembalian, papan.
4. Reading Area (a 0..11,5, b 9..15): meja baca 4 sampai 6, kursi, rak pendek setinggi 1 m di tepi, papan "Reading Area".
5. Lounge Seating (a 5..11,5, b 0..9): dua sampai tiga sofa berkelompok, meja kopi, satu tanaman besar. Tanpa rak tinggi. Papan "Lounge Seating".
6. Seminar Room (a 0..5, b 0..9): meja panjang, 12 kursi, layar di dinding barat, papan.
7. Papan petunjuk di hall lift: "Level 2: General Collection", "Level 3: Open Study Floor", "Level 4: Research and Creative Hub".
8. Tombol lift di hall lantai 1, papan "Lift".
9. Collider untuk meja, counter, rak, dan sofa. Kursi tanpa collider.

Cek:
- Semua papan terbaca.
- Jalur dari pintu utama ke lift dan ke Seminar Room bebas minimal 1,2 m.
- Pemain tidak tersangkut di antara furnitur.

## Tahap 4: Lantai 2 dan 3 (General Collection dan Open Study Floor)

Tujuan: lantai 2 dan 3 selesai dengan area terbuka yang lega.

Lantai 2:
1. Silent Reading Room (a 0..5, b 0..9): enam meja single dengan kursi, dua lampu meja, papan.
2. General Collection (area terbuka): rak buku tinggi maksimal 1,8 m, berderet dalam tiga baris memanjang barat-timur. Antar baris ada jalur minimal 2,7 m. Dua meja baca di tepi timur. Papan "General Collection".
3. Rak tidak boleh menutup hall lift atau jalur utama.

Lantai 3:
1. Thesis Room (a 0..5, b 0..9): empat meja, empat kursi, dua loker kecil dengan collider, papan.
2. Open Study Floor (area terbuka): enam sampai delapan meja kelompok, dua sofa, dua tanaman, satu rak pendek. Papan "Open Study Floor".
3. Jalur utama dari pintu tangga lift ke area terbuka minimal 2,7 m.

Cek:
- Silent Reading Room dan Thesis Room bisa dimasuki.
- Area terbuka tidak tertutup furnitur tinggi.
- Lift di hall tidak tertutup furnitur.

## Tahap 5: Lantai 4, lift, dan penyelesaian

Tujuan: lantai 4 selesai, lift berjalan di keempat lantai, dan library masuk ke peta.

Kerjakan:
1. Podcast Studio (a 0..5, b 0..9): dua mic stand, meja rekam, dua kursi, satu layar kecil, papan.
2. Research Room (area terbuka sisa lantai 4): dua sampai tiga meja panjang 2,4 x 1 m, delapan kursi, papan tulis, dua rak pendek, papan "Research Room".
3. Lift berfungsi di empat lantai: tombol panggil di setiap lantai, pilihan lantai 1 sampai 4, dan titik berhenti di depan pintu lift.
4. Semua pintu ruang tertutup bisa dibuka dengan tombol E.
5. Peta mini dan peta penuh: tambahkan footprint library (CAMPUS_BLD). Hapus Perpustakaan lama jika masih tampil.
6. Perbarui campus_layout.json dan masterplan (tinggi 16 m, footprint v 32..55).
7. Status tetap locked sampai pengguna minta dibuka.

Cek:
- Lift berhenti di keempat lantai.
- Semua pintu bisa dibuka.
- check-city.js dan sync-dialog.js lolos.
- Library tampil di peta.

## Setelah 5 tahap selesai

Tahap berikutnya adalah NPC, dialog, dan kosakata. Usulan awal: pustakawan di Loan & Return dan Reception, penjaga Reading Area, dan satu NPC mahasiswa di setiap lantai. Ini belum dibahas.
