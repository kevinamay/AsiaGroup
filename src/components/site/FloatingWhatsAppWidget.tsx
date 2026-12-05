"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, MessageCircle, X } from "lucide-react";
import { buildWhatsAppUrl } from "@/config/siteConfig";
import { useLanguage } from "@/i18n/LanguageContext";
import { EXTRA_FEATURE_TEXTS } from "@/i18n/extraFeatureTranslations";

export function FloatingWhatsAppWidget() {
  const { locale } = useLanguage();
  const t = EXTRA_FEATURE_TEXTS[locale].whatsapp;
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-5 left-5 z-40 flex flex-col items-start gap-3 print:hidden">
      {isOpen && (
        <div
          role="dialog"
          aria-label={t.cardTitle}
          className="w-80 sm:w-88 rounded-3xl bg-white border border-[#DCE6F2] shadow-2xl overflow-hidden"
        >
          <div className="bg-gradient-to-r from-[#0F3460] to-[#1E4B85] text-white px-5 py-4 flex items-start justify-between gap-3">
            <div>
              <div className="font-serif text-base font-medium">
                {t.cardTitle}
              </div>
              <p className="text-[11px] text-slate-200 mt-0.5 leading-snug">
                {t.cardSubtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label={t.closeAria}
              className="p-1.5 rounded-full bg-white/15 hover:bg-white/25 transition cursor-pointer shrink-0"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="p-4 space-y-2.5 bg-[#FBF9F5]">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[#2563EB] px-1">
              {t.selectDivisionPrompt}
            </div>
            {t.divisions.map((div) => (
              <a
                key={div.key}
                href={buildWhatsAppUrl(div.prefillMessage)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="block rounded-2xl bg-white border border-[#EAE4D7] hover:border-[#25D366] hover:shadow-sm p-3 transition group"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#0F3460] group-hover:text-[#128C7E] transition">
                    {div.label}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-[#128C7E] shrink-0" />
                </div>
                <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                  {div.desc}
                </p>
              </a>
            ))}

            <div className="pt-1 text-center">
              <Link
                href="/hubungi-kami"
                onClick={() => setIsOpen(false)}
                className="inline-flex items-center gap-1 text-[11px] font-medium text-[#2563EB] hover:underline"
              >
                {t.openFormLink}
                <ArrowUpRight className="h-3 w-3" />
              </Link>
            </div>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="inline-flex items-center gap-2 rounded-full bg-[#128C7E] hover:bg-[#0F766E] text-white px-4 py-3 text-xs font-semibold shadow-[0_10px_28px_rgba(18,140,126,0.35)] transition hover:scale-[1.02] cursor-pointer"
      >
        <MessageCircle className="h-4 w-4 fill-current" />
        <span>{t.buttonLabel}</span>
      </button>
    </div>
  );
}
