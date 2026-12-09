"use client";

import { useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { RotateCcw, Search, SlidersHorizontal, X } from "lucide-react";
import { buildWhatsAppUrl } from "@/config/siteConfig";
import type { ProductCompanyKey } from "@/data/entityScrapedProducts";
import { useLanguage } from "@/i18n/LanguageContext";
import { getLocalizedAsiaGroupData } from "@/i18n/localizedData";
import { UI_TRANSLATIONS } from "@/i18n/uiTranslations";
import { EXTRA_FEATURE_TEXTS } from "@/i18n/extraFeatureTranslations";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { ScrollReveal } from "./ScrollReveal";
import {
  buildProductOrderWaMessage,
  COMPANY_CATALOG_CONFIGS,
  COMPANY_CATALOG_MAP,
  findSubCategoryMeta,
  getProductCompanyKey,
  getProductMeta,
  matchesCompanySubCategory,
  parseCatalogUrlParams,
  PRODUCT_COMPANY_GROUPS,
  resolveNestedParentId,
  serializeCatalogUrlParams,
  STUDIO_COPY,
  type CatalogFilterState,
  type CategoryFilter,
  type CompanyFilter,
} from "./products/productCatalogConfig";
import { ProductCard } from "./products/ProductCard";
import { ProductDetailModal } from "./products/ProductDetailModal";
import { ProductFilterSidebar } from "./products/ProductFilterSidebar";

function createInitialOpenMenus(
  initial: CatalogFilterState
): Record<ProductCompanyKey, boolean> {
  const result = {} as Record<ProductCompanyKey, boolean>;
  for (const cfg of COMPANY_CATALOG_CONFIGS) {
    result[cfg.companyKey] =
      initial.company === cfg.companyKey && initial.subCategory !== "Semua";
  }
  return result;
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
  const searchParamsKey = searchParams.toString();

  const initialUrlState = parseCatalogUrlParams(searchParams);
  const [filterState, setFilterState] =
    useState<CatalogFilterState>(initialUrlState);
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("Semua");
  const [query, setQuery] = useState("");
  const [drawerProductId, setDrawerProductId] = useState<string | null>(null);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const [openMenus, setOpenMenus] = useState<Record<ProductCompanyKey, boolean>>(
    () => createInitialOpenMenus(initialUrlState)
  );
  const [expandedNestedParents, setExpandedNestedParents] = useState<string[]>(
    () => {
      if (
        initialUrlState.company !== "Semua" &&
        initialUrlState.subCategory !== "Semua"
      ) {
        const cfg = COMPANY_CATALOG_MAP[initialUrlState.company];
        const parentId = resolveNestedParentId(cfg, initialUrlState.subCategory);
        if (parentId) return [parentId];
      }
      return [];
    }
  );

  // Sync filter state when URL search params change via client-side navigation
  const [prevSearchParamsKey, setPrevSearchParamsKey] =
    useState(searchParamsKey);
  if (searchParamsKey !== prevSearchParamsKey) {
    setPrevSearchParamsKey(searchParamsKey);
    const nextState = parseCatalogUrlParams(searchParams);
    setFilterState(nextState);
    if (nextState.company !== "Semua" && nextState.subCategory !== "Semua") {
      const targetCompany = nextState.company;
      setOpenMenus((prev) =>
        prev[targetCompany] ? prev : { ...prev, [targetCompany]: true }
      );
      const parentId = resolveNestedParentId(
        COMPANY_CATALOG_MAP[targetCompany],
        nextState.subCategory
      );
      if (parentId && !expandedNestedParents.includes(parentId)) {
        setExpandedNestedParents((prev) => [...prev, parentId]);
      }
    }
  }

  const { material: activeMaterial, company: activeCompany, subCategory: activeSubCategory } =
    filterState;

  const commitFilterState = (next: CatalogFilterState) => {
    setFilterState(next);
    const qs = serializeCatalogUrlParams(searchParamsKey, next);
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const handleMaterialChange = (material: string) => {
    commitFilterState({ ...filterState, material });
  };

  const handleCompanyChange = (company: CompanyFilter) => {
    commitFilterState({ material: activeMaterial, company, subCategory: "Semua" });
  };

  const handleSelectSubCategory = (
    companyKey: ProductCompanyKey,
    subCategory: string
  ) => {
    setOpenMenus((prev) =>
      prev[companyKey] ? prev : { ...prev, [companyKey]: true }
    );
    if (subCategory !== "Semua") {
      setActiveCategory("Semua");
    }
    commitFilterState({
      material: activeMaterial,
      company: companyKey,
      subCategory,
    });
  };

  const handleResetFilters = () => {
    setFilterState({ material: "Semua", company: "Semua", subCategory: "Semua" });
    setActiveCategory("Semua");
    setQuery("");
    router.replace(pathname, { scroll: false });
  };

  // Precompute stable per-company local SKU indices & base counts
  const { companySkuIndexMap, companyBaseCounts, broadCategoryCounts } =
    useMemo(() => {
      const counts = {} as Record<ProductCompanyKey, number>;
      const skuMap: Record<string, number> = {};
      const catCounts: Record<string, number> = {
        Semua: data.galleryProducts.length,
      };
      for (const prod of data.galleryProducts) {
        const ck = getProductCompanyKey(prod);
        const next = counts[ck] ?? 0;
        skuMap[prod.id] = next;
        counts[ck] = next + 1;
        catCounts[prod.category] = (catCounts[prod.category] ?? 0) + 1;
      }
      return {
        companySkuIndexMap: skuMap,
        companyBaseCounts: counts,
        broadCategoryCounts: catCounts,
      };
    }, [data.galleryProducts]);

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return data.galleryProducts.filter((p) => {
      const ck = getProductCompanyKey(p);
      if (activeCompany !== "Semua" && ck !== activeCompany) return false;
      if (activeCompany !== "Semua" && activeSubCategory !== "Semua") {
        const cfg = COMPANY_CATALOG_MAP[activeCompany];
        if (!matchesCompanySubCategory(p, cfg, activeSubCategory)) return false;
      }
      if (activeCategory !== "Semua" && p.category !== activeCategory) {
        return false;
      }
      if (activeMaterial !== "Semua") {
        const matUpper = p.material.toUpperCase();
        const target = activeMaterial.toUpperCase();
        if (target === "LDPE") {
          if (!/(^|[^L])LDPE/.test(matUpper)) return false;
        } else if (!matUpper.includes(target)) {
          return false;
        }
      }
      if (q) {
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
    activeSubCategory,
    activeCategory,
    activeMaterial,
    query,
  ]);

  // Group filtered products into ordered Company Sections + structured sub-categories
  const companySections = useMemo(() => {
    return PRODUCT_COMPANY_GROUPS.map((group) => {
      const cfg = COMPANY_CATALOG_MAP[group.key];
      const items = filteredProducts.filter(
        (p) => getProductCompanyKey(p) === group.key
      );
      const companySub =
        activeCompany === group.key ? activeSubCategory : "Semua";

      const subGroups = cfg.sectionCategories
        .map((cat) => ({
          cat,
          items:
            cfg.multiTagMatch && companySub === cat.id
              ? items
              : cfg.multiTagMatch && companySub !== "Semua"
                ? []
                : items.filter((p) => p.subCategoryId === cat.id),
        }))
        .filter((sg) => sg.items.length > 0);

      return {
        group,
        cfg,
        items: subGroups.flatMap((sg) => sg.items),
        subGroups,
      };
    }).filter((sec) => sec.items.length > 0);
  }, [filteredProducts, activeCompany, activeSubCategory]);

  const orderedVisibleProducts = useMemo(
    () => companySections.flatMap((sec) => sec.items),
    [companySections]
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
        copy,
        locale
      )
    : null;

  const hasActiveFilters =
    activeCompany !== "Semua" ||
    activeSubCategory !== "Semua" ||
    activeCategory !== "Semua" ||
    activeMaterial !== "Semua" ||
    query.trim().length > 0;

  const activeCategoryMeta = t.categories.find((c) => c.key === activeCategory);
  const activeSubMeta =
    activeCompany !== "Semua"
      ? findSubCategoryMeta(COMPANY_CATALOG_MAP[activeCompany], activeSubCategory)
      : undefined;

  const sidebarProps = {
    locale,
    copy,
    allMaterialsLabel: extra.allMaterials,
    clearFiltersLabel: extra.clearFilters,
    totalProductsCount: data.galleryProducts.length,
    companyBaseCounts,
    broadCategoryCounts,
    broadCategories: t.categories,
    activeCompany,
    activeSubCategory,
    activeCategory,
    activeMaterial,
    hasActiveFilters,
    openMenus,
    expandedNestedParents,
    onToggleMenu: (companyKey: ProductCompanyKey) =>
      setOpenMenus((prev) => ({ ...prev, [companyKey]: !prev[companyKey] })),
    onToggleNestedParent: (parentId: string) =>
      setExpandedNestedParents((prev) =>
        prev.includes(parentId)
          ? prev.filter((id) => id !== parentId)
          : [...prev, parentId]
      ),
    onSelectCompany: handleCompanyChange,
    onSelectSubCategory: handleSelectSubCategory,
    onSelectCategory: setActiveCategory,
    onSelectMaterial: handleMaterialChange,
    onResetFilters: handleResetFilters,
  };

  return (
    <div className="min-h-screen bg-[#FBF9F5] text-[#0F3460] flex flex-col">
      <div className="bg-gradient-to-b from-[#EFF6FF] via-[#F7FAFF] to-white border-b border-[#EAE4D7]">
        <SiteHeader />

        {/* Compact Asymmetric Header */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12 pb-8 sm:pb-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-2.5">
            <div className="inline-flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-mono uppercase tracking-[0.18em] text-[#2563EB]">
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
                className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-[#FBF9F5] border border-[#DFD8C8] text-base sm:text-sm focus:outline-none focus:bg-white focus:border-[#2563EB] transition"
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

      {/* Main Sticky-Sidebar + 3-Column Studio Catalog */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-7 sm:py-9 flex flex-col lg:flex-row gap-7 lg:gap-8 items-start">
        {/* Mobile Filter Trigger */}
        <div className="lg:hidden w-full flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setMobileFilterOpen((v) => !v)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-[#EAE4D7] text-xs font-semibold text-[#0F3460] shadow-xs cursor-pointer"
          >
            <SlidersHorizontal className="h-3.5 w-3.5 text-[#2563EB]" />
            <span>{copy.mobileFilterBtn}</span>
          </button>
          <span className="text-xs font-mono text-slate-500">
            {filteredProducts.length} / {data.galleryProducts.length}
          </span>
        </div>

        {mobileFilterOpen && (
          <div className="lg:hidden w-full rounded-2xl bg-white border border-[#EAE4D7] p-4 shadow-sm max-h-[70dvh] overflow-y-auto">
            <ProductFilterSidebar {...sidebarProps} />
          </div>
        )}

        {/* Sticky Left Sidebar */}
        <aside className="hidden lg:block w-64 xl:w-72 shrink-0 sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto no-scrollbar rounded-2xl bg-white border border-[#EAE4D7] p-5 shadow-[0_4px_20px_rgba(15,52,96,0.03)]">
          <ProductFilterSidebar {...sidebarProps} />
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
              {activeSubMeta && (
                <span className="px-2 py-0.5 rounded-md bg-[#2563EB] text-white font-medium">
                  {activeSubMeta.name[locale]}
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
              {companySections.map(({ group, cfg, subGroups }) => {
                const companySub =
                  activeCompany === group.key ? activeSubCategory : "Semua";
                const activeNestedParentId = resolveNestedParentId(
                  cfg,
                  companySub
                );
                const nestedLeafPills = cfg.nestedChildren
                  ? cfg.nestedChildren.filter(
                      (s) =>
                        !activeNestedParentId ||
                        s.parentId === activeNestedParentId
                    )
                  : null;

                return (
                  <section key={group.key} className="space-y-4">
                    <div className="space-y-6">
                      <div className="space-y-2">
                        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
                          <button
                            type="button"
                            onClick={() =>
                              handleSelectSubCategory(group.key, "Semua")
                            }
                            className={`px-3 py-1.5 rounded-lg text-[11px] whitespace-nowrap border transition cursor-pointer ${
                              companySub === "Semua"
                                ? "bg-[#0F3460] text-white border-[#0F3460] font-semibold"
                                : "bg-white text-slate-600 border-[#EAE4D7] hover:border-[#93C5FD]"
                            }`}
                          >
                            {copy[cfg.allLabelKey]}
                          </button>
                          {cfg.categories.map((cat) => {
                            const active =
                              companySub === cat.id ||
                              activeNestedParentId === cat.id;
                            return (
                              <button
                                key={cat.id}
                                type="button"
                                onClick={() =>
                                  handleSelectSubCategory(group.key, cat.id)
                                }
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

                        {nestedLeafPills && nestedLeafPills.length > 0 && (
                          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
                            {nestedLeafPills.map((sub) => {
                              const active = companySub === sub.id;
                              return (
                                <button
                                  key={sub.id}
                                  type="button"
                                  onClick={() =>
                                    handleSelectSubCategory(group.key, sub.id)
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
                              <div className="flex flex-wrap items-center gap-2">
                                <h3 className="font-serif text-lg sm:text-xl text-[#0F3460]">
                                  {cat.name[locale]}
                                </h3>
                                <span className="font-mono text-[10px] font-semibold px-2 py-0.5 rounded-md bg-[#EFF6FF] border border-[#DBEAFE] text-[#2563EB] shrink-0">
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
                            {catItems.map((prod, idx) => {
                              const meta = getProductMeta(
                                prod,
                                companySkuIndexMap[prod.id] ?? 0,
                                copy,
                                locale
                              );
                              const waHref = buildWhatsAppUrl(
                                buildProductOrderWaMessage(
                                  prod,
                                  meta.sku,
                                  copy,
                                  locale
                                )
                              );
                              return (
                                <ProductCard
                                  key={prod.id}
                                  prod={prod}
                                  index={idx}
                                  meta={meta}
                                  waHref={waHref}
                                  machineLabel={copy.machineLabel}
                                  orderNowBtn={copy.orderNowBtn}
                                  onOpenDetail={setDrawerProductId}
                                />
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                );
              })}
            </div>
          )}
        </div>
      </main>

      <SiteFooter />

      {drawerProduct && drawerMeta && drawerCompanyGroup && (
        <ProductDetailModal
          product={drawerProduct}
          meta={drawerMeta}
          companyGroup={drawerCompanyGroup}
          copy={copy}
          locale={locale}
          index={drawerIndex}
          total={orderedVisibleProducts.length}
          closeAriaPrefix={t.closeAriaPrefix}
          prevBtn={t.prevBtn}
          nextBtn={t.nextBtn}
          requestQuoteBtn={extra.requestQuoteBtn}
          whatsappBtn={extra.whatsappBtn}
          onClose={() => setDrawerProductId(null)}
          onPrev={() => {
            const prev =
              orderedVisibleProducts[
                (drawerIndex - 1 + orderedVisibleProducts.length) %
                  orderedVisibleProducts.length
              ];
            if (prev) setDrawerProductId(prev.id);
          }}
          onNext={() => {
            const next =
              orderedVisibleProducts[
                (drawerIndex + 1) % orderedVisibleProducts.length
              ];
            if (next) setDrawerProductId(next.id);
          }}
        />
      )}
    </div>
  );
}
