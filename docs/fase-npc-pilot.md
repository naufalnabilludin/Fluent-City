# Fase NPC Pilot — Percakapan Berganti dan Hubungan
**Model: Opus** | Prasyarat: `npc_profiles.json` dan `npc_pilot_dialog.json` sudah ada di folder proyek. Fase 3c (sistem dialog) sudah jalan.

Tujuan: NPC Ai, Naufal, dan Jodi tidak lagi mengulang satu dialog yang sama. Setiap kali pemain bicara, percakapannya berganti sesuai hubungan dan topik yang sudah dibahas.

---

## Sebelum mulai

Baca `PLAN.md`, `CATATAN.md`, `npc_profiles.json`, dan `npc_pilot_dialog.json`.

Cari di mana dialog dimuat dan di mana save disimpan, dengan grep. Jangan baca ulang `index.html` penuh.

```bash
grep -n "dialog\|localStorage\|saveVersion\|SAVE_VERSION\|npc" index.html | head -40
```

---

## Yang harus dikerjakan

### 1. Muat data NPC
- Muat `npc_profiles.json` dan `npc_pilot_dialog.json` dengan cara yang sama seperti `dialog_seed.json` dimuat.
- Jangan hapus dialog lama. Dialog di `dialog_seed.json` tetap berjalan seperti biasa.
- Untuk NPC yang ada di `npc_profiles.json`, dialog lama dari `dialog_seed.json` tidak lagi dipakai. Kalau ada dialog lama untuk NPC yang sama, tetap simpan, tapi jangan dipilih oleh mesin baru.

### 2. Simpan status per NPC di save
Tambahkan ke save, per NPC:
```
npcState[npc_id] = {
  met: false,           // sudah pernah bertemu atau belum
  visits: 0,            // jumlah kali didekati
  done: [],             // dialog_id yang sudah selesai
  relasi: 0             // skor hubungan, 0 sampai 5
}
```

Aturan save:
- Naikkan versi save, dan tulis migrasi dari versi lama. Save lama harus tetap bisa dibuka, dengan `npcState` terisi nilai awal.
- Jangan ubah data progres lain (kata, misi, fast travel).

### 3. Pilih dialog saat pemain mendekat
Urutannya:
1. Kalau `met` masih `false`: pilih dialog dengan `kind: "intro"`. Setelah selesai, `met = true`.
2. Kalau sudah `met`: kumpulkan dialog milik NPC itu yang:
   - `once` dan belum ada di `done`, dan
   - `requires.minRelasi <= relasi`, dan
   - `requires.after` (kalau ada) sudah ada di `done`, atau dialog itu sudah selesai di save.
   Pilih satu secara acak dari hasil itu.
3. Kalau tidak ada dialog yang cocok (semua topik sudah selesai atau syaratnya belum terpenuhi): tidak ada pilihan. Tampilkan satu sapaan dari `relasi_sapaan` sesuai tingkat `relasi`:
   - `rendah_0_1` untuk relasi 0 dan 1
   - `sedang_2` untuk relasi 2
   - `akrab_3_plus` untuk relasi 3 sampai 5
   Pilih satu sapaan secara acak dari daftar itu. Sapaan tidak punya pilihan jawaban.

Catatan: Jodi punya `intro_dialog_id` = `apartment_dialog_01`. Itu dialog perkenalan dari `dialog_seed.json`, jadi mesin harus bisa memuatnya juga.

### 4. Aturan skor hubungan (per percakapan, bukan per pilihan)
Setelah satu dialog selesai (sampai node `end`):
- Hitung berapa pilihan `best` dan `rude` yang dipilih di node-node dialog itu.
- Kalau `best` minimal 2 dari 3 node: `relasi + 1`.
- Kalau `rude` minimal 2 dari 3 node: `relasi - 1`.
- Selain itu: tidak berubah.
- Batas: relasi tidak boleh kurang dari 0 atau lebih dari 5.

Setelah itu, tambahkan `dialog_id` ke `done`, dan tambah `visits`.

### 5. Ucapan pemain
- Pilihan `accept` belum dipakai di fase ini. Tombol pilih tetap dipakai.
- `new_words` dicatat seperti sekarang (kata baru ditandai, progres kata tersimpan).

### 6. Tampilan
- Nama NPC muncul di kotak dialog (diambil dari `npc` di data dialog).
- Tidak perlu ada foto atau efek lain. Itu fase berikutnya.

---

## Yang tidak boleh diubah
- Gerakan, kamera, mobil, taksi, misi, fast travel, dan progres yang sudah berfungsi.
- Dialog di `dialog_seed.json` dan `dialog_ruko.json`.
- Tidak menambah kata di luar `vocab.json`.
- Tidak menambah NPC baru di luar tiga NPC pilot.

---

## Aturan hemat token
- Grep untuk mencari tempat dialog dan save. Jangan baca ulang file besar.
- Laporan akhir maksimal 10 baris.
- Perbarui `CATATAN.md` dengan satu blok: mesin dialog NPC pilot, aturan relasi, versi save baru.

---

## Verifikasi

Uji langsung di Chrome lewat localhost:
1. Dekati Ai pertama kali. Muncul perkenalan.
2. Dekati Ai lagi. Muncul topik yang berbeda dari sebelumnya.
3. Pilih `best` di semua dialog Ai, lalu dekati lagi. Relasi naik, dan topik dalam (`ai_deep`) bisa muncul setelah relasi 3.
4. Pilih `rude` berulang, lalu lihat relasi turun dan sapaan berubah.
5. Setelah semua topik Ai selesai, dekati lagi. Muncul sapaan dari `relasi_sapaan`, tanpa pilihan.
6. Ulangi singkat untuk Naufal dan Jodi.
7. Tutup game lalu buka lagi. Status `npcState` tetap sama.
8. Muat save versi lama. Tidak error, dan `npcState` mulai dari nilai awal.
9. Tidak ada error di konsol (F12).

Laporkan hasil tiap langkah di atas, satu baris per langkah.
