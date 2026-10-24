"use client";

import {
  CartesianGrid,
  ComposedChart,
  Line,
  ReferenceArea,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { EraBand, HistoricEvent, Point, ValueFormat } from "@/data/types";
import { eraBands, historicEvents } from "@/data/eras";
import { formatNumber, formatValue } from "@/lib/format";

/** Anggaran cahaya: tint hijau per era, bertingkat dan selang-seling. */
const TINTS = [0.1, 0.045, 0.13, 0.075, 0.1, 0.045, 0.075, 0.13];

interface TooltipEntry {
  year: number;
  v: number | null;
  v2: number | null;
  q?: string;
  note?: string;
}

function PlateTooltip({ active, payload, format }: { active?: boolean; payload?: { payload: TooltipEntry }[]; format: ValueFormat }) {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  if (d.v == null && d.v2 == null) return null;
  const value = d.v ?? d.v2;
  const quality = d.v2 != null ? d.q : "resmi";
  return (
    <div className="plate max-w-[240px] px-3 py-2 text-xs">
      <div className="tnum font-mono text-[10px] text-inksoft">{d.year}</div>
      <div className="tnum mt-0.5 font-mono text-sm font-bold">{formatValue(value!, format)}</div>
      {quality && quality !== "resmi" && (
        <div className="mt-0.5 text-[10px] text-merah">{quality === "estimasi" ? "estimasi" : "perlu verifikasi"}</div>
      )}
      {d.note && <div className="mt-1 text-[10px] leading-snug text-inksoft">{d.note}</div>}
    </div>
  );
}

export default function TimelineChart({
  points,
  format,
  from,
  to,
  height = 260,
  logScale = false,
  showEvents = false,
  showLegend = false,
}: {
  points: Point[];
  format: ValueFormat;
  from?: number;
  to?: number;
  height?: number;
  logScale?: boolean;
  showEvents?: boolean;
  showLegend?: boolean;
}) {
  const minYear = from ?? (points.length ? points[0].year : 1945);
  const maxYear = to ?? (points.length ? points[points.length - 1].year : new Date().getFullYear());

  const rows = points
    .filter((p) => p.year >= minYear && p.year <= maxYear)
    .map((p) => ({
      year: p.year,
      v: p.quality === "resmi" || !p.quality ? p.value : null,
      v2: p.quality && p.quality !== "resmi" ? p.value : null,
      q: p.quality,
      note: p.note,
    }));

  const bands: EraBand[] = eraBands
    .map((b, i) => ({ ...b, from: Math.max(b.from, minYear), to: Math.min(b.to, maxYear), tint: TINTS[i] }))
    .filter((b) => b.to >= b.from) as EraBand[];

  const tickYears = eraBands.map((b) => b.from).filter((y) => y >= minYear && y <= maxYear);
  const events: HistoricEvent[] = showEvents
    ? historicEvents.filter((e) => e.year >= minYear && e.year <= maxYear)
    : [];

  const monoTick = { fontSize: 9.5, fontFamily: "'Martian Mono', monospace", fill: "#5a6152" };

  return (
    <div>
      <div style={{ height }}>
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={rows} margin={{ top: 6, right: 8, bottom: 0, left: 0 }}>
            {bands.map((b) => (
              <ReferenceArea
                key={b.slug}
                x1={b.from}
                x2={b.to + 0.999}
                fill="#2e5641"
                fillOpacity={(b as unknown as { tint: number }).tint}
                stroke="none"
                ifOverflow="extendDomain"
              />
            ))}
            {showEvents &&
              events.map((e) => (
                <ReferenceLine
                  key={e.year}
                  x={e.year}
                  stroke="#b3271e"
                  strokeWidth={0.9}
                  strokeDasharray="2 4"
                  ifOverflow="extendDomain"
                />
              ))}
            {format === "percent" && !logScale && <ReferenceLine y={0} stroke="#232720" strokeOpacity={0.35} />}
            <CartesianGrid stroke="#232720" strokeOpacity={0.1} vertical={false} />
            <XAxis
              dataKey="year"
              type="number"
              domain={[minYear, maxYear]}
              ticks={tickYears}
              tick={monoTick}
              tickLine={{ stroke: "#232720", strokeOpacity: 0.4 }}
              axisLine={{ stroke: "#232720", strokeOpacity: 0.6 }}
              tickFormatter={(y: number) => `${y}`}
            />
            <YAxis
              width={52}
              tick={monoTick}
              tickLine={false}
              axisLine={false}
              scale={logScale ? "log" : "auto"}
              domain={logScale ? ["auto", "auto"] : undefined}
              allowDataOverflow
              tickFormatter={(v: number) => {
                if (Math.abs(v) >= 1000) return `${formatNumber(v / 1000, 0)}rb`;
                return `${formatNumber(v, Math.abs(v) < 10 ? 1 : 0)}`;
              }}
            />
            <Tooltip content={<PlateTooltip format={format} />} isAnimationActive={false} />
            <Line
              type="linear"
              dataKey="v"
              stroke="#232720"
              strokeWidth={1.6}
              dot={false}
              connectNulls
              isAnimationActive={false}
            />
            <Line
              type="linear"
              dataKey="v2"
              stroke="#232720"
              strokeWidth={1.4}
              strokeDasharray="5 3"
              dot={{ r: 1.6, fill: "#f4efe1", stroke: "#232720", strokeWidth: 1 }}
              connectNulls
              isAnimationActive={false}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
      {showLegend && (
        <div className="tnum mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[9.5px] text-inksoft">
          <span className="flex items-center gap-1.5">
            <span className="inline-block h-0 w-6 border-t-[1.6px] border-solid border-ink" /> resmi
          </span>
          <span className="flex items-center gap-1.5">
            <span className="inline-block h-0 w-6 border-t-[1.4px] border-dashed border-ink" /> estimasi / perlu verifikasi
          </span>
          <span className="flex items-center gap-1.5">
            <span className="inline-block h-2.5 w-0 border-l-[1.5px] border-dashed border-merah" /> guncangan
          </span>
          <span className="flex items-center gap-1.5">
            <span className="inline-block h-2.5 w-4 bg-vault/10" /> pita era presiden
          </span>
        </div>
      )}
    </div>
  );
}
