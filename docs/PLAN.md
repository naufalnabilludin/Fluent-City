# PLAN.md — Lingo District / Fluent City
Dokumen acuan tunggal. Jika sebuah tempat, NPC, atau objek tidak tercantum di sini, berarti belum ada di game. Setiap sesi Claude Code/Fable membaca file ini sebelum bekerja, bersama CATATAN.md (status build terbaru).

**Jangan edit daftar ini dari chat atau dari dalam kode.** Edit di sini dulu, baru minta model mengerjakan sesuai perubahan.

---

## 1. Ringkasan

- Total tempat: **20** (11 awal + 9 ruko baru, ditambahkan Nov 2026)
- Total kosakata: **550 kata** aktif (11 tempat × 50); 9 ruko baru **kerangka dulu**, kosakata menyusul
- Ruko baru: interior + objek anchor sudah ada di game, vocab.json diisi bertahap per 3 tempat
- Setiap tempat punya **interior** yang bisa dimasuki (mekanik dari bagian 04 PDF: E di pintu → fade 0,4 detik → muncul di dalam)
- Sumber kosakata: `vocab.json` (lihat bagian 3)
- Sumber dialog: `dialog.json` per tempat (ditulis bertahap per fase; `dialog_seed.json` adalah contoh gaya/template)

---

## 2. Daftar 10 tempat

| # | Tempat | Distrik | Level buka | Status | Fase build |
|---|---|---|---|---|---|
| 1 | Apartemen | Pinggiran | A0 | Ada (Fase 1) | — |
| 2 | Kafe Blue Heron | Pusat | A1 | Ada (Fase 1) | — |
| 3 | Pasar Harbor Market | Pusat | A1 | Ada (Fase 1) | — |
| 4 | Sekolah Language Academy | Pinggiran | A1 | Belum | 2b |
| 5 | Stasiun Fluent Central | Pusat | A2 | Belum | 2a |
| 6 | Terminal Bus | Pinggiran | A2 | Belum | 2a |
| 7 | Taman Riverside | Pinggiran | A2 | Belum | 2a |
| 8 | Klinik Bay Clinic | Pinggiran | B1 | Belum | 2b |
| 9 | Perpustakaan | Pusat | B2 | Belum | 3a |
| 10 | Kantor Skyline Tower | Pusat | C1 | Belum | 3a |
| 11 | Bank | Pusat | B1 | Belum | 2d |
| 12 | Minimarket "FreshMart" | Pusat | A1 | Kerangka | 3f |
| 13 | Rumah Tetangga (Pak Budi) | Pinggiran | A1 | Kerangka | 3f |
| 14 | Restoran "Noodle House" | Pusat | A1 | Kerangka | 3f |
| 15 | Kantor Pos | Pusat | A2 | Kerangka | 3g |
| 16 | Salon "Fresh Cut" | Pinggiran | A2 | Kerangka | 3g |
| 17 | Hotel "City Inn" | Pusat | B1 | Kerangka | 3g |
| 18 | Bengkel & SPBU "Quick Fix" | Pinggiran | A2 | Kerangka | 3h |
| 19 | Bioskop "Star Cinema" | Pusat | B1 | Kerangka | 3h |
| 20 | Gym "Iron Gym" | Pinggiran | A2 | Kerangka | 3h |

Catatan ruko baru (12–20): "Kerangka" artinya bangunan bisa dimasuki, ada objek di dalam, papan kata menampilkan "Coming soon — kosakata akan segera hadir", NPC ada tapi belum punya dialog (hanya sapaan). Kosakata dan dialog diisi bertahap: 3f (12–14), 3g (15–17), 3h (18–20).

NPC ruko baru (sementara, bisa diubah):
- Minimarket: Pak Roni (kasir)
- Rumah Tetangga: Bu Sari (tuan rumah)
- Restoran: Chef Lina (pelayan merangkap koki)
- Kantor Pos: Pak Yusuf (pegawai pos)
- Salon: Kak Rima (penata rambut)
- Hotel: Mr. James (resepsionis)
- Bengkel: Mas Budi (montir)
- Bioskop: Dina (kasir tiket) — nama sementara, berbeda dari Ms. Dina Bank
- Gym: Coach Ari (pelatih)

Catatan: "Ada" berarti bangunan luar dan NPC sudah ada di `index.html`; interior dengan objek berlabel kosakata (bagian 3 di bawah) **belum dibuat untuk tempat manapun** — ini pekerjaan baru (lihat Fase 3c pada bagian 5).

NPC per tempat (nama final):
- Apartemen: Naufal, Ai, Jodi (tetangga/penjaga lobi)
- Kafe: Maya (barista)
- Pasar: Mr. Okafor, Kiki (menggantikan Azwa), Ojak, Adam, Hayat, Bram (financial coach, pojok "Bram's Money Corner"; ditambahkan lewat chat 16 Nov 2026, lihat karakter-bram-financial-coach.md)
- Sekolah: Ms. Nita (guru)
- Stasiun: Daniel (loket)
- Terminal: Ms. Reyes (informasi)
- Taman: Sam (musisi), Afwa (pengunjung), Azwa (pengunjung) — Afwa dan Azwa pindah ke taman (keputusan final)
- Klinik: Tria (resepsionis), dr. Brian
- Perpustakaan: Jordan (pustakawan)
- Kantor: Mr. Whitfield (manajer)
- Bank: Ms. Dina (teller). Nama ini sementara, perlu dikonfirmasi.
- Jalan (bukan tempat): Pak Hadi (sopir taksi), ditambahkan di Fase 2c. Dialog taksi hanya memakai kata yang sudah ada di vocab.json (misalnya "turn left", "straight ahead", "how far", "fare", "destination").

---

## 2b. Kawasan kampus (baru, Nov 2026)

Kawasan kampus di sisi barat peta Fluent City. Bukan tempat ke-21 di daftar 20 tempat. Nama kerja: **Fluent University** (fiksi, bisa diganti). Spec lengkap: `fase-kampus-tahap1.md`.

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
- **Bukan tempat ke-21:** kampus tetap di luar daftar 20 tempat, jadi pintunya tanpa kunci level. Kampus tidak dihitung "sudah dikunjungi" dan tidak dipakai misi harian. Gedung kampus dipanggil "Gedung Komunikasi", "Rektorat", dan seterusnya di buku catatan.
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
  - **Ruang jurusan:** 20 × 12 m.
    - Kelas di barat. Ruang dosen di timur, dipisah sekat dengan bukaan di selatan.
    - Benda di dinding utara, dinding barat, dan empat meja di tengah.
    - Papan kata di dinding barat. Papan penghormatan di dinding selatan, dekat pintu.
  - **Rektorat:** 24 × 14 m.
    - Ruang Rektor di barat laut: meja rektor, stempel, kursi kulit, bendera, bingkai sertifikat, dan Prof. Hendrik Santoso di belakang meja.
    - Ruang Rapat di tengah: meja rapat, sofa tamu, spanduk, dispenser.
    - Ruang Wakil Rektor di timur laut: meja, baki dokumen, rak, dan Dr. Ayu Lestari.
    - Lobi di selatan.
  - **Posisi ruang dalam:** x 1400–1760, setelah ruko.
- **Tampilan NPC:** pembuat karakter yang sama, nama dari profil. Jenis suara dipilih menurut nama: Hendrik, Reza, Teguh, Arman pria; Ayu, Nadia, Yuliana, Sekar wanita.

---

## 3. Spesifikasi interior (per tempat)

Format tiap tempat: deskripsi ruangan singkat, lalu daftar **objek interior** yang bisa didekati dan diberi label kosakata (mekanik sama seperti bench/lamp/bicycle di Fase 0). Setiap objek merujuk ke satu entri `"type": "object"` di `vocab.json` lewat field `object_anchor`.

Target 8–12 objek berlabel per tempat. Sisa kosakata (sampai 50) adalah kata/frasa konteks (tindakan, sifat, ungkapan) yang muncul lewat dialog, papan, atau pengumuman — tidak harus berupa objek fisik yang diklik.

### 3.1 Apartemen (A0)
Ruang tamu kecil menyatu dengan dapur, satu kamar tidur di belakang.
Objek: bed, pillow, blanket, closet, mirror, lamp, kitchen, fridge, table, chair, mailbox, photo frame

### 3.2 Kafe Blue Heron (A1)
Ruang kafe dengan meja bar di depan, beberapa meja duduk, etalase kue di samping kasir.
Objek (9, sesuai `type: object` di vocab.json; anchor: menu_01, counter_01, mug_01, straw_01, napkin_01, bakery_case_01, tray_01, cashier_01, window_seat_01): menu, counter, mug, straw, napkin, bakery case, tray, cashier, window seat. Wifi sign dipasang sebagai dekorasi tanpa label. Papan menu di dinding menampilkan seluruh 50 kata kafe (9 objek + 41 phrase) sebagai daftar yang bisa dibuka dengan E.

### 3.3 Pasar Harbor Market (A1)
Lorong pasar terbuka dengan beberapa kios: buah, sayur, ikan/daging, pakaian.
Objek: basket, scale, price tag, stall, fruit crate, vegetable crate, fish counter, clothing rack, cash box, plastic bag

**Bram's Money Corner** (ditambahkan lewat chat 16 Nov 2026): meja kecil di sudut pasar, NPC Bram (financial coach). Isi percakapan bukan kosakata vocab.json, melainkan 50 dialog cerita dari `karakter-bram-financial-coach.md` → `bram_dialogues.json`, ditampilkan sebagai panel baca dua bahasa (lihat `bram-dialog-loader.js`), bukan mesin dialog pilihan/rating seperti NPC lain. Tidak menambah kata baru ke vocab.json.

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
Area terbuka di luar ruangan (tidak ada interior tertutup) — anggap "interior" = area taman itu sendiri.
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

### 3.12 Minimarket "FreshMart" (A1) — KERANGKA
Minimarket kecil: rak produk berjajar, kasir di depan, lemari pendingin di belakang.
Objek anchor (10): shelf_01, cashier_02, fridge_case_01, basket_02, receipt_02, price_tag_02, barcode_scanner_01, bag_rack_01, promo_sign_01, card_reader_01
Papan kata: "Coming soon" sampai vocab diisi.

### 3.13 Rumah Tetangga (A1) — KERANGKA
Ruang tamu sederhana, dapur kecil terlihat dari tamu.
Objek anchor (10): sofa_01, coffee_table_01, tv_01, photo_wall_01, curtain_01, flower_vase_01, bookcase_02, door_mat_01, fan_01, wall_clock_02
Papan kata: "Coming soon".

### 3.14 Restoran "Noodle House" (A1) — KERANGKA
Ruang makan dengan meja-meja, dapur terbuka di belakang, papan menu di dinding.
Objek anchor (10): dining_table_01, chopsticks_01, bowl_01, menu_board_02, pot_01, apron_01, napkin_02, condiment_rack_01, order_pad_01, takeaway_box_01
Papan kata: "Coming soon".

### 3.15 Kantor Pos (A2) — KERANGKA
Loket di depan, rak paket di belakang, mesin timbang di loket.
Objek anchor (10): counter_03, parcel_shelf_01, scale_02, stamp_machine_01, envelope_rack_01, mailbox_02, tracking_screen_01, priority_sign_01, postcard_display_01, pen_holder_01
Papan kata: "Coming soon".

### 3.16 Salon "Fresh Cut" (A2) — KERANGKA
Kursi salon di depan cermin besar, meja peralatan di samping.
Objek anchor (10): salon_chair_01, mirror_02, hair_dryer_01, scissors_case_01, comb_rack_01, shampoo_shelf_01, cape_hook_01, appointment_board_02, tip_jar_01, hair_color_chart_01
Papan kata: "Coming soon".

### 3.17 Hotel "City Inn" (B1) — KERANGKA
Lobi hotel dengan meja resepsionis, sofa tunggu, kunci kamar di belakang loket.
Objek anchor (10): front_desk_01, key_rack_01, lobby_sofa_01, luggage_cart_01, elevator_01, brochure_stand_02, check_in_form_01, wifi_sign_02, newspaper_rack_01, bell_desk_01
Papan kata: "Coming soon".

### 3.18 Bengkel & SPBU "Quick Fix" (A2) — KERANGKA
Area servis dengan lift mobil, meja kasir, pompa bensin terlihat dari kaca.
Objek anchor (10): car_lift_01, tool_cabinet_01, oil_rack_01, tire_stack_01, invoice_board_01, air_pump_01, gas_pump_01, wrench_01, mechanic_uniform_01, service_schedule_01
Papan kata: "Coming soon".

### 3.19 Bioskop "Star Cinema" (B1) — KERANGKA
Lobi bioskop dengan loket tiket, etalase popcorn, pintu masuk ke studio.
Objek anchor (10): ticket_counter_02, popcorn_stand_01, movie_poster_01, screen_door_01, seat_map_01, soda_dispenser_01, candy_shelf_01, now_showing_board_01, loyalty_card_01, studio_sign_01
Papan kata: "Coming soon".

### 3.20 Gym "Iron Gym" (A2) — KERANGKA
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
`type` adalah `"object"` (ada benda fisik untuk diklik di interior) atau `"phrase"` (kata/ungkapan konteks, tanpa objek fisik). `place` memakai slug: apartment, cafe, market, school, station, terminal, park, clinic, library, office, bank, minimart, neighbor_house, restaurant, post_office, salon, hotel, garage, cinema, gym.

### 4.2 `dialog_seed.json`
Satu contoh percakapan lengkap per tempat, dengan struktur sama seperti bagian 06 PDF (node, choices, rating ok/best/rude, feedback, new_words merujuk ke id di vocab.json). Dipakai sebagai acuan gaya saat menulis percakapan lain di setiap fase build — bukan pengganti seluruh dialog.json.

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
7. Fase 3f (kerangka ruko batch 1 — Minimarket, Rumah Tetangga, Restoran): interior + NPC sapaan + papan kata "Coming soon", tanpa vocab. **Model: Opus.** Prompt: prompts/fase-3f-ruko.md (belum dibuat).
8. Fase 3g (kerangka ruko batch 2 — Kantor Pos, Salon, Hotel): sama seperti 3f. **Model: Opus.** Prompt: prompts/fase-3g-ruko.md (belum dibuat).
9. Fase 3h (kerangka ruko batch 3 — Bengkel, Bioskop, Gym): sama seperti 3f. **Model: Opus.** Prompt: prompts/fase-3h-ruko.md (belum dibuat).
10. Fase 4f/4g/4h (isi kosakata 9 ruko): vocab.json + dialog diisi bertahap per batch. **Model: Sonnet/Opus.** Belum ada prompt — dikerjakan setelah kerangka selesai.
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
- Dosen kedua per jurusan serta dialog topik dan deep: sengaja belum dibuat. Hanya intro yang ada.
- Fakta papan penghormatan perlu dicek ulang ke sumber resmi sebelum rilis, sesuai catatan di `kampus_dosen_dan_papan_penghormatan.md` bagian 5.

## 2c. NPC kampus dan papan penghormatan (17 Nov 2026)
- Rektor Prof. Hendrik Santoso, Wakil Rektor Dr. Ayu Lestari, dan enam dosen fiktif (satu per gedung). Profil: `npc_kampus_profiles.json`. Dialog intro: `npc_kampus_dialog_intro.json`.
- Tokoh nasional hanya dipakai sebagai papan penghormatan gedung dengan keterangan singkat. Detail di `kampus_dosen_dan_papan_penghormatan.md`. Tokoh nyata tidak punya NPC atau dialog.
- Kosakata 350 entri ada di `campus_vocab_rectorate.json` dan `campus_vocab_faculty_*.json`.
- Sudah dibangun (17 Nov 2026):
  - Kedelapan NPC berdiri di gedungnya.
  - Intro dimuat lewat mesin NPC pilot (sumber ke-7 di `NPC_SOURCES`).
  - Papan penghormatan berupa objek yang bisa dibaca dengan E, di luar dan di dalam tiap gedung.
- Belum dibuat (sengaja, sesuai prompt): dosen kedua per jurusan, serta dialog topik dan deep.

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
  - `vocab.json`: 1.000 → 1.350 entri. 350 entri kampus ditambahkan di akhir, dan entri lama tidak berubah.
  - `campus_layout.json`:
    - `stage` 2;
    - `status: "open"`, `vocab_place`, `lecturer_npc`, dan `honor` per gedung;
    - Rektorat `enterable: true`.
  - `tools/sync-dialog.js`: ikut menanam data NPC kampus.
  - `tools/check-npc.js`: ikut membaca file NPC kampus.
