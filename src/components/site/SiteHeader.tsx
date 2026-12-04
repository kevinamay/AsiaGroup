"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { ASIA_GROUP_DATA } from "@/data/asiaGroupData";

const NAV_ITEMS = [
  { href: "/", label: "Beranda" },
  { href: "/tentang-kami", label: "Tentang Kami" },
  {
    href: "/lini-bisnis",
    label: "Lini Bisnis",
    children: [
      { href: "/lini-bisnis?pilar=manufaktur", label: "Plastic Manufacture" },
      { href: "/lini-bisnis?pilar=daur-ulang", label: "Recycling" },
      { href: "/lini-bisnis?pilar=perusahaan-dagang", label: "Trading Company" },
    ],
  },
  { href: "/produk", label: "Produk" },
  { href: "/kredibilitas", label: "Kredibilitas" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="w-full border-b border-[#D8D3C8] bg-white sticky top-0 z-30">
      <div className="w-full flex items-stretch justify-between min-h-[64px]">
        {/* Left Brand Cell */}
        <Link
          href="/"
          className="flex items-center px-5 sm:px-7 border-r border-[#D8D3C8] shrink-0 hover:bg-[#F7F5F0]/60 transition"
        >
          <img
            src={ASIA_GROUP_DATA.brand.logo}
            alt="Logo Asia Group"
            className="h-9 sm:h-10 w-auto object-contain"
          />
        </Link>

        {/* Center Navigation Cell (Right-aligned inside the wide center track) */}
        <nav
          aria-label="Navigasi Utama"
          className="hidden lg:flex flex-1 items-center justify-end px-6 xl:px-10 gap-6 xl:gap-8 font-mono text-[11px] uppercase tracking-[0.18em]"
        >
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            if (item.children) {
              return (
                <div key={item.href} className="relative group py-5">
                  <Link
                    href={item.href}
                    className={`inline-flex items-center gap-1 transition ${
                      active
                        ? "text-[#C8102E] font-bold"
                        : "text-slate-700 hover:text-[#0B2C59]"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown className="h-3.5 w-3.5 opacity-70 group-hover:rotate-180 transition-transform" />
                  </Link>
                  <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all duration-150 absolute left-0 top-full w-56 bg-white border border-[#D8D3C8] shadow-lg z-40">
                    <Link
                      href={item.href}
                      className="block px-4 py-2.5 text-[11px] font-mono uppercase tracking-[0.14em] text-[#0B2C59] font-bold border-b border-[#E5E0D5] hover:bg-[#F7F5F0]"
                    >
                      Semua Lini Bisnis
                    </Link>
                    {item.children.map((sub) => (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        className="block px-4 py-2.5 text-[11px] font-mono uppercase tracking-[0.14em] text-slate-700 hover:bg-[#F7F5F0] hover:text-[#C8102E] border-b last:border-b-0 border-[#E5E0D5]"
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`py-5 transition relative ${
                  active
                    ? "text-[#C8102E] font-bold after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-[#C8102E]"
                    : "text-slate-700 hover:text-[#0B2C59]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Spacer on mobile/tablet */}
        <div className="flex-1 lg:hidden" />

        {/* Right Info Cell (matches reference bordered right-middle block) */}
        <div className="hidden sm:flex items-center px-5 lg:px-7 border-l border-[#D8D3C8] font-mono text-[11px] uppercase tracking-[0.18em] text-slate-700 shrink-0">
          SEJAK 1962
        </div>

        {/* Far-Right Full-Height Solid CTA Block */}
        <a
          href="#kontak"
          className="hidden sm:flex items-center justify-center px-6 lg:px-8 border-l border-[#D8D3C8] bg-[#0B2C59] text-white hover:bg-[#C8102E] transition font-mono text-[11px] uppercase tracking-[0.18em] font-semibold shrink-0"
        >
          Hubungi Kami
        </a>

        {/* Mobile Menu Toggle Cell */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label={mobileMenuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
          aria-expanded={mobileMenuOpen}
          className="lg:hidden flex items-center justify-center px-5 border-l border-[#D8D3C8] bg-white text-[#0B2C59] hover:bg-[#F7F5F0] transition cursor-pointer shrink-0"
        >
          {mobileMenuOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Navigasi Seluler"
          className="lg:hidden border-t border-[#D8D3C8] bg-white divide-y divide-[#E5E0D5]"
        >
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            return (
              <div key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-6 py-3.5 font-mono text-xs uppercase tracking-[0.16em] ${
                    active
                      ? "text-[#C8102E] font-bold bg-[#F7F5F0]"
                      : "text-slate-700 hover:text-[#0B2C59] hover:bg-[#F7F5F0]"
                  }`}
                >
                  {item.label}
                </Link>
              </div>
            );
          })}
          <a
            href="#kontak"
            onClick={() => setMobileMenuOpen(false)}
            className="block sm:hidden px-6 py-4 font-mono text-xs uppercase tracking-[0.16em] font-semibold bg-[#0B2C59] text-white text-center"
          >
            Hubungi Kami
          </a>
        </nav>
      )}
    </header>
  );
}
