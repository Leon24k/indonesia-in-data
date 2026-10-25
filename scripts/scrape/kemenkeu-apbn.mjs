/**
 * Kemenkeu: realisasi APBN & utang pemerintah.
 * Anggaran dan utang belum tersedia lewat API publik tanpa registrasi,
 * jadi skrip ini memproses berkas yang Anda unduh manual ( Gratis, beberapa menit):
 *
 *   1. Realisasi APBN per tahun:
 *      https://www.kemenkeu.go.id/  ->  menu "Informasi APBN" / "Realisasi APBN"
 *      unduh ringkasan realisasi (CSV/XLS -> simpan sebagai CSV) ke:
 *      scripts/scrape/cache/apbn-realisasi.csv
 *      Kolom yang dikenali (urutan bebas, header lowercase):
 *        tahun, pendapatan, belanja, surplus_defisit, pembiayaan
 *
 *   2. Utang pemerintah (DJPPR, seri lanjutan deret WB yang berhenti 2009):
 *      https://djppr.kemenkeu.go.id  ->  "Statistik Utang PIAP" -> unduh CSV:
 *      scripts/scrape/cache/utang-pemerintah.csv
 *      Kolom: tahun, total_utang_rp_triliun  (atau rasio_pdb_persen bila ada)
 *
 * Jalankan:
 *   node scripts/scrape/kemenkeu-apbn.mjs            # proses semua berkas di cache/
 * Keluaran: src/data/kemenkeu/*.json  (bentuk { year, value, quality }[])
 */
import { readdir, readFile, writeFile, mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const ROOT = path.dirname(path.dirname(path.dirname(fileURLToPath(import.meta.url))));
const CACHE = path.join(ROOT, "scripts", "scrape", "cache");
const OUT_DIR = path.join(ROOT, "src", "data", "kemenkeu");

function toNumber(s) {
  if (s == null) return NaN;
  const cleaned = String(s)
    .replace(/[^\d,.\-()]/g, "")
    .replace(/\((.*)\)/, "-$1"); // kurung akuntansi = negatif
  const normalized = cleaned.includes(",") && cleaned.includes(".")
    ? cleaned.replace(/\./g, "").replace(",", ".")
    : cleaned.replace(/,/g, "");
  return Number(normalized);
}

function parseCsv(text) {
  const lines = text.trim().split(/\r?\n/);
  const delimiter = lines[0].includes(";") ? ";" : lines[0].includes("\t") ? "\t" : ",";
  return lines.map((l) => l.split(delimiter).map((c) => c.trim()));
}

async function processRealisasi(file) {
  const rows = parseCsv(await readFile(file, "utf8"));
  const header = rows[0].map((h) => h.toLowerCase());
  const i = {
    tahun: header.findIndex((h) => h.includes("tahun")),
    pendapatan: header.findIndex((h) => h.includes("pendapatan")),
    belanja: header.findIndex((h) => h.includes("belanja")),
    defisit: header.findIndex((h) => h.includes("defisit") || h.includes("surplus")),
  };
  if (i.tahun === -1) throw new Error(`Kolom 'tahun' tidak ditemukan di ${file}`);
  const seri = {};
  for (const r of rows.slice(1)) {
    const year = Number(r[i.tahun]);
    if (!Number.isFinite(year)) continue;
    if (i.pendapatan > -1) seri.pendapatan ??= [];
    if (i.belanja > -1) seri.belanja ??= [];
    if (i.defisit > -1) seri.defisit ??= [];
    seri.pendapatan?.push({ year, value: toNumber(r[i.pendapatan]), quality: "resmi" });
    seri.belanja?.push({ year, value: toNumber(r[i.belanja]), quality: "resmi" });
    seri.defisit?.push({ year, value: toNumber(r[i.defisit]), quality: "resmi" });
  }
  return seri;
}

async function processUtang(file) {
  const rows = parseCsv(await readFile(file, "utf8"));
  const header = rows[0].map((h) => h.toLowerCase());
  const iTahun = header.findIndex((h) => h.includes("tahun"));
  const iNilai = header.findIndex(
    (h) => h.includes("rasio") || h.includes("pdb") || h.includes("total") || h.includes("triliun")
  );
  if (iTahun === -1 || iNilai === -1) throw new Error(`Kolom tidak dikenali di ${file}: butuh 'tahun' dan kolom nilai/rasio.`);
  return rows
    .slice(1)
    .map((r) => ({ year: Number(r[iTahun]), value: toNumber(r[iNilai]), quality: "resmi" }))
    .filter((p) => Number.isFinite(p.year) && Number.isFinite(p.value))
    .sort((a, b) => a.year - b.year);
}

await mkdir(OUT_DIR, { recursive: true });
await mkdir(CACHE, { recursive: true });

const files = (await readdir(CACHE)).filter((f) => f.startsWith("apbn-") || f.startsWith("utang-"));
if (!files.length) {
  console.log(
    [
      "Tidak ada berkas di scripts/scrape/cache/.",
      "Unduh dulu (lihat petunjuk di kepala skrip ini), lalu jalankan ulang.",
      "Berkas yang dikenali: apbn-realisasi.csv, utang-pemerintah.csv",
    ].join("\n")
  );
  process.exit(0);
}

for (const f of files) {
  const p = path.join(CACHE, f);
  if (f.startsWith("apbn-")) {
    const seri = await processRealisasi(p);
    for (const [nama, points] of Object.entries(seri)) {
      await writeFile(path.join(OUT_DIR, `${nama}.json`), JSON.stringify(points, null, 1), "utf8");
      console.log(`OK  kemenkeu/${nama}.json (${points.length} tahun)`);
    }
  } else {
    const points = await processUtang(p);
    await writeFile(path.join(OUT_DIR, "utang-pemerintah.json"), JSON.stringify(points, null, 1), "utf8");
    console.log(`OK  kemenkeu/utang-pemerintah.json (${points.length} tahun)`);
  }
}
console.log("Selesai. Muat deret baru lewat pola src/data/wb.ts lalu daftarkan di indicators.ts.");
