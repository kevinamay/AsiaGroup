"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  Globe2,
  Mail,
  MapPin,
  Phone,
  Printer,
  ShieldCheck,
} from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import { getLocalizedAsiaGroupData } from "@/i18n/localizedData";
import { UI_TRANSLATIONS } from "@/i18n/uiTranslations";
import { pickLocale } from "@/i18n/pickLocale";
import { ScrollReveal } from "./ScrollReveal";

const BASE_CERT_BADGES = [
  "ISO 9001:2015",
  "HACCP",
  "Halal BPJPH",
  "Food Grade",
];

export function SiteFooter() {
  const { locale } = useLanguage();
  const t = UI_TRANSLATIONS[locale].footer;
  const data = getLocalizedAsiaGroupData(locale);

  const navLinks = [
    { href: "/", label: t.navLinks.home },
    { href: "/tentang-kami", label: t.navLinks.about },
    { href: "/lini-bisnis", label: t.navLinks.businessLines },
    { href: "/produk", label: t.navLinks.products },
    { href: "/kredibilitas", label: t.navLinks.credibility },
    { href: "/csr", label: t.navLinks.csr },
    { href: "/hubungi-kami", label: t.navLinks.contact },
    {
      href: "/company-profile",
      label: pickLocale(locale, {
        id: "Company Profile (PDF)",
        en: "Company Profile (PDF)",
        zh: "企业宣传册 (PDF)",
      }),
    },
  ];

  const entityGroups = [
    {
      pillarLabel: t.pillars.manufacture,
      pillarHref: "/lini-bisnis?pilar=manufaktur",
      entities: [
        { id: "cv-asia", label: t.entitySuffix.surabaya },
        { id: "pt-asia-pramulia", label: "PT Asia Pramulia Tbk" },
        { id: "pt-bioplast-unggul", label: "PT Bioplast Unggul" },
      ],
    },
    {
      pillarLabel: t.pillars.recycling,
      pillarHref: "/lini-bisnis?pilar=daur-ulang",
      entities: [{ id: "pt-asia-plastik", label: t.entitySuffix.pasuruan }],
    },
    {
      pillarLabel: t.pillars.trading,
      pillarHref: "/lini-bisnis?pilar=perusahaan-dagang",
      entities: [
        {
          id: "pt-sinergi-abadi-plastik",
          label: "PT Sinergi Abadi Plastik (Siaplast)",
        },
        {
          id: "pt-yoewono-jaya-mandiri",
          label: "PT Yoewono Jaya Mandiri (YJM)",
        },
        {
          id: "pt-jaya-inovatif-masindo",
          label: "PT Jaya Inovatif Masindo (JIM)",
        },
      ],
    },
  ];

  const certBadges = [
    ...BASE_CERT_BADGES,
    locale === "id" ? "TKDN 48,51%" : "TKDN 48.51%",
  ];

  const exportDestinations = data.brand.exportMarkets.slice(1);
  const exportDestinationCount = exportDestinations.length;
  const exportDestinationList = exportDestinations.join(", ");

  return (
    <footer
      id="kontak"
      className="relative bg-[#0F3460] text-white mt-16 overflow-hidden print:hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(37,99,235,0.28),transparent_58%)]"
      />

      <ScrollReveal variant="fade-up" className="relative max-w-6xl mx-auto px-4 sm:px-6">
        {/* Top Commitment & Quick Actions Strip */}
        <div className="pt-12 sm:pt-14 pb-8 sm:pb-10 border-b border-white/12 flex flex-col lg:flex-row lg:items-end justify-between gap-6 sm:gap-8">
          <div className="space-y-4 max-w-2xl">
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/"
                className="inline-flex items-center rounded-full bg-white px-4 py-1.5 shadow-sm hover:opacity-95 transition"
              >
                <img
                  src={data.brand.logo}
                  alt="Logo Asia Group"
                  className="h-7 w-auto object-contain"
                />
              </Link>
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#93C5FD]">
                {data.contact.company} · {t.sincePrefix} {data.brand.foundedYear}
              </span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl leading-snug text-white">
              {data.contact.commitment}
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3 shrink-0">
            <Link
              href="/hubungi-kami"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#2563EB] hover:bg-[#3B82F6] text-white px-5 py-2.5 text-xs font-semibold shadow-sm transition"
            >
              <span>{t.contactBtn}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/produk"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white/10 hover:bg-white/18 border border-white/20 text-white px-5 py-2.5 text-xs font-semibold transition"
            >
              <span>{t.productsBtn}</span>
            </Link>
          </div>
        </div>

        {/* Main 4-Column Corporate Information */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 items-start">
          {/* Column 1: Standards & Export Markets */}
          <div className="lg:col-span-4 space-y-5">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#93C5FD]">
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>{t.standardsTitle}</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {certBadges.map((badge) => (
                  <Link
                    key={badge}
                    href="/kredibilitas"
                    className="rounded-full bg-white/8 hover:bg-white/16 border border-white/15 px-2.5 py-1 text-[11px] font-medium text-slate-100 transition"
                  >
                    {badge}
                  </Link>
                ))}
              </div>
            </div>

            <div className="text-xs text-slate-300 leading-relaxed pt-4 border-t border-white/10">
              <span className="font-semibold text-white">
                {t.marketReachLabel}
              </span>{" "}
              {t.marketReachPrefix} {exportDestinationCount} {t.marketReachSuffix}{" "}
              ({exportDestinationList}).
            </div>
          </div>

          {/* Column 2: Site Navigation */}
          <div className="lg:col-span-2 space-y-3.5">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#93C5FD]">
              {t.navTitle}
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-[13px]">
              {navLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-200 hover:text-[#93C5FD] transition"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: 3 Pillars & 7 Subsidiaries */}
          <div className="lg:col-span-3 space-y-3.5">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#93C5FD]">
              {t.entitiesTitle}
            </h3>
            <div className="space-y-3.5 text-xs">
              {entityGroups.map((group) => (
                <div key={group.pillarHref} className="space-y-1">
                  <Link
                    href={group.pillarHref}
                    className="inline-block font-semibold text-white hover:text-[#93C5FD] transition"
                  >
                    {group.pillarLabel}
                  </Link>
                  <ul className="space-y-1 pl-2.5 border-l border-white/15">
                    {group.entities.map((entity) => (
                      <li key={entity.id}>
                        <Link
                          href={`/lini-bisnis#${entity.id}`}
                          className="text-slate-300 hover:text-[#93C5FD] transition"
                        >
                          {entity.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Column 4: Official Head Office Contact */}
          <div className="lg:col-span-3">
            <div className="rounded-2xl bg-white/[0.08] border border-white/15 p-5 space-y-3.5 text-xs sm:text-[13px] shadow-[0_8px_28px_rgba(0,0,0,0.12)]">
              <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#93C5FD]">
                {t.headOfficeTitle}
              </div>

              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 mt-0.5 text-[#93C5FD]" />
                <span className="text-slate-100 leading-relaxed">
                  {data.contact.address}
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#93C5FD]" />
                <a
                  href={`tel:${data.contact.phone.replace(/\s+/g, "")}`}
                  className="text-slate-100 hover:text-[#93C5FD] underline decoration-white/25 hover:decoration-[#93C5FD] transition"
                >
                  {data.contact.phone}
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Printer className="h-4 w-4 shrink-0 text-[#93C5FD]" />
                <span className="text-slate-200">
                  {t.faxLabel}: {data.contact.fax}
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#93C5FD]" />
                <a
                  href={`mailto:${data.contact.email}`}
                  className="text-slate-100 hover:text-[#93C5FD] underline decoration-white/25 hover:decoration-[#93C5FD] transition break-all"
                >
                  {data.contact.email}
                </a>
              </div>

              <div className="flex items-center gap-2.5 pt-2 border-t border-white/10">
                <Globe2 className="h-4 w-4 shrink-0 text-[#93C5FD]" />
                <a
                  href={`https://${data.contact.website}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#93C5FD] hover:underline font-medium"
                >
                  {data.contact.website}
                </a>
              </div>
            </div>
          </div>
        </div>
      </ScrollReveal>

      {/* Bottom Legal & Heritage Bar */}
      <div className="relative border-t border-white/10 bg-black/20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-4 pb-24 sm:py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left text-xs text-slate-300">
          <span>
            &copy; {new Date().getFullYear()} {data.contact.company}.{" "}
            {t.rightsReserved}
          </span>
          <span className="text-slate-300/90">{t.heritageNote}</span>
        </div>
      </div>
    </footer>
  );
}
