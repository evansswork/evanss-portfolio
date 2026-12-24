# Changelog

## v3.0 — tema gelap penuh

- Seluruh halaman kini memakai satu tema gelap ala aplikasi editing: isi duduk di panel berlapis di atas latar
  navy, dengan satu aksen merah-koral. Bagian terang yang dulu berupa daftar polos sudah tidak ada.
- About menjadi susunan bento (foto, bio, lokasi + jam setempat, studi, pekerjaan saat ini).
- "What I do" menjadi kartu berikon; tools dan skill berupa ubin dan chip; pendidikan, penghargaan dan
  sertifikat berupa panel; daftar role per kelompok berupa panel.
- Kontak dan footer dirombak: "Send a ready-made message" dihapus. Sekarang: alamat email besar, tombol
  Copy address / Write in Gmail / Download CV, tiga kanal, footer dengan navigasi dan tombol ke atas.
- Navigasi header berbentuk pil; kartu dan butir naik bergantian saat masuk layar.
- Dialog studi kasus dan halaman 404 mengikuti tema gelap.

## v2.4 — kedalaman visual, Fair Price Finder live

- Evidence: tiap tangkapan layar tampil dengan rasio aslinya dan tidak pernah diperbesar melebihi ukuran
  aslinya (sebelumnya di-crop 3:2 dan ditarik, sehingga gambar kecil pecah). Keterangan tampil di bawah frame.
- Fair Price Finder ditonjolkan sebagai proyek live: peran AI Engineer dalam tim berenam, stack TensorFlow +
  FastAPI, tombol "Open the live site", tangkapan layar situsnya, dan menjadi studi kasus unggulan untuk
  jalur Software.
- Pembuka: kartu kaca melayang (angka GMV dan situs live) yang miring mengikuti kursor, sorot yang mengikuti
  kursor, dan butiran film halus di permukaan gelap.
- About: foto kedua. Penutup: nama besar bergaris tepi.

## v2.3 — layar pembuka dan perapian

- Layar pembuka: hitungan 0–100 yang mengikuti pemuatan font dan potret, lalu tersingkap ke halaman. Tampil
  sekali per sesi; dilewati untuk tautan langsung ke studi kasus/role dan bila gerak dikurangi.
- WhatsApp tidak lagi ditampilkan di situs (nomor telepon hanya ada di CV). Pesan siap kirim lewat Gmail,
  aplikasi email, atau salin.
- Perapian: pembuka dua kolom sejak lebar tablet, skill sebagai chip, kolom pendidikan sejak tablet,
  petunjuk timeline/bukti menyesuaikan kursor atau layar sentuh, bilah halaman CV senada dengan situs.

## v2.2 — untuk perekrut

- Kontak: "pesan siap kirim". Pilih keperluan, sunting pesannya, lalu kirim lewat WhatsApp, Gmail, aplikasi
  email, atau salin. Tidak lagi bergantung pada aplikasi email di perangkat pengunjung.
- "Download CV" sekali klik: PDF satu halaman (Marketing dan Tech) dibuat oleh `npm run assets`.
- Segmen baru: baris brand yang pernah dibantu, "What I do" dengan saklar "Hiring for" (juga lewat tautan
  `?for=tech`), studi kasus unggulan dengan grafik, dan strip film berisi 16 tangkapan layar bukti.
- Tools tampil dengan logonya.
- Bagian Method dihapus (isinya terserap ke "What I do").
- Menu bagian untuk layar sempit.

## v2.1 — ruang sunting

- Bahasa visual baru: bagian gelap sebagai "layar" (pembuka, timeline, kontak), bagian terang sebagai "kertas".
- Pembuka gelap: potret dalam bingkai viewfinder dengan jam setempat, nama yang naik saat halaman dibuka,
  dan angka utama di dasarnya.
- Timeline bisa di-scrub: geser kursor untuk melihat role apa saja yang berjalan di bulan mana pun
  (bulan tersibuk dihitung otomatis).
- Daftar karya punya panel pratinjau yang mengikuti baris yang disorot.
- Header menjadi bilah progres ala pemutar video dan menandai bagian yang sedang dibaca.
- Method digambar sebagai empat klip di satu trek; grafik studi kasus tumbuh saat dibuka; tombol salin email.
- Bio dan ringkasan CV tidak lagi menyebut "second-year" (diganti "class of 2028", tidak akan kedaluwarsa).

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
