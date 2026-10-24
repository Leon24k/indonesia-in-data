import Link from "next/link";
import { redirect } from "next/navigation";
import EraStrip from "@/components/EraStrip";
import ThemeToggle from "@/components/ThemeToggle";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { site } from "@/lib/site";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  if (!isSupabaseConfigured()) redirect("/login");

  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-20 border-b border-ink bg-paper">
        <div className="mx-auto flex max-w-ledger items-center justify-between gap-4 px-4 py-2.5 sm:px-8">
          <Link
            href="/dashboard"
            className="truncate font-display text-xs font-bold tracking-[0.16em] sm:text-sm"
          >
            {site.name.toUpperCase()}
            <span className="tnum ml-2 hidden font-mono text-[9px] font-normal tracking-normal text-merah sm:inline">
              ARSIP TERBUKA
            </span>
          </Link>
          <div className="flex items-center gap-3">
            <span className="tnum hidden max-w-[220px] truncate font-mono text-[10px] text-inksoft sm:inline">
              {user.email ?? "pembaca"}
            </span>
            <ThemeToggle />
            <form action="/auth/signout" method="post">
              <button
                type="submit"
                className="border border-ink px-3 py-1 text-[11px] font-semibold transition-colors hover:bg-ink hover:text-paper"
              >
                Keluar
              </button>
            </form>
          </div>
        </div>
      </header>
      <div className="mx-auto max-w-ledger px-4 pt-4 sm:px-8">
        <div className="flex items-stretch gap-2">
          <Link
            href="/dashboard"
            className="flex items-center border border-ink bg-paper px-3 py-1.5 font-display text-[11px] font-bold hover:bg-paperdeep"
          >
            Ringkasan
          </Link>
          <div className="min-w-0 flex-1">
            <EraStrip variant="dashboard" />
          </div>
        </div>
      </div>
      <main className="mx-auto max-w-ledger px-4 py-8 sm:px-8">{children}</main>
      <footer className="border-t border-ink px-4 py-5 sm:px-8">
        <p className="tnum mx-auto max-w-ledger font-mono text-[9.5px] leading-relaxed text-inksoft">
          {site.disclaimer} · Garis penuh = angka resmi · Garis putus = estimasi/perlu verifikasi
        </p>
      </footer>
    </div>
  );
}
