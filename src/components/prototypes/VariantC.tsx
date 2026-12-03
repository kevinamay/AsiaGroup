"use client";

import { useState } from "react";
import { ASIA_GROUP_DATA } from "@/data/asiaGroupData";
import {
  ArrowRight,
  Award,
  Building,
  Check,
  Factory,
  Globe2,
  Mail,
  MapPin,
  Network,
  Phone,
  Recycle,
  Truck,
} from "lucide-react";

const FOOTPRINT_HUBS = [
  {
    region: "Surabaya (SIER & Rungkut)",
    year: "1962 / 1982 / 2011",
    role: "Kantor Pusat Grup, CV Asia (4.600 m² + 1,25 ha), PT Yoewono Jaya Mandiri",
    highlight: "Akar awal di Sidodadi & pusat manufaktur utama Jawa Timur.",
  },
  {
    region: "Sidoarjo, Jawa Timur",
    year: "1991",
    role: "PT Asia Pramulia Tbk (sebelumnya PT Naralex)",
    highlight: "Kemasan pangan dan industri bervolume tinggi berbahan PET, HDPE & PP.",
  },
  {
    region: "Gunung Gangsir, Pasuruan",
    year: "2015 / 2024",
    role: "PT Asia Plastik (Pusat Daur Ulang 15 Ha) & Pabrik Galon PET ASPRA",
    highlight: "Pusat daur ulang plastik sirkular + fasilitas galon air PET 2024.",
  },
  {
    region: "Pasar Kemis, Tangerang",
    year: "2000",
    role: "PT Bioplast Unggul (sebelumnya Central Asia)",
    highlight: "Pabrik manufaktur strategis Jawa Barat untuk melayani Indonesia bagian barat.",
  },
  {
    region: "Jawa Tengah",
    year: "1985",
    role: "CV Asia Maju",
    highlight: "Ekspansi regional strategis awal ke wilayah Jawa Tengah.",
  },
];

export function VariantC() {
  const [selectedEntityId, setSelectedEntityId] = useState(
    ASIA_GROUP_DATA.subsidiaries[0].id
  );
  const [activeHubIndex, setActiveHubIndex] = useState(0);

  const selectedEntity =
    ASIA_GROUP_DATA.subsidiaries.find((s) => s.id === selectedEntityId) ??
    ASIA_GROUP_DATA.subsidiaries[0];

  return (
    <div className="min-h-screen bg-[#F1F5F9] text-slate-900 pb-24">
      {/* Top Corporate Bar */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-5 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img
              src={ASIA_GROUP_DATA.brand.logo}
              alt="Asia Group"
              className="h-9 w-auto object-contain"
            />
            <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full bg-blue-50 text-[#0B2C59]">
              <Network className="h-3.5 w-3.5" />
              Atlas Ekosistem Holding
            </span>
          </div>

          <div className="hidden md:flex items-center gap-6 text-xs font-semibold text-slate-600">
            <a href="#var-c-atlas" className="hover:text-[#0B2C59]">
              Ekosistem Grup
            </a>
            <a href="#var-c-footprint" className="hover:text-[#0B2C59]">
              Jejak &amp; Ekspor
            </a>
            <a href="#var-c-founder" className="hover:text-[#0B2C59]">
              Pendiri &amp; Linimasa
            </a>
            <a href="#var-c-proof" className="hover:text-[#0B2C59]">
              Pelanggan &amp; Sertifikasi
            </a>
          </div>

          <a
            href="#var-c-contact"
            className="text-xs font-bold px-4 py-2 rounded-lg bg-[#0B2C59] text-white hover:bg-blue-800 transition"
          >
            Hubungi Grup
          </a>
        </div>
      </header>

      {/* Hero Portal Banner */}
      <section className="bg-gradient-to-br from-[#082247] via-[#0B2C59] to-[#134284] text-white">
        <div className="max-w-7xl mx-auto px-5 py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider bg-white/10 px-3 py-1 rounded-full text-sky-200">
              Berdiri Sejak 1962 · Surabaya, Indonesia
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-bold leading-tight">
              Satu Grup Holding. Tiga Pilar. Tujuh Perusahaan Spesialis.
            </h1>
            <p className="text-sky-100/90 text-sm sm:text-base max-w-2xl leading-relaxed">
              Jelajahi bagaimana Asia Group menghubungkan distribusi resin
              plastik, mesin PET blow-molding, manufaktur injection &amp; blow
              moulding, geosintetik, dan pusat daur ulang 15 hektare menjadi
              satu ekosistem industri terpadu.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              {ASIA_GROUP_DATA.brand.exportMarkets.map((country) => (
                <span
                  key={country}
                  className="text-[11px] font-medium px-2.5 py-1 rounded bg-white/10 border border-white/15"
                >
                  {country}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-3">
            <img
              src={ASIA_GROUP_DATA.brand.heroBuilding}
              alt="Fasilitas Asia Group"
              className="col-span-2 h-48 w-full object-cover rounded-xl border border-white/20 shadow-lg"
            />
            <div className="bg-white/10 backdrop-blur rounded-xl p-3.5 border border-white/15">
              <div className="text-2xl font-bold">40+ Thn</div>
              <div className="text-xs text-sky-200">Pengalaman Manufaktur</div>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-xl p-3.5 border border-white/15">
              <div className="text-2xl font-bold">8 Negara</div>
              <div className="text-xs text-sky-200">ASEAN, India, AU, ZA</div>
            </div>
          </div>
        </div>
      </section>

      {/* Primary Interactive Affordance: Holding Ecosystem Map */}
      <section id="var-c-atlas" className="max-w-7xl mx-auto px-5 py-12">
        <div className="mb-6">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B2C59]">
            Navigator Interaktif Ekosistem Grup
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Klik entitas usaha mana saja di 3 kategori bisnis untuk melihat
            pabrik, produk, dan perannya di dalam Asia Group.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left 3-Pillar Selector Tree */}
          <div className="lg:col-span-5 space-y-4">
            {(
              [
                {
                  cat: "Manufaktur Plastik",
                  icon: Factory,
                  badgeBg: "bg-blue-600",
                },
                {
                  cat: "Daur Ulang",
                  icon: Recycle,
                  badgeBg: "bg-emerald-600",
                },
                {
                  cat: "Perusahaan Dagang",
                  icon: Truck,
                  badgeBg: "bg-rose-600",
                },
              ] as const
            ).map(({ cat, icon: Icon, badgeBg }) => {
              const items = ASIA_GROUP_DATA.subsidiaries.filter(
                (s) => s.category === cat
              );
              return (
                <div
                  key={cat}
                  className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm"
                >
                  <div className="flex items-center gap-2.5 mb-3">
                    <span
                      className={`h-7 w-7 rounded-lg ${badgeBg} text-white flex items-center justify-center`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="font-bold text-sm uppercase tracking-wide text-slate-800">
                      {cat}
                    </span>
                  </div>

                  <div className="space-y-2">
                    {items.map((sub) => {
                      const active = sub.id === selectedEntity.id;
                      return (
                        <button
                          key={sub.id}
                          type="button"
                          onClick={() => setSelectedEntityId(sub.id)}
                          className={`w-full text-left p-2.5 rounded-xl border transition flex items-center justify-between gap-3 cursor-pointer ${
                            active
                              ? "bg-[#0B2C59] text-white border-[#0B2C59] shadow"
                              : "bg-slate-50 text-slate-800 border-slate-200 hover:bg-blue-50/60"
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="h-10 w-10 rounded-lg bg-white p-1 shrink-0 flex items-center justify-center border border-slate-200">
                              <img
                                src={sub.logo}
                                alt={sub.name}
                                className="max-h-full max-w-full object-contain"
                              />
                            </div>
                            <div className="min-w-0">
                              <div className="font-bold text-sm truncate">
                                {sub.name}
                              </div>
                              <div
                                className={`text-[11px] truncate ${
                                  active ? "text-sky-200" : "text-slate-500"
                                }`}
                              >
                                Sejak {sub.established} · {sub.shortName}
                              </div>
                            </div>
                          </div>
                          <ArrowRight className="h-4 w-4 shrink-0 opacity-75" />
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Executive Entity Dossier */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="relative h-64 sm:h-72 bg-slate-900">
              <img
                src={selectedEntity.photo}
                alt={selectedEntity.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4 bg-white rounded-xl p-2 shadow-md border border-slate-100">
                <img
                  src={selectedEntity.logo}
                  alt={selectedEntity.name}
                  className="h-12 w-12 object-contain"
                />
              </div>
              <div className="absolute bottom-4 left-4 right-4 bg-slate-950/80 backdrop-blur-md text-white p-4 rounded-xl">
                <div className="text-[11px] font-bold uppercase tracking-widest text-amber-300">
                  {selectedEntity.category} · Sejak {selectedEntity.established}
                </div>
                <h3 className="font-display text-2xl font-bold mt-0.5">
                  {selectedEntity.name}
                </h3>
                <div className="flex items-center gap-1.5 text-xs text-slate-300 mt-1">
                  <MapPin className="h-3.5 w-3.5 text-sky-400" />
                  {selectedEntity.location}
                </div>
              </div>
            </div>

            <div className="p-6 space-y-6">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Peran di Asia Group
                </div>
                <p className="text-slate-700 text-sm sm:text-base mt-1.5 leading-relaxed">
                  {selectedEntity.summary}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {selectedEntity.highlights.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2.5 bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs sm:text-sm text-slate-700"
                  >
                    <Check className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-100">
                <div className="flex flex-wrap gap-1.5">
                  {selectedEntity.materialsOrFocus.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-semibold px-3 py-1 rounded-full bg-blue-50 text-[#0B2C59]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="text-xs text-slate-500">
                  Sektor: {selectedEntity.sectors.join(", ")}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Geographical Footprint Atlas */}
      <section id="var-c-footprint" className="bg-white border-y border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-5">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-rose-600">
                Jejak Industri
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B2C59] mt-1">
                Pusat Manufaktur &amp; Daur Ulang di Pulau Jawa
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 text-xs text-slate-600 bg-slate-100 px-3 py-1.5 rounded-full">
              <Globe2 className="h-4 w-4 text-[#0B2C59]" />
              Ekspor ke Malaysia, Filipina, India, Vietnam, Australia, Singapura &amp; Afrika Selatan
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {FOOTPRINT_HUBS.map((hub, idx) => (
              <button
                key={hub.region}
                type="button"
                onClick={() => setActiveHubIndex(idx)}
                className={`text-left p-4 rounded-2xl border transition cursor-pointer flex flex-col justify-between ${
                  activeHubIndex === idx
                    ? "bg-[#0B2C59] text-white border-[#0B2C59] shadow-md"
                    : "bg-slate-50 text-slate-800 border-slate-200 hover:border-blue-300"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Building className="h-4 w-4 opacity-75" />
                    <span
                      className={`text-[11px] font-mono ${
                        activeHubIndex === idx ? "text-amber-300" : "text-slate-500"
                      }`}
                    >
                      {hub.year}
                    </span>
                  </div>
                  <div className="font-bold text-sm mt-2">{hub.region}</div>
                  <div
                    className={`text-xs mt-1 ${
                      activeHubIndex === idx ? "text-sky-100" : "text-slate-600"
                    }`}
                  >
                    {hub.role}
                  </div>
                </div>
                <div
                  className={`text-[11px] mt-3 pt-2 border-t ${
                    activeHubIndex === idx
                      ? "border-white/20 text-sky-200"
                      : "border-slate-200 text-slate-500"
                  }`}
                >
                  {hub.highlight}
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Founder & Timeline Compact Bento */}
      <section id="var-c-founder" className="max-w-7xl mx-auto px-5 py-12 grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-4">
              <img
                src={ASIA_GROUP_DATA.founder.photo}
                alt="Alex Yoe"
                className="w-20 h-20 rounded-2xl object-cover border border-slate-200"
              />
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-rose-600">
                  {ASIA_GROUP_DATA.founder.title}
                </div>
                <h3 className="font-display text-2xl font-bold text-[#0B2C59]">
                  {ASIA_GROUP_DATA.founder.name}
                </h3>
                <div className="text-xs text-slate-500">
                  {ASIA_GROUP_DATA.founder.birth}
                </div>
              </div>
            </div>
            <p className="text-sm text-slate-600 mt-4 leading-relaxed">
              {ASIA_GROUP_DATA.founder.bio}
            </p>
          </div>

          <div className="mt-5 space-y-3">
            <div className="bg-blue-50 border border-blue-100 rounded-xl p-3.5">
              <div className="text-[11px] font-bold uppercase text-[#0B2C59]">
                Visi
              </div>
              <p className="text-xs text-slate-700 mt-1">
                {ASIA_GROUP_DATA.founder.vision}
              </p>
            </div>
            <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-3.5">
              <div className="text-[11px] font-bold uppercase text-emerald-800">
                Misi
              </div>
              <p className="text-xs text-slate-700 mt-1">
                {ASIA_GROUP_DATA.founder.mission}
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6">
          <h3 className="font-display text-xl font-bold text-[#0B2C59] mb-4">
            Linimasa Pertumbuhan Grup (1982–2024)
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {ASIA_GROUP_DATA.timeline.map((m) => (
              <div
                key={m.year + m.entity}
                className="p-3 rounded-xl bg-slate-50 border border-slate-200"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono font-bold text-base text-rose-600">
                    {m.year}
                  </span>
                  <img
                    src={m.logo}
                    alt={m.entity}
                    className="h-7 w-7 object-contain"
                  />
                </div>
                <div className="font-bold text-xs text-[#0B2C59] mt-2">
                  {m.entity}
                </div>
                <p className="text-[11px] text-slate-600 mt-1 line-clamp-3">
                  {m.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Proof, CSR, Products & Contact */}
      <section id="var-c-proof" className="max-w-7xl mx-auto px-5 pb-12 space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6">
            <h3 className="font-display text-xl font-bold text-[#0B2C59] mb-4">
              Pelanggan Kami
            </h3>
            <img
              src={ASIA_GROUP_DATA.customersGridImage}
              alt="Pelanggan Asia Group"
              className="w-full h-auto object-contain"
            />
          </div>

          <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0B2C59] mb-3">
                <Award className="h-4 w-4 text-rose-600" />
                Sertifikasi Umum
              </div>
              <div className="space-y-2.5">
                {ASIA_GROUP_DATA.certifications.map((c) => (
                  <div
                    key={c.id}
                    className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-50 border border-slate-200"
                  >
                    <img
                      src={c.image}
                      alt={c.name}
                      className="h-12 w-10 object-contain bg-white border border-slate-200 rounded"
                    />
                    <div className="min-w-0">
                      <div className="font-bold text-xs text-[#0B2C59]">
                        {c.name}
                      </div>
                      <div className="text-[11px] text-slate-500 truncate">
                        {c.holder} · {c.identifier}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 grid grid-cols-4 gap-2 pt-4 border-t border-slate-100">
              {ASIA_GROUP_DATA.products.slice(0, 4).map((p) => (
                <img
                  key={p.id}
                  src={p.image}
                  alt={p.name}
                  title={p.name}
                  className="h-14 w-full object-cover rounded-lg border border-slate-200"
                />
              ))}
            </div>
          </div>
        </div>

        {/* CSR Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {ASIA_GROUP_DATA.csrInitiatives.map((csr) => (
            <div
              key={csr.id}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden"
            >
              <img
                src={csr.photo}
                alt={csr.title}
                className="h-36 w-full object-cover"
              />
              <div className="p-4">
                <div className="text-[10px] font-bold uppercase text-emerald-700">
                  {csr.metricBadge}
                </div>
                <div className="font-bold text-sm text-[#0B2C59] mt-1">
                  {csr.title}
                </div>
                <p className="text-xs text-slate-600 mt-1 line-clamp-2">
                  {csr.summary}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer Contact */}
      <footer id="var-c-contact" className="bg-[#0B2C59] text-white py-10">
        <div className="max-w-7xl mx-auto px-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="font-display text-xl font-bold">Asia Group</div>
            <p className="text-xs text-sky-200 mt-1">
              {ASIA_GROUP_DATA.contact.commitment}
            </p>
          </div>
          <div className="flex flex-wrap gap-6 text-xs text-sky-100">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-amber-300" />
              {ASIA_GROUP_DATA.contact.address}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Phone className="h-4 w-4 text-amber-300" />
              {ASIA_GROUP_DATA.contact.phone}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Mail className="h-4 w-4 text-amber-300" />
              {ASIA_GROUP_DATA.contact.email}
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
