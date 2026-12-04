"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  HeartHandshake,
  Leaf,
  MapPin,
  Recycle,
  Users,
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
  description: string;
}[] = [
  {
    key: "Semua",
    label: "Semua Program",
    description: "Seluruh inisiatif lingkungan dan sosial Asia Group",
  },
  {
    key: "Lingkungan",
    label: "Pilar Lingkungan",
    description:
      "Aksi bersih pantai pesisir dan konservasi 500 bibit mangrove di Surabaya",
  },
  {
    key: "Sosial",
    label: "Pilar Sosial",
    description:
      "Bakti sosial Natal bersama lansia & kunjungan edukasi panti asuhan",
  },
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
    <div className="min-h-screen bg-[#F7F5F0] text-[#111827] selection:bg-[#0B2C59] selection:text-white flex flex-col">
      <SiteHeader />

      <main className="flex-1">
        {/* Editorial Hero Banner */}
        <section className="border-b border-[#D8D3C8] bg-[#EFECE4]/60">
          <div className="max-w-7xl mx-auto px-6 py-14 space-y-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
              <div>
                <span className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.22em] text-[#C8102E] font-bold">
                  <span className="h-2 w-2 bg-[#C8102E]" />
                  CSR &amp; Keberlanjutan · Corporate Social Responsibility
                </span>
                <h1 className="font-serif text-4xl sm:text-5xl text-[#0B2C59] mt-3 leading-tight">
                  Kepedulian Sosial &amp;{" "}
                  <span className="italic font-normal text-slate-700">
                    Kelestarian Lingkungan
                  </span>
                </h1>
                <p className="mt-4 text-slate-700 max-w-2xl leading-relaxed">
                  Melalui semangat <em>&ldquo;Small Acts, Big Impact&rdquo;</em>{" "}
                  dan <em>&ldquo;Let&rsquo;s Share, Sharing is Caring&rdquo;</em>,
                  Asia Group melalui PT Asia Pramulia Tbk (ASPRA) dan PT Asia
                  Plastik berperan aktif menjaga ekosistem pesisir Surabaya serta
                  berbagi kebahagiaan dengan sesama.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-3 shrink-0">
                <div className="bg-white border border-[#D8D3C8] px-4 py-4">
                  <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#C8102E] font-bold">
                    Bersih Pantai
                  </div>
                  <div className="font-serif text-2xl font-bold text-[#0B2C59] mt-1">
                    30–40
                  </div>
                  <div className="text-[11px] text-slate-500 mt-0.5">
                    Anggota Tim ASPRA
                  </div>
                </div>
                <div className="bg-white border border-[#D8D3C8] px-4 py-4">
                  <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#C8102E] font-bold">
                    Konservasi
                  </div>
                  <div className="font-serif text-2xl font-bold text-[#0B2C59] mt-1">
                    500
                  </div>
                  <div className="text-[11px] text-slate-500 mt-0.5">
                    Bibit Mangrove
                  </div>
                </div>
                <div className="bg-white border border-[#D8D3C8] px-4 py-4">
                  <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#C8102E] font-bold">
                    Inisiatif
                  </div>
                  <div className="font-serif text-2xl font-bold text-[#0B2C59] mt-1">
                    {ASIA_GROUP_DATA.csrInitiatives.length} Aksi
                  </div>
                  <div className="text-[11px] text-slate-500 mt-0.5">
                    Lingkungan &amp; Sosial
                  </div>
                </div>
              </div>
            </div>

            {/* Category Filter Strip */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[#D8D3C8]">
              <div className="flex flex-wrap gap-2">
                {CSR_FILTERS.map((filter) => {
                  const count =
                    filter.key === "Semua"
                      ? ASIA_GROUP_DATA.csrInitiatives.length
                      : ASIA_GROUP_DATA.csrInitiatives.filter(
                          (item) => item.category === filter.key
                        ).length;
                  const active = activeCategory === filter.key;
                  return (
                    <button
                      key={filter.key}
                      type="button"
                      onClick={() => setActiveCategory(filter.key)}
                      className={`px-4 py-2 text-[11px] uppercase tracking-[0.14em] font-semibold border transition cursor-pointer ${
                        active
                          ? "bg-[#0B2C59] text-white border-[#0B2C59]"
                          : "bg-white text-slate-700 border-[#D8D3C8] hover:border-[#0B2C59]"
                      }`}
                    >
                      {filter.label} ({count})
                    </button>
                  );
                })}
              </div>

              <span className="text-xs font-mono text-slate-500">
                Klik foto kegiatan untuk melihat ukuran penuh
              </span>
            </div>
          </div>
        </section>

        {/* Main CSR Initiative Editorial Showcase */}
        <section className="max-w-7xl mx-auto px-6 py-16 space-y-10">
          {filteredPrograms.map((csr, idx) => {
            const isReversed = idx % 2 === 1;
            const isEnvironmental = csr.category === "Lingkungan";
            const CategoryIcon = isEnvironmental ? Leaf : HeartHandshake;

            return (
              <article
                key={csr.id}
                className="bg-white border border-[#D8D3C8] overflow-hidden grid grid-cols-1 lg:grid-cols-12"
              >
                {/* Photo Column */}
                <button
                  type="button"
                  onClick={() => setLightboxItem(csr)}
                  aria-label={`Lihat dokumentasi foto ${csr.title}`}
                  className={`lg:col-span-6 relative bg-slate-100 overflow-hidden group cursor-pointer text-left min-h-[280px] sm:min-h-[340px] ${
                    isReversed ? "lg:order-2 lg:border-l" : "lg:border-r"
                  } border-b lg:border-b-0 border-[#D8D3C8]`}
                >
                  <img
                    src={csr.photo}
                    alt={csr.title}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition duration-500"
                  />
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 bg-[#0B2C59]/90 text-white text-[10px] font-mono uppercase tracking-wider px-2.5 py-1">
                      <CategoryIcon className="h-3 w-3 text-amber-300" />
                      {csr.category ?? "CSR"}
                    </span>
                  </div>
                  <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 bg-[#0B2C59]/90 text-white text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 opacity-0 group-hover:opacity-100 transition shadow">
                    <ZoomIn className="h-3.5 w-3.5" />
                    Perbesar Foto
                  </span>
                </button>

                {/* Narrative Column */}
                <div
                  className={`lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between gap-6 ${
                    isReversed ? "lg:order-1" : ""
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono uppercase tracking-[0.18em]">
                      <span className="text-[#C8102E] font-bold">
                        Program 0{idx + 1} · {csr.entity}
                      </span>
                      <span className="bg-[#F7F5F0] border border-[#D8D3C8] text-[#0B2C59] px-2.5 py-0.5 font-semibold">
                        {csr.metricBadge}
                      </span>
                    </div>

                    <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B2C59] mt-3 leading-snug">
                      {csr.title}
                    </h2>

                    <div className="mt-2 inline-flex items-center gap-1.5 text-xs text-slate-500">
                      <MapPin className="h-3.5 w-3.5 text-[#C8102E] shrink-0" />
                      <span>{csr.location}</span>
                    </div>

                    <div className="mt-5 space-y-3 text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                      {(csr.fullParagraphs ?? [csr.details]).map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#E5E0D5] flex flex-wrap items-center justify-between gap-3 text-xs">
                    <span className="inline-flex items-center gap-1.5 text-slate-600 font-medium">
                      <Users className="h-3.5 w-3.5 text-[#0B2C59]" />
                      Penyelenggara: <strong className="text-[#0B2C59]">{csr.entity}</strong>
                    </span>
                    <button
                      type="button"
                      onClick={() => setLightboxItem(csr)}
                      className="inline-flex items-center gap-1 font-semibold uppercase tracking-[0.12em] text-[#0B2C59] hover:text-[#C8102E] transition cursor-pointer"
                    >
                      Lihat Dokumentasi
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </section>

        {/* Sustainability & Recycling Synergy Banner */}
        <section className="border-t border-[#D8D3C8] bg-white">
          <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-3">
              <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-[#C8102E] font-bold">
                <Recycle className="h-4 w-4" />
                Sinergi Keberlanjutan &amp; Ekonomi Sirkular
              </div>
              <h2 className="font-serif text-3xl text-[#0B2C59]">
                Dari Aksi Pesisir hingga Daur Ulang Plastik Skala Industri
              </h2>
              <p className="text-sm text-slate-700 leading-relaxed max-w-2xl">
                Komitmen lingkungan Asia Group berjalan seiring dengan ekosistem
                daur ulang di <strong>PT Asia Plastik</strong> (fasilitas 15
                hektare di Gunung Gangsir, Pasuruan) yang mengolah limbah PET,
                HDPE, dan PP menjadi bahan baku sirkular untuk pasar domestik
                maupun internasional.
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-3">
              <Link
                href="/lini-bisnis?pilar=daur-ulang"
                className="inline-flex items-center gap-2 bg-[#0B2C59] text-white px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#C8102E] transition"
              >
                Lini Daur Ulang (PT Asia Plastik)
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/kredibilitas"
                className="inline-flex items-center gap-2 bg-[#F7F5F0] border border-[#D8D3C8] text-[#0B2C59] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] hover:border-[#0B2C59] transition"
              >
                Sertifikasi &amp; Pelanggan
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />

      {/* CSR Photo Lightbox Modal */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Dokumentasi ${lightboxItem.title}`}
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
                  {lightboxItem.category ?? "CSR"} · {lightboxItem.entity}
                </div>
                <h3 className="font-serif text-lg sm:text-xl font-bold text-[#0B2C59] truncate">
                  {lightboxItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Tutup foto CSR"
                className="p-2 border border-[#D8D3C8] bg-white text-slate-700 hover:bg-[#C8102E] hover:text-white hover:border-[#C8102E] transition cursor-pointer shrink-0"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative flex-1 overflow-auto bg-slate-100 flex items-center justify-center p-4 sm:p-6">
              <img
                src={lightboxItem.photo}
                alt={lightboxItem.title}
                className="max-h-[68vh] w-auto max-w-full object-contain shadow-md bg-white"
              />
            </div>

            <div className="px-5 py-3.5 border-t border-[#D8D3C8] bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-600">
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
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-[#D8D3C8] hover:border-[#0B2C59] text-[#0B2C59] font-semibold cursor-pointer"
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
