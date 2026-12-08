import {
  SCRAPED_ENTITY_PRODUCTS,
  type ProductCompanyKey,
} from "./entityScrapedProducts";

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
  fullParagraphs: string[];
  productList?: string[];
  highlights: string[];
  materialsOrFocus: string[];
  sectors: string[];
  logo: string;
  photo: string;
}

export type CsrCategory = "Lingkungan" | "Sosial";

export interface CsrInitiative {
  id: string;
  title: string;
  category?: CsrCategory;
  entity: string;
  location: string;
  summary: string;
  details: string;
  fullParagraphs?: string[];
  metricBadge: string;
  photo: string;
}

export interface CertificationItem {
  id: string;
  name: string;
  englishTitle?: string;
  issuer: string;
  holder: string;
  identifier: string;
  initialDate?: string;
  issuedDate?: string;
  validUntil?: string;
  address?: string;
  scope: string;
  highlights?: string[];
  image: string;
}

export type CustomerLogoSector =
  | "F&B & Konsumsi"
  | "Kosmetik & Farmasi"
  | "Kimia, Agrokimia & Cat"
  | "Manufaktur & Institusi";

export interface CustomerLogoItem {
  name: string;
  image: string;
  sector: CustomerLogoSector;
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

export type GalleryProductCategory =
  | "Kemasan Minuman & F&B"
  | "Toples & Kemasan Makanan"
  | "Industri, Kimia & Logistik"
  | "Infrastruktur & Keselamatan Jalan"
  | "Mesin Kemasan & Minuman"
  | "Biji Plastik (Virgin Resin)";

export interface GalleryProductItem {
  id: string;
  name: string;
  category: GalleryProductCategory;
  material: string;
  entity: string;
  companyKey?: ProductCompanyKey;
  description: string;
  image: string;
  imageFit?: "cover" | "contain";
  sourceUrl?: string;
}

export const ASIA_GROUP_DATA = {
  brand: {
    name: "Asia Group",
    tagline: "Perusahaan manufaktur plastik terkemuka bertaraf global.",
    logo: "/images/logo_perusahaan/asiagroup-header.png",
    heroBuilding: "/images/crops/hero-building.jpg",
    heritageStore: "/images/web/heritage-sidodadi-1962.jpg",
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
      "Asia Group adalah perusahaan manufaktur plastik terkemuka di Indonesia dengan pengalaman lebih dari 40 tahun. Berawal dari usaha keluarga yang didirikan pada tahun 1962 di Sidodadi, Surabaya, Asia Group telah berkembang menjadi nama tepercaya dalam menghadirkan solusi kemasan berkualitas tinggi bagi berbagai industri.",
      "Dengan fondasi kuat yang dibangun melalui puluhan tahun pengalaman dan kemajuan teknologi, Asia Group berfokus pada injection moulding dan blow moulding, memproduksi beragam produk kemasan plastik yang disesuaikan untuk sektor makanan dan minuman, kosmetik, serta perlengkapan rumah tangga.",
      "Seiring terus berkembangnya kebutuhan konsumen dan tren pasar, kami tetap berkomitmen pada inovasi, dengan secara konsisten meningkatkan kualitas produk dan keunggulan layanan. Kepuasan serta kepercayaan pelanggan menjadi landasan utama operasional kami.",
      "Selama bertahun-tahun, Asia Group telah menjalin kemitraan strategis dengan berbagai korporasi besar di seluruh Indonesia, membantu menghadirkan solusi kemasan yang tidak hanya fungsional, tetapi juga aman dan bertanggung jawab terhadap lingkungan.",
      "Bisnis kami juga telah berkembang melampaui batas Indonesia. Saat ini, produk kami menjangkau pelanggan di Malaysia, Filipina, India, Vietnam, Australia, Singapura, dan Afrika Selatan, yang membuktikan daya saing global kami dengan tetap menjaga standar tertinggi.",
      "Selain manufaktur plastik, Asia Group juga melakukan diversifikasi ke bisnis daur ulang dan perdagangan sebagai wujud komitmen terhadap pelestarian lingkungan serta penciptaan nilai industri, untuk menghadirkan pendekatan manufaktur modern yang lebih terintegrasi dan bertanggung jawab.",
    ],
  },

  founder: {
    name: "Alex Yoe",
    title: "Pendiri Asia Group",
    birth: "Surabaya, 21 Januari 1955",
    photo: "/images/foto/founder-alex-3-web.jpg",
    bio: "Bapak Alex Yoe lahir di Surabaya pada 21 Januari 1955. Tumbuh dalam keluarga dengan latar belakang industri manufaktur plastik membuatnya akrab dengan seluk-beluk bisnis ini sejak usia muda. Pada usia 20-an, beliau mulai merintis fasilitas manufaktur helm plastik sendiri yang sukses besar di pasaran. Hingga kini, semangat terbesar Bapak Alex adalah terus belajar dan mengadopsi teknologi manufaktur terbaru di industri plastik.",
    vision:
      "Terus mengejar pengetahuan dan inovasi yang didorong oleh rasa ingin tahu serta pertumbuhan yang berkelanjutan.",
    mission:
      "Memberi kembali secara tulus kepada masyarakat dan lingkungan melalui setiap tindakan untuk menghadirkan dampak positif, keberlanjutan, dan kontribusi nyata di seluruh aspek kehidupan.",
  },

  timeline: [
    {
      year: "1982",
      entity: "CV Asia",
      location: "Kawasan Industri SIER, Surabaya",
      description:
        "Pada tahun 1982, Asia Group membangun pabrik pertamanya, CV Asia, di Kawasan Industri SIER, Surabaya, di atas lahan seluas 4.600 meter persegi.",
      logo: "/images/logo_perusahaan/CV%20ASIA%202.png",
      category: "Manufaktur Plastik",
    },
    {
      year: "1985",
      entity: "CV Asia Maju",
      location: "Jawa Tengah",
      description:
        "Pada tahun 1985, bekerja sama dengan mitra bisnis, Asia Plastik berekspansi ke Jawa Tengah dengan mendirikan CV Asia Maju sebagai bagian dari pertumbuhan strategisnya.",
      logo: "/images/logo_perusahaan/cv-asia-maju.png",
      category: "Warisan",
    },
    {
      year: "1991",
      entity: "PT Asia Pramulia Tbk (ASPRA)",
      subtitle: "Sebelumnya PT Naralex",
      location: "Sidoarjo, Jawa Timur",
      description:
        "Untuk memenuhi meningkatnya kebutuhan kemasan plastik di Jawa Timur, Asia Group mendirikan PT Naralex di Sidoarjo pada tahun 1991, yang kemudian dikenal sebagai PT Asia Pramulia Tbk.",
      logo: "/images/logo_perusahaan/aspra.png",
      category: "Manufaktur Plastik",
    },
    {
      year: "2000",
      entity: "PT Bioplast Unggul",
      subtitle: "Sebelumnya Central Asia",
      location: "Pasar Kemis, Tangerang, Jawa Barat",
      description:
        "Pada tahun 2000, Asia Plastik melakukan ekspansi ke Jawa Barat dengan mendirikan pabrik Central Asia di Pasar Kemis, Tangerang, yang kini beroperasi dengan nama PT Bioplast Unggul.",
      logo: "/images/logo_perusahaan/bioplas%20(1).png",
      category: "Manufaktur Plastik",
    },
    {
      year: "2002",
      entity: "PT Sinergi Abadi Plastik (Siaplast)",
      subtitle: "Sebelumnya Himpunan Abadi",
      location: "Indonesia",
      description:
        "Didirikan pada tahun 2002 sebagai perusahaan trading bijih/resin plastik bernama Himpunan Abadi, yang kemudian pada tahun 2024 berganti nama menjadi PT Sinergi Abadi Plastik (Siaplast).",
      logo: "/images/logo_perusahaan/siaplast%20.png",
      category: "Perusahaan Dagang",
    },
    {
      year: "2009",
      entity: "PT Yoewono Jaya Mandiri (YJM)",
      location: "Surabaya, Indonesia",
      description:
        "Dikembangkan sebagai perusahaan perdagangan penyedia preform mold, yang kini telah berkembang menyediakan geosintetik, Prefabricated Vertical Drain (PVD), dan sistem draincell.",
      logo: "/images/logo_perusahaan/JYM%20BLUR.png",
      category: "Perusahaan Dagang",
    },
    {
      year: "2011",
      entity: "PT Asia Plastik",
      location: "Kawasan Industri SIER, Surabaya",
      description:
        "Pada tahun 2011, untuk meningkatkan kapasitas produksi, Asia Plastik melakukan ekspansi dengan mengakuisisi lahan tambahan seluas 1,25 hektare di Kawasan Industri SIER, Surabaya.",
      logo: "/images/logo_perusahaan/PT%20ASIA%20PLASTIK.png",
      category: "Manufaktur Plastik",
    },
    {
      year: "2015",
      entity: "PT Asia Plastik (Gunung Gangsir)",
      location: "Kawasan Industri Gunung Gangsir, Pasuruan",
      description:
        "Pada tahun 2015, Asia Plastik mengakuisisi lahan seluas 15 hektare di Kawasan Industri Gunung Gangsir, Pasuruan, untuk mendirikan pusat daur ulang plastik sebagai komitmen pelestarian lingkungan.",
      logo: "/images/logo_perusahaan/PT%20ASIA%20PLASTIK.png",
      category: "Daur Ulang",
    },
    {
      year: "2024",
      entity: "PT Jaya Inovatif Masindo (JIM)",
      location: "Indonesia",
      description:
        "PT Jaya Inovatif Masindo berfokus melayani kebutuhan mesin kemasan plastik, khususnya teknologi PET blow-molding.",
      logo: "/images/logo_perusahaan/JIM.png",
      category: "Perusahaan Dagang",
    },
  ] as TimelineMilestone[],

  businessCategories: [
    {
      name: "Manufaktur Plastik" as const,
      coverPhoto: "/images/web/pillar-manufacture.jpg",
      summary:
        "Fasilitas injection moulding dan blow moulding presisi di Jawa Timur dan Jawa Barat yang melayani pelaku UMKM hingga merek multinasional FMCG, kimia, dan kosmetik.",
      entities: ["CV Asia", "PT Asia Pramulia Tbk", "PT Bioplast Unggul"],
    },
    {
      name: "Daur Ulang" as const,
      coverPhoto: "/images/web/pillar-recycling.jpg",
      summary:
        "Pusat daur ulang plastik sirkular seluas 15 hektare di Gunung Gangsir, Pasuruan yang mengolah limbah plastik pascakonsumsi dan industri menjadi bahan baku siap pakai.",
      entities: ["PT Asia Plastik"],
    },
    {
      name: "Perusahaan Dagang" as const,
      coverPhoto: "/images/web/pillar-trading.jpg",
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
      location: "Kawasan Industri SIER, Surabaya (4.600 m² + ekspansi 1,25 ha pada 2011)",
      tagline: "Pabrik Perintis & Pemimpin Kemasan Lintas Sektor",
      summary:
        "Didirikan pada tahun 1982 di Kawasan Industri SIER Surabaya di atas lahan 4.600 m² dan diperluas 1,25 hektare pada 2011, CV Asia memproduksi perlengkapan logistik industri tugas berat, peralatan keselamatan lalu lintas, serta kemasan food-grade.",
      fullParagraphs: [
        "Pada tahun 1982, Asia Group mendirikan pabrik pertamanya, CV Asia, di Kawasan Industri SIER, Surabaya, di atas lahan seluas 4.600 meter persegi. CV Asia berfokus pada manufaktur plastik dan telah berkembang menjadi salah satu pemain utama di industri ini.",
        "Perusahaan ini memproduksi beragam produk plastik, mulai dari palet plastik, keranjang industri, foldable boxes, traffic cones, traffic blocks, botol plastik PET (untuk minuman, minyak goreng, pupuk, dan kosmetik), toples bumbu, galon plastik PET, jerigen plastik, botol plastik HDPE, kaleng plastik, ember (pails), float balls, crab baskets, hingga shell baskets.",
        "Pada tahun 2011, untuk meningkatkan kapasitas produksi, CV Asia memperluas fasilitasnya dengan mengakuisisi lahan tambahan seluas 1,25 hektare di Kawasan Industri SIER, Surabaya, guna memenuhi permintaan pasar yang terus bertumbuh.",
        "Melalui keahlian puluhan tahun dan komitmen pada kualitas, CV Asia terus menghadirkan produk bermutu tinggi bagi sektor makanan dan minuman, bahan kimia, dan kosmetik, dengan investasi berkelanjutan pada inovasi, keberlanjutan, serta kepuasan pelanggan.",
      ],
      productList: [
        "Palet Plastik",
        "Keranjang Industri",
        "Foldable Boxes",
        "Traffic Cones",
        "Traffic Blocks",
        "Botol PET (Minuman, Minyak Goreng, Pupuk, Kosmetik)",
        "Toples Bumbu",
        "Galon PET",
        "Jerigen Plastik",
        "Botol HDPE",
        "Kaleng Plastik",
        "Ember (Pails)",
        "Float Balls",
        "Crab Baskets",
        "Shell Baskets",
      ],
      highlights: [
        "Berdiri 1982 di Kawasan Industri SIER, Surabaya (4.600 m²)",
        "Ekspansi fasilitas +1,25 hektare di SIER pada tahun 2011",
        "Lini lengkap logistik industri, keselamatan jalan & kemasan F&B",
        "Melayani sektor makanan & minuman, kimia, kosmetik & perikanan",
      ],
      materialsOrFocus: ["PET", "HDPE", "Injection Moulding", "Blow Moulding"],
      sectors: ["Makanan & Minuman", "Bahan Kimia", "Kosmetik", "Logistik & Perikanan"],
      logo: "/images/logo_perusahaan/CV%20ASIA%202.png",
      photo: "/images/crops/div-cv-asia.jpg",
    },
    {
      id: "pt-asia-pramulia",
      name: "PT Asia Pramulia Tbk",
      shortName: "ASPRA",
      established: "1991",
      category: "Manufaktur Plastik",
      location: "Sidoarjo & Gunung Gangsir, Pasuruan (Fasilitas Galon PET 2024)",
      tagline: "Kemasan Standar & Custom untuk UMKM hingga Industri Besar",
      summary:
        "Didirikan pada 1991 sebagai PT Naralex di Sidoarjo, PT Asia Pramulia Tbk (ASPRA) memproduksi kemasan PET, HDPE, dan PP standar maupun custom, serta membuka fasilitas baru di Gunung Gangsir pada 2024 khusus untuk bisnis galon air PET.",
      fullParagraphs: [
        "Pada tahun 1991, Asia Group mendirikan PT Naralex di Sidoarjo, Jawa Timur, untuk memenuhi meningkatnya kebutuhan kemasan plastik di kawasan tersebut. Perusahaan yang kini dikenal sebagai PT Asia Pramulia Tbk (ASPRA) berfokus menyediakan solusi kemasan bagi berbagai skala usaha, mulai dari UMKM hingga industri besar.",
        "PT Asia Pramulia Tbk memproduksi kemasan plastik berbahan PET, HDPE, dan PP berupa botol, wadah, serta berbagai item kemasan lain untuk sektor makanan & minuman, kosmetik, dan bahan kimia, dengan pilihan produk standar maupun custom sesuai kebutuhan pelanggan.",
        "Dengan komitmen pada inovasi, kualitas, dan keberlanjutan, fasilitas produksi modern ASPRA memastikan setiap produk memenuhi standar mutu tertinggi guna memperkuat citra merek klien melalui kemasan yang efisien dan andal.",
        "Pada tahun 2024, PT Asia Pramulia Tbk memulai fasilitas pabrik baru di Gunung Gangsir, Pasuruan sebagai dedikasi untuk mengembangkan bisnis galon air PET guna menjawab pesatnya kebutuhan industri air minum di kawasan sekitar.",
      ],
      productList: [
        "Botol PET, HDPE & PP",
        "Toples & Wadah Kemasan",
        "Kemasan Standar (Catalog)",
        "Kemasan Custom (Desain Khusus)",
        "Galon Air PET (Pabrik Gunung Gangsir 2024)",
      ],
      highlights: [
        "Berdiri 1991 di Sidoarjo dengan nama awal PT Naralex",
        "Fasilitas baru Gunung Gangsir (2024) khusus galon air PET",
        "Opsi kemasan standar & custom berbahan PET, HDPE, dan PP",
        "Melayani UMKM hingga korporasi besar (F&B, kosmetik & kimia)",
      ],
      materialsOrFocus: ["PET", "HDPE", "PP", "Standar & Custom"],
      sectors: ["Makanan & Minuman", "Air Minum", "Kosmetik", "Bahan Kimia"],
      logo: "/images/logo_perusahaan/aspra.png",
      photo: "/images/crops/div-aspra.jpg",
    },
    {
      id: "pt-bioplast-unggul",
      name: "PT Bioplast Unggul",
      shortName: "Bioplast",
      established: "2000",
      category: "Manufaktur Plastik",
      location: "Pasar Kemis, Tangerang, Jawa Barat",
      tagline: "Pusat Manufaktur Jawa Barat untuk Pasar Indonesia Bagian Barat",
      summary:
        "Berdiri tahun 2000 (awalnya bernama Central Asia) di Pasar Kemis, Tangerang, PT Bioplast Unggul memproduksi kemasan plastik PET, HDPE, dan PP (standar & custom) untuk melayani pasar Jawa Barat dan sekitarnya.",
      fullParagraphs: [
        "Pada tahun 2000, Asia Group memperluas operasinya ke Jawa Barat dengan mendirikan pabrik manufaktur ketiga, Central Asia, di Pasar Kemis, Tangerang. Pabrik ini kini beroperasi dengan nama PT Bioplast Unggul.",
        "PT Bioplast Unggul berfokus pada manufaktur kemasan plastik dengan menyediakan solusi kemasan yang andal bagi pelaku usaha kecil dan menengah (UMKM) maupun industri skala besar.",
        "Pabrik ini memproduksi beragam kemasan plastik berbahan PET, HDPE, dan PP berkualitas tinggi untuk sektor makanan dan minuman, kosmetik, bahan kimia, dan lainnya, yang tersedia dalam opsi kemasan standar maupun custom.",
        "Sebagai bagian integral dari Asia Group, lokasi strategis PT Bioplast Unggul di Jawa Barat semakin memperkuat posisi grup di pasar regional dan memperluas jangkauan layanan pelanggan di wilayah barat Indonesia.",
      ],
      productList: [
        "Botol & Toples PET",
        "Wadah Kemasan HDPE & PP",
        "Kemasan Standar",
        "Kemasan Custom",
      ],
      highlights: [
        "Berdiri tahun 2000 (awalnya Central Asia) di Pasar Kemis, Tangerang",
        "Pabrik manufaktur strategis melayani Jawa Barat dan sekitarnya",
        "Kemasan PET, HDPE, dan PP tersedia dalam pilihan standar & custom",
        "Mendukung kebutuhan UMKM hingga perusahaan industri berskala besar",
      ],
      materialsOrFocus: ["PET", "HDPE", "PP", "Standar & Custom"],
      sectors: ["Makanan & Minuman", "Kosmetik", "Bahan Kimia"],
      logo: "/images/logo_perusahaan/bioplas%20(1).png",
      photo: "/images/crops/div-bioplast.jpg",
    },
    {
      id: "pt-asia-plastik",
      name: "PT Asia Plastik",
      shortName: "Asia Plastik Daur Ulang",
      established: "2015",
      category: "Daur Ulang",
      location: "Gunung Gangsir, Pasuruan (15 Hektare)",
      tagline: "Pusat Pengolahan & Daur Ulang Plastik Sirkular Seluas 15 Hektare",
      summary:
        "Berdiri pada 2015 di atas lahan 15 hektare di Gunung Gangsir, Pasuruan, PT Asia Plastik mengolah limbah plastik pascakonsumsi dan industri (PET, HDPE, PP) menjadi bahan baku daur ulang berkualitas untuk kebutuhan internal grup maupun produsen plastik dalam dan luar negeri.",
      fullParagraphs: [
        "Pada tahun 2015, Asia Group memperluas inisiatif keberlanjutan lingkungannya dengan mengakuisisi lahan seluas 15 hektare di Kawasan Industri Gunung Gangsir, Pasuruan.",
        "Pengembangan tersebut menandai berdirinya fasilitas pengolahan dan daur ulang limbah plastik PT Asia Plastik. Sebagai wujud komitmen terhadap ekonomi sirkular, PT Asia Plastik berfokus mengolah limbah plastik pascakonsumsi dan industri menjadi material daur ulang bermutu tinggi, khususnya jenis PET, HDPE, dan PP, untuk kebutuhan internal grup maupun produsen plastik di dalam dan luar negeri.",
        "Di tengah meningkatnya kesadaran global akan isu limbah plastik, PT Asia Plastik memegang peran penting dalam rantai pasok terintegrasi Asia Group, karena tidak hanya memenuhi kebutuhan bahan baku internal, tetapi juga mengurangi sampah TPA serta menjaga kelestarian sumber daya.",
      ],
      productList: [
        "Bahan Baku Daur Ulang PET",
        "Bahan Baku Daur Ulang HDPE",
        "Bahan Baku Daur Ulang PP",
        "Pengolahan Limbah Pascakonsumsi & Industri",
      ],
      highlights: [
        "Mengolah limbah PET, HDPE, dan PP menjadi bahan baku daur ulang bermutu tinggi",
        "Mendukung rantai pasok tertutup (closed-loop) terintegrasi Asia Group",
        "Memasok material daur ulang ke produsen plastik di Indonesia dan mancanegara",
        "Mengurangi timbulan sampah TPA dan menghemat sumber daya alam primer",
      ],
      materialsOrFocus: ["Daur Ulang PET", "Daur Ulang HDPE", "Daur Ulang PP", "Ekonomi Sirkular"],
      sectors: ["Rantai Pasok Sirkular", "Produsen Domestik & Ekspor"],
      logo: "/images/logo_perusahaan/PT%20ASIA%20PLASTIK.png",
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
      fullParagraphs: [
        "PT Yoewono Jaya Mandiri (YJM) adalah perusahaan perdagangan dan manufaktur yang berfokus pada material geosintetik, sekaligus produsen mandiri Prefabricated Vertical Drains (PVD) dan sistem draincell. Berbasis di Surabaya, perusahaan ini menyediakan produk dan layanan berkualitas bagi proyek teknik sipil, konstruksi, dan infrastruktur di seluruh Indonesia.",
        "Fokus utama YJM terletak pada penyediaan material geosintetik mutakhir untuk stabilisasi tanah, pengendalian erosi, drainase, dan perkuatan struktur, dengan produksi mandiri PVD dan draincell yang banyak diaplikasikan pada reklamasi lahan, konstruksi jalan, dan perbaikan fondasi.",
        "Dengan tim ahli yang berdedikasi dan portofolio proyek nasional yang kuat, YJM berkomitmen menghadirkan solusi ramah lingkungan dan andal secara teknis demi membangun infrastruktur yang lebih aman, kuat, dan berkelanjutan.",
      ],
      productList: [
        "Material Geosintetik",
        "Prefabricated Vertical Drains (PVD) (In-House)",
        "Sistem Draincell (In-House)",
        "Stabilisasi Tanah & Pengendalian Erosi",
        "Reklamasi Lahan, Jalan & Perbaikan Fondasi",
      ],
      highlights: [
        "Produksi mandiri Prefabricated Vertical Drains (PVD) dan sistem draincell",
        "Solusi geosintetik untuk stabilisasi tanah, pengendalian erosi, dan drainase",
        "Perkuatan struktur untuk proyek reklamasi lahan, konstruksi jalan, dan fondasi",
        "Portofolio proyek teknik sipil dan infrastruktur di seluruh Indonesia",
      ],
      materialsOrFocus: ["Geosintetik", "PVD", "Sistem Draincell", "Preform Mold"],
      sectors: ["Teknik Sipil", "Konstruksi", "Infrastruktur & Reklamasi"],
      logo: "/images/logo_perusahaan/JYM%20BLUR.png",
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
      fullParagraphs: [
        "PT Jaya Inovatif Masindo (JIM) adalah perusahaan yang berfokus pada penyediaan mesin produksi kemasan plastik dengan spesialisasi utama pada teknologi PET blow-molding. Didukung hampir 40 tahun pengalaman industri grup, JIM berkomitmen menghadirkan solusi inovatif bagi kebutuhan pelanggan yang terus berkembang.",
        "JIM menyediakan mesin berperforma tinggi yang dirancang untuk meningkatkan efisiensi, menjaga konsistensi produk, dan mendukung skalabilitas bisnis di berbagai ukuran usaha, didampingi tim ahli mulai dari pemilihan mesin, instalasi, hingga layanan purna jual dan dukungan teknis.",
      ],
      productList: [
        "Mesin PET Blow-Molding",
        "Mesin Produksi Kemasan Plastik",
        "Konsultasi Pemilihan Mesin",
        "Instalasi & Layanan Purnajual",
      ],
      highlights: [
        "Mesin PET blow-molding yang dirancang untuk efisiensi dan konsistensi produk",
        "Pendampingan menyeluruh mulai dari pemilihan mesin hingga instalasi",
        "Tim layanan purna jual dan dukungan teknis yang berdedikasi",
        "Solusi mesin terukur untuk skala UMKM hingga pabrik industri",
      ],
      materialsOrFocus: ["PET Blow-Molding", "Mesin Kemasan", "Layanan Purna Jual"],
      sectors: ["Produsen Kemasan Plastik", "Pabrik Pembotolan & Minuman"],
      logo: "/images/logo_perusahaan/JIM.png",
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
      fullParagraphs: [
        "Didirikan pada tahun 2002, PT Sinergi Abadi Plastik (dikenal sebagai Siaplast, sebelumnya bernama Himpunan Abadi) adalah distributor tepercaya bijih/resin plastik berkualitas tinggi yang dipasok langsung dari produsen lokal dan internasional terkemuka.",
        "Siaplast menyediakan pilihan polimer lengkap, meliputi PE, PP, PET, HDPE, LDPE, LLDPE, dan ABS, yang kompatibel dengan berbagai metode manufaktur seperti injection molding, blow molding, ekstrusi, thermoforming, dan compression molding untuk wadah makanan, kemasan industri, perlengkapan rumah tangga, otomotif, furnitur, dan mainan.",
        "Telah melayani lebih dari 500 pelanggan B2B selama lebih dari 20 tahun, Siaplast menawarkan harga grosir yang kompetitif serta opsi pembayaran yang fleksibel sesuai kebutuhan bisnis mitra industri (siaplast.id).",
      ],
      productList: [
        "Resin PE & PP",
        "Resin PET & HDPE",
        "Resin LDPE, LLDPE & ABS",
        "Injection & Blow Molding",
        "Extrusion, Thermoforming & Compression Molding",
      ],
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
      logo: "/images/logo_perusahaan/siaplast%20.png",
      photo: "/images/crops/div-siaplast.jpg",
    },
  ] as Subsidiary[],

  csrInitiatives: [
    {
      id: "kenjeran-cleanup",
      title: "Lingkungan – Bersih Pantai Kenjeran",
      category: "Lingkungan",
      entity: "PT Asia Pramulia Tbk (ASPRA)",
      location: "Pesisir Pantai Kenjeran, Surabaya",
      summary:
        "Kegiatan aksi bersih pantai oleh PT Asia Pramulia (ASPRA) dengan melibatkan 30–40 anggota tim untuk mengurangi dampak sampah plastik pesisir.",
      details:
        "Menjawab laporan KLHK 2023 mengenai 17,4 juta ton timbulan sampah nasional (18% sampah plastik), 30–40 anggota tim ASPRA turun membersihkan pesisir Kenjeran serta mendorong kolaborasi daur ulang plastik PET jangka panjang.",
      fullParagraphs: [
        "PT Asia Pramulia Tbk (ASPRA) menyelenggarakan aksi bersih pantai di Pantai Kenjeran, Surabaya sebagai respons nyata atas laporan Kementerian Lingkungan Hidup dan Kehutanan (KLHK) tahun 2023 yang mencatat 17,4 juta ton timbulan sampah di Indonesia, dengan 18% di antaranya berupa sampah plastik.",
        "Berbekal komitmen keberlanjutan sejak tahun 1991, kegiatan ini melibatkan 30–40 anggota tim ASPRA yang turun langsung mengumpulkan dan memilah sampah pesisir. Ke depan, ASPRA juga berkolaborasi aktif dalam daur ulang plastik PET demi menghadirkan dampak lingkungan positif jangka panjang.",
      ],
      metricBadge: "30–40 Anggota Tim",
      photo: "/images/web/csr-kenjeran-hd.jpg",
    },
    {
      id: "wonorejo-mangrove",
      title: "Lingkungan – Konservasi Mangrove Wonorejo",
      category: "Lingkungan",
      entity: "PT Asia Pramulia Tbk (ASPRA)",
      location: "Pesisir Sungai Wonorejo, Surabaya",
      summary:
        "Penanaman 500 bibit mangrove dan pembersihan pantai di pesisir Sungai Wonorejo, Surabaya oleh PT Asia Pramulia (ASPRA).",
      details:
        "ASPRA menegaskan komitmen kelestarian lingkungan lewat penanaman 500 bibit mangrove dan bersih pantai di pesisir Sungai Wonorejo guna melindungi ekosistem pesisir dan keanekaragaman hayati lokal.",
      fullParagraphs: [
        "PT Asia Pramulia Tbk (ASPRA) mempertegas komitmen lingkungannya melalui program CSR yang berfokus pada pelestarian kawasan mangrove di pesisir Surabaya.",
        "Di kawasan pesisir Sungai Wonorejo, Surabaya, tim ASPRA menanam 500 bibit mangrove sekaligus melakukan kegiatan pembersihan pantai secara menyeluruh.",
        "Upaya ini dirancang untuk melindungi ekosistem pesisir, menekan pencemaran plastik, serta menjaga keanekaragaman hayati setempat sehingga memberikan manfaat sosial, lingkungan, dan ekonomi yang berkelanjutan bagi masyarakat dan perusahaan.",
      ],
      metricBadge: "500 Bibit Mangrove",
      photo: "/images/web/csr-wonorejo-hd.jpg",
    },
    {
      id: "hargo-dedali",
      title: "Sosial – Bakti Sosial Natal",
      category: "Sosial",
      entity: "PT Asia Pramulia Tbk (ASPRA)",
      location: "Panti Werdha Hargo Dedali, Surabaya",
      summary:
        "Kunjungan dan berbagi kasih bersama para lansia di Panti Werdha Hargo Dedali, Surabaya oleh karyawan PT Asia Pramulia (ASPRA).",
      details:
        "Dalam suasana perayaan Natal, karyawan ASPRA mengunjungi Panti Werdha Hargo Dedali untuk berbagi kasih, perhatian, dan kehangatan bersama para bapak, ibu, oma, serta opa yang tinggal di panti tersebut.",
      fullParagraphs: [
        "Dalam perayaan Natal, karyawan PT Asia Pramulia Tbk (ASPRA) menyelenggarakan bakti sosial di Panti Werdha Hargo Dedali, sebuah panti lansia di Surabaya.",
        "Kegiatan bertajuk 'Let's Share, Sharing is Caring' ini bertujuan untuk berbagi kasih, sukacita, dan perhatian tulus bersama para bapak, ibu, oma, serta opa yang menghuni panti.",
        "Inisiatif ini mencerminkan komitmen ASPRA dalam membina hubungan yang bermakna dengan masyarakat serta menumbuhkan semangat kepedulian dan kebersamaan.",
      ],
      metricBadge: "Panti Werdha Hargo Dedali",
      photo: "/images/crops/csr-hargo-dedali.jpg",
    },
    {
      id: "sola-gratia",
      title: "Sosial – Kunjungan Panti Asuhan",
      category: "Sosial",
      entity: "PT Asia Plastik",
      location: "Panti Asuhan Sola Gratia & Transmart, Surabaya",
      summary:
        "Bakti sosial Asia Plastik di Panti Asuhan Sola Gratia berupa donasi kebutuhan pokok serta kegiatan edukatif dan hiburan di Transmart.",
      details:
        "PT Asia Plastik berbagi keceriaan bersama anak-anak Panti Asuhan Sola Gratia melalui bantuan kebutuhan dasar serta kunjungan edukatif dan rekreasi yang menyenangkan ke Transmart.",
      fullParagraphs: [
        "PT Asia Plastik menggelar acara bakti sosial bersama anak-anak di Panti Asuhan Sola Gratia guna berbagi keceriaan dan dukungan moral bagi generasi muda yang membutuhkan.",
        "Rangkaian kegiatan meliputi penyerahan donasi kebutuhan pokok serta kunjungan menyenangkan ke Transmart yang diisi berbagai aktivitas edukatif dan hiburan interaktif.",
        "Asia Plastik berharap program ini dapat menumbuhkan semangat belajar anak-anak serta terus menghadirkan dampak positif jangka panjang bagi masyarakat sekitar.",
      ],
      metricBadge: "Sola Gratia & Transmart",
      photo: "/images/crops/csr-sola-gratia.jpg",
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
    "PT Pomal Beka Mandiri",
    "MAK",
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
    "Purbasari",
    "Konimex",
    "Faber-Castell",
    "Mako",
    "Asian Agri",
    "Jacobis",
    "ALP Petro Industry",
    "Realfood",
    "Serena",
    "Mikatasa",
    "PT Warnatama Cemerlang",
    "PT Bina Karya Prima (BKP)",
    "Welco",
    "Danone AQUA",
    "Nirmana Media",
    "CNI",
    "Kacang Poetri Bali",
    "Best",
    "Bumifood",
    "Club",
    "Wong Coco",
    "AQUASE",
    "Cleo",
    "AKE",
    "Sika",
    "Solaria",
    "Propan",
    "Jordan Bakery",
    "SANBE",
    "Kino",
    "Prestone",
    "BITAL",
    "Oma Elly",
    "TOA Paint",
    "KALBE",
    "J.CO",
    "IFF",
  ],

  customersGridImage: "/images/crops/customers-grid.jpg",

  customerLogos: [
    {
      name: "MS Glow Skincare",
      image: "/images/logo/ms-glow.webp",
      sector: "Kosmetik & Farmasi",
    },
    {
      name: "Sinarmas Agribusiness & Food",
      image: "/images/logo/sinarmas.webp",
      sector: "F&B & Konsumsi",
    },
    {
      name: "Petrokimia Kayaku",
      image: "/images/logo/petrokimia.webp",
      sector: "Kimia, Agrokimia & Cat",
    },
    {
      name: "Kelaya Hair Treatment",
      image: "/images/logo/kelaya.webp",
      sector: "Kosmetik & Farmasi",
    },
    {
      name: "Additon",
      image: "/images/logo/additon.webp",
      sector: "Kimia, Agrokimia & Cat",
    },
    {
      name: "Wilmar",
      image: "/images/logo/wilmar.webp",
      sector: "F&B & Konsumsi",
    },
    {
      name: "PT Megasurya Mas",
      image: "/images/logo/megasurya.webp",
      sector: "F&B & Konsumsi",
    },
    {
      name: "PT Multi Sarana Indotani",
      image: "/images/logo/multi-sarana.webp",
      sector: "Kimia, Agrokimia & Cat",
    },
    {
      name: "Greenfields",
      image: "/images/logo/greenfields.webp",
      sector: "F&B & Konsumsi",
    },
    {
      name: "Indana",
      image: "/images/logo/indana.webp",
      sector: "Kimia, Agrokimia & Cat",
    },
    {
      name: "PT Indo Acidatama Tbk",
      image: "/images/logo/indo-acidatama.webp",
      sector: "Kimia, Agrokimia & Cat",
    },
    {
      name: "Kimia Farma",
      image: "/images/logo/kimia-farma.webp",
      sector: "Kosmetik & Farmasi",
    },
    {
      name: "PT Petrosida Gresik",
      image: "/images/logo/petrosida.webp",
      sector: "Kimia, Agrokimia & Cat",
    },
    {
      name: "Tjiwi Kimia Paper Products",
      image: "/images/logo/twijikimia.webp",
      sector: "Manufaktur & Institusi",
    },
    {
      name: "AIM Biscuits",
      image: "/images/logo/aim-biscuits.webp",
      sector: "F&B & Konsumsi",
    },
    {
      name: "PT Tunas Baru Lampung",
      image: "/images/logo/tunasbaru.webp",
      sector: "F&B & Konsumsi",
    },
    {
      name: "SIMP",
      image: "/images/logo/simp.webp",
      sector: "F&B & Konsumsi",
    },
    {
      name: "PT Pomal Beka Mandiri",
      image: "/images/logo/pomal.webp",
      sector: "Manufaktur & Institusi",
    },
    {
      name: "MAK",
      image: "/images/logo/mak.webp",
      sector: "Manufaktur & Institusi",
    },
    {
      name: "PIM Pharmaceuticals",
      image: "/images/logo/pim.webp",
      sector: "Kosmetik & Farmasi",
    },
    {
      name: "Nippon Paint",
      image: "/images/logo/nippon-paint.webp",
      sector: "Kimia, Agrokimia & Cat",
    },
    {
      name: "PT HM Sampoerna Tbk",
      image: "/images/logo/sampoerna.webp",
      sector: "Manufaktur & Institusi",
    },
    {
      name: "Orang Tua (OT)",
      image: "/images/logo/ot.webp",
      sector: "F&B & Konsumsi",
    },
    {
      name: "Indofood",
      image: "/images/logo/indofood.webp",
      sector: "F&B & Konsumsi",
    },
    {
      name: "Ron 88",
      image: "/images/logo/ron88.webp",
      sector: "F&B & Konsumsi",
    },
    {
      name: "Cheers",
      image: "/images/logo/cheers.webp",
      sector: "F&B & Konsumsi",
    },
    {
      name: "KemenkopUKM",
      image: "/images/logo/kemenkopukm.webp",
      sector: "Manufaktur & Institusi",
    },
    {
      name: "Rumah Kreatif BUMN",
      image: "/images/logo/rumah-bumn.webp",
      sector: "Manufaktur & Institusi",
    },
    {
      name: "Pacific Paint",
      image: "/images/logo/pacific-paint.webp",
      sector: "Kimia, Agrokimia & Cat",
    },
    {
      name: "Dua Kelinci",
      image: "/images/logo/dua-kelinci.webp",
      sector: "F&B & Konsumsi",
    },
    {
      name: "Purbasari",
      image: "/images/logo/purbasari.webp",
      sector: "Kosmetik & Farmasi",
    },
    {
      name: "Konimex",
      image: "/images/logo/konimex.webp",
      sector: "Kosmetik & Farmasi",
    },
    {
      name: "Faber-Castell",
      image: "/images/logo/faber-castell.webp",
      sector: "Manufaktur & Institusi",
    },
    {
      name: "Mako",
      image: "/images/logo/mako.webp",
      sector: "F&B & Konsumsi",
    },
    {
      name: "Asian Agri",
      image: "/images/logo/asian-agri.webp",
      sector: "F&B & Konsumsi",
    },
    {
      name: "Jacobis",
      image: "/images/logo/jacobis.webp",
      sector: "Manufaktur & Institusi",
    },
    {
      name: "ALP Petro Industry",
      image: "/images/logo/alp-petro.webp",
      sector: "Kimia, Agrokimia & Cat",
    },
    {
      name: "Realfood",
      image: "/images/logo/realfood.webp",
      sector: "F&B & Konsumsi",
    },
    {
      name: "Serena",
      image: "/images/logo/serena.webp",
      sector: "F&B & Konsumsi",
    },
    {
      name: "Mikatasa",
      image: "/images/logo/mikatasa.webp",
      sector: "Kimia, Agrokimia & Cat",
    },
    {
      name: "PT Warnatama Cemerlang",
      image: "/images/logo/warnatama.webp",
      sector: "Kimia, Agrokimia & Cat",
    },
    {
      name: "PT Bina Karya Prima (BKP)",
      image: "/images/logo/bkp.webp",
      sector: "F&B & Konsumsi",
    },
    {
      name: "Welco",
      image: "/images/logo/welco.webp",
      sector: "F&B & Konsumsi",
    },
    {
      name: "Danone AQUA",
      image: "/images/logo/aqua.webp",
      sector: "F&B & Konsumsi",
    },
    {
      name: "Nirmana Media",
      image: "/images/logo/nirmana-media.webp",
      sector: "Manufaktur & Institusi",
    },
    {
      name: "CNI",
      image: "/images/logo/cni.webp",
      sector: "F&B & Konsumsi",
    },
    {
      name: "Kacang Poetri Bali",
      image: "/images/logo/poetri-bali.webp",
      sector: "F&B & Konsumsi",
    },
    {
      name: "Best",
      image: "/images/logo/best.webp",
      sector: "F&B & Konsumsi",
    },
    {
      name: "Bumifood",
      image: "/images/logo/bumifood.webp",
      sector: "F&B & Konsumsi",
    },
    {
      name: "Club",
      image: "/images/logo/club.webp",
      sector: "F&B & Konsumsi",
    },
    {
      name: "Wong Coco",
      image: "/images/logo/wong-coco.webp",
      sector: "F&B & Konsumsi",
    },
    {
      name: "AQUASE",
      image: "/images/logo/aquase.webp",
      sector: "F&B & Konsumsi",
    },
    {
      name: "Cleo",
      image: "/images/logo/cleo.webp",
      sector: "F&B & Konsumsi",
    },
    {
      name: "AKE",
      image: "/images/logo/ake.webp",
      sector: "F&B & Konsumsi",
    },
    {
      name: "Sika",
      image: "/images/logo/sika.webp",
      sector: "Kimia, Agrokimia & Cat",
    },
    {
      name: "Solaria",
      image: "/images/logo/solaria.webp",
      sector: "F&B & Konsumsi",
    },
    {
      name: "Propan",
      image: "/images/logo/propan.webp",
      sector: "Kimia, Agrokimia & Cat",
    },
    {
      name: "Jordan Bakery",
      image: "/images/logo/jordan-bakery.webp",
      sector: "F&B & Konsumsi",
    },
    {
      name: "SANBE",
      image: "/images/logo/sanbe.webp",
      sector: "Kosmetik & Farmasi",
    },
    {
      name: "Kino",
      image: "/images/logo/kino.webp",
      sector: "F&B & Konsumsi",
    },
    {
      name: "Prestone",
      image: "/images/logo/prestone.webp",
      sector: "Kimia, Agrokimia & Cat",
    },
    {
      name: "BITAL",
      image: "/images/logo/bital.webp",
      sector: "Kimia, Agrokimia & Cat",
    },
    {
      name: "Oma Elly",
      image: "/images/logo/oma-elly.webp",
      sector: "F&B & Konsumsi",
    },
    {
      name: "TOA Paint",
      image: "/images/logo/toa-paint.webp",
      sector: "Kimia, Agrokimia & Cat",
    },
    {
      name: "KALBE",
      image: "/images/logo/kalbe.webp",
      sector: "Kosmetik & Farmasi",
    },
    {
      name: "J.CO",
      image: "/images/logo/jco.webp",
      sector: "F&B & Konsumsi",
    },
    {
      name: "IFF",
      image: "/images/logo/iff.webp",
      sector: "Kimia, Agrokimia & Cat",
    },
  ] as CustomerLogoItem[],

  certifications: [
    {
      id: "food-grade",
      name: "Sertifikasi Food Grade",
      englishTitle: "Food Grade Certification",
      issuer: "PT Lotte Chemical Titan Nusantara",
      holder: "Resin Titanvene® HD5401GA (Standar Material Asia Group)",
      identifier: "QAI-4-REC-A-13116",
      issuedDate: "18 Februari 2013",
      address:
        "Pabrik Cilegon, Banten & Pasir Gudang, Johor (Standar Bahan Baku Grup)",
      scope:
        "Surat konfirmasi PT Lotte Chemical Titan Nusantara bahwa resin Titanvene® HD5401GA memenuhi regulasi kontak pangan EU Regulation (EU) No 10/2011, US FDA 21 CFR Part 177 Subpart B, dan Peraturan BPOM RI No. HK.03.1.23.07.11.6664.",
      highlights: [
        "EU Regulation No. 10/2011",
        "US FDA 21 CFR Part 177",
        "BPOM RI HK.03.1.23.07.11.6664",
      ],
      image: "/images/sertifikat/sertifikat4.jpeg",
    },
    {
      id: "halal",
      name: "Sertifikasi Halal",
      englishTitle: "Halal Certification",
      issuer: "BPJPH Republik Indonesia (Ketetapan Halal LPPOM MUI)",
      holder: "CV Asia",
      identifier: "ID00410000251901021",
      issuedDate: "22 Februari 2022",
      validUntil: "22 Februari 2026",
      address: "Jl. Rungkut Industri III No. 27A, Kota Surabaya, Jawa Timur 60293",
      scope:
        "Sertifikat Halal BPJPH (ID00410000251901021) berdasarkan ketetapan halal LPPOM MUI (LPPOM JI-07170009460222) untuk produk kemasan plastik CV Asia.",
      highlights: [
        "No. Sertifikat: ID00410000251901021",
        "Terbit: 22 Februari 2022",
        "Berlaku hingga: 22 Februari 2026",
      ],
      image: "/images/sertifikat/sertifikat3.jpeg",
    },
    {
      id: "haccp",
      name: "Sertifikasi HACCP",
      englishTitle: "HACCP Certification",
      issuer: "PT Global System International (GSI)",
      holder: "PT Asia Pramulia",
      identifier: "ID-00079-21-11-2024-GSI",
      initialDate: "21 November 2022",
      issuedDate: "21 November 2024",
      validUntil: "21 November 2025",
      address:
        "Jl. Raya Kedung Asem No. 9, Kedung Baruk, Kec. Rungkut, Surabaya 60298",
      scope:
        "Sertifikasi Hazard Analysis & Critical Control Points (CXC 1-1969 Rev. 2020) untuk manufaktur kemasan plastik makanan (penerimaan material, molding, injection, blowing, cutting, packing & pengiriman).",
      highlights: [
        "Sertifikasi Awal: 21 November 2022",
        "Terbit: 21 November 2024",
        "Berlaku hingga: 21 November 2025",
      ],
      image: "/images/sertifikat/sertifikat2.jpeg",
    },
    {
      id: "iso9001",
      name: "Sertifikasi ISO 9001:2015",
      englishTitle: "ISO 9001:2015 Quality Management",
      issuer: "Intertek SAI Global (Terakreditasi JAS-ANZ & KAN)",
      holder: "CV Asia",
      identifier: "QEC22404",
      initialDate: "23 Juni 2005",
      issuedDate: "3 April 2023",
      validUntil: "22 Juni 2026",
      address:
        "Jl. Rungkut Industri III/27A & Jl. Rungkut Industri III No. 52, Surabaya, Jawa Timur",
      scope:
        "Sertifikat Sistem Manajemen Mutu ISO 9001:2015 untuk desain, pengembangan, dan manufaktur kemasan plastik di fasilitas Rungkut Industri III/27A & III No. 52 Surabaya.",
      highlights: [
        "No. Sertifikat: QEC22404",
        "Tersertifikasi Sejak 23 Juni 2005",
        "Berlaku hingga: 22 Juni 2026",
      ],
      image: "/images/sertifikat/sertifikat5.jpeg",
    },
    {
      id: "tkdn",
      name: "Sertifikasi TKDN (48,51%)",
      englishTitle: "TKDN Certification",
      issuer: "Kementerian Perindustrian Republik Indonesia",
      holder: "CV Asia",
      identifier: "4204/SJ-IND.8/E-TKDN/3/2025",
      issuedDate: "25 Maret 2025",
      validUntil: "3 tahun sejak tanggal tanda sah",
      address:
        "Jl. Rungkut Industri III/27A & III/52, Rungkut Menanggal, Gunung Anyar, Surabaya 60293",
      scope:
        "Sertifikat Tingkat Komponen Dalam Negeri sebesar 48,51% untuk produk Botol PET warna (100 ml – 500 ml), Kode HS 39233090, KBLI 22220 (No. Laporan TKDN-1611-2501711).",
      highlights: [
        "Nilai TKDN: 48,51%",
        "Botol PET Warna (100 ml – 500 ml)",
        "Terbit: 25 Maret 2025",
      ],
      image: "/images/sertifikat/sertifikat1.jpeg",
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

  galleryProducts: [
    // 1. Kemasan Minuman & F&B
    {
      id: "gal-galon-pet",
      name: "Galon Air Mineral PET",
      category: "Kemasan Minuman & F&B",
      material: "PET",
      entity: "CV Asia & PT Asia Plastik",
      companyKey: "CV Asia & PT Asia Plastik",
      description:
        "Galon air minum isi ulang food-grade berbahan PET jernih yang didukung fasilitas baru Gunung Gangsir 2024.",
      image: "/images/produk%20galery/asia%20palstik/foto%20compro%20asia%20galon%20PET.jpg",
      sourceUrl: "https://asiaplastik.com/home",
    },
    {
      id: "gal-pet-can-peach",
      name: "Kaleng PET Jus & Minuman Segar 350 ml",
      category: "Kemasan Minuman & F&B",
      material: "PET",
      entity: "PT Asia Pramulia Tbk",
      companyKey: "PT Asia Pramulia Tbk",
      description:
        "Kemasan PET can transparan 350 ml untuk minuman buah segar (Fresh Peach, Pineapple) dengan tutup seam-top.",
      image: "/images/produk%20galery/foto%20aspra/foto%20produk/100824_Feed_PET%20Can%20Hut%20350ml%20copy.jpg",
      sourceUrl: "https://asiapramulia.com/id/product-category/petcan/",
    },
    {
      id: "gal-pet-can-americano",
      name: "Kaleng PET Kopi (Americano, Hazelnut, Mocha)",
      category: "Kemasan Minuman & F&B",
      material: "PET",
      entity: "PT Asia Pramulia Tbk",
      companyKey: "PT Asia Pramulia Tbk",
      description:
        "Kaleng PET bening berkapasitas siap minum yang populer untuk kopi Americano, Hazelnut, dan Mocha.",
      image: "/images/produk%20galery/foto%20aspra/foto%20produk/060324_story_PET%20Can%20juice%20copy.jpg",
      sourceUrl: "https://asiapramulia.com/id/product-category/petcan/",
    },
    {
      id: "gal-pet-can-latte",
      name: "Kaleng PET Matcha Latte & Kopi Kafe",
      category: "Kemasan Minuman & F&B",
      material: "PET",
      entity: "PT Asia Pramulia Tbk",
      companyKey: "PT Asia Pramulia Tbk",
      description:
        "Varian kaleng PET dan gelas minuman modern untuk gerai kopi, teh matcha, dan minuman kekinian.",
      image: "/images/produk%20galery/foto%20aspra/foto%20produk/101124_cover%20reels_%20PET%20Can%20Hut%2C%20gelas22.jpg",
      sourceUrl: "https://asiapramulia.com/id/product-category/botol-horeka/",
    },
    {
      id: "gal-pet-coffee-syrup",
      name: "Botol Kopi Spesialti & Sirup Karamel",
      category: "Kemasan Minuman & F&B",
      material: "PET",
      entity: "PT Asia Pramulia Tbk",
      companyKey: "PT Asia Pramulia Tbk",
      description:
        "Botol PET beragam siluet termasuk botol pipih 250 ml dan botol kopi susu gula aren.",
      image: "/images/produk%20galery/foto%20aspra/foto%20produk/231224_Feed%20botol%20cu%2C%20pet%20can%20hut%20copy.jpg",
      sourceUrl: "https://asiapramulia.com/id/product-category/botol-horeka/",
    },
    {
      id: "gal-es-doger",
      name: "Botol Minuman Es Doger & Dessert",
      category: "Kemasan Minuman & F&B",
      material: "PET",
      entity: "PT Asia Pramulia Tbk",
      companyKey: "PT Asia Pramulia Tbk",
      description:
        "Botol PET bermulut lebar dengan tutup segel aman untuk minuman es doger, boba, dan minuman buah.",
      image: "/images/produk%20galery/foto%20aspra/foto%20produk/240325_cover%20reels_Agnggun%20%26%20kopi%20copy.jpg",
      sourceUrl: "https://asiapramulia.com/id/product-category/botol-horeka/",
    },
    {
      id: "gal-botol-jus",
      name: "Botol Minuman Herbal, Jus & Jelly",
      category: "Kemasan Minuman & F&B",
      material: "PET",
      entity: "PT Asia Pramulia Tbk",
      companyKey: "PT Asia Pramulia Tbk",
      description:
        "Botol PET ringkas beragam ukuran (150–350 ml) untuk minuman kunyit asam, jus segar, dan minuman jelly.",
      image: "/images/produk%20galery/foto%20aspra/foto%20produk/100625_feed_Botol%20Jelly%20copy.jpg",
      sourceUrl: "https://asiapramulia.com/id/product-category/botol-horeka/",
    },
    {
      id: "gal-soymilk",
      name: "Botol Minuman Susu Kedelai (Soymilk)",
      category: "Kemasan Minuman & F&B",
      material: "HDPE / PET",
      entity: "PT Bioplast Unggul",
      companyKey: "PT Bioplast Unggul",
      description:
        "Botol persegi ergonomis yang ideal untuk susu kedelai segar, produk susu, dan minuman kesehatan.",
      image: "/images/crops/prod-soymilk-bottle.jpg",
      sourceUrl: "https://bioplast.co.id/product-category/kemasan-pet/botol/",
    },
    {
      id: "gal-cooking-oil-bottle",
      name: "Botol PET Minyak Goreng Premium",
      category: "Kemasan Minuman & F&B",
      material: "PET",
      entity: "CV Asia & PT Asia Plastik",
      companyKey: "CV Asia & PT Asia Plastik",
      description:
        "Botol PET jernih berusuk penguat untuk kemasan minyak goreng kemasan ritel dan bahan pokok dapur.",
      image: "/images/crops/prod-cooking-oil.jpg",
      sourceUrl: "https://asiaplastik.com/products/13/Cooking%20Oil%20Bottle",
    },

    // 2. Toples & Kemasan Makanan
    {
      id: "gal-bumbu-dapur",
      name: "Toples Bumbu Dapur (Garam, Ketumbar, Kaldu Jamur)",
      category: "Toples & Kemasan Makanan",
      material: "PET / PP",
      entity: "CV Asia & PT Asia Plastik",
      companyKey: "CV Asia & PT Asia Plastik",
      description:
        "Toples bumbu praktis dengan tutup tabur (shaker flip-top) untuk garam, ketumbar, kaldu jamur, dan lada.",
      image: "/images/produk%20galery/asia%20palstik/foto%20compro%20asia%20bumbu%20daour.jpg",
      sourceUrl: "https://asiaplastik.com/products/14/Various%20PET%20Packaging",
    },
    {
      id: "gal-toples-rempah",
      name: "Toples Rempah (Kapulaga, Lada Hitam, Cabai, Star Anise)",
      category: "Toples & Kemasan Makanan",
      material: "PET",
      entity: "PT Asia Pramulia Tbk",
      companyKey: "PT Asia Pramulia Tbk",
      description:
        "Toples PET jernih bermulut lebar untuk menyimpan rempah utuh dan bubuk seperti kapulaga, lada hitam, dan cabai.",
      image: "/images/produk%20galery/foto%20aspra/foto%20produk/181224_Feed%20_toples%20jinten%20copy.jpg",
      sourceUrl: "https://asiapramulia.com/id/product-category/toples/",
    },
    {
      id: "gal-toples-bawang",
      name: "Toples Bumbu Bawang Putih Bubuk 175 ml",
      category: "Toples & Kemasan Makanan",
      material: "PET / PP",
      entity: "PT Asia Pramulia Tbk",
      companyKey: "PT Asia Pramulia Tbk",
      description:
        "Toples silinder 175 ml bertutup merah kedap udara untuk menjaga kesegaran bawang putih bubuk dan rempah giling.",
      image: "/images/produk%20galery/foto%20aspra/foto%20produk/090525_feed_toples%20tumbar%20175ml%20copy%202.jpg",
      sourceUrl: "https://asiapramulia.com/id/product-category/toples/",
    },
    {
      id: "gal-toples-cookies",
      name: "Toples Kue Kering (Deep Choco Cookies)",
      category: "Toples & Kemasan Makanan",
      material: "PET",
      entity: "PT Asia Pramulia Tbk",
      companyKey: "PT Asia Pramulia Tbk",
      description:
        "Toples PET sejernih kaca dengan tutup lebar untuk kemasan cookies, kue kering musiman, dan pastry.",
      image: "/images/produk%20galery/foto%20aspra/foto%20produk/111224_cover%20reels_%20pet%20can%20gelas%20350%20copy.jpg",
      sourceUrl: "https://asiapramulia.com/id/product-category/toples/",
    },
    {
      id: "gal-toples-pasta",
      name: "Toples Tinggi Pasta, Kacang & Biskuit",
      category: "Toples & Kemasan Makanan",
      material: "PET",
      entity: "PT Bioplast Unggul",
      companyKey: "PT Bioplast Unggul",
      description:
        "Wadah silinder PET food-contact beragam tinggi untuk spageti/pasta, kacang mete, almond, dan kukis.",
      image: "/images/produk%20galery/foto%20produk%20bioplast/WhatsApp%20Image%202025-06-28%20at%2008.23.05.jpeg",
      sourceUrl: "https://bioplast.co.id/product-category/kemasan-pet/toples/",
    },
    {
      id: "gal-toples-modular",
      name: "Seri Toples Silinder Modular (Kacang & Keripik)",
      category: "Toples & Kemasan Makanan",
      material: "PET",
      entity: "PT Bioplast Unggul",
      companyKey: "PT Bioplast Unggul",
      description:
        "Toples PET bertutup ulir metalik dalam 4 tinggi modular untuk keripik, biji kopi, kacang, dan makanan kering.",
      image: "/images/produk%20galery/foto%20produk%20bioplast/WhatsApp%20Image%202025-06-28%20at%2008.23.04.jpeg",
      sourceUrl: "https://bioplast.co.id/product-category/kemasan-pet/toples/",
    },
    {
      id: "gal-toples-popcorn",
      name: "Toples Jinjing Camilan & Popcorn",
      category: "Toples & Kemasan Makanan",
      material: "PET / PP",
      entity: "PT Bioplast Unggul",
      companyKey: "PT Bioplast Unggul",
      description:
        "Toples transparan berkapasitas besar dengan gagang jinjing praktis untuk popcorn dan camilan keluarga.",
      image: "/images/produk%20galery/foto%20produk%20bioplast/WhatsApp%20Image%202025-06-26%20at%2018.46.13.jpeg",
      sourceUrl: "https://bioplast.co.id/product-category/kemasan-pet/toples/",
    },

    // 3. Industri, Kimia & Logistik
    {
      id: "gal-jerigen-kimia",
      name: "Jerigen Bahan Kimia (Anti Foam)",
      category: "Industri, Kimia & Logistik",
      material: "HDPE",
      entity: "CV Asia & PT Asia Plastik",
      companyKey: "CV Asia & PT Asia Plastik",
      description:
        "Jerigen HDPE biru tugas berat tahan bahan kimia dan mudah ditumpuk untuk cairan Anti Foam serta agrokimia.",
      image: "/images/produk%20galery/asia%20palstik/foto%20compro%20asia%20jerigen.jpg",
      sourceUrl: "https://asiaplastik.com/products/16/HDPE%20Chemical%20Jerry%20Cans",
    },
    {
      id: "gal-jerigen-minyak",
      name: "Jerigen Minyak Goreng 18 Liter",
      category: "Industri, Kimia & Logistik",
      material: "HDPE",
      entity: "CV Asia & PT Asia Plastik",
      companyKey: "CV Asia & PT Asia Plastik",
      description:
        "Jerigen HDPE food-grade berkapasitas 18 liter untuk distribusi minyak goreng curah dan dapur industri F&B.",
      image: "/images/produk%20galery/asia%20palstik/foto%20compro%20asia%20jerigen%2018%20liter.jpg",
      sourceUrl: "https://asiaplastik.com/products/15/HDPE%20Jerry%20Cans",
    },
    {
      id: "gal-jerigen-seri",
      name: "Seri Jerigen HDPE Multi-Ukuran",
      category: "Industri, Kimia & Logistik",
      material: "HDPE",
      entity: "PT Bioplast Unggul",
      companyKey: "PT Bioplast Unggul",
      description:
        "Rangkaian jerigen HDPE standar dengan tutup merah segel aman untuk bahan kimia ringan, pangan, dan pelumas.",
      image: "/images/produk%20galery/foto%20produk%20bioplast/WhatsApp%20Image%202025-06-26%20at%2018.46.13(2).jpeg",
      sourceUrl: "https://bioplast.co.id/product-category/kemasan-hdpe/",
    },
    {
      id: "gal-botol-hdpe-seri",
      name: "Seri Botol HDPE Beragam Kapasitas",
      category: "Industri, Kimia & Logistik",
      material: "HDPE",
      entity: "PT Bioplast Unggul",
      companyKey: "PT Bioplast Unggul",
      description:
        "Botol plastik HDPE putih dengan tutup segel merah untuk produk agrokimia, pupuk cair, farmasi, dan industri.",
      image: "/images/produk%20galery/foto%20produk%20bioplast/WhatsApp%20Image%202025-06-26%20at%2018.46.13(1).jpeg",
      sourceUrl: "https://bioplast.co.id/product-category/kemasan-hdpe/",
    },
    {
      id: "gal-ember-cat-25kg",
      name: "Ember Cat (Wall Paint Pail 25 kg)",
      category: "Industri, Kimia & Logistik",
      material: "PP / HDPE",
      entity: "CV Asia & PT Asia Plastik",
      companyKey: "CV Asia & PT Asia Plastik",
      description:
        "Ember plastik bertutup rapat dan gagang kokoh untuk cat tembok, pelapis arsitektural, dan bahan bangunan.",
      image: "/images/produk%20galery/asia%20palstik/foto%20compro%20asia%20pail%2025%20kg.jpg",
      sourceUrl: "https://asiaplastik.com/products/20/Plastic%20Cans%20and%20Pails",
    },
    {
      id: "gal-ember-cat-seri",
      name: "Seri Ember Cat (Wall Paint Pails 1 kg & 4 kg)",
      category: "Industri, Kimia & Logistik",
      material: "PP",
      entity: "PT Asia Pramulia Tbk",
      companyKey: "PT Asia Pramulia Tbk",
      description:
        "Ember cat multi-kapasitas yang mendukung pencetakan label IML dan penumpukan aman di rak ritel.",
      image: "/images/produk%20galery/foto%20aspra/foto%20produk/200524_feed_Feed%20Galon%20Eco%204L%20copy.jpg",
      sourceUrl: "https://asiapramulia.com/id/product-category/pail/",
    },
    {
      id: "gal-ember-biru",
      name: "Ember Industri Biru Tugas Berat",
      category: "Industri, Kimia & Logistik",
      material: "HDPE / PP",
      entity: "PT Bioplast Unggul",
      companyKey: "PT Bioplast Unggul",
      description:
        "Pail industri biru tua tahan benturan untuk bahan kimia, pelumas, tinta, serta bahan baku pangan curah.",
      image: "/images/produk%20galery/foto%20produk%20bioplast/WhatsApp%20Image%202025-06-26%20at%2018.46.13(3).jpeg",
      sourceUrl: "https://bioplast.co.id/product-category/ember-kaleng-pp/",
    },
    {
      id: "gal-palet-plastik",
      name: "Palet Plastik Tugas Berat",
      category: "Industri, Kimia & Logistik",
      material: "HDPE / PP",
      entity: "CV Asia & PT Asia Plastik",
      companyKey: "CV Asia & PT Asia Plastik",
      description:
        "Palet plastik injection-moulded siap forklift untuk efisiensi pergudangan, manufaktur, dan logistik ekspor.",
      image: "/images/produk%20galery/asia%20palstik/foto%20compro%20asia%20pallet.jpg",
      sourceUrl: "https://asiaplastik.com/products/1/industrial%20pallets",
    },
    {
      id: "gal-keranjang-industri",
      name: "Keranjang Industri & Perikanan",
      category: "Industri, Kimia & Logistik",
      material: "HDPE",
      entity: "PT Bioplast Unggul",
      companyKey: "PT Bioplast Unggul",
      description:
        "Keranjang krat berventilasi yang dapat ditumpuk untuk logistik pabrik, pertanian, serta perikanan rantai dingin.",
      image: "/images/produk%20galery/foto%20produk%20bioplast/WhatsApp%20Image%202025-06-26%20at%2018.46.12.jpeg",
      sourceUrl: "https://bioplast.co.id/product-category/produk-lainnya/krat-industri/",
    },
    {
      id: "gal-botol-pump",
      name: "Botol Pump Amber Kosmetik & Sabun",
      category: "Industri, Kimia & Logistik",
      material: "PET",
      entity: "PT Bioplast Unggul",
      companyKey: "PT Bioplast Unggul",
      description:
        "Botol pump PET berwarna amber elegan untuk produk perawatan kulit, sabun cair, sampo, dan hotel amenities.",
      image: "/images/produk%20galery/foto%20produk%20bioplast/WhatsApp%20Image%202025-06-26%20at%2018.46.15.jpeg",
      sourceUrl: "https://bioplast.co.id/product-category/kemasan-pet/botol/botol-pump-fliptop/",
    },

    // 4. Infrastruktur & Keselamatan Jalan
    {
      id: "gal-road-barrier",
      name: "Road Barrier (Traffic Block)",
      category: "Infrastruktur & Keselamatan Jalan",
      material: "HDPE",
      entity: "CV Asia & PT Asia Plastik",
      companyKey: "CV Asia & PT Asia Plastik",
      description:
        "Pembatas jalan interlocking blow-moulded berdaya lihat tinggi untuk rekayasa lalu lintas jalan raya dan proyek.",
      image: "/images/crops/prod-road-barrier.jpg",
      sourceUrl: "https://asiaplastik.com/products/4/Traffic%20Block%20dan%20Traffic%20Cone",
    },
    {
      id: "gal-traffic-cone",
      name: "Traffic Cone Reflektif",
      category: "Infrastruktur & Keselamatan Jalan",
      material: "HDPE / PVC",
      entity: "CV Asia & PT Asia Plastik",
      companyKey: "CV Asia & PT Asia Plastik",
      description:
        "Kerucut lalu lintas oranye dengan pemberat dasar stabil dan pita reflektif untuk keselamatan jalan dan area kerja.",
      image: "/images/produk%20galery/asia%20palstik/foto%20compro%20asia%20traffic%20cone.jpg",
      sourceUrl: "https://asiaplastik.com/products/4/Traffic%20Block%20dan%20Traffic%20Cone",
    },
    ...SCRAPED_ENTITY_PRODUCTS,
  ] as GalleryProductItem[],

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
