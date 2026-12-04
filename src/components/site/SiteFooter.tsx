import Link from "next/link";
import {
  ArrowUpRight,
  Globe2,
  Mail,
  MapPin,
  Phone,
  Printer,
  ShieldCheck,
} from "lucide-react";
import { ASIA_GROUP_DATA } from "@/data/asiaGroupData";

const FOOTER_NAV_LINKS = [
  { href: "/", label: "Beranda" },
  { href: "/tentang-kami", label: "Tentang Kami" },
  { href: "/lini-bisnis", label: "Lini Bisnis" },
  { href: "/produk", label: "Galeri Produk" },
  { href: "/kredibilitas", label: "Sertifikasi & Pelanggan" },
  { href: "/csr", label: "CSR & Keberlanjutan" },
  { href: "/hubungi-kami", label: "Hubungi Kami" },
];

const FOOTER_ENTITY_GROUPS = [
  {
    pillarLabel: "Plastic Manufacture",
    pillarHref: "/lini-bisnis?pilar=manufaktur",
    entities: [
      { id: "cv-asia", label: "CV Asia · Surabaya" },
      { id: "pt-asia-pramulia", label: "PT Asia Pramulia Tbk" },
      { id: "pt-bioplast-unggul", label: "PT Bioplast Unggul" },
    ],
  },
  {
    pillarLabel: "Recycling",
    pillarHref: "/lini-bisnis?pilar=daur-ulang",
    entities: [
      { id: "pt-asia-plastik", label: "PT Asia Plastik · Pasuruan" },
    ],
  },
  {
    pillarLabel: "Trading Company",
    pillarHref: "/lini-bisnis?pilar=perusahaan-dagang",
    entities: [
      { id: "pt-sinergi-abadi-plastik", label: "PT Sinergi Abadi Plastik (Siaplast)" },
      { id: "pt-yoewono-jaya-mandiri", label: "PT Yoewono Jaya Mandiri (YJM)" },
      { id: "pt-jaya-inovatif-masindo", label: "PT Jaya Inovatif Masindo (JIM)" },
    ],
  },
];

const CERT_BADGES = [
  "ISO 9001:2015",
  "HACCP",
  "Halal BPJPH",
  "Food Grade",
  "TKDN 48,51%",
];

export function SiteFooter() {
  const exportDestinationCount = ASIA_GROUP_DATA.brand.exportMarkets.filter(
    (country) => country !== "Indonesia"
  ).length;
  const exportDestinationList = ASIA_GROUP_DATA.brand.exportMarkets
    .filter((country) => country !== "Indonesia")
    .join(", ");

  return (
    <footer
      id="kontak"
      className="relative bg-[#0F3460] text-white mt-16 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(37,99,235,0.28),transparent_58%)]"
      />

      <div className="relative max-w-6xl mx-auto px-6">
        {/* Top Commitment & Quick Actions Strip */}
        <div className="pt-14 pb-10 border-b border-white/12 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="space-y-4 max-w-2xl">
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/"
                className="inline-flex items-center rounded-full bg-white px-4 py-1.5 shadow-sm hover:opacity-95 transition"
              >
                <img
                  src={ASIA_GROUP_DATA.brand.logo}
                  alt="Logo Asia Group"
                  className="h-7 w-auto object-contain"
                />
              </Link>
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#93C5FD]">
                {ASIA_GROUP_DATA.contact.company} · Sejak {ASIA_GROUP_DATA.brand.foundedYear}
              </span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl leading-snug text-white">
              {ASIA_GROUP_DATA.contact.commitment}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/hubungi-kami"
              className="inline-flex items-center gap-2 rounded-full bg-[#2563EB] hover:bg-[#3B82F6] text-white px-5 py-2.5 text-xs font-semibold shadow-sm transition"
            >
              <span>Hubungi Tim Kami</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/produk"
              className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/18 border border-white/20 text-white px-5 py-2.5 text-xs font-semibold transition"
            >
              <span>Lihat Galeri Produk</span>
            </Link>
          </div>
        </div>

        {/* Main 4-Column Corporate Information */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 items-start">
          {/* Column 1: Profile, Standards & Export Markets */}
          <div className="lg:col-span-4 space-y-5">
            <div className="space-y-2.5">
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#93C5FD]">
                Profil Singkat
              </h3>
              <p className="text-xs sm:text-sm text-slate-200/90 leading-relaxed">
                Grup manufaktur plastik terintegrasi dengan pengalaman lebih
                dari 40 tahun (berawal sejak 1962 di Sidodadi, Surabaya),
                mencakup <em>injection &amp; blow moulding</em>, daur ulang
                sirkular, hingga perdagangan industri.
              </p>
            </div>

            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#93C5FD]">
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>Standar Mutu &amp; Sertifikasi</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {CERT_BADGES.map((badge) => (
                  <Link
                    key={badge}
                    href="/kredibilitas"
                    className="rounded-full bg-white/8 hover:bg-white/16 border border-white/15 px-2.5 py-1 text-[11px] font-medium text-slate-100 transition"
                  >
                    {badge}
                  </Link>
                ))}
              </div>
            </div>

            <div className="text-xs text-slate-300 leading-relaxed pt-1 border-t border-white/10">
              <span className="font-semibold text-white">
                Jangkauan Pasar:
              </span>{" "}
              Domestik Indonesia &amp; {exportDestinationCount} negara ekspor (
              {exportDestinationList}).
            </div>
          </div>

          {/* Column 2: Site Navigation */}
          <div className="lg:col-span-2 space-y-3.5">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#93C5FD]">
              Navigasi
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-[13px]">
              {FOOTER_NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-200 hover:text-[#93C5FD] transition"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: 3 Pillars & 7 Subsidiaries */}
          <div className="lg:col-span-3 space-y-3.5">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#93C5FD]">
              3 Pilar &amp; 7 Entitas Grup
            </h3>
            <div className="space-y-3.5 text-xs">
              {FOOTER_ENTITY_GROUPS.map((group) => (
                <div key={group.pillarHref} className="space-y-1">
                  <Link
                    href={group.pillarHref}
                    className="inline-block font-semibold text-white hover:text-[#93C5FD] transition"
                  >
                    {group.pillarLabel}
                  </Link>
                  <ul className="space-y-1 pl-2.5 border-l border-white/15">
                    {group.entities.map((entity) => (
                      <li key={entity.id}>
                        <Link
                          href={`/lini-bisnis#${entity.id}`}
                          className="text-slate-300 hover:text-[#93C5FD] transition"
                        >
                          {entity.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Column 4: Official Head Office Contact */}
          <div className="lg:col-span-3">
            <div className="rounded-2xl bg-white/[0.08] border border-white/15 p-5 space-y-3.5 text-xs sm:text-[13px] shadow-[0_8px_28px_rgba(0,0,0,0.12)]">
              <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#93C5FD]">
                Kantor Pusat Resmi
              </div>

              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 mt-0.5 text-[#93C5FD]" />
                <span className="text-slate-100 leading-relaxed">
                  {ASIA_GROUP_DATA.contact.address}
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#93C5FD]" />
                <a
                  href={`tel:${ASIA_GROUP_DATA.contact.phone.replace(/\s+/g, "")}`}
                  className="text-slate-100 hover:text-[#93C5FD] underline decoration-white/25 hover:decoration-[#93C5FD] transition"
                >
                  {ASIA_GROUP_DATA.contact.phone}
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Printer className="h-4 w-4 shrink-0 text-[#93C5FD]" />
                <span className="text-slate-200">
                  Faks: {ASIA_GROUP_DATA.contact.fax}
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#93C5FD]" />
                <a
                  href={`mailto:${ASIA_GROUP_DATA.contact.email}`}
                  className="text-slate-100 hover:text-[#93C5FD] underline decoration-white/25 hover:decoration-[#93C5FD] transition break-all"
                >
                  {ASIA_GROUP_DATA.contact.email}
                </a>
              </div>

              <div className="flex items-center gap-2.5 pt-2 border-t border-white/10">
                <Globe2 className="h-4 w-4 shrink-0 text-[#93C5FD]" />
                <a
                  href={`https://${ASIA_GROUP_DATA.contact.website}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#93C5FD] hover:underline font-medium"
                >
                  {ASIA_GROUP_DATA.contact.website}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal & Heritage Bar */}
      <div className="relative border-t border-white/10 bg-black/20">
        <div className="max-w-6xl mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-300">
          <span>
            &copy; {new Date().getFullYear()} {ASIA_GROUP_DATA.contact.company}.
            Seluruh hak cipta dilindungi.
          </span>
          <span className="text-slate-300/90">
            Sidodadi 1962 · Rungkut Industri III/52, Surabaya
          </span>
        </div>
      </div>
    </footer>
  );
}
