"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import {
  ASIA_GROUP_DATA,
  CustomerLogoSector,
} from "@/data/asiaGroupData";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { CertificationShowcase } from "./CertificationShowcase";

type SectorFilter = "Semua" | CustomerLogoSector;

const CUSTOMER_SECTORS: {
  key: SectorFilter;
  label: string;
}[] = [
  { key: "Semua", label: "Semua Mitra" },
  { key: "F&B & Konsumsi", label: "F&B & Konsumsi" },
  { key: "Kosmetik & Farmasi", label: "Kosmetik & Farmasi" },
  { key: "Kimia, Agrokimia & Cat", label: "Kimia, Agrokimia & Cat" },
  { key: "Manufaktur & Institusi", label: "Manufaktur & Institusi" },
];

export function CredibilityPageView() {
  const [activeSector, setActiveSector] = useState<SectorFilter>("Semua");
  const [customerQuery, setCustomerQuery] = useState("");

  const filteredCustomers = useMemo(() => {
    return ASIA_GROUP_DATA.customerLogos.filter((brand) => {
      if (activeSector !== "Semua" && brand.sector !== activeSector) {
        return false;
      }
      if (customerQuery.trim()) {
        const q = customerQuery.toLowerCase();
        return (
          brand.name.toLowerCase().includes(q) ||
          brand.sector.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [activeSector, customerQuery]);

  return (
    <div className="min-h-screen bg-[#FBF9F5] text-[#0F3460] flex flex-col">
      <div className="bg-gradient-to-b from-[#EFF6FF] via-[#F5F9FF] to-[#FBF9F5]">
        <SiteHeader />

        <section className="max-w-6xl mx-auto px-6 pt-12 sm:pt-16 pb-10 text-center space-y-4">
          <span className="inline-flex rounded-full bg-white border border-[#DBEAFE] text-[#2563EB] px-4 py-1.5 text-xs font-medium shadow-xs">
            Sertifikasi &amp; Pelanggan · {ASIA_GROUP_DATA.certifications.length}{" "}
            Standar · {ASIA_GROUP_DATA.customerLogos.length}+ Mitra
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl text-[#0F3460]">
            Sertifikasi Resmi &amp; Mitra Pelanggan
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Standar kepatuhan mutu, keamanan pangan, kehalalan, dan TKDN yang
            terverifikasi untuk mendukung perusahaan terkemuka di Indonesia dan
            pasar ekspor.
          </p>
        </section>
      </div>

      <main className="flex-1 max-w-6xl w-full mx-auto px-6 py-8 space-y-16">
        {/* Bagian 1: 5 Sertifikasi Resmi */}
        <section className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                General Certification
              </span>
              <h2 className="font-serif text-3xl text-[#0F3460] mt-1">
                Daftar Sertifikasi Resmi
              </h2>
            </div>
            <span className="text-xs text-slate-500">
              Klik gambar dokumen untuk pratinjau resolusi penuh
            </span>
          </div>

          <CertificationShowcase showDetailsBox={false} showDetailedCards />
        </section>

        {/* Bagian 2: Grid 40 Logo Pelanggan */}
        <section
          id="pelanggan"
          className="bg-white rounded-3xl border border-[#EAE4D7] shadow-[0_6px_28px_rgba(15,52,96,0.04)] p-7 sm:p-10 space-y-6"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                Our Customers
              </span>
              <h2 className="font-serif text-3xl text-[#0F3460] mt-1">
                Mitra &amp; Pelanggan ({ASIA_GROUP_DATA.customerLogos.length})
              </h2>
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={customerQuery}
                onChange={(e) => setCustomerQuery(e.target.value)}
                placeholder="Cari nama pelanggan..."
                className="w-full pl-10 pr-4 py-2 rounded-full text-xs bg-[#FBF9F5] border border-[#EAE4D7] focus:outline-none focus:border-[#2563EB]"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {CUSTOMER_SECTORS.map((sector) => {
                const count =
                  sector.key === "Semua"
                    ? ASIA_GROUP_DATA.customerLogos.length
                    : ASIA_GROUP_DATA.customerLogos.filter(
                        (b) => b.sector === sector.key
                      ).length;
                return (
                  <button
                    key={sector.key}
                    type="button"
                    onClick={() => setActiveSector(sector.key)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition cursor-pointer ${
                      activeSector === sector.key
                        ? "bg-[#2563EB] text-white"
                        : "bg-[#FBF9F5] border border-[#EAE4D7] text-slate-600 hover:border-[#93C5FD]"
                    }`}
                  >
                    {sector.label} ({count})
                  </button>
                );
              })}
            </div>
            <span className="text-xs font-medium text-[#2563EB]">
              Menampilkan {filteredCustomers.length} dari{" "}
              {ASIA_GROUP_DATA.customerLogos.length} pelanggan
            </span>
          </div>

          {filteredCustomers.length === 0 ? (
            <div className="py-12 text-center text-sm text-slate-500">
              Tidak ada pelanggan yang cocok dengan pencarian &ldquo;
              {customerQuery}&rdquo;.
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-3.5">
              {filteredCustomers.map((brand) => (
                <div
                  key={brand.name}
                  className="rounded-2xl bg-[#FBF9F5] border border-[#EAE4D7] hover:border-[#93C5FD] transition p-3.5 text-center flex flex-col justify-between"
                >
                  <div className="h-18 flex items-center justify-center p-1.5">
                    <img
                      src={brand.image}
                      alt={brand.name}
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                  <div className="pt-2 border-t border-[#EAE4D7]/80 mt-2">
                    <div className="text-xs font-medium text-[#0F3460] leading-snug">
                      {brand.name}
                    </div>
                    <div className="text-[10px] text-slate-400 mt-0.5">
                      {brand.sector}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Tautan ke Halaman CSR */}
        <section className="rounded-3xl bg-[#EFF6FF]/70 border border-[#DCE6F2] p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="font-serif text-xl text-[#0F3460]">
              Program CSR &amp; Keberlanjutan Asia Group
            </div>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Lihat aksi bersih pantai Kenjeran, konservasi 500 bibit mangrove
              Wonorejo, bakti sosial Panti Werdha Hargo Dedali, dan Sola Gratia.
            </p>
          </div>
          <Link
            href="/csr"
            className="inline-flex items-center gap-2 rounded-full bg-[#0F3460] text-white px-5 py-2.5 text-xs font-semibold hover:bg-[#2563EB] transition shrink-0"
          >
            Buka Halaman CSR <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
