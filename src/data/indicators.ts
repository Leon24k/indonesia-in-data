import type { Category, Indicator, Point } from "./types";
import { wb, wbSources } from "./wb";
import { cpiPoints, lawPoints, povertyPoints } from "./curated";

export const indicators: Indicator[] = [
  {
    id: "pertumbuhan-pdb",
    name: "Pertumbuhan PDB riil",
    unit: "% per tahun",
    category: "ekonomi",
    format: "percent",
    description:
      "Laju pertumbuhan produk domestik bruto atas dasar harga konstan, barometer utama kinerja ekonomi setiap pemerintahan. Kontraksi 1998 (−13,1%) dan 2020 (−2,1%) adalah dua jurang terdalam dalam sejarah deret ini.",
    source: wbSources.gdpGrowth,
    sourceUrl: "https://data.worldbank.org/indicator/NY.GDP.MKTP.KD.ZG?locations=ID",
    points: wb.gdpGrowth,
  },
  {
    id: "inflasi",
    name: "Inflasi harga konsumen",
    unit: "% per tahun",
    category: "ekonomi",
    format: "percent",
    description:
      "Perubahan indeks harga konsumen tahunan. Hiperinflasi pertengahan 1960-an (puncaknya 1.136% pada 1966) dan lonjakan krisis 1998 (58%) mendominasi skala; chart detail memakai skala logaritmik agar keduanya terbaca.",
    source: wbSources.inflation,
    sourceUrl: "https://data.worldbank.org/indicator/FP.CPI.TOTL.ZG?locations=ID",
    chartFrom: 1967,
    logScale: true,
    points: wb.inflation,
  },
  {
    id: "kemiskinan",
    name: "Tingkat kemiskinan nasional",
    unit: "% penduduk",
    category: "sosial",
    format: "percent",
    description:
      "Persentase penduduk di bawah garis kemiskinan nasional (Susenas). Cerita besar era Soeharto: 40,1% (1976) → 11,3% (1996); krisis 1998 membaliknya ke 24,2% sebelum turun terus ke satu digit terendah sepanjang sejarah.",
    source: "BPS, Susenas (rekap statistik kemiskinan)",
    sourceUrl: "https://www.bps.go.id/id/statistics-table/2/MTkzMSMy/tkemiskinan-dan-ketimpangan.html",
    points: povertyPoints,
  },
  {
    id: "pengangguran",
    name: "Tingkat pengangguran",
    unit: "% angkatan kerja",
    category: "sosial",
    format: "percent",
    description:
      "Pengangguran terbuka dari Sakernas. Puncak pasca-krisis 8,9% (2005), lalu menurun panjang hingga kisaran 4–5% dekade 2010-an dan setelahnya.",
    source: wbSources.unemployment,
    sourceUrl: "https://data.worldbank.org/indicator/SL.UEM.TOTL.ZS?locations=ID",
    points: wb.unemployment,
  },
  {
    id: "penduduk",
    name: "Jumlah penduduk",
    unit: "jiwa",
    category: "sosial",
    format: "people",
    description:
      "Estimasi mid-year population: dari ~88 juta (1961) ke 283 juta (2024), beban dan bonus demografi yang dikelola tiap pemerintahan.",
    source: wbSources.population,
    sourceUrl: "https://data.worldbank.org/indicator/SP.POP.TOTL?locations=ID",
    points: wb.population,
  },
  {
    id: "harapan-hidup",
    name: "Harapan hidup saat lahir",
    unit: "tahun",
    category: "sosial",
    format: "years",
    description:
      "Salah satu indikator kesejahteraan paling mendasar: 43 tahun pada 1960 menjadi 72 tahun pada 2024, naik hampir 30 tahun dalam enam dekade.",
    source: wbSources.lifeExpectancy,
    sourceUrl: "https://data.worldbank.org/indicator/SP.DYN.LE00.IN?locations=ID",
    points: wb.lifeExpectancy,
  },
  {
    id: "gni-per-kapita",
    name: "GNI per kapita",
    unit: "USD (Atlas)",
    category: "ekonomi",
    format: "usd",
    description:
      "Pendapatan nasional bruto per orang dengan metode Atlas Bank Dunia. Dari US$~50 (1969) ke US$4.920 (2024); krisis 1998 memangkas nilainya lebih dari separuh dalam setahun.",
    source: wbSources.gniPerCapita,
    sourceUrl: "https://data.worldbank.org/indicator/NY.GNP.PCAP.CD?locations=ID",
    points: wb.gniPerCapita,
  },
  {
    id: "gini",
    name: "Indeks Gini",
    unit: "indeks (0–100)",
    category: "sosial",
    format: "index",
    description:
      "Ukuran ketimpangan pengeluaran (0 = setara sempurna, 100 = timpang sempurna). Indonesia bergerak di kisaran 28–39; titik-titik 1980-an dihitung dengan metodologi lama sehingga jarang.",
    source: wbSources.gini,
    sourceUrl: "https://data.worldbank.org/indicator/SI.POV.GINI?locations=ID",
    points: wb.gini,
  },
  {
    id: "utang-pemerintah",
    name: "Utang pemerintah pusat",
    unit: "% dari PDB",
    category: "tata-kelola",
    format: "percent",
    description:
      "Utang pemerintah pusat sebagai porsi PDB (seri Bank Dunia terbatas 1990–2009). Puncak krisis 1998–2000 di atas 80% PDB. Seri lanjutan DJPPR Kemenkeu akan melengkapi 2010–sekarang.",
    source: wbSources.govDebt,
    sourceUrl: "https://data.worldbank.org/indicator/GC.DOD.TOTL.GD.ZS?locations=ID",
    points: wb.govDebt,
  },
  {
    id: "cpi-korupsi",
    name: "Indeks Persepsi Korupsi",
    unit: "skor TI",
    category: "tata-kelola",
    format: "index",
    description:
      "Peringkat persepsi korupsi dari Transparency International sejak 1995. Terendah 1,7 (1999–2000) di awal reformasi; tertinggi 40 (2019). Skala berubah dari 0–10 ke 0–100 mulai 2012.",
    source: "Transparency International, Corruption Perceptions Index",
    sourceUrl: "https://www.transparency.org/en/cpi",
    points: cpiPoints,
  },
  {
    id: "uu-disahkan",
    name: "UU disahkan per tahun",
    unit: "undang-undang",
    category: "dpr",
    format: "count",
    description:
      "Produksi legislasi tahunan DPR. Estimasi awal dari rekap Formappi/Setneg 2014–2023, akan diganti hasil hitung otomatis dari basis data peraturan.go.id.",
    source: "Rekapitulasi Formappi/Setneg (estimasi); verifikasi: peraturan.go.id",
    points: lawPoints,
  },
];

export function indicatorById(id: string) {
  return indicators.find((i) => i.id === id);
}

export function indicatorsByCategory(cat: Category) {
  return indicators.filter((i) => i.category === cat);
}

export function latestPoint(ind: Indicator): Point | undefined {
  return ind.points.length ? ind.points[ind.points.length - 1] : undefined;
}

export function pointAtYear(ind: Indicator, year: number): Point | undefined {
  return ind.points.find((p) => p.year === year);
}

/** Titik terdekat pada/before tahun yang diminta (data kemiskinan dll. tidak tahunan penuh). */
export function pointNearYear(ind: Indicator, year: number): Point | undefined {
  let best: Point | undefined;
  for (const p of ind.points) {
    if (p.year <= year) best = p;
    else break;
  }
  return best ?? ind.points[0];
}

export function averageInRange(ind: Indicator, from: number, to: number): number | null {
  const pts = ind.points.filter((p) => p.year >= from && p.year <= to);
  if (!pts.length) return null;
  return pts.reduce((s, p) => s + p.value, 0) / pts.length;
}

export const categoryLabels: Record<Category, string> = {
  ekonomi: "Ekonomi makro",
  sosial: "Sosial & kesejahteraan",
  "tata-kelola": "Tata kelola & demokrasi",
  dpr: "DPR & legislasi",
};

export const qualityLabels: Record<string, string> = {
  resmi: "resmi",
  estimasi: "estimasi",
  "perlu-verifikasi": "perlu verifikasi",
};
