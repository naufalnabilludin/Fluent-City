# Rancangan Student Dormitory A (Fluent University)

Semua teks di dalam game memakai bahasa Inggris (nama ruangan, papan, plakat). Dokumen ini boleh berbahasa Indonesia.

## Keputusan
- 4 lantai, footprint sekitar 11,5 x 20 m, tinggi 15 m (sekitar 3,75 m per lantai). Pola sama seperti apartemen.
- Asrama A dibuka dulu (A = putra). Asrama B tetap papan "segera dibuka" sampai A selesai, lalu disalin (B = putri).
- Tahap awal buka lantai 1-2. Lantai 3-4 menyusul.
- Ada NPC dan dialog kehidupan kampus. Dialog tidak boleh memakai bahasa yang rumit di level awal.

## Denah per lantai
Lift dan tangga di satu ujung. Lorong tengah. Ruang bersama di ujung lorong.

| Lantai | Isi | Kamar bisa dimasuki |
|---|---|---|
| 1 | Lobby + Reception, Cafeteria, Common Room (sofa, TV, papan pengumuman) | - |
| 2 | 6 kamar (3 kiri, 3 kanan), Shared Kitchen | Room 202 |
| 3 | 6 kamar, Small Prayer Room (Mushola) | Room 302 |
| 4 | 4 kamar, Group Study Room, Mini Library (rak buku, sudut baca) | Room 402 |

Kamar lain: pintu terkunci, papan "Locked". Papan nama pintu menampilkan dua nama penghuni.

## Interior kamar (2 orang)
2 tempat tidur (boleh tingkat), 2 meja belajar + kursi, 1 lemari, rak buku kecil, jendela.

## NPC dan cerita
| Lokasi | NPC | Cerita | Tema kosakata |
|---|---|---|---|
| Lobby | Bu Ratna (penjaga asrama) | jam malam, tamu, paket tertahan, penghuni baru tersesat | rules, visitor, package |
| Cafeteria | Dimas (Ekonomi) | uang saku habis di tengah bulan | budget, afford, cheap |
| Common Room | Sinta (Komunikasi) | panik presentasi besok | presentation, deadline, nervous |
| Room 202 | Kevin (teman sekamar) | beda kebiasaan tidur, negosiasi jadwal | roommate, schedule, compromise |
| Shared Kitchen | Kak Wulan (S2) | masak bareng, beasiswa, tesis | recipe, scholarship, thesis |
| Prayer Room | Pak Hasan (tingkat akhir) | skripsi macet, bimbingan dosen | thesis, supervisor, revise |
| Room 302 | Tomi | pindahan dari luar kota, rindu rumah | homesick, adapt, hometown |
| Study Room | Alya (ketua kelompok) | persiapan ujian, bagi tugas | exam, group project |
| Mini Library | Rafi | rekomendasi buku, cari referensi | recommend, reference, borrow |

Keterkaitan dengan dosen: Sinta dengan Pak Reza (Komunikasi), Dimas dengan Bu Yuliana (Ekonomi), Pak Hasan dengan dosen pembimbing mana pun yang sudah ada.

## Tahapan
1. Lantai 1 + eksterior: pintu masuk, interior lobby/cafeteria/common room, lift dan tangga, papan lokasi.
2. Lantai 2: lorong, 6 pintu, Room 202 interior (2 orang), Shared Kitchen.
3. NPC lantai 1-2 (Bu Ratna, Dimas, Sinta, Kevin, Kak Wulan) + dialog JSON + profil + sync.
4. Lantai 3-4: kamar 302 dan 402, Prayer Room, Study Room, Mini Library + NPC sisanya.
5. Salin ke Asrama B (putri), ganti nama dan NPC penghuni.

Aturan: backup sebelum edit, jangan jalankan tes, jalankan node tools/sync-dialog.js setelah ubah dialog.
