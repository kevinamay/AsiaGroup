"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Building2,
  CheckCircle2,
  ExternalLink,
  Factory,
  Globe2,
  Mail,
  MapPin,
  Phone,
  Printer,
  Recycle,
  Send,
  Truck,
} from "lucide-react";
import { ASIA_GROUP_DATA } from "@/data/asiaGroupData";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";

type InquiryDivision = "Plastic Manufacture" | "Recycling" | "Trading";

const DIVISION_OPTIONS: {
  value: InquiryDivision;
  label: string;
  entities: string;
  summary: string;
  icon: typeof Factory;
}[] = [
  {
    value: "Plastic Manufacture",
    label: "Plastic Manufacture",
    entities: "CV Asia · PT Asia Pramulia Tbk (ASPRA) · PT Bioplast Unggul",
    summary:
      "Kemasan F&B (botol, galon PET, toples), jerigen, ember cat, palet plastik, dan produk custom.",
    icon: Factory,
  },
  {
    value: "Recycling",
    label: "Recycling",
    entities: "PT Asia Plastik (Gunung Gangsir, Pasuruan)",
    summary:
      "Pasokan bahan baku daur ulang PET, HDPE, dan PP untuk manufaktur domestik & ekspor.",
    icon: Recycle,
  },
  {
    value: "Trading",
    label: "Trading",
    entities:
      "PT Sinergi Abadi Plastik · PT Jaya Inovatif Masindo · PT Yoewono Jaya Mandiri",
    summary:
      "Distribusi resin polimer (PE, PP, PET, ABS), mesin PET blow-molding, & geosintetik (PVD/draincell).",
    icon: Truck,
  },
];

const GOOGLE_MAPS_EMBED_URL =
  "https://maps.google.com/maps?q=Jalan+Rungkut+Industri+III%2F52,+Surabaya,+Jawa+Timur+60293,+Indonesia&t=&z=16&ie=UTF8&iwloc=&output=embed";

const GOOGLE_MAPS_LINK =
  "https://www.google.com/maps/search/?api=1&query=Jalan+Rungkut+Industri+III%2F52,+Surabaya,+Jawa+Timur+60293,+Indonesia";

export function ContactPageView() {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [contactInfo, setContactInfo] = useState("");
  const [division, setDivision] =
    useState<InquiryDivision>("Plastic Manufacture");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const mailtoHref = (() => {
    const subject = encodeURIComponent(
      `[Inquiry ${division}] ${company || "Calon Mitra"} — ${name || "Kontak Web"}`
    );
    const body = encodeURIComponent(
      `Halo Tim Asia Group (${division}),\n\n` +
        `Nama: ${name}\n` +
        `Perusahaan: ${company}\n` +
        `Email / Telepon: ${contactInfo}\n` +
        `Divisi Tujuan: ${division}\n\n` +
        `Pesan:\n${message}\n`
    );
    return `mailto:${ASIA_GROUP_DATA.contact.email}?subject=${subject}&body=${body}`;
  })();

  const handleReset = () => {
    setName("");
    setCompany("");
    setContactInfo("");
    setDivision("Plastic Manufacture");
    setMessage("");
    setSubmitted(false);
  };

  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#111827] selection:bg-[#0B2C59] selection:text-white flex flex-col">
      <SiteHeader />

      <main className="flex-1">
        {/* Editorial Hero Banner */}
        <section className="border-b border-[#D8D3C8] bg-[#EFECE4]/60">
          <div className="max-w-7xl mx-auto px-6 py-14 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div>
              <span className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.22em] text-[#C8102E] font-bold">
                <span className="h-2 w-2 bg-[#C8102E]" />
                Hubungi Kami · Kantor Pusat Surabaya
              </span>
              <h1 className="font-serif text-4xl sm:text-5xl text-[#0B2C59] mt-3 leading-tight">
                Bermitra Bersama{" "}
                <span className="italic font-normal text-slate-700">
                  Asia Group
                </span>
              </h1>
              <p className="mt-4 text-slate-700 max-w-2xl leading-relaxed">
                {ASIA_GROUP_DATA.contact.commitment} Silakan hubungi kantor pusat
                kami di kawasan industri SIER Surabaya atau kirimkan kebutuhan
                Anda melalui formulir inquiry sesuai divisi tujuan.
              </p>
            </div>

            <div className="bg-white border border-[#D8D3C8] px-5 py-4 shrink-0">
              <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#C8102E] font-bold">
                Saluran Resmi
              </div>
              <div className="font-serif text-xl font-bold text-[#0B2C59] mt-1">
                {ASIA_GROUP_DATA.contact.phone}
              </div>
              <div className="text-xs text-slate-500 mt-0.5">
                {ASIA_GROUP_DATA.contact.email}
              </div>
            </div>
          </div>
        </section>

        {/* Main Contact Details, Map & Inquiry Form */}
        <section className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Official Contact Card + Google Maps Embed */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-[#D8D3C8] p-6 sm:p-8 space-y-6">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#C8102E] font-bold">
                  Informasi Kontak Resmi
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl text-[#0B2C59] mt-2">
                  Kantor Pusat Asia Group
                </h2>
              </div>

              <div className="space-y-4 text-sm text-slate-700 border-t border-[#E5E0D5] pt-5">
                <div className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 text-[#C8102E] mt-1 shrink-0" />
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                      Alamat
                    </div>
                    <div className="font-medium text-[#0B2C59] leading-relaxed">
                      {ASIA_GROUP_DATA.contact.company},{" "}
                      {ASIA_GROUP_DATA.contact.address}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-start gap-3">
                    <Phone className="h-4 w-4 text-[#C8102E] mt-1 shrink-0" />
                    <div>
                      <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                        Telepon
                      </div>
                      <a
                        href={`tel:${ASIA_GROUP_DATA.contact.phone.replace(
                          /\s+/g,
                          ""
                        )}`}
                        className="font-semibold text-[#0B2C59] hover:text-[#C8102E] transition"
                      >
                        {ASIA_GROUP_DATA.contact.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Printer className="h-4 w-4 text-[#C8102E] mt-1 shrink-0" />
                    <div>
                      <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                        Faks
                      </div>
                      <div className="font-semibold text-[#0B2C59]">
                        {ASIA_GROUP_DATA.contact.fax}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="h-4 w-4 text-[#C8102E] mt-1 shrink-0" />
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                      Email
                    </div>
                    <a
                      href={`mailto:${ASIA_GROUP_DATA.contact.email}`}
                      className="font-semibold text-[#0B2C59] hover:text-[#C8102E] underline decoration-[#D8D3C8] hover:decoration-[#C8102E] transition"
                    >
                      {ASIA_GROUP_DATA.contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Globe2 className="h-4 w-4 text-[#C8102E] mt-1 shrink-0" />
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                      Website
                    </div>
                    <a
                      href={`https://${ASIA_GROUP_DATA.contact.website}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono font-semibold text-[#0B2C59] hover:text-[#C8102E] transition"
                    >
                      {ASIA_GROUP_DATA.contact.website}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Maps Location Embed */}
            <div className="bg-white border border-[#D8D3C8] overflow-hidden">
              <div className="px-5 py-3.5 border-b border-[#D8D3C8] bg-[#F7F5F0] flex items-center justify-between gap-2">
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#C8102E] font-bold">
                    Peta Lokasi
                  </div>
                  <div className="text-xs font-semibold text-[#0B2C59]">
                    Jalan Rungkut Industri III/52, Surabaya
                  </div>
                </div>
                <a
                  href={GOOGLE_MAPS_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] font-mono uppercase tracking-wider text-[#0B2C59] hover:text-[#C8102E] font-semibold"
                >
                  Buka Maps
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
              <div className="aspect-[4/3] w-full bg-slate-100">
                <iframe
                  title="Peta Lokasi Asia Group - Jalan Rungkut Industri III/52, Surabaya"
                  src={GOOGLE_MAPS_EMBED_URL}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>
          </div>

          {/* Right Column: Interactive B2B Inquiry Form */}
          <div className="lg:col-span-7 bg-white border border-[#D8D3C8] p-6 sm:p-10">
            <div className="pb-6 border-b border-[#E5E0D5]">
              <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#C8102E] font-bold">
                Formulir Inquiry Klien &amp; Mitra B2B
              </span>
              <h2 className="font-serif text-3xl text-[#0B2C59] mt-2">
                Kirim Permintaan Penawaran atau Konsultasi
              </h2>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                Pilih divisi tujuan sesuai kebutuhan kemasan, bahan baku daur
                ulang, resin polimer, mesin produksi, ataupun material
                geosintetik Anda.
              </p>
            </div>

            {submitted ? (
              <div className="mt-8 bg-[#F7F5F0] border-l-4 border-[#0B2C59] border border-[#D8D3C8] p-6 space-y-5">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-[#0B2C59] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-serif text-2xl font-bold text-[#0B2C59]">
                      Ringkasan Inquiry Anda Siap Dikirim
                    </h3>
                    <p className="text-sm text-slate-700 mt-1">
                      Terima kasih, <strong>{name}</strong> dari{" "}
                      <strong>{company}</strong>. Detail permintaan Anda untuk
                      divisi <strong>{division}</strong> telah tercatat. Klik
                      tombol di bawah untuk meneruskannya langsung ke email
                      resmi Asia Group.
                    </p>
                  </div>
                </div>

                <div className="bg-white border border-[#D8D3C8] p-4 text-xs space-y-2 text-slate-700">
                  <div>
                    <span className="font-mono uppercase text-slate-400">
                      Divisi Tujuan:
                    </span>{" "}
                    <strong className="text-[#0B2C59]">{division}</strong>
                  </div>
                  <div>
                    <span className="font-mono uppercase text-slate-400">
                      Nama / Perusahaan:
                    </span>{" "}
                    {name} — {company}
                  </div>
                  <div>
                    <span className="font-mono uppercase text-slate-400">
                      Kontak:
                    </span>{" "}
                    {contactInfo}
                  </div>
                  <div className="pt-2 border-t border-[#E5E0D5]">
                    <span className="font-mono uppercase text-slate-400 block mb-1">
                      Pesan:
                    </span>
                    <p className="whitespace-pre-line text-slate-700">
                      {message}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-2 bg-[#0B2C59] text-white px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#C8102E] transition"
                  >
                    <Mail className="h-4 w-4" />
                    Kirim via Email ({ASIA_GROUP_DATA.contact.email})
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-2 bg-white border border-[#D8D3C8] text-[#0B2C59] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] hover:border-[#0B2C59] transition cursor-pointer"
                  >
                    Buat Inquiry Baru
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="inquiry-name"
                      className="block text-[11px] font-mono uppercase tracking-[0.16em] text-[#0B2C59] font-bold mb-2"
                    >
                      Nama Lengkap <span className="text-[#C8102E]">*</span>
                    </label>
                    <input
                      id="inquiry-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Contoh: Budi Santoso"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F7F5F0]/50 border border-[#D8D3C8] focus:bg-white focus:outline-none focus:border-[#0B2C59]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-company"
                      className="block text-[11px] font-mono uppercase tracking-[0.16em] text-[#0B2C59] font-bold mb-2"
                    >
                      Nama Perusahaan <span className="text-[#C8102E]">*</span>
                    </label>
                    <input
                      id="inquiry-company"
                      type="text"
                      required
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Contoh: PT Maju Sejahtera"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F7F5F0]/50 border border-[#D8D3C8] focus:bg-white focus:outline-none focus:border-[#0B2C59]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-contact"
                    className="block text-[11px] font-mono uppercase tracking-[0.16em] text-[#0B2C59] font-bold mb-2"
                  >
                    Email / Telepon (WhatsApp){" "}
                    <span className="text-[#C8102E]">*</span>
                  </label>
                  <input
                    id="inquiry-contact"
                    type="text"
                    required
                    value={contactInfo}
                    onChange={(e) => setContactInfo(e.target.value)}
                    placeholder="Contoh: procurement@perusahaan.co.id / 0812-xxxx-xxxx"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F7F5F0]/50 border border-[#D8D3C8] focus:bg-white focus:outline-none focus:border-[#0B2C59]"
                  />
                </div>

                {/* Division Target Selector */}
                <div>
                  <label
                    htmlFor="inquiry-division"
                    className="block text-[11px] font-mono uppercase tracking-[0.16em] text-[#0B2C59] font-bold mb-2"
                  >
                    Pilihan Divisi Tujuan{" "}
                    <span className="text-[#C8102E]">*</span>
                  </label>
                  <select
                    id="inquiry-division"
                    value={division}
                    onChange={(e) =>
                      setDivision(e.target.value as InquiryDivision)
                    }
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D8D3C8] focus:outline-none focus:border-[#0B2C59] mb-3"
                  >
                    {DIVISION_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {DIVISION_OPTIONS.map((opt) => {
                      const Icon = opt.icon;
                      const selected = division === opt.value;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => setDivision(opt.value)}
                          className={`text-left p-3.5 border transition cursor-pointer ${
                            selected
                              ? "border-[#C8102E] bg-[#F7F5F0] ring-1 ring-[#C8102E]/20"
                              : "border-[#D8D3C8] bg-white hover:border-[#0B2C59]"
                          }`}
                        >
                          <div className="flex items-center justify-between text-[#C8102E]">
                            <Icon className="h-4 w-4" />
                            <span
                              className={`h-2 w-2 rounded-full ${
                                selected ? "bg-[#C8102E]" : "bg-[#D8D3C8]"
                              }`}
                            />
                          </div>
                          <div className="font-serif font-bold text-sm text-[#0B2C59] mt-2">
                            {opt.label}
                          </div>
                          <div className="text-[11px] text-slate-600 mt-1 leading-snug">
                            {opt.summary}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-message"
                    className="block text-[11px] font-mono uppercase tracking-[0.16em] text-[#0B2C59] font-bold mb-2"
                  >
                    Pesan / Kebutuhan Proyek{" "}
                    <span className="text-[#C8102E]">*</span>
                  </label>
                  <textarea
                    id="inquiry-message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tuliskan jenis kemasan/produk, estimasi volume kebutuhan, spesifikasi material (PET/HDPE/PP), atau pertanyaan kerja sama..."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F7F5F0]/50 border border-[#D8D3C8] focus:bg-white focus:outline-none focus:border-[#0B2C59]"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-slate-500">
                    Inquiry akan diteruskan ke email resmi{" "}
                    <span className="font-mono text-[#0B2C59]">
                      {ASIA_GROUP_DATA.contact.email}
                    </span>
                    .
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 bg-[#0B2C59] text-white px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#C8102E] transition cursor-pointer shrink-0"
                  >
                    <Send className="h-4 w-4" />
                    Kirim Inquiry
                  </button>
                </div>
              </form>
            )}
          </div>
        </section>

        {/* Bottom Cross-Links */}
        <section className="border-t border-[#D8D3C8] bg-white">
          <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Building2 className="h-5 w-5 text-[#C8102E] shrink-0" />
              <div>
                <div className="font-serif text-lg font-bold text-[#0B2C59]">
                  Ingin meninjau katalog produk atau entitas anak perusahaan?
                </div>
                <p className="text-xs text-slate-600">
                  Pelajari profil 7 anak perusahaan serta dokumentasi produk
                  kami sebelum berdiskusi dengan tim.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/lini-bisnis"
                className="px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] border border-[#D8D3C8] text-[#0B2C59] hover:border-[#0B2C59] transition"
              >
                Lini Bisnis
              </Link>
              <Link
                href="/produk"
                className="px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] border border-[#D8D3C8] text-[#0B2C59] hover:border-[#0B2C59] transition"
              >
                Galeri Produk
              </Link>
              <Link
                href="/kredibilitas"
                className="px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] bg-[#0B2C59] text-white hover:bg-[#C8102E] transition"
              >
                Sertifikasi &amp; Pelanggan
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
