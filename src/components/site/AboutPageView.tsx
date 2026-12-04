"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Globe2, Layers, MapPin } from "lucide-react";
import { ASIA_GROUP_DATA } from "@/data/asiaGroupData";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";

export function AboutPageView() {
  const [activeYear, setActiveYear] = useState(ASIA_GROUP_DATA.timeline[0].year);

  const activeMilestone =
    ASIA_GROUP_DATA.timeline.find((t) => t.year === activeYear) ??
    ASIA_GROUP_DATA.timeline[0];

  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#111827] selection:bg-[#0B2C59] selection:text-white flex flex-col">
      <SiteHeader />

      <main className="flex-1">
        {/* Page Title Banner */}
        <section className="border-b border-[#D8D3C8] bg-[#EFECE4]/60">
          <div className="max-w-7xl mx-auto px-6 py-14">
            <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#C8102E] font-bold">
              Tentang Kami · Sejak 1962
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl text-[#0B2C59] mt-2">
              Warisan Industri, Kepemimpinan &amp; Visi Jangka Panjang
            </h1>
            <p className="mt-4 text-slate-700 max-w-2xl leading-relaxed">
              Perjalanan lebih dari empat dekade dari usaha keluarga di
              Sidodadi, Surabaya hingga menjadi grup manufaktur plastik, daur
              ulang, dan perdagangan yang melayani pasar nasional dan ekspor.
            </p>
          </div>
        </section>

        {/* Sejarah & Jangkauan Global */}
        <section className="max-w-7xl mx-auto px-6 py-16 border-b border-[#D8D3C8]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4 space-y-5">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#C8102E]">
                  Profil Perusahaan
                </span>
                <h2 className="font-serif text-3xl text-[#0B2C59] mt-2">
                  Tentang Asia Group
                </h2>
                <div className="w-12 h-1 bg-[#C8102E] mt-4" />
              </div>

              <div className="bg-white border border-[#D8D3C8] p-4">
                <img
                  src={ASIA_GROUP_DATA.brand.heritageStore}
                  alt="Toko Asia Plastik 1962 di Sidodadi, Surabaya"
                  className="w-full h-44 object-cover border border-[#E5E0D5]"
                />
                <div className="mt-3 text-[10px] font-mono uppercase tracking-[0.18em] text-[#C8102E] font-bold">
                  Akar Sejarah 1962
                </div>
                <div className="font-serif text-base font-bold text-[#0B2C59] mt-0.5">
                  Asia Plastik · Sidodadi, Surabaya
                </div>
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

        {/* Pendiri, Visi & Misi */}
        <section className="bg-[#0B2C59] text-white py-16">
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
                  Kepemimpinan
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

        {/* Linimasa Interaktif 1982 - 2024 */}
        <section className="max-w-7xl mx-auto px-6 py-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#C8102E]">
                1982 — 2024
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

          <div className="mt-10 flex justify-end">
            <Link
              href="/lini-bisnis"
              className="inline-flex items-center gap-2 bg-[#0B2C59] text-white px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#C8102E] transition"
            >
              Lanjut ke Lini Bisnis &amp; Anak Perusahaan
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
