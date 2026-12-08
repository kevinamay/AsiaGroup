"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  ArrowUpRight,
  Building2,
  Check,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Layers,
  MessageCircle,
  Plus,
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
import { Locale, useLanguage } from "@/i18n/LanguageContext";
import { getLocalizedAsiaGroupData } from "@/i18n/localizedData";
import { UI_TRANSLATIONS } from "@/i18n/uiTranslations";
import { EXTRA_FEATURE_TEXTS } from "@/i18n/extraFeatureTranslations";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";

type CategoryFilter = "Semua" | GalleryProductCategory;

const MATERIAL_FILTERS = ["Semua", "PET", "HDPE", "PP", "PVC"] as const;
const ENTITY_FILTERS = [
  "Semua",
  "CV Asia",
  "PT Asia Pramulia Tbk",
  "PT Bioplast Unggul",
] as const;

interface StudioLocaleCopy {
  eyebrowLeft: string;
  eyebrowRightSuffix: string;
  statSku: string;
  statPolymer: string;
  statPlants: string;
  categoryHeading: string;
  trustTitle: string;
  trustBody: string;
  mobileFilterBtn: string;
  rfqCountSuffix: string;
  sendRfqBtn: string;
  clearRfqAria: string;
  clearSearchAria: string;
  closeDrawerAria: string;
  descHeading: string;
  specMaterial: string;
  specEntity: string;
  specProcess: string;
  specOem: string;
  standardsHeading: string;
  itemLabel: string;
  gradeFood: string;
  gradeIndustrial: string;
  moqFood: string;
  moqIndustrial: string;
  complianceFood: string[];
  complianceRoad: string[];
  complianceIndustrial: string[];
  rfqWaPrefix: (count: number) => string;
}

const STUDIO_COPY: Record<Locale, StudioLocaleCopy> = {
  id: {
    eyebrowLeft: "Katalog B2B Resmi",
    eyebrowRightSuffix: "SKU Terverifikasi",
    statSku: "Total SKU",
    statPolymer: "Polimer",
    statPlants: "Pabrik Grup",
    categoryHeading: "Kategori Produk",
    trustTitle: "Standar Produksi B2B",
    trustBody:
      "Seluruh lini kemasan mendukung spesifikasi Food Grade, Halal BPJPH, HACCP, ISO 9001:2015, dan custom molding OEM.",
    mobileFilterBtn: "Filter Katalog",
    rfqCountSuffix: "produk di Daftar RFQ",
    sendRfqBtn: "Kirim RFQ",
    clearRfqAria: "Kosongkan daftar RFQ",
    clearSearchAria: "Hapus pencarian",
    closeDrawerAria: "Tutup panel spesifikasi",
    descHeading: "Deskripsi Produk",
    specMaterial: "Material Polimer",
    specEntity: "Entitas Produksi",
    specProcess: "Proses Manufaktur",
    specOem: "Kustomisasi OEM",
    standardsHeading: "Standar & Sertifikasi Relevan",
    itemLabel: "Item",
    gradeFood: "Virgin Food-Contact Resin",
    gradeIndustrial: "Industrial Heavy-Duty Polymer",
    moqFood: "Custom warna, gramasi & sablon/IML tersedia",
    moqIndustrial: "Tersedia spesifikasi custom warna & ketebalan dinding",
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
    rfqWaPrefix: (count) =>
      `Halo Tim Sales Asia Group, saya ingin meminta penawaran RFQ untuk ${count} produk berikut:`,
  },
  en: {
    eyebrowLeft: "Official B2B Catalog",
    eyebrowRightSuffix: "Verified SKUs",
    statSku: "Total SKUs",
    statPolymer: "Polymers",
    statPlants: "Group Plants",
    categoryHeading: "Product Categories",
    trustTitle: "B2B Manufacturing Standards",
    trustBody:
      "All packaging lines support Food Grade, BPJPH Halal, HACCP, ISO 9001:2015 compliance, and custom OEM molding.",
    mobileFilterBtn: "Catalog Filters",
    rfqCountSuffix: "items in RFQ List",
    sendRfqBtn: "Send RFQ",
    clearRfqAria: "Clear RFQ list",
    clearSearchAria: "Clear search",
    closeDrawerAria: "Close specification drawer",
    descHeading: "Product Description",
    specMaterial: "Polymer Material",
    specEntity: "Manufacturing Entity",
    specProcess: "Manufacturing Process",
    specOem: "OEM Customization",
    standardsHeading: "Relevant Standards & Certifications",
    itemLabel: "Item",
    gradeFood: "Virgin Food-Contact Resin",
    gradeIndustrial: "Industrial Heavy-Duty Polymer",
    moqFood: "Custom colors, neck weights & IML/printing available",
    moqIndustrial: "Custom colors & wall-thickness engineering available",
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
    rfqWaPrefix: (count) =>
      `Hello Asia Group Sales Team, I would like to request an RFQ quotation for the following ${count} products:`,
  },
  zh: {
    eyebrowLeft: "官方 B2B 产品目录",
    eyebrowRightSuffix: "项核验产品",
    statSku: "产品总数",
    statPolymer: "树脂材质",
    statPlants: "集团工厂",
    categoryHeading: "产品分类",
    trustTitle: "B2B 制造质量标准",
    trustBody:
      "全系列包装支持食品级、BPJPH 清真、HACCP、ISO 9001:2015 体系认证及 OEM 定制开模。",
    mobileFilterBtn: "筛选目录",
    rfqCountSuffix: "项已加入询价单",
    sendRfqBtn: "发送询价",
    clearRfqAria: "清空询价单",
    clearSearchAria: "清除搜索",
    closeDrawerAria: "关闭规格抽屉",
    descHeading: "产品说明",
    specMaterial: "聚合物材质",
    specEntity: "生产实体工厂",
    specProcess: "成型工艺",
    specOem: "OEM 定制服务",
    standardsHeading: "相关认证与标准",
    itemLabel: "第",
    gradeFood: "原生食品接触级树脂",
    gradeIndustrial: "重型工业级聚合物",
    moqFood: "支持定制颜色、克重及丝印/IML 模内贴标",
    moqIndustrial: "支持定制颜色与工业壁厚规格",
    complianceFood: [
      "食品级 (BPOM & FDA)",
      "清真认证 BPJPH",
      "HACCP",
      "ISO 9001:2015",
    ],
    complianceRoad: ["重型抗紫外线", "ISO 9001:2015", "TKDN 认证"],
    complianceIndustrial: ["耐化学腐蚀", "ISO 9001:2015", "B2B 堆码标准"],
    rfqWaPrefix: (count) =>
      `您好 Asia Group 销售团队，我想就以下 ${count} 款产品申请 B2B 报价：`,
  },
};

function getMaterialBadgeStyle(material: string): string {
  const m = material.toUpperCase();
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

function getProductMeta(
  item: GalleryProductItem,
  index: number,
  copy: StudioLocaleCopy
) {
  const num = String(index + 1).padStart(2, "0");
  const catCode =
    item.category === "Kemasan Minuman & F&B"
      ? "BEV"
      : item.category === "Toples & Kemasan Makanan"
        ? "JAR"
        : item.category === "Industri, Kimia & Logistik"
          ? "IND"
          : "INF";

  const isFood =
    item.category === "Kemasan Minuman & F&B" ||
    item.category === "Toples & Kemasan Makanan" ||
    item.id === "gal-jerigen-minyak";

  const matUpper = item.material.toUpperCase();
  const processLabel =
    item.id === "gal-palet-plastik" ||
    item.id === "gal-keranjang-industri" ||
    item.id.includes("ember")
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
    sku: `AG-${catCode}-${num}`,
    compliance,
    gradeLabel: isFood ? copy.gradeFood : copy.gradeIndustrial,
    processLabel,
    moqNote: isFood ? copy.moqFood : copy.moqIndustrial,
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

  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("Semua");
  const [activeMaterial, setActiveMaterial] = useState<string>(
    initialMaterial &&
      MATERIAL_FILTERS.includes(
        initialMaterial as (typeof MATERIAL_FILTERS)[number]
      )
      ? initialMaterial
      : "Semua"
  );
  const [activeEntity, setActiveEntity] = useState<string>(
    initialEntity &&
      ENTITY_FILTERS.includes(initialEntity as (typeof ENTITY_FILTERS)[number])
      ? initialEntity
      : "Semua"
  );
  const [query, setQuery] = useState("");
  const [drawerProductId, setDrawerProductId] = useState<string | null>(null);
  const [rfqIds, setRfqIds] = useState<string[]>([]);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const syncUrlParams = (nextMaterial: string, nextEntity: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (nextMaterial === "Semua") params.delete("material");
    else params.set("material", nextMaterial);

    if (nextEntity === "Semua") params.delete("entitas");
    else params.set("entitas", nextEntity);

    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const handleMaterialChange = (material: string) => {
    setActiveMaterial(material);
    syncUrlParams(material, activeEntity);
  };

  const handleEntityChange = (entity: string) => {
    setActiveEntity(entity);
    syncUrlParams(activeMaterial, entity);
  };

  const handleResetFilters = () => {
    setActiveCategory("Semua");
    setActiveMaterial("Semua");
    setActiveEntity("Semua");
    setQuery("");
    router.replace(pathname, { scroll: false });
  };

  const toggleRfq = (id: string) => {
    setRfqIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filteredProducts = useMemo(() => {
    return data.galleryProducts.filter((p) => {
      if (activeCategory !== "Semua" && p.category !== activeCategory) {
        return false;
      }
      if (
        activeMaterial !== "Semua" &&
        !p.material.toUpperCase().includes(activeMaterial)
      ) {
        return false;
      }
      if (activeEntity !== "Semua" && !p.entity.includes(activeEntity)) {
        return false;
      }
      if (query.trim()) {
        const q = query.toLowerCase();
        return (
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.material.toLowerCase().includes(q) ||
          p.entity.toLowerCase().includes(q) ||
          p.categoryLabel.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [
    data.galleryProducts,
    activeCategory,
    activeMaterial,
    activeEntity,
    query,
  ]);

  const drawerIndex = drawerProductId
    ? filteredProducts.findIndex((p) => p.id === drawerProductId)
    : -1;
  const drawerProduct = drawerIndex >= 0 ? filteredProducts[drawerIndex] : null;
  const drawerGlobalIndex = drawerProduct
    ? data.galleryProducts.findIndex((p) => p.id === drawerProduct.id)
    : -1;
  const drawerMeta =
    drawerProduct && drawerGlobalIndex >= 0
      ? getProductMeta(drawerProduct, drawerGlobalIndex, copy)
      : null;

  useEffect(() => {
    if (!drawerProductId || filteredProducts.length === 0) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDrawerProductId(null);
      } else if (e.key === "ArrowLeft" && drawerIndex >= 0) {
        const prev =
          filteredProducts[
            (drawerIndex - 1 + filteredProducts.length) %
              filteredProducts.length
          ];
        if (prev) setDrawerProductId(prev.id);
      } else if (e.key === "ArrowRight" && drawerIndex >= 0) {
        const next =
          filteredProducts[(drawerIndex + 1) % filteredProducts.length];
        if (next) setDrawerProductId(next.id);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [drawerProductId, drawerIndex, filteredProducts]);

  const hasActiveFilters =
    activeCategory !== "Semua" ||
    activeMaterial !== "Semua" ||
    activeEntity !== "Semua" ||
    query.trim().length > 0;

  const activeCategoryMeta = t.categories.find((c) => c.key === activeCategory);

  const selectedRfqProducts = data.galleryProducts.filter((p) =>
    rfqIds.includes(p.id)
  );
  const bundledWaText =
    selectedRfqProducts.length > 0
      ? `${copy.rfqWaPrefix(selectedRfqProducts.length)} ${selectedRfqProducts
          .map((p) => `${p.name} (${p.material})`)
          .join(", ")}.`
      : "";

  const FilterPanel = (
    <div className="space-y-6">
      {/* Category Filter */}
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
                className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-left text-xs transition cursor-pointer ${
                  active
                    ? "bg-[#0F3460] text-white font-semibold shadow-xs"
                    : "text-slate-600 hover:bg-[#F3EFE6] hover:text-[#0F3460]"
                }`}
              >
                <span className="truncate">{cat.label}</span>
                <span
                  className={`font-mono text-[10px] px-1.5 py-0.5 rounded-md ${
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

      {/* Polymer Material Filter */}
      <div>
        <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-slate-400 mb-2.5">
          {extra.materialFilterLabel}
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          {MATERIAL_FILTERS.map((mat) => {
            const active = activeMaterial === mat;
            return (
              <button
                key={mat}
                type="button"
                onClick={() => handleMaterialChange(mat)}
                className={`px-2.5 py-2 rounded-xl text-xs font-medium border transition cursor-pointer ${
                  active
                    ? "bg-[#2563EB] text-white border-[#2563EB]"
                    : "bg-white border-[#EAE4D7] text-slate-600 hover:border-[#93C5FD]"
                }`}
              >
                {mat === "Semua" ? extra.allMaterials : mat}
              </button>
            );
          })}
        </div>
      </div>

      <div className="h-px bg-[#EAE4D7]" />

      {/* Manufacturing Entity Filter */}
      <div>
        <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-slate-400 mb-2.5">
          {extra.entityFilterLabel}
        </div>
        <div className="space-y-1.5">
          {ENTITY_FILTERS.map((ent) => {
            const active = activeEntity === ent;
            return (
              <button
                key={ent}
                type="button"
                onClick={() => handleEntityChange(ent)}
                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-left text-xs border transition cursor-pointer ${
                  active
                    ? "bg-[#EFF6FF] border-[#93C5FD] text-[#0F3460] font-semibold"
                    : "bg-white border-transparent text-slate-600 hover:bg-[#F3EFE6]"
                }`}
              >
                <span
                  className={`h-3.5 w-3.5 rounded-full border flex items-center justify-center shrink-0 ${
                    active
                      ? "border-[#2563EB] bg-[#2563EB]"
                      : "border-slate-300 bg-white"
                  }`}
                >
                  {active && (
                    <span className="h-1.5 w-1.5 rounded-full bg-white" />
                  )}
                </span>
                <span className="truncate">
                  {ent === "Semua" ? extra.allEntities : ent}
                </span>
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

      {/* B2B Manufacturing Trust Note */}
      <div className="rounded-2xl bg-[#F4F7FB] border border-[#DCE6F2] p-3.5 space-y-1.5">
        <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#0F3460]">
          <ShieldCheck className="h-3.5 w-3.5 text-[#2563EB]" />
          {copy.trustTitle}
        </div>
        <p className="text-[11px] text-slate-600 leading-relaxed">
          {copy.trustBody}
        </p>
      </div>
    </div>
  );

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
            <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
              {t.subtitle}
            </p>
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
                  4
                </div>
                <div className="text-[10px] text-slate-500">
                  {copy.statPolymer}
                </div>
              </div>
              <div className="rounded-xl bg-[#FBF9F5] border border-[#EAE4D7] py-1.5 px-2">
                <div className="font-mono text-sm font-bold text-[#0F3460]">
                  3
                </div>
                <div className="text-[10px] text-slate-500">
                  {copy.statPlants}
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Main Sidebar + Catalog Workspace */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 pt-7 pb-14 flex flex-col lg:flex-row gap-7 items-start">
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
        <aside className="hidden lg:block w-68 shrink-0 sticky top-24 rounded-2xl bg-white border border-[#EAE4D7] p-5 shadow-[0_4px_20px_rgba(15,52,96,0.03)]">
          {FilterPanel}
        </aside>

        {/* Right Catalog Column */}
        <div className="flex-1 min-w-0 w-full space-y-5">
          {/* Clean Top Toolbar & Multi-RFQ Basket */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#EAE4D7]">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
              <span className="font-semibold text-[#0F3460]">
                {t.showingPrefix} {filteredProducts.length} {t.showingSuffix}
              </span>
              {activeCategory !== "Semua" && activeCategoryMeta && (
                <span className="px-2 py-0.5 rounded-md bg-[#EFF6FF] text-[#2563EB] font-medium">
                  {activeCategoryMeta.label}
                </span>
              )}
              {activeMaterial !== "Semua" && (
                <span className="px-2 py-0.5 rounded-md bg-[#0F3460] text-white font-mono text-[10px]">
                  {activeMaterial}
                </span>
              )}
              {activeEntity !== "Semua" && (
                <span className="px-2 py-0.5 rounded-md bg-[#F3EFE6] text-[#0F3460] font-medium">
                  {activeEntity}
                </span>
              )}
            </div>

            {selectedRfqProducts.length > 0 && (
              <div className="flex items-center gap-2 rounded-full bg-[#0F3460] text-white pl-3.5 pr-1.5 py-1 text-xs shadow-sm">
                <ClipboardList className="h-3.5 w-3.5 text-[#60A5FA]" />
                <span>
                  {selectedRfqProducts.length} {copy.rfqCountSuffix}
                </span>
                <a
                  href={buildWhatsAppUrl(bundledWaText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] px-3 py-1 text-[11px] font-semibold transition"
                >
                  {copy.sendRfqBtn}
                </a>
                <button
                  type="button"
                  onClick={() => setRfqIds([])}
                  aria-label={copy.clearRfqAria}
                  className="p-1 rounded-full hover:bg-white/15 cursor-pointer"
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            )}
          </div>

          {filteredProducts.length === 0 ? (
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
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {filteredProducts.map((prod) => {
                const gIdx = data.galleryProducts.findIndex(
                  (p) => p.id === prod.id
                );
                const meta = getProductMeta(prod, gIdx, copy);
                const inRfq = rfqIds.includes(prod.id);

                return (
                  <article
                    key={prod.id}
                    onClick={() => setDrawerProductId(prod.id)}
                    className="group rounded-2xl bg-white border border-[#EAE4D7] hover:border-[#93C5FD] hover:shadow-[0_12px_32px_rgba(15,52,96,0.08)] transition-all duration-300 overflow-hidden flex flex-col justify-between cursor-pointer"
                  >
                    <div>
                      <div className="relative aspect-[4/3] bg-[#F5F2EB] overflow-hidden border-b border-[#F0EAE0]">
                        <img
                          src={prod.image}
                          alt={prod.name}
                          loading="lazy"
                          className="w-full h-full object-cover object-center group-hover:scale-105 transition duration-500"
                        />
                        <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2">
                          <span className="font-mono text-[10px] font-semibold px-2 py-0.5 rounded-md bg-[#0F3460]/90 text-white backdrop-blur-xs">
                            {meta.sku}
                          </span>
                          <span
                            className={`text-[10px] font-semibold px-2 py-0.5 rounded-md border backdrop-blur-xs ${getMaterialBadgeStyle(
                              prod.material
                            )}`}
                          >
                            {prod.material}
                          </span>
                        </div>
                      </div>

                      <div className="p-4 space-y-2">
                        <div className="text-[10px] font-semibold uppercase tracking-wider text-[#2563EB]">
                          {prod.categoryLabel}
                        </div>
                        <h3 className="font-serif text-[17px] leading-snug text-[#0F3460] group-hover:text-[#2563EB] transition">
                          {prod.name}
                        </h3>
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

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleRfq(prod.id);
                        }}
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition cursor-pointer shrink-0 ${
                          inRfq
                            ? "bg-[#0F3460] text-white border-[#0F3460]"
                            : "bg-white text-[#0F3460] border-[#DCE6F2] hover:border-[#2563EB]"
                        }`}
                      >
                        {inRfq ? (
                          <>
                            <Check className="h-3 w-3" />
                            <span>RFQ</span>
                          </>
                        ) : (
                          <>
                            <Plus className="h-3 w-3" />
                            <span>RFQ</span>
                          </>
                        )}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </main>

      <SiteFooter />

      {/* Right Slide-Over Spec Drawer */}
      {drawerProduct && drawerMeta && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={drawerProduct.name}
          onClick={() => setDrawerProductId(null)}
          className="fixed inset-0 z-50 bg-[#0F3460]/55 backdrop-blur-xs flex justify-end"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl bg-white h-full shadow-2xl flex flex-col border-l border-[#EAE4D7]"
          >
            <div className="px-6 py-4 border-b border-[#EAE4D7] bg-[#FBF9F5] flex items-center justify-between gap-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2 font-mono text-[11px] text-[#2563EB]">
                  <span>{drawerMeta.sku}</span>
                  <span>·</span>
                  <span>{drawerProduct.material}</span>
                </div>
                <h2 className="font-serif text-xl text-[#0F3460] mt-0.5 truncate">
                  {drawerProduct.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setDrawerProductId(null)}
                aria-label={`${t.closeAriaPrefix} ${drawerProduct.name}`}
                className="p-2 rounded-xl border border-[#EAE4D7] bg-white hover:bg-[#EFF6FF] text-[#0F3460] cursor-pointer shrink-0"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              <div className="rounded-2xl bg-[#F5F2EB] border border-[#EAE4D7] p-4 flex items-center justify-center min-h-[280px]">
                <img
                  src={drawerProduct.image}
                  alt={drawerProduct.name}
                  className="max-h-[340px] w-auto max-w-full object-contain rounded-xl shadow-xs bg-white"
                />
              </div>

              <div className="space-y-2">
                <div className="text-[11px] font-mono uppercase tracking-widest text-slate-400">
                  {copy.descHeading}
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {drawerProduct.description}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="rounded-xl bg-[#FBF9F5] border border-[#EAE4D7] p-3">
                  <div className="text-[10px] font-mono uppercase text-slate-400">
                    {copy.specMaterial}
                  </div>
                  <div className="font-semibold text-[#0F3460] mt-1">
                    {drawerProduct.material} — {drawerMeta.gradeLabel}
                  </div>
                </div>
                <div className="rounded-xl bg-[#FBF9F5] border border-[#EAE4D7] p-3">
                  <div className="text-[10px] font-mono uppercase text-slate-400">
                    {copy.specEntity}
                  </div>
                  <div className="font-semibold text-[#0F3460] mt-1">
                    {drawerProduct.entity}
                  </div>
                </div>
                <div className="rounded-xl bg-[#FBF9F5] border border-[#EAE4D7] p-3">
                  <div className="text-[10px] font-mono uppercase text-slate-400">
                    {copy.specProcess}
                  </div>
                  <div className="font-semibold text-[#0F3460] mt-1">
                    {drawerMeta.processLabel}
                  </div>
                </div>
                <div className="rounded-xl bg-[#FBF9F5] border border-[#EAE4D7] p-3">
                  <div className="text-[10px] font-mono uppercase text-slate-400">
                    {copy.specOem}
                  </div>
                  <div className="font-semibold text-[#0F3460] mt-1">
                    {drawerMeta.moqNote}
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
            </div>

            <div className="p-5 border-t border-[#EAE4D7] bg-[#FBF9F5] space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono text-slate-500">
                  {copy.itemLabel} {drawerIndex + 1} / {filteredProducts.length}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      const prev =
                        filteredProducts[
                          (drawerIndex - 1 + filteredProducts.length) %
                            filteredProducts.length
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
                        filteredProducts[
                          (drawerIndex + 1) % filteredProducts.length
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

              <div className="grid grid-cols-2 gap-2.5">
                <Link
                  href={`/hubungi-kami?produk=${encodeURIComponent(
                    drawerProduct.name
                  )}&divisi=${encodeURIComponent("Plastic Manufacture")}`}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0F3460] hover:bg-[#2563EB] text-white px-4 py-2.5 text-xs font-semibold transition"
                >
                  <span>{extra.requestQuoteBtn}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
                <a
                  href={buildWhatsAppUrl(
                    `${extra.waPrefillPrefix} ${drawerProduct.name} (${drawerProduct.material}, ${drawerProduct.entity}).`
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
