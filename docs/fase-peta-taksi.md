# Fase Peta dan Taksi ke Semua Tempat
**Model: Opus** | Prasyarat: Fase 2c selesai (taksi ada), dan 3f-v2, 3g-v2, 3h-v2 sudah selesai, atau minimal kerangka ruko sudah ada di kota.

Tujuan: pemain tidak bingung di kota yang luas, dan taksi bisa mengantar ke semua 20 tempat, bukan hanya tiga.

---

## Sebelum mulai

Baca `PLAN.md` (bagian 2 untuk daftar tempat, bagian 1 untuk ringkasan) dan `CATATAN.md`.

Jangan baca ulang `index.html` penuh. Cari dengan grep:

```bash
grep -n "taxi\|taksi\|destination\|tujuan\|minimap\|map" index.html | head -40
```

---

## A. Peta (dua tampilan)

### A1. Minimap di pojok layar
- Tampil di pojok kanan bawah, berisi area sekitar pemain (radius sekitar 1/5 kota).
- Menampilkan posisi pemain sebagai titik, arah hadap, dan ikon kecil untuk setiap tempat di radius itu.
- Bisa disembunyikan dengan tombol M.

### A2. Peta penuh
- Dibuka dan ditutup dengan tombol **M**.
- Menampilkan seluruh kota dari atas (tampilan 2D sederhana, bukan 3D).
- Setiap tempat punya ikon dan nama. Warna mengikuti distrik di PLAN.md: Pusat, Pinggiran.
- Posisi pemain ditandai, dan tempat yang sudah pernah dikunjungi diberi tanda.
- Bisa digeser dan diperbesar sedikit (scroll atau tombol + dan -).
- Tidak mengubah apa pun di dunia 3D.

### A3. Data peta
- Ambil daftar tempat dari sumber yang sama dengan taksi (lihat bagian B). Jangan tulis daftar koordinat dua kali.
- Setiap tempat punya: id, nama tampil, distrik, dan koordinat (x, z) di kota.

---

## B. Taksi ke semua tempat

Ubah daftar tujuan taksi:
- **Sebelum:** tujuan hanya tiga tempat lain (dari fase 2c).
- **Sesudah:** tujuan adalah **semua tempat** di PLAN.md bagian 2, kecuali tempat tempat taksi sedang berhenti.

Yang berubah hanya daftar tujuan. Cara kerja taksi tidak diubah:
- Pemain tetap memanggil taksi di halte (Stasiun, Terminal, Kantor).
- Taksi tetap berjalan otomatis dengan kecepatan yang sama.
- Ongkos tetap dihitung dengan cara yang sudah dipilih di 2c.
- Pemain tetap bisa turun dengan E sebelum sampai.

Tambahan kecil:
- Di daftar tujuan, tampilkan nama tempat dan jarak kasar (misalnya dalam "blok" atau meter).
- Tempat yang belum dibangun (ruko yang kosong) tetap bisa dituju. Taksi berhenti di depan bangunannya.

---

## C. Yang tidak boleh diubah
- Gerakan pemain, kamera, dan mobil pribadi (W/A/S/D, Spasi, E) tetap seperti sekarang.
- Misi, fast travel, dan progres yang sudah berfungsi.
- Tidak menambah tempat baru di luar PLAN.md.
- Tidak menambah kata baru di luar `vocab.json`.

---

## D. Aturan hemat token
- Grep, jangan baca ulang file besar.
- Laporan akhir maksimal 10 baris.
- Perbarui CATATAN.md dengan satu baris: peta (M), dan taksi ke semua tempat.

---

## Verifikasi

Pastikan:
- Tombol M membuka dan menutup peta penuh, dan minimap tampil di pojok.
- Semua 20 tempat tampil di peta.
- Dari halte mana pun, taksi bisa membawa pemain ke tempat mana pun di daftar.
- Turun di tempat tujuan, lalu pemain bisa masuk ke interiornya (kalau tempat itu sudah dibangun).
- Save lama tidak rusak. Kalau ada data baru di save (misalnya tempat yang sudah dikunjungi), naikkan versi save dan tulis migrasi.
- Tidak ada error di konsol (F12).
