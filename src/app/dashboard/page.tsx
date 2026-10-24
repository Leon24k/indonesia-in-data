import Link from "next/link";
import type { Metadata } from "next";
import TimelineChart from "@/components/charts/TimelineChart";
import { elections } from "@/data/elections";
import { indicatorById, indicators } from "@/data/indicators";
import { formatNumber, formatPercent, signed } from "@/lib/format";

export const metadata: Metadata = { title: "Ringkasan" };

const SMALL_CHARTS = ["inflasi", "kemiskinan", "gni-per-kapita", "gini", "cpi-korupsi", "pengangguran"];

export default function DashboardPage() {
  const gdp = indicatorById("pertumbuhan-pdb")!;
  const nowYear = new Date().getFullYear();

  const ledger = ["pertumbuhan-pdb", "inflasi", "kemiskinan", "pengangguran", "gni-per-kapita", "cpi-korupsi"]
    .map((id) => indicatorById(id)!)
    .map((ind) => {
      const last = ind.points[ind.points.length - 1];
      const prev = ind.points[ind.points.length - 2];
      const delta = prev ? last.value - prev.value : null;
      return { ind, last, prev, delta };
    });

  return (
    <div className="space-y-10">
      {/* Buku besar: angka terbaru */}
      <section aria-label="Angka terbaru">
        <div className="grid grid-cols-2 border border-ink sm:grid-cols-3 xl:grid-cols-6">
          {ledger.map(({ ind, last, prev, delta }, i) => (
            <Link
              key={ind.id}
              href={`/dashboard/indikator/${ind.id}`}
              className={`group border-ink px-4 py-4 transition-colors hover:bg-paperdeep ${i < 6 ? "border-b sm:border-b-0" : ""} ${i % 6 !== 5 ? "sm:border-r" : ""} ${i < 3 ? "sm:border-b" : ""}`}
            >
              <p className="text-[11px] leading-snug text-inksoft">{ind.name}</p>
              <p className="tnum mt-1.5 font-mono text-xl font-bold group-hover:text-vault">
                {last.value >= 1000 ? formatNumber(last.value / 1000, 1) + "rb" : formatNumber(last.value, Math.abs(last.value) < 10 ? 1 : 0)}
                <span className="ml-1 text-[10px] font-normal text-inksoft">{ind.unit.split(" ")[0]}</span>
              </p>
              <p className="tnum mt-0.5 font-mono text-[9.5px] text-inksoft">
                {last.year}
                {delta != null && prev && (
                  <span className={delta > 0 ? " text-vault" : " text-merah"}>
                    {" "}
                    ({signed(delta)} dari {prev.year})
                  </span>
                )}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Pelat utama */}
      <section aria-label="Pertumbuhan PDB">
        <div className="plate px-3 pb-4 pt-4 sm:px-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2 px-1">
            <h1 className="font-display text-lg font-bold sm:text-xl">
              Pertumbuhan PDB riil, 1961–{gdp.points[gdp.points.length - 1].year}
            </h1>
            <Link
              href="/dashboard/indikator/pertumbuhan-pdb"
              className="tnum font-mono text-[10px] text-vault underline underline-offset-2"
            >
              tabel & sumber →
            </Link>
          </div>
          <TimelineChart
            points={gdp.points}
            format="percent"
            from={1961}
            height={300}
            showEvents
            showLegend
          />
        </div>
      </section>

      {/* Pelat kecil per indikator */}
      <section aria-label="Indikator lain">
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {SMALL_CHARTS.map((id) => {
            const ind = indicatorById(id)!;
            return (
              <div key={id} className="plate flex flex-col px-2.5 pb-2.5 pt-3">
                <div className="flex items-baseline justify-between gap-2 px-1.5">
                  <h2 className="font-display text-sm font-bold">{ind.name}</h2>
                  <Link
                    href={`/dashboard/indikator/${ind.id}`}
                    className="tnum shrink-0 font-mono text-[9.5px] text-vault underline underline-offset-2"
                  >
                    detail →
                  </Link>
                </div>
                <TimelineChart
                  points={ind.points}
                  format={ind.format}
                  from={ind.chartFrom}
                  height={165}
                  logScale={id === "inflasi" ? false : ind.logScale}
                />
                <p className="tnum px-1.5 font-mono text-[9px] leading-snug text-inksoft">
                  {ind.unit} · {ind.source}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* DPR */}
      <section aria-label="DPR dan pemilu">
        <div className="grid gap-5 lg:grid-cols-[1fr_1.2fr]">
          <div className="plate px-2.5 pb-3 pt-3">
            <div className="flex items-baseline justify-between gap-2 px-1.5">
              <h2 className="font-display text-sm font-bold">UU disahkan per tahun</h2>
              <Link
                href="/dashboard/indikator/uu-disahkan"
                className="tnum font-mono text-[9.5px] text-vault underline underline-offset-2"
              >
                detail →
              </Link>
            </div>
            <TimelineChart points={indicatorById("uu-disahkan")!.points} format="count" height={165} from={2013} to={nowYear} />
            <p className="tnum px-1.5 font-mono text-[9px] text-inksoft">
              estimasi Formappi/Setneg, akan diverifikasi dari peraturan.go.id
            </p>
          </div>
          <div className="plate px-4 py-4">
            <h2 className="font-display text-sm font-bold">Pemilu: pemenang & partisipasi</h2>
            <table className="tnum mt-3 w-full font-mono text-[11px]">
              <thead>
                <tr className="border-b border-ink/40 text-left text-[9.5px] tracking-wider text-inksoft">
                  <th className="py-1.5 pr-2 font-normal">TAHUN</th>
                  <th className="py-1.5 pr-2 font-normal">JENIS</th>
                  <th className="py-1.5 pr-2 font-normal">PEMENANG</th>
                  <th className="py-1.5 text-right font-normal">PARTISIPASI</th>
                </tr>
              </thead>
              <tbody>
                {elections.map((e, i) => (
                  <tr key={i} className="border-b border-ink/15 last:border-0">
                    <td className="py-1.5 pr-2 font-bold">{e.year}</td>
                    <td className="py-1.5 pr-2 text-inksoft">{e.kind === "legislatif" ? "DPR" : "Presiden"}</td>
                    <td className="py-1.5 pr-2">
                      {e.results[0].label}{" "}
                      <span className="text-inksoft">{formatPercent(e.results[0].share, 1)}</span>
                    </td>
                    <td className="py-1.5 text-right text-inksoft">{e.turnout ? formatPercent(e.turnout, 1) : "-"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
