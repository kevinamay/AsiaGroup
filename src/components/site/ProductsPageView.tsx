"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { ASIA_GROUP_DATA } from "@/data/asiaGroupData";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";

const PRODUCT_CATEGORIES = [
  "Semua",
  "Galon & Minuman",
  "Jerigen & Pail",
  "Logistik & Industri",
  "Keselamatan Jalan",
  "Toples Makanan & Bumbu",
] as const;

export function ProductsPageView() {
  const [activeCategory, setActiveCategory] =
    useState<(typeof PRODUCT_CATEGORIES)[number]>("Semua");
  const [query, setQuery] = useState("");

  const filteredProducts = useMemo(() => {
    return ASIA_GROUP_DATA.products.filter((p) => {
      if (activeCategory !== "Semua" && p.category !== activeCategory) {
        return false;
      }
      if (query.trim()) {
        const q = query.toLowerCase();
        return (
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.material.toLowerCase().includes(q) ||
          p.entity.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [activeCategory, query]);

  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#111827] selection:bg-[#0B2C59] selection:text-white flex flex-col">
      <SiteHeader />

      <main className="flex-1">
        <section className="border-b border-[#D8D3C8] bg-[#EFECE4]/60">
          <div className="max-w-7xl mx-auto px-6 py-14">
            <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#C8102E] font-bold">
              Portofolio Produk · {ASIA_GROUP_DATA.products.length} Katalog Resmi
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl text-[#0B2C59] mt-2">
              Kemasan, Logistik &amp; Keselamatan Jalan
            </h1>
            <p className="mt-4 text-slate-700 max-w-2xl leading-relaxed">
              Diproduksi menggunakan teknologi injection moulding dan blow
              moulding berstandar ISO 9001:2015, HACCP, Halal, dan Food Grade.
            </p>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-6 py-12">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
            <div className="flex flex-wrap gap-2">
              {PRODUCT_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 text-[11px] uppercase tracking-[0.12em] font-semibold border transition cursor-pointer ${
                    activeCategory === category
                      ? "bg-[#0B2C59] text-white border-[#0B2C59]"
                      : "bg-white text-slate-700 border-[#D8D3C8] hover:border-[#0B2C59]"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari produk atau polimer..."
                className="w-full pl-9 pr-3 py-2 text-xs bg-white border border-[#D8D3C8] focus:outline-none focus:border-[#0B2C59]"
              />
            </div>
          </div>

          <div className="text-xs text-slate-500 mb-5">
            Menampilkan {filteredProducts.length} dari{" "}
            {ASIA_GROUP_DATA.products.length} produk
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
      </main>

      <SiteFooter />
    </div>
  );
}
