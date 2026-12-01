# jurulas.id

Situs jasa las rumah **jurulas.id** — gerbang & pintu pagar, kanopi, pagar & railing, teralis, tangga besi, las
panggilan & perbaikan — di Jabodetabek. Bagian dari grup [Inland](https://inland.co.id).

- **Teknologi:** Astro 7 (statis) + Tailwind v4, Cloudflare Workers (static assets + Worker `/api/*`), D1.
- **Fondasi:** sama dengan [inland.co.id](https://github.com/inland-code/inland.co.id).
- **Brand:** `docs/BRAND.md` · file logo di `public/brand/`.
- **Setup Cloudflare pertama kali:** `docs/SETUP.md` · dashboard `/admin`: `docs/DASHBOARD.md`.

## Perintah

```bash
npm ci
npm run dev        # http://localhost:4321
npm run check      # cek tipe situs + Worker
npm test           # unit test Worker
npm run build      # build + verifikasi URL + audit SEO
npm run preview    # jalankan dist/ + Worker secara lokal (wrangler)
```

## Struktur konten

| Lokasi                        | Isi                                                         |
| ----------------------------- | ----------------------------------------------------------- |
| `src/content/pages/id/*.json` | Halaman (beranda, layanan, kontak, dll.)                    |
| `src/content/posts/id/*.md`   | Artikel blog                                                |
| `src/assets/images/`          | Foto (saat ini placeholder — ganti dengan foto proyek asli) |
| `src/data/site.json`          | Nama, kontak, alamat, jam buka, media sosial                |
| `src/data/navigation.ts`      | Menu utama                                                  |
