/**
 * Ambil deret indikator Indonesia dari World Bank Open Data API
 * (publik, tanpa API key) lalu simpan sebagai JSON statis di src/data/wb/.
 *
 * Jalankan: npm run data:fetch
 */
import { mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const OUT_DIR = path.join(ROOT, "src", "data", "wb");

const INDICATORS = [
  { slug: "gdp-growth", code: "NY.GDP.MKTP.KD.ZG" },
  { slug: "inflation", code: "FP.CPI.TOTL.ZG" },
  { slug: "unemployment", code: "SL.UEM.TOTL.ZS" },
  { slug: "population", code: "SP.POP.TOTL" },
  { slug: "life-expectancy", code: "SP.DYN.LE00.IN" },
  { slug: "gni-per-capita", code: "NY.GNP.PCAP.CD" },
  { slug: "gini", code: "SI.POV.GINI" },
  { slug: "gov-debt", code: "GC.DOD.TOTL.GD.ZS" },
];

async function fetchIndicator(code) {
  const url = `https://api.worldbank.org/v2/country/IDN/indicator/${code}?format=json&per_page=300&date=1945:2026`;
  const res = await fetch(url, { signal: AbortSignal.timeout(30000) });
  if (!res.ok) throw new Error(`HTTP ${res.status} untuk ${code}`);
  const [meta, rows] = await res.json();
  if (!Array.isArray(rows)) throw new Error(`Respons tidak dikenal untuk ${code}: ${JSON.stringify(meta).slice(0, 120)}`);
  return rows
    .filter((r) => r.value !== null)
    .map((r) => ({ year: Number(r.date), value: Number(r.value) }))
    .sort((a, b) => a.year - b.year);
}

await mkdir(OUT_DIR, { recursive: true });
for (const { slug, code } of INDICATORS) {
  try {
    const points = await fetchIndicator(code);
    await writeFile(path.join(OUT_DIR, `${slug}.json`), JSON.stringify(points, null, 1), "utf8");
    const span = points.length ? `${points[0].year}\u2013${points[points.length - 1].year}` : "-";
    console.log(`OK  ${slug.padEnd(16)} ${String(points.length).padStart(3)} titik  (${span})`);
  } catch (err) {
    // Tetap tulis file kosong supaya loader statis tidak rusak; error jelas di konsol.
    await writeFile(path.join(OUT_DIR, `${slug}.json`), "[]", "utf8");
    console.error(`GAGAL ${slug} (${code}): ${err.message} — file kosong ditulis.`);
  }
}
console.log(`Selesai. Keluaran: src/data/wb/*.json`);
