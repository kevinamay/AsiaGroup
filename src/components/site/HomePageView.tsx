"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, Globe2 } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import { getLocalizedAsiaGroupData } from "@/i18n/localizedData";
import { UI_TRANSLATIONS } from "@/i18n/uiTranslations";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { CustomerMarquee } from "./CustomerMarquee";
import { CertificationShowcase } from "./CertificationShowcase";
import { HeroFacilityCarousel } from "./HeroFacilityCarousel";
import { AnimatedCounter } from "./AnimatedCounter";
import { FootprintMapSection } from "./FootprintMapSection";
import { MaterialFaqSection } from "./MaterialFaqSection";
import { ScrollReveal } from "./ScrollReveal";

export function HomePageView() {
  const { locale } = useLanguage();
  const t = UI_TRANSLATIONS[locale].home;
  const data = getLocalizedAsiaGroupData(locale);
  const exportCountries = data.brand.exportMarkets.slice(1);

  return (
    <div className="min-h-screen bg-[#FBF9F5] text-[#0F3460] flex flex-col">
      {/* Top Soft Ice-Blue Gradient Wash wrapping Header & Centered Hero */}
      <div className="bg-gradient-to-b from-[#EFF6FF] via-[#F5F9FF] to-[#FBF9F5]">
        <SiteHeader />

        <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 sm:pt-16 pb-10 sm:pb-12 text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white border border-[#DBEAFE] text-[#2563EB] px-3.5 sm:px-4 py-1.5 text-[11px] sm:text-xs font-medium shadow-xs">
            {t.heroBadge}
          </span>

          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-[#0F3460] mt-5 sm:mt-6 leading-[1.1] max-w-4xl mx-auto">
            {data.brand.name}
            <span className="block font-sans font-light text-slate-600 text-lg sm:text-2xl lg:text-3xl mt-2.5 sm:mt-3">
              {data.brand.tagline}
            </span>
          </h1>

          <p className="mt-4 sm:mt-5 text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            {t.heroDescPrefix} {data.brand.foundedYear}
            {t.heroDescMid1}{" "}
            <strong className="text-[#0F3460]">{t.heroDescTech1}</strong>{" "}
            {t.heroDescAnd}{" "}
            <strong className="text-[#0F3460]">{t.heroDescTech2}</strong>
            {t.heroDescSuffix}
          </p>

          <div className="mt-7 sm:mt-8 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            <Link
              href="/lini-bisnis"
              className="w-full sm:w-auto rounded-full bg-[#0F3460] text-white px-6 sm:px-7 py-3 text-xs sm:text-sm font-medium hover:bg-[#2563EB] transition shadow-sm"
            >
              {t.explorePillarsBtn}
            </Link>
            <Link
              href="/produk"
              className="rounded-full bg-white border border-[#DCE6F2] text-[#0F3460] px-5 sm:px-7 py-2.5 sm:py-3 text-xs sm:text-sm font-medium hover:bg-[#EFF6FF] transition"
            >
              {t.productGalleryBtn}
            </Link>
            <Link
              href="/company-profile"
              className="rounded-full bg-[#EFF6FF] border border-[#DBEAFE] text-[#2563EB] px-5 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-medium hover:bg-[#DBEAFE]/70 transition"
            >
              {locale === "zh" ? "企业宣传册 (PDF)" : "Company Profile PDF"}
            </Link>
          </div>

          {/* Wide Rounded Showcase + Floating Frosted Stats Card */}
          <ScrollReveal variant="zoom-in" className="mt-9 sm:mt-12 relative md:pb-12">
            <HeroFacilityCarousel />

            <div className="md:absolute md:bottom-0 md:left-1/2 md:-translate-x-1/2 mt-4 md:mt-0 w-full md:w-[92%] max-w-4xl rounded-2xl bg-white/95 backdrop-blur-md border border-[#DCE6F2] shadow-lg p-4 sm:p-5 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
              <div className="text-center">
                <div className="font-serif text-2xl sm:text-3xl text-[#0F3460]">
                  <AnimatedCounter target={data.brand.foundedYear} />
                </div>
                <div className="text-xs text-slate-500 mt-0.5">
                  {t.stats.originLabel}
                </div>
              </div>
              <div className="text-center">
                <div className="font-serif text-2xl sm:text-3xl text-[#0F3460]">
                  <AnimatedCounter target={40} suffix={locale === "zh" ? "+ 年" : locale === "en" ? "+ Yrs" : "+ Thn"} />
                </div>
                <div className="text-xs text-slate-500 mt-0.5">
                  {t.stats.expLabel}
                </div>
              </div>
              <div className="text-center">
                <div className="font-serif text-2xl sm:text-3xl text-[#0F3460]">
                  <AnimatedCounter target={data.subsidiaries.length} suffix={` ${t.stats.entitiesSuffix}`} />
                </div>
                <div className="text-xs text-slate-500 mt-0.5">
                  {t.stats.entitiesSub}
                </div>
              </div>
              <div className="text-center">
                <div className="font-serif text-2xl sm:text-3xl text-[#2563EB]">
                  <AnimatedCounter target={exportCountries.length} suffix={` ${t.stats.countriesSuffix}`} />
                </div>
                <div className="text-xs text-slate-500 mt-0.5">
                  {t.stats.countriesSub}
                </div>
              </div>
            </div>
          </ScrollReveal>
        </section>
      </div>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-12 sm:space-y-20">
        {/* Ringkasan Perusahaan & Jangkauan */}
        <ScrollReveal variant="fade-up">
          <section className="rounded-3xl bg-white border border-[#EAE4D7] p-6 sm:p-8 lg:p-10 shadow-[0_6px_28px_rgba(15,52,96,0.04)] grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
            <div className="lg:col-span-5 space-y-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                {t.summaryTag}
              </span>
              <h2 className="font-serif text-3xl text-[#0F3460] leading-snug">
                {t.summaryHeading}
              </h2>
              <div className="pt-2">
                <Link
                  href="/tentang-kami"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] hover:text-[#0F3460] transition"
                >
                  {t.readAboutLink}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4 text-sm sm:text-base text-slate-600 leading-relaxed">
              <p>
                {t.summaryBodyBefore}{" "}
                <strong>{t.summaryBodyStrong}</strong> {t.summaryBodyAfter}
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0F3460] mr-1">
                  <Globe2 className="h-3.5 w-3.5 text-[#2563EB]" />
                  {t.exportCountriesLabel}
                </span>
                {exportCountries.map((country) => (
                  <span
                    key={country}
                    className="rounded-full bg-[#EFF6FF] text-[#1E40AF] px-3 py-1 text-xs font-medium"
                  >
                    {country}
                  </span>
                ))}
              </div>
            </div>
          </section>
        </ScrollReveal>

        {/* Tiga Pilar Bisnis */}
        <section className="space-y-8">
          <ScrollReveal variant="fade-up" className="text-center space-y-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
              {t.pillarsTag}
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#0F3460]">
              {t.pillarsHeading}
            </h2>
            <div className="pt-1">
              <Link
                href="/lini-bisnis"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] hover:text-[#0F3460] transition"
              >
                {t.pillarsAllLink}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.pillarCards.map((pillar, idx) => (
              <ScrollReveal
                key={pillar.slug}
                variant="fade-up"
                delayMs={idx * 90}
                className="h-full"
              >
                <Link
                  href={`/lini-bisnis?pilar=${pillar.slug}`}
                  className="h-full text-left bg-white rounded-3xl border border-[#EAE4D7] shadow-[0_6px_28px_rgba(15,52,96,0.04)] p-4 hover:shadow-lg hover:border-[#93C5FD] transition flex flex-col justify-between group"
                >
                  <div>
                    <div className="rounded-2xl overflow-hidden aspect-[16/10] bg-[#EFF6FF]">
                      <img
                        src={pillar.image}
                        alt={pillar.title}
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition duration-500"
                      />
                    </div>
                    <div className="p-3 pt-5">
                      <span className="text-[11px] font-medium text-[#2563EB] bg-[#EFF6FF] px-3 py-1 rounded-full">
                        {pillar.subtitle}
                      </span>
                      <h3 className="font-serif text-2xl text-[#0F3460] mt-3">
                        {pillar.title}
                      </h3>
                      <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                        {pillar.summary}
                      </p>
                    </div>
                  </div>

                  <div className="px-3 pb-2 pt-3 flex items-center justify-between text-xs font-medium text-[#2563EB]">
                    <span>{pillar.entities.join(" · ")}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 group-hover:translate-x-0.5 transition" />
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* Pelanggan & 5 Sertifikasi */}
        <ScrollReveal variant="fade-up">
          <section className="rounded-3xl bg-white border border-[#EAE4D7] p-5 sm:p-8 lg:p-10 space-y-8 sm:space-y-10 shadow-[0_6px_28px_rgba(15,52,96,0.04)]">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#F0EAE0]">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                  {t.credibilityTag}
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl text-[#0F3460] mt-1">
                  {t.credibilityHeading}
                </h2>
              </div>
              <Link
                href="/kredibilitas"
                className="rounded-full bg-[#0F3460] text-white px-5 py-2.5 text-xs font-medium hover:bg-[#2563EB] transition"
              >
                {t.credibilityBtn}
              </Link>
            </div>

            <CustomerMarquee />

            <div className="pt-2">
              <CertificationShowcase showDetailsBox={false} />
            </div>
          </section>
        </ScrollReveal>

        {/* Peta Interaktif 4 Pabrik & 7 Negara Ekspor */}
        <FootprintMapSection />

        {/* Panduan Material & FAQ B2B */}
        <MaterialFaqSection />
      </main>

      <SiteFooter />
    </div>
  );
}
