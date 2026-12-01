# Setup pertama kali (Cloudflare)

Langkah ini cukup sekali. Setelah selesai, setiap merge ke `main` otomatis tayang.

## 1. Data bisnis

Cek `src/data/site.json`. Sementara ini nomor WhatsApp, alamat, dan jam buka **memakai data Inland** (satu grup).
Ganti bila jurulas.id punya nomor/bengkel sendiri, lalu samakan `WHATSAPP_NUMBER` di `wrangler.jsonc`.
Isi akun media sosial (Instagram/TikTok) setelah dibuat — ikon otomatis muncul di footer.

## 2. Database D1

Di komputer yang sudah login Wrangler (atau Cloudflare → Storage & Databases → D1 → Create):

```bash
npx wrangler d1 create jurulas-db
```

Salin `database_id` yang muncul ke `wrangler.jsonc` (ganti `00000000-0000-0000-0000-000000000000`), lalu:

```bash
npm run db:migrate
```

## 3. Hubungkan repo ke Workers Builds

Cloudflare → Workers & Pages → Create → Import a repository → `inland-code/jurulas.id`.

- Build command: `npm run build:production`
- Deploy command: `npx wrangler deploy`
- Production branch: `main` · Build preview branch lain: **matikan**

## 4. Domain

Workers & Pages → `jurulas-id` → Settings → Domains & Routes → Add → Custom domain → `jurulas.id` (dan `www.jurulas.id`
diarahkan ke `jurulas.id`). Domain harus sudah memakai nameserver Cloudflare.

## 5. Dashboard `/admin`

Ikuti `docs/DASHBOARD.md` (GitHub OAuth App + secret).

## 6. Search Console

Tambahkan properti `https://jurulas.id/`, kirim `https://jurulas.id/sitemap_index.xml`.

## 7. Foto proyek

Ganti foto placeholder di `src/assets/images/` dengan foto asli (nama file sama). Setelah ada foto asli, hapus
`"noindex": true` di `src/content/pages/id/galeri.json` dan tambahkan foto ke galeri.
