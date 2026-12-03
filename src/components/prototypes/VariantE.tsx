"use client";

import { useState } from "react";
import { ASIA_GROUP_DATA } from "@/data/asiaGroupData";
import {
  ArrowRight,
  Award,
  Factory,
  Globe,
  HeartHandshake,
  Leaf,
  Mail,
  MapPin,
  Phone,
  Recycle,
  RefreshCw,
  Truck,
} from "lucide-react";

const LIFECYCLE_STAGES = [
  {
    step: "01",
    title: "Resin Bertanggung Jawab & Rekayasa Mesin",
    subtitle: "Siaplast (Sejak 2002) & PT Jaya Inovatif Masindo (Sejak 2024)",
    icon: Truck,
    photo: "/images/crops/div-siaplast.jpg",
    summary:
      "PT Sinergi Abadi Plastik (Siaplast) memasok resin PE, PP, PET, HDPE, LDPE, LLDPE, dan ABS ke lebih dari 500 pelanggan B2B, sementara PT Jaya Inovatif Masindo menghadirkan mesin PET blow-molding yang efisien.",
    metrics: [
      "7 jenis polimer utama didistribusikan",
      "500+ klien manufaktur B2B",
      "Peralatan PET blow-molding & rekayasa purna jual",
    ],
  },
  {
    step: "02",
    title: "Produksi Kemasan Aman Pangan Tersertifikasi",
    subtitle: "CV Asia (1982), PT Asia Pramulia Tbk (1991), PT Bioplast Unggul (2000)",
    icon: Factory,
    photo: "/images/crops/div-aspra.jpg",
    summary:
      "Pabrik injection moulding dan blow moulding di Surabaya, Sidoarjo, Gunung Gangsir, dan Tangerang memproduksi botol, galon, jerigen, palet, dan toples bersertifikat ISO 9001:2015, HACCP, Halal, Food Grade, dan TKDN (48,51%).",
    metrics: [
      "Pusat SIER Surabaya 4.600 m² + 1,25 ha",
      "Pabrik galon air PET Gunung Gangsir 2024",
      "8 negara tujuan ekspor di Asia, Australia & Afrika",
    ],
  },
  {
    step: "03",
    title: "Pusat Daur Ulang Plastik Sirkular 15 Hektare",
    subtitle: "PT Asia Plastik · Gunung Gangsir, Pasuruan (Sejak 2015)",
    icon: Recycle,
    photo: "/images/crops/div-asia-plastik.jpg",
    summary:
      "Asia Group mengakuisisi 15 hektare lahan di Gunung Gangsir, Pasuruan untuk mengolah limbah plastik PET, HDPE, dan PP pascakonsumsi serta industri menjadi bahan baku siap pakai—menutup siklus secara internal dan memasok produsen global.",
    metrics: [
      "Pusat daur ulang terdedikasi seluas 15 hektare",
      "Mengolah aliran limbah PET, HDPE & PP",
      "Mengurangi sampah TPA & menghemat sumber daya primer",
    ],
  },
  {
    step: "04",
    title: "Konservasi Pesisir & Kepedulian Sosial",
    subtitle: "Program CSR ASPRA & Asia Plastik",
    icon: HeartHandshake,
    photo: "/images/crops/csr-wonorejo.jpg",
    summary:
      "Di luar lantai pabrik, Asia Group berinvestasi langsung bagi ekosistem pesisir dan masyarakat sekitar—menanam 500 bibit mangrove di Sungai Wonorejo, membersihkan Pantai Kenjeran, serta mendukung panti werdha dan panti asuhan.",
    metrics: [
      "500 bibit mangrove ditanam di Sungai Wonorejo",
      "30–40 anggota tim pada Aksi Bersih Pantai Kenjeran",
      "Bakti sosial Panti Werdha Hargo Dedali & Panti Asuhan Sola Gratia",
    ],
  },
];

export function VariantE() {
  const [activeStage, setActiveStage] = useState(0);
  const stage = LIFECYCLE_STAGES[activeStage];

  return (
    <div className="min-h-screen bg-[#F4FBF8] text-slate-900 pb-24">
      {/* Organic Sustainability Nav */}
      <header className="bg-[#042F2E] text-white sticky top-0 z-30 border-b border-teal-800">
        <div className="max-w-7xl mx-auto px-6 py-3.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-white rounded-md px-2 py-1">
              <img
                src={ASIA_GROUP_DATA.brand.logo}
                alt="Asia Group"
                className="h-7 w-auto object-contain"
              />
            </div>
            <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium text-emerald-300">
              <Leaf className="h-3.5 w-3.5" />
              Manufaktur Sirkular · Sejak 1962
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-xs font-semibold text-teal-100">
            <a href="#var-e-loop" className="hover:text-emerald-300">
              Siklus Sirkular
            </a>
            <a href="#var-e-csr" className="hover:text-emerald-300">
              Dampak CSR
            </a>
            <a href="#var-e-mission" className="hover:text-emerald-300">
              Misi Pendiri
            </a>
            <a href="#var-e-standards" className="hover:text-emerald-300">
              Standar &amp; Produk
            </a>
          </nav>

          <a
            href="#var-e-contact"
            className="text-xs font-bold px-4 py-2 rounded-full bg-emerald-400 text-[#042F2E] hover:bg-emerald-300 transition"
          >
            Bermitra dengan Kami
          </a>
        </div>
      </header>

      {/* Scrollytelling Hero */}
      <section className="bg-[#042F2E] text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-semibold">
              <RefreshCw className="h-3.5 w-3.5" />
              Dari Sidodadi 1962 menuju Ekosistem Plastik Sirkular 15 Hektare
            </div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.06]">
              Manufaktur Plastik Bertanggung Jawab &amp; Pemulihan Sirkular
            </h1>
            <p className="text-teal-100/90 text-base sm:text-lg leading-relaxed max-w-2xl">
              Menjawab tantangan sampah nasional Indonesia (17,4 juta ton sampah
              pada tahun 2023, dengan 18% berupa plastik), Asia Group memadukan
              pengalaman lebih dari 40 tahun di bidang injection dan blow
              moulding dengan fasilitas daur ulang seluas 15 hektare di Pasuruan
              serta pelestarian pesisir yang aktif.
            </p>
            <div className="grid grid-cols-3 gap-4 pt-2 max-w-lg">
              <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
                <div className="text-2xl sm:text-3xl font-bold text-emerald-300">
                  15 Ha
                </div>
                <div className="text-xs text-teal-200 mt-1">
                  Pusat Daur Ulang Pasuruan
                </div>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
                <div className="text-2xl sm:text-3xl font-bold text-emerald-300">
                  500
                </div>
                <div className="text-xs text-teal-200 mt-1">
                  Mangrove Wonorejo
                </div>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
                <div className="text-2xl sm:text-3xl font-bold text-emerald-300">
                  48,51%
                </div>
                <div className="text-xs text-teal-200 mt-1">
                  Nilai TKDN Tersertifikasi
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-3xl overflow-hidden border-2 border-emerald-400/30 shadow-2xl">
              <img
                src="/images/crops/div-asia-plastik.jpg"
                alt="Cacahan Plastik Daur Ulang di PT Asia Plastik"
                className="w-full h-64 object-cover"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl overflow-hidden border border-white/15 h-32">
                <img
                  src={ASIA_GROUP_DATA.brand.heroBuilding}
                  alt="Pabrik Asia Group"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-2xl overflow-hidden border border-white/15 h-32">
                <img
                  src={ASIA_GROUP_DATA.brand.heritageStore}
                  alt="Warisan Sidodadi 1962"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 4-Stage Circular Lifecycle Explorer */}
      <section id="var-e-loop" className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-teal-700">
            Rantai Pasok Terintegrasi
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#042F2E] mt-2">
            Cara Asia Group Menutup Siklus Plastik
          </h2>
        </div>

        {/* Stepper Pills */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
          {LIFECYCLE_STAGES.map((st, idx) => {
            const Icon = st.icon;
            const active = idx === activeStage;
            return (
              <button
                key={st.step}
                type="button"
                onClick={() => setActiveStage(idx)}
                className={`text-left p-4 rounded-2xl border transition cursor-pointer ${
                  active
                    ? "bg-[#042F2E] text-white border-[#042F2E] shadow-lg"
                    : "bg-white text-slate-800 border-teal-100 hover:border-teal-400"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`font-mono text-xs font-bold ${
                      active ? "text-emerald-300" : "text-teal-700"
                    }`}
                  >
                    TAHAP {st.step}
                  </span>
                  <Icon
                    className={`h-4 w-4 ${
                      active ? "text-emerald-300" : "text-teal-700"
                    }`}
                  />
                </div>
                <div className="font-bold text-sm mt-2 leading-snug">
                  {st.title}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Stage Card */}
        <div className="bg-white rounded-3xl border border-teal-100 shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-6 h-72 lg:h-auto relative">
            <img
              src={stage.photo}
              alt={stage.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 left-4 bg-[#042F2E]/90 text-emerald-300 font-mono text-xs px-3 py-1 rounded-full">
              TAHAP {stage.step} / 04
            </div>
          </div>
          <div className="lg:col-span-6 p-8 sm:p-10 flex flex-col justify-between">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-teal-700">
                {stage.subtitle}
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#042F2E] mt-2">
                {stage.title}
              </h3>
              <p className="text-slate-600 mt-4 leading-relaxed">
                {stage.summary}
              </p>

              <div className="mt-6 space-y-2.5">
                {stage.metrics.map((m) => (
                  <div
                    key={m}
                    className="flex items-center gap-2.5 text-sm font-medium text-[#042F2E] bg-emerald-50 border border-emerald-100 px-4 py-2.5 rounded-xl"
                  >
                    <ArrowRight className="h-4 w-4 text-teal-700 shrink-0" />
                    <span>{m}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CSR Initiatives Full Story Grid */}
      <section id="var-e-csr" className="bg-white border-y border-teal-100 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-teal-700">
                Tanggung Jawab Sosial Perusahaan (CSR)
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#042F2E] mt-2">
                Aksi Nyata di Surabaya &amp; Komunitas Sekitar
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {ASIA_GROUP_DATA.csrInitiatives.map((csr) => (
              <article
                key={csr.id}
                className="rounded-3xl bg-[#F4FBF8] border border-teal-100 overflow-hidden flex flex-col"
              >
                <div className="h-60 relative overflow-hidden">
                  <img
                    src={csr.photo}
                    alt={csr.title}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute bottom-3 left-3 bg-[#042F2E]/90 text-emerald-300 text-xs font-bold px-3 py-1 rounded-full">
                    {csr.metricBadge}
                  </span>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-xs font-bold text-teal-700 uppercase tracking-wider">
                      {csr.entity} · {csr.location}
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#042F2E] mt-1.5">
                      {csr.title}
                    </h3>
                    <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">
                      {csr.details}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Founder Vision & Mission + Compact Group Timeline */}
      <section id="var-e-mission" className="max-w-7xl mx-auto px-6 py-16">
        <div className="bg-[#0B2C59] text-white rounded-3xl p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-4 flex flex-col items-center text-center">
            <img
              src={ASIA_GROUP_DATA.founder.photo}
              alt="Alex Yoe"
              className="w-44 h-44 rounded-full object-cover border-4 border-emerald-300/60"
            />
            <h3 className="font-display text-2xl font-bold mt-4">
              {ASIA_GROUP_DATA.founder.name}
            </h3>
            <div className="text-xs text-emerald-300 uppercase tracking-widest">
              {ASIA_GROUP_DATA.founder.title} · {ASIA_GROUP_DATA.founder.birth}
            </div>
          </div>

          <div className="lg:col-span-8 space-y-6">
            <p className="text-sky-100 leading-relaxed">
              {ASIA_GROUP_DATA.founder.bio}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white/10 rounded-2xl p-5 border border-white/15">
                <div className="text-xs font-bold uppercase tracking-widest text-emerald-300">
                  Visi
                </div>
                <p className="text-sm mt-2 leading-relaxed">
                  &ldquo;{ASIA_GROUP_DATA.founder.vision}&rdquo;
                </p>
              </div>
              <div className="bg-white/10 rounded-2xl p-5 border border-white/15">
                <div className="text-xs font-bold uppercase tracking-widest text-amber-300">
                  Misi
                </div>
                <p className="text-sm mt-2 leading-relaxed">
                  &ldquo;{ASIA_GROUP_DATA.founder.mission}&rdquo;
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Standards, Products & Customers */}
      <section id="var-e-standards" className="max-w-7xl mx-auto px-6 pb-16 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 bg-white rounded-3xl border border-teal-100 p-6">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-teal-700 mb-4">
              <Award className="h-4 w-4" />
              Sertifikasi Umum
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {ASIA_GROUP_DATA.certifications.map((c) => (
                <div
                  key={c.id}
                  className="border border-teal-100 rounded-xl p-2 bg-[#F4FBF8] text-center"
                >
                  <img
                    src={c.image}
                    alt={c.name}
                    className="h-24 w-full object-contain bg-white rounded"
                  />
                  <div className="font-bold text-[11px] text-[#042F2E] mt-2">
                    {c.name}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 bg-white rounded-3xl border border-teal-100 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="text-xs font-bold uppercase tracking-widest text-teal-700">
                Pelanggan Kami &amp; Ekspor Global
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                <Globe className="h-3.5 w-3.5 text-teal-700" />8 Negara
              </div>
            </div>
            <img
              src={ASIA_GROUP_DATA.customersGridImage}
              alt="Pelanggan Asia Group"
              className="w-full h-auto object-contain"
            />
          </div>
        </div>

        {/* Highlighted Packaging & Circular Products */}
        <div>
          <h3 className="font-display text-2xl font-bold text-[#042F2E] mb-5">
            Produk Kemasan Berkelanjutan &amp; Industri Unggulan
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3">
            {ASIA_GROUP_DATA.products.slice(0, 6).map((p) => (
              <div
                key={p.id}
                className="bg-white rounded-2xl border border-teal-100 overflow-hidden"
              >
                <img
                  src={p.image}
                  alt={p.name}
                  className="h-28 w-full object-cover"
                />
                <div className="p-2.5">
                  <div className="text-[10px] font-bold text-teal-700">
                    {p.material}
                  </div>
                  <div className="font-bold text-xs text-[#042F2E] truncate">
                    {p.name}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Footer */}
      <footer id="var-e-contact" className="bg-[#042F2E] text-white py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between gap-6">
          <div>
            <div className="font-display text-2xl font-bold">Asia Group</div>
            <p className="text-sm text-teal-200 mt-1 max-w-md">
              {ASIA_GROUP_DATA.contact.commitment}
            </p>
          </div>
          <div className="text-xs text-teal-100 space-y-2">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-emerald-300" />
              {ASIA_GROUP_DATA.contact.address}
            </div>
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-emerald-300" />
              T: {ASIA_GROUP_DATA.contact.phone} · F:{" "}
              {ASIA_GROUP_DATA.contact.fax}
            </div>
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-emerald-300" />
              {ASIA_GROUP_DATA.contact.email} ·{" "}
              {ASIA_GROUP_DATA.contact.website}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
