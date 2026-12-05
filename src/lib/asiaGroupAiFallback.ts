import { Locale } from "@/i18n/LanguageContext";
import { getLocalizedAsiaGroupData } from "@/i18n/localizedData";
import { PLANT_LOCATIONS } from "@/config/siteConfig";

export interface AiLinkChip {
  label: string;
  href: string;
}

export interface AiReplyResult {
  reply: string;
  links: AiLinkChip[];
  suggestions: string[];
  mode: "gemini" | "assistant";
}

function normalizeQuery(text: string): string {
  return text.toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, " ");
}

function includesAny(q: string, keywords: string[]): boolean {
  return keywords.some((kw) => q.includes(kw));
}

export function buildGroundedContextSummary(locale: Locale): string {
  const data = getLocalizedAsiaGroupData(locale);

  const subsidiariesText = data.subsidiaries
    .map(
      (s) =>
        `- ${s.name} (${s.shortName}, est. ${s.established}, ${s.categoryLabel}, ${s.location}): ${s.tagline}. Highlights: ${s.highlights.join("; ")}. Products/Focus: ${(s.productList ?? s.materialsOrFocus).join(", ")}`
    )
    .join("\n");

  const productsText = data.galleryProducts
    .map(
      (p) =>
        `- ${p.name} [${p.categoryLabel} | Material: ${p.material} | Entity: ${p.entity}]: ${p.description}`
    )
    .join("\n");

  const certsText = data.certifications
    .map(
      (c) =>
        `- ${c.name} (${c.holder}, Issuer: ${c.issuer}, ID: ${c.identifier}): ${c.scope}`
    )
    .join("\n");

  const plantsText = PLANT_LOCATIONS.map(
    (loc) =>
      `- ${loc.title[locale]} (${loc.entities}): ${loc.address} — ${loc.focus[locale]}`
  ).join("\n");

  const csrText = data.csrInitiatives
    .map((c) => `- ${c.title} (${c.entity}, ${c.location}): ${c.summary}`)
    .join("\n");

  return [
    `COMPANY: ${data.brand.name} — ${data.brand.tagline}`,
    `ORIGIN & FOUNDER: Founded ${data.brand.foundedYear} in ${data.brand.origin}. Founder: ${data.founder.name} (${data.founder.birth}). Vision: ${data.founder.vision}. Mission: ${data.founder.mission}.`,
    `EXPERIENCE & EXPORT: ${data.brand.experienceLabel}. Markets: ${data.brand.exportMarkets.join(", ")}.`,
    `CONTACT: ${data.contact.address} | Phone: ${data.contact.phone} | Fax: ${data.contact.fax} | Email: ${data.contact.email} | Website: ${data.contact.website}. Commitment: ${data.contact.commitment}`,
    "",
    "7 SUBSIDIARIES:",
    subsidiariesText,
    "",
    "4 MANUFACTURING HUBS:",
    plantsText,
    "",
    "5 CERTIFICATIONS:",
    certsText,
    "",
    `CUSTOMERS (${data.customerLogos.length}+ B2B Partners, 500+ resin B2B clients): ${data.customerLogos.map((c) => c.name).slice(0, 20).join(", ")}, and more.`,
    "",
    "28 GALLERY PRODUCTS:",
    productsText,
    "",
    "CSR INITIATIVES:",
    csrText,
  ].join("\n");
}

const DEFAULT_SUGGESTIONS: Record<Locale, string[]> = {
  id: [
    "Produk kemasan apa saja yang tersedia?",
    "Apa saja 7 anak perusahaan Asia Group?",
    "Sertifikasi mutu & food grade apa yang dimiliki?",
    "Bagaimana cara minta penawaran / RFQ?",
  ],
  en: [
    "What packaging products do you manufacture?",
    "Tell me about Asia Group's 7 subsidiaries",
    "Which quality & food-safety certifications do you hold?",
    "How can I request a B2B quotation (RFQ)?",
  ],
  zh: [
    "集团提供哪些塑料包装与工业产品？",
    "Asia Group 旗下有哪 7 家成员企业？",
    "拥有哪些质量与食品安全认证？",
    "如何申请产品报价 (RFQ)？",
  ],
};

export function generateGroundedFallbackReply(
  userMessage: string,
  locale: Locale
): AiReplyResult {
  const data = getLocalizedAsiaGroupData(locale);
  const q = normalizeQuery(userMessage);

  // 1. Greeting
  if (
    includesAny(q, [
      "halo",
      "hai",
      "hello",
      "hi ",
      "selamat",
      "good morning",
      "good afternoon",
      "你好",
      "您好",
    ]) &&
    q.trim().length < 24
  ) {
    if (locale === "en") {
      return {
        reply:
          "Hello! I am the Asia Group AI Assistant. I can help you explore our plastic packaging products (PET, HDPE, PP), our 7 subsidiaries, ISO/HACCP/Halal/Food Grade/TKDN certifications, factory locations, export markets, and B2B quotation requests.",
        links: [
          { label: "Explore Business Pillars", href: "/lini-bisnis" },
          { label: "Product Gallery", href: "/produk" },
        ],
        suggestions: DEFAULT_SUGGESTIONS.en,
        mode: "assistant",
      };
    }
    if (locale === "zh") {
      return {
        reply:
          "您好！我是 Asia Group 智能助手。我可以为您介绍集团的塑料包装产品（PET、HDPE、PP）、旗下 7 家成员企业、ISO/HACCP/Halal/食品级/TKDN 认证、4 座印尼厂区、7 个出口市场以及 B2B 询价方式。",
        links: [
          { label: "探索业务板块", href: "/lini-bisnis" },
          { label: "浏览产品图库", href: "/produk" },
        ],
        suggestions: DEFAULT_SUGGESTIONS.zh,
        mode: "assistant",
      };
    }
    return {
      reply:
        "Halo! Saya Asisten AI Asia Group. Saya siap membantu Anda menanyakan seputar produk kemasan plastik (PET, HDPE, PP), 7 anak perusahaan, sertifikasi resmi (ISO 9001:2015, HACCP, Halal, Food Grade, TKDN), lokasi pabrik, maupun cara pengajuan penawaran B2B.",
      links: [
        { label: "Jelajahi Lini Bisnis", href: "/lini-bisnis" },
        { label: "Galeri Produk", href: "/produk" },
      ],
      suggestions: DEFAULT_SUGGESTIONS.id,
      mode: "assistant",
    };
  }

  // 2. RFQ / Quote / Contact / Price / Order / WhatsApp
  if (
    includesAny(q, [
      "harga",
      "penawaran",
      "quote",
      "rfq",
      "pesan",
      "beli",
      "order",
      "kontak",
      "hubungi",
      "telepon",
      "email",
      "whatsapp",
      "wa ",
      "sampel",
      "sample",
      "moq",
      "报价",
      "询价",
      "价格",
      "联系",
      "订购",
      "样品",
    ])
  ) {
    if (locale === "en") {
      return {
        reply: `To request a B2B quotation, custom mould consultation, or product sample:\n• Fill out our B2B Inquiry Form at /hubungi-kami (supports Plastic Manufacture, Recycling, and Trading divisions)\n• Phone: ${data.contact.phone} | Fax: ${data.contact.fax}\n• Official Email: ${data.contact.email}\n• Head Office: ${data.contact.address}\n\nYou can also click "Request Quote" directly on any item in our Product Gallery.`,
        links: [
          { label: "Open Inquiry Form", href: "/hubungi-kami" },
          { label: "Browse Products", href: "/produk" },
          { label: "Company Profile PDF", href: "/company-profile" },
        ],
        suggestions: [
          "What packaging products do you manufacture?",
          "Do you support custom brand moulds?",
          "Where are your 4 factories located?",
        ],
        mode: "assistant",
      };
    }
    if (locale === "zh") {
      return {
        reply: `如需申请 B2B 产品报价、定制模具咨询或索取样品，您可以通过以下方式联系：\n• 前往 /hubungi-kami 在线填写 B2B 询盘表单（支持按塑料制造、循环再生、贸易部门分流）\n• 电话：${data.contact.phone} | 传真：${data.contact.fax}\n• 官方邮箱：${data.contact.email}\n• 总部地址：${data.contact.address}\n\n您也可以直接在产品图库中点击任意产品下方的“申请报价”。`,
        links: [
          { label: "填写 B2B 询盘表单", href: "/hubungi-kami" },
          { label: "浏览产品图库", href: "/produk" },
          { label: "集团宣传册 PDF", href: "/company-profile" },
        ],
        suggestions: [
          "是否支持客户专属模具定制？",
          "集团旗下有哪 7 家成员企业？",
          "工厂位于印尼哪些城市？",
        ],
        mode: "assistant",
      };
    }
    return {
      reply: `Untuk meminta penawaran harga (RFQ), konsultasi kemasan custom, atau sampel produk:\n• Isi Formulir Inquiry B2B di halaman Hubungi Kami (pilih divisi Plastic Manufacture, Recycling, atau Trading)\n• Telepon Resmi: ${data.contact.phone} | Faks: ${data.contact.fax}\n• Email Resmi: ${data.contact.email}\n• Kantor Pusat: ${data.contact.address}\n\nAnda juga bisa klik tombol "Minta Penawaran" langsung dari kartu produk mana pun di Galeri Produk.`,
      links: [
        { label: "Buka Formulir Inquiry", href: "/hubungi-kami" },
        { label: "Pilih Produk di Galeri", href: "/produk" },
        { label: "Unduh Company Profile PDF", href: "/company-profile" },
      ],
      suggestions: [
        "Apakah melayani pembuatan kemasan custom?",
        "Apa bedanya material PET, HDPE, dan PP?",
        "Di mana saja lokasi 4 pabrik Asia Group?",
      ],
      mode: "assistant",
    };
  }

  // 3. Specific Product / Material Search
  const matchingProducts = data.galleryProducts.filter((p) => {
    const searchable = `${p.name} ${p.description} ${p.material} ${p.categoryLabel} ${p.entity}`.toLowerCase();
    const tokens = q.split(/\s+/).filter((w) => w.length >= 2);
    return tokens.some(
      (token) =>
        ![
          "apa",
          "yang",
          "ada",
          "saja",
          "dari",
          "dan",
          "untuk",
          "what",
          "which",
          "with",
          "have",
          "does",
          "asia",
          "group",
          "produk",
          "product",
          "products",
          "kemasan",
          "packaging",
          "plastik",
          "plastic",
          "什么",
          "哪些",
          "产品",
          "包装",
        ].includes(token) && searchable.includes(token)
    );
  });

  if (
    matchingProducts.length > 0 ||
    includesAny(q, [
      "produk",
      "product",
      "galeri",
      "katalog",
      "botol",
      "bottle",
      "galon",
      "gallon",
      "toples",
      "jar",
      "jerigen",
      "jerrycan",
      "ember",
      "pail",
      "palet",
      "pallet",
      "keranjang",
      "crate",
      "road barrier",
      "traffic cone",
      "pet",
      "hdpe",
      "pp",
      "pvc",
      "custom",
      "产品",
      "瓶",
      "桶",
      "托盘",
      "罐",
    ])
  ) {
    const highlighted = (
      matchingProducts.length > 0
        ? matchingProducts
        : data.galleryProducts
    ).slice(0, 4);

    const detectedMaterial = ["PET", "HDPE", "PP", "PVC"].find((m) =>
      q.includes(m.toLowerCase())
    );

    const listLines = highlighted
      .map(
        (p) => `• ${p.name} (${p.material} — ${p.entity})`
      )
      .join("\n");

    const filterHref = detectedMaterial
      ? `/produk?material=${detectedMaterial}`
      : "/produk";

    if (locale === "en") {
      return {
        reply: `Asia Group offers ${data.galleryProducts.length} documented products across 4 main categories (Beverage & F&B Packaging, Food & Spice Jars, Industrial/Chemical & Logistics, and Road Safety), manufactured in PET, HDPE, PP, and PVC—with both catalog and custom mould options (via PT Asia Pramulia Tbk & PT Bioplast Unggul).\n\nRelevant products:\n${listLines}`,
        links: [
          {
            label: detectedMaterial
              ? `Filter ${detectedMaterial} Products`
              : "Open Full Product Gallery",
            href: filterHref,
          },
          { label: "Request Product Quote", href: "/hubungi-kami" },
        ],
        suggestions: [
          "Which certifications guarantee food-grade safety?",
          "Compare PET vs HDPE vs PP materials",
          "How can I request a B2B quotation (RFQ)?",
        ],
        mode: "assistant",
      };
    }
    if (locale === "zh") {
      return {
        reply: `Asia Group 在产品图库中展示共 ${data.galleryProducts.length} 款代表性产品，涵盖饮料与餐饮包装、食品调味品罐、工业化工与物流容器、以及道路安全设施四大类（材质包括 PET、HDPE、PP、PVC），并支持标准目录品及定制模具开发。\n\n相关产品示例：\n${listLines}`,
        links: [
          {
            label: detectedMaterial
              ? `筛选 ${detectedMaterial} 材质产品`
              : "浏览完整产品图库",
            href: filterHref,
          },
          { label: "申请产品报价", href: "/hubungi-kami" },
        ],
        suggestions: [
          "哪些认证可保障食品接触级安全？",
          "集团旗下有哪 7 家成员企业？",
          "如何申请产品报价 (RFQ)？",
        ],
        mode: "assistant",
      };
    }
    return {
      reply: `Asia Group memiliki ${data.galleryProducts.length} dokumentasi produk di Galeri Produk dalam 4 kategori utama (Kemasan Minuman & F&B, Toples & Kemasan Makanan, Industri/Kimia & Logistik, serta Keselamatan Jalan) berbahan PET, HDPE, PP, maupun PVC—tersedia versi standar maupun custom mould (melalui PT Asia Pramulia Tbk & PT Bioplast Unggul).\n\nContoh produk relevan:\n${listLines}`,
      links: [
        {
          label: detectedMaterial
            ? `Lihat Produk Material ${detectedMaterial}`
            : "Buka Galeri 28 Produk",
          href: filterHref,
        },
        { label: "Ajukan Penawaran Produk", href: "/hubungi-kami" },
      ],
      suggestions: [
        "Sertifikasi apa yang menjamin keamanan food-grade?",
        "Apakah Asia Group juga menjual bijih/resin plastik?",
        "Bagaimana cara minta penawaran / RFQ?",
      ],
      mode: "assistant",
    };
  }

  // 4. Certifications & Customers
  if (
    includesAny(q, [
      "sertifik",
      "certif",
      "iso",
      "haccp",
      "halal",
      "food grade",
      "tkdn",
      "pelanggan",
      "customer",
      "klien",
      "client",
      "mitra",
      "fda",
      "bpom",
      "认证",
      "清真",
      "食品级",
      "客户",
      "合作伙伴",
    ])
  ) {
    const certsList = data.certifications
      .map((c) => `• ${c.name} — ${c.holder} (${c.identifier})`)
      .join("\n");

    if (locale === "en") {
      return {
        reply: `Asia Group holds 5 official verifications & certifications and is trusted by 40+ major Indonesian/multinational partners (including Indofood, Greenfields, Nippon Paint, Kimia Farma, Wilmar, MS Glow) plus 500+ B2B resin clients:\n\n${certsList}`,
        links: [
          { label: "Certifications & 40+ Partners", href: "/kredibilitas" },
          { label: "Company Profile PDF", href: "/company-profile" },
        ],
        suggestions: [
          "What packaging products do you manufacture?",
          "Tell me about Asia Group's CSR programs",
        ],
        mode: "assistant",
      };
    }
    if (locale === "zh") {
      return {
        reply: `Asia Group 持有 5 项官方权威资质认证，并深受 40 余家知名企业及 500+ B2B 树脂客户信赖（包括 Indofood、Greenfields、Nippon Paint、Kimia Farma、Wilmar 等）：\n\n${certsList}`,
        links: [
          { label: "查看证书与 40+ 客户", href: "/kredibilitas" },
          { label: "集团宣传册 PDF", href: "/company-profile" },
        ],
        suggestions: [
          "集团提供哪些塑料包装与工业产品？",
          "介绍一下集团的社会责任 (CSR) 项目",
        ],
        mode: "assistant",
      };
    }
    return {
      reply: `Asia Group memiliki 5 sertifikasi & standar resmi serta dipercaya oleh 40+ mitra industri terkemuka (seperti Indofood, Greenfields, Nippon Paint, Kimia Farma, Wilmar, MS Glow) dan 500+ klien B2B lini resin:\n\n${certsList}`,
      links: [
        { label: "Lihat Detail Sertifikasi & Mitra", href: "/kredibilitas" },
        { label: "Unduh Company Profile PDF", href: "/company-profile" },
      ],
      suggestions: [
        "Produk kemasan apa saja yang tersedia?",
        "Bagaimana cara minta penawaran / RFQ?",
      ],
      mode: "assistant",
    };
  }

  // 5. Subsidiaries, Trading, Machinery, Recycling, Geosynthetics
  if (
    includesAny(q, [
      "anak perusahaan",
      "entitas",
      "subsidiar",
      "pilar",
      "pillar",
      "cv asia",
      "aspra",
      "pramulia",
      "bioplast",
      "asia plastik",
      "siaplast",
      "himpunan",
      "yoewono",
      "yjm",
      "inovatif",
      "jim",
      "daur ulang",
      "recycl",
      "resin",
      "bijih",
      "mesin",
      "machin",
      "blow molding",
      "blow-molding",
      "geosintetik",
      "geosynthetic",
      "pvd",
      "draincell",
      "子公司",
      "成员企业",
      "支柱",
      "再生",
      "回收",
      "树脂",
      "机器",
      "吹瓶",
      "土工",
    ])
  ) {
    const subsSummary = data.subsidiaries
      .map((s) => `• ${s.name} (${s.categoryLabel}, ${s.established}) — ${s.tagline}`)
      .join("\n");

    if (locale === "en") {
      return {
        reply: `Asia Group operates 7 active subsidiaries across 3 integrated business pillars:\n1) Plastic Manufacture: CV Asia, PT Asia Pramulia Tbk (ASPRA), PT Bioplast Unggul\n2) Recycling: PT Asia Plastik (15 Ha circular center in Gunung Gangsir)\n3) Trading Company: PT Sinergi Abadi Plastik / Siaplast (500+ resin clients), PT Yoewono Jaya Mandiri / YJM (in-house PVD, draincell & geosynthetics), PT Jaya Inovatif Masindo / JIM (PET blow-molding machines)\n\nOverview:\n${subsSummary}`,
        links: [
          { label: "Explore All 7 Subsidiaries", href: "/lini-bisnis" },
          { label: "Open Inquiry Form", href: "/hubungi-kami" },
        ],
        suggestions: [
          "Where are your 4 factories located?",
          "What packaging products do you manufacture?",
        ],
        mode: "assistant",
      };
    }
    if (locale === "zh") {
      return {
        reply: `Asia Group 在三大业务支柱下运营着 7 家核心成员企业：\n1) 塑料制造：CV Asia、PT Asia Pramulia Tbk (ASPRA)、PT Bioplast Unggul\n2) 循环再生：PT Asia Plastik（岩望 15 公顷再生基地）\n3) 贸易与工程：PT Sinergi Abadi Plastik / Siaplast（服务 500+ 树脂客户）、PT Yoewono Jaya Mandiri / YJM（自主生产 PVD 排水板/蓄排水格栅与土工材料）、PT Jaya Inovatif Masindo / JIM（PET 吹瓶机械）\n\n概览：\n${subsSummary}`,
        links: [
          { label: "探索全部 7 家成员企业", href: "/lini-bisnis" },
          { label: "联系我们 / 询盘", href: "/hubungi-kami" },
        ],
        suggestions: [
          "工厂位于印尼哪些城市？",
          "集团提供哪些塑料包装与工业产品？",
        ],
        mode: "assistant",
      };
    }
    return {
      reply: `Asia Group menaungi 7 anak perusahaan aktif di bawah 3 pilar bisnis terintegrasi:\n1) Plastic Manufacture: CV Asia, PT Asia Pramulia Tbk (ASPRA), PT Bioplast Unggul\n2) Recycling: PT Asia Plastik (pusat daur ulang 15 Ha di Gunung Gangsir, Pasuruan)\n3) Trading Company: PT Sinergi Abadi Plastik / Siaplast (distributor resin untuk 500+ klien B2B), PT Yoewono Jaya Mandiri / YJM (produsen mandiri PVD, draincell & geosintetik), PT Jaya Inovatif Masindo / JIM (mesin PET blow-molding)\n\nRingkasan:\n${subsSummary}`,
      links: [
        { label: "Jelajahi 7 Anak Perusahaan", href: "/lini-bisnis" },
        { label: "Hubungi Tim Kami", href: "/hubungi-kami" },
      ],
      suggestions: [
        "Di mana saja lokasi 4 pabrik Asia Group?",
        "Produk kemasan apa saja yang tersedia?",
      ],
      mode: "assistant",
    };
  }

  // 6. Locations, Factories & Export Markets
  if (
    includesAny(q, [
      "lokasi",
      "alamat",
      "pabrik",
      "kantor",
      "dimana",
      "di mana",
      "surabaya",
      "sier",
      "rungkut",
      "sidoarjo",
      "pasuruan",
      "gangsir",
      "tangerang",
      "ekspor",
      "export",
      "negara",
      "country",
      "factory",
      "location",
      "address",
      "where",
      "地址",
      "工厂",
      "厂区",
      "哪里",
      "出口",
      "国家",
    ])
  ) {
    const locList = PLANT_LOCATIONS.map(
      (loc) => `• ${loc.title[locale]} — ${loc.address}`
    ).join("\n");
    const exportsList = data.brand.exportMarkets.slice(1).join(", ");

    if (locale === "en") {
      return {
        reply: `Asia Group operates 4 industrial sites in Indonesia:\n${locList}\n\nGlobal Export Reach (7 countries outside Indonesia): ${exportsList}.`,
        links: [
          { label: "Switch Location Maps", href: "/hubungi-kami" },
          { label: "View Business Lines", href: "/lini-bisnis" },
        ],
        suggestions: [
          "How can I request a B2B quotation (RFQ)?",
          "Who founded Asia Group?",
        ],
        mode: "assistant",
      };
    }
    if (locale === "zh") {
      return {
        reply: `Asia Group 在印度尼西亚设有 4 大主要厂区与运营基地：\n${locList}\n\n海外出口覆盖（除印尼本土外 7 个国家）：${exportsList}。`,
        links: [
          { label: "查看各厂区地图", href: "/hubungi-kami" },
          { label: "查看业务板块", href: "/lini-bisnis" },
        ],
        suggestions: [
          "如何申请产品报价 (RFQ)？",
          "Asia Group 的创始人与发展历史是什么？",
        ],
        mode: "assistant",
      };
    }
    return {
      reply: `Asia Group beroperasi di 4 lokasi fasilitas utama di Indonesia:\n${locList}\n\nJangkauan Ekspor Global (7 negara di luar Indonesia): ${exportsList}.`,
      links: [
        { label: "Lihat Peta 4 Lokasi", href: "/hubungi-kami" },
        { label: "Profil Anak Perusahaan", href: "/lini-bisnis" },
      ],
      suggestions: [
        "Bagaimana cara minta penawaran / RFQ?",
        "Siapa pendiri dan bagaimana sejarah Asia Group?",
      ],
      mode: "assistant",
    };
  }

  // 7. History, Founder, Vision/Mission, CSR
  if (
    includesAny(q, [
      "sejarah",
      "history",
      "sidodadi",
      "1962",
      "alex",
      "pendiri",
      "founder",
      "visi",
      "misi",
      "vision",
      "mission",
      "tentang",
      "about",
      "csr",
      "sosial",
      "mangrove",
      "kenjeran",
      "wonorejo",
      "hargo",
      "sola gratia",
      "历史",
      "创始人",
      "愿景",
      "使命",
      "关于",
      "公益",
      "社会责任",
    ])
  ) {
    if (includesAny(q, ["csr", "mangrove", "kenjeran", "wonorejo", "hargo", "sola", "sosial", "公益", "社会责任"])) {
      const csrList = data.csrInitiatives
        .map((c) => `• ${c.title} (${c.entity}) — ${c.summary}`)
        .join("\n");
      if (locale === "en") {
        return {
          reply: `Asia Group actively conducts environmental and social CSR programs via PT Asia Pramulia Tbk (ASPRA) and PT Asia Plastik:\n${csrList}`,
          links: [{ label: "Open CSR Page", href: "/csr" }],
          suggestions: DEFAULT_SUGGESTIONS.en,
          mode: "assistant",
        };
      }
      if (locale === "zh") {
        return {
          reply: `Asia Group 通过旗下 PT Asia Pramulia Tbk (ASPRA) 与 PT Asia Plastik 积极开展环保与社会公益 CSR 项目：\n${csrList}`,
          links: [{ label: "前往 CSR 专题页", href: "/csr" }],
          suggestions: DEFAULT_SUGGESTIONS.zh,
          mode: "assistant",
        };
      }
      return {
        reply: `Asia Group melalui PT Asia Pramulia Tbk (ASPRA) dan PT Asia Plastik aktif menjalankan program CSR pilar Lingkungan dan Sosial:\n${csrList}`,
        links: [{ label: "Buka Halaman CSR", href: "/csr" }],
        suggestions: DEFAULT_SUGGESTIONS.id,
        mode: "assistant",
      };
    }

    if (locale === "en") {
      return {
        reply: `Asia Group began as a family venture in Sidodadi, Surabaya in 1962 and now brings 40+ years of precision manufacturing experience.\n• Founder: ${data.founder.name} (born ${data.founder.birth})\n• Vision: "${data.founder.vision}"\n• Mission: "${data.founder.mission}"`,
        links: [
          { label: "About Us & 1982–2024 Timeline", href: "/tentang-kami" },
          { label: "Company Profile PDF", href: "/company-profile" },
        ],
        suggestions: DEFAULT_SUGGESTIONS.en,
        mode: "assistant",
      };
    }
    if (locale === "zh") {
      return {
        reply: `Asia Group 于 1962 年在泗水 Sidodadi 起步，如今拥有超过 40 年塑料精密制造经验。\n• 创始人：${data.founder.name}（${data.founder.birth}）\n• 愿景：“${data.founder.vision}”\n• 使命：“${data.founder.mission}”`,
        links: [
          { label: "关于我们与 1982–2024 发展历程", href: "/tentang-kami" },
          { label: "集团宣传册 PDF", href: "/company-profile" },
        ],
        suggestions: DEFAULT_SUGGESTIONS.zh,
        mode: "assistant",
      };
    }
    return {
      reply: `Asia Group berawal dari usaha keluarga di Sidodadi, Surabaya pada tahun 1962 dan kini memiliki pengalaman lebih dari 40 tahun.\n• Pendiri: Bapak ${data.founder.name} (${data.founder.birth})\n• Visi: "${data.founder.vision}"\n• Misi: "${data.founder.mission}"`,
      links: [
        { label: "Tentang Kami & Linimasa 1982–2024", href: "/tentang-kami" },
        { label: "Unduh Company Profile PDF", href: "/company-profile" },
      ],
      suggestions: DEFAULT_SUGGESTIONS.id,
      mode: "assistant",
    };
  }

  // 8. General Fallback
  if (locale === "en") {
    return {
      reply:
        "I can help answer questions specifically about Asia Group—including our plastic packaging products (PET, HDPE, PP), our 7 subsidiaries, ISO/HACCP/Halal/Food Grade/TKDN certifications, 4 Indonesian plants, 7 export markets, CSR initiatives, and how to submit a B2B quote request. What would you like to know?",
      links: [
        { label: "Product Gallery", href: "/produk" },
        { label: "7 Subsidiaries", href: "/lini-bisnis" },
        { label: "Contact Us", href: "/hubungi-kami" },
      ],
      suggestions: DEFAULT_SUGGESTIONS.en,
      mode: "assistant",
    };
  }
  if (locale === "zh") {
    return {
      reply:
        "我可以为您解答关于 Asia Group 的各类问题，包括：PET/HDPE/PP 包装与工业产品、旗下 7 家成员企业、ISO/HACCP/清真/食品级/TKDN 认证、印尼 4 大厂区与 7 个出口国家、CSR 公益行动以及 B2B 询价方式。您想了解哪方面？",
      links: [
        { label: "产品图库", href: "/produk" },
        { label: "7 家成员企业", href: "/lini-bisnis" },
        { label: "联系我们", href: "/hubungi-kami" },
      ],
      suggestions: DEFAULT_SUGGESTIONS.zh,
      mode: "assistant",
    };
  }
  return {
    reply:
      "Saya dapat membantu menjawab pertanyaan seputar Asia Group—mulai dari produk kemasan (PET, HDPE, PP), 7 anak perusahaan, sertifikasi resmi (ISO, HACCP, Halal, Food Grade, TKDN), lokasi 4 pabrik & ekspor, program CSR, hingga cara meminta penawaran B2B. Topik apa yang ingin Anda tanyakan?",
    links: [
      { label: "Galeri Produk", href: "/produk" },
      { label: "Lini Bisnis (7 Entitas)", href: "/lini-bisnis" },
      { label: "Hubungi Kami", href: "/hubungi-kami" },
    ],
    suggestions: DEFAULT_SUGGESTIONS.id,
    mode: "assistant",
  };
}
