"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown, HelpCircle, Layers } from "lucide-react";
import { ScrollReveal } from "./ScrollReveal";
import { useLanguage } from "@/i18n/LanguageContext";
import { EXTRA_FEATURE_TEXTS } from "@/i18n/extraFeatureTranslations";

export function MaterialFaqSection() {
  const { locale } = useLanguage();
  const t = EXTRA_FEATURE_TEXTS[locale].materialFaq;

  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  return (
    <section className="space-y-8">
      <ScrollReveal variant="fade-up" className="text-center space-y-2 max-w-2xl mx-auto">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
          {t.tag}
        </span>
        <h2 className="font-serif text-2xl sm:text-4xl text-[#0F3460]">
          {t.heading}
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          {t.subtitle}
        </p>
      </ScrollReveal>

      {/* Polymer Material Guide Cards */}
      <div className="space-y-4">
        <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0F3460]">
          <Layers className="h-4 w-4 text-[#2563EB]" />
          <span>{t.guideTabTitle}</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {t.materials.map((mat, idx) => (
            <ScrollReveal
              key={mat.code}
              variant="fade-up"
              delayMs={idx * 90}
              className={`h-full ${
                idx === 2 ? "sm:col-span-2 lg:col-span-1" : ""
              }`}
            >
              <div className="h-full rounded-3xl bg-white border border-[#EAE4D7] hover:border-[#93C5FD] shadow-[0_6px_28px_rgba(15,52,96,0.04)] p-6 flex flex-col justify-between gap-4 transition">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#0F3460] text-white px-3.5 py-1 text-xs font-bold tracking-wide">
                      {mat.code}
                    </span>
                    <span className="text-[11px] font-medium text-[#2563EB] truncate">
                      {mat.fullName}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {mat.strength}
                  </p>

                  <div className="rounded-2xl bg-[#FBF9F5] border border-[#EAE4D7] p-3.5 text-xs text-slate-600 leading-relaxed">
                    {mat.applications}
                  </div>
                </div>

                <div className="pt-3 border-t border-[#F0EAE0] flex items-center justify-between gap-2">
                  <span className="text-[11px] text-slate-400 truncate">
                    {mat.entities}
                  </span>
                  <Link
                    href={`/produk?material=${mat.code}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] hover:text-[#0F3460] shrink-0 transition"
                  >
                    <span>{mat.ctaLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {/* B2B FAQ Accordion */}
      <ScrollReveal variant="fade-up">
        <div className="rounded-3xl bg-white border border-[#EAE4D7] shadow-[0_6px_28px_rgba(15,52,96,0.04)] p-6 sm:p-8 space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
            <HelpCircle className="h-4 w-4" />
            <span>{t.faqTabTitle}</span>
          </div>

          <div className="divide-y divide-[#F0EAE0]">
            {t.faqs.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div key={faq.q} className="py-3.5 first:pt-1 last:pb-1">
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full text-left flex items-center justify-between gap-4 py-1 text-sm sm:text-base font-medium text-[#0F3460] hover:text-[#2563EB] transition cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 text-[#2563EB] shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-2 pr-2 sm:pr-8 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {faq.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
