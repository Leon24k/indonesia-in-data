# Roadmap pipeline data

Prinsip: **API resmi dulu, scrape terakhir.** Semua scraper harus menyertakan
`source` + `quality` di setiap titik data (kolom yang sama dipakai
`src/data/types.ts`), mematuhi robots.txt, rate-limit sopan (≥1 detik antar
request), dan meng-cache hasil mentah di `scripts/scrape/cache/`.

Fase 1 — sudah jalan:

| Deret | Sumber | Status |
|---|---|---|
| PDB, inflasi, pengangguran, penduduk, harapan hidup, GNI, Gini, utang | World Bank API (`npm run data:fetch`) | ✅ 1960–2025 |
| Kemiskinan nasional | BPS/Susenas (dikurasi manual) | ✅ 1976–2024 |
| TI CPI | transparency.org (dikurasi) | ✅ 1995–2024 |
| Kabinet, presiden, pemilu, peristiwa | Setkab/Setneg/KPU (dikurasi) | ✅ 1945–2024 |

Fase 2 — ekspansi deret (API publik / API key gratis):

| Target | Sumber | Catatan teknis |
|---|---|---|
| PDB 1870–1960 | Maddison Project DB | CSV unduhan langsung, gap-filling era Soekarno |
| Kurs, uang beredar, cadangan devisa | BI SEKI | REST, perlu header identitas; data per bulan |
| APBN & realisasi, utang pemerintah 2010+ | Kemenkeu DJPPR + Open APBN | CSV publik; gabungkan dengan seri WB yang berhenti 2009 |
| Skor demokrasi | V-Dem (CSV), Freedom House, WGI | Unduhan tahunan, satu baris per tahun |
| Seri sosial lengkap | BPS WebAPI | Daftar key di webapi.bps.go.id; perlu registrasi |

Fase 3 — scrape HTML:

| Target | Sumber | Catatan |
|---|---|---|
| Jumlah UU per tahun (ganti seri estimasi) | peraturan.go.id / JDIH | Query per tahun → hitung dokumen jenis "Undang-Undang" |
| Daftar & profil menteri | Setkab + arsip kementerian | Strukturkan: nama, kementerian, mulai–selesai |
| Kehadiran & legislasi DPR | dpr.go.id, Formappi, PSHK | Formappi sudah merangkum — kutip + tautkan |
| Opini audit BPK | laporan IHPS (PDF) | Ekstraksi tabel per kementerian |
| Kasus korupsi pejabat | KPK, ICW | Laporan tahunan, sebagian PDF |

Fase 4 — arsip (manual/OCR):

- ANRI & Perpusnas: Statistik Indonesia era 1950–60an (scan → OCR → verifikasi).
- KITLV/Delpher untuk kolonial (opsional, sebelum 1945).
- Riset Anne Booth / Thee Kian Wie untuk validasi seri pra-1960.

Konvensi output scraper: tulis JSON ke `src/data/<sumber>.json` dengan bentuk
`{ year, value, note?, quality }[]` supaya langsung dimuat `src/data/wb.ts`-nya
pola. Contoh implementasi: `scripts/fetch-worldbank.mjs`.
