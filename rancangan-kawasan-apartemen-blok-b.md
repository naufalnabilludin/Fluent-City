# Rancangan Kawasan Apartemen (Blok B, Kawasan Hunian Barat)

Dibuat: 26 Nov 2026. Denah acuan: gambar "rancangan kawasan apartemen tower serong".

## Batas blok
- World: x -121,22 s.d. -65,81 (55,4 m), z -20,91 s.d. 89,59 (110,5 m). Ambil dari `city_layout.json`, blok `blk_west_res_b`.
- Lokal: u = x + 121,22 (0 barat, 55,4 timur). v = z + 20,91 (0 utara, 110,5 selatan). Gerbang di selatan.
- Luas blok 6.122 m². Bangunan ±2.700 m², jalan dan parkir ±1.300 m².

## Tata letak (u0..u1, v0..v1, meter)
| Elemen | u | v | Catatan |
|---|---|---|---|
| Swimming Pool | 6..34 | 4..16 | belakang kiri |
| Basketball Court | 38..52 | 4..19 | belakang kanan |
| Tower B (Residence) | 20,7..34,7 | 18,7..34,7 | tengah, lurus |
| Tower A (Residence) | 7..19 | 33..49 | pusat (13, 41), diputar +15° menghadap B |
| Tower C (Residence) | 36,7..48,7 | 33..49 | pusat (42,7, 41), diputar -15° menghadap B |
| Drop-off A | 6,7..21,7 | 50,7..53,7 | depan Tower A |
| Drop-off C | 35,3..50,3 | 50,7..53,7 | depan Tower C |
| Drop-off B | 20,7..34,7 | 35..37,3 | depan Tower B |
| Gym & Fitness | 4,5..19 | 56..66,7 | samping kiri (dari Iron Gym) |
| Community Lounge | 36,3..50,8 | 56..66,7 | samping kanan |
| Central Garden | 21,7..33,7 | 38,3..70 | tengah, menggantikan pocket park |
| Jalur pejalan kaki | 21,7..33,7 | 70..100 | dari taman ke gerbang |
| Car Park kiri | 4,5..19 | 72..90 | depan kiri |
| Car Park kanan | 36,3..50,8 | 72..90 | depan kanan |
| Main Gate | 22..33 | 100..106 | selatan, tengah |
| Pos keamanan | 18..21 dan 33..36 | 101..105 | kiri dan kanan gerbang |
| Jalan masuk | selatan | 106..110,5 | dari jalan luar ke gerbang |
| Jalan keluar (Exit) | 50,8..55,4 | 100..106 | pojok tenggara, jalur terpisah |
| Jalan barat | 0..4,5 | 0..110,5 | loop satu arah |
| Jalan timur | 50,8..55,4 | 0..110,5 | loop satu arah |
| Jalan selatan | 0..55,4 | 106..110,5 | menghubungkan barat dan timur |

## Konversi ke world
- x = -121,22 + u
- z = -20,91 + v

## Tahapan
1. **Data dan apartemen pindah.** Ubah `city_layout.json`: apartemen ke `blk_west_res_b` (target sudah ada), pocket park menjadi taman tengah, Iron Gym ke Gym & Fitness. Jalankan `node tools/sync-dialog.js` dan `node tools/check-city.js`. Interior apartemen dan NPC tidak diubah.
2. **Gerbang dan jalan.** Gerbang utama, pos keamanan kiri dan kanan, jalan barat, timur, selatan, dan jalan keluar. Jalan tidak boleh menabrak footprint bangunan. Jalankan `check-city.js`.
3. **Kantong parkir.** Dua Car Park dengan garis parkir dan papan. Jalankan `check-city.js`.
4. **Tiga tower.** Tower A, B, C sesuai tabel (A dan C diputar). Setiap tower punya pintu, papan nama, dan collider. Lobi interior dikerjakan di tahap terpisah.
5. **Drop-off dan pejalan kaki.** Jalur drop-off di depan tiap tower dan jalur pejalan kaki dari taman ke gerbang.
6. **Taman tengah.** Taman komunal dengan bangku dan pohon, menggantikan pocket park.
7. **Gym dan lounge.** Gym & Fitness dan Community Lounge, eksterior saja. Interior tahap berikutnya.
8. **Kolam renang dan lapangan basket.** Eksterior dengan pagar dan pintu masuk.
9. **Peta dan NPC.** Perbarui peta mini dan peta penuh, posisi NPC di kawasan, lalu sync dan `check-city.js`.
10. **Laporan.** Ringkasan yang sudah jadi dan yang perlu dicek manual di browser.

Aturan: backup sebelum edit, jangan jalankan tes game, hanya gunakan `check-city.js` dan sync. Semua teks game bahasa Inggris.
