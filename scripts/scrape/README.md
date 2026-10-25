# Roadmap pipeline data

Prinsip: **API resmi dulu, scrape terakhir.** Semua scraper harus menyertakan
`source` + `quality` di setiap titik data (kolom yang sama dipakai
`src/data/types.ts`), mematuhi robots.txt, rate-limit sopan (≥1 detik antar
request), dan meng-cache hasil mentah di `scripts/scrape/cache/`.

Fase 1 — sudah jalan:

| Deret | Sumber | Status |
|---|---|---|
| 38 deret makro/sosial (PDB, harga, fiskal, moneter, pendidikan, kesehatan, dll.) | World Bank API (`npm run data:fetch`) | ✅ 1960–2025 |
| PDB per kapita 1815–2022 | Maddison Project via Our World in Data (`node scripts/fetch-owid.mjs`) | ✅ termasuk era kolonial & Soekarno |
| Indeks demokrasi V-Dem 1800–2025, HDI 1990–2023 | OWID | ✅ |
| Kemiskinan nasional | BPS/Susenas (dikurasi manual) | ✅ 1976–2024 |
| TI CPI | transparency.org (dikurasi) | ✅ 1995–2024 |
| Jumlah UU, PP, dan Perpres per tahun 1945–2026 | JDIH Setneg (`node scripts/scrape/peraturan-rekap.mjs`, 3 request) | ✅ otomatis, ikut cron mingguan |
| Jumlah menteri per kabinet + roster Kabinet Merah Putih | Wikipedia EN (`node scripts/scrape/wikipedia-kabinet.mjs`) | ✅ kualitas perlu-verifikasi; 16/31 kabinet punya angka |
| Kabinet, presiden, pemilu, peristiwa | Setkab/Setneg/KPU (dikurasi) | ✅ 1945–2024 |

Fase 2 — ekspansi deret (skrip sudah disiapkan, menunggu bahan):

| Target | Sumber | Status skrip |
|---|---|---|
| Kurs JISDOR, uang beredar, cadangan devisa bulanan | BI SEKI | `bi-seki.mjs`: jalur API (daftar apiui.bi.go.id, set `BI_API_TOKEN`) atau unduhan CSV manual; petunjuk di kepala skrip |
| Realisasi APBN & utang 2010+ | Kemenkeu/DJPPR | `kemenkeu-apbn.mjs`: proses CSV unduhan manual (apbn-realisasi.csv, utang-pemerintah.csv); petunjuk di kepala skrip |
| Seri BPS level provinsi | BPS WebAPI | ditunda; perlu API key (webapi.bps.go.id) |
| Skor demokrasi lanjutan | Freedom House, Polity | belum; V-Dem sudah mengcover |

Fase 3 — scrape HTML:

| Target | Sumber | Catatan |
|---|---|---|
| Daftar & profil menteri | Setkab + arsip kementerian | Strukturkan: nama, kementerian, mulai–selesai |
| Kehadiran & legislasi DPR | dpr.go.id, Formappi, PSHK | Formappi sudah merangkum; kutip + tautkan |
| Opini audit BPK | laporan IHPS (PDF) | Ekstraksi tabel per kementerian |
| Kasus korupsi pejabat | KPK, ICW | Laporan tahunan, sebagian PDF |

Fase 4 — arsip (manual/OCR):

- ANRI & Perpusnas: Statistik Indonesia era 1950–60an (scan → OCR → verifikasi).
- KITLV/Delpher untuk kolonial (opsional, sebelum 1945).
- Riset Anne Booth / Thee Kian Wie untuk validasi seri pra-1960.

Konvensi output scraper: tulis JSON ke `src/data/<sumber>/<nama>.json` dengan bentuk
`{ year, value, note?, quality }[]` supaya langsung dimuat pola `src/data/wb.ts` /
`src/data/owid.ts` / `src/data/jdih.ts`, lalu daftarkan di `src/data/indicators.ts`.
