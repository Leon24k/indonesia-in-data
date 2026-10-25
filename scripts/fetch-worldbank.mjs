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
  // ── Ekonomi makro ──
  { slug: "gdp-growth", code: "NY.GDP.MKTP.KD.ZG" },
  { slug: "gdp-per-capita", code: "NY.GDP.PCAP.KD" },
  { slug: "inflation", code: "FP.CPI.TOTL.ZG" },
  { slug: "unemployment", code: "SL.UEM.TOTL.ZS" },
  { slug: "gni-per-capita", code: "NY.GNP.PCAP.CD" },
  { slug: "exports", code: "NE.EXP.GNFS.ZS" },
  { slug: "imports", code: "NE.IMP.GNFS.ZS" },
  { slug: "fdi", code: "BX.KLT.DINV.WD.GD.ZS" },
  { slug: "investment", code: "NE.GDI.TOTL.ZS" },
  { slug: "national-savings", code: "NY.GDS.TOTL.ZS" },
  { slug: "tax-revenue", code: "GC.TAX.TOTL.GD.ZS" },
  { slug: "gov-expenditure", code: "GC.XPN.TOTL.GD.ZS" },
  { slug: "gov-debt", code: "GC.DOD.TOTL.GD.ZS" },
  { slug: "exchange-rate", code: "PA.NUS.FCRF" },
  { slug: "reserves", code: "FI.RES.TOTL.CD" },
  { slug: "private-credit", code: "FS.AST.PRVT.GD.ZS" },
  { slug: "industry-share", code: "NV.IND.TOTL.ZS" },
  { slug: "agriculture-share", code: "NV.AGR.TOTL.ZS" },
  // ── Sosial, pendidikan, kesehatan ──
  { slug: "population", code: "SP.POP.TOTL" },
  { slug: "population-growth", code: "SP.POP.GROW" },
  { slug: "life-expectancy", code: "SP.DYN.LE00.IN" },
  { slug: "infant-mortality", code: "SP.DYN.IMRT.IN" },
  { slug: "maternal-mortality", code: "SH.STA.MMRT" },
  { slug: "fertility", code: "SP.DYN.TFRT.IN" },
  { slug: "gini", code: "SI.POV.GINI" },
  { slug: "literacy", code: "SE.ADT.LITR.ZS" },
  { slug: "school-primary", code: "SE.PRM.ENRR" },
  { slug: "school-secondary", code: "SE.SEC.ENRR" },
  { slug: "school-tertiary", code: "SE.TER.ENRR" },
  { slug: "edu-spending", code: "SE.XPD.TOTL.GD.ZS" },
  { slug: "health-spending", code: "SH.XPD.CHEX.GD.ZS" },
  { slug: "immunization-dpt", code: "SH.IMM.IDPT" },
  { slug: "basic-water", code: "SH.H2O.BASW.ZS" },
  { slug: "basic-sanitation", code: "SH.STA.BASS.ZS" },
  { slug: "electricity-access", code: "EG.ELC.ACCS.ZS" },
  { slug: "stunting", code: "SH.STA.STNT.ME.ZS" },
  { slug: "undernourishment", code: "SN.ITK.DEFC.ZS" },
  { slug: "internet-users", code: "IT.NET.USER.ZS" },
  { slug: "mobile-subs", code: "IT.CEL.SETS.P2" },
  { slug: "employment-agriculture", code: "SL.AGR.EMPL.ZS" },
  { slug: "employment-industry", code: "SL.IND.EMPL.ZS" },
  { slug: "employment-services", code: "SL.SRV.EMPL.ZS" },
  // ── DPR ──
  { slug: "women-parliament", code: "SG.GEN.PARL.ZS" },
  // Catatan: WGI (PV.EST dkk.) sudah diarsipkan dari WDI; dimensi tata kelola
  // & demokrasi dilayani deret V-Dem via scripts/fetch-owid.mjs.
];

async function fetchIndicator(code) {
  const url = `https://api.worldbank.org/v2/country/IDN/indicator/${code}?format=json&per_page=300&date=1820:2026`;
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
let ok = 0;
for (const { slug, code } of INDICATORS) {
  try {
    const points = await fetchIndicator(code);
    await writeFile(path.join(OUT_DIR, `${slug}.json`), JSON.stringify(points, null, 1), "utf8");
    const span = points.length ? `${points[0].year}\u2013${points[points.length - 1].year}` : "-";
    if (points.length) ok++;
    console.log(`OK  ${slug.padEnd(22)} ${String(points.length).padStart(3)} titik  (${span})`);
  } catch (err) {
    // Tetap tulis file kosong supaya loader statis tidak rusak; error jelas di konsol.
    await writeFile(path.join(OUT_DIR, `${slug}.json`), "[]", "utf8");
    console.error(`GAGAL ${slug} (${code}): ${err.message} — file kosong ditulis.`);
  }
}
console.log(`Selesai: ${ok}/${INDICATORS.length} deret berisi. Keluaran: src/data/wb/*.json`);
