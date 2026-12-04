# Rencana Pembangunan Kawasan Kesehatan (Revisi 6)

Dibuat: 30 Nov 2026. Revisi 6 disetujui pengguna pada 30 Nov 2026.
Menggantikan revisi 4 dan revisi 5. Revisi 4 (lobi di selatan, gerbang barat, lahan 52,5 m) sudah tidak berlaku.

Status saat ini: desain disetujui. Tahap 0 selesai. Belum ada perubahan di game. Tahap 1 belum dimulai.

---

## 0. Status dan konfirmasi wajib

| Tahap | Nama | Status |
|---|---|---|
| 0 | Desain | Selesai (revisi 6 disetujui) |
| 1 sampai 8 | Fase A | Belum dimulai |
| B | Interior | Belum dimulai |

### Konfirmasi wajib sebelum tahap 1: pemindahan RS

Data game saat ini (`data/config/city_layout.json`, `civic.hospital`):

- Body: x -132 s.d. -78, z 162,5 s.d. 194,5 (54 × 32 m), tinggi 18 m
- Menghadap utara, pintu di x -105, z 162,5
- Plaza: x -78 s.d. -66,5, z 156 s.d. 180

Desain revisi 6 menaruh RS di x -140 s.d. -88, z 122 s.d. 156 (52 × 34 m). Itu berarti RS pindah sekitar 40 m ke utara dan sedikit ke barat.

Revisi 4 menulis RS "tetap". Angka itu tidak sesuai data game, jadi tidak bisa dijadikan dasar. Pemindahan ini harus dikonfirmasi dulu.

- Jika RS memang dipindah: tahap 1 menghapus RS lama, tahap 3 membangun RS baru.
- Jika tidak: desain perlu direvisi lagi sebelum tahap 1.

---

## 1. Ringkasan

Lahan kawasan kesehatan memakai dua blok di barat daya kota, `blk_sw_reserved_n` dan `blk_sw_reserved_s`. Keduanya digabung menjadi satu lahan 135,8 × 95,9 m, dari Boulevard Utama di utara sampai tepi air di selatan.

Isi kawasan:

- RS Fluent City, menghadap utara ke gerbang
- UGD terpadu yang menempel di sisi timur RS
- Jalan memutar 2 lajur dari gerbang, melewati plaza lobi, lalu keluar ke Avenue Tengah di selatan UGD
- Parkir mobil separuh (22 × 20 m, ±16 slot)
- Apotek, poliklinik, laboratorium dan radiologi, asrama perawat, admin, kantin, instalasi gizi, musholla, utilitas
- Empat area taman: taman barat laut, taman barat, taman dalam, taman selatan

Pembangunan dibagi dua fase:

- **Fase A: Lahan dan eksterior.** Lahan dikosongkan, RS dan UGD dibangun sebagai kulit luar, jalan dan gedung pendukung dibuat. Interior belum diisi.
- **Fase B: Interior.** Dikerjakan setelah Fase A selesai dan disetujui (bagian 9).

Setiap tahap berhenti setelah laporan. Pengguna mengecek hasilnya di game sebelum tahap berikutnya.

---

## 2. Konvensi koordinat

- **x** = dari barat ke timur, dalam meter world.
- **z** = dari utara ke selatan, dalam meter world.
- Angka ditulis sampai 0,1 m.
- Denah desain memakai u (dari barat) dan v (dari utara). Konversinya: x = -201,6 + u, z = 103,6 + v. Dokumen ini hanya memakai koordinat world.

Lahan kawasan: x -201,6 s.d. -65,8 (135,8 m), z 103,6 s.d. 199,5 (95,9 m).

---

## 3. Batas lahan dan sekitarnya

| Sisi | Berbatasan dengan | Catatan |
|---|---|---|
| Utara | Boulevard Utama, z 89,6 s.d. 103,6 (14 m) | Gerbang RS ada di tepi ini |
| Timur | Avenue Tengah, x -65,8 s.d. -51,8 (14 m) | Jalur ambulans masuk dan pintu keluar mobil ada di sini |
| Selatan | Promenade publik z 199,5 s.d. 205,8, lalu rel layang di sisi selatan dekat sungai (z sekitar 202,65) | Taman selatan ada di tepi ini |
| Barat | Kolom rel layang di x sekitar -193,1 | Tidak ada bangunan dekat kolom ini |

Yang dihapus dari rencana lama dan tidak ada di desain:

- Rencana rel di z 142,8 (`rail_line`, status "planned"). Rel yang ada hanya rel layang di barat dan selatan.
- "Lahan kota utara" dengan gedung pemerintahan. Catatan "gedung pemerintahan" di kedua blok lama dihapus.

---

## 4. Hubungan dengan apartemen

- **Gerbang RS:** x -99,2 s.d. -88,2, z 103,6 (tepi utara lahan).
- **Gerbang apartemen:** x -99,2 s.d. -88,2, di tepi selatan blok apartemen, seberang Boulevard Utama.
- **Sumbu gerbang:** x -93,7. Kedua gerbang lurus satu sumbu.
- Jarak tepi ke tepi: 14 m (lebar Boulevard Utama).
- Posisi z gerbang apartemen di data perlu dicek (lihat bagian 10 poin 2).

---

## 5. Jalan memutar

Jalan 2 lajur, lebar 7 m (3,5 m per lajur, sumbu di tengah). Belokan memakai busur melengkung, seperti belokan rel kereta, bukan sudut tajam. Tidak ada trotoar karena ruang tidak cukup.

Rute mobil:

1. Masuk dari gerbang RS.
2. Melewati plaza lobi di sisi selatan jalan.
3. Belok ke barat. Parkir mobil ada di sisi selatan jalan.
4. Belok ke selatan. Poliklinik, lab, dan asrama ada di sisi timur jalan.
5. Belok ke timur. Musholla dan utilitas ada di sisi utara jalan.
6. Belok ke utara di sisi timur.
7. Keluar ke Avenue Tengah di selatan UGD.

Sumbu jalan (koordinat world):

| No | Segmen | Dari (x, z) | Ke (x, z) | Bentuk |
|---|---|---|---|---|
| 1 | Dari gerbang | (-93,7; 103,6) | (-99,7; 109,6) | Belokan R 6 m, pusat (-99,7; 103,6) |
| 2 | Jalan barat | (-99,7; 109,6) | (-163,6; 109,6) | Lurus, 63,9 m |
| 3 | Belokan barat laut | (-163,6; 109,6) | (-173,6; 119,6) | Belokan R 10 m, pusat (-163,6; 119,6) |
| 4 | Jalan tengah barat | (-173,6; 119,6) | (-173,6; 179,6) | Lurus, 60 m |
| 5 | Belokan barat daya | (-173,6; 179,6) | (-163,6; 189,6) | Belokan R 10 m, pusat (-163,6; 179,6) |
| 6 | Jalan selatan | (-163,6; 189,6) | (-80,6; 189,6) | Lurus, 83 m |
| 7 | Belokan tenggara | (-80,6; 189,6) | (-70,6; 179,6) | Belokan R 10 m, pusat (-80,6; 179,6) |
| 8 | Jalan timur | (-70,6; 179,6) | (-70,6; 169,6) | Lurus, 10 m |
| 9 | Belokan timur laut | (-70,6; 169,6) | (-66,6; 165,6) | Belokan R 4 m, pusat (-66,6; 169,6) |
| 10 | Pintu keluar | (-66,6; 165,6) | (-65,8; 165,6) | Lurus ke Avenue Tengah |

Batas tepi jalan (sumbu ±3,5 m):

- Jalan barat: z 106,1 s.d. 113,1
- Jalan selatan: z 186,1 s.d. 193,1
- Jalan tengah barat: x -177,1 s.d. -170,1
- Jalan timur: x -74,1 s.d. -67,1
- Pintu keluar: z 162,1 s.d. 169,1

---

## 6. Bangunan dan area

### 6A. Bangunan

| Elemen | x | z | Ukuran | Tinggi | Tahap |
|---|---|---|---|---|---|
| RS Fluent City (dipindah) | -140 s.d. -88 | 122 s.d. 156 | 52 × 34 m | 18 m | 3 |
| UGD terpadu | -88 s.d. -75,1 | 137,6 s.d. 157,6 | 13 × 20 m | 8 m (2 lantai) | 4 |
| Apotek | -190,4 s.d. -178,8 | 109,6 s.d. 119,1 | 11,6 × 9,5 m | 6 m | 5 |
| Poliklinik rawat jalan | -165,6 s.d. -143,6 | 139,6 s.d. 153,6 | 22 × 14 m | 12 m (3 lantai, usulan) | 5 |
| Laboratorium dan radiologi | -165,6 s.d. -149,6 | 155,6 s.d. 167,6 | 16 × 12 m | 8 m (2 lantai, usulan) | 5 |
| Asrama perawat | -165,6 s.d. -147,6 | 169,6 s.d. 181,6 | 18 × 12 m | 12 m (3 lantai, usulan) | 5 |
| Admin | -137,6 s.d. -121,6 | 159,6 s.d. 168,6 | 16 × 9 m | 8 m (2 lantai, usulan) | 6 |
| Kantin | -117,6 s.d. -105,6 | 159,6 s.d. 168,6 | 12 × 9 m | 4,5 m (1 lantai, usulan) | 6 |
| Instalasi gizi | -103,6 s.d. -89,6 | 159,6 s.d. 168,6 | 14 × 9 m | 4,5 m (1 lantai, usulan) | 6 |
| Musholla | -137,6 s.d. -125,6 | 171,6 s.d. 181,6 | 12 × 10 m | 6 m (1 lantai, usulan) | 6 |
| Utilitas (genset, IPAL, laundry) | -103,6 s.d. -89,6 | 171,6 s.d. 181,6 | 14 × 10 m | 4,5 m (1 lantai, usulan) | 6 |

Catatan: tinggi gedung pendukung adalah usulan. Angka tinggi untuk RS dan UGD sudah ada di desain sebelumnya.

### 6B. Jalan, area, dan taman

| Elemen | x | z | Ukuran | Tahap |
|---|---|---|---|---|
| Jalan memutar RS | Lihat bagian 5 | | Lebar 7 m, 2 lajur | 2 |
| Gerbang RS | -99,2 s.d. -88,2 | 103,6 | Lebar 11 m | 2 |
| Plaza lobi | -117,6 s.d. -76,6 | 113,1 s.d. 122,0 | 41 × 9 m | 2 |
| Apron ambulans | -88 s.d. -75,1 | 131,6 s.d. 137,6 | 13 × 6 m | 2 |
| Jalur ambulans | -88 s.d. -65,8 | 125,6 s.d. 131,6 | 22,2 × 6 m | 2 |
| Jalur pejalan kaki UGD | -74,6 s.d. -65,8 | 143,6 s.d. 149,6 | 8,8 × 6 m | 4 |
| Parkir mobil (±16 slot) | -165,6 s.d. -143,6 | 116,6 s.d. 136,6 | 22 × 20 m | 7 |
| Taman barat laut | -190,4 s.d. -178,8 | 103,6 s.d. 129,6 | 11,6 × 26 m | 7 |
| Taman barat | -201,6 s.d. -177,1 | 129,6 s.d. 199,5 | 24,5 × 69,9 m | 7 |
| Taman dalam | -88 s.d. -74,1 | 159,6 s.d. 185,6 | 13,9 × 26 m | 7 |
| Taman selatan | -177,1 s.d. -65,8 | 193,1 s.d. 199,5 | 111,3 × 6,4 m | 7 |

Apotek berdiri di atas bagian utara taman barat laut. Taman barat laut yang tersisa dipakai sebagai taman.

### 6C. Elemen yang tidak diubah

- Boulevard Utama, Avenue Tengah, Apartemen Blok B, Promenade publik, kampus
- Kolom rel layang di barat (x sekitar -193,1) dan rel layang di selatan dekat sungai

---

## 7. Pintu dan akses

| Pintu atau akses | Lokasi | Lebar | Tahap |
|---|---|---|---|
| Gerbang RS | z 103,6, x -99,2 s.d. -88,2 | 11 m | 2 |
| Masuk ambulans dari Avenue | x -65,8, z 125,6 s.d. 131,6 | 6 m | 2 |
| Keluar mobil ke Avenue | x -65,8, z 162,1 s.d. 169,1 | 7 m | 2 |
| Akses parkir dari jalan barat | Sisi utara parkir, z 113,1 s.d. 116,6 | 6 m | 7 |
| Pintu lobi utama (kaca) | Sisi utara RS, z 122, x -99,2 s.d. -88,2 | 11 m | 3 |
| Pintu penghubung RS ke UGD | x -88, z 139,6 s.d. 147,6 | 8 m | 4 |
| Pintu ambulans UGD | Sisi utara UGD, z 137,6, x sekitar -85 s.d. -79 | 6 m | 4 |
| Pintu pejalan UGD | Sisi timur UGD, x -75,1, z 143,6 s.d. 149,6 | 6 m | 4 |
| Pintu apotek | Sisi timur, x -178,8, z 112 s.d. 117 | 5 m | 5 |
| Pintu poliklinik | Sisi barat, x -165,6, z 144 s.d. 148 | 4 m | 5 |
| Pintu laboratorium | Sisi barat, x -165,6, z 158 s.d. 162 | 4 m | 5 |
| Pintu asrama | Sisi selatan, z 181,6, x -158 s.d. -152 | 6 m | 5 |
| Pintu admin, kantin, gizi, musholla, utilitas | Ditetapkan di tahap 6, menghadap jalur pejalan 3 m | Sesuai pintu | 6 |

Aturan akses: setiap gedung punya pintu yang tersambung ke jalan, plaza, atau jalur pejalan kaki.

---

## 8. Tahapan detail

Setiap tahap mengikuti pola yang sama: backup, kerjakan, cek dengan `node tools/check-city.js`, lalu laporkan. Tidak ada tes game.

### Tahap 0: Desain (selesai)

- Revisi 6 disetujui pada 30 Nov 2026.
- Syarat: bagian 0 dikonfirmasi (pemindahan RS).

### Tahap 1: Kosongkan lahan

**Tujuan:** lahan x -201,6 s.d. -65,8, z 103,6 s.d. 199,5 bersih. Yang tersisa hanya objek yang dikecualikan.

**Pekerjaan:**

1. Backup `index.html` dan `data/config/city_layout.json`.
2. Inventaris semua objek di lahan, termasuk yang menyentuh tepi. Sumbernya:
   - Data: `city_layout.json` (blok, `civic`, `road_network_2_0`).
   - Kode: `index.html`, terutama `buildHealthDistrict`, entri RS di `buildCivic`, plaza RS, `makeAmbulance`, papan, collider, dan label.
3. Catat setiap objek: nama, sumber (data atau kode), x, z, ukuran, dan fungsinya.
4. Hapus:
   - RS Fluent City lama beserta pintu, papan, dan collider
   - Plaza RS timur
   - Kode jalan dan gerbang lama di `buildHealthDistrict` (Jalan Lobi Utara, Gerbang Barat, lajur ambulans lama, apron lama)
   - Entri `civic.hospital` di data
   - Kotak abu-abu dan dekorasi tanpa fungsi
5. Jangan hapus: rel layang (`buildElevatedLoop`, termasuk pilar dan stasiun), Avenue Tengah, Boulevard Utama, apartemen, Promenade, kampus, dan objek di luar lahan.
6. NPC di dalam lahan: jangan dihapus. Tandai dan laporkan.
7. Objek yang ragu (punya fungsi atau dipakai script lain): jangan dihapus. Tandai dan laporkan.
8. Jalankan `node tools/check-city.js`. Jika gagal karena entri yang sudah dihapus, laporkan. Jangan menambah RS baru di tahap ini.

**Syarat selesai:** tidak ada bangunan, kotak, collider, atau label RS lama di dalam lahan. Objek yang dikecualikan tetap utuh.

**Laporan:**

- Daftar yang dihapus (nama, sumber, x, z)
- Daftar yang dibiarkan beserta alasannya
- Daftar NPC di dalam lahan
- Hasil `check-city.js`
- Lokasi file backup

**Yang dicek pengguna di game:** tidak ada sisa RS lama atau plaza RS timur. Rel, Avenue, Boulevard, dan apartemen tidak berubah.

### Tahap 2: Lahan, data, dan jalan

**Tujuan:** lahan baru tercatat di data. Jalan memutar, gerbang, plaza lobi, dan area ambulans berdiri.

**Pekerjaan:**

1. **Data blok:** gabungkan `blk_sw_reserved_n` dan `blk_sw_reserved_s` menjadi satu blok kesehatan (x -201,6 s.d. -65,8, z 103,6 s.d. 199,5). Sebelum menghapus dua id lama, cek referensinya di `index.html` dan data.
2. **Data rencana rel:** hapus `rail_line` (status "planned", z 142,8).
3. **Data RS baru:** tambahkan entri RS dengan koordinat bagian 6A, pintu bagian 7, dan plaza bagian 6B. Simpan ke `city_layout.json`.
4. **Jalan memutar:** buat permukaan jalan 7 m sesuai sumbu di bagian 5. Belokan dibuat dengan busur (sekitar 8 segmen per 90°), bukan sudut tajam. Jalan dapat dilalui pemain dan tidak punya collider.
5. **Gerbang RS:** tanda gerbang di x -99,2 s.d. -88,2, z 103,6. Papan "Hospital Entrance".
6. **Plaza lobi:** perkerasan 41 × 9 m di x -117,6 s.d. -76,6, z 113,1 s.d. 122,0. Tanpa pohon.
7. **Apron dan jalur ambulans:** permukaan saja, sesuai bagian 6B.
8. **Pilar rel:** setelah jalan dibuat, cek apakah ada pilar rel yang jatuh di jalan atau plaza. Laporkan posisinya. Jangan memindahkan rel.

**Pengecekan:** `node tools/check-city.js`.

**Syarat selesai:**

- Jalan tersambung dari gerbang sampai pintu keluar di Avenue Tengah.
- Jalan tidak memotong kolom rel barat (x -193,1).
- Tidak ada permukaan jalan yang menabrak data gedung lama yang belum dihapus.

**Laporan:** hasil `check-city.js`, daftar koordinat yang dibuat, daftar pilar rel yang berada di jalan atau plaza.

**Yang dicek pengguna di game:** mobil dapat masuk dari gerbang dan keluar di timur. Belokan terlihat melengkung. Gerbang berhadapan dengan gerbang apartemen.

### Tahap 3: RS Fluent City (dibangun di posisi baru)

**Tujuan:** RS berdiri di posisi baru dengan lobi menghadap gerbang.

**Pekerjaan:**

1. Body RS: x -140 s.d. -88, z 122 s.d. 156, tinggi 18 m. Gunakan gaya kulit luar dari kode lama (dinding 0xf4f4f0, trim 0xe63946). Collider penuh.
2. Bukaan lobi utama: pintu kaca 11 m di sisi utara, x -99,2 s.d. -88,2, z 122.
3. Kanopi lobi: x -99,2 s.d. -88,2, z 122 s.d. 123,5, tinggi bawah 4 m. Kanopi tidak punya collider.
4. Papan "Fluent City Hospital" di atas pintu lobi. Papan "Main Lobby" di pintu lobi.
5. Tandai sisi timur RS (x -88, z 139,6 s.d. 147,6) untuk penghubung UGD. Bukaan dibuat di tahap 4.
6. Interior belum dibuat. Ruang di dalam boleh kosong.

**Pengecekan:** `node tools/check-city.js`.

**Syarat selesai:** pintu lobi bisa dimasuki dari plaza. Body tidak bertabrakan dengan jalan atau plaza.

**Laporan:** hasil `check-city.js`, cara bukaan lobi dibuat (potong dinding atau tambah kotak kaca). Lihat bagian 10 poin 6.

**Yang dicek pengguna di game:** RS terlihat dari gerbang. Pintu lobi menghadap plaza. Lobi berhadapan dengan gerbang apartemen di seberang Boulevard Utama.

### Tahap 4: UGD terpadu

**Tujuan:** UGD menempel di sisi timur RS, dengan tiga pintu: penghubung, ambulans, dan pejalan kaki.

**Pekerjaan:**

1. Gedung UGD: x -88 s.d. -75,1, z 137,6 s.d. 157,6, tinggi 8 m (2 lantai). Collider penuh. Menempel ke dinding timur RS.
2. Bukaan penghubung: 8 m di dinding bersama, x -88, z 139,6 s.d. 147,6.
3. Pintu ambulans: sisi utara UGD, lebar 6 m, menghadap apron. Posisi x sekitar -85 s.d. -79.
4. Pintu pejalan kaki: sisi timur UGD, x -75,1, z 143,6 s.d. 149,6. Jalur pejalan kaki x -74,6 s.d. -65,8, perkerasan.
5. Papan "Emergency 24 Hours" di atas pintu pejalan kaki.
6. Interior UGD belum dibuat.

**Pengecekan:** `node tools/check-city.js`.

**Syarat selesai:** pintu penghubung bisa dilewati dari RS ke UGD. Pintu ambulans dan pintu pejalan kaki bisa dimasuki. Apron tersambung ke jalur ambulans. Tidak ada pohon di depan pintu.

**Laporan:** hasil `check-city.js`, cara bukaan penghubung dibuat.

**Yang dicek pengguna di game:** UGD terlihat dari jalan. Dua pintu bisa dibuka. Pintu penghubung membawa dari RS ke UGD.

### Tahap 5: Apotek dan gedung barat

**Tujuan:** apotek di taman barat laut. Poliklinik, laboratorium, dan asrama berdiri di sisi barat jalan.

**Pekerjaan:**

1. Apotek: x -190,4 s.d. -178,8, z 109,6 s.d. 119,1, tinggi 6 m. Pintu di sisi timur, x -178,8, z 112 s.d. 117, menghadap jalan. Papan "Pharmacy".
2. Poliklinik: x -165,6 s.d. -143,6, z 139,6 s.d. 153,6, tinggi 12 m. Pintu di sisi barat, z 144 s.d. 148. Papan "Polyclinic".
3. Laboratorium dan radiologi: x -165,6 s.d. -149,6, z 155,6 s.d. 167,6, tinggi 8 m. Pintu di sisi barat, z 158 s.d. 162. Papan "Laboratory and Radiology".
4. Asrama perawat: x -165,6 s.d. -147,6, z 169,6 s.d. 181,6, tinggi 12 m. Pintu di sisi selatan, x -158 s.d. -152. Papan "Nurses' Dormitory".
5. Interior belum dibuat.

**Pengecekan:** `node tools/check-city.js`.

**Syarat selesai:** setiap gedung punya pintu yang bisa dimasuki. Jarak gedung ke tepi jalan minimal 4 m. Tidak ada gedung yang menabrak jalan.

**Laporan:** hasil `check-city.js`, jarak aktual tiap gedung ke tepi jalan.

**Yang dicek pengguna di game:** apotek berdiri terpisah di taman barat laut. Poliklinik, lab, dan asrama terlihat dari jalan.

### Tahap 6: Gedung tengah dan selatan

**Tujuan:** admin, kantin, instalasi gizi, musholla, dan utilitas berdiri di dalam loop jalan.

**Pekerjaan:**

1. Admin: x -137,6 s.d. -121,6, z 159,6 s.d. 168,6, tinggi 8 m. Papan "Administration".
2. Kantin: x -117,6 s.d. -105,6, z 159,6 s.d. 168,6, tinggi 4,5 m. Papan "Canteen".
3. Instalasi gizi: x -103,6 s.d. -89,6, z 159,6 s.d. 168,6, tinggi 4,5 m. Papan "Nutrition Unit".
4. Musholla: x -137,6 s.d. -125,6, z 171,6 s.d. 181,6, tinggi 6 m. Papan "Prayer Room".
5. Utilitas: x -103,6 s.d. -89,6, z 171,6 s.d. 181,6, tinggi 4,5 m. Papan "Utilities".
6. Setiap gedung punya pintu yang menghadap jalur pejalan kaki 3 m. Jalur ini dibuat di tahap ini jika belum ada.
7. Interior belum dibuat.

**Pengecekan:** `node tools/check-city.js`.

**Syarat selesai:** setiap gedung punya akses pejalan kaki yang tersambung ke jalan atau plaza. Jarak antar gedung minimal 3 m. Jarak gedung ke jalan selatan minimal 4,5 m.

**Laporan:** hasil `check-city.js`, daftar jalur pejalan kaki yang dibuat.

**Yang dicek pengguna di game:** semua gedung di dalam loop terlihat. Tidak ada gedung yang terhalang.

### Tahap 7: Parkir, taman, dan jalur

**Tujuan:** parkir separuh, empat taman, dan aturan pohon.

**Pekerjaan:**

1. Parkir mobil: x -165,6 s.d. -143,6, z 116,6 s.d. 136,6. Dua baris, sekitar 16 slot. Akses dari jalan barat lewat bukaan 6 m di sisi utara parkir. Papan "Parking".
2. Taman barat laut: x -190,4 s.d. -178,8, z 103,6 s.d. 129,6. Bangku dan pohon. Di sekitar apotek.
3. Taman barat: x -201,6 s.d. -177,1, z 129,6 s.d. 199,5. Bangku dan pohon. Kolom rel barat tetap di dalam taman ini.
4. Taman dalam: x -88 s.d. -74,1, z 159,6 s.d. 185,6. Rumput dan pohon. Bisa dilewati pejalan kaki.
5. Taman selatan: x -177,1 s.d. -65,8, z 193,1 s.d. 199,5. Rumput tipis.
6. Aturan pohon: tidak ada pohon di jalan, trotoar, atau di depan pintu.

**Pengecekan:** `node tools/check-city.js`.

**Syarat selesai:** parkir bisa dimasuki dari jalan barat dan bisa keluar lagi. Taman tidak menutup jalan. Jumlah slot tercatat.

**Laporan:** hasil `check-city.js`, jumlah slot yang terhitung, daftar pohon yang ditempatkan.

**Yang dicek pengguna di game:** jumlah slot parkir. Taman terlihat. Pejalan kaki bisa lewat taman dalam.

### Tahap 8: Penyelesaian eksterior

**Tujuan:** kawasan siap dimainkan dari sisi luar. Papan dan peta sudah sesuai.

**Pekerjaan:**

1. Papan nama tiap gedung dan area dalam bahasa Inggris: Fluent City Hospital, Emergency, Main Lobby, Pharmacy, Parking, Polyclinic, Laboratory and Radiology, Nurses' Dormitory, Administration, Canteen, Nutrition Unit, Prayer Room, Utilities, Hospital Entrance.
2. Penanda E dan pintu untuk tiap gedung, sesuai aturan masterplan (collider, pintu, papan nama, penanda E).
3. Peta mini dan peta penuh diperbarui: UGD, lobi, apotek, poliklinik, parkir, dan taman.
4. Posisi NPC di luar gedung diperiksa. NPC tidak masuk ke jalan, apron, atau area parkir.
5. Jalankan `node tools/sync-dialog.js` hanya jika data dialog berubah.
6. Jalankan `node tools/check-city.js` sebagai pengecekan akhir.

**Syarat selesai:** semua gedung punya pintu, papan, dan penanda. Peta menunjukkan kawasan dengan benar. `check-city.js` lolos.

**Laporan:**

- Ringkasan semua yang sudah dibangun
- Daftar yang perlu dicek manual di browser
- Hasil `check-city.js`

---

## 9. Fase B: Interior (dikerjakan nanti)

Fase B baru dimulai setelah Fase A (tahap 1 sampai 8) selesai dan disetujui. Urutannya:

- **B1: Interior UGD.** Ruang tunggu, ruang triase, ruang periksa, dan ruang lantai 2.
- **B2: Interior lobi dan apotek.** Loket pendaftaran, ruang tunggu lobi, rak dan konter apotek.
- **B3: Interior RS.** Dibahas setelah B1 dan B2 jadi. Menyangkut lift, ruang rawat, dan koridor.
- **B4: NPC dan dialog kesehatan.** Dokter, perawat, dan apoteker. Dibuat setelah interior selesai.

Setiap tahap Fase B tetap berhenti setelah laporan dan dicek pengguna di game.

---

## 10. Keputusan terbuka dan catatan teknis

Setiap poin harus dijawab sebelum tahap yang disebutkan.

1. **Pemindahan RS (wajib, sebelum tahap 1).** Lihat bagian 0. Desain menuntut RS pindah sekitar 40 m ke utara. Data game saat ini belum sesuai desain.
2. **Gerbang apartemen (sebelum tahap 2).** Data `blk_west_res_b` mencatat gerbang di z 79 s.d. 85, sedangkan tepi selatan blok apartemen di z 89,6. Desain berasumsi gerbang apartemen ada di x -99,2 s.d. -88,2 pada tepi selatan. Cek posisi sebenarnya.
3. **Jalan tembus (sebelum tahap 2).** Jalan memutar menghubungkan Boulevard Utama dan Avenue Tengah. Mobil pemain bisa melintas tanpa masuk RS. Apakah ini diinginkan? Jika tidak, jalan perlu dibatasi (misalnya palang atau jalan buntu).
4. **Jaringan lalu lintas (sebelum tahap 2).** Apakah jalan memutar masuk ke graf `road_network_2_0` (`traffic.js`) atau hanya jalan visual? Ini mempengaruhi rute kendaraan NPC dan pemain.
5. **Pilar rel (sebelum tahap 2).** `buildElevatedLoop` menentukan pilar dengan menghindari jalan dan footprint. Pilar di dalam lahan (taman, jalan, atau gedung) perlu dicek. Rel tidak dipindah tanpa izin.
6. **Dinding RS (sebelum tahap 3).** Belum diketahui apakah body RS dibangun dari satu kotak atau beberapa bagian. Bukaan lobi (tahap 3) dan penghubung UGD (tahap 4) bergantung pada ini.
7. **Tinggi gedung pendukung (sebelum tahap 5).** Tinggi di bagian 6A adalah usulan. Konfirmasi.
8. **Jarak gedung dari jalan.** Jarak minimal sekitar 4 m. Target 6 m tidak tercapai di beberapa tempat karena ruang. Setujui atau perbaiki.
9. **Trotoar jalan memutar.** Tidak digambar karena ruang tidak cukup. Jika ingin, perlu 3 m per sisi, dan itu harus diambil dari parkir atau gedung.
10. **Ukuran gedung pendukung.** Beberapa ukuran berubah dari tabel revisi 4. Lihat bagian 12. Konfirmasi.

---

## 11. Aturan umum

- Backup `index.html` dan `data/config/city_layout.json` sebelum setiap tahap. Simpan di folder `backups/` dengan nama `index.backup-kesehatan-rev6-tahap-N.html` dan `city_layout.backup-kesehatan-rev6-tahap-N.json`.
- Jangan jalankan tes game.
- Teks game bahasa Inggris. Dokumen ini bahasa Indonesia.
- Pengecekan hanya lewat `node tools/check-city.js` dan `node tools/sync-dialog.js`. `sync-dialog.js` hanya jika data dialog berubah.
- Setiap tahap berhenti setelah laporan. Pengguna cek di game sebelum tahap berikutnya.
- Prompt Claude Code untuk tiap tahap dibuat setelah tahap sebelumnya dilaporkan dan disetujui.
- Interior, NPC, dan dialog tidak dikerjakan di Fase A.
- Jangan memindahkan atau menghapus rel layang, Avenue Tengah, Boulevard Utama, apartemen, Promenade, atau kampus.

---

## 12. Perbedaan dari revisi 4

| Aspek | Revisi 4 | Revisi 6 |
|---|---|---|
| Lahan | 135,8 × 52,5 m, z 147 s.d. 199,5 | 135,8 × 95,9 m, z 103,6 s.d. 199,5 |
| Gerbang | Barat | Utara, lurus dengan gerbang apartemen |
| Lobi | Selatan, di tepi jalan | Utara, sekitar 18 m dari Boulevard Utama, dengan plaza di depan |
| RS | Tetap (tercatat x -132 s.d. -78, z 162,5 s.d. 194,5 di game) | Pindah ke x -140 s.d. -88, z 122 s.d. 156 (perlu konfirmasi) |
| UGD | Di barat RS, 17,6 × 20 m | Di timur RS, menempel, 13 × 20 m |
| Apotek | 11,6 × 9,5 m di tenggara | 11,6 × 9,5 m di taman barat laut |
| Parkir | 24 × 20 m, dengan lajur masuk | 22 × 20 m, di sisi utara jalan barat, akses langsung |
| Jalan | Jalan selatan 5 m, satu lajur | Jalan memutar 2 lajur, 7 m, dengan belokan melengkung |
| Gedung pendukung | Tidak ada | Sembilan bangunan (bagian 6A) |
| Poliklinik | 24 × 16 m | 22 × 14 m |
| Laboratorium | 16 × 14 m | 16 × 12 m |
| Asrama | 18 × 14 m | 18 × 12 m |
| Admin | 14 × 10 m | 16 × 9 m |
| Kantin | 14 × 10 m | 12 × 9 m |
| Instalasi gizi | 12 × 10 m | 14 × 9 m |
| Musholla | 12 × 12 m | 12 × 10 m |
| Utilitas | 12 × 8 m | 14 × 10 m |
| Tahap | 6 tahap | 8 tahap, plus Fase B |
| Rel | Rencana rel dan rel layang selatan | Rencana rel dihapus. Kolom barat dan selatan tetap |
| Plaza RS timur | Dipertahankan | Dihapus. Diganti UGD dan taman dalam |
