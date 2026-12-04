"use client";

import { useEffect, useState } from "react";
import {
  Building2,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  MapPin,
  ShieldCheck,
  X,
  ZoomIn,
} from "lucide-react";
import { ASIA_GROUP_DATA, CertificationItem } from "@/data/asiaGroupData";

interface CertificationShowcaseProps {
  showDetailsBox?: boolean;
  showDetailedCards?: boolean;
}

export function CertificationShowcase({
  showDetailsBox = true,
  showDetailedCards = false,
}: CertificationShowcaseProps) {
  const [selectedCertId, setSelectedCertId] = useState<string>(
    ASIA_GROUP_DATA.certifications[0].id
  );
  const [lightboxCert, setLightboxCert] = useState<CertificationItem | null>(
    null
  );

  const selectedCert =
    ASIA_GROUP_DATA.certifications.find((c) => c.id === selectedCertId) ??
    ASIA_GROUP_DATA.certifications[0];

  useEffect(() => {
    if (!lightboxCert) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxCert(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxCert]);

  return (
    <div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {ASIA_GROUP_DATA.certifications.map((cert) => (
          <button
            key={cert.id}
            type="button"
            onClick={() => {
              setSelectedCertId(cert.id);
              setLightboxCert(cert);
            }}
            className={`group text-left bg-white border p-3 transition cursor-pointer ${
              selectedCertId === cert.id
                ? "border-[#C8102E] ring-2 ring-[#C8102E]/20"
                : "border-[#D8D3C8] hover:border-[#0B2C59]"
            }`}
          >
            <div className="relative aspect-[3/4] bg-slate-50 overflow-hidden border border-[#E5E0D5] mb-3">
              <img
                src={cert.image}
                alt={cert.name}
                className="w-full h-full object-contain group-hover:scale-[1.03] transition duration-300"
              />
              <span className="absolute top-2 left-2 bg-white/95 text-[#0B2C59] p-1 border border-[#D8D3C8]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#C8102E]" />
              </span>
              <span className="absolute bottom-2 right-2 h-7 w-7 rounded-full bg-[#0B2C59]/85 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition shadow">
                <ZoomIn className="h-3.5 w-3.5" />
              </span>
            </div>
            <div className="font-serif font-bold text-sm text-[#0B2C59]">
              {cert.name}
            </div>
            <div className="text-[11px] text-slate-500 mt-0.5 truncate">
              {cert.holder}
            </div>
          </button>
        ))}
      </div>

      {showDetailsBox && selectedCert && (
        <div className="mt-5 bg-white border-l-4 border-[#C8102E] p-5 border border-[#D8D3C8]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              {selectedCert.englishTitle && (
                <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#C8102E] font-bold">
                  {selectedCert.englishTitle}
                </div>
              )}
              <h4 className="font-serif text-xl font-bold text-[#0B2C59]">
                {selectedCert.name} — {selectedCert.holder}
              </h4>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs bg-[#F7F5F0] px-2.5 py-1 border border-[#D8D3C8]">
                ID: {selectedCert.identifier}
              </span>
              <button
                type="button"
                onClick={() => setLightboxCert(selectedCert)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] bg-[#0B2C59] text-white px-3 py-1 hover:bg-[#C8102E] transition cursor-pointer"
              >
                <ZoomIn className="h-3.5 w-3.5" />
                Lihat Penuh
              </button>
            </div>
          </div>
          <p className="text-sm text-slate-700 mt-2">{selectedCert.scope}</p>
          <div className="mt-3 pt-3 border-t border-[#E5E0D5] flex flex-wrap gap-x-6 gap-y-1.5 text-xs text-slate-600">
            <span>
              Diterbitkan oleh: <strong>{selectedCert.issuer}</strong>
            </span>
            {selectedCert.issuedDate && (
              <span>
                Terbit: <strong>{selectedCert.issuedDate}</strong>
              </span>
            )}
            {selectedCert.validUntil && (
              <span>
                Berlaku hingga: <strong>{selectedCert.validUntil}</strong>
              </span>
            )}
          </div>
        </div>
      )}

      {showDetailedCards && (
        <div className="mt-8 space-y-4">
          {ASIA_GROUP_DATA.certifications.map((cert, index) => (
            <div
              key={`detail-${cert.id}`}
              className="bg-white border border-[#D8D3C8] hover:border-[#0B2C59] transition grid grid-cols-1 lg:grid-cols-12"
            >
              {/* Left Thumbnail */}
              <button
                type="button"
                onClick={() => {
                  setSelectedCertId(cert.id);
                  setLightboxCert(cert);
                }}
                className="lg:col-span-3 p-4 bg-[#F7F5F0]/70 border-b lg:border-b-0 lg:border-r border-[#D8D3C8] flex items-center justify-center group cursor-pointer relative"
              >
                <img
                  src={cert.image}
                  alt={cert.name}
                  className="max-h-56 w-auto object-contain border border-[#D8D3C8] bg-white shadow-sm group-hover:scale-[1.02] transition"
                />
                <span className="absolute bottom-6 right-6 inline-flex items-center gap-1 bg-[#0B2C59]/90 text-white text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 opacity-90 group-hover:bg-[#C8102E] transition">
                  <ZoomIn className="h-3 w-3" />
                  Perbesar
                </span>
              </button>

              {/* Right Structured Info */}
              <div className="lg:col-span-9 p-5 sm:p-6 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.18em] text-[#C8102E] font-bold">
                      <span>0{index + 1}</span>
                      <span>·</span>
                      <span>{cert.englishTitle ?? cert.name}</span>
                    </span>
                    <span className="font-mono text-[11px] bg-[#F7F5F0] border border-[#D8D3C8] px-2.5 py-1 text-[#0B2C59] font-semibold">
                      No. {cert.identifier}
                    </span>
                  </div>

                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#0B2C59] mt-2">
                    {cert.name}
                  </h3>

                  <p className="text-sm text-slate-700 leading-relaxed mt-2">
                    {cert.scope}
                  </p>

                  {cert.highlights && cert.highlights.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {cert.highlights.map((item) => (
                        <span
                          key={item}
                          className="inline-flex items-center gap-1.5 text-xs bg-[#F7F5F0] border border-[#D8D3C8] px-2.5 py-1 text-slate-700"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 text-[#0B2C59] shrink-0" />
                          {item}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="pt-4 border-t border-[#E5E0D5] grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-slate-600">
                  <div className="flex items-start gap-2">
                    <Building2 className="h-3.5 w-3.5 text-[#C8102E] mt-0.5 shrink-0" />
                    <div>
                      <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                        Pemegang &amp; Penerbit
                      </div>
                      <div className="font-semibold text-[#0B2C59]">
                        {cert.holder}
                      </div>
                      <div className="text-[11px] text-slate-500">
                        {cert.issuer}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    <Calendar className="h-3.5 w-3.5 text-[#C8102E] mt-0.5 shrink-0" />
                    <div>
                      <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                        Masa Berlaku
                      </div>
                      {cert.initialDate && (
                        <div>Awal: {cert.initialDate}</div>
                      )}
                      {cert.issuedDate && (
                        <div>Terbit: {cert.issuedDate}</div>
                      )}
                      {cert.validUntil && (
                        <div className="font-semibold text-[#0B2C59]">
                          Hingga: {cert.validUntil}
                        </div>
                      )}
                    </div>
                  </div>

                  {cert.address && (
                    <div className="flex items-start gap-2">
                      <MapPin className="h-3.5 w-3.5 text-[#C8102E] mt-0.5 shrink-0" />
                      <div>
                        <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                          Lokasi Tercakup
                        </div>
                        <div className="text-[11px] text-slate-600 leading-snug">
                          {cert.address}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {lightboxCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Pratinjau penuh ${lightboxCert.name}`}
          onClick={() => setLightboxCert(null)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative bg-white max-w-4xl w-full max-h-[92vh] flex flex-col border border-[#D8D3C8] shadow-2xl overflow-hidden"
          >
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-[#D8D3C8] bg-[#F7F5F0]">
              <div className="min-w-0">
                <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#C8102E] font-bold">
                  {lightboxCert.holder} · ID: {lightboxCert.identifier}
                </div>
                <h3 className="font-serif text-lg sm:text-xl font-bold text-[#0B2C59] truncate">
                  {lightboxCert.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxCert(null)}
                aria-label="Tutup pratinjau sertifikat"
                className="p-2 border border-[#D8D3C8] bg-white text-slate-700 hover:bg-[#C8102E] hover:text-white hover:border-[#C8102E] transition cursor-pointer shrink-0"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative flex-1 overflow-auto bg-slate-100 flex items-center justify-center p-4 sm:p-6">
              <img
                src={lightboxCert.image}
                alt={lightboxCert.name}
                className="max-h-[72vh] w-auto max-w-full object-contain shadow-md bg-white"
              />
            </div>

            <div className="flex items-center justify-between gap-4 px-5 py-3 border-t border-[#D8D3C8] bg-white text-xs text-slate-600">
              <span className="truncate">
                Diterbitkan oleh: <strong>{lightboxCert.issuer}</strong>
              </span>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    const idx = ASIA_GROUP_DATA.certifications.findIndex(
                      (c) => c.id === lightboxCert.id
                    );
                    const prev =
                      ASIA_GROUP_DATA.certifications[
                        (idx - 1 + ASIA_GROUP_DATA.certifications.length) %
                          ASIA_GROUP_DATA.certifications.length
                      ];
                    setSelectedCertId(prev.id);
                    setLightboxCert(prev);
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-[#D8D3C8] hover:border-[#0B2C59] text-[#0B2C59] font-semibold cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Sebelumnya
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const idx = ASIA_GROUP_DATA.certifications.findIndex(
                      (c) => c.id === lightboxCert.id
                    );
                    const next =
                      ASIA_GROUP_DATA.certifications[
                        (idx + 1) % ASIA_GROUP_DATA.certifications.length
                      ];
                    setSelectedCertId(next.id);
                    setLightboxCert(next);
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-[#D8D3C8] hover:border-[#0B2C59] text-[#0B2C59] font-semibold cursor-pointer"
                >
                  Berikutnya
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
