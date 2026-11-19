# Prompt Fase 2c: Taksi, Mobil Pribadi, dan Kota yang Lebih Ramai

Pakai model: Fable. Sesi baru. Jalankan dari folder proyek yang berisi index.html, PLAN.md, CATATAN.md, vocab.json, dan dialog_seed.json.

Prasyarat: Fase 3a sudah selesai. Lokasi semua 10 tempat sudah final, jadi rute tidak akan berubah lagi.

---

Kamu melanjutkan proyek game "Lingo District" (Fluent City), file tunggal index.html dengan Three.js.

SEBELUM MULAI, baca: PLAN.md, CATATAN.md, vocab.json, dialog_seed.json. Pelajari sistem gerakan, kamera, dan dialog yang sudah ada. Pakai sistem tersebut, jangan membuat sistem kedua.

JANGAN MENGUBAH: lokasi dan interior tempat yang sudah ada, papan kata, sistem misi, fast travel, sistem kata dan save yang berfungsi, serta progres pemain.

NAMA DAN DATA
- Tempat dan NPC mengikuti PLAN.md. Sopir taksi bernama Pak Hadi (ditambahkan di PLAN.md untuk fase ini).
- Semua kata di game berasal dari vocab.json. Jangan menambah kata baru ke daftar kosakata.

FASE 2c: TAKSI, MOBIL PRIBADI, DAN LALU LINTAS

1. TAKSI
a. Pasang halte taksi di depan Stasiun Fluent Central, Terminal Bus, dan Kantor Skyline Tower. Penanda sederhana sudah cukup.
b. Saat pemain berdiri di halte dan menekan E, taksi datang dalam beberapa detik. Pemain masuk ke kursi penumpang, lalu memilih tujuan dari tiga tempat lain (bukan tempat asal).
c. Taksi berjalan otomatis di jalan menuju tujuan dengan kecepatan yang sama seperti kendaraan lain. Layar tetap menampilkan kota dari dalam taksi. Pemain bisa menekan E untuk turun sebelum sampai.
d. Setelah sampai, pemain turun di depan tempat tujuan. Ongkos taksi dihitung sederhana (misalnya per jarak) dan dikurangi dari saldo, atau ditampilkan saja jika sistem saldo belum ada. Pilih satu cara dan laporkan.
e. Dialog dengan Pak Hadi: tulis satu percakapan di content/dialog.json dengan format dialog_seed.json (node, choices, rating best/ok/rude, feedback, new_words).
   - Percakapan terjadi saat naik taksi: menyebut tujuan, meminta belok, menanyakan jarak dan lama perjalanan, serta membayar ongkos.
   - Kalimat sesuai A2 sampai B1.
   - Kata di new_words hanya boleh berasal dari vocab.json, dari tempat yang sudah ada: misalnya "turn left", "turn right", "straight ahead", "how far", "how long", "fare", "destination", "next stop", "get off".
   - Jika kata yang dibutuhkan tidak ada di daftar itu, ganti kalimatnya. Jangan membuat kata baru.

2. MOBIL PRIBADI
a. Pemain bisa menaiki mobil yang diparkir di dekat pintu kota atau di tepi jalan. Tekan E untuk masuk, E lagi untuk keluar.
b. Kontrol mengemudi: W dan S untuk maju dan mundur, A dan D untuk berbelok, Spasi untuk rem. Kamera mengikuti mobil dari belakang.
c. Mobil bertabrakan dengan bangunan dan pohon, tidak bisa menembus objek. Mobil tidak bisa masuk ke interior tempat. Pemain harus turun, lalu masuk dengan berjalan kaki.
d. Mobil tetap berjalan di jalur jalan, bukan di trotoar.

3. KOTA LEBIH RAMAI
a. Tambahkan lalu lintas sederhana: beberapa mobil NPC berjalan di jalan dengan jalur tetap, berhenti di lampu merah, dan tidak menabrak pemain atau satu sama lain.
b. Tambahkan lampu lalu lintas di persimpangan utama.
c. Tambahkan pejalan kaki sederhana di trotoar. Mereka tidak bisa diajak bicara, kecuali NPC yang sudah ada di PLAN.md.
d. Jumlah mobil dan pejalan kaki harus tetap ringan untuk laptop. Batasi jumlahnya dan laporkan angka yang dipakai.

4. SAVE DATA
- Jika menambah data save (misalnya riwayat naik taksi atau saldo), naikkan versi save sesuai yang berlaku sekarang (lihat CATATAN.md), dan tulis migrasi dari versi lama. Save lama tidak boleh rusak.

TES (laporkan satu per satu)
- Pemain bisa memanggil taksi dari ketiga halte, memilih tujuan, dan turun di tujuan.
- Dialog Pak Hadi selesai dari awal sampai akhir, dan semua new_words ada di vocab.json.
- Mobil bisa dinaiki, dikendarai, dan dikeluarkan. Mobil berhenti saat menabrak bangunan.
- Lampu merah berfungsi, dan mobil NPC tidak menabrak.
- Jumlah objek bergerak tidak membuat browser melambat secara nyata.
- Tempat, interior, papan kata, misi, dan fast travel yang sudah ada tetap berfungsi.
- Tidak ada error di konsol.

SETELAH SELESAI
- Perbarui CATATAN.md: fitur taksi dan mobil, dialog baru, versi save, jumlah lalu lintas yang dipakai, dan hal yang belum bisa diuji di browser.
- Beri ringkasan maksimal 10 baris.
