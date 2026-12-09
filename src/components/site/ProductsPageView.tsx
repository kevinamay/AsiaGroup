"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  ArrowUpRight,
  Building2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Globe,
  Layers,
  MessageCircle,
  RotateCcw,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { buildWhatsAppUrl } from "@/config/siteConfig";
import {
  GalleryProductCategory,
  GalleryProductItem,
} from "@/data/asiaGroupData";
import {
  ASIA_PLASTIK_CATEGORIES,
  type AsiaPlastikCategoryId,
} from "@/data/asiaPlastikProducts";
import {
  ASPRA_CATEGORIES,
  type AspraCategoryId,
} from "@/data/aspraProducts";
import {
  BIOPLAST_PARENT_CATEGORIES,
  BIOPLAST_SUBCATEGORIES,
  type BioplastParentCategoryId,
  type BioplastSubCategoryId,
} from "@/data/bioplastProducts";
import {
  YJM_CATEGORIES,
  type YjmCategoryId,
} from "@/data/yjmProducts";
import {
  JIM_CATEGORIES,
  type JimCategoryId,
} from "@/data/jimProducts";
import {
  SIAPLAST_CATEGORIES,
  type SiaplastCategoryId,
} from "@/data/siaplastProducts";
import {
  PRODUCT_COMPANY_GROUPS,
  type ProductCompanyKey,
  resolveProductCompanyKey,
} from "@/data/entityScrapedProducts";
import { Locale, useLanguage } from "@/i18n/LanguageContext";
import { getLocalizedAsiaGroupData } from "@/i18n/localizedData";
import { UI_TRANSLATIONS } from "@/i18n/uiTranslations";
import { EXTRA_FEATURE_TEXTS } from "@/i18n/extraFeatureTranslations";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { ScrollReveal } from "./ScrollReveal";

type CategoryFilter = "Semua" | GalleryProductCategory;
type CompanyFilter = "Semua" | ProductCompanyKey;
type ApCategoryFilter = "Semua" | AsiaPlastikCategoryId;
type AspraCategoryFilter = "Semua" | AspraCategoryId;
type BioCategoryFilter =
  | "Semua"
  | BioplastParentCategoryId
  | BioplastSubCategoryId;
type YjmCategoryFilter = "Semua" | YjmCategoryId;
type JimCategoryFilter = "Semua" | JimCategoryId;
type SiaCategoryFilter = "Semua" | SiaplastCategoryId;

const MATERIAL_FILTERS = [
  "Semua",
  "PET",
  "HDPE",
  "PP",
  "LDPE",
  "LLDPE",
  "PVC",
  "Aluminium",
  "Mesin",
] as const;

interface SubCategoryOption {
  id: string;
  count: number;
  name: Record<Locale, string>;
  subtitle: Record<Locale, string>;
}

interface StudioLocaleCopy {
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
  specDimensions: string;
  specWeight: string;
  specMachineSpec1: string;
  specMachineSpec2: string;
  specStaticLoad: string;
  standardsHeading: string;
  itemLabel: string;
  focusCompanyBtn: string;
  showAllCompaniesBtn: string;
  officialSiteBtn: string;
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

const STUDIO_COPY: Record<Locale, StudioLocaleCopy> = {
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
    focusCompanyBtn: "Fokus Entitas",
    showAllCompaniesBtn: "Semua Perusahaan",
    officialSiteBtn: "Web Resmi",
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
    focusCompanyBtn: "Focus Company",
    showAllCompaniesBtn: "All Companies",
    officialSiteBtn: "Official Site",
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
    focusCompanyBtn: "仅看该企业",
    showAllCompaniesBtn: "全部企业",
    officialSiteBtn: "官方网站",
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
    complianceResin: ["100% 原厂原生颗粒", "非再生料", "提供 TDS 报告", "自有车队配送"],
  },
};

function buildProductOrderWaMessage(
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

function getMaterialBadgeStyle(material: string): string {
  const m = material.toUpperCase();
  if (m.includes("MESIN")) {
    return "bg-slate-800 text-white border-slate-700";
  }
  if (m.includes("ALUMINIUM")) {
    return "bg-zinc-100 text-zinc-800 border-zinc-300";
  }
  if (m.includes("LLDPE")) {
    return "bg-violet-50 text-violet-800 border-violet-200";
  }
  if (m.includes("LDPE")) {
    return "bg-teal-50 text-teal-800 border-teal-200";
  }
  if (m.includes("PET") && m.includes("HDPE")) {
    return "bg-indigo-50 text-indigo-800 border-indigo-200";
  }
  if (m.includes("PET")) {
    return "bg-sky-50 text-sky-800 border-sky-200";
  }
  if (m.includes("HDPE") && m.includes("PVC")) {
    return "bg-orange-50 text-orange-800 border-orange-200";
  }
  if (m.includes("HDPE")) {
    return "bg-emerald-50 text-emerald-800 border-emerald-200";
  }
  if (m.includes("PP")) {
    return "bg-amber-50 text-amber-800 border-amber-200";
  }
  return "bg-slate-100 text-slate-700 border-slate-200";
}

function getCompanySkuCode(companyKey: ProductCompanyKey): string {
  switch (companyKey) {
    case "CV Asia & PT Asia Plastik":
      return "AP";
    case "PT Asia Pramulia Tbk":
      return "ASPRA";
    case "PT Bioplast Unggul":
      return "BIO";
    case "PT Yoewono Jaya Mandiri":
      return "YJM";
    case "PT Jaya Inovatif Masindo":
      return "JIM";
    case "PT Sinergi Abadi Plastik":
      return "SIA";
  }
}

function getProductMeta(
  item: GalleryProductItem & { categoryLabel?: string },
  companyLocalIndex: number,
  copy: StudioLocaleCopy
) {
  const companyKey: ProductCompanyKey =
    item.companyKey ??
    resolveProductCompanyKey(item.entity) ??
    "CV Asia & PT Asia Plastik";
  const num = String(companyLocalIndex + 1).padStart(2, "0");
  const sku = `${getCompanySkuCode(companyKey)}-${num}`;

  if (item.category === "Mesin Kemasan & Minuman") {
    return {
      sku,
      kind: "machine" as const,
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
    return {
      sku,
      kind: "resin" as const,
      compliance: copy.complianceResin,
      spec1Label: copy.specResinType,
      spec1Val: `${item.material} Virgin ORI`,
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
    item.subCategoryId === "botol-minyak-goreng" ||
    item.subCategoryId === "botol-minyak" ||
    item.subCategoryId === "botol-horeka" ||
    item.subCategoryId === "galon-air" ||
    item.subCategoryId === "petcan" ||
    item.subCategoryId === "toples" ||
    item.subCategoryId === "cap" ||
    item.subCategoryId === "botol-pet" ||
    item.subCategoryId === "kaleng-pet" ||
    item.subCategoryId === "kaleng-pop" ||
    item.subCategoryId === "toples-pet" ||
    item.subCategoryId === "toples-bumbu" ||
    item.subCategoryId === "galon-pet-19-lt" ||
    item.subCategoryId === "wadah-makanan" ||
    item.id === "ap-56-jerigen-lipat-5-liter" ||
    item.id === "ap-28-galon-pet-19-liter" ||
    item.id === "ap-29-galon-pet-15-liter-with-handle" ||
    item.id === "ap-30-galon-pet-kotak-5-liter-with-handle" ||
    item.id === "ap-31-botol-pet-minuman-bulat-350-ml-500-ml" ||
    item.id === "ap-33-botol-pet-air-zam-zam-250-ml" ||
    item.id === "ap-34-toples-pet-bumbu-200-ml-dengan-flip-top-shaker";

  const matUpper = item.material.toUpperCase();
  const processLabel = matUpper.includes("ALUMINIUM")
    ? "Metal Stamping & Pressing"
    : item.subCategoryId === "pallet-industri" ||
        item.subCategoryId === "keranjang-industri" ||
        item.subCategoryId === "box-lipat" ||
        item.subCategoryId === "kaleng-pail-plastik" ||
        item.subCategoryId === "pail" ||
        item.subCategoryId === "cap" ||
        item.parentCategoryId === "ember-kaleng-pp" ||
        item.subCategoryId === "keranjang-ayam" ||
        item.subCategoryId === "krat-industri" ||
        item.subCategoryId === "wadah-makanan" ||
        item.id === "aspra-070-pot-lulur" ||
        item.id === "aspra-086-thinwall-750ml" ||
        item.id === "aspra-097-egg-tray-kecil" ||
        item.id === "aspra-118-egg-tray" ||
        item.id === "ap-79-container-soft-shelled-crab" ||
        item.id === "ap-80-clam-basket-type-01" ||
        item.id === "ap-81-clam-basket-type-02" ||
        item.id.includes("ember") ||
        item.id.includes("pail")
      ? "Injection Molding"
      : matUpper.includes("PET")
        ? "Injection Stretch Blow Molding"
        : "Extrusion Blow Molding";

  const compliance = isFood
    ? copy.complianceFood
    : item.category === "Infrastruktur & Keselamatan Jalan"
      ? copy.complianceRoad
      : copy.complianceIndustrial;

  return {
    sku,
    kind: "packaging" as const,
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

export function ProductsPageView() {
  const { locale } = useLanguage();
  const t = UI_TRANSLATIONS[locale].products;
  const extra = EXTRA_FEATURE_TEXTS[locale].productsExtra;
  const copy = STUDIO_COPY[locale];
  const data = getLocalizedAsiaGroupData(locale);

  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const initialMaterial = searchParams.get("material");
  const initialEntity = searchParams.get("entitas");
  const initialApCat = searchParams.get("apCat");
  const initialAspraCat = searchParams.get("aspraCat");
  const initialBioCat = searchParams.get("bioCat");
  const initialYjmCat = searchParams.get("yjmCat");
  const initialJimCat = searchParams.get("jimCat");
  const initialSiaCat = searchParams.get("siaCat");
  const resolvedInitialCompany = resolveProductCompanyKey(initialEntity);
  const validInitialApCat =
    initialApCat &&
    ASIA_PLASTIK_CATEGORIES.some((c) => c.id === initialApCat)
      ? (initialApCat as AsiaPlastikCategoryId)
      : null;
  const validInitialAspraCat =
    initialAspraCat && ASPRA_CATEGORIES.some((c) => c.id === initialAspraCat)
      ? (initialAspraCat as AspraCategoryId)
      : null;
  const validInitialBioCat =
    initialBioCat &&
    (BIOPLAST_PARENT_CATEGORIES.some((c) => c.id === initialBioCat) ||
      BIOPLAST_SUBCATEGORIES.some((c) => c.id === initialBioCat))
      ? (initialBioCat as BioplastParentCategoryId | BioplastSubCategoryId)
      : null;
  const validInitialYjmCat =
    initialYjmCat && YJM_CATEGORIES.some((c) => c.id === initialYjmCat)
      ? (initialYjmCat as YjmCategoryId)
      : null;
  const validInitialJimCat =
    initialJimCat && JIM_CATEGORIES.some((c) => c.id === initialJimCat)
      ? (initialJimCat as JimCategoryId)
      : null;
  const validInitialSiaCat =
    initialSiaCat && SIAPLAST_CATEGORIES.some((c) => c.id === initialSiaCat)
      ? (initialSiaCat as SiaplastCategoryId)
      : null;

  const [activeCompany, setActiveCompany] = useState<CompanyFilter>(
    validInitialApCat
      ? "CV Asia & PT Asia Plastik"
      : validInitialAspraCat
        ? "PT Asia Pramulia Tbk"
        : validInitialBioCat
          ? "PT Bioplast Unggul"
          : validInitialYjmCat
            ? "PT Yoewono Jaya Mandiri"
            : validInitialJimCat
              ? "PT Jaya Inovatif Masindo"
              : validInitialSiaCat
                ? "PT Sinergi Abadi Plastik"
                : (resolvedInitialCompany ?? "Semua")
  );
  const [activeApCategory, setActiveApCategory] = useState<ApCategoryFilter>(
    validInitialApCat ?? "Semua"
  );
  const [activeAspraCategory, setActiveAspraCategory] =
    useState<AspraCategoryFilter>(validInitialAspraCat ?? "Semua");
  const [activeBioCategory, setActiveBioCategory] = useState<BioCategoryFilter>(
    validInitialBioCat ?? "Semua"
  );
  const [activeYjmCategory, setActiveYjmCategory] = useState<YjmCategoryFilter>(
    validInitialYjmCat ?? "Semua"
  );
  const [activeJimCategory, setActiveJimCategory] = useState<JimCategoryFilter>(
    validInitialJimCat ?? "Semua"
  );
  const [activeSiaCategory, setActiveSiaCategory] = useState<SiaCategoryFilter>(
    validInitialSiaCat ?? "Semua"
  );
  const [apMenuOpen, setApMenuOpen] = useState<boolean>(Boolean(validInitialApCat));
  const [aspraMenuOpen, setAspraMenuOpen] = useState<boolean>(Boolean(validInitialAspraCat));
  const [bioMenuOpen, setBioMenuOpen] = useState<boolean>(Boolean(validInitialBioCat));
  const [yjmMenuOpen, setYjmMenuOpen] = useState<boolean>(Boolean(validInitialYjmCat));
  const [jimMenuOpen, setJimMenuOpen] = useState<boolean>(Boolean(validInitialJimCat));
  const [siaMenuOpen, setSiaMenuOpen] = useState<boolean>(Boolean(validInitialSiaCat));
  const [bioExpandedParents, setBioExpandedParents] = useState<string[]>(
    validInitialBioCat
      ? [
          BIOPLAST_PARENT_CATEGORIES.find((c) => c.id === validInitialBioCat)
            ?.id ??
            BIOPLAST_SUBCATEGORIES.find((c) => c.id === validInitialBioCat)
              ?.parentId ??
            "ember-kaleng-pp",
        ]
      : []
  );
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("Semua");
  const [activeMaterial, setActiveMaterial] = useState<string>(
    initialMaterial &&
      MATERIAL_FILTERS.includes(
        initialMaterial as (typeof MATERIAL_FILTERS)[number]
      )
      ? initialMaterial
      : "Semua"
  );
  const [query, setQuery] = useState("");
  const [drawerProductId, setDrawerProductId] = useState<string | null>(null);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const searchParamsKey = searchParams.toString();
  const [prevSearchParamsKey, setPrevSearchParamsKey] =
    useState(searchParamsKey);
  if (searchParamsKey !== prevSearchParamsKey) {
    setPrevSearchParamsKey(searchParamsKey);
    const nextMaterial =
      initialMaterial &&
      MATERIAL_FILTERS.includes(
        initialMaterial as (typeof MATERIAL_FILTERS)[number]
      )
        ? initialMaterial
        : "Semua";
    const nextCompany: CompanyFilter = validInitialApCat
      ? "CV Asia & PT Asia Plastik"
      : validInitialAspraCat
        ? "PT Asia Pramulia Tbk"
        : validInitialBioCat
          ? "PT Bioplast Unggul"
          : validInitialYjmCat
            ? "PT Yoewono Jaya Mandiri"
            : validInitialJimCat
              ? "PT Jaya Inovatif Masindo"
              : validInitialSiaCat
                ? "PT Sinergi Abadi Plastik"
                : (resolvedInitialCompany ?? "Semua");

    setActiveMaterial(nextMaterial);
    setActiveCompany(nextCompany);
    setActiveApCategory(validInitialApCat ?? "Semua");
    setActiveAspraCategory(validInitialAspraCat ?? "Semua");
    setActiveBioCategory(validInitialBioCat ?? "Semua");
    setActiveYjmCategory(validInitialYjmCat ?? "Semua");
    setActiveJimCategory(validInitialJimCat ?? "Semua");
    setActiveSiaCategory(validInitialSiaCat ?? "Semua");
    if (validInitialApCat) setApMenuOpen(true);
    if (validInitialAspraCat) setAspraMenuOpen(true);
    if (validInitialBioCat) setBioMenuOpen(true);
    if (validInitialYjmCat) setYjmMenuOpen(true);
    if (validInitialJimCat) setJimMenuOpen(true);
    if (validInitialSiaCat) setSiaMenuOpen(true);
  }

  const syncUrlParams = (
    nextMaterial: string,
    nextCompany: CompanyFilter,
    nextApCat: ApCategoryFilter = activeApCategory,
    nextAspraCat: AspraCategoryFilter = activeAspraCategory,
    nextBioCat: BioCategoryFilter = activeBioCategory,
    nextYjmCat: YjmCategoryFilter = activeYjmCategory,
    nextJimCat: JimCategoryFilter = activeJimCategory,
    nextSiaCat: SiaCategoryFilter = activeSiaCategory
  ) => {
    const params = new URLSearchParams(searchParams.toString());
    if (nextMaterial === "Semua") params.delete("material");
    else params.set("material", nextMaterial);

    if (nextCompany === "Semua") params.delete("entitas");
    else params.set("entitas", nextCompany);

    if (nextApCat === "Semua") params.delete("apCat");
    else params.set("apCat", nextApCat);

    if (nextAspraCat === "Semua") params.delete("aspraCat");
    else params.set("aspraCat", nextAspraCat);

    if (nextBioCat === "Semua") params.delete("bioCat");
    else params.set("bioCat", nextBioCat);

    if (nextYjmCat === "Semua") params.delete("yjmCat");
    else params.set("yjmCat", nextYjmCat);

    if (nextJimCat === "Semua") params.delete("jimCat");
    else params.set("jimCat", nextJimCat);

    if (nextSiaCat === "Semua") params.delete("siaCat");
    else params.set("siaCat", nextSiaCat);

    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const handleMaterialChange = (material: string) => {
    setActiveMaterial(material);
    syncUrlParams(
      material,
      activeCompany,
      activeApCategory,
      activeAspraCategory,
      activeBioCategory,
      activeYjmCategory,
      activeJimCategory,
      activeSiaCategory
    );
  };

  const handleCompanyChange = (company: CompanyFilter) => {
    const nextAp =
      company === "CV Asia & PT Asia Plastik" ? activeApCategory : "Semua";
    const nextAspra =
      company === "PT Asia Pramulia Tbk" ? activeAspraCategory : "Semua";
    const nextBio =
      company === "PT Bioplast Unggul" ? activeBioCategory : "Semua";
    const nextYjm =
      company === "PT Yoewono Jaya Mandiri" ? activeYjmCategory : "Semua";
    const nextJim =
      company === "PT Jaya Inovatif Masindo" ? activeJimCategory : "Semua";
    const nextSia =
      company === "PT Sinergi Abadi Plastik" ? activeSiaCategory : "Semua";
    setActiveCompany(company);
    setActiveApCategory(nextAp);
    setActiveAspraCategory(nextAspra);
    setActiveBioCategory(nextBio);
    setActiveYjmCategory(nextYjm);
    setActiveJimCategory(nextJim);
    setActiveSiaCategory(nextSia);
    if (company === "CV Asia & PT Asia Plastik") setApMenuOpen(true);
    if (company === "PT Asia Pramulia Tbk") setAspraMenuOpen(true);
    if (company === "PT Bioplast Unggul") setBioMenuOpen(true);
    if (company === "PT Yoewono Jaya Mandiri") setYjmMenuOpen(true);
    if (company === "PT Jaya Inovatif Masindo") setJimMenuOpen(true);
    if (company === "PT Sinergi Abadi Plastik") setSiaMenuOpen(true);
    syncUrlParams(
      activeMaterial,
      company,
      nextAp,
      nextAspra,
      nextBio,
      nextYjm,
      nextJim,
      nextSia
    );
  };

  const handleApCategoryChange = (apCat: ApCategoryFilter) => {
    const nextCompany: CompanyFilter = "CV Asia & PT Asia Plastik";
    setActiveApCategory(apCat);
    setActiveAspraCategory("Semua");
    setActiveBioCategory("Semua");
    setActiveYjmCategory("Semua");
    setActiveJimCategory("Semua");
    setActiveSiaCategory("Semua");
    setActiveCompany(nextCompany);
    setApMenuOpen(true);
    if (apCat !== "Semua") {
      setActiveCategory("Semua");
    }
    syncUrlParams(
      activeMaterial,
      nextCompany,
      apCat,
      "Semua",
      "Semua",
      "Semua",
      "Semua",
      "Semua"
    );
  };

  const handleAspraCategoryChange = (aspraCat: AspraCategoryFilter) => {
    const nextCompany: CompanyFilter = "PT Asia Pramulia Tbk";
    setActiveAspraCategory(aspraCat);
    setActiveApCategory("Semua");
    setActiveBioCategory("Semua");
    setActiveYjmCategory("Semua");
    setActiveJimCategory("Semua");
    setActiveSiaCategory("Semua");
    setActiveCompany(nextCompany);
    setAspraMenuOpen(true);
    if (aspraCat !== "Semua") {
      setActiveCategory("Semua");
    }
    syncUrlParams(
      activeMaterial,
      nextCompany,
      "Semua",
      aspraCat,
      "Semua",
      "Semua",
      "Semua",
      "Semua"
    );
  };

  const handleBioCategoryChange = (bioCat: BioCategoryFilter) => {
    const nextCompany: CompanyFilter = "PT Bioplast Unggul";
    setActiveBioCategory(bioCat);
    setActiveApCategory("Semua");
    setActiveAspraCategory("Semua");
    setActiveYjmCategory("Semua");
    setActiveJimCategory("Semua");
    setActiveSiaCategory("Semua");
    setActiveCompany(nextCompany);
    setBioMenuOpen(true);
    if (bioCat !== "Semua") {
      setActiveCategory("Semua");
    }
    syncUrlParams(
      activeMaterial,
      nextCompany,
      "Semua",
      "Semua",
      bioCat,
      "Semua",
      "Semua",
      "Semua"
    );
  };

  const handleYjmCategoryChange = (yjmCat: YjmCategoryFilter) => {
    const nextCompany: CompanyFilter = "PT Yoewono Jaya Mandiri";
    setActiveYjmCategory(yjmCat);
    setActiveApCategory("Semua");
    setActiveAspraCategory("Semua");
    setActiveBioCategory("Semua");
    setActiveJimCategory("Semua");
    setActiveSiaCategory("Semua");
    setActiveCompany(nextCompany);
    setYjmMenuOpen(true);
    if (yjmCat !== "Semua") {
      setActiveCategory("Semua");
    }
    syncUrlParams(
      activeMaterial,
      nextCompany,
      "Semua",
      "Semua",
      "Semua",
      yjmCat,
      "Semua",
      "Semua"
    );
  };

  const handleJimCategoryChange = (jimCat: JimCategoryFilter) => {
    const nextCompany: CompanyFilter = "PT Jaya Inovatif Masindo";
    setActiveJimCategory(jimCat);
    setActiveApCategory("Semua");
    setActiveAspraCategory("Semua");
    setActiveBioCategory("Semua");
    setActiveYjmCategory("Semua");
    setActiveSiaCategory("Semua");
    setActiveCompany(nextCompany);
    setJimMenuOpen(true);
    if (jimCat !== "Semua") {
      setActiveCategory("Semua");
    }
    syncUrlParams(
      activeMaterial,
      nextCompany,
      "Semua",
      "Semua",
      "Semua",
      "Semua",
      jimCat,
      "Semua"
    );
  };

  const handleSiaCategoryChange = (siaCat: SiaCategoryFilter) => {
    const nextCompany: CompanyFilter = "PT Sinergi Abadi Plastik";
    setActiveSiaCategory(siaCat);
    setActiveApCategory("Semua");
    setActiveAspraCategory("Semua");
    setActiveBioCategory("Semua");
    setActiveYjmCategory("Semua");
    setActiveJimCategory("Semua");
    setActiveCompany(nextCompany);
    setSiaMenuOpen(true);
    if (siaCat !== "Semua") {
      setActiveCategory("Semua");
    }
    syncUrlParams(
      activeMaterial,
      nextCompany,
      "Semua",
      "Semua",
      "Semua",
      "Semua",
      "Semua",
      siaCat
    );
  };

  const handleResetFilters = () => {
    setActiveCompany("Semua");
    setActiveApCategory("Semua");
    setActiveAspraCategory("Semua");
    setActiveBioCategory("Semua");
    setActiveYjmCategory("Semua");
    setActiveJimCategory("Semua");
    setActiveSiaCategory("Semua");
    setActiveCategory("Semua");
    setActiveMaterial("Semua");
    setQuery("");
    router.replace(pathname, { scroll: false });
  };

  const getProductCompanyKey = (p: GalleryProductItem): ProductCompanyKey =>
    p.companyKey ??
    resolveProductCompanyKey(p.entity) ??
    "CV Asia & PT Asia Plastik";

  // Precompute per-company local SKU indices so SKU codes stay stable regardless of active filters
  const companySkuIndexMap = useMemo(() => {
    const counts: Record<string, number> = {};
    const map: Record<string, number> = {};
    for (const prod of data.galleryProducts) {
      const ck = getProductCompanyKey(prod);
      const next = counts[ck] ?? 0;
      map[prod.id] = next;
      counts[ck] = next + 1;
    }
    return map;
  }, [data.galleryProducts]);

  const filteredProducts = useMemo(() => {
    return data.galleryProducts.filter((p) => {
      const ck = getProductCompanyKey(p);
      if (activeCompany !== "Semua" && ck !== activeCompany) {
        return false;
      }
      if (activeApCategory !== "Semua") {
        if (
          ck !== "CV Asia & PT Asia Plastik" ||
          p.subCategoryId !== activeApCategory
        ) {
          return false;
        }
      }
      if (activeAspraCategory !== "Semua") {
        const matchesAspra =
          p.subCategoryIds?.includes(activeAspraCategory) ||
          p.subCategoryId === activeAspraCategory;
        if (ck !== "PT Asia Pramulia Tbk" || !matchesAspra) {
          return false;
        }
      }
      if (activeBioCategory !== "Semua") {
        const matchesBio =
          p.parentCategoryId === activeBioCategory ||
          p.subCategoryId === activeBioCategory ||
          p.subCategoryIds?.includes(activeBioCategory);
        if (ck !== "PT Bioplast Unggul" || !matchesBio) {
          return false;
        }
      }
      if (activeYjmCategory !== "Semua") {
        if (
          ck !== "PT Yoewono Jaya Mandiri" ||
          p.subCategoryId !== activeYjmCategory
        ) {
          return false;
        }
      }
      if (activeJimCategory !== "Semua") {
        if (
          ck !== "PT Jaya Inovatif Masindo" ||
          p.subCategoryId !== activeJimCategory
        ) {
          return false;
        }
      }
      if (activeSiaCategory !== "Semua") {
        if (
          ck !== "PT Sinergi Abadi Plastik" ||
          p.subCategoryId !== activeSiaCategory
        ) {
          return false;
        }
      }
      if (activeCategory !== "Semua" && p.category !== activeCategory) {
        return false;
      }
      if (activeMaterial !== "Semua") {
        const matUpper = p.material.toUpperCase();
        const target = activeMaterial.toUpperCase();
        if (target === "LDPE") {
          // Match LDPE specifically without false-matching LLDPE
          if (!/(^|[^L])LDPE/.test(matUpper)) return false;
        } else if (!matUpper.includes(target)) {
          return false;
        }
      }
      if (query.trim()) {
        const q = query.toLowerCase();
        return (
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.material.toLowerCase().includes(q) ||
          p.entity.toLowerCase().includes(q) ||
          ck.toLowerCase().includes(q) ||
          (p.subCategoryLabel ?? "").toLowerCase().includes(q) ||
          (p.dimensions ?? "").toLowerCase().includes(q) ||
          p.categoryLabel.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [
    data.galleryProducts,
    activeCompany,
    activeApCategory,
    activeAspraCategory,
    activeBioCategory,
    activeYjmCategory,
    activeJimCategory,
    activeSiaCategory,
    activeCategory,
    activeMaterial,
    query,
  ]);

  // Group filtered products into ordered Company Sub-Category Sections + per-company structured sub-categories
  const companySections = useMemo(() => {
    return PRODUCT_COMPANY_GROUPS.map((group) => {
      const items = filteredProducts.filter(
        (p) => getProductCompanyKey(p) === group.key
      );

      if (group.key === "CV Asia & PT Asia Plastik") {
        const subGroups = ASIA_PLASTIK_CATEGORIES.map((cat) => ({
          cat: cat as SubCategoryOption,
          items: items.filter((p) => p.subCategoryId === cat.id),
        })).filter((sg) => sg.items.length > 0);
        return {
          group,
          items: subGroups.flatMap((sg) => sg.items),
          subType: "ap" as const,
          subGroups,
        };
      }

      if (group.key === "PT Asia Pramulia Tbk") {
        const subGroups = ASPRA_CATEGORIES.map((cat) => ({
          cat: cat as SubCategoryOption,
          items:
            activeAspraCategory === cat.id
              ? items
              : activeAspraCategory === "Semua"
                ? items.filter((p) => p.subCategoryId === cat.id)
                : [],
        })).filter((sg) => sg.items.length > 0);
        return {
          group,
          items: subGroups.flatMap((sg) => sg.items),
          subType: "aspra" as const,
          subGroups,
        };
      }

      if (group.key === "PT Bioplast Unggul") {
        const subGroups = BIOPLAST_SUBCATEGORIES.map((cat) => ({
          cat: cat as SubCategoryOption,
          items: items.filter((p) => p.subCategoryId === cat.id),
        })).filter((sg) => sg.items.length > 0);
        return {
          group,
          items: subGroups.flatMap((sg) => sg.items),
          subType: "bio" as const,
          subGroups,
        };
      }

      if (group.key === "PT Yoewono Jaya Mandiri") {
        const subGroups = YJM_CATEGORIES.map((cat) => ({
          cat: cat as SubCategoryOption,
          items: items.filter((p) => p.subCategoryId === cat.id),
        })).filter((sg) => sg.items.length > 0);
        return {
          group,
          items: subGroups.flatMap((sg) => sg.items),
          subType: "yjm" as const,
          subGroups,
        };
      }

      if (group.key === "PT Jaya Inovatif Masindo") {
        const subGroups = JIM_CATEGORIES.map((cat) => ({
          cat: cat as SubCategoryOption,
          items: items.filter((p) => p.subCategoryId === cat.id),
        })).filter((sg) => sg.items.length > 0);
        return {
          group,
          items: subGroups.flatMap((sg) => sg.items),
          subType: "jim" as const,
          subGroups,
        };
      }

      if (group.key === "PT Sinergi Abadi Plastik") {
        const subGroups = SIAPLAST_CATEGORIES.map((cat) => ({
          cat: cat as SubCategoryOption,
          items: items.filter((p) => p.subCategoryId === cat.id),
        })).filter((sg) => sg.items.length > 0);
        return {
          group,
          items: subGroups.flatMap((sg) => sg.items),
          subType: "sia" as const,
          subGroups,
        };
      }

      return {
        group,
        items,
        subType: null,
        subGroups: null,
      };
    }).filter((sec) => sec.items.length > 0);
  }, [filteredProducts, activeAspraCategory]);

  // Flatten ordered display list for smooth Prev/Next navigation inside drawer
  const orderedVisibleProducts = useMemo(
    () => companySections.flatMap((sec) => sec.items),
    [companySections]
  );

  const asiaPlastikBaseCount = useMemo(
    () =>
      data.galleryProducts.filter(
        (p) => getProductCompanyKey(p) === "CV Asia & PT Asia Plastik"
      ).length,
    [data.galleryProducts]
  );

  const aspraBaseCount = useMemo(
    () =>
      data.galleryProducts.filter(
        (p) => getProductCompanyKey(p) === "PT Asia Pramulia Tbk"
      ).length,
    [data.galleryProducts]
  );

  const bioBaseCount = useMemo(
    () =>
      data.galleryProducts.filter(
        (p) => getProductCompanyKey(p) === "PT Bioplast Unggul"
      ).length,
    [data.galleryProducts]
  );

  const yjmBaseCount = useMemo(
    () =>
      data.galleryProducts.filter(
        (p) => getProductCompanyKey(p) === "PT Yoewono Jaya Mandiri"
      ).length,
    [data.galleryProducts]
  );

  const jimBaseCount = useMemo(
    () =>
      data.galleryProducts.filter(
        (p) => getProductCompanyKey(p) === "PT Jaya Inovatif Masindo"
      ).length,
    [data.galleryProducts]
  );

  const siaBaseCount = useMemo(
    () =>
      data.galleryProducts.filter(
        (p) => getProductCompanyKey(p) === "PT Sinergi Abadi Plastik"
      ).length,
    [data.galleryProducts]
  );

  const drawerIndex = drawerProductId
    ? orderedVisibleProducts.findIndex((p) => p.id === drawerProductId)
    : -1;
  const drawerProduct =
    drawerIndex >= 0 ? orderedVisibleProducts[drawerIndex] : null;
  const drawerCompanyGroup = drawerProduct
    ? PRODUCT_COMPANY_GROUPS.find(
        (g) => g.key === getProductCompanyKey(drawerProduct)
      ) ?? PRODUCT_COMPANY_GROUPS[0]
    : null;
  const drawerMeta = drawerProduct
    ? getProductMeta(
        drawerProduct,
        companySkuIndexMap[drawerProduct.id] ?? 0,
        copy
      )
    : null;

  useEffect(() => {
    if (!drawerProductId || orderedVisibleProducts.length === 0) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDrawerProductId(null);
      } else if (e.key === "ArrowLeft" && drawerIndex >= 0) {
        const prev =
          orderedVisibleProducts[
            (drawerIndex - 1 + orderedVisibleProducts.length) %
              orderedVisibleProducts.length
          ];
        if (prev) setDrawerProductId(prev.id);
      } else if (e.key === "ArrowRight" && drawerIndex >= 0) {
        const next =
          orderedVisibleProducts[
            (drawerIndex + 1) % orderedVisibleProducts.length
          ];
        if (next) setDrawerProductId(next.id);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [drawerProductId, drawerIndex, orderedVisibleProducts]);

  const hasActiveFilters =
    activeCompany !== "Semua" ||
    activeApCategory !== "Semua" ||
    activeAspraCategory !== "Semua" ||
    activeBioCategory !== "Semua" ||
    activeYjmCategory !== "Semua" ||
    activeJimCategory !== "Semua" ||
    activeSiaCategory !== "Semua" ||
    activeCategory !== "Semua" ||
    activeMaterial !== "Semua" ||
    query.trim().length > 0;

  const activeCategoryMeta = t.categories.find((c) => c.key === activeCategory);
  const activeApCategoryMeta =
    activeApCategory !== "Semua"
      ? ASIA_PLASTIK_CATEGORIES.find((c) => c.id === activeApCategory)
      : null;
  const activeAspraCategoryMeta =
    activeAspraCategory !== "Semua"
      ? ASPRA_CATEGORIES.find((c) => c.id === activeAspraCategory)
      : null;
  const activeBioCategoryMeta =
    activeBioCategory !== "Semua"
      ? BIOPLAST_PARENT_CATEGORIES.find((c) => c.id === activeBioCategory) ??
        BIOPLAST_SUBCATEGORIES.find((c) => c.id === activeBioCategory) ??
        null
      : null;
  const activeYjmCategoryMeta =
    activeYjmCategory !== "Semua"
      ? YJM_CATEGORIES.find((c) => c.id === activeYjmCategory)
      : null;
  const activeJimCategoryMeta =
    activeJimCategory !== "Semua"
      ? JIM_CATEGORIES.find((c) => c.id === activeJimCategory)
      : null;
  const activeSiaCategoryMeta =
    activeSiaCategory !== "Semua"
      ? SIAPLAST_CATEGORIES.find((c) => c.id === activeSiaCategory)
      : null;
  const activeBioParentId: BioplastParentCategoryId | null =
    activeBioCategory === "Semua"
      ? null
      : (BIOPLAST_PARENT_CATEGORIES.find((c) => c.id === activeBioCategory)
          ?.id ??
        BIOPLAST_SUBCATEGORIES.find((c) => c.id === activeBioCategory)
          ?.parentId ??
        null);

  const FilterPanel = (
    <div className="space-y-6">
      {/* 1. Primary Sub-Category: Company / Subsidiary */}
      <div>
        <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-slate-400 mb-2.5">
          {copy.companyHeading}
        </div>
        <div className="space-y-1">
          <button
            type="button"
            onClick={() => handleCompanyChange("Semua")}
            className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-left text-xs transition cursor-pointer ${
              activeCompany === "Semua"
                ? "bg-[#0F3460] text-white font-semibold shadow-xs"
                : "text-slate-600 hover:bg-[#F3EFE6] hover:text-[#0F3460]"
            }`}
          >
            <span className="truncate">{copy.allCompanies}</span>
            <span
              className={`font-mono text-[10px] px-1.5 py-0.5 rounded-md ${
                activeCompany === "Semua"
                  ? "bg-white/15 text-white"
                  : "bg-[#F4F0E8] text-slate-500"
              }`}
            >
              {data.galleryProducts.length}
            </span>
          </button>

          {PRODUCT_COMPANY_GROUPS.map((group) => {
            const count = data.galleryProducts.filter(
              (p) => getProductCompanyKey(p) === group.key
            ).length;
            const active = activeCompany === group.key;
            return (
              <button
                key={group.key}
                type="button"
                onClick={() => handleCompanyChange(group.key)}
                className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-left text-xs transition cursor-pointer ${
                  active
                    ? "bg-[#0F3460] text-white font-semibold shadow-xs"
                    : "text-slate-600 hover:bg-[#F3EFE6] hover:text-[#0F3460]"
                }`}
              >
                <span className="truncate">{group.shortLabel}</span>
                <span
                  className={`font-mono text-[10px] px-1.5 py-0.5 rounded-md shrink-0 ${
                    active
                      ? "bg-white/15 text-white"
                      : "bg-[#F4F0E8] text-slate-500"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="h-px bg-[#EAE4D7]" />

      {/* 2A. Specific Categories of CV Asia & PT Asia Plastik (15 Official Categories) */}
      <div>
        <button
          type="button"
          onClick={() => setApMenuOpen((v) => !v)}
          className="w-full flex items-center justify-between gap-2 text-[11px] font-mono uppercase tracking-[0.08em] text-slate-600 hover:text-[#0F3460] mb-2 cursor-pointer"
        >
          <span className="flex items-center gap-1.5 min-w-0">
            <Layers className="h-3.5 w-3.5 text-[#2563EB] shrink-0" />
            <span className="truncate font-semibold">{copy.apCategoryHeading}</span>
          </span>
          <ChevronDown
            className={`h-3.5 w-3.5 shrink-0 transition-transform ${
              apMenuOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {apMenuOpen && (
          <div className="space-y-1">
            <button
              type="button"
              onClick={() => handleApCategoryChange("Semua")}
              className={`w-full flex items-center justify-between gap-2 px-3 py-1.5 rounded-xl text-left text-xs transition cursor-pointer ${
                activeCompany === "CV Asia & PT Asia Plastik" &&
                activeApCategory === "Semua"
                  ? "bg-[#2563EB] text-white font-semibold shadow-sm"
                  : "text-slate-600 hover:bg-[#F3EFE6] hover:text-[#0F3460]"
              }`}
            >
              <span className="truncate">{copy.allApCategories}</span>
              <span
                className={`font-mono text-[10px] px-1.5 py-0.5 rounded-md shrink-0 ${
                  activeCompany === "CV Asia & PT Asia Plastik" &&
                  activeApCategory === "Semua"
                    ? "bg-white/20 text-white"
                    : "bg-[#F4F0E8] text-slate-500"
                }`}
              >
                {asiaPlastikBaseCount}
              </span>
            </button>

            {ASIA_PLASTIK_CATEGORIES.map((cat) => {
              const active = activeApCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleApCategoryChange(cat.id)}
                  className={`w-full flex items-center justify-between gap-2 px-3 py-1.5 rounded-xl text-left text-xs transition cursor-pointer ${
                    active
                      ? "bg-[#2563EB] text-white font-semibold shadow-sm"
                      : "text-slate-600 hover:bg-[#F3EFE6] hover:text-[#0F3460]"
                  }`}
                >
                  <span className="line-clamp-1">{cat.name[locale]}</span>
                  <span
                    className={`font-mono text-[10px] px-1.5 py-0.5 rounded-md shrink-0 ${
                      active
                        ? "bg-white/20 text-white"
                        : "bg-[#F4F0E8] text-slate-500"
                    }`}
                  >
                    {cat.count}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div className="h-px bg-[#EAE4D7]" />

      {/* 2B. Specific Sub-Categories of PT Asia Pramulia Tbk (10 Official Sub-Categories) */}
      <div>
        <button
          type="button"
          onClick={() => setAspraMenuOpen((v) => !v)}
          className="w-full flex items-center justify-between gap-2 text-[11px] font-mono uppercase tracking-[0.08em] text-slate-600 hover:text-[#0F3460] mb-2 cursor-pointer"
        >
          <span className="flex items-center gap-1.5 min-w-0">
            <Layers className="h-3.5 w-3.5 text-[#2563EB] shrink-0" />
            <span className="truncate font-semibold">{copy.aspraCategoryHeading}</span>
          </span>
          <ChevronDown
            className={`h-3.5 w-3.5 shrink-0 transition-transform ${
              aspraMenuOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {aspraMenuOpen && (
          <div className="space-y-1">
            <button
              type="button"
              onClick={() => handleAspraCategoryChange("Semua")}
              className={`w-full flex items-center justify-between gap-2 px-3 py-1.5 rounded-xl text-left text-xs transition cursor-pointer ${
                activeCompany === "PT Asia Pramulia Tbk" &&
                activeAspraCategory === "Semua"
                  ? "bg-[#2563EB] text-white font-semibold shadow-sm"
                  : "text-slate-600 hover:bg-[#F3EFE6] hover:text-[#0F3460]"
              }`}
            >
              <span className="truncate">{copy.allAspraCategories}</span>
              <span
                className={`font-mono text-[10px] px-1.5 py-0.5 rounded-md shrink-0 ${
                  activeCompany === "PT Asia Pramulia Tbk" &&
                  activeAspraCategory === "Semua"
                    ? "bg-white/20 text-white"
                    : "bg-[#F4F0E8] text-slate-500"
                }`}
              >
                {aspraBaseCount}
              </span>
            </button>

            {ASPRA_CATEGORIES.map((cat) => {
              const active = activeAspraCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleAspraCategoryChange(cat.id)}
                  className={`w-full flex items-center justify-between gap-2 px-3 py-1.5 rounded-xl text-left text-xs transition cursor-pointer ${
                    active
                      ? "bg-[#2563EB] text-white font-semibold shadow-sm"
                      : "text-slate-600 hover:bg-[#F3EFE6] hover:text-[#0F3460]"
                  }`}
                >
                  <span className="line-clamp-1">{cat.name[locale]}</span>
                  <span
                    className={`font-mono text-[10px] px-1.5 py-0.5 rounded-md shrink-0 ${
                      active
                        ? "bg-white/20 text-white"
                        : "bg-[#F4F0E8] text-slate-500"
                    }`}
                  >
                    {cat.count}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div className="h-px bg-[#EAE4D7]" />

      {/* 2C. Specific Categories & Nested Sub-Categories of PT Bioplast Unggul (4 Parent / 18 Leaf) */}
      <div>
        <button
          type="button"
          onClick={() => setBioMenuOpen((v) => !v)}
          className="w-full flex items-center justify-between gap-2 text-[11px] font-mono uppercase tracking-[0.08em] text-slate-600 hover:text-[#0F3460] mb-2 cursor-pointer"
        >
          <span className="flex items-center gap-1.5 min-w-0">
            <Layers className="h-3.5 w-3.5 text-[#2563EB] shrink-0" />
            <span className="truncate font-semibold">{copy.bioCategoryHeading}</span>
          </span>
          <ChevronDown
            className={`h-3.5 w-3.5 shrink-0 transition-transform ${
              bioMenuOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {bioMenuOpen && (
          <div className="space-y-1">
            <button
              type="button"
              onClick={() => handleBioCategoryChange("Semua")}
              className={`w-full flex items-center justify-between gap-2 px-3 py-1.5 rounded-xl text-left text-xs transition cursor-pointer ${
                activeCompany === "PT Bioplast Unggul" &&
                activeBioCategory === "Semua"
                  ? "bg-[#2563EB] text-white font-semibold shadow-sm"
                  : "text-slate-600 hover:bg-[#F3EFE6] hover:text-[#0F3460]"
              }`}
            >
              <span className="truncate">{copy.allBioCategories}</span>
              <span
                className={`font-mono text-[10px] px-1.5 py-0.5 rounded-md shrink-0 ${
                  activeCompany === "PT Bioplast Unggul" &&
                  activeBioCategory === "Semua"
                    ? "bg-white/20 text-white"
                    : "bg-[#F4F0E8] text-slate-500"
                }`}
              >
                {bioBaseCount}
              </span>
            </button>

            {BIOPLAST_PARENT_CATEGORIES.map((parent) => {
              const parentActive = activeBioCategory === parent.id;
              const branchActive = activeBioParentId === parent.id;
              const expanded =
                bioExpandedParents.includes(parent.id) || branchActive;
              const children = BIOPLAST_SUBCATEGORIES.filter(
                (s) => s.parentId === parent.id
              );

              return (
                <div key={parent.id} className="space-y-0.5">
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => {
                        handleBioCategoryChange(parent.id);
                        if (!bioExpandedParents.includes(parent.id)) {
                          setBioExpandedParents((prev) => [...prev, parent.id]);
                        }
                      }}
                      className={`flex-1 min-w-0 flex items-center justify-between gap-1.5 px-3 py-1.5 rounded-xl text-left text-xs transition cursor-pointer ${
                        parentActive
                          ? "bg-[#2563EB] text-white font-semibold shadow-sm"
                          : branchActive
                            ? "bg-[#EFF6FF] text-[#0F3460] font-semibold"
                            : "text-slate-700 hover:bg-[#F3EFE6] hover:text-[#0F3460]"
                      }`}
                    >
                      <span className="line-clamp-1">{parent.name[locale]}</span>
                      <span
                        className={`font-mono text-[10px] px-1.5 py-0.5 rounded-md shrink-0 ${
                          parentActive
                            ? "bg-white/20 text-white"
                            : "bg-[#F4F0E8] text-slate-500"
                        }`}
                      >
                        {parent.count}
                      </span>
                    </button>
                    <button
                      type="button"
                      aria-label={`Toggle ${parent.name[locale]}`}
                      onClick={() =>
                        setBioExpandedParents((prev) =>
                          prev.includes(parent.id)
                            ? prev.filter((x) => x !== parent.id)
                            : [...prev, parent.id]
                        )
                      }
                      className="p-1.5 rounded-lg text-slate-400 hover:text-[#0F3460] hover:bg-[#F3EFE6] cursor-pointer shrink-0"
                    >
                      <ChevronDown
                        className={`h-3 w-3 transition-transform ${
                          expanded ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  </div>

                  {expanded && (
                    <div className="pl-3 ml-2 border-l border-[#EAE4D7] space-y-0.5 py-0.5">
                      {children.map((sub) => {
                        const subActive = activeBioCategory === sub.id;
                        return (
                          <button
                            key={sub.id}
                            type="button"
                            onClick={() => handleBioCategoryChange(sub.id)}
                            className={`w-full flex items-center justify-between gap-2 px-2.5 py-1 rounded-lg text-left text-[11px] transition cursor-pointer ${
                              subActive
                                ? "bg-[#2563EB] text-white font-semibold shadow-xs"
                                : "text-slate-600 hover:bg-[#F3EFE6] hover:text-[#0F3460]"
                            }`}
                          >
                            <span className="line-clamp-1">
                              {sub.name[locale]}
                            </span>
                            <span
                              className={`font-mono text-[10px] px-1.5 py-0.5 rounded shrink-0 ${
                                subActive
                                  ? "bg-white/20 text-white"
                                  : "bg-[#F4F0E8] text-slate-500"
                              }`}
                            >
                              {sub.count}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className="h-px bg-[#EAE4D7]" />

      {/* 2D. Specific Sub-Categories of PT Yoewono Jaya Mandiri (6 Sub-Categories / 37 Items) */}
      <div>
        <button
          type="button"
          onClick={() => setYjmMenuOpen((v) => !v)}
          className="w-full flex items-center justify-between gap-2 text-[11px] font-mono uppercase tracking-[0.08em] text-slate-600 hover:text-[#0F3460] mb-2 cursor-pointer"
        >
          <span className="flex items-center gap-1.5 min-w-0">
            <Layers className="h-3.5 w-3.5 text-[#2563EB] shrink-0" />
            <span className="truncate font-semibold">{copy.yjmCategoryHeading}</span>
          </span>
          <ChevronDown
            className={`h-3.5 w-3.5 shrink-0 transition-transform ${
              yjmMenuOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {yjmMenuOpen && (
          <div className="space-y-1">
            <button
              type="button"
              onClick={() => handleYjmCategoryChange("Semua")}
              className={`w-full flex items-center justify-between gap-2 px-3 py-1.5 rounded-xl text-left text-xs transition cursor-pointer ${
                activeCompany === "PT Yoewono Jaya Mandiri" &&
                activeYjmCategory === "Semua"
                  ? "bg-[#2563EB] text-white font-semibold shadow-sm"
                  : "text-slate-600 hover:bg-[#F3EFE6] hover:text-[#0F3460]"
              }`}
            >
              <span className="truncate">{copy.allYjmCategories}</span>
              <span
                className={`font-mono text-[10px] px-1.5 py-0.5 rounded-md shrink-0 ${
                  activeCompany === "PT Yoewono Jaya Mandiri" &&
                  activeYjmCategory === "Semua"
                    ? "bg-white/20 text-white"
                    : "bg-[#F4F0E8] text-slate-500"
                }`}
              >
                {yjmBaseCount}
              </span>
            </button>

            {YJM_CATEGORIES.map((cat) => {
              const active = activeYjmCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleYjmCategoryChange(cat.id)}
                  className={`w-full flex items-center justify-between gap-2 px-3 py-1.5 rounded-xl text-left text-xs transition cursor-pointer ${
                    active
                      ? "bg-[#2563EB] text-white font-semibold shadow-sm"
                      : "text-slate-600 hover:bg-[#F3EFE6] hover:text-[#0F3460]"
                  }`}
                >
                  <span className="line-clamp-1">{cat.name[locale]}</span>
                  <span
                    className={`font-mono text-[10px] px-1.5 py-0.5 rounded-md shrink-0 ${
                      active
                        ? "bg-white/20 text-white"
                        : "bg-[#F4F0E8] text-slate-500"
                    }`}
                  >
                    {cat.count}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div className="h-px bg-[#EAE4D7]" />

      {/* 2E. Specific Sub-Categories of PT Jaya Inovatif Masindo (8 Series / 38 Models) */}
      <div>
        <button
          type="button"
          onClick={() => setJimMenuOpen((v) => !v)}
          className="w-full flex items-center justify-between gap-2 text-[11px] font-mono uppercase tracking-[0.08em] text-slate-600 hover:text-[#0F3460] mb-2 cursor-pointer"
        >
          <span className="flex items-center gap-1.5 min-w-0">
            <Layers className="h-3.5 w-3.5 text-[#2563EB] shrink-0" />
            <span className="truncate font-semibold">{copy.jimCategoryHeading}</span>
          </span>
          <ChevronDown
            className={`h-3.5 w-3.5 shrink-0 transition-transform ${
              jimMenuOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {jimMenuOpen && (
          <div className="space-y-1">
            <button
              type="button"
              onClick={() => handleJimCategoryChange("Semua")}
              className={`w-full flex items-center justify-between gap-2 px-3 py-1.5 rounded-xl text-left text-xs transition cursor-pointer ${
                activeCompany === "PT Jaya Inovatif Masindo" &&
                activeJimCategory === "Semua"
                  ? "bg-[#2563EB] text-white font-semibold shadow-sm"
                  : "text-slate-600 hover:bg-[#F3EFE6] hover:text-[#0F3460]"
              }`}
            >
              <span className="truncate">{copy.allJimCategories}</span>
              <span
                className={`font-mono text-[10px] px-1.5 py-0.5 rounded-md shrink-0 ${
                  activeCompany === "PT Jaya Inovatif Masindo" &&
                  activeJimCategory === "Semua"
                    ? "bg-white/20 text-white"
                    : "bg-[#F4F0E8] text-slate-500"
                }`}
              >
                {jimBaseCount}
              </span>
            </button>

            {JIM_CATEGORIES.map((cat) => {
              const active = activeJimCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleJimCategoryChange(cat.id)}
                  className={`w-full flex items-center justify-between gap-2 px-3 py-1.5 rounded-xl text-left text-xs transition cursor-pointer ${
                    active
                      ? "bg-[#2563EB] text-white font-semibold shadow-sm"
                      : "text-slate-600 hover:bg-[#F3EFE6] hover:text-[#0F3460]"
                  }`}
                >
                  <span className="line-clamp-1">{cat.name[locale]}</span>
                  <span
                    className={`font-mono text-[10px] px-1.5 py-0.5 rounded-md shrink-0 ${
                      active
                        ? "bg-white/20 text-white"
                        : "bg-[#F4F0E8] text-slate-500"
                    }`}
                  >
                    {cat.count}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div className="h-px bg-[#EAE4D7]" />

      {/* 2F. Specific Sub-Categories of PT Sinergi Abadi Plastik / Siaplast (4 Polimer / 10 Grades) */}
      <div>
        <button
          type="button"
          onClick={() => setSiaMenuOpen((v) => !v)}
          className="w-full flex items-center justify-between gap-2 text-[11px] font-mono uppercase tracking-[0.08em] text-slate-600 hover:text-[#0F3460] mb-2 cursor-pointer"
        >
          <span className="flex items-center gap-1.5 min-w-0">
            <Layers className="h-3.5 w-3.5 text-[#2563EB] shrink-0" />
            <span className="truncate font-semibold">{copy.siaCategoryHeading}</span>
          </span>
          <ChevronDown
            className={`h-3.5 w-3.5 shrink-0 transition-transform ${
              siaMenuOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {siaMenuOpen && (
          <div className="space-y-1">
            <button
              type="button"
              onClick={() => handleSiaCategoryChange("Semua")}
              className={`w-full flex items-center justify-between gap-2 px-3 py-1.5 rounded-xl text-left text-xs transition cursor-pointer ${
                activeCompany === "PT Sinergi Abadi Plastik" &&
                activeSiaCategory === "Semua"
                  ? "bg-[#2563EB] text-white font-semibold shadow-sm"
                  : "text-slate-600 hover:bg-[#F3EFE6] hover:text-[#0F3460]"
              }`}
            >
              <span className="truncate">{copy.allSiaCategories}</span>
              <span
                className={`font-mono text-[10px] px-1.5 py-0.5 rounded-md shrink-0 ${
                  activeCompany === "PT Sinergi Abadi Plastik" &&
                  activeSiaCategory === "Semua"
                    ? "bg-white/20 text-white"
                    : "bg-[#F4F0E8] text-slate-500"
                }`}
              >
                {siaBaseCount}
              </span>
            </button>

            {SIAPLAST_CATEGORIES.map((cat) => {
              const active = activeSiaCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleSiaCategoryChange(cat.id)}
                  className={`w-full flex items-center justify-between gap-2 px-3 py-1.5 rounded-xl text-left text-xs transition cursor-pointer ${
                    active
                      ? "bg-[#2563EB] text-white font-semibold shadow-sm"
                      : "text-slate-600 hover:bg-[#F3EFE6] hover:text-[#0F3460]"
                  }`}
                >
                  <span className="line-clamp-1">{cat.name[locale]}</span>
                  <span
                    className={`font-mono text-[10px] px-1.5 py-0.5 rounded-md shrink-0 ${
                      active
                        ? "bg-white/20 text-white"
                        : "bg-[#F4F0E8] text-slate-500"
                    }`}
                  >
                    {cat.count}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div className="h-px bg-[#EAE4D7]" />

      {/* 3. Broad Product Category Filter */}
      <div>
        <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-slate-400 mb-2.5">
          {copy.categoryHeading}
        </div>
        <div className="space-y-1">
          {t.categories.map((cat) => {
            const count =
              cat.key === "Semua"
                ? data.galleryProducts.length
                : data.galleryProducts.filter((p) => p.category === cat.key)
                    .length;
            const active = activeCategory === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                onClick={() => setActiveCategory(cat.key)}
                className={`w-full flex items-center justify-between gap-2 px-3 py-1.5 rounded-xl text-left text-xs transition cursor-pointer ${
                  active
                    ? "bg-[#EFF6FF] text-[#2563EB] font-semibold border border-[#BFDBFE]"
                    : "text-slate-600 hover:bg-[#F3EFE6] hover:text-[#0F3460]"
                }`}
              >
                <span className="truncate">{cat.label}</span>
                <span
                  className={`font-mono text-[10px] px-1.5 py-0.5 rounded-md shrink-0 ${
                    active
                      ? "bg-[#2563EB] text-white"
                      : "bg-[#F4F0E8] text-slate-500"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="h-px bg-[#EAE4D7]" />

      {/* 3. Material / Type Filter */}
      <div>
        <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-slate-400 mb-2.5">
          {copy.materialHeading}
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          {MATERIAL_FILTERS.map((mat) => {
            const active = activeMaterial === mat;
            const label =
              mat === "Semua"
                ? extra.allMaterials
                : mat === "Mesin"
                  ? copy.machineLabel
                  : mat;
            return (
              <button
                key={mat}
                type="button"
                onClick={() => handleMaterialChange(mat)}
                className={`px-2.5 py-1.5 rounded-xl text-xs font-medium border transition cursor-pointer ${
                  active
                    ? "bg-[#2563EB] text-white border-[#2563EB]"
                    : "bg-white border-[#EAE4D7] text-slate-600 hover:border-[#93C5FD]"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {hasActiveFilters && (
        <button
          type="button"
          onClick={handleResetFilters}
          className="w-full inline-flex items-center justify-center gap-1.5 py-2 rounded-xl border border-[#DCE6F2] bg-white text-xs font-semibold text-[#0F3460] hover:bg-[#EFF6FF] transition cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          {extra.clearFilters}
        </button>
      )}

      {/* B2B Ecosystem Trust Note */}
      <div className="rounded-2xl bg-[#F4F7FB] border border-[#DCE6F2] p-3.5 space-y-1.5">
        <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#0F3460]">
          <ShieldCheck className="h-3.5 w-3.5 text-[#2563EB] shrink-0" />
          <span>{copy.trustTitle}</span>
        </div>
        <p className="text-[11px] text-slate-600 leading-relaxed">
          {copy.trustBody}
        </p>
      </div>
    </div>
  );

  const renderProductCard = (
    prod: GalleryProductItem & { categoryLabel: string },
    idx = 0
  ) => {
    const meta = getProductMeta(
      prod,
      companySkuIndexMap[prod.id] ?? 0,
      copy
    );
    const waHref = buildWhatsAppUrl(
      buildProductOrderWaMessage(prod, meta.sku, copy, locale)
    );
    const isContain = prod.imageFit === "contain";

    return (
      <ScrollReveal
        key={prod.id}
        variant="zoom-in"
        delayMs={(idx % 3) * 65}
        threshold={0.04}
        className="h-full"
      >
        <article
          role="button"
          tabIndex={0}
          aria-label={prod.name}
          onClick={() => setDrawerProductId(prod.id)}
          onKeyDown={(e) => {
            if (e.target !== e.currentTarget) return;
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setDrawerProductId(prod.id);
            }
          }}
          className="h-full group rounded-2xl bg-white border border-[#EAE4D7] hover:border-[#93C5FD] hover:shadow-[0_12px_32px_rgba(15,52,96,0.08)] focus-visible:outline-2 focus-visible:outline-[#2563EB] focus-visible:outline-offset-2 transition-all duration-300 overflow-hidden flex flex-col justify-between cursor-pointer"
        >
        <div>
          <div
            className={`relative aspect-[4/3] overflow-hidden border-b border-[#F0EAE0] flex items-center justify-center ${
              isContain ? "bg-white p-3.5" : "bg-[#F5F2EB]"
            }`}
          >
            <img
              src={prod.image}
              alt={prod.name}
              loading="lazy"
              className={
                isContain
                  ? "max-h-full max-w-full object-contain group-hover:scale-105 transition duration-500"
                  : "w-full h-full object-cover object-center group-hover:scale-105 transition duration-500"
              }
            />
            <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2 pointer-events-none">
              <span className="font-mono text-[10px] font-semibold px-2 py-0.5 rounded-md bg-[#0F3460]/90 text-white backdrop-blur-xs">
                {meta.sku}
              </span>
              <span
                className={`text-[10px] font-semibold px-2 py-0.5 rounded-md border backdrop-blur-xs ${getMaterialBadgeStyle(
                  prod.material
                )}`}
              >
                {prod.material === "Mesin" ? copy.machineLabel : prod.material}
              </span>
            </div>
          </div>

          <div className="p-4 space-y-2">
            <div className="text-[10px] font-semibold uppercase tracking-wider text-[#2563EB] truncate">
              {prod.subCategoryLabel ?? prod.categoryLabel}
            </div>
            <h3 className="font-serif text-[17px] leading-snug text-[#0F3460] group-hover:text-[#2563EB] transition">
              {prod.name}
            </h3>
            {(prod.dimensions || prod.weight) && (
              <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                {prod.dimensions && (
                  <span className="inline-flex items-center px-1.5 py-0.5 rounded bg-[#F5F2EB] text-[10px] font-mono text-slate-600 truncate max-w-full">
                    {prod.dimensions}
                  </span>
                )}
                {prod.weight && (
                  <span className="inline-flex items-center px-1.5 py-0.5 rounded bg-[#EFF6FF] text-[10px] font-mono text-[#0F3460] font-semibold">
                    {prod.weight}
                  </span>
                )}
              </div>
            )}
            <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
              {prod.description}
            </p>
          </div>
        </div>

        <div className="px-4 py-3 border-t border-[#F2ECE1] bg-[#FCFBF8] flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-[11px] text-slate-500 truncate">
            <Building2 className="h-3 w-3 text-slate-400 shrink-0" />
            <span className="truncate">{prod.entity}</span>
          </span>

          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-semibold bg-[#128C7E] hover:bg-[#0F766E] text-white shadow-xs transition shrink-0"
          >
            <MessageCircle className="h-3.5 w-3.5 shrink-0" />
            <span>{copy.orderNowBtn}</span>
          </a>
        </div>
        </article>
      </ScrollReveal>
    );
  };

  return (
    <div className="min-h-screen bg-[#FBF9F5] text-[#0F3460] flex flex-col">
      <div className="bg-gradient-to-b from-[#EFF6FF] via-[#F7FAFF] to-white border-b border-[#EAE4D7]">
        <SiteHeader />

        {/* Compact Asymmetric Header */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12 pb-8 sm:pb-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-2.5">
            <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.18em] text-[#2563EB]">
              <span>{copy.eyebrowLeft}</span>
              <span className="text-slate-300">/</span>
              <span>
                {data.galleryProducts.length} {copy.eyebrowRightSuffix}
              </span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-[44px] text-[#0F3460] tracking-tight leading-[1.1]">
              {t.h1}
            </h1>
          </div>

          <div className="w-full lg:w-96 space-y-3">
            <div className="relative">
              <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-[#FBF9F5] border border-[#DFD8C8] text-sm focus:outline-none focus:bg-white focus:border-[#2563EB] transition"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label={copy.clearSearchAria}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="rounded-xl bg-[#FBF9F5] border border-[#EAE4D7] py-1.5 px-2">
                <div className="font-mono text-sm font-bold text-[#0F3460]">
                  {data.galleryProducts.length}
                </div>
                <div className="text-[10px] text-slate-500">{copy.statSku}</div>
              </div>
              <div className="rounded-xl bg-[#FBF9F5] border border-[#EAE4D7] py-1.5 px-2">
                <div className="font-mono text-sm font-bold text-[#0F3460]">
                  {PRODUCT_COMPANY_GROUPS.length}
                </div>
                <div className="text-[10px] text-slate-500">
                  {copy.statCompanies}
                </div>
              </div>
              <div className="rounded-xl bg-[#FBF9F5] border border-[#EAE4D7] py-1.5 px-2">
                <div className="font-mono text-sm font-bold text-[#0F3460]">
                  {t.categories.length - 1}
                </div>
                <div className="text-[10px] text-slate-500">
                  {copy.statCategories}
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Main Sidebar + Company-Grouped Catalog Workspace */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 pt-7 pb-16 flex flex-col lg:flex-row gap-7 items-start">
        {/* Mobile Filter Trigger */}
        <div className="w-full lg:hidden flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setMobileFilterOpen((v) => !v)}
            className="inline-flex items-center gap-2 rounded-xl bg-white border border-[#EAE4D7] px-3.5 py-2 text-xs font-semibold text-[#0F3460] cursor-pointer"
          >
            <SlidersHorizontal className="h-3.5 w-3.5 text-[#2563EB]" />
            <span>{copy.mobileFilterBtn}</span>
          </button>
          <span className="text-xs font-mono text-slate-500">
            {filteredProducts.length} / {data.galleryProducts.length}
          </span>
        </div>

        {mobileFilterOpen && (
          <div className="w-full lg:hidden rounded-2xl bg-white border border-[#EAE4D7] p-5">
            {FilterPanel}
          </div>
        )}

        {/* Sticky Left Sidebar */}
        <aside className="hidden lg:block w-72 shrink-0 sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto no-scrollbar rounded-2xl bg-white border border-[#EAE4D7] p-5 shadow-[0_4px_20px_rgba(15,52,96,0.03)]">
          {FilterPanel}
        </aside>

        {/* Right Catalog Column */}
        <div className="flex-1 min-w-0 w-full space-y-6">
          {/* Clean Status Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#EAE4D7]">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
              <span className="font-semibold text-[#0F3460]">
                {t.showingPrefix} {filteredProducts.length} {t.showingSuffix}
              </span>
              {activeCompany !== "Semua" && (
                <span className="px-2 py-0.5 rounded-md bg-[#0F3460] text-white font-medium">
                  {activeCompany}
                </span>
              )}
              {activeApCategory !== "Semua" && activeApCategoryMeta && (
                <span className="px-2 py-0.5 rounded-md bg-[#2563EB] text-white font-medium">
                  {activeApCategoryMeta.name[locale]}
                </span>
              )}
              {activeAspraCategory !== "Semua" && activeAspraCategoryMeta && (
                <span className="px-2 py-0.5 rounded-md bg-[#2563EB] text-white font-medium">
                  {activeAspraCategoryMeta.name[locale]}
                </span>
              )}
              {activeBioCategory !== "Semua" && activeBioCategoryMeta && (
                <span className="px-2 py-0.5 rounded-md bg-[#2563EB] text-white font-medium">
                  {activeBioCategoryMeta.name[locale]}
                </span>
              )}
              {activeYjmCategory !== "Semua" && activeYjmCategoryMeta && (
                <span className="px-2 py-0.5 rounded-md bg-[#2563EB] text-white font-medium">
                  {activeYjmCategoryMeta.name[locale]}
                </span>
              )}
              {activeJimCategory !== "Semua" && activeJimCategoryMeta && (
                <span className="px-2 py-0.5 rounded-md bg-[#2563EB] text-white font-medium">
                  {activeJimCategoryMeta.name[locale]}
                </span>
              )}
              {activeSiaCategory !== "Semua" && activeSiaCategoryMeta && (
                <span className="px-2 py-0.5 rounded-md bg-[#2563EB] text-white font-medium">
                  {activeSiaCategoryMeta.name[locale]}
                </span>
              )}
              {activeCategory !== "Semua" && activeCategoryMeta && (
                <span className="px-2 py-0.5 rounded-md bg-[#EFF6FF] text-[#2563EB] font-medium">
                  {activeCategoryMeta.label}
                </span>
              )}
              {activeMaterial !== "Semua" && (
                <span className="px-2 py-0.5 rounded-md bg-[#F3EFE6] text-[#0F3460] font-mono text-[10px] font-semibold">
                  {activeMaterial === "Mesin"
                    ? copy.machineLabel
                    : activeMaterial}
                </span>
              )}
            </div>
          </div>

          {companySections.length === 0 ? (
            <div className="rounded-2xl bg-white border border-[#EAE4D7] p-12 text-center space-y-3">
              <p className="text-sm text-slate-500">
                {t.emptyPrefix} {query ? <>&ldquo;{query}&rdquo;</> : ""}
              </p>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F3460] text-white px-4 py-2 text-xs font-semibold hover:bg-[#2563EB] transition cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  {extra.clearFilters}
                </button>
              )}
            </div>
          ) : (
            <div className="space-y-10">
              {companySections.map(({ group, items, subType, subGroups }) => {
                const subCategoriesList: SubCategoryOption[] | null =
                  subType === "ap"
                    ? (ASIA_PLASTIK_CATEGORIES as SubCategoryOption[])
                    : subType === "aspra"
                      ? (ASPRA_CATEGORIES as SubCategoryOption[])
                      : subType === "bio"
                        ? (BIOPLAST_PARENT_CATEGORIES as SubCategoryOption[])
                        : subType === "yjm"
                          ? (YJM_CATEGORIES as SubCategoryOption[])
                          : subType === "jim"
                            ? (JIM_CATEGORIES as SubCategoryOption[])
                            : subType === "sia"
                              ? (SIAPLAST_CATEGORIES as SubCategoryOption[])
                              : null;
                const activeSubId =
                  subType === "ap"
                    ? activeApCategory
                    : subType === "aspra"
                      ? activeAspraCategory
                      : subType === "bio"
                        ? activeBioCategory
                        : subType === "yjm"
                          ? activeYjmCategory
                          : subType === "jim"
                            ? activeJimCategory
                            : activeSiaCategory;
                const allSubLabel =
                  subType === "ap"
                    ? copy.allApCategories
                    : subType === "aspra"
                      ? copy.allAspraCategories
                      : subType === "bio"
                        ? copy.allBioCategories
                        : subType === "yjm"
                          ? copy.allYjmCategories
                          : subType === "jim"
                            ? copy.allJimCategories
                            : copy.allSiaCategories;
                const onSelectSub = (id: string) => {
                  if (subType === "ap") {
                    handleApCategoryChange(id as ApCategoryFilter);
                  } else if (subType === "aspra") {
                    handleAspraCategoryChange(id as AspraCategoryFilter);
                  } else if (subType === "bio") {
                    handleBioCategoryChange(id as BioCategoryFilter);
                  } else if (subType === "yjm") {
                    handleYjmCategoryChange(id as YjmCategoryFilter);
                  } else if (subType === "jim") {
                    handleJimCategoryChange(id as JimCategoryFilter);
                  } else {
                    handleSiaCategoryChange(id as SiaCategoryFilter);
                  }
                };
                const bioLeafPills =
                  subType === "bio"
                    ? BIOPLAST_SUBCATEGORIES.filter(
                        (s) =>
                          !activeBioParentId || s.parentId === activeBioParentId
                      )
                    : null;

                return (
                  <section key={group.key} className="space-y-4">
                    {/* For CV Asia & PT Asia Plastik (15), PT Asia Pramulia Tbk (10), and PT Bioplast Unggul (4 parent + 18 leaf): Quick Filter Strips + Grouped Sections */}
                    {subGroups && subCategoriesList ? (
                      <div className="space-y-6">
                        <div className="space-y-2">
                          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
                            <button
                              type="button"
                              onClick={() => onSelectSub("Semua")}
                              className={`px-3 py-1.5 rounded-lg text-[11px] whitespace-nowrap border transition cursor-pointer ${
                                activeSubId === "Semua"
                                  ? "bg-[#0F3460] text-white border-[#0F3460] font-semibold"
                                  : "bg-white text-slate-600 border-[#EAE4D7] hover:border-[#93C5FD]"
                              }`}
                            >
                              {allSubLabel}
                            </button>
                            {subCategoriesList.map((cat) => {
                              const active =
                                activeSubId === cat.id ||
                                (subType === "bio" &&
                                  activeBioParentId === cat.id);
                              return (
                                <button
                                  key={cat.id}
                                  type="button"
                                  onClick={() => onSelectSub(cat.id)}
                                  className={`px-3 py-1.5 rounded-lg text-[11px] whitespace-nowrap border transition cursor-pointer ${
                                    active
                                      ? "bg-[#2563EB] text-white border-[#2563EB] font-semibold shadow-xs"
                                      : "bg-white text-slate-600 border-[#EAE4D7] hover:border-[#93C5FD]"
                                  }`}
                                >
                                  {cat.name[locale]} ({cat.count})
                                </button>
                              );
                            })}
                          </div>

                          {bioLeafPills && bioLeafPills.length > 0 && (
                            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
                              {bioLeafPills.map((sub) => {
                                const active = activeBioCategory === sub.id;
                                return (
                                  <button
                                    key={sub.id}
                                    type="button"
                                    onClick={() =>
                                      handleBioCategoryChange(sub.id)
                                    }
                                    className={`px-2.5 py-1 rounded-md text-[10px] whitespace-nowrap border transition cursor-pointer ${
                                      active
                                        ? "bg-[#0F3460] text-white border-[#0F3460] font-semibold"
                                        : "bg-[#FBF9F5] text-slate-600 border-[#EAE4D7] hover:border-[#93C5FD]"
                                    }`}
                                  >
                                    {sub.name[locale]} ({sub.count})
                                  </button>
                                );
                              })}
                            </div>
                          )}
                        </div>

                        {subGroups.map(({ cat, items: catItems }) => (
                          <div key={cat.id} className="space-y-3.5">
                            <ScrollReveal
                              variant="fade-right"
                              threshold={0.05}
                              className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-2 border-b border-[#EAE4D7]"
                            >
                              <div className="space-y-0.5">
                                <div className="flex items-center gap-2">
                                  <h3 className="font-serif text-lg sm:text-xl text-[#0F3460]">
                                    {cat.name[locale]}
                                  </h3>
                                  <span className="font-mono text-[10px] font-semibold px-2 py-0.5 rounded-md bg-[#EFF6FF] border border-[#DBEAFE] text-[#2563EB]">
                                    {catItems.length} {copy.productsUnit}
                                  </span>
                                </div>
                                {cat.subtitle[locale] && (
                                  <p className="text-xs text-slate-500">
                                    {cat.subtitle[locale]}
                                  </p>
                                )}
                              </div>
                            </ScrollReveal>

                            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                              {catItems.map((prod, idx) =>
                                renderProductCard(prod, idx)
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      /* 3-Column Variant A Studio Cards */
                      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                        {items.map((prod, idx) => renderProductCard(prod, idx))}
                      </div>
                    )}
                  </section>
                );
              })}
            </div>
          )}
        </div>
      </main>

      <SiteFooter />

      {/* Centered Product Detail Pop-Up Modal */}
      {drawerProduct && drawerMeta && drawerCompanyGroup && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={drawerProduct.name}
          onClick={() => setDrawerProductId(null)}
          className="fixed inset-0 z-50 bg-[#0F3460]/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[90vh] bg-white rounded-3xl shadow-2xl flex flex-col border border-[#DCE6F2] overflow-hidden"
          >
            <div className="px-5 sm:px-6 py-4 border-b border-[#EAE4D7] bg-[#FBF9F5] flex items-center justify-between gap-4 shrink-0">
              <div className="min-w-0">
                <div className="flex items-center gap-2 font-mono text-[11px] text-[#2563EB]">
                  <span>{drawerMeta.sku}</span>
                  <span>·</span>
                  <span>
                    {drawerProduct.material === "Mesin"
                      ? copy.machineLabel
                      : drawerProduct.material}
                  </span>
                </div>
                <h2 className="font-serif text-lg sm:text-2xl text-[#0F3460] mt-0.5 truncate">
                  {drawerProduct.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setDrawerProductId(null)}
                aria-label={`${t.closeAriaPrefix} ${drawerProduct.name}`}
                className="p-2 rounded-full border border-[#DCE6F2] bg-white hover:bg-[#EFF6FF] text-[#0F3460] transition cursor-pointer shrink-0"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 sm:p-6">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-5 lg:sticky lg:top-0 rounded-2xl bg-[#F5F2EB] border border-[#EAE4D7] p-4 flex items-center justify-center min-h-[240px] sm:min-h-[300px]">
                  <img
                    src={drawerProduct.image}
                    alt={drawerProduct.name}
                    className="max-h-[320px] w-auto max-w-full object-contain rounded-xl shadow-xs bg-white p-1"
                  />
                </div>

                <div className="lg:col-span-7 space-y-5">
                  <div className="space-y-2">
                    <div className="text-[11px] font-mono uppercase tracking-widest text-slate-400">
                      {copy.descHeading}
                    </div>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      {drawerProduct.description}
                    </p>
                  </div>

                  {(drawerProduct.dimensions ||
                    drawerProduct.weight ||
                    drawerProduct.staticLoad) &&
                    (() => {
                      const isMachineOrResin =
                        drawerProduct.material === "Mesin" ||
                        drawerProduct.category === "Biji Plastik (Virgin Resin)";
                      const keepUnitInline = (val: string) =>
                        val.replace(
                          /\s+(MM|mm|CM|cm|KG|kg|GR|gr|ML|ml|L)\b/g,
                          "\u00A0$1"
                        );
                      const keepDimSingleLine =
                        !isMachineOrResin &&
                        Boolean(drawerProduct.dimensions) &&
                        (drawerProduct.dimensions?.length ?? 0) <= 34;

                      return (
                        <div
                          className={
                            isMachineOrResin
                              ? "grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs"
                              : "flex flex-wrap sm:flex-nowrap items-stretch gap-2.5 text-xs"
                          }
                        >
                          {drawerProduct.dimensions && (
                            <div
                              style={
                                isMachineOrResin
                                  ? undefined
                                  : { flex: "1.35 1 0%" }
                              }
                              className={`${
                                isMachineOrResin
                                  ? ""
                                  : keepDimSingleLine
                                    ? "min-w-fit"
                                    : "min-w-0"
                              } rounded-xl bg-[#EFF6FF]/60 border border-[#DBEAFE] px-3 py-2.5`}
                            >
                              <div className="text-[10px] font-mono uppercase text-[#2563EB] whitespace-nowrap">
                                {drawerProduct.material === "Mesin"
                                  ? copy.specMachineSpec1
                                  : drawerProduct.category ===
                                      "Biji Plastik (Virgin Resin)"
                                    ? copy.specResinApp
                                    : copy.specDimensions}
                              </div>
                              <div
                                style={
                                  keepDimSingleLine
                                    ? { whiteSpace: "nowrap" }
                                    : undefined
                                }
                                className={`font-semibold text-[#0F3460] mt-1 font-mono text-[11px] ${
                                  keepDimSingleLine ? "whitespace-nowrap" : ""
                                }`}
                              >
                                {keepUnitInline(drawerProduct.dimensions)}
                              </div>
                            </div>
                          )}
                          {drawerProduct.weight && (
                            <div
                              style={
                                isMachineOrResin
                                  ? undefined
                                  : { flex: "0.85 1 0%" }
                              }
                              className={`${
                                isMachineOrResin ? "" : "min-w-fit"
                              } rounded-xl bg-[#EFF6FF]/60 border border-[#DBEAFE] px-3 py-2.5`}
                            >
                              <div className="text-[10px] font-mono uppercase text-[#2563EB] whitespace-nowrap">
                                {drawerProduct.material === "Mesin"
                                  ? copy.specMachineSpec2
                                  : drawerProduct.category ===
                                      "Biji Plastik (Virgin Resin)"
                                    ? copy.specResinGrade
                                    : copy.specWeight}
                              </div>
                              <div
                                style={
                                  !isMachineOrResin
                                    ? { whiteSpace: "nowrap" }
                                    : undefined
                                }
                                className={`font-semibold text-[#0F3460] mt-1 font-mono text-[11px] ${
                                  !isMachineOrResin ? "whitespace-nowrap" : ""
                                }`}
                              >
                                {keepUnitInline(drawerProduct.weight)}
                              </div>
                            </div>
                          )}
                          {drawerProduct.staticLoad && (
                            <div
                              style={
                                isMachineOrResin
                                  ? undefined
                                  : { flex: "1 1 0%" }
                              }
                              className={`${
                                isMachineOrResin ? "" : "min-w-fit"
                              } rounded-xl bg-[#EFF6FF]/60 border border-[#DBEAFE] px-3 py-2.5`}
                            >
                              <div className="text-[10px] font-mono uppercase text-[#2563EB] whitespace-nowrap">
                                {copy.specStaticLoad}
                              </div>
                              <div
                                style={{ whiteSpace: "nowrap" }}
                                className="font-semibold text-[#0F3460] mt-1 font-mono text-[11px] whitespace-nowrap"
                              >
                                {keepUnitInline(drawerProduct.staticLoad)}
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })()}

                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div className="rounded-xl bg-[#FBF9F5] border border-[#EAE4D7] p-3">
                      <div className="text-[10px] font-mono uppercase text-slate-400">
                        {drawerMeta.spec1Label}
                      </div>
                      <div className="font-semibold text-[#0F3460] mt-1">
                        {drawerMeta.spec1Val}
                      </div>
                    </div>
                    <div className="rounded-xl bg-[#FBF9F5] border border-[#EAE4D7] p-3">
                      <div className="text-[10px] font-mono uppercase text-slate-400">
                        {drawerMeta.spec2Label}
                      </div>
                      <div className="font-semibold text-[#0F3460] mt-1">
                        {drawerMeta.spec2Val}
                      </div>
                    </div>
                    <div className="rounded-xl bg-[#FBF9F5] border border-[#EAE4D7] p-3">
                      <div className="text-[10px] font-mono uppercase text-slate-400">
                        {drawerMeta.spec3Label}
                      </div>
                      <div className="font-semibold text-[#0F3460] mt-1">
                        {drawerMeta.spec3Val}
                      </div>
                    </div>
                    <div className="rounded-xl bg-[#FBF9F5] border border-[#EAE4D7] p-3">
                      <div className="text-[10px] font-mono uppercase text-slate-400">
                        {drawerMeta.spec4Label}
                      </div>
                      <div className="font-semibold text-[#0F3460] mt-1">
                        {drawerMeta.spec4Val}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="text-[11px] font-mono uppercase tracking-widest text-slate-400 flex items-center gap-1.5">
                      <Layers className="h-3.5 w-3.5 text-[#2563EB]" />
                      {copy.standardsHeading}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {drawerMeta.compliance.map((badge) => (
                        <span
                          key={badge}
                          className="px-2.5 py-1 rounded-lg bg-[#EFF6FF] border border-[#DBEAFE] text-[#0F3460] text-[11px] font-medium"
                        >
                          {badge}
                        </span>
                      ))}
                    </div>
                  </div>

                  {drawerProduct.sourceUrl && (
                    <a
                      href={drawerProduct.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] hover:underline"
                    >
                      <Globe className="h-3.5 w-3.5" />
                      <span>
                        {copy.viewOnSourceBtn} ({drawerCompanyGroup.websiteLabel})
                      </span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </div>
            </div>

            <div className="px-5 sm:px-6 py-4 border-t border-[#EAE4D7] bg-[#FBF9F5] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 shrink-0">
              <div className="flex items-center justify-between sm:justify-start gap-3 text-xs">
                <span className="font-mono text-slate-500">
                  {copy.itemLabel} {drawerIndex + 1} /{" "}
                  {orderedVisibleProducts.length}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      const prev =
                        orderedVisibleProducts[
                          (drawerIndex - 1 + orderedVisibleProducts.length) %
                            orderedVisibleProducts.length
                        ];
                      if (prev) setDrawerProductId(prev.id);
                    }}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#DCE6F2] bg-white text-[#0F3460] hover:bg-[#EFF6FF] cursor-pointer"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                    {t.prevBtn}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const next =
                        orderedVisibleProducts[
                          (drawerIndex + 1) % orderedVisibleProducts.length
                        ];
                      if (next) setDrawerProductId(next.id);
                    }}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#DCE6F2] bg-white text-[#0F3460] hover:bg-[#EFF6FF] cursor-pointer"
                  >
                    {t.nextBtn}
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:flex sm:items-center gap-2.5">
                <Link
                  href={`/hubungi-kami?produk=${encodeURIComponent(
                    drawerProduct.name
                  )}&divisi=${encodeURIComponent(
                    drawerCompanyGroup.rfqDivision
                  )}`}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0F3460] hover:bg-[#2563EB] text-white px-4 py-2.5 text-xs font-semibold transition"
                >
                  <span>{extra.requestQuoteBtn}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
                <a
                  href={buildWhatsAppUrl(
                    buildProductOrderWaMessage(
                      drawerProduct,
                      drawerMeta.sku,
                      copy,
                      locale
                    )
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#128C7E] hover:bg-[#0F766E] text-white px-4 py-2.5 text-xs font-semibold transition"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>{extra.whatsappBtn}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
