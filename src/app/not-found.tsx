import Link from "next/link";
import { GuillocheRosette } from "@/components/guilloche";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6">
      <GuillocheRosette className="pointer-events-none absolute -right-40 -top-40 h-[36rem] w-[36rem]" />
      <div className="plate relative max-w-md px-8 py-10 text-center">
        <p className="tnum font-mono text-xs text-merah">N° 404</p>
        <h1 className="mt-3 font-display text-3xl">Halaman ini tidak tercetak</h1>
        <p className="mt-3 text-sm text-inksoft">
          Lembar yang Anda cari tidak ada dalam arsip. Kembali ke sampul.
        </p>
        <Link href="/" className="btn-intaglio mt-6 px-5 py-2.5 text-sm font-semibold">
          Kembali ke sampul
        </Link>
      </div>
    </main>
  );
}
