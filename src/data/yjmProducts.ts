import type { GalleryProductItem } from "./asiaGroupData";
import type { Locale } from "@/i18n/LanguageContext";

export type YjmCategoryId =
  | "yjm-prep-sterilization"
  | "yjm-combiblock-water"
  | "yjm-monobloc-beverage"
  | "yjm-canning-mixer"
  | "yjm-unscrambler-labeling-shrink"
  | "yjm-end-of-line-conveyor"
  | "yjm-turnkey-lines";

export interface YjmCategoryMeta {
  id: YjmCategoryId;
  count: number;
  name: Record<Locale, string>;
  subtitle: Record<Locale, string>;
}

export const YJM_CATEGORIES: YjmCategoryMeta[] = [
  {
    id: "yjm-prep-sterilization",
    count: 8,
    name: {
      id: "Pra-Proses, Ekstraksi & Sterilisasi",
      en: "Pre-Processing, Extraction & Sterilization",
      zh: "前处理、萃取与杀菌系统",
    },
    subtitle: {
      id: "Sistem ekstraksi teh, pelarutan gula, sterilisasi UHT pelat/pipa, tangki formulasi, CIP, inverse sterilizer & cooling tunnel",
      en: "Tea extraction, soluble sugar, UHT plate/pipe sterilizers, preparation pipelines, CIP, inverse bottle sterilizers & cooling tunnels",
      zh: "茶叶萃取、溶糖、板式/管式UHT杀菌机、管道调配、CIP清洗、倒瓶杀菌机及喷淋冷却隧道",
    },
  },
  {
    id: "yjm-combiblock-water",
    count: 7,
    name: {
      id: "Combiblock & Lini Pengisian Air",
      en: "Combiblock & Water Filling Lines",
      zh: "吹灌旋一体机及桶装/瓶装水生产线",
    },
    subtitle: {
      id: "Blow-Fill-Cap Combiblock, lini ultra-clean, monobloc linear 3–18L serta unit lengkap seri QGF galon 3/5 gallon",
      en: "Blow-Fill-Cap Combiblock, ultra-clean lines, 3–18L linear monobloc & complete QGF 3/5 gallon barrel equipment",
      zh: "吹灌旋一体机、超洁净中温线、3–18L大瓶水直线式三合一机及QGF系列3/5加仑桶装水设备",
    },
  },
  {
    id: "yjm-monobloc-beverage",
    count: 4,
    name: {
      id: "Monobloc 3-in-1 (Hot Fill, Pulp & Soda)",
      en: "3-in-1 Monoblocs (Hot Fill, Pulp & CSD)",
      zh: "三合一灌装机（热灌装、果肉与含气饮料）",
    },
    subtitle: {
      id: "Mesin cuci-isi-tutup otomatis untuk minuman teh/jus hot-fill PET & kaca, minuman berbulir (pulp), serta minuman berkarbonasi & bir",
      en: "Automatic rinsing-filling-capping monoblocs for PET/glass hot-fill juice & tea, pulp drinks, carbonated soft drinks & beer",
      zh: "适用于PET/玻璃瓶茶果汁热灌装、果肉饮料、含气碳酸饮料及啤酒的全自动冲洗-灌装-封口三合一机",
    },
  },
  {
    id: "yjm-canning-mixer",
    count: 3,
    name: {
      id: "Lini Kaleng & Mixer Minuman",
      en: "Can Filling Lines & Drinks Mixer",
      zh: "易拉罐灌装线及饮料混合机",
    },
    subtitle: {
      id: "Lini pengisian & penutupan kaleng aluminium 200–209 (karbonasi maupun non-karbonasi) serta drinks mixer deoksidasi vakum",
      en: "Non-carbonated & carbonated beverage can filling-seaming lines (200–209 cans) and vacuum deoxidation drinks mixer",
      zh: "含气及不含气易拉罐灌装封盖生产线（200–209罐型）与真空脱氧精密饮料混合机",
    },
  },
  {
    id: "yjm-unscrambler-labeling-shrink",
    count: 9,
    name: {
      id: "Unscrambler, Coding, Labeling & Shrink",
      en: "Unscrambler, Coding, Labeling & Shrink",
      zh: "理瓶机、喷码机、贴标套标机及热收缩包装机",
    },
    subtitle: {
      id: "Mesin pengatur botol PLP-200A, code printer laser & CIJ, 4 tipe labeling machine serta shrink wrapping ZP-250A & ZP-350A",
      en: "PLP-200A bottle unscrambler, laser & CIJ code printers, 4 automatic labeling machines & ZP-250A / ZP-350A shrink wrappers",
      zh: "PLP-200A全自动理瓶机、激光/喷墨喷码机、四类自动贴标套标机以及ZP-250A/ZP-350A热收缩包装机",
    },
  },
  {
    id: "yjm-end-of-line-conveyor",
    count: 6,
    name: {
      id: "Carton Packer, Palletizer & Konveyor",
      en: "Carton Packer, Palletizer & Conveyors",
      zh: "装箱机、码垛机、缠绕机与瓶装输送系统",
    },
    subtitle: {
      id: "Drop-type carton packer, low-position & robot palletizer ZPMD-05, online stretch wrapper, konveyor botol isi & air conveyor PET",
      en: "Drop-type carton packer, low-position & ZPMD-05 robot palletizers, online pallet wrapper, bottle & PET air conveyors",
      zh: "落差式纸箱包装机、低位码垛机、ZPMD-05机器人码垛机、在线缠绕机、实瓶输送链及PET空瓶风道",
    },
  },
  {
    id: "yjm-turnkey-lines",
    count: 7,
    name: {
      id: "Lini Produksi Lengkap (Turnkey)",
      en: "Complete Turnkey Production Lines",
      zh: "七大整线灌装生产解决方案",
    },
    subtitle: {
      id: "7 konfigurasi lini produksi menyeluruh: air minum botol kecil, air galon, minuman berkarbonasi, hot-fill jus/pulp, botol kaca, minyak goreng & kaleng",
      en: "7 turnkey plant configurations: small water bottles, barreled water, carbonated drinks, hot-fill juice/pulp, glass bottles, edible oil & cans",
      zh: "7种成套交钥匙生产线方案：小瓶饮用水、桶装水、含气饮料、果汁热灌装、玻璃瓶、食用油及易拉罐产线",
    },
  },
];

export const YJM_PRODUCTS: (GalleryProductItem & {
  category: "Mesin Kemasan & Minuman";
  companyKey: "PT Yoewono Jaya Mandiri";
  subCategoryId: YjmCategoryId;
})[] = [
  // =========================================================================
  // 1. Pra-Proses, Ekstraksi & Sterilisasi (8 SKU)
  // =========================================================================
  {
    id: "yjm-extraction-system",
    name: "Extraction System",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "yjm-prep-sterilization",
    subCategoryLabel: "Pra-Proses, Ekstraksi & Sterilisasi",
    material: "Mesin",
    entity: "PT Yoewono Jaya Mandiri",
    companyKey: "PT Yoewono Jaya Mandiri",
    dimensions: "Fractional Extraction · Low-Temp & High-Temp Control",
    weight: "SUS304/SUS316L Sanitary · PLC Auto Control",
    description:
      "Sistem ekstraksi teh untuk mengambil komponen aktif secara efisien dengan menjaga warna, aroma, dan cita rasa sekaligus mencegah kekeruhan akibat pelarutan berlebih. Menerapkan metode ekstraksi fraksional suhu rendah dan suhu tinggi secara presisi.",
    image: "/images/produk-entitas/yjm/extraction-system.webp",
    imageFit: "contain",
    sourceUrl: "https://yjmmachine.com/projects",
  },
  {
    id: "yjm-soluble-sugar-system",
    name: "Soluble Sugar System",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "yjm-prep-sterilization",
    subCategoryLabel: "Pra-Proses, Ekstraksi & Sterilisasi",
    material: "Mesin",
    entity: "PT Yoewono Jaya Mandiri",
    companyKey: "PT Yoewono Jaya Mandiri",
    dimensions: "Sugar Dissolving · Syrup Filtration, Sterilization & Cooling",
    weight: "Sanitary Stainless Steel · Optional Degassing Unit",
    description:
      "Unit pelarutan gula terintegrasi untuk lini jus buah dan minuman manis — mencakup konveyor bubuk gula, tangki pelarutan sirup tunggal, sterilisasi sirup, filtrasi, pendinginan, tangki penyimpanan, serta unit degassing opsional.",
    image: "/images/produk-entitas/yjm/soluble-sugar-system.webp",
    imageFit: "contain",
    sourceUrl: "https://yjmmachine.com/projects",
  },
  {
    id: "yjm-plate-sterilizer",
    name: "Plate Sterilizer (Pasteurizer & UHT)",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "yjm-prep-sterilization",
    subCategoryLabel: "Pra-Proses, Ekstraksi & Sterilisasi",
    material: "Mesin",
    entity: "PT Yoewono Jaya Mandiri",
    companyKey: "PT Yoewono Jaya Mandiri",
    dimensions: "Single / Double / Multi-Segment Heat Exchange",
    weight: "Compact Footprint · Integrated CIP Support",
    description:
      "Unit sterilisasi pelat otomatis untuk pasteurisasi, ultra-pasteurisasi, dan UHT susu, jus, minuman teh, bir, serta minuman kesehatan. Struktur kompak hemat ruang, alur kerja fleksibel, serta mendukung koneksi sistem CIP.",
    image: "/images/produk-entitas/yjm/plate-sterilizer.webp",
    imageFit: "contain",
    sourceUrl: "https://yjmmachine.com/projects",
  },
  {
    id: "yjm-pipe-sterilizer",
    name: "Pipe Sterilizer (Tubular UHT)",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "yjm-prep-sterilization",
    subCategoryLabel: "Pra-Proses, Ekstraksi & Sterilisasi",
    material: "Mesin",
    entity: "PT Yoewono Jaya Mandiri",
    companyKey: "PT Yoewono Jaya Mandiri",
    dimensions: "Tubular Heating, Holding & Cooling Combined Flow",
    weight: "High Automation · Multi-Safety Interlocks",
    description:
      "Mesin sterilisasi model pipa tubular untuk sterilisasi one-off minuman cair seperti susu, jus, dan teh agar berdaya simpan lebih lama. Alur pemanasan, holding panas, dan pendinginan dapat dikombinasikan dengan kontrol otomatis presisi.",
    image: "/images/produk-entitas/yjm/pipe-sterilizer.webp",
    imageFit: "contain",
    sourceUrl: "https://yjmmachine.com/projects",
  },
  {
    id: "yjm-pipeline-preparation-system",
    name: "Pipeline & Preparation System",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "yjm-prep-sterilization",
    subCategoryLabel: "Pra-Proses, Ekstraksi & Sterilisasi",
    material: "Mesin",
    entity: "PT Yoewono Jaya Mandiri",
    companyKey: "PT Yoewono Jaya Mandiri",
    dimensions: "Formulation Tanks · Sanitary Transfer Pumps & Piping",
    weight: "Food-Grade SUS304/316L · PLC Recipe Mixing",
    description:
      "Sistem pemipaan dan tangki persiapan untuk transfer cairan, pencampuran, dan formulasi resep yang presisi di lini produksi minuman — mengintegrasikan tangki penyimpanan, pompa higienis, katup, dan panel kontrol terpusat.",
    image: "/images/produk-entitas/yjm/pipeline-preparation-system.webp",
    imageFit: "contain",
    sourceUrl: "https://yjmmachine.com/projects",
  },
  {
    id: "yjm-cip-cleaning-system",
    name: "CIP Cleaning System",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "yjm-prep-sterilization",
    subCategoryLabel: "Pra-Proses, Ekstraksi & Sterilisasi",
    material: "Mesin",
    entity: "PT Yoewono Jaya Mandiri",
    companyKey: "PT Yoewono Jaya Mandiri",
    dimensions: "Acid, Alkali & Pure Water Tank Multi-Loop CIP",
    weight: "Automated Temp, Flow & Chemical Dosing Control",
    description:
      "Sistem Clean-In-Place (CIP) otomatis untuk pembersihan sanitasi tangki, jaringan pipa, dan mesin proses tanpa perlu pembongkaran mekanis — mengontrol suhu, laju aliran, dan konsentrasi larutan pembersih secara akurat.",
    image: "/images/produk-entitas/yjm/cip-cleaning-system.webp",
    imageFit: "contain",
    sourceUrl: "https://yjmmachine.com/projects",
  },
  {
    id: "yjm-inverse-sterilizer-machine",
    name: "Inverse Sterilizer Machine",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "yjm-prep-sterilization",
    subCategoryLabel: "Pra-Proses, Ekstraksi & Sterilisasi",
    material: "Mesin",
    entity: "PT Yoewono Jaya Mandiri",
    companyKey: "PT Yoewono Jaya Mandiri",
    dimensions: "Kapasitas 5.000–36.000 BPH · Sterilizing Time 15–40 s",
    weight: "Zero Extra Heat Source · Bottle Flipping & Reset Unit",
    description:
      "Mesin pembalik botol otomatis untuk mensterilkan mulut botol PET dan permukaan dalam tutup menggunakan media cairan panas internal (khusus minuman hot-fill) tanpa sumber panas tambahan sehingga hemat energi.",
    image: "/images/produk-entitas/yjm/inverse-sterilizer-machine.webp",
    imageFit: "contain",
    sourceUrl: "https://yjmmachine.com/projects",
  },
  {
    id: "yjm-spray-cooling-tunnel",
    name: "Spray Cooling Tunnel (PLJ Series)",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "yjm-prep-sterilization",
    subCategoryLabel: "Pra-Proses, Ekstraksi & Sterilisasi",
    material: "Mesin",
    entity: "PT Yoewono Jaya Mandiri",
    companyKey: "PT Yoewono Jaya Mandiri",
    dimensions: "Model PLJ-1000 / 2000 / 3000 / 5000 · Belt 1.500 mm",
    weight: "5.000–36.000 BPH · Cooling to 36–40°C (15–20 min)",
    description:
      "Terowongan pendingin semprot (PLJ-1000 hingga PLJ-5000) yang menurunkan suhu produk minuman hot-fill ke 36–40°C dengan waktu semprot 15–20 menit, belt lebar 1.500 mm, kecepatan stepless 110–553 m/min, dan tekanan uap 0,4 MPa.",
    image: "/images/produk-entitas/yjm/spray-cooling-tunnel.webp",
    imageFit: "contain",
    sourceUrl: "https://yjmmachine.com/projects",
  },

  // =========================================================================
  // 2. Combiblock & Lini Pengisian Air (7 SKU)
  // =========================================================================
  {
    id: "yjm-combiblock",
    name: "Blowing Filling Capping Combiblock Machine",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "yjm-combiblock-water",
    subCategoryLabel: "Combiblock & Lini Pengisian Air",
    material: "Mesin",
    entity: "PT Yoewono Jaya Mandiri",
    companyKey: "PT Yoewono Jaya Mandiri",
    dimensions: "Model 6-24-6 s/d 20-80-18 · 6–20 Cavity",
    weight: "Kapasitas 12.000–42.000 BPH · Standar EU CE",
    description:
      "Sistem terpadu 3-in-1 (Blowing–Filling–Capping Combiblock, model 6-24-6 hingga 20-80-18 berkapasitas 12.000–42.000 BPH) yang mengubah preform PET langsung menjadi produk minuman botolan higienis dengan ruang pengisian berfiltrasi udara bersih.",
    image: "/images/produk-entitas/yjm/combiblock-blow-fill-cap.webp",
    imageFit: "contain",
    sourceUrl: "https://yjmmachine.com/projects",
  },
  {
    id: "yjm-ultra-clean-line",
    name: "Ultra Clean (Medium Temperature) Filling Production Line",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "yjm-combiblock-water",
    subCategoryLabel: "Combiblock & Lini Pengisian Air",
    material: "Mesin",
    entity: "PT Yoewono Jaya Mandiri",
    companyKey: "PT Yoewono Jaya Mandiri",
    dimensions: "Wadah Botol PET · Suhu Isi 68–72°C & 4–6°C",
    weight: "Kapasitas 6.000–36.000 BPH · Gravity / Weighing / Flow Meter",
    description:
      "Lini produksi pengisian suhu menengah berstandar ultra-clean (6.000–36.000 BPH) untuk jus segar NFC, teh, dan minuman protein dalam botol PET dengan opsi pengisian gravitasi, mikro tekanan negatif, timbangan, maupun flow meter.",
    image: "/images/produk-entitas/yjm/ultra-clean-filling-line.webp",
    imageFit: "contain",
    sourceUrl: "https://yjmmachine.com/projects",
  },
  {
    id: "yjm-large-bottle-linear-monobloc",
    name: "3–18L Large Bottle Water 3-in-1 Monobloc (Linear Type)",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "yjm-combiblock-water",
    subCategoryLabel: "Combiblock & Lini Pengisian Air",
    material: "Mesin",
    entity: "PT Yoewono Jaya Mandiri",
    companyKey: "PT Yoewono Jaya Mandiri",
    dimensions: "Botol Besar 3–18 Liter · Tipe Linear Otomatis",
    weight: "Full Stainless Steel Liquid Contact · Low Failure Rate",
    description:
      "Mesin monobloc 3-in-1 tipe linear untuk pencucian, pengisian, dan penutupan otomatis botol air mineral ukuran besar 3–18 liter dengan seluruh komponen kontak cairan dari stainless steel higienis dan suku cadang elektrikal industri.",
    image: "/images/produk-entitas/yjm/large-bottle-linear-monobloc.webp",
    imageFit: "contain",
    sourceUrl: "https://yjmmachine.com/projects",
  },
  {
    id: "yjm-qgf-full-auto-filling",
    name: "QGF Series 3 / 5 Gallon Full Automatic Filling Machine",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "yjm-combiblock-water",
    subCategoryLabel: "Combiblock & Lini Pengisian Air",
    material: "Mesin",
    entity: "PT Yoewono Jaya Mandiri",
    companyKey: "PT Yoewono Jaya Mandiri",
    dimensions: "Galon 3 / 5 Gallon · Unit Pencucian, Pengisian & Penutupan",
    weight: "QGF Series Full Automatic Barrel Line",
    description:
      "Mesin inti pengisian air galon full-otomatis seri QGF untuk kemasan barel 3 dan 5 galon — mengintegrasikan tahap pencucian bertekanan, pengisian higienis, dan penutupan tutup galon secara kontinu.",
    image: "/images/produk-entitas/yjm/qgf-full-auto-filling.webp",
    imageFit: "contain",
    sourceUrl: "https://yjmmachine.com/projects",
  },
  {
    id: "yjm-qgf-5-gallon-filling",
    name: "QGF Series 5 Gallon Barrel Filling Machine",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "yjm-combiblock-water",
    subCategoryLabel: "Combiblock & Lini Pengisian Air",
    material: "Mesin",
    entity: "PT Yoewono Jaya Mandiri",
    companyKey: "PT Yoewono Jaya Mandiri",
    dimensions: "Kapasitas Tinggi Multi-Head 5 Gallon Line",
    weight: "SUS304 Cabinet · Programmable PLC Control",
    description:
      "Unit pengisian air galon 5 galon berkapasitas besar seri QGF dengan sistem beberapa nozel bilas-isi secara berurutan, kabinet tertutup stainless steel, serta pengendalian PLC presisi untuk pabrik AMDK skala industri.",
    image: "/images/produk-entitas/yjm/qgf-5-gallon-filling.webp",
    imageFit: "contain",
    sourceUrl: "https://yjmmachine.com/projects",
  },
  {
    id: "yjm-qgf-5-gallon-palletizer",
    name: "QGF Series 5 Gallon Barrel Palletizer",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "yjm-combiblock-water",
    subCategoryLabel: "Combiblock & Lini Pengisian Air",
    material: "Mesin",
    entity: "PT Yoewono Jaya Mandiri",
    companyKey: "PT Yoewono Jaya Mandiri",
    dimensions: "Penumpukan Multi-Layer Galon 5 Gallon di Palet",
    weight: "Gripper Khusus Leher Galon · Frame Stainless Steel",
    description:
      "Mesin palletizer khusus galon 5 galon dalam lini seri QGF untuk menata dan menyusun galon terisi ke atas palet distribusi secara rapi, cepat, dan minim tenaga kerja.",
    image: "/images/produk-entitas/yjm/qgf-5-gallon-palletizer.webp",
    imageFit: "contain",
    sourceUrl: "https://yjmmachine.com/projects",
  },
  {
    id: "yjm-qgf-automatic-bagging",
    name: "QGF Series Automatic Gallon Bagging Machine",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "yjm-combiblock-water",
    subCategoryLabel: "Combiblock & Lini Pengisian Air",
    material: "Mesin",
    entity: "PT Yoewono Jaya Mandiri",
    companyKey: "PT Yoewono Jaya Mandiri",
    dimensions: "Pelapis Kantong Plastik Higienis Galon 5 Galon",
    weight: "Panel HMI Touch Screen · Bodi Stainless Steel",
    description:
      "Mesin pembungkus kantong plastik otomatis (Automatic Bagging Machine) pada lini QGF untuk melapisi galon 5 galon sebelum masuk proses palletizing sehingga kebersihan permukaan galon tetap terjaga selama distribusi.",
    image: "/images/produk-entitas/yjm/qgf-automatic-bagging.webp",
    imageFit: "contain",
    sourceUrl: "https://yjmmachine.com/projects",
  },

  // =========================================================================
  // 3. Monobloc 3-in-1 (Hot Fill, Pulp & Soda) (4 SKU)
  // =========================================================================
  {
    id: "yjm-hot-fill-pet-monobloc",
    name: "Washing, Hot Filling, Capping 3-in-1 Monobloc (PET Bottle)",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "yjm-monobloc-beverage",
    subCategoryLabel: "Monobloc 3-in-1 (Hot Fill, Pulp & Soda)",
    material: "Mesin",
    entity: "PT Yoewono Jaya Mandiri",
    companyKey: "PT Yoewono Jaya Mandiri",
    dimensions: "Volume 330–4.000 ml · Leher Botol 28 mm / 38 mm",
    weight: "3.000–36.000 BPH (500 ml) · Pressure Filling 85–90°C",
    description:
      "Mesin monobloc 3-in-1 pengisian panas (hot filling 85–90°C) khusus botol PET tahan panas untuk jus buah, minuman teh, dan minuman berenergi dengan metode pengisian bertekanan.",
    image: "/images/produk-entitas/yjm/hot-fill-pet-monobloc.webp",
    imageFit: "contain",
    sourceUrl: "https://yjmmachine.com/projects",
  },
  {
    id: "yjm-pulp-filling-monobloc",
    name: "Pulp Filling 3-in-1 Monobloc",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "yjm-monobloc-beverage",
    subCategoryLabel: "Monobloc 3-in-1 (Hot Fill, Pulp & Soda)",
    material: "Mesin",
    entity: "PT Yoewono Jaya Mandiri",
    companyKey: "PT Yoewono Jaya Mandiri",
    dimensions: "Volume 330–4.000 ml · Leher Botol 28 mm / 38 mm",
    weight: "3.000–36.000 BPH (500 ml) · Gravity Filling 85–90°C",
    description:
      "Mesin monobloc 3-in-1 pengisian gravitasi (85–90°C) yang dirancang khusus untuk minuman berbulir buah (pulp/nata), jus berserat, teh buah, dan minuman fungsional tanpa menyumbat nozel.",
    image: "/images/produk-entitas/yjm/pulp-filling-monobloc.webp",
    imageFit: "contain",
    sourceUrl: "https://yjmmachine.com/projects",
  },
  {
    id: "yjm-hot-fill-glass-monobloc",
    name: "Washing, Hot Filling, Capping 3-in-1 Monobloc (Glass Bottle)",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "yjm-monobloc-beverage",
    subCategoryLabel: "Monobloc 3-in-1 (Hot Fill, Pulp & Soda)",
    material: "Mesin",
    entity: "PT Yoewono Jaya Mandiri",
    companyKey: "PT Yoewono Jaya Mandiri",
    dimensions: "Volume 100–1.000 ml · Crown / Aluminum / 3–4 Screw Cap",
    weight: "5.000–36.000 BPH (500 ml) · Pressure Filling 85–90°C",
    description:
      "Mesin cuci-isi panas-tutup 3-in-1 untuk kemasan botol kaca (100–1.000 ml, 5.000–36.000 BPH) pada minuman jus, kopi siap minum, dan minuman protein — kompatibel tutup ulir 3/4 lug, aluminium ROPP, maupun crown cap.",
    image: "/images/produk-entitas/yjm/hot-fill-glass-monobloc.webp",
    imageFit: "contain",
    sourceUrl: "https://yjmmachine.com/projects",
  },
  {
    id: "yjm-carbonated-beer-monobloc",
    name: "Washing, Carbonated & Beer Filling, Capping 3-in-1 Monobloc",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "yjm-monobloc-beverage",
    subCategoryLabel: "Monobloc 3-in-1 (Hot Fill, Pulp & Soda)",
    material: "Mesin",
    entity: "PT Yoewono Jaya Mandiri",
    companyKey: "PT Yoewono Jaya Mandiri",
    dimensions: "Volume 330–4.000 ml · Leher 28 mm / 38 mm",
    weight: "3.000–36.000 BPH (500 ml) · Counter-Pressure 0–4°C",
    description:
      "Mesin monobloc pengisian bertekanan balik (counter-pressure 0–4°C) berkapasitas 3.000–36.000 BPH untuk minuman berkarbonasi (CSD), air soda, dan bir agar kandungan CO₂ tetap stabil dan minim busa.",
    image: "/images/produk-entitas/yjm/carbonated-beer-monobloc.webp",
    imageFit: "contain",
    sourceUrl: "https://yjmmachine.com/projects",
  },

  // =========================================================================
  // 4. Lini Kaleng & Mixer Minuman (3 SKU)
  // =========================================================================
  {
    id: "yjm-cans-non-carbonated-line",
    name: "Non-Carbonated Tea, Juice & Protein Cans Filling Production Line",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "yjm-canning-mixer",
    subCategoryLabel: "Lini Kaleng & Mixer Minuman",
    material: "Mesin",
    entity: "PT Yoewono Jaya Mandiri",
    companyKey: "PT Yoewono Jaya Mandiri",
    dimensions: "Volume 150–500 ml · Tipe Kaleng 200 / 202 / 206 / 209",
    weight: "9.000–30.000 Cans/Hour · Gravity Filling 85–90°C",
    description:
      "Lini pengisian dan pengepakan kaleng minuman non-karbonasi (jus buah, minuman kopi, teh, dan susu/protein) berkecepatan 9.000–30.000 kaleng/jam dengan metode gravity hot-fill 85–90°C.",
    image: "/images/produk-entitas/yjm/cans-non-carbonated-line.webp",
    imageFit: "contain",
    sourceUrl: "https://yjmmachine.com/projects",
  },
  {
    id: "yjm-cans-carbonated-line",
    name: "Carbonated Soft Drinks Cans Filling, Capping Integrated Machine",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "yjm-canning-mixer",
    subCategoryLabel: "Lini Kaleng & Mixer Minuman",
    material: "Mesin",
    entity: "PT Yoewono Jaya Mandiri",
    companyKey: "PT Yoewono Jaya Mandiri",
    dimensions: "Volume 150–500 ml · Tipe Kaleng 200 / 202 / 206 / 209",
    weight: "9.000–30.000 Cans/Hour · Counter-Pressure 0–4°C",
    description:
      "Mesin terintegrasi 2-in-1 pengisian dan penyegelan (seaming) kaleng minuman ringan berkarbonasi bersuhu dingin 0–4°C dengan sistem counter-pressure berpresisi tinggi berkapasitas 9.000–30.000 kaleng/jam.",
    image: "/images/produk-entitas/yjm/cans-carbonated-line.webp",
    imageFit: "contain",
    sourceUrl: "https://yjmmachine.com/projects",
  },
  {
    id: "yjm-drinks-mixer",
    name: "Drinks Mixer (Vacuum Deoxidation Carbonator)",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "yjm-canning-mixer",
    subCategoryLabel: "Lini Kaleng & Mixer Minuman",
    material: "Mesin",
    entity: "PT Yoewono Jaya Mandiri",
    companyKey: "PT Yoewono Jaya Mandiri",
    dimensions: "Injektor Gas-Cair Khusus · Teknik Deoksidasi Vakum",
    weight: "Micro Metering Rasio Air-Sirup + CO₂ Pressure Control",
    description:
      "Mixer minuman otomatis dengan teknik deoksidasi vakum untuk mencampurkan air olahan, sirup konsentrat, dan gas CO₂ secara merata dengan micro-metering akurat serta alarm tekanan & level cairan rendah.",
    image: "/images/produk-entitas/yjm/drinks-mixer.webp",
    imageFit: "contain",
    sourceUrl: "https://yjmmachine.com/projects",
  },

  // =========================================================================
  // 5. Unscrambler, Coding, Labeling & Shrink (9 SKU)
  // =========================================================================
  {
    id: "yjm-unscramble-bottle-plp200a",
    name: "Unscramble Bottle Machine (PLP-200A)",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "yjm-unscrambler-labeling-shrink",
    subCategoryLabel: "Unscrambler, Coding, Labeling & Shrink",
    material: "Mesin",
    entity: "PT Yoewono Jaya Mandiri",
    companyKey: "PT Yoewono Jaya Mandiri",
    dimensions: "2.300 × 2.210 × 2.300 mm · Botol Φ50–Φ90 × T 150–310 mm",
    weight: "8.000 BPH (500 ml) · Daya 3,6 kW · Berat 3.500 kg",
    description:
      "Mesin penata arah botol otomatis PLP-200A untuk botol plastik bulat maupun persegi sebelum masuk konveyor pembilasan/pengisian, mencegah kontaminasi sentuhan tangan dan meningkatkan efisiensi lini.",
    image: "/images/produk-entitas/yjm/unscramble-bottle-plp200a.webp",
    imageFit: "contain",
    sourceUrl: "https://yjmmachine.com/projects",
  },
  {
    id: "yjm-code-printer-laser",
    name: "Code Printer — Laser Marking Machine",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "yjm-unscrambler-labeling-shrink",
    subCategoryLabel: "Unscrambler, Coding, Labeling & Shrink",
    material: "Mesin",
    entity: "PT Yoewono Jaya Mandiri",
    companyKey: "PT Yoewono Jaya Mandiri",
    dimensions: "Gantry Terintegrasi Conveying Line · Tanpa Tinta Habis Pakai",
    weight: "Penandaan Kode Produksi, Tanggal Kedaluwarsa & QR Batch",
    description:
      "Unit laser code printer industri berkecepatan tinggi untuk mencetak kode batch produksi, tanggal kedaluwarsa, nomor seri, dan informasi ketertelusuran secara permanen langsung pada botol PET maupun kemasan label.",
    image: "/images/produk-entitas/yjm/code-printer-laser.webp",
    imageFit: "contain",
    sourceUrl: "https://yjmmachine.com/projects",
  },
  {
    id: "yjm-code-printer-cij",
    name: "Code Printer — Continuous Inkjet (CIJ) Unit",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "yjm-unscrambler-labeling-shrink",
    subCategoryLabel: "Unscrambler, Coding, Labeling & Shrink",
    material: "Mesin",
    entity: "PT Yoewono Jaya Mandiri",
    companyKey: "PT Yoewono Jaya Mandiri",
    dimensions: "Kabinet Stainless Mobile · Printhead Presisi Non-Kontak",
    weight: "Cocok Botol PET, Kaca, Kaleng, Tutup & Karton",
    description:
      "Mesin cetak kode produksi tipe Continuous Inkjet (CIJ) industri dengan kepala cetak non-kontak untuk penandaan kode produksi dan kedaluwarsa cepat pada beragam material kemasan di jalur konveyor.",
    image: "/images/produk-entitas/yjm/code-printer-cij.webp",
    imageFit: "contain",
    sourceUrl: "https://yjmmachine.com/projects",
  },
  {
    id: "yjm-labeling-sleeve",
    name: "Sleeve Labeling Machine",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "yjm-unscrambler-labeling-shrink",
    subCategoryLabel: "Unscrambler, Coding, Labeling & Shrink",
    material: "Mesin",
    entity: "PT Yoewono Jaya Mandiri",
    companyKey: "PT Yoewono Jaya Mandiri",
    dimensions: "Unit Pemasang Shrink Sleeve + Steam/Electric Shrink Tunnel",
    weight: "Sinkronisasi Otomatis Konveyor · Bodi Stainless Steel",
    description:
      "Mesin pelabelan shrink sleeve otomatis berkecepatan tinggi lengkap dengan terowongan penyusut terintegrasi untuk botol silinder, persegi, maupun kontur bodi penuh pada produk AMDK, teh, susu, dan jus.",
    image: "/images/produk-entitas/yjm/labeling-sleeve.webp",
    imageFit: "contain",
    sourceUrl: "https://yjmmachine.com/projects",
  },
  {
    id: "yjm-labeling-opp-hot-glue",
    name: "OPP Hot Glue Labeling Machine",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "yjm-unscrambler-labeling-shrink",
    subCategoryLabel: "Unscrambler, Coding, Labeling & Shrink",
    material: "Mesin",
    entity: "PT Yoewono Jaya Mandiri",
    companyKey: "PT Yoewono Jaya Mandiri",
    dimensions: "Rotary Roll-Fed OPP Labeler · Sistem Lem Panas Presisi",
    weight: "Hemat Biaya Material Label · Efisiensi Tinggi Lini Cepat",
    description:
      "Mesin rotary pelabelan gulungan film OPP menggunakan sistem lem panas (hot melt glue) yang hemat biaya material label sekaligus menjaga presisi sambungan pada lini pengisian air mineral dan minuman ringan kecepatan tinggi.",
    image: "/images/produk-entitas/yjm/labeling-opp-hot-glue.webp",
    imageFit: "contain",
    sourceUrl: "https://yjmmachine.com/projects",
  },
  {
    id: "yjm-labeling-self-adhesive",
    name: "Self-Adhesive Labeling Machine",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "yjm-unscrambler-labeling-shrink",
    subCategoryLabel: "Unscrambler, Coding, Labeling & Shrink",
    material: "Mesin",
    entity: "PT Yoewono Jaya Mandiri",
    companyKey: "PT Yoewono Jaya Mandiri",
    dimensions: "Linear Stiker Label Depan / Belakang / Keliling",
    weight: "Kontrol Sensor Servo · Pengoperasian Layar Sentuh",
    description:
      "Mesin tempel stiker label berperekat otomatis (self-adhesive) berkecepatan stabil dengan kontrol sensor optik untuk botol PET, HD, kaca, maupun kemasan wadah makanan & minuman khusus.",
    image: "/images/produk-entitas/yjm/labeling-self-adhesive.webp",
    imageFit: "contain",
    sourceUrl: "https://yjmmachine.com/projects",
  },
  {
    id: "yjm-labeling-paste",
    name: "Paste Labeling Machine",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "yjm-unscrambler-labeling-shrink",
    subCategoryLabel: "Unscrambler, Coding, Labeling & Shrink",
    material: "Mesin",
    entity: "PT Yoewono Jaya Mandiri",
    companyKey: "PT Yoewono Jaya Mandiri",
    dimensions: "Rotary Paper Labeler dengan Perekat Pasta Cair",
    weight: "Khusus Botol Kaca Minuman, Kecap, Saus & Bir",
    description:
      "Mesin pelabelan otomatis menggunakan sistem pasta (cold/wet glue paste) untuk aplikasi label kertas pada botol kaca bundar seperti minuman bir, sari buah, sirup, dan kemasan botol gelas industri F&B.",
    image: "/images/produk-entitas/yjm/labeling-paste.webp",
    imageFit: "contain",
    sourceUrl: "https://yjmmachine.com/projects",
  },
  {
    id: "yjm-shrink-wrap-zp250a",
    name: "ZP-250A Linear Shrink Wrapping Machine",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "yjm-unscrambler-labeling-shrink",
    subCategoryLabel: "Unscrambler, Coding, Labeling & Shrink",
    material: "Mesin",
    entity: "PT Yoewono Jaya Mandiri",
    companyKey: "PT Yoewono Jaya Mandiri",
    dimensions: "Dimensi Total 12.000 × 1.100 × 2.100 mm",
    weight: "15–20 pack/menit · Daya 30 kW · Berat 2.000 kg",
    description:
      "Mesin pengemas film susut tipe linear ZP-250A untuk bundling pak minuman botolan (15–20 pak/menit) secara otomatis — meliputi jalur pemisah jalur botol, pemotong film PE, hingga heat shrink tunnel.",
    image: "/images/produk-entitas/yjm/shrink-wrap-zp250a.webp",
    imageFit: "contain",
    sourceUrl: "https://yjmmachine.com/projects",
  },
  {
    id: "yjm-shrink-wrap-zp350a",
    name: "ZP-350A High Speed Shrink Wrapping Machine",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "yjm-unscrambler-labeling-shrink",
    subCategoryLabel: "Unscrambler, Coding, Labeling & Shrink",
    material: "Mesin",
    entity: "PT Yoewono Jaya Mandiri",
    companyKey: "PT Yoewono Jaya Mandiri",
    dimensions: "Dimensi Total 12.000 × 1.100 × 2.100 mm",
    weight: "25–30 pack/menit · Daya 45 kW · Berat 2.500 kg",
    description:
      "Mesin film-wrap kecepatan tinggi ZP-350A (25–30 pak/menit, daya 45 kW) untuk bundling multipak botol maupun kaleng baik tanpa alas maupun dengan alas karton (cardboard tray) secara rapat dan presisi.",
    image: "/images/produk-entitas/yjm/shrink-wrap-zp350a.webp",
    imageFit: "contain",
    sourceUrl: "https://yjmmachine.com/projects",
  },

  // =========================================================================
  // 6. Carton Packer, Palletizer & Konveyor (6 SKU)
  // =========================================================================
  {
    id: "yjm-carton-packaging-machine",
    name: "Carton Packaging Machine (Drop Type)",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "yjm-end-of-line-conveyor",
    subCategoryLabel: "Carton Packer, Palletizer & Konveyor",
    material: "Mesin",
    entity: "PT Yoewono Jaya Mandiri",
    companyKey: "PT Yoewono Jaya Mandiri",
    dimensions: "Auto Carton Folding → Case Packing → Upper/Lower Sealing",
    weight: "Kompatibel Air Mineral, Minuman, Bir, Sirup & Botol Farmasi",
    description:
      "Mesin pengemas karton otomatis sistem jatuh (drop type) untuk produk botolan — menggabungkan pembukaan karton, pengisian grup botol otomatis, hingga penyegelan lakban atas-bawah secara cepat dan fleksibel.",
    image: "/images/produk-entitas/yjm/carton-packaging-machine.webp",
    imageFit: "contain",
    sourceUrl: "https://yjmmachine.com/projects",
  },
  {
    id: "yjm-palletizer-low-position",
    name: "Low-Position Carton & Shrink Pack Palletizer",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "yjm-end-of-line-conveyor",
    subCategoryLabel: "Carton Packer, Palletizer & Konveyor",
    material: "Mesin",
    entity: "PT Yoewono Jaya Mandiri",
    companyKey: "PT Yoewono Jaya Mandiri",
    dimensions: "Desain Low-Position Layer-by-Layer · Side Box Infeed",
    weight: "Hemat Ruang & >30% Biaya Total · PLC & Inverter VFD",
    description:
      "Mesin palletizer posisi rendah (low-position) berpengumpan sisi samping yang menghemat ruang dan >30% biaya investasi dibanding robot palletizer — mendukung penyusunan karton maupun produk shrink film melalui HMI.",
    image: "/images/produk-entitas/yjm/palletizer-low-position.webp",
    imageFit: "contain",
    sourceUrl: "https://yjmmachine.com/projects",
  },
  {
    id: "yjm-robot-palletizer-zpmd05",
    name: "Robot Palletizer (ZPMD-05)",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "yjm-end-of-line-conveyor",
    subCategoryLabel: "Carton Packer, Palletizer & Konveyor",
    material: "Mesin",
    entity: "PT Yoewono Jaya Mandiri",
    companyKey: "PT Yoewono Jaya Mandiri",
    dimensions: "Radius Kerja 800–3.150 mm · Tinggi Susun < 2.000 mm",
    weight: "10–40 karton/mnt · Payload 80–700 kg · 380V 12 kW",
    description:
      "Lengan robot palletizer ZPMD-05 dengan antarmuka layar sentuh untuk penyusunan otomatis karton, keranjang plastik, pak film, maupun barel pada kecepatan 10–40 siklus/menit dan kapasitas magazin 8–10 palet kosong.",
    image: "/images/produk-entitas/yjm/robot-palletizer-zpmd05.webp",
    imageFit: "contain",
    sourceUrl: "https://yjmmachine.com/projects",
  },
  {
    id: "yjm-online-winding-machine",
    name: "Online Winding Machine (Stretch Wrapper)",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "yjm-end-of-line-conveyor",
    subCategoryLabel: "Carton Packer, Palletizer & Konveyor",
    material: "Mesin",
    entity: "PT Yoewono Jaya Mandiri",
    companyKey: "PT Yoewono Jaya Mandiri",
    dimensions: "Palet (500–1200) × (500–1200) × T 1800 mm · Turntable 1800 × 625 mm",
    weight: "Pre-Stretch hingga 250% · Speed 0–15 rpm · Film LLDPE",
    description:
      "Mesin pembungkus stretch film palet otomatis online dengan rangka aluminium cor ringan, mekanisme pre-stretch dinamis hingga 250% hemat film LLDPE, sensor tinggi fotoelektrik otomatis, dan kontrol PLC.",
    image: "/images/produk-entitas/yjm/online-winding-machine.webp",
    imageFit: "contain",
    sourceUrl: "https://yjmmachine.com/projects",
  },
  {
    id: "yjm-bottles-conveying-belt",
    name: "Bottles Conveying Belt System (Real Bottle Line)",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "yjm-end-of-line-conveyor",
    subCategoryLabel: "Carton Packer, Palletizer & Konveyor",
    material: "Mesin",
    entity: "PT Yoewono Jaya Mandiri",
    companyKey: "PT Yoewono Jaya Mandiri",
    dimensions: "Slat-Top Stainless / Modular Chain Multi-Track Layout",
    weight: "Konveyor Botol Isi PET, Kaca, Kaleng & Kemasan Jadi",
    description:
      "Sistem konveyor botol isi (solid bottle conveying belt) multi-lajur dengan lantai pemandu fleksibel untuk menghubungkan unit pengisian, pasteurizer, pelabelan, hingga pengepakan karton/shrink tanpa kemacetan.",
    image: "/images/produk-entitas/yjm/bottles-conveying-belt.webp",
    imageFit: "contain",
    sourceUrl: "https://yjmmachine.com/projects",
  },
  {
    id: "yjm-pet-empty-air-conveyor",
    name: "PET Empty Bottles Air Conveyor",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "yjm-end-of-line-conveyor",
    subCategoryLabel: "Carton Packer, Palletizer & Konveyor",
    material: "Mesin",
    entity: "PT Yoewono Jaya Mandiri",
    companyKey: "PT Yoewono Jaya Mandiri",
    dimensions: "Airflow 2.500 m³/h · Pneumatic Guardrail L/M/S Bottle",
    weight: "Daya Fan 2,2–3 kW · Kontrol Transduser PLC Variable Speed",
    description:
      "Konveyor udara pneumatik pengangkut botol kosong PET dari mesin blow-molding menuju filler — mampu berbelok, menanjak, dan menurun mulus dengan pemandu pneumatik 3 ukuran agar bebas goresan atau tersangkut.",
    image: "/images/produk-entitas/yjm/pet-empty-air-conveyor.webp",
    imageFit: "contain",
    sourceUrl: "https://yjmmachine.com/projects",
  },

  // =========================================================================
  // 7. Lini Produksi Lengkap / Turnkey (7 SKU)
  // =========================================================================
  {
    id: "yjm-line-small-bottle-water",
    name: "Small Bottle Drinking Water Filling Production Line",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "yjm-turnkey-lines",
    subCategoryLabel: "Lini Produksi Lengkap (Turnkey)",
    material: "Mesin",
    entity: "PT Yoewono Jaya Mandiri",
    companyKey: "PT Yoewono Jaya Mandiri",
    dimensions: "Botol PET Kecil (200–1.500 ml) · Water Treatment → Palletizer",
    weight: "Solusi Turnkey Lengkap Lini Air Minum Kemasan",
    description:
      "Konfigurasi lini produksi turnkey lengkap untuk air minum kemasan botol PET kecil (330 ml, 600 ml, 1.500 ml) dari pengolahan air, blow-molding/combiblock, pelabelan OPP/sleeve, ink-jet coding hingga shrink packaging.",
    image: "/images/produk-entitas/yjm/line-small-bottle-water.webp",
    imageFit: "contain",
    sourceUrl: "https://yjmmachine.com/projects",
  },
  {
    id: "yjm-line-barreled-water",
    name: "Barreled Drinking Water Filling Production Line",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "yjm-turnkey-lines",
    subCategoryLabel: "Lini Produksi Lengkap (Turnkey)",
    material: "Mesin",
    entity: "PT Yoewono Jaya Mandiri",
    companyKey: "PT Yoewono Jaya Mandiri",
    dimensions: "Kemasan Galon 3 & 5 Galon (QGF Turnkey Line)",
    weight: "Decapper → Washer → Filler → Capper → Bagger & Palletizer",
    description:
      "Lini produksi air minum galon turnkey menyeluruh yang memadukan mesin pelepas tutup, sikat pencuci luar-dalam, QGF washer-filler-capper, pengecekan cahaya, penyusut segel leher, automatic bagging, dan palletizer galon.",
    image: "/images/produk-entitas/yjm/line-barreled-water.webp",
    imageFit: "contain",
    sourceUrl: "https://yjmmachine.com/projects",
  },
  {
    id: "yjm-line-carbonated-beverage",
    name: "Carbonated Beverage Filling Production Line",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "yjm-turnkey-lines",
    subCategoryLabel: "Lini Produksi Lengkap (Turnkey)",
    material: "Mesin",
    entity: "PT Yoewono Jaya Mandiri",
    companyKey: "PT Yoewono Jaya Mandiri",
    dimensions: "Sistem Sirup → Carbonator Drinks Mixer → Isobaric 3-in-1",
    weight: "Counter-Pressure 0–4°C · Lini CSD Lengkap",
    description:
      "Paket lini produksi minuman berkarbonasi (CSD) dan soda dari pelarutan gula, pendingin air, drinks mixer deoksidasi vakum-CO₂, mesin isi isobaric bertekanan balik hingga pengemasan shrink/karton.",
    image: "/images/produk-entitas/yjm/line-carbonated-beverage.webp",
    imageFit: "contain",
    sourceUrl: "https://yjmmachine.com/projects",
  },
  {
    id: "yjm-line-juice-hot-filling",
    name: "Juice / Pulp Hot Filling Production Line",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "yjm-turnkey-lines",
    subCategoryLabel: "Lini Produksi Lengkap (Turnkey)",
    material: "Mesin",
    entity: "PT Yoewono Jaya Mandiri",
    companyKey: "PT Yoewono Jaya Mandiri",
    dimensions: "Ekstraksi → UHT → Hot-Fill 85–90°C → Inverse & Cooling Tunnel",
    weight: "Khusus Teh, Jus Buah & Minuman Berbulir Botol PET",
    description:
      "Solusi lini produksi hot-filling lengkap untuk teh, jus buah, dan minuman berbulir — mulai dari tangki ekstraksi & pelarutan gula, sterilisasi UHT, monobloc hot-fill, pembalik botol, spray cooling tunnel hingga end-of-line.",
    image: "/images/produk-entitas/yjm/line-juice-hot-filling.webp",
    imageFit: "contain",
    sourceUrl: "https://yjmmachine.com/projects",
  },
  {
    id: "yjm-line-glass-bottle",
    name: "Glass Bottle Filling Production Line",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "yjm-turnkey-lines",
    subCategoryLabel: "Lini Produksi Lengkap (Turnkey)",
    material: "Mesin",
    entity: "PT Yoewono Jaya Mandiri",
    companyKey: "PT Yoewono Jaya Mandiri",
    dimensions: "Botol Kaca 100–1.000 ml · Crown / Aluminium / Twist-Off Cap",
    weight: "Terintegrasi Paste Labeling & Carton Drop Packer",
    description:
      "Lini produksi lengkap kemasan botol kaca untuk kopi siap saji, minuman kesehatan, sari buah, bir, dan minuman ringan — dilengkapi monobloc botol kaca, cooling tunnel, pelabelan pasta/OPP, serta pengemas karton.",
    image: "/images/produk-entitas/yjm/line-glass-bottle.webp",
    imageFit: "contain",
    sourceUrl: "https://yjmmachine.com/projects",
  },
  {
    id: "yjm-line-edible-oil",
    name: "Edible Oil Filling Production Line",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "yjm-turnkey-lines",
    subCategoryLabel: "Lini Produksi Lengkap (Turnkey)",
    material: "Mesin",
    entity: "PT Yoewono Jaya Mandiri",
    companyKey: "PT Yoewono Jaya Mandiri",
    dimensions: "Botol & Jerigen Minyak Goreng 500 ml – 5 Liter",
    weight: "Presisi Flow-Meter / Piston + Auto Capping & Carton Packing",
    description:
      "Lini pengisian minyak goreng otomatis lengkap dari peniupan/unscrambling botol atau jerigen, pengisian volume presisi anti-tetes, penutupan rapat, pelabelan stiker dua sisi, coding, hingga carton packer & palletizing.",
    image: "/images/produk-entitas/yjm/line-edible-oil.webp",
    imageFit: "contain",
    sourceUrl: "https://yjmmachine.com/projects",
  },
  {
    id: "yjm-line-pop-top-can",
    name: "Pop-Top Can Filling Production Line",
    category: "Mesin Kemasan & Minuman",
    subCategoryId: "yjm-turnkey-lines",
    subCategoryLabel: "Lini Produksi Lengkap (Turnkey)",
    material: "Mesin",
    entity: "PT Yoewono Jaya Mandiri",
    companyKey: "PT Yoewono Jaya Mandiri",
    dimensions: "Kaleng 200 / 202 / 206 / 209 · 9.000–30.000 Cans/Hour",
    weight: "Opsi Non-Karbonasi (85–90°C) & Karbonasi (0–4°C)",
    description:
      "Lini produksi kaleng pop-top aluminium menyeluruh dari depalletizer kaleng kosong, pembilasan, filling-seaming monobloc, pemanasan/pendinginan terowongan, pengering udara, coding hingga multipak shrink wrapper ZP-350A.",
    image: "/images/produk-entitas/yjm/line-pop-top-can.webp",
    imageFit: "contain",
    sourceUrl: "https://yjmmachine.com/projects",
  },
];

export interface YjmProductOverlay {
  name: string;
  description: string;
  subCategoryLabel: string;
  dimensions?: string;
  weight?: string;
}

export const YJM_PRODUCT_TRANSLATIONS: {
  en: Record<string, YjmProductOverlay>;
  zh: Record<string, YjmProductOverlay>;
} = {
  en: {
    "yjm-extraction-system": {
      name: "Extraction System",
      subCategoryLabel: "Pre-Processing, Extraction & Sterilization",
      dimensions: "Fractional Extraction · Low-Temp & High-Temp Control",
      weight: "SUS304/SUS316L Sanitary · PLC Auto Control",
      description:
        "Tea extraction system engineered to extract active tea components efficiently while preserving color, aroma, and taste and preventing cloudiness using controlled low- and high-temperature fractional extraction.",
    },
    "yjm-soluble-sugar-system": {
      name: "Soluble Sugar System",
      subCategoryLabel: "Pre-Processing, Extraction & Sterilization",
      dimensions: "Sugar Dissolving · Syrup Filtration, Sterilization & Cooling",
      weight: "Sanitary Stainless Steel · Optional Degassing Unit",
      description:
        "Complete syrup preparation unit for juice and beverage lines—covering sugar powder conveying, dissolving tanks, syrup sterilization, filtration, cooling, storage tanks, and optional degassing treatment.",
    },
    "yjm-plate-sterilizer": {
      name: "Plate Sterilizer (Pasteurizer & UHT)",
      subCategoryLabel: "Pre-Processing, Extraction & Sterilization",
      dimensions: "Single / Double / Multi-Segment Heat Exchange",
      weight: "Compact Footprint · Integrated CIP Support",
      description:
        "Automatic plate heat-exchanger sterilizer for pasteurization, ultra-pasteurization, and UHT treatment of milk, fruit juices, tea drinks, beer, and health beverages with flexible flow and CIP integration.",
    },
    "yjm-pipe-sterilizer": {
      name: "Pipe Sterilizer (Tubular UHT)",
      subCategoryLabel: "Pre-Processing, Extraction & Sterilization",
      dimensions: "Tubular Heating, Holding & Cooling Combined Flow",
      weight: "High Automation · Multi-Safety Interlocks",
      description:
        "Tubular sterilization system designed for one-off UHT sterilization and cooling of milk, juices, and viscous beverages, featuring modular heating/holding/cooling sections and automated safety controls.",
    },
    "yjm-pipeline-preparation-system": {
      name: "Pipeline & Preparation System",
      subCategoryLabel: "Pre-Processing, Extraction & Sterilization",
      dimensions: "Formulation Tanks · Sanitary Transfer Pumps & Piping",
      weight: "Food-Grade SUS304/316L · PLC Recipe Mixing",
      description:
        "Integrated formulation tanks, sanitary manifolds, transfer pumps, and control panels for accurate beverage blending, stable transfer, and hygienic batch preparation.",
    },
    "yjm-cip-cleaning-system": {
      name: "CIP Cleaning System",
      subCategoryLabel: "Pre-Processing, Extraction & Sterilization",
      dimensions: "Acid, Alkali & Pure Water Tank Multi-Loop CIP",
      weight: "Automated Temp, Flow & Chemical Dosing Control",
      description:
        "Automated Clean-In-Place (CIP) station that sanitizes tanks, piping, and filling equipment without disassembly by precisely controlling cleaning chemical concentration, flow rate, and temperature.",
    },
    "yjm-inverse-sterilizer-machine": {
      name: "Inverse Sterilizer Machine",
      subCategoryLabel: "Pre-Processing, Extraction & Sterilization",
      dimensions: "Capacity 5,000–36,000 BPH · Sterilizing Time 15–40 s",
      weight: "Zero Extra Heat Source · Bottle Flipping & Reset Unit",
      description:
        "Automatic bottle-inverting sterilizer utilizing internal hot-fill beverage heat to disinfect PET bottle necks and inner cap surfaces (15–40 seconds) with zero external energy heating source.",
    },
    "yjm-spray-cooling-tunnel": {
      name: "Spray Cooling Tunnel (PLJ Series)",
      subCategoryLabel: "Pre-Processing, Extraction & Sterilization",
      dimensions: "Models PLJ-1000 / 2000 / 3000 / 5000 · Belt Width 1,500 mm",
      weight: "5,000–36,000 BPH · Cools to 36–40°C (15–20 min)",
      description:
        "Continuous spray cooling tunnel (PLJ-1000 to PLJ-5000) that reduces hot-fill PET tea, juice, and CSD temperatures to 36–40°C over 15–20 minutes on a 1,500 mm stepless belt (110–553 m/min).",
    },
    "yjm-combiblock": {
      name: "Blowing Filling Capping Combiblock Machine",
      subCategoryLabel: "Combiblock & Water Filling Lines",
      dimensions: "Models 6-24-6 to 20-80-18 · 6–20 Cavities",
      weight: "Capacity 12,000–42,000 BPH · EU CE Certified",
      description:
        "Synchronized 3-in-1 Combiblock integrating PET preform stretch-blow molding, hygienic air-filtered filling, and capping (12,000–42,000 BPH) built to EU CE standards for water, tea, juice, dairy, and energy drinks.",
    },
    "yjm-ultra-clean-line": {
      name: "Ultra Clean (Medium Temperature) Filling Production Line",
      subCategoryLabel: "Combiblock & Water Filling Lines",
      dimensions: "PET Bottle Container · 68–72°C & 4–6°C Filling",
      weight: "Capacity 6,000–36,000 BPH · Gravity / Weighing / Flow Meter",
      description:
        "Medium-temperature ultra-clean PET bottle filling production line (6,000–36,000 BPH) tailored for NFC freshly squeezed juices, tea, and protein beverages with gravity, negative-pressure, weighing, or flow-meter valves.",
    },
    "yjm-large-bottle-linear-monobloc": {
      name: "3–18L Large Bottle Water 3-in-1 Monobloc (Linear Type)",
      subCategoryLabel: "Combiblock & Water Filling Lines",
      dimensions: "3–18 Liter Large Water Bottles · Linear Auto Frame",
      weight: "Full Stainless Steel Contact Parts · High Stability",
      description:
        "Linear automatic washing, filling, and capping 3-in-1 monobloc for 3–18L large drinking water bottles, featuring industrial electrical drives and full food-grade stainless steel liquid-contact construction.",
    },
    "yjm-qgf-full-auto-filling": {
      name: "QGF Series 3 / 5 Gallon Full Automatic Filling Machine",
      subCategoryLabel: "Combiblock & Water Filling Lines",
      dimensions: "3 & 5 Gallon Barrels · Continuous Washer-Filler-Capper",
      weight: "QGF Series Full Automatic Barrel Water Line",
      description:
        "Full automatic QGF Series barrel water washing, filling, and capping machine for 3- and 5-gallon returnable jugs, delivering sanitary pressurized internal rinsing and automatic cap pressing.",
    },
    "yjm-qgf-5-gallon-filling": {
      name: "QGF Series 5 Gallon Barrel Filling Machine",
      subCategoryLabel: "Combiblock & Water Filling Lines",
      dimensions: "Multi-Row High-Output 5 Gallon Filling Station",
      weight: "Enclosed SUS304 Cabinet · PLC Control",
      description:
        "High-capacity multi-nozzle 5-gallon barrel filling module in the QGF Series with fully enclosed sanitary stainless steel housing and PLC automation for large bottled water plants.",
    },
    "yjm-qgf-5-gallon-palletizer": {
      name: "QGF Series 5 Gallon Barrel Palletizer",
      subCategoryLabel: "Combiblock & Water Filling Lines",
      dimensions: "Multi-Layer 5 Gallon Barrel Pallet Stacking",
      weight: "Dedicated Gallon Neck Gripper · SUS304 Frame",
      description:
        "Automated 5-gallon barrel palletizer within the QGF Series line designed to pick, group, and stack filled drinking water barrels onto pallets cleanly with minimal manual handling.",
    },
    "yjm-qgf-automatic-bagging": {
      name: "QGF Series Automatic Gallon Bagging Machine",
      subCategoryLabel: "Combiblock & Water Filling Lines",
      dimensions: "Automated Hygienic Plastic Sleeve Bagging for 5G Barrels",
      weight: "HMI Touchscreen Control · Stainless Steel Body",
      description:
        "Automatic PE protective sleeve bagging unit in the QGF Series line that wraps filled 5-gallon barrels prior to palletizing, keeping exteriors dust-free during warehousing and transport.",
    },
    "yjm-hot-fill-pet-monobloc": {
      name: "Washing, Hot Filling, Capping 3-in-1 Monobloc (PET Bottle)",
      subCategoryLabel: "3-in-1 Monoblocs (Hot Fill, Pulp & CSD)",
      dimensions: "Volume 330–4,000 ml · Bottle Neck 28 mm / 38 mm",
      weight: "3,000–36,000 BPH (500 ml) · Pressure Filling 85–90°C",
      description:
        "3-in-1 rotary pressure hot-filling monobloc (85–90°C) for heat-resistant PET bottles (330–4,000 ml, 3,000–36,000 BPH), ideal for fruit juices, tea drinks, and energy beverages.",
    },
    "yjm-pulp-filling-monobloc": {
      name: "Pulp Filling 3-in-1 Monobloc",
      subCategoryLabel: "3-in-1 Monoblocs (Hot Fill, Pulp & CSD)",
      dimensions: "Volume 330–4,000 ml · Bottle Neck 28 mm / 38 mm",
      weight: "3,000–36,000 BPH (500 ml) · Gravity Filling 85–90°C",
      description:
        "Specialized 3-in-1 gravity hot-filling monobloc (85–90°C) engineered with non-clogging valves for fruit pulp, nata de coco, juice with particulates, tea, and energy drinks.",
    },
    "yjm-hot-fill-glass-monobloc": {
      name: "Washing, Hot Filling, Capping 3-in-1 Monobloc (Glass Bottle)",
      subCategoryLabel: "3-in-1 Monoblocs (Hot Fill, Pulp & CSD)",
      dimensions: "Volume 100–1,000 ml · Crown / Aluminum / 3–4 Screw Cap",
      weight: "5,000–36,000 BPH (500 ml) · Pressure Filling 85–90°C",
      description:
        "Glass bottle washing, hot-filling, and capping 3-in-1 monobloc (100–1,000 ml, 5,000–36,000 BPH) compatible with 3/4 lug twist-off caps, aluminum ROPP caps, and crown caps for juice, coffee, and protein drinks.",
    },
    "yjm-carbonated-beer-monobloc": {
      name: "Washing, Carbonated & Beer Filling, Capping 3-in-1 Monobloc",
      subCategoryLabel: "3-in-1 Monoblocs (Hot Fill, Pulp & CSD)",
      dimensions: "Volume 330–4,000 ml · Neck 28 mm / 38 mm",
      weight: "3,000–36,000 BPH (500 ml) · Counter-Pressure 0–4°C",
      description:
        "Isobaric counter-pressure 3-in-1 monobloc (0–4°C, 3,000–36,000 BPH) for carbonated soft drinks and beer, preserving dissolved CO₂ and ensuring smooth foam-free filling levels.",
    },
    "yjm-cans-non-carbonated-line": {
      name: "Non-Carbonated Tea, Juice & Protein Cans Filling Line",
      subCategoryLabel: "Can Filling Lines & Drinks Mixer",
      dimensions: "Volume 150–500 ml · Can Types 200 / 202 / 206 / 209",
      weight: "9,000–30,000 Cans/Hour · Gravity Filling 85–90°C",
      description:
        "Automated pop-top can filling and seaming production line (9,000–30,000 cans/h) for non-carbonated fruit juices, RTD coffee, tea, and protein beverages filled at 85–90°C.",
    },
    "yjm-cans-carbonated-line": {
      name: "Carbonated Soft Drinks Cans Filling, Capping Integrated Machine",
      subCategoryLabel: "Can Filling Lines & Drinks Mixer",
      dimensions: "Volume 150–500 ml · Can Types 200 / 202 / 206 / 209",
      weight: "9,000–30,000 Cans/Hour · Counter-Pressure 0–4°C",
      description:
        "Integrated 2-in-1 counter-pressure can filler and double seamer (0–4°C, 9,000–30,000 cans/h) engineered for carbonated soft drinks and sparkling beverages in 200–209 aluminum/tinplate cans.",
    },
    "yjm-drinks-mixer": {
      name: "Drinks Mixer (Vacuum Deoxidation Carbonator)",
      subCategoryLabel: "Can Filling Lines & Drinks Mixer",
      dimensions: "Gas-Liquid Injector · Vacuum Deoxidation System",
      weight: "Micro-Metering Syrup Ratio + Precision CO₂ Control",
      description:
        "High-precision beverage carbonator utilizing vacuum deoxidation and micro-metering valves to blend treated water, sugar syrup, and CO₂ evenly with low-pressure and low-level safety alarms.",
    },
    "yjm-unscramble-bottle-plp200a": {
      name: "Unscramble Bottle Machine (PLP-200A)",
      subCategoryLabel: "Unscrambler, Coding, Labeling & Shrink",
      dimensions: "2,300 × 2,210 × 2,300 mm · Bottle Φ50–Φ90 × H 150–310 mm",
      weight: "8,000 BPH (500 ml) · Power 3.6 kW · Weight 3,500 kg",
      description:
        "PLP-200A automatic plastic bottle unscrambler aligning round or square PET bottles upright onto air/slat conveyors at 8,000 BPH, reducing manual labor and preventing secondary contact contamination.",
    },
    "yjm-code-printer-laser": {
      name: "Code Printer — Laser Marking Machine",
      subCategoryLabel: "Unscrambler, Coding, Labeling & Shrink",
      dimensions: "Inline Gantry Stand · Zero Consumable Ink Operation",
      weight: "Permanent Production Date, Batch & Traceability Coding",
      description:
        "Industrial laser coder mounted directly over bottling conveyors for crisp, permanent marking of batch numbers, expiry dates, and traceability barcodes on PET, labels, and caps.",
    },
    "yjm-code-printer-cij": {
      name: "Code Printer — Continuous Inkjet (CIJ) Unit",
      subCategoryLabel: "Unscrambler, Coding, Labeling & Shrink",
      dimensions: "Mobile Stainless Cabinet · Non-Contact Printhead",
      weight: "Supports PET, Glass, Metal Cans, Caps & Cartons",
      description:
        "Industrial Continuous Inkjet (CIJ) coding system delivering fast-drying non-contact batch and date printing across wet or curved bottles, aluminum cans, closures, and outer cartons.",
    },
    "yjm-labeling-sleeve": {
      name: "Sleeve Labeling Machine",
      subCategoryLabel: "Unscrambler, Coding, Labeling & Shrink",
      dimensions: "Auto Sleeve Applicator + Integrated Shrink Tunnel",
      weight: "High-Speed Conveyor Sync · Full SUS304 Enclosure",
      description:
        "Automatic high-speed shrink sleeve applicator paired with a steam/electric shrink tunnel for full-body or neck tamper-evident sleeve labeling across cylindrical and contoured beverage bottles.",
    },
    "yjm-labeling-opp-hot-glue": {
      name: "OPP Hot Glue Labeling Machine",
      subCategoryLabel: "Unscrambler, Coding, Labeling & Shrink",
      dimensions: "Rotary Roll-Fed OPP Labeler · Hot-Melt Adhesive Wheel",
      weight: "Low Film Label Cost · High-Speed Bottling Line Ready",
      description:
        "High-speed rotary roll-fed OPP wrap-around labeling machine applying hot-melt glue only at overlapping seams, drastically reducing per-bottle label cost on water and beverage lines.",
    },
    "yjm-labeling-self-adhesive": {
      name: "Self-Adhesive Labeling Machine",
      subCategoryLabel: "Unscrambler, Coding, Labeling & Shrink",
      dimensions: "Linear Pressure-Sensitive Sticker Applicator",
      weight: "Servo Optical Sensor · Touchscreen PLC Control",
      description:
        "Precision automatic self-adhesive sticker labeling machine with servo web feeding and optical detection for round, flat, or oval PET, glass, and HDPE packaging containers.",
    },
    "yjm-labeling-paste": {
      name: "Paste Labeling Machine",
      subCategoryLabel: "Unscrambler, Coding, Labeling & Shrink",
      dimensions: "Rotary Wet-Glue Paper Label Applicator",
      weight: "Dedicated for Glass Beer, Juice & Condiment Bottles",
      description:
        "Rotary paste-glue paper labeling system engineered for glass bottles such as beer, syrups, sauces, and juices, delivering wrinkle-free adhesion and rapid bottle format changeovers.",
    },
    "yjm-shrink-wrap-zp250a": {
      name: "ZP-250A Linear Shrink Wrapping Machine",
      subCategoryLabel: "Unscrambler, Coding, Labeling & Shrink",
      dimensions: "Overall Size 12,000 × 1,100 × 2,100 mm",
      weight: "15–20 packs/min · Power 30 kW · Weight 2,000 kg",
      description:
        "ZP-250A linear automatic PE film shrink wrapping machine (15–20 packs/min, 30 kW) combining multi-lane bottle collating, servo film sealing/cutting, and a constant-temperature shrink tunnel.",
    },
    "yjm-shrink-wrap-zp350a": {
      name: "ZP-350A High Speed Shrink Wrapping Machine",
      subCategoryLabel: "Unscrambler, Coding, Labeling & Shrink",
      dimensions: "Overall Size 12,000 × 1,100 × 2,100 mm",
      weight: "25–30 packs/min · Power 45 kW · Weight 2,500 kg",
      description:
        "ZP-350A high-speed film wrapping machine (25–30 packs/min, 45 kW) supporting bottomless PE multipacks as well as cardboard tray-supported bottles and canned beverage packs.",
    },
    "yjm-carton-packaging-machine": {
      name: "Carton Packaging Machine (Drop Type)",
      subCategoryLabel: "Carton Packer, Palletizer & Conveyors",
      dimensions: "Auto Case Erecting → Drop Packing → Top/Bottom Sealing",
      weight: "Ideal for Mineral Water, Beverages, Beer & Glass Bottles",
      description:
        "Drop-type automatic case packer built for fast, gentle carton loading of bottled beverages, mineral water, beer, and infusion bottles—integrating carton erection, gripping drop, and tape sealing.",
    },
    "yjm-palletizer-low-position": {
      name: "Low-Position Carton & Shrink Pack Palletizer",
      subCategoryLabel: "Carton Packer, Palletizer & Conveyors",
      dimensions: "Low-Position Layer-by-Layer · Side Infeed Layout",
      weight: ">30% Lower CapEx vs Robot · PLC & VFD Drive",
      description:
        "Space-saving side-infeed low-position palletizer using layer-by-layer stacking that cuts investment costs by over 30% compared to robotic arms while handling both cartons and shrink-wrapped packs via HMI.",
    },
    "yjm-robot-palletizer-zpmd05": {
      name: "Robot Palletizer (ZPMD-05)",
      subCategoryLabel: "Carton Packer, Palletizer & Conveyors",
      dimensions: "Working Radius 800–3,150 mm · Stack Height < 2,000 mm",
      weight: "10–40 cartons/min · Payload 80–700 kg · 12 kW (380V)",
      description:
        "ZPMD-05 articulated robotic palletizer featuring touchscreen recipe switching (10–40 cycles/min, 80–700 kg payload, 8–10 empty pallet magazine) for cartons, plastic crates, shrink films, and barrels.",
    },
    "yjm-online-winding-machine": {
      name: "Online Winding Machine (Stretch Wrapper)",
      subCategoryLabel: "Carton Packer, Palletizer & Conveyors",
      dimensions: "Max Load (500–1200)² × 1,800 mm · Turntable 1,800 × 625 mm",
      weight: "250% Pre-Stretch · 0–15 rpm · LLDPE Film",
      description:
        "Automatic inline pallet stretch wrapper built with a cast-aluminum film carriage providing up to 250% dynamic pre-stretch, photoelectric load height sensing, and programmable top/bottom LLDPE wraps.",
    },
    "yjm-bottles-conveying-belt": {
      name: "Bottles Conveying Belt System",
      subCategoryLabel: "Carton Packer, Palletizer & Conveyors",
      dimensions: "Multi-Track Stainless Steel & Modular Chain Conveyors",
      weight: "Connects Fillers, Pasteurizers, Labelers & Case Packers",
      description:
        "Smooth multi-track slat-top conveying system linking bottle fillers, cooling tunnels, labeling units, and secondary packers with synchronized buffer control to eliminate tipping or bottlenecks.",
    },
    "yjm-pet-empty-air-conveyor": {
      name: "PET Empty Bottles Air Conveyor",
      subCategoryLabel: "Carton Packer, Palletizer & Conveyors",
      dimensions: "Airflow Rate 2,500 m³/h · 3-Step Pneumatic Guardrails",
      weight: "Fan Power 2.2–3 kW · PLC VFD Pressure Control",
      description:
        "Turnkey pneumatic neck-ring air conveyor transporting empty PET bottles cleanly from blow molders to fillers across turns and elevations with 2.2–3 kW PLC-regulated fans (2,500 m³/h) preventing jams or scuffs.",
    },
    "yjm-line-small-bottle-water": {
      name: "Small Bottle Drinking Water Filling Production Line",
      subCategoryLabel: "Complete Turnkey Production Lines",
      dimensions: "Small PET Bottles (200–1,500 ml) · Turnkey Complete Line",
      weight: "Water Treatment → Blow/Combiblock → Labeler → Shrink/Packer",
      description:
        "End-to-end turnkey bottling plant for purified or mineral drinking water in small PET bottles, covering RO water treatment, Combiblock blow-fill-cap, OPP/sleeve labeling, date coding, and shrink wrapping.",
    },
    "yjm-line-barreled-water": {
      name: "Barreled Drinking Water Filling Production Line",
      subCategoryLabel: "Complete Turnkey Production Lines",
      dimensions: "3 & 5 Gallon Barrels (QGF Turnkey Line)",
      weight: "Decapper → Washer → Filler → Capper → Bagger & Palletizer",
      description:
        "Complete QGF turnkey barrel water line from automatic decapping and internal/external scrubbing to high-speed washing-filling-capping, light inspection, shrink neck sealing, bagging, and palletizing.",
    },
    "yjm-line-carbonated-beverage": {
      name: "Carbonated Beverage Filling Production Line",
      subCategoryLabel: "Complete Turnkey Production Lines",
      dimensions: "Sugar Dissolver → Vacuum Carbonator → Isobaric 3-in-1",
      weight: "Counter-Pressure 0–4°C · Full CSD Plant Setup",
      description:
        "Integrated turnkey carbonated soft drink plant line comprising syrup preparation, water chillers, vacuum deoxidation drinks mixer, counter-pressure 3-in-1 monobloc, and automated case/shrink packing.",
    },
    "yjm-line-juice-hot-filling": {
      name: "Juice / Pulp Hot Filling Production Line",
      subCategoryLabel: "Complete Turnkey Production Lines",
      dimensions: "Extraction → UHT → Hot-Fill 85–90°C → Inverse & Cooling",
      weight: "Designed for PET Bottle Tea, Fruit Juice & Pulp Drinks",
      description:
        "Turnkey PET hot-fill beverage line integrating tea extraction & sugar blending, tubular/plate UHT sterilization, 85–90°C hot-filling monobloc, inverse cap sterilizer, spray cooling tunnel, and sleeve labeler.",
    },
    "yjm-line-glass-bottle": {
      name: "Glass Bottle Filling Production Line",
      subCategoryLabel: "Complete Turnkey Production Lines",
      dimensions: "Glass Bottles 100–1,000 ml · Crown / ROPP / Lug Caps",
      weight: "Integrated with Paste Labeling & Drop-Type Carton Packer",
      description:
        "Complete glass-bottle beverage line engineered for RTD coffee, protein drinks, fruit juices, beer, and sparkling soda, featuring multi-cap monoblocs, cooling tunnels, wet-glue labelers, and carton packers.",
    },
    "yjm-line-edible-oil": {
      name: "Edible Oil Filling Production Line",
      subCategoryLabel: "Complete Turnkey Production Lines",
      dimensions: "PET Bottles & Jerrycans 500 ml – 5 Liters",
      weight: "Flow-Meter / Piston Anti-Drip Filling & Carton Packing",
      description:
        "Turnkey edible cooking oil packaging line integrating bottle unscrambling, anti-drip precision volumetric/weighing filling, servo capping, front-and-back sticker labeling, laser coding, and carton palletizing.",
    },
    "yjm-line-pop-top-can": {
      name: "Pop-Top Can Filling Production Line",
      subCategoryLabel: "Complete Turnkey Production Lines",
      dimensions: "Cans 200 / 202 / 206 / 209 · 9,000–30,000 Cans/Hour",
      weight: "Supports Hot-Fill Non-Carbonated & Cold Carbonated Lines",
      description:
        "Turnkey aluminum pop-top can packaging line including empty can depalletizer, rinser, filler-seamer monobloc, warming/cooling tunnel, air knife dryer, coding, and ZP-350A shrink/tray wrapping.",
    },
  },
  zh: {
    "yjm-extraction-system": {
      name: "茶叶萃取系统 (Extraction System)",
      subCategoryLabel: "前处理、萃取与杀菌系统",
      dimensions: "分段分级萃取工艺 · 低温保香与高温提浓",
      weight: "食品级不锈钢 · PLC 全自动温控",
      description:
        "采用低温与高温分级萃取技术，有效提取茶叶有效成分并保留茶汤色泽、香气与醇正口感，防止过度溶出导致的浑浊现象。",
    },
    "yjm-soluble-sugar-system": {
      name: "全自动溶糖系统 (Soluble Sugar System)",
      subCategoryLabel: "前处理、萃取与杀菌系统",
      dimensions: "砂糖输送、化糖、过滤、杀菌、冷却及储糖",
      weight: "卫生级不锈钢 · 可选真空脱气模块",
      description:
        "集糖粉气力输送、化糖搅拌、糖浆巴氏杀菌、精密过滤、板式冷却、储糖暂存及真空脱气于一体，满足果汁及风味饮料的高纯度糖浆配制需求。",
    },
    "yjm-plate-sterilizer": {
      name: "板式灭菌器 (Plate Sterilizer UHT)",
      subCategoryLabel: "前处理、萃取与杀菌系统",
      dimensions: "单段 / 双段 / 多段热回收换热结构",
      weight: "结构紧凑省地 · 支持 CIP 在线清洗",
      description:
        "适用于牛奶、果汁、茶饮料、啤酒及保健饮料的巴氏杀菌与 UHT 超高温瞬时灭菌及冷却，热回收效率高、占地紧凑且可直接联机 CIP 清洗。",
    },
    "yjm-pipe-sterilizer": {
      name: "管式灭菌器 (Pipe Sterilizer)",
      subCategoryLabel: "前处理、萃取与杀菌系统",
      dimensions: "管式升温、保温杀菌与多级冷却组合流程",
      weight: "高自动化安全联锁 · 精密控温稳压",
      description:
        "专为牛奶、浓缩果汁及中高粘度饮品设计的一次性管式杀菌机组，可根据工艺灵活组合升温、保温与冷却段，大幅延长产品保质期。",
    },
    "yjm-pipeline-preparation-system": {
      name: "管道及调配系统 (Pipeline & Preparation)",
      subCategoryLabel: "前处理、萃取与杀菌系统",
      dimensions: "混料配比罐组 · 卫生级离心泵与阀门管网",
      weight: "SUS304/316L 镜面抛光 · 配比精度高",
      description:
        "集成原液调配罐、卫生级输液泵、气动蝶阀及PLC配方控制系统，保障饮料生产线液体输送稳定、原料混配精准且全流程符合食品卫生规范。",
    },
    "yjm-cip-cleaning-system": {
      name: "CIP 原位清洗系统 (CIP Cleaning System)",
      subCategoryLabel: "前处理、萃取与杀菌系统",
      dimensions: "酸罐、碱罐与热水纯水多回路自动清洗站",
      weight: "温度、流量与酸碱电导率自动测控",
      description:
        "无需拆卸设备或管道即可对储罐、输送管路及灌装主机执行酸洗、碱洗与纯水冲洗的全自动 CIP 系统，显著降低停机耗时并保障食品安全。",
    },
    "yjm-inverse-sterilizer-machine": {
      name: "倒瓶杀菌机 (Inverse Sterilizer Machine)",
      subCategoryLabel: "前处理、萃取与杀菌系统",
      dimensions: "产能 5,000–36,000 瓶/小时 · 杀菌时间 15–40 秒",
      weight: "利用瓶内余热消毒瓶口盖内壁 · 节能免外源加热",
      description:
        "专为热灌装 PET 瓶茶果汁设计，通过链道翻瓶利用自身高温饮品对瓶口及瓶盖内侧持续灭菌 15–40 秒，无需额外蒸汽电热，高效节能。",
    },
    "yjm-spray-cooling-tunnel": {
      name: "喷淋冷却隧道 (PLJ 系列 Spray Cooling Tunnel)",
      subCategoryLabel: "前处理、萃取与杀菌系统",
      dimensions: "PLJ-1000 / 2000 / 3000 / 5000 · 网带宽度 1,500 mm",
      weight: "5,000–36,000 BPH · 降温至 36–40°C（15–20 分钟）",
      description:
        "PLJ 系列多温区喷淋冷却隧道可将热灌装茶果汁及饮料平稳降温至 36–40°C，网带无级调速 110–553 m/min，蒸汽压力 0.4 MPa。",
    },
    "yjm-combiblock": {
      name: "吹灌旋一体设备 (Combiblock 吹瓶灌装旋盖机)",
      subCategoryLabel: "吹灌旋一体机及桶装/瓶装水生产线",
      dimensions: "型号 6-24-6 至 20-80-18 · 6–20 吹瓶模腔",
      weight: "产能 12,000–42,000 瓶/小时 · 欧盟 CE 标准",
      description:
        "将 PET 瓶胚吹瓶、洁净过滤灌装与旋盖三道工序高度集成于一体，大盘主传动稳定无瓶卡顿，符合欧盟 CE 标准，适用于纯净水、茶果汁与功能饮料。",
    },
    "yjm-ultra-clean-line": {
      name: "超洁净（中温）灌装生产线 (Ultra Clean Line)",
      subCategoryLabel: "吹灌旋一体机及桶装/瓶装水生产线",
      dimensions: "适用 PET 瓶 · 灌装温度 68~72°C / 4~6°C",
      weight: "产能 6,000–36,000 BPH · 重力/称重/流量计灌装",
      description:
        "面向 NFC 鲜榨果汁、高端茶饮与蛋白饮料的中温超洁净灌装产线，提供重力、微负压、电子称重或流量计等多种灌装阀配置。",
    },
    "yjm-large-bottle-linear-monobloc": {
      name: "3–18L 大瓶水冲洗、灌装、封口三合一机（直线式）",
      subCategoryLabel: "吹灌旋一体机及桶装/瓶装水生产线",
      dimensions: "适用 3–18 升大瓶装饮用水 · 直线式结构",
      weight: "过流部件全不锈钢材质 · 运行平稳故障率低",
      description:
        "针对 3–18L 大容量 PET 桶瓶饮用水设计的全自动直线式洗灌封一体机，核心电器采用一线品牌元件，与水接触部件全部采用食品级不锈钢打造。",
    },
    "yjm-qgf-full-auto-filling": {
      name: "QGF 系列 3/5 加仑全自动桶装水灌装机",
      subCategoryLabel: "吹灌旋一体机及桶装/瓶装水生产线",
      dimensions: "适用 3 加仑与 5 加仑 PC/PET 饮水桶",
      weight: "QGF 系列冲洗、灌装与压盖一体主机",
      description:
        "QGF 系列全自动桶装水核心主机，连续完成 3/5 加仑水桶的高压内外部冲洗、卫生定容灌装以及自动理盖压盖封口。",
    },
    "yjm-qgf-5-gallon-filling": {
      name: "QGF 系列多排高速 5 加仑桶装水灌装机",
      subCategoryLabel: "吹灌旋一体机及桶装/瓶装水生产线",
      dimensions: "多工位连续高压洗灌一体化机仓",
      weight: "全封闭 SUS304 不锈钢机箱 · PLC 程序控制",
      description:
        "面向大规模桶装水生产厂的多排工位 5 加仑洗灌封主机，封闭式不锈钢卫生间设计，PLC 智能控制多道冲洗与定量灌装过程。",
    },
    "yjm-qgf-5-gallon-palletizer": {
      name: "QGF 系列 5 加仑桶装水自动码垛机",
      subCategoryLabel: "吹灌旋一体机及桶装/瓶装水生产线",
      dimensions: "5 加仑成品水桶多层自动码垛堆叠",
      weight: "专用桶颈伺服夹具 · 不锈钢重型机架",
      description:
        "QGF 桶装水整线配套的 5 加仑自动码垛设备，可快速精准抓取成品大桶按设定层数整齐码放至托盘，大幅减轻人工搬运负荷。",
    },
    "yjm-qgf-automatic-bagging": {
      name: "QGF 系列全自动桶装水套袋机",
      subCategoryLabel: "吹灌旋一体机及桶装/瓶装水生产线",
      dimensions: "5 加仑水桶自动套防护 PE 薄膜袋",
      weight: "触摸屏控制参数 · 全不锈钢机体",
      description:
        "位于桶装水灌装封盖后的全自动套袋机组，在码垛入库前为每只 5 加仑水桶自动套上洁净防护外袋，防止仓储与物流过程中的灰尘污染。",
    },
    "yjm-hot-fill-pet-monobloc": {
      name: "冲洗、热灌装、封口三合一机（PET 瓶）",
      subCategoryLabel: "三合一灌装机（热灌装、果肉与含气饮料）",
      dimensions: "容量 330–4,000 ml · 瓶口 28 mm / 38 mm",
      weight: "产能 3,000–36,000 BPH（500 ml）· 85–90°C 等压热灌",
      description:
        "专为耐高温结晶瓶口 PET 瓶设计的 85–90°C 热灌装三合一机组，广泛应用于果汁、茶饮料、运动及功能型饮品的工业化连线生产。",
    },
    "yjm-pulp-filling-monobloc": {
      name: "果肉饮料灌装三合一机 (Pulp Filling Monobloc)",
      subCategoryLabel: "三合一灌装机（热灌装、果肉与含气饮料）",
      dimensions: "容量 330–4,000 ml · 瓶口 28 mm / 38 mm",
      weight: "产能 3,000–36,000 BPH · 85–90°C 重力防堵灌装",
      description:
        "针对含大颗粒果肉、椰果粒及高纤维果汁研发的重力热灌装三合一机，大口径防堵灌装阀确保果肉悬浮均匀且定量精准。",
    },
    "yjm-hot-fill-glass-monobloc": {
      name: "冲洗、热灌装、封口三合一机（玻璃瓶）",
      subCategoryLabel: "三合一灌装机（热灌装、果肉与含气饮料）",
      dimensions: "容量 100–1,000 ml · 三/四旋盖、铝防盗盖、皇冠盖",
      weight: "产能 5,000–36,000 BPH · 压力热灌 85–90°C",
      description:
        "专为即饮咖啡、植物蛋白饮、果蔬汁及调味酒玻璃瓶设计的洗灌封三合一机，支持三/四旋马口铁盖、铝防盗盖及皇冠盖多规格配置。",
    },
    "yjm-carbonated-beer-monobloc": {
      name: "冲洗、汽水/啤酒等压灌装、封口三合一机",
      subCategoryLabel: "三合一灌装机（热灌装、果肉与含气饮料）",
      dimensions: "容量 330–4,000 ml · 瓶口 28 mm / 38 mm",
      weight: "产能 3,000–36,000 BPH · 0–4°C 等压背压灌装",
      description:
        "采用精密等压背压阀与液位回气管路设计（0–4°C），防止气泡溢涌并确保汽水、气泡水与啤酒的 CO₂ 含气量高度稳定。",
    },
    "yjm-cans-non-carbonated-line": {
      name: "不含气茶、果汁、蛋白饮料易拉罐灌装生产线",
      subCategoryLabel: "易拉罐灌装线及饮料混合机",
      dimensions: "容量 150–500 ml · 罐型 200 / 202 / 206 / 209",
      weight: "产能 9,000–30,000 罐/小时 · 85–90°C 重力灌装",
      description:
        "集自动洗罐、85–90°C 高温重力灌装与高速双重卷边封罐于一体，专用于凉茶、果汁、咖啡及植物蛋白易拉罐饮品连续生产。",
    },
    "yjm-cans-carbonated-line": {
      name: "易拉罐含气饮料灌装、封盖二合一机",
      subCategoryLabel: "易拉罐灌装线及饮料混合机",
      dimensions: "容量 150–500 ml · 罐型 200 / 202 / 206 / 209",
      weight: "产能 9,000–30,000 罐/小时 · 0–4°C 等压灌装",
      description:
        "专为碳酸饮料与气泡饮易拉罐设计的等压背压灌装封盖一体机（0–4°C），同步与高速卷封机刚性联动，封口严密、耗气率低。",
    },
    "yjm-drinks-mixer": {
      name: "全自动高精度饮料混合机 (Drinks Mixer)",
      subCategoryLabel: "易拉罐灌装线及饮料混合机",
      dimensions: "气液特制射流器 · 真空脱氧碳化技术",
      weight: "水糖微计量比例控制 + CO₂ 精密稳压报警",
      description:
        "采用真空脱氧与特制气液混合器，精确按比例混合纯净水、浓缩糖浆与高纯二氧化碳气体，含气量充足且配液低液位/低压自动报警。",
    },
    "yjm-unscramble-bottle-plp200a": {
      name: "PLP-200A 全自动高速理瓶机",
      subCategoryLabel: "理瓶机、喷码机、贴标套标机及热收缩包装机",
      dimensions: "2,300 × 2,210 × 2,300 mm · 瓶径 Φ50–90 × 高 150–310 mm",
      weight: "产能 8,000 瓶/小时（500 ml）· 3.6 kW · 自重 3,500 kg",
      description:
        "自动将杂乱堆放的圆瓶或方瓶 PET 塑料瓶理顺立正并送入风道输送线，替代繁重人工摆瓶并彻底杜绝手部接触二次污染。",
    },
    "yjm-code-printer-laser": {
      name: "工业激光喷码机 (Laser Code Printer)",
      subCategoryLabel: "理瓶机、喷码机、贴标套标机及热收缩包装机",
      dimensions: "立式升降龙门支架 · 免油墨耗材洁净打标",
      weight: "高速永久标识生产批号、日期与防伪溯源码",
      description:
        "直接跨装在灌装输送带上方的高速激光标识主机，可在 PET 瓶身、瓶盖及标签膜表面实现永久清晰的日期与批次追溯打码。",
    },
    "yjm-code-printer-cij": {
      name: "连续小字符喷墨喷码机 (CIJ Inkjet Printer)",
      subCategoryLabel: "理瓶机、喷码机、贴标套标机及热收缩包装机",
      dimensions: "不锈钢移动推车机柜 · 非接触高速喷印头",
      weight: "适用 PET 瓶、玻璃瓶、易拉罐、瓶盖与外纸箱",
      description:
        "配备快干抗迁移油墨系统的工业连续小字符喷码机，可在潮湿冷凝或异形包装表面高速稳定喷印产品批号及保质期信息。",
    },
    "yjm-labeling-sleeve": {
      name: "全自动套标机 (Sleeve Labeling Machine)",
      subCategoryLabel: "理瓶机、喷码机、贴标套标机及热收缩包装机",
      dimensions: "双面分切套标主机 + 蒸汽/电热收缩炉",
      weight: "输送变频联动同步 · 全不锈钢主机架构",
      description:
        "全自动高速套标与热缩一体化设备，适用于瓶口防盗膜及瓶身全彩热缩膜套标作业，对圆瓶、方瓶及异形瓶均可紧密平整包裹。",
    },
    "yjm-labeling-opp-hot-glue": {
      name: "OPP 热熔胶贴标机 (OPP Hot Glue Labeler)",
      subCategoryLabel: "理瓶机、喷码机、贴标套标机及热收缩包装机",
      dimensions: "转盘式连续卷膜供标 · 精密热熔胶涂布滚轮",
      weight: "大幅节省单瓶标签膜耗材成本 · 适应超高速产线",
      description:
        "采用整卷低成本 OPP 膜及局部热熔点胶技术的转盘式贴标机，高速稳定运转且封边平滑牢固，特别适合饮用水及饮料大型产线。",
    },
    "yjm-labeling-self-adhesive": {
      name: "全自动不干胶贴标机 (Self-Adhesive Labeler)",
      subCategoryLabel: "理瓶机、喷码机、贴标套标机及热收缩包装机",
      dimensions: "直线式单面 / 双面 / 圆瓶周向不干胶贴标",
      weight: "伺服光眼精准定位 · HMI 人机界面参数记忆",
      description:
        "配备伺服出标驱动与光纤传感检测的全自动不干胶贴标机，出标平稳无气泡，可轻松应对玻璃瓶、PET、HDPE 塑料桶等多品种换产。",
    },
    "yjm-labeling-paste": {
      name: "自动浆糊贴标机 (Paste Labeling Machine)",
      subCategoryLabel: "理瓶机、喷码机、贴标套标机及热收缩包装机",
      dimensions: "转盘式湿胶纸质标签贴标系统",
      weight: "专为啤酒、果酒、果汁及酱料玻璃瓶设计",
      description:
        "专为玻璃瓶设计的全自动湿胶浆糊纸标贴标机，可稳定贴附颈标、腹标及背标，胶水用量省且换型调节快速便捷。",
    },
    "yjm-shrink-wrap-zp250a": {
      name: "ZP-250A 直线式热收缩膜包装机",
      subCategoryLabel: "理瓶机、喷码机、贴标套标机及热收缩包装机",
      dimensions: "外形尺寸 L12000 × W1100 × H2100 mm",
      weight: "包装速度 15–20 包/分 · 功率 30 kW · 重 2,000 kg",
      description:
        "集自动分道整列、PE 热收缩膜包裹封切及恒温热风收缩炉于一体的直线式膜包机（15–20 包/分钟），成包紧实美观、适合长途堆码运输。",
    },
    "yjm-shrink-wrap-zp350a": {
      name: "ZP-350A 高速热收缩裹包机",
      subCategoryLabel: "理瓶机、喷码机、贴标套标机及热收缩包装机",
      dimensions: "外形尺寸 L12000 × W1100 × H2100 mm",
      weight: "包装速度 25–30 包/分 · 功率 45 kW · 重 2,500 kg",
      description:
        "高速型全自动 PE 热收缩膜包机（25–30 包/分钟，总功率 45 kW），支持无托盘直包以及彩箱底托式瓶装/罐装饮品组合裹包。",
    },
    "yjm-carton-packaging-machine": {
      name: "落差式全自动纸箱包装机 (Carton Packer)",
      subCategoryLabel: "装箱机、码垛机、缠绕机与瓶装输送系统",
      dimensions: "自动开箱 → 分瓶落差装箱 → 上下同步封箱",
      weight: "适用矿泉水、茶果汁、啤酒、白酒及输液瓶装箱",
      description:
        "采用平稳落差式抓放装箱机构的全自动装箱生产线，兼容性强、调型快捷，将瓶装成品准确装入纸箱后自动完成折盖封箱。",
    },
    "yjm-palletizer-low-position": {
      name: "侧进箱低位自动码垛机 (Low-Position Palletizer)",
      subCategoryLabel: "装箱机、码垛机、缠绕机与瓶装输送系统",
      dimensions: "行业先进低位逐层码垛设计 · 侧进箱省空间",
      weight: "较机器人总成本省 30%+ · PLC 与变频控制",
      description:
        "采用侧进箱与低位逐层推送理念的高效码垛机，比机器人码垛总体节省 30% 以上成本，可在触摸屏直接切换多种纸箱及膜包堆叠方式。",
    },
    "yjm-robot-palletizer-zpmd05": {
      name: "ZPMD-05 全自动机器人码垛机",
      subCategoryLabel: "装箱机、码垛机、缠绕机与瓶装输送系统",
      dimensions: "工作半径 800–3,150 mm · 码垛高度 < 2,000 mm（可定制）",
      weight: "10–40 箱/分 · 负载 80–700 kg · 380V 12 kW",
      description:
        "ZPMD-05 工业关节机器人码垛系统，内置 8–10 个空托盘自动供给库位，每分钟可完成 10–40 次纸箱、塑框、袋包或大桶的柔性码垛。",
    },
    "yjm-online-winding-machine": {
      name: "在线式全自动托盘缠绕机 (Online Winding Machine)",
      subCategoryLabel: "装箱机、码垛机、缠绕机与瓶装输送系统",
      dimensions: "包装规格 (500–1200)² × 高 1,800 mm · 转盘 1,800 × 625 mm",
      weight: "预拉伸率高达 250% · 转速 0–15 rpm · LLDPE 膜",
      description:
        "纯铸铝轻型膜架与双链条升降立柱结构，支持高达 250% 动力预拉伸节约缠绕膜，光电自动测高并可单独设定顶部与底部加固层数。",
    },
    "yjm-bottles-conveying-belt": {
      name: "实瓶不锈钢链板输送系统 (Bottles Conveying Belt)",
      subCategoryLabel: "装箱机、码垛机、缠绕机与瓶装输送系统",
      dimensions: "多列无缝对接链板与变道缓冲合流系统",
      weight: "高承重耐磨链板 · 平稳衔接灌装至后道包装工段",
      description:
        "由多排不锈钢平板链与高分子耐磨滑轨构成的实瓶高速输送系统，带光电感应与变频调速控制，保证实瓶、玻璃瓶及易拉罐无积压磨损输送。",
    },
    "yjm-pet-empty-air-conveyor": {
      name: "PET 空瓶气流风道输送线 (PET Air Conveyor)",
      subCategoryLabel: "装箱机、码垛机、缠绕机与瓶装输送系统",
      dimensions: "总风量 2,500 m³/h · 气缸调节大中小瓶型护栏",
      weight: "风机功率 2.2–3 kW · PLC 变频恒压节能风控",
      description:
        "依托聚风开孔与 PLC 变频器稳定控制风压的 PET 空瓶风送线（2.2–3 kW，2,500 m³/h），支持气动切换大中小瓶径护栏且灵活转弯爬坡。",
    },
    "yjm-line-small-bottle-water": {
      name: "小瓶饮用水灌装生产线（整线方案）",
      subCategoryLabel: "七大整线灌装生产解决方案",
      dimensions: "小瓶 PET（200–1,500 ml）饮用水全套交钥匙产线",
      weight: "水处理 → 吹瓶/吹灌旋 → 贴标 → 激光打码 → 热缩膜包",
      description:
        "为瓶装纯净水与矿泉水厂提供的一站式整厂产线方案，涵盖原水反渗透处理、吹灌旋一体机、OPP 贴标、打码及热收缩/纸箱包装与码垛。",
    },
    "yjm-line-barreled-water": {
      name: "桶装纯净水灌装生产线（整线方案）",
      subCategoryLabel: "七大整线灌装生产解决方案",
      dimensions: "3 加仑 / 5 加仑大桶水全自动 QGF 交钥匙工程",
      weight: "自动拔盖 → 外洗 → 洗灌封 → 灯检 → 套袋 → 自动码垛",
      description:
        "覆盖 3/5 加仑回用桶装水的完整交钥匙生产线，从自动拔盖机、内外刷洗机、QGF 灌装压盖机到热缩桶口标、全自动套袋及 5 加仑码垛机。",
    },
    "yjm-line-carbonated-beverage": {
      name: "含气碳酸饮料灌装生产线（整线方案）",
      subCategoryLabel: "七大整线灌装生产解决方案",
      dimensions: "融糖调配 → 制冷混气 → 等压灌装 → 膜包装箱整线",
      weight: "0–4°C 背压防沫控制 · 高稳定碳酸饮料整线",
      description:
        "针对汽水、可乐与气泡苏打饮料打造的整厂工程，包含溶糖系统、饮料混合脱氧碳化机、等压三合一灌装机、温瓶风干及高速膜包/装箱。",
    },
    "yjm-line-juice-hot-filling": {
      name: "果汁 / 果肉热灌装生产线（整线方案）",
      subCategoryLabel: "七大整线灌装生产解决方案",
      dimensions: "萃取融糖 → UHT → 85–90°C 热灌 → 倒瓶与冷却隧道",
      weight: "适用于果茶、浓果汁与果粒饮品的 PET 整线工程",
      description:
        "完整涵盖茶叶萃取、UHT 杀菌机、85–90°C 热灌装或果肉灌装机、倒瓶杀菌机、PLJ 喷淋冷却隧道、吹干套标机及后端包装码垛系统。",
    },
    "yjm-line-glass-bottle": {
      name: "玻璃瓶饮料灌装生产线（整线方案）",
      subCategoryLabel: "七大整线灌装生产解决方案",
      dimensions: "100–1,000 ml 玻璃瓶 · 皇冠盖 / 铝防盗盖 / 旋盖配置",
      weight: "配套湿胶浆糊贴标机及落差式纸箱装箱系统",
      description:
        "适用于玻璃瓶装现磨咖啡、果酒、果汁、蛋白饮料及啤酒的全自动生产线，集玻璃瓶洗灌封、冷却杀菌、浆糊贴标及自动纸箱封装于一体。",
    },
    "yjm-line-edible-oil": {
      name: "食用油定量灌装生产线（整线方案）",
      subCategoryLabel: "七大整线灌装生产解决方案",
      dimensions: "适用 500 ml – 5 L PET 油瓶及 HDPE 手提桶",
      weight: "流量计/活塞防滴漏灌装 + 双面贴标与纸箱打包",
      description:
        "针对食用调和油与菜籽油设计的交钥匙灌装线，集成理瓶、多头防滴漏精准定量灌装、自动旋压盖、不干胶双面贴标、喷码及落差装箱机。",
    },
    "yjm-line-pop-top-can": {
      name: "易拉罐饮品灌装生产线（整线方案）",
      subCategoryLabel: "七大整线灌装生产解决方案",
      dimensions: "适用 200 / 202 / 206 / 209 罐型 · 9,000–30,000 罐/时",
      weight: "兼顾常温含气冷灌与热灌装不含气茶果饮全套产线",
      description:
        "全套铝制及马口铁易拉罐灌装生产工程，包含卸垛洗罐、高速灌装卷封一体机、喷淋冷却/温罐隧道、风刀吹干、激光打码及高速裹包膜包机。",
    },
  },
};
