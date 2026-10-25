import type { ValueFormat } from "@/data/types";

const idID = "id-ID";

export function formatNumber(v: number, maxFraction = 1): string {
  return new Intl.NumberFormat(idID, { maximumFractionDigits: maxFraction }).format(v);
}

export function formatPercent(v: number, fraction = 1): string {
  return `${formatNumber(v, fraction)}%`;
}

export function formatPeople(v: number): string {
  if (v >= 1_000_000) return `${formatNumber(v / 1_000_000, 1)} jt`;
  if (v >= 1_000) return `${formatNumber(v / 1_000, 0)} rb`;
  return formatNumber(v, 0);
}

export function formatUsd(v: number): string {
  return `US$${formatNumber(v, 0)}`;
}

export function formatUsdCompact(v: number): string {
  if (v >= 1_000_000_000) return `US$${formatNumber(v / 1_000_000_000, 1)} mlr`;
  if (v >= 1_000_000) return `US$${formatNumber(v / 1_000_000, 0)} jt`;
  return formatUsd(v);
}

export function formatDelta(v: number, unit: string): string {
  const sign = v > 0 ? "+" : v < 0 ? "\u2212" : "";
  return `${sign}${formatNumber(Math.abs(v), 1)} ${unit}`;
}

export function signed(v: number, fraction = 1): string {
  const sign = v > 0 ? "+" : v < 0 ? "\u2212" : "";
  return `${sign}${formatNumber(Math.abs(v), fraction)}`;
}

export function yearRange(from: number, to: number, open = false): string {
  if (open) return `${from}–sekarang`;
  return from === to ? `${from}` : `${from}–${to}`;
}

/** Format nilai sesuai jenis indikator (dipakai chart & tabel, aman lintas server/client). */
export function formatValue(v: number, format: ValueFormat): string {
  switch (format) {
    case "percent":
      return formatPercent(v, Math.abs(v) < 10 ? 1 : 0);
    case "people":
      return formatPeople(v);
    case "usd":
      return formatUsd(v);
    case "usd-compact":
      return formatUsdCompact(v);
    case "years":
      return `${formatNumber(v, 1)} thn`;
    default:
      return formatNumber(v, Math.abs(v) < 10 ? 1 : 0);
  }
}
