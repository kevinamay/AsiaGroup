import type { Metadata } from "next";
import { Suspense } from "react";
import { BusinessLinesView } from "@/components/site/BusinessLinesView";

export const metadata: Metadata = {
  title: "Lini Bisnis — Asia Group",
  description:
    "Tiga pilar bisnis Asia Group: Plastic Manufacture, Recycling (15 Ha), dan Trading Company dengan 7 anak perusahaan aktif.",
};

export default function LiniBisnisPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#F7F5F0] text-slate-500 text-sm">
          Memuat lini bisnis Asia Group...
        </div>
      }
    >
      <BusinessLinesView />
    </Suspense>
  );
}
