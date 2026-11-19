# Fase 3g — Kerangka Ruko Batch 2 (Kantor Pos, Salon, Hotel)
**Model: Opus** | Prasyarat: Fase 3f selesai

---

## Sebelum mulai

Baca PLAN.md bagian 3.15, 3.16, 3.17.
Baca CATATAN.md.

```bash
grep -n "Quick Fix\|Fresh Cut\|City Inn\|Pak Yusuf\|Kak Rima\|Mr. James" index.html | head -20
```

---

## Yang harus dikerjakan

Sama persis seperti Fase 3f, tapi untuk 3 ruko berikutnya: Kantor Pos (tempat 15), Salon "Fresh Cut" (tempat 16), Hotel "City Inn" (tempat 17).

### Interior
10 objek per ruko sesuai `object_anchor` di PLAN.md bagian 3.15–3.17. Label sementara = anchor_id.

### Papan Kata
Teks: `"🔒 Coming soon — kosakata akan segera hadir"`.

### NPC + sapaan
- Kantor Pos: Pak Yusuf → `"Hello! The post office is under renovation. We'll be open soon!"`
- Salon: Kak Rima → `"Hi! The salon is getting a makeover. See you soon!"`
- Hotel: Mr. James → `"Welcome to City Inn! We're preparing for our grand opening. Please check back later!"`

### Lokasi di peta
Pasang di 3 bangunan kosong yang masuk akal:
- Kantor Pos: area pusat kota
- Salon: area perumahan/pinggiran
- Hotel: area pusat, dekat stasiun atau bank

---

## Aturan hemat token

Sama seperti 3f. Laporan akhir max 10 baris.

## Verifikasi

```bash
grep -n "Pak Yusuf\|Kak Rima\|Mr. James\|City Inn\|Fresh Cut" index.html | head -20
```
