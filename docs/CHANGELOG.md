# CHANGELOG, Fluent City

## 2.0.1 (19 Nov 2026): peluncuran

- Dunia 2.0 menjadi bawaan (K54): `index.html` membuka dunia 2.0 tanpa parameter; `?world=1` = dunia 1.0.
- Penduduk apartemen (Naufal, Ruby, Ai) berjalan-jalan ke Pocket Park dan tidak lagi berdiri di tengah jalan (K53).

## 2.0.0 (19 Nov 2026): Compact University City

Rilis tata ruang 2.0 sesuai masterplan (`docs/PLAN.md` bagian 7, brief `docs/handoff-claude-code-v4.md`). **Sejak 2.0.1 (19 Nov 2026) dunia 2.0 adalah bawaan** (K54); dunia 1.0 dibuka dengan `?world=1`. Penghapusan kode 1.0 adalah langkah terpisah yang menunggu persetujuan pemilik. Keputusan dan default lengkap: `docs/DECISIONS.md` (D1-D15, K1-K52, T1-T13); catatan per tahap: `docs/CATATAN.md`; sisa dan batasan: `docs/KNOWN_ISSUES.md`.

### Perubahan lokasi gedung (dunia 2.0)

Kota 420 m (100 x 100 unit, 1 unit = 4,2 m; titik asal (0,0) di tengah, x timur, z selatan) dengan lima distrik dan taman tengah. Posisi 1.0 = pose dasar lama; posisi 2.0 = `target` di `city_layout.json` (pusat gedung). Gedung dipindah sebagai satu kesatuan (badan, rakitan, pintu, titik tiba, collider, label, NPC luar ruangan); interior tidak ikut bergerak (ruang jauh). Kampus (campus_layout.json, skala 0,12) bergeser ke blok kampus (barat laut) tanpa mengubah berkasnya.

| # | Tempat | Distrik 2.0 | Blok | Posisi 1.0 (x, z) | Posisi 2.0 (x, z) | Putar |
|---|---|---|---|---|---|---|
| 1 | Apartemen | West Residential | west_res_b | -27.0, 4.5 | -97.2, -16.4 | 90° |
| 2 | Blue Heron Café | Pasar | pasar_nw | 0.0, -16.0 | 76.4, -62.4 | -90° |
| 3 | Harbor Market | South Transit & Waterfront | harbor | 28.0, 17.0 | 121.0, 191.3 | 270° |
| 4 | Language Academy | North Academic | north_academic | -41.2, 42.0 | 3.2, -105.3 | 90° |
| 5 | Stasiun Fluent Central | South Transit & Waterfront | station | 0.0, 58.0 | 38.0, 131.1 | 0° |
| 6 | Terminal Bus | South Transit & Waterfront | terminal | 29.5, 70.3 | 88.5, 131.4 | 0° |
| 7 | Taman Riverside | South Transit & Waterfront | riverside | -24.0, 47.5 | -12.9, 179.1 | 0° |
| 8 | Bay Clinic | Pasar | pasar_nw | 41.3, 41.5 | 106.5, -102.7 | 270° |
| 9 | Bank | Pasar | pasar_sw | 18.5, 28.0 | 102.5, -0.4 | 0° |
| 10 | Perpustakaan | North Academic | north_academic | -23.5, -18.0 | -31.8, -104.6 | 180° |
| 11 | Skyline Tower | Pasar | pasar_sw | 23.0, -18.0 | 76.7, 18.4 | -90° |
| 12 | FreshMart | Pasar | pasar_ne | -15.1, -38.5 | 145.0, -64.1 | -90° |
| 13 | Rumah Tetangga | West Residential | west_res_a | -45.5, 6.2 | -143.4, 14.1 | 180° |
| 14 | Noodle House | Pasar | pasar_sw | 22.8, -38.5 | 123.8, 30.4 | 90° |
| 15 | Kantor Pos | Pasar | pasar_se | -29.0, -38.5 | 145.0, 52.4 | -90° |
| 16 | Fresh Cut | Pasar | pasar_ne | -45.5, 17.5 | 148.1, -94.1 | 0° |
| 17 | City Inn | Pasar | pasar_sw | 45.5, 17.7 | 102.5, 79.7 | 0° |
| 18 | Quick Fix | Pasar | pasar_ne | -51.1, -38.5 | 146.4, -34.1 | 0° |
| 19 | Star Cinema | Pasar | pasar_se | 38.7, -19.0 | 167.9, 0.6 | 0° |
| 20 | Iron Gym | West Residential | west_res_a | -45.5, -19.0 | -166.1, 79.4 | 90° |
| 21 | Fluent Junior High School | North Academic | north_academic | baru | 32.2, -106.4 | 0° |

| NPC | Tempat | Kondisi 2.0 |
|---|---|---|
| Ruby (ruby) | Apartemen | luar ruangan, ikut pose gedung Apartemen |
| Mr. Okafor (okafor) | Harbor Market | luar ruangan, ikut pose gedung Harbor Market |
| Naufal (naufal) | Apartemen | luar ruangan, ikut pose gedung Apartemen |
| Ai (ai) | Apartemen | luar ruangan, ikut pose gedung Apartemen |
| Jodi (jodi) | Apartemen | luar ruangan, ikut pose gedung Apartemen |
| Afwa (afwa) | Taman Riverside | luar ruangan, ikut pose gedung Taman Riverside |
| Bram (bram) | Harbor Market → **Blue Heron Café** | dipindah (D8, K49) |
| Azwa (azwa) | Taman Riverside | luar ruangan, ikut pose gedung Taman Riverside |
| Daniel (daniel) | Stasiun Fluent Central | luar ruangan, ikut pose gedung Stasiun Fluent Central |
| Ms. Reyes (reyes) | Terminal Bus | luar ruangan, ikut pose gedung Terminal Bus |
| Sam (sam) | Taman Riverside | luar ruangan, ikut pose gedung Taman Riverside |

Lahan: blok kampus, 11 blok terbangun, 3 blok cadangan kosong (timur laut dan barat daya), taman tengah tanpa gedung (D3). Status lahan `land_status` (K52) divalidasi: tidak ada gedung di taman, jalan, rel, atau blok cadangan.

### Perubahan NPC

- **Bram pindah dari Harbor Market ke Blue Heron Café** (D8, K49): Money Corner (meja, kursi, toples, papan) di sudut tenggara kafe; id dialog tidak berubah; panel Bram's Money Corner tetap lewat E. 10 berkas `dialog bram/` sudah berlokasi "Blue Heron Cafe, Pasar District".
- NPC luar ruangan (10, tabel di atas) terikat ke akar gedung dan ikut pose barunya; NPC interior berdiri di ruang jauh yang tidak berpindah. Audit `place` ke-35 NPC terhadap nama tempat di data tata ruang (`check-city`); tidak ada NPC tanpa dialog atau dialog tanpa NPC.
- Tidak ada id NPC atau dialog yang diubah. 49 NPC di 1.0 = 49 di 2.0.

### Fitur baru

- **Jaringan jalan** dari data (`road_network_2_0`): 27 simpul, 38 ruas, 13 jalan bernama (Avenue Tengah dan Boulevard Utama sebagai boulevard), 16 blok; `traffic.js` data-driven (lampu otomatis di simpang, kecepatan per kelas jalan, kantong parkir dari data); taksi dan 12 mobil NPC.
- **Rel dan underpass:** tanggul 5,6 m dengan kereta, tiga terowongan jalan (tinggi bebas 4,5 m) dan satu terowongan pejalan kaki; pemain tidak bisa menembus rel di luar perlintasan.
- **Pedestrian spine** 874 m dengan enam node (gerbang kampus, North Academic, Commercial Plaza, stasiun, Taman Riverside, Harbor Market), enam zebra; **jalur sepeda** di kedua boulevard; **taman tengah**, **Pocket Park**, **Waterfront Promenade** (berpagar).
- **Fluent Junior High School (#21)** sebagai kerangka; **Skyline Tower 30 m**; 66 gedung pengisi, 15 pejalan kaki; garis pantai digeser ke Z 99 (D14).
- Peta 420 m, bayangan matahari mengikuti pemain, awal permainan di depan Apartemen baru.

### Tidak berubah

Dunia 1.0 (`?world=1`): mesh statis, collider, dan perilaku sama dengan sebelum Tahap 3-8 kecuali Bram di kafe. Save 1.0 (v5) termuat sama di 1.0 dan 2.0 (kode persistensi identik dengan tag `baseline-1.0`). Level buka tempat (A0-C1), kosakata (550 kata), dan semua id dialog tidak berubah.

### Cacat yang ditemukan dan diperbaiki selama pengerjaan

Taksi berhenti di lajur lalu lintas sehingga tiang halte di boulevard terlalu jauh (K38); ruang kelas Language Academy berdiri di atas Jalan Timur di dunia 2.0 (K48); dinding tepi dunia 2.0 menelan semua ruang dalam di x 260-600 (K51; laporan Tahap 5b "19 pintu bisa dimasuki" keliru untuk sebagian pintu); graf 2.0 tanpa tabel kelas jalan; bahan lampu lalu lintas hanya dibuat oleh kode 1.0.

### Pengujian

Node: `check-city` (tata ruang, jaringan, penempatan, spine, terowongan, status lahan, audit NPC), `check-kampus`, `check-npc`, `check-bram`, `check-reading`, `test-traffic`. Browser (port 5174): `test-kampus`, `test-buildings` (1.0 dan 2.0), `test-world2` (pose, tabrakan, 19 pintu dengan titik masuk, rute taksi, rel, 4 terowongan, spine dilalui pemain sungguhan, lalu lintas), `test-npc-reach` (48 NPC bisa didekati, dialog terpicu dengan tiga pilihan best/ok/rude, di 1.0 dan 2.0). Perbandingan baseline: NPC 49 = 49 (hanya Bram), pintu dan level sama, hash collider 1.0 berubah `b361edf1` → `34dd34f` karena satu meja (Money Corner) pindah.

### Alat baru

`tools/gen-world2-data.js` (terowongan, spine A*, sepeda, kantong parkir, status lahan), `tools/test-world2.js`, `tools/test-npc-reach.js`, `tools/gen-changelog.js`; validator `tools/check-city.js` diperluas; `tools/draw-roads.js` menggambar jaringan (SVG di `docs/`).

### Riwayat commit

`baseline-1.0` (fc0890b) → baseline 2.0 (f7bf7e6) → plan 2.0 → city layout data → building roots (Tahap 3) → road graph (4a) → road network 2.0 (4b) → pose target (5a) → dunia 2.0 berflag (5b) → rail and spine (6) → npc rebinding (7) → land status (8) → QA (9) → rilis (10).
