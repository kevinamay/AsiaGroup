"use client";

import { useSearchParams } from "next/navigation";
import { PrototypeSwitcher } from "@/components/PrototypeSwitcher";
import {
  normalizeVariant,
  PROTOTYPE_VARIANTS,
} from "@/components/prototypes/variantRegistry";
import { VariantA } from "@/components/prototypes/VariantA";
import { VariantB } from "@/components/prototypes/VariantB";
import { VariantC } from "@/components/prototypes/VariantC";
import { VariantD } from "@/components/prototypes/VariantD";
import { VariantE } from "@/components/prototypes/VariantE";

export function PrototypeShell() {
  const searchParams = useSearchParams();
  const variant = normalizeVariant(searchParams.get("variant"));

  return (
    <>
      {variant === "A" && <VariantA isPrototype />}
      {variant === "B" && <VariantB />}
      {variant === "C" && <VariantC />}
      {variant === "D" && <VariantD />}
      {variant === "E" && <VariantE />}
      <PrototypeSwitcher variants={PROTOTYPE_VARIANTS} current={variant} />
    </>
  );
}
