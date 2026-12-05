"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  RotateCcw,
  Search,
  X,
  ZoomIn,
} from "lucide-react";
import { buildWhatsAppUrl } from "@/config/siteConfig";
import { GalleryProductCategory } from "@/data/asiaGroupData";
import { useLanguage } from "@/i18n/LanguageContext";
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

export function ProductsPageView() {
  const { locale } = useLanguage();
  const t = UI_TRANSLATIONS[locale].products;
  const extra = EXTRA_FEATURE_TEXTS[locale].productsExtra;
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
  const [lightboxItemId, setLightboxItemId] = useState<string | null>(null);

  useEffect(() => {
    if (!lightboxItemId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxItemId(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxItemId]);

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

  const lightboxItem = lightboxItemId
    ? (data.galleryProducts.find((p) => p.id === lightboxItemId) ?? null)
    : null;

  const activeCategoryMeta = t.categories.find((c) => c.key === activeCategory);
  const hasActiveFilters =
    activeCategory !== "Semua" ||
    activeMaterial !== "Semua" ||
    activeEntity !== "Semua" ||
    query.trim().length > 0;

  return (
    <div className="min-h-screen bg-[#FBF9F5] text-[#0F3460] flex flex-col">
      <div className="bg-gradient-to-b from-[#EFF6FF] via-[#F5F9FF] to-[#FBF9F5]">
        <SiteHeader />

        <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 sm:pt-16 pb-8 sm:pb-10 text-center space-y-5">
          <span className="inline-flex rounded-full bg-white border border-[#DBEAFE] text-[#2563EB] px-4 py-1.5 text-xs font-medium shadow-xs">
            {t.badgePrefix} {data.galleryProducts.length} {t.badgeSuffix}
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#0F3460]">
            {t.h1}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            {t.subtitle}
          </p>

          <div className="relative max-w-md mx-auto">
            <Search className="h-4 w-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white border border-[#EAE4D7] text-sm focus:outline-none focus:border-[#2563EB]"
            />
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2 pt-1">
            {t.categories.map((category) => {
              const count =
                category.key === "Semua"
                  ? data.galleryProducts.length
                  : data.galleryProducts.filter(
                      (p) => p.category === category.key
                    ).length;
              return (
                <button
                  key={category.key}
                  type="button"
                  onClick={() => setActiveCategory(category.key)}
                  className={`px-4 py-1.5 rounded-full text-xs font-medium transition cursor-pointer ${
                    activeCategory === category.key
                      ? "bg-[#2563EB] text-white shadow-xs"
                      : "bg-white border border-[#EAE4D7] text-slate-600 hover:border-[#93C5FD]"
                  }`}
                >
                  {category.label} ({count})
                </button>
              );
            })}
          </div>

          {/* Material & Entity Sub-Filters */}
          <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 pt-2 text-xs">
            <div className="flex flex-wrap items-center justify-center gap-1.5">
              <span className="font-semibold text-[#0F3460] mr-1">
                {extra.materialFilterLabel}
              </span>
              {MATERIAL_FILTERS.map((mat) => (
                <button
                  key={mat}
                  type="button"
                  onClick={() => handleMaterialChange(mat)}
                  className={`px-3 py-1 rounded-full text-[11px] font-medium transition cursor-pointer ${
                    activeMaterial === mat
                      ? "bg-[#0F3460] text-white"
                      : "bg-white/90 border border-[#DCE6F2] text-slate-600 hover:border-[#2563EB]"
                  }`}
                >
                  {mat === "Semua" ? extra.allMaterials : mat}
                </button>
              ))}
            </div>

            <span className="hidden sm:inline text-slate-300">|</span>

            <div className="flex flex-wrap items-center justify-center gap-1.5">
              <span className="font-semibold text-[#0F3460] mr-1">
                {extra.entityFilterLabel}
              </span>
              {ENTITY_FILTERS.map((ent) => (
                <button
                  key={ent}
                  type="button"
                  onClick={() => handleEntityChange(ent)}
                  className={`px-3 py-1 rounded-full text-[11px] font-medium transition cursor-pointer ${
                    activeEntity === ent
                      ? "bg-[#0F3460] text-white"
                      : "bg-white/90 border border-[#DCE6F2] text-slate-600 hover:border-[#2563EB]"
                  }`}
                >
                  {ent === "Semua" ? extra.allEntities : ent}
                </button>
              ))}
            </div>
          </div>
        </section>
      </div>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        {activeCategoryMeta && (
          <div className="rounded-2xl bg-white border border-[#EAE4D7] px-5 py-3.5 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-slate-600">
              <strong className="text-[#0F3460]">
                {activeCategoryMeta.label}:
              </strong>{" "}
              {activeCategoryMeta.description}
            </span>
            <div className="flex items-center gap-3">
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="inline-flex items-center gap-1 text-slate-500 hover:text-[#2563EB] cursor-pointer"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>{extra.clearFilters}</span>
                </button>
              )}
              <span className="font-semibold text-[#2563EB]">
                {t.showingPrefix} {filteredProducts.length} {t.showingSuffix}
              </span>
            </div>
          </div>
        )}

        {filteredProducts.length === 0 ? (
          <div className="bg-white rounded-3xl border border-[#EAE4D7] p-12 text-center space-y-3 text-sm text-slate-500">
            <p>
              {t.emptyPrefix} {query ? <>&ldquo;{query}&rdquo;</> : ""}
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#EFF6FF] text-[#0F3460] px-4 py-2 text-xs font-semibold hover:bg-[#DBEAFE] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                {extra.clearFilters}
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
            {filteredProducts.map((prod) => (
              <figure
                key={prod.id}
                onClick={() => setLightboxItemId(prod.id)}
                className="bg-white rounded-3xl border border-[#EAE4D7] p-3 hover:border-[#93C5FD] hover:shadow-md transition cursor-pointer flex flex-col justify-between group"
              >
                <div>
                  <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-[#FBF9F5]">
                    <img
                      src={prod.image}
                      alt={prod.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                    <span className="absolute top-2.5 left-2.5 rounded-full bg-white/95 px-2.5 py-0.5 text-[10px] font-semibold text-[#0F3460] shadow-xs">
                      {prod.material}
                    </span>
                    <span className="absolute bottom-2.5 right-2.5 h-7 w-7 rounded-full bg-[#0F3460]/85 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition shadow">
                      <ZoomIn className="h-3.5 w-3.5" />
                    </span>
                  </div>
                  <figcaption className="p-2.5 pt-3">
                    <span className="text-[10px] font-semibold text-[#2563EB]">
                      {prod.categoryLabel}
                    </span>
                    <h3 className="font-serif text-base text-[#0F3460] mt-0.5">
                      {prod.name}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      {prod.description}
                    </p>
                  </figcaption>
                </div>

                <div className="px-2.5 pb-1 pt-2.5 border-t border-[#F0EAE0] flex items-center justify-between gap-2">
                  <span className="text-[10px] text-slate-400 truncate">
                    {prod.entity}
                  </span>
                  <Link
                    href={`/hubungi-kami?produk=${encodeURIComponent(
                      prod.name
                    )}&divisi=${encodeURIComponent("Plastic Manufacture")}`}
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1 rounded-full bg-[#EFF6FF] hover:bg-[#2563EB] text-[#2563EB] hover:text-white px-2.5 py-1 text-[10px] font-semibold transition shrink-0"
                  >
                    <span>{extra.requestQuoteBtn}</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </Link>
                </div>
              </figure>
            ))}
          </div>
        )}
      </main>

      <SiteFooter />

      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.name}
          onClick={() => setLightboxItemId(null)}
          className="fixed inset-0 z-50 bg-[#0F3460]/80 backdrop-blur-sm flex items-center justify-center p-2.5 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative bg-white max-w-4xl w-full max-h-[92vh] flex flex-col rounded-3xl border border-[#DCE6F2] shadow-2xl overflow-hidden"
          >
            <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-[#EAE4D7] bg-[#FBF9F5]">
              <div className="min-w-0">
                <div className="text-xs font-medium text-[#2563EB]">
                  {lightboxItem.categoryLabel} · {lightboxItem.material}
                </div>
                <h3 className="font-serif text-lg sm:text-xl text-[#0F3460] truncate">
                  {lightboxItem.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxItemId(null)}
                aria-label={`${t.closeAriaPrefix} ${lightboxItem.name}`}
                className="p-2 rounded-full border border-[#DCE6F2] bg-white text-[#0F3460] hover:bg-[#EFF6FF] transition cursor-pointer shrink-0"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative flex-1 overflow-auto bg-[#F4F7FB] flex items-center justify-center p-5">
              <img
                src={lightboxItem.image}
                alt={lightboxItem.name}
                className="max-h-[62vh] w-auto max-w-full object-contain rounded-xl shadow-sm bg-white"
              />
            </div>

            <div className="px-6 py-4 border-t border-[#EAE4D7] bg-white space-y-3 text-xs text-slate-600">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <p className="text-slate-700">{lightboxItem.description}</p>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    {t.producedBy} <strong>{lightboxItem.entity}</strong>
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      const idx = filteredProducts.findIndex(
                        (p) => p.id === lightboxItem.id
                      );
                      const prev =
                        filteredProducts[
                          (idx - 1 + filteredProducts.length) %
                            filteredProducts.length
                        ];
                      if (prev) setLightboxItemId(prev.id);
                    }}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-[#DCE6F2] hover:bg-[#EFF6FF] text-[#0F3460] font-medium cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    {t.prevBtn}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const idx = filteredProducts.findIndex(
                        (p) => p.id === lightboxItem.id
                      );
                      const next =
                        filteredProducts[(idx + 1) % filteredProducts.length];
                      if (next) setLightboxItemId(next.id);
                    }}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-[#DCE6F2] hover:bg-[#EFF6FF] text-[#0F3460] font-medium cursor-pointer"
                  >
                    {t.nextBtn}
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Dual-Channel Product Quote Actions */}
              <div className="pt-3 border-t border-[#F0EAE0] flex flex-wrap items-center gap-2.5">
                <Link
                  href={`/hubungi-kami?produk=${encodeURIComponent(
                    lightboxItem.name
                  )}&divisi=${encodeURIComponent("Plastic Manufacture")}`}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#0F3460] hover:bg-[#2563EB] text-white px-4 py-2 text-xs font-semibold transition"
                >
                  <span>{extra.requestQuoteBtn}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
                <a
                  href={buildWhatsAppUrl(
                    `${extra.waPrefillPrefix} ${lightboxItem.name} (${lightboxItem.material}, ${lightboxItem.entity}).`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#128C7E] hover:bg-[#0F766E] text-white px-4 py-2 text-xs font-semibold transition"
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
