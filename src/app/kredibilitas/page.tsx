import type { Metadata } from "next";
import { CredibilityPageView } from "@/components/site/CredibilityPageView";

export const metadata: Metadata = {
  title: "Sertifikasi & Pelanggan — Asia Group",
  description:
    "Sertifikasi resmi Food Grade, Halal BPJPH, HACCP, ISO 9001:2015, TKDN 48,51%, daftar lengkap logo mitra & pelanggan, serta inisiatif CSR Asia Group.",
};

export default function KredibilitasPage() {
  return <CredibilityPageView />;
}
