/**
 * Hitung jumlah Undang-Undang yang disahkan per tahun dari JDIH Setneg
 * (peraturan.go.id). Satu permintaan HTML ke halaman rekapitulasi;
 * hitungan per tahun ada di akordeon tiap tahun ("Jumlah Peraturan").
 *
 * Basis hitung: seluruh dokumen berjenis "Undang-Undang" menurut JDIH,
 * termasuk UU pengesian perjanjian internasional dan UU pembentukan
 * daerah otonom baru, sehingga angkanya lebih besar dari rekap
 * "produksi legislasi DPR" versi Formappi.
 *
 * Jalankan: node scripts/scrape/peraturan-uu.mjs
 */
import { mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const ROOT = path.dirname(path.dirname(path.dirname(fileURLToPath(import.meta.url))));
const OUT = path.join(ROOT, "src", "data", "jdih", "uu-per-tahun.json");
const URL_REKAP = "https://peraturan.go.id/uu/rekapitulasi";

const NOTES = {
  2024: "Termasuk gelombang UU pembentukan daerah otonom baru dan pengesahan perjanjian",
  2026: "Tahun berjalan",
};

const res = await fetch(URL_REKAP, {
  signal: AbortSignal.timeout(30000),
  headers: { "User-Agent": "indonesia-in-data/0.1 (arsip statistik pemerintah; kontak: lihat repo)" },
});
if (!res.ok) throw new Error(`HTTP ${res.status} dari ${URL_REKAP}`);
const html = await res.text();

const years = [...new Set([...html.matchAll(/collapseOne_payment((?:19|20)\d{2})/g)].map((m) => m[1]))];
if (years.length < 50) throw new Error(`Hanya ${years.length} tahun terbaca; struktur halaman mungkin berubah.`);

const points = [];
for (const y of years) {
  const i = html.indexOf(`id="collapseOne_payment${y}"`);
  const seg = html.slice(i, i + 3000);
  const m = seg.match(/Jumlah Peraturan\s*<small>\s*([\d.,]+)\s*<\/small>/);
  if (!m) throw new Error(`Hitungan tahun ${y} tidak ditemukan.`);
  const value = Number(m[1].replace(/[.,]/g, ""));
  points.push({
    year: Number(y),
    value,
    ...(NOTES[Number(y)] ? { note: NOTES[Number(y)] } : {}),
    quality: "resmi",
  });
}
points.sort((a, b) => a.year - b.year);

await mkdir(path.dirname(OUT), { recursive: true });
await writeFile(OUT, JSON.stringify(points, null, 1), "utf8");

const total = points.reduce((s, p) => s + p.value, 0);
console.log(`OK ${points.length} tahun (${points[0].year}\u2013${points[points.length - 1].year}), total ${total} UU.`);
console.log(`Keluaran: ${path.relative(ROOT, OUT)}`);
