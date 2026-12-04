"use client";

import { useState } from "react";
import { Award, HeartHandshake } from "lucide-react";
import { ASIA_GROUP_DATA } from "@/data/asiaGroupData";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { CustomerMarquee } from "./CustomerMarquee";
import { CertificationShowcase } from "./CertificationShowcase";

export function CredibilityPageView() {
  const [showCustomerList, setShowCustomerList] = useState(true);

  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#111827] selection:bg-[#0B2C59] selection:text-white flex flex-col">
      <SiteHeader />

      <main className="flex-1">
        <section className="border-b border-[#D8D3C8] bg-[#EFECE4]/60">
          <div className="max-w-7xl mx-auto px-6 py-14">
            <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#C8102E] font-bold">
              Kredibilitas · Mutu, CSR &amp; Pelanggan
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl text-[#0B2C59] mt-2">
              Sertifikasi Resmi, Kepedulian Sosial &amp; Kepercayaan Industri
            </h1>
            <p className="mt-4 text-slate-700 max-w-2xl leading-relaxed">
              Standar mutu yang terverifikasi, program tanggung jawab sosial dan
              lingkungan berkelanjutan, serta dipercaya lebih dari 40 merek
              nasional dan multinasional.
            </p>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-6 py-16 space-y-16">
          {/* 5 Sertifikasi + Lightbox Penuh */}
          <div>
            <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
              <div>
                <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-[#C8102E]">
                  <Award className="h-4 w-4" />
                  Standar Terverifikasi
                </div>
                <h2 className="font-serif text-3xl text-[#0B2C59] mt-2">
                  Sertifikasi Umum
                </h2>
              </div>
              <p className="text-xs text-slate-500">
                Klik sertifikat untuk melihat foto dokumen secara penuh dan
                detail registrasinya.
              </p>
            </div>

            <CertificationShowcase showDetailsBox />
          </div>

          {/* CSR */}
          <div>
            <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-[#C8102E]">
              <HeartHandshake className="h-4 w-4" />
              Tanggung Jawab Sosial Perusahaan (CSR)
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#0B2C59] mt-2 mb-8">
              Memberi Manfaat bagi Masyarakat &amp; Ekosistem Pesisir
            </h2>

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

          {/* Pelanggan */}
          <div className="bg-white border border-[#D8D3C8] p-6 sm:p-10 space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-4">
                <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#C8102E]">
                  Pelanggan Kami
                </span>
                <h2 className="font-serif text-3xl text-[#0B2C59] mt-2">
                  Dipercaya Merek Nasional &amp; Global Terkemuka
                </h2>
                <p className="text-sm text-slate-600 mt-3 leading-relaxed">
                  Mulai dari FMCG, makanan &amp; minuman, produk susu, dan
                  farmasi hingga cat, agribisnis, dan kosmetik di seluruh
                  Indonesia serta pasar ekspor.
                </p>
                <button
                  type="button"
                  onClick={() => setShowCustomerList((prev) => !prev)}
                  className="mt-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#0B2C59] border border-[#D8D3C8] px-3.5 py-2 hover:border-[#C8102E] hover:text-[#C8102E] transition cursor-pointer"
                >
                  {showCustomerList
                    ? "Sembunyikan Daftar Klien"
                    : `Lihat Daftar ${ASIA_GROUP_DATA.customers.length} Klien`}
                </button>
              </div>
              <div className="lg:col-span-8 min-w-0">
                <CustomerMarquee />
              </div>
            </div>

            {showCustomerList && (
              <div className="pt-5 border-t border-[#E5E0D5] flex flex-wrap gap-2">
                {ASIA_GROUP_DATA.customers.map((customer) => (
                  <span
                    key={customer}
                    className="text-xs px-2.5 py-1 bg-[#F7F5F0] border border-[#D8D3C8] text-slate-700"
                  >
                    {customer}
                  </span>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
