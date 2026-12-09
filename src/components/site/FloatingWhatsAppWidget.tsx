"use client";

import Link from "next/link";
import { ArrowUpRight, MessageCircle, X } from "lucide-react";
import { buildWhatsAppUrl } from "@/config/siteConfig";
import { useLanguage } from "@/i18n/LanguageContext";
import { EXTRA_FEATURE_TEXTS } from "@/i18n/extraFeatureTranslations";

export function WhatsAppDialogPanel({
  onClose,
}: {
  onClose: () => void;
}) {
  const { locale } = useLanguage();
  const t = EXTRA_FEATURE_TEXTS[locale].whatsapp;

  return (
    <div
      role="dialog"
      aria-label={t.cardTitle}
      className="w-[calc(100vw-1.75rem)] sm:w-88 max-w-sm rounded-3xl bg-white border border-[#DCE6F2] shadow-2xl overflow-hidden max-h-[70dvh] flex flex-col"
    >
      <div className="bg-gradient-to-r from-[#0F3460] to-[#1E4B85] text-white px-5 py-4 flex items-start justify-between gap-3 shrink-0">
        <div>
          <div className="font-serif text-base font-medium">{t.cardTitle}</div>
          <p className="text-[11px] text-slate-200 mt-0.5 leading-snug">
            {t.cardSubtitle}
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label={t.closeAria}
          className="p-1.5 rounded-full bg-white/15 hover:bg-white/25 transition cursor-pointer shrink-0"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="p-4 space-y-2.5 bg-[#FBF9F5] overflow-y-auto">
        <div className="text-[11px] font-semibold uppercase tracking-wider text-[#2563EB] px-1">
          {t.selectDivisionPrompt}
        </div>
        {t.divisions.map((div) => (
          <a
            key={div.key}
            href={buildWhatsAppUrl(div.prefillMessage)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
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
            onClick={onClose}
            className="inline-flex items-center gap-1 text-[11px] font-medium text-[#2563EB] hover:underline"
          >
            {t.openFormLink}
            <ArrowUpRight className="h-3 w-3" />
          </Link>
        </div>
      </div>
    </div>
  );
}

export function WhatsAppTrigger({
  isOpen,
  onClick,
}: {
  isOpen: boolean;
  onClick: () => void;
}) {
  const { locale } = useLanguage();
  const t = EXTRA_FEATURE_TEXTS[locale].whatsapp;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-expanded={isOpen}
      aria-label={t.buttonLabel}
      className={`group flex items-center justify-end h-11 rounded-full border backdrop-blur-md transition-all duration-300 ease-out cursor-pointer overflow-hidden active:scale-95 ${
        isOpen
          ? "bg-[#0F766E] border-[#14B8A6] text-white px-4 shadow-xl"
          : "bg-white/95 border-[#DCE6F2] text-[#0F3460] px-3 hover:px-4 shadow-[0_8px_24px_rgba(15,52,96,0.12)] hover:border-[#0F766E]"
      }`}
    >
      <span
        className={`text-xs font-semibold whitespace-nowrap overflow-hidden transition-all duration-300 ${
          isOpen
            ? "max-w-44 opacity-100 mr-2.5"
            : "max-w-0 opacity-0 group-hover:max-w-44 group-hover:opacity-100 group-hover:mr-2.5"
        }`}
      >
        {t.buttonLabel}
      </span>
      <MessageCircle
        className={`h-4.5 w-4.5 shrink-0 transition-transform duration-300 group-hover:scale-110 ${
          isOpen ? "text-white fill-current" : "text-[#0F766E] fill-current"
        }`}
      />
    </button>
  );
}
