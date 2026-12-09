"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Compass, HeartHandshake, MapPin } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import { getLocalizedAsiaGroupData } from "@/i18n/localizedData";
import { UI_TRANSLATIONS } from "@/i18n/uiTranslations";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { ScrollReveal } from "./ScrollReveal";

type TimelineFilter =
  | "Semua"
  | "Manufaktur Plastik"
  | "Daur Ulang"
  | "Perusahaan Dagang"
  | "Warisan";

export function AboutPageView() {
  const { locale } = useLanguage();
  const t = UI_TRANSLATIONS[locale].about;
  const data = getLocalizedAsiaGroupData(locale);

  const [timelineFilter, setTimelineFilter] = useState<TimelineFilter>("Semua");
  const [activeYear, setActiveYear] = useState<string | null>(null);

  const visibleMilestones =
    timelineFilter === "Semua"
      ? data.timeline
      : data.timeline.filter((m) => m.category === timelineFilter);

  return (
    <div className="min-h-screen bg-[#FBF9F5] text-[#0F3460] flex flex-col">
      <div className="bg-gradient-to-b from-[#EFF6FF] via-[#F5F9FF] to-[#FBF9F5]">
        <SiteHeader />

        <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 sm:pt-16 pb-8 sm:pb-10 text-center space-y-4">
          <span className="inline-flex rounded-full bg-white border border-[#DBEAFE] text-[#2563EB] px-4 py-1.5 text-xs font-medium shadow-xs">
            {t.badge}
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#0F3460] leading-tight">
            {t.h1}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            {t.subtitle}
          </p>
        </section>
      </div>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-12 sm:space-y-16">
        {/* Sejarah + Foto Sidodadi 1962 */}
        <ScrollReveal variant="fade-up">
          <section className="bg-white rounded-3xl border border-[#EAE4D7] shadow-[0_6px_28px_rgba(15,52,96,0.04)] p-5 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
            <div className="lg:col-span-5 space-y-5">
              <div className="rounded-2xl overflow-hidden bg-[#EFF6FF] border border-[#EAE4D7]">
                <img
                  src={data.brand.heritageStore}
                  alt={t.storeAlt}
                  className="w-full h-72 object-cover"
                />
                <div className="p-4 bg-[#FBF9F5] border-t border-[#EAE4D7] flex items-center justify-between text-xs">
                  <span className="font-medium text-[#0F3460]">
                    {t.storeLabel}
                  </span>
                  <span className="rounded-full bg-[#EFF6FF] text-[#2563EB] px-2.5 py-0.5 font-semibold">
                    1962
                  </span>
                </div>
              </div>

              <div className="rounded-2xl bg-[#FBF9F5] border border-[#EAE4D7] p-5 space-y-3">
                <div className="text-xs font-semibold text-[#0F3460]">
                  {t.techAndMarkets}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {data.brand.techniques.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-[#0F3460] text-white px-3 py-1 text-[11px] font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                  {data.brand.coreSectors.map((sector) => (
                    <span
                      key={sector}
                      className="rounded-full bg-white border border-[#EAE4D7] text-slate-600 px-3 py-1 text-[11px]"
                    >
                      {sector}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4 text-sm sm:text-base text-slate-600 leading-relaxed text-left sm:text-justify">
              {data.brand.aboutParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>
        </ScrollReveal>

        {/* Profil Pendiri, Visi & Misi */}
        <ScrollReveal variant="fade-up">
          <section className="rounded-3xl bg-gradient-to-br from-[#0F3460] to-[#1E4B85] text-white p-6 sm:p-8 lg:p-10 grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center shadow-lg">
            <div className="md:col-span-4">
              <img
                src={data.founder.photo}
                alt={data.founder.name}
                className="w-full max-w-[260px] sm:max-w-xs md:max-w-none mx-auto aspect-[4/5] object-cover rounded-2xl border border-white/15"
              />
            </div>
            <div className="md:col-span-8 space-y-4">
              <span className="text-xs uppercase tracking-wider text-[#93C5FD] font-semibold">
                {data.founder.title} · {data.founder.birth}
              </span>
              <h2 className="font-serif text-2xl sm:text-4xl">
                {data.founder.name}
              </h2>
              <p className="text-sm sm:text-base text-slate-200 leading-relaxed text-left sm:text-justify">
                {data.founder.bio}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3">
                <div className="rounded-2xl bg-white/10 border border-white/15 p-4 sm:p-5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#93C5FD]">
                    <Compass className="h-4 w-4" />
                    {t.visionTitle}
                  </div>
                  <p className="text-sm text-slate-100 mt-2 leading-relaxed text-left sm:text-justify">
                    &ldquo;{data.founder.vision}&rdquo;
                  </p>
                </div>
                <div className="rounded-2xl bg-white/10 border border-white/15 p-4 sm:p-5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#93C5FD]">
                    <HeartHandshake className="h-4 w-4" />
                    {t.missionTitle}
                  </div>
                  <p className="text-sm text-slate-100 mt-2 leading-relaxed text-left sm:text-justify">
                    &ldquo;{data.founder.mission}&rdquo;
                  </p>
                </div>
              </div>
            </div>
          </section>
        </ScrollReveal>

        {/* Linimasa Bisnis 1982-2024 */}
        <section className="space-y-8">
          <ScrollReveal variant="fade-up" className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                {t.timelineTag}
              </span>
              <h2 className="font-serif text-3xl text-[#0F3460] mt-1">
                {t.timelineHeading}
              </h2>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {t.timelineFilters.map((cat) => (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => setTimelineFilter(cat.key)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition cursor-pointer ${
                    timelineFilter === cat.key
                      ? "bg-[#2563EB] text-white shadow-xs"
                      : "bg-white border border-[#EAE4D7] text-slate-600 hover:border-[#93C5FD]"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </ScrollReveal>

          {/* Year Quick-Jump Capsules */}
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1 sm:flex-wrap sm:overflow-visible">
            {visibleMilestones.map((m) => (
              <a
                key={`jump-${m.year}-${m.entity}`}
                href={`#milestone-${m.year}`}
                onClick={() => setActiveYear(m.year)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap shrink-0 transition ${
                  activeYear === m.year
                    ? "bg-[#0F3460] text-white shadow-xs"
                    : "bg-[#EFF6FF] text-[#0F3460] hover:bg-[#DBEAFE]"
                }`}
              >
                {m.year} · {m.entity.split(" (")[0]}
              </a>
            ))}
          </div>

          {/* Vertical Connected Point-by-Point Timeline */}
          <div className="relative pl-9 sm:pl-14">
            <div
              aria-hidden="true"
              className="absolute left-[13.5px] sm:left-[18.5px] top-8 bottom-8 w-[3px] rounded-full bg-gradient-to-b from-[#2563EB] via-[#60A5FA] to-[#BFDBFE]"
            />

            <div className="space-y-5 sm:space-y-6">
              {visibleMilestones.map((m, idx) => {
                const isSelected = activeYear === m.year;
                return (
                  <ScrollReveal
                    key={`${m.year}-${m.entity}`}
                    variant="fade-up"
                    delayMs={(idx % 3) * 70}
                  >
                    <article
                      id={`milestone-${m.year}`}
                      className={`relative bg-white rounded-3xl border p-5 sm:p-7 grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6 items-center scroll-mt-24 transition shadow-[0_6px_28px_rgba(15,52,96,0.03)] ${
                        isSelected
                          ? "border-[#2563EB] ring-2 ring-[#2563EB]/15"
                          : "border-[#EAE4D7] hover:border-[#93C5FD]"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`absolute -left-9 sm:-left-14 top-7 sm:top-8 h-7 w-7 sm:h-10 sm:w-10 rounded-full flex items-center justify-center font-mono text-[10px] sm:text-[11px] font-bold transition ring-4 ring-[#FBF9F5] ${
                          isSelected
                            ? "bg-[#0F3460] text-white scale-105"
                            : "bg-[#2563EB] text-white"
                        }`}
                      >
                        0{idx + 1}
                      </span>

                      <div className="md:col-span-3 rounded-2xl bg-[#FBF9F5] border border-[#EAE4D7] p-4 h-28 flex items-center justify-center">
                        <img
                          src={m.logo}
                          alt={`Logo ${m.entity}`}
                          className="max-h-20 max-w-full object-contain"
                        />
                      </div>

                      <div className="md:col-span-9 space-y-2">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="font-serif text-2xl sm:text-3xl font-bold text-[#2563EB]">
                            {m.year}
                          </span>
                          <span className="rounded-full bg-[#EFF6FF] text-[#0F3460] px-3 py-1 text-[11px] font-medium">
                            {m.categoryLabel}
                          </span>
                          <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                            <MapPin className="h-3.5 w-3.5 text-[#2563EB] shrink-0" />
                            {m.location}
                          </span>
                        </div>

                        <h3 className="font-serif text-xl sm:text-2xl text-[#0F3460]">
                          {m.entity}
                          {m.subtitle && (
                            <span className="block sm:inline font-sans text-xs sm:text-sm font-normal text-slate-500 sm:ml-2 mt-0.5 sm:mt-0">
                              ({m.subtitle})
                            </span>
                          )}
                        </h3>

                        <p className="text-sm text-slate-600 leading-relaxed">
                          {m.description}
                        </p>
                      </div>
                    </article>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>

          <ScrollReveal variant="fade-up">
            <div className="rounded-3xl bg-[#EFF6FF]/70 border border-[#DCE6F2] p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <div className="font-serif text-xl text-[#0F3460]">
                  {t.ctaTitle}
                </div>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  {t.ctaDesc}
                </p>
              </div>
              <Link
                href="/lini-bisnis"
                className="inline-flex items-center gap-2 rounded-full bg-[#0F3460] text-white px-5 py-2.5 text-xs font-semibold hover:bg-[#2563EB] transition shrink-0"
              >
                {t.ctaBtn} <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </ScrollReveal>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
