# Integrasi Vocab dan Dialog ke Game
**Model: Sonnet** (kerjaan data dan verifikasi, tidak perlu Opus) | Prasyarat: `vocab.json` (1000 kata) dan `dialog_ruko.json` (9 dialog) sudah ada di folder proyek.

Tujuan: game membaca data kosakata dan dialog yang baru. Ruko baru belum dibangun di prompt 3f, 3g, 3h, jadi untuk ruko tersebut data cukup dimuat dan disimpan dulu, belum dipakai.

---

## Sebelum mulai

Baca `PLAN.md` dan `CATATAN.md`. Lalu cari di mana game memuat data sekarang:

```bash
grep -n "vocab\|dialog_seed\|dialog.json\|fetch(" index.html | head -30
```

Jangan baca ulang `index.html` penuh.

---

## Yang harus dikerjakan

### 1. Kosakata
- Cari tahu apakah vocab sekarang dimuat dengan `fetch("vocab.json")` atau tertanam (inline) di `index.html`.
- Kalau dimuat dengan `fetch`: cukup pastikan game membaca `vocab.json` versi 1000 kata. Tidak perlu mengubah kode.
- Kalau tertanam di `index.html`: ganti dengan cara yang sama seperti sebelumnya, tapi isinya 1000 entri. Jangan menulis ulang data secara manual. Gunakan skrip untuk menyisipkan isi `vocab.json`.
- Setelah itu, `index.html` harus tetap mengenali field: `id`, `place`, `word`, `pos`, `meaning_id`, `example_en`, `example_id`, `level`, `type`, `object_anchor`.

### 2. Dialog
- Cari loader dialog yang sudah ada (cara `dialog_seed.json` dimuat).
- Tambahkan `dialog_ruko.json` ke sumber dialog yang sama, sehingga 9 dialog baru ikut terdaftar. Jangan hapus atau mengubah dialog lama.
- Field `accept` boleh ada, tapi belum dipakai di prompt ini.

### 3. Pengecekan
- Jumlah kosakata yang dimuat harus 1000.
- Jumlah dialog yang dimuat harus 20 (11 lama + 9 baru).
- Setiap `new_words` di dialog baru harus mengarah ke `id` yang ada di kosakata. Kalau ada yang tidak ditemukan, laporkan, jangan diperbaiki diam-diam.

---

## Yang tidak boleh diubah
- Gerakan, kamera, mobil, taksi, misi, fast travel, dan progres yang sudah berfungsi.
- Dialog dan kosakata 11 tempat lama.
- Tidak menambah kata di luar `vocab.json`.
- Tidak membuat tempat baru di prompt ini.

---

## Aturan hemat token
- Grep, jangan baca ulang file besar.
- Laporan akhir maksimal 10 baris.

---

## Verifikasi

```bash
grep -c "\"place\"" vocab.json
grep -c "dialog_id" dialog_ruko.json
```

Pastikan:
- Game tetap jalan, tidak ada error di konsol (F12).
- Kosakata 11 tempat lama masih tampil dengan benar di papan kata.
- Dialog lama tetap bisa dimainkan.
- Laporan menyebut jumlah kosakata yang dimuat (1000) dan dialog (20).
