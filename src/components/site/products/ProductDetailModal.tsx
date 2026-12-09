"use client";

import { createPortal } from "react-dom";
import Link from "next/link";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Globe,
  Layers,
  MessageCircle,
  X,
} from "lucide-react";
import { buildWhatsAppUrl } from "@/config/siteConfig";
import type { GalleryProductItem } from "@/data/asiaGroupData";
import type { ProductCompanyGroupMeta } from "@/data/entityScrapedProducts";
import type { Locale } from "@/i18n/LanguageContext";
import { useLightboxKeyboard } from "@/hooks/useLightboxKeyboard";
import {
  buildProductOrderWaMessage,
  type ProductDisplayMeta,
  type StudioLocaleCopy,
} from "./productCatalogConfig";

interface ProductDetailModalProps {
  product: GalleryProductItem & { categoryLabel: string };
  meta: ProductDisplayMeta;
  companyGroup: ProductCompanyGroupMeta;
  copy: StudioLocaleCopy;
  locale: Locale;
  index: number;
  total: number;
  closeAriaPrefix: string;
  prevBtn: string;
  nextBtn: string;
  requestQuoteBtn: string;
  whatsappBtn: string;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

const keepUnitInline = (val: string) =>
  val.replace(/\s+(MM|mm|CM|cm|KG|kg|GR|gr|ML|ml|L)\b/g, "\u00A0$1");

export function ProductDetailModal({
  product,
  meta,
  companyGroup,
  copy,
  locale,
  index,
  total,
  closeAriaPrefix,
  prevBtn,
  nextBtn,
  requestQuoteBtn,
  whatsappBtn,
  onClose,
  onPrev,
  onNext,
}: ProductDetailModalProps) {
  useLightboxKeyboard({
    isOpen: true,
    onClose,
    onPrev,
    onNext,
  });

  const isMachineOrResin =
    product.material === "Mesin" ||
    product.category === "Biji Plastik (Virgin Resin)";
  const keepDimSingleLine =
    !isMachineOrResin &&
    Boolean(product.dimensions) &&
    (product.dimensions?.length ?? 0) <= 34;
  const keepWeightSingleLine =
    !isMachineOrResin &&
    Boolean(product.weight) &&
    (product.weight?.length ?? 0) <= 20;

  if (typeof document === "undefined") return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-transparent flex items-center justify-center p-2.5 sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl max-h-[92dvh] sm:max-h-[90dvh] bg-white rounded-2xl sm:rounded-3xl shadow-[0_24px_70px_rgba(15,52,96,0.22)] flex flex-col border border-[#DCE6F2] overflow-hidden"
      >
        <div className="px-4 sm:px-6 py-3.5 sm:py-4 border-b border-[#EAE4D7] bg-[#FBF9F5] flex items-center justify-between gap-3 sm:gap-4 shrink-0">
          <div className="min-w-0">
            <div className="flex items-center gap-2 font-mono text-[11px] text-[#2563EB]">
              <span>{meta.sku}</span>
              <span>·</span>
              <span>
                {product.material === "Mesin"
                  ? copy.machineLabel
                  : product.material}
              </span>
            </div>
            <h2 className="font-serif text-lg sm:text-2xl text-[#0F3460] mt-0.5 truncate">
              {product.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={`${closeAriaPrefix} ${product.name}`}
            className="p-2 rounded-full border border-[#DCE6F2] bg-white hover:bg-[#EFF6FF] text-[#0F3460] transition cursor-pointer shrink-0"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-0 rounded-2xl bg-[#F5F2EB] border border-[#EAE4D7] p-3.5 sm:p-4 flex items-center justify-center min-h-[200px] sm:min-h-[280px]">
              <img
                src={product.image}
                alt={product.name}
                className="max-h-[240px] sm:max-h-[320px] w-auto max-w-full object-contain rounded-xl shadow-xs bg-white p-1"
              />
            </div>

            <div className="lg:col-span-7 space-y-5">
              <div className="space-y-2">
                <div className="text-[11px] font-mono uppercase tracking-widest text-slate-400">
                  {copy.descHeading}
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {product.description}
                </p>
              </div>

              {(product.dimensions || product.weight || product.staticLoad) && (
                <div
                  className={
                    isMachineOrResin
                      ? "grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs"
                      : "flex flex-wrap sm:flex-nowrap items-stretch gap-2.5 text-xs"
                  }
                >
                  {product.dimensions && (
                    <div
                      style={
                        isMachineOrResin ? undefined : { flex: "1.35 1 0%" }
                      }
                      className={`${
                        isMachineOrResin
                          ? ""
                          : keepDimSingleLine
                            ? "sm:min-w-fit min-w-[140px]"
                            : "min-w-0"
                      } rounded-xl bg-[#EFF6FF]/60 border border-[#DBEAFE] px-3 py-2.5`}
                    >
                      <div className="text-[10px] font-mono uppercase text-[#2563EB] whitespace-nowrap">
                        {product.material === "Mesin"
                          ? copy.specMachineSpec1
                          : product.category === "Biji Plastik (Virgin Resin)"
                            ? copy.specResinApp
                            : copy.specDimensions}
                      </div>
                      <div
                        className={`font-semibold text-[#0F3460] mt-1 font-mono text-[11px] break-words ${
                          keepDimSingleLine ? "sm:whitespace-nowrap" : ""
                        }`}
                      >
                        {keepUnitInline(product.dimensions)}
                      </div>
                    </div>
                  )}
                  {product.weight && (
                    <div
                      style={
                        isMachineOrResin ? undefined : { flex: "0.85 1 0%" }
                      }
                      className={`${
                        isMachineOrResin
                          ? ""
                          : keepWeightSingleLine
                            ? "sm:min-w-fit min-w-[96px]"
                            : "min-w-0"
                      } rounded-xl bg-[#EFF6FF]/60 border border-[#DBEAFE] px-3 py-2.5`}
                    >
                      <div className="text-[10px] font-mono uppercase text-[#2563EB] whitespace-nowrap">
                        {product.material === "Mesin"
                          ? copy.specMachineSpec2
                          : product.category === "Biji Plastik (Virgin Resin)"
                            ? copy.specResinGrade
                            : copy.specWeight}
                      </div>
                      <div
                        className={`font-semibold text-[#0F3460] mt-1 font-mono text-[11px] break-words ${
                          keepWeightSingleLine ? "sm:whitespace-nowrap" : ""
                        }`}
                      >
                        {keepUnitInline(product.weight)}
                      </div>
                    </div>
                  )}
                  {product.staticLoad && (
                    <div
                      style={isMachineOrResin ? undefined : { flex: "1 1 0%" }}
                      className={`${
                        isMachineOrResin ? "" : "sm:min-w-fit min-w-[105px]"
                      } rounded-xl bg-[#EFF6FF]/60 border border-[#DBEAFE] px-3 py-2.5`}
                    >
                      <div className="text-[10px] font-mono uppercase text-[#2563EB] whitespace-nowrap">
                        {copy.specStaticLoad}
                      </div>
                      <div className="font-semibold text-[#0F3460] mt-1 font-mono text-[11px] break-words sm:whitespace-nowrap">
                        {keepUnitInline(product.staticLoad)}
                      </div>
                    </div>
                  )}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 text-xs">
                <div className="rounded-xl bg-[#FBF9F5] border border-[#EAE4D7] p-3">
                  <div className="text-[10px] font-mono uppercase text-slate-400">
                    {meta.spec1Label}
                  </div>
                  <div className="font-semibold text-[#0F3460] mt-1">
                    {meta.spec1Val}
                  </div>
                </div>
                <div className="rounded-xl bg-[#FBF9F5] border border-[#EAE4D7] p-3">
                  <div className="text-[10px] font-mono uppercase text-slate-400">
                    {meta.spec2Label}
                  </div>
                  <div className="font-semibold text-[#0F3460] mt-1">
                    {meta.spec2Val}
                  </div>
                </div>
                <div className="rounded-xl bg-[#FBF9F5] border border-[#EAE4D7] p-3">
                  <div className="text-[10px] font-mono uppercase text-slate-400">
                    {meta.spec3Label}
                  </div>
                  <div className="font-semibold text-[#0F3460] mt-1">
                    {meta.spec3Val}
                  </div>
                </div>
                <div className="rounded-xl bg-[#FBF9F5] border border-[#EAE4D7] p-3">
                  <div className="text-[10px] font-mono uppercase text-slate-400">
                    {meta.spec4Label}
                  </div>
                  <div className="font-semibold text-[#0F3460] mt-1">
                    {meta.spec4Val}
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-[11px] font-mono uppercase tracking-widest text-slate-400 flex items-center gap-1.5">
                  <Layers className="h-3.5 w-3.5 text-[#2563EB]" />
                  {copy.standardsHeading}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {meta.compliance.map((badge) => (
                    <span
                      key={badge}
                      className="px-2.5 py-1 rounded-lg bg-[#EFF6FF] border border-[#DBEAFE] text-[#0F3460] text-[11px] font-medium"
                    >
                      {badge}
                    </span>
                  ))}
                </div>
              </div>

              {product.sourceUrl && (
                <a
                  href={product.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] hover:underline"
                >
                  <Globe className="h-3.5 w-3.5" />
                  <span>
                    {copy.viewOnSourceBtn} ({companyGroup.websiteLabel})
                  </span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="px-4 sm:px-6 py-3 sm:py-4 border-t border-[#EAE4D7] bg-[#FBF9F5] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 sm:gap-3 shrink-0">
          <div className="flex flex-wrap items-center justify-between sm:justify-start gap-2 sm:gap-3 text-xs">
            <span className="font-mono text-[11px] sm:text-xs text-slate-500">
              {copy.itemLabel} {index + 1} / {total}
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={onPrev}
                className="inline-flex items-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-lg border border-[#DCE6F2] bg-white text-[#0F3460] hover:bg-[#EFF6FF] cursor-pointer text-[11px] sm:text-xs"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                {prevBtn}
              </button>
              <button
                type="button"
                onClick={onNext}
                className="inline-flex items-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-lg border border-[#DCE6F2] bg-white text-[#0F3460] hover:bg-[#EFF6FF] cursor-pointer text-[11px] sm:text-xs"
              >
                {nextBtn}
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:flex sm:items-center gap-2 sm:gap-2.5">
            <Link
              href={`/hubungi-kami?produk=${encodeURIComponent(
                product.name
              )}&divisi=${encodeURIComponent(companyGroup.rfqDivision)}`}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0F3460] hover:bg-[#2563EB] text-white px-3 sm:px-4 py-2.5 text-[11px] sm:text-xs font-semibold transition text-center"
            >
              <span className="truncate">{requestQuoteBtn}</span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
            </Link>
            <a
              href={buildWhatsAppUrl(
                buildProductOrderWaMessage(product, meta.sku, copy, locale)
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#128C7E] hover:bg-[#0F766E] text-white px-3 sm:px-4 py-2.5 text-[11px] sm:text-xs font-semibold transition text-center"
            >
              <MessageCircle className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">{whatsappBtn}</span>
            </a>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
