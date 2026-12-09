"use client";

import { useRef } from "react";
import type { TouchEvent } from "react";

interface UseHorizontalSwipeOptions {
  onSwipeLeft: () => void;
  onSwipeRight: () => void;
  threshold?: number;
  onStart?: () => void;
  onEnd?: () => void;
}

/**
 * Shared touch swipe handler for horizontal carousels.
 */
export function useHorizontalSwipe({
  onSwipeLeft,
  onSwipeRight,
  threshold = 45,
  onStart,
  onEnd,
}: UseHorizontalSwipeOptions) {
  const touchStartX = useRef<number | null>(null);

  const onTouchStart = (e: TouchEvent<HTMLElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
    onStart?.();
  };

  const onTouchEnd = (e: TouchEvent<HTMLElement>) => {
    if (touchStartX.current !== null) {
      const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
      const delta = endX - touchStartX.current;
      touchStartX.current = null;
      if (delta >= threshold) {
        onSwipeRight();
      } else if (delta <= -threshold) {
        onSwipeLeft();
      }
    }
    onEnd?.();
  };

  return { onTouchStart, onTouchEnd };
}
