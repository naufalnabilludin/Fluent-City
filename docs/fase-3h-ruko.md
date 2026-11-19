# Fase 3h — Kerangka Ruko Batch 3 (Bengkel, Bioskop, Gym)
**Model: Opus** | Prasyarat: Fase 3g selesai

---

## Sebelum mulai

Baca PLAN.md bagian 3.18, 3.19, 3.20.
Baca CATATAN.md.

```bash
grep -n "Quick Fix\|Star Cinema\|Iron Gym\|Mas Budi\|Coach Ari" index.html | head -20
```

---

## Yang harus dikerjakan

Sama persis seperti Fase 3f dan 3g, untuk 3 ruko terakhir: Bengkel & SPBU "Quick Fix" (tempat 18), Bioskop "Star Cinema" (tempat 19), Gym "Iron Gym" (tempat 20).

### Interior
10 objek per ruko sesuai `object_anchor` di PLAN.md bagian 3.18–3.20.

### Papan Kata
Teks: `"🔒 Coming soon — kosakata akan segera hadir"`.

### NPC + sapaan
- Bengkel: Mas Budi → `"Hey! The garage is not ready yet. Come back when we're open!"`
- Bioskop: Dina (kasir) → `"Hi there! Star Cinema is coming soon. Watch this space!"`
- Gym: Coach Ari → `"Hey! Iron Gym opens soon. Get ready to train hard!"`

### Lokasi di peta
- Bengkel & SPBU: area pinggiran, dekat jalan utama
- Bioskop: area pusat kota
- Gym: area perumahan atau dekat taman

---

## Aturan hemat token

Sama seperti 3f. Laporan akhir max 10 baris.

## Verifikasi

```bash
grep -n "Mas Budi\|Star Cinema\|Iron Gym\|Coach Ari\|Quick Fix" index.html | head -20
```
