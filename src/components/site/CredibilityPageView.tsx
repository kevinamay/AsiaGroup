"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Building2, FileText, Search } from "lucide-react";
import { CustomerLogoSector } from "@/data/asiaGroupData";
import { useLanguage } from "@/i18n/LanguageContext";
import { getLocalizedAsiaGroupData } from "@/i18n/localizedData";
import { UI_TRANSLATIONS } from "@/i18n/uiTranslations";
import { EXTRA_FEATURE_TEXTS } from "@/i18n/extraFeatureTranslations";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { CertificationShowcase } from "./CertificationShowcase";
import { ScrollReveal } from "./ScrollReveal";

type SectorFilter = "Semua" | CustomerLogoSector;

export function CredibilityPageView() {
  const { locale } = useLanguage();
  const t = UI_TRANSLATIONS[locale].credibility;
  const extra = EXTRA_FEATURE_TEXTS[locale].credibilityExtra;
  const data = getLocalizedAsiaGroupData(locale);

  const [activeSector, setActiveSector] = useState<SectorFilter>("Semua");
  const [customerQuery, setCustomerQuery] = useState("");

  const filteredCustomers = useMemo(() => {
    return data.customerLogos.filter((brand) => {
      if (activeSector !== "Semua" && brand.sector !== activeSector) {
        return false;
      }
      if (customerQuery.trim()) {
        const q = customerQuery.toLowerCase();
        const sectorLabel = data.customerSectors[brand.sector] ?? brand.sector;
        return (
          brand.name.toLowerCase().includes(q) ||
          brand.sector.toLowerCase().includes(q) ||
          sectorLabel.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [data.customerLogos, data.customerSectors, activeSector, customerQuery]);

  return (
    <div className="min-h-screen bg-[#FBF9F5] text-[#0F3460] flex flex-col">
      <div className="bg-gradient-to-b from-[#EFF6FF] via-[#F5F9FF] to-[#FBF9F5]">
        <SiteHeader />

        <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 sm:pt-16 pb-8 sm:pb-10 text-center space-y-4">
          <span className="inline-flex rounded-full bg-white border border-[#DBEAFE] text-[#2563EB] px-4 py-1.5 text-xs font-medium shadow-xs">
            {t.badgePrefix} {data.certifications.length} {t.badgeMid}{" "}
            {data.customerLogos.length}
            {t.badgeSuffix}
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#0F3460]">
            {t.h1}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            {t.subtitle}
          </p>
          <div className="pt-1">
            <Link
              href="/company-profile"
              className="inline-flex items-center gap-2 rounded-full bg-[#0F3460] hover:bg-[#2563EB] text-white px-5 py-2.5 text-xs font-semibold shadow-xs transition"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>{extra.downloadProfileBtn}</span>
            </Link>
          </div>
        </section>
      </div>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-12 sm:space-y-16">
        {/* Bagian 1: 5 Sertifikasi Resmi */}
        <ScrollReveal variant="fade-up">
          <section className="space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                  {t.certsTag}
                </span>
                <h2 className="font-serif text-3xl text-[#0F3460] mt-1">
                  {t.certsHeading}
                </h2>
              </div>
              <span className="text-xs text-slate-500">{t.certsHint}</span>
            </div>

            <CertificationShowcase showDetailsBox={false} showDetailedCards />
          </section>
        </ScrollReveal>

        {/* Profil Emiten Publik & Tata Kelola ASPRA Tbk */}
        <ScrollReveal variant="fade-up">
          <section className="rounded-3xl bg-gradient-to-br from-[#0F3460] to-[#1E4B85] text-white p-6 sm:p-8 lg:p-10 shadow-lg space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="space-y-2 max-w-2xl">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#93C5FD]">
                  <Building2 className="h-4 w-4" />
                  <span>{extra.aspraTag}</span>
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl">
                  {extra.aspraHeading}
                </h2>
              </div>
              <span className="rounded-full bg-white/10 border border-white/20 px-3.5 py-1.5 text-xs font-medium text-[#93C5FD]">
                {extra.aspraBadge}
              </span>
            </div>

            <p className="text-sm text-slate-200 leading-relaxed max-w-3xl">
              {extra.aspraSummary}
            </p>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
              {extra.aspraMetrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-2xl bg-white/10 border border-white/15 p-4"
                >
                  <div className="text-[11px] text-[#93C5FD]">{metric.label}</div>
                  <div className="text-sm font-semibold mt-1">{metric.value}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/lini-bisnis#pt-asia-pramulia"
                className="inline-flex items-center gap-1.5 rounded-full bg-white text-[#0F3460] hover:bg-[#EFF6FF] px-5 py-2.5 text-xs font-semibold transition"
              >
                <span>{extra.aspraLinkEntities}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/csr"
                className="inline-flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white px-5 py-2.5 text-xs font-semibold transition"
              >
                <span>{extra.aspraLinkCsr}</span>
              </Link>
            </div>
          </section>
        </ScrollReveal>

        {/* Bagian 2: Grid 40 Logo Pelanggan */}
        <ScrollReveal variant="fade-up">
          <section
            id="pelanggan"
            className="bg-white rounded-3xl border border-[#EAE4D7] shadow-[0_6px_28px_rgba(15,52,96,0.04)] p-5 sm:p-8 lg:p-10 space-y-6"
          >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                {t.customersTag}
              </span>
              <h2 className="font-serif text-3xl text-[#0F3460] mt-1">
                {t.customersHeadingPrefix} ({data.customerLogos.length})
              </h2>
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={customerQuery}
                onChange={(e) => setCustomerQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                className="w-full pl-10 pr-4 py-2 rounded-full text-xs bg-[#FBF9F5] border border-[#EAE4D7] focus:outline-none focus:border-[#2563EB]"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {t.sectors.map((sector) => {
                const count =
                  sector.key === "Semua"
                    ? data.customerLogos.length
                    : data.customerLogos.filter(
                        (b) => b.sector === sector.key
                      ).length;
                return (
                  <button
                    key={sector.key}
                    type="button"
                    onClick={() => setActiveSector(sector.key)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition cursor-pointer ${
                      activeSector === sector.key
                        ? "bg-[#2563EB] text-white"
                        : "bg-[#FBF9F5] border border-[#EAE4D7] text-slate-600 hover:border-[#93C5FD]"
                    }`}
                  >
                    {sector.label} ({count})
                  </button>
                );
              })}
            </div>
            <span className="text-xs font-medium text-[#2563EB]">
              {t.showingPrefix} {filteredCustomers.length} {t.showingMid}{" "}
              {data.customerLogos.length} {t.showingSuffix}
            </span>
          </div>

          {filteredCustomers.length === 0 ? (
            <div className="py-12 text-center text-sm text-slate-500">
              {t.emptyPrefix} &ldquo;{customerQuery}&rdquo;.
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-3.5">
              {filteredCustomers.map((brand) => (
                <div
                  key={brand.name}
                  className="rounded-2xl bg-[#FBF9F5] border border-[#EAE4D7] hover:border-[#93C5FD] transition p-3.5 text-center flex flex-col justify-between"
                >
                  <div className="h-18 flex items-center justify-center p-1.5">
                    <img
                      src={brand.image}
                      alt={brand.name}
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                  <div className="pt-2 border-t border-[#EAE4D7]/80 mt-2">
                    <div className="text-xs font-medium text-[#0F3460] leading-snug">
                      {brand.name}
                    </div>
                    <div className="text-[10px] text-slate-400 mt-0.5">
                      {data.customerSectors[brand.sector] ?? brand.sector}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
          </section>
        </ScrollReveal>

        {/* Tautan ke Halaman CSR */}
        <ScrollReveal variant="fade-up">
          <section className="rounded-3xl bg-[#EFF6FF]/70 border border-[#DCE6F2] p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <div className="font-serif text-xl text-[#0F3460]">{t.csrTitle}</div>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                {t.csrDesc}
              </p>
            </div>
            <Link
              href="/csr"
              className="inline-flex items-center gap-2 rounded-full bg-[#0F3460] text-white px-5 py-2.5 text-xs font-semibold hover:bg-[#2563EB] transition shrink-0"
            >
              {t.csrBtn} <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </section>
        </ScrollReveal>
      </main>

      <SiteFooter />
    </div>
  );
}
