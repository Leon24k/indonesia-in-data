/**
 * Bank Indonesia SEKI (Statistik Ekonomi & Keuangan Indonesia)
 * Dua jalur pengisian, pilih salah satu:
 *
 * JALUR A (API, disarankan):
 *   1. Daftar di https://apiui.bi.go.id (gratis, pakai email kantor/pribadi).
 *   2. Buat aplikasi, dapatkan token akses, lalu set env:
 *        BI_API_TOKEN=...  node scripts/scrape/bi-seki.mjs
 *   3. Lengkapi SERIES di bawah dengan ID tabel SEKI yang Anda inginkan
 *      (katalog endpoint ada di portal API BI setelah login).
 *
 * JALUR B (unduhan manual):
 *   1. Buka https://www.bi.go.id/id/statistik/ekonomi-keuangan/seki
 *   2. Unduh tabel yang diinginkan (ekspor CSV), simpan ke
 *      scripts/scrape/cache/seki-<nama-seri>.csv
 *   3. Jalankan: node scripts/scrape/bi-seki.mjs cache/seki-kurs.csv dst.
 *
 * Keluaran: src/data/seki/<nama>.json dengan bentuk
 * { year, value, note?, quality }[] agar langsung bisa dimuat pola src/data/wb.ts.
 *
 * Hormati ketentuan pemakaian BI: identitas pemanggil wajib jujur,
 * cache hasil mentah, dan jangan menghantam endpoint lebih dari 1x/detik.
 */
import { mkdir, writeFile, readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const ROOT = path.dirname(path.dirname(path.dirname(fileURLToPath(import.meta.url))));
const OUT_DIR = path.join(ROOT, "src", "data", "seki");
const CACHE = path.join(ROOT, "scripts", "scrape", "cache");

/** ID tabel SEKI yang diinginkan (lengkapi dari katalog API BI). */
const SERIES = [
  // { id: "EXR.USD", slug: "kurs-usd-jisdor", freq: "monthly" },
  // { id: "M2",      slug: "uang-beredar-m2", freq: "monthly" },
  // { id: "RES.USD", slug: "cadangan-devisa-bulanan", freq: "monthly" },
];

const token = process.env.BI_API_TOKEN;
const manualFiles = process.argv.slice(2);

/** CSV SEKI: kolom pertama periode (YYYY-MM atau YYYY), kolom terakhir nilai. */
function parseSekiCsv(text) {
  const lines = text.trim().split(/\r?\n/);
  const rows = lines
    .map((l) => l.split(/[,;\t]/).map((c) => c.trim().replace(/"/g, "")))
    .filter((cols) => cols.length >= 2);
  const points = new Map();
  for (const cols of rows) {
    const periode = cols.find((c) => /^(18|19|20)\d{2}(-\d{2})?$/.test(c));
    if (!periode) continue;
    const nilai = Number(cols[cols.length - 1].replace(/[.,](?=\d{3}\b)/g, "").replace(",", "."));
    if (!Number.isFinite(nilai)) continue;
    const year = Number(periode.slice(0, 4));
    points.set(year, nilai); // data bulanan dirangkum: ambil Desember (nilai terakhir per tahun menang)
  }
  return [...points.entries()]
    .map(([year, value]) => ({ year, value, quality: "resmi" }))
    .sort((a, b) => a.year - b.year);
}

await mkdir(OUT_DIR, { recursive: true });
await mkdir(CACHE, { recursive: true });

if (manualFiles.length) {
  for (const f of manualFiles) {
    const text = await readFile(path.join(process.cwd(), f), "utf8");
    const slug = path.basename(f, path.extname(f)).replace(/^seki-/, "");
    const points = parseSekiCsv(text);
    if (!points.length) throw new Error(`Tidak ada baris periode+nilai yang terbaca dari ${f}.`);
    await writeFile(path.join(OUT_DIR, `${slug}.json`), JSON.stringify(points, null, 1), "utf8");
    console.log(`OK  ${slug}: ${points.length} tahun dari ${f}`);
  }
} else if (token && SERIES.length) {
  for (const s of SERIES) {
    const url = `https://api.bi.go.id/v1/seki/${encodeURIComponent(s.id)}?freq=${s.freq}`;
    const res = await fetch(url, {
      headers: { Authorization: `Bearer ${token}`, "User-Agent": "indonesia-in-data/0.1" },
      signal: AbortSignal.timeout(30000),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status} untuk ${s.id}: ${await res.text()}`);
    const raw = await res.json();
    await writeFile(path.join(CACHE, `${s.slug}.json`), JSON.stringify(raw), "utf8");
    // Bentuk respons tiap tabel bisa beda; sesuaikan pemetaan setelah lihat cache.
    throw new Error(`Cache ${s.slug} tersimpan. Pemetaan field belum diisi; lihat cache lalu lengkapi skrip.`);
  }
} else {
  console.log(
    [
      "Belum ada yang bisa dijalankan. Pilih jalur:",
      "  A) Daftar API BI, set BI_API_TOKEN, isi SERIES di skrip ini.",
      "  B) Unduh CSV SEKI dari bi.go.id lalu jalankan:",
      "     node scripts/scrape/bi-seki.mjs cache/seki-kurs.csv",
    ].join("\n")
  );
}
