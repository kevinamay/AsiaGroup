"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, Building2, Factory, Recycle, Truck } from "lucide-react";
import { ASIA_GROUP_DATA } from "@/data/asiaGroupData";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";

type CategoryName = "Manufaktur Plastik" | "Daur Ulang" | "Perusahaan Dagang";

const SLUG_TO_CATEGORY: Record<string, CategoryName> = {
  manufaktur: "Manufaktur Plastik",
  "daur-ulang": "Daur Ulang",
  "perusahaan-dagang": "Perusahaan Dagang",
};

const CATEGORY_TO_SLUG: Record<CategoryName, string> = {
  "Manufaktur Plastik": "manufaktur",
  "Daur Ulang": "daur-ulang",
  "Perusahaan Dagang": "perusahaan-dagang",
};

export function BusinessLinesView() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const slug = searchParams.get("pilar") ?? "";
  const activeCategory: CategoryName =
    SLUG_TO_CATEGORY[slug] ?? "Manufaktur Plastik";

  const handleSelectCategory = (category: CategoryName) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("pilar", CATEGORY_TO_SLUG[category]);
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const activeBusinessCategory = ASIA_GROUP_DATA.businessCategories.find(
    (c) => c.name === activeCategory
  );

  const categorySubsidiaries = ASIA_GROUP_DATA.subsidiaries.filter(
    (s) => s.category === activeCategory
  );

  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#111827] selection:bg-[#0B2C59] selection:text-white flex flex-col">
      <SiteHeader />

      <main className="flex-1">
        <section className="border-b border-[#D8D3C8] bg-[#EFECE4]/60">
          <div className="max-w-7xl mx-auto px-6 py-14">
            <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#C8102E] font-bold">
              Lini Bisnis · 3 Pilar &amp; 7 Entitas
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl text-[#0B2C59] mt-2">
              Tiga Pilar Operasional Terintegrasi
            </h1>
            <p className="mt-4 text-slate-700 max-w-2xl leading-relaxed">
              Dari manufaktur plastik injection &amp; blow moulding, pusat daur
              ulang sirkular 15 hektare, hingga distribusi resin, mesin
              blow-molding, dan rekayasa geosintetik.
            </p>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-6 py-14">
          <div className="flex flex-wrap gap-2 mb-8">
            {(
              [
                { label: "Manufaktur Plastik", en: "Plastic Manufacture", icon: Factory },
                { label: "Daur Ulang", en: "Recycling", icon: Recycle },
                { label: "Perusahaan Dagang", en: "Trading Company", icon: Truck },
              ] as const
            ).map(({ label, en, icon: Icon }) => (
              <button
                key={label}
                type="button"
                onClick={() => handleSelectCategory(label)}
                className={`inline-flex items-center gap-2 px-5 py-3 text-xs uppercase tracking-[0.14em] font-semibold border transition cursor-pointer ${
                  activeCategory === label
                    ? "bg-[#C8102E] text-white border-[#C8102E]"
                    : "bg-white text-slate-700 border-[#D8D3C8] hover:border-[#0B2C59]"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{en}</span>
                <span className="opacity-75">({label})</span>
              </button>
            ))}
          </div>

          {activeBusinessCategory && (
            <div className="mb-8 bg-[#EFECE4] border border-[#D8D3C8] p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#C8102E] font-bold">
                  Pilar Aktif · {activeBusinessCategory.entities.length} Anak Perusahaan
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
                    <h2 className="font-serif text-2xl sm:text-3xl text-[#0B2C59] mt-2">
                      {sub.name}
                    </h2>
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

          <div className="mt-10 flex justify-end">
            <Link
              href="/produk"
              className="inline-flex items-center gap-2 bg-[#0B2C59] text-white px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#C8102E] transition"
            >
              Lihat Katalog Produk (24 Item)
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
