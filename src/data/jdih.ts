/**
 * Deret dari JDIH Setneg (peraturan.go.id), diambil oleh
 * scripts/scrape/peraturan-rekap.mjs (UU, PP, Perpres per tahun).
 */
import type { Point } from "./types";
import uuPerTahun from "./jdih/uu-per-tahun.json";
import ppPerTahun from "./jdih/pp-per-tahun.json";
import perpresPerTahun from "./jdih/perpres-per-tahun.json";

type Raw = { year: number; value: number; note?: string; quality?: string }[];

const toPoints = (raw: Raw): Point[] =>
  (raw as Raw).map((p) => ({
    year: p.year,
    value: p.value,
    note: p.note,
    quality: (p.quality ?? "resmi") as Point["quality"],
  }));

export const jdih = {
  uuPerTahun: toPoints(uuPerTahun as Raw),
  ppPerTahun: toPoints(ppPerTahun as Raw),
  perpresPerTahun: toPoints(perpresPerTahun as Raw),
};

export const jdihSources = {
  uuPerTahun: "JDIH Setneg (peraturan.go.id), rekapitulasi Undang-Undang, dihitung otomatis",
  ppPerTahun: "JDIH Setneg (peraturan.go.id), rekapitulasi Peraturan Pemerintah, dihitung otomatis",
  perpresPerTahun: "JDIH Setneg (peraturan.go.id), rekapitulasi Peraturan Presiden, dihitung otomatis",
};
