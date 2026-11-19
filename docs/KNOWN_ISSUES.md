# Known issues, Fluent City 2.0 (QA Tahap 9, 19 Nov 2026)

Hasil QA ada di `docs/CATATAN.md` (entri Tahap 9). Di bawah ini hanya yang belum selesai atau perlu diketahui. Semua pemeriksaan otomatis lolos (tidak ada tes yang gagal).

## Keputusan terbuka (butuh pemilik)

| # | Hal | Keterangan |
|---|---|---|
| 1 | Dunia 2.0 belum bawaan | Aktif lewat `?world=2`; tanpa parameter tetap dunia 1.0. Kode 1.0 belum dihapus (T13 f). Menjadikan 2.0 bawaan dan menghapus kode 1.0 menunggu persetujuan dan tinjauan visual pemilik. |
| 2 | Underpass tanpa tanjakan (K41) | Jalan lurus lewat terowongan di bawah tanggul rel; tanjakan turun-naik 26 m (D13) tidak dibuat karena game tidak punya ketinggian medan. Tinggi bebas 4,5 m tetap. |
| 3 | Tafsiran "spine tanpa melewati jalan" (K43) | Spine tidak menyusuri jalan; memotongnya hanya di enam zebra. Jembatan/terowongan di tiap persilangan belum ada. |
| 4 | Kampus berstatus `public_facility` (K52) | Bukan `developed`; satu baris di generator bila ingin lain. |

## Batasan yang diketahui

- **Gedung pengisi** (66) tanpa pintu, interior, atau nama; hanya latar (K44).
- **Kereta** di atas tanggul tidak bersuara.
- **FPS** hanya diukur di panel uji dengan render perangkat lunak (K46): dunia 2.0 tidak lebih berat dari 1.0 di mesin yang sama, tetapi angka mutlak belum diukur di perangkat target (ponsel).
- **Ruang dalam jauh** (klinik x 260, kafe 320, dst.) berada tepat di luar peta 420 m; tidak terjangkau dan tidak terlihat dari tanah, tetapi tidak dibuktikan dari semua sudut kamera.
- **Pejalan kaki NPC** di koridor spine selebar 3,2 m bisa sesaat menghalangi pemain (mereka berhenti bila pemain dekat); pemain menyingkir. Uji spine mematikan collider mereka.
- **Peta penuh** menggambar semua collider kotak, termasuk pengisi dan tanggul rel.
- **Hash collider 1.0** berubah dari `b361edf1` ke `34dd34f` (509 kotak tetap): satu-satunya selisih adalah meja Money Corner Bram yang pindah dari Harbor Market ke kafe (K49).

## Catatan uji (bukan cacat game)

- Tes browser harus dimulai setelah klik "Klik untuk mulai" dan dijalankan di port 5174, **satu per halaman segar**. Menjalankan `test-kampus` setelah `test-world2` di halaman yang sama pernah memberi galat `syncUnlocks` karena status simpanan yang diubah tes sebelumnya.
- `test-world2` (± 5 menit) memeriksa rel, spine, pintu (termasuk titik masuk), taksi, dan lalu lintas; ia memerlukan pemain yang sudah mulai dan di luar zona pengumuman stasiun.
- Berkas `docs/baseline/` tidak diubah. Perbandingan dengan baseline dilakukan lewat `check-city.js` (pose dasar, NPC luar ruangan), perbandingan NPC (49 = 49, hanya Bram berbeda) dan pintu (19 pintu dalam, 26 pintu luar, titik tiba, level: semuanya sama) di browser.
