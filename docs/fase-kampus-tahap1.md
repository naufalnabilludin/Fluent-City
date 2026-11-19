# Fase Kampus Tahap 1: Kerangka Kawasan Fluent University

Dokumen ini adalah spec dan prompt untuk Claude Code. Baca juga PLAN.md (bagian 2b dan 5) dan CATATAN.md sebelum mengerjakan apa pun.

**Model yang disarankan:** Opus (karena menyambung ke jaringan jalan dan taksi yang sudah ada).
**Lingkup:** hanya Tahap 1, yaitu kerangka kawasan. Interior gedung, kosakata, dan dialog kampus **bukan** bagian dari fase ini.

---

## 1. Tujuan

Menambahkan satu kawasan baru di peta Fluent City, yaitu kampus. Kawasan ini sudah terlihat lengkap dari awal (gerbang, jalan, lapangan, taman, rektorat, parkir), tetapi gedung jurusannya belum bisa dimasuki. Tujuannya supaya pemain tahu kawasan ini sedang berkembang, bukan bug.

---

## 2. Denah referensi

Denah yang disetujui ada di chat (denah_kampus_humaniora_v5). Koordinat di bawah dalam ruang SVG 680 x 740. Skalakan ke ukuran peta game, tetapi jaga proporsi dan urutan posisi.

| Elemen | Koordinat SVG (x, y, lebar x tinggi) | Catatan |
|---|---|---|
| Latar kawasan | 30, 30, 620 x 680 | Batas kawasan, sudut membulat |
| Jalan utama vertikal | 310, 220, 60 x 450 | Dari plaza ke gerbang |
| Jalan melintang | 30, 400, 620 x 40 | Membagi kawasan jadi utara dan selatan |
| Rektorat | 250, 95, 180 x 90 | Utara, ujung jalan utama |
| Plaza utama | 270, 192, 140 x 26 | Di depan rektorat |
| Lapangan utama | 40, 250, 200 x 120 | Barat, di sisi kiri jalan melintang |
| Taman tengah | ellipse cx 500, cy 300, rx 90, ry 55 | Timur, di sisi kanan |
| Gerbang Fluent University | 282, 672, 116 x 22 (+ dua pilar) | Selatan, di ujung jalan utama |
| Parkir mobil | 540, 450, 110 x 56 | Timur, dekat gerbang |
| Parkir motor | 540, 527, 110 x 56 | Timur, dekat gerbang |

Gedung jurusan (masing-masing 200 x 56 untuk sisi barat, 130 x 56 untuk sisi timur):

| Nama | Fakultas | Sisi | Posisi (x, y) |
|---|---|---|---|
| Komunikasi | Fak. FISIP | Barat, baris atas | 40, 450 |
| Psikologi | Fak. Sosial | Barat, baris tengah | 40, 527 |
| Antropologi | Fak. Humaniora | Barat, baris bawah | 40, 604 |
| Ekonomi | Fak. Ekonomi | Timur, baris atas | 390, 450 |
| Ilmu Budaya | Fak. Humaniora | Timur, baris tengah | 390, 527 |
| Filsafat | Fak. Humaniora | Timur, baris bawah | 390, 604 |

Catatan: di denah, Antropologi dan Filsafat ada di baris bawah. Sisi barat (kiri jalan) berisi 3 gedung. Sisi timur (kanan jalan) berisi 3 gedung dan 2 lahan parkir.

---

## 3. Aturan Tahap 1

1. **Gerbang** bernama "Fluent University". Ada pilar dan papan nama di atas gerbang. Gerbang adalah pintu masuk kawasan.
2. **Jalan utama kampus** dibangun seperti denah. Jalan ini harus bisa dilalui pemain dan tersambung ke jaringan jalan Fluent City (lihat bagian 4).
3. **Rektorat, plaza, lapangan, taman, dan parkir** dibangun sebagai objek dekoratif. Tahap 1 tidak membuat interior untuk rektorat, sehingga bangunannya tidak bisa dimasuki.
4. **Enam gedung jurusan** dibangun sebagai kerangka:
   - Bangunannya terlihat, dengan papan nama jurusan di depan tiap slot.
   - Pintunya terkunci. Di pintu ada papan "Segera dibuka".
   - Tidak ada interior, tidak ada NPC, tidak ada dialog, dan tidak ada kosakata.
   - Tekan E di pintu hanya menampilkan toast "Segera dibuka" (teks Inggris, dengan terjemahan Indonesia di HUD seperti pola kata lain). Jangan memicu fade ke interior.
5. **Tidak menambah** entri ke vocab.json dan dialog.json. Tidak mengubah daftar 20 tempat di PLAN.md bagian 2.
6. **Tidak mengubah** perilaku 20 tempat yang sudah ada, termasuk level buka, misi, dan taksi yang sudah berjalan.

---

## 4. Penghubung ke kota

Default yang diusulkan (konfirmasi dulu sebelum dikerjakan, lihat PLAN.md bagian 6):

- Jalan utama kampus tersambung ke **jalan utama Fluent City** di sisi barat. Pemain bisa berjalan kaki atau berkendara ke gerbang.
- **Taksi Pak Hadi** menambahkan "Fluent University (gerbang)" sebagai tujuan baru. Ongkos mengikuti aturan taksi yang sudah ada.
- Kampus **tidak** perlu fast travel di Tahap 1.

Kalau jaringan jalan kota belum punya titik di sisi barat, tambahkan satu segmen jalan dari jalan utama kota ke gerbang. Jangan memindahkan jalan yang sudah ada.

---

## 5. Data

Simpan data kampus di satu file terpisah, misalnya `campus_layout.json`, supaya bisa diperluas di Tahap 2. Isinya:

- `campus_id`: "fluent_university"
- `gate`: nama, posisi, dan arah masuk
- `roads`: daftar segmen
- `landmarks`: rektorat, plaza, lapangan, taman, parkir (dekoratif)
- `faculty_slots`: enam entri dengan `slot_id`, `name_id`, `faculty`, `side`, `position`, `status: "locked"`, dan `unlock_phase: 2`

Jangan menaruh teks kosakata atau dialog di file ini.

---

## 6. Langkah kerja (untuk Claude Code)

1. Baca PLAN.md dan CATATAN.md. Jangan membaca index.html penuh. Cari dulu dengan grep, misalnya `grep -n "PLACES\|taxi\|destinations\|road" index.html | head -50`.
2. Tulis `campus_layout.json` sesuai bagian 5.
3. Bangun geometri kawasan: latar, jalan, gerbang, rektorat, plaza, lapangan, taman, parkir. Pakai material dan warna yang sudah dipakai di game agar konsisten.
4. Bangun enam slot gedung dengan papan nama dan pintu terkunci.
5. Tambahkan label gerbang "Fluent University" dan label papan nama jurusan.
6. Sambungkan jalan kampus ke jaringan kota (bagian 4).
7. Tambahkan tujuan "Fluent University (gerbang)" ke daftar taksi.
8. Tambahkan kampus ke peta (minimap dan peta penuh) sebagai kawasan, bukan sebagai tempat ke-21. Jika peta penuh belum ada, cukup tandai kawasannya di data.
9. Uji: pemain bisa masuk dari kota ke gerbang, berjalan ke tiap gedung, tekan E di pintu terkunci dan melihat toast "Segera dibuka", dan 20 tempat lama tetap berjalan.

**Laporan akhir (singkat):** file yang diubah, file baru, hal yang dilewati, dan hasil uji. Jangan menulis ulang PLAN.md dari sesi ini.

---

## 7. Di luar lingkup Tahap 1

- Interior 6 gedung jurusan
- Kosakata dan dialog kampus (direncanakan di Tahap 2)
- Interior rektorat dan NPC kampus
- Fast travel ke kampus
- Peta penuh dengan detail jalan kampus (cukup kawasan)
