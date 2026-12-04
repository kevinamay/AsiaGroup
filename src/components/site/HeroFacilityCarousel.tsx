"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, MapPin } from "lucide-react";

interface FacilitySlide {
  image: string;
  title: string;
  location: string;
}

const FACILITY_SLIDES: FacilitySlide[] = [
  {
    image: "/images/hero-building-hq.jpg",
    title: "Kantor Pusat Asia Group & CV Asia",
    location: "Kawasan Industri SIER, Surabaya",
  },
  {
    image: "/images/foto/gn%20gangsir.jpg",
    title: "Fasilitas Daur Ulang 15 Ha — PT Asia Plastik",
    location: "Gunung Gangsir, Pasuruan",
  },
  {
    image: "/images/crops/div-aspra.jpg",
    title: "Fasilitas Manufaktur PT Asia Pramulia Tbk (ASPRA)",
    location: "Sidoarjo & Pasuruan, Jawa Timur",
  },
  {
    image: "/images/foto/siaplast.jpg",
    title: "Distribusi & Armada PT Sinergi Abadi Plastik",
    location: "Siaplast · Jaringan B2B Nasional",
  },
  {
    image: "/images/foto/IMG_2943%20edited.jpg",
    title: "Cikal Bakal Asia Plastik (Berdiri 1962)",
    location: "Jl. Sidodadi No. 144, Surabaya",
  },
];

export function HeroFacilityCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const total = FACILITY_SLIDES.length;

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [isPaused, total]);

  const currentSlide = FACILITY_SLIDES[activeIndex] ?? FACILITY_SLIDES[0];

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const delta = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
        touchStartX.current = null;
        if (delta > 45) goPrev();
        else if (delta < -45) goNext();
      }}
      className="relative rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(15,52,96,0.12)] border border-white aspect-[16/9] sm:aspect-[21/9] bg-white group select-none"
    >
      {/* Sliding Track */}
      <div
        className="flex h-full transition-transform duration-700 ease-out"
        style={{ transform: `translateX(-${activeIndex * 100}%)` }}
      >
        {FACILITY_SLIDES.map((slide) => (
          <div key={slide.image} className="w-full h-full shrink-0 relative">
            <img
              src={slide.image}
              alt={`${slide.title} — ${slide.location}`}
              className="w-full h-full object-cover object-center"
            />
            <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#0F3460]/40 to-transparent" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0F3460]/35 to-transparent" />
          </div>
        ))}
      </div>

      {/* Top-Left Clean Location & Building Badge */}
      <div className="absolute top-3.5 left-3.5 sm:top-5 sm:left-5 max-w-[75%] rounded-full bg-white/90 backdrop-blur-md border border-[#DCE6F2] px-3.5 py-1.5 shadow-sm flex items-center gap-2 text-left">
        <MapPin className="h-3.5 w-3.5 text-[#2563EB] shrink-0" />
        <div className="truncate text-[11px] sm:text-xs">
          <span className="font-semibold text-[#0F3460]">
            {currentSlide.title}
          </span>
          <span className="hidden sm:inline text-slate-500">
            {" "}
            · {currentSlide.location}
          </span>
        </div>
      </div>

      {/* Top-Right Slide Dots Indicator */}
      <div className="absolute top-3.5 right-3.5 sm:top-5 sm:right-5 rounded-full bg-white/90 backdrop-blur-md border border-[#DCE6F2] px-2.5 py-1.5 shadow-sm flex items-center gap-1.5">
        {FACILITY_SLIDES.map((slide, idx) => (
          <button
            key={slide.image}
            type="button"
            onClick={() => setActiveIndex(idx)}
            aria-label={`Tampilkan foto ${slide.title}`}
            className={`h-2 rounded-full transition-all cursor-pointer ${
              idx === activeIndex
                ? "w-6 bg-[#2563EB]"
                : "w-2 bg-[#0F3460]/25 hover:bg-[#0F3460]/50"
            }`}
          />
        ))}
      </div>

      {/* Left / Right Controls */}
      <button
        type="button"
        onClick={goPrev}
        aria-label="Foto fasilitas sebelumnya"
        className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 h-9 w-9 sm:h-10 sm:w-10 rounded-full bg-white/90 backdrop-blur-md border border-[#DCE6F2] text-[#0F3460] hover:bg-[#2563EB] hover:text-white hover:border-[#2563EB] transition shadow-md flex items-center justify-center opacity-85 sm:opacity-0 sm:group-hover:opacity-100 cursor-pointer"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>

      <button
        type="button"
        onClick={goNext}
        aria-label="Foto fasilitas berikutnya"
        className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 h-9 w-9 sm:h-10 sm:w-10 rounded-full bg-white/90 backdrop-blur-md border border-[#DCE6F2] text-[#0F3460] hover:bg-[#2563EB] hover:text-white hover:border-[#2563EB] transition shadow-md flex items-center justify-center opacity-85 sm:opacity-0 sm:group-hover:opacity-100 cursor-pointer"
      >
        <ChevronRight className="h-5 w-5" />
      </button>
    </div>
  );
}
