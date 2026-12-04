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
  const [activeYear, setActiveYear] = useState<string | null>(null);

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

          {/* Year Quick-Jump Capsules */}
          <div className="flex flex-wrap gap-2">
            {visibleMilestones.map((m) => (
              <a
                key={`jump-${m.year}-${m.entity}`}
                href={`#milestone-${m.year}`}
                onClick={() => setActiveYear(m.year)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition ${
                  activeYear === m.year
                    ? "bg-[#0F3460] text-white shadow-xs"
                    : "bg-[#EFF6FF] text-[#0F3460] hover:bg-[#DBEAFE]"
                }`}
              >
                {m.year} · {m.entity.split(" (")[0]}
              </a>
            ))}
          </div>

          {/* Vertical Connected Point-by-Point Timeline */}
          <div className="relative pl-10 sm:pl-14">
            {/* Continuous Vertical Connecting Line */}
            <div
              aria-hidden="true"
              className="absolute left-[14.5px] sm:left-[18.5px] top-8 bottom-8 w-[3px] rounded-full bg-gradient-to-b from-[#2563EB] via-[#60A5FA] to-[#BFDBFE]"
            />

            <div className="space-y-6">
              {visibleMilestones.map((m, idx) => {
                const isSelected = activeYear === m.year;
                return (
                  <article
                    key={`${m.year}-${m.entity}`}
                    id={`milestone-${m.year}`}
                    className={`relative bg-white rounded-3xl border p-6 sm:p-7 grid grid-cols-1 md:grid-cols-12 gap-6 items-center scroll-mt-24 transition shadow-[0_6px_28px_rgba(15,52,96,0.03)] ${
                      isSelected
                        ? "border-[#2563EB] ring-2 ring-[#2563EB]/15"
                        : "border-[#EAE4D7] hover:border-[#93C5FD]"
                    }`}
                  >
                    {/* Connected Timeline Point / Node on the Vertical Spine */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-10 sm:-left-14 top-8 h-8 w-8 sm:h-10 sm:w-10 rounded-full flex items-center justify-center font-mono text-[11px] font-bold transition ring-4 ring-[#FBF9F5] ${
                        isSelected
                          ? "bg-[#0F3460] text-white scale-105"
                          : "bg-[#2563EB] text-white"
                      }`}
                    >
                      0{idx + 1}
                    </span>

                    {/* Official Company Logo Frame */}
                    <div className="md:col-span-3 rounded-2xl bg-[#FBF9F5] border border-[#EAE4D7] p-4 h-28 flex items-center justify-center">
                      <img
                        src={m.logo}
                        alt={`Logo ${m.entity}`}
                        className="max-h-20 max-w-full object-contain"
                      />
                    </div>

                    {/* Milestone Narrative */}
                    <div className="md:col-span-9 space-y-2">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-serif text-2xl sm:text-3xl font-bold text-[#2563EB]">
                          {m.year}
                        </span>
                        <span className="rounded-full bg-[#EFF6FF] text-[#0F3460] px-3 py-1 text-[11px] font-medium">
                          {m.category}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                          <MapPin className="h-3.5 w-3.5 text-[#2563EB] shrink-0" />
                          {m.location}
                        </span>
                      </div>

                      <h3 className="font-serif text-xl sm:text-2xl text-[#0F3460]">
                        {m.entity}
                        {m.subtitle && (
                          <span className="font-sans text-xs sm:text-sm font-normal text-slate-500 ml-2">
                            ({m.subtitle})
                          </span>
                        )}
                      </h3>

                      <p className="text-sm text-slate-600 leading-relaxed">
                        {m.description}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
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
