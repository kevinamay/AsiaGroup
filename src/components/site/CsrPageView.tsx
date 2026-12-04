"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Recycle,
  X,
  ZoomIn,
} from "lucide-react";
import {
  ASIA_GROUP_DATA,
  CsrCategory,
  CsrInitiative,
} from "@/data/asiaGroupData";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";

type CategoryFilter = "Semua" | CsrCategory;

const CSR_FILTERS: {
  key: CategoryFilter;
  label: string;
}[] = [
  { key: "Semua", label: "Semua Program" },
  { key: "Lingkungan", label: "Pilar Lingkungan" },
  { key: "Sosial", label: "Pilar Sosial" },
];

export function CsrPageView() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("Semua");
  const [lightboxItem, setLightboxItem] = useState<CsrInitiative | null>(null);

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

  const filteredPrograms = useMemo(() => {
    if (activeCategory === "Semua") return ASIA_GROUP_DATA.csrInitiatives;
    return ASIA_GROUP_DATA.csrInitiatives.filter(
      (item) => item.category === activeCategory
    );
  }, [activeCategory]);

  return (
    <div className="min-h-screen bg-[#FBF9F5] text-[#0F3460] flex flex-col">
      <div className="bg-gradient-to-b from-[#EFF6FF] via-[#F5F9FF] to-[#FBF9F5]">
        <SiteHeader />

        <section className="max-w-6xl mx-auto px-6 pt-12 sm:pt-16 pb-10 text-center space-y-5">
          <span className="inline-flex rounded-full bg-white border border-[#DBEAFE] text-[#2563EB] px-4 py-1.5 text-xs font-medium shadow-xs">
            CSR &amp; Keberlanjutan · Corporate Social Responsibility
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl text-[#0F3460]">
            Kepedulian Sosial &amp; Pelestarian Alam
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Melalui semangat <em>&ldquo;Small Acts, Big Impact&rdquo;</em> dan{" "}
            <em>&ldquo;Let&rsquo;s Share, Sharing is Caring&rdquo;</em>, PT Asia
            Pramulia Tbk (ASPRA) dan PT Asia Plastik aktif menjaga pesisir
            Surabaya serta berbagi kebahagiaan bersama sesama.
          </p>

          <div className="flex flex-wrap justify-center gap-2 pt-1">
            {CSR_FILTERS.map((filter) => {
              const count =
                filter.key === "Semua"
                  ? ASIA_GROUP_DATA.csrInitiatives.length
                  : ASIA_GROUP_DATA.csrInitiatives.filter(
                      (item) => item.category === filter.key
                    ).length;
              return (
                <button
                  key={filter.key}
                  type="button"
                  onClick={() => setActiveCategory(filter.key)}
                  className={`px-4 py-1.5 rounded-full text-xs font-medium transition cursor-pointer ${
                    activeCategory === filter.key
                      ? "bg-[#2563EB] text-white shadow-xs"
                      : "bg-white border border-[#EAE4D7] text-slate-600 hover:border-[#93C5FD]"
                  }`}
                >
                  {filter.label} ({count})
                </button>
              );
            })}
          </div>
        </section>
      </div>

      <main className="flex-1 max-w-6xl w-full mx-auto px-6 py-8 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredPrograms.map((csr) => (
            <article
              key={csr.id}
              className="bg-white rounded-3xl border border-[#EAE4D7] shadow-[0_6px_28px_rgba(15,52,96,0.04)] p-4 flex flex-col justify-between"
            >
              <div>
                <button
                  type="button"
                  onClick={() => setLightboxItem(csr)}
                  className="w-full rounded-2xl overflow-hidden aspect-[16/10] bg-[#EFF6FF] relative group cursor-pointer"
                >
                  <img
                    src={csr.photo}
                    alt={csr.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-[#0F3460]/85 text-white text-[10px] font-medium px-3 py-1 opacity-0 group-hover:opacity-100 transition">
                    <ZoomIn className="h-3 w-3" />
                    Perbesar
                  </span>
                </button>

                <div className="px-3 pt-5 pb-3 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-[#EFF6FF] text-[#2563EB] px-3 py-0.5 text-[11px] font-medium">
                      {csr.category ?? "CSR"} · {csr.metricBadge}
                    </span>
                    <span className="text-xs text-slate-500">{csr.entity}</span>
                  </div>

                  <h2 className="font-serif text-2xl text-[#0F3460]">
                    {csr.title}
                  </h2>

                  <div className="inline-flex items-center gap-1 text-xs text-slate-500">
                    <MapPin className="h-3.5 w-3.5 text-[#2563EB] shrink-0" />
                    {csr.location}
                  </div>

                  <div className="space-y-2 text-sm text-slate-600 leading-relaxed pt-1">
                    {(csr.fullParagraphs ?? [csr.details]).map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Sinergi Daur Ulang */}
        <section className="rounded-3xl bg-[#EFF6FF]/70 border border-[#DCE6F2] p-7 sm:p-9 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB]">
              <Recycle className="h-4 w-4" />
              Sinergi Keberlanjutan &amp; Ekonomi Sirkular
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#0F3460]">
              Dari Aksi Pesisir hingga Daur Ulang Plastik 15 Hektare
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Upaya kebersihan pesisir dan pelestarian lingkungan terhubung erat
              dengan operasional <strong>PT Asia Plastik</strong> di Gunung
              Gangsir, Pasuruan yang mengolah limbah PET, HDPE, dan PP menjadi
              bahan baku daur ulang berkualitas.
            </p>
          </div>
          <Link
            href="/lini-bisnis?pilar=daur-ulang"
            className="inline-flex items-center gap-2 rounded-full bg-[#0F3460] text-white px-5 py-3 text-xs font-semibold hover:bg-[#2563EB] transition shrink-0 self-start lg:self-auto"
          >
            Lini Daur Ulang <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </section>
      </main>

      <SiteFooter />

      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Dokumentasi ${lightboxItem.title}`}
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
                  {lightboxItem.category ?? "CSR"} · {lightboxItem.entity}
                </div>
                <h3 className="font-serif text-lg sm:text-xl text-[#0F3460] truncate">
                  {lightboxItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Tutup foto CSR"
                className="p-2 rounded-full border border-[#DCE6F2] bg-white text-[#0F3460] hover:bg-[#EFF6FF] transition cursor-pointer shrink-0"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative flex-1 overflow-auto bg-[#F4F7FB] flex items-center justify-center p-5">
              <img
                src={lightboxItem.photo}
                alt={lightboxItem.title}
                className="max-h-[68vh] w-auto max-w-full object-contain rounded-xl shadow-sm bg-white"
              />
            </div>

            <div className="px-6 py-4 border-t border-[#EAE4D7] bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-600">
              <div>
                <p className="text-slate-700">{lightboxItem.summary}</p>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  Lokasi: <strong>{lightboxItem.location}</strong>
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    const idx = filteredPrograms.findIndex(
                      (c) => c.id === lightboxItem.id
                    );
                    const prev =
                      filteredPrograms[
                        (idx - 1 + filteredPrograms.length) %
                          filteredPrograms.length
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
                    const idx = filteredPrograms.findIndex(
                      (c) => c.id === lightboxItem.id
                    );
                    const next =
                      filteredPrograms[(idx + 1) % filteredPrograms.length];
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
