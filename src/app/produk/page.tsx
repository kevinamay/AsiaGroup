import type { Metadata } from "next";
import { Suspense } from "react";
import { ProductsPageView } from "@/components/site/ProductsPageView";

export const metadata: Metadata = {
  title: "Galeri Produk | Asia Group",
  description:
    "Katalog resmi 480 produk dari 6 perusahaan Asia Group: 15 kategori lengkap CV Asia & PT Asia Plastik (81 SKU), 10 sub-kategori lengkap PT Asia Pramulia Tbk (180 SKU), 4 kategori & 18 sub-kategori lengkap PT Bioplast Unggul (134 SKU), 6 sub-kategori mesin PT Yoewono Jaya Mandiri (37 SKU), 8 seri mesin PT Jaya Inovatif Masindo (38 SKU), serta 4 kategori resin virgin PT Sinergi Abadi Plastik / Siaplast (10 SKU).",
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
