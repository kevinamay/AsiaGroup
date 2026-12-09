export type ProductCompanyKey =
  | "CV Asia & PT Asia Plastik"
  | "PT Asia Pramulia Tbk"
  | "PT Bioplast Unggul"
  | "PT Yoewono Jaya Mandiri"
  | "PT Jaya Inovatif Masindo"
  | "PT Sinergi Abadi Plastik";

export type InquiryRfqDivision =
  | "Plastic Manufacture"
  | "Recycling"
  | "Trading";

export interface ProductCompanyGroupMeta {
  key: ProductCompanyKey;
  shortLabel: string;
  website: string;
  websiteLabel: string;
  location: string;
  rfqDivision: InquiryRfqDivision;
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
      id: "15 kategori manufaktur lengkap (81 SKU) — Pallet, Keranjang, Box Lipat, Lalu Lintas, Botol PET/HDPE, Kosmetik, Minyak Goreng, Jerigen, Pail, hingga Perikanan.",
      en: "Complete 15 manufacturing categories (81 SKUs) — Pallets, Crates, Foldable Boxes, Road Safety, PET/HDPE Bottles, Cosmetics, Cooking Oil, Jerrycans, Pails & Marine.",
      zh: "完整的 15 大注塑与吹塑品类（81 款产品）——托盘、周转筐、折叠箱、交通隔离、PET/HDPE 瓶、化妆品、食用油、化工桶、涂料圆桶及水产养殖。",
    },
  },
  {
    key: "PT Asia Pramulia Tbk",
    shortLabel: "PT Asia Pramulia Tbk",
    website: "https://asiapramulia.com/id/",
    websiteLabel: "asiapramulia.com",
    location: "Surabaya, Sidoarjo & Pasuruan, Jawa Timur",
    rfqDivision: "Plastic Manufacture",
    aliases: ["PT Asia Pramulia Tbk", "ASPRA", "Asia Pramulia"],
    tagline: {
      id: "10 sub-kategori lengkap (180 SKU) — Kemasan Horeka, Minyak, Perawatan Pribadi, Kimia & Pelumas, Kaleng PET, Makanan/Biskuit, Galon AMDK, Cat, Tutup & Lainnya.",
      en: "Complete 10 sub-categories (180 SKUs) — Horeca, Cooking Oil, Personal Care, Chemical/Lubricants, PET Cans, Food/Biscuit Jars, AMDK Gallons, Paint Pails, Closures & More.",
      zh: "完整的 10 大产品子类（180 款 SKU）——餐饮包装、食用油瓶、个护医药、化工润滑油、PET 易拉罐、食品饼干罐、AMDK 饮用水桶、涂料桶及瓶盖配件。",
    },
  },
  {
    key: "PT Bioplast Unggul",
    shortLabel: "PT Bioplast Unggul",
    website: "https://bioplast.co.id/",
    websiteLabel: "bioplast.co.id",
    location: "Pasar Kemis, Tangerang, Banten",
    rfqDivision: "Plastic Manufacture",
    aliases: ["PT Bioplast Unggul", "Bioplast"],
    tagline: {
      id: "4 kategori utama & 18 sub-kategori lengkap (134 SKU) — Ember & Kaleng PP, Kemasan HDPE, Kemasan PET (Botol, Kaleng & Toples), hingga Galon 19L, Krat & Mesin Sealing.",
      en: "Complete 4 parent categories & 18 sub-categories (134 SKUs) — PP Buckets & Pails, HDPE Containers, PET Bottles/Cans/Jars, 19L Gallons, Crates & Can Sealers.",
      zh: "完整的 4 大主类与 18 个子分类（134 款 SKU）——PP 桶与罐、HDPE 化工桶、PET 瓶/易拉罐/调味罐、19 升大桶、周转筐及封罐机。",
    },
  },
  {
    key: "PT Yoewono Jaya Mandiri",
    shortLabel: "PT Yoewono Jaya Mandiri",
    website: "https://yjmmachine.com/projects",
    websiteLabel: "yjmmachine.com",
    location: "Surabaya, Jawa Timur",
    rfqDivision: "Trading",
    aliases: ["PT Yoewono Jaya Mandiri", "YJM"],
    tagline: {
      id: "37 mesin produksi & pengemasan minuman terintegrasi — sterilisasi, combiblock, monobloc 3-in-1, labeling, shrink wrapper hingga robot palletizer.",
      en: "37 beverage processing & packaging machines — sterilization, combiblock, 3-in-1 monoblocs, labeling, shrink wrappers & robot palletizers.",
      zh: "37 套饮料加工与包装机械——杀菌系统、吹灌旋一体机、三合一灌装线、贴标热缩包装及机器人码垛系统。",
    },
  },
  {
    key: "PT Jaya Inovatif Masindo",
    shortLabel: "PT Jaya Inovatif Masindo",
    website: "https://www.jayainovatifmasindo.com/products.html",
    websiteLabel: "jayainovatifmasindo.com",
    location: "Surabaya, Jawa Timur",
    rfqDivision: "Trading",
    aliases: ["PT Jaya Inovatif Masindo", "JIM"],
    tagline: {
      id: "38 model mesin blow-molding & injeksi — Eco Servo, Turbo Full Servo, BS Series, MS Galon, Max Full Electric (0,7L–20L), Preform & MP55/70/80D.",
      en: "38 PET blow-molding & injection models — Eco Servo, Turbo Full Servo, BS Series, MS Gallon, Max Full Electric (0.7L–20L), Preform & Extrusion MP55/70/80D.",
      zh: "38 款 PET 吹瓶与注塑机型——ECO 经济伺服、TURBO 全伺服高速、BS 大瓶、MS 半自动广口、MAX 全电动节能 (0.7L–20L)、瓶胚注塑及 MP 挤出吹塑。",
    },
  },
  {
    key: "PT Sinergi Abadi Plastik",
    shortLabel: "PT Sinergi Abadi Plastik",
    website: "https://siaplast.id/produk/",
    websiteLabel: "siaplast.id",
    location: "Surabaya & Tangerang",
    rfqDivision: "Trading",
    aliases: ["PT Sinergi Abadi Plastik", "Siaplast"],
    tagline: {
      id: "10 grade biji plastik murni (100% Virgin Resin ORI) — PP, HDPE, LDPE & LLDPE dari gudang Surabaya dan Tangerang.",
      en: "10 virgin plastic resin grades (100% Original Non-Recycled) — PP, HDPE, LDPE & LLDPE stocked in Surabaya and Tangerang.",
      zh: "10 款 100% 原生塑料颗粒（非再生料）——PP、HDPE、LDPE 与 LLDPE，泗水及坦格朗双仓现货直供。",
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

const companyWebsiteByKey = (key: ProductCompanyKey) => {
  const found = PRODUCT_COMPANY_GROUPS.find((g) => g.key === key)!;
  return { url: found.website, label: found.websiteLabel };
};

/**
 * Single source of truth mapping subsidiary slug IDs to official website URLs,
 * derived directly from PRODUCT_COMPANY_GROUPS.
 */
export const SUBSIDIARY_OFFICIAL_WEBSITES: Record<
  string,
  { url: string; label: string }
> = {
  "cv-asia": companyWebsiteByKey("CV Asia & PT Asia Plastik"),
  "pt-asia-plastik": companyWebsiteByKey("CV Asia & PT Asia Plastik"),
  "pt-asia-pramulia": companyWebsiteByKey("PT Asia Pramulia Tbk"),
  "pt-bioplast-unggul": companyWebsiteByKey("PT Bioplast Unggul"),
  "pt-yoewono-jaya-mandiri": {
    url: "https://yjmmachine.com/",
    label: companyWebsiteByKey("PT Yoewono Jaya Mandiri").label,
  },
  "pt-jaya-inovatif-masindo": {
    url: "https://www.jayainovatifmasindo.com/",
    label: companyWebsiteByKey("PT Jaya Inovatif Masindo").label,
  },
  "pt-sinergi-abadi-plastik": {
    url: "https://siaplast.id/",
    label: companyWebsiteByKey("PT Sinergi Abadi Plastik").label,
  },
};
