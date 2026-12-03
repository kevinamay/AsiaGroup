"use client";

import { useEffect } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ChevronLeft, ChevronRight, Layers } from "lucide-react";
import {
  PROTOTYPE_VARIANTS,
  VariantKey,
  VariantMeta,
} from "./prototypes/variantRegistry";

interface PrototypeSwitcherProps {
  variants?: VariantMeta[];
  current: VariantKey;
}

export function PrototypeSwitcher({
  variants = PROTOTYPE_VARIANTS,
  current,
}: PrototypeSwitcherProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Hidden in production builds per prototype specification
  const isProd = process.env.NODE_ENV === "production";

  const currentIndex = Math.max(
    0,
    variants.findIndex((v) => v.key === current)
  );
  const currentMeta = variants[currentIndex] ?? variants[0];

  const navigateTo = (targetKey: VariantKey) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("variant", targetKey);
    router.replace(`${pathname}?${params.toString()}`, { scroll: true });
  };

  const goPrev = () => {
    const prevIdx = (currentIndex - 1 + variants.length) % variants.length;
    navigateTo(variants[prevIdx].key);
  };

  const goNext = () => {
    const nextIdx = (currentIndex + 1) % variants.length;
    navigateTo(variants[nextIdx].key);
  };

  useEffect(() => {
    if (isProd) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target) {
        const tag = target.tagName;
        if (
          tag === "INPUT" ||
          tag === "TEXTAREA" ||
          tag === "SELECT" ||
          target.isContentEditable
        ) {
          return;
        }
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        goNext();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentIndex, isProd, pathname, searchParams]);

  if (isProd) {
    return null;
  }

  return (
    <aside
      aria-label="Pengalih Varian Prototipe"
      className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 rounded-full bg-zinc-950/95 px-2.5 py-1.5 text-white border border-white/20 shadow-[0_14px_40px_rgba(0,0,0,0.5)] backdrop-blur-md select-none"
    >
      <button
        type="button"
        onClick={goPrev}
        aria-label="Varian prototipe sebelumnya"
        title="Varian sebelumnya (←)"
        className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 hover:bg-white/25 active:scale-95 transition cursor-pointer"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>

      <div className="flex items-center gap-2.5 px-2">
        <Layers className="h-3.5 w-3.5 text-amber-400 shrink-0" />
        <div className="text-xs sm:text-sm font-medium tracking-tight whitespace-nowrap">
          <span className="font-mono font-bold text-amber-300">
            {currentMeta.key}
          </span>{" "}
          <span className="text-zinc-200">({currentMeta.name})</span>
        </div>
        <div className="hidden md:flex items-center gap-1 pl-1 border-l border-white/15">
          {variants.map((v) => (
            <button
              key={v.key}
              type="button"
              onClick={() => navigateTo(v.key)}
              title={`${v.key}: ${v.name}`}
              className={`h-5 w-5 rounded-full text-[10px] font-mono font-bold transition cursor-pointer ${
                v.key === current
                  ? "bg-amber-400 text-zinc-950"
                  : "text-zinc-400 hover:text-white hover:bg-white/10"
              }`}
            >
              {v.key}
            </button>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={goNext}
        aria-label="Varian prototipe berikutnya"
        title="Varian berikutnya (→)"
        className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 hover:bg-white/25 active:scale-95 transition cursor-pointer"
      >
        <ChevronRight className="h-4 w-4" />
      </button>
    </aside>
  );
}
