# DECISIONS.md: Fluent City 2.0

Ringkasan keputusan, default, dan pertanyaan terbuka untuk 2.0. Dokumen acuan tempat tetap `PLAN.md` (bagian 7). Bila berbeda, PLAN.md yang berlaku. Dibuat di Tahap 1, 19 Nov 2026. Baseline: commit `fc0890b` (tag `baseline-1.0`).

## 1. Keputusan final (dari pemilik, brief v4)

| No | Keputusan | Dampak utama |
|---|---|---|
| D1 | Skala masterplan 1 unit = 4,2 m; grid 100 × 100 unit = 420 m | Field `masterplan_meters_per_unit: 4.2` di `city_layout.json` (Tahap 2). Tidak dicampur dengan skala denah kampus 0,12 |
| D2 | "Central & East Commercial" menjadi **Pasar District** | Nama distrik di data dan PLAN |
| D3 | Blok tengah X 38-64, Z 28-72 menjadi taman tengah kota, tanpa bangunan | Tahap 6; status lahan `green_space` (Tahap 8) |
| D4 | Rel kereta dibangun baru bersama Stasiun | Tahap 6: rel, collider, penyeberangan |
| D5 | Peta penuh sejak awal, tanpa fase visibilitas kota | Tidak ada tahap pertumbuhan kota. Kunci level tempat tidak ikut dihapus (lihat K1) |
| D6 | **Fluent Junior High School**, tempat baru | PLAN #21; bukan pengganti Language Academy |
| D7 | Letak: North Academic, sisi timur, sebelah Language Academy, akses Local Street | Penempatan Tahap 5 |
| D8 | Bram pindah dari Harbor Market ke Blue Heron Café | Tahap 7: NPC, pojok "Bram's Money Corner", field `lokasi` dialog |
| D9 | Blue Heron Café pindah ke Pasar District, dekat taman dan jalur pejalan kaki | Penempatan Tahap 5 |
| D10 | **Kota diperluas ke 420 m** (jawaban pemilik, 19 Nov 2026, atas pertanyaan T1) | Grid mengisi seluruh tanah dasar; 4,2 m/unit berlaku. Hampir semua bangunan, jalan, dan lalu lintas berpindah dan tersebar lebih jauh. Kota 1.0 (± 132 × 116 m) hanya menempati bagian tengah |
| D12 | **Kampus boleh bergeser** (jawaban pemilik, 19 Nov 2026, atas pertanyaan T4) | Menggantikan default B5. Kampus dapat dipindah ke Campus District hasil K10. Dikerjakan di Tahap 5; menyentuh `campus_layout.json` (titik asal denah SVG ke dunia) dan simpul taksi `UG` |
| D11 | **Ruko dijadikan gedung bernama di Tahap 3** (jawaban pemilik, 19 Nov 2026, atas pertanyaan T2: "kerjakan dengan baik") | Sembilan ruko dilepas dari `filler.bodies`. Syarat: tampilan dan collider tetap sama dengan 1.0 sebelum ada yang dipindah |
| D13 | **Perlintasan rel berupa underpass** (jawaban pemilik, 19 Nov 2026, atas K25) | Tiga jalan (Avenue Tengah, Jalan Timur Tengah, Jalan Timur) lewat di bawah rel; jalan butuh tanjakan ≥ 26 m di kedua sisi, jadi Jalan Pelabuhan bergeser ke Z 90,5 (K30) |
| D14 | **Garis pantai digeser ke selatan** (jawaban pemilik, atas T10) | Air mulai Z 99 (semula 93), promenade Z 97,5-99 (angka akhir: K30); Taman Riverside dan Harbor Market mendapat band 28 m (semula 26 m, walau Jalan Pelabuhan turun 4 unit untuk tanjakan underpass) |
| D15 | **Jaringan 2.0 diaktifkan sekaligus** di awal Tahap 5 (jawaban pemilik, atas T9) | `traffic.js`, area kendaraan, aspal, halte taksi, lampu dibuat data-driven dari graf; keadaan antara sebelum semua gedung pindah tidak koheren secara tata ruang (lihat CATATAN Tahap 5) |

## 2. Default yang dipakai

Default dari brief (sudah ada di brief, dipakai apa adanya):

| No | Default | Alasan |
|---|---|---|
| B1 | Field `distrik_masterplan` ditambahkan tanpa mengganti field `district` lama (Pusat/Pinggiran) | Logika game lama (peta, taksi, kode warna) membaca field lama |
| B2 | "Fase build" di PLAN.md tetap urutan konten, bukan tahap kota | Brief bagian 3 |
| B3 | Sumber utama dialog Bram: `data/stories/bram_dialogue_game.json`. `dialog bram/` dan `bram_dialogues.json` dibiarkan, ditandai di CATATAN | Hanya `bram_dialogue_game.json` yang dipakai game |
| B4 | Language Academy (#4) tetap ada; Junior High adalah tempat tambahan | D6 |
| B5 | ~~Posisi kampus dipertahankan dan hanya dicek kesesuaiannya~~ **Digantikan D12: kampus boleh bergeser** | Brief bagian 5 |

Default yang saya pilih sendiri di Tahap 1. **Perlu konfirmasi pemilik;** semuanya mudah diubah selama Tahap 2 belum jalan:

| No | Default | Alasan | Bila salah |
|---|---|---|---|
| K1 | Kunci level tempat (A0 sampai C1) tidak berubah oleh D5 | D5 bicara soal visibilitas kota; kunci level adalah sistem progres pemain yang berbeda dan menyentuh save | Beri tahu; berdampak ke `LEVELS` dan save |
| K2 | Harbor Market, Stasiun, Terminal, Taman Riverside masuk South Transit & Waterfront | Tabel masterplan menaruhnya di Waterfront dan Transit | Ubah kolom di PLAN 7.2 |
| K3 | Bay Clinic, City Inn, Bank, Quick Fix masuk Pasar District | Tabel masterplan menaruh semuanya di Commercial (Pasar) | Ubah kolom di PLAN 7.2 |
| K4 | Kafe, Apartemen, Iron Gym, Rumah Tetangga: Kafe ke Pasar District (D9), tiga lainnya ke West Residential | Masterplan menaruh kafe di West Residential, D9 memindahkannya | Hanya kafe yang berbeda dari masterplan, sesuai D9 |
| K5 | **Dikonfirmasi pemilik 19 Nov 2026** ("dibuat dulu aja"; detail menyusul). Junior High (#21): slug `junior_high`, level A1, distrik lama Pinggiran, kerangka tanpa interior/NPC/kosakata/dialog | Brief tidak menyebut isi; kerangka adalah bentuk paling aman, mengikuti pola ruko | Beri tahu bila harus bisa dimasuki, punya NPC (Ms. Nita? guru baru?), atau kosakata |
| K6 | Pocket Park: satu buah, di West Residential | Hanya satu kawasan hunian; brief: "satu per kawasan hunian" | Beri tahu jumlah lain |
| K7 | Ruang publik dan infrastruktur (taman tengah, spine, plaza, pocket park, promenade, bike lane, rel) tidak bernomor | Tidak punya interior, kosakata, atau level | Beri tahu bila ingin dinomori |
| K8 | `pedestrian_spine` dicatat sebagai entri tersendiri | Tahap 6 mengacunya, masterplan bagian 4 menjabarkannya, tetapi tabel Bagian 5 brief tidak mencantumkannya | — |
| K9 | PLAN.md disinkronkan dengan kondisi game: Ruby, Bu Ratna, enam dosen pengajar ditambahkan | PLAN adalah acuan tunggal, tetapi game sudah lebih maju. Tidak ada perubahan perilaku | Hapus entri bila ingin dicabut dari game (butuh keputusan terpisah) |
| K10 | Pemetaan grid ke dunia: `x_dunia = -210 + X × 4,2`, `z_dunia = -210 + Z × 4,2` (sudut barat laut grid = dunia (-210, -210); titik tengah grid (50,50) = dunia (0,0)) | Tanah dasar 420 × 420 m berpusat di (0,0) (`buildGround`), jadi grid pas mengisinya. Field di `city_layout.json`: `masterplan_meters_per_unit: 4.2`, `world_origin_nw: [-210, -210]`. Konsekuensi: Campus District (X 4-34, Z 4-41) jatuh di dunia x -193...-67, z -193...-38, sedikit lebih ke utara dari kampus sekarang (z -56...26) | Beri tahu bila ingin offset lain; ubah sebelum Tahap 2 selesai |
| K11 | Untuk Pasar District, bangunan 1.0 yang sudah ada dipindah dan, bila perlu, bangunan pengisi baru ditambah supaya blok tidak kosong; jangan mengisi semua lahan (masterplan) | Masterplan menyisakan ruang antar bangunan. Jumlah pengisi akan dipilih di Tahap 5 | Beri tahu bila ingin kota lebih padat atau lebih lengang |
| K12 | Di `city_layout.json`, `status` berarti status konten tempat (`ada`, `kerangka`, `belum`), bukan status lahan. Status lahan (`developed`, `reserved`, `green_space`, `road_reserve`, `public_facility`) masuk sebagai field terpisah `land_status` di Tahap 8 | Brief Tahap 2 dan Tahap 8 sama-sama memakai kata "status"; dipisah agar tidak bentrok | Beri tahu bila `status` dimaksudkan lain |
| K13 | `x`, `z`, `rotation`, `footprint` di `city_layout.json` adalah posisi yang dipakai game saat ini. Sampai Tahap 5 nilainya posisi 1.0 (`placement: "baseline_1_0"`); Tahap 5 menimpanya. Rotasi: yaw sisi pintu, 0 = menghadap selatan | Tahap 3 harus merender dengan posisi sama dengan 1.0, jadi berkas ini harus lebih dulu berisi posisi 1.0 | — |
| K14 | Gedung latar (14 `addBuilding` tak bernama dan 32 gedung pengisi di luar ruko) belum masuk `city_layout.json`; hanya tempat bernomor. Diputuskan di Tahap 3 saat akar gedung dibuat, karena di kota 420 m pengisi akan dibuat ulang | Brief Tahap 2: "setiap tempat di PLAN.md punya tepat satu entri" | — |
| K15 | `tools/check-city.js` ditambahkan sebagai tes ke-6 (bersama lima tes di brief bagian 2 nomor 4) | Memvalidasi city_layout terhadap PLAN.md dan baseline | — |
| K16 | Akar gedung memakai **bingkai lokal = koordinat dunia 1.0** (`baseline_pose`): kode pembangun lama tidak ditulis ulang ke koordinat relatif; hasilnya dibungkus `root` + `inner` yang digeser -pose dasar. Memindahkan gedung = ubah `x, z, rotation` di `city_layout.json`; `baseline_pose` tidak diubah | Menulis ulang ratusan koordinat literal berisiko merusak tampilan tanpa menambah kemampuan. Hasilnya diverifikasi identik dengan baseline | Bila ingin koordinat benar-benar relatif per gedung, itu pekerjaan terpisah |
| K17 | Yang ikut gedung: mesh eksterior, collider, pintu luar, titik keluar pintu, titik tiba (PLACES/RUKO), ikon peta, lampu malam terdekat, titik label dan papan kata luar ruangan (Taman), penduduk luar ruangan (`npcs` di data). **Tidak ikut** (Tahap 4-5): jalan, trotoar dan lantai plaza (`flat`), halte taksi (`TAXI_STOPS`), kantong parkir ruko di `traffic.js`, gedung latar tak bernama dan pengisi, dan kampus (data sendiri di `campus_layout.json`) | Jalan dirancang ulang di Tahap 4; kampus punya sistem sendiri | — |
| K18 | Jalan di Tahap 4 dikerjakan bertahap (disetujui pemilik): **4a** graf jalan 1.0 jadi data netral di `city_layout.json` (`road_network`), **4b** rancangan jaringan 420 m, diaktifkan per distrik di Tahap 5 | Jaringan jalan tersebar di enam struktur dan dirancang untuk kota 132 m; satu lompatan berisiko dan konflik dengan aturan "tidak ada ruas memotong footprint" selama gedung masih di posisi 1.0 | — |
| K19 | Kelas jalan dan kecepatan (data, bisa diubah): `boulevard` 9, `collector` 7, `local` 4,5 m/dtk. Jaringan 1.0: 21 ruas `collector` (7 m/dtk = kecepatan 1.0, jadi netral) dan 1 `local` (Jalan Stasiun, jalur servis). Boulevard belum dipakai sampai 4b. Lebar kelas untuk validator footprint: boulevard 14 m, collector 7 m, local 8 m; `lane_offset` boulevard 3,0 (dua lajur per arah) masih sementara | Kecepatan lama semuanya 7; menetapkan kelas 9 pada Jalan Raya akan mengubah perilaku lalu lintas yang sudah diuji | Beri tahu bila ingin kecepatan lain |
| K20 | Cakupan 4a: graf (`RN`/`RE`), kelas, kecepatan per ruas di `traffic.js`, bendera `npc_cars` (menggantikan daftar `SKIP`), validator. **Belum** di data (Tahap 4b): `ROADS` (area kendaraan), `NEW_ROADS` (aspal yang digambar), `TAXI_STOPS`, `STOP_LINES`, lampu, `BAYS` dan `TRIM` di `traffic.js`. Taksi dan mobil pemain tetap memakai `VEH.speed` (7), belum mengikuti kelas | Itu semua bergantung pada rancangan jaringan baru | — |
| K21 | **Rancangan jaringan 2.0 (4b), default Claude, perlu tinjauan:** keliling kolektor di tepi kota (Jalan Utara Z 2, Jalan Barat X 2, Jalan Timur X 98); **Avenue Tengah** (boulevard) utara-selatan di X 36; **Boulevard Utama** barat-timur di Z 73; kolektor Jalan Timur Tengah (X 65), Jalan Gerbang Kampus (Z 43), Jalan Niaga (Z 22), Jalan Pasar (X 82), Jalan Pelabuhan (Z 90,5, direvisi D13/D14/K30); lokal Jalan Akademi (Z 28), Jalan Niaga Tengah (Z 47), Jalan Hunian (X 19). 27 simpul, 38 ruas, 3,3 km, 16 blok lahan (data `road_network_2_0`; gambar: `docs/jaringan-jalan-2.0.svg`) | Mengikuti `peta-2.0-arah-desain.png` dan zona masterplan: jalan berada di celah antar zona, taman tengah dikelilingi jalan tanpa jalan di dalamnya | Beri tahu bagian yang ingin diubah; mudah diubah selama Tahap 5 belum jalan |
| K22 | Boulevard Utama di Z 73, bukan 72: koridor 14 m di Z 72 akan masuk 7 m ke taman tengah (zona berakhir di Z 72). Avenue di X 36 (bukan X 50, pusat kota) karena X 50 adalah taman tengah (D3) | Aturan D3: tanpa jalan kendaraan di taman | — |
| K23 | Avenue utara-selatan memakai kelas `boulevard` (masterplan tidak menyebut kelas khusus avenue). Hanya dua jalan boulevard: Boulevard Utama dan Avenue Tengah | Tiga kelas yang ada di brief | Beri tahu bila avenue harus `collector` |
| K24 | Stasiun dan Terminal Bus menghadap Boulevard Utama (pelataran/bays di muka); tanpa jalan akses sendiri | Jalan akses tersendiri berakhir di rel = jalan buntu | — |
| K25 | **Direvisi D13/K30:** rel di Z 84, melintang penuh X 0-100. Jalan kendaraan memotongnya lewat tiga **underpass** (Avenue Tengah, Jalan Timur Tengah, Jalan Timur): rel di atas jembatan 8,4 m, jalan turun dan naik dengan tanjakan 26 m di tiap sisi (tinggi bebas 4,5 m). Satu lintasan pejalan kaki lewat stasiun (X 50) untuk spine ke Harbor Market | Pilihan pemilik | — |
| K26 | Gerbang kampus: Jalan Gerbang Kampus (Z 43, kolektor) menggantikan jalan penghubung kampus WS-UG; simpul GM = depan gerbang | Kampus boleh bergeser (D12); letak final di Tahap 5 | — |
| K27 | Dua area belum ditetapkan masterplan (timur laut X 66-97 Z 0-24, barat daya X 4-34 Z 74-93) dikelilingi jalan dan dicatat sebagai blok `reserved` | Masterplan: jangan mengisi semua lahan | — |
| K28 | Ukuran blok: 60-116 m untuk blok permukiman/pasar; blok sisi > 110 m dicatat sebagai info (batas blok kecil ITDP), > 140 m galat; kampus, taman, dan area reserved dikecualikan. Blok terpanjang: Terminal dan Harbor Market 132 m (muka satu jalan) | Target masterplan 70-100 m tidak selalu tercapai di sisi muka | Beri tahu bila blok harus dipecah |
| K29 | Kelas `local`: 6 m (jalan lingkungan 2.0), `lane_offset` 1,4. Jalan Stasiun (1.0) mempertahankan 8 m dan 1,9 lewat penimpaan per ruas (netral) | Nilai lama berasal dari satu jalan saja | — |
| K30 | **Geometri selatan direvisi setelah mengukur rakitan gedung di game (Tahap 5):** rakitan Terminal Bus (gedung + halte + area bus) sedalam 31 m dan Harbor Market (gedung + kios) 22 m, sedangkan band stasiun/terminal di rancangan hanya 30,8 m. Perubahan: rel Z 81 → **84**, Jalan Pelabuhan Z 89 → **90,5** (tanjakan underpass 27 m), garis pantai Z 98 → **99** (promenade 97,5-99). Band stasiun/terminal 35 m; band Taman Riverside/Harbor Market 26 m | Rakitan (mesh + kanopi + bus) lebih besar daripada kotak gedungnya | Beri tahu bila Terminal boleh dirakit ulang lebih kecil |
| K31 | **Penempatan target (Tahap 5, default Claude, perlu tinjauan):** tiap gedung ditempel pada satu sisi blok dengan jarak 3 m dari koridor jalan (1,3 m untuk stasiun, terminal, Harbor Market yang rakitannya besar), menghadap jalan atau plaza; pose di `buildings[].target`. Posisi 1.0 (`x, z, rotation`) tetap sampai dunia 2.0 aktif | Aturan masterplan "jangan sebar toko; satu koridor perdagangan", relasi dari tabel masterplan, D7-D9 | Beri tahu relasi atau posisi yang ingin diubah |
| K32 | Fluent Junior High School (#21): kerangka 20 × 14 m, tinggi 8 m, muka ke selatan, pintu di tengah sisi selatan; ditempatkan di baris selatan North Academic di timur Language Academy (jarak 10 m), akses Jalan Akademi | K5 (kerangka dulu); ukuran dipilih sendiri | Beri tahu ukuran lain |
| K33 | Empat plaza tak bernomor jadi data di blok: `education_plaza` (70 × 50 m), `pocket_park` (37 × 34 m), `commercial_plaza` (28 × 35 m), `entertainment_plaza` (40 × 32 m) | Relasi "menghadap plaza"/"dekat plaza" di masterplan | — |
| K34 | Stasiun (di blok stasiun, barat jalan Timur Tengah) dan Terminal Bus (di blok terminal, timur) berada di blok berbeda yang dipisah Jalan Timur Tengah dan underpass; keduanya menghadap Boulevard Utama. "Terhubung" = jarak ≤ 40 m (19 m di rancangan) | Masterplan: terminal tenggara, terhubung stasiun | — |
| K35 | Kampus: target di tengah blok kampus, sisi selatan 6 m dari Jalan Gerbang Kampus; digeser (dx -22,8, dz -64,8) lewat `campus.target.origin_x/z`, bukan dengan mengubah `campus_layout.json`. Sisa blok kampus di utara (± 77 m) = ruang perluasan | D12; menjaga 1.0 tetap jalan | — |
| K36 | **Dunia 2.0 sebagai mode berflag (disetujui pemilik):** `?world=2` memilih dunia 2.0; tanpa parameter tetap dunia 1.0. Kode 1.0 tidak dihapus; ia dibungkus `if (!WORLD2)` atau cabang `WORLD2 ?`. Menjadikan 2.0 bawaan dan menghapus kode 1.0 = langkah terpisah setelah pemilik menyetujui | Game 1.0 tetap jalan dan teruji selama pengerjaan | — |
| K37 | Yang dibangun di dunia 2.0: lahan blok, plaza, laut, promenade, penanda rel (abu-abu; rel dan underpass nyata di Tahap 6), aspal dari graf (ruas, persegi simpul, garis tengah, median boulevard, zebra di simpang), lampu dan pohon di tepi jalan (menghindari gedung, plaza, kampus, simpul), halte taksi di lajur tepi, 12 mobil NPC dan lampu lalu lintas otomatis di simpang, Junior High (kerangka). **Tidak dibangun:** gedung latar dan pengisi (K14: blok terlihat lengang), kantong parkir ruko, mobil parkir pemain, pejalan kaki, keramaian di depan kafe | Cukup untuk menguji tata ruang dan alur permainan; isi kota menyusul | Beri tahu bila pengisi atau pejalan kaki harus ada sebelum 2.0 jadi bawaan |
| K38 | Halte taksi dunia 2.0: tiang di sisi trotoar (setengah lebar jalan + 1 m), taksi berhenti di lajur tepi (setengah lebar − 1,8 m) supaya tiang ≤ 3 m dari taksi (batas naik 4,2 m) juga di boulevard 14 m. Awalnya taksi berhenti di lajur lalu lintas dan tiang di boulevard berjarak 5 m: terdeteksi oleh `test-world2` | Cacat nyata yang ditemukan uji | — |
| K39 | Kamera bayangan matahari mengikuti pemain (dipatok per 8 m) di dunia 2.0, jarak pandang tetap (kabut 50-150 m, kamera far 200 m); belum diukur FPS (T7) | Peta 420 m; bayangan ± 90 m dari pusat tidak cukup | — |
| K40 | Pada awal permainan pemain berdiri di depan pintu Apartemen baru; zona pengumuman stasiun = jejak stasiun ± 2 m | Posisi 1.0 tidak berlaku | — |

## 3. Pertanyaan terbuka (belum diputuskan, tidak saya tebak)

| No | Pertanyaan | Kapan dibutuhkan |
|---|---|---|
| T1 | ~~Pemetaan grid ke dunia~~ **TERJAWAB 19 Nov 2026: kota diperluas ke 420 m (D10).** Sisa: titik asal dan offset memakai default K10, belum dikonfirmasi | Tahap 2 |
| T2 | ~~Ruko jadi gedung bernama?~~ **TERJAWAB 19 Nov 2026: ya, dikerjakan dengan baik (D11).** | Tahap 3 |
| T3 | Tinggi Skyline Tower: sekarang 13 m (± 4 lantai), masterplan 8-12 lantai (± 24-36 m). Bayangan dan jarak pandang kamera (far 150, fog 50-150) mungkin perlu disesuaikan | Tahap 5 |
| T4 | **TERJAWAB 19 Nov 2026: kampus boleh bergeser (D12).** Pertanyaan semula: posisi kampus (x -146...-72, z -56...26) versus Campus District menurut K10 (x -193...-67, z -193...-38). Brief B5 meminta posisi kampus dipertahankan, sedangkan masterplan menaruhnya di barat laut. Apakah kampus tetap di tempatnya (dan batas Campus District disesuaikan) atau bergeser ± 100 m ke utara dan ± 20 m ke barat (selisih titik tengah)? Menggeser kampus menyentuh `campus_layout.json` dan data taksi | Tahap 5 |
| T5 | Nasib Ruby, Daniel, Ms. Reyes, Mr. Okafor yang berdiri di luar ruangan, bukan di interior tempatnya. Dibiarkan (kondisi 1.0) kecuali ada keputusan | Tahap 7 |
| T6 | (Tahap 3: interior dan lantai 2 tidak pernah ikut bergerak; mereka ruang teleport di koordinat jauh. Sisa pertanyaan: apakah Junior High perlu lantai 2) Apakah lantai 2 Language Academy dan gedung jurusan ikut berpindah bersama gedungnya (secara teknis ya, karena interior di koordinat jauh), dan apakah Junior High perlu lantai 2 | Tahap 3 |
| T7 | **Kinerja di kota 420 m.** Kamera far 150 m, kabut 50-150 m, bayangan matahari hanya ± 90 m dari pusat, lampu jalan dan lalu lintas (12 mobil, jaringan jalan) dirancang untuk kota ± 130 m. Pada 420 m, gedung di tepi akan tak berbayang, kabut mungkin terlihat aneh, jumlah draw call (± 970 di lapangan) naik. Perlu ditinjau, mungkin pemangkasan jarak pandang atau bayangan mengikuti pemain | Tahap 4-5, ukur sebelum dan sesudah |
| T8 | Kecepatan taksi dan mobil pemain mengikuti kelas jalan? Saat ini tetap 7 m/dtk di semua jalan | Tahap 4b |
| T9 | ~~Aktifkan per distrik atau sekaligus?~~ **TERJAWAB (D15): sekaligus.** Sisa: `traffic.js` dan data jalan kendaraan harus data-driven sebelum aktif | Tahap 5 |
| T10 | ~~Kedalaman Taman Riverside / Harbor Market~~ **TERJAWAB (D14): garis pantai digeser ke Z 99 (K30).** | Tahap 5-6 |
| T11 | Tinggi Skyline Tower (T3) belum diubah: masterplan 8-12 lantai (24-36 m), sekarang 13 m. Perlu diputuskan sebelum atau sesudah dunia aktif; bayangan dan jarak pandang (T7) ikut terpengaruh | Setelah aktivasi |
| T12 | **Sisa Tahap 5 (aktivasi dunia 2.0, D15):** infrastruktur data-driven (`traffic.js` BAYS/TRIM, area kendaraan, aspal, halte taksi, lampu, pejalan kaki), peta 420 m, kamera/kabut/bayangan (T7), gedung latar/pengisi dibuat ulang (K14), menerapkan `target` ke akar gedung dan kampus, lalu uji per distrik. Direncanakan sebagai mode dunia berflag yang dibangun berdampingan dengan dunia 1.0 supaya game tetap jalan; baru jadi bawaan setelah semua uji lolos | Tahap 5 berikutnya |
| T13 | **Sisa untuk menjadikan dunia 2.0 bawaan:** (a) pengisi dan pejalan kaki di blok (K14, K37), (b) kantong parkir ruko di jalan komersial baru, (c) rel, jembatan, dan underpass nyata (Tahap 6), (d) ukur FPS dan jarak pandang (T7), (e) tinggi Skyline Tower (T11), (f) hapus kode 1.0 dan data basi setelah disetujui, (g) tinjauan visual pemilik di game | Sebelum beralih bawaan |

## 4. Selisih brief v4 dengan repo yang ditemukan

Dicatat di `docs/CATATAN.md` (entri Tahap 0). Singkatnya:
- Brief bagian 2 aturan 4 mengasumsikan lima tes siap jalan. Tiga sudah rusak oleh reorganisasi folder dan sudah diperbaiki (commit `13506c8`); `test-kampus.js` adalah tes browser, bukan Node.
- Brief bagian 4 menyebut save lewat `SAVE_KEY` dan "tidak ada format terpisah". Benar, tetapi versi save sebenarnya **v5**.
- Brief bagian 7 Tahap 3 mengasumsikan pintu, papan, dan NPC memakai koordinat dunia. Interior berada di koordinat jauh, jadi hanya kotak gedung, pintu luar, titik tiba, halte, dan 11 NPC luar ruangan yang terikat posisi kota.
- `index.html` masih memuat 15 URL data basi (404, jatuh ke salinan tertanam). Diusulkan diperbaiki di awal Tahap 3.

## 5. Riwayat

| Tanggal | Perubahan |
|---|---|
| 2026-11-19 | Dibuat di Tahap 1. D1-D9 dari brief v4. Default B1-B5 dari brief, K1-K9 dari Claude. Pertanyaan T1-T6 terbuka |
| 2026-11-19 | Tahap 4b: rancangan jaringan 420 m (K21-K29) dan pertanyaan T9-T10; kelas local menjadi 6 m (K29) |
| 2026-11-19 | Pemilik menjawab T1 (kota diperluas ke 420 m, D10) dan T2 (ruko jadi gedung bernama, D11). Ditambah default K10-K11 dan pertanyaan T7 (kinerja 420 m); T4 diperjelas |
| 2026-11-19 | Tahap 2: pemilik menjawab T4 (kampus boleh bergeser, D12) dan mengonfirmasi K5 (Junior High dibuat dulu sebagai kerangka). Ditambah K12-K15 (arti `status`, arti x/z, gedung latar ditunda, check-city) |
