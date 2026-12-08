import { Locale } from "./LanguageContext";
import type {
  CustomerLogoSector,
  GalleryProductCategory,
} from "@/data/asiaGroupData";

export interface UiTranslations {
  header: {
    navAria: string;
    mobileNavAria: string;
    openMenuAria: string;
    closeMenuAria: string;
    logoAlt: string;
    languageLabel: string;
    nav: {
      home: string;
      about: string;
      businessLines: string;
      allBusinessLines: string;
      manufacture: string;
      recycling: string;
      trading: string;
      products: string;
      certifications: string;
      csr: string;
      contact: string;
    };
  };
  footer: {
    sincePrefix: string;
    contactBtn: string;
    productsBtn: string;
    standardsTitle: string;
    marketReachLabel: string;
    marketReachPrefix: string;
    marketReachSuffix: string;
    navTitle: string;
    entitiesTitle: string;
    headOfficeTitle: string;
    faxLabel: string;
    rightsReserved: string;
    heritageNote: string;
    pillars: {
      manufacture: string;
      recycling: string;
      trading: string;
    };
    navLinks: {
      home: string;
      about: string;
      businessLines: string;
      products: string;
      credibility: string;
      csr: string;
      contact: string;
    };
    entitySuffix: {
      surabaya: string;
      pasuruan: string;
    };
  };
  heroCarousel: {
    prevAria: string;
    nextAria: string;
    slides: {
      image: string;
      title: string;
      location: string;
      objectPositionClass?: string;
    }[];
  };
  home: {
    heroBadge: string;
    heroDescPrefix: string;
    heroDescMid1: string;
    heroDescTech1: string;
    heroDescAnd: string;
    heroDescTech2: string;
    heroDescSuffix: string;
    explorePillarsBtn: string;
    productGalleryBtn: string;
    stats: {
      originLabel: string;
      expValue: string;
      expLabel: string;
      entitiesSuffix: string;
      entitiesSub: string;
      countriesSuffix: string;
      countriesSub: string;
    };
    summaryTag: string;
    summaryHeading: string;
    readAboutLink: string;
    summaryBodyBefore: string;
    summaryBodyStrong: string;
    summaryBodyAfter: string;
    exportCountriesLabel: string;
    pillarsTag: string;
    pillarsHeading: string;
    pillarsAllLink: string;
    pillarCards: {
      slug: string;
      title: string;
      subtitle: string;
      image: string;
      summary: string;
      entities: string[];
    }[];
    credibilityTag: string;
    credibilityHeading: string;
    credibilityBtn: string;
  };
  about: {
    badge: string;
    h1: string;
    subtitle: string;
    storeAlt: string;
    storeLabel: string;
    techAndMarkets: string;
    visionTitle: string;
    missionTitle: string;
    timelineTag: string;
    timelineHeading: string;
    timelineFilters: {
      key:
        | "Semua"
        | "Manufaktur Plastik"
        | "Daur Ulang"
        | "Perusahaan Dagang"
        | "Warisan";
      label: string;
    }[];
    ctaTitle: string;
    ctaDesc: string;
    ctaBtn: string;
  };
  businessLines: {
    badge: string;
    h1: string;
    subtitle: string;
    tabs: {
      key: "Semua" | "Manufaktur Plastik" | "Daur Ulang" | "Perusahaan Dagang";
      label: string;
    }[];
    foundedPrefix: string;
    productsTitle: string;
    ctaTitle: string;
    ctaDescPrefix: string;
    ctaDescSuffix: string;
    ctaBtn: string;
  };
  products: {
    badgePrefix: string;
    badgeSuffix: string;
    h1: string;
    subtitle: string;
    searchPlaceholder: string;
    showingPrefix: string;
    showingSuffix: string;
    emptyPrefix: string;
    producedBy: string;
    prevBtn: string;
    nextBtn: string;
    closeAriaPrefix: string;
    categories: {
      key: "Semua" | GalleryProductCategory;
      label: string;
      description: string;
    }[];
  };
  credibility: {
    badgePrefix: string;
    badgeMid: string;
    badgeSuffix: string;
    h1: string;
    subtitle: string;
    certsTag: string;
    certsHeading: string;
    certsHint: string;
    customersTag: string;
    customersHeadingPrefix: string;
    searchPlaceholder: string;
    showingPrefix: string;
    showingMid: string;
    showingSuffix: string;
    emptyPrefix: string;
    sectors: {
      key: "Semua" | CustomerLogoSector;
      label: string;
    }[];
    csrTitle: string;
    csrDesc: string;
    csrBtn: string;
  };
  certShowcase: {
    viewFull: string;
    zoomIn: string;
    holderIssuerLabel: string;
    validityLabel: string;
    initialPrefix: string;
    issuedPrefix: string;
    untilPrefix: string;
    locationLabel: string;
    issuedBy: string;
    prevBtn: string;
    nextBtn: string;
    closeAria: string;
  };
  csr: {
    badge: string;
    h1: string;
    subtitleBefore: string;
    subtitleAnd: string;
    subtitleAfter: string;
    filters: {
      key: "Semua" | "Lingkungan" | "Sosial";
      label: string;
    }[];
    zoomIn: string;
    synergyTag: string;
    synergyHeading: string;
    synergyBodyBefore: string;
    synergyBodyAfter: string;
    synergyBtn: string;
    locationPrefix: string;
    prevBtn: string;
    nextBtn: string;
    closeAria: string;
  };
  contact: {
    badge: string;
    h1: string;
    officialTag: string;
    phoneLabel: string;
    faxLabel: string;
    mapTitle: string;
    openMaps: string;
    mapAria: string;
    formTag: string;
    formHeading: string;
    submittedTitle: string;
    submittedThanksPrefix: string;
    submittedThanksMid: string;
    submittedThanksSuffix: string;
    summaryDivLabel: string;
    summaryContactLabel: string;
    summaryMessageLabel: string;
    sendEmailBtn: string;
    newInquiryBtn: string;
    nameLabel: string;
    namePlaceholder: string;
    companyLabel: string;
    companyPlaceholder: string;
    contactLabel: string;
    contactPlaceholder: string;
    divisionLabel: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitBtn: string;
    defaultCompany: string;
    defaultContact: string;
    emailGreetingPrefix: string;
    emailFields: {
      name: string;
      company: string;
      contact: string;
      division: string;
      message: string;
    };
    divisions: {
      value: "Plastic Manufacture" | "Recycling" | "Trading";
      label: string;
      summary: string;
    }[];
  };
}

export const UI_TRANSLATIONS: Record<Locale, UiTranslations> = {
  id: {
    header: {
      navAria: "Navigasi Utama",
      mobileNavAria: "Navigasi Seluler",
      openMenuAria: "Buka menu navigasi",
      closeMenuAria: "Tutup menu navigasi",
      logoAlt: "Logo Asia Group",
      languageLabel: "Bahasa",
      nav: {
        home: "Beranda",
        about: "Tentang Kami",
        businessLines: "Lini Bisnis",
        allBusinessLines: "Semua Lini Bisnis",
        manufacture: "Plastic Manufacture",
        recycling: "Recycling",
        trading: "Trading Company",
        products: "Produk",
        certifications: "Sertifikasi",
        csr: "CSR",
        contact: "Hubungi Kami",
      },
    },
    footer: {
      sincePrefix: "Sejak",
      contactBtn: "Hubungi Tim Kami",
      productsBtn: "Lihat Galeri Produk",
      standardsTitle: "Standar Mutu & Sertifikasi",
      marketReachLabel: "Jangkauan Pasar:",
      marketReachPrefix: "Domestik Indonesia &",
      marketReachSuffix: "negara ekspor",
      navTitle: "Navigasi",
      entitiesTitle: "3 Pilar & 7 Entitas Grup",
      headOfficeTitle: "Kantor Pusat Resmi",
      faxLabel: "Faks",
      rightsReserved: "Seluruh hak cipta dilindungi.",
      heritageNote: "Sidodadi 1962 · Rungkut Industri III/52, Surabaya",
      pillars: {
        manufacture: "Plastic Manufacture",
        recycling: "Recycling",
        trading: "Trading Company",
      },
      navLinks: {
        home: "Beranda",
        about: "Tentang Kami",
        businessLines: "Lini Bisnis",
        products: "Galeri Produk",
        credibility: "Sertifikasi & Pelanggan",
        csr: "CSR & Keberlanjutan",
        contact: "Hubungi Kami",
      },
      entitySuffix: {
        surabaya: "CV Asia · Surabaya",
        pasuruan: "PT Asia Plastik · Pasuruan",
      },
    },
    heroCarousel: {
      prevAria: "Foto fasilitas sebelumnya",
      nextAria: "Foto fasilitas berikutnya",
      slides: [
        {
          image: "/images/hero-building-hq.jpg",
          title: "Kantor Pusat Asia Group & CV Asia",
          location: "Kawasan Industri SIER, Surabaya",
          objectPositionClass: "object-top",
        },
        {
          image: "/images/foto/gn%20gangsir.jpg",
          title: "Fasilitas Daur Ulang 15 Ha · PT Asia Plastik",
          location: "Gunung Gangsir, Pasuruan",
          objectPositionClass: "object-center",
        },
        {
          image: "/images/crops/div-aspra.jpg",
          title: "Fasilitas Manufaktur PT Asia Pramulia Tbk (ASPRA)",
          location: "Sidoarjo & Pasuruan, Jawa Timur",
          objectPositionClass: "object-center",
        },
        {
          image: "/images/foto/siaplast.jpg",
          title: "Distribusi & Armada PT Sinergi Abadi Plastik",
          location: "Siaplast · Jaringan B2B Nasional",
          objectPositionClass: "object-center",
        },
        {
          image: "/images/web/heritage-sidodadi-1962.jpg",
          title: "Cikal Bakal Asia Plastik (Berdiri 1962)",
          location: "Jl. Sidodadi No. 144, Surabaya",
          objectPositionClass: "object-center",
        },
      ],
    },
    home: {
      heroBadge: "Est. 1962 · Surabaya · Indonesia & Global Export",
      heroDescPrefix: "Berawal sebagai usaha keluarga di Sidodadi tahun",
      heroDescMid1: ", Asia Group mengintegrasikan lebih dari 40 tahun keahlian",
      heroDescTech1: "injection moulding",
      heroDescAnd: "dan",
      heroDescTech2: "blow moulding",
      heroDescSuffix:
        ", daur ulang plastik, dan perdagangan industri untuk Indonesia serta 7 negara ekspor.",
      explorePillarsBtn: "Jelajahi 3 Pilar Bisnis",
      productGalleryBtn: "Galeri Produk",
      stats: {
        originLabel: "Asal Sidodadi",
        expValue: "40+ Thn",
        expLabel: "Manufaktur Presisi",
        entitiesSuffix: "Entitas",
        entitiesSub: "3 Pilar Bisnis",
        countriesSuffix: "Negara",
        countriesSub: "Jangkauan Ekspor",
      },
      summaryTag: "Ringkasan Perusahaan",
      summaryHeading:
        "Dari Usaha Keluarga 1962 Menuju Grup Industri Terintegrasi",
      readAboutLink: "Baca Sejarah & Profil Pendiri",
      summaryBodyBefore:
        "Asia Group menghadirkan solusi kemasan plastik berkualitas tinggi untuk sektor makanan & minuman, kosmetik, kebutuhan rumah tangga, bahan kimia, hingga logistik dan infrastruktur, dan telah dipercaya oleh lebih dari",
      summaryBodyStrong: "500+ pelanggan B2B",
      summaryBodyAfter:
        "pada lini resin dan puluhan merek nasional maupun multinasional.",
      exportCountriesLabel: "Negara Ekspor:",
      pillarsTag: "Kapabilitas Terintegrasi",
      pillarsHeading: "Tiga Pilar Bisnis Asia Group",
      pillarsAllLink: "Lihat Semua 7 Entitas",
      pillarCards: [
        {
          slug: "manufaktur",
          title: "Plastic Manufacture",
          subtitle: "Manufaktur Plastik",
          image: "/images/web/pillar-manufacture.jpg",
          summary:
            "Fasilitas injection moulding dan blow moulding presisi di Jawa Timur dan Jawa Barat untuk kemasan pangan, minuman, kosmetik, kimia, hingga logistik industri.",
          entities: ["CV Asia", "PT Asia Pramulia Tbk", "PT Bioplast Unggul"],
        },
        {
          slug: "daur-ulang",
          title: "Recycling",
          subtitle: "Daur Ulang Plastik",
          image: "/images/web/pillar-recycling.jpg",
          summary:
            "Pusat daur ulang sirkular seluas 15 hektare di Gunung Gangsir, Pasuruan yang mengolah limbah PET, HDPE, dan PP menjadi bahan baku berkualitas bagi pasar domestik & ekspor.",
          entities: ["PT Asia Plastik"],
        },
        {
          slug: "perusahaan-dagang",
          title: "Trading Company",
          subtitle: "Perdagangan & Rekayasa",
          image: "/images/web/pillar-trading.jpg",
          summary:
            "Distribusi resin polimer untuk 500+ klien B2B, penyediaan mesin PET blow-molding, serta solusi geosintetik, PVD, dan draincell infrastruktur sipil.",
          entities: [
            "PT Sinergi Abadi Plastik",
            "PT Yoewono Jaya Mandiri",
            "PT Jaya Inovatif Masindo",
          ],
        },
      ],
      credibilityTag: "Kredibilitas Industri",
      credibilityHeading: "Dipercaya 60+ Mitra Industri & Tersertifikasi Resmi",
      credibilityBtn: "Lihat 67 Pelanggan & Detail Sertifikasi",
    },
    about: {
      badge: "Tentang Kami · 1962–2025",
      h1: "Warisan Enam Dekade Manufaktur Plastik",
      subtitle:
        "Dari toko keluarga di Sidodadi, Surabaya pada tahun 1962 hingga ekosistem industri plastik, daur ulang, dan perdagangan yang melayani Indonesia serta 7 negara ekspor.",
      storeAlt: "Toko Asia Plastik 1962 di Sidodadi, Surabaya",
      storeLabel: "Asia Plastik · Sidodadi No. 144",
      techAndMarkets: "Teknologi & Pasar Utama",
      visionTitle: "Visi Perusahaan",
      missionTitle: "Misi Perusahaan",
      timelineTag: "Lini Masa Ekspansi 1982–2024",
      timelineHeading: "Rekam Jejak Pertumbuhan Grup",
      timelineFilters: [
        { key: "Semua", label: "Semua" },
        { key: "Manufaktur Plastik", label: "Manufaktur Plastik" },
        { key: "Daur Ulang", label: "Daur Ulang" },
        { key: "Perusahaan Dagang", label: "Perusahaan Dagang" },
        { key: "Warisan", label: "Warisan" },
      ],
      ctaTitle: "Jelajahi 3 Pilar Bisnis & 7 Anak Perusahaan Kami",
      ctaDesc:
        "Pelajari unit Plastic Manufacture, Recycling, dan Trading Company secara lengkap.",
      ctaBtn: "Lihat Lini Bisnis",
    },
    businessLines: {
      badge: "Lini Bisnis · 3 Pilar · 7 Anak Perusahaan",
      h1: "Anak Perusahaan Asia Group",
      subtitle:
        "Ekosistem terpadu yang mencakup Plastic Manufacture, Recycling, dan Trading Company yang beroperasi di Surabaya, Sidoarjo, Pasuruan, dan Tangerang.",
      tabs: [
        { key: "Semua", label: "Semua (7)" },
        { key: "Manufaktur Plastik", label: "Plastic Manufacture (3)" },
        { key: "Daur Ulang", label: "Recycling (1)" },
        { key: "Perusahaan Dagang", label: "Trading Company (3)" },
      ],
      foundedPrefix: "Berdiri",
      productsTitle: "Produk & Layanan Utama",
      ctaTitle: "Ingin Melihat Dokumentasi Produk Lengkap?",
      ctaDescPrefix: "Lihat galeri",
      ctaDescSuffix: "produk dari berbagai kategori industri.",
      ctaBtn: "Buka Galeri Produk",
    },
    products: {
      badgePrefix: "Galeri Produk ·",
      badgeSuffix: "Item",
      h1: "Portofolio Produk Asia Group",
      subtitle:
        "Katalog resmi 6 entitas Asia Group: kemasan F&B, toples makanan, wadah industri & logistik, keselamatan jalan, mesin produksi minuman/PET, hingga biji plastik virgin.",
      searchPlaceholder: "Cari produk (galon, jerigen, mesin blow, PP)...",
      showingPrefix: "Menampilkan",
      showingSuffix: "item",
      emptyPrefix: "Tidak ada produk yang cocok dengan pencarian",
      producedBy: "Diproduksi oleh:",
      prevBtn: "Sebelumnya",
      nextBtn: "Berikutnya",
      closeAriaPrefix: "Tutup foto produk",
      categories: [
        {
          key: "Semua",
          label: "Semua Kategori",
          description:
            "Seluruh portofolio kemasan, logistik industri, mesin minuman & PET, serta biji plastik virgin dari 6 perusahaan Asia Group",
        },
        {
          key: "Kemasan Minuman & F&B",
          label: "Kemasan Minuman & F&B",
          description:
            "Galon air mineral PET, botol minuman segar/jus/kopi/susu kedelai/es doger, botol minyak goreng.",
        },
        {
          key: "Toples & Kemasan Makanan",
          label: "Toples & Kemasan Makanan",
          description:
            "Toples bumbu (garam, ketumbar, kaldu jamur, lada, cabai, kapulaga, bawang putih), cookies, kacang, dan pasta.",
        },
        {
          key: "Industri, Kimia & Logistik",
          label: "Industri, Kimia & Logistik",
          description:
            "Jeriken bahan kimia (Anti Foam), jeriken minyak goreng, ember cat (wall paint pails), palet plastik, dan keranjang industri.",
        },
        {
          key: "Infrastruktur & Keselamatan Jalan",
          label: "Infrastruktur & Keselamatan Jalan",
          description:
            "Road barrier (traffic block), traffic cone, serta pelampung perikanan dan kelautan.",
        },
        {
          key: "Mesin Kemasan & Minuman",
          label: "Mesin Kemasan & Minuman",
          description:
            "Lini mesin pengemasan minuman (sterilizer, combiblock, monobloc, palletizer) dan mesin PET blow-molding / injection molding.",
        },
        {
          key: "Biji Plastik (Virgin Resin)",
          label: "Biji Plastik (Virgin Resin)",
          description:
            "Biji plastik murni 100% ORI non-daur ulang (PP, HDPE, LDPE, LLDPE) untuk injection, blow molding, extrusion & thermoforming.",
        },
      ],
    },
    credibility: {
      badgePrefix: "Sertifikasi & Pelanggan ·",
      badgeMid: "Standar ·",
      badgeSuffix: "+ Mitra",
      h1: "Sertifikasi Resmi & Mitra Pelanggan",
      subtitle:
        "Standar kepatuhan mutu, keamanan pangan, kehalalan, dan TKDN yang terverifikasi untuk mendukung perusahaan terkemuka di Indonesia dan pasar ekspor.",
      certsTag: "General Certification",
      certsHeading: "Daftar Sertifikasi Resmi",
      certsHint: "Klik gambar dokumen untuk pratinjau resolusi penuh",
      customersTag: "Our Customers",
      customersHeadingPrefix: "Mitra & Pelanggan",
      searchPlaceholder: "Cari nama pelanggan...",
      showingPrefix: "Menampilkan",
      showingMid: "dari",
      showingSuffix: "pelanggan",
      emptyPrefix: "Tidak ada pelanggan yang cocok dengan pencarian",
      sectors: [
        { key: "Semua", label: "Semua Mitra" },
        { key: "F&B & Konsumsi", label: "F&B & Konsumsi" },
        { key: "Kosmetik & Farmasi", label: "Kosmetik & Farmasi" },
        { key: "Kimia, Agrokimia & Cat", label: "Kimia, Agrokimia & Cat" },
        { key: "Manufaktur & Institusi", label: "Manufaktur & Institusi" },
      ],
      csrTitle: "Program CSR & Keberlanjutan Asia Group",
      csrDesc:
        "Lihat aksi bersih pantai Kenjeran, konservasi 500 bibit mangrove Wonorejo, bakti sosial Panti Werdha Hargo Dedali, dan Sola Gratia.",
      csrBtn: "Buka Halaman CSR",
    },
    certShowcase: {
      viewFull: "Lihat Penuh",
      zoomIn: "Perbesar",
      holderIssuerLabel: "Pemegang & Penerbit",
      validityLabel: "Masa Berlaku",
      initialPrefix: "Awal:",
      issuedPrefix: "Terbit:",
      untilPrefix: "Hingga:",
      locationLabel: "Lokasi Tercakup",
      issuedBy: "Diterbitkan oleh:",
      prevBtn: "Sebelumnya",
      nextBtn: "Berikutnya",
      closeAria: "Tutup pratinjau sertifikat",
    },
    csr: {
      badge: "CSR & Keberlanjutan · Corporate Social Responsibility",
      h1: "Kepedulian Sosial & Pelestarian Alam",
      subtitleBefore: "Melalui semangat",
      subtitleAnd: "dan",
      subtitleAfter:
        ", PT Asia Pramulia Tbk (ASPRA) dan PT Asia Plastik aktif menjaga pesisir Surabaya serta berbagi kebahagiaan bersama sesama.",
      filters: [
        { key: "Semua", label: "Semua Program" },
        { key: "Lingkungan", label: "Pilar Lingkungan" },
        { key: "Sosial", label: "Pilar Sosial" },
      ],
      zoomIn: "Perbesar",
      synergyTag: "Sinergi Keberlanjutan & Ekonomi Sirkular",
      synergyHeading:
        "Dari Aksi Pesisir hingga Daur Ulang Plastik 15 Hektare",
      synergyBodyBefore:
        "Upaya kebersihan pesisir dan pelestarian lingkungan terhubung erat dengan operasional",
      synergyBodyAfter:
        "di Gunung Gangsir, Pasuruan yang mengolah limbah PET, HDPE, dan PP menjadi bahan baku daur ulang berkualitas.",
      synergyBtn: "Lini Daur Ulang",
      locationPrefix: "Lokasi:",
      prevBtn: "Sebelumnya",
      nextBtn: "Berikutnya",
      closeAria: "Tutup foto CSR",
    },
    contact: {
      badge: "Hubungi Kami · Kantor Pusat Surabaya",
      h1: "Terhubung Bersama Tim Asia Group",
      officialTag: "Informasi Kontak Resmi",
      phoneLabel: "Telepon:",
      faxLabel: "Faks:",
      mapTitle: "Jalan Rungkut Industri III/52, Surabaya",
      openMaps: "Buka Maps",
      mapAria: "Peta Lokasi Asia Group - Jalan Rungkut Industri III/52, Surabaya",
      formTag: "Formulir Inquiry B2B",
      formHeading: "Kirim Permintaan Penawaran atau Konsultasi",
      submittedTitle: "Ringkasan Inquiry Siap Dikirim",
      submittedThanksPrefix: "Terima kasih,",
      submittedThanksMid: ". Permintaan Anda untuk divisi",
      submittedThanksSuffix: "sudah siap diteruskan ke email resmi Asia Group.",
      summaryDivLabel: "Divisi:",
      summaryContactLabel: "Kontak:",
      summaryMessageLabel: "Pesan:",
      sendEmailBtn: "Kirim via Email",
      newInquiryBtn: "Buat Inquiry Baru",
      nameLabel: "Nama Lengkap *",
      namePlaceholder: "Contoh: Budi Santoso",
      companyLabel: "Nama Perusahaan *",
      companyPlaceholder: "Contoh: PT Maju Sejahtera",
      contactLabel: "Email / Telepon *",
      contactPlaceholder:
        "Contoh: procurement@perusahaan.co.id / 0812-xxxx-xxxx",
      divisionLabel: "Pilihan Divisi Tujuan *",
      messageLabel: "Pesan / Kebutuhan Proyek *",
      messagePlaceholder:
        "Tuliskan jenis kemasan/produk, estimasi volume, material (PET/HDPE/PP), atau pertanyaan kerja sama...",
      submitBtn: "Kirim Inquiry",
      defaultCompany: "Calon Mitra",
      defaultContact: "Kontak Web",
      emailGreetingPrefix: "Halo Tim Asia Group",
      emailFields: {
        name: "Nama",
        company: "Perusahaan",
        contact: "Email / Telepon",
        division: "Divisi Tujuan",
        message: "Pesan",
      },
      divisions: [
        {
          value: "Plastic Manufacture",
          label: "Plastic Manufacture",
          summary:
            "Kemasan F&B (botol, galon PET, toples), jerigen, ember cat, palet plastik, dan custom.",
        },
        {
          value: "Recycling",
          label: "Recycling",
          summary:
            "Pasokan bahan baku daur ulang PET, HDPE, dan PP untuk manufaktur domestik & ekspor.",
        },
        {
          value: "Trading",
          label: "Trading",
          summary:
            "Distribusi resin polimer (PE, PP, PET, ABS), mesin PET blow-molding, & geosintetik.",
        },
      ],
    },
  },

  en: {
    header: {
      navAria: "Main Navigation",
      mobileNavAria: "Mobile Navigation",
      openMenuAria: "Open navigation menu",
      closeMenuAria: "Close navigation menu",
      logoAlt: "Asia Group Logo",
      languageLabel: "Language",
      nav: {
        home: "Home",
        about: "About Us",
        businessLines: "Business Lines",
        allBusinessLines: "All Business Lines",
        manufacture: "Plastic Manufacture",
        recycling: "Recycling",
        trading: "Trading Company",
        products: "Products",
        certifications: "Certifications",
        csr: "CSR",
        contact: "Contact Us",
      },
    },
    footer: {
      sincePrefix: "Since",
      contactBtn: "Contact Our Team",
      productsBtn: "View Product Gallery",
      standardsTitle: "Quality Standards & Certifications",
      marketReachLabel: "Market Reach:",
      marketReachPrefix: "Domestic Indonesia &",
      marketReachSuffix: "export markets",
      navTitle: "Navigation",
      entitiesTitle: "3 Pillars & 7 Group Entities",
      headOfficeTitle: "Official Head Office",
      faxLabel: "Fax",
      rightsReserved: "All rights reserved.",
      heritageNote: "Sidodadi 1962 · Rungkut Industri III/52, Surabaya",
      pillars: {
        manufacture: "Plastic Manufacture",
        recycling: "Recycling",
        trading: "Trading Company",
      },
      navLinks: {
        home: "Home",
        about: "About Us",
        businessLines: "Business Lines",
        products: "Product Gallery",
        credibility: "Certifications & Customers",
        csr: "CSR & Sustainability",
        contact: "Contact Us",
      },
      entitySuffix: {
        surabaya: "CV Asia · Surabaya",
        pasuruan: "PT Asia Plastik · Pasuruan",
      },
    },
    heroCarousel: {
      prevAria: "Previous facility photo",
      nextAria: "Next facility photo",
      slides: [
        {
          image: "/images/hero-building-hq.jpg",
          title: "Asia Group & CV Asia Head Office",
          location: "SIER Industrial Estate, Surabaya",
          objectPositionClass: "object-top",
        },
        {
          image: "/images/foto/gn%20gangsir.jpg",
          title: "15-Hectare Recycling Center · PT Asia Plastik",
          location: "Gunung Gangsir, Pasuruan",
          objectPositionClass: "object-center",
        },
        {
          image: "/images/crops/div-aspra.jpg",
          title: "PT Asia Pramulia Tbk (ASPRA) Manufacturing Plant",
          location: "Sidoarjo & Pasuruan, East Java",
          objectPositionClass: "object-center",
        },
        {
          image: "/images/foto/siaplast.jpg",
          title: "PT Sinergi Abadi Plastik Distribution & Fleet",
          location: "Siaplast · Nationwide B2B Network",
          objectPositionClass: "object-center",
        },
        {
          image: "/images/web/heritage-sidodadi-1962.jpg",
          title: "Origins of Asia Plastik (Founded 1962)",
          location: "Jl. Sidodadi No. 144, Surabaya",
          objectPositionClass: "object-center",
        },
      ],
    },
    home: {
      heroBadge: "Est. 1962 · Surabaya · Indonesia & Global Export",
      heroDescPrefix: "Beginning as a family business in Sidodadi in",
      heroDescMid1: ", Asia Group integrates over 40 years of expertise in",
      heroDescTech1: "injection moulding",
      heroDescAnd: "and",
      heroDescTech2: "blow moulding",
      heroDescSuffix:
        ", plastic recycling, and industrial trading serving Indonesia and 7 export countries.",
      explorePillarsBtn: "Explore 3 Business Pillars",
      productGalleryBtn: "Product Gallery",
      stats: {
        originLabel: "Sidodadi Origin",
        expValue: "40+ Yrs",
        expLabel: "Precision Manufacturing",
        entitiesSuffix: "Entities",
        entitiesSub: "3 Business Pillars",
        countriesSuffix: "Nations",
        countriesSub: "Export Reach",
      },
      summaryTag: "Company Overview",
      summaryHeading:
        "From a 1962 Family Venture to an Integrated Industrial Group",
      readAboutLink: "Read Our History & Founder Profile",
      summaryBodyBefore:
        "Asia Group delivers high-quality plastic packaging solutions for food & beverage, cosmetics, household essentials, chemicals, logistics, and civil infrastructure, trusted by over",
      summaryBodyStrong: "500+ B2B clients",
      summaryBodyAfter:
        "in resin trading and dozens of leading national and multinational brands.",
      exportCountriesLabel: "Export Markets:",
      pillarsTag: "Integrated Capabilities",
      pillarsHeading: "Three Business Pillars of Asia Group",
      pillarsAllLink: "View All 7 Entities",
      pillarCards: [
        {
          slug: "manufaktur",
          title: "Plastic Manufacture",
          subtitle: "Precision Plastic Manufacturing",
          image: "/images/web/pillar-manufacture.jpg",
          summary:
            "Precision injection moulding and blow moulding plants in East and West Java producing packaging for F&B, cosmetics, chemicals, and industrial logistics.",
          entities: ["CV Asia", "PT Asia Pramulia Tbk", "PT Bioplast Unggul"],
        },
        {
          slug: "daur-ulang",
          title: "Recycling",
          subtitle: "Circular Plastic Recycling",
          image: "/images/web/pillar-recycling.jpg",
          summary:
            "A 15-hectare circular recycling center in Gunung Gangsir, Pasuruan processing PET, HDPE, and PP waste into high-grade raw materials for domestic and export markets.",
          entities: ["PT Asia Plastik"],
        },
        {
          slug: "perusahaan-dagang",
          title: "Trading Company",
          subtitle: "Trading & Engineering",
          image: "/images/web/pillar-trading.jpg",
          summary:
            "Polymer resin distribution for 500+ B2B clients, PET blow-molding machinery supply, and geosynthetic, PVD, and draincell engineering solutions.",
          entities: [
            "PT Sinergi Abadi Plastik",
            "PT Yoewono Jaya Mandiri",
            "PT Jaya Inovatif Masindo",
          ],
        },
      ],
      credibilityTag: "Industrial Credibility",
      credibilityHeading:
        "Trusted by 60+ Industry Partners & Officially Certified",
      credibilityBtn: "View 67 Customers & Certification Details",
    },
    about: {
      badge: "About Us · 1962–2025",
      h1: "Six Decades of Plastic Manufacturing Heritage",
      subtitle:
        "From a family shop in Sidodadi, Surabaya in 1962 to an integrated plastic manufacturing, recycling, and trading ecosystem serving Indonesia and 7 export nations.",
      storeAlt: "Asia Plastik Shop 1962 in Sidodadi, Surabaya",
      storeLabel: "Asia Plastik · Sidodadi No. 144",
      techAndMarkets: "Core Technologies & Markets",
      visionTitle: "Corporate Vision",
      missionTitle: "Corporate Mission",
      timelineTag: "Expansion Timeline 1982–2024",
      timelineHeading: "Group Growth Milestones",
      timelineFilters: [
        { key: "Semua", label: "All" },
        { key: "Manufaktur Plastik", label: "Plastic Manufacture" },
        { key: "Daur Ulang", label: "Recycling" },
        { key: "Perusahaan Dagang", label: "Trading Company" },
        { key: "Warisan", label: "Heritage" },
      ],
      ctaTitle: "Explore Our 3 Business Pillars & 7 Subsidiaries",
      ctaDesc:
        "Discover our Plastic Manufacture, Recycling, and Trading Company divisions in full detail.",
      ctaBtn: "View Business Lines",
    },
    businessLines: {
      badge: "Business Lines · 3 Pillars · 7 Subsidiaries",
      h1: "Asia Group Subsidiaries",
      subtitle:
        "An integrated ecosystem encompassing Plastic Manufacture, Recycling, and Trading Company, operating across Surabaya, Sidoarjo, Pasuruan, and Tangerang.",
      tabs: [
        { key: "Semua", label: "All (7)" },
        { key: "Manufaktur Plastik", label: "Plastic Manufacture (3)" },
        { key: "Daur Ulang", label: "Recycling (1)" },
        { key: "Perusahaan Dagang", label: "Trading Company (3)" },
      ],
      foundedPrefix: "Est.",
      productsTitle: "Core Products & Services",
      ctaTitle: "Want to Explore Our Full Product Documentation?",
      ctaDescPrefix: "Browse our gallery of",
      ctaDescSuffix: "products across industrial and consumer categories.",
      ctaBtn: "Open Product Gallery",
    },
    products: {
      badgePrefix: "Product Gallery ·",
      badgeSuffix: "Items",
      h1: "Asia Group Product Portfolio",
      subtitle:
        "Official catalog across 6 Asia Group companies: F&B packaging, food jars, industrial & chemical containers, road safety, beverage & PET machinery, and virgin plastic resins.",
      searchPlaceholder: "Search products (gallon, jerrycan, blow molding, PP)...",
      showingPrefix: "Showing",
      showingSuffix: "items",
      emptyPrefix: "No products matched your search for",
      producedBy: "Manufactured by:",
      prevBtn: "Previous",
      nextBtn: "Next",
      closeAriaPrefix: "Close product image",
      categories: [
        {
          key: "Semua",
          label: "All Categories",
          description:
            "Complete portfolio of packaging, industrial logistics, beverage & PET machinery, and virgin plastic resins across 6 Asia Group companies",
        },
        {
          key: "Kemasan Minuman & F&B",
          label: "Beverage & F&B Packaging",
          description:
            "PET water gallons, fresh juice/coffee/soymilk/dessert bottles, PET cans, and cooking oil bottles.",
        },
        {
          key: "Toples & Kemasan Makanan",
          label: "Food & Spice Jars",
          description:
            "Seasoning shaker jars, wide-mouth herb & spice jars, cookie jars, nut containers, and tall pasta jars.",
        },
        {
          key: "Industri, Kimia & Logistik",
          label: "Industrial, Chemical & Logistics",
          description:
            "Chemical & cooking oil jerrycans, wall paint pails, heavy-duty plastic pallets, and industrial crates.",
        },
        {
          key: "Infrastruktur & Keselamatan Jalan",
          label: "Infrastructure & Road Safety",
          description:
            "Interlocking road barriers, reflective traffic cones, and marine aquaculture floats.",
        },
        {
          key: "Mesin Kemasan & Minuman",
          label: "Packaging & Beverage Machinery",
          description:
            "Turnkey beverage filling lines (sterilizers, combiblock, 3-in-1 monoblocs, palletizers) and PET blow/injection molding machines.",
        },
        {
          key: "Biji Plastik (Virgin Resin)",
          label: "Plastic Resins (Virgin Pellets)",
          description:
            "100% original virgin plastic resins (PP, HDPE, LDPE, LLDPE) for injection, blow molding, extrusion & thermoforming.",
        },
      ],
    },
    credibility: {
      badgePrefix: "Certifications & Customers ·",
      badgeMid: "Standards ·",
      badgeSuffix: "+ Partners",
      h1: "Official Certifications & Valued Customers",
      subtitle:
        "Verified quality management, food safety, halal compliance, and domestic component (TKDN) certifications supporting leading corporations in Indonesia and export markets.",
      certsTag: "General Certification",
      certsHeading: "Official Certifications",
      certsHint: "Click any certificate preview to inspect in full resolution",
      customersTag: "Our Customers",
      customersHeadingPrefix: "Partners & Customers",
      searchPlaceholder: "Search customer name...",
      showingPrefix: "Showing",
      showingMid: "of",
      showingSuffix: "customers",
      emptyPrefix: "No customers matched your search for",
      sectors: [
        { key: "Semua", label: "All Partners" },
        { key: "F&B & Konsumsi", label: "F&B & Consumer" },
        { key: "Kosmetik & Farmasi", label: "Cosmetics & Pharma" },
        {
          key: "Kimia, Agrokimia & Cat",
          label: "Chemicals, Agro & Paint",
        },
        {
          key: "Manufaktur & Institusi",
          label: "Manufacturing & Institutions",
        },
      ],
      csrTitle: "Asia Group CSR & Sustainability Programs",
      csrDesc:
        "Explore our Kenjeran coastal cleanup, 500-mangrove Wonorejo conservation, and social outreach at Panti Werdha Hargo Dedali and Sola Gratia.",
      csrBtn: "Open CSR Page",
    },
    certShowcase: {
      viewFull: "View Full Size",
      zoomIn: "Enlarge",
      holderIssuerLabel: "Holder & Issuer",
      validityLabel: "Validity",
      initialPrefix: "Initial:",
      issuedPrefix: "Issued:",
      untilPrefix: "Valid until:",
      locationLabel: "Covered Locations",
      issuedBy: "Issued by:",
      prevBtn: "Previous",
      nextBtn: "Next",
      closeAria: "Close certificate preview",
    },
    csr: {
      badge: "CSR & Sustainability · Corporate Social Responsibility",
      h1: "Social Care & Environmental Stewardship",
      subtitleBefore: "Guided by the spirit of",
      subtitleAnd: "and",
      subtitleAfter:
        ", PT Asia Pramulia Tbk (ASPRA) and PT Asia Plastik actively protect Surabaya's coastline and give back to local communities.",
      filters: [
        { key: "Semua", label: "All Programs" },
        { key: "Lingkungan", label: "Environmental Pillar" },
        { key: "Sosial", label: "Social Pillar" },
      ],
      zoomIn: "Enlarge",
      synergyTag: "Sustainability & Circular Economy Synergy",
      synergyHeading:
        "From Coastal Action to 15-Hectare Plastic Recycling",
      synergyBodyBefore:
        "Our coastal conservation efforts connect directly with the operations of",
      synergyBodyAfter:
        "in Gunung Gangsir, Pasuruan, converting post-consumer PET, HDPE, and PP waste into high-quality recycled resins.",
      synergyBtn: "Recycling Division",
      locationPrefix: "Location:",
      prevBtn: "Previous",
      nextBtn: "Next",
      closeAria: "Close CSR photo",
    },
    contact: {
      badge: "Contact Us · Surabaya Head Office",
      h1: "Connect With the Asia Group Team",
      officialTag: "Official Contact Details",
      phoneLabel: "Phone:",
      faxLabel: "Fax:",
      mapTitle: "Jalan Rungkut Industri III/52, Surabaya",
      openMaps: "Open Maps",
      mapAria:
        "Asia Group Location Map - Jalan Rungkut Industri III/52, Surabaya",
      formTag: "B2B Inquiry Form",
      formHeading: "Request a Quotation or Consultation",
      submittedTitle: "Inquiry Summary Ready to Send",
      submittedThanksPrefix: "Thank you,",
      submittedThanksMid: ". Your inquiry for the",
      submittedThanksSuffix:
        "division is ready to be sent to Asia Group's official email.",
      summaryDivLabel: "Division:",
      summaryContactLabel: "Contact:",
      summaryMessageLabel: "Message:",
      sendEmailBtn: "Send via Email",
      newInquiryBtn: "Create New Inquiry",
      nameLabel: "Full Name *",
      namePlaceholder: "e.g. Budi Santoso",
      companyLabel: "Company Name *",
      companyPlaceholder: "e.g. PT Maju Sejahtera",
      contactLabel: "Email / Phone *",
      contactPlaceholder: "e.g. procurement@company.com / +62-812-xxxx-xxxx",
      divisionLabel: "Target Business Division *",
      messageLabel: "Message / Project Requirements *",
      messagePlaceholder:
        "Describe your packaging/product needs, estimated order volume, resin material (PET/HDPE/PP), or partnership inquiry...",
      submitBtn: "Submit Inquiry",
      defaultCompany: "Prospective Partner",
      defaultContact: "Web Inquiry",
      emailGreetingPrefix: "Hello Asia Group Team",
      emailFields: {
        name: "Name",
        company: "Company",
        contact: "Email / Phone",
        division: "Target Division",
        message: "Message",
      },
      divisions: [
        {
          value: "Plastic Manufacture",
          label: "Plastic Manufacture",
          summary:
            "F&B packaging (PET bottles, gallons, jars), jerrycans, paint pails, pallets & custom moulds.",
        },
        {
          value: "Recycling",
          label: "Recycling",
          summary:
            "Recycled PET, HDPE, and PP raw materials for domestic and international manufacturers.",
        },
        {
          value: "Trading",
          label: "Trading",
          summary:
            "Polymer resin distribution (PE, PP, PET, ABS), PET blow-molding machinery & geosynthetics.",
        },
      ],
    },
  },

  zh: {
    header: {
      navAria: "主导航",
      mobileNavAria: "移动端导航",
      openMenuAria: "打开导航菜单",
      closeMenuAria: "关闭导航菜单",
      logoAlt: "Asia Group 标志",
      languageLabel: "语言",
      nav: {
        home: "首页",
        about: "关于我们",
        businessLines: "业务板块",
        allBusinessLines: "全部业务板块",
        manufacture: "塑料制造 (Plastic Manufacture)",
        recycling: "循环再生 (Recycling)",
        trading: "贸易与工程 (Trading Company)",
        products: "产品展示",
        certifications: "资质与客户",
        csr: "社会责任 CSR",
        contact: "联系我们",
      },
    },
    footer: {
      sincePrefix: "始于",
      contactBtn: "联系团队",
      productsBtn: "浏览产品图库",
      standardsTitle: "质量标准与认证",
      marketReachLabel: "市场覆盖：",
      marketReachPrefix: "印度尼西亚国内及",
      marketReachSuffix: "个出口国家",
      navTitle: "网站导航",
      entitiesTitle: "三大支柱与七家成员企业",
      headOfficeTitle: "总部官方联络",
      faxLabel: "传真",
      rightsReserved: "保留所有权利。",
      heritageNote: "1962年起源于泗水Sidodadi · 泗水Rungkut工业区III/52号",
      pillars: {
        manufacture: "塑料制造 (Plastic Manufacture)",
        recycling: "循环再生 (Recycling)",
        trading: "贸易与工程 (Trading Company)",
      },
      navLinks: {
        home: "首页",
        about: "关于我们",
        businessLines: "业务板块",
        products: "产品图库",
        credibility: "资质认证与客户",
        csr: "CSR 与可持续发展",
        contact: "联系我们",
      },
      entitySuffix: {
        surabaya: "CV Asia · 泗水",
        pasuruan: "PT Asia Plastik · 岩望 (Pasuruan)",
      },
    },
    heroCarousel: {
      prevAria: "上一张设施图片",
      nextAria: "下一张设施图片",
      slides: [
        {
          image: "/images/hero-building-hq.jpg",
          title: "Asia Group 与 CV Asia 总部大楼",
          location: "印度尼西亚泗水 SIER 工业区",
          objectPositionClass: "object-top",
        },
        {
          image: "/images/foto/gn%20gangsir.jpg",
          title: "15公顷循环再生中心 · PT Asia Plastik",
          location: "东爪哇岩望 Gunung Gangsir 工业区",
          objectPositionClass: "object-center",
        },
        {
          image: "/images/crops/div-aspra.jpg",
          title: "PT Asia Pramulia Tbk (ASPRA) 制造工厂",
          location: "东爪哇诗都阿佐与岩望",
          objectPositionClass: "object-center",
        },
        {
          image: "/images/foto/siaplast.jpg",
          title: "PT Sinergi Abadi Plastik 物流与配送车队",
          location: "Siaplast · 覆盖印尼全国 B2B 网络",
          objectPositionClass: "object-center",
        },
        {
          image: "/images/web/heritage-sidodadi-1962.jpg",
          title: "Asia Plastik 创立起点（1962年）",
          location: "泗水 Sidodadi 路 144 号",
          objectPositionClass: "object-center",
        },
      ],
    },
    home: {
      heroBadge: "始于 1962 · 印度尼西亚泗水 · 服务全球出口市场",
      heroDescPrefix: "1962 年创立于泗水 Sidodadi 的家族企业，Asia Group 积淀逾 40 年",
      heroDescMid1: "深厚经验，将精密",
      heroDescTech1: "注塑成型 (Injection Moulding)",
      heroDescAnd: "与",
      heroDescTech2: "吹塑成型 (Blow Moulding)",
      heroDescSuffix:
        "、塑料循环再生及工业贸易融为一体，服务印尼本土及 7 个海外出口市场。",
      explorePillarsBtn: "探索三大业务支柱",
      productGalleryBtn: "产品图库",
      stats: {
        originLabel: "Sidodadi 起源",
        expValue: "40+ 年",
        expLabel: "精密塑料制造",
        entitiesSuffix: "家企业",
        entitiesSub: "三大业务支柱",
        countriesSuffix: "个国家",
        countriesSub: "海外出口版图",
      },
      summaryTag: "集团概览",
      summaryHeading: "从 1962 年家族工坊迈向一体化现代工业集团",
      readAboutLink: "了解发展历程与创始人故事",
      summaryBodyBefore:
        "Asia Group 为食品饮料、化妆品、日用家居、化工、物流仓储与基础设施建设提供高品质塑料包装与工程方案，赢得",
      summaryBodyStrong: "500+ B2B 企业客户",
      summaryBodyAfter:
        "及数十家印尼知名国民与跨国品牌的长期信赖。",
      exportCountriesLabel: "出口国家与地区：",
      pillarsTag: "一体化产业链",
      pillarsHeading: "Asia Group 三大核心业务支柱",
      pillarsAllLink: "查看全部 7 家成员企业",
      pillarCards: [
        {
          slug: "manufaktur",
          title: "Plastic Manufacture",
          subtitle: "精密塑料制造",
          image: "/images/web/pillar-manufacture.jpg",
          summary:
            "位于东爪哇与西爪哇的注塑与吹塑生产基地，为食品饮料、化妆品、化工及工业物流提供高质量包装产品。",
          entities: ["CV Asia", "PT Asia Pramulia Tbk", "PT Bioplast Unggul"],
        },
        {
          slug: "daur-ulang",
          title: "Recycling",
          subtitle: "塑料循环再生",
          image: "/images/web/pillar-recycling.jpg",
          summary:
            "位于岩望 Gunung Gangsir 占地 15 公顷的循环再生基地，将消费后及工业 PET、HDPE、PP 废塑料加工为高纯度再生原料，供应国内外市场。",
          entities: ["PT Asia Plastik"],
        },
        {
          slug: "perusahaan-dagang",
          title: "Trading Company",
          subtitle: "工业贸易与工程",
          image: "/images/web/pillar-trading.jpg",
          summary:
            "面向 500+ B2B 客户分销聚合物树脂原料，提供 PET 吹瓶机械设备，以及土木工程用土工合成材料、PVD 排水板与蓄排水格栅方案。",
          entities: [
            "PT Sinergi Abadi Plastik",
            "PT Yoewono Jaya Mandiri",
            "PT Jaya Inovatif Masindo",
          ],
        },
      ],
      credibilityTag: "行业公信力",
      credibilityHeading: "携手 60+ 行业领军合作伙伴 · 权威体系认证",
      credibilityBtn: "查看 67 家合作客户与认证详情",
    },
    about: {
      badge: "关于我们 · 1962–2025",
      h1: "六十余载塑料制造匠心传承",
      subtitle:
        "自 1962 年泗水 Sidodadi 起步的家族作坊，成长为涵盖塑料包装制造、循环再生及工业贸易的综合性集团，服务印尼全国与 7 个出口国家。",
      storeAlt: "1962 年泗水 Sidodadi 的 Asia Plastik 创始门店",
      storeLabel: "Asia Plastik · Sidodadi 144 号",
      techAndMarkets: "核心工艺与服务行业",
      visionTitle: "企业愿景",
      missionTitle: "企业使命",
      timelineTag: "发展里程碑 1982–2024",
      timelineHeading: "集团成长轨迹",
      timelineFilters: [
        { key: "Semua", label: "全部" },
        { key: "Manufaktur Plastik", label: "塑料制造" },
        { key: "Daur Ulang", label: "循环再生" },
        { key: "Perusahaan Dagang", label: "贸易与工程" },
        { key: "Warisan", label: "历史传承" },
      ],
      ctaTitle: "探索三大业务支柱与七家成员企业",
      ctaDesc: "深入了解塑料制造、循环再生与贸易工程板块的完整产能布局。",
      ctaBtn: "查看业务板块",
    },
    businessLines: {
      badge: "业务板块 · 三大支柱 · 七家成员企业",
      h1: "Asia Group 旗下成员企业",
      subtitle:
        "构建涵盖塑料制造、循环再生与贸易工程的一体化产业生态，生产与运营基地遍布泗水、诗都阿佐、岩望及唐格朗。",
      tabs: [
        { key: "Semua", label: "全部 (7)" },
        { key: "Manufaktur Plastik", label: "塑料制造 (3)" },
        { key: "Daur Ulang", label: "循环再生 (1)" },
        { key: "Perusahaan Dagang", label: "贸易与工程 (3)" },
      ],
      foundedPrefix: "创立年份",
      productsTitle: "核心产品与服务",
      ctaTitle: "希望浏览完整的产品实拍图库吗？",
      ctaDescPrefix: "查看精选",
      ctaDescSuffix: "款涵盖食品饮料、工业物流与交通安全的产品案例。",
      ctaBtn: "打开产品图库",
    },
    products: {
      badgePrefix: "产品图库 ·",
      badgeSuffix: "款产品",
      h1: "Asia Group 产品与包装矩阵",
      subtitle:
        "汇集 Asia Group 旗下六家企业的官方产品目录：食品与饮料包装、调味品罐、工业化工与物流容器、交通安全设施、饮料与 PET 吹瓶机械及原生塑料树脂粒子。",
      searchPlaceholder: "搜索产品（如：水桶、塑料桶、吹瓶机、PP）...",
      showingPrefix: "当前显示",
      showingSuffix: "款产品",
      emptyPrefix: "未找到匹配以下关键词的产品：",
      producedBy: "生产企业：",
      prevBtn: "上一个",
      nextBtn: "下一个",
      closeAriaPrefix: "关闭产品大图",
      categories: [
        {
          key: "Semua",
          label: "全部分类",
          description:
            "涵盖六家成员企业的包装容器、工业物流、饮料与 PET 机械设备及原生塑料树脂完整组合",
        },
        {
          key: "Kemasan Minuman & F&B",
          label: "饮料与餐饮包装",
          description:
            "PET 矿泉水大桶、透明易拉罐、果汁/咖啡/豆奶/甜品饮料瓶及食用油 PET 瓶。",
        },
        {
          key: "Toples & Kemasan Makanan",
          label: "食品与调味品罐",
          description:
            "撒粉调味瓶、广口香料罐、曲奇糕点罐、坚果罐与意面高身储存罐。",
        },
        {
          key: "Industri, Kimia & Logistik",
          label: "工业、化工与物流",
          description:
            "工业化工桶与 18L 食用油桶、内墙漆塑料桶、重型塑料托盘及工业周转筐。",
        },
        {
          key: "Infrastruktur & Keselamatan Jalan",
          label: "基建与道路安全",
          description: "互锁式水马隔离墩、反光交通锥及海洋渔业浮球。",
        },
        {
          key: "Mesin Kemasan & Minuman",
          label: "饮料与包装机械",
          description:
            "全自动饮料灌装整线（杀菌、吹灌旋一体机、三合一灌装线、码垛机）以及 PET 吹瓶与注塑设备。",
        },
        {
          key: "Biji Plastik (Virgin Resin)",
          label: "原生塑料颗粒树脂",
          description:
            "100% 原厂原生塑料粒子（PP、HDPE、LDPE、LLDPE），适用于注塑、吹塑、挤出与热成型工艺。",
        },
      ],
    },
    credibility: {
      badgePrefix: "资质认证与客户 ·",
      badgeMid: "项权威认证 ·",
      badgeSuffix: "+ 合作伙伴",
      h1: "官方资质认证与核心客户",
      subtitle:
        "通过经核验的质量管理、食品安全、清真认证与印尼本土化率 (TKDN) 标准，持续赋能印尼及海外出口领军品牌。",
      certsTag: "权威资质",
      certsHeading: "官方认证证书清单",
      certsHint: "点击任意证书缩略图可查看高清原件",
      customersTag: "合作伙伴",
      customersHeadingPrefix: "合作品牌与客户",
      searchPlaceholder: "搜索客户名称...",
      showingPrefix: "当前显示",
      showingMid: "/",
      showingSuffix: "家客户",
      emptyPrefix: "未找到匹配以下关键词的客户：",
      sectors: [
        { key: "Semua", label: "全部行业" },
        { key: "F&B & Konsumsi", label: "食品饮料与日消" },
        { key: "Kosmetik & Farmasi", label: "美妆与医药健康" },
        { key: "Kimia, Agrokimia & Cat", label: "化工、农化与涂料" },
        { key: "Manufaktur & Institusi", label: "制造业与机构" },
      ],
      csrTitle: "Asia Group 企业社会责任与可持续发展",
      csrDesc:
        "了解我们在 Kenjeran 海滩清理、Wonorejo 500 株红树林种植及敬老院、儿童公益探访方面的切实行动。",
      csrBtn: "前往 CSR 专题页",
    },
    certShowcase: {
      viewFull: "查看大图",
      zoomIn: "放大",
      holderIssuerLabel: "持证企业与颁发机构",
      validityLabel: "认证有效期",
      initialPrefix: "首次取证：",
      issuedPrefix: "签发日期：",
      untilPrefix: "有效期至：",
      locationLabel: "覆盖厂区地址",
      issuedBy: "颁发机构：",
      prevBtn: "上一张",
      nextBtn: "下一张",
      closeAria: "关闭证书预览",
    },
    csr: {
      badge: "CSR 与可持续发展 · 企业社会责任",
      h1: "社会公益关怀与自然生态保护",
      subtitleBefore: "秉持",
      subtitleAnd: "与",
      subtitleAfter:
        "的公益精神，PT Asia Pramulia Tbk (ASPRA) 与 PT Asia Plastik 长期投身泗水海岸生态守护与社区帮扶行动。",
      filters: [
        { key: "Semua", label: "全部公益项目" },
        { key: "Lingkungan", label: "环境保护支柱" },
        { key: "Sosial", label: "社会关怀支柱" },
      ],
      zoomIn: "放大查看",
      synergyTag: "绿色协同与循环经济",
      synergyHeading: "从海岸净滩行动到 15 公顷塑料循环再生",
      synergyBodyBefore: "集团的海岸环保行动与位于岩望 Gunung Gangsir 的",
      synergyBodyAfter:
        "工厂形成闭环协同，将消费后 PET、HDPE 与 PP 废塑料再生为高品质工业原料。",
      synergyBtn: "了解再生业务",
      locationPrefix: "地点：",
      prevBtn: "上一张",
      nextBtn: "下一张",
      closeAria: "关闭 CSR 图片预览",
    },
    contact: {
      badge: "联系我们 · 泗水集团总部",
      h1: "与 Asia Group 专业团队取得联系",
      officialTag: "官方联络信息",
      phoneLabel: "电话：",
      faxLabel: "传真：",
      mapTitle: "Jalan Rungkut Industri III/52, Surabaya",
      openMaps: "在地图中打开",
      mapAria: "Asia Group 位置地图 - 泗水 Rungkut 工业区 III/52 号",
      formTag: "B2B 商务询盘表单",
      formHeading: "提交报价咨询或合作需求",
      submittedTitle: "询盘摘要已准备就绪",
      submittedThanksPrefix: "感谢您，",
      submittedThanksMid: "。您面向",
      submittedThanksSuffix: "部门的咨询内容已整理完毕，可直接发送至集团官方邮箱。",
      summaryDivLabel: "业务部门：",
      summaryContactLabel: "联系方式：",
      summaryMessageLabel: "咨询内容：",
      sendEmailBtn: "通过邮件发送",
      newInquiryBtn: "填写新询盘",
      nameLabel: "您的姓名 *",
      namePlaceholder: "例如：陈先生 / Budi Santoso",
      companyLabel: "公司名称 *",
      companyPlaceholder: "例如：PT Maju Sejahtera",
      contactLabel: "邮箱 / 联系电话 *",
      contactPlaceholder: "例如：procurement@company.com / +62-812-xxxx-xxxx",
      divisionLabel: "意向对接部门 *",
      messageLabel: "留言 / 项目需求详情 *",
      messagePlaceholder:
        "请填写包装/产品规格、预计采购量、材质要求（PET/HDPE/PP）或合作意向...",
      submitBtn: "提交询盘",
      defaultCompany: "潜在合作伙伴",
      defaultContact: "网页咨询",
      emailGreetingPrefix: "您好，Asia Group 团队",
      emailFields: {
        name: "姓名",
        company: "公司名称",
        contact: "邮箱 / 电话",
        division: "意向部门",
        message: "留言内容",
      },
      divisions: [
        {
          value: "Plastic Manufacture",
          label: "塑料制造 (Plastic Manufacture)",
          summary:
            "食品饮料包装（瓶类、PET 水桶、调味罐）、化工桶、涂料桶、塑料托盘及模具定制。",
        },
        {
          value: "Recycling",
          label: "循环再生 (Recycling)",
          summary:
            "为印尼本土及海外制造商供应高质量再生 PET、HDPE 与 PP 原料。",
        },
        {
          value: "Trading",
          label: "贸易与工程 (Trading)",
          summary:
            "聚合物树脂原料分销（PE/PP/PET/ABS）、PET 吹瓶机械及土工合成材料。",
        },
      ],
    },
  },
};
