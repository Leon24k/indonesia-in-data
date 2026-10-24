import Link from "next/link";
import { eraBands, presidents } from "@/data/eras";

/**
 * Kerah era: lebar kolom proporsional jumlah tahun menjabat
 * (rekam yang menebal), era kecil diberi lantai agar tetap terbaca.
 */
export default function EraStrip({
  variant = "landing",
  current,
}: {
  variant?: "landing" | "dashboard";
  current?: string;
}) {
  return (
    <nav aria-label="Linimasa era pemerintahan" className="w-full">
      <ul className="flex w-full list-none border border-ink bg-paper">
        {eraBands.map((band) => {
          const pres = presidents.find((p) => p.slug === band.slug)!;
          const years = Math.max(band.to - band.from + 1, 7);
          const active = current === band.slug;
          return (
            <li key={band.slug} className="border-l border-ink first:border-l-0" style={{ flexGrow: years, flexBasis: 0 }}>
              <Link
                href={variant === "dashboard" ? `/dashboard/era/${band.slug}` : "/login"}
                className={`group flex h-full flex-col items-center justify-center px-0.5 py-1.5 transition-colors ${
                  active ? "bg-ink text-paper" : "hover:bg-paperdeep"
                }`}
                aria-current={active ? "page" : undefined}
                title={`${pres.name} (${band.from}–${band.to})`}
              >
                <span className={`tnum text-[9px] leading-tight font-mono ${active ? "text-paper/80" : "text-inksoft"}`}>
                  {band.from}
                </span>
                <span className="max-w-full truncate text-[10px] leading-tight font-display">{pres.name}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
