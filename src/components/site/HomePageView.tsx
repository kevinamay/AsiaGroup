import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Building2,
  Factory,
  Globe2,
  Layers,
  Recycle,
  Truck,
  Users,
} from "lucide-react";
import { ASIA_GROUP_DATA } from "@/data/asiaGroupData";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { CustomerMarquee } from "./CustomerMarquee";
import { CertificationShowcase } from "./CertificationShowcase";

const EXPORT_COUNTRIES = [
  "Malaysia",
  "Filipina",
  "India",
  "Vietnam",
  "Australia",
  "Singapura",
  "Afrika Selatan",
];

const BUSINESS_PILLAR_CARDS = [
  {
    slug: "manufaktur",
    title: "Plastic Manufacture",
    subtitle: "Manufaktur Plastik",
    icon: Factory,
    image: "/images/crops/cat-manufacture.jpg",
    summary:
      "Fasilitas injection moulding dan blow moulding presisi di Jawa Timur dan Jawa Barat untuk kemasan pangan, minuman, kosmetik, kimia, hingga logistik industri.",
    entities: ["CV Asia", "PT Asia Pramulia Tbk", "PT Bioplast Unggul"],
  },
  {
    slug: "daur-ulang",
    title: "Recycling",
    subtitle: "Daur Ulang Plastik",
    icon: Recycle,
    image: "/images/crops/cat-recycling.jpg",
    summary:
      "Pusat daur ulang sirkular seluas 15 hektare di Gunung Gangsir, Pasuruan yang mengolah limbah PET, HDPE, dan PP menjadi bahan baku berkualitas bagi pasar domestik & ekspor.",
    entities: ["PT Asia Plastik"],
  },
  {
    slug: "perusahaan-dagang",
    title: "Trading Company",
    subtitle: "Perdagangan & Rekayasa",
    icon: Truck,
    image: "/images/crops/cat-trading.jpg",
    summary:
      "Distribusi resin polimer untuk 500+ klien B2B, penyediaan mesin PET blow-molding, serta solusi geosintetik, PVD, dan draincell infrastruktur sipil.",
    entities: [
      "PT Sinergi Abadi Plastik",
      "PT Yoewono Jaya Mandiri",
      "PT Jaya Inovatif Masindo",
    ],
  },
];

export function HomePageView() {
  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#111827] selection:bg-[#0B2C59] selection:text-white flex flex-col">
      <SiteHeader />

      <main className="flex-1">
        {/* 1. HERO SECTION */}
        <section className="border-b border-[#D8D3C8]">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12">
            {/* Left Editorial Narrative & CTAs */}
            <div className="lg:col-span-7 px-6 py-14 lg:py-20 lg:pr-12 border-b lg:border-b-0 lg:border-r border-[#D8D3C8] flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] font-semibold text-[#C8102E] mb-6">
                  <span className="h-2 w-2 bg-[#C8102E]" />
                  Surabaya · Indonesia · Kemasan Global
                </div>
                <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl leading-[1.03] tracking-tight text-[#0B2C59]">
                  {ASIA_GROUP_DATA.brand.name}
                  <span className="block italic font-normal text-slate-700 text-3xl sm:text-4xl lg:text-5xl mt-3">
                    {ASIA_GROUP_DATA.brand.tagline}
                  </span>
                </h1>
                <p className="mt-8 text-base sm:text-lg text-slate-700 leading-relaxed max-w-2xl">
                  Didirikan pada tahun {ASIA_GROUP_DATA.brand.foundedYear} sebagai
                  usaha keluarga di {ASIA_GROUP_DATA.brand.origin}, Asia Group
                  membawa lebih dari 40 tahun pengalaman industri di bidang{" "}
                  {ASIA_GROUP_DATA.brand.techniques[0].toLowerCase()},{" "}
                  {ASIA_GROUP_DATA.brand.techniques[1].toLowerCase()}, daur ulang
                  plastik, serta perdagangan khusus—melayani Indonesia dan 7 pasar
                  internasional.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <Link
                    href="/tentang-kami"
                    className="inline-flex items-center gap-2 bg-[#0B2C59] text-white px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#C8102E] transition"
                  >
                    Tentang Kami
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/lini-bisnis"
                    className="inline-flex items-center gap-2 bg-white text-[#0B2C59] border border-[#0B2C59] px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#0B2C59] hover:text-white transition"
                  >
                    Jelajahi Lini Bisnis
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              <div className="mt-12 pt-8 border-t border-[#D8D3C8] grid grid-cols-2 sm:grid-cols-4 gap-6">
                <div>
                  <div className="font-serif text-3xl font-bold text-[#0B2C59]">
                    {ASIA_GROUP_DATA.brand.foundedYear}
                  </div>
                  <div className="text-[11px] uppercase tracking-[0.16em] text-slate-500 mt-1">
                    Asal Sidodadi
                  </div>
                </div>
                <div>
                  <div className="font-serif text-3xl font-bold text-[#0B2C59]">
                    40+
                  </div>
                  <div className="text-[11px] uppercase tracking-[0.16em] text-slate-500 mt-1">
                    Tahun Pengalaman
                  </div>
                </div>
                <div>
                  <div className="font-serif text-3xl font-bold text-[#0B2C59]">
                    {ASIA_GROUP_DATA.subsidiaries.length}
                  </div>
                  <div className="text-[11px] uppercase tracking-[0.16em] text-slate-500 mt-1">
                    Entitas Beroperasi
                  </div>
                </div>
                <div>
                  <div className="font-serif text-3xl font-bold text-[#C8102E]">
                    {ASIA_GROUP_DATA.brand.exportMarkets.length}
                  </div>
                  <div className="text-[11px] uppercase tracking-[0.16em] text-slate-500 mt-1">
                    Negara Jangkauan
                  </div>
                </div>
              </div>
            </div>

            {/* Right 1+2 Hero Facility Collage */}
            <div className="lg:col-span-5 px-6 py-10 lg:py-16 lg:pl-10 flex flex-col justify-center">
              <div className="space-y-4">
                <div className="relative rounded-3xl overflow-hidden border-2 border-[#0B2C59]/15 shadow-xl bg-white">
                  <img
                    src="/images/hero-building-hq.jpg"
                    alt="Kantor Pusat Manufaktur Modern Asia Group"
                    className="w-full h-64 sm:h-72 object-cover object-center"
                  />
                  <div className="absolute bottom-3 left-3 bg-[#0B2C59]/90 text-white px-3 py-1 rounded-full text-[10px] tracking-[0.15em] uppercase">
                    Kantor Pusat Manufaktur Modern
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-2xl overflow-hidden border border-[#D8D3C8] shadow-md h-32 sm:h-36 bg-white">
                    <img
                      src="/images/crops/div-asia-plastik.jpg"
                      alt="Fasilitas Daur Ulang PT Asia Plastik"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="rounded-2xl overflow-hidden border border-[#D8D3C8] shadow-md h-32 sm:h-36 bg-white">
                    <img
                      src={ASIA_GROUP_DATA.brand.heritageStore}
                      alt="Toko Asia Plastik 1962 di Sidodadi, Surabaya"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. RINGKASAN PERUSAHAAN & 3. SOROTAN ANGKA KUNCI */}
        <section className="max-w-7xl mx-auto px-6 py-16 border-b border-[#D8D3C8] space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#C8102E]">
                Ringkasan Perusahaan
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#0B2C59] mt-2 leading-tight">
                Dari Usaha Keluarga 1962 Menuju Grup Industri Terintegrasi
              </h2>
              <div className="w-12 h-1 bg-[#C8102E] mt-4" />
            </div>

            <div className="lg:col-span-7 space-y-4 text-slate-700 text-[15px] sm:text-base leading-relaxed">
              <p className="first-letter:font-serif first-letter:text-4xl first-letter:font-bold first-letter:text-[#0B2C59] first-letter:mr-1.5 first-letter:float-left">
                Asia Group adalah perusahaan manufaktur plastik terkemuka di
                Indonesia yang berdiri sejak tahun 1962 di Sidodadi, Surabaya.
                Berbekal pengalaman lebih dari empat dekade dalam teknologi
                injection moulding dan blow moulding, kami menghadirkan solusi
                kemasan berkualitas tinggi bagi sektor makanan &amp; minuman,
                kosmetik, kebutuhan rumah tangga, bahan kimia, hingga logistik
                dan infrastruktur.
              </p>
              <p>
                Saat ini ekosistem Asia Group berkembang mencakup tiga bidang
                usaha yang saling terhubung—<strong>manufaktur plastik</strong>{" "}
                (<em>plastic manufacture</em>),{" "}
                <strong>daur ulang plastik</strong> (<em>recycling</em>) di
                kawasan seluas 15 hektare, serta{" "}
                <strong>perusahaan perdagangan</strong> (<em>trading</em>) resin
                polimer, mesin cetak kemasan, dan geosintetik sipil.
              </p>
            </div>
          </div>

          {/* Sorotan Angka Kunci */}
          <div className="bg-white border border-[#D8D3C8]">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#D8D3C8]">
              <div className="p-6 sm:p-7">
                <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.18em] text-[#C8102E] font-bold">
                  <span>Rekam Jejak</span>
                  <Building2 className="h-4 w-4" />
                </div>
                <div className="font-serif text-4xl font-bold text-[#0B2C59] mt-3">
                  Sejak 1962
                </div>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                  Lebih dari <strong>40 tahun pengalaman</strong> industri
                  manufaktur plastik modern sejak pabrik pertama berdiri di SIER
                  Surabaya.
                </p>
              </div>

              <div className="p-6 sm:p-7">
                <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.18em] text-[#C8102E] font-bold">
                  <span>Struktur Grup</span>
                  <Layers className="h-4 w-4" />
                </div>
                <div className="font-serif text-4xl font-bold text-[#0B2C59] mt-3">
                  3 Pilar · 7 Entitas
                </div>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                  3 pilar bisnis utama dengan <strong>7 anak perusahaan aktif</strong>{" "}
                  yang beroperasi di Surabaya, Sidoarjo, Pasuruan, dan
                  Tangerang.
                </p>
              </div>

              <div className="p-6 sm:p-7">
                <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.18em] text-[#C8102E] font-bold">
                  <span>Jangkauan Internasional</span>
                  <Globe2 className="h-4 w-4" />
                </div>
                <div className="font-serif text-4xl font-bold text-[#C8102E] mt-3">
                  7 Negara Ekspor
                </div>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                  Menjangkau pasar Malaysia, Filipina, India, Vietnam,
                  Australia, Singapura, dan Afrika Selatan.
                </p>
              </div>

              <div className="p-6 sm:p-7">
                <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.18em] text-[#C8102E] font-bold">
                  <span>Distribusi Resin</span>
                  <Users className="h-4 w-4" />
                </div>
                <div className="font-serif text-4xl font-bold text-[#0B2C59] mt-3">
                  500+ B2B
                </div>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                  Lebih dari <strong>500 pelanggan B2B</strong> aktif yang
                  dilayani pada lini distribusi resin plastik nasional
                  (Siaplast).
                </p>
              </div>
            </div>

            {/* 7 Export Countries Strip */}
            <div className="border-t border-[#D8D3C8] bg-[#EFECE4]/70 px-6 py-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#0B2C59]">
                <Globe2 className="h-4 w-4 text-[#C8102E]" />
                Negara Tujuan Ekspor Asia Group:
              </div>
              <div className="flex flex-wrap gap-1.5">
                {EXPORT_COUNTRIES.map((country) => (
                  <span
                    key={country}
                    className="text-xs px-2.5 py-1 bg-white border border-[#D8D3C8] text-slate-800 font-medium"
                  >
                    {country}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 4. CUPLIKAN PILAR BISNIS (3 KARTU MENUJU HALAMAN 3: /lini-bisnis) */}
        <section className="max-w-7xl mx-auto px-6 py-16 border-b border-[#D8D3C8]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#C8102E]">
                Cuplikan Pilar Bisnis
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#0B2C59] mt-2">
                Tiga Pilar Utama Ekosistem Asia Group
              </h2>
            </div>
            <Link
              href="/lini-bisnis"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#0B2C59] border border-[#0B2C59] px-4 py-2.5 hover:bg-[#0B2C59] hover:text-white transition self-start md:self-auto"
            >
              Lihat Semua Lini Bisnis
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {BUSINESS_PILLAR_CARDS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <Link
                  key={pillar.slug}
                  href={`/lini-bisnis?pilar=${pillar.slug}`}
                  className="group bg-white border border-[#D8D3C8] hover:border-[#0B2C59] transition flex flex-col justify-between overflow-hidden"
                >
                  <div>
                    <div className="relative h-52 overflow-hidden bg-slate-100 border-b border-[#D8D3C8]">
                      <img
                        src={pillar.image}
                        alt={pillar.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                      />
                      <span className="absolute top-3 left-3 bg-[#0B2C59] text-white text-[10px] font-mono uppercase tracking-[0.18em] px-2.5 py-1">
                        Pilar 0{idx + 1}
                      </span>
                    </div>

                    <div className="p-6">
                      <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.16em] text-[#C8102E] font-bold">
                        <Icon className="h-4 w-4" />
                        {pillar.subtitle}
                      </div>
                      <h3 className="font-serif text-2xl text-[#0B2C59] mt-1.5 group-hover:text-[#C8102E] transition">
                        {pillar.title}
                      </h3>
                      <p className="text-sm text-slate-600 mt-3 leading-relaxed">
                        {pillar.summary}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-4 border-t border-[#E5E0D5] space-y-4">
                    <div className="flex flex-wrap gap-1.5">
                      {pillar.entities.map((entity) => (
                        <span
                          key={entity}
                          className="text-[11px] px-2 py-0.5 bg-[#F7F5F0] border border-[#D8D3C8] text-slate-700"
                        >
                          {entity}
                        </span>
                      ))}
                    </div>
                    <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#0B2C59] group-hover:text-[#C8102E] transition">
                      Pelajari Detail Pilar
                      <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* 5. CUPLIKAN KREDIBILITAS (LOGO PELANGGAN & 5 SERTIFIKASI MENUJU HALAMAN 5) */}
        <section className="max-w-7xl mx-auto px-6 py-16 space-y-12">
          {/* Customer Logo Marquee */}
          <div className="bg-white border border-[#D8D3C8] p-6 sm:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-4 space-y-3">
                <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#C8102E]">
                  Cuplikan Kredibilitas · Pelanggan
                </span>
                <h2 className="font-serif text-3xl text-[#0B2C59]">
                  Dipercaya Merek Nasional &amp; Global Terkemuka
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Melayani lebih dari 40 perusahaan terkemuka lintas industri
                  FMCG, makanan &amp; minuman, susu, farmasi, cat, hingga
                  agribisnis dan kosmetik.
                </p>
                <div className="pt-1">
                  <Link
                    href="/kredibilitas"
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#0B2C59] hover:text-[#C8102E] transition"
                  >
                    Lihat Profil Kredibilitas &amp; CSR
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-8 min-w-0">
                <CustomerMarquee />
              </div>
            </div>
          </div>

          {/* 5 Sertifikasi */}
          <div>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
              <div>
                <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-[#C8102E]">
                  <Award className="h-4 w-4" />
                  Cuplikan Kredibilitas · 5 Standar Resmi
                </div>
                <h2 className="font-serif text-3xl text-[#0B2C59] mt-2">
                  Sertifikasi Mutu, Keamanan Pangan &amp; TKDN
                </h2>
              </div>
              <Link
                href="/kredibilitas"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] bg-[#0B2C59] text-white px-5 py-2.5 hover:bg-[#C8102E] transition self-start md:self-auto"
              >
                Detail Sertifikasi &amp; CSR
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <CertificationShowcase showDetailsBox={false} />
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
