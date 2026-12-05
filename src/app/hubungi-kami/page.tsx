import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactPageView } from "@/components/site/ContactPageView";

export const metadata: Metadata = {
  title: "Hubungi Kami — Asia Group",
  description:
    "Hubungi Kantor Pusat Asia Group di Jalan Rungkut Industri III/52, Surabaya (+6231 8415211, cvasia88@gmail.com). Kirim inquiry untuk Plastic Manufacture, Recycling, atau Trading.",
};

export default function HubungiKamiPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#FBF9F5] text-slate-500 text-sm">
          Memuat halaman kontak Asia Group...
        </div>
      }
    >
      <ContactPageView />
    </Suspense>
  );
}
