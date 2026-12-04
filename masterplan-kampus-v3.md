# Masterplan Fluent University v3 (revisi)

Dibuat: 25 Nov 2026. Menggantikan `masterplan-kampus-v2.md` (v2 sudah sempat dikerjakan; v3 adalah revisi di atasnya). Cakupan: tata letak, bangunan luar, jalan, jalur sepeda. Interior lama tidak diubah. Lantai 3 dan lab belum.

## Perubahan dari v2
1. Rektorat pindah ke belakang tengah (utara), di bawah lapangan sepak bola. Tidak ada gedung di belakangnya.
2. Gedung Olahraga dipertahankan (ikut gambar referensi).
3. Hanya satu taman, di tengah (Taman Tengah, air mancur). Taman kecil lain dihapus.
4. Ada jalan mobil masuk dari gerbang ke parkir.
5. Asrama A dan B ramping di utara Komunikasi (tempat parkir mobil lama).
6. Perpustakaan Kampus dan Student Center di timur Rektorat (tempat parkir motor lama), ditumpuk utara-selatan.
7. Parkir motor dihapus. Parkir mobil satu, di timur Ekonomi dan Ilmu Budaya, dikecilkan.
8. Language Academy pindah ke dalam kampus (timur laut).
9. Parkir mobil dan lahan hijau di sisi gerbang dihapus.
10. Jarak antar gedung jurusan 8 m. Jarak lain minimal 5 m.
11. Jalur sepeda dan pos sepeda baru.

## Batas
Blok `blk_campus`: world x -195,61..-65,81 dan z -195,61..-32,89 (130 x 163 m). Jalan keliling blok tidak diubah.

## Kerangka lokal
u = x + 195,61 (0 barat, 130 timur). v = z + 195,61 (0 utara, 163 selatan). Satuan meter. Utara di atas.

## Tabel bangunan (u0..u1, v0..v1)
| Zona | Bangunan | u0..u1 | v0..v1 | Tinggi | Status |
|---|---|---|---|---|---|
| Olahraga | Lapangan Sepak Bola (tribun utara) | 10..66 | 3..26 | datar | ada |
| Olahraga | Gedung Olahraga | 74..122 | 3..26 | 12 | belum dibuka |
| Hunian | Asrama Mahasiswa A | 10..21,5 | 32..52 | 15 | belum dibuka |
| Hunian | Asrama Mahasiswa B | 23,5..35 | 32..52 | 15 | belum dibuka |
| Administrasi | Rektorat (pintu ke selatan) | 40..70 | 33..49 | 14 | bisa dimasuki |
| Pengetahuan | Perpustakaan Kampus | 76..104 | 32..41 | 11 | belum dibuka |
| Kehidupan mahasiswa | Student Center | 76..104 | 45..54 | 10 | belum dibuka |
| Bahasa | Language Academy | 107..123 | 32..68 | 12 | bisa dimasuki (pindahan) |
| Parkir | Parkir Mobil | 107..123 | 74..104 | datar | ada |
| Akademik barat | Komunikasi | 9..34 | 60..74 | 13 | bisa dimasuki |
| Akademik barat | Psikologi | 9..34 | 82..96 | 13 | bisa dimasuki |
| Akademik barat | Antropologi | 9..34 | 104..118 | 13 | bisa dimasuki |
| Akademik timur | Ekonomi | 76..101 | 60..74 | 13 | bisa dimasuki |
| Akademik timur | Ilmu Budaya | 76..101 | 82..96 | 13 | bisa dimasuki |
| Akademik timur | Filsafat | 76..101 | 104..118 | 13 | bisa dimasuki |
| Hijau | Taman Tengah (fountain di u 55, v 86) | 38..72 | 54..118 | datar | ada |
| Administrasi | Plaza Utama | 34..76 | 122..135 | datar | ada |
| Akses | Gerbang Utama (pilar u 44,5..65,5) | 44,5..65,5 | 149..155 | 5 | ada |

Gedung jurusan 25 x 14 m. Jarak antar gedung jurusan (vertikal) 8 m. Jarak Asrama ke Komunikasi 8 m. Jarak Student Center ke Ekonomi minimal 5 m.

## Jalan kendaraan
- Jalan barat: u 1..6, v 27..143.
- Jalan timur: u 124..129, v 27..143.
- Jalur utara: v 27..31, dari u 1 sampai u 129.
- Jalan selatan: v 137..143, dari u 1 sampai u 129.
- Jalan masuk gerbang: u 50..60, dari v 143 sampai v 163 (batas blok), dua lajur. Trotoar u 47..50 dan u 60..63.
- Rute mobil: gerbang, jalan selatan ke timur, jalan timur ke utara, parkir mobil (u 107..123, v 74..104), masuk dari tepi barat jalan timur.
- Jalan barat dan jalur utara tidak dipakai mobil untuk sekarang. Tetap dibangun sebagai jalan servis dan cadangan.

## Jalur pejalan kaki
- Sumbu tengah: u 57..61 dari v 49 (Rektorat) ke v 127 (Plaza), menembus taman.
- Samping taman: u 34..38 dan u 72..76, v 54..118.
- Penghubung antar gedung jurusan: v 76..80 dan v 98..102 (lebar 4 m), sisi barat u 9..38 dan sisi timur u 72..101.
- Asrama ke akademik: setapak u 21,5..23,5 dari v 52 ke v 60.

## Jalur dan pos sepeda
- Jalur sepeda (lebar 1,2 m, warna hijau, garis putus putih) mengelilingi taman: u 36 (barat) dan u 74 (timur) dari v 54 sampai v 120, ditutup di v 54 (utara) dan v 120 (selatan).
- Dua pos sepeda di sudut selatan taman: u 36..41,5, v 123,5..127,5 dan u 68,5..74, v 123,5..127,5. Tiap pos berisi 4 sepeda yang bisa diambil.
- Sepeda bebas dikendarai di seluruh area kampus, seperti mobil, termasuk di jalan kendaraan dan pedestrian. Jalur hijau hanya jalur utama.
- Pakai mekanik sepeda yang sudah ada (`mountBike`, papan kind `bike`). Jangan membuat sistem baru. Kecepatan sepeda tidak boleh melewati kecepatan lari pemain kali 2.

## Aturan teknis
- Bangunan: collider, pintu, papan nama, penanda E.
- Gedung jurusan dan Rektorat tetap memakai kunci ruang (`faculty_*`, `rectorate`). Hanya pintu luar dan posisi yang berubah. Interior tidak disentuh.
- Perpustakaan Kampus, Student Center, Gedung Olahraga, Asrama A dan B tetap berstatus "segera dibuka" (papan kind `locked`).
- Language Academy: kunci ruang `school` dan seluruh interior, lift ke lantai 2, tutor Jejak, dan NPC tidak berubah. Hanya bangunan luar dan pintu masuk yang dipindah ke kampus. Pintu lama di kota harus dihapus atau diganti papan "pindah ke kampus". **Keputusan terbuka:** apa yang menempati lahan Language Academy lama di kota.
- Peta mini dan peta penuh memakai posisi baru. Perbarui `CAMPUS_BLD` (x, z, mx, mz) dan data tempat `school` (arrive, pintu, jalur taksi dan halte terdekat).
- Pohon dan NPC hiasan mengikuti zona baru. Tidak ada pohon di jalan, jalur sepeda, atau depan pintu.
- Perbarui `campus_layout.json`. Hapus label lama "Fak. FISIP", "Fak. Sosial", "Fak. Humaniora". Jalankan `node tools/sync-dialog.js`.

## Syarat selesai
- Tidak ada footprint tumpang tindih atau keluar blok.
- Mobil bisa masuk gerbang dan sampai ke parkir mobil timur, dan bisa keluar lagi.
- Setiap gedung punya akses pejalan kaki dan pintu yang tidak terhalang.
- Sepeda bisa diambil di pos dan dikendarai di jalur dan di luar jalur.
- Language Academy bisa dimasuki dari kampus, lift dan lantai 2 tetap jalan.
- `node --check` lolos.

## Tahap berikutnya
1. Gedung jurusan 3 lantai (lantai 3: lab, ruang diskusi).
2. Lobi, resepsionis, toilet, tangga atau lift.
3. Buka Perpustakaan, Student Center, Asrama, Gedung Olahraga.
4. Stasiun kereta layang yang dekat kampus.
