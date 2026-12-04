import type { Metadata } from "next";
import { ProductsPageView } from "@/components/site/ProductsPageView";

export const metadata: Metadata = {
  title: "Produk — Asia Group",
  description:
    "Katalog lengkap 24 produk Asia Group: galon & botol PET, jerigen & pail HDPE/PP, palet plastik logistik, perlengkapan keselamatan jalan, dan toples makanan.",
};

export default function ProdukPage() {
  return <ProductsPageView />;
}
