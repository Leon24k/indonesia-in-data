import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import TimelineChart from "@/components/charts/TimelineChart";
import { indicators, indicatorById, qualityLabels } from "@/data/indicators";
import { eraBands } from "@/data/eras";
import { formatValue } from "@/lib/format";
import type { Point } from "@/data/types";

type Params = { params: { id: string } };

export function generateStaticParams() {
  return indicators.map((i) => ({ id: i.id }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const ind = indicatorById(params.id);
  return { title: ind ? ind.name : "Indikator" };
}

export default async function IndicatorPage({ params }: Params) {
  const ind = indicatorById(params.id);
  if (!ind) notFound();

  const first = ind.points[0];
  const last = ind.points[ind.points.length - 1];
  const estimasi = ind.points.filter((p) => p.quality && p.quality !== "resmi").length;
  const rows = [...ind.points].reverse();

  return (
    <div className="space-y-8">
      <header className="border-b-2 border-ink pb-5">
        <Link
          href="/dashboard"
          className="tnum font-mono text-[10px] text-inksoft underline underline-offset-2 hover:text-ink"
        >
          ← ringkasan
        </Link>
        <h1 className="mt-2 font-display text-3xl font-black tracking-[-0.01em] sm:text-4xl">{ind.name}</h1>
        <p className="tnum mt-2 font-mono text-[11px] text-inksoft">
          {ind.unit} · {first.year}–{last.year} · {ind.points.length} titik
          {estimasi > 0 && ` · ${estimasi} titik estimasi/perlu verifikasi`}
        </p>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-ink">{ind.description}</p>
      </header>

      <section className="plate px-3 pb-4 pt-4 sm:px-5" aria-label="Grafik">
        <TimelineChart
          points={ind.points}
          format={ind.format}
          from={ind.chartFrom}
          height={340}
          logScale={ind.logScale}
          showEvents
          showLegend
        />
      </section>

      <section className="grid gap-5 lg:grid-cols-[2fr_1fr]" aria-label="Tabel data dan sumber">
        <div className="plate overflow-hidden px-4 py-4">
          <h2 className="font-display text-sm font-bold">Tabel data ({ind.points.length} titik, terbaru dulu)</h2>
          <div className="tnum mt-3 max-h-[420px] overflow-y-auto font-mono text-[11px]">
            <table className="w-full">
              <thead className="sticky top-0 bg-paper">
                <tr className="border-b border-ink/40 text-left text-[9.5px] tracking-wider text-inksoft">
                  <th className="py-1.5 pr-3 font-normal">TAHUN</th>
                  <th className="py-1.5 pr-3 font-normal">NILAI</th>
                  <th className="py-1.5 font-normal">CATATAN</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((p: Point) => (
                  <tr key={p.year} className="border-b border-ink/10 last:border-0">
                    <td className="py-1.5 pr-3 font-bold">{p.year}</td>
                    <td className="py-1.5 pr-3">
                      {formatValue(p.value, ind.format)}
                      {p.quality && p.quality !== "resmi" && (
                        <span className="ml-2 text-[9px] text-merah">{qualityLabels[p.quality]}</span>
                      )}
                    </td>
                    <td className="py-1.5 text-[10px] text-inksoft">{p.note ?? ""}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <aside className="space-y-5">
          <div className="plate px-4 py-4">
            <h2 className="font-display text-sm font-bold">Sumber & metode</h2>
            <p className="mt-2 text-xs leading-relaxed text-ink">{ind.source}</p>
            {ind.sourceUrl && (
              <a
                href={ind.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="tnum mt-2 inline-block font-mono text-[10px] text-vault underline underline-offset-2"
              >
                buka sumber asli ↗
              </a>
            )}
          </div>
          <div className="plate px-4 py-4">
            <h2 className="font-display text-sm font-bold">Cara membaca</h2>
            <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-inksoft">
              <li>Pita hijau menandai era presiden: {eraBands.map((b) => b.from).join(" · ")}.</li>
              <li>Garis penuh = angka resmi; garis putus-putus = estimasi atau belum terverifikasi.</li>
              <li>Garis merah vertikal = peristiwa besar (krisis, transisi kekuasaan).</li>
              {ind.logScale && <li>Skala Y logaritmik: hiperinflasi dan inflasi normal terbaca dalam satu bingkai.</li>}
            </ul>
          </div>
        </aside>
      </section>
    </div>
  );
}
