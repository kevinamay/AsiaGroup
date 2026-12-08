"use client";

import type { CSSProperties, ReactNode } from "react";
import { useEffect, useRef, useState } from "react";

export type RevealVariant =
  | "fade-up"
  | "fade-down"
  | "fade-left"
  | "fade-right"
  | "zoom-in";

interface ScrollRevealProps {
  children: ReactNode;
  variant?: RevealVariant;
  delayMs?: number;
  threshold?: number;
  className?: string;
}

/**
 * Repeatable bi-directional scroll reveal wrapper.
 * Resets smoothly whenever the element leaves the viewport so scrolling
 * back up or down replays the transition cleanly every time.
 */
export function ScrollReveal({
  children,
  variant = "fade-up",
  delayMs = 0,
  threshold = 0.08,
  className = "",
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = window.requestAnimationFrame(() => setRevealed(true));
      return () => window.cancelAnimationFrame(id);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;

        if (entry.isIntersecting && entry.intersectionRatio >= threshold) {
          setRevealed(true);
        } else if (!entry.isIntersecting) {
          // Completely outside viewport: reset so future scrolls replay smoothly
          setRevealed(false);
        }
      },
      {
        threshold: [0, threshold, 0.25],
        rootMargin: "0px 0px -3% 0px",
      }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  return (
    <div
      ref={ref}
      data-reveal={variant}
      data-revealed={revealed ? "true" : "false"}
      style={{ "--reveal-delay": `${delayMs}ms` } as CSSProperties}
      className={className}
    >
      {children}
    </div>
  );
}
