import type { Metadata } from "next";
import { ProductsPageView } from "@/components/site/ProductsPageView";

export const metadata: Metadata = {
  title: "Galeri Produk — Asia Group",
  description:
    "Dokumentasi galeri produk Asia Group: Kemasan Minuman & F&B, Toples & Kemasan Makanan, Industri, Kimia & Logistik, serta Infrastruktur & Keselamatan Jalan.",
};

export default function ProdukPage() {
  return <ProductsPageView />;
}
