"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Check, ChevronDown, Globe, Menu, X } from "lucide-react";
import { ASIA_GROUP_DATA } from "@/data/asiaGroupData";
import { LOCALE_OPTIONS, useLanguage } from "@/i18n/LanguageContext";
import { UI_TRANSLATIONS } from "@/i18n/uiTranslations";

export function SiteHeader() {
  const pathname = usePathname();
  const { locale, setLocale } = useLanguage();
  const t = UI_TRANSLATIONS[locale].header;

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const langMenuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!langMenuOpen) return;
    const onMouseDown = (e: MouseEvent) => {
      if (
        langMenuRef.current &&
        !langMenuRef.current.contains(e.target as Node)
      ) {
        setLangMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLangMenuOpen(false);
      }
    };
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [langMenuOpen]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen]);

  const navItems = [
    { href: "/", label: t.nav.home },
    { href: "/tentang-kami", label: t.nav.about },
    {
      href: "/lini-bisnis",
      label: t.nav.businessLines,
      children: [
        { href: "/lini-bisnis?pilar=manufaktur", label: t.nav.manufacture },
        { href: "/lini-bisnis?pilar=daur-ulang", label: t.nav.recycling },
        { href: "/lini-bisnis?pilar=perusahaan-dagang", label: t.nav.trading },
      ],
    },
    { href: "/produk", label: t.nav.products },
    { href: "/kredibilitas", label: t.nav.certifications },
    { href: "/csr", label: t.nav.csr },
  ];

  const currentLocaleOption =
    LOCALE_OPTIONS.find((opt) => opt.code === locale) ?? LOCALE_OPTIONS[0];

  return (
    <>
      <header className="fixed top-0 inset-x-0 md:sticky md:top-0 z-30 w-full px-3 sm:px-6 pt-3 sm:pt-4 pointer-events-none print:hidden">
        <div className="max-w-6xl mx-auto pointer-events-auto">
        <div className="rounded-full bg-white/90 backdrop-blur-md border border-[#DCE6F2] shadow-[0_8px_32px_rgba(15,52,96,0.08)] px-3.5 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-3">
          {/* Left Brand Logo */}
          <Link
            href="/"
            className="flex items-center shrink-0 hover:opacity-90 transition"
          >
            <img
              src={ASIA_GROUP_DATA.brand.logo}
              alt={t.logoAlt}
              className="h-7 sm:h-10 w-auto max-w-[132px] sm:max-w-none object-contain"
            />
          </Link>

          {/* Desktop Center Navigation */}
          <nav
            aria-label={t.navAria}
            className="hidden lg:flex items-center gap-0.5"
          >
            {navItems.map((item) => {
              const active = pathname === item.href;
              if (item.children) {
                return (
                  <div key={item.href} className="relative group py-2">
                    <Link
                      href={item.href}
                      className={`inline-flex items-center gap-1 px-2.5 xl:px-3.5 py-1.5 rounded-full text-[11px] xl:text-xs font-medium whitespace-nowrap transition ${
                        active
                          ? "bg-[#2563EB] text-white shadow-xs"
                          : "text-slate-600 hover:bg-[#EFF6FF] hover:text-[#0F3460]"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown className="h-3.5 w-3.5 opacity-75 group-hover:rotate-180 transition-transform" />
                    </Link>
                    <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all duration-150 absolute left-0 top-full pt-2 w-64 z-40">
                      <div className="bg-white rounded-2xl border border-[#DCE6F2] shadow-xl overflow-hidden py-1.5">
                        <Link
                          href={item.href}
                          className="block px-4 py-2 text-xs font-semibold text-[#0F3460] hover:bg-[#EFF6FF]"
                        >
                          {t.nav.allBusinessLines}
                        </Link>
                        {item.children.map((sub) => (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            className="block px-4 py-2 text-xs text-slate-600 hover:bg-[#EFF6FF] hover:text-[#2563EB]"
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-2.5 xl:px-3.5 py-1.5 rounded-full text-[11px] xl:text-xs font-medium whitespace-nowrap transition ${
                    active
                      ? "bg-[#2563EB] text-white shadow-xs"
                      : "text-slate-600 hover:bg-[#EFF6FF] hover:text-[#0F3460]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Language Dropdown, CTA & Mobile Trigger */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <div ref={langMenuRef} className="relative">
              <button
                type="button"
                onClick={() => setLangMenuOpen((prev) => !prev)}
                aria-label={t.languageLabel}
                aria-expanded={langMenuOpen}
                aria-haspopup="listbox"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#EFF6FF] hover:bg-[#DBEAFE] border border-[#DCE6F2] px-3 py-1.5 text-xs font-semibold text-[#0F3460] transition cursor-pointer whitespace-nowrap"
              >
                <Globe className="h-3.5 w-3.5 text-[#2563EB] shrink-0" />
                <span>{currentLocaleOption.shortLabel}</span>
                <ChevronDown
                  className={`h-3 w-3 opacity-75 transition-transform ${
                    langMenuOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {langMenuOpen && (
                <div
                  role="listbox"
                  aria-label={t.languageLabel}
                  className="absolute right-0 top-full mt-2 w-48 rounded-2xl bg-white border border-[#DCE6F2] shadow-xl py-1.5 z-50"
                >
                  {LOCALE_OPTIONS.map((opt) => {
                    const selected = opt.code === locale;
                    return (
                      <button
                        key={opt.code}
                        type="button"
                        role="option"
                        aria-selected={selected}
                        onClick={() => {
                          setLocale(opt.code);
                          setLangMenuOpen(false);
                        }}
                        className={`w-full px-3.5 py-2 text-left text-xs flex items-center justify-between gap-2 transition cursor-pointer ${
                          selected
                            ? "bg-[#EFF6FF] text-[#2563EB] font-semibold"
                            : "text-slate-700 hover:bg-[#FBF9F5] hover:text-[#0F3460]"
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span className="inline-flex items-center justify-center w-7 py-0.5 rounded-full bg-white border border-[#DCE6F2] text-[10px] font-bold text-[#0F3460]">
                            {opt.shortLabel}
                          </span>
                          <span>{opt.nativeLabel}</span>
                        </span>
                        {selected && <Check className="h-3.5 w-3.5 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <Link
              href="/hubungi-kami"
              className={`hidden sm:inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold whitespace-nowrap transition ${
                pathname === "/hubungi-kami"
                  ? "bg-[#2563EB] text-white shadow-xs"
                  : "bg-[#0F3460] text-white hover:bg-[#2563EB]"
              }`}
            >
              <span>{t.nav.contact}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? t.closeMenuAria : t.openMenuAria}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden p-2 rounded-full bg-[#EFF6FF] text-[#0F3460] hover:bg-[#DBEAFE] transition cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <>
            <div
              aria-hidden="true"
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 -z-10 bg-[#0F3460]/20 backdrop-blur-[1px] lg:hidden"
            />
            <nav
              aria-label={t.mobileNavAria}
              className="lg:hidden mt-2 rounded-2xl bg-white border border-[#DCE6F2] shadow-xl p-3 space-y-1 max-h-[calc(100dvh-5.5rem)] overflow-y-auto"
            >
            {navItems.map((item) => {
              const active = pathname === item.href;
              return (
                <div key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block px-4 py-2.5 rounded-xl text-xs font-medium ${
                      active
                        ? "bg-[#EFF6FF] text-[#2563EB] font-semibold"
                        : "text-slate-600 hover:bg-[#FBF9F5]"
                    }`}
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <div className="pl-4 mt-0.5 space-y-0.5 border-l-2 border-[#EFF6FF] ml-4">
                      {item.children.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className="block px-3 py-1.5 rounded-lg text-[11px] text-slate-500 hover:bg-[#EFF6FF] hover:text-[#2563EB]"
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
            <Link
              href="/hubungi-kami"
              onClick={() => setMobileMenuOpen(false)}
              className={`block sm:hidden px-4 py-2.5 rounded-xl text-xs font-semibold text-center ${
                pathname === "/hubungi-kami"
                  ? "bg-[#2563EB] text-white"
                  : "bg-[#0F3460] text-white"
              }`}
            >
              {t.nav.contact}
            </Link>
          </nav>
          </>
        )}
        </div>
      </header>
      <div
        aria-hidden="true"
        className="h-[68px] sm:h-[80px] md:hidden print:hidden"
      />
    </>
  );
}
