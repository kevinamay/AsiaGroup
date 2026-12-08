import type { Metadata } from "next";
import { Suspense } from "react";
import { ProductsPageView } from "@/components/site/ProductsPageView";

export const metadata: Metadata = {
  title: "Galeri Produk | Asia Group",
  description:
    "Katalog resmi 136 produk dari 6 perusahaan Asia Group, termasuk 15 kategori lengkap CV Asia & PT Asia Plastik (81 SKU), Kemasan Minuman & F&B, Toples Makanan, Industri & Logistik, Keselamatan Jalan, Mesin Kemasan & Minuman, serta Biji Plastik (Virgin Resin).",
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
