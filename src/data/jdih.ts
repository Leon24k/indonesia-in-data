/**
 * Deret dari JDIH Setneg (peraturan.go.id), diambil oleh
 * scripts/scrape/peraturan-uu.mjs.
 */
import type { Point } from "./types";
import uuPerTahun from "./jdih/uu-per-tahun.json";

type Raw = { year: number; value: number; note?: string; quality?: string }[];

export const jdih = {
  uuPerTahun: (uuPerTahun as Raw).map((p) => ({
    year: p.year,
    value: p.value,
    note: p.note,
    quality: (p.quality ?? "resmi") as Point["quality"],
  })),
};

export const jdihSources = {
  uuPerTahun: "JDIH Setneg (peraturan.go.id), rekapitulasi Undang-Undang, dihitung otomatis",
};
