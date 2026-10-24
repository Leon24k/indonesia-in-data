import Link from "next/link";
import type { Metadata } from "next";
import GoogleButton from "@/components/auth/GoogleButton";
import { GuillocheRosette } from "@/components/guilloche";
import { isSupabaseConfigured } from "@/lib/supabase/server";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Masuk" };

export default async function LoginPage({
  searchParams,
}: {
  searchParams: { next?: string };
}) {
  const configured = isSupabaseConfigured();
  const isDev = process.env.NODE_ENV === "development";
  const next = searchParams.next?.startsWith("/dashboard") ? searchParams.next : undefined;

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-5 py-12">
      <GuillocheRosette className="pointer-events-none absolute -left-56 -top-56 h-[38rem] w-[38rem] select-none" />
      <GuillocheRosette className="pointer-events-none absolute -bottom-72 -right-64 h-[42rem] w-[42rem] select-none" />
      <div className="plate relative w-full max-w-md px-7 py-9 sm:px-9">
        <p className="tnum font-mono text-[10px] tracking-[0.22em] text-merah">
          GERBANG ARSIP · LOGIN DIPERLUKAN
        </p>
        <h1 className="mt-3 font-display text-3xl font-black tracking-[-0.01em]">
          Masuk untuk membuka angka
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-inksoft">
          Seluruh arsip {site.name} gratis. Kami hanya meminta akun Google: tanpa kata sandi baru,
          tanpa kartu, tanpa iklan.
        </p>

        <div className="mt-7">
          {configured ? (
            <GoogleButton next={next} />
          ) : isDev ? (
            <div className="border-[1.5px] border-brass bg-paperdeep/50 p-4">
              <p className="text-sm font-semibold text-brass">Supabase belum dikonfigurasi (khusus dev)</p>
              <ol className="tnum mt-3 list-decimal space-y-1.5 pl-4 font-mono text-[11px] leading-relaxed text-inksoft">
                <li>Buat project di supabase.com</li>
                <li>
                  Aktifkan provider Google (Authentication → Providers) dengan OAuth client Google
                  Cloud (redirect: https://&lt;ref&gt;.supabase.co/auth/v1/callback)
                </li>
                <li>
                  Salin .env.example ke .env.local, isi NEXT_PUBLIC_SUPABASE_URL dan
                  NEXT_PUBLIC_SUPABASE_ANON_KEY
                </li>
                <li>Jalankan supabase/migration.sql di SQL Editor (untuk waitlist)</li>
              </ol>
              <p className="mt-3 text-xs text-inksoft">
                Detail lengkap ada di README bagian “Setup”. Halaman publik tetap berfungsi tanpa
                ini. Pesan ini tidak pernah tampil di produksi.
              </p>
            </div>
          ) : (
            <div className="border-[1.5px] border-ink/30 bg-paperdeep/40 p-4">
              <p className="text-sm font-semibold">Masuk sedang tidak tersedia</p>
              <p className="mt-1.5 text-xs leading-relaxed text-inksoft">
                Terjadi kendala di layanan otentikasi. Silakan coba beberapa saat lagi.
              </p>
            </div>
          )}
        </div>

        <div className="perf mt-7 pt-5 text-center">
          <Link href="/" className="text-xs font-semibold text-inksoft underline underline-offset-4 hover:text-ink">
            ← Kembali ke sampul
          </Link>
        </div>
      </div>
    </main>
  );
}
