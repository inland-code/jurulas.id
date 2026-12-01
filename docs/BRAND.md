# Panduan brand jurulas.id (v1.0)

Panduan visual lengkap (dengan contoh gambar) ada di kanvas desain "Konsep Logo jurulas.id" → artboard
**Panduan Logo**. Ringkasan untuk pengembang:

## Logo

- Logo = ikon **kedok las** + tulisan **jurulas.id** (Roboto Condensed ExtraBold, sudah diubah jadi path).
- **Selalu tanpa tagline.**
- Area aman: setengah tinggi kedok di keempat sisi.
- Ukuran minimum: logo horizontal 120 px (layar) / 30 mm (cetak); di bawah itu pakai ikon saja (min. 24 px / 8 mm).
- Jangan: menambah tagline, melebarkan/memipihkan, memutar, mengganti warna di luar palet, memberi bayangan/gradasi,
  menaruh di latar ramai tanpa panel, memisahkan ".id", mengetik ulang tulisan logo.

| File (`public/brand/`)        | Pakai untuk                         |
| ----------------------------- | ----------------------------------- |
| `jurulas-logo.svg`            | Latar putih/terang                  |
| `jurulas-logo-putih.svg`      | Latar Baja/gelap                    |
| `jurulas-logo-mono-hitam.svg` | Cetak 1 warna, latar kuning         |
| `jurulas-logo-mono-putih.svg` | Sablon, cutting stiker              |
| `jurulas-ikon.svg` / `-putih` | Ikon tanpa latar                    |
| `jurulas-ikon-kotak.svg`      | Foto profil, favicon, ikon aplikasi |
| `jurulas-ikon-kuning.svg`     | Ikon di latar kuning                |

## Warna

| Nama      | HEX       | Token CSS                 | Pakai untuk                                    |
| --------- | --------- | ------------------------- | ---------------------------------------------- |
| Baja      | `#1B242C` | `espresso-900`, `heading` | Teks utama, header/footer gelap, kedok         |
| Nyala     | `#F5A400` | `brand-500`               | Tombol utama, aksen. Bukan teks kecil di putih |
| Abu Tua   | `#5A6570` | `espresso-500`            | Teks pendukung                                 |
| Abu Muda  | `#8A949E` | —                         | ".id" di logo terang, garis                    |
| Abu Latar | `#EEF0F2` | `sand`                    | Latar section                                  |

Teks tautan di latar putih memakai `accent` (`#8F5B00`, kontras cukup), bukan Nyala.

## Huruf

- Judul: **Roboto Condensed ExtraBold** (`font-display`), file `src/assets/fonts/roboto-condensed-extrabold-latin.woff`
  (Roboto, lisensi OFL — `src/assets/fonts/OFL-Roboto.txt`).
- Isi: **Roboto** (sama dengan situs Inland).
