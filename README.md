# Portofolio Evan Suryadinata

Situs statis dua halaman: portofolio (`/`) dan CV siap cetak (`/cv`).
Live: https://evanss-portfolio.vercel.app

Semua isi berasal dari file data di `content/`. HTML halaman utama disusun saat build, jadi browser menerima
halaman jadi dan hanya memuat ±4 kB JavaScript (tanpa pustaka).

## Menjalankan

```bash
npm install
npm run dev        # http://localhost:5173, muat ulang otomatis saat content/ diubah
npm run verify     # cek konten + lint + typecheck + build
npm run test:e2e   # alur utama + audit aksesibilitas (pertama kali: npx playwright install chromium)
```

Butuh Node 22 (lihat `.nvmrc`).

## Mengubah isi

| File | Isi |
| --- | --- |
| `content/profile.js` | Nama, peran, paragraf pembuka, bio, angka utama, kontak, teks CV |
| `content/experience.js` | Role per kelompok. `start`/`end` (`YYYY-MM`) menentukan bar di timeline |
| `content/projects.js` | Daftar "Selected work" dan isi studi kasus |
| `content/playbook.js` | Empat langkah di bagian Method |
| `content/skills.js` | Skill per kelompok dan daftar tools |
| `content/education.js`, `achievements.js`, `certificates.js` | Pendidikan, penghargaan, sertifikat |
| `content/settings.js` | Alamat situs (`siteUrl`) dan saklar Vercel Analytics |

Aturan yang perlu diingat:

- **Tautan bukti** (`proof`): `case:<slug proyek>`, `xp:<id role>`, `file:/files/x.pdf`, atau `url:https://…`.
  `npm run check` menolak tautan yang tidak menunjuk ke mana pun.
- **Gambar** ditaruh di `public/images/…` dan dirujuk dengan path mulai dari `/images/…`.
  Gambar yang dirujuk tetapi tidak ada menggagalkan build.
- **PDF** (sertifikat, piagam) ditaruh di `public/files/…`. Selama filenya belum ada, tautannya tidak ditampilkan.
- Tulis hanya yang sudah benar-benar ada. Situs tidak punya mode "TODO": yang tertulis langsung tampil.

## Foto profil

Foto sumber disimpan di `assets/photos/` (tidak ikut di-deploy). Yang tampil di situs dibuat oleh skrip:

```bash
npm run portrait                                 # dari assets/photos/evan-fleece.png
npm run portrait -- assets/photos/foto-baru.jpg  # dari foto lain (latar apa pun)
npm run og                                       # perbarui gambar pratinjau tautan + ikon
```

Skrip memotong latar di komputer ini (Vision bawaan macOS, foto tidak dikirim ke mana pun), membingkainya
seperti pasfoto setengah badan, menaikkan kontras, dan merapikan tepi potongan. Butuh macOS 14+, Xcode Command
Line Tools dan ImageMagick 7 (`brew install imagemagick`). Foto sumber sebaiknya berdiri tegak menghadap kamera
dan terlihat minimal sampai pinggang. Makin besar resolusi aslinya, makin tajam hasilnya: kirim file asli dari
kamera, bukan salinan dari WhatsApp.

## CV

`/cv` menyusun CV dari `content/` dalam dua versi (Marketing, Tech) dengan format ATS dan otomatis dipadatkan
supaya muat satu halaman A4. Tombol "Save as PDF" membuka dialog cetak browser.

## Deploy

Repo terhubung ke Vercel (proyek `evanss-portfolio`): setiap push ke `main` otomatis di-deploy.
`vercel.json` mengatur header keamanan (CSP) dan cache.

## Struktur

```
content/            data situs (yang paling sering diubah)
src/render.js       menyusun HTML halaman utama dari content/ (dijalankan saat build)
src/main.js         interaksi: filter + pratinjau karya, dialog studi kasus, scrub timeline, bilah progres
src/cv.js           halaman CV
src/styles/         site.css (halaman utama), cv.css
scripts/            plugin Vite, pemeriksa konten, pengolah foto, pembuat gambar pratinjau
tests/              Playwright: alur utama + aksesibilitas (axe)
assets/photos/      foto sumber
public/             file yang disajikan apa adanya (gambar, ikon, 404)
```

Versi lama (pulau 3D interaktif) tersimpan di branch lokal `archive/island-3d`.
