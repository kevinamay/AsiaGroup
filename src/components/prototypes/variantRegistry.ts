export type VariantKey = "A" | "B" | "C" | "D" | "E";

export interface VariantMeta {
  key: VariantKey;
  name: string;
  tagline: string;
}

export const PROTOTYPE_VARIANTS: VariantMeta[] = [
  {
    key: "A",
    name: "Warisan Editorial",
    tagline: "Monograf korporat & narasi majalah asimetris",
  },
  {
    key: "B",
    name: "Komando Industri",
    tagline: "Telemetri rekayasa gelap, matriks material & panel berkas teknis",
  },
  {
    key: "C",
    name: "Atlas Ekosistem Holding",
    tagline: "Pusat grup interaktif lintas 3 pilar bisnis & 7 entitas",
  },
  {
    key: "D",
    name: "Portal Katalog B2B",
    tagline: "Pencari produk & resin siap pengadaan dengan panel RFQ",
  },
  {
    key: "E",
    name: "Kisah Dampak Sirkular",
    tagline: "Siklus keberlanjutan & penceritaan vertikal CSR",
  },
];

export function normalizeVariant(raw: string | null | undefined): VariantKey {
  const upper = (raw ?? "A").toUpperCase();
  if (upper === "A" || upper === "B" || upper === "C" || upper === "D" || upper === "E") {
    return upper;
  }
  return "A";
}
