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
import { CertificationItem } from "@/data/asiaGroupData";
import { useLanguage } from "@/i18n/LanguageContext";
import { getLocalizedAsiaGroupData } from "@/i18n/localizedData";
import { UI_TRANSLATIONS } from "@/i18n/uiTranslations";
import { EXTRA_FEATURE_TEXTS } from "@/i18n/extraFeatureTranslations";

const RENEWAL_CERT_IDS = new Set(["halal", "haccp", "iso9001"]);

interface CertificationShowcaseProps {
  showDetailsBox?: boolean;
  showDetailedCards?: boolean;
}

export function CertificationShowcase({
  showDetailsBox = true,
  showDetailedCards = false,
}: CertificationShowcaseProps) {
  const { locale } = useLanguage();
  const t = UI_TRANSLATIONS[locale].certShowcase;
  const credExtra = EXTRA_FEATURE_TEXTS[locale].credibilityExtra;
  const certifications = getLocalizedAsiaGroupData(locale).certifications;

  const [selectedCertId, setSelectedCertId] = useState<string | null>(
    showDetailsBox ? certifications[0].id : null
  );
  const [lightboxCertId, setLightboxCertId] = useState<string | null>(null);

  const selectedCert =
    certifications.find((c) => c.id === selectedCertId) ?? certifications[0];
  const lightboxCert: CertificationItem | null = lightboxCertId
    ? (certifications.find((c) => c.id === lightboxCertId) ?? null)
    : null;

  useEffect(() => {
    if (!lightboxCertId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxCertId(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxCertId]);

  return (
    <div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {certifications.map((cert) => (
          <button
            key={cert.id}
            type="button"
            onClick={() => {
              setSelectedCertId(cert.id);
              setLightboxCertId(cert.id);
            }}
            className={`group text-left bg-[#FBF9F5] rounded-2xl border p-3 transition cursor-pointer ${
              (showDetailsBox && selectedCertId === cert.id) ||
              lightboxCert?.id === cert.id
                ? "border-[#2563EB] ring-2 ring-[#2563EB]/15"
                : "border-[#EAE4D7] hover:border-[#93C5FD]"
            }`}
          >
            <div className="relative aspect-[3/4] bg-white rounded-xl overflow-hidden border border-[#EAE4D7] mb-3">
              <img
                src={cert.image}
                alt={cert.name}
                className="w-full h-full object-contain group-hover:scale-[1.03] transition duration-300"
              />
              <span className="absolute top-2 left-2 bg-white/95 text-[#2563EB] p-1 rounded-full border border-[#DCE6F2]">
                <ShieldCheck className="h-3.5 w-3.5" />
              </span>
              <span className="absolute bottom-2 right-2 h-7 w-7 rounded-full bg-[#0F3460]/85 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition shadow">
                <ZoomIn className="h-3.5 w-3.5" />
              </span>
            </div>
            <div className="font-medium text-xs sm:text-sm text-[#0F3460]">
              {cert.name}
            </div>
            <div className="text-[11px] text-slate-500 mt-0.5 truncate">
              {cert.holder}
            </div>
          </button>
        ))}
      </div>

      {showDetailsBox && selectedCert && (
        <div className="mt-5 bg-white rounded-2xl border border-[#EAE4D7] p-6 shadow-[0_6px_28px_rgba(15,52,96,0.04)]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              {selectedCert.englishTitle && (
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[#2563EB]">
                  {selectedCert.englishTitle}
                </div>
              )}
              <h4 className="font-serif text-xl text-[#0F3460]">
                {selectedCert.name} ({selectedCert.holder})
              </h4>
            </div>
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-[#EFF6FF] text-[#2563EB] px-3 py-1 text-xs font-medium">
                ID: {selectedCert.identifier}
              </span>
              <button
                type="button"
                onClick={() => setLightboxCertId(selectedCert.id)}
                className="inline-flex items-center gap-1.5 rounded-full text-xs font-semibold bg-[#0F3460] text-white px-4 py-1.5 hover:bg-[#2563EB] transition cursor-pointer"
              >
                <ZoomIn className="h-3.5 w-3.5" />
                {t.viewFull}
              </button>
            </div>
          </div>
          <p className="text-sm text-slate-600 mt-2">{selectedCert.scope}</p>
        </div>
      )}

      {showDetailedCards && (
        <div className="mt-8 space-y-5">
          {certifications.map((cert, index) => (
            <div
              key={`detail-${cert.id}`}
              className="bg-white rounded-3xl border border-[#EAE4D7] shadow-[0_6px_28px_rgba(15,52,96,0.04)] hover:border-[#93C5FD] transition grid grid-cols-1 lg:grid-cols-12 overflow-hidden"
            >
              <button
                type="button"
                onClick={() => {
                  setSelectedCertId(cert.id);
                  setLightboxCertId(cert.id);
                }}
                className="lg:col-span-3 p-5 bg-[#EFF6FF]/50 border-b lg:border-b-0 lg:border-r border-[#EAE4D7] flex items-center justify-center group cursor-pointer relative"
              >
                <img
                  src={cert.image}
                  alt={cert.name}
                  className="max-h-56 w-auto object-contain rounded-xl border border-[#EAE4D7] bg-white shadow-xs group-hover:scale-[1.02] transition"
                />
                <span className="absolute bottom-4 right-4 inline-flex items-center gap-1 rounded-full bg-[#0F3460]/90 text-white text-[10px] font-medium px-3 py-1 group-hover:bg-[#2563EB] transition">
                  <ZoomIn className="h-3 w-3" />
                  {t.zoomIn}
                </span>
              </button>

              <div className="lg:col-span-9 p-5 sm:p-8 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#2563EB]">
                      <span>0{index + 1}</span>
                      <span>·</span>
                      <span>{cert.englishTitle ?? cert.name}</span>
                    </span>
                    <span className="rounded-full bg-[#EFF6FF] text-[#0F3460] px-3 py-1 text-xs font-medium">
                      No. {cert.identifier}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl text-[#0F3460] mt-2">
                    {cert.name}
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed mt-2">
                    {cert.scope}
                  </p>

                  {cert.highlights && cert.highlights.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {cert.highlights.map((item) => (
                        <span
                          key={item}
                          className="inline-flex items-center gap-1.5 rounded-full text-xs bg-[#FBF9F5] border border-[#EAE4D7] px-3 py-1 text-slate-700"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 text-[#2563EB] shrink-0" />
                          {item}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="pt-4 border-t border-[#F0EAE0] grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-slate-600">
                  <div className="flex items-start gap-2">
                    <Building2 className="h-3.5 w-3.5 text-[#2563EB] mt-0.5 shrink-0" />
                    <div>
                      <div className="text-[10px] uppercase tracking-wider text-slate-400">
                        {t.holderIssuerLabel}
                      </div>
                      <div className="font-semibold text-[#0F3460]">
                        {cert.holder}
                      </div>
                      <div className="text-[11px] text-slate-500">
                        {cert.issuer}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    <Calendar className="h-3.5 w-3.5 text-[#2563EB] mt-0.5 shrink-0" />
                    <div>
                      <div className="text-[10px] uppercase tracking-wider text-slate-400">
                        {t.validityLabel}
                      </div>
                      {cert.initialDate && (
                        <div>
                          {t.initialPrefix} {cert.initialDate}
                        </div>
                      )}
                      {cert.issuedDate && (
                        <div>
                          {t.issuedPrefix} {cert.issuedDate}
                        </div>
                      )}
                      {cert.validUntil && (
                        <div className="font-semibold text-[#0F3460]">
                          {t.untilPrefix} {cert.validUntil}
                        </div>
                      )}
                      <div className="mt-1 inline-flex items-center rounded-full bg-[#EFF6FF] text-[#2563EB] px-2.5 py-0.5 text-[10px] font-semibold">
                        {RENEWAL_CERT_IDS.has(cert.id)
                          ? credExtra.renewalStatus
                          : credExtra.activeStatus}
                      </div>
                    </div>
                  </div>

                  {cert.address && (
                    <div className="flex items-start gap-2">
                      <MapPin className="h-3.5 w-3.5 text-[#2563EB] mt-0.5 shrink-0" />
                      <div>
                        <div className="text-[10px] uppercase tracking-wider text-slate-400">
                          {t.locationLabel}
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
          aria-label={lightboxCert.name}
          onClick={() => setLightboxCertId(null)}
          className="fixed inset-0 z-50 bg-[#0F3460]/80 backdrop-blur-sm flex items-center justify-center p-2.5 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative bg-white max-w-4xl w-full max-h-[92vh] flex flex-col rounded-3xl border border-[#DCE6F2] shadow-2xl overflow-hidden"
          >
            <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-[#EAE4D7] bg-[#FBF9F5]">
              <div className="min-w-0">
                <div className="text-xs font-medium text-[#2563EB]">
                  {lightboxCert.holder} · ID: {lightboxCert.identifier}
                </div>
                <h3 className="font-serif text-lg sm:text-xl text-[#0F3460] truncate">
                  {lightboxCert.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxCertId(null)}
                aria-label={t.closeAria}
                className="p-2 rounded-full border border-[#DCE6F2] bg-white text-[#0F3460] hover:bg-[#EFF6FF] transition cursor-pointer shrink-0"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative flex-1 overflow-auto bg-[#F4F7FB] flex items-center justify-center p-5">
              <img
                src={lightboxCert.image}
                alt={lightboxCert.name}
                className="max-h-[70vh] w-auto max-w-full object-contain rounded-xl shadow-sm bg-white"
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-4 px-4 sm:px-6 py-3.5 border-t border-[#EAE4D7] bg-white text-xs text-slate-600">
              <span className="truncate max-w-full">
                {t.issuedBy} <strong>{lightboxCert.issuer}</strong>
              </span>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    const idx = certifications.findIndex(
                      (c) => c.id === lightboxCert.id
                    );
                    const prev =
                      certifications[
                        (idx - 1 + certifications.length) %
                          certifications.length
                      ];
                    setSelectedCertId(prev.id);
                    setLightboxCertId(prev.id);
                  }}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-[#DCE6F2] hover:bg-[#EFF6FF] text-[#0F3460] font-medium cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                  {t.prevBtn}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const idx = certifications.findIndex(
                      (c) => c.id === lightboxCert.id
                    );
                    const next =
                      certifications[(idx + 1) % certifications.length];
                    setSelectedCertId(next.id);
                    setLightboxCertId(next.id);
                  }}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-[#DCE6F2] hover:bg-[#EFF6FF] text-[#0F3460] font-medium cursor-pointer"
                >
                  {t.nextBtn}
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
