import type { GalleryProductItem } from "./asiaGroupData";
import type { Locale } from "@/i18n/LanguageContext";

export type SiaplastCategoryId =
  | "sia-pp"
  | "sia-hdpe"
  | "sia-ldpe"
  | "sia-lldpe";

export interface SiaplastCategoryMeta {
  id: SiaplastCategoryId;
  count: number;
  name: Record<Locale, string>;
  subtitle: Record<Locale, string>;
}

export const SIAPLAST_CATEGORIES: SiaplastCategoryMeta[] = [
  {
    id: "sia-pp",
    count: 3,
    name: {
      id: "Biji Plastik PP ORI (Polypropylene)",
      en: "PP ORI Resin (Polypropylene)",
      zh: "PP ORI 原生聚丙烯树脂",
    },
    subtitle: {
      id: "PP Homopolymer, PP Random Copolymer & PP Impact (Block) Copolymer — tahan panas s/d ±100°C, stok Surabaya & Tangerang",
      en: "PP Homopolymer, Random Copolymer & Impact (Block) Copolymer — heat resistance up to ~100°C",
      zh: "均聚聚丙烯、无规共聚聚丙烯与抗冲（嵌段）共聚聚丙烯——耐温约 100°C",
    },
  },
  {
    id: "sia-hdpe",
    count: 3,
    name: {
      id: "Biji Plastik HDPE ORI (High Density PE)",
      en: "HDPE ORI Resin (High Density PE)",
      zh: "HDPE ORI 原生高密度聚乙烯",
    },
    subtitle: {
      id: "HDPE Blow Molding, HDPE Film & HDPE Injection — padat, kaku, tahan bahan kimia & tidak mudah bocor",
      en: "HDPE Blow Molding, Film & Injection grades — rigid, dense, chemical resistant & leak-proof",
      zh: "中空吹塑级、薄膜级及注塑级 HDPE——高刚性、耐化学腐蚀且防渗漏",
    },
  },
  {
    id: "sia-ldpe",
    count: 2,
    name: {
      id: "Biji Plastik LDPE ORI (Low Density PE)",
      en: "LDPE ORI Resin (Low Density PE)",
      zh: "LDPE ORI 原生低密度聚乙烯",
    },
    subtitle: {
      id: "LDPE Film & LDPE Injection — lentur, lembut, dan bening untuk kemasan fleksibel, shrink film & tutup lunak",
      en: "LDPE Film & Injection grades — flexible, soft & high clarity for shrink film & soft closures",
      zh: "薄膜级与注塑级 LDPE——柔韧透明，适用于透明包装袋、热收缩膜及软质瓶盖",
    },
  },
  {
    id: "sia-lldpe",
    count: 2,
    name: {
      id: "Biji Plastik LLDPE ORI (Linear Low Density PE)",
      en: "LLDPE ORI Resin (Linear Low Density PE)",
      zh: "LLDPE ORI 原生线性低密度聚乙烯",
    },
    subtitle: {
      id: "LLDPE Film & LLDPE Injection — lebih kuat ditarik dan tahan sobek untuk stretch film, kantong tebal & tandon air",
      en: "LLDPE Film & Injection grades — high tensile & tear strength for stretch film, heavy bags & water tanks",
      zh: "薄膜级与注塑级 LLDPE——抗拉强、耐撕裂，适用于缠绕膜、重型包装袋及水箱容器",
    },
  },
];

export const SIAPLAST_PRODUCTS: (GalleryProductItem & {
  category: "Biji Plastik (Virgin Resin)";
  companyKey: "PT Sinergi Abadi Plastik";
  subCategoryId: SiaplastCategoryId;
})[] = [
  // =========================================================================
  // 1. PP — Polypropylene ORI (3 Grade)
  // =========================================================================
  {
    id: "sia-pp-homopolymer",
    name: "PP Homopolymer (Virgin Resin ORI)",
    category: "Biji Plastik (Virgin Resin)",
    subCategoryId: "sia-pp",
    subCategoryLabel: "Biji Plastik PP ORI",
    material: "PP",
    entity: "PT Sinergi Abadi Plastik",
    companyKey: "PT Sinergi Abadi Plastik",
    dimensions: "Injection Molding · Extrusion (Tali Rafia, Karung, Film BOPP)",
    weight: "100% Virgin Kemasan Asli Pabrik · Non-Daur Ulang",
    description:
      "Resin PP Homopolymer murni 100% ORI berkarakter kaku dan kuat dengan ketahanan panas hingga ±100°C. Pilihan utama pabrik untuk karung plastik woven, tali rafia, film BOPP, tutup botol, serta barang injeksi umum (TDS & COA tersedia sesuai merek stok gudang Surabaya & Tangerang).",
    image: "/images/produk-entitas/siaplast/resin-pp-ori.webp",
    imageFit: "cover",
    sourceUrl: "https://siaplast.id/produk/pp/",
  },
  {
    id: "sia-pp-random-copolymer",
    name: "PP Random Copolymer (Virgin Resin ORI)",
    category: "Biji Plastik (Virgin Resin)",
    subCategoryId: "sia-pp",
    subCategoryLabel: "Biji Plastik PP ORI",
    material: "PP",
    entity: "PT Sinergi Abadi Plastik",
    companyKey: "PT Sinergi Abadi Plastik",
    dimensions: "Injection Molding · Thermoforming · Blow Molding",
    weight: "High Clarity & Food-Grade · Kemasan Segel Pabrik",
    description:
      "Resin PP Random Copolymer murni berkarakter lebih bening dan lentur dibanding homopolymer. Ideal untuk produksi gelas & cup plastik transparan, wadah makanan (food container) bening, kemasan blister, serta botol medis/kosmetik.",
    image: "/images/produk-entitas/siaplast/resin-vibratory-feeder.webp",
    imageFit: "cover",
    sourceUrl: "https://siaplast.id/produk/pp/",
  },
  {
    id: "sia-pp-impact-copolymer",
    name: "PP Impact (Block) Copolymer (Virgin Resin ORI)",
    category: "Biji Plastik (Virgin Resin)",
    subCategoryId: "sia-pp",
    subCategoryLabel: "Biji Plastik PP ORI",
    material: "PP",
    entity: "PT Sinergi Abadi Plastik",
    companyKey: "PT Sinergi Abadi Plastik",
    dimensions: "Heavy Injection Molding · Industrial & Otomotif",
    weight: "Tahan Benturan & Suhu Dingin · Original Sealed",
    description:
      "Resin PP Impact / Block Copolymer virgin dengan ketahanan benturan tinggi termasuk di suhu rendah. Banyak digunakan untuk ember, baskom, krat industri, kursi plastik, serta komponen otomotif.",
    image: "/images/produk-entitas/siaplast/resin-pellet-comparison.webp",
    imageFit: "cover",
    sourceUrl: "https://siaplast.id/produk/pp/",
  },

  // =========================================================================
  // 2. HDPE — High Density Polyethylene ORI (3 Grade)
  // =========================================================================
  {
    id: "sia-hdpe-blow-molding",
    name: "HDPE Blow Molding (Virgin Resin ORI)",
    category: "Biji Plastik (Virgin Resin)",
    subCategoryId: "sia-hdpe",
    subCategoryLabel: "Biji Plastik HDPE ORI",
    material: "HDPE",
    entity: "PT Sinergi Abadi Plastik",
    companyKey: "PT Sinergi Abadi Plastik",
    dimensions: "Extrusion Blow Molding · Botol, Jerigen, Galon & Drum",
    weight: "ESCR Tinggi & Tahan Bahan Kimia · Surabaya & Tangerang",
    description:
      "Resin HDPE Blow Molding murni yang padat, kaku, tahan bahan kimia, dan antibocor — diformulasikan khusus untuk produksi botol oli pelumas, botol deterjen, jerigen kimia, galon air, hingga drum industri.",
    image: "/images/produk-entitas/siaplast/resin-hdpe-ori.webp",
    imageFit: "cover",
    sourceUrl: "https://siaplast.id/produk/hdpe/",
  },
  {
    id: "sia-hdpe-film",
    name: "HDPE Film Grade (Virgin Resin ORI)",
    category: "Biji Plastik (Virgin Resin)",
    subCategoryId: "sia-hdpe",
    subCategoryLabel: "Biji Plastik HDPE ORI",
    material: "HDPE",
    entity: "PT Sinergi Abadi Plastik",
    companyKey: "PT Sinergi Abadi Plastik",
    dimensions: "Blown Film Extrusion · Kantong Kresek & Belanja HD",
    weight: "Tipis tapi Kuat Tarik · 100% Virgin Kemasan Asli",
    description:
      "Resin HDPE Film Grade murni dengan kekuatan tarik optimal pada ketebalan film tipis, menghasilkan kantong kresek HD, tas belanja ritel, dan lembaran liner higienis yang kuat serta ekonomis.",
    image: "/images/produk-entitas/siaplast/resin-vibratory-feeder.webp",
    imageFit: "cover",
    sourceUrl: "https://siaplast.id/produk/hdpe/",
  },
  {
    id: "sia-hdpe-injection",
    name: "HDPE Injection Molding (Virgin Resin ORI)",
    category: "Biji Plastik (Virgin Resin)",
    subCategoryId: "sia-hdpe",
    subCategoryLabel: "Biji Plastik HDPE ORI",
    material: "HDPE",
    entity: "PT Sinergi Abadi Plastik",
    companyKey: "PT Sinergi Abadi Plastik",
    dimensions: "Injection Molding · Pipa, Krat, Palet & Tutup Botol",
    weight: "Kekakuan Struktural Tinggi · Original Factory Sealed",
    description:
      "Resin HDPE Injection Grade murni dengan ketahanan impak dan kekakuan mekanis tinggi — tepat untuk cetakan krat logistik, palet plastik, tutup botol industri, bak truk thermoforming, dan peralatan rumah tangga.",
    image: "/images/produk-entitas/siaplast/resin-pellet-comparison.webp",
    imageFit: "cover",
    sourceUrl: "https://siaplast.id/produk/hdpe/",
  },

  // =========================================================================
  // 3. LDPE — Low Density Polyethylene ORI (2 Grade)
  // =========================================================================
  {
    id: "sia-ldpe-film",
    name: "LDPE Film Grade (Virgin Resin ORI)",
    category: "Biji Plastik (Virgin Resin)",
    subCategoryId: "sia-ldpe",
    subCategoryLabel: "Biji Plastik LDPE ORI",
    material: "LDPE",
    entity: "PT Sinergi Abadi Plastik",
    companyKey: "PT Sinergi Abadi Plastik",
    dimensions: "Blown / Cast Extrusion · Kemasan Bening, Shrink & Laminasi",
    weight: "Lentur, Lembut & Jernih · Stok Surabaya & Tangerang",
    description:
      "Resin LDPE Film murni yang sangat lentur, lembut, dan transparan serta mudah dibentuk menjadi film tipis — cocok untuk plastik kemasan bening, shrink film minuman/kaleng, kantong lentur, serta lapisan kertas & karton.",
    image: "/images/produk-entitas/siaplast/resin-ldpe-ori.webp",
    imageFit: "cover",
    sourceUrl: "https://siaplast.id/produk/ldpe/",
  },
  {
    id: "sia-ldpe-injection",
    name: "LDPE Injection Molding (Virgin Resin ORI)",
    category: "Biji Plastik (Virgin Resin)",
    subCategoryId: "sia-ldpe",
    subCategoryLabel: "Biji Plastik LDPE ORI",
    material: "LDPE",
    entity: "PT Sinergi Abadi Plastik",
    companyKey: "PT Sinergi Abadi Plastik",
    dimensions: "Injection Molding · Tutup Lentur & Botol Tetes Lunak",
    weight: "Fleksibel & Mudah Cetak · 100% Virgin Kemasan Asli",
    description:
      "Resin LDPE Injection murni dengan fleksibilitas tinggi untuk pencetakan tutup botol lunak, penutup snap-on lentur, botol tetes, komponen fleksibel, serta produk injeksi berdinding tipis.",
    image: "/images/produk-entitas/siaplast/resin-pellet-comparison.webp",
    imageFit: "cover",
    sourceUrl: "https://siaplast.id/produk/ldpe/",
  },

  // =========================================================================
  // 4. LLDPE — Linear Low Density Polyethylene ORI (2 Grade)
  // =========================================================================
  {
    id: "sia-lldpe-film",
    name: "LLDPE Film Grade (Virgin Resin ORI)",
    category: "Biji Plastik (Virgin Resin)",
    subCategoryId: "sia-lldpe",
    subCategoryLabel: "Biji Plastik LLDPE ORI",
    material: "LLDPE",
    entity: "PT Sinergi Abadi Plastik",
    companyKey: "PT Sinergi Abadi Plastik",
    dimensions: "Cast / Blown Extrusion · Stretch Film & Kantong Tebal",
    weight: "Ketahanan Tarik & Tusuk Tinggi · Non-Daur Ulang",
    description:
      "Resin LLDPE Film murni yang lebih kuat ditarik dan sangat tahan sobek dibanding LDPE konvensional — ideal untuk stretch film (plastik wrapping palet), karung film heavy-duty, serta material campuran penguat film LDPE.",
    image: "/images/produk-entitas/siaplast/resin-lldpe-ori.webp",
    imageFit: "cover",
    sourceUrl: "https://siaplast.id/produk/lldpe/",
  },
  {
    id: "sia-lldpe-injection",
    name: "LLDPE Injection & Rotational Grade (Virgin Resin ORI)",
    category: "Biji Plastik (Virgin Resin)",
    subCategoryId: "sia-lldpe",
    subCategoryLabel: "Biji Plastik LLDPE ORI",
    material: "LLDPE",
    entity: "PT Sinergi Abadi Plastik",
    companyKey: "PT Sinergi Abadi Plastik",
    dimensions: "Injection Molding & Rotomolding · Tutup Lentur & Tandon Air",
    weight: "Tahan Retak Tekanan (ESCR) · Original Sealed Bags",
    description:
      "Resin LLDPE murni grade injection/rotational yang memadukan kelenturan, ketahanan retak jangka panjang, serta daya tahan benturan — digunakan untuk tutup botol lentur, tandon air rotomolding, dan wadah industri.",
    image: "/images/produk-entitas/siaplast/resin-vibratory-feeder.webp",
    imageFit: "cover",
    sourceUrl: "https://siaplast.id/produk/lldpe/",
  },
];

export interface SiaplastProductOverlay {
  name: string;
  description: string;
  subCategoryLabel: string;
  dimensions?: string;
  weight?: string;
}

export const SIAPLAST_PRODUCT_TRANSLATIONS: {
  en: Record<string, SiaplastProductOverlay>;
  zh: Record<string, SiaplastProductOverlay>;
} = {
  en: {
    "sia-pp-homopolymer": {
      name: "PP Homopolymer (100% Virgin ORI)",
      subCategoryLabel: "PP ORI Resin (Polypropylene)",
      dimensions: "Injection Molding · Extrusion (Woven Sacks, Raffia, BOPP)",
      weight: "100% Virgin Factory-Sealed · Non-Recycled",
      description:
        "Rigid, high-strength 100% virgin PP Homopolymer resin with ~100°C heat tolerance—widely used for woven plastic sacks, raffia twine, BOPP packaging films, rigid bottle caps, and general injection goods (TDS & COA available upon inquiry).",
    },
    "sia-pp-random-copolymer": {
      name: "PP Random Copolymer (100% Virgin ORI)",
      subCategoryLabel: "PP ORI Resin (Polypropylene)",
      dimensions: "Injection Molding · Thermoforming · Blow Molding",
      weight: "High Clarity & Food-Contact Grade · Factory Sealed",
      description:
        "100% virgin PP Random Copolymer offering superior optical clarity and toughness for transparent beverage cups, clear food storage containers, thermoformed blister packs, and cosmetic bottles.",
    },
    "sia-pp-impact-copolymer": {
      name: "PP Impact / Block Copolymer (100% Virgin ORI)",
      subCategoryLabel: "PP ORI Resin (Polypropylene)",
      dimensions: "Heavy Injection Molding · Industrial Crates & Automotive",
      weight: "High Cold-Impact Resistance · Original Sealed",
      description:
        "High-impact virgin PP Block Copolymer engineered for durability at ambient and low temperatures—ideal for heavy pails, basins, logistics crates, molded chairs, and automotive components.",
    },
    "sia-hdpe-blow-molding": {
      name: "HDPE Blow Molding (100% Virgin ORI)",
      subCategoryLabel: "HDPE ORI Resin (High Density PE)",
      dimensions: "Extrusion Blow Molding · Bottles, Jerrycans & Barrels",
      weight: "High ESCR & Chemical Resistance · Surabaya & Tangerang",
      description:
        "Dense, rigid virgin HDPE Blow Molding resin resistant to chemicals and stress cracking—widely processed into lubricant/oil bottles, detergent bottles, chemical jerrycans, water gallons, and industrial drums.",
    },
    "sia-hdpe-film": {
      name: "HDPE Film Grade (100% Virgin ORI)",
      subCategoryLabel: "HDPE ORI Resin (High Density PE)",
      dimensions: "Blown Film Extrusion · T-Shirt & Shopping Bags",
      weight: "High Tensile at Thin Gauge · 100% Virgin Sealed",
      description:
        "100% virgin HDPE Film resin engineered for strong, puncture-resistant thin films—ideal for high-density carrier bags, retail shopping bags, and industrial food liners.",
    },
    "sia-hdpe-injection": {
      name: "HDPE Injection Molding (100% Virgin ORI)",
      subCategoryLabel: "HDPE ORI Resin (High Density PE)",
      dimensions: "Injection Molding · Crates, Pallets, Pipes & Caps",
      weight: "High Structural Stiffness · Original Factory Bags",
      description:
        "Virgin HDPE Injection grade combining high structural stiffness and impact strength for returnable plastic crates, heavy warehouse pallets, beverage caps, and extruded water pipes.",
    },
    "sia-ldpe-film": {
      name: "LDPE Film Grade (100% Virgin ORI)",
      subCategoryLabel: "LDPE ORI Resin (Low Density PE)",
      dimensions: "Blown / Cast Extrusion · Clear Packaging & Shrink Film",
      weight: "Soft, Flexible & High Clarity · Surabaya & Tangerang",
      description:
        "Soft, pliable, high-clarity 100% virgin LDPE Film resin easy to process into thin films for transparent retail bags, bottle/can multipack shrink film, and paper/board lamination coatings.",
    },
    "sia-ldpe-injection": {
      name: "LDPE Injection Molding (100% Virgin ORI)",
      subCategoryLabel: "LDPE ORI Resin (Low Density PE)",
      dimensions: "Injection Molding · Soft Closures & Squeeze Drop Bottles",
      weight: "Flexible Precision Molding · 100% Virgin Sealed",
      description:
        "100% virgin LDPE Injection grade providing smooth melt flow and soft flexibility for snap-fit soft lids, dropper squeeze bottles, and small pliable plastic accessories.",
    },
    "sia-lldpe-film": {
      name: "LLDPE Film Grade (100% Virgin ORI)",
      subCategoryLabel: "LLDPE ORI Resin (Linear Low Density PE)",
      dimensions: "Cast / Blown Extrusion · Stretch Wrap & Heavy-Duty Bags",
      weight: "High Tensile & Tear Resistance · Non-Recycled",
      description:
        "High-strength 100% virgin LLDPE Film resin offering superior elongation and tear resistance over standard LDPE—trusted for pallet stretch wrap, heavy-duty shipping sacks, and LDPE film strengthening blends.",
    },
    "sia-lldpe-injection": {
      name: "LLDPE Injection & Rotational Grade (100% Virgin ORI)",
      subCategoryLabel: "LLDPE ORI Resin (Linear Low Density PE)",
      dimensions: "Injection & Rotomolding · Flexible Caps & Water Tanks",
      weight: "High Stress-Crack Resistance · Factory Sealed Bags",
      description:
        "100% virgin LLDPE injection/rotational resin combining pliability and environmental stress-crack resistance (ESCR) for flexible container lids, industrial rotomolded water tanks, and technical parts.",
    },
  },
  zh: {
    "sia-pp-homopolymer": {
      name: "均聚聚丙烯 PP Homopolymer (100% 原生 ORI)",
      subCategoryLabel: "PP ORI 原生聚丙烯树脂",
      dimensions: "注塑成型 · 挤出工艺（塑编袋、拉丝打包带、BOPP 薄膜）",
      weight: "100% 原厂原包原生料 · 绝无再生掺假",
      description:
        "高刚性、高强度 100% 原生均聚聚丙烯颗粒（耐温约 100°C），广泛应用于塑编袋、撕裂膜拉菲草打包带、BOPP 包装膜、瓶盖及常规日用注塑制品（可根据库存牌号提供 TDS 与质检单）。",
    },
    "sia-pp-random-copolymer": {
      name: "无规共聚聚丙烯 PP Random Copolymer (100% 原生 ORI)",
      subCategoryLabel: "PP ORI 原生聚丙烯树脂",
      dimensions: "注塑成型 · 热成型吸塑 · 中空吹塑",
      weight: "高透明度与食品接触级 · 原厂密封包装",
      description:
        "100% 原生无规共聚 PP 树脂，拥有更佳的透亮度与柔韧性，主要面向透明奶茶杯、食品级透明保鲜餐盒、吸塑托盘及透明日化药瓶。",
    },
    "sia-pp-impact-copolymer": {
      name: "抗冲共聚聚丙烯 PP Impact Copolymer (100% 原生 ORI)",
      subCategoryLabel: "PP ORI 原生聚丙烯树脂",
      dimensions: "重载注塑 · 工业周转箱、塑料桶与汽车配件",
      weight: "优异耐低温冲击强度 · 原包正品现货",
      description:
        "具有出色抗冲击性能与低温耐受力的原生嵌段共聚聚丙烯，广泛用于重型塑料提桶、周转物流箱、注塑座椅及汽车内外饰注塑件。",
    },
    "sia-hdpe-blow-molding": {
      name: "吹塑级高密度聚乙烯 HDPE Blow Molding (100% 原生 ORI)",
      subCategoryLabel: "HDPE ORI 原生高密度聚乙烯",
      dimensions: "挤出中空吹塑 · 机油瓶、洗涤剂瓶、化工桶及大桶",
      weight: "高耐环境应力开裂 · 泗水与坦格朗双仓",
      description:
        "高密度、高刚性且耐化学腐蚀与防渗漏的 100% 原生 HDPE 吹塑级树脂，适用于润滑油瓶、洗衣液瓶、耐酸碱化工壶、饮水桶与大型工业堆码桶。",
    },
    "sia-hdpe-film": {
      name: "薄膜级高密度聚乙烯 HDPE Film (100% 原生 ORI)",
      subCategoryLabel: "HDPE ORI 原生高密度聚乙烯",
      dimensions: "吹膜挤出 · 高强度马夹袋与商超购物袋",
      weight: "超薄高抗拉韧性 · 100% 原生未改性",
      description:
        "100% 原生 HDPE 吹膜级颗粒，可在极薄厚度下维持强抗撕裂与承重性能，专供超市背心袋、工业内衬膜与食品包装袋厂家。",
    },
    "sia-hdpe-injection": {
      name: "注塑级高密度聚乙烯 HDPE Injection (100% 原生 ORI)",
      subCategoryLabel: "HDPE ORI 原生高密度聚乙烯",
      dimensions: "注塑成型 · 周转箱、塑料托盘、给水管材与瓶盖",
      weight: "优异结构刚性 · 原厂原袋直供",
      description:
        "兼具机械强度与耐冲击特性的原生 HDPE 注塑树脂，适合生产周转萝筐、仓储托盘、防盗饮料瓶盖及挤出给排水管材。",
    },
    "sia-ldpe-film": {
      name: "薄膜级低密度聚乙烯 LDPE Film (100% 原生 ORI)",
      subCategoryLabel: "LDPE ORI 原生低密度聚乙烯",
      dimensions: "吹膜与流延 · 高透明包装袋、热收缩膜与淋膜复合",
      weight: "柔软细腻且高度透明 · 现货常备",
      description:
        "柔软易加工且透明度极高的 100% 原生 LDPE 薄膜颗粒，适用于高透明服装袋、饮料捆包热收缩膜以及纸张/纸板淋膜复合材料。",
    },
    "sia-ldpe-injection": {
      name: "注塑级低密度聚乙烯 LDPE Injection (100% 原生 ORI)",
      subCategoryLabel: "LDPE ORI 原生低密度聚乙烯",
      dimensions: "注塑成型 · 软质瓶盖、滴眼液软瓶与柔性配件",
      weight: "高流动性与柔顺手感 · 原装原生颗粒",
      description:
        "100% 原生 LDPE 注塑级原料，流动性优异且成品柔软耐折，专用于软质防尘内塞盖、挤压式滴瓶及各类柔性塑料小件。",
    },
    "sia-lldpe-film": {
      name: "薄膜级线性低密度聚乙烯 LLDPE Film (100% 原生 ORI)",
      subCategoryLabel: "LLDPE ORI 原生线性低密度聚乙烯",
      dimensions: "流延与吹膜 · 托盘缠绕膜、重型膜袋与 LDPE 共混增强",
      weight: "卓越抗拉与耐穿刺性能 · 100% 原生料",
      description:
        "拉伸强度与抗撕裂能力大幅优于传统 LDPE 的 100% 原生 LLDPE 薄膜树脂，广泛用于机用/手用缠绕膜、重载包装袋以及提升 LDPE 薄膜强度的共混配方。",
    },
    "sia-lldpe-injection": {
      name: "注塑与滚塑级 LLDPE (100% 原生 ORI)",
      subCategoryLabel: "LLDPE ORI 原生线性低密度聚乙烯",
      dimensions: "注塑与滚塑工艺 · 柔韧扣盖与大型塑料储水罐",
      weight: "耐环境应力开裂 · 原厂原袋密封",
      description:
        "集韧性、耐冲击与长期耐应力开裂特性于一体的原生 LLDPE 注塑/滚塑级树脂，适用于弹性封口盖、滚塑蓄水箱及耐候工业部件。",
    },
  },
};
