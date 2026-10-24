import type { Point } from "./types";

/** Kemiskinan (persentase penduduk di bawah garis kemiskinan nasional), BPS via Susenas. */
export const povertyPoints: Point[] = [
  { year: 1976, value: 40.1 }, { year: 1980, value: 28.6 }, { year: 1984, value: 21.6 },
  { year: 1987, value: 17.4 }, { year: 1990, value: 15.1 }, { year: 1993, value: 13.7 },
  { year: 1996, value: 11.3 },
  { year: 1998, value: 24.2, note: "Lonjakan krisis finansial Asia" },
  { year: 1999, value: 23.4 }, { year: 2000, value: 19.1 }, { year: 2001, value: 18.4 },
  { year: 2002, value: 18.2 }, { year: 2003, value: 17.4 }, { year: 2004, value: 16.7 },
  { year: 2005, value: 16.0 }, { year: 2006, value: 17.8, note: "Dampak kenaikan BBM" },
  { year: 2007, value: 16.6 }, { year: 2008, value: 15.4 }, { year: 2009, value: 14.2 },
  { year: 2010, value: 13.3 }, { year: 2011, value: 12.5 }, { year: 2012, value: 12.0 },
  { year: 2013, value: 11.4 }, { year: 2014, value: 11.3 }, { year: 2015, value: 11.2 },
  { year: 2016, value: 10.9 }, { year: 2017, value: 10.1 }, { year: 2018, value: 9.7 },
  { year: 2019, value: 9.4 },
  { year: 2020, value: 10.2, note: "Dampak pandemi" },
  { year: 2021, value: 9.7 }, { year: 2022, value: 9.6 }, { year: 2023, value: 9.0 },
  { year: 2024, value: 8.6 },
].map((p) => ({ ...p, quality: "resmi" as const }));

/**
 * Indeks Persepsi Korupsi (Transparency International).
 * Skala berubah 2012: 0–10 (1995–2011) → 0–100 (2012–). Titik 2012 diberi note.
 */
export const cpiPoints: Point[] = [
  { year: 1995, value: 2.15 }, { year: 1996, value: 2.45 }, { year: 1997, value: 2.27 },
  { year: 1998, value: 2.0 }, { year: 1999, value: 1.7 }, { year: 2000, value: 1.7 },
  { year: 2001, value: 1.9 }, { year: 2002, value: 1.9 }, { year: 2003, value: 1.9 },
  { year: 2004, value: 2.0 }, { year: 2005, value: 2.2 }, { year: 2006, value: 2.4 },
  { year: 2007, value: 2.3 }, { year: 2008, value: 2.6 }, { year: 2009, value: 2.8 },
  { year: 2010, value: 2.8 }, { year: 2011, value: 3.0 },
  { year: 2012, value: 32, note: "Skala baru 0–100 mulai 2012" },
  { year: 2013, value: 32 }, { year: 2014, value: 34 }, { year: 2015, value: 36 },
  { year: 2016, value: 37 }, { year: 2017, value: 37 }, { year: 2018, value: 38 },
  { year: 2019, value: 40 }, { year: 2020, value: 37 }, { year: 2021, value: 38 },
  { year: 2022, value: 34 }, { year: 2023, value: 34 }, { year: 2024, value: 37 },
].map((p) => ({ ...p, quality: "resmi" as const }));

/**
 * Jumlah undang-undang yang disahkan DPR per tahun, estimasi dari
 * rekapitulasi Formappi/Setneg. Akan diganti hasil scrape peraturan.go.id.
 */
export const lawPoints: Point[] = [
  { year: 2014, value: 14 }, { year: 2015, value: 10 }, { year: 2016, value: 14 },
  { year: 2017, value: 16 }, { year: 2018, value: 17 }, { year: 2019, value: 14 },
  { year: 2020, value: 11, note: "Termasuk Omnibus Cipta Kerja" },
  { year: 2021, value: 13 }, { year: 2022, value: 12 }, { year: 2023, value: 12 },
].map((p) => ({ ...p, quality: "estimasi" as const }));
