# Baseline Fluent City 1.0 (Tahap 0)

Diambil 19 Nov 2026 dari commit **`fc0890b`** (tag `baseline-1.0`). Dipakai sebagai pembanding regresi di Tahap 3 (refactor akar gedung), Tahap 5 (penempatan), Tahap 9 (QA).

Jangan edit berkas di folder ini. Bila baseline salah, buat berkas baru bertanggal dan catat di CATATAN.md.

## Isi

| Berkas | Isi |
|---|---|
| `npc.json` | 49 NPC: id, nama, peran, tempat, ruang (`space`), x, z, arah hadap, suara. Dibaca dari `window.LINGO.NPCS` |
| `buildings.json` | 20 tempat (nomor PLAN.md, pintu, titik tiba, level), 24 panggilan `addBuilding`, 41 gedung pengisi, 7 gedung kampus, 26 pintu luar, ringkasan collider |
| `map-1.0-top.jpg` | Tampak atas, siang (jam 12) |
| `map-1.0-angle-se.jpg` | Miring dari tenggara menghadap barat laut |
| `map-1.0-angle-sw.jpg` | Miring dari barat daya menghadap kampus |

## Cara memotret ulang dengan kamera yang sama

Jalankan `lingo-test` (port 5174, lihat `.claude/launch.json`), klik mulai, lalu tempel di konsol:

```js
const L = window.LINGO; L.setHour(12);
const orig = L.renderer.render.bind(L.renderer);
L.scene.fog.near = 3000; L.scene.fog.far = 6000;          // JANGAN set fog = null: loop game membaca scene.fog.color
const cam = L.camera.clone(); cam.fov = 40; cam.near = 1; cam.far = 1000; cam.updateProjectionMatrix();
window.view = (x,y,z, tx,ty,tz, up) => { cam.position.set(x,y,z); cam.up.set(...up); cam.lookAt(tx,ty,tz); cam.updateMatrixWorld(true); window.topCam = cam; };
L.renderer.render = (s, c) => orig(s, window.topCam || c);
const st = document.createElement('style'); st.textContent = 'body > div, body > canvas#minimap { visibility: hidden !important; }'; document.head.appendChild(st);
view(-40, 270, 5, -40, 0, 5, [0,0,-1]);   // top
view(75, 110, 160, -5, 0, 5, [0,1,0]);    // angle-se
view(-195, 85, 120, -90, 0, 0, [0,1,0]);  // angle-sw
```

Batasan perbandingan: mobil, pejalan kaki, dan taksi bergerak acak, jadi gambar tidak identik per piksel. Bandingkan tata letak bangunan, jalan, dan bayangan, bukan piksel.

## Tanda tangan collider (regresi numerik)

Di baseline: 509 collider kotak, tanda tangan FNV-1a **`b361edf1`**. Stabil antar-muat ulang dan antar-waktu (diuji tiga kali). Collider lingkaran (273) sengaja tidak ikut karena sebagian bergerak (mobil, pejalan kaki, NPC) sehingga hash-nya berubah tiap detik.

```js
const r = (v) => Math.round(v * 100) / 100;
const boxes = L.colliders.filter((c) => c.type === 'box');
const sig = boxes.map((c) => [c.minX, c.maxX, c.minZ, c.maxZ].map(r).join(',')).sort().join('|');
let h = 2166136261 >>> 0; for (let i = 0; i < sig.length; i++) { h ^= sig.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
h.toString(16);   // baseline: b361edf1, boxes.length = 509
```

Di Tahap 3 (refactor tanpa memindahkan gedung) angka ini harus sama. Bila berbeda, selisihnya harus bisa dijelaskan. Mulai Tahap 5 angka ini memang akan berubah; catat hash baru per distrik.

## Save 1.0

Kunci `lingo-district-save`, **versi save v5** (bukan v3 seperti di catatan lama). Kolom: `v, player, words, missions, tutorial, settings, world, daily, dailyCount, vocab, npcState, jejak, savedAt`.

Sampel save tidak disimpan di sini karena save dari tes sudah tercemar progres uji. Untuk Tahap 9: `git checkout baseline-1.0` di folder terpisah, jalankan, main sebentar, ekspor lewat `L.exportJSON()` atau salin `localStorage`, lalu muat di versi 2.0.

## Catatan ukuran

Kota 1.0 hanya mencakup x -66 ... 66, z -52 ... 64,5 (± 132 x 116 m). Kampus di luar kotak itu (x -146 ... -72). Tanah dasar 420 m. Keputusan D1 (grid 100 x 100 unit = 420 m) berarti kota 2.0 jauh lebih lapang dari 1.0; lihat laporan Tahap 0.

## Pembanding Tahap 3 (refactor akar gedung)

Hasil refactor dibandingkan dengan baseline dengan memuat `baseline-1.0` di iframe pada origin yang sama: 4.866 baris geometri statis (jenis, parameter, matriks dunia, warna efektif, bahan) identik, begitu pula collider, pintu, titik tiba, penduduk, ikon peta, objek dan papan label. Uji pindah/putar gedung: `tools/test-buildings.js` (tes browser, cara menjalankan di kepala berkasnya).
