"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Globe,
  MapPin,
} from "lucide-react";
import { useLanguage, type Locale } from "@/i18n/LanguageContext";
import { getLocalizedAsiaGroupData } from "@/i18n/localizedData";
import { UI_TRANSLATIONS } from "@/i18n/uiTranslations";
import { EXTRA_FEATURE_TEXTS } from "@/i18n/extraFeatureTranslations";
import {
  ENTITY_PHOTO_GALLERIES,
  type EntityGallerySlide,
} from "@/data/entityPhotoGalleries";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { ScrollReveal } from "./ScrollReveal";

interface EntityPhotoCarouselProps {
  slides: EntityGallerySlide[];
  entityName: string;
  badgeText: string;
  locale: Locale;
}

function EntityPhotoCarousel({
  slides,
  entityName,
  badgeText,
  locale,
}: EntityPhotoCarouselProps) {
  const count = slides.length;
  const hasLoop = count > 1;
  // Extended track: [clone of last, ...slides, clone of first] for seamless infinite forward/backward wrap
  const trackSlides = hasLoop
    ? [slides[count - 1], ...slides, slides[0]]
    : slides;

  const [carousel, setCarousel] = useState<{
    trackIdx: number;
    animate: boolean;
  }>({ trackIdx: hasLoop ? 1 : 0, animate: true });
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  // Automatic seamless forward loop (1 -> 2 -> 3 -> 4 -> 5 -> 1...) every 3.5s
  useEffect(() => {
    if (!hasLoop || isPaused) return;
    const timer = window.setInterval(() => {
      if (document.hidden) return;
      setCarousel((prev) => {
        if (prev.trackIdx >= count + 1) {
          return { trackIdx: 1, animate: false };
        }
        return { trackIdx: prev.trackIdx + 1, animate: true };
      });
    }, 3500);
    return () => window.clearInterval(timer);
  }, [count, hasLoop, isPaused]);

  const goPrev = () => {
    if (!hasLoop) return;
    setCarousel((prev) => {
      if (prev.trackIdx <= 0) return prev;
      return { trackIdx: prev.trackIdx - 1, animate: true };
    });
  };

  const goNext = () => {
    if (!hasLoop) return;
    setCarousel((prev) => {
      if (prev.trackIdx >= count + 1) return prev;
      return { trackIdx: prev.trackIdx + 1, animate: true };
    });
  };

  const handleTransitionEnd = (e: React.TransitionEvent<HTMLDivElement>) => {
    if (!hasLoop || e.propertyName !== "transform") return;
    setCarousel((prev) => {
      if (prev.trackIdx === count + 1) {
        return { trackIdx: 1, animate: false };
      }
      if (prev.trackIdx === 0) {
        return { trackIdx: count, animate: false };
      }
      return prev;
    });
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
    setIsPaused(true);
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current !== null) {
      const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
      const delta = endX - touchStartX.current;
      if (Math.abs(delta) >= 40) {
        if (delta < 0) goNext();
        else goPrev();
      }
      touchStartX.current = null;
    }
    setIsPaused(false);
  };

  const realIndex = hasLoop
    ? (((carousel.trackIdx - 1) % count) + count) % count
    : 0;
  const activeSlide = slides[realIndex] ?? slides[0];
  const prevAria =
    locale === "zh"
      ? "上一张照片"
      : locale === "en"
      ? "Previous photo"
      : "Foto sebelumnya";
  const nextAria =
    locale === "zh"
      ? "下一张照片"
      : locale === "en"
      ? "Next photo"
      : "Foto berikutnya";

  return (
    <div
      className="w-full max-w-2xl mx-auto"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-[#EFF6FF] border border-[#EAE4D7] shadow-xs group select-none">
        {/* Seamless Infinite Horizontal Sliding Track */}
        <div
          onTransitionEnd={handleTransitionEnd}
          className={`flex h-full w-full ${
            carousel.animate
              ? "transition-transform duration-700 ease-in-out"
              : "transition-none"
          }`}
          style={{ transform: `translateX(-${carousel.trackIdx * 100}%)` }}
        >
          {trackSlides.map((slide, idx) => (
            <div
              key={`${slide.src}-${idx}`}
              className="w-full h-full shrink-0 relative bg-white"
            >
              <img
                src={slide.src}
                alt={`${entityName} - ${slide.caption[locale]}`}
                draggable={false}
                className={
                  slide.fit === "contain"
                    ? "w-full h-full object-contain bg-white p-3 sm:p-5"
                    : `w-full h-full object-cover ${
                        slide.position === "top"
                          ? "object-top"
                          : "object-center"
                      }`
                }
              />
            </div>
          ))}
        </div>

        {/* Top Left Category & Founded Badge */}
        <span className="absolute top-3 left-3 z-10 rounded-full bg-white/95 backdrop-blur-xs text-[#0F3460] px-3 py-1 text-[11px] font-semibold shadow-xs border border-white/60">
          {badgeText}
        </span>

        {/* Left & Right Manual Controls */}
        {slides.length > 1 && (
          <>
            <button
              type="button"
              onClick={goPrev}
              aria-label={prevAria}
              className="absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 z-10 h-8 w-8 sm:h-9 sm:w-9 rounded-full bg-white/90 hover:bg-white text-[#0F3460] shadow-md flex items-center justify-center transition opacity-90 sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100 cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label={nextAria}
              className="absolute right-2.5 sm:right-3 top-1/2 -translate-y-1/2 z-10 h-8 w-8 sm:h-9 sm:w-9 rounded-full bg-white/90 hover:bg-white text-[#0F3460] shadow-md flex items-center justify-center transition opacity-90 sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100 cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </>
        )}

        {/* Bottom Caption */}
        {activeSlide && (
          <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-[#0B1D36]/85 via-[#0B1D36]/45 to-transparent px-3.5 sm:px-4 pt-8 pb-3">
            <p className="text-[11px] sm:text-xs font-medium text-white/95 line-clamp-1 drop-shadow-xs">
              {activeSlide.caption[locale]}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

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

const ENTITY_OFFICIAL_WEBSITES: Record<string, { url: string; label: string }> =
  {
    "cv-asia": {
      url: "https://asiaplastik.com/home",
      label: "asiaplastik.com",
    },
    "pt-asia-plastik": {
      url: "https://asiaplastik.com/home",
      label: "asiaplastik.com",
    },
    "pt-asia-pramulia": {
      url: "https://asiapramulia.com/id/",
      label: "asiapramulia.com",
    },
    "pt-bioplast-unggul": {
      url: "https://bioplast.co.id/",
      label: "bioplast.co.id",
    },
    "pt-yoewono-jaya-mandiri": {
      url: "https://yjmmachine.com/",
      label: "yjmmachine.com",
    },
    "pt-jaya-inovatif-masindo": {
      url: "https://www.jayainovatifmasindo.com/",
      label: "jayainovatifmasindo.com",
    },
    "pt-sinergi-abadi-plastik": {
      url: "https://siaplast.id/",
      label: "siaplast.id",
    },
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

  // Sync URL hash (e.g. /lini-bisnis#pt-asia-pramulia) to active spotlight on mount & hashchange
  useEffect(() => {
    const validIds = new Set(
      getLocalizedAsiaGroupData("id").subsidiaries.map((s) => s.id)
    );
    const syncFromHash = () => {
      const hash = window.location.hash.replace(/^#/, "");
      if (hash && validIds.has(hash)) {
        setSelectedId(hash);
      }
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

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
    if (typeof window !== "undefined") {
      const nextUrl = `${window.location.pathname}${window.location.search}#${id}`;
      window.history.replaceState(null, "", nextUrl);
    }
  };

  const scrollDeck = (direction: "left" | "right") => {
    if (!deckRef.current) return;
    const offset = direction === "left" ? -260 : 260;
    deckRef.current.scrollBy({ left: offset, behavior: "smooth" });
  };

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

  const visitWebsiteLabel =
    locale === "zh"
      ? "访问官方网站"
      : locale === "en"
      ? "Visit Website"
      : "Kunjungi Website";

  const officialWebsite = activeSub
    ? ENTITY_OFFICIAL_WEBSITES[activeSub.id]
    : undefined;
  const hasProductsCta = activeSub?.category === "Manufaktur Plastik";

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
            <ScrollReveal variant="fade-up" className="relative flex items-center gap-2">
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
            </ScrollReveal>

            {/* Unified Proportional Spotlight Stage */}
            <ScrollReveal variant="zoom-in">
              <article
                id={activeSub.id}
                className="bg-white rounded-3xl border border-[#EAE4D7] shadow-[0_8px_32px_rgba(15,52,96,0.05)] p-5 sm:p-8 space-y-6 scroll-mt-24"
              >
              {/* Top Company Identity Header + View Entity Products CTA */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#F0EAE0]">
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

                <div className="flex flex-wrap sm:flex-col items-stretch sm:items-end gap-2 shrink-0 self-start sm:self-center">
                  {hasProductsCta && (
                    <Link
                      href={`/produk?entitas=${encodeURIComponent(activeSub.name)}`}
                      className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#0F3460] hover:bg-[#2563EB] text-white px-4 py-2 text-xs font-semibold transition sm:min-w-[186px]"
                    >
                      <span>{extra.viewEntityProducts}</span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                    </Link>
                  )}

                  {officialWebsite && (
                    <a
                      href={officialWebsite.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={officialWebsite.label}
                      className={`inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition sm:min-w-[186px] ${
                        hasProductsCta
                          ? "bg-[#FBF9F5] hover:bg-[#EFF6FF] border border-[#DCE6F2] hover:border-[#2563EB] text-[#0F3460] hover:text-[#2563EB]"
                          : "bg-[#0F3460] hover:bg-[#2563EB] text-white"
                      }`}
                    >
                      <Globe className="h-3.5 w-3.5 shrink-0" />
                      <span>{visitWebsiteLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                    </a>
                  )}
                </div>
              </div>

              {/* Auto-Swapping 5-Photo Entity Facility & Team Carousel */}
              <EntityPhotoCarousel
                key={activeSub.id}
                slides={
                  ENTITY_PHOTO_GALLERIES[activeSub.id] ?? [
                    {
                      src: activeSub.photo,
                      caption: {
                        id: activeSub.name,
                        en: activeSub.name,
                        zh: activeSub.name,
                      },
                      fit: "cover",
                      position: "center",
                    },
                  ]
                }
                entityName={activeSub.name}
                badgeText={`${activeSub.categoryLabel} · ${t.foundedPrefix} ${activeSub.established}`}
                locale={locale}
              />

              {/* Description & Product List Directly Below Photo */}
              <div className="space-y-5">
                <div className="md:columns-2 gap-8 space-y-3 text-sm text-slate-600 leading-relaxed text-justify">
                  {activeSub.fullParagraphs.map((para) => (
                    <p key={para} className="break-inside-avoid">
                      {para}
                    </p>
                  ))}
                </div>

                {activeSub.productList && activeSub.productList.length > 0 && (
                  <div className="pt-4 border-t border-[#F0EAE0] space-y-2.5">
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
            </ScrollReveal>
          </div>
        )}

        <ScrollReveal variant="fade-up">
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
        </ScrollReveal>
      </main>

      <SiteFooter />
    </div>
  );
}
