/**
 * Deret Indonesia dari Our World in Data (diambil oleh scripts/fetch-owid.mjs):
 * Maddison Project, indeks demokrasi V-Dem, HDI UNDP.
 */
import type { Point } from "./types";

import maddison from "./owid/maddison-gdp-per-capita.json";
import vdemLiberal from "./owid/vdem-liberal-democracy.json";
import vdemElectoral from "./owid/vdem-electoral-democracy.json";
import hdi from "./owid/hdi.json";

type Raw = { year: number; value: number }[];

const toPoints = (raw: Raw): Point[] =>
  (raw as Raw).map((p) => ({ year: p.year, value: p.value, quality: "resmi" as const }));

export const owid = {
  maddisonGdpPerCapita: toPoints(maddison as Raw),
  vdemLiberal: toPoints(vdemLiberal as Raw),
  vdemElectoral: toPoints(vdemElectoral as Raw),
  hdi: toPoints(hdi as Raw),
};

export const owidSources = {
  maddison: "Maddison Project Database 2020, via Our World in Data",
  vdem: "V-Dem (Varieties of Democracy) v13, via Our World in Data",
  hdi: "UNDP Human Development Index, via Our World in Data",
};
