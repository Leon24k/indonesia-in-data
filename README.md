# Indonesia in Data

> (nama bisa diganti satu baris di `src/lib/site.ts`; sebelumnya sempat memakai
> "Republik dalam Angka" dan "Pemerintah dari Data")

Situs statistik kinerja pemerintah Indonesia: presiden, DPR, kabinet, tahun demi
tahun dari era Soekarno sampai hari ini. Landing page publik ("coming soon"),
arsip angka terbuka setelah login Google (Supabase Auth), siap deploy ke Vercel.

## Isi arsip (v0)

- **11 deret indikator**, ±475 titik data, 1945–2025: PDB, inflasi, kemiskinan,
  pengangguran, penduduk, harapan hidup, GNI per kapita, Gini, utang pemerintah,
  Indeks Persepsi Korupsi, UU disahkan per tahun.
- **8 era presiden** dengan kabinet, pemilu, dan peristiwa besarnya.
- Chart per indikator dengan **pita era**, **garis guncangan** (1997, 1998, 2020…),
  dan **mutu data sebagai bentuk garis** (penuh = resmi, putus-putus = estimasi).
- Sumber tercantum di setiap chart dan tabel.

Data makro ditarik langsung dari World Bank API (`npm run data:fetch`) dan
dikurasi dari BPS/KPU/Transparency International. Roadmap pipeline lengkap
(BI SEKI, Kemenkeu, JDIH, BPK, KPK, V-Dem, ANRI): `scripts/scrape/README.md`.

## Menjalankan lokal

```bash
npm install
npm run dev        # http://localhost:3000
```

Tanpa env Supabase, landing page & halaman login tetap jalan (tombol Google
menampilkan panduan setup). Dashboard butuh login.

```bash
cp .env.example .env.local   # lalu isi dua variabel di bawah
npm run data:fetch           # menyegarkan deret World Bank (opsional)
```

## Setup Supabase + Google Auth

1. Buat project di [supabase.com](https://supabase.com) (region Singapore).
2. **Authentication → Providers → Google**: aktifkan. Butuh OAuth client di
   Google Cloud Console (Credentials → OAuth client ID → Web application):
   - Authorized redirect URI: `https://<PROJECT-REF>.supabase.co/auth/v1/callback`
   - Isi Client ID & Secret di Supabase.
3. **Authentication → URL Configuration**:
   - Site URL: `http://localhost:3000` (dev) atau domain Vercel (prod).
   - Redirect URLs: tambahkan `http://localhost:3000/auth/callback` dan
     `https://<domain-anda>/auth/callback`.
4. **Project Settings → API**: salin URL & anon key ke `.env.local`
   (atau Environment Variables Vercel).
5. **Database**: sudah otomatis lewat CI/CD (lihat bagian berikutnya). Kalau ingin manual
   sekali saja: **SQL Editor** → tempel isi `supabase/migrations/20241024000000_init.sql`
   → Run (skrip idempotent, aman dijalankan berulang).

## CI/CD: GitHub → Vercel → Supabase

Alur lengkapnya:

```
push/PR ke GitHub ──► Action CI (npm ci + build)      [PR wajib hijau]
       │
 push ke main ──►►► Vercel auto-deploy (import repo sekali, tanpa config)
       │
 supabase/migrations/** berubah ──► Action "Supabase migrate" (db push ke produksi)
       │
 Senin 08:00 WIB ──► Action "Refresh data" (World Bank) ──► auto-commit ──► Vercel redeploy
```

Setup sekali saja:

1. **Repo GitHub**: sudah ada (CI/CD dibangun otomatis). Cukup `git push` untuk deploy.
2. **Vercel**: [vercel.com/new](https://vercel.com/new) → import repo ini → tambahkan env var
   `NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_ANON_KEY` (Production + Preview).
   Setelah domain dapat, tambahkan `https://<domain>/auth/callback` ke Redirect URLs
   Supabase dan ganti Site URL.
3. **Secrets GitHub Actions** (repo → Settings → Secrets and variables → Actions):
   - `SUPABASE_PROJECT_REF` — ref project, mis. `vpqpaxwawanbvfzahrbl`
   - `SUPABASE_DB_PASSWORD` — password database project
   - `SUPABASE_ACCESS_TOKEN` — buat di supabase.com → Account → **Access Tokens**

Setelah itu: menambah file `.sql` baru di `supabase/migrations/` lalu push ke `main`
otomatis diterapkan ke database produksi; data World Bank menyegarkan diri tiap Senin
pagi; dan deploy berjalan sendiri setiap push.

## Struktur

```
src/
  app/                 # landing (/), /login, /auth/*, /api/waitlist,
                       # dashboard: /dashboard, /dashboard/era/[slug],
                       # /dashboard/indikator/[id]
  components/          # chart timeline, guilloche (SVG parametrik), era strip
  data/                # modul data + JSON hasil fetch; types.ts = kontrak mutu data
  lib/                 # site.ts (nama & tagline), format id-ID, supabase client
scripts/
  fetch-worldbank.mjs  # pipeline data fase 1
  scrape/README.md     # roadmap pipeline fase 2–4
supabase/
  migrations/          # diterapkan otomatis oleh Action "Supabase migrate"
.github/workflows/     # ci.yml · supabase-migrate.yml · data-refresh.yml
```

## Kebijakan data

- Setiap titik data membawa `quality`: `resmi` / `estimasi` / `perlu-verifikasi`,
  divisualkan sebagai garis penuh vs putus-putus.
- Era Soekarno memang bolong; bolongnya diperlihatkan, bukan dihaluskan.
- Situs independen, bukan afiliasi pemerintah RI; semua data dari publikasi
  resmi & lembaga internasional.
