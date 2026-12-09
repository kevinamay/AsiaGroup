"use client";

import { ChevronDown, Layers, RotateCcw, ShieldCheck } from "lucide-react";
import type { GalleryProductCategory } from "@/data/asiaGroupData";
import type { ProductCompanyKey } from "@/data/entityScrapedProducts";
import type { Locale } from "@/i18n/LanguageContext";
import {
  COMPANY_CATALOG_CONFIGS,
  MATERIAL_FILTERS,
  PRODUCT_COMPANY_GROUPS,
  resolveNestedParentId,
  type CategoryFilter,
  type CompanyFilter,
  type StudioLocaleCopy,
} from "./productCatalogConfig";

interface BroadCategoryOption {
  key: "Semua" | GalleryProductCategory;
  label: string;
}

interface ProductFilterSidebarProps {
  locale: Locale;
  copy: StudioLocaleCopy;
  allMaterialsLabel: string;
  clearFiltersLabel: string;
  totalProductsCount: number;
  companyBaseCounts: Record<ProductCompanyKey, number>;
  broadCategoryCounts: Record<string, number>;
  broadCategories: BroadCategoryOption[];
  activeCompany: CompanyFilter;
  activeSubCategory: string;
  activeCategory: CategoryFilter;
  activeMaterial: string;
  hasActiveFilters: boolean;
  openMenus: Record<ProductCompanyKey, boolean>;
  expandedNestedParents: string[];
  onToggleMenu: (companyKey: ProductCompanyKey) => void;
  onToggleNestedParent: (parentId: string) => void;
  onSelectCompany: (company: CompanyFilter) => void;
  onSelectSubCategory: (companyKey: ProductCompanyKey, subCatId: string) => void;
  onSelectCategory: (cat: CategoryFilter) => void;
  onSelectMaterial: (mat: string) => void;
  onResetFilters: () => void;
}

export function ProductFilterSidebar({
  locale,
  copy,
  allMaterialsLabel,
  clearFiltersLabel,
  totalProductsCount,
  companyBaseCounts,
  broadCategoryCounts,
  broadCategories,
  activeCompany,
  activeSubCategory,
  activeCategory,
  activeMaterial,
  hasActiveFilters,
  openMenus,
  expandedNestedParents,
  onToggleMenu,
  onToggleNestedParent,
  onSelectCompany,
  onSelectSubCategory,
  onSelectCategory,
  onSelectMaterial,
  onResetFilters,
}: ProductFilterSidebarProps) {
  return (
    <div className="space-y-6">
      {/* 1. Primary Sub-Category: Company / Subsidiary */}
      <div>
        <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-slate-400 mb-2.5">
          {copy.companyHeading}
        </div>
        <div className="space-y-1">
          <button
            type="button"
            onClick={() => onSelectCompany("Semua")}
            className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-left text-xs transition cursor-pointer ${
              activeCompany === "Semua"
                ? "bg-[#0F3460] text-white font-semibold shadow-xs"
                : "text-slate-600 hover:bg-[#F3EFE6] hover:text-[#0F3460]"
            }`}
          >
            <span className="truncate">{copy.allCompanies}</span>
            <span
              className={`font-mono text-[10px] px-1.5 py-0.5 rounded-md ${
                activeCompany === "Semua"
                  ? "bg-white/15 text-white"
                  : "bg-[#F4F0E8] text-slate-500"
              }`}
            >
              {totalProductsCount}
            </span>
          </button>

          {PRODUCT_COMPANY_GROUPS.map((group) => {
            const count = companyBaseCounts[group.key] ?? 0;
            const active = activeCompany === group.key;
            return (
              <button
                key={group.key}
                type="button"
                onClick={() => onSelectCompany(group.key)}
                className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-left text-xs transition cursor-pointer ${
                  active
                    ? "bg-[#0F3460] text-white font-semibold shadow-xs"
                    : "text-slate-600 hover:bg-[#F3EFE6] hover:text-[#0F3460]"
                }`}
              >
                <span className="truncate">{group.shortLabel}</span>
                <span
                  className={`font-mono text-[10px] px-1.5 py-0.5 rounded-md shrink-0 ${
                    active
                      ? "bg-white/15 text-white"
                      : "bg-[#F4F0E8] text-slate-500"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Data-Driven Per-Company Category Accordions (all 6 entities) */}
      {COMPANY_CATALOG_CONFIGS.map((cfg) => {
        const isOpen = openMenus[cfg.companyKey];
        const isCompanyActive = activeCompany === cfg.companyKey;
        const companySub = isCompanyActive ? activeSubCategory : "Semua";
        const allActive = isCompanyActive && companySub === "Semua";
        const activeParentId = cfg.nestedChildren
          ? resolveNestedParentId(cfg, companySub)
          : null;

        return (
          <div key={cfg.companyKey} className="space-y-4">
            <div className="h-px bg-[#EAE4D7]" />
            <div>
              <button
                type="button"
                onClick={() => onToggleMenu(cfg.companyKey)}
                className="w-full flex items-center justify-between gap-2 text-[11px] font-mono uppercase tracking-[0.08em] text-slate-600 hover:text-[#0F3460] mb-2 cursor-pointer"
              >
                <span className="flex items-center gap-1.5 min-w-0">
                  <Layers className="h-3.5 w-3.5 text-[#2563EB] shrink-0" />
                  <span className="truncate font-semibold">
                    {copy[cfg.headingKey]}
                  </span>
                </span>
                <ChevronDown
                  className={`h-3.5 w-3.5 shrink-0 transition-transform ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {isOpen && (
                <div className="space-y-1">
                  <button
                    type="button"
                    onClick={() => onSelectSubCategory(cfg.companyKey, "Semua")}
                    className={`w-full flex items-center justify-between gap-2 px-3 py-1.5 rounded-xl text-left text-xs transition cursor-pointer ${
                      allActive
                        ? "bg-[#2563EB] text-white font-semibold shadow-sm"
                        : "text-slate-600 hover:bg-[#F3EFE6] hover:text-[#0F3460]"
                    }`}
                  >
                    <span className="truncate">{copy[cfg.allLabelKey]}</span>
                    <span
                      className={`font-mono text-[10px] px-1.5 py-0.5 rounded-md shrink-0 ${
                        allActive
                          ? "bg-white/20 text-white"
                          : "bg-[#F4F0E8] text-slate-500"
                      }`}
                    >
                      {companyBaseCounts[cfg.companyKey] ?? 0}
                    </span>
                  </button>

                  {cfg.nestedChildren
                    ? cfg.categories.map((parent) => {
                        const parentActive =
                          isCompanyActive && companySub === parent.id;
                        const branchActive = activeParentId === parent.id;
                        const expanded =
                          expandedNestedParents.includes(parent.id) ||
                          branchActive;
                        const children = cfg.nestedChildren!.filter(
                          (s) => s.parentId === parent.id
                        );

                        return (
                          <div key={parent.id} className="space-y-0.5">
                            <div className="flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => {
                                  onSelectSubCategory(
                                    cfg.companyKey,
                                    parent.id
                                  );
                                  if (!expandedNestedParents.includes(parent.id)) {
                                    onToggleNestedParent(parent.id);
                                  }
                                }}
                                className={`flex-1 min-w-0 flex items-center justify-between gap-1.5 px-3 py-1.5 rounded-xl text-left text-xs transition cursor-pointer ${
                                  parentActive
                                    ? "bg-[#2563EB] text-white font-semibold shadow-sm"
                                    : branchActive
                                      ? "bg-[#EFF6FF] text-[#0F3460] font-semibold"
                                      : "text-slate-700 hover:bg-[#F3EFE6] hover:text-[#0F3460]"
                                }`}
                              >
                                <span className="line-clamp-1">
                                  {parent.name[locale]}
                                </span>
                                <span
                                  className={`font-mono text-[10px] px-1.5 py-0.5 rounded-md shrink-0 ${
                                    parentActive
                                      ? "bg-white/20 text-white"
                                      : "bg-[#F4F0E8] text-slate-500"
                                  }`}
                                >
                                  {parent.count}
                                </span>
                              </button>
                              <button
                                type="button"
                                aria-label={`Toggle ${parent.name[locale]}`}
                                onClick={() => onToggleNestedParent(parent.id)}
                                className="p-1.5 rounded-lg text-slate-400 hover:text-[#0F3460] hover:bg-[#F3EFE6] cursor-pointer shrink-0"
                              >
                                <ChevronDown
                                  className={`h-3 w-3 transition-transform ${
                                    expanded ? "rotate-180" : ""
                                  }`}
                                />
                              </button>
                            </div>

                            {expanded && (
                              <div className="pl-3 ml-2 border-l border-[#EAE4D7] space-y-0.5 py-0.5">
                                {children.map((sub) => {
                                  const subActive =
                                    isCompanyActive && companySub === sub.id;
                                  return (
                                    <button
                                      key={sub.id}
                                      type="button"
                                      onClick={() =>
                                        onSelectSubCategory(
                                          cfg.companyKey,
                                          sub.id
                                        )
                                      }
                                      className={`w-full flex items-center justify-between gap-2 px-2.5 py-1 rounded-lg text-left text-[11px] transition cursor-pointer ${
                                        subActive
                                          ? "bg-[#2563EB] text-white font-semibold shadow-xs"
                                          : "text-slate-600 hover:bg-[#F3EFE6] hover:text-[#0F3460]"
                                      }`}
                                    >
                                      <span className="line-clamp-1">
                                        {sub.name[locale]}
                                      </span>
                                      <span
                                        className={`font-mono text-[9.5px] px-1.5 py-0.5 rounded shrink-0 ${
                                          subActive
                                            ? "bg-white/20 text-white"
                                            : "bg-[#F4F0E8] text-slate-500"
                                        }`}
                                      >
                                        {sub.count}
                                      </span>
                                    </button>
                                  );
                                })}
                              </div>
                            )}
                          </div>
                        );
                      })
                    : cfg.categories.map((cat) => {
                        const active =
                          isCompanyActive && companySub === cat.id;
                        return (
                          <button
                            key={cat.id}
                            type="button"
                            onClick={() =>
                              onSelectSubCategory(cfg.companyKey, cat.id)
                            }
                            className={`w-full flex items-center justify-between gap-2 px-3 py-1.5 rounded-xl text-left text-xs transition cursor-pointer ${
                              active
                                ? "bg-[#2563EB] text-white font-semibold shadow-sm"
                                : "text-slate-600 hover:bg-[#F3EFE6] hover:text-[#0F3460]"
                            }`}
                          >
                            <span className="line-clamp-1">
                              {cat.name[locale]}
                            </span>
                            <span
                              className={`font-mono text-[10px] px-1.5 py-0.5 rounded-md shrink-0 ${
                                active
                                  ? "bg-white/20 text-white"
                                  : "bg-[#F4F0E8] text-slate-500"
                              }`}
                            >
                              {cat.count}
                            </span>
                          </button>
                        );
                      })}
                </div>
              )}
            </div>
          </div>
        );
      })}

      <div className="h-px bg-[#EAE4D7]" />

      {/* 3. Broad Product Category Filter */}
      <div>
        <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-slate-400 mb-2.5">
          {copy.categoryHeading}
        </div>
        <div className="space-y-1">
          {broadCategories.map((cat) => {
            const count = broadCategoryCounts[cat.key] ?? 0;
            const active = activeCategory === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                onClick={() => onSelectCategory(cat.key)}
                className={`w-full flex items-center justify-between gap-2 px-3 py-1.5 rounded-xl text-left text-xs transition cursor-pointer ${
                  active
                    ? "bg-[#EFF6FF] text-[#2563EB] font-semibold border border-[#BFDBFE]"
                    : "text-slate-600 hover:bg-[#F3EFE6] hover:text-[#0F3460]"
                }`}
              >
                <span className="truncate">{cat.label}</span>
                <span
                  className={`font-mono text-[10px] px-1.5 py-0.5 rounded-md shrink-0 ${
                    active
                      ? "bg-[#2563EB] text-white"
                      : "bg-[#F4F0E8] text-slate-500"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="h-px bg-[#EAE4D7]" />

      {/* 4. Material / Type Filter */}
      <div>
        <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-slate-400 mb-2.5">
          {copy.materialHeading}
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          {MATERIAL_FILTERS.map((mat) => {
            const active = activeMaterial === mat;
            const label =
              mat === "Semua"
                ? allMaterialsLabel
                : mat === "Mesin"
                  ? copy.machineLabel
                  : mat;
            return (
              <button
                key={mat}
                type="button"
                onClick={() => onSelectMaterial(mat)}
                className={`px-2.5 py-1.5 rounded-xl text-xs font-medium border transition cursor-pointer ${
                  active
                    ? "bg-[#2563EB] text-white border-[#2563EB]"
                    : "bg-white border-[#EAE4D7] text-slate-600 hover:border-[#93C5FD]"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {hasActiveFilters && (
        <button
          type="button"
          onClick={onResetFilters}
          className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-[#DCE6F2] bg-[#FBF9F5] text-xs font-semibold text-[#0F3460] hover:border-[#2563EB] hover:text-[#2563EB] transition cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>{clearFiltersLabel}</span>
        </button>
      )}

      {/* Trust Note */}
      <div className="rounded-2xl bg-[#FBF9F5] border border-[#EAE4D7] p-4 space-y-1.5">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-[#0F3460]">
          <ShieldCheck className="h-4 w-4 text-[#2563EB] shrink-0" />
          <span>{copy.trustTitle}</span>
        </div>
        <p className="text-[11px] text-slate-600 leading-relaxed">
          {copy.trustBody}
        </p>
      </div>
    </div>
  );
}
