"use client";

import { useState } from "react";
import {
  ArrowUpRight,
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
  summary: string;
  icon: typeof Factory;
}[] = [
  {
    value: "Plastic Manufacture",
    label: "Plastic Manufacture",
    summary:
      "Kemasan F&B (botol, galon PET, toples), jerigen, ember cat, palet plastik, dan custom.",
    icon: Factory,
  },
  {
    value: "Recycling",
    label: "Recycling",
    summary:
      "Pasokan bahan baku daur ulang PET, HDPE, dan PP untuk manufaktur domestik & ekspor.",
    icon: Recycle,
  },
  {
    value: "Trading",
    label: "Trading",
    summary:
      "Distribusi resin polimer (PE, PP, PET, ABS), mesin PET blow-molding, & geosintetik.",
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
    <div className="min-h-screen bg-[#FBF9F5] text-[#0F3460] flex flex-col">
      <div className="bg-gradient-to-b from-[#EFF6FF] via-[#F5F9FF] to-[#FBF9F5]">
        <SiteHeader />

        <section className="max-w-6xl mx-auto px-6 pt-12 sm:pt-16 pb-10 text-center space-y-4">
          <span className="inline-flex rounded-full bg-white border border-[#DBEAFE] text-[#2563EB] px-4 py-1.5 text-xs font-medium shadow-xs">
            Hubungi Kami · Kantor Pusat Surabaya
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl text-[#0F3460]">
            Terhubung Bersama Tim Asia Group
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            {ASIA_GROUP_DATA.contact.commitment}
          </p>
        </section>
      </div>

      <main className="flex-1 max-w-6xl w-full mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Informasi Kontak & Peta Google Maps */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-3xl border border-[#EAE4D7] p-7 shadow-[0_6px_28px_rgba(15,52,96,0.04)] space-y-4 text-sm text-slate-600">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                  Informasi Kontak Resmi
                </div>
                <h2 className="font-serif text-2xl text-[#0F3460] mt-1">
                  {ASIA_GROUP_DATA.contact.company}
                </h2>
              </div>

              <div className="space-y-3 pt-2 border-t border-[#F0EAE0]">
                <div className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 text-[#2563EB] mt-1 shrink-0" />
                  <span>
                    {ASIA_GROUP_DATA.contact.company},{" "}
                    {ASIA_GROUP_DATA.contact.address}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-[#2563EB] shrink-0" />
                  <a
                    href={`tel:${ASIA_GROUP_DATA.contact.phone.replace(
                      /\s+/g,
                      ""
                    )}`}
                    className="hover:text-[#2563EB]"
                  >
                    Telepon: {ASIA_GROUP_DATA.contact.phone}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Printer className="h-4 w-4 text-[#2563EB] shrink-0" />
                  <span>Faks: {ASIA_GROUP_DATA.contact.fax}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-[#2563EB] shrink-0" />
                  <a
                    href={`mailto:${ASIA_GROUP_DATA.contact.email}`}
                    className="hover:text-[#2563EB] underline decoration-[#DCE6F2]"
                  >
                    {ASIA_GROUP_DATA.contact.email}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Globe2 className="h-4 w-4 text-[#2563EB] shrink-0" />
                  <a
                    href={`https://${ASIA_GROUP_DATA.contact.website}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#2563EB]"
                  >
                    {ASIA_GROUP_DATA.contact.website}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>

            <div className="group bg-white rounded-3xl border border-[#EAE4D7] overflow-hidden shadow-[0_6px_28px_rgba(15,52,96,0.04)]">
              <div className="px-6 py-3.5 bg-[#FBF9F5] border-b border-[#EAE4D7] flex items-center justify-between text-xs">
                <span className="font-semibold text-[#0F3460]">
                  Jalan Rungkut Industri III/52, Surabaya
                </span>
                <a
                  href={GOOGLE_MAPS_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[#2563EB] hover:underline"
                >
                  Buka Maps <ExternalLink className="h-3 w-3" />
                </a>
              </div>
              <iframe
                title="Peta Lokasi Asia Group - Jalan Rungkut Industri III/52, Surabaya"
                src={GOOGLE_MAPS_EMBED_URL}
                className="w-full h-64 border-0 grayscale group-hover:grayscale-0 transition-all duration-500"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>

          {/* Formulir Inquiry */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-[#EAE4D7] p-7 sm:p-10 shadow-[0_6px_28px_rgba(15,52,96,0.04)]">
            <div className="pb-5 border-b border-[#F0EAE0] mb-6">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                Formulir Inquiry B2B
              </span>
              <h2 className="font-serif text-3xl text-[#0F3460] mt-1">
                Kirim Permintaan Penawaran atau Konsultasi
              </h2>
            </div>

            {submitted ? (
              <div className="rounded-2xl bg-[#EFF6FF]/60 border border-[#DCE6F2] p-6 space-y-5">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-[#2563EB] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-serif text-2xl text-[#0F3460]">
                      Ringkasan Inquiry Siap Dikirim
                    </h3>
                    <p className="text-sm text-slate-600 mt-1">
                      Terima kasih, <strong>{name}</strong> ({company}).
                      Permintaan Anda untuk divisi <strong>{division}</strong>{" "}
                      sudah siap diteruskan ke email resmi Asia Group.
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl bg-white border border-[#DCE6F2] p-4 text-xs text-slate-600 space-y-1.5">
                  <div>
                    <strong>Divisi:</strong> {division}
                  </div>
                  <div>
                    <strong>Kontak:</strong> {contactInfo}
                  </div>
                  <div>
                    <strong>Pesan:</strong> {message}
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-2 rounded-full bg-[#2563EB] text-white px-5 py-2.5 text-xs font-semibold hover:bg-[#0F3460] transition"
                  >
                    <Mail className="h-4 w-4" />
                    Kirim via Email ({ASIA_GROUP_DATA.contact.email})
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="rounded-full bg-white border border-[#EAE4D7] px-5 py-2.5 text-xs font-medium hover:border-[#93C5FD] cursor-pointer"
                  >
                    Buat Inquiry Baru
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="inquiry-name"
                      className="block text-xs font-semibold text-[#0F3460] mb-1.5"
                    >
                      Nama Lengkap *
                    </label>
                    <input
                      id="inquiry-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Contoh: Budi Santoso"
                      className="w-full px-4 py-3 rounded-2xl bg-[#FBF9F5] border border-[#EAE4D7] text-sm focus:outline-none focus:border-[#2563EB]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inquiry-company"
                      className="block text-xs font-semibold text-[#0F3460] mb-1.5"
                    >
                      Nama Perusahaan *
                    </label>
                    <input
                      id="inquiry-company"
                      type="text"
                      required
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Contoh: PT Maju Sejahtera"
                      className="w-full px-4 py-3 rounded-2xl bg-[#FBF9F5] border border-[#EAE4D7] text-sm focus:outline-none focus:border-[#2563EB]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-contact"
                    className="block text-xs font-semibold text-[#0F3460] mb-1.5"
                  >
                    Email / Telepon *
                  </label>
                  <input
                    id="inquiry-contact"
                    type="text"
                    required
                    value={contactInfo}
                    onChange={(e) => setContactInfo(e.target.value)}
                    placeholder="Contoh: procurement@perusahaan.co.id / 0812-xxxx-xxxx"
                    className="w-full px-4 py-3 rounded-2xl bg-[#FBF9F5] border border-[#EAE4D7] text-sm focus:outline-none focus:border-[#2563EB]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inquiry-division"
                    className="block text-xs font-semibold text-[#0F3460] mb-1.5"
                  >
                    Pilihan Divisi Tujuan *
                  </label>
                  <select
                    id="inquiry-division"
                    value={division}
                    onChange={(e) =>
                      setDivision(e.target.value as InquiryDivision)
                    }
                    className="w-full px-4 py-3 rounded-2xl bg-[#FBF9F5] border border-[#EAE4D7] text-sm focus:outline-none focus:border-[#2563EB] mb-3"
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
                          className={`text-left p-3.5 rounded-2xl border transition cursor-pointer ${
                            selected
                              ? "border-[#2563EB] bg-[#EFF6FF]/60"
                              : "border-[#EAE4D7] bg-[#FBF9F5]/60 hover:border-[#93C5FD]"
                          }`}
                        >
                          <Icon className="h-4 w-4 text-[#2563EB]" />
                          <div className="font-semibold text-xs text-[#0F3460] mt-2">
                            {opt.label}
                          </div>
                          <div className="text-[11px] text-slate-500 mt-1 leading-snug">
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
                    className="block text-xs font-semibold text-[#0F3460] mb-1.5"
                  >
                    Pesan / Kebutuhan Proyek *
                  </label>
                  <textarea
                    id="inquiry-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tuliskan jenis kemasan/produk, estimasi volume, material (PET/HDPE/PP), atau pertanyaan kerja sama..."
                    className="w-full px-4 py-3 rounded-2xl bg-[#FBF9F5] border border-[#EAE4D7] text-sm focus:outline-none focus:border-[#2563EB]"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0F3460] text-white px-7 py-3 text-sm font-medium hover:bg-[#2563EB] transition cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                  Kirim Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
