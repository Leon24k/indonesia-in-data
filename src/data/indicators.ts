import type { Category, Indicator, Point } from "./types";
import { wb, wbSource } from "./wb";
import { owid, owidSources } from "./owid";
import { jdih, jdihSources } from "./jdih";
import { cpiPoints, povertyPoints } from "./curated";
import { jumlahMenteriPoints, wikiSources } from "./wiki";

const rawIndicators: Indicator[] = [
  // ══════════ EKONOMI MAKRO ══════════
  {
    id: "pertumbuhan-pdb",
    name: "Pertumbuhan PDB riil",
    unit: "% per tahun",
    category: "ekonomi",
    format: "percent",
    description:
      "Laju pertumbuhan produk domestik bruto atas dasar harga konstan, barometer utama kinerja ekonomi setiap pemerintahan. Kontraksi 1998 (−13,1%) dan 2020 (−2,1%) adalah dua jurang terdalam dalam sejarah deret ini.",
    source: wbSource("NY.GDP.MKTP.KD.ZG", "data nasional BPS"),
    sourceUrl: "https://data.worldbank.org/indicator/NY.GDP.MKTP.KD.ZG?locations=ID",
    points: wb.gdpGrowth,
  },
  {
    id: "pdb-per-kapita-riil",
    name: "PDB per kapita riil",
    unit: "USD konstan 2015",
    category: "ekonomi",
    format: "usd",
    description:
      "Produk ekonomi per orang, disetahunkan terhadap inflasi. Naik perlahan sejak 1960an, hancur separuh saat krisis 1998, lalu pulih dan menembus level baru pada 2020an.",
    source: wbSource("NY.GDP.PCAP.KD", "data nasional BPS"),
    sourceUrl: "https://data.worldbank.org/indicator/NY.GDP.PCAP.KD?locations=ID",
    points: wb.gdpPerCapita,
  },
  {
    id: "pdb-historis-maddison",
    name: "PDB per kapita historis (Maddison)",
    unit: "dolar internasional 2011",
    category: "ekonomi",
    format: "usd",
    description:
      "Rekonstruksi PDB per kapita jangka panjang Maddison Project: satu-satunya deret yang menjangkau era kolonial, pendudukan Jepang, revolusi, hingga Demokrasi Terpimpin, sehingga mengisi kekosongan sebelum 1960. Nilai 1815–1949 mencakup wilayah Jawa dan sekitarnya dengan batas metodologi era kolonial.",
    source: owidSources.maddison,
    sourceUrl: "https://ourworldindata.org/grapher/gdp-per-capita-maddison",
    chartFrom: 1900,
    points: owid.maddisonGdpPerCapita,
  },
  {
    id: "inflasi",
    name: "Inflasi harga konsumen",
    unit: "% per tahun",
    category: "ekonomi",
    format: "percent",
    description:
      "Perubahan indeks harga konsumen tahunan. Hiperinflasi pertengahan 1960an (puncaknya 1.136% pada 1966) dan lonjakan krisis 1998 (58%) mendominasi skala; chart detail memakai skala logaritmik agar keduanya terbaca.",
    source: wbSource("FP.CPI.TOTL.ZG", "statistik harga BPS/BI"),
    sourceUrl: "https://data.worldbank.org/indicator/FP.CPI.TOTL.ZG?locations=ID",
    chartFrom: 1967,
    logScale: true,
    points: wb.inflation,
  },
  {
    id: "pengangguran",
    name: "Tingkat pengangguran",
    unit: "% angkatan kerja",
    category: "ekonomi",
    format: "percent",
    description:
      "Pengangguran terbuka dari Sakernas. Puncak pasca-krisis 8,9% (2005), lalu menurun panjang hingga kisaran 4–5% sejak 2010an.",
    source: wbSource("SL.UEM.TOTL.ZS", "Sakernas BPS"),
    sourceUrl: "https://data.worldbank.org/indicator/SL.UEM.TOTL.ZS?locations=ID",
    points: wb.unemployment,
  },
  {
    id: "gni-per-kapita",
    name: "GNI per kapita",
    unit: "USD (Atlas)",
    category: "ekonomi",
    format: "usd",
    description:
      "Pendapatan nasional bruto per orang dengan metode Atlas Bank Dunia, dasar klasifikasi negara berpendapatan menengah. Krisis 1998 memangkas nilainya lebih dari separuh dalam setahun.",
    source: wbSource("NY.GNP.PCAP.CD", "neraca pembayaran BI/BPS"),
    sourceUrl: "https://data.worldbank.org/indicator/NY.GNP.PCAP.CD?locations=ID",
    points: wb.gniPerCapita,
  },
  {
    id: "ekspor",
    name: "Ekspor barang & jasa",
    unit: "% dari PDB",
    category: "ekonomi",
    format: "percent",
    description:
      "Ketergantungan ekonomi pada pasar dunia: melonjak bersama boom minyak 1970an, menyusut saat harga minyak jatuh 1980an, lalu bangkit kembali bersama manufaktur ekspor 1990an.",
    source: wbSource("NE.EXP.GNFS.ZS", "neraca pembayaran"),
    sourceUrl: "https://data.worldbank.org/indicator/NE.EXP.GNFS.ZS?locations=ID",
    points: wb.exports,
  },
  {
    id: "impor",
    name: "Impor barang & jasa",
    unit: "% dari PDB",
    category: "ekonomi",
    format: "percent",
    description:
      "Sisi permintaan impor: menyempit dramatis bersama program swasembada dan devaluasi 1980an, melebar lagi seiring liberalisasi dan konsumsi mesin impor 2000an.",
    source: wbSource("NE.IMP.GNFS.ZS", "neraca pembayaran"),
    sourceUrl: "https://data.worldbank.org/indicator/NE.IMP.GNFS.ZS?locations=ID",
    points: wb.imports,
  },
  {
    id: "fdi",
    name: "Investasi asing langsung masuk",
    unit: "% dari PDB",
    category: "ekonomi",
    format: "percent",
    description:
      "Penanaman modal asing bersih. Nyaris nol di era Demokrasi Terpimpin, dibuka lewat UU PMA 1967, mengalir deras sebelum krisis 1997, dan memecahkan rekor baru pada era hilirisasi 2020an.",
    source: wbSource("BX.KLT.DINV.WD.GD.ZS", "neraca pembayaran"),
    sourceUrl: "https://data.worldbank.org/indicator/BX.KLT.DINV.WD.GD.ZS?locations=ID",
    points: wb.fdi,
  },
  {
    id: "investasi",
    name: "Pembentukan modal tetap bruto",
    unit: "% dari PDB",
    category: "ekonomi",
    format: "percent",
    description:
      "Belanja modal (mesin, infrastruktur, bangunan) sebagai porsi ekonomi: jejak Repelita di 1970–1990an, kolaps 1998, dan puncak baru pada program infrastruktur 2015–2019.",
    source: wbSource("NE.GDI.TOTL.ZS", "pengeluaran BPS"),
    sourceUrl: "https://data.worldbank.org/indicator/NE.GDI.TOTL.ZS?locations=ID",
    points: wb.investment,
  },
  {
    id: "tabungan-nasional",
    name: "Tabungan nasional bruto",
    unit: "% dari PDB",
    category: "ekonomi",
    format: "percent",
    description:
      "Porsi pendapatan nasional yang tidak dikonsumsi, bahan bakar investasi. Tertinggal rendah di 1960an, naik stabil melewati 30% pada 2010an.",
    source: wbSource("NY.GDS.TOTL.ZS", "pengeluaran BPS"),
    sourceUrl: "https://data.worldbank.org/indicator/NY.GDS.TOTL.ZS?locations=ID",
    points: wb.nationalSavings,
  },
  {
    id: "pajak-pemerintah",
    name: "Penerimaan pajak pemerintah pusat",
    unit: "% dari PDB",
    category: "ekonomi",
    format: "percent",
    description:
      "Kemampuan negara mengumpulkan pajak (seri Bank Dunia terbatas 1972–2009; seri lanjutan DJPPR menyusul). Bandingkan dengan belanja pemerintah untuk melihat defisit struktural tiap era.",
    source: wbSource("GC.TAX.TOTL.GD.ZS", "statistik keuangan pemerintah"),
    sourceUrl: "https://data.worldbank.org/indicator/GC.TAX.TOTL.GD.ZS?locations=ID",
    points: wb.taxRevenue,
  },
  {
    id: "belanja-pemerintah",
    name: "Belanja pemerintah pusat",
    unit: "% dari PDB",
    category: "ekonomi",
    format: "percent",
    description:
      "Pengeluaran pemerintah pusat sebagai porsi ekonomi (seri terbatas 1972–2009). Lonjakan belanja subsidi terlihat pada 1980an dan pasca-krisis.",
    source: wbSource("GC.XPN.TOTL.GD.ZS", "statistik keuangan pemerintah Kemenkeu"),
    sourceUrl: "https://data.worldbank.org/indicator/GC.XPN.TOTL.GD.ZS?locations=ID",
    points: wb.govExpenditure,
  },
  {
    id: "utang-pemerintah",
    name: "Utang pemerintah pusat",
    unit: "% dari PDB",
    category: "ekonomi",
    format: "percent",
    description:
      "Utang pemerintah pusat relatif terhadap PDB (seri Bank Dunia 1990–2009). Puncak krisis 1998–2000 di atas 80% PDB; seri lanjutan DJPPR Kemenkeu akan melengkapi 2010–sekarang.",
    source: wbSource("GC.DOD.TOTL.GD.ZS", "statistik utang pemerintah"),
    sourceUrl: "https://data.worldbank.org/indicator/GC.DOD.TOTL.GD.ZS?locations=ID",
    points: wb.govDebt,
  },
  {
    id: "kurs",
    name: "Kurs rupiah per dolar AS",
    unit: "rupiah per USD",
    category: "ekonomi",
    format: "number",
    description:
      "Kurs resmi tahunan rata-rata. Empat patahan besar terbaca jelas: 1978, 1983–1986, 1997–1998 (dari 2.450 ke 10.014), dan tekanan 2025.",
    source: wbSource("PA.NUS.FCRF", "kurs resmi Bank Indonesia"),
    sourceUrl: "https://data.worldbank.org/indicator/PA.NUS.FCRF?locations=ID",
    chartFrom: 1967,
    points: wb.exchangeRate,
  },
  {
    id: "cadangan-devisa",
    name: "Cadangan devisa",
    unit: "USD saat ini",
    category: "ekonomi",
    format: "usd-compact",
    description:
      "Lapisan pertahanan moneter: dari ratusan juta dolar di 1960an ke puncak US$144 miliar (2024). Jatuhnya cadangan 1997 menjadi sinyal awal krisis.",
    source: wbSource("FI.RES.TOTL.CD", "data Bank Indonesia"),
    sourceUrl: "https://data.worldbank.org/indicator/FI.RES.TOTL.CD?locations=ID",
    points: wb.reserves,
  },
  {
    id: "kredit-swasta",
    name: "Kredit ke sektor swasta",
    unit: "% dari PDB",
    category: "ekonomi",
    format: "percent",
    description:
      "Kredit perbankan ke swasta relatif terhadap PDB, indikator kedalaman finansial (seri dimulai 2009).",
    source: wbSource("FS.AST.PRVT.GD.ZS", "statistik moneter"),
    sourceUrl: "https://data.worldbank.org/indicator/FS.AST.PRVT.GD.ZS?locations=ID",
    points: wb.privateCredit,
  },
  {
    id: "industri-pdb",
    name: "Nilai tambah industri",
    unit: "% dari PDB",
    category: "ekonomi",
    format: "percent",
    description:
      "Porsi industri pengolahan dan pertambangan dalam ekonomi: naik bersama industrialisasi Orde Baru, stagnan sejak 2000an (gejala deindustrialisasi dini).",
    source: wbSource("NV.IND.TOTL.ZS", "PDB sektoral BPS"),
    sourceUrl: "https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=ID",
    points: wb.industryShare,
  },
  {
    id: "pertanian-pdb",
    name: "Nilai tambah pertanian",
    unit: "% dari PDB",
    category: "ekonomi",
    format: "percent",
    description:
      "Porsi pertanian, kehutanan, dan perikanan: dari seperempat ekonomi (1983) menyusut di bawah 13% seiring berpindahnya tenaga kerja ke jasa dan industri.",
    source: wbSource("NV.AGR.TOTL.ZS", "PDB sektoral BPS"),
    sourceUrl: "https://data.worldbank.org/indicator/NV.AGR.TOTL.ZS?locations=ID",
    points: wb.agricultureShare,
  },

  // ══════════ SOSIAL & KESEJAHTERAAN ══════════
  {
    id: "kemiskinan",
    name: "Tingkat kemiskinan nasional",
    unit: "% penduduk",
    category: "sosial",
    format: "percent",
    description:
      "Persentase penduduk di bawah garis kemiskinan nasional (Susenas). Cerita besar era Soeharto: 40,1% (1976) menjadi 11,3% (1996); krisis 1998 membaliknya ke 24,2% sebelum turun ke rekor terendah sepanjang sejarah.",
    source: "BPS, Susenas (rekap statistik kemiskinan)",
    sourceUrl: "https://www.bps.go.id/id/statistics-table/2/MTkzMSMy/tkemiskinan-dan-ketimpangan.html",
    points: povertyPoints,
  },
  {
    id: "penduduk",
    name: "Jumlah penduduk",
    unit: "jiwa",
    category: "sosial",
    format: "people",
    description:
      "Estimasi penduduk pertengahan tahun: dari 88 juta (1960) ke 283 juta (2024), beban dan bonus demografi yang dikelola tiap pemerintahan.",
    source: wbSource("SP.POP.TOTL", "proyeksi penduduk BPS"),
    sourceUrl: "https://data.worldbank.org/indicator/SP.POP.TOTL?locations=ID",
    points: wb.population,
  },
  {
    id: "pertumbuhan-penduduk",
    name: "Pertumbuhan penduduk",
    unit: "% per tahun",
    category: "sosial",
    format: "percent",
    description:
      "Laju pertumbuhan penduduk: 2,6% pada 1960an hasil program keluarga berencana menurunkannya bertahap ke 0,7% kini, salah satu keberhasilan program keluarga berencana paling terdokumentasi di dunia.",
    source: wbSource("SP.POP.GROW", "proyeksi penduduk BPS"),
    sourceUrl: "https://data.worldbank.org/indicator/SP.POP.GROW?locations=ID",
    points: wb.populationGrowth,
  },
  {
    id: "harapan-hidup",
    name: "Harapan hidup saat lahir",
    unit: "tahun",
    category: "sosial",
    format: "years",
    description:
      "Indikator kesejahteraan paling mendasar: 43 tahun pada 1960 menjadi 72 tahun pada 2024, naik hampir 30 tahun dalam enam dekade.",
    source: wbSource("SP.DYN.LE00.IN", "data BPS/UN"),
    sourceUrl: "https://data.worldbank.org/indicator/SP.DYN.LE00.IN?locations=ID",
    points: wb.lifeExpectancy,
  },
  {
    id: "hdi",
    name: "Indeks Pembangunan Manusia (IPM/HDI)",
    unit: "indeks 0–1",
    category: "sosial",
    format: "number",
    description:
      "Gabungan harapan hidup, pendidikan, dan pendapatan (UNDP). Indonesia naik dari 0,48 (1990) ke 0,72 (2023), pindah kategori pembangunan manusia tinggi.",
    source: owidSources.hdi,
    sourceUrl: "https://ourworldindata.org/grapher/human-development-index",
    points: owid.hdi,
  },
  {
    id: "kematian-bayi",
    name: "Kematian bayi",
    unit: "per 1.000 lahir hidup",
    category: "sosial",
    format: "number",
    description:
      "Salah satu indikator kesehatan paling peka terhadap kebijakan: 128 per 1.000 (1960) menjadi 15,8 (2024), penurunan 87% dalam enam dekade.",
    source: wbSource("SP.DYN.IMRT.IN", "estimasi BPS/UN IGME"),
    sourceUrl: "https://data.worldbank.org/indicator/SP.DYN.IMRT.IN?locations=ID",
    points: wb.infantMortality,
  },
  {
    id: "kematian-ibu",
    name: "Kematian ibu",
    unit: "per 100.000 lahir hidup",
    category: "sosial",
    format: "number",
    description:
      "Angka kematian ibu melahirkan (model estimates, lima tahunan): turun dari 546 (1985) ke 173 (2023), namun masih tertinggi di antara negara ASEAN berpendapatan menengah.",
    source: wbSource("SH.STA.MMRT", "estimasi WHO/UNICEF/UNFPA/WB"),
    sourceUrl: "https://data.worldbank.org/indicator/SH.STA.MMRT?locations=ID",
    points: wb.maternalMortality,
  },
  {
    id: "fertilitas",
    name: "Total fertility rate",
    unit: "anak per wanita",
    category: "sosial",
    format: "number",
    description:
      "Rata-rata anak per wanita: 5,6 pada 1960, tepat di level penggantian generasi (2,1) kini. Basis demografi bonus populasi produktif 2020–2035.",
    source: wbSource("SP.DYN.TFRT.IN", "estimasi BPS/UN"),
    sourceUrl: "https://data.worldbank.org/indicator/SP.DYN.TFRT.IN?locations=ID",
    points: wb.fertility,
  },
  {
    id: "gini",
    name: "Indeks Gini",
    unit: "indeks (0–100)",
    category: "sosial",
    format: "index",
    description:
      "Ukuran ketimpangan pengeluaran (0 setara sempurna, 100 timpang sempurna). Indonesia bergerak di kisaran 28–39; titik 1980an dihitung dengan metodologi lama sehingga jarang.",
    source: wbSource("SI.POV.GINI", "Susenas BPS"),
    sourceUrl: "https://data.worldbank.org/indicator/SI.POV.GINI?locations=ID",
    points: wb.gini,
  },
  {
    id: "literasi",
    name: "Literasi dewasa",
    unit: "% penduduk 15+",
    category: "sosial",
    format: "percent",
    description:
      "Penduduk dewasa yang melek huruf: dari 67% (1980) ke 96% (2020), hasil wajib belajar dan program keaksaraan.",
    source: wbSource("SE.ADT.LITR.ZS", "survei UNESCO/BPS"),
    sourceUrl: "https://data.worldbank.org/indicator/SE.ADT.LITR.ZS?locations=ID",
    points: wb.literacy,
  },
  {
    id: "apk-sd",
    name: "Angka partisipasi kasar SD",
    unit: "% usia sekolah",
    category: "sosial",
    format: "percent",
    description:
      "Partisipasi pendidikan dasar: nyaris universal sejak 1980an, salah satu capaian pendidikan Orde Baru yang paling bertahan.",
    source: wbSource("SE.PRM.ENRR", "statistik pendidikan Kemendikbud/UNESCO"),
    sourceUrl: "https://data.worldbank.org/indicator/SE.PRM.ENRR?locations=ID",
    points: wb.schoolPrimary,
  },
  {
    id: "apk-menengah",
    name: "Angka partisipasi kasar menengah",
    unit: "% usia sekolah",
    category: "sosial",
    format: "percent",
    description:
      "Pendidikan menengah (SMP/SMA sederajat): dari 16% (1970) menembus 87% kini; perluasan terbesar terjadi pasca-1998.",
    source: wbSource("SE.SEC.ENRR", "statistik pendidikan Kemendikbud/UNESCO"),
    sourceUrl: "https://data.worldbank.org/indicator/SE.SEC.ENRR?locations=ID",
    points: wb.schoolSecondary,
  },
  {
    id: "apk-pt",
    name: "Angka partisipasi kasar perguruan tinggi",
    unit: "% usia sekolah",
    category: "sosial",
    format: "percent",
    description:
      "Pendidikan tinggi: 2% (1970), 31% (2023). Melesat setelah otonomi kampus dan swastanisasi 1990–2000an.",
    source: wbSource("SE.TER.ENRR", "statistik pendidikan Kemendikbud/UNESCO"),
    sourceUrl: "https://data.worldbank.org/indicator/SE.TER.ENRR?locations=ID",
    points: wb.schoolTertiary,
  },
  {
    id: "belanja-pendidikan",
    name: "Belanja pendidikan pemerintah",
    unit: "% dari PDB",
    category: "sosial",
    format: "percent",
    description:
      "Alokasi anggaran pendidikan: melonjak setelah amanat 20% APBN dalam UU Sisdiknas 2003 terlihat mulai 2006.",
    source: wbSource("SE.XPD.TOTL.GD.ZS", "statistik UNESCO/Kemenkeu"),
    sourceUrl: "https://data.worldbank.org/indicator/SE.XPD.TOTL.GD.ZS?locations=ID",
    points: wb.eduSpending,
  },
  {
    id: "belanja-kesehatan",
    name: "Belanja kesehatan",
    unit: "% dari PDB",
    category: "sosial",
    format: "percent",
    description:
      "Total belanja kesehatan (pemerintah + swasta): naik berjenjang sejak JKN 2014 dan pandemi 2020.",
    source: wbSource("SH.XPD.CHEX.GD.ZS", "WHO Global Health Expenditure"),
    sourceUrl: "https://data.worldbank.org/indicator/SH.XPD.CHEX.GD.ZS?locations=ID",
    points: wb.healthSpending,
  },
  {
    id: "imunisasi-dpt",
    name: "Imunisasi DPT",
    unit: "% anak 12–23 bulan",
    category: "sosial",
    format: "percent",
    description:
      "Cakupan imunisasi dasar: dari 3% (1981) ke 85% kini; penurunan 2016–2019 mengikuti skandal vaksin palsu dan keterbatasan program.",
    source: wbSource("SH.IMM.IDPT", "WHO/UNICEF"),
    sourceUrl: "https://data.worldbank.org/indicator/SH.IMM.IDPT?locations=ID",
    points: wb.immunizationDpt,
  },
  {
    id: "internet",
    name: "Pengguna internet",
    unit: "% penduduk",
    category: "sosial",
    format: "percent",
    description:
      "Adopsi internet: praktis nol pada 1990, 1% saat krisis 1998, meledak ke 79% pada era ponsel pintar dan kuota murah.",
    source: wbSource("IT.NET.USER.ZS", "ITU"),
    sourceUrl: "https://data.worldbank.org/indicator/IT.NET.USER.ZS?locations=ID",
    points: wb.internetUsers,
  },
  {
    id: "seluler",
    name: "Langganan seluler",
    unit: "per 100 penduduk",
    category: "sosial",
    format: "number",
    description:
      "Dari 5 langganan per 100 orang (1995) ke lebih dari 130 kini: infrastruktur komunikasi yang mengubah cara ekonomi dan pemilu bekerja.",
    source: wbSource("IT.CEL.SETS.P2", "ITU"),
    sourceUrl: "https://data.worldbank.org/indicator/IT.CEL.SETS.P2?locations=ID",
    points: wb.mobileSubs,
  },
  {
    id: "pekerjaan-pertanian",
    name: "Pekerja di sektor pertanian",
    unit: "% pekerja",
    category: "sosial",
    format: "percent",
    description:
      "Transformasi struktur pekerjaan: 55% pekerja bertani pada 1991 menjadi 27% kini, cermin migrasi ke jasa dan kota.",
    source: wbSource("SL.AGR.EMPL.ZS", "Sakernas BPS/ILO"),
    sourceUrl: "https://data.worldbank.org/indicator/SL.AGR.EMPL.ZS?locations=ID",
    points: wb.employmentAgriculture,
  },
  {
    id: "pekerjaan-industri",
    name: "Pekerja di sektor industri",
    unit: "% pekerja",
    category: "sosial",
    format: "percent",
    description:
      "Porsi pekerja industri: naik pelan dari 14% ke 19–20% dan stagnan, konfirmasi deindustrialisasi dini.",
    source: wbSource("SL.IND.EMPL.ZS", "Sakernas BPS/ILO"),
    sourceUrl: "https://data.worldbank.org/indicator/SL.IND.EMPL.ZS?locations=ID",
    points: wb.employmentIndustry,
  },
  {
    id: "pekerjaan-jasa",
    name: "Pekerja di sektor jasa",
    unit: "% pekerja",
    category: "sosial",
    format: "percent",
    description:
      "Penyerap tenaga kerja terbesar: dari 31% (1991) ke 54% kini, termasuk pekerjaan informal perkotaan.",
    source: wbSource("SL.SRV.EMPL.ZS", "Sakernas BPS/ILO"),
    sourceUrl: "https://data.worldbank.org/indicator/SL.SRV.EMPL.ZS?locations=ID",
    points: wb.employmentServices,
  },

  {
    id: "sanitasi-dasar",
    name: "Akses sanitasi dasar",
    unit: "% penduduk",
    category: "sosial",
    format: "percent",
    description:
      "Penduduk dengan fasilitas sanitasi dasar (minimal jamban tertutup milik sendiri/berbagi). Naik dari 30% (2000) ke 78% (2024), salah satu lompatan infrastruktur terbesar dua dekade terakhir.",
    source: wbSource("SH.STA.BASS.ZS", "JMP WHO/UNICEF"),
    sourceUrl: "https://data.worldbank.org/indicator/SH.STA.BASS.ZS?locations=ID",
    points: wb.basicSanitation,
  },
  {
    id: "air-minum-dasar",
    name: "Akses air minum dasar",
    unit: "% penduduk",
    category: "sosial",
    format: "percent",
    description:
      "Penduduk dengan sumber air minum dasar yang layak: dari 74% (2000) ke 90% (2024).",
    source: wbSource("SH.H2O.BASW.ZS", "JMP WHO/UNICEF"),
    sourceUrl: "https://data.worldbank.org/indicator/SH.H2O.BASW.ZS?locations=ID",
    points: wb.basicWater,
  },
  {
    id: "akses-listrik",
    name: "Akses listrik",
    unit: "% penduduk",
    category: "sosial",
    format: "percent",
    description:
      "Rumah tangga berlistrik: dari 67% (1991) ke hampir 100% (2024), hasil program elektrifikasi desa lintas tiga era presiden.",
    source: wbSource("EG.ELC.ACCS.ZS", "Tracking SDG7/IEA-WB"),
    sourceUrl: "https://data.worldbank.org/indicator/EG.ELC.ACCS.ZS?locations=ID",
    points: wb.electricityAccess,
  },
  {
    id: "stunting",
    name: "Balita stunting",
    unit: "% balita",
    category: "sosial",
    format: "percent",
    description:
      "Prevalensi balita gagal tumbuh (stunting, tinggi menurut usia): turun dari 40% (2000) ke 21% (2024), sasaran 14% RPJMN; angka ini menjadi salah satu indikator keberhasilan program gizi pemerintah.",
    source: wbSource("SH.STA.STNT.ME.ZS", "UNICEF/WHO/WB Joint Malnutrition"),
    sourceUrl: "https://data.worldbank.org/indicator/SH.STA.STNT.ME.ZS?locations=ID",
    points: wb.stunting,
  },
  {
    id: "gizi-kurang",
    name: "Prevalensi kurang gizi",
    unit: "% penduduk",
    category: "sosial",
    format: "percent",
    description:
      "Penduduk yang konsumsi kalorinya di bawah kebutuhan minimum: 18% (2001) menjadi 5–6% kini.",
    source: wbSource("SN.ITK.DEFC.ZS", "FAO/SOFI"),
    sourceUrl: "https://data.worldbank.org/indicator/SN.ITK.DEFC.ZS?locations=ID",
    points: wb.undernourishment,
  },

  // ══════════ TATA KELOLA & DEMOKRASI ══════════
  {
    id: "cpi-korupsi",
    name: "Indeks Persepsi Korupsi",
    unit: "skor TI",
    category: "tata-kelola",
    format: "index",
    description:
      "Peringkat persepsi korupsi Transparency International sejak 1995. Terendah 1,7 (1999–2000) di awal reformasi; tertinggi 40 (2019). Skala berubah dari 0–10 ke 0–100 mulai 2012.",
    source: "Transparency International, Corruption Perceptions Index",
    sourceUrl: "https://www.transparency.org/en/cpi",
    points: cpiPoints,
  },
  {
    id: "vdem-liberal",
    name: "Indeks demokrasi liberal (V-Dem)",
    unit: "indeks 0–1",
    category: "tata-kelola",
    format: "number",
    description:
      "Ukuran V-Dem atas demokrasi liberal (pemilu bebas + kebebasan sipil + batasan kekuasaan): kolonial, pendudukan Jepang, Demokrasi Terpimpin, Orde Baru, dan Reformasi terbaca sebagai anak tangga yang jelas dalam satu deret sejak 1900.",
    source: owidSources.vdem,
    sourceUrl: "https://ourworldindata.org/grapher/liberal-democracy-index",
    chartFrom: 1900,
    points: owid.vdemLiberal,
  },
  {
    id: "vdem-elektoral",
    name: "Indeks demokrasi elektoral (V-Dem)",
    unit: "indeks 0–1",
    category: "tata-kelola",
    format: "number",
    description:
      "Komponen elektoral saja: pemilu jujur dan inklusif. Pemilu 1955, 1999, dan 2014–2024 memuncak; era tanpa pemilu bebas jatuh ke dasar.",
    source: owidSources.vdem,
    sourceUrl: "https://ourworldindata.org/grapher/electoral-democracy-index",
    chartFrom: 1900,
    points: owid.vdemElectoral,
  },

  {
    id: "jumlah-menteri",
    name: "Jumlah menteri per kabinet",
    unit: "menteri",
    category: "tata-kelola",
    format: "count",
    description:
      "Ukuran kabinet pada awal masa jabatan, dari artikel Wikipedia yang memuat angkanya (16 dari 31 kabinet; yang belum memuat dibiarkan kosong). Tren panjangnya: kabinet parlementer 1950an relatif ramping, Orde Baru stabil di kisaran 25–32, lalu menggelembung di era Reformasi hingga 48 pada Kabinet Merah Putih. Dua kabinet dalam satu tahun dirangkum.",
    source: wikiSources.kabinet,
    points: jumlahMenteriPoints,
  },

  // ══════════ DPR & LEGISLASI ══════════
  {
    id: "uu-disahkan",
    name: "UU disahkan per tahun",
    unit: "undang-undang",
    category: "dpr",
    format: "count",
    description:
      "Jumlah Undang-Undang yang disahkan tiap tahun menurut JDIH Setneg, dihitung otomatis dari peraturan.go.id (1945–sekarang). Basis hitungnya seluruh dokumen berjenis UU, termasuk pengesahan perjanjian internasional dan UU pembentukan daerah otonom baru, sehingga lebih tinggi dari rekap 'produksi legislasi DPR' versi lembaga pemantau.",
    source: jdihSources.uuPerTahun,
    sourceUrl: "https://peraturan.go.id/uu/rekapitulasi",
    points: jdih.uuPerTahun,
  },
  {
    id: "pp-disahkan",
    name: "PP disahkan per tahun",
    unit: "peraturan pemerintah",
    category: "dpr",
    format: "count",
    description:
      "Peraturan Pemerintah (PP), regulasi pelaksana undang-undang yang diterbitkan pemerintah: 5.016 dokumen sejak 1945 menurut JDIH Setneg, dihitung otomatis. Bandingkan dengan deret UU: banyaknya PP per undang-undang mencerminkan beban regulasi eksekutif di tiap era.",
    source: jdihSources.ppPerTahun,
    sourceUrl: "https://peraturan.go.id/pp/rekapitulasi",
    points: jdih.ppPerTahun,
  },
  {
    id: "perpres-diterbitkan",
    name: "Perpres diterbitkan per tahun",
    unit: "peraturan presiden",
    category: "dpr",
    format: "count",
    description:
      "Peraturan Presiden menurut JDIH Setneg (koleksi lengkap mulai 1959): 2.677 dokumen. Lonjakan pasca-2000an mengikuti bergesernya instrumen regulasi dari Keppres ke Perpres setelah amandemen UUD.",
    source: jdihSources.perpresPerTahun,
    sourceUrl: "https://peraturan.go.id/perpres/rekapitulasi",
    points: jdih.perpresPerTahun,
  },
  {
    id: "kursi-perempuan",
    name: "Kursi perempuan di parlemen",
    unit: "% kursi",
    category: "dpr",
    format: "percent",
    description:
      "Representasi perempuan di DPR: dari 8% pemilu pertama 1955, sempat 21,1% (2024) berkat ambang 30% dan kursi serap. Deret dimulai 1997 (IPU).",
    source: wbSource("SG.GEN.PARL.ZS", "data KPU/IPU"),
    sourceUrl: "https://data.worldbank.org/indicator/SG.GEN.PARL.ZS?locations=ID",
    points: wb.womenParliament,
  },
];

export const indicators = rawIndicators.filter((i) => i.points.length > 0);

export function indicatorById(id: string) {
  return indicators.find((i) => i.id === id);
}

export function indicatorsByCategory(cat: Category) {
  return indicators.filter((i) => i.category === cat);
}

export function latestPoint(ind: Indicator): Point | undefined {
  return ind.points.length ? ind.points[ind.points.length - 1] : undefined;
}

export function pointAtYear(ind: Indicator, year: number): Point | undefined {
  return ind.points.find((p) => p.year === year);
}

/** Titik terdekat pada/before tahun yang diminta (data kemiskinan dll. tidak tahunan penuh). */
export function pointNearYear(ind: Indicator, year: number): Point | undefined {
  let best: Point | undefined;
  for (const p of ind.points) {
    if (p.year <= year) best = p;
    else break;
  }
  return best ?? ind.points[0];
}

export function averageInRange(ind: Indicator, from: number, to: number): number | null {
  const pts = ind.points.filter((p) => p.year >= from && p.year <= to);
  if (!pts.length) return null;
  return pts.reduce((s, p) => s + p.value, 0) / pts.length;
}

export const categoryLabels: Record<Category, string> = {
  ekonomi: "Ekonomi makro",
  sosial: "Sosial & kesejahteraan",
  "tata-kelola": "Tata kelola & demokrasi",
  dpr: "Legislasi & regulasi",
};

export const categoryDescriptions: Record<Category, string> = {
  ekonomi: "Pertumbuhan, harga, neraca pembayaran, anggaran, dan struktur produksi.",
  sosial: "Kemiskinan, kesehatan, pendidikan, penduduk, dan transformasi pekerjaan.",
  "tata-kelola": "Korupsi, kualitas demokrasi, dan ukuran pemerintahan lintas rezim.",
  dpr: "UU, PP, Perpres per tahun, dan representasi di parlemen.",
};

export const qualityLabels: Record<string, string> = {
  resmi: "resmi",
  estimasi: "estimasi",
  "perlu-verifikasi": "perlu verifikasi",
};
