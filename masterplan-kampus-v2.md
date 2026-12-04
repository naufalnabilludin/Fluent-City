# Masterplan Fluent University v2 (tata letak + bangunan luar)

Dibuat: 25 Nov 2026. Cakupan tahap ini: tata letak dan bangunan luar. Interior lama tetap jalan (ruang dalam ada di x 1400+, terpisah dari luar). Lantai 3 dan lab dikerjakan tahap berikutnya.

## Batas
Blok `blk_campus` di `city_layout.json`: world x -195,61..-65,81 dan z -195,61..-32,89 (130 x 163 m). Jalan keliling tidak diubah. Semua bangunan wajib masuk ke dalam blok dengan margin 5 m dari jalan.

## Kerangka lokal
u = x + 195,61 (0 di barat sampai 130 di timur). v = z + 195,61 (0 di utara sampai 163 di selatan). Utara di atas. Semua angka dalam meter. Gedung lama dari `buildCampusExpansion()` dan slot di `campus_layout.json` diganti oleh tabel ini.

## Tabel penempatan (u0..u1, v0..v1)
| Zona | Bangunan | u0..u1 | v0..v1 | Tinggi |
|---|---|---|---|---|
| Sports | Gedung Olahraga | 6..44 | 6..28 | 12 |
| Sports | Lapangan Sepak Bola (tribun di utara) | 50..96 | 6..38 | datar |
| Residential | Asrama Mahasiswa A | 6..26 | 36..54 | 15 |
| Residential | Asrama Mahasiswa B | 28..48 | 36..54 | 15 |
| Knowledge | Perpustakaan Kampus | 100..124 | 8..28 | 11 |
| Student Life | Student Center | 100..124 | 38..56 | 10 |
| Academic West | Komunikasi | 8..42 | 62..78 | 13 |
| Academic West | Psikologi | 8..42 | 84..100 | 13 |
| Academic West | Antropologi | 8..42 | 106..122 | 13 |
| Academic East | Ekonomi | 88..122 | 62..78 | 13 |
| Academic East | Ilmu Budaya | 88..122 | 84..100 | 13 |
| Academic East | Filsafat | 88..122 | 106..122 | 13 |
| Administrative | Rektorat (pintu menghadap selatan) | 46..84 | 104..124 | 14 |
| Administrative | Plaza Utama (air mancur, tiang bendera) | 42..88 | 128..144 | datar |
| Hijau | Taman Tengah (jalan setapak, 2 gazebo) | 46..84 | 62..96 | datar |
| Akses | Gerbang Utama (selatan, sumbu tengah) | 56..74 | 156..160 | 5 |
| Parkir | Parkir Mobil | 6..48 | 146..160 | datar |
| Parkir | Parkir Motor | 82..124 | 146..160 | datar |

Gedung jurusan: 34 x 16 m (sebelumnya sekitar 24 x 7 m). Pintu semua gedung jurusan menghadap sumbu tengah (barat menghadap timur, timur menghadap barat).

## Jalur dan hubungan
- Sumbu utama: gerbang, plaza, Rektorat, taman, lalu ke utara menuju lapangan.
- Pedestrian barat-timur di v 56..60 dan v 80..82 (lebar 4 m) menghubungkan kolom akademik dengan taman.
- Asrama ke akademik barat: setapak u 24..28 dari v 54 ke v 62.
- Perpustakaan dan Student Center: jarak 10 m (v 28..38), diisi taman kecil dengan bangku, tidak menempel.
- GOR dan lapangan: satu kawasan, setapak di v 28..36.
- Jalan internal untuk kendaraan hanya gerbang sampai parkir (v 144..160). Sisanya pejalan kaki.

## Aturan teknis
- Tiap bangunan: collider, pintu, papan nama (plaque), penanda E.
- Gedung jurusan dan Rektorat tetap memakai kunci ruang yang ada (`faculty_*`, `rectorate`). Pintu luar dipindah ke posisi baru, interior tidak disentuh.
- Perpustakaan Kampus, Student Center, GOR, Asrama A dan B tetap berstatus "segera dibuka" (papan kind `locked`).
- Ganti label slot lama "Fak. FISIP", "Fak. Sosial", "Fak. Humaniora" di `campus_layout.json`. Nama pakai `name_id`.
- Beda nama dengan Perpustakaan kota: papan tetap "Perpustakaan Kampus".
- Peta mini dan peta penuh harus memakai posisi baru (`CAMPUS_BLD`: x, z, mx, mz).
- Pohon, NPC hiasan, dan mahasiswa berjalan dipindah mengikuti zona.
- Jalankan `node tools/sync-dialog.js` setelah mengubah `campus_layout.json`.

## Tahap berikutnya (belum dikerjakan)
1. Gedung jurusan jadi 3 lantai (lantai 3: lab per jurusan, ruang diskusi).
2. Lobi, resepsionis, toilet, tangga atau lift.
3. Buka Perpustakaan Kampus, lalu Student Center, Asrama, GOR.
