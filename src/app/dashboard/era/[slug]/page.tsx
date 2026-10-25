import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import TimelineChart from "@/components/charts/TimelineChart";
import { bandBySlug, cabinetsOfEra, eraBands, historicEvents, presidentBySlug } from "@/data/eras";
import { electionsOfEra } from "@/data/elections";
import {
  averageInRange,
  indicatorById,
  pointAtYear,
  pointNearYear,
} from "@/data/indicators";
import { kabinetSizeByName, menteriMerahPutih } from "@/data/wiki";
import { formatPercent, formatNumber, yearRange } from "@/lib/format";

type Params = { params: { slug: string } };

export function generateStaticParams() {
  return eraBands.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const pres = presidentBySlug(params.slug);
  return { title: pres ? `Era ${pres.name}` : "Era" };
}

export default async function EraPage({ params }: Params) {
  const pres = presidentBySlug(params.slug);
  const band = bandBySlug(params.slug);
  if (!pres || !band) notFound();

  const gdp = indicatorById("pertumbuhan-pdb")!;
  const infl = indicatorById("inflasi")!;
  const pov = indicatorById("kemiskinan")!;
  const cpi = indicatorById("cpi-korupsi")!;

  const nowYear = new Date().getFullYear();
  const to = Math.min(band.to, nowYear);
  const avgGdp = averageInRange(gdp, band.from, to);
  const avgInfl = averageInRange(infl, band.from, to);
  const povStart = pointNearYear(pov, band.from);
  const povEnd = pointNearYear(pov, to);
  const cpiEnd = pointAtYear(cpi, to) ?? pointNearYear(cpi, to);

  const cabinets = cabinetsOfEra(params.slug);
  const votes = electionsOfEra(band.from, to);
  const events = historicEvents.filter((e) => e.year >= band.from && e.year <= to);
  const idx = eraBands.findIndex((b) => b.slug === params.slug);
  const prev = eraBands[idx - 1];
  const next = eraBands[idx + 1];

  const stats: { label: string; value: string; sub?: string }[] = [
    {
      label: "Rata-rata pertumbuhan PDB",
      value: avgGdp == null ? "-" : `${formatPercent(avgGdp, 1)}/thn`,
      sub: avgGdp == null ? "belum ada data deret ini" : `${band.from}–${to}`,
    },
    {
      label: "Rata-rata inflasi",
      value: avgInfl == null ? "-" : `${formatPercent(avgInfl, avgInfl >= 100 ? 0 : 1)}/thn`,
      sub: avgInfl == null ? undefined : `${band.from}–${to}`,
    },
    ...(povStart && povEnd && povStart !== povEnd
      ? [
          {
            label: "Kemiskinan awal → akhir era",
            value: `${formatPercent(povStart.value, 1)} → ${formatPercent(povEnd.value, 1)}`,
            sub: `${povStart.year} → ${povEnd.year} (BPS)`,
          },
        ]
      : []),
    ...(cpiEnd
      ? [
          {
            label: "Skor persepsi korupsi di akhir era",
            value: `${formatNumber(cpiEnd.value, cpiEnd.value < 10 ? 1 : 0)}`,
            sub: `TI CPI ${cpiEnd.year}`,
          },
        ]
      : []),
  ];

  return (
    <div className="space-y-9">
      {/* Kepala era */}
      <header className="border-b-2 border-ink pb-6">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <p className="tnum font-mono text-[10px] tracking-[0.22em] text-merah">
            {pres.ordinal.toUpperCase()} · {yearRange(band.from, to, pres.toYear === null)}
          </p>
          <div className="tnum flex gap-3 font-mono text-[10px]">
            {prev && (
              <Link href={`/dashboard/era/${prev.slug}`} className="underline underline-offset-2 hover:text-vault">
                ← {presidentBySlug(prev.slug)?.name}
              </Link>
            )}
            {next && (
              <Link href={`/dashboard/era/${next.slug}`} className="underline underline-offset-2 hover:text-vault">
                {presidentBySlug(next.slug)?.name} →
              </Link>
            )}
          </div>
        </div>
        <h1 className="mt-2 font-display text-4xl font-black tracking-[-0.01em] sm:text-5xl">{pres.name}</h1>
        <p className="tnum mt-2 font-mono text-[11px] text-inksoft">
          {pres.fromNote} · {pres.toNote} · Wakil: {pres.vice}
        </p>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-ink">{pres.summary}</p>
      </header>

      {/* Stat era */}
      <section aria-label="Statistik era">
        <div className="grid grid-cols-2 border border-ink lg:grid-cols-4">
          {stats.map((s, i) => (
            <div key={s.label} className={`px-4 py-4 ${i % 4 !== 3 ? "lg:border-r" : ""} ${i % 2 === 0 ? "border-r lg:border-r" : ""} ${i < 2 ? "border-b lg:border-b-0" : ""} border-ink`}>
              <p className="text-[11px] leading-snug text-inksoft">{s.label}</p>
              <p className="tnum mt-1.5 font-mono text-lg font-bold">{s.value}</p>
              {s.sub && <p className="tnum mt-0.5 font-mono text-[9px] text-inksoft">{s.sub}</p>}
            </div>
          ))}
        </div>
      </section>

      {/* Grafik era */}
      <section className="grid gap-5 lg:grid-cols-2" aria-label="Grafik era">
        <div className="plate px-2.5 pb-3 pt-3">
          <h2 className="px-1.5 font-display text-sm font-bold">Pertumbuhan PDB di era ini</h2>
          <TimelineChart points={gdp.points} format="percent" from={band.from} to={to} height={220} showEvents />
        </div>
        <div className="plate px-2.5 pb-3 pt-3">
          <h2 className="px-1.5 font-display text-sm font-bold">Inflasi di era ini</h2>
          <TimelineChart
            points={infl.points}
            format="percent"
            from={band.from}
            to={to}
            height={220}
            logScale={params.slug === "soekarno"}
          />
          {params.slug === "soekarno" && (
            <p className="tnum px-1.5 font-mono text-[9px] text-inksoft">
              skala logaritmik: hiperinflasi 1966 (1.136%) dan inflasi normal terbaca dalam satu bingkai
            </p>
          )}
        </div>
      </section>

      {/* Kabinet */}
      <section aria-label="Kabinet">
        <h2 className="font-display text-lg font-bold">Kabinet era ini ({cabinets.length})</h2>
        <div className="plate mt-3 overflow-x-auto px-4 py-4">
          <table className="tnum w-full min-w-[580px] font-mono text-[11px]">
            <thead>
              <tr className="border-b border-ink/40 text-left text-[9.5px] tracking-wider text-inksoft">
                <th className="py-1.5 pr-3 font-normal">KABINET</th>
                <th className="py-1.5 pr-3 font-normal">PEMIMPIN</th>
                <th className="py-1.5 pr-3 font-normal">MASA</th>
                <th className="py-1.5 pr-3 text-right font-normal">MENTERI*</th>
                <th className="py-1.5 font-normal">MUTU DATA</th>
              </tr>
            </thead>
            <tbody>
              {cabinets.map((c) => {
                const size = kabinetSizeByName(c.name);
                return (
                  <tr key={c.name} className="border-b border-ink/15 align-top last:border-0">
                    <td className="py-2 pr-3 font-sans text-xs font-semibold">
                      {c.name}
                      {c.note && <span className="block text-[10px] font-normal text-inksoft">{c.note}</span>}
                    </td>
                    <td className="py-2 pr-3 text-inksoft">{c.head ?? "-"}</td>
                    <td className="py-2 pr-3">
                      {c.from} – {c.to}
                    </td>
                    <td className="py-2 pr-3 text-right">{size ?? "-"}</td>
                    <td className={`py-2 ${c.quality !== "resmi" ? "text-merah" : "text-inksoft"}`}>
                      {c.quality === "resmi" ? "resmi" : c.quality === "estimasi" ? "estimasi" : "perlu verifikasi"}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <p className="tnum mt-2 font-mono text-[9px] text-inksoft">
            * jumlah menteri dari artikel Wikipedia; tanda "-" berarti belum ada angka di artikelnya
          </p>
        </div>
      </section>

      {/* Susunan Kabinet Merah Putih (khusus era Prabowo) */}
      {params.slug === "prabowo" && menteriMerahPutih.length > 0 && (
        <section aria-label="Susunan menteri">
          <h2 className="font-display text-lg font-bold">
            Susunan Kabinet Merah Putih ({menteriMerahPutih.length} jabatan menteri)
          </h2>
          <div className="plate mt-3 max-h-[480px] overflow-y-auto px-4 py-4">
            <table className="tnum w-full font-mono text-[11px]">
              <thead className="sticky top-0 bg-paper">
                <tr className="border-b border-ink/40 text-left text-[9.5px] tracking-wider text-inksoft">
                  <th className="py-1.5 pr-3 font-normal">NAMA</th>
                  <th className="py-1.5 pr-3 font-normal">JABATAN (BAHASA SUMBER)</th>
                  <th className="py-1.5 font-normal">PARTAI/LATAR</th>
                </tr>
              </thead>
              <tbody>
                {menteriMerahPutih.map((m) => (
                  <tr key={`${m.nama}-${m.kementerian}`} className="border-b border-ink/10 last:border-0">
                    <td className="py-1.5 pr-3 font-sans text-xs font-semibold">{m.nama}</td>
                    <td className="py-1.5 pr-3 text-inksoft">{m.kementerian}</td>
                    <td className="py-1.5">{m.partai}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="tnum mt-2 font-mono text-[9px] text-inksoft">
            Sumber: Wikipedia, diambil otomatis; kualitas perlu verifikasi
          </p>
        </section>
      )}

      {/* Pemilu & guncangan */}
      <section className="grid gap-5 lg:grid-cols-2" aria-label="Pemilu dan guncangan">
        {votes.length > 0 && (
          <div className="plate px-4 py-4">
            <h2 className="font-display text-sm font-bold">Pemilu di era ini</h2>
            <ul className="mt-3 space-y-4">
              {votes.map((e, i) => (
                <li key={i} className="border-b border-ink/15 pb-3 last:border-0 last:pb-0">
                  <div className="tnum flex items-baseline justify-between font-mono text-[10px] text-inksoft">
                    <span>
                      {e.year} · {e.kind === "legislatif" ? "LEGISLATIF" : "PRESIDENSIAL"}
                      {e.dprSeats ? ` · ${e.dprSeats} kursi` : ""}
                    </span>
                    <span>{e.turnout ? `partisipasi ${formatPercent(e.turnout, 1)}` : ""}</span>
                  </div>
                  <ul className="mt-1.5 space-y-1">
                    {e.results.map((r) => (
                      <li key={r.label} className="tnum flex items-center gap-2 font-mono text-[11px]">
                        <span className="w-36 shrink-0 truncate font-sans text-xs">{r.label}</span>
                        <span className="h-2 border border-ink" style={{ width: `${Math.max(r.share, 2) * 1.6}px`, background: i === 0 ? "rgb(var(--c-vault))" : "transparent" }} />
                        <span className="font-bold">{formatPercent(r.share, 1)}</span>
                      </li>
                    ))}
                  </ul>
                  {e.note && <p className="mt-1 text-[10px] text-inksoft">{e.note}</p>}
                </li>
              ))}
            </ul>
          </div>
        )}
        {events.length > 0 && (
          <div className="plate px-4 py-4">
            <h2 className="font-display text-sm font-bold">Guncangan di era ini</h2>
            <ul className="mt-3">
              {events.map((e) => (
                <li key={e.year} className="flex items-baseline gap-3 border-b border-ink/15 py-2 last:border-0">
                  <span className="tnum font-mono text-xs font-bold text-merah">{e.year}</span>
                  <span className="text-xs text-ink">{e.label}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>
    </div>
  );
}
