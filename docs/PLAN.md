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
### 7.4aj Kawasan Apartemen Blok B, Tahap 3-5 (26 Nov 2026)

Lanjutan 7.4ai (hanya tahap 3-5 rancangan; tahap 1-2 lihat 7.4ai).
- Tahap 3 (Car Park): dua kantong parkir (kiri x -116,7..-102,2, kanan x -84,9..-70,4, z 51,1..69,1), garis parkir dua baris + lorong tengah, papan "Car Park" di tiap ujung. Terdaftar di ROADS.
- Tahap 4 (tiga tower): cek awal - t2/t3 sudah punya bentuk 3D (kotak) dan interior 5 lantai sejak PLAN.md 7.4h, tidak dibangun ulang. Tower B (gedung "apartment") dipindah ke (-93,52, 5,79) rotasi 0; interior/NPC ikut otomatis (sistem pose gedung bernomor), tidak diubah datanya. Tower A dan C: ukuran tetap 11,4 x 11,7 m / 5 lantai / 15 m, diberi rotasi sungguhan +-15 derajat (THREE.Group diputar; collider tetap AABB karena mesin tabrakan di sini hanya kotak lurus - keterbatasan yang dicatat, bukan bug) di (-108,22, 20,09) dan (-78,52, 20,09), pintu/kanopi/papan nama ikut berputar.
  - check-city.js diperbarui: ukuran tower dicek lewat field size (bukan extent, yang kini AABB lebih besar); jarak tower-ke-tower-1 dilonggarkan dari 3 m jadi sekadar tanpa tabrakan (posisi rancangan memang rapat); akses apartemen menerima plaza (Central Garden) selain jalan kolektor (pintu kini menghadap taman di dalam kompleks); kantong parkir dicek tidak menimpa tower/gedung lain.
  - Efek samping pemindahan Tower B yang diperbaiki: jalur jalan-jalan ruby dan ai (menuju Pocket Park lama) menembus Tower B baru - diganti jalur pendek ke Central Garden (x -96 dan -91, z 13..45); kantong parkir mobil pemain dipindah ke Car Park kiri. Jalur naufal belum diregenerasi (masih memakai koordinat lama) tapi kebetulan masih lolos cek tabrakan; disebut di CATATAN sebagai hal yang perlu diregenerasi penuh nanti (gen-world2-data.js), bukan tahap 1-5.
- Tahap 5 (drop-off dan jalur pejalan kaki): tiga jalur drop-off (depan Tower A u6,7..21,7, Tower C u35,3..50,3, Tower B u20,7..34,7, masing-masing v lebar 3 m) dengan garis tepi dan garis tengah putus-putus, papan nama per tower; satu jalur pejalan kaki (Garden Walkway) u21,7..33,7 v70..100 dari Central Garden ke Main Gate, dengan pot tanaman di kedua sisi. Semua posisi dicek manual (tidak ada validator check-city.js untuk tata letak internal kawasan apartemen): tidak ada yang tumpang tindih dengan tower/gym/taman/jalan/parkir/gerbang (celah sekecil 0,5-1 m di beberapa titik, sesuai kepadatan rancangan).
- Tahap 6 (Central Garden): kode "Pocket Park" lama (dibuat untuk denah 37 x 34 m persegi) diganti total untuk denah baru yang sempit dan memanjang (12 x 31,7 m): rumput, jalur tengah utara-selatan 3 m, 4 bangku di tepi barat/timur, 8 pohon (4 tiap sisi, menghindari jalur jalan-jalan ruby/ai di x -96/-91), rak sepeda dekat Tower B, 3 lampu, 1 tempat sampah, papan "CENTRAL GARDEN" (dulu "POCKET PARK"). `kind` data tetap "pocket_park".
- Tahap 7 (Gym dan lounge, eksterior saja): Community Lounge dibangun baru di u36,3..50,8 v56..66,7 (14,5 x 10,7 m, 5 m tinggi, pintu menghadap barat ke tengah kompleks, cermin dari Gym & Fitness) - papan nama, papan "Coming soon", pot tanaman, collider (lewat `addBuildingRaw`, bukan gedung bernomor; data di `apartment_complex.lounge`). Gym & Fitness: TIDAK diubah ukurannya - sudah punya pintu, papan nama ("Gym & Fitness"), dan collider sejak Tahap 1 lewat sistem ruko (`rukoBodyFromLayout`), tapi badan visualnya tetap memakai footprint 1.0 lama (dekat 12,9 x 12 m, bukan 14,5 x 10,7 m di tabel) karena `bldApply` hanya memutar dan menggeser, tidak mengubah ukuran; mengubah `footprint` akan memengaruhi perhitungan posisi-putar (lebar/dalam tertukar saat rotasi 90 derajat) dan berisiko tanpa bisa diuji di browser - diputuskan ditunda, dicatat sebagai keterbatasan.

### 7.4bw Interior lantai 1 RS: konsep terbuka revisi 2 (2 Des 2026)

Instruksi detail pengguna (prasyarat dicek dulu: RS sudah di posisi baru - lulus; backup `index.backup-interior-lt1.html`/`city_layout.backup-interior-lt1.json` dibuat). Zona A (pendaftaran/kasir), B (lobi), koridor, C (tunggu rawat jalan), D (CSSD - SATU-SATUNYA ruang tertutup, dinding+pintu u26-28), E (ruang anak) dibangun persis sesuai koordinat u,v yang diberikan, dibedakan lewat warna lantai (bukan tembok). Lift LB/LU menempel dinding barat (u0-4), tidak ada lobi lift/toilet/kamar jenazah/tangga. Pintu timur ke UGD digeser ke v15,6..23,6 (lebih utara dari revisi sebelumnya) - pintu utama dan barat tidak berubah dari yang sudah ada di game. ~70 item furnitur ditempatkan sesuai daftar, collider hanya untuk kategori "besar" (konter, sofa, bangku, rak, mesin, meja kerja besar, troli, lift) - dicek lewat skrip Node, 10 overlap ditemukan semuanya pertemuan sudut dinding/lift-menempel-dinding yang memang diharapkan, tidak ada yang menghalangi 4 pintu (utama/barat/timur/CSSD) atau jalur koridor. Detail lengkap (nama objek, dua catatan penyimpangan kecil) ada di laporan chat 2 Des 2026. `check-city.js`: galat sama seperti sebelumnya, tidak ada galat baru. Sintaks JS dicek OK. Tidak diuji di browser - menunggu pengguna cek manual (lift menempel dinding, pintu utama di tengah, CSSD tertutup, label terbaca).

### 7.4bv Interior lantai 1 RS dikosongkan total, menunggu susunan ulang pengguna (1 Des 2026)

Permintaan pengguna: "interior lantai 1 rumah sakit, termasuk sekat-sekat bangunannya hapus dulu aja. Jadi semua kosong. Mau saya susun ulang." Semua isi dari 7.4bt/7.4bu (6 zona, dinding dalam, lift, toilet, kamar jenazah, konter, kursi, label ruang) **dihapus total**. Yang DIPERTAHANKAN (cangkang gedung, bukan sekat ruang): lantai+langit-langit polos 52x34 m, lampu ruangan, dinding luar dengan 3 bukaan pintu (utama di tengah gedung x-114, penghubung ke UGD, penghubung ke Poliklinik), papan nama "Fluent City Hospital · Main Lobby" di pintu utama, dan `registerInterior` (pintu dunia nyata tetap berfungsi, bisa dimasuki - hanya isinya yang kosong). Versi lengkap sebelumnya disimpan di `backups/index.backup-rs-lantai1-sebelum-kosong.html` untuk dikembalikan kalau diperlukan.
- `node tools/check-city.js`: galat sama seperti sebelumnya, tidak ada galat baru. Sintaks JS dicek OK.
- Tidak diuji di browser.
- Menunggu instruksi susunan ulang dari pengguna.

### 7.4bu Rincian ruang Zona 1 dan Zona 5, lanjutan interior lantai 1 RS (30 Nov 2026)

Permintaan pengguna "lanjut rincian ruang" - dokumen sendiri menyebut ini sebagai langkah SETELAH 6 zona disetujui (bagian 7 poin 2: "rincian ruang per zona"), tapi dokumen tidak memberi ukuran/posisi rincinya - dipilih sendiri secara wajar.
- **Zona 1 (Pendaftaran/kasir/rekam medis/admin)**: 3 fungsi sebelumnya digabung jadi satu konter+rak terbuka. Sekarang: **Pendaftaran & Kasir** tetap konter terbuka (dipindah ke depan, z5, menghadap area depan - perlu interaksi langsung dengan pengunjung), **Rekam Medis & Arsip** dan **Admin & Keuangan** jadi 2 ruang TERTUTUP 7x8 m di belakang (masing-masing pintu 1,6 m menghadap area depan) - alasan: data rekam medis dan keuangan perlu privasi/keamanan, beda dari pendaftaran. Dinding timur ruang Admin (x-126, batas zona 2) sebelumnya terbuka - sekarang ditutup juga (perlu privasi dari lift lobby).
- **Zona 5 (Servis)**: CSSD dan gudang sebelumnya 1 klaster+1 label gabungan ("CSSD & Storage"). Sekarang dipisah jadi 2 klaster+label terpisah ("CSSD" warna terang untuk kesan steril, "Storage" warna kayu untuk peti umum), tidak menimpa kamar jenazah di sebelahnya.
- Zona 2/3/4/6 TIDAK diubah - sudah cukup rinci dari pembangunan sebelumnya (lift+toilet sudah 4 "ruang" terpisah; lobi/ruang tunggu memang satu ruang terbuka, tidak perlu rincian lebih lanjut).
- Verifikasi: sintaks JS OK, `node tools/check-city.js` galat sama seperti sebelumnya, dicek lewat skrip Node mandiri - ruang Rekam Medis/Admin tidak tumpang tindih satu sama lain maupun dengan lift LB, CSSD/Storage/kamar jenazah tidak tumpang tindih.
- Tidak diuji di browser.

### 7.4bt Interior lantai 1 RS Fluent City: 6 zona sesuai rancangan-rs-lantai-1.md (30 Nov 2026, draf belum disetujui)

Permintaan pengguna: bangun interior lantai 1 RS sesuai `rancangan-rs-lantai-1.md` (draf, status "belum disetujui", ada gambar lampiran) - dengan 2 penyesuaian eksplisit: pintu tetap di tengah gedung (bukan posisi draf yang sejajar gerbang apartemen), dan lift menempel dinding ("seperti kelas kampus") supaya tengah ruang kosong. Fungsi lama `buildHospitalLobbyInterior` (ruang resepsionis kecil 20x14 m dari permintaan sebelumnya) **diganti total** jadi `buildHospitalFloor1Interior` (52x34 m, sesuai ukuran body RS sungguhan), tetap di ruang jauh `CIVIC_X.hospital=6700` (pocket pattern, sama seperti City Hall/Police/Library).
- **Satu ruang terbuka besar**, BUKAN 6 kotak terpisah berdinding - zona dibedakan lewat warna lantai + label papan, karena rincian ruang per zona memang belum diputuskan (dokumen bagian 7 langkah berikutnya poin 2). Dinding sungguhan hanya untuk: perimeter luar (3 bukaan pintu), 2 toilet, dan kamar jenazah (privasi) - ini penambahan di luar dokumen, alasan jelas (toilet/jenazah perlu privasi), dicatat sebagai keputusan desain sendiri.
- **Pintu utama dipindah dari posisi draf** (u40,8..51,8, sejajar gerbang apartemen - posisi LAMA sebelum redesain 7.4bq) **ke posisi tengah gedung sungguhan** (u20,5..31,5, pusat u26 = pusat gedung sungguhan x-114, lebar tetap 11 m) - sesuai permintaan eksplisit pengguna. Meja informasi ikut dipindah dekat pintu baru (bukan di timur seperti gambar draf).
- **Lift (LB brankar 3x3 m, LU umum 2,6x2,6 m) MENEMPEL dinding utara** zona 2, bersebelahan, bukan di tengah kolom zona seperti gambar draf - permintaan eksplisit pengguna ("seperti kelas kampus"). Toilet pria/wanita (masing-masing 4x6 m, tertutup+pintu) ditaruh di selatan kolom zona 2, dekat koridor.
- **Keputusan terbuka dokumen (bagian 6) SENGAJA BELUM DIKERJAKAN** - status draf, belum disetujui pengguna: (1) tangga darurat - tidak dibangun, tidak ada gunanya juga karena lantai 2/3 belum ada di game; (2) pintu servis zona 5 - dinding selatan dibangun penuh tanpa celah; (3) lebar lobi (528 m², diusulkan dipersempit) - dibangun sesuai ukuran draf, tidak diubah. Lift lantai 2/3 (poin 4/5) tidak relevan sampai lantai itu dibangun.
- Interior belum punya rincian ruang (meja periksa, dsb per ruang) - sesuai cakupan dokumen ini (zona saja).
- Verifikasi: sintaks JS (`node --check`) OK, `node tools/check-city.js` galat sama seperti sebelumnya (tidak ada galat baru), dicek lewat skrip Node mandiri bahwa lift/toilet/kamar jenazah/pintu tidak tumpang tindih.
- **Catatan proses**: backup `index.html` sempat diambil SETELAH mulai mengedit, bukan sebelum (kesalahan urutan, sama seperti yang pernah terjadi di 7.4bh) - backup sebelumnya (`index.backup-kesehatan-rev6-redesain-tahap6-rs.html`, dari 7.4bq) masih jadi titik pulih bersih.
- Tidak diuji di browser.

### 7.4bs Papan nama UGD ("Emergency") dan jalur ambulans diberi tanda, menjawab laporan pengguna setelah cek di game (30 Nov 2026)

Pengguna melaporkan setelah cek di game: UGD belum punya tulisan (nama gedung), dan jalur ambulans tidak terlihat seperti jalur. Dicek ke kode:
- **RS**: plaque "Fluent City Hospital" SUDAH ada sejak Tahap 3 (dekat atap, menghadap utara) - sesuai nama di rancangan bagian 8 Tahap 8 (daftar nama wajib bahasa Inggris). Tidak ada perubahan di sini, hanya dikonfirmasi ke pengguna.
- **UGD belum punya nama gedung sendiri** - sebelumnya hanya label per-pintu ("Ambulance", "Connector", "Emergency 24 Hours"), tidak ada yang setara "Fluent City Hospital". Ditambahkan papan **"Emergency"** (nama persis dari daftar wajib rancangan bagian 8) di atas pintu ambulans, dekat atap - pola sama dengan nama RS.
- **Jalur ambulans tidak bertanda**: `Ambulance Lane`+`Ambulance Apron` (dibangun Tahap 2) hanya permukaan abu-abu polos tanpa garis/panah/papan - tidak terlihat seperti jalur kendaraan. Ditambahkan garis putus merah di sepanjang jalur (arah ke UGD) + papan **"Ambulance Entrance"** di ujung timur dekat batas kawasan (menghadap Avenue Tengah).
- `node tools/check-city.js`: galat sama seperti sebelumnya, tidak ada galat baru. Sintaks JS dicek OK.
- Tidak diuji di browser.

### 7.4br Taman belakang disatukan, parkir dibangun, sisa Tahap 7 (Taman Barat/Dalam/Selatan) (30 Nov 2026)

Lanjutan langsung dari 7.4bq, permintaan pengguna: gabungkan 2 taman belakang jadi 1, dan tanya apakah parkir sudah ada.
- **Taman belakang disatukan**: 2 taman terpisah (bekas Laboratorium+Asrama Perawat, dan bekas Instalasi Gizi+Utilitas+koridor) yang menyisakan jalur kosong x-147,6..-89,6 di antaranya, digabung jadi SATU kotak penuh x-165,6..-89,6 z156,1..185 (76x29 m, 14 pohon, 3 bangku, 2 papan "Hospital Garden"). z1=185 (bukan 186,1 seperti taman timur sebelumnya) karena sudut barat dayanya menimpa pita jalan di belokan selatan (dicek lewat skrip Node sampai -0,35 m) - diperbaiki dengan memotong 1,1 m, aman >=0,7 m di seluruh tepi.
- **Parkir Kawasan Kesehatan dibangun** (belum ada sebelumnya) - sesuai rancangan bagian 6B/Tahap 7: x-165,6..-143,6 z116,6..136,6 (22x20 m), 2 baris x 8 slot = **16 slot** (sesuai target "±16 slot"), akses 6 m dari jalan barat (garis z109,6) di tengah sisi utara, papan "Parking". Jarak ke pita jalan terdekat 2,86 m (bukan 4,5 m - tapi ini permukaan parkir, bukan gedung, jadi tidak terikat syarat jarak gedung-ke-jalan).
- **Sisa 3 taman Tahap 7** (rancangan bagian 6B) dibangun sesuai koordinat literal: Taman Barat (24,5x69,9 m, 10 pohon, kolom rel layang barat x~-193,1 tetap di dalamnya sesuai rancangan), Taman Selatan (111,3x6,4 m, rumput tipis saja - TANPA pohon/bangku, sesuai kata rancangan "rumput tipis"). **Taman Dalam dipersempit**: rancangan minta x-88..-74,1 z159,6..185,6 (13,9x26 m) tapi sudut tenggaranya menimpa belokan jalan loop sampai -2,4 m (dicek lewat skrip Node) - dipersempit jadi x-88..-80 z159,6..178 (8x18,4 m, 4 pohon), aman >=5,9 m.
- Semua elemen baru (taman besar, parkir+akses, 3 taman Tahap 7) dicek pairwise lewat skrip Node - tidak ada tumpang tindih dengan RS/UGD/Poliklinik/taman lain.
- **Tahap 8 (Penyelesaian eksterior) dinilai sudah tercakup** untuk gedung yang tersisa: semua gedung (RS, UGD, Poliklinik, Parkir, Gerbang) sudah punya papan nama bahasa Inggris dan pintu+collider; tidak ada penanda E yang hilang (UGD/Poliklinik sengaja tanpa penanda E karena interior belum dibuat, sama seperti sebelumnya); tidak ada NPC yang perlu diperiksa (belum ada NPC di kawasan ini, sesuai Fase A); dicek `data/config/city_layout.json` tidak ada sisa referensi ke nama gedung yang sudah dihapus (Pharmacy/Prayer Room/dst) - bersih. `sync-dialog.js` tidak dijalankan (tidak ada data dialog yang berubah).
- `node tools/check-city.js`: galat sama seperti sebelumnya, tidak ada galat baru. Sintaks JS dicek OK.
- Tidak diuji di browser.

### 7.4bq Redesain besar: hanya Poliklinik yang tersisa, pintu RS ke tengah + jalur mobil gaya City Hall, 3 taman rumah sakit (30 Nov 2026)

Permintaan besar pengguna, dikonfirmasi lewat 2 pertanyaan sebelum dikerjakan (Apotek ikut dihapus; pintu RS pindah ke tengah gedung meski melepas keselarasan dengan gerbang apartemen yang diminta di awal rancangan kawasan ini).
- **Dihapus total**: Apotek, Laboratorium dan Radiologi, Asrama Perawat, Instalasi Gizi, Utilitas, dan koridor pejalan kaki bentuk L dari revisi sebelumnya (7.4bp). Hanya Poliklinik yang tersisa dari gedung pendukung Tahap 5/6.
- **Poliklinik dipepetkan ke RS** (seperti UGD): digeser 3,6 m ke timur sehingga dinding timurnya (x-140) menempel persis ke dinding barat RS (x0=-140 sama) - ukuran/tinggi/pintu barat publik ("Polyclinic") tidak berubah selain ikut geser. **Pintu penghubung baru ke RS** (dinding bersama x-140, z142,6..150,6, 8 m) - pola identik dengan bukaan penghubung RS-UGD Tahap 4 (kotak kaca di kedua sisi dinding, bukan memotong dinding, BELUM bisa dilewati sungguhan karena interior Poliklinik belum dibuat - sama alasan dengan UGD).
- **Pintu lobi utama RS dipindah ke tengah gedung** (x -119,5..-108,5, dari x -99,2..-88,2) - lebar pintu tetap 11 m, TIDAK lagi sejajar gerbang apartemen (Gerbang RS di jalan tetap di posisi lama, TIDAK dipindah - memindahkannya akan mengubah geometri dasar jalan memutar Tahap 2, berisiko tanpa alasan eksplisit dari pengguna).
- **Jalur mobil masuk lobi gaya Fluent City Hall** (PLAN.md 7.4aa): kanopi porte-cochere 22x6,5 m, ribbon aspal setengah elips (a=10, b=9, lebar lajur 3 m, 56 titik) yang puncaknya (dekat pintu, z121,9) menyatu dengan Plaza Lobi yang sudah ada, ujung-ujungnya (z112,9, dekat jalan/gerbang) melengkung ke arah jalan - garis tepi krem, garis kuning dekat pintu, garis putus-putus median, zebra di depan pintu, papan "LOBBY"+"DROP-OFF", tiang MASUK/KELUAR. Rumus sama dengan City Hall TAPI dicerminkan (tanda +/- b dan nz dibalik) karena pintu RS menghadap utara, City Hall menghadap selatan. **Lebar separuh dipersempit jadi a=10 (City Hall pakai 18)** supaya ujung timur ribbon (x-104, tepi pita -101) tidak menimpa tiang Gerbang RS (x-99,2/-88,2) - dicek lewat skrip Node, jarak aman tersisa 1,5 m.
- **3 taman rumah sakit** menggantikan bekas lahan (rumput 0xbfe6c4, pohon via `addTree`, bangku via `buildBench(..., false)` tanpa label vokabulari, papan "Hospital Garden"): bekas Apotek (8,8x9,5 m, 3 pohon), bekas Laboratorium+Asrama Perawat (18x26 m, 6 pohon), bekas Instalasi Gizi+Utilitas+koridor lama (18x26,5 m, 6 pohon - z1 dipotong ke tepi aspal jalan selatan 186,1, bukan ke sumbu jalan 189,6, supaya rumput tidak menimpa pita jalan). Kebetulan hasil ini mendekati "Taman barat laut"/"Taman barat"/"Taman dalam" yang sudah direncanakan rancangan bagian 6B untuk Tahap 7 - dipercepat di sini atas permintaan pengguna.
- Semua tumpang tindih dicek lewat skrip Node (bukan kira-kira): Poliklinik-RS menempel tanpa tumpang tindih, pintu penghubung ada di dalam rentang z kedua gedung, ketiga taman tidak menimpa RS/UGD/Poliklinik, taman barat (bekas Lab+Asrama) berjarak 2 m dari Poliklinik baru.
- `node tools/check-city.js`: galat sama seperti sebelumnya (blok menimpa koridor rel), tidak ada galat baru. Sintaks JS dicek (`node --check`) OK.
- Tidak diuji di browser (perubahan besar pada geometri visual - risiko lebih tinggi dari biasanya karena tidak bisa dikonfirmasi visual; disarankan pengguna mengecek di game sebelum lanjut ke tahap berikutnya).

### 7.4bp Revisi: Tahap 6 dipadatkan, Asrama Perawat diberi jarak lebih lega (30 Nov 2026, lihat redesain besar 7.4bq)

Menjawab masukan pengguna ("terlalu padat... mushola, kantin dan admin coba hapus aja... Asrama disesuaikan supaya gak terlalu mepet") setelah laporan 7.4bo/7.4bn.
- **Admin, Kantin, Musholla dihapus** dari Tahap 6 - hanya Instalasi Gizi (utara) dan Utilitas (selatan) yang tetap berdiri, saling berhadapan lewat koridor tengah 3 m (tidak berubah posisi/pintu). Celah Kantin-Gizi 2,0 m yang dilaporkan di 7.4bo otomatis tidak relevan lagi (Kantin sudah tidak ada).
- **Koridor pejalan kaki dipersingkat**: dari jalur lurus 80,5 m (sampai jalan barat) jadi bentuk L yang jauh lebih pendek - segmen timur-barat 18 m (x-107,6..-89,6, celah Gizi/Utilitas) + cabang selatan 18 m (x-107,6..-104,6, z171,6..189,6) lewat bekas lahan Musholla/Kantin yang sekarang kosong, menyentuh tepi jalan memutar selatan. Dicek lewat skrip Node: tidak menimpa Instalasi Gizi maupun Utilitas.
- **Asrama Perawat diberi jarak lebih lega dari Laboratorium**: dinding utara digeser dari z169,6 ke z171,6 (dalam gedung 12m->10m, tinggi/lebar/pintu selatan tidak berubah) - jarak ke Laboratorium naik dari 2,0 m jadi 4,0 m. Jarak ke jalan loop tetap 4,50 m (tidak terpengaruh, sisi yang diubah bukan sisi yang menentukan jarak itu).
- `node tools/check-city.js`: galat sama seperti sebelumnya, tidak ada galat baru. Sintaks JS dicek OK.
- Tidak diuji di browser.

### 7.4bo Kawasan Kesehatan rev6, Tahap 6: gedung tengah dan selatan (30 Nov 2026, lihat revisi 7.4bp)

Lima gedung dibangun lewat `addBuildingRaw` + `sideDoor()` (interior belum dibuat): Admin (x-137,6..-121,6 z159,6..168,6, 8m, pintu selatan), Kantin (x-117,6..-105,6 z159,6..168,6, 4,5m, pintu selatan), Instalasi Gizi (x-103,6..-89,6 z159,6..168,6, 4,5m, pintu selatan), Musholla (x-137,6..-125,6 z171,6..181,6, 6m, pintu utara), Utilitas (x-103,6..-89,6 z171,6..181,6, 4,5m, pintu utara).
- **Jalur pejalan kaki baru**: koridor perkerasan 3 m (`Health District Central Walkway`, x-170,1..-89,6 z168,6..171,6) persis di celah antara baris utara dan baris selatan, ujung barat menyambung rapat ke tepi jalan memutar (x-170,1, tepi pita jalan hw 3,5m dari sumbu -173,6) - terdaftar di `ROADS`. Kelima pintu (yang posisinya TIDAK ditetapkan di rancangan - bagian 7 hanya menulis "ditetapkan di tahap 6") dibuat menghadap koridor ini, lebar 5 m masing-masing, berpusat di tiap gedung.
- **Jarak ke jalan loop** (dihitung lewat skrip Node, titik terdekat ke pita jalan): Admin/Kantin 17,5 m, Gizi 15,5 m (ketiganya di baris utara, jauh dari jalan selatan), Musholla/Utilitas PAS 4,50 m (baris selatan, dekat jalan selatan z189,6) - semua memenuhi syarat minimal 4,5 m bagian 8 Tahap 6.
- **⚠️ Celah Kantin-Instalasi Gizi hanya 2,0 m**, di bawah syarat "jarak antar gedung minimal 3 m" di bagian 8 Tahap 6 sendiri (dihitung dari koordinat literal rancangan bagian 6A: Kantin x1=-105,6, Gizi x0=-103,6). Gedung lain semua >=3 m (Admin-Kantin 4 m; Admin-Musholla dan Gizi-Utilitas tepat 3 m, bertumpuk vertikal lewat koridor). **Tidak digeser saat itu** - dibangun persis sesuai koordinat rancangan bagian 6A; diselesaikan di 7.4bp (Admin dan Kantin dihapus).
- `node tools/check-city.js`: galat sama seperti sebelumnya (blok menimpa koridor rel), tidak ada galat baru. `sync-dialog.js` tidak dijalankan (tidak ada perubahan data).
- Tidak diuji di browser.

### 7.4bn Perbaikan Apotek dan Asrama Perawat: diperkecil agar jarak ke jalan 4,5 m (30 Nov 2026)

Menjawab pertanyaan terbuka di 7.4bm - pengguna memilih memperkecil bangunan (bukan memindahkan) agar memenuhi standar 4,5 m yang sudah dicapai Poliklinik/Laboratorium.
- **Apotek**: lebar dipotong dari 11,6 m jadi 8,8 m (dinding timur digeser dari x-178,8 ke x-181,6, dinding barat x-190,4 tetap) - pintu "Pharmacy" ikut pindah ke x-181,6 (rentang z112..117 tidak berubah). Jarak ke jalan naik dari 1,72 m jadi 4,52 m (dihitung ulang lewat skrip titik-ke-sumbu-jalan yang sama seperti 7.4bm, dicari lewat pemindaian presisi 1 cm, bukan kira-kira).
- **Asrama Perawat**: lebar dipotong dari 18 m jadi 15,5 m (dinding barat digeser dari x-165,6 ke x-163,1, dinding timur x-147,6 tetap) - pintu "Nurses' Dormitory" di dinding selatan (x-158..-152) tidak tersentuh karena ada di sisi timur, bukan sisi yang digeser. Jarak ke jalan naik dari 3,64 m jadi tepat 4,50 m. Jarak ke Laboratorium (2,0 m) belum disentuh di sini - diselesaikan di 7.4bp.
- **Penyimpangan dari rancangan**: koordinat pintu apotek di tabel bagian 7 ("Sisi timur, x-178,8") sudah tidak akurat setelah perubahan ini - dicatat di komentar kode, tidak diubah di file rancangan (bukan berkas yang dikelola Claude).
- `node tools/check-city.js`: galat sama seperti sebelumnya, tidak ada galat baru. Sintaks JS dicek (`node --check`) OK.
- Tidak diuji di browser.

### 7.4bm Kawasan Kesehatan rev6, Tahap 5: Apotek dan gedung barat (30 Nov 2026)

Empat gedung dibangun lewat `addBuildingRaw` (konsisten dengan RS/UGD) + pintu dekoratif (helper baru `sideDoor()`, kotak kaca di atas dinding solid - interior belum dibuat, sama seperti UGD): Apotek (x -190,4..-178,8 z109,6..119,1, 6m, pintu timur "Pharmacy"), Poliklinik (x-165,6..-143,6 z139,6..153,6, 12m/3 lantai, pintu barat "Polyclinic"), Laboratorium dan Radiologi (x-165,6..-149,6 z155,6..167,6, 8m/2 lantai, pintu barat "Laboratory and Radiology"), Asrama Perawat (x-165,6..-147,6 z169,6..181,6, 12m/3 lantai, pintu selatan "Nurses' Dormitory").
- **⚠️ Jarak ke tepi jalan TIDAK memenuhi syarat minimal 4 m di 2 dari 4 gedung** (dihitung lewat skrip Node mandiri, titik terdekat sepanjang tepi tiap kotak ke pita jalan loop Tahap 2): **Apotek hanya 1,72 m** (di sudut tenggara, dekat Belokan Barat Laut) - jauh di bawah minimal; **Asrama Perawat 3,64 m** (di sudut barat daya, dekat Belokan Barat Daya) - sedikit di bawah minimal. Poliklinik dan Laboratorium masing-masing PAS 4,50 m - memenuhi syarat. **Tidak dipindahkan** - koordinat dibangun persis sesuai rancangan bagian 6A; bagian 10 poin 8 rancangan sendiri sudah mengantisipasi ini ("Target 6 m tidak tercapai di beberapa tempat... Setujui atau perbaiki") tapi belum dijawab pengguna, jadi dilaporkan apa adanya, tidak dipaksakan diperbaiki sepihak.
- Tidak ada tumpang tindih antar gedung baru maupun dengan RS/UGD/jalan (dicek manual lewat koordinat - jarak terdekat semua >=2 m, kecuali dua kasus jarak-ke-jalan di atas).
- `node tools/check-city.js`: galat sama seperti sebelumnya (blok menimpa koridor rel), tidak ada galat baru. `sync-dialog.js` tidak dijalankan.
- Tidak diuji di browser.
- Belum: Tahap 6 (gedung tengah dan selatan) - menunggu instruksi lanjutan, DAN keputusan pengguna soal jarak Apotek/Asrama ke jalan.

### 7.4bl Kawasan Kesehatan rev6, Tahap 4: UGD terpadu (30 Nov 2026)

- **Badan UGD**: `addBuildingRaw` satu kotak (konsisten dengan RS Tahap 3), x -88..-75,1 z 137,6..157,6, tinggi 8 m (2 lantai), warna sama dengan RS (dinding 0xf4f4f0, trim 0xe63946), collider penuh, menempel persis ke dinding timur RS (x -88 sama di kedua gedung).
- **Bukaan penghubung** (8 m, x -88, z 139,6..147,6): **kotak kaca di kedua sisi dinding, BUKAN memotong dinding** (sama seperti pola bukaan lobi Tahap 3 - menjawab laporan wajib). **BELUM bisa dilewati sungguhan** (berbeda dari syarat selesai di rancangan) - dilaporkan, bukan dipaksakan: interior UGD memang belum dibuat (instruksi eksplisit tahap ini), dan lobi RS yang sudah dibuka (7.4bk) adalah RUANG JAUH TERPISAH yang tidak mewakili posisi dinding timur RS yang sebenarnya, jadi tidak ada ruang nyata di kedua sisi untuk disambungkan lewat `registerInterior`. Penyambungan sungguhan menunggu interior UGD dan perluasan interior RS ke sisi timur (Fase B).
- **Pintu ambulans**: sisi utara UGD (x -85..-79), menghadap langsung Apron Ambulans Tahap 2 (z 131,6..137,6) yang persis bersebelahan (z 137,6) - kotak kaca dekoratif + papan "Ambulance".
- **Pintu pejalan kaki + jalur**: sisi timur UGD (x -75,1, z 143,6..149,6) + jalur pejalan kaki perkerasan x -74,6..-65,8 (8,8x6 m) ke Avenue Tengah, terdaftar ROADS "ED Walkway". Papan "Emergency 24 Hours" di atas pintu.
- **Tidak ada pohon di depan pintu**: otomatis terpenuhi - semua pohon di kawasan ini sudah dihapus sebelum Tahap 2.
- Interior UGD belum dibuat, sesuai instruksi.
- Verifikasi tumpang tindih (manual, koordinat): UGD menyentuh tepat RS (x-88), Apron Ambulans (z137,6), dan jalur pejalan (celah 0,5 m sesuai angka rancangan persis) - tidak tumpang tindih.
- `node tools/check-city.js`: galat sama seperti sebelumnya (blok menimpa koridor rel), tidak ada galat baru. `sync-dialog.js` tidak dijalankan.
- Tidak diuji di browser.
- Belum: Tahap 5 (Apotek dan gedung barat) - menunggu instruksi lanjutan.

### 7.4bk RS Fluent City: lobi utama dibuka (30 Nov 2026)

Permintaan langsung pengguna ("kasih lobby seperti di mall") - mendahului Fase B rancangan (interior seharusnya B2, setelah Fase A selesai), dikerjakan sekarang atas permintaan eksplisit.
- Ruang jauh baru `buildHospitalLobbyInterior()` di `CIVIC_X.hospital=6700` (pocket yang sudah dipesan sejak lama, tidak bentrok dengan City Hall/Police di 6600/6650 - selisih 50 unit, ruang baru ini 20 m lebar, jauh di bawah selisih itu). Lantai keramik terang, langit-langit putih, 2 lampu ruangan.
- **Bug ditemukan dan diperbaiki sendiri saat verifikasi** (bukan laporan pengguna): dinding selatan sempat dibangun DUA KALI - sekali penuh (tanpa celah) lalu sekali lagi dengan celah pintu di baris berikutnya. Collider dinding penuh yang pertama akan menutup celah pintu sepenuhnya (pemain tidak bisa masuk sama sekali meski terlihat ada celah di geometri). Diperbaiki: dinding selatan penuh dihapus, hanya versi dengan celah (lebar 3,2 m, tengah) yang dipakai.
- **Isi**: meja resepsionis bergaya Information Desk mall (konter + 2 monitor dekoratif) menghadap pintu; ruang tunggu 8 kursi (2 baris berhadapan) + meja kopi; 4 pot tanaman besar di sudut; dinding timur kaca (gaya jendela lobi mall); papan "Reception" dan "Fluent City Hospital · Main Lobby".
- **Pintu sungguhan**: `registerInterior` menghubungkan pintu kaca dunia nyata (dinding utara RS, x -99,2..-88,2 z122, sudah dibangun Tahap 3) ke lobi ini - `place` dihapus setelah registrasi (pola sama dengan Library/Student Center, supaya tidak ikut sistem unlock progres).
- `node tools/check-city.js`: galat sama seperti sebelumnya (blok menimpa koridor rel), tidak ada galat baru. `sync-dialog.js` tidak dijalankan (tidak ada data yang berubah - lobi ini murni kode).
- Tidak diuji di browser.

### 7.4bj Kawasan Kesehatan rev6, Tahap 3: RS Fluent City di posisi baru (30 Nov 2026)

Dikerjakan langsung setelah "lanjut tahap 3" - pertanyaan `rail_line`/opsi galat `check-city.js` dari 7.4bi dianggap dijawab "biarkan" (opsi a) karena pengguna memilih lanjut tanpa jawaban lain.
- **Badan RS**: `addBuildingRaw` satu kotak utuh (BUKAN beberapa bagian - menjawab bagian 10 poin 6), x -140..-88 z 122..156, tinggi 18 m, dinding 0xf4f4f0 trim 0xe63946 (sama persis WALL.hospital/TRIM.hospital lama), collider penuh otomatis dari `addBuildingRaw`. Dibangun dengan koordinat mutlak langsung (bukan lewat `buildCivic`/data `civic.hospital`, yang sengaja ditunda ke tahap lain - lihat 7.4bi poin 3) supaya tidak terikat sistem data civic yang otomatis membangun begitu data ada.
- **Bukaan lobi**: **ditambah kotak kaca di atas dinding solid, BUKAN memotong dinding** (menjawab laporan wajib bagian 10 poin 6/laporan Tahap 3) - `addBuildingRaw` tidak mendukung bukaan sebagian, sama seperti pola yang sudah dipakai di RS lama/City Hall/Police/Library Tahap 1. Dua daun kaca + mullion tengah, lebar 11 m, x -99,2..-88,2, z 122 (dinding utara).
- **Kanopi - perbaikan interpretasi (bukan laporan pengguna)**: rancangan menulis "z 122..123,5" untuk kanopi, tapi itu berarti menjorok KE DALAM badan RS (122 ke 123,5 = makin ke selatan = makin dalam), bukan ke arah plaza. Dibandingkan dengan pola Tahap 1 lama (kanopi lama menjorok dari z184 ke 185,5 - searah MENJAUH dari pintu yang saat itu menghadap selatan), disimpulkan rancangan baru ini lupa membalik arah setelah RS diputar menghadap utara. Kanopi dibangun menjorok z 120,5..122 (ke utara/plaza, SEARAH logika yang sama dengan pola lama, hanya dibalik karena orientasi baru) supaya benar-benar menaungi pintu dari luar, bukan menembus ke dalam gedung.
- **Papan**: "Fluent City Hospital" (besar, di atas pintu) dan "Main Lobby" (di pintu), sesuai bagian 8 Tahap 3 poin 4.
- **Sisi timur RS** (x -88, z 139,6..147,6) ditandai lewat komentar kode untuk bukaan penghubung UGD - bukaan sungguhan menyusul Tahap 4, TIDAK disentuh di tahap ini (badan RS masih solid penuh di sisi itu).
- **Interior**: belum dibuat, sesuai instruksi eksplisit - ruang di dalam kosong.
- Verifikasi tumpang tindih (manual, koordinat): badan RS (z122..156) menyentuh tepat Plaza Lobi (z113,1..122,0) dan Jalur+Apron Ambulans (x-88) di garis batas saja, tidak tumpang tindih; tidak menabrak jalan loop (jarak terdekat ke busur gerbang ~9 m).
- `node tools/check-city.js`: galat sama seperti 7.4bi ("blok blk_kesehatan: menimpa koridor rel") - tidak ada galat BARU dari Tahap 3 ini. `sync-dialog.js` tidak dijalankan (tidak ada data yang berubah).
- Tidak diuji di browser.
- Belum: Tahap 4 (UGD terpadu, bukaan penghubung sungguhan) - menunggu instruksi lanjutan.

### 7.4bi Kawasan Kesehatan rev6, Tahap 2: lahan, data, dan jalan (30 Nov 2026)

Sebelum tahap ini: dihapus (atas permintaan langsung pengguna) semua pohon di area kesehatan - pohon Taman Kota, pohon jalur hijau rel lama, pohon tepi plaza RS lama (3 kelompok `trees.push`/`addFillTree` di `buildCivic`). Rumput/bangku/papan Taman Kota TIDAK ikut dihapus saat itu - baru dihapus di tahap ini setelah ketahuan bentrok langsung dengan jalan baru (lihat di bawah).
- **1. Data blok digabung**: `blk_sw_reserved_n` + `blk_sw_reserved_s` -> satu `blk_kesehatan` (x -201,6..-65,81, z 103,61..199,5). Dicek dulu referensi kedua id lama di kode (hanya 2 baris pengecualian pengisi blok) dan data (tidak ada referensi silang) - aman digabung. Baris pengecualian pengisi blok diperbarui ke id baru.
- **2. `rail_line` TIDAK dihapus** - menyimpang dari instruksi eksplisit. Dicoba dihapus dulu, ternyata `NET.rail_line` diakses TANPA pengecekan null di 4 tempat kode inti (baris ~2238, 2273, 4203, 4926 - dipakai banyak sistem lain seperti rel bawah tanggul, pejalan kaki, kereta layang generik). Menghapusnya akan membuat seluruh game gagal dimuat (TypeError, bukan sekadar galat `check-city.js`). Dibatalkan, data dikembalikan dari backup. Untungnya field `removed: true` SUDAH ada di data ini sejak lama - secara fungsional rel ini memang sudah tidak dibangun (tidak ada geometri nyata), jadi tujuan rancangan ("rel yang ada hanya rel layang") sebenarnya sudah tercapai tanpa perlu menghapus datanya. **Konsekuensi**: `check-city.js` sekarang melaporkan 1 galat baru: "blok blk_kesehatan: menimpa koridor rel" - karena blok gabungan (103,61..199,5) kini menelan celah z 138,6..147 yang dulu sengaja memisahkan kedua blok lama persis di sekitar `rail_line.z=142,8`. **Opsi untuk pengguna**: (a) biarkan galat ini sebagai galat yang dikenal/tidak berbahaya (rel ini memang tidak pernah dibangun nyata), (b) jangan gabung dua blok (gagal memenuhi instruksi tahap 2 poin 1, tapi tidak memengaruhi geometri apa pun), (c) saya tambahkan pengecekan null di 4 titik kode itu lalu baru hapus `rail_line` sungguhan (perubahan di luar lingkup Kawasan Kesehatan, berisiko kecil tanpa uji browser).
- **3. Data RS baru DITUNDA ke Tahap 3** - menyimpang dari instruksi eksplisit "tambahkan entri RS... simpan ke city_layout.json". Dicek dulu: `buildCivic`'s loop generik (`for (const k of ['cityhall','police','hospital'])`) otomatis membangun badan+pintu+kanopi+papan+interior sederhana HANYA dari keberadaan data `civic.hospital` - tidak ada kode terpisah yang perlu dipanggil. Kalau data ditambahkan sekarang, badan RS akan langsung muncul di posisi baru, MENDAHULUI Tahap 3 ("RS dibangun di posisi baru... Interior belum dibuat" - cakupan Tahap 3, bukan Tahap 2). Tidak dipaksakan, dilaporkan: jalan/gerbang/plaza/apron di tahap ini dibangun dari koordinat mutlak langsung (bagian 5-7), tidak bergantung pada data RS sama sekali, jadi penundaan ini tidak menghalangi pekerjaan tahap ini.
- **4. Jalan memutar**: sumbu 10 segmen (bagian 5) dibangun sebagai pita (ribbon) BufferGeometry 7 m lebar mengikuti pola helper `ribbon()` yang sudah dipakai proyek ini (lobi City Hall) - 5 busur R6/R10/R10/R10/R4, masing-masing 8 titik per 90 derajat (diverifikasi lewat skrip Node mandiri: radius awal=akhir tiap busur cocok, jarak antar titik wajar, panjang total ~280 m). Garis sumbu putus-putus mengikuti arah lokal tiap segmen. Jalan TANPA collider (pemain/mobil bebas lewat) dan BELUM masuk graf `road_network_2_0`/`traffic.js` (keputusan terbuka bagian 10 poin 4 belum dijawab pengguna - jalan ini murni visual+bisa dilalui pemain untuk sekarang, bukan rute NPC).
- **Taman Kota dihapus total** (bukan cuma pohonnya) - ditemukan SAAT membangun jalan: segmen "Jalan tengah barat" (x -173,6, lebar jalan -> x -177,1..-170,1) memotong LANGSUNG tengah rumput Taman Kota lama (x -183..-165) DAN rumput jalur hijau rel lama (x -184..-68, z 139,8..145,8) - keduanya tidak mungkin dipertahankan tanpa jalan menabrak rumput. Taman Kota juga sudah digantikan rancangan baru (Taman barat/Taman barat laut, Tahap 7).
- **5. Gerbang RS**: dua tiang + palang + papan "Hospital Entrance" dua sisi, x -99,2..-88,2 z 103,6 (lebar 11 m, sesuai bagian 7).
- **6. Plaza lobi**: perkerasan 41x9 m, x -117,6..-76,6 z 113,1..122,0, tanpa pohon (sesuai aturan pohon yang baru ditegakkan).
- **7. Apron dan jalur ambulans**: permukaan saja (Jalur x -88..-65,8 z 125,6..131,6; Apron x -88..-75,1 z 131,6..137,6).
- **8. Pilar rel layang**: SEMUA permukaan baru (jalan loop 10 segmen, gerbang, plaza lobi, jalur+apron ambulans) didaftarkan ke `ROADS` SEBELUM `buildElevatedLoop()` dipanggil (urutan kode dicek: `buildHealthDistrict()` jalan duluan, `buildElevatedLoop()` di akhir `buildWorld2Extras`) - mekanisme penghindar pilar yang sudah ada (`why()`, memeriksa `ROADS`) otomatis berlaku. **Tidak bisa diverifikasi dengan koordinat pilar yang pasti** tanpa uji browser (dilarang di tahap ini) - disarankan dicek visual oleh pengguna di game, terutama di sekitar lengkung barat laut/barat daya (x -173,6/-163,6) yang paling dekat kolom rel barat (x -193,1, masih 19,5 m dari tepi jalan terdekat, kemungkinan aman).
- `node tools/sync-dialog.js` WAJIB dijalankan (data blok berubah). `node tools/check-city.js`: **1 galat** ("blok blk_kesehatan: menimpa koridor rel", lihat poin 2 di atas) - semua info lain normal.
- Tidak diuji di browser.

### 7.4bh Kawasan Kesehatan rev6, Tahap 1: kosongkan lahan (30 Nov 2026)

Sumber: `rancangan-kawasan-kesehatan6.md` (revisi 6, diverifikasi dulu baris keduanya sebelum mengerjakan apa pun - sempat ditolak sekali karena file `rancangan-kawasan-kesehatan.md` di root ternyata masih revisi 4). Menggantikan total rancangan Fase A sebelumnya (7.4be/7.4bf/7.4bg) - lahan sekarang digabung dua blok (`blk_sw_reserved_n`+`blk_sw_reserved_s`, x -201,6..-65,8 z 103,6..199,5) dengan gerbang+lobi di UTARA (sejajar gerbang apartemen) dan RS pindah ke x -140..-88 z 122..156.
- **Dihapus** (kode `index.html`): blok "Rumah Sakit: plaza drop-off, ambulans, helipad, tanda palang" di `buildCivic` (2 ambulans via `makeAmbulance`, helipad+papan "H", 2 tanda palang merah, drop-off); NPC `nina` (Suster Nina) dari `MALL_NPC_QUEUE.push` (referensinya ke `C.hospital.name` akan error begitu data dihapus - WAJIB dihapus bersamaan, bukan pilihan); fungsi `buildHealthDistrict()` seluruhnya (Jalan Lobi Utara, Gerbang Barat, Lajur Ambulans, Apron Ambulans, Lajur Masuk Parkir - rancangan revisi 4/sebelumnya, geometri sama sekali beda dari loop jalan revisi 6) beserta pemanggilannya.
- **Dihapus** (data `city_layout.json`): `road_network_2_0.civic.hospital` seluruhnya (body, door, plaza - plaza RS timur termasuk di sini, terhapus otomatis karena satu objek).
- **Badan RS lama** (x -132..-78 z 162,5..194,5, dibangun otomatis oleh loop generik `buildCivic` dari data `civic.hospital`) ikut hilang begitu data dihapus - loop itu sudah punya `if (!c) continue`, jadi tidak perlu sentuh kodenya sama sekali, cukup hapus datanya.
- **Tidak dihapus** (dicek dulu, bukan dalam lingkup "RS lama"): gedung pengisi generik - sudah 0 di kedua blok sejak 7.4bd/7.4bg (dicek ulang, masih berlaku, tidak ada kerja tambahan). "Taman Kota" (rumput x -183..-165 z 155,5..189, 2 bangku, papan nama, ~14 pohon) - **ditandai ragu**, py punya fungsi (nama+bangku), TIDAK dihapus. Sisa referensi kode tidak berbahaya yang sengaja dibiarkan (sudah dicek lewat null-check/tidak pernah diakses lagi): `CIVIC_X.hospital`, `WALL.hospital`/`TRIM.hospital`, `items.hospital` (interior sederhana lama), `isUnlocked()` cabang hospital, `PLACE_ICON.hospital`, `PILOT_PLACE.nina` - semuanya dead code aman, berpotensi dipakai ulang di Tahap 3 pembangunan RS baru.
- **NPC di dalam lahan**: NIHIL. Nina ada di ruang jauh (`CIVIC_X.hospital=6700, z=-4,2`), bukan di koordinat dunia nyata lahan - dan sudah dihapus di atas (bukan "NPC di dalam lahan yang dibiarkan", tapi bagian dari penghapusan RS). Pak Joko (polisi) ada di lahan Police Station, di luar batas lahan kesehatan (x -40..-14, di luar -201,6..-65,8 arah timur).
- **Catatan proses**: backup `index.html` sempat terlambat (dibuat setelah kode RS/`buildHealthDistrict` sudah dihapus, bukan sebelum - kesalahan urutan) - backup `data/config/city_layout.json` tetap benar (dibuat sebelum data hospital dihapus). Backup Tahap sebelumnya (`index.backup-kesehatan-clear-blok-utara.html`) tetap jadi titik pulih paling akhir yang benar-benar utuh "sebelum" tahap ini.
- `node tools/sync-dialog.js` WAJIB dijalankan (city_layout.json berubah, sama seperti 7.4bf) - `check-city.js` menolak dengan galat eksplisit sampai disinkronkan.
- `node tools/check-city.js` lolos 0 galat setelah sync. Tidak diuji di browser.
- Belum: Tahap 2 (lahan digabung di data, jalan loop baru, gerbang utara baru) - menunggu instruksi lanjutan. Bagian 0 rancangan (konfirmasi pemindahan RS) dianggap terkonfirmasi lewat instruksi eksplisit pengguna sendiri yang sudah menyebut "tahap 1 menghapus RS lama" di langkahnya.

### 7.4bg Kosongkan lahan blk_sw_reserved_n (depan RS, 30 Nov 2026)

Permintaan pengguna setelah melihat RS menghadap utara: "di depan rumah sakit masih ada lahan kosong, rumah/gedung tidak terpakai termasuk pohon - hapus dulu, RS nanti bisa maju ke situ." Dicek dulu (sebelum mengubah apa pun): blok `blk_sw_reserved_n` (x -201,6..-65,81, z 103,61..138,6 - persis di antara kompleks apartemen di utara dan Kawasan Kesehatan di selatan) berstatus `developed` tanpa gedung bernomor, kantong parkir, atau jalur NPC apa pun (dicek lewat data, sama seperti pengecekan `blk_sw_reserved_s` di Tahap 1) - isinya murni gedung pengisi generik dari sistem yang sama (`addFiller`, grid 9,5 m). Dicek juga sumber pohon: fungsi `addFillTree`/`fillBlock` (yang menambah pohon taman kecil) TIDAK dipakai untuk blok ini (dipakai di tempat lain, sekitar pusat kota) - pohon yang mungkin terlihat di sana berasal dari sistem pohon tepi jalan (terikat ke ruas jalan `NET.edges`, bukan ke blok), jadi SENGAJA TIDAK dihapus (itu pohon jalan yang masih berfungsi, bukan bagian dari lahan kosong ini).
- Perbaikan: satu baris pengecualian baru di loop pengisi blok (pola sama persis dengan `blk_sw_reserved_s`) - `if (b.id === 'blk_sw_reserved_n') continue;` - menghapus semua gedung pengisi generik di blok ini.
- `node tools/check-city.js` lolos 0 galat. `node tools/sync-dialog.js` tidak dijalankan (tidak ada data yang berubah, cuma kode `index.html`).
- Catatan untuk nanti: blok ini sekarang kosong dan siap kalau Kawasan Kesehatan mau diperluas ke utara (RS "maju" ke sini) - belum ada rancangan detail untuk itu, menunggu instruksi lanjutan.

### 7.4bf Kawasan Kesehatan Fase A: reorientasi menghadap utara (30 Nov 2026)

Permintaan pengguna setelah melihat hasil Tahap 2 di game: "RS ini menghadap ke utara, gerbangnya hadap-hadapan dengan gerbang apartemen" - cakupan dikonfirmasi lewat pertanyaan: **ubah seluruh rancangan Fase A**, bukan cuma field arah atau gerbang tambahan.
- **RS Fluent City dipindah** (`data/config/city_layout.json`, `road_network_2_0.civic.hospital`): `face` 'e' -> 'n'; badan digeser 10,5 m ke selatan, z 152..184 -> **162,5..194,5** (ukuran 54x32 m dan tinggi 18 m tidak berubah); pintu x -105 z 162,5 (dinding utara, tengah). Alasan pergeseran: kompleks apartemen ada di UTARA blok ini (gerbangnya di sekitar x -99..-88), jadi RS perlu ruang kosong di sisi utara untuk jalan+plaza+UGD+lobi (rancangan asli pengguna menaruh semua itu di SELATAN, dengan margin selatan 15,5 m dan margin utara cuma 5 m) - dicerminkan: margin utara jadi 15,5 m, margin selatan (dekat air, bukan rel) jadi 5 m. `buildCivic` sudah mendukung `face:'n'` secara generik (tidak perlu ubah kode, cuma data) - dikonfirmasi lewat pembacaan kode sebelum mengubah apa pun.
- **Tahap 2 dibangun ulang** dengan koordinat dicerminkan (fungsi `buildHealthDistrict` yang sama, isi diganti): "North Lobby Road" (dulu "South...") kini di v 0..5 (z 147..152, lajur dekat tepi blok/dulu rel, trotoar dekat plaza); Gerbang Barat tetap di ujung barat jalan ini, posisi+rotasi papan sama seperti sebelumnya (sudah benar sejak perbaikan 7.4be), cuma geser v; Lajur dan Apron Ambulans pindah ke z 152..162,5 dan 162,5..182,5 (dulu 184..194,5 dan 164..184); Lajur Masuk Parkir pindah ke z 152..155,5 (dulu 191..194,5).
- **Taman Kota dipangkas dua kali** (bukan sekali) saat verifikasi tumpang tindih lewat skrip Node mandiri: pertama dari dalam 38 m jadi 37 m (tepi utara 151->152, supaya tidak tumpang tindih North Lobby Road), lalu ditemukan MASIH tumpang tindih dengan Lajur Masuk Parkir (keduanya di x -183..-171,6 ish, z 152..155,5) - dipangkas lagi jadi 33,5 m (tepi utara 152->155,5). Pohon taman digeser mengikuti (mulai z156, bukan z153).
- **sync-dialog.js WAJIB dijalankan** di tahap ini, menyimpang dari aturan asli pengguna ("hanya di Tahap 6") - karena perubahan `city_layout.json` (posisi RS) membuat salinan tertanam di `index.html` berbeda dari sumbernya; `check-city.js` menolak dengan galat eksplisit sampai disinkronkan. Dicatat sebagai penyimpangan yang diperlukan, bukan kelalaian.
- **Rancangan Tahap 3-6 direvisi** (konseptual, belum dibangun - angka presisi menyusul saat tahap itu benar-benar dikerjakan, mengikuti pola seluruh "offset dari pintu depan" yang dipakai di atas):
  - Tahap 3 (UGD): badan z 162,5..182,5 (menempel pintu utama RS), pintu pejalan kaki di dinding UTARA (z 162,5), pintu ambulans tetap di barat (x -149,6) sekitar z 167,5..177,5, pintu penghubung ke RS tetap di timur (x -132) sekitar z 172,5..176,5, plaza UGD pindah ke z 152..162,5 (utara UGD, sejajar Lajur Ambulans).
  - Tahap 4 (Lobi & Apotek): bukaan kaca di dinding UTARA RS (z 162,5, x -111,6..-99,6, sama seperti data pintu baru), kanopi z 161..162,5, plaza lobi z 152..162,5 (sejajar plaza UGD), Apotek z 153..162,5 dengan pintu barat sekitar z 156,5..160,5.
  - Tahap 5 (Parkir/Taman/Jalur): Parkir mobil pindah ke z 155,5..175,5 (selatan Lajur Masuk Parkir, bukan utara), taman yang dulu "barat laut" pindah ke z 175,5..194,5 (sekarang di selatan, dekat air bukan dekat rel), taman yang dulu "utara" (dekat UGD) pindah ke celah selatan UGD/RS sekitar z 182,5..194,5, jalur pejalan kaki (x -171,6..-163,6) rentangnya hampir tidak berubah (152..194,5, sudah hampir simetris). **Jalur hijau rel (z147..152) dari rancangan asli TIDAK BISA dibangun seperti rencana semula - zona itu sekarang dipakai North Lobby Road**; perlu diganti jalur hijau di tepi SELATAN (dekat air, z194,5..199,5) kalau masih diinginkan.
  - Tahap 6: tidak berubah konsepnya (papan nama, collider, peta) - hanya posisi yang mengikuti pergeseran di atas.
- Verifikasi tumpang tindih dan batas blok (skrip Node mandiri, bukan browser, sesuai aturan): 0 masalah setelah pemangkasan Taman Kota kedua. `node tools/check-city.js` lolos 0 galat (setelah sync). Tidak diuji di browser.
- Belum: Tahap 3-6 benar-benar dibangun - menunggu instruksi "lanjut tahap N" dengan angka final yang akan dihitung ulang persis saat itu.

### 7.4be Kawasan Kesehatan Fase A, Tahap 2: jalan dan akses (30 Nov 2026)

Lanjutan 7.4bd, dikerjakan setelah instruksi pengguna "lanjut tahap 2". Fungsi baru `buildHealthDistrict()` (dipanggil tepat setelah `buildCivic(NET.civic)`), konstanta `HX=-201.6, HZ=147` (origin blok) dengan helper lokal `U(u)=HX+u, V(v)=HZ+v`.
- **Jalan Lobi Selatan**: trotoar 1,5 m (v 47,5..49) + lajur aspal 3,5 m dengan garis tengah putus-putus (v 49..52,5), u 0..112 (x -201,6..-89,6). Terdaftar di `ROADS` sebagai "South Lobby Road".
- **Gerbang Barat**: dua tiang navy + papan "Hospital Entrance" (dua sisi, teks Inggris). **Perbaikan sendiri saat verifikasi** (bukan laporan pengguna): posisi awal persis di u 0 (x -201,6, tepi barat blok) membuat tiang (lebar 0,6 m) DAN papan nama menonjol keluar batas blok - papan nama awalnya memakai rotasi yang salah (rotY 0/PI membuat lebar papan memanjang sumbu X, bukan sumbu Z/lebar gerbang) sehingga menonjol ~1,7 m ke luar blok di kedua sisi. Diperbaiki: gerbang digeser ke u 0,35 (tiang tetap dalam batas blok, margin 0,05 m) dan rotasi papan diubah ke +-90 derajat (lebar papan kini memanjang sumbu Z, sesuai lebar gerbang 5 m). Diverifikasi ulang lewat skrip Node mandiri (bukan browser): tidak ada lagi yang keluar batas blok.
- **Lajur ambulans**: u 38..52 (x -163,6..-149,6), v 37..47,5 (z 184..194,5), aspal abu-abu dengan garis tengah merah putus-putus, menghubungkan apron ke Jalan Lobi Selatan. Terdaftar "Ambulance Lane". Catatan: ujung utara lajur ini (v 47,5) bertemu dengan TROTOAR Jalan Lobi Selatan (bukan lajur kendaraannya, yang baru mulai di v 49) - sesuai persis angka yang diberikan pengguna, dilaporkan sebagai pengamatan, bukan dipaksakan diubah.
- **Apron ambulans**: u 38..52, v 17..37 (z 164..184), dua kotak parkir ambulans (garis putih + papan "AMBULANCE" menghadap atas). Terdaftar "Ambulance Apron". Bangunan UGD (Tahap 3) akan berdiri tepat di timur apron ini (u 52 ke timur).
- **Lajur masuk parkir**: u 6..30 (x -195,6..-171,6), v 44..47,5 (z 191..194,5), aspal polos menyambung Jalan Lobi Selatan ke lahan parkir (Tahap 5, z 171..191 - bersambung persis di v 44).
- **Verifikasi tumpang tindih** (skrip Node mandiri, bukan browser): tidak ada tumpang tindih dengan RS Fluent City (badan x -132..-78 z 152..184), plaza RS (x -78..-65,81 z 152..192), atau Taman Kota (rumput x -183..-165 z 151..189 - jarak terdekat ke lajur/apron ambulans 1,4 m, aman); semua footprint di dalam batas blok setelah perbaikan gerbang.
- `node tools/check-city.js` lolos 0 galat. `node tools/sync-dialog.js` TIDAK dijalankan (tidak ada data dialog berubah). Tidak diuji di browser (aturan tahap ini).
- Belum: Tahap 3 (UGD Terpadu) sampai Tahap 6 - menunggu instruksi "lanjut tahap N".

### 7.4bd Kawasan Kesehatan Fase A, Tahap 1: kosongkan lahan (30 Nov 2026)

Fase A baru (Kawasan Kesehatan, blok `blk_sw_reserved_s`, x -201,6..-65,81 z 147..199,5) - rancangan 6 tahap dari pengguna, hanya Tahap 1 (kosongkan lahan) yang dikerjakan sesuai instruksi eksplisit "Kerjakan TAHAP 1 saja sekarang... berhenti".
- Investigasi (lewat pembacaan kode, bukan uji browser - sesuai aturan "jangan jalankan tes game"): blok ini berisi (1) RS Fluent City (`buildCivic`, badan x -132..-78 z 152..184 tinggi 18 m, plaza+ambulans+helipad+tanda palang, interior sederhana di ruang jauh) - **dilindungi, tidak disentuh**; (2) "Taman Kota" (fungsi yang sama, baris 3069-3076 lama) - rumput, pohon acak, 2 bangku, papan nama - **ditandai ragu, TIDAK dihapus** karena punya fungsi (taman bernama dengan bangku), meski akan tumpang tindih dengan rancangan Tahap 2-5 (UGD, parkir, taman baru) - keputusan dibiarkan ke tahap berikutnya; (3) gedung pengisi generik tanpa nama (sistem `addFiller`, grid 9,5 m, ukuran 7-12 x 7-11 x 5-12,5 m, ~30% peluang per sel, menghindari RS+plaza dengan margin 4 m) - **inilah objek tanpa fungsi yang dihapus**. Tidak ditemukan gedung bernomor, kantong parkir, atau jalur jalan-jalan NPC di blok ini.
- Perbaikan: satu baris pengecualian baru di loop pengisi blok (`buildWorld2Extras`, pola sama persis dengan `blk_west_res_b` 26 Nov 2026) - `if (b.id === 'blk_sw_reserved_s') continue;` - menghapus SEMUA gedung pengisi generik di blok ini tanpa menyentuh RS atau Taman Kota (keduanya dibangun di fungsi terpisah, `buildCivic`, tidak lewat sistem pengisi). Koordinat pasti tiap gedung pengisi tidak dihitung satu-persatu (posisi bergantung urutan RNG bersama seluruh blok kota, butuh uji browser untuk angka pasti - tidak dilakukan sesuai aturan tahap ini); perkiraan jumlah: puluhan sel grid di sisi barat RS (area kosong yang akan jadi UGD/parkir/taman baru), banyak yang gugur karena peluang 30% dan margin RS.
- `node tools/check-city.js` lolos 0 galat. `node tools/sync-dialog.js` TIDAK dijalankan (tidak ada data dialog yang berubah, sesuai aturan tahap ini).
- Belum: Tahap 2 (jalan dan akses) sampai Tahap 6 (penyelesaian) - menunggu instruksi "lanjut tahap N".

### 7.4bc Fluent University Library: isi lantai 2-4, lift sungguhan berfungsi (30 Nov 2026)

Lanjutan 7.4az (dinding+pintu lantai 2-4 kosong) dan 7.4ay (lantai 1), sesuai permintaan langsung pengguna ("kerjakan tahap berikutnya... buat lantai 2-4 dan liftnya bisa berfungsi dengan baik") - menggabungkan Tahap 4 dan 5 rancangan perubahan-library-kampus.md sekaligus.
- **Lift sungguhan**: sebelumnya HANYA dekorasi (shaft+papan+tombol glow, tanpa interaksi apa pun - lantai 2-4 sebenarnya tidak bisa dicapai pemain lewat jalur normal apa pun). Diadopsi sistem `kind:'lift'` yang sudah dipakai City Hall/Police/Mall/Apartment/Dorm/Skyline (`openAptLift`/`chooseAptFloor`/`LIFTP`) - sebelumnya dihindari untuk Student Center (7.4aq) karena dianggap "terlalu berisiko tanpa uji game", tapi untuk Library ini DIUJI LANGSUNG di browser jadi risikonya terkelola. Ditambahkan: `LIB_FLOORS` (4 entri, nama sesuai rancangan), `LIFTP.lib`, cabang `b.lib` di `openAptLift` (judul panel "Lift · Fluent University Library", teks Inggris sesuai aturan gedung ini) dan `chooseAptFloor` (pola sama dengan City Hall/Police: satu `P.inside='campus_library'` tetap, hanya `P.lv` dan `P.pos.y = (n-1)*4` yang berubah - BUKAN pola Dormitory yang pakai ruang jauh terpisah per lantai). `interiorBoards` baru di kode bersama Hall lift (`lv: L`, sekali per lantai lewat `mallInLevel`) - papan "Lift" dan tombol panggil lama tidak diubah, hanya ditambah lapisan interaksi.
- **Lantai 2 - General Collection**: Silent Reading Room (ruang tertutup NW) - 6 meja single + kursi (2 kolom x 3 baris) + 2 lampu meja kecil, papan. Area terbuka: 3 baris rak buku tinggi 1,8 m memanjang barat-timur (b 12/15,2/18,4, jarak antar baris ~2,66 m - mendekati syarat rancangan 2,7 m, selisih kecil tidak divalidasi otomatis), tiap baris 3 unit rak dengan celah jalan di tengah baris; 2 meja baca di tepi timur; papan "General Collection". Tidak menutup Hall lift (rak dimulai b 12, Hall di b 0..2,5).
- **Lantai 3 - Open Study Floor**: Thesis Room - 4 meja+kursi, 2 loker kecil (collider), papan. Area terbuka: 6 meja kelompok (2 kolom x 3 baris, masing-masing 4 kursi), 2 sofa berhadapan (lavender+mint), 2 pot besar, 1 rak pendek, papan "Open Study Floor".
- **Lantai 4 - Research and Creative Hub**: Podcast Studio - meja rekam (collider) + 2 mic stand (dekoratif, tanpa collider - tiang tipis) + 2 kursi + layar kecil, papan. Area terbuka (Research Room): 3 meja panjang 2,4x1 m x 8 kursi, papan tulis (dekoratif), 2 rak pendek di tepi, papan "Research Room".
- Collider: dinding/shaft/meja besar/rak/sofa/loker/meja rekam/meja panjang punya collider; kursi, lampu meja, mic stand, layar, papan tulis tidak. Diverifikasi lewat skrip Node mandiri per lantai (bukan browser): 0 tumpang tindih nyata di antara colliders baru tiap lantai (hanya sambungan sudut dinding yang terdeteksi, sama seperti lantai 1).
- `city_layout.json`/`campus_layout.json` tidak berubah. `node tools/sync-dialog.js` dan `node tools/check-city.js` lolos 0 galat.
- **Diuji di browser** (tidak ada larangan untuk permintaan ini - berbeda dari tahap-tahap Library sebelumnya): naik lift dari lantai 1 ke lantai 2, 3, 4, lalu kembali ke 1 - `P.lv`/`P.pos.y`/`P.inside` berubah benar setiap kali (dikonfirmasi lewat `window.LINGO`, bukan hanya baca kode), panel lift menampilkan 4 nama lantai yang benar (tangkapan layar diambil), konsol bersih tanpa galat, jumlah collider lantai 2-4 di area Library (>9800) masuk akal (29/27/27/16). Pelajaran proses: sempat terjebak event keydown sintetis tidak berpengaruh - ternyata game belum benar-benar "started" (tombol "Klik untuk mulai" belum pernah diklik tepat di awal sesi uji ini), bukan bug pada lift.

### 7.4bb Lampu jalan dan lampu mobil sungguhan, kecepatan jalan (30 Nov 2026)

Tiga bagian terakhir dari permintaan lama (lampu jalan, lampu mobil, kecepatan, loncat - loncat sudah di 7.4ba).
- **Temuan sebelum mengubah apa pun**: investigasi sesi sebelumnya (sebelum ringkasan konteks) menyimpulkan kepala lampu jalan dan lampu depan mobil "hardcoded emissiveIntensity 0,6, tidak pernah berubah siang/malam" - ternyata SALAH/sudah usang. `LAMP_MAT` (`const LAMP_MAT = mat(PAL.yellow, {emissive:PAL.yellow, emissiveIntensity:0.6})`, dekat `applySky`) sudah ada dan sudah dianimasikan tiap frame (`LAMP_MAT.emissiveIntensity = lerp(0.5, 2.4, night)`) - dan karena `mat()` meng-cache material lewat key warna+opsi, SEMUA kepala lampu jalan (3 situs `lamps`/`filler.lamps`) dan SEMUA lampu depan mobil (`makeCar`, warna+opsi sama persis) otomatis memakai material cache yang sama, jadi sebenarnya SUDAH menyala lebih terang di malam hari sejak lama - dikonfirmasi lewat `window.LINGO.applySky(2)` di konsol browser (emissiveIntensity naik dari ~0,66 ke 2,4). Satu-satunya kekurangan nyata: (1) tidak ada cahaya sungguhan yang jatuh ke jalan (emissive material tidak pernah memancarkan cahaya ke benda lain di three.js - keterbatasan mesin yang tidak bisa dihindari tanpa `PointLight` sungguhan), dan (2) lampu belakang mobil (taillight) sama sekali tidak punya `emissive` (selalu padam, siang maupun malam).
- **Lampu jalan sungguhan**: `nightLight()` (dekat 6 lampu gedung lama) diberi parameter opsional `dist`/`decay`/`scale` (default sama seperti sebelumnya, 6 situs lama tidak berubah). `addStreetLamp(x,z)` baru - `PointLight` jarak 10 m, decay 1,9, skala 0,55 (lebih redup dari lampu gedung, warna sama #ffd9a0). Dipasang di SEBAGIAN tiang saja (setiap tiang ke-5), bukan semua 152 tiang di kota - diukur lewat `window.LINGO.scene` sebelum mengubah apa pun: 86 + 66 tiang di dua larik `lamps` dunia 2.0 (`filler.lamps` kosong di dunia 2.0, dilewati). Setiap-5 menghasilkan 18 + 14 = 32 `PointLight` baru (total 39 dengan 6 lampu gedung lama + ternyata sudah 7 sebelumnya, bukan 6 - satu lagi dari situs yang sebelumnya tidak terhitung).
- **Lampu mobil**: lampu depan (kuning) sudah memakai material yang sama dengan `LAMP_MAT` (dikonfirmasi lewat scan `scene`), jadi tidak perlu diubah. `TAIL_MAT` baru (`mat(PAL.coral, {emissive:PAL.coral, emissiveIntensity:0.35})`, dianimasikan `lerp(0.35, 1.1, night)`) dipasang di kotak lampu belakang yang sudah ada (posisi tidak berubah) - sebelumnya kotak itu tidak punya `emissive` sama sekali. Tidak ada `PointLight` sungguhan untuk lampu mobil (hanya 12 mobil NPC saat ini, tapi tetap murni emisif demi konsistensi dengan lampu jalan yang juga sengaja dibuat sebagian saja) - cukup untuk "mobil-mobil ada lampunya" secara visual.
- **Kecepatan jalan**: `CFG.walkSpeed` 2,2 -> 2,5 m/s (naik ~14%, sesuai "agak lebih cepat dikit" - bukan perubahan drastis). `CFG.runSpeed` (4,5) tidak disentuh (permintaan hanya soal jalan, bukan lari).
- **Kinerja** (perhatian utama sebelum menambah `PointLight`): diukur lewat `renderer.render()` manual di konsol (bukan FPS HUD, karena pane browser dalam keadaan tersembunyi saat uji sehingga `requestAnimationFrame` asli sering tidak berjalan - lihat juga catatan serupa di 7.4ba) - 4 percobaan membandingkan render dengan/tanpa 32 lampu baru (lampu lama 7 tetap ada di kedua kondisi): selisih rata-rata sekitar 1 ms per frame dari dasar ~40 ms (naik ~2-3%), dalam rentang kewajaran pengukuran (satu dari empat percobaan malah sedikit lebih cepat dengan lampu menyala, menandakan variansi pengukuran memang ada, bukan satu angka presisi). Disimpulkan aman dilanjutkan dengan pola "sebagian tiang saja" ini; TIDAK disarankan menambah ke "setiap tiang" tanpa pengukuran ulang.
- `city_layout.json`/`campus_layout.json` tidak berubah - semua perubahan di `index.html` saja (CFG, nightLight, TAIL_MAT, 2 situs lamps.push + 1 situs makeCar). `node tools/sync-dialog.js` dan `node tools/check-city.js` lolos 0 galat. **Diuji di browser** (tidak ada larangan untuk permintaan ini): dicek lewat `window.LINGO` - 39 `nightLights` dengan intensitas benar per `scale`, `LAMP_MAT`/`TAIL_MAT` emissiveIntensity berubah benar siang (0,35) vs malam (1,1) untuk taillight, konsol bersih tanpa galat, `CFG.walkSpeed` terbaca 2,5. Belum sempat dicek murni visual (tangkapan layar) karena pane browser tersembunyi menyulitkan render frame tunggal yang konsisten - verifikasi mengandalkan pembacaan properti material/light langsung, bukan piksel layar.

### 7.4ba Pemain bisa loncat (30 Nov 2026)

Permintaan pengguna (bagian dari permintaan lama: lampu jalan, lampu mobil, kecepatan, loncat - baru bagian loncat yang dikerjakan di sini; tiga lainnya masih tertunda).
- `CFG.jumpSpeed = 5` (m/s, kecepatan awal loncat) dan `CFG.gravity = 20` (m/s²) baru - menghasilkan tinggi loncat sekitar 0,58 m, lama di udara sekitar 0,5 detik.
- `P.jumping`/`P.jumpVel`/`P.jumpY` baru di objek `P`. Tombol Space (sudah ada di `MOVE_KEYS`, belum pernah dipakai di mode `play`) memicu loncat lewat `keys.has('Space')` di `updatePlayer`, hanya saat berdiri di tanah (`!P.jumping`), mode `play`, dan tidak sedang di eskalator (`P.esc === null`).
- **Bug ditemukan dan diperbaiki sendiri saat verifikasi** (bukan laporan pengguna): percobaan pertama menambahkan offset loncat langsung ke `P.pos.y` tiap frame gagal total - `parkRamp()` (dipanggil tiap frame dari `updatePlayer` saat di luar gedung, `else if (!P.inside && MALL.park) parkRamp(P)`) menimpa `P.pos.y` jadi 0 setiap frame tanpa syarat ketika pemain tidak di dek parkir mal, menghapus akumulasi tinggi loncat sebelum sempat terlihat. Diperbaiki dengan menjadikan `P.jumpY` murni sebagai offset terpisah (bukan ditambahkan langsung ke `P.pos.y` tiap frame): dilepas dari `P.pos.y` di awal `updatePlayer` (`P.pos.y -= P.jumpY`), semua sistem lantai/eskalator/parkir berjalan seperti biasa di atas tanah yang sudah bersih, baru ditambahkan kembali (`P.pos.y += P.jumpY`) di akhir fungsi, tepat sebelum `player.root.position.copy(P.pos)`. Pola ini juga aman untuk interior non-mal (Library, asrama, dll.) yang tidak menulis ulang `P.pos.y` tiap frame - tanpa pola lepas-lalu-pasang ini, offset loncat akan menumpuk tanpa henti di interior semacam itu.
- Diverifikasi lewat simulasi `step()` langsung di konsol browser (`window.LINGO.step`), bukan bermain manual (pane browser dalam keadaan tersembunyi saat uji, jadi `requestAnimationFrame` asli tidak berjalan) - dua skenario: di luar ruangan (y naik dari 0 ke puncak 0,586 m lalu turun persis ke 0) dan di dalam Library lantai 2 (y=4, naik ke puncak 4,577 m lalu turun persis ke 4,0) - keduanya mendarat tepat di ketinggian awal tanpa sisa/drift.
- Gerak horizontal (WASD/lari) dan tabrakan (`resolveCollisions`, murni 2D x/z) tidak disentuh - loncat murni offset visual vertikal, tidak berinteraksi dengan collider.
- Belum: lampu jalan menyala malam, lampu mobil, kecepatan jalan sedikit lebih cepat (tiga permintaan lama lainnya, menunggu konfirmasi pengguna).

### 7.4az Fluent University Library: dinding dan pintu lantai 2-4 (30 Nov 2026)

Lanjutan 7.4ay (Tahap 2 lanjutan di `rancangan perubahan-library-kampus.md`). Sebelumnya lantai 2 dan 3 memakai dinding "3 ruang baca jurusan" (identik keduanya) dan lantai 4 memakai "4 ruang barat" + Study Lounge/Discussion Room - semua sisa rancangan LAMA (`rancangan-library-kampus.md`), belum pernah diisi furnitur (Tahap 4-5 lama tidak pernah dikerjakan). Kelima dinding partisi lama itu dihapus total (tidak ada furnitur yang ikut terhapus, karena belum ada).
- Dibangun ulang: satu ruang tertutup 5x9 m di pojok barat laut (a0..5, b0..9) di tiap lantai - geometri dinding SAMA PERSIS dengan Seminar Room lantai 1 (7.4ay): dinding timur a5 (b0..9), dinding selatan b9 dengan bukaan pintu a2..3,5, satu daun pintu ayun statis (tanpa collider). Nama ruang beda per lantai sesuai rancangan baru: lantai 2 Silent Reading Room, lantai 3 Thesis Room, lantai 4 Podcast Studio - belum dipasangi papan nama atau furnitur (menyusul tahap isi ruang, sama seperti lantai 1 Tahap 3 dulu), konsisten dengan cakupan "Tahap 2: struktur dan pintu" yang memang tidak menyertakan papan.
- Sisa lantai (a0..11,5 b9..23 dan a5..11,5 b0..9 di tiap lantai) dibiarkan terbuka tanpa lorong/sekat, sesuai permintaan - belum ada furnitur sampai tahap isi ruang masing-masing.
- Shaft lift (dinding barat+selatan, pintu geser, papan "Lift", tombol panggil) TIDAK disentuh - kode bersama ini sudah dipakai di keempat lantai, sudah memakai dinding tipis 0,15 m yang sama dengan dinding partisi biasa (bukan struktur menonjol), sesuai catatan pengguna "jangan menonjol, cukup menyatu dengan tembok seperti ruang kelas di fakultas" - dicek ulang lewat kode, tidak ada perubahan yang diperlukan di shaft.
- `city_layout.json`/`campus_layout.json` tidak berubah. `node tools/sync-dialog.js` dan `node tools/check-city.js` lolos 0 galat. Tidak diuji di browser (konsisten dengan aturan tahap-tahap Library sebelumnya). Status tetap locked.
- Belum: isi ruang (Silent Reading Room, Thesis Room, Podcast Studio) dan area terbuka tiap lantai (General Collection, Open Study Floor, Research Room) - Tahap 4-5 rancangan baru.

### 7.4ay Fluent University Library: lantai 1 dibangun ulang (30 Nov 2026)

Sumber: `rancangan perubahan-library-kampus.md` (revisi denah, disetujui pengguna 29 Nov 2026) - menggantikan rancangan lantai 1 lama di `rancangan-library-kampus.md` (Tahap 3, 7.4av). Hanya lantai 1 (y 0..4); lantai 2-4, dinding luar, atap, ground slab, fasad, papan fasad, dan pintu masuk utama tidak disentuh.
- Dihapus (dalam `if (L === 0)` di `buildCampusLibraryInterior`): 7 pernyataan dinding partisi lama (lorong a 5..6,5 dan a 6,5 dengan celah, 5 dinding pemisah ruang), dan seluruh isi lama "Main Library & Public Services" (Tahap 3 lama) - 7 papan, 2 counter, 9 rak, 16 meja/desk, 1 kiosk, 1 podium, 1 layar, 44 kursi, 2 pot, 0 NPC (NPC Library belum pernah dibuat). Shaft lift TIDAK dihapus - sudah cocok persis dengan spesifikasi baru (dicek lewat perhitungan koordinat), dipertahankan apa adanya.
- Dibangun ulang sesuai denah baru (satu ruang tertutup Seminar Room di NW, sisanya terbuka tanpa lorong): dinding timur Seminar Room (a5, b0..9) dan dinding selatan dengan bukaan pintu a2..3,5 (via `wallZ`/`multiGapX`, pola sama dengan dinding tertutup lain di gedung ini); satu daun pintu ayun (box statis, tanpa collider, celah masuk) engsel di a3,5 terbuka ke dalam ruang. Tujuh zona: Seminar Room (meja panjang + 12 kursi + layar dinding barat), Lounge Seating (2 sofa berhadapan + meja kopi + 1 pot, tanpa rak tinggi), Reading Area (6 meja x 2 kursi + 2 rak pendek 1 m di tepi), Loan & Return (counter 4x0,9 m + 2 komputer + rak pengembalian), Reception (meja 3x0,9 m), Main Lobby (2 kursi tunggu + 2 pot, reception desk lama dipindah keluar dari sini), Hall lift (tetap kosong, tidak diubah). Papan petunjuk hall lift diperbarui teksnya ("Level 2: General Collection", "Level 3: Open Study Floor", "Level 4: Research and Creative Hub") - satu-satunya perubahan di luar lantai 1, murni teks papan, tidak mengubah struktur lantai 2-4.
- Collider: dinding/shaft/counter/meja besar/sofa/rak/pot besar punya collider; kursi dan furnitur kecil tidak. Diverifikasi lewat skrip mandiri (bukan uji browser, sesuai aturan): 0 tumpang tindih nyata di antara 21 collider baru (2 "tumpang tindih" yang terdeteksi hanya sambungan sudut dinding yang wajar); lebar koridor bebas terluas di setiap baris b yang dicek >= 2,1 m (jauh di atas syarat 1,2 m), termasuk di depan Hall lift (b1..8,9) dan di depan pintu Seminar Room (b8,9).
- Lantai 2-4 (y4..16): TIDAK diubah. Dicek (laporan, bukan perbaikan): shaft lift dan dinding ruang tertutup ADA di keempat lantai (kode bersama di luar blok `if(L===0)`); tapi ISI lantai 2-4 (lantai 2&3 "3 ruang baca jurusan", lantai 4 "4 ruang barat" + Study Lounge/Discussion Room) tidak cocok dengan rancangan baru ini, yang justru menyebut ruang-ruang itu (ruang baca jurusan, Study Lounge, Discussion Room, lorong tengah) harus dihapus - dicatat sebagai temuan untuk tahap lanjutan lantai 2-4, bukan diperbaiki sekarang (instruksi eksplisit "jangan diubah").
- `city_layout.json`/`campus_layout.json` tidak berubah (tidak ada field posisi/tinggi yang diubah). `node tools/sync-dialog.js` dan `node tools/check-city.js` lolos 0 galat. **Tidak diuji di browser** sesuai aturan tahap ini ("jangan jalankan tes game") - perlu dicek manual: tampilan 7 papan dan furnitur baru, daun pintu Seminar Room terlihat terbuka wajar, tidak ada pemain tersangkut furnitur.
- Status: tetap locked (segera dibuka), tidak diubah dari sebelumnya.

### 7.4aw Fluent University Library: pintu dibuka, fasad depan dipercantik (30 Nov 2026)

Atas permintaan langsung pengguna ("buka pintunya dulu dan depannya kasih jendela, biar bagus") - menyimpang dari rancangan yang bilang "status tetap locked sampai pengguna minta dibuka", tapi ini PERSIS permintaan itu.

- **Pintu dibuka**: `registerInterior` menghubungkan pintu dunia nyata (fasad selatan, a3,7..7,7) ke lobi di ruang jauh (pola sama seperti Student Dormitory A/fakultas) - arrival di `LX(5,75), LZ(20,5)` menghadap utara (ke dalam lobi, dekat resepsionis), titik keluar di `LZ(22,3)` (dekat pintu). `place` dihapus setelah `registerInterior` (pelajaran dari bug Student Center 7.4ap - kalau tidak dihapus, pintu akan terkunci sistem unlock progres walau collider sudah benar). `interiorBoards kind:'locked'` lama dihapus total.
- **Fasad depan dipercantik**: sebelumnya satu lempeng kaca polos selebar 11,5 m tanpa detail. Sekarang: jendela bermullion putih (garis pembagi vertikal tiap ~1,1 m + satu garis horizontal tengah) di kedua sisi pintu, dan pintu kaca ganda diberi bingkai putih jelas (kusen kiri-kanan, ambang atas, garis tengah antara 2 daun) - jadi dari luar terlihat sebagai pintu kaca ganda yang jelas, diapit jendela bergaya, bukan satu lempeng biru polos.
- Diverifikasi langsung lewat `useDoor()`: pemain dan kamera berakhir TEPAT di titik kedatangan (`9905.75, 20.5`), tanpa terdorong collider; `P.inside` benar; pintu keluar mengarah balik ke posisi pintu dunia nyata dengan benar. Scan scene mengonfirmasi jendela bermullion dan bingkai pintu baru ada di posisi yang benar.
- `node tools/sync-dialog.js` dan `node tools/check-city.js` lolos 0 galat. File yang diubah: `index.html` saja.

### 7.4av Fluent University Library, Tahap 3: isi Lantai 1 (30 Nov 2026)

Sumber: `rancangan-library-kampus.md`, bagian "Tahap 3". Dikerjakan langsung setelah Tahap 2 atas permintaan pengguna ("lanjutkan tahap 3"), tanpa jeda cek - beda dari pola "berhenti tiap tahap" di dokumen, tapi sesuai instruksi langsung pengguna. Gedung tetap `kind:'locked'` (belum ada pintu dunia nyata ke ruang ini, sama seperti Tahap 2).

- **Perbaikan dari Tahap 2** (ditemukan sendiri saat mengerjakan Tahap 3, bukan dilaporkan pengguna): papan "Lift" sebelumnya ditempatkan DI DALAM shaft yang tersegel (`LX(10.25)`) - tidak pernah terlihat karena pemain tidak bisa masuk ke shaft. Dipindah ke sisi Hall (`LX(8,95)`, menghadap barat) supaya terbaca dari tempat pemain benar-benar berdiri.
- **Main Lobby**: resepsionis (meja 3x0,9 m, a1..4 b19,5..21, bercollider), 2 kursi tunggu (tanpa collider), 2 pot tanaman besar (bercollider). Papan "Main Lobby" dan "Reception".
- **Loan & Return Desk** (a0..5, b12..19): counter 4x0,9 m dekat pintu (bercollider), 2 komputer di atas counter, rak pengembalian (bercollider). Papan.
- **General Collection** (a0..5, b0..12): 6 rak buku tinggi 2,2 m (3 baris x 2 kolom, bercollider) - lorong tengah 1,6 m dan antar baris 3,5 m (lebih dari syarat minimum 1,2 m), 2 meja baca kecil + kursi di selatan rak. Papan.
- **Computer & Digital Catalog** (a6,5..11,5, b2,5..8): 8 meja komputer + 8 kursi (2 baris berhadapan, meja bercollider, kursi tidak), 1 kiosk katalog di dinding timur (bercollider). Papan.
- **Multipurpose Hall** (a6,5..11,5, b8..14): podium 2x1 m (bercollider), 20 kursi lipat (4x5, tanpa collider sesuai instruksi), layar putih di dinding utara. Papan.
- **Reading Area** (a6,5..11,5, b14..19): 6 meja baca x 2 kursi = 12 kursi (meja bercollider, kursi tidak), 2 rak di sudut (bercollider). Papan.
- **Lift hall lantai 1**: tombol panggil (kotak kuning kecil di sisi Hall dekat pintu geser) dan papan "Lift" (diperbaiki posisinya, lihat di atas). Papan petunjuk 3 baris: "Level 2: Faculty Reading Rooms A", "Level 3: Faculty Reading Rooms B", "Level 4: Research & Creative Hub" - ditempel di sisi Hall yang sama, di atas/bawah papan "Lift".
- **Collider**: dipasang untuk semua meja, rak, counter, dan kiosk sesuai instruksi; kursi (termasuk kursi lipat) dan pot tidak termasuk larangan eksplisit jadi pot tetap diberi collider (konsisten dengan konvensi proyek), kursi sengaja tanpa collider.
- **Bug ditemukan dan diperbaiki sendiri saat verifikasi** (scan collider tumpang tindih di seluruh lantai 1): meja baca timur di Reading Area (awalnya `a=10,5`) tumpang tindih 0,2 m dengan rak di `a=11,1` - digeser ke `a=10,2`, diverifikasi ulang 0 tumpang tindih di antara 51 collider lantai 1.
- `node tools/sync-dialog.js` dan `node tools/check-city.js` lolos 0 galat. Dimuat sekali di browser hanya untuk pastikan tidak ada galat JavaScript (bukan uji jalan-jalan, sesuai instruksi) - konsol bersih; scan collider lantai 1 (51 total) dikonfirmasi tanpa tumpang tindih berbahaya (hanya pertemuan sudut dinding tipis yang wajar).

### 7.4au Fluent University Library, Tahap 2: struktur dan pintu (30 Nov 2026)

Sumber: `rancangan-library-kampus.md`, bagian "Tahap 2". Gedung **tetap `kind:'locked'`** ("opens soon") - belum ada `interiorDoors` yang menghubungkan dunia nyata ke ruang ini, sesuai instruksi eksplisit "status tetap locked sampai pengguna minta dibuka" dan "jangan jalankan tes game". Interior dibangun di ruang jauh `LIB_X = 9900` (bukan di koordinat dunia asli) - pelajaran langsung dari bug masuk interior Student Center (7.4ap): `addBuildingRaw` yang membangun eksterior Tahap 1 gedung ini SELALU memasang collider penuh tapak di dunia nyata, jadi interior pasti bentrok kalau dibangun di sana.

- **Plat lantai** (0,2 m, digambar sebagai bidang tipis konsisten dengan interior lain di proyek): y 0, 4, 8, 12 - dikonfirmasi lewat scan scene, 4 bidang lantai tepat di ketinggian itu.
- **Dinding pembatas** sesuai peta lantai di `rancangan-library-kampus.md`:
  - Lantai 1: `a=5` dan `a=6,5` memisahkan General Collection/Loan & Return dan Computer/Multipurpose/Reading dari lorong; `b=12`, `b=8`, `b=14` memisahkan ruang bersebelahan; `b=19` (dengan celah lorong `a 5..6,5` tetap terbuka) memisahkan ruang utara dari Main Lobby.
  - Lantai 2-3: `a=5` memisahkan 3 ruang baca jurusan dari lorong; `b=7,5` dan `b=15` memisahkan antar ruang baca. Shared Seating (`a 6,5..11,5`) **sengaja tanpa dinding** ke lorong, sesuai rancangan "area terbuka tanpa pintu".
  - Lantai 4: `a=5` dan `a=6,5` memisahkan 4 ruang barat dan Study Lounge/Discussion Room dari lorong; `b=5,75`/`b=11,5`/`b=17` memisahkan antar 4 ruang barat; `b=12` memisahkan Study Lounge/Discussion Room.
  - Perimeter (dinding luar ruang jauh - **harus dibangun sendiri**, tidak mewarisi dinding `addBuildingRaw` dunia nyata): keempat sisi solid di semua lantai, kecuali selatan lantai 1 yang punya celah pintu masuk utama.
- **Lorong** 1,5 m di `a 5..6,5`: lantai 1 berhenti di `b=19` (lobi di seberang terbuka lewat celah di dinding `b=19`), lantai 2-4 membentang penuh `b 0..23`.
- **Hall dan shaft lift**: Hall (`a 6,5..9, b 0..2,5`) terbuka ke lorong di semua lantai (tidak diberi dinding terpisah - sudah otomatis terbuka karena tidak ada sekat di situ). Shaft lift (`a 9..11,5, b 0..2,5`) tertutup penuh, warna navy `#1F2A44` beda dari dinding putih biasa, dengan **pintu geser** (celah `b=1,25`, lebar 1,2 m) menghadap Hall di keempat lantai - dibangun per lantai (bukan satu kolom menerus) karena lantai 1 punya lorong lebih pendek (`b 0..19`) sementara lantai 2-4 lebih panjang (`b 0..23`), jadi shaft TIDAK bisa disegel sekali untuk semua lantai seperti tangga Student Center dulu.
- **Pintu**: pintu masuk utama (lantai 1, `a 3,7..7,7`, lebar 4 m) dibangun sebagai celah dengan **dua daun kaca gelap** (`#1F2A44`, material GLASS) persis di tengah celah, sesuai "kaca ganda, dua daun" - dikonfirmasi lewat scan scene (2 panel kaca lebar 1,9 m ditemukan). 18 pintu ruang (ayun tunggal, 1,2 m) dan 4 pintu lift (geser, 1,2 m) dibangun sebagai celah dinding + balok ambang (header) navy di atasnya - **tanpa model daun pintu individual** (hanya bukaan + ambang, bukan daun ayun yang terlihat) karena tahap ini eksplisit "belum ada isi ruang" dan daftar 22 model daun pintu dianggap di luar lingkup tahap struktur; dicatat sebagai keputusan cakupan, bisa ditambah nanti kalau pengguna minta.
- **Collider**: setiap pemanggilan dinding (`campusPartition`) otomatis memasang collider sendiri - jadi dinding dan shaft tertutup sudah bercollider tanpa langkah tambahan; celah pintu sengaja TIDAK bercollider (supaya kelak bisa dilewati). Dikonfirmasi lewat scan: 65 collider di area ruang jauh, tersebar 20/13/13/19 per lantai (lantai 1 dan 4 lebih banyak dinding karena lebih banyak ruang terpisah; lantai 2-3 lebih sedikit karena Shared Seating terbuka).
- Cek dari rancangan: setiap ruang (General Collection, Loan & Return, Computer, Multipurpose, Reading Area, 6 ruang baca jurusan, 4 ruang lantai 4, Study Lounge, Discussion Room) punya celah pintu menghadap lorong - dikonfirmasi dari kode (setiap `multiGapZ` dipasangkan dengan daftar ruang yang benar per tabel rancangan). Lobi terhubung ke lorong lewat celah di dinding `b=19`. Lift (shaft + pintu geser) terlihat di keempat lantai lewat scan scene. Tidak ada dinding tumpang tindih (tiap sekat punya posisi unik per lantai, diperiksa manual dari daftar koordinat).
- `node tools/sync-dialog.js` dan `node tools/check-city.js` lolos 0 galat (tidak ada perubahan data JSON tahap ini, hanya `index.html`). Dimuat sekali di browser hanya untuk pastikan tidak ada galat JavaScript (bukan uji jalan-jalan, sesuai instruksi) - konsol bersih.
- Sesuai rancangan, tahap ini **berhenti di sini** untuk dicek pengguna dulu sebelum Tahap 3 (isi Lantai 1).

### 7.4at Fluent University Library, Tahap 1: kulit bangunan (30 Nov 2026)

Sumber: `rancangan-library-kampus.md` (folder proyek, dibaca penuh sebelum mengerjakan - 5 tahap, dokumen ini hanya Tahap 1).

- **Dihapus**: kotak locked "Campus Library" dari Tahap 0 (7.4ar) - `B(23.5,35,32,52,11,0xf0dba8,'Campus Library','s',0x6b4a32)` (tinggi 11 m, footprint v32..52/20 m) dan entri `CAMPUS_BLD.campus_library` lama. Asrama Mahasiswa A dan Perpustakaan kota **tidak disentuh**.
- **Footprint baru** (sesuai rancangan, bukan lagi sama dengan bekas Asrama B): u23,5..35, v32..**55** (11,5 x 23 m, 3 m lebih panjang ke selatan dari Tahap 0) - world x -172,11..-160,61, z -163,61..-140,61. Diverifikasi tidak menabrak Asrama A (jarak 2 m, sesuai keputusan rancangan), Rektorat, atau Student Center (dicek lewat skrip mandiri, tidak ada tumpang tindih).
- **Tinggi**: 11 m -> **16 m** (4 lantai x 4 m: y 0/4/8/12, atap y16). Nama: "Campus Library" -> **"Fluent University Library"**. Dicatat di `campus_layout.json` (landmark baru `campus_library`, field `world` meter asli seperti `student_center`, karena skema SVG landmark v1/v2 tidak berlaku untuk bangunan v3).
- Dibangun langsung (bukan lewat `B()`) karena perlu fasad kustom presisi - `B()`/`addBuildingRaw` hanya mendukung pola jendela generik seragam 4 sisi, sementara rancangan minta lebar/jarak jendela spesifik, kaca penuh khusus lantai 1 selatan, dan shaft lift bercorak beda.
- **Dinding**: `addBuildingRaw` (badan solid + collider penuh tapak + lis atap tipis) warna biru tua #2F5FA8, trim putih, tebal mengikuti box solid (bukan dinding tipis terpisah - konsisten dengan cara SEMUA bangunan locked lain di proyek ini dibuat, termasuk Student Center 7.4aq).
- **Atap**: pelat putih terpisah 0,5 m tebal di y16, menutup seluruh footprint + 0,3 m overhang tiap sisi (tumpang tindih sedikit dengan lis tipis `addBuildingRaw` di tepi bawah - kosmetik, tidak masalah).
- **Tanah**: tan (0xece4d2, sama dengan `buildCampus()`) di footprint + 2 m sekeliling - blok kampus v3 tidak pernah dapat warna tanah otomatis (temuan yang sama berulang sejak Student Center 7.4aq), jadi tanpa ini akan terlihat biru-abu dasar dunia.
- **Jendela** (lebar 2 m, tinggi 2,2 m, jarak 1,5 m, kaca `#16263F` gelap-biru + bingkai putih tipis), jumlah dihitung otomatis lewat `fitWin()` (muat sebanyak mungkin dengan margin >= 0,3 m tiap sisi, bukan angka tetap karena rancangan tidak menentukan jumlah persis):
  - Barat: 23 m penuh (tanpa shaft) -> 6 jendela/lantai x 4 lantai = 24.
  - Timur: b 2,5..23 (20,5 m, b0..2,5 = shaft) -> 6 jendela/lantai x 4 = 24.
  - Utara: a 0..9 (9 m, a9..11,5 = shaft) -> 2 jendela/lantai x 4 = 8.
  - Selatan lantai 2-4: 11,5 m penuh -> 3 jendela/lantai x 3 lantai = 9.
  - Selatan lantai 1: kaca penuh satu panel a0..11,5 (bukan jendela terpisah, sesuai rancangan "kaca penuh"), pintu masuk menyatu di sini - dibuat Tahap 2.
  - Total 66 panel kaca gelap - dikonfirmasi lewat scan scene setelah dibangun (jumlah mesh `#16263F` persis 66, cocok dengan perhitungan `fitWin`).
- **Shaft lift**: a9..11,5 b0..2,5, warna navy `#1F2A44` (beda dari dinding biru utama), ditempelkan sebagai lapisan di permukaan luar fasad utara (segmen a9..11,5) dan fasad timur (segmen b0..2,5) - **tidak menambah footprint** (lapisan tipis 0,15 m menempel rata di dinding yang sudah ada, bukan tonjolan baru), tanpa jendela di kedua segmen itu.
- **Papan nama**: "Fluent University Library" di fasad selatan, y5, tepat di atas area pintu masuk (a3,7..7,7, titik tengah a5,7) - teks putih di atas biru `#2F5FA8`, sesuai permintaan.
- **Collider**: satu collider menyeluruh dari `addBuildingRaw` yang menutupi seluruh tapak dinding (pola yang sama dipakai semua bangunan locked di proyek ini) - jendela dan shaft adalah lapisan dekoratif DI ATAS dinding solid yang sama, jadi sudah otomatis "bercollider" lewat collider dinding induknya; tidak dibuat collider terpisah per jendela (akan berlebihan/redundan tanpa manfaat tambahan).
- Status tetap `kind:'locked'`, pesan "Fluent University Library opens soon" saat ditekan E - belum diminta dibuka.
- `node tools/sync-dialog.js` dan `node tools/check-city.js` lolos 0 galat. Dimuat sekali di browser hanya untuk pastikan tidak ada galat JavaScript (bukan uji jalan-jalan, sesuai instruksi) - konsol bersih; dikonfirmasi lewat scan scene: badan biru, atap putih, tanah tan, 66 panel kaca gelap, 2 segmen shaft navy, semuanya pada posisi yang benar.
- Sesuai rancangan, tahap ini **berhenti di sini** untuk dicek pengguna dulu sebelum Tahap 2 (struktur dan pintu).

### 7.4as Sepeda kawasan apartemen - bebas ke mana saja, berdiri di tempat saat turun (30 Nov 2026)

- Diagnosa kenapa sepeda "hilang" saat turun: sistem sepeda (`BIKE`, PLAN.md 7.5c) memakai SATU mesh bersama (`BIKE.mesh`) untuk semua rute (Grand Square, kampus) - `dismountBike()` hanya menyembunyikannya (`BIKE.mesh.g.visible = false`), tidak pernah meninggalkan sepeda di titik turun. Ini sudah benar untuk rak stasiun (pasokan dekoratif tak terbatas - rak tetap menampilkan sepeda lain di tempatnya), tapi berarti sepeda yang sedang dikendarai memang "lenyap" begitu saja di titik turun, bukan ditinggal di sana.
- Ditemukan: ada rute "bebas" (`free:true`) yang sudah dipakai kampus (`BIKE.routes.campus`, boleh kemana saja DALAM blok kampus) - infrastrukturnya tinggal diperluas areanya untuk kota penuh.
- Perbaikan: `BIKE_PARK` (array entitas sepeda sungguhan, bukan rak dekoratif tak terbatas) + `addParkedBike(x,z,h,color,routeId,label)` (mesh + papan interaksi `kind:'bike'` + `parkIdx`). `mountBike()`: kalau papan yang ditekan punya `parkIdx`, sembunyikan mesh sepeda itu dan hapus papannya di titik lama (`BIKE.takenFrom` dicatat). `dismountBike()`: kalau `BIKE.takenFrom` ada, mesh dipindah dan dimunculkan lagi persis di titik turun (bukan titik asal), papan interaksi baru dipasang di situ - bisa dinaiki lagi dari sana, sama seperti mobil yang tetap ada di tempat terakhir diparkir. Rute lain (Grand Square, kampus) TIDAK diubah - tetap rak tak terbatas seperti sebelumnya (`BIKE.takenFrom` tetap `null` untuk itu).
- Rute baru `apartment_free`: `area` mencakup seluruh kota (x -200..200, z -200..200, bukan dibatasi satu blok/jalur) - "bisa dipakai di mana aja" dipenuhi literal. 2 sepeda ditempatkan di rak sepeda yang sudah ada di Central Garden, ujung utara dekat Tower B (dunia x -94,17/-92,77, z 19,34) - rak dekoratif lama (4 slat baja tanpa sepeda) diperkecil jadi 2 slat dan diisi 2 sepeda sungguhan.
- Diuji langsung (tidak ada instruksi "jangan jalankan tes" pada permintaan ini): naik sepeda dari rak, pindah posisi (simulasi jauh ke x -50 z ~10..12), turun - dikonfirmasi sepeda baru muncul PERSIS di titik turun (mesh visible di scene, papan "Press E to take the bike" baru terdaftar di situ), rak asal tetap punya 1 sepeda tersisa untuk dipakai lagi, dan sepeda yang ditinggal bisa dinaiki ulang dari titik barunya. Konsol bersih, tidak ada galat.
- `node tools/sync-dialog.js` dan `node tools/check-city.js` lolos 0 galat (tidak ada perubahan data JSON, hanya `index.html`).

### 7.4ar Tahap 0: reorganisasi kampus - Student Center dikosongkan, Perpustakaan Kampus pindah (29 Nov 2026)

Verifikasi sebelum memasang objek: Rektorat ternyata berada di frame CU/CV yang SAMA dengan Student Center (bukan sistem SVG lama) - di WORLD2, `CAMPUS_W`'s `origin_x/origin_z` diambil dari `CITY_LAYOUT.campus.target` (bukan `-150/-59,28` statis), yang nilainya sama dengan `-195,61` milik CU/CV. Jadi Rektorat (SVG x333,33 y275 w250 h133,33) = CU(40..70), CV(33..49) di dunia nyata - persis v 33..49 yang diminta untuk Student Center, mengonfirmasi "sejajar Rektorat" tanpa perlu menduga-duga.

- **Dihapus total**: Student Dormitory B (u23,5..35, v32..52, B() tanpa interior) - diganti bangunan baru. Perpustakaan Kampus lama (u76..104, v32..41, B() tanpa interior) - dihapus, tidak diganti apa pun di posisi itu. Seluruh interior Student Center lama (fungsi `buildStudentCenter`, 216 baris: 3 lantai, lift shaft, 4 dinding luar ruang jauh, 9 NPC `sc_*`, semua collider dan papan nama ruangan) - dihapus sebagai satu blok, termasuk fungsi pengamat log `watchStudentCenter()` yang sudah jadi kode mati tanpa interior untuk dimasuki.
- **Campus Library baru** (menggantikan Dormitory B): u23,5..35, v32..52 (footprint sama persis dengan Dormitory B, 11,5 x 20 m) - world x CU(23,5)=-172,11..CU(35)=-160,61 (pusat -166,36), z CV(32)=-163,61..CV(52)=-143,61. Tinggi 11 m, warna 0xf0dba8/trim 0x6b4a32 (sama dengan Perpustakaan lama), terkunci (`kind:'locked'`, papan nama "Campus Library", tanpa `open` callback - otomatis dapat papan "segera dibuka" dari `B()`). Ditambahkan ke `CAMPUS_BLD.campus_library` untuk peta.
- **Student Center baru** (kotak kosong): u76..104, v33..49 (28 x 16 m, dunia x -119,61..-91,61, z -162,61..-146,61), tinggi 12 m - **sejajar persis dengan Rektorat** (z 33..49 sama). Dibangun LANGSUNG (bukan lewat `B()`) karena perlu dinding putih polos TANPA jendela - `B()` selalu memanggil `addBuildingRaw` dengan `face:'nsew'` dan jendela aktif secara default, tidak ada parameter untuk mematikannya dari `B()`; dipanggil `addBuildingRaw` sendiri dengan `windows:false`. Pintu masuk selatan u88..92 (4 m, world x -107,61..-103,61) - kotak navy dekoratif di tengah fasad selatan. Dua papan: nama "Student Center" dan status "Coming soon" terpisah (pola sama seperti Community Lounge/Student Center sebelum punya interior), `kind:'locked'`, pesan "Student Center opens soon" saat ditekan E. Tanah tan (0xece4d2, sama dengan `buildCampus()`) ditambahkan di footprint + 4 m sekeliling (blok kampus v3 tidak pernah dapat warna tanah otomatis, catatan yang sama seperti 7.4aq). Ditambahkan ke `CAMPUS_BLD.student_center` untuk peta.
- `campus_layout.json`: landmark `student_center` diperbarui (`world` ke z -162,61..-146,61, `enterable:false`, `npcs:[]`, field `floors` dihapus, `note` dicatat ulang menjelaskan kotak kosong). Tidak ada entri landmark untuk Dormitory B/Perpustakaan lama/baru (keduanya hanya ada sebagai `B()` call di index.html, tidak pernah dilacak di file ini, konsisten dengan Sports Hall/Dormitory A).
- Asrama A, Rektorat, enam gedung jurusan, Language Academy, dan Gedung Olahraga **tidak disentuh** - dikonfirmasi lewat scan scene setelah perubahan (Rektorat dan Dormitory A tampil persis di posisi dan ukuran yang sama).
- `node tools/sync-dialog.js` dan `node tools/check-city.js` lolos 0 galat. Dimuat sekali di browser hanya untuk pastikan tidak ada galat JavaScript (bukan uji jalan-jalan, sesuai instruksi) - konsol bersih; dikonfirmasi lewat scan scene: tidak ada lagi bangunan di posisi Perpustakaan lama atau Student Center lama, Campus Library baru dan Student Center baru tampil dengan warna/ukuran/posisi yang benar, kedua `CAMPUS_BLD` entry terisi benar.

### 7.4aq Lift menggantikan tangga + perbaikan tampilan luar Student Center (29 Nov 2026)

**Bagian 1 - Lift menggantikan tangga**: tangga dekoratif 2 penerbangan (dibangun 7.4ap) dihapus total. Lift shaft baru a12..15, b0..3 (3x3 m, world x 9712..9715, z 0..3 di ruang jauh) - diverifikasi konversi CU/CV cocok sebelum dipasang. Shaft disegel penuh (`addBoxCol`, tanpa `.lv` - berlaku semua lantai) - **tidak ada celah pintu sama sekali**, "pemain tidak bisa masuk ke shaft dari luar" dipenuhi literal. Pintu lift dekoratif (panel 2 daun + tombol) ditempel di muka selatan shaft (b3), menghadap koridor a12..16, b3..4,5. Mekanik: dicek dulu `buildSchoolFloor2` (lift Language Academy, fungsi referensi yang diminta) - ternyata BUKAN sistem `kind:'lift'`/panel pilih-lantai (itu dipakai apartemen/asrama/mall/city hall/police, hardcoded per jenis gedung di `chooseAptFloor` - terlalu berisiko disentuh), Language Academy sendiri cuma sepasang `interiorDoors` langsung per transisi lantai dengan panel pintu dekoratif statis, TANPA panel pilih-lantai dan TANPA animasi pintu. Student Center dibuat menyamai itu persis (2 pasang `interiorDoors` dengan `toLv`/`toY`: lantai1<->2, lantai2<->3), bukan sistem baru - dicatat jelas karena permintaan menyebut "tombol panggil, pilihan lantai, dan animasi pintu" yang sebenarnya tidak ada di rujukannya sendiri. Area bekas tangga (a12..16, b0..4,5 selain shaft) digabung jadi satu koridor polos (tidak ada ruang/papan baru di situ, sesuai instruksi).

**Bagian 2 - Tampilan luar**: dibandingkan dengan Rektorat (`buildCampusInteriors`, `buildPlaceFromData`) - Rektorat JUGA membangun interior di ruang jauh (bukan di koordinat dunia asli), sama seperti pola Student Center sejak 7.4ap. Temuan saat cek (poin a-g):
- a. Dinding luar dunia nyata (4 sisi, 12 m): SUDAH ADA - `addBuildingRaw` (dipanggil `B()`) membangun kotak solid + jendela di keempat sisi + lis atap sejak awal; dikonfirmasi lewat scan scene (mesh lavender 0xd9c7e6 di pusat gedung, lis atap, jendela navy berulang per lantai). Tidak diubah.
- e. Tanah: **kosong/biru dikonfirmasi** - blok kampus v3 (lahan ekspansi utara, PLAN.md 7.4v) tidak pernah diberi warna tanah sendiri seperti v1/v2 (`buildCampus()` hanya mengecat `C.area`, berhenti di z -59,17 - jauh di selatan Student Center di z -150,61). Diperbaiki: tanah tan (0xece4d2, sama dengan warna `buildCampus()`) ditambahkan di footprint asli + 6 m sekeliling.
- d, f, g (atap/lantai/dinding interior menempel): **bug nyata ditemukan di interior ruang jauh** - karena interior dipindah ke ruang jauh (7.4ap) untuk menghindari collider `addBuildingRaw`, interior itu TERNYATA tidak pernah diberi dinding keliling sungguhan: sisi utara/timur cuma tempelan kaca tipis dekoratif TANPA collider, dan sisi BARAT TIDAK ADA SAMA SEKALI. Inilah penyebab literal "pemain tidak boleh keluar ke area kosong" (poin 5) - pemain bisa jalan tembus ke void di luar ruang jauh. Diperbaiki: fungsi `perimeter(L, skipNorth)` baru membangun dinding sungguhan di keempat sisi ruang jauh (barat bata putih solid, utara+timur kaca - keduanya bercollider walau kaca, selatan dinding dengan celah pintu hanya lantai 1 a12..16) - semua dinding ruangan (sekat internal) yang sudah ada sejak 7.4ao memang menempel ke keempat dinding ini (tidak berubah, hanya perlu dinding luarnya yang tadinya belum ada). Plafon lantai 1-2 diperbaiki agar BENAR-BENAR berlubang di atrium (sebelumnya satu lempeng penuh 28x9 menutup atrium juga - bug kedua yang ditemukan, bukan dilaporkan pengguna): diganti 3 lempeng yang mengelilingi lubang atrium (a8..20, b4,5..9). Atap lantai 3 (atap sungguhan) tetap satu lempeng penuh. Lantai tiap tingkat dikonfirmasi di y 0/4/8 persis (`mallInLevel`), tidak melayang.
- b, c: pintu masuk + papan "Student Center" sudah ada (fasad asli lewat `B()`); fasad kaca utara/timur dan bata barat sekarang dipenuhi lewat `perimeter()` di atas (lantai 3 sisi utara dikecualikan - tetap pagar kaca terbuka Balcony Lounge, kini lebar penuh a16..28 menggantikan rel sempit 5 m sebelumnya yang juga ditemukan saat perbaikan).
- Poin 4 (peta): **Student Center tidak pernah terdaftar di `CAMPUS_BLD`** (array itu hanya diisi `buildCampusInteriors()` untuk Rektorat/fakultas; Student Center dibangun lewat jalur `buildCampusExpansion()` yang terpisah) - dikonfirmasi kosong di peta. Ditambahkan `CAMPUS_BLD.student_center` (key/name/x/z/mx/mz/short), dipakai otomatis oleh peta mini dan peta penuh (`drawMapView`, fungsi yang sama untuk keduanya).
- Poin 5: collider dinding luar sudah terpasang lewat `perimeter()` di atas (barat/utara/timur/selatan keempatnya bercollider).
- Log `[STUDENT_CENTER] load - ...` baru (satu kali saat `buildStudentCenter` dijalankan, bukan per transisi seperti log `ENTER`/`EXIT` dari 7.4ap yang tetap ada): jumlah lantai, status 4 dinding luar, status atap, posisi tanah, dan koordinat shaft lift.
- `node tools/sync-dialog.js` dan `node tools/check-city.js` lolos 0 galat (tidak ada perubahan data JSON, hanya `index.html`). Dimuat sekali di browser hanya untuk pastikan tidak ada galat JavaScript (bukan uji jalan-jalan, sesuai instruksi) - konsol bersih; diverifikasi lewat `window.LINGO`: 4 pintu lift terdaftar dengan `lv`/`toLv`/`toY` benar, shaft tersegel (collider di titik tengah shaft), dinding barat baru punya collider penuh depth 0-9 di kedua lantai yang dicek, `CAMPUS_BLD.student_center` terisi benar.

### 7.4ap Perbaikan masuk interior Student Center (29 Nov 2026)

- Diagnosa (dibandingkan dengan Rektorat/fakultas/Perpustakaan - semua lewat `buildPlaceFromData`/ruang jauh dengan `registerInterior`, dan Student Dormitory A lewat `buildDormA`/`registerInterior` juga): **akar masalah tunggal** - `addBuildingRaw` (dipakai `B()` untuk eksterior semua gedung kampus, index.html:882) **selalu** memasang `addBoxCol(x0,x1,z0,z1)` di seluruh tapak gedung, tanpa `.lv` (berlaku permanen, semua lantai), terlepas dari dipakai `open` callback atau tidak. Interior Student Center (7.4ao) dibangun PERSIS di koordinat dunia gedung (lewat CU/CV) - beda dari semua interior lain di proyek ini (Dormitory, fakultas, Rektorat, Klinik, Community Lounge) yang SEMUANYA memakai "ruang jauh" (far pocket, offset x besar) justru karena alasan ini. Akibatnya titik kedatangan interior (b7,0) berada DI DALAM collider `addBoxCol` itu, dan `resolveCollisions` mendorong pemain keluar lagi setiap frame.
  - Dikonfirmasi lewat log runtime: `fadeTeleport` ke (-105,61, -143,61) [arah masuk] berakhir di (-105,61, -141,26) setelah satu frame - persis didorong keluar ke tepi selatan collider (maxZ -141,61), BUKAN ke titik kedatangan yang dituju.
  - Kamera (`cam.focus`) terbukti SELALU mengikuti `P.pos` dengan benar (bukan bug kamera) - kameranya "tidak pindah ke dalam" karena memang `P.pos` sendiri tidak pernah berhasil masuk, selalu didorong balik ke dekat pintu luar.
  - "Kotak hitam": bukan mesh terpisah yang ditemukan - body `addBuildingRaw` sendiri (kotak solid 28x12x9 m, lavender `0xd9c7e6`) adalah satu-satunya mesh besar di area itu; begitu `resolveCollisions` mendorong pemain berulang kali tiap frame tepat di tepi/dalam kotak itu, kamera (`updateCamera`, dist 5,5 m di belakang pemain) bisa berakhir sangat dekat atau menembus sisi dalam kotak solid itu, menjelaskan tampilan gelap/penuh di layar tanpa perlu mesh gelap terpisah.
  - NPC: dicek lewat `window.LINGO.NPCS` - model Rini (`sc_rini`) ditemukan, `visible:true`, posisi benar (y=0, sesuai lantai 1), berada di scene (tidak ada "scene interior terpisah" di game ini - satu scene Three.js untuk semua, dipisah lewat posisi jauh atau `.lv`). **Bukan bug NPC** - nama mengambang tanpa model terlihat adalah akibat dari poin di atas: kamera gagal benar-benar berada di dalam ruangan tempat NPC berdiri (nama/tag jarak-dekat tetap terdeteksi dari posisi pemain yang terdorong-dorong di dekat pintu, tapi arah kamera tidak mengarah ke model NPC yang sebenarnya).
- Perbaikan: interior dipindah ke ruang jauh `SCP_X = 9700` (pola yang sama persis dengan Dormitory/Community Lounge/fakultas - TERBUKTI berfungsi), tanpa mengubah tata letak/ukuran ruangan sama sekali (hanya base referensi `X0/Z0` yang berubah, semua delta `a,b` tetap identik). Pintu luar (`doorX,doorZ`, posisi dunia asli) tidak berubah - dipakai `registerInterior` (pola yang sama dengan `buildDormA`) supaya `outDoor`/`markerOut` tetap di posisi dunia nyata sementara `inDoor`/`inArrive`/`markerIn` di ruang jauh.
  - Bug kedua yang ditemukan saat perbaikan (belum dilaporkan user, ditemukan sendiri lewat uji `useDoor`): `registerInterior` otomatis mengisi `place: key` pada pintu masuk (dipakai sistem unlock progres `isUnlocked()`) - karena `'student_center'` tidak pernah didaftarkan ke `save.world.unlocked`, pintu akan **selalu dikunci** ("toast lockReason") walau collider sudah benar. Diperbaiki dengan `delete din.place` setelah `registerInterior`, persis pola yang sudah dipakai `buildDormA`/fakultas/Rektorat (`delete d.place`) untuk gedung yang selalu terbuka (bukan terkunci progres).
- Log baru `[STUDENT_CENTER]` (satu kali per transisi, lewat `watchStudentCenter()` dipanggil dari `step()`, bukan di dalam `useDoor` supaya tidak mengubah kode bersama): mencatat posisi pemain, posisi kamera, jumlah mesh di area ruang jauh (x 9690..9735), dan jumlah NPC `sc_*`, saat `P.inside` berubah masuk/keluar `student_center`.
- Diverifikasi lewat `window.LINGO` (bukan uji bermain, sesuai instruksi): panggil `useDoor(DOORS.find(d=>d.id==='student_center_in'))` -> `P.pos`/`cam.focus` berakhir tepat di (9714, 7) sesuai titik kedatangan, `P.inside==='student_center'`, log `[STUDENT_CENTER] ENTER - player (9714.00, 0.00, 7.00) - camera (9714.00, 2.74, 12.38) - interior meshes 243 - NPCs 9` muncul persis sekali; tidak ada collider di titik kedatangan; pintu keluar (`student_center_out`) mengarah balik ke (-105,61, -140,01) menghadap selatan, sesuai posisi pintu asli.
- File yang diubah: `index.html` saja (`buildStudentCenter`, `step()`). Tidak ada perubahan `campus_layout.json`/`city_layout.json`. `node tools/sync-dialog.js` dan `node tools/check-city.js` lolos 0 galat.

### 7.4ao Interior Student Center kampus, 3 lantai (28 Nov 2026)

- Cek awal: Student Center sebelumnya hanya `B(76,104,45,54,10,0xd9c7e6,'Student Center','s',0x9b6bd6)` di `buildCampusExpansion` - kotak padat tinggi 10 m, tanpa `open` callback, jadi mengarah ke `interiorBoards kind:'locked'` otomatis ("Student Center segera dibuka"). Tidak ada entri di `campus_layout.json`. Footprint (u76..104,v45..54) dan posisi Perpustakaan Kampus tidak diubah, sesuai instruksi.
- Verifikasi konversi: `CU(u)=-195,61+u`, `CV(v)=-195,61+v` (sudah ada sejak 7.4ag) memberi X0=-119,61, X1=-91,61, Z0=-150,61, Z1=-141,61 - cocok persis dengan rumus pengguna (x=-119,61+a, z=-150,61+b). Tinggi diubah 10 -> 12 m (3 lantai x 4 m) di `index.html` dan dicatat di `campus_layout.json` (landmark baru `student_center`, pakai field `world` meter asli karena skema SVG landmark v1/v2 lain - origin -150/-59,28 skala 0,12 - tidak berlaku untuk bangunan v3 yang dibangun lewat CU/CV).
- Arsitektur: BUKAN pola "ruang jauh" seperti asrama (tiap lantai teleport ke x berbeda) - Student Center dibangun sebagai gedung bertingkat sungguhan di posisi aslinya, 3 lantai ditumpuk lewat `mallInLevel(L,4,fn)` (pola yang sama dipakai Fluent Mall/City Hall/Police), `P.lv`/`P.pos.y` berubah nyata per lantai, collider otomatis diberi tag `.lv` oleh `mallInLevel`.
- Tangga (a12..16,b0..4,5): dinding penuh 3 lantai dibangun sekali (bukan per-lantai), model 2 penerbangan dekoratif (10 anak tangga x 2, bukan jalur jalan - disegel `addBoxCol` seperti Police Station). Transisi lantai lewat `interiorDoors` biasa (`toLv`/`toY`, mekanisme generik `useDoor`/`fadeTeleport`), BUKAN sistem `kind:'lift'` (`openAptLift`) yang dipakai apartemen/asrama/mall/city hall/police - sistem itu di-hardcode per jenis gedung (`b.dorm/b.pol/b.ch/b.mall/b.park/b.sky`) dan menambah jenis baru butuh mengubah `chooseAptFloor` (kode bersama dipakai banyak gedung lain) - terlalu berisiko untuk diubah tanpa uji game. Tombol "UP"/"DOWN" terpisah posisi di foyer tangga (b 3,5..4,5) tiap lantai (lantai 1 hanya UP, lantai 3 hanya DOWN).
- Atrium (a8..20,b4,5..9, lantai 2 dan 3): tidak ada `flat()` lantai di situ sama sekali (lubang sungguhan, bukan trik visual) - lantai 1 di bawahnya (Main Lobby) punya lantai penuh. Pagar kaca (`railX`/`railZ`, tinggi 1,1 m, collider) di tepi yang menghadap koridor terbuka (a8..12 dan a16..20) dan Study Lounge/Meeting Room B (a20, lantai 2 saja - Meeting Room B lantai 3 pakai dinding kaca penuh, bukan pagar, lihat di bawah). Tepi barat atrium (a8) ditutup dinding kaca Counseling Room (lantai 2) / Meeting Room A (lantai 3) - sudah jadi pembatas, tidak perlu pagar tambahan.
- Dinding kaca ("ruang rapat dan konseling"): Counseling Room (lantai 2), Meeting Room A dan B (lantai 3) - dinding yang menghadap koridor/atrium pakai kaca (`glassDoorGapZ`, collider tetap ada kecuali pada bukaan pintu). Balcony Lounge (lantai 3) dapat pagar kaca di sisi utara (bukan dinding penuh seperti sisi gedung lain) menggantikan jendela biasa, sesuai permintaan "menghadap kampus".
- Ruang per lantai (koordinat lokal a,b - lihat kode `buildStudentCenter` untuk detail furnitur):
  - **Lantai 1** (y 0): Administration (a0-8,b0-9, penuh), Student Organization office (a8-12,b0-4,5), Stairs (a12-16,b0-4,5), Multipurpose Room (a16-28,b0-4,5), Main Lobby (a8-20,b4,5-9, dengan Information desk a9-13,b6,5-7,5), Campus Café (a20-24,b4,5-9), Student Lounge (a24-28,b4,5-9).
  - **Lantai 2** (y 4): Computer Lab (a0-8,b0-4,5), koridor terbuka tanpa nama (a8-12,b0-4,5 - lihat catatan di bawah), Stairs (a12-16,b0-4,5), Reading Corner (a16-28,b0-4,5), Counseling Room (a0-8,b4,5-9, kaca), Atrium (a8-20,b4,5-9, tanpa lantai), Study Lounge (a20-28,b4,5-9).
  - **Lantai 3** (y 8): Meeting Room A (a0-8,b0-4,5, kaca), koridor terbuka (a8-12,b0-4,5), Stairs bordes (a12-16,b0-4,5), Balcony Lounge (a16-28,b0-4,5, pagar kaca utara), Career Center (a0-8,b4,5-9), Atrium (a8-20,b4,5-9, tanpa lantai), Meeting Room B (a20-28,b4,5-9, kaca).
- NPC (9, lewat `MALL_NPC_QUEUE` - sistem NPC bertingkat yang sudah ada, dipakai Fluent Mall/City Hall/Police/Skyline Tower; **tidak ada data NPC/dialog siap pakai untuk peran-peran ini sebelumnya** - dicek lewat pencarian seluruh proyek, nihil - jadi NPC baru dibuat dengan nama dan `mallLook()` seperti NPC dekoratif gedung bertingkat lain, **tanpa profil/dialog** sesuai instruksi "jangan buat dialog baru"; NPC-NPC ini akan berdiri dengan label nama tapi belum punya topik obrolan sampai dialog dibuat di tahap berikutnya): Pak Yanto (Manager, Main Lobby), Rini (Receptionist, Information Desk), Bu Marlina (Student Affairs Officer, Administration), Fajar (Student Organization Leader, Student Org Office), Icha (Barista, Campus Café), Dito (Student, Student Lounge L1), Bu Nita (University Counselor, Counseling Room L2), Vina (Student, Study Lounge L2), Pak Irwan (Career Counselor, Career Center L3).
- **Perbedaan dari instruksi, dilaporkan sebelum dianggap selesai**: (1) pesan awal menyebut "dengan lift", tapi rincian Langkah 3-5 dan denah hanya menyebut "Stairs" - diikuti rincian+denah (tangga saja, tidak ada lift terpisah). (2) Langkah 8 minta papan "Student Center" fasad selatan kind locked "Coming soon" - ini bertentangan dengan membangun interior yang bisa dimasuki sungguhan (pola yang sama di proyek ini: begitu interior nyata dibangun, papan "Coming soon" dihapus, seperti Community Lounge 7.4an) - diputuskan TIDAK memasang papan itu; nameplate "Student Center" dari `B()` sendiri tetap ada di fasad. (3) Tabel ruang Lantai 2 dan 3 tidak mengisi a8-12,b0-4,5 (beda dengan Lantai 1 yang mengisi slot itu dengan Student Org office) - dibiarkan sebagai koridor terbuka tanpa nama/papan, bukan dianggap kesalahan untuk diperbaiki sekarang (sesuai instruksi "jangan ubah posisi sekarang").
- Jarak bebas: tidak ada validator otomatis untuk interior ini (sama seperti kawasan apartemen) - lebar pintu 1,6-2,0 m dan koridor/lobi >= 4 m dipakai konsisten, diperiksa dengan membaca kode (bukan uji berjalan), tapi belum diverifikasi berjalan kaki sungguhan di setiap sudut.
- `node tools/sync-dialog.js` dan `node tools/check-city.js` lolos 0 galat. Dimuat sekali di browser (hanya cek galat JavaScript saat start, bukan uji jalan-jalan, sesuai instruksi "jangan jalankan tes game") - konsol bersih; diverifikasi lewat `window.LINGO`: 9 NPC `sc_*` terdaftar, 6 pintu `sc_*` terdaftar (masuk/keluar + naik/turun tangga per lantai dengan `lv` benar), 67 collider di area gedung dengan sebaran 30/17/15 per lantai + 5 permanen (dinding tangga) - sebaran ini wajar (lantai 1 tidak berlubang atrium jadi lebih banyak dinding).

### 7.4an Interior Community Lounge (28 Nov 2026)

- Cek awal (dilaporkan sebelum membangun): kode lama di `buildWorld2Extras` (Tahap 7, komentar "Community Lounge, eksterior saja") hanya punya fasad - pintu dekoratif (box pintu+kaca, tanpa trigger masuk), kanopi, papan nama, papan "Coming soon", dua pot, dan satu `interiorBoards` ber-`kind:'locked'` (pesan "Community Lounge opens soon") yang sekadar menampilkan toast, bukan pintu sungguhan. Tidak ada interior, tidak ada `INTERIOR.community_lounge`, tidak ada `interiorDoors`. Pintu lama dipusatkan di `lcz` (tengah gedung, z 40,44), bukan persis di b 4,5..6,5 (z 39,59..41,59) seperti rancangan baru - digeser ke `dcz = w.z0 + 5,5` (z 40,59) supaya presisi.
- Interior dibangun di ruang jauh `LOUNGE_X = 9600` (fungsi baru `buildCommunityLoungeInterior`, dipanggil dari blok Tahap 7), koordinat lokal a 0..14,5 / b 0..10,7 dipetakan lewat `LX(a) = LOUNGE_X - 7,25 + a`, `LZ(b) = b - 5,35` (origin barat laut, sama seperti rancangan). Tinggi ruang 3,2 m, dinding krem (`roomShell`), lantai kayu terang.
- 6 zona (semua sesuai tabel rancangan, lihat kode untuk koordinat persis): Study Area (4 meja bundar d 1 m + 2 kursi biru/abu tiap meja, rak buku #1 di dekatnya), Wi-Fi Area (2 sofa kecil + meja, rak buku #2), Lounge (sofa L abu muda, 2 armchair biru, meja kopi bundar kayu, karpet biru-kotak 4,5x4,5), TV Wall di dinding timur (TV di atas media unit kayu, rak buku di bawah, papan lampu "Community Lounge" huruf putih di atas TV), Game Room (meja billiard, papan dart dinding utara, rak bola/stik), Meeting Room (sekat kaca utara dengan pintu kaca + sekat kaca barat, meja rapat 2,4x1,0, 6 kursi). Rak buku ketiga di dinding utara (a 7,5). 5 pot tanaman besar (4 sudut + 1 dekat jendela utara). Jendela besar lantai-ke-langit di dinding utara dan barat (tempelan kaca di atas dinding solid; collider tetap di dinding `roomShell`, bukan di kaca). 2 lampu gantung cincin emissive (Lounge dan Study Area) + 3 lampu langit-langit kecil (Wi-Fi, Game Room, Meeting Room).
- Pintu masuk: dinding barat a=0, b 4,5..6,5 (presisi sesuai rancangan), menghadap Central Garden. Jalur kecil 1,6 x 1,8 m dari pintu (x -85,92) ke tepi timur Central Garden (x -87,52) ditambahkan (`flat`, warna PATH) - satu-satunya pedestrian path yang cukup dekat untuk disambungkan langsung; Garden Walkway utama (Tahap 5) ada lebih jauh ke selatan (z 49-79), tidak disambungkan langsung (dicatat sebagai interpretasi, bukan tabrakan dengan rancangan).
- `interiorDoors`: `lounge_in` (x w.x0-1, z dcz -> masuk ke LX(1,2)/LZ(5,5) menghadap timur) dan `lounge_out` (dari LX(0,6)/LZ(5,5) -> keluar ke w.x0-1,6, dcz, menghadap barat), pola sama seperti pintu klinik/kamar asrama (teleport berbasis jarak dan arah hadap, bukan celah fisik di dinding).
- Collider yang dipasang (sesuai instruksi - dinding/jendela sudah lewat `roomShell`, kursi dan karpet sengaja tanpa collider): 4 meja bundar Study Area, meja Wi-Fi, 2 sofa Wi-Fi, sofa L (2 bagian) + 2 armchair + meja kopi bundar Lounge, media unit TV + rak buku TV Wall, meja billiard + rak bola/stik Game Room, 2 sekat kaca + meja rapat Meeting Room, 3 rak buku, 5 pot tanaman besar. "Pintu kaca" Meeting Room sengaja tanpa collider (celah masuk).
- `node tools/sync-dialog.js` dan `node tools/check-city.js` lolos 0 galat (tidak ada perubahan `city_layout.json`, hanya `index.html`). Dimuat sekali di browser hanya untuk memastikan tidak ada galat JavaScript saat start (bukan uji jalan-jalan penuh, sesuai instruksi "jangan jalankan tes game") - konsol bersih. Perlu dicek manual: berjalan ke pintu dan masuk/keluar interior, jarak bebas antar zona (dirancang >= 1,2 m lewat penempatan furnitur, tidak ada validator otomatis untuk ini), tampilan jendela dan pencahayaan.
- Belum: NPC lounge (sesuai instruksi, dibahas tahap berikutnya).

### 7.4ax Kawasan Apartemen Blok B, Tahap 9: peta dan NPC (30 Nov 2026)

Sumber: rancangan-kawasan-apartemen-blok-b.md Tahap 9 ("Peta dan NPC. Perbarui peta mini dan peta penuh, posisi NPC di kawasan, lalu sync dan check-city.js"). Tower B dan Gym & Fitness sudah punya ikon lewat tabel tempat bernomor (CITY_PLACES) sejak awal - tahap ini hanya melengkapi fitur yang BELUM punya representasi di peta.
- Peta: `AC_LABELS` baru (index.html, dekat `CITY_PLACES`) - daftar label kecil gaya sama dengan label gedung kampus (`CAMPUS_BLD`, ikon + nama di kotak biru tua) untuk Tower A, Tower C, Community Lounge, Swimming Pool, Basketball Court, dan Main Gate; diambil langsung dari `road_network_2_0.apartment_complex` (towers/lounge/pool/basketball/layout.gate), jadi otomatis ikut bila koordinat berubah lagi nanti. Dirender di `drawMapView` sesudah blok label kampus, tampil di peta mini dan peta penuh.
- NPC (dekoratif, tanpa dialog, lewat `addExtra` - bukan NPC Jejak baru): satu penghuni santai duduk di kursi kolam (lounger pertama, `pw.x0+2.4, pw.z0+2.2`); satu penghuni berdiri di lapangan basket (dekat tengah, di luar garis key); dua petugas keamanan berdiri di depan pos kiri dan kanan (menghadap jalan masuk, memakai look yang sama dengan Pak Bayu/Security Office kota agar konsisten); dua penghuni duduk di dua dari empat bangku Central Garden (bangku pertama dan ketiga di `gBench`, menghadap sesuai arah bangku). NPC bernama (`ruby`, `ai`, `naufal`, jalan-jalan lewat `npc_strolls`) tidak diubah - sudah melewati kawasan ini sejak 7.4aj.
- Tidak diubah: `city_layout.json` (tidak perlu field baru - semua label dihitung dari data pool/basketball/lounge/tower/gate yang sudah ada).
- `node tools/sync-dialog.js` dan `node tools/check-city.js` lolos 0 galat. **Tidak diuji di browser** sesuai aturan tahap ini di rancangan ("jangan jalankan tes game, hanya check-city.js dan sync") - perlu dicek manual: label baru terbaca di peta mini/penuh tanpa menumpuk dengan ikon lain, posisi dan hadap tiap NPC dekoratif wajar (tidak menembus kursi/bangku/dinding pos keamanan).
- Belum: Tahap 10 (laporan akhir rancangan - ringkasan seluruh Tahap 1-9 dan daftar yang perlu dicek manual di browser).

### 7.4am Perbaikan kolam renang - air sungguhan (27 Nov 2026)

- Masalah: kolam Tahap 8 (7.4al) hanya cat datar (lempeng warna nyaris sejajar dek, tanpa dinding/dasar), jadi "dasarnya terlihat, tidak ada air". Diperbaiki total: kolam sekarang berupa lubang sungguhan (dinding turun dari dek ke dasar, dasar lebih rendah, air transparan terpisah).
- Nilai yang dipakai (lihat kode di `buildWorld2Extras`, blok "kolam dibangun sebagai lubang sungguhan"): dek tetap di y 0,018 m (tidak diubah - "ketinggian sekarang"); bibir/lip kolam y 0,05 m (tidak diubah dari sebelumnya); permukaan air y -0,25 m (0,3 m di bawah bibir, sesuai permintaan - air tidak meluap ke dek); dasar dangkal y -1,35 m (kedalaman air 1,1 m, di bawah ambang 1,2 m yang diminta); dasar dalam y -2,05 m (kedalaman air 1,8 m, sesuai permintaan persis). Zona dangkal = 35% lebar kolam dekat tangga (sisi barat, dekat West Road - sisi pendek terdekat jalan); zona dalam = 65% sisanya, diblokir penuh lewat `addBoxCol` (pemain tidak bisa masuk sama sekali - realisasi dari "tidak boleh turun lebih dalam dari batas", sesuai saran pengguna sendiri untuk memakai collider). Tangga: 3 anak tangga di celah 2 m pada dinding barat, satu-satunya jalur masuk air.
- Keterbatasan mesin yang **tidak bisa dihindari** (harus diketahui pengguna): sistem gerak pemain di luar ruangan (`updatePlayer`) tidak pernah mengubah `P.pos.y` secara menerus (hanya dipatok per lantai di dalam gedung bertingkat) - tidak ada simulasi tinggi tanah/air yang sesungguhnya. Jadi pemain TIDAK akan terlihat turun fisik ke anak tangga atau "tenggelam" sebagian ke air; tubuh pemain tetap di ketinggian jalan normal sementara berjalan di atas geometri kolam yang sudah berdinding dan berair di sekelilingnya. Ini sesuai batasan yang pengguna sendiri izinkan ("tidak perlu renang penuh, cukup kecepatan dan batas tinggi"; "kamera tetap normal"), tapi dicatat eksplisit supaya tidak dianggap bug bila diuji nanti.
- Fisika: zona dangkal (`POOL.zone`) mengurangi `maxSpeed` jadi 50% dan menonaktifkan lari (dicek di `updatePlayer`, sebelum perhitungan kecepatan target). Zona dalam diblokir collider (bukan batas tinggi, sesuai saran pengguna "gunakan collider dinding bawah atau batas tinggi"). Efek percikan: `spawnPoolSplash()` memunculkan 7 partikel bola kecil sekali saat pemain baru masuk zona dangkal (`POOL.inWater` transisi false->true, dicek di `updatePool()`, dipanggil dari `step()`), jatuh dengan gravitasi dan pudar dalam 0,6 detik - tidak berulang selama pemain diam di air. Permukaan air beranimasi naik-turun 2 cm dengan periode ~10,5 detik (`Math.sin(t*0.6)*0.02`).
- Visual: dasar dangkal warna teal terang (0x5fb9ad), dasar dalam teal gelap (0x14544e), air teal transparan (opacity 0,62, warna 0x2fa89c), garis tepi keramik krem (0xf2efe6) di setiap tepi dinding, papan "Pool" dekat tangga dan papan peringatan "Keep Out · Deep End" di batas dangkal/dalam.
- `node tools/sync-dialog.js` dan `node tools/check-city.js` lolos 0 galat (data `city_layout.json` tidak berubah, hanya `index.html`). **Tidak diuji di browser** sesuai instruksi eksplisit pengguna ("jangan jalankan tes game") - perlu dicek manual: tampilan air/dinding/dasar dari dalam game, kecepatan berkurang saat masuk zona dangkal, zona dalam benar-benar tidak bisa dimasuki, percikan muncul sekali saat masuk, dan tidak ada sudut yang menjebak pemain.

### 7.4al Kawasan Apartemen Blok B, Tahap 8 (27 Nov 2026)

- Swimming Pool (u 6..34, v 4..16) dan Basketball Court (u 38..52, v 4..19 - tabel menabrak East Road u 50,8..55,4 sekitar 1,2 m, lebar dipotong ke u 38..50,8, pola sama seperti Car Park kanan yang juga dipotong ke tepi East Road). Eksterior saja: dek/lapangan, pagar keliling dengan celah pintu masuk di tengah sisi selatan (menghadap tower), belum bisa dimasuki (pola sama seperti Gym/Lounge - papan "opens soon").
- Swimming Pool: dek krem, kolam teal (tidak simetris - lebih dekat ke utara supaya ada ruang jalan di dekat pintu masuk), bibir kolam, dua kursi santai + payung. Basketball Court: lapangan oranye, garis putih (tepi, tengah, dua key/area kunci dengan garis lemparan bebas), dua ring (papan + tiang) di tiap baseline.
- Pagar: fungsi `fenceRect` baru (lokal di `buildWorld2Extras`) - segmen tipis keliling dengan collider, celah 2,6 m di tengah sisi selatan untuk pintu masuk, dua tiang gerbang di celah.
- Data: `road_network_2_0.apartment_complex.pool` dan `.basketball` (baru). Tidak ada tumpang tindih dengan tower/gym/lounge/garden/car park/jalan (dicek lewat skrip mandiri) dan keduanya di dalam batas blok (margin ke tepi utara blok 4 m).
- `node tools/sync-dialog.js` dan `node tools/check-city.js` lolos 0 galat. Diuji di browser (perlu, karena ini area baru): game termuat normal, papan "Swimming Pool" dan "Basketball Court" terlihat di pintu masuk, lapangan/kolam/ring terlihat sesuai rancangan, tidak ada collider gedung pengisi baru di area ini (sudah dikecualikan sejak perbaikan sebelumnya).
- Belum: Tahap 9 (peta mini/penuh dan penempatan NPC di kawasan apartemen) dan Tahap 10 (laporan akhir) - rancangan masih menyisakan dua tahap ini.

### 7.4ak Perbaikan game tidak termuat + Main Gate/pos keamanan/jalan selatan (26 Nov 2026)

- Bug kritis (game tidak termuat sama sekali): sisa referensi variabel `pt` (nama lama larik pohon Pocket Park) di baris `console.log` penutup `buildWorld2Extras`, setelah larik itu diganti nama jadi `gt` saat membangun ulang Central Garden (7.4aj Tahap 6). Menyebabkan `Uncaught ReferenceError: pt is not defined`, dunia gagal dibangun, game berhenti di layar memuat. Diperbaiki: `pt.length` -> `gt.length`. Diverifikasi lewat browser (`window.LINGO` kembali jadi objek setelah reload) - satu-satunya uji browser di tahap ini, khusus untuk memastikan bug termuat sudah hilang, bukan untuk memverifikasi geometri baru di bawah.
- Temuan (dilaporkan ke pengguna sebelum mengubah apa pun): data Main Gate dan pos keamanan sudah ada sejak 7.4ai Tahap 2 (`road_network_2_0.apartment_complex.layout.gate` dan `.security`), tapi tidak ada geometri 3D sama sekali di index.html (dicek lewat grep, nol hasil) - karena itu tidak terlihat di game walau datanya sudah lama ada. Jalan barat/timur/selatan dan jalur keluar (`.layout.roads`, `.layout.exit`) juga belum punya geometri 3D, sesuai catatan 7.4ai sendiri ("geometri 3D menyusul tahap lanjut") yang belum pernah disusulkan.
- Dibangun (hanya tiga hal yang diminta - Main Gate, pos keamanan kiri/kanan, jalan masuk dari selatan; tower dan Car Park TIDAK disentuh): South Road (x -121,22..-65,81, z 85,09..89,59) sebagai jalan aspal dengan garis tengah putus-putus, terdaftar di ROADS; jalur masuk gerbang (u22..33, v100..106) aspal menyambung dari South Road, garis tengah kuning putus-putus; Main Gate dua pilar (navy, topi kuning) + palang atas + papan nama "FLUENT APARTMENTS" dua sisi (`signPlane`, pola sama dengan gerbang kampus); dua pos keamanan (`security_left`/`security_right`) badan kotak krem, jendela kaca menghadap dalam, pintu menghadap gerbang, papan "Security", collider masing-masing. Semua di `buildWorld2Extras`, setelah blok Community Lounge (7.4aj Tahap 7), sebelum `buildFluentMall`.
- Tidak diubah (sesuai batasan): data `city_layout.json` tidak diubah (koordinat gate/security/south_road sudah benar dari 7.4ai), tower A/B/C, Car Park kiri/kanan, Central Garden, Community Lounge - tidak disentuh.
- Belum dibangun: jalur keluar terpisah (`exit_road`) - tidak diminta tahap ini, tetap data-saja seperti sebelumnya.
- Perbaikan lanjutan (pengguna uji coba, masih 26 Nov 2026): West Road dan East Road (data sejak Tahap 2, sepanjang tepi barat/timur blok, bersebelahan dengan Car Park kiri/kanan) ikhirnya dibangun 3D (aspal + garis tengah putus-putus, didaftarkan di ROADS) supaya mobil bisa keluar-masuk Car Park. Ditemukan: tengah kompleks (celah antara pintu gerbang dan Car Park, u 0..46,3 v 90..100 kira-kira / x -116,72..-70,42 z 69,1..79,09) masih belum bisa dilalui mobil karena belum ada jalan di sana - gerbang berada di tengah (x -99,22..-88,22) sedangkan Car Park ada di kedua sisi (barat/timur), jadi mobil yang lewat gerbang akan macet di tengah tanpa jalur penghubung. Dibangun "Gate Approach": pelataran aspal selebar penuh (x -116,72..-70,42, menyambung West Road dan East Road) di celah itu (z 69,1..79,09), menyatu dengan ujung selatan Garden Walkway (pot tanaman Tahap 5 tetap ada, menjadi penanda jalur pejalan kaki di tengah pelataran, cukup lebar untuk dihindari mobil). Dengan ini rute penuh tersambung: South Road -> Main Gate -> Gate Approach -> West Road/East Road -> Car Park (dan seterusnya ke tower).
- Perbaikan "bangunan tanpa fungsi di atas parkir": sistem pengisi blok generik (`buildWorld2Extras` bagian 7, K14) ternyata tetap menghasilkan gedung latar acak tanpa nama di `blk_west_res_b` karena area kawasan apartemen belum dikecualikan - salah satu gedung bisa muncul tepat di atas Car Park dan colliernya (solid) menghalangi mobil. Diperbaiki dengan mengecualikan seluruh `blk_west_res_b` dari pengisi blok generik (bukan sekadar menandai tiap fitur satu per satu), karena seluruh lahan blok ini sudah punya rancangan sendiri (tower, gym, taman, lounge, gerbang, pos keamanan, parkir, jalan) sehingga tidak perlu gedung pengisi generik lagi.
- `node tools/check-city.js`: LOLOS, 0 galat (setelah tiap perbaikan). Diuji di browser kali ini (instruksi "jangan jalankan tes" ada di permintaan tahap gerbang awal, tapi perbaikan lanjutan ini perlu verifikasi visual karena memperbaiki laporan bug pengguna): game termuat normal; collider di celah gerbang-parkir sudah tidak ada gedung pengisi (dicek lewat window.LINGO.colliders); Gate Approach + West/East Road terdaftar dan tersambung penuh (dicek lewat window.LINGO.ROADS); tangkapan layar dari dalam gerbang dan dari Car Park kiri menunjukkan jalan aspal menyambung tanpa penghalang.

### 7.4ai Kawasan Apartemen Blok B, Tahap 1-2 (26 Nov 2026)

Sumber: rancangan-kawasan-apartemen-blok-b.md (folder proyek). Blok blk_west_res_b, kerangka lokal u = x + 121,22, v = z + 20,91. Hanya data (city_layout.json); belum ada geometri 3D baru di index.html selain penggantian nama "Iron Gym" -> "Gym & Fitness".
- Tahap 1: Central Garden menggantikan pocket park (u 21,7..33,7 v 38,3..70; kind data tetap "pocket_park"). Gym & Fitness pindah dari blk_west_res_a ke blk_west_res_b (u 4,5..19 v 56..66,7, pintu ke timur); footprint masih ukuran lama (rebuild eksterior di Tahap 7 rancangan). Apartemen tidak berubah (sudah di blk_west_res_b sisi utara). check-city.js: aturan Gym/Apartemen di West Residential diperlebar jadi per distrik.
- Tahap 2: data Main Gate (u22-33 v100-106), pos keamanan kiri/kanan, jalan barat/timur/selatan (loop satu arah), jalur keluar terpisah pojok tenggara, disimpan di road_network_2_0.apartment_complex.layout. Dicek manual (skrip mandiri, bukan check-city.js): tidak menabrak footprint Gym/Apartemen/Central Garden, semua rect dalam batas blok.
- Tahap 3 (26 Nov 2026): dua Car Park (kiri x -116,7..-102,2, kanan x -84,9..-70,4, z 51,1..69,1), garis parkir dan papan "Car Park". Tahap 4: Tower B = gedung "apartment" dipindah ke pusat (-93,52, 5,79) rotasi 0 (interior dan NPC ruby/naufal/ai/jodi tidak berubah, ikut otomatis lewat sistem pose gedung bernomor). Tower A dan C: 11,4 x 11,7 m, 5 lantai, 15 m, berotasi sungguhan +-15 derajat (bukan kelipatan 90 derajat seperti gedung bernomor; dirender lewat THREE.Group diputar, collider tetap kotak AABB karena mesin tabrakan di sini hanya kotak lurus) di pusat (-108,22, 20,09) dan (-78,52, 20,09). t2/t3 sudah punya bentuk 3D dan interior 5 lantai sejak sebelumnya (PLAN.md 7.4h) - hanya posisi/rotasi/nama yang diubah, bukan dibangun ulang.
  - check-city.js: aturan "ukuran sama dengan tower 1" memakai t.size (bukan t.extent, karena AABB tower berotasi lebih besar dari ukuran asli); jarak minimum antar tower ke tower 1 dilonggarkan dari 3 m jadi tanpa tabrakan (posisi rancangan memang rapat); "Apartemen harus dekat jalan kolektor" menerima akses lewat plaza (Central Garden) karena pintu kini menghadap taman di dalam kompleks, bukan jalan kota; kantong parkir baru dicek tidak menimpa tower/gedung lain.
  - Efek samping pemindahan Tower B: jalur jalan-jalan NPC ruby dan ai (dari dekat Apartemen lama ke Pocket Park lama) menembus jejak Tower B baru; diganti jalur pendek baru (x -96 dan x -91, z 13..45) lurus ke Central Garden, bebas dari Tower A/C/Gym. Kantong parkir mobil pemain (player_cars.apartment) dipindah ke dalam Car Park kiri, dekat pintu Tower B yang baru.

### 7.4ah Student Dormitory A, Tahap 1-4 (25 Nov 2026)

Sumber: rancangan-asrama-a.md (folder proyek). Semua teks di dalam game bahasa Inggris.
- Eksterior: Asrama A (u 10..21,5 v 32..52) bisa dimasuki dari pintu muka selatan (ke jalur depan asrama v 52..55); papan "segera dibuka" hanya dihapus untuk Asrama A. Asrama B tetap terkunci.
- Interior pola apartemen: satu ruang jauh per lantai (x 9000 + (lantai-1) x 60, kunci dorm_a, dorm_a_f2..f4), lift pilih lantai ke 4 lantai, tangga (panel lantai yang sama, hanya lantai bersebelahan). Inti lift/tangga di ujung timur.
- Lantai 1 (Tahap 1): Lobby + Reception (meja resepsionis, rak kunci, bangku, papan Directory), Cafeteria (meja kasir, mesin kasir, papan menu, 4 meja makan), Common Room (TV, 2 sofa, meja kopi, Notice Board).
- Lantai 2 (Tahap 2): Shared Kitchen di ujung barat (kompor, kulkas, wastafel, meja makan bersama), lorong dengan 6 pintu kamar (201-206, papan nama dua penghuni tiap pintu). Room 202 bisa dimasuki (ruang jauh tersendiri x 9300: bunk bed, 2 meja belajar + kursi, lemari, rak buku kecil, jendela); 201/203-206 terkunci.
- Lantai 3 (Tahap 4): Small Prayer Room di ujung barat (karpet sajadah, ceruk kiblat, rak Al-Quran, rak sandal), lorong dengan 6 pintu kamar (301-306). Room 302 bisa dimasuki (sama seperti Room 202); 301/303-306 terkunci.
- Lantai 4 (Tahap 4): Group Study Room (barat, meja besar 6 kursi, papan tulis, rak referensi) | lorong 4 pintu kamar (401-404) | Mini Library (timur, 2 rak buku, sudut baca). Room 402 bisa dimasuki; 401/403/404 terkunci.
- Tahap 3 (NPC dan dialog, dikerjakan setelah Tahap 4): sumber `claude/dialog-asrama/` (asrama_profiles.json, asrama_dialog.json, campus_vocab_dorm.json), disalin ke `data/campus/` dengan skema disamakan ke `npc_kampus_pengajar_profiles.json` (npc_id/nama/peran/sifat/gaya_bicara/suka/tidak_tahu_atau_tidak_mau_bahas/relasi_sapaan/dialog_ids) dan `campus_vocab_faculty_*.json` (id/place/word/pos/meaning_id/example_en/example_id/level/type/object_anchor; 54 kata, type "phrase", tanpa object_anchor). Terdaftar di `NPC_SOURCES` dan blok fallback `tools/sync-dialog.js`; 54 kata digabung ke `vocab.json`. NPC lantai 1-2 (Bu Ratna, Dimas, Sinta, Kevin, Kak Wulan) ditempatkan (menggantikan figuran dekoratif di posisi yang sama). Data Hasan/Tomi/Alya/Rafi (lantai 3-4) terdaftar tapi NPC belum ditempatkan (permintaan pengguna; catatan: lantai 3-4 sebenarnya sudah dibangun di Tahap 4, jadi ini bisa disusulkan kapan saja). Perbaikan: `isKampusMenu` di index.html diperluas dari `/^(dosen|pengajar|ch)_/` menjadi `/^(dosen|pengajar|ch|dorm)_/` supaya dialog "topik" tanpa "intro" (seperti pengajar_*) bisa dibuka; tanpa ini NPC asrama tidak akan pernah menampilkan dialog sama sekali.
- Tahap 4 (lanjutan, 25 Nov 2026): NPC Hasan (Prayer Room, lantai 3), Tomi (Room 302, lantai 3), Alya (Group Study Room, lantai 4), Rafi (Mini Library, lantai 4) ditempatkan, menggantikan figuran dekoratif di posisi yang sama (pola DORM_NPC_QUEUE, sama seperti Tahap 3). Kesembilan NPC asrama kini tampil.
- Tahap 5 (25 Nov 2026): papan kosakata asrama di Common Room (lantai 1, pola sama dengan papan KOSAKATA Balai Kota, kind baru `dormvocab`), menampilkan seluruh 54 kata campus_vocab_dorm.json lintas lantai/kamar (tidak dibatasi per place seperti papan kata lain). Dinding selatan, x 8,8 (lokal), dekat lift (x 13,4) dan tangga (x 12,25), jauh dari sofa/TV/meja kopi dan lubang tangga. Interior kamar (Room 202/302/402), Shared Kitchen, Prayer Room, Study Room, dan Mini Library sudah lengkap sejak Tahap 2 dan 4; tidak diubah.
- Belum: Asrama B (Tahap 5 asli rancangan, penomoran beda dari Tahap 5 di atas).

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
- Revisi 2 (pengguna, 25 Nov 2026, setelah uji browser): Gedung Olahraga v0 8 (tabel v 3..26, menabrak rel kereta layang yang lewat di z -193,1 dekat tepi utara blok kampus); gedung dipersempit ke v 8..26 (18 m, bukan 23 m), sisi utara (u, v1, tinggi) tidak berubah. Jarak ke rel sekitar 3,8 m.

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
