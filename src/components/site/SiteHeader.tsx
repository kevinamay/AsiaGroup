"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { ASIA_GROUP_DATA } from "@/data/asiaGroupData";

const NAV_ITEMS = [
  { href: "/", label: "Beranda" },
  { href: "/tentang-kami", label: "Tentang Kami" },
  { href: "/lini-bisnis", label: "Lini Bisnis" },
  { href: "/produk", label: "Produk" },
  { href: "/kredibilitas", label: "Kredibilitas" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="border-b border-[#D8D3C8] bg-[#F7F5F0]/95 backdrop-blur sticky top-0 z-30">
      <div className="max-w-7xl mx-auto px-6 py-3.5 flex items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-3">
          <img
            src={ASIA_GROUP_DATA.brand.logo}
            alt="Logo Asia Group"
            className="h-10 w-auto object-contain mix-blend-multiply"
          />
          <span className="hidden sm:inline-block text-[11px] uppercase tracking-[0.22em] text-slate-500 border-l border-[#D8D3C8] pl-3">
            Sejak 1962 · Surabaya
          </span>
        </Link>

        <nav
          aria-label="Navigasi Utama"
          className="hidden lg:flex items-center gap-7 text-xs uppercase tracking-[0.16em] font-semibold"
        >
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`transition py-1 border-b-2 ${
                  active
                    ? "text-[#C8102E] border-[#C8102E]"
                    : "text-slate-700 border-transparent hover:text-[#C8102E]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#kontak"
            className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] bg-[#0B2C59] text-white px-4 py-2 hover:bg-[#C8102E] transition"
          >
            Hubungi Kami
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center p-2 border border-[#D8D3C8] bg-white text-[#0B2C59] hover:border-[#0B2C59] transition cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Navigasi Seluler"
          className="lg:hidden border-t border-[#D8D3C8] bg-[#F7F5F0] px-6 py-4 space-y-2"
        >
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block py-2 text-xs uppercase tracking-[0.16em] font-semibold border-b border-[#E5E0D5] ${
                  active ? "text-[#C8102E]" : "text-slate-700 hover:text-[#C8102E]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <a
            href="#kontak"
            onClick={() => setMobileMenuOpen(false)}
            className="mt-2 inline-flex w-full items-center justify-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] bg-[#0B2C59] text-white px-4 py-2.5 hover:bg-[#C8102E] transition"
          >
            Hubungi Kami
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </nav>
      )}
    </header>
  );
}
