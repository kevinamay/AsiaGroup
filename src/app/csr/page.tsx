import type { Metadata } from "next";
import { CsrPageView } from "@/components/site/CsrPageView";

export const metadata: Metadata = {
  title: "CSR & Keberlanjutan — Asia Group",
  description:
    "Program Tanggung Jawab Sosial Perusahaan (CSR) Asia Group: Bersih Pantai Kenjeran, Konservasi 500 Bibit Mangrove Wonorejo, Bakti Sosial Natal Hargo Dedali, dan Kunjungan Panti Asuhan Sola Gratia.",
};

export default function CsrPage() {
  return <CsrPageView />;
}
