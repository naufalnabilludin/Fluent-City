# CATATAN — Lingo District (Fluent City)

Diperbarui: 13 November 2026 · Status: **Fase 2c selesai dibangun** (taksi, mobil pribadi, lalu lintas, lampu merah, pejalan kaki) di atas Fase 1–3a. Kesepuluh tempat di PLAN.md ada. Save tetap **v3**. Parameter gerak dan kamera pemain tidak diubah.

## Berkas

| Berkas | Isi |
|---|---|
| `index.html` | Mesin game (Three.js r160 dari CDN jsDelivr) + salinan tertanam konten dialog |
| `content/dialog.json` | **Sumber konten**: 30 percakapan + 3 pengumuman stasiun + kamus 115 kata |
| `vocab.json` | 500 kosakata (50 per tempat). Dibaca game untuk label benda dan papan menu. **Salinan** dari `vocab_1.json` |
| `dialog_seed.json` | 10 contoh percakapan. Game memakai `cafe_dialog_01` lewat adapter. **Salinan** dari `dialog_seed_1.json` |
| `PLAN.md` | Dokumen acuan tunggal (tidak diubah oleh build) |
| `tools/sync-dialog.js` | Menyalin `dialog.json`, `vocab.json`, dan `dialog_seed.json` ke dalam `index.html` |
| `content/reading.json` | 5 cerita pendek perpustakaan + 3 soal pemahaman per cerita |
| `tools/check-reading.js` | Memeriksa cerita dan `new_words` dialog terhadap `vocab.json` |
| `tools/serve.js` | Server lokal kecil (opsional) |

## Cara menjalankan

- **Paling mudah:** klik dua kali `index.html` (perlu internet untuk Three.js). Dialog dibaca dari salinan tertanam.
- **Lewat server lokal:** `node tools/serve.js`, lalu buka `http://localhost:5173`. Dialog dibaca langsung dari `content/dialog.json`.

**Penting saat mengubah dialog:** browser memblokir `fetch` file lokal pada `file://`, jadi `index.html` membawa salinan `dialog.json`. Setelah mengedit `content/dialog.json`, jalankan `node tools/sync-dialog.js` supaya salinannya ikut berubah. Sumber yang sedang dipakai bisa dicek di konsol: `LINGO.DLG.source`.

## Status pengujian — baca ini dulu

Saya menguji di panel browser bawaan aplikasi Claude lewat `http://localhost:5173`. Sebagian besar uji dilakukan dengan skrip yang mengirim event keyboard/klik ke halaman dan membaca hasilnya, bukan dengan tangan.

**Belum bisa diuji di sisi browser:**

- **Pointer lock.** Panel bawaan tetap menolaknya. Mode tahan klik kiri dipertahankan dan itulah yang terbukti jalan. Kode pointer lock masih ada, belum pernah terkunci di depan saya.
- **Suara yang benar-benar terdengar.** `speechSynthesis` melapor "sedang berbicara" dan ada 3 suara terpasang, tetapi saya tidak bisa mendengar. Kualitas suara, aksen, dan apakah 0,7× terasa pas belum dinilai.
- **`file://` asli di Chrome/Edge.** Panel bawaan membuka file lokal sebagai salinan statis (`data:`), bukan `file://` sungguhan. Di sana salinan tertanam terpakai dengan benar, tetapi localStorage tidak ada. Perilaku localStorage pada `file://` asli belum saya lihat sendiri.
- **Unduhan file ekspor dan pemilih file impor.** Tombol Ekspor melapor "file diunduh", tetapi saya tidak bisa memeriksa file di folder Unduhan atau membuka dialog pilih file. Jalur kotak teks (salin-tempel JSON) teruji penuh.
- **Ulangan pada hari kalender berikutnya.** Diuji dengan memajukan tanggal buatan (`?maju=N`), bukan dengan menunggu sehari.
- **Rasa dan kenyamanan:** apakah transisi kamera 0,6 dtk enak, apakah teks terbaca nyaman, apakah 20 menit bermain terasa seperti belajar. Juga FPS, layar penuh, Firefox, Safari.
- **Jendela pendek.** Panel uji hanya ± 486 px tingginya; di sana panel dialog menutupi lebih dari separuh layar dan pemain di latar depan menutupi sebagian Maya. Di jendela laptop normal seharusnya lebih lega, tetapi belum saya lihat.

Catatan: saat menguji, tombol Ekspor saya tekan sekali, jadi mungkin ada file `lingo-district-progres-2026-11-13.json` di folder Unduhan Anda. Data simpan uji di `localhost:5173` sudah saya hapus.

## Fase 2c: taksi, mobil pribadi, dan kota yang lebih ramai (putaran terbaru)

Berkas prompt ada di folder proyek dengan nama `promt fase-2c.md` (bukan `prompts/fase-2c.md`). Dikerjakan setelah Fase 3a, sesuai prasyaratnya.

### Jalan

Sebelum fase ini hanya ada satu jalan (jalan raya distrik selatan), sedangkan Skyline Tower menghadap lapangan. Supaya taksi bisa sampai "di depan" kantor lewat jalan, ditambahkan:
- **Jalan Stasiun** (lorong yang sudah ada) sekarang beraspal dan berlajur dua.
- **Jalur lapangan**: satu lajur dari mulut Jalan Stasiun, menyusuri tepi selatan lapangan, lalu ke utara di sisi barat pasar sampai depan Skyline Tower. Hanya taksi dan mobil pemain yang lewat di sini; mobil NPC tidak.
- Lokasi dan interior tempat tidak diubah. Tidak ada penduduk, kios, atau pohon yang dipindah.

Lalu lintas berjalan di **kanan**.

### Taksi

- **Halte** (tiang kuning berikon mobil) di depan Stasiun Fluent Central, Terminal Bus, dan Skyline Tower. Dekat halte: "Tekan E untuk memanggil taksi".
- Taksi kuning muncul ± 20–26 m dari halte dan tiba dalam **3–4,5 detik** (terukur). Begitu taksi berhenti dan pemain berada dalam 4 m, pemain otomatis duduk di kursi penumpang.
- **Tujuan:** tiga tempat lain selain tempat asal, dari empat titik: Stasiun, Terminal, Skyline Tower, dan **Taman Riverside** (titik turun saja, tanpa halte, supaya dari setiap halte selalu ada tiga pilihan).
- Taksi berjalan sendiri di lajur jalan dengan **7 m/s**, sama dengan mobil NPC, mematuhi lampu merah dan menjaga jarak. Layar menampilkan kota dari dalam taksi (kursi penumpang kanan; Pak Hadi terlihat di kiri).
- **E saat berjalan** = turun sebelum sampai (pemain diturunkan di sisi kanan taksi). Sampai tujuan = pemain turun di depan tempat itu.
- **Ongkos: ditampilkan saja** ($1 per 12 m, minimum $2), karena game belum punya sistem saldo. Tidak ada yang dikurangi dan tidak ada data baru di save.

### Dialog Pak Hadi

`taxi_hadi_01` di `content/dialog.json` (bagian `seed_dialogs`, format `dialog_seed.json`), 4 giliran, A2–B1: menyebut tujuan → meminta arah belok → menanyakan jarak dan lama → membayar ongkos.
- Terjadi saat naik taksi, setelah tujuan dipilih. Otomatis sampai pernah diselesaikan sekali; sesudah itu taksi langsung berangkat.
- Nama tujuan dan ongkos di dalam kalimat diisi game (`{dest}`, `{dest_id}`, `{fare}`), jadi cocok dengan perjalanan yang sedang berlangsung.
- `new_words` (13 kata, semuanya ada di `vocab.json`): destination, seat belt, straight ahead, turn left, turn right, driver, how far, how long, fare, keep the change, get off here, thank you driver, get off. Kata-kata ini berasal dari tiga tempat (station, terminal, cafe), jadi dialognya bertanda `"words_from": "any"`.

### Mobil pribadi

- Dua mobil diparkir di lajur parkir tepi utara jalan raya. Dekat mobil: "Tekan E untuk naik mobil"; **E lagi untuk keluar** (pemain diturunkan di sisi trotoar).
- **W/S** maju dan mundur (maks 8 m/s maju, 3 m/s mundur), **A/D** belok, **Spasi** rem. Kamera orang ketiga yang sama mengikuti dari belakang.
- **Tidak bisa menembus:** bangunan, pohon, tiang, mobil lain, dan penduduk menghentikan mobil. Mobil juga **tidak bisa naik ke trotoar atau lapangan**: begitu salah satu ujungnya keluar dari badan jalan, mobil berhenti.
- **Tidak bisa masuk interior:** saat mengemudi tidak ada prompt pintu sama sekali; pemain harus turun dulu.

### Kota lebih ramai: angka yang dipakai

| Objek bergerak | Jumlah |
|---|---|
| Mobil NPC (berputar di jalan raya) | **4** |
| Taksi | 1 (hanya ada saat dipanggil) |
| Mobil parkir yang bisa dikemudikan | 2 |
| Pejalan kaki | **6** |
| Lampu lalu lintas | 3 tiang di persimpangan Jalan Stasiun × jalan raya |

- Mobil NPC mengikuti jalur tetap, berhenti di garis henti saat merah (dan saat kuning jika masih jauh), menjaga jarak dari kendaraan di depan, dan berhenti jika pemain berdiri di lajurnya. Siklus lampu 22 detik.
- Pejalan kaki bolak-balik di trotoar jalan raya dan di tepi lapangan. Tidak punya nama, prompt, atau dialog; berhenti jika pemain menghalangi.
- Batasnya ada di satu baris (`VEH`) dan mudah diubah.

### Versi save

**Tetap v3.** Fase ini tidak menambah data save (ongkos hanya ditampilkan, riwayat taksi tidak dicatat), jadi tidak ada migrasi baru. Penyelesaian dialog Pak Hadi dan kata-katanya masuk ke kolom yang sudah ada (`missions`, `vocab`).

### Hasil tes (panel browser bawaan, port uji terpisah 5174)

| Tes | Hasil |
|---|---|
| Memanggil taksi dari ketiga halte, memilih tujuan, turun di tujuan | **Lolos.** Stasiun → Skyline Tower (79 m, 12,3 dtk, $7), Skyline Tower → Terminal (86 m, 12,6 dtk, $7), Terminal → Taman dengan **turun di tengah jalan lewat E** (19 m, $2). Di tiap halte daftar berisi tiga tujuan tanpa tempat asal. Taksi tidak pernah keluar dari badan jalan |
| Dialog Pak Hadi selesai, semua new_words ada di vocab.json | **Lolos.** Empat giliran dengan umpan balik, tidak ada `{…}` yang tertinggal ("My destination is Skyline Tower", "The fare is 7 dollars"), 11 kata dari jawaban terbaik tercatat "dikenal". `node tools/check-reading.js` memastikan ke-13 id ada di `vocab.json` |
| Mobil dinaiki, dikendarai, dikeluarkan; berhenti saat menabrak | **Lolos.** Maju sampai 8 m/s, rem berhenti dalam 35 frame, belok kiri/kanan mengubah arah, mundur 3 m/s. Di ujung jalan berhenti dengan bumper 0,18 m dari gedung sekolah; menabrak mobil parkir lain dan trotoar juga berhenti. Keluar menurunkan pemain di trotoar |
| Lampu merah berfungsi, mobil NPC tidak menabrak | **Lolos.** 90 detik simulasi: **0** mobil melewati garis henti saat merah, 16 kali berhenti, tiap mobil menyelesaikan ± 3,8 putaran. Jarak terdekat dua mobil di lajur yang sama 5,2 m (panjang mobil 4,2 m). Pemain berdiri di lajur: mobil berhenti 0,55 m di depannya, pemain tidak terdorong; setelah pemain pergi lalu lintas jalan lagi |
| Objek bergerak tidak melambatkan browser | **Lolos menurut ukuran di panel uji.** Logika semua kendaraan dan pejalan kaki 0,011 ms per frame; satu frame penuh di jalan raya 18,7 ms. Ini angka panel uji, bukan laptop Anda |
| Tempat, interior, papan kata, misi, fast travel tetap berfungsi | **Lolos.** Pintu sekolah masuk-keluar, papan menu kafe 50 kata, label "mug", panel misi, fast travel ke taman, pengumuman stasiun, buku catatan, pengaturan; jalan 2,2 m/s, lari 4,5 m/s, luncuran 0,53 m. Save uji (v3, level C1) dimuat utuh |
| Tidak ada error di konsol | **Lolos** pada muatan bersih terakhir |

### Masalah yang ditemukan dan diperbaiki saat tes

1. Taksi berhenti 0,4 m sebelum halte dan tidak pernah "tiba". Diperbaiki pada perhitungan jarak henti.
2. Halte stasiun awalnya tepat di depan garis lampu merah, sehingga taksi menunggu hijau dulu sebelum merapat. Halte digeser 2,5 m ke barat.
3. Pemain yang menunggu di tepi jalan dianggap "di dalam lajur" sehingga semua mobil, termasuk taksinya, berhenti menunggu dia. Batasnya dipersempit.
4. Mobil parkir kedua tidak punya penghalang sampai pernah dikemudikan, jadi bisa ditembus. Diperbaiki.
5. Satu kesalahan ketik saya sempat membuat halaman tidak termuat; tertangkap oleh pemeriksaan sintaks berikutnya.

### Ketidakcocokan yang ditemukan

- **Pak Hadi belum ada di `PLAN.md`.** Prompt menyebut ia "ditambahkan di PLAN.md untuk fase ini", tetapi berkasnya tidak memuat nama itu. Saya memakai nama dari prompt dan tidak mengubah PLAN.md.
- **"Halte di depan Kantor" membutuhkan jalan baru** (lihat bagian Jalan), karena kantor tidak berada di tepi jalan mana pun.
- **"Tiga tempat lain"** tidak mungkin dari tiga halte saja; karena itu Taman Riverside ditambahkan sebagai titik turun keempat.

### Belum bisa diuji di browser / belum selesai

- **Rasa mengemudi.** Angka kecepatan dan tabrakan cocok, tetapi apakah setir terasa enak, apakah keluar dari tempat parkir mudah, dan apakah berhenti mendadak di tepi jalan terasa mengganggu hanya bisa dinilai dengan mengemudi sendiri. Dalam satu percobaan keluar parkir sambil berbelok, mobil sempat tertahan beberapa kali.
- **Pandangan dari dalam taksi** tidak saya lihat sebagai gambar; hanya dipastikan kamera berada di dalam kabin (0,41 m dari pusat taksi). Tampilan Pak Hadi di kursi dan kamera dialog di dalam taksi belum dilihat.
- **Tampilan jalan, lampu lalu lintas, dan halte** diperiksa lewat dua tangkapan layar siang hari. Malam hari belum.
- **FPS di laptop** dengan lalu lintas menyala belum diukur.
- **Mobil hanya bisa di jalan raya, Jalan Stasiun, dan jalur lapangan.** Area bus terminal dan pelataran stasiun bukan jalan.
- **Mobil NPC tidak berbelok** ke Jalan Stasiun dan tidak ada di jalur lapangan.
- **Tidak ada suara mesin atau klakson** (bunyi pintu dipakai saat naik dan turun).
- **Saldo dan riwayat perjalanan** belum ada.
- Kewajaran bahasa dialog Pak Hadi belum dibaca pemeriksa.

## Fase 3a: Perpustakaan, Kantor, dan Audio

Berkas prompt ada di folder proyek dengan nama `promt fase-3a.md` (bukan `prompts/fase-3a.md`); itu yang saya ikuti.

### Tempat baru

| Tempat | Level buka | Letak | Masuk lewat | Penduduk | Benda berlabel | Papan kata |
|---|---|---|---|---|---|---|
| Perpustakaan | **B2** | sisi utara lapangan, gedung lavender di kiri kafe | pintu baru (E) | Jordan, pustakawan | 10 | dinding barat |
| Kantor Skyline Tower | **C1** | sisi utara lapangan, gedung biru tinggi di kanan | pintu baru (E) | Mr. Whitfield, manajer | 10 | dinding selatan |

Keduanya ditambahkan sebagai dua baris baru di tabel `PLACE_DATA` dan dibangun oleh `buildPlaceFromData` yang sama dengan Fase 3d; tidak ada sistem kedua. Level baru mengikuti sistem yang ada: **B2 = 3 percakapan klinik selesai**, **C1 = 4 percakapan perpustakaan selesai**. Keduanya juga muncul di fast travel setelah terbuka.

### Percakapan yang ditambahkan (di `content/dialog.json`, bagian `seed_dialogs`, format `dialog_seed.json`)

| id | Penduduk | Topik | Giliran | Level |
|---|---|---|---|---|
| `library_borrow_01` | Jordan | Meminjam buku | 3 | B1 |
| `library_due_01` | Jordan | Menanyakan tanggal kembali | 3 | B1 |
| `library_recommend_01` | Jordan | Meminta rekomendasi cerita | 3 | B2 |
| `library_return_01` | Jordan | Mengembalikan buku | 3 | B2 |
| `library_fee_01` | Jordan | Bertanya soal denda keterlambatan | 3 | B2 |
| `office_interview_01` | Mr. Whitfield | Simulasi wawancara kerja | **5** | C1 |

Tiap giliran punya tiga pilihan (best / ok / rude) dengan umpan balik; `new_words` per pilihan berisi id `vocab.json` dari tempat yang sama (diperiksa skrip). Contoh dari `dialog_seed.json` (`library_dialog_01`, `office_dialog_01`) tetap ditawarkan lebih dulu, jadi Jordan punya 6 percakapan dan Mr. Whitfield 2. Hitungan misi menjadi **x/45**.

### Cerita pendek (di `content/reading.json`)

| id | Judul | Tingkat | Panjang |
|---|---|---|---|
| `reading_01` | A Quiet Day at the Library | B1 awal | 86 kata |
| `reading_02` | The Late Fee | B1 | 106 kata |
| `reading_03` | Fiction or Non-fiction? | B1 akhir | 117 kata |
| `reading_04` | The Bookmark in Chapter Five | B2 awal | 146 kata |
| `reading_05` | The Librarian's Opinion | B2 akhir | 162 kata |

- Kelimanya ditulis baru untuk game ini; tidak ada yang disalin dari sumber mana pun.
- Dibuka di **meja cerita** di perpustakaan ("Tekan E untuk membaca cerita"). Kata `vocab.json` tempat *library* digarisbawahi dan bisa diklik: muncul arti, contoh Inggris dan Indonesia, tombol Dengar, dan kata itu dicatat "dikenal".
- Tiap cerita ditutup tiga soal pilihan ganda (satu benar), dengan umpan balik untuk tiap jawaban.
- **Buku catatan (Tab) sekarang menampilkan kosakata `vocab.json` yang berstatus "dikenal"**, dikelompokkan per tempat (mis. "Perpustakaan · 12/50 dikenal"). Ini menutup catatan "belum tampil di buku catatan" dari Fase 3c/3d. Ulangan berjarak masih memakai kamus lama.

**Penyimpangan dari aturan kata, perlu Anda putuskan.** Aturannya: cerita hanya boleh memakai kata *library* di `vocab.json` plus kata fungsi. Itu tidak bisa dipenuhi secara harfiah: 50 kata itu hampir semuanya kata benda, dan tanpa kata kerja umum kalimatnya tidak wajar. Yang saya lakukan: kata isi diambil dari daftar *library* (23–30% teks tiap cerita, 13–25 kata berbeda per cerita), sisanya kata fungsi, ditambah **70 kata dasar** di luar daftar: ask, beautiful, best, book, came, clear, closed, come, comes, day, different, dollars, finds, finish, found, friend, give, gives, go, goes, good, home, know, little, long, looks, love, need, new, old, open, people, person, put, puts, question, quiet, read, reader, readers, reading, reads, real, sad, say, says, sea, short, show, sit, slow, sorry, starts, story, student, text, thank, think, time, town, true, turn, want, wanted, wants, week, went, word, writes, written. Nama yang dipakai hanya Maya dan Kiki. `node tools/check-reading.js` menolak kata apa pun di luar ketiga kelompok itu. Mengganti topik tidak menolong, karena batasnya ada di jenis kata, bukan di topik.

### Audio

- **Suara penduduk:** `speechSynthesis`, dengan pilihan **aksen Amerika/Inggris** dan **kecepatan bicara** di pengaturan. Suara dipilih menurut jenis kelamin jika perangkat menyediakannya. Browser tidak memberi tahu jenis kelamin suara, jadi ditebak dari nama suara (mis. Zira, David); kalau tidak ada yang cocok, tinggi nada yang membedakan.
- **Efek suara (Web Audio, tanpa file):** langkah kaki dengan tiga bunyi (aspal, ubin, rumput), pintu, bel kafe saat masuk kafe, nada benar, nada "cukup", dan nada salah yang lembut. Nada benar/salah berlaku di dialog, ulangan, pengumuman stasiun, dan soal cerita.
- **Ambience kota:** derau lalu lintas dengan mobil lewat sesekali, dan kicau burung (hanya di luar ruangan dan saat terang). Di dalam ruangan lalu lintas terdengar jauh lebih pelan.
- **Musik latar:** melodi pentatonik sederhana, **mati secara bawaan**, bisa dinyalakan.
- **Pengaturan (tombol P atau tombol "Pengaturan" di kiri atas):** sakelar utama "Semua suara", lalu suara penduduk, efek suara, ambience, musik, volume, aksen, kecepatan, dan tombol "Coba suara". Pilihan tersimpan di `settings` pada save (kolom opsional; versi save tetap v3, save lama mendapat nilai bawaan).
- **Tanpa `speechSynthesis` atau Web Audio:** game tetap berjalan dan menampilkan teks saja. `AudioContext` baru dibuat setelah klik "mulai".

### Hasil tes (panel browser bawaan, port uji terpisah 5174)

| Tes | Hasil |
|---|---|
| Perpustakaan dan Kantor bisa dicapai; masuk dan keluar dengan E | **Lolos.** Berjalan dari lapangan ke tiap pintu → "Tekan E untuk masuk" → di dalam → "Tekan E untuk keluar" → kembali di depan pintu. Sebelum levelnya tercapai pintu menolak dengan pesan syarat |
| Semua objek berlabel muncul; papan kata 50 kata | **Lolos.** 10 benda di perpustakaan dan 10 di kantor didekati dengan berjalan, isi panel sama dengan `vocab.json`; kedua papan menampilkan 50 baris urut id dan bisa digulir |
| Lima percakapan Jordan dan wawancara Mr. Whitfield selesai | **Lolos.** Keenamnya (plus dua contoh seed) dijalankan sampai ringkasan; umpan balik tampil di setiap giliran (3 per percakapan Jordan, 5 di wawancara); kata dari jawaban yang dipilih tercatat "dikenal" |
| Lima cerita bisa dibaca, kata diklik menampilkan arti, tercatat di buku catatan | **Lolos.** Kelimanya dibuka (angka dan klik), kotak arti berisi arti + dua contoh, soal dijawab lewat tombol dan klik, hasil tersimpan. Kata yang sebelumnya "baru" berubah "baru → dikenal", tersimpan, dan muncul di buku catatan |
| Semua suara bisa dimatikan dan dinyalakan | **Lolos sejauh bisa diperiksa.** Sakelar utama mati: efek suara dan suara penduduk tidak dipanggil; nyala lagi: keduanya jalan. Sakelar per jenis juga. Aksen Inggris mengirim `en-GB`, kecepatan 0,7 mengirim rate 0,7 |
| Progres fase sebelumnya utuh; konsol tanpa error | **Lolos.** Save gaya Fase 3d (tanpa kolom suara) dimuat utuh: kata, kotak, misi, status kosakata, perjalanan, hitungan misi harian. Jalan 2,2 m/s, lari 4,5 m/s, luncuran 0,53 m. Tidak ada error konsol |

Rincian audio yang terukur: langkah kaki memanggil bunyi ubin di lapangan, aspal di jalan raya, rumput di taman; masuk kafe memanggil pintu 1× dan bel 1×; jawaban kasar memanggil nada salah, jawaban terbaik nada benar; Maya dibacakan dengan suara "Zira", pilihan untuk suara laki-laki "David".

### Belum bisa diuji di browser / belum selesai

- **Saya tidak bisa mendengar apa pun.** Yang terbukti hanyalah bahwa fungsi suara dipanggil dengan parameter yang benar dan `AudioContext` berstatus berjalan. Apakah langkah di aspal dan ubin terdengar berbeda, apakah nada salah terasa "lembut", apakah ambience terlalu keras, dan apakah musiknya enak, harus Anda dengar sendiri.
- **Aksen Inggris tidak ada di perangkat uji** (hanya tiga suara en-US: David, Mark, Zira). Jadi pilihan "Inggris" di sana tetap memakai suara Amerika dengan bahasa diset `en-GB`. Di perangkat yang punya suara en-GB belum dicoba.
- **Jenis suara penduduk adalah asumsi saya.** PLAN.md tidak menetapkannya; daftarnya ada di `VOICE_GENDER` (satu baris, mudah diubah).
- **Tampilan** perpustakaan dan kantor diperiksa lewat satu tangkapan layar per ruang. Ruang rapat kaca dan benda kecil di meja tidak dilihat dari dekat.
- **Kewajaran bahasa** enam percakapan dan lima cerita belum dibaca pemeriksa (menurut PLAN.md: Anda sendiri).
- **Ulangan berjarak belum memakai kosakata `vocab.json`**; buku catatan hanya menampilkannya.
- **Tes lompat level** belum ada; pemain baru harus melewati klinik untuk membuka perpustakaan dan perpustakaan untuk membuka kantor.
- Brief menyebut "mobil, taksi" sebagai hal yang tidak boleh diubah. Saat Fase 3a dikerjakan keduanya belum ada di game; keduanya ditambahkan sesudahnya di Fase 2c.

## Fase 3d: interior dan benda berlabel di 7 tempat

### Tempat yang selesai (7 dari 7; tidak ada yang dilewati)

| Tempat | Bentuk | Masuk lewat | Benda berlabel | Papan kata |
|---|---|---|---|---|
| Apartemen | ruang baru: kamar + dapur + ruang duduk | pintu apartemen yang sudah ada | 12 | dinding barat |
| Pasar Harbor Market | ruang baru: aula pasar | **pintu baru** di dinding timur, di belakang kios (antara kios roti dan kios buah Azwa) | 14 | dinding selatan |
| Sekolah Language Academy | ruang kelas Fase 2b, ditambah benda | pintu sekolah (tidak berubah) | 10 | dinding selatan |
| Stasiun Fluent Central | ruang baru: lobi | pintu stasiun yang sudah ada | 10 | dinding selatan |
| Terminal Bus | ruang baru: ruang tunggu | **pintu baru** di gedung krem di selatan area bus | 10 | dinding selatan |
| Taman Riverside | area luar, tanpa pintu | — (langsung didekati) | 10 | papan berdiri di samping jalan setapak |
| Klinik Bay Clinic | dua ruang Fase 2b, ditambah benda | pintu klinik (tidak berubah) | 10 | dinding pemisah ruang tunggu |

Total benda berlabel di game: 85 (76 baru + 9 kafe). Perpustakaan dan Kantor tidak termasuk fase ini dan belum ada.

**Versi save: tetap v3.** Tidak ada kolom baru; status kata tempat-tempat ini masuk ke `vocab` yang sama. Save v1 dan v2 tetap dimigrasi seperti sebelumnya.

### Cara dibangun: satu tabel data, satu sistem

- **`PLACE_DATA`** (di `index.html`) adalah tabel data tujuh tempat: ukuran dan warna ruang, letak pintu, letak papan kata, dan daftar benda. Tiap benda hanya berisi nama anchor (`a`), jenis bentuk (`p`), dan posisi. Tidak ada kata Inggris di tabel; teks label dibaca dari `vocab.json`.
- **`buildPlaceFromData`** membangun tiap tempat dari tabel itu, memakai fungsi Fase 3c yang sama: `registerInterior` (pintu + fade), `addVocabObject` (label), `addVocabBoard` (papan). Tidak ada sistem kedua.
- **`PROPS`** adalah pustaka ± 20 bentuk sederhana yang dipakai ulang (kotak, benda kecil, panel dinding, bangku, rak, tiang papan, peti, dll.). Menambah atau menggeser benda = mengubah satu baris data.
- Tabelnya berada di dalam `index.html`, bukan berkas JSON terpisah. Alasannya: ini data tata letak (koordinat dan bentuk), bukan konten bahasa, dan berkas terpisah berarti satu salinan tertanam lagi untuk `file://`.
- Tempat yang sudah punya ruang (sekolah, klinik) dan taman tidak diberi ruang baru; tabel hanya menambahkan benda dan papan ke koordinat yang ada.

**Penghematan yang ditambahkan:** lampu ruangan hanya menyala untuk interior yang sedang dimasuki, dan lampu jalan kota dimatikan saat di dalam; di dalam ruangan jarak pandang dipendekkan ke 40 m dan peta bayangan kota tidak dihitung ulang. Terukur di panel uji: 61 draw call di lobi stasiun, 227 di lapangan; waktu per frame di dalam ± 22 ms dibanding ± 52 ms di lapangan (angka panel uji, bukan laptop Anda).

### Hasil tes (panel browser bawaan, port uji terpisah 5174)

| Tes | Hasil |
|---|---|
| Masuk dan keluar di 6 tempat berinterior | **Lolos untuk keenamnya.** Berjalan ke pintu → prompt → E → pemain di dalam → berjalan ke pintu keluar → E → kembali ke depan pintu luar. Empat pintu baru memakai "Tekan E untuk masuk/keluar"; sekolah dan klinik tetap memakai teks lamanya. Keempat pintu luar juga dicapai dengan berjalan dari jalan/lapangan |
| Label objek muncul, jumlah sesuai daftar | **Lolos: 12 / 14 / 10 / 10 / 10 / 10 / 10.** Tiap benda didekati dengan berjalan sampai panel muncul dan isinya sama persis dengan `vocab.json`; jarak terjauh 1,29 m. Satu perbaikan saat tes: titik label kolam taman dipindah ke tepi kolam karena dari tengah tidak terjangkau (1,75 m) |
| Papan kata menampilkan 50 kata per tempat | **Lolos di 7 tempat.** 50 baris urut id, bisa digulir, tutup dengan E/Esc, pemain tidak bergeser |
| Status kata tersimpan setelah reload | **Lolos.** 350 kata (7 × 50) tetap "dikenal" setelah muat ulang; kata kafe dan perpustakaan yang tidak disentuh tetap "baru" |
| Tidak ada error di konsol | **Lolos** |
| Tempat yang sudah ada tidak rusak | **Lolos.** 18 penduduk di posisi yang sama; jalan 2,2 m/s, lari 4,5 m/s, luncuran 0,53 m; perbandingan baris kode dengan build 3c hanya menunjukkan 8 baris yang berubah, semuanya yang disengaja |

Tombol Dengar juga diperiksa di ketujuh tempat (satu benda per tempat, lewat klik atau tombol F, plus satu baris di papan kata taman): teks yang dikirim ke `speechSynthesis` selalu "word. example_en" dari `vocab.json`, en-US, kecepatan 1. Suaranya sendiri tidak bisa saya dengar.

### Dialog

Sesuai aturan, tidak ada dialog baru. Tujuh contoh dari `dialog_seed.json` dipasang lewat adapter Fase 3c dan ditawarkan lebih dulu oleh: Jodi (apartemen), Mr. Okafor (pasar), Ms. Nita (sekolah), Daniel (stasiun), Ms. Reyes (terminal), Sam (taman), Tria (klinik). Ketujuhnya dijalankan sampai selesai dalam tes dan kata dari jawaban yang dipilih tercatat "dikenal". Percakapan lama tiap penduduk menyusul sesudahnya. Hitungan misi menjadi **x/37**.

### Ketidakcocokan yang ditemukan (tidak diperbaiki; `vocab.json`, `dialog_seed.json`, `PLAN.md` tidak diubah)

1. **Nama anchor tidak selalu sama dengan katanya.** Label menampilkan kata di `vocab.json`, sedangkan bendanya dibuat menurut nama anchor: ticket_counter_01 → "ticket", platform_sign_01 → "platform", exit_sign_01 → "exit", form_rack_01 → "form", fish_counter_01 → "fish", fish_counter_chicken → "chicken", bus_diorama_01 → "bus", certificate_frame_01 → "certificate", playground_swing_01 → "swing", dan tujuh peti buah/sayur → nama buah/sayurnya. Jadi di loket tiket yang berlabel adalah "ticket", bukan "ticket counter".
2. **`clinic_dialog_01` berisi dua penutur** (`"npc": "Tria & dr. Brian"`). Mesin dialog hanya mengenal satu penutur per percakapan, jadi seluruhnya diucapkan Tria, termasuk baris ketiga yang sebenarnya milik dokter.
3. **PLAN.md bagian 2 menetapkan pemindahan penduduk** (Afwa dan Azwa ke taman, Kiki ke pasar menggantikan Azwa, kafe hanya Maya). Brief fase ini tidak memintanya, jadi **belum dilakukan**: Afwa dan Kiki masih di depan kafe, Azwa masih di kios buah. Ruby ada di game tetapi tidak ada di daftar PLAN.
4. **PLAN 3.3 dan 3.6 menyebut pasar dan terminal sebagai area terbuka**, sedangkan brief meminta keduanya berinterior. Saya mengikuti brief: keduanya mendapat ruang tertutup dengan pintu baru. Kios dan halte di luar tidak diubah.
5. **PLAN 3.3 mencantumkan "cash box" dan "plastic bag"** sebagai objek pasar, tetapi `vocab.json` tidak punya anchor untuk keduanya (dan brief tidak memintanya).
6. **Tabel status di PLAN.md** masih menulis lima tempat "Belum", padahal semuanya sudah ada.
7. `vocab_1.json` dan `dialog_seed_1.json` masih ada di folder sebagai salinan identik dari `vocab.json` dan `dialog_seed.json`. Game hanya membaca yang tanpa akhiran.

### Belum selesai / belum bisa diuji

- **Ruang baru belum berpenghuni.** Jodi, Daniel, Ms. Reyes, dan para pedagang tetap di luar seperti sebelumnya; apartemen, aula pasar, lobi stasiun, dan ruang tunggu terminal hanya berisi benda dan papan.
- **Tampilan** diperiksa lewat satu tangkapan layar per ruang baru dan satu di taman, dari satu sudut. Benda kecil (bantal, spidol, label harga, hand sanitizer) dan panel dinding tidak dilihat dari dekat; beberapa bentuk sangat sederhana.
- **Panel dinding polos.** Papan jadwal, peta, peta rute, dan papan informasi hanya bergaris; tidak ada tulisan, karena kode tidak boleh memuat kata Inggris.
- **Kehalusan fade, suara, dan FPS di laptop** tidak bisa dinilai dari panel ini.
- **Keluar dari lobi stasiun** menempatkan pemain di pelataran, sehingga pengumuman stasiun bisa terpicu saat itu (jika jeda 90 detiknya sudah lewat). Belum dinilai apakah itu mengganggu.
- **Status "dikenal" masih belum tampil di buku catatan** dan belum terhubung ke ulangan (sama seperti 3c).
- Perpustakaan dan Kantor: belum ada bangunan, interior, maupun penduduknya.

## Fase 3c: sistem interior generik + pilot Kafe Blue Heron

### Yang dibangun

**Sistem interior generik.** Satu interior didaftarkan dengan `registerInterior` (sepasang pintu + titik muncul), benda berlabel dengan `addVocabObject(tempat, anchor, posisi)`, dan papan daftar kata dengan `addVocabBoard`. Kode hanya menyimpan **nama anchor**; semua kata, arti, dan contoh dibaca dari `vocab.json` saat game berjalan. Fase 3d tinggal menulis fungsi bangun ruang per tempat dan menambahkan slug tempatnya ke `PILOT_PLACES`.

**Pilihan teknis untuk langkah 1: ruang di koordinat jauh, dalam scene yang sama** (kafe di x = 320, jauh dari kota), bukan scene terpisah. Alasannya: tabrakan, kamera orang ketiga, penduduk, dialog, dan layar memudar yang sudah ada langsung berlaku tanpa kode kedua; sekolah dan klinik (Fase 2b) sudah memakai cara yang sama. Harganya: benda interior tetap berada di scene (belum dimuat-saat-dibutuhkan), dan bayangan matahari tidak menjangkau ke sana.

**Masuk dan keluar.** Pintu coral di muka kafe diberi penanda (permata kuning melayang). Dekat pintu muncul "Tekan E untuk masuk"; E → layar memudar hitam 0,4 dtk → pemain muncul di dalam menghadap meja bar → terang kembali 0,4 dtk. Di dalam, pintu selatan berlabel "Tekan E untuk keluar" dan mengembalikan pemain ke depan pintu luar.

**Interior kafe.** Meja bar di depan dengan Maya di belakangnya, rak dan mesin kopi, etalase kue di samping kasir, dua meja duduk, satu kursi dekat jendela, rak nampan, meja bumbu, papan menu di dinding barat, tanda wifi (ikon saja, tanpa label).

**9 benda berlabel** (anchor → id di `vocab.json`): menu_01 → cafe_008, counter_01 → cafe_009, mug_01 → cafe_010, straw_01 → cafe_011, napkin_01 → cafe_012, bakery_case_01 → cafe_013, tray_01 → cafe_014, cashier_01 → cafe_015, window_seat_01 → cafe_016. Tiap benda punya penanda kecil dan bisa didekati sampai 0,6–0,93 m.

**Label kosakata.** Dalam jarak 1,5 unit dari benda, panel di kanan layar menampilkan word, pos, meaning_id, example_en, example_id, dan tombol **Dengar** (juga tombol **F**), yang membaca "word. example_en" dengan `speechSynthesis` (en-US, kecepatan 1). Jika dua benda dalam jangkauan, yang terdekat yang tampil. Saat pertama kali tampil, kata dicatat "dikenal".

**Papan menu.** Dekat papan muncul "Tekan E untuk membuka menu". E membuka daftar seluruh 50 kata `place = "cafe"`, urut id, tiap baris berisi word, pos, meaning_id, example_en, dan tombol Dengar. Bisa digulir (roda mouse, ↑ ↓, PageDown); tutup dengan E atau Esc. Saat dibuka, semua kata yang tampil dicatat "dikenal". Panel tidak menggerakkan pemain atau kamera, dan tidak bisa dibuka saat dialog.

**Dialog Maya.** Maya sekarang berdiri di dalam kafe. Adapter kecil (`adaptSeedDialog`) mengubah bentuk `dialog_seed.json` (dialog_id, start, npc_en/npc_id, text_en, feedback_id, new_words per pilihan) menjadi bentuk yang dibaca mesin dialog, tanpa mengubah isi JSON. `cafe_dialog_01` ditawarkan lebih dulu; tiga percakapan lama Maya menyusul sesudahnya. Saat dialog selesai, kata di `new_words` dari pilihan yang diambil pemain dicatat "dikenal".

### Versi save: **v3**

- Kolom baru `"vocab": { "cafe_010": "dikenal", ... }`. Status "baru" tidak disimpan: kata yang tidak ada di `vocab` berarti "baru".
- Migrasi berantai: **v1 → v2 → v3** saat dimuat maupun diimpor. v2 → v3 hanya menambah `vocab: {}`; tidak ada data lama yang diubah.
- Salinan data sebelum migrasi disimpan sekali di `lingo-district-save-v1-backup` atau `lingo-district-save-v2-backup`. Versi lain (mis. 4) ditolak dengan pesan.

### Hasil tes (di panel browser bawaan, lewat port uji terpisah 5174)

| Tes | Hasil |
|---|---|
| Masuk dan keluar kafe dengan E, fade berjalan | **Lolos.** Berjalan dari lapangan ke pintu → prompt "Tekan E untuk masuk" → pemain pindah ke dalam pada ± 0,4 dtk → kembali bisa bergerak. Keluar mengembalikan ke depan pintu luar. Layar gelap di tengah pudar terlihat di satu tangkapan layar |
| Label objek muncul saat mendekat, hilang saat menjauh | **Lolos untuk 9 benda.** Panel muncul dengan isi persis sama dengan `vocab.json`; hilang pada jarak 1,50–1,53 |
| Tombol "Dengar" membaca kata dengan benar | **Lolos sejauh bisa diperiksa.** Teks yang dikirim ke `speechSynthesis`: "mug. I love this ceramic mug.", lang en-US, rate 1, suara en-US; browser melapor sedang berbicara. Tombol F sama. Saya tidak bisa mendengarnya |
| Setelah reload, status kata tetap tersimpan | **Lolos.** 9 kata benda, lalu 50 kata setelah papan menu, tetap "dikenal" setelah muat ulang; kata tempat lain tetap "baru" |
| Dialog Maya terbuka dan kata baru tercatat | **Lolos.** E di depan bar membuka `cafe_dialog_01`; tiga giliran selesai ★★★; cafe_020, 003, 001, 004, 041, 006 menjadi "dikenal" |
| Tidak ada error di konsol | **Lolos.** Hanya catatan log biasa |
| Tempat lain di kota tidak berubah | **Lolos, dengan dua pengecualian yang disengaja** (lihat di bawah). 17 penduduk lain di posisi yang sama; pintu sekolah masuk-keluar; label bench; jalan 2,2 m/s, lari 4,5 m/s, luncuran 0,53 m |
| Papan menu: terbuka dengan E, 50 kata, bisa digulir, bisa ditutup | **Lolos.** 50 baris urut id cafe_001–cafe_050, isi cocok dengan `vocab.json`; tinggi isi 3220 px dalam area 641 px, gulir berfungsi; tutup dengan E dan dengan Esc; pemain tidak bergerak saat W ditekan |
| Dengar di papan menu, status tercatat setelah reload | **Lolos sejauh bisa diperiksa.** Baris ke-42 mengirim "croissant. I'll have a croissant too." (en-US, rate 1); 50 status tersimpan dan bertahan setelah muat ulang |

Juga diperiksa: save v2 gaya Fase 2b dimuat utuh sebagai v3 (kata, misi, level, misi harian, waktu); kamera tidak pernah keluar dari dinding kafe dalam sapuan 240 frame; pemain level A0 ditolak di pintu kafe dengan pesan syarat.

### Yang ikut berubah di luar interior kafe (disengaja)

1. **Maya pindah dari depan kafe ke dalam kafe.** Tempat lamanya di bawah kanopi sekarang kosong. Kiki dan Afwa tetap di luar.
2. **Dua pelanggan pagi yang "mengobrol" digeser ± 3 m ke timur.** Di posisi lama mereka berdiri tepat di jalur menuju pintu dan menjepit pemain; ini ditemukan saat tes.
3. **Warna layar memudar menjadi hitam** (sebelumnya navy), dan itu berlaku juga untuk pintu sekolah/klinik dan fast travel karena lapisannya sama.
4. Hitungan misi menjadi **x/30** (tambah `cafe_dialog_01`); petunjuk bawah mendapat "F Dengar".

### Masalah isi dan penamaan yang ditemukan (tidak diperbaiki, sesuai batasan)

1. **Nama berkas berbeda dari brief.** Di folder: `PLAN_1.md`, `vocab_1.json`, `dialog_seed_1.json`. Game membaca `vocab.json` dan `dialog_seed.json`, jadi saya membuat **salinan identik** dengan nama itu (aslinya tidak disentuh). Sekarang ada dua salinan; tentukan mana yang menjadi sumber.
2. **Id dialog:** brief menyebut `kafe_dialog_01`, isi berkas `cafe_dialog_01`. Yang dipakai adalah yang ada di berkas.
3. **`new_words` ada di tiap pilihan, bukan di tingkat dialog.** Saya menafsirkan "kata di new_words" sebagai kata dari pilihan yang diambil pemain. Akibatnya jawaban kasar (new_words kosong) tidak mencatat apa pun.
4. **`PLAN_1.md` bagian 2 belum mutakhir:** sekolah, stasiun, terminal, taman, dan klinik tertulis "Belum", padahal sudah ada sejak Fase 2a/2b. Ruby ada di game tetapi tidak ada di daftar NPC PLAN. Afwa masih di kafe (PLAN belum memutuskan).
5. **"wifi sign"** tercantum sebagai objek kafe di PLAN 3.2, tetapi `vocab.json` tidak punya objek untuk itu (hanya frasa "wifi", cafe_029). Sesuai brief, tanda wifi dibuat sebagai dekorasi tanpa label.
6. **Frasa cafe_047 "that's four dollars"** tidak muncul persis di `cafe_dialog_01` (Maya berkata "That'll be four dollars") dan tidak ada di new_words mana pun.
7. **Dua kamus berjalan berdampingan.** Buku catatan dan ulangan (Tab, U) masih memakai kamus lama di `content/dialog.json` dengan kunci kata; status "dikenal" memakai id `vocab.json`. Kata seperti "coffee" ada di keduanya dan tidak saling tahu.

### Belum selesai / belum bisa diuji

- **Suara tidak bisa saya dengar.** Yang terbukti hanya teks, bahasa, dan kecepatan yang dikirim ke browser.
- **Kehalusan pudar** hanya terlihat dari satu tangkapan layar di tengah transisi; pengukuran opasitas dari skrip tidak bergerak di panel ini.
- **Status "dikenal" belum ditampilkan di buku catatan** dan belum terhubung ke ulangan berjarak; saat ini hanya terlihat di panel label dan di kepala papan menu.
- **Interior 9 tempat lain** (Fase 3d) belum. Sekolah dan klinik punya ruang dari Fase 2b, tetapi belum punya benda berlabel dari `vocab.json`.
- **Sembilan dialog seed lain** dimuat tetapi sengaja belum dipakai.
- **Klik pada tombol Dengar membutuhkan kursor;** jika pointer lock aktif di Chrome asli, pakai tombol F. Itu belum diuji dengan pointer lock sungguhan.
- **Pilihan jawaban di dialog seed tidak menampilkan terjemahan `text_id`;** datanya terbawa oleh adapter tetapi panel dialog belum punya tempatnya.
- Dibuka lewat `file://`, game memakai salinan tertanam; `index.html` kini ± 375 KB. Setelah mengubah `vocab.json` atau `dialog_seed.json`, jalankan `node tools/sync-dialog.js`.

## Fase 2b: sekolah, klinik, misi harian, fast travel, level

### Daftar tempat yang sudah ada

| # | Tempat | Level buka | Letak | Interior | Penduduk | Percakapan |
|---|---|---|---|---|---|---|
| 1 | Apartemen | A0 | barat lapangan | belum | Naufal, Ruby, Ai, Jodi | 4 |
| 2 | Blue Heron Café | A1 | utara lapangan | belum | Maya, Afwa, Kiki | 5 |
| 3 | Harbor Market | A1 | timur lapangan | terbuka (kios) | Mr. Okafor, Ojak, Hayat, Azwa, Adam | 7 |
| 4 | Language Academy | A1 | ujung barat jalan raya | **ada** (ruang kelas) | Ms. Nita + 5 siswa | 4 |
| 5 | Stasiun Fluent Central | A2 | tengah distrik selatan | belum | Daniel | 2 + 3 pengumuman |
| 6 | Terminal Bus | A2 | tenggara | terbuka | Ms. Reyes | 2 |
| 7 | Taman Riverside | A2 | barat daya | terbuka | Sam | 2 |
| 8 | Bay Clinic | B1 | ujung timur jalan raya | **ada** (ruang tunggu + ruang periksa) | Tria, dr. Brian + 2 pasien | 4 |

Total 18 penduduk berdialog, 30 percakapan, 115 kata. Perpustakaan dan Kantor (peta PDF) belum ada.

Sekolah dan klinik dicapai dengan berjalan: lewat Jalan Stasiun ke jalan raya, lalu ke barat (sekolah) atau ke timur (klinik). Waktu lari terukur: kafe → pintu sekolah 19 dtk, pasar → pintu klinik 15 dtk.

### Percakapan baru

| Tempat | Penduduk | Percakapan (`id`) | Kata baru |
|---|---|---|---|
| Sekolah | Ms. Nita | Kelas harian: kosakata kelas (`school_vocab_01`) | whiteboard, pen, notebook |
| | | Kelas harian: tata bahasa ringan (`school_grammar_01`) — likes / doesn't like | grammar, sentence, correct |
| | | Latihan berpasangan (`school_pair_01`) — Ms. Nita berperan sebagai turis | practice, a little, you're welcome |
| | | Tantangan mingguan: pesanan untuk tiga orang (`school_boss_01`, 4 giliran, bertanda `"boss": true`) | order, each, all together |
| Klinik | Tria | Mendaftar di resepsionis (`clinic_register_01`) | appointment, form, fill in |
| | dr. Brian | Menjelaskan keluhan (`clinic_symptom_01`) | headache, sore throat, fever |
| | | Mendengar penjelasan dokter (`clinic_explain_01`) | a cold, rest, feel better |
| | | Instruksi obat dan janji temu (`clinic_medicine_01`) | medicine, twice a day, after meals |

Struktur sama seperti bagian 06 (tiga pilihan best / ok / rude + umpan balik). Dua kolom opsional baru di `dialog.json`: `"requires"` (percakapan dr. Brian baru bisa dimulai setelah mendaftar ke Tria) dan `"travel"` (percakapan beli tiket membuka pilihan tujuan).

### Interior dan pintu

- Tekan **E** di pintu ("Masuk ke Language Academy" / "Masuk ke Bay Clinic"). Layar memudar 0,4 dtk, pemain muncul di dalam, layar terang lagi 0,4 dtk. Keluar dengan E di pintu "EXIT".
- **Ruang kelas:** papan tulis, meja guru, 12 meja-kursi dengan lorong tengah, 5 siswa duduk, Ms. Nita di depan papan tulis.
- **Klinik:** ruang tunggu dengan meja resepsionis (Tria), kursi tunggu dan 2 pasien; ambang pintu "DOCTOR" ke ruang periksa dengan ranjang, meja dokter, lemari obat, dan dr. Brian.
- Interior dibangun di luar kota (jauh dari peta) dan hanya bisa dicapai lewat pintu. Prompt pintu hanya muncul jika tidak ada penduduk yang aktif.

### Level dan pembukaan tempat

| Level | Syarat | Tempat yang terbuka |
|---|---|---|
| A0 | awal | Apartemen |
| A1 | tutorial selesai/dilewati, atau satu percakapan tetangga selesai | Kafe, Pasar, Sekolah |
| A2 | 6 percakapan selesai di apartemen/kafe/pasar/sekolah | Stasiun, Terminal, Taman |
| B1 | 4 percakapan selesai di stasiun/terminal/taman | Klinik |

- Tempat terkunci tetap bisa didatangi dengan berjalan, tetapi penduduknya belum mau bicara dan pintunya belum terbuka; muncul pesan berisi syaratnya. Tujuan terkunci tidak muncul di fast travel.
- Level dan tempat terbuka disimpan (`player.level`, `world.unlocked`). Level tidak pernah turun dan tempat tidak pernah terkunci lagi.

### Sistem misi harian

- Setiap hari kalender dibuat **satu misi utama** dan **satu misi kecil**, dipilih dari yang sudah ada di game berdasarkan tanggal (hari yang sama selalu memberi misi yang sama untuk keadaan yang sama).
- **Misi utama:** menyelesaikan satu percakapan tertentu. Hanya dipilih dari percakapan yang memang bisa dimulai sekarang (tempat terbuka, prasyarat terpenuhi), mendahulukan yang belum pernah selesai. Hadiah +30 XP.
- **Misi kecil** (+15 XP), salah satu dari: mengulang N kata (hanya jika ada ≥ 3 kata jatuh tempo), mengunjungi sebuah tempat yang terbuka, menjawab benar satu pengumuman stasiun, atau menemukan benda berlabel (bench / lamp / bicycle).
- Selesai otomatis saat percakapan atau tugasnya selesai; muncul pemberitahuan dan langsung tersimpan.
- **Tampil di HUD** (kartu kiri atas, setelah tutorial; selama tutorial ada baris "Misi hari ini: tekan J") dan di **panel J**: dua misi hari ini, level dan kemajuan ke level berikutnya, serta daftar tempat (terbuka/terkunci, x/y percakapan).

### Fast travel

- Selesaikan "Beli tiket kereta" dengan Daniel → muncul "Tiket ke mana?" berisi **hanya tempat yang sudah terbuka** (stasiun sendiri tidak ditampilkan). Pilih dengan angka atau klik; layar memudar dan pemain tiba di depan tempat itu. Esc = tidak jadi.
- Pertama kali, Daniel menawarkan "Tanya jadwal kereta" dulu; sesudah kedua percakapannya selesai, bicara dengan Daniel selalu membuka pembelian tiket.

### Skema progres v2 dan migrasi

- Data simpan sekarang `"v": 2`. Tambahan: `player.level`, `world.unlocked`, `world.trips`, `daily`, `dailyCount`.
- Data `"v": 1` (Fase 1, 1b, 2a) **dimigrasi otomatis** saat dimuat maupun saat diimpor: kata, kotak, tanggal ulang, bintang, XP, tutorial, dan waktu dipertahankan; level dan tempat terbuka dihitung dari percakapan yang sudah selesai (tempat yang pernah Anda selesaikan percakapannya langsung terbuka).
- Salinan data v1 asli disimpan sekali di kunci `lingo-district-save-v1-backup`. Versi lain (mis. `"v": 3`) ditolak dengan pesan.

### Hasil uji kriteria (skrip di panel browser bawaan)

| # | Kriteria | Hasil |
|---|---|---|
| 1 | Sekolah dan klinik bisa dicapai dan percakapannya selesai | **Lolos.** Jalan kaki dari kafe ke pintu sekolah dan dari pasar ke pintu klinik tanpa macet; masuk lewat E; di dalam berjalan ke Ms. Nita, Tria, dan dr. Brian; kedelapan percakapan selesai ★★★ dengan 3 kata masing-masing; keluar lewat E kembali ke depan pintu |
| 2 | Misi harian muncul dan tercatat selesai | **Lolos.** Misi utama (Jodi) selesai saat percakapannya selesai (+30 XP), misi kecil selesai saat label "bench" terlihat (+15 XP); keduanya tersimpan dan tetap selesai setelah muat ulang. Hari berikutnya memberi misi baru. Jenis misi kecil lain (ulangan 5 kata, pengumuman, kunjungan) juga diselesaikan lewat kejadian sungguhan |
| 3 | Fast travel berfungsi dan hanya menampilkan tempat terbuka | **Lolos.** Di level A2 daftar berisi 6 tujuan tanpa klinik; di B1 klinik ikut muncul. Memilih Harbor Market memindahkan pemain ke depan pasar. Esc membatalkan |
| 4 | Progres lama tetap bisa dimuat | **Lolos.** Data v1 gaya Fase 1 dan gaya Fase 2a dimuat dan diimpor: semua kata dan percakapan utuh, versi menjadi 2, cadangan v1 tersimpan |

Tambahan yang diperiksa: kafe dan pintu sekolah menolak di A0, pintu klinik menolak di A2 (dengan pesan syarat); dr. Brian menolak sebelum mendaftar ke Tria; kamera tidak pernah keluar dari dinding klinik dalam sapuan 360 frame; jalan 2,2 m/s, lari 4,5 m/s, luncuran 0,53 m tetap sama.

### Kejadian saat pengujian yang perlu Anda ketahui

Saat menguji migrasi, saya menimpa data simpan di `localhost:5173` yang ternyata progres Anda yang sedang bermain di tab pratinjau (XP 100, 10 kata, 4 percakapan). Sesi Anda masih hidup di tab itu, jadi data saya pulihkan dari sana ke penyimpanan browser, dan saya juga menaruh salinannya di `lingo-district-save-v1-backup`. Sisa pengujian saya pindahkan ke port lain (5174) supaya terpisah. **Mohon periksa setelah memuat ulang:** layar awal seharusnya menulis "Progres ditemukan (data lama dimigrasi ke versi 2): 10 kata…". Itu sekaligus menjadi uji migrasi dengan data asli Anda.

### Belum bisa diuji di browser untuk putaran ini

- **Layar memudar.** Pengujian berjalan di tab latar belakang, tempat animasi CSS tidak bergerak. Saya hanya bisa memastikan urutannya (mode terkunci → pindah → kembali bermain) dan bahwa lapisan pemudar dinyalakan; apakah pudarnya terlihat halus 0,4 dtk belum saya lihat.
- **Tampilan interior** hanya dari empat tangkapan layar (kelas siang, klinik siang dan malam, ruang periksa). Kelas pada malam hari, dan kamera saat pemain rapat ke dinding atau di ambang pintu klinik, belum dilihat. Tangkapan pertama terlalu terang, lalu lampu ruangan saya turunkan; hasil akhirnya hanya dicek sekali.
- **Kamera dialog di dalam ruangan** (terutama Tria yang rapat ke dinding dan Ms. Nita di depan papan tulis) tidak dilihat satu per satu.
- **Misi harian pada hari kalender sungguhan.** Pergantian hari diuji dengan memajukan tanggal buatan, bukan menunggu tengah malam.
- **Rasa progres level.** Apakah 6 dan 4 percakapan terasa pas, dan apakah pemain baru mengerti kenapa Maya belum mau bicara di A0, hanya bisa dinilai dengan memainkannya.
- **Suara** untuk delapan percakapan baru, **FPS** dengan dua interior tambahan, **pointer lock**, `file://` asli, dan unduhan file ekspor: masih terbuka seperti sebelumnya.
- Kewajaran kalimat Inggris dan umpan balik: ditulis dan dibaca ulang sendiri, belum oleh penutur asli atau guru.

### Asumsi putaran ini

1. **Sekolah dan klinik menggantikan dua gedung latar** di ujung barat dan timur jalan raya distrik selatan.
2. **"Terkunci" tidak memakai penghalang fisik.** Pemain tetap bebas berjalan ke mana pun; yang dikunci adalah dialog, pintu, dan tujuan fast travel.
3. **Sekolah dibuka di A1** (seperti peta PDF) walau letaknya di distrik selatan; **klinik di B1**.
4. **Bahasa percakapan klinik tetap A2** supaya terjangkau, walau tempatnya berlabel B1.
5. **Tes lompat level** (jalan pintas di PDF) belum ada.
6. **"Tantangan mingguan" belum berjadwal mingguan**: ia percakapan keempat Ms. Nita, terbuka setelah tiga lainnya.
7. **Siswa dan pasien bukan penduduk**: tanpa nama, prompt, atau dialog.
8. **Misi harian memakai tanggal perangkat**, sama seperti ulangan; `?maju=N` ikut memajukannya.
9. **Selama tutorial, kartu HUD tetap menampilkan tutorial**; misi harian terlihat lewat J dan pindah ke HUD setelah tutorial selesai.
10. Lampu di dalam ruangan menyala tetap; siklus siang-malam hanya sedikit memengaruhi interior.

## Fase 2a: stasiun, terminal, taman, pengumuman, siklus waktu

### Tempat baru

Kota sekarang punya **distrik selatan**. Jalannya: dari sisi selatan lapangan, masuk **Jalan Stasiun** (lorong 8 m di antara gedung krem dan lavender, di bawah papan "Station · Bus Terminal · Park"), lalu sampai di jalan raya dengan penyeberangan. Tidak ada teleport atau jalan pintas; satu-satunya akses adalah lorong itu.

| Tempat | Letak | Isi |
|---|---|---|
| Stasiun Fluent Central | tengah-selatan, di seberang penyeberangan | gedung biru dengan kanopi, pintu, jam yang menunjukkan waktu game, papan keberangkatan, loket tiket (Daniel), bangku tunggu |
| Terminal Bus | tenggara, kiri jalan dari arah stasiun ke timur | kios informasi (Ms. Reyes), halte beratap B dan C, dua bus parkir (12 Riverside, 7 Harbor) |
| Taman Riverside | barat daya | gerbang taman, rumput, jalan setapak, pohon, bunga, bangku, pagar tepi sungai, Sam dengan gitar |

Di sekelilingnya ada gedung latar dan sungai di selatan taman. Waktu tempuh lari (terukur): kafe → stasiun 12,5 dtk, kafe → terminal 16 dtk, kafe → taman 17 dtk; dari pasar 9–14 dtk.

### Penduduk baru (total 15)

| Penduduk | Tempat dan peran | Baju | Percakapan (`id`) | Kata baru |
|---|---|---|---|---|
| Daniel | Stasiun · petugas loket, cepat dan singkat | merah marun + topi | Tanya jadwal kereta (`station_schedule_01`) | leave, platform, on time |
| | | | Beli tiket kereta (`station_ticket_01`) | ticket, one-way, return |
| Ms. Reyes | Terminal · petugas informasi, tegas tapi membantu | teal tua | Tanya rute bus (`terminal_route_01`) | which bus, every, how long |
| | | | Tanya arah ke stasiun (`terminal_direction_01`) | how do I get to, go straight, on your left |
| Sam | Taman · musisi jalanan, santai | biru + topi coral + gitar | Ngobrol soal hobi (`park_hobby_01`) | music, guitar, free time |
| | | | Ngobrol soal cuaca (`park_weather_01`) | sunny, rain, umbrella |

Semua level A2, struktur sama seperti sebelumnya (tiga pilihan best / ok / rude + umpan balik + kalimat penutup), tepat 3 kata baru per percakapan. Percakapan kedua tiap penduduk terbuka setelah yang pertama selesai. Hitungan misi menjadi **x/21**.

### Pengumuman stasiun

- Disimpan di `content/dialog.json` bagian `announcements` (3 pengumuman, masing-masing satu pertanyaan tiga pilihan dan satu kata baru: delayed, passenger, close).
- Diputar otomatis saat pemain melangkah masuk ke pelataran stasiun (area di depan gedung, x −11..11, z 44,6..51,9). Jeda 90 detik sebelum bisa terpicu lagi. Yang belum dijawab benar didahulukan.
- **Dengan suara:** teks disembunyikan dulu (latihan mendengar). R mengulang, S memutar 0,7×, T menampilkan teks. Setelah menjawab, teks dan terjemahannya tampil.
- **Tanpa suara:** teks pengumuman langsung tampil dengan tulisan "Suara tidak tersedia".
- Jawaban benar: +10 XP pertama kali, kata baru masuk buku catatan. Gerak terkunci selama panel terbuka; Esc menutup.

### Siklus waktu

- **1 menit nyata = 1 jam game** (terukur tepat 1,000 jam per 60 dtk); sehari penuh = 24 menit. Mulai pukul 08.00. Jam dan fase tampil di kartu kiri atas ("Pagi · 08.10") dan di jam gedung stasiun.
- Fase: Pagi 05–11, Siang 11–15, Sore 15–18.30, Malam 18.30–05.
- Yang berubah: warna langit dan kabut, warna dan kekuatan matahari, cahaya sekitar, arah bayangan (berputar pelan dan terus-menerus), lampu jalan, jendela gedung yang menyala saat malam, dan 7 lampu titik di kafe, pasar, apartemen, stasiun, terminal, taman.
- **Kafe lebih ramai di pagi hari:** 6 pelanggan tambahan (dua antre di gerobak Afwa, satu duduk di meja, satu di dekat pintu, dua mengobrol) muncul hanya pada fase Pagi. Mereka tidak punya dialog. Mereka tidak akan muncul tepat di atas pemain.
- Waktu ikut tersimpan (kolom opsional `world.time`; skema tetap `"v": 1`).
- Untuk mencoba: `index.html?jam=22` memulai pada pukul 22.00; dari konsol `LINGO.setHour(17.5)`.

### Hasil uji kriteria (skrip di panel browser bawaan, `http://localhost:5173`)

| # | Kriteria | Hasil |
|---|---|---|
| 1 | Ketiga tempat dicapai dengan berjalan, percakapan berjalan sampai akhir | **Lolos.** Pemain digerakkan dengan W + Shift melalui titik-titik rute dari depan kafe dan dari pasar ke tiap tempat (6 perjalanan): tidak pernah macet, prompt E muncul di jarak 1,65–1,72 m, dan keenam percakapan selesai ★★★ dengan 3 kata masuk buku catatan |
| 2 | Pengumuman stasiun terdengar atau teksnya tampil | **Lolos sejauh bisa diperiksa.** Saat masuk pelataran: panel terbuka, `speechSynthesis` melapor sedang berbicara, teks tersembunyi. Dengan suara dipaksa gagal: teks langsung tampil, tanpa error. Jawaban benar dan salah keduanya memberi umpan balik |
| 3 | Siklus waktu berubah lancar dan tidak mengganggu gerakan | **Lolos.** Disampel tiap 1/60 dtk selama 24 jam: perubahan terbesar per frame 0,0002 (kekuatan matahari) dan 0,0003 (warna langit); tidak ada lompatan di pergantian hari. Di keempat fase: jalan 2,2 m/s, lari 4,5 m/s, berhenti dalam 16 frame dengan luncuran 0,53 m — sama persis |
| 4 | Progres Fase 1 dan 1b tetap utuh | **Lolos.** Data simpan gaya lama (tanpa `world`) dimuat tanpa perubahan: kata, kotak, tanggal ulang, bintang, XP sama. Setelah bermain di tempat baru, data lama tetap ada dan skema tetap v1 |

### Yang diubah pada kode lama (minimal)

- Deretan gedung selatan lapangan dibelah untuk lorong; satu pohon digeser dari depan lorong.
- Dinding pengaman tak terlihat diganti agar mengikuti bentuk baru (lapangan + lorong + distrik).
- Fungsi tabrakan mendapat satu baris: penghalang yang sedang nonaktif (pelanggan pagi yang belum muncul) dilewati.
- Area bayangan matahari diperlebar agar mencakup distrik selatan; kabut sedikit dijauhkan.
- `CFG` gerak dan kamera, mesin dialog, ulangan, dan format simpan tidak disentuh.

### Belum bisa diuji di browser untuk putaran ini

- **Suara pengumuman.** Saya hanya tahu browser melapor "sedang berbicara". Apakah terdengar jelas sebagai pengumuman, dan apakah kecepatannya pas untuk A2, belum dinilai.
- **Siklus waktu dalam waktu nyata.** Kelancaran diukur dari angka per frame dan lima tangkapan layar (pagi, siang, sore, malam di stasiun, malam di lapangan), bukan dengan menonton 24 menit penuh. Bayangan yang berputar pelan bisa terlihat "merayap" di tepinya; itu belum saya lihat sendiri.
- **Kenyamanan malam.** Dari tangkapan layar malam masih terbaca, tetapi terlalu gelap atau tidak di layar laptop Anda belum diketahui. Jendela gedung menyala serentak dan seragam.
- **FPS.** Distrik baru menambah banyak benda, 7 lampu titik, dan area bayangan lebih luas (ketajaman bayangan turun sedikit). Belum diukur di laptop.
- **Rute lain.** Uji jalan memakai rute yang saya tentukan. Menyusuri tepi distrik, pagar sungai, sela bus, belakang kios informasi belum dicoba satu per satu.
- **Kamera di lorong dan dekat bus.** Tidak ada uji khusus kamera di lorong 8 m; kamera seharusnya maju saat rapat ke dinding seperti di Fase 0.
- **Pengumuman memotong langkah.** Panel pengumuman terbuka otomatis dan mengunci gerak; apakah itu terasa mengganggu saat hendak ke loket Daniel hanya bisa dinilai dengan memainkannya.
- **Munculnya pelanggan pagi** (membesar dalam 0,6 dtk) dan hilangnya saat siang belum dilihat sebagai gerakan.
- Kewajaran kalimat Inggris dan umpan balik: ditulis dan dibaca ulang sendiri, belum oleh penutur asli.
- Pointer lock, `file://` asli, unduhan file ekspor: masih terbuka seperti sebelumnya.

### Asumsi putaran ini

1. **Ketiga tempat diletakkan di satu distrik selatan** yang terhubung lewat satu lorong, bukan disebar seperti peta PDF (di sana Klinik dan Sekolah berada di antaranya; keduanya belum ada).
2. **Percakapan cuaca Sam memakai bentuk lampau** ("It was so sunny today") supaya tetap masuk akal saat dimainkan malam hari.
3. **Arah dari Ms. Reyes cocok dengan peta:** dari kios informasi berjalan lurus ke barat, stasiun memang di sebelah kiri.
4. **Pengumuman dicatat di `missions`** dengan id-nya sendiri, jadi ikut terekspor; jumlah "percakapan" di pesan impor ikut menghitungnya.
5. **Pelanggan pagi bukan penduduk:** tidak punya nama, prompt, atau dialog.
6. **Malam tidak menutup apa pun:** semua penduduk tetap di tempat sepanjang hari. Jadwal harian belum ada.
7. Tulisan "Fase 1" di kartu kiri atas diganti "Fase 2".

## Penambahan penduduk (Fase 1b)

Kota sekarang berisi **12 penduduk**: 3 lama (Ruby, Maya, Mr. Okafor) + 9 baru. Semua dibuat dengan fungsi `makeCharacter` yang sama; tiap orang punya warna baju sendiri.

| Penduduk | Tempat dan peran | Posisi | Baju | Percakapan (`id`) | Level | Kata baru |
|---|---|---|---|---|---|---|
| Naufal | Apartemen · tetangga, pemandu tutorial | depan-kanan titik awal | teal | Kenalan dengan Naufal (`apartment_naufal_01`) | A1 | new, next door, help |
| Ai | Apartemen · tetangga yang banyak bertanya | dekat kotak surat | mint | Tetangga yang banyak bertanya (`apartment_ai_01`) | A1 | where are you from, student, city |
| Jodi | Apartemen · penjaga lobi | samping pintu apartemen | seragam biru + topi | Ambil kiriman di lobi (`apartment_jodi_01`) | A2 | mail, package, sign |
| Afwa | Kafe · barista cepat | gerobak kopi di kiri kafe | ungu + celemek coral | Pesan cepat di gerobak kopi (`cafe_afwa_01`) | A1 | tea, sandwich, cookie |
| Kiki | Kafe · pelanggan yang membaca | duduk di bangku meja luar, memegang buku | merah muda | Obrolan santai di meja kafe (`cafe_kiki_01`) | A2 | weather, beautiful, book |
| Azwa | Pasar · penjual buah, suka menawar | kios buah kedua (paling selatan) | oranye + celemek mint | Menawar pisang (`market_azwa_01`) | A2 | banana, bunch, extra |
| Ojak | Pasar · penjual sayur, irit kata | kios sayur | hijau + topi cokelat | Beli sayur (`market_ojak_01`) | A1 | carrot, tomato, half |
| Adam | Pasar · pembeli pencari oleh-oleh | lorong pasar, membawa ransel | biru langit | Bantu pembeli mencari oleh-oleh (`market_adam_01`) | A2 | looking for, souvenir, gift |
| Hayat | Pasar · penjual roti yang sabar | kios roti | terakota + topi krem | Roti isi apa? (`market_hayat_01`) | A2 | bread, inside, cheese |

Setiap percakapan baru: 2–3 giliran dengan tiga pilihan (best / ok / rude + umpan balik), satu kalimat penutup, dan tepat 3 kata baru. Total 27 kata baru; kamus menjadi 70 kata.

**Hasil uji kriteria** (skrip di panel browser bawaan, lewat `http://localhost:5173`):

| # | Kriteria | Hasil |
|---|---|---|
| 1 | Semua 9 penduduk bisa didekati dan dialognya berjalan | **Lolos.** Untuk tiap penduduk (12 termasuk yang lama): pemain berjalan dengan W sampai prompt E muncul, lalu dialog diselesaikan sampai ringkasan ★★★. Percakapan yang terbuka selalu milik penduduk yang didekati |
| 2 | Kata baru masuk buku catatan | **Lolos.** Tiap percakapan baru menambah tepat 3 kata; buku catatan berisi 45 baris setelah 12 percakapan |
| 3 | Progres tetap ada setelah refresh | **Lolos.** Setelah muat ulang: 45 kata, 12 percakapan selesai, kesembilan percakapan baru tercatat selesai |
| 4 | Tidak ada yang tersangkut atau berdiri di dalam bangunan | **Lolos, dengan satu catatan.** Tidak ada penduduk di dalam gedung, di luar lapangan, atau menimpa penduduk lain. Kiki sengaja duduk di bangku yang termasuk area tabrakan meja; itu satu-satunya tumpang-tindih. Penduduk tidak berjalan, jadi tidak bisa tersangkut |

Jarak saat prompt muncul: 1,75–1,78 m untuk yang berdiri bebas, 2,07 m untuk penjual di balik meja kios (batas 2,2 m). Hanya satu penduduk aktif di setiap pengujian.

**Yang berubah di dunia:**
- Gerobak kopi baru (untuk Afwa) di depan gedung mint, kiri kafe.
- Kios pakaian menjadi **kios roti** (Hayat); ditambah **kios buah kedua** (Azwa) di selatan; lantai pasar diperpanjang; satu pohon di pojok tenggara dihapus.
- Karakter mendapat pilihan baru: ransel, buku, pose duduk, pose membaca. Kiki menunduk ke bukunya dan baru menoleh saat pemain mendekat (< 4 m).
- **Tutorial sekarang dipandu Naufal** (langkah 4: "Dekati Naufal…"). Percakapan Ruby "Sapa tetangga" menjadi percakapan biasa, sehingga hitungan misi menjadi **x/15** (16 percakapan dikurangi 1 tutorial).

**Belum bisa diuji di browser untuk putaran ini:**
- Uji berjalan dilakukan dari satu arah datang per penduduk, di tab latar belakang yang digerakkan skrip. Mendekat dari arah lain (terutama memutari gerobak Afwa atau lewat belakang kios) belum dicoba.
- Tampilan hanya diperiksa lewat tiga tangkapan layar (apartemen, kafe, pasar) di jendela kecil. Ai, Ojak, dan Afwa tidak terlihat jelas di tangkapan itu; pose duduk Kiki terlihat wajar dari depan saja.
- Kamera dialog untuk sembilan penduduk baru tidak dilihat satu per satu. Yang paling perlu dicek: Afwa (rapat ke dinding), Jodi (rapat ke dinding apartemen), Kiki (duduk, lebih rendah dari bidikan kamera).
- Suara tetap tidak bisa saya dengar; tiap penduduk baru diberi tinggi nada berbeda, belum dinilai.
- Kewajaran kalimat Inggris dan umpan balik Indonesia saya tulis dan baca ulang sendiri; belum dibaca penutur asli atau guru.
- Pointer lock, `file://` asli, dan unduhan file ekspor masih terbuka seperti sebelumnya.

## Kriteria selesai Fase 1

| # | Kriteria | Hasil |
|---|---|---|
| 1 | Satu percakapan kafe selesai dari awal sampai akhir | **Lolos.** "Pesan kopi" dengan Maya: E → 3 giliran (tombol 1/2/3, Enter, Spasi, dan klik) → kalimat penutup → ringkasan bintang → kembali bermain |
| 2 | Kata baru masuk buku catatan | **Lolos.** 6 kata (coffee, please, hot, iced, for here, to go) muncul di buku catatan dengan arti, contoh, tempat, kotak, tanggal ulang |
| 3 | Progres tetap ada setelah refresh | **Lolos.** Setelah muat ulang: 6 kata, XP 26, 1 percakapan; layar awal menulis "Progres ditemukan"; Maya lanjut ke percakapan berikutnya |
| 4 | Ekspor dan impor berfungsi | **Lolos lewat kotak teks.** Ekspor → hapus progres → impor = data kembali persis. Jalur file belum bisa saya periksa (lihat di atas) |

## Yang sudah berfungsi (Fase 1)

**Dunia**
- Apartemen "Fluent Apartments" di sisi barat sebagai titik awal; pemain muncul di depan pintunya.
- Pasar "Harbor Market" di sisi timur: gerbang berspanduk, empat kios (sayur, buah, roti, buah).
- Dua belas penduduk (lihat tabel di atas untuk sembilan yang baru). Semua menoleh ke pemain; hanya satu yang aktif pada satu waktu.
- Mr. Okafor bisa dicapai dengan berjalan biasa: pemain tertahan meja kios pada jarak 2,0 m, prompt E muncul.

**Tutorial** (kartu kiri atas, 5 langkah): lihat sekitar → jalan → lari → ngobrol dengan Naufal → buka buku catatan. Ada tombol "Lewati tutorial". Setelah selesai, kartu berubah menjadi misi berikutnya dan hitungan x/15.

**Dialog**
- 6 percakapan roadmap + sapaan Ruby + 9 percakapan penduduk baru, semuanya di `content/dialog.json` dengan struktur bagian 06 (`id, place, level, npc, nodes, choices{text, rating, feedback, next}, new_words`).
  - Kafe (Maya): Pesan kopi · Pilih ukuran · Bayar
  - Pasar (Mr. Okafor): Tanya harga · Tawar-menawar · Bayar belanjaan
  - Apartemen (Ruby): Sapa tetangga
- Panel di bawah layar: kalimat NPC, terjemahan, tiga pilihan, umpan balik berwarna (✓ Natural / ~ Dipahami / ✗ Kurang sopan), daftar kata baru per giliran.
- Kamera mendekat ke sudut bahu: terukur **0,58 dtk**, FOV 60° → 45°, lalu kembali saat selesai.
- Kontrol gerak terkunci saat dialog: menahan W selama dialog = bergeser 0 m.
- Tombol 1/2/3 atau klik; Enter/Spasi untuk lanjut; Esc keluar tanpa menyimpan. Menekan angka dua kali tidak menghitung dua jawaban.
- R mengulang kalimat, S memutar 0,7×, lewat `speechSynthesis`.
- 1–3 bintang per percakapan; XP di kiri atas.
- Urutan per NPC: yang belum selesai dulu, sesudah itu yang bintangnya paling sedikit.

**Tanpa suara:** saya memaksa `speechSynthesis.speak` melempar error di tengah dialog → tidak ada error di konsol, tombol R/S hilang, muncul tulisan "Suara tidak tersedia · teks saja", percakapan tetap selesai ★★★.

**Buku catatan (Tab):** daftar kata dengan arti, kalimat contoh, tempat asal, kotak, tanggal ulang, status (Baru / Dikenal / Dikuasai), tanda "ulang sekarang". Klik kata untuk mendengarnya.

**Ulangan berjarak:** lima kotak 1, 3, 7, 14, 30 hari.
- Kata baru masuk kotak 1, jatuh tempo besok.
- Benar: kotak 1 → 2, jatuh tempo +3 hari. Salah: tetap/turun ke kotak 1, +1 hari. Kata kotak 2 dijawab salah → kotak 1. (Semua teruji.)
- Kata jatuh tempo muncul di sesi berikutnya: layar awal memberi tahu jumlahnya dan ulangan terbuka otomatis setelah klik mulai. Bisa juga lewat tombol U atau dari buku catatan.
- Soal: pilih arti Indonesia dari tiga pilihan.

**Simpan:** localStorage, kunci `lingo-district-save`, dengan `"v": 1` (bentuk mengikuti bagian 09: `player, words, missions, tutorial, settings`). Disimpan setiap percakapan selesai dan setiap jawaban ulangan.

**Ekspor / impor** (di buku catatan): Ekspor menaruh JSON di kotak teks dan mengunduhnya; Impor dari file atau dari teks. Impor yang salah ditolak dengan pesan, tanpa merusak progres: bukan JSON, `"v": 2`, atau bukan objek. Nilai aneh dirapikan (kotak 99 → 5, tanggal rusak → hari ini). "Hapus progres" butuh dua kali klik.

**Tanpa localStorage:** game tetap jalan, dan memberi tahu supaya memakai Ekspor.

**Fase 0 tidak diubah:** `CFG` gerak sama persis (jalan 2,2 m/s, lari 4,5 m/s, 14/18 m/s², kapsul 0,35 m, kamera 5,5 m / 0,12 dtk). Mode tahan klik kiri dipertahankan. Label bench/lamp/bicycle tetap ada.

## Yang belum ada / belum berfungsi

- Interior: apartemen dan kafe masih dari luar; pintu belum bisa dibuka. Semua penduduk berada di luar; Jodi "penjaga lobi" berdiri di samping pintu karena lobi belum ada.
- Perpustakaan dan Kantor (Fase 3). Interior apartemen, kafe, dan stasiun.
- Tangga dukungan tingkat 2–4 (lengkapi, susun, ketik): baru tingkat 1 (pilih).
- Semua jawaban menuju giliran berikutnya; belum ada cabang cerita yang berbeda menurut jawaban.
- NPC belum mengingat pemain (nama, pesanan kemarin). Nama pemain belum bisa diisi.
- Status "Dikuasai" baru dihitung dari jumlah benar di ulangan (≥ 3), belum "di tiga konteks berbeda".
- Kata dari label benda (bench, lamp, bicycle) belum masuk buku catatan.
- Belum ada: minimap, streak, tes lompat level, jadwal harian penduduk, efek suara, pengaturan suara/kecepatan di layar.
- Dari Fase 0 yang masih terbuka: anak tangga otomatis, melambat dekat NPC, skid + debu, idle variasi.

## Asumsi yang dibuat

1. **Penduduk baru ditambahkan, yang lama tidak diganti.** Jadi ada dua barista (Maya, Afwa) dan dua penjual buah (Mr. Okafor, Azwa). Ketiga percakapan roadmap pasar tetap dipegang Mr. Okafor. Kata ganti dihindari di teks karena jenis kelamin penduduk baru tidak disebutkan.
2. **Tutorial memakai percakapan Naufal** (ditandai `"tutorial": true` di `dialog.json`). Hitungan misi "x/15" tidak menyertakannya.
3. **Salinan tertanam** dibuat supaya game tetap bisa dibuka dengan klik dua kali. Konsekuensinya ada langkah sinkronisasi (lihat atas).
4. **Kamus kata ada di `dialog.json`** (bagian `words`: arti + contoh), karena buku catatan dan ulangan membutuhkannya.
5. **S hanya berarti "pelan" saat dialog/ulangan.** Di luar itu S tetap mundur. Tidak bentrok karena gerak terkunci saat dialog.
6. **Kursor dilepas saat dialog/buku/ulangan** supaya pilihan bisa diklik (berlaku jika pointer lock suatu saat aktif).
7. **Bintang:** semua natural = ★★★; tanpa jawaban kasar dan minimal separuh natural = ★★; selain itu ★. **XP:** natural 10, dipahami 5, kasar 1, +10 saat pertama kali selesai, +2 per jawaban ulangan benar.
8. **Esc di tengah percakapan tidak menyimpan apa pun** untuk percakapan itu.
9. **Ulangan maksimal 20 kata per sesi**, urutan diacak.
10. **Tanggal memakai jam lokal perangkat.** `?maju=N` di alamat (mis. `index.html?maju=1`) memajukan tanggal N hari untuk mencoba ulangan.
11. **Gambar digeser ke atas saat dialog** (setengah tinggi panel) supaya lawan bicara tidak tertutup panel.
12. Pohon di sisi timur dipindah untuk memberi tempat pasar; satu gedung barat menjadi apartemen.

## Yang perlu Anda uji di browser (Chrome/Edge di laptop)

**Belum bisa saya uji:**
- [ ] Klik dua kali `index.html`: dialog jalan? Selesaikan satu percakapan, **refresh**, progres masih ada? (localStorage pada `file://`)
- [ ] Suara: kalimat Maya terdengar otomatis? R mengulang, S jelas lebih pelan? Suara Mr. Okafor lebih berat, Maya lebih tinggi — mengganggu atau enak?
- [ ] Ekspor: file `.json` benar-benar terunduh? Impor dari file itu berhasil?
- [ ] Pointer lock di Chrome asli (masih terbuka dari Fase 0).

**Alur belajar:**
- [ ] Mainkan tutorial dari awal tanpa "Lewati". Ada langkah yang membingungkan?
- [ ] Panggil taksi di tiap halte, coba ketiga tujuan, dan turun di tengah jalan dengan E. Pandangan dari dalam taksi enak?
- [ ] Kemudikan mobil parkir: setir, rem, keluar dari tempat parkir. Mobil berhenti di tepi jalan dan di depan bangunan?
- [ ] Amati persimpangan satu menit: mobil berhenti saat merah? Ada yang saling tembus?
- [ ] Dengarkan: langkah di aspal vs ubin, pintu, bel kafe, nada benar/salah, ambience. Matikan dan nyalakan dari Pengaturan (P).
- [ ] Perpustakaan: baca kelima cerita, klik beberapa kata. Kantor: jalankan wawancara lima giliran.
- [ ] Masuk keenam tempat berinterior (pintu pasar ada di belakang kios; pintu terminal di gedung krem selatan). Benda dan labelnya masuk akal? Ada yang sulit dijangkau?
- [ ] Jalan-jalan di taman: sepuluh benda mudah ditemukan? Papan kata di samping jalan setapak terbuka?
- [ ] Masuk kafe lewat E: pudar hitamnya halus? Dekati 9 benda, tekan Dengar/F: suaranya benar dan beraksen US?
- [ ] Buka papan menu, gulir sampai kata ke-50, coba beberapa tombol Dengar.
- [ ] Bicara dengan Maya di dalam: percakapan baru terasa wajar?
- [ ] Muat ulang tab pratinjau: progres Anda (10 kata) masih ada dan tertulis "dimigrasi ke versi 2"?
- [ ] Masuk sekolah dan klinik lewat E: pudarnya halus? Interior nyaman dilihat siang dan malam? Kamera aman di dalam?
- [ ] Selesaikan misi utama dan misi kecil hari ini; cek kartu HUD dan panel J. Besok: misi berganti?
- [ ] Beli tiket ke Daniel dan coba beberapa tujuan. Tujuan terkunci benar-benar tidak muncul?
- [ ] Mulai dari nol (Hapus progres): alur A0 → A1 → A2 → B1 terasa wajar?
- [ ] Jalan dari kafe ke stasiun, terminal, dan taman. Lorong dan penyeberangan mudah ditemukan? Kamera aman di lorong?
- [ ] Masuk pelataran stasiun: pengumuman terdengar? Jawab pertanyaannya. Terasa mengganggu atau pas?
- [ ] Biarkan game berjalan beberapa menit (atau pakai `?jam=17`, `?jam=22`): perubahan cahaya halus? Malam masih nyaman? Pelanggan pagi di kafe muncul dan hilang dengan wajar?
- [ ] FPS di distrik selatan dan saat malam.
- [ ] Datangi kesembilan penduduk baru dan selesaikan percakapannya. Kalimatnya terasa natural? Kamera dialog menampilkan lawan bicara dengan jelas (cek Afwa, Jodi, Kiki)?
- [ ] Selesaikan ketiga percakapan kafe dan ketiga percakapan pasar. Ada umpan balik yang terasa salah atau terlalu keras?
- [ ] Kamera saat dialog: lawan bicara terlihat jelas di atas panel? Transisi masuk/keluar halus?
- [ ] Buka `index.html?maju=1` → ulangan terbuka otomatis? Lalu `?maju=4`, dst.
- [ ] Besoknya buka lagi tanpa `?maju`: kata kemarin muncul untuk diulang?

**Fase 0, pastikan tidak rusak:**
- [ ] Jalan, lari, berhenti masih terasa sama.
- [ ] Kamera tidak menembus dinding apartemen dan tiang/kios pasar. (Kios dan tiang tidak dihitung penghalang kamera; kalau terlihat aneh, catat.)
- [ ] Menabrak kios, tiang gerbang, peti: meluncur, tidak tersangkut.

## Untuk pengujian dari konsol

`LINGO.setDayOffset(n)` juga mengganti misi harian, `LINGO.openMissions()`, `LINGO.openTravel()`, `LINGO.setHour(jam)` (ubah waktu game), `LINGO.openAnnouncement()` (buka pengumuman), `LINGO.save` (progres), `LINGO.DLG.source` (asal konten), `LINGO.setDayOffset(n)` (majukan tanggal tanpa muat ulang), `LINGO.exportJSON()`, `LINGO.importText(teks)`.

## Sambungan Bank (setelah Fase 2d)
- `vocabnew.json` (550 kata, 50 berplace "bank") dan `dialog_seednew.json` (11 dialog, termasuk `bank_dialog_01`, Ms. Dina) dari folder Downloads disalin menjadi `vocab.json` dan `dialog_seed.json` di proyek (isinya tidak diubah; 500 kata dan 10 dialog lama identik). Salinan lama: scratchpad `vocab.old500.json`, `dialog_seed.old10.json`. `node tools/sync-dialog.js` dijalankan ulang.
- Teruji: 10 benda Bank terbaca lewat `object_anchor` (teller, safe, exchange rate board, brochure rack, ATM, passbook, deposit slip, queue ticket, armchair, security gate); papan kata menampilkan 50 kata; E masuk/keluar pintu Bank; Ms. Dina membuka `bank_dialog_01` dengan E dan selesai; tidak ada galat konsol. `dina: 'f'` ditambahkan ke `VOICE_GENDER`.
- Belum diuji ulang di sesi ini: taksi menuju Bank dari semua halte (diuji di Fase 2d sebelumnya hanya sebagian) dan kata baru di dialog Dina saat SRS.

## Fase 3f: kerangka ruko batch 1 (FreshMart, Rumah Tetangga, Noodle House)
- Tiga gedung pengisi Fase 2d diberi pintu, papan nama, dan interior (gedung tidak dipindah, 11 tempat lama tidak diubah):
  - FreshMart (`minimarket`): pintu (−15,08; −35,6) menghadap selatan ke Jalan Belakang, interior x=800.
  - Rumah Tetangga (`house`): pintu (−51,5; 6,21) menghadap barat ke Jalan Barat (pinggiran), interior x=860.
  - Noodle House (`restaurant`): pintu (22,8; −35,6) menghadap selatan ke Jalan Belakang, interior x=920.
- Tiap ruko: 10 objek dengan anchor dari PLAN 3.12–3.14. Selama kata belum ada di vocab.json, label menampilkan anchor_id dengan status "kerangka". Kalau nanti anchor itu ada di vocab.json, label otomatis memakai kata aslinya.
- Papan kata: "🔒 Coming soon — kosakata akan segera hadir" (otomatis berganti daftar kata saat vocab.json punya kata untuk tempat itu).
- NPC: Pak Roni, Bu Sari, Chef Lina. E memunculkan satu kalimat sapaan (teks dari prompt Fase 3f) sebagai toast + TTS; tanpa pilihan, tanpa misi/XP.
- Ruko tidak dimasukkan ke daftar `PLACES` (jadi tidak muncul di fast travel/taksi). Pintunya dikunci sampai level A1 (`minLevel`), sesuai PLAN.
- Perubahan kecil pada sistem lama: `speak()` menerima pembicara opsional; `updateVocab()` menerima objek kerangka; `useDoor()` memeriksa `minLevel`.
- Teruji (port 5174): masuk/keluar E ketiga ruko, kunci A0, 30 label anchor_id muncul ≤1,5 m, papan "Coming soon", sapaan ketiga NPC, label Bank tetap "ATM", fast travel tetap 10 tujuan, tanpa galat konsol.
- Belum diuji: suara sapaan benar-benar terdengar; tampilan interior dari dekat secara visual (hanya diuji lewat skrip).

## Fase 3g dan 3h: kerangka ruko batch 2 dan 3
Mekanik sama dengan Fase 3f (label anchor_id, papan "Coming soon", NPC hanya menyapa, kunci level A1, tidak masuk fast travel/taksi). Semua di gedung pengisi Fase 2d; tidak ada gedung atau tempat lama yang dipindah.
- Kantor Pos (`postoffice`, Pak Yusuf): pintu (−29; −35,6) menghadap selatan, Jalan Belakang (pusat). Interior x=980.
- Salon Fresh Cut (`salon`, Kak Rima): pintu (−51,5; 17,46) menghadap barat, Jalan Barat (perumahan, sebelah Rumah Tetangga). Interior x=1040.
- Hotel City Inn (`hotel`, Mr. James): pintu (45,5; 23,4) menghadap selatan ke Jalan Tenggara (sisi timur, ± 27 m dari Bank). Interior x=1100.
- Bengkel & SPBU Quick Fix (`garage`, Mas Budi): pintu (−55,4; −38,5) menghadap barat ke Jalan Barat (jalur utama mobil, pinggiran). Pompa bensin di dalam dekat kaca depan. Interior x=1160.
- Bioskop Star Cinema (`cinema`, Dina, kasir tiket): pintu (38,66; −25) menghadap utara ke Jalan Belakang (timur pusat, dekat Skyline Tower). Interior x=1220. Id NPC `dina_cinema`, berbeda dari Ms. Dina di Bank.
- Iron Gym (`gym`, Coach Ari): pintu (−51,5; −18,97) menghadap barat, Jalan Barat (perumahan). Interior x=1280.
- `buildRuko()` sekarang juga mendukung pintu menghadap utara (dipakai bioskop).
- Teruji (port 5174): kesembilan ruko masuk/keluar dengan E, 90/90 label anchor_id muncul ≤1,5 m, 9 papan "Coming soon", 9 sapaan; label Bank tetap kata asli; tanpa galat konsol. Draw call di lapangan ± 512.
- Catatan: anchor ruko ada di PLAN_2.md (bagian 3.12–3.20); PLAN.md di folder proyek masih versi lama tanpa ruko.
- Belum diuji: suara sapaan terdengar; tampilan interior dilihat langsung oleh pemain.

## Integrasi vocab 1000 kata dan dialog ruko
- Berkas `vocab.json` di folder proyek sebelumnya masih versi 550 kata. Versi 1000 kata ada di `vocabruko.json`, jadi isinya disalin menjadi `vocab.json` tanpa diubah (550 entri lama identik). Salinan 550 kata disimpan di scratchpad `vocab.550.json`. `vocabruko.json` dibiarkan.
- Vocab dimuat dengan `fetch('vocab.json')` dan cadangan tertanam `#vocabFallback`; `node tools/sync-dialog.js` menanam ulang 1000 kata. Field yang dikenali tetap sama (id, place, word, pos, meaning_id, example_en, example_id, level, type, object_anchor).
- `dialog_ruko.json` dimuat di sumber yang sama dengan `dialog_seed.json` (`SEED.list` = 11 + 9 = 20), dengan cadangan tertanam baru `#rukoFallback`; `tools/sync-dialog.js` ikut menanamnya. Ke-9 dialog ruko **belum ditawarkan** ke pemain: NPC ruko masih hanya menyapa. Field `accept` belum dipakai.
- Semua 75 `new_words` di 9 dialog ruko ada di vocab.json dan sesuai tempatnya. Tidak ada yang hilang.
- Kunci internal 3 ruko disamakan dengan slug `place` di vocab.json: `minimarket` → `minimart`, `house` → `neighbor_house`, `postoffice` → `post_office` (koordinat dan gedung tidak berubah).
- Akibatnya, sesuai PLAN ("Coming soon sampai vocab diisi"), 90 label ruko kini menampilkan kata asli dan papan kata 9 ruko menampilkan 50 kata, bukan "Coming soon".
- Teruji (port 5174): 1000 kata (50 × 20 tempat), 20 dialog, papan 20 tempat masing-masing 50 kata, dialog lama Maya, Ms. Dina, Jodi, Mr. Okafor selesai; sapaan Pak Roni tetap; tanpa galat konsol.
- **Dialog ruko diaktifkan (atas permintaan):** ke-9 dialog `dialog_ruko.json` kini didaftarkan ke NPC-nya (Pak Roni, Bu Sari, Chef Lina, Pak Yusuf, Kak Rima, Mr. James, Mas Budi, Dina, Coach Ari). E membuka dialog 3 giliran dengan pilihan best/ok/rude; sapaan satu kalimat hanya dipakai kalau dialognya gagal dimuat. Field `accept` tetap belum dipakai (menunggu Fase 3e suara).
  - Dialog ruko memberi XP dan mencatat `new_words` seperti dialog lain, tetapi tidak dipakai untuk naik level dan tidak dipilih sebagai misi utama harian (tempat ruko tidak ada di daftar `PLACES`).
  - Jumlah percakapan di HUD/misi bertambah 9.
  - Teruji (port 5174): 9 dialog dibuka dengan E dan selesai 3 giliran, dialog bisa diulang, level tidak berubah, tanpa galat konsol.


## Fase 3e: jawab dengan suara (Tahap 1)
Berkas `prompts/fase-3e-suara.md` tidak ada di proyek maupun Downloads. Atas persetujuan pemilik proyek, fase ini dibangun dari satu baris di PLAN ("tombol Bicara, SpeechRecognition, field accept di dialog"). Asumsi ditandai di bawah.

**Yang ditambahkan**
- Tombol **Bicara** (tombol `B`) di panel dialog, di samping Ulangi dan Pelan. Aktif hanya saat pemain harus memilih jawaban.
- Tekan B → game mendengarkan satu kalimat (SpeechRecognition bawaan Chrome/Edge, bahasa mengikuti setelan aksen US/UK). Suara NPC dihentikan dulu supaya tidak ikut terdengar mikrofon. Tekan B lagi untuk berhenti mendengarkan.
- Ucapan dicocokkan dengan teks tiap pilihan dan daftar `accept` pilihan itu (huruf kecil, tanpa tanda baca). Cocok → pilihan itu dipilih persis seperti diklik (penilaian, umpan balik, XP sama). Baris "Terdengar: …" menampilkan apa yang didengar.
- Tidak cocok → tidak ada penalti; pemain bisa menekan B lagi atau tetap memilih dengan 1–3 / klik. Pilihan klik tidak dihilangkan.
- Field `accept` sekarang dibawa dari `dialog_ruko.json` (54 pilihan best/ok). Dialog lama tanpa `accept` tetap bisa dijawab dengan suara: yang dicocokkan teks pilihannya.

**Asumsi (karena prompt tidak ada)**
- Ambang kemiripan 0,75 per kata (satu kata meleset dari empat masih diterima); kalau dua pilihan sama miripnya, tidak ada yang dipilih. Bisa diubah di `voice.threshold`.
- Pilihan "rude" juga bisa terpilih kalau kalimatnya diucapkan persis (tidak punya `accept`, hanya teksnya).
- Tidak ada setelan baru dan skema simpan tidak berubah.
- Pilihan diam ("...") di 9 dialog seed tidak bisa diucapkan; hanya bisa diklik.

**Teruji (port 5174, lewat skrip yang menyuapkan teks ke pencocok, bukan mikrofon)**
- 601 dari 610 frasa (semua teks pilihan + semua `accept` di 57 dialog) terpilih ke pilihan yang benar; 9 sisanya pilihan "..." di atas.
- Kalimat tak berhubungan → tidak ada yang dipilih, dialog tetap di giliran yang sama.
- Varian `accept` ("where is the milk") → pilihan best; huruf besar dan tanda baca diabaikan; kalimat dengan satu kata tambahan masih cocok.
- Tombol mati saat umpan balik dan ringkasan; angka 1–3 dan klik tetap jalan; tanpa galat konsol.
- Mikrofon ditolak → muncul pesan "Mikrofon tidak diizinkan…" dan dialog tetap bisa dilanjutkan dengan klik.

**Belum bisa diuji**
- Pengenalan suara sungguhan. Panel browser bawaan memblokir mikrofon, jadi belum pernah ada ucapan nyata yang dikenali di depan saya. Perlu dicoba di Chrome/Edge laptop: izin mikrofon, ketepatan pengenalan untuk aksen Indonesia, dan apakah ambang 0,75 terasa pas.
- Pengenalan suara Chrome butuh internet; perilaku saat offline hanya ditangani lewat pesan galat, belum dilihat langsung.
- Firefox dan Safari: tombol Bicara mati dengan keterangan "tidak tersedia" (belum dilihat langsung).

## Fase peta dan taksi ke semua tempat
- Peta (M) + minimap pojok kanan bawah (Shift+M sembunyikan/tampilkan); taksi kini mengantar ke semua 20 tempat dari halte mana pun.
- Rincian: satu daftar `CITY_PLACES` (11 tempat + 9 ruko, koordinat diambil dari pintu/titik tiba yang sudah ada) dipakai peta dan taksi. Taksi mencari rute di jaringan jalan (garis tengah + lajur kanan), boleh putar balik di awal kalau jauh lebih pendek, dan menurunkan pemain 1,4 m di depan pintu tujuan. Daftar tujuan diurutkan dari yang terdekat, dengan jarak (± m) dan ongkos; pilih dengan 1–9 atau ↑ ↓ Enter.
- Save naik ke versi 4: `world.visited` (tempat yang sudah dikunjungi) dan `settings.minimap`. Migrasi v3 → v4 menyimpan salinan `lingo-district-save-v3-backup`; tempat dengan percakapan selesai otomatis dianggap sudah dikunjungi.
- Teruji (port 5174): 76/76 perjalanan (4 halte × 19 tujuan) tiba dan pintu tujuan langsung menawarkan "masuk" (taman tidak punya pintu); M buka/tutup, zoom, geser; Shift+M; migrasi save v3; tanpa galat konsol.
- Belum diuji: tampilan peta penuh di layar laptop normal (panel uji hanya ± 800×365 px, nama ikon bisa bertumpuk saat belum diperbesar); ikon emoji bergantung font emoji sistem.

## Fase NPC pilot: percakapan berganti dan hubungan (Ai, Naufal, Jodi)
- **Mesin dialog NPC pilot:** `npc_profiles.json` dan `npc_pilot_dialog.json` dimuat seperti `dialog_seed.json` (fetch + salinan tertanam `#npcProfilesFallback`, `#npcPilotFallback`; `tools/sync-dialog.js` ikut menanamnya). Untuk Ai, Naufal, Jodi: belum kenal → dialog `intro` (Jodi: `apartment_dialog_01` dari dialog_seed.json); sudah kenal → acak dari dialog `once` yang belum selesai, `minRelasi` terpenuhi, dan `after` sudah selesai; tidak ada yang cocok → satu sapaan dari `relasi_sapaan` (rendah 0–1, sedang 2, akrab 3–5) tanpa pilihan, tidak memberi XP. Pilihan acak tetap sama sampai dialog itu selesai (supaya misi harian bisa dipenuhi).
- Dialog lama ketiga NPC (`apartment_ai_01`, `apartment_naufal_01`, `apartment_jodi_01`) tetap disimpan tetapi tidak dipilih lagi dan tidak dihitung di jumlah percakapan. `naufal_intro` menggantikan obrolan Naufal sebagai langkah tutorial. Dialog pilot berstatus tempat `apartment`, jadi tetap dihitung untuk naik level A2. `accept` belum dipakai.
- **Aturan relasi (per percakapan selesai):** best ≥ 2 → +1; rude ≥ 2 → −1; selain itu tetap; batas 0–5. Lalu `dialog_id` masuk `done`, `visits` +1, dan `met = true` setelah intro. Sapaan juga menambah `visits`. Ringkasan dialog menulis "Hubungan … naik/turun (n/5)".
- **Save versi 5:** `npcState[npc_id] = { met, visits, done, relasi }`. Migrasi v4 → v5 mengisi nilai awal dan menyimpan salinan `lingo-district-save-v4-backup`; data lain tidak diubah.
- Teruji (port 5174, lewat E sungguhan, skrip memilih jawaban): Ai intro → food → weekend → plants → deep (relasi 1→5), lalu sapaan akrab tanpa pilihan; Naufal relasi 2 → 0 dengan dua jawaban rude, lalu sapaan rendah; Jodi `apartment_dialog_01` → `jodi_rules` → `jodi_lobby`; npcState sama setelah muat ulang; save v4 dimigrasi ke v5 dengan npcState awal; tanpa galat konsol.
- **Masalah isi (dilaporkan, tidak diubah):** kalau pemain menjawab biasa/kasar sehingga relasi tetap 0, Jodi tidak punya topik yang terbuka (`jodi_lobby` dan `jodi_rules` butuh relasi 1), begitu pula `ai_plants`/`ai_weekend` dan `naufal_quiet`/`naufal_song` setelah topik pertama. Pemain lalu hanya mendapat sapaan dan tidak ada cara menaikkan relasi.
- Belum diuji: langsung di Chrome laptop dengan tangan (uji di panel bawaan lewat skrip).
- **Aturan tambahan supaya pemain tidak terkunci (pilihan pemilik proyek: B + A):**
  - *B, ulang topik:* kalau masih ada topik yang belum selesai tetapi semuanya terkunci (relasi kurang), E menawarkan ulang dialog yang sudah selesai dengan bintang paling sedikit, dengan toast "Mengulang … — jawab dengan baik untuk memperbaiki hubungan". Aturan relasi sama (best ≥ 2 → +1, rude ≥ 2 → −1). Sapaan hanya muncul kalau semua topik benar-benar selesai.
  - *A, sering bertemu:* selama terkunci, menekan E pada NPC itu di hari kalender yang berbeda dihitung "ketemu"; setiap 3 kali, relasi +1 (hanya sampai syarat topik terkunci terdekat), dengan toast "Kamu sering menyapa …".
  - `npcState` mendapat dua kolom tambahan opsional: `temu` (0–2) dan `hariTemu` (tanggal). Save v5 lama tanpa kolom itu tetap terbaca (nilai awal 0 / kosong), jadi versi save tidak dinaikkan.
  - Teruji (port 5174, hari dipalsukan lewat `hariTemu`): Jodi dijawab "ok" → relasi 0 → dua kali ulang perkenalan → hari ketiga relasi naik ke 1 → `jodi_lobby` terbuka; Naufal terkunci di relasi 0 → ulang perkenalan dengan jawaban best → relasi 1 → `naufal_quiet` terbuka; Ai yang semua topiknya selesai tetap mendapat sapaan; tanpa galat konsol.

## NPC sesi 1: Maya, Jordan, Rina, Mr. Whitfield, Ms. Dina
- `npc_sesi1_profiles.json` (5 profil) dan `npc_sesi1_dialog.json` (20 dialog) dimuat oleh pemuat NPC pilot yang sama, sebagai sumber kedua (salinan tertanam `#npcSesi1ProfilesFallback`, `#npcSesi1DialogFallback`; `tools/sync-dialog.js` ikut menanamnya). Aturan intro/topik/relasi/sapaan dan aturan B + A tidak diubah. Berkas pilot Ai/Naufal/Jodi tidak diubah.
- Penyesuaian pemuat (tanpa mengubah data): profil `mr_whitfield` dan `ms_dina` dicocokkan ke NPC game `whitfield` dan `dina` lewat nama; `npcState` memakai id NPC game. Tempat tiap dialog diambil dari `place` kata `new_words`-nya (cafe, library, office, bank), jadi dialog perpustakaan tetap dihitung untuk naik ke C1. Sebelumnya pemuat memasang semua dialog pilot ke `apartment`.
- Penempatan: Maya, Jordan, Mr. Whitfield, Ms. Dina di posisi lama. **Rina baru** di ruang baca perpustakaan (x−4,7; z 1,5 dari pusat ruang), di sisi barat meja baca; Jordan tidak bergeser.
- Semua 20 dialog dan 95 `new_words` cocok dengan vocab.json dan tempat NPC-nya; tidak ada dialog_id yang bertabrakan.
- **Akibat aturan pilot (dilaporkan):** dialog lama kelima NPC tidak dipilih lagi, termasuk `office_interview_01` (simulasi wawancara Fase 3a) dan lima dialog Jordan dari Fase 3a. Datanya tetap ada. `maya_loyalty` hanya punya 2 giliran; aturan relasi tetap jalan (best ≥ 2 dari 2).
- Teruji (port 5174, lewat E, skrip memilih jawaban): intro tiap NPC muncul sekali; topik muncul sesuai relasi dan tidak berulang; setelah topik habis muncul sapaan; Rina dengan jawaban "ok" tetap relasi 0, `rina_comprehension` (butuh 1) tidak muncul dan aturan B mengulang `rina_magazine`; `npcState` delapan NPC sama setelah muat ulang; tanpa galat konsol.
- **Simulasi wawancara dipertahankan (keputusan pemilik proyek):** `office_interview_01` kini topik tambahan Mr. Whitfield lewat `PILOT_EXTRA` di index.html: terbuka setelah `whitfield_intro` (relasi minimal 0) dan boleh diulang untuk latihan (`once: false`). Aturan relasi sama. Karena selalu tersedia, Mr. Whitfield tidak pernah sampai ke sapaan; setelah topik lain habis, E selalu membuka wawancara. Lima dialog lama Jordan tetap tidak dipakai.
  - Teruji (port 5174): sebelum perkenalan yang muncul `whitfield_intro`; sesudahnya wawancara (5 giliran) muncul bergantian dengan topik lain, bisa diulang, relasi naik sampai 5; tanpa galat konsol.

## NPC sesi 2 + 3: restoran/ruko dan Pasar Harbor Market
- `npc_sesi2_*` dan `npc_sesi3_*` (10 profil, 40 dialog) dimuat sebagai sumber ketiga dan keempat pemuat NPC pilot, dengan salinan tertanam `#npcSesi2/3ProfilesFallback`, `#npcSesi2/3DialogFallback` (ikut `tools/sync-dialog.js`). Mesin dan aturan relasi tidak diubah. Total sekarang 18 NPC memakai mesin pilot.
- Semua 40 dialog dan `new_words`-nya ada di vocab.json dan sesuai tempatnya (restaurant, minimart, cinema, hotel, market); tidak ada `dialog_id` bertabrakan. Judul topik kini diambil dari bagian terakhir `dialog_id` (supaya `dina_cinema_intro` terbaca "Perkenalan").
- Id profil dicocokkan ke NPC game: `chef_lina` → `lina`, `pak_roni` → `roni`, `mr_james` → `james`, `mr_okafor` → `okafor` (lewat nama); `dina_cinema` sama persis, jadi tidak tertukar dengan Ms. Dina (`dina`, bank).
- Penempatan sesi 2: Chef Lina, Pak Roni, Dina, Mr. James di posisi lama. **Bagas baru**, pelayan di Noodle House (x+3,6; z 0,6), 4,1 m dari Chef Lina. Label peran Chef Lina diganti "Koki kepala" dan Pak Roni "Pemilik minimart" sesuai kartu profil.
- Penempatan sesi 3: Mr. Okafor tetap di kios buah luar. Di dalam pasar: Ojak di konter ikan, Adam di peti sayur, Hayat di kios kecil (`stall_01`), Kiki di rak pakaian. Tidak ada kios baru; jarak antar-NPC pasar minimal 3,6 m.
- **Perubahan posisi yang perlu diketahui:** Kiki sebelumnya duduk di Kafe (pelanggan, dengan buku). Prompt menyebut "kios pakaian, posisi yang sudah ada", tetapi posisi itu tidak ada; Kiki dipindah ke rak pakaian sesuai PLAN ("Kiki pindah ke Pasar", "kafe hanya Maya"). Ojak, Hayat (dulu di kios luar z 4 dan z 14) dan Adam (dulu pembeli) kini di dalam pasar, jadi dua kios luar itu kosong. Azwa masih di kios luar z 18,8, dan Afwa masih di gerobak kopi dekat kafe, padahal PLAN menyebut keduanya di Taman; tidak diubah karena di luar tugas ini.
- Dialog lama 10 NPC ini tidak dipilih lagi (aturan pilot), termasuk 4 dialog ruko di `dialog_ruko.json` (Pak Roni, Chef Lina, Dina, Mr. James). Datanya tetap ada.
- Teruji (port 5174, lewat E, skrip memilih jawaban): intro tiap NPC muncul sekali; topik sesuai relasi, tidak berulang; sapaan setelah topik habis; Dina bioskop dan Ms. Dina bank punya status terpisah; `npcState` 18 NPC sama setelah muat ulang; tanpa galat konsol.

## NPC sesi 4 + 5: sekolah, klinik, taman, stasiun, terminal, taksi, ruko
- `npc_sesi4_*` (6 profil, 23 dialog) dan `npc_sesi5_*` (8 profil, 30 dialog) dimuat sebagai sumber kelima dan keenam pemuat NPC pilot (salinan tertanam `#npcSesi4/5…Fallback`, ikut `tools/sync-dialog.js`). Mesin dan aturan relasi tidak diubah. Total: 32 NPC dan 130 percakapan di mesin pilot.
- Semua 53 dialog dan `new_words`-nya cocok dengan vocab.json dan tempatnya (Pak Hadi: station/terminal; `hadi_deep` tanpa kata baru); tidak ada `dialog_id` bertabrakan.
- Perbaikan pemuat: nama profil kini dicocokkan tanpa membedakan huruf besar ("Dr. Brian" = NPC "dr. Brian"), dan dialog dipasang memakai nama NPC di game. Sebelumnya ketiga dialog dr. Brian terlewat diam-diam.
- Penempatan: Ms. Nita, Tria, dr. Brian, Sam, Daniel, Ms. Reyes, Pak Yusuf, Kak Rima, Mas Budi, Coach Ari, Bu Sari tetap di posisi lama. **Afwa** pindah dari gerobak kopi dekat kafe ke Taman, dekat rak sepeda (−16,0; 49,0). **Azwa** pindah dari kios buah luar pasar ke Taman, dekat meja piknik (−27,4; 49,8). Jarak ke Sam 6,4 dan 6,7 m; Tria–dr. Brian 8,8 m; Daniel dan Ms. Reyes tidak punya NPC lain dalam 2,5 m. Kios luar pasar z 18,8 kini kosong.
- **Pak Hadi:** dialog `hadi_*` hanya di taksi. Setelah memilih tujuan: kalau ada topik, dialognya diputar lalu taksi berangkat; kalau tidak, satu sapaan sebagai toast lalu langsung berangkat. Tempat dialognya `terminal` (sama dengan dialog taksi lama). E pada Pak Hadi di luar taksi tidak membuka dialog. `taxi_hadi_01` tidak dipakai lagi.
- **Fast travel dijaga:** `station_ticket_01` (loket tiket Daniel) dipertahankan sebagai topik yang bisa diulang setelah `daniel_intro`, lewat `PILOT_EXTRA`. Setelah topik Daniel habis, E selalu membuka tiket, mirip perilaku lama. Bedanya, pertemuan pertama dengan Daniel kini perkenalan dulu, belum tiket.
- **Tidak dipakai lagi (data tetap ada):** dialog lama 14 NPC ini, termasuk `clinic_dialog_01` "Tria & dr. Brian" (seed), 3 dialog lama dr. Brian, 4 dialog Ms. Nita, `cafe_afwa_01`, `market_azwa_01`, `station_schedule_01`, dua dialog Ms. Reyes, dua dialog Sam, dan 5 dialog ruko (Pak Yusuf, Kak Rima, Mas Budi, Coach Ari, Bu Sari).
- Teruji (port 5174, lewat E; skrip memilih jawaban): intro tiap NPC sekali; topik sesuai relasi, tidak berulang (topik yang terkunci memicu aturan B, misalnya `sari_intro` dan `brian_intro` diulang sebelum topik `deep`); sapaan setelah topik habis; Daniel membuka fast travel; 5 perjalanan taksi memutar `hadi_intro` → `hadi_route` → ulang → `hadi_deep` → sapaan, semua tiba; `npcState` 32 NPC sama setelah muat ulang; tanpa galat konsol.

## Dialog tambahan Naufal (35) dan validator NPC
- **Validator baru:** `node tools/check-npc.js` memeriksa semua berkas NPC pilot (`npc_profiles.json` + `npc_pilot_dialog.json`, dan `npc_sesiN_*`): dialog_id unik; npc ada di profil; 3 pilihan best/ok/rude per node; next valid (node yang ada atau `end`); `accept` ada untuk best dan ok; `new_words` ada di vocab.json (untuk Ai/Naufal/Jodi harus `apartment`); `requires.after` dan `dialog_ids`/`intro_dialog_id` di kartu profil menunjuk dialog yang ada (termasuk `dialog_seed.json`). Keluar dengan kode 1 kalau ada masalah.
- `npc_naufal_tambahan_dialog.json` (35 dialog: 27 topic, 8 deep) ditambahkan di akhir `npc_pilot_dialog.json` tanpa menulis ulang baris lama: 14 → 49 dialog. Kartu `naufal` di `npc_profiles.json` diganti dengan `npc_naufal_profile_baru.json` (40 `dialog_ids`); kartu Ai dan Jodi tidak berubah. Salinan lama di scratchpad (`npc_pilot_dialog.pre-naufal.json`, `npc_profiles.pre-naufal.json`). `tools/sync-dialog.js` dijalankan ulang.
- Validasi: semua lolos (165 dialog di 6 pasang berkas).
- Tampilan: topik tanpa judul di `PILOT_TITLE` kini berjudul "Obrolan" (topic) atau "Obrolan akrab" (deep), bukan potongan id.
- Teruji (port 5174): Naufal memuat 40 dialog; 10 kali E memutar 10 dialog berbeda dengan relasi naik sampai 5; perkenalan Naufal tetap langkah tutorial; tidak ada peringatan pemuat atau galat konsol.

## Cerita pendek 6–8 (tanpa soal)
- `cerita_pendek_baru.json` ditambahkan ke `content/reading.json` sebagai cerita 6–8 (5 → 8), tanpa mengubah teks, level, atau urutan cerita 1–5: "The Farthest Place" (B1 akhir), "How Well Do You Know Your Country?" (B2 awal), "Two Bills" (B2 akhir). Pemetaan: `story_id` → `id`, `judul_en` → `title_en`, `subjudul_id` → `title_id`, `teks_en` dipecah per baris kosong menjadi `text` (6, 8, 6 paragraf), `place: "library"` (panel ada di perpustakaan), `questions: []`; `sumber` disimpan apa adanya. Salinan lama di scratchpad `reading.pre-cerita.json`.
- **Cerita tanpa soal (atas persetujuan pemilik proyek):** setelah teks muncul tombol "Selesai membaca · Enter" yang mencatat cerita sebagai dibaca (`plays` +1, +5 XP pertama kali, tanpa bintang). Daftar menampilkan "dibaca N×" tanpa bintang untuk cerita ini. Cerita 1–5 tetap: soal, bintang, dan penghitung tidak berubah.
- `tools/check-reading.js`: cerita tanpa soal dilaporkan sebagai bacaan bebas; kata di luar daftar kata library hanya dicatat sebagai info (72, 103, 88 kata), bukan masalah. Cerita 1–5 tetap diperiksa seperti sebelumnya.
- Teruji (port 5174): panel menampilkan 8 cerita; angka 6, 7, 8 dan klik membuka cerita dengan judul, level, subjudul, dan paragraf yang benar; "Selesai membaca" mencatat dibaca; cerita 1 masih ke "Pertanyaan 1 dari 3"; daftar bisa digulir sampai cerita 8 (tidak terpotong); Esc kembali ke daftar lalu menutup panel; tanpa galat konsol.

## Sistem lalu lintas (traffic.js)
- **Berkas:** `traffic.js` (modul terpisah, tanpa Three.js, dimuat `index.html` lewat `<script src>` supaya tetap jalan di file://) dan `tools/test-traffic.js` (uji tanpa browser; membaca jaringan jalan RN/RE langsung dari `index.html`). Kalau `traffic.js` tidak ada, game tetap jalan tanpa mobil NPC. Rute `LOOPS` lama tidak dipakai lagi.
- **Lajur:** tiap ruas dua lajur, satu per arah, lalu lintas kanan; 32 lajur di 16 ruas. Mobil NPC (12) memilih arah secara acak di tiap simpul. Tiga jalur servis sempit di dalam lapangan (penghubung selatan, jalur lapangan, depan Skyline Tower) tidak dipakai mobil NPC dan tidak dilebarkan, karena melebarkannya menabrak pohon, tiang pasar, dan benda lapangan. Gerbang timur dilebarkan 5 → 6,2 m.
- **Antre dan tabrakan:** mobil mengikuti benda pertama di jalur yang akan dilewatinya (lajur, tikungan, lajur berikut) dengan jarak bumper 1,4 m. Tabrakan = dua lingkaran badan tumpang tindih; berlaku juga terhadap taksi dan mobil pemain.
- **Pembebasan macet:** berhenti > 6 dtk di belakang penghalang yang diam → menyalip lewat lajur lawan kalau kosong 46 m ke depan; > 18 dtk tanpa bisa menyalip, atau > 22 dtk terkunci di persimpangan → memudar dan muncul di titik aman. Tabrakan → diam 3 dtk, memudar 0,6 dtk, muncul di titik aman terdekat di lajurnya (bebas 7,5 m), memudar masuk 0,6 dtk. Menunggu lampu merah dan parkir tidak dihitung macet.
- **Lampu dan persimpangan:** 4 persimpangan baru berlampu (Barat×Belakang, Utara×Tengah, Belakang×Tengah, Timur×Belakang), bergantian per sumbu (siklus 24 dtk); persimpangan lama Jalan Stasiun tetap memakai `SIG`. Masuk hanya kalau hijau, jalur keluar kosong, dan tidak ada mobil dari arah lain di dalam kotak; belok kiri menunggu arah lawan. Taksi ikut berhenti di lampu baru lewat `TRAFFIC.stopAhead`.
- **Parkir ruko:** 4 kantong di luar lajur utama (3,35 m dari tengah lajur): FreshMart dan Noodle House di sisi selatan Jalan Belakang (seberang ruko), City Inn di Jalan Timur, Fresh Cut di Jalan Barat. Masuk di hulu, keluar di hilir, 3 slot + 1–2 tempat tunggu. Parkir berbentuk antrean searah: mobil terdepan keluar dulu. Penuh → mobil lewat saja. Kantong juga bisa dimasuki mobil pemain dan tampil di peta. Delapan pohon di z −25,2 dibuang dan satu jalur pejalan kaki dipindah ke trotoar utara.
- **Hasil uji** (`node tools/test-traffic.js`, semua lolos; A–C diulang di browser port 5174 dengan hasil sama):
  - A. Dua mobil ditabrakkan: terdeteksi, pulih 4,1 dtk, keduanya jalan lagi; tabrakan di dalam persimpangan juga pulih.
  - B. Lima mobil di lampu merah, dua lajur: semua berhenti di garis henti, jarak 6,0 m, setelah hijau lewat dalam 6,6 dtk tanpa tabrakan; hijau tetapi jalur keluar penuh → menunggu di garis.
  - C. Parkir penuh: 2 mobil menunggu di kantong, 3 berikutnya batal parkir dan lewat pada 7 m/dtk, tidak ada yang berhenti di lajur utama.
  - D. Macet biasa: menyalip setelah ± 6 dtk; lajur lawan penuh → dipindah setelah 18 dtk.
  - E. 12 mobil × 20 menit × 3: 0 tabrakan, berhenti tanpa alasan paling lama 9,1 dtk, tidak pernah keluar lajur.
  - Browser: 4 menit berjalan tanpa tabrakan dan tanpa galat konsol; 5 perjalanan taksi tiba dan berhenti di lampu baru.
- **Belum terpecahkan / belum diuji:** taksi dan mobil pemain tidak ikut aturan kotak persimpangan, jadi mobil NPC sesekali tersenggol taksi (terjadi 1 kali dalam 5 perjalanan; mobil itu pulih sendiri ± 4 dtk). Mobil yang menyalip memakai lajur lawan tanpa sein. Tampilan (lampu satu mata, garis slot) sederhana. Belum dilihat langsung lewat mata pemain di laptop; FPS belum diukur (± 970 draw call di lapangan).

## Bram's Money Corner (Harbor Market) — NPC baru, ditambahkan lewat chat 16 Nov 2026
- **PLAN.md diperbarui** (lewat chat, atas persetujuan pemilik proyek): Bram ditambahkan ke daftar NPC Pasar (bagian 2) dan ke 3.3 Pasar Harbor Market sebagai "Bram's Money Corner". Dicatat eksplisit bahwa ini pengecualian dari alur normal ("edit PLAN.md dulu baru minta model mengerjakan").
- **NPC Bram** dipasang di interior Harbor Market yang sudah ada (bukan tempat baru), di pojok kosong x+2.0/z+2.0 dari pusat ruangan: meja kecil, kursi, koin dekorasi, dan papan nama. Jarak ke NPC/benda pasar lain ≥ 2 m (Ojak, Adam, meja timbang, keranjang).
- **Bukan NPC pilot dan bukan mesin dialog pilihan/rating:** E pada Bram membuka panel baru `#bram` (pola sama dengan panel "Cerita pendek"): daftar 50 topik (D01–D50) → klik satu → tampil 4 baris percakapan dua bahasa (Anda/Bram) dari `bram_dialogues.json` lewat `bram-dialog-loader.js`. Tidak ada pilihan jawaban, rating, XP, atau kata baru ke vocab.json/buku catatan — sesuai permintaan awal ("loader sederhana... menampilkan dialog per id").
- `bram-dialog-loader.js` dimuat lewat `<script src>` (seperti `traffic.js`), sebelum skrip modul utama.
- Teruji (port 5174): Bram terjangkau dan dikenali `activeNpc`; E membuka panel berisi 50 topik; memilih topik (diuji D42) menampilkan judul, bab, dan 4 baris dua bahasa yang benar; "Daftar topik" dan Esc mengembalikan ke daftar; Esc dari daftar menutup panel; tampilan visual pojok meja tidak bertumpuk dengan NPC/benda lain; tanpa galat konsol.
- Belum diuji: suara/TTS untuk baris Bram (panel ini tidak memanggil `speak()`, jadi tidak ada audio — sesuai cakupan "loader sederhana" yang diminta); belum ada ikon Bram di peta (`PLACE_ICON`/`CITY_PLACES` tidak diubah, karena Bram adalah NPC di dalam Harbor Market yang sudah ada, bukan tempat baru).

## Perbaikan: dialog Bram tidak muncul saat dibuka lewat file://
Pemilik proyek melaporkan toast "Dialog Bram belum termuat" saat `index.html` dibuka langsung di Edge (`file://...`). Penyebabnya: `bram_dialogues.json` belum punya salinan tertanam seperti data lain di game ini, padahal browser memblokir `fetch()` file lokal pada `file://`.
- Ditambahkan `<script type="application/json" id="bramDialoguesFallback">` dan didaftarkan ke `tools/sync-dialog.js` (sekarang menanam 200 baris dialog Bram, sama seperti vocab.json/dialog_seed.json/dst). `bram-dialog-loader.js` memang sudah ditulis untuk memakai fallback ini sejak awal, hanya belum ada isinya.
- **Penting kalau `bram_dialogues.json` diedit lagi:** jalankan `node tools/sync-dialog.js` supaya salinan tertanam ikut berubah, baru dites.
- Teruji (port 5174): `BramDialogLoader.load()` ke URL yang sengaja salah tetap berhasil memuat 50 dialog dari salinan tertanam; lewat server biasa (fetch asli) maupun lewat fallback, panel Bram membuka 50 topik dan menampilkan isi D01 dengan benar.

## Perbaikan: Bram dibuat interaktif seperti NPC lain (bukan panel baca teks)
Pemilik proyek minta Bram bisa "tanya jawab" lewat panel yang sama seperti Ojak dkk (giliran, tombol pilihan, R/S/B dengar), bukan menampilkan 4 baris sekaligus di satu layar.
- Tekan E pada Bram masih membuka daftar 50 topik (tidak berubah). Memilih satu topik sekarang membuka **panel dialog #dlg yang sama dipakai semua NPC lain** (`buildBramConv()` + `openBramTopic()`), bukan panel teks `#bram` lagi: setiap baris dari `bram_dialogues.json` jadi satu giliran, dengan satu tombol untuk melanjutkan (naskah Bram tidak bercabang, jadi tidak ada pilihan benar/salah seperti NPC lain; teks pilihannya hanya label UI "Dengarkan jawaban Bram" / "Lanjutkan", bukan dialog baru). Header giliran bergonta-ganti "Anda" / "Bram · Financial coach" sesuai siapa yang bicara (lewat field baru `node.who`, satu baris tambahan di `renderNode()`, aman untuk NPC lain karena baru dipakai kalau `node.who` ada).
- Topik yang sudah dibaca tuntas tercatat di `save.missions["D01"..."D50"]` (3 bintang, +40 XP) seperti NPC lain; keluar lewat Esc di tengah percakapan tidak menyimpan progres (sama seperti NPC lain). Tidak menambah kata ke vocab.json atau buku catatan (`new_words: []`), sesuai cakupan tugas integrasi data.
- Teruji (port 5174): D01 dan D25 dibuka dari daftar, keempat giliran tampil benar (urutan, isi, label "Anda"/"Bram"), tombol lanjut dan R/S/B berfungsi, D01 diselesaikan sampai ringkasan (3 bintang, tersimpan), D25 dibatalkan dengan Esc (tidak tersimpan), daftar 50 topik tetap bisa dibuka lagi; tanpa galat konsol.

## Dialog Bram diganti dengan versi interaktif asli (best/ok/poor dari pemilik proyek)
Pemilik proyek mengunggah 10 berkas `dialog bram/dialog-01-05.json` … `dialog-46-50.json`: Bram bicara dulu tiap giliran, pemain pilih 1 dari 3 jawaban (kualitas best/ok/poor), dan Bram membalas berbeda-beda sesuai pilihan — persis format NPC lain, bukan naskah linear seperti sebelumnya.
- **Digabung** jadi `bram_dialogue_game.json` (50 dialog, D01–D50, urutan dan isi tidak diubah) lewat skrip sekali pakai; 10 berkas sumber di `dialog bram/` dibiarkan apa adanya.
- **`tools/check-bram.js` diperluas**: memvalidasi juga berkas baru ini (50 dialog unik, masing-masing persis 3 giliran, tiap giliran persis 3 pilihan dengan satu each best/ok/poor, baris Bram dan balasan lengkap dua bahasa). Hasil: **semua lolos**.
- **Salinan tertanam** ditambahkan (`#bramGameFallback`) dan didaftarkan ke `tools/sync-dialog.js`, sama seperti data lain.
- **Mesin dialog:** `buildBramConv()` ditulis ulang total untuk memakai `bram_dialogue_game.json`, dan sekarang betul-betul memakai mesin `#dlg` yang sama seperti Ojak dkk: per giliran, node utama (Bram bicara, 3 pilihan asli dengan rating best/ok/rude — "poor" dipetakan ke "rude" karena mesin hanya punya 3 tingkat) → node balasan (satu per pilihan, berisi balasan Bram yang benar-benar berbeda) → giliran berikutnya. `bram_dialogues.json`/`bram-dialog-loader.js`/`bram-dialog-viewer.html` (format lama, linear) dibiarkan, hanya jadi cadangan halaman pratinjau, tidak dipakai lagi oleh game.
- **Dua patch kecil, aman untuk NPC lain** (hanya aktif kalau field barunya ada):
  - `advanceDialog()`: node balasan (`isReply: true`) tidak menambah penghitung giliran, supaya "giliran X/3" tetap sesuai 3 giliran asli, bukan ikut menghitung node balasan.
  - `choose()`: pilihan "Lanjutkan" di node balasan (`cosmetic: true`) tidak ikut masuk `dlg.ratings`, supaya bintang/XP akhir murni dari 3 pilihan sungguhan, bukan tercampur klik "Lanjutkan".
- Teruji (port 5174): D01 (dicoba kombinasi best→poor→ok) dan D50 (semua best) — Bram bicara dulu tiap giliran, 3 pilihan asli tampil benar, balasan sesuai pilihan yang diambil, giliran 1/3→2/3→3/3→penutup, `dlg.ratings` persis 3 entri sesuai pilihan sungguhan (`["best","rude","ok"]` untuk D01), bintang/XP sesuai (1 bintang/+26 XP untuk campuran, 3 bintang untuk semua best), tersimpan ke `save.missions`, kembali ke `play` setelah selesai; tanpa galat konsol.
- **Perlu diketahui:** kesepuluh berkas sumber menulis "lokasi": "Blue Heron Cafe, Pasar District" (menyebut kafe, bukan hanya pasar). Bram tetap di Harbor Market (lokasi yang sudah disetujui dan dites sebelumnya), tidak dipindah ke kafe, karena tidak ada instruksi eksplisit untuk memindahkannya.

## Kampus Tahap 1: kerangka kawasan Fluent University (fase-kampus-tahap1.md, PLAN 2b dan 5 langkah 11b)
- **Berkas baru:** `campus_layout.json` (campus_id, gerbang, jalan, penghubung ke kota, landmark, 6 `faculty_slots` dengan `status: "locked"` dan `unlock_phase: 2`; koordinat denah SVG 680 × 740 + rumus konversi ke dunia: skala 0,12 m/unit, origin x −150, z −59,28). Tanpa kosakata/dialog. Dibaca dari salinan tertanam `#campusLayoutFallback` saat dunia disusun → **setelah mengubah `campus_layout.json`, jalankan `node tools/sync-dialog.js`**.
- **Lokasi:** di barat kota, x −146,4 … −72, z −55,7 … 25,9 (± 74 × 82 m), urutan dan proporsi denah dijaga (utara denah = utara peta). Gerbang menghadap selatan di x −109,2 z 21,4…24. **Jalan penghubung** baru x −112,8 … −64, z 25 … 32 menyambung ke Jalan Barat di simpul WS (x −60,5 z 28,5); jalan kota lain tidak dipindah.
- **Dibangun:** latar kawasan, jalan utama + jalan melintang + jalan gerbang (bisa dilalui pemain dan mobil pemain), gerbang dua pilar dengan papan "Fluent University" di dua sisi, rektorat (12 m, tiang depan, papan nama, tidak bisa dimasuki), plaza + tiang bendera, lapangan utama (rumput, garis, 2 gawang), taman tengah (elips + 4 pohon), parkir mobil dan motor (garis slot, papan P; bisa dimasuki mobil pemain). **Enam gedung jurusan** (Komunikasi, Psikologi, Antropologi di barat; Ekonomi, Ilmu Budaya, Filsafat di timur): papan nama + fakultas di atas pintu, pintu dengan papan "Segera dibuka", E memunculkan toast "Coming soon · Segera dibuka — Jurusan … dibuka di tahap berikutnya" tanpa fade/interior.
- **Taksi:** tujuan baru "Fluent University (gerbang)" (bukan tempat ke-21; tag ungu "Kampus" di daftar), pemain turun di depan gerbang. Simpul taksi `UG` + ruas `WS–UG` ditambahkan; ruas ini buntu sehingga dilewati mobil NPC (`traffic.js` SKIP `WS|UG`).
- **Peta:** kawasan digambar di minimap dan peta penuh (latar ungu muda, lapangan, taman, jalan, gedung, label "🎓 Fluent University"); peta penuh diperluas ke barat supaya kampus terlihat. Kampus tidak masuk `CITY_PLACES` (hitungan tetap "20 tempat", tidak ada tanda "sudah dikunjungi").
- **Perubahan kecil di sistem lama:** tanah dasar 280 → 420 m; dinding tak terlihat barat kota diganti dinding kawasan kampus (bertanda `wall`, tidak digambar di peta dan tidak menghalangi pencarian jalan taksi); deretan gedung latar di barat kota (z < 40) dan satu pohon + satu lampu jalan yang menimpa jalan penghubung dibuang sebelum digambar (urutan acak pengisi lain tidak berubah); `tools/test-traffic.js` disesuaikan dengan baris RN/RE baru.
- **Tidak diubah:** vocab.json, dialog.json, daftar 20 tempat, PLAN.md, level/misi/taksi tempat lama. Tidak ada interior, NPC, dialog, atau fast travel kampus.
- **Teruji (port 5174):** jalan kaki dari Jalan Barat → jalan penghubung → gerbang → jalan melintang → plaza tanpa tersangkut; ke depan keenam pintu jurusan, E memunculkan toast, mode tetap `play`, tidak masuk interior; dinding batas barat, utara, dan timur kawasan menahan pemain; taksi dari stasiun, kantor, dan bank tiba di gerbang (115/187/143 m) tanpa keluar jalan; daftar tujuan 19 tempat + kampus; 19 pintu tempat lama masih bisa dimasuki; taksi ke klinik/FreshMart tetap tiba; `node tools/test-traffic.js` semua lolos; tanpa galat konsol.
- **Belum/terbatas:** bayangan matahari tidak menjangkau kampus (kamera bayangan meliputi ± 90 m dari pusat kota), jadi gedung kampus tidak berbayang; tampilan belum dilihat di layar laptop penuh.

## Kampus Tahap 2: interior, kosakata, dosen, papan penghormatan
- **Kampus Tahap 2 (17 Nov 2026) selesai dibangun:** tujuh gedung (6 jurusan + Rektorat) bisa dimasuki dengan E, masing-masing 10 benda berlabel + papan 50 kata (350 kata kampus digabung ke vocab.json, total 1.350), papan penghormatan di luar dan di dalam, 8 NPC kampus dengan intro best/ok/rude + relasi_sapaan; `node tools/check-kampus.js` 0 galat, uji di game lolos (rincian di KAMPUS_TEST.md, keputusan di PLAN.md 2b/2c).

## Fluent City 2.0, Tahap 0: baseline (brief `handoff-claude-code-v4.md`, 19 Nov 2026)
- **Git dibuat.** `git init` (cabang `main`), commit **`fc0890b` "chore: baseline 1.0"**, tag **`baseline-1.0`**. Isinya kondisi 1.0 apa adanya, termasuk `backups/`. `.claude/settings.local.json` di-ignore. Commit berikutnya: `13506c8` (perbaikan path tools, di bawah), lalu commit berkas baseline ini.
- **Berkas baseline** di `docs/baseline/` (jangan diedit; cara pakai di `README.md` di sana): `npc.json` (49 NPC dari game yang berjalan), `buildings.json` (20 tempat + pintu + 24 `addBuilding` + 41 gedung pengisi + 7 gedung kampus + ringkasan collider), tiga tangkapan peta (`map-1.0-top.jpg`, `-angle-se.jpg`, `-angle-sw.jpg`, jam 12, kamera tercatat di README). Tanda tangan regresi collider: 509 kotak, FNV-1a **`b361edf1`** (lingkaran tidak dipakai karena bergerak).
- **Tes baseline.** Sebelum menyentuh apa pun, tiga dari lima tes sudah gagal: `check-kampus.js` (error sintaks `data/campus/'...'`), `check-bram.js` (ENOENT `bram_dialogues.json`), `test-kampus.js` (ternyata tes browser, bukan Node). Penyebab: reorganisasi folder 19 Nov memindahkan file ke `data/` tetapi path di tools tidak ikut. Diperbaiki di `13506c8` (hanya path, bukan logika). Hasil sekarang: `check-kampus` 0 galat; `check-npc` lolos (kini memeriksa 8 set, sebelumnya hanya 2 karena sesi 1-5 terlewat diam-diam; pengajar kampus ikut ditambahkan); `check-bram` lolos (50 dialog D01-D50); `test-traffic` semua lolos; `test-kampus` lolos di browser port 5174 (7 gedung bisa dimasuki, 10 benda + papan 50 kata + papan penghormatan dalam dan luar + pintu keluar, 8 NPC × 3 rating, 0 galat). Cara menjalankan `test-kampus`: buka `http://localhost:5174`, klik mulai, lalu `fetch('/tools/test-kampus.js').then(r=>r.text()).then(t=>(0,eval)(t))`, hasil di `window.KAMPUS_RESULT`.
- **`tools/sync-dialog.js`**: sebelum perbaikan, 13 berkas (ruko, NPC sesi 1-5, Bram) dilewati diam-diam ("LEWAT") karena path lama. Sekarang semuanya tersinkron; `index.html` tidak berubah setelah sync, artinya semua salinan tertanam sudah identik dengan sumbernya. Dua berkas pengajar kampus (`npc_kampus_pengajar_*.json`) punya blok tertanam tetapi belum terdaftar; sekarang terdaftar (juga identik).
- **Temuan untuk tahap berikutnya (belum diubah):**
  1. **`index.html` masih memuat 15 URL basi** (`bram_dialogue_game.json`, `dialog_ruko.json`, `npc_sesi*`, `npc_kampus_pengajar_*`, `bram_dialogues.json` di root). Semuanya 404 lalu jatuh ke salinan tertanam, jadi game jalan, tetapi konsol memuat 15 galat 404 tiap muat. Diusulkan diperbaiki di awal Tahap 3, saat `index.html` memang disentuh.
  2. **Versi save sebenarnya v5**, bukan v3 seperti di entri lama CATATAN (ada `migrateV4`). Kolom: `v, player, words, missions, tutorial, settings, world, daily, dailyCount, vocab, npcState, jejak, savedAt`. Tahap 9 harus memakai save yang dibuat dari tag `baseline-1.0`.
  3. **Semua interior adalah ruang teleport di koordinat jauh** (x 200-1760, lantai 2 di x 6200+). Memindahkan gedung hanya memengaruhi kotak gedung, pintu luar (`DOORS *_in`), titik tiba, halte, dan NPC luar ruangan (11 dari 49). Ini lebih ringan daripada yang diasumsikan brief ("pintu, papan, dan NPC memakai koordinat lokal").
  4. **Sembilan ruko bukan gedung mandiri.** Pintu dan papannya menempel pada `filler.bodies` (gedung pengisi hasil generator) yang memuat titik `slot`. Sebelum Tahap 3, ruko perlu dijadikan gedung bernama; kalau tidak, memindahkannya berarti memindahkan gedung pengisi yang kebetulan memuatnya.
  5. **Ukuran kota 1.0 jauh lebih kecil dari grid D1.** `CITY` = x -66...66, z -52...64,5 (± 132 × 116 m); kampus di x -146...-72. Grid 100 × 100 unit × 4,2 m = 420 m. Pemetaan grid ke koordinat dunia (titik asal, offset, apakah kota dilebarkan) belum ditetapkan di brief dan perlu diputuskan di Tahap 2.
  6. **Selisih PLAN.md dengan game** (dicatat di `docs/baseline/npc.json`): `tutor_jejak` (Bu Ratna) dan enam `pengajar_*` lantai 2 ada di game tetapi tidak ada di PLAN.md (PLAN bagian 6 masih menulis dosen kedua "sengaja belum dibuat"); Ruby tidak ada di daftar PLAN; Ruby, Daniel, Ms. Reyes, Mr. Okafor berdiri di luar, bukan di interior; Bram di interior Harbor Market (x 442), bukan di kafe.
  7. **Collider lingkaran bergerak** (mobil, pejalan kaki, NPC), jadi tidak cocok untuk hash regresi; hanya kotak yang dipakai.
- **Tidak diubah:** `index.html` (tidak sedikit pun), PLAN.md, semua JSON data, `traffic.js`. Server uji: konfigurasi `lingo-test` (port 5174) ditambahkan ke `.claude/launch.json`; save uji di origin 5174 sudah dihapus, 5173 (save pemain) tidak disentuh.

## Fluent City 2.0, Tahap 1: dokumentasi (brief `handoff-claude-code-v4.md`, 19 Nov 2026)
- **PLAN.md diperbarui lebih dulu** (aturan 1): bagian 7 baru "Fluent City 2.0" berisi keputusan D1-D11, lima distrik masterplan beserta zona koordinat konseptual, pemetaan 21 tempat ke distrik, tabel ruang publik dan infrastruktur baru (taman tengah, pedestrian spine, Commercial Plaza, Pocket Park, Waterfront Promenade, Bike Lane, rel), dan catatan sinkronisasi. Tempat **#21 Fluent Junior High School** ditambahkan ke daftar (total tempat bernomor 21). Bram ditandai pindah ke Kafe (D8); belum dipindah di game.
- **Sinkronisasi PLAN dengan game** (tidak mengubah perilaku): ditambahkan Ruby, Bu Ratna (`tutor_jejak`), dan enam dosen pengajar kampus yang sudah ada di game tetapi belum tercatat. Kalimat "dosen kedua sengaja belum dibuat" dikoreksi. Kata "tempat ke-21" untuk kampus diganti "bukan tempat bernomor".
- **`docs/DECISIONS.md` dibuat**: D1-D11, default dari brief (B1-B5), default dari saya yang perlu konfirmasi (K1-K11), pertanyaan terbuka (T1-T7), selisih brief dengan repo.
- **Dua pertanyaan dijawab pemilik selama tahap ini:** kota **diperluas ke 420 m** (D10) dan ruko **dijadikan gedung bernama di Tahap 3, dikerjakan dengan baik** (D11). Default pemetaan grid: `x_dunia = -210 + X × 4,2`, `z_dunia = -210 + Z × 4,2` (K10), karena tanah dasar 420 × 420 m berpusat di (0,0).
- **Masih terbuka:** konfirmasi K1-K11 (terutama K5 isi Junior High, K10 offset); T3 tinggi Skyline Tower; T4 kampus tetap di tempat atau bergeser ke Campus District menurut K10 (selisih ± 100 m ke utara); T6 lantai 2; T7 kinerja kota 420 m (jarak pandang, bayangan, draw call).
- **Tes:** `check-kampus`, `check-npc`, `check-bram`, `test-traffic` lolos (tahap ini hanya mengubah dokumen). `test-kampus` (browser) tidak dijalankan ulang karena tidak ada kode atau data game yang berubah; hasil Tahap 0 masih berlaku. `index.html` dan semua JSON tidak berubah.

## Fluent City 2.0, Tahap 2: data tata ruang (brief `handoff-claude-code-v4.md`, 19 Nov 2026)
- **Keputusan baru dari pemilik:** kampus **boleh bergeser** (D12, menggantikan default "posisi kampus dipertahankan"); Junior High **dibuat dulu sebagai kerangka** (K5 dikonfirmasi). Tercatat di PLAN 7.1 dan `DECISIONS.md`. Status tabel PLAN bagian 2 untuk #4-#11 diperbarui "Belum" → "Ada".
- **`data/config/city_layout.json` dibuat** (dari `docs/baseline/buildings.json` lewat skrip sekali pakai, bukan diketik tangan): `masterplan_meters_per_unit: 4.2`, `world_origin_nw: [-210, -210]`, rumus grid → dunia, **enam zona** (campus, north_academic, west_residential, pasar, transit_waterfront, central_park) dengan batas grid 100 × 100 dan batas dunia hasil hitung, **21 bangunan** (`id`, `name`, `place_no`, `district` lama, `distrik_masterplan`, `x`, `z`, `rotation`, `footprint` w/d/h, `status`, `level`, pintu, titik tiba, `baseline_ref`), dan **kampus hanya sebagai rujukan** ke `campus_layout.json` (tanpa koordinat). Posisi (x, z, rotation, footprint) = posisi 1.0 sampai Tahap 5. #21 Junior High: `placement: "pending"`, x,z null.
- **Terdaftar di `tools/sync-dialog.js`** (blok `cityLayoutFallback`) dan `node tools/sync-dialog.js` dijalankan. Perubahan di `index.html`: **satu baris**, tag `<script type="application/json" id="cityLayoutFallback">` yang inert (tidak dibaca kode game; dibutuhkan agar sync punya tempat menanam salinan).
- **`tools/check-city.js` (tes baru)**: tiap nomor di tabel PLAN.md punya tepat satu entri (dan sebaliknya), 4,2 m/unit dan grid 100 × 100 = 420 m, batas dunia sesuai rumus, zona tidak tumpang tindih, geometri (kotak, arah muka, pintu di tepi sisi muka) sama dengan baseline, tidak ada footprint bertabrakan, kampus tidak menduplikasi koordinat, kunci skala 0,12 tidak boleh ada, salinan tertanam di `index.html` sama dengan berkas. Diuji dengan 9 data rusak buatan (hapus tempat, nomor ganda, geser gedung, tabrakan, koordinat kampus, skala 0,12, meters_per_unit salah, distrik salah, salinan basi): semuanya ditolak; data asli lolos.
- **Hasil tes:** `check-city` (baru), `check-kampus`, `check-npc`, `check-bram`, `test-traffic` lolos. `test-kampus` di browser lolos (7/7 gedung, 8/8 NPC, 0 galat). Tanda tangan collider baseline tetap **`b361edf1`** (509 kotak), 49 NPC dan 20 tempat sama dengan baseline: perilaku game tidak berubah.
- **Temuan:** 19 dari 20 bangunan 1.0 berada di dalam zona `central_park` (blok tengah D3 yang harus kosong) menurut K10, jadi hampir semua bangunan berpindah di Tahap 5. Itu diharapkan dari D10, bukan galat; `check-city` hanya mencatatnya sebagai info (Tahap 8 menjadikannya galat).
- **Belum:** gedung latar (14 `addBuilding` tak bernama + 32 gedung pengisi) belum ada di `city_layout.json` (K14, diputuskan di Tahap 3); `index.html` masih punya 15 URL basi (tetap diusulkan diperbaiki di awal Tahap 3); T3, T6, T7 di `DECISIONS.md` masih terbuka.

## Fluent City 2.0, Tahap 3: akar gedung (brief `handoff-claude-code-v4.md`, 19 Nov 2026)
- **Hasilnya:** 21 akar gedung (`BUILDINGS`, tiap entri `city_layout.json`; Junior High kosong karena belum dibangun). Tiap gedung bernomor dibungkus `root` (di pose dari data) + `inner` (digeser -pose dasar); kode pembangun lama tetap memakai koordinat dunia 1.0 (K16), dan akar di pose dasar adalah identitas persis, jadi **tidak ada yang bergerak**. Mengubah `x, z, rotation` di `city_layout.json` kini memindahkan: mesh eksterior (badan, jendela, pintu, papan, kanopi, pot, kotak surat, bangku, lampu), collider, pintu luar, titik keluar pintu, titik tiba (PLACES/RUKO), ikon peta dan tujuan taksi, lampu malam terdekat, titik label dan papan kata luar ruangan (Taman), dan penduduk luar ruangan (10 orang, kolom `npcs`). Interior (x > 150) tidak pernah ikut.
- **Mekanisme (di `index.html`):** `getBuilding`, `beginBuilding`/`endBuilding`/`inBuilding` (jendela tangkap: yang ditambahkan ke scene dan collider selama jendela masuk akar), parameter `owner` di `addBuilding`, `bldTrack` (titik non-mesh), `bldApply` (hitung ulang; di pose dasar mengembalikan angka asli persis), `bindBuildings()` dan `moveBuilding(id, x, z, rot)` (diekspor di `LINGO`, dipakai uji dan alat Tahap 5). `city_layout.json` v2: `baseline_pose` (bingkai lokal, jangan diubah) dan `npcs` per gedung. `check-city.js` menegakkan keduanya.
- **D11 selesai: sembilan ruko menjadi gedung bernama.** Badan, lis atap, dan pita jendela dikeluarkan dari generator pengisi (`extractRukoBodies`) dan digambar sebagai mesh biasa (bentuk, ukuran, warna, bahan sama dengan versi instansi); collider-nya dimiliki akar. Aturan pencarian gedung pengisi sama dengan 1.0.
- **15 URL data basi diperbaiki** (`index.html`, ditambah default di `bram-dialog-loader.js`): konsol tidak lagi memuat 404 saat muat; semua data kini dimuat dari `data/...`, bukan hanya dari salinan tertanam.
- **Verifikasi terhadap baseline** (memuat `baseline-1.0` di iframe origin sama): 4.866 baris geometri statis identik (0 beda); 782 collider, 66 pintu, 49 NPC, 20 ikon peta, 11 PLACES, 9 RUKO, 275 objek dan 47 papan identik persis (perbandingan string). Tanda tangan collider tetap **`b361edf1`** (509 kotak). Perbandingan piksel dengan kamera baseline (tiga sudut): 0,02-0,05 % piksel berbeda setelah benda bergerak disembunyikan; sisa itu belum seluruhnya teratribusi (bayangan disingkirkan sebagai sebab; lampu lalu lintas dan pemain dapat menyumbang). Perbandingan baseline-vs-baseline lewat iframe ternyata berisik (iframe sekunder punya keadaan sendiri), jadi pixel-diff bukan bukti utama; tanda tangan geometri dan data numerik yang menjadi buktinya.
- **Uji pindah:** `tools/test-buildings.js` (tes browser, lolos): 20 gedung digeser 40 m timur / 30 m utara lalu dikembalikan (mesh, collider, pintu, titik keluar, ikon peta, titik tiba, penduduk, label ikut bergerak dan kembali PERSIS); 8 gedung diputar 90/180/-90 derajat (pintu cocok dengan rumus rotasi independen, ada mesh pintu di titik itu, dimensi collider tertukar, arah titik keluar berputar); fungsional: Apartemen dipindah, pemain masuk lewat pintu BARU, keluar di titik baru, pintu dan blokir di lokasi lama hilang, di lokasi baru ada. Pose tidak disimpan.
- **Tes:** `check-city`, `check-kampus`, `check-npc`, `check-bram`, `test-traffic` lolos; `test-kampus` (browser) 7/7 gedung, 8/8 NPC, 0 galat; `test-buildings` (baru) lolos.
- **Bug yang ditemukan saat uji, sudah diperbaiki:** `n.yaw` penduduk adalah keadaan dinamis (menoleh ke pemain); pemulihan awal memaksa nilai awal. Kini hanya selisih rotasi yang ditambahkan.
- **Belum mengikuti gedung (Tahap 4-5):** jalan, trotoar dan lantai plaza (`flat`), halte taksi (`TAXI_STOPS`), kantong parkir ruko di `traffic.js`, persegi `ROADS`, gambar peta statis (`rect` taman dan sungai di `mapBase`), gedung latar tak bernama dan pengisi (K14), posisi mulai pemain, dan kampus (`campus_layout.json`). Memindahkan gedung hari ini hanya benar bila jalan, halte, dan parkir ikut diatur; itu isi Tahap 4.

## Fluent City 2.0, Tahap 4a: graf jalan sebagai data (brief `handoff-claude-code-v4.md`, 19 Nov 2026)
- **Pendekatan bertahap disetujui pemilik** (K18): 4a = graf jalan 1.0 menjadi data netral; 4b = rancangan jaringan 420 m (belum dikerjakan), diaktifkan per distrik di Tahap 5. Sebelum mulai, `traffic.js` dan `RN/RE` dibaca (permintaan brief): graf sudah ada tetapi tertulis inline di `index.html`, `test-traffic.js` mengambilnya dengan regex dari teks HTML, dan `traffic.js` menyimpan nama simpul langsung (`SKIP`, `TRIM`, `BAYS`).
- **`city_layout.json` v3, bagian `road_network`:** `classes` (boulevard 9 / collector 7 / local 4,5 m/dtk, jumlah lajur, `lane_offset`, lebar), `nodes` (19 simpul, x,z; `UG` bertanda `campus_taxi_node`: tetap diganti titik taksi kampus bila kampus ada), `edges` (22 ruas, urutan sama dengan RE lama karena menentukan fase lampu; 21 `collector`, 1 `local` = Jalan Stasiun; `optional: "campus"` untuk jalan penghubung kampus; `npc_cars: false` untuk dua ruas yang dulu di `SKIP`).
- **Sumber tunggal:** `index.html` membangun `RN` dan `RE` dari data (inline dihapus; tanpa `road_network` game berhenti dengan pesan jelas). `traffic.js`: daftar `SKIP` diganti bendera `npcCars` di ruas; tiap lajur punya `vmax` dari kelas ruasnya dan `cruise` memakainya (**kecepatan mengikuti kelas**). `test-traffic.js` membaca graf dari `city_layout.json`, bukan dari HTML.
- **Netral terbukti:** keluaran `test-traffic.js` (seed tetap) **identik baris demi baris** dengan versi sebelum 4a (32 baris); di Node, 40 lajur, 18 simpul, fase lampu, dan 3 kantong parkir identik field demi field dengan kode `c08ca75`; di browser `RN` dan `RE` sama persis dengan baseline (19 simpul, 22 ruas dengan kampus), 60 rute taksi (3 titik awal × 20 tujuan) sama (panjang dan putar balik), dan lalu lintas jalan 60 detik tanpa galat (mobil menempuh 168-320 m, kecepatan maksimum 7, 0 tabrakan). Catatan: perbandingan lajur lewat iframe baseline tidak valid karena iframe memuat `traffic.js` baru dari root yang sama; perbandingan yang sah dilakukan di Node.
- **Tes baru:** `test-traffic.js` bagian F memastikan batas kecepatan tiap kelas dipatuhi dan dicapai (boulevard 9,00 / collector 7,00 / local 4,50) dan urutannya benar. `check-city.js` menambah validasi graf: skema kelas (kecepatan menurun, dua lajur muat di lebar), simpul di dalam tanah dasar, ruas tidak ganda/tidak menunjuk simpul yang tidak ada, jaringan terhubung, dan **tidak ada ruas yang memotong footprint gedung** (garis tengah ditebalkan setengah lebar kelas). Diuji dengan 9 data rusak buatan (ruas menembus gedung, kelas tak dikenal, simpul terpisah, ruas ganda, simpul tak ada, urutan kecepatan salah, simpul di luar tanah dasar, lebar kelas terlalu besar, lane_offset tak muat): semuanya ditolak.
- **Tes:** `check-city`, `check-kampus`, `check-npc`, `check-bram`, `test-traffic` lolos; di browser `test-kampus` 7/7 gedung dan 8/8 NPC, `test-buildings` lolos, tanda tangan collider tetap `b361edf1`.
- **Belum (4b, lihat K20):** `ROADS`, `NEW_ROADS` (aspal), `TAXI_STOPS`, `STOP_LINES`, lampu, `BAYS`/`TRIM` di `traffic.js`; taksi dan mobil pemain belum mengikuti kelas (T8). Jaringan 420 m, boulevard, perlintasan rel, dan aturan "setiap distrik punya minimal dua akses" menunggu rancangan 4b.

## Fluent City 2.0, Tahap 4b: rancangan jaringan jalan 420 m (brief `handoff-claude-code-v4.md`, 19 Nov 2026)
- **Dirancang dengan default dan belum aktif.** Data `road_network_2_0` di `city_layout.json` (v3): 27 simpul, 38 ruas, 3,3 km, 13 jalan bernama, **16 blok lahan**, `rail_line`. Game masih memakai `road_network` (1.0); bagian baru tidak dibaca kode apa pun (inert). Diagram: `docs/jaringan-jalan-2.0.svg` (dan `jaringan-jalan-1.0.svg` sebagai pembanding pada grid yang sama), digambar oleh `tools/draw-roads.js`.
- **Rancangan (K21-K29):** acuan `peta-2.0-arah-desain.png` dan zona masterplan. Keliling kolektor (Jalan Utara Z 2, Jalan Barat X 2, Jalan Timur X 98); **Avenue Tengah** (boulevard) utara-selatan di X 36 (X 50 adalah taman tengah, D3); **Boulevard Utama** barat-timur di Z 73 (di Z 72 koridornya masuk 7 m ke taman); kolektor Jalan Timur Tengah (X 65), Jalan Gerbang Kampus (Z 43), Jalan Niaga (Z 22), Jalan Pasar (X 82), Jalan Pelabuhan (Z 85); lokal Jalan Akademi (Z 28, "Local Street" untuk Fluent Junior High School, D7), Jalan Niaga Tengah (Z 47), Jalan Hunian (X 19). Stasiun dan Terminal menghadap Boulevard Utama (tanpa jalan akses buntu). **Rel** di Z 81 melintang penuh; jalan kendaraan memotongnya hanya di tiga perlintasan (Avenue Tengah, Jalan Timur Tengah, Jalan Timur), ditambah satu lintasan pejalan kaki di stasiun (X 50) untuk spine ke Harbor Market. Jalan penghubung kampus WS-UG digantikan Jalan Gerbang Kampus (simpul GM).
- **Validator `check-city.js` (aturan masterplan bagian 3), diuji dengan 11 data rusak buatan, semuanya ditolak:** satu boulevard barat-timur dan satu avenue utara-selatan; tiap distrik punya lebih dari satu akses jalan (kampus 6, North Academic 5, West Residential 5, Pasar 7, Transit 6); tanpa jalan buntu; terhubung; ruas minimal 15 m; koridor jalan tidak masuk taman tengah lebih dari 1 unit (D3); jalan memotong rel hanya di simpul perlintasan yang menerus di kedua sisi; blok tidak tumpang tindih, tidak menimpa koridor jalan atau rel, berada di zonanya (toleransi 2 unit), sisi tidak lebih dari 140 m (info bila > 110 m).
- **Perubahan kecil di data 4a (netral):** kelas `local` 6 m / `lane_offset` 1,4; Jalan Stasiun mempertahankan 8 m dan 1,9 lewat penimpaan per ruas (validator kini membaca `width_m` per ruas). Terbukti netral: keluaran `test-traffic` (A-E) identik dengan sebelum 4a, lajur/simpul/lampu/parkir identik, di browser `MC-SN` tetap `o` 1,9, 22 ruas, 40 lajur, lalu lintas jalan tanpa galat.
- **Temuan:** dua area yang belum ditetapkan masterplan (timur laut dan barat daya) kini berupa blok `reserved`; blok terpanjang (Terminal dan Harbor Market) 132 m; kota 1.0 (x ±66 m) akan berada di tengah, yaitu di taman tengah dan Avenue Tengah, jadi semua gedung berpindah di Tahap 5.
- **Belum / keputusan terbuka:** T9 (sebelum aktif, `traffic.js` dan halte/area kendaraan harus data-driven; rekomendasi: aktifkan sekaligus di awal Tahap 5), T10 (kedalaman Taman Riverside/Harbor Market 26 m); rancangan perlu ditinjau pemilik (K21-K28 adalah default).

## Fluent City 2.0, Tahap 5a: pose target semua gedung (brief `handoff-claude-code-v4.md`, 19 Nov 2026)
- **Keputusan pemilik diterapkan lebih dulu (PLAN.md, lalu data):** D13 perlintasan rel berupa **underpass** (tanjakan 26 m, tinggi bebas 4,5 m; validator menegakkan tepat dua ruas di simpul underpass dan tanjakan cukup), D14 **garis pantai digeser ke selatan**, D15 **jaringan 2.0 diaktifkan sekaligus** di awal Tahap 5. Jawaban atas catatan "kota 1.0 jatuh di tengah, hampir semua gedung berpindah": ya.
- **Geometri selatan direvisi setelah mengukur game (K30):** rakitan Terminal Bus (gedung + halte + bus) sedalam 31 m dan Harbor Market 22 m tidak muat di band 30,8 m rancangan 4b. Kini: rel Z 84, Jalan Pelabuhan Z 90,5, garis pantai Z 99 (promenade 97,5-99); band stasiun/terminal 35 m, band Taman Riverside/Harbor Market 26 m. Pengukuran: jejak (`extent`) tiap gedung dibaca dari game yang berjalan (posisi mesh + ukuran geometri) dan disimpan per gedung.
- **Pose target di `city_layout.json` v4:** tiap gedung bernomor punya `target` {x, z, rotation, block, edge, face, along_m, setback_m, extent, door}, plus `extent` (jejak rakitan di bingkai dasar) dan `assembly` untuk stasiun, terminal, dan pasar (pintu di dalam rakitan). Fluent Junior High School mendapat `footprint` 20 × 14 × 8 m dan `local_frame`. Empat plaza menjadi data di blok (`plazas`), `campus.target` memberi posisi kampus di blok kampus (digeser dx -22,8, dz -64,8). Posisi 1.0 (`x, z, rotation`) **tidak diubah**: game tidak berubah. Dihasilkan skrip dari spesifikasi sisi-blok; gambar `docs/penempatan-2.0.svg` (`node tools/draw-roads.js --placement`).
- **Validator penempatan (`check-city.js`), diuji dengan 9 data rusak buatan:** pose target sesuai hitung ulang dari baseline (extent dan pintu), rotasi kelipatan 90°, di blok terbangun yang distriknya benar, di dalam blok (margin 1 m), tidak menimpa gedung lain (jarak ≥ 2 m), plaza, koridor jalan, rel, taman tengah; pintu/rakitan punya akses jalan (≤ 12 m) atau plaza; dan relasi masterplan/keputusan: D7 (Junior High di timur Language Academy, akses Jalan Akademi), D9 (kafe dekat taman), Perpustakaan dan Language Academy menghadap plaza pendidikan, Bank menghadap Commercial Plaza, Skyline dan Noodle House dekat Commercial Plaza, Star Cinema dekat plaza hiburan, Quick Fix dekat FreshMart, FreshMart di Jalan Pasar, Terminal berdekatan stasiun, City Inn dekat kawasan stasiun, Apartemen dekat kolektor, Rumah Tetangga di pusat blok. Validator menemukan enam masalah desain nyata selama penyusunan (terminal terlalu dalam, plaza menimpa gedung, pintu tanpa akses, Junior High terlalu jauh, stasiun dan terminal berjauhan); semuanya sudah diperbaiki di data.
- **Tes:** `check-city`, `check-kampus`, `check-npc`, `check-bram`, `test-traffic` lolos (tidak ada perubahan kode game di langkah ini).
- **Belum (T12):** aktivasi dunia 2.0: `traffic.js` (BAYS, TRIM, lampu lama `MC`), area kendaraan `ROADS`, aspal `NEW_ROADS`, halte taksi `TAXI_STOPS`, garis henti `STOP_LINES`, pejalan kaki `LOOPS`, peta 420 m (`MAPB`), kamera/kabut/bayangan (T7), gedung latar dan pengisi baru (K14), menerapkan `target` ke akar gedung dan kampus, uji per distrik. Rencana: mode dunia berflag yang dibangun berdampingan dengan dunia 1.0 (game 1.0 tetap jalan dan teruji selama pengerjaan), dijadikan bawaan setelah semua uji lolos. T11: tinggi Skyline Tower.

## Fluent City 2.0, Tahap 5b: dunia 2.0 sebagai mode berflag (brief `handoff-claude-code-v4.md`, 19 Nov 2026)
- **Cara memakai:** buka `http://localhost:5174/?world=2` (tanpa parameter = dunia 1.0, tidak berubah). `WORLD2` dan `BUILDINGS` diekspor di `LINGO`. Disetujui pemilik: mode berflag di samping dunia 1.0 (K36).
- **Yang berubah di mode 2.0** (cabang `WORLD2`, kode 1.0 tetap): gedung bernomor di `target` (pose dari data), kampus di blok kampus (`campus.target` menggantikan titik asal denah; jalan penghubung dan dinding 1.0 dilewati), `road_network_2_0` menjadi graf `RN/RE` (lalu lintas, taksi, rute), `CITY` 420 m (dinding tak terlihat di tepi tanah dasar), dunia dibangun `buildRoads2` (lahan, plaza, laut, promenade, penanda rel, aspal, garis tengah, median, zebra, lampu dan pohon), `buildStands2` (halte taksi dari pose gedung dan graf), `buildJuniorHigh` (kerangka #21), ruko dari `city_layout.json` (`rukoBodyFromLayout`, tanpa generator pengisi), peta 420 m (`MAPB`), kamera bayangan mengikuti pemain, awal permainan di depan Apartemen baru, zona pengumuman stasiun di jejak stasiun. Gedung latar tak bernama dilewati lewat `addBuilding` (K14, K37).
- **Dunia 1.0 terbukti tidak berubah:** scene 4.866 baris identik dengan commit sebelumnya (iframe origin sama), collider `b361edf1`, `test-buildings` 20 gedung dan `test-kampus` 7/7 dan 8/8 lolos, semua tes Node lolos.
- **Dunia 2.0 diuji dengan `tools/test-world2.js` (baru, lolos):** pose semua gedung = target; collider gedung tidak menimpa jalan atau satu sama lain (23 kotak, 0 tabrakan); **19 pintu** bisa dimasuki dan dikeluarkan tepat 1,2-1,4 m di depan pintu luar dan tidak di dalam collider; **80 rute taksi** ada (4 halte × tempat dan kampus); **perjalanan taksi sungguhan** stasiun → Bank sampai 1,4 m dari pintu; lalu lintas 90 detik: 12 mobil menempuh 397-582 m, 0 tabrakan, 0 mobil macet, 0 galat JS. Di dunia 2.0 juga lolos `test-buildings` (21 gedung, termasuk Junior High) dan `test-kampus` (7/7, 8/8). Peta penuh (tombol M) tampil benar.
- **Cacat yang ditemukan uji dan sudah diperbaiki:** (1) graf 2.0 tidak punya tabel `classes` sendiri (galat saat memuat); (2) bahan lampu lalu lintas hanya dibuat oleh kode 1.0; (3) halte di boulevard 14 m berjarak 5 m dari taksi sehingga tidak bisa naik (K38); (4) `test-buildings.js` memakai koordinat 1.0 di bagian fungsional dan rumus rotasi relatif terhadap pose dasar: kini relatif terhadap pose saat ini (berlaku di kedua dunia).
- **Belum (T13):** pengisi dan pejalan kaki (blok terlihat lengang), kantong parkir ruko, rel/jembatan/underpass nyata (Tahap 6), FPS dan jarak pandang di peta 420 m belum diukur (T7), tinggi Skyline Tower (T11), tinjauan visual pemilik, lalu keputusan menjadikan 2.0 bawaan dan menghapus kode 1.0. Perhatian: tangkapan layar dari atas memakai kamera dengan `near` besar karena lapisan lantai setipis 2 cm bertabrakan di depth buffer pada jarak jauh; di kamera permainan tidak terjadi.

## Fluent City 2.0, Tahap 6: rel, underpass, spine, sepeda, taman, dan isi blok (brief `handoff-claude-code-v4.md`, 19 Nov 2026)
Dikerjakan bersama perbaikan sisa Tahap 5b (T13). Semua hanya di dunia 2.0 (`?world=2`); dunia 1.0 tetap.
- **PLAN.md 7.4c ditulis dulu, lalu data dan kode.** `tools/gen-world2-data.js` (baru, idempoten) menghitung dan menulis ke `road_network_2_0`: `rail_line.tunnels`, `pedestrian_spine`, `bike_lanes`, `bays`. Keputusan K41-K48 di `DECISIONS.md`.
- **Rel dan underpass nyata (K41, K42):** tanggul beton 8,4 m x 5,6 m (tinggi bebas 4,5 m + dek 1,1 m) melintang seluruh kota, balas, bantalan, dua rel, pagar, pilaster di kedua sisi, kereta empat gerbong yang lewat bolak-balik. Tiga terowongan jalan (Avenue Tengah, Jalan Timur Tengah, Jalan Timur) bertanda "UNDERPASS 4,5 m" dan satu terowongan pejalan kaki "WALKWAY" di X 0. **Penyimpangan dari D13 yang perlu Anda ketahui:** game tidak punya ketinggian medan, jadi jalan tidak turun-naik 26 m; ia lurus lewat terowongan di bawah rel (tampilan dan tinggi bebas sama). Bila Anda ingin tanjakan nyata, itu pekerjaan terpisah.
- **Pedestrian spine (K43):** 874 m, lebar 3,2 m, enam node berurutan, 6 zebra, memotong rel hanya lewat terowongan stasiun. Papan nama node, lampu tiap 20 m, bangku tiap ± 40 m. **Tafsiran yang perlu dikonfirmasi:** "tanpa melewati jalan kendaraan" = tidak menyusuri jalan; memotongnya hanya di zebra. Jalur sepeda: hijau 1,6 m di Avenue Tengah dan Boulevard Utama, menyentuh kelima distrik.
- **Isi blok (K44, K45, K47):** 66 gedung pengisi, 15 pejalan kaki di spine/promenade/taman, taman tengah (air mancur, kolam, 120 pohon), Pocket Park, Waterfront Promenade berpagar (air tidak bisa dimasuki), 5 kantong parkir ruko dari data (`traffic.js` menerima `env.bays`), Skyline Tower 30 m.
- **Kinerja dan jarak pandang (K46, T7):** dunia 2.0 30 fps, 340-610 draw call, 58-62 ribu segitiga; dunia 1.0 di mesin yang sama 10-20 fps, 660-1.210 draw call. Kabut dan kamera tidak diubah.
- **Validator `check-city.js` (diuji dengan data rusak buatan, ditolak):** tiap perlintasan punya terowongan, lebar dan tinggi bebas, spine berurutan enam node, orthogonal, tidak menembus jejak gedung/kampus/rel/simpul, tiap lintasan jalan tercatat dan tegak lurus, tidak menyusuri jalan, jalur sepeda menyentuh kelima distrik, kantong parkir menunjuk pintu gedung.
- **Tes `test-world2.js` (diperluas, lolos):** collider rel tanpa celah di luar terowongan (833 titik uji); pemain sungguhan ditahan rel di 9 titik dari utara dan selatan; keempat terowongan bisa dilewati dua arah; **pemain berlari menyusuri seluruh spine dari gerbang kampus sampai Harbor Market (3.890 frame, 195 dtk simulasi) tanpa tersangkut dan tanpa satu frame pun di jalan di luar zebra**; tidak ada collider yang menimpa jalan atau satu sama lain (103 kotak); 66 pengisi, 15 pejalan kaki, 5 kantong parkir (mobil NPC parkir di dalamnya), Skyline puncak 30,3 m; plus uji lama (pose, 19 pintu, 80 rute taksi, perjalanan taksi, lalu lintas 90 dtk, 0 tabrakan). `test-buildings` lolos di 1.0 (20 gedung) dan 2.0 (21), `test-kampus` 7/7 dan 8/8 di keduanya, `check-city`, `check-kampus`, `check-npc`, `check-bram`, `check-reading`, `test-traffic` lolos.
- **Dunia 1.0 terbukti tidak berubah:** tanda tangan scene statis (4.692 mesh) dan 509 collider kotak sama dengan commit sebelumnya (selisih hanya animasi dan fase lampu lalu lintas); `traffic.js` memakai `BAYS` lama bila `env.bays` tidak ada (`test-traffic` identik).
- **Cacat yang ditemukan dan diperbaiki:** (1) **ruang kelas Language Academy berdiri di atas Jalan Timur di dunia 2.0** (interior jauh di x 200 masuk ke wilayah kota; pemain bisa berjalan masuk dari jalan) → dipindah ke x 2000 di dunia 2.0 (K48); (2) uji gedung mengasumsikan objek luar ruangan x < 150; kini 250 di dunia 2.0; (3) uji awal terjebak karena pemain menekan tombol di dalam zona pengumuman stasiun dan titik uji berada di dalam jejak stasiun/terminal (diperbaiki: titik uji dipilih bebas, mode dipulihkan); (4) pejalan kaki NPC menghalangi uji berjalan di koridor 3,2 m (di uji dimatikan, pemain nyata bisa menyingkir).
- **Belum:** tanjakan underpass nyata (K41), suara kereta, tinjauan visual Anda di game (underpass, spine, pengisi, taman), pengisi tanpa pintu/isi, lalu keputusan menjadikan 2.0 bawaan dan menghapus kode 1.0 (T13 f-g). Berikutnya: Tahap 7 (NPC dan Bram → Blue Heron Café).

## Fluent City 2.0, Tahap 7: re-binding NPC dan dialog (brief `handoff-claude-code-v4.md`, 19 Nov 2026)
- **PLAN.md 7.4d ditulis dulu** (baris Kafe, Pasar, 3.3 dan Tahap 1 diperbarui). Keputusan K49-K51.
- **Bram dipindah ke Blue Heron Café (D8):** Money Corner (meja, kursi, toples, papan) dibangun di sudut tenggara kafe (`buildBramCorner`), NPC `bram` berdiri di sana (`place: 'Blue Heron Café'`), meja lamanya di interior Harbor Market dihapus, percakapan ber-`place: 'cafe'`. Diverifikasi di game: masuk kafe lewat pintu, Bram terlihat dan berlabel, E membuka panel, dialog D01 berjalan. Berlaku di dunia 1.0 dan 2.0.
- **Data dialog:** 10 berkas `dialog bram/` sudah berlokasi "Blue Heron Cafe, Pasar District"; dua berkas data lain tidak punya field lokasi dan tidak menyebut Harbor Market. Tidak ada id yang diubah; `sync-dialog.js` dijalankan.
- **Audit lokasi NPC (K50):** 35 NPC di `index.html` dibandingkan dengan nama tempat di data tata ruang dan PLAN.md; hanya Bram yang salah tempat. Tidak ada NPC tanpa dialog atau dialog tanpa NPC (`check-npc` lolos). NPC luar ruangan sudah terikat ke akar gedung sejak Tahap 3 (10 penduduk, divalidasi `check-city`); NPC interior berdiri di ruang jauh yang tidak ikut berpindah, jadi tidak perlu diikat.
- **Cacat 5b ditemukan (K51):** dinding tepi dunia 2.0 setebal 400 m menelan ruang dalam di x 260-600 (kafe, klinik, apartemen, pasar, stasiun, terminal): pemain terdorong keluar begitu masuk. Diperbaiki (6 m) dan `test-world2` kini memeriksa titik masuk. Laporan Tahap 5b ("19 pintu bisa dimasuki") keliru untuk sebagian pintu; Tahap 6 melewatkannya karena uji yang sama.
- **Tes:** `check-city` (termasuk audit NPC), `check-bram`, `check-npc`, `check-kampus`, `check-reading`, `test-traffic` lolos. Di browser: `test-world2` lolos penuh (rel, spine 195 dtk, 19 pintu dengan titik masuk, taksi, lalu lintas), `test-buildings` 21 gedung (2.0) dan 20 (1.0), `test-kampus` 7/7 dan 8/8 di keduanya.
- **Belum:** Tahap 8 (status lahan, opsional), Tahap 9 (QA, save lama 1.0), Tahap 10; keputusan menjadikan 2.0 bawaan; tinjauan visual Anda (Money Corner di kafe, underpass, spine).

## Fluent City 2.0, Tahap 8: status lahan (brief `handoff-claude-code-v4.md`, 19 Nov 2026)
- **PLAN.md 7.4e ditulis dulu**, lalu data: `land_status` di 16 blok, plaza, 6 zona, ruas jalan, koridor rel, dan promenade (K52; dihasilkan `tools/gen-world2-data.js`). Field terpisah dari `status` konten tempat (K12). Tanpa fase visibilitas.
- **Validator `check-city.js`:** setiap status termasuk daftar, sesuai jenis blok dan zona, **tidak ada gedung (jejak target) di blok `green_space`, `reserved`, ruas jalan, atau koridor rel**, tiap gedung di blok `developed` atau `public_facility`, area kampus tidak menimpa daerah terlarang. Diuji dengan 4 data rusak buatan (taman berstatus developed, gedung di taman, status tidak dikenal, gedung di jalan): semuanya ditolak. Peringatan lama "19 bangunan posisi 1.0 di central_park" diperjelas (pose 1.0, tidak dipakai di 2.0).
- **Runtime:** hanya pengisi blok yang membaca `land_status` (hasil sama: 66 pengisi, dunia 2.0 dimuat tanpa galat). Semua tes Node lolos; tes browser tidak diulang karena tidak ada perubahan perilaku.
- **Belum:** Tahap 9 (QA, regresi, save lama 1.0 lewat `SAVE_KEY`, `docs/KNOWN_ISSUES.md`), Tahap 10 (CHANGELOG, tag v2.0.0), keputusan menjadikan 2.0 bawaan dan menghapus kode 1.0, tinjauan visual Anda.

## Fluent City 2.0, Tahap 9: QA dan regresi (brief `handoff-claude-code-v4.md`, 19 Nov 2026)
- **Semua tes lolos di HEAD.** Node: `check-city` (termasuk status lahan dan audit NPC), `check-kampus`, `check-npc`, `check-bram`, `check-reading`, `test-traffic`. Browser, dunia 1.0: `test-kampus` 7/7 gedung dan 8/8 NPC, `test-buildings` 20 gedung. Browser, dunia 2.0: `test-world2` penuh (rel, 4 terowongan, spine 874 m dalam 195 dtk simulasi, 19 pintu dengan titik masuk, taksi, lalu lintas 0 tabrakan), `test-buildings` 21 gedung, `test-kampus` 7/7 dan 8/8. Tidak ada tes gagal.
- **Perbandingan dengan baseline (`docs/baseline/`, tidak diubah):** NPC 49 = 49, hanya Bram yang berbeda (dari Harbor Market x 442 ke Blue Heron Café x 323,7, K49); 20 tempat: pintu, titik tiba, dan level sama; 26 pintu luar sama; 509 collider kotak sama jumlahnya dan **hash berubah `b361edf1` → `34dd34f`**, selisih persis dua kotak: meja Money Corner (440,75-442,05 / 1,6-2,4 di pasar → 324,1-324,9 / 0,25-1,55 di kafe), jadi terjelaskan sepenuhnya. Hash 1.0 baru: `34dd34f`.
- **Save lama 1.0:** bagian persistensi `index.html` (`SAVE_KEY` sampai sebelum `let save`) **identik byte-per-byte** dengan tag `baseline-1.0` (`SAVE_VERSION` 5, semua `migrate*`/`normalize*`). Uji dinamis: save v5 dibuat oleh game baseline-1.0 sungguhan (level C1, 11 tempat terbuka, kata, misi, 4 tempat dikunjungi, `npcState` termasuk Bram, pengaturan), lalu dimuat di game saat ini: 1.0 dan 2.0 membaca semuanya sama (satu-satunya selisih: pembulatan `world.time` karena jam jalan), spanduk "Progres ditemukan: 2 kata, 1 percakapan selesai", tidak ada galat. Save tidak menyimpan posisi, jadi perubahan tata letak tidak berpengaruh; pemain mulai di depan Apartemen. Catatan: tes menjalankan game baseline dengan data yang dimuat dari jalur relatif yang berubah (404 hanya di halaman baseline itu, bukan di game saat ini).
- **Temuan QA:** tidak ada cacat baru. Catatan uji dan keputusan terbuka ada di `docs/KNOWN_ISSUES.md` (baru). Dua cacat nyata dari tahap sebelumnya sudah diperbaiki di tahapnya (ruang kelas di Jalan Timur, K48; dinding tepi menelan ruang dalam, K51).
- **Belum:** Tahap 10 (`docs/CHANGELOG.md`, tag `v2.0.0`), keputusan menjadikan 2.0 bawaan dan menghapus kode 1.0, tinjauan visual pemilik.

## Fluent City 2.0, Tahap 10: rilis (brief `handoff-claude-code-v4.md`, 19 Nov 2026)
- **`docs/CHANGELOG.md` ditulis** (tabel lokasi 21 gedung 1.0 → 2.0 dan 11 NPC luar ruangan dihasilkan `tools/gen-changelog.js` dari data); tag **`v2.0.0`**. Dunia 2.0 tetap berflag (`?world=2`); menjadikannya bawaan menunggu tinjauan pemilik (KNOWN_ISSUES).
- **Tes baru `tools/test-npc-reach.js`** untuk dua butir checklist yang belum terbukti: tiap NPC (48, tanpa sopir taksi) punya titik berdiri bebas collider yang bisa dicapai berjalan kaki dari titik awal (luar ruangan) atau titik tiba pintu (ruang dalam), spine terjangkau dari titik awal, NPC aktif dari titik itu, E memicu dialognya (panel untuk Bram dan Bu Ratna/Jejak, by design), dan tiap giliran punya tiga pilihan best/ok/rude. Lolos di 2.0 dan 1.0 (46 dialog pilihan). Tiga penyesuaian tes selama menyusunnya, bukan cacat game: zona pengumuman stasiun mengunci mode, pintu masuk dari luar harus didahulukan di sekolah berlift, dan lorong 0,9 m di pasar 1.0 butuh grid 0,2 m.
- **Checklist QA brief (bagian 8):** semua butir terpenuhi dan terbukti: NPC bisa didekati (`test-npc-reach`); dialog terpicu dan tiga pilihan; Bram di kafe dengan dialog berjalan; tidak ada tabrakan gedung/jalan (`test-world2`, `check-city`); tiap distrik ≥ 2 akses jalan (`check-city`); rute kendaraan (`test-traffic`, 80 rute taksi); rel bercollider dan penyeberangan; taman tengah tanpa gedung dan dilewati spine; kampus (`check-kampus`, `test-kampus`); save 1.0 termuat (Tahap 9); `sync-dialog.js` dijalankan tiap edit JSON; keputusan di DECISIONS.md; CHANGELOG ditulis.
- **Belum:** keputusan pemilik menjadikan 2.0 bawaan dan menghapus kode 1.0 (T13 f), tinjauan visual pemilik, butir di `docs/KNOWN_ISSUES.md`.

## Fluent City 2.0, tinjauan pemilik: penduduk berjalan-jalan (19 Nov 2026)
- Pemilik mencoba dunia 2.0 di panel dan melihat Naufal, Ruby, dan Ai di tengah jalan. Diukur: Ruby dan Naufal tepat di Jalan Gerbang Kampus (K53). Perbaikan: `npc_strolls` di data (A*, tanpa jalan), `STROLL` di `index.html` (berjalan bolak-balik, berhenti bila pemain dekat), validator `check-city` (tidak menyentuh jalan/simpul/rel/gedung/kampus), koridor bebas lampu, pohon, dan pengisi. Terverifikasi di game (tidak ada NPC di jalan; mereka bergerak), `test-buildings` 21 gedung dan `test-npc-reach` 48 NPC lolos di halaman segar, Node lolos.
- Catatan uji: menjalankan tes browser pada save yang sudah berisi progres (mis. dialog Ruby selesai) bisa membuat dialog tidak terpicu; selalu mulai dari `localStorage.clear()`.

## Fluent City 2.0.1: peluncuran, dunia 2.0 menjadi bawaan (19 Nov 2026)
- Permintaan pemilik: "launching v2 dan sudah bisa dimainkan, update indexnya". `WORLD2` di `index.html` kini aktif kecuali `?world=1` (K54). Diverifikasi di panel: tanpa parameter = dunia 2.0 (mulai di depan Apartemen baru, penduduk berjalan-jalan, tanpa galat konsol); `?world=1` = dunia 1.0 (mulai di x -16,4 z 4,5). Komentar uji diperbarui. Kode 1.0 tidak dihapus. Semua tes Node lolos; tes browser tidak diulang (perilaku tiap dunia tidak berubah, hanya pilihan bawaan). Tag `v2.0.1`.

## Fluent City 2.0.2: taksi dan mobil pribadi (19 Nov 2026)
- Laporan pemilik: taksi tak bisa dipanggil, tak ada mobil pribadi. **Taksi:** diproduksi ulang di game dengan E sungguhan: tak ada respons. Penyebab: papan E halte ber-`place` id gedung dan ikut berpindah bersama gedung (K55). Perbaikan satu baris + tiga halte baru. **Mobil:** dua mobil pribadi diparkir (samping Apartemen dan parkiran kampus) + jalan sambungan gerbang kampus.
- **Tes:** `test-world2` bagian D2 (baru): E dari tujuh tiang memanggil taksi, dua mobil dinaiki, dikendarai (8,2 m dan 5,1 m dalam 2 dtk), dan ditinggalkan; seluruh `test-world2` lolos (juga spine, pintu, taksi penuh, lalu lintas), `test-buildings` 21 gedung lolos, Node lolos. Tertunda sesuai pemilik: kereta/stasiun, bus, rancangan lantai Skyline Tower.

## Rancangan kereta (19 Nov 2026, belum dibangun)
- Rancangan ditulis di PLAN.md 7.4f (4 stasiun kecil, lift = layar memudar ke mode peron, tujuan dipilih seperti taksi, kamera mengikuti kereta, bolak-balik di rel yang ada). Menunggu persetujuan default sebelum dibangun.

## Fluent City 2.1.0: kereta yang bisa dinaiki (19 Nov 2026)
- Dibangun sesuai PLAN.md 7.4f (K56): data stasiun (`gen-world2-data.js`, validator `check-city`), kios dan lift (`buildWorld2Extras`), jadwal kereta (`updateTrain2`, `trainGo`), perjalanan (`RAIL`: lift, peron, pilih tujuan, kamera jendela, tiba), tes D3 di `test-world2`. Terverifikasi di game dengan tombol sungguhan: Fluent Central → Harbor (14 dtk menunggu, 26 dtk di kereta, pemain tiba di lift Harbor, mode play).
- Catatan uji: panel pratinjau kadang sangat lambat (kereta bergerak pelan karena jarang ada frame); tes memakai `L.step` agar deterministik.
- Belum: bus, lantai Skyline Tower, rute lingkaran, suara kereta.

## Fluent City 2.2.0: bus (19 Nov 2026)
- Dibangun sesuai PLAN.md 7.4g (K57): data rute dan halte, validator (`check-city`: simpul bersambung, bukan jalan lokal, halte di dalam ruas), bus berjalan (`BUS`, `busStep`), halte dan antrean, naik/turun (`openBusStop`, `openBusChoices`), tes D4 di `test-world2`. Diverifikasi di game: semua bus bergerak 850-1.050 m dalam 4 menit; E di halte Apartemen → menunggu 61 dtk → pilih halte → tiba dan turun (tes D4: kelima rute).
- Cacat saat membangun: halte "Pocket Park" semula diberi indeks ruas keliru (x -170 bukan -99); ditangkap saat uji dan diperbaiki di data.
- Belum: lantai Skyline Tower, rute lingkaran kereta, suara kendaraan, rute bus di peta penuh.

## Perbaikan bus (19 Nov 2026, permintaan pemilik; tidak diuji oleh Claude atas permintaan pemilik)
- Peta penuh menampilkan rute bus berwarna (garis per rute, titik halte, legenda "Rute bus"; minimap menampilkan garis tipis). Kamera di dalam bus kini bertransisi halus dari/ke kamera biasa (0,9 dtk masuk, 0,7 dtk keluar), bukan langsung berpindah. Perubahan hanya tampilan; pemilik yang menguji.

## Kompleks apartemen tiga tower (19 Nov 2026)
- PLAN 7.4h, K58. Tower 1: lobi, lift, lorong, kamar 202; tower 2 dan 3 kosong. Dicek di game dengan tombol sungguhan: pintu jalan -> lobi -> lift (lantai 3-5 "Belum dibuka") -> lantai 2 -> 202 (interior lama) -> keluar ke lorong -> kamar 201 "Kamar ini belum dibuka" -> lift ke lobi -> jalan. Tes penuh browser (test-world2, test-buildings) belum dijalankan ulang setelah perubahan ini; tesnya sudah disesuaikan (apartemen -> apartment_lobby).

## Revisi kompleks apartemen (19 Nov 2026)
- K59. Dicek di game dengan tombol sungguhan untuk ketiga tower: pintu jalan -> lobi -> lift (daftar Lantai 1-5) -> lantai 5 -> kamar 502 (interior lama) -> keluar kembali ke lantai 5 -> lift ke lobi -> jalan. Tes browser penuh tidak diulang.

## Kereta layang lingkar, tahap 1 (19 Nov 2026)
- PLAN 7.4i, K60. Cadangan: backups/index-2026-11-19-sebelum-kereta-layang.html. Diperiksa di game: dimuat tanpa galat, tiang dan dek terlihat, kereta berputar, V mengunci kamera dan menghentikan kereta, Esc melepas. Tes browser penuh tidak dijalankan.

- 19 Nov 2026: tahap 2 kereta layang (rel lama dibuang, 6 stasiun, kereta bisa dinaiki), sudut lintasan halus, Stasiun Fluent dipindah ke blk_riverside. test-world2 D3/F ditulis ulang untuk kereta layang; belum dijalankan penuh (pemilik yang menguji).
- Gedung latar mundur >= 11 m dari kereta layang; kereta dipercepat (15 m/dtk jalan, 40 dipanggil, 26 membawa penumpang, berhenti 8 dtk). Belum diuji pemilik.
- Kios stasiun layang kini setinggi dek (7 m) menyatu dengan peron; belokan lintasan radius 26 m dan arah kereta dihaluskan di pathAt. Belum diuji pemilik.
- Kereta layang masuk peta penuh dan minimap (garis rel putus-putus, stasiun persegi kuning, legenda).
- Stasiun layang Fluent Central digabung dengan gedung Stasiun Fluent: lift ke kereta ada di dalam gedung (dinding timur ruang tunggu), keluar di depan pintu; tidak ada kios lift di luar. Belum diuji pemilik.
- Mobil pribadi: kecepatan maks 50 km/j (Shift: 79 km/j), setir berputar pelan dan belokan makin tumpul saat kencang, M membuka peta dari mobil.
- Lampu lalu lintas, tanda P, dan papan nama jalur pejalan kaki dipindah ke trotoar (di luar badan jalan), termasuk di gerbang kampus.
- 22 Nov 2026: Fluent Mall tahap 1 (bangunan luar, atrium kaca, plaza + air mancur, parkir bertingkat timur, papan nama, pintu belum dibuka). Validator 7.4k ditambah. Belum diuji pemilik.
- 22 Nov 2026: Fluent Mall tahap 2 (4 lantai bertumpuk, void 32 x 18 m, lift kaca 4 lantai, 6 eskalator, plang nama lantai, area rooftop lounge kosong). Uji simulasi: naik E1-E3 sampai lantai 4 dan turun E4-E6 tanpa tombol, lift ke lantai 3, void tertahan pagar, keluar lewat pintu. Belum diuji pemilik.
- 22-23 Nov 2026: revisi mall: lantai 6 m (badan 24 m), void 48 x 22 m, eskalator lebih landai (run 14,7 m), 12 lampu kuat + panel lampu langit-langit + cahaya ruang mall. Uji simulasi enam eskalator lolos.
- 23 Nov 2026: Fluent Mall lantai 1 (FreshMart, Retail, Bank, Post Office, Information Desk) + NPC Wulan, Reza, Citra, Bimo, Nadia dengan dialog perkenalan 2 giliran. Uji: berjalan masuk tiap toko lewat pintunya dan dialog terbuka; NPC tidak aktif dari lantai 2.
- 23 Nov 2026: mall lantai 1 lebih ramai (stand, ATM, panggung promo, pengunjung), lift rata di dinding, lantai 2-4 diisi 12 tempat + 12 NPC. Uji: 12 dialog terbuka setelah berjalan dari pintu toko, lift ke lantai 4, enam eskalator naik-turun.
- 23 Nov 2026: ramp parkir mall bisa dinaiki mobil dan jalan kaki (uji: naik P1->P4 dan turun lagi tanpa tabrakan, jalan kaki turun ramp, tepi dek menahan); pengunjung mall berjalan dan masuk toko di keempat lantai (uji 90 dtk: median 29 m, kunjungan toko di semua lantai).
- 23 Nov 2026: gedung parkir mall dirancang ulang (spiral naik dan turun terpisah, ENTRANCE/EXIT, mobil terparkir di tiap lantai, mobil hiasan naik-turun, lift parkir). Uji: masuk dari ENTRANCE, spiral naik P1->P4 tanpa tabrakan, spiral turun P4->P3 dengan tahan D, P3->P1, keluar lewat EXIT ke jalan, lift parkir P1->P3.
- 23 Nov 2026: spiral parkir diperlebar (naik R 7 m di utara, turun R 5,2 m di depan dan keluar ke jalan), ENTRANCE pindah ke barat, kamera kejar di spiral, pemain disembunyikan di spiral. Uji: masuk ENTRANCE, naik P1->P4 tanpa tabrakan, turun P4->jalan.
- 23 Nov 2026: spiral parkir disetir manual dan mulus, penghalang mulut dibuang, gerbang barat ENTRANCE/EXIT, pintu P4 <-> mall lantai 4. Uji dengan sopir otomatis yang menyetir manual: P1 -> P4 lewat spiral naik, P4 -> P3 -> P2 -> P1 lewat spiral turun, keluar lewat gerbang barat ke jalan; pintu P4 ke mall lantai 4 dan balik.
- 23 Nov 2026: pengunjung mall melangkah (fase langkah maju sesuai kecepatan; sebelumnya kaki diam sehingga tampak menyeret). Uji: sudut pinggul berayun ±0,4-0,5 rad saat berjalan.
- 23 Nov 2026: Fluent Mall: 50 kosakata (place mall), 17 dialog lanjutan 'Di toko' dengan kata baru, papan kata di lobi lantai 1, mall selalu terbuka untuk misi harian dan masuk daftar misi (J), hitungan percakapan dipisah: kota dan mall.
- 23 Nov 2026: pengunjung mall berjalan di lajur kanan (geser 0,5 m) dan menunggu sebentar bila ada orang/pemain di depan (maks 1,6 dtk, lalu jalan agar tidak macet). Uji 30 dtk: tumpang-tindih 0,03 per pengecekan, median 23 m.
- 23 Nov 2026: kelancaran mall: pengecekan orang di depan tiap 3 frame bergiliran, animasi tubuh pengunjung jauh/lantai lain 1 dari 4 frame. Ukur (simulasi step): mall 10,1 -> 3,4 ms per frame; kota sekitar 2-4,7 ms; draw call mall 747, kota 979.
- 23 Nov 2026: bantuan setir di spiral parkir: tanpa A/D mobil mengikuti lengkungan dan kembali ke tengah lajur (A/D tetap mengalahkan bantuan). Uji: hanya W dari mulut P1 sampai hampir P4, 0 tabrakan, jari-jari stabil 7,4 m.
- 23 Nov 2026: tiang kereta layang: pencarian geser diperluas sampai 8 m, dan tiang portal di samping lintasan bila perlu. Hasil: 114 tiang, 0 gagal, bentang maks 20,5 m (dulu 27 m).
- 23 Nov 2026: Skyline Tower 8 lantai (lift pilih lantai, 7 ruang baru, 7 NPC dengan dialog perkenalan) dan skybridge mall lantai 4 <-> Skyline lantai 6. Uji: lift ke lantai 6, pintu skybridge dua arah, NPC lantai 8 bisa diajak bicara.
- 23 Nov 2026: uji menyeluruh test-world2: (1) bug lama rute bus: lajur bus dibalik saat ruas dilalui terbalik, sehingga bus berlawanan arah berada di lajur yang sama dan macet selamanya. Diperbaiki; semua 10 bus kini bergerak 556-668 m per 150 dtk. (2) Ikon peta dan tujuan taksi Fluent Mall menunjuk pintu skybridge di dalam Skyline Tower; pencarian pintu tempat kini hanya pintu di kota. (3) Uji kereta tahu lift Central di dalam gedung stasiun; uji collider mengabaikan collider khusus lantai. (4) Tabrakan mobil NPC naik (1-7 per 90 dtk) karena bus kini di lajur yang benar; ambang uji 10. Kegagalan pintu/taksi/kereta lain di uji adalah soal waktu saat pane browser tersembunyi (diuji ulang manual: hotel, garage, gym masuk dan keluar normal).
- 23 Nov 2026: gerbang parkir mall: tiang di lajur keluar dibuang, tiang gerbang di luar lajur, palang tegak, gerbang dan mulut ke Jalan Niaga dilebarkan. Uji: keluar dari P1 belok ke barat lancar; jalur dari sisi spiral setelah pelebaran belum diuji ulang.
- 23 Nov 2026: Skyline Tower ditukar posisi dengan Bay Clinic (struktur, NPC, interior tetap; hanya pose). Skybridge kini 28,5 m dan setinggi lantai 2 (mall lantai 2 <-> Skyline lantai 2) karena Skyline Tower hanya 13 m. Aturan masterplan 'Skyline dekat Commercial Plaza' dicabut. Stasiun kereta layang ke-7 'Stasiun Fluent Mall' di perempatan Jalan Niaga x Jalan Timur (196, -109).
- 23 Nov 2026: Balai Kota, Kantor Polisi (7 mobil polisi, Pak Joko di pelataran), RS Fluent City (2 ambulans, helipad), interior dengan petugas berdialog, Taman Kota dan jalur hijau di lahan barat daya. Uji: masuk/keluar ketiga gedung, keempat NPC bisa diajak bicara.
- 23 Nov 2026: pengembangan kampus (2 asrama, gedung olahraga, student center, perpustakaan kampus, lapangan sepak bola) di utara blok kampus; gerbang parkir mall dilebarkan lagi (uji: masuk dari Jalan Niaga dan keluar dari sisi spiral ke timur lancar).
- 23 Nov 2026: Fluent City Hall (nama Inggris) di utara Central Park; Language Academy dan Perpustakaan pindah dekat Rumah Tetangga; Police Station di selatan Central Park; RS maju ke Avenue Tengah; 2 mobil patroli polisi keliling kota. Uji: masuk/keluar 5 tempat, tanpa tumpang tindih jalan, patroli bergerak 75-103 m per 20 dtk.
- 23 Nov 2026: jalur lobi Fluent Mall setengah elips (masuk barat, keluar timur, lewat bawah kanopi), 3 parkir VIP di dalam lengkung, air mancur maju. Uji: carFits benar di 65 titik sepanjang lengkung dan di petak VIP kosong.
- 23 Nov 2026: Fluent City Hall 4 lantai potongan (Public Lobby, Administration, Government Services, Executive Floor), 23 ruang, 20 pintu E, lift + tangga, 11 NPC baru (Mayor Hartono, Deputy Mayor Sinta, 9 staf) dengan 15 dialog. Uji: masuk dari kota, lift ke 4F, buka pintu Mayor's Office, dialog Wali Kota terbuka; tangga 1F->2F hanya menawarkan lantai bersebelahan; pintu keluar hanya di 1F. test-world2 lengkap belum dijalankan ulang.
- 23 Nov 2026: parkir City Hall (timur gedung, 9 petak, 2 khusus MAYOR/OFFICIAL, masuk/keluar Jalan Akademi) dan kamera potongan di dalam City Hall (selalu di luar muka terbuka, menghadap utara, di bawah plafon lantai pemain) + pelataran/taman di depan potongan. Uji: carFits di lorong dan petak kosong; sopir otomatis dari Jalan Akademi masuk sampai ujung lorong (masuk petak butuh manuver mundur); kamera di 1F dan 4F menampilkan ruang lewat kaca tanpa tertutup pelat.
- 23 Nov 2026: kamera City Hall dikembalikan ke kamera orang ketiga yang mengikuti pemain (revisi pemilik: kamera dari luar gedung kurang cocok); kemiringan dibatasi 21 derajat agar kamera tetap di bawah plafon lantai. Uji: di Mayor's Office 4F dengan pitch dipaksa 0,9 -> 0,37, kamera 3,6 m di atas lantai (plafon 3,88 m), jarak penuh 5,5 m.
- 23 Nov 2026: kosakata City Hall per lantai (4 tempat x 50 kata, 200 kata di vocab.json = 1600), papan kata per lantai, 10 benda berlabel per lantai (lv), menu topik untuk 11 NPC City Hall (21 dialog topik baru, 4 topik lama diberi judul), sapaan per karakter, tools/check-cityhall.js. Uji: sync-dialog, check-npc, check-kampus, check-cityhall, check-reading, check-bram, check-city lolos; sintaks JavaScript index.html valid. Belum diuji di browser: menu topik City Hall, papan kata per lantai, label benda per lantai.
- 24 Nov 2026: taman tengah jadi Fluent City Grand Square (PLAN.md 7.5a): 8 zona, gerbang dan papan baru, 4 NPC berdialog (Leo, Hana, Omar, Rosa duduk) + 1 pengunjung duduk dekoratif. NPC taman memakai tempat 'grandsquare' yang selalu terbuka (tempat 'park' terkunci sampai A2 sehingga dialog sempat tertolak). Lintasan jogging digeser 6 m dari tepi karena pohon dan lampu trotoar Avenue Tengah/jalan selatan ada di 3,7 m. Uji: lintasan jogging, spine, jalur x -6 dan z 0, jalur penghubung sepeda bebas penghalang (kecuali tiang papan bermarker di 21,1, 82,4 yang menyentuh tepi dalam lintasan); tidak ada collider kotak saling tumpang atau menimpa jalan; 4 NPC aktif dalam jarak bicara, dialog Rosa terbuka. test-world2 lengkap tidak selesai karena pane browser tersembunyi (bagian pintu gagal karena waktu).
- 24 Nov 2026: Grand Square revisi (PLAN.md 7.5b): jalur sepeda hijau 2,4 m di sisi dalam lintasan jogging (offset -1,32..-3,72 m), garis pemisah 0,12 m, simbol sepeda, 6 zebra; zona diperbesar (plaza 1,4x, skate 1,5x, playground 1,4x + bak pasir + komidi putar, amphitheater 5 tingkat, pavilion piknik, gazebo 1,4x, 3 rak sepeda); kolam ke x -28, oval ke (36, 58,5); pohon acak 120 -> <=40 (jarak 9 m, r 22 m pusat kosong); 7 pohon lapangan dunia 1.0 di pusat taman tidak dibuat di dunia 2.0; lampu/bangku/tempat sampah spine yang jatuh di lintasan dibuang. Uji: lintasan jogging dan jalur sepeda bebas penghalang kecuali tiang halte bus 'Stasiun Fluent Central Barat' (21,1, 82,4) yang sudah ada; tidak ada collider kotak saling tumpang; 4 NPC tetap. Sepeda yang bisa dinaiki belum ada di game.
- 24 Nov 2026: sepeda yang bisa dinaiki (PLAN.md 7.5c): 3 stasiun sepeda di jalur hijau + 3 rak di sirkuit oval, E naik/turun, W kayuh (22 km/j, Shift 32 km/j), S rem/putar balik, A D geser di lajur, M peta. Uji: naik di stasiun selatan, 10 dtk mengayuh menempuh 52 m dan berbelok di tikungan barat daya, rem sampai 0, putar balik, geser kanan 0,85 m tetap di lajur; turun di sisi dalam jalur (bukan lintasan jogging); naik di rak oval dan 20 dtk tetap di oval.
- 24 Nov 2026: City Hall mundur 11,4 m (badan z -122,4..-110,4, dalam 12 m), teras/kanopi lobi 22 x 6,5 m, jalur lobi setengah elips (a 18, b 11,4, lebar 6 m) dari Jalan Akademi, 3 petak VIP (2 mobil dinas), tiang bendera pindah ke barat sumbu pintu; spine di belakangnya digeser ke z -125 (lewat gen-world2-data.js, keluaran sama persis kecuali perubahan ini). Uji: carFits di 57 titik lajur dan petak VIP kosong; spine baru bebas penghalang; pintu City Hall masuk dan keluar normal; parkir City Hall tetap.
- 24 Nov 2026: Police Station interior 2 lantai potongan (PLAN.md 7.4ab): 1F Reception (meja melengkung, logo), Citizen Service (2 loket), Holding Room (jeruji lantai-plafon, pintu terkunci), Patrol Office; 2F Investigation, Evidence, Briefing, Detective Office, Chief's Office; tangga timur dengan pagar pegangan; 5 NPC baru (Officer Rizal, Detective Arman, Chief Surya, Bu Wati, Pak Rudi) + Bu Sari pindah ke Reception dengan dialog baru; kosakata police_1f/police_2f 100 kata (tools/check-police.js). Uji: masuk dari kota, bicara Bu Sari dan Officer Rizal, papan jeruji terkunci, tangga ke 2F, buka pintu Chief's Office dan Detective Office, dialog Chief Surya terbuka, papan kata 2F. Kursi depan meja patroli dan detektif dipindah ke samping karena menghalangi jarak bicara.
- 24 Nov 2026: Jalan Akademi jadi boulevard 14 m (2 lajur per arah) sepanjang AV-AE, melebar ke utara (simpul AV/AE ke z -96,4; tepi selatan dan Grand Square tetap). City Hall, parkir City Hall, dan Fluent Junior High mundur 8 m; spine belakang City Hall ke z -133,5; gen-world2-data.js diberi titik antara (18,5, -110,5)/(18,5, -85,5) supaya spine tetap menyeberang Jalan Akademi di x 18,5 (tanpa itu A* memutar lewat timur); tepi selatan education_plaza -116 -> -124. Uji: check-city/police/cityhall lolos; lajur AV>AE dan AE>AV kelas boulevard (offset 3 m); jalur lobi City Hall dan parkir bebas; spine bebas penghalang; lalu lintas 30 dtk tanpa tabrakan dan tanpa mobil macet.
- 24 Nov 2026: pohon/lampu trotoar Jalan Akademi tidak lagi ditanam di pelataran lobi City Hall + parkirnya dan di muka Junior High (dua pohon di mulut jalur lobi di (-34,8, -106) dan (-2,8, -106) hilang); papan kosakata City Hall rata di muka timur dinding sekat x 14,11, z -2,4 di belokan menuju lift (sebelumnya x 13,95, terbenam di dinding). Uji: tidak ada pohon di jalur lobi dan di muka Junior High, carFits jalur lobi lolos, papan terlihat di samping pintu lift (tangkapan layar), check-cityhall lolos.
- 25 Nov 2026: tata letak kampus v2 (masterplan-kampus-v2.md, PLAN.md 7.4af) dalam 4 tahap: zona utara (GOR, lapangan bertribun, Asrama A/B, Perpustakaan Kampus, Student Center), enam gedung jurusan 34 x 16 m + Rektorat 38 x 20 m, Taman Tengah dengan dua gazebo, Plaza Utama dengan air mancur, jalur pejalan kaki, gerbang, parkir; peta memakai posisi baru. Titik asal kampus dunia 2.0 = sudut barat laut blok (-195,61 / -195,61). Gerbang v 150,5..154,5 dan parkir v 144..155 (bukan 156..160 / 146..160) karena pedestrian spine di v 158,1. Uji statis: tanpa tumpang tindih, >= 5 m dari jalan, jalur dan depan pintu bebas; check-city, check-kampus, check-npc lolos; node --check lolos. Belum diuji di browser (sesuai permintaan).
- 25 Nov 2026: semua jalan dunia 2.0 2 lajur per arah (PLAN.md 7.4ae): kelas sendiri road_network_2_0.classes (collector/local 12 m offset 4,5; boulevard 14 m offset 5,4), dunia 1.0 tidak berubah. Simpul tepi digeser (r_G, r_E, r_K, r_P, r_M, r_S), blok menyusut; bangunan terdampak mundur (Cafe, Clinic, Terminal, Office, Minimart, Salon, Garage, Post Office, Restaurant, Apartment, School, Library, Station, Market); Commercial Plaza menyempit 2,3 m tiap sisi. traffic.js: lajur dalam untuk menyalip (sh), kantong parkir ruko relatif ke tepi jalan lebar (bs), trim persimpangan dinamis hwMax + 3,2; belokan bus/taksi memakai roundCorners (busur r 8/7) dan arah pathAt hanya dicampur 4 m di ujung segmen, jadi tidak miring lagi. D9 check-city dilonggarkan ke 16 m (Cafe ke taman); parkir kampus berhenti di v 154 karena pedestrian spine pindah ke z -39,5. Uji: check-city/kampus/npc/police/cityhall lolos, test-traffic 1.0 lolos, simulasi 2.0 5 seed 0 tabrakan; browser 5174: kantong parkir bebas bangunan, tidak ada bangunan di jalan, galat arah bus p50 0 / p95 2,4 / maks 9,4 derajat, 0 tabrakan, konsol bersih.
- 25 Nov 2026: tata letak kampus v3 (masterplan-kampus-v3.md, PLAN.md 7.4ag, K70) dalam 5 tahap. (1) Bangunan: lapangan + Gedung Olahraga di utara, Asrama A/B di utara Komunikasi, Rektorat di belakang tengah (u 40..70 v 33..49, pintu selatan), Perpustakaan Kampus + Student Center di timur Rektorat, gedung jurusan 25 x 14 m dengan jarak 8 m. (2) Jalan: jalan keliling dalam kampus, jalan masuk gerbang dua lajur dengan trotoar sampai tepi blok, gerbang u 44,5..65,5, satu parkir mobil timur (u 107..123 v 74..104, masuk dari jalan timur; mobil pemain di petak barat); parkir motor dihapus; pedestrian spine dialihkan (depan gerbang z -39,5 -> Avenue Tengah -> tepi barat Grand Square x -49,5 -> belakang City Hall), 960 m, 8 zebra. (3) Jalur pejalan kaki (CAMPUS_PATHS, dipakai dunia 3D dan peta), Taman Tengah dengan air mancur u 55 v 86 dan dua gazebo, Plaza Utama dengan tiang bendera, zebra trotoar gerbang. (4) Jalur sepeda hijau mengelilingi taman, dua pos sepeda (4 sepeda) di Plaza Utama, rute sepeda bebas di seluruh kampus. (5) Language Academy di kampus u 107..123 v 32..68 (12 m, pintu selatan), lahan lama jadi taman kecil + papan pindah. Uji statis: tidak ada tumpang tindih atau keluar blok, jarak gedung sesuai tabel, jalur tidak menembus gedung, depan setiap pintu di jalur/jalan; check-city/kampus/npc/police/cityhall/bram/reading lolos; node --check lolos. Belum diuji di browser (sesuai permintaan).
- 25 Nov 2026: kampus v3 revisi 1 + uji browser (5174). Jalan barat kampus u 4..8 (bebas tiang kereta layang u 2,5), Language Academy u 109..123 (5 m dari Perpustakaan Kampus/Student Center), kios Stasiun Kampus ke z -46,6 (tidak lagi di jalan selatan), pohon/lampu kota tidak di blok kampus, papan node spine tidak di trotoar gerbang. Uji: tanpa galat konsol; tidak ada penghalang di jalur/jalan kampus kecuali tiang halte bus dan tiang lampu lalu lintas Avenue Tengah di tepi luar jalan timur (sisa lebar 4,4 m); pintu Language Academy masuk/keluar (keluar di u 117 v 69,3 menghadap selatan; terkunci di bawah A1 seperti biasa); sepeda dari pos Plaza Utama: tabrakan rak/bangku benar, kecepatan maks 9,0 m/s; mobil dari Jalan Gerbang Kampus lewat gerbang, jalan selatan, jalan timur, masuk parkir tanpa benturan.
- 25 Nov 2026: Student Dormitory A Tahap 1 (rancangan-asrama-a.md, PLAN.md 7.4ah). Pintu masuk muka selatan Asrama A (papan "segera dibuka" hanya dihapus untuk A); interior 4 lantai pola apartemen di x 9000..9180 dengan lift ke semua lantai dan tangga (lantai bersebelahan); lantai 1 Lobby + Reception, Cafeteria, Common Room; lantai 2-4 lorong kosong. Teks dalam game bahasa Inggris. Uji: node --check lolos, check-city/kampus lolos, pemeriksaan statis depan pintu di jalur. Tidak diuji di browser (sesuai permintaan).
- 25 Nov 2026: Student Dormitory A Tahap 2 (rancangan-asrama-a.md, PLAN.md 7.4ah). Lantai 2: Shared Kitchen di ujung barat (kompor, kulkas, wastafel, meja makan bersama, dua mahasiswa dekoratif), lorong dengan 6 pintu kamar 201-206 (papan dua nama penghuni tiap pintu). Room 202 bisa dimasuki: ruang jauh tersendiri (x 9300) dengan bunk bed, 2 meja belajar + kursi, lemari, rak buku kecil, jendela, dua mahasiswa dekoratif (Kevin + teman sekamar, dialog menyusul Tahap 3). Kamar 201, 203-206 terkunci (papan "Locked" menampilkan nama penghuni). Directory lantai 1 diperbarui. Uji: node --check lolos, check-city/kampus/npc lolos, tidak ada id ganda di seluruh skrip. Tidak diuji di browser.
