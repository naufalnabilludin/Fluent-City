# Kampus Fluent University: Dosen, Rektor, dan Papan Penghormatan

Status: draf v2 (17 Nov 2026). Nama dosen dan rektor fiktif, sesuai pola NPC lain. Nama tokoh nasional hanya dipakai di papan penghormatan gedung. Tokoh nyata tidak menjadi NPC dan tidak punya dialog.

## 1. Gedung dan papan penghormatan

Nama utama gedung tetap nama jurusan. Papan penghormatan di depan tiap gedung memuat nama tokoh dan keterangan singkat.

| Gedung | Nama utama | Papan penghormatan | Keterangan singkat |
|---|---|---|---|
| Gedung 1 | Komunikasi | Muhammad Alwi Dahlan (1933-2024) | Dikenal sebagai bapak ilmu komunikasi Indonesia. Doktor komunikasi pertama di Indonesia. Menteri Penerangan, 16 Maret - 21 Mei 1998. |
| Gedung 2 | Psikologi | Fuad Hassan (1929-2007) | Psikolog. Menteri Pendidikan dan Kebudayaan, 3 Juni 1985 - 17 Maret 1993. |
| Gedung 3 | Antropologi | Koentjaraningrat (1923-1999) | Dikenal sebagai bapak antropologi Indonesia. Mengajar di Universitas Indonesia sejak 1956. |
| Gedung 4 | Ekonomi | Emil Salim | Ekonom. Menteri pertama yang menangani lingkungan hidup di Indonesia, 1978-1993 (dengan beberapa nama jabatan). Masih hidup per 2026, jadi jangan tulis "wafat". |
| Gedung 5 | Ilmu Budaya | Kuntowijoyo (1943-2005) | Sejarawan, budayawan, dan sastrawan. Guru besar sejarah Universitas Gadjah Mada. |
| Gedung 6 | Filsafat | Nurcholish Madjid (1939-2005) | Cendekiawan muslim, dikenal sebagai Cak Nur. |
| Rektorat | (administrasi) | Daoed Joesoef (wafat 2018) | Menteri Pendidikan dan Kebudayaan, 1978-1983. Tidak dinyatakan sebagai rektor. |

Catatan: kebijakan Daoed Joesoef sebagai menteri termasuk yang kontroversial. Teks papan cukup memuat jabatan dan tanggal, tanpa penilaian.

## 2. Rektor dan wakil rektor (fiktif)

| Peran | NPC | Ruang |
|---|---|---|
| Rektor | Prof. Hendrik Santoso (rektor_hendrik) | Ruang Rektor. Papan penghormatan Daoed Joesoef di depan pintu. |
| Wakil Rektor | Dr. Ayu Lestari (wakil_rektor_ayu) | Ruang Wakil Rektor |

## 3. Dosen per jurusan (fiktif, satu dosen per gedung untuk tahap ini)

| Jurusan | NPC | Gaya |
|---|---|---|
| Komunikasi | Dr. Reza Pradipta (dosen_komunikasi_reza) | Tegas dan cepat, suka memberi contoh iklan |
| Psikologi | Dr. Nadia Firdaus (dosen_psikologi_nadia) | Hangat, banyak mendengarkan |
| Antropologi | Dr. Teguh Wicaksono (dosen_antropologi_teguh) | Tenang, suka bercerita tentang desa |
| Ekonomi | Dr. Yuliana Hartono (dosen_ekonomi_yuliana) | Analitis, suka contoh harga |
| Ilmu Budaya | Dr. Sekar Wulandari (dosen_budaya_sekar) | Ekspresif, suka puisi dan film |
| Filsafat | Dr. Arman Halim (dosen_filsafat_arman) | Suka bertanya balik, sabar |

Nama sudah dicek terhadap semua profil NPC yang ada (npc_profiles, npc_sesi1 sampai npc_sesi5, npc_naufal_profile_baru) dan daftar NPC di PLAN.md. Tidak ada yang sama. "Bagas" dipakai pelayan restoran, jadi dosen Komunikasi diganti Reza.

## 4. File terkait

- `npc_kampus_profiles.json`: 8 profil (rektor, wakil rektor, 6 dosen).
- `npc_kampus_dialog_intro.json`: 8 dialog intro, 3 node per dialog, 3 pilihan per node (best, ok, rude). Kosakata di new_words berasal dari `campus_vocab_*.json` sesuai tempatnya.
- `campus_vocab_rectorate.json` dan `campus_vocab_faculty_*.json`: sumber kosakata (350 entri).

## 5. Sumber fakta papan penghormatan

Fakta diambil dari pencarian web pada 17 Nov 2026. Sebelum rilis, cek ulang tanggal dan jabatan ke sumber resmi atau arsip pemerintah dan universitas.

## 6. Belum dibuat

- Dosen kedua per jurusan, dan dialog topik serta deep (baru intro).
- Teks papan penghormatan dalam bentuk file terpisah (sementara ada di tabel bagian 1).
- Keputusan: rektorat bisa dimasuki atau tidak (lihat PLAN.md, bagian "Masih terbuka").
