"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Factory,
  Globe2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Printer,
  Recycle,
  Send,
  Truck,
  X,
} from "lucide-react";
import { PLANT_LOCATIONS, buildWhatsAppUrl } from "@/config/siteConfig";
import { useLanguage } from "@/i18n/LanguageContext";
import { getLocalizedAsiaGroupData } from "@/i18n/localizedData";
import { UI_TRANSLATIONS } from "@/i18n/uiTranslations";
import { EXTRA_FEATURE_TEXTS } from "@/i18n/extraFeatureTranslations";
import { pickLocale } from "@/i18n/pickLocale";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { ScrollReveal } from "./ScrollReveal";

type InquiryDivision = "Plastic Manufacture" | "Recycling" | "Trading";

const DIVISION_ICONS: Record<InquiryDivision, typeof Factory> = {
  "Plastic Manufacture": Factory,
  Recycling: Recycle,
  Trading: Truck,
};

function parseInitialDivision(raw: string | null): InquiryDivision {
  if (!raw) return "Plastic Manufacture";
  const normalized = raw.trim().toLowerCase();
  if (
    normalized === "recycling" ||
    normalized.includes("recycl") ||
    normalized.includes("daur")
  ) {
    return "Recycling";
  }
  if (
    normalized === "trading" ||
    normalized.includes("trading") ||
    normalized.includes("machin") ||
    normalized.includes("mesin") ||
    normalized.includes("resin") ||
    normalized.includes("dagang")
  ) {
    return "Trading";
  }
  return "Plastic Manufacture";
}

export function ContactPageView() {
  const { locale } = useLanguage();
  const t = UI_TRANSLATIONS[locale].contact;
  const extra = EXTRA_FEATURE_TEXTS[locale].contactExtra;
  const data = getLocalizedAsiaGroupData(locale);

  const searchParams = useSearchParams();
  const searchParamsKey = searchParams.toString();
  const initialProduct = searchParams.get("produk") ?? "";
  const initialDivision = parseInitialDivision(searchParams.get("divisi"));
  const initialLocationParam = searchParams.get("lokasi");

  const [selectedLocationId, setSelectedLocationId] = useState<string>(
    PLANT_LOCATIONS.some((p) => p.id === initialLocationParam)
      ? (initialLocationParam as string)
      : PLANT_LOCATIONS[0].id
  );
  const [productInterest, setProductInterest] = useState(initialProduct);
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [contactInfo, setContactInfo] = useState("");
  const [division, setDivision] = useState<InquiryDivision>(initialDivision);
  const [message, setMessage] = useState(
    initialProduct ? `${initialProduct}: ` : ""
  );
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(false);
  const [referenceId, setReferenceId] = useState<string | null>(null);
  const [delivered, setDelivered] = useState(true);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const [prevSearchParamsKey, setPrevSearchParamsKey] =
    useState(searchParamsKey);
  if (searchParamsKey !== prevSearchParamsKey) {
    setPrevSearchParamsKey(searchParamsKey);
    const nextProduct = searchParams.get("produk") ?? "";
    const nextDivisionParam = searchParams.get("divisi");
    const nextLocationParam = searchParams.get("lokasi");

    if (
      nextLocationParam &&
      PLANT_LOCATIONS.some((p) => p.id === nextLocationParam)
    ) {
      setSelectedLocationId(nextLocationParam);
    }
    if (nextDivisionParam !== null) {
      setDivision(parseInitialDivision(nextDivisionParam));
    }
    if (nextProduct) {
      setProductInterest(nextProduct);
      if (!message.trim() || message.endsWith(": ")) {
        setMessage(`${nextProduct}: `);
      }
      setSubmitted(false);
    }
  }

  const activeLocation =
    PLANT_LOCATIONS.find((loc) => loc.id === selectedLocationId) ??
    PLANT_LOCATIONS[0];

  const activeDivisionOption =
    t.divisions.find((d) => d.value === division) ?? t.divisions[0];

  const productFieldLabel = pickLocale(locale, {
    id: "Produk",
    en: "Product",
    zh: "咨询产品",
  });

  const plainSummaryText =
    `${t.emailGreetingPrefix} (${activeDivisionOption.label}),\n\n` +
    `${t.emailFields.name}: ${name}\n` +
    `${t.emailFields.company}: ${company}\n` +
    `${t.emailFields.contact}: ${contactInfo}\n` +
    `${t.emailFields.division}: ${activeDivisionOption.label}\n` +
    (productInterest ? `${productFieldLabel}: ${productInterest}\n` : "") +
    `\n${t.emailFields.message}:\n${message}\n`;

  const mailtoHref = (() => {
    const subject = encodeURIComponent(
      `[Inquiry ${activeDivisionOption.label}] ${company || t.defaultCompany} - ${name || t.defaultContact}`
    );
    const body = encodeURIComponent(plainSummaryText);
    return `mailto:${data.contact.email}?subject=${subject}&body=${body}`;
  })();

  const whatsappHref = buildWhatsAppUrl(plainSummaryText);

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(plainSummaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError(false);

    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          company,
          contactInfo,
          division,
          productInterest,
          message,
          locale,
        }),
      });
      const json = (await res.json()) as {
        ok?: boolean;
        referenceId?: string;
        delivered?: boolean;
      };
      if (!res.ok || !json.ok) {
        setSubmitError(true);
        return;
      }
      setReferenceId(json.referenceId ?? null);
      setDelivered(json.delivered !== false);
      setSubmitted(true);
    } catch {
      setSubmitError(true);
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setProductInterest("");
    setName("");
    setCompany("");
    setContactInfo("");
    setDivision("Plastic Manufacture");
    setMessage("");
    setReferenceId(null);
    setDelivered(true);
    setSubmitError(false);
    setSubmitted(false);
  };

  return (
    <div className="min-h-screen bg-[#FBF9F5] text-[#0F3460] flex flex-col">
      <div className="bg-gradient-to-b from-[#EFF6FF] via-[#F5F9FF] to-[#FBF9F5]">
        <SiteHeader />

        <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 sm:pt-16 pb-8 sm:pb-10 text-center space-y-4">
          <span className="inline-flex rounded-full bg-white border border-[#DBEAFE] text-[#2563EB] px-4 py-1.5 text-xs font-medium shadow-xs">
            {t.badge}
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#0F3460]">
            {t.h1}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            {data.contact.commitment}
          </p>
        </section>
      </div>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          {/* Informasi Kontak & Peta Multi-Lokasi */}
          <ScrollReveal variant="fade-right" className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-3xl border border-[#EAE4D7] p-5 sm:p-7 shadow-[0_6px_28px_rgba(15,52,96,0.04)] space-y-4 text-sm text-slate-600">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                  {t.officialTag}
                </div>
                <h2 className="font-serif text-2xl text-[#0F3460] mt-1">
                  {data.contact.company}
                </h2>
              </div>

              <div className="space-y-3 pt-2 border-t border-[#F0EAE0]">
                <div className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 text-[#2563EB] mt-1 shrink-0" />
                  <span>
                    {data.contact.company}, {data.contact.address}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-[#2563EB] shrink-0" />
                  <a
                    href={`tel:${data.contact.phone.replace(/\s+/g, "")}`}
                    className="hover:text-[#2563EB]"
                  >
                    {t.phoneLabel} {data.contact.phone}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Printer className="h-4 w-4 text-[#2563EB] shrink-0" />
                  <span>
                    {t.faxLabel} {data.contact.fax}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-[#2563EB] shrink-0" />
                  <a
                    href={`mailto:${data.contact.email}`}
                    className="hover:text-[#2563EB] underline decoration-[#DCE6F2] break-all"
                  >
                    {data.contact.email}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Globe2 className="h-4 w-4 text-[#2563EB] shrink-0" />
                  <a
                    href={`https://${data.contact.website}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#2563EB] break-all"
                  >
                    {data.contact.website}
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                  </a>
                </div>
              </div>
            </div>

            {/* 4-Location Interactive Google Maps Switcher */}
            <div className="group bg-white rounded-3xl border border-[#EAE4D7] overflow-hidden shadow-[0_6px_28px_rgba(15,52,96,0.04)]">
              <div className="px-5 pt-4 pb-3 bg-[#FBF9F5] border-b border-[#EAE4D7] space-y-2.5">
                <div className="text-[11px] font-semibold text-[#2563EB]">
                  {extra.locationsTitle}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {PLANT_LOCATIONS.map((loc) => (
                    <button
                      key={loc.id}
                      type="button"
                      onClick={() => setSelectedLocationId(loc.id)}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition cursor-pointer ${
                        loc.id === activeLocation.id
                          ? "bg-[#0F3460] text-white"
                          : "bg-white border border-[#EAE4D7] text-slate-600 hover:border-[#2563EB]"
                      }`}
                    >
                      {loc.city}
                    </button>
                  ))}
                </div>
                <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 text-xs pt-1">
                  <span className="font-semibold text-[#0F3460] min-w-0 truncate">
                    {activeLocation.title[locale]}
                  </span>
                  <a
                    href={activeLocation.mapsExternalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-[#2563EB] hover:underline shrink-0"
                  >
                    {t.openMaps} <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>

              <iframe
                key={activeLocation.id}
                title={activeLocation.title[locale]}
                src={activeLocation.mapsEmbedUrl}
                className="w-full h-56 sm:h-64 lg:h-72 border-0 grayscale group-hover:grayscale-0 transition-all duration-500"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </ScrollReveal>

          {/* Formulir Inquiry B2B Dual Channel */}
          <ScrollReveal variant="fade-left" className="lg:col-span-7 bg-white rounded-3xl border border-[#EAE4D7] p-5 sm:p-7 lg:p-10 shadow-[0_6px_28px_rgba(15,52,96,0.04)]">
            <div className="pb-5 border-b border-[#F0EAE0] mb-6">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                {t.formTag}
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl text-[#0F3460] mt-1">
                {t.formHeading}
              </h2>
            </div>

            {productInterest && !submitted && (
              <div className="mb-5 rounded-2xl bg-[#EFF6FF] border border-[#DBEAFE] px-4 py-3 flex items-center justify-between gap-2 text-xs">
                <div>
                  <span className="text-slate-600">
                    {extra.prefillBannerPrefix}{" "}
                  </span>
                  <strong className="text-[#0F3460]">{productInterest}</strong>
                </div>
                <button
                  type="button"
                  onClick={() => setProductInterest("")}
                  aria-label={extra.clearPrefill}
                  className="p-1 rounded-full hover:bg-white text-slate-500 cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            )}

            {submitError && (
              <div className="mb-5 rounded-2xl bg-red-50 border border-red-200 px-4 py-3 text-xs text-red-700">
                {extra.errorBanner}
              </div>
            )}

            {submitted ? (
              <div className="rounded-2xl bg-[#EFF6FF]/60 border border-[#DCE6F2] p-6 space-y-5">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-[#2563EB] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-serif text-2xl text-[#0F3460]">
                      {t.submittedTitle}
                    </h3>
                    {referenceId && (
                      <div className="text-[11px] font-mono text-[#2563EB] mt-1">
                        {extra.referenceLabel} <strong>{referenceId}</strong>
                      </div>
                    )}
                    <p className="text-sm text-slate-600 mt-1">
                      {t.submittedThanksPrefix} <strong>{name}</strong> (
                      {company}){t.submittedThanksMid}{" "}
                      <strong>{activeDivisionOption.label}</strong>{" "}
                      {t.submittedThanksSuffix}
                    </p>
                  </div>
                </div>

                {!delivered && (
                  <div className="rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 text-xs text-amber-900 leading-relaxed">
                    {pickLocale(locale, {
                      id: "Catatan: Pengiriman email otomatis server belum aktif di lingkungan ini. Ringkasan inquiry Anda telah tercatat — silakan klik tombol WhatsApp atau Email di bawah untuk mengirim langsung ke tim kami.",
                      en: "Note: Automated server email dispatch is not active in this environment. Your inquiry summary is prepared — please click the WhatsApp or Email button below to send directly to our team.",
                      zh: "提示：当前环境尚未开启服务器自动邮件发送。您的询盘摘要已生成，请点击下方 WhatsApp 或邮件按钮直接发送给我们的团队。",
                    })}
                  </div>
                )}

                <div className="rounded-2xl bg-white border border-[#DCE6F2] p-4 text-xs text-slate-600 space-y-1.5">
                  <div>
                    <strong>{t.summaryDivLabel}</strong>{" "}
                    {activeDivisionOption.label}
                  </div>
                  {productInterest && (
                    <div>
                      <strong>{productFieldLabel}:</strong> {productInterest}
                    </div>
                  )}
                  <div>
                    <strong>{t.summaryContactLabel}</strong> {contactInfo}
                  </div>
                  <div>
                    <strong>{t.summaryMessageLabel}</strong> {message}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:flex-wrap gap-2.5">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#128C7E] hover:bg-[#0F766E] text-white px-5 py-2.5 text-xs font-semibold transition"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" />
                    {extra.whatsappSendBtn}
                  </a>
                  <a
                    href={mailtoHref}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#2563EB] text-white px-5 py-2.5 text-xs font-semibold hover:bg-[#0F3460] transition text-center"
                  >
                    <Mail className="h-4 w-4 shrink-0" />
                    <span className="truncate">
                      {t.sendEmailBtn} ({data.contact.email})
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 rounded-full bg-white border border-[#DCE6F2] px-4 py-2.5 text-xs font-medium text-[#0F3460] hover:border-[#2563EB] cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                        <span>{extra.copiedSummaryBtn}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>{extra.copySummaryBtn}</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="rounded-full bg-white border border-[#EAE4D7] px-4 py-2.5 text-xs font-medium hover:border-[#93C5FD] cursor-pointer"
                  >
                    {t.newInquiryBtn}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="inquiry-name"
                      className="block text-xs font-semibold text-[#0F3460] mb-1.5"
                    >
                      {t.nameLabel}
                    </label>
                    <input
                      id="inquiry-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={t.namePlaceholder}
                      className="w-full px-4 py-3 rounded-2xl bg-[#FBF9F5] border border-[#EAE4D7] text-base sm:text-sm focus:outline-none focus:border-[#2563EB]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inquiry-company"
                      className="block text-xs font-semibold text-[#0F3460] mb-1.5"
                    >
                      {t.companyLabel}
                    </label>
                    <input
                      id="inquiry-company"
                      type="text"
                      required
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder={t.companyPlaceholder}
                      className="w-full px-4 py-3 rounded-2xl bg-[#FBF9F5] border border-[#EAE4D7] text-base sm:text-sm focus:outline-none focus:border-[#2563EB]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-contact"
                    className="block text-xs font-semibold text-[#0F3460] mb-1.5"
                  >
                    {t.contactLabel}
                  </label>
                  <input
                    id="inquiry-contact"
                    type="text"
                    required
                    value={contactInfo}
                    onChange={(e) => setContactInfo(e.target.value)}
                    placeholder={t.contactPlaceholder}
                    className="w-full px-4 py-3 rounded-2xl bg-[#FBF9F5] border border-[#EAE4D7] text-base sm:text-sm focus:outline-none focus:border-[#2563EB]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inquiry-division"
                    className="block text-xs font-semibold text-[#0F3460] mb-1.5"
                  >
                    {t.divisionLabel}
                  </label>
                  <select
                    id="inquiry-division"
                    value={division}
                    onChange={(e) =>
                      setDivision(e.target.value as InquiryDivision)
                    }
                    className="w-full px-4 py-3 rounded-2xl bg-[#FBF9F5] border border-[#EAE4D7] text-base sm:text-sm focus:outline-none focus:border-[#2563EB] mb-3"
                  >
                    {t.divisions.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {t.divisions.map((opt) => {
                      const Icon = DIVISION_ICONS[opt.value];
                      const selected = division === opt.value;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => setDivision(opt.value)}
                          className={`text-left p-3.5 rounded-2xl border transition cursor-pointer ${
                            selected
                              ? "border-[#2563EB] bg-[#EFF6FF]/60"
                              : "border-[#EAE4D7] bg-[#FBF9F5]/60 hover:border-[#93C5FD]"
                          }`}
                        >
                          <Icon className="h-4 w-4 text-[#2563EB]" />
                          <div className="font-semibold text-xs text-[#0F3460] mt-2">
                            {opt.label}
                          </div>
                          <div className="text-[11px] text-slate-500 mt-1 leading-snug">
                            {opt.summary}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-message"
                    className="block text-xs font-semibold text-[#0F3460] mb-1.5"
                  >
                    {t.messageLabel}
                  </label>
                  <textarea
                    id="inquiry-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={t.messagePlaceholder}
                    className="w-full px-4 py-3 rounded-2xl bg-[#FBF9F5] border border-[#EAE4D7] text-base sm:text-sm focus:outline-none focus:border-[#2563EB]"
                  />
                </div>

                <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0F3460] text-white px-7 py-3 text-sm font-medium hover:bg-[#2563EB] disabled:opacity-60 transition cursor-pointer"
                  >
                    <Send className="h-4 w-4" />
                    {submitting ? extra.submittingBtn : t.submitBtn}
                  </button>

                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#128C7E] hover:bg-[#0F766E] text-white px-5 py-3 text-xs font-semibold transition"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>{extra.whatsappSendBtn}</span>
                  </a>
                </div>
              </form>
            )}
          </ScrollReveal>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
