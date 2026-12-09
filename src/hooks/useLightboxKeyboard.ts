"use client";

import { useEffect } from "react";

interface UseLightboxKeyboardOptions {
  isOpen: boolean;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
}

/**
 * Handles Escape (close) and optional ArrowLeft/ArrowRight navigation
 * while a modal or lightbox is open.
 */
export function useLightboxKeyboard({
  isOpen,
  onClose,
  onPrev,
  onNext,
}: UseLightboxKeyboardOptions) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowLeft" && onPrev) {
        onPrev();
      } else if (e.key === "ArrowRight" && onNext) {
        onNext();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose, onPrev, onNext]);
}
