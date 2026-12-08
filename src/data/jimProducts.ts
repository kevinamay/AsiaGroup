import type { GalleryProductItem } from "./asiaGroupData";
import type { Locale } from "@/i18n/LanguageContext";

export type JimCategoryId =
  | "jim-eco-series"
  | "jim-turbo-series"
  | "jim-bs-series"
  | "jim-ms-galon"
  | "jim-max-5-20l"
  | "jim-injection-molding"
  | "jim-max-under-2-5l"
  | "jim-extrusion-mp";

export interface JimCategoryMeta {
  id: JimCategoryId;
  count: number;
  name: Record<Locale, string>;
  subtitle: Record<Locale, string>;
}

export const JIM_CATEGORIES: JimCategoryMeta[] = [
  {
    id: "jim-eco-series",
    count: 4,
    name: {
      id: "Eco Series Automatic Servo",
      en: "Eco Series Automatic Servo Models",
      zh: "ECO 经济型伺服全自动系列",
    },
    subtitle: {
      id: "Mesin blow-molding PET servo otomatis botol <2 L (2–6 cavity, 1.800–7.000 BPH) dengan pemanas infrared hemat energi 30–50%",
      en: "Automatic servo PET stretch blow molders for <2L bottles (2–6 cavities, 1,800–7,000 BPH) with 30–50% energy-saving IR heaters",
      zh: "面向2L以下PET瓶的经济型全自动伺服吹瓶机（2–6腔，1,800–7,000 BPH），红外加温效率提升30–50%",
    },
  },
  {
    id: "jim-turbo-series",
    count: 5,
    name: {
      id: "Turbo Series Full Servo High-Speed",
      en: "Turbo Series Full Servo High-Speed Models",
      zh: "TURBO 全伺服高速吹瓶系列",
    },
    subtitle: {
      id: "Sistem Full Servo PTO (Feeding, Shifting, Clamping, Stretching) 2–9 cavity berkecepatan hingga 13.000 BPH",
      en: "Full servo PTO positioning across feeding, shifting, clamping & stretching (2–9 cavities, up to 13,000 BPH)",
      zh: "上坯、移位、合模、拉伸四大机构全伺服PTO控制（2–9模腔，最高13,000 BPH）",
    },
  },
  {
    id: "jim-bs-series",
    count: 4,
    name: {
      id: "BS Series Large Bottle Servo (5–20L)",
      en: "BS Series Large Bottle Servo Models (5–20L)",
      zh: "BS 大瓶伺服全自动吹瓶系列 (5–20L)",
    },
    subtitle: {
      id: "Mesin otomatis botol besar & galon 5 L – 20 L berstruktur variable pitch-changing serta opsi air-recycle hemat kompresor",
      en: "Servo automatic large-bottle blow molders (5–20L) featuring variable pitch-changing ovens and optional high-pressure air recycling",
      zh: "专为5L–20L大瓶及饮水桶设计的伺服吹瓶机，采用变距烘道与高压气回收节能设计",
    },
  },
  {
    id: "jim-ms-galon",
    count: 7,
    name: {
      id: "MS Galon Semi-Automatic Series",
      en: "MS Galon Semi-Automatic Blow Series",
      zh: "MS 半自动广口瓶/桶装水吹瓶系列",
    },
    subtitle: {
      id: "7 model fleksibel MS-3L hingga MS-20L (neck 18–120 mm, 60–2.000 BPH) untuk galon air, botol besar, & toples bermulut lebar",
      en: "7 versatile models from MS-3L to MS-20L (18–120 mm neck, 60–2,000 BPH) for gallon barrels, large jugs & wide-mouth jars",
      zh: "覆盖MS-3L至MS-20L共7款机型（口径18–120 mm，产能60–2,000 BPH），适配桶装水与广口瓶",
    },
  },
  {
    id: "jim-max-5-20l",
    count: 4,
    name: {
      id: "Max Series Full Electric (5–20L)",
      en: "Max Series Full Electric Saving (5–20L)",
      zh: "MAX 大瓶全电动节能吹瓶系列 (5–20L)",
    },
    subtitle: {
      id: "Lini all-electric berkecepatan tinggi khusus botol 5 L (2–6 cavity, 2.200–6.000 BPH, leher s/d 55 mm)",
      en: "High-output full electric blow molding machines for 5L bottles & jugs (2–6 cavities, 2,200–6,000 BPH)",
      zh: "面向5L–20L大桶的全电动节能高效机型（2–6腔，2,200–6,000 BPH，最大瓶口55 mm）",
    },
  },
  {
    id: "jim-injection-molding",
    count: 1,
    name: {
      id: "PET Preform Injection Molding System",
      en: "PET Preform Injection Molding System",
      zh: "高速 PET 瓶胚注塑系统",
    },
    subtitle: {
      id: "Sistem mesin injeksi preform PET berkecepatan tinggi dengan clamping +60%, ejector +50%, dan unit Electromelt hemat energi >15%",
      en: "High-speed PET preform injection molding system featuring +60% faster clamping, +50% ejector speed & >15% Electromelt savings",
      zh: "专为PET瓶胚打造的超高速注塑系统，锁模提速60%+、顶出提速50%+，Electromelt节能15%以上",
    },
  },
  {
    id: "jim-max-under-2-5l",
    count: 10,
    name: {
      id: "Max Series Full Electric (< 2.5L)",
      en: "Max Series Full Electric Saving (< 2.5L)",
      zh: "MAX 小瓶全电动高效节能系列 (< 2.5L)",
    },
    subtitle: {
      id: "10 model ultra-cepat penuh elektrik untuk botol 0,7 L, 1,5 L, dan 2,5 L (4–12 cavity, output teoretis 7.000–24.000 BPH)",
      en: "10 full-electric ultra-high-speed models for 0.7L, 1.5L & 2.5L bottles (4–12 cavities, 7,000–24,000 BPH)",
      zh: "涵盖0.7L、1.5L及2.5L共10款全电动高速机型（4–12模腔，理论产能7,000–24,000 BPH）",
    },
  },
  {
    id: "jim-extrusion-mp",
    count: 3,
    name: {
      id: "MP55D / MP70D / MP80D Extrusion Blow",
      en: "MP55D / MP70D / MP80D Extrusion Blow",
      zh: "MP55D / MP70D / MP80D 挤出中空吹塑系列",
    },
    subtitle: {
      id: "Mesin extrusion blow molding direct locking 3–4 tie bar dengan 1 hingga 6 die head untuk wadah HDPE/PP 0,02 L – 10 L",
      en: "Direct-locking 3/4 tie-bar extrusion blow molding machines configurable with 1 to 6 die heads (0.02L–10L)",
      zh: "三杆/四杆直锁式挤出中空吹塑机，支持1至6模头灵活配置，成型0.02L–10L容器",
    },
  },
];

export const JIM_PRODUCTS: (GalleryProductItem & {
  category: "Mesin Kemasan & Minuman";
  companyKey: "PT Jaya Inovatif Masindo";
  subCategoryId: JimCategoryId;
})[] = [
  // =========================================================================
  // 1. Eco Series Automatic Servo Models (mesin1.html) — 4 Model
  // =========================================================================
  {
    id: "jim-eco2-2l",
    name: "ECO2-2L Automatic Servo Blow Molding",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "jim-eco-series",
    subCategoryLabel: "Eco Series Automatic Servo",
    material: "Mesin",
    entity: "PT Jaya Inovatif Masindo",
    companyKey: "PT Jaya Inovatif Masindo",
    dimensions: "2 Cavity · Max 2 L (Φ105×H330 mm) · 2,92 × 2,0 × 2,25 m",
    weight: "1.800–2.200 BPH · Rated 60 kW (Avg 35 kW) · 2.750 kg",
    description:
      "Mesin blow-molding PET servo 2-cavity (pitch 120 mm, neck 18–38 mm) berkapasitas 1.800–2.200 BPH dengan sistem servo preform +20% lebih cepat, pemanas infrared frekuensi tinggi hemat energi 30–50%, dan penggantian mold model laci ±30 menit.",
    image: "/images/produk-entitas/jim/eco-series-servo.webp",
    imageFit: "contain",
    sourceUrl: "https://www.jayainovatifmasindo.com/mesin1.html",
  },
  {
    id: "jim-eco4-2l",
    name: "ECO4-2L Automatic Servo Blow Molding",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "jim-eco-series",
    subCategoryLabel: "Eco Series Automatic Servo",
    material: "Mesin",
    entity: "PT Jaya Inovatif Masindo",
    companyKey: "PT Jaya Inovatif Masindo",
    dimensions: "4 Cavity · Max 2 L (Φ105×H330 mm) · 3,65 × 2,0 × 2,25 m",
    weight: "3.500–4.500 BPH · Rated 80 kW (Avg 45 kW) · 3.600 kg",
    description:
      "Mesin PET blow-molding servo 4-cavity (pitch 114,3 mm, kapasitas 3.500–4.500 BPH) untuk botol air mineral, minuman & kosmetik <2 L dengan zona pemanas infrared terkontrol terpisah tiap lapisan.",
    image: "/images/produk-entitas/jim/eco-series-servo.webp",
    imageFit: "contain",
    sourceUrl: "https://www.jayainovatifmasindo.com/mesin1.html",
  },
  {
    id: "jim-eco6-0-7l",
    name: "ECO6-0.7L Automatic Servo Blow Molding",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "jim-eco-series",
    subCategoryLabel: "Eco Series Automatic Servo",
    material: "Mesin",
    entity: "PT Jaya Inovatif Masindo",
    companyKey: "PT Jaya Inovatif Masindo",
    dimensions: "6 Cavity · Max 700 ml (Φ69×H250 mm) · 4,2 × 2,0 × 2,45 m",
    weight: "6.000–7.000 BPH · Rated 85 kW (Avg 40 kW) · 4.500 kg",
    description:
      "Varian 6-cavity berjarak pitch rapat 76,2 mm khusus botol kecil ≤700 ml berkecepatan 6.000–7.000 BPH dengan konsumsi daya aktual rendah 40 kW dan tekanan tiup 2,5–4,0 MPa.",
    image: "/images/produk-entitas/jim/eco-series-servo.webp",
    imageFit: "contain",
    sourceUrl: "https://www.jayainovatifmasindo.com/mesin1.html",
  },
  {
    id: "jim-eco6-2l",
    name: "ECO6-2L Automatic Servo Blow Molding",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "jim-eco-series",
    subCategoryLabel: "Eco Series Automatic Servo",
    material: "Mesin",
    entity: "PT Jaya Inovatif Masindo",
    companyKey: "PT Jaya Inovatif Masindo",
    dimensions: "6 Cavity · Max 2 L (Φ105×H330 mm) · 5,85 × 2,27 × 2,48 m",
    weight: "5.500–6.000 BPH · Rated 140 kW (Avg 65 kW) · 8.000 kg",
    description:
      "Mesin Eco Series 6-cavity berkapasitas besar hingga 2 liter (pitch 114,3 mm, 5.500–6.000 BPH) bertenaga stabil untuk lini produksi minuman kemasan botol sedang hingga besar.",
    image: "/images/produk-entitas/jim/eco-series-servo.webp",
    imageFit: "contain",
    sourceUrl: "https://www.jayainovatifmasindo.com/mesin1.html",
  },

  // =========================================================================
  // 2. Turbo Series Full Servo High-Speed Models (mesin2.html) — 5 Model
  // =========================================================================
  {
    id: "jim-turbo2-2l",
    name: "TURBO2-2L Full Servo High-Speed",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "jim-turbo-series",
    subCategoryLabel: "Turbo Series Full Servo High-Speed",
    material: "Mesin",
    entity: "PT Jaya Inovatif Masindo",
    companyKey: "PT Jaya Inovatif Masindo",
    dimensions: "2 Cavity · Max 2 L (Φ105×H330 mm) · 2,92 × 2,0 × 2,4 m",
    weight: "2.200–2.800 BPH · Rated 60 kW (Avg 40 kW) · 2.850 kg",
    description:
      "Mesin Full Servo PTO 2-cavity yang mengontrol 4 struktur utama (feeding, shifting, clamping, stretching) secara serempak — senyap, presisi tinggi, dan berkapasitas 2.200–2.800 BPH.",
    image: "/images/produk-entitas/jim/turbo-series-high-speed.webp",
    imageFit: "contain",
    sourceUrl: "https://www.jayainovatifmasindo.com/mesin2.html",
  },
  {
    id: "jim-turbo4-2l",
    name: "TURBO4-2L Full Servo High-Speed",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "jim-turbo-series",
    subCategoryLabel: "Turbo Series Full Servo High-Speed",
    material: "Mesin",
    entity: "PT Jaya Inovatif Masindo",
    companyKey: "PT Jaya Inovatif Masindo",
    dimensions: "4 Cavity · Max 2 L (Φ105×H330 mm) · 3,65 × 2,15 × 2,45 m",
    weight: "4.500–5.500 BPH · Rated 80 kW (Avg 50 kW) · 5.000 kg",
    description:
      "Mesin blow-molding Full Servo 4-cavity (pitch 114,3 mm) berkecepatan 4.500–5.500 BPH dengan sistem modul PTO anti-interferensi tinggi untuk akurasi posisi preform & peregangan.",
    image: "/images/produk-entitas/jim/turbo-series-high-speed.webp",
    imageFit: "contain",
    sourceUrl: "https://www.jayainovatifmasindo.com/mesin2.html",
  },
  {
    id: "jim-turbo6-0-7l",
    name: "TURBO6-0.7L Full Servo High-Speed",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "jim-turbo-series",
    subCategoryLabel: "Turbo Series Full Servo High-Speed",
    material: "Mesin",
    entity: "PT Jaya Inovatif Masindo",
    companyKey: "PT Jaya Inovatif Masindo",
    dimensions: "6 Cavity · Max 700 ml (Φ70×H260 mm) · 4,3 × 2,15 × 2,25 m",
    weight: "9.000–10.000 BPH · Rated 80 kW (Avg 45 kW) · 5.500 kg",
    description:
      "Model Turbo 6-cavity kecepatan tinggi khusus botol ≤700 ml (500 ml hingga 10.000 BPH) dengan pergerakan senyap, stabilitas clamp presisi, dan konsumsi listrik hemat 45 kW.",
    image: "/images/produk-entitas/jim/turbo-series-high-speed.webp",
    imageFit: "contain",
    sourceUrl: "https://www.jayainovatifmasindo.com/mesin2.html",
  },
  {
    id: "jim-turbo6-2l",
    name: "TURBO6-2L Full Servo High-Speed",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "jim-turbo-series",
    subCategoryLabel: "Turbo Series Full Servo High-Speed",
    material: "Mesin",
    entity: "PT Jaya Inovatif Masindo",
    companyKey: "PT Jaya Inovatif Masindo",
    dimensions: "6 Cavity · Max 2 L (Φ105×H330 mm) · 5,85 × 2,2 × 2,3 m",
    weight: "6.500–8.000 BPH · Rated 140 kW (Avg 70 kW) · 8.000 kg",
    description:
      "Mesin Turbo Full Servo 6-cavity untuk botol hingga 2 L (neck 18–38 mm, pitch 114,3 mm) menghasilkan 6.500–8.000 BPH bagi pabrik AMDK dan minuman bervolume menengah-besar.",
    image: "/images/produk-entitas/jim/turbo-series-high-speed.webp",
    imageFit: "contain",
    sourceUrl: "https://www.jayainovatifmasindo.com/mesin2.html",
  },
  {
    id: "jim-turbo9-0-7l",
    name: "TURBO9-0.7L Full Servo High-Speed",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "jim-turbo-series",
    subCategoryLabel: "Turbo Series Full Servo High-Speed",
    material: "Mesin",
    entity: "PT Jaya Inovatif Masindo",
    companyKey: "PT Jaya Inovatif Masindo",
    dimensions: "9 Cavity · Max 700 ml (Φ70×H260 mm) · 5,85 × 2,2 × 2,3 m",
    weight: "12.500–13.000 BPH · Rated 145 kW (Avg 76 kW) · 8.000 kg",
    description:
      "Model tercepat seri Turbo berkonfigurasi 9 cavity (pitch 76,2 mm) beroutput hingga 13.000 BPH untuk produksi massal botol PET 200–700 ml berpresisi tinggi.",
    image: "/images/produk-entitas/jim/turbo-series-high-speed.webp",
    imageFit: "contain",
    sourceUrl: "https://www.jayainovatifmasindo.com/mesin2.html",
  },

  // =========================================================================
  // 3. BS Series Large Bottle Servo Automatic (mesin3.html) — 4 Model
  // =========================================================================
  {
    id: "jim-bs2-5l",
    name: "BS2-5L Large Bottle Servo Automatic",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "jim-bs-series",
    subCategoryLabel: "BS Series Large Bottle Servo (5–20L)",
    material: "Mesin",
    entity: "PT Jaya Inovatif Masindo",
    companyKey: "PT Jaya Inovatif Masindo",
    dimensions: "2 Cavity · Max 5 L (Neck 60 mm, Φ200×H350 mm) · 3,5×2,35×2,45 m",
    weight: "1.300–1.500 BPH · Rated 110 kW · 4.500 kg",
    description:
      "Mesin blow-molding otomatis botol besar 5 liter 2-cavity berstruktur variable pitch-changing (oven lebih ringkas dan hemat daya) dengan penjepitan servo presisi dan opsi daur ulang udara bertekanan.",
    image: "/images/produk-entitas/jim/bs-series-large-bottle.webp",
    imageFit: "contain",
    sourceUrl: "https://www.jayainovatifmasindo.com/mesin3.html",
  },
  {
    id: "jim-bs2-10l",
    name: "BS2-10L Large Bottle Servo Automatic",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "jim-bs-series",
    subCategoryLabel: "BS Series Large Bottle Servo (5–20L)",
    material: "Mesin",
    entity: "PT Jaya Inovatif Masindo",
    companyKey: "PT Jaya Inovatif Masindo",
    dimensions: "2 Cavity · Max 12 L (Neck 80 mm, Φ210×H430 mm) · 5,1×2,0×2,6 m",
    weight: "1.000–1.500 BPH · Rated 130 kW · 5.000 kg",
    description:
      "Mesin servo otomatis 2-cavity untuk botol air besar/minyak kapasitas hingga 12 L (neck s/d 80 mm) menghasilkan 1.000–1.500 BPH dengan gerakan clamping senyap serta efisiensi pemanasan tinggi.",
    image: "/images/produk-entitas/jim/bs-series-large-bottle.webp",
    imageFit: "contain",
    sourceUrl: "https://www.jayainovatifmasindo.com/mesin3.html",
  },
  {
    id: "jim-bs1-20l",
    name: "BS1-20L Gallon Servo Automatic",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "jim-bs-series",
    subCategoryLabel: "BS Series Large Bottle Servo (5–20L)",
    material: "Mesin",
    entity: "PT Jaya Inovatif Masindo",
    companyKey: "PT Jaya Inovatif Masindo",
    dimensions: "1 Cavity · Max 20 L (Neck 80 mm, Φ290×H480 mm) · 3,7×1,5×2,1 m",
    weight: "400–600 BPH · Rated 90 kW · 4.000 kg",
    description:
      "Mesin otomatis penuh 1-cavity khusus galon PET 15–20 L (Φ290 mm, tinggi 480 mm) dengan mekanisme servo clamping stabil dan efisiensi ruang pabrik yang kompak.",
    image: "/images/produk-entitas/jim/bs-series-large-bottle.webp",
    imageFit: "contain",
    sourceUrl: "https://www.jayainovatifmasindo.com/mesin3.html",
  },
  {
    id: "jim-bs2-20l",
    name: "BS2-20L Twin Gallon Servo Automatic",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "jim-bs-series",
    subCategoryLabel: "BS Series Large Bottle Servo (5–20L)",
    material: "Mesin",
    entity: "PT Jaya Inovatif Masindo",
    companyKey: "PT Jaya Inovatif Masindo",
    dimensions: "Dual Station 20 L (Neck 80 mm, Φ290×H480 mm) · 6,8×1,8×2,1 m",
    weight: "800–1.000 BPH · Rated 160 kW · 7.000 kg",
    description:
      "Seri otomatis berkapasitas ganda untuk galon 20 L (800–1.000 BPH) dilengkapi fitur pitch changing oven hemat energi serta sistem air recycle tekanan tinggi menjadi sumber tekanan rendah.",
    image: "/images/produk-entitas/jim/bs-series-large-bottle.webp",
    imageFit: "contain",
    sourceUrl: "https://www.jayainovatifmasindo.com/mesin3.html",
  },

  // =========================================================================
  // 4. MS Galon Semi-Automatic Series (mesin4.html) — 7 Model
  // =========================================================================
  {
    id: "jim-ms-3l",
    name: "MS-3L Semi-Automatic PET Blow Molding",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "jim-ms-galon",
    subCategoryLabel: "MS Galon Semi-Automatic Series",
    material: "Mesin",
    entity: "PT Jaya Inovatif Masindo",
    companyKey: "PT Jaya Inovatif Masindo",
    dimensions: "2 Cavity · Max 3 L (Neck 18–38 mm, Φ140×H360 mm)",
    weight: "700–1.000 BPH · Rated 22 kW · 1.000 kg",
    description:
      "Mesin PET blow-molding semi-otomatis 2-cavity untuk botol hingga 3 L dengan unit blower 1,6×0,62×1,6 m dan oven pemanas 1,7×0,58×1,36 m yang ekonomis dan tangguh.",
    image: "/images/produk-entitas/jim/ms-galon-series.webp",
    imageFit: "contain",
    sourceUrl: "https://www.jayainovatifmasindo.com/mesin4.html",
  },
  {
    id: "jim-ms-3l-twin",
    name: "MS-3L-TWIN Semi-Automatic PET Blow Molding",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "jim-ms-galon",
    subCategoryLabel: "MS Galon Semi-Automatic Series",
    material: "Mesin",
    entity: "PT Jaya Inovatif Masindo",
    companyKey: "PT Jaya Inovatif Masindo",
    dimensions: "4 Cavity Twin Unit · Max 3 L / Twin Mold (Neck 18–38 mm)",
    weight: "1.400–2.000 BPH · Rated 30 kW · 1.200 kg",
    description:
      "Konfigurasi kembar 4-cavity dari seri MS-3L yang menggandakan kapasitas hingga 1.400–2.000 BPH dengan investasi daya rendah 30 kW dan tekanan tiup 2,5–4,0 MPa.",
    image: "/images/produk-entitas/jim/ms-galon-series.webp",
    imageFit: "contain",
    sourceUrl: "https://www.jayainovatifmasindo.com/mesin4.html",
  },
  {
    id: "jim-ms4-1-5l",
    name: "MS4-1.5L Semi-Automatic PET Blow Molding",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "jim-ms-galon",
    subCategoryLabel: "MS Galon Semi-Automatic Series",
    material: "Mesin",
    entity: "PT Jaya Inovatif Masindo",
    companyKey: "PT Jaya Inovatif Masindo",
    dimensions: "4 Cavity · Max 1,5 L (Neck 18–38 mm, Φ105×H350 mm)",
    weight: "1.400–1.800 BPH · Rated 25 kW · 1.200 kg",
    description:
      "Mesin blow-molding semi-otomatis 4-cavity optimal untuk botol air, sirup, dan minyak hingga 1,5 liter (1.400–1.800 BPH) dengan pengoperasian mudah dan perawatan minimal.",
    image: "/images/produk-entitas/jim/ms-galon-series.webp",
    imageFit: "contain",
    sourceUrl: "https://www.jayainovatifmasindo.com/mesin4.html",
  },
  {
    id: "jim-ms1-5l",
    name: "MS1-5L Wide-Neck Semi-Automatic Blow Molding",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "jim-ms-galon",
    subCategoryLabel: "MS Galon Semi-Automatic Series",
    material: "Mesin",
    entity: "PT Jaya Inovatif Masindo",
    companyKey: "PT Jaya Inovatif Masindo",
    dimensions: "1 Cavity · Max 5 L (Neck 18–95 mm, Φ190×H350 mm)",
    weight: "300–400 BPH · Rated 25 kW · 1.000 kg",
    description:
      "Unit 1-cavity untuk jerigen, botol minyak goreng 5 L, dan toples PET bermulut lebar (neck hingga 95 mm) dengan output stabil 300–400 BPH.",
    image: "/images/produk-entitas/jim/ms-galon-series.webp",
    imageFit: "contain",
    sourceUrl: "https://www.jayainovatifmasindo.com/mesin4.html",
  },
  {
    id: "jim-ms2-5l",
    name: "MS2-5L Dual Wide-Neck Semi-Automatic Blow Molding",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "jim-ms-galon",
    subCategoryLabel: "MS Galon Semi-Automatic Series",
    material: "Mesin",
    entity: "PT Jaya Inovatif Masindo",
    companyKey: "PT Jaya Inovatif Masindo",
    dimensions: "2 Cavity · Max 5 L (Neck 18–95 mm, Φ190×H350 mm)",
    weight: "500–700 BPH · Rated 30 kW · 1.200 kg",
    description:
      "Versi 2-cavity untuk botol 5 liter & toples mulut lebar (neck 18–95 mm) menghasilkan 500–700 BPH untuk produksi botol AMDK ukuran keluarga dan kemasan makanan.",
    image: "/images/produk-entitas/jim/ms-galon-series.webp",
    imageFit: "contain",
    sourceUrl: "https://www.jayainovatifmasindo.com/mesin4.html",
  },
  {
    id: "jim-ms1-10l",
    name: "MS1-10L Heavy Gallon Semi-Automatic Blow Molding",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "jim-ms-galon",
    subCategoryLabel: "MS Galon Semi-Automatic Series",
    material: "Mesin",
    entity: "PT Jaya Inovatif Masindo",
    companyKey: "PT Jaya Inovatif Masindo",
    dimensions: "1 Cavity · Max 10 L (Neck 38–120 mm, Φ200×H420 mm)",
    weight: "300–400 BPH · Rated 30 kW · 1.100 kg",
    description:
      "Mesin blow-molding semi-otomatis berdiameter leher ekstra lebar (38–120 mm) khusus botol 10 L, galon sedang, dan toples industri berukuran besar.",
    image: "/images/produk-entitas/jim/ms-galon-series.webp",
    imageFit: "contain",
    sourceUrl: "https://www.jayainovatifmasindo.com/mesin4.html",
  },
  {
    id: "jim-ms-20l",
    name: "MS-20L 5-Gallon Semi-Automatic Blow Molding",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "jim-ms-galon",
    subCategoryLabel: "MS Galon Semi-Automatic Series",
    material: "Mesin",
    entity: "PT Jaya Inovatif Masindo",
    companyKey: "PT Jaya Inovatif Masindo",
    dimensions: "1 Cavity · Max 20 L (Neck 38–120 mm, Φ300×H550 mm)",
    weight: "60–240 BPH · Rated 50 kW · 1.450 kg",
    description:
      "Mesin blow-molding semi-otomatis terbesar di seri MS khusus produksi galon air mineral 5 galon (20 L, Φ300 × T 550 mm) berkonstruksi kokoh untuk pabrik AMDK.",
    image: "/images/produk-entitas/jim/ms-galon-series.webp",
    imageFit: "contain",
    sourceUrl: "https://www.jayainovatifmasindo.com/mesin4.html",
  },

  // =========================================================================
  // 5. Max Series Full Electric Energy Saving (5–20L) (mesin5.html) — 4 Model
  // =========================================================================
  {
    id: "jim-max2-5l",
    name: "MAX2-5L Full Electric Blow Molding",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "jim-max-5-20l",
    subCategoryLabel: "Max Series Full Electric (5–20L)",
    material: "Mesin",
    entity: "PT Jaya Inovatif Masindo",
    companyKey: "PT Jaya Inovatif Masindo",
    dimensions: "2 Cavity · Max 5 L (Neck 55 mm, Φ180×H350 mm) · 5,2×2,0×2,4 m",
    weight: "2.200 BPH · Rated 75 kW (Consuming 48 kW) · 6.800 kg",
    description:
      "Mesin blow-molding full elektrik 2-cavity untuk botol besar 5 liter (pitch bottle 200 mm, 2.200 BPH) dengan konsumsi listrik aktual hanya 48 kW dan tekanan tiup 25–35 bar.",
    image: "/images/produk-entitas/jim/max-series-5-20l.webp",
    imageFit: "contain",
    sourceUrl: "https://www.jayainovatifmasindo.com/mesin5.html",
  },
  {
    id: "jim-max3-5l",
    name: "MAX3-5L Full Electric Blow Molding",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "jim-max-5-20l",
    subCategoryLabel: "Max Series Full Electric (5–20L)",
    material: "Mesin",
    entity: "PT Jaya Inovatif Masindo",
    companyKey: "PT Jaya Inovatif Masindo",
    dimensions: "3 Cavity · Max 5 L (Neck 55 mm, Φ180×H350 mm) · 6,3×2,0×2,4 m",
    weight: "3.400 BPH · Rated 110 kW (Consuming 60 kW) · 8.200 kg",
    description:
      "Model 3-cavity seri full elektrik untuk produksi cepat botol 5 L (3.400 BPH) berkebutuhan chiller 8 HP serta konsumsi daya operasi 60 kW.",
    image: "/images/produk-entitas/jim/max-series-5-20l.webp",
    imageFit: "contain",
    sourceUrl: "https://www.jayainovatifmasindo.com/mesin5.html",
  },
  {
    id: "jim-max4-5l",
    name: "MAX4-5L Full Electric Blow Molding",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "jim-max-5-20l",
    subCategoryLabel: "Max Series Full Electric (5–20L)",
    material: "Mesin",
    entity: "PT Jaya Inovatif Masindo",
    companyKey: "PT Jaya Inovatif Masindo",
    dimensions: "4 Cavity · Max 5 L (Neck 55 mm, Φ180×H350 mm) · 8,8×2,0×2,4 m",
    weight: "4.400 BPH · Rated 145 kW (Consuming 72 kW) · 9.800 kg",
    description:
      "Mesin full elektrik 4-cavity berkapasitas 4.400 BPH untuk botol air mineral & minyak goreng 5 liter berkinerja bersih tanpa hidrolik oli.",
    image: "/images/produk-entitas/jim/max-series-5-20l.webp",
    imageFit: "contain",
    sourceUrl: "https://www.jayainovatifmasindo.com/mesin5.html",
  },
  {
    id: "jim-max6-5l",
    name: "MAX6-5L Full Electric Blow Molding",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "jim-max-5-20l",
    subCategoryLabel: "Max Series Full Electric (5–20L)",
    material: "Mesin",
    entity: "PT Jaya Inovatif Masindo",
    companyKey: "PT Jaya Inovatif Masindo",
    dimensions: "6 Cavity · Max 5 L (Neck 55 mm, Φ180×H350 mm) · 9,8×2,0×2,4 m",
    weight: "6.000 BPH · Rated 162 kW (Consuming 85 kW) · 11.500 kg",
    description:
      "Model flagship 6-cavity di kategori 5 liter berkapasitas super cepat 6.000 BPH (heating 148 kW, consuming 85 kW, chiller 15 HP) untuk pabrik minuman dan minyak berkapasitas besar.",
    image: "/images/produk-entitas/jim/max-series-5-20l.webp",
    imageFit: "contain",
    sourceUrl: "https://www.jayainovatifmasindo.com/mesin5.html",
  },

  // =========================================================================
  // 6. Injection Molding System (mesin6.html) — 1 System
  // =========================================================================
  {
    id: "jim-injection-molding",
    name: "PET Preform Injection Molding System",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "jim-injection-molding",
    subCategoryLabel: "PET Preform Injection Molding System",
    material: "Mesin",
    entity: "PT Jaya Inovatif Masindo",
    companyKey: "PT Jaya Inovatif Masindo",
    dimensions: "High-Speed Clamping +60% · High-Speed Ejector +50%",
    weight: "Unit Plastisasi Electromelt · Hemat Energi >15%",
    description:
      "Sistem mesin injection molding khusus preform PET berkecepatan tinggi dengan struktur clamping berkecepatan naik >60%, unit ejector >50% lebih cepat, serta sistem plastisasi Electromelt yang menghemat energi lebih dari 15%.",
    image: "/images/produk-entitas/jim/injection-molding-system.webp",
    imageFit: "contain",
    sourceUrl: "https://www.jayainovatifmasindo.com/mesin6.html",
  },

  // =========================================================================
  // 7. Max Series Full Electric (< 2.5L) (mesin7.html) — 10 Model
  // =========================================================================
  {
    id: "jim-max6-0-7l",
    name: "MAX6-0.7L Full Electric Ultra-High Speed",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "jim-max-under-2-5l",
    subCategoryLabel: "Max Series Full Electric (< 2.5L)",
    material: "Mesin",
    entity: "PT Jaya Inovatif Masindo",
    companyKey: "PT Jaya Inovatif Masindo",
    dimensions: "6 Cavity · Max 0,7 L (Φ70×H300 mm, Pitch 76 mm) · 5,6×2,0×2,4 m",
    weight: "13.000 BPH · Rated 90 kW (Avg 36 kW) · 6.800 kg",
    description:
      "Mesin full elektrik 6-cavity untuk botol ≤700 ml (leher max 30 mm) beroutput 13.000 BPH dengan konsumsi aktual sangat efisien 36 kW dan tekanan angin HP 8 m³/min.",
    image: "/images/produk-entitas/jim/max-series-under-2-5l.webp",
    imageFit: "contain",
    sourceUrl: "https://www.jayainovatifmasindo.com/mesin7.html",
  },
  {
    id: "jim-max8-0-7l",
    name: "MAX8-0.7L Full Electric Ultra-High Speed",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "jim-max-under-2-5l",
    subCategoryLabel: "Max Series Full Electric (< 2.5L)",
    material: "Mesin",
    entity: "PT Jaya Inovatif Masindo",
    companyKey: "PT Jaya Inovatif Masindo",
    dimensions: "8 Cavity · Max 0,7 L (Φ70×H300 mm) · 6,2×2,0×2,4 m",
    weight: "17.000 BPH · Rated 105 kW (Avg 42 kW) · 7.500 kg",
    description:
      "Model full elektrik 8-cavity untuk botol air & minuman s/d 0,7 L (17.000 BPH, pitch oven 38 mm, pitch botol 76 mm) dengan daya operasional rata-rata 42 kW.",
    image: "/images/produk-entitas/jim/max-series-under-2-5l.webp",
    imageFit: "contain",
    sourceUrl: "https://www.jayainovatifmasindo.com/mesin7.html",
  },
  {
    id: "jim-max10-0-7l",
    name: "MAX10-0.7L Full Electric Ultra-High Speed",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "jim-max-under-2-5l",
    subCategoryLabel: "Max Series Full Electric (< 2.5L)",
    material: "Mesin",
    entity: "PT Jaya Inovatif Masindo",
    companyKey: "PT Jaya Inovatif Masindo",
    dimensions: "10 Cavity · Max 0,7 L (Φ70×H300 mm) · 6,8×2,0×2,4 m",
    weight: "20.000 BPH · Rated 121 kW (Avg 48 kW) · 8.200 kg",
    description:
      "Mesin full elektrik 10-cavity berkapasitas 20.000 BPH untuk produksi berkecepatan tinggi botol AMDK 330–700 ml dengan konsumsi energi terukur hanya 48 kW.",
    image: "/images/produk-entitas/jim/max-series-under-2-5l.webp",
    imageFit: "contain",
    sourceUrl: "https://www.jayainovatifmasindo.com/mesin7.html",
  },
  {
    id: "jim-max12-0-7l",
    name: "MAX12-0.7L Full Electric Ultra-High Speed",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "jim-max-under-2-5l",
    subCategoryLabel: "Max Series Full Electric (< 2.5L)",
    material: "Mesin",
    entity: "PT Jaya Inovatif Masindo",
    companyKey: "PT Jaya Inovatif Masindo",
    dimensions: "12 Cavity · Max 0,7 L (Φ70×H300 mm) · 7,5×2,0×2,4 m",
    weight: "24.000 BPH · Rated 145 kW (Avg 58 kW) · 9.600 kg",
    description:
      "Model tercepat lini Max Series (<2.5 L) berkonfigurasi 12 cavity mencapai 24.000 BPH (konsumsi listrik rata-rata 58 kW, chiller 15 HP) untuk integrasi lini combiblock atau AMDK besar.",
    image: "/images/produk-entitas/jim/max-series-under-2-5l.webp",
    imageFit: "contain",
    sourceUrl: "https://www.jayainovatifmasindo.com/mesin7.html",
  },
  {
    id: "jim-max6-1-5l",
    name: "MAX6-1.5L Full Electric Energy Saving",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "jim-max-under-2-5l",
    subCategoryLabel: "Max Series Full Electric (< 2.5L)",
    material: "Mesin",
    entity: "PT Jaya Inovatif Masindo",
    companyKey: "PT Jaya Inovatif Masindo",
    dimensions: "6 Cavity · Max 1,5 L (Φ98×H350 mm, Pitch 105 mm) · 6,2×2,0×2,4 m",
    weight: "9.000–13.000 BPH · Rated 105 kW (Avg 52 kW) · 7.500 kg",
    description:
      "Mesin full elektrik 6-cavity khusus botol 1,5 liter (diameter s/d 98 mm, tinggi 350 mm) dengan output 9.000–13.000 BPH dan pemakaian listrik 52 kW.",
    image: "/images/produk-entitas/jim/max-series-under-2-5l.webp",
    imageFit: "contain",
    sourceUrl: "https://www.jayainovatifmasindo.com/mesin7.html",
  },
  {
    id: "jim-max8-1-5l",
    name: "MAX8-1.5L Full Electric Energy Saving",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "jim-max-under-2-5l",
    subCategoryLabel: "Max Series Full Electric (< 2.5L)",
    material: "Mesin",
    entity: "PT Jaya Inovatif Masindo",
    companyKey: "PT Jaya Inovatif Masindo",
    dimensions: "8 Cavity · Max 1,5 L (Φ98×H350 mm) · 7,5×2,0×2,4 m",
    weight: "11.000–16.000 BPH · Rated 145 kW (Avg 72 kW) · 9.600 kg",
    description:
      "Mesin blow-molding full elektrik 8-cavity berkapasitas 11.000–16.000 BPH untuk botol minuman dan air kemasan 1,5 liter dengan kontrol pemanas zona presisi.",
    image: "/images/produk-entitas/jim/max-series-under-2-5l.webp",
    imageFit: "contain",
    sourceUrl: "https://www.jayainovatifmasindo.com/mesin7.html",
  },
  {
    id: "jim-max10-1-5l",
    name: "MAX10-1.5L Full Electric Energy Saving",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "jim-max-under-2-5l",
    subCategoryLabel: "Max Series Full Electric (< 2.5L)",
    material: "Mesin",
    entity: "PT Jaya Inovatif Masindo",
    companyKey: "PT Jaya Inovatif Masindo",
    dimensions: "10 Cavity · Max 1,5 L (Φ98×H350 mm) · 8,2×2,0×2,4 m",
    weight: "14.000–18.000 BPH · Rated 170 kW (Avg 86 kW) · 10.500 kg",
    description:
      "Mesin 10-cavity berkapasitas tinggi 14.000–18.000 BPH untuk botol PET hingga 1,5 liter (heating power 145 kW, chiller 15 HP) guna mendukung lini pengisian kecepatan tinggi.",
    image: "/images/produk-entitas/jim/max-series-under-2-5l.webp",
    imageFit: "contain",
    sourceUrl: "https://www.jayainovatifmasindo.com/mesin7.html",
  },
  {
    id: "jim-max4-2-5l",
    name: "MAX4-2.5L Full Electric Energy Saving",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "jim-max-under-2-5l",
    subCategoryLabel: "Max Series Full Electric (< 2.5L)",
    material: "Mesin",
    entity: "PT Jaya Inovatif Masindo",
    companyKey: "PT Jaya Inovatif Masindo",
    dimensions: "4 Cavity · Max 2,5 L (Φ120×H350 mm, Pitch 130 mm) · 6,2×2,0×2,4 m",
    weight: "7.000–9.000 BPH · Rated 105 kW (Avg 52 kW) · 7.500 kg",
    description:
      "Mesin full elektrik 4-cavity untuk botol jumbo ≤2,5 L (Φ120×H350 mm) dengan output 7.000–9.000 BPH dan kebutuhan udara bertekanan tinggi 6 m³/min.",
    image: "/images/produk-entitas/jim/max-series-under-2-5l.webp",
    imageFit: "contain",
    sourceUrl: "https://www.jayainovatifmasindo.com/mesin7.html",
  },
  {
    id: "jim-max6-2-5l",
    name: "MAX6-2.5L Full Electric Energy Saving",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "jim-max-under-2-5l",
    subCategoryLabel: "Max Series Full Electric (< 2.5L)",
    material: "Mesin",
    entity: "PT Jaya Inovatif Masindo",
    companyKey: "PT Jaya Inovatif Masindo",
    dimensions: "6 Cavity · Max 2,5 L (Φ120×H350 mm) · 7,5×2,0×2,4 m",
    weight: "8.500–11.000 BPH · Rated 145 kW (Avg 72 kW) · 9.600 kg",
    description:
      "Model full elektrik 6-cavity beroutput 8.500–11.000 BPH untuk botol PET minuman ringan, air mineral & jus kapasitas 2–2,5 liter dengan tingkat kebisingan rendah.",
    image: "/images/produk-entitas/jim/max-series-under-2-5l.webp",
    imageFit: "contain",
    sourceUrl: "https://www.jayainovatifmasindo.com/mesin7.html",
  },
  {
    id: "jim-max8-2-5l",
    name: "MAX8-2.5L Full Electric Energy Saving",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "jim-max-under-2-5l",
    subCategoryLabel: "Max Series Full Electric (< 2.5L)",
    material: "Mesin",
    entity: "PT Jaya Inovatif Masindo",
    companyKey: "PT Jaya Inovatif Masindo",
    dimensions: "8 Cavity · Max 2,5 L (Φ120×H350 mm) · 8,2×2,0×2,4 m",
    weight: "11.000–14.000 BPH · Rated 170 kW (Avg 86 kW) · 10.500 kg",
    description:
      "Varian berkapasitas puncak 8-cavity untuk botol hingga 2,5 liter (11.000–14.000 BPH, pitch botol 130 mm) menggabungkan efisiensi servo penuh tanpa kebocoran hidrolik.",
    image: "/images/produk-entitas/jim/max-series-under-2-5l.webp",
    imageFit: "contain",
    sourceUrl: "https://www.jayainovatifmasindo.com/mesin7.html",
  },

  // =========================================================================
  // 8. MP55D / MP70D / MP80D Extrusion Blow Molding (mesin8.html) — 3 Model
  // =========================================================================
  {
    id: "jim-mp55d",
    name: "MP55D Extrusion Blow Molding Machine",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "jim-extrusion-mp",
    subCategoryLabel: "MP55D / MP70D / MP80D Extrusion Blow",
    material: "Mesin",
    entity: "PT Jaya Inovatif Masindo",
    companyKey: "PT Jaya Inovatif Masindo",
    dimensions: "1–6 Die Head · Center Distance 50–140 mm",
    weight: "Volume Wadah 0,02 L – 2 L · Direct Locking 3/4 Tie-Bar",
    description:
      "Mesin extrusion blow molding MP55D berstruktur direct locking 3–4 tie bar dengan linear guide & graphite copper sleeve — mendukung konfigurasi 1 die head (2 L) hingga 6 die head (0,02 L, CD 50 mm).",
    image: "/images/produk-entitas/jim/mp55-70-80d-extrusion.webp",
    imageFit: "contain",
    sourceUrl: "https://www.jayainovatifmasindo.com/mesin8.html",
  },
  {
    id: "jim-mp70d",
    name: "MP70D Extrusion Blow Molding Machine",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "jim-extrusion-mp",
    subCategoryLabel: "MP55D / MP70D / MP80D Extrusion Blow",
    material: "Mesin",
    entity: "PT Jaya Inovatif Masindo",
    companyKey: "PT Jaya Inovatif Masindo",
    dimensions: "1–6 Die Head · Center Distance 60–160 mm",
    weight: "Volume Wadah 0,1 L – 5 L · Easy Scrap Collection",
    description:
      "Mesin extrusion blow molding MP70D untuk wadah HDPE/PP berukuran 0,1 L (6 die head, CD 60 mm) hingga 5 L (1 die head) seperti botol susu, jerigen oli, kosmetik, dan botol kimia.",
    image: "/images/produk-entitas/jim/mp55-70-80d-extrusion.webp",
    imageFit: "contain",
    sourceUrl: "https://www.jayainovatifmasindo.com/mesin8.html",
  },
  {
    id: "jim-mp80d",
    name: "MP80D Extrusion Blow Molding Machine",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "jim-extrusion-mp",
    subCategoryLabel: "MP55D / MP70D / MP80D Extrusion Blow",
    material: "Mesin",
    entity: "PT Jaya Inovatif Masindo",
    companyKey: "PT Jaya Inovatif Masindo",
    dimensions: "1–6 Die Head · Center Distance 70–200 mm",
    weight: "Volume Wadah 0,1 L – 10 L · Heavy-Duty Tie-Bar Frame",
    description:
      "Seri extrusion blow molding MP80D berkapasitas hingga 10 liter (1 die head) atau produksi multi-kepala 2–6 die head (3 L hingga 0,1 L, CD 70–200 mm) yang kokoh, mudah diinstalasi, dan minim kendala operasional.",
    image: "/images/produk-entitas/jim/mp55-70-80d-extrusion.webp",
    imageFit: "contain",
    sourceUrl: "https://www.jayainovatifmasindo.com/mesin8.html",
  },
];

export interface JimProductOverlay {
  name: string;
  description: string;
  subCategoryLabel: string;
  dimensions?: string;
  weight?: string;
}

export const JIM_PRODUCT_TRANSLATIONS: {
  en: Record<string, JimProductOverlay>;
  zh: Record<string, JimProductOverlay>;
} = {
  en: {
    "jim-eco2-2l": {
      name: "ECO2-2L Automatic Servo Blow Molding",
      subCategoryLabel: "Eco Series Automatic Servo Models",
      dimensions: "2 Cavities · Max 2L (Φ105×H330 mm) · 2.92 × 2.0 × 2.25 m",
      weight: "1,800–2,200 BPH · Rated 60 kW (Avg 35 kW) · 2,750 kg",
      description:
        "2-cavity automatic servo PET stretch blow molder (120 mm pitch, 18–38 mm neck) producing 1,800–2,200 BPH with 20% faster preform servo indexing, 30–50% more efficient high-frequency IR heaters, and 30-minute drawer mold changeovers.",
    },
    "jim-eco4-2l": {
      name: "ECO4-2L Automatic Servo Blow Molding",
      subCategoryLabel: "Eco Series Automatic Servo Models",
      dimensions: "4 Cavities · Max 2L (Φ105×H330 mm) · 3.65 × 2.0 × 2.25 m",
      weight: "3,500–4,500 BPH · Rated 80 kW (Avg 45 kW) · 3,600 kg",
      description:
        "4-cavity servo PET blow molder (114.3 mm pitch, 3,500–4,500 BPH) for water, beverage, and cosmetic bottles under 2L with individually controlled infrared heating zones.",
    },
    "jim-eco6-0-7l": {
      name: "ECO6-0.7L Automatic Servo Blow Molding",
      subCategoryLabel: "Eco Series Automatic Servo Models",
      dimensions: "6 Cavities · Max 700 ml (Φ69×H250 mm) · 4.2 × 2.0 × 2.45 m",
      weight: "6,000–7,000 BPH · Rated 85 kW (Avg 40 kW) · 4,500 kg",
      description:
        "Compact 6-cavity model (76.2 mm cavity pitch) built for small PET bottles up to 700 ml at 6,000–7,000 BPH with low 40 kW average power draw.",
    },
    "jim-eco6-2l": {
      name: "ECO6-2L Automatic Servo Blow Molding",
      subCategoryLabel: "Eco Series Automatic Servo Models",
      dimensions: "6 Cavities · Max 2L (Φ105×H330 mm) · 5.85 × 2.27 × 2.48 m",
      weight: "5,500–6,000 BPH · Rated 140 kW (Avg 65 kW) · 8,000 kg",
      description:
        "Heavy-duty 6-cavity Eco Series PET blow molding machine producing up to 6,000 BPH of bottles up to 2L (114.3 mm cavity pitch, 2.5–4.0 MPa blow pressure).",
    },
    "jim-turbo2-2l": {
      name: "TURBO2-2L Full Servo High-Speed",
      subCategoryLabel: "Turbo Series Full Servo High-Speed Models",
      dimensions: "2 Cavities · Max 2L (Φ105×H330 mm) · 2.92 × 2.0 × 2.4 m",
      weight: "2,200–2,800 BPH · Rated 60 kW (Avg 40 kW) · 2,850 kg",
      description:
        "2-cavity Full Servo blow molder utilizing advanced PTO positioning modules across feeding, shifting, clamping, and stretching at 2,200–2,800 BPH.",
    },
    "jim-turbo4-2l": {
      name: "TURBO4-2L Full Servo High-Speed",
      subCategoryLabel: "Turbo Series Full Servo High-Speed Models",
      dimensions: "4 Cavities · Max 2L (Φ105×H330 mm) · 3.65 × 2.15 × 2.45 m",
      weight: "4,500–5,500 BPH · Rated 80 kW (Avg 50 kW) · 5,000 kg",
      description:
        "4-cavity high-speed Full Servo PET bottle blowing system (114.3 mm pitch, 4,500–5,500 BPH) delivering quiet, stable operation and high electrical noise immunity.",
    },
    "jim-turbo6-0-7l": {
      name: "TURBO6-0.7L Full Servo High-Speed",
      subCategoryLabel: "Turbo Series Full Servo High-Speed Models",
      dimensions: "6 Cavities · Max 700 ml (Φ70×H260 mm) · 4.3 × 2.15 × 2.25 m",
      weight: "9,000–10,000 BPH · Rated 80 kW (Avg 45 kW) · 5,500 kg",
      description:
        "High-speed 6-cavity Turbo model outputting up to 10,000 BPH for 500–700 ml PET bottles with low noise and 45 kW running consumption.",
    },
    "jim-turbo6-2l": {
      name: "TURBO6-2L Full Servo High-Speed",
      subCategoryLabel: "Turbo Series Full Servo High-Speed Models",
      dimensions: "6 Cavities · Max 2L (Φ105×H330 mm) · 5.85 × 2.2 × 2.3 m",
      weight: "6,500–8,000 BPH · Rated 140 kW (Avg 70 kW) · 8,000 kg",
      description:
        "6-cavity Full Servo blow molder for bottles up to 2L (18–38 mm neck, 6,500–8,000 BPH) engineered for continuous high-output water and CSD lines.",
    },
    "jim-turbo9-0-7l": {
      name: "TURBO9-0.7L Full Servo High-Speed",
      subCategoryLabel: "Turbo Series Full Servo High-Speed Models",
      dimensions: "9 Cavities · Max 700 ml (Φ70×H260 mm) · 5.85 × 2.2 × 2.3 m",
      weight: "12,500–13,000 BPH · Rated 145 kW (Avg 76 kW) · 8,000 kg",
      description:
        "Flagship 9-cavity Turbo Full Servo PET blow molding machine (76.2 mm pitch) outputting 12,500–13,000 BPH for mass beverage bottling lines.",
    },
    "jim-bs2-5l": {
      name: "BS2-5L Large Bottle Servo Automatic",
      subCategoryLabel: "BS Series Large Bottle Servo Models (5–20L)",
      dimensions: "2 Cavities · Max 5L (Neck 60 mm, Φ200×H350 mm) · 3.5×2.35×2.45 m",
      weight: "1,300–1,500 BPH · Rated 110 kW · 4,500 kg",
      description:
        "2-cavity automatic servo large-bottle machine (5L) featuring variable pitch-changing preforms to shorten oven length and save energy, with optional high-pressure air recycling.",
    },
    "jim-bs2-10l": {
      name: "BS2-10L Large Bottle Servo Automatic",
      subCategoryLabel: "BS Series Large Bottle Servo Models (5–20L)",
      dimensions: "2 Cavities · Max 12L (Neck 80 mm, Φ210×H430 mm) · 5.1×2.0×2.6 m",
      weight: "1,000–1,500 BPH · Rated 130 kW · 5,000 kg",
      description:
        "2-cavity servo blow molder for 10–12L large PET jugs (max neck 80 mm) producing 1,000–1,500 BPH with quiet precision clamping.",
    },
    "jim-bs1-20l": {
      name: "BS1-20L Gallon Servo Automatic",
      subCategoryLabel: "BS Series Large Bottle Servo Models (5–20L)",
      dimensions: "1 Cavity · Max 20L (Neck 80 mm, Φ290×H480 mm) · 3.7×1.5×2.1 m",
      weight: "400–600 BPH · Rated 90 kW · 4,000 kg",
      description:
        "Single-cavity fully automatic servo blow molder engineered specifically for 15–20L PET returnable/single-use water gallons (400–600 BPH).",
    },
    "jim-bs2-20l": {
      name: "BS2-20L Twin Gallon Servo Automatic",
      subCategoryLabel: "BS Series Large Bottle Servo Models (5–20L)",
      dimensions: "Dual Station 20L (Neck 80 mm, Φ290×H480 mm) · 6.8×1.8×2.1 m",
      weight: "800–1,000 BPH · Rated 160 kW · 7,000 kg",
      description:
        "High-output dual-station 20L gallon blow molding machine (800–1,000 BPH) equipped with compact pitch-changing heating and optional air-recovery savings.",
    },
    "jim-ms-3l": {
      name: "MS-3L Semi-Automatic PET Blow Molding",
      subCategoryLabel: "MS Galon Semi-Automatic Blow Series",
      dimensions: "2 Cavities · Max 3L (Neck 18–38 mm, Φ140×H360 mm)",
      weight: "700–1,000 BPH · Rated 22 kW · 1,000 kg",
      description:
        "2-cavity semi-automatic PET stretch blow molding machine (22 kW) for containers up to 3L, paired with an economical infrared preform oven.",
    },
    "jim-ms-3l-twin": {
      name: "MS-3L-TWIN Semi-Automatic PET Blow Molding",
      subCategoryLabel: "MS Galon Semi-Automatic Blow Series",
      dimensions: "4 Cavities Twin Unit · Max 3L (Neck 18–38 mm)",
      weight: "1,400–2,000 BPH · Rated 30 kW · 1,200 kg",
      description:
        "Twin 4-cavity semi-automatic blow molding configuration doubling capacity to 1,400–2,000 BPH at a modest 30 kW rated power.",
    },
    "jim-ms4-1-5l": {
      name: "MS4-1.5L Semi-Automatic PET Blow Molding",
      subCategoryLabel: "MS Galon Semi-Automatic Blow Series",
      dimensions: "4 Cavities · Max 1.5L (Neck 18–38 mm, Φ105×H350 mm)",
      weight: "1,400–1,800 BPH · Rated 25 kW · 1,200 kg",
      description:
        "4-cavity semi-automatic blow molder for water, oil, and beverage bottles up to 1.5L achieving 1,400–1,800 BPH with easy mold setup.",
    },
    "jim-ms1-5l": {
      name: "MS1-5L Wide-Neck Semi-Automatic Blow Molding",
      subCategoryLabel: "MS Galon Semi-Automatic Blow Series",
      dimensions: "1 Cavity · Max 5L (Neck 18–95 mm, Φ190×H350 mm)",
      weight: "300–400 BPH · Rated 25 kW · 1,000 kg",
      description:
        "Single-cavity wide-mouth semi-automatic machine (18–95 mm neck) suited for 5L water bottles, cooking oil containers, and wide food jars.",
    },
    "jim-ms2-5l": {
      name: "MS2-5L Dual Wide-Neck Semi-Automatic Blow Molding",
      subCategoryLabel: "MS Galon Semi-Automatic Blow Series",
      dimensions: "2 Cavities · Max 5L (Neck 18–95 mm, Φ190×H350 mm)",
      weight: "500–700 BPH · Rated 30 kW · 1,200 kg",
      description:
        "2-cavity wide-neck semi-automatic blow molder (18–95 mm neck) delivering 500–700 BPH for 5L water jugs and wide-mouth PET jars.",
    },
    "jim-ms1-10l": {
      name: "MS1-10L Heavy Gallon Semi-Automatic Blow Molding",
      subCategoryLabel: "MS Galon Semi-Automatic Blow Series",
      dimensions: "1 Cavity · Max 10L (Neck 38–120 mm, Φ200×H420 mm)",
      weight: "300–400 BPH · Rated 30 kW · 1,100 kg",
      description:
        "Extra-wide-neck semi-automatic blow molding machine (38–120 mm neck) for 10L large jugs and industrial bulk containers (300–400 BPH).",
    },
    "jim-ms-20l": {
      name: "MS-20L 5-Gallon Semi-Automatic Blow Molding",
      subCategoryLabel: "MS Galon Semi-Automatic Blow Series",
      dimensions: "1 Cavity · Max 20L (Neck 38–120 mm, Φ300×H550 mm)",
      weight: "60–240 BPH · Rated 50 kW · 1,450 kg",
      description:
        "Heavy-duty 20L / 5-gallon barrel semi-automatic blow molding system (Φ300 × H550 mm, 50 kW) designed for drinking water plants.",
    },
    "jim-max2-5l": {
      name: "MAX2-5L Full Electric Blow Molding",
      subCategoryLabel: "Max Series Full Electric Saving (5–20L)",
      dimensions: "2 Cavities · Max 5L (Neck 55 mm, Φ180×H350 mm) · 5.2×2.0×2.4 m",
      weight: "2,200 BPH · Rated 75 kW (Consuming 48 kW) · 6,800 kg",
      description:
        "2-cavity all-electric energy-saving blow molder for 5L containers (2,200 BPH, 200 mm bottle pitch, 48 kW running power, 25–35 bar blowing).",
    },
    "jim-max3-5l": {
      name: "MAX3-5L Full Electric Blow Molding",
      subCategoryLabel: "Max Series Full Electric Saving (5–20L)",
      dimensions: "3 Cavities · Max 5L (Neck 55 mm, Φ180×H350 mm) · 6.3×2.0×2.4 m",
      weight: "3,400 BPH · Rated 110 kW (Consuming 60 kW) · 8,200 kg",
      description:
        "3-cavity full-electric 5L bottle blowing unit yielding 3,400 BPH with 60 kW consuming load and 8 HP chiller cooling loop.",
    },
    "jim-max4-5l": {
      name: "MAX4-5L Full Electric Blow Molding",
      subCategoryLabel: "Max Series Full Electric Saving (5–20L)",
      dimensions: "4 Cavities · Max 5L (Neck 55 mm, Φ180×H350 mm) · 8.8×2.0×2.4 m",
      weight: "4,400 BPH · Rated 145 kW (Consuming 72 kW) · 9,800 kg",
      description:
        "4-cavity oil-free electric blow molding machine engineered for high-output 5L water and cooking oil bottles at 4,400 BPH.",
    },
    "jim-max6-5l": {
      name: "MAX6-5L Full Electric Blow Molding",
      subCategoryLabel: "Max Series Full Electric Saving (5–20L)",
      dimensions: "6 Cavities · Max 5L (Neck 55 mm, Φ180×H350 mm) · 9.8×2.0×2.4 m",
      weight: "6,000 BPH · Rated 162 kW (Consuming 85 kW) · 11,500 kg",
      description:
        "Flagship 6-cavity all-electric 5L model achieving 6,000 BPH (85 kW running power, 15 HP chiller) for high-volume industrial packaging.",
    },
    "jim-injection-molding": {
      name: "PET Preform Injection Molding System",
      subCategoryLabel: "PET Preform Injection Molding System",
      dimensions: "High-Speed Clamping +60% · High-Speed Ejector +50%",
      weight: "Electromelt Plasticizing Unit · Energy Saving >15%",
      description:
        "Dedicated high-speed PET preform injection molding system boosting clamping speed >60% and ejector speed >50%, equipped with an Electromelt unit cutting energy draw >15%.",
    },
    "jim-max6-0-7l": {
      name: "MAX6-0.7L Full Electric Ultra-High Speed",
      subCategoryLabel: "Max Series Full Electric Saving (< 2.5L)",
      dimensions: "6 Cavities · Max 0.7L (Φ70×H300 mm, Pitch 76 mm) · 5.6×2.0×2.4 m",
      weight: "13,000 BPH · Rated 90 kW (Avg 36 kW) · 6,800 kg",
      description:
        "All-electric 6-cavity model outputting 13,000 BPH for ≤0.7L bottles (30 mm max neck) while drawing just 36 kW running power.",
    },
    "jim-max8-0-7l": {
      name: "MAX8-0.7L Full Electric Ultra-High Speed",
      subCategoryLabel: "Max Series Full Electric Saving (< 2.5L)",
      dimensions: "8 Cavities · Max 0.7L (Φ70×H300 mm) · 6.2×2.0×2.4 m",
      weight: "17,000 BPH · Rated 105 kW (Avg 42 kW) · 7,500 kg",
      description:
        "8-cavity full-electric bottle blower producing 17,000 BPH of 0.7L water/beverage bottles (38 mm oven pitch, 42 kW running draw).",
    },
    "jim-max10-0-7l": {
      name: "MAX10-0.7L Full Electric Ultra-High Speed",
      subCategoryLabel: "Max Series Full Electric Saving (< 2.5L)",
      dimensions: "10 Cavities · Max 0.7L (Φ70×H300 mm) · 6.8×2.0×2.4 m",
      weight: "20,000 BPH · Rated 121 kW (Avg 48 kW) · 8,200 kg",
      description:
        "10-cavity electric blow molder outputting 20,000 BPH for 330–700 ml beverage lines with 48 kW average consumption.",
    },
    "jim-max12-0-7l": {
      name: "MAX12-0.7L Full Electric Ultra-High Speed",
      subCategoryLabel: "Max Series Full Electric Saving (< 2.5L)",
      dimensions: "12 Cavities · Max 0.7L (Φ70×H300 mm) · 7.5×2.0×2.4 m",
      weight: "24,000 BPH · Rated 145 kW (Avg 58 kW) · 9,600 kg",
      description:
        "Highest-speed 12-cavity Max Series unit delivering 24,000 BPH at 58 kW average power draw for mega bottling lines.",
    },
    "jim-max6-1-5l": {
      name: "MAX6-1.5L Full Electric Energy Saving",
      subCategoryLabel: "Max Series Full Electric Saving (< 2.5L)",
      dimensions: "6 Cavities · Max 1.5L (Φ98×H350 mm, Pitch 105 mm) · 6.2×2.0×2.4 m",
      weight: "9,000–13,000 BPH · Rated 105 kW (Avg 52 kW) · 7,500 kg",
      description:
        "6-cavity full-electric blower for 1.5L bottles (9,000–13,000 BPH, 52 kW consumption) engineered for fast, oil-free precision molding.",
    },
    "jim-max8-1-5l": {
      name: "MAX8-1.5L Full Electric Energy Saving",
      subCategoryLabel: "Max Series Full Electric Saving (< 2.5L)",
      dimensions: "8 Cavities · Max 1.5L (Φ98×H350 mm) · 7.5×2.0×2.4 m",
      weight: "11,000–16,000 BPH · Rated 145 kW (Avg 72 kW) · 9,600 kg",
      description:
        "8-cavity all-electric 1.5L blow molder hitting 11,000–16,000 BPH with zoned IR heating and 72 kW consumption.",
    },
    "jim-max10-1-5l": {
      name: "MAX10-1.5L Full Electric Energy Saving",
      subCategoryLabel: "Max Series Full Electric Saving (< 2.5L)",
      dimensions: "10 Cavities · Max 1.5L (Φ98×H350 mm) · 8.2×2.0×2.4 m",
      weight: "14,000–18,000 BPH · Rated 170 kW (Avg 86 kW) · 10,500 kg",
      description:
        "10-cavity 1.5L full-electric unit delivering 14,000–18,000 BPH for large-scale bottled water & juice facilities.",
    },
    "jim-max4-2-5l": {
      name: "MAX4-2.5L Full Electric Energy Saving",
      subCategoryLabel: "Max Series Full Electric Saving (< 2.5L)",
      dimensions: "4 Cavities · Max 2.5L (Φ120×H350 mm, Pitch 130 mm) · 6.2×2.0×2.4 m",
      weight: "7,000–9,000 BPH · Rated 105 kW (Avg 52 kW) · 7,500 kg",
      description:
        "4-cavity electric machine tailored for bottles up to 2.5L (Φ120 mm, 7,000–9,000 BPH) with 52 kW running power.",
    },
    "jim-max6-2-5l": {
      name: "MAX6-2.5L Full Electric Energy Saving",
      subCategoryLabel: "Max Series Full Electric Saving (< 2.5L)",
      dimensions: "6 Cavities · Max 2.5L (Φ120×H350 mm) · 7.5×2.0×2.4 m",
      weight: "8,500–11,000 BPH · Rated 145 kW (Avg 72 kW) · 9,600 kg",
      description:
        "6-cavity all-electric 2.5L bottle blow molding unit reaching 8,500–11,000 BPH with ultra-low noise and stable preform pitch.",
    },
    "jim-max8-2-5l": {
      name: "MAX8-2.5L Full Electric Energy Saving",
      subCategoryLabel: "Max Series Full Electric Saving (< 2.5L)",
      dimensions: "8 Cavities · Max 2.5L (Φ120×H350 mm) · 8.2×2.0×2.4 m",
      weight: "11,000–14,000 BPH · Rated 170 kW (Avg 86 kW) · 10,500 kg",
      description:
        "Top-output 8-cavity 2.5L electric blow molder generating 11,000–14,000 BPH without hydraulic oil contamination.",
    },
    "jim-mp55d": {
      name: "MP55D Extrusion Blow Molding Machine",
      subCategoryLabel: "MP55D / MP70D / MP80D Extrusion Blow",
      dimensions: "1–6 Die Heads · Center Distance 50–140 mm",
      weight: "Container Volume 0.02L – 2L · 3/4 Tie-Bar Direct Locking",
      description:
        "MP55D extrusion blow molding machine featuring 3–4 tie-bar direct locking and graphite copper sleeves, supporting 1 to 6 die heads from 2L down to 0.02L bottles.",
    },
    "jim-mp70d": {
      name: "MP70D Extrusion Blow Molding Machine",
      subCategoryLabel: "MP55D / MP70D / MP80D Extrusion Blow",
      dimensions: "1–6 Die Heads · Center Distance 60–160 mm",
      weight: "Container Volume 0.1L – 5L · Easy Scrap Collection",
      description:
        "MP70D extrusion blow molder supporting 1–6 die heads (0.1L to 5L HDPE/PP containers) ideal for lubricant oil cans, dairy bottles, cosmetics, and chemical packaging.",
    },
    "jim-mp80d": {
      name: "MP80D Extrusion Blow Molding Machine",
      subCategoryLabel: "MP55D / MP70D / MP80D Extrusion Blow",
      dimensions: "1–6 Die Heads · Center Distance 70–200 mm",
      weight: "Container Volume 0.1L – 10L · Heavy-Duty Tie-Bar Frame",
      description:
        "MP80D heavy extrusion blow molding machine handling containers up to 10L (1 die head) or multi-head high output (0.1L–3L, CD 70–200 mm) with simple installation.",
    },
  },
  zh: {
    "jim-eco2-2l": {
      name: "ECO2-2L 经济型伺服全自动吹瓶机",
      subCategoryLabel: "ECO 经济型伺服全自动系列",
      dimensions: "2 模腔 · 最大 2 L（Φ105×H330 mm）· 2.92 × 2.0 × 2.25 m",
      weight: "1,800–2,200 BPH · 装机 60 kW（实耗 35 kW）· 2,750 kg",
      description:
        "两腔伺服控制全自动 PET 吹瓶机（模距 120 mm，瓶口 18–38 mm），上坯提速 20%、高频红外加热节能 30–50%，抽屉式换模仅需半小时。",
    },
    "jim-eco4-2l": {
      name: "ECO4-2L 经济型伺服全自动吹瓶机",
      subCategoryLabel: "ECO 经济型伺服全自动系列",
      dimensions: "4 模腔 · 最大 2 L（Φ105×H330 mm）· 3.65 × 2.0 × 2.25 m",
      weight: "3,500–4,500 BPH · 装机 80 kW（实耗 45 kW）· 3,600 kg",
      description:
        "四腔全自动伺服吹瓶机（模距 114.3 mm，产能 3,500–4,500 BPH），各层红外灯管独立控温，适配 2L 以下矿泉水、饮料与日化 PET 瓶。",
    },
    "jim-eco6-0-7l": {
      name: "ECO6-0.7L 经济型伺服全自动吹瓶机",
      subCategoryLabel: "ECO 经济型伺服全自动系列",
      dimensions: "6 模腔 · 最大 700 ml（Φ69×H250 mm）· 4.2 × 2.0 × 2.45 m",
      weight: "6,000–7,000 BPH · 装机 85 kW（实耗 40 kW）· 4,500 kg",
      description:
        "专为 700 ml 以下中小瓶型打造的 6 腔紧凑机型（模距 76.2 mm），产能 6,000–7,000 BPH 且运行实耗仅 40 kW。",
    },
    "jim-eco6-2l": {
      name: "ECO6-2L 经济型伺服全自动吹瓶机",
      subCategoryLabel: "ECO 经济型伺服全自动系列",
      dimensions: "6 模腔 · 最大 2 L（Φ105×H330 mm）· 5.85 × 2.27 × 2.48 m",
      weight: "5,500–6,000 BPH · 装机 140 kW（实耗 65 kW）· 8,000 kg",
      description:
        "六腔大瓶型 ECO 系列吹瓶主机（模距 114.3 mm），每小时稳定输出 5,500–6,000 支最大 2L PET 瓶，满足中大型饮品线需求。",
    },
    "jim-turbo2-2l": {
      name: "TURBO2-2L 全伺服高速吹瓶机",
      subCategoryLabel: "TURBO 全伺服高速吹瓶系列",
      dimensions: "2 模腔 · 最大 2 L（Φ105×H330 mm）· 2.92 × 2.0 × 2.4 m",
      weight: "2,200–2,800 BPH · 装机 60 kW（实耗 40 kW）· 2,850 kg",
      description:
        "两腔全伺服高速机，采用先进 PTO 脉冲定位模块控制送坯、移位、锁模与拉伸四大结构，速度更快、抗干扰能力强，产能 2,200–2,800 BPH。",
    },
    "jim-turbo4-2l": {
      name: "TURBO4-2L 全伺服高速吹瓶机",
      subCategoryLabel: "TURBO 全伺服高速吹瓶系列",
      dimensions: "4 模腔 · 最大 2 L（Φ105×H330 mm）· 3.65 × 2.15 × 2.45 m",
      weight: "4,500–5,500 BPH · 装机 80 kW（实耗 50 kW）· 5,000 kg",
      description:
        "四腔全伺服高响应吹瓶机（模距 114.3 mm），产能 4,500–5,500 BPH，运行低噪平稳、定位精准。",
    },
    "jim-turbo6-0-7l": {
      name: "TURBO6-0.7L 全伺服高速吹瓶机",
      subCategoryLabel: "TURBO 全伺服高速吹瓶系列",
      dimensions: "6 模腔 · 最大 700 ml（Φ70×H260 mm）· 4.3 × 2.15 × 2.25 m",
      weight: "9,000–10,000 BPH · 装机 80 kW（实耗 45 kW）· 5,500 kg",
      description:
        "针对 500–700 ml 瓶装水的 6 腔全伺服高速机型，单小时稳定产出 9,000–10,000 BPH，运行实耗仅 45 kW。",
    },
    "jim-turbo6-2l": {
      name: "TURBO6-2L 全伺服高速吹瓶机",
      subCategoryLabel: "TURBO 全伺服高速吹瓶系列",
      dimensions: "6 模腔 · 最大 2 L（Φ105×H330 mm）· 5.85 × 2.2 × 2.3 m",
      weight: "6,500–8,000 BPH · 装机 140 kW（实耗 70 kW）· 8,000 kg",
      description:
        "六腔 2L 瓶全伺服高速吹瓶机（瓶口 18–38 mm），每小时可吹制 6,500–8,000 瓶，适配中大瓶饮料和纯净水产线。",
    },
    "jim-turbo9-0-7l": {
      name: "TURBO9-0.7L 九腔全伺服高速吹瓶机",
      subCategoryLabel: "TURBO 全伺服高速吹瓶系列",
      dimensions: "9 模腔 · 最大 700 ml（Φ70×H260 mm）· 5.85 × 2.2 × 2.3 m",
      weight: "12,500–13,000 BPH · 装机 145 kW（实耗 76 kW）· 8,000 kg",
      description:
        "TURBO 系列旗舰 9 模腔高速机（模距 76.2 mm），500–700 ml 瓶产能高达 12,500–13,000 BPH，兼顾高速与低噪音。",
    },
    "jim-bs2-5l": {
      name: "BS2-5L 大瓶伺服全自动吹瓶机",
      subCategoryLabel: "BS 大瓶伺服全自动吹瓶系列 (5–20L)",
      dimensions: "2 模腔 · 最大 5 L（瓶口 60 mm，Φ200×H350 mm）· 3.5×2.35×2.45 m",
      weight: "1,300–1,500 BPH · 装机 110 kW · 4,500 kg",
      description:
        "两腔 5L 伺服大瓶吹瓶机，采用先密集加热再变距扩距进模设计，缩短烘箱节能，并可选配高压气回收降低空压机能耗。",
    },
    "jim-bs2-10l": {
      name: "BS2-10L 大瓶伺服全自动吹瓶机",
      subCategoryLabel: "BS 大瓶伺服全自动吹瓶系列 (5–20L)",
      dimensions: "2 模腔 · 最大 12 L（瓶口 80 mm，Φ210×H430 mm）· 5.1×2.0×2.6 m",
      weight: "1,000–1,500 BPH · 装机 130 kW · 5,000 kg",
      description:
        "两腔 10–12L 大容量塑料桶/瓶全自动伺服吹瓶机（最大口径 80 mm），产能 1,000–1,500 BPH，合模平稳静音。",
    },
    "jim-bs1-20l": {
      name: "BS1-20L 单腔全自动大桶吹瓶机",
      subCategoryLabel: "BS 大瓶伺服全自动吹瓶系列 (5–20L)",
      dimensions: "1 模腔 · 最大 20 L（瓶口 80 mm，Φ290×H480 mm）· 3.7×1.5×2.1 m",
      weight: "400–600 BPH · 装机 90 kW · 4,000 kg",
      description:
        "专为 15–20L 饮用水大桶设计的单腔伺服全自动吹瓶机，产能 400–600 BPH，机身结构紧凑、节能高效。",
    },
    "jim-bs2-20l": {
      name: "BS2-20L 双工位全自动大桶吹瓶机",
      subCategoryLabel: "BS 大瓶伺服全自动吹瓶系列 (5–20L)",
      dimensions: "20 L 双工位（瓶口 80 mm，Φ290×H480 mm）· 6.8×1.8×2.1 m",
      weight: "800–1,000 BPH · 装机 160 kW · 7,000 kg",
      description:
        "高产型 20L 饮水桶全自动伺服机型（800–1,000 BPH），集成变距省电烘箱与可选高压废气回收节能模块。",
    },
    "jim-ms-3l": {
      name: "MS-3L 半自动塑料吹瓶机",
      subCategoryLabel: "MS 半自动广口瓶/桶装水吹瓶系列",
      dimensions: "2 模腔 · 最大 3 L（瓶口 18–38 mm，Φ140×H360 mm）",
      weight: "700–1,000 BPH · 装机 22 kW · 1,000 kg",
      description:
        "两腔经济实用型半自动 PET 吹瓶机（22 kW），主机与独立红外加温炉配合稳定产出 3L 以下各类饮料与调味品瓶。",
    },
    "jim-ms-3l-twin": {
      name: "MS-3L-TWIN 双机头半自动吹瓶机",
      subCategoryLabel: "MS 半自动广口瓶/桶装水吹瓶系列",
      dimensions: "4 模腔双机联动 · 最大 3 L（瓶口 18–38 mm）",
      weight: "1,400–2,000 BPH · 装机 30 kW · 1,200 kg",
      description:
        "4 模腔双组配置将产能提升至 1,400–2,000 BPH，装机总功率仅 30 kW，性价比极高。",
    },
    "jim-ms4-1-5l": {
      name: "MS4-1.5L 四腔半自动吹瓶机",
      subCategoryLabel: "MS 半自动广口瓶/桶装水吹瓶系列",
      dimensions: "4 模腔 · 最大 1.5 L（瓶口 18–38 mm，Φ105×H350 mm）",
      weight: "1,400–1,800 BPH · 装机 25 kW · 1,200 kg",
      description:
        "面向 1.5L 饮用水、油脂与糖浆瓶的四腔半自动吹瓶机，产出 1,400–1,800 BPH，安装操作简便。",
    },
    "jim-ms1-5l": {
      name: "MS1-5L 大口径半自动吹瓶机",
      subCategoryLabel: "MS 半自动广口瓶/桶装水吹瓶系列",
      dimensions: "1 模腔 · 最大 5 L（瓶口 18–95 mm，Φ190×H350 mm）",
      weight: "300–400 BPH · 装机 25 kW · 1,000 kg",
      description:
        "单腔大口径（最高 95 mm 瓶口）半自动机型，适用于 5L 矿泉水壶、食用油桶及广口食品 PET 罐。",
    },
    "jim-ms2-5l": {
      name: "MS2-5L 双腔大口径半自动吹瓶机",
      subCategoryLabel: "MS 半自动广口瓶/桶装水吹瓶系列",
      dimensions: "2 模腔 · 最大 5 L（瓶口 18–95 mm，Φ190×H350 mm）",
      weight: "500–700 BPH · 装机 30 kW · 1,200 kg",
      description:
        "两腔 5L 大口径半自动吹瓶机（500–700 BPH），满足家庭装饮用水与广口宠物零食罐连续成型。",
    },
    "jim-ms1-10l": {
      name: "MS1-10L 超大口径 10L 半自动吹瓶机",
      subCategoryLabel: "MS 半自动广口瓶/桶装水吹瓶系列",
      dimensions: "1 模腔 · 最大 10 L（瓶口 38–120 mm，Φ200×H420 mm）",
      weight: "300–400 BPH · 装机 30 kW · 1,100 kg",
      description:
        "支持 38–120 mm 超大瓶口的 10 升水桶及大广口桶专用半自动吹瓶机，产能 300–400 BPH。",
    },
    "jim-ms-20l": {
      name: "MS-20L 5 加仑桶装水半自动吹瓶机",
      subCategoryLabel: "MS 半自动广口瓶/桶装水吹瓶系列",
      dimensions: "1 模腔 · 最大 20 L（瓶口 38–120 mm，Φ300×H550 mm）",
      weight: "60–240 BPH · 装机 50 kW · 1,450 kg",
      description:
        "专为 5 加仑（20 升，最大瓶高 550 mm）大桶水桶打造的重载型半自动吹瓶系统（50 kW）。",
    },
    "jim-max2-5l": {
      name: "MAX2-5L 全电动节能大瓶吹瓶机",
      subCategoryLabel: "MAX 大瓶全电动节能吹瓶系列 (5–20L)",
      dimensions: "2 模腔 · 最大 5 L（瓶口 55 mm，Φ180×H350 mm）· 5.2×2.0×2.4 m",
      weight: "2,200 BPH · 装机 75 kW（实耗 48 kW）· 6,800 kg",
      description:
        "两腔全电动 5L 高效吹瓶机（产能 2,200 BPH，瓶距 200 mm），无液压污染且实际运行功耗仅 48 kW。",
    },
    "jim-max3-5l": {
      name: "MAX3-5L 全电动节能大瓶吹瓶机",
      subCategoryLabel: "MAX 大瓶全电动节能吹瓶系列 (5–20L)",
      dimensions: "3 模腔 · 最大 5 L（瓶口 55 mm，Φ180×H350 mm）· 6.3×2.0×2.4 m",
      weight: "3,400 BPH · 装机 110 kW（实耗 60 kW）· 8,200 kg",
      description:
        "三腔全电动 5L 大瓶吹瓶机，小时产量达 3,400 BPH，适配 8 HP 冷水机组与 60 kW 低能耗运转。",
    },
    "jim-max4-5l": {
      name: "MAX4-5L 全电动节能大瓶吹瓶机",
      subCategoryLabel: "MAX 大瓶全电动节能吹瓶系列 (5–20L)",
      dimensions: "4 模腔 · 最大 5 L（瓶口 55 mm，Φ180×H350 mm）· 8.8×2.0×2.4 m",
      weight: "4,400 BPH · 装机 145 kW（实耗 72 kW）· 9,800 kg",
      description:
        "四腔全电动高速大瓶机，专用于 5L 纯净水桶与食用油瓶连续洁净吹制（4,400 BPH，实耗 72 kW）。",
    },
    "jim-max6-5l": {
      name: "MAX6-5L 六腔全电动节能大瓶吹瓶机",
      subCategoryLabel: "MAX 大瓶全电动节能吹瓶系列 (5–20L)",
      dimensions: "6 模腔 · 最大 5 L（瓶口 55 mm，Φ180×H350 mm）· 9.8×2.0×2.4 m",
      weight: "6,000 BPH · 装机 162 kW（实耗 85 kW）· 11,500 kg",
      description:
        "6 模腔旗舰级 5L 全电动吹瓶主机，产能达 6,000 BPH，配备 15 HP 冷却系统与 85 kW 高效节能运行。",
    },
    "jim-injection-molding": {
      name: "高速 PET 瓶胚专用注塑成型系统",
      subCategoryLabel: "高速 PET 瓶胚注塑系统",
      dimensions: "高速合模结构提速 60%+ · 高速顶出提速 50%+",
      weight: "Electromelt 高效塑化组件 · 节能 >15%",
      description:
        "专为 PET 瓶胚研发的高速注塑机系统，合模速度提升 60% 以上、顶出速度提升 50% 以上，并采用 Electromelt 塑化技术实现 >15% 综合节能。",
    },
    "jim-max6-0-7l": {
      name: "MAX6-0.7L 全电动超高速吹瓶机",
      subCategoryLabel: "MAX 小瓶全电动高效节能系列 (< 2.5L)",
      dimensions: "6 模腔 · 最大 0.7 L（Φ70×H300 mm，瓶距 76 mm）· 5.6×2.0×2.4 m",
      weight: "13,000 BPH · 装机 90 kW（实耗 36 kW）· 6,800 kg",
      description:
        "6 腔全电动小瓶高速机（≤0.7 L），单小时理论产能 13,000 BPH，实际功耗仅 36 kW，节能表现卓越。",
    },
    "jim-max8-0-7l": {
      name: "MAX8-0.7L 全电动超高速吹瓶机",
      subCategoryLabel: "MAX 小瓶全电动高效节能系列 (< 2.5L)",
      dimensions: "8 模腔 · 最大 0.7 L（Φ70×H300 mm）· 6.2×2.0×2.4 m",
      weight: "17,000 BPH · 装机 105 kW（实耗 42 kW）· 7,500 kg",
      description:
        "8 腔 0.7L 全电动高速吹瓶机，炉距 38 mm 紧凑加热，产能 17,000 BPH 而实耗电力仅 42 kW。",
    },
    "jim-max10-0-7l": {
      name: "MAX10-0.7L 全电动超高速吹瓶机",
      subCategoryLabel: "MAX 小瓶全电动高效节能系列 (< 2.5L)",
      dimensions: "10 模腔 · 最大 0.7 L（Φ70×H300 mm）· 6.8×2.0×2.4 m",
      weight: "20,000 BPH · 装机 121 kW（实耗 48 kW）· 8,200 kg",
      description:
        "10 模腔超高速全电动吹瓶主机，输出 20,000 BPH 面向大规模 330–700 ml 矿泉水与饮料灌装连线。",
    },
    "jim-max12-0-7l": {
      name: "MAX12-0.7L 十二腔超高速全电动吹瓶机",
      subCategoryLabel: "MAX 小瓶全电动高效节能系列 (< 2.5L)",
      dimensions: "12 模腔 · 最大 0.7 L（Φ70×H300 mm）· 7.5×2.0×2.4 m",
      weight: "24,000 BPH · 装机 145 kW（实耗 58 kW）· 9,600 kg",
      description:
        "12 腔最高速小瓶全电动旗舰，小时产能高达 24,000 BPH（实耗 58 kW，15 HP 冷水机），适合大型饮品旗舰工厂。",
    },
    "jim-max6-1-5l": {
      name: "MAX6-1.5L 全电动节能吹瓶机",
      subCategoryLabel: "MAX 小瓶全电动高效节能系列 (< 2.5L)",
      dimensions: "6 模腔 · 最大 1.5 L（Φ98×H350 mm，瓶距 105 mm）· 6.2×2.0×2.4 m",
      weight: "9,000–13,000 BPH · 装机 105 kW（实耗 52 kW）· 7,500 kg",
      description:
        "6 腔 1.5L 全电动吹瓶机，兼具无油清洁传动与 9,000–13,000 BPH 高产能（实耗 52 kW）。",
    },
    "jim-max8-1-5l": {
      name: "MAX8-1.5L 全电动节能吹瓶机",
      subCategoryLabel: "MAX 小瓶全电动高效节能系列 (< 2.5L)",
      dimensions: "8 模腔 · 最大 1.5 L（Φ98×H350 mm）· 7.5×2.0×2.4 m",
      weight: "11,000–16,000 BPH · 装机 145 kW（实耗 72 kW）· 9,600 kg",
      description:
        "8 腔 1.5L 全电动高效机（11,000–16,000 BPH），采用密距精密红外烘箱并配备 15 HP 冷却系统。",
    },
    "jim-max10-1-5l": {
      name: "MAX10-1.5L 全电动节能吹瓶机",
      subCategoryLabel: "MAX 小瓶全电动高效节能系列 (< 2.5L)",
      dimensions: "10 模腔 · 最大 1.5 L（Φ98×H350 mm）· 8.2×2.0×2.4 m",
      weight: "14,000–18,000 BPH · 装机 170 kW（实耗 86 kW）· 10,500 kg",
      description:
        "10 腔 1.5L 大包装超高速全电动主机，小时产量 14,000–18,000 BPH，确保大瓶水与茶饮料连线稳定供瓶。",
    },
    "jim-max4-2-5l": {
      name: "MAX4-2.5L 全电动节能吹瓶机",
      subCategoryLabel: "MAX 小瓶全电动高效节能系列 (< 2.5L)",
      dimensions: "4 模腔 · 最大 2.5 L（Φ120×H350 mm，瓶距 130 mm）· 6.2×2.0×2.4 m",
      weight: "7,000–9,000 BPH · 装机 105 kW（实耗 52 kW）· 7,500 kg",
      description:
        "4 腔全电动 2.5L 瓶机，支持最大瓶径 120 mm、瓶高 350 mm，输出 7,000–9,000 BPH。",
    },
    "jim-max6-2-5l": {
      name: "MAX6-2.5L 全电动节能吹瓶机",
      subCategoryLabel: "MAX 小瓶全电动高效节能系列 (< 2.5L)",
      dimensions: "6 模腔 · 最大 2.5 L（Φ120×H350 mm）· 7.5×2.0×2.4 m",
      weight: "8,500–11,000 BPH · 装机 145 kW（实耗 72 kW）· 9,600 kg",
      description:
        "6 腔 2–2.5L 全电动吹瓶机（8,500–11,000 BPH，实耗 72 kW），平稳静音且免液压维护。",
    },
    "jim-max8-2-5l": {
      name: "MAX8-2.5L 全电动节能吹瓶机",
      subCategoryLabel: "MAX 小瓶全电动高效节能系列 (< 2.5L)",
      dimensions: "8 模腔 · 最大 2.5 L（Φ120×H350 mm）· 8.2×2.0×2.4 m",
      weight: "11,000–14,000 BPH · 装机 170 kW（实耗 86 kW）· 10,500 kg",
      description:
        "8 腔最高产 2.5L 全电动机型，产能 11,000–14,000 BPH（130 mm 瓶距），专为大型汽水与瓶装水产线打造。",
    },
    "jim-mp55d": {
      name: "MP55D 多模头挤出中空吹塑机",
      subCategoryLabel: "MP55D / MP70D / MP80D 挤出中空吹塑系列",
      dimensions: "1–6 模头 · 中心距 50–140 mm",
      weight: "成型容积 0.02 L – 2 L · 三/四杆直锁模结构",
      description:
        "MP55D 挤出吹塑机采用三杆/四杆直锁与直线导轨+石墨铜套设计，可配置 1 至 6 个模头，灵活吹制 0.02 L 至 2 L 各型瓶罐。",
    },
    "jim-mp70d": {
      name: "MP70D 多模头挤出中空吹塑机",
      subCategoryLabel: "MP55D / MP70D / MP80D 挤出中空吹塑系列",
      dimensions: "1–6 模头 · 中心距 60–160 mm",
      weight: "成型容积 0.1 L – 5 L · 自动废边收集便捷",
      description:
        "MP70D 挤出中空吹塑机覆盖 0.1 L（6 模头）至 5 L（单模头）容器成型，稳定耐用于机油壶、化学品桶与日化瓶生产。",
    },
    "jim-mp80d": {
      name: "MP80D 多模头挤出中空吹塑机",
      subCategoryLabel: "MP55D / MP70D / MP80D 挤出中空吹塑系列",
      dimensions: "1–6 模头 · 中心距 70–200 mm",
      weight: "成型容积 0.1 L – 10 L · 高刚性拉杆机身",
      description:
        "MP80D 重载挤出吹塑主机，最大可成型 10 升（单模头）或 2–6 模头高效并发（0.1–3 L，中心距 70–200 mm），运行稳定、安装便捷。",
    },
  },
};
