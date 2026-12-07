"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  MapPin,
} from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import { getLocalizedAsiaGroupData } from "@/i18n/localizedData";
import { UI_TRANSLATIONS } from "@/i18n/uiTranslations";
import { EXTRA_FEATURE_TEXTS } from "@/i18n/extraFeatureTranslations";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";

type CategoryName = "Manufaktur Plastik" | "Daur Ulang" | "Perusahaan Dagang";
type TabFilter = "Semua" | CategoryName;

const SLUG_TO_CATEGORY: Record<string, TabFilter> = {
  semua: "Semua",
  manufaktur: "Manufaktur Plastik",
  "daur-ulang": "Daur Ulang",
  "perusahaan-dagang": "Perusahaan Dagang",
};

const CATEGORY_TO_SLUG: Record<TabFilter, string> = {
  Semua: "semua",
  "Manufaktur Plastik": "manufaktur",
  "Daur Ulang": "daur-ulang",
  "Perusahaan Dagang": "perusahaan-dagang",
};

export function BusinessLinesView() {
  const { locale } = useLanguage();
  const t = UI_TRANSLATIONS[locale].businessLines;
  const extra = EXTRA_FEATURE_TEXTS[locale].businessExtra;
  const data = getLocalizedAsiaGroupData(locale);

  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const slug = searchParams.get("pilar") ?? "";
  const activeTab: TabFilter = SLUG_TO_CATEGORY[slug] ?? "Semua";

  const visibleSubsidiaries =
    activeTab === "Semua"
      ? data.subsidiaries
      : data.subsidiaries.filter((s) => s.category === activeTab);

  const [selectedId, setSelectedId] = useState<string>(
    () => data.subsidiaries[0]?.id ?? "cv-asia"
  );
  const deckRef = useRef<HTMLDivElement | null>(null);

  // Sync URL hash (e.g. /lini-bisnis#pt-asia-pramulia) to active spotlight
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace(/^#/, "");
      if (hash && data.subsidiaries.some((s) => s.id === hash)) {
        setSelectedId(hash);
      }
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, [data.subsidiaries]);

  const activeSub =
    visibleSubsidiaries.find((s) => s.id === selectedId) ??
    visibleSubsidiaries[0];

  const handleSelectTab = (tab: TabFilter) => {
    const params = new URLSearchParams(searchParams.toString());
    if (tab === "Semua") {
      params.delete("pilar");
    } else {
      params.set("pilar", CATEGORY_TO_SLUG[tab]);
    }
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const handleSelectEntity = (id: string) => {
    setSelectedId(id);
  };

  const scrollDeck = (direction: "left" | "right") => {
    if (!deckRef.current) return;
    const offset = direction === "left" ? -260 : 260;
    deckRef.current.scrollBy({ left: offset, behavior: "smooth" });
  };

  const achievementsHeading =
    locale === "zh"
      ? "核心成就与里程碑"
      : locale === "en"
      ? "Key Achievements"
      : "Pencapaian Utama";

  const estPrefix =
    locale === "zh" ? "创立" : locale === "en" ? "Est." : "Est.";

  const deckAriaPrev =
    locale === "zh"
      ? "向左滚动企业列表"
      : locale === "en"
      ? "Scroll subsidiaries left"
      : "Geser daftar entitas ke kiri";

  const deckAriaNext =
    locale === "zh"
      ? "向右滚动企业列表"
      : locale === "en"
      ? "Scroll subsidiaries right"
      : "Geser daftar entitas ke kanan";

  return (
    <div className="min-h-screen bg-[#FBF9F5] text-[#0F3460] flex flex-col">
      <div className="bg-gradient-to-b from-[#EFF6FF] via-[#F5F9FF] to-[#FBF9F5]">
        <SiteHeader />

        <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 sm:pt-16 pb-8 sm:pb-10 text-center space-y-5">
          <span className="inline-flex rounded-full bg-white border border-[#DBEAFE] text-[#2563EB] px-4 py-1.5 text-xs font-medium shadow-xs">
            {t.badge}
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#0F3460]">
            {t.h1}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            {t.subtitle}
          </p>

          <div className="flex flex-wrap justify-center gap-2 pt-2">
            {t.tabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => handleSelectTab(tab.key)}
                className={`px-4 py-2 rounded-full text-xs font-medium transition cursor-pointer ${
                  activeTab === tab.key
                    ? "bg-[#2563EB] text-white shadow-xs"
                    : "bg-white border border-[#EAE4D7] text-slate-600 hover:border-[#93C5FD]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </section>
      </div>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        {/* Carousel Entity Switcher Deck */}
        {visibleSubsidiaries.length > 0 && activeSub && (
          <div className="space-y-5">
            <div className="relative flex items-center gap-2">
              {visibleSubsidiaries.length > 3 && (
                <button
                  type="button"
                  onClick={() => scrollDeck("left")}
                  aria-label={deckAriaPrev}
                  className="hidden md:flex h-9 w-9 rounded-full bg-white border border-[#EAE4D7] hover:border-[#2563EB] text-[#0F3460] items-center justify-center shadow-xs transition shrink-0 cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
              )}

              <div
                ref={deckRef}
                className="flex-1 flex gap-3 overflow-x-auto pb-2 snap-x scroll-smooth"
              >
                {visibleSubsidiaries.map((sub) => {
                  const isSelected = sub.id === activeSub.id;
                  return (
                    <button
                      key={sub.id}
                      type="button"
                      onClick={() => handleSelectEntity(sub.id)}
                      className={`snap-start shrink-0 w-52 sm:w-56 text-left rounded-2xl p-2.5 border transition cursor-pointer flex items-center gap-3 ${
                        isSelected
                          ? "bg-[#2563EB] text-white border-[#2563EB] shadow-md"
                          : "bg-white border-[#EAE4D7] text-[#0F3460] hover:border-[#93C5FD]"
                      }`}
                    >
                      <img
                        src={sub.logo}
                        alt={`Logo ${sub.shortName}`}
                        className="h-10 w-12 object-contain bg-white rounded-xl p-1 shrink-0 border border-slate-100"
                      />
                      <div className="min-w-0">
                        <div className="text-xs font-bold truncate">
                          {sub.shortName}
                        </div>
                        <div
                          className={`text-[10px] truncate mt-0.5 ${
                            isSelected ? "text-blue-100" : "text-slate-500"
                          }`}
                        >
                          {t.foundedPrefix} {sub.established} · {sub.categoryLabel}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {visibleSubsidiaries.length > 3 && (
                <button
                  type="button"
                  onClick={() => scrollDeck("right")}
                  aria-label={deckAriaNext}
                  className="hidden md:flex h-9 w-9 rounded-full bg-white border border-[#EAE4D7] hover:border-[#2563EB] text-[#0F3460] items-center justify-center shadow-xs transition shrink-0 cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* Unified Proportional Spotlight Stage */}
            <article
              id={activeSub.id}
              className="bg-white rounded-3xl border border-[#EAE4D7] shadow-[0_8px_32px_rgba(15,52,96,0.05)] p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-7 items-start scroll-mt-24"
            >
              <div className="lg:col-span-5 space-y-4">
                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-[#EFF6FF]">
                  <img
                    src={activeSub.photo}
                    alt={activeSub.name}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-white/95 text-[#0F3460] px-3 py-1 text-[11px] font-semibold shadow-xs">
                    {activeSub.categoryLabel}
                  </span>
                </div>

                <div className="rounded-2xl bg-[#FBF9F5] border border-[#EAE4D7] p-4 space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#0F3460]">
                    <span className="truncate">{achievementsHeading}</span>
                    <span className="text-[#2563EB] shrink-0">
                      {estPrefix} {activeSub.established}
                    </span>
                  </div>
                  <ul className="space-y-2 pt-1">
                    {activeSub.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2 text-xs text-slate-600"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#2563EB] shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-start gap-3.5 sm:gap-4 min-w-0">
                    <img
                      src={activeSub.logo}
                      alt={`Logo ${activeSub.shortName}`}
                      className="h-12 w-16 sm:h-14 sm:w-[72px] object-contain bg-[#FBF9F5] rounded-2xl p-1.5 border border-[#EAE4D7] shadow-xs shrink-0 mt-0.5"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[#2563EB]">
                        {activeSub.tagline}
                      </p>
                      <h2 className="font-serif text-2xl sm:text-3xl text-[#0F3460] mt-0.5">
                        {activeSub.name}
                      </h2>
                      <div className="flex items-start gap-1.5 text-xs text-slate-500 mt-1.5">
                        <MapPin className="h-3.5 w-3.5 text-[#2563EB] shrink-0 mt-0.5" />
                        <span>{activeSub.location}</span>
                      </div>
                    </div>
                  </div>

                  {activeSub.category === "Manufaktur Plastik" && (
                    <Link
                      href={`/produk?entitas=${encodeURIComponent(activeSub.name)}`}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#0F3460] hover:bg-[#2563EB] text-white px-4 py-2 text-xs font-semibold transition shrink-0"
                    >
                      <span>{extra.viewEntityProducts}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  )}
                </div>

                <div className="space-y-3 text-sm text-slate-600 leading-relaxed text-justify pt-3 border-t border-[#F0EAE0]">
                  {activeSub.fullParagraphs.map((para) => (
                    <p key={para}>{para}</p>
                  ))}
                </div>

                {activeSub.productList && activeSub.productList.length > 0 && (
                  <div className="pt-3 border-t border-[#F0EAE0] space-y-2.5">
                    <div className="text-xs font-semibold text-[#0F3460]">
                      {t.productsTitle} ({activeSub.productList.length})
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {activeSub.productList.map((item) => (
                        <span
                          key={item}
                          className="rounded-full bg-[#EFF6FF] text-[#0F3460] px-3 py-1 text-xs"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </article>
          </div>
        )}

        <div className="rounded-3xl bg-[#EFF6FF]/70 border border-[#DCE6F2] p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="font-serif text-xl text-[#0F3460]">
              {t.ctaTitle}
            </div>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              {t.ctaDescPrefix} {data.galleryProducts.length} {t.ctaDescSuffix}
            </p>
          </div>
          <Link
            href="/produk"
            className="inline-flex items-center gap-2 rounded-full bg-[#0F3460] text-white px-5 py-2.5 text-xs font-semibold hover:bg-[#2563EB] transition shrink-0"
          >
            {t.ctaBtn} <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
