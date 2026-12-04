"use client";

import { useEffect, useMemo, useState } from "react";
import { ASIA_GROUP_DATA, CertificationItem } from "@/data/asiaGroupData";
import {
  ArrowUpRight,
  Award,
  Building2,
  ChevronLeft,
  ChevronRight,
  Factory,
  Globe2,
  HeartHandshake,
  Layers,
  Mail,
  MapPin,
  Menu,
  Phone,
  Recycle,
  Truck,
  X,
  ZoomIn,
} from "lucide-react";

const PRODUCT_CATEGORIES = [
  "Semua",
  "Galon & Minuman",
  "Jerigen & Pail",
  "Logistik & Industri",
  "Keselamatan Jalan",
  "Toples Makanan & Bumbu",
] as const;

interface VariantAProps {
  isPrototype?: boolean;
}

export function VariantA({ isPrototype = false }: VariantAProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeYear, setActiveYear] = useState(ASIA_GROUP_DATA.timeline[0].year);
  const [activeCategory, setActiveCategory] = useState<
    "Manufaktur Plastik" | "Daur Ulang" | "Perusahaan Dagang"
  >("Manufaktur Plastik");
  const [selectedCertId, setSelectedCertId] = useState<string | null>(
    ASIA_GROUP_DATA.certifications[0].id
  );
  const [lightboxCert, setLightboxCert] = useState<CertificationItem | null>(
    null
  );
  const [activeProductCategory, setActiveProductCategory] =
    useState<(typeof PRODUCT_CATEGORIES)[number]>("Semua");
  const [showCustomerList, setShowCustomerList] = useState(false);

  useEffect(() => {
    if (!lightboxCert) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxCert(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxCert]);

  const activeMilestone =
    ASIA_GROUP_DATA.timeline.find((t) => t.year === activeYear) ??
    ASIA_GROUP_DATA.timeline[0];

  const activeBusinessCategory = ASIA_GROUP_DATA.businessCategories.find(
    (c) => c.name === activeCategory
  );

  const categorySubsidiaries = ASIA_GROUP_DATA.subsidiaries.filter(
    (s) => s.category === activeCategory
  );

  const selectedCert = ASIA_GROUP_DATA.certifications.find(
    (c) => c.id === selectedCertId
  );

  const filteredProducts = useMemo(() => {
    if (activeProductCategory === "Semua") {
      return ASIA_GROUP_DATA.products;
    }
    return ASIA_GROUP_DATA.products.filter(
      (p) => p.category === activeProductCategory
    );
  }, [activeProductCategory]);

  const navLinks = [
    { href: "#var-a-heritage", label: "Warisan" },
    { href: "#var-a-founder", label: "Pendiri" },
    { href: "#var-a-timeline", label: "Linimasa" },
    { href: "#var-a-divisions", label: "Divisi" },
    { href: "#var-a-csr", label: "CSR & Mutu" },
    { href: "#var-a-gallery", label: "Produk" },
  ];

  return (
    <div
      className={`min-h-screen bg-[#F7F5F0] text-[#111827] selection:bg-[#0B2C59] selection:text-white ${
        isPrototype ? "pb-24" : "pb-0"
      }`}
    >
      {/* Editorial Top Masthead */}
      <header className="border-b border-[#D8D3C8] bg-[#F7F5F0]/95 backdrop-blur sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-6 py-3.5 flex items-center justify-between gap-6">
          <a href="#" className="flex items-center gap-3">
            <img
              src={ASIA_GROUP_DATA.brand.logo}
              alt="Logo Asia Group"
              className="h-10 w-auto object-contain mix-blend-multiply"
            />
            <span className="hidden sm:inline-block text-[11px] uppercase tracking-[0.22em] text-slate-500 border-l border-[#D8D3C8] pl-3">
              Monograf Perusahaan · Sejak 1962
            </span>
          </a>

          <nav
            aria-label="Navigasi Utama"
            className="hidden md:flex items-center gap-7 text-xs uppercase tracking-[0.16em] font-semibold text-slate-700"
          >
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="hover:text-[#C8102E] transition"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#var-a-contact"
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] bg-[#0B2C59] text-white px-4 py-2 hover:bg-[#C8102E] transition"
            >
              Kantor Pusat Surabaya
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
              aria-expanded={mobileMenuOpen}
              className="md:hidden inline-flex items-center justify-center p-2 border border-[#D8D3C8] bg-white text-[#0B2C59] hover:border-[#0B2C59] transition cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Navigasi Seluler"
            className="md:hidden border-t border-[#D8D3C8] bg-[#F7F5F0] px-6 py-4 space-y-2"
          >
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 text-xs uppercase tracking-[0.16em] font-semibold text-slate-700 hover:text-[#C8102E] border-b border-[#E5E0D5]"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#var-a-contact"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 inline-flex w-full items-center justify-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] bg-[#0B2C59] text-white px-4 py-2.5 hover:bg-[#C8102E] transition"
            >
              Kantor Pusat Surabaya
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </nav>
        )}
      </header>

      {/* Asymmetric Split Editorial Cover */}
      <section className="border-b border-[#D8D3C8]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-7 px-6 py-14 lg:py-20 lg:pr-12 border-b lg:border-b-0 lg:border-r border-[#D8D3C8] flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] font-semibold text-[#C8102E] mb-6">
                <span className="h-2 w-2 bg-[#C8102E]" />
                Surabaya · Indonesia · Kemasan Global
              </div>
              <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl leading-[1.03] tracking-tight text-[#0B2C59]">
                {ASIA_GROUP_DATA.brand.name}
                <span className="block italic font-normal text-slate-700 text-3xl sm:text-4xl lg:text-5xl mt-3">
                  {ASIA_GROUP_DATA.brand.tagline}
                </span>
              </h1>
              <p className="mt-8 text-base sm:text-lg text-slate-700 leading-relaxed max-w-2xl">
                Didirikan pada tahun {ASIA_GROUP_DATA.brand.foundedYear} sebagai
                usaha keluarga di {ASIA_GROUP_DATA.brand.origin}, Asia Group
                membawa lebih dari 40 tahun pengalaman industri di bidang{" "}
                {ASIA_GROUP_DATA.brand.techniques[0].toLowerCase()},{" "}
                {ASIA_GROUP_DATA.brand.techniques[1].toLowerCase()}, daur ulang
                plastik, serta perdagangan khusus—melayani Indonesia dan 7 pasar
                internasional.
              </p>
            </div>

            <div className="mt-12 pt-8 border-t border-[#D8D3C8] grid grid-cols-2 sm:grid-cols-4 gap-6">
              <div>
                <div className="font-serif text-3xl font-bold text-[#0B2C59]">
                  {ASIA_GROUP_DATA.brand.foundedYear}
                </div>
                <div className="text-[11px] uppercase tracking-[0.16em] text-slate-500 mt-1">
                  Asal Sidodadi
                </div>
              </div>
              <div>
                <div className="font-serif text-3xl font-bold text-[#0B2C59]">
                  40+
                </div>
                <div className="text-[11px] uppercase tracking-[0.16em] text-slate-500 mt-1">
                  Tahun Pengalaman
                </div>
              </div>
              <div>
                <div className="font-serif text-3xl font-bold text-[#0B2C59]">
                  {ASIA_GROUP_DATA.subsidiaries.length}
                </div>
                <div className="text-[11px] uppercase tracking-[0.16em] text-slate-500 mt-1">
                  Entitas Beroperasi
                </div>
              </div>
              <div>
                <div className="font-serif text-3xl font-bold text-[#C8102E]">
                  {ASIA_GROUP_DATA.brand.exportMarkets.length}
                </div>
                <div className="text-[11px] uppercase tracking-[0.16em] text-slate-500 mt-1">
                  Negara Jangkauan
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 px-6 py-10 lg:py-16 lg:pl-10 flex flex-col justify-center">
            <div className="space-y-4">
              <div className="relative rounded-3xl overflow-hidden border-2 border-[#0B2C59]/15 shadow-xl bg-white">
                <img
                  src="/images/hero-building-hq.jpg"
                  alt="Kantor Pusat Manufaktur Modern Asia Group"
                  className="w-full h-64 sm:h-72 object-cover object-center"
                />
                <div className="absolute bottom-3 left-3 bg-[#0B2C59]/90 text-white px-3 py-1 rounded-full text-[10px] tracking-[0.15em] uppercase">
                  Kantor Pusat Manufaktur Modern
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-2xl overflow-hidden border border-[#D8D3C8] shadow-md h-32 sm:h-36 bg-white">
                  <img
                    src="/images/crops/div-asia-plastik.jpg"
                    alt="Fasilitas Daur Ulang PT Asia Plastik"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden border border-[#D8D3C8] shadow-md h-32 sm:h-36 bg-white">
                  <img
                    src={ASIA_GROUP_DATA.brand.heritageStore}
                    alt="Toko Asia Plastik 1962 di Sidodadi, Surabaya"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Chapter 01: About & Global Reach */}
      <section
        id="var-a-heritage"
        className="max-w-7xl mx-auto px-6 py-16 border-b border-[#D8D3C8]"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-5">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#C8102E]">
                Bab 01
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#0B2C59] mt-2">
                Tentang Asia Group
              </h2>
              <div className="w-12 h-1 bg-[#C8102E] mt-4" />
            </div>

            <div className="p-5 bg-white border border-[#D8D3C8]">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#0B2C59] mb-3">
                <Globe2 className="h-4 w-4 text-[#C8102E]" />
                Jejak Pasar Global
              </div>
              <div className="flex flex-wrap gap-1.5">
                {ASIA_GROUP_DATA.brand.exportMarkets.map((m) => (
                  <span
                    key={m}
                    className="text-xs px-2.5 py-1 bg-[#F7F5F0] border border-[#D8D3C8] text-slate-800"
                  >
                    {m}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-5 bg-white border border-[#D8D3C8]">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#0B2C59] mb-3">
                <Layers className="h-4 w-4 text-[#C8102E]" />
                Teknik &amp; Sektor Utama
              </div>
              <div className="flex flex-wrap gap-1.5 mb-3">
                {ASIA_GROUP_DATA.brand.techniques.map((t) => (
                  <span
                    key={t}
                    className="text-[11px] font-mono uppercase tracking-wider px-2.5 py-1 bg-[#0B2C59] text-white"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {ASIA_GROUP_DATA.brand.coreSectors.map((sector) => (
                  <span
                    key={sector}
                    className="text-xs px-2.5 py-1 bg-[#F7F5F0] border border-[#D8D3C8] text-slate-700"
                  >
                    {sector}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 columns-1 md:columns-2 gap-8 space-y-4 text-slate-700 leading-relaxed text-[15px]">
            {ASIA_GROUP_DATA.brand.aboutParagraphs.map((p, idx) => (
              <p
                key={idx}
                className={
                  idx === 0
                    ? "first-letter:font-serif first-letter:text-4xl first-letter:font-bold first-letter:text-[#0B2C59] first-letter:mr-1.5 first-letter:float-left"
                    : ""
                }
              >
                {p}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* Chapter 02: The Founder, Vision & Mission */}
      <section id="var-a-founder" className="bg-[#0B2C59] text-white py-16">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-4">
            <div className="border-4 border-white/20 p-2 bg-white/5">
              <img
                src={ASIA_GROUP_DATA.founder.photo}
                alt={ASIA_GROUP_DATA.founder.name}
                className="w-full aspect-square object-cover"
              />
            </div>
            <div className="mt-4 flex items-baseline justify-between border-b border-white/20 pb-3">
              <div>
                <div className="font-serif text-2xl font-bold">
                  {ASIA_GROUP_DATA.founder.name}
                </div>
                <div className="text-xs uppercase tracking-[0.18em] text-amber-300">
                  {ASIA_GROUP_DATA.founder.title}
                </div>
              </div>
              <span className="text-xs text-slate-300">
                {ASIA_GROUP_DATA.founder.birth}
              </span>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-8">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-amber-300">
                Bab 02 · Kepemimpinan
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl mt-2">
                Pendiri &amp; Filosofi Perusahaan
              </h2>
              <p className="mt-4 text-slate-200 leading-relaxed">
                {ASIA_GROUP_DATA.founder.bio}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="border-l-2 border-amber-400 pl-5 py-1 bg-white/5 p-5">
                <div className="text-[11px] uppercase tracking-[0.2em] text-amber-300 font-bold">
                  Visi
                </div>
                <p className="font-serif italic text-lg mt-2 leading-relaxed">
                  &ldquo;{ASIA_GROUP_DATA.founder.vision}&rdquo;
                </p>
              </div>
              <div className="border-l-2 border-[#C8102E] pl-5 py-1 bg-white/5 p-5">
                <div className="text-[11px] uppercase tracking-[0.2em] text-rose-300 font-bold">
                  Misi
                </div>
                <p className="font-serif italic text-lg mt-2 leading-relaxed">
                  &ldquo;{ASIA_GROUP_DATA.founder.mission}&rdquo;
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Chapter 03: Interactive Business Timeline */}
      <section
        id="var-a-timeline"
        className="max-w-7xl mx-auto px-6 py-16 border-b border-[#D8D3C8]"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#C8102E]">
              Bab 03 · 1982 — 2024
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#0B2C59] mt-2">
              Jejak Ekspansi Industri
            </h2>
          </div>
          <p className="text-sm text-slate-600 max-w-md">
            Pilih tahun tonggak sejarah untuk melihat bagaimana Asia Group
            berkembang di Surabaya, Sidoarjo, Jawa Tengah, Tangerang, dan
            Pasuruan.
          </p>
        </div>

        {/* Year Ribbon */}
        <div className="flex overflow-x-auto gap-2 pb-4 border-b border-[#D8D3C8] no-scrollbar">
          {ASIA_GROUP_DATA.timeline.map((item) => {
            const isActive = item.year === activeYear;
            return (
              <button
                key={item.year + item.entity}
                type="button"
                onClick={() => setActiveYear(item.year)}
                className={`px-5 py-3 text-left shrink-0 border transition cursor-pointer ${
                  isActive
                    ? "bg-[#0B2C59] text-white border-[#0B2C59]"
                    : "bg-white text-slate-800 border-[#D8D3C8] hover:border-[#0B2C59]"
                }`}
              >
                <div className="font-serif text-2xl font-bold">{item.year}</div>
                <div
                  className={`text-[11px] truncate max-w-[140px] ${
                    isActive ? "text-amber-300" : "text-slate-500"
                  }`}
                >
                  {item.entity}
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Milestone Spread */}
        <div className="mt-8 bg-white border border-[#D8D3C8] p-6 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-3 flex items-center justify-center bg-[#F7F5F0] p-6 border border-[#D8D3C8]">
            <img
              src={activeMilestone.logo}
              alt={activeMilestone.entity}
              className="max-h-32 w-auto object-contain mix-blend-multiply"
            />
          </div>
          <div className="md:col-span-9">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-serif text-4xl font-bold text-[#C8102E]">
                {activeMilestone.year}
              </span>
              <span className="text-xs uppercase tracking-[0.16em] px-2.5 py-1 bg-[#F7F5F0] border border-[#D8D3C8] text-[#0B2C59] font-semibold">
                {activeMilestone.category}
              </span>
              <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                <MapPin className="h-3.5 w-3.5" />
                {activeMilestone.location}
              </span>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl text-[#0B2C59] mt-3">
              {activeMilestone.entity}
              {activeMilestone.subtitle && (
                <span className="text-base font-sans font-normal text-slate-500 ml-2">
                  ({activeMilestone.subtitle})
                </span>
              )}
            </h3>
            <p className="mt-3 text-slate-700 text-base leading-relaxed">
              {activeMilestone.description}
            </p>
          </div>
        </div>
      </section>

      {/* Chapter 04: Three Business Pillars */}
      <section
        id="var-a-divisions"
        className="max-w-7xl mx-auto px-6 py-16 border-b border-[#D8D3C8]"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#C8102E]">
              Bab 04 · Kategori Bisnis
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#0B2C59] mt-2">
              Tiga Pilar Operasional Terintegrasi
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {(
              [
                { label: "Manufaktur Plastik", icon: Factory },
                { label: "Daur Ulang", icon: Recycle },
                { label: "Perusahaan Dagang", icon: Truck },
              ] as const
            ).map(({ label, icon: Icon }) => (
              <button
                key={label}
                type="button"
                onClick={() => setActiveCategory(label)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs uppercase tracking-[0.14em] font-semibold border transition cursor-pointer ${
                  activeCategory === label
                    ? "bg-[#C8102E] text-white border-[#C8102E]"
                    : "bg-white text-slate-700 border-[#D8D3C8] hover:border-[#0B2C59]"
                }`}
              >
                <Icon className="h-4 w-4" />
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Active Pillar Overview Banner */}
        {activeBusinessCategory && (
          <div className="mb-8 bg-[#EFECE4] border border-[#D8D3C8] p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#C8102E] font-bold">
                Pilar Aktif · {activeBusinessCategory.entities.length} Entitas
              </div>
              <p className="text-sm text-slate-700 mt-1 max-w-3xl leading-relaxed">
                {activeBusinessCategory.summary}
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5 shrink-0">
              {activeBusinessCategory.entities.map((entityName) => (
                <span
                  key={entityName}
                  className="text-xs font-medium px-2.5 py-1 bg-white border border-[#D8D3C8] text-[#0B2C59]"
                >
                  {entityName}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="space-y-8">
          {categorySubsidiaries.map((sub, i) => (
            <article
              key={sub.id}
              className="bg-white border border-[#D8D3C8] grid grid-cols-1 lg:grid-cols-12 overflow-hidden"
            >
              <div
                className={`lg:col-span-5 relative min-h-[260px] ${
                  i % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                <img
                  src={sub.photo}
                  alt={sub.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3 bg-white/95 p-2 border border-[#D8D3C8] shadow-sm">
                  <img
                    src={sub.logo}
                    alt={`Logo ${sub.name}`}
                    className="h-12 w-12 object-contain"
                  />
                </div>
              </div>

              <div className="lg:col-span-7 p-7 sm:p-9 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                    <span className="uppercase tracking-[0.18em] font-semibold text-[#C8102E]">
                      {sub.category} · Sejak {sub.established}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Building2 className="h-3.5 w-3.5" />
                      {sub.location}
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#0B2C59] mt-2">
                    {sub.name}
                  </h3>
                  <div className="text-xs font-semibold text-slate-500 mt-1">
                    {sub.tagline}
                  </div>
                  <p className="mt-3 text-slate-700 leading-relaxed">
                    {sub.summary}
                  </p>
                  <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {sub.highlights.map((h) => (
                      <li
                        key={h}
                        className="text-xs sm:text-sm text-slate-700 flex items-start gap-2 bg-[#F7F5F0] p-2.5 border border-[#E5E0D5]"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[#0B2C59] mt-1.5 shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E5E0D5] flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {sub.materialsOrFocus.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] font-mono uppercase tracking-wider px-2.5 py-1 bg-[#0B2C59] text-white"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="text-[11px] text-slate-500">
                    Sektor: {sub.sectors.join(" · ")}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Chapter 05: CSR, Customers & Certifications */}
      <section
        id="var-a-csr"
        className="max-w-7xl mx-auto px-6 py-16 border-b border-[#D8D3C8] space-y-16"
      >
        {/* CSR */}
        <div>
          <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-[#C8102E]">
            <HeartHandshake className="h-4 w-4" />
            Bab 05 · Tanggung Jawab Sosial Perusahaan (CSR)
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#0B2C59] mt-2 mb-8">
            Memberi Manfaat bagi Masyarakat &amp; Ekosistem Pesisir
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ASIA_GROUP_DATA.csrInitiatives.map((csr) => (
              <div
                key={csr.id}
                className="bg-white border border-[#D8D3C8] flex flex-col sm:flex-row overflow-hidden"
              >
                <img
                  src={csr.photo}
                  alt={csr.title}
                  className="sm:w-48 h-52 sm:h-auto object-cover shrink-0"
                />
                <div className="p-5 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#C8102E]">
                      {csr.entity}
                    </span>
                    <h3 className="font-serif text-lg font-bold text-[#0B2C59] mt-1">
                      {csr.title}
                    </h3>
                    <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                      {csr.details}
                    </p>
                  </div>
                  <div className="mt-4 pt-2 border-t border-[#E5E0D5] flex items-center justify-between text-[11px] text-slate-500">
                    <span>{csr.location}</span>
                    <span className="font-semibold text-[#0B2C59]">
                      {csr.metricBadge}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div>
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-[#C8102E]">
                <Award className="h-4 w-4" />
                Standar Terverifikasi
              </div>
              <h2 className="font-serif text-3xl text-[#0B2C59] mt-2">
                Sertifikasi Umum
              </h2>
            </div>
            <p className="text-xs text-slate-500">
              Klik sertifikat untuk melihat foto dokumen secara penuh dan detail
              registrasinya.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {ASIA_GROUP_DATA.certifications.map((cert) => (
              <button
                key={cert.id}
                type="button"
                onClick={() => {
                  setSelectedCertId(cert.id);
                  setLightboxCert(cert);
                }}
                className={`group text-left bg-white border p-3 transition cursor-pointer ${
                  selectedCertId === cert.id
                    ? "border-[#C8102E] ring-2 ring-[#C8102E]/20"
                    : "border-[#D8D3C8] hover:border-[#0B2C59]"
                }`}
              >
                <div className="relative aspect-[3/4] bg-slate-50 overflow-hidden border border-[#E5E0D5] mb-3">
                  <img
                    src={cert.image}
                    alt={cert.name}
                    className="w-full h-full object-contain group-hover:scale-[1.03] transition duration-300"
                  />
                  <span className="absolute bottom-2 right-2 h-7 w-7 rounded-full bg-[#0B2C59]/85 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition shadow">
                    <ZoomIn className="h-3.5 w-3.5" />
                  </span>
                </div>
                <div className="font-serif font-bold text-sm text-[#0B2C59]">
                  {cert.name}
                </div>
                <div className="text-[11px] text-slate-500 mt-0.5 truncate">
                  {cert.holder}
                </div>
              </button>
            ))}
          </div>

          {selectedCert && (
            <div className="mt-5 bg-white border-l-4 border-[#C8102E] p-5 border border-[#D8D3C8]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="font-serif text-xl font-bold text-[#0B2C59]">
                  {selectedCert.name} — {selectedCert.holder}
                </h4>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs bg-[#F7F5F0] px-2.5 py-1 border border-[#D8D3C8]">
                    ID: {selectedCert.identifier}
                  </span>
                  <button
                    type="button"
                    onClick={() => setLightboxCert(selectedCert)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] bg-[#0B2C59] text-white px-3 py-1 hover:bg-[#C8102E] transition cursor-pointer"
                  >
                    <ZoomIn className="h-3.5 w-3.5" />
                    Lihat Penuh
                  </button>
                </div>
              </div>
              <p className="text-sm text-slate-700 mt-2">{selectedCert.scope}</p>
              <p className="text-xs text-slate-500 mt-1">
                Diterbitkan oleh: {selectedCert.issuer}
              </p>
            </div>
          )}
        </div>

        {/* Customers */}
        <div className="bg-white border border-[#D8D3C8] p-6 sm:p-10 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4">
              <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#C8102E]">
                Pelanggan Kami
              </span>
              <h2 className="font-serif text-3xl text-[#0B2C59] mt-2">
                Dipercaya Merek Nasional &amp; Global Terkemuka
              </h2>
              <p className="text-sm text-slate-600 mt-3 leading-relaxed">
                Mulai dari FMCG, makanan &amp; minuman, produk susu, dan
                farmasi hingga cat, agribisnis, dan kosmetik di seluruh
                Indonesia serta pasar ekspor.
              </p>
              <button
                type="button"
                onClick={() => setShowCustomerList((prev) => !prev)}
                className="mt-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#0B2C59] border border-[#D8D3C8] px-3.5 py-2 hover:border-[#C8102E] hover:text-[#C8102E] transition cursor-pointer"
              >
                {showCustomerList
                  ? "Sembunyikan Daftar Klien"
                  : `Lihat Daftar ${ASIA_GROUP_DATA.customers.length} Klien`}
              </button>
            </div>
            <div className="lg:col-span-8 min-w-0 relative overflow-hidden py-2 marquee-wrapper space-y-4">
              <div className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-white to-transparent z-10" />
              <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-white to-transparent z-10" />

              {/* Baris 1: Bergulir ke kiri */}
              <div className="overflow-hidden">
                <div className="animate-marquee-left">
                  {[
                    ...ASIA_GROUP_DATA.customerLogos.slice(0, 20),
                    ...ASIA_GROUP_DATA.customerLogos.slice(0, 20),
                  ].map((brand, idx) => (
                    <div
                      key={`row1-${brand.name}-${idx}`}
                      className="w-36 sm:w-44 h-20 sm:h-24 mr-4 shrink-0 bg-white p-3 flex items-center justify-center"
                    >
                      <img
                        src={brand.image}
                        alt={brand.name}
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Baris 2: Bergulir ke kanan */}
              <div className="overflow-hidden">
                <div className="animate-marquee-right">
                  {[
                    ...ASIA_GROUP_DATA.customerLogos.slice(20, 40),
                    ...ASIA_GROUP_DATA.customerLogos.slice(20, 40),
                  ].map((brand, idx) => (
                    <div
                      key={`row2-${brand.name}-${idx}`}
                      className="w-36 sm:w-44 h-20 sm:h-24 mr-4 shrink-0 bg-white p-3 flex items-center justify-center"
                    >
                      <img
                        src={brand.image}
                        alt={brand.name}
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {showCustomerList && (
            <div className="pt-5 border-t border-[#E5E0D5] flex flex-wrap gap-2">
              {ASIA_GROUP_DATA.customers.map((customer) => (
                <span
                  key={customer}
                  className="text-xs px-2.5 py-1 bg-[#F7F5F0] border border-[#D8D3C8] text-slate-700"
                >
                  {customer}
                </span>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Chapter 06: Complete Product Lookbook */}
      <section id="var-a-gallery" className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#C8102E]">
              Bab 06 · Galeri Produk ({filteredProducts.length} dari{" "}
              {ASIA_GROUP_DATA.products.length})
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#0B2C59] mt-2">
              Portofolio Kemasan, Logistik &amp; Keselamatan Jalan
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {PRODUCT_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveProductCategory(category)}
                className={`px-3.5 py-2 text-[11px] uppercase tracking-[0.12em] font-semibold border transition cursor-pointer ${
                  activeProductCategory === category
                    ? "bg-[#0B2C59] text-white border-[#0B2C59]"
                    : "bg-white text-slate-700 border-[#D8D3C8] hover:border-[#0B2C59]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredProducts.map((prod) => (
            <figure
              key={prod.id}
              className="bg-white border border-[#D8D3C8] overflow-hidden group flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                  <img
                    src={prod.image}
                    alt={prod.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                </div>
                <figcaption className="p-4">
                  <div className="flex items-center justify-between gap-2 text-[10px] font-mono uppercase tracking-wider">
                    <span className="text-[#C8102E] font-bold">
                      {prod.material}
                    </span>
                    <span className="text-slate-400">{prod.category}</span>
                  </div>
                  <div className="font-serif font-bold text-base text-[#0B2C59] mt-1">
                    {prod.name}
                  </div>
                  <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                    {prod.description}
                  </p>
                </figcaption>
              </div>
              <div className="px-4 py-2.5 bg-[#F7F5F0] border-t border-[#E5E0D5] text-[11px] text-slate-600">
                {prod.entity}
              </div>
            </figure>
          ))}
        </div>
      </section>

      {/* Editorial Colophon Contact Footer */}
      <footer id="var-a-contact" className="bg-[#0B2C59] text-white">
        <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-7">
            <div className="text-[11px] uppercase tracking-[0.22em] text-amber-300 font-semibold">
              Hubungi Kami
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl mt-2">
              {ASIA_GROUP_DATA.contact.commitment}
            </h2>
          </div>
          <div className="md:col-span-5 space-y-2.5 text-sm bg-white/5 border border-white/15 p-6">
            <div className="flex items-start gap-2.5">
              <MapPin className="h-4 w-4 shrink-0 mt-0.5 text-amber-300" />
              <span>{ASIA_GROUP_DATA.contact.address}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-amber-300" />
              <span>
                T:{" "}
                <a
                  href={`tel:${ASIA_GROUP_DATA.contact.phone.replace(/\s+/g, "")}`}
                  className="underline decoration-white/40 hover:decoration-white"
                >
                  {ASIA_GROUP_DATA.contact.phone}
                </a>{" "}
                · F: {ASIA_GROUP_DATA.contact.fax}
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-amber-300" />
              <a
                href={`mailto:${ASIA_GROUP_DATA.contact.email}`}
                className="underline decoration-white/40 hover:decoration-white"
              >
                {ASIA_GROUP_DATA.contact.email}
              </a>
            </div>
            <div className="flex items-center gap-2.5 font-mono text-xs pt-1 text-amber-300">
              <Globe2 className="h-4 w-4 shrink-0" />
              <a
                href={`https://${ASIA_GROUP_DATA.contact.website}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                {ASIA_GROUP_DATA.contact.website}
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/15 bg-black/20">
          <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-300">
            <span>
              &copy; {new Date().getFullYear()} {ASIA_GROUP_DATA.contact.company}
              . Seluruh hak cipta dilindungi.
            </span>
            <span>Sidodadi 1962 · Rungkut Industri, Surabaya</span>
          </div>
        </div>
      </footer>
      {/* Certificate Fullscreen Lightbox Modal */}
      {lightboxCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Pratinjau penuh ${lightboxCert.name}`}
          onClick={() => setLightboxCert(null)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative bg-white max-w-4xl w-full max-h-[92vh] flex flex-col border border-[#D8D3C8] shadow-2xl overflow-hidden"
          >
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-[#D8D3C8] bg-[#F7F5F0]">
              <div className="min-w-0">
                <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#C8102E] font-bold">
                  {lightboxCert.holder} · ID: {lightboxCert.identifier}
                </div>
                <h3 className="font-serif text-lg sm:text-xl font-bold text-[#0B2C59] truncate">
                  {lightboxCert.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxCert(null)}
                aria-label="Tutup pratinjau sertifikat"
                className="p-2 border border-[#D8D3C8] bg-white text-slate-700 hover:bg-[#C8102E] hover:text-white hover:border-[#C8102E] transition cursor-pointer shrink-0"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative flex-1 overflow-auto bg-slate-100 flex items-center justify-center p-4 sm:p-6">
              <img
                src={lightboxCert.image}
                alt={lightboxCert.name}
                className="max-h-[72vh] w-auto max-w-full object-contain shadow-md bg-white"
              />
            </div>

            <div className="flex items-center justify-between gap-4 px-5 py-3 border-t border-[#D8D3C8] bg-white text-xs text-slate-600">
              <span className="truncate">
                Diterbitkan oleh: <strong>{lightboxCert.issuer}</strong>
              </span>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    const idx = ASIA_GROUP_DATA.certifications.findIndex(
                      (c) => c.id === lightboxCert.id
                    );
                    const prev =
                      ASIA_GROUP_DATA.certifications[
                        (idx - 1 + ASIA_GROUP_DATA.certifications.length) %
                          ASIA_GROUP_DATA.certifications.length
                      ];
                    setSelectedCertId(prev.id);
                    setLightboxCert(prev);
                  }}
                  aria-label="Sertifikat sebelumnya"
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-[#D8D3C8] hover:border-[#0B2C59] text-[#0B2C59] font-semibold cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Sebelumnya
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const idx = ASIA_GROUP_DATA.certifications.findIndex(
                      (c) => c.id === lightboxCert.id
                    );
                    const next =
                      ASIA_GROUP_DATA.certifications[
                        (idx + 1) % ASIA_GROUP_DATA.certifications.length
                      ];
                    setSelectedCertId(next.id);
                    setLightboxCert(next);
                  }}
                  aria-label="Sertifikat berikutnya"
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-[#D8D3C8] hover:border-[#0B2C59] text-[#0B2C59] font-semibold cursor-pointer"
                >
                  Berikutnya
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
