import type { Locale } from "@/i18n/LanguageContext";

const RAW_WHATSAPP_NUMBER = (
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? ""
).trim();
const SANITIZED_WHATSAPP_NUMBER = RAW_WHATSAPP_NUMBER.replace(/[^\d]/g, "");

export const SITE_CONFIG = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.asiagroup.com",
  whatsappNumber: SANITIZED_WHATSAPP_NUMBER,
  hasConfiguredWhatsApp: SANITIZED_WHATSAPP_NUMBER.length >= 8,
  whatsappDisplay:
    process.env.NEXT_PUBLIC_WHATSAPP_DISPLAY ?? "+62 31 8415211 (Sales B2B)",
  officialEmail: "cvasia88@gmail.com",
};

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  if (SITE_CONFIG.whatsappNumber) {
    return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encoded}`;
  }
  return `https://wa.me/?text=${encoded}`;
}

export interface PlantLocationConfig {
  id: "surabaya" | "sidoarjo" | "pasuruan" | "tangerang";
  city: string;
  title: Record<Locale, string>;
  subtitle: Record<Locale, string>;
  entities: string;
  address: string;
  focus: Record<Locale, string>;
  mapsEmbedUrl: string;
  mapsExternalUrl: string;
  mapCoords: { x: number; y: number };
}

export const PLANT_LOCATIONS: PlantLocationConfig[] = [
  {
    id: "surabaya",
    city: "Surabaya",
    title: {
      id: "Kantor Pusat & Pabrik SIER Surabaya",
      en: "Head Office & SIER Surabaya Plant",
      zh: "泗水 SIER 总部与创始工厂",
    },
    subtitle: {
      id: "4.600 m² (1982) + Ekspansi 1,25 Ha (2011)",
      en: "4,600 m² (1982) + 1.25 Ha Expansion (2011)",
      zh: "4,600㎡（1982）+ 1.25 公顷扩建（2011）",
    },
    entities: "CV Asia · PT Asia Plastik · PT Yoewono Jaya Mandiri",
    address: "Jalan Rungkut Industri III/52, Surabaya, Jawa Timur 60293",
    focus: {
      id: "Kemasan F&B, palet plastik, jerigen, ember cat, perlengkapan jalan, dan solusi geosintetik.",
      en: "F&B packaging, heavy-duty pallets, jerrycans, paint pails, road safety & geosynthetics.",
      zh: "食品饮料包装、重型塑料托盘、化工桶、涂料桶、交通设施及土工合成材料。",
    },
    mapsEmbedUrl:
      "https://maps.google.com/maps?q=Jalan+Rungkut+Industri+III%2F52,+Surabaya,+Jawa+Timur+60293,+Indonesia&t=&z=16&ie=UTF8&iwloc=&output=embed",
    mapsExternalUrl:
      "https://www.google.com/maps/search/?api=1&query=Jalan+Rungkut+Industri+III%2F52,+Surabaya,+Jawa+Timur+60293,+Indonesia",
    mapCoords: { x: 266, y: 186 },
  },
  {
    id: "sidoarjo",
    city: "Sidoarjo",
    title: {
      id: "Fasilitas Sidoarjo · PT Asia Pramulia Tbk (ASPRA)",
      en: "Sidoarjo Plant · PT Asia Pramulia Tbk (ASPRA)",
      zh: "诗都阿佐制造基地 · PT Asia Pramulia Tbk (ASPRA)",
    },
    subtitle: {
      id: "Berdiri 1991 · Kemasan Standar & Custom",
      en: "Est. 1991 · Standard & Custom Packaging",
      zh: "始于 1991 · 标准与定制包装",
    },
    entities: "PT Asia Pramulia Tbk (ASPRA)",
    address: "Sidoarjo & Jl. Raya Kedung Asem No. 9, Jawa Timur",
    focus: {
      id: "Botol & toples PET, HDPE, dan PP standar maupun custom untuk UMKM hingga korporasi FMCG.",
      en: "Standard and custom PET, HDPE, and PP bottles & jars for SMEs through multinational FMCG brands.",
      zh: "面向中小企业及大型消费品品牌的标准与定制 PET、HDPE、PP 塑料瓶罐。",
    },
    mapsEmbedUrl:
      "https://maps.google.com/maps?q=PT+Asia+Pramulia+Sidoarjo+Jawa+Timur,+Indonesia&t=&z=14&ie=UTF8&iwloc=&output=embed",
    mapsExternalUrl:
      "https://www.google.com/maps/search/?api=1&query=Sidoarjo,+Jawa+Timur,+Indonesia",
    mapCoords: { x: 268, y: 196 },
  },
  {
    id: "pasuruan",
    city: "Pasuruan",
    title: {
      id: "Kawasan 15 Ha Gunung Gangsir, Pasuruan",
      en: "15-Hectare Gunung Gangsir Hub, Pasuruan",
      zh: "岩望 Gunung Gangsir 15 公顷再生与水桶基地",
    },
    subtitle: {
      id: "Daur Ulang Sirkular 15 Ha (2015) & Galon PET (2024)",
      en: "15 Ha Circular Recycling (2015) & PET Gallon Plant (2024)",
      zh: "15公顷塑料循环再生（2015）与 PET 大桶新厂（2024）",
    },
    entities: "PT Asia Plastik · PT Asia Pramulia Tbk",
    address: "Kawasan Industri Gunung Gangsir, Pasuruan, Jawa Timur",
    focus: {
      id: "Pengolahan & daur ulang limbah PET, HDPE, dan PP skala industri serta pabrik baru galon air PET.",
      en: "Industrial circular recycling of PET, HDPE, and PP waste plus dedicated 2024 PET water gallon facility.",
      zh: "工业级 PET、HDPE、PP 废塑料循环再生中心及 2024 新建食品级 PET 饮用水大桶工厂。",
    },
    mapsEmbedUrl:
      "https://maps.google.com/maps?q=Gunung+Gangsir,+Beji,+Pasuruan,+Jawa+Timur,+Indonesia&t=&z=14&ie=UTF8&iwloc=&output=embed",
    mapsExternalUrl:
      "https://www.google.com/maps/search/?api=1&query=Gunung+Gangsir,+Pasuruan,+Jawa+Timur,+Indonesia",
    mapCoords: { x: 280, y: 199 },
  },
  {
    id: "tangerang",
    city: "Tangerang",
    title: {
      id: "Pabrik Jawa Barat · PT Bioplast Unggul",
      en: "West Java Hub · PT Bioplast Unggul",
      zh: "西爪哇唐格朗生产中心 · PT Bioplast Unggul",
    },
    subtitle: {
      id: "Berdiri 2000 · Pasar Kemis, Tangerang",
      en: "Est. 2000 · Pasar Kemis, Tangerang",
      zh: "始于 2000 · 唐格朗 Pasar Kemis",
    },
    entities: "PT Bioplast Unggul",
    address: "Pasar Kemis, Tangerang, Banten / Jawa Barat",
    focus: {
      id: "Pusat produksi kemasan PET, HDPE, dan PP untuk melayani pelanggan Indonesia bagian barat.",
      en: "Regional packaging manufacturing center serving Jabodetabek, West Java & Western Indonesia.",
      zh: "重点服务大雅加达、西爪哇及印尼西部地区客户的 PET、HDPE、PP 包装基地。",
    },
    mapsEmbedUrl:
      "https://maps.google.com/maps?q=Pasar+Kemis,+Tangerang,+Banten,+Indonesia&t=&z=13&ie=UTF8&iwloc=&output=embed",
    mapsExternalUrl:
      "https://www.google.com/maps/search/?api=1&query=Pasar+Kemis,+Tangerang,+Indonesia",
    mapCoords: { x: 185, y: 176 },
  },
];
