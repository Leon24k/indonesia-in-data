/**
 * Deret kabinet dari Wikipedia (en.wikipedia.org), diambil oleh
 * scripts/scrape/wikipedia-kabinet.mjs. Kualitas "perlu-verifikasi".
 */
import type { Point } from "./types";
import kabinetSizeJson from "./wiki/kabinet-size.json";
import rosterJson from "./wiki/menteri-merah-putih.json";

export interface KabinetSize {
  slug: string;
  name: string;
  wiki: string;
  year: number;
  size: number | null;
}

export const kabinetSize = kabinetSizeJson as KabinetSize[];

const byName = new Map(kabinetSize.map((k) => [k.name, k.size]));
// Penyesuaian nama antara tabel kabinet lokal dan judul Wikipedia
byName.set("Kabinet Kerja (Dwikora I–IV)", byName.get("Kabinet Kerja (Dwikora)") ?? null);

export function kabinetSizeByName(name: string): number | null {
  return byName.get(name) ?? null;
}

/** Deret jumlah menteri per kabinet; dua kabinet dalam satu tahun dirangkum. */
export const jumlahMenteriPoints: Point[] = (() => {
  const perYear = new Map<number, { names: string[]; size: number }>();
  for (const k of kabinetSize) {
    if (k.size == null) continue;
    const prev = perYear.get(k.year);
    if (prev) prev.names.push(k.name);
    else perYear.set(k.year, { names: [k.name], size: k.size });
  }
  return Array.from(perYear.entries())
    .map(([year, { names, size }]) => ({
      year,
      value: size,
      note: names.join(" & "),
      quality: "perlu-verifikasi" as const,
    }))
    .sort((a, b) => a.year - b.year);
})();

export interface Menteri {
  nama: string;
  kementerian: string;
  partai: string;
}

/** Menteri (tanpa wakil menteri) Kabinet Merah Putih; jabatan dalam bahasa sumber. */
export const menteriMerahPutih: Menteri[] = (rosterJson as Menteri[]).filter(
  (m) => !/deputy|wakil/i.test(m.kementerian)
);

export const wikiSources = {
  kabinet: "Wikipedia (en), artikel kabinet, diambil otomatis; kualitas perlu-verifikasi",
};
