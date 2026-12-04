# Rencana Pembangunan Kawasan Kesehatan (Blok Barat Daya)

Dibuat: 30 Nov 2026. Revisi 4: rencana tahapan final. Desain acuan: revisi 3 (lobi di selatan, parkir separuh, taman barat laut).

## 1. Ringkasan

Seluruh blok `blk_sw_reserved_s` (135,8 x 52,5 m) dijadikan kawasan kesehatan. Isinya: RS Fluent City (sudah ada), UGD terpadu yang menempel di barat RS, lobi utama di sisi selatan, gerbang barat, apotek terpisah, parkir mobil sekitar 16 slot, dua taman, dan jalur hijau di tepi rel. Klinik tidak dipindah.

Pembangunan dibagi dua fase:

- **Fase A: Lahan dan bangunan (eksterior).** Lahan dikosongkan, jalan dan akses dibuat, gedung dibangun dalam bentuk kulit luar dan kotak kosong. Interior belum diisi.
- **Fase B: Interior.** Dikerjakan setelah Fase A selesai dan disetujui. Lihat bagian 8.

Setiap tahap berhenti setelah laporan. Pengguna mengecek hasilnya di game sebelum tahap berikutnya dimulai.

## 2. Daftar tahap

| Tahap | Nama | Isi utama | Bangunan baru |
|---|---|---|---|
| 1 | Kosongkan lahan | Hapus semua objek di blok, kecuali RS, plaza RS timur, dan klinik | Tidak ada |
| 2 | Jalan dan akses | Jalan selatan, gerbang barat, lajur ambulans, apron, lajur masuk parkir | Tidak ada (area) |
| 3 | UGD terpadu | Gedung UGD menempel di barat RS, pintu penghubung, plaza UGD | UGD 17,6 x 20 m, 8 m |
| 4 | Lobi utama dan apotek | Bukaan lobi di dinding selatan RS, kanopi, plaza lobi, apotek | Apotek 11,6 x 9,5 m, 6 m |
| 5 | Parkir, taman, dan jalur | Parkir 16 slot, taman barat laut, taman utara, jalur pejalan kaki, jalur hijau rel | Tidak ada (area) |
| 6 | Penyelesaian eksterior | Papan nama, penanda, peta mini dan peta penuh, pengecekan akhir | Tidak ada |

## 3. Batas blok

- World: x -201,6..-65,81 dan z 147..199,5.
- Konversi lokal: x = -201,6 + u, z = 147 + v. u = 0..135,8 dari barat ke timur. v = 0..52,5 dari utara ke selatan.
- Sisi utara berbatasan rel kereta (di luar blok). Sisi ini jadi belakang kawasan.
- Sisi selatan berbatasan air. Sisi ini jadi depan kawasan. Jalan selatan memakai tepi ini (v 47,5..52,5). Margin 3 m di tepi selatan dilepas. Pagar pembatas air di z 199,5.
- Sisi timur berbatasan avenue (r_V). Sisi barat terbuka.
- Objek di luar blok (rel, air, jalan keliling) tidak disentuh.

## 4. Hubungan dengan apartemen

- Apartemen `blk_west_res_b` punya gerbang utama di selatan. Jalan selatan apartemen ada di z 85..89,6.
- Tepi utara kawasan kesehatan ada di z 147. Jarak antara kedua tepi sekitar 57 m, dengan rel di antaranya.
- Lobi di selatan menghadap air. Tidak ada pintu di sisi utara kawasan, jadi tidak ada bangunan yang berhadapan langsung dengan gerbang apartemen.

## 5. Rencana bangunan dan area

| Elemen | Jenis | u0..u1 | v0..v1 | Ukuran | Tinggi | Tahap |
|---|---|---|---|---|---|---|
| RS Fluent City | Existing | 69,6..123,6 | 5..37 | 54 x 32 m | 18 m | Tetap (1) |
| Plaza RS timur | Existing | 123,6..135,8 | 5..45 | 12 x 40 m | datar | Tetap (1) |
| Jalan Lobi Selatan | Jalan | 0..112 | 47,5..52,5 | 112 x 5 m | datar | 2 |
| Gerbang Barat | Pintu masuk dan keluar | 0 | 47,5..52,5 | 5 m | | 2 |
| Lajur ambulans | Jalan | 38..52 | 37..47,5 | 14 x 10,5 m | datar | 2 |
| Apron ambulans | Area | 38..52 | 17..37 | 14 x 20 m | datar | 2 |
| Lajur masuk parkir | Jalan | 6..30 | 44..47,5 | 24 x 3,5 m | datar | 2 |
| UGD terpadu | Bangunan | 52..69,6 | 17..37 | 17,6 x 20 m | 8 m (2 lantai) | 3 |
| Plaza UGD | Area | 52..69,6 | 37..47,5 | 17,6 x 10,5 m | datar | 3 |
| Lobi Utama | Bukaan di RS | 88..104 | 37 | pintu kaca 12 m | ikut RS | 4 |
| Plaza lobi | Area | 80..112 | 37..47,5 | 32 x 10,5 m | datar | 4 |
| Apotek | Bangunan | 112..123,6 | 37..46,5 | 11,6 x 9,5 m | 6 m | 4 |
| Parkir mobil | Area | 6..30 | 24..44 | 24 x 20 m | datar | 5 |
| Taman barat laut | Area hijau | 6..30 | 5..24 | 24 x 19 m | datar | 5 |
| Jalur pejalan kaki | Jalur | 30..38 | 5..47,5 | 8 x 42,5 m | datar | 5 |
| Taman utara | Area hijau | 38..69,6 | 5..15 | 31,6 x 10 m | datar | 5 |
| Jalur hijau rel | Area hijau | 0..135,8 | 0..5 | 135,8 x 5 m | datar | 5 |

Parkir motor dihapus. Jarak antar bangunan minimal 3 m, kecuali UGD yang menempel ke RS dan apron yang menempel ke UGD.

## 6. Koordinat world

| Elemen | x0..x1 | z0..z1 |
|---|---|---|
| Jalan Lobi Selatan | -201,6..-89,6 | 194,5..199,5 |
| Lajur masuk parkir | -195,6..-171,6 | 191..194,5 |
| Lajur ambulans | -163,6..-149,6 | 184..194,5 |
| Apron ambulans | -163,6..-149,6 | 164..184 |
| UGD | -149,6..-132 | 164..184 |
| Plaza UGD | -149,6..-132 | 184..194,5 |
| Lobi Utama (area pintu) | -113,6..-97,6 | 176..184 |
| Plaza lobi | -121,6..-89,6 | 184..194,5 |
| Apotek | -89,6..-78 | 184..193,5 |
| Parkir mobil | -195,6..-171,6 | 171..191 |
| Taman barat laut | -195,6..-171,6 | 152..171 |
| Jalur pejalan kaki | -171,6..-163,6 | 152..194,5 |
| Taman utara | -163,6..-132 | 152..162 |
| Jalur hijau rel | -201,6..-65,81 | 147..152 |
| RS Fluent City | -132..-78 | 152..184 |
| Plaza RS timur | -78..-65,81 | 152..192 |

## 7. Pintu dan bukaan

| Pintu | Lokasi (world) | Lebar | Tahap |
|---|---|---|---|
| Gerbang Barat | x -201,6, z 194,5..199,5 | 5 m | 2 |
| Masuk parkir | z 191..194,5, x -195,6..-171,6 | 3,5 m | 2 |
| UGD, pejalan kaki | z 184, x -145,6..-137,6 | 8 m | 3 |
| UGD, ambulans | x -149,6, z 169..179 | 6 m | 3 |
| UGD ke RS (penghubung) | x -132, z 170..174 | 4 m | 3 |
| Lobi Utama (kaca) | z 184, x -111,6..-99,6 | 12 m | 4 |
| Apotek | x -89,6, z 186..190 | 3 m | 4 |
| RS, pintu samping timur | x -78, z 168 (sudah ada) | 4 m | 1 (tetap) |

## 8. Tahapan detail

Setiap tahap mengikuti pola yang sama: backup, kerjakan, cek dengan `node tools/check-city.js`, lalu laporkan. Tidak ada tes game.

### Tahap 1: Kosongkan lahan

**Tujuan:** blok bersih, hanya RS, plaza RS timur, dan klinik (jika ada) yang tersisa.

**Pekerjaan:**
1. Daftar semua objek di x -201,6..-65,81 dan z 147..199,5. Yang dicari: bangunan dari data `city_layout.json`, mesh, box, dan group yang dibuat di kode, label, pagar, dan collider.
2. Catat tiap objek: nama, sumber (data atau kode), posisi x dan z, ukuran, dan ada tidaknya fungsi.
3. Hapus objek yang tidak punya fungsi (kotak abu-abu kosong, dekorasi tanpa fungsi).
4. Jangan hapus: RS Fluent City, plaza RS timur, dan klinik.
5. Objek yang ragu (punya fungsi atau dipakai script lain) tidak dihapus. Tandai dan laporkan.

**Pengecekan:** `node tools/check-city.js`.

**Syarat selesai:** blok kosong kecuali bagian yang dikecualikan. `check-city.js` lolos.

**Laporan:**
- Daftar yang dihapus (nama, x, z).
- Daftar yang dibiarkan beserta alasannya.
- Hasil `check-city.js`.

**Yang dicek pengguna di game:** tidak ada kotak abu-abu tersisa, RS dan plaza RS masih ada.

### Tahap 2: Jalan dan akses

**Tujuan:** akses kendaraan dari gerbang barat ke plaza lobi. Lajur ambulans dan apron siap sebelum UGD dibangun.

**Pekerjaan:**
1. Jalan Lobi Selatan: x -201,6..-89,6, z 194,5..199,5. Trotoar 1,5 m di sisi utara jalan (z 194,5..196), lajur 3,5 m di sisi selatan (z 196..199,5).
2. Gerbang Barat: penanda di x -201,6, z 194,5..199,5, dengan papan "Hospital Entrance".
3. Lajur ambulans: x -163,6..-149,6, z 184..194,5. Menghubungkan jalan ke apron.
4. Apron ambulans: x -163,6..-149,6, z 164..184. Dua kotak parkir ambulans di dalam apron.
5. Lajur masuk parkir: x -195,6..-171,6, z 191..194,5. Menghubungkan jalan ke area parkir.

**Pengecekan:** `node tools/check-city.js`.

**Syarat selesai:** jalan tersambung dari gerbang sampai ujung timur, lajur dan apron tidak tumpang tindih dengan RS.

**Laporan:** hasil `check-city.js`, daftar koordinat yang dibuat.

**Yang dicek pengguna di game:** jalan bisa dilalui, gerbang terlihat, apron bisa dimasuki dari jalan.

**Catatan:** lebar jalan 5 m hanya cukup untuk satu lajur 3,5 m. Lihat bagian 10.

### Tahap 3: UGD terpadu

**Tujuan:** gedung UGD berdiri, terhubung ke RS, dengan dua pintu.

**Pekerjaan:**
1. Gedung UGD: x -149,6..-132, z 164..184, tinggi 8 m (dua lantai). Collider penuh.
2. Pintu pejalan kaki di sisi selatan: z 184, x -145,6..-137,6, lebar 8 m. Menghadap plaza UGD.
3. Pintu ambulans di sisi barat: x -149,6, z 169..179, lebar 6 m. Menghadap apron.
4. Pintu penghubung ke RS: x -132, z 170..174, lebar 4 m. Lihat catatan teknis di bagian 10.
5. Plaza UGD: x -149,6..-132, z 184..194,5. Paving, tanpa pohon.
6. Papan "Emergency" di atas pintu pejalan kaki, dan papan "UGD 24 jam" (bahasa Inggris).
7. Interior UGD belum dibuat. Ruang di dalam boleh kosong dulu.

**Pengecekan:** `node tools/check-city.js`.

**Syarat selesai:** pintu pejalan kaki dan pintu ambulans bisa dimasuki. Pintu penghubung bisa dilewati ke RS. Collider tidak menghalangi jalan.

**Laporan:** hasil `check-city.js`, catatan tentang pintu penghubung (dibangun dengan cara apa).

**Yang dicek pengguna di game:** UGD terlihat dari jalan, dua pintu bisa dibuka, pintu penghubung membawa ke RS.

### Tahap 4: Lobi utama dan apotek

**Tujuan:** lobi utama menghadap selatan dengan kanopi dan plaza. Apotek berdiri terpisah di tenggara.

**Pekerjaan:**
1. Bukaan lobi: pintu kaca 12 m di dinding selatan RS, z 184, x -111,6..-99,6. Lobi berada di dalam footprint RS, jadi massa RS tidak berubah.
2. Kanopi: x -113,6..-97,6, z 184..185,5 (1,5 m), tinggi bawah 4 m. Kanopi tidak menjadi collider.
3. Plaza lobi: x -121,6..-89,6, z 184..194,5. Paving dengan bangku dan jalur drop-off.
4. Papan "Main Lobby" di atas pintu lobi.
5. Apotek: x -89,6..-78, z 184..193,5, tinggi 6 m. Terpisah dari RS dan plaza RS.
6. Pintu apotek di sisi barat: x -89,6, z 186..190, lebar 3 m. Menghadap plaza lobi.
7. Papan "Pharmacy".
8. Interior lobi dan apotek belum dibuat.

**Pengecekan:** `node tools/check-city.js`.

**Syarat selesai:** pintu lobi dan pintu apotek bisa dimasuki. Plaza lobi tersambung ke jalan selatan dan ke pintu UGD lewat jalur di x -132..-121,6.

**Laporan:** hasil `check-city.js`, catatan tentang cara bukaan lobi dibuat (potong dinding RS atau tambah kotak).

**Yang dicek pengguna di game:** lobi terlihat dari plaza, apotek terpisah dari RS, kanopi tidak menutupi jalan.

### Tahap 5: Parkir, taman, dan jalur

**Tujuan:** parkir separuh, dua taman, jalur pejalan kaki, dan jalur hijau di tepi rel.

**Pekerjaan:**
1. Parkir mobil: x -195,6..-171,6, z 171..191. Dua baris berhadapan, stall 2,5 x 5 m, gang 6 m. Sekitar 16 slot. Papan "Parking".
2. Taman barat laut: x -195,6..-171,6, z 152..171. Bangku dan pohon. Tersambung ke taman utara lewat jalur pejalan kaki.
3. Jalur pejalan kaki: x -171,6..-163,6, z 152..194,5. Lebar 8 m, menghubungkan taman barat laut, taman utara, parkir, dan jalan selatan.
4. Taman utara: x -163,6..-132, z 152..162. Bangku dan pohon. Buffer ke rel.
5. Jalur hijau rel: x -201,6..-65,81, z 147..152. Rumput dan pohon. Pagar rel setinggi 1 m di z 147.
6. Plaza RS timur: sudah ada. Tambahkan bangku dan pastikan pintu samping (x -78, z 168) bisa dilewati.
7. Aturan pohon: tidak ada pohon di jalur pejalan kaki, lajur, atau di depan pintu.

**Pengecekan:** `node tools/check-city.js`.

**Syarat selesai:** parkir bisa dimasuki dari lajur masuk dan bisa keluar lagi. Jalur pejalan kaki tersambung dari taman sampai jalan selatan. Tidak ada pohon di jalur atau di depan pintu.

**Laporan:** hasil `check-city.js`, jumlah slot yang terhitung, daftar pohon yang ditempatkan.

**Yang dicek pengguna di game:** jumlah slot parkir, jalur dari taman ke jalan, pagar rel terlihat.

### Tahap 6: Penyelesaian eksterior

**Tujuan:** kawasan siap dimainkan dari sisi luar. Peta dan papan sudah sesuai.

**Pekerjaan:**
1. Papan nama tiap gedung: RS Fluent City (sudah ada), UGD, Lobi Utama, Apotek, Parkir.
2. Penanda E dan pintu untuk tiap gedung, sesuai aturan masterplan (collider, pintu, papan nama, penanda E).
3. Peta mini dan peta penuh diperbarui: UGD, lobi, apotek, parkir, dan taman.
4. Posisi NPC di luar gedung diperiksa. NPC tidak masuk ke jalan atau area parkir.
5. Jalankan `node tools/sync-dialog.js` hanya jika data dialog berubah.
6. Jalankan `node tools/check-city.js` sebagai pengecekan akhir.

**Syarat selesai:** semua gedung punya pintu, papan, dan penanda. Peta menunjukkan kawasan dengan benar. `check-city.js` lolos.

**Laporan:**
- Ringkasan semua yang sudah dibangun.
- Daftar yang perlu dicek manual di browser.
- Hasil `check-city.js`.

## 9. Fase B: Interior (dikerjakan nanti)

Fase B baru dimulai setelah Fase A (tahap 1 sampai 6) selesai dan disetujui. Urutannya:

- **B1: Interior UGD.** Ruang tunggu, ruang triase, ruang periksa, dan ruang lantai 2.
- **B2: Interior lobi dan apotek.** Loket pendaftaran, ruang tunggu lobi, rak dan konter apotek.
- **B3: Interior RS.** Dibahas setelah B1 dan B2 jadi. Menyangkut lift, ruang rawat, dan koridor.
- **B4: NPC dan dialog kesehatan.** Dokter, perawat, dan apoteker. Dibuat setelah interior selesai.

Setiap tahap Fase B tetap berhenti setelah laporan dan dicek pengguna di game.

## 10. Keputusan terbuka dan catatan teknis

Ini harus dicek sebelum tahap yang disebutkan.

1. **Dinding selatan RS (sebelum tahap 4).** Belum diketahui apakah RS dibangun dari satu kotak utuh atau dari beberapa bagian. Jika utuh, bukaan lobi harus dibuat dengan memotong dinding atau menambah kotak kaca di muka RS.
2. **Pintu penghubung UGD ke RS (sebelum tahap 3).** Sama seperti poin 1, bagian dinding barat RS perlu dicek.
3. **Lebar jalan 5 m (tahap 2).** Hanya cukup satu lajur 3,5 m. Jika ingin dua arah nyata, lebar jalan harus 7 m. Keputusan ada di pengguna.
4. **Waterfront Promenade (sebelum tahap 2).** Rencana menyebut jalur rekreasi tepi air. Jika letaknya di tepi selatan blok ini, jalan lobi harus menyesuaikan.
5. **Posisi rel (sebelum tahap 5).** Posisi pasti rel tidak ada di catatan project. Jarak 57 m dihitung dari tepi blok. Pagar rel di z 147 perlu dicek setelah posisi rel diketahui.
6. **Klinik lain di blok (sebelum tahap 1).** Bay Clinic ada di `blk_pasar_sw`, bukan di blok ini. Jika ada klinik lain di blok ini, lokasinya dicek sebelum dihapus.
7. **Lebar apotek (tahap 4).** 11,6 m karena batas dengan plaza RS timur. Angka 12 m belum dipakai.

## 11. Aturan umum

- Backup `index.html` dan `city_layout.json` sebelum setiap tahap.
- Jangan jalankan tes game.
- Teks game bahasa Inggris.
- Pengecekan hanya lewat `node tools/check-city.js` dan `node tools/sync-dialog.js`.
- Setiap tahap berhenti setelah laporan. Pengguna cek di game sebelum tahap berikutnya.
- Prompt Claude Code untuk tiap tahap dibuat setelah tahap sebelumnya dilaporkan dan disetujui.
- Interior, NPC, dan dialog tidak dikerjakan di Fase A.
