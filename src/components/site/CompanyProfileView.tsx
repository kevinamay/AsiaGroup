"use client";

import Link from "next/link";
import { ArrowLeft, Globe2, Mail, MapPin, Phone, Printer } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import { getLocalizedAsiaGroupData } from "@/i18n/localizedData";
import { UI_TRANSLATIONS } from "@/i18n/uiTranslations";
import { EXTRA_FEATURE_TEXTS } from "@/i18n/extraFeatureTranslations";
import { pickLocale } from "@/i18n/pickLocale";

export function CompanyProfileView() {
  const { locale } = useLanguage();
  const data = getLocalizedAsiaGroupData(locale);
  const homeTexts = UI_TRANSLATIONS[locale].home;
  const t = EXTRA_FEATURE_TEXTS[locale].companyProfile;

  return (
    <div className="min-h-screen bg-[#F4F7FB] text-[#0F3460] py-8 px-4 sm:px-6 print:bg-white print:p-0">
      {/* Top Action Toolbar (hidden when printing) */}
      <div className="max-w-4xl mx-auto mb-6 flex flex-wrap items-center justify-between gap-3 print:hidden">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-white border border-[#DCE6F2] px-4 py-2 text-xs font-semibold text-[#0F3460] hover:border-[#2563EB] transition"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{t.backToSite}</span>
        </Link>

        <div className="flex flex-wrap items-center gap-3">
          <span className="text-[11px] text-slate-500 hidden sm:inline">
            {t.printHint}
          </span>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-full bg-[#0F3460] hover:bg-[#2563EB] text-white px-5 py-2.5 text-xs font-semibold shadow-sm transition cursor-pointer"
          >
            <Printer className="h-4 w-4" />
            <span>{t.printPdfBtn}</span>
          </button>
        </div>
      </div>

      {/* Printable A4 Brochure Sheet */}
      <article className="max-w-4xl mx-auto bg-white rounded-3xl border border-[#DCE6F2] shadow-lg overflow-hidden print:border-0 print:rounded-none print:shadow-none">
        {/* Brochure Cover Header */}
        <header className="bg-[#0F3460] text-white px-5 py-7 sm:px-10 sm:py-9 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-2.5">
            <div className="inline-flex items-center rounded-full bg-white px-4 py-1.5">
              <img
                src={data.brand.logo}
                alt="Logo Asia Group"
                className="h-7 w-auto object-contain"
              />
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl font-normal">
              {data.brand.name}
            </h1>
            <p className="text-xs sm:text-sm text-[#93C5FD]">{t.subtitle}</p>
          </div>

          <div className="grid grid-cols-2 gap-3 shrink-0">
            {t.metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-xl bg-white/10 border border-white/15 px-3.5 py-2.5"
              >
                <div className="text-[10px] uppercase tracking-wider text-[#93C5FD]">
                  {metric.label}
                </div>
                <div className="text-xs sm:text-sm font-semibold mt-0.5">
                  {metric.value}
                </div>
              </div>
            ))}
          </div>
        </header>

        <div className="p-5 sm:p-10 space-y-8 text-xs sm:text-sm text-slate-600 leading-relaxed">
          {/* Group Overview */}
          <section className="space-y-3">
            <h2 className="font-serif text-xl text-[#0F3460] pb-2 border-b border-[#EAE4D7]">
              {t.overviewHeading}
            </h2>
            {data.brand.aboutParagraphs.slice(0, 3).map((para) => (
              <p key={para}>{para}</p>
            ))}
            <p className="italic text-[#0F3460] bg-[#FBF9F5] border-l-4 border-[#2563EB] px-4 py-3 rounded-r-xl">
              &ldquo;{data.contact.commitment}&rdquo;
            </p>
          </section>

          {/* 3 Business Pillars */}
          <section className="space-y-3 break-inside-avoid">
            <h2 className="font-serif text-xl text-[#0F3460] pb-2 border-b border-[#EAE4D7]">
              {t.pillarsHeading}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {homeTexts.pillarCards.map((pillar) => (
                <div
                  key={pillar.slug}
                  className="rounded-2xl bg-[#FBF9F5] border border-[#EAE4D7] p-4 space-y-1.5"
                >
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-[#2563EB]">
                    {pillar.subtitle}
                  </div>
                  <div className="font-serif text-base text-[#0F3460]">
                    {pillar.title}
                  </div>
                  <p className="text-xs text-slate-600 leading-snug">
                    {pillar.summary}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 7 Subsidiaries */}
          <section className="space-y-3">
            <h2 className="font-serif text-xl text-[#0F3460] pb-2 border-b border-[#EAE4D7]">
              {t.entitiesHeading}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {data.subsidiaries.map((sub) => (
                <div
                  key={sub.id}
                  className="rounded-xl border border-[#EAE4D7] p-3.5 flex items-start gap-3 break-inside-avoid"
                >
                  <img
                    src={sub.logo}
                    alt={sub.shortName}
                    className="h-10 w-12 object-contain bg-white rounded-lg p-1 border border-[#EAE4D7] shrink-0"
                  />
                  <div>
                    <div className="font-semibold text-[#0F3460] text-xs">
                      {sub.name}{" "}
                      <span className="text-[#2563EB] font-normal">
                        ({sub.established})
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-500">
                      {sub.categoryLabel} · {sub.location}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Certifications & Export Markets */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 break-inside-avoid">
            <section className="space-y-2.5">
              <h2 className="font-serif text-lg text-[#0F3460] pb-1.5 border-b border-[#EAE4D7]">
                {t.certsHeading}
              </h2>
              <ul className="space-y-1.5 text-xs">
                {data.certifications.map((cert) => (
                  <li key={cert.id}>
                    <strong className="text-[#0F3460]">{cert.name}</strong> ·{" "}
                    {cert.holder} ({cert.identifier})
                  </li>
                ))}
              </ul>
            </section>

            <section className="space-y-2.5">
              <h2 className="font-serif text-lg text-[#0F3460] pb-1.5 border-b border-[#EAE4D7]">
                {t.marketsHeading}
              </h2>
              <div className="flex flex-wrap gap-1.5">
                {data.brand.exportMarkets.map((country) => (
                  <span
                    key={country}
                    className="rounded-full bg-[#EFF6FF] text-[#1E40AF] px-3 py-1 text-xs font-medium"
                  >
                    {country}
                  </span>
                ))}
              </div>
            </section>
          </div>

          {/* Official Contact Footer inside PDF */}
          <section className="rounded-2xl bg-[#EFF6FF]/60 border border-[#DCE6F2] p-5 space-y-2 break-inside-avoid">
            <h2 className="font-serif text-lg text-[#0F3460]">
              {t.contactHeading}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              <div className="flex items-start gap-2">
                <MapPin className="h-3.5 w-3.5 text-[#2563EB] shrink-0 mt-0.5" />
                <span>{data.contact.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-[#2563EB] shrink-0" />
                <span>
                  {data.contact.phone} ·{" "}
                  {pickLocale(locale, { id: "Faks", en: "Fax", zh: "传真" })}:{" "}
                  {data.contact.fax}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-[#2563EB] shrink-0" />
                <span>{data.contact.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe2 className="h-3.5 w-3.5 text-[#2563EB] shrink-0" />
                <span>{data.contact.website}</span>
              </div>
            </div>
            <p className="text-[11px] text-slate-500 pt-2 border-t border-[#DCE6F2]">
              {t.generatedNote}
            </p>
          </section>
        </div>
      </article>
    </div>
  );
}
