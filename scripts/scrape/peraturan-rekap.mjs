/**
 * Hitung dokumen regulasi per tahun dari JDIH Setneg (peraturan.go.id),
 * per jenis: Undang-Undang (uu), Peraturan Pemerintah (pp),
 * Peraturan Presiden (perpres). Satu permintaan HTML per jenis;
 * hitungan per tahun ada di akordeon tiap tahun ("Jumlah Peraturan").
 *
 * Jalankan: node scripts/scrape/peraturan-rekap.mjs
 */
import { mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const ROOT = path.dirname(path.dirname(path.dirname(fileURLToPath(import.meta.url))));
const OUT_DIR = path.join(ROOT, "src", "data", "jdih");

const JENIS = [
  { path: "uu", file: "uu-per-tahun.json", notes: { 2024: "Termasuk gelombang UU pembentukan daerah otonom baru dan pengesahan perjanjian", 2026: "Tahun berjalan" } },
  { path: "pp", file: "pp-per-tahun.json", notes: { 2026: "Tahun berjalan" } },
  { path: "perpres", file: "perpres-per-tahun.json", notes: { 2026: "Tahun berjalan" } },
];

async function scrapeJenis({ path: jenisPath, file, notes }) {
  const res = await fetch(`https://peraturan.go.id/${jenisPath}/rekapitulasi`, {
    signal: AbortSignal.timeout(30000),
    headers: { "User-Agent": "indonesia-in-data/0.1 (arsip statistik pemerintah; kontak: lihat repo)" },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} untuk ${jenisPath}`);
  const html = await res.text();

  const years = [...new Set([...html.matchAll(/collapseOne_payment((?:19|20)\d{2})/g)].map((m) => m[1]))];
  if (years.length < 20) throw new Error(`Hanya ${years.length} tahun terbaca untuk ${jenisPath}; struktur mungkin berubah.`);

  const points = [];
  for (const y of years) {
    const i = html.indexOf(`id="collapseOne_payment${y}"`);
    const seg = html.slice(i, i + 3000);
    const m = seg.match(/Jumlah Peraturan\s*<small>\s*([\d.,]+)\s*<\/small>/);
    if (!m) throw new Error(`Hitungan tahun ${y} (${jenisPath}) tidak ditemukan.`);
    const year = Number(y);
    points.push({
      year,
      value: Number(m[1].replace(/[.,]/g, "")),
      ...(notes[year] ? { note: notes[year] } : {}),
      quality: "resmi",
    });
  }
  points.sort((a, b) => a.year - b.year);
  await writeFile(path.join(OUT_DIR, file), JSON.stringify(points, null, 1), "utf8");
  const total = points.reduce((s, p) => s + p.value, 0);
  console.log(`OK  ${jenisPath.padEnd(8)} ${points.length} tahun (${points[0].year}\u2013${points[points.length - 1].year}), total ${total} dokumen`);
  await new Promise((r) => setTimeout(r, 1500)); // jeda sopan antar jenis
}

await mkdir(OUT_DIR, { recursive: true });
for (const j of JENIS) {
  await scrapeJenis(j);
}
console.log("Selesai. Keluaran: src/data/jdih/*.json");
