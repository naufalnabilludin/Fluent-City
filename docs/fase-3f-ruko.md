# Fase 3f — Kerangka Ruko Batch 1 (Minimarket, Rumah Tetangga, Restoran)
**Model: Opus** | Prasyarat: Fase 2d selesai (kota sudah luas, bank sudah ada)

---

## Sebelum mulai

Baca PLAN.md bagian 3.12, 3.13, 3.14 untuk spesifikasi interior dan daftar object_anchor.
Baca CATATAN.md untuk status build terbaru.
Jangan baca ulang index.html penuh — gunakan grep.

```bash
grep -n "FreshMart\|Noodle House\|Pak Budi\|shopInteriors\|rukoList" index.html | head -30
```

---

## Yang harus dikerjakan

Tambahkan **3 ruko** ke game: Minimarket "FreshMart" (tempat 12), Rumah Tetangga (tempat 13), Restoran "Noodle House" (tempat 14).

Untuk **setiap ruko**, kerjakan hal berikut:

### A. Interior (masuk/keluar)
Gunakan sistem interior yang sudah ada dari Fase 3c (mekanik E di pintu → fade 0,4 detik → scene interior).
- Buat interior sederhana: lantai, dinding, langit-langit, 10 objek sesuai `object_anchor` di PLAN.md.
- Setiap objek punya label yang muncul saat pemain mendekat (~1,5 unit), tapi **tanpa teks bahasa Inggris dulu** — tampilkan anchor_id saja (misalnya "shelf_01"). Label ini akan diganti nama vocab nanti.
- Pintu keluar (E) di dekat pintu masuk.

### B. Papan Kata (Word Board)
Gunakan mekanik papan kata dari Fase 3c (buka dengan E).
Isi papan: tampilkan teks **"🔒 Coming soon — kosakata akan segera hadir"** bukan daftar kata kosong. Jangan error jika vocab belum ada.

### C. NPC
Tambahkan satu NPC sesuai PLAN.md. NPC berdiri di dalam, bisa didekati (E).
Dialog sangat sederhana — hanya sapaan, tanpa pilihan:
- Minimarket: Pak Roni → `"Hello! Welcome to FreshMart. We're still stocking up. Come back soon!"`
- Rumah Tetangga: Bu Sari → `"Oh, hi there! The house is a bit messy right now. Please come back later!"`
- Restoran: Chef Lina → `"Welcome! Our menu is being prepared. We open soon!"`

Jangan tambahkan pilihan dialog, field `accept`, atau dialog bercabang — itu untuk fase konten nanti.

### D. Lokasi di peta
Pasang ketiga ruko di slot bangunan kosong yang sudah ada di kota (dari Fase 2d). Pilih 3 bangunan kosong yang lokasinya masuk akal:
- Minimarket: dekat area perumahan atau pusat kota
- Rumah Tetangga: area pinggiran/perumahan
- Restoran: dekat pusat/area ramai

Jangan pindahkan bangunan lain. Jangan ubah koordinat 11 tempat yang sudah ada.

---

## Aturan hemat token

- Jangan baca ulang index.html penuh setelah modifikasi — gunakan grep untuk verifikasi.
- Jangan tambah kata di luar vocab.json yang sudah ada.
- Jangan ubah sistem gerakan, kamera, taksi, mobil, misi, fast travel.
- Laporan akhir maksimal 10 baris: apa yang ditambahkan, koordinat 3 ruko, apakah ada error.

---

## Verifikasi

Setelah selesai, jalankan:
```bash
grep -n "FreshMart\|Bu Sari\|Chef Lina\|Pak Roni\|Coming soon" index.html | head -20
```

Pastikan ketiga ruko bisa dimasuki dan NPC bisa disapa tanpa error konsol.
