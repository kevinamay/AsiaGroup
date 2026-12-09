"use client";

import { Building2, MessageCircle } from "lucide-react";
import type { GalleryProductItem } from "@/data/asiaGroupData";
import { ScrollReveal } from "../ScrollReveal";
import {
  getMaterialBadgeStyle,
  type ProductDisplayMeta,
} from "./productCatalogConfig";

interface ProductCardProps {
  prod: GalleryProductItem & { categoryLabel: string };
  index: number;
  meta: ProductDisplayMeta;
  waHref: string;
  machineLabel: string;
  orderNowBtn: string;
  onOpenDetail: (id: string) => void;
}

export function ProductCard({
  prod,
  index,
  meta,
  waHref,
  machineLabel,
  orderNowBtn,
  onOpenDetail,
}: ProductCardProps) {
  const isContain = prod.imageFit === "contain";

  return (
    <ScrollReveal
      variant="zoom-in"
      delayMs={(index % 3) * 65}
      threshold={0.04}
      className="h-full"
    >
      <article
        role="button"
        tabIndex={0}
        aria-label={prod.name}
        onClick={() => onOpenDetail(prod.id)}
        onKeyDown={(e) => {
          if (e.target !== e.currentTarget) return;
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onOpenDetail(prod.id);
          }
        }}
        className="h-full group rounded-2xl bg-white border border-[#EAE4D7] hover:border-[#93C5FD] hover:shadow-[0_12px_32px_rgba(15,52,96,0.08)] focus-visible:outline-2 focus-visible:outline-[#2563EB] focus-visible:outline-offset-2 transition-all duration-300 overflow-hidden flex flex-col justify-between cursor-pointer"
      >
        <div>
          <div
            className={`relative aspect-[4/3] overflow-hidden border-b border-[#F0EAE0] flex items-center justify-center ${
              isContain ? "bg-white p-3.5" : "bg-[#F5F2EB]"
            }`}
          >
            <img
              src={prod.image}
              alt={prod.name}
              loading="lazy"
              className={
                isContain
                  ? "max-h-full max-w-full object-contain group-hover:scale-105 transition duration-500"
                  : "w-full h-full object-cover object-center group-hover:scale-105 transition duration-500"
              }
            />
            <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2 pointer-events-none">
              <span className="font-mono text-[10px] font-semibold px-2 py-0.5 rounded-md bg-[#0F3460]/90 text-white backdrop-blur-xs">
                {meta.sku}
              </span>
              <span
                className={`text-[10px] font-semibold px-2 py-0.5 rounded-md border backdrop-blur-xs ${getMaterialBadgeStyle(
                  prod.material
                )}`}
              >
                {prod.material === "Mesin" ? machineLabel : prod.material}
              </span>
            </div>
          </div>

          <div className="p-4 space-y-2">
            <div className="text-[10px] font-semibold uppercase tracking-wider text-[#2563EB] truncate">
              {prod.subCategoryLabel ?? prod.categoryLabel}
            </div>
            <h3 className="font-serif text-[17px] leading-snug text-[#0F3460] group-hover:text-[#2563EB] transition">
              {prod.name}
            </h3>
            {(prod.dimensions || prod.weight) && (
              <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                {prod.dimensions && (
                  <span className="inline-flex items-center px-1.5 py-0.5 rounded bg-[#F5F2EB] text-[10px] font-mono text-slate-600 truncate max-w-full">
                    {prod.dimensions}
                  </span>
                )}
                {prod.weight && (
                  <span className="inline-flex items-center px-1.5 py-0.5 rounded bg-[#EFF6FF] text-[10px] font-mono text-[#0F3460] font-semibold">
                    {prod.weight}
                  </span>
                )}
              </div>
            )}
            <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
              {prod.description}
            </p>
          </div>
        </div>

        <div className="px-4 py-3 border-t border-[#F2ECE1] bg-[#FCFBF8] flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-[11px] text-slate-500 truncate">
            <Building2 className="h-3 w-3 text-slate-400 shrink-0" />
            <span className="truncate">{prod.entity}</span>
          </span>

          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-semibold bg-[#128C7E] hover:bg-[#0F766E] text-white shadow-xs transition shrink-0"
          >
            <MessageCircle className="h-3.5 w-3.5 shrink-0" />
            <span>{orderNowBtn}</span>
          </a>
        </div>
      </article>
    </ScrollReveal>
  );
}
