"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Coffee,
  PackageCheck,
  Search,
  ShieldAlert,
  Utensils,
  Warehouse,
  X,
  ZoomIn,
} from "lucide-react";
import {
  ASIA_GROUP_DATA,
  GalleryProductCategory,
  GalleryProductItem,
} from "@/data/asiaGroupData";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";

type CategoryFilter = "Semua" | GalleryProductCategory;

const GALLERY_CATEGORIES: {
  key: CategoryFilter;
  label: string;
  description: string;
  icon: typeof PackageCheck;
}[] = [
  {
    key: "Semua",
    label: "Semua Kategori",
    description: "Seluruh portofolio kemasan, industri, dan keselamatan jalan",
    icon: PackageCheck,
  },
  {
    key: "Kemasan Minuman & F&B",
    label: "Kemasan Minuman & F&B",
    description:
      "Galon air mineral PET, botol minuman segar/jus/kopi/susu kedelai/es doger, botol minyak goreng.",
    icon: Coffee,
  },
  {
    key: "Toples & Kemasan Makanan",
    label: "Toples & Kemasan Makanan",
    description:
      "Toples bumbu (garam, ketumbar, kaldu jamur, lada, cabai, kapulaga, bawang putih), cookies, kacang, dan pasta.",
    icon: Utensils,
  },
  {
    key: "Industri, Kimia & Logistik",
    label: "Industri, Kimia & Logistik",
    description:
      "Jeriken bahan kimia (Anti Foam), jeriken minyak goreng, ember cat (wall paint pails), palet plastik, dan keranjang industri.",
    icon: Warehouse,
  },
  {
    key: "Infrastruktur & Keselamatan Jalan",
    label: "Infrastruktur & Keselamatan Jalan",
    description: "Road barrier (traffic block) dan traffic cone.",
    icon: ShieldAlert,
  },
];

export function ProductsPageView() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("Semua");
  const [query, setQuery] = useState("");
  const [lightboxItem, setLightboxItem] = useState<GalleryProductItem | null>(
    null
  );

  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxItem(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxItem]);

  const filteredProducts = useMemo(() => {
    return ASIA_GROUP_DATA.galleryProducts.filter((p) => {
      if (activeCategory !== "Semua" && p.category !== activeCategory) {
        return false;
      }
      if (query.trim()) {
        const q = query.toLowerCase();
        return (
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.material.toLowerCase().includes(q) ||
          p.entity.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [activeCategory, query]);

  const activeCategoryMeta = GALLERY_CATEGORIES.find(
    (c) => c.key === activeCategory
  );

  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#111827] selection:bg-[#0B2C59] selection:text-white flex flex-col">
      <SiteHeader />

      <main className="flex-1">
        {/* Page Title Banner */}
        <section className="border-b border-[#D8D3C8] bg-[#EFECE4]/60">
          <div className="max-w-7xl mx-auto px-6 py-14 space-y-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div>
                <span className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.22em] text-[#C8102E] font-bold">
                  <span className="h-2 w-2 bg-[#C8102E]" />
                  Galeri Produk · Dokumentasi Resmi
                </span>
                <h1 className="font-serif text-4xl sm:text-5xl text-[#0B2C59] mt-3 leading-tight">
                  Portofolio Produk{" "}
                  <span className="italic font-normal text-slate-700">
                    Asia Group
                  </span>
                </h1>
                <p className="mt-4 text-slate-700 max-w-2xl leading-relaxed">
                  Dokumentasi produk manufaktur Asia Group mulai dari kemasan
                  minuman &amp; F&amp;B, toples bumbu dan makanan, wadah kimia
                  serta logistik industri, hingga perlengkapan keselamatan jalan.
                </p>
              </div>

              <div className="bg-white border border-[#D8D3C8] px-5 py-4 shrink-0">
                <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#C8102E] font-bold">
                  Total Katalog
                </div>
                <div className="font-serif text-2xl font-bold text-[#0B2C59] mt-1">
                  {ASIA_GROUP_DATA.galleryProducts.length} Item · 4 Kategori
                </div>
                <div className="text-xs text-slate-500 mt-0.5">
                  Klik foto untuk pratinjau penuh
                </div>
              </div>
            </div>

            {/* 4 Category Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {GALLERY_CATEGORIES.slice(1).map((cat) => {
                const Icon = cat.icon;
                const count = ASIA_GROUP_DATA.galleryProducts.filter(
                  (p) => p.category === cat.key
                ).length;
                const isSelected = activeCategory === cat.key;
                return (
                  <button
                    key={cat.key}
                    type="button"
                    onClick={() => setActiveCategory(cat.key)}
                    className={`text-left bg-white border p-5 transition cursor-pointer flex flex-col justify-between ${
                      isSelected
                        ? "border-[#C8102E] ring-2 ring-[#C8102E]/15"
                        : "border-[#D8D3C8] hover:border-[#0B2C59]"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between text-[#C8102E]">
                        <Icon className="h-4 w-4" />
                        <span className="font-mono text-[11px] font-bold">
                          {count} Produk
                        </span>
                      </div>
                      <h2 className="font-serif text-lg font-bold text-[#0B2C59] mt-2">
                        {cat.label}
                      </h2>
                      <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                        {cat.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Filter Bar + Product Grid */}
        <section className="max-w-7xl mx-auto px-6 py-12">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
            <div className="flex flex-wrap gap-2">
              {GALLERY_CATEGORIES.map((category) => {
                const count =
                  category.key === "Semua"
                    ? ASIA_GROUP_DATA.galleryProducts.length
                    : ASIA_GROUP_DATA.galleryProducts.filter(
                        (p) => p.category === category.key
                      ).length;
                return (
                  <button
                    key={category.key}
                    type="button"
                    onClick={() => setActiveCategory(category.key)}
                    className={`px-3.5 py-2 text-[11px] uppercase tracking-[0.12em] font-semibold border transition cursor-pointer ${
                      activeCategory === category.key
                        ? "bg-[#0B2C59] text-white border-[#0B2C59]"
                        : "bg-white text-slate-700 border-[#D8D3C8] hover:border-[#0B2C59]"
                    }`}
                  >
                    {category.label} ({count})
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari galon, toples bumbu, palet..."
                className="w-full pl-9 pr-3 py-2 text-xs bg-white border border-[#D8D3C8] focus:outline-none focus:border-[#0B2C59]"
              />
            </div>
          </div>

          {activeCategoryMeta && (
            <div className="mb-6 bg-white border border-[#D8D3C8] px-5 py-3.5 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="text-slate-700">
                <strong className="text-[#0B2C59]">
                  {activeCategoryMeta.label}:
                </strong>{" "}
                {activeCategoryMeta.description}
              </span>
              <span className="font-mono text-[#C8102E] font-bold">
                Menampilkan {filteredProducts.length} item
              </span>
            </div>
          )}

          {filteredProducts.length === 0 ? (
            <div className="bg-white border border-[#D8D3C8] p-12 text-center text-sm text-slate-500">
              Tidak ada produk yang cocok dengan pencarian &ldquo;{query}
              &rdquo;.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {filteredProducts.map((prod) => (
                <figure
                  key={prod.id}
                  onClick={() => setLightboxItem(prod)}
                  className="bg-white border border-[#D8D3C8] hover:border-[#0B2C59] overflow-hidden group flex flex-col justify-between cursor-pointer transition"
                >
                  <div>
                    <div className="relative aspect-[4/3] overflow-hidden bg-slate-100 border-b border-[#E5E0D5]">
                      <img
                        src={prod.image}
                        alt={prod.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                      />
                      <span className="absolute top-2.5 left-2.5 bg-[#0B2C59]/90 text-white text-[10px] font-mono uppercase tracking-wider px-2 py-0.5">
                        {prod.material}
                      </span>
                      <span className="absolute bottom-2.5 right-2.5 h-7 w-7 rounded-full bg-[#0B2C59]/85 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition shadow">
                        <ZoomIn className="h-3.5 w-3.5" />
                      </span>
                    </div>
                    <figcaption className="p-4">
                      <div className="text-[10px] font-mono uppercase tracking-wider text-[#C8102E] font-bold">
                        {prod.category}
                      </div>
                      <h3 className="font-serif font-bold text-base text-[#0B2C59] mt-1">
                        {prod.name}
                      </h3>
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
          )}
        </section>
      </main>

      <SiteFooter />

      {/* Product Lightbox Modal */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Foto produk ${lightboxItem.name}`}
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative bg-white max-w-4xl w-full max-h-[92vh] flex flex-col border border-[#D8D3C8] shadow-2xl overflow-hidden"
          >
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-[#D8D3C8] bg-[#F7F5F0]">
              <div className="min-w-0">
                <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#C8102E] font-bold">
                  {lightboxItem.category} · {lightboxItem.material}
                </div>
                <h3 className="font-serif text-lg sm:text-xl font-bold text-[#0B2C59] truncate">
                  {lightboxItem.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Tutup foto produk"
                className="p-2 border border-[#D8D3C8] bg-white text-slate-700 hover:bg-[#C8102E] hover:text-white hover:border-[#C8102E] transition cursor-pointer shrink-0"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative flex-1 overflow-auto bg-slate-100 flex items-center justify-center p-4 sm:p-6">
              <img
                src={lightboxItem.image}
                alt={lightboxItem.name}
                className="max-h-[68vh] w-auto max-w-full object-contain shadow-md bg-white"
              />
            </div>

            <div className="px-5 py-3.5 border-t border-[#D8D3C8] bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-600">
              <div>
                <p className="text-slate-700">{lightboxItem.description}</p>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  Diproduksi oleh: <strong>{lightboxItem.entity}</strong>
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    const idx = filteredProducts.findIndex(
                      (p) => p.id === lightboxItem.id
                    );
                    const prev =
                      filteredProducts[
                        (idx - 1 + filteredProducts.length) %
                          filteredProducts.length
                      ];
                    if (prev) setLightboxItem(prev);
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-[#D8D3C8] hover:border-[#0B2C59] text-[#0B2C59] font-semibold cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Sebelumnya
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const idx = filteredProducts.findIndex(
                      (p) => p.id === lightboxItem.id
                    );
                    const next =
                      filteredProducts[(idx + 1) % filteredProducts.length];
                    if (next) setLightboxItem(next);
                  }}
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
