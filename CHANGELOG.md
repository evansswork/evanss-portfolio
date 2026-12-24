# Changelog

## v2.0 — desain ulang formal

- Konsep baru: satu halaman statis yang formal. Bagian pembuka dengan potret, empat angka utama yang
  masing-masing menaut ke buktinya, daftar karya, grafik timeline karier (14 role dalam 4 jalur),
  metode kerja, skill, pendidikan, dan kontak.
- Dihapus: pulau 3D, karakter, menu game, achievement, suara, stiker, command palette, dan semua mode "TODO".
- Konten dibersihkan: tidak ada lagi teks TODO, tautan kosong, screenshot yang belum ada, atau penghargaan
  yang belum resmi. Proyek IT hanya menampilkan yang sudah bisa dibuktikan.
- Halaman disusun saat build dari `content/`. JavaScript halaman utama turun dari ±950 kB menjadi ±1 kB;
  dependensi three.js, GSAP, Lenis dan simple-icons dicabut. Font di-host sendiri (tanpa Google Fonts).
- CV pindah ke halaman sendiri (`/cv`): dua versi, format ATS, muat satu halaman A4.
- Foto profil baru, diolah oleh `npm run portrait`: latar dipotong secara lokal, dibingkai setengah badan di atas panel navy.
- Gambar pratinjau tautan, ikon, dan halaman 404 mengikuti tampilan baru. `siteUrl` diisi.
- Test end-to-end ditulis ulang: 18 test selesai dalam beberapa detik.

Riwayat v1 sampai v17 (versi pulau 3D) ada di riwayat git dan branch lokal `archive/island-3d`.
