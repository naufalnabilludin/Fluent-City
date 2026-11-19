# PLAN.md — Lingo District / Fluent City
Dokumen acuan tunggal. Jika sebuah tempat, NPC, atau objek tidak tercantum di sini, berarti belum ada di game. Setiap sesi Claude Code/Fable membaca file ini sebelum bekerja, bersama CATATAN.md (status build terbaru).

**Jangan edit daftar ini dari chat atau dari dalam kode.** Edit di sini dulu, baru minta model mengerjakan sesuai perubahan.

---

## 1. Ringkasan

- Total tempat: **11** (10 awal + Bank, ditambahkan Nov 2026)
- Total kosakata: **550 kata**, 50 per tempat (500 awal + 50 bank)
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

Catatan: "Ada" berarti bangunan luar dan NPC sudah ada di `index.html`; interior dengan objek berlabel kosakata (bagian 3 di bawah) **belum dibuat untuk tempat manapun** — ini pekerjaan baru (lihat Fase 3c pada bagian 5).

NPC per tempat (nama final):
- Apartemen: Naufal, Ai, Jodi (tetangga/penjaga lobi)
- Kafe: Maya (barista)
- Pasar: Mr. Okafor, Kiki (menggantikan Azwa), Ojak, Adam, Hayat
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
`type` adalah `"object"` (ada benda fisik untuk diklik di interior) atau `"phrase"` (kata/ungkapan konteks, tanpa objek fisik). `place` memakai slug: apartment, cafe, market, school, station, terminal, park, clinic, library, office.

### 4.2 `dialog_seed.json`
Satu contoh percakapan lengkap per tempat, dengan struktur sama seperti bagian 06 PDF (node, choices, rating ok/best/rude, feedback, new_words merujuk ke id di vocab.json). Dipakai sebagai acuan gaya saat menulis percakapan lain di setiap fase build — bukan pengganti seluruh dialog.json.

---

## 5. Urutan pembangunan yang disepakati

Urutan ini berlaku mulai Nov 2026. Setiap langkah punya file prompt di folder prompts/.

1. Fase 2a dan 2b (stasiun, terminal, taman, sekolah, klinik, misi harian, fast travel): dikerjakan lebih dulu. Prompt: di sesi sebelumnya.
2. Fase 3c: sistem interior generik, dipilot di Kafe (masuk/keluar, label objek, papan menu 50 kata). Selesai.
3. Fase 3d: sistem interior dan papan kata ke 7 tempat (Apartemen, Pasar, Sekolah, Stasiun, Terminal, Taman, Klinik). Prompt: prompts/fase-3d.md.
4. Fase 3a: Perpustakaan dan Kantor, cerita pendek, simulasi wawancara, dan audio. Prompt: prompts/fase-3a.md.
5. Fase 2c: taksi (Pak Hadi), mobil pribadi, dan lalu lintas sederhana. Prompt: prompts/fase-2c.md. Dikerjakan setelah 3a, karena lokasi harus final.
5b. Fase 2d: perluasan peta kota (2 sampai 3 kali lebih luas, jaringan jalan lebih banyak, distrik pengisi), plus Bank (tempat ke-11, interior dan 50 kata). Prompt: prompts/fase-2d.md. Koordinat 10 tempat yang sudah ada tidak berubah.
6. Mode AI bebas: ditunda sampai ada keputusan server dan biaya. Belum ada prompt.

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
