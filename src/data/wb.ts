/**
 * Deret dari World Bank Open Data (diambil oleh scripts/fetch-worldbank.mjs,
 * jalankan `npm run data:fetch` untuk menyegarkan).
 */
import type { Point } from "./types";

import gdpGrowth from "./wb/gdp-growth.json";
import inflation from "./wb/inflation.json";
import unemployment from "./wb/unemployment.json";
import population from "./wb/population.json";
import lifeExpectancy from "./wb/life-expectancy.json";
import gniPerCapita from "./wb/gni-per-capita.json";
import gini from "./wb/gini.json";
import govDebt from "./wb/gov-debt.json";

type Raw = { year: number; value: number }[];

const toPoints = (raw: Raw): Point[] =>
  (raw as Raw).map((p) => ({ year: p.year, value: p.value, quality: "resmi" as const }));

export const wb = {
  gdpGrowth: toPoints(gdpGrowth as Raw),
  inflation: toPoints(inflation as Raw),
  unemployment: toPoints(unemployment as Raw),
  population: toPoints(population as Raw),
  lifeExpectancy: toPoints(lifeExpectancy as Raw),
  gniPerCapita: toPoints(gniPerCapita as Raw),
  gini: toPoints(gini as Raw),
  govDebt: toPoints(govDebt as Raw),
};

export const wbSources = {
  gdpGrowth: "Bank Dunia (WDI, NY.GDP.MKTP.KD.ZG), disusun dari data nasional BPS",
  inflation: "Bank Dunia (WDI, FP.CPI.TOTL.ZG), disusun dari statistik harga BPS/BI",
  unemployment: "Bank Dunia (WDI, SL.UEM.TOTL.ZS), disusun dari Sakernas BPS",
  population: "Bank Dunia (WDI, SP.POP.TOTL), disusun dari proyeksi penduduk BPS",
  lifeExpectancy: "Bank Dunia (WDI, SP.DYN.LE00.IN), disusun dari data BPS/UN",
  gniPerCapita: "Bank Dunia (WDI, NY.GNP.PCAP.CD), metode Atlas",
  gini: "Bank Dunia (WDI, SI.POV.GINI), disusun dari Susenas BPS",
  govDebt: "Bank Dunia (WDI, GC.DOD.TOTL.GD.ZS); seri lanjutan: DJPPR Kemenkeu",
};
