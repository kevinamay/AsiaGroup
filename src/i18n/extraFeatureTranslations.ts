import type { Locale } from "./LanguageContext";

export interface ExtraFeatureTexts {
  whatsapp: {
    buttonLabel: string;
    cardTitle: string;
    cardSubtitle: string;
    closeAria: string;
    selectDivisionPrompt: string;
    divisions: {
      key: "manufaktur" | "daur-ulang" | "trading";
      label: string;
      desc: string;
      prefillMessage: string;
    }[];
    openFormLink: string;
  };
  footprint: {
    tag: string;
    heading: string;
    subtitle: string;
    modePlants: string;
    modeExports: string;
    indonesiaHubLabel: string;
    exportHubLabel: string;
    viewOnMaps: string;
    viewEntities: string;
    requestExportQuote: string;
    exportMarkets: {
      id: string;
      name: string;
      region: string;
      focus: string;
      coords: { x: number; y: number };
    }[];
  };
  materialFaq: {
    tag: string;
    heading: string;
    subtitle: string;
    guideTabTitle: string;
    faqTabTitle: string;
    materials: {
      code: string;
      fullName: string;
      strength: string;
      applications: string;
      entities: string;
      ctaLabel: string;
    }[];
    faqs: {
      q: string;
      a: string;
    }[];
  };
  productsExtra: {
    materialFilterLabel: string;
    allMaterials: string;
    entityFilterLabel: string;
    allEntities: string;
    requestQuoteBtn: string;
    whatsappBtn: string;
    waPrefillPrefix: string;
    clearFilters: string;
  };
  businessExtra: {
    viewEntityProducts: string;
  };
  credibilityExtra: {
    statusLabel: string;
    activeStatus: string;
    renewalStatus: string;
    aspraTag: string;
    aspraHeading: string;
    aspraBadge: string;
    aspraSummary: string;
    aspraMetrics: { label: string; value: string }[];
    aspraLinkEntities: string;
    aspraLinkCsr: string;
    downloadProfileBtn: string;
  };
  contactExtra: {
    locationsTitle: string;
    prefillBannerPrefix: string;
    clearPrefill: string;
    copySummaryBtn: string;
    copiedSummaryBtn: string;
    whatsappSendBtn: string;
    referenceLabel: string;
    submittingBtn: string;
    errorBanner: string;
  };
  companyProfile: {
    backToSite: string;
    printPdfBtn: string;
    printHint: string;
    subtitle: string;
    overviewHeading: string;
    metrics: { label: string; value: string }[];
    pillarsHeading: string;
    entitiesHeading: string;
    certsHeading: string;
    marketsHeading: string;
    contactHeading: string;
    generatedNote: string;
  };
}

export const EXTRA_FEATURE_TEXTS: Record<Locale, ExtraFeatureTexts> = {
  id: {
    whatsapp: {
      buttonLabel: "Chat Sales B2B",
      cardTitle: "Konsultasi Cepat via WhatsApp",
      cardSubtitle: "Pilih divisi tujuan agar terhubung langsung dengan tim sales Asia Group.",
      closeAria: "Tutup widget WhatsApp",
      selectDivisionPrompt: "Pilih Topik / Divisi:",
      divisions: [
        {
          key: "manufaktur",
          label: "Plastic Manufacture",
          desc: "Botol PET, galon, toples, jerigen, ember cat, palet & custom mould.",
          prefillMessage:
            "Halo Tim Sales Asia Group (Divisi Plastic Manufacture), saya ingin berkonsultasi dan meminta penawaran kemasan plastik.",
        },
        {
          key: "daur-ulang",
          label: "Recycling (PT Asia Plastik)",
          desc: "Pasokan bahan baku daur ulang PET, HDPE, dan PP.",
          prefillMessage:
            "Halo Tim Asia Plastik (Divisi Recycling), saya ingin menanyakan ketersediaan dan spesifikasi bahan baku daur ulang.",
        },
        {
          key: "trading",
          label: "Trading (Siaplast / YJM / JIM)",
          desc: "Resin polimer, mesin PET blow-molding, & geosintetik PVD/draincell.",
          prefillMessage:
            "Halo Tim Trading Asia Group, saya membutuhkan informasi mengenai distribusi resin / mesin / geosintetik.",
        },
      ],
      openFormLink: "Atau isi formulir RFQ B2B lengkap",
    },
    footprint: {
      tag: "Jaringan Pabrik & Ekspor Global",
      heading: "4 Lokasi Manufaktur Indonesia & 7 Negara Ekspor",
      subtitle:
        "Klik titik lokasi di peta untuk melihat fasilitas produksi terintegrasi di Jawa Timur & Jawa Barat serta jangkauan pasar ekspor internasional Asia Group.",
      modePlants: "4 Fasilitas Indonesia",
      modeExports: "7 Negara Ekspor",
      indonesiaHubLabel: "Pusat Operasi & Pabrik Indonesia",
      exportHubLabel: "Jangkauan Pasar Ekspor",
      viewOnMaps: "Buka Peta & Kontak Lokasi",
      viewEntities: "Lihat Detail Entitas",
      requestExportQuote: "Ajukan Inquiry Ekspor",
      exportMarkets: [
        {
          id: "malaysia",
          name: "Malaysia",
          region: "Asia Tenggara",
          focus: "Kemasan F&B, kemasan industri & pasokan material polimer.",
          coords: { x: 175, y: 120 },
        },
        {
          id: "singapura",
          name: "Singapura",
          region: "Asia Tenggara",
          focus: "Mitra distribusi regional & standar mutu kemasan ekspor.",
          coords: { x: 192, y: 145 },
        },
        {
          id: "filipina",
          name: "Filipina",
          region: "Asia Tenggara",
          focus: "Kemasan minuman PET, toples pangan & suplai bahan baku.",
          coords: { x: 295, y: 82 },
        },
        {
          id: "vietnam",
          name: "Vietnam",
          region: "Asia Tenggara",
          focus: "Bahan baku daur ulang & solusi kemasan industri.",
          coords: { x: 205, y: 78 },
        },
        {
          id: "india",
          name: "India",
          region: "Asia Selatan",
          focus: "Kebutuhan resin polimer, bahan baku sirkular & industri.",
          coords: { x: 96, y: 86 },
        },
        {
          id: "australia",
          name: "Australia",
          region: "Oseania",
          focus: "Palet plastik ekspor, kemasan industri & standar food-grade.",
          coords: { x: 350, y: 248 },
        },
        {
          id: "afrika-selatan",
          name: "Afrika Selatan",
          region: "Afrika",
          focus: "Pasokan produk plastik manufaktur & material industri berdaya saing global.",
          coords: { x: 46, y: 235 },
        },
      ],
    },
    materialFaq: {
      tag: "Panduan Teknis & FAQ B2B",
      heading: "Memilih Material & Solusi Kemasan yang Tepat",
      subtitle:
        "Pelajari karakteristik resin utama kami dan jawaban atas pertanyaan umum mitra industri sebelum mengajukan penawaran.",
      guideTabTitle: "Panduan Material Resin",
      faqTabTitle: "Pertanyaan Umum (FAQ)",
      materials: [
        {
          code: "PET",
          fullName: "Polyethylene Terephthalate",
          strength:
            "Kejernihan tinggi seperti kaca, penghalang oksigen baik, ringan, dan cocok untuk botol/toples display.",
          applications:
            "Galon air mineral, PET can minuman segar/kopi, botol jus, botol minyak goreng, & toples kue/bumbu.",
          entities: "CV Asia · PT Asia Pramulia Tbk · PT Bioplast Unggul",
          ctaLabel: "Lihat Produk PET",
        },
        {
          code: "HDPE",
          fullName: "High-Density Polyethylene",
          strength:
            "Tahan benturan, tahan bahan kimia keras/agrokimia, kokoh saat ditumpuk, dan aman untuk pangan.",
          applications:
            "Jerigen minyak goreng 18L, jerigen kimia (Anti Foam), palet plastik, keranjang industri, & road barrier.",
          entities: "CV Asia · PT Bioplast Unggul · PT Asia Plastik (Daur Ulang)",
          ctaLabel: "Lihat Produk HDPE",
        },
        {
          code: "PP",
          fullName: "Polypropylene",
          strength:
            "Tahan panas pengisian hangat (hot-fill), kuat secara struktural, mendukung label IML, & fleksibel untuk tutup/ember.",
          applications:
            "Ember cat (wall paint pail), tutup flip-top bumbu, kemasan industri tahan panas, & komponen manufaktur.",
          entities: "CV Asia · PT Asia Pramulia Tbk · PT Sinergi Abadi Plastik",
          ctaLabel: "Lihat Produk PP",
        },
      ],
      faqs: [
        {
          q: "Apakah Asia Group melayani pembuatan kemasan custom (cetakan/mould khusus merek)?",
          a: "Ya. PT Asia Pramulia Tbk (ASPRA) dan PT Bioplast Unggul melayani pilihan kemasan standar (catalog) maupun kemasan custom sesuai bentuk, kapasitas, dan identitas merek Anda melalui proses injection moulding maupun blow moulding.",
        },
        {
          q: "Apa saja jaminan keamanan pangan & standar mutu produk kemasan?",
          a: "Fasilitas grup telah tersertifikasi ISO 9001:2015 (CV Asia), HACCP untuk keamanan pangan (PT Asia Pramulia), Halal BPJPH, standar resin food-grade (EU/FDA/BPOM), serta sertifikasi TKDN Kemenperin (48,51% untuk Botol PET warna).",
        },
        {
          q: "Apakah Asia Group hanya memproduksi kemasan jadi atau juga menjual bahan baku & mesin?",
          a: "Terintegrasi dari hulu ke hilir: selain kemasan jadi, PT Sinergi Abadi Plastik (Siaplast) mendistribusikan resin PE/PP/PET/HDPE/LDPE/LLDPE/ABS untuk 500+ klien B2B, PT Asia Plastik memasok bahan baku daur ulang PET/HDPE/PP, PT Jaya Inovatif Masindo (JIM) menyediakan mesin PET blow-molding, dan YJM memproduksi PVD/draincell serta geosintetik.",
        },
        {
          q: "Bagaimana cara mengajukan permintaan penawaran (RFQ) atau sampel produk?",
          a: "Anda dapat menekan tombol 'Minta Penawaran' langsung dari kartu/detail produk di halaman Galeri Produk, menghubungi kami via WhatsApp Sales per divisi, atau mengisi Formulir Inquiry B2B di halaman Hubungi Kami.",
        },
      ],
    },
    productsExtra: {
      materialFilterLabel: "Material:",
      allMaterials: "Semua Material",
      entityFilterLabel: "Entitas:",
      allEntities: "Semua Entitas",
      requestQuoteBtn: "Minta Penawaran",
      whatsappBtn: "Tanya via WhatsApp",
      waPrefillPrefix:
        "Halo Tim Sales Asia Group, saya tertarik dan ingin meminta penawaran untuk produk:",
      clearFilters: "Reset Filter",
    },
    businessExtra: {
      viewEntityProducts: "Lihat Produk Entitas Ini",
    },
    credibilityExtra: {
      statusLabel: "Status Kepatuhan",
      activeStatus: "Aktif & Terverifikasi",
      renewalStatus: "Terverifikasi · Pembaruan Berkala",
      aspraTag: "Perusahaan Terbuka (Emiten Publik)",
      aspraHeading: "PT Asia Pramulia Tbk (ASPRA) — Tata Kelola & Ekspansi",
      aspraBadge: "Didirikan 1991 · Sidoarjo & Gunung Gangsir",
      aspraSummary:
        "Sebagai entitas terbuka (Tbk) dalam ekosistem Asia Group, PT Asia Pramulia Tbk (ASPRA) menggabungkan standar tata kelola korporat modern, sertifikasi keamanan pangan HACCP, ekspansi pabrik galon PET Gunung Gangsir (2024), serta program keberlanjutan pesisir dan sosial di Jawa Timur.",
      aspraMetrics: [
        { label: "Tahun Berdiri", value: "1991 (ex PT Naralex)" },
        { label: "Standar Keamanan Pangan", value: "HACCP Certified" },
        { label: "Ekspansi Terbaru", value: "Pabrik Galon PET (2024)" },
        { label: "Fokus CSR", value: "Kenjeran, Wonorejo & Sosial" },
      ],
      aspraLinkEntities: "Profil Lengkap ASPRA",
      aspraLinkCsr: "Lihat Program CSR ASPRA",
      downloadProfileBtn: "Unduh / Cetak Company Profile (PDF)",
    },
    contactExtra: {
      locationsTitle: "Pilih Lokasi Fasilitas Asia Group:",
      prefillBannerPrefix: "Inquiry Produk Terpilih:",
      clearPrefill: "Hapus Pilihan",
      copySummaryBtn: "Salin Teks Penawaran",
      copiedSummaryBtn: "Tersalin!",
      whatsappSendBtn: "Lanjutkan via WhatsApp",
      referenceLabel: "Nomor Referensi:",
      submittingBtn: "Mengirim Inquiry...",
      errorBanner:
        "Mohon lengkapi seluruh kolom wajib atau coba kembali beberapa saat lagi.",
    },
    companyProfile: {
      backToSite: "Kembali ke Beranda",
      printPdfBtn: "Simpan sebagai PDF / Cetak",
      printHint:
        "Gunakan tombol ini lalu pilih 'Save as PDF' / 'Simpan sebagai PDF' di dialog cetak browser Anda.",
      subtitle:
        "Profil Perusahaan Resmi · Manufaktur Plastik Terintegrasi Sejak 1962",
      overviewHeading: "Profil & Sejarah Singkat Grup",
      metrics: [
        { label: "Asal Mula", value: "Sidodadi 1962" },
        { label: "Pengalaman", value: "40+ Tahun" },
        { label: "Entitas Aktif", value: "7 Anak Perusahaan" },
        { label: "Ekspor", value: "7 Negara" },
      ],
      pillarsHeading: "Tiga Pilar Bisnis Terintegrasi",
      entitiesHeading: "Daftar Anak Perusahaan (7 Entitas)",
      certsHeading: "Sertifikasi & Standar Mutu Resmi",
      marketsHeading: "Jangkauan Pasar Ekspor",
      contactHeading: "Kantor Pusat & Kontak Resmi",
      generatedNote:
        "Dokumen ini disusun dari data resmi Asia Group (Jalan Rungkut Industri III/52, Surabaya).",
    },
  },

  en: {
    whatsapp: {
      buttonLabel: "Chat B2B Sales",
      cardTitle: "Quick Inquiry via WhatsApp",
      cardSubtitle:
        "Select a target division to connect directly with Asia Group's sales team.",
      closeAria: "Close WhatsApp widget",
      selectDivisionPrompt: "Select Division / Topic:",
      divisions: [
        {
          key: "manufaktur",
          label: "Plastic Manufacture",
          desc: "PET bottles, gallons, jars, jerrycans, paint pails, pallets & custom moulds.",
          prefillMessage:
            "Hello Asia Group Sales Team (Plastic Manufacture Division), I would like to inquire and request a quotation for plastic packaging.",
        },
        {
          key: "daur-ulang",
          label: "Recycling (PT Asia Plastik)",
          desc: "Recycled PET, HDPE, and PP raw material supply.",
          prefillMessage:
            "Hello PT Asia Plastik Team (Recycling Division), I would like to inquire about recycled resin raw materials.",
        },
        {
          key: "trading",
          label: "Trading (Siaplast / YJM / JIM)",
          desc: "Polymer resins, PET blow-molding machinery, and PVD/draincell geosynthetics.",
          prefillMessage:
            "Hello Asia Group Trading Team, I would like information regarding resin distribution / machinery / geosynthetics.",
        },
      ],
      openFormLink: "Or fill out the full B2B RFQ form",
    },
    footprint: {
      tag: "Plant Network & Global Exports",
      heading: "4 Indonesian Manufacturing Hubs & 7 Export Markets",
      subtitle:
        "Click any marker to inspect Asia Group's integrated plants across East and West Java alongside our international export destinations.",
      modePlants: "4 Indonesia Plants",
      modeExports: "7 Export Markets",
      indonesiaHubLabel: "Indonesian Plants & Operations",
      exportHubLabel: "Global Export Footprint",
      viewOnMaps: "Open Location & Map",
      viewEntities: "View Subsidiary Details",
      requestExportQuote: "Request Export Quote",
      exportMarkets: [
        {
          id: "malaysia",
          name: "Malaysia",
          region: "Southeast Asia",
          focus: "F&B packaging, industrial containers & polymer material supply.",
          coords: { x: 175, y: 120 },
        },
        {
          id: "singapura",
          name: "Singapore",
          region: "Southeast Asia",
          focus: "Regional distribution partnerships & export-grade quality standards.",
          coords: { x: 192, y: 145 },
        },
        {
          id: "filipina",
          name: "Philippines",
          region: "Southeast Asia",
          focus: "PET beverage packaging, food jars & raw material supply.",
          coords: { x: 295, y: 82 },
        },
        {
          id: "vietnam",
          name: "Vietnam",
          region: "Southeast Asia",
          focus: "Recycled raw feedstocks & industrial packaging solutions.",
          coords: { x: 205, y: 78 },
        },
        {
          id: "india",
          name: "India",
          region: "South Asia",
          focus: "Polymer resins, circular recycled feedstocks & industrial supply.",
          coords: { x: 96, y: 86 },
        },
        {
          id: "australia",
          name: "Australia",
          region: "Oceania",
          focus: "Export plastic pallets, industrial logistics & food-grade packaging.",
          coords: { x: 350, y: 248 },
        },
        {
          id: "afrika-selatan",
          name: "South Africa",
          region: "Africa",
          focus: "Globally competitive manufactured plastic packaging & industrial products.",
          coords: { x: 46, y: 235 },
        },
      ],
    },
    materialFaq: {
      tag: "Technical Guide & B2B FAQ",
      heading: "Choosing the Right Resin & Packaging Solution",
      subtitle:
        "Compare our core polymer resins and review common B2B procurement answers before requesting a quotation.",
      guideTabTitle: "Polymer Material Guide",
      faqTabTitle: "B2B Frequently Asked Questions",
      materials: [
        {
          code: "PET",
          fullName: "Polyethylene Terephthalate",
          strength:
            "Glass-like clarity, strong oxygen barrier, lightweight durability, and ideal shelf presentation.",
          applications:
            "PET water gallons, transparent beverage cans, juice & coffee bottles, cooking oil bottles & food jars.",
          entities: "CV Asia · PT Asia Pramulia Tbk · PT Bioplast Unggul",
          ctaLabel: "Browse PET Products",
        },
        {
          code: "HDPE",
          fullName: "High-Density Polyethylene",
          strength:
            "High impact resistance, strong chemical tolerance, stable stacking performance, and food-safe grades.",
          applications:
            "18L cooking oil jerrycans, chemical jerrycans (Anti Foam), heavy pallets, industrial crates & road barriers.",
          entities: "CV Asia · PT Bioplast Unggul · PT Asia Plastik (Recycling)",
          ctaLabel: "Browse HDPE Products",
        },
        {
          code: "PP",
          fullName: "Polypropylene",
          strength:
            "Heat resistance for warm-fill applications, structural rigidity, IML label compatibility, and versatile closures.",
          applications:
            "Wall paint pails, spice shaker flip-top caps, heat-resistant containers & industrial parts.",
          entities: "CV Asia · PT Asia Pramulia Tbk · PT Sinergi Abadi Plastik",
          ctaLabel: "Browse PP Products",
        },
      ],
      faqs: [
        {
          q: "Does Asia Group manufacture custom packaging with bespoke brand moulds?",
          a: "Yes. Both PT Asia Pramulia Tbk (ASPRA) and PT Bioplast Unggul support catalog standard items as well as custom-designed moulds tailored to your volume, shape, and brand identity via injection and blow moulding.",
        },
        {
          q: "What quality and food-safety certifications cover your packaging?",
          a: "Group facilities maintain ISO 9001:2015 (CV Asia), HACCP food-safety management (PT Asia Pramulia), BPJPH Halal certification, EU/US FDA/BPOM food-grade resin compliance, and Ministry of Industry TKDN certification (48.51% for colored PET bottles).",
        },
        {
          q: "Do you only supply finished packaging, or also resins, recycled feedstocks, and machinery?",
          a: "We are vertically integrated: PT Sinergi Abadi Plastik (Siaplast) distributes PE, PP, PET, HDPE, LDPE, LLDPE, and ABS resins to 500+ B2B clients; PT Asia Plastik produces recycled PET/HDPE/PP feedstocks; PT Jaya Inovatif Masindo (JIM) supplies PET blow-molding machines; and YJM manufactures PVD, draincell, and geosynthetics.",
        },
        {
          q: "How can I request a formal quotation (RFQ) or sample?",
          a: "Click 'Request Quote' directly on any product card/lightbox in our Product Gallery, message our sales team via WhatsApp by division, or submit the B2B Inquiry Form on the Contact Us page.",
        },
      ],
    },
    productsExtra: {
      materialFilterLabel: "Material:",
      allMaterials: "All Materials",
      entityFilterLabel: "Subsidiary:",
      allEntities: "All Entities",
      requestQuoteBtn: "Request Quote",
      whatsappBtn: "Inquire via WhatsApp",
      waPrefillPrefix:
        "Hello Asia Group Sales Team, I would like to request a quotation for:",
      clearFilters: "Reset Filters",
    },
    businessExtra: {
      viewEntityProducts: "View Products by This Entity",
    },
    credibilityExtra: {
      statusLabel: "Compliance Status",
      activeStatus: "Active & Verified",
      renewalStatus: "Verified · Periodic Renewal",
      aspraTag: "Publicly Listed Entity",
      aspraHeading: "PT Asia Pramulia Tbk (ASPRA) — Governance & Growth",
      aspraBadge: "Founded 1991 · Sidoarjo & Gunung Gangsir",
      aspraSummary:
        "As the publicly listed subsidiary (Tbk) within Asia Group, PT Asia Pramulia Tbk (ASPRA) combines modern corporate governance, HACCP food-safety certification, its 2024 Gunung Gangsir PET water gallon plant expansion, and active environmental/social CSR initiatives across East Java.",
      aspraMetrics: [
        { label: "Established", value: "1991 (ex PT Naralex)" },
        { label: "Food Safety", value: "HACCP Certified" },
        { label: "Latest Expansion", value: "PET Gallon Plant (2024)" },
        { label: "CSR Focus", value: "Kenjeran, Wonorejo & Care" },
      ],
      aspraLinkEntities: "Full ASPRA Profile",
      aspraLinkCsr: "View ASPRA CSR Programs",
      downloadProfileBtn: "Download / Print Company Profile (PDF)",
    },
    contactExtra: {
      locationsTitle: "Select an Asia Group Facility:",
      prefillBannerPrefix: "Selected Product Inquiry:",
      clearPrefill: "Clear",
      copySummaryBtn: "Copy RFQ Summary",
      copiedSummaryBtn: "Copied!",
      whatsappSendBtn: "Continue on WhatsApp",
      referenceLabel: "Reference ID:",
      submittingBtn: "Submitting Inquiry...",
      errorBanner:
        "Please complete all required fields or try again shortly.",
    },
    companyProfile: {
      backToSite: "Back to Home",
      printPdfBtn: "Save as PDF / Print Brochure",
      printHint:
        "Click this button and choose 'Save as PDF' in your browser's print dialog.",
      subtitle:
        "Official Corporate Profile · Integrated Plastic Manufacturing Since 1962",
      overviewHeading: "Group Overview & Heritage",
      metrics: [
        { label: "Origin", value: "Sidodadi 1962" },
        { label: "Experience", value: "40+ Years" },
        { label: "Subsidiaries", value: "7 Active Entities" },
        { label: "Exports", value: "7 Countries" },
      ],
      pillarsHeading: "Three Integrated Business Pillars",
      entitiesHeading: "Group Subsidiaries (7 Active Entities)",
      certsHeading: "Official Certifications & Quality Standards",
      marketsHeading: "Export Markets",
      contactHeading: "Head Office & Official Contacts",
      generatedNote:
        "Compiled from official Asia Group records (Jalan Rungkut Industri III/52, Surabaya).",
    },
  },

  zh: {
    whatsapp: {
      buttonLabel: "WhatsApp 商务咨询",
      cardTitle: "WhatsApp 快速对接",
      cardSubtitle: "请选择意向业务部门，直接与 Asia Group 销售团队取得联系。",
      closeAria: "关闭 WhatsApp 窗口",
      selectDivisionPrompt: "选择咨询部门：",
      divisions: [
        {
          key: "manufaktur",
          label: "塑料制造 (Plastic Manufacture)",
          desc: "PET 瓶罐、饮用水大桶、化工桶、涂料桶、塑料托盘及定制模具。",
          prefillMessage:
            "您好 Asia Group 销售团队（塑料制造部门），我想咨询塑料包装产品并申请报价。",
        },
        {
          key: "daur-ulang",
          label: "循环再生 (PT Asia Plastik)",
          desc: "再生 PET、HDPE 与 PP 工业原料供应。",
          prefillMessage:
            "您好 PT Asia Plastik 团队（循环再生部门），我想咨询再生塑料原料规格与供货报价。",
        },
        {
          key: "trading",
          label: "贸易与工程 (Siaplast / YJM / JIM)",
          desc: "聚合物树脂、PET 吹瓶机械及 PVD/蓄排水格栅土工材料。",
          prefillMessage:
            "您好 Asia Group 贸易团队，我想了解聚合物树脂 / 吹瓶设备 / 土工材料的相关方案。",
        },
      ],
      openFormLink: "或填写完整 B2B 在线询盘表单",
    },
    footprint: {
      tag: "制造基地网络与全球出口版图",
      heading: "印尼 4 大生产基地 & 7 个海外出口国家",
      subtitle:
        "点击地图上的任意坐标点，查看 Asia Group 在东爪哇与西爪哇的一体化工厂布局及国际出口市场分布。",
      modePlants: "4 座印尼基地",
      modeExports: "7 个出口市场",
      indonesiaHubLabel: "印度尼西亚工厂与运营中心",
      exportHubLabel: "海外出口市场分布",
      viewOnMaps: "查看位置地图与联络方式",
      viewEntities: "查看成员企业详情",
      requestExportQuote: "提交出口采购询盘",
      exportMarkets: [
        {
          id: "malaysia",
          name: "马来西亚",
          region: "东南亚",
          focus: "食品饮料包装、工业容器及聚合物原料供应。",
          coords: { x: 175, y: 120 },
        },
        {
          id: "singapura",
          name: "新加坡",
          region: "东南亚",
          focus: "区域贸易分销合作与符合国际标准的出口级包装。",
          coords: { x: 192, y: 145 },
        },
        {
          id: "filipina",
          name: "菲律宾",
          region: "东南亚",
          focus: "PET 饮料包装容器、食品罐与原料贸易。",
          coords: { x: 295, y: 82 },
        },
        {
          id: "vietnam",
          name: "越南",
          region: "东南亚",
          focus: "循环再生塑料原料及工业级包装产品。",
          coords: { x: 205, y: 78 },
        },
        {
          id: "india",
          name: "印度",
          region: "南亚",
          focus: "聚合物树脂供应、循环再生粒料与工业制造需求。",
          coords: { x: 96, y: 86 },
        },
        {
          id: "australia",
          name: "澳大利亚",
          region: "大洋洲",
          focus: "出口级重型塑料托盘、工业物流容器与食品级包装。",
          coords: { x: 350, y: 248 },
        },
        {
          id: "afrika-selatan",
          name: "南非",
          region: "非洲",
          focus: "具有全球竞争力的塑料包装制品与工业材料供应。",
          coords: { x: 46, y: 235 },
        },
      ],
    },
    materialFaq: {
      tag: "技术选型指南 & 常见问题",
      heading: "塑料材质选型指南与 B2B 常见问题",
      subtitle:
        "在提交采购询盘前，快速对比核心树脂材质特性并查看企业合作常见解答。",
      guideTabTitle: "核心树脂材质指南",
      faqTabTitle: "B2B 合作常见问题 (FAQ)",
      materials: [
        {
          code: "PET",
          fullName: "聚对苯二甲酸乙二醇酯",
          strength: "具备媲美玻璃的高透明度、优异阻氧性能与轻量化结构，货架展示效果极佳。",
          applications: "PET 饮用水大桶、透明易拉罐、果汁与咖啡瓶、食用油瓶、曲奇及香料罐。",
          entities: "CV Asia · PT Asia Pramulia Tbk · PT Bioplast Unggul",
          ctaLabel: "筛选 PET 产品",
        },
        {
          code: "HDPE",
          fullName: "高密度聚乙烯",
          strength: "抗冲击性强、耐酸碱及化工溶剂、堆码承重稳定且符合食品接触级安全要求。",
          applications: "18L 食用油桶、化工桶（消泡剂等）、重型塑料托盘、工业周转筐及水马隔离墩。",
          entities: "CV Asia · PT Bioplast Unggul · PT Asia Plastik（循环再生）",
          ctaLabel: "筛选 HDPE 产品",
        },
        {
          code: "PP",
          fullName: "聚丙烯",
          strength: "耐温性优良（适用热灌装）、结构刚性高、支持模内贴标 (IML) 及各类功能性瓶盖。",
          applications: "乳胶漆桶、调味罐翻盖、耐热食品工业容器及注塑工程部件。",
          entities: "CV Asia · PT Asia Pramulia Tbk · PT Sinergi Abadi Plastik",
          ctaLabel: "筛选 PP 产品",
        },
      ],
      faqs: [
        {
          q: "Asia Group 是否支持客户专属模具定制（Custom Packaging）？",
          a: "支持。PT Asia Pramulia Tbk (ASPRA) 与 PT Bioplast Unggul 均同时提供目录标准品及客户专模定制服务，可根据您的容量、外观与品牌规范通过注塑或吹塑工艺量身开发。",
        },
        {
          q: "产品在食品安全与质量管理方面有哪些权威认证？",
          a: "集团旗下基地持有 ISO 9001:2015 质量体系认证（CV Asia）、HACCP 食品安全认证（PT Asia Pramulia）、BPJPH 官方清真认证、符合欧盟/美国 FDA/印尼 BPOM 标准的食品级树脂合规证明，以及印尼工业部 TKDN 本土化率认证（彩色 PET 瓶达 48.51%）。",
        },
        {
          q: "除了成品包装外，集团是否也供应原料树脂、再生料或生产机器？",
          a: "是的，集团实现全产业链整合：Siaplast 面向 500+ B2B 客户分销 PE/PP/PET/HDPE/LDPE/LLDPE/ABS 树脂；PT Asia Plastik 供应再生 PET/HDPE/PP 原料；JIM 供应 PET 吹瓶机器；YJM 供应并自主生产 PVD 排水板、蓄排水格栅与土工合成材料。",
        },
        {
          q: "如何快速获取产品报价（RFQ）或样品？",
          a: "您可以直接在产品图库点击任一产品上的“申请报价”，或使用右下角 WhatsApp 按部门快速对话，亦可在“联系我们”页面提交完整的 B2B 询盘表单。",
        },
      ],
    },
    productsExtra: {
      materialFilterLabel: "材质筛选：",
      allMaterials: "全部材质",
      entityFilterLabel: "生产企业：",
      allEntities: "全部企业",
      requestQuoteBtn: "申请报价",
      whatsappBtn: "WhatsApp 询价",
      waPrefillPrefix: "您好 Asia Group 销售团队，我想咨询并获取以下产品的报价：",
      clearFilters: "重置筛选",
    },
    businessExtra: {
      viewEntityProducts: "查看该企业生产的产品",
    },
    credibilityExtra: {
      statusLabel: "合规状态",
      activeStatus: "有效且已认证",
      renewalStatus: "已认证 · 定期续期更新",
      aspraTag: "印度尼西亚上市企业 (Tbk)",
      aspraHeading: "PT Asia Pramulia Tbk (ASPRA) — 公司治理与产能扩展",
      aspraBadge: "创立于 1991 · 诗都阿佐与 Gunung Gangsir",
      aspraSummary:
        "作为 Asia Group 旗下公众上市成员企业（Tbk），PT Asia Pramulia Tbk (ASPRA) 将现代上市治理标准、HACCP 食品安全认证、2024 年 Gunung Gangsir PET 水桶新厂投产以及东爪哇环保公益 CSR 实践融为一体。",
      aspraMetrics: [
        { label: "创立年份", value: "1991（前身 PT Naralex）" },
        { label: "食品安全", value: "HACCP 认证工厂" },
        { label: "最新扩产", value: "PET 饮水大桶新厂 (2024)" },
        { label: "CSR 重点", value: "Kenjeran 净滩与红树林保护" },
      ],
      aspraLinkEntities: "查看 ASPRA 完整简介",
      aspraLinkCsr: "查看 ASPRA CSR 公益项目",
      downloadProfileBtn: "下载 / 打印集团宣传册 (PDF)",
    },
    contactExtra: {
      locationsTitle: "选择查看 Asia Group 厂区位置：",
      prefillBannerPrefix: "已选咨询产品：",
      clearPrefill: "清除",
      copySummaryBtn: "复制询盘文本",
      copiedSummaryBtn: "已复制!",
      whatsappSendBtn: "转至 WhatsApp 发送",
      referenceLabel: "咨询参考号：",
      submittingBtn: "正在提交询盘...",
      errorBanner: "请填写所有必填项，或稍后再试。",
    },
    companyProfile: {
      backToSite: "返回网站首页",
      printPdfBtn: "保存为 PDF / 打印简介",
      printHint: "点击此按钮后，请在浏览器打印窗口中选择“另存为 PDF / Save as PDF”。",
      subtitle: "官方企业宣传册 · 始于 1962 年的一体化塑料制造集团",
      overviewHeading: "集团概览与发展历程",
      metrics: [
        { label: "创始起源", value: "1962 年 Sidodadi" },
        { label: "行业经验", value: "40+ 年" },
        { label: "成员企业", value: "7 家实业子公司" },
        { label: "出口覆盖", value: "7 个国家" },
      ],
      pillarsHeading: "三大核心业务支柱",
      entitiesHeading: "集团成员企业名录（7 家）",
      certsHeading: "官方权威认证与标准",
      marketsHeading: "海外出口市场",
      contactHeading: "集团总部与官方联络方式",
      generatedNote:
        "本资料依据 Asia Group 官方档案整理（Jalan Rungkut Industri III/52, Surabaya）。",
    },
  },
};
