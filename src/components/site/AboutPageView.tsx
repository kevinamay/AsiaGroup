"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Compass, HeartHandshake, MapPin } from "lucide-react";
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

  const visibleMilestones: TimelineMilestone[] =
    timelineFilter === "Semua"
      ? ASIA_GROUP_DATA.timeline
      : ASIA_GROUP_DATA.timeline.filter((m) => m.category === timelineFilter);

  return (
    <div className="min-h-screen bg-[#FBF9F5] text-[#0F3460] flex flex-col">
      <div className="bg-gradient-to-b from-[#EFF6FF] via-[#F5F9FF] to-[#FBF9F5]">
        <SiteHeader />

        <section className="max-w-6xl mx-auto px-6 pt-12 sm:pt-16 pb-10 text-center space-y-4">
          <span className="inline-flex rounded-full bg-white border border-[#DBEAFE] text-[#2563EB] px-4 py-1.5 text-xs font-medium shadow-xs">
            Tentang Kami · 1962–2025
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl text-[#0F3460] leading-tight">
            Warisan Enam Dekade Manufaktur Plastik
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Dari toko keluarga di Sidodadi, Surabaya pada tahun 1962 hingga
            ekosistem industri plastik, daur ulang, dan perdagangan yang melayani
            Indonesia serta 7 negara ekspor.
          </p>
        </section>
      </div>

      <main className="flex-1 max-w-6xl w-full mx-auto px-6 py-10 space-y-16">
        {/* Sejarah + Foto Sidodadi 1962 */}
        <section className="bg-white rounded-3xl border border-[#EAE4D7] shadow-[0_6px_28px_rgba(15,52,96,0.04)] p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-2xl overflow-hidden bg-[#EFF6FF] border border-[#EAE4D7]">
              <img
                src={ASIA_GROUP_DATA.brand.heritageStore}
                alt="Toko Asia Plastik 1962 di Sidodadi, Surabaya"
                className="w-full h-72 object-cover"
              />
              <div className="p-4 bg-[#FBF9F5] border-t border-[#EAE4D7] flex items-center justify-between text-xs">
                <span className="font-medium text-[#0F3460]">
                  Asia Plastik · Sidodadi No. 144
                </span>
                <span className="rounded-full bg-[#EFF6FF] text-[#2563EB] px-2.5 py-0.5 font-semibold">
                  1962
                </span>
              </div>
            </div>

            <div className="rounded-2xl bg-[#FBF9F5] border border-[#EAE4D7] p-5 space-y-3">
              <div className="text-xs font-semibold text-[#0F3460]">
                Teknologi &amp; Pasar Utama
              </div>
              <div className="flex flex-wrap gap-1.5">
                {ASIA_GROUP_DATA.brand.techniques.map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-[#0F3460] text-white px-3 py-1 text-[11px] font-medium"
                  >
                    {t}
                  </span>
                ))}
                {ASIA_GROUP_DATA.brand.coreSectors.map((sector) => (
                  <span
                    key={sector}
                    className="rounded-full bg-white border border-[#EAE4D7] text-slate-600 px-3 py-1 text-[11px]"
                  >
                    {sector}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4 text-sm sm:text-base text-slate-600 leading-relaxed">
            {ASIA_GROUP_DATA.brand.aboutParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>

        {/* Profil Pendiri, Visi & Misi */}
        <section className="rounded-3xl bg-gradient-to-br from-[#0F3460] to-[#1E4B85] text-white p-8 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center shadow-lg">
          <div className="md:col-span-4">
            <img
              src={ASIA_GROUP_DATA.founder.photo}
              alt={ASIA_GROUP_DATA.founder.name}
              className="w-full aspect-[4/5] object-cover rounded-2xl border border-white/15"
            />
          </div>
          <div className="md:col-span-8 space-y-4">
            <span className="text-xs uppercase tracking-wider text-[#93C5FD] font-semibold">
              {ASIA_GROUP_DATA.founder.title} · {ASIA_GROUP_DATA.founder.birth}
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl">
              {ASIA_GROUP_DATA.founder.name}
            </h2>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
              {ASIA_GROUP_DATA.founder.bio}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3">
              <div className="rounded-2xl bg-white/10 border border-white/15 p-5">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#93C5FD]">
                  <Compass className="h-4 w-4" />
                  Visi Perusahaan
                </div>
                <p className="text-sm text-slate-100 mt-2 leading-relaxed">
                  &ldquo;{ASIA_GROUP_DATA.founder.vision}&rdquo;
                </p>
              </div>
              <div className="rounded-2xl bg-white/10 border border-white/15 p-5">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#93C5FD]">
                  <HeartHandshake className="h-4 w-4" />
                  Misi Perusahaan
                </div>
                <p className="text-sm text-slate-100 mt-2 leading-relaxed">
                  &ldquo;{ASIA_GROUP_DATA.founder.mission}&rdquo;
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Linimasa Bisnis 1982-2024 */}
        <section className="space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                Lini Masa Ekspansi 1982–2024
              </span>
              <h2 className="font-serif text-3xl text-[#0F3460] mt-1">
                Rekam Jejak Pertumbuhan Grup
              </h2>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {TIMELINE_FILTERS.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setTimelineFilter(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition cursor-pointer ${
                    timelineFilter === cat
                      ? "bg-[#2563EB] text-white shadow-xs"
                      : "bg-white border border-[#EAE4D7] text-slate-600 hover:border-[#93C5FD]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {visibleMilestones.map((m) => (
              <article
                key={`${m.year}-${m.entity}`}
                className="bg-white rounded-3xl border border-[#EAE4D7] p-6 space-y-3 shadow-[0_6px_28px_rgba(15,52,96,0.03)]"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-[#EFF6FF] text-[#2563EB] px-3 py-1 text-xs font-semibold">
                    {m.year}
                  </span>
                  <div className="h-10 w-16 flex items-center justify-end">
                    <img
                      src={m.logo}
                      alt={m.entity}
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                </div>
                <div>
                  <h3 className="font-serif text-xl text-[#0F3460]">
                    {m.entity}
                  </h3>
                  {m.subtitle && (
                    <div className="text-[11px] text-slate-500">
                      ({m.subtitle})
                    </div>
                  )}
                </div>
                <div className="inline-flex items-center gap-1 text-[11px] text-[#2563EB]">
                  <MapPin className="h-3 w-3 shrink-0" />
                  {m.location}
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {m.description}
                </p>
              </article>
            ))}
          </div>

          <div className="rounded-3xl bg-[#EFF6FF]/70 border border-[#DCE6F2] p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <div className="font-serif text-xl text-[#0F3460]">
                Jelajahi 3 Pilar Bisnis &amp; 7 Anak Perusahaan Kami
              </div>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Pelajari unit Plastic Manufacture, Recycling, dan Trading Company
                secara lengkap.
              </p>
            </div>
            <Link
              href="/lini-bisnis"
              className="inline-flex items-center gap-2 rounded-full bg-[#0F3460] text-white px-5 py-2.5 text-xs font-semibold hover:bg-[#2563EB] transition shrink-0"
            >
              Lihat Lini Bisnis <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
