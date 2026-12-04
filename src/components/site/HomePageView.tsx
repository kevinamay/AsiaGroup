import Link from "next/link";
import { ArrowRight, ArrowUpRight, Globe2 } from "lucide-react";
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
    image: "/images/foto/asia%20plastik%20foto%2002%2012%202025.jpg",
    summary:
      "Fasilitas injection moulding dan blow moulding presisi di Jawa Timur dan Jawa Barat untuk kemasan pangan, minuman, kosmetik, kimia, hingga logistik industri.",
    entities: ["CV Asia", "PT Asia Pramulia Tbk", "PT Bioplast Unggul"],
  },
  {
    slug: "daur-ulang",
    title: "Recycling",
    subtitle: "Daur Ulang Plastik",
    image: "/images/foto/hdpe.jpg",
    summary:
      "Pusat daur ulang sirkular seluas 15 hektare di Gunung Gangsir, Pasuruan yang mengolah limbah PET, HDPE, dan PP menjadi bahan baku berkualitas bagi pasar domestik & ekspor.",
    entities: ["PT Asia Plastik"],
  },
  {
    slug: "perusahaan-dagang",
    title: "Trading Company",
    subtitle: "Perdagangan & Rekayasa",
    image: "/images/foto/industrial-port-container-yard.jpg",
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
    <div className="min-h-screen bg-[#FBF9F5] text-[#0F3460] flex flex-col">
      {/* Top Soft Ice-Blue Gradient Wash wrapping Header & Centered Hero */}
      <div className="bg-gradient-to-b from-[#EFF6FF] via-[#F5F9FF] to-[#FBF9F5]">
        <SiteHeader />

        <section className="max-w-6xl mx-auto px-6 pt-12 sm:pt-16 pb-12 text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white border border-[#DBEAFE] text-[#2563EB] px-4 py-1.5 text-xs font-medium shadow-xs">
            Est. {ASIA_GROUP_DATA.brand.foundedYear} · Surabaya · Indonesia
            &amp; Global Export
          </span>

          <h1 className="font-serif text-4xl sm:text-6xl text-[#0F3460] mt-6 leading-[1.08] max-w-4xl mx-auto">
            {ASIA_GROUP_DATA.brand.name}
            <span className="block font-sans font-light text-slate-600 text-2xl sm:text-3xl mt-3">
              {ASIA_GROUP_DATA.brand.tagline}
            </span>
          </h1>

          <p className="mt-5 text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Berawal sebagai usaha keluarga di Sidodadi tahun{" "}
            {ASIA_GROUP_DATA.brand.foundedYear}, Asia Group mengintegrasikan
            lebih dari 40 tahun keahlian{" "}
            <strong className="text-[#0F3460]">injection moulding</strong>,{" "}
            <strong className="text-[#0F3460]">blow moulding</strong>, daur
            ulang plastik, dan perdagangan industri untuk Indonesia serta 7
            negara ekspor.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/lini-bisnis"
              className="rounded-full bg-[#0F3460] text-white px-7 py-3 text-sm font-medium hover:bg-[#2563EB] transition shadow-sm"
            >
              Jelajahi 3 Pilar Bisnis
            </Link>
            <Link
              href="/produk"
              className="rounded-full bg-white border border-[#DCE6F2] text-[#0F3460] px-7 py-3 text-sm font-medium hover:bg-[#EFF6FF] transition"
            >
              Galeri Produk
            </Link>
          </div>

          {/* Wide Rounded Showcase + Floating Frosted Stats Card */}
          <div className="mt-12 relative sm:pb-12">
            <div className="rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(15,52,96,0.12)] border border-white aspect-[16/9] sm:aspect-[21/9] bg-white">
              <img
                src="/images/hero-building-hq.jpg"
                alt="Kantor Pusat Asia Group Surabaya"
                className="w-full h-full object-cover object-center"
              />
            </div>

            <div className="sm:absolute sm:bottom-0 sm:left-1/2 sm:-translate-x-1/2 mt-4 sm:mt-0 w-full sm:w-[92%] max-w-4xl rounded-2xl bg-white/95 backdrop-blur-md border border-[#DCE6F2] shadow-lg p-5 grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="font-serif text-2xl sm:text-3xl text-[#0F3460]">
                  {ASIA_GROUP_DATA.brand.foundedYear}
                </div>
                <div className="text-xs text-slate-500 mt-0.5">
                  Asal Sidodadi
                </div>
              </div>
              <div className="text-center">
                <div className="font-serif text-2xl sm:text-3xl text-[#0F3460]">
                  40+ Thn
                </div>
                <div className="text-xs text-slate-500 mt-0.5">
                  Manufaktur Presisi
                </div>
              </div>
              <div className="text-center">
                <div className="font-serif text-2xl sm:text-3xl text-[#0F3460]">
                  {ASIA_GROUP_DATA.subsidiaries.length} Entitas
                </div>
                <div className="text-xs text-slate-500 mt-0.5">
                  3 Pilar Bisnis
                </div>
              </div>
              <div className="text-center">
                <div className="font-serif text-2xl sm:text-3xl text-[#2563EB]">
                  {EXPORT_COUNTRIES.length} Negara
                </div>
                <div className="text-xs text-slate-500 mt-0.5">
                  Jangkauan Ekspor
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <main className="flex-1 max-w-6xl w-full mx-auto px-6 py-12 space-y-20">
        {/* Ringkasan Perusahaan & Jangkauan */}
        <section className="rounded-3xl bg-white border border-[#EAE4D7] p-8 sm:p-10 shadow-[0_6px_28px_rgba(15,52,96,0.04)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
              Ringkasan Perusahaan
            </span>
            <h2 className="font-serif text-3xl text-[#0F3460] leading-snug">
              Dari Usaha Keluarga 1962 Menuju Grup Industri Terintegrasi
            </h2>
            <div className="pt-2">
              <Link
                href="/tentang-kami"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] hover:text-[#0F3460] transition"
              >
                Baca Sejarah &amp; Profil Pendiri
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4 text-sm sm:text-base text-slate-600 leading-relaxed">
            <p>
              Asia Group menghadirkan solusi kemasan plastik berkualitas tinggi
              untuk sektor makanan &amp; minuman, kosmetik, kebutuhan rumah
              tangga, bahan kimia, hingga logistik dan infrastruktur—dipercaya
              lebih dari <strong>500+ pelanggan B2B</strong> pada lini resin dan
              puluhan merek nasional maupun multinasional.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0F3460] mr-1">
                <Globe2 className="h-3.5 w-3.5 text-[#2563EB]" />
                Negara Ekspor:
              </span>
              {EXPORT_COUNTRIES.map((country) => (
                <span
                  key={country}
                  className="rounded-full bg-[#EFF6FF] text-[#1E40AF] px-3 py-1 text-xs font-medium"
                >
                  {country}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Tiga Pilar Bisnis */}
        <section className="space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
              Kapabilitas Terintegrasi
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#0F3460] mt-2">
              Tiga Pilar Bisnis Asia Group
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {BUSINESS_PILLAR_CARDS.map((pillar) => (
              <Link
                key={pillar.slug}
                href={`/lini-bisnis?pilar=${pillar.slug}`}
                className="text-left bg-white rounded-3xl border border-[#EAE4D7] shadow-[0_6px_28px_rgba(15,52,96,0.04)] p-4 hover:shadow-lg hover:border-[#93C5FD] transition flex flex-col justify-between group"
              >
                <div>
                  <div className="rounded-2xl overflow-hidden aspect-[16/10] bg-[#EFF6FF]">
                    <img
                      src={pillar.image}
                      alt={pillar.title}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition duration-500"
                    />
                  </div>
                  <div className="p-3 pt-5">
                    <span className="text-[11px] font-medium text-[#2563EB] bg-[#EFF6FF] px-3 py-1 rounded-full">
                      {pillar.subtitle}
                    </span>
                    <h3 className="font-serif text-2xl text-[#0F3460] mt-3">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                      {pillar.summary}
                    </p>
                  </div>
                </div>

                <div className="px-3 pb-2 pt-3 flex items-center justify-between text-xs font-medium text-[#2563EB]">
                  <span>{pillar.entities.join(" · ")}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 group-hover:translate-x-0.5 transition" />
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Pelanggan & 5 Sertifikasi */}
        <section className="rounded-3xl bg-white border border-[#EAE4D7] p-8 sm:p-10 space-y-10 shadow-[0_6px_28px_rgba(15,52,96,0.04)]">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#F0EAE0]">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                Kredibilitas Industri
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl text-[#0F3460] mt-1">
                Dipercaya 40+ Mitra Industri &amp; Tersertifikasi Resmi
              </h2>
            </div>
            <Link
              href="/kredibilitas"
              className="rounded-full bg-[#0F3460] text-white px-5 py-2.5 text-xs font-medium hover:bg-[#2563EB] transition"
            >
              Lihat 40 Pelanggan &amp; Detail Sertifikasi
            </Link>
          </div>

          <CustomerMarquee />

          <div className="pt-2">
            <CertificationShowcase showDetailsBox={false} />
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
