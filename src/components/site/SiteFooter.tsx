import Link from "next/link";
import { Globe2, Mail, MapPin, Phone } from "lucide-react";
import { ASIA_GROUP_DATA } from "@/data/asiaGroupData";

export function SiteFooter() {
  return (
    <footer id="kontak" className="bg-[#0B2C59] text-white">
      <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5 space-y-4">
          <div className="text-[11px] uppercase tracking-[0.22em] text-amber-300 font-semibold">
            Hubungi Kami
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl leading-snug">
            {ASIA_GROUP_DATA.contact.commitment}
          </h2>
          <div className="pt-2 flex flex-wrap gap-x-5 gap-y-2 text-xs uppercase tracking-[0.14em] text-slate-300">
            <Link href="/" className="hover:text-amber-300 transition">
              Beranda
            </Link>
            <Link href="/tentang-kami" className="hover:text-amber-300 transition">
              Tentang Kami
            </Link>
            <Link href="/lini-bisnis" className="hover:text-amber-300 transition">
              Lini Bisnis
            </Link>
            <Link href="/produk" className="hover:text-amber-300 transition">
              Produk
            </Link>
            <Link href="/kredibilitas" className="hover:text-amber-300 transition">
              Kredibilitas
            </Link>
            <Link href="/csr" className="hover:text-amber-300 transition">
              CSR
            </Link>
            <Link href="/hubungi-kami" className="hover:text-amber-300 transition">
              Hubungi Kami
            </Link>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-2.5 text-sm bg-white/5 border border-white/15 p-6">
          <div className="flex items-start gap-2.5">
            <MapPin className="h-4 w-4 shrink-0 mt-0.5 text-amber-300" />
            <span>{ASIA_GROUP_DATA.contact.address}</span>
          </div>
          <div className="flex items-center gap-2.5">
            <Phone className="h-4 w-4 shrink-0 text-amber-300" />
            <span>
              T:{" "}
              <a
                href={`tel:${ASIA_GROUP_DATA.contact.phone.replace(/\s+/g, "")}`}
                className="underline decoration-white/40 hover:decoration-white"
              >
                {ASIA_GROUP_DATA.contact.phone}
              </a>{" "}
              · F: {ASIA_GROUP_DATA.contact.fax}
            </span>
          </div>
          <div className="flex items-center gap-2.5">
            <Mail className="h-4 w-4 shrink-0 text-amber-300" />
            <a
              href={`mailto:${ASIA_GROUP_DATA.contact.email}`}
              className="underline decoration-white/40 hover:decoration-white"
            >
              {ASIA_GROUP_DATA.contact.email}
            </a>
          </div>
          <div className="flex items-center gap-2.5 font-mono text-xs pt-1 text-amber-300">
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

      <div className="border-t border-white/15 bg-black/20">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-300">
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
