"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Award, Building, HeartHandshake, Search, ShieldCheck } from "lucide-react";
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
    <div className="min-h-screen bg-[#F7F5F0] text-[#111827] selection:bg-[#0B2C59] selection:text-white flex flex-col">
      <SiteHeader />

      <main className="flex-1">
        {/* Page Title Banner */}
        <section className="border-b border-[#D8D3C8] bg-[#EFECE4]/60">
          <div className="max-w-7xl mx-auto px-6 py-14">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
              <div>
                <span className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.22em] text-[#C8102E] font-bold">
                  <span className="h-2 w-2 bg-[#C8102E]" />
                  Sertifikasi &amp; Pelanggan · Kredibilitas Bisnis
                </span>
                <h1 className="font-serif text-4xl sm:text-5xl text-[#0B2C59] mt-3 leading-tight">
                  Sertifikasi Resmi &amp;{" "}
                  <span className="italic font-normal text-slate-700">
                    Kepercayaan Mitra
                  </span>
                </h1>
                <p className="mt-4 text-slate-700 max-w-2xl leading-relaxed">
                  Jaminan kepatuhan mutu, keamanan pangan, kehalalan produk, serta
                  tingkat komponen dalam negeri (TKDN) yang terverifikasi untuk
                  melayani lebih dari 40 perusahaan terkemuka di Indonesia dan
                  pasar ekspor.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 shrink-0">
                <div className="bg-white border border-[#D8D3C8] px-5 py-4">
                  <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#C8102E] font-bold">
                    Standar Terverifikasi
                  </div>
                  <div className="font-serif text-2xl font-bold text-[#0B2C59] mt-1">
                    {ASIA_GROUP_DATA.certifications.length} Sertifikasi
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">
                    Food Grade · Halal · HACCP · ISO · TKDN
                  </div>
                </div>
                <div className="bg-white border border-[#D8D3C8] px-5 py-4">
                  <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#C8102E] font-bold">
                    Jaringan Klien
                  </div>
                  <div className="font-serif text-2xl font-bold text-[#0B2C59] mt-1">
                    {ASIA_GROUP_DATA.customerLogos.length}+ Mitra
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">
                    Nasional &amp; Multinasional
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-6 py-16 space-y-20">
          {/* 1. DAFTAR SERTIFIKASI */}
          <div>
            <div className="flex flex-wrap items-end justify-between gap-4 mb-6 pb-4 border-b border-[#D8D3C8]">
              <div>
                <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-[#C8102E] font-bold">
                  <Award className="h-4 w-4" />
                  Bagian 1 · General Certification
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl text-[#0B2C59] mt-2">
                  Daftar Sertifikasi Resmi
                </h2>
              </div>
              <div className="inline-flex items-center gap-2 text-xs text-slate-600 bg-white border border-[#D8D3C8] px-3.5 py-2">
                <ShieldCheck className="h-4 w-4 text-[#C8102E]" />
                <span>
                  Klik gambar dokumen untuk pratinjau resolusi penuh
                </span>
              </div>
            </div>

            <CertificationShowcase
              showDetailsBox={false}
              showDetailedCards
            />
          </div>

          {/* 2. DAFTAR PELANGGAN (OUR CUSTOMERS) */}
          <div id="pelanggan">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-6 pb-4 border-b border-[#D8D3C8]">
              <div>
                <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-[#C8102E] font-bold">
                  <Building className="h-4 w-4" />
                  Bagian 2 · Our Customers
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl text-[#0B2C59] mt-2">
                  Mitra &amp; Pelanggan Kami
                </h2>
                <p className="text-sm text-slate-600 mt-2 max-w-2xl leading-relaxed">
                  Dipercaya oleh perusahaan FMCG, makanan &amp; minuman, farmasi,
                  kosmetik, agribisnis, cat &amp; kimia, hingga institusi nasional.
                </p>
              </div>

              <div className="relative w-full lg:w-72 shrink-0">
                <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={customerQuery}
                  onChange={(e) => setCustomerQuery(e.target.value)}
                  placeholder="Cari nama pelanggan..."
                  className="w-full pl-9 pr-3 py-2 text-xs bg-white border border-[#D8D3C8] focus:outline-none focus:border-[#0B2C59]"
                />
              </div>
            </div>

            {/* Sector Filter Tabs */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div className="flex flex-wrap gap-2">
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
                      className={`px-3.5 py-2 text-[11px] uppercase tracking-[0.12em] font-semibold border transition cursor-pointer ${
                        activeSector === sector.key
                          ? "bg-[#0B2C59] text-white border-[#0B2C59]"
                          : "bg-white text-slate-700 border-[#D8D3C8] hover:border-[#0B2C59]"
                      }`}
                    >
                      {sector.label} ({count})
                    </button>
                  );
                })}
              </div>
              <span className="text-xs font-mono text-[#C8102E] font-bold">
                Menampilkan {filteredCustomers.length} dari{" "}
                {ASIA_GROUP_DATA.customerLogos.length} pelanggan
              </span>
            </div>

            {/* Complete Customer Logo Grid */}
            {filteredCustomers.length === 0 ? (
              <div className="bg-white border border-[#D8D3C8] p-12 text-center text-sm text-slate-500">
                Tidak ada pelanggan yang cocok dengan pencarian &ldquo;
                {customerQuery}&rdquo;.
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-4">
                {filteredCustomers.map((brand) => (
                  <div
                    key={brand.name}
                    className="bg-white border border-[#D8D3C8] hover:border-[#0B2C59] transition flex flex-col justify-between p-4 group"
                  >
                    <div className="h-20 sm:h-24 flex items-center justify-center p-2">
                      <img
                        src={brand.image}
                        alt={brand.name}
                        className="max-h-full max-w-full object-contain group-hover:scale-105 transition duration-300"
                      />
                    </div>
                    <div className="pt-3 mt-2 border-t border-[#E5E0D5] text-center">
                      <div className="font-serif font-bold text-xs sm:text-sm text-[#0B2C59] leading-snug">
                        {brand.name}
                      </div>
                      <div className="text-[10px] font-mono text-slate-500 mt-0.5">
                        {brand.sector}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* 3. TANGGUNG JAWAB SOSIAL PERUSAHAAN (CSR) */}
          <div className="pt-4 border-t border-[#D8D3C8]">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
              <div>
                <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-[#C8102E] font-bold">
                  <HeartHandshake className="h-4 w-4" />
                  Bagian 3 · Tanggung Jawab Sosial Perusahaan (CSR)
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl text-[#0B2C59] mt-2">
                  Memberi Manfaat bagi Masyarakat &amp; Ekosistem Pesisir
                </h2>
              </div>
              <Link
                href="/csr"
                className="text-xs font-semibold uppercase tracking-[0.14em] bg-[#0B2C59] text-white px-4 py-2.5 hover:bg-[#C8102E] transition"
              >
                Buka Halaman CSR Lengkap
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {ASIA_GROUP_DATA.csrInitiatives.map((csr) => (
                <div
                  key={csr.id}
                  className="bg-white border border-[#D8D3C8] flex flex-col sm:flex-row overflow-hidden"
                >
                  <img
                    src={csr.photo}
                    alt={csr.title}
                    className="sm:w-48 h-52 sm:h-auto object-cover shrink-0"
                  />
                  <div className="p-5 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#C8102E]">
                        {csr.entity}
                      </span>
                      <h3 className="font-serif text-lg font-bold text-[#0B2C59] mt-1">
                        {csr.title}
                      </h3>
                      <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                        {csr.details}
                      </p>
                    </div>
                    <div className="mt-4 pt-2 border-t border-[#E5E0D5] flex items-center justify-between text-[11px] text-slate-500">
                      <span>{csr.location}</span>
                      <span className="font-semibold text-[#0B2C59]">
                        {csr.metricBadge}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
