import type { Metadata } from "next";
import { Suspense } from "react";
import { ProductsPageView } from "@/components/site/ProductsPageView";

export const metadata: Metadata = {
  title: "Galeri Produk — Asia Group",
  description:
    "Dokumentasi galeri produk Asia Group: Kemasan Minuman & F&B, Toples & Kemasan Makanan, Industri, Kimia & Logistik, serta Infrastruktur & Keselamatan Jalan.",
};

export default function ProdukPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#FBF9F5] text-slate-500 text-sm">
          Memuat galeri produk Asia Group...
        </div>
      }
    >
      <ProductsPageView />
    </Suspense>
  );
}
