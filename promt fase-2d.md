# Prompt Fase 2d: Perluasan Peta Kota

Pakai model: Fable. Sesi baru. Jalankan dari folder proyek yang berisi index.html, PLAN.md, CATATAN.md, vocab.json, dan dialog_seed.json.

Prasyarat: Fase 3a dan 2c sudah selesai. Sebelum mulai, pastikan PLAN.md sudah menyebut Bank sebagai tempat ke-11, dan vocab.json berisi 550 kata (50 di antaranya place = "bank").

---

Kamu melanjutkan proyek game "Lingo District" (Fluent City), file tunggal index.html dengan Three.js.

SEBELUM MULAI, baca: PLAN.md, CATATAN.md. Pelajari tata letak kota yang sekarang: ukuran peta, jaringan jalan, letak 10 tempat, dan halte taksi.

TUJUAN
Membuat kota terasa lebih luas dan lebih hidup, lalu menambah Bank sebagai tempat ke-11 dengan interior, objek, dan 50 kata.

JANGAN MENGUBAH
- Koordinat, bentuk, dan interior dari 10 tempat yang sudah ada.
- Papan kata, objek berlabel, dan semua isi vocab.json, dialog_seed.json, dan content/.
- Gerakan, kamera, mobil, taksi, sistem misi, fast travel, dan progres pemain.
- Halte taksi yang sudah ada.

YANG HARUS DIKERJAKAN

1. PERLUAS PETA
a. Perbesar area kota menjadi sekitar 2 sampai 3 kali ukuran sekarang. Laporkan ukuran lama dan ukuran baru.
b. Tambahkan jalan baru di sekitar dan di antara tempat yang sudah ada, termasuk cabang dan persimpangan. Setiap tempat tetap bisa dicapai dari beberapa jalan, bukan hanya satu jalur.
c. Hubungkan jalan baru ke jalan yang sudah ada, supaya mobil tidak terjebak di satu loop.
d. Pastikan mobil dan taksi bisa mencapai semua tempat dan semua halte.

2. DISTRIK PENGISI (tanpa interaksi)
a. Isi area baru dengan bangunan, pohon, taman kecil, dan area terbuka sebagai pemandangan.
b. Bangunan pengisi tidak bisa dimasuki dan tidak punya label kata. Tampilannya boleh dibuat sedikit berbeda agar kota tidak terlihat seragam.
c. Jangan memberi nama atau NPC kepada bangunan pengisi.
d. Pejalan kaki dan mobil NPC dari fase 2c boleh ditambah di area baru, dengan jumlah yang tetap ringan.

3. HALTE DAN NAVIGASI
a. Tambahkan penanda arah sederhana di persimpangan utama (misalnya panah atau nama distrik), tanpa kata baru. Jika perlu tulisan, pakai angka atau simbol.
b. Peta kecil (minimap) dibuat sesuai ukuran kota yang baru, bila sudah ada di game.

4. PERFORMA
- Gunakan instancing atau pengulangan geometri untuk pohon, bangunan pengisi, dan lampu jalan.
- Jumlah objek di layar harus tetap ringan untuk laptop. Laporkan jumlah draw call atau objek utama yang dipakai, bila memungkinkan.

5. BANK (tempat ke-11, distrik pusat, level B1)
a. Bangun bangunan Bank di distrik pusat, di tepi jalan utama, dengan pintu yang bisa dimasuki. Halte taksi dipasang di depan Bank.
b. Interior dan masuk/keluar dengan E, memakai sistem 3c. Lobi dengan loket teller di depan, mesin ATM di dinding samping, dan area tunggu.
c. Objek berlabel (10 objek, object_anchor dari vocab.json): teller_counter_01, atm_machine_01, deposit_slip_01, queue_ticket_machine_01, armchair_01, safe_01, security_gate_01, brochure_rack_01, exchange_board_01, passbook_printer_01.
d. Papan kata: menampilkan seluruh 50 kata place = "bank" dari vocab.json.
e. Dialog Ms. Dina (teller): gunakan bank_dialog_01 dari dialog_seed.json. Jangan menulis dialog baru di fase ini.
f. Ms. Dina dipasang di loket teller dan bisa diajak bicara dengan E. Nama ini sementara dan bisa diganti lewat PLAN.md.
g. Bank dan tempat lain tetap berfungsi: tambah Bank ke daftar tujuan taksi dan fast travel, sesuai sistem yang sudah ada.

ATURAN
- Jika ada bagian dari peta yang akan mengubah posisi tempat yang sudah ada, berhenti dan laporkan dulu, jangan dipindahkan sendiri.
- Kata di bank hanya boleh berasal dari vocab.json. Jangan menambah kata baru.
- Tidak ada NPC baru selain Ms. Dina, dan tidak ada tempat baru selain Bank di fase ini.

TES (laporkan satu per satu)
- Mobil bisa mencapai semua 11 tempat (termasuk Bank) dan semua halte lewat lebih dari satu rute.
- Bank bisa dimasuki dan keluar dengan E. Ketiga mesin label muncul sesuai 10 objek, dan papan kata menampilkan 50 kata.
- Dialog Ms. Dina selesai dari awal sampai akhir, dan semua new_words ada di vocab.json.
- Mobil tidak lagi hanya berputar di satu loop.
- Taksi bisa ke semua tempat tujuan dari semua halte.
- Kamera tidak menembus bangunan di area baru.
- Performa tetap nyaman di laptop (sebutkan angka FPS yang kamu ukur atau perkiraan kasarnya).
- Tempat, papan kata, misi, dan fast travel yang sudah ada tetap berfungsi.
- Tidak ada error di konsol.

SETELAH SELESAI
- Perbarui CATATAN.md: ukuran peta lama dan baru, jumlah jalan dan distrik pengisi, dan hal yang belum bisa diuji di browser.
- Beri ringkasan maksimal 10 baris.
