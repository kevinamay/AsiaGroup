"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Compass,
  Factory,
  Globe2,
  MapPin,
} from "lucide-react";
import { PLANT_LOCATIONS } from "@/config/siteConfig";
import { useLanguage } from "@/i18n/LanguageContext";
import { EXTRA_FEATURE_TEXTS } from "@/i18n/extraFeatureTranslations";

const EXPORT_PLOT_COORDS: Record<
  string,
  { x: number; y: number; labelPos: "top" | "bottom" | "left" | "right" }
> = {
  "afrika-selatan": { x: 102, y: 368, labelPos: "top" },
  india: { x: 298, y: 142, labelPos: "top" },
  vietnam: { x: 472, y: 146, labelPos: "top" },
  malaysia: { x: 448, y: 222, labelPos: "left" },
  singapura: { x: 476, y: 258, labelPos: "right" },
  filipina: { x: 582, y: 158, labelPos: "right" },
  australia: { x: 658, y: 382, labelPos: "bottom" },
};

const INDONESIA_HQ_EXPORT = { x: 526, y: 312 };

const EAST_JAVA_IDS = new Set(["surabaya", "sidoarjo", "pasuruan"]);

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

  const eastJavaPlants = PLANT_LOCATIONS.filter((p) =>
    EAST_JAVA_IDS.has(p.id)
  );
  const isEastJavaSelected = EAST_JAVA_IDS.has(selectedPlant.id);

  const eastJavaClusterTitle =
    locale === "zh"
      ? "东爪哇核心工业集群"
      : locale === "en"
      ? "East Java Industrial Cluster"
      : "Klaster Industri Jawa Timur";

  const westJavaLabel =
    locale === "zh" ? "西爪哇 · 唐格朗" : "Tangerang · Jabar";

  const eastJavaBadgeLabel =
    locale === "zh" ? "东爪哇 · 3 基地" : "Jawa Timur (3 Lokasi)";

  return (
    <section className="rounded-3xl bg-white border border-[#EAE4D7] shadow-[0_6px_28px_rgba(15,52,96,0.04)] p-5 sm:p-8 lg:p-10 space-y-6 sm:space-y-8">
      {/* Header + Mode Switcher */}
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
                ? "bg-[#0F3460] text-white shadow-xs"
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

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-7 items-stretch">
        {/* Executive Deep-Navy Cartographic Viewport */}
        <div className="lg:col-span-7 relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#0A1E3A] via-[#0F3460] to-[#164278] border border-[#1E4B85] shadow-[0_18px_48px_rgba(15,52,96,0.18)] flex flex-col justify-between p-4 sm:p-5">
          {/* Subtle Blueprint Dot Matrix Overlay */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "radial-gradient(circle, #93C5FD 1px, transparent 1px)",
              backgroundSize: "22px 22px",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#3B82F6]/20 blur-3xl"
          />

          {/* Top Canvas Bar */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 pb-2">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-md border border-white/15 px-3 py-1 text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-[#BFDBFE]">
              <Compass className="h-3.5 w-3.5 text-[#60A5FA]" />
              <span>
                {mode === "plants" ? t.indonesiaHubLabel : t.exportHubLabel}
              </span>
            </div>
            <span className="text-[11px] font-mono text-[#93C5FD]/90">
              {mode === "plants" ? "04 HUBS · IDN" : "07 EXPORT NATIONS"}
            </span>
          </div>

          {mode === "plants" ? (
            <div className="relative z-10 space-y-3">
              {/* Detailed Archipelago SVG Map (Tangerang + East Java Cluster) */}
              <div className="relative w-full">
                <svg
                  viewBox="0 0 800 420"
                  className="w-full h-auto select-none"
                  role="img"
                  aria-label={t.indonesiaHubLabel}
                >
                  <defs>
                    <linearGradient
                      id="islandGrad"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="100%"
                    >
                      <stop offset="0%" stopColor="#1E4B85" stopOpacity="0.92" />
                      <stop
                        offset="100%"
                        stopColor="#2563EB"
                        stopOpacity="0.45"
                      />
                    </linearGradient>
                    <filter
                      id="nodeGlow"
                      x="-50%"
                      y="-50%"
                      width="200%"
                      height="200%"
                    >
                      <feGaussianBlur stdDeviation="4" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>

                  {/* Latitude / Longitude Subtle Hairlines */}
                  <line
                    x1="0"
                    y1="140"
                    x2="800"
                    y2="140"
                    stroke="#60A5FA"
                    strokeOpacity="0.12"
                    strokeDasharray="4 6"
                  />
                  <line
                    x1="0"
                    y1="280"
                    x2="800"
                    y2="280"
                    stroke="#60A5FA"
                    strokeOpacity="0.12"
                    strokeDasharray="4 6"
                  />
                  <line
                    x1="260"
                    y1="0"
                    x2="260"
                    y2="420"
                    stroke="#60A5FA"
                    strokeOpacity="0.12"
                    strokeDasharray="4 6"
                  />
                  <line
                    x1="540"
                    y1="0"
                    x2="540"
                    y2="420"
                    stroke="#60A5FA"
                    strokeOpacity="0.12"
                    strokeDasharray="4 6"
                  />

                  {/* Authentic Indonesian Archipelago Silhouettes */}
                  {/* Sumatra */}
                  <path
                    d="M 28 32 L 56 46 L 94 94 L 128 124 L 146 158 L 182 184 L 204 222 L 194 252 L 174 258 L 152 232 L 124 202 L 96 158 L 62 114 L 34 68 Z"
                    fill="url(#islandGrad)"
                    stroke="#60A5FA"
                    strokeOpacity="0.55"
                    strokeWidth="1.2"
                  />
                  {/* Bangka & Belitung */}
                  <path
                    d="M 186 196 L 200 198 L 204 214 L 188 214 Z"
                    fill="url(#islandGrad)"
                    stroke="#60A5FA"
                    strokeOpacity="0.45"
                    strokeWidth="1"
                  />
                  {/* Java (Highlight Corridor) */}
                  <path
                    d="M 196 268 L 228 265 L 268 272 L 308 275 L 348 286 L 366 296 L 360 307 L 314 304 L 262 296 L 214 287 L 194 278 Z"
                    fill="#1D4ED8"
                    fillOpacity="0.55"
                    stroke="#93C5FD"
                    strokeWidth="1.6"
                  />
                  {/* Madura */}
                  <path
                    d="M 326 271 L 354 273 L 352 279 L 326 277 Z"
                    fill="url(#islandGrad)"
                    stroke="#93C5FD"
                    strokeWidth="1"
                  />
                  {/* Kalimantan */}
                  <path
                    d="M 252 132 L 288 102 L 326 68 L 368 54 L 398 76 L 414 114 L 396 146 L 392 184 L 372 214 L 342 224 L 296 222 L 268 206 L 252 178 Z"
                    fill="url(#islandGrad)"
                    stroke="#60A5FA"
                    strokeOpacity="0.55"
                    strokeWidth="1.2"
                  />
                  {/* Sulawesi (K-shape) */}
                  <path
                    d="M 454 128 L 512 118 L 542 128 L 538 142 L 486 146 L 478 164 L 526 174 L 520 192 L 476 186 L 482 214 L 500 250 L 484 256 L 464 224 L 452 232 L 450 262 L 434 258 L 436 206 L 444 166 Z"
                    fill="url(#islandGrad)"
                    stroke="#60A5FA"
                    strokeOpacity="0.55"
                    strokeWidth="1.2"
                  />
                  {/* Bali & Nusa Tenggara Chain */}
                  <path
                    d="M 372 297 L 388 298 L 386 307 L 371 306 Z M 394 299 L 410 300 L 408 308 L 393 307 Z M 416 299 L 448 301 L 444 310 L 415 307 Z M 456 300 L 494 297 L 492 306 L 456 308 Z M 436 322 L 460 326 L 455 334 L 434 330 Z M 498 318 L 542 306 L 540 318 L 496 328 Z"
                    fill="url(#islandGrad)"
                    stroke="#60A5FA"
                    strokeOpacity="0.5"
                    strokeWidth="1"
                  />
                  {/* Maluku / Halmahera & Seram */}
                  <path
                    d="M 564 124 L 590 128 L 584 152 L 592 168 L 574 176 L 566 154 Z M 560 206 L 610 208 L 606 222 L 558 218 Z"
                    fill="url(#islandGrad)"
                    stroke="#60A5FA"
                    strokeOpacity="0.5"
                    strokeWidth="1"
                  />
                  {/* Papua */}
                  <path
                    d="M 618 162 L 656 152 L 664 184 L 718 192 L 774 206 L 774 294 L 728 294 L 694 258 L 664 236 L 636 218 L 628 192 Z"
                    fill="url(#islandGrad)"
                    stroke="#60A5FA"
                    strokeOpacity="0.55"
                    strokeWidth="1.2"
                  />

                  {/* Connecting Inter-Java Logistics Arc: Tangerang <-> East Java */}
                  <path
                    d="M 218 272 Q 272 228 326 284"
                    fill="none"
                    stroke="#38BDF8"
                    strokeWidth="2"
                    strokeDasharray="5 5"
                  />

                  {/* Node 1: Tangerang Hub (West Java) */}
                  <g
                    onClick={() => setSelectedPlantId("tangerang")}
                    className="cursor-pointer"
                    filter="url(#nodeGlow)"
                  >
                    {selectedPlant.id === "tangerang" && (
                      <circle
                        cx="218"
                        cy="272"
                        r="18"
                        fill="#38BDF8"
                        fillOpacity="0.24"
                      />
                    )}
                    <circle
                      cx="218"
                      cy="272"
                      r={selectedPlant.id === "tangerang" ? 8 : 6}
                      fill={
                        selectedPlant.id === "tangerang" ? "#38BDF8" : "#60A5FA"
                      }
                      stroke="#FFFFFF"
                      strokeWidth="2.2"
                    />
                  </g>

                  {/* Node 2: East Java Industrial Cluster (Surabaya / Sidoarjo / Pasuruan) */}
                  <g
                    onClick={() => {
                      if (!isEastJavaSelected) setSelectedPlantId("surabaya");
                    }}
                    className="cursor-pointer"
                    filter="url(#nodeGlow)"
                  >
                    {isEastJavaSelected && (
                      <circle
                        cx="326"
                        cy="284"
                        r="20"
                        fill="#38BDF8"
                        fillOpacity="0.25"
                      />
                    )}
                    <circle
                      cx="326"
                      cy="284"
                      r={isEastJavaSelected ? 9 : 7}
                      fill={isEastJavaSelected ? "#38BDF8" : "#60A5FA"}
                      stroke="#FFFFFF"
                      strokeWidth="2.4"
                    />
                  </g>

                  {/* Clean Pill Tag: Tangerang (Positioned Left of Pin) */}
                  <g
                    onClick={() => setSelectedPlantId("tangerang")}
                    className="cursor-pointer"
                  >
                    <rect
                      x="88"
                      y="236"
                      width="116"
                      height="24"
                      rx="12"
                      fill={
                        selectedPlant.id === "tangerang"
                          ? "#FFFFFF"
                          : "rgba(15, 52, 96, 0.85)"
                      }
                      stroke={
                        selectedPlant.id === "tangerang" ? "#38BDF8" : "#60A5FA"
                      }
                      strokeOpacity="0.7"
                    />
                    <text
                      x="146"
                      y="251.5"
                      textAnchor="middle"
                      className={`text-[10.5px] font-semibold ${
                        selectedPlant.id === "tangerang"
                          ? "fill-[#0F3460]"
                          : "fill-white"
                      }`}
                    >
                      {westJavaLabel}
                    </text>
                  </g>

                  {/* Clean Pill Tag: East Java Hub (Positioned Right-Above Pin) */}
                  <g
                    onClick={() => {
                      if (!isEastJavaSelected) setSelectedPlantId("surabaya");
                    }}
                    className="cursor-pointer"
                  >
                    <rect
                      x="342"
                      y="246"
                      width="136"
                      height="24"
                      rx="12"
                      fill={
                        isEastJavaSelected
                          ? "#FFFFFF"
                          : "rgba(15, 52, 96, 0.85)"
                      }
                      stroke={isEastJavaSelected ? "#38BDF8" : "#60A5FA"}
                      strokeOpacity="0.7"
                    />
                    <text
                      x="410"
                      y="261.5"
                      textAnchor="middle"
                      className={`text-[10.5px] font-semibold ${
                        isEastJavaSelected ? "fill-[#0F3460]" : "fill-white"
                      }`}
                    >
                      {eastJavaBadgeLabel}
                    </text>
                  </g>
                </svg>
              </div>

              {/* Zero-Overlap East Java Interactive Corridor Zoom Bar */}
              <div className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 p-3 sm:p-3.5 space-y-2.5">
                <div className="flex items-center justify-between gap-2 text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-[#BFDBFE]">
                  <span className="inline-flex items-center gap-1.5">
                    <Building2 className="h-3.5 w-3.5 text-[#38BDF8]" />
                    {eastJavaClusterTitle}
                  </span>
                  <span className="font-mono text-[#93C5FD]">SIER · 15 Ha</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {eastJavaPlants.map((plant) => {
                    const active = plant.id === selectedPlant.id;
                    return (
                      <button
                        key={plant.id}
                        type="button"
                        onClick={() => setSelectedPlantId(plant.id)}
                        className={`text-left rounded-xl px-3 py-2 border transition cursor-pointer ${
                          active
                            ? "bg-white text-[#0F3460] border-white shadow-sm"
                            : "bg-white/5 hover:bg-white/12 text-white border-white/15"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1.5">
                          <span className="text-xs font-semibold">
                            {plant.city}
                          </span>
                          <span
                            className={`h-2 w-2 rounded-full ${
                              active ? "bg-[#2563EB]" : "bg-[#60A5FA]"
                            }`}
                          />
                        </div>
                        <div
                          className={`text-[10px] truncate mt-0.5 ${
                            active ? "text-slate-500" : "text-slate-300"
                          }`}
                        >
                          {plant.entities.split(" · ")[0]}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : (
            <div className="relative z-10 w-full py-2">
              <svg
                viewBox="0 0 800 440"
                className="w-full h-auto select-none"
                role="img"
                aria-label={t.exportHubLabel}
              >
                <defs>
                  <linearGradient
                    id="continentGrad"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#1E4B85" stopOpacity="0.88" />
                    <stop
                      offset="100%"
                      stopColor="#2563EB"
                      stopOpacity="0.35"
                    />
                  </linearGradient>
                </defs>

                {/* Stylized World Region Silhouettes: Southern Africa, India, SE Asia, Australia */}
                {/* Southern & East Africa + Madagascar */}
                <path
                  d="M 18 190 L 96 196 L 154 242 L 158 294 L 128 368 L 96 392 L 66 364 L 36 286 L 14 234 Z M 162 328 L 176 322 L 170 362 L 156 360 Z"
                  fill="url(#continentGrad)"
                  stroke="#60A5FA"
                  strokeOpacity="0.45"
                  strokeWidth="1.2"
                />
                {/* Indian Subcontinent & South Asia */}
                <path
                  d="M 228 62 L 326 60 L 348 106 L 304 176 L 284 178 L 260 116 L 228 96 Z"
                  fill="url(#continentGrad)"
                  stroke="#60A5FA"
                  strokeOpacity="0.45"
                  strokeWidth="1.2"
                />
                {/* Mainland SE Asia (Indochina + Malay Peninsula) */}
                <path
                  d="M 380 48 L 510 52 L 502 124 L 478 168 L 456 178 L 444 198 L 462 238 L 452 252 L 430 220 L 420 176 L 392 142 L 380 96 Z"
                  fill="url(#continentGrad)"
                  stroke="#60A5FA"
                  strokeOpacity="0.45"
                  strokeWidth="1.2"
                />
                {/* Philippines */}
                <path
                  d="M 566 132 L 584 136 L 580 162 L 594 186 L 574 192 L 564 166 Z"
                  fill="url(#continentGrad)"
                  stroke="#60A5FA"
                  strokeOpacity="0.5"
                  strokeWidth="1"
                />
                {/* Indonesian Archipelago (Origin Anchor) */}
                <path
                  d="M 412 246 L 460 286 L 450 296 L 404 258 Z M 462 296 L 548 308 L 544 320 L 460 308 Z M 496 254 L 538 242 L 546 276 L 502 282 Z M 566 252 L 596 250 L 588 286 L 564 282 Z"
                  fill="#1D4ED8"
                  fillOpacity="0.65"
                  stroke="#93C5FD"
                  strokeWidth="1.3"
                />
                {/* Australia */}
                <path
                  d="M 562 362 L 626 336 L 672 346 L 702 332 L 738 368 L 728 414 L 682 426 L 634 408 L 572 414 L 548 388 Z"
                  fill="url(#continentGrad)"
                  stroke="#60A5FA"
                  strokeOpacity="0.5"
                  strokeWidth="1.2"
                />

                {/* Export Shipping & Trade Routes from Indonesia HQ */}
                {t.exportMarkets.map((market) => {
                  const pt = EXPORT_PLOT_COORDS[market.id] ?? {
                    x: market.coords.x * 1.9,
                    y: market.coords.y * 1.5,
                    labelPos: "top" as const,
                  };
                  const isActive = market.id === selectedExport.id;
                  const midX = (INDONESIA_HQ_EXPORT.x + pt.x) / 2;
                  const midY = Math.min(INDONESIA_HQ_EXPORT.y, pt.y) - 36;
                  return (
                    <path
                      key={`arc-${market.id}`}
                      d={`M ${INDONESIA_HQ_EXPORT.x} ${INDONESIA_HQ_EXPORT.y} Q ${midX} ${midY} ${pt.x} ${pt.y}`}
                      fill="none"
                      stroke={isActive ? "#38BDF8" : "#60A5FA"}
                      strokeOpacity={isActive ? 0.95 : 0.35}
                      strokeWidth={isActive ? 2.4 : 1.3}
                      strokeDasharray={isActive ? undefined : "4 5"}
                    />
                  );
                })}

                {/* Origin Node: Indonesia HQ */}
                <circle
                  cx={INDONESIA_HQ_EXPORT.x}
                  cy={INDONESIA_HQ_EXPORT.y}
                  r="16"
                  fill="#38BDF8"
                  fillOpacity="0.22"
                />
                <circle
                  cx={INDONESIA_HQ_EXPORT.x}
                  cy={INDONESIA_HQ_EXPORT.y}
                  r="7"
                  fill="#FFFFFF"
                  stroke="#38BDF8"
                  strokeWidth="3"
                />
                <rect
                  x={INDONESIA_HQ_EXPORT.x - 48}
                  y={INDONESIA_HQ_EXPORT.y + 14}
                  width="96"
                  height="21"
                  rx="10.5"
                  fill="rgba(255,255,255,0.95)"
                />
                <text
                  x={INDONESIA_HQ_EXPORT.x}
                  y={INDONESIA_HQ_EXPORT.y + 28}
                  textAnchor="middle"
                  className="fill-[#0F3460] text-[10px] font-bold"
                >
                  Indonesia HQ
                </text>

                {/* 7 Export Destination Nodes with Non-Overlapping Label Pills */}
                {t.exportMarkets.map((market) => {
                  const pt = EXPORT_PLOT_COORDS[market.id] ?? {
                    x: market.coords.x * 1.9,
                    y: market.coords.y * 1.5,
                    labelPos: "top" as const,
                  };
                  const isActive = market.id === selectedExport.id;

                  let pillX = pt.x - 52;
                  let pillY = pt.y - 34;
                  if (pt.labelPos === "bottom") {
                    pillX = pt.x - 52;
                    pillY = pt.y + 14;
                  } else if (pt.labelPos === "left") {
                    pillX = pt.x - 116;
                    pillY = pt.y - 11;
                  } else if (pt.labelPos === "right") {
                    pillX = pt.x + 12;
                    pillY = pt.y - 11;
                  }

                  return (
                    <g
                      key={market.id}
                      onClick={() => setSelectedExportId(market.id)}
                      className="cursor-pointer"
                    >
                      {isActive && (
                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          r="16"
                          fill="#38BDF8"
                          fillOpacity="0.28"
                        />
                      )}
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r={isActive ? 7.5 : 5.5}
                        fill={isActive ? "#38BDF8" : "#93C5FD"}
                        stroke="#FFFFFF"
                        strokeWidth="2"
                      />
                      <rect
                        x={pillX}
                        y={pillY}
                        width="104"
                        height="22"
                        rx="11"
                        fill={
                          isActive ? "#FFFFFF" : "rgba(15, 52, 96, 0.88)"
                        }
                        stroke={isActive ? "#38BDF8" : "#60A5FA"}
                        strokeOpacity={isActive ? 1 : 0.6}
                      />
                      <text
                        x={pillX + 52}
                        y={pillY + 14.5}
                        textAnchor="middle"
                        className={`text-[10.5px] font-semibold ${
                          isActive ? "fill-[#0F3460]" : "fill-white"
                        }`}
                      >
                        {market.name}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          )}
        </div>

        {/* Interactive Details Panel */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
          {mode === "plants" ? (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-2">
                {PLANT_LOCATIONS.map((plant, idx) => (
                  <button
                    key={plant.id}
                    type="button"
                    onClick={() => setSelectedPlantId(plant.id)}
                    className={`flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-2xl text-xs font-semibold transition cursor-pointer border ${
                      plant.id === selectedPlant.id
                        ? "bg-[#0F3460] text-white border-[#0F3460] shadow-sm"
                        : "bg-[#FBF9F5] border-[#EAE4D7] text-[#0F3460] hover:border-[#93C5FD]"
                    }`}
                  >
                    <span className="truncate">{plant.city}</span>
                    <span
                      className={`font-mono text-[10px] ${
                        plant.id === selectedPlant.id
                          ? "text-[#93C5FD]"
                          : "text-slate-400"
                      }`}
                    >
                      0{idx + 1}
                    </span>
                  </button>
                ))}
              </div>

              <div className="flex-1 rounded-3xl bg-[#FBF9F5] border border-[#EAE4D7] p-5 sm:p-6 flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <div className="inline-flex rounded-full bg-[#EFF6FF] text-[#2563EB] px-3 py-1 text-[11px] font-semibold">
                    {selectedPlant.subtitle[locale]}
                  </div>
                  <h3 className="font-serif text-xl sm:text-2xl text-[#0F3460]">
                    {selectedPlant.title[locale]}
                  </h3>
                  <div className="flex items-start gap-2 text-xs text-slate-500">
                    <MapPin className="h-3.5 w-3.5 text-[#2563EB] shrink-0 mt-0.5" />
                    <span>{selectedPlant.address}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {selectedPlant.focus[locale]}
                  </p>
                  <div className="text-[11px] font-semibold text-[#0F3460] pt-2 border-t border-[#EAE4D7]">
                    {selectedPlant.entities}
                  </div>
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
                    className={`px-3.5 py-2 rounded-full text-xs font-semibold transition cursor-pointer border ${
                      market.id === selectedExport.id
                        ? "bg-[#2563EB] text-white border-[#2563EB] shadow-xs"
                        : "bg-[#FBF9F5] border-[#EAE4D7] text-[#0F3460] hover:border-[#93C5FD]"
                    }`}
                  >
                    {market.name}
                  </button>
                ))}
              </div>

              <div className="flex-1 rounded-3xl bg-[#FBF9F5] border border-[#EAE4D7] p-5 sm:p-6 flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <div className="inline-flex rounded-full bg-[#EFF6FF] text-[#2563EB] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider">
                    {selectedExport.region}
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#0F3460]">
                    {selectedExport.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {selectedExport.focus}
                  </p>
                </div>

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
