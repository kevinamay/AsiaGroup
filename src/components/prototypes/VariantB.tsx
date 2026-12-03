"use client";

import { useState } from "react";
import { ASIA_GROUP_DATA } from "@/data/asiaGroupData";
import {
  CheckCircle2,
  Cpu,
  Factory,
  FileCheck2,
  Globe,
  MapPin,
  Phone,
  Recycle,
  ShieldCheck,
  SlidersHorizontal,
} from "lucide-react";

const CAPABILITY_FILTERS = [
  "Semua",
  "PET",
  "HDPE",
  "PP",
  "Daur Ulang",
  "Geosintetik",
  "Mesin",
] as const;

export function VariantB() {
  const [capFilter, setCapFilter] =
    useState<(typeof CAPABILITY_FILTERS)[number]>("Semua");
  const [activeSubId, setActiveSubId] = useState(
    ASIA_GROUP_DATA.subsidiaries[0].id
  );
  const [activeCertId, setActiveCertId] = useState(
    ASIA_GROUP_DATA.certifications[0].id
  );

  const filteredSubsidiaries = ASIA_GROUP_DATA.subsidiaries.filter((s) => {
    if (capFilter === "Semua") return true;
    const hay = [
      ...s.materialsOrFocus,
      ...s.highlights,
      s.category,
      s.tagline,
    ]
      .join(" ")
      .toLowerCase();
    return hay.includes(capFilter.toLowerCase());
  });

  const inspectedSub =
    ASIA_GROUP_DATA.subsidiaries.find((s) => s.id === activeSubId) ??
    ASIA_GROUP_DATA.subsidiaries[0];

  const inspectedCert =
    ASIA_GROUP_DATA.certifications.find((c) => c.id === activeCertId) ??
    ASIA_GROUP_DATA.certifications[0];

  return (
    <div className="min-h-screen bg-[#060B14] text-slate-100 pb-24 flex flex-col lg:flex-row">
      {/* Left Fixed Industrial Rail Navigation */}
      <aside className="lg:w-72 lg:fixed lg:inset-y-0 lg:left-0 bg-[#09111F] border-b lg:border-b-0 lg:border-r border-slate-800 z-30 flex flex-col justify-between p-5">
        <div>
          <div className="flex items-center gap-3 pb-5 border-b border-slate-800">
            <div className="bg-white p-1.5 rounded">
              <img
                src={ASIA_GROUP_DATA.brand.logo}
                alt="Asia Group"
                className="h-8 w-auto object-contain"
              />
            </div>
            <div>
              <div className="font-mono text-[10px] tracking-[0.2em] text-cyan-400 uppercase">
                SEJAK 1962 · SURABAYA
              </div>
              <div className="font-display font-bold text-sm tracking-tight">
                BERKAS TEKNIS INDUSTRI
              </div>
            </div>
          </div>

          <nav className="mt-5 flex lg:flex-col gap-1.5 overflow-x-auto no-scrollbar">
            {[
              { href: "#var-b-telemetry", code: "01", label: "Telemetri Grup" },
              { href: "#var-b-matrix", code: "02", label: "Matriks Entitas" },
              { href: "#var-b-timeline", code: "03", label: "Catatan Ekspansi" },
              { href: "#var-b-compliance", code: "04", label: "Kepatuhan & Mutu" },
              { href: "#var-b-products", code: "05", label: "Spesifikasi Produk" },
              { href: "#var-b-csr", code: "06", label: "CSR & Klien" },
            ].map((item) => (
              <a
                key={item.code}
                href={item.href}
                className="flex items-center gap-2.5 px-3 py-2 rounded text-xs font-mono text-slate-300 hover:bg-cyan-500/10 hover:text-cyan-300 border border-transparent hover:border-cyan-500/30 transition shrink-0"
              >
                <span className="text-cyan-500">[{item.code}]</span>
                <span>{item.label}</span>
              </a>
            ))}
          </nav>
        </div>

        <div className="hidden lg:block pt-5 border-t border-slate-800 space-y-2 text-[11px] font-mono text-slate-400">
          <div className="flex items-center gap-2 text-emerald-400">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            SIAP EKSPOR · 8 PASAR
          </div>
          <div className="leading-relaxed">
            Jl. Rungkut Industri III/52
            <br />
            Surabaya 60293, Indonesia
          </div>
          <div className="text-cyan-400">{ASIA_GROUP_DATA.contact.phone}</div>
        </div>
      </aside>

      {/* Main Command Canvas */}
      <main className="lg:pl-72 flex-1 min-w-0">
        {/* Top Engineering Header */}
        <section
          id="var-b-telemetry"
          className="border-b border-slate-800 bg-[radial-gradient(ellipse_at_top_right,_rgba(6,182,212,0.14),_transparent_55%)] p-6 sm:p-10"
        >
          <div className="max-w-6xl mx-auto grid grid-cols-1 xl:grid-cols-12 gap-8 items-center">
            <div className="xl:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-cyan-500/10 border border-cyan-500/30 font-mono text-[11px] text-cyan-300 uppercase tracking-widest">
                <Cpu className="h-3.5 w-3.5" />
                Injection Moulding · Blow Moulding · Daur Ulang · Perdagangan
              </div>
              <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight leading-[1.08]">
                Manufaktur Plastik Presisi &amp; Rantai Pasok Terintegrasi
              </h1>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                {ASIA_GROUP_DATA.brand.aboutParagraphs[0]}
              </p>

              {/* Telemetry Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                {[
                  { k: "DIDIRIKAN", v: "1962", sub: "Sidodadi, Surabaya" },
                  { k: "PABRIK PERTAMA", v: "4.600 m²", sub: "1982 · SIER" },
                  { k: "PUSAT DAUR ULANG", v: "15 Ha", sub: "2015 · Pasuruan" },
                  { k: "B2B SIAPLAST", v: "500+", sub: "Pelanggan Resin" },
                ].map((stat) => (
                  <div
                    key={stat.k}
                    className="bg-[#0B1424] border border-slate-800 p-3.5 rounded"
                  >
                    <div className="font-mono text-[10px] text-slate-400">
                      {stat.k}
                    </div>
                    <div className="font-display text-2xl font-bold text-cyan-300 mt-1">
                      {stat.v}
                    </div>
                    <div className="text-[11px] text-slate-400 mt-0.5">
                      {stat.sub}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="xl:col-span-5 grid grid-cols-2 gap-3">
              <div className="col-span-2 relative rounded overflow-hidden border border-slate-700 h-52">
                <img
                  src={ASIA_GROUP_DATA.brand.heroBuilding}
                  alt="Pabrik Asia Group"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-2 left-2 bg-black/75 backdrop-blur px-2.5 py-1 font-mono text-[10px] text-cyan-300 border border-cyan-500/30">
                  FASILITAS // SURABAYA · SIDOARJO · TANGERANG · PASURUAN
                </div>
              </div>
              <div className="bg-[#0B1424] border border-slate-800 rounded p-3 flex items-center gap-3">
                <img
                  src={ASIA_GROUP_DATA.founder.photo}
                  alt="Alex Yoe"
                  className="h-14 w-14 rounded object-cover border border-slate-700 shrink-0"
                />
                <div>
                  <div className="font-mono text-[10px] text-amber-400">
                    PENDIRI
                  </div>
                  <div className="font-bold text-sm">Alex Yoe</div>
                  <div className="text-[11px] text-slate-400">
                    21 Jan 1955 · Surabaya
                  </div>
                </div>
              </div>
              <div className="bg-[#0B1424] border border-slate-800 rounded p-3 flex flex-col justify-center">
                <div className="font-mono text-[10px] text-emerald-400 flex items-center gap-1">
                  <Globe className="h-3 w-3" /> JANGKAUAN EKSPOR
                </div>
                <div className="text-[11px] text-slate-300 mt-1 leading-snug">
                  {ASIA_GROUP_DATA.brand.exportMarkets.join(" · ")}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 02: Interactive Subsidiary & Capability Matrix */}
        <section
          id="var-b-matrix"
          className="border-b border-slate-800 p-6 sm:p-10"
        >
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <div>
                <div className="font-mono text-xs text-cyan-400">
                  [02] MATRIKS KAPABILITAS &amp; ANAK PERUSAHAAN
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold mt-1">
                  Saring Entitas Grup Berdasarkan Polimer &amp; Kapabilitas
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <SlidersHorizontal className="h-4 w-4 text-slate-400 mr-1" />
                {CAPABILITY_FILTERS.map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setCapFilter(f)}
                    className={`px-3 py-1.5 rounded font-mono text-xs border transition cursor-pointer ${
                      capFilter === f
                        ? "bg-cyan-500 text-slate-950 border-cyan-400 font-bold"
                        : "bg-[#0B1424] text-slate-300 border-slate-700 hover:border-cyan-500/50"
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Entity Selector List */}
              <div className="lg:col-span-5 space-y-2.5">
                {filteredSubsidiaries.map((sub) => {
                  const selected = sub.id === inspectedSub.id;
                  return (
                    <button
                      key={sub.id}
                      type="button"
                      onClick={() => setActiveSubId(sub.id)}
                      className={`w-full text-left p-4 rounded border transition flex items-center gap-4 cursor-pointer ${
                        selected
                          ? "bg-cyan-500/10 border-cyan-400"
                          : "bg-[#0B1424] border-slate-800 hover:border-slate-600"
                      }`}
                    >
                      <div className="h-12 w-12 bg-white rounded p-1 shrink-0 flex items-center justify-center">
                        <img
                          src={sub.logo}
                          alt={sub.name}
                          className="max-h-full max-w-full object-contain"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display font-bold text-sm truncate">
                            {sub.name}
                          </span>
                          <span className="font-mono text-[10px] text-cyan-400 shrink-0">
                            EST.{sub.established}
                          </span>
                        </div>
                        <div className="text-xs text-slate-400 truncate mt-0.5">
                          {sub.category} · {sub.location}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Active Technical Dossier Pane */}
              <div className="lg:col-span-7 bg-[#0B1424] border border-slate-800 rounded overflow-hidden flex flex-col">
                <div className="relative h-56 sm:h-64 overflow-hidden border-b border-slate-800">
                  <img
                    src={inspectedSub.photo}
                    alt={inspectedSub.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1424] via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-4">
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-widest px-2 py-0.5 bg-cyan-500 text-slate-950 font-bold rounded">
                        {inspectedSub.category}
                      </span>
                      <h3 className="font-display text-2xl font-bold mt-1.5">
                        {inspectedSub.name}
                      </h3>
                    </div>
                  </div>
                </div>

                <div className="p-6 space-y-5 flex-1">
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {inspectedSub.summary}
                  </p>

                  <div>
                    <div className="font-mono text-[11px] text-slate-400 uppercase mb-2">
                      Spesifikasi Operasional
                    </div>
                    <ul className="space-y-2">
                      {inspectedSub.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-start gap-2 text-xs sm:text-sm text-slate-200"
                        >
                          <CheckCircle2 className="h-4 w-4 text-cyan-400 shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-slate-800 flex flex-wrap gap-2">
                    {inspectedSub.materialsOrFocus.map((m) => (
                      <span
                        key={m}
                        className="font-mono text-[11px] px-2.5 py-1 rounded bg-slate-900 border border-slate-700 text-cyan-300"
                      >
                        {m}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 03: Timeline Log */}
        <section
          id="var-b-timeline"
          className="border-b border-slate-800 p-6 sm:p-10"
        >
          <div className="max-w-6xl mx-auto">
            <div className="font-mono text-xs text-cyan-400">
              [03] CATATAN EKSPANSI (1982–2024)
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold mt-1 mb-6">
              Tonggak Kronologis Infrastruktur
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {ASIA_GROUP_DATA.timeline.map((m) => (
                <div
                  key={m.year + m.entity}
                  className="bg-[#0B1424] border border-slate-800 p-4 rounded flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xl font-bold text-amber-400">
                        {m.year}
                      </span>
                      <span className="font-mono text-[10px] text-slate-400 border border-slate-700 px-2 py-0.5 rounded">
                        {m.category}
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-base mt-2">
                      {m.entity}
                    </h3>
                    <div className="text-[11px] text-cyan-400 font-mono mt-0.5">
                      {m.location}
                    </div>
                    <p className="text-xs text-slate-300 mt-2.5 leading-relaxed">
                      {m.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 04: Compliance & Certification Inspector */}
        <section
          id="var-b-compliance"
          className="border-b border-slate-800 p-6 sm:p-10"
        >
          <div className="max-w-6xl mx-auto">
            <div className="font-mono text-xs text-cyan-400 flex items-center gap-2">
              <ShieldCheck className="h-4 w-4" />
              [04] KEPATUHAN MUTU &amp; REGULASI
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold mt-1 mb-6">
              Sertifikasi &amp; Standar Terverifikasi
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-[#0B1424] border border-slate-800 rounded p-5">
              <div className="lg:col-span-5 space-y-2">
                {ASIA_GROUP_DATA.certifications.map((cert) => (
                  <button
                    key={cert.id}
                    type="button"
                    onClick={() => setActiveCertId(cert.id)}
                    className={`w-full text-left p-3.5 rounded border transition cursor-pointer ${
                      cert.id === inspectedCert.id
                        ? "bg-cyan-500/15 border-cyan-400 text-white"
                        : "bg-[#060B14] border-slate-800 text-slate-300 hover:border-slate-600"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-display font-bold text-sm">
                        {cert.name}
                      </span>
                      <FileCheck2 className="h-4 w-4 text-cyan-400" />
                    </div>
                    <div className="font-mono text-[11px] text-slate-400 mt-1">
                      {cert.holder} · {cert.identifier}
                    </div>
                  </button>
                ))}
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center bg-[#060B14] border border-slate-800 p-4 rounded">
                <div className="sm:col-span-5 bg-white p-2 rounded">
                  <img
                    src={inspectedCert.image}
                    alt={inspectedCert.name}
                    className="w-full h-64 object-contain"
                  />
                </div>
                <div className="sm:col-span-7 space-y-3">
                  <div className="font-mono text-xs text-amber-400">
                    REG // {inspectedCert.identifier}
                  </div>
                  <h3 className="font-display text-xl font-bold">
                    {inspectedCert.name}
                  </h3>
                  <div className="text-xs text-slate-400">
                    Pemegang:{" "}
                    <span className="text-white">{inspectedCert.holder}</span>
                    <br />
                    Penerbit:{" "}
                    <span className="text-white">{inspectedCert.issuer}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-slate-800 pt-3">
                    {inspectedCert.scope}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 05: Product Spec Gallery */}
        <section
          id="var-b-products"
          className="border-b border-slate-800 p-6 sm:p-10"
        >
          <div className="max-w-6xl mx-auto">
            <div className="font-mono text-xs text-cyan-400">
              [05] GALERI PRODUK &amp; APLIKASI
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold mt-1 mb-6">
              Kemasan Terrekayasa &amp; Hasil Produksi Industri
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {ASIA_GROUP_DATA.products.slice(0, 16).map((p) => (
                <div
                  key={p.id}
                  className="bg-[#0B1424] border border-slate-800 rounded overflow-hidden"
                >
                  <img
                    src={p.image}
                    alt={p.name}
                    className="w-full h-36 object-cover"
                  />
                  <div className="p-3">
                    <div className="font-mono text-[10px] text-cyan-400">
                      {p.material}
                    </div>
                    <div className="font-bold text-xs mt-0.5 text-white">
                      {p.name}
                    </div>
                    <div className="text-[11px] text-slate-400 mt-0.5 truncate">
                      {p.entity}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 06: CSR, Clients & Contact */}
        <section id="var-b-csr" className="p-6 sm:p-10">
          <div className="max-w-6xl mx-auto space-y-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-[#0B1424] border border-slate-800 rounded p-5">
                <div className="font-mono text-xs text-emerald-400 mb-3 flex items-center gap-2">
                  <Recycle className="h-4 w-4" />
                  CSR &amp; PELESTARIAN LINGKUNGAN
                </div>
                <div className="space-y-3">
                  {ASIA_GROUP_DATA.csrInitiatives.map((c) => (
                    <div
                      key={c.id}
                      className="flex gap-3 bg-[#060B14] border border-slate-800 p-3 rounded"
                    >
                      <img
                        src={c.photo}
                        alt={c.title}
                        className="w-20 h-20 object-cover rounded shrink-0"
                      />
                      <div>
                        <div className="text-xs font-bold text-white">
                          {c.title}
                        </div>
                        <div className="font-mono text-[10px] text-emerald-400">
                          {c.entity} · {c.metricBadge}
                        </div>
                        <p className="text-[11px] text-slate-400 mt-1 line-clamp-2">
                          {c.summary}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-[#0B1424] border border-slate-800 rounded p-5 flex flex-col justify-between">
                <div>
                  <div className="font-mono text-xs text-cyan-400 mb-3 flex items-center gap-2">
                    <Factory className="h-4 w-4" />
                    JARINGAN PELANGGAN KORPORAT
                  </div>
                  <div className="bg-white rounded p-3">
                    <img
                      src={ASIA_GROUP_DATA.customersGridImage}
                      alt="Pelanggan Asia Group"
                      className="w-full h-auto object-contain"
                    />
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-slate-300">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-cyan-400" />
                    {ASIA_GROUP_DATA.contact.address}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-cyan-300">
                    <Phone className="h-3.5 w-3.5" />
                    {ASIA_GROUP_DATA.contact.phone} ·{" "}
                    {ASIA_GROUP_DATA.contact.email}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
