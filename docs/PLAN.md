# PLAN.md â€” Lingo District / Fluent City
Dokumen acuan tunggal. Jika sebuah tempat, NPC, atau objek tidak tercantum di sini, berarti belum ada di game. Setiap sesi Claude Code/Fable membaca file ini sebelum bekerja, bersama CATATAN.md (status build terbaru).

**Jangan edit daftar ini dari chat atau dari dalam kode.** Edit di sini dulu, baru minta model mengerjakan sesuai perubahan.

---

## 1. Ringkasan

- Total tempat bernomor: **21** (11 awal + 9 ruko baru, ditambahkan Nov 2026, + Fluent Junior High School untuk 2.0, lihat bagian 7). Kampus, ruang publik, dan infrastruktur 2.0 tidak bernomor.
- Total kosakata: **550 kata** aktif (11 tempat Ã— 50); 9 ruko baru **kerangka dulu**, kosakata menyusul
- Ruko baru: interior + objek anchor sudah ada di game, vocab.json diisi bertahap per 3 tempat
- Setiap tempat punya **interior** yang bisa dimasuki (mekanik dari bagian 04 PDF: E di pintu â†’ fade 0,4 detik â†’ muncul di dalam)
- Sumber kosakata: `vocab.json` (lihat bagian 3)
- Sumber dialog: `dialog.json` per tempat (ditulis bertahap per fase; `dialog_seed.json` adalah contoh gaya/template)

---

## 2. Daftar tempat (21)

| # | Tempat | Distrik | Level buka | Status | Fase build |
|---|---|---|---|---|---|
| 1 | Apartemen | Pinggiran | A0 | Ada (Fase 1) | â€” |
| 2 | Kafe Blue Heron | Pusat | A1 | Ada (Fase 1) | â€” |
| 3 | Pasar Harbor Market | Pusat | A1 | Ada (Fase 1) | â€” |
| 4 | Sekolah Language Academy | Pinggiran | A1 | Ada | 2b |
| 5 | Stasiun Fluent Central | Pusat | A2 | Ada | 2a |
| 6 | Terminal Bus | Pinggiran | A2 | Ada | 2a |
| 7 | Taman Riverside | Pinggiran | A2 | Ada | 2a |
| 8 | Klinik Bay Clinic | Pinggiran | B1 | Ada | 2b |
| 9 | Perpustakaan | Pusat | B2 | Ada | 3a |
| 10 | Kantor Skyline Tower | Pusat | C1 | Ada | 3a |
| 11 | Bank | Pusat | B1 | Ada | 2d |
| 12 | Minimarket "FreshMart" | Pusat | A1 | Kerangka | 3f |
| 13 | Rumah Tetangga (Pak Budi) | Pinggiran | A1 | Kerangka | 3f |
| 14 | Restoran "Noodle House" | Pusat | A1 | Kerangka | 3f |
| 15 | Kantor Pos | Pusat | A2 | Kerangka | 3g |
| 16 | Salon "Fresh Cut" | Pinggiran | A2 | Kerangka | 3g |
| 17 | Hotel "City Inn" | Pusat | B1 | Kerangka | 3g |
| 18 | Bengkel & SPBU "Quick Fix" | Pinggiran | A2 | Kerangka | 3h |
| 19 | Bioskop "Star Cinema" | Pusat | B1 | Kerangka | 3h |
| 20 | Gym "Iron Gym" | Pinggiran | A2 | Kerangka | 3h |
| 21 | Fluent Junior High School | Pinggiran | A1 | Belum (2.0) | 2.0 Tahap 5 |

Catatan #21: tempat baru untuk 2.0 (D6), bukan pengganti nama Language Academy (#4). Letak, status, dan default di bagian 7. Kolom "Status" dan "Fase build" di atas adalah status konten game; kolom "Distrik" memakai dua distrik lama (Pusat/Pinggiran). Distrik masterplan 2.0 per tempat ada di bagian 7.2.

Catatan ruko baru (12â€“20): "Kerangka" artinya bangunan bisa dimasuki, ada objek di dalam, papan kata menampilkan "Coming soon â€” kosakata akan segera hadir", NPC ada tapi belum punya dialog (hanya sapaan). Kosakata dan dialog diisi bertahap: 3f (12â€“14), 3g (15â€“17), 3h (18â€“20).

NPC ruko baru (sementara, bisa diubah):
- Minimarket: Pak Roni (kasir)
- Rumah Tetangga: Bu Sari (tuan rumah)
- Restoran: Chef Lina (pelayan merangkap koki)
- Kantor Pos: Pak Yusuf (pegawai pos)
- Salon: Kak Rima (penata rambut)
- Hotel: Mr. James (resepsionis)
- Bengkel: Mas Budi (montir)
- Bioskop: Dina (kasir tiket) â€” nama sementara, berbeda dari Ms. Dina Bank
- Gym: Coach Ari (pelatih)

Catatan: "Ada" berarti bangunan luar dan NPC sudah ada di `index.html`; interior dengan objek berlabel kosakata (bagian 3 di bawah) **belum dibuat untuk tempat manapun** â€” ini pekerjaan baru (lihat Fase 3c pada bagian 5).

NPC per tempat (nama final):
- Apartemen: Naufal, Ai, Jodi (tetangga/penjaga lobi), Ruby (tetangga; ada di game sejak Fase 1, salah satu dari tiga penduduk awal; ditambahkan ke PLAN 19 Nov 2026 agar sinkron)
- Kafe: Maya (barista), Bram (financial coach). **Bram pindah dari Harbor Market ke Blue Heron CafÃ© (D8, 2.0).** **Dikerjakan di Tahap 7:** Bram duduk di Money Corner di sudut tenggara interior kafe; interior Harbor Market tidak lagi punya meja Bram.
- Pasar: Mr. Okafor, Kiki (menggantikan Azwa), Ojak, Adam, Hayat. (Bram, financial coach, ditambahkan di sini lewat chat 16 Nov 2026, lihat karakter-bram-financial-coach.md; per D8 dipindah ke Kafe (Tahap 7), lihat baris Kafe.)
- Sekolah: Ms. Nita (guru), Bu Ratna (tutor Jejak English, lantai 2; ada di game, ditambahkan ke PLAN 19 Nov 2026 agar sinkron)
- Fluent Junior High School (#21): belum ada NPC (kerangka, bagian 7.3)
- Stasiun: Daniel (loket)
- Terminal: Ms. Reyes (informasi)
- Taman: Sam (musisi), Afwa (pengunjung), Azwa (pengunjung) â€” Afwa dan Azwa pindah ke taman (keputusan final)
- Klinik: Tria (resepsionis), dr. Brian
- Perpustakaan: Jordan (pustakawan)
- Kantor: Mr. Whitfield (manajer)
- Bank: Ms. Dina (teller). Nama ini sementara, perlu dikonfirmasi.
- Jalan (bukan tempat): Pak Hadi (sopir taksi), ditambahkan di Fase 2c. Dialog taksi hanya memakai kata yang sudah ada di vocab.json (misalnya "turn left", "straight ahead", "how far", "fare", "destination").

---

## 2b. Kawasan kampus (baru, Nov 2026)

Kawasan kampus di sisi barat peta Fluent City. Bukan tempat bernomor (tidak masuk daftar 21 tempat). Nama kerja: **Fluent University** (fiksi, bisa diganti). Spec lengkap: `fase-kampus-tahap1.md`.

| Elemen | Status (Tahap 2 selesai, 17 Nov 2026) |
|---|---|
| Gerbang Fluent University, jalan utama kampus | Dibangun, bisa dilalui. Tujuan taksi "Fluent University (gerbang)" |
| Plaza utama, lapangan utama, taman tengah, parkir | Dekoratif, tidak bisa dimasuki |
| Rektorat | **Bisa dimasuki (E).** Ruang Rektor, Ruang Wakil Rektor, Ruang Rapat, lobi |
| Enam gedung jurusan: Komunikasi, Psikologi, Antropologi (barat); Ekonomi, Ilmu Budaya, Filsafat (timur) | **Bisa dimasuki (E).** Ruang kelas (10 benda berlabel) + ruang dosen (meja + dosen) |

**Status Tahap 2: selesai dan teruji** (hasil uji: `KAMPUS_TEST.md`).
- Tujuh gedung bisa dimasuki dengan E. Nama gedung ada di papan depan, peta penuh, dan minimap.
- Masing-masing gedung punya 10 benda berlabel (kata, arti, contoh) dan papan kata 50 kata.
- Papan penghormatan dipasang di depan setiap gedung dan di dinding dalam dekat pintu, dan bisa dibaca dengan E.
- Ada 8 NPC kampus dengan dialog intro. Pilihan best/ok/rude memakai sistem relasi yang sama dengan NPC lain.

**Keputusan final (prompt kampus penuh, 17 Nov 2026):**
- Tujuh bangunan bisa dimasuki: enam jurusan dan Rektorat.
- Gerbang, jalan, plaza, lapangan, taman, dan parkir hanya dekoratif.
- Barat: Komunikasi, Psikologi, Antropologi. Timur: Ekonomi, Ilmu Budaya, Filsafat.
- Rektorat satu gedung, berisi Ruang Rektor dan Ruang Wakil Rektor.
- Tokoh nasional hanya muncul di papan penghormatan, tanpa NPC atau dialog.
- Satu dosen per gedung.
- Gerbang menjadi tujuan taksi "Fluent University (gerbang)".

**Pilihan untuk hal yang tidak tercantum di prompt:**
- **Kunci tempat:** sama dengan `place` di vocab.json: `faculty_communication`, `faculty_psychology`, `faculty_anthropology`, `faculty_economics`, `faculty_cultural_studies`, `faculty_philosophy`, `rectorate`. Papan kata, label benda, dan misi dialog membaca tempat yang sama.
- **Bukan tempat bernomor:** kampus tetap di luar daftar tempat bernomor (dulu 20, kini 21 dengan Fluent Junior High School), jadi pintunya tanpa kunci level. Kampus tidak dihitung "sudah dikunjungi" dan tidak dipakai misi harian. Gedung kampus dipanggil "Gedung Komunikasi", "Rektorat", dan seterusnya di buku catatan.
- **Anchor ganda:** `whiteboard_01`, `bookshelf_01`, `certificate_frame_01`, dan `water_dispenser_01` juga dipakai sekolah dan kantor.
  - Label dicari per tempat dulu (`tempat|anchor`).
  - Di sekolah dan kantor, kata lama tetap dipakai. Di kampus, kata kampus yang dipakai.
  - Entri vocab tidak ada yang diubah.
- **50 kata per gedung:** 10 kata terbuka lewat benda berlabel, dan semua 50 kata lewat papan kata di dalam gedung. Pola ini sama dengan kafe dan perpustakaan.
- **Teks papan penghormatan:** sama persis dengan tabel bagian 1 `kampus_dosen_dan_papan_penghormatan.md`, disimpan di `campus_layout.json` (`honor`).
  - Kalimat "Masih hidup per 2026, jadi jangan tulis "wafat"." pada baris Emil Salim adalah catatan penulis, jadi tidak ditulis di papan.
  - "Tidak dinyatakan sebagai rektor." pada baris Daoed Joesoef tetap ditulis, karena ada di kolom keterangan.
- **Letak papan penghormatan dalam:** Rektorat juga memakai dinding lobi dekat pintu utama (bukan di depan Ruang Rektor), mengikuti aturan "di dinding dalam dekat pintu".
- **Tata letak:**
  - **Ruang jurusan:** 20 Ã— 12 m.
    - Kelas di barat. Ruang dosen di timur, dipisah sekat dengan bukaan di selatan.
    - Benda di dinding utara, dinding barat, dan empat meja di tengah.
    - Papan kata di dinding barat. Papan penghormatan di dinding selatan, dekat pintu.
  - **Rektorat:** 24 Ã— 14 m.
    - Ruang Rektor di barat laut: meja rektor, stempel, kursi kulit, bendera, bingkai sertifikat, dan Prof. Hendrik Santoso di belakang meja.
    - Ruang Rapat di tengah: meja rapat, sofa tamu, spanduk, dispenser.
    - Ruang Wakil Rektor di timur laut: meja, baki dokumen, rak, dan Dr. Ayu Lestari.
    - Lobi di selatan.
  - **Posisi ruang dalam:** x 1400â€“1760, setelah ruko.
- **Tampilan NPC:** pembuat karakter yang sama, nama dari profil. Jenis suara dipilih menurut nama: Hendrik, Reza, Teguh, Arman pria; Ayu, Nadia, Yuliana, Sekar wanita.

---

## 3. Spesifikasi interior (per tempat)

Format tiap tempat: deskripsi ruangan singkat, lalu daftar **objek interior** yang bisa didekati dan diberi label kosakata (mekanik sama seperti bench/lamp/bicycle di Fase 0). Setiap objek merujuk ke satu entri `"type": "object"` di `vocab.json` lewat field `object_anchor`.

Target 8â€“12 objek berlabel per tempat. Sisa kosakata (sampai 50) adalah kata/frasa konteks (tindakan, sifat, ungkapan) yang muncul lewat dialog, papan, atau pengumuman â€” tidak harus berupa objek fisik yang diklik.

### 3.1 Apartemen (A0)
Ruang tamu kecil menyatu dengan dapur, satu kamar tidur di belakang.
Objek: bed, pillow, blanket, closet, mirror, lamp, kitchen, fridge, table, chair, mailbox, photo frame

### 3.2 Kafe Blue Heron (A1)
Ruang kafe dengan meja bar di depan, beberapa meja duduk, etalase kue di samping kasir.
Objek (9, sesuai `type: object` di vocab.json; anchor: menu_01, counter_01, mug_01, straw_01, napkin_01, bakery_case_01, tray_01, cashier_01, window_seat_01): menu, counter, mug, straw, napkin, bakery case, tray, cashier, window seat. Wifi sign dipasang sebagai dekorasi tanpa label. Papan menu di dinding menampilkan seluruh 50 kata kafe (9 objek + 41 phrase) sebagai daftar yang bisa dibuka dengan E.

### 3.3 Pasar Harbor Market (A1)
Lorong pasar terbuka dengan beberapa kios: buah, sayur, ikan/daging, pakaian.
Objek: basket, scale, price tag, stall, fruit crate, vegetable crate, fish counter, clothing rack, cash box, plastic bag

**Bram's Money Corner** (ditambahkan lewat chat 16 Nov 2026; **per D8 pindah ke interior Blue Heron CafÃ© di Tahap 7 brief 2.0; selesai**: meja kecil di sudut tenggara kafe, 3 m di sebelah pintu, NPC Bram (financial coach). Isi percakapan bukan kosakata vocab.json, melainkan 50 dialog cerita dari `karakter-bram-financial-coach.md` â†’ `bram_dialogues.json`, ditampilkan sebagai panel baca dua bahasa (lihat `bram-dialog-loader.js`), bukan mesin dialog pilihan/rating seperti NPC lain. Tidak menambah kata baru ke vocab.json.

### 3.4 Sekolah Language Academy (A1)
Satu ruang kelas dengan papan tulis di depan, meja murid berjajar, rak buku kecil di pojok.
Objek: whiteboard, marker, desk, notebook, textbook, bookshelf, clock, bell, bulletin board, certificate frame

### 3.5 Stasiun Fluent Central (A2)
Lobi stasiun dengan loket tiket, papan jadwal besar, pintu menuju peron.
Objek: ticket counter, ticket machine, schedule board, platform sign, waiting bench, luggage rack, map, information desk, exit sign, clock

### 3.6 Terminal Bus (A2)
Ruang tunggu terbuka dengan beberapa jalur keberangkatan dan papan rute.
Objek: route map, bay sign, ticket window, waiting bench, luggage rack, priority seat sign, information board, bus model/diorama, clock, trash bin

### 3.7 Taman Riverside (A2)
Area terbuka di luar ruangan (tidak ada interior tertutup) â€” anggap "interior" = area taman itu sendiri.
Objek: bench, fountain, pond, playground swing, bike rack, picnic table, flower bed, street lamp, signboard, trash bin

### 3.8 Klinik Bay Clinic (B1)
Ruang tunggu kecil di depan, satu ruang periksa di belakang.
Objek: reception desk, waiting chairs, form rack, blood pressure monitor, examination bed, medicine cabinet, scale (weight), eye chart, hand sanitizer station, appointment board

### 3.9 Perpustakaan (B2)
Ruang baca dengan rak buku tinggi, meja baca panjang, meja petugas di depan.
Objek: bookshelf, library card machine, reading table, return slot, catalog computer, magazine rack, dictionary stand, quiet sign, study lamp, bookmark display

### 3.11 Bank (B1)
Lobi bank dengan loket teller di depan, mesin ATM di dinding samping, dan area tunggu dengan kursi empuk. Pintu pengaman di pintu masuk. Ruang brankas di belakang loket, terlihat dari lobi.
Objek (10, sesuai `type: object` di vocab.json; anchor: teller_counter_01, atm_machine_01, deposit_slip_01, queue_ticket_machine_01, armchair_01, safe_01, security_gate_01, brochure_rack_01, exchange_board_01, passbook_printer_01): teller, ATM, deposit slip, queue ticket, armchair, safe, security gate, brochure rack, exchange rate board, passbook.
Papan kata menampilkan 50 kata place = "bank".

### 3.12 Minimarket "FreshMart" (A1) â€” KERANGKA
Minimarket kecil: rak produk berjajar, kasir di depan, lemari pendingin di belakang.
Objek anchor (10): shelf_01, cashier_02, fridge_case_01, basket_02, receipt_02, price_tag_02, barcode_scanner_01, bag_rack_01, promo_sign_01, card_reader_01
Papan kata: "Coming soon" sampai vocab diisi.

### 3.13 Rumah Tetangga (A1) â€” KERANGKA
Ruang tamu sederhana, dapur kecil terlihat dari tamu.
Objek anchor (10): sofa_01, coffee_table_01, tv_01, photo_wall_01, curtain_01, flower_vase_01, bookcase_02, door_mat_01, fan_01, wall_clock_02
Papan kata: "Coming soon".

### 3.14 Restoran "Noodle House" (A1) â€” KERANGKA
Ruang makan dengan meja-meja, dapur terbuka di belakang, papan menu di dinding.
Objek anchor (10): dining_table_01, chopsticks_01, bowl_01, menu_board_02, pot_01, apron_01, napkin_02, condiment_rack_01, order_pad_01, takeaway_box_01
Papan kata: "Coming soon".

### 3.15 Kantor Pos (A2) â€” KERANGKA
Loket di depan, rak paket di belakang, mesin timbang di loket.
Objek anchor (10): counter_03, parcel_shelf_01, scale_02, stamp_machine_01, envelope_rack_01, mailbox_02, tracking_screen_01, priority_sign_01, postcard_display_01, pen_holder_01
Papan kata: "Coming soon".

### 3.16 Salon "Fresh Cut" (A2) â€” KERANGKA
Kursi salon di depan cermin besar, meja peralatan di samping.
Objek anchor (10): salon_chair_01, mirror_02, hair_dryer_01, scissors_case_01, comb_rack_01, shampoo_shelf_01, cape_hook_01, appointment_board_02, tip_jar_01, hair_color_chart_01
Papan kata: "Coming soon".

### 3.17 Hotel "City Inn" (B1) â€” KERANGKA
Lobi hotel dengan meja resepsionis, sofa tunggu, kunci kamar di belakang loket.
Objek anchor (10): front_desk_01, key_rack_01, lobby_sofa_01, luggage_cart_01, elevator_01, brochure_stand_02, check_in_form_01, wifi_sign_02, newspaper_rack_01, bell_desk_01
Papan kata: "Coming soon".

### 3.18 Bengkel & SPBU "Quick Fix" (A2) â€” KERANGKA
Area servis dengan lift mobil, meja kasir, pompa bensin terlihat dari kaca.
Objek anchor (10): car_lift_01, tool_cabinet_01, oil_rack_01, tire_stack_01, invoice_board_01, air_pump_01, gas_pump_01, wrench_01, mechanic_uniform_01, service_schedule_01
Papan kata: "Coming soon".

### 3.19 Bioskop "Star Cinema" (B1) â€” KERANGKA
Lobi bioskop dengan loket tiket, etalase popcorn, pintu masuk ke studio.
Objek anchor (10): ticket_counter_02, popcorn_stand_01, movie_poster_01, screen_door_01, seat_map_01, soda_dispenser_01, candy_shelf_01, now_showing_board_01, loyalty_card_01, studio_sign_01
Papan kata: "Coming soon".

### 3.20 Gym "Iron Gym" (A2) â€” KERANGKA
Ruang gym dengan alat angkat beban, treadmill, cermin di seluruh dinding.
Objek anchor (10): treadmill_01, dumbbell_rack_01, barbell_01, bench_press_01, locker_01, water_fountain_01, towel_rack_01, membership_desk_01, training_poster_01, mat_stack_01
Papan kata: "Coming soon".

---

### 3.10 Kantor Skyline Tower (C1)
Lobi modern dengan resepsionis, satu ruang rapat kaca, area tunggu wawancara.
Objek: reception desk, meeting room door, business card tray, visitor badge, elevator panel, waiting sofa, water dispenser, notice board, clock, presentation screen

---

## 4. Format data

### 4.1 `vocab.json`
```json
{
  "id": "cafe_014",
  "place": "cafe",
  "word": "counter",
  "pos": "noun",
  "meaning_id": "meja kasir/bar",
  "example_en": "Please pay at the counter.",
  "example_id": "Silakan bayar di meja kasir.",
  "level": "A1",
  "type": "object",
  "object_anchor": "counter_01"
}
```
`type` adalah `"object"` (ada benda fisik untuk diklik di interior) atau `"phrase"` (kata/ungkapan konteks, tanpa objek fisik). `place` memakai slug: apartment, cafe, market, school, station, terminal, park, clinic, library, office, bank, minimart, neighbor_house, restaurant, post_office, salon, hotel, garage, cinema, gym, junior_high (2.0, kerangka, belum ada kosakata).

### 4.2 `dialog_seed.json`
Satu contoh percakapan lengkap per tempat, dengan struktur sama seperti bagian 06 PDF (node, choices, rating ok/best/rude, feedback, new_words merujuk ke id di vocab.json). Dipakai sebagai acuan gaya saat menulis percakapan lain di setiap fase build â€” bukan pengganti seluruh dialog.json.

Dialog 9 ruko baru (penjaga toko dan pegawai, dengan field `accept` di pilihan best/ok) ada di `dialog_ruko.json`, satu dialog per tempat, 3 node per dialog. Dialog 11 tempat awal di `dialog_seed.json` belum punya field `accept`.

---

## 5. Urutan pembangunan yang disepakati

Urutan ini berlaku mulai Nov 2026. Setiap langkah punya file prompt di folder prompts/.

1. Fase 2a dan 2b (stasiun, terminal, taman, sekolah, klinik, misi harian, fast travel): dikerjakan lebih dulu. Prompt: di sesi sebelumnya.
2. Fase 3c: sistem interior generik, dipilot di Kafe (masuk/keluar, label objek, papan menu 50 kata). Selesai.
3. Fase 3d: sistem interior dan papan kata ke 7 tempat (Apartemen, Pasar, Sekolah, Stasiun, Terminal, Taman, Klinik). Prompt: prompts/fase-3d.md.
4. Fase 3a: Perpustakaan dan Kantor, cerita pendek, simulasi wawancara, dan audio. Prompt: prompts/fase-3a.md.
5. Fase 2c: taksi (Pak Hadi), mobil pribadi, dan lalu lintas sederhana. Prompt: prompts/fase-2c.md. Dikerjakan setelah 3a, karena lokasi harus final.
5b. Fase 2d: perluasan peta kota (2 sampai 3 kali lebih luas, jaringan jalan lebih banyak, distrik pengisi), plus Bank (tempat ke-11, interior dan 50 kata). Prompt: prompts/fase-2d.md. **SELESAI.**
6. Fase 3e (suara Tahap 1): tombol Bicara, SpeechRecognition, field accept di dialog. **Model: Fable.** Prompt: prompts/fase-3e-suara.md.
7. Fase 3f (kerangka ruko batch 1 â€” Minimarket, Rumah Tetangga, Restoran): interior + NPC sapaan + papan kata "Coming soon", tanpa vocab. **Model: Opus.** Prompt: prompts/fase-3f-ruko.md (belum dibuat).
8. Fase 3g (kerangka ruko batch 2 â€” Kantor Pos, Salon, Hotel): sama seperti 3f. **Model: Opus.** Prompt: prompts/fase-3g-ruko.md (belum dibuat).
9. Fase 3h (kerangka ruko batch 3 â€” Bengkel, Bioskop, Gym): sama seperti 3f. **Model: Opus.** Prompt: prompts/fase-3h-ruko.md (belum dibuat).
10. Fase 4f/4g/4h (isi kosakata 9 ruko): vocab.json + dialog diisi bertahap per batch. **Model: Sonnet/Opus.** Belum ada prompt â€” dikerjakan setelah kerangka selesai.
11. Fase Peta dan Taksi: minimap (pojok layar), peta penuh (tombol M, semua 20 tempat), dan taksi bisa ke semua tempat (bukan hanya tiga tempat lain). Prompt: prompts/fase-peta-taksi.md. **Model: Opus.** Dikerjakan setelah 3f-v2, 3g-v2, dan 3h-v2.
11b. Kawasan kampus Tahap 1: kerangka Fluent University (gerbang, jalan, rektorat, lapangan, taman, parkir, 6 gedung terkunci). Prompt: `fase-kampus-tahap1.md`. Model: Opus. **Selesai.**
11c. Kawasan kampus Tahap 2: tujuh gedung bisa dimasuki, 350 kata, papan penghormatan, 8 NPC intro. Prompt: kampus penuh (chat 17 Nov 2026). **Selesai dan teruji** (`KAMPUS_TEST.md`).
12. Mode AI bebas: ditunda. Belum ada prompt.

Aturan: jika ada yang bertentangan dengan PDF konsep lama, PLAN.md yang berlaku.

---

## 6. Yang masih perlu diputuskan

Sudah diputuskan (Nov 2026):
- Afwa dan Azwa pindah ke Taman. Kiki pindah ke Pasar menggantikan Azwa. Kafe hanya berisi Maya.
- 50 kata per tempat: final.
- Pemeriksa bahasa Inggris: pemilik proyek (Naufal) sendiri.
- Sembilan kata yang muncul di lebih dari satu tempat (misalnya "clock", "exact change", "bookshelf"): dibiarkan.

Masih terbuka:
- Setelah Fase 3c pilot, perlu dicek apakah ada tempat yang ingin ditambah/dikurangi katanya.

Kampus, diputuskan 17 Nov 2026 (lihat 2b):
- Enam gedung jurusan: Ekonomi tetap di sisi timur.
- Penghubung ke kota: jalan kaki atau berkendara ke gerbang, plus taksi "Fluent University (gerbang)".
- Rektorat bisa dimasuki.

Masih terbuka (kampus):
- Nama universitas: "Fluent University" masih nama kerja.
- Dialog topik dan deep kampus: sudah dibuat untuk enam dosen (23 Nov 2026), tiga per dosen (topik_1 relasi 1, topik_2 relasi 2, deep relasi 3). Lihat 2c.
- Fakta papan penghormatan perlu dicek ulang ke sumber resmi sebelum rilis, sesuai catatan di `kampus_dosen_dan_papan_penghormatan.md` bagian 5.

## 2c. NPC kampus dan papan penghormatan (17 Nov 2026)
- Rektor Prof. Hendrik Santoso, Wakil Rektor Dr. Ayu Lestari, dan enam dosen fiktif (satu per gedung). Profil: `npc_kampus_profiles.json`. Dialog intro: `npc_kampus_dialog_intro.json`.
- Tokoh nasional hanya dipakai sebagai papan penghormatan gedung dengan keterangan singkat. Detail di `kampus_dosen_dan_papan_penghormatan.md`. Tokoh nyata tidak punya NPC atau dialog.
- Kosakata 350 entri ada di `campus_vocab_rectorate.json` dan `campus_vocab_faculty_*.json`.
- Sudah dibangun (17 Nov 2026):
  - Kedelapan NPC berdiri di gedungnya.
  - Intro dimuat lewat mesin NPC pilot (sumber ke-7 di `NPC_SOURCES`).
  - Papan penghormatan berupa objek yang bisa dibaca dengan E, di luar dan di dalam tiap gedung.
- Dialog topik dan deep (23 Nov 2026): 18 dialog, tiga per dosen, ditambahkan ke `npc_kampus_dialog_intro.json`. Riset dan sumber: Project `claude/riset-keilmuan-dosen.md`. Di game, E pada dosen setelah perkenalan membuka menu pembahasan seperti Bram (panel #bram): topik terkunci sesuai relasi, topik yang sudah dibahas bisa diulang. Pengajar lantai 2 memakai menu yang sama tanpa perkenalan; untuk sekarang masing-masing baru punya satu kelas.
- **Sinkronisasi 19 Nov 2026 (sudah ada di game, belum tercatat di sini):** enam dosen pengajar, satu per jurusan (`pengajar_komunikasi_dimas`, `pengajar_psikologi_rina`, `pengajar_antropologi_galih`, `pengajar_ekonomi_citra`, `pengajar_budaya_bayu`, `pengajar_filsafat_laras`), berdiri di lantai 2 gedung jurusan. Data: `data/campus/npc_kampus_pengajar_profiles.json` dan `npc_kampus_pengajar_dialog.json` (6 profil, 6 dialog). Lantai 2 juga ada di Language Academy (tutor Bu Ratna). Interior lantai 2 berada di koordinat x 6200 ke atas. Isi lantai 2 belum diaudit untuk PLAN ini.

**Berkas baru dan berubah (kampus Tahap 2):**
- **Baru:**
  - `tools/check-kampus.js`: validasi dialog, kosakata, anchor, dan papan.
  - `tools/test-kampus.js`: uji di game, dijalankan di tab port 5174.
  - `KAMPUS_TEST.md`: hasil uji.
  - `index.backup-kampus.html`: cadangan sebelum perubahan.
- **Berubah:**
  - `index.html`:
    - interior tujuh gedung, papan penghormatan, dan 8 NPC;
    - pencarian label per tempat;
    - nama gedung di peta;
    - salinan tertanam `npcKampusProfilesFallback` dan `npcKampusDialogFallback`.
  - `vocab.json`: 1.000 â†’ 1.350 entri. 350 entri kampus ditambahkan di akhir, dan entri lama tidak berubah.
  - `campus_layout.json`:
    - `stage` 2;
    - `status: "open"`, `vocab_place`, `lecturer_npc`, dan `honor` per gedung;
    - Rektorat `enterable: true`.
  - `tools/sync-dialog.js`: ikut menanam data NPC kampus.
  - `tools/check-npc.js`: ikut membaca file NPC kampus.

---

## 7. Fluent City 2.0: tata ruang masterplan (brief `handoff-claude-code-v4.md`, 19 Nov 2026)

Menyusun ulang tata ruang kota menurut masterplan Compact University City (`masterplan-2.0.txt`). Fungsi bangunan, NPC, kosakata, dialog, dan progres save tidak boleh hilang; aset tidak dibuat ulang. Ringkasan dan alasan: `DECISIONS.md`. Kondisi 1.0 sebagai pembanding: `docs/baseline/`.

"Fase build" (bagian 5) tetap urutan pengerjaan konten game, bukan tahap pertumbuhan kota. Bagian ini tidak mengubahnya.

### 7.1 Keputusan final (D1 sampai D9)

| No | Keputusan | Isi |
|---|---|---|
| D1 | Skala masterplan | 1 unit = 4,2 m. Grid 100 Ã— 100 unit = 420 m, sama dengan tanah dasar sekarang. Blok 70-100 m setara 17-24 unit. Skala denah kampus (`campus_layout.json`, 0,12 dunia per unit SVG) adalah skala lain dan tidak dicampur. |
| D2 | Nama distrik komersial | "Central & East Commercial" menjadi **Pasar District**. |
| D3 | Blok tengah (X 38-64, Z 28-72) | Taman tengah kota dengan jalur dan air mancur. Tidak ada bangunan. |
| D4 | Rel kereta | **Dibangun baru** di 2.0 bersama Stasiun Fluent Central, termasuk collider dan penyeberangan. Rel belum ada di game (hanya kosakata "kereta"). |
| D5 | Peta penuh | Semua bangunan aktif sejak awal. Tidak ada fase visibilitas kota. Kunci level tempat (kolom "Level buka") tidak berubah; itu sistem lain. |
| D6 | Nama sekolah | **Fluent Junior High School**, tempat baru (#21). Bukan ganti nama Language Academy. |
| D7 | Lokasi sekolah | North Academic, sisi timur, bersebelahan Language Academy, akses dari Local Street. |
| D8 | Lokasi Bram | Bram pindah dari Harbor Market ke **Blue Heron CafÃ©**. Harbor Market tetap ada sebagai tempat. |
| D9 | Blue Heron CafÃ© | Pindah ke Pasar District, dekat taman dan jalur pejalan kaki. |
| D10 | Ukuran kota (19 Nov 2026) | **Kota diperluas ke 420 m.** Grid 100 Ã— 100 unit mengisi seluruh tanah dasar 420 Ã— 420 m; 4,2 m/unit berlaku. Kota 1.0 (Â± 132 Ã— 116 m) bukan lagi batas kota. Default pemetaan: `x_dunia = -210 + X Ã— 4,2`, `z_dunia = -210 + Z Ã— 4,2` (lihat `DECISIONS.md` K10). |
| D12 | Posisi kampus (19 Nov 2026) | **Kampus boleh bergeser** ke Campus District menurut pemetaan D10/K10. Menggantikan default "posisi kampus dipertahankan". Keputusan posisi final dan pengerjaannya di Tahap 5; menyentuh `campus_layout.json` dan data taksi. |
| D11 | Ruko menjadi gedung bernama (19 Nov 2026) | Sembilan ruko (#12-#20) dipisahkan dari gedung pengisi generator dan dijadikan gedung bernama di Tahap 3, supaya bisa punya akar gedung sendiri. Dikerjakan dengan hati-hati: posisi dan tampilan di Tahap 3 harus sama dengan 1.0 (tanda tangan collider `b361edf1`). |
| D13 | Perlintasan rel (19 Nov 2026) | **Underpass.** Jalan kendaraan memotong rel lewat underpass, bukan perlintasan sebidang (tanjakan turun dan naik di kedua sisi). Rel dibangun di Tahap 6. |
| D14 | Garis pantai (19 Nov 2026) | Digeser ke selatan: air mulai Z 99 (semula Z 93), promenade Z 97,5-99. Zona South Transit & Waterfront menjadi X 34-97 Â· Z 74-99. (Angka akhir setelah mengukur rakitan Terminal dan Harbor Market di Tahap 5; lihat `DECISIONS.md` K30.) |
| D15 | Pengaktifan jaringan jalan 2.0 (19 Nov 2026) | **Diaktifkan sekaligus** di awal Tahap 5, bukan per distrik: keliling kolektor dan boulevard saling bergantung. `traffic.js`, area kendaraan, aspal, halte, dan lampu dibuat data-driven dari graf. |

### 7.2 Distrik masterplan dan tempat

Lima distrik. Koordinat relatif konseptual: peta 100 Ã— 100, X barat ke timur, Z utara ke selatan, titik (0,0) sudut barat laut. Ini batas kawasan konseptual, **bukan koordinat engine**; pemetaan ke koordinat dunia: kota diperluas ke 420 m (D10), default `x_dunia = -210 + X Ã— 4,2` dan `z_dunia = -210 + Z Ã— 4,2` (`DECISIONS.md` K10). Mengacu ke tanah dasar 420 Ã— 420 m yang berpusat di (0,0).

| Distrik masterplan | Nama kode | Zona (X Â· Z) | Karakter |
|---|---|---|---|
| Campus District (barat laut) | `campus` | 4-34 Â· 4-41 | Pendidikan utama, tenang |
| North Academic District (utara tengah) | `north_academic` | 38-64 Â· 4-28 | Perluasan pendidikan dan literasi |
| West Residential District (barat tengah) | `west_residential` | 4-34 Â· 45-70 | Hunian, kebugaran, interaksi warga |
| **Pasar District** (timur tengah; dulu "Central & East Commercial", D2) | `pasar` | 66-97 Â· 24-70 | Pusat ekonomi, bangunan rapat, menara |
| South Transit & Waterfront District (selatan) | `transit_waterfront` | 34-97 Â· 74-99 | Transportasi dan rekreasi tepi air (garis pantai digeser ke Z 99, D14) |
| Taman tengah kota (D3) | `central_park` | 38-64 Â· 28-72 | Ruang terbuka, tanpa bangunan |

Pemetaan tempat bernomor ke distrik masterplan. Field baru `distrik_masterplan` ditambahkan di data; field distrik lama (Pusat/Pinggiran) **tidak diganti**.

| # | Tempat | Distrik masterplan | Catatan penempatan (masterplan) |
|---|---|---|---|
| 1 | Apartemen | West Residential | Dekat jalan kolektor |
| 2 | Kafe Blue Heron | Pasar District | Dekat taman dan jalur pejalan kaki (D9) |
| 3 | Pasar Harbor Market | South Transit & Waterfront | Tepi laut dan area publik |
| 4 | Sekolah Language Academy | North Academic | Menghadap plaza pendidikan |
| 5 | Stasiun Fluent Central | South Transit & Waterfront | Pusat transit selatan, penyeberangan rel |
| 6 | Terminal Bus | South Transit & Waterfront | Tenggara, terhubung stasiun |
| 7 | Taman Riverside | South Transit & Waterfront | Sepanjang tepian air |
| 8 | Klinik Bay Clinic | Pasar District | Dekat jalan kolektor utama |
| 9 | Perpustakaan | North Academic | Berdekatan Language Academy |
| 10 | Kantor Skyline Tower | Pasar District | Landmark pusat kota, 8-12 lantai |
| 11 | Bank | Pasar District | Dekat Commercial Plaza |
| 12 | Minimarket FreshMart | Pasar District | Jalan utama perdagangan |
| 13 | Rumah Tetangga | West Residential | Pusat lingkungan permukiman |
| 14 | Restoran Noodle House | Pasar District | Jalan komersial aktif |
| 15 | Kantor Pos | Pasar District | Koridor komersial |
| 16 | Salon Fresh Cut | Pasar District | Koridor pertokoan |
| 17 | Hotel City Inn | Pasar District | Dekat kawasan stasiun |
| 18 | Bengkel & SPBU Quick Fix | Pasar District | Dekat FreshMart |
| 19 | Bioskop Star Cinema | Pasar District | Dekat plaza hiburan |
| 20 | Gym Iron Gym | West Residential | Tepi kawasan hunian |
| 21 | Fluent Junior High School | North Academic | Sisi timur, sebelah Language Academy, akses Local Street (D7) |
| â€” | Fluent University (kampus, bukan tempat bernomor) | Campus | Boleh bergeser ke Campus District (D12); posisi final di Tahap 5 |

Tinggi bangunan yang direkomendasikan masterplan (acuan Tahap 5): fakultas kampus 2 lantai; perpustakaan dan akademi 3-4; rumah warga 1-2; apartemen 4-6; toko dan restoran 2-3; gedung komersial 3-5; Skyline Tower 8-12; bangunan waterfront 1-3. Masterplan juga meminta menyisakan ruang di antara bangunan; jangan mengisi semua lahan sekaligus.

### 7.3 Tempat baru: #21 Fluent Junior High School (kerangka)

- **Letak:** North Academic, sisi timur, bersebelahan Language Academy, akses dari Local Street (D7). Penempatan konkret di Tahap 5.
- **Status:** Belum. Fase build: 2.0 Tahap 5.
- **Default (dikonfirmasi pemilik 19 Nov 2026: "dibuat dulu aja", detail isi menyusul; lihat `DECISIONS.md` K5):** slug `junior_high`; level buka A1 (sama dengan Language Academy); distrik lama Pinggiran; bentuk kerangka seperti ruko (bangunan luar, papan nama, pintu; tanpa interior, tanpa NPC, tanpa kosakata, tanpa dialog) sampai ada keputusan isi. Belum dibuat di game.
- Tidak menambah kata ke `vocab.json` dan tidak mengubah total 550 kata aktif.

### 7.4 Ruang publik dan infrastruktur baru (tidak bernomor)

Tidak punya interior, kosakata, atau kunci level. Kolom "Kode" dipakai sebagai id di `city_layout.json` (Tahap 2).

| Kode | Nama | Distrik | Isi | Tahap |
|---|---|---|---|---|
| `central_park` | Taman tengah kota (D3) | tengah | Jalur pejalan kaki dan air mancur, tanpa bangunan, bisa dilewati pejalan kaki | 6 |
| `pedestrian_spine` | Pedestrian spine | lintas distrik | Jalur khusus pejalan kaki dengan enam node berurutan: (1) gerbang kampus dan plaza depan; (2) North Academic (Perpustakaan, Language Academy); (3) Commercial Plaza (Skyline Tower, Bank, Noodle House); (4) Stasiun Fluent Central dan City Inn; (5) Taman Riverside; (6) Harbor Market. Pohon, lampu, bangku, zebra cross, papan petunjuk, plaza kecil. Tidak boleh jadi jalur potong kendaraan | 6 |
| `commercial_plaza` | Commercial Plaza | Pasar District | Node ke-3 spine; pusat aktivitas komersial | 5-6 |
| `pocket_park` | Pocket Park | West Residential | Taman kecil di kawasan hunian. Default: satu buah (satu-satunya kawasan hunian), lihat `DECISIONS.md` K6 | 6 |
| `waterfront_promenade` | Waterfront Promenade | South Transit & Waterfront | Jalur rekreasi sepanjang tepi air | 6 |
| `bike_lane` | Bike Lane | lintas distrik | Jalur sepeda yang menghubungkan semua distrik | 6 |
| `rail_line` | Rel kereta (D4) | South Transit & Waterfront | Rel baru bersama Stasiun Fluent Central, collider sepanjang rel, penyeberangan. Jalan yang memotong rel hanya di titik perlintasan atau underpass | 6 |

Rancangan jaringan 420 m (Tahap 4b, belum aktif; data `road_network_2_0` di `city_layout.json`, gambar `docs/jaringan-jalan-2.0.svg`, keputusan K21-K29 di `DECISIONS.md`): keliling kolektor, Avenue Tengah (X 36) dan Boulevard Utama (Z 73) sebagai boulevard, rel dengan tiga underpass kendaraan (D13) dan satu lintasan pejalan kaki di stasiun, rel di Z 84 dan garis pantai di Z 99 (D14, K30), 16 blok lahan. Hierarki jalan (Tahap 4): `boulevard` (dua lajur tiap arah, median hijau, trotoar), `collector` (dua lajur, akses ke bangunan dan antardistrik), `local` (jalan lingkungan, kecepatan rendah), dan jalur pedestrian. Pola: satu boulevard barat-timur, satu avenue utara-selatan melewati pusat kota, kolektor menghubungkan hunian dan komersial, hindari jalan buntu, tiap distrik lebih dari satu akses.

### 7.4b Penempatan target gedung (Tahap 5, belum aktif)

Pose target (`target` di `city_layout.json`, gambar `docs/penempatan-2.0.svg`) menempatkan tiap tempat bernomor di blok masing-masing dengan memperhatikan relasi masterplan. Di game, gedung baru dipindah ke pose ini saat dunia 2.0 diaktifkan (D15); sampai itu `x, z, rotation` tetap posisi 1.0. Koordinat dalam meter dunia; "menghadap" = arah pintu. Plaza tak bernomor: `education_plaza` (North Academic), `pocket_park` (West Residential), `commercial_plaza` dan `entertainment_plaza` (Pasar). Kampus: target di tengah blok kampus, sisi selatan 6 m dari Jalan Gerbang Kampus (`campus.target`).

| # | Tempat | Blok | Menempel di | Menghadap | Pose (x, z) |
|---|---|---|---|---|---|
| 1 | Apartemen | west_res_b | sisi utara | utara | (-97.22, -16.41) |
| 2 | Blue Heron CafÃ© | pasar_nw | sisi barat | barat | (76.39, -62.41) |
| 3 | Harbor Market | harbor | sisi utara | utara | (120.99, 191.29) |
| 4 | Language Academy | north_academic | sisi selatan | utara | (3.21, -105.33) |
| 5 | Stasiun Fluent Central | station | sisi selatan | utara | (37.96, 131.1) |
| 6 | Terminal Bus | terminal | sisi selatan | utara | (88.49, 131.35) |
| 7 | Taman Riverside | riverside | sisi utara | selatan | (-12.94, 179.09) |
| 8 | Bay Clinic | pasar_nw | sisi utara | utara | (106.49, -102.66) |
| 9 | Bank | pasar_sw | sisi utara | selatan | (102.49, -0.42) |
| 10 | Perpustakaan | north_academic | sisi selatan | utara | (-31.79, -104.58) |
| 11 | Skyline Tower | pasar_sw | sisi barat | barat | (76.69, 18.38) |
| 12 | FreshMart | pasar_ne | sisi barat | barat | (144.99, -64.09) |
| 13 | Rumah Tetangga | west_res_a | sisi timur | timur | (-143.38, 14.08) |
| 14 | Noodle House | pasar_sw | sisi timur | timur | (123.81, 30.38) |
| 15 | Kantor Pos | pasar_se | sisi barat | barat | (144.99, 52.38) |
| 16 | Fresh Cut | pasar_ne | sisi barat | barat | (148.09, -94.1) |
| 17 | City Inn | pasar_sw | sisi selatan | selatan | (102.49, 79.68) |
| 18 | Quick Fix | pasar_ne | sisi barat | barat | (146.41, -34.11) |
| 19 | Star Cinema | pasar_se | sisi utara | utara | (167.85, 0.58) |
| 20 | Iron Gym | west_res_a | sisi selatan | selatan | (-166.08, 79.39) |
| 21 | Fluent Junior High School | north_academic | sisi selatan | selatan | (32.21, -106.38) |

Relasi yang ditegakkan `check-city.js`: Junior High bersebelahan Language Academy di sisi timur dengan akses Jalan Akademi (D7); Perpustakaan dan Language Academy menghadap plaza pendidikan; Blue Heron CafÃ© dekat taman tengah (D9); Bank menghadap Commercial Plaza; Skyline Tower dan Noodle House dekat Commercial Plaza; Star Cinema dekat plaza hiburan; Quick Fix dekat FreshMart; FreshMart di Jalan Pasar; Terminal Bus berdekatan stasiun; City Inn dekat kawasan stasiun; Apartemen dekat jalan kolektor; Rumah Tetangga di pusat blok hunian; tidak ada gedung di taman tengah (D3), rel, atau koridor jalan.

### 7.4c Rel, spine, jalur sepeda, taman, dan isi blok (Tahap 6, mode dunia 2.0)

Data turunan dihitung `tools/gen-world2-data.js` ke `road_network_2_0` di `city_layout.json`; digambar `buildRoads2` dan `buildWorld2Extras` di `index.html` hanya saat `?world=2`.

- **Rel (D4, D13, K25):** tanggul beton selebar 8,4 m (Z 138,6-147) setinggi **5,6 m** di atas tanah (tinggi bebas 4,5 m + dek 1,1 m), melintang X -210..210. Di atasnya balas, dua rel, bantalan, pagar, dan satu kereta yang lewat bolak-balik. **Underpass:** tiga terowongan jalan (Avenue Tengah, Jalan Timur Tengah, Jalan Timur; lebar = lebar jalan + 2 m) dan satu **terowongan pejalan kaki** 4 m x 3,2 m di X 0 (`rc_stasiun`). Dunia game tidak punya ketinggian medan, jadi underpass berwujud terowongan lurus menembus tanggul; tanjakan 26 m (`ramp_m`) tetap di data sebagai arsip rancangan (K41). Collider menutup seluruh tanggul kecuali mulut terowongan: pemain dan mobil tidak bisa menembus rel di luar perlintasan.
- **Pedestrian spine (K8):** lebar 3,2 m, enam node berurutan (gerbang kampus, North Academic, Commercial Plaza, stasiun, Taman Riverside, Harbor Market), panjang Â± 874 m, dihitung A* orthogonal. Memotong jalan kendaraan hanya di **penyeberangan zebra** yang tercatat (`pedestrian_spine.crossings`), dan memotong rel hanya lewat terowongan `rc_stasiun`. Perabot: lampu tiap Â± 20 m, bangku tiap Â± 45 m, papan nama node; pohon dan lampu jalan tidak boleh menutup jalurnya.
- **Jalur sepeda:** dicat di tepi luar aspal Avenue Tengah dan Boulevard Utama (lebar 1,6 m), menyentuh kelima distrik; terputus di simpang dan terowongan.
- **Taman tengah (D3):** jalur setapak, kolam dan air mancur, pohon, bangku, tanpa bangunan dan tanpa jalan kendaraan. **Pocket Park:** kolam kecil, bangku, ayunan, bunga, pohon. **Waterfront Promenade:** papan jalan tepi air, pagar pengaman (collider; air tidak bisa dimasuki), lampu, bangku.
- **Isi blok (K14, K37 dicabut sebagian):** gedung pengisi tak bernama dibangkitkan saat dunia dibuat (seed tetap) di blok `developed` di sela gedung bernomor, plaza, dan spine; blok `reserved`, taman, dan kampus tetap kosong. Pejalan kaki berjalan di spine. **Kantong parkir ruko** (`road_network_2_0.bays`): lima ruko di jalan komersial.
- **Skyline Tower (T11):** tinggi 30 m (Â± 10 lantai) di dunia 2.0; dunia 1.0 tetap 13 m.
- **Ruang dalam jauh (K48):** kota 2.0 membentang sampai x 210, jadi ruang kelas Language Academy pindah dari x 200 ke x 2000 di dunia 2.0; ruang lain sudah di x >= 260 (di luar peta).

### 7.4d Re-binding NPC dan dialog (Tahap 7)

- **Bram (D8):** NPC `bram` berdiri di interior Blue Heron CafÃ© (`place: 'Blue Heron CafÃ©'`), di Money Corner (meja, kursi, papan) sudut tenggara kafe. Percakapannya tetap panel baca lewat tombol E (id dialog tidak berubah; `place` percakapan menjadi `cafe`). Meja Bram dihapus dari interior Harbor Market, yang tetap menjadi tempat dengan Mr. Okafor, Kiki, Ojak, Adam, Hayat.
- **Data dialog:** `lokasi` = "Blue Heron Cafe, Pasar District" di 10 berkas `dialog bram/`; `bram_dialogue_game.json` dan `bram_dialogues.json` tidak punya field lokasi (tidak ditambah) dan tidak menyebut Harbor Market.
- **Audit lokasi NPC:** tiap `place` NPC di game harus sama dengan nama tempat di `city_layout.json` (atau "Taksi"); divalidasi `tools/check-city.js`. NPC luar ruangan tetap terikat ke akar gedung (Tahap 3); NPC interior berdiri di ruang jauh yang tidak ikut berpindah.

### 7.4e Status lahan (Tahap 8, hanya data)

Field `land_status` (terpisah dari `status` konten tempat, K12) di `city_layout.json`: `developed` (boleh berisi gedung), `reserved` (dicadangkan, kosong), `green_space` (taman, tanpa gedung), `road_reserve` (jalan dan koridor rel, tanpa gedung), `public_facility` (kampus dan ruang publik). Tidak ada fase visibilitas (D5): status hanya data dan dipakai validator serta pengisi blok.

| Objek | land_status |
|---|---|
| blok `developed` (north_academic, west_res_a/b, pasar x4, station, terminal, riverside, harbor) | `developed` |
| blok `reserved` (ne_reserved, sw_reserved_n/s) | `reserved` |
| blok taman tengah (D3) | `green_space` |
| blok kampus | `public_facility` |
| plaza: `pocket_park` / plaza lain | `green_space` / `public_facility` |
| tiap ruas jalan (lebar dari kelas) dan koridor rel | `road_reserve` |
| promenade | `public_facility` |
| zona: central_park / campus / empat distrik lain | `green_space` / `public_facility` / `developed` |

Aturan validator (`check-city.js`): tiap blok, plaza, zona, rel, dan promenade punya status dari daftar; status sesuai jenis blok; **tidak ada gedung (jejak target) di `green_space`, `road_reserve`, atau `reserved`** dan tiap gedung berdiri di blok `developed` atau `public_facility`; zona konsisten dengan blok-bloknya.

**Jalan-jalan penduduk (tinjauan pemilik, 19 Nov 2026):** di dunia 2.0 Naufal, Ruby, dan Ai tidak berdiri di tengah jalan; mereka berjalan bolak-balik dari samping Apartemen ke Pocket Park (jalur `road_network_2_0.npc_strolls`, dihitung `tools/gen-world2-data.js`, 55-67 m, 1,1 m/dtk), berhenti dan menoleh bila pemain dalam 5 m atau sedang berbicara. Jodi tetap di lobi. Jalur tidak boleh menyentuh jalan kendaraan, simpul, rel, jejak gedung, atau kampus (`check-city`); lampu, pohon, dan gedung pengisi menyingkir dari jalurnya.

**Taksi dan mobil pribadi (perbaikan 19 Nov 2026, tinjauan pemilik):** tujuh halte taksi di dunia 2.0 (stasiun, terminal, Skyline Tower, Bank, **Apartemen, gerbang kampus, Harbor Market**), dipanggil dengan E di tiang. Dua mobil pribadi (E untuk naik, W S A D, E untuk turun): satu di kantong parkir di samping Apartemen (`road_network_2_0.player_cars`), satu di Parkir mobil kampus; jalan masuk gerbang kampus disambung ke Jalan Gerbang Kampus supaya mobil bisa keluar masuk kampus.

### 7.4f Kereta yang bisa dinaiki (DIBANGUN v2.1.0; permintaan pemilik 19 Nov 2026)

Permintaan: "kereta bisa akses beberapa tempat, 4 stasiun kecil untuk naik ke KRL, lift dan naik kereta ke atas". Kereta tetap di rel yang ada (tanggul 5,6 m, Z 143); gerbong bolak-balik, bukan lingkaran, karena jalur muter butuh tanggul dan terowongan baru di tiap persilangan (ditunda; bisa menjadi tahap lanjutan).

| # | Stasiun | Posisi (x, z) | Catatan |
|---|---|---|---|
| 1 | Barat (Kampus / West Residential) | -130, 151 | kios di blok `reserved` barat daya (status lahan blok tidak diubah; kios infrastruktur) |
| 2 | Fluent Central | -9, 151 | stasiun yang ada; kios lift di samping terowongan pejalan kaki (x 0), digeser dari spine |
| 3 | Pasar Timur | 134, 151 | strip antara rel dan Jalan Pelabuhan |
| 4 | Harbor | 185, 151 | dekat Harbor Market |

**Stasiun kecil:** kios 5 x 4 m di sisi selatan tanggul (papan nama, loket kecil, pintu lift berlabel). **Lift dan peron:** game tidak punya ketinggian, jadi naik lift = layar memudar (seperti pintu gedung) lalu pemain berada di mode "peron": kamera di atas tanggul menghadap rel, hitung mundur kedatangan kereta. **Naik:** E â†’ daftar tujuan (tiga stasiun lain, jarak, ongkos tampilan seperti taksi: gratis, `fareFor`) â†’ kereta berangkat dan kamera mengikuti dari samping tanggul (kecepatan 17 m/dtk, Â± 10-20 dtk) â†’ tiba â†’ layar memudar â†’ pemain turun di lift stasiun tujuan.
**Kereta:** satu kereta bolak-balik dengan jadwal tetap (berhenti 12 dtk di tiap stasiun, balik di ujung); kini hiasan tanpa henti.
**Data:** `road_network_2_0.rail_line.stations` (id, x, z, nama, lift) dihasilkan `tools/gen-world2-data.js`; validator: stasiun di strip bebas gedung/jalan/jalur, urut dari barat, jarak â‰¥ 40 m. **Uji:** E di lift tiap stasiun, perjalanan antar semua pasangan, pemain tiba di lift tujuan tanpa collider, mode kembali `play`.
**Default yang saya pilih (ubah bila tidak sesuai):** gratis (tanpa ongkos dan tanpa kunci level, seperti taksi); kamera mengikuti dari samping; bolak-balik; dibangun setelah pemain meninjau tiga stasiun pertama. Bus dan lantai Skyline Tower mengikuti sebagai tahap terpisah.

### 7.4g Bus (permintaan pemilik 19 Nov 2026: "bus jalan, penumpang ramai, rute lebih banyak, melintas di jalan besar")

- **Rute:** 5 lingkar tertutup di boulevard dan kolektor saja (tidak ada jalan lokal): Biru (lingkar Boulevard + Jalan Utara/Timur), Hijau (kampus, Apartemen, Pocket Park, hunian), Kuning (pasar), Merah (stasiun, Harbor, lewat dua terowongan rel), Ungu (Avenue Tengah). 10 bus (2 per rute), 30 halte bernama, data `road_network_2_0.bus_routes`; `check-city` menegakkan simpul bersambung, bukan jalan lokal, halte di dalam ruas.
- **Perilaku:** bus mengikuti lajur kanan, berhenti di tiap halte (8 dtk), patuh lampu lalu lintas dan menghindari kendaraan lain (mobil NPC juga menghindari bus). Penumpang ramai: tiap bus menampilkan 4-16 penumpang di jendela (berubah di tiap halte); halte berantre orang yang berkurang saat bus datang dan bertambah lagi.
- **Naik:** E di halte â†’ menunggu (perkiraan kedatangan) â†’ bus berhenti di halte itu dan pemain dekat â†’ daftar tujuan (halte berikutnya di rute itu, jarak, gratis) â†’ naik, kamera di dalam bus, bus berhenti di tiap halte â†’ tiba di halte tujuan â†’ pemain turun di halte. Esc membatalkan. Transfer: halte di dekat stasiun kereta (Fluent Central, Harbor), Terminal Bus, dan halte taksi.
- **Uji:** tiap rute: E di halte, naik, tiba di halte berikut; semua bus menempuh lap tanpa macet permanen.

### 7.4h Kompleks apartemen tiga tower (permintaan pemilik 19 Nov 2026; revisi: ketiga tower dibuka penuh)

**Revisi (pemilik, 19 Nov 2026):** ketiga tower dibuka dengan format sama: lobi + lantai 2-5 (lift daftar "Lantai N", tanpa kata lorong), pintu hanya bernomor (201-203 ... 501-503), **hanya kamar tengah (xx2) yang bisa dimasuki** (interior apartemen lama; keluar kembali ke lorong lantai asal), tanpa nama penghuni. Tower 2 dan 3 punya pintu jalan sendiri (T2 utara, T3 selatan). Halte taksi Apartemen dipindah ke seberang jalan dan halte bus + kantong parkir digeser dari depan pintu. Paragraf di bawah menggambarkan rancangan awal (lantai 3-5 dan tower 2-3 terkunci), kini digantikan revisi ini.

- **Tower 1 = Apartemen (#1), 5 lantai (tinggi 15 m).** Pintu dari jalan kini membuka **lantai 1 = lobi** (interior baru `apartment_lobby`: resepsionis dekoratif, meja, sofa, kotak surat, tanaman, papan nama; **lift di sisi kanan** dari pintu masuk, pola lift Language Academy). **Lantai 2 = lorong** (`apartment_f2`): lift, pintu 201, 202, 203; **hanya 202** bisa dimasuki dan membuka **interior apartemen lama tanpa diubah** (`apartment`, x 380); 201 dan 203 menampilkan "Kamar ini belum dibuka". Lantai 3-5 belum dibangun: tombol lift tampil "Belum dibuka". Pintu keluar interior lama kini kembali ke lorong lantai 2; interior lama tidak muncul di lantai 1. Data lantai: `APARTMENT_T1_FLOORS`.
- **Tower 2 dan 3:** dua bangunan kosong berukuran dan bermaterial sama dengan tower 1 (5 lantai), papan besar "Akan Dibuka" di sisi utara dan selatan, tanpa interior, tanpa pintu, bukan tempat di peta, tanpa interaksi E. Tower 2 di timur tower 1, tower 3 di belakang (selatan) tower 1, di blok West Residential (blok B) yang sama; jalan, trotoar, pintu tower 1, kantong parkir, halte, dan jalur jalan-jalan dijaga bebas (`road_network_2_0.apartment_complex`, dihitung `gen-world2-data.js`, divalidasi `check-city`). Pengisi blok dan lampu/pohon menyingkir.
- Dunia 1.0: hanya tinggi Apartemen menjadi 15 m dan pintu tetap ke interior lama (kompleks hanya di dunia 2.0).

### 7.4i Kereta layang lingkar (tahap 1: lintasan, tiang, satu kereta; permintaan pemilik 19 Nov 2026; dunia 2.0)

- **Lintasan:** lingkaran tertutup berbentuk persegi bersudut potong (9 m), di dalam jalan terluar: 2,5 m di dalam tepi dalam Jalan Utara (z -202), Jalan Barat (x -202), dan Jalan Timur (x 202) â†’ garis di x Â±196 dan z -196; sisi selatan tidak punya jalan terluar, jadi di tengah promenade (z 202,65). Searah jarum jam (peta, utara di atas). Dek setinggi 7 m (bagian bawah 6,6 m) supaya mobil dan pejalan kaki lewat di bawahnya; warna beton abu seperti tanggul rel (tidak mencolok). **Cabang** pendek dari sisi selatan (x 44) ke Stasiun Fluent Central (berakhir z 150, tanpa stasiun baru).
- **Tiang:** satu per Â± 13,5 m; hanya di lahan bebas: tidak di jalan kendaraan, simpul, kantong parkir, parkiran kampus, depan pintu atau gerbang (jarak â‰¥ 4,5 m), jejak gedung, plaza, jalur spine dan jalan-jalan penduduk, dan tidak menimpa collider yang ada (pohon, lampu, bangku, pengisi). Bila tabrakan, tiang digeser ke posisi bebas terdekat (maks Â± 6 m) dan dilaporkan. Di persimpangan lintasan melayang tanpa tiang di jalan.
- **Kereta:** 3 gerbong, 5,5 m/dtk konstan, searah jarum jam. Berhenti hanya saat kamera dikunci (V di dekatnya; V atau Esc melepas). Bukan tempat (place), tidak ada di peta, tanpa interaksi E. Stasiun menyusul di tahap berikutnya.

### 7.4j Kereta layang lingkar menggantikan rel lama (tahap 2; keputusan pemilik 19 Nov 2026: "jalan kereta yang lama buang saja, pakai yang melingkar, stasiun dipindah dekat tempat keramaian, termasuk stasiun lama")

- **Rel lama dibuang di dunia 2.0:** tanggul 5,6 m, empat terowongan (underpass), kereta lama, dan empat kios lift lama tidak dibangun lagi (`rail_line.removed = true`; data geometri lama dipertahankan hanya sebagai arsip validator). Jalan di Z 143 kembali jalan biasa; lintasan pejalan kaki spine tidak perlu terowongan.
- **Satu-satunya rel = kereta layang lingkar (7.4i).** Kereta berhenti di enam stasiun kecil di dekat tempat ramai, searah jarum jam: North Academic (utara, x 0), Pasar Timur (timur, z 0, dekat bioskop dan plaza hiburan), Harbor (selatan, x 121, dekat Harbor Market), Fluent Central (selatan, x 62; stasiun lama dipindah ke sini, cabang x 38 menuju gedung stasiun), Hunian Barat (barat, z 50), dan Kampus (barat, z -60). Data: `road_network_2_0.loop_rail.stations`.
- **Stasiun:** kios 5 x 4 m di tanah, 5,5 m di dalam garis rel (digeser di sepanjang rel ke lahan bebas bila perlu), lift (E, layar memudar) ke peron beratap di atas dek. **Naik:** peron â†’ daftar stasiun tujuan (jarak ke depan, gratis) â†’ kamera di jendela â†’ turun di lift tujuan. Kereta berhenti 12 dtk di tiap stasiun (8 dtk di tujuan), 8 m/dtk; dipanggil/membawa penumpang lebih cepat (26 / 18 m/dtk).

### 7.4k Fluent Mall (tahap 1: lahan dan bangunan luar; permintaan pemilik 22 Nov 2026)

- **Lahan:** blok `blk_ne_reserved` (x 66,5 sampai 198,1; z -198,1 sampai -121,1), satu-satunya blok cadangan yang bersebelahan dengan distrik Pasar (tempat Skyline Tower). Dua blok cadangan lain ada di barat daya, jauh dari Skyline Tower. Status lahan berubah menjadi `developed` (blok tetap di luar zona masterplan Pasar, jadi field distrik dibiarkan kosong).
- **Ukuran:** permintaan awal sekitar 120 x 90 m tidak muat. Blok hanya 77 m dalamnya, dan kereta layang lewat di sisi utara dan timur blok (gedung harus mundur 11 m dari rel, 7.4j). Mall dibuat 92 x 46 m, 4 lantai x 6 m = 24 m (revisi 7.4l), atrium kaca 48 x 22 m di tengah atap.
- **Tata letak:** muka mall menghadap selatan ke Jalan Niaga. Plaza depan (seluruh lebar mall, sampai tepi jalan) dengan air mancur bundar dan jalur pejalan kaki dari tepi jalan ke pintu utama. Parkir bertingkat (3 lapis, 17 x 46 m) di sisi timur, mobil masuk lewat jalan masuk dari Jalan Niaga ke lantai dasar parkir.
- **Tempat:** "Fluent Mall" masuk daftar tempat (peta, taksi, kunjungan). Pintu utama ada, E menampilkan pesan belum dibuka. Interior dan NPC dibuat di tahap berikutnya.
- **Skybridge (tahap akhir):** sisi selatan ujung barat mall ditandai di data (`mall.skybridge_anchor`) dan di kode, menghadap Skyline Tower. Belum dibangun.
- Data: `road_network_2_0.mall` (tools/gen-world2-data.js). Nama di kode: konstanta `MALL_NAME`.

### 7.4l Fluent Mall tahap 2: kerangka sirkulasi vertikal (permintaan pemilik 22 Nov 2026)

- **Interior:** ruang jauh di x 4600 (z 0), ukuran sama dengan badan mall (92 x 46 m, x lokal -46..46, z lokal -23..23). Pintu luar mall (7.4k) sekarang membuka ke pintu di tengah dinding selatan interior. Empat lantai bertumpuk setinggi 6 m (y 0 / 6 / 12 / 18), langit-langit lantai 4 di y 24 (revisi pemilik 22 Nov: semula 4,5 m terasa sempit). Badan luar ikut setinggi 24 m.
- **Void atrium:** lubang 48 x 22 m (x lokal -24..24, z lokal -11..11; revisi: semula 32 x 18 m) di lantai 2-4, sama dengan atrium kaca di atap luar. Pagar kaca rendah di tepinya. Lantai 1 bisa memandang ke atas sampai atap kaca.
- **Lantai pemain:** pemain punya tingkat (`P.lv`, 0-3) dan ketinggian (`P.pos.y`). Collider yang hanya berlaku di satu lantai diberi field `lv`; collider tanpa `lv` (dinding luar, poros lift) berlaku di semua lantai. Papan E dan pintu yang ber-`lv` hanya aktif di lantai itu.
- **Lift kaca:** satu, di dekat pintu masuk (x lokal -12, z lokal 20,5), E di depan pintu lift tiap lantai, pilih lantai 1-4 (panel yang sama dengan lift apartemen).
- **Eskalator:** enam, di tepi void. Naik di tepi utara, turun di tepi selatan, saling berhadapan. Tiap pasangan lantai punya satu naik dan satu turun, disusun berurutan sepanjang tepi void dengan bordes kecil di antaranya. Selama pemain di area eskalator, posisi didorong tetap 1 m/dtk searah eskalator dan ketinggian mengikuti kemiringan. Di ujung, pemain pindah lantai.
- **Penerangan:** tiga lampu kuat per lantai, panel lampu menyala di langit-langit tiap lantai (setiap 6 m, tidak di atas void), dan cahaya ruang yang hanya menyala saat pemain di dalam mall.
- **Nama lantai:** Lantai 1 (Shopping), Lantai 2 (Lifestyle), Lantai 3 (Dining), Lantai 4 (Entertainment), di plang dekat lift dan eskalator.
- **Atap:** langit-langit lantai 4 sebagian besar kaca. Area kosong untuk rooftop lounge di sayap timur lantai 4 (diisi nanti).
- Belum ada toko, NPC, atau kosakata.

### 7.4m Fluent Mall tahap 3: isi Lantai 1 (Shopping) (permintaan pemilik 23 Nov 2026)

- Lima tempat di lantai 1, mengelilingi void atrium tanpa menimpa void, kolong eskalator, ujung eskalator E1/E6 (x lokal -30..-24), poros lift, dan lobi pintu masuk:
  - **FreshMart** (`mall_fresh`, toko terbesar): sayap barat x lokal -46..-31, z -23..4. Rak, freezer, satu meja kasir. NPC **Wulan** (kasir).
  - **Retail** (`mall_retail`): sayap barat x lokal -46..-31, z 8..23. Rak dan etalase kaca. NPC **Reza**.
  - **Bank** (`mall_bank`, loket kecil, bukan Bank kota): sayap timur x lokal 31..46, z -23..-12. Meja teller dan kursi tunggu. NPC **Citra**.
  - **Post Office** (`mall_post`, loket kecil): sayap timur x lokal 31..46, z 12..23. Meja dengan timbangan paket. NPC **Bimo**.
  - **Information Desk** (`mall_info`): meja oval di lobi (x lokal 7, z 15,9), papan peta mall kecil di atasnya. NPC **Nadia**.
- Tiap toko: dinding samping, muka kaca menghadap koridor dengan bukaan pintu, papan nama di atas pintu. Collider toko, perabot, dan NPC hanya berlaku di lantai 1 (field `lv`).
- Tiap NPC punya satu dialog perkenalan (2 giliran, 3 pilihan best/ok/rude), data `data/npc/npc_sesi6_*.json`, tempat dialog = `mall`. Belum ada kosakata (new_words kosong).
- Lantai 2-4 belum disentuh.

### 7.4n Fluent Mall tahap 4: lantai 1 lebih ramai, lift di dinding, lantai 2-4 diisi (permintaan pemilik 23 Nov 2026)

- **Lift:** tidak lagi poros kaca yang menonjol. Pintu lift rata di dinding selatan (x lokal -12), pola pintu lift ruang kelas kampus, di semua lantai.
- **Lantai 1 lebih ramai:** empat stand di lantai atrium (fashion, phone case, perfume, snack), stand mainan dan buku, ATM, panggung promo kecil di sisi utara, stand jus dan meja duduk di sayap timur tengah, bangku, pot tanaman, dan sekitar 18 pengunjung dekoratif.
- **Denah lantai 2-4 sama dengan lantai 1** (sayap barat utara/selatan, sayap timur utara/selatan), satu penjaga per tempat dengan dialog perkenalan 2 giliran:
  - Lantai 2 (Lifestyle): Fashion Corner (`mall_fashion`, Salsa), Shoe Gallery (`mall_shoes`, Yoga), Gadget Store (`mall_gadget`, Andi), Sport Zone (`mall_sport`, Sinta). Stand batik, baju, parfum, phone case.
  - Lantai 3 (Dining): Food Court (`mall_foodcourt`, Fajar), Bakery (`mall_bakery`, Intan), Coffee Bar (`mall_coffee`, Kevin), Ice Cream Bar (`mall_dessert`, Lala). Meja makan di sisi utara, selatan, dan sayap timur tengah.
  - Lantai 4 (Entertainment): Fluent Cinema (`mall_cinema`, Andre), Arcade (`mall_arcade`, Tasya), Karaoke (`mall_karaoke`, Gilang), Kids Playground (`mall_play`, Mira). Rooftop lounge (kosong) pindah ke sayap timur tengah lantai 4.
- Isi tiap lantai dibangun di y 0 lalu diangkat ke lantainya (`mallInLevel`); collider barunya hanya berlaku di lantai itu.

### 7.4o Parkir bertingkat yang bisa dinaiki, pengunjung mall berjalan (permintaan pemilik 23 Nov 2026)

- **Parkir mall:** ramp sungguhan di lajur timur dek (x 178,4..182,4), satu ramp per lantai (panjang 11 m, naik 3,2 m), searah ke utara: P1 -> P2 -> P3 -> P4. Pelat tiap lantai berlubang tempat ramp dari bawah muncul. Mobil dan pejalan kaki punya lantai (`lv`, atau 'r' saat di ramp) dan tinggi; ketinggian mengikuti posisi di ramp (`parkRamp`). Penghalang per lantai: tepi dek, separuh rendah lubang ramp, dan kolong separuh tinggi ramp. Jalan masuk dari Jalan Niaga dilebarkan ke timur (x 170..182,4) supaya mobil bisa langsung masuk lajur ramp. Tidak bisa keluar mobil di tengah ramp.
- **Pengunjung mall:** pengunjung dekoratif (sekitar 65 orang di 4 lantai) berjalan di graf jalur yang sama untuk tiap lantai: koridor di sekeliling void, masuk toko lewat pintunya, berhenti 3-9 dtk melihat-lihat di dalam toko, kadang berhenti sebentar di koridor. Penjual stand, orang yang duduk di food court, dan penjaga toko tetap di tempatnya.

### 7.4p Gedung parkir mall dirancang ulang: spiral naik, ramp turun terpisah (permintaan pemilik 23 Nov 2026, dengan foto rujukan)

- **Masalah lama:** hanya P1 -> P2 yang terasa aman; setelah itu kamera menembus pelat dan langsung ke lantai berikutnya, satu lajur dipakai naik dan turun, dan ada pohon di jalan masuk.
- **Tapak** diperlebar: x 163..184,3, z -184,5..-136 (masih >= 11 m dari kereta layang), 4 lantai (P1 dasar, P2-P4 dek), tinggi per lantai 3,6 m. Masuk (ENTRANCE, x 170..176,4) dan keluar (EXIT, x 177,6..184,3) terpisah dari Jalan Niaga. Pohon, lampu, dan pengisi tidak boleh di tapak parkir, jalan masuk/keluar, dan plaza.
- **Naik = spiral** (pusat x 171,6 z -175,9, jari-jari lajur 6,6 m, searah jarum jam, satu putaran = satu lantai) di sisi utara. Mobil masuk spiral dari lajur timur dek (menuju utara), lalu dipandu otomatis di spiral (W maju, S mundur). Di tiap lantai pemain bisa keluar (tahan A di persimpangan), kalau tidak, terus naik; di P4 selalu keluar. Keluar ke lajur barat dek (menuju selatan). Kamera selama di spiral: dari tengah spiral memandang mobil.
- **Turun = ramp lurus** di lajur timur (x 180,6..184,3), satu ramp per lantai (18 m, turun 3,6 m), masuk dari mulut di utara (z -172..-169) dan tiba di selatan (z -151). Hanya bisa dimasuki dari atas.
- **Pejalan kaki:** lift parkir di sudut barat daya (P1-P4). Tidak berjalan di spiral atau ramp turun.
- **Isi:** mobil terparkir di baris tengah tiap lantai; satu mobil hiasan terus naik di spiral dan satu terus turun di ramp.

### 7.4q Revisi gedung parkir: spiral lebih lebar, kamera kejar (permintaan pemilik 23 Nov 2026)

- **Spiral naik** dipindah ke seluruh sisi utara tapak: jari-jari lajur 7,0 m (sebelumnya 3,7), lebar lajur 3,6 m, satu putaran 44 m per lantai. Mulut di sisi selatan spiral, masuk dari lajur timur dek (menuju utara), keluar ke lajur barat (menuju selatan).
- **Spiral turun** dipindah ke depan gedung parkir, di antara dek dan Jalan Niaga (pusat x 177,5 z -128,5), jari-jari lajur 5,2 m, lebar 3,4 m. Mulut di tiap lantai ada di tepi selatan dek (masuk menghadap selatan). Dari P1 dan dari lantai mana pun yang tidak keluar lebih awal, mobil turun sampai dasar lalu setengah putaran ke EXIT langsung ke Jalan Niaga.
- **Jalan masuk** (ENTRANCE) pindah ke barat (x 163,4..170) karena depan tapak dipakai spiral turun.
- **Kamera di spiral:** mengejar 6 m di belakang-atas mobil dengan posisi sendiri yang dihaluskan (dulu dari poros spiral, terasa aneh di mulut). Pemain disembunyikan selama di spiral (dulu kepala tembus atap mobil).

### 7.4r Spiral parkir disetir manual, mulus, dan P4 tersambung ke mall (permintaan pemilik 23 Nov 2026)

- **Setir manual:** tidak ada lagi jalur terpandu. Di spiral, tinggi mobil dihitung dari sudut yang sudah ditempuh (`spiralManual`); menyenggol dinding membuat mobil tergelincir di sepanjang dinding. Masuk dan keluar spiral hanya lewat mulut di tiap lantai. Kedua spiral bisa dilewati dua arah; plang UP/DOWN menunjukkan arah yang dianjurkan.
- **Permukaan mulus:** ramp spiral dibuat sebagai satu permukaan helikoid (bukan potongan pelat seperti anak tangga).
- **Penghalang dibuang:** tepi selatan dek P2-P4 dan tapak spiral naik terbuka di mulut spiral, sehingga dari P2/P3 bisa langsung turun. Jalan dek diperluas sampai mulut kedua spiral. Gerbang barat menjadi ENTRANCE/EXIT (keluar dari P1 lewat gerbang ini).
- **P4 -> mall:** pintu di dinding barat P4 (z -144,5) langsung ke Fluent Mall lantai 4 (Entertainment), muncul di sayap timur tengah (area rooftop lounge). Pintu balik di dinding timur mall lantai 4. Lantai parkir lain tidak tersambung ke mall.

### 7.4s Skyline Tower 8 lantai dan skybridge ke Fluent Mall (23 Nov 2026)

- **Lift Skyline Tower:** E di panel elevator lobi (dinding barat) atau di depan pintu lift tiap lantai, pilih lantai 1-8 (panel lift yang sama).
- **Lantai:** 1 Lobi (interior lama), 2 Co-working Space (Raka), 3 Startup Studio (Nisa), 4 Law Office (Pak Hendra), 5 Podcast Studio (Dewi), 6 Tech Company (Tomi), 7 Finance & Meeting (Bu Linda), 8 Sky Lounge (Marco). Ruang 16 x 12 m di x 5800 + (n-2) x 40. Tiap penjaga punya dialog perkenalan (`data/npc/npc_sesi7_*.json`), tempat dialog `office`.
- **Skybridge:** jembatan kaca tertutup setinggi 18 m dari muka selatan mall (x 88) ke muka utara Skyline Tower, 145,5 m, tiang penyangga hanya di tempat yang bukan jalan atau gedung. Pintu di mall lantai 4 (dinding selatan, x lokal -28) <-> Skyline Tower lantai 6 (dinding timur).

### 7.4t Skyline Tower ditukar dengan Bay Clinic, stasiun Fluent Mall (23 Nov 2026)

- Skyline Tower menempati posisi Bay Clinic lama (seberang Fluent Mall, blok Pasar utara, menghadap utara) dan Bay Clinic menempati posisi Skyline lama. Struktur, interior, NPC tetap; hanya pose. Skybridge kini 28,5 m setinggi lantai 2 (Skyline Tower 13 m): mall lantai 2 <-> Skyline lantai 2. Aturan masterplan "Skyline dekat Commercial Plaza" dicabut.
- Stasiun kereta layang ke-7: Stasiun Fluent Mall, sisi timur, di perempatan Jalan Niaga x Jalan Timur.

### 7.4u Gedung kota: Balai Kota, Kantor Polisi, Rumah Sakit (23 Nov 2026)

- Blok cadangan barat daya menjadi lahan kota (`road_network_2_0.civic`). Balai Kota Fluent City (42 x 22 m, kolom depan, kubah rendah, tiang bendera, plaza) dan Kantor Polisi (26 x 17 m, pelataran parkir dengan 7 mobil polisi) menghadap Boulevard Utama; RS Fluent City (54 x 32 m, 18 m, helipad, 2 ambulans, plaza drop-off) menghadap Avenue Tengah.
- Interior sederhana (ruang jauh x 6600/6650/6700) dengan petugas berdialog: Rani (Balai Kota), Bu Sari (polisi piket), Suster Nina (RS); Pak Joko (polisi lalu lintas) di pelataran parkir polisi. Ketiga tempat masuk daftar tempat (peta, taksi) dan selalu terbuka.
- Sisa lahan: Taman Kota di barat RS, jalur hijau di bekas koridor rel lama, pohon di tepi plaza.

### 7.4v Pengembangan kampus (23 Nov 2026)

- Lahan kosong di utara blok kampus (x -184..-70, z -184..-124): Asrama Mahasiswa A dan B, Gedung Olahraga, Student Center, Perpustakaan Kampus (bangunan luar, pintu "segera dibuka"), Lapangan Sepak Bola dengan gawang dan tribun, jalan setapak, deretan pohon, dan mahasiswa (hiasan).

### 7.4w Revisi gedung kota (23 Nov 2026)

- Balai Kota bernama Inggris: **Fluent City Hall**, pindah ke utara Central Park (bekas Perpustakaan + Language Academy), menghadap taman.
- Language Academy dan Perpustakaan pindah ke sisi utara blok hunian barat A (dekat Rumah Tetangga), menghadap Jalan Gerbang Kampus. Interior, NPC, dan dialog tetap. Aturan masterplan lama (dekat Junior High, menghadap plaza pendidikan) dicabut.
- **Police Station** di selatan Central Park (blok bekas stasiun), menghadap Boulevard Utama, pelataran 7 mobil polisi. Dua mobil lalu lintas berwarna polisi berpatroli keliling kota.
- RS Fluent City maju ke depan, rapat ke Avenue Tengah.
- Blok barat daya utara kembali diisi gedung pengisi.

### 7.4x Jalur lobi Fluent Mall (23 Nov 2026)

- Jalur drop-off setengah elips (lebar 6,2 m, a 34 m, b 11,4 m) di depan pintu mall: masuk dari Jalan Niaga di barat (x ~84), lewat bawah kanopi lobi (zebra di depan pintu, garis kuning drop-off), keluar di timur (x ~152, di luar simpang Jalan Pasar).
- Tiga petak parkir VIP di dalam lengkung, timur air mancur (dua terisi mobil hias, satu kosong untuk pemain).
- Air mancur maju ke z -125,6; tiang kanopi pindah ke muka gedung; pohon/pot yang kena jalur dibuang.

### 7.4y Fluent City Hall: interior 4 lantai potongan (23 Nov 2026)

Rancangan pemilik: gedung pemerintahan modern low-poly, empat lantai yang terlihat sekaligus lewat potongan bangunan (muka selatan interior terbuka, pagar kaca tiap lantai).
- Ruang jauh x 6600, satu kunci tempat 'cityhall', lantai per P.lv (pola Fluent Mall), tinggi lantai 4,2 m. Denah lokal 40 x 16 m: ruang-ruang di utara (z -8..3) berdinding kaca depan dengan pintu E (buka/tutup), koridor di selatan (z 3..8), inti lift + tangga di timur (x 14..20).
- 1F Public Lobby: Reception & Information Desk, Waiting Area, Council Chamber, Security Office, Restrooms, lift.
- 2F Administration: General Administration, Finance & Budget, Urban Planning, Human Resources, Staff Meeting Room, Government Archives.
- 3F Government Services: Public Service Center, Civil Records, Licensing Office, Citizen Support, Consultation Room, Document Storage.
- 4F Executive Floor: VIP Lounge, Private Reception, Mayor's Office (meja kerja, bendera kota, sofa tamu, meja rapat kecil), Secretary Office, Deputy Mayor's Office (meja kerja, komputer, lemari dokumen, area diskusi), Executive Meeting Room.
- Lift (pilih lantai) dan tangga (naik/turun satu lantai) di tiap lantai. Papan nama ruangan berbahasa Inggris; label lantai di tepi pelat depan.
- NPC (npc_sesi9): Mayor Hartono (walikota: kebijakan, pembangunan, anggaran, visi kota) dan Deputy Mayor Sinta Wijaya (wakil: pelayanan warga, koordinasi distrik, masalah warga) masing-masing perkenalan + dua topik; staf: Pak Bayu (Security), Bu Ratih (Finance), Arif (Urban Planning), Dina (HR), Bu Lestari (Public Service Center), Yudi (Civil Records), Pak Teguh (Licensing), Fitri (Citizen Support), Lia (Secretary). Rani tetap di meja resepsionis lantai 1.
- Kosakata per lantai (data/npc/cityhall_vocab.json, digabung ke vocab.json): tempat cityhall_1f..cityhall_4f, 50 kata per lantai (200 kata), 10 benda berlabel per lantai (anchor c1_..c4_). Papan kata di koridor tiap lantai (tekan E) hanya memuat kata lantai itu; benda berlabel hanya berlaku di lantainya (filter lv pada vocabNear).
- Menu topik untuk 11 NPC City Hall (pola Bram dan dosen). Wali Kota: kebijakan kota, pembangunan, anggaran, visi. Wakil Wali Kota: pelayanan masyarakat, koordinasi distrik, penyelesaian masalah warga. Staf: dua topik per orang sesuai perannya. new_words tiap dialog berasal dari lantai NPC itu. Sapaan per relasi disesuaikan karakter. Pemeriksa: tools/check-cityhall.js.
- Gedung luar City Hall tidak diubah (pintu kota tetap).

### 7.4z Parkir City Hall dan kamera potongan (23 Nov 2026)

- Parkir City Hall di timur gedung (x 4,2..14,5, z -121,5..-95,2), di antara gedung dan jalur pejalan kaki (x 16,9): masuk dan keluar dari Jalan Akademi, baris barat 7 petak (3 terisi), 2 petak khusus di utara (MAYOR, OFFICIAL; mobil dinas wali kota), pagar tanaman ke jalur pejalan kaki, lampu, papan "P Â· City Hall Parking". Bisa dimasuki mobil pribadi (ROADS 'Parkir City Hall').
- Kamera di dalam City Hall (revisi pemilik): kamera orang ketiga biasa yang mengikuti pemain (bukan kamera dari luar gedung); kemiringan dibatasi agar kamera selalu di bawah plafon lantai pemain dan tidak tertutup pelat lantai di atas. Dinding ruang tetap memajukan kamera seperti di ruang lain.

### 7.5a Fluent City Grand Square (24 Nov 2026)

Taman tengah kota (blok blk_central_park, x -51,8..59,5, z -89,4..89,6) dirombak jadi alun-alun 8 zona. Semua dekorasi, dilewati jalan kaki biasa; tanpa kendaraan/skateboard yang bisa dinaiki. Jalur taman lama (x -6 dan z 0), pedestrian spine (x 18,5 dan z 30,5), air mancur, kolam, meja piknik, lampu dan bangku dipertahankan.
1. Civic Monument Plaza (-6, 0): monumen abstrak dua bilah miring di tengah kolam air mancur (tiang lama diganti), pelataran batu melingkar r 14.
2. Urban Garden (kolam -32, 42): cincin petak bunga, gazebo (-32, 60), 4 bangku menghadap kolam.
3. Green Recreation Lawn (x -47..-9, z -82..-6): rumput terbuka tanpa pohon, meja piknik (-38,-50) dan (-26,-62), alas piknik.
4. Jogging & Walking Track: lintasan merah bata 2,4 m mengelilingi taman 6 m dari tepi (pohon dan lampu trotoar Avenue Tengah di 3,7 m), papan jarak.
5. Cycling Circuit (oval pusat 38, 58,5; rx 12,5, rz 20): jalur hijau dengan garis putih putus-putus dan simbol sepeda, jalur pejalan kaki x 38 memotongnya di dua zebra, rak sepeda di ujung barat.
6. Skate & Roller Park (x -2,5..15,5, z -80..-57): 3 ramp, 1 rail, kotak dan ledge beton.
7. Children's Playground (x 27..51, z 5..25): perosotan, ayunan, rangka panjat, pagar rendah (masuk dari barat).
8. Community Amphitheater (panggung 38, -77): panggung beratap, tribun 3 tingkat setengah lingkaran menghadap utara.
- Papan nama dwibahasa di tiap zona, papan CENTRAL PARK diganti FLUENT CITY GRAND SQUARE + gerbang di ujung selatan jalur x -6.
- NPC (npc_sesi10): Leo dan Hana di Monument Plaza, Omar di Amphitheater, Rosa duduk di meja piknik; 1 pengunjung duduk dekoratif (addCrowd, pagi).

### 7.5b Grand Square: jalur sepeda hijau dan zona diperbesar (24 Nov 2026)

- Jalur sepeda hijau 2,4 m (0x4f9d6f) di sisi dalam lintasan jogging, mengikuti RINGP pada offset -1,32..-3,72 m (garis tengah -2,52 m), dipisah garis putih 0,12 m, simbol sepeda tiap ~30 m, zebra di setiap tempat jalur pejalan kaki memotongnya (jalur x -6 utara dan selatan, jalur z 0 barat, spine utara dan timur, jalur penghubung x 36). Sirkuit oval tetap sebagai jalur tambahan.
- Zona digeser agar tidak menimpa jalur baru: kolam Urban Garden pindah ke x -28, oval sepeda ke pusat (36, 58,5) rx 11 rz 19, Amphitheater ke x 35,25.
- Zona diperbesar: Monument Plaza 1,4x (pelataran r 19,6, monumen 13 m, kolam r 6,2, 8 bangku di r 15,1); Urban Garden (gazebo 1,4x, dua cincin petak bunga); Green Lawn (pavilion piknik 10 x 7 m di sudut barat laut); Skate Park 1,5x (zona z -78,5..-47, beton penuh); Playground 1,4x (zona x 23..48,5, z 3..27, + bak pasir dan komidi putar); Amphitheater (panggung 16 x 7 m, 5 tingkat tribun sampai r 13,3); Cycling Circuit (3 rak sepeda).
- Pohon acak taman dikurangi jadi ~40: jarak antarpohon >= 9 m, tidak ada pohon dalam r 22 m dari pusat air mancur atau 4 m dari jalur utama, hanya di tepi dan sela zona.
- Belum ada sepeda yang bisa dinaiki di game; jalur hijau ini disiapkan sebagai lintasannya bila mekanik itu dibuat.

### 7.5c Sepeda yang bisa dinaiki di Grand Square (24 Nov 2026)

- Tiga stasiun sepeda di tepi dalam jalur sepeda hijau (selatan 8, 75,5; timur 47, -40; barat -39, 6,5) dan tiga rak di Cycling Circuit. E di rak = naik sepeda: rak jalur hijau -> jalur hijau (lintasan utama), rak sirkuit -> oval (pilihan kedua).
- Sepeda mengikuti garis tengah jalur (tanpa fisika baru): W mengayuh (6 m/dtk, Shift 9 m/dtk), S atau Spasi mengerem, S saat berhenti = putar balik, A/D geser kiri-kanan di dalam lebar jalur, M peta, E turun (di sisi dalam jalur, bukan di lintasan jogging).
- Pemain duduk di sadel dan mengayuh; kamera biasa mengikuti arah sepeda. Mode ui 'bike'; HUD kecepatan di vehHud.

### 7.4aa City Hall mundur, teras dan jalur lobi (24 Nov 2026)

- Fluent City Hall mundur ke belakang: badan x -40..2, z -122,4..-110,4 (dalam 12 m, dulu 16 m), pintu (-19, -110,4). Pelataran depan jadi 15 m (z -110,4..-95,6), sama dengan Fluent Mall.
- Pedestrian spine di belakang City Hall digeser dari z -119,5 ke z -125 (bersama zebra Avenue Tengah); tidak bisa lebih jauh karena bangunan pengisi di x -47..-39, z -136..-127.
- Teras/lobi seperti mall: kanopi 22 x 6,5 m di atas pintu dengan dua tiang di muka gedung, kolom depan dirapatkan ke muka gedung, papan Lobby.
- Jalur lobi setengah elips (lebar 6 m, a 18 m, b 11,4 m) dari Jalan Akademi: masuk di barat, lewat bawah kanopi (zebra, garis kuning drop-off), keluar di timur, sebelum parkir City Hall.
- 3 petak parkir VIP di dalam lengkung timur sumbu pintu (2 terisi mobil dinas), tiang bendera pindah ke barat sumbu pintu.
- Parkir City Hall di timur gedung tetap di tempatnya (z -121,5..-95,2).

### 7.4ab Police Station: interior dua lantai (24 Nov 2026)

Bangunan luar, mobil polisi, Pak Joko di pelataran, dan pintu dari jalan tetap. Ruang jauh x 6650 dibangun ulang dengan pola buildCityHallInterior: dua lantai potongan (tinggi lantai 4,2 m, muka selatan terbuka, pagar kaca), denah lokal 32 x 16 m (x -16..16, z -8..8), ruang di utara (z -8..3) dengan dinding kaca depan dan pintu E, koridor di selatan, tangga di timur (x 12,5..16) dengan pagar pegangan, dipakai dari kedua lantai (panel naik/turun).
- 1F Public Service & Patrol: Reception (x -16..-6, meja melengkung, logo Fluent City Police, kursi tunggu, tanaman), Citizen Service (x -6..2, loket Lost Property Report dan Complaints, komputer, rak formulir), Holding Room (x 2..7, jeruji lantai-plafon, pintu jeruji terkunci, bangku), Patrol Office (x 7..12, meja patroli, komputer, radio).
- 2F Operations & Investigation: Investigation Room (x -16..-8,5, papan kasus, 2 meja), Evidence Room (x -8,5..-4, lemari barang bukti terkunci, rak kotak), Briefing Room (x -4..3, meja panjang, layar), Detective Office (x 3..7,5, meja, komputer, lemari arsip), Chief's Office (x 7,5..12, tambahan: meja besar, kursi kulit, rak).
- NPC: Bu Sari (Reception, dialog baru), Officer Rizal (Patrol), Detective Arman (Detective Office), Chief Surya (Chief's Office), dua warga melapor (Bu Wati di Citizen Service, Pak Rudi di Reception). Pak Joko tetap di pelataran.
- Kosakata: tempat police_1f dan police_2f, 50 kata per lantai (data/npc/police_vocab.json digabung ke vocab.json, id pol1_/pol2_), 10 benda berlabel per lantai, papan kata di dinding timur koridor dekat tangga. Validasi: tools/check-police.js.

### 7.4ac Jalan Akademi jadi jalan besar 2 lajur per arah (24 Nov 2026)

- Jalan Akademi (r_A, Avenue Tengah AV sampai Jalan Timur Tengah AE) naik kelas dari local (6 m, 1 lajur per arah) ke boulevard (14 m, 2 lajur per arah, median), seperti Avenue Tengah. Melebar ke utara saja: simpul AV dan AE pindah dari z -92,4 ke z -96,4, sehingga tepi selatan tetap z -89,4 dan Grand Square tidak berubah. Tepi utara jalan z -103,4 (blok blk_north_academic z1 -103,38).
- Yang mundur 8 m: Fluent City Hall (badan z -130,4..-118,4, pintu -118,4, pelataran 15 m tetap), parkir City Hall (z -129,5..-103,6, semua petak tetap), Fluent Junior High (extent z -122,38..-106,38).
- Spine di belakang City Hall pindah lagi ke z -133,5 (bangunan pengisi blok menghindari spine). Zebra spine di Jalan Akademi otomatis 14 m.

### 7.4ad Perbaikan kecil City Hall (24 Nov 2026)

- Pohon dan lampu trotoar Jalan Akademi (kini boulevard) tidak ditanam di pelataran lobi City Hall dan parkirnya, dan tidak di muka Fluent Junior High.
- Papan kosakata City Hall rata di muka timur dinding sekat x 14 (x 14,11, z -2,4), di belokan menuju lift, di keempat lantai (sebelumnya x 13,95 sehingga terbenam di dinding dan sebagian tertutup poros lift).

### 7.4af Tata letak kampus v2 (25 Nov 2026)

Sumber kebenaran: masterplan-kampus-v2.md (folder proyek). Blok blk_campus dipakai penuh dengan kerangka lokal u = x + 195,61, v = z + 195,61 (v 0 di utara). Interior (x 1400+) tidak diubah; hanya bangunan luar, pintu luar, peta.
- Tahap 1: zona utara (Gedung Olahraga, lapangan sepak bola bertribun utara, Asrama A dan B, Perpustakaan Kampus, Student Center dengan taman kecil 10 m di antaranya), tetap 'segera dibuka'.
- Tahap 2: enam gedung jurusan 34 x 16 m (tinggi 13 m, pintu menghadap sumbu tengah) dan Rektorat 38 x 20 m (tinggi 14 m, pintu ke selatan).
- Tahap 3: Taman Tengah dengan setapak dan dua gazebo, Plaza Utama dengan air mancur dan tiang bendera, jalur pejalan kaki, gerbang, parkir.
- Penyimpangan dari tabel karena pedestrian spine kota di z -37,5 (v 158,1): gerbang di v 150,5..154,5 (tabel 156..160) dan parkir mobil/motor di v 144..155 (tabel 146..160); area kampus di data berhenti di v 155 agar spine tetap di luar area kampus.
### 7.4ah Student Dormitory A, Tahap 1-2 (25 Nov 2026)

Sumber: rancangan-asrama-a.md (folder proyek). Semua teks di dalam game bahasa Inggris.
- Eksterior: Asrama A (u 10..21,5 v 32..52) bisa dimasuki dari pintu muka selatan (ke jalur depan asrama v 52..55); papan "segera dibuka" hanya dihapus untuk Asrama A. Asrama B tetap terkunci.
- Interior pola apartemen: satu ruang jauh per lantai (x 9000 + (lantai-1) x 60, kunci dorm_a, dorm_a_f2..f4), lift pilih lantai ke 4 lantai, tangga (panel lantai yang sama, hanya lantai bersebelahan). Inti lift/tangga di ujung timur.
- Lantai 1 (Tahap 1): Lobby + Reception (meja resepsionis, rak kunci, bangku, papan Directory), Cafeteria (meja kasir, mesin kasir, papan menu, 4 meja makan), Common Room (TV, 2 sofa, meja kopi, Notice Board).
- Lantai 2 (Tahap 2): Shared Kitchen di ujung barat (kompor, kulkas, wastafel, meja makan bersama), lorong dengan 6 pintu kamar (201-206, papan nama dua penghuni tiap pintu). Room 202 bisa dimasuki (ruang jauh tersendiri x 9300: bunk bed, 2 meja belajar + kursi, lemari, rak buku kecil, jendela); 201/203-206 terkunci.
- Lantai 3-4: masih kerangka (lorong kosong, papan "Rooms opening soon"); kamar 302/402, Prayer Room, Study Room, Mini Library menyusul di Tahap 4.
- Belum: NPC dan dialog (Tahap 3), lantai 3-4 isi (Tahap 4), Asrama B (Tahap 5).

### 7.4ag Tata letak kampus v3 (25 Nov 2026)

Sumber kebenaran: masterplan-kampus-v3.md (folder proyek), revisi di atas v2 (7.4af). Kerangka lokal sama: u = x + 195,61, v = z + 195,61. Interior (x 1400+) tidak diubah; hanya bangunan luar, pintu luar, jalan, jalur, peta.
- Tahap 1 (bangunan): lapangan sepak bola u 10..66 v 3..26, Gedung Olahraga u 74..122 v 3..26, Asrama A/B u 10..21,5 / 23,5..35 v 32..52, Rektorat u 40..70 v 33..49 (pintu ke selatan), Perpustakaan Kampus u 76..104 v 32..41, Student Center u 76..104 v 45..54, enam gedung jurusan 25 x 14 m (barat u 9..34, timur u 76..101; v 60..74 / 82..96 / 104..118), Taman Tengah u 38..72 v 54..118, Plaza Utama u 34..76 v 122..135. Taman kecil v2 dihapus.
- Tahap 2 (jalan): jalan keliling dalam kampus (barat u 1..6, timur u 124..129, utara v 27..31, selatan v 137..143), jalan masuk gerbang u 50..60 v 143..163 dua lajur dengan trotoar, gerbang u 44,5..65,5 v 149..155, satu parkir mobil u 107..123 v 74..104 (masuk dari jalan timur). Parkir motor dan parkir/lahan hijau sisi gerbang dihapus. Area kampus = seluruh blok.
- Keputusan (pengguna, 25 Nov 2026): pedestrian spine kota tidak lagi di dalam area kampus (K70). Node "Gerbang Kampus" di trotoar timur jalan masuk gerbang (z -39,5); spine ke timur di jalur kosong depan gerbang (v 155..162,7, area kampus di data berhenti di v 155,2), satu zebra di Avenue Tengah, ke utara di tepi barat Grand Square (x -49,5, di luar lintasan jogging), lalu belakang City Hall (z -133,5). Zebra spine digambar melintasi jalan masuk gerbang.
- Tambahan jalur di luar tabel (agar setiap pintu punya akses): jalur depan pintu asrama u 10..38 v 52..55, lorong Perpustakaan u 76..104 v 41..45 dan u 70..76 v 41..54, jalur Student Center u 72..91 v 55..57, pelataran Rektorat u 50..64 v 49..54, penghubung taman v 76..80 / 98..102 menembus taman, depan Language Academy u 101..124 v 70..73 dan u 101..104 v 73..80, Plaza ke jalan selatan v 135..137. Air mancur Plaza Utama v2 dihapus (air mancur kampus di Taman Tengah).
- Tahap 3 (jalur): sumbu tengah u 57..61 v 49..127, jalur samping taman u 34..38 / 72..76, penghubung antar gedung jurusan v 76..80 / 98..102, setapak asrama u 21,5..23,5 v 52..60; Taman Tengah dengan air mancur di u 55 v 86; pohon dan mahasiswa hiasan mengikuti zona baru.
- Tahap 4 (sepeda): jalur sepeda hijau 1,2 m mengelilingi taman (u 36 dan u 74, v 54..120), dua pos sepeda (4 sepeda tiap pos) di u 36..41,5 dan u 68,5..74, v 123,5..127,5, memakai mekanik sepeda Grand Square (mountBike); sepeda bebas di seluruh kampus.
- Tahap 5 (Language Academy): bangunan luar dan pintu masuk pindah ke kampus u 107..123 v 32..68 (kunci ruang `school`, interior, lift, tutor Jejak, NPC tetap). Keputusan (pengguna): lahan lama di kota menjadi taman kecil dengan bangku, pohon, dan papan "Language Academy pindah ke kampus".
- Tahap 6: peta mini/penuh, CAMPUS_BLD, data tempat `school` (tiba, pintu, taksi), campus_layout.json tanpa label lama.
- Revisi 1 (pengguna, 25 Nov 2026, setelah uji browser): jalan barat kampus u 4..8 (tabel u 1..6 menabrak tiang kereta layang di u 2,5); jalur utara dan jalan selatan mulai u 4. Language Academy u 109..123 (jarak 5 m dari Perpustakaan Kampus dan Student Center; badan dasar z 34..48). Kios Stasiun Kampus (kereta layang) pindah dari z -60 ke z -46,6 (u 6..10, v 146,5..151,5) karena menimpa jalan barat/selatan. Pohon dan lampu kota tidak ditanam di seluruh blok kampus.

### 7.4ae Semua jalan 2 lajur per arah, belokan bus/taksi mulus (24 Nov 2026)

- Kelas collector dan local: lebar 12 m, 2 lajur per arah (lajur 3 m), lane_offset 4,5 (lajur luar). Boulevard tetap 14 m dengan median, lane_offset 5,4 (lajur luar). Garis pemisah lajur putus-putus di kedua arah.
- Arah pelebaran per jalan (ke sisi yang kosong): Jalan Gerbang Kampus ke utara 5 m (simpul -29,4 -> -31,9); Jalan Timur Tengah ke timur 5 m (x 63 -> 65,5; Grand Square tetap); Jalan Niaga ke selatan 5 m (z -117,6 -> -115,1; pelataran mall tetap); Jalan Niaga Tengah ke utara 6 m (z -12,6 -> -15,6); Jalan Hunian ke timur 6 m (x -130,2 -> -127,2); Jalan Pelabuhan ke utara 5 m (z 170,1 -> 167,6); jalan tepi kota (Utara, Barat, Timur) ke luar 5 m (±201,6 -> ±204,1); Jalan Pasar ke dua sisi 2,5 m.
- Yang mundur: Fluent Mall (muka barat ikut blok, mall lebih sempit 5 m), Cafe, Clinic, Terminal (+5 m x), Skyline Tower (+5 m z), Mini Mart, Salon, Garage, Post Office (+2,5 m x), Restaurant (-2,5 m x). Blok dan grid ikut menyempit di sisi jalan yang melebar.
- Lalu lintas NPC menyalip lewat lajur dalam searah (bukan lajur lawan).
- Bus dan taksi: sudut rute dibulatkan (busur), dan arah hadap kendaraan hanya diputar di dekat belokan (dulu diputar sepanjang setengah ruas sehingga kendaraan miring).

### 7.5 Sinkronisasi PLAN dengan game (19 Nov 2026)

Dilakukan di Tahap 1 setelah membandingkan PLAN.md dengan `docs/baseline/npc.json`:
- Ditambahkan ke daftar NPC: Ruby (Apartemen), Bu Ratna / `tutor_jejak` (Language Academy lantai 2), enam dosen pengajar kampus (bagian 2c).
- Bram ditandai pindah ke Kafe (D8); dipindah di game pada Tahap 7 (lihat 7.4d).
- Tidak diubah karena belum diputuskan: Ruby, Daniel, Ms. Reyes, dan Mr. Okafor berdiri di luar ruangan, bukan di interior tempatnya (itu kondisi 1.0 dan tidak diubah 2.0 kecuali ada keputusan).
- Status tabel bagian 2 untuk #4-#11 diperbarui dari "Belum" menjadi "Ada" (semuanya sudah dibangun, lihat CATATAN).

### 7.5b Mode dunia 2.0 (Tahap 5, berflag)

**Sejak rilis 19 Nov 2026 dunia 2.0 adalah bawaan (K54):** `http://localhost:5174/` membuka dunia 2.0; `?world=1` membuka dunia 1.0 (kode 1.0 belum dihapus). Di mode itu semua gedung bernomor berpindah ke `target` (7.4b), jalan dan taksi memakai `road_network_2_0`, kampus di blok kampus, dan Fluent Junior High School (#21) berdiri sebagai kerangka dengan papan "Segera dibuka". Uji: `tools/test-world2.js`.

### 7.6 Data tata ruang

`data/config/city_layout.json` (dibuat di Tahap 2) menyimpan grid masterplan, enam zona (lima distrik + taman tengah), dan satu entri per tempat bernomor (`place_no` mengacu ke tabel bagian 2). Kampus hanya dirujuk ke `campus_layout.json`, koordinatnya tidak diduplikasi. Sejak Tahap 3 tiap tempat bernomor punya akar gedung di `index.html` (`BUILDINGS`): mengubah `x, z, rotation` entri itu memindahkan eksterior, tabrakan, pintu luar, titik tiba, ikon peta, dan penduduk luar ruangan milik gedung (`npcs`); interior tidak ikut. Graf jalan (`road_network`: simpul, ruas, kelas boulevard/collector/local, kecepatan per kelas) juga ada di berkas itu sejak Tahap 4a; isinya masih jaringan 1.0 sampai rancangan 420 m (Tahap 4b) aktif. Setiap perubahan tempat diedit di PLAN.md dulu, lalu di berkas itu, lalu `node tools/sync-dialog.js` dan `node tools/check-city.js` (yang menolak bila ada tempat PLAN tanpa entri atau sebaliknya).
