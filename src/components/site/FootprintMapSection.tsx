"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Factory, Globe2, MapPin, Navigation } from "lucide-react";
import { PLANT_LOCATIONS } from "@/config/siteConfig";
import { useLanguage } from "@/i18n/LanguageContext";
import { EXTRA_FEATURE_TEXTS } from "@/i18n/extraFeatureTranslations";

type LonLat = [number, number];

const WORLD_POLYGONS: LonLat[][] = [
  // North & Central America
  [
    [-168, 65], [-162, 71], [-135, 70], [-125, 71], [-95, 74], [-78, 72],
    [-62, 66], [-55, 52], [-66, 44], [-75, 35], [-81, 25], [-83, 30],
    [-90, 29], [-97, 26], [-96, 19], [-88, 21], [-84, 11], [-78, 8],
    [-84, 9], [-92, 15], [-105, 20], [-112, 28], [-117, 32], [-124, 42],
    [-125, 49], [-138, 58], [-152, 60], [-166, 55],
  ],
  // Greenland
  [[-54, 60], [-42, 60], [-20, 70], [-18, 81], [-48, 83], [-68, 77], [-54, 68]],
  // South America
  [
    [-78, 10], [-72, 12], [-62, 10], [-50, 1], [-35, -6], [-38, -14],
    [-41, -22], [-52, -33], [-62, -40], [-67, -54], [-73, -53], [-75, -42],
    [-71, -30], [-70, -18], [-81, -5], [-79, 4],
  ],
  // Europe & Scandinavia
  [
    [-10, 36], [-9, 43], [-2, 44], [-5, 48], [2, 51], [8, 54], [6, 58],
    [5, 62], [18, 70], [28, 71], [32, 68], [24, 60], [20, 55], [14, 54],
    [24, 48], [29, 46], [28, 41], [22, 38], [16, 38], [12, 44], [6, 43],
    [0, 39], [-5, 36],
  ],
  // UK & Ireland
  [[-9, 51], [-6, 58], [1.5, 53], [-2, 50]],
  // Africa
  [
    [-17, 15], [-13, 28], [-6, 36], [10, 37], [12, 33], [32, 31], [34, 27],
    [43, 12], [51, 12], [48, 4], [40, -6], [40, -18], [34, -26], [28, -33],
    [18, -35], [14, -22], [12, -12], [9, 4], [3, 6], [-8, 4], [-15, 11],
  ],
  // Madagascar
  [[44, -25], [47, -25], [50, -14], [47, -13]],
  // Asia Mainland
  [
    [28, 41], [36, 36], [35, 30], [43, 13], [58, 22], [52, 25], [56, 27],
    [62, 25], [68, 24], [73, 18], [77, 8], [82, 16], [88, 22], [92, 20],
    [98, 14], [100, 8], [103, 1.5], [104.5, 3], [103, 10], [109, 13],
    [108, 21], [115, 22], [121, 25], [122, 31], [120, 38], [126, 35],
    [129, 37], [132, 43], [141, 53], [142, 60], [162, 60], [178, 66],
    [160, 71], [128, 73], [102, 77], [72, 73], [60, 70], [56, 56], [46, 45],
    [38, 44],
  ],
  // Japan
  [[130, 32], [135, 34], [141, 38], [145, 44], [140, 42], [136, 37]],
  // Philippines
  [[120, 18], [123, 18], [126, 7], [122, 7], [120, 13]],
  // Sumatra
  [[95, 5.5], [99, 3], [104, -2], [106, -6], [104, -5], [98, 0]],
  // Java
  [[105.5, -6], [114.5, -7.5], [114.3, -8.6], [105.8, -7.2]],
  // Kalimantan
  [[109, 1], [117, 6], [118, 1], [116, -3.5], [111, -3]],
  // Sulawesi
  [[119, 1.5], [125, 1.5], [123, -4.5], [119, -5.5]],
  // Papua
  [[131, -1], [141, -2.5], [150, -10], [142, -9], [136, -5], [132, -3.5]],
  // Australia
  [
    [114, -22], [122, -17], [131, -12], [136, -12], [142, -11], [149, -20],
    [153, -28], [150, -37], [141, -38], [132, -32], [122, -34], [115, -34],
    [113, -26],
  ],
  // New Zealand
  [[167, -46], [172, -43], [178, -37], [174, -36], [166, -45]],
  // Antarctica Ribbon
  [
    [-165, -69], [-115, -72], [-65, -65], [-45, -72], [10, -70], [68, -68],
    [135, -67], [172, -72], [175, -76], [-170, -76],
  ],
];

const JAVA_CORRIDOR_POLYGONS: LonLat[][] = [
  // Southern Sumatra Tip
  [[104.2, -4.5], [105.9, -5.8], [105.6, -6.0], [104.5, -5.8], [104.2, -5.3]],
  // Java Island
  [
    [105.3, -6.4], [106.1, -6.0], [107.0, -6.0], [108.4, -6.4], [109.2, -6.8],
    [110.4, -6.9], [111.0, -6.4], [112.4, -6.9], [113.0, -7.3], [113.7, -7.7],
    [114.4, -7.8], [114.6, -8.6], [113.6, -8.5], [112.2, -8.3], [110.7, -8.2],
    [109.1, -7.8], [107.4, -7.5], [106.2, -7.1], [105.4, -6.8],
  ],
  // Madura
  [[112.7, -7.05], [114.0, -6.95], [114.1, -7.22], [112.75, -7.2]],
  // Bali
  [[114.45, -8.1], [115.6, -8.35], [115.4, -8.8], [114.5, -8.4]],
];

function pointInPolygon(lon: number, lat: number, poly: LonLat[]): boolean {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i];
    const [xj, yj] = poly[j];
    const intersect =
      yi > lat !== yj > lat &&
      lon < ((xj - xi) * (lat - yi)) / (yj - yi + 1e-9) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

interface Bounds {
  minLon: number;
  maxLon: number;
  minLat: number;
  maxLat: number;
}

const WORLD_BOUNDS: Bounds = {
  minLon: -170,
  maxLon: 180,
  minLat: -78,
  maxLat: 82,
};

const JAVA_BOUNDS: Bounds = {
  minLon: 104.5,
  maxLon: 115.8,
  minLat: -9.5,
  maxLat: -5.2,
};

function projectToSvg(lon: number, lat: number, b: Bounds): [number, number] {
  const x = ((lon - b.minLon) / (b.maxLon - b.minLon)) * 800;
  const y = ((b.maxLat - lat) / (b.maxLat - b.minLat)) * 400;
  return [Number(x.toFixed(1)), Number(y.toFixed(1))];
}

function buildDotMatrix(
  polygons: LonLat[][],
  b: Bounds,
  cols: number,
  rows: number
): [number, number][] {
  const dots: [number, number][] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const lon = b.minLon + ((c + 0.5) / cols) * (b.maxLon - b.minLon);
      const lat = b.maxLat - ((r + 0.5) / rows) * (b.maxLat - b.minLat);
      if (polygons.some((poly) => pointInPolygon(lon, lat, poly))) {
        dots.push(projectToSvg(lon, lat, b));
      }
    }
  }
  return dots;
}

const WORLD_DOTS = buildDotMatrix(WORLD_POLYGONS, WORLD_BOUNDS, 94, 48);
const JAVA_DOTS = buildDotMatrix(JAVA_CORRIDOR_POLYGONS, JAVA_BOUNDS, 78, 38);

const EXPORT_NODE_GEO: Record<string, LonLat> = {
  "afrika-selatan": [24.0, -29.0],
  india: [79.0, 21.0],
  vietnam: [108.0, 14.5],
  malaysia: [102.0, 4.2],
  singapura: [103.85, 1.3],
  filipina: [122.0, 12.8],
  australia: [134.0, -25.5],
};

const PLANT_NODE_GEO: Record<string, LonLat> = {
  tangerang: [106.56, -6.2],
  surabaya: [112.75, -7.25],
  sidoarjo: [112.55, -7.56],
  pasuruan: [113.05, -7.68],
};

const SURABAYA_WORLD_POS = projectToSvg(112.75, -7.25, WORLD_BOUNDS);

export function FootprintMapSection() {
  const { locale } = useLanguage();
  const t = EXTRA_FEATURE_TEXTS[locale].footprint;

  const [mode, setMode] = useState<"exports" | "plants">("exports");
  const [selectedPlantId, setSelectedPlantId] = useState<string>(
    PLANT_LOCATIONS[0].id
  );
  // "hq" represents Surabaya (HQ & Pabrik) on the Global map, matching user reference
  const [selectedGlobalNodeId, setSelectedGlobalNodeId] =
    useState<string>("hq");

  const selectedPlant =
    PLANT_LOCATIONS.find((p) => p.id === selectedPlantId) ?? PLANT_LOCATIONS[0];

  const isGlobalHqSelected = selectedGlobalNodeId === "hq";
  const selectedExport =
    t.exportMarkets.find((e) => e.id === selectedGlobalNodeId) ??
    t.exportMarkets[0];

  const hqGlobalLabel =
    locale === "zh"
      ? "泗水 (总部与工厂)"
      : locale === "en"
      ? "Surabaya (HQ & Plant)"
      : "Surabaya (HQ & Pabrik)";

  const footerLeftLabel =
    mode === "exports"
      ? locale === "zh"
        ? "活跃国际出口物流网络"
        : locale === "en"
        ? "Active Export Logistics Network"
        : "Jaringan Logistik Ekspor Aktif"
      : locale === "zh"
      ? "印度尼西亚 4 大制造基地"
      : locale === "en"
      ? "4 Indonesian Production Hubs"
      : "4 Fasilitas Produksi Aktif";

  const footerRightLabel =
    mode === "exports"
      ? locale === "zh"
        ? "全球供应链"
        : locale === "en"
        ? "Global Supply Chain"
        : "Rantai Pasok Global"
      : locale === "zh"
      ? "东爪哇与西爪哇走廊"
      : locale === "en"
      ? "East & West Java Corridor"
      : "Koridor Jawa Timur & Jawa Barat";

  const surabayaPlant = PLANT_LOCATIONS[0];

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
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-7 items-stretch">
        {/* Clean White Minimalist Dotted-Matrix Map Card */}
        <div className="lg:col-span-7 rounded-3xl bg-[#FCFDFE] border border-[#E5ECF6] shadow-[0_10px_34px_rgba(15,52,96,0.05)] p-4 sm:p-6 flex flex-col justify-between gap-3">
          {mode === "exports" ? (
            <div className="relative w-full aspect-[2/1]">
              <svg
                viewBox="0 0 800 400"
                className="w-full h-full select-none"
                role="img"
                aria-label={t.exportHubLabel}
              >
                {/* Crisp Dotted World Map */}
                {WORLD_DOTS.map(([cx, cy], idx) => (
                  <circle
                    key={`wd-${idx}`}
                    cx={cx}
                    cy={cy}
                    r="2.05"
                    fill="#8E9FB4"
                    fillOpacity="0.85"
                  />
                ))}

                {/* Subtle Arc to Active Export Destination */}
                {!isGlobalHqSelected &&
                  EXPORT_NODE_GEO[selectedExport.id] &&
                  (() => {
                    const [tx, ty] = projectToSvg(
                      EXPORT_NODE_GEO[selectedExport.id][0],
                      EXPORT_NODE_GEO[selectedExport.id][1],
                      WORLD_BOUNDS
                    );
                    const [ox, oy] = SURABAYA_WORLD_POS;
                    const midX = (ox + tx) / 2;
                    const midY = Math.min(oy, ty) - 42;
                    return (
                      <path
                        d={`M ${ox} ${oy} Q ${midX} ${midY} ${tx} ${ty}`}
                        fill="none"
                        stroke="#2563EB"
                        strokeOpacity="0.45"
                        strokeWidth="1.75"
                        strokeDasharray="4 4"
                      />
                    );
                  })()}
              </svg>

              {/* HQ Node: Surabaya (HQ & Pabrik) */}
              {(() => {
                const [x, y] = SURABAYA_WORLD_POS;
                const leftPct = (x / 800) * 100;
                const topPct = (y / 400) * 100;
                return (
                  <div
                    style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
                  >
                    {isGlobalHqSelected && (
                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 whitespace-nowrap rounded-full bg-[#2563EB] text-white px-3.5 py-1 text-[11px] font-semibold shadow-[0_8px_20px_rgba(37,99,235,0.35)] flex items-center gap-1.5 pointer-events-none">
                        <span className="h-1.5 w-1.5 rounded-full bg-white" />
                        <span>{hqGlobalLabel}</span>
                      </div>
                    )}
                    <button
                      type="button"
                      onClick={() => setSelectedGlobalNodeId("hq")}
                      aria-label={hqGlobalLabel}
                      className="relative flex items-center justify-center cursor-pointer group"
                    >
                      <span
                        className={`rounded-full transition-all flex items-center justify-center ${
                          isGlobalHqSelected
                            ? "h-8 w-8 bg-[#60A5FA]/35"
                            : "h-6 w-6 bg-[#6366F1]/25 group-hover:bg-[#60A5FA]/40"
                        }`}
                      >
                        <span
                          className={`rounded-full border-2 border-white shadow-sm ${
                            isGlobalHqSelected
                              ? "h-4 w-4 bg-[#2563EB]"
                              : "h-3 w-3 bg-[#6366F1]"
                          }`}
                        />
                      </span>
                    </button>
                  </div>
                );
              })()}

              {/* 7 Export Destination Nodes */}
              {t.exportMarkets.map((market) => {
                const lonLat = EXPORT_NODE_GEO[market.id] ?? [105, 0];
                const [x, y] = projectToSvg(lonLat[0], lonLat[1], WORLD_BOUNDS);
                const leftPct = (x / 800) * 100;
                const topPct = (y / 400) * 100;
                const active = selectedGlobalNodeId === market.id;

                return (
                  <div
                    key={market.id}
                    style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 ${
                      active ? "z-20" : "z-10"
                    }`}
                  >
                    {active && (
                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 whitespace-nowrap rounded-full bg-[#2563EB] text-white px-3.5 py-1 text-[11px] font-semibold shadow-[0_8px_20px_rgba(37,99,235,0.35)] flex items-center gap-1.5 pointer-events-none">
                        <span className="h-1.5 w-1.5 rounded-full bg-white" />
                        <span>{market.name}</span>
                      </div>
                    )}
                    <button
                      type="button"
                      onClick={() => setSelectedGlobalNodeId(market.id)}
                      aria-label={market.name}
                      className="relative flex items-center justify-center cursor-pointer group"
                    >
                      <span
                        className={`rounded-full transition-all flex items-center justify-center ${
                          active
                            ? "h-8 w-8 bg-[#60A5FA]/35"
                            : "h-6 w-6 bg-[#6366F1]/25 group-hover:bg-[#60A5FA]/40"
                        }`}
                      >
                        <span
                          className={`rounded-full border-2 border-white shadow-sm ${
                            active
                              ? "h-4 w-4 bg-[#2563EB]"
                              : "h-3 w-3 bg-[#6366F1]"
                          }`}
                        />
                      </span>
                    </button>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="relative w-full aspect-[2/1]">
              <svg
                viewBox="0 0 800 400"
                className="w-full h-full select-none"
                role="img"
                aria-label={t.indonesiaHubLabel}
              >
                {/* Crisp Dotted Java & Bali Industrial Corridor */}
                {JAVA_DOTS.map(([cx, cy], idx) => (
                  <circle
                    key={`jd-${idx}`}
                    cx={cx}
                    cy={cy}
                    r="2.4"
                    fill="#8E9FB4"
                    fillOpacity="0.85"
                  />
                ))}

                {/* Subtle Corridor Route Arc Tangerang <-> Surabaya */}
                {(() => {
                  const [x1, y1] = projectToSvg(
                    PLANT_NODE_GEO.tangerang[0],
                    PLANT_NODE_GEO.tangerang[1],
                    JAVA_BOUNDS
                  );
                  const [x2, y2] = projectToSvg(
                    PLANT_NODE_GEO.surabaya[0],
                    PLANT_NODE_GEO.surabaya[1],
                    JAVA_BOUNDS
                  );
                  return (
                    <path
                      d={`M ${x1} ${y1} Q ${(x1 + x2) / 2} ${
                        Math.min(y1, y2) - 56
                      } ${x2} ${y2}`}
                      fill="none"
                      stroke="#2563EB"
                      strokeOpacity="0.35"
                      strokeWidth="1.75"
                      strokeDasharray="4 4"
                    />
                  );
                })()}
              </svg>

              {/* 4 Indonesian Plant Nodes (Java Corridor) */}
              {PLANT_LOCATIONS.map((plant) => {
                const lonLat = PLANT_NODE_GEO[plant.id] ?? [112.75, -7.25];
                const [x, y] = projectToSvg(lonLat[0], lonLat[1], JAVA_BOUNDS);
                const leftPct = (x / 800) * 100;
                const topPct = (y / 400) * 100;
                const active = selectedPlant.id === plant.id;

                return (
                  <div
                    key={plant.id}
                    style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 ${
                      active ? "z-20" : "z-10"
                    }`}
                  >
                    {active && (
                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 whitespace-nowrap rounded-full bg-[#2563EB] text-white px-3.5 py-1 text-[11px] font-semibold shadow-[0_8px_20px_rgba(37,99,235,0.35)] flex items-center gap-1.5 pointer-events-none">
                        <span className="h-1.5 w-1.5 rounded-full bg-white" />
                        <span>{plant.city}</span>
                      </div>
                    )}
                    <button
                      type="button"
                      onClick={() => setSelectedPlantId(plant.id)}
                      aria-label={plant.city}
                      className="relative flex items-center justify-center cursor-pointer group"
                    >
                      <span
                        className={`rounded-full transition-all flex items-center justify-center ${
                          active
                            ? "h-8 w-8 bg-[#60A5FA]/35"
                            : "h-6 w-6 bg-[#6366F1]/25 group-hover:bg-[#60A5FA]/40"
                        }`}
                      >
                        <span
                          className={`rounded-full border-2 border-white shadow-sm ${
                            active
                              ? "h-4 w-4 bg-[#2563EB]"
                              : "h-3 w-3 bg-[#6366F1]"
                          }`}
                        />
                      </span>
                    </button>
                  </div>
                );
              })}
            </div>
          )}

          {/* Minimalist Map Card Footer Strip (mirrors reference) */}
          <div className="pt-2 border-t border-[#EFF4FA] flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400">
            <span className="inline-flex items-center gap-1.5 text-slate-500 font-medium">
              <Navigation className="h-3.5 w-3.5 text-[#2563EB]" />
              <span>{footerLeftLabel}</span>
            </span>
            <span>{footerRightLabel}</span>
          </div>
        </div>

        {/* Interactive Details Panel */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
          {mode === "exports" ? (
            <>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setSelectedGlobalNodeId("hq")}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer border ${
                    isGlobalHqSelected
                      ? "bg-[#2563EB] text-white border-[#2563EB] shadow-xs"
                      : "bg-[#FBF9F5] border-[#EAE4D7] text-[#0F3460] hover:border-[#93C5FD]"
                  }`}
                >
                  {hqGlobalLabel}
                </button>
                {t.exportMarkets.map((market) => (
                  <button
                    key={market.id}
                    type="button"
                    onClick={() => setSelectedGlobalNodeId(market.id)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition cursor-pointer border ${
                      market.id === selectedGlobalNodeId
                        ? "bg-[#2563EB] text-white border-[#2563EB] shadow-xs"
                        : "bg-[#FBF9F5] border-[#EAE4D7] text-[#0F3460] hover:border-[#93C5FD]"
                    }`}
                  >
                    {market.name}
                  </button>
                ))}
              </div>

              {isGlobalHqSelected ? (
                <div className="flex-1 rounded-3xl bg-[#FBF9F5] border border-[#EAE4D7] p-5 sm:p-6 flex flex-col justify-between gap-4">
                  <div className="space-y-3">
                    <div className="inline-flex rounded-full bg-[#EFF6FF] text-[#2563EB] px-3 py-1 text-[11px] font-semibold">
                      {surabayaPlant.subtitle[locale]}
                    </div>
                    <h3 className="font-serif text-xl sm:text-2xl text-[#0F3460]">
                      {surabayaPlant.title[locale]}
                    </h3>
                    <div className="flex items-start gap-2 text-xs text-slate-500">
                      <MapPin className="h-3.5 w-3.5 text-[#2563EB] shrink-0 mt-0.5" />
                      <span>{surabayaPlant.address}</span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {surabayaPlant.focus[locale]}
                    </p>
                    <div className="text-[11px] font-semibold text-[#0F3460] pt-2 border-t border-[#EAE4D7]">
                      {surabayaPlant.entities}
                    </div>
                  </div>

                  <div className="pt-2 flex flex-wrap gap-2">
                    <Link
                      href="/hubungi-kami?lokasi=surabaya"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#0F3460] hover:bg-[#2563EB] text-white px-4 py-2 text-xs font-semibold transition"
                    >
                      <span>{t.viewOnMaps}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => setMode("plants")}
                      className="inline-flex items-center gap-1 rounded-full bg-white border border-[#DCE6F2] hover:border-[#2563EB] text-[#0F3460] px-4 py-2 text-xs font-medium transition cursor-pointer"
                    >
                      {t.modePlants}
                    </button>
                  </div>
                </div>
              ) : (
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
              )}
            </>
          ) : (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-2">
                {PLANT_LOCATIONS.map((plant, idx) => (
                  <button
                    key={plant.id}
                    type="button"
                    onClick={() => setSelectedPlantId(plant.id)}
                    className={`flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-2xl text-xs font-semibold transition cursor-pointer border ${
                      plant.id === selectedPlant.id
                        ? "bg-[#2563EB] text-white border-[#2563EB] shadow-sm"
                        : "bg-[#FBF9F5] border-[#EAE4D7] text-[#0F3460] hover:border-[#93C5FD]"
                    }`}
                  >
                    <span className="truncate">{plant.city}</span>
                    <span
                      className={`font-mono text-[10px] ${
                        plant.id === selectedPlant.id
                          ? "text-white/80"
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
          )}
        </div>
      </div>
    </section>
  );
}
