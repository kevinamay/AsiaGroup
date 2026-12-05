import type { Metadata } from "next";
import { CompanyProfileView } from "@/components/site/CompanyProfileView";

export const metadata: Metadata = {
  title: "Company Profile PDF — Asia Group",
  description:
    "Profil resmi Asia Group siap cetak & unduh PDF: sejarah sejak 1962, 3 pilar bisnis, 7 anak perusahaan, sertifikasi ISO/HACCP/Halal/Food Grade/TKDN, dan kontak resmi.",
};

export default function CompanyProfilePage() {
  return <CompanyProfileView />;
}
