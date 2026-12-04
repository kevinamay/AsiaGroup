import type { Metadata } from "next";
import { AboutPageView } from "@/components/site/AboutPageView";

export const metadata: Metadata = {
  title: "Tentang Kami — Asia Group",
  description:
    "Sejarah Asia Group sejak 1962 di Sidodadi Surabaya, profil pendiri Alex Yoe, visi & misi, serta linimasa ekspansi industri 1982–2024.",
};

export default function TentangKamiPage() {
  return <AboutPageView />;
}
