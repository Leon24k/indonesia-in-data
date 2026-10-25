/**
 * Ambil deret Indonesia dari Our World in Data (CSV publik grapher, tanpa key):
 * Maddison Project (PDB historis), indeks demokrasi V-Dem, HDI UNDP.
 * Simpan sebagai JSON statis di src/data/owid/.
 *
 * Jalankan: node scripts/fetch-owid.mjs
 */
import { mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const OUT_DIR = path.join(ROOT, "src", "data", "owid");

const SERIES = [
  { slug: "maddison-gdp-per-capita", owid: "gdp-per-capita-maddison" },
  { slug: "vdem-liberal-democracy", owid: "liberal-democracy-index" },
  { slug: "vdem-electoral-democracy", owid: "electoral-democracy-index" },
  { slug: "hdi", owid: "human-development-index" },
];

function parseCsv(text) {
  const lines = text.trim().split(/\r?\n/);
  const header = lines[0].split(",").map((h) => h.trim());
  const rows = [];
  for (const line of lines.slice(1)) {
    const cells = line.split(",");
    const row = {};
    header.forEach((h, i) => (row[h] = cells[i]?.trim()));
    rows.push(row);
  }
  return rows;
}

await mkdir(OUT_DIR, { recursive: true });
for (const { slug, owid } of SERIES) {
  try {
    const url = `https://ourworldindata.org/grapher/${owid}.csv?country=~IDN`;
    const res = await fetch(url, { signal: AbortSignal.timeout(30000), redirect: "follow" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const csv = await res.text();
    const valueCol = parseCsv(csv)[0] ? Object.keys(parseCsv(csv)[0]).find((k) => !["Entity", "Code", "Year"].includes(k)) : null;
    if (!valueCol) throw new Error("kolom nilai tidak ditemukan");
    const points = parseCsv(csv)
      .filter((r) => r.Entity === "Indonesia" && r.Year && r[valueCol] !== "" && r[valueCol] !== undefined)
      .map((r) => ({ year: Number(r.Year), value: Number(r[valueCol]) }))
      .filter((p) => Number.isFinite(p.year) && Number.isFinite(p.value))
      .sort((a, b) => a.year - b.year);
    await writeFile(path.join(OUT_DIR, `${slug}.json`), JSON.stringify(points, null, 1), "utf8");
    const span = points.length ? `${points[0].year}\u2013${points[points.length - 1].year}` : "-";
    console.log(`OK  ${slug.padEnd(28)} ${String(points.length).padStart(3)} titik  (${span})  kolom: ${valueCol}`);
  } catch (err) {
    await writeFile(path.join(OUT_DIR, `${slug}.json`), "[]", "utf8");
    console.error(`GAGAL ${slug} (${owid}): ${err.message} — file kosong ditulis.`);
  }
}
console.log("Selesai. Keluaran: src/data/owid/*.json");
