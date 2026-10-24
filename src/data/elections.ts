import type { Election } from "./types";

/**
 * Hasil pemilu ringkas. Persentase dibulatkan satu desimal.
 * Angka era Orde Baru dari KPU/literatur; angka pasca-1999 dari KPU.
 * Rincian kursi per partai menyusul lewat pipeline KPU/Perludem.
 */
export const elections: Election[] = [
  {
    year: 1955,
    kind: "legislatif",
    turnout: 91.4,
    dprSeats: 257,
    results: [
      { label: "PNI", share: 22.3 },
      { label: "Masyumi", share: 20.9 },
      { label: "NU", share: 18.4 },
      { label: "PKI", share: 16.4 },
    ],
    note: "Pemilu pertama; 172 peserta, 29 partai lolos ambang kursi.",
    quality: "resmi",
  },
  {
    year: 1971,
    kind: "legislatif",
    dprSeats: 460,
    results: [
      { label: "Golkar", share: 62.8 },
      { label: "PPP (gabungan)", share: 27.1 },
      { label: "PNI (gabungan)", share: 6.9 },
    ],
    quality: "resmi",
  },
  {
    year: 1977,
    kind: "legislatif",
    dprSeats: 500,
    results: [
      { label: "Golkar", share: 62.1 },
      { label: "PPP", share: 29.3 },
      { label: "PDI", share: 8.6 },
    ],
    quality: "resmi",
  },
  {
    year: 1982,
    kind: "legislatif",
    dprSeats: 500,
    results: [
      { label: "Golkar", share: 64.3 },
      { label: "PPP", share: 27.8 },
      { label: "PDI", share: 7.9 },
    ],
    quality: "resmi",
  },
  {
    year: 1987,
    kind: "legislatif",
    dprSeats: 500,
    results: [
      { label: "Golkar", share: 73.1 },
      { label: "PPP", share: 15.9 },
      { label: "PDI", share: 10.9 },
    ],
    quality: "resmi",
  },
  {
    year: 1992,
    kind: "legislatif",
    dprSeats: 500,
    results: [
      { label: "Golkar", share: 68.1 },
      { label: "PPP", share: 17.0 },
      { label: "PDI", share: 14.9 },
    ],
    quality: "resmi",
  },
  {
    year: 1997,
    kind: "legislatif",
    dprSeats: 500,
    results: [
      { label: "Golkar", share: 74.5 },
      { label: "PPP", share: 22.4 },
      { label: "PDI", share: 3.1 },
    ],
    quality: "resmi",
  },
  {
    year: 1999,
    kind: "legislatif",
    turnout: 93.3,
    dprSeats: 500,
    results: [
      { label: "PDI-P", share: 33.8 },
      { label: "Golkar", share: 22.5 },
      { label: "PKB", share: 12.6 },
      { label: "PPP", share: 10.7 },
    ],
    note: "Pemilu paling bebas sejak 1955; 48 partai.",
    quality: "resmi",
  },
  {
    year: 2004,
    kind: "legislatif",
    turnout: 84.9,
    dprSeats: 550,
    results: [
      { label: "Golkar", share: 21.6 },
      { label: "PDI-P", share: 18.5 },
      { label: "PKB", share: 10.6 },
      { label: "PPP", share: 8.2 },
    ],
    quality: "resmi",
  },
  {
    year: 2004,
    kind: "presidensial",
    note: "Putaran kedua, pemilu presiden langsung pertama",
    results: [
      { label: "SBY–Jusuf Kalla", share: 60.6 },
      { label: "Megawati–Hasyim", share: 39.4 },
    ],
    quality: "resmi",
  },
  {
    year: 2009,
    kind: "legislatif",
    turnout: 71.0,
    dprSeats: 560,
    results: [
      { label: "Demokrat", share: 20.8 },
      { label: "Golkar", share: 14.4 },
      { label: "PDI-P", share: 14.0 },
      { label: "PKB", share: 12.0 },
    ],
    quality: "resmi",
  },
  {
    year: 2009,
    kind: "presidensial",
    results: [
      { label: "SBY–Boediono", share: 60.8 },
      { label: "Mega–Prabowo", share: 26.8 },
      { label: "JK–Wiranto", share: 12.4 },
    ],
    quality: "resmi",
  },
  {
    year: 2014,
    kind: "legislatif",
    turnout: 75.1,
    dprSeats: 560,
    results: [
      { label: "PDI-P", share: 19.0 },
      { label: "Golkar", share: 14.8 },
      { label: "Gerindra", share: 11.8 },
      { label: "Demokrat", share: 10.2 },
    ],
    quality: "resmi",
  },
  {
    year: 2014,
    kind: "presidensial",
    results: [
      { label: "Jokowi–Jusuf Kalla", share: 53.2 },
      { label: "Prabowo–Hatta", share: 46.8 },
    ],
    quality: "resmi",
  },
  {
    year: 2019,
    kind: "legislatif",
    turnout: 81.5,
    dprSeats: 560,
    results: [
      { label: "PDI-P", share: 19.8 },
      { label: "Gerindra", share: 12.4 },
      { label: "Golkar", share: 12.0 },
      { label: "PKB", share: 9.7 },
    ],
    note: "Legislatif & presidensial serentak pertama kalinya.",
    quality: "resmi",
  },
  {
    year: 2019,
    kind: "presidensial",
    results: [
      { label: "Jokowi–Ma'ruf Amin", share: 55.5 },
      { label: "Prabowo–Sandiaga", share: 44.5 },
    ],
    quality: "resmi",
  },
  {
    year: 2024,
    kind: "legislatif",
    turnout: 82.4,
    dprSeats: 580,
    results: [
      { label: "PDI-P", share: 16.7 },
      { label: "Golkar", share: 15.3 },
      { label: "Gerindra", share: 13.2 },
      { label: "PKB", share: 10.6 },
    ],
    note: "Persentase 4 besar (dibulatkan); rincian 18 partai menyusul.",
    quality: "estimasi",
  },
  {
    year: 2024,
    kind: "presidensial",
    results: [
      { label: "Prabowo–Gibran", share: 58.6 },
      { label: "Anies–Cak Imin", share: 25.0 },
      { label: "Ganjar–Mahfud", share: 16.5 },
    ],
    quality: "resmi",
  },
];

export function electionsOfEra(from: number, to: number) {
  return elections.filter((e) => e.year >= from && e.year <= to);
}
