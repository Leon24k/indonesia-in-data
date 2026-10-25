import Link from "next/link";
import EraStrip from "@/components/EraStrip";
import TimelineChart from "@/components/charts/TimelineChart";
import { GuillocheBand, GuillocheRosette } from "@/components/guilloche";
import WaitlistForm from "@/components/landing/WaitlistForm";
import ThemeToggle from "@/components/ThemeToggle";
import { historicEvents } from "@/data/eras";
import { categoryLabels, indicatorById, indicators } from "@/data/indicators";
import { formatPeople, formatPercent, signed } from "@/lib/format";
import { site } from "@/lib/site";
import type { Category } from "@/data/types";

export default function LandingPage() {
  const gdp = indicatorById("pertumbuhan-pdb")!;
  const poverty = indicatorById("kemiskinan")!;
  const population = indicatorById("penduduk")!;
  const cpi = indicatorById("cpi-korupsi")!;

  const gdp2024 = gdp.points.find((p) => p.year === 2024)!;
  const pov2024 = poverty.points[poverty.points.length - 1];
  const pop2024 = population.points.find((p) => p.year === 2024)!;
  const cpi2024 = cpi.points[cpi.points.length - 1];

  const totalPoints = indicators.reduce((s, i) => s + i.points.length, 0);
  const cats: Category[] = ["ekonomi", "sosial", "tata-kelola", "dpr"];
  const nowYear = new Date().getFullYear();

  return (
    <div className="relative">
      {/* ── Sampul ── */}
      <header className="relative z-10 flex items-center justify-between border-b border-ink bg-paper px-5 py-3 sm:px-8">
        <Link href="/" className="font-display text-sm font-bold tracking-[0.18em] sm:text-base">
          {site.name.toUpperCase()}
        </Link>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Link href="/login" className="btn-intaglio px-4 py-1.5 text-xs font-semibold sm:text-sm">
            Masuk
          </Link>
        </div>
      </header>

      <section className="relative overflow-hidden border-b border-ink">
        <GuillocheRosette className="pointer-events-none absolute -right-48 -top-56 h-[46rem] w-[46rem] select-none" />
        <div className="pointer-events-none absolute inset-y-0 left-[58%] hidden w-px microline-y opacity-40 lg:block" />
        <div className="relative mx-auto grid max-w-ledger gap-10 px-5 pb-16 pt-14 sm:px-8 lg:grid-cols-[1.25fr_1fr] lg:gap-12 lg:pt-20">
          <div>
            <p className="tnum font-mono text-[11px] tracking-[0.22em] text-merah">
              N° 1945/{nowYear} · SPESIMEN
            </p>
            <h1 className="mt-5 font-display text-[2.9rem] leading-[1.02] font-black tracking-[-0.02em] sm:text-6xl lg:text-[4.6rem]">
              Delapan dekade pemerintahan,
              <br />
              satu lembar angka.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-inksoft sm:text-lg">
              Kinerja pemerintah Indonesia dari kemerdekaan hingga hari ini: presiden, DPR, dan
              kementerian, tahun demi tahun. Ekonomi, kemiskinan, korupsi, legislasi, pemilu.
              Setiap angka mencantumkan sumbernya; bila data belum tersedia, kami menampilkannya
              apa adanya.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link href="/login" className="btn-intaglio btn-merah px-6 py-3 text-sm font-semibold">
                Masuk dengan Google
              </Link>
              <a href="#isi" className="text-sm font-semibold underline decoration-ink/40 underline-offset-4 hover:decoration-ink">
                Lihat cuplikan arsip ↓
              </a>
            </div>
            <p className="tnum mt-5 font-mono text-[11px] text-inksoft">
              Akses penuh gratis. Cukup masuk dengan akun Google.
            </p>
          </div>

          {/* Pelat spesimen: bukti pertama bahwa datanya nyata */}
          <div className="relative">
            <div className="stamp absolute -top-3 right-4 z-10 bg-paper px-2.5 py-1 font-mono text-[10px] font-bold">
              SEGERA
            </div>
            <div className="plate overflow-hidden">
              <div className="flex items-center justify-between border-b border-ink/30 px-4 pt-3 pb-2">
                <span className="tnum font-mono text-[10px] tracking-[0.18em] text-inksoft">
                  SPESIMEN ANGKA · {pop2024.year}
                </span>
                <span className="tnum font-mono text-[10px] text-inksoft">IID</span>
              </div>
              <dl className="divide-y divide-ink/15 px-4">
                {[
                  { label: "Pertumbuhan PDB", value: formatPercent(gdp2024.value), src: "Bank Dunia/BPS", note: "resmi" },
                  { label: "Kemiskinan nasional", value: formatPercent(pov2024.value), src: "BPS · Susenas", note: "resmi" },
                  { label: "Penduduk", value: `${formatPeople(pop2024.value)} jiwa`, src: "Bank Dunia/BPS", note: "resmi" },
                  { label: "Indeks Persepsi Korupsi", value: `${cpi2024.value}/100`, src: "Transparency Int'l", note: "resmi" },
                ].map((row) => (
                  <div key={row.label} className="flex items-baseline justify-between gap-3 py-2.5">
                    <dt className="text-xs text-inksoft">{row.label}</dt>
                    <dd className="text-right">
                      <span className="tnum font-mono text-sm font-bold">{row.value}</span>
                      <span className="tnum ml-2 font-mono text-[9px] text-inksoft">{row.src}</span>
                    </dd>
                  </div>
                ))}
              </dl>
              <div className="border-t border-ink/30 px-4 py-2">
                <GuillocheBand className="h-4 w-full" />
              </div>
            </div>
            <p className="tnum mt-2 text-right font-mono text-[9px] text-inksoft">
              Empat dari {indicators.length} deret, diambil langsung dari sumber resmi
            </p>
          </div>
        </div>
      </section>

      {/* ── Delapan dekade dalam satu garis ── */}
      <section id="isi" className="border-b border-ink bg-paperdeep/60 px-5 py-14 sm:px-8">
        <div className="mx-auto max-w-ledger">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="font-display text-2xl font-bold sm:text-3xl">Delapan dekade dalam satu garis</h2>
            <p className="tnum font-mono text-[11px] text-inksoft">
              {indicators.length} deret · {totalPoints}+ titik data · {historicEvents.length} guncangan bertanda
            </p>
          </div>
          <div className="plate mt-6 px-3 pb-3 pt-4">
            <TimelineChart points={gdp.points} format="percent" from={1961} height={230} showEvents showLegend />
            <p className="mt-2 px-1 text-xs text-inksoft">
              Pertumbuhan PDB riil 1961–{gdp.points[gdp.points.length - 1].year}. Pita hijau
              menandai era kepresidenan; garis merah putus menandai krisis dan pergantian
              kekuasaan.{" "}
              <Link href="/login" className="font-semibold text-vault underline underline-offset-2">
                Masuk untuk menelusuri per era, per indikator, dan per tahun.
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* ── Kerah era ── */}
      <section className="border-b border-ink px-5 py-14 sm:px-8">
        <div className="mx-auto max-w-ledger">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">Dari Soekarno ke Prabowo</h2>
          <p className="mt-2 max-w-2xl text-sm text-inksoft">
            Lebar setiap kolom sebanding dengan lama menjabat. Setiap era membawa kabinet,
            pemilu, dan angka-angkanya sendiri.
          </p>
          <div className="mt-6">
            <EraStrip variant="landing" />
          </div>
          <p className="tnum mt-2 font-mono text-[10px] text-inksoft">
            Setiap kolom terbuka bagi siapa saja yang masuk dengan akun Google.
          </p>
        </div>
      </section>

      {/* ── Ledger isi arsip ── */}
      <section className="border-b border-ink px-5 py-14 sm:px-8">
        <div className="mx-auto max-w-ledger">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">Yang tercatat di arsip</h2>
          <div className="mt-6 border-t border-ink">
            {cats.map((cat) => {
              const series = indicators.filter((i) => i.category === cat);
              const shown = series.slice(0, 7).map((i) => i.name);
              const rest = series.length - shown.length;
              return (
                <div key={cat} className="grid gap-2 border-b border-ink py-5 sm:grid-cols-[220px_1fr_170px]">
                  <h3 className="font-display text-sm font-bold">{categoryLabels[cat]}</h3>
                  <p className="text-sm text-inksoft">
                    {shown.join(" · ")}
                    {rest > 0 && (
                      <span className="tnum ml-1 font-mono text-[11px] text-vault"> +{rest} deret lainnya</span>
                    )}
                  </p>
                  <p className="tnum font-mono text-[10px] leading-relaxed text-inksoft sm:text-right">
                    {series.reduce((s, i) => s + i.points.length, 0)} titik ·{" "}
                    {series.length} deret
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Guncangan ── */}
      <section className="border-b border-ink bg-paperdeep/60 px-5 py-14 sm:px-8">
        <div className="mx-auto max-w-ledger">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">Titik-titik merah tempat angka berbalik</h2>
          <ul className="mt-6 grid gap-x-10 gap-y-0 border-t border-ink sm:grid-cols-2 lg:grid-cols-3">
            {historicEvents.map((e) => (
              <li key={`${e.year}-${e.label}`} className="flex items-baseline gap-3 border-b border-ink/25 py-2.5">
                <span className="tnum font-mono text-xs font-bold text-merah">{e.year}</span>
                <span className="text-sm text-ink">{e.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Waitlist ── */}
      <section className="relative overflow-hidden border-b border-ink px-5 py-16 sm:px-8">
        <GuillocheRosette className="pointer-events-none absolute -bottom-72 -left-56 h-[38rem] w-[38rem] select-none opacity-70" />
        <div className="relative mx-auto flex max-w-ledger flex-col items-start gap-5">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">Kabar cetakan pertama</h2>
          <p className="max-w-xl text-sm leading-relaxed text-inksoft">
            Arsip dibuka bertahap per kategori. Tinggalkan alamat email Anda, dan kami mengirim
            satu pemberitahuan saat arsip terbuka. Tidak ada kiriman lain setelahnya.
          </p>
          <WaitlistForm />
        </div>
      </section>

      {/* ── Sumber & cara kerja ── */}
      <footer className="px-5 py-12 sm:px-8">
        <div className="mx-auto grid max-w-ledger gap-10 md:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 className="font-display text-lg font-bold">Dari mana angkanya?</h2>
            <p className="mt-3 text-sm leading-relaxed text-inksoft">
              BPS dan Bank Dunia (PDB, inflasi, kemiskinan, penduduk, Gini, pengangguran, GNI) ·
              Transparency International (persepsi korupsi) · KPU (hasil pemilu 1955–2024) ·
              Setkab/Setneg (susunan kabinet). Menyusul: Bank Indonesia (SEKI), Kemenkeu (APBN &amp;
              utang), JDIH &amp; peraturan.go.id (produksi UU), BPK (opini audit), KPK &amp; ICW
              (penindakan), V-Dem &amp; Freedom House (indeks demokrasi), Maddison Project (PDB
              1870–1960).
            </p>
            <p className="mt-3 text-sm leading-relaxed text-inksoft">
              Angka resmi digambar dengan garis penuh; estimasi dan angka yang belum terverifikasi
              digambar putus-putus beserta labelnya. Rekam era Soekarno memang belum lengkap;
              kekosongannya kami tampilkan apa adanya, bukan kami haluskan.
            </p>
          </div>
          <div className="text-sm">
            <h2 className="font-display text-lg font-bold">Kolofon</h2>
            <p className="mt-3 leading-relaxed text-inksoft">{site.disclaimer}</p>
            <p className="tnum mt-4 font-mono text-[10px] text-inksoft">
              {site.name.toUpperCase()} · N° {nowYear} · DICETAK DARI DATA PUBLIK
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
