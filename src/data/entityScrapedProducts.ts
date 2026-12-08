import type {
  GalleryProductCategory,
  GalleryProductItem,
} from "./asiaGroupData";

export type ProductCompanyKey =
  | "CV Asia & PT Asia Plastik"
  | "PT Asia Pramulia Tbk"
  | "PT Bioplast Unggul"
  | "PT Yoewono Jaya Mandiri"
  | "PT Jaya Inovatif Masindo"
  | "PT Sinergi Abadi Plastik";

export interface ProductCompanyGroupMeta {
  key: ProductCompanyKey;
  shortLabel: string;
  website: string;
  websiteLabel: string;
  location: string;
  rfqDivision: string;
  aliases: string[];
  tagline: {
    id: string;
    en: string;
    zh: string;
  };
}

export const PRODUCT_COMPANY_GROUPS: ProductCompanyGroupMeta[] = [
  {
    key: "CV Asia & PT Asia Plastik",
    shortLabel: "CV Asia & PT Asia Plastik",
    website: "https://asiaplastik.com/home",
    websiteLabel: "asiaplastik.com",
    location: "Surabaya, Jawa Timur",
    rfqDivision: "Plastic Manufacture",
    aliases: ["CV Asia", "PT Asia Plastik", "Asia Plastik"],
    tagline: {
      id: "Spesialis Injection & Blow Molding — palet, jerigen, box lipat, botol PET/HDPE, keselamatan jalan, dan perikanan.",
      en: "Injection & Blow Molding specialist — industrial pallets, jerrycans, folding boxes, PET/HDPE bottles, road safety & fisheries.",
      zh: "注塑与吹塑专家——工业托盘、化工桶、折叠周转箱、PET/HDPE 瓶、道路安全及渔业塑料制品。",
    },
  },
  {
    key: "PT Asia Pramulia Tbk",
    shortLabel: "PT Asia Pramulia Tbk",
    website: "https://asiapramulia.com/id/",
    websiteLabel: "asiapramulia.com",
    location: "Pasuruan, Jawa Timur",
    rfqDivision: "Plastic Manufacture",
    aliases: ["PT Asia Pramulia Tbk", "ASPRA", "Asia Pramulia"],
    tagline: {
      id: "Produsen kemasan plastik Tbk (Stretch Blow & Injection) — Horeka, kaleng PET, toples bumbu, minyak, kosmetik, cat & tutup.",
      en: "Publicly listed packaging manufacturer — Horeca bottles, PET cans, spice jars, oil & cosmetic bottles, paint pails & closures.",
      zh: "上市塑料包装制造企业——餐饮饮料瓶、PET 易拉罐、调味罐、食用油与美妆瓶、涂料桶及瓶盖。",
    },
  },
  {
    key: "PT Bioplast Unggul",
    shortLabel: "PT Bioplast Unggul",
    website: "https://bioplast.co.id/",
    websiteLabel: "bioplast.co.id",
    location: "Pasar Kemis, Tangerang",
    rfqDivision: "Plastic Manufacture",
    aliases: ["PT Bioplast Unggul", "Bioplast"],
    tagline: {
      id: "Pusat manufaktur kemasan wilayah barat — ember & kaleng PP, jerigen HDPE, botol & toples PET, galon 19L, dan krat industri.",
      en: "West Java packaging hub — PP pails & cans, HDPE chemical jerrycans, PET bottles/jars/pop cans, 19L gallons & industrial crates.",
      zh: "西爪哇包装生产基地——PP 桶与罐、HDPE 化工桶、PET 瓶/罐/易拉罐、19L 大桶及工业周转筐。",
    },
  },
  {
    key: "PT Yoewono Jaya Mandiri",
    shortLabel: "PT Yoewono Jaya Mandiri",
    website: "https://yjmmachine.com/projects",
    websiteLabel: "yjmmachine.com",
    location: "Surabaya, Jawa Timur",
    rfqDivision: "Trading & Machinery",
    aliases: ["PT Yoewono Jaya Mandiri", "YJM"],
    tagline: {
      id: "Penyedia mesin produksi & lini pengemasan minuman terintegrasi — sterilisasi, combiblock, monobloc 3-in-1 hingga robot palletizer.",
      en: "Turnkey beverage processing & packaging machinery — sterilization, combiblock, 3-in-1 monoblocs, labeling & robot palletizers.",
      zh: "饮料加工与包装整线机械供应商——杀菌系统、吹灌旋一体机、三合一灌装线及机器人码垛系统。",
    },
  },
  {
    key: "PT Jaya Inovatif Masindo",
    shortLabel: "PT Jaya Inovatif Masindo",
    website: "https://www.jayainovatifmasindo.com/products.html",
    websiteLabel: "jayainovatifmasindo.com",
    location: "Surabaya, Jawa Timur",
    rfqDivision: "Trading & Machinery",
    aliases: ["PT Jaya Inovatif Masindo", "JIM"],
    tagline: {
      id: "Spesialis mesin PET blow-molding full servo, full electric hemat energi (0,7L–20L), preform injection & extrusion blow molding.",
      en: "PET blow-molding & injection machinery specialist — full-servo high-speed, full-electric 0.7L–20L, preform & extrusion lines.",
      zh: "PET 吹瓶与注塑机械专家——全伺服高速机、全电动节能吹瓶机 (0.7L–20L)、瓶胚注塑与挤出吹塑系统。",
    },
  },
  {
    key: "PT Sinergi Abadi Plastik",
    shortLabel: "PT Sinergi Abadi Plastik",
    website: "https://siaplast.id/produk/",
    websiteLabel: "siaplast.id",
    location: "Surabaya & Tangerang",
    rfqDivision: "Plastic Resin Trading",
    aliases: ["PT Sinergi Abadi Plastik", "Siaplast"],
    tagline: {
      id: "Distributor biji plastik murni (100% Virgin Resin ORI) — PP, HDPE, LDPE & LLDPE dari gudang Surabaya dan Tangerang.",
      en: "100% Virgin plastic resin distributor — PP, HDPE, LDPE & LLDPE grades stocked in Surabaya and Tangerang warehouses.",
      zh: "100% 原生塑料颗粒分销商——泗水与坦格朗双仓现货供应 PP、HDPE、LDPE 及 LLDPE 原料。",
    },
  },
];

export function resolveProductCompanyKey(
  input: string | null | undefined
): ProductCompanyKey | null {
  if (!input) return null;
  const trimmed = input.trim().toLowerCase();
  for (const group of PRODUCT_COMPANY_GROUPS) {
    if (group.key.toLowerCase() === trimmed) return group.key;
    if (group.aliases.some((alias) => alias.toLowerCase() === trimmed)) {
      return group.key;
    }
    if (
      group.aliases.some((alias) => trimmed.includes(alias.toLowerCase())) ||
      group.key.toLowerCase().includes(trimmed)
    ) {
      return group.key;
    }
  }
  return null;
}

export const SCRAPED_ENTITY_PRODUCTS: (GalleryProductItem & {
  category: GalleryProductCategory;
  companyKey: ProductCompanyKey;
})[] = [
  // =========================================================================
  // 1. CV ASIA & PT ASIA PLASTIK (asiaplastik.com) — 7 tambahan kategori resmi
  // =========================================================================
  {
    id: "ap-box-lipat",
    name: "Box Lipat Industri (Folding Box)",
    category: "Industri, Kimia & Logistik",
    material: "PP / HDPE",
    entity: "CV Asia & PT Asia Plastik",
    companyKey: "CV Asia & PT Asia Plastik",
    description:
      "Kontainer box lipat kokoh yang hemat ruang penyimpanan saat kosong untuk logistik gudang, distribusi ritel, dan manufaktur.",
    image: "/images/produk-entitas/asiaplastik/box-lipat.webp",
    imageFit: "cover",
    sourceUrl: "https://asiaplastik.com/products/3/Folding%20Box",
  },
  {
    id: "ap-keranjang-t25",
    name: "Keranjang Industri T-25",
    category: "Industri, Kimia & Logistik",
    material: "HDPE / PP",
    entity: "CV Asia & PT Asia Plastik",
    companyKey: "CV Asia & PT Asia Plastik",
    description:
      "Keranjang plastik berventilasi seri T-25 tahan beban dan mudah ditumpuk untuk rantai pasok pabrik, pertanian, dan logistik.",
    image: "/images/produk-entitas/asiaplastik/keranjang-industri-t25.webp",
    imageFit: "cover",
    sourceUrl: "https://asiaplastik.com/products/2/Industrial%20Basket",
  },
  {
    id: "ap-botol-pupuk-pet",
    name: "Botol Pupuk PET 250 cc (With Lining)",
    category: "Industri, Kimia & Logistik",
    material: "PET",
    entity: "CV Asia & PT Asia Plastik",
    companyKey: "CV Asia & PT Asia Plastik",
    description:
      "Botol agrokimia dan pupuk cair berbahan PET tebal dengan tutup berlapis seal anti-bocor untuk nutrisi tanaman dan pestisida.",
    image: "/images/produk-entitas/asiaplastik/botol-pupuk-pet.webp",
    imageFit: "cover",
    sourceUrl: "https://asiaplastik.com/products/5/PET%20Fertilizer%20Bottles",
  },
  {
    id: "ap-kemasan-kosmetik",
    name: "Botol Kemasan Kosmetik & Foaming Pump",
    category: "Industri, Kimia & Logistik",
    material: "PET",
    entity: "CV Asia & PT Asia Plastik",
    companyKey: "CV Asia & PT Asia Plastik",
    description:
      "Botol PET jernih presisi tinggi dengan foaming pump dan tutup kosmetik untuk produk perawatan kulit, facial wash, dan personal care.",
    image: "/images/produk-entitas/asiaplastik/kemasan-kosmetik-pet.webp",
    imageFit: "cover",
    sourceUrl: "https://asiaplastik.com/products/12/Cosmetic",
  },
  {
    id: "ap-jerigen-oli",
    name: "Jerigen Oli Pelumas 4L & 4,5L",
    category: "Industri, Kimia & Logistik",
    material: "HDPE",
    entity: "CV Asia & PT Asia Plastik",
    companyKey: "CV Asia & PT Asia Plastik",
    description:
      "Jerigen HDPE otomotif berdinding tebal tahan pelumas dan oli mesin (tersedia 4L, 4,5L, dan 5L) dengan gagang ergonomis.",
    image: "/images/produk-entitas/asiaplastik/jerigen-oli-4-5l.webp",
    imageFit: "cover",
    sourceUrl: "https://asiaplastik.com/products/17/Oil%20Jerry%20Cans",
  },
  {
    id: "ap-jerigen-lipat",
    name: "Jerigen Lipat (Folding Jerry Can 5L)",
    category: "Industri, Kimia & Logistik",
    material: "HDPE / LDPE",
    entity: "CV Asia & PT Asia Plastik",
    companyKey: "CV Asia & PT Asia Plastik",
    description:
      "Jerigen fleksibel yang dapat dilipat rapat saat kosong untuk efisiensi ongkos kirim cairan industri, air bersih, maupun bahan baku.",
    image: "/images/produk-entitas/asiaplastik/jerigen-lipat-5l.webp",
    imageFit: "cover",
    sourceUrl: "https://asiaplastik.com/products/18/Folding%20Jerry%20Cans",
  },
  {
    id: "ap-float-ball-perikanan",
    name: "Float Ball & Keranjang Perikanan Kelautan",
    category: "Infrastruktur & Keselamatan Jalan",
    material: "HDPE",
    entity: "CV Asia & PT Asia Plastik",
    companyKey: "CV Asia & PT Asia Plastik",
    description:
      "Pelampung bola HDPE tahan air laut & UV (30 cm, 36 cm, 40 cm), clam basket, serta kontainer budidaya kepiting soka.",
    image: "/images/produk-entitas/asiaplastik/float-ball-perikanan.webp",
    imageFit: "cover",
    sourceUrl: "https://asiaplastik.com/products/21/Fisheries%20and%20Maritime",
  },

  // =========================================================================
  // 2. PT ASIA PRAMULIA TBK (asiapramulia.com) — 6 tambahan kategori resmi
  // =========================================================================
  {
    id: "aspra-botol-minyak-abadi",
    name: "Botol Minyak Goreng PET (Abadi 1L & Ceria 2L)",
    category: "Kemasan Minuman & F&B",
    material: "PET",
    entity: "PT Asia Pramulia Tbk",
    companyKey: "PT Asia Pramulia Tbk",
    description:
      "Seri botol minyak goreng PET food-contact (250 ml hingga 5 L: Abadi, Aloha, Bintang, Ceria) yang dipercaya merek minyak nasional.",
    image: "/images/produk-entitas/asiapramulia/botol-minyak-abadi-1l.webp",
    imageFit: "contain",
    sourceUrl: "https://asiapramulia.com/id/product-category/botol-minyak/",
  },
  {
    id: "aspra-body-lotion-farmasi",
    name: "Botol Body Lotion, Spray & Kapsul Farmasi",
    category: "Industri, Kimia & Logistik",
    material: "PET",
    entity: "PT Asia Pramulia Tbk",
    companyKey: "PT Asia Pramulia Tbk",
    description:
      "Kemasan perawatan pribadi dan farmasi (body lotion 250 ml, spray 250 ml, botol kapsul & vitamin 140–280 ml) berbahan PET jernih & amber.",
    image: "/images/produk-entitas/asiapramulia/botol-body-lotion-250ml.webp",
    imageFit: "contain",
    sourceUrl:
      "https://asiapramulia.com/id/product-category/cosmetic-and-pharmacy-packaging/",
  },
  {
    id: "aspra-deterjen-kimia",
    name: "Botol Deterjen, Cairan Kimia & Pelumas 1L–5L",
    category: "Industri, Kimia & Logistik",
    material: "HDPE",
    entity: "PT Asia Pramulia Tbk",
    companyKey: "PT Asia Pramulia Tbk",
    description:
      "Botol dan jerigen HDPE tahan surfaktan & bahan kimia (deterjen 1 L, cairan pembersih, pupuk, hingga jerigen 16,5 L) bergagang ergonomis.",
    image: "/images/produk-entitas/asiapramulia/botol-deterjen-kimia.webp",
    imageFit: "contain",
    sourceUrl:
      "https://asiapramulia.com/id/product-category/chemical-and-lubricant-packaging/",
  },
  {
    id: "aspra-pail-cat-25kg",
    name: "Pail & Galon Cat PP (2,5 kg – 25 kg)",
    category: "Industri, Kimia & Logistik",
    material: "PP",
    entity: "PT Asia Pramulia Tbk",
    companyKey: "PT Asia Pramulia Tbk",
    description:
      "Rangkaian galon, kaleng, dan ember cat PP ukuran 0,75 kg hingga 25 kg bertutup rapat kedap udara dengan opsi cetak label custom.",
    image: "/images/produk-entitas/asiapramulia/pail-cat-25kg.webp",
    imageFit: "contain",
    sourceUrl: "https://asiapramulia.com/id/product-category/pail/",
  },
  {
    id: "aspra-tutup-fliptop",
    name: "Tutup Botol & Toples (Fliptop, Centel & Langgeng)",
    category: "Toples & Kemasan Makanan",
    material: "PP / PET",
    entity: "PT Asia Pramulia Tbk",
    companyKey: "PT Asia Pramulia Tbk",
    description:
      "Beragam penutup presisi (tutup fliptop polos, tutup centel, tutup berry PET, tutup langgeng PP/PET, dan long neck) bersegel aman.",
    image: "/images/produk-entitas/asiapramulia/tutup-fliptop-pet.webp",
    imageFit: "contain",
    sourceUrl: "https://asiapramulia.com/id/product-category/cap/",
  },
  {
    id: "aspra-egg-tray-thinwall",
    name: "Egg Tray Plastik & Thin Wall Food Container 750 ml",
    category: "Toples & Kemasan Makanan",
    material: "PP",
    entity: "PT Asia Pramulia Tbk",
    companyKey: "PT Asia Pramulia Tbk",
    description:
      "Perlengkapan kemasan pangan & agribisnis mencakup egg tray tahan pecah yang dapat dicuci ulang, thin wall 750 ml, dan tutup EOE aluminium.",
    image: "/images/produk-entitas/asiapramulia/egg-tray-thinwall.webp",
    imageFit: "contain",
    sourceUrl: "https://asiapramulia.com/id/product-category/lain-lain/",
  },

  // =========================================================================
  // 3. PT BIOPLAST UNGGUL (bioplast.co.id) — 6 tambahan kategori resmi
  // =========================================================================
  {
    id: "bio-pail-pp-10l",
    name: "Pail & Kaleng PP (Seri DL, Eco & Pull-Up 1L–20L)",
    category: "Industri, Kimia & Logistik",
    material: "PP",
    entity: "PT Bioplast Unggul",
    companyKey: "PT Bioplast Unggul",
    description:
      "Ember dan kaleng plastik PP ukuran kecil, sedang, hingga besar (750 ml – 20 L) dengan tutup pull-up kedap untuk cat, makanan, dan kimia.",
    image: "/images/produk-entitas/bioplast/pail-pp-10l.webp",
    imageFit: "contain",
    sourceUrl: "https://bioplast.co.id/product-category/ember-kaleng-pp/",
  },
  {
    id: "bio-jerigen-chemical-30l",
    name: "Jerigen HDPE Chemical Biru Double Layer (20L–32,5L)",
    category: "Industri, Kimia & Logistik",
    material: "HDPE",
    entity: "PT Bioplast Unggul",
    companyKey: "PT Bioplast Unggul",
    description:
      "Jerigen industri HDPE tugas berat berstruktur double layer (seri MC & CH-B 20 L, 25 L, 30 L, 32,5 L) tahan korosi kimia dan aman ditumpuk.",
    image: "/images/produk-entitas/bioplast/jerigen-hdpe-chemical-30l.webp",
    imageFit: "cover",
    sourceUrl: "https://bioplast.co.id/product-category/kemasan-hdpe/",
  },
  {
    id: "bio-pop-can-pet",
    name: "Kaleng PET & Pop Can Bening (250 ml – 650 ml)",
    category: "Kemasan Minuman & F&B",
    material: "PET",
    entity: "PT Bioplast Unggul",
    companyKey: "PT Bioplast Unggul",
    description:
      "Seri PET Can dan Pop Can sejernih kristal untuk minuman kafe, teh, cold brew, serta camilan dengan penutup seam-top kedap udara.",
    image: "/images/produk-entitas/bioplast/pop-can-pet-350ml.webp",
    imageFit: "cover",
    sourceUrl: "https://bioplast.co.id/product-category/kemasan-pet/kaleng-pet-id/",
  },
  {
    id: "bio-galon-pet-19l",
    name: "Galon Air Mineral PET 19 Liter Bioplast",
    category: "Kemasan Minuman & F&B",
    material: "PET",
    entity: "PT Bioplast Unggul",
    companyKey: "PT Bioplast Unggul",
    description:
      "Galon air minum PET 19 liter food-grade BPA-Free (varian bening & biru) berdiameter 270 mm dengan kejernihan dan kekuatan bentur tinggi.",
    image: "/images/produk-entitas/bioplast/galon-pet-19l.webp",
    imageFit: "contain",
    sourceUrl: "https://bioplast.co.id/product/galon-pet-19-lt/",
  },
  {
    id: "bio-keranjang-ayam-pp",
    name: "Keranjang Ayam PP (Kecil & Besar)",
    category: "Industri, Kimia & Logistik",
    material: "PP",
    entity: "PT Bioplast Unggul",
    companyKey: "PT Bioplast Unggul",
    description:
      "Krat pengangkut unggas berbahan PP impact-resistant dengan ventilasi optimal dan pintu akses atas untuk distribusi peternakan.",
    image: "/images/produk-entitas/bioplast/keranjang-ayam-pp.webp",
    imageFit: "cover",
    sourceUrl:
      "https://bioplast.co.id/product-category/produk-lainnya/keranjang-ayam/",
  },
  {
    id: "bio-wadah-makanan-3cpt",
    name: "Wadah Makanan 3-Sekat & Mesin Sealing Kaleng",
    category: "Toples & Kemasan Makanan",
    material: "PP",
    entity: "PT Bioplast Unggul",
    companyKey: "PT Bioplast Unggul",
    description:
      "Food container 3 kompartemen food-grade tahan panas untuk katering & bento, didukung ketersediaan mesin sealing kaleng PET portable.",
    image: "/images/produk-entitas/bioplast/wadah-makanan-3cpt.webp",
    imageFit: "cover",
    sourceUrl:
      "https://bioplast.co.id/product-category/produk-lainnya/wadah-makanan/",
  },

  // =========================================================================
  // 4. PT YOEWONO JAYA MANDIRI (yjmmachine.com/projects) — 12 lini mesin resmi
  // =========================================================================
  {
    id: "yjm-extraction-sugar",
    name: "Extraction & Soluble Sugar System",
    category: "Mesin Kemasan & Minuman",
    material: "Mesin",
    entity: "PT Yoewono Jaya Mandiri",
    companyKey: "PT Yoewono Jaya Mandiri",
    description:
      "Sistem ekstraksi teh fraksional (suhu rendah & tinggi) untuk menjaga aroma/warna serta sistem pelarutan, sterilisasi, filtrasi, dan pendinginan sirup gula.",
    image: "/images/produk-entitas/yjm/extraction-soluble-sugar.webp",
    imageFit: "contain",
    sourceUrl: "https://yjmmachine.com/projects",
  },
  {
    id: "yjm-plate-pipe-sterilizer",
    name: "Plate & Pipe Sterilizer (UHT / Pasteurisasi)",
    category: "Mesin Kemasan & Minuman",
    material: "Mesin",
    entity: "PT Yoewono Jaya Mandiri",
    companyKey: "PT Yoewono Jaya Mandiri",
    description:
      "Unit sterilisasi pelat dan tabung otomatis untuk pasteurisasi & UHT susu, jus, minuman teh, bir, serta minuman kesehatan dengan dukungan CIP.",
    image: "/images/produk-entitas/yjm/plate-pipe-sterilizer.webp",
    imageFit: "contain",
    sourceUrl: "https://yjmmachine.com/projects",
  },
  {
    id: "yjm-pipeline-cip",
    name: "Pipeline, Preparation & CIP Cleaning System",
    category: "Mesin Kemasan & Minuman",
    material: "Mesin",
    entity: "PT Yoewono Jaya Mandiri",
    companyKey: "PT Yoewono Jaya Mandiri",
    description:
      "Integrasi tangki formulasi, pemipaan higienis, pompa, dan sistem pembersihan otomatis Clean-In-Place (CIP) tanpa pembongkaran mesin.",
    image: "/images/produk-entitas/yjm/pipeline-cip-system.webp",
    imageFit: "contain",
    sourceUrl: "https://yjmmachine.com/projects",
  },
  {
    id: "yjm-inverse-sterilizer-cooling",
    name: "Inverse Sterilizer & Spray Cooling Tunnel",
    category: "Mesin Kemasan & Minuman",
    material: "Mesin",
    entity: "PT Yoewono Jaya Mandiri",
    companyKey: "PT Yoewono Jaya Mandiri",
    description:
      "Mesin pembalik botol untuk sterilisasi leher & tutup dalam produk hot-fill serta terowongan pendingin semprot penurun suhu ke 36–40°C.",
    image: "/images/produk-entitas/yjm/inverse-sterilizer-cooling.webp",
    imageFit: "contain",
    sourceUrl: "https://yjmmachine.com/projects",
  },
  {
    id: "yjm-combiblock",
    name: "Blowing Filling Capping Combiblock Machine",
    category: "Mesin Kemasan & Minuman",
    material: "Mesin",
    entity: "PT Yoewono Jaya Mandiri",
    companyKey: "PT Yoewono Jaya Mandiri",
    description:
      "Lini terpadu 3-in-1 yang menggabungkan blowing preform PET, pengisian higienis berfiltrasi udara bersih, dan capping dalam satu sistem kompak.",
    image: "/images/produk-entitas/yjm/combiblock-blow-fill-cap.webp",
    imageFit: "contain",
    sourceUrl: "https://yjmmachine.com/projects",
  },
  {
    id: "yjm-ultra-clean-line",
    name: "Ultra Clean (Medium Temperature) Filling Line",
    category: "Mesin Kemasan & Minuman",
    material: "Mesin",
    entity: "PT Yoewono Jaya Mandiri",
    companyKey: "PT Yoewono Jaya Mandiri",
    description:
      "Lini pengisian minuman suhu menengah berstandar ultra-clean untuk menjaga kualitas rasa, nutrisi, dan masa simpan produk minuman sensitif.",
    image: "/images/produk-entitas/yjm/ultra-clean-filling-line.webp",
    imageFit: "contain",
    sourceUrl: "https://yjmmachine.com/projects",
  },
  {
    id: "yjm-gallon-water-line",
    name: "3–18L Large Bottle & QGF Gallon Water Filling Line",
    category: "Mesin Kemasan & Minuman",
    material: "Mesin",
    entity: "PT Yoewono Jaya Mandiri",
    companyKey: "PT Yoewono Jaya Mandiri",
    description:
      "Lini cuci-isi-tutup otomatis tipe linear (3–18 L) dan QGF Series galon 3/5 galon dengan seluruh bagian kontak cair berbahan stainless steel higienis.",
    image: "/images/produk-entitas/yjm/gallon-water-filling-line.webp",
    imageFit: "contain",
    sourceUrl: "https://yjmmachine.com/projects",
  },
  {
    id: "yjm-hot-filling-pulp",
    name: "Hot Filling & Pulp 3-in-1 Monobloc (PET & Glass)",
    category: "Mesin Kemasan & Minuman",
    material: "Mesin",
    entity: "PT Yoewono Jaya Mandiri",
    companyKey: "PT Yoewono Jaya Mandiri",
    description:
      "Mesin monobloc 3-in-1 untuk pengisian panas (hot filling) teh, jus buah, dan minuman berbulir (pulp) pada kemasan botol PET maupun botol kaca.",
    image: "/images/produk-entitas/yjm/hot-filling-pulp-monobloc.webp",
    imageFit: "contain",
    sourceUrl: "https://yjmmachine.com/projects",
  },
  {
    id: "yjm-carbonated-cans",
    name: "Carbonated, Beer & Beverage Cans Filling Line",
    category: "Mesin Kemasan & Minuman",
    material: "Mesin",
    entity: "PT Yoewono Jaya Mandiri",
    companyKey: "PT Yoewono Jaya Mandiri",
    description:
      "Mesin pengisian & penutupan terintegrasi untuk minuman berkarbonasi, bir, serta lini kaleng minuman teh, jus, dan protein non-karbonasi.",
    image: "/images/produk-entitas/yjm/carbonated-cans-filling.webp",
    imageFit: "contain",
    sourceUrl: "https://yjmmachine.com/projects",
  },
  {
    id: "yjm-drinks-mixer-unscrambler",
    name: "Drinks Mixer & Unscramble Bottle Machine",
    category: "Mesin Kemasan & Minuman",
    material: "Mesin",
    entity: "PT Yoewono Jaya Mandiri",
    companyKey: "PT Yoewono Jaya Mandiri",
    description:
      "Mixer deoksidasi vakum untuk pencampuran air-sirup-CO₂ berpresisi tinggi dan mesin unscrambler pengatur arah botol PET otomatis.",
    image: "/images/produk-entitas/yjm/drinks-mixer-unscrambler.webp",
    imageFit: "contain",
    sourceUrl: "https://yjmmachine.com/projects",
  },
  {
    id: "yjm-code-printer-labeling",
    name: "Code Printer & Sleeve / High-Speed Labeling Machine",
    category: "Mesin Kemasan & Minuman",
    material: "Mesin",
    entity: "PT Yoewono Jaya Mandiri",
    companyKey: "PT Yoewono Jaya Mandiri",
    description:
      "Printer kode produksi/tanggal kedaluwarsa industri dan mesin sleeve labeling otomatis berkecepatan tinggi untuk berbagai profil botol.",
    image: "/images/produk-entitas/yjm/code-printer-labeling.webp",
    imageFit: "contain",
    sourceUrl: "https://yjmmachine.com/projects",
  },
  {
    id: "yjm-carton-robot-palletizer",
    name: "Carton Packer, Robot Palletizer & Air Conveyor",
    category: "Mesin Kemasan & Minuman",
    material: "Mesin",
    entity: "PT Yoewono Jaya Mandiri",
    companyKey: "PT Yoewono Jaya Mandiri",
    description:
      "Solusi otomasi akhir lini: mesin pengemas karton otomatis, palletizer & robot palletizer, online winding, serta air conveyor botol PET berdaya 2,2–3 kW.",
    image: "/images/produk-entitas/yjm/carton-robot-palletizer.webp",
    imageFit: "contain",
    sourceUrl: "https://yjmmachine.com/projects",
  },

  // =========================================================================
  // 5. PT JAYA INOVATIF MASINDO (jayainovatifmasindo.com) — 8 lini mesin resmi
  // =========================================================================
  {
    id: "jim-eco-series",
    name: "Eco Series Automatic Servo Models",
    category: "Mesin Kemasan & Minuman",
    material: "Mesin",
    entity: "PT Jaya Inovatif Masindo",
    companyKey: "PT Jaya Inovatif Masindo",
    description:
      "Mesin PET blow-molding servo otomatis (ECO2–ECO6, 2–6 cavity, 1.800–7.000 BPH untuk botol <2 L) dengan pemanas infrared hemat energi 30–50%.",
    image: "/images/produk-entitas/jim/eco-series-servo.webp",
    imageFit: "contain",
    sourceUrl: "https://www.jayainovatifmasindo.com/mesin1.html",
  },
  {
    id: "jim-turbo-series",
    name: "Turbo Series Full Servo High-Speed Models",
    category: "Mesin Kemasan & Minuman",
    material: "Mesin",
    entity: "PT Jaya Inovatif Masindo",
    companyKey: "PT Jaya Inovatif Masindo",
    description:
      "Mesin blow-molding full servo sistem PTO (TURBO2–TURBO9, 2–9 cavity) berpresisi tinggi dan senyap dengan output hingga 13.000 BPH.",
    image: "/images/produk-entitas/jim/turbo-series-high-speed.webp",
    imageFit: "contain",
    sourceUrl: "https://www.jayainovatifmasindo.com/mesin2.html",
  },
  {
    id: "jim-bs-series",
    name: "BS Series Large Bottle Servo Automatic Models",
    category: "Mesin Kemasan & Minuman",
    material: "Mesin",
    entity: "PT Jaya Inovatif Masindo",
    companyKey: "PT Jaya Inovatif Masindo",
    description:
      "Mesin servo otomatis khusus botol besar 5 L – 20 L (BS2-5L hingga BS2-20L, 400–1.500 BPH) berstruktur pitch-changing & opsi air recycle hemat listrik.",
    image: "/images/produk-entitas/jim/bs-series-large-bottle.webp",
    imageFit: "contain",
    sourceUrl: "https://www.jayainovatifmasindo.com/mesin3.html",
  },
  {
    id: "jim-ms-galon",
    name: "MS Galon Semi-Automatic Blow Molding Series",
    category: "Mesin Kemasan & Minuman",
    material: "Mesin",
    entity: "PT Jaya Inovatif Masindo",
    companyKey: "PT Jaya Inovatif Masindo",
    description:
      "Rangkaian mesin blow-molding fleksibel (MS-3L hingga MS-20L) untuk produksi botol lebar dan galon 1,5 L – 20 L dengan neck 18–120 mm.",
    image: "/images/produk-entitas/jim/ms-galon-series.webp",
    imageFit: "contain",
    sourceUrl: "https://www.jayainovatifmasindo.com/mesin4.html",
  },
  {
    id: "jim-max-5-20l",
    name: "Max Series Full Electric Energy Saving (5–20L)",
    category: "Mesin Kemasan & Minuman",
    material: "Mesin",
    entity: "PT Jaya Inovatif Masindo",
    companyKey: "PT Jaya Inovatif Masindo",
    description:
      "Mesin blow-molding full elektrik hemat energi (MAX2-5L hingga MAX6-5L, 2–6 cavity) dengan kapasitas produksi 2.200–6.000 BPH.",
    image: "/images/produk-entitas/jim/max-series-5-20l.webp",
    imageFit: "contain",
    sourceUrl: "https://www.jayainovatifmasindo.com/mesin5.html",
  },
  {
    id: "jim-max-under-2-5l",
    name: "Max Series Full Electric Saving (<2,5L)",
    category: "Mesin Kemasan & Minuman",
    material: "Mesin",
    entity: "PT Jaya Inovatif Masindo",
    companyKey: "PT Jaya Inovatif Masindo",
    description:
      "Seri full elektrik kecepatan ultra-tinggi untuk botol 0,7 L, 1,5 L, dan 2,5 L (4–12 cavity) dengan output teoretis hingga 24.000 BPH.",
    image: "/images/produk-entitas/jim/max-series-under-2-5l.webp",
    imageFit: "contain",
    sourceUrl: "https://www.jayainovatifmasindo.com/mesin7.html",
  },
  {
    id: "jim-injection-molding",
    name: "PET Preform Injection Molding System",
    category: "Mesin Kemasan & Minuman",
    material: "Mesin",
    entity: "PT Jaya Inovatif Masindo",
    companyKey: "PT Jaya Inovatif Masindo",
    description:
      "Sistem mesin injection molding khusus preform PET berkecepatan tinggi (clamping +60%, ejector +50%) dengan unit Electromelt hemat energi >15%.",
    image: "/images/produk-entitas/jim/injection-molding-system.webp",
    imageFit: "contain",
    sourceUrl: "https://www.jayainovatifmasindo.com/mesin6.html",
  },
  {
    id: "jim-mp55-70-80d",
    name: "MP55 / MP70 / MP80D Extrusion Blow Molding",
    category: "Mesin Kemasan & Minuman",
    material: "Mesin",
    entity: "PT Jaya Inovatif Masindo",
    companyKey: "PT Jaya Inovatif Masindo",
    description:
      "Mesin extrusion blow molding struktur direct locking 3–4 tie bar dengan 1 hingga 6 die head untuk wadah 0,02 L – 10 L yang stabil dan mudah dirawat.",
    image: "/images/produk-entitas/jim/mp55-70-80d-extrusion.webp",
    imageFit: "contain",
    sourceUrl: "https://www.jayainovatifmasindo.com/mesin8.html",
  },

  // =========================================================================
  // 6. PT SINERGI ABADI PLASTIK / SIAPLAST (siaplast.id) — 4 lini biji plastik
  // =========================================================================
  {
    id: "sia-resin-pp",
    name: "Biji Plastik PP ORI (Polypropylene Virgin)",
    category: "Biji Plastik (Virgin Resin)",
    material: "PP",
    entity: "PT Sinergi Abadi Plastik",
    companyKey: "PT Sinergi Abadi Plastik",
    description:
      "Resin PP murni 100% ORI non-daur ulang (PP Homopolymer, Random Copolymer & Impact/Block Copolymer) untuk gelas, tutup botol, ember, wadah makanan, karung, dan tali rafia.",
    image: "/images/produk-entitas/siaplast/resin-pp-ori.webp",
    imageFit: "cover",
    sourceUrl: "https://siaplast.id/produk/pp/",
  },
  {
    id: "sia-resin-hdpe",
    name: "Biji Plastik HDPE ORI (High Density Polyethylene)",
    category: "Biji Plastik (Virgin Resin)",
    material: "HDPE",
    entity: "PT Sinergi Abadi Plastik",
    companyKey: "PT Sinergi Abadi Plastik",
    description:
      "Resin HDPE virgin padat & tahan bahan kimia (grade Blow Molding, Film, dan Injection) untuk botol oli/deterjen, jerigen, galon, pipa air, palet, dan kantong HD.",
    image: "/images/produk-entitas/siaplast/resin-hdpe-ori.webp",
    imageFit: "cover",
    sourceUrl: "https://siaplast.id/produk/hdpe/",
  },
  {
    id: "sia-resin-ldpe",
    name: "Biji Plastik LDPE ORI (Low Density Polyethylene)",
    category: "Biji Plastik (Virgin Resin)",
    material: "LDPE",
    entity: "PT Sinergi Abadi Plastik",
    companyKey: "PT Sinergi Abadi Plastik",
    description:
      "Resin LDPE virgin lentur dan bening (grade Film & Injection) ideal untuk plastik kemasan bening, shrink film, kantong lentur, lapisan karton, serta tutup lunak.",
    image: "/images/produk-entitas/siaplast/resin-ldpe-ori.webp",
    imageFit: "cover",
    sourceUrl: "https://siaplast.id/produk/ldpe/",
  },
  {
    id: "sia-resin-lldpe",
    name: "Biji Plastik LLDPE ORI (Linear Low Density PE)",
    category: "Biji Plastik (Virgin Resin)",
    material: "LLDPE",
    entity: "PT Sinergi Abadi Plastik",
    companyKey: "PT Sinergi Abadi Plastik",
    description:
      "Resin LLDPE virgin berdaya tarik tinggi dan tahan sobek (grade Film & Injection) untuk stretch film, kantong tebal, karung film, campuran LDPE, serta tandon air.",
    image: "/images/produk-entitas/siaplast/resin-lldpe-ori.webp",
    imageFit: "cover",
    sourceUrl: "https://siaplast.id/produk/lldpe/",
  },
];
