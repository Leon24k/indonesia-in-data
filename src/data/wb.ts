/**
 * Deret dari World Bank Open Data (diambil oleh scripts/fetch-worldbank.mjs,
 * jalankan `npm run data:fetch` untuk menyegarkan).
 */
import type { Point } from "./types";

import gdpGrowth from "./wb/gdp-growth.json";
import gdpPerCapita from "./wb/gdp-per-capita.json";
import inflation from "./wb/inflation.json";
import unemployment from "./wb/unemployment.json";
import gniPerCapita from "./wb/gni-per-capita.json";
import exports from "./wb/exports.json";
import imports from "./wb/imports.json";
import fdi from "./wb/fdi.json";
import investment from "./wb/investment.json";
import nationalSavings from "./wb/national-savings.json";
import taxRevenue from "./wb/tax-revenue.json";
import govExpenditure from "./wb/gov-expenditure.json";
import govDebt from "./wb/gov-debt.json";
import exchangeRate from "./wb/exchange-rate.json";
import reserves from "./wb/reserves.json";
import privateCredit from "./wb/private-credit.json";
import industryShare from "./wb/industry-share.json";
import agricultureShare from "./wb/agriculture-share.json";
import population from "./wb/population.json";
import populationGrowth from "./wb/population-growth.json";
import lifeExpectancy from "./wb/life-expectancy.json";
import infantMortality from "./wb/infant-mortality.json";
import maternalMortality from "./wb/maternal-mortality.json";
import fertility from "./wb/fertility.json";
import gini from "./wb/gini.json";
import literacy from "./wb/literacy.json";
import schoolPrimary from "./wb/school-primary.json";
import schoolSecondary from "./wb/school-secondary.json";
import schoolTertiary from "./wb/school-tertiary.json";
import eduSpending from "./wb/edu-spending.json";
import healthSpending from "./wb/health-spending.json";
import immunizationDpt from "./wb/immunization-dpt.json";
import basicWater from "./wb/basic-water.json";
import basicSanitation from "./wb/basic-sanitation.json";
import electricityAccess from "./wb/electricity-access.json";
import stunting from "./wb/stunting.json";
import undernourishment from "./wb/undernourishment.json";
import internetUsers from "./wb/internet-users.json";
import mobileSubs from "./wb/mobile-subs.json";
import employmentAgriculture from "./wb/employment-agriculture.json";
import employmentIndustry from "./wb/employment-industry.json";
import employmentServices from "./wb/employment-services.json";
import womenParliament from "./wb/women-parliament.json";

type Raw = { year: number; value: number }[];

const toPoints = (raw: Raw): Point[] =>
  (raw as Raw).map((p) => ({ year: p.year, value: p.value, quality: "resmi" as const }));

export const wb = {
  gdpGrowth: toPoints(gdpGrowth as Raw),
  gdpPerCapita: toPoints(gdpPerCapita as Raw),
  inflation: toPoints(inflation as Raw),
  unemployment: toPoints(unemployment as Raw),
  gniPerCapita: toPoints(gniPerCapita as Raw),
  exports: toPoints(exports as Raw),
  imports: toPoints(imports as Raw),
  fdi: toPoints(fdi as Raw),
  investment: toPoints(investment as Raw),
  nationalSavings: toPoints(nationalSavings as Raw),
  taxRevenue: toPoints(taxRevenue as Raw),
  govExpenditure: toPoints(govExpenditure as Raw),
  govDebt: toPoints(govDebt as Raw),
  exchangeRate: toPoints(exchangeRate as Raw),
  reserves: toPoints(reserves as Raw),
  privateCredit: toPoints(privateCredit as Raw),
  industryShare: toPoints(industryShare as Raw),
  agricultureShare: toPoints(agricultureShare as Raw),
  population: toPoints(population as Raw),
  populationGrowth: toPoints(populationGrowth as Raw),
  lifeExpectancy: toPoints(lifeExpectancy as Raw),
  infantMortality: toPoints(infantMortality as Raw),
  maternalMortality: toPoints(maternalMortality as Raw),
  fertility: toPoints(fertility as Raw),
  gini: toPoints(gini as Raw),
  literacy: toPoints(literacy as Raw),
  schoolPrimary: toPoints(schoolPrimary as Raw),
  schoolSecondary: toPoints(schoolSecondary as Raw),
  schoolTertiary: toPoints(schoolTertiary as Raw),
  eduSpending: toPoints(eduSpending as Raw),
  healthSpending: toPoints(healthSpending as Raw),
  immunizationDpt: toPoints(immunizationDpt as Raw),
  basicWater: toPoints(basicWater as Raw),
  basicSanitation: toPoints(basicSanitation as Raw),
  electricityAccess: toPoints(electricityAccess as Raw),
  stunting: toPoints(stunting as Raw),
  undernourishment: toPoints(undernourishment as Raw),
  internetUsers: toPoints(internetUsers as Raw),
  mobileSubs: toPoints(mobileSubs as Raw),
  employmentAgriculture: toPoints(employmentAgriculture as Raw),
  employmentIndustry: toPoints(employmentIndustry as Raw),
  employmentServices: toPoints(employmentServices as Raw),
  womenParliament: toPoints(womenParliament as Raw),
};

export const wbSource = (code: string, note: string) =>
  `Bank Dunia (WDI, ${code}), disusun dari ${note}`;
