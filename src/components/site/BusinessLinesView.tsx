"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, Calendar, CheckCircle2, MapPin } from "lucide-react";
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

  const visibleSubsidiaries =
    activeTab === "Semua"
      ? data.subsidiaries
      : data.subsidiaries.filter((s) => s.category === activeTab);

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
        {visibleSubsidiaries.map((sub) => (
          <article
            key={sub.id}
            id={sub.id}
            className="bg-white rounded-3xl border border-[#EAE4D7] shadow-[0_6px_28px_rgba(15,52,96,0.04)] p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-7 items-start scroll-mt-24"
          >
            <div className="lg:col-span-4 space-y-4">
              <div className="rounded-2xl overflow-hidden bg-[#EFF6FF] aspect-[4/3]">
                <img
                  src={sub.photo}
                  alt={sub.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="rounded-2xl bg-[#FBF9F5] border border-[#EAE4D7] p-4 flex items-center gap-3">
                <img
                  src={sub.logo}
                  alt={`Logo ${sub.shortName}`}
                  className="h-11 w-14 object-contain bg-white rounded-lg p-1 border border-[#EAE4D7] shrink-0"
                />
                <div className="text-xs">
                  <div className="inline-flex items-center gap-1 font-semibold text-[#0F3460]">
                    <Calendar className="h-3 w-3 text-[#2563EB]" />
                    {t.foundedPrefix} {sub.established}
                  </div>
                  <div className="inline-flex items-center gap-1 text-slate-500 mt-0.5">
                    <MapPin className="h-3 w-3 text-[#2563EB] shrink-0" />
                    {sub.location}
                  </div>
                </div>
              </div>

              <ul className="space-y-1.5">
                {sub.highlights.map((h) => (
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

            <div className="lg:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-[#EFF6FF] text-[#2563EB] px-3 py-1 text-xs font-medium">
                  {sub.categoryLabel} · {sub.shortName}
                </span>
                <span className="text-xs text-slate-500">{sub.tagline}</span>
              </div>

              <h2 className="font-serif text-2xl sm:text-3xl text-[#0F3460]">
                {sub.name}
              </h2>

              <div className="space-y-3 text-sm text-slate-600 leading-relaxed text-justify">
                {sub.fullParagraphs.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>

              {sub.productList && sub.productList.length > 0 && (
                <div className="pt-3 border-t border-[#F0EAE0] space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="text-xs font-semibold text-[#0F3460]">
                      {t.productsTitle} ({sub.productList.length})
                    </div>
                    {sub.category === "Manufaktur Plastik" && (
                      <Link
                        href={`/produk?entitas=${encodeURIComponent(sub.name)}`}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] hover:text-[#0F3460] transition"
                      >
                        <span>{extra.viewEntityProducts}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {sub.productList.map((item) => (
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
        ))}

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
