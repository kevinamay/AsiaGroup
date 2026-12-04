import type { Metadata } from "next";
import { CredibilityPageView } from "@/components/site/CredibilityPageView";

export const metadata: Metadata = {
  title: "Kredibilitas, Sertifikasi & CSR — Asia Group",
  description:
    "Sertifikasi resmi Food Grade, Halal, HACCP, ISO 9001:2015, TKDN 48,51%, inisiatif CSR, serta jaringan pelanggan nasional dan global Asia Group.",
};

export default function KredibilitasPage() {
  return <CredibilityPageView />;
}
