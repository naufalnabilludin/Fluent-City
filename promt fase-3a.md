# Prompt Fase 3a: Perpustakaan, Kantor, dan Audio

Pakai model: Fable. Sesi baru. Jalankan dari folder proyek yang berisi index.html, PLAN.md, CATATAN.md, vocab.json, dan dialog_seed.json.

---

Kamu melanjutkan proyek game "Lingo District" (Fluent City), file tunggal index.html dengan Three.js.

SEBELUM MULAI, baca: PLAN.md, CATATAN.md, vocab.json, dialog_seed.json. Pelajari sistem interior dan papan kata yang sudah dipakai di Kafe (Fase 3c) dan tempat lain (Fase 3d). Pakai sistem yang sama, jangan membuat sistem kedua.

JANGAN MENGUBAH: gerakan, kamera, mobil, taksi, sistem misi, fast travel, dan progres yang sudah berfungsi di fase sebelumnya.

NAMA DAN DATA
- Gunakan nama NPC dari PLAN.md: Jordan (pustakawan) di Perpustakaan, dan Mr. Whitfield (manajer) di Kantor. Jangan memakai nama lain.
- Semua kata di game berasal dari vocab.json. Jangan menambah kata baru ke daftar kosakata.

FASE 3a: PERPUSTAKAAN DAN KANTOR, SERTA AUDIO

1. PERPUSTAKAAN (distrik pusat, level B2)
a. Interior dan masuk/keluar dengan E, memakai sistem 3c.
b. Objek berlabel (10 objek, object_anchor dari vocab.json): bookshelf_02, library_card_machine_01, reading_table_01, return_slot_01, catalog_computer_01, magazine_rack_01, dictionary_stand_01, quiet_sign_01, study_lamp_01, bookmark_display_01.
c. Papan kata: menampilkan seluruh 50 kata place = "library" dari vocab.json, bisa digulir, dibuka dengan E.
d. Percakapan: tulis 5 percakapan dengan Jordan di content/dialog.json, mengikuti format dialog_seed.json (node, choices, rating best/ok/rude, feedback, new_words). Topik: meminjam buku, menanyakan tanggal kembali, meminta rekomendasi cerita, mengembalikan buku, dan bertanya soal denda keterlambatan. Kalimat sesuai B1 sampai B2. Setiap kata di new_words harus ada di vocab.json untuk tempat library.
e. Cerita pendek: tulis 5 cerita di content/reading.json dengan tingkat kesulitan berbeda (dari B1 awal sampai B2 akhir). Setiap cerita:
   - Hanya boleh berisi kata yang ada di vocab.json untuk library, kecuali kata fungsi dasar (the, a, is, and, dan sejenisnya).
   - Kata dari vocab.json yang muncul di cerita dibuat bisa diklik: tampilkan arti Indonesia dan contoh kalimat, lalu catat kata itu di buku catatan dengan status "dikenal".
   - Ditutup dengan tiga pertanyaan pemahaman (pilihan ganda, 1 jawaban benar), dengan feedback untuk jawaban salah.
   - Cerita ditulis baru atau dari domain publik. Jangan memakai teks yang masih berhak cipta, dan jangan menyalin dari sumber manapun.
   - Jika suatu cerita tidak bisa memakai kata dari daftar library tanpa terasa dipaksakan, pilih topik lain yang masih sesuai, lalu laporkan.

2. KANTOR SKYLINE TOWER (distrik pusat, level C1)
a. Kantor terbuka sesuai level buka di PLAN.md (C1), mengikuti sistem level yang sudah ada.
b. Interior dan masuk/keluar dengan E, memakai sistem 3c.
c. Objek berlabel (10 objek): reception_desk_02, meeting_room_door_01, business_card_tray_01, visitor_badge_01, elevator_panel_01, waiting_sofa_01, water_dispenser_01, notice_board_02, clock_04, presentation_screen_01.
d. Papan kata: menampilkan seluruh 50 kata place = "office" dari vocab.json.
e. Simulasi wawancara kerja dengan Mr. Whitfield: lima giliran, dengan tiga pilihan jawaban per giliran (best, ok, rude) dan feedback di setiap giliran. Ikuti struktur office_dialog_01 di dialog_seed.json. Kata baru di setiap giliran dicatat di buku catatan. Tulis di content/dialog.json, bukan file baru.

3. AUDIO
a. Semua NPC memakai speechSynthesis dengan suara sesuai jenis kelamin yang tersedia di perangkat. Sediakan pilihan aksen Amerika atau Inggris di pengaturan, dan kecepatan bicara.
b. Efek suara dengan Web Audio (tanpa file audio eksternal): langkah kaki dengan bunyi berbeda di aspal dan ubin, pintu, bel kafe, nada benar, dan nada salah yang lembut.
c. Ambience kota: suara lalu lintas dan burung. Musik latar opsional dan bisa dimatikan.
d. Jika speechSynthesis atau Web Audio tidak tersedia, game tetap berjalan dan menampilkan teks saja.
e. Semua suara bisa dimatikan dan dinyalakan dari pengaturan.

TES (laporkan satu per satu)
- Perpustakaan dan Kantor bisa dicapai. Interior bisa dimasuki dan keluar dengan E.
- Semua objek berlabel muncul di kedua tempat, dan papan kata menampilkan 50 kata di masing-masing tempat.
- Lima percakapan Jordan dan simulasi wawancara Mr. Whitfield selesai dari awal sampai akhir.
- Lima cerita bisa dibaca, kata yang diklik menampilkan arti, dan kata tercatat di buku catatan.
- Semua suara bisa dimatikan dan dinyalakan dari pengaturan.
- Progres dari fase sebelumnya tetap utuh, dan tidak ada error di konsol.

SETELAH SELESAI
- Perbarui CATATAN.md: tempat baru, daftar percakapan dan cerita, dan hal yang belum bisa diuji di browser.
- Beri ringkasan maksimal 10 baris.
