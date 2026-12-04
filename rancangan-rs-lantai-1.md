# Rancangan Lantai 1 RS Fluent City (enam zona, revisi 1)

Dibuat: 30 Nov 2026. Revisi 1: 30 Nov 2026 (lift menempel di koridor, toilet dihapus, pintu timur dan barat digeser ke tengah sejauh mungkin).
Status: draf, belum disetujui. Interior lantai 1 di game sudah dikosongkan (laporan pengguna, 1 Des 2026, belum dicek langsung di file game). Lihat bagian 8.
Acuan: `claude/rancangan-kawasan-kesehatan.md` (revisi 6), bagian 6A dan 7.

---

## 1. Ukuran dan dasar

- Body RS (revisi 6): x -140 s.d. -88, z 122 s.d. 156. Ukuran 52 × 34 m. Lantai 1 = 1.768 m².
- Koordinat denah lokal: u dari tepi barat (0 di barat), v dari tepi utara (0 di utara).
  Konversi ke world: x = -140 + u, z = 122 + v.
- Koridor utama 10 m di tengah, dari v 15,6 s.d. 25,6. Koridor ini menghubungkan semua zona dan tiga pintu.
- Pintu utama 11 m, tetap di sisi timur lobi karena harus berhadapan dengan gerbang (bagian 4 dan 7 kawasan).

Acuan regulasi (sudah lama, belum saya cek aturan terbarunya):

- Jalur masuk UGD harus dipisah dari jalur rawat jalan dan jalur servis.
- UGD wajib punya ruang tunggu dan toilet sendiri. Ruang tunggu dan toilet ini ada di gedung UGD, bukan di lantai 1 RS.
- Angka luas lobi dan ruang tunggu tidak ditemukan di sumber resmi. Ukuran zona di bawah adalah perkiraan desain.

---

## 2. Enam zona

| No | Zona | Lokal (u, v) | Ukuran | Luas | Isi utama |
|---|---|---|---|---|---|
| 1 | Pendaftaran, kasir, rekam medis, admin | u 0 s.d. 14, v 0 s.d. 15,6 | 14 × 15,6 m | 218 m² | Loket pendaftaran dan kasir. Rekam medis dan arsip. Admin dan keuangan. |
| 2 | Lobi lift | u 14 s.d. 22, v 0 s.d. 15,6 | 8 × 15,6 m | 125 m² | Lift brankar (LB) dan lift umum (LU), menempel di tepi koridor. Ruang kosong di atas lift jadi area tunggu lift. |
| 3 | Lobi utama dan ruang tunggu | u 22 s.d. 52, v 0 s.d. 15,6 | 30 × 15,6 m | 468 m² | Pintu kaca utara. Meja informasi. Area duduk tunggu. Kursi tambahan. |
| - | Koridor utama | u 0 s.d. 52, v 15,6 s.d. 25,6 | 52 × 10 m | 520 m² | Sirkulasi. Menghubungkan semua zona dan ketiga pintu. |
| 4 | Ruang tunggu rawat jalan | u 0 s.d. 20, v 25,6 s.d. 34 | 20 × 8,4 m | 168 m² | Ruang tunggu pasien rawat jalan. Dekat pintu barat. |
| 5 | Servis | u 20 s.d. 34, v 25,6 s.d. 34 | 14 × 8,4 m | 118 m² | CSSD dan gudang. Kamar jenazah. |
| 6 | Ruang tunggu UGD dan keluarga | u 34 s.d. 52, v 25,6 s.d. 34 | 18 × 8,4 m | 151 m² | Ruang tunggu keluarga UGD. Dekat pintu timur. |

Total: 218 + 125 + 468 + 520 + 168 + 118 + 151 = 1.768 m².

Toilet tidak ada di lantai 1 (permintaan revisi). Jika nanti dibutuhkan, toilet bisa ditambahkan di zona 1 atau zona 5.

Batas zona dalam koordinat world:

| Zona | x | z |
|---|---|---|
| 1 | -140 s.d. -126 | 122 s.d. 137,6 |
| 2 | -126 s.d. -118 | 122 s.d. 137,6 |
| 3 | -118 s.d. -88 | 122 s.d. 137,6 |
| Koridor | -140 s.d. -88 | 137,6 s.d. 147,6 |
| 4 | -140 s.d. -120 | 147,6 s.d. 156 |
| 5 | -120 s.d. -106 | 147,6 s.d. 156 |
| 6 | -106 s.d. -88 | 147,6 s.d. 156 |

Lift (zona 2): LB di u 14,5 s.d. 17,5 dan LU di u 18,5 s.d. 21,5, keduanya v 12,6 s.d. 15,6. Lift rapat ke tepi koridor, tidak masuk ke koridor. Dalam world: LB x -125,5 s.d. -122,5, LU x -121,5 s.d. -118,5, z 134,6 s.d. 137,6.

---

## 3. Pintu lantai 1

| Pintu | Dinding | Lebar | Posisi lokal | Posisi world | Catatan |
|---|---|---|---|---|---|
| Utama (lobi) | Utara | 11 m | u 40,8 s.d. 51,8, v 0 | x -99,2 s.d. -88,2, z 122 | Menghadap gerbang RS. Sumbu sama dengan gerbang apartemen. Tidak dipindah ke tengah. Lihat bagian 6 poin 1. |
| Timur ke UGD | Timur | 8 m | u 52, v 15,6 s.d. 23,6 | x -88, z 137,6 s.d. 145,6 | Pintu digeser ke atas (utara) dari posisi revisi sebelumnya. Harus tetap di dalam bentang UGD (z 137,6 s.d. 157,6). |
| Barat ke poliklinik | Barat | 8 m | u 0, v 17,6 s.d. 25,6 | x -140, z 139,6 s.d. 147,6 | Harus tetap di dalam bentang poliklinik (z 139,6 s.d. 153,6). Perlu penghubung 3,6 m (bagian 5). |

Kenapa pintu tidak tepat di tengah dinding (v 17):

- Pintu timur harus berada di dalam bentang UGD (z 137,6 s.d. 157,6). Posisi paling tengah yang masih menempel UGD adalah v 15,6 s.d. 23,6.
- Pintu barat harus berada di dalam bentang poliklinik (z 139,6 s.d. 153,6). Posisi paling tengah adalah v 17,6 s.d. 25,6.
- Koridor memanjang dari v 15,6 s.d. 25,6 agar kedua pintu tetap terhubung ke koridor.

---

## 4. Alur utama

- **Pengunjung rawat jalan:** pintu utama → lobi → koridor → zona 4 → pintu barat → poliklinik.
- **Pengunjung umum ke lantai atas:** lobi → lobi lift (zona 2) → LU.
- **Pasien UGD:** pintu timur → koridor → LB (zona 2) → lantai 2 (operasi, ICU) atau lantai 3 (rawat inap).
- **Keluarga UGD:** pintu timur → zona 6.
- **Servis dan jenazah:** zona 5. Pintu keluar khusus belum ditentukan (bagian 6, poin 4).

---

## 5. Penghubung ke poliklinik (tambahan baru)

- Poliklinik berada di x -165,6 s.d. -143,6, z 139,6 s.d. 153,6.
- Dinding barat RS ada di x -140. Jaraknya 3,6 m.
- Yang perlu ditambahkan:
  1. Penghubung (koridor tertutup) x -143,6 s.d. -140, z 139,6 s.d. 147,6.
  2. Pintu di sisi timur poliklinik, sekitar z 139,6 s.d. 147,6.
- Revisi 6 belum punya keduanya. Pengerjaannya sebaiknya di tahap 5 (poliklinik).

---

## 6. Keputusan terbuka

1. **Pintu utama: di timur (sesuai gerbang) atau di tengah dinding utara.** Rancangan di atas menaruh pintu utama di sisi timur lobi supaya berhadapan dengan gerbang. Laporan game 1 Des 2026 menyebut pintu utama sudah di tengah gedung. Perlu dipastikan. Jika pintu di tengah dinding utara, gerbang RS dan gerbang apartemen harus ikut digeser. Ini keputusan terpisah.
2. **Pintu barat dan timur di tengah sepenuhnya.** Tidak mungkin tanpa menggeser UGD atau poliklinik. Pilihan:
   - A. Tetap seperti revisi ini (paling dekat tengah).
   - B. Geser UGD sekitar 2 m ke utara. Akan memotong area apron ambulans (z 131,6 s.d. 137,6).
   - C. Geser poliklinik ke utara. Berbeda dari desain yang sudah disetujui.
3. **Tangga.** Permintaan awal: hanya lift, tanpa tangga. Di gedung bertingkat biasanya ada tangga darurat untuk evakuasi. Usulan: satu inti tangga di sisi barat zona 1 atau 2. Ini tidak mengubah zona lain.
4. **Pintu servis.** Zona 5 memerlukan pintu keluar sendiri, terpisah dari pintu utama dan UGD. Usulan: pintu di dinding selatan, u 20 s.d. 34, v 34.
5. **Lebar lobi.** Lobi sekarang 468 m² (26% lantai 1). Jika masih terlalu besar, batas lobi bisa digeser ke u 26. Zona 2 melebar tanpa mengganggu yang lain.
6. **Lift lantai 2 dan 3.** Denah lantai 2 dan 3 sebelumnya meletakkan lift di u 22 s.d. 30. Lantai 1 sekarang di u 14 s.d. 22. Lift harus berada di posisi sama di semua lantai. Usulan: lantai 2 dan 3 mengikuti posisi lantai 1.
7. **Toilet di lantai 2 dan 3.** Denah lantai 2 dan 3 punya toilet sendiri. Biarkan begitu, atau hapus juga untuk konsistensi (keputusan).

---

## 7. Langkah berikutnya

1. Pengguna menyetujui atau mengubah enam zona dan keputusan di bagian 6.
2. Setelah disetujui: rincian ruang per zona (ukuran tiap ruang dan letak pintu tiap ruang).
3. Lantai 2 dan 3 disesuaikan dengan posisi lift yang sama.
4. Fase B baru bisa diterapkan di game setelah RS dipindah (tahap 1 sampai 3 selesai).

---

## 8. Status game (laporan pengguna, 1 Des 2026)

Interior lantai 1 sudah dikosongkan total. Dihapus dari dua tahap sebelumnya:

- Semua sekat ruang
- Lift LB dan LU
- Toilet
- Kamar jenazah
- Konter pendaftaran
- Rak arsip
- Kursi tunggu
- Label ruang

Dipertahankan sebagai cangkang gedung:

- Lantai dan langit-langit polos 52 × 34 m
- Dinding luar dengan tiga bukaan pintu: pintu utama, penghubung ke UGD, penghubung ke poliklinik
- Papan "Fluent City Hospital · Main Lobby" di pintu utama

Catatan:

- Posisi pintu di game belum dicek langsung. Laporan menyebut pintu utama di tengah gedung, sedangkan rancangan menaruhnya di sisi timur (bagian 6 poin 1).
- Pengosongan ini dilakukan sebelum Fase A selesai. Kawasan (bagian 9) menahan Fase B sampai tahap 1 sampai 8 selesai. Konfirmasi pemindahan RS (bagian 0) juga belum tercatat.
