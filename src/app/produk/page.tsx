import type { Metadata } from "next";
import { Suspense } from "react";
import { ProductsPageView } from "@/components/site/ProductsPageView";

export const metadata: Metadata = {
  title: "Galeri Produk | Asia Group",
  description:
    "Katalog resmi 300 produk dari 6 perusahaan Asia Group: 15 kategori lengkap CV Asia & PT Asia Plastik (81 SKU), 10 sub-kategori lengkap PT Asia Pramulia Tbk (180 SKU), PT Bioplast Unggul, mesin minuman/PET, hingga biji plastik virgin.",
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
