export type Quality = "resmi" | "estimasi" | "perlu-verifikasi";

export interface Point {
  year: number;
  value: number;
  /** Catatan khusus titik ini (mis. perubahan skala, anomali). */
  note?: string;
  quality?: Quality;
}

export type Category = "ekonomi" | "sosial" | "tata-kelola" | "dpr";

export type ValueFormat =
  | "percent"
  | "people"
  | "usd"
  | "usd-compact"
  | "years"
  | "index"
  | "count"
  | "number";

export interface Indicator {
  id: string;
  name: string;
  unit: string;
  category: Category;
  format: ValueFormat;
  description: string;
  source: string;
  sourceUrl?: string;
  /** Tahun awal tampilan default pada chart (bisa lebih lambat dari data). */
  chartFrom?: number;
  logScale?: boolean;
  points: Point[];
}

export interface EraBand {
  slug: string;
  from: number;
  to: number;
}

export interface President {
  slug: string;
  name: string;
  ordinal: string;
  vice: string;
  fromYear: number;
  toYear: number | null;
  fromNote: string;
  toNote: string;
  summary: string;
}

export interface Cabinet {
  name: string;
  head?: string;
  from: string;
  to: string;
  note?: string;
  quality: Quality;
  era: string;
}

export interface HistoricEvent {
  year: number;
  label: string;
}

export interface ElectionResult {
  label: string;
  share: number;
}

export interface Election {
  year: number;
  kind: "legislatif" | "presidensial";
  note?: string;
  turnout?: number;
  dprSeats?: number;
  results: ElectionResult[];
  quality: Quality;
}
