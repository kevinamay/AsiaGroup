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

type ObserverCallback = (entry: IntersectionObserverEntry) => void;

interface SharedObserverPoolEntry {
  observer: IntersectionObserver;
  listeners: Map<Element, ObserverCallback>;
}

const SHARED_OBSERVER_POOL = new Map<number, SharedObserverPoolEntry>();

function observeWithSharedPool(
  element: Element,
  threshold: number,
  callback: ObserverCallback
): () => void {
  let poolEntry = SHARED_OBSERVER_POOL.get(threshold);
  if (!poolEntry) {
    const listeners = new Map<Element, ObserverCallback>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const cb = listeners.get(entry.target);
          if (cb) cb(entry);
        }
      },
      {
        threshold: [0, threshold, 0.25],
        rootMargin: "0px 0px -3% 0px",
      }
    );
    poolEntry = { observer, listeners };
    SHARED_OBSERVER_POOL.set(threshold, poolEntry);
  }

  poolEntry.listeners.set(element, callback);
  poolEntry.observer.observe(element);

  return () => {
    const current = SHARED_OBSERVER_POOL.get(threshold);
    if (!current) return;
    current.listeners.delete(element);
    current.observer.unobserve(element);
    if (current.listeners.size === 0) {
      current.observer.disconnect();
      SHARED_OBSERVER_POOL.delete(threshold);
    }
  };
}

/**
 * Repeatable bi-directional scroll reveal wrapper backed by a shared
 * IntersectionObserver pool so hundreds of product cards animate smoothly at 60fps.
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

    return observeWithSharedPool(node, threshold, (entry) => {
      if (entry.isIntersecting && entry.intersectionRatio >= threshold) {
        setRevealed(true);
      } else if (!entry.isIntersecting) {
        // Completely outside viewport: reset so future scrolls replay smoothly
        setRevealed(false);
      }
    });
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
