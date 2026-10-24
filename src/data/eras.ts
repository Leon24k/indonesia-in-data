import type { Cabinet, EraBand, HistoricEvent, President } from "./types";

/**
 * Pita era untuk shading chart; tiap tahun kalender dipetakan ke satu
 * presiden (presiden yang menjabat sebagian terbesar tahun itu).
 */
export const eraBands: EraBand[] = [
  { slug: "soekarno", from: 1945, to: 1966 },
  { slug: "soeharto", from: 1967, to: 1997 },
  { slug: "habibie", from: 1998, to: 1998 },
  { slug: "gusdur", from: 1999, to: 2000 },
  { slug: "megawati", from: 2001, to: 2003 },
  { slug: "sby", from: 2004, to: 2013 },
  { slug: "jokowi", from: 2014, to: 2024 },
  { slug: "prabowo", from: 2025, to: new Date().getFullYear() },
];

export const presidents: President[] = [
  {
    slug: "soekarno",
    name: "Soekarno",
    ordinal: "Presiden ke-1",
    vice: "Mohammad Hatta (1945–1956)",
    fromYear: 1945,
    toYear: 1967,
    fromNote: "18 Agustus 1945, dipilih PPKI",
    toNote: "Diberhentikan MPRS No. XXXIII/1967",
    summary:
      "Era revolusi dan pembentukan negara: perang kemerdekaan, eksperimen demokrasi parlementer dengan tujuh kabinet jatuh-bangun, pemilu 1955, Dekrit 5 Juli 1959, hingga Demokrasi Terpimpin yang berakhir dalam hiperinflasi (1136% pada 1966) dan transisi kekuasaan 1966–1967.",
  },
  {
    slug: "soeharto",
    name: "Soeharto",
    ordinal: "Presiden ke-2",
    vice: "Sudharmono, Try Sutrisno, dll.",
    fromYear: 1967,
    toYear: 1998,
    fromNote: "12 Maret 1967, pejabat presiden MPRS",
    toNote: "21 Mei 1998, mengundurkan diri",
    summary:
      "Orde Baru: stabilisasi ekonomi dari hiperinflasi ke pertumbuhan rata-rata ~7% per tahun selama tiga dekade (Repelita), swasembada beras 1984, kemiskinan turun dari 40% ke 11%, dengan biaya otoritarianisme, korupsi, dan berakhir oleh krisis finansial Asia 1997–1998.",
  },
  {
    slug: "habibie",
    name: "B. J. Habibie",
    ordinal: "Presiden ke-3",
    vice: "(tidak ada)",
    fromYear: 1998,
    toYear: 1999,
    fromNote: "21 Mei 1998",
    toNote: "20 Oktober 1999",
    summary:
      "17 bulan transisi: kebebasan pers, pemilu 1999, pemulihan ekonomi dari −13,1% (1998), dan referendum Timor Timur. Meletakkan fondasi reformasi tanpa sempat terpilih langsung.",
  },
  {
    slug: "gusdur",
    name: "Abdurrahman Wahid",
    ordinal: "Presiden ke-4",
    vice: "Megawati Soekarnoputri",
    fromYear: 1999,
    toYear: 2001,
    fromNote: "20 Oktober 1999, dipilih MPR",
    toNote: "23 Juli 2001, diberhentikan MPR",
    summary:
      "Pemerintahan sipil pertama pasca-Orde Baru: sipilisasi politik (menghapus dwifungsi TNI di DPR), hubungan luar negeri terbuka, namun diganggu krisis kabinet dan konflik dengan MPR hingga pencabutan 2001.",
  },
  {
    slug: "megawati",
    name: "Megawati Soekarnoputri",
    ordinal: "Presiden ke-5",
    vice: "Hamzah Haz",
    fromYear: 2001,
    toYear: 2004,
    fromNote: "23 Juli 2001",
    toNote: "20 Oktober 2004",
    summary:
      "Konsolidasi reformasi dan pemulihan pasca-krisis: pertumbuhan kembali ke ~4–5%, KPK dan MK lahir (2002–2003), pemilu 2004 pertama kali memilih presiden secara langsung.",
  },
  {
    slug: "sby",
    name: "Susilo Bambang Yudhoyono",
    ordinal: "Presiden ke-6",
    vice: "Jusuf Kalla (2004–09), Boediono (2009–14)",
    fromYear: 2004,
    toYear: 2014,
    fromNote: "20 Oktober 2004, presiden terpilih langsung pertama",
    toNote: "20 Oktober 2014",
    summary:
      "Dua periode stabil: pertumbuhan stabil ~5–6%, perjanjian damai Helsinki 2005, pemulihan tsunami Aceh, Indonesia masuk G20, tapi subsidi bbm menggembungkan anggaran dan reformasi struktural berjalan lambat.",
  },
  {
    slug: "jokowi",
    name: "Joko Widodo",
    ordinal: "Presiden ke-7",
    vice: "Jusuf Kalla (2014–19), Ma'ruf Amin (2019–24)",
    fromYear: 2014,
    toYear: 2024,
    fromNote: "20 Oktober 2014",
    toNote: "20 Oktober 2024",
    summary:
      "Presiden pertama dari luar elite Orde Baru: infrastruktur dan hilirisasi nikel, amnesti pajak, omnibus Cipta Kerja, IKN Nusantara; ditutup pandemi COVID-19 (kontraksi 2020) dan pemulihan 2021–2024.",
  },
  {
    slug: "prabowo",
    name: "Prabowo Subianto",
    ordinal: "Presiden ke-8",
    vice: "Gibran Rakabuming Raka",
    fromYear: 2024,
    toYear: null,
    fromNote: "20 Oktober 2024",
    toNote: "Menjabat",
    summary:
      "Pemerintahan berjalan: swasembada pangan dan energi, program makan bergizi gratis, efisiensi anggaran 2025, dan konsolidasi partai terbesar dalam sejarah pemilu (Koalisi Indonesia Maju Plus).",
  },
];

export function presidentBySlug(slug: string) {
  return presidents.find((p) => p.slug === slug);
}

export function bandBySlug(slug: string) {
  return eraBands.find((b) => b.slug === slug);
}

/**
 * Daftar kabinet. Kabinet era 1945–1959 dicatat dari literatur sejarah;
 * tanggal versi awal ditandai "perlu-verifikasi".
 */
export const cabinets: Cabinet[] = [
  { name: "Kabinet Sjahrir I", head: "Sutan Sjahrir", from: "Nov 1945", to: "Feb 1946", era: "soekarno", quality: "perlu-verifikasi" },
  { name: "Kabinet Sjahrir II", head: "Sutan Sjahrir", from: "Mar 1946", to: "Jun 1946", era: "soekarno", quality: "perlu-verifikasi" },
  { name: "Kabinet Sjahrir III", head: "Sutan Sjahrir", from: "Okt 1946", to: "Jun 1947", era: "soekarno", quality: "perlu-verifikasi" },
  { name: "Kabinet Amir Sjarifuddin I", head: "Amir Sjarifuddin", from: "Jul 1947", to: "Nov 1947", era: "soekarno", quality: "perlu-verifikasi" },
  { name: "Kabinet Amir Sjarifuddin II", head: "Amir Sjarifuddin", from: "Nov 1947", to: "Jan 1948", era: "soekarno", quality: "perlu-verifikasi" },
  { name: "Kabinet Hatta I", head: "Mohammad Hatta", from: "Jan 1948", to: "Agu 1949", note: "Kabinet presidential", era: "soekarno", quality: "perlu-verifikasi" },
  { name: "Kabinet RIS / Hatta II", head: "Mohammad Hatta", from: "Des 1949", to: "Sep 1950", era: "soekarno", quality: "perlu-verifikasi" },
  { name: "Kabinet Natsir", head: "Mohammad Natsir", from: "Sep 1950", to: "Mar 1951", era: "soekarno", quality: "perlu-verifikasi" },
  { name: "Kabinet Sukiman", head: "Sukiman Wirjosandjojo", from: "Apr 1951", to: "Feb 1952", era: "soekarno", quality: "perlu-verifikasi" },
  { name: "Kabinet Wilopo", head: "Wilopo", from: "Apr 1952", to: "Jun 1953", era: "soekarno", quality: "perlu-verifikasi" },
  { name: "Kabinet Ali Sastroamidjojo I", head: "Ali Sastroamidjojo", from: "Jul 1953", to: "Jul 1955", era: "soekarno", quality: "perlu-verifikasi" },
  { name: "Kabinet Burhanuddin Harahap", head: "Burhanuddin Harahap", from: "Agu 1955", to: "Mar 1956", era: "soekarno", quality: "perlu-verifikasi" },
  { name: "Kabinet Ali Sastroamidjojo II", head: "Ali Sastroamidjojo", from: "Mar 1956", to: "Mar 1957", era: "soekarno", quality: "perlu-verifikasi" },
  { name: "Kabinet Djuanda", head: "Djuanda Kartawidjaja", from: "Apr 1957", to: "Jul 1959", note: "Kabinet karya; akhir periode parlementer", era: "soekarno", quality: "perlu-verifikasi" },
  { name: "Kabinet Kerja (Dwikora I–IV)", head: "Soekarno", from: "1959", to: "1966", note: "Demokrasi Terpimpin; empat reshuffle belum dirinci", era: "soekarno", quality: "perlu-verifikasi" },
  { name: "Kabinet Ampera", head: "Soeharto (ketua)", from: "Jul 1966", to: "Jun 1968", era: "soekarno", quality: "perlu-verifikasi" },
  { name: "Kabinet Pembangunan I", head: "Soeharto", from: "Jun 1968", to: "Mar 1973", era: "soeharto", quality: "resmi" },
  { name: "Kabinet Pembangunan II", head: "Soeharto", from: "Mar 1973", to: "Mar 1978", era: "soeharto", quality: "resmi" },
  { name: "Kabinet Pembangunan III", head: "Soeharto", from: "Mar 1978", to: "Mar 1983", era: "soeharto", quality: "resmi" },
  { name: "Kabinet Pembangunan IV", head: "Soeharto", from: "Mar 1983", to: "Mar 1988", era: "soeharto", quality: "resmi" },
  { name: "Kabinet Pembangunan V", head: "Soeharto", from: "Mar 1988", to: "Mar 1993", era: "soeharto", quality: "resmi" },
  { name: "Kabinet Pembangunan VI", head: "Soeharto", from: "Mar 1993", to: "Mar 1998", era: "soeharto", quality: "resmi" },
  { name: "Kabinet Pembangunan VII", head: "Soeharto", from: "Mar 1998", to: "Mei 1998", era: "soeharto", quality: "resmi" },
  { name: "Kabinet Reformasi Pembangunan", head: "B. J. Habibie", from: "Mei 1998", to: "Okt 1999", era: "habibie", quality: "resmi" },
  { name: "Kabinet Persatuan Nasional", head: "Abdurrahman Wahid", from: "Okt 1999", to: "Jul 2001", era: "gusdur", quality: "resmi" },
  { name: "Kabinet Gotong Royong", head: "Megawati Soekarnoputri", from: "Jul 2001", to: "Okt 2004", era: "megawati", quality: "resmi" },
  { name: "Kabinet Indonesia Bersatu", head: "Susilo Bambang Yudhoyono", from: "Okt 2004", to: "Okt 2009", era: "sby", quality: "resmi" },
  { name: "Kabinet Indonesia Bersatu II", head: "Susilo Bambang Yudhoyono", from: "Okt 2009", to: "Okt 2014", era: "sby", quality: "resmi" },
  { name: "Kabinet Kerja", head: "Joko Widodo", from: "Okt 2014", to: "Okt 2019", era: "jokowi", quality: "resmi" },
  { name: "Kabinet Indonesia Maju", head: "Joko Widodo", from: "Okt 2019", to: "Okt 2024", era: "jokowi", quality: "resmi" },
  { name: "Kabinet Merah Putih", head: "Prabowo Subianto", from: "Okt 2024", to: "menjabat", era: "prabowo", quality: "resmi" },
];

export function cabinetsOfEra(slug: string) {
  return cabinets.filter((c) => c.era === slug);
}

/** Guncangan yang ditandai garis merah pada chart. */
export const historicEvents: HistoricEvent[] = [
  { year: 1949, label: "Pengakuan kedaulatan" },
  { year: 1955, label: "Pemilu pertama & KAA" },
  { year: 1959, label: "Dekrit 5 Juli: Demokrasi Terpimpin" },
  { year: 1965, label: "G30S" },
  { year: 1966, label: "Supersemar; hiperinflasi" },
  { year: 1973, label: "Malari; fusi partai" },
  { year: 1997, label: "Krisis finansial Asia" },
  { year: 1998, label: "Soeharto mundur" },
  { year: 2004, label: "Pemilu presiden langsung; tsunami" },
  { year: 2014, label: "Jokowi dilantik" },
  { year: 2020, label: "Pandemi COVID-19" },
  { year: 2024, label: "Transisi ke Prabowo" },
];
