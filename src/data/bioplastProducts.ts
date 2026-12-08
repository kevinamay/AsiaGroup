import type { GalleryProductItem } from "./asiaGroupData";

export type BioplastParentCategoryId =
  | "ember-kaleng-pp"
  | "kemasan-hdpe"
  | "kemasan-pet"
  | "produk-lainnya";

export type BioplastSubCategoryId =
  | "ember-kecil"
  | "ember-sedang"
  | "ember-besar"
  | "hdpe-kecil"
  | "hdpe-sedang"
  | "hdpe-besar"
  | "botol-pet"
  | "botol-pump-fliptop"
  | "botol-pupuk-pet"
  | "kaleng-pet"
  | "kaleng-pop"
  | "toples-pet"
  | "toples-bumbu"
  | "galon-pet-19-lt"
  | "keranjang-ayam"
  | "krat-industri"
  | "wadah-makanan"
  | "mesin-sealing";

export interface BioplastParentCategoryMeta {
  id: BioplastParentCategoryId;
  count: number;
  name: {
    id: string;
    en: string;
    zh: string;
  };
  subtitle: {
    id: string;
    en: string;
    zh: string;
  };
}

export interface BioplastSubCategoryMeta {
  id: BioplastSubCategoryId;
  parentId: BioplastParentCategoryId;
  count: number;
  name: {
    id: string;
    en: string;
    zh: string;
  };
  subtitle: {
    id: string;
    en: string;
    zh: string;
  };
}

export interface BioplastProductLocalization {
  name: string;
  description: string;
  subCategoryLabel?: string;
}

/**
 * 4 Kategori Utama & 18 Sub-Kategori Resmi PT Bioplast Unggul
 * Sumber: https://bioplast.co.id/produk-id/
 * Total: 134 SKU lengkap (tanpa ada produk yang terlewat).
 */
export const BIOPLAST_PARENT_CATEGORIES: BioplastParentCategoryMeta[] = [
  {
    "id": "ember-kaleng-pp",
    "count": 26,
    "name": {
      "id": "Ember & Kaleng PP",
      "en": "PP Buckets & Pails",
      "zh": "PP 塑料桶与工业圆罐"
    },
    "subtitle": {
      "id": "Ember pail, kaleng & galon PP murni ukuran Kecil (750 ml–1,5 L), Sedang (2,5–10 L), dan Besar (15–20 L)",
      "en": "Pure Polypropylene (PP) buckets, cans & pails in Small (750 ml–1.5 L), Medium (2.5–10 L), and Large (15–20 L)",
      "zh": "原生聚丙烯 (PP) 桶与圆罐，涵盖小号 (750 ml–1.5 L)、中号 (2.5–10 L) 及大号 (15–20 L)"
    }
  },
  {
    "id": "kemasan-hdpe",
    "count": 35,
    "name": {
      "id": "Kemasan HDPE",
      "en": "HDPE Containers",
      "zh": "HDPE 高密度容器与化工桶"
    },
    "subtitle": {
      "id": "Botol & jerigen HDPE Small (100 ml–2 L), Medium (4–5 L) & Large Double Layer (16,5–32,5 L)",
      "en": "Heavy-duty & food-grade HDPE bottles and jerrycans in Small, Medium, and Large Double-Layer grades",
      "zh": "食品级与耐腐蚀工业级 HDPE 塑料瓶及手提桶（小号、中号及双层大号 16.5–32.5 L）"
    }
  },
  {
    "id": "kemasan-pet",
    "count": 63,
    "name": {
      "id": "Kemasan PET",
      "en": "PET Packaging",
      "zh": "PET 透明包装瓶、罐与易拉罐"
    },
    "subtitle": {
      "id": "Rangkaian lengkap Botol PET (Minuman/Minyak/Pump/Pupuk), Kaleng PET & Pop Can, serta Toples PET & Bumbu",
      "en": "Complete range of PET Bottles (Beverage, Oil, Pump, Agrochemical), PET & Pop Cans, and Food/Spice Jars",
      "zh": "完整系列 PET 饮品与食用油瓶、按压泵瓶、农化瓶、PET 透明易拉罐及食品调味罐"
    }
  },
  {
    "id": "produk-lainnya",
    "count": 10,
    "name": {
      "id": "Produk Lainnya",
      "en": "Other Products",
      "zh": "其他工业产品与配套设备"
    },
    "subtitle": {
      "id": "Galon PET 19 Liter, Keranjang Industri HDPE, Keranjang Ayam PP, Wadah Makanan 3-Sekat & Mesin Sealing",
      "en": "19L PET Water Gallons, HDPE Industrial Crates, PP Poultry Crates, 3-Compartment Containers & Can Sealers",
      "zh": "19 升食品级 PET 饮水桶、HDPE 工业周转筐、PP 禽苗运输筐、三格餐盒及全自动封罐机"
    }
  }
];

export const BIOPLAST_SUBCATEGORIES: BioplastSubCategoryMeta[] = [
  {
    "id": "ember-kecil",
    "parentId": "ember-kaleng-pp",
    "count": 5,
    "name": {
      "id": "Ember & Kaleng PP Kecil",
      "en": "Small PP Pails & Cans",
      "zh": "小号 PP 圆桶与圆罐"
    },
    "subtitle": {
      "id": "Kapasitas ringkas 750 ml hingga 1,5 Liter untuk cat, es krim, popcorn & sampel makanan",
      "en": "Compact 750 ml to 1.5 Liter pails and canisters for coatings, ice cream, and snacks",
      "zh": "750 ml 至 1.5 升轻量型 PP 包装罐，适用冰淇淋、零食、涂料及胶粘剂"
    }
  },
  {
    "id": "ember-sedang",
    "parentId": "ember-kaleng-pp",
    "count": 7,
    "name": {
      "id": "Ember & Kaleng PP Sedang",
      "en": "Medium PP Pails & Pail Handle",
      "zh": "中号 PP 工业手提桶"
    },
    "subtitle": {
      "id": "Ukuran menengah 2,5 L, 4 L, 5 L & 10 L (Seri DL, Eco & U-Series)",
      "en": "Medium capacities 2.5 L, 4 L, 5 L & 10 L (DL, Eco & U-Series)",
      "zh": "2.5 升至 10 升中号 PP 桶（DL、Eco 与 U 系列），适配食品原料及建筑涂料"
    }
  },
  {
    "id": "ember-besar",
    "parentId": "ember-kaleng-pp",
    "count": 14,
    "name": {
      "id": "Ember & Kaleng PP Besar",
      "en": "Large PP Buckets & Pull-Up Pails",
      "zh": "大号 PP 重型涂料与化工桶"
    },
    "subtitle": {
      "id": "Kapasitas besar 10 L, 15 L, 18 L & 20 L termasuk varian tutup Pull-Up kedap cairan",
      "en": "Heavy-duty 10 L, 15 L, 18 L & 20 L pails including leak-proof Pull-Up cap editions",
      "zh": "10–20 升重载级 PP 大桶，提供带防漏拔出式倾倒嘴 (Pull-Up) 多种色彩款"
    }
  },
  {
    "id": "hdpe-kecil",
    "parentId": "kemasan-hdpe",
    "count": 18,
    "name": {
      "id": "Kemasan HDPE Kecil",
      "en": "Small HDPE Bottles & Jerrycans",
      "zh": "小号 HDPE 瓶与便携桶"
    },
    "subtitle": {
      "id": "Botol HDPE M-Series, Kotak, T-Bag, Olie 1 L serta Jerigen 500 ml – 2 L",
      "en": "M-Series, Square, Tubular, Motor Oil bottles and 500 ml–2 L HDPE jerrycans",
      "zh": "M 系列及方形 HDPE 试剂/农化/机油瓶，含 500 ml 至 2 升标准小手提桶"
    }
  },
  {
    "id": "hdpe-sedang",
    "parentId": "kemasan-hdpe",
    "count": 8,
    "name": {
      "id": "Kemasan HDPE Sedang",
      "en": "Medium HDPE Jerrycans (4 L – 5 L)",
      "zh": "中号 HDPE 手提塑料桶 (4–5 L)"
    },
    "subtitle": {
      "id": "Jerigen HDPE 4 L & 5 L (Olie, HS, MGE, Kotak & Hexa) dengan tutup ganda pengaman",
      "en": "4 L & 5 L HDPE jerrycans (Lubricants, HS, MGE, Square & Hexa) with dual-plug security caps",
      "zh": "4 升与 5 升双层防漏盖 HDPE 塑料桶，适配润滑油、食品糖浆与洗护液体"
    }
  },
  {
    "id": "hdpe-besar",
    "parentId": "kemasan-hdpe",
    "count": 9,
    "name": {
      "id": "Kemasan HDPE Besar",
      "en": "Large HDPE Chemical Jerrycans (16,5 – 32,5 L)",
      "zh": "大号耐酸碱化工 HDPE 塑料桶 (16.5–32.5 L)"
    },
    "subtitle": {
      "id": "Jerigen industri MC & CH-B Double Layer kapasitas 16,5 kg hingga 32,5 L untuk kimia & pangan",
      "en": "Industrial MC & Double-Layer CH-B jerrycans (16.5 kg to 32.5 L) for heavy chemicals & bulk food",
      "zh": "16.5–32.5 升工业级 MC 与双层加固 CH-B 化工及大宗食品用耐腐蚀重桶"
    }
  },
  {
    "id": "botol-pet",
    "parentId": "kemasan-pet",
    "count": 31,
    "name": {
      "id": "Botol PET",
      "en": "PET Beverage & Cooking Oil Bottles",
      "zh": "PET 饮料、咖啡、果汁与食用油瓶"
    },
    "subtitle": {
      "id": "31 siluet botol PET food-grade untuk minyak goreng, sirup, jus, kopi saku, almond & teh herbal",
      "en": "31 food-grade PET bottle profiles for cooking oil, syrup, juice, coffee flasks & wellness drinks",
      "zh": "31 款食品级高透明 PET 瓶型，覆盖食用油、果蔬冷榨汁、糖浆与即饮咖啡瓶"
    }
  },
  {
    "id": "botol-pump-fliptop",
    "parentId": "kemasan-pet",
    "count": 3,
    "name": {
      "id": "Botol Pump / Fliptop",
      "en": "PET Pump & Dispenser Bottles",
      "zh": "PET 按压泵头洗护与美妆瓶"
    },
    "subtitle": {
      "id": "Botol Cosmo Coklat 300/500 ml & Sanita 500 ml untuk sabun cair, hand sanitizer & skincare",
      "en": "Amber Cosmo (300/500 ml) and clear Sanita 500 ml dispenser bottles for personal care",
      "zh": "300/500 ml 琥珀色与透明款按压泵洗护瓶，适配洗手液、沐浴露及护肤品"
    }
  },
  {
    "id": "botol-pupuk-pet",
    "parentId": "kemasan-pet",
    "count": 8,
    "name": {
      "id": "Botol Pupuk PET",
      "en": "Agrochemical PET Bottles (PET Chem)",
      "zh": "PET 农化与液体肥料专业瓶 (PET Chem)"
    },
    "subtitle": {
      "id": "Seri PET Chem 100 ml – 1 L (Biru & Amber ND) berketebalan ekstra untuk agrokimia & pestisida",
      "en": "Heavy-wall PET Chem series (100 ml–1 L in Blue & Amber ND) engineered for liquid fertilizers",
      "zh": "100 ml–1 L 蓝色及避光琥珀色加厚 PET 农化肥料与农药专用瓶"
    }
  },
  {
    "id": "kaleng-pet",
    "parentId": "kemasan-pet",
    "count": 5,
    "name": {
      "id": "Kaleng PET",
      "en": "Transparent PET Cans",
      "zh": "高透明 PET 易拉密封罐"
    },
    "subtitle": {
      "id": "PET Can bening berbagai tinggi (60–135 mm) dan seri Round dengan tutup aluminium seam-top",
      "en": "Clear PET cans in multiple heights (60–135 mm) and round shapes with aluminium easy-open lids",
      "zh": "多尺寸透明 PET 易拉密封罐（60–135 mm 及蛋形款），搭配食品级易拉盖"
    }
  },
  {
    "id": "kaleng-pop",
    "parentId": "kemasan-pet",
    "count": 3,
    "name": {
      "id": "Kaleng Pop PET",
      "en": "PET Pop Cans (250–650 ml)",
      "zh": "PET 波普时尚饮品易拉罐 (250–650 ml)"
    },
    "subtitle": {
      "id": "Pop Can 250 ml, 350 ml & 650 ml bening bergaya minuman kafe & teh modern",
      "en": "Sleek 250 ml, 350 ml & 650 ml transparent Pop Cans for cafes, cold brew & RTD teas",
      "zh": "250/350/650 ml 高颜值直身冷饮与奶茶专用透明易拉罐"
    }
  },
  {
    "id": "toples-pet",
    "parentId": "kemasan-pet",
    "count": 8,
    "name": {
      "id": "Toples PET",
      "en": "Food & Cookie PET Jars",
      "zh": "PET 食品、曲奇与坚果透明罐"
    },
    "subtitle": {
      "id": "Toples silinder TBG 300–1000 ml dan Toples 300 Cokelat kedap udara untuk snack & kue kering",
      "en": "TBG series (300–1000 ml) and Amber 300 ml jars for cookies, nuts, snacks & confectionery",
      "zh": "300–1000 ml TBG 系列高透明食品密封罐与琥珀避光罐，适合曲奇、坚果及干果"
    }
  },
  {
    "id": "toples-bumbu",
    "parentId": "kemasan-pet",
    "count": 5,
    "name": {
      "id": "Toples Bumbu PET",
      "en": "Spice & Condiment PET Jars",
      "zh": "PET 调味品、果酱与香料瓶罐"
    },
    "subtitle": {
      "id": "Toples bumbu dapur 160–300 ml & selai mini bertutup tabur praktis menjaga aroma rempah",
      "en": "160–300 ml seasoning & mini jam jars with shaker lids preserving herb and spice aroma",
      "zh": "160–300 ml 撒粉调味香料罐及果酱瓶，严密防潮锁香"
    }
  },
  {
    "id": "galon-pet-19-lt",
    "parentId": "produk-lainnya",
    "count": 1,
    "name": {
      "id": "Galon PET 19 Liter",
      "en": "19L PET Water Gallon",
      "zh": "19 升食品级 PET 纯净水桶"
    },
    "subtitle": {
      "id": "Galon air mineral 19 liter Food Grade & BPA Free berketahanan bentur tinggi",
      "en": "Food-grade BPA-Free 19-liter refillable water gallon with superior clarity and durability",
      "zh": "食品级不含双酚A (BPA-Free) 高强度 19 升可循环饮用水大桶"
    }
  },
  {
    "id": "keranjang-ayam",
    "parentId": "produk-lainnya",
    "count": 3,
    "name": {
      "id": "Keranjang Ayam PP",
      "en": "PP Chicken Transport Crates",
      "zh": "PP 活禽运输透气周转筐"
    },
    "subtitle": {
      "id": "Keranjang ayam hidup PP (Kecil Orange, Besar Orange & Hitam) dengan pintu akses atas",
      "en": "Heavy-duty ventilated PP poultry crates in Small & Large sizes with top access door",
      "zh": "小号橙色及大号橙/黑色重型 PP 透气活禽运输筐，配顶部装卸门"
    }
  },
  {
    "id": "krat-industri",
    "parentId": "produk-lainnya",
    "count": 4,
    "name": {
      "id": "Keranjang Industri HDPE",
      "en": "HDPE Industrial Crates",
      "zh": "HDPE 工业与物流周转筐"
    },
    "subtitle": {
      "id": "Seri keranjang susun HDPE Tipe 6215, 6225, 6232 & 6238 untuk manufaktur dan agribisnis",
      "en": "Stackable heavy-duty HDPE crate series (Types 6215, 6225, 6232 & 6238)",
      "zh": "6215 / 6225 / 6232 / 6238 系列重型可堆叠 HDPE 工业、果蔬及水产周转筐"
    }
  },
  {
    "id": "wadah-makanan",
    "parentId": "produk-lainnya",
    "count": 1,
    "name": {
      "id": "Wadah Makanan",
      "en": "Food Containers",
      "zh": "食品级分格快餐打包盒"
    },
    "subtitle": {
      "id": "Container makanan 3-kompartemen food-grade tahan panas dan higienis untuk katering",
      "en": "Food-grade 3-compartment meal container engineered for catering & clean food delivery",
      "zh": "耐热食品级三格密封打包盒，适用于餐饮外卖与中央厨房配送"
    }
  },
  {
    "id": "mesin-sealing",
    "parentId": "produk-lainnya",
    "count": 1,
    "name": {
      "id": "Mesin Sealing Kaleng",
      "en": "Can Sealing Machine",
      "zh": "便携式自动封罐机"
    },
    "subtitle": {
      "id": "Mesin sealing kaleng PET & pop can otomatis berkecepatan tinggi 15–28 kaleng/menit",
      "en": "Compact automatic non-rotating can seamer sealing 15–28 PET/Pop cans per minute",
      "zh": "高速便携式非旋转易拉罐封口机（每分钟可封 15–28 罐）"
    }
  }
];

export const BIOPLAST_PRODUCTS: GalleryProductItem[] = [
  {
    "id": "bio-001-jerigen-hdpe-1-lt-lebar-mb",
    "name": "Jerigen HDPE 1 Liter Lebar MB",
    "category": "Industri, Kimia & Logistik",
    "parentCategoryId": "kemasan-hdpe",
    "subCategoryId": "hdpe-kecil",
    "subCategoryIds": [
      "kemasan-hdpe",
      "hdpe-kecil"
    ],
    "subCategoryLabel": "Kemasan HDPE · Kemasan HDPE Kecil",
    "material": "HDPE",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Jerigen HDPE 1 LT Lebar MB diproduksi dari resin murni High Density Polyethylene (HDPE) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri makanan dan minuman, kimia, pertanian, dan peternakan. Kemasan ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Jerigen HDPE 1 LT Lebar MB cocok digunakan untuk mengemas produk seperti madu, sirup, gula cair, jus, perasa makanan, coolant, sabun cair, hand sanitizer, hingga obat-obatan hewan. Jerigen ini dilengkapi dengan 2 jenis tutup yaitu tutup dalam ( plug ) dan tutup luar yang dirancang untuk memberikan perlindungan ganda dan memenuhi standar keamanan yang baik. Apabila Anda membutuhkan jerigen dalam warna lain, terdapat Minimal Order Quantity (MOQ) yang harus dipenuhi. Produk ini juga bisa diemboss atau disablon ( Screen Printing).",
    "image": "/images/produk-entitas/bioplast/001-jerigen-hdpe-1-lt-lebar-mb.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-hdpe/hdpe-kecil/"
  },
  {
    "id": "bio-002-pail-pp-dl-2-5-lt-pk",
    "name": "Pail PP DL 2.5 Liter PK",
    "category": "Industri, Kimia & Logistik",
    "parentCategoryId": "ember-kaleng-pp",
    "subCategoryId": "ember-sedang",
    "subCategoryIds": [
      "ember-kaleng-pp",
      "ember-sedang"
    ],
    "subCategoryLabel": "Ember & Kaleng PP · Ember & Kaleng PP Sedang",
    "material": "PP",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Pail PP DL 2.5 LT PK diproduksi dari resin murni Polypropylene (PP) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri cat dan pelapis, makanan dan minuman, kimia, konstruksi, kosmetik. Kemasan ini sudah memenuhi standar keamanan pangan (Food Contact) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Pail PP DL 2.5 LT PK cocok digunakan untuk mengemas produk seperti margarin, shorteing, selai, eskrim, cat tembok, lem/perekat, water proofing. Kemasan ini dilengkapi dengan tutup yang erat dan rapat untuk memberikan perlindungan optimal terhadap isi di dalamnya dan memenuhi standar keamanan yang baik. Apabila Anda membutuhkan kemasan ini dalam warna lain, terdapat Minimal Order Quantity (MOQ) yang harus dipenuhi. Produk ini juga dapat diemboss, disablon ( Screen Printing ), Heat Transfer Printing (HTL) atau In-Mould Labeling (IML).",
    "image": "/images/produk-entitas/bioplast/002-pail-pp-dl-2-5-lt-pk.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/ember-kaleng-pp/ember-sedang/"
  },
  {
    "id": "bio-003-pail-pp-dl-10-lt-pk",
    "name": "Pail PP DL 10 Liter PK",
    "category": "Industri, Kimia & Logistik",
    "parentCategoryId": "ember-kaleng-pp",
    "subCategoryId": "ember-sedang",
    "subCategoryIds": [
      "ember-kaleng-pp",
      "ember-sedang"
    ],
    "subCategoryLabel": "Ember & Kaleng PP · Ember & Kaleng PP Sedang",
    "material": "PP",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Pail PP DL 10 LT PK diproduksi dari resin murni Polypropylene (PP) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri cat dan pelapis, makanan dan minuman, kimia, konstruksi, kosmetik. Kemasan ini sudah memenuhi standar keamanan pangan (Food Contact) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Pail PP DL 10 LT PK cocok digunakan untuk mengemas produk seperti margarin, shorteing, selai, eskrim, cat tembok, lem/perekat, water proofing. Kemasan ini dilengkapi dengan tutup yang erat dan rapat untuk memberikan perlindungan optimal terhadap isi di dalamnya dan memenuhi standar keamanan yang baik. Apabila Anda membutuhkan kemasan ini dalam warna lain, terdapat Minimal Order Quantity (MOQ) yang harus dipenuhi. Produk ini juga dapat diemboss, disablon ( Screen Printing ), Heat Transfer Printing (HTL) atau In-Mould Labeling (IML).",
    "image": "/images/produk-entitas/bioplast/003-pail-pp-dl-10-lt-pk.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/ember-kaleng-pp/ember-sedang/"
  },
  {
    "id": "bio-004-galon-pet-19-lt",
    "name": "Galon PET 19 Liter",
    "category": "Kemasan Minuman & F&B",
    "parentCategoryId": "produk-lainnya",
    "subCategoryId": "galon-pet-19-lt",
    "subCategoryIds": [
      "produk-lainnya",
      "galon-pet-19-lt"
    ],
    "subCategoryLabel": "Produk Lainnya · Galon PET 19 Liter",
    "material": "PET",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Galon PET 19 LT dari Bioplast diproduksi menggunakan bahan PET Plastic murni berkualitas tinggi yang telah memenuhi standar keamanan pangan (Food Grade dan BPA Free). Galon ini dirancang untuk memenuhi kebutuhan penyimpanan air minum dalam berbagai sektor, mulai dari rumah tangga, perkantoran, hingga industri air minum dalam kemasan (AMDK). Menghadirkan dua pilihan warna menarik, yaitu Biru Transparan dan Bening, galon ini menawarkan kombinasi sempurna antara kekuatan, estetika, dan keamanan konsumsi. Galon PET 19 LT memiliki desain ergonomis yang ringan namun tetap kokoh, memudahkan proses pengangkutan, pengisian, dan penyimpanan air minum. Dengan bobot hanya 710 gram, galon ini tetap tahan terhadap tekanan dan benturan selama distribusi maupun penggunaan sehari-hari. Permukaan galon yang transparan memudahkan pengguna untuk memonitor ketersediaan air secara visual, sementara material PET memastikan air tetap higienis dan bebas kontaminasi. Ideal untuk penggunaan pribadi di rumah, dispenser kantor, depot air minum, hingga aplikasi industri berskala besar. Penggunaan galon ini sangat cocok untuk: Penyimpanan air minum di rumah tangga dan kantor Dispenser air minum di area publik, seperti perkantoran, rumah sakit, dan sekolah Depot isi ulang air minum dalam kemasan (AMDK) Keperluan industri manufaktur dan logistik air minum Dengan kekuatan struktural yang optimal dan bobot yang efisien, Galon PET 19 LT Bioplast adalah solusi cerdas untuk kebutuhan air minum Anda.",
    "image": "/images/produk-entitas/bioplast/004-galon-pet-19-lt.webp",
    "imageFit": "contain",
    "sourceUrl": "https://bioplast.co.id/product-category/produk-lainnya/galon-pet-19-lt/"
  },
  {
    "id": "bio-005-mesin-sealing-portable-non-rotating-",
    "name": "Mesin Sealing Portable Non Rotating Can",
    "category": "Mesin Kemasan & Minuman",
    "parentCategoryId": "produk-lainnya",
    "subCategoryId": "mesin-sealing",
    "subCategoryIds": [
      "produk-lainnya",
      "mesin-sealing"
    ],
    "subCategoryLabel": "Produk Lainnya · Mesin Sealing Kaleng",
    "material": "Mesin",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "dimensions": "T 50–170 mm · Ø 52–84 mm",
    "description": "Mesin Sealing Portable Non Rotating Can dari Bioplast dirancang khusus untuk kebutuhan penyegelan kaleng pop PET dan kaleng PET secara cepat dan presisi. Mesin ini ideal untuk produksi skala kecil hingga menengah, dengan performa stabil dan akurasi tinggi. Dengan desain portabel, konstruksi kokoh, serta pengoperasian yang mudah, mesin ini menjadi solusi efisien untuk penyegelan berbagai ukuran kaleng pop PET dan kaleng PET. Mesin ini mampu melakukan penyegelan dengan kecepatan 15–28 penyegelan per menit, mendukung tinggi kaleng 50–170 mm dan diameter kaleng PET 50–84 mm. Ditenagai motor berkekuatan 0,37 Kw dengan tegangan standar 220V/50Hz, mesin ini beroperasi optimal dengan konsumsi energi rendah. Desain ringkas (250 x 430 x 610 mm) dan bobot relatif ringan (45 kg) membuat mesin ini fleksibel untuk kebutuhan produksi berbagai skala. Penggunaan mesin ini sangat cocok untuk: Penyegelan produk minuman dalam kaleng pop PET dan kaleng PET Usaha minuman ringan, kopi kaleng, minuman kesehatan Usaha makanan ringan, dan UMKM yang membutuhkan proses penyegelan cepat dan akurat Dengan performa presisi, daya tahan tinggi, dan kemudahan penggunaan, Mesin Sealing Portable Non Rotating Can adalah solusi penyegelan profesional yang andal dan efisien.",
    "image": "/images/produk-entitas/bioplast/005-mesin-sealing-portable-non-rotating-can.webp",
    "imageFit": "contain",
    "sourceUrl": "https://bioplast.co.id/product-category/produk-lainnya/mesin-sealing/"
  },
  {
    "id": "bio-006-toples-pet-300-cokelat",
    "name": "Toples PET 300 Cokelat",
    "category": "Toples & Kemasan Makanan",
    "parentCategoryId": "kemasan-pet",
    "subCategoryId": "toples-pet",
    "subCategoryIds": [
      "kemasan-pet",
      "toples-pet"
    ],
    "subCategoryLabel": "Kemasan PET · Toples PET",
    "material": "PET",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Toples PET 300 COKELAT diproduksi dari resin murni Polyethylene Terephthalate (PET) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri makanan dan minuman, serta kosmetik. Kemasan ini sudah memenuhi standar keamanan pangan (Food Contact) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Toples PET 300 COKELAT cocok digunakan untuk mengemas oats, kue kering, kurma, dessert, kacang, permen jelly, gula pasir, gula aren, garam, sosis, kimchi, permen cokelat. Disamping digunakan untuk kemasan makanan, toples ini juga dapat digunakan untuk mengemas lulur, body lotion, scrub, dan lainnya. Toples dilengkapi dengan tutup yang dirancang untuk memberikan perlindungan optimal terhadap isi di dalamnya. Terdapat 3 jenis pilihan tutup yaitu tutup plastik PP, tutup PET clear, dan tutup alumunium. Adapun warna yang tersedia untuk masing-masing tutup adalah: Tutup plastik PP: Natural, Hitam, Putih, Merah, Gold Tutup PET Clear: Bening, Cokelat, Biru, Hijau, Kuning, Putih Tutup Alumunium: Gold, Silver, Rose Gold Apabila Anda ingin menonjolkan desain produk atau merk untuk menjaga eksklusivitas, kami memiliki layanan sablon (screen printing) dan emboss pada kemasan.",
    "image": "/images/produk-entitas/bioplast/006-toples-pet-300-cokelat.webp",
    "imageFit": "contain",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-pet/toples-pet/"
  },
  {
    "id": "bio-007-botol-pet-cosmo-500-ml-coklat-ttp-pu",
    "name": "Botol PET Cosmo 500 ml Coklat Tutup Pump",
    "category": "Industri, Kimia & Logistik",
    "parentCategoryId": "kemasan-pet",
    "subCategoryId": "botol-pump-fliptop",
    "subCategoryIds": [
      "kemasan-pet",
      "botol-pump-fliptop"
    ],
    "subCategoryLabel": "Kemasan PET · Botol Pump / Fliptop",
    "material": "PET",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Botol PET Cosmo 500 ml diproduksi dari resin murni Polyethylene Terephthalate (PET) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri kimia dan kosmetik. Botol ini sudah memenuhi standar keamanan pangan (Food Contact) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Botol PET Cosmo 500 ml cocok digunakan untuk mengemas sabun cuci piring, hand sanitizer, body lotion, sampo, sabun mandi cair, dan lainnya. Botol ini dilengkapi dengan tutup yang dirancang untuk memberikan perlindungan optimal terhadap isi di dalamnya. Terdapat 2 macam pilihan tutup yaitu tutup drad dan tutup pump. Apabila Anda ingin menonjolkan desain produk atau merk untuk menjaga eksklusivitas, kami memiliki layanan sablon (screen printing) dan emboss pada kemasan.",
    "image": "/images/produk-entitas/bioplast/007-botol-pet-cosmo-500-ml-coklat-ttp-pump.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-pet/botol-pump-fliptop/"
  },
  {
    "id": "bio-008-botol-pet-sanita-500-ml",
    "name": "Botol PET Sanita 500 ml",
    "category": "Industri, Kimia & Logistik",
    "parentCategoryId": "kemasan-pet",
    "subCategoryId": "botol-pump-fliptop",
    "subCategoryIds": [
      "kemasan-pet",
      "botol-pump-fliptop"
    ],
    "subCategoryLabel": "Kemasan PET · Botol Pump / Fliptop",
    "material": "PET",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Botol PET Sanita 500 ml diproduksi dari resin murni Polyethylene Terephthalate (PET) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri kimia dan kosmetik. Botol ini sudah memenuhi standar keamanan pangan (Food Contact) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Botol PET Sanita 500 ml cocok digunakan untuk mengemas sabun cuci piring, hand sanitizer, body lotion, sampo, sabun mandi cair, dan lainnya. Botol ini dilengkapi dengan tutup yang dirancang untuk memberikan perlindungan optimal terhadap isi di dalamnya. Terdapat 2 macam pilihan tutup yaitu tutup drad dan tutup pump. Apabila Anda ingin menonjolkan desain produk atau merk untuk menjaga eksklusivitas, kami memiliki layanan sablon (screen printing) dan emboss pada kemasan.",
    "image": "/images/produk-entitas/bioplast/008-botol-pet-sanita-500-ml.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-pet/botol-pump-fliptop/"
  },
  {
    "id": "bio-009-botol-pet-cosmo-300-ml-cokelat-ttp-p",
    "name": "Botol PET Cosmo 300 ml Cokelat Tutup Pump",
    "category": "Industri, Kimia & Logistik",
    "parentCategoryId": "kemasan-pet",
    "subCategoryId": "botol-pump-fliptop",
    "subCategoryIds": [
      "kemasan-pet",
      "botol-pump-fliptop"
    ],
    "subCategoryLabel": "Kemasan PET · Botol Pump / Fliptop",
    "material": "PET",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Botol PET Cosmo 300 ml diproduksi dari resin murni Polyethylene Terephthalate (PET) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri kimia dan kosmetik. Botol ini sudah memenuhi standar keamanan pangan (Food Contact) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Botol PET Cosmo 300 ml cocok digunakan untuk mengemas sabun cuci piring, hand sanitizer, body lotion, sampo, sabun mandi cair, dan lainnya. Botol ini dilengkapi dengan tutup yang dirancang untuk memberikan perlindungan optimal terhadap isi di dalamnya. Terdapat 2 macam pilihan tutup yaitu tutup drad dan tutup pump. Apabila Anda ingin menonjolkan desain produk atau merk untuk menjaga eksklusivitas, kami memiliki layanan sablon (screen printing) dan emboss pada kemasan.",
    "image": "/images/produk-entitas/bioplast/009-botol-pet-cosmo-300-ml-cokelat-ttp-pump.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-pet/botol-pump-fliptop/"
  },
  {
    "id": "bio-010-kaleng-pp-u-750-putih",
    "name": "Kaleng PP U 750 Putih",
    "category": "Industri, Kimia & Logistik",
    "parentCategoryId": "ember-kaleng-pp",
    "subCategoryId": "ember-kecil",
    "subCategoryIds": [
      "ember-kaleng-pp",
      "ember-kecil"
    ],
    "subCategoryLabel": "Ember & Kaleng PP · Ember & Kaleng PP Kecil",
    "material": "PP",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Kaleng PP U 750 Putih diproduksi dari resin murni Polypropylene (PP) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri cat dan pelapis, makanan dan minuman, dan kimia. Kemasan ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Kaleng PP U 750 Putih cocok digunakan untuk mengemas produk seperti cat tembok, pelapis cat, lem/perekat, serbuk perisa bahan makanan. Kemasan ini dilengkapi dengan tutup yang erat dan rapat untuk memberikan perlindungan optimal terhadap isi di dalamnya dan memenuhi standar keamanan yang baik. Apabila Anda membutuhkan kemasan ini dalam warna lain, terdapat Minimal Order Quantity (MOQ) yang harus dipenuhi. Produk ini juga dapat diemboss, disablon ( Screen Printing), Heat Transfer Printing (HTL) atau In-Mould Labeling (IML).",
    "image": "/images/produk-entitas/bioplast/010-kaleng-pp-u-750-putih.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/ember-kaleng-pp/ember-kecil/"
  },
  {
    "id": "bio-011-kaleng-pp-das-1-5-lt-pk",
    "name": "Kaleng PP DAS 1.5 Liter PK",
    "category": "Industri, Kimia & Logistik",
    "parentCategoryId": "ember-kaleng-pp",
    "subCategoryId": "ember-kecil",
    "subCategoryIds": [
      "ember-kaleng-pp",
      "ember-kecil"
    ],
    "subCategoryLabel": "Ember & Kaleng PP · Ember & Kaleng PP Kecil",
    "material": "PP",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Kaleng PP U 1.5 LT PK diproduksi dari resin murni Polypropylene (PP) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri cat dan pelapis, makanan dan minuman, dan kimia. Kemasan ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Kaleng PP U 1.5 LT PK cocok digunakan untuk mengemas produk seperti cat tembok, pelapis cat, lem/perekat, serbuk perisa bahan makanan. Kemasan ini dilengkapi dengan tutup yang erat dan rapat untuk memberikan perlindungan optimal terhadap isi di dalamnya dan memenuhi standar keamanan yang baik. Apabila Anda membutuhkan kemasan ini dalam warna lain, terdapat Minimal Order Quantity (MOQ) yang harus dipenuhi. Produk ini juga dapat diemboss, disablon ( Screen Printing), Heat Transfer Printing (HTL) atau In-Mould Labeling (IML).",
    "image": "/images/produk-entitas/bioplast/011-kaleng-pp-das-1-5-lt-pk.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/ember-kaleng-pp/ember-kecil/"
  },
  {
    "id": "bio-012-kaleng-pp-u-1-lt-pk",
    "name": "Kaleng PP U 1 Liter PK",
    "category": "Industri, Kimia & Logistik",
    "parentCategoryId": "ember-kaleng-pp",
    "subCategoryId": "ember-kecil",
    "subCategoryIds": [
      "ember-kaleng-pp",
      "ember-kecil"
    ],
    "subCategoryLabel": "Ember & Kaleng PP · Ember & Kaleng PP Kecil",
    "material": "PP",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Kaleng PP U 1 LT PK diproduksi dari resin murni Polypropylene (PP) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri cat dan pelapis, makanan dan minuman, dan kimia. Kemasan ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Kaleng PP U 1 LT PK cocok digunakan untuk mengemas produk seperti cat tembok, pelapis cat, lem/perekat, serbuk perisa bahan makanan. Kemasan ini dilengkapi dengan tutup yang erat dan rapat untuk memberikan perlindungan optimal terhadap isi di dalamnya dan memenuhi standar keamanan yang baik. Apabila Anda membutuhkan kemasan ini dalam warna lain, terdapat Minimal Order Quantity (MOQ) yang harus dipenuhi. Produk ini juga dapat diemboss, disablon ( Screen Printing), Heat Transfer Printing (HTL) atau In-Mould Labeling (IML).",
    "image": "/images/produk-entitas/bioplast/012-kaleng-pp-u-1-lt-pk.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/ember-kaleng-pp/ember-kecil/"
  },
  {
    "id": "bio-013-pail-pp-u-1-lt-pk",
    "name": "Pail PP U 1 Liter PK",
    "category": "Industri, Kimia & Logistik",
    "parentCategoryId": "ember-kaleng-pp",
    "subCategoryId": "ember-kecil",
    "subCategoryIds": [
      "ember-kaleng-pp",
      "ember-kecil"
    ],
    "subCategoryLabel": "Ember & Kaleng PP · Ember & Kaleng PP Kecil",
    "material": "PP",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Pail PP U 1 LT PK diproduksi dari resin murni Polypropylene (PP) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri cat dan pelapis, makanan dan minuman, dan kimia. Kemasan ini sudah memenuhi standar keamanan pangan (Food Contact) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Pail PP U 1 LT PK cocok digunakan untuk mengemas produk seperti cat tembok, kurma, eskrim, yoghurt, jelly, gula kapas, selai, cokelat, cheese spread, dan lem/perekat. Kemasan ini dilengkapi dengan tutup yang erat dan rapat untuk memberikan perlindungan optimal terhadap isi di dalamnya dan memenuhi standar keamanan yang baik. Apabila Anda membutuhkan kemasan ini dalam warna lain, terdapat Minimal Order Quantity (MOQ) yang harus dipenuhi. Produk ini juga dapat diemboss, disablon ( Screen Printing ), Heat Transfer Printing (HTL) atau In-Mould Labeling (IML).",
    "image": "/images/produk-entitas/bioplast/013-pail-pp-u-1-lt-pk.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/ember-kaleng-pp/ember-kecil/"
  },
  {
    "id": "bio-014-jerigen-hdpe-mc-25-lt-biru",
    "name": "Jerigen HDPE MC 25 Liter Biru",
    "category": "Industri, Kimia & Logistik",
    "parentCategoryId": "kemasan-hdpe",
    "subCategoryId": "hdpe-besar",
    "subCategoryIds": [
      "kemasan-hdpe",
      "hdpe-besar"
    ],
    "subCategoryLabel": "Kemasan HDPE · Kemasan HDPE Besar",
    "material": "HDPE",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Jerigen HDPE MC 25 LT Biru diproduksi dari resin murni High Density Polyethylene (HDPE) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri makanan dan minuman, kimia, peternaka dan pertanian. Kemasan ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI Jerigen HDPE MC 25 LT Biru cocok digunakan untuk mengemas produk seperti saus, kecap, minyak goreng, perisa makanan, gula cair, thinner, coolant, water treatment, pewangi ( fragrance ), obat-obatan hewan ternak. Jerigen ini dilengkapi dengan 2 jenis tutup yaitu tutup dalam ( plug ) dan tutup luar yang dirancang untuk memberikan perlindungan ganda dan memenuhi standar keamanan yang baik. Apabila Anda membutuhkan jerigen dalam warna lain, terdapat Minimal Order Quantity (MOQ) yang harus dipenuhi. Produk ini juga bisa diemboss atau disablon ( Screen Printing).",
    "image": "/images/produk-entitas/bioplast/014-jerigen-hdpe-mc-25-lt-biru.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-hdpe/hdpe-besar/"
  },
  {
    "id": "bio-015-krat-hdpe-type-6215",
    "name": "Keranjang Industri HDPE TYPE 6215",
    "category": "Industri, Kimia & Logistik",
    "parentCategoryId": "produk-lainnya",
    "subCategoryId": "krat-industri",
    "subCategoryIds": [
      "produk-lainnya",
      "krat-industri"
    ],
    "subCategoryLabel": "Produk Lainnya · Keranjang Industri HDPE",
    "material": "HDPE",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "dimensions": "62 x 43 x 15 cm",
    "description": "Keranjang Industri HDPE Type 6215 dari Bioplast diproduksi menggunakan bahan High Density Polyethylene (HDPE) murni berkualitas tinggi. Produk ini dirancang khusus untuk berbagai kebutuhan sektor industri seperti makanan dan minuman, pertanian, peternakan, logistik, perkebunan, hingga ritel modern seperti supermarket. Telah memenuhi standar keamanan pangan (Food Contact) serta didukung dokumen pendukung seperti MSDS, sertifikasi FDA, hasil uji migrasi bahan, dan sertifikasi Halal MUI, menjadikan keranjang ini solusi ideal untuk pengemasan dan distribusi yang aman dan terpercaya. Keranjang plastik industri HDPE 6215 memiliki desain ergonomis yang ringan namun kuat, serta tahan terhadap suhu dan kondisi lingkungan yang ekstrem. Dengan ventilasi yang baik dan desain yang mudah ditumpuk (stackable), keranjang ini memberikan efisiensi dalam penyimpanan maupun pengiriman. Penggunaan keranjang ini sangat fleksibel dan cocok untuk: Penyimpanan roti dan produk bakery di pabrik atau toko roti Wadah untuk daging segar, ayam potong, dan hasil peternakan lainnya Penampung hasil panen sayur-sayuran dan buah dari perkebunan Keranjang logistik dalam proses sortir, distribusi, atau pengiriman barang Penyimpanan stok barang di supermarket, gudang, dan pusat distribusi Dengan struktur yang kuat dan bobot ringan, keranjang container industri ini tidak hanya mendukung kecepatan distribusi tetapi juga menjaga kualitas produk selama proses logistik.",
    "image": "/images/produk-entitas/bioplast/015-krat-hdpe-type-6215.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/produk-lainnya/krat-industri/"
  },
  {
    "id": "bio-016-krat-hdpe-type-6225",
    "name": "Keranjang Industri HDPE TYPE 6225",
    "category": "Industri, Kimia & Logistik",
    "parentCategoryId": "produk-lainnya",
    "subCategoryId": "krat-industri",
    "subCategoryIds": [
      "produk-lainnya",
      "krat-industri"
    ],
    "subCategoryLabel": "Produk Lainnya · Keranjang Industri HDPE",
    "material": "HDPE",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "dimensions": "62 x 43 x 25 cm",
    "description": "Keranjang Industri HDPE Type 6225 dari Bioplast dibuat menggunakan bahan High Density Polyethylene (HDPE) murni berkualitas tinggi, menjadikannya solusi ideal untuk berbagai sektor industri seperti makanan & minuman, pertanian, peternakan, logistik, dan ritel modern. Keranjang ini telah memenuhi standar keamanan pangan (Food Contact) dan didukung oleh sertifikasi MSDS, FDA, Migrasi Test, serta Halal MUI untuk menjamin keamanan dan keandalan penggunaan. Keranjang plastik industri HDPE 6225 dirancang dengan struktur yang kuat dan ergonomis, tahan terhadap berbagai kondisi lingkungan dan suhu, serta memiliki desain stackable yang memudahkan penyimpanan dan transportasi. Cocok digunakan untuk berbagai kebutuhan, seperti: Tempat penyimpanan roti di pabrik roti dan toko roti Wadah daging segar, ayam potong, dan produk peternakan Penyimpanan hasil pertanian dan sayuran segar dari kebun Keranjang logistik untuk pengiriman barang di ekspedisi Rak penyimpanan barang di gudang dan supermarket modern Dibuat dengan sirkulasi udara optimal dan kapasitas yang luas, keranjang container industri ini sangat cocok untuk operasional industri yang membutuhkan efisiensi dan kebersihan dalam distribusi.",
    "image": "/images/produk-entitas/bioplast/016-krat-hdpe-type-6225.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/produk-lainnya/krat-industri/"
  },
  {
    "id": "bio-017-krat-hdpe-type-6232",
    "name": "Keranjang Industri HDPE TYPE 6232",
    "category": "Industri, Kimia & Logistik",
    "parentCategoryId": "produk-lainnya",
    "subCategoryId": "krat-industri",
    "subCategoryIds": [
      "produk-lainnya",
      "krat-industri"
    ],
    "subCategoryLabel": "Produk Lainnya · Keranjang Industri HDPE",
    "material": "HDPE",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "dimensions": "62 x 43 x 32 cm",
    "description": "Keranjang Industri HDPE Type 6232 dari Bioplast dibuat dari bahan High Density Polyethylene (HDPE) murni yang kokoh dan tahan lama. Keranjang ini dirancang untuk memenuhi kebutuhan penyimpanan dan distribusi di berbagai sektor seperti industri makanan & minuman, pertanian, logistik, peternakan, dan ritel modern. Telah memenuhi standar keamanan pangan (Food Contact) serta dilengkapi dengan dokumen MSDS, sertifikasi FDA, uji migrasi bahan, dan sertifikasi Halal dari MUI, menjadikan produk ini pilihan terbaik untuk industri yang mengutamakan keamanan dan efisiensi. Keranjang plastik industri HDPE 6232 hadir dengan desain yang ergonomis, ringan, dan kuat. Dirancang untuk menampung produk dalam jumlah besar dengan tetap menjaga sirkulasi udara yang baik. Struktur stackable memudahkan penyimpanan dan pengangkutan dalam proses distribusi. Aplikasi keranjang ini sangat luas, di antaranya: Tempat penyimpanan roti dan hasil bakery di industri makanan Wadah daging segar, ayam potong, dan hasil peternakan lainnya Keranjang untuk sayuran dan hasil panen dari pertanian atau kebun Keranjang logistik dan ekspedisi untuk pengiriman atau sortir barang Penyimpanan barang ritel dan grosir di gudang maupun supermarket Dengan daya tahan terhadap beban dan benturan, serta material yang aman untuk kontak langsung dengan makanan, keranjang container industri HDPE 6232 sangat cocok digunakan pada aktivitas industri yang intensif dan dinamis.",
    "image": "/images/produk-entitas/bioplast/017-krat-hdpe-type-6232.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/produk-lainnya/krat-industri/"
  },
  {
    "id": "bio-018-krat-hdpe-type-6238",
    "name": "Keranjang Industri HDPE TYPE 6238",
    "category": "Industri, Kimia & Logistik",
    "parentCategoryId": "produk-lainnya",
    "subCategoryId": "krat-industri",
    "subCategoryIds": [
      "produk-lainnya",
      "krat-industri"
    ],
    "subCategoryLabel": "Produk Lainnya · Keranjang Industri HDPE",
    "material": "HDPE",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "dimensions": "62 x 43 x 38 cm",
    "description": "Keranjang Industri HDPE Type 6238 dari Bioplast merupakan solusi penyimpanan dan distribusi yang diproduksi dari bahan High Density Polyethylene (HDPE) murni berkualitas tinggi. Dirancang untuk kebutuhan industri skala besar seperti makanan & minuman, logistik, retail modern, pertanian, dan peternakan, keranjang ini sudah memenuhi standar keamanan pangan (Food Contact) dan disertifikasi oleh MSDS, FDA, uji migrasi bahan, serta Halal MUI, menjadikannya pilihan yang aman dan tangguh untuk berbagai keperluan industri. Keranjang plastik industri HDPE 6238 memiliki desain besar dengan struktur kokoh dan ventilasi optimal. Dengan ukuran lebih tinggi, keranjang ini sangat cocok digunakan untuk penyimpanan volume besar sekaligus mempertahankan sirkulasi udara, menjadikannya ideal untuk transportasi produk segar maupun barang logistik. Penggunaan keranjang ini meliputi: Penyimpanan roti dan hasil bakery di industri makanan Wadah ayam potong dan daging segar dalam pengolahan makanan Keranjang sayuran dan hasil panen dari pertanian dan perkebunan Keranjang container industri untuk pengiriman barang logistik Rak barang ritel atau gudang supermarket dalam sistem distribusi Dengan fitur stackable (mudah ditumpuk) dan tahan terhadap beban berat, keranjang ini dirancang untuk memaksimalkan efisiensi ruang serta ketahanan selama proses pengangkutan.",
    "image": "/images/produk-entitas/bioplast/018-krat-hdpe-type-6238.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/produk-lainnya/krat-industri/"
  },
  {
    "id": "bio-019-wadah-makanan",
    "name": "Wadah Makanan (3 Kompartemen)",
    "category": "Toples & Kemasan Makanan",
    "parentCategoryId": "produk-lainnya",
    "subCategoryId": "wadah-makanan",
    "subCategoryIds": [
      "produk-lainnya",
      "wadah-makanan"
    ],
    "subCategoryLabel": "Produk Lainnya · Wadah Makanan",
    "material": "PP",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Wadah makanan sering disebut dengan Thinwall diproduksi dari resin murni Polypropylene (PP) berkualitas yang merupakan pilihan ideal untuk aplikasi pengemasan di industri makanan dan minuman. Kemasan ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta tersertifikasi Halal oleh MUI. Wadah makanan cocok digunakan untuk mengemas produk makanan yang biasanya digunakan oleh pribadi maupun jasa catering, baik catering rumahan, corporate, komersil, hingga transportasi antar kota. Produk ini dirancang khusus untuk mampu bertahan di penyimpanan suhu panas maupun dingin. Wadah makanan yang dapat disimpan di dalam kulkas ( chiller ) dan dipanaskan menggunakan microwave.",
    "image": "/images/produk-entitas/bioplast/019-wadah-makanan.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/produk-lainnya/wadah-makanan/"
  },
  {
    "id": "bio-020-kra-pp-kecil-orange",
    "name": "Keranjang Ayam PP Kecil Orange",
    "category": "Industri, Kimia & Logistik",
    "parentCategoryId": "produk-lainnya",
    "subCategoryId": "keranjang-ayam",
    "subCategoryIds": [
      "produk-lainnya",
      "keranjang-ayam"
    ],
    "subCategoryLabel": "Produk Lainnya · Keranjang Ayam PP",
    "material": "PP",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Keranjang Ayam PP Kecil Orange atau keranjang ayam kecil oranye diproduksi dari resin murni Polypropylene Copolymer (PP Copo) berkualitas yang merupakan pilihan ideal untuk industri peternakan khususnya ayam atau unggas. Keranjang ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Keranjang Ayam PP Kecil Orange cocok digunakan untuk kebutuhan penyimpanan unggas selama proses transportasi/pemindahan dari peternakan ke rumah potong. Keranjang yang terbuat dari resin Polypropylene Copo (PP Copo) ini dirancang khusus untuk dapat digunakan di berbagai kondisi lingkungan yang membuatnya tahan di berbagai situasi.",
    "image": "/images/produk-entitas/bioplast/020-kra-pp-kecil-orange.webp",
    "imageFit": "contain",
    "sourceUrl": "https://bioplast.co.id/product-category/produk-lainnya/keranjang-ayam/"
  },
  {
    "id": "bio-021-kra-pp-besar-orange",
    "name": "Keranjang Ayam PP Besar Orange",
    "category": "Industri, Kimia & Logistik",
    "parentCategoryId": "produk-lainnya",
    "subCategoryId": "keranjang-ayam",
    "subCategoryIds": [
      "produk-lainnya",
      "keranjang-ayam"
    ],
    "subCategoryLabel": "Produk Lainnya · Keranjang Ayam PP",
    "material": "PP",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Keranjang Ayam PP Besar Orange atau keranjang ayam besar oranye diproduksi dari resin murni Polypropylene Copolymer (PP) berkualitas yang merupakan pilihan ideal untuk industri peternakan khususnya ayam atau unggas. Keranjang ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Keranjang Ayam PP Besar Orange cocok digunakan untuk kebutuhan penyimpanan unggas selama proses transportasi/pemindahan dari peternakan ke rumah potong. Keranjang yang terbuat dari resin Polypropylene Copo (PP Copo) ini dirancang khusus untuk dapat digunakan di berbagai kondisi lingkungan yang membuatnya tahan di berbagai situasi.",
    "image": "/images/produk-entitas/bioplast/021-kra-pp-besar-orange.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/produk-lainnya/keranjang-ayam/"
  },
  {
    "id": "bio-022-kra-pp-besar-hitam",
    "name": "Keranjang Ayam PP Besar Hitam",
    "category": "Industri, Kimia & Logistik",
    "parentCategoryId": "produk-lainnya",
    "subCategoryId": "keranjang-ayam",
    "subCategoryIds": [
      "produk-lainnya",
      "keranjang-ayam"
    ],
    "subCategoryLabel": "Produk Lainnya · Keranjang Ayam PP",
    "material": "PP",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Keranjang Ayam PP Besar Hitam atau keranjang ayam besar hitam diproduksi dari resin murni Polypropylene Copolymer (PP) berkualitas yang merupakan pilihan ideal untuk industri peternakan khususnya ayam atau unggas. Keranjang ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Keranjang Ayam PP Besar Hitam cocok digunakan untuk kebutuhan penyimpanan unggas selama proses transportasi/pemindahan dari peternakan ke rumah potong. Keranjang yang terbuat dari resin Polypropylene Copo (PP Copo) ini dirancang khusus untuk dapat digunakan di berbagai kondisi lingkungan yang membuatnya tahan di berbagai situasi.",
    "image": "/images/produk-entitas/bioplast/022-kra-pp-besar-hitam.webp",
    "imageFit": "contain",
    "sourceUrl": "https://bioplast.co.id/product-category/produk-lainnya/keranjang-ayam/"
  },
  {
    "id": "bio-023-pet-can-round",
    "name": "PET CAN Round",
    "category": "Kemasan Minuman & F&B",
    "parentCategoryId": "kemasan-pet",
    "subCategoryId": "kaleng-pet",
    "subCategoryIds": [
      "kemasan-pet",
      "kaleng-pet"
    ],
    "subCategoryLabel": "Kemasan PET · Kaleng PET",
    "material": "PET",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "PET Can Round 350 ml diproduksi dari resin murni Polyethylene Terephthalate (PET) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri makanan dan minuman. Kaleng ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta tersertifikasi Halal oleh MUI. PET Can Round 350 ml cocok digunakan untuk mengemas kacang, sambal, dessert, bumbu dapur, kue kering. Kaleng ini dilengkapi dengan 2 lapis tutup yang terbuat dari aluminium dan plastik LLDPE, dirancang untuk memberikan perlindungan optimal terhadap isi di dalamnya. Apabila Anda ingin menonjolkan desain produk atau merk untuk menjaga eksklusivitas, kami memiliki layanan sablon ( screen printing ) pada kemasan dan emboss yang dapat dipilih.",
    "image": "/images/produk-entitas/bioplast/023-pet-can-round.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-pet/kaleng-pet/"
  },
  {
    "id": "bio-024-pet-can-75-x-50-mm-45-bening",
    "name": "PET Can 75 X 50 mm (45) Bening",
    "category": "Kemasan Minuman & F&B",
    "parentCategoryId": "kemasan-pet",
    "subCategoryId": "kaleng-pet",
    "subCategoryIds": [
      "kemasan-pet",
      "kaleng-pet"
    ],
    "subCategoryLabel": "Kemasan PET · Kaleng PET",
    "material": "PET",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "dimensions": "75  ×  50 MM",
    "description": "PET Can 75 x 50 MM diproduksi dari resin murni Polyethylene Terephthalate (PET) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri makanan dan minuman. Kaleng ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta tersertifikasi Halal oleh MUI. PET Can 75 x 50 MM cocok digunakan untuk mengemas kacang, sambal, dessert, bumbu dapur, kue kering. Kaleng ini dilengkapi dengan 2 lapis tutup yang terbuat dari aluminium dan plastik LLDPE, dirancang untuk memberikan perlindungan optimal terhadap isi di dalamnya. Apabila Anda ingin menonjolkan desain produk atau merk untuk menjaga eksklusivitas, kami memiliki layanan sablon ( screen printing ) pada kemasan dan emboss yang dapat dipilih.",
    "image": "/images/produk-entitas/bioplast/024-pet-can-75-x-50-mm-45-bening.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-pet/kaleng-pet/"
  },
  {
    "id": "bio-025-pet-can-84-x-135-mm-45-bening",
    "name": "PET Can 84 X 135 mm (45) Bening",
    "category": "Kemasan Minuman & F&B",
    "parentCategoryId": "kemasan-pet",
    "subCategoryId": "kaleng-pet",
    "subCategoryIds": [
      "kemasan-pet",
      "kaleng-pet"
    ],
    "subCategoryLabel": "Kemasan PET · Kaleng PET",
    "material": "PET",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "dimensions": "84  ×  135 MM",
    "description": "PET Can 84 x 135 diproduksi dari resin murni Polyethylene Terephthalate (PET) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri makanan dan minuman. Kaleng ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta tersertifikasi Halal oleh MUI. PET Can 84 x 135 cocok digunakan untuk mengemas kacang, sambal, dessert, bumbu dapur, kue kering. Kaleng ini dilengkapi dengan 2 lapis tutup yang terbuat dari aluminium dan plastik LLDPE, dirancang untuk memberikan perlindungan optimal terhadap isi di dalamnya. Apabila Anda ingin menonjolkan desain produk atau merk untuk menjaga eksklusivitas, kami memiliki layanan sablon ( screen printing ) pada kemasan dan emboss yang dapat dipilih.",
    "image": "/images/produk-entitas/bioplast/025-pet-can-84-x-135-mm-45-bening.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-pet/kaleng-pet/"
  },
  {
    "id": "bio-026-pet-can-84-x-120-mm-45-bening",
    "name": "PET Can 84 X 120 mm (45) Bening",
    "category": "Kemasan Minuman & F&B",
    "parentCategoryId": "kemasan-pet",
    "subCategoryId": "kaleng-pet",
    "subCategoryIds": [
      "kemasan-pet",
      "kaleng-pet"
    ],
    "subCategoryLabel": "Kemasan PET · Kaleng PET",
    "material": "PET",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "dimensions": "84  ×  120 MM",
    "description": "PET Can 84 x 120 diproduksi dari resin murni Polyethylene Terephthalate (PET) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri makanan dan minuman. Kaleng ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta tersertifikasi Halal oleh MUI. PET Can 84 x 120 cocok digunakan untuk mengemas kacang, sambal, dessert, bumbu dapur, kue kering. Kaleng ini dilengkapi dengan 2 lapis tutup yang terbuat dari aluminium dan plastik LLDPE, dirancang untuk memberikan perlindungan optimal terhadap isi di dalamnya. Apabila Anda ingin menonjolkan desain produk atau merk untuk menjaga eksklusivitas, kami memiliki layanan sablon ( screen printing ) pada kemasan dan emboss yang dapat dipilih.",
    "image": "/images/produk-entitas/bioplast/026-pet-can-84-x-120-mm-45-bening.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-pet/kaleng-pet/"
  },
  {
    "id": "bio-027-pet-can-84-x-60-mm-27-bening",
    "name": "PET Can 84 X 60 mm (27) Bening",
    "category": "Kemasan Minuman & F&B",
    "parentCategoryId": "kemasan-pet",
    "subCategoryId": "kaleng-pet",
    "subCategoryIds": [
      "kemasan-pet",
      "kaleng-pet"
    ],
    "subCategoryLabel": "Kemasan PET · Kaleng PET",
    "material": "PET",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "dimensions": "84  ×  60 MM",
    "description": "PET Can 84 x 60 diproduksi dari resin murni Polyethylene Terephthalate (PET) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri makanan dan minuman. Kaleng ini sudah memenuhi standar keamanan pangan (Food Contact) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta tersertifikasi Halal oleh MUI. PET Can 84 x 60 cocok digunakan untuk mengemas kacang, sambal, dessert, bumbu dapur, kue kering. Kaleng ini dilengkapi dengan 2 lapis tutup yang terbuat dari aluminium dan plastik LLDPE, dirancang untuk memberikan perlindungan optimal terhadap isi di dalamnya. Apabila Anda ingin menonjolkan desain produk atau merk untuk menjaga eksklusivitas, kami memiliki layanan sablon (screen printing) pada kemasan dan emboss yang dapat dipilih.",
    "image": "/images/produk-entitas/bioplast/027-pet-can-84-x-60-mm-27-bening.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-pet/kaleng-pet/"
  },
  {
    "id": "bio-028-pop-can-pet-650-ml-bening",
    "name": "Pop Can PET 650 ml Bening",
    "category": "Kemasan Minuman & F&B",
    "parentCategoryId": "kemasan-pet",
    "subCategoryId": "kaleng-pop",
    "subCategoryIds": [
      "kemasan-pet",
      "kaleng-pop"
    ],
    "subCategoryLabel": "Kemasan PET · Kaleng Pop PET",
    "material": "PET",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Pop Can PET 650 ml diproduksi dari resin murni Polyethylene Terephthalate (PET) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri makanan dan minuman. Kaleng PET ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta tersertifikasi Halal oleh MUI. Pop Can 650 PET ml cocok digunakan untuk mengemas produk jus, kopi, teh, thai tea, matcha, minuman boba, dan lainnya. Kaleng PET ini dilengkapi dengan tutup yang terbuat dari aluminium, dirancang untuk memberikan perlindungan optimal terhadap isi di dalamnya. Apabila Anda ingin menonjolkan desain produk atau merk untuk menjaga eksklusivitas, kami memiliki layanan sablon ( screen printing ) pada kemasan dan emboss yang dapat dipilih.",
    "image": "/images/produk-entitas/bioplast/028-pop-can-pet-650-ml-bening.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-pet/kaleng-pop/"
  },
  {
    "id": "bio-029-pop-can-pet-350-ml-bening",
    "name": "Pop Can PET 350 ml Bening",
    "category": "Kemasan Minuman & F&B",
    "parentCategoryId": "kemasan-pet",
    "subCategoryId": "kaleng-pop",
    "subCategoryIds": [
      "kemasan-pet",
      "kaleng-pop"
    ],
    "subCategoryLabel": "Kemasan PET · Kaleng Pop PET",
    "material": "PET",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Pop Can PET 350 ml diproduksi dari resin murni Polyethylene Terephthalate (PET) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri makanan dan minuman. Kaleng PET ini sudah memenuhi standar keamanan pangan (Food Contact) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta tersertifikasi Halal oleh MUI. Pop Can PET 350 ml cocok digunakan untuk mengemas produk jus, kopi, teh, thai tea, matcha, minuman boba, dan lainnya. Kaleng PET ini dilengkapi dengan tutup yang terbuat dari aluminium, dirancang untuk memberikan perlindungan optimal terhadap isi di dalamnya. Apabila Anda ingin menonjolkan desain produk atau merk untuk menjaga eksklusivitas, kami memiliki layanan sablon ( screen printing ) pada kemasan dan emboss yang dapat dipilih.",
    "image": "/images/produk-entitas/bioplast/029-pop-can-pet-350-ml-bening.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-pet/kaleng-pop/"
  },
  {
    "id": "bio-030-pop-can-pet-250-ml-bening",
    "name": "Pop Can PET 250 ml Bening",
    "category": "Kemasan Minuman & F&B",
    "parentCategoryId": "kemasan-pet",
    "subCategoryId": "kaleng-pop",
    "subCategoryIds": [
      "kemasan-pet",
      "kaleng-pop"
    ],
    "subCategoryLabel": "Kemasan PET · Kaleng Pop PET",
    "material": "PET",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Pop Can PET 250 ml diproduksi dari resin murni Polyethylene Terephthalate (PET) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri makanan dan minuman. Kaleng PET ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta tersertifikasi Halal oleh MUI. Pop Can PET 250 ml cocok digunakan untuk mengemas produk jus, kopi, teh, thai tea, matcha, minuman boba, dan lainnya. Kaleng PET ini dilengkapi dengan tutup yang terbuat dari aluminium, dirancang untuk memberikan perlindungan optimal terhadap isi di dalamnya. Apabila Anda ingin menonjolkan desain produk atau merk untuk menjaga eksklusivitas, kami memiliki layanan sablon ( screen printing ) pada kemasan dan emboss yang dapat dipilih.",
    "image": "/images/produk-entitas/bioplast/030-pop-can-pet-250-ml-bening.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-pet/kaleng-pop/"
  },
  {
    "id": "bio-031-toples-pet-tbg-1000",
    "name": "Toples PET TBG 1000",
    "category": "Toples & Kemasan Makanan",
    "parentCategoryId": "kemasan-pet",
    "subCategoryId": "toples-pet",
    "subCategoryIds": [
      "kemasan-pet",
      "toples-pet"
    ],
    "subCategoryLabel": "Kemasan PET · Toples PET",
    "material": "PET",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Toples PET TBG 1000 diproduksi dari resin murni Polyethylene Terephthalate (PET) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri makanan dan minuman, serta kosmetik. Kemasan ini sudah memenuhi standar keamanan pangan (Food Contact) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Toples PET TBG 1000 cocok digunakan untuk mengemas oats, kue kering, kurma, dessert, kacang, permen jelly, gula pasir, gula aren, garam, sosis, kimchi, permen cokelat. Disamping digunakan untuk kemasan makanan, toples ini juga dapat digunakan untuk mengemas lulur, body lotion, scrub, dan lainnya. Toples dilengkapi dengan tutup yang dirancang untuk memberikan perlindungan optimal terhadap isi di dalamnya. Terdapat 3 jenis pilihan tutup yaitu tutup plastik PP, tutup PET clear, dan tutup alumunium. Adapun warna yang tersedia untuk masing-masing tutup adalah: Tutup plastik PP : Natural, Hitam, Putih, Merah, Gold Tutup PET Clear : Bening, Cokelat, Biru, Hijau, Kuning, Putih Tutup Alumunium : Gold, Silver, Rose Gold Apabila Anda ingin menonjolkan desain produk atau merk untuk menjaga eksklusivitas, kami memiliki layanan sablon ( screen printing ) dan emboss pada kemasan.",
    "image": "/images/produk-entitas/bioplast/031-toples-pet-tbg-1000.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-pet/toples-pet/"
  },
  {
    "id": "bio-032-toples-pet-tbg-800",
    "name": "Toples PET TBG 800",
    "category": "Toples & Kemasan Makanan",
    "parentCategoryId": "kemasan-pet",
    "subCategoryId": "toples-pet",
    "subCategoryIds": [
      "kemasan-pet",
      "toples-pet"
    ],
    "subCategoryLabel": "Kemasan PET · Toples PET",
    "material": "PET",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Toples PET TBG 800 diproduksi dari resin murni Polyethylene Terephthalate (PET) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri makanan dan minuman, serta kosmetik. Kemasan ini sudah memenuhi standar keamanan pangan (Food Contact) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Toples PET TBG 800 cocok digunakan untuk mengemas oats, kue kering, kurma, dessert, kacang, permen jelly, gula pasir, gula aren, garam, sosis, kimchi, permen cokelat. Disamping digunakan untuk kemasan makanan, toples ini juga dapat digunakan untuk mengemas lulur, body lotion, scrub, dan lainnya. Toples dilengkapi dengan tutup yang dirancang untuk memberikan perlindungan optimal terhadap isi di dalamnya. Terdapat 3 jenis pilihan tutup yaitu tutup plastik PP, tutup PET clear, dan tutup alumunium. Adapun warna yang tersedia untuk masing-masing tutup adalah: Tutup plastik PP : Natural, Hitam, Putih, Merah, Gold Tutup PET Clear : Bening, Cokelat, Biru, Hijau, Kuning, Putih Tutup Alumunium : Gold, Silver, Rose Gold Apabila Anda ingin menonjolkan desain produk atau merk untuk menjaga eksklusivitas, kami memiliki layanan sablon (screen printing) dan emboss pada kemasan.",
    "image": "/images/produk-entitas/bioplast/032-toples-pet-tbg-800.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-pet/toples-pet/"
  },
  {
    "id": "bio-033-toples-pet-tbg-600",
    "name": "Toples PET TBG 600",
    "category": "Toples & Kemasan Makanan",
    "parentCategoryId": "kemasan-pet",
    "subCategoryId": "toples-pet",
    "subCategoryIds": [
      "kemasan-pet",
      "toples-pet"
    ],
    "subCategoryLabel": "Kemasan PET · Toples PET",
    "material": "PET",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Toples PET TBG 600 diproduksi dari resin murni Polyethylene Terephthalate (PET) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri makanan dan minuman, serta kosmetik. Kemasan ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Toples PET TBG 600 cocok digunakan untuk mengemas oats, kue kering, kurma, dessert, kacang, permen jelly, gula pasir, gula aren, garam, sosis, kimchi, permen cokelat. Disamping digunakan untuk kemasan makanan, toples ini juga dapat digunakan untuk mengemas lulur, body lotion, scrub, dan lainnya. Toples dilengkapi dengan tutup yang dirancang untuk memberikan perlindungan optimal terhadap isi di dalamnya. Terdapat 3 jenis pilihan tutup yaitu tutup plastik PP, tutup PET clear, dan tutup alumunium. Adapun warna yang tersedia untuk masing-masing tutup adalah: Tutup plastik PP : Natural, Hitam, Putih, Merah, Gold Tutup PET Clear : Bening, Cokelat, Biru, Hijau, Kuning, Putih Tutup Alumunium : Gold, Silver, Rose Gold Apabila Anda ingin menonjolkan desain produk atau merk untuk menjaga eksklusivitas, kami memiliki layanan sablon ( screen printing ) dan emboss pada kemasan.",
    "image": "/images/produk-entitas/bioplast/033-toples-pet-tbg-600.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-pet/toples-pet/"
  },
  {
    "id": "bio-034-toples-pet-tbg-600-eco",
    "name": "TOPLES PET TBG 600 Eco",
    "category": "Toples & Kemasan Makanan",
    "parentCategoryId": "kemasan-pet",
    "subCategoryId": "toples-pet",
    "subCategoryIds": [
      "kemasan-pet",
      "toples-pet"
    ],
    "subCategoryLabel": "Kemasan PET · Toples PET",
    "material": "PET",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "TOPLES PET TBG 600 Eco adalah solusi praktis untuk menyimpan berbagai jenis makanan seperti kue, lebaran, kue kering, nastar, snack, dan camilan lainnya dengan kapasitas 600 ml. Setiap toples memiliki berat 30 gram (eco) dan dikemas dalam koli berisi 120 pcs, cocok untuk kebutuhan penyimpanan dalam jumlah yang moderat. Toples ini dilengkapi dengan pilihan tutup yang beragam, termasuk Plastik PP (natural, putih, hitam, merah, gold), Clear PET (bening, coklat, kuning, hijau, biru, PSS), dan Alumunium (gold, silver, rose gold). Tutup-tutup ini tidak hanya memperindah tampilan toples tetapi juga memenuhi standar keamanan Food Contact seperti MSDS, FDA, Halal, dan Migrasi Test, sehingga cocok untuk menjaga kebersihan produk makanan yang disimpan di dalamnya.",
    "image": "/images/produk-entitas/bioplast/034-toples-pet-tbg-600-eco.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-pet/toples-pet/"
  },
  {
    "id": "bio-035-toples-pet-tbg-500",
    "name": "Toples PET TBG 500",
    "category": "Toples & Kemasan Makanan",
    "parentCategoryId": "kemasan-pet",
    "subCategoryId": "toples-pet",
    "subCategoryIds": [
      "kemasan-pet",
      "toples-pet"
    ],
    "subCategoryLabel": "Kemasan PET · Toples PET",
    "material": "PET",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Toples PET TBG 500 diproduksi dari resin murni Polyethylene Terephthalate (PET) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri makanan dan minuman, serta kosmetik. Kemasan ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Toples PET TBG 500 cocok digunakan untuk mengemas oats, kue kering, kurma, dessert, kacang, permen jelly, gula pasir, gula aren, garam, sosis, kimchi, permen cokelat. Disamping digunakan untuk kemasan makanan, toples ini juga dapat digunakan untuk mengemas lulur, body lotion, scrub, dan lainnya. Toples dilengkapi dengan tutup yang dirancang untuk memberikan perlindungan optimal terhadap isi di dalamnya. Terdapat 3 jenis pilihan tutup yaitu tutup plastik PP, tutup PET clear, dan tutup alumunium. Adapun warna yang tersedia untuk masing-masing tutup adalah: Tutup plastik PP : Natural, Hitam, Putih, Merah, Gold Tutup PET Clear : Bening, Cokelat, Biru, Hijau, Kuning, Putih Tutup Alumunium : Gold, Silver, Rose Gold Apabila Anda ingin menonjolkan desain produk atau merk untuk menjaga eksklusivitas, kami memiliki layanan sablon ( screen printing ) dan emboss pada kemasan.",
    "image": "/images/produk-entitas/bioplast/035-toples-pet-tbg-500.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-pet/toples-pet/"
  },
  {
    "id": "bio-036-toples-pet-tbg-400",
    "name": "Toples PET TBG 400",
    "category": "Toples & Kemasan Makanan",
    "parentCategoryId": "kemasan-pet",
    "subCategoryId": "toples-pet",
    "subCategoryIds": [
      "kemasan-pet",
      "toples-pet"
    ],
    "subCategoryLabel": "Kemasan PET · Toples PET",
    "material": "PET",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Toples PET TBG 400 diproduksi dari resin murni Polyethylene Terephthalate (PET) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri makanan dan minuman, serta kosmetik. Kemasan ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Toples PET TBG 400 cocok digunakan untuk mengemas oats, kue kering, kurma, dessert, kacang, permen jelly, gula pasir, gula aren, garam, sosis, kimchi, permen cokelat. Disamping digunakan untuk kemasan makanan, toples ini juga dapat digunakan untuk mengemas lulur, body lotion, scrub, dan lainnya. Toples dilengkapi dengan tutup yang dirancang untuk memberikan perlindungan optimal terhadap isi di dalamnya. Terdapat 3 jenis pilihan tutup yaitu tutup plastik PP, tutup PET clear, dan tutup alumunium. Adapun warna yang tersedia untuk masing-masing tutup adalah: Tutup plastik PP : Natural, Hitam, Putih, Merah, Gold Tutup PET Clear : Bening, Cokelat, Biru, Hijau, Kuning, Putih Tutup Alumunium : Gold, Silver, Rose Gold Apabila Anda ingin menonjolkan desain produk atau merk untuk menjaga eksklusivitas, kami memiliki layanan sablon (screen printing) dan emboss pada kemasan.",
    "image": "/images/produk-entitas/bioplast/036-toples-pet-tbg-400.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-pet/toples-pet/"
  },
  {
    "id": "bio-037-toples-pet-tbg-300",
    "name": "Toples PET TBG 300",
    "category": "Toples & Kemasan Makanan",
    "parentCategoryId": "kemasan-pet",
    "subCategoryId": "toples-pet",
    "subCategoryIds": [
      "kemasan-pet",
      "toples-pet"
    ],
    "subCategoryLabel": "Kemasan PET · Toples PET",
    "material": "PET",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Toples PET TBG 300 diproduksi dari resin murni Polyethylene Terephthalate (PET) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri makanan dan minuman, serta kosmetik. Kemasan ini sudah memenuhi standar keamanan pangan (Food Contact) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Toples PET TBG 300 cocok digunakan untuk mengemas oats, kue kering, kurma, dessert, kacang, permen jelly, gula pasir, gula aren, garam, sosis, kimchi, permen cokelat. Disamping digunakan untuk kemasan makanan, toples ini juga dapat digunakan untuk mengemas lulur, body lotion, scrub, dan lainnya. Toples dilengkapi dengan tutup yang dirancang untuk memberikan perlindungan optimal terhadap isi di dalamnya. Terdapat 3 jenis pilihan tutup yaitu tutup plastik PP, tutup PET clear, dan tutup alumunium. Adapun warna yang tersedia untuk masing-masing tutup adalah: Tutup plastik PP : Natural, Hitam, Putih, Merah, Gold Tutup PET Clear : Bening, Cokelat, Biru, Hijau, Kuning, Putih Tutup Alumunium : Gold, Silver, Rose Gold Apabila Anda ingin menonjolkan desain produk atau merk untuk menjaga eksklusivitas, kami memiliki layanan sablon (screen printing) dan emboss pada kemasan.",
    "image": "/images/produk-entitas/bioplast/037-toples-pet-tbg-300.webp",
    "imageFit": "contain",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-pet/toples-pet/"
  },
  {
    "id": "bio-038-toples-pet-selai-mini",
    "name": "Toples PET Selai Mini",
    "category": "Toples & Kemasan Makanan",
    "parentCategoryId": "kemasan-pet",
    "subCategoryId": "toples-bumbu",
    "subCategoryIds": [
      "kemasan-pet",
      "toples-bumbu"
    ],
    "subCategoryLabel": "Kemasan PET · Toples Bumbu PET",
    "material": "PET",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Toples Selai Mini diproduksi dari resin murni Polyethylene Terephthalate (PET) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri makanan dan minuman, serta kimia. Kemasan ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Toples Selai Mini cocok digunakan untuk mengemas bumbu dapur, sambal, permen, asinan, selai. Disamping digunakan untuk kemasan makanan, toples ini juga dapat digunakan untuk mengemas cairan kimia, cat glitter, dan lainnya. Toples dilengkapi dengan 2 jenis tutup yaitu tutup dalam dan tutup luar yang dirancang untuk memberikan perlindungan optimal terhadap isi di dalamnya dan memenuhi standar keamanan yang baik. Kemasan ini hadir dengan beberapa pilihan warna tutup yaitu hitam, merah, gold, hijau, putih. Apabila Anda ingin menonjolkan desain produk atau merk untuk menjaga eksklusivitas, kami memiliki layanan sablon ( screen printing ) dan emboss pada kemasan.",
    "image": "/images/produk-entitas/bioplast/038-toples-pet-selai-mini.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-pet/toples-bumbu/"
  },
  {
    "id": "bio-039-toples-pet-300-ml-sp-big-round-benin",
    "name": "Toples PET 300 ml Sp-big Round Bening",
    "category": "Toples & Kemasan Makanan",
    "parentCategoryId": "kemasan-pet",
    "subCategoryId": "toples-bumbu",
    "subCategoryIds": [
      "kemasan-pet",
      "toples-bumbu"
    ],
    "subCategoryLabel": "Kemasan PET · Toples Bumbu PET",
    "material": "PET",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "BOTOL PET 300 ML SP-BIG ROUND BENING adalah toples plastik berkapasitas 300 mililiter yang cocok untuk mengemas berbagai jenis bumbu dan saus. Setiap botol memiliki berat 18 gram dan dapat diisi hingga 264 pcs per koli, dilengkapi dengan pilihan tutup hi sheet spice dan plug untuk berbagai kebutuhan aplikasi. Toples ini terbuat dari bahan PET (Polyethylene Terephthalate), yang telah memenuhi standar sertifikasi Food Contact seperti MSDS, FDA, Halal, dan Migrasi Test, menjamin keamanan dalam kontak langsung dengan makanan. Ideal digunakan dalam industri pengemasan bumbu dan saus untuk memastikan kualitas dan keamanan produk yang disimpan.",
    "image": "/images/produk-entitas/bioplast/039-toples-pet-300-ml-sp-big-round-bening.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-pet/toples-bumbu/"
  },
  {
    "id": "bio-040-toples-pet-200-ml-sp-square",
    "name": "Toples PET 200 ml Sp-square",
    "category": "Toples & Kemasan Makanan",
    "parentCategoryId": "kemasan-pet",
    "subCategoryId": "toples-bumbu",
    "subCategoryIds": [
      "kemasan-pet",
      "toples-bumbu"
    ],
    "subCategoryLabel": "Kemasan PET · Toples Bumbu PET",
    "material": "PET",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Toples PET 200 ML SP-Square diproduksi dari resin murni Polyethylene Terephthalate (PET) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri makanan dan minuman, serta kimia. Kemasan ini sudah memenuhi standar keamanan pangan (Food Contact) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Toples PET 200 ML SP-Square cocok digunakan untuk mengemas bumbu dapur, sambal, permen, asinan, selai. Disamping digunakan untuk kemasan makanan, toples ini juga dapat digunakan untuk mengemas cairan kimia, cat glitter, dan lainnya. Toples dilengkapi dengan 2 jenis tutup yaitu tutup dalam dan tutup luar yang dirancang untuk memberikan perlindungan optimal terhadap isi di dalamnya dan memenuhi standar keamanan yang baik. Kemasan ini hadir dengan beberapa pilihan warna tutup yaitu hitam, merah, gold, hijau, putih. Apabila Anda ingin menonjolkan desain produk atau merk untuk menjaga eksklusivitas, kami memiliki layanan sablon ( screen printing ) dan emboss pada kemasan.",
    "image": "/images/produk-entitas/bioplast/040-toples-pet-200-ml-sp-square.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-pet/toples-bumbu/"
  },
  {
    "id": "bio-041-toples-pet-200-ml-sp-round",
    "name": "Toples PET 200 ml Sp-round",
    "category": "Toples & Kemasan Makanan",
    "parentCategoryId": "kemasan-pet",
    "subCategoryId": "toples-bumbu",
    "subCategoryIds": [
      "kemasan-pet",
      "toples-bumbu"
    ],
    "subCategoryLabel": "Kemasan PET · Toples Bumbu PET",
    "material": "PET",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Toples PET 200 ML SP-Round diproduksi dari resin murni Polyethylene Terephthalate (PET) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri makanan dan minuman, serta kimia. Kemasan ini sudah memenuhi standar keamanan pangan (Food Contact) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Toples PET 200 ML SP-Round cocok digunakan untuk mengemas bumbu dapur, sambal, permen, asinan, selai. Disamping digunakan untuk kemasan makanan, toples ini juga dapat digunakan untuk mengemas cairan kimia, cat glitter, dan lainnya. Toples dilengkapi dengan 2 jenis tutup yaitu tutup dalam dan tutup luar yang dirancang untuk memberikan perlindungan optimal terhadap isi di dalamnya dan memenuhi standar keamanan yang baik. Kemasan ini hadir dengan beberapa pilihan warna tutup yaitu hitam, merah, gold, hijau, putih. Apabila Anda ingin menonjolkan desain produk atau merk untuk menjaga eksklusivitas, kami memiliki layanan sablon ( screen printing ) dan emboss pada kemasan.",
    "image": "/images/produk-entitas/bioplast/041-toples-pet-200-ml-sp-round.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-pet/toples-bumbu/"
  },
  {
    "id": "bio-042-toples-pet-160-ml-sp-long",
    "name": "Toples PET 160 ml Sp-long",
    "category": "Toples & Kemasan Makanan",
    "parentCategoryId": "kemasan-pet",
    "subCategoryId": "toples-bumbu",
    "subCategoryIds": [
      "kemasan-pet",
      "toples-bumbu"
    ],
    "subCategoryLabel": "Kemasan PET · Toples Bumbu PET",
    "material": "PET",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Toples PET 160 ML SP-Long diproduksi dari resin murni Polyethylene Terephthalate (PET) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri makanan dan minuman, serta kimia. Kemasan ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Toples PET 160 ML SP-Long cocok digunakan untuk mengemas bumbu dapur, sambal, permen, asinan, selai. Disamping digunakan untuk kemasan makanan, toples ini juga dapat digunakan untuk mengemas cairan kimia, cat glitter, dan lainnya. Toples dilengkapi dengan 2 jenis tutup yaitu tutup dalam dan tutup luar yang dirancang untuk memberikan perlindungan optimal terhadap isi di dalamnya dan memenuhi standar keamanan yang baik. Kemasan ini hadir dengan beberapa pilihan warna tutup yaitu hitam, merah, gold, hijau, putih. Apabila Anda ingin menonjolkan desain produk atau merk untuk menjaga eksklusivitas, kami memiliki layanan sablon ( screen printing ) dan emboss pada kemasan.",
    "image": "/images/produk-entitas/bioplast/042-toples-pet-160-ml-sp-long.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-pet/toples-bumbu/"
  },
  {
    "id": "bio-043-botol-pet-mg-900-ml-round-bio",
    "name": "Botol PET MG 900 ml Round Bio",
    "category": "Kemasan Minuman & F&B",
    "parentCategoryId": "kemasan-pet",
    "subCategoryId": "botol-pet",
    "subCategoryIds": [
      "kemasan-pet",
      "botol-pet"
    ],
    "subCategoryLabel": "Kemasan PET · Botol PET",
    "material": "PET",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Botol PET MG 900 ML Round Bio adalah pilihan ideal untuk pengemasan produk cair dalam volume yang cukup besar, yaitu 900 ml. Botol ini didesain dengan bentuk bulat yang ergonomis, memudahkan dalam penggunaan dan penempatan di berbagai konteks penggunaan. Bahan PET yang digunakan biasanya ramah lingkungan dan sesuai dengan standar Food Contact seperti MSDS, FDA, Halal, dan Migrasi Test, menjadikannya aman untuk digunakan dalam kontak langsung dengan makanan dan minuman. Keunggulan dari botol PET MG 900 ML Round Bio tidak hanya terletak pada kapasitasnya yang besar, tetapi juga dalam desainnya yang sederhana dan fungsional. Botol ini cocok digunakan untuk berbagai jenis produk cair, seperti minuman, sirup, bahan kimia ringan, dan produk lainnya yang memerlukan kemasan yang aman, terpercaya, dan sesuai dengan tuntutan lingkungan. Dengan kombinasi antara keamanan, fungsionalitas, dan keberlanjutan lingkungan, botol ini menjadi pilihan yang baik untuk industri pengemasan modern.",
    "image": "/images/produk-entitas/bioplast/043-botol-pet-mg-900-ml-round-bio.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-pet/botol-pet/"
  },
  {
    "id": "bio-044-botol-pet-mg-square-800-ml-bio",
    "name": "Botol PET MG Square 800 ml Bio",
    "category": "Kemasan Minuman & F&B",
    "parentCategoryId": "kemasan-pet",
    "subCategoryId": "botol-pet",
    "subCategoryIds": [
      "kemasan-pet",
      "botol-pet"
    ],
    "subCategoryLabel": "Kemasan PET · Botol PET",
    "material": "PET",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Botol PET MG Square 800 ml Bio diproduksi dari resin murni Polyethylene Terephthalate (PET) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri makanan dan minuman. Botol ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Botol PET MG Square 800 ml Bio cocok digunakan untuk mengemas minyak goreng sawit, minyak kelapa, minyak zaitun, minyak jagung, dan berbagai jenis cairan lainnya. Botol ini dilengkapi dengan tutup yang dirancang untuk memberikan perlindungan optimal terhadap isi di dalamnya. Terdapat berbagai macam pilihan warna tutup botol diantaranya putih, hitam, kuning, hijau, biru, dan merah. Apabila Anda ingin menonjolkan desain produk atau merk untuk menjaga eksklusivitas, kami memiliki layanan emboss pada kemasan.",
    "image": "/images/produk-entitas/bioplast/044-botol-pet-mg-square-800-ml-bio.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-pet/botol-pet/"
  },
  {
    "id": "bio-045-botol-pet-mg-square-1-lt-bening",
    "name": "Botol PET MG Square 1 Liter Bening",
    "category": "Kemasan Minuman & F&B",
    "parentCategoryId": "kemasan-pet",
    "subCategoryId": "botol-pet",
    "subCategoryIds": [
      "kemasan-pet",
      "botol-pet"
    ],
    "subCategoryLabel": "Kemasan PET · Botol PET",
    "material": "PET",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Botol PET MG Square 1 L diproduksi dari resin murni Polyethylene Terephthalate (PET) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri makanan dan minuman. Botol ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Botol PET MG Square 30LN 1 L cocok digunakan untuk mengemas minyak goreng sawit, minyak kelapa, minyak zaitun, minyak jagung, dan berbagai jenis cairan lainnya. Botol ini dilengkapi dengan tutup yang dirancang untuk memberikan perlindungan optimal terhadap isi di dalamnya. Terdapat berbagai macam pilihan warna tutup botol diantaranya putih, hitam, kuning, hijau, biru, dan merah. Apabila Anda ingin menonjolkan desain produk atau merk untuk menjaga eksklusivitas, kami memiliki layanan emboss pada kemasan.",
    "image": "/images/produk-entitas/bioplast/045-botol-pet-mg-square-1-lt-bening.webp",
    "imageFit": "contain",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-pet/botol-pet/"
  },
  {
    "id": "bio-046-botol-pet-mg-square-900-ml-bening",
    "name": "Botol PET MG Square 900 ml Bening",
    "category": "Kemasan Minuman & F&B",
    "parentCategoryId": "kemasan-pet",
    "subCategoryId": "botol-pet",
    "subCategoryIds": [
      "kemasan-pet",
      "botol-pet"
    ],
    "subCategoryLabel": "Kemasan PET · Botol PET",
    "material": "PET",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Botol PET MG Square 900 ml Bio diproduksi dari resin murni Polyethylene Terephthalate (PET) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri makanan dan minuman. Botol ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Botol PET MG Square 900 ml Bio cocok digunakan untuk mengemas minyak goreng sawit, minyak kelapa, minyak zaitun, minyak jagung, dan berbagai jenis cairan lainnya. Botol ini dilengkapi dengan tutup yang dirancang untuk memberikan perlindungan optimal terhadap isi di dalamnya. Terdapat berbagai macam pilihan warna tutup botol diantaranya putih, hitam, kuning, hijau, biru, dan merah. Apabila Anda ingin menonjolkan desain produk atau merk untuk menjaga eksklusivitas, kami memiliki layanan emboss pada kemasan.",
    "image": "/images/produk-entitas/bioplast/046-botol-pet-mg-square-900-ml-bening.webp",
    "imageFit": "contain",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-pet/botol-pet/"
  },
  {
    "id": "bio-047-botol-pet-mg-square-700-ml-bening",
    "name": "Botol PET MG Square 700 ml Bening",
    "category": "Kemasan Minuman & F&B",
    "parentCategoryId": "kemasan-pet",
    "subCategoryId": "botol-pet",
    "subCategoryIds": [
      "kemasan-pet",
      "botol-pet"
    ],
    "subCategoryLabel": "Kemasan PET · Botol PET",
    "material": "PET",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Botol PET MG Square 700 ml diproduksi dari resin murni Polyethylene Terephthalate (PET) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri makanan dan minuman. Botol ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Botol PET MG Square 700 ml cocok digunakan untuk mengemas minyak goreng sawit, minyak kelapa, minyak zaitun, minyak jagung, dan berbagai jenis cairan lainnya. Botol ini dilengkapi dengan tutup yang dirancang untuk memberikan perlindungan optimal terhadap isi di dalamnya. Terdapat berbagai macam pilihan warna tutup botol diantaranya putih, hitam, kuning, hijau, biru, dan merah. Apabila Anda ingin menonjolkan desain produk atau merk untuk menjaga eksklusivitas, kami memiliki layanan emboss pada kemasan.",
    "image": "/images/produk-entitas/bioplast/047-botol-pet-mg-square-700-ml-bening.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-pet/botol-pet/"
  },
  {
    "id": "bio-048-botol-pet-mg-rokto-30ln-1-lt-bening",
    "name": "Botol PET MG ROKTO 30LN 1 Liter Bening",
    "category": "Kemasan Minuman & F&B",
    "parentCategoryId": "kemasan-pet",
    "subCategoryId": "botol-pet",
    "subCategoryIds": [
      "kemasan-pet",
      "botol-pet"
    ],
    "subCategoryLabel": "Kemasan PET · Botol PET",
    "material": "PET",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Botol PET MG Rokto 30LN 1 L diproduksi dari resin murni Polyethylene Terephthalate (PET) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri makanan dan minuman. Botol ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Botol PET MG Rokto 30LN 1 L cocok digunakan untuk mengemas minyak goreng sawit, minyak kelapa, minyak zaitun, minyak jagung, dan berbagai jenis cairan lainnya. Botol ini dilengkapi dengan tutup yang dirancang untuk memberikan perlindungan optimal terhadap isi di dalamnya. Terdapat berbagai macam pilihan warna tutup botol diantaranya putih, hitam, kuning, hijau, biru, dan merah. Apabila Anda ingin menonjolkan desain produk atau merk untuk menjaga eksklusivitas, kami memiliki layanan emboss pada kemasan.",
    "image": "/images/produk-entitas/bioplast/048-botol-pet-mg-rokto-30ln-1-lt-bening.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-pet/botol-pet/"
  },
  {
    "id": "bio-049-botol-pet-mg-rr30ln-1-lt-bening-bula",
    "name": "Botol PET MG RR30LN 1 Liter Bening (bulat)",
    "category": "Kemasan Minuman & F&B",
    "parentCategoryId": "kemasan-pet",
    "subCategoryId": "botol-pet",
    "subCategoryIds": [
      "kemasan-pet",
      "botol-pet"
    ],
    "subCategoryLabel": "Kemasan PET · Botol PET",
    "material": "PET",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Botol PET MG RR30LN 1 L diproduksi dari resin murni Polyethylene Terephthalate (PET) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri makanan dan minuman. Botol ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Botol PET MG RR30LN 1 L cocok digunakan untuk mengemas minyak goreng sawit, minyak kelapa, minyak zaitun, minyak jagung, dan berbagai jenis cairan lainnya. Botol ini dilengkapi dengan tutup yang dirancang untuk memberikan perlindungan optimal terhadap isi di dalamnya. Terdapat berbagai macam pilihan warna tutup botol diantaranya putih, hitam, kuning, hijau, biru, dan merah. Apabila Anda ingin menonjolkan desain produk atau merk untuk menjaga eksklusivitas, kami memiliki layanan emboss pada kemasan.",
    "image": "/images/produk-entitas/bioplast/049-botol-pet-mg-rr30ln-1-lt-bening-bulat.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-pet/botol-pet/"
  },
  {
    "id": "bio-050-botol-pet-syrup-1-lt-bening",
    "name": "Botol PET Syrup 1 Liter Bening",
    "category": "Kemasan Minuman & F&B",
    "parentCategoryId": "kemasan-pet",
    "subCategoryId": "botol-pet",
    "subCategoryIds": [
      "kemasan-pet",
      "botol-pet"
    ],
    "subCategoryLabel": "Kemasan PET · Botol PET",
    "material": "PET",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Botol PET Syrup Bio 1 L diproduksi dari resin murni Polyethylene Terephthalate (PET) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri makanan dan minuman. Botol ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Botol PET Syrup Bio 1 L cocok digunakan untuk mengemas sirup, gula cair, gula aren, dan jenis cairan lainnya. Botol ini dilengkapi dengan tutup yang dirancang untuk memberikan perlindungan optimal terhadap isi di dalamnya. Terdapat 2 macam pilihan warna tutup botol yaitu putih dan hitam. Anda juga bisa menggunakan tutup pump untuk botol syrup ini. Apabila Anda ingin menonjolkan desain produk atau merk untuk menjaga eksklusivitas, kami memiliki layanan sablon ( screen printing ) pada kemasan dan emboss yang dapat dipilih.",
    "image": "/images/produk-entitas/bioplast/050-botol-pet-syrup-1-lt-bening.webp",
    "imageFit": "contain",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-pet/botol-pet/"
  },
  {
    "id": "bio-051-botol-pet-syrup-750-ml-bening",
    "name": "Botol PET Syrup 750 ml Bening",
    "category": "Kemasan Minuman & F&B",
    "parentCategoryId": "kemasan-pet",
    "subCategoryId": "botol-pet",
    "subCategoryIds": [
      "kemasan-pet",
      "botol-pet"
    ],
    "subCategoryLabel": "Kemasan PET · Botol PET",
    "material": "PET",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Botol PET Syrup Bio 750 ml diproduksi dari resin murni Polyethylene Terephthalate (PET) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri makanan dan minuman. Botol ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Botol PET Syrup Bio 750 ml cocok digunakan untuk mengemas sirup, gula cair, gula aren, dan jenis cairan lainnya. Botol ini dilengkapi dengan tutup yang dirancang untuk memberikan perlindungan optimal terhadap isi di dalamnya. Terdapat 2 macam pilihan warna tutup botol yaitu putih dan hitam. Anda juga bisa menggunakan tutup pump untuk botol syrup ini. Apabila Anda ingin menonjolkan desain produk atau merk untuk menjaga eksklusivitas, kami memiliki layanan sablon ( screen printing ) pada kemasan dan emboss yang dapat dipilih.",
    "image": "/images/produk-entitas/bioplast/051-botol-pet-syrup-750-ml-bening.webp",
    "imageFit": "contain",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-pet/botol-pet/"
  },
  {
    "id": "bio-052-botol-pet-syrup-700-ml-bening",
    "name": "Botol PET Syrup 700 ml Bening",
    "category": "Kemasan Minuman & F&B",
    "parentCategoryId": "kemasan-pet",
    "subCategoryId": "botol-pet",
    "subCategoryIds": [
      "kemasan-pet",
      "botol-pet"
    ],
    "subCategoryLabel": "Kemasan PET · Botol PET",
    "material": "PET",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Botol PET Syrup 700 ml diproduksi dari resin murni Polyethylene Terephthalate (PET) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri makanan dan minuman. Botol ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Botol PET Syrup 700 ml cocok digunakan untuk mengemas sirup, gula cair, gula aren, dan jenis cairan lainnya. Botol ini dilengkapi dengan tutup yang dirancang untuk memberikan perlindungan optimal terhadap isi di dalamnya. Terdapat 2 macam pilihan warna tutup botol yaitu putih dan hitam. Anda juga bisa menggunakan tutup pump untuk botol syrup ini. Apabila Anda ingin menonjolkan desain produk atau merk untuk menjaga eksklusivitas, kami memiliki layanan sablon ( screen printing ) pada kemasan dan emboss yang dapat dipilih.",
    "image": "/images/produk-entitas/bioplast/052-botol-pet-syrup-700-ml-bening.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-pet/botol-pet/"
  },
  {
    "id": "bio-053-botol-pet-bv38-500-ml-bening",
    "name": "Botol PET BV38 500 ml Bening",
    "category": "Kemasan Minuman & F&B",
    "parentCategoryId": "kemasan-pet",
    "subCategoryId": "botol-pet",
    "subCategoryIds": [
      "kemasan-pet",
      "botol-pet"
    ],
    "subCategoryLabel": "Kemasan PET · Botol PET",
    "material": "PET",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Botol PET BV38 500 ml diproduksi dari resin murni Polyethylene Terephthalate (PET) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri makanan dan minuman. Botol ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Botol PET BV38 500 ml cocok digunakan untuk mengemas produk jus, kopi, madu, sirup, saus, kacang, bawang goreng, susu kacang, oats, gula aren, air kelapa, thai tea, matcha, minuman herbal, dan lainnya. Botol ini dilengkapi dengan tutup yang dirancang untuk memberikan perlindungan optimal terhadap isi di dalamnya. Terdapat berbagai macam pilihan warna tutup botol diantaranya putih, hitam, hijau, merah, magenta, dan oranye. Apabila Anda ingin menonjolkan desain produk atau merk untuk menjaga eksklusivitas, kami memiliki layanan sablon ( screen printing ) pada kemasan dan emboss yang dapat dipilih.",
    "image": "/images/produk-entitas/bioplast/053-botol-pet-bv38-500-ml-bening.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-pet/botol-pet/"
  },
  {
    "id": "bio-054-botol-pet-juice-square-1-lt-bening",
    "name": "Botol PET Juice Square 1 Liter Bening",
    "category": "Kemasan Minuman & F&B",
    "parentCategoryId": "kemasan-pet",
    "subCategoryId": "botol-pet",
    "subCategoryIds": [
      "kemasan-pet",
      "botol-pet"
    ],
    "subCategoryLabel": "Kemasan PET · Botol PET",
    "material": "PET",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Botol PET Juice Square 1 L diproduksi dari resin murni Polyethylene Terephthalate (PET) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri makanan dan minuman. Botol ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Botol PET Juice Square 1 L cocok digunakan untuk mengemas produk jus, kopi, madu, sirup, saus, kacang, bawang goreng, susu kacang, oats, gula aren, air kelapa, thai tea, matcha, minuman herbal, dan lainnya. Botol ini dilengkapi dengan tutup yang dirancang untuk memberikan perlindungan optimal terhadap isi di dalamnya. Terdapat berbagai macam pilihan warna tutup botol diantaranya putih, hitam, hijau, merah, magenta, dan oranye. Apabila Anda ingin menonjolkan desain produk atau merk untuk menjaga eksklusivitas, kami memiliki layanan sablon ( screen printing ) pada kemasan dan emboss yang dapat dipilih.",
    "image": "/images/produk-entitas/bioplast/054-botol-pet-juice-square-1-lt-bening.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-pet/botol-pet/"
  },
  {
    "id": "bio-055-botol-pet-juice-1-lt-bening",
    "name": "Botol PET Juice 1 Liter Bening",
    "category": "Kemasan Minuman & F&B",
    "parentCategoryId": "kemasan-pet",
    "subCategoryId": "botol-pet",
    "subCategoryIds": [
      "kemasan-pet",
      "botol-pet"
    ],
    "subCategoryLabel": "Kemasan PET · Botol PET",
    "material": "PET",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Botol PET Juice 1 L diproduksi dari resin murni Polyethylene Terephthalate (PET) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri makanan dan minuman. Botol ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Botol PET Juice 1 L cocok digunakan untuk mengemas produk jus, kopi, madu, sirup, saus, kacang, bawang goreng, susu kacang, oats, gula aren, air kelapa, thai tea, matcha, minuman herbal, dan lainnya. Botol ini dilengkapi dengan tutup yang dirancang untuk memberikan perlindungan optimal terhadap isi di dalamnya. Terdapat berbagai macam pilihan warna tutup botol diantaranya putih, hitam, hijau, merah, magenta, dan oranye. Apabila Anda ingin menonjolkan desain produk atau merk untuk menjaga eksklusivitas, kami memiliki layanan sablon ( screen printing ) pada kemasan dan emboss yang dapat dipilih.",
    "image": "/images/produk-entitas/bioplast/055-botol-pet-juice-1-lt-bening.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-pet/botol-pet/"
  },
  {
    "id": "bio-056-botol-pet-sql-500-ml-bening",
    "name": "Botol PET SQL 500 ml Bening",
    "category": "Kemasan Minuman & F&B",
    "parentCategoryId": "kemasan-pet",
    "subCategoryId": "botol-pet",
    "subCategoryIds": [
      "kemasan-pet",
      "botol-pet"
    ],
    "subCategoryLabel": "Kemasan PET · Botol PET",
    "material": "PET",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Botol PET SQL 500 ml diproduksi dari resin murni Polyethylene Terephthalate (PET) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri makanan dan minuman. Botol ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Botol PET SQL 500 ml cocok digunakan untuk mengemas produk jus, kopi, madu, sirup, saus, kacang, bawang goreng, susu kacang, oats, gula aren, air kelapa, thai tea, matcha, minuman herbal, dan lainnya. Botol ini dilengkapi dengan tutup yang dirancang untuk memberikan perlindungan optimal terhadap isi di dalamnya. Terdapat berbagai macam pilihan warna tutup botol diantaranya putih, hitam, hijau, merah, magenta, dan oranye. Apabila Anda ingin menonjolkan desain produk atau merk untuk menjaga eksklusivitas, kami memiliki layanan sablon ( screen printing ) pada kemasan dan emboss yang dapat dipilih.",
    "image": "/images/produk-entitas/bioplast/056-botol-pet-sql-500-ml-bening.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-pet/botol-pet/"
  },
  {
    "id": "bio-057-botol-pet-juice-square-500-ml-bening",
    "name": "Botol PET Juice Square 500 ml Bening",
    "category": "Kemasan Minuman & F&B",
    "parentCategoryId": "kemasan-pet",
    "subCategoryId": "botol-pet",
    "subCategoryIds": [
      "kemasan-pet",
      "botol-pet"
    ],
    "subCategoryLabel": "Kemasan PET · Botol PET",
    "material": "PET",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Botol PET Juice Square 500 ml diproduksi dari resin murni Polyethylene Terephthalate (PET) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri makanan dan minuman. Botol ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Botol PET Juice Square 500 ml cocok digunakan untuk mengemas produk jus, kopi, madu, sirup, saus, kacang, bawang goreng, susu kacang, oats, gula aren, air kelapa, thai tea, matcha, minuman herbal, dan lainnya. Botol ini dilengkapi dengan tutup yang dirancang untuk memberikan perlindungan optimal terhadap isi di dalamnya. Terdapat berbagai macam pilihan warna tutup botol diantaranya putih, hitam, hijau, merah, magenta, dan oranye. Apabila Anda ingin menonjolkan desain produk atau merk untuk menjaga eksklusivitas, kami memiliki layanan sablon ( screen printing ) pada kemasan dan emboss yang dapat dipilih.",
    "image": "/images/produk-entitas/bioplast/057-botol-pet-juice-square-500-ml-bening.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-pet/botol-pet/"
  },
  {
    "id": "bio-058-botol-pet-juice-500-ml-bening",
    "name": "Botol PET Juice 500 ml Bening",
    "category": "Kemasan Minuman & F&B",
    "parentCategoryId": "kemasan-pet",
    "subCategoryId": "botol-pet",
    "subCategoryIds": [
      "kemasan-pet",
      "botol-pet"
    ],
    "subCategoryLabel": "Kemasan PET · Botol PET",
    "material": "PET",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Botol PET Juice 500 ml diproduksi dari resin murni Polyethylene Terephthalate (PET) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri makanan dan minuman. Botol ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Botol PET Juice 500 ml cocok digunakan untuk mengemas produk jus, kopi, madu, sirup, saus, kacang, bawang goreng, susu kacang, oats, gula aren, air kelapa, thai tea, matcha, minuman herbal, dan lainnya. Botol ini dilengkapi dengan tutup yang dirancang untuk memberikan perlindungan optimal terhadap isi di dalamnya. Terdapat berbagai macam pilihan warna tutup botol diantaranya putih, hitam, hijau, merah, magenta, dan oranye. Apabila Anda ingin menonjolkan desain produk atau merk untuk menjaga eksklusivitas, kami memiliki layanan sablon ( screen printing ) pada kemasan dan emboss yang dapat dipilih.",
    "image": "/images/produk-entitas/bioplast/058-botol-pet-juice-500-ml-bening.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-pet/botol-pet/"
  },
  {
    "id": "bio-059-botol-pet-fresh-350-ml-bening",
    "name": "Botol PET Fresh 350 ml Bening",
    "category": "Kemasan Minuman & F&B",
    "parentCategoryId": "kemasan-pet",
    "subCategoryId": "botol-pet",
    "subCategoryIds": [
      "kemasan-pet",
      "botol-pet"
    ],
    "subCategoryLabel": "Kemasan PET · Botol PET",
    "material": "PET",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Botol PET Fresh 350 ml diproduksi dari resin murni Polyethylene Terephthalate (PET) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri makanan dan minuman. Botol ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Botol PET Fresh 350 ml cocok digunakan untuk mengemas produk jus, kopi, madu, sirup, saus, kacang, bawang goreng, susu kacang, oats, gula aren, air kelapa, thai tea, matcha, minuman herbal, dan lainnya. Botol ini dilengkapi dengan tutup yang dirancang untuk memberikan perlindungan optimal terhadap isi di dalamnya. Terdapat berbagai macam pilihan warna tutup botol diantaranya putih, hitam, hijau, merah, magenta, dan oranye. Apabila Anda ingin menonjolkan desain produk atau merk untuk menjaga eksklusivitas, kami memiliki layanan sablon ( screen printing ) pada kemasan dan emboss yang dapat dipilih.",
    "image": "/images/produk-entitas/bioplast/059-botol-pet-fresh-350-ml-bening.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-pet/botol-pet/"
  },
  {
    "id": "bio-060-botol-pet-bv38-350-ml-bening",
    "name": "Botol PET BV38 350 ml Bening",
    "category": "Kemasan Minuman & F&B",
    "parentCategoryId": "kemasan-pet",
    "subCategoryId": "botol-pet",
    "subCategoryIds": [
      "kemasan-pet",
      "botol-pet"
    ],
    "subCategoryLabel": "Kemasan PET · Botol PET",
    "material": "PET",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Botol PET BV38 350 ml diproduksi dari resin murni Polyethylene Terephthalate (PET) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri makanan dan minuman. Botol ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Botol PET BV38 350 ml cocok digunakan untuk mengemas produk jus, kopi, madu, sirup, saus, kacang, bawang goreng, susu kacang, oats, gula aren, air kelapa, thai tea, matcha, minuman herbal, dan lainnya. Botol ini dilengkapi dengan tutup yang dirancang untuk memberikan perlindungan optimal terhadap isi di dalamnya. Terdapat berbagai macam pilihan warna tutup botol diantaranya putih, hitam, hijau, merah, magenta, dan oranye. Apabila Anda ingin menonjolkan desain produk atau merk untuk menjaga eksklusivitas, kami memiliki layanan sablon ( screen printing ) pada kemasan dan emboss yang dapat dipilih.",
    "image": "/images/produk-entitas/bioplast/060-botol-pet-bv38-350-ml-bening.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-pet/botol-pet/"
  },
  {
    "id": "bio-061-botol-pet-ssq-250-ml-bening",
    "name": "Botol PET SSQ 250 ml Bening",
    "category": "Kemasan Minuman & F&B",
    "parentCategoryId": "kemasan-pet",
    "subCategoryId": "botol-pet",
    "subCategoryIds": [
      "kemasan-pet",
      "botol-pet"
    ],
    "subCategoryLabel": "Kemasan PET · Botol PET",
    "material": "PET",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Botol PET SSQ 250 ml diproduksi dari resin murni Polyethylene Terephthalate (PET) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri makanan dan minuman. Botol ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Botol PET SSQ 250 ml cocok digunakan untuk mengemas produk jus, kopi, madu, sirup, saus, kacang, bawang goreng, susu kacang, oats, gula aren, air kelapa, thai tea, matcha, minuman herbal, dan lainnya. Botol ini dilengkapi dengan tutup yang dirancang untuk memberikan perlindungan optimal terhadap isi di dalamnya. Terdapat berbagai macam pilihan warna tutup botol diantaranya putih, hitam, hijau, merah, magenta, dan oranye. Apabila Anda ingin menonjolkan desain produk atau merk untuk menjaga eksklusivitas, kami memiliki layanan sablon ( screen printing ) pada kemasan dan emboss yang dapat dipilih.",
    "image": "/images/produk-entitas/bioplast/061-botol-pet-ssq-250-ml-bening.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-pet/botol-pet/"
  },
  {
    "id": "bio-062-botol-pet-shaker-250-ml-bening",
    "name": "Botol PET Shaker 250 ml Bening",
    "category": "Kemasan Minuman & F&B",
    "parentCategoryId": "kemasan-pet",
    "subCategoryId": "botol-pet",
    "subCategoryIds": [
      "kemasan-pet",
      "botol-pet"
    ],
    "subCategoryLabel": "Kemasan PET · Botol PET",
    "material": "PET",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Botol PET Shaker 250 ml diproduksi dari resin murni Polyethylene Terephthalate (PET) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri makanan dan minuman. Botol ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Botol PET Shaker 250 ml cocok digunakan untuk mengemas produk jus, kopi, madu, sirup, saus, kacang, bawang goreng, susu kacang, oats, gula aren, air kelapa, thai tea, matcha, minuman herbal, dan lainnya. Botol ini dilengkapi dengan tutup yang dirancang untuk memberikan perlindungan optimal terhadap isi di dalamnya. Terdapat berbagai macam pilihan warna tutup botol diantaranya putih, hitam, hijau, merah, magenta, dan oranye. Apabila Anda ingin menonjolkan desain produk atau merk untuk menjaga eksklusivitas, kami memiliki layanan sablon ( screen printing ) pada kemasan dan emboss yang dapat dipilih.",
    "image": "/images/produk-entitas/bioplast/062-botol-pet-shaker-250-ml-bening.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-pet/botol-pet/"
  },
  {
    "id": "bio-063-botol-pet-rnd-250-ml-bening",
    "name": "Botol PET RND 250 ml Bening",
    "category": "Kemasan Minuman & F&B",
    "parentCategoryId": "kemasan-pet",
    "subCategoryId": "botol-pet",
    "subCategoryIds": [
      "kemasan-pet",
      "botol-pet"
    ],
    "subCategoryLabel": "Kemasan PET · Botol PET",
    "material": "PET",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Botol PET RND 250 ml diproduksi dari resin murni Polyethylene Terephthalate (PET) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri makanan dan minuman. Botol ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Botol PET RND 250 ml cocok digunakan untuk mengemas produk jus, kopi, madu, sirup, saus, kacang, bawang goreng, susu kacang, oats, gula aren, air kelapa, thai tea, matcha, minuman herbal, dan lainnya. Botol ini dilengkapi dengan tutup yang dirancang untuk memberikan perlindungan optimal terhadap isi di dalamnya. Terdapat berbagai macam pilihan warna tutup botol diantaranya putih, hitam, hijau, merah, magenta, dan oranye. Apabila Anda ingin menonjolkan desain produk atau merk untuk menjaga eksklusivitas, kami memiliki layanan sablon ( screen printing ) pada kemasan dan emboss yang dapat dipilih.",
    "image": "/images/produk-entitas/bioplast/063-botol-pet-rnd-250-ml-bening.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-pet/botol-pet/"
  },
  {
    "id": "bio-064-botol-pet-juice-square-250-ml-bening",
    "name": "Botol PET Juice Square 250 ml Bening",
    "category": "Kemasan Minuman & F&B",
    "parentCategoryId": "kemasan-pet",
    "subCategoryId": "botol-pet",
    "subCategoryIds": [
      "kemasan-pet",
      "botol-pet"
    ],
    "subCategoryLabel": "Kemasan PET · Botol PET",
    "material": "PET",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Botol PET Juice Square 250 ml diproduksi dari resin murni Polyethylene Terephthalate (PET) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri makanan dan minuman. Botol ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Botol PET Juice Square 250 ml cocok digunakan untuk mengemas produk jus, kopi, madu, sirup, saus, kacang, bawang goreng, susu kacang, oats, gula aren, air kelapa, thai tea, matcha, minuman herbal, dan lainnya. Botol ini dilengkapi dengan tutup yang dirancang untuk memberikan perlindungan optimal terhadap isi di dalamnya. Terdapat berbagai macam pilihan warna tutup botol diantaranya putih, hitam, hijau, merah, magenta, dan oranye. Apabila Anda ingin menonjolkan desain produk atau merk untuk menjaga eksklusivitas, kami memiliki layanan sablon ( screen printing ) pada kemasan dan emboss yang dapat dipilih.",
    "image": "/images/produk-entitas/bioplast/064-botol-pet-juice-square-250-ml-bening.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-pet/botol-pet/"
  },
  {
    "id": "bio-065-botol-pet-juice-250-ml-bening",
    "name": "Botol PET Juice 250 ml Bening",
    "category": "Kemasan Minuman & F&B",
    "parentCategoryId": "kemasan-pet",
    "subCategoryId": "botol-pet",
    "subCategoryIds": [
      "kemasan-pet",
      "botol-pet"
    ],
    "subCategoryLabel": "Kemasan PET · Botol PET",
    "material": "PET",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Botol PET Juice 250 ml diproduksi dari resin murni Polyethylene Terephthalate (PET) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri makanan dan minuman. Botol ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Botol PET Juice 250 ml cocok digunakan untuk mengemas produk jus, kopi, madu, sirup, saus, kacang, bawang goreng, susu kacang, oats, gula aren, air kelapa, thai tea, matcha, minuman herbal, dan lainnya. Botol ini dilengkapi dengan tutup yang dirancang untuk memberikan perlindungan optimal terhadap isi di dalamnya. Terdapat berbagai macam pilihan warna tutup botol diantaranya putih, hitam, hijau, merah, magenta, dan oranye. Apabila Anda ingin menonjolkan desain produk atau merk untuk menjaga eksklusivitas, kami memiliki layanan sablon ( screen printing ) pada kemasan dan emboss yang dapat dipilih.",
    "image": "/images/produk-entitas/bioplast/065-botol-pet-juice-250-ml-bening.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-pet/botol-pet/"
  },
  {
    "id": "bio-066-botol-pet-diamond-250-ml-bening",
    "name": "Botol PET Diamond 250 ml Bening",
    "category": "Kemasan Minuman & F&B",
    "parentCategoryId": "kemasan-pet",
    "subCategoryId": "botol-pet",
    "subCategoryIds": [
      "kemasan-pet",
      "botol-pet"
    ],
    "subCategoryLabel": "Kemasan PET · Botol PET",
    "material": "PET",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Botol PET Diamond 250 ml diproduksi dari resin murni Polyethylene Terephthalate (PET) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri makanan dan minuman. Botol ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Botol PET Diamond 250 ml cocok digunakan untuk mengemas produk jus, kopi, madu, sirup, saus, kacang, bawang goreng, susu kacang, oats, gula aren, air kelapa, thai tea, matcha, minuman herbal, dan lainnya. Botol ini dilengkapi dengan tutup yang dirancang untuk memberikan perlindungan optimal terhadap isi di dalamnya. Terdapat berbagai macam pilihan warna tutup botol diantaranya putih, hitam, hijau, merah, magenta, dan oranye. Apabila Anda ingin menonjolkan desain produk atau merk untuk menjaga eksklusivitas, kami memiliki layanan sablon ( screen printing ) pada kemasan dan emboss yang dapat dipilih.",
    "image": "/images/produk-entitas/bioplast/066-botol-pet-diamond-250-ml-bening.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-pet/botol-pet/"
  },
  {
    "id": "bio-067-botol-pet-yg-200-ml-bening",
    "name": "Botol PET YG 200 ml Bening",
    "category": "Kemasan Minuman & F&B",
    "parentCategoryId": "kemasan-pet",
    "subCategoryId": "botol-pet",
    "subCategoryIds": [
      "kemasan-pet",
      "botol-pet"
    ],
    "subCategoryLabel": "Kemasan PET · Botol PET",
    "material": "PET",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Botol PET YG 200 ml diproduksi dari resin murni Polyethylene Terephthalate (PET) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri makanan dan minuman. Botol ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Botol PET YG 200 ml cocok digunakan untuk mengemas produk jus, kopi, madu, sirup, saus, kacang, bawang goreng, susu kacang, oats, gula aren, air kelapa, thai tea, matcha, minuman herbal, dan lainnya. Botol ini dilengkapi dengan tutup yang dirancang untuk memberikan perlindungan optimal terhadap isi di dalamnya. Terdapat berbagai macam pilihan warna tutup botol diantaranya putih, hitam, hijau, merah, magenta, dan oranye. Apabila Anda ingin menonjolkan desain produk atau merk untuk menjaga eksklusivitas, kami memiliki layanan sablon ( screen printing ) pada kemasan dan emboss yang dapat dipilih.",
    "image": "/images/produk-entitas/bioplast/067-botol-pet-yg-200-ml-bening.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-pet/botol-pet/"
  },
  {
    "id": "bio-068-botol-pet-jc30ln-500-ml-bening-almon",
    "name": "Botol PET JC30LN 500 ml Bening (almond)",
    "category": "Kemasan Minuman & F&B",
    "parentCategoryId": "kemasan-pet",
    "subCategoryId": "botol-pet",
    "subCategoryIds": [
      "kemasan-pet",
      "botol-pet"
    ],
    "subCategoryLabel": "Kemasan PET · Botol PET",
    "material": "PET",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Botol PET JC30LN 500 ml diproduksi dari resin murni Polyethylene Terephthalate (PET) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri makanan dan minuman. Botol ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Botol PET JC30LN 500 ml cocok digunakan untuk mengemas produk jus, kopi, madu, sirup, saus, kacang, bawang goreng, susu kacang, oats, gula aren, air kelapa, thai tea, matcha, minuman herbal, dan lainnya. Botol ini dilengkapi dengan tutup yang dirancang untuk memberikan perlindungan optimal terhadap isi di dalamnya. Terdapat berbagai macam pilihan warna tutup botol diantaranya putih, hitam, kuning, hijau, biru, dan merah. Apabila Anda ingin menonjolkan desain produk atau merk untuk menjaga eksklusivitas, kami memiliki layanan sablon ( screen printing ) pada kemasan dan emboss yang dapat dipilih.",
    "image": "/images/produk-entitas/bioplast/068-botol-pet-jc30ln-500-ml-bening-almond.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-pet/botol-pet/"
  },
  {
    "id": "bio-069-botol-pet-bwl-30ln-350-ml-bening",
    "name": "Botol PET BWL 30LN 350 ml Bening",
    "category": "Kemasan Minuman & F&B",
    "parentCategoryId": "kemasan-pet",
    "subCategoryId": "botol-pet",
    "subCategoryIds": [
      "kemasan-pet",
      "botol-pet"
    ],
    "subCategoryLabel": "Kemasan PET · Botol PET",
    "material": "PET",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "BOTOL PET BWL 30LN 350 ML BENING adalah solusi praktis untuk mengemas berbagai jenis minuman seperti kopi, jus, dan lainnya. Dengan berat 25 gram per botol dan dikemas dalam koli berisi 132 pcs, botol ini memiliki kapasitas 350 ml yang ideal untuk kebutuhan konsumsi sehari-hari maupun komersial. Terbuat dari bahan PET (Polyethylene Terephthalate) berkualitas tinggi, BOTOL PET BWL 30LN 350 ML BENING ringan namun kuat, menjaga keamanan dan kualitas produk di dalamnya. Botol ini dilengkapi dengan sertifikasi Food Contact seperti MSDS, FDA, Halal, dan Migrasi Test, sehingga aman digunakan untuk berbagai aplikasi yang melibatkan kontak langsung dengan makanan dan minuman.",
    "image": "/images/produk-entitas/bioplast/069-botol-pet-bwl-30ln-350-ml-bening.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-pet/botol-pet/"
  },
  {
    "id": "bio-070-botol-pet-bv30ln-350-ml-bening",
    "name": "Botol PET BV30LN 350 ml Bening",
    "category": "Kemasan Minuman & F&B",
    "parentCategoryId": "kemasan-pet",
    "subCategoryId": "botol-pet",
    "subCategoryIds": [
      "kemasan-pet",
      "botol-pet"
    ],
    "subCategoryLabel": "Kemasan PET · Botol PET",
    "material": "PET",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Botol PET BV30LN 350 ml diproduksi dari resin murni Polyethylene Terephthalate (PET) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri makanan dan minuman. Botol ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Botol PET BV30LN 350 ml cocok digunakan untuk mengemas produk jus, kopi, madu, sirup, saus, kacang, bawang goreng, susu kacang, oats, gula aren, air kelapa, thai tea, matcha, minuman herbal, dan lainnya. Botol ini dilengkapi dengan tutup yang dirancang untuk memberikan perlindungan optimal terhadap isi di dalamnya. Terdapat berbagai macam pilihan warna tutup botol diantaranya putih, hitam, kuning, hijau, biru, dan merah. Apabila Anda ingin menonjolkan desain produk atau merk untuk menjaga eksklusivitas, kami memiliki layanan sablon ( screen printing ) pada kemasan dan emboss yang dapat dipilih.",
    "image": "/images/produk-entitas/bioplast/070-botol-pet-bv30ln-350-ml-bening.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-pet/botol-pet/"
  },
  {
    "id": "bio-071-botol-pet-bl30ln-320-ml-bening-bohla",
    "name": "Botol PET BL30LN 320 ml Bening (bohlam)",
    "category": "Kemasan Minuman & F&B",
    "parentCategoryId": "kemasan-pet",
    "subCategoryId": "botol-pet",
    "subCategoryIds": [
      "kemasan-pet",
      "botol-pet"
    ],
    "subCategoryLabel": "Kemasan PET · Botol PET",
    "material": "PET",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Botol PET BL30LN 320 ml diproduksi dari resin murni Polyethylene Terephthalate (PET) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri makanan dan minuman. Botol ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Botol PET BL30LN 320 ml cocok digunakan untuk mengemas produk jus, kopi, madu, sirup, saus, kacang, bawang goreng, susu kacang, oats, gula aren, air kelapa, thai tea, matcha, minuman herbal, dan lainnya. Botol ini dilengkapi dengan tutup yang dirancang untuk memberikan perlindungan optimal terhadap isi di dalamnya. Terdapat berbagai macam pilihan warna tutup botol diantaranya putih, hitam, kuning, hijau, biru, dan merah. Apabila Anda ingin menonjolkan desain produk atau merk untuk menjaga eksklusivitas, kami memiliki layanan sablon ( screen printing ) pada kemasan dan emboss yang dapat dipilih.",
    "image": "/images/produk-entitas/bioplast/071-botol-pet-bl30ln-320-ml-bening-bohlam.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-pet/botol-pet/"
  },
  {
    "id": "bio-072-botol-pet-breeze-30ln-300-ml-bening",
    "name": "Botol PET Breeze 30LN 300 ml Bening",
    "category": "Kemasan Minuman & F&B",
    "parentCategoryId": "kemasan-pet",
    "subCategoryId": "botol-pet",
    "subCategoryIds": [
      "kemasan-pet",
      "botol-pet"
    ],
    "subCategoryLabel": "Kemasan PET · Botol PET",
    "material": "PET",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Botol PET Breeze 30LN 300 ml diproduksi dari resin murni Polyethylene Terephthalate (PET) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri makanan dan minuman. Botol ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Botol PET Breeze 30LN 300 ml cocok digunakan untuk mengemas produk jus, kopi, madu, sirup, saus, kacang, bawang goreng, susu kacang, oats, gula aren, air kelapa, thai tea, matcha, minuman herbal, dan lainnya. Botol ini dilengkapi dengan tutup yang dirancang untuk memberikan perlindungan optimal terhadap isi di dalamnya. Terdapat berbagai macam pilihan warna tutup botol diantaranya putih, hitam, kuning, hijau, biru, dan merah. Apabila Anda ingin menonjolkan desain produk atau merk untuk menjaga eksklusivitas, kami memiliki layanan sablon ( screen printing ) pada kemasan dan emboss yang dapat dipilih.",
    "image": "/images/produk-entitas/bioplast/072-botol-pet-breeze-30ln-300-ml-bening.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-pet/botol-pet/"
  },
  {
    "id": "bio-073-botol-pet-kopi-saku-30ln-200-ml",
    "name": "Botol PET Kopi Saku 30LN 200 ml",
    "category": "Kemasan Minuman & F&B",
    "parentCategoryId": "kemasan-pet",
    "subCategoryId": "botol-pet",
    "subCategoryIds": [
      "kemasan-pet",
      "botol-pet"
    ],
    "subCategoryLabel": "Kemasan PET · Botol PET",
    "material": "PET",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Botol PET Kopi Saku 30LN 200 ml diproduksi dari resin murni Polyethylene Terephthalate (PET) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri makanan dan minuman. Botol ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Botol PET Kopi Saku 30LN 200 ml cocok digunakan untuk mengemas produk jus, kopi, madu, sirup, saus, kacang, bawang goreng, susu kacang, oats, gula aren, air kelapa, thai tea, matcha, minuman herbal, dan lainnya. Botol ini dilengkapi dengan tutup yang dirancang untuk memberikan perlindungan optimal terhadap isi di dalamnya. Terdapat berbagai macam pilihan warna tutup botol diantaranya putih, hitam, kuning, hijau, biru, dan merah. Apabila Anda ingin menonjolkan desain produk atau merk untuk menjaga eksklusivitas, kami memiliki layanan sablon ( screen printing ) pada kemasan dan emboss yang dapat dipilih.",
    "image": "/images/produk-entitas/bioplast/073-botol-pet-kopi-saku-30ln-200-ml.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-pet/botol-pet/"
  },
  {
    "id": "bio-074-pet-chem-1-l",
    "name": "PET CHEM 1 L",
    "category": "Industri, Kimia & Logistik",
    "parentCategoryId": "kemasan-pet",
    "subCategoryId": "botol-pupuk-pet",
    "subCategoryIds": [
      "kemasan-pet",
      "botol-pupuk-pet"
    ],
    "subCategoryLabel": "Kemasan PET · Botol Pupuk PET",
    "material": "PET",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Botol PET Chem 1 L ND diproduksi dari resin murni Polyethylene Terephthalate (PET) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri pertanian. Botol ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Botol PET Chem 1 L ND cocok digunakan untuk mengemas produk seperti perstisida, herbisida, pupuk, atau cairan kimia lainnya. Botol ini dilengkapi dengan 2 jenis tutup yaitu tutup dalam plug atau induction seal dan tutup luar yang dirancang untuk memberikan perlindungan optimal terhadap isi di dalamnya. Dinding botol tebal dan tulangan kuat memberikan perlindungan yang memenuhi standar keamanan yang baik.",
    "image": "/images/produk-entitas/bioplast/074-pet-chem-1-l.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-pet/botol-pupuk-pet/"
  },
  {
    "id": "bio-075-pet-chem-500-ml",
    "name": "PET CHEM 500 ml",
    "category": "Industri, Kimia & Logistik",
    "parentCategoryId": "kemasan-pet",
    "subCategoryId": "botol-pupuk-pet",
    "subCategoryIds": [
      "kemasan-pet",
      "botol-pupuk-pet"
    ],
    "subCategoryLabel": "Kemasan PET · Botol Pupuk PET",
    "material": "PET",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Botol PET Chem 500 ml diproduksi dari resin murni Polyethylene Terephthalate (PET) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri pertanian. Botol ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Botol PET Chem 500 ml ND cocok digunakan untuk mengemas produk seperti perstisida, herbisida, pupuk, atau cairan kimia lainnya. Botol ini dilengkapi dengan 2 jenis tutup yaitu tutup dalam plug atau induction seal dan tutup luar yang dirancang untuk memberikan perlindungan optimal terhadap isi di dalamnya. Dinding botol tebal dan tulangan kuat memberikan perlindungan yang memenuhi standar keamanan yang baik.",
    "image": "/images/produk-entitas/bioplast/075-pet-chem-500-ml.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-pet/botol-pupuk-pet/"
  },
  {
    "id": "bio-076-pet-chem-250-ml",
    "name": "PET CHEM 250 ml",
    "category": "Industri, Kimia & Logistik",
    "parentCategoryId": "kemasan-pet",
    "subCategoryId": "botol-pupuk-pet",
    "subCategoryIds": [
      "kemasan-pet",
      "botol-pupuk-pet"
    ],
    "subCategoryLabel": "Kemasan PET · Botol Pupuk PET",
    "material": "PET",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Botol PET Chem 250 ml diproduksi dari resin murni Polyethylene Terephthalate (PET) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri pertanian. Botol ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Botol PET Chem 250 ml cocok digunakan untuk mengemas produk seperti perstisida, herbisida, pupuk, atau cairan kimia lainnya. Botol ini dilengkapi dengan 2 jenis tutup yaitu tutup dalam plug atau induction seal dan tutup luar yang dirancang untuk memberikan perlindungan optimal terhadap isi di dalamnya. Dinding botol tebal dan tulangan kuat memberikan perlindungan yang memenuhi standar keamanan yang baik.",
    "image": "/images/produk-entitas/bioplast/076-pet-chem-250-ml.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-pet/botol-pupuk-pet/"
  },
  {
    "id": "bio-077-pet-chem-100-ml",
    "name": "PET CHEM 100 ml",
    "category": "Industri, Kimia & Logistik",
    "parentCategoryId": "kemasan-pet",
    "subCategoryId": "botol-pupuk-pet",
    "subCategoryIds": [
      "kemasan-pet",
      "botol-pupuk-pet"
    ],
    "subCategoryLabel": "Kemasan PET · Botol Pupuk PET",
    "material": "PET",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Botol PET Chem 100 ml diproduksi dari resin murni Polyethylene Terephthalate (PET) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri pertanian. Botol ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Botol PET Chem 100 ml cocok digunakan untuk mengemas produk seperti perstisida, herbisida, pupuk, atau cairan kimia lainnya. Botol ini dilengkapi dengan 2 jenis tutup yaitu tutup dalam plug atau induction seal dan tutup luar yang dirancang untuk memberikan perlindungan optimal terhadap isi di dalamnya. Dinding botol tebal dan tulangan kuat memberikan perlindungan yang memenuhi standar keamanan yang baik.",
    "image": "/images/produk-entitas/bioplast/077-pet-chem-100-ml.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-pet/botol-pupuk-pet/"
  },
  {
    "id": "bio-078-pet-chem-1-l-nd",
    "name": "PET CHEM 1 L ND",
    "category": "Industri, Kimia & Logistik",
    "parentCategoryId": "kemasan-pet",
    "subCategoryId": "botol-pupuk-pet",
    "subCategoryIds": [
      "kemasan-pet",
      "botol-pupuk-pet"
    ],
    "subCategoryLabel": "Kemasan PET · Botol Pupuk PET",
    "material": "PET",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Botol PET Chem 1 L ND diproduksi dari resin murni Polyethylene Terephthalate (PET) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri pertanian. Botol ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Botol PET Chem 1 L ND cocok digunakan untuk mengemas produk seperti perstisida, herbisida, pupuk, atau cairan kimia lainnya. Botol ini dilengkapi dengan 2 jenis tutup yaitu tutup dalam plug atau induction seal dan tutup luar yang dirancang untuk memberikan perlindungan optimal terhadap isi di dalamnya. Dinding botol tebal dan tulangan kuat memberikan perlindungan yang memenuhi standar keamanan yang baik.",
    "image": "/images/produk-entitas/bioplast/078-pet-chem-1-l-nd.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-pet/botol-pupuk-pet/"
  },
  {
    "id": "bio-079-pet-chem-500-ml-nd",
    "name": "PET CHEM 500 ml ND",
    "category": "Industri, Kimia & Logistik",
    "parentCategoryId": "kemasan-pet",
    "subCategoryId": "botol-pupuk-pet",
    "subCategoryIds": [
      "kemasan-pet",
      "botol-pupuk-pet"
    ],
    "subCategoryLabel": "Kemasan PET · Botol Pupuk PET",
    "material": "PET",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Botol PET Chem 500 ml ND diproduksi dari resin murni Polyethylene Terephthalate (PET) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri pertanian. Botol ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Botol PET Chem 500 ml ND cocok digunakan untuk mengemas produk seperti perstisida, herbisida, pupuk, atau cairan kimia lainnya. Botol ini dilengkapi dengan 2 jenis tutup yaitu tutup dalam plug atau induction seal dan tutup luar yang dirancang untuk memberikan perlindungan optimal terhadap isi di dalamnya. Dinding botol tebal dan tulangan kuat memberikan perlindungan yang memenuhi standar keamanan yang baik.",
    "image": "/images/produk-entitas/bioplast/079-pet-chem-500-ml-nd.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-pet/botol-pupuk-pet/"
  },
  {
    "id": "bio-080-pet-chem-250-ml-nd",
    "name": "PET CHEM 250 ml ND",
    "category": "Industri, Kimia & Logistik",
    "parentCategoryId": "kemasan-pet",
    "subCategoryId": "botol-pupuk-pet",
    "subCategoryIds": [
      "kemasan-pet",
      "botol-pupuk-pet"
    ],
    "subCategoryLabel": "Kemasan PET · Botol Pupuk PET",
    "material": "PET",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Botol PET Chem 250 ml ND diproduksi dari resin murni Polyethylene Terephthalate (PET) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri pertanian. Botol ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Botol PET Chem 250 ml ND cocok digunakan untuk mengemas produk seperti perstisida, herbisida, pupuk, atau cairan kimia lainnya. Botol ini dilengkapi dengan 2 jenis tutup yaitu tutup dalam plug atau induction seal dan tutup luar yang dirancang untuk memberikan perlindungan optimal terhadap isi di dalamnya. Dinding botol tebal dan tulangan kuat memberikan perlindungan yang memenuhi standar keamanan yang baik.",
    "image": "/images/produk-entitas/bioplast/080-pet-chem-250-ml-nd.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-pet/botol-pupuk-pet/"
  },
  {
    "id": "bio-081-pet-chem-100-ml-nd",
    "name": "PET CHEM 100 ml ND",
    "category": "Industri, Kimia & Logistik",
    "parentCategoryId": "kemasan-pet",
    "subCategoryId": "botol-pupuk-pet",
    "subCategoryIds": [
      "kemasan-pet",
      "botol-pupuk-pet"
    ],
    "subCategoryLabel": "Kemasan PET · Botol Pupuk PET",
    "material": "PET",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Botol PET Chem 100 ml ND diproduksi dari resin murni Polyethylene Terephthalate (PET) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri pertanian. Botol ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Botol PET Chem 100 ml ND cocok digunakan untuk mengemas produk seperti perstisida, herbisida, pupuk, atau cairan kimia lainnya. Botol ini dilengkapi dengan 2 jenis tutup yaitu tutup dalam plug atau induction seal dan tutup luar yang dirancang untuk memberikan perlindungan optimal terhadap isi di dalamnya. Dinding botol tebal dan tulangan kuat memberikan perlindungan yang memenuhi standar keamanan yang baik.",
    "image": "/images/produk-entitas/bioplast/081-pet-chem-100-ml-nd.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-pet/botol-pupuk-pet/"
  },
  {
    "id": "bio-082-jerigen-hdpe-ch-32-5-lt-biru",
    "name": "Jerigen HDPE CH 32.5 Liter Biru",
    "category": "Industri, Kimia & Logistik",
    "parentCategoryId": "kemasan-hdpe",
    "subCategoryId": "hdpe-besar",
    "subCategoryIds": [
      "kemasan-hdpe",
      "hdpe-besar"
    ],
    "subCategoryLabel": "Kemasan HDPE · Kemasan HDPE Besar",
    "material": "HDPE",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Jerigen HDPE CH B 32.5 Biru diproduksi dari resin murni High Density Polyethylene (HDPE) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri kimia, makanan dan minuman. Kemasan ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Jerigen HDPE CH B 32.5 Biru cocok digunakan untuk mengemas produk seperti perisa makanan, pewarna makanan, essens makanan, water treatment, cairan pembersih, dan bahan kimia industri. Jerigen ini dilengkapi dengan 2 jenis tutup yaitu tutup dalam ( plug ) dan tutup luar yang dirancang untuk memberikan perlindungan ganda dan memenuhi standar keamanan yang baik. Apabila Anda membutuhkan jerigen dalam warna lain, terdapat Minimal Order Quantity (MOQ) yang harus dipenuhi. Produk ini juga bisa diemboss atau disablon ( Screen Printing).",
    "image": "/images/produk-entitas/bioplast/082-jerigen-hdpe-ch-32-5-lt-biru.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-hdpe/hdpe-besar/"
  },
  {
    "id": "bio-083-jerigen-hdpe-ch-b-30-lt-biru-double-",
    "name": "Jerigen HDPE CH B 30 Liter Biru Double Layer",
    "category": "Industri, Kimia & Logistik",
    "parentCategoryId": "kemasan-hdpe",
    "subCategoryId": "hdpe-besar",
    "subCategoryIds": [
      "kemasan-hdpe",
      "hdpe-besar"
    ],
    "subCategoryLabel": "Kemasan HDPE · Kemasan HDPE Besar",
    "material": "HDPE",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Jerigen HDPE CH B 30 LT Biru Double Layer diproduksi dari resin murni High Density Polyethylene (HDPE) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri kimia, makanan dan minuman. Kemasan ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Jerigen HDPE CH B 30 LT Biru Double Layer cocok digunakan untuk mengemas produk seperti perisa makanan, pewarna makanan, essens makanan, water treatment, cairan pembersih, dan bahan kimia industri. Jerigen ini dilengkapi dengan 2 jenis tutup yaitu tutup dalam ( plug ) dan tutup luar yang dirancang untuk memberikan perlindungan ganda dan memenuhi standar keamanan yang baik. Jerigen ini memiliki double layer sehingga dapat memberikan perlindungan ekstra terhadap isi kemasan dan UN Number di setiap produk. Apabila Anda membutuhkan jerigen dalam warna lain, terdapat Minimal Order Quantity (MOQ) yang harus dipenuhi. Produk ini juga bisa diemboss atau disablon ( Screen Printing).",
    "image": "/images/produk-entitas/bioplast/083-jerigen-hdpe-ch-b-30-lt-biru-double-layer.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-hdpe/hdpe-besar/"
  },
  {
    "id": "bio-084-jerigen-hdpe-ch-b-25-lt-biru",
    "name": "Jerigen HDPE CH B 25 Liter Biru",
    "category": "Industri, Kimia & Logistik",
    "parentCategoryId": "kemasan-hdpe",
    "subCategoryId": "hdpe-besar",
    "subCategoryIds": [
      "kemasan-hdpe",
      "hdpe-besar"
    ],
    "subCategoryLabel": "Kemasan HDPE · Kemasan HDPE Besar",
    "material": "HDPE",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Jerigen HDPE CH B 25 LT Biru diproduksi dari resin murni High Density Polyethylene (HDPE) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri kimia, makanan dan minuman. Kemasan ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Jerigen HDPE CH B 25 LT Biru cocok digunakan untuk mengemas produk seperti perisa makanan, pewarna makanan, essens makanan, water treatment, cairan pembersih, dan bahan kimia industri. Jerigen ini dilengkapi dengan 2 jenis tutup yaitu tutup dalam ( plug ) dan tutup luar yang dirancang untuk memberikan perlindungan ganda dan memenuhi standar keamanan yang baik. Apabila Anda membutuhkan jerigen dalam warna lain, terdapat Minimal Order Quantity (MOQ) yang harus dipenuhi. Produk ini juga bisa diemboss atau disablon ( Screen Printing).",
    "image": "/images/produk-entitas/bioplast/084-jerigen-hdpe-ch-b-25-lt-biru.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-hdpe/hdpe-besar/"
  },
  {
    "id": "bio-085-jerigen-hdpe-ch-b-20-lt-biru",
    "name": "Jerigen HDPE CH B 20 Liter Biru",
    "category": "Industri, Kimia & Logistik",
    "parentCategoryId": "kemasan-hdpe",
    "subCategoryId": "hdpe-besar",
    "subCategoryIds": [
      "kemasan-hdpe",
      "hdpe-besar"
    ],
    "subCategoryLabel": "Kemasan HDPE · Kemasan HDPE Besar",
    "material": "HDPE",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Jerigen HDPE CH B 20 LT Biru diproduksi dari resin murni High Density Polyethylene (HDPE) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri kimia, makanan dan minuman. Kemasan ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Jerigen HDPE CH B 20 LT Biru cocok digunakan untuk mengemas produk seperti perisa makanan, pewarna makanan, essens makanan, water treatment, cairan pembersih, dan bahan kimia industri. Jerigen ini dilengkapi dengan 2 jenis tutup yaitu tutup dalam ( plug ) dan tutup luar yang dirancang untuk memberikan perlindungan ganda dan memenuhi standar keamanan yang baik. Apabila Anda membutuhkan jerigen dalam warna lain, terdapat Minimal Order Quantity (MOQ) yang harus dipenuhi. Produk ini juga bisa diemboss atau disablon ( Screen Printing).",
    "image": "/images/produk-entitas/bioplast/085-jerigen-hdpe-ch-b-20-lt-biru.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-hdpe/hdpe-besar/"
  },
  {
    "id": "bio-086-jerigen-hdpe-mc-22-lt-nat",
    "name": "Jerigen HDPE MC 22 Liter NAT",
    "category": "Industri, Kimia & Logistik",
    "parentCategoryId": "kemasan-hdpe",
    "subCategoryId": "hdpe-besar",
    "subCategoryIds": [
      "kemasan-hdpe",
      "hdpe-besar"
    ],
    "subCategoryLabel": "Kemasan HDPE · Kemasan HDPE Besar",
    "material": "HDPE",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Jerigen HDPE MC 22 LT Nat diproduksi dari resin murni High Density Polyethylene (HDPE) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri makanan dan minuman, kimia, peternaka dan pertanian. Kemasan ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Jerigen HDPE MC 22 LT Nat cocok digunakan untuk mengemas produk seperti saus, kecap, minyak goreng, perisa makanan, gula cair, thinner, coolant, water treatment, pewangi ( fragrance ), obat-obatan hewan ternak. Jerigen ini dilengkapi dengan 2 jenis tutup yaitu tutup dalam ( plug ) dan tutup luar yang dirancang untuk memberikan perlindungan ganda dan memenuhi standar keamanan yang baik. Apabila Anda membutuhkan jerigen dalam warna lain, terdapat Minimal Order Quantity (MOQ) yang harus dipenuhi. Produk ini juga bisa diemboss atau disablon ( Screen Printing).",
    "image": "/images/produk-entitas/bioplast/086-jerigen-hdpe-mc-22-lt-nat.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-hdpe/hdpe-besar/"
  },
  {
    "id": "bio-087-jerigen-hdpe-22-lt-handle-a-b-nat",
    "name": "Jerigen HDPE 22 Liter Handle A/b NAT",
    "category": "Industri, Kimia & Logistik",
    "parentCategoryId": "kemasan-hdpe",
    "subCategoryId": "hdpe-besar",
    "subCategoryIds": [
      "kemasan-hdpe",
      "hdpe-besar"
    ],
    "subCategoryLabel": "Kemasan HDPE · Kemasan HDPE Besar",
    "material": "HDPE",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Jerigen HDPE 22 LT Handle A/B Nat diproduksi dari resin murni High Density Polyethylene (HDPE) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri makanan dan minuman, kimia, peternaka dan pertanian. Kemasan ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Jerigen HDPE 22 LT Handle A/B Nat cocok digunakan untuk mengemas produk seperti saus, kecap, minyak goreng, perisa makanan, gula cair, thinner, coolant, water treatment, pewangi ( fragrance ), obat-obatan hewan ternak. Jerigen ini dilengkapi dengan 2 jenis tutup yaitu tutup dalam ( plug ) dan tutup luar yang dirancang untuk memberikan perlindungan ganda dan memenuhi standar keamanan yang baik. Apabila Anda membutuhkan jerigen dalam warna lain, terdapat Minimal Order Quantity (MOQ) yang harus dipenuhi. Produk ini juga bisa diemboss atau disablon ( Screen Printing).",
    "image": "/images/produk-entitas/bioplast/087-jerigen-hdpe-22-lt-handle-a-b-nat.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-hdpe/hdpe-besar/"
  },
  {
    "id": "bio-088-jerigen-hdpe-mc-20-lt-nat",
    "name": "Jerigen HDPE MC 20 Liter NAT",
    "category": "Industri, Kimia & Logistik",
    "parentCategoryId": "kemasan-hdpe",
    "subCategoryId": "hdpe-besar",
    "subCategoryIds": [
      "kemasan-hdpe",
      "hdpe-besar"
    ],
    "subCategoryLabel": "Kemasan HDPE · Kemasan HDPE Besar",
    "material": "HDPE",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Jerigen HDPE 20 LT Nat diproduksi dari resin murni High Density Polyethylene (HDPE) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri makanan dan minuman, kimia, peternaka dan pertanian. Kemasan ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Jerigen HDPE 20 LT Nat cocok digunakan untuk mengemas produk seperti saus, kecap, minyak goreng, perisa makanan, gula cair, thinner, coolant, water treatment, pewangi ( fragrance ), obat-obatan hewan ternak. Jerigen ini dilengkapi dengan 2 jenis tutup yaitu tutup dalam ( plug ) dan tutup luar yang dirancang untuk memberikan perlindungan ganda dan memenuhi standar keamanan yang baik. Apabila Anda membutuhkan jerigen dalam warna lain, terdapat Minimal Order Quantity (MOQ) yang harus dipenuhi. Produk ini juga bisa diemboss atau disablon ( Screen Printing).",
    "image": "/images/produk-entitas/bioplast/088-jerigen-hdpe-mc-20-lt-nat.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-hdpe/hdpe-besar/"
  },
  {
    "id": "bio-089-jerigen-hdpe-16-5-kg-nat",
    "name": "Jerigen HDPE 16.5 kg NAT",
    "category": "Industri, Kimia & Logistik",
    "parentCategoryId": "kemasan-hdpe",
    "subCategoryId": "hdpe-besar",
    "subCategoryIds": [
      "kemasan-hdpe",
      "hdpe-besar"
    ],
    "subCategoryLabel": "Kemasan HDPE · Kemasan HDPE Besar",
    "material": "HDPE",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Jerigen HDPE 16.5 KG Nat diproduksi dari resin murni High Density Polyethylene (HDPE) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri makanan dan minuman. Kemasan ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Jerigen HDPE 16.5 KG Nat cocok digunakan untuk mengemas produk seperti minyak goreng. Jerigen ini dilengkapi dengan 2 jenis tutup yaitu tutup dalam ( plug ) dan tutup luar yang dirancang untuk memberikan perlindungan ganda dan memenuhi standar keamanan yang baik. Apabila Anda membutuhkan jerigen dalam warna lain, terdapat Minimal Order Quantity (MOQ) yang harus dipenuhi. Produk ini juga bisa diemboss atau disablon ( Screen Printing).",
    "image": "/images/produk-entitas/bioplast/089-jerigen-hdpe-16-5-kg-nat.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-hdpe/hdpe-besar/"
  },
  {
    "id": "bio-090-jerigen-hdpe-olie-5-lt-nat",
    "name": "Jerigen HDPE OLIE 5 Liter NAT",
    "category": "Industri, Kimia & Logistik",
    "parentCategoryId": "kemasan-hdpe",
    "subCategoryId": "hdpe-sedang",
    "subCategoryIds": [
      "kemasan-hdpe",
      "hdpe-sedang"
    ],
    "subCategoryLabel": "Kemasan HDPE · Kemasan HDPE Sedang",
    "material": "HDPE",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Jerigen HDPE Olie 5 LT Nat diproduksi dari resin murni High Density Polyethylene (HDPE) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri kimia. Kemasan ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Jerigen HDPE Olie 5 LT Nat cocok digunakan untuk mengemas produk seperti olie dan coolant. Jerigen ini dilengkapi dengan 2 jenis tutup yaitu tutup dalam ( plug ) dan tutup luar yang dirancang untuk memberikan perlindungan ganda dan memenuhi standar keamanan yang baik. Apabila Anda membutuhkan jerigen dalam warna lain, terdapat Minimal Order Quantity (MOQ) yang harus dipenuhi. Produk ini juga bisa diemboss atau disablon ( Screen Printing).",
    "image": "/images/produk-entitas/bioplast/090-jerigen-hdpe-olie-5-lt-nat.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-hdpe/hdpe-sedang/"
  },
  {
    "id": "bio-091-jerigen-hdpe-mge-5-lt-nat",
    "name": "Jerigen HDPE MGE 5 Liter NAT",
    "category": "Industri, Kimia & Logistik",
    "parentCategoryId": "kemasan-hdpe",
    "subCategoryId": "hdpe-sedang",
    "subCategoryIds": [
      "kemasan-hdpe",
      "hdpe-sedang"
    ],
    "subCategoryLabel": "Kemasan HDPE · Kemasan HDPE Sedang",
    "material": "HDPE",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Jerigen HDPE MGE 5 LT Nat diproduksi dari resin murni High Density Polyethylene (HDPE) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri pertanian, makanan dan minuman. Kemasan ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Jerigen HDPE MGE 5 LT Nat cocok digunakan untuk mengemas produk seperti minyak goreng ekspor dan pestisida. Jerigen ini dilengkapi dengan 2 jenis tutup yaitu tutup dalam ( plug ) dan tutup luar yang dirancang untuk memberikan perlindungan ganda dan memenuhi standar keamanan yang baik. Jerigen ini sangat kuat, anti bocor dan juga tahan untuk menahan cairan corrosive. Jerigen ini juga memiliki tulangan sehingga membuat jerigen anti deformasi. Apabila Anda membutuhkan jerigen dalam warna lain, terdapat Minimal Order Quantity (MOQ) yang harus dipenuhi. Produk ini juga bisa diemboss atau disablon ( Screen Printing).",
    "image": "/images/produk-entitas/bioplast/091-jerigen-hdpe-mge-5-lt-nat.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-hdpe/hdpe-sedang/"
  },
  {
    "id": "bio-092-jerigen-hdpe-kotak-5-lt-nat",
    "name": "Jerigen HDPE Kotak 5 Liter NAT",
    "category": "Industri, Kimia & Logistik",
    "parentCategoryId": "kemasan-hdpe",
    "subCategoryId": "hdpe-sedang",
    "subCategoryIds": [
      "kemasan-hdpe",
      "hdpe-sedang"
    ],
    "subCategoryLabel": "Kemasan HDPE · Kemasan HDPE Sedang",
    "material": "HDPE",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Jerigen HDPE Kotak 5 LT Nat diproduksi dari resin murni High Density Polyethylene (HDPE) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri kimia, makanan dan minuman. Kemasan ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Jerigen HDPE Kotak 5 LT Nat cocok digunakan untuk mengemas produk seperti saus, sabun dan kecap. Jerigen ini dilengkapi dengan 2 jenis tutup yaitu tutup dalam ( plug ) dan tutup luar yang dirancang untuk memberikan perlindungan ganda dan memenuhi standar keamanan yang baik. Apabila Anda membutuhkan jerigen dalam warna lain, terdapat Minimal Order Quantity (MOQ) yang harus dipenuhi. Produk ini juga bisa diemboss atau disablon ( Screen Printing).",
    "image": "/images/produk-entitas/bioplast/092-jerigen-hdpe-kotak-5-lt-nat.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-hdpe/hdpe-sedang/"
  },
  {
    "id": "bio-093-jerigen-hdpe-hexa-5-lt-nat",
    "name": "Jerigen HDPE HEXA 5 Liter NAT",
    "category": "Industri, Kimia & Logistik",
    "parentCategoryId": "kemasan-hdpe",
    "subCategoryId": "hdpe-sedang",
    "subCategoryIds": [
      "kemasan-hdpe",
      "hdpe-sedang"
    ],
    "subCategoryLabel": "Kemasan HDPE · Kemasan HDPE Sedang",
    "material": "HDPE",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Jerigen HDPE HEXA 5 LT Nat diproduksi dari resin murni High Density Polyethylene (HDPE) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri makanan dan minuman, kimia dan farmasi. Kemasan ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Jerigen HDPE HEXA 5 LT Nat cocok digunakan untuk mengemas produk seperti saus, kecap, minyak goreng, sabun cair, hand sanitizer, detergent, softener, cairan pembersih, thinner, dan lem. Jerigen ini dilengkapi dengan 2 jenis tutup yaitu tutup dalam ( plug ) dan tutup luar yang dirancang untuk memberikan perlindungan ganda dan memenuhi standar keamanan yang baik. Apabila Anda membutuhkan jerigen dalam warna lain, terdapat Minimal Order Quantity (MOQ) yang harus dipenuhi. Produk ini juga bisa diemboss atau disablon ( Screen Printing).",
    "image": "/images/produk-entitas/bioplast/093-jerigen-hdpe-hexa-5-lt-nat.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-hdpe/hdpe-sedang/"
  },
  {
    "id": "bio-094-jerigen-hdpe-5-lt-nat",
    "name": "Jerigen HDPE 5 Liter NAT",
    "category": "Industri, Kimia & Logistik",
    "parentCategoryId": "kemasan-hdpe",
    "subCategoryId": "hdpe-sedang",
    "subCategoryIds": [
      "kemasan-hdpe",
      "hdpe-sedang"
    ],
    "subCategoryLabel": "Kemasan HDPE · Kemasan HDPE Sedang",
    "material": "HDPE",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Jerigen HDPE 5 LT Nat diproduksi dari resin murni High Density Polyethylene (HDPE) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri makanan dan minuman, dan kimia. Kemasan ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Jerigen HDPE 5 LT Nat cocok digunakan untuk mengemas produk seperti saus, kecap, minyak goreng, sabun cair, hand sanitizer, detergent, softener, cairan pembersih, thinner, dan lem. Jerigen ini dilengkapi dengan 2 jenis tutup yaitu tutup dalam ( plug ) dan tutup luar yang dirancang untuk memberikan perlindungan ganda dan memenuhi standar keamanan yang baik. Apabila Anda membutuhkan jerigen dalam warna lain, terdapat Minimal Order Quantity (MOQ) yang harus dipenuhi. Produk ini juga bisa diemboss atau disablon ( Screen Printing).",
    "image": "/images/produk-entitas/bioplast/094-jerigen-hdpe-5-lt-nat.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-hdpe/hdpe-sedang/"
  },
  {
    "id": "bio-095-jerigen-hdpe-4-lt-olie-biru",
    "name": "Jerigen HDPE 4 Liter OLIE Biru",
    "category": "Industri, Kimia & Logistik",
    "parentCategoryId": "kemasan-hdpe",
    "subCategoryId": "hdpe-sedang",
    "subCategoryIds": [
      "kemasan-hdpe",
      "hdpe-sedang"
    ],
    "subCategoryLabel": "Kemasan HDPE · Kemasan HDPE Sedang",
    "material": "HDPE",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Jerigen HDPE 4 LT Olie Biru diproduksi dari resin murni High Density Polyethylene (HDPE) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri kimia. Jerigen ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Jerigen HDPE 4 LT Olie Biru cocok digunakan untuk mengemas produk seperti oli dan coolant. Warna biru berfungsi untuk memblokir sinar sehingga isi di dalam kemasan terlindungi dengan maksimal. Jerigen ini dilengkapi dengan 2 jenis tutup yaitu tutup dalam ( plug ) dan tutup luar yang dirancang untuk memberikan perlindungan ganda dan memenuhi standar keamanan yang baik. Produk ini juga bisa diemboss atau disablon ( Screen Printing).",
    "image": "/images/produk-entitas/bioplast/095-jerigen-hdpe-4-lt-olie-biru.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-hdpe/hdpe-sedang/"
  },
  {
    "id": "bio-096-jerigen-hdpe-4-lt-hs-nat",
    "name": "Jerigen HDPE 4 Liter HS NAT",
    "category": "Industri, Kimia & Logistik",
    "parentCategoryId": "kemasan-hdpe",
    "subCategoryId": "hdpe-sedang",
    "subCategoryIds": [
      "kemasan-hdpe",
      "hdpe-sedang"
    ],
    "subCategoryLabel": "Kemasan HDPE · Kemasan HDPE Sedang",
    "material": "HDPE",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Jerigen HDPE 4 LT HS Nat diproduksi dari resin murni High Density Polyethylene (HDPE) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri makanan dan minuman, kimia dan farmasi. Kemasan ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Jerigen HDPE 4 LT HS Nat cocok digunakan untuk mengemas produk seperti saus, kecap, minyak goreng, sabun cair, hand sanitizer, detergent, softener, cairan pembersih, thinner, lem, cairan infus. Jerigen ini dilengkapi dengan 2 jenis tutup yaitu tutup dalam ( plug ) dan tutup luar yang dirancang untuk memberikan perlindungan ganda dan memenuhi standar keamanan yang baik. Apabila Anda membutuhkan jerigen dalam warna lain, terdapat Minimal Order Quantity (MOQ) yang harus dipenuhi. Produk ini juga bisa diemboss atau disablon ( Screen Printing).",
    "image": "/images/produk-entitas/bioplast/096-jerigen-hdpe-4-lt-hs-nat.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-hdpe/hdpe-sedang/"
  },
  {
    "id": "bio-097-jerigen-hdpe-4-lt-nat",
    "name": "Jerigen HDPE 4 Liter NAT",
    "category": "Industri, Kimia & Logistik",
    "parentCategoryId": "kemasan-hdpe",
    "subCategoryId": "hdpe-sedang",
    "subCategoryIds": [
      "kemasan-hdpe",
      "hdpe-sedang"
    ],
    "subCategoryLabel": "Kemasan HDPE · Kemasan HDPE Sedang",
    "material": "HDPE",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Jerigen HDPE 4 LT Nat diproduksi dari resin murni High Density Polyethylene (HDPE) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri makanan dan minuman, kimia dan farmasi. Kemasan ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Jerigen HDPE 4 LT Nat cocok digunakan untuk mengemas produk seperti saus, kecap, minyak goreng, sabun cair, hand sanitizer, detergent, softener, cairan pembersih, thinner, lem, cairan infus. Jerigen ini dilengkapi dengan 2 jenis tutup yaitu tutup dalam ( plug ) dan tutup luar yang dirancang untuk memberikan perlindungan ganda dan memenuhi standar keamanan yang baik. Apabila Anda membutuhkan jerigen dalam warna lain, terdapat Minimal Order Quantity (MOQ) yang harus dipenuhi. Produk ini juga bisa diemboss atau disablon ( Screen Printing).",
    "image": "/images/produk-entitas/bioplast/097-jerigen-hdpe-4-lt-nat.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-hdpe/hdpe-sedang/"
  },
  {
    "id": "bio-098-jerigen-hdpe-2-lt-nat",
    "name": "Jerigen HDPE 2 Liter NAT",
    "category": "Industri, Kimia & Logistik",
    "parentCategoryId": "kemasan-hdpe",
    "subCategoryId": "hdpe-kecil",
    "subCategoryIds": [
      "kemasan-hdpe",
      "hdpe-kecil"
    ],
    "subCategoryLabel": "Kemasan HDPE · Kemasan HDPE Kecil",
    "material": "HDPE",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Jerigen HDPE 2 LT Nat diproduksi dari resin murni High Density Polyethylene (HDPE) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri makanan dan minuman, kimia, pertanian, dan peternakan. Kemasan ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Jerigen HDPE 2 LT Nat cocok digunakan untuk mengemas produk seperti madu, sirup, gula cair, jus, perasa makanan, coolant, sabun cair, hand sanitizer, hingga obat-obatan hewan. Jerigen ini dilengkapi dengan 2 jenis tutup yaitu tutup dalam ( plug ) dan tutup luar yang dirancang untuk memberikan perlindungan ganda dan memenuhi standar keamanan yang baik. Apabila Anda membutuhkan jerigen dalam warna lain, terdapat Minimal Order Quantity (MOQ) yang harus dipenuhi. Produk ini juga bisa diemboss atau disablon ( Screen Printing).",
    "image": "/images/produk-entitas/bioplast/098-jerigen-hdpe-2-lt-nat.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-hdpe/hdpe-kecil/"
  },
  {
    "id": "bio-099-jerigen-hdpe-1-lt-tinggi-nat",
    "name": "Jerigen HDPE 1 Liter Tinggi NAT",
    "category": "Industri, Kimia & Logistik",
    "parentCategoryId": "kemasan-hdpe",
    "subCategoryId": "hdpe-kecil",
    "subCategoryIds": [
      "kemasan-hdpe",
      "hdpe-kecil"
    ],
    "subCategoryLabel": "Kemasan HDPE · Kemasan HDPE Kecil",
    "material": "HDPE",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Jerigen HDPE 1 LT Tinggi Nat diproduksi dari resin murni High Density Polyethylene (HDPE) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri makanan dan minuman, kimia, pertanian, dan peternakan. Kemasan ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Jerigen HDPE 1 LT Tinggi Nat cocok digunakan untuk mengemas produk seperti madu, sirup, gula cair, jus, perasa makanan, coolant, sabun cair, hand sanitizer, hingga obat-obatan hewan. Jerigen ini dilengkapi dengan 2 jenis tutup yaitu tutup dalam ( plug ) dan tutup luar yang dirancang untuk memberikan perlindungan ganda dan memenuhi standar keamanan yang baik. Apabila Anda membutuhkan jerigen dalam warna lain, terdapat Minimal Order Quantity (MOQ) yang harus dipenuhi. Produk ini juga bisa diemboss atau disablon ( Screen Printing).",
    "image": "/images/produk-entitas/bioplast/099-jerigen-hdpe-1-lt-tinggi-nat.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-hdpe/hdpe-kecil/"
  },
  {
    "id": "bio-100-jerigen-hdpe-1-lt-lebar-nat",
    "name": "Jerigen HDPE 1 Liter Lebar NAT",
    "category": "Industri, Kimia & Logistik",
    "parentCategoryId": "kemasan-hdpe",
    "subCategoryId": "hdpe-kecil",
    "subCategoryIds": [
      "kemasan-hdpe",
      "hdpe-kecil"
    ],
    "subCategoryLabel": "Kemasan HDPE · Kemasan HDPE Kecil",
    "material": "HDPE",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Jerigen HDPE 1 LT Lebar Nat diproduksi dari resin murni High Density Polyethylene (HDPE) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri makanan dan minuman, kimia, pertanian, dan peternakan. Kemasan ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Jerigen HDPE 1 LT Lebar Nat cocok digunakan untuk mengemas produk seperti madu, sirup, gula cair, jus, perasa makanan, coolant, sabun cair, hand sanitizer, hingga obat-obatan hewan. Jerigen ini dilengkapi dengan 2 jenis tutup yaitu tutup dalam ( plug ) dan tutup luar yang dirancang untuk memberikan perlindungan ganda dan memenuhi standar keamanan yang baik. Apabila Anda membutuhkan jerigen dalam warna lain, terdapat Minimal Order Quantity (MOQ) yang harus dipenuhi. Produk ini juga bisa diemboss atau disablon ( Screen Printing).",
    "image": "/images/produk-entitas/bioplast/100-jerigen-hdpe-1-lt-lebar-nat.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-hdpe/hdpe-kecil/"
  },
  {
    "id": "bio-101-jerigen-hdpe-1-2-lt-nat",
    "name": "Jerigen HDPE 1/2 Liter NAT",
    "category": "Industri, Kimia & Logistik",
    "parentCategoryId": "kemasan-hdpe",
    "subCategoryId": "hdpe-kecil",
    "subCategoryIds": [
      "kemasan-hdpe",
      "hdpe-kecil"
    ],
    "subCategoryLabel": "Kemasan HDPE · Kemasan HDPE Kecil",
    "material": "HDPE",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Jerigen HDPE 1/2 LT Nat diproduksi dari resin murni High Density Polyethylene (HDPE) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri makanan dan minuman, kimia, pertanian, dan peternakan. Kemasan ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Jerigen HDPE 1/2 LT Nat cocok digunakan untuk mengemas produk seperti madu, sirup, gula cair, jus, perasa makanan, coolant, sabun cair, hand sanitizer, pupuk, pestisida, hingga obat-obatan hewan. Jerigen ini dilengkapi dengan 2 jenis tutup yaitu tutup dalam ( plug ) dan tutup luar yang dirancang untuk memberikan perlindungan ganda dan memenuhi standar keamanan yang baik. Apabila Anda membutuhkan jerigen dalam warna lain, terdapat Minimal Order Quantity (MOQ) yang harus dipenuhi. Produk ini juga bisa diemboss atau disablon ( Screen Printing).",
    "image": "/images/produk-entitas/bioplast/101-jerigen-hdpe-1-2-lt-nat.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-hdpe/hdpe-kecil/"
  },
  {
    "id": "bio-102-botol-hdpe-kotak-1-2-kg-pss",
    "name": "Botol HDPE Kotak 1/2 kg PSS",
    "category": "Industri, Kimia & Logistik",
    "parentCategoryId": "kemasan-hdpe",
    "subCategoryId": "hdpe-kecil",
    "subCategoryIds": [
      "kemasan-hdpe",
      "hdpe-kecil"
    ],
    "subCategoryLabel": "Kemasan HDPE · Kemasan HDPE Kecil",
    "material": "HDPE",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Botol HDPE Kotak 1/2 KG PSS diproduksi dari resin murni High Density Polyethylene (HDPE) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri farmasi, makanan & minuman, dan kimia. Botol ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Botol HDPE Kotak 1/2 KG PSS cocok digunakan untuk mengemas produk seperti obat-obatan hewan ternak, perasa makanan dan pestisida. Botol ini dilengkapi dengan 2 jenis tutup yaitu tutup dalam ( plug ) dan tutup luar yang dirancang untuk memberikan perlindungan optimal terhadap isi di dalamnya dan memenuhi standar keamanan yang baik. Kemasan ini hadir dengan satu jenis warna tutup yaitu warna putih. Apabila Anda membutuhkan botol ini dalam warna lain, terdapat Minimal Order Quantity (MOQ) yang harus dipenuhi. Produk ini juga bisa diemboss atau disablon ( Screen Printing).",
    "image": "/images/produk-entitas/bioplast/102-botol-hdpe-kotak-1-2-kg-pss.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-hdpe/hdpe-kecil/"
  },
  {
    "id": "bio-103-botol-hdpe-kotak-1-kg-pss",
    "name": "Botol HDPE Kotak 1 kg PSS",
    "category": "Industri, Kimia & Logistik",
    "parentCategoryId": "kemasan-hdpe",
    "subCategoryId": "hdpe-kecil",
    "subCategoryIds": [
      "kemasan-hdpe",
      "hdpe-kecil"
    ],
    "subCategoryLabel": "Kemasan HDPE · Kemasan HDPE Kecil",
    "material": "HDPE",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Botol HDPE Kotak 1 KG PSS diproduksi dari resin murni High Density Polyethylene (HDPE) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri farmasi, makanan & minuman, dan kimia. Botol ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Botol HDPE Kotak 1 KG PSS cocok digunakan untuk mengemas produk seperti obat-obatan hewan ternak, perasa makanan dan pestisida. Botol ini dilengkapi dengan 2 jenis tutup yaitu tutup dalam ( plug ) dan tutup luar yang dirancang untuk memberikan perlindungan optimal terhadap isi di dalamnya dan memenuhi standar keamanan yang baik. Kemasan ini hadir dengan satu jenis warna tutup yaitu warna putih. Apabila Anda membutuhkan botol ini dalam warna lain, terdapat Minimal Order Quantity (MOQ) yang harus dipenuhi. Produk ini juga bisa diemboss atau disablon ( Screen Printing).",
    "image": "/images/produk-entitas/bioplast/103-botol-hdpe-kotak-1-kg-pss.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-hdpe/hdpe-kecil/"
  },
  {
    "id": "bio-104-botol-hdpe-1-lt-pegangan-pss",
    "name": "Botol HDPE 1 Liter Pegangan PSS",
    "category": "Industri, Kimia & Logistik",
    "parentCategoryId": "kemasan-hdpe",
    "subCategoryId": "hdpe-kecil",
    "subCategoryIds": [
      "kemasan-hdpe",
      "hdpe-kecil"
    ],
    "subCategoryLabel": "Kemasan HDPE · Kemasan HDPE Kecil",
    "material": "HDPE",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Botol HDPE 1 LT Pegangan PSS diproduksi dari resin murni High Density Polyethylene (HDPE) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri pertanian, makanan dan minuman, dan kimia. Botol ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Botol HDPE 1 LT Tinggi PSS cocok digunakan untuk mengemas produk seperti pupuk cair, pestisida, susu, dan cairan pembersih. Botol ini dilengkapi dengan 2 jenis tutup yaitu tutup dalam ( plug ) dan tutup luar yang dirancang untuk memberikan perlindungan optimal terhadap isi di dalamnya dan memenuhi standar keamanan yang baik. Kemasan ini hadir dengan beberapa pilihan warna tutup yaitu merah, biru, hijau, dan putih. Apabila Anda membutuhkan botol ini dalam warna lain, terdapat Minimal Order Quantity (MOQ) yang harus dipenuhi. Produk ini juga bisa diemboss atau disablon ( Screen Printing).",
    "image": "/images/produk-entitas/bioplast/104-botol-hdpe-1-lt-pegangan-pss.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-hdpe/hdpe-kecil/"
  },
  {
    "id": "bio-105-botol-hdpe-1-lt-tinggi-pss",
    "name": "Botol HDPE 1 Liter Tinggi PSS",
    "category": "Industri, Kimia & Logistik",
    "parentCategoryId": "kemasan-hdpe",
    "subCategoryId": "hdpe-kecil",
    "subCategoryIds": [
      "kemasan-hdpe",
      "hdpe-kecil"
    ],
    "subCategoryLabel": "Kemasan HDPE · Kemasan HDPE Kecil",
    "material": "HDPE",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Botol HDPE 1 LT Tinggi PSS diproduksi dari resin murni High Density Polyethylene (HDPE) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri pertanian, makanan dan minuman, kimia, hingga peternakan. Botol ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Botol HDPE 1 LT Tinggi PSS cocok digunakan untuk mengemas produk seperti pupuk cair, pestisida, susu, cairan pembersih, hingga obat-obatan hewan ternak. Botol ini dilengkapi dengan 2 jenis tutup yaitu tutup dalam ( plug ) dan tutup luar yang dirancang untuk memberikan perlindungan optimal terhadap isi di dalamnya dan memenuhi standar keamanan yang baik. Kemasan ini hadir dengan beberapa pilihan warna tutup yaitu merah, biru, hijau, dan putih. Apabila Anda membutuhkan botol ini dalam warna lain, terdapat Minimal Order Quantity (MOQ) yang harus dipenuhi. Produk ini juga bisa diemboss atau disablon ( Screen Printing).",
    "image": "/images/produk-entitas/bioplast/105-botol-hdpe-1-lt-tinggi-pss.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-hdpe/hdpe-kecil/"
  },
  {
    "id": "bio-106-botol-hdpe-500-ml-tbg-pss",
    "name": "Botol HDPE 500 ml TBG PSS",
    "category": "Industri, Kimia & Logistik",
    "parentCategoryId": "kemasan-hdpe",
    "subCategoryId": "hdpe-kecil",
    "subCategoryIds": [
      "kemasan-hdpe",
      "hdpe-kecil"
    ],
    "subCategoryLabel": "Kemasan HDPE · Kemasan HDPE Kecil",
    "material": "HDPE",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Botol HDPE 500 ML TBG PSS diproduksi dari resin murni High Density Polyethylene (HDPE) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri kimia, cat dan pelapis. Botol ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Botol HDPE 500 ML TBG PSS cocok digunakan untuk mengemas produk seperti bahan aditif cat. Botol ini dilengkapi dengan 2 jenis tutup yaitu tutup dalam ( induction seal ) dan tutup luar yang dirancang untuk memberikan perlindungan optimal terhadap isi di dalamnya dan memenuhi standar keamanan yang baik. Kemasan ini hadir dengan satu jenis warna tutup yaitu warna putih. Apabila Anda membutuhkan botol ini dalam warna lain, terdapat Minimal Order Quantity (MOQ) yang harus dipenuhi. Produk ini juga bisa diemboss atau disablon ( Screen Printing).",
    "image": "/images/produk-entitas/bioplast/106-botol-hdpe-500-ml-tbg-pss.webp",
    "imageFit": "contain",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-hdpe/hdpe-kecil/"
  },
  {
    "id": "bio-107-botol-hdpe-1-lt-tbg",
    "name": "Botol HDPE 1 Liter TBG",
    "category": "Industri, Kimia & Logistik",
    "parentCategoryId": "kemasan-hdpe",
    "subCategoryId": "hdpe-kecil",
    "subCategoryIds": [
      "kemasan-hdpe",
      "hdpe-kecil"
    ],
    "subCategoryLabel": "Kemasan HDPE · Kemasan HDPE Kecil",
    "material": "HDPE",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Botol HDPE 1 LT TBG diproduksi dari resin murni High Density Polyethylene (HDPE) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri kimia, cat dan pelapis. Botol ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Botol HDPE 1 LT TBG cocok digunakan untuk mengemas produk seperti bahan aditif cat. Botol ini dilengkapi dengan 2 jenis tutup yaitu tutup dalam ( induction seal ) dan tutup luar yang dirancang untuk memberikan perlindungan optimal terhadap isi di dalamnya dan memenuhi standar keamanan yang baik. Kemasan ini hadir dengan satu jenis warna tutup yaitu warna putih. Apabila Anda membutuhkan botol ini dalam warna lain, terdapat Minimal Order Quantity (MOQ) yang harus dipenuhi. Produk ini juga bisa diemboss atau disablon ( Screen Printing).",
    "image": "/images/produk-entitas/bioplast/107-botol-hdpe-1-lt-tbg.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-hdpe/hdpe-kecil/"
  },
  {
    "id": "bio-108-botol-hdpe-1-lt-olie-hitam",
    "name": "Botol HDPE 1 Liter OLIE Hitam",
    "category": "Industri, Kimia & Logistik",
    "parentCategoryId": "kemasan-hdpe",
    "subCategoryId": "hdpe-kecil",
    "subCategoryIds": [
      "kemasan-hdpe",
      "hdpe-kecil"
    ],
    "subCategoryLabel": "Kemasan HDPE · Kemasan HDPE Kecil",
    "material": "HDPE",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Botol HDPE 1 LT Olie Hitam diproduksi dari resin murni High Density Polyethylene (HDPE) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri kimia, cat dan pelapis. Botol ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Botol HDPE 1 LT Olie Hitam cocok digunakan untuk mengemas produk seperti oli, tinta, hingga bahan aditif cat. Warna hitam berfungsi untuk memblokir sinar UV sehingga isi di dalam kemasan terlindungi dengan maksimal. Botol ini dilengkapi dengan 2 jenis tutup yaitu tutup dalam ( plug ) dan tutup luar yang dirancang untuk memberikan perlindungan ganda dan memenuhi standar keamanan yang baik. Produk ini juga bisa diemboss atau disablon ( Screen Printing).",
    "image": "/images/produk-entitas/bioplast/108-botol-hdpe-1-lt-olie-hitam.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-hdpe/hdpe-kecil/"
  },
  {
    "id": "bio-109-botol-hdpe-m-1250-mlebar-nat",
    "name": "Botol HDPE M 1250 Mulut Lebar NAT",
    "category": "Industri, Kimia & Logistik",
    "parentCategoryId": "kemasan-hdpe",
    "subCategoryId": "hdpe-kecil",
    "subCategoryIds": [
      "kemasan-hdpe",
      "hdpe-kecil"
    ],
    "subCategoryLabel": "Kemasan HDPE · Kemasan HDPE Kecil",
    "material": "HDPE",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Botol HDPE M 1250 Mulut Lebar NAT diproduksi dari resin murni High Density Polyethylene (HDPE) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri pertanian, makanan dan minuman, kimia, hingga peternakan. Botol ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Botol HDPE M 1250 Mulut Lebar NAT cocok digunakan untuk mengemas produk seperti pupuk cair, pestisida, essens makanan, perisa makanan, pewarna makanan, susu, cairan pembersih, hingga obat-obatan hewan ternak. Botol ini dilengkapi dengan 2 jenis tutup yaitu tutup dalam ( plug ) dan tutup luar yang dirancang untuk memberikan perlindungan optimal terhadap isi di dalamnya dan memenuhi standar keamanan yang baik. Kemasan ini hadir dengan beberapa pilihan warna tutup yaitu merah, biru, hijau, dan putih. Apabila Anda membutuhkan botol ini dalam warna lain, terdapat Minimal Order Quantity (MOQ) yang harus dipenuhi. Produk ini juga bisa diemboss atau disablon ( Screen Printing).",
    "image": "/images/produk-entitas/bioplast/109-botol-hdpe-m-1250-mlebar-nat.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-hdpe/hdpe-kecil/"
  },
  {
    "id": "bio-110-botol-hdpe-m-1000-mulut-lebar-ps",
    "name": "Botol HDPE M 1000 Mulut Lebar PSS",
    "category": "Industri, Kimia & Logistik",
    "parentCategoryId": "kemasan-hdpe",
    "subCategoryId": "hdpe-kecil",
    "subCategoryIds": [
      "kemasan-hdpe",
      "hdpe-kecil"
    ],
    "subCategoryLabel": "Kemasan HDPE · Kemasan HDPE Kecil",
    "material": "HDPE",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Botol HDPE M 1000 Mulut Lebar PSS diproduksi dari resin murni High Density Polyethylene (HDPE) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri pertanian, makanan dan minuman, kimia, hingga peternakan. Botol ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Botol HDPE M 1000 Mulut Lebar PSS cocok digunakan untuk mengemas produk seperti pupuk cair, pestisida, essens makanan, perisa makanan, pewarna makanan, susu, cairan pembersih, hingga obat-obatan hewan ternak. Botol ini dilengkapi dengan 2 jenis tutup yaitu tutup dalam ( plug ) dan tutup luar yang dirancang untuk memberikan perlindungan optimal terhadap isi di dalamnya dan memenuhi standar keamanan yang baik. Kemasan ini hadir dengan beberapa pilihan warna tutup yaitu merah, biru, hijau, dan putih. Apabila Anda membutuhkan botol ini dalam warna lain, terdapat Minimal Order Quantity (MOQ) yang harus dipenuhi. Produk ini juga bisa diemboss atau disablon ( Screen Printing).",
    "image": "/images/produk-entitas/bioplast/110-botol-hdpe-m-1000-mulut-lebar-ps.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-hdpe/hdpe-kecil/"
  },
  {
    "id": "bio-111-botol-hdpe-m-1000-mulut-kecil-pss",
    "name": "Botol HDPE M 1000 Mulut Kecil PSS",
    "category": "Industri, Kimia & Logistik",
    "parentCategoryId": "kemasan-hdpe",
    "subCategoryId": "hdpe-kecil",
    "subCategoryIds": [
      "kemasan-hdpe",
      "hdpe-kecil"
    ],
    "subCategoryLabel": "Kemasan HDPE · Kemasan HDPE Kecil",
    "material": "HDPE",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Botol HDPE M 1000 Mulut Kecil PSS diproduksi dari resin murni High Density Polyethylene (HDPE) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri pertanian, makanan dan minuman, kimia, hingga peternakan. Botol ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Botol HDPE M 1000 Mulut Kecil PSS cocok digunakan untuk mengemas produk seperti pupuk cair, pestisida, zat aditif, essens makanan, perisa makanan, pewarna makanan, susu, cairan pembersih, hingga obat-obatan hewan ternak. Botol ini dilengkapi dengan 2 jenis tutup yaitu tutup dalam ( plug ) dan tutup luar yang dirancang untuk memberikan perlindungan optimal terhadap isi di dalamnya dan memenuhi standar keamanan yang baik. Kemasan ini hadir dengan beberapa pilihan warna tutup yaitu merah, biru, hijau, dan putih. Apabila Anda membutuhkan botol ini dalam warna lain, terdapat Minimal Order Quantity (MOQ) yang harus dipenuhi. Produk ini juga bisa diemboss atau disablon ( Screen Printing).",
    "image": "/images/produk-entitas/bioplast/111-botol-hdpe-m-1000-mulut-kecil-pss.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-hdpe/hdpe-kecil/"
  },
  {
    "id": "bio-112-botol-hdpe-m-500-pss",
    "name": "Botol HDPE M 500 PSS",
    "category": "Industri, Kimia & Logistik",
    "parentCategoryId": "kemasan-hdpe",
    "subCategoryId": "hdpe-kecil",
    "subCategoryIds": [
      "kemasan-hdpe",
      "hdpe-kecil"
    ],
    "subCategoryLabel": "Kemasan HDPE · Kemasan HDPE Kecil",
    "material": "HDPE",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Botol HDPE M 500 PSS diproduksi dari resin murni High Density Polyethylene (HDPE) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri pertanian, makanan dan minuman, kimia, hingga peternakan. Botol ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Botol HDPE M 500 PSS cocok digunakan untuk mengemas produk seperti pupuk cair, pestisida, essens makana, perisa makanan, pewarna makanan, zat aditif, hingga obat-obatan hewan ternak. Botol ini dilengkapi dengan 2 jenis tutup yaitu tutup dalam ( plug ) dan tutup luar yang dirancang untuk memberikan perlindungan optimal terhadap isi di dalamnya dan memenuhi standar keamanan yang baik. Kemasan ini hadir dengan beberapa pilihan warna tutup yaitu merah, biru, hijau, dan putih. Apabila Anda membutuhkan botol ini dalam warna lain, terdapat Minimal Order Quantity (MOQ) yang harus dipenuhi. Produk ini juga bisa diemboss atau disablon ( Screen Printing).",
    "image": "/images/produk-entitas/bioplast/112-botol-hdpe-m-500-pss.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-hdpe/hdpe-kecil/"
  },
  {
    "id": "bio-113-botol-hdpe-m-250-pss",
    "name": "Botol HDPE M 250 PSS",
    "category": "Industri, Kimia & Logistik",
    "parentCategoryId": "kemasan-hdpe",
    "subCategoryId": "hdpe-kecil",
    "subCategoryIds": [
      "kemasan-hdpe",
      "hdpe-kecil"
    ],
    "subCategoryLabel": "Kemasan HDPE · Kemasan HDPE Kecil",
    "material": "HDPE",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Botol HDPE M 250 PSS diproduksi dari resin murni High Density Polyethylene (HDPE) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri pertanian, makanan dan minuman, kimia, hingga peternakan. Botol ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Botol HDPE M 250 PSS cocok digunakan untuk mengemas produk seperti pupuk cair, pestisida, zat aditif, hingga obat-obatan hewan ternak. Botol ini dilengkapi dengan 2 jenis tutup yaitu tutup dalam ( plug ) dan tutup luar yang dirancang untuk memberikan perlindungan optimal terhadap isi di dalamnya dan memenuhi standar keamanan yang baik. Kemasan ini hadir dengan beberapa pilihan warna tutup yaitu merah, biru, hijau, dan putih. Apabila Anda membutuhkan botol ini dalam warna lain, terdapat Minimal Order Quantity (MOQ) yang harus dipenuhi. Produk ini juga bisa diemboss atau disablon ( Screen Printing).",
    "image": "/images/produk-entitas/bioplast/113-botol-hdpe-m-250-pss.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-hdpe/hdpe-kecil/"
  },
  {
    "id": "bio-114-botol-hdpe-m-100-pss",
    "name": "Botol HDPE M 100 PSS",
    "category": "Industri, Kimia & Logistik",
    "parentCategoryId": "kemasan-hdpe",
    "subCategoryId": "hdpe-kecil",
    "subCategoryIds": [
      "kemasan-hdpe",
      "hdpe-kecil"
    ],
    "subCategoryLabel": "Kemasan HDPE · Kemasan HDPE Kecil",
    "material": "HDPE",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Botol HDPE M 100 PSS diproduksi dari resin murni High Density Polyethylene (HDPE) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri pertanian, makanan dan minuman, kimia, hingga peternakan. Botol ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Botol HDPE M 100 PSS cocok digunakan untuk mengemas produk seperti esen makanan, perisa makanan, pewarna makanan, pupuk cair, pestisida, hingga obat-obatan hewan ternak. Botol ini dilengkapi dengan 2 jenis tutup yaitu tutup dalam ( plug ) dan tutup luar yang dirancang untuk memberikan perlindungan optimal terhadap isi di dalamnya dan memenuhi standar keamanan yang baik. Kemasan ini hadir dengan beberapa pilihan warna tutup yaitu merah, biru, hijau, dan putih. Apabila Anda membutuhkan botol ini dalam warna lain, terdapat Minimal Order Quantity (MOQ) yang harus dipenuhi. Produk ini juga bisa diemboss atau disablon ( Screen Printing).",
    "image": "/images/produk-entitas/bioplast/114-botol-hdpe-m-100-pss.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/kemasan-hdpe/hdpe-kecil/"
  },
  {
    "id": "bio-115-pail-pp-eco-20-lt-pk",
    "name": "Pail PP Eco 20 Liter PK",
    "category": "Industri, Kimia & Logistik",
    "parentCategoryId": "ember-kaleng-pp",
    "subCategoryId": "ember-besar",
    "subCategoryIds": [
      "ember-kaleng-pp",
      "ember-besar"
    ],
    "subCategoryLabel": "Ember & Kaleng PP · Ember & Kaleng PP Besar",
    "material": "PP",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Pail PP Eco 20 LT PK diproduksi dari resin murni Polypropylene (PP) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri konstruksi, cat dan pelapis, makanan dan minuman, kimia, peternakan, kosmetik dan CSR. Kemasan ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Pail PP Eco 20 LT PK cocok digunakan untuk mengemas produk seperti cat tembok, margarin, eskrim, bumbu makanan, selai, seafood, mortar, aspal cair, lem/perekat, tinta cetak, obat-obatan hewan ternak, bahkan proyek penyediaan tempat sampah lingkungan. Kemasan ini dilengkapi dengan tutup yang erat dan rapat untuk memberikan perlindungan optimal terhadap isi di dalamnya dan memenuhi standar keamanan yang baik. Apabila Anda membutuhkan kemasan ini dalam warna lain, terdapat Minimal Order Quantity (MOQ) yang harus dipenuhi. Produk ini juga dapat diemboss, disablon ( Screen Printing ), Heat Transfer Printing (HTL) atau In-Mould Labeling (IML).",
    "image": "/images/produk-entitas/bioplast/115-pail-pp-eco-20-lt-pk.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/ember-kaleng-pp/ember-besar/"
  },
  {
    "id": "bio-116-pail-pp-u-20-lt-kuning-pull-up",
    "name": "Pail PP U 20 Liter Kuning Pull Up",
    "category": "Industri, Kimia & Logistik",
    "parentCategoryId": "ember-kaleng-pp",
    "subCategoryId": "ember-besar",
    "subCategoryIds": [
      "ember-kaleng-pp",
      "ember-besar"
    ],
    "subCategoryLabel": "Ember & Kaleng PP · Ember & Kaleng PP Besar",
    "material": "PP",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Pail PP U 20 LT Kuning Pull Up diproduksi dari resin murni Polypropylene (PP) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri kimia. Kemasan ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Pail PP U 20 LT Kuning Pull Up cocok digunakan untuk mengemas produk seperti oli. Kemasan ini dilengkapi dengan tutup yang erat, rapat, dan bermodel Pull Up untuk memberikan perlindungan optimal terhadap isi di dalamnya yang memudahkan Anda untuk menuangkan cairan ke luar dari kemasan dalam jumlah sedikit demi sedikit. Apabila Anda membutuhkan kemasan ini dalam warna lain, terdapat Minimal Order Quantity (MOQ) yang harus dipenuhi. Produk ini juga dapat diemboss, disablon ( Screen Printing ), Heat Transfer Printing (HTL) atau In-Mould Labeling (IML).",
    "image": "/images/produk-entitas/bioplast/116-pail-pp-u-20-lt-kuning-pull-up.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/ember-kaleng-pp/ember-besar/"
  },
  {
    "id": "bio-117-pail-pp-u-20-lt-hitam-pull-up",
    "name": "Pail PP U 20 Liter Hitam Pull Up",
    "category": "Industri, Kimia & Logistik",
    "parentCategoryId": "ember-kaleng-pp",
    "subCategoryId": "ember-besar",
    "subCategoryIds": [
      "ember-kaleng-pp",
      "ember-besar"
    ],
    "subCategoryLabel": "Ember & Kaleng PP · Ember & Kaleng PP Besar",
    "material": "PP",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Pail PP U 20 LT Hitam Pull Up diproduksi dari resin murni Polypropylene (PP) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri kimia. Kemasan ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Pail PP U 20 LT Hitam Pull Up cocok digunakan untuk mengemas produk seperti oli. Kemasan ini dilengkapi dengan tutup yang erat, rapat, dan bermodel Pull Up untuk memberikan perlindungan optimal terhadap isi di dalamnya yang memudahkan Anda untuk menuangkan cairan ke luar dari kemasan dalam jumlah sedikit demi sedikit. Apabila Anda membutuhkan kemasan ini dalam warna lain, terdapat Minimal Order Quantity (MOQ) yang harus dipenuhi. Produk ini juga dapat diemboss, disablon ( Screen Printing ), Heat Transfer Printing (HTL) atau In-Mould Labeling (IML).",
    "image": "/images/produk-entitas/bioplast/117-pail-pp-u-20-lt-hitam-pull-up.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/ember-kaleng-pp/ember-besar/"
  },
  {
    "id": "bio-118-pail-pp-u-20-lt-biru-pull-up",
    "name": "Pail PP U 20 Liter Biru Pull Up",
    "category": "Industri, Kimia & Logistik",
    "parentCategoryId": "ember-kaleng-pp",
    "subCategoryId": "ember-besar",
    "subCategoryIds": [
      "ember-kaleng-pp",
      "ember-besar"
    ],
    "subCategoryLabel": "Ember & Kaleng PP · Ember & Kaleng PP Besar",
    "material": "PP",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Pail PP U 20 LT Biru Pull Up diproduksi dari resin murni Polypropylene (PP) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri kimia. Kemasan ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Pail PP U 20 LT Biru Pull Up cocok digunakan untuk mengemas produk seperti oli. Kemasan ini dilengkapi dengan tutup yang erat, rapat, dan bermodel Pull Up untuk memberikan perlindungan optimal terhadap isi di dalamnya yang memudahkan Anda untuk menuangkan cairan ke luar dari kemasan dalam jumlah sedikit demi sedikit. Apabila Anda membutuhkan kemasan ini dalam warna lain, terdapat Minimal Order Quantity (MOQ) yang harus dipenuhi. Produk ini juga dapat diemboss, disablon ( Screen Printing ), Heat Transfer Printing (HTL) atau In-Mould Labeling (IML).",
    "image": "/images/produk-entitas/bioplast/118-pail-pp-u-20-lt-biru-pull-up.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/ember-kaleng-pp/ember-besar/"
  },
  {
    "id": "bio-119-pail-pp-u-20-lt-pk-pull-up",
    "name": "Pail PP U 20 Liter PK Pull Up",
    "category": "Industri, Kimia & Logistik",
    "parentCategoryId": "ember-kaleng-pp",
    "subCategoryId": "ember-besar",
    "subCategoryIds": [
      "ember-kaleng-pp",
      "ember-besar"
    ],
    "subCategoryLabel": "Ember & Kaleng PP · Ember & Kaleng PP Besar",
    "material": "PP",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Pail PP U 20 LT PK Pull Up diproduksi dari resin murni Polypropylene (PP) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri kimia. Kemasan ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Pail PP U 20 LT PK Pull Up cocok digunakan untuk mengemas produk seperti oli. Kemasan ini dilengkapi dengan tutup yang erat, rapat, dan bermodel Pull Up untuk memberikan perlindungan optimal terhadap isi di dalamnya yang memudahkan Anda untuk menuangkan cairan ke luar dari kemasan dalam jumlah sedikit demi sedikit. Apabila Anda membutuhkan kemasan ini dalam warna lain, terdapat Minimal Order Quantity (MOQ) yang harus dipenuhi. Produk ini juga dapat diemboss, disablon ( Screen Printing ), Heat Transfer Printing (HTL) atau In-Mould Labeling (IML).",
    "image": "/images/produk-entitas/bioplast/119-pail-pp-u-20-lt-pk-pull-up.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/ember-kaleng-pp/ember-besar/"
  },
  {
    "id": "bio-120-pail-pp-u-20-lt-kuning",
    "name": "Pail PP U 20 Liter Kuning",
    "category": "Industri, Kimia & Logistik",
    "parentCategoryId": "ember-kaleng-pp",
    "subCategoryId": "ember-besar",
    "subCategoryIds": [
      "ember-kaleng-pp",
      "ember-besar"
    ],
    "subCategoryLabel": "Ember & Kaleng PP · Ember & Kaleng PP Besar",
    "material": "PP",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Pail PP U 20 LT Kuning diproduksi dari resin murni Polypropylene (PP) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri konstruksi, cat dan pelapis, makanan dan minuman, kimia, peternakan, kosmetik dan CSR. Kemasan ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Pail PP U 20 LT Kuning cocok digunakan untuk mengemas produk seperti cat tembok, margarin, eskrim, bumbu makanan, selai, seafood, mortar, aspal cair, lem/perekat, tinta cetak, obat-obatan hewan ternak, bahkan proyek penyediaan tempat sampah lingkungan. Kemasan ini dilengkapi dengan tutup yang erat dan rapat untuk memberikan perlindungan optimal terhadap isi di dalamnya dan memenuhi standar keamanan yang baik. Apabila Anda membutuhkan kemasan ini dalam warna lain, terdapat Minimal Order Quantity (MOQ) yang harus dipenuhi. Produk ini juga dapat diemboss, disablon ( Screen Printing), Heat Transfer Printing (HTL) atau In-Mould Labeling (IML).",
    "image": "/images/produk-entitas/bioplast/120-pail-pp-u-20-lt-kuning.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/ember-kaleng-pp/ember-besar/"
  },
  {
    "id": "bio-121-pail-pp-u-20-lt-abu-abu",
    "name": "Pail PP U 20 Liter Abu-abu",
    "category": "Industri, Kimia & Logistik",
    "parentCategoryId": "ember-kaleng-pp",
    "subCategoryId": "ember-besar",
    "subCategoryIds": [
      "ember-kaleng-pp",
      "ember-besar"
    ],
    "subCategoryLabel": "Ember & Kaleng PP · Ember & Kaleng PP Besar",
    "material": "PP",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Pail PP U 20 LT Abu-Abu diproduksi dari resin murni Polypropylene (PP) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri konstruksi, cat dan pelapis, makanan dan minuman, kimia, peternakan, kosmetik dan CSR. Kemasan ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Pail PP U 20 LT Abu-Abu cocok digunakan untuk mengemas produk seperti cat tembok, margarin, eskrim, bumbu makanan, selai, seafood, mortar, aspal cair, lem/perekat, tinta cetak, obat-obatan hewan ternak, bahkan proyek penyediaan tempat sampah lingkungan. Kemasan ini dilengkapi dengan tutup yang erat dan rapat untuk memberikan perlindungan optimal terhadap isi di dalamnya dan memenuhi standar keamanan yang baik. Apabila Anda membutuhkan kemasan ini dalam warna lain, terdapat Minimal Order Quantity (MOQ) yang harus dipenuhi. Produk ini juga dapat diemboss, disablon ( Screen Printing ), Heat Transfer Printing (HTL) atau In-Mould Labeling (IML).",
    "image": "/images/produk-entitas/bioplast/121-pail-pp-u-20-lt-abu-abu.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/ember-kaleng-pp/ember-besar/"
  },
  {
    "id": "bio-122-pail-pp-u-20-lt-hitam",
    "name": "Pail PP U 20 Liter Hitam",
    "category": "Industri, Kimia & Logistik",
    "parentCategoryId": "ember-kaleng-pp",
    "subCategoryId": "ember-besar",
    "subCategoryIds": [
      "ember-kaleng-pp",
      "ember-besar"
    ],
    "subCategoryLabel": "Ember & Kaleng PP · Ember & Kaleng PP Besar",
    "material": "PP",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Pail PP U 20 LT Hitam diproduksi dari resin murni Polypropylene (PP) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri konstruksi, cat dan pelapis, makanan dan minuman, kimia, peternakan, kosmetik dan CSR. Kemasan ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Pail PP U 20 LT Hitam cocok digunakan untuk mengemas produk seperti cat tembok, margarin, eskrim, bumbu makanan, selai, seafood, mortar, aspal cair, lem/perekat, tinta cetak, obat-obatan hewan ternak, bahkan proyek penyediaan tempat sampah lingkungan. Kemasan ini dilengkapi dengan tutup yang erat dan rapat untuk memberikan perlindungan optimal terhadap isi di dalamnya dan memenuhi standar keamanan yang baik. Apabila Anda membutuhkan kemasan ini dalam warna lain, terdapat Minimal Order Quantity (MOQ) yang harus dipenuhi. Produk ini juga dapat diemboss, disablon ( Screen Printing ), Heat Transfer Printing (HTL) atau In-Mould Labeling (IML).Pail PP U 20 LT Hitam cocok digunakan untuk mengemas produk seperti cat tembok, margarin, eskrim, bumbu makanan, selai, seafood, mortar, aspal cair, lem/perekat, tinta cetak, obat-obatan hewan ternak, bahkan proyek penyediaan tempat sampah lingkungan. Kemasan ini dilengkapi dengan tutup yang erat dan rapat untuk memberikan perlindungan optimal terhadap isi di dalamnya dan memenuhi standar keamanan yang baik. Apabila Anda membutuhkan kemasan ini dalam warna lain, terdapat Minimal Order Quantity (MOQ) yang harus dipenuhi. Produk ini juga dapat diemboss, disablon ( Screen Printing ), Heat Transfer Printing (HTL) atau In-Mould Labeling (IML).",
    "image": "/images/produk-entitas/bioplast/122-pail-pp-u-20-lt-hitam.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/ember-kaleng-pp/ember-besar/"
  },
  {
    "id": "bio-123-pail-pp-u-20-lt-biru",
    "name": "Pail PP U 20 Liter Biru",
    "category": "Industri, Kimia & Logistik",
    "parentCategoryId": "ember-kaleng-pp",
    "subCategoryId": "ember-besar",
    "subCategoryIds": [
      "ember-kaleng-pp",
      "ember-besar"
    ],
    "subCategoryLabel": "Ember & Kaleng PP · Ember & Kaleng PP Besar",
    "material": "PP",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Pail PP U 20 LT Biru diproduksi dari resin murni Polypropylene (PP) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri konstruksi, cat dan pelapis, makanan dan minuman, kimia, peternakan, kosmetik dan CSR. Kemasan ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Pail PP U 20 LT Biru cocok digunakan untuk mengemas produk seperti cat tembok, margarin, eskrim, bumbu makanan, selai, seafood, mortar, aspal cair, lem/perekat, tinta cetak, obat-obatan hewan ternak, bahkan proyek penyediaan tempat sampah lingkungan. Kemasan ini dilengkapi dengan tutup yang erat dan rapat untuk memberikan perlindungan optimal terhadap isi di dalamnya dan memenuhi standar keamanan yang baik. Apabila Anda membutuhkan kemasan ini dalam warna lain, terdapat Minimal Order Quantity (MOQ) yang harus dipenuhi. Produk ini juga dapat diemboss, disablon ( Screen Printing ), Heat Transfer Printing (HTL) atau In-Mould Labeling (IML).",
    "image": "/images/produk-entitas/bioplast/123-pail-pp-u-20-lt-biru.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/ember-kaleng-pp/ember-besar/"
  },
  {
    "id": "bio-124-pail-pp-u-20-lt-pk",
    "name": "Pail PP U 20 Liter PK",
    "category": "Industri, Kimia & Logistik",
    "parentCategoryId": "ember-kaleng-pp",
    "subCategoryId": "ember-besar",
    "subCategoryIds": [
      "ember-kaleng-pp",
      "ember-besar"
    ],
    "subCategoryLabel": "Ember & Kaleng PP · Ember & Kaleng PP Besar",
    "material": "PP",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Pail PP U 20 LT PK diproduksi dari resin murni Polypropylene (PP) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri konstruksi, cat dan pelapis, makanan dan minuman, kimia, peternakan, kosmetik dan CSR. Kemasan ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Pail PP U 20 LT PK cocok digunakan untuk mengemas produk seperti cat tembok, margarin, es krim, bumbu makanan, selai, seafood, mortar, aspal cair, lem/perekat, tinta cetak, obat-obatan hewan ternak, bahkan proyek penyediaan tempat sampah lingkungan. Kemasan ini dilengkapi dengan tutup yang erat dan rapat untuk memberikan perlindungan optimal terhadap isi di dalamnya dan memenuhi standar keamanan yang baik. Apabila Anda membutuhkan kemasan ini dalam warna lain, terdapat Minimal Order Quantity (MOQ) yang harus dipenuhi. Produk ini juga dapat diemboss, disablon ( Screen Printing ), Heat Transfer Printing (HTL) atau In-Mould Labeling (IML).",
    "image": "/images/produk-entitas/bioplast/124-pail-pp-u-20-lt-pk.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/ember-kaleng-pp/ember-besar/"
  },
  {
    "id": "bio-125-pail-pp-das-18-lt-pk",
    "name": "Pail PP DAS 18 Liter PK",
    "category": "Industri, Kimia & Logistik",
    "parentCategoryId": "ember-kaleng-pp",
    "subCategoryId": "ember-besar",
    "subCategoryIds": [
      "ember-kaleng-pp",
      "ember-besar"
    ],
    "subCategoryLabel": "Ember & Kaleng PP · Ember & Kaleng PP Besar",
    "material": "PP",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Pail PP DAS 18 LT PK diproduksi dari resin murni Polypropylene (PP) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri kimia, cat dan pelapis. Kemasan ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Pail PP DAS 18 LT PK cocok digunakan untuk mengemas produk seperti cat tembok, pelumas. Kemasan ini dilengkapi dengan tutup yang erat dan rapat untuk memberikan perlindungan optimal terhadap isi di dalamnya dan memenuhi standar keamanan yang baik. Apabila Anda membutuhkan kemasan ini dalam warna lain, terdapat Minimal Order Quantity (MOQ) yang harus dipenuhi. Produk ini juga dapat diemboss, disablon ( Screen Printing ), Heat Transfer Printing (HTL) atau In-Mould Labeling (IML).",
    "image": "/images/produk-entitas/bioplast/125-pail-pp-das-18-lt-pk.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/ember-kaleng-pp/ember-besar/"
  },
  {
    "id": "bio-126-pail-pp-eco-15-lt-pk",
    "name": "Pail PP Eco 15 Liter PK",
    "category": "Industri, Kimia & Logistik",
    "parentCategoryId": "ember-kaleng-pp",
    "subCategoryId": "ember-besar",
    "subCategoryIds": [
      "ember-kaleng-pp",
      "ember-besar"
    ],
    "subCategoryLabel": "Ember & Kaleng PP · Ember & Kaleng PP Besar",
    "material": "PP",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Pail PP Eco 15 LT PK diproduksi dari resin murni Polypropylene (PP) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri pertanian, cat dan pelapis. Kemasan ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Pail PP Eco 15 LT PK cocok digunakan untuk mengemas produk seperti cat tembok, bibit / benih tanaman. Kemasan ini dilengkapi dengan tutup yang erat dan rapat untuk memberikan perlindungan optimal terhadap isi di dalamnya dan memenuhi standar keamanan yang baik. Apabila Anda membutuhkan kemasan ini dalam warna lain, terdapat Minimal Order Quantity (MOQ) yang harus dipenuhi. Produk ini juga dapat diemboss, disablon ( Screen Printing ), Heat Transfer Printing (HTL) atau In-Mould Labeling (IML).",
    "image": "/images/produk-entitas/bioplast/126-pail-pp-eco-15-lt-pk.webp",
    "imageFit": "contain",
    "sourceUrl": "https://bioplast.co.id/product-category/ember-kaleng-pp/ember-besar/"
  },
  {
    "id": "bio-127-pail-pp-u-10-lt-kuning",
    "name": "Pail PP U 10 Liter Kuning",
    "category": "Industri, Kimia & Logistik",
    "parentCategoryId": "ember-kaleng-pp",
    "subCategoryId": "ember-besar",
    "subCategoryIds": [
      "ember-kaleng-pp",
      "ember-besar"
    ],
    "subCategoryLabel": "Ember & Kaleng PP · Ember & Kaleng PP Besar",
    "material": "PP",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Pail PP U 10 LT Kuning diproduksi dari resin murni Polypropylene (PP) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri makanan dan minuman, peternakan, konstruksi, pertanian, dan kosmetik. Kemasan ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Pail PP U 10 LT Kuning cocok digunakan untuk mengemas produk seperti margarin, shorteing, selai, eskrim, sealant, obat-obatan hewan ternak, makanan ikan, bibit / benih tanaman. Kemasan ini dilengkapi dengan tutup yang erat dan rapat untuk memberikan perlindungan optimal terhadap isi di dalamnya dan memenuhi standar keamanan yang baik. Apabila Anda membutuhkan kemasan ini dalam warna lain, terdapat Minimal Order Quantity (MOQ) yang harus dipenuhi. Produk ini juga dapat diemboss, disablon ( Screen Printing ), Heat Transfer Printing (HTL) atau In-Mould Labeling (IML).",
    "image": "/images/produk-entitas/bioplast/127-pail-pp-u-10-lt-kuning.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/ember-kaleng-pp/ember-besar/"
  },
  {
    "id": "bio-128-pail-pp-u-10-lt-pk",
    "name": "Pail PP U 10 Liter PK",
    "category": "Industri, Kimia & Logistik",
    "parentCategoryId": "ember-kaleng-pp",
    "subCategoryId": "ember-besar",
    "subCategoryIds": [
      "ember-kaleng-pp",
      "ember-besar"
    ],
    "subCategoryLabel": "Ember & Kaleng PP · Ember & Kaleng PP Besar",
    "material": "PP",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Pail PP U 10 LT PK diproduksi dari resin murni Polypropylene (PP) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri makanan dan minuman, peternakan, konstruksi, pertanian, dan kosmetik. Kemasan ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Pail PP U 10 LT PK cocok digunakan untuk mengemas produk seperti margarin, shorteing, selai, eskrim, sealant, obat-obatan hewan ternak, makanan ikan, bibit / benih tanaman. Kemasan ini dilengkapi dengan tutup yang erat dan rapat untuk memberikan perlindungan optimal terhadap isi di dalamnya dan memenuhi standar keamanan yang baik. Apabila Anda membutuhkan kemasan ini dalam warna lain, terdapat Minimal Order Quantity (MOQ) yang harus dipenuhi. Produk ini juga dapat diemboss, disablon ( Screen Printing ), Heat Transfer Printing (HTL) atau In-Mould Labeling (IML).",
    "image": "/images/produk-entitas/bioplast/128-pail-pp-u-10-lt-pk.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/ember-kaleng-pp/ember-besar/"
  },
  {
    "id": "bio-129-pail-pp-5-lt-putih-bl-no-seal",
    "name": "Pail PP 5 Liter Putih BL No Seal",
    "category": "Industri, Kimia & Logistik",
    "parentCategoryId": "ember-kaleng-pp",
    "subCategoryId": "ember-sedang",
    "subCategoryIds": [
      "ember-kaleng-pp",
      "ember-sedang"
    ],
    "subCategoryLabel": "Ember & Kaleng PP · Ember & Kaleng PP Sedang",
    "material": "PP",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Pail PP 5 LT Putih BL No Seal diproduksi dari resin murni Polypropylene (PP) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri makanan dan minuman. Kemasan ini sudah memenuhi standar keamanan pangan (Food Contact) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Pail PP 5 LT Putih BL No Seal cocok digunakan untuk mengemas produk seperti selai cokelat, protein shake, margarin, pengembang kue, cheese spread, whipped cream. Kemasan ini dilengkapi dengan tutup yang erat dan rapat untuk memberikan perlindungan optimal terhadap isi di dalamnya dan memenuhi standar keamanan yang baik. Pail ini memiliki fitur no seal yang dimaksud dengan tab yang dapat dipatahkan untuk membuka segel sehingga memudahkan proses pembukaan pail. Apabila Anda membutuhkan kemasan ini dalam warna lain, terdapat Minimal Order Quantity (MOQ) yang harus dipenuhi. Produk ini juga dapat diemboss, disablon ( Screen Printing ), Heat Transfer Printing (HTL) atau In-Mould Labeling (IML).",
    "image": "/images/produk-entitas/bioplast/129-pail-pp-5-lt-putih-bl-no-seal.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/ember-kaleng-pp/ember-sedang/"
  },
  {
    "id": "bio-130-pail-pp-u-4-lt-pk",
    "name": "Pail PP U 4 Liter PK",
    "category": "Industri, Kimia & Logistik",
    "parentCategoryId": "ember-kaleng-pp",
    "subCategoryId": "ember-sedang",
    "subCategoryIds": [
      "ember-kaleng-pp",
      "ember-sedang"
    ],
    "subCategoryLabel": "Ember & Kaleng PP · Ember & Kaleng PP Sedang",
    "material": "PP",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Pail PP U 4 LT PK diproduksi dari resin murni Polypropylene (PP) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri cat dan pelapis, makanan dan minuman, kimia, konstruksi, kosmetik. Kemasan ini sudah memenuhi standar keamanan pangan (Food Contact) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Pail PP U 4 LT PK cocok digunakan untuk mengemas produk seperti margarin, shorteing, selai, eskrim, cat tembok, lem/perekat, water proofing. Kemasan ini dilengkapi dengan tutup yang erat dan rapat untuk memberikan perlindungan optimal terhadap isi di dalamnya dan memenuhi standar keamanan yang baik. Apabila Anda membutuhkan kemasan ini dalam warna lain, terdapat Minimal Order Quantity (MOQ) yang harus dipenuhi. Produk ini juga dapat diemboss, disablon ( Screen Printing ), Heat Transfer Printing (HTL) atau In-Mould Labeling (IML).",
    "image": "/images/produk-entitas/bioplast/130-pail-pp-u-4-lt-pk.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/ember-kaleng-pp/ember-sedang/"
  },
  {
    "id": "bio-131-galon-pp-u-4-lt-pk",
    "name": "Galon PP U 4 Liter PK",
    "category": "Industri, Kimia & Logistik",
    "parentCategoryId": "ember-kaleng-pp",
    "subCategoryId": "ember-sedang",
    "subCategoryIds": [
      "ember-kaleng-pp",
      "ember-sedang"
    ],
    "subCategoryLabel": "Ember & Kaleng PP · Ember & Kaleng PP Sedang",
    "material": "PP",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Galon PP U 4 LT diproduksi dari resin murni Polypropylene (PP) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri cat dan pelapis, makanan dan minuman, kimia, konstruksi, kosmetik. Kemasan ini sudah memenuhi standar keamanan pangan (Food Contact) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Galon PP U 4 LT cocok digunakan untuk mengemas produk seperti margarin, shorteing, selai, eskrim, cat tembok, lem/perekat, water proofing. Kemasan ini dilengkapi dengan tutup yang erat dan rapat untuk memberikan perlindungan optimal terhadap isi di dalamnya dan memenuhi standar keamanan yang baik. Apabila Anda membutuhkan kemasan ini dalam warna lain, terdapat Minimal Order Quantity (MOQ) yang harus dipenuhi. Produk ini juga dapat diemboss, disablon (Screen Printing), Heat Transfer Printing (HTL) atau In-Mould Labeling (IML).",
    "image": "/images/produk-entitas/bioplast/131-galon-pp-u-4-lt-pk.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/ember-kaleng-pp/ember-sedang/"
  },
  {
    "id": "bio-132-galon-pp-eco-4-lt",
    "name": "Galon PP Eco 4 Liter",
    "category": "Industri, Kimia & Logistik",
    "parentCategoryId": "ember-kaleng-pp",
    "subCategoryId": "ember-sedang",
    "subCategoryIds": [
      "ember-kaleng-pp",
      "ember-sedang"
    ],
    "subCategoryLabel": "Ember & Kaleng PP · Ember & Kaleng PP Sedang",
    "material": "PP",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Galon PP Eco 4 LT diproduksi dari resin murni Polypropylene (PP) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri cat dan pelapis, makanan dan minuman, kimia, konstruksi, kosmetik. Kemasan ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Galon PP Eco 4 LT cocok digunakan untuk mengemas produk seperti margarin, shorteing, selai, eskrim, cat tembok, lem/perekat, water proofing. Kemasan ini dilengkapi dengan tutup yang erat dan rapat untuk memberikan perlindungan optimal terhadap isi di dalamnya dan memenuhi standar keamanan yang baik. Apabila Anda membutuhkan kemasan ini dalam warna lain, terdapat Minimal Order Quantity (MOQ) yang harus dipenuhi. Produk ini juga dapat diemboss, disablon ( Screen Printing ), Heat Transfer Printing (HTL) atau In-Mould Labeling (IML).",
    "image": "/images/produk-entitas/bioplast/132-galon-pp-eco-4-lt.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/ember-kaleng-pp/ember-sedang/"
  },
  {
    "id": "bio-133-galon-pp-u-25-lt-pk",
    "name": "Galon PP U 2,5 Liter PK",
    "category": "Industri, Kimia & Logistik",
    "parentCategoryId": "ember-kaleng-pp",
    "subCategoryId": "ember-sedang",
    "subCategoryIds": [
      "ember-kaleng-pp",
      "ember-sedang"
    ],
    "subCategoryLabel": "Ember & Kaleng PP · Ember & Kaleng PP Sedang",
    "material": "PP",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Pail PP U 1 LT PK diproduksi dari resin murni Polypropylene (PP) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri cat dan pelapis, makanan dan minuman, dan kimia. Kemasan ini sudah memenuhi standar keamanan pangan ( Food Contact ) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Galon PP U 2,5 LT PK cocok digunakan untuk mengemas produk seperti mentega, bumbu, dan cat tembok. Kemasan ini dilengkapi dengan tutup yang erat dan rapat untuk memberikan perlindungan optimal terhadap isi di dalamnya dan memenuhi standar keamanan yang baik. Apabila Anda membutuhkan kemasan ini dalam warna lain, terdapat Minimal Order Quantity (MOQ) yang harus dipenuhi. Produk ini juga dapat diemboss, disablon ( Screen Printing), Heat Transfer Printing (HTL) atau In-Mould Labeling (IML).",
    "image": "/images/produk-entitas/bioplast/133-galon-pp-u-25-lt-pk.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/ember-kaleng-pp/ember-sedang/"
  },
  {
    "id": "bio-134-pail-pp-u-1-lt-bening",
    "name": "Pail PP U 1 Liter Bening",
    "category": "Industri, Kimia & Logistik",
    "parentCategoryId": "ember-kaleng-pp",
    "subCategoryId": "ember-kecil",
    "subCategoryIds": [
      "ember-kaleng-pp",
      "ember-kecil"
    ],
    "subCategoryLabel": "Ember & Kaleng PP · Ember & Kaleng PP Kecil",
    "material": "PP",
    "entity": "PT Bioplast Unggul",
    "companyKey": "PT Bioplast Unggul",
    "description": "Pail PP U 1 LT Bening diproduksi dari resin murni Polypropylene (PP) berkualitas yang merupakan pilihan ideal untuk berbagai aplikasi pengemasan di industri cat dan pelapis, makanan dan minuman, dan kimia. Kemasan ini sudah memenuhi standar keamanan pangan (Food Contact) yang didukung oleh dokumen MSDS, FDA, dan Migrasi Test serta bersertifikasi Halal oleh MUI. Pail PP U 1 LT Bening cocok digunakan untuk mengemas produk seperti cat tembok, kurma, eskrim, yoghurt, jelly, gula kapas, selai, cokelat, cheese spread, dan lem/perekat. Pail bening ini terlihat bersih dan cantik, cocok untuk pelaku usaha yang ingin menunjukkan isi kemasannya. Kemasan ini juga dilengkapi dengan tutup yang erat dan rapat untuk memberikan perlindungan optimal terhadap isi di dalamnya dan memenuhi standar keamanan yang baik. Apabila Anda membutuhkan kemasan ini dalam warna lain, terdapat Minimal Order Quantity (MOQ) yang harus dipenuhi. Produk ini juga dapat diemboss, disablon ( Screen Printing ), Heat Transfer Printing (HTL) atau In-Mould Labeling (IML).",
    "image": "/images/produk-entitas/bioplast/134-pail-pp-u-1-lt-bening.webp",
    "imageFit": "cover",
    "sourceUrl": "https://bioplast.co.id/product-category/ember-kaleng-pp/ember-kecil/"
  }
];

export const BIOPLAST_PRODUCT_TRANSLATIONS: {
  en: Record<string, BioplastProductLocalization>;
  zh: Record<string, BioplastProductLocalization>;
} = {
  en: {
  "bio-001-jerigen-hdpe-1-lt-lebar-mb": {
    "name": "1 Liter HDPE MB Jerrycan",
    "description": "The 1 Liter HDPE MB Jerrycan is manufactured from high-quality pure High Density Polyethylene (HDPE) resin, which is the ideal choice for various packaging applications in the food and beverage, chemical, agricultural, and livestock industries. This packaging meets food safety (Food Contact) standards, as supported by MSDS, FDA, and Migration Test documents, and is Halal certified by MUI. 1 Liter HDPE MB Jerrycan cans are suitable for packaging products such as honey, syrup, liquid sugar, juice, food flavorings, coolant, liquid soap, hand sanitizer, and even veterinary medicines. These jerry cans come with two types of caps: an inner cap (plug) and an outer cap, designed to provide double protection and meet good safety standards. If you require jerry cans in other colors, there is a Minimum Order Quantity (MOQ) that must be met. This product can also be embossed or screen-printed.",
    "subCategoryLabel": "HDPE Containers · Small HDPE Bottles & Jerrycans"
  },
  "bio-002-pail-pp-dl-2-5-lt-pk": {
    "name": "Pail PP DL 2.5 Liter PK",
    "description": "The PP DL 2.5 LT PK pail is manufactured from high-quality pure polypropylene (PP) resin, making it an ideal choice for various packaging applications in the paint and coatings, food and beverage, chemical, construction, and cosmetics industries. This packaging meets food safety standards (Food Contact) supported by MSDS, FDA, and Migration Test documents and is Halal certified by MUI. The PP DL 2.5 LT PK pail is suitable for packaging products such as margarine, shortening, jam, ice cream, wall paint, glue/adhesive, and waterproofing. This packaging is equipped with a tight and secure lid to provide optimal protection for the contents and meet good safety standards. If you require this packaging in a different color, there is a Minimum Order Quantity (MOQ) that must be met. This product can also be embossed, screen printed, heat transfer printed (HTL), or in-mold labeled (IML).",
    "subCategoryLabel": "PP Buckets & Pails · Medium PP Pails & Pail Handle"
  },
  "bio-003-pail-pp-dl-10-lt-pk": {
    "name": "Pail PP DL 10 Liter PK",
    "description": "The PP DL 10 LT PK plastic pail is manufactured from high-quality pure Polypropylene (PP) resin, making it a durable and versatile container for various packaging applications. It is widely used in the paint and coatings industry, food and beverage packaging, chemical storage, construction materials, and cosmetics products. This food-grade packaging meets food safety (Food Contact) standards, as supported by MSDS, FDA, and Migration Test documents, and is Halal certified by MUI. The PP DL 10 LT PK plastic pail is suitable for packaging a wide range of products such as margarine, shortening, jam, ice cream, wall paint, glue and adhesives, and waterproofing materials. This packaging is designed with a tight and secure lid, providing optimal protection and ensuring product safety standards. For businesses that require customized packaging, this 10-liter plastic pail is available in different colors (variant) with a Minimum Order Quantity (MOQ). It can also be customized with company branding through embossing, screen printing, heat transfer labeling (HTL), or in-mold labeling (IML).",
    "subCategoryLabel": "PP Buckets & Pails · Medium PP Pails & Pail Handle"
  },
  "bio-004-galon-pet-19-lt": {
    "name": "PET 19 Liter Gallon",
    "description": "The PET 19 LT Gallon from Bioplast is manufactured using high-quality, pure PET plastic that meets food safety standards (Food Grade and BPA Free). This gallon is designed to meet the needs of drinking water storage across various sectors, including households, offices, and the bottled water industry. Available in two attractive color options — Transparent Blue and Clear — this gallon offers the perfect combination of strength, aesthetics, and safe consumption. The PET 19 LT Gallon features an ergonomic design that is lightweight yet durable, making it easy to handle during transportation, refilling, and storage. Weighing only 710 grams, it remains resistant to pressure and impact throughout distribution and daily use. Its transparent body allows users to easily monitor water levels, while the PET material ensures the water remains hygienic and uncontaminated. It is ideal for personal use at home, office water dispensers, water refill depots, and even large-scale industrial applications. Ideal applications include: Drinking water storage for households and offices Water dispensers in public spaces such as offices, hospitals, and schools Water refill depots (bottled water industry) Industrial manufacturing and water logistics operations With its optimal structural strength and lightweight efficiency, the Bioplast PET 19 LT Gallon is the smart solution for your drinking water needs.",
    "subCategoryLabel": "Other Products · 19L PET Water Gallon"
  },
  "bio-005-mesin-sealing-portable-non-rotating-": {
    "name": "Portable Non-Rotating Can Sealing Machine",
    "description": "The Portable Non-Rotating Can Sealing Machine from Bioplast is specifically designed for the fast and precise sealing of pop PET cans and PET cans. It is ideal for small to medium-scale production, offering stable performance and high sealing accuracy. With its portable design, durable construction, and easy operation, this machine provides an efficient sealing solution for various sizes of pop PET cans and PET cans. This machine delivers a sealing speed of 15–28 seals per minute, accommodating can heights between 50–170 mm and PET can diameters ranging from 50–84 mm. Powered by a 0.37 kW motor and operating on a standard 220V/50Hz voltage, it ensures optimal performance with low energy consumption. Its compact dimensions (250 x 430 x 610 mm) and relatively lightweight build (45 kg) make it highly flexible for different production environments. Ideal applications include: Sealing beverages in pop PET cans and PET cans Light beverage businesses, canned coffee, and health drink production Snack food businesses and SMEs requiring fast and accurate sealing solutions With its precise performance, robust durability, and user-friendly design, the Portable Non-Rotating Can Sealing Machine offers a reliable and efficient sealing solution for a wide range of business needs.",
    "subCategoryLabel": "Other Products · Can Sealing Machine"
  },
  "bio-006-toples-pet-300-cokelat": {
    "name": "Toples PET 300 Cokelat",
    "description": "The TOPLES PET 300 COKELAT jar is made of Polyethylene Terephthalate (PET) resin, making it an ideal choice for various packaging applications in the food, beverage, and cosmetic industries. This packaging complies with food safety standards (Food Contact) supported by documents such as MSDS, FDA, and Migration Test, and is Halal certified by MUI. TOPLES PET 300 COKELAT is suitable for packaging oats, cookies, desserts, nuts, granulated sugar, palm sugar, salt, kimchi, and chocolate candies. In addition to food packaging, this jar can also be used for packaging body scrubs, lotions, and other products. It comes with a lid designed to provide optimal protection for the contents inside. There are three types of lid options: PP plastic lids, clear PET lids, and aluminum lids. The available colors for each lid type are: PP plastic lids: Natural, Black, White, Red, Gold Clear PET lids: Clear, Brown, Blue, Green, Yellow, White Aluminum lids: Gold, Silver, Rose Gold If you want to highlight your product design or brand for exclusivity, we offer screen printing and embossing services on the packaging.",
    "subCategoryLabel": "PET Packaging · Food & Cookie PET Jars"
  },
  "bio-007-botol-pet-cosmo-500-ml-coklat-ttp-pu": {
    "name": "Botol PET Cosmo 500 ml Coklat Tutup Pump",
    "description": "The PET Cosmo 500 ml bottle is made of Polyethylene Terephthalate (PET) resin, making it an ideal choice for various packaging applications in the chemical and cosmetic industries. This bottle complies with food safety standards (Food Contact), supported by MSDS, FDA, and Migration Test, and is certified Halal by MUI. The PET Cosmo 500 ml bottle is suitable for packaging dishwashing liquid, hand sanitizer, body lotion, shampoo, body wash, and etc. This bottle comes with a cap designed to provide optimal protection for its contents. There are two types of cap options available: a drad cap and a pump cap. If you wish to highlight your product design or brand to maintain exclusivity, we offer screen printing and embossing services for the packaging.",
    "subCategoryLabel": "PET Packaging · PET Pump & Dispenser Bottles"
  },
  "bio-008-botol-pet-sanita-500-ml": {
    "name": "Botol PET Sanita 500 ml",
    "description": "The PET Sanita 500 ml bottle is made of Polyethylene Terephthalate (PET) resin, making it an ideal choice for various packaging applications in the chemical and cosmetic industries. This bottle complies with food safety standards (Food Contact), supported by MSDS, FDA, and Migration Test, and is certified Halal by MUI. The PET Sanita 500 ml bottle is suitable for packaging dishwashing liquid, hand sanitizer, body lotion, shampoo, body wash, and etc. This bottle comes with a cap designed to provide optimal protection for its contents. There are two types of cap options available: a drad cap and a pump cap. If you wish to highlight your product design or brand to maintain exclusivity, we offer screen printing and embossing services for the packaging.",
    "subCategoryLabel": "PET Packaging · PET Pump & Dispenser Bottles"
  },
  "bio-009-botol-pet-cosmo-300-ml-cokelat-ttp-p": {
    "name": "Botol PET Cosmo 300 ml Cokelat Tutup Pump",
    "description": "The PET Cosmo 300 ml bottle is made of Polyethylene Terephthalate (PET) resin, making it an ideal choice for various packaging applications in the chemical and cosmetic industries. This bottle complies with food safety standards (Food Contact), supported by MSDS, FDA, and Migration Test, and is certified Halal by MUI. The PET Cosmo 300 ml bottle is suitable for packaging dishwashing liquid, hand sanitizer, body lotion, shampoo, body wash, and etc. This bottle comes with a cap designed to provide optimal protection for its contents. There are two types of cap options available: a drad cap and a pump cap. If you wish to highlight your product design or brand to maintain exclusivity, we offer screen printing and embossing services for the packaging.",
    "subCategoryLabel": "PET Packaging · PET Pump & Dispenser Bottles"
  },
  "bio-010-kaleng-pp-u-750-putih": {
    "name": "Kaleng PP U 750 Putih",
    "description": "The KALENG PP U 750 PUTIH is made from pure Polypropylene (PP) resin, making it an ideal choice for various packaging applications in the paint and coatings, food and beverage, and chemical industries. This packaging complies with food safety standards (Food Contact) supported by MSDS documents, FDA, and Migration Test, and is Halal certified by MUI. The KALENG PP U 750 PUTIH is suitable for packing products such as wall paint, paint coatings, adhesives, and food flavoring powders. This packaging comes with a tight and secure lid to provide optimal protection for its contents and meets good safety standards. If you would like to obtain this packaging in other colors, there is a Minimum Order Quantity (MOQ) that must be fulfilled. This product can also be embossed, and the options for labelling are: Screen printing, Heat Transfer Printing (HTL), and In-Mould Labeling (IML).",
    "subCategoryLabel": "PP Buckets & Pails · Small PP Pails & Cans"
  },
  "bio-011-kaleng-pp-das-1-5-lt-pk": {
    "name": "Kaleng PP DAS 1.5 Liter PK",
    "description": "The KALENG PP DAS 1.5 LT PK is produced from pure Polypropylene (PP) resin, making it an ideal choice for various packaging applications in the paint and coating, food and beverage, and chemical industries. This packaging meets food safety standards (Food Contact) and is supported by MSDS documents, FDA approval, and Migration Tests, and is Halal certified by MUI. The KALENG PP DAS 1.5 LT PK is suitable for packing products such as wall paint, paint coatings, glue/adhesive, and food flavoring powders. This packaging comes with a tight and secure lid to provide optimal protection for its contents and meets good safety standards. If you would like to obtain this packaging in different colors, there is a Minimum Order Quantity (MOQ) that must be fulfilled. This product can also be embossed, and the options for labelling are: Screen printing, Heat Transfer Printing (HTL), and In-Mould Labeling (IML).",
    "subCategoryLabel": "PP Buckets & Pails · Small PP Pails & Cans"
  },
  "bio-012-kaleng-pp-u-1-lt-pk": {
    "name": "Kaleng PP U 1 Liter PK",
    "description": "The KALENG PP U 1 LT PK is produced from pure Polypropylene (PP) resin, making it an ideal choice for various packaging applications in the paint and coating, food and beverage, and chemical industries. This packaging meets food safety standards (Food Contact) and is supported by MSDS documents, FDA approval, and Migration Tests, and is Halal certified by MUI. The KALENG PP U 1 LT PK is suitable for packing products such as wall paint, paint coatings, glue/adhesive, and food flavoring powders. This packaging comes with a tight and secure lid to provide optimal protection for its contents and meets good safety standards. If you would like to obtain this packaging in different colors, there is a Minimum Order Quantity (MOQ) that must be fulfilled. This product can also be embossed, and the options for labelling are: Screen printing, Heat Transfer Printing (HTL), and In-Mould Labeling (IML).",
    "subCategoryLabel": "PP Buckets & Pails · Small PP Pails & Cans"
  },
  "bio-013-pail-pp-u-1-lt-pk": {
    "name": "Pail PP U 1 Liter PK",
    "description": "The PAIL PP U 1 LT PK is made from pure Polypropylene (PP) resin, making it an ideal choice for various packaging applications in the paint and coating, food and beverage, and chemical industries. This packaging meets food safety standards (Food Contact) and is supported by MSDS documents, FDA approval, and Migration Tests, and is Halal certified by MUI. The PAIL PP U 1 LT PK is suitable for packing products such as wall paint, dates, ice cream, yogurt, jelly, cotton candy, jam, chocolate, cheese spread, and glue/adhesive. This packaging comes with a tight and secure lid to provide optimal protection for its contents and meets good safety standards. If you would like to obtain this packaging in different colors, there is a Minimum Order Quantity (MOQ) that must be fulfilled. This product can also be embossed, and the options for labelling are: Screen printing, Heat Transfer Printing (HTL), and In-Mould Labeling (IML).",
    "subCategoryLabel": "PP Buckets & Pails · Small PP Pails & Cans"
  },
  "bio-014-jerigen-hdpe-mc-25-lt-biru": {
    "name": "Jerigen HDPE MC 25 Liter Biru",
    "description": "JERIGEN HDPE MC 25 LT BIRU is made of High-Density Polyethylene (HDPE) resin, making it an ideal choice for various packaging applications in the food and beverage, chemical, livestock, and agricultural industries. This packaging meets food safety standards (Food Contact), supported by documents such as MSDS, FDA, and Migration Test, and is Halal certified by MUI. JERIGEN HDPE MC 25 LT BIRU is suitable for packing products such as sauces, soy sauce, cooking oil, food flavoring, liquid sugar, thinner, coolant, water treatment, fragrance, and veterinary medicines. This jerrycan comes with two types of caps: an inner cap (plug) and an outer cap, designed to provide double protection and meet good safety standards. If you need the jerrycan in different colors, there is a Minimum Order Quantity (MOQ) that must be fulfilled. This product can also be embossed or screen printed.",
    "subCategoryLabel": "HDPE Containers · Large HDPE Chemical Jerrycans (16,5 – 32,5 L)"
  },
  "bio-015-krat-hdpe-type-6215": {
    "name": "HDPE Industrial Crate TYPE 6215",
    "description": "HDPE TYPE 6215 crate is manufactured from high-quality pure High Density Polyethylene (HDPE) resin, making it an ideal choice for various applications in the food and beverage industry, agriculture, livestock, plantations, logistics, and supermarkets. This crate meets food safety standards (Food Contact) and is supported by documents such as MSDS, FDA, and Migration Test documents, and is certified Halal by MUI. HDPE TYPE 6215 crate is made from HDPE material, known for its strength and durability in various environmental conditions. It is suitable for storing products such as bread in bakeries, fresh meat, processed chicken, vegetables from farms, and items in the supermarkets. This crate can also be used for storage and shipping packages in logistics and shipping companies.",
    "subCategoryLabel": "Other Products · HDPE Industrial Crates"
  },
  "bio-016-krat-hdpe-type-6225": {
    "name": "HDPE Industrial Crate TYPE 6225",
    "description": "HDPE TYPE 6225 crate is manufactured from high-quality pure High-Density Polyethylene (HDPE) resin, making it an ideal choice for various applications in the food and beverage industry, agriculture, livestock, plantations, logistics, and supermarkets. This crate meets food safety standards (Food Contact) and is supported by documents such as MSDS, FDA, and Migration Test documents, and is certified Halal by MUI. HDPE TYPE 6225 crate is made from HDPE material, known for its strength and durability in various environmental conditions. It is suitable for storing products such as bread in bakeries, fresh meat, processed chicken, vegetables from farms, and items in the supermarkets. This crate can also be used for storage and shipping packages in logistics and shipping companies.",
    "subCategoryLabel": "Other Products · HDPE Industrial Crates"
  },
  "bio-017-krat-hdpe-type-6232": {
    "name": "HDPE Industrial Crate TYPE 6232",
    "description": "HDPE TYPE 6232 crate is manufactured from High-Density Polyethylene (HDPE) resin, making it an ideal choice for various applications in the food and beverage industry, agriculture, livestock, plantations, logistics, shipping, and supermarkets. This crate meets food safety standards (Food Contact) and is supported by documents such as MSDS, FDA, and Migration Test documents, and is certified Halal by MUI. HDPE TYPE 6232 crate is made from HDPE material, known for its strength and durability in various environmental conditions. It is suitable for storing products such as bread in bakeries, fresh meat, processed chicken, vegetables from farms, and items in the supermarkets. This crate can also be used for storage and shipping packages in logistics and shipping companies.",
    "subCategoryLabel": "Other Products · HDPE Industrial Crates"
  },
  "bio-018-krat-hdpe-type-6238": {
    "name": "HDPE Industrial Crate TYPE 6238",
    "description": "HDPE TYPE 6238 crate is manufactured from High-Density Polyethylene (HDPE) resin, making it an ideal choice for various applications in the food and beverage industry, agriculture, livestock, plantations, logistics, shipping, and supermarkets. This crate meets food safety standards (Food Contact) and is supported by documents such as MSDS, FDA, and Migration Test documents, and is certified Halal by MUI. HDPE TYPE 6238 crate is manufactured from high-quality pure High-Density Polyethylene (HDPE) resin, making it an ideal choice for various applications in the food and beverage industry, agriculture, livestock, plantations, logistics, and supermarkets. This crate meets food safety standards (Food Contact) and is supported by documents such as MSDS, FDA, and Migration Test documents, and is certified Halal by MUI.",
    "subCategoryLabel": "Other Products · HDPE Industrial Crates"
  },
  "bio-019-wadah-makanan": {
    "name": "Food Container (3 Compartments)",
    "description": "Food containers, commonly referred to as Thinwall, are manufactured from Polypropylene (PP) resin, making them an ideal choice for packaging applications in the food and beverage industry. This packaging meets food safety standards (Food Contact) and is supported by documents such as MSDS, FDA, and Migration Test documents, and is certified Halal by MUI. Food containers are suitable for packaging food products and are commonly used by individuals or catering services, whether for home-based, corporate, commercial, or intercity transport catering. This product is specifically designed to withstand both hot and cold storage temperatures. This container can be stored in a refrigerator (chiller) and heated using a microwave.",
    "subCategoryLabel": "Other Products · Food Containers"
  },
  "bio-020-kra-pp-kecil-orange": {
    "name": "Small PP Chicken Crate - Orange",
    "description": "Small Orange Chicken Crate is manufactured using Polypropylene Copolymer (PP) resin, making it an ideal choice for the livestock industry, especially for chickens or poultry. This crate meets food safety standards (Food Contact) and is supported by documents such as MSDS, FDA, and Migration Test, and is certified Halal by MUI. Small Orange Chicken Crate is suitable for poultry storage needs during transportation or transfer from farms to slaughterhouses. This crate, made from Polypropylene Copolymer (PP) resin, is specially designed to be durable in various environmental conditions.",
    "subCategoryLabel": "Other Products · PP Chicken Transport Crates"
  },
  "bio-021-kra-pp-besar-orange": {
    "name": "Large PP Chicken Crate - Orange",
    "description": "Large Orange Chicken Crate is manufactured using Polypropylene Copolymer (PP) resin, making it an ideal choice for the livestock industry, especially for chickens or poultry. This crate meets food safety standards (Food Contact) and is supported by documents such as MSDS, FDA, and Migration Test, and is certified Halal by MUI. Large Orange Chicken Crate is suitable for poultry storage needs during transportation or transfer from farms to slaughterhouses. This crate, made from Polypropylene Copolymer (PP) resin, is specially designed to be durable in various environmental conditions.",
    "subCategoryLabel": "Other Products · PP Chicken Transport Crates"
  },
  "bio-022-kra-pp-besar-hitam": {
    "name": "Large PP Chicken Crate - Black",
    "description": "Large Black Chicken Crate is manufactured using Polypropylene Copolymer (PP) resin, making it an ideal choice for the livestock industry, especially for chickens or poultry. This crate meets food safety standards (Food Contact) and is supported by documents such as MSDS, FDA, and Migration Test, and is certified Halal by MUI. Large Black Chicken Crate is suitable for poultry storage needs during transportation or transfer from farms to slaughterhouses. This crate, made from Polypropylene Copolymer (PP) resin, is specially designed to be durable in various environmental conditions.",
    "subCategoryLabel": "Other Products · PP Chicken Transport Crates"
  },
  "bio-023-pet-can-round": {
    "name": "PET CAN Round",
    "description": "The PET Can Round 350 ml is produced from high-quality pure Polyethylene Terephthalate (PET) resin, making it an ideal choice for various packaging applications in the food and beverage industry. This can meets food safety standards (Food Contact) and is supported by MSDS, FDA, and Migration Test documents, in addition to being Halal certified by MUI. The PET Can Round 350 ml is suitable for packaging nuts, sambal, desserts, seasonings, and cookies. This can is equipped with a double-layer lid made of aluminum and LLDPE plastic, designed to provide optimal protection for its contents. If you wish to highlight your product design or brand to maintain exclusivity, we offer screen printing and embossing services for the packaging.",
    "subCategoryLabel": "PET Packaging · Transparent PET Cans"
  },
  "bio-024-pet-can-75-x-50-mm-45-bening": {
    "name": "PET Can 75 X 50 mm (45) Bening",
    "description": "The PET Can 75 x 50 mm is manufactured from high-quality pure Polyethylene Terephthalate (PET) resin, making it an ideal choice for various packaging applications in the food and beverage industry. This can meets food safety standards (Food Contact) and is supported by MSDS, FDA, and Migration Test documents, as well as being Halal certified by MUI. The PET Can 75 x 50 mm is suitable for packaging nuts, sambal, desserts, spices, and cookies. This can is equipped with a double-layer lid made from aluminum and LLDPE plastic, designed to provide optimal protection for its contents. If you want to highlight your product design or brand to maintain exclusivity, we offer screen printing and embossing services on the packaging as options to choose from.",
    "subCategoryLabel": "PET Packaging · Transparent PET Cans"
  },
  "bio-025-pet-can-84-x-135-mm-45-bening": {
    "name": "PET Can 84 X 135 mm (45) Bening",
    "description": "The PET Can 84 x 135 is manufactured from high-quality pure Polyethylene Terephthalate (PET) resin, making it an ideal choice for various packaging applications in the food and beverage industry. This can meets food safety standards (Food Contact) and is supported by MSDS, FDA, and Migration Test documents, as well as being Halal certified by MUI. The PET Can 84 x 135 is suitable for packaging nuts, sambal, desserts, spices, and cookies. This can is equipped with a double-layer lid made from aluminum and LLDPE plastic, designed to provide optimal protection for its contents. If you want to highlight your product design or brand to maintain exclusivity, we offer screen printing and embossing services on the packaging as options to choose from.",
    "subCategoryLabel": "PET Packaging · Transparent PET Cans"
  },
  "bio-026-pet-can-84-x-120-mm-45-bening": {
    "name": "PET Can 84 X 120 mm (45) Bening",
    "description": "The PET Can 84 x 120 is manufactured from high-quality pure Polyethylene Terephthalate (PET) resin, making it an ideal choice for various packaging applications in the food and beverage industry. This can meets food safety standards (Food Contact) and is supported by MSDS, FDA, and Migration Test documents, as well as being Halal certified by MUI. The PET Can 84 x 120 is suitable for packaging nuts, sambal, desserts, spices, and cookies. This can is equipped with a double-layer lid made from aluminum and LLDPE plastic, designed to provide optimal protection for its contents. If you want to highlight your product design or brand to maintain exclusivity, we offer screen printing and embossing services on the packaging as options to choose from.",
    "subCategoryLabel": "PET Packaging · Transparent PET Cans"
  },
  "bio-027-pet-can-84-x-60-mm-27-bening": {
    "name": "PET Can 84 X 60 mm (27) Bening",
    "description": "PET Can 84 x 60 is produced from high-quality pure Polyethylene Terephthalate (PET) resin, making it an ideal choice for various packaging applications in the food and beverage industry. This can meets food safety standards (Food Contact) supported by MSDS, FDA documentation, and Migration Test, and is certified Halal by MUI. PET Can 84 x 60 is suitable for packaging nuts, sambal, desserts, seasonings, and cookies. This can is equipped with two layers of lids made from aluminum and LLDPE plastic, designed to provide optimal protection for its contents. If you want to highlight the product design or brand to maintain exclusivity, we offer screen printing and embossing services for the packaging.",
    "subCategoryLabel": "PET Packaging · Transparent PET Cans"
  },
  "bio-028-pop-can-pet-650-ml-bening": {
    "name": "Pop Can PET 650 ml Bening",
    "description": "The Pop Can PET 650 ml is manufactured from high-quality pure Polyethylene Terephthalate (PET) resin, making it an ideal choice for various packaging applications in the food and beverage industry. This PET can meets food safety standards (Food Contact) and is supported by MSDS, FDA, and Migration Test documents, as well as being Halal certified by MUI. The Pop Can 650 PET ml is suitable for packaging products such as juice, coffee, tea, Thai tea, matcha, boba drinks, and more. This PET can is equipped with an aluminum lid, designed to provide optimal protection for its contents. If you want to highlight your product design or brand to maintain exclusivity, we offer screen printing and embossing services on the packaging as options to choose from.",
    "subCategoryLabel": "PET Packaging · PET Pop Cans (250–650 ml)"
  },
  "bio-029-pop-can-pet-350-ml-bening": {
    "name": "Pop Can PET 350 ml Bening",
    "description": "The Pop Can PET 350 ml is manufactured from high-quality pure Polyethylene Terephthalate (PET) resin, making it an ideal choice for various packaging applications in the food and beverage industry. This PET can meets food safety standards (Food Contact) and is supported by MSDS, FDA, and Migration Test documents, as well as being Halal certified by MUI. The Pop Can PET 350 ml is suitable for packaging products such as juice, coffee, tea, Thai tea, matcha, boba drinks, and more. This PET can is equipped with an aluminum lid, designed to provide optimal protection for its contents. If you want to highlight your product design or brand to maintain exclusivity, we offer screen printing and embossing services on the packaging as available options.",
    "subCategoryLabel": "PET Packaging · PET Pop Cans (250–650 ml)"
  },
  "bio-030-pop-can-pet-250-ml-bening": {
    "name": "Pop Can PET 250 ml Bening",
    "description": "The Pop Can PET 250 ml is manufactured from high-quality pure Polyethylene Terephthalate (PET) resin, making it an ideal choice for various packaging applications in the food and beverage industry. This PET can meets food safety standards (Food Contact) and is supported by MSDS, FDA, and Migration Test documents, as well as being Halal certified by MUI. The Pop Can PET 250 ml is suitable for packaging products such as juice, coffee, tea, Thai tea, matcha, boba drinks, and more. This PET can is equipped with an aluminum lid, designed to provide optimal protection for its contents. If you want to highlight your product design or brand to maintain exclusivity, we offer screen printing and embossing services on the packaging as options to choose from.",
    "subCategoryLabel": "PET Packaging · PET Pop Cans (250–650 ml)"
  },
  "bio-031-toples-pet-tbg-1000": {
    "name": "Toples PET TBG 1000",
    "description": "PET TBG 1000 jar is made of Polyethylene Terephthalate (PET) resin, making it an ideal choice for various packaging applications in the food, beverage, and cosmetic industries. This packaging meets food safety standards, supported by documents such as MSDS, FDA, and Migration Test, and is certified Halal by MUI. PET TBG 1000 jars are suitable for packaging oats, cookies, dates, desserts, nuts, jelly candies, granulated sugar, palm sugar, salt, sausages, kimchi, and chocolates. In addition to food packaging, these jars can also be used for packaging body scrubs, lotions, and other products. Each jar comes with a lid designed to provide optimal protection for the contents inside. There are three types of lid options available: PP plastic lids, clear PET lids, and aluminum lids. The colors available for each lid type are: PP plastic lids: Natural, Black, White, Red, Gold Clear PET lids: Clear, Brown, Blue, Green, Yellow, White Aluminum lids: Gold, Silver, Rose Gold If you wish to highlight your product design or brand for exclusivity, we offer screen printing and embossing services for the packaging.",
    "subCategoryLabel": "PET Packaging · Food & Cookie PET Jars"
  },
  "bio-032-toples-pet-tbg-800": {
    "name": "Toples PET TBG 800",
    "description": "The PET TBG 800 jar is made of Polyethylene Terephthalate (PET) resin, making it an ideal choice for various packaging applications in the food, beverage, and cosmetic industries. This packaging meets food safety standards, supported by documents such as MSDS, FDA, and Migration Test, and is certified Halal by MUI. The PET TBG 800 jar is suitable for packaging a variety of items such as oats, cookies, dates, desserts, nuts, jelly candies, granulated sugar, palm sugar, salt, sausages, kimchi, and chocolate candies. In addition to food packaging, this jar can also be used for packaging scrubs, body lotions, and other products. It comes with a lid designed to provide optimal protection for its contents. There are three types of lid options: PP plastic lids, clear PET lids, and aluminum lids. The available colors for each lid type are: PP plastic lids: Natural, Black, White, Red, Gold Clear PET lids: Clear, Brown, Blue, Green, Yellow, White Aluminum lids: Gold, Silver, Rose Gold If you want to highlight your product design or brand to maintain exclusivity, we offer screen printing and embossing services for the packaging.",
    "subCategoryLabel": "PET Packaging · Food & Cookie PET Jars"
  },
  "bio-033-toples-pet-tbg-600": {
    "name": "Toples PET TBG 600",
    "description": "The PET TBG 600 jar is produced from Polyethylene Terephthalate (PET) resin, making it an ideal choice for various packaging applications in the food, beverage, and cosmetic industries. This packaging meets food safety standards (Food Contact) supported by MSDS, FDA documentation, and Migration Test, and is Halal certified by MUI. PET TBG 600 jars are suitable for packaging oats, cookies, dates, desserts, nuts, jelly candies, granulated sugar, brown sugar, salt, sausages, kimchi, and chocolate candies. In addition to food packaging, these jars can also be used for packaging scrubs, body lotions, and other products. Each jar is equipped with a lid designed to provide optimal protection for the contents inside. There are three types of lid options available: PP plastic lids, clear PET lids, and aluminum lids. The available colors for each lid type are: PP plastic lids: Natural, Black, White, Red, Gold Clear PET lids: Clear, Brown, Blue, Green, Yellow, White Aluminum lids: Gold, Silver, Rose Gold If you want to highlight your product design or brand to maintain exclusivity, we offer screen printing and embossing services for the packaging.",
    "subCategoryLabel": "PET Packaging · Food & Cookie PET Jars"
  },
  "bio-034-toples-pet-tbg-600-eco": {
    "name": "TOPLES PET TBG 600 Eco",
    "description": "PET TBG 600 ECO jars are made of Polyethylene Terephthalate (PET) resin, making them an ideal choice for various packaging applications in the food, beverage, and cosmetics industries. This packaging meets food safety standards (Food Contact) supported by documents such as MSDS, FDA certifications, and Migration Tests, and is Halal certified by MUI. The PET TBG 600 ECO jar is ideal for packing oats, cookies, dates, desserts, nuts, jelly candies, granulated sugar, palm sugar, salt, sausages, kimchi, and chocolates. In addition to food packaging, this jar can also be used for packaging scrubs, body lotions, and other products. It comes with a lid designed to provide optimal protection for its contents. There are three types of lid options available: PP plastic lids, clear PET lids, and aluminum lids. The available colors for each lid are: PP Plastic Lid: Natural, Black, White, Red, Gold Clear PET Lid: Clear, Brown, Blue, Green, Yellow, White Aluminum Lid: Gold, Silver, Rose Gold If you want to highlight your product or brand design to maintain exclusivity, we offer screen printing and embossing services on the packaging.",
    "subCategoryLabel": "PET Packaging · Food & Cookie PET Jars"
  },
  "bio-035-toples-pet-tbg-500": {
    "name": "Toples PET TBG 500",
    "description": "PET TBG 500 jars are made of Polyethylene Terephthalate (PET) resin, making them an ideal choice for various packaging applications in the food, beverage, and cosmetics industries. This packaging meets food safety standards (Food Contact) supported by documents such as MSDS, FDA certifications, and Migration Tests, and is Halal certified by MUI. The PET TBG 500 jar is ideal for packaging oats, cookies, dates, desserts, nuts, jelly candies, granulated sugar, palm sugar, salt, sausages, kimchi, and chocolates. In addition to food packaging, this jar can also be used for packaging scrubs, body lotions, and other products. It comes with a lid designed to provide optimal protection for its contents. There are three types of lid options available: PP plastic lids, clear PET lids, and aluminum lids. The available colors for each lid are: PP Plastic Lid: Natural, Black, White, Red, Gold Clear PET Lid: Clear, Brown, Blue, Green, Yellow, White Aluminum Lid: Gold, Silver, Rose Gold If you want to highlight your product or brand design to maintain exclusivity, we offer screen printing and embossing services on the packaging.",
    "subCategoryLabel": "PET Packaging · Food & Cookie PET Jars"
  },
  "bio-036-toples-pet-tbg-400": {
    "name": "Toples PET TBG 400",
    "description": "The PET TBG 400 jar is manufactured from Polyethylene Terephthalate (PET) resin, making it an ideal choice for various packaging applications in the food and beverage industry, as well as cosmetics. This packaging meets food safety standards (Food Contact) and is supported by MSDS, FDA, and Migration Test, in addition to being Halal certified by MUI. The PET TBG 400 jar is suitable for packaging oats, cookies, dates, desserts, nuts, jelly candies, granulated sugar, palm sugar, salt, sausages, kimchi, and chocolate candies. In addition to food packaging, this jar can also be used for packaging scrubs, body lotions, and other products. The jar is equipped with a lid designed to provide optimal protection for its contents. There are three types of lid options: PP plastic lid, clear PET lid, and aluminum lid. The available colors for each lid type are: PP Plastic Lid : Natural, Black, White, Red, Gold Clear PET Lid : Clear, Brown, Blue, Green, Yellow, White Aluminum Lid : Gold, Silver, Rose Gold If you want to highlight your product design or brand to maintain exclusivity, we offer screen printing and embossing services on the packaging.",
    "subCategoryLabel": "PET Packaging · Food & Cookie PET Jars"
  },
  "bio-037-toples-pet-tbg-300": {
    "name": "Toples PET TBG 300",
    "description": "The PET TBG 300 jar is made of Polyethylene Terephthalate (PET) resin, making it an ideal choice for various packaging applications in the food, beverage, and cosmetic industries. This packaging complies with food safety standards (Food Contact) supported by documents such as MSDS, FDA, and Migration Test, and is Halal certified by MUI. PET TBG 300 jar is suitable for packaging oats, cookies, dates, desserts, nuts, jelly candy, granulated sugar, palm sugar, salt, sausages, kimchi, and chocolate candies. In addition to food packaging, this jar can also be used for packaging body scrubs, lotions, and other products. It comes with a lid designed to provide optimal protection for the contents inside. There are three types of lid options: PP plastic lids, clear PET lids, and aluminum lids. The available colors for each lid type are: PP plastic lids: Natural, Black, White, Red, Gold Clear PET lids: Clear, Brown, Blue, Green, Yellow, White Aluminum lids: Gold, Silver, Rose Gold If you want to highlight your product design or brand for exclusivity, we offer screen printing and embossing services on the packaging.",
    "subCategoryLabel": "PET Packaging · Food & Cookie PET Jars"
  },
  "bio-038-toples-pet-selai-mini": {
    "name": "Toples PET Selai Mini",
    "description": "Mini Jam Jar is made from high-quality pure Polyethylene Terephthalate (PET) resin, making it an ideal choice for various packaging applications in the food, beverage, and chemical industries. This packaging meets food safety standards (Food Contact), supported by MSDS, FDA, and Migration Test documents, and is certified Halal by MUI. Mini Jam Jar is suitable for packaging kitchen spices, sambal, candies, pickles, and jams. Besides being used for food packaging, this jar can also be used for packaging chemical liquids, glitter paint, and more. The jar comes with two types of lids, an inner lid and an outer lid, designed to provide optimal protection for the contents and meet good safety standards. This packaging is available with several lid color options: black, red, gold, green, and white. If you want to highlight your product design or brand to maintain exclusivity, we offer screen printing and embossing services on the packaging.",
    "subCategoryLabel": "PET Packaging · Spice & Condiment PET Jars"
  },
  "bio-039-toples-pet-300-ml-sp-big-round-benin": {
    "name": "Toples PET 300 ml Sp-big Round Bening",
    "description": "The PET 300 ML SP-Big Round jar is made from Polyethylene Terephthalate (PET) resin, making it an ideal choice for various packaging applications in the food, beverage, and chemical industries. This packaging complies with food safety standards (Food Contact), supported by MSDS, FDA, and Migration Test, and is Halal certified by MUI. The PET 300 ML SP-Big Round jar is suitable for packaging various items such as kitchen spices, sambal, candies, pickles, and jams. In addition to food packaging, this jar can also be used for chemical liquids, glitter paints, and more. It features two types of lids: an inner lid and an outer lid, designed to provide optimal protection for its contents while meeting safety standards. This packaging is available with several lid color options, including black, red, gold, green, and white. If you want to highlight your product design or brand for exclusivity, we offer screen printing and embossing services on the packaging.",
    "subCategoryLabel": "PET Packaging · Spice & Condiment PET Jars"
  },
  "bio-040-toples-pet-200-ml-sp-square": {
    "name": "Toples PET 200 ml Sp-square",
    "description": "The PET 200 ML SP-Square jar is made from Polyethylene Terephthalate (PET) resin, making it an ideal choice for various packaging applications in the food, beverage, and chemical industries. This packaging complies with food safety standards (Food Contact), supported by MSDS, FDA, and Migration Test, and is Halal certified by MUI. The PET 200 ML SP-Square jar is suitable for packaging various items such as kitchen spices, sambal, candies, pickles, and jams. In addition to food packaging, this jar can also be used for chemical liquids, glitter paints, and more. It features two types of lids: an inner lid and an outer lid, designed to provide optimal protection for its contents while meeting safety standards. This packaging is available with several lid color options, including black, red, gold, green, and white. If you want to highlight your product design or brand for exclusivity, we offer screen printing and embossing services on the packaging.",
    "subCategoryLabel": "PET Packaging · Spice & Condiment PET Jars"
  },
  "bio-041-toples-pet-200-ml-sp-round": {
    "name": "Toples PET 200 ml Sp-round",
    "description": "PET 200 ML SP-Round jars are produced from Polyethylene Terephthalate (PET) resin, making them ideal choice for various packaging applications in the food, beverage, and chemical industries. This packaging meets food safety standards (Food Contact), supported by documents such as MSDS, FDA, and Migration Test, and is Halal certified by MUI. The PET 200 ML SP-Round jar is suitable for packaging various items such as kitchen spices, sambal, candies, pickles, and jams. In addition to food packaging, this jar can also be used for packaging chemical liquids, glitter paint, and more. It comes with two types of lids: an inner lid and an outer lid, designed to provide optimal protection for the contents inside while meeting good safety standards. This packaging is available in several lid color options, including black, red, gold, green, and white. If you want to highlight your product design or brand to maintain exclusivity, we offer screen printing and embossing services for the packaging.",
    "subCategoryLabel": "PET Packaging · Spice & Condiment PET Jars"
  },
  "bio-042-toples-pet-160-ml-sp-long": {
    "name": "Toples PET 160 ml Sp-long",
    "description": "The PET 160 ML SP-Long jar is made of Polyethylene Terephthalate (PET) resin, making it an ideal choice for various packaging applications in the food, beverage, and chemical industries. This packaging meets food safety standards (Food Contact), supported by documents such as MSDS, FDA certifications, and Migration Tests, and is Halal certified by MUI. The PET 160 ML SP-Long jar is suitable for packaging various items such as kitchen spices, sambal, candies, pickles, and jams. In addition to food packaging, this jar can also be used for chemical liquids, glitter paint, and more. It features two types of lids, an inner lid and an outer lid, designed to provide optimal protection for the contents inside and meet good safety standards. This packaging comes with several lid color options: black, red, gold, green, and white. If you want to highlight your product or brand design to maintain exclusivity, we offer screen printing and embossing services on the packaging.",
    "subCategoryLabel": "PET Packaging · Spice & Condiment PET Jars"
  },
  "bio-043-botol-pet-mg-900-ml-round-bio": {
    "name": "Botol PET MG 900 ml Round Bio",
    "description": "The PET MG 900 ML Round Bio bottle is an ideal choice for packaging liquid products in a sufficiently large volume of 900 ml. This bottle features an ergonomic round shape that facilitates use and placement in various contexts. The PET material used is generally environmentally friendly and meets Food Contact standards such as MSDS, FDA, Halal, and Migration Tests, making it safe for direct contact with food and beverages. The advantages of the PET MG 900 ML Round Bio bottle lie not only in its large capacity but also in its simple and functional design. This bottle is suitable for various types of liquid products, such as beverages, syrups, lightweight chemicals, and other products that require safe, reliable packaging that meets environmental demands. With a combination of safety, functionality, and environmental sustainability, this bottle is an excellent choice for the modern packaging industry.",
    "subCategoryLabel": "PET Packaging · PET Beverage & Cooking Oil Bottles"
  },
  "bio-044-botol-pet-mg-square-800-ml-bio": {
    "name": "Botol PET MG Square 800 ml Bio",
    "description": "The PET MG Square 800 ml Bio bottle is produced from high-quality pure Polyethylene Terephthalate (PET) resin, making it an ideal choice for various packaging applications in the food and beverage industry. This bottle meets food safety standards (Food Contact) supported by documents such as MSDS, FDA, and Migration Tests, and it is Halal certified by MUI. The PET MG Square 800 ml Bio bottle is suitable for packaging palm oil, coconut oil, olive oil, corn oil, and various other types of liquids. This bottle is equipped with a cap designed to provide optimal protection for its contents. There are various color options for the bottle caps, including white, black, yellow, green, blue, and red. If you want to highlight the product design or brand to maintain exclusivity, we offer embossing services on the packaging.",
    "subCategoryLabel": "PET Packaging · PET Beverage & Cooking Oil Bottles"
  },
  "bio-045-botol-pet-mg-square-1-lt-bening": {
    "name": "Botol PET MG Square 1 Liter Bening",
    "description": "The PET MG Square 1 L bottle is made of Polyethylene Terephthalate (PET) resin, making it an ideal choice for various packaging applications in the food and beverage industry. This bottle meets food safety standards (Food Contact) supported by MSDS, FDA, and Migration Testing, and it is Halal certified by MUI. The PET MG Square 30LN 1 L bottle is suitable for packaging palm oil, coconut oil, olive oil, corn oil, and various other types of liquids. This bottle is equipped with a cap designed to provide optimal protection for its contents. There are various color options for the bottle caps, including white, black, yellow, green, blue, and red. If you want to highlight the product design or brand to maintain exclusivity, we offer embossing services on the packaging.",
    "subCategoryLabel": "PET Packaging · PET Beverage & Cooking Oil Bottles"
  },
  "bio-046-botol-pet-mg-square-900-ml-bening": {
    "name": "Botol PET MG Square 900 ml Bening",
    "description": "The PET MG 900 ML Round Bio bottle is produced from high-quality pure Polyethylene Terephthalate (PET) resin, making it an ideal choice for various packaging applications in the food and beverage industry. This bottle meets food safety standards (Food Contact) supported by documents such as MSDS, FDA, and Migration Tests, and it is Halal certified by MUI. The PET MG 900 ML Round Bio bottle is suitable for packaging palm oil, coconut oil, olive oil, corn oil, and various other types of liquids. This bottle is equipped with a cap designed to provide optimal protection for its contents. There are various color options for the bottle caps, including white, black, yellow, green, blue, and red. If you want to highlight the product design or brand to maintain exclusivity, we offer embossing services on the packaging.",
    "subCategoryLabel": "PET Packaging · PET Beverage & Cooking Oil Bottles"
  },
  "bio-047-botol-pet-mg-square-700-ml-bening": {
    "name": "Botol PET MG Square 700 ml Bening",
    "description": "The 700 ml PET MG Square bottle is made of Polyethylene Terephthalate (PET) resin, making it an ideal choice for various packaging applications in the food and beverage industry. This bottle meets food safety standards (Food Contact) supported by MSDS, FDA, and Migration Testing, and it is Halal certified by MUI. The PET MG Square 700 ml bottle is suitable for packaging palm oil, coconut oil, olive oil, corn oil, and various other liquids. This bottle features a lid designed to provide optimal protection for its contents. There are various lid color options available, including white, black, yellow, green, blue, and red. If you want to highlight your product design or brand to maintain exclusivity, we offer embossing services for the packaging.",
    "subCategoryLabel": "PET Packaging · PET Beverage & Cooking Oil Bottles"
  },
  "bio-048-botol-pet-mg-rokto-30ln-1-lt-bening": {
    "name": "Botol PET MG ROKTO 30LN 1 Liter Bening",
    "description": "The PET MG Rokto 30LN 1 L bottle is made of Polyethylene Terephthalate (PET) resin, making it an ideal choice for various packaging applications in the food and beverage industry. This bottle meets food safety standards (Food Contact) supported by MSDS, FDA, and Migration Testing, and it is Halal certified by MUI. The 1 L PET MG Rokto 30LN bottle is suitable for packaging palm oil, coconut oil, olive oil, corn oil, and various other liquids. This bottle is equipped with a cap designed to provide optimal protection for the contents inside. There are various cap color options available, including white, black, yellow, green, blue, and red. If you wish to highlight your product design or brand for exclusivity, we offer embossing services on the packaging.",
    "subCategoryLabel": "PET Packaging · PET Beverage & Cooking Oil Bottles"
  },
  "bio-049-botol-pet-mg-rr30ln-1-lt-bening-bula": {
    "name": "Botol PET MG RR30LN 1 Liter Bening (bulat)",
    "description": "The PET MG RR30LN 1 L bottle is produced from Polyethylene Terephthalate (PET) resin, making it an ideal choice for various packaging applications in the food and beverage industry. This bottle meets food safety standards (Food Contact) supported by MSDS, FDA, and Migration Testing, and it is Halal certified by MUI. The PET MG RR30LN 1 L bottle is suitable for packaging various liquids such as palm oil, coconut oil, olive oil, corn oil, and more. This bottle is equipped with a lid designed to provide optimal protection for the contents inside. It is available in a variety of lid colors, including white, black, yellow, green, blue, and red. If you wish to highlight your product's design or branding for exclusivity, we offer embossing services for the packaging.",
    "subCategoryLabel": "PET Packaging · PET Beverage & Cooking Oil Bottles"
  },
  "bio-050-botol-pet-syrup-1-lt-bening": {
    "name": "Botol PET Syrup 1 Liter Bening",
    "description": "The PET Syrup Bio 1 L bottle is made of Polyethylene Terephthalate (PET) resin, making it an ideal choice for various packaging applications in the food and beverage industry. This bottle meets food safety standards (Food Contact) supported by MSDS, FDA, and Migration Testing, and it is Halal certified by MUI. The PET Syrup Bio 1 L bottle is suitable for packaging syrup, liquid sugar, palm sugar, and other types of liquids. This bottle is equipped with a cap designed to provide optimal protection for its contents. There are two color options for the bottle caps: white and black. You can also use a pump cap for this syrup bottle. If you want to highlight the product design or brand to maintain exclusivity, we offer screen printing and embossing services on the packaging.",
    "subCategoryLabel": "PET Packaging · PET Beverage & Cooking Oil Bottles"
  },
  "bio-051-botol-pet-syrup-750-ml-bening": {
    "name": "Botol PET Syrup 750 ml Bening",
    "description": "The PET Syrup Bio 750 ml bottle is made of Polyethylene Terephthalate (PET) resin, making it an ideal choice for various packaging applications in the food and beverage industry. This bottle meets food safety standards (Food Contact) supported by MSDS, FDA, and Migration Testing, and it is Halal certified by MUI. The PET Syrup Bio 750 ml bottle is suitable for packaging syrup, liquid sugar, palm sugar, and other types of liquids. This bottle is equipped with a cap designed to provide optimal protection for its contents. There are two color options for the bottle caps: white and black. You can also use a pump cap for this syrup bottle. If you want to highlight the product design or brand to maintain exclusivity, we offer screen printing and embossing services on the packaging.",
    "subCategoryLabel": "PET Packaging · PET Beverage & Cooking Oil Bottles"
  },
  "bio-052-botol-pet-syrup-700-ml-bening": {
    "name": "Botol PET Syrup 700 ml Bening",
    "description": "The PET Syrup 700 ml bottle is made of Polyethylene Terephthalate (PET) resin, making it an ideal choice for various packaging applications in the food and beverage industry. This bottle meets food safety standards (Food Contact) supported by MSDS, FDA, and Migration Testing, and it is Halal certified by MUI. The PET Syrup 700 ml bottle is suitable for packaging syrup, liquid sugar, palm sugar, and other types of liquids. This bottle is equipped with a cap designed to provide optimal protection for its contents. There are two color options for the bottle caps: white and black. You can also use a pump cap for this syrup bottle. If you want to highlight the product design or brand to maintain exclusivity, we offer screen printing and embossing services on the packaging.",
    "subCategoryLabel": "PET Packaging · PET Beverage & Cooking Oil Bottles"
  },
  "bio-053-botol-pet-bv38-500-ml-bening": {
    "name": "Botol PET BV38 500 ml Bening",
    "description": "The PET BV38 500 ml bottle is made of Polyethylene Terephthalate (PET) resin, making it an ideal choice for various packaging applications in the food and beverage industry. This bottle meets food safety standards (Food Contact) supported by MSDS, FDA, and Migration Testing, and it is Halal certified by MUI. The PET BV38 500 ml bottle is suitable for packaging products such as juice, coffee, honey, syrup, sauces, nuts, fried onions, nut milk, oats, palm sugar, coconut water, Thai tea, matcha, herbal drinks, and more. This bottle is equipped with a cap designed to provide optimal protection for its contents. There are various color options for the bottle caps, including white, black, green, red, magenta, and orange. If you want to highlight the product design or brand to maintain exclusivity, we offer screen printing and embossing services on the packaging.",
    "subCategoryLabel": "PET Packaging · PET Beverage & Cooking Oil Bottles"
  },
  "bio-054-botol-pet-juice-square-1-lt-bening": {
    "name": "Botol PET Juice Square 1 Liter Bening",
    "description": "The PET Juice Square 1 L bottle is made of Polyethylene Terephthalate (PET) resin, making it an ideal choice for various packaging applications in the food and beverage industry. This bottle meets food safety standards (Food Contact) supported by MSDS, FDA, and Migration Testing, and it is Halal certified by MUI. The PET Juice Square 1 L bottle is suitable for packaging products such as juice, coffee, honey, syrup, sauces, nuts, fried onions, nut milk, oats, palm sugar, coconut water, Thai tea, matcha, herbal drinks, and more. This bottle is equipped with a cap designed to provide optimal protection for its contents. There are various color options for the bottle caps, including white, black, green, red, magenta, and orange. If you want to highlight the product design or brand to maintain exclusivity, we offer screen printing and embossing services on the packaging.",
    "subCategoryLabel": "PET Packaging · PET Beverage & Cooking Oil Bottles"
  },
  "bio-055-botol-pet-juice-1-lt-bening": {
    "name": "Botol PET Juice 1 Liter Bening",
    "description": "The PET Juice 1 L bottle is made of Polyethylene Terephthalate (PET) resin, making it an ideal choice for various packaging applications in the food and beverage industry. This bottle meets food safety standards (Food Contact) supported by MSDS, FDA, and Migration Testing, and it is Halal certified by MUI. The PET Juice 1 L bottle is suitable for packaging products such as juice, coffee, honey, syrup, sauces, nuts, fried onions, nut milk, oats, palm sugar, coconut water, Thai tea, matcha, herbal drinks, and more. This bottle is equipped with a cap designed to provide optimal protection for its contents. There are various color options for the bottle caps, including white, black, green, red, magenta, and orange. If you want to highlight the product design or brand to maintain exclusivity, we offer screen printing and embossing services on the packaging.",
    "subCategoryLabel": "PET Packaging · PET Beverage & Cooking Oil Bottles"
  },
  "bio-056-botol-pet-sql-500-ml-bening": {
    "name": "Botol PET SQL 500 ml Bening",
    "description": "The PET SQL 500 ml bottle is made of Polyethylene Terephthalate (PET) resin, making it an ideal choice for various packaging applications in the food and beverage industry. This bottle meets food safety standards (Food Contact) supported by MSDS, FDA, and Migration Testing, and it is Halal certified by MUI. The PET SQL 500 ml bottle is suitable for packaging products such as juice, coffee, honey, syrup, sauces, nuts, fried onions, nut milk, oats, palm sugar, coconut water, Thai tea, matcha, herbal drinks, and more. This bottle is equipped with a cap designed to provide optimal protection for its contents. There are various color options for the bottle caps, including white, black, green, red, magenta, and orange. If you want to highlight the product design or brand to maintain exclusivity, we offer screen printing and embossing services on the packaging.",
    "subCategoryLabel": "PET Packaging · PET Beverage & Cooking Oil Bottles"
  },
  "bio-057-botol-pet-juice-square-500-ml-bening": {
    "name": "Botol PET Juice Square 500 ml Bening",
    "description": "The PET Juice Square 500 ml bottle is made of Polyethylene Terephthalate (PET) resin, making it an ideal choice for various packaging applications in the food and beverage industry. This bottle meets food safety standards (Food Contact) supported by MSDS, FDA, and Migration Testing, and it is Halal certified by MUI. The PET Juice Square 500 ml bottle is suitable for packaging products such as juice, coffee, honey, syrup, sauces, nuts, fried onions, nut milk, oats, palm sugar, coconut water, Thai tea, matcha, herbal drinks, and more. This bottle is equipped with a cap designed to provide optimal protection for its contents. There are various color options for the bottle caps, including white, black, green, red, magenta, and orange. If you want to highlight the product design or brand to maintain exclusivity, we offer screen printing and embossing services on the packaging.",
    "subCategoryLabel": "PET Packaging · PET Beverage & Cooking Oil Bottles"
  },
  "bio-058-botol-pet-juice-500-ml-bening": {
    "name": "Botol PET Juice 500 ml Bening",
    "description": "The PET Juice 500 ml bottle is made of Polyethylene Terephthalate (PET) resin, making it an ideal choice for various packaging applications in the food and beverage industry. This bottle meets food safety standards (Food Contact) supported by MSDS, FDA, and Migration Testing, and it is Halal certified by MUI. The PET Juice 500 ml bottle is suitable for packaging products such as juice, coffee, honey, syrup, sauces, nuts, fried onions, nut milk, oats, palm sugar, coconut water, Thai tea, matcha, herbal drinks, and more. This bottle is equipped with a cap designed to provide optimal protection for its contents. There are various color options for the bottle caps, including white, black, green, red, magenta, and orange. If you want to highlight the product design or brand to maintain exclusivity, we offer screen printing and embossing services on the packaging.",
    "subCategoryLabel": "PET Packaging · PET Beverage & Cooking Oil Bottles"
  },
  "bio-059-botol-pet-fresh-350-ml-bening": {
    "name": "Botol PET Fresh 350 ml Bening",
    "description": "The PET Fresh 350 ml bottle is made ofPolyethylene Terephthalate (PET) resin, making it an ideal choice for various packaging applications in the food and beverage industry. This bottle meets food safety standards (Food Contact) supported by MSDS, FDA, and Migration Testing, and it is Halal certified by MUI. The PET Fresh 350 ml bottle is suitable for packaging products such as juice, coffee, honey, syrup, sauces, nuts, fried onions, nut milk, oats, palm sugar, coconut water, Thai tea, matcha, herbal drinks, and more. This bottle is equipped with a cap designed to provide optimal protection for its contents. There are various color options for the bottle caps, including white, black, green, red, magenta, and orange. If you want to highlight the product design or brand to maintain exclusivity, we offer screen printing and embossing services on the packaging.",
    "subCategoryLabel": "PET Packaging · PET Beverage & Cooking Oil Bottles"
  },
  "bio-060-botol-pet-bv38-350-ml-bening": {
    "name": "Botol PET BV38 350 ml Bening",
    "description": "The PET BV38 350 ml bottle is made of Polyethylene Terephthalate (PET) resin, making it an ideal choice for various packaging applications in the food and beverage industry. This bottle meets food safety standards (Food Contact) supported by MSDS, FDA, and Migration Testing, and it is Halal certified by MUI. The PET BV38 350 ml bottle is suitable for packaging products such as juice, coffee, honey, syrup, sauces, nuts, fried onions, nut milk, oats, palm sugar, coconut water, Thai tea, matcha, herbal drinks, and more. This bottle is equipped with a cap designed to provide optimal protection for its contents. There are various color options for the bottle caps, including white, black, green, red, magenta, and orange. If you want to highlight the product design or brand to maintain exclusivity, we offer screen printing and embossing services on the packaging.",
    "subCategoryLabel": "PET Packaging · PET Beverage & Cooking Oil Bottles"
  },
  "bio-061-botol-pet-ssq-250-ml-bening": {
    "name": "Botol PET SSQ 250 ml Bening",
    "description": "The 250 ml PET SSQ bottle is made of Polyethylene Terephthalate (PET) resin, making it an ideal choice for various packaging applications in the food and beverage industry. This bottle complies with food safety standards (Food Contact) and is supported by MSDS, FDA, and Migration Test, and is Halal certified by MUI. The 250 ml PET SSQ bottle is suitable for packaging products such as juice, coffee, honey, syrup, sauces, nuts, fried shallots, nut milk, oats, palm sugar, coconut water, Thai tea, matcha, herbal drinks, and more. This bottle comes with a cap designed to provide optimal protection for its contents. There are various color options for the bottle cap, including white, black, green, red, magenta, and orange. If you want to highlight your product design or brand for exclusivity, we offer printing (screen printing) services and embossing options on the packaging.",
    "subCategoryLabel": "PET Packaging · PET Beverage & Cooking Oil Bottles"
  },
  "bio-062-botol-pet-shaker-250-ml-bening": {
    "name": "Botol PET Shaker 250 ml Bening",
    "description": "The PET Shaker 250 ml bottle is made of Polyethylene Terephthalate (PET) resin, making it an ideal choice for various packaging applications in the food and beverage industry. This bottle meets food safety standards (Food Contact) supported by MSDS, FDA, and Migration Testing, and it is Halal certified by MUI. The PET Shaker 250 ml bottle is suitable for packaging products such as juice, coffee, honey, syrup, sauces, nuts, fried onions, nut milk, oats, palm sugar, coconut water, Thai tea, matcha, herbal drinks, and more. This bottle is equipped with a cap designed to provide optimal protection for its contents. There are various color options for the bottle caps, including white, black, green, red, magenta, and orange. If you want to highlight the product design or brand to maintain exclusivity, we offer screen printing and embossing services on the packaging.",
    "subCategoryLabel": "PET Packaging · PET Beverage & Cooking Oil Bottles"
  },
  "bio-063-botol-pet-rnd-250-ml-bening": {
    "name": "Botol PET RND 250 ml Bening",
    "description": "The 250 ml PET RND bottle is produced from Polyethylene Terephthalate (PET) resin, making it an ideal choice for various packaging applications in the food and beverage industry. This bottle meets food safety standards (Food Contact) supported by MSDS, FDA, and Migration Tests, and it is Halal certified by MUI. The PET RND 250 ml bottle is suitable for packaging products such as juice, coffee, honey, syrup, sauces, peanuts, fried onions, nut milk, oats, palm sugar, coconut water, Thai tea, matcha, herbal drinks, and more. This bottle is equipped with a cap designed to provide optimal protection for its contents. There are various color options for the bottle caps, including white, black, green, red, magenta, and orange. If you want to highlight your product design or brand to maintain exclusivity, we offer screen printing services and embossing options on the packaging.",
    "subCategoryLabel": "PET Packaging · PET Beverage & Cooking Oil Bottles"
  },
  "bio-064-botol-pet-juice-square-250-ml-bening": {
    "name": "Botol PET Juice Square 250 ml Bening",
    "description": "The 250 ml Square PET Juice Bottle is made of Polyethylene Terephthalate (PET) resin, making it an ideal choice for various packaging applications in the food and beverage industry. This bottle meets food safety standards (Food Contact) supported by MSDS, FDA, and Migration Test documents, and is Halal certified by MUI. The PET Juice Square 250 ml bottle is suitable for packaging products such as juice, coffee, honey, syrup, sauces, nuts, fried onions, nut milk, oats, palm sugar, coconut water, Thai tea, matcha, herbal drinks, and more. This bottle is equipped with a cap designed to provide optimal protection for the contents inside. There are various color options for the bottle caps, including white, black, green, red, magenta, and orange. If you want to highlight your product design or brand to maintain exclusivity, we offer screen printing and embossing services for the packaging.",
    "subCategoryLabel": "PET Packaging · PET Beverage & Cooking Oil Bottles"
  },
  "bio-065-botol-pet-juice-250-ml-bening": {
    "name": "Botol PET Juice 250 ml Bening",
    "description": "The 250 ml PET Juice bottle is made of Polyethylene Terephthalate (PET) resin, making it an ideal choice for various packaging applications in the food and beverage industry. This bottle meets food safety standards (Food Contact) supported by MSDS, FDA, and Migration Test documents and is Halal certified by MUI. The 250 ml PET Juice bottle is suitable for packaging products such as juice, coffee, honey, syrup, sauces, nuts, fried shallots, soy milk, oats, palm sugar, coconut water, Thai tea, matcha, herbal drinks, and more. This bottle comes with a cap designed to provide optimal protection for the contents inside. There are various cap color options available, including white, black, green, red, magenta, and orange. If you wish to highlight your product design or brand for exclusivity, we offer screen printing services and embossing options on the packaging.",
    "subCategoryLabel": "PET Packaging · PET Beverage & Cooking Oil Bottles"
  },
  "bio-066-botol-pet-diamond-250-ml-bening": {
    "name": "Botol PET Diamond 250 ml Bening",
    "description": "The 250 ml PET Diamond bottle is made of Polyethylene Terephthalate (PET) resin, making it an ideal choice for various packaging applications in the food and beverage industry. This bottle meets food safety standards (Food Contact), supported by MSDS, FDA documentation, and Migration Test, and is Halal certified by MUI. The 250 ml PET Diamond bottle is suitable for packaging products such as juice, coffee, honey, syrup, sauce, nuts, fried shallots, nut milk, oats, palm sugar, coconut water, Thai tea, matcha, herbal drinks, and more. This bottle comes with a cap designed to provide optimal protection for its contents. There are various color options for the bottle caps, including white, black, green, red, magenta, and orange. If you want to highlight your product design or brand for exclusivity, we offer screen printing and embossing services for the packaging.",
    "subCategoryLabel": "PET Packaging · PET Beverage & Cooking Oil Bottles"
  },
  "bio-067-botol-pet-yg-200-ml-bening": {
    "name": "Botol PET YG 200 ml Bening",
    "description": "The 200 ml PET YG bottle is made of Polyethylene Terephthalate (PET) resin, making it an ideal choice for various packaging applications in the food and beverage industry. This bottle complies with food safety standards (Food Contact) supported by MSDS, FDA, and Migration Test documentation, and is Halal certified by MUI. The PET YG 200 ml bottle is suitable for packaging products such as juice, coffee, honey, syrup, sauces, nuts, fried shallots, soy milk, oats, palm sugar, coconut water, Thai tea, matcha, herbal drinks, and more. This bottle is equipped with a cap designed to provide optimal protection for its contents. There are various color options available for the bottle caps, including white, black, green, red, magenta, and orange. If you want to highlight your product design or brand for exclusivity, we offer screen printing and embossing services for the packaging.",
    "subCategoryLabel": "PET Packaging · PET Beverage & Cooking Oil Bottles"
  },
  "bio-068-botol-pet-jc30ln-500-ml-bening-almon": {
    "name": "Botol PET JC30LN 500 ml Bening (almond)",
    "description": "The PET JC30LN 500 ml bottle is made of Polyethylene Terephthalate (PET) resin, making it an ideal choice for various packaging applications in the food and beverage industry. This bottle meets food safety standards (Food Contact) supported by MSDS, FDA documents, and Migration Tests, and is certified Halal by MUI. The 500 ml PET JC30LN Bottle is suitable for packaging products such as juice, coffee, honey, syrup, sauces, nuts, fried shallots, nut milk, oats, palm sugar, coconut water, Thai tea, matcha, herbal drinks, and more. This bottle comes with a cap designed to provide optimal protection for its contents. There are various color options for the bottle caps, including white, black, yellow, green, blue, and red. If you want to highlight the product design or brand to maintain exclusivity, we offer screen printing and embossing services on the packaging.",
    "subCategoryLabel": "PET Packaging · PET Beverage & Cooking Oil Bottles"
  },
  "bio-069-botol-pet-bwl-30ln-350-ml-bening": {
    "name": "Botol PET BWL 30LN 350 ml Bening",
    "description": "The clear PET BWL 30LN 350 ml bottle is produced from Polyethylene Terephthalate (PET) resin, making it an ideal choice for various packaging applications in the food and beverage industry. This bottle complies with food safety standards (Food Contact) supported by MSDS, FDA documents, and Migration Test, and is Halal certified by MUI. Botol PET BWL 30LN 350 ml bottle is suitable for packaging products such as juice, coffee, honey, syrup, sauces, nuts, fried shallots, nut milk, oats, palm sugar, coconut water, Thai tea, matcha, herbal drinks, and more. This bottle is equipped with a cap designed to provide optimal protection for the contents inside. There are various color options for the bottle cap, including white, black, yellow, green, blue, and red. If you want to highlight the product design or brand for exclusivity, we offer screen printing services and embossing options on the packaging.",
    "subCategoryLabel": "PET Packaging · PET Beverage & Cooking Oil Bottles"
  },
  "bio-070-botol-pet-bv30ln-350-ml-bening": {
    "name": "Botol PET BV30LN 350 ml Bening",
    "description": "The PET BV30LN 350 ml bottle is produced from Polyethylene Terephthalate (PET) resin, making it an ideal choice for various packaging applications in the food and beverage industry. This bottle complies with food safety standards (Food Contact) supported by MSDS, FDA documents, and Migration Test, and is Halal certified by MUI. The 350 ml PET BV30LN bottle is suitable for packaging products such as juice, coffee, honey, syrup, sauces, nuts, fried shallots, nut milk, oats, palm sugar, coconut water, Thai tea, matcha, herbal drinks, and more. This bottle is equipped with a cap designed to provide optimal protection for the contents inside. There are various color options for the bottle cap, including white, black, yellow, green, blue, and red. If you want to highlight the product design or brand for exclusivity, we offer screen printing services and embossing options on the packaging.",
    "subCategoryLabel": "PET Packaging · PET Beverage & Cooking Oil Bottles"
  },
  "bio-071-botol-pet-bl30ln-320-ml-bening-bohla": {
    "name": "Botol PET BL30LN 320 ml Bening (bohlam)",
    "description": "The 320 ml PET BL30LN bottle is produced from high-quality pure Polyethylene Terephthalate (PET) resin, making it an ideal choice for various packaging applications in the food and beverage industry. This bottle meets food safety standards (Food Contact) supported by MSDS, FDA documents, Migration Tests, and is Halal certified by MUI. The PET BL30LN 320 ml bottle is suitable for packaging products such as juice, coffee, honey, syrup, sauces, nuts, fried onions, nut milk, oats, palm sugar, coconut water, Thai tea, matcha, herbal drinks, and more. This bottle is equipped with a cap designed to provide optimal protection for its contents. There are various cap color options available, including white, black, yellow, green, blue, and red. If you want to highlight your product design or brand to maintain exclusivity, we offer screen printing and embossing services for the packaging.",
    "subCategoryLabel": "PET Packaging · PET Beverage & Cooking Oil Bottles"
  },
  "bio-072-botol-pet-breeze-30ln-300-ml-bening": {
    "name": "Botol PET Breeze 30LN 300 ml Bening",
    "description": "The PET Breeze 30LN 300 ml bottle is produced from Polyethylene Terephthalate (PET) resin, making it an ideal choice for various packaging applications in the food and beverage industry. This bottle complies with food safety standards (Food Contact), supported by MSDS, FDA documents, and Migration Test, and is Halal certified by MUI. The PET Breeze 30LN 300 ml bottle is suitable for packaging products such as juice, coffee, honey, syrup, sauces, nuts, fried shallots, almond milk, oats, palm sugar, coconut water, Thai tea, matcha, herbal drinks, and more. This bottle is equipped with a cap designed to provide optimal protection for its contents. There are various color options for the bottle cap, including white, black, yellow, green, blue, and red. If you want to highlight your product design or brand for exclusivity, we offer screen printing and embossing services on the packaging.",
    "subCategoryLabel": "PET Packaging · PET Beverage & Cooking Oil Bottles"
  },
  "bio-073-botol-pet-kopi-saku-30ln-200-ml": {
    "name": "Botol PET Kopi Saku 30LN 200 ml",
    "description": "The PET Kopi Saku 30LN 200 ml bottle is made of Polyethylene Terephthalate (PET) resin, making it an ideal choice for various packaging applications in the food and beverage industry. This bottle meets food safety standards (Food Contact) supported by MSDS, FDA documents, and Migration Tests, and it is Halal certified by MUI. The PET Kopi Saku 30LN 200 ml bottle is suitable for packaging products such as juice, coffee, honey, syrup, sauces, nuts, fried shallots, nut milk, oats, brown sugar, coconut water, Thai tea, matcha, herbal drinks, and more. This bottle is equipped with a cap designed to provide optimal protection for the contents inside. There are various cap color options available, including white, black, yellow, green, blue, and red. If you want to highlight your product design or brand for exclusivity, we offer printing services (screen printing) on the packaging and embossing options.",
    "subCategoryLabel": "PET Packaging · PET Beverage & Cooking Oil Bottles"
  },
  "bio-074-pet-chem-1-l": {
    "name": "PET CHEM 1 L",
    "description": "The PET Chem 1 L ND bottle is made of Polyethylene Terephthalate (PET) resin, making it an ideal choice for various packaging applications in the agricultural industry. This bottle complies with food safety standards (Food Contact) supported by MSDS, FDA, and Migration Test documents, and is Halal certified by MUI. The 1 L ND PET Chem bottle is suitable for packaging products such as pesticides, herbicides, fertilizers, or other chemical liquids. This bottle is equipped with two types of caps: an inner plug or induction seal cap and an outer cap designed to provide optimal protection for the contents inside. The thick walls and sturdy ribs of the bottle offer protection that meets safety requirements.",
    "subCategoryLabel": "PET Packaging · Agrochemical PET Bottles (PET Chem)"
  },
  "bio-075-pet-chem-500-ml": {
    "name": "PET CHEM 500 ml",
    "description": "The 500 ml PET Chem bottle is made of Polyethylene Terephthalate (PET) resin, making it an ideal choice for various packaging applications in the agricultural industry. This bottle complies with food safety standards (Food Contact), supported by documents such as MSDS, FDA, and Migration Test, and is Halal certified by MUI. The 500 ml ND PET Chem bottle is suitable for packaging products such as pesticides, herbicides, fertilizers, or other chemical liquids. This bottle features two types of closures: an inner plug or induction seal and an outer cap, designed to provide optimal protection for the contents inside. The thick walls and sturdy ribs of the bottle ensure safety and protection that meets safety requirements.",
    "subCategoryLabel": "PET Packaging · Agrochemical PET Bottles (PET Chem)"
  },
  "bio-076-pet-chem-250-ml": {
    "name": "PET CHEM 250 ml",
    "description": "The PET Chem 250 ml bottle is made of Polyethylene Terephthalate (PET) resin, making it an ideal choice for various packaging applications in the agricultural industry. This bottle complies with food safety standards (Food Contact), supported by documents such as MSDS, FDA, and Migration Test, and is Halal certified by MUI. The 250 ml PET Chem bottle is suitable for packaging products such as pesticides, herbicides, fertilizers, or other chemical liquids. This bottle comes with two types of closures: an inner plug or induction seal and an outer cap, designed to provide optimal protection for its contents. The thick walls and strong ribs of the bottle offer protection that meets safety requirements.",
    "subCategoryLabel": "PET Packaging · Agrochemical PET Bottles (PET Chem)"
  },
  "bio-077-pet-chem-100-ml": {
    "name": "PET CHEM 100 ml",
    "description": "The 100 ml PET Chem bottle is made of Polyethylene Terephthalate (PET) resin, making it an ideal choice for various packaging applications in the agricultural industry. This bottle complies with food safety standards (Food Contact), supported by documents such as MSDS, FDA, and Migration Test, and is Halal certified by MUI. The PET Chem 100 ml bottle is suitable for packaging products such as pesticides, herbicides, fertilizers, or other chemical liquids. This bottle comes with two types of caps: an inner plug or induction seal cap and an outer cap, designed to provide optimal protection for the contents inside. The bottle features thick walls and strong ribs, ensuring protection that meets safety requirements.",
    "subCategoryLabel": "PET Packaging · Agrochemical PET Bottles (PET Chem)"
  },
  "bio-078-pet-chem-1-l-nd": {
    "name": "PET CHEM 1 L ND",
    "description": "The PET Chem 1 L ND bottle is made of Polyethylene Terephthalate (PET) resin, making it an ideal choice for various packaging applications in the agricultural industry. This bottle complies with food safety standards (Food Contact), supported by documents such as MSDS, FDA, and Migration Test, and is Halal certified by MUI. The PET Chem 1 L ND bottle is suitable for packaging products such as pesticides, herbicides, fertilizers, or other chemical liquids. This bottle is equipped with two types of caps: an inner plug cap or induction seal and an outer cap designed to provide optimal protection for the contents inside. The bottle features thick walls and strong ribs, ensuring protection that meets safety requirements.",
    "subCategoryLabel": "PET Packaging · Agrochemical PET Bottles (PET Chem)"
  },
  "bio-079-pet-chem-500-ml-nd": {
    "name": "PET CHEM 500 ml ND",
    "description": "The PET Chem 500 ml ND bottle is made of Polyethylene Terephthalate (PET) resin, making it an ideal choice for various packaging applications in the agricultural industry. This bottle complies with food safety standards (Food Contact), supported by documents such as MSDS, FDA, and Migration Test, and is Halal certified by MUI. The PET Chem 500 ml ND bottle is ideal for packaging products such as pesticides, herbicides, fertilizers, or other chemical liquids. This bottle comes with two types of closures: an inner plug or induction seal cap and an outer cap designed to provide optimal protection for the contents inside. The bottle features thick walls and strong ribs, ensuring protection that meets safety requirements.",
    "subCategoryLabel": "PET Packaging · Agrochemical PET Bottles (PET Chem)"
  },
  "bio-080-pet-chem-250-ml-nd": {
    "name": "PET CHEM 250 ml ND",
    "description": "The PET Chem 250 ml ND bottle is made of Polyethylene Terephthalate (PET) resin, making it an ideal choice for various packaging applications in the agricultural industry. This bottle meets food safety standards (Food Contact), supported by documents such as MSDS, FDA, and Migration Test, and is Halal certified by MUI. The PET Chem 250 ml ND Bottle is suitable for packaging products such as pesticides, herbicides, fertilizers, or other chemical liquids. This bottle is equipped with two types of caps: an inner cap (plug or induction seal) and an outer cap designed to provide optimal protection for the contents inside. The thick bottle wall and strong ribs ensure protection that meets safety requirements.",
    "subCategoryLabel": "PET Packaging · Agrochemical PET Bottles (PET Chem)"
  },
  "bio-081-pet-chem-100-ml-nd": {
    "name": "PET CHEM 100 ml ND",
    "description": "The PET Chem 100 ml ND bottle is made from Polyethylene Terephthalate (PET) resin, making it an ideal choice for various packaging applications in the agricultural industry. This bottle meets food safety standards (Food Contact) supported by documents such as MSDS, FDA, and Migration Test, and is Halal certified by MUI. The PET Chem 100 ml ND bottle is suitable for packaging products such as pesticides, herbicides, fertilizers, or other chemical liquids. This bottle is equipped with two types of caps: an inner plug or induction seal cap and an outer cap, designed to provide optimal protection for the contents inside. The thick bottle wall and strong ribs ensure protection that meets safety requirements.",
    "subCategoryLabel": "PET Packaging · Agrochemical PET Bottles (PET Chem)"
  },
  "bio-082-jerigen-hdpe-ch-32-5-lt-biru": {
    "name": "Jerigen HDPE CH 32.5 Liter Biru",
    "description": "JERIGEN HDPE CH B 32.5 LT BIRU is produced from High-Density Polyethylene (HDPE) resin, making it an ideal choice for various packaging applications in the chemical, food, and beverage industries. This packaging complies with food safety standards (Food Contact), supported by documents such as MSDS, FDA, and Migration Tests, and is Halal certified by MUI. JERIGEN HDPE CH B 32.5 LT BIRU is suitable for packing products such as food flavorings, food colorings, food essences, water treatment, cleaning liquids, and industrial chemicals. This jerrycan is equipped with two types of lids: an inner plug and an outer lid designed to provide double protection and meet safety standards. If you require jerrycans in other colors, there is a minimum order quantity (MOQ) that must be fulfilled. This product can also be embossed or screen printed.",
    "subCategoryLabel": "HDPE Containers · Large HDPE Chemical Jerrycans (16,5 – 32,5 L)"
  },
  "bio-083-jerigen-hdpe-ch-b-30-lt-biru-double-": {
    "name": "Jerigen HDPE CH B 30 Liter Biru Double Layer",
    "description": "JERIGEN HDPE CH B 30 LT BIRU DOUBLE LAYER is produced from High-Density Polyethylene (HDPE) resin, making it an ideal choice for various packaging applications in the chemical, food, and beverage industries. This packaging meets food safety standards (Food Contact), supported by documents such as MSDS, FDA, Migration Test, and is Halal certified by MUI. JERIGEN HDPE CH B 30 LT BIRU DOUBLE LAYER is suitable for packing products such as food flavorings, food colorings, food essences, water treatment solutions, cleaning liquids, and industrial chemicals. This jerrycan is equipped with two types of caps: an inner cap (plug) and an outer cap designed to provide double protection and meet safety standards. The jerrycan has a double layer, providing extra protection for the contents and has a UN Number on each product. If you require jerrycans in other colors, there is a Minimum Order Quantity (MOQ) that must be fulfilled. This product can also be embossed or screen printed.",
    "subCategoryLabel": "HDPE Containers · Large HDPE Chemical Jerrycans (16,5 – 32,5 L)"
  },
  "bio-084-jerigen-hdpe-ch-b-25-lt-biru": {
    "name": "Jerigen HDPE CH B 25 Liter Biru",
    "description": "JERIGEN HDPE CH B 25 LT BIRU is produced from High-Density Polyethylene (HDPE) resin, making it an ideal choice for various packaging applications in the chemical, food, and beverage industries. This packaging meets food safety standards (Food Contact), supported by documents such as MSDS, FDA, and Migration Test, and is Halal certified by MUI. JERIGEN HDPE CH B 25 LT BIRU is suitable for packing products such as food flavorings, food colorings, food essences, water treatment, cleaning liquids, and industrial chemicals. This jerrycan is equipped with two types of caps: an inner cap (plug) and an outer cap, designed to provide double protection and meet good safety standards. If you need the jerrycans in other colors, there is a Minimum Order Quantity (MOQ) that must be fulfilled. This product can also be embossed or printed using screen printing.",
    "subCategoryLabel": "HDPE Containers · Large HDPE Chemical Jerrycans (16,5 – 32,5 L)"
  },
  "bio-085-jerigen-hdpe-ch-b-20-lt-biru": {
    "name": "Jerigen HDPE CH B 20 Liter Biru",
    "description": "JERIGEN HDPE CH B 20 LT BIRU is produced from High-Density Polyethylene (HDPE) resin, making it an ideal choice for various packaging applications in the chemical, food, and beverage industries. This packaging complies with food safety standards (Food Contact) supported by documents such as MSDS, FDA, and Migration Test, and is Halal certified by MUI. JERIGEN HDPE CH B 20 LT BIRU is suitable for packing products such as food flavorings, food colorings, food essences, water treatment, cleaning liquids, and industrial chemicals. This jerry can is equipped with two types of caps: an inner plug and an outer cap designed to provide double protection and meet good safety standards. If you need the jerrycan in other colors, there is a Minimum Order Quantity (MOQ) that must be fulfilled. This product can also be embossed or screen printed.",
    "subCategoryLabel": "HDPE Containers · Large HDPE Chemical Jerrycans (16,5 – 32,5 L)"
  },
  "bio-086-jerigen-hdpe-mc-22-lt-nat": {
    "name": "Jerigen HDPE MC 22 Liter NAT",
    "description": "JERIGEN HDPE MC 22 LT NAT is made of High-Density Polyethylene (HDPE) resin, making it an ideal choice for various packaging applications in the food and beverage, chemical, livestock, and agricultural industries. This packaging meets food safety standards (Food Contact), supported by documents such as MSDS, FDA, and Migration Test, and is Halal certified by MUI. JERIGEN HDPE MC 22 LT NAT is suitable for packing products such as sauces, soy sauce, cooking oil, food flavoring, liquid sugar, thinner, coolant, water treatment, fragrance, and veterinary medicines. This jerrycan comes with two types of caps: an inner cap (plug) and an outer cap, designed to provide double protection and meet good safety standards. If you need the jerrycan in different colors, there is a Minimum Order Quantity (MOQ) that must be fulfilled. This product can also be embossed or screen printed.",
    "subCategoryLabel": "HDPE Containers · Large HDPE Chemical Jerrycans (16,5 – 32,5 L)"
  },
  "bio-087-jerigen-hdpe-22-lt-handle-a-b-nat": {
    "name": "Jerigen HDPE 22 Liter Handle A/b NAT",
    "description": "JERIGEN HDPE 22 LT HANDLE A/B NAT is made of pure High-Density Polyethylene (HDPE) resin, making it an ideal choice for various packaging applications in the food and beverage, chemical, livestock, and agricultural industries. This packaging meets food safety standards (Food Contact), supported by documents such as MSDS, FDA, and Migration Test, and is Halal certified by MUI. JERIGEN HDPE 22 LT HANDLE A/B NAT is suitable for packing products such as sauces, soy sauce, cooking oil, food flavoring, liquid sugar, thinner, coolant, water treatment, fragrance, and veterinary medicines. This jerrycan comes with two types of caps: an inner cap (plug) and an outer cap, designed to provide double protection and meet good safety standards. If you need the jerrycan in different colors, there is a Minimum Order Quantity (MOQ) that must be fulfilled. This product can also be embossed or screen printed.",
    "subCategoryLabel": "HDPE Containers · Large HDPE Chemical Jerrycans (16,5 – 32,5 L)"
  },
  "bio-088-jerigen-hdpe-mc-20-lt-nat": {
    "name": "Jerigen HDPE MC 20 Liter NAT",
    "description": "JERIGEN HDPE MC 20 LT NAT is made of High Density Polyethylene (HDPE) resin, making it an ideal choice for various packaging applications in the food and beverage, chemical, livestock, and agricultural industries. This packaging meets food safety standards (Food Contact), supported by documents such as MSDS, FDA, and Migration Test, and is Halal certified by MUI. JERIGEN HDPE MC 20 LT NAT is suitable for packing products such as sauces, soy sauce, cooking oil, food flavoring, liquid sugar, thinner, coolant, water treatment, fragrance, and veterinary medicines. This jerrycan comes with two types of caps: an inner cap (plug) and an outer cap, designed to provide double protection and meet good safety standards. If you need the jerrycan in different colors, there is a Minimum Order Quantity (MOQ) that must be fulfilled. This product can also be embossed or screen printed.",
    "subCategoryLabel": "HDPE Containers · Large HDPE Chemical Jerrycans (16,5 – 32,5 L)"
  },
  "bio-089-jerigen-hdpe-16-5-kg-nat": {
    "name": "Jerigen HDPE 16.5 kg NAT",
    "description": "JERIGEN HDPE 16.5 KG NAT is made of High-Density Polyethylene (HDPE) resin, making it an ideal choice for various packaging applications in the food and beverage industry. This packaging meets food safety standards (Food Contact), supported by documents such as MSDS, FDA, and Migration Test, and is Halal certified by MUI. JERIGEN HDPE 16.5 KG NAT is suitable for packing products such as palm oil. This jerrycan comes with two types of caps: an inner cap (plug) and an outer cap, designed to provide double protection and meet good safety standards. If you need the jerrycan in different colors, there is a Minimum Order Quantity (MOQ) that must be fulfilled. This product can also be embossed or screen printed.",
    "subCategoryLabel": "HDPE Containers · Large HDPE Chemical Jerrycans (16,5 – 32,5 L)"
  },
  "bio-090-jerigen-hdpe-olie-5-lt-nat": {
    "name": "Jerigen HDPE OLIE 5 Liter NAT",
    "description": "JERIGEN HDPE OLIE 5 LT NAT is made of High Density Polyethylene (HDPE) resin, making it an ideal choice for various packaging applications in the chemical industry. This packaging meets food safety standards (Food Contact), supported by documents such as MSDS, FDA, and Migration Test, and is Halal certified by MUI. JERIGEN HDPE OLIT 5 LT NAT is suitable for packing products such as oil and coolant. This jerrycan comes with two types of caps: an inner cap (plug) and an outer cap, designed to provide double protection and meet good safety standards. If you need the jerrycan in different colors, there is a Minimum Order Quantity (MOQ) that must be fulfilled. This product can also be embossed or screen printed.",
    "subCategoryLabel": "HDPE Containers · Medium HDPE Jerrycans (4 L – 5 L)"
  },
  "bio-091-jerigen-hdpe-mge-5-lt-nat": {
    "name": "Jerigen HDPE MGE 5 Liter NAT",
    "description": "JERIGEN HDPE MGE 5 LT Nat is produced from High Density Polyethylene (HDPE) resin, making it an ideal choice for various packaging applications in the agriculture, food, and beverage industries. This packaging meets food safety standards (Food Contact), supported by documents such as MSDS, FDA, and Migration Test, and is Halal certified by MUI. JERIGEN HDPE MGE 5 LT Nat is suitable for packing products such as export-grade palm oil and pesticides. This jerrycan comes with two types of caps: an inner cap (plug) and an outer cap, designed to provide double protection and meet good safety standards. It is very strong, leak-proof, and resistant to corrosive liquids. Additionally, this jerrycan features ribs, making it resistant to deformation. If you need the jerrycan in different colors, there is a Minimum Order Quantity (MOQ) that must be fulfilled. This product can also be embossed or screen printed.",
    "subCategoryLabel": "HDPE Containers · Medium HDPE Jerrycans (4 L – 5 L)"
  },
  "bio-092-jerigen-hdpe-kotak-5-lt-nat": {
    "name": "Jerigen HDPE Kotak 5 Liter NAT",
    "description": "JERIGEN HDPE KOTAK 5 LT NAT is produced from High Density Polyethylene (HDPE) resin, making it an ideal choice for various packaging applications in the chemical, food, and beverage industries. This packaging meets food safety standards (Food Contact), supported by documents such as MSDS, FDA, and Migration Test, and is Halal certified by MUI. JERIGEN HDPE KOTAK 5 LT NAT is suitable for packing products such as sauces, soap, and soy sauce. This jerrycan comes with two types of caps: an inner cap (plug) and an outer cap, designed to provide double protection and meet good safety standards. If you need the jerrycan in different colors, there is a Minimum Order Quantity (MOQ) that must be fulfilled. This product can also be embossed or screen printed.",
    "subCategoryLabel": "HDPE Containers · Medium HDPE Jerrycans (4 L – 5 L)"
  },
  "bio-093-jerigen-hdpe-hexa-5-lt-nat": {
    "name": "Jerigen HDPE HEXA 5 Liter NAT",
    "description": "JERIGEN HDPE HEXA 5 LT NAT is produced from High-Density Polyethylene (HDPE) resin, making it an ideal choice for various packaging applications in the food and beverage, chemical, and pharmaceutical industries. This packaging meets food safety standards (Food Contact), supported by documents such as MSDS, FDA, and Migration Test, and is Halal certified by MUI. JERIGEN HDPE HEXA 5 LT NAT is suitable for packing products such as sauces, soy sauce, cooking oil, liquid soap, hand sanitizer, detergent, softener, cleaning liquid, thinner, and glue. This jerry can is equipped with two types of closures: an inner plug and an outer cap, both designed to provide double protection and meet high safety standards. If you need the jerrycan in other colors, a Minimum Order Quantity (MOQ) must be fulfilled. This product can also be customized with embossing or screen printing.",
    "subCategoryLabel": "HDPE Containers · Medium HDPE Jerrycans (4 L – 5 L)"
  },
  "bio-094-jerigen-hdpe-5-lt-nat": {
    "name": "Jerigen HDPE 5 Liter NAT",
    "description": "JERIGEN HDPE 5 LT NAT is manufactured from High-Density Polyethylene (HDPE) resin, making it an ideal choice for various packaging applications in the food, beverage and chemical industries. This packaging meets food safety standards (Food Contact) supported by documents such as MSDS, FDA, and Migration Test and is Halal certified by MUI. JERIGEN HDPE 5 LT NAT is suitable for packing products such as sauces, soy sauce, cooking oil, liquid soap, hand sanitizer, detergent, softener, cleaning agents, thinner, and glue. This jerrycan is equipped with two types of caps: an inner plug and an outer cap, designed to provide double protection and meet good safety standards. If you need the jerrycan in other colors, there is a Minimum Order Quantity (MOQ) that must be fulfilled. This product can also be customized with embossing or screen printing.",
    "subCategoryLabel": "HDPE Containers · Medium HDPE Jerrycans (4 L – 5 L)"
  },
  "bio-095-jerigen-hdpe-4-lt-olie-biru": {
    "name": "Jerigen HDPE 4 Liter OLIE Biru",
    "description": "JERIGEN HDPE 4 LT OLIE BIRU NAT is made from High-Density Polyethylene (HDPE) resin, making it an ideal choice for various packaging applications in the chemical industry. This jerry can complies with food safety standards (Food Contact) supported by documents such as MSDS, FDA, and Migration Tests, and it is certified Halal by MUI. JERIGEN HDPE 4 LT OLIE BIRU NAT is suitable for packing products such as oil and coolant. The blue color serves to block light, ensuring that the contents inside the packaging are protected optimally. This jerrycan is equipped with two types of caps: an inner cap (plug) and an outer cap, designed to provide double protection and meet high safety standards. This product can also be embossed or printed using screen printing.",
    "subCategoryLabel": "HDPE Containers · Medium HDPE Jerrycans (4 L – 5 L)"
  },
  "bio-096-jerigen-hdpe-4-lt-hs-nat": {
    "name": "Jerigen HDPE 4 Liter HS NAT",
    "description": "JERIGEN HDPE 4 LT HS Nat is produced from High Density Polyethylene (HDPE) resin, making it an ideal choice for various packaging applications in the food and beverage, chemical, and pharmaceutical industries. This packaging meets food safety standards (Food Contact), supported by documents such as MSDS, FDA, and Migration Test, and is Halal certified by MUI. JERIGEN HDPE 4 LT HS Nat is suitable for packing products such as sauces, soy sauce, cooking oil, liquid soap, hand sanitizer, detergent, softener, cleaning liquids, thinner, glue, and infusion liquids. This jerry can is equipped with two types of caps: an inner cap (plug) and an outer cap, designed to provide double protection and meet safety standards. If you need this jerrycan in different colors, a Minimum Order Quantity (MOQ) must be fulfilled. This product can also be embossed or screen printed.",
    "subCategoryLabel": "HDPE Containers · Medium HDPE Jerrycans (4 L – 5 L)"
  },
  "bio-097-jerigen-hdpe-4-lt-nat": {
    "name": "Jerigen HDPE 4 Liter NAT",
    "description": "JERIGEN HDPE 4 LT NAT is produced from High-Density Polyethylene (HDPE) resin, making it an ideal choice for various packaging applications in the food and beverage, chemical, and pharmaceutical industries. This packaging meets food safety standards (Food Contact), supported by documents such as MSDS, FDA, and Migration Tests, and is Halal certified by MUI. JERIGEN HDPE 4 LT NAT is suitable for packing products such as sauces, soy sauce, cooking oil, liquid soap, hand sanitizer, detergent, fabric softener, cleaning liquids, thinner, glue, and infusion liquids. This jerrycan is equipped with two types of caps: an inner plug cap and an outer cap designed to provide double protection for the contents inside. If you need the jerrycan in other colors, there is a Minimum Order Quantity (MOQ) that must be fulfilled. This product can also be embossed or screen printed.",
    "subCategoryLabel": "HDPE Containers · Medium HDPE Jerrycans (4 L – 5 L)"
  },
  "bio-098-jerigen-hdpe-2-lt-nat": {
    "name": "Jerigen HDPE 2 Liter NAT",
    "description": "JERIGEN HDPE 2 LT NAT is produced from High-Density Polyethylene (HDPE) resin, making it an ideal choice for various packaging applications in the food & beverage, chemical, agricultural, and livestock industries. This packaging complies with food safety standards (Food Contact) and is supported by documents such as MSDS, FDA, Migration Tests, and is Halal certified by MUI. JERIGEN HDPE 2 LT NAT is suitable for packing products such as honey, syrup, liquid sugar, juice, food flavorings, coolant, liquid soap, hand sanitizer, and veterinary medicines. This jerrycan is equipped with two types of caps: an inner plug cap and an outer cap designed to provide double protection for the contents inside. If you need this jerrycan in other colors, there is a Minimum Order Quantity (MOQ) that must be fulfilled. This product can also be embossed or screen printed.",
    "subCategoryLabel": "HDPE Containers · Small HDPE Bottles & Jerrycans"
  },
  "bio-099-jerigen-hdpe-1-lt-tinggi-nat": {
    "name": "Jerigen HDPE 1 Liter Tinggi NAT",
    "description": "JERIGEN HDPE 1 LT TINGGI NAT is manufactured from High-Density Polyethylene (HDPE) resin, making it an ideal choice for various packaging applications in the food and beverage, chemical, agricultural, and livestock industries. This packaging has met food safety standards (Food Contact) supported by documents such as MSDS, FDA, Migration Tests and is certified Halal by MUI. JERIGEN HDPE 1 LT TINGGI NAT is suitable for packing products such as honey, syrup, liquid sugar, juice, food flavorings, coolant, liquid soap, hand sanitizer, and even veterinary medicines. This jerry can is equipped with two types of caps, an inner cap (plug) and an outer cap designed to provide double protection and meet high safety standards. If you require the jerry can in other colors, there is a Minimum Order Quantity (MOQ) that must be met. This product can also be customized with embossing or screen printing.",
    "subCategoryLabel": "HDPE Containers · Small HDPE Bottles & Jerrycans"
  },
  "bio-100-jerigen-hdpe-1-lt-lebar-nat": {
    "name": "Jerigen HDPE 1 Liter Lebar NAT",
    "description": "JERIGEN HDPE 1 LT LEBAR NAT is made from High-Density Polyethylene (HDPE) resin, making it an ideal choice for various packaging applications in the food and beverage, chemical, agriculture, and livestock industries. This packaging meets food safety standards (Food Contact), supported by documents such as MSDS, FDA, Migration Tests, and is Halal certified by MUI. JERIGEN HDPE 1 LT LEBAR NAT is suitable for packaging products such as honey, syrup, liquid sugar, juice, food flavoring, coolant, liquid soap, hand sanitizer, and veterinary medicines. This jerrycan comes with two types of caps: an inner cap (plug) and an outer cap, designed to provide double protection. If you need this jerrycan in a different color, a Minimum Order Quantity (MOQ) must be fulfilled. This product can also be embossed or screen printed.",
    "subCategoryLabel": "HDPE Containers · Small HDPE Bottles & Jerrycans"
  },
  "bio-101-jerigen-hdpe-1-2-lt-nat": {
    "name": "Jerigen HDPE 1/2 Liter NAT",
    "description": "JERIGEN HDPE 1/2 LT NAT is made from High-Density Polyethylene (HDPE) resin, making it an ideal choice for various packaging applications in the food and beverage, chemical, agriculture, and livestock industries. This packaging meets food safety standards (Food Contact), supported by documents such as MSDS, FDA, Migration Tests, and is Halal certified by MUI. JERIGEN HDPE 1/2 LT NAT is suitable for packing products such as honey, syrup, liquid sugar, juice, food flavoring, coolant, liquid soap, hand sanitizer, fertilizers, pesticides, and veterinary medicines. This jerrycan comes with two types of caps: an inner cap (plug) and an outer cap, designed to provide optimal protection for its contents inside. If you need this jerrycan in a different color, a Minimum Order Quantity (MOQ) must be fulfilled. This product can also be embossed or screen printed.",
    "subCategoryLabel": "HDPE Containers · Small HDPE Bottles & Jerrycans"
  },
  "bio-102-botol-hdpe-kotak-1-2-kg-pss": {
    "name": "Botol HDPE Kotak 1/2 kg PSS",
    "description": "BOTOL HDPE KOTAK 1/2 KG PSS is produced from High-Density Polyethylene (HDPE) resin, making it an ideal choice for various packaging applications in the pharmaceutical, food and beverage, and chemical industries. This bottle complies with food safety standards (Food Contact), supported by documents such as MSDS, FDA, Migration Tests, and is Halal certified by MUI. BOTOL HDPE KOTAK 1/2 KG PSS is suitable for packing products such as livestock medicines, food flavorings, and pesticides. This bottle is equipped with two types of caps: an inner cap (plug) and an outer cap, designed to provide optimal protection for its contents inside. There is only one color option for this packaging, which is white. If you need this bottle in a different color, a Minimum Order Quantity (MOQ) must be fulfilled. This product can also be embossed or screen printed.",
    "subCategoryLabel": "HDPE Containers · Small HDPE Bottles & Jerrycans"
  },
  "bio-103-botol-hdpe-kotak-1-kg-pss": {
    "name": "Botol HDPE Kotak 1 kg PSS",
    "description": "BOTOL HDPE KOTAK 1 KG PSS is produced from High-Density Polyethylene (HDPE) resin, making it an ideal choice for various packaging applications in the pharmaceutical, food and beverage, and chemical industries. This bottle complies with food safety standards (Food Contact), supported by documents such as MSDS, FDA, Migration Tests, and is Halal certified by MUI. BOTOL HDPE KOTAK 1 KG PSS is suitable for packing products such as livestock medicines, food flavorings, and pesticides. This bottle is equipped with two types of caps: an inner cap (plug) and an outer cap, designed to provide optimal protection for its contents inside. There is only one color option for this packaging, which is white. If you need this bottle in a different color, a Minimum Order Quantity (MOQ) must be fulfilled. This product can also be embossed or screen printed.",
    "subCategoryLabel": "HDPE Containers · Small HDPE Bottles & Jerrycans"
  },
  "bio-104-botol-hdpe-1-lt-pegangan-pss": {
    "name": "Botol HDPE 1 Liter Pegangan PSS",
    "description": "BOTOL HDPE 1 LT PEGANGAN PSS is produced from High-Density Polyethylene (HDPE) resin, making it an ideal choice for various packaging applications in the agriculture, food and beverage, and chemical industries. This bottle complies with food safety standards (Food Contact), supported by documents such as MSDS, FDA, and Migration Tests, and is Halal certified by MUI. BOTTLE HDPE 1 LT PEGANGAN PSS is suitable for packing products such as liquid fertilizers, pesticides, milk, and cleaning liquids. This bottle is equipped with two types of caps: an inner cap (plug) and an outer cap, designed to provide optimal protection for its contents inside. The cap for this packaging comes in several color options such as red, blue, green, and white. If you need this bottle in different colors, a Minimum Order Quantity (MOQ) must be fulfilled. This product can also be embossed or screen printed.",
    "subCategoryLabel": "HDPE Containers · Small HDPE Bottles & Jerrycans"
  },
  "bio-105-botol-hdpe-1-lt-tinggi-pss": {
    "name": "Botol HDPE 1 Liter Tinggi PSS",
    "description": "BOTOL HDPE 1 LT TINGGI PSS is produced from High-Density Polyethylene (HDPE) resin, making it an ideal choice for various packaging applications in the agriculture, food and beverage, chemical, and livestock industries. This bottle complies with food safety standards (Food Contact), supported by documents such as MSDS, FDA, and Migration Tests, and is Halal certified by MUI. BOTOL HDPE 1 LT TINGGI PSS is suitable for packing products such as liquid fertilizers, pesticides, milk, cleaning liquids, and livestock medicines. This bottle is equipped with two types of caps: an inner cap (plug) and an outer cap, designed to provide optimal protection for its contents inside. The cap for this packaging comes in several color options such as red, blue, green, and white. If you need this bottle in different colors, a Minimum Order Quantity (MOQ) must be fulfilled. This product can also be embossed or screen printed.",
    "subCategoryLabel": "HDPE Containers · Small HDPE Bottles & Jerrycans"
  },
  "bio-106-botol-hdpe-500-ml-tbg-pss": {
    "name": "Botol HDPE 500 ml TBG PSS",
    "description": "BOTOL HDPE 500 ML TBG PSS is produced from High-Density Polyethylene (HDPE) resin, making it an ideal choice for various packaging applications in the chemical, paint, and coating industries. This bottle complies with food safety standards (Food Contact), supported by documents such as MSDS, FDA, Migration Tests, and is Halal certified by MUI. BOTOL HDPE 500 ML TBG PSS is suitable for packing products such as paint additives. This bottle is equipped with two types of caps: an inner cap (induction seal) and an outer cap, designed to provide optimal protection for its contents inside. There is only one color option for this packaging, which is white. If you need this bottle in different colors, a Minimum Order Quantity (MOQ) must be fulfilled. This product can also be embossed or screen printed.",
    "subCategoryLabel": "HDPE Containers · Small HDPE Bottles & Jerrycans"
  },
  "bio-107-botol-hdpe-1-lt-tbg": {
    "name": "Botol HDPE 1 Liter TBG",
    "description": "BOTOL HDPE 1 LT TBG is produced from High-Density Polyethylene (HDPE) resin, making it an ideal choice for various packaging applications in the chemical, paint, and coating industries. This bottle complies with food safety standards (Food Contact), supported by documents such as MSDS, FDA, Migration Tests, and is Halal certified by MUI. BOTOL HDPE 1 LT TBG is suitable for packing products such as paint additives. This bottle is equipped with two types of caps: an inner cap (induction seal) and an outer cap, designed to provide optimal protection for its contents inside. There is only one color option for this packaging, which is white. If you need this bottle in a different color, there is a Minimum Order Quantity (MOQ) that must be fulfilled. This product can also be embossed or screen printed.",
    "subCategoryLabel": "HDPE Containers · Small HDPE Bottles & Jerrycans"
  },
  "bio-108-botol-hdpe-1-lt-olie-hitam": {
    "name": "Botol HDPE 1 Liter OLIE Hitam",
    "description": "BOTOL HDPE 1 LT OLIE HITAM is produced from High-Density Polyethylene (HDPE) resin, making it an ideal choice for various packaging applications in the chemical, paint, and coating industries. This bottle complies with food safety standards (Food Contact), supported by documents such as MSDS, FDA, Migration Tests, and is Halal certified by MUI. BOTOL HDPE 1 LT OLIE HITAM is suitable for packing products such as oil, ink, and paint additives. The black color serves to block UV rays, ensuring maximum protection for the contents inside the packaging. This bottle is equipped with two types of caps: an inner cap (plug) and an outer cap, designed to provide double protection and meet high safety standards. This product can also be customized with embossing or screen printing.",
    "subCategoryLabel": "HDPE Containers · Small HDPE Bottles & Jerrycans"
  },
  "bio-109-botol-hdpe-m-1250-mlebar-nat": {
    "name": "Botol HDPE M 1250 Mulut Lebar NAT",
    "description": "BOTOL HDPE M 1250 MULUT LEBAR NAT is produced from High-Density Polyethylene (HDPE) resin, making it an ideal choice for various packaging applications in the agriculture, food and beverage, chemical, and livestock industries. This bottle complies with food safety standards (Food Contact), supported by documents such as MSDS, FDA documents, Migration Tests, and is Halal certified by MUI. BOTOL HDPE M 1250 MULUT LEBAR NAT is suitable for packing products such as liquid fertilizers, pesticides, food essences, food flavorings, food colorings, milk, cleaning liquids, and livestock medicines. This bottle is equipped with two types of caps: an inner cap (plug) and an outer cap, designed to provide optimal protection for the contents inside. The cap for this packaging comes in several color options such as red, blue, green, and white. If you need this bottle in different colors, a Minimum Order Quantity (MOQ) must be fulfilled. This product can also be embossed or screen printed.",
    "subCategoryLabel": "HDPE Containers · Small HDPE Bottles & Jerrycans"
  },
  "bio-110-botol-hdpe-m-1000-mulut-lebar-ps": {
    "name": "Botol HDPE M 1000 Mulut Lebar PSS",
    "description": "BOTOL HDPE M 1000 MULUT LEBAR PSS is produced from High-Density Polyethylene (HDPE) resin, making it an ideal choice for various packaging applications in the agriculture, food and beverage, chemical, and livestock industries. This bottle meets food safety standards (Food Contact), supported by documents such as MSDS, FDA documents, Migration Tests, and is Halal certified by MUI. BOTOL HDPE M 1000 MULUT LEBAR PSS is suitable for packing products such as liquid fertilizers, pesticides, food essences, food flavorings, food colorings, milk, cleaning liquids, and livestock medicines. This bottle is equipped with two types of caps: an inner cap (plug) and an outer cap, designed to provide optimal protection for the contents inside. The cap for this packaging comes in several color options such as red, blue, green, and white. If you need this bottle in different colors, a Minimum Order Quantity (MOQ) must be fulfilled. This product can also be embossed or screen printed.",
    "subCategoryLabel": "HDPE Containers · Small HDPE Bottles & Jerrycans"
  },
  "bio-111-botol-hdpe-m-1000-mulut-kecil-pss": {
    "name": "Botol HDPE M 1000 Mulut Kecil PSS",
    "description": "BOTOL HDPE M 1000 MULUT KECIL PSS is made from pure High-Density Polyethylene (HDPE) resin, making it an ideal choice for various packaging applications in the agricultural, food and beverage, chemical, and livestock industries. This bottle meets food safety standards (Food Contact) supported by documents such as MSDS, FDA, Migration Test, and is Halal certified by MUI. BOTOL HDPE M 1000 MULUT KECIL PSS is suitable for packing products such as liquid fertilizers, pesticides, additives, food essences, flavorings, food colorings, milk, cleaning liquids, and veterinary medicines. This bottle comes with two types of caps: an inner cap (plug) and an outer cap, designed to provide optimal protection for the contents inside. The cap for this packaging comes in several color options such as red, blue, green, and white. If you need this bottle in other colors, there is a Minimum Order Quantity (MOQ) that must be fulfilled. This product can also be embossed or screen printed.",
    "subCategoryLabel": "HDPE Containers · Small HDPE Bottles & Jerrycans"
  },
  "bio-112-botol-hdpe-m-500-pss": {
    "name": "Botol HDPE M 500 PSS",
    "description": "BOTOL HDPE M 500 PSS is made from pure High-Density Polyethylene (HDPE) resin, making it an ideal choice for various packaging applications in the agriculture, food and beverage, chemical, and livestock industries. This bottle meets food safety standards (Food Contact), supported by documents such as MSDS, FDA, Migration Tests, and is Halal certified by MUI. BOTOL HDPE M 500 PSS Bottle is suitable for packing products such as liquid fertilizers, pesticides, food essences, food flavoring, food coloring, additives, and veterinary medicines. This bottle comes with two types of caps: an inner cap (plug) and an outer cap, designed to provide optimal protection for the contents inside. The cap for this packaging comes in several color options such as red, blue, green, and white. If you need this bottle in different colors, there is a Minimum Order Quantity (MOQ) that must be fulfilled. This product can also be embossed or screen printed.",
    "subCategoryLabel": "HDPE Containers · Small HDPE Bottles & Jerrycans"
  },
  "bio-113-botol-hdpe-m-250-pss": {
    "name": "Botol HDPE M 250 PSS",
    "description": "BOTOL HDPE M 250 PSS is made from pure High-Density Polyethylene (HDPE) resin, making it an ideal choice for various packaging applications in the agriculture, food and beverage, chemical, and livestock industries. This bottle meets food safety standards (Food Contact), supported by documents such as MSDS, FDA documents, Migration Tests, and is Halal certified by MUI. BOTOL HDPE M 250 PSS is suitable for packing products such as liquid fertilizers, pesticides, additives, and veterinary medicines. This bottle is equipped with two types of caps: an inner cap (plug) and an outer cap, designed to provide optimal protection for the contents inside. The cap for this packaging comes in several color options such as red, blue, green, and white. If you need this bottle in different colors, there is a Minimum Order Quantity (MOQ) that must be fulfilled. This product can also be embossed or screen printed.",
    "subCategoryLabel": "HDPE Containers · Small HDPE Bottles & Jerrycans"
  },
  "bio-114-botol-hdpe-m-100-pss": {
    "name": "Botol HDPE M 100 PSS",
    "description": "BOTOL HDPE M 100 PSS is made from pure High-Density Polyethylene (HDPE) resin, making it an ideal choice for various packaging applications in the agriculture, food and beverage, chemical, and livestock industries. This bottle meets food safety standards (Food Contact), supported by documents such as MSDS, FDA, Migration Tests, and is certified Halal by MUI. BOTOL HDPE M 100 PSS is suitable for packing products such as food essences, flavorings, food colorings, liquid fertilizers, pesticides, and veterinary medicines. This bottle is equipped with two types of caps: an inner cap (plug) and an outer cap, designed to provide optimal protection for the contents inside. The cap for this packaging comes in several color options such as red, blue, green, and white. If you need this bottle in different colors, there is a Minimum Order Quantity (MOQ) that must be fulfilled. This product can also be embossed or screen printed.",
    "subCategoryLabel": "HDPE Containers · Small HDPE Bottles & Jerrycans"
  },
  "bio-115-pail-pp-eco-20-lt-pk": {
    "name": "Pail PP Eco 20 Liter PK",
    "description": "The PAIL PP ECO 20 LT PK is produced from pure Polypropylene (PP) resin, making it an ideal choice for various packaging applications in the construction, paint and coating, food and beverage, chemical, agriculture, cosmetics, and CSR industries. This packaging has met food safety standards (Food Contact) supported by MSDS, FDA documents, and Migration Tests, and is certified Halal by MUI. The PAIL PP ECO 20 LT PK is suitable for packaging products such as wall paint, margarine, ice cream, food seasonings, jams, seafood, mortar, liquid asphalt, adhesives, printing ink, veterinary medicine, and even for environmental waste disposal projects. This packaging comes with a tight and secure lid to provide optimal protection for its contents and meets good safety standards. If you would like to obtain this packaging in different colors, there is a Minimum Order Quantity (MOQ) that must be fulfilled. This product can also be embossed, and the options for labelling are: Screen printing, Heat Transfer Printing (HTL), and In-Mould Labeling (IML).",
    "subCategoryLabel": "PP Buckets & Pails · Large PP Buckets & Pull-Up Pails"
  },
  "bio-116-pail-pp-u-20-lt-kuning-pull-up": {
    "name": "Pail PP U 20 Liter Kuning Pull Up",
    "description": "The PAIL PP U 20 LT KUNING PULL UP is produced from pure Polypropylene (PP) resin, making it an ideal choice for various packaging applications in the chemical industry. This packaging meets food safety standards (Food Contact) and is supported by MSDS documents, FDA approval, and Migration Tests, and is certified Halal by MUI. The PAIL PP U 20 LT KUNING PULL UP is suitable for packing products such as oil. This packaging features a tight and secure, sealed Pull Up lid that provides optimal protection for its contents and allows for easy pouring of liquid in small amounts. If you need this packaging in different colors, there is a Minimum Order Quantity (MOQ) that must be met. This product can also be embossed, screen printed, heat transfer printed (HTL), or labeled with in-mould labeling (IML).",
    "subCategoryLabel": "PP Buckets & Pails · Large PP Buckets & Pull-Up Pails"
  },
  "bio-117-pail-pp-u-20-lt-hitam-pull-up": {
    "name": "Pail PP U 20 Liter Hitam Pull Up",
    "description": "The PAIL PP U 20 LT HITAM PULL UP is produced from pure Polypropylene (PP) resin, making it an ideal choice for various packaging applications in the chemical industry. This packaging meets food safety standards (Food Contact) and is supported by MSDS documents, FDA approval, and Migration Tests, and is certified Halal by MUI. The PAIL PP U 20 LT HITAM PULL UP is suitable for packing products such as oil. This packaging features a tight and secure, sealed Pull Up lid that provides optimal protection for its contents and allows for easy pouring of liquid in small amounts. If you need this packaging in different colors, there is a Minimum Order Quantity (MOQ) that must be met. This product can also be embossed, screen printed, heat transfer printed (HTL), or labeled with in-mould labeling (IML).",
    "subCategoryLabel": "PP Buckets & Pails · Large PP Buckets & Pull-Up Pails"
  },
  "bio-118-pail-pp-u-20-lt-biru-pull-up": {
    "name": "Pail PP U 20 Liter Biru Pull Up",
    "description": "The PAIL PP U 20 LT BIRU PULL UP is produced from pure Polypropylene (PP) resin, making it an ideal choice for various packaging applications in the chemical industry. This packaging meets food safety standards (Food Contact) and is supported by MSDS documents, FDA approval, and Migration Tests, and is certified Halal by MUI. The PAIL PP U 20 LT BIRU PULL UP is suitable for packing products such as oil. This packaging features a tight and secure, sealed Pull Up lid that provides optimal protection for its contents and allows for easy pouring of liquid in small amounts. If you need this packaging in different colors, there is a Minimum Order Quantity (MOQ) that must be met. This product can also be embossed, screen printed, heat transfer printed (HTL), or labeled with in-mould labeling (IML).",
    "subCategoryLabel": "PP Buckets & Pails · Large PP Buckets & Pull-Up Pails"
  },
  "bio-119-pail-pp-u-20-lt-pk-pull-up": {
    "name": "Pail PP U 20 Liter PK Pull Up",
    "description": "The PAIL PP U 20 LT PK PULL UP is produced from pure Polypropylene (PP) resin, making it an ideal choice for various packaging applications in the chemical industry. This packaging meets food safety standards (Food Contact) and is supported by MSDS documents, FDA approval, and Migration Tests, and is certified Halal by MUI. The PAIL PP U 20 LT PK PULL UP is suitable for packing products such as oil. This packaging features a tight and secure, sealed Pull Up lid that provides optimal protection for its contents and allows for easy pouring of liquid in small amounts. If you need this packaging in different colors, there is a Minimum Order Quantity (MOQ) that must be met. This product can also be embossed, screen printed, heat transfer printed (HTL), or labeled with in-mould labeling (IML).",
    "subCategoryLabel": "PP Buckets & Pails · Large PP Buckets & Pull-Up Pails"
  },
  "bio-120-pail-pp-u-20-lt-kuning": {
    "name": "Pail PP U 20 Liter Kuning",
    "description": "The PAIL PP U 20 LT KUNING is produced from pure Polypropylene (PP) resin, making it an ideal choice for various packaging applications in the construction, paint and coating, food and beverage, chemical, livestock, cosmetics, and CSR industries. This packaging meets food safety standards (Food Contact) and is supported by MSDS documents, FDA approval, and Migration Tests, and is certified Halal by MUI. The PAIL PP U 20 LT KUNING is suitable for packing products such as wall paint, margarine, ice cream, food seasonings, jam, seafood, mortar, liquid asphalt, glue/adhesive, printing ink, veterinary medicine, and even for environmental waste management projects. This packaging features a tight and secure lid to provide optimal protection for its contents while meeting good safety standards. If you would like to obtain this packaging in other colors, there is a Minimum Order Quantity (MOQ) that must be fulfilled. This product can also be embossed, and the options for labelling are: Screen printing, Heat Transfer Printing (HTL), and In-Mould Labeling (IML).",
    "subCategoryLabel": "PP Buckets & Pails · Large PP Buckets & Pull-Up Pails"
  },
  "bio-121-pail-pp-u-20-lt-abu-abu": {
    "name": "Pail PP U 20 Liter Abu-abu",
    "description": "The PAIL PP U 20 LT ABU-ABU is produced from pure Polypropylene (PP) resin, making it an ideal choice for various packaging applications in the construction, paint and coating, food and beverage, chemical, livestock, cosmetics, and CSR industries. This packaging meets food safety standards (Food Contact) and is supported by MSDS documents, FDA approval, and Migration Tests, and is certified Halal by MUI. The PAIL PP U 20 LT ABU-ABU is suitable for packing products such as wall paint, margarine, ice cream, food seasonings, jam, seafood, mortar, liquid asphalt, glue/adhesive, printing ink, veterinary medicine, and even for environmental waste management projects. This packaging features a tight and secure lid to provide optimal protection for its contents while meeting good safety standards. If you would like to obtain this packaging in other colors, there is a Minimum Order Quantity (MOQ) that must be fulfilled. This product can also be embossed, and the options for labelling are: Screen printing, Heat Transfer Printing (HTL), and In-Mould Labeling (IML).",
    "subCategoryLabel": "PP Buckets & Pails · Large PP Buckets & Pull-Up Pails"
  },
  "bio-122-pail-pp-u-20-lt-hitam": {
    "name": "Pail PP U 20 Liter Hitam",
    "description": "The PAIL PP U 20 LT HITAM is produced from pure Polypropylene (PP) resin, making it an ideal choice for various packaging applications in the construction, paint and coating, food and beverage, chemical, livestock, cosmetics, and CSR industries. This packaging meets food safety standards (Food Contact) and is supported by MSDS documents, FDA approval, and Migration Tests, and is certified Halal by MUI. The PAIL PP U 20 LT HITAM is suitable for packing products such as wall paint, margarine, ice cream, food seasonings, jam, seafood, mortar, liquid asphalt, glue/adhesive, printing ink, veterinary medicine, and even for environmental waste management projects. This packaging features a tight and secure lid to provide optimal protection for its contents while meeting good safety standards. If you would like to obtain this packaging in other colors, there is a Minimum Order Quantity (MOQ) that must be fulfilled. This product can also be embossed, and the options for labelling are: Screen printing, Heat Transfer Printing (HTL), and In-Mould Labeling (IML).",
    "subCategoryLabel": "PP Buckets & Pails · Large PP Buckets & Pull-Up Pails"
  },
  "bio-123-pail-pp-u-20-lt-biru": {
    "name": "Pail PP U 20 Liter Biru",
    "description": "The PAIL PP U 20 LT BIRU is produced from pure Polypropylene (PP) resin, making it an ideal choice for various packaging applications in the construction, paint and coating, food and beverage, chemical, livestock, cosmetics, and CSR industries. This packaging meets food safety standards (Food Contact) and is supported by MSDS documents, FDA approval, and Migration Tests, and is certified Halal by MUI. The PAIL PP U 20 LT BIRU is suitable for packing products such as wall paint, margarine, ice cream, food seasonings, jam, seafood, mortar, liquid asphalt, glue/adhesive, printing ink, veterinary medicine, and even for environmental waste management projects. This packaging features a tight and secure lid to provide optimal protection for its contents while meeting good safety standards. If you would like to obtain this packaging in other colors, there is a Minimum Order Quantity (MOQ) that must be fulfilled. This product can also be embossed, and the options for labelling are: Screen printing, Heat Transfer Printing (HTL), and In-Mould Labeling (IML).",
    "subCategoryLabel": "PP Buckets & Pails · Large PP Buckets & Pull-Up Pails"
  },
  "bio-124-pail-pp-u-20-lt-pk": {
    "name": "Pail PP U 20 Liter PK",
    "description": "The PAIL PP U 20 LT PK is produced from pure Polypropylene (PP) resin, making it an ideal choice for various packaging applications in the construction, paint and coating, food and beverage, chemical, livestock, cosmetics, and CSR industries. This packaging meets food safety standards (Food Contact) and is supported by MSDS documents, FDA approval, and Migration Tests, and is certified Halal by MUI. The PAIL PP U 20 LT PK is suitable for packaging products such as wall paint, margarine, ice cream, food seasonings, jam, seafood, mortar, liquid asphalt, glue/adhesive, veterinary medicine, and even for environmental waste management projects. This packaging features a tight and secure lid to provide optimal protection for its contents while meeting good safety standards. If you would like to obtain this packaging in other colors, there is a Minimum Order Quantity (MOQ) that must be fulfilled. This product can also be embossed, and the options for labelling are: Screen printing, Heat Transfer Printing (HTL), and In-Mould Labeling (IML).",
    "subCategoryLabel": "PP Buckets & Pails · Large PP Buckets & Pull-Up Pails"
  },
  "bio-125-pail-pp-das-18-lt-pk": {
    "name": "Pail PP DAS 18 Liter PK",
    "description": "The PAIL PP DAS 18 LT PK is produced from pure Polypropylene (PP) resin, making it an ideal choice for various packaging applications in the chemical, paint, and coating industries. This packaging meets food safety standards (Food Contact), supported by MSDS documents, FDA compliance, and Migration Test results, and is certified Halal by MUI. The PP DAS 18 LT PK Pail is suitable for packaging products such as wall paint and lubricants. This packaging features a tight and secure lid to provide optimal protection for its contents while meeting good safety standards. If you would like to obtain this packaging in other colors, there is a Minimum Order Quantity (MOQ) that must be fulfilled. This product can also be embossed, and the options for labelling are: Screen printing, Heat Transfer Printing (HTL), and In-Mould Labeling (IML).",
    "subCategoryLabel": "PP Buckets & Pails · Large PP Buckets & Pull-Up Pails"
  },
  "bio-126-pail-pp-eco-15-lt-pk": {
    "name": "Pail PP Eco 15 Liter PK",
    "description": "The PAIL PP ECO 15 LT PK is produced from pure Polypropylene (PP) resin, making it an ideal choice for various packaging applications in the agriculture, paint, and coating industries. This packaging meets food safety standards (Food Contact) and is supported by MSDS documents, FDA approval, and Migration Tests, and is certified Halal by MUI. The PAIL PP ECO 15 LT PK is suitable for packing products such as wall paint and plant seeds/seedlings. This packaging comes with a tightly sealed lid to provide optimal protection for its contents and meets good safety standards. If you would like to obtain this packaging in other colors, there is a Minimum Order Quantity (MOQ) that must be fulfilled. This product can also be embossed, and the options for labelling are: Screen printing, Heat Transfer Printing (HTL), and In-Mould Labeling (IML).",
    "subCategoryLabel": "PP Buckets & Pails · Large PP Buckets & Pull-Up Pails"
  },
  "bio-127-pail-pp-u-10-lt-kuning": {
    "name": "Pail PP U 10 Liter Kuning",
    "description": "The PAIL PP U 10 LT KUNING is produced from high-quality pure Polypropylene (PP) resin, making it an ideal choice for various packaging applications in the food and beverage, livestock, construction, agriculture, and cosmetic industries. This packaging complies with food safety standards (Food Contact), supported by MSDS, FDA, and Migration Test documentation, and is Halal certified by MUI. The PAIL PP U 10 LT KUNING is suitable for packing products such as margarine, shortening, jam, ice cream, sealants, veterinary medicines, fish food, and plant seeds. This packaging comes with a tightly sealed lid to provide optimal protection for its contents and meets good safety standards. If you would like to obtain this packaging in other colors, there is a Minimum Order Quantity (MOQ) that must be fulfilled. This product can also be embossed, and the options for labelling are: Screen printing, Heat Transfer Printing (HTL), and In-Mould Labeling (IML).",
    "subCategoryLabel": "PP Buckets & Pails · Large PP Buckets & Pull-Up Pails"
  },
  "bio-128-pail-pp-u-10-lt-pk": {
    "name": "Pail PP U 10 Liter PK",
    "description": "The PAIL PP U 10 LT PK is produced from Polypropylene (PP) resin, making it an ideal choice for various packaging applications in the food and beverage, livestock, construction, agriculture, and cosmetics industries. This packaging complies with food safety standards (Food Contact), supported by MSDS, FDA, and Migration Test documentation, and is Halal certified by MUI. The PAIL PP U 10 LT PK is suitable for packing products such as margarine, shortening, jam, ice cream, sealants, livestock medicines, fish food, and plant seeds. This packaging comes with a tightly sealed lid to provide optimal protection for its contents and meets good safety standards. If you would like to obtain this packaging in other colors, there is a Minimum Order Quantity (MOQ) that must be fulfilled. This product can also be embossed, and the options for labelling are: Screen printing, Heat Transfer Printing (HTL), and In-Mould Labeling (IML).",
    "subCategoryLabel": "PP Buckets & Pails · Large PP Buckets & Pull-Up Pails"
  },
  "bio-129-pail-pp-5-lt-putih-bl-no-seal": {
    "name": "Pail PP 5 Liter Putih BL No Seal",
    "description": "The PAIL PP 5 LT PUTIH BL NO SEAL is produced from Polypropylene (PP) resin, making it an ideal choice for various packaging applications in the food and beverage industry. This packaging complies with food safety standards (Food Contact), supported by MSDS, FDA, and Migration Test documentation, and is Halal certified by MUI. The PAIL PP 5 LT PUTIH BL NO SEAL is suitable for packing products such as chocolate spread, protein shakes, margarine, cake leaveners, cheese spread, and whipped cream. This packaging comes with a tightly sealed lid to provide optimal protection for its contents and meets good safety standards. The pail features a seal that can be broken upon opening, making the process of opening easier. If you would like to obtain this packaging in other colors, there is a Minimum Order Quantity (MOQ) that must be fulfilled. This product can also be embossed, and the options for labelling are: Screen printing, Heat Transfer Printing (HTL), and In-Mould Labeling (IML).",
    "subCategoryLabel": "PP Buckets & Pails · Medium PP Pails & Pail Handle"
  },
  "bio-130-pail-pp-u-4-lt-pk": {
    "name": "Pail PP U 4 Liter PK",
    "description": "The PAIL PP U 4 LT PK is produced from pure Polypropylene (PP) resin, making it an ideal choice for various packaging applications in the paint and coating, food and beverage, chemical, construction, and cosmetic industries. This packaging meets food safety standards (Food Contact) and is supported by MSDS documents, FDA approval, and Migration Tests, and is Halal certified by MUI. The PAIL PP U 4 LT PK is suitable for packing products such as margarine, shortening, jam, ice cream, wall paint, glue/adhesive, and waterproofing. This packaging comes with a tightly sealed lid to provide optimal protection for its contents and meets good safety standards. If you would like to obtain this packaging in other colors, there is a Minimum Order Quantity (MOQ) that must be fulfilled. This product can also be embossed, and the options for labelling are: Screen printing, Heat Transfer Printing (HTL), and In-Mould Labeling (IML).",
    "subCategoryLabel": "PP Buckets & Pails · Medium PP Pails & Pail Handle"
  },
  "bio-131-galon-pp-u-4-lt-pk": {
    "name": "Galon PP U 4 Liter PK",
    "description": "The PP gallon (4 LT) is produced from high-quality pure Polypropylene (PP) resin, making it an ideal choice for various packaging applications in the paint and coating, food and beverage, chemical, construction, and cosmetic industries. This packaging meets food safety standards (Food Contact) and is supported by MSDS documents, FDA approval, and Migration Tests, as well as being Halal certified by MUI. The PP gallon (4 LT) is suitable for packaging products such as margarine, shortening, jam, ice cream, wall paint, glue/adhesive, and waterproofing. This packaging is equipped with a tight-fitting lid to provide optimal protection for its contents and meets good safety standards. If you need this packaging in different colors, there is a Minimum Order Quantity (MOQ) that must be met. This product can also be embossed, screen printed, heat transfer printed (HTL), or labeled with in-mould labeling (IML).",
    "subCategoryLabel": "PP Buckets & Pails · Medium PP Pails & Pail Handle"
  },
  "bio-132-galon-pp-eco-4-lt": {
    "name": "Galon PP Eco 4 Liter",
    "description": "The GALON PP ECO 4 LT is produced from Polypropylene (PP) resin, making it an ideal choice for various packaging applications in the paint and coating, food and beverage, chemical, construction, and cosmetic industries. This packaging complies with food safety standards (Food Contact), supported by MSDS, FDA, and Migration Test documentation, and is Halal certified by MUI. The GALON PP ECO 4 LT is suitable for packing products such as margarine, shortening, jam, ice cream, wall paint, adhesives, and waterproofing materials. This packaging comes with a tightly sealed lid to provide optimal protection for its contents and meets good safety standards. If you would like to obtain this packaging in other colors, there is a Minimum Order Quantity (MOQ) that must be fulfilled. This product can also be embossed, and the options for labelling are: Screen printing, Heat Transfer Printing (HTL), and In-Mould Labeling (IML).",
    "subCategoryLabel": "PP Buckets & Pails · Medium PP Pails & Pail Handle"
  },
  "bio-133-galon-pp-u-25-lt-pk": {
    "name": "Galon PP U 2,5 Liter PK",
    "description": "The GALON PP U 2,5 LT PK is produced from high-quality virgin Polypropylene (PP) resin, making it an ideal choice for various packaging applications in the paint and coating, food and beverage, and chemical industries. This packaging meets food safety standards (Food Contact) supported by MSDS, FDA, and Migration Test documentation, and is Halal certified by MUI. The GALON PP U 2,5 LT PK is suitable for packaging products such as butter, condiments, and wall paint. This packaging comes with a tight and secure lid to provide optimal protection for its contents and meets good safety standards. If you would like to obtain this packaging in a different color, there is a Minimum Order Quantity (MOQ) that must be fulfilled. This product can also be embossed, and the options for labelling are: Screen printing, Heat Transfer Printing (HTL), and In-Mould Labeling (IML).",
    "subCategoryLabel": "PP Buckets & Pails · Medium PP Pails & Pail Handle"
  },
  "bio-134-pail-pp-u-1-lt-bening": {
    "name": "Pail PP U 1 Liter Bening",
    "description": "The PAIL PP U 1 LT BENING is made from pure Polypropylene (PP) resin, making it an ideal choice for various packaging applications in the paint and coating, food and beverage, and chemical industries. This packaging meets food safety standards (Food Contact) and is supported by MSDS documents, FDA approval, and Migration Tests, and is Halal certified by MUI. The PAIL PP U 1 LT BENING is suitable for packing products such dates, ice cream, yogurt, jelly, cotton candy, jam, chocolate, cheese spread, and glue/adhesive. This packaging comes with a tight and secure lid to provide optimal protection for its contents and meets good safety standards. If you would like to obtain this packaging in different colors, there is a Minimum Order Quantity (MOQ) that must be fulfilled. This product can also be embossed, and the options for labelling are: Screen printing, Heat Transfer Printing (HTL), and In-Mould Labeling (IML).",
    "subCategoryLabel": "PP Buckets & Pails · Small PP Pails & Cans"
  }
},
  zh: {
  "bio-001-jerigen-hdpe-1-lt-lebar-mb": {
    "name": "1 Liter HDPE MB Jerrycan · HDPE 小型瓶/桶",
    "description": "PT Bioplast Unggul 出品 1 Liter HDPE MB Jerrycan（材质：HDPE）。采用原生高密度聚乙烯 (HDPE) 吹塑而成，通过 FDA 及食品迁移测试，适合蜂蜜、果汁、机油及农化试剂。",
    "subCategoryLabel": "HDPE 高密度容器与化工桶 · 小号 HDPE 瓶与便携桶"
  },
  "bio-002-pail-pp-dl-2-5-lt-pk": {
    "name": "Pail PP DL 2.5 Liter PK · PP 中型塑料桶",
    "description": "PT Bioplast Unggul 出品 Pail PP DL 2.5 Liter PK（材质：PP）。采用高纯度原生 PP 树脂成型，抗跌落密封性佳，广泛适配涂料、胶粘剂、食用油脂与食品配料。",
    "subCategoryLabel": "PP 塑料桶与工业圆罐 · 中号 PP 工业手提桶"
  },
  "bio-003-pail-pp-dl-10-lt-pk": {
    "name": "Pail PP DL 10 Liter PK · PP 中型塑料桶",
    "description": "PT Bioplast Unggul 出品 Pail PP DL 10 Liter PK（材质：PP）。采用高纯度原生 PP 树脂成型，抗跌落密封性佳，广泛适配涂料、胶粘剂、食用油脂与食品配料。",
    "subCategoryLabel": "PP 塑料桶与工业圆罐 · 中号 PP 工业手提桶"
  },
  "bio-004-galon-pet-19-lt": {
    "name": "PET 19 Liter Gallon · 19 升食品级 PET 纯净水桶",
    "description": "PT Bioplast Unggul 出品 PET 19 Liter Gallon（材质：PET）。符合国际食品卫生与 BPA-Free 标准的 19 升食品级 PET 纯净水桶，轻便耐摔且透明度出众。",
    "subCategoryLabel": "其他工业产品与配套设备 · 19 升食品级 PET 纯净水桶"
  },
  "bio-005-mesin-sealing-portable-non-rotating-": {
    "name": "Portable Non-Rotating Can Sealing Machine · 便携式自动封罐机",
    "description": "PT Bioplast Unggul 出品 Portable Non-Rotating Can Sealing Machine（材质：Mesin）。紧凑型便携自动封罐机（速度 15–28 罐/分钟），专用于快速精密压合 PET 易拉罐与 Pop Can 铝盖。（规格尺寸：T 50–170 mm · Ø 52–84 mm）",
    "subCategoryLabel": "其他工业产品与配套设备 · 便携式自动封罐机"
  },
  "bio-006-toples-pet-300-cokelat": {
    "name": "Toples PET 300 Cokelat · PET 食品密封罐",
    "description": "PT Bioplast Unggul 出品 Toples PET 300 Cokelat（材质：PET）。食品级高密封透明 PET 广口罐（TBG 系列），优异防潮锁鲜性能，适用于坚果、饼干与烘焙糕点。",
    "subCategoryLabel": "PET 透明包装瓶、罐与易拉罐 · PET 食品、曲奇与坚果透明罐"
  },
  "bio-007-botol-pet-cosmo-500-ml-coklat-ttp-pu": {
    "name": "Botol PET Cosmo 500 ml Coklat Tutup Pump · PET 按压泵头瓶",
    "description": "PT Bioplast Unggul 出品 Botol PET Cosmo 500 ml Coklat Tutup Pump（材质：PET）。高透明或遮光琥珀色 PET 洗护按压泵瓶，适合洗手液、洗发露、润肤乳液与星级酒店备品。",
    "subCategoryLabel": "PET 透明包装瓶、罐与易拉罐 · PET 按压泵头洗护与美妆瓶"
  },
  "bio-008-botol-pet-sanita-500-ml": {
    "name": "Botol PET Sanita 500 ml · PET 按压泵头瓶",
    "description": "PT Bioplast Unggul 出品 Botol PET Sanita 500 ml（材质：PET）。高透明或遮光琥珀色 PET 洗护按压泵瓶，适合洗手液、洗发露、润肤乳液与星级酒店备品。",
    "subCategoryLabel": "PET 透明包装瓶、罐与易拉罐 · PET 按压泵头洗护与美妆瓶"
  },
  "bio-009-botol-pet-cosmo-300-ml-cokelat-ttp-p": {
    "name": "Botol PET Cosmo 300 ml Cokelat Tutup Pump · PET 按压泵头瓶",
    "description": "PT Bioplast Unggul 出品 Botol PET Cosmo 300 ml Cokelat Tutup Pump（材质：PET）。高透明或遮光琥珀色 PET 洗护按压泵瓶，适合洗手液、洗发露、润肤乳液与星级酒店备品。",
    "subCategoryLabel": "PET 透明包装瓶、罐与易拉罐 · PET 按压泵头洗护与美妆瓶"
  },
  "bio-010-kaleng-pp-u-750-putih": {
    "name": "Kaleng PP U 750 Putih · PP 小型圆桶/圆罐",
    "description": "PT Bioplast Unggul 出品 Kaleng PP U 750 Putih（材质：PP）。采用 100% 原生聚丙烯 (PP) 粒子制造，符合食品接触与清真标准，适用于黄油、冰淇淋、果酱及内墙涂料。",
    "subCategoryLabel": "PP 塑料桶与工业圆罐 · 小号 PP 圆桶与圆罐"
  },
  "bio-011-kaleng-pp-das-1-5-lt-pk": {
    "name": "Kaleng PP DAS 1.5 Liter PK · PP 小型圆桶/圆罐",
    "description": "PT Bioplast Unggul 出品 Kaleng PP DAS 1.5 Liter PK（材质：PP）。采用 100% 原生聚丙烯 (PP) 粒子制造，符合食品接触与清真标准，适用于黄油、冰淇淋、果酱及内墙涂料。",
    "subCategoryLabel": "PP 塑料桶与工业圆罐 · 小号 PP 圆桶与圆罐"
  },
  "bio-012-kaleng-pp-u-1-lt-pk": {
    "name": "Kaleng PP U 1 Liter PK · PP 小型圆桶/圆罐",
    "description": "PT Bioplast Unggul 出品 Kaleng PP U 1 Liter PK（材质：PP）。采用 100% 原生聚丙烯 (PP) 粒子制造，符合食品接触与清真标准，适用于黄油、冰淇淋、果酱及内墙涂料。",
    "subCategoryLabel": "PP 塑料桶与工业圆罐 · 小号 PP 圆桶与圆罐"
  },
  "bio-013-pail-pp-u-1-lt-pk": {
    "name": "Pail PP U 1 Liter PK · PP 小型圆桶/圆罐",
    "description": "PT Bioplast Unggul 出品 Pail PP U 1 Liter PK（材质：PP）。采用 100% 原生聚丙烯 (PP) 粒子制造，符合食品接触与清真标准，适用于黄油、冰淇淋、果酱及内墙涂料。",
    "subCategoryLabel": "PP 塑料桶与工业圆罐 · 小号 PP 圆桶与圆罐"
  },
  "bio-014-jerigen-hdpe-mc-25-lt-biru": {
    "name": "Jerigen HDPE MC 25 Liter Biru · HDPE 大型耐酸碱化工桶",
    "description": "PT Bioplast Unggul 出品 Jerigen HDPE MC 25 Liter Biru（材质：HDPE）。工业重型及双层防渗漏 HDPE 大桶（CH-B / MC 系列），专为高浓度化工助剂、农用肥料与散装食品打造。",
    "subCategoryLabel": "HDPE 高密度容器与化工桶 · 大号耐酸碱化工 HDPE 塑料桶 (16.5–32.5 L)"
  },
  "bio-015-krat-hdpe-type-6215": {
    "name": "HDPE Industrial Crate TYPE 6215 · HDPE 工业周转筐",
    "description": "PT Bioplast Unggul 出品 HDPE Industrial Crate TYPE 6215（材质：HDPE）。重型防滑可堆叠 HDPE 透气工业周转筐，广泛服务食品加工、农业采收、水产冷链与车间物流。（规格尺寸：62 x 43 x 15 cm）",
    "subCategoryLabel": "其他工业产品与配套设备 · HDPE 工业与物流周转筐"
  },
  "bio-016-krat-hdpe-type-6225": {
    "name": "HDPE Industrial Crate TYPE 6225 · HDPE 工业周转筐",
    "description": "PT Bioplast Unggul 出品 HDPE Industrial Crate TYPE 6225（材质：HDPE）。重型防滑可堆叠 HDPE 透气工业周转筐，广泛服务食品加工、农业采收、水产冷链与车间物流。（规格尺寸：62 x 43 x 25 cm）",
    "subCategoryLabel": "其他工业产品与配套设备 · HDPE 工业与物流周转筐"
  },
  "bio-017-krat-hdpe-type-6232": {
    "name": "HDPE Industrial Crate TYPE 6232 · HDPE 工业周转筐",
    "description": "PT Bioplast Unggul 出品 HDPE Industrial Crate TYPE 6232（材质：HDPE）。重型防滑可堆叠 HDPE 透气工业周转筐，广泛服务食品加工、农业采收、水产冷链与车间物流。（规格尺寸：62 x 43 x 32 cm）",
    "subCategoryLabel": "其他工业产品与配套设备 · HDPE 工业与物流周转筐"
  },
  "bio-018-krat-hdpe-type-6238": {
    "name": "HDPE Industrial Crate TYPE 6238 · HDPE 工业周转筐",
    "description": "PT Bioplast Unggul 出品 HDPE Industrial Crate TYPE 6238（材质：HDPE）。重型防滑可堆叠 HDPE 透气工业周转筐，广泛服务食品加工、农业采收、水产冷链与车间物流。（规格尺寸：62 x 43 x 38 cm）",
    "subCategoryLabel": "其他工业产品与配套设备 · HDPE 工业与物流周转筐"
  },
  "bio-019-wadah-makanan": {
    "name": "Food Container (3 Compartments) · 三格食品级餐盒",
    "description": "PT Bioplast Unggul 出品 Food Container (3 Compartments)（材质：PP）。耐高温食品级 PP 三分格快餐打包盒，卫生防串味，专为团体配餐与外卖配送设计。",
    "subCategoryLabel": "其他工业产品与配套设备 · 食品级分格快餐打包盒"
  },
  "bio-020-kra-pp-kecil-orange": {
    "name": "Small PP Chicken Crate - Orange · PP 活禽透气运输筐",
    "description": "PT Bioplast Unggul 出品 Small PP Chicken Crate - Orange（材质：PP）。采用抗冲击原生 PP 料注塑成型，大面积通风孔与顶部装卸门设计，大幅降低活禽长途运输损耗。",
    "subCategoryLabel": "其他工业产品与配套设备 · PP 活禽运输透气周转筐"
  },
  "bio-021-kra-pp-besar-orange": {
    "name": "Large PP Chicken Crate - Orange · PP 活禽透气运输筐",
    "description": "PT Bioplast Unggul 出品 Large PP Chicken Crate - Orange（材质：PP）。采用抗冲击原生 PP 料注塑成型，大面积通风孔与顶部装卸门设计，大幅降低活禽长途运输损耗。",
    "subCategoryLabel": "其他工业产品与配套设备 · PP 活禽运输透气周转筐"
  },
  "bio-022-kra-pp-besar-hitam": {
    "name": "Large PP Chicken Crate - Black · PP 活禽透气运输筐",
    "description": "PT Bioplast Unggul 出品 Large PP Chicken Crate - Black（材质：PP）。采用抗冲击原生 PP 料注塑成型，大面积通风孔与顶部装卸门设计，大幅降低活禽长途运输损耗。",
    "subCategoryLabel": "其他工业产品与配套设备 · PP 活禽运输透气周转筐"
  },
  "bio-023-pet-can-round": {
    "name": "PET CAN Round · 透明 PET 易拉密封罐",
    "description": "PT Bioplast Unggul 出品 PET CAN Round（材质：PET）。高透明度 PET 圆筒易拉罐（配铝制易拉密封盖），完美展现茶叶、曲奇、咖啡及即食美食质感。",
    "subCategoryLabel": "PET 透明包装瓶、罐与易拉罐 · 高透明 PET 易拉密封罐"
  },
  "bio-024-pet-can-75-x-50-mm-45-bening": {
    "name": "PET Can 75 X 50 mm (45) Bening · 透明 PET 易拉密封罐",
    "description": "PT Bioplast Unggul 出品 PET Can 75 X 50 mm (45) Bening（材质：PET）。高透明度 PET 圆筒易拉罐（配铝制易拉密封盖），完美展现茶叶、曲奇、咖啡及即食美食质感。（规格尺寸：75  ×  50 MM）",
    "subCategoryLabel": "PET 透明包装瓶、罐与易拉罐 · 高透明 PET 易拉密封罐"
  },
  "bio-025-pet-can-84-x-135-mm-45-bening": {
    "name": "PET Can 84 X 135 mm (45) Bening · 透明 PET 易拉密封罐",
    "description": "PT Bioplast Unggul 出品 PET Can 84 X 135 mm (45) Bening（材质：PET）。高透明度 PET 圆筒易拉罐（配铝制易拉密封盖），完美展现茶叶、曲奇、咖啡及即食美食质感。（规格尺寸：84  ×  135 MM）",
    "subCategoryLabel": "PET 透明包装瓶、罐与易拉罐 · 高透明 PET 易拉密封罐"
  },
  "bio-026-pet-can-84-x-120-mm-45-bening": {
    "name": "PET Can 84 X 120 mm (45) Bening · 透明 PET 易拉密封罐",
    "description": "PT Bioplast Unggul 出品 PET Can 84 X 120 mm (45) Bening（材质：PET）。高透明度 PET 圆筒易拉罐（配铝制易拉密封盖），完美展现茶叶、曲奇、咖啡及即食美食质感。（规格尺寸：84  ×  120 MM）",
    "subCategoryLabel": "PET 透明包装瓶、罐与易拉罐 · 高透明 PET 易拉密封罐"
  },
  "bio-027-pet-can-84-x-60-mm-27-bening": {
    "name": "PET Can 84 X 60 mm (27) Bening · 透明 PET 易拉密封罐",
    "description": "PT Bioplast Unggul 出品 PET Can 84 X 60 mm (27) Bening（材质：PET）。高透明度 PET 圆筒易拉罐（配铝制易拉密封盖），完美展现茶叶、曲奇、咖啡及即食美食质感。（规格尺寸：84  ×  60 MM）",
    "subCategoryLabel": "PET 透明包装瓶、罐与易拉罐 · 高透明 PET 易拉密封罐"
  },
  "bio-028-pop-can-pet-650-ml-bening": {
    "name": "Pop Can PET 650 ml Bening · PET 波普冷饮易拉罐",
    "description": "PT Bioplast Unggul 出品 Pop Can PET 650 ml Bening（材质：PET）。流线型高透明 PET 波普饮品易拉罐，广受咖啡馆、现制茶饮与冷萃饮品品牌欢迎。",
    "subCategoryLabel": "PET 透明包装瓶、罐与易拉罐 · PET 波普时尚饮品易拉罐 (250–650 ml)"
  },
  "bio-029-pop-can-pet-350-ml-bening": {
    "name": "Pop Can PET 350 ml Bening · PET 波普冷饮易拉罐",
    "description": "PT Bioplast Unggul 出品 Pop Can PET 350 ml Bening（材质：PET）。流线型高透明 PET 波普饮品易拉罐，广受咖啡馆、现制茶饮与冷萃饮品品牌欢迎。",
    "subCategoryLabel": "PET 透明包装瓶、罐与易拉罐 · PET 波普时尚饮品易拉罐 (250–650 ml)"
  },
  "bio-030-pop-can-pet-250-ml-bening": {
    "name": "Pop Can PET 250 ml Bening · PET 波普冷饮易拉罐",
    "description": "PT Bioplast Unggul 出品 Pop Can PET 250 ml Bening（材质：PET）。流线型高透明 PET 波普饮品易拉罐，广受咖啡馆、现制茶饮与冷萃饮品品牌欢迎。",
    "subCategoryLabel": "PET 透明包装瓶、罐与易拉罐 · PET 波普时尚饮品易拉罐 (250–650 ml)"
  },
  "bio-031-toples-pet-tbg-1000": {
    "name": "Toples PET TBG 1000 · PET 食品密封罐",
    "description": "PT Bioplast Unggul 出品 Toples PET TBG 1000（材质：PET）。食品级高密封透明 PET 广口罐（TBG 系列），优异防潮锁鲜性能，适用于坚果、饼干与烘焙糕点。",
    "subCategoryLabel": "PET 透明包装瓶、罐与易拉罐 · PET 食品、曲奇与坚果透明罐"
  },
  "bio-032-toples-pet-tbg-800": {
    "name": "Toples PET TBG 800 · PET 食品密封罐",
    "description": "PT Bioplast Unggul 出品 Toples PET TBG 800（材质：PET）。食品级高密封透明 PET 广口罐（TBG 系列），优异防潮锁鲜性能，适用于坚果、饼干与烘焙糕点。",
    "subCategoryLabel": "PET 透明包装瓶、罐与易拉罐 · PET 食品、曲奇与坚果透明罐"
  },
  "bio-033-toples-pet-tbg-600": {
    "name": "Toples PET TBG 600 · PET 食品密封罐",
    "description": "PT Bioplast Unggul 出品 Toples PET TBG 600（材质：PET）。食品级高密封透明 PET 广口罐（TBG 系列），优异防潮锁鲜性能，适用于坚果、饼干与烘焙糕点。",
    "subCategoryLabel": "PET 透明包装瓶、罐与易拉罐 · PET 食品、曲奇与坚果透明罐"
  },
  "bio-034-toples-pet-tbg-600-eco": {
    "name": "TOPLES PET TBG 600 Eco · PET 食品密封罐",
    "description": "PT Bioplast Unggul 出品 TOPLES PET TBG 600 Eco（材质：PET）。食品级高密封透明 PET 广口罐（TBG 系列），优异防潮锁鲜性能，适用于坚果、饼干与烘焙糕点。",
    "subCategoryLabel": "PET 透明包装瓶、罐与易拉罐 · PET 食品、曲奇与坚果透明罐"
  },
  "bio-035-toples-pet-tbg-500": {
    "name": "Toples PET TBG 500 · PET 食品密封罐",
    "description": "PT Bioplast Unggul 出品 Toples PET TBG 500（材质：PET）。食品级高密封透明 PET 广口罐（TBG 系列），优异防潮锁鲜性能，适用于坚果、饼干与烘焙糕点。",
    "subCategoryLabel": "PET 透明包装瓶、罐与易拉罐 · PET 食品、曲奇与坚果透明罐"
  },
  "bio-036-toples-pet-tbg-400": {
    "name": "Toples PET TBG 400 · PET 食品密封罐",
    "description": "PT Bioplast Unggul 出品 Toples PET TBG 400（材质：PET）。食品级高密封透明 PET 广口罐（TBG 系列），优异防潮锁鲜性能，适用于坚果、饼干与烘焙糕点。",
    "subCategoryLabel": "PET 透明包装瓶、罐与易拉罐 · PET 食品、曲奇与坚果透明罐"
  },
  "bio-037-toples-pet-tbg-300": {
    "name": "Toples PET TBG 300 · PET 食品密封罐",
    "description": "PT Bioplast Unggul 出品 Toples PET TBG 300（材质：PET）。食品级高密封透明 PET 广口罐（TBG 系列），优异防潮锁鲜性能，适用于坚果、饼干与烘焙糕点。",
    "subCategoryLabel": "PET 透明包装瓶、罐与易拉罐 · PET 食品、曲奇与坚果透明罐"
  },
  "bio-038-toples-pet-selai-mini": {
    "name": "Toples PET Selai Mini · PET 调味香料瓶罐",
    "description": "PT Bioplast Unggul 出品 Toples PET Selai Mini（材质：PET）。配实用调味翻盖或密封旋盖的食品级 PET 调味香料罐与迷你果酱罐。",
    "subCategoryLabel": "PET 透明包装瓶、罐与易拉罐 · PET 调味品、果酱与香料瓶罐"
  },
  "bio-039-toples-pet-300-ml-sp-big-round-benin": {
    "name": "Toples PET 300 ml Sp-big Round Bening · PET 调味香料瓶罐",
    "description": "PT Bioplast Unggul 出品 Toples PET 300 ml Sp-big Round Bening（材质：PET）。配实用调味翻盖或密封旋盖的食品级 PET 调味香料罐与迷你果酱罐。",
    "subCategoryLabel": "PET 透明包装瓶、罐与易拉罐 · PET 调味品、果酱与香料瓶罐"
  },
  "bio-040-toples-pet-200-ml-sp-square": {
    "name": "Toples PET 200 ml Sp-square · PET 调味香料瓶罐",
    "description": "PT Bioplast Unggul 出品 Toples PET 200 ml Sp-square（材质：PET）。配实用调味翻盖或密封旋盖的食品级 PET 调味香料罐与迷你果酱罐。",
    "subCategoryLabel": "PET 透明包装瓶、罐与易拉罐 · PET 调味品、果酱与香料瓶罐"
  },
  "bio-041-toples-pet-200-ml-sp-round": {
    "name": "Toples PET 200 ml Sp-round · PET 调味香料瓶罐",
    "description": "PT Bioplast Unggul 出品 Toples PET 200 ml Sp-round（材质：PET）。配实用调味翻盖或密封旋盖的食品级 PET 调味香料罐与迷你果酱罐。",
    "subCategoryLabel": "PET 透明包装瓶、罐与易拉罐 · PET 调味品、果酱与香料瓶罐"
  },
  "bio-042-toples-pet-160-ml-sp-long": {
    "name": "Toples PET 160 ml Sp-long · PET 调味香料瓶罐",
    "description": "PT Bioplast Unggul 出品 Toples PET 160 ml Sp-long（材质：PET）。配实用调味翻盖或密封旋盖的食品级 PET 调味香料罐与迷你果酱罐。",
    "subCategoryLabel": "PET 透明包装瓶、罐与易拉罐 · PET 调味品、果酱与香料瓶罐"
  },
  "bio-043-botol-pet-mg-900-ml-round-bio": {
    "name": "Botol PET MG 900 ml Round Bio · 食品级 PET 包装瓶",
    "description": "PT Bioplast Unggul 出品 Botol PET MG 900 ml Round Bio（材质：PET）。采用 100% 原生食品级 PET 材料注拉吹成型，晶莹剔透不含双酚A，适配食用油、咖啡冷饮、果汁及糖浆。",
    "subCategoryLabel": "PET 透明包装瓶、罐与易拉罐 · PET 饮料、咖啡、果汁与食用油瓶"
  },
  "bio-044-botol-pet-mg-square-800-ml-bio": {
    "name": "Botol PET MG Square 800 ml Bio · 食品级 PET 包装瓶",
    "description": "PT Bioplast Unggul 出品 Botol PET MG Square 800 ml Bio（材质：PET）。采用 100% 原生食品级 PET 材料注拉吹成型，晶莹剔透不含双酚A，适配食用油、咖啡冷饮、果汁及糖浆。",
    "subCategoryLabel": "PET 透明包装瓶、罐与易拉罐 · PET 饮料、咖啡、果汁与食用油瓶"
  },
  "bio-045-botol-pet-mg-square-1-lt-bening": {
    "name": "Botol PET MG Square 1 Liter Bening · 食品级 PET 包装瓶",
    "description": "PT Bioplast Unggul 出品 Botol PET MG Square 1 Liter Bening（材质：PET）。采用 100% 原生食品级 PET 材料注拉吹成型，晶莹剔透不含双酚A，适配食用油、咖啡冷饮、果汁及糖浆。",
    "subCategoryLabel": "PET 透明包装瓶、罐与易拉罐 · PET 饮料、咖啡、果汁与食用油瓶"
  },
  "bio-046-botol-pet-mg-square-900-ml-bening": {
    "name": "Botol PET MG Square 900 ml Bening · 食品级 PET 包装瓶",
    "description": "PT Bioplast Unggul 出品 Botol PET MG Square 900 ml Bening（材质：PET）。采用 100% 原生食品级 PET 材料注拉吹成型，晶莹剔透不含双酚A，适配食用油、咖啡冷饮、果汁及糖浆。",
    "subCategoryLabel": "PET 透明包装瓶、罐与易拉罐 · PET 饮料、咖啡、果汁与食用油瓶"
  },
  "bio-047-botol-pet-mg-square-700-ml-bening": {
    "name": "Botol PET MG Square 700 ml Bening · 食品级 PET 包装瓶",
    "description": "PT Bioplast Unggul 出品 Botol PET MG Square 700 ml Bening（材质：PET）。采用 100% 原生食品级 PET 材料注拉吹成型，晶莹剔透不含双酚A，适配食用油、咖啡冷饮、果汁及糖浆。",
    "subCategoryLabel": "PET 透明包装瓶、罐与易拉罐 · PET 饮料、咖啡、果汁与食用油瓶"
  },
  "bio-048-botol-pet-mg-rokto-30ln-1-lt-bening": {
    "name": "Botol PET MG ROKTO 30LN 1 Liter Bening · 食品级 PET 包装瓶",
    "description": "PT Bioplast Unggul 出品 Botol PET MG ROKTO 30LN 1 Liter Bening（材质：PET）。采用 100% 原生食品级 PET 材料注拉吹成型，晶莹剔透不含双酚A，适配食用油、咖啡冷饮、果汁及糖浆。",
    "subCategoryLabel": "PET 透明包装瓶、罐与易拉罐 · PET 饮料、咖啡、果汁与食用油瓶"
  },
  "bio-049-botol-pet-mg-rr30ln-1-lt-bening-bula": {
    "name": "Botol PET MG RR30LN 1 Liter Bening (bulat) · 食品级 PET 包装瓶",
    "description": "PT Bioplast Unggul 出品 Botol PET MG RR30LN 1 Liter Bening (bulat)（材质：PET）。采用 100% 原生食品级 PET 材料注拉吹成型，晶莹剔透不含双酚A，适配食用油、咖啡冷饮、果汁及糖浆。",
    "subCategoryLabel": "PET 透明包装瓶、罐与易拉罐 · PET 饮料、咖啡、果汁与食用油瓶"
  },
  "bio-050-botol-pet-syrup-1-lt-bening": {
    "name": "Botol PET Syrup 1 Liter Bening · 食品级 PET 包装瓶",
    "description": "PT Bioplast Unggul 出品 Botol PET Syrup 1 Liter Bening（材质：PET）。采用 100% 原生食品级 PET 材料注拉吹成型，晶莹剔透不含双酚A，适配食用油、咖啡冷饮、果汁及糖浆。",
    "subCategoryLabel": "PET 透明包装瓶、罐与易拉罐 · PET 饮料、咖啡、果汁与食用油瓶"
  },
  "bio-051-botol-pet-syrup-750-ml-bening": {
    "name": "Botol PET Syrup 750 ml Bening · 食品级 PET 包装瓶",
    "description": "PT Bioplast Unggul 出品 Botol PET Syrup 750 ml Bening（材质：PET）。采用 100% 原生食品级 PET 材料注拉吹成型，晶莹剔透不含双酚A，适配食用油、咖啡冷饮、果汁及糖浆。",
    "subCategoryLabel": "PET 透明包装瓶、罐与易拉罐 · PET 饮料、咖啡、果汁与食用油瓶"
  },
  "bio-052-botol-pet-syrup-700-ml-bening": {
    "name": "Botol PET Syrup 700 ml Bening · 食品级 PET 包装瓶",
    "description": "PT Bioplast Unggul 出品 Botol PET Syrup 700 ml Bening（材质：PET）。采用 100% 原生食品级 PET 材料注拉吹成型，晶莹剔透不含双酚A，适配食用油、咖啡冷饮、果汁及糖浆。",
    "subCategoryLabel": "PET 透明包装瓶、罐与易拉罐 · PET 饮料、咖啡、果汁与食用油瓶"
  },
  "bio-053-botol-pet-bv38-500-ml-bening": {
    "name": "Botol PET BV38 500 ml Bening · 食品级 PET 包装瓶",
    "description": "PT Bioplast Unggul 出品 Botol PET BV38 500 ml Bening（材质：PET）。采用 100% 原生食品级 PET 材料注拉吹成型，晶莹剔透不含双酚A，适配食用油、咖啡冷饮、果汁及糖浆。",
    "subCategoryLabel": "PET 透明包装瓶、罐与易拉罐 · PET 饮料、咖啡、果汁与食用油瓶"
  },
  "bio-054-botol-pet-juice-square-1-lt-bening": {
    "name": "Botol PET Juice Square 1 Liter Bening · 食品级 PET 包装瓶",
    "description": "PT Bioplast Unggul 出品 Botol PET Juice Square 1 Liter Bening（材质：PET）。采用 100% 原生食品级 PET 材料注拉吹成型，晶莹剔透不含双酚A，适配食用油、咖啡冷饮、果汁及糖浆。",
    "subCategoryLabel": "PET 透明包装瓶、罐与易拉罐 · PET 饮料、咖啡、果汁与食用油瓶"
  },
  "bio-055-botol-pet-juice-1-lt-bening": {
    "name": "Botol PET Juice 1 Liter Bening · 食品级 PET 包装瓶",
    "description": "PT Bioplast Unggul 出品 Botol PET Juice 1 Liter Bening（材质：PET）。采用 100% 原生食品级 PET 材料注拉吹成型，晶莹剔透不含双酚A，适配食用油、咖啡冷饮、果汁及糖浆。",
    "subCategoryLabel": "PET 透明包装瓶、罐与易拉罐 · PET 饮料、咖啡、果汁与食用油瓶"
  },
  "bio-056-botol-pet-sql-500-ml-bening": {
    "name": "Botol PET SQL 500 ml Bening · 食品级 PET 包装瓶",
    "description": "PT Bioplast Unggul 出品 Botol PET SQL 500 ml Bening（材质：PET）。采用 100% 原生食品级 PET 材料注拉吹成型，晶莹剔透不含双酚A，适配食用油、咖啡冷饮、果汁及糖浆。",
    "subCategoryLabel": "PET 透明包装瓶、罐与易拉罐 · PET 饮料、咖啡、果汁与食用油瓶"
  },
  "bio-057-botol-pet-juice-square-500-ml-bening": {
    "name": "Botol PET Juice Square 500 ml Bening · 食品级 PET 包装瓶",
    "description": "PT Bioplast Unggul 出品 Botol PET Juice Square 500 ml Bening（材质：PET）。采用 100% 原生食品级 PET 材料注拉吹成型，晶莹剔透不含双酚A，适配食用油、咖啡冷饮、果汁及糖浆。",
    "subCategoryLabel": "PET 透明包装瓶、罐与易拉罐 · PET 饮料、咖啡、果汁与食用油瓶"
  },
  "bio-058-botol-pet-juice-500-ml-bening": {
    "name": "Botol PET Juice 500 ml Bening · 食品级 PET 包装瓶",
    "description": "PT Bioplast Unggul 出品 Botol PET Juice 500 ml Bening（材质：PET）。采用 100% 原生食品级 PET 材料注拉吹成型，晶莹剔透不含双酚A，适配食用油、咖啡冷饮、果汁及糖浆。",
    "subCategoryLabel": "PET 透明包装瓶、罐与易拉罐 · PET 饮料、咖啡、果汁与食用油瓶"
  },
  "bio-059-botol-pet-fresh-350-ml-bening": {
    "name": "Botol PET Fresh 350 ml Bening · 食品级 PET 包装瓶",
    "description": "PT Bioplast Unggul 出品 Botol PET Fresh 350 ml Bening（材质：PET）。采用 100% 原生食品级 PET 材料注拉吹成型，晶莹剔透不含双酚A，适配食用油、咖啡冷饮、果汁及糖浆。",
    "subCategoryLabel": "PET 透明包装瓶、罐与易拉罐 · PET 饮料、咖啡、果汁与食用油瓶"
  },
  "bio-060-botol-pet-bv38-350-ml-bening": {
    "name": "Botol PET BV38 350 ml Bening · 食品级 PET 包装瓶",
    "description": "PT Bioplast Unggul 出品 Botol PET BV38 350 ml Bening（材质：PET）。采用 100% 原生食品级 PET 材料注拉吹成型，晶莹剔透不含双酚A，适配食用油、咖啡冷饮、果汁及糖浆。",
    "subCategoryLabel": "PET 透明包装瓶、罐与易拉罐 · PET 饮料、咖啡、果汁与食用油瓶"
  },
  "bio-061-botol-pet-ssq-250-ml-bening": {
    "name": "Botol PET SSQ 250 ml Bening · 食品级 PET 包装瓶",
    "description": "PT Bioplast Unggul 出品 Botol PET SSQ 250 ml Bening（材质：PET）。采用 100% 原生食品级 PET 材料注拉吹成型，晶莹剔透不含双酚A，适配食用油、咖啡冷饮、果汁及糖浆。",
    "subCategoryLabel": "PET 透明包装瓶、罐与易拉罐 · PET 饮料、咖啡、果汁与食用油瓶"
  },
  "bio-062-botol-pet-shaker-250-ml-bening": {
    "name": "Botol PET Shaker 250 ml Bening · 食品级 PET 包装瓶",
    "description": "PT Bioplast Unggul 出品 Botol PET Shaker 250 ml Bening（材质：PET）。采用 100% 原生食品级 PET 材料注拉吹成型，晶莹剔透不含双酚A，适配食用油、咖啡冷饮、果汁及糖浆。",
    "subCategoryLabel": "PET 透明包装瓶、罐与易拉罐 · PET 饮料、咖啡、果汁与食用油瓶"
  },
  "bio-063-botol-pet-rnd-250-ml-bening": {
    "name": "Botol PET RND 250 ml Bening · 食品级 PET 包装瓶",
    "description": "PT Bioplast Unggul 出品 Botol PET RND 250 ml Bening（材质：PET）。采用 100% 原生食品级 PET 材料注拉吹成型，晶莹剔透不含双酚A，适配食用油、咖啡冷饮、果汁及糖浆。",
    "subCategoryLabel": "PET 透明包装瓶、罐与易拉罐 · PET 饮料、咖啡、果汁与食用油瓶"
  },
  "bio-064-botol-pet-juice-square-250-ml-bening": {
    "name": "Botol PET Juice Square 250 ml Bening · 食品级 PET 包装瓶",
    "description": "PT Bioplast Unggul 出品 Botol PET Juice Square 250 ml Bening（材质：PET）。采用 100% 原生食品级 PET 材料注拉吹成型，晶莹剔透不含双酚A，适配食用油、咖啡冷饮、果汁及糖浆。",
    "subCategoryLabel": "PET 透明包装瓶、罐与易拉罐 · PET 饮料、咖啡、果汁与食用油瓶"
  },
  "bio-065-botol-pet-juice-250-ml-bening": {
    "name": "Botol PET Juice 250 ml Bening · 食品级 PET 包装瓶",
    "description": "PT Bioplast Unggul 出品 Botol PET Juice 250 ml Bening（材质：PET）。采用 100% 原生食品级 PET 材料注拉吹成型，晶莹剔透不含双酚A，适配食用油、咖啡冷饮、果汁及糖浆。",
    "subCategoryLabel": "PET 透明包装瓶、罐与易拉罐 · PET 饮料、咖啡、果汁与食用油瓶"
  },
  "bio-066-botol-pet-diamond-250-ml-bening": {
    "name": "Botol PET Diamond 250 ml Bening · 食品级 PET 包装瓶",
    "description": "PT Bioplast Unggul 出品 Botol PET Diamond 250 ml Bening（材质：PET）。采用 100% 原生食品级 PET 材料注拉吹成型，晶莹剔透不含双酚A，适配食用油、咖啡冷饮、果汁及糖浆。",
    "subCategoryLabel": "PET 透明包装瓶、罐与易拉罐 · PET 饮料、咖啡、果汁与食用油瓶"
  },
  "bio-067-botol-pet-yg-200-ml-bening": {
    "name": "Botol PET YG 200 ml Bening · 食品级 PET 包装瓶",
    "description": "PT Bioplast Unggul 出品 Botol PET YG 200 ml Bening（材质：PET）。采用 100% 原生食品级 PET 材料注拉吹成型，晶莹剔透不含双酚A，适配食用油、咖啡冷饮、果汁及糖浆。",
    "subCategoryLabel": "PET 透明包装瓶、罐与易拉罐 · PET 饮料、咖啡、果汁与食用油瓶"
  },
  "bio-068-botol-pet-jc30ln-500-ml-bening-almon": {
    "name": "Botol PET JC30LN 500 ml Bening (almond) · 食品级 PET 包装瓶",
    "description": "PT Bioplast Unggul 出品 Botol PET JC30LN 500 ml Bening (almond)（材质：PET）。采用 100% 原生食品级 PET 材料注拉吹成型，晶莹剔透不含双酚A，适配食用油、咖啡冷饮、果汁及糖浆。",
    "subCategoryLabel": "PET 透明包装瓶、罐与易拉罐 · PET 饮料、咖啡、果汁与食用油瓶"
  },
  "bio-069-botol-pet-bwl-30ln-350-ml-bening": {
    "name": "Botol PET BWL 30LN 350 ml Bening · 食品级 PET 包装瓶",
    "description": "PT Bioplast Unggul 出品 Botol PET BWL 30LN 350 ml Bening（材质：PET）。采用 100% 原生食品级 PET 材料注拉吹成型，晶莹剔透不含双酚A，适配食用油、咖啡冷饮、果汁及糖浆。",
    "subCategoryLabel": "PET 透明包装瓶、罐与易拉罐 · PET 饮料、咖啡、果汁与食用油瓶"
  },
  "bio-070-botol-pet-bv30ln-350-ml-bening": {
    "name": "Botol PET BV30LN 350 ml Bening · 食品级 PET 包装瓶",
    "description": "PT Bioplast Unggul 出品 Botol PET BV30LN 350 ml Bening（材质：PET）。采用 100% 原生食品级 PET 材料注拉吹成型，晶莹剔透不含双酚A，适配食用油、咖啡冷饮、果汁及糖浆。",
    "subCategoryLabel": "PET 透明包装瓶、罐与易拉罐 · PET 饮料、咖啡、果汁与食用油瓶"
  },
  "bio-071-botol-pet-bl30ln-320-ml-bening-bohla": {
    "name": "Botol PET BL30LN 320 ml Bening (bohlam) · 食品级 PET 包装瓶",
    "description": "PT Bioplast Unggul 出品 Botol PET BL30LN 320 ml Bening (bohlam)（材质：PET）。采用 100% 原生食品级 PET 材料注拉吹成型，晶莹剔透不含双酚A，适配食用油、咖啡冷饮、果汁及糖浆。",
    "subCategoryLabel": "PET 透明包装瓶、罐与易拉罐 · PET 饮料、咖啡、果汁与食用油瓶"
  },
  "bio-072-botol-pet-breeze-30ln-300-ml-bening": {
    "name": "Botol PET Breeze 30LN 300 ml Bening · 食品级 PET 包装瓶",
    "description": "PT Bioplast Unggul 出品 Botol PET Breeze 30LN 300 ml Bening（材质：PET）。采用 100% 原生食品级 PET 材料注拉吹成型，晶莹剔透不含双酚A，适配食用油、咖啡冷饮、果汁及糖浆。",
    "subCategoryLabel": "PET 透明包装瓶、罐与易拉罐 · PET 饮料、咖啡、果汁与食用油瓶"
  },
  "bio-073-botol-pet-kopi-saku-30ln-200-ml": {
    "name": "Botol PET Kopi Saku 30LN 200 ml · 食品级 PET 包装瓶",
    "description": "PT Bioplast Unggul 出品 Botol PET Kopi Saku 30LN 200 ml（材质：PET）。采用 100% 原生食品级 PET 材料注拉吹成型，晶莹剔透不含双酚A，适配食用油、咖啡冷饮、果汁及糖浆。",
    "subCategoryLabel": "PET 透明包装瓶、罐与易拉罐 · PET 饮料、咖啡、果汁与食用油瓶"
  },
  "bio-074-pet-chem-1-l": {
    "name": "PET CHEM 1 L · PET 农化肥料瓶",
    "description": "PT Bioplast Unggul 出品 PET CHEM 1 L（材质：PET）。加厚耐化级 PET 农用包装瓶（可选深蓝或避光琥珀色），有效阻隔紫外线并安全盛装液体肥料。",
    "subCategoryLabel": "PET 透明包装瓶、罐与易拉罐 · PET 农化与液体肥料专业瓶 (PET Chem)"
  },
  "bio-075-pet-chem-500-ml": {
    "name": "PET CHEM 500 ml · PET 农化肥料瓶",
    "description": "PT Bioplast Unggul 出品 PET CHEM 500 ml（材质：PET）。加厚耐化级 PET 农用包装瓶（可选深蓝或避光琥珀色），有效阻隔紫外线并安全盛装液体肥料。",
    "subCategoryLabel": "PET 透明包装瓶、罐与易拉罐 · PET 农化与液体肥料专业瓶 (PET Chem)"
  },
  "bio-076-pet-chem-250-ml": {
    "name": "PET CHEM 250 ml · PET 农化肥料瓶",
    "description": "PT Bioplast Unggul 出品 PET CHEM 250 ml（材质：PET）。加厚耐化级 PET 农用包装瓶（可选深蓝或避光琥珀色），有效阻隔紫外线并安全盛装液体肥料。",
    "subCategoryLabel": "PET 透明包装瓶、罐与易拉罐 · PET 农化与液体肥料专业瓶 (PET Chem)"
  },
  "bio-077-pet-chem-100-ml": {
    "name": "PET CHEM 100 ml · PET 农化肥料瓶",
    "description": "PT Bioplast Unggul 出品 PET CHEM 100 ml（材质：PET）。加厚耐化级 PET 农用包装瓶（可选深蓝或避光琥珀色），有效阻隔紫外线并安全盛装液体肥料。",
    "subCategoryLabel": "PET 透明包装瓶、罐与易拉罐 · PET 农化与液体肥料专业瓶 (PET Chem)"
  },
  "bio-078-pet-chem-1-l-nd": {
    "name": "PET CHEM 1 L ND · PET 农化肥料瓶",
    "description": "PT Bioplast Unggul 出品 PET CHEM 1 L ND（材质：PET）。加厚耐化级 PET 农用包装瓶（可选深蓝或避光琥珀色），有效阻隔紫外线并安全盛装液体肥料。",
    "subCategoryLabel": "PET 透明包装瓶、罐与易拉罐 · PET 农化与液体肥料专业瓶 (PET Chem)"
  },
  "bio-079-pet-chem-500-ml-nd": {
    "name": "PET CHEM 500 ml ND · PET 农化肥料瓶",
    "description": "PT Bioplast Unggul 出品 PET CHEM 500 ml ND（材质：PET）。加厚耐化级 PET 农用包装瓶（可选深蓝或避光琥珀色），有效阻隔紫外线并安全盛装液体肥料。",
    "subCategoryLabel": "PET 透明包装瓶、罐与易拉罐 · PET 农化与液体肥料专业瓶 (PET Chem)"
  },
  "bio-080-pet-chem-250-ml-nd": {
    "name": "PET CHEM 250 ml ND · PET 农化肥料瓶",
    "description": "PT Bioplast Unggul 出品 PET CHEM 250 ml ND（材质：PET）。加厚耐化级 PET 农用包装瓶（可选深蓝或避光琥珀色），有效阻隔紫外线并安全盛装液体肥料。",
    "subCategoryLabel": "PET 透明包装瓶、罐与易拉罐 · PET 农化与液体肥料专业瓶 (PET Chem)"
  },
  "bio-081-pet-chem-100-ml-nd": {
    "name": "PET CHEM 100 ml ND · PET 农化肥料瓶",
    "description": "PT Bioplast Unggul 出品 PET CHEM 100 ml ND（材质：PET）。加厚耐化级 PET 农用包装瓶（可选深蓝或避光琥珀色），有效阻隔紫外线并安全盛装液体肥料。",
    "subCategoryLabel": "PET 透明包装瓶、罐与易拉罐 · PET 农化与液体肥料专业瓶 (PET Chem)"
  },
  "bio-082-jerigen-hdpe-ch-32-5-lt-biru": {
    "name": "Jerigen HDPE CH 32.5 Liter Biru · HDPE 大型耐酸碱化工桶",
    "description": "PT Bioplast Unggul 出品 Jerigen HDPE CH 32.5 Liter Biru（材质：HDPE）。工业重型及双层防渗漏 HDPE 大桶（CH-B / MC 系列），专为高浓度化工助剂、农用肥料与散装食品打造。",
    "subCategoryLabel": "HDPE 高密度容器与化工桶 · 大号耐酸碱化工 HDPE 塑料桶 (16.5–32.5 L)"
  },
  "bio-083-jerigen-hdpe-ch-b-30-lt-biru-double-": {
    "name": "Jerigen HDPE CH B 30 Liter Biru Double Layer · HDPE 大型耐酸碱化工桶",
    "description": "PT Bioplast Unggul 出品 Jerigen HDPE CH B 30 Liter Biru Double Layer（材质：HDPE）。工业重型及双层防渗漏 HDPE 大桶（CH-B / MC 系列），专为高浓度化工助剂、农用肥料与散装食品打造。",
    "subCategoryLabel": "HDPE 高密度容器与化工桶 · 大号耐酸碱化工 HDPE 塑料桶 (16.5–32.5 L)"
  },
  "bio-084-jerigen-hdpe-ch-b-25-lt-biru": {
    "name": "Jerigen HDPE CH B 25 Liter Biru · HDPE 大型耐酸碱化工桶",
    "description": "PT Bioplast Unggul 出品 Jerigen HDPE CH B 25 Liter Biru（材质：HDPE）。工业重型及双层防渗漏 HDPE 大桶（CH-B / MC 系列），专为高浓度化工助剂、农用肥料与散装食品打造。",
    "subCategoryLabel": "HDPE 高密度容器与化工桶 · 大号耐酸碱化工 HDPE 塑料桶 (16.5–32.5 L)"
  },
  "bio-085-jerigen-hdpe-ch-b-20-lt-biru": {
    "name": "Jerigen HDPE CH B 20 Liter Biru · HDPE 大型耐酸碱化工桶",
    "description": "PT Bioplast Unggul 出品 Jerigen HDPE CH B 20 Liter Biru（材质：HDPE）。工业重型及双层防渗漏 HDPE 大桶（CH-B / MC 系列），专为高浓度化工助剂、农用肥料与散装食品打造。",
    "subCategoryLabel": "HDPE 高密度容器与化工桶 · 大号耐酸碱化工 HDPE 塑料桶 (16.5–32.5 L)"
  },
  "bio-086-jerigen-hdpe-mc-22-lt-nat": {
    "name": "Jerigen HDPE MC 22 Liter NAT · HDPE 大型耐酸碱化工桶",
    "description": "PT Bioplast Unggul 出品 Jerigen HDPE MC 22 Liter NAT（材质：HDPE）。工业重型及双层防渗漏 HDPE 大桶（CH-B / MC 系列），专为高浓度化工助剂、农用肥料与散装食品打造。",
    "subCategoryLabel": "HDPE 高密度容器与化工桶 · 大号耐酸碱化工 HDPE 塑料桶 (16.5–32.5 L)"
  },
  "bio-087-jerigen-hdpe-22-lt-handle-a-b-nat": {
    "name": "Jerigen HDPE 22 Liter Handle A/b NAT · HDPE 大型耐酸碱化工桶",
    "description": "PT Bioplast Unggul 出品 Jerigen HDPE 22 Liter Handle A/b NAT（材质：HDPE）。工业重型及双层防渗漏 HDPE 大桶（CH-B / MC 系列），专为高浓度化工助剂、农用肥料与散装食品打造。",
    "subCategoryLabel": "HDPE 高密度容器与化工桶 · 大号耐酸碱化工 HDPE 塑料桶 (16.5–32.5 L)"
  },
  "bio-088-jerigen-hdpe-mc-20-lt-nat": {
    "name": "Jerigen HDPE MC 20 Liter NAT · HDPE 大型耐酸碱化工桶",
    "description": "PT Bioplast Unggul 出品 Jerigen HDPE MC 20 Liter NAT（材质：HDPE）。工业重型及双层防渗漏 HDPE 大桶（CH-B / MC 系列），专为高浓度化工助剂、农用肥料与散装食品打造。",
    "subCategoryLabel": "HDPE 高密度容器与化工桶 · 大号耐酸碱化工 HDPE 塑料桶 (16.5–32.5 L)"
  },
  "bio-089-jerigen-hdpe-16-5-kg-nat": {
    "name": "Jerigen HDPE 16.5 kg NAT · HDPE 大型耐酸碱化工桶",
    "description": "PT Bioplast Unggul 出品 Jerigen HDPE 16.5 kg NAT（材质：HDPE）。工业重型及双层防渗漏 HDPE 大桶（CH-B / MC 系列），专为高浓度化工助剂、农用肥料与散装食品打造。",
    "subCategoryLabel": "HDPE 高密度容器与化工桶 · 大号耐酸碱化工 HDPE 塑料桶 (16.5–32.5 L)"
  },
  "bio-090-jerigen-hdpe-olie-5-lt-nat": {
    "name": "Jerigen HDPE OLIE 5 Liter NAT · HDPE 4–5 L 中型塑料桶",
    "description": "PT Bioplast Unggul 出品 Jerigen HDPE OLIE 5 Liter NAT（材质：HDPE）。配有内外双层密封盖的中型 HDPE 手提桶，耐腐蚀抗冲击，适用食用糖浆、清洗液及润滑油包装。",
    "subCategoryLabel": "HDPE 高密度容器与化工桶 · 中号 HDPE 手提塑料桶 (4–5 L)"
  },
  "bio-091-jerigen-hdpe-mge-5-lt-nat": {
    "name": "Jerigen HDPE MGE 5 Liter NAT · HDPE 4–5 L 中型塑料桶",
    "description": "PT Bioplast Unggul 出品 Jerigen HDPE MGE 5 Liter NAT（材质：HDPE）。配有内外双层密封盖的中型 HDPE 手提桶，耐腐蚀抗冲击，适用食用糖浆、清洗液及润滑油包装。",
    "subCategoryLabel": "HDPE 高密度容器与化工桶 · 中号 HDPE 手提塑料桶 (4–5 L)"
  },
  "bio-092-jerigen-hdpe-kotak-5-lt-nat": {
    "name": "Jerigen HDPE Kotak 5 Liter NAT · HDPE 4–5 L 中型塑料桶",
    "description": "PT Bioplast Unggul 出品 Jerigen HDPE Kotak 5 Liter NAT（材质：HDPE）。配有内外双层密封盖的中型 HDPE 手提桶，耐腐蚀抗冲击，适用食用糖浆、清洗液及润滑油包装。",
    "subCategoryLabel": "HDPE 高密度容器与化工桶 · 中号 HDPE 手提塑料桶 (4–5 L)"
  },
  "bio-093-jerigen-hdpe-hexa-5-lt-nat": {
    "name": "Jerigen HDPE HEXA 5 Liter NAT · HDPE 4–5 L 中型塑料桶",
    "description": "PT Bioplast Unggul 出品 Jerigen HDPE HEXA 5 Liter NAT（材质：HDPE）。配有内外双层密封盖的中型 HDPE 手提桶，耐腐蚀抗冲击，适用食用糖浆、清洗液及润滑油包装。",
    "subCategoryLabel": "HDPE 高密度容器与化工桶 · 中号 HDPE 手提塑料桶 (4–5 L)"
  },
  "bio-094-jerigen-hdpe-5-lt-nat": {
    "name": "Jerigen HDPE 5 Liter NAT · HDPE 4–5 L 中型塑料桶",
    "description": "PT Bioplast Unggul 出品 Jerigen HDPE 5 Liter NAT（材质：HDPE）。配有内外双层密封盖的中型 HDPE 手提桶，耐腐蚀抗冲击，适用食用糖浆、清洗液及润滑油包装。",
    "subCategoryLabel": "HDPE 高密度容器与化工桶 · 中号 HDPE 手提塑料桶 (4–5 L)"
  },
  "bio-095-jerigen-hdpe-4-lt-olie-biru": {
    "name": "Jerigen HDPE 4 Liter OLIE Biru · HDPE 4–5 L 中型塑料桶",
    "description": "PT Bioplast Unggul 出品 Jerigen HDPE 4 Liter OLIE Biru（材质：HDPE）。配有内外双层密封盖的中型 HDPE 手提桶，耐腐蚀抗冲击，适用食用糖浆、清洗液及润滑油包装。",
    "subCategoryLabel": "HDPE 高密度容器与化工桶 · 中号 HDPE 手提塑料桶 (4–5 L)"
  },
  "bio-096-jerigen-hdpe-4-lt-hs-nat": {
    "name": "Jerigen HDPE 4 Liter HS NAT · HDPE 4–5 L 中型塑料桶",
    "description": "PT Bioplast Unggul 出品 Jerigen HDPE 4 Liter HS NAT（材质：HDPE）。配有内外双层密封盖的中型 HDPE 手提桶，耐腐蚀抗冲击，适用食用糖浆、清洗液及润滑油包装。",
    "subCategoryLabel": "HDPE 高密度容器与化工桶 · 中号 HDPE 手提塑料桶 (4–5 L)"
  },
  "bio-097-jerigen-hdpe-4-lt-nat": {
    "name": "Jerigen HDPE 4 Liter NAT · HDPE 4–5 L 中型塑料桶",
    "description": "PT Bioplast Unggul 出品 Jerigen HDPE 4 Liter NAT（材质：HDPE）。配有内外双层密封盖的中型 HDPE 手提桶，耐腐蚀抗冲击，适用食用糖浆、清洗液及润滑油包装。",
    "subCategoryLabel": "HDPE 高密度容器与化工桶 · 中号 HDPE 手提塑料桶 (4–5 L)"
  },
  "bio-098-jerigen-hdpe-2-lt-nat": {
    "name": "Jerigen HDPE 2 Liter NAT · HDPE 小型瓶/桶",
    "description": "PT Bioplast Unggul 出品 Jerigen HDPE 2 Liter NAT（材质：HDPE）。采用原生高密度聚乙烯 (HDPE) 吹塑而成，通过 FDA 及食品迁移测试，适合蜂蜜、果汁、机油及农化试剂。",
    "subCategoryLabel": "HDPE 高密度容器与化工桶 · 小号 HDPE 瓶与便携桶"
  },
  "bio-099-jerigen-hdpe-1-lt-tinggi-nat": {
    "name": "Jerigen HDPE 1 Liter Tinggi NAT · HDPE 小型瓶/桶",
    "description": "PT Bioplast Unggul 出品 Jerigen HDPE 1 Liter Tinggi NAT（材质：HDPE）。采用原生高密度聚乙烯 (HDPE) 吹塑而成，通过 FDA 及食品迁移测试，适合蜂蜜、果汁、机油及农化试剂。",
    "subCategoryLabel": "HDPE 高密度容器与化工桶 · 小号 HDPE 瓶与便携桶"
  },
  "bio-100-jerigen-hdpe-1-lt-lebar-nat": {
    "name": "Jerigen HDPE 1 Liter Lebar NAT · HDPE 小型瓶/桶",
    "description": "PT Bioplast Unggul 出品 Jerigen HDPE 1 Liter Lebar NAT（材质：HDPE）。采用原生高密度聚乙烯 (HDPE) 吹塑而成，通过 FDA 及食品迁移测试，适合蜂蜜、果汁、机油及农化试剂。",
    "subCategoryLabel": "HDPE 高密度容器与化工桶 · 小号 HDPE 瓶与便携桶"
  },
  "bio-101-jerigen-hdpe-1-2-lt-nat": {
    "name": "Jerigen HDPE 1/2 Liter NAT · HDPE 小型瓶/桶",
    "description": "PT Bioplast Unggul 出品 Jerigen HDPE 1/2 Liter NAT（材质：HDPE）。采用原生高密度聚乙烯 (HDPE) 吹塑而成，通过 FDA 及食品迁移测试，适合蜂蜜、果汁、机油及农化试剂。",
    "subCategoryLabel": "HDPE 高密度容器与化工桶 · 小号 HDPE 瓶与便携桶"
  },
  "bio-102-botol-hdpe-kotak-1-2-kg-pss": {
    "name": "Botol HDPE Kotak 1/2 kg PSS · HDPE 小型瓶/桶",
    "description": "PT Bioplast Unggul 出品 Botol HDPE Kotak 1/2 kg PSS（材质：HDPE）。采用原生高密度聚乙烯 (HDPE) 吹塑而成，通过 FDA 及食品迁移测试，适合蜂蜜、果汁、机油及农化试剂。",
    "subCategoryLabel": "HDPE 高密度容器与化工桶 · 小号 HDPE 瓶与便携桶"
  },
  "bio-103-botol-hdpe-kotak-1-kg-pss": {
    "name": "Botol HDPE Kotak 1 kg PSS · HDPE 小型瓶/桶",
    "description": "PT Bioplast Unggul 出品 Botol HDPE Kotak 1 kg PSS（材质：HDPE）。采用原生高密度聚乙烯 (HDPE) 吹塑而成，通过 FDA 及食品迁移测试，适合蜂蜜、果汁、机油及农化试剂。",
    "subCategoryLabel": "HDPE 高密度容器与化工桶 · 小号 HDPE 瓶与便携桶"
  },
  "bio-104-botol-hdpe-1-lt-pegangan-pss": {
    "name": "Botol HDPE 1 Liter Pegangan PSS · HDPE 小型瓶/桶",
    "description": "PT Bioplast Unggul 出品 Botol HDPE 1 Liter Pegangan PSS（材质：HDPE）。采用原生高密度聚乙烯 (HDPE) 吹塑而成，通过 FDA 及食品迁移测试，适合蜂蜜、果汁、机油及农化试剂。",
    "subCategoryLabel": "HDPE 高密度容器与化工桶 · 小号 HDPE 瓶与便携桶"
  },
  "bio-105-botol-hdpe-1-lt-tinggi-pss": {
    "name": "Botol HDPE 1 Liter Tinggi PSS · HDPE 小型瓶/桶",
    "description": "PT Bioplast Unggul 出品 Botol HDPE 1 Liter Tinggi PSS（材质：HDPE）。采用原生高密度聚乙烯 (HDPE) 吹塑而成，通过 FDA 及食品迁移测试，适合蜂蜜、果汁、机油及农化试剂。",
    "subCategoryLabel": "HDPE 高密度容器与化工桶 · 小号 HDPE 瓶与便携桶"
  },
  "bio-106-botol-hdpe-500-ml-tbg-pss": {
    "name": "Botol HDPE 500 ml TBG PSS · HDPE 小型瓶/桶",
    "description": "PT Bioplast Unggul 出品 Botol HDPE 500 ml TBG PSS（材质：HDPE）。采用原生高密度聚乙烯 (HDPE) 吹塑而成，通过 FDA 及食品迁移测试，适合蜂蜜、果汁、机油及农化试剂。",
    "subCategoryLabel": "HDPE 高密度容器与化工桶 · 小号 HDPE 瓶与便携桶"
  },
  "bio-107-botol-hdpe-1-lt-tbg": {
    "name": "Botol HDPE 1 Liter TBG · HDPE 小型瓶/桶",
    "description": "PT Bioplast Unggul 出品 Botol HDPE 1 Liter TBG（材质：HDPE）。采用原生高密度聚乙烯 (HDPE) 吹塑而成，通过 FDA 及食品迁移测试，适合蜂蜜、果汁、机油及农化试剂。",
    "subCategoryLabel": "HDPE 高密度容器与化工桶 · 小号 HDPE 瓶与便携桶"
  },
  "bio-108-botol-hdpe-1-lt-olie-hitam": {
    "name": "Botol HDPE 1 Liter OLIE Hitam · HDPE 小型瓶/桶",
    "description": "PT Bioplast Unggul 出品 Botol HDPE 1 Liter OLIE Hitam（材质：HDPE）。采用原生高密度聚乙烯 (HDPE) 吹塑而成，通过 FDA 及食品迁移测试，适合蜂蜜、果汁、机油及农化试剂。",
    "subCategoryLabel": "HDPE 高密度容器与化工桶 · 小号 HDPE 瓶与便携桶"
  },
  "bio-109-botol-hdpe-m-1250-mlebar-nat": {
    "name": "Botol HDPE M 1250 Mulut Lebar NAT · HDPE 小型瓶/桶",
    "description": "PT Bioplast Unggul 出品 Botol HDPE M 1250 Mulut Lebar NAT（材质：HDPE）。采用原生高密度聚乙烯 (HDPE) 吹塑而成，通过 FDA 及食品迁移测试，适合蜂蜜、果汁、机油及农化试剂。",
    "subCategoryLabel": "HDPE 高密度容器与化工桶 · 小号 HDPE 瓶与便携桶"
  },
  "bio-110-botol-hdpe-m-1000-mulut-lebar-ps": {
    "name": "Botol HDPE M 1000 Mulut Lebar PSS · HDPE 小型瓶/桶",
    "description": "PT Bioplast Unggul 出品 Botol HDPE M 1000 Mulut Lebar PSS（材质：HDPE）。采用原生高密度聚乙烯 (HDPE) 吹塑而成，通过 FDA 及食品迁移测试，适合蜂蜜、果汁、机油及农化试剂。",
    "subCategoryLabel": "HDPE 高密度容器与化工桶 · 小号 HDPE 瓶与便携桶"
  },
  "bio-111-botol-hdpe-m-1000-mulut-kecil-pss": {
    "name": "Botol HDPE M 1000 Mulut Kecil PSS · HDPE 小型瓶/桶",
    "description": "PT Bioplast Unggul 出品 Botol HDPE M 1000 Mulut Kecil PSS（材质：HDPE）。采用原生高密度聚乙烯 (HDPE) 吹塑而成，通过 FDA 及食品迁移测试，适合蜂蜜、果汁、机油及农化试剂。",
    "subCategoryLabel": "HDPE 高密度容器与化工桶 · 小号 HDPE 瓶与便携桶"
  },
  "bio-112-botol-hdpe-m-500-pss": {
    "name": "Botol HDPE M 500 PSS · HDPE 小型瓶/桶",
    "description": "PT Bioplast Unggul 出品 Botol HDPE M 500 PSS（材质：HDPE）。采用原生高密度聚乙烯 (HDPE) 吹塑而成，通过 FDA 及食品迁移测试，适合蜂蜜、果汁、机油及农化试剂。",
    "subCategoryLabel": "HDPE 高密度容器与化工桶 · 小号 HDPE 瓶与便携桶"
  },
  "bio-113-botol-hdpe-m-250-pss": {
    "name": "Botol HDPE M 250 PSS · HDPE 小型瓶/桶",
    "description": "PT Bioplast Unggul 出品 Botol HDPE M 250 PSS（材质：HDPE）。采用原生高密度聚乙烯 (HDPE) 吹塑而成，通过 FDA 及食品迁移测试，适合蜂蜜、果汁、机油及农化试剂。",
    "subCategoryLabel": "HDPE 高密度容器与化工桶 · 小号 HDPE 瓶与便携桶"
  },
  "bio-114-botol-hdpe-m-100-pss": {
    "name": "Botol HDPE M 100 PSS · HDPE 小型瓶/桶",
    "description": "PT Bioplast Unggul 出品 Botol HDPE M 100 PSS（材质：HDPE）。采用原生高密度聚乙烯 (HDPE) 吹塑而成，通过 FDA 及食品迁移测试，适合蜂蜜、果汁、机油及农化试剂。",
    "subCategoryLabel": "HDPE 高密度容器与化工桶 · 小号 HDPE 瓶与便携桶"
  },
  "bio-115-pail-pp-eco-20-lt-pk": {
    "name": "Pail PP Eco 20 Liter PK · PP 重型大桶",
    "description": "PT Bioplast Unggul 出品 Pail PP Eco 20 Liter PK（材质：PP）。重型加厚原生 PP 工业圆桶（支持防漏密封盖与 Pull-Up 倾倒嘴），专为化工、涂料与大宗食品研发。",
    "subCategoryLabel": "PP 塑料桶与工业圆罐 · 大号 PP 重型涂料与化工桶"
  },
  "bio-116-pail-pp-u-20-lt-kuning-pull-up": {
    "name": "Pail PP U 20 Liter Kuning Pull Up · PP 重型大桶",
    "description": "PT Bioplast Unggul 出品 Pail PP U 20 Liter Kuning Pull Up（材质：PP）。重型加厚原生 PP 工业圆桶（支持防漏密封盖与 Pull-Up 倾倒嘴），专为化工、涂料与大宗食品研发。",
    "subCategoryLabel": "PP 塑料桶与工业圆罐 · 大号 PP 重型涂料与化工桶"
  },
  "bio-117-pail-pp-u-20-lt-hitam-pull-up": {
    "name": "Pail PP U 20 Liter Hitam Pull Up · PP 重型大桶",
    "description": "PT Bioplast Unggul 出品 Pail PP U 20 Liter Hitam Pull Up（材质：PP）。重型加厚原生 PP 工业圆桶（支持防漏密封盖与 Pull-Up 倾倒嘴），专为化工、涂料与大宗食品研发。",
    "subCategoryLabel": "PP 塑料桶与工业圆罐 · 大号 PP 重型涂料与化工桶"
  },
  "bio-118-pail-pp-u-20-lt-biru-pull-up": {
    "name": "Pail PP U 20 Liter Biru Pull Up · PP 重型大桶",
    "description": "PT Bioplast Unggul 出品 Pail PP U 20 Liter Biru Pull Up（材质：PP）。重型加厚原生 PP 工业圆桶（支持防漏密封盖与 Pull-Up 倾倒嘴），专为化工、涂料与大宗食品研发。",
    "subCategoryLabel": "PP 塑料桶与工业圆罐 · 大号 PP 重型涂料与化工桶"
  },
  "bio-119-pail-pp-u-20-lt-pk-pull-up": {
    "name": "Pail PP U 20 Liter PK Pull Up · PP 重型大桶",
    "description": "PT Bioplast Unggul 出品 Pail PP U 20 Liter PK Pull Up（材质：PP）。重型加厚原生 PP 工业圆桶（支持防漏密封盖与 Pull-Up 倾倒嘴），专为化工、涂料与大宗食品研发。",
    "subCategoryLabel": "PP 塑料桶与工业圆罐 · 大号 PP 重型涂料与化工桶"
  },
  "bio-120-pail-pp-u-20-lt-kuning": {
    "name": "Pail PP U 20 Liter Kuning · PP 重型大桶",
    "description": "PT Bioplast Unggul 出品 Pail PP U 20 Liter Kuning（材质：PP）。重型加厚原生 PP 工业圆桶（支持防漏密封盖与 Pull-Up 倾倒嘴），专为化工、涂料与大宗食品研发。",
    "subCategoryLabel": "PP 塑料桶与工业圆罐 · 大号 PP 重型涂料与化工桶"
  },
  "bio-121-pail-pp-u-20-lt-abu-abu": {
    "name": "Pail PP U 20 Liter Abu-abu · PP 重型大桶",
    "description": "PT Bioplast Unggul 出品 Pail PP U 20 Liter Abu-abu（材质：PP）。重型加厚原生 PP 工业圆桶（支持防漏密封盖与 Pull-Up 倾倒嘴），专为化工、涂料与大宗食品研发。",
    "subCategoryLabel": "PP 塑料桶与工业圆罐 · 大号 PP 重型涂料与化工桶"
  },
  "bio-122-pail-pp-u-20-lt-hitam": {
    "name": "Pail PP U 20 Liter Hitam · PP 重型大桶",
    "description": "PT Bioplast Unggul 出品 Pail PP U 20 Liter Hitam（材质：PP）。重型加厚原生 PP 工业圆桶（支持防漏密封盖与 Pull-Up 倾倒嘴），专为化工、涂料与大宗食品研发。",
    "subCategoryLabel": "PP 塑料桶与工业圆罐 · 大号 PP 重型涂料与化工桶"
  },
  "bio-123-pail-pp-u-20-lt-biru": {
    "name": "Pail PP U 20 Liter Biru · PP 重型大桶",
    "description": "PT Bioplast Unggul 出品 Pail PP U 20 Liter Biru（材质：PP）。重型加厚原生 PP 工业圆桶（支持防漏密封盖与 Pull-Up 倾倒嘴），专为化工、涂料与大宗食品研发。",
    "subCategoryLabel": "PP 塑料桶与工业圆罐 · 大号 PP 重型涂料与化工桶"
  },
  "bio-124-pail-pp-u-20-lt-pk": {
    "name": "Pail PP U 20 Liter PK · PP 重型大桶",
    "description": "PT Bioplast Unggul 出品 Pail PP U 20 Liter PK（材质：PP）。重型加厚原生 PP 工业圆桶（支持防漏密封盖与 Pull-Up 倾倒嘴），专为化工、涂料与大宗食品研发。",
    "subCategoryLabel": "PP 塑料桶与工业圆罐 · 大号 PP 重型涂料与化工桶"
  },
  "bio-125-pail-pp-das-18-lt-pk": {
    "name": "Pail PP DAS 18 Liter PK · PP 重型大桶",
    "description": "PT Bioplast Unggul 出品 Pail PP DAS 18 Liter PK（材质：PP）。重型加厚原生 PP 工业圆桶（支持防漏密封盖与 Pull-Up 倾倒嘴），专为化工、涂料与大宗食品研发。",
    "subCategoryLabel": "PP 塑料桶与工业圆罐 · 大号 PP 重型涂料与化工桶"
  },
  "bio-126-pail-pp-eco-15-lt-pk": {
    "name": "Pail PP Eco 15 Liter PK · PP 重型大桶",
    "description": "PT Bioplast Unggul 出品 Pail PP Eco 15 Liter PK（材质：PP）。重型加厚原生 PP 工业圆桶（支持防漏密封盖与 Pull-Up 倾倒嘴），专为化工、涂料与大宗食品研发。",
    "subCategoryLabel": "PP 塑料桶与工业圆罐 · 大号 PP 重型涂料与化工桶"
  },
  "bio-127-pail-pp-u-10-lt-kuning": {
    "name": "Pail PP U 10 Liter Kuning · PP 重型大桶",
    "description": "PT Bioplast Unggul 出品 Pail PP U 10 Liter Kuning（材质：PP）。重型加厚原生 PP 工业圆桶（支持防漏密封盖与 Pull-Up 倾倒嘴），专为化工、涂料与大宗食品研发。",
    "subCategoryLabel": "PP 塑料桶与工业圆罐 · 大号 PP 重型涂料与化工桶"
  },
  "bio-128-pail-pp-u-10-lt-pk": {
    "name": "Pail PP U 10 Liter PK · PP 重型大桶",
    "description": "PT Bioplast Unggul 出品 Pail PP U 10 Liter PK（材质：PP）。重型加厚原生 PP 工业圆桶（支持防漏密封盖与 Pull-Up 倾倒嘴），专为化工、涂料与大宗食品研发。",
    "subCategoryLabel": "PP 塑料桶与工业圆罐 · 大号 PP 重型涂料与化工桶"
  },
  "bio-129-pail-pp-5-lt-putih-bl-no-seal": {
    "name": "Pail PP 5 Liter Putih BL No Seal · PP 中型塑料桶",
    "description": "PT Bioplast Unggul 出品 Pail PP 5 Liter Putih BL No Seal（材质：PP）。采用高纯度原生 PP 树脂成型，抗跌落密封性佳，广泛适配涂料、胶粘剂、食用油脂与食品配料。",
    "subCategoryLabel": "PP 塑料桶与工业圆罐 · 中号 PP 工业手提桶"
  },
  "bio-130-pail-pp-u-4-lt-pk": {
    "name": "Pail PP U 4 Liter PK · PP 中型塑料桶",
    "description": "PT Bioplast Unggul 出品 Pail PP U 4 Liter PK（材质：PP）。采用高纯度原生 PP 树脂成型，抗跌落密封性佳，广泛适配涂料、胶粘剂、食用油脂与食品配料。",
    "subCategoryLabel": "PP 塑料桶与工业圆罐 · 中号 PP 工业手提桶"
  },
  "bio-131-galon-pp-u-4-lt-pk": {
    "name": "Galon PP U 4 Liter PK · PP 中型塑料桶",
    "description": "PT Bioplast Unggul 出品 Galon PP U 4 Liter PK（材质：PP）。采用高纯度原生 PP 树脂成型，抗跌落密封性佳，广泛适配涂料、胶粘剂、食用油脂与食品配料。",
    "subCategoryLabel": "PP 塑料桶与工业圆罐 · 中号 PP 工业手提桶"
  },
  "bio-132-galon-pp-eco-4-lt": {
    "name": "Galon PP Eco 4 Liter · PP 中型塑料桶",
    "description": "PT Bioplast Unggul 出品 Galon PP Eco 4 Liter（材质：PP）。采用高纯度原生 PP 树脂成型，抗跌落密封性佳，广泛适配涂料、胶粘剂、食用油脂与食品配料。",
    "subCategoryLabel": "PP 塑料桶与工业圆罐 · 中号 PP 工业手提桶"
  },
  "bio-133-galon-pp-u-25-lt-pk": {
    "name": "Galon PP U 2,5 Liter PK · PP 中型塑料桶",
    "description": "PT Bioplast Unggul 出品 Galon PP U 2,5 Liter PK（材质：PP）。采用高纯度原生 PP 树脂成型，抗跌落密封性佳，广泛适配涂料、胶粘剂、食用油脂与食品配料。",
    "subCategoryLabel": "PP 塑料桶与工业圆罐 · 中号 PP 工业手提桶"
  },
  "bio-134-pail-pp-u-1-lt-bening": {
    "name": "Pail PP U 1 Liter Bening · PP 小型圆桶/圆罐",
    "description": "PT Bioplast Unggul 出品 Pail PP U 1 Liter Bening（材质：PP）。采用 100% 原生聚丙烯 (PP) 粒子制造，符合食品接触与清真标准，适用于黄油、冰淇淋、果酱及内墙涂料。",
    "subCategoryLabel": "PP 塑料桶与工业圆罐 · 小号 PP 圆桶与圆罐"
  }
},
};
