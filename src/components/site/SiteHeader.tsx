"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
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
  { href: "/kredibilitas", label: "Sertifikasi" },
  { href: "/csr", label: "CSR" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 w-full px-4 sm:px-6 pt-4 pointer-events-none">
      <div className="max-w-6xl mx-auto pointer-events-auto">
        <div className="rounded-full bg-white/90 backdrop-blur-md border border-[#DCE6F2] shadow-[0_8px_32px_rgba(15,52,96,0.08)] px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          {/* Left Brand Logo */}
          <Link
            href="/"
            className="flex items-center shrink-0 hover:opacity-90 transition"
          >
            <img
              src={ASIA_GROUP_DATA.brand.logo}
              alt="Logo Asia Group"
              className="h-9 sm:h-10 w-auto object-contain"
            />
          </Link>

          {/* Desktop Center Navigation */}
          <nav
            aria-label="Navigasi Utama"
            className="hidden lg:flex items-center gap-1"
          >
            {NAV_ITEMS.map((item) => {
              const active = pathname === item.href;
              if (item.children) {
                return (
                  <div key={item.href} className="relative group py-2">
                    <Link
                      href={item.href}
                      className={`inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full text-xs font-medium transition ${
                        active
                          ? "bg-[#2563EB] text-white shadow-xs"
                          : "text-slate-600 hover:bg-[#EFF6FF] hover:text-[#0F3460]"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown className="h-3.5 w-3.5 opacity-75 group-hover:rotate-180 transition-transform" />
                    </Link>
                    <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all duration-150 absolute left-0 top-full pt-2 w-56 z-40">
                      <div className="bg-white rounded-2xl border border-[#DCE6F2] shadow-xl overflow-hidden py-1.5">
                        <Link
                          href={item.href}
                          className="block px-4 py-2 text-xs font-semibold text-[#0F3460] hover:bg-[#EFF6FF]"
                        >
                          Semua Lini Bisnis
                        </Link>
                        {item.children.map((sub) => (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            className="block px-4 py-2 text-xs text-slate-600 hover:bg-[#EFF6FF] hover:text-[#2563EB]"
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition ${
                    active
                      ? "bg-[#2563EB] text-white shadow-xs"
                      : "text-slate-600 hover:bg-[#EFF6FF] hover:text-[#0F3460]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Action & Mobile Trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <Link
              href="/hubungi-kami"
              className={`hidden sm:inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition ${
                pathname === "/hubungi-kami"
                  ? "bg-[#2563EB] text-white shadow-xs"
                  : "bg-[#0F3460] text-white hover:bg-[#2563EB]"
              }`}
            >
              <span>Hubungi Kami</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden p-2 rounded-full bg-[#EFF6FF] text-[#0F3460] hover:bg-[#DBEAFE] transition cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Navigasi Seluler"
            className="lg:hidden mt-2 rounded-2xl bg-white border border-[#DCE6F2] shadow-xl p-3 space-y-1"
          >
            {NAV_ITEMS.map((item) => {
              const active = pathname === item.href;
              return (
                <div key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block px-4 py-2.5 rounded-xl text-xs font-medium ${
                      active
                        ? "bg-[#EFF6FF] text-[#2563EB] font-semibold"
                        : "text-slate-600 hover:bg-[#FBF9F5]"
                    }`}
                  >
                    {item.label}
                  </Link>
                </div>
              );
            })}
            <Link
              href="/hubungi-kami"
              onClick={() => setMobileMenuOpen(false)}
              className={`block sm:hidden px-4 py-2.5 rounded-xl text-xs font-semibold text-center ${
                pathname === "/hubungi-kami"
                  ? "bg-[#2563EB] text-white"
                  : "bg-[#0F3460] text-white"
              }`}
            >
              Hubungi Kami
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
