import type { Metadata, Viewport } from "next";
import "./globals.css";
import "@fontsource/cinzel/700.css";
import "@fontsource/cinzel/900.css";
import "@fontsource/archivo/400.css";
import "@fontsource/archivo/500.css";
import "@fontsource/archivo/600.css";
import "@fontsource/archivo/700.css";
import "@fontsource/martian-mono/300.css";
import "@fontsource/martian-mono/400.css";
import "@fontsource/martian-mono/700.css";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    default: `${site.name} · ${site.tagline}`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: site.name,
    description: site.description,
    locale: "id_ID",
    type: "website",
  },
};

const directionContract =
  "THESIS: lembar spesimen angka Republik, instrumen data milik negara itu sendiri, dicetak seperti negara mencetak uang; menolak templat hero-plus-kartu coming-soon. OWN-WORLD: kertas gading uang, tinta intaglio hampir hitam, hijau lemari besi sebagai struktur, satu merah stempel sebagai sinyal; guilloche mikro dan bingkai pelat ganda; caps romawi tergrafir di atas grotesk angka tabuler. STORY: pengunjung melihat seluruh rekam numerik Republik sebagai satu artefak cetak, percaya datanya nyata dan bersumber, lalu masuk dengan Google untuk membacanya. FIRST VIEWPORT: pelat spesimen penuh, angka 1945→ hari ini monumen di atas medan guilloche, baris metadata nomor seri, aksi utama 'Masuk dengan Google' di kanan bawah; kerah era di tepi bawah. FORM: kandidat 5 dari 7 grounded (grafir keamanan uang kertas), kunci seed 54540a7a, dinaikkan lima garis disiplin dari challenger yang kalah: tab-rail tepi (manual), skala monumen + tempo sepi (flagship), anggaran cahaya per era (dive), rekam yang menebal (clay), mutu data sebagai bentuk garis (emission). FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4efe1" },
    { media: "(prefers-color-scheme: dark)", color: "#141a16" },
  ],
};

// Dipasang sebelum cat pertama: terapkan tema tersimpan/sistem tanpa kedip.
const themeBoot = `try{var t=localStorage.getItem("theme");var d=t?t==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;if(d)document.documentElement.classList.add("dark")}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body className="bg-paper font-sans text-ink antialiased">
        <script dangerouslySetInnerHTML={{ __html: themeBoot }} />
        <div dangerouslySetInnerHTML={{ __html: `<!-- ${directionContract} -->` }} />
        {children}
      </body>
    </html>
  );
}
