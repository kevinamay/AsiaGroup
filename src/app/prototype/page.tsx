import type { Metadata } from "next";
import { Suspense } from "react";
import { PrototypeShell } from "@/components/prototypes/PrototypeShell";

export const metadata: Metadata = {
  title: "Asia Group — Prototipe UI Profil Perusahaan (Variasi A–E)",
  description:
    "Prototipe UI web interaktif 5 varian berdasarkan Profil Perusahaan resmi Asia Group (1962–2025).",
};

export default function PrototypePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-slate-50 text-slate-500 text-sm">
          Memuat prototipe Asia Group...
        </div>
      }
    >
      <PrototypeShell />
    </Suspense>
  );
}
