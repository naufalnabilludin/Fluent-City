# Reorganisasi File Struktur

**Tanggal:** 19 Nov 2026  
**Status:** ✅ Selesai dan terverifikasi

## 📁 Struktur Folder Baru

```
lingo/
├── 📁 data/              Semua data game terorganisir
│   ├── config/           Config utama
│   │   ├── vocab.json (402 KB)
│   │   ├── dialog_seed.json (40 KB)
│   │   ├── dialog_seed_1.json
│   │   ├── campus_layout.json (6 KB)
│   │   └── campus_layout.backup*.json
│   ├── campus/           Data kampus
│   │   ├── npc_kampus_profiles.json
│   │   ├── npc_kampus_dialog_intro.json
│   │   ├── campus_vocab_*.json (7 file)
│   │   └── kampus_dosen_dan_papan_penghormatan.md
│   ├── npc/              NPC profiles & dialogs
│   │   ├── npc_profiles.json
│   │   ├── npc_pilot_dialog.json (110 KB)
│   │   ├── npc_sesi*.json (10 file)
│   │   └── npc_naufal_*.json
│   ├── stories/          Story files
│   │   ├── bram_dialogues.json (63 KB)
│   │   ├── bram_dialogue_game.json
│   │   ├── cerita_pendek_baru.json
│   │   └── dialog_ruko.json
│   └── sketches/         Siap untuk file baru
├── 📁 docs/              Dokumentasi & notes
│   ├── PLAN.md
│   ├── CATATAN.md
│   ├── KAMPUS_TEST.md
│   ├── REORGANISASI.md (file ini)
│   ├── fase-*.md (5 file)
│   ├── karakter-bram-financial-coach.md
│   └── PLANupdate*.md (3 file)
├── 📁 backups/           Semua backup files
│   ├── index.backup-* (8 versions)
│   ├── index.gagal-*
│   ├── index-ringkas.html
│   ├── index.html.cleaned
│   ├── traffic.backup-*.js
│   ├── vocab_*.json
│   └── [other experimental files]
├── 📁 tools/             Development tools (5 tools updated)
├── 📁 content/           Content files
├── 📁 dialog bram        Dialog Bram folder
├── 📁 jejak              Tracking folder
├── 📄 index.html         ⭐ Main game file
└── [other config files]
```

## 📊 Statistik

**Sebelum:** 83 items di root folder (berantakan!)  
**Sesudah:** 8 folder + 1 file penting (index.html) di root

**Total files terorganisir:** 60+ file dipindahkan  
**Ukuran data:** ~1.3 MB dalam folder `data/`  
**Backups:** 15+ file di folder `backups/`

**Root folder sekarang:** Hanya 16 items (sangat bersih!)

## ✅ Verifikasi

Semua data files terverifikasi:
- ✓ vocab.json (401.7 KB)
- ✓ dialog_seed.json (39.8 KB)
- ✓ campus_layout.json (6.3 KB)
- ✓ npc_profiles.json (3.1 KB)
- ✓ npc_pilot_dialog.json (110 KB)
- ✓ npc_kampus_profiles.json (7.5 KB)
- ✓ npc_kampus_dialog_intro.json (37.5 KB)
- ✓ bram_dialogues.json (62.6 KB)

Game loading tanpa error ✓

## 🔄 Path Updates

Updated files:
- ✓ index.html
- ✓ tools/check-npc.js
- ✓ tools/check-kampus.js
- ✓ tools/check-reading.js
- ✓ tools/sync-dialog.js
- ✓ tools/test-kampus.js

## 🎮 Testing

Port 5174: ✓ Game runs correctly  
Console: ✓ No loading errors  
Campus data: ✓ All 7 buildings detected  

## 💡 Tips Penggunaan

1. **Develop:** Gunakan `PORT=5174 node tools/serve.js` untuk testing
2. **Add new data:** Taruh di folder `data/stories/` atau `data/sketches/`
3. **Update paths:** Edit script path references jika menambah file baru
4. **Backup:** Semua backup files tetap ada di root untuk reference

## 🔗 Related

- Lihat [PLAN.md](PLAN.md) untuk daftar fitur
- Lihat [CATATAN.md](CATATAN.md) untuk progress update
- Lihat [KAMPUS_TEST.md](KAMPUS_TEST.md) untuk test results

---
**Author:** Claude  
**Game:** Lingo District  
**Status:** Game functionality 100% intact
