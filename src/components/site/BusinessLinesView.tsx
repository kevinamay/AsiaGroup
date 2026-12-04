"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  ArrowRight,
  Building2,
  Calendar,
  CheckCircle2,
  Factory,
  Layers,
  Package,
  Recycle,
  Truck,
} from "lucide-react";
import { ASIA_GROUP_DATA } from "@/data/asiaGroupData";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";

type CategoryName = "Manufaktur Plastik" | "Daur Ulang" | "Perusahaan Dagang";
type TabFilter = "Semua" | CategoryName;

const SLUG_TO_CATEGORY: Record<string, TabFilter> = {
  semua: "Semua",
  manufaktur: "Manufaktur Plastik",
  "daur-ulang": "Daur Ulang",
  "perusahaan-dagang": "Perusahaan Dagang",
};

const CATEGORY_TO_SLUG: Record<TabFilter, string> = {
  Semua: "semua",
  "Manufaktur Plastik": "manufaktur",
  "Daur Ulang": "daur-ulang",
  "Perusahaan Dagang": "perusahaan-dagang",
};

const PILLAR_META: {
  key: CategoryName;
  number: string;
  englishTitle: string;
  indonesianTitle: string;
  icon: typeof Factory;
}[] = [
  {
    key: "Manufaktur Plastik",
    number: "Kategori 1",
    englishTitle: "Plastic Manufacture",
    indonesianTitle: "Manufaktur Plastik",
    icon: Factory,
  },
  {
    key: "Daur Ulang",
    number: "Kategori 2",
    englishTitle: "Recycling",
    indonesianTitle: "Daur Ulang Plastik",
    icon: Recycle,
  },
  {
    key: "Perusahaan Dagang",
    number: "Kategori 3",
    englishTitle: "Trading Company",
    indonesianTitle: "Perusahaan Perdagangan",
    icon: Truck,
  },
];

export function BusinessLinesView() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const slug = searchParams.get("pilar") ?? "";
  const activeTab: TabFilter = SLUG_TO_CATEGORY[slug] ?? "Semua";

  const handleSelectTab = (tab: TabFilter) => {
    const params = new URLSearchParams(searchParams.toString());
    if (tab === "Semua") {
      params.delete("pilar");
    } else {
      params.set("pilar", CATEGORY_TO_SLUG[tab]);
    }
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const visiblePillars =
    activeTab === "Semua"
      ? PILLAR_META
      : PILLAR_META.filter((p) => p.key === activeTab);

  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#111827] selection:bg-[#0B2C59] selection:text-white flex flex-col">
      <SiteHeader />

      <main className="flex-1">
        {/* Page Header Banner */}
        <section className="border-b border-[#D8D3C8] bg-[#EFECE4]/60">
          <div className="max-w-7xl mx-auto px-6 py-14 space-y-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div>
                <span className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.22em] text-[#C8102E] font-bold">
                  <span className="h-2 w-2 bg-[#C8102E]" />
                  Lini Bisnis &amp; Anak Perusahaan
                </span>
                <h1 className="font-serif text-4xl sm:text-5xl text-[#0B2C59] mt-3 leading-tight">
                  Tiga Pilar Bisnis &amp;{" "}
                  <span className="italic font-normal text-slate-700">
                    Tujuh Anak Perusahaan Aktif
                  </span>
                </h1>
                <p className="mt-4 text-slate-700 max-w-2xl leading-relaxed">
                  Profil lengkap setiap unit usaha Asia Group di bidang{" "}
                  <strong>Plastic Manufacture</strong>,{" "}
                  <strong>Recycling</strong>, dan{" "}
                  <strong>Trading Company</strong>—beroperasi terpadu dari
                  Surabaya, Sidoarjo, Pasuruan, hingga Tangerang.
                </p>
              </div>

              <div className="bg-white border border-[#D8D3C8] px-5 py-4 shrink-0">
                <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#C8102E] font-bold">
                  Struktur Ekosistem
                </div>
                <div className="font-serif text-2xl font-bold text-[#0B2C59] mt-1">
                  3 Kategori · 7 Entitas
                </div>
                <div className="text-xs text-slate-500 mt-0.5">
                  Jawa Timur &amp; Jawa Barat
                </div>
              </div>
            </div>

            {/* 3 Pillar Quick Overview Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {PILLAR_META.map((pillar) => {
                const Icon = pillar.icon;
                const catData = ASIA_GROUP_DATA.businessCategories.find(
                  (c) => c.name === pillar.key
                );
                const selected = activeTab === pillar.key;
                return (
                  <button
                    key={pillar.key}
                    type="button"
                    onClick={() => handleSelectTab(pillar.key)}
                    className={`text-left bg-white border p-5 transition cursor-pointer flex items-start gap-4 ${
                      selected
                        ? "border-[#C8102E] ring-2 ring-[#C8102E]/15"
                        : "border-[#D8D3C8] hover:border-[#0B2C59]"
                    }`}
                  >
                    <img
                      src={catData?.coverPhoto ?? "/images/crops/cat-manufacture.jpg"}
                      alt={pillar.englishTitle}
                      className="w-16 h-16 object-cover border border-[#E5E0D5] shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.16em] text-[#C8102E] font-bold">
                        <Icon className="h-3.5 w-3.5" />
                        {pillar.number}
                      </div>
                      <div className="font-serif text-lg font-bold text-[#0B2C59] mt-0.5">
                        {pillar.englishTitle}
                      </div>
                      <div className="text-[11px] text-slate-500 mt-1 truncate">
                        {catData?.entities.join(" · ")}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Interactive Category Tabs + Full Subsidiary Profiles */}
        <section className="max-w-7xl mx-auto px-6 py-12 space-y-14">
          {/* Category Tab Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#D8D3C8]">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => handleSelectTab("Semua")}
                className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs uppercase tracking-[0.14em] font-semibold border transition cursor-pointer ${
                  activeTab === "Semua"
                    ? "bg-[#0B2C59] text-white border-[#0B2C59]"
                    : "bg-white text-slate-700 border-[#D8D3C8] hover:border-[#0B2C59]"
                }`}
              >
                <Layers className="h-4 w-4" />
                Semua Kategori (7)
              </button>

              {PILLAR_META.map((pillar) => {
                const Icon = pillar.icon;
                const count = ASIA_GROUP_DATA.subsidiaries.filter(
                  (s) => s.category === pillar.key
                ).length;
                const isActive = activeTab === pillar.key;
                return (
                  <button
                    key={pillar.key}
                    type="button"
                    onClick={() => handleSelectTab(pillar.key)}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs uppercase tracking-[0.14em] font-semibold border transition cursor-pointer ${
                      isActive
                        ? "bg-[#C8102E] text-white border-[#C8102E]"
                        : "bg-white text-slate-700 border-[#D8D3C8] hover:border-[#0B2C59]"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>
                      {pillar.number}: {pillar.englishTitle} ({count})
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sub-Sections per Visible Pillar */}
          <div className="space-y-16">
            {visiblePillars.map((pillar) => {
              const Icon = pillar.icon;
              const catInfo = ASIA_GROUP_DATA.businessCategories.find(
                (c) => c.name === pillar.key
              );
              const entities = ASIA_GROUP_DATA.subsidiaries.filter(
                (s) => s.category === pillar.key
              );

              return (
                <div key={pillar.key} className="space-y-8">
                  {/* Category Sub-Section Header */}
                  <div className="bg-[#0B2C59] text-white p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div>
                      <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-amber-300 font-bold">
                        <Icon className="h-4 w-4" />
                        {pillar.number} · {pillar.indonesianTitle}
                      </div>
                      <h2 className="font-serif text-3xl sm:text-4xl mt-1.5">
                        {pillar.englishTitle}
                      </h2>
                      {catInfo && (
                        <p className="text-sm text-slate-200 mt-2 max-w-3xl leading-relaxed">
                          {catInfo.summary}
                        </p>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-1.5 shrink-0">
                      {entities.map((ent) => (
                        <span
                          key={ent.id}
                          className="text-xs font-mono px-3 py-1.5 bg-white/10 border border-white/20 text-white"
                        >
                          {ent.name}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Subsidiary Detailed Cards */}
                  <div className="space-y-10">
                    {entities.map((sub, idx) => (
                      <article
                        key={sub.id}
                        id={sub.id}
                        className="bg-white border border-[#D8D3C8] overflow-hidden scroll-mt-24"
                      >
                        {/* Card Top Metadata Ribbon */}
                        <div className="bg-[#EFECE4] border-b border-[#D8D3C8] px-6 py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
                          <div className="flex items-center gap-3">
                            <span className="font-mono font-bold uppercase tracking-[0.16em] text-[#C8102E]">
                              {pillar.englishTitle} · 0{idx + 1}
                            </span>
                            <span className="text-slate-400">|</span>
                            <span className="inline-flex items-center gap-1.5 font-semibold text-[#0B2C59]">
                              <Calendar className="h-3.5 w-3.5 text-[#C8102E]" />
                              Berdiri {sub.established}
                            </span>
                          </div>
                          <span className="inline-flex items-center gap-1.5 text-slate-600">
                            <Building2 className="h-3.5 w-3.5 text-[#0B2C59]" />
                            {sub.location}
                          </span>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-12">
                          {/* Left Column: Photo + Official Logo + Quick Specs */}
                          <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-[#D8D3C8] flex flex-col justify-between bg-[#F7F5F0]/50">
                            <div className="relative h-64 sm:h-72 lg:h-80 overflow-hidden bg-slate-100 border-b border-[#D8D3C8]">
                              <img
                                src={sub.photo}
                                alt={sub.name}
                                className="w-full h-full object-cover"
                              />
                              <div className="absolute top-3 left-3 bg-white p-2 border border-[#D8D3C8] shadow-sm">
                                <img
                                  src={sub.logo}
                                  alt={`Logo ${sub.name}`}
                                  className="h-12 w-12 object-contain"
                                />
                              </div>
                            </div>

                            <div className="p-6 space-y-5 flex-1 flex flex-col justify-between">
                              <div>
                                <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#C8102E] font-bold mb-2.5">
                                  Poin Utama &amp; Kapabilitas
                                </div>
                                <ul className="space-y-2">
                                  {sub.highlights.map((h) => (
                                    <li
                                      key={h}
                                      className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 bg-white p-2.5 border border-[#E5E0D5]"
                                    >
                                      <CheckCircle2 className="h-4 w-4 text-[#C8102E] shrink-0 mt-0.5" />
                                      <span>{h}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>

                              <div className="pt-4 border-t border-[#D8D3C8] space-y-3">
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
                                <div className="text-xs text-slate-600">
                                  <strong className="text-[#0B2C59]">
                                    Sektor:
                                  </strong>{" "}
                                  {sub.sectors.join(" · ")}
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Right Column: Full Company Narrative & Product Scope */}
                          <div className="lg:col-span-7 p-6 sm:p-9 flex flex-col justify-between space-y-6">
                            <div>
                              <div className="flex items-center justify-between gap-4">
                                <div>
                                  <h3 className="font-serif text-3xl sm:text-4xl text-[#0B2C59]">
                                    {sub.name}
                                  </h3>
                                  <div className="text-xs font-mono uppercase tracking-[0.14em] text-[#C8102E] font-semibold mt-1">
                                    {sub.shortName} · {sub.tagline}
                                  </div>
                                </div>
                              </div>

                              <div className="mt-6 space-y-4 text-slate-700 text-[15px] leading-relaxed">
                                {sub.fullParagraphs.map((paragraph, pIdx) => (
                                  <p
                                    key={pIdx}
                                    className={
                                      pIdx === 0
                                        ? "border-l-4 border-[#C8102E] pl-4 text-slate-800 font-medium"
                                        : ""
                                    }
                                  >
                                    {paragraph}
                                  </p>
                                ))}
                              </div>
                            </div>

                            {sub.productList && sub.productList.length > 0 && (
                              <div className="bg-[#F7F5F0] border border-[#D8D3C8] p-5">
                                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#0B2C59] mb-3">
                                  <Package className="h-4 w-4 text-[#C8102E]" />
                                  Produk &amp; Layanan Utama ({sub.productList.length})
                                </div>
                                <div className="flex flex-wrap gap-1.5">
                                  {sub.productList.map((prod) => (
                                    <span
                                      key={prod}
                                      className="text-xs px-2.5 py-1 bg-white border border-[#D8D3C8] text-slate-800"
                                    >
                                      {prod}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom Navigation to Produk */}
          <div className="bg-[#EFECE4] border border-[#D8D3C8] p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <div className="font-serif text-2xl font-bold text-[#0B2C59]">
                Ingin Melihat Katalog Produk Lengkap?
              </div>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Jelajahi 24 jenis produk kemasan, palet logistik, keselamatan
                jalan, dan toples makanan dari Asia Group.
              </p>
            </div>
            <Link
              href="/produk"
              className="inline-flex items-center gap-2 bg-[#0B2C59] text-white px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#C8102E] transition shrink-0"
            >
              Lihat Katalog Produk
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
