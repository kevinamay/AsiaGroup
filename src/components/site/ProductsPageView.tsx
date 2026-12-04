"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Search,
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
}[] = [
  {
    key: "Semua",
    label: "Semua Kategori",
    description: "Seluruh portofolio kemasan, industri, dan keselamatan jalan",
  },
  {
    key: "Kemasan Minuman & F&B",
    label: "Kemasan Minuman & F&B",
    description:
      "Galon air mineral PET, botol minuman segar/jus/kopi/susu kedelai/es doger, botol minyak goreng.",
  },
  {
    key: "Toples & Kemasan Makanan",
    label: "Toples & Kemasan Makanan",
    description:
      "Toples bumbu (garam, ketumbar, kaldu jamur, lada, cabai, kapulaga, bawang putih), cookies, kacang, dan pasta.",
  },
  {
    key: "Industri, Kimia & Logistik",
    label: "Industri, Kimia & Logistik",
    description:
      "Jeriken bahan kimia (Anti Foam), jeriken minyak goreng, ember cat (wall paint pails), palet plastik, dan keranjang industri.",
  },
  {
    key: "Infrastruktur & Keselamatan Jalan",
    label: "Infrastruktur & Keselamatan Jalan",
    description: "Road barrier (traffic block) dan traffic cone.",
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
    <div className="min-h-screen bg-[#FBF9F5] text-[#0F3460] flex flex-col">
      <div className="bg-gradient-to-b from-[#EFF6FF] via-[#F5F9FF] to-[#FBF9F5]">
        <SiteHeader />

        <section className="max-w-6xl mx-auto px-6 pt-12 sm:pt-16 pb-10 text-center space-y-5">
          <span className="inline-flex rounded-full bg-white border border-[#DBEAFE] text-[#2563EB] px-4 py-1.5 text-xs font-medium shadow-xs">
            Galeri Produk · {ASIA_GROUP_DATA.galleryProducts.length} Item
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl text-[#0F3460]">
            Portofolio Produk Asia Group
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Dokumentasi resmi kemasan minuman &amp; F&amp;B, toples bumbu dan
            makanan, wadah kimia &amp; logistik industri, hingga perlengkapan
            keselamatan jalan.
          </p>

          <div className="relative max-w-md mx-auto">
            <Search className="h-4 w-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari produk (galon, toples bumbu, palet)..."
              className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white border border-[#EAE4D7] text-sm focus:outline-none focus:border-[#2563EB]"
            />
          </div>

          <div className="flex flex-wrap justify-center gap-2 pt-1">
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
                  className={`px-4 py-1.5 rounded-full text-xs font-medium transition cursor-pointer ${
                    activeCategory === category.key
                      ? "bg-[#2563EB] text-white shadow-xs"
                      : "bg-white border border-[#EAE4D7] text-slate-600 hover:border-[#93C5FD]"
                  }`}
                >
                  {category.label} ({count})
                </button>
              );
            })}
          </div>
        </section>
      </div>

      <main className="flex-1 max-w-6xl w-full mx-auto px-6 py-8 space-y-6">
        {activeCategoryMeta && (
          <div className="rounded-2xl bg-white border border-[#EAE4D7] px-5 py-3.5 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-slate-600">
              <strong className="text-[#0F3460]">
                {activeCategoryMeta.label}:
              </strong>{" "}
              {activeCategoryMeta.description}
            </span>
            <span className="font-semibold text-[#2563EB]">
              Menampilkan {filteredProducts.length} item
            </span>
          </div>
        )}

        {filteredProducts.length === 0 ? (
          <div className="bg-white rounded-3xl border border-[#EAE4D7] p-12 text-center text-sm text-slate-500">
            Tidak ada produk yang cocok dengan pencarian &ldquo;{query}&rdquo;.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredProducts.map((prod) => (
              <figure
                key={prod.id}
                onClick={() => setLightboxItem(prod)}
                className="bg-white rounded-3xl border border-[#EAE4D7] p-3 hover:border-[#93C5FD] hover:shadow-md transition cursor-pointer flex flex-col justify-between group"
              >
                <div>
                  <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-[#FBF9F5]">
                    <img
                      src={prod.image}
                      alt={prod.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                    <span className="absolute top-2.5 left-2.5 rounded-full bg-white/95 px-2.5 py-0.5 text-[10px] font-semibold text-[#0F3460] shadow-xs">
                      {prod.material}
                    </span>
                    <span className="absolute bottom-2.5 right-2.5 h-7 w-7 rounded-full bg-[#0F3460]/85 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition shadow">
                      <ZoomIn className="h-3.5 w-3.5" />
                    </span>
                  </div>
                  <figcaption className="p-2.5 pt-3">
                    <span className="text-[10px] font-semibold text-[#2563EB]">
                      {prod.category}
                    </span>
                    <h3 className="font-serif text-base text-[#0F3460] mt-0.5">
                      {prod.name}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      {prod.description}
                    </p>
                  </figcaption>
                </div>
                <div className="px-2.5 pb-1 pt-2 border-t border-[#F0EAE0] text-[11px] text-slate-400">
                  {prod.entity}
                </div>
              </figure>
            ))}
          </div>
        )}
      </main>

      <SiteFooter />

      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Foto produk ${lightboxItem.name}`}
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-50 bg-[#0F3460]/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative bg-white max-w-4xl w-full max-h-[92vh] flex flex-col rounded-3xl border border-[#DCE6F2] shadow-2xl overflow-hidden"
          >
            <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-[#EAE4D7] bg-[#FBF9F5]">
              <div className="min-w-0">
                <div className="text-xs font-medium text-[#2563EB]">
                  {lightboxItem.category} · {lightboxItem.material}
                </div>
                <h3 className="font-serif text-lg sm:text-xl text-[#0F3460] truncate">
                  {lightboxItem.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Tutup foto produk"
                className="p-2 rounded-full border border-[#DCE6F2] bg-white text-[#0F3460] hover:bg-[#EFF6FF] transition cursor-pointer shrink-0"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative flex-1 overflow-auto bg-[#F4F7FB] flex items-center justify-center p-5">
              <img
                src={lightboxItem.image}
                alt={lightboxItem.name}
                className="max-h-[68vh] w-auto max-w-full object-contain rounded-xl shadow-sm bg-white"
              />
            </div>

            <div className="px-6 py-4 border-t border-[#EAE4D7] bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-600">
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
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-[#DCE6F2] hover:bg-[#EFF6FF] text-[#0F3460] font-medium cursor-pointer"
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
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-[#DCE6F2] hover:bg-[#EFF6FF] text-[#0F3460] font-medium cursor-pointer"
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
