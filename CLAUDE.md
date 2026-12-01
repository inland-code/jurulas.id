# jurulas.id

Situs **jurulas.id**: jasa las B2C untuk rumah — gerbang & pintu pagar, kanopi, pagar & railing, teralis, tangga besi,
las panggilan & perbaikan — di Jabodetabek. Bagian dari **grup Inland** (https://inland.co.id). Pemilik non-teknis:
jelaskan dalam **Bahasa Indonesia sederhana**, pandu langkah dashboard (Cloudflare/GitHub/Search Console) satu per satu.

Fondasi kode sama dengan `inland-code/inland.co.id` (Astro + Cloudflare Worker + D1). Perbaikan umum di fondasi
sebaiknya diterapkan juga ke repo saudara (inland.co.id, ropeaccesscenter.id).

## Aturan wajib

- **Jangan commit rahasia** (token, secret, `.env`). Secret hanya di Cloudflare → Variables and Secrets.
- **Email pribadi pemilik dijaga privat**. Email bisnis yang boleh tampil hanya `info@jurulas.id`.
- **Jangan cantumkan kredit desainer pihak ketiga** dan **jangan cantumkan ID model AI** di commit/PR/kode.
- **Jangan pakai Cloudflare Zero Trust/Access**. Login dashboard = GitHub OAuth.
- **Logo tanpa tagline.** Ikuti `docs/BRAND.md` (kedok las, warna Baja `#1B242C` + Nyala `#F5A400`, Roboto Condensed
  untuk judul, Roboto untuk isi). File logo resmi di `public/brand/` dan `src/assets/brand/`.
- Jangan mengarang harga, garansi, lama pengerjaan, sertifikasi, testimoni, atau statistik jurulas.id. Yang belum
  pasti ditulis sebagai faktor/penjelasan, bukan angka.
- Foto di `src/assets/images/` saat ini **placeholder** ("Foto proyek segera diganti"). Ganti dengan foto proyek asli
  (nama file sama → tidak perlu ubah konten). Halaman galeri `noindex` sampai foto asli ada.
- URL yang sudah tayang dikunci di `migration/url-inventory.csv` (dicek `verify-urls` saat build). Jangan ganti slug
  halaman yang sudah terindeks; kalau terpaksa, tambahkan redirect 301 di `public/_redirects`.
- jurulas.id, Inland, dan Rope Access Center **satu grup**: footer menautkan Inland & RAC, JSON-LD `parentOrganization`.

## Alur kerja setiap perubahan

1. Branch kerja sesuai instruksi sesi; jangan push ke `main`.
2. `npm run format` → `npm run check` (0 error) → `npm test` → `npm run build` (verify-urls ✓, **seo-audit 0 error**).
3. Untuk perubahan tampilan, cek halaman di browser (Playwright) sebelum melapor.
4. Commit → push → **PR draft** → tunggu cek GitHub `check` hijau → **merge hanya bila pemilik meminta**.
5. Laporkan ke pemilik dalam bahasa sederhana + cara cek di situs live (`?cek=1` untuk hindari cache).

Skill proyek di `.claude/skills/`: `tambah-artikel`, `artikel-jadi-halaman-layanan`, `cek-sebelum-merge`.

## Arsitektur singkat

- **Astro 7 statis** (`trailingSlash: 'always'`, `build.format: 'directory'`), Tailwind v4, admin Preact di `/admin`.
- **Cloudflare Worker** (`worker/`) hanya untuk `/api/*`: formulir kontak → D1 `jurulas-db` → WhatsApp, login GitHub
  OAuth, API dashboard (commit via GitHub contents API), dan **cron IndexNow** tiap jam.
- **Workers Builds**: push ke `main` → deploy produksi otomatis (setelah setup di `docs/SETUP.md`).
- Konten: `src/content/pages/id/*.json` (template `service` untuk halaman layanan), `src/content/posts/id/*.md`.
  Saat ini hanya Bahasa Indonesia; folder `en/` boleh ditambah nanti (pasangan dihubungkan `translationKey`).
- Menu di `src/data/navigation.ts`, footer di `src/components/Footer.astro`. Data bisnis & sosial di `src/data/site.json`.
- Batas SEO di `src/content/schema.ts`: judul SEO ≤ 70 (ideal ≤ 60), meta description 50–170 (ideal 120–160).
- Token warna di `src/styles/global.css`: nama `brand-*` = kuning Nyala, `espresso-*` = abu Baja (nama dipertahankan
  dari fondasi Inland). Font judul `font-display` = Roboto Condensed ExtraBold (`src/assets/fonts/`).
