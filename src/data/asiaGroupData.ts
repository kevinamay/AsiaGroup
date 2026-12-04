export interface TimelineMilestone {
  year: string;
  entity: string;
  subtitle?: string;
  location: string;
  description: string;
  logo: string;
  category: "Manufaktur Plastik" | "Daur Ulang" | "Perusahaan Dagang" | "Warisan";
}

export interface Subsidiary {
  id: string;
  name: string;
  shortName: string;
  established: string;
  category: "Manufaktur Plastik" | "Daur Ulang" | "Perusahaan Dagang";
  location: string;
  tagline: string;
  summary: string;
  highlights: string[];
  materialsOrFocus: string[];
  sectors: string[];
  logo: string;
  photo: string;
}

export interface CsrInitiative {
  id: string;
  title: string;
  entity: string;
  location: string;
  summary: string;
  details: string;
  metricBadge: string;
  photo: string;
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  holder: string;
  identifier: string;
  scope: string;
  image: string;
}

export interface ProductItem {
  id: string;
  name: string;
  category:
    | "Galon & Minuman"
    | "Jerigen & Pail"
    | "Logistik & Industri"
    | "Keselamatan Jalan"
    | "Toples Makanan & Bumbu";
  material: string;
  entity: string;
  description: string;
  image: string;
}

export const ASIA_GROUP_DATA = {
  brand: {
    name: "Asia Group",
    tagline: "Perusahaan manufaktur plastik terkemuka bertaraf global.",
    logo: "/images/crops/logo-asia-group.jpg",
    heroBuilding: "/images/crops/hero-building.jpg",
    heritageStore: "/images/crops/heritage-1962-store.jpg",
    foundedYear: 1962,
    experienceLabel: "Pengalaman Lebih dari 40 Tahun",
    origin: "Sidodadi, Surabaya, Indonesia",
    techniques: ["Injection Moulding", "Blow Moulding"],
    coreSectors: [
      "Makanan & Minuman",
      "Kosmetik",
      "Kebutuhan Rumah Tangga",
      "Bahan Kimia",
      "Sipil & Infrastruktur",
    ],
    exportMarkets: [
      "Indonesia",
      "Malaysia",
      "Filipina",
      "India",
      "Vietnam",
      "Australia",
      "Singapura",
      "Afrika Selatan",
    ],
    aboutParagraphs: [
      "Asia Group adalah perusahaan manufaktur plastik terkemuka di Indonesia dengan pengalaman lebih dari 40 tahun. Berawal dari usaha keluarga yang didirikan pada tahun 1962 di Sidodadi, Surabaya, Asia Group telah berkembang menjadi mitra tepercaya dalam menghadirkan solusi kemasan berkualitas tinggi bagi berbagai industri.",
      "Dengan fondasi kuat yang dibangun melalui puluhan tahun pengalaman dan kemajuan teknologi, Asia Group berfokus pada teknik injection moulding dan blow moulding untuk menghasilkan beragam produk kemasan plastik bagi sektor makanan dan minuman, kosmetik, hingga kebutuhan rumah tangga.",
      "Bisnis kami terus berkembang melampaui batas Indonesia. Saat ini, produk kami telah menjangkau pelanggan di Malaysia, Filipina, India, Vietnam, Australia, Singapura, dan Afrika Selatan—membuktikan daya saing global kami dengan tetap menjaga standar mutu tertinggi.",
      "Selain manufaktur plastik, Asia Group juga melakukan diversifikasi ke bisnis daur ulang dan perdagangan sebagai wujud komitmen terhadap keberlanjutan lingkungan serta penciptaan nilai industri.",
    ],
  },

  founder: {
    name: "Alex Yoe",
    title: "Pendiri Asia Group",
    birth: "Surabaya, 21 Januari 1955",
    photo: "/images/crops/founder-alex-yoe.jpg",
    bio: "Bapak Alex Yoe lahir di Surabaya pada 21 Januari 1955. Tumbuh dalam keluarga dengan latar belakang manufaktur plastik membuatnya akrab dengan seluk-beluk industri ini sejak usia muda. Pada usia dua puluhan, beliau mulai mengembangkan fasilitas manufaktur helm plastik sendiri yang sukses besar di pasaran. Hingga kini, semangat terbesar Bapak Alex adalah terus belajar dan mengadopsi teknologi terbaru di industri manufaktur plastik.",
    vision:
      "Hidup adalah terus mengejar pengetahuan dan inovasi, didorong oleh rasa ingin tahu serta semangat bertumbuh yang berkelanjutan.",
    mission:
      "Memberikan kontribusi terbaik bagi masyarakat dan lingkungan melalui setiap langkah yang kami ambil, demi menghadirkan dampak positif, keberlanjutan, dan manfaat nyata di seluruh aspek kehidupan.",
  },

  timeline: [
    {
      year: "1982",
      entity: "CV Asia",
      location: "Kawasan Industri SIER, Surabaya",
      description:
        "Asia Group membangun pabrik pertamanya, CV Asia, di Kawasan Industri SIER Surabaya di atas lahan seluas 4.600 meter persegi.",
      logo: "/images/crops/logo-cv-asia.jpg",
      category: "Manufaktur Plastik",
    },
    {
      year: "1985",
      entity: "CV Asia Maju",
      location: "Jawa Tengah",
      description:
        "Bekerja sama dengan mitra bisnis, Asia Plastik melakukan ekspansi ke Jawa Tengah dengan mendirikan CV Asia Maju sebagai bagian dari pertumbuhan strategisnya.",
      logo: "/images/crops/logo-cv-asia-maju.jpg",
      category: "Warisan",
    },
    {
      year: "1991",
      entity: "PT Asia Pramulia Tbk",
      subtitle: "Sebelumnya PT Naralex",
      location: "Sidoarjo, Jawa Timur",
      description:
        "Untuk memenuhi meningkatnya kebutuhan kemasan plastik di Jawa Timur, Asia Group mendirikan PT Naralex di Sidoarjo pada tahun 1991, yang kemudian dikenal sebagai PT Asia Pramulia Tbk.",
      logo: "/images/crops/logo-aspra.jpg",
      category: "Manufaktur Plastik",
    },
    {
      year: "2000",
      entity: "PT Bioplast Unggul",
      subtitle: "Sebelumnya Central Asia",
      location: "Pasar Kemis, Tangerang, Jawa Barat",
      description:
        "Asia Plastik berekspansi ke Jawa Barat dengan mendirikan pabrik Central Asia di Pasar Kemis, Tangerang, yang kini beroperasi dengan nama PT Bioplast Unggul.",
      logo: "/images/crops/logo-bioplast.jpg",
      category: "Manufaktur Plastik",
    },
    {
      year: "2002",
      entity: "PT Sinergi Abadi Plastik",
      subtitle: "Sebelumnya Himpunan Abadi · Siaplast",
      location: "Indonesia",
      description:
        "Didirikan pada tahun 2002 sebagai perusahaan perdagangan resin plastik, yang kemudian pada tahun 2024 berganti nama menjadi Sinergi Abadi Plastik (dikenal sebagai Siaplast).",
      logo: "/images/crops/logo-siaplast.jpg",
      category: "Perusahaan Dagang",
    },
    {
      year: "2009",
      entity: "PT Yoewono Jaya Mandiri",
      subtitle: "YJM",
      location: "Surabaya, Indonesia",
      description:
        "Dikembangkan sebagai perusahaan perdagangan penyedia cetakan preform, yang kini telah berkembang ke produk geosintetik, PVD, dan sistem draincell.",
      logo: "/images/crops/logo-yjm.jpg",
      category: "Perusahaan Dagang",
    },
    {
      year: "2011",
      entity: "PT Asia Plastik (Ekspansi SIER)",
      location: "Kawasan Industri SIER, Surabaya",
      description:
        "Untuk meningkatkan kapasitas produksi, Asia Plastik memperluas fasilitasnya dengan mengakuisisi tambahan lahan seluas 1,25 hektare di Kawasan Industri SIER, Surabaya.",
      logo: "/images/crops/logo-asia-plastik.jpg",
      category: "Manufaktur Plastik",
    },
    {
      year: "2015",
      entity: "PT Asia Plastik (Pusat Daur Ulang)",
      location: "Kawasan Industri Gunung Gangsir, Pasuruan",
      description:
        "Asia Plastik mengakuisisi lahan seluas 15 hektare di Kawasan Industri Gunung Gangsir, Pasuruan, untuk mendirikan pusat daur ulang plastik sebagai wujud komitmen pelestarian lingkungan.",
      logo: "/images/crops/logo-asia-plastik.jpg",
      category: "Daur Ulang",
    },
    {
      year: "2024",
      entity: "PT Jaya Inovatif Masindo",
      subtitle: "JIM",
      location: "Indonesia",
      description:
        "PT Jaya Inovatif Masindo berfokus melayani kebutuhan mesin kemasan plastik, khususnya teknologi PET blow-molding. Pada tahun yang sama, PT Asia Pramulia Tbk juga membuka fasilitas pabrik baru di Gunung Gangsir untuk produksi galon air PET.",
      logo: "/images/crops/logo-jim.jpg",
      category: "Perusahaan Dagang",
    },
  ] as TimelineMilestone[],

  businessCategories: [
    {
      name: "Manufaktur Plastik" as const,
      coverPhoto: "/images/crops/cat-manufacture.jpg",
      summary:
        "Fasilitas injection moulding dan blow moulding presisi di Jawa Timur dan Jawa Barat yang melayani pelaku UMKM hingga merek multinasional FMCG, kimia, dan kosmetik.",
      entities: ["CV Asia", "PT Asia Pramulia Tbk", "PT Bioplast Unggul"],
    },
    {
      name: "Daur Ulang" as const,
      coverPhoto: "/images/crops/cat-recycling.jpg",
      summary:
        "Pusat daur ulang plastik sirkular seluas 15 hektare di Gunung Gangsir, Pasuruan yang mengolah limbah plastik pascakonsumsi dan industri menjadi bahan baku siap pakai.",
      entities: ["PT Asia Plastik"],
    },
    {
      name: "Perusahaan Dagang" as const,
      coverPhoto: "/images/crops/cat-trading.jpg",
      summary:
        "Pasokan terintegrasi untuk resin plastik, mesin PET blow-molding, serta solusi rekayasa geosintetik sipil ke seluruh Indonesia.",
      entities: [
        "PT Yoewono Jaya Mandiri",
        "PT Jaya Inovatif Masindo",
        "PT Sinergi Abadi Plastik",
      ],
    },
  ],

  subsidiaries: [
    {
      id: "cv-asia",
      name: "CV Asia",
      shortName: "CV Asia",
      established: "1982",
      category: "Manufaktur Plastik",
      location: "Kawasan Industri SIER, Surabaya (4.600 m² + ekspansi 1,25 ha)",
      tagline: "Pabrik Perintis & Pemimpin Kemasan Lintas Sektor",
      summary:
        "Didirikan pada tahun 1982 di Kawasan Industri SIER Surabaya di atas lahan 4.600 m² dan diperluas 1,25 hektare pada 2011, CV Asia memproduksi perlengkapan logistik industri tugas berat, peralatan keselamatan lalu lintas, serta kemasan food-grade.",
      highlights: [
        "Palet plastik, keranjang industri, kotak lipat, serta keranjang kepiting & kerang",
        "Traffic cone & traffic block untuk keselamatan jalan raya",
        "Botol PET (minuman, minyak goreng, pupuk, kosmetik), toples bumbu & galon PET",
        "Botol plastik HDPE, jerigen, kaleng plastik, pail, dan bola pelampung",
      ],
      materialsOrFocus: ["PET", "HDPE", "Injection Moulding", "Blow Moulding"],
      sectors: ["Makanan & Minuman", "Bahan Kimia", "Kosmetik", "Logistik & Perikanan"],
      logo: "/images/crops/logo-cv-asia.jpg",
      photo: "/images/crops/div-cv-asia.jpg",
    },
    {
      id: "pt-asia-pramulia",
      name: "PT Asia Pramulia Tbk",
      shortName: "ASPRA",
      established: "1991",
      category: "Manufaktur Plastik",
      location: "Sidoarjo, Surabaya & Gunung Gangsir (Fasilitas Galon PET 2024)",
      tagline: "Kemasan Standar & Kustom untuk UMKM hingga Industri Besar",
      summary:
        "Didirikan pada 1991 dengan nama PT Naralex di Sidoarjo, PT Asia Pramulia Tbk (ASPRA) menghadirkan solusi kemasan PET, HDPE, dan PP standar maupun kustom, serta berekspansi pada 2024 melalui fasilitas khusus galon air PET di Gunung Gangsir.",
      highlights: [
        "Botol, toples, dan wadah kemasan standar maupun desain kustom",
        "Fasilitas produksi modern untuk melayani UMKM hingga korporasi besar",
        "Pabrik baru 2024 di Gunung Gangsir khusus galon air PET bagi industri air minum",
        "Operasional kemasan plastik pangan bersertifikat HACCP",
      ],
      materialsOrFocus: ["PET", "HDPE", "PP", "Kemasan Kustom"],
      sectors: ["Makanan & Minuman", "Air Minum", "Kosmetik", "Bahan Kimia"],
      logo: "/images/crops/logo-aspra.jpg",
      photo: "/images/crops/div-aspra.jpg",
    },
    {
      id: "pt-bioplast-unggul",
      name: "PT Bioplast Unggul",
      shortName: "Bioplast",
      established: "2000",
      category: "Manufaktur Plastik",
      location: "Pasar Kemis, Tangerang, Banten",
      tagline: "Pusat Manufaktur Jawa Barat untuk Wilayah Indonesia Barat",
      summary:
        "Didirikan pada tahun 2000 (sebelumnya Central Asia) sebagai pabrik manufaktur ketiga Asia Group di Pasar Kemis, Tangerang guna memperkuat distribusi wilayah Jawa Barat dan pelanggan nasional.",
      highlights: [
        "Pusat manufaktur strategis di Pasar Kemis, Tangerang",
        "Beragam produk kemasan berbahan PET, HDPE, dan PP",
        "Tersedia pilihan produk katalog standar maupun kemasan kustom",
        "Mendukung kebutuhan pelaku UMKM dan klien industri skala besar",
      ],
      materialsOrFocus: ["PET", "HDPE", "PP", "Distribusi Regional"],
      sectors: ["Makanan & Minuman", "Kosmetik", "Bahan Kimia"],
      logo: "/images/crops/logo-bioplast.jpg",
      photo: "/images/crops/div-bioplast.jpg",
    },
    {
      id: "pt-asia-plastik",
      name: "PT Asia Plastik",
      shortName: "Asia Plastik Daur Ulang",
      established: "2015",
      category: "Daur Ulang",
      location: "Kawasan Industri Gunung Gangsir, Pasuruan (15 Hektare)",
      tagline: "Pusat Pengolahan & Daur Ulang Plastik Sirkular Seluas 15 Hektare",
      summary:
        "Fasilitas pengolahan dan daur ulang limbah plastik seluas 15 hektare di Gunung Gangsir, Pasuruan yang mengubah limbah plastik pascakonsumsi dan industri menjadi bahan baku daur ulang bagi produsen dalam dan luar negeri.",
      highlights: [
        "Mengolah limbah PET, HDPE, dan PP menjadi bahan baku daur ulang bermutu tinggi",
        "Mendukung rantai pasok tertutup (closed-loop) terintegrasi Asia Group",
        "Memasok material daur ulang ke produsen plastik di Indonesia dan mancanegara",
        "Mengurangi timbulan sampah TPA dan menghemat sumber daya alam primer",
      ],
      materialsOrFocus: ["Daur Ulang PET", "Daur Ulang HDPE", "Daur Ulang PP", "Ekonomi Sirkular"],
      sectors: ["Rantai Pasok Sirkular", "Produsen Domestik & Ekspor"],
      logo: "/images/crops/logo-asia-plastik.jpg",
      photo: "/images/crops/div-asia-plastik.jpg",
    },
    {
      id: "pt-yoewono-jaya-mandiri",
      name: "PT Yoewono Jaya Mandiri",
      shortName: "YJM",
      established: "2009",
      category: "Perusahaan Dagang",
      location: "Surabaya, Indonesia",
      tagline: "Solusi Geosintetik, Produksi Mandiri PVD & Sistem Draincell Infrastruktur Sipil",
      summary:
        "Berbasis di Surabaya, PT Yoewono Jaya Mandiri (YJM) berkembang dari perdagangan cetakan preform menjadi pemasok khusus sekaligus produsen mandiri geosintetik, Prefabricated Vertical Drains (PVD), dan sistem draincell.",
      highlights: [
        "Produksi mandiri Prefabricated Vertical Drains (PVD) dan sistem draincell",
        "Solusi geosintetik untuk stabilisasi tanah, pengendalian erosi, dan drainase",
        "Perkuatan struktur untuk proyek reklamasi lahan, konstruksi jalan, dan fondasi",
        "Portofolio proyek teknik sipil dan infrastruktur di seluruh Indonesia",
      ],
      materialsOrFocus: ["Geosintetik", "PVD", "Sistem Draincell", "Preform Mold"],
      sectors: ["Teknik Sipil", "Konstruksi", "Infrastruktur & Reklamasi"],
      logo: "/images/crops/logo-yjm.jpg",
      photo: "/images/crops/div-yjm.jpg",
    },
    {
      id: "pt-jaya-inovatif-masindo",
      name: "PT Jaya Inovatif Masindo",
      shortName: "JIM",
      established: "2024",
      category: "Perusahaan Dagang",
      location: "Indonesia",
      tagline: "Mesin Kemasan Plastik & Teknologi PET Blow-Molding Berperforma Tinggi",
      summary:
        "Didukung pengalaman industri grup hampir 40 tahun, JIM menyediakan mesin produksi kemasan plastik berperforma tinggi dengan spesialisasi utama pada teknologi mesin PET blow-molding.",
      highlights: [
        "Mesin PET blow-molding yang dirancang untuk efisiensi dan konsistensi produk",
        "Pendampingan menyeluruh mulai dari pemilihan mesin hingga instalasi",
        "Tim layanan purna jual dan dukungan teknis yang berdedikasi",
        "Solusi mesin terukur untuk skala UMKM hingga pabrik industri",
      ],
      materialsOrFocus: ["PET Blow-Molding", "Mesin Kemasan", "Layanan Purna Jual"],
      sectors: ["Produsen Kemasan Plastik", "Pabrik Pembotolan & Minuman"],
      logo: "/images/crops/logo-jim.jpg",
      photo: "/images/crops/div-jim.jpg",
    },
    {
      id: "pt-sinergi-abadi-plastik",
      name: "PT Sinergi Abadi Plastik",
      shortName: "Siaplast",
      established: "2002",
      category: "Perusahaan Dagang",
      location: "Indonesia (siaplast.id)",
      tagline: "Distributor Resin Plastik Tepercaya Melayani 500+ Pelanggan B2B",
      summary:
        "Didirikan pada 2002 (berganti nama dari Himpunan Abadi pada 2024), Siaplast mendistribusikan resin plastik berkualitas tinggi dari pemasok lokal dan internasional terkemuka dengan skema pembelian grosir yang fleksibel.",
      highlights: [
        "Ragam polimer lengkap: PE, PP, PET, HDPE, LDPE, LLDPE, dan ABS",
        "Kompatibel dengan injection molding, blow molding, ekstrusi, thermoforming & compression molding",
        "Melayani lebih dari 500 pelanggan B2B selama lebih dari 20 tahun",
        "Harga grosir kompetitif dengan opsi pembayaran yang disesuaikan",
      ],
      materialsOrFocus: ["PE", "PP", "PET", "HDPE", "LDPE", "LLDPE", "ABS"],
      sectors: [
        "Wadah Makanan",
        "Kemasan Industri",
        "Perlengkapan Rumah Tangga",
        "Komponen Otomotif",
        "Furnitur & Mainan",
      ],
      logo: "/images/crops/logo-siaplast.jpg",
      photo: "/images/crops/div-siaplast.jpg",
    },
  ] as Subsidiary[],

  csrInitiatives: [
    {
      id: "kenjeran-cleanup",
      title: "Aksi Bersih Pantai Kenjeran",
      entity: "PT Asia Pramulia Tbk (ASPRA)",
      location: "Pesisir Kenjeran, Surabaya",
      summary:
        "Gerakan bersih pantai yang melibatkan 30–40 anggota tim sebagai respons atas laporan timbulan sampah Kementerian LHK 2023.",
      details:
        "Menjawab data nasional yang mencatat 17,4 juta ton sampah di Indonesia (18% di antaranya sampah plastik), ASPRA berkolaborasi dalam aksi pembersihan pesisir dan pengelolaan daur ulang plastik PET jangka panjang.",
      metricBadge: "30–40 Anggota Tim",
      photo: "/images/crops/csr-kenjeran.jpg",
    },
    {
      id: "hargo-dedali",
      title: "Bakti Sosial Natal di Panti Werdha Hargo Dedali",
      entity: "PT Asia Pramulia Tbk (ASPRA)",
      location: "Surabaya",
      summary:
        "Program kepedulian sosial berbagi kasih, kebersamaan, dan dukungan bagi para penghuni lanjut usia.",
      details:
        "Karyawan ASPRA mengunjungi Panti Werdha Hargo Dedali untuk merayakan Natal bersama para oma, opa, dan lansia yang tinggal di panti.",
      metricBadge: "Kepedulian Lansia",
      photo: "/images/crops/csr-hargo-dedali.jpg",
    },
    {
      id: "sola-gratia",
      title: "Bakti Sosial & Kunjungan Edukasi Panti Asuhan Sola Gratia",
      entity: "PT Asia Plastik",
      location: "Surabaya",
      summary:
        "Penyerahan donasi kebutuhan pokok serta kunjungan edukatif ke Transmart bersama anak-anak panti asuhan.",
      details:
        "Dirancang untuk menumbuhkan semangat belajar anak-anak dan menghadirkan kebahagiaan melalui bantuan kebutuhan dasar serta kegiatan edukasi interaktif.",
      metricBadge: "Anak & Pendidikan",
      photo: "/images/crops/csr-sola-gratia.jpg",
    },
    {
      id: "wonorejo-mangrove",
      title: "Konservasi Mangrove Sungai Wonorejo",
      entity: "PT Asia Pramulia Tbk (ASPRA)",
      location: "Pesisir Sungai Wonorejo, Surabaya",
      summary:
        "Penanaman 500 bibit mangrove sekaligus aksi bersih pantai guna melindungi keanekaragaman hayati pesisir.",
      details:
        "Mempertegas kepedulian lingkungan ASPRA dalam menjaga ekosistem pesisir, menekan polusi plastik, dan mendukung ketahanan ekologi setempat.",
      metricBadge: "500 Bibit Mangrove",
      photo: "/images/crops/csr-wonorejo.jpg",
    },
  ] as CsrInitiative[],

  customers: [
    "MS Glow Skincare",
    "Sinarmas Agribusiness & Food",
    "Petrokimia Kayaku",
    "Kelaya Hair Treatment",
    "Additon",
    "Wilmar",
    "PT Megasurya Mas",
    "PT Multi Sarana Indotani",
    "Greenfields",
    "Indana",
    "PT Indo Acidatama Tbk",
    "Kimia Farma",
    "PT Petrosida Gresik",
    "Tjiwi Kimia Paper Products",
    "AIM Biscuits",
    "PT Tunas Baru Lampung",
    "SIMP",
    "PIM Pharmaceuticals",
    "Nippon Paint",
    "PT HM Sampoerna Tbk",
    "Orang Tua (OT)",
    "Indofood",
    "Ron 88",
    "Cheers",
    "KemenkopUKM",
    "Rumah Kreatif BUMN",
    "Pacific Paint",
    "Dua Kelinci",
    "Konimex",
    "Faber-Castell",
    "Mako",
    "Asian Agri",
    "Jacobis",
    "ALP",
    "Realfood",
    "Serena",
    "Mikatasa",
  ],

  customersGridImage: "/images/crops/customers-grid.jpg",

  customerLogos: [
    { name: "MS Glow Skincare", image: "/images/customers/brand-01.jpg" },
    { name: "Sinarmas Agribusiness & Food", image: "/images/customers/brand-02.jpg" },
    { name: "Petrokimia Kayaku", image: "/images/customers/brand-03.jpg" },
    { name: "Kelaya Hair Treatment", image: "/images/customers/brand-04.jpg" },
    { name: "Additon", image: "/images/customers/brand-05.jpg" },
    { name: "Wilmar", image: "/images/customers/brand-06.jpg" },
    { name: "PT Megasurya Mas", image: "/images/customers/brand-07.jpg" },
    { name: "PT Multi Sarana Indotani", image: "/images/customers/brand-08.jpg" },
    { name: "Greenfields", image: "/images/customers/brand-09.jpg" },
    { name: "Indana", image: "/images/customers/brand-10.jpg" },
    { name: "PT Indo Acidatama Tbk", image: "/images/customers/brand-11.jpg" },
    { name: "Kimia Farma", image: "/images/customers/brand-12.jpg" },
    { name: "PT Petrosida Gresik", image: "/images/customers/brand-13.jpg" },
    { name: "Tjiwi Kimia Paper Products", image: "/images/customers/brand-14.jpg" },
    { name: "AIM Biscuits", image: "/images/customers/brand-15.jpg" },
    { name: "PT Tunas Baru Lampung", image: "/images/customers/brand-16.jpg" },
    { name: "SIMP", image: "/images/customers/brand-17.jpg" },
    { name: "PT Pomal Eka Mandiri", image: "/images/customers/brand-18.jpg" },
    { name: "MAK", image: "/images/customers/brand-19.jpg" },
    { name: "PIM Pharmaceuticals", image: "/images/customers/brand-20.jpg" },
    { name: "Nippon Paint", image: "/images/customers/brand-21.jpg" },
    { name: "PT HM Sampoerna Tbk", image: "/images/customers/brand-22.jpg" },
    { name: "Orang Tua (OT)", image: "/images/customers/brand-23.jpg" },
    { name: "Indofood", image: "/images/customers/brand-24.jpg" },
    { name: "Ron 88", image: "/images/customers/brand-25.jpg" },
    { name: "Cheers", image: "/images/customers/brand-26.jpg" },
    { name: "KemenkopUKM", image: "/images/customers/brand-27.jpg" },
    { name: "Rumah Kreatif BUMN", image: "/images/customers/brand-28.jpg" },
    { name: "Pacific Paint", image: "/images/customers/brand-29.jpg" },
    { name: "Dua Kelinci", image: "/images/customers/brand-30.jpg" },
    { name: "Mitra Industri Asia Group", image: "/images/customers/brand-31.jpg" },
    { name: "Konimex", image: "/images/customers/brand-32.jpg" },
    { name: "Faber-Castell", image: "/images/customers/brand-33.jpg" },
    { name: "Mako", image: "/images/customers/brand-34.jpg" },
    { name: "Asian Agri", image: "/images/customers/brand-35.jpg" },
    { name: "Jacobis", image: "/images/customers/brand-36.jpg" },
    { name: "ALP", image: "/images/customers/brand-37.jpg" },
    { name: "Realfood", image: "/images/customers/brand-38.jpg" },
    { name: "Serena", image: "/images/customers/brand-39.jpg" },
    { name: "Mikatasa", image: "/images/customers/brand-40.jpg" },
  ],

  certifications: [
    {
      id: "food-grade",
      name: "Sertifikasi Food Grade",
      issuer: "PT Lotte Chemical Titan Nusantara",
      holder: "Material Asia Group (Titanvene HD5403GA)",
      identifier: "QAT-4-REC-A-17016",
      scope:
        "Pernyataan kepatuhan terhadap regulasi kontak pangan: EU Regulation No. 10/2011, US FDA 21 CFR Part 177, dan BPOM RI HK.03.1.23.07.11.6664.",
      image: "/images/crops/cert-food-grade.jpg",
    },
    {
      id: "halal",
      name: "Sertifikasi Halal",
      issuer: "BPJPH Republik Indonesia / LPPOM MUI",
      holder: "CV. Asia",
      identifier: "ID00410000251901021",
      scope:
        "Sertifikat jaminan halal untuk produk kemasan plastik yang diproduksi di Jl. Rungkut Industri III No. 27A, Surabaya.",
      image: "/images/crops/cert-halal.jpg",
    },
    {
      id: "haccp",
      name: "Sertifikasi HACCP",
      issuer: "Global System International (GSI)",
      holder: "PT. Asia Pramulia",
      identifier: "ID-00079-21-11-2024-GSI",
      scope:
        "Hazard Analysis & Critical Control Points untuk manufaktur kemasan plastik pangan (penerimaan material, molding, injection, blowing, cutting, packing & pengiriman).",
      image: "/images/crops/cert-haccp.jpg",
    },
    {
      id: "iso9001",
      name: "Sertifikasi ISO 9001:2015",
      issuer: "SAI Global (Terakreditasi JAS-ANZ & KAN)",
      holder: "CV. Asia",
      identifier: "QEC22404",
      scope:
        "Sistem Manajemen Mutu untuk desain, pengembangan, dan manufaktur kemasan plastik (pertama kali tersertifikasi pada 23 Juni 2005).",
      image: "/images/crops/cert-iso9001.jpg",
    },
    {
      id: "tkdn",
      name: "Sertifikasi TKDN (48,51%)",
      issuer: "Kementerian Perindustrian RI",
      holder: "CV Asia",
      identifier: "4204/SJ-IND.8/E-TKDN/3/2025",
      scope:
        "Sertifikat Tingkat Komponen Dalam Negeri sebesar 48,51% untuk Botol PET Warna (100 ml – 500 ml), Kode HS 39233090, KBLI 22220.",
      image: "/images/crops/cert-tkdn.jpg",
    },
  ] as CertificationItem[],

  products: [
    {
      id: "pet-gallon",
      name: "Galon Air PET",
      category: "Galon & Minuman",
      material: "PET",
      entity: "CV Asia & PT Asia Pramulia Tbk",
      description:
        "Galon air mineral food-grade yang didukung ekspansi pabrik baru Gunung Gangsir 2024.",
      image: "/images/crops/prod-gallon.jpg",
    },
    {
      id: "pet-can-peach",
      name: "Kaleng & Botol Minuman PET",
      category: "Galon & Minuman",
      material: "PET",
      entity: "PT Asia Pramulia Tbk",
      description:
        "Kaleng dan botol PET sebening kristal untuk teh siap minum, jus, dan cold brew.",
      image: "/images/crops/prod-pet-can-peach.jpg",
    },
    {
      id: "pet-can-latte",
      name: "Kaleng PET Kopi & Latte Siap Minum",
      category: "Galon & Minuman",
      material: "PET",
      entity: "PT Asia Pramulia Tbk",
      description:
        "Kaleng minuman PET transparan dengan tutup seam-top khusus untuk kafe dan merek F&B.",
      image: "/images/crops/prod-pet-can-latte.jpg",
    },
    {
      id: "pet-americano",
      name: "Seri Botol Minuman PET Wide-Body",
      category: "Galon & Minuman",
      material: "PET",
      entity: "PT Bioplast Unggul",
      description:
        "Botol bening kokoh yang dirancang untuk rantai dingin dan display ritel minuman.",
      image: "/images/crops/prod-pet-americano.jpg",
    },
    {
      id: "pet-coffee-bottles",
      name: "Botol PET Kopi Spesialti & Sirup",
      category: "Galon & Minuman",
      material: "PET",
      entity: "PT Asia Pramulia Tbk",
      description:
        "Botol berdesain kustom untuk kopi spesialti, sirup karamel, dan konsentrat minuman.",
      image: "/images/crops/prod-pet-coffee-bottles.jpg",
    },
    {
      id: "pet-doger",
      name: "Botol Minuman Tradisional & Dessert",
      category: "Galon & Minuman",
      material: "PET",
      entity: "CV Asia",
      description:
        "Botol PET bersegel aman (tamper-evident) untuk susu, minuman buah, dan minuman ritel.",
      image: "/images/crops/prod-pet-doger.jpg",
    },
    {
      id: "soymilk-bottle",
      name: "Botol Minuman Kotak HDPE & PET",
      category: "Galon & Minuman",
      material: "HDPE / PET",
      entity: "PT Bioplast Unggul",
      description:
        "Botol ergonomis ringkas untuk susu kedelai, produk olahan susu, dan minuman kesehatan.",
      image: "/images/crops/prod-soymilk-bottle.jpg",
    },
    {
      id: "cooking-oil",
      name: "Botol PET Minyak Goreng",
      category: "Galon & Minuman",
      material: "PET",
      entity: "CV Asia",
      description:
        "Botol PET bergerigi dengan kejernihan tinggi untuk minyak goreng dan bahan pokok rumah tangga.",
      image: "/images/crops/prod-cooking-oil.jpg",
    },
    {
      id: "jerrycan-oil",
      name: "Jerigen Minyak Goreng Food-Grade",
      category: "Jerigen & Pail",
      material: "HDPE",
      entity: "CV Asia",
      description:
        "Jerigen HDPE translusen tugas berat untuk minyak goreng curah dan dapur industri F&B.",
      image: "/images/crops/prod-jerrycan-oil.jpg",
    },
    {
      id: "jerrycan-blue",
      name: "Jerigen Kimia Industri",
      category: "Jerigen & Pail",
      material: "HDPE",
      entity: "CV Asia",
      description:
        "Jerigen HDPE biru tahan bahan kimia dan dapat ditumpuk untuk cairan industri & agrokimia.",
      image: "/images/crops/prod-jerrycan-blue.jpg",
    },
    {
      id: "hdpe-jerrycans",
      name: "Seri Jerigen HDPE Beragam Ukuran",
      category: "Jerigen & Pail",
      material: "HDPE",
      entity: "CV Asia",
      description:
        "Jerigen HDPE standar mulai 1 L hingga 20 L+ dengan tutup merah bersegel aman.",
      image: "/images/crops/prod-hdpe-jerrycans.jpg",
    },
    {
      id: "paint-pail",
      name: "Pail Plastik Cat Tembok",
      category: "Jerigen & Pail",
      material: "PP / HDPE",
      entity: "CV Asia",
      description:
        "Pail plastik dengan tutup snap-lid diperkuat dan gagang untuk pelapis arsitektural dan cat.",
      image: "/images/crops/prod-paint-pail.jpg",
    },
    {
      id: "wall-paint-twin",
      name: "Seri Pail Industri & Pelapis",
      category: "Jerigen & Pail",
      material: "PP",
      entity: "PT Asia Pramulia Tbk",
      description:
        "Pail industri multi-kapasitas yang siap untuk branding IML/label serta penumpukan stabil.",
      image: "/images/crops/prod-wall-paint-twin.jpg",
    },
    {
      id: "blue-pail",
      name: "Pail Industri Biru Tugas Berat",
      category: "Jerigen & Pail",
      material: "HDPE / PP",
      entity: "CV Asia",
      description:
        "Pail biru tua tahan benturan untuk pelumas, bahan kimia, dan bahan pangan curah.",
      image: "/images/crops/prod-blue-pail.jpg",
    },
    {
      id: "pallet",
      name: "Palet Plastik Tugas Berat",
      category: "Logistik & Industri",
      material: "HDPE / PP",
      entity: "CV Asia",
      description:
        "Palet plastik injection-moulded siap forklift untuk pergudangan dan logistik ekspor.",
      image: "/images/crops/prod-pallet.jpg",
    },
    {
      id: "crab-basket",
      name: "Keranjang Industri, Kepiting & Kerang",
      category: "Logistik & Industri",
      material: "HDPE",
      entity: "CV Asia",
      description:
        "Krat berventilasi yang dapat ditumpuk untuk perikanan, pertanian, dan transportasi rantai dingin.",
      image: "/images/crops/prod-crab-basket.jpg",
    },
    {
      id: "road-barrier",
      name: "Pembatas Jalan Interlocking",
      category: "Keselamatan Jalan",
      material: "HDPE",
      entity: "CV Asia",
      description:
        "Pembatas jalan blow-moulded saling mengunci berdaya lihat tinggi untuk jalan raya dan proyek.",
      image: "/images/crops/prod-road-barrier.jpg",
    },
    {
      id: "traffic-cone",
      name: "Kerucut Lalu Lintas Reflektif",
      category: "Keselamatan Jalan",
      material: "HDPE / PVC",
      entity: "CV Asia",
      description:
        "Kerucut keselamatan dengan pemberat dasar dan kerah reflektif visibilitas tinggi.",
      image: "/images/crops/prod-traffic-cone.jpg",
    },
    {
      id: "spice-jars",
      name: "Toples Bumbu & Tabur Rempah",
      category: "Toples Makanan & Bumbu",
      material: "PET / PP",
      entity: "CV Asia",
      description:
        "Toples bumbu food-grade dengan tutup flip-top shaker untuk garam, merica, dan penyedap.",
      image: "/images/crops/prod-spice-jars.jpg",
    },
    {
      id: "clear-jars",
      name: "Toples Rempah Organik & Makanan Kering",
      category: "Toples Makanan & Bumbu",
      material: "PET",
      entity: "PT Asia Pramulia Tbk",
      description:
        "Toples PET bermulut lebar sebening kristal untuk rempah kering, kacang-kacangan, dan bumbu utuh.",
      image: "/images/crops/prod-clear-jars.jpg",
    },
    {
      id: "pet-jar-garlic",
      name: "Toples Bumbu Dapur Mulut Lebar",
      category: "Toples Makanan & Bumbu",
      material: "PET",
      entity: "PT Bioplast Unggul",
      description:
        "Toples PET kedap udara dengan tutup ulir bergerigi menjaga bumbu bubuk tetap segar dan kering.",
      image: "/images/crops/prod-pet-jar-garlic.jpg",
    },
    {
      id: "pet-cookies",
      name: "Toples PET Kue Kering & Konfeksioneri",
      category: "Toples Makanan & Bumbu",
      material: "PET",
      entity: "PT Asia Pramulia Tbk",
      description:
        "Toples PET sejernih kaca untuk biskuit, kue kering musiman, dan camilan.",
      image: "/images/crops/prod-pet-cookies.jpg",
    },
    {
      id: "pet-cylinder-jars",
      name: "Toples Silinder PET Modular",
      category: "Toples Makanan & Bumbu",
      material: "PET",
      entity: "PT Bioplast Unggul",
      description:
        "Toples silinder bertingkat dengan tutup ulir metalik untuk camilan dan bahan makanan kering.",
      image: "/images/crops/prod-pet-cylinder-jars.jpg",
    },
    {
      id: "spaghetti-jars",
      name: "Toples Tinggi Pasta & Bahan Kering",
      category: "Toples Makanan & Bumbu",
      material: "PET",
      entity: "PT Asia Pramulia Tbk",
      description:
        "Wadah PET tinggi food-contact yang ideal untuk pasta, biji kopi, dan biji-bijian.",
      image: "/images/crops/prod-spaghetti-jars.jpg",
    },
  ] as ProductItem[],

  contact: {
    company: "Asia Group",
    address: "Jalan Rungkut Industri III/52, Surabaya, Jawa Timur, Indonesia 60293",
    phone: "+6231 8415211",
    fax: "+6231 8415214",
    email: "cvasia88@gmail.com",
    website: "www.asiagroup.com",
    commitment:
      "Komitmen manajemen kami adalah terus meningkatkan mutu produk dan layanan.",
  },
};
