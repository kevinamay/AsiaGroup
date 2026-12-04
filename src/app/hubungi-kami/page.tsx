import type { Metadata } from "next";
import { ContactPageView } from "@/components/site/ContactPageView";

export const metadata: Metadata = {
  title: "Hubungi Kami — Asia Group",
  description:
    "Hubungi Kantor Pusat Asia Group di Jalan Rungkut Industri III/52, Surabaya (+6231 8415211, cvasia88@gmail.com). Kirim inquiry untuk Plastic Manufacture, Recycling, atau Trading.",
};

export default function HubungiKamiPage() {
  return <ContactPageView />;
}
