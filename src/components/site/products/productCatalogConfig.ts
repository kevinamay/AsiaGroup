import {
  GalleryProductCategory,
  GalleryProductItem,
} from "@/data/asiaGroupData";
import { ASIA_PLASTIK_CATEGORIES } from "@/data/asiaPlastikProducts";
import { ASPRA_CATEGORIES } from "@/data/aspraProducts";
import {
  BIOPLAST_PARENT_CATEGORIES,
  BIOPLAST_SUBCATEGORIES,
} from "@/data/bioplastProducts";
import { YJM_CATEGORIES } from "@/data/yjmProducts";
import { JIM_CATEGORIES } from "@/data/jimProducts";
import { SIAPLAST_CATEGORIES } from "@/data/siaplastProducts";
import {
  PRODUCT_COMPANY_GROUPS,
  type ProductCompanyKey,
  resolveProductCompanyKey,
} from "@/data/entityScrapedProducts";
import type { Locale } from "@/i18n/LanguageContext";
import { pickLocale } from "@/i18n/pickLocale";

export type CategoryFilter = "Semua" | GalleryProductCategory;
export type CompanyFilter = "Semua" | ProductCompanyKey;

export interface SubCategoryOption {
  id: string;
  name: Record<Locale, string>;
  subtitle: Record<Locale, string>;
  count: number;
}

export interface NestedSubCategoryOption extends SubCategoryOption {
  parentId: string;
}

export const MATERIAL_FILTERS = [
  "Semua",
  "PET",
  "HDPE",
  "PP",
  "LDPE",
  "LLDPE",
  "Mesin",
] as const;

export interface StudioLocaleCopy {
  eyebrowLeft: string;
  eyebrowRightSuffix: string;
  statSku: string;
  statCompanies: string;
  statCategories: string;
  companyHeading: string;
  allCompanies: string;
  apCategoryHeading: string;
  allApCategories: string;
  aspraCategoryHeading: string;
  allAspraCategories: string;
  bioCategoryHeading: string;
  allBioCategories: string;
  yjmCategoryHeading: string;
  allYjmCategories: string;
  jimCategoryHeading: string;
  allJimCategories: string;
  siaCategoryHeading: string;
  allSiaCategories: string;
  categoryHeading: string;
  materialHeading: string;
  machineLabel: string;
  trustTitle: string;
  trustBody: string;
  mobileFilterBtn: string;
  orderNowBtn: string;
  clearSearchAria: string;
  descHeading: string;
  specMaterial: string;
  specEntity: string;
  specProcess: string;
  specOem: string;
  specMachineSystem: string;
  specMachineService: string;
  specMachineCustom: string;
  specResinType: string;
  specResinApp: string;
  specResinStock: string;
  specResinGrade: string;
  standardsHeading: string;
  specDimensions: string;
  specWeight: string;
  specMachineSpec1: string;
  specMachineSpec2: string;
  specStaticLoad: string;
  itemLabel: string;
  viewOnSourceBtn: string;
  productsUnit: string;
  gradeFood: string;
  gradeIndustrial: string;
  moqFood: string;
  moqIndustrial: string;
  machineServiceVal: string;
  machineCustomVal: string;
  resinAppVal: string;
  resinStockVal: string;
  complianceFood: string[];
  complianceRoad: string[];
  complianceIndustrial: string[];
  complianceMachine: string[];
  complianceResin: string[];
}

export const STUDIO_COPY: Record<Locale, StudioLocaleCopy> = {
  id: {
    eyebrowLeft: "Katalog B2B Resmi",
    eyebrowRightSuffix: "SKU dari 6 Perusahaan",
    statSku: "Total SKU",
    statCompanies: "Perusahaan",
    statCategories: "Kategori",
    companyHeading: "Sub-Kategori Perusahaan",
    allCompanies: "Semua Perusahaan",
    apCategoryHeading: "Asia Plastik (15)",
    allApCategories: "Semua (81)",
    aspraCategoryHeading: "Asia Pramulia (10)",
    allAspraCategories: "Semua (180)",
    bioCategoryHeading: "Bioplast Unggul (4)",
    allBioCategories: "Semua (134)",
    yjmCategoryHeading: "Yoewono Jaya Mandiri (6)",
    allYjmCategories: "Semua (37)",
    jimCategoryHeading: "Jaya Inovatif Masindo (8)",
    allJimCategories: "Semua (38)",
    siaCategoryHeading: "Siaplast Virgin Resin (4)",
    allSiaCategories: "Semua (10)",
    categoryHeading: "Kategori Produk",
    materialHeading: "Material / Tipe",
    machineLabel: "Mesin",
    trustTitle: "Ekosistem Terintegrasi Asia Group",
    trustBody:
      "Mencakup 3 pabrik kemasan (Food Grade, Halal BPJPH, HACCP, ISO 9001:2015), 2 entitas mesin produksi, dan distributor biji plastik 100% virgin.",
    mobileFilterBtn: "Filter Katalog",
    orderNowBtn: "Pesan Sekarang",
    clearSearchAria: "Hapus pencarian",
    descHeading: "Deskripsi Produk",
    specMaterial: "Material Polimer",
    specEntity: "Perusahaan Penyedia",
    specProcess: "Proses Manufaktur",
    specOem: "Kustomisasi OEM",
    specMachineSystem: "Kategori Sistem",
    specMachineService: "Dukungan Teknis",
    specMachineCustom: "Konfigurasi Lini",
    specResinType: "Jenis Biji Plastik",
    specResinApp: "Aplikasi Mesin",
    specResinStock: "Gudang & Keaslian",
    specResinGrade: "Kemasan & Jaminan",
    standardsHeading: "Standar & Keunggulan Relevan",
    specDimensions: "Dimensi",
    specWeight: "Berat",
    specMachineSpec1: "Model & Spesifikasi",
    specMachineSpec2: "Kapasitas & Daya",
    specStaticLoad: "Beban Statis",
    itemLabel: "Item",
    viewOnSourceBtn: "Lihat Halaman Sumber",
    productsUnit: "Produk",
    gradeFood: "Virgin Food-Contact Resin",
    gradeIndustrial: "Industrial Heavy-Duty Polymer",
    moqFood: "Custom warna, gramasi & sablon/IML tersedia",
    moqIndustrial: "Tersedia spesifikasi custom warna & ketebalan dinding",
    machineServiceVal: "Engineering, Installation & Commissioning",
    machineCustomVal: "Kapasitas BPH & layout pabrik dapat disesuaikan",
    resinAppVal: "Injection, Blow Molding, Extrusion & Thermoforming",
    resinStockVal: "Gudang Surabaya & Tangerang · 100% Virgin ORI",
    complianceFood: [
      "Food Grade (BPOM & FDA)",
      "Halal BPJPH",
      "HACCP",
      "ISO 9001:2015",
    ],
    complianceRoad: [
      "Heavy-Duty UV Stabilized",
      "ISO 9001:2015",
      "TKDN Certified",
    ],
    complianceIndustrial: [
      "Chemical Resistant",
      "ISO 9001:2015",
      "Stackable B2B Standard",
    ],
    complianceMachine: [
      "Turnkey Industrial Line",
      "PLC / Full Servo Control",
      "After-Sales & Spare Parts",
    ],
    complianceResin: [
      "100% Virgin Resin ORI",
      "Non-Daur Ulang (Segel Pabrik)",
      "TDS Tersedia",
      "Armada Kirim Sendiri",
    ],
  },
  en: {
    eyebrowLeft: "Official B2B Catalog",
    eyebrowRightSuffix: "SKUs across 6 Companies",
    statSku: "Total SKUs",
    statCompanies: "Companies",
    statCategories: "Categories",
    companyHeading: "Company Sub-Categories",
    allCompanies: "All Companies",
    apCategoryHeading: "Asia Plastik (15)",
    allApCategories: "All (81)",
    aspraCategoryHeading: "Asia Pramulia (10)",
    allAspraCategories: "All (180)",
    bioCategoryHeading: "Bioplast Unggul (4)",
    allBioCategories: "All (134)",
    yjmCategoryHeading: "Yoewono Jaya Mandiri (6)",
    allYjmCategories: "All (37)",
    jimCategoryHeading: "Jaya Inovatif Masindo (8)",
    allJimCategories: "All (38)",
    siaCategoryHeading: "Siaplast Virgin Resin (4)",
    allSiaCategories: "All (10)",
    categoryHeading: "Product Categories",
    materialHeading: "Material / Type",
    machineLabel: "Machinery",
    trustTitle: "Asia Group Integrated Ecosystem",
    trustBody:
      "Uniting 3 packaging factories (Food Grade, BPJPH Halal, HACCP, ISO 9001:2015), 2 industrial machinery providers, and 100% virgin resin distribution.",
    mobileFilterBtn: "Catalog Filters",
    orderNowBtn: "Order Now",
    clearSearchAria: "Clear search",
    descHeading: "Product Description",
    specMaterial: "Polymer Material",
    specEntity: "Group Company",
    specProcess: "Manufacturing Process",
    specOem: "OEM Customization",
    specMachineSystem: "System Type",
    specMachineService: "Technical Support",
    specMachineCustom: "Line Configuration",
    specResinType: "Resin Polymer",
    specResinApp: "Machine Applications",
    specResinStock: "Warehouses & Purity",
    specResinGrade: "Packaging & Purity",
    standardsHeading: "Relevant Standards & Highlights",
    specDimensions: "Dimensions",
    specWeight: "Weight",
    specMachineSpec1: "Model & Specs",
    specMachineSpec2: "Output & Power",
    specStaticLoad: "Static Load",
    itemLabel: "Item",
    viewOnSourceBtn: "View Source Page",
    productsUnit: "Items",
    gradeFood: "Virgin Food-Contact Resin",
    gradeIndustrial: "Industrial Heavy-Duty Polymer",
    moqFood: "Custom colors, neck weights & IML/printing available",
    moqIndustrial: "Custom colors & wall-thickness engineering available",
    machineServiceVal: "Engineering, Installation & Commissioning",
    machineCustomVal: "Custom BPH output & plant layout available",
    resinAppVal: "Injection, Blow Molding, Extrusion & Thermoforming",
    resinStockVal: "Surabaya & Tangerang Warehouses · 100% Virgin",
    complianceFood: [
      "Food Grade (BPOM & FDA)",
      "Halal BPJPH",
      "HACCP",
      "ISO 9001:2015",
    ],
    complianceRoad: [
      "Heavy-Duty UV Stabilized",
      "ISO 9001:2015",
      "TKDN Certified",
    ],
    complianceIndustrial: [
      "Chemical Resistant",
      "ISO 9001:2015",
      "Stackable B2B Standard",
    ],
    complianceMachine: [
      "Turnkey Industrial Line",
      "PLC / Full Servo Control",
      "After-Sales & Spare Parts",
    ],
    complianceResin: [
      "100% Original Virgin Resin",
      "Factory Sealed (Non-Recycled)",
      "TDS Available",
      "In-House Delivery Fleet",
    ],
  },
  zh: {
    eyebrowLeft: "官方 B2B 产品目录",
    eyebrowRightSuffix: "款产品 · 6 家成员企业",
    statSku: "产品总数",
    statCompanies: "成员企业",
    statCategories: "产品分类",
    companyHeading: "按企业子分类筛选",
    allCompanies: "全部企业",
    apCategoryHeading: "Asia Plastik (15)",
    allApCategories: "全部 (81)",
    aspraCategoryHeading: "Asia Pramulia (10)",
    allAspraCategories: "全部 (180)",
    bioCategoryHeading: "Bioplast (4)",
    allBioCategories: "全部 (134)",
    yjmCategoryHeading: "Yoewono YJM 机械 (6)",
    allYjmCategories: "全部 (37)",
    jimCategoryHeading: "Jaya Inovatif JIM (8)",
    allJimCategories: "全部 (38)",
    siaCategoryHeading: "Siaplast 原生树脂 (4)",
    allSiaCategories: "全部 (10)",
    categoryHeading: "产品分类",
    materialHeading: "材质 / 类型",
    machineLabel: "机械设备",
    trustTitle: "Asia Group 一体化产业生态",
    trustBody:
      "涵盖 3 家塑料包装制造厂（食品级、清真、HACCP、ISO 9001:2015）、2 家饮料及吹瓶机械公司及 100% 原生树脂原料分销。",
    mobileFilterBtn: "筛选目录",
    orderNowBtn: "立即订购",
    clearSearchAria: "清除搜索",
    descHeading: "产品说明",
    specMaterial: "聚合物材质",
    specEntity: "所属企业",
    specProcess: "成型工艺",
    specOem: "OEM 定制服务",
    specMachineSystem: "设备系统类别",
    specMachineService: "工程技术支持",
    specMachineCustom: "产线配置",
    specResinType: "树脂类型",
    specResinApp: "适用加工工艺",
    specResinStock: "仓储与纯度",
    specResinGrade: "包装与品质",
    standardsHeading: "相关标准与优势",
    specDimensions: "规格尺寸",
    specWeight: "产品重量",
    specMachineSpec1: "型号与规格",
    specMachineSpec2: "产能与功率",
    specStaticLoad: "静载承重",
    itemLabel: "第",
    viewOnSourceBtn: "查看官网原页",
    productsUnit: "款产品",
    gradeFood: "原生食品接触级树脂",
    gradeIndustrial: "重型工业级聚合物",
    moqFood: "支持定制颜色、克重及丝印/IML 模内贴标",
    moqIndustrial: "支持定制颜色与工业壁厚规格",
    machineServiceVal: "工程支持、安装调试与交付培训",
    machineCustomVal: "支持按工厂产能 (BPH) 定制整线方案",
    resinAppVal: "注塑、吹塑、挤出与热成型",
    resinStockVal: "泗水与坦格朗双仓 · 100% 原生颗粒",
    complianceFood: [
      "食品级 (BPOM & FDA)",
      "清真认证 BPJPH",
      "HACCP",
      "ISO 9001:2015",
    ],
    complianceRoad: ["重型抗紫外线", "ISO 9001:2015", "TKDN 认证"],
    complianceIndustrial: ["耐化学腐蚀", "ISO 9001:2015", "B2B 堆码标准"],
    complianceMachine: ["交钥匙工业整线", "PLC / 全伺服控制", "售后与备件支持"],
    complianceResin: [
      "100% 原厂原生颗粒",
      "非再生料",
      "提供 TDS 报告",
      "自有车队配送",
    ],
  },
};

export type CompanyUrlParamKey =
  | "apCat"
  | "aspraCat"
  | "bioCat"
  | "yjmCat"
  | "jimCat"
  | "siaCat";

type CopyStringKey = {
  [K in keyof StudioLocaleCopy]: StudioLocaleCopy[K] extends string ? K : never;
}[keyof StudioLocaleCopy];

export interface CompanyCatalogConfig {
  companyKey: ProductCompanyKey;
  urlParam: CompanyUrlParamKey;
  skuPrefix: string;
  headingKey: CopyStringKey;
  allLabelKey: CopyStringKey;
  categories: SubCategoryOption[];
  sectionCategories: SubCategoryOption[];
  nestedChildren?: NestedSubCategoryOption[];
  multiTagMatch?: boolean;
}

export const COMPANY_CATALOG_CONFIGS: CompanyCatalogConfig[] = [
  {
    companyKey: "CV Asia & PT Asia Plastik",
    urlParam: "apCat",
    skuPrefix: "AP",
    headingKey: "apCategoryHeading",
    allLabelKey: "allApCategories",
    categories: ASIA_PLASTIK_CATEGORIES as SubCategoryOption[],
    sectionCategories: ASIA_PLASTIK_CATEGORIES as SubCategoryOption[],
  },
  {
    companyKey: "PT Asia Pramulia Tbk",
    urlParam: "aspraCat",
    skuPrefix: "ASPRA",
    headingKey: "aspraCategoryHeading",
    allLabelKey: "allAspraCategories",
    categories: ASPRA_CATEGORIES as SubCategoryOption[],
    sectionCategories: ASPRA_CATEGORIES as SubCategoryOption[],
    multiTagMatch: true,
  },
  {
    companyKey: "PT Bioplast Unggul",
    urlParam: "bioCat",
    skuPrefix: "BIO",
    headingKey: "bioCategoryHeading",
    allLabelKey: "allBioCategories",
    categories: BIOPLAST_PARENT_CATEGORIES as SubCategoryOption[],
    sectionCategories: BIOPLAST_SUBCATEGORIES as SubCategoryOption[],
    nestedChildren: BIOPLAST_SUBCATEGORIES as NestedSubCategoryOption[],
  },
  {
    companyKey: "PT Yoewono Jaya Mandiri",
    urlParam: "yjmCat",
    skuPrefix: "YJM",
    headingKey: "yjmCategoryHeading",
    allLabelKey: "allYjmCategories",
    categories: YJM_CATEGORIES as SubCategoryOption[],
    sectionCategories: YJM_CATEGORIES as SubCategoryOption[],
  },
  {
    companyKey: "PT Jaya Inovatif Masindo",
    urlParam: "jimCat",
    skuPrefix: "JIM",
    headingKey: "jimCategoryHeading",
    allLabelKey: "allJimCategories",
    categories: JIM_CATEGORIES as SubCategoryOption[],
    sectionCategories: JIM_CATEGORIES as SubCategoryOption[],
  },
  {
    companyKey: "PT Sinergi Abadi Plastik",
    urlParam: "siaCat",
    skuPrefix: "SIA",
    headingKey: "siaCategoryHeading",
    allLabelKey: "allSiaCategories",
    categories: SIAPLAST_CATEGORIES as SubCategoryOption[],
    sectionCategories: SIAPLAST_CATEGORIES as SubCategoryOption[],
  },
];

export const COMPANY_CATALOG_MAP = Object.fromEntries(
  COMPANY_CATALOG_CONFIGS.map((cfg) => [cfg.companyKey, cfg])
) as Record<ProductCompanyKey, CompanyCatalogConfig>;

export interface CatalogFilterState {
  material: string;
  company: CompanyFilter;
  subCategory: string;
}

export function getProductCompanyKey(
  p: GalleryProductItem
): ProductCompanyKey {
  return (
    p.companyKey ??
    resolveProductCompanyKey(p.entity) ??
    "CV Asia & PT Asia Plastik"
  );
}

export function resolveNestedParentId(
  config: CompanyCatalogConfig | undefined,
  subCategoryId: string
): string | null {
  if (!config?.nestedChildren || subCategoryId === "Semua") return null;
  const directParent = config.categories.find((c) => c.id === subCategoryId);
  if (directParent) return directParent.id;
  const child = config.nestedChildren.find((c) => c.id === subCategoryId);
  return child?.parentId ?? null;
}

export function isValidSubCategoryForCompany(
  config: CompanyCatalogConfig,
  id: string | null
): id is string {
  if (!id) return false;
  if (config.categories.some((c) => c.id === id)) return true;
  if (config.nestedChildren?.some((c) => c.id === id)) return true;
  return false;
}

export function findSubCategoryMeta(
  config: CompanyCatalogConfig | undefined,
  id: string
): SubCategoryOption | undefined {
  if (!config || id === "Semua") return undefined;
  return (
    config.categories.find((c) => c.id === id) ??
    config.nestedChildren?.find((c) => c.id === id)
  );
}

export function matchesCompanySubCategory(
  prod: GalleryProductItem,
  config: CompanyCatalogConfig,
  subCategoryId: string
): boolean {
  if (subCategoryId === "Semua") return true;
  if (config.nestedChildren) {
    return (
      prod.parentCategoryId === subCategoryId ||
      prod.subCategoryId === subCategoryId ||
      Boolean(prod.subCategoryIds?.includes(subCategoryId))
    );
  }
  if (config.multiTagMatch) {
    return (
      Boolean(prod.subCategoryIds?.includes(subCategoryId)) ||
      prod.subCategoryId === subCategoryId
    );
  }
  return prod.subCategoryId === subCategoryId;
}

export function parseCatalogUrlParams(
  searchParams: Pick<URLSearchParams, "get">
): CatalogFilterState {
  const rawMaterial = searchParams.get("material");
  const material =
    rawMaterial &&
    MATERIAL_FILTERS.includes(rawMaterial as (typeof MATERIAL_FILTERS)[number])
      ? rawMaterial
      : "Semua";

  for (const cfg of COMPANY_CATALOG_CONFIGS) {
    const rawSub = searchParams.get(cfg.urlParam);
    if (isValidSubCategoryForCompany(cfg, rawSub)) {
      return {
        material,
        company: cfg.companyKey,
        subCategory: rawSub,
      };
    }
  }

  const resolvedCompany = resolveProductCompanyKey(searchParams.get("entitas"));
  return {
    material,
    company: resolvedCompany ?? "Semua",
    subCategory: "Semua",
  };
}

export function serializeCatalogUrlParams(
  baseSearch: string,
  state: CatalogFilterState
): string {
  const params = new URLSearchParams(baseSearch);
  if (state.material === "Semua") params.delete("material");
  else params.set("material", state.material);

  if (state.company === "Semua") params.delete("entitas");
  else params.set("entitas", state.company);

  for (const cfg of COMPANY_CATALOG_CONFIGS) {
    if (
      state.company === cfg.companyKey &&
      state.subCategory !== "Semua"
    ) {
      params.set(cfg.urlParam, state.subCategory);
    } else {
      params.delete(cfg.urlParam);
    }
  }

  return params.toString();
}

export function buildProductOrderWaMessage(
  prod: GalleryProductItem & { categoryLabel: string },
  sku: string,
  copy: StudioLocaleCopy,
  locale: Locale
): string {
  const productType = prod.subCategoryLabel ?? prod.categoryLabel;
  const materialLabel =
    prod.material === "Mesin" ? copy.machineLabel : prod.material;
  const specParts = [prod.dimensions, prod.weight, prod.staticLoad].filter(
    Boolean
  );
  const specLine = specParts.join(" · ");

  if (locale === "en") {
    return [
      "Hello Asia Group Sales Team, I would like to order / inquire about the following product:",
      `• Product Type: ${productType}`,
      `• Product Name: ${prod.name} (${sku})`,
      `• Material / Spec: ${materialLabel}`,
      ...(specLine ? [`• Dimensions / Capacity: ${specLine}`] : []),
      `• Company: ${prod.entity}`,
      "",
      "Please share stock availability, MOQ, and quotation details. Thank you.",
    ].join("\n");
  }

  if (locale === "zh") {
    return [
      "您好 Asia Group 销售团队，我想咨询 / 订购以下产品：",
      `• 产品类别：${productType}`,
      `• 产品名称：${prod.name} (${sku})`,
      `• 材质 / 类型：${materialLabel}`,
      ...(specLine ? [`• 规格参数：${specLine}`] : []),
      `• 所属企业：${prod.entity}`,
      "",
      "请提供现货情况、起订量 (MOQ) 及报价单，谢谢！",
    ].join("\n");
  }

  return [
    "Halo Tim Sales Asia Group, saya ingin memesan / menanyakan tipe barang berikut:",
    `• Tipe / Kategori: ${productType}`,
    `• Nama Produk: ${prod.name} (${sku})`,
    `• Material / Jenis: ${materialLabel}`,
    ...(specLine ? [`• Spesifikasi: ${specLine}`] : []),
    `• Perusahaan: ${prod.entity}`,
    "",
    "Mohon informasi ketersediaan stok, MOQ, dan penawaran harganya. Terima kasih.",
  ].join("\n");
}

export function getMaterialBadgeStyle(material: string): string {
  const m = material.toUpperCase();
  if (m.includes("MESIN")) return "bg-slate-800 text-white border-slate-700";
  if (m.includes("ALUMINIUM"))
    return "bg-zinc-100 text-zinc-800 border-zinc-300";
  if (m.includes("LLDPE"))
    return "bg-violet-50 text-violet-800 border-violet-200";
  if (m.includes("LDPE")) return "bg-teal-50 text-teal-800 border-teal-200";
  if (m.includes("PET") && m.includes("HDPE"))
    return "bg-indigo-50 text-indigo-800 border-indigo-200";
  if (m.includes("PET")) return "bg-sky-50 text-sky-800 border-sky-200";
  if (m.includes("HDPE") && m.includes("PVC"))
    return "bg-orange-50 text-orange-800 border-orange-200";
  if (m.includes("HDPE"))
    return "bg-emerald-50 text-emerald-800 border-emerald-200";
  if (m.includes("PP")) return "bg-amber-50 text-amber-800 border-amber-200";
  return "bg-slate-100 text-slate-700 border-slate-200";
}

const FOOD_SUBCATEGORIES = new Set([
  "botol-minyak-goreng",
  "botol-minyak",
  "botol-horeka",
  "galon-air",
  "petcan",
  "toples",
  "cap",
  "botol-pet",
  "kaleng-pet",
  "kaleng-pop",
  "toples-pet",
  "toples-bumbu",
  "galon-pet-19-lt",
  "wadah-makanan",
]);

const FOOD_PRODUCT_IDS = new Set([
  "ap-56-jerigen-lipat-5-liter",
  "ap-28-galon-pet-19-liter",
  "ap-29-galon-pet-15-liter-with-handle",
  "ap-30-galon-pet-kotak-5-liter-with-handle",
  "ap-31-botol-pet-minuman-bulat-350-ml-500-ml",
  "ap-33-botol-pet-air-zam-zam-250-ml",
  "ap-34-toples-pet-bumbu-200-ml-dengan-flip-top-shaker",
]);

const INJECTION_SUBCATEGORIES = new Set([
  "pallet-industri",
  "keranjang-industri",
  "box-lipat",
  "kaleng-pail-plastik",
  "pail",
  "cap",
  "keranjang-ayam",
  "krat-industri",
  "wadah-makanan",
]);

const INJECTION_PRODUCT_IDS = new Set([
  "aspra-070-pot-lulur",
  "aspra-086-thinwall-750ml",
  "aspra-097-egg-tray-kecil",
  "aspra-118-egg-tray",
  "ap-79-container-soft-shelled-crab",
  "ap-80-clam-basket-type-01",
  "ap-81-clam-basket-type-02",
]);

export interface ProductDisplayMeta {
  sku: string;
  kind: "machine" | "resin" | "packaging";
  compliance: string[];
  spec1Label: string;
  spec1Val: string;
  spec2Label: string;
  spec2Val: string;
  spec3Label: string;
  spec3Val: string;
  spec4Label: string;
  spec4Val: string;
}

export function getProductMeta(
  item: GalleryProductItem & { categoryLabel?: string },
  companyLocalIndex: number,
  copy: StudioLocaleCopy,
  locale: Locale
): ProductDisplayMeta {
  const companyKey = getProductCompanyKey(item);
  const skuPrefix = COMPANY_CATALOG_MAP[companyKey].skuPrefix;
  const sku = `${skuPrefix}-${String(companyLocalIndex + 1).padStart(2, "0")}`;

  if (item.category === "Mesin Kemasan & Minuman") {
    return {
      sku,
      kind: "machine",
      compliance: copy.complianceMachine,
      spec1Label: copy.specMachineSystem,
      spec1Val: item.categoryLabel ?? item.category,
      spec2Label: copy.specEntity,
      spec2Val: item.entity,
      spec3Label: copy.specMachineService,
      spec3Val: copy.machineServiceVal,
      spec4Label: copy.specMachineCustom,
      spec4Val: copy.machineCustomVal,
    };
  }

  if (item.category === "Biji Plastik (Virgin Resin)") {
    const virginTag = pickLocale(locale, {
      id: "Virgin ORI",
      en: "100% Virgin",
      zh: "100% 原生树脂",
    });
    return {
      sku,
      kind: "resin",
      compliance: copy.complianceResin,
      spec1Label: copy.specResinType,
      spec1Val: `${item.material} ${virginTag}`,
      spec2Label: copy.specEntity,
      spec2Val: item.entity,
      spec3Label: copy.specResinApp,
      spec3Val: copy.resinAppVal,
      spec4Label: copy.specResinStock,
      spec4Val: copy.resinStockVal,
    };
  }

  const isFood =
    item.category === "Kemasan Minuman & F&B" ||
    item.category === "Toples & Kemasan Makanan" ||
    (item.subCategoryId !== undefined &&
      FOOD_SUBCATEGORIES.has(item.subCategoryId)) ||
    FOOD_PRODUCT_IDS.has(item.id);

  const matUpper = item.material.toUpperCase();
  const isInjection =
    item.parentCategoryId === "ember-kaleng-pp" ||
    (item.subCategoryId !== undefined &&
      INJECTION_SUBCATEGORIES.has(item.subCategoryId)) ||
    INJECTION_PRODUCT_IDS.has(item.id) ||
    item.id.includes("ember") ||
    item.id.includes("pail");

  const processLabel = matUpper.includes("ALUMINIUM")
    ? pickLocale(locale, {
        id: "Metal Stamping & Pressing",
        en: "Metal Stamping & Pressing",
        zh: "金属冲压成型 (Metal Stamping)",
      })
    : isInjection
      ? pickLocale(locale, {
          id: "Injection Molding (Cetak Injeksi)",
          en: "Injection Molding",
          zh: "注塑成型 (Injection Molding)",
        })
      : matUpper.includes("PET")
        ? pickLocale(locale, {
            id: "Injection Stretch Blow Molding",
            en: "Injection Stretch Blow Molding",
            zh: "注拉吹成型 (ISBM)",
          })
        : pickLocale(locale, {
            id: "Extrusion Blow Molding",
            en: "Extrusion Blow Molding",
            zh: "挤出吹塑成型 (EBM)",
          });

  const compliance = isFood
    ? copy.complianceFood
    : item.category === "Infrastruktur & Keselamatan Jalan"
      ? copy.complianceRoad
      : copy.complianceIndustrial;

  return {
    sku,
    kind: "packaging",
    compliance,
    spec1Label: copy.specMaterial,
    spec1Val: `${item.material} — ${
      isFood ? copy.gradeFood : copy.gradeIndustrial
    }`,
    spec2Label: copy.specEntity,
    spec2Val: item.entity,
    spec3Label: copy.specProcess,
    spec3Val: processLabel,
    spec4Label: copy.specOem,
    spec4Val: isFood ? copy.moqFood : copy.moqIndustrial,
  };
}

export { PRODUCT_COMPANY_GROUPS };
