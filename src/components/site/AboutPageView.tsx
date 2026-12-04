"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Compass,
  Globe2,
  HeartHandshake,
  History,
  Layers,
  MapPin,
  Sparkles,
} from "lucide-react";
import { ASIA_GROUP_DATA, TimelineMilestone } from "@/data/asiaGroupData";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";

type TimelineFilter =
  | "Semua"
  | "Manufaktur Plastik"
  | "Daur Ulang"
  | "Perusahaan Dagang"
  | "Warisan";

const TIMELINE_FILTERS: TimelineFilter[] = [
  "Semua",
  "Manufaktur Plastik",
  "Daur Ulang",
  "Perusahaan Dagang",
  "Warisan",
];

export function AboutPageView() {
  const [timelineFilter, setTimelineFilter] = useState<TimelineFilter>("Semua");
  const [highlightedYear, setHighlightedYear] = useState<string | null>(null);

  const visibleMilestones: TimelineMilestone[] =
    timelineFilter === "Semua"
      ? ASIA_GROUP_DATA.timeline
      : ASIA_GROUP_DATA.timeline.filter((m) => m.category === timelineFilter);

  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#111827] selection:bg-[#0B2C59] selection:text-white flex flex-col">
      <SiteHeader />

      <main className="flex-1">
        {/* Page Title & Quick Section Anchor Nav */}
        <section className="border-b border-[#D8D3C8] bg-[#EFECE4]/60">
          <div className="max-w-7xl mx-auto px-6 py-14 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div>
              <span className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.22em] text-[#C8102E] font-bold">
                <span className="h-2 w-2 bg-[#C8102E]" />
                Tentang Kami · Sejak 1962
              </span>
              <h1 className="font-serif text-4xl sm:text-5xl text-[#0B2C59] mt-3 leading-tight">
                Sejarah, Kepemimpinan &amp;{" "}
                <span className="italic font-normal text-slate-700">
                  Jejak Pertumbuhan Grup
                </span>
              </h1>
              <p className="mt-4 text-slate-700 max-w-2xl leading-relaxed">
                Dari usaha keluarga di Sidodadi, Surabaya pada tahun 1962 hingga
                menjadi perusahaan manufaktur plastik, daur ulang, dan
                perdagangan terpadu yang melayani Indonesia serta 7 negara
                ekspor.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { href: "#profil-sejarah", label: "01 · Profil & Sejarah" },
                { href: "#profil-pendiri", label: "02 · Profil Pendiri" },
                { href: "#visi-misi", label: "03 · Visi & Misi" },
                { href: "#linimasa-bisnis", label: "04 · Linimasa 1982–2024" },
              ].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-xs font-mono uppercase tracking-[0.12em] bg-white border border-[#D8D3C8] px-3.5 py-2 text-[#0B2C59] hover:border-[#C8102E] hover:text-[#C8102E] transition"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* 1. PROFIL & SEJARAH ASIA GROUP (PDF Halaman 2) */}
        <section
          id="profil-sejarah"
          className="max-w-7xl mx-auto px-6 py-16 border-b border-[#D8D3C8]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Column: Heritage Store Photo + Capabilities + Markets */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#C8102E]">
                  Bab 01 · Profil &amp; Sejarah
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl text-[#0B2C59] mt-2">
                  Tentang Asia Group
                </h2>
                <div className="w-12 h-1 bg-[#C8102E] mt-4" />
              </div>

              <div className="bg-white border border-[#D8D3C8] p-4">
                <div className="overflow-hidden border border-[#E5E0D5]">
                  <img
                    src={ASIA_GROUP_DATA.brand.heritageStore}
                    alt="Toko Asia Plastik 1962 di Sidodadi, Surabaya"
                    className="w-full h-64 object-cover"
                  />
                </div>
                <div className="mt-3.5 flex items-center justify-between gap-3">
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#C8102E] font-bold">
                      Cikal Bakal 1962
                    </div>
                    <div className="font-serif text-lg font-bold text-[#0B2C59]">
                      Asia Plastik · Sidodadi, Surabaya
                    </div>
                  </div>
                  <span className="font-mono text-xs bg-[#F7F5F0] border border-[#D8D3C8] px-2.5 py-1 text-[#0B2C59]">
                    1962
                  </span>
                </div>
              </div>

              <div className="p-5 bg-white border border-[#D8D3C8]">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#0B2C59] mb-3">
                  <Layers className="h-4 w-4 text-[#C8102E]" />
                  Keahlian &amp; Sektor Layanan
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

              <div className="p-5 bg-white border border-[#D8D3C8]">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#0B2C59] mb-3">
                  <Globe2 className="h-4 w-4 text-[#C8102E]" />
                  Jangkauan Domestik &amp; Pasar Ekspor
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
            </div>

            {/* Right Column: Full PDF Narrative */}
            <div className="lg:col-span-7 space-y-6">
              <blockquote className="border-l-4 border-[#C8102E] bg-white p-6 sm:p-7 border border-[#D8D3C8] text-slate-800 text-base sm:text-lg leading-relaxed font-serif">
                {ASIA_GROUP_DATA.brand.aboutParagraphs[0]}
              </blockquote>

              <div className="bg-white border border-[#D8D3C8] p-6 sm:p-8 space-y-5 text-slate-700 leading-relaxed text-[15px]">
                {ASIA_GROUP_DATA.brand.aboutParagraphs.slice(1).map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 2. PROFIL PENDIRI & 3. VISI & MISI (PDF Halaman 3) */}
        <section id="profil-pendiri" className="bg-[#0B2C59] text-white py-16">
          <div className="max-w-7xl mx-auto px-6 space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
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

              <div className="lg:col-span-8 space-y-6">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-amber-300">
                    Bab 02 · Profil Pendiri (The Founder)
                  </span>
                  <h2 className="font-serif text-3xl sm:text-4xl mt-2">
                    {ASIA_GROUP_DATA.founder.name} — Perintis &amp; Inovator
                    Manufaktur Plastik
                  </h2>
                </div>

                <div className="border-l-4 border-[#C8102E] pl-5 py-1">
                  <p className="text-slate-100 text-base sm:text-lg leading-relaxed">
                    {ASIA_GROUP_DATA.founder.bio}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                  <div className="bg-white/5 border border-white/15 p-4">
                    <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-amber-300">
                      Lahir
                    </div>
                    <div className="font-serif text-lg font-bold mt-1">
                      21 Januari 1955
                    </div>
                    <div className="text-xs text-slate-300">Surabaya</div>
                  </div>
                  <div className="bg-white/5 border border-white/15 p-4">
                    <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-amber-300">
                      Rintisan Awal
                    </div>
                    <div className="font-serif text-lg font-bold mt-1">
                      Usia 20-an
                    </div>
                    <div className="text-xs text-slate-300">
                      Pabrik Helm Plastik
                    </div>
                  </div>
                  <div className="bg-white/5 border border-white/15 p-4">
                    <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-amber-300">
                      Fokus Utama
                    </div>
                    <div className="font-serif text-lg font-bold mt-1">
                      Teknologi Mutakhir
                    </div>
                    <div className="text-xs text-slate-300">
                      Pembelajaran Berkelanjutan
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Visi & Misi */}
            <div
              id="visi-misi"
              className="pt-10 border-t border-white/15 grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              <div className="border-l-4 border-amber-400 bg-white/5 border border-white/15 p-6 sm:p-8">
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-amber-300 font-bold">
                  <Compass className="h-4 w-4" />
                  Visi Perusahaan
                </div>
                <p className="font-serif italic text-xl sm:text-2xl mt-3 leading-relaxed text-white">
                  &ldquo;{ASIA_GROUP_DATA.founder.vision}&rdquo;
                </p>
              </div>

              <div className="border-l-4 border-[#C8102E] bg-white/5 border border-white/15 p-6 sm:p-8">
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-rose-300 font-bold">
                  <HeartHandshake className="h-4 w-4" />
                  Misi Perusahaan
                </div>
                <p className="font-serif italic text-xl sm:text-2xl mt-3 leading-relaxed text-white">
                  &ldquo;{ASIA_GROUP_DATA.founder.mission}&rdquo;
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 4. LINIMASA BISNIS (TIMELINE 1982–2024, PDF Halaman 4–6) */}
        <section
          id="linimasa-bisnis"
          className="max-w-7xl mx-auto px-6 py-16 space-y-10"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <span className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-[#C8102E]">
                <History className="h-4 w-4" />
                Bab 03 · Linimasa Bisnis (1982–2024)
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#0B2C59] mt-2">
                Rekam Jejak Pertumbuhan &amp; Ekspansi
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {TIMELINE_FILTERS.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setTimelineFilter(filter)}
                  className={`px-3.5 py-2 text-[11px] uppercase tracking-[0.12em] font-semibold border transition cursor-pointer ${
                    timelineFilter === filter
                      ? "bg-[#0B2C59] text-white border-[#0B2C59]"
                      : "bg-white text-slate-700 border-[#D8D3C8] hover:border-[#0B2C59]"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          {/* Quick Year Jump Bar */}
          <div className="flex overflow-x-auto gap-2 pb-3 border-b border-[#D8D3C8] no-scrollbar">
            {visibleMilestones.map((item) => (
              <a
                key={`jump-${item.year}-${item.entity}`}
                href={`#milestone-${item.year}`}
                onClick={() => setHighlightedYear(item.year)}
                className={`px-4 py-2 text-xs font-mono font-bold border transition shrink-0 ${
                  highlightedYear === item.year
                    ? "bg-[#C8102E] text-white border-[#C8102E]"
                    : "bg-white text-[#0B2C59] border-[#D8D3C8] hover:border-[#0B2C59]"
                }`}
              >
                {item.year} · {item.entity.split(" (")[0]}
              </a>
            ))}
          </div>

          {/* Vertical Editorial Timeline */}
          <div className="relative pl-6 sm:pl-10 border-l-2 border-[#0B2C59]/25 space-y-6">
            {visibleMilestones.map((item) => {
              const isHighlighted = highlightedYear === item.year;
              return (
                <article
                  key={item.year + item.entity}
                  id={`milestone-${item.year}`}
                  className={`relative bg-white border transition p-6 sm:p-7 grid grid-cols-1 md:grid-cols-12 gap-6 items-center scroll-mt-24 ${
                    isHighlighted
                      ? "border-[#C8102E] ring-2 ring-[#C8102E]/15"
                      : "border-[#D8D3C8] hover:border-[#0B2C59]"
                  }`}
                >
                  {/* Timeline Node Dot */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[33px] sm:-left-[49px] top-9 h-4 w-4 rounded-full border-2 border-[#F7F5F0] ${
                      isHighlighted ? "bg-[#C8102E]" : "bg-[#0B2C59]"
                    }`}
                  />

                  {/* Official Company Logo Frame */}
                  <div className="md:col-span-3 flex items-center justify-center bg-white border border-[#E5E0D5] p-5 h-36">
                    <img
                      src={item.logo}
                      alt={`Logo ${item.entity}`}
                      className="max-h-24 max-w-full object-contain"
                    />
                  </div>

                  {/* Milestone Details */}
                  <div className="md:col-span-9">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-serif text-3xl sm:text-4xl font-bold text-[#C8102E]">
                        {item.year}
                      </span>
                      <span className="text-[11px] uppercase tracking-[0.15em] px-2.5 py-1 bg-[#F7F5F0] border border-[#D8D3C8] text-[#0B2C59] font-semibold">
                        {item.category}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                        <MapPin className="h-3.5 w-3.5 text-[#C8102E]" />
                        {item.location}
                      </span>
                    </div>

                    <h3 className="font-serif text-2xl sm:text-3xl text-[#0B2C59] mt-2">
                      {item.entity}
                      {item.subtitle && (
                        <span className="text-sm sm:text-base font-sans font-normal text-slate-500 ml-2">
                          ({item.subtitle})
                        </span>
                      )}
                    </h3>

                    <p className="mt-2.5 text-slate-700 text-sm sm:text-base leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Bottom Cross-Page CTA */}
          <div className="bg-[#EFECE4] border border-[#D8D3C8] p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <Sparkles className="h-5 w-5 text-[#C8102E] shrink-0 mt-0.5" />
              <div>
                <div className="font-serif text-xl font-bold text-[#0B2C59]">
                  Jelajahi 3 Pilar Bisnis &amp; 7 Anak Perusahaan Kami
                </div>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  Lihat peran masing-masing entitas di bidang Plastic
                  Manufacture, Recycling, dan Trading Company.
                </p>
              </div>
            </div>
            <Link
              href="/lini-bisnis"
              className="inline-flex items-center gap-2 bg-[#0B2C59] text-white px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#C8102E] transition shrink-0"
            >
              Lihat Lini Bisnis
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
