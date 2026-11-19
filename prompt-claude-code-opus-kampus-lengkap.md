# Prompt untuk Claude Code (Opus): Fluent University, versi lengkap

Kerjakan seluruh pekerjaan kawasan Fluent University di `index.html` (folder lingo) sampai selesai dalam satu sesi. Gunakan model Opus. Ini bukan tahap kerangka. Semua bagian di bawah harus jadi dan teruji.

## 1. Baca dulu, sebelum mengubah apa pun

- PLAN.md (bagian 2b, 2c, langkah 11b, dan "Masih terbuka")
- CATATAN.md (status build terbaru)
- fase-kampus-tahap1.md (aturan denah, gedung, penghubung kota)
- fase-npc-pilot.md (format NPC dan dialog)
- kampus_dosen_dan_papan_penghormatan.md (nama gedung, papan penghormatan, daftar NPC kampus)
- campus_layout.json (koordinat denah)
- campus_vocab_rectorate.json dan campus_vocab_faculty_*.json (6 file, masing-masing 50 entri dengan 10 objek)
- npc_kampus_profiles.json dan npc_kampus_dialog_intro.json
- Cara index.html memuat vocab, NPC, dan dialog untuk tempat yang sudah ada (Kafe, Perpustakaan, Pasar). Ikuti pola yang sama.

Backup index.html sebelum mengubah. Simpan sebagai index.backup-kampus.html.

## 2. Keputusan yang sudah final (jangan ditanyakan ulang)

- Tujuh bangunan bisa dimasuki dengan tombol E: enam gedung jurusan dan Rektorat.
- Gerbang, jalan, plaza, lapangan, taman, dan parkir hanya dekoratif.
- Enam jurusan. Sisi barat: Komunikasi, Psikologi, Antropologi. Sisi timur: Ekonomi, Ilmu Budaya, Filsafat. Ekonomi termasuk humaniora.
- Nama universitas: Fluent University.
- Rektorat bisa dimasuki. Satu gedung berisi Ruang Rektor dan Ruang Wakil Rektor.
- Tokoh nasional hanya muncul di papan penghormatan. Tidak ada NPC atau dialog dengan nama tokoh nyata.
- Setiap gedung punya satu dosen. NPC dosen kedua belum dibuat.
- Penghubung ke kota mengikuti fase-kampus-tahap1.md. Gerbang menjadi tujuan taksi "Fluent University (gerbang)".

## 3. Peta dan bangunan

- Pasang tujuh bangunan sesuai campus_layout.json.
- Nama jurusan atau rektorat tampil di papan nama fasad, di peta utama, dan di minimap.
- Tekan E di pintu masuk untuk masuk ke interior. Pesan "Segera dibuka" dihapus.
- Transisi masuk dan keluar sama dengan gedung lain. Saat keluar, pemain muncul di depan pintu.

## 4. Papan penghormatan

- Di depan tiap gedung dan rektorat ada papan kecil berisi nama tokoh dan keterangan singkat. Teksnya sama persis dengan tabel bagian 1 di kampus_dosen_dan_papan_penghormatan.md.
- Di dalam interior, papan yang sama terpasang di dinding dekat pintu.
- Papan bisa dibaca dengan E. Papan tidak menghalangi jalan.

## 5. Interior

Setiap gedung jurusan punya:
- Ruang kelas dengan 10 objek dari kolom object_anchor di file vocab-nya. Setiap objek diberi label.
- Ruang dosen dengan meja, dan dosen sebagai NPC.

Rektorat punya:
- Ruang Rektor: meja rektor, kursi kulit, bendera, dan Prof. Hendrik Santoso di balik meja.
- Ruang Wakil Rektor: meja, rak, dan Dr. Ayu Lestari.
- Ruang rapat dengan meja rapat dan sofa tamu.
- Sepuluh objek rektorat tersebar di ruangan itu.

Denah interior sederhana. Tidak perlu rumit, tetapi setiap objek harus mudah ditemukan.

## 6. Kosakata

- Gabungkan 350 entri dari tujuh file campus_vocab_* ke vocab.json. Jangan menimpa entri lama. Id sudah unik: fkom_, fpsy_, fant_, fecon_, fbud_, ffil_, dan rekt_. Pastikan tidak ada id yang bentrok.
- Setiap objek yang diberi label, bila didekati dan ditekan E, menampilkan kata, arti Indonesia, dan contoh kalimat. Pola ini mengikuti kafe dan perpustakaan yang sudah ada.
- Semua 50 kata tiap gedung bisa diakses lewat objek-objeknya.

## 7. NPC dan dialog

- Delapan NPC dari npc_kampus_profiles.json: rektor, wakil rektor, dan enam dosen. Tempatkan di ruangannya masing-masing.
- Pakai model dan gaya NPC yang sudah ada. Nama NPC sama dengan profil (nama fiktif).
- Dialog intro dari npc_kampus_dialog_intro.json, dengan pilihan best, ok, dan rude. Feedback dan relasi mengikuti sistem yang sudah ada.
- Sapaan memakai relasi_sapaan dari profil sesuai tingkat relasi.
- Setiap kata di new_words harus ada di vocab dan tempat yang sama.

## 8. Validasi (wajib sebelum selesai)

Tulis skrip validasi lalu jalankan. Periksa: node dan next valid, rating lengkap (best, ok, rude), accept ada untuk best dan ok, new_words ada di vocab dengan place yang sama, dan dialog_ids pada profil ada. Tidak boleh ada error.

## 9. Uji

Jalankan game di browser headless (Playwright atau sejenisnya). Lakukan untuk setiap gedung: masuk dengan E, cek objek dan labelnya, baca satu kata, lalu keluar. Lakukan untuk setiap NPC: ajak bicara, pilih best, ok, dan rude, lalu pastikan respons dan relasi berubah. Pastikan console tidak menampilkan error. Simpan hasilnya ke KAMPUS_TEST.md.

## 10. Dokumen

- Update PLAN.md: status kampus menjadi selesai, daftar file baru, dan keputusan final.
- Update CATATAN.md: satu baris status build.

## Jangan

- Mengubah tempat, NPC, atau dialog yang sudah ada.
- Menambah dosen kedua atau dialog topik dan deep. Itu ditunda.
- Membuat NPC atau dialog dengan nama tokoh nyata.

## Laporan akhir

Berikan daftar file yang diubah, hasil validasi, hasil uji per gedung dan per NPC, dan hal yang belum selesai beserta alasannya. Jika ada hal yang ambigu dan tidak tercantum di atas, pilih yang paling masuk akal, catat di PLAN.md, lalu lanjutkan.

## Checklist penerimaan (semua harus terpenuhi)

- Tujuh bangunan bisa dimasuki dengan E, dan namanya tampil di peta dan minimap.
- Enam jurusan dan rektorat: setiap gedung 10 objek berlabel, total 350 kata tersedia.
- Delapan NPC bisa diajak bicara, dialog pilihan berjalan, dan relasi berubah.
- Papan nama dan papan penghormatan tampil di luar dan di dalam gedung.
- Validasi lolos, uji headless lolos, PLAN.md dan CATATAN.md diperbarui.
