#!/bin/sh
# Mengolah foto profil untuk situs, seluruhnya di komputer ini:
#   1. latar dipotong (scripts/cutout.swift, Vision bawaan macOS)
#   2. dibingkai seperti pasfoto setengah badan: dari atas kepala sampai siku, bahu memenuhi lebar, rasio 892x1330
#   3. kontras dinaikkan sedikit, tepi potongan dirapikan, lalu disimpan sebagai WebP transparan dalam dua ukuran
# Pakai: sh scripts/portrait.sh [foto-sumber]   (butuh macOS 14+, Xcode Command Line Tools, ImageMagick 7)
# Foto sumber: orangnya berdiri tegak menghadap kamera. Makin besar resolusinya, makin tajam hasilnya.
set -e
SRC="${1:-assets/photos/evan-fleece.png}"
OUT=public/images/profile
TMP="$(mktemp -d)"

swift scripts/cutout.swift "$SRC" "$TMP/cut.png"

# kotak pembatas orangnya (WxH+X+Y) → bingkai: 94% lebar badan (lengan terpotong di tepi), mulai sedikit di atas kepala
# shortcut: mengandaikan orangnya berdiri tegak dan terlihat minimal sampai pinggang; foto lain perlu angka bingkai sendiri.
BOX="$(magick "$TMP/cut.png" -format '%@' info:)"
set -- $(echo "$BOX" | tr 'x+' '  ')
W=$(( $1 * 94 / 100 )); H=$(( W * 1330 / 892 ))
X=$(( $3 - ($W - $1) / 2 )); Y=$(( $4 - H * 45 / 1000 ))

magick "$TMP/cut.png" -background none -crop "${W}x${H}+${X}+${Y}" +repage -extent "${W}x${H}" \
  -filter Lanczos -resize 892x1330! \
  \( +clone -alpha extract -morphology Erode Disk:1.2 -blur 0x0.9 -level 8%,92% \) \
  \( -clone 0 -alpha off -selective-blur 0x1.4+4% -sigmoidal-contrast 3,50% -modulate 100,106,100 -unsharp 0x1.2+0.5+0.02 \) \
  -delete 0 +swap -alpha off -compose CopyOpacity -composite "$TMP/portrait.png"

magick "$TMP/portrait.png" -quality 86 -define webp:alpha-quality=92 -define webp:method=6 "$OUT/evan-portrait.webp"
magick "$TMP/portrait.png" -resize 50% -quality 86 -define webp:alpha-quality=92 -define webp:method=6 "$OUT/evan-portrait-446.webp"
rm -rf "$TMP"
ls -l "$OUT"/evan-portrait*.webp
