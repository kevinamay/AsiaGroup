import Link from "next/link";
import { Globe2, Mail, MapPin, Phone } from "lucide-react";
import { ASIA_GROUP_DATA } from "@/data/asiaGroupData";

export function SiteFooter() {
  return (
    <footer id="kontak" className="bg-[#0F3460] text-white mt-16">
      <div className="max-w-6xl mx-auto px-6 py-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-6 space-y-4">
          <div className="text-xs font-semibold uppercase tracking-wider text-[#93C5FD]">
            {ASIA_GROUP_DATA.contact.company} · Surabaya
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl leading-snug text-white">
            {ASIA_GROUP_DATA.contact.commitment}
          </h2>
          <div className="pt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-300">
            <Link href="/" className="hover:text-[#93C5FD] transition">
              Beranda
            </Link>
            <Link href="/tentang-kami" className="hover:text-[#93C5FD] transition">
              Tentang Kami
            </Link>
            <Link href="/lini-bisnis" className="hover:text-[#93C5FD] transition">
              Lini Bisnis
            </Link>
            <Link href="/produk" className="hover:text-[#93C5FD] transition">
              Produk
            </Link>
            <Link href="/kredibilitas" className="hover:text-[#93C5FD] transition">
              Sertifikasi &amp; Pelanggan
            </Link>
            <Link href="/csr" className="hover:text-[#93C5FD] transition">
              CSR
            </Link>
            <Link href="/hubungi-kami" className="hover:text-[#93C5FD] transition">
              Hubungi Kami
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6 space-y-3 text-sm rounded-3xl bg-white/10 border border-white/15 p-6 sm:p-7">
          <div className="flex items-start gap-2.5">
            <MapPin className="h-4 w-4 shrink-0 mt-1 text-[#93C5FD]" />
            <span className="text-slate-100">{ASIA_GROUP_DATA.contact.address}</span>
          </div>
          <div className="flex items-center gap-2.5">
            <Phone className="h-4 w-4 shrink-0 text-[#93C5FD]" />
            <span className="text-slate-100">
              T:{" "}
              <a
                href={`tel:${ASIA_GROUP_DATA.contact.phone.replace(/\s+/g, "")}`}
                className="underline decoration-white/30 hover:decoration-white"
              >
                {ASIA_GROUP_DATA.contact.phone}
              </a>{" "}
              · F: {ASIA_GROUP_DATA.contact.fax}
            </span>
          </div>
          <div className="flex items-center gap-2.5">
            <Mail className="h-4 w-4 shrink-0 text-[#93C5FD]" />
            <a
              href={`mailto:${ASIA_GROUP_DATA.contact.email}`}
              className="text-slate-100 underline decoration-white/30 hover:decoration-white"
            >
              {ASIA_GROUP_DATA.contact.email}
            </a>
          </div>
          <div className="flex items-center gap-2.5 text-xs pt-1 text-[#93C5FD]">
            <Globe2 className="h-4 w-4 shrink-0" />
            <a
              href={`https://${ASIA_GROUP_DATA.contact.website}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              {ASIA_GROUP_DATA.contact.website}
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 bg-black/15">
        <div className="max-w-6xl mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-300">
          <span>
            &copy; {new Date().getFullYear()} {ASIA_GROUP_DATA.contact.company}.
            Seluruh hak cipta dilindungi.
          </span>
          <span>Sidodadi 1962 · Rungkut Industri, Surabaya</span>
        </div>
      </div>
    </footer>
  );
}
