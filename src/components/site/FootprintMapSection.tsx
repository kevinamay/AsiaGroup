"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Factory, Globe2, MapPin, Navigation } from "lucide-react";
import { PLANT_LOCATIONS } from "@/config/siteConfig";
import { useLanguage } from "@/i18n/LanguageContext";
import { EXTRA_FEATURE_TEXTS } from "@/i18n/extraFeatureTranslations";

type LonLat = [number, number];

// Minimal halftone dot polygons for the Java & Bali industrial corridor (Plants tab),
// rendered in the exact same slate tone (#435669, opacity-80) as /images/assets/world-map.webp
const JAVA_CORRIDOR_POLYGONS: LonLat[][] = [
  // Southern Sumatra Tip
  [
    [104.2, -4.4],
    [105.95, -5.85],
    [105.55, -6.05],
    [104.5, -5.85],
    [104.2, -5.2],
  ],
  // Java Island
  [
    [105.3, -6.35],
    [106.15, -5.95],
    [107.1, -5.95],
    [108.5, -6.4],
    [109.3, -6.8],
    [110.5, -6.9],
    [111.1, -6.4],
    [112.5, -6.9],
    [113.1, -7.25],
    [113.8, -7.7],
    [114.45, -7.8],
    [114.6, -8.6],
    [113.6, -8.55],
    [112.2, -8.35],
    [110.7, -8.25],
    [109.1, -7.85],
    [107.4, -7.55],
    [106.2, -7.15],
    [105.4, -6.8],
  ],
  // Madura Island
  [
    [112.75, -7.02],
    [114.05, -6.92],
    [114.12, -7.22],
    [112.78, -7.2],
  ],
  // Bali Island
  [
    [114.5, -8.1],
    [115.65, -8.35],
    [115.42, -8.82],
    [114.55, -8.42],
  ],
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

const JAVA_BOUNDS = {
  minLon: 104.3,
  maxLon: 115.8,
  minLat: -10.5,
  maxLat: -3.5,
};

function buildJavaDots(): [number, number][] {
  const cols = 64;
  const rows = 44;
  const dots: [number, number][] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const lon =
        JAVA_BOUNDS.minLon +
        ((c + 0.5) / cols) * (JAVA_BOUNDS.maxLon - JAVA_BOUNDS.minLon);
      const lat =
        JAVA_BOUNDS.maxLat -
        ((r + 0.5) / rows) * (JAVA_BOUNDS.maxLat - JAVA_BOUNDS.minLat);
      if (JAVA_CORRIDOR_POLYGONS.some((poly) => pointInPolygon(lon, lat, poly))) {
        const x = Number(
          (((lon - JAVA_BOUNDS.minLon) / (JAVA_BOUNDS.maxLon - JAVA_BOUNDS.minLon)) * 800).toFixed(1)
        );
        const y = Number(
          (((JAVA_BOUNDS.maxLat - lat) / (JAVA_BOUNDS.maxLat - JAVA_BOUNDS.minLat)) * 600).toFixed(1)
        );
        dots.push([x, y]);
      }
    }
  }
  return dots;
}

const JAVA_DOTS = buildJavaDots();

// Percentage positions aligned directly to public/images/assets/world-map.webp (1200x896, 4:3)
const WORLD_EXPORT_COORDS: Record<string, { top: string; left: string }> = {
  "afrika-selatan": { top: "68%", left: "54%" },
  india: { top: "49%", left: "68%" },
  vietnam: { top: "51%", left: "76%" },
  malaysia: { top: "55%", left: "74%" },
  singapura: { top: "58%", left: "75.2%" },
  filipina: { top: "52%", left: "81%" },
  australia: { top: "68%", left: "84%" },
};

const PLANT_PIN_COORDS: Record<string, { top: string; left: string }> = {
  tangerang: { top: "42%", left: "19.5%" },
  surabaya: { top: "51%", left: "72%" },
  sidoarjo: { top: "60%", left: "68.5%" },
  pasuruan: { top: "62%", left: "77.5%" },
};

export function FootprintMapSection() {
  const { locale } = useLanguage();
  const t = EXTRA_FEATURE_TEXTS[locale].footprint;

  const [mode, setMode] = useState<"exports" | "plants">("exports");
  const [selectedPlantId, setSelectedPlantId] = useState<string>(
    PLANT_LOCATIONS[0].id
  );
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
        ? "国际出口物流网络运行中"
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

  const globalPins = [
    {
      id: "hq",
      name: hqGlobalLabel,
      top: "61.2%",
      left: "77.6%",
      isActive: isGlobalHqSelected,
    },
    ...t.exportMarkets.map((market) => {
      const coords = WORLD_EXPORT_COORDS[market.id] ?? {
        top: "55%",
        left: "75%",
      };
      return {
        id: market.id,
        name: market.name,
        top: coords.top,
        left: coords.left,
        isActive: selectedGlobalNodeId === market.id,
      };
    }),
  ];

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

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-7 items-center">
        {/* ========================================================================= */}
        {/* MAP VISUALIZATION (Exact design match from reference GlobalDistribution)  */}
        {/* ========================================================================= */}
        <div className="lg:col-span-7 w-full">
          <div className="relative w-full aspect-[4/3] bg-slate-50 rounded-[2rem] border border-slate-100 shadow-inner flex items-center justify-center p-6 sm:p-8 overflow-hidden group">
            {/* Subtle Ambient Radial Glow */}
            <div className="absolute inset-0 bg-radial from-blue-500/5 via-transparent to-transparent pointer-events-none" />

            {mode === "exports" ? (
              <div className="relative w-full h-full">
                <Image
                  src="/images/assets/world-map.webp"
                  alt={t.exportHubLabel}
                  fill
                  className="object-contain opacity-80 transition-opacity duration-500"
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  priority
                />

                {/* Pulsating Location Pins */}
                {globalPins.map((loc) => (
                  <button
                    key={loc.id}
                    type="button"
                    onClick={() => setSelectedGlobalNodeId(loc.id)}
                    aria-label={loc.name}
                    style={{ top: loc.top, left: loc.left }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 group/pin cursor-pointer ${
                      loc.isActive ? "z-30" : "z-20"
                    }`}
                  >
                    {/* Ping Waves */}
                    <div className="relative flex items-center justify-center">
                      <span
                        className={`absolute inline-flex rounded-full opacity-75 animate-ping ${
                          loc.isActive
                            ? "h-7 w-7 bg-blue-500"
                            : "h-5 w-5 bg-indigo-400"
                        }`}
                      />
                      {/* Solid Center Dot */}
                      <span
                        className={`relative inline-flex rounded-full border-2 border-white shadow-md ${
                          loc.isActive
                            ? "h-4 w-4 bg-blue-600"
                            : "h-3 w-3 bg-indigo-500"
                        }`}
                      />
                    </div>

                    {/* Active Tooltip / HQ Label */}
                    {loc.isActive ? (
                      <div className="absolute bottom-full mb-2.5 left-1/2 -translate-x-[68%] sm:-translate-x-1/2 whitespace-nowrap bg-blue-600 text-white text-[10px] sm:text-xs font-bold px-2.5 py-1 rounded-full shadow-lg flex items-center gap-1.5 border border-white/20 z-30 pointer-events-none">
                        <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                        <span>{loc.name}</span>
                        <div className="absolute top-full left-[68%] sm:left-1/2 -translate-x-1/2 -mt-0.5 border-4 border-transparent border-t-blue-600" />
                      </div>
                    ) : (
                      <div className="opacity-0 group-hover/pin:opacity-100 transition-opacity duration-200 pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap bg-slate-900/90 text-white text-[10px] font-medium px-2 py-0.5 rounded-md shadow-md">
                        {loc.name}
                      </div>
                    )}
                  </button>
                ))}
              </div>
            ) : (
              <div className="relative w-full h-full">
                <svg
                  viewBox="0 0 800 600"
                  className="w-full h-full opacity-80 select-none"
                  role="img"
                  aria-label={t.indonesiaHubLabel}
                >
                  {JAVA_DOTS.map(([cx, cy], idx) => (
                    <circle
                      key={`jd-${idx}`}
                      cx={cx}
                      cy={cy}
                      r="3.2"
                      fill="#435669"
                    />
                  ))}
                </svg>

                {PLANT_LOCATIONS.map((plant) => {
                  const coords = PLANT_PIN_COORDS[plant.id] ?? {
                    top: "52%",
                    left: "72%",
                  };
                  const active = selectedPlant.id === plant.id;

                  return (
                    <button
                      key={plant.id}
                      type="button"
                      onClick={() => setSelectedPlantId(plant.id)}
                      aria-label={plant.city}
                      style={{ top: coords.top, left: coords.left }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 group/pin cursor-pointer ${
                        active ? "z-30" : "z-20"
                      }`}
                    >
                      <div className="relative flex items-center justify-center">
                        <span
                          className={`absolute inline-flex rounded-full opacity-75 animate-ping ${
                            active
                              ? "h-7 w-7 bg-blue-500"
                              : "h-5 w-5 bg-indigo-400"
                          }`}
                        />
                        <span
                          className={`relative inline-flex rounded-full border-2 border-white shadow-md ${
                            active
                              ? "h-4 w-4 bg-blue-600"
                              : "h-3 w-3 bg-indigo-500"
                          }`}
                        />
                      </div>

                      {active ? (
                        <div className="absolute bottom-full mb-2.5 left-1/2 -translate-x-1/2 whitespace-nowrap bg-blue-600 text-white text-[10px] sm:text-xs font-bold px-2.5 py-1 rounded-full shadow-lg flex items-center gap-1.5 border border-white/20 z-30 pointer-events-none">
                          <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                          <span>{plant.city}</span>
                          <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-0.5 border-4 border-transparent border-t-blue-600" />
                        </div>
                      ) : (
                        <div className="opacity-0 group-hover/pin:opacity-100 transition-opacity duration-200 pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap bg-slate-900/90 text-white text-[10px] font-medium px-2 py-0.5 rounded-md shadow-md">
                          {plant.city}
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Bottom Subtle Corner Badge (Exact match to reference) */}
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-[11px] text-slate-400 select-none pointer-events-none">
              <span className="flex items-center gap-1.5">
                <Navigation className="w-3 h-3 text-blue-500" />
                <span>{footerLeftLabel}</span>
              </span>
              <span className="hidden sm:inline-block">{footerRightLabel}</span>
            </div>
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
