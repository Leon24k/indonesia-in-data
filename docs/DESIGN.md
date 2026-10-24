# DESIGN.md — Indonesia in Data

<!-- impeccable:design-schema 1 -->

Diturunkan dari dunia yang dibangun (ground truth kode), bukan dari niat.
Arah: kandidat 5 dari 7 grounded (grafir keamanan / pelat spesimen uang kertas),
seed 54540a7a, mode landing = Persuade, dashboard = Operate.

## Palet

Dua rezim cahaya lewat CSS variables (`:root` / `.dark`), satu set token:

| Peran | Token | Siang (kertas) | Malam (lemari besi) | Pemakaian |
|---|---|---|---|---|
| Kertas (ground) | `paper` | `#f4efe1` | `#141a16` | Seluruh permukaan |
| Kertas dalam | `paperdeep` | `#eae3cf` | `#1b231d` | Lapisan netral kedua |
| Tinta intaglio | `ink` | `#232720` | `#e9e4d3` | Teks utama, garis chart, bingkai pelat |
| Tinta lembut | `inksoft` | `#5a6152` | `#a8ae9e` | Teks sekunder, ticks |
| Hijau lemari besi | `vault` | `#2e5641` | `#7fb98d` | Struktur: pita era, tautan, nilai positif |
| Merah stempel | `merah` (+`--c-merah-deep` hover) | `#b3271e` | `#d96a5e` | SATU sinyal: CTA, stempel, guncangan, fokus |
| Kuning kuningan | `brass` | `#8a6d1f` | `#d4b25e` | Peringatan setup (hemat) |

Malam bukan sekadar inversi: kertas menjadi hijau-tinta gelap, tinta menjadi
gading, dan merah dinaikkan terangnya agar kontras bertahan. Toggle di header
menyimpan pilihan di localStorage, mengikuti `prefers-color-scheme` saat pertama
kali, dan mengumumkan event `themechange` yang dibaca chart (recharts butuh
warna imperatif). Skrip kecil di atas body menerapkan kelas sebelum cat pertama.

Strategi warna: Committed (hijau membawa struktur, merah hanya sinyal).
Pita era dibedakan lewat TINTS berulang `[.10,.045,.13,.075,.10,.045,.075,.13]`
(anggaran cahaya) — aman untuk buta warna karena berbasis gelap-terang.

## Tipografi

- `display`: **Cinzel** 700/900 — caps romawa tergrafir; hanya judul, nama presiden,
  nomor seri. Ukuran hero `text-[2.9rem]→[4.6rem]`, halaman dalam 3xl–5xl.
- `sans`: **Archivo** 400–700 — seluruh UI, badan teks, label.
- `mono`: **Martian Mono** 300/400/700 — SEMUA angka & data (`.tnum`
  tabular-nums): ledger, ticks axis, tabel, nomor seri. Ukuran mikro 9–11px.
- Semua via @fontsource (self-host, build hermetik). Skala tetap rem (Operate),
  tracking display −0.01…−0.02em, tracking label mono +0.18…0.22em.

## Material & komponen inti

- `.plate` — pelat spesimen: kertas + bingkai 1.5px tinta + bingkai dalam 0.5px
  (::after inset 3px) + bayangan offset lembut. Kontainer universal konten.
- Guilloche (SVG parametrik murni, `components/guilloche.tsx`): rosette
  superposisi 6 cincin sinus radial (k=9–34, opasitas 5–11%) untuk medan hero;
  band 3 gelombang sinus horizontal untuk tepi kartu spesimen. Geometri
  deterministik — bukan gambar.
- `.microline-y/.microline-x` — garis mikro 1px interval 5–6px, hanya di
  register tepi hero (konvensi cetak keamanan).
- `.btn-intaglio` — tombol pelat: bingkai ganda inset; hover = tinta penuh +
  geser 0.5px (register cetak); aktif = tekan 1px + inset shadow; varian
  `.btn-merah` untuk aksi utama.
- `.stamp` — stempel merah 2.5px, rotasi −6°, tracking 0.28em (SEGERA).
- `.perf` — perforasi sobekan (border dotted) sebagai pemisah bagian.
- Kerah era (`EraStrip`) — kolom era dengan `flexGrow = max(tahun,7)`: lebar
  proporsional masa jabatan; era aktif = tinta penuh.

## Tata halaman

- Lebar maksimum konten `--max-ledger 72rem`, padding 5 (mobile) / 8 (≥sm).
- Landing (Persuade): nav garis rambut → hero 2 kolom (7/5) dengan pelat
  spesimen data nyata di kanan → band bukti ber-chart → kerah era → ledger
  kategori (baris bergaris, bukan grid kartu) → daftar guncangan → waitlist
  dengan rosette → kolofon. Tempo padat-sepi berselang.
- Dashboard (Operate): header sticky + kerah era sebagai navigasi utama;
  grid stat 2/3/6 kolom; pelat chart md:2 xl:3; tabel mono padat, scroll
  internal. Satu keluarga bentuk, tanpa dekorasi tambahan.

## Chart (bahasa grafir)

Garis tinta 1.6px di atas kertas; grid horizontal hairline opasitas 10%;
pita era hijau di belakang; guncangan = garis vertikal merah putus 2-4;
**mutu data sebagai bentuk garis**: resmi = garis penuh, estimasi/perlu
verifikasi = garis putus 5-3 + titik kosong (dibaca tanpa warna). Ticks X =
tahun mulai era (1961, 1967, 1998, 1999, 2001, 2004, 2014, 2025). Tooltip =
pelat kecil. Inflasi memakai skala log (hiperinflasi 1.136% vs inflasi normal).

## Gerak

Satu bahasa: 90ms `steps(2)` pada tombol (pergeseran register cetak);
150–250ms standar transisi warna pada tautan/panel dashboard; tanpa animasi
masuk per-bagian; chart tanpa animasi (isAnimationActive=false). Tanpa
orkestrasi load.

## Permukaan peramban

Seleksi = vault/paper; caret merah; focus-visible = outline merah 2px offset 2px;
scrollbar tipis inksoft di atas paperdeep; underline offset 2–4px.

## Suara

Bahasa Indonesia, register jurnalistik-arsip: “N° 1945/2026 · SPESIMEN”,
“dicetak pertama kali”, “kolofon”, “guncangan”. Angka pakai format id-ID
(koma desimal, titik ribuan). Angka tidak pernah diopi­niki — selalu disertai
tahun dan sumber; lubang data dinyatakan (“bolongnya diperlihatkan”).

## Larangan dunia ini

Tanpa gradien teks, tanpa kartu ikon seragam, tanpa kartu bersarang, tanpa
glow berwarna tanpa offset, tanpa emoji/unicode ikon, tanpa kicker/eyebrow
di atas judul, tanpa dashboard-mode pada landing (dan sebaliknya), tanpa
monokospakaian kostum (mono hanya untuk data/angka/seri).
