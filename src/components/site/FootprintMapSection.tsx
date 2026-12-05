"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Factory, Globe2, MapPin } from "lucide-react";
import { PLANT_LOCATIONS } from "@/config/siteConfig";
import { useLanguage } from "@/i18n/LanguageContext";
import { EXTRA_FEATURE_TEXTS } from "@/i18n/extraFeatureTranslations";

export function FootprintMapSection() {
  const { locale } = useLanguage();
  const t = EXTRA_FEATURE_TEXTS[locale].footprint;

  const [mode, setMode] = useState<"plants" | "exports">("plants");
  const [selectedPlantId, setSelectedPlantId] = useState<string>(
    PLANT_LOCATIONS[0].id
  );
  const [selectedExportId, setSelectedExportId] = useState<string>(
    t.exportMarkets[0].id
  );

  const selectedPlant =
    PLANT_LOCATIONS.find((p) => p.id === selectedPlantId) ?? PLANT_LOCATIONS[0];
  const selectedExport =
    t.exportMarkets.find((e) => e.id === selectedExportId) ??
    t.exportMarkets[0];

  return (
    <section className="rounded-3xl bg-white border border-[#EAE4D7] shadow-[0_6px_28px_rgba(15,52,96,0.04)] p-5 sm:p-8 lg:p-10 space-y-6 sm:space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-[#F0EAE0]">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
            {t.tag}
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl text-[#0F3460] mt-1">
            {t.heading}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        <div className="inline-flex flex-wrap rounded-2xl sm:rounded-full bg-[#EFF6FF] p-1 border border-[#DCE6F2] shrink-0 self-start">
          <button
            type="button"
            onClick={() => setMode("plants")}
            className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
              mode === "plants"
                ? "bg-[#2563EB] text-white shadow-xs"
                : "text-[#0F3460] hover:text-[#2563EB]"
            }`}
          >
            <Factory className="h-3.5 w-3.5" />
            <span>{t.modePlants}</span>
          </button>
          <button
            type="button"
            onClick={() => setMode("exports")}
            className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
              mode === "exports"
                ? "bg-[#2563EB] text-white shadow-xs"
                : "text-[#0F3460] hover:text-[#2563EB]"
            }`}
          >
            <Globe2 className="h-3.5 w-3.5" />
            <span>{t.modeExports}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
        {/* Stylized Interactive SVG Network Canvas */}
        <div className="lg:col-span-7 rounded-2xl bg-gradient-to-br from-[#F5F9FF] to-[#EFF6FF] border border-[#DCE6F2] p-4 sm:p-5">
          {mode === "plants" ? (
            <svg
              viewBox="0 0 420 270"
              className="w-full h-auto select-none"
              role="img"
              aria-label={t.indonesiaHubLabel}
            >
              {/* Decorative Grid */}
              <defs>
                <pattern
                  id="aero-grid-plants"
                  width="24"
                  height="24"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 24 0 L 0 0 0 24"
                    fill="none"
                    stroke="#DCE6F2"
                    strokeWidth="0.6"
                  />
                </pattern>
              </defs>
              <rect width="420" height="270" rx="14" fill="url(#aero-grid-plants)" />

              {/* Simplified Archipelago & Java Industrial Corridor Silhouette */}
              <path
                d="M 40 72 Q 75 55 110 105 Q 130 138 145 162 L 128 170 Q 100 135 65 112 Z"
                fill="#DBEAFE"
                stroke="#93C5FD"
                strokeWidth="1.2"
              />
              <path
                d="M 152 170 Q 210 162 268 175 Q 312 184 345 196 Q 332 215 292 212 Q 230 206 160 192 Z"
                fill="#BFDBFE"
                stroke="#60A5FA"
                strokeWidth="1.5"
              />
              <path
                d="M 225 90 Q 270 72 308 98 Q 312 135 268 146 Q 225 138 225 90 Z"
                fill="#DBEAFE"
                stroke="#93C5FD"
                strokeWidth="1.2"
              />
              <path
                d="M 326 98 Q 368 85 385 115 Q 365 152 332 140 Z"
                fill="#DBEAFE"
                stroke="#93C5FD"
                strokeWidth="1.2"
              />

              {/* Supply Route Arc between Tangerang & East Java */}
              <path
                d="M 185 176 Q 226 142 266 186"
                fill="none"
                stroke="#2563EB"
                strokeWidth="1.75"
                strokeDasharray="4 4"
              />

              {/* Hub Label */}
              <text
                x="18"
                y="26"
                className="fill-[#2563EB] text-[10px] font-semibold uppercase tracking-wider"
              >
                {t.indonesiaHubLabel}
              </text>

              {/* 4 Plant Markers */}
              {PLANT_LOCATIONS.map((plant) => {
                const isActive = plant.id === selectedPlant.id;
                const labelY =
                  plant.id === "sidoarjo"
                    ? plant.mapCoords.y + 18
                    : plant.id === "pasuruan"
                    ? plant.mapCoords.y + 16
                    : plant.mapCoords.y - 12;
                const labelX =
                  plant.id === "pasuruan"
                    ? plant.mapCoords.x + 12
                    : plant.mapCoords.x;
                return (
                  <g
                    key={plant.id}
                    onClick={() => setSelectedPlantId(plant.id)}
                    className="cursor-pointer"
                  >
                    {isActive && (
                      <circle
                        cx={plant.mapCoords.x}
                        cy={plant.mapCoords.y}
                        r="14"
                        fill="#2563EB"
                        fillOpacity="0.18"
                      />
                    )}
                    <circle
                      cx={plant.mapCoords.x}
                      cy={plant.mapCoords.y}
                      r={isActive ? 7.5 : 5.5}
                      fill={isActive ? "#0F3460" : "#2563EB"}
                      stroke="#FFFFFF"
                      strokeWidth="2"
                    />
                    <text
                      x={labelX}
                      y={labelY}
                      textAnchor="middle"
                      className={`text-[10px] font-semibold ${
                        isActive ? "fill-[#0F3460]" : "fill-slate-600"
                      }`}
                    >
                      {plant.city}
                    </text>
                  </g>
                );
              })}
            </svg>
          ) : (
            <svg
              viewBox="0 0 420 270"
              className="w-full h-auto select-none"
              role="img"
              aria-label={t.exportHubLabel}
            >
              <defs>
                <pattern
                  id="aero-grid-exports"
                  width="24"
                  height="24"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 24 0 L 0 0 0 24"
                    fill="none"
                    stroke="#DCE6F2"
                    strokeWidth="0.6"
                  />
                </pattern>
              </defs>
              <rect width="420" height="270" rx="14" fill="url(#aero-grid-exports)" />

              {/* Origin: Indonesia / Surabaya */}
              {t.exportMarkets.map((market) => {
                const isActive = market.id === selectedExport.id;
                const origin = { x: 230, y: 178 };
                const midX = (origin.x + market.coords.x) / 2;
                const midY = Math.min(origin.y, market.coords.y) - 24;
                return (
                  <g key={`route-${market.id}`}>
                    <path
                      d={`M ${origin.x} ${origin.y} Q ${midX} ${midY} ${market.coords.x} ${market.coords.y}`}
                      fill="none"
                      stroke={isActive ? "#0F3460" : "#93C5FD"}
                      strokeWidth={isActive ? 2.2 : 1.2}
                      strokeDasharray={isActive ? undefined : "3 3"}
                    />
                  </g>
                );
              })}

              {/* Origin Node: Surabaya HQ */}
              <circle
                cx="230"
                cy="178"
                r="14"
                fill="#0F3460"
                fillOpacity="0.14"
              />
              <circle
                cx="230"
                cy="178"
                r="7"
                fill="#0F3460"
                stroke="#FFFFFF"
                strokeWidth="2"
              />
              <text
                x="230"
                y="198"
                textAnchor="middle"
                className="fill-[#0F3460] text-[10px] font-bold"
              >
                Indonesia HQ
              </text>

              <text
                x="18"
                y="26"
                className="fill-[#2563EB] text-[10px] font-semibold uppercase tracking-wider"
              >
                {t.exportHubLabel}
              </text>

              {/* 7 Export Country Nodes */}
              {t.exportMarkets.map((market) => {
                const isActive = market.id === selectedExport.id;
                return (
                  <g
                    key={market.id}
                    onClick={() => setSelectedExportId(market.id)}
                    className="cursor-pointer"
                  >
                    {isActive && (
                      <circle
                        cx={market.coords.x}
                        cy={market.coords.y}
                        r="13"
                        fill="#2563EB"
                        fillOpacity="0.2"
                      />
                    )}
                    <circle
                      cx={market.coords.x}
                      cy={market.coords.y}
                      r={isActive ? 7 : 5}
                      fill={isActive ? "#2563EB" : "#60A5FA"}
                      stroke="#FFFFFF"
                      strokeWidth="2"
                    />
                    <text
                      x={market.coords.x}
                      y={market.coords.y - 10}
                      textAnchor="middle"
                      className={`text-[9.5px] font-semibold ${
                        isActive ? "fill-[#0F3460]" : "fill-slate-600"
                      }`}
                    >
                      {market.name}
                    </text>
                  </g>
                );
              })}
            </svg>
          )}
        </div>

        {/* Interactive Details Panel */}
        <div className="lg:col-span-5 space-y-4">
          {mode === "plants" ? (
            <>
              <div className="flex flex-wrap gap-1.5">
                {PLANT_LOCATIONS.map((plant) => (
                  <button
                    key={plant.id}
                    type="button"
                    onClick={() => setSelectedPlantId(plant.id)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition cursor-pointer ${
                      plant.id === selectedPlant.id
                        ? "bg-[#0F3460] text-white shadow-xs"
                        : "bg-[#FBF9F5] border border-[#EAE4D7] text-slate-600 hover:border-[#93C5FD]"
                    }`}
                  >
                    {plant.city}
                  </button>
                ))}
              </div>

              <div className="rounded-2xl bg-[#FBF9F5] border border-[#EAE4D7] p-5 space-y-3">
                <div className="text-[11px] font-semibold text-[#2563EB]">
                  {selectedPlant.subtitle[locale]}
                </div>
                <h3 className="font-serif text-xl text-[#0F3460]">
                  {selectedPlant.title[locale]}
                </h3>
                <div className="flex items-start gap-2 text-xs text-slate-500">
                  <MapPin className="h-3.5 w-3.5 text-[#2563EB] shrink-0 mt-0.5" />
                  <span>{selectedPlant.address}</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {selectedPlant.focus[locale]}
                </p>
                <div className="text-[11px] font-medium text-[#0F3460] pt-1 border-t border-[#EAE4D7]">
                  {selectedPlant.entities}
                </div>
                <div className="pt-2 flex flex-wrap gap-2">
                  <Link
                    href={`/hubungi-kami?lokasi=${selectedPlant.id}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#0F3460] hover:bg-[#2563EB] text-white px-4 py-2 text-xs font-semibold transition"
                  >
                    <span>{t.viewOnMaps}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href="/lini-bisnis"
                    className="inline-flex items-center gap-1 rounded-full bg-white border border-[#DCE6F2] hover:border-[#2563EB] text-[#0F3460] px-4 py-2 text-xs font-medium transition"
                  >
                    {t.viewEntities}
                  </Link>
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="flex flex-wrap gap-1.5">
                {t.exportMarkets.map((market) => (
                  <button
                    key={market.id}
                    type="button"
                    onClick={() => setSelectedExportId(market.id)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition cursor-pointer ${
                      market.id === selectedExport.id
                        ? "bg-[#2563EB] text-white shadow-xs"
                        : "bg-[#FBF9F5] border border-[#EAE4D7] text-slate-600 hover:border-[#93C5FD]"
                    }`}
                  >
                    {market.name}
                  </button>
                ))}
              </div>

              <div className="rounded-2xl bg-[#FBF9F5] border border-[#EAE4D7] p-5 space-y-3">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[#2563EB]">
                  {selectedExport.region}
                </div>
                <h3 className="font-serif text-2xl text-[#0F3460]">
                  {selectedExport.name}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {selectedExport.focus}
                </p>
                <div className="pt-2">
                  <Link
                    href={`/hubungi-kami?produk=${encodeURIComponent(
                      `Export Inquiry (${selectedExport.name})`
                    )}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#0F3460] hover:bg-[#2563EB] text-white px-4 py-2 text-xs font-semibold transition"
                  >
                    <span>{t.requestExportQuote}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
