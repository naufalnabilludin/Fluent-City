# Uji Kampus Fluent University (Tahap 2)

Tanggal: 17 Nov 2026. Hasil: **semua lolos**, 0 galat konsol.

## Cara uji

- **Validasi data:** `node tools/check-kampus.js`.
- **Uji di game:** `tools/test-kampus.js`, dijalankan di tab game pada `http://localhost:5174` (bukan 5173, karena 5173 berisi simpanan pemain).
  - Uji memakai browser bawaan aplikasi, setara Playwright: halaman sungguhan, Three.js berjalan, dan semua aksi lewat tombol E (`keydown KeyE`).
  - Simpanan diawali kosong, lalu `localStorage` port 5174 dibersihkan setelah uji.
- **Langkah per gedung:**
  1. Berdiri di depan pintu, lalu baca papan penghormatan luar dengan E.
  2. Masuk dengan E.
  3. Untuk tiap benda berlabel, cari posisi berdiri yang tidak terdorong tabrakan dan berjarak ≤ 1,5 m. Label harus muncul dengan kata, arti, dan contoh yang sama dengan vocab.json.
  4. Dengarkan satu kata.
  5. Buka papan kata dengan E (50 baris).
  6. Baca papan penghormatan dalam dengan E.
  7. Keluar dengan E. Pemain harus muncul di depan pintu, dalam jarak < 0,3 m dari titik muncul.
- **Langkah per NPC:**
  1. Berdiri 1,75 m di depan meja, lalu tekan E.
  2. Jalankan intro tiga kali, sekali dengan pilihan best, sekali ok, dan sekali rude di setiap giliran. Catat kalimat NPC, umpan balik, dan perubahan relasi.
  3. Intro hanya bisa diambil sekali (`once`). Karena itu, untuk uji ok dan rude, status NPC dikembalikan ke "belum kenal" dan relasi diatur ke 1, supaya penurunan terlihat. Pengembalian ini hanya untuk uji dan tidak ada di game.
  4. Sesudah intro best, tekan E lagi. Yang muncul harus sapaan dari `relasi_sapaan`.

## Validasi data (`node tools/check-kampus.js`)

```
Kampus: 8 profil, 8 dialog, 72 pilihan, 55 new_words, 350 kata kampus, 7 papan penghormatan
LOLOS: 0 galat
```

**Yang diperiksa:**
- `start` dan setiap `next` menunjuk node yang ada. Semua node terjangkau dan ada jalan ke `end`.
- Setiap node punya tepat best/ok/rude, dan `accept` terisi untuk best dan ok.
- Setiap new_words ada di vocab.json dan tempatnya sama dengan gedung NPC.
- Setiap `dialog_ids` di profil ada di file dialog, dan `relasi_sapaan` punya tiga tingkat.
- vocab.json:
  - 50 kata per tempat, 350 kata kampus, dan awalan id benar.
  - 10 anchor per tempat, dan semuanya dipasang di index.html.
  - Isi sama persis dengan `campus_vocab_*.json`, tanpa id ganda.
- Papan penghormatan sama dengan tabel di `kampus_dosen_dan_papan_penghormatan.md`.
- Tokoh nyata tidak dipakai sebagai NPC.

**Uji negatif:** pada salinan data diberi 7 kesalahan sengaja, yaitu:
- `next` salah;
- `accept` kosong;
- new_words dari tempat lain;
- rating ganda;
- new_words yang tidak ada;
- `dialog_id` profil yang hilang;
- teks papan yang berubah.

Semuanya tertangkap (8 galat), dan skrip keluar dengan kode 1.

**Regresi:** `check-npc.js`, `check-reading.js`, `check-bram.js`, dan `test-traffic.js` semuanya lolos. `check-npc.js` sekarang juga membaca file NPC kampus.

## Per gedung

Kolom **Masuk** berarti masuk dengan E. Kolom **Label** menghitung benda yang labelnya muncul. Kolom **Papan kata** menghitung baris kata. Kolom **Keluar** berarti keluar dengan E dan muncul di depan pintu.

| Gedung | Masuk | Label | Papan kata | Penghormatan (luar / dalam) | Keluar | Kata yang dibaca |
|---|---|---|---|---|---|---|
| Komunikasi (faculty_communication) | ✓ | 10/10 | 50 | ✓ / ✓ | ✓ | camera · kamera · "The camera is recording the lecture." |
| Psikologi (faculty_psychology) | ✓ | 10/10 | 50 | ✓ / ✓ | ✓ | plant pot · pot tanaman · "The plant pot makes the room feel calm." |
| Antropologi (faculty_anthropology) | ✓ | 10/10 | 50 | ✓ / ✓ | ✓ | handicraft · kerajinan tangan · "This handicraft takes weeks to finish." |
| Ekonomi (faculty_economics) | ✓ | 10/10 | 50 | ✓ / ✓ | ✓ | economics textbook · buku teks ekonomi · "The economics textbook has over four hundred pages." |
| Ilmu Budaya (faculty_cultural_studies) | ✓ | 10/10 | 50 | ✓ / ✓ | ✓ | script pages · halaman naskah · "The script pages are full of notes." |
| Filsafat (faculty_philosophy) | ✓ | 10/10 | 50 | ✓ / ✓ | ✓ | philosophy notebook · buku catatan filsafat · "Write your questions in the philosophy notebook." |
| Rektorat (rectorate) | ✓ | 10/10 | 50 | ✓ / ✓ | ✓ | water dispenser · dispenser air · "There is a water dispenser beside the door." |

**Label yang muncul:**
- **Komunikasi:** notice board, whiteboard, script folder, editing desk, bookshelf, headphones, podium, projector, microphone, camera.
- **Psikologi:** observation window, notebook, questionnaire, desk lamp, consultation couch, reading chair, timer, clipboard, tissue box, plant pot.
- **Antropologi:** map wall, traditional mask, field notebook, artifact case, display stand, woven basket, lecture bench, globe, field camera, handicraft.
- **Ekonomi:** stock board, price chart, graph whiteboard, calculator, ledger, supply bin, auction hammer, coin stack, receipt roll, economics textbook.
- **Ilmu Budaya:** literature shelf, film reel, typewriter, stage, drum, guitar, theatre mask, paint brush, poetry book, script pages.
- **Filsafat:** bust statue, scroll, lectern, chessboard, leather book, thinking chair, hourglass, candle, lantern, philosophy notebook.
- **Rektorat:** rector desk, official seal, leather chair, national flag (Ruang Rektor), certificate frame (Ruang Rektor), document tray (Ruang Wakil Rektor), meeting table, guest sofa, university banner, water dispenser (Ruang Rapat).

**Anchor yang sama dengan tempat lama tetap benar:**
- Di Language Academy: `whiteboard_01` → school_001, `bookshelf_01` → school_006, `certificate_frame_01` → school_010.
- Di Skyline Tower: `water_dispenser_01` → office_007.
- Di kampus, anchor yang sama memakai kata kampus: fkom_001, fkom_008, rekt_007, dan rekt_009.

Semua benda berlabel di game, lama maupun baru, menemukan katanya: 0 tidak terbaca.

**Peta dan minimap:**
- Tujuh nama gedung tampil di peta penuh dan minimap: Rektorat, Komunikasi, Psikologi, Antropologi, Ekonomi, Ilmu Budaya, Filsafat.
- Di dalam gedung, minimap menulis "Di dalam: Gedung Komunikasi" (dan seterusnya), dan panah pemain ada di pintu gedung.
- Dicek dengan tangkapan layar.

## Per NPC

Relasi dicatat sebagai sebelum → sesudah. Aturan relasi:
- best di 2 giliran atau lebih: relasi +1;
- rude di 2 giliran atau lebih: relasi −1;
- ok: relasi tetap.

| NPC | Gedung | best (3 giliran) | ok (3 giliran) | rude (3 giliran) | E lagi sesudah intro (sapaan) |
|---|---|---|---|---|---|
| Prof. Hendrik Santoso (rektor_hendrik) | Rektorat, Ruang Rektor | 0 → 1 | 1 → 1 | 1 → 0 | "Good morning. Please, have a seat." |
| Dr. Ayu Lestari (wakil_rektor_ayu) | Rektorat, Ruang Wakil Rektor | 0 → 1 | 1 → 1 | 1 → 0 | "Do you have your papers ready?" |
| Dr. Reza Pradipta (dosen_komunikasi_reza) | Gedung Komunikasi | 0 → 1 | 1 → 1 | 1 → 0 | "Ready for a quick lesson?" |
| Dr. Nadia Firdaus (dosen_psikologi_nadia) | Gedung Psikologi | 0 → 1 | 1 → 1 | 1 → 0 | "Hello, welcome to the psychology building." |
| Dr. Teguh Wicaksono (dosen_antropologi_teguh) | Gedung Antropologi | 0 → 1 | 1 → 1 | 1 → 0 | "Welcome to the anthropology building." |
| Dr. Yuliana Hartono (dosen_ekonomi_yuliana) | Gedung Ekonomi | 0 → 1 | 1 → 1 | 1 → 0 | "Hello, I'm Dr. Hartono." |
| Dr. Sekar Wulandari (dosen_budaya_sekar) | Gedung Ilmu Budaya | 0 → 1 | 1 → 1 | 1 → 0 | "Do you like poems or films?" |
| Dr. Arman Halim (dosen_filsafat_arman) | Gedung Filsafat | 0 → 1 | 1 → 1 | 1 → 0 | "Hello. What is your question?" |

**Umpan balik:**
- Setiap pilihan menampilkan label penilaian lalu `feedback_id`: "✓ Natural", "~ Dipahami, ada catatan", atau "✗ Kurang sopan".
- Contoh untuk Prof. Hendrik Santoso:
  - best: "✓ Natural · Sopan dan jelas, langsung menyebut keperluan."
  - ok: "~ Dipahami, ada catatan · Sopan, tapi bisa lebih hangat."
  - rude: "✗ Kurang sopan · Penutup yang terburu-buru dan k…"
- NPC membalas di giliran berikutnya dengan node n2, lalu n3.

**Sapaan per tingkat relasi:** `pilotGreetLine` memilih baris dari `relasi_sapaan` yang benar untuk relasi 0, 2, dan 3.

| NPC | 0 (rendah_0_1) | 2 (sedang_2) | 3 (akrab_3_plus) |
|---|---|---|---|
| Prof. Hendrik Santoso | How may I help you? | I have a few minutes. Go ahead. | Let's talk briefly before the meeting. |
| Dr. Ayu Lestari | Do you have your papers ready? | Good to see you. What do you need today? | You're always so prepared! Come in. |
| Dr. Reza Pradipta | Hello! I'm Dr. Pradipta. | Let's talk about your last presentation. | You're my best speaker! Let's rehearse. |
| Dr. Nadia Firdaus | Hello, welcome to the psychology building. | Did you try the breathing exercise? | I'm glad you came back. Sit, please. |
| Dr. Teguh Wicaksono | Welcome to the anthropology building. | Let me tell you about my village trip. | Let's talk about your next fieldwork. |
| Dr. Yuliana Hartono | Hello, I'm Dr. Hartono. | You're back! Did you finish the reading? | Let's look at the market together. |
| Dr. Sekar Wulandari | Do you like poems or films? | Your story had a strong character, I remember. | My favorite storyteller is here! |
| Dr. Arman Halim | Hello. What is your question? | Let's test your argument today. | You always ask the best questions. Sit down. |

## Konsol

Selama dua putaran uji penuh:
- tidak ada `error`, `unhandledrejection`, atau `console.error`;
- tidak ada peringatan "Anchor tidak ada", "new_words tidak ada", "dilewati", atau "bertabrakan".

Pesan saat dunia disusun:

```
[Lingo District] Kampus: 7 gedung bisa dimasuki (ruang di x 1400–1760)
[Lingo District] Kawasan kampus: 6 gedung jurusan + Rektorat, gerbang di x -109.2 z 22.7
```

## Batas uji

- Uji tidak berjalan kaki dari gerbang ke tiap pintu. Pemain dipindahkan ke depan pintu atau benda, lalu tabrakan dihitung dari posisi itu.
  - Jalur di dalam kawasan sudah diuji di Tahap 1.
  - Posisi berdiri di depan tiap benda diuji tidak menembus tabrakan.
- Suara (speechSynthesis) dipanggil, tetapi bunyinya tidak didengar di browser uji.
