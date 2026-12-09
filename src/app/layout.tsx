import type { Metadata, Viewport } from "next";
import {
  Plus_Jakarta_Sans,
  Playfair_Display,
  JetBrains_Mono,
  Space_Grotesk,
} from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/i18n/LanguageContext";
import { FloatingActionDock } from "@/components/site/FloatingActionDock";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono-tech",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0F3460",
};

export const metadata: Metadata = {
  title: "Asia Group | Perusahaan Manufaktur Plastik Terkemuka Bertaraf Global",
  description:
    "Profil resmi Asia Group (sejak 1962 di Surabaya): manufaktur kemasan plastik injection & blow moulding, daur ulang plastik 15 hektare, resin virgin, mesin minuman & PET blow-molding, serta solusi geosintetik bersertifikat ISO 9001:2015, HACCP, Halal, Food Grade, dan TKDN.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${plusJakarta.variable} ${playfair.variable} ${jetbrainsMono.variable} ${spaceGrotesk.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full font-sans bg-[#FBF9F5] text-[#0F3460] selection:bg-[#0F3460] selection:text-white">
        <LanguageProvider>
          {children}
          <FloatingActionDock />
        </LanguageProvider>
      </body>
    </html>
  );
}
