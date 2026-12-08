import type { GalleryProductItem } from "./asiaGroupData";

export type AspraCategoryId =
  | "botol-horeka"
  | "botol-minyak"
  | "cosmetic-and-pharmacy-packaging"
  | "chemical-and-lubricant-packaging"
  | "petcan"
  | "toples"
  | "galon-air"
  | "pail"
  | "cap"
  | "lain-lain";

export interface AspraCategoryMeta {
  id: AspraCategoryId;
  count: number;
  primaryCount: number;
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

export interface AspraProductLocalization {
  name: string;
  description: string;
  subCategoryLabel?: string;
}

/**
 * 10 Sub-Kategori Resmi PT Asia Pramulia Tbk (ASPRA)
 * Sumber: https://asiapramulia.com/id/
 * Total: 180 SKU lengkap (tanpa ada produk yang terlewat).
 */
export const ASPRA_CATEGORIES: AspraCategoryMeta[] = [
  {
    "id": "botol-horeka",
    "count": 47,
    "primaryCount": 47,
    "name": {
      "id": "Kemasan Horeka",
      "en": "Horeca Packaging",
      "zh": "餐饮与水饮包装 (Horeca)"
    },
    "subtitle": {
      "id": "Botol PET minuman kopi, teh, jus, susu, madu, saus & kebutuhan Horeca",
      "en": "PET bottles for coffee, tea, juices, dairy, syrups, honey, and Horeca beverages",
      "zh": "适用于咖啡、茶饮、果汁、乳品、蜂蜜、酱料及餐饮渠道的食品级 PET 瓶"
    }
  },
  {
    "id": "botol-minyak",
    "count": 24,
    "primaryCount": 17,
    "name": {
      "id": "Kemasan Minyak",
      "en": "Cooking Oil Packaging",
      "zh": "食用油包装容器"
    },
    "subtitle": {
      "id": "Botol minyak goreng PET (250 ml–5 L) serta jerigen curah untuk minyak nabati",
      "en": "Food-grade PET cooking oil bottles (250 ml–5 L) and bulk oil jerrycans",
      "zh": "食品级 PET 食用油瓶 (250 ml–5 L) 及餐饮大宗食用油塑料桶"
    }
  },
  {
    "id": "cosmetic-and-pharmacy-packaging",
    "count": 7,
    "primaryCount": 7,
    "name": {
      "id": "Kemasan Perawatan Pribadi",
      "en": "Personal Care & Pharmacy",
      "zh": "个护、美妆与医药包装"
    },
    "subtitle": {
      "id": "Botol lotion, hand sanitizer, spray, kapsul, vitamin & pot lulur higienis",
      "en": "Lotion, sanitizer, spray, pharma capsule/vitamin bottles, and cream jars",
      "zh": "洁净乳液瓶、喷雾瓶、洗手液泵瓶、保健胶囊药瓶与磨砂膏霜盒"
    }
  },
  {
    "id": "chemical-and-lubricant-packaging",
    "count": 15,
    "primaryCount": 15,
    "name": {
      "id": "Kemasan Bahan Kimia dan Pelumas",
      "en": "Chemical & Lubricant Packaging",
      "zh": "化工、农化与润滑油包装"
    },
    "subtitle": {
      "id": "Botol deterjen, agrokimia/pupuk & jerigen HDPE tugas berat (500 ml–30 L)",
      "en": "Detergent, agrochemical, lubricant bottles & heavy-duty HDPE jerrycans (500 ml–30 L)",
      "zh": "洗涤剂、农化肥料、润滑油专用瓶及 500 ml–30 L 耐化学腐蚀 HDPE 塑料桶"
    }
  },
  {
    "id": "petcan",
    "count": 23,
    "primaryCount": 22,
    "name": {
      "id": "Kaleng PET",
      "en": "PET Cans",
      "zh": "PET 透明易拉罐"
    },
    "subtitle": {
      "id": "PET Can & PP Can bening dengan tutup aluminium easy-open untuk F&B dan snack",
      "en": "Crystal-clear PET & PP cans with aluminium easy-open lids for beverages & snacks",
      "zh": "高透明 PET/PP 易拉罐（配铝制易拉盖），广泛适配现制茶饮与烘焙零食"
    }
  },
  {
    "id": "toples",
    "count": 36,
    "primaryCount": 36,
    "name": {
      "id": "Kemasan Makanan / Biskuit",
      "en": "Food & Biscuit Jars",
      "zh": "食品、饼干与调味品罐"
    },
    "subtitle": {
      "id": "Toples bumbu, sambal, madu, rempah, cookies, astor & makanan ringan kedap udara",
      "en": "Airtight PET jars for spices, chili, honey, biscuits, cookies & festive treats",
      "zh": "防潮高透 PET 食品罐，涵盖香料、辣椒酱、蜂蜜、曲奇及威化脆卷罐"
    }
  },
  {
    "id": "galon-air",
    "count": 10,
    "primaryCount": 10,
    "name": {
      "id": "Galon Air dan Kemasan AMDK",
      "en": "Water Gallons & Bottled Water",
      "zh": "桶装水与饮用水 (AMDK) 包装"
    },
    "subtitle": {
      "id": "Galon PET BPA-Free 2 L–19 L, galon ulir, snap-on & galon guci berkran",
      "en": "BPA-Free PET water gallons (2 L–19 L), threaded, snap-cap & faucet dispenser jugs",
      "zh": "不含双酚A (BPA-Free) 的 2 L–19 L 食品级 PET 纯净水桶、螺口桶与带龙头水罐"
    }
  },
  {
    "id": "pail",
    "count": 7,
    "primaryCount": 7,
    "name": {
      "id": "Kemasan Cat",
      "en": "Paint Pails & Cans",
      "zh": "涂料桶与化工圆桶"
    },
    "subtitle": {
      "id": "Ember & kaleng cat PP tugas berat (1 kg hingga 25 kg) bersegel rapat",
      "en": "Heavy-duty PP paint pails and canisters (1 kg to 25 kg) with tight-seal lids",
      "zh": "1 kg 至 25 kg 高强度 PP 密封涂料桶与工业级塑料圆罐"
    }
  },
  {
    "id": "cap",
    "count": 12,
    "primaryCount": 12,
    "name": {
      "id": "Tutup Botol dan Toples",
      "en": "Bottle & Jar Closures",
      "zh": "瓶盖、调味翻盖与罐盖配件"
    },
    "subtitle": {
      "id": "Tutup long/short neck, fliptop, pull-up, tutup tabur bumbu & tutup toples",
      "en": "Long/short neck caps, fliptop, pull-up, spice shaker & wide-mouth jar lids",
      "zh": "长颈/短颈瓶盖、翻盖、推拉嘴盖、双孔撒粉盖及大口径广口罐盖"
    }
  },
  {
    "id": "lain-lain",
    "count": 7,
    "primaryCount": 7,
    "name": {
      "id": "Lainnya",
      "en": "Others (Machinery, Trays & Ends)",
      "zh": "其他配件、蛋托与封罐机械"
    },
    "subtitle": {
      "id": "Egg tray plastik, thinwall 750 ml, tutup EOE aluminium & mesin sealing kaleng",
      "en": "Plastic egg trays, thinwall containers, aluminium EOE lids & jar sealing machines",
      "zh": "耐用塑料鸡蛋托、一次性薄壁餐盒、铝制易拉盖与高速罐装封口机械"
    }
  }
];

export const ASPRA_PRODUCTS: GalleryProductItem[] = [
  {
    "id": "aspra-001-galon-round-5-liter",
    "name": "Galon Round 5 Liter",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "galon-air",
    "subCategoryLabel": "Galon Air dan Kemasan AMDK",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 324.0 ± 1.0 mm · Ø/L 171.0 ± 1.0 mm",
    "weight": "90.0 ± 3.0 gr",
    "description": "Galon bahan PET (Polyethylene Terephthalate) plastik. Cocok untuk AMDK. Bahan Food Grade dan BPA Free. Warna galon biru.",
    "image": "/images/produk-entitas/asiapramulia/001-galon-round-5-liter.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/galon-air/"
  },
  {
    "id": "aspra-002-galon-ulir-15-liter",
    "name": "Galon Ulir 15 Liter",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "galon-air",
    "subCategoryLabel": "Galon Air dan Kemasan AMDK",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 438.0 ± 2.0 mm · Ø/L 255.0 ± 5.0 mm",
    "weight": "270.0 ± 2.0 gr",
    "description": "Galon bahan PET (Polyethylene Terephthalate) plastik. Cocok untuk AMDK. Bahan Food Grade dan BPA Free. Warna galon biru.",
    "image": "/images/produk-entitas/asiapramulia/002-galon-ulir-15-liter.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/galon-air/"
  },
  {
    "id": "aspra-003-gallon-15l",
    "name": "Galon Snap 15 Liter",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "galon-air",
    "subCategoryLabel": "Galon Air dan Kemasan AMDK",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 450.0 ± 2.0 mm · Ø/L 255.0 ± 5.0 mm",
    "weight": "273.5 ± 2.0 gr",
    "description": "Galon bahan PET (Polyethylene Terephthalate) plastik. Cocok untuk AMDK. Bahan Food Grade dan BPA Free. Warna galon biru.",
    "image": "/images/produk-entitas/asiapramulia/003-galon-snap-15-liter.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/galon-air/"
  },
  {
    "id": "aspra-004-aluminium-easy-open-ends",
    "name": "Tutup Kaleng Aluminium (Easy Open Ends)",
    "category": "Toples & Kemasan Makanan",
    "subCategoryId": "lain-lain",
    "subCategoryIds": [
      "lain-lain",
      "petcan"
    ],
    "subCategoryLabel": "Lainnya",
    "material": "Aluminium",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "weight": "11 ± 1 gr",
    "description": "Produk penunjang kemasan industri Tutup Kaleng Aluminium (Easy Open Ends) (Aluminium) berkualitas tinggi dari lini produksi PT Asia Pramulia Tbk.",
    "image": "/images/produk-entitas/asiapramulia/004-aluminium-easy-open-ends.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/lain-lain/"
  },
  {
    "id": "aspra-005-toples-slim-460ml",
    "name": "Toples Slim 460 ml",
    "category": "Toples & Kemasan Makanan",
    "subCategoryId": "toples",
    "subCategoryLabel": "Kemasan Makanan / Biskuit",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 155 ± 1,5 mm · Ø/L 64,5 ± 0,5 mm",
    "weight": "32 ± 1 gr",
    "description": "Terbuat dari bahan plastik PET (Polyethylene Terephthalate). Cocok untuk makanan kemasan seperti permen, cokelat, biskuit, jelly dll. Bahan Food Grade. Warna toples bening. Harga sudah termasuk body dan tutup. Toples ini memiliki 2 pilihan tutup yaitu tutup centel (dengan pegangan) dan tutup langgeng (tanpa pegangan). Untuk informasi lebih lanjut, Anda dapat langsung menghubungi nomor Konsultan Penjualan & Pengemasan yang telah tercantum.",
    "image": "/images/produk-entitas/asiapramulia/005-toples-slim-460ml.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/toples/"
  },
  {
    "id": "aspra-006-toples-kendi-640ml",
    "name": "Toples Kendi 640 ml",
    "category": "Toples & Kemasan Makanan",
    "subCategoryId": "toples",
    "subCategoryLabel": "Kemasan Makanan / Biskuit",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 142 ± 1,5 mm · Ø/L 80,5 ± 0,5 mm",
    "weight": "32 ± 1 gr",
    "description": "Terbuat dari bahan plastik PET (Polyethylene Terephthalate). Cocok untuk makanan kemasan seperti permen, cokelat, biskuit, jelly dll. Bahan Food Grade. Warna toples bening. Harga sudah termasuk body dan tutup. Toples ini memiliki 2 pilihan tutup yaitu tutup centel (dengan pegangan) dan tutup langgeng (tanpa pegangan). Untuk informasi lebih lanjut, Anda dapat langsung menghubungi nomor Konsultan Penjualan & Pengemasan yang telah tercantum.",
    "image": "/images/produk-entitas/asiapramulia/006-toples-kendi-640ml.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/toples/"
  },
  {
    "id": "aspra-007-toples-okta-600ml",
    "name": "Toples OKTA 600 ml",
    "category": "Toples & Kemasan Makanan",
    "subCategoryId": "toples",
    "subCategoryLabel": "Kemasan Makanan / Biskuit",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 130 ± 1 mm · Ø/L 91 ± 0,5 mm",
    "weight": "42 ± 2 gr",
    "description": "Terbuat dari bahan plastik PET (Polyethylene Terephthalate). Cocok untuk makanan kemasan seperti permen, cokelat, biskuit, jelly dll. Bahan Food Grade. Warna toples bening. Harga sudah termasuk body dan tutup. Toples ini memiliki 2 pilihan tutup yaitu tutup centel (dengan pegangan) dan tutup langgeng (tanpa pegangan). Untuk informasi lebih lanjut, Anda dapat langsung menghubungi nomor Konsultan Penjualan & Pengemasan yang telah tercantum.",
    "image": "/images/produk-entitas/asiapramulia/007-toples-okta-600ml.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/toples/"
  },
  {
    "id": "aspra-008-botol-bear-620ml",
    "name": "Botol Beruang 620 ml",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "botol-horeka",
    "subCategoryLabel": "Kemasan Horeka",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 261 ± 1 mm · Ø/L 74 ± 0,5 mm",
    "weight": "42 ± 1 gr",
    "description": "Kemasan Botol Beruang 620 ml berbahan PET Food Grade dari PT Asia Pramulia Tbk, ideal untuk minuman kafe, jus, kopi, susu, herbal, saus, dan lini Horeca.",
    "image": "/images/produk-entitas/asiapramulia/008-botol-bear-620ml.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/botol-horeka/"
  },
  {
    "id": "aspra-009-botol-oju-650ml",
    "name": "Botol OJU 650 ml",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "botol-horeka",
    "subCategoryLabel": "Kemasan Horeka",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 265 ± 1,5 mm · Ø/L 76 ± 1 mm",
    "weight": "42± 1 gr",
    "description": "Kemasan Botol OJU 650 ml berbahan PET Food Grade dari PT Asia Pramulia Tbk, ideal untuk minuman kafe, jus, kopi, susu, herbal, saus, dan lini Horeca.",
    "image": "/images/produk-entitas/asiapramulia/009-botol-oju-650ml.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/botol-horeka/"
  },
  {
    "id": "aspra-010-botol-syrup-750ml",
    "name": "Botol Sirup 750 ml",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "botol-horeka",
    "subCategoryLabel": "Kemasan Horeka",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 299 ± 1 mm · Ø/L 66,5 ± 0,5 mm",
    "weight": "42 ± 1 gr",
    "description": "Kemasan Botol Sirup 750 ml berbahan PET Food Grade dari PT Asia Pramulia Tbk, ideal untuk minuman kafe, jus, kopi, susu, herbal, saus, dan lini Horeca.",
    "image": "/images/produk-entitas/asiapramulia/010-botol-syrup-750ml.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/botol-horeka/"
  },
  {
    "id": "aspra-011-botol-round-ulir-2ltr",
    "name": "Botol Round Ulir 2 Liter",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "botol-minyak",
    "subCategoryLabel": "Kemasan Minyak",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "weight": "68 ± 2 gr",
    "description": "Botol berbahan plastik PET (Polyethylene Terephthalate). Cocok digunakan sebagai kemasan minyak. Bahan Food Grade. Warna botol bening. Harga sudah termasuk tutup botol.",
    "image": "/images/produk-entitas/asiapramulia/011-botol-round-ulir-2ltr.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/botol-minyak/"
  },
  {
    "id": "aspra-012-tutup-berri-pet",
    "name": "Tutup Berri PET",
    "category": "Toples & Kemasan Makanan",
    "subCategoryId": "cap",
    "subCategoryLabel": "Tutup Botol dan Toples",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "description": "Penutup presisi Tutup Berri PET (PET) untuk botol dan toples dengan segel rapat (neck ulir, fliptop, tabur bumbu, hingga tutup centel).",
    "image": "/images/produk-entitas/asiapramulia/012-tutup-berri-pet.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/cap/"
  },
  {
    "id": "aspra-013-pet-can-spin-330ml",
    "name": "PET Can Spin 330 ml",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "petcan",
    "subCategoryLabel": "Kaleng PET",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 125 ± 1 mm · Ø/L 68 ± 0,5 mm",
    "weight": "24 ± 1 gr",
    "description": "Pet Can berbahan plastik PET (Polyethylene Terephthalate). Cocok untuk makanan kemasan seperti biskuit, keripik, sambal, permen, kacang, dll. Bahan Food Grade. Warna Pet Can bening. Harga sudah termasuk Tabung, Tutup Alumunium dan Tutup LLD.",
    "image": "/images/produk-entitas/asiapramulia/013-pet-can-spin-330ml.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/petcan/"
  },
  {
    "id": "aspra-014-toples-polos-1000ml-2",
    "name": "Toples Polos 1000 ml",
    "category": "Toples & Kemasan Makanan",
    "subCategoryId": "toples",
    "subCategoryLabel": "Kemasan Makanan / Biskuit",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 185,5 ± 1 mm · Ø/L 91,5 ± 0,5 mm",
    "weight": "61 ± 1 gr",
    "description": "Terbuat dari bahan plastik PET (Polyethylene Terephthalate). Cocok untuk makanan kemasan seperti permen, cokelat, biskuit, jelly dll. Bahan Food Grade. Warna toples bening. Harga sudah termasuk body dan tutup. Toples ini memiliki 2 pilihan tutup yaitu tutup centel (dengan pegangan) dan tutup langgeng (tanpa pegangan). Untuk informasi lebih lanjut, Anda dapat langsung menghubungi nomor Konsultan Penjualan & Pengemasan yang telah tercantum.",
    "image": "/images/produk-entitas/asiapramulia/014-toples-polos-1000ml.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/toples/"
  },
  {
    "id": "aspra-015-toples-polos-700ml",
    "name": "Toples Polos 700 ml",
    "category": "Toples & Kemasan Makanan",
    "subCategoryId": "toples",
    "subCategoryLabel": "Kemasan Makanan / Biskuit",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 140,5 ± 1 mm · Ø/L 91 ± 0,5 mm",
    "weight": "42 ± 2 gr",
    "description": "Terbuat dari bahan plastik PET (Polyethylene Terephthalate). Cocok untuk makanan kemasan seperti permen, cokelat, biskuit, jelly dll. Bahan Food Grade. Warna toples bening. Harga sudah termasuk body dan tutup. Toples ini memiliki 2 pilihan tutup yaitu tutup centel (dengan pegangan) dan tutup langgeng (tanpa pegangan). Untuk informasi lebih lanjut, Anda dapat langsung menghubungi nomor Konsultan Penjualan & Pengemasan yang telah tercantum.",
    "image": "/images/produk-entitas/asiapramulia/015-toples-polos-700ml.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/toples/"
  },
  {
    "id": "aspra-016-toples-polos-400ml",
    "name": "Toples Polos 400 ml",
    "category": "Toples & Kemasan Makanan",
    "subCategoryId": "toples",
    "subCategoryLabel": "Kemasan Makanan / Biskuit",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 96 ± 1 mm · Ø/L 91 ± 0,5 mm",
    "weight": "42 ± 2 gr",
    "description": "Toples bahan PET (Polyethylene Terephthalate) plastik. Cocok buat makanan kemasan seperti permen, cokelat, biskuit, jelly dll. Bahan Food Grade. Warna toples bening. Harga termasuk body dan tutup. Toples ini memiliki 2 pilihan tutup yaitu tutup centel (dengan pegangan) dan tutup langgeng (tanpa pegangan).",
    "image": "/images/produk-entitas/asiapramulia/016-toples-polos-400ml.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/toples/"
  },
  {
    "id": "aspra-017-toples-polos-200ml",
    "name": "Toples Polos 200 ml",
    "category": "Toples & Kemasan Makanan",
    "subCategoryId": "toples",
    "subCategoryLabel": "Kemasan Makanan / Biskuit",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 66 ± 1 mm · Ø/L 91 ± 0,5 mm",
    "weight": "31 ± 1 gr",
    "description": "Terbuat dari bahan plastik PET (Polyethylene Terephthalate). Cocok untuk makanan kemasan seperti permen, cokelat, biskuit, jelly dll. Bahan Food Grade. Warna toples bening. Harga sudah termasuk body dan tutup. Toples ini memiliki 2 pilihan tutup yaitu tutup centel (dengan pegangan) dan tutup langgeng (tanpa pegangan). Untuk informasi lebih lanjut, Anda dapat langsung menghubungi nomor Konsultan Penjualan & Pengemasan yang telah tercantum.",
    "image": "/images/produk-entitas/asiapramulia/017-toples-polos-200ml.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/toples/"
  },
  {
    "id": "aspra-018-pet-can-flexi-350ml",
    "name": "PET Can Flexi 350 ml",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "petcan",
    "subCategoryLabel": "Kaleng PET",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 123,5 ± 1 mm · Ø/L 72,5 ± 0,5 mm",
    "weight": "26 ± 1,5 gr",
    "description": "Pet Can berbahan plastik PET (Polyethylene Terephthalate). Cocok untuk makanan kemasan seperti biskuit, keripik, sambal, permen, kacang, dll. Bahan Food Grade. Warna Pet Can bening. Harga sudah termasuk Tabung, Tutup Alumunium dan Tutup LLD.",
    "image": "/images/produk-entitas/asiapramulia/018-pet-can-flexi-350ml.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/petcan/"
  },
  {
    "id": "aspra-019-botol-vitco-80ml",
    "name": "Botol VITCO 80 ml",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "botol-horeka",
    "subCategoryLabel": "Kemasan Horeka",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 85,5 ± 1 mm · Ø/L 38,5 ± 0,5 mm",
    "weight": "10,5 ± 0,5 gr",
    "description": "Botol berbahan plastik PET (Polyethylene Terephthalate). Cocok untuk minuman kemasan seperti jus, susu, sari dele, sari kurma, puding sutra, jamu, dll. Bahan Food Grade. Warna botol bening. Harga sudah termasuk tutup botol.",
    "image": "/images/produk-entitas/asiapramulia/019-botol-vitco-80ml.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/botol-horeka/"
  },
  {
    "id": "aspra-020-botol-vitco-50ml",
    "name": "Botol VITCO 50 ml",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "botol-horeka",
    "subCategoryLabel": "Kemasan Horeka",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 71,5 ± 1 mm · Ø/L 33,5 ± 0,5 mm",
    "weight": "10,5 ± 0,5 gr",
    "description": "Botol berbahan plastik PET (Polyethylene Terephthalate). Cocok untuk minuman kemasan seperti jus, susu, sari dele, sari kurma, puding sutra, jamu, dll. Bahan Food Grade. Warna botol bening. Harga sudah termasuk tutup botol.",
    "image": "/images/produk-entitas/asiapramulia/020-botol-vitco-50ml.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/botol-horeka/"
  },
  {
    "id": "aspra-021-toples-polos-800ml",
    "name": "Toples Polos 800 ml",
    "category": "Toples & Kemasan Makanan",
    "subCategoryId": "toples",
    "subCategoryLabel": "Kemasan Makanan / Biskuit",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 155,5 ± 1 mm · Ø/L 90,7 ± 0,5 mm",
    "weight": "61 ± 1 gr",
    "description": "Toples bahan PET (Polyethylene Terephthalate) plastik. Cocok buat makanan kemasan seperti permen, cokelat, biskuit, jelly dll. Bahan Food Grade. Warna toples bening. Harga termasuk body dan tutup. Toples ini memiliki 2 pilihan tutup yaitu tutup centel (dengan pegangan) dan tutup langgeng (tanpa pegangan).",
    "image": "/images/produk-entitas/asiapramulia/021-toples-polos-800ml.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/toples/"
  },
  {
    "id": "aspra-022-tutup-tabur",
    "name": "Tutup Tabur",
    "category": "Toples & Kemasan Makanan",
    "subCategoryId": "cap",
    "subCategoryLabel": "Tutup Botol dan Toples",
    "material": "PP",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 18 ± 0,3 mm",
    "weight": "7,4 ± 0,5 gr",
    "description": "Penutup presisi Tutup Tabur (PP) untuk botol dan toples dengan segel rapat (neck ulir, fliptop, tabur bumbu, hingga tutup centel).",
    "image": "/images/produk-entitas/asiapramulia/022-tutup-tabur.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/cap/"
  },
  {
    "id": "aspra-023-botol-legen-1400ml",
    "name": "Botol Legen 1400 ml",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "botol-horeka",
    "subCategoryLabel": "Kemasan Horeka",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 319,5 ± 1,5 mm · Ø/L 84 ± 1 mm",
    "weight": "28 ± 1 gr",
    "description": "Botol bahan PET (Polyethylene Terephthalate) plastik. Cocok buat minuman kemasan seperti jus, susu, sari dele, sari kurma, silky pudding, jamu, air mineral, dll. Bahan Food Grade. Warna botol bening. Harga sudah termasuk tutup botol.",
    "image": "/images/produk-entitas/asiapramulia/023-botol-legen-1400ml.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/botol-horeka/"
  },
  {
    "id": "aspra-024-pet-can-75x70-aluminium",
    "name": "PET Can 75X70 Aluminium",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "petcan",
    "subCategoryLabel": "Kaleng PET",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 67 ± 1 mm · Ø/L 67,5 ± 0,5 mm",
    "weight": "14,5 ± 1 gr",
    "description": "PET Can bahan PET (Polyethylene Terephthalate) plastik. Cocok buat makanan kemasan seperti biskuit, keripik, sambal, permen, kacang, dll. Bahan Food Grade. Warna Pet Can bening. Harga sudah termasuk Tabung, Tutup Alumunium dan Tutup LLD.",
    "image": "/images/produk-entitas/asiapramulia/024-pet-can-75x70-aluminium.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/petcan/"
  },
  {
    "id": "aspra-025-toples-tumbar-175ml",
    "name": "Toples Tumbar 175 ml",
    "category": "Toples & Kemasan Makanan",
    "subCategoryId": "toples",
    "subCategoryLabel": "Kemasan Makanan / Biskuit",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 112 ± 1 mm",
    "weight": "20 ± 2 gr",
    "description": "Toples bahan PET (Polyethylene Terephthalate) plastik. Cocok buat makanan kemasan seperti sambal, bumbu olahan, bumbu dapur,bubuk dll. Bahan Food Grade. Warna toples bening. Harga sudah termasuk tutup toples. Tutup tersedia Hi Sheet/Induction. Untuk informasi lebih lanjut, Anda dapat langsung menghubungi nomor Konsultan Penjualan & Pengemasan yang telah tercantum.",
    "image": "/images/produk-entitas/asiapramulia/025-toples-tumbar-175ml.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/toples/"
  },
  {
    "id": "aspra-026-botol-dt-500ml",
    "name": "Botol DT 500 ml",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "botol-minyak",
    "subCategoryLabel": "Kemasan Minyak",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "weight": "14,5 ± 0,5 gr",
    "description": "Botol berbahan plastik PET (Polyethylene Terephthalate). Cocok digunakan sebagai kemasan minyak. Bahan Food Grade. Warna botol bening. Harga sudah termasuk tutup botol.",
    "image": "/images/produk-entitas/asiapramulia/026-botol-dt-500ml.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/botol-minyak/"
  },
  {
    "id": "aspra-027-pp-can-84x75",
    "name": "PP Can 84x75",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "petcan",
    "subCategoryLabel": "Kaleng PET",
    "material": "PP",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 75 ± 1 mm · Ø/L 79 ± 0,5 mm",
    "weight": "17 ± 1 gr",
    "description": "Pet Can berbahan plastik PET (Polyethylene Terephthalate). Cocok untuk makanan kemasan seperti biskuit, keripik, sambal, permen, kacang, dll. Bahan Food Grade. Warna Pet Can bening. Harga sudah termasuk Tabung, Tutup Alumunium dan Tutup LLD.",
    "image": "/images/produk-entitas/asiapramulia/027-pp-can-84x75.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/petcan/"
  },
  {
    "id": "aspra-028-botol-batik-250ml",
    "name": "Botol Batik 250 ml",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "botol-horeka",
    "subCategoryLabel": "Kemasan Horeka",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 136 ± 1 mm · Ø/L 47,5 x 50,5 ± 0,5 mm",
    "weight": "26 ± 1 gr",
    "description": "Botol berbahan plastik PET (Polyethylene Terephthalate). Cocok untuk minuman kemasan seperti jus, susu, sari dele, sari kurma, puding sutra, jamu, dll. Bahan Food Grade. Warna botol bening. Harga sudah termasuk tutup botol.",
    "image": "/images/produk-entitas/asiapramulia/028-botol-batik-250ml.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/botol-horeka/"
  },
  {
    "id": "aspra-029-pet-can-gelas-350ml",
    "name": "PET Can Gelas 350 ml",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "petcan",
    "subCategoryLabel": "Kaleng PET",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 91 ± 1 mm · Ø/L 85,5 ± 0,05 mm",
    "weight": "24 ± 2 gr",
    "description": "Pet Can berbahan plastik PET (Polyethylene Terephthalate). Cocok untuk makanan kemasan seperti biskuit, keripik, sambal, permen, kacang, dll. Bahan Food Grade. Warna Pet Can bening. Harga sudah termasuk Tabung, Tutup Alumunium dan Tutup LLD.",
    "image": "/images/produk-entitas/asiapramulia/029-pet-can-gelas-350ml.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/petcan/"
  },
  {
    "id": "aspra-030-tutup-long-neck",
    "name": "Tutup Leher Panjang",
    "category": "Toples & Kemasan Makanan",
    "subCategoryId": "cap",
    "subCategoryLabel": "Tutup Botol dan Toples",
    "material": "HDPE",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 16,5 ± 0,2 mm",
    "weight": "1,8 ± 0,2 gr",
    "description": "Penutup presisi Tutup Leher Panjang (HDPE) untuk botol dan toples dengan segel rapat (neck ulir, fliptop, tabur bumbu, hingga tutup centel).",
    "image": "/images/produk-entitas/asiapramulia/030-tutup-long-neck.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/cap/"
  },
  {
    "id": "aspra-031-tutup-fliptop-polos",
    "name": "Tutup Fliptop Polos",
    "category": "Toples & Kemasan Makanan",
    "subCategoryId": "cap",
    "subCategoryLabel": "Tutup Botol dan Toples",
    "material": "LDPE",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 20,5 ± 0,2 mm",
    "weight": "5,5 ± 0,3 gr",
    "description": "Penutup presisi Tutup Fliptop Polos (LDPE) untuk botol dan toples dengan segel rapat (neck ulir, fliptop, tabur bumbu, hingga tutup centel).",
    "image": "/images/produk-entitas/asiapramulia/031-tutup-fliptop-polos.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/cap/"
  },
  {
    "id": "aspra-032-tutup-petlin",
    "name": "Tutup PETLIN",
    "category": "Toples & Kemasan Makanan",
    "subCategoryId": "cap",
    "subCategoryLabel": "Tutup Botol dan Toples",
    "material": "LDPE",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 13 ± 0,3 mm",
    "weight": "2,7 ± 0,3 gr",
    "description": "Penutup presisi Tutup PETLIN (LDPE) untuk botol dan toples dengan segel rapat (neck ulir, fliptop, tabur bumbu, hingga tutup centel).",
    "image": "/images/produk-entitas/asiapramulia/032-tutup-petlin.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/cap/"
  },
  {
    "id": "aspra-033-tutup-pull-up-ab-polos",
    "name": "Tutup Pull Up AB Polos",
    "category": "Toples & Kemasan Makanan",
    "subCategoryId": "cap",
    "subCategoryLabel": "Tutup Botol dan Toples",
    "material": "LDPE / HDPE",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 20,2 ± 0,3 mm",
    "weight": "4,5 ± 0,5 gr",
    "description": "Penutup presisi Tutup Pull Up AB Polos (LDPE / HDPE) untuk botol dan toples dengan segel rapat (neck ulir, fliptop, tabur bumbu, hingga tutup centel).",
    "image": "/images/produk-entitas/asiapramulia/033-tutup-pull-up-ab-polos.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/cap/"
  },
  {
    "id": "aspra-034-tutup-short-neck",
    "name": "Tutup Leher Pendek",
    "category": "Toples & Kemasan Makanan",
    "subCategoryId": "cap",
    "subCategoryLabel": "Tutup Botol dan Toples",
    "material": "HDPE",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 11,3 ± 0,2 mm",
    "weight": "1,3 ± 0,2 gr",
    "description": "Penutup presisi Tutup Leher Pendek (HDPE) untuk botol dan toples dengan segel rapat (neck ulir, fliptop, tabur bumbu, hingga tutup centel).",
    "image": "/images/produk-entitas/asiapramulia/034-tutup-short-neck.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/cap/"
  },
  {
    "id": "aspra-035-tutup-langgeng-pet",
    "name": "Tutup Langgeng PET",
    "category": "Toples & Kemasan Makanan",
    "subCategoryId": "cap",
    "subCategoryLabel": "Tutup Botol dan Toples",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "weight": "17 ± 1 gr",
    "description": "Penutup presisi Tutup Langgeng PET (PET) untuk botol dan toples dengan segel rapat (neck ulir, fliptop, tabur bumbu, hingga tutup centel).",
    "image": "/images/produk-entitas/asiapramulia/035-tutup-langgeng-pet.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/cap/"
  },
  {
    "id": "aspra-036-tutup-langgeng",
    "name": "Tutup Langgeng PP",
    "category": "Toples & Kemasan Makanan",
    "subCategoryId": "cap",
    "subCategoryLabel": "Tutup Botol dan Toples",
    "material": "PP",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 16,2 ± 0,3 mm",
    "weight": "12,5 ± 1 gr",
    "description": "Penutup presisi Tutup Langgeng PP (PP) untuk botol dan toples dengan segel rapat (neck ulir, fliptop, tabur bumbu, hingga tutup centel).",
    "image": "/images/produk-entitas/asiapramulia/036-tutup-langgeng-pp.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/cap/"
  },
  {
    "id": "aspra-037-tutup-toples-langgeng-nat-pet",
    "name": "Tutup Toples Langgeng NAT PET",
    "category": "Toples & Kemasan Makanan",
    "subCategoryId": "cap",
    "subCategoryLabel": "Tutup Botol dan Toples",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 17,5 ± 0,3 mm",
    "weight": "17 ± 1 gr",
    "description": "Penutup presisi Tutup Toples Langgeng NAT PET (PET) untuk botol dan toples dengan segel rapat (neck ulir, fliptop, tabur bumbu, hingga tutup centel).",
    "image": "/images/produk-entitas/asiapramulia/037-tutup-toples-langgeng-nat-pet.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/cap/"
  },
  {
    "id": "aspra-038-tutup-centel",
    "name": "Tutup Centel",
    "category": "Toples & Kemasan Makanan",
    "subCategoryId": "cap",
    "subCategoryLabel": "Tutup Botol dan Toples",
    "material": "PP",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 27,5 ± 0,5 mm",
    "weight": "13,5 ± 1 gr",
    "description": "Penutup presisi Tutup Centel (PP) untuk botol dan toples dengan segel rapat (neck ulir, fliptop, tabur bumbu, hingga tutup centel).",
    "image": "/images/produk-entitas/asiapramulia/038-tutup-centel.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/cap/"
  },
  {
    "id": "aspra-039-toples-jinten-200ml",
    "name": "Toples Jinten 200 ml",
    "category": "Toples & Kemasan Makanan",
    "subCategoryId": "toples",
    "subCategoryLabel": "Kemasan Makanan / Biskuit",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 85 ± 1 mm · Ø/L 79,2 ± 54,5 mm",
    "weight": "20 ± 2 gr",
    "description": "Toples bahan PET (Polyethylene Terephthalate) plastik. Cocok buat makanan kemasan seperti sambal, bumbu olahan, bumbu dapur,bubuk dll. Bahan Food Grade. Warna toples bening. Harga sudah termasuk tutup toples. Tutup tersedia Hi Sheet/Induction. Untuk informasi lebih lanjut, Anda dapat langsung menghubungi nomor Konsultan Penjualan & Pengemasan yang telah tercantum.",
    "image": "/images/produk-entitas/asiapramulia/039-toples-jinten-200ml.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/toples/"
  },
  {
    "id": "aspra-040-botol-minyak-5ltr-square",
    "name": "Botol Minyak 5 Liter Persegi",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "botol-minyak",
    "subCategoryLabel": "Kemasan Minyak",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 323 ± 1,5 mm · Ø/L 125 X 181 ± 0,5 mm",
    "weight": "120 ± 4 gr",
    "description": "Botol & kemasan minyak goreng Botol Minyak 5 Liter Persegi (PET) Food Grade yang kokoh, higienis, dan tahan distribusi ritel maupun curah.",
    "image": "/images/produk-entitas/asiapramulia/040-botol-minyak-5ltr-square.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/botol-minyak/"
  },
  {
    "id": "aspra-041-toples-karakter-puppy",
    "name": "Toples Karakter A",
    "category": "Toples & Kemasan Makanan",
    "subCategoryId": "toples",
    "subCategoryLabel": "Kemasan Makanan / Biskuit",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 116,1 ± 1 mm · Ø/L 117,6 ± 0,5 mm",
    "weight": "43 ± 2 gr",
    "description": "Terbuat dari bahan plastik PET (Polyethylene Terephthalate). Cocok untuk makanan kemasan seperti permen, cokelat, biskuit, jelly dll. Bahan Food Grade. Warna toples bening. Harga sudah termasuk body dan tutup. Toples ini memiliki 2 pilihan tutup yaitu tutup centel (dengan pegangan) dan tutup langgeng (tanpa pegangan). Untuk informasi lebih lanjut, Anda dapat langsung menghubungi nomor Konsultan Penjualan & Pengemasan yang telah tercantum.",
    "image": "/images/produk-entitas/asiapramulia/041-toples-karakter-a.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/toples/"
  },
  {
    "id": "aspra-042-toples-kitten",
    "name": "Toples Karakter C",
    "category": "Toples & Kemasan Makanan",
    "subCategoryId": "toples",
    "subCategoryLabel": "Kemasan Makanan / Biskuit",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 166,1 ± 1 mm · Ø/L 117,6 ± 0,5 mm",
    "weight": "43 ± 2 gr",
    "description": "Terbuat dari bahan plastik PET (Polyethylene Terephthalate). Cocok untuk makanan kemasan seperti permen, cokelat, biskuit, jelly dll. Bahan Food Grade. Warna toples bening. Harga sudah termasuk body dan tutup. Toples ini memiliki 2 pilihan tutup yaitu tutup centel (dengan pegangan) dan tutup langgeng (tanpa pegangan). Untuk informasi lebih lanjut, Anda dapat langsung menghubungi nomor Konsultan Penjualan & Pengemasan yang telah tercantum.",
    "image": "/images/produk-entitas/asiapramulia/042-toples-karakter-c.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/toples/"
  },
  {
    "id": "aspra-043-toples-polos-300-gr",
    "name": "Toples Polos 300 ml",
    "category": "Toples & Kemasan Makanan",
    "subCategoryId": "toples",
    "subCategoryLabel": "Kemasan Makanan / Biskuit",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 71,5 ± 1 mm · Ø/L 92,5 ± 0,5 mm",
    "weight": "43 ± 2 gr",
    "description": "Toples bahan PET (Polyethylene Terephthalate) plastik. Cocok buat makanan kemasan seperti permen, cokelat, biskuit, jelly dll. Bahan Food Grade. Warna toples bening. Harga termasuk body dan tutup. Toples ini memiliki 2 pilihan tutup yaitu tutup centel (dengan pegangan) dan tutup langgeng (tanpa pegangan).",
    "image": "/images/produk-entitas/asiapramulia/043-toples-polos-300ml.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/toples/"
  },
  {
    "id": "aspra-044-botol-ciu-250-ml",
    "name": "Botol CU 250 ml",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "botol-horeka",
    "subCategoryLabel": "Kemasan Horeka",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 135 ± 1 mm · Ø/L 42,8 x 74 ± 0,5 mm",
    "weight": "28 ± 1 gr",
    "description": "Botol bahan PET (Polyethylene Terephthalate) plastik. Cocok buat minuman kemasan seperti jus, susu, sari dele, sari kurma, silky pudding, jamu, air mineral, dll. Bahan Food Grade. Warna botol bening. Harga sudah termasuk tutup botol.",
    "image": "/images/produk-entitas/asiapramulia/044-botol-cu-250ml.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/botol-horeka/"
  },
  {
    "id": "aspra-045-pet-can-pop-350-ml",
    "name": "PET Can Pop 350 ml",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "petcan",
    "subCategoryLabel": "Kaleng PET",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 170,5 ± 1 mm · Ø/L 55,5 ± 0,5 mm",
    "weight": "25 ± 1,5 gr",
    "description": "Pet Can Pop 350ml terbuat dari bahan PET (Polyethylene Terephthalate ) plastik. Cocok untuk minuman apapun seperti kopi, jus, susu, dll. Bahan Food Grade. Berwarna bening. Harga sudah termasuk Tabung & Tutup Aluminium.",
    "image": "/images/produk-entitas/asiapramulia/045-pet-can-pop-350ml.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/petcan/"
  },
  {
    "id": "aspra-046-pet-can-pop-250-ml",
    "name": "PET Can Pop 250 ml",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "petcan",
    "subCategoryLabel": "Kaleng PET",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 126 ± 1 mm · Ø/L 55,5 ± 0,5 mm",
    "weight": "26 ± 1,5 gr",
    "description": "Pet Can berbahan plastik PET (Polyethylene Terephthalate). Cocok untuk makanan kemasan seperti biskuit, keripik, sambal, permen, kacang, dll. Bahan Food Grade. Warna Pet Can bening. Harga sudah termasuk Tabung, Tutup Alumunium dan Tutup LLD.",
    "image": "/images/produk-entitas/asiapramulia/046-pet-can-pop-250ml.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/petcan/"
  },
  {
    "id": "aspra-047-botol-spray-250ml",
    "name": "Botol Spray 250 ml",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "cosmetic-and-pharmacy-packaging",
    "subCategoryLabel": "Kemasan Perawatan Pribadi",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 154 ± 1 mm · Ø/L 50 ± 0,5 mm",
    "weight": "24 ± 0,5 gr",
    "description": "Kemasan perawatan pribadi & farmasi Botol Spray 250 ml (PET) higienis untuk body lotion, spray, kapsul, vitamin, dan pot krim.",
    "image": "/images/produk-entitas/asiapramulia/047-botol-spray-250ml.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/cosmetic-and-pharmacy-packaging/"
  },
  {
    "id": "aspra-048-botol-body-lotion-250ml",
    "name": "Botol Body Lotion 250 ml",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "cosmetic-and-pharmacy-packaging",
    "subCategoryLabel": "Kemasan Perawatan Pribadi",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 166 ± 1 mm · Ø/L 50 ± 0,5 mm",
    "weight": "24 ± 0,5 gr",
    "description": "Kemasan perawatan pribadi & farmasi Botol Body Lotion 250 ml (PET) higienis untuk body lotion, spray, kapsul, vitamin, dan pot krim.",
    "image": "/images/produk-entitas/asiapramulia/048-botol-body-lotion-250ml.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/cosmetic-and-pharmacy-packaging/"
  },
  {
    "id": "aspra-049-petcan-hut-330ml",
    "name": "PET Can HUT 350 ml",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "petcan",
    "subCategoryLabel": "Kaleng PET",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 132 ± 1 mm · Ø/L 63 ± 0,5 mm",
    "weight": "27,5 ± 1,5 gr",
    "description": "Pet Can berbahan plastik PET (Polyethylene Terephthalate). Cocok untuk makanan kemasan seperti biskuit, keripik, sambal, permen, kacang, dll. Bahan Food Grade. Warna Pet Can bening. Harga sudah termasuk Tabung, Tutup Alumunium dan Tutup LLD.",
    "image": "/images/produk-entitas/asiapramulia/049-pet-can-hut-350ml.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/petcan/"
  },
  {
    "id": "aspra-050-petcan-hut-180ml",
    "name": "PET Can HUT 180 ml",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "petcan",
    "subCategoryLabel": "Kaleng PET",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 77 ± 1 mm · Ø/L 63 ± 0,5 mm",
    "weight": "27 ± 1,5 gr",
    "description": "Pet Can berbahan plastik PET (Polyethylene Terephthalate). Cocok untuk makanan kemasan seperti biskuit, keripik, sambal, permen, kacang, dll. Bahan Food Grade. Warna Pet Can bening. Harga sudah termasuk Tabung, Tutup Alumunium dan Tutup LLD.",
    "image": "/images/produk-entitas/asiapramulia/050-pet-can-hut-180ml.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/petcan/"
  },
  {
    "id": "aspra-051-botol-kecap-620ml",
    "name": "Botol Kecap 620 ml",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "botol-horeka",
    "subCategoryLabel": "Kemasan Horeka",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 268,6 ± 1,5 mm · Ø/L 69 ± 0,5 mm",
    "weight": "28 ± 1 gr",
    "description": "Kemasan Botol Kecap 620 ml berbahan PET Food Grade dari PT Asia Pramulia Tbk, ideal untuk minuman kafe, jus, kopi, susu, herbal, saus, dan lini Horeca.",
    "image": "/images/produk-entitas/asiapramulia/051-botol-kecap-620ml.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/botol-horeka/"
  },
  {
    "id": "aspra-052-botol-kecap-330-ml",
    "name": "Botol Kecap 330 ml",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "botol-horeka",
    "subCategoryLabel": "Kemasan Horeka",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 204,5 ± 1 mm · Ø/L 55,5 ± 0,5 mm",
    "weight": "14,5 ± 0,5 gr",
    "description": "Kemasan Botol Kecap 330 ml berbahan PET Food Grade dari PT Asia Pramulia Tbk, ideal untuk minuman kafe, jus, kopi, susu, herbal, saus, dan lini Horeca.",
    "image": "/images/produk-entitas/asiapramulia/052-botol-kecap-330ml.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/botol-horeka/"
  },
  {
    "id": "aspra-053-botol-sirup-1ltr",
    "name": "Botol Sirup 1 Liter",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "botol-horeka",
    "subCategoryLabel": "Kemasan Horeka",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 291,5 ± 1 mm · Ø/L 86,5 ± 0,5 mm",
    "weight": "42 ± 1 gr",
    "description": "Kemasan Botol Sirup 1 Liter berbahan PET Food Grade dari PT Asia Pramulia Tbk, ideal untuk minuman kafe, jus, kopi, susu, herbal, saus, dan lini Horeca.",
    "image": "/images/produk-entitas/asiapramulia/053-botol-sirup-1ltr.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/botol-horeka/"
  },
  {
    "id": "aspra-054-botol-kimia-5ltr",
    "name": "Botol Kimia 5 Liter",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "chemical-and-lubricant-packaging",
    "subCategoryLabel": "Kemasan Bahan Kimia dan Pelumas",
    "material": "HDPE",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "description": "Wadah industri Botol Kimia 5 Liter berbahan HDPE berdinding tebal tahan bahan kimia, surfaktan deterjen, pupuk cair, dan pelumas otomotif.",
    "image": "/images/produk-entitas/asiapramulia/054-botol-kimia-5ltr.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/chemical-and-lubricant-packaging/"
  },
  {
    "id": "aspra-055-botol-pupuk",
    "name": "Botol Pupuk",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "chemical-and-lubricant-packaging",
    "subCategoryLabel": "Kemasan Bahan Kimia dan Pelumas",
    "material": "HDPE",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "description": "Wadah industri Botol Pupuk berbahan HDPE berdinding tebal tahan bahan kimia, surfaktan deterjen, pupuk cair, dan pelumas otomotif.",
    "image": "/images/produk-entitas/asiapramulia/055-botol-pupuk.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/chemical-and-lubricant-packaging/"
  },
  {
    "id": "aspra-056-botol-deterjen-1ltr",
    "name": "Botol Deterjen 1 Liter",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "chemical-and-lubricant-packaging",
    "subCategoryLabel": "Kemasan Bahan Kimia dan Pelumas",
    "material": "HDPE",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "description": "Wadah industri Botol Deterjen 1 Liter berbahan HDPE berdinding tebal tahan bahan kimia, surfaktan deterjen, pupuk cair, dan pelumas otomotif.",
    "image": "/images/produk-entitas/asiapramulia/056-botol-deterjen-1ltr.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/chemical-and-lubricant-packaging/"
  },
  {
    "id": "aspra-057-botol-kimia-1ltr",
    "name": "Botol Kimia 1 Liter",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "chemical-and-lubricant-packaging",
    "subCategoryLabel": "Kemasan Bahan Kimia dan Pelumas",
    "material": "HDPE",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "description": "Wadah industri Botol Kimia 1 Liter berbahan HDPE berdinding tebal tahan bahan kimia, surfaktan deterjen, pupuk cair, dan pelumas otomotif.",
    "image": "/images/produk-entitas/asiapramulia/057-botol-kimia-1ltr.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/chemical-and-lubricant-packaging/"
  },
  {
    "id": "aspra-058-jerrycan-lubricant-5ltr",
    "name": "Jerrycan Lubricant 5 Liter",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "chemical-and-lubricant-packaging",
    "subCategoryLabel": "Kemasan Bahan Kimia dan Pelumas",
    "material": "HDPE",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "description": "Wadah industri Jerrycan Lubricant 5 Liter berbahan HDPE berdinding tebal tahan bahan kimia, surfaktan deterjen, pupuk cair, dan pelumas otomotif.",
    "image": "/images/produk-entitas/asiapramulia/058-jerrycan-lubricant-5ltr.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/chemical-and-lubricant-packaging/"
  },
  {
    "id": "aspra-059-jerrycan-1ltr-panjang",
    "name": "Jeriken 1ltr Panjang",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "chemical-and-lubricant-packaging",
    "subCategoryLabel": "Kemasan Bahan Kimia dan Pelumas",
    "material": "HDPE",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "description": "Wadah industri Jeriken 1ltr Panjang berbahan HDPE berdinding tebal tahan bahan kimia, surfaktan deterjen, pupuk cair, dan pelumas otomotif.",
    "image": "/images/produk-entitas/asiapramulia/059-jerrycan-1ltr-panjang.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/chemical-and-lubricant-packaging/"
  },
  {
    "id": "aspra-060-jerrycan-1ltr",
    "name": "Jeriken 1 Liter",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "chemical-and-lubricant-packaging",
    "subCategoryLabel": "Kemasan Bahan Kimia dan Pelumas",
    "material": "HDPE",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "description": "Wadah industri Jeriken 1 Liter berbahan HDPE berdinding tebal tahan bahan kimia, surfaktan deterjen, pupuk cair, dan pelumas otomotif.",
    "image": "/images/produk-entitas/asiapramulia/060-jerrycan-1ltr.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/chemical-and-lubricant-packaging/"
  },
  {
    "id": "aspra-061-jerrycan-500ml",
    "name": "Jerrycan 500 ml",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "chemical-and-lubricant-packaging",
    "subCategoryLabel": "Kemasan Bahan Kimia dan Pelumas",
    "material": "HDPE",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "description": "Wadah industri Jerrycan 500 ml berbahan HDPE berdinding tebal tahan bahan kimia, surfaktan deterjen, pupuk cair, dan pelumas otomotif.",
    "image": "/images/produk-entitas/asiapramulia/061-jerrycan-500ml.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/chemical-and-lubricant-packaging/"
  },
  {
    "id": "aspra-062-jerrycan-4ltr",
    "name": "Jerrycan 4 Liter",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "chemical-and-lubricant-packaging",
    "subCategoryIds": [
      "chemical-and-lubricant-packaging",
      "botol-minyak"
    ],
    "subCategoryLabel": "Kemasan Bahan Kimia dan Pelumas",
    "material": "HDPE",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "description": "Wadah industri Jerrycan 4 Liter berbahan HDPE berdinding tebal tahan bahan kimia, surfaktan deterjen, pupuk cair, dan pelumas otomotif.",
    "image": "/images/produk-entitas/asiapramulia/062-jerrycan-4ltr.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/chemical-and-lubricant-packaging/"
  },
  {
    "id": "aspra-063-botol-hs-250ml",
    "name": "Botol HS 275 ml",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "cosmetic-and-pharmacy-packaging",
    "subCategoryLabel": "Kemasan Perawatan Pribadi",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 177 ± 1 mm · Ø/L 75,5 ± 0,5 mm",
    "weight": "24 ± 0,5 gr",
    "description": "Kemasan perawatan pribadi & farmasi Botol HS 275 ml (PET) higienis untuk body lotion, spray, kapsul, vitamin, dan pot krim.",
    "image": "/images/produk-entitas/asiapramulia/063-botol-hs-275ml.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/cosmetic-and-pharmacy-packaging/"
  },
  {
    "id": "aspra-064-jerrycan-16-5-ltr",
    "name": "Jerigen 16,5 Liter",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "chemical-and-lubricant-packaging",
    "subCategoryIds": [
      "chemical-and-lubricant-packaging",
      "botol-minyak"
    ],
    "subCategoryLabel": "Kemasan Bahan Kimia dan Pelumas",
    "material": "HDPE",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "description": "Wadah industri Jerigen 16,5 Liter berbahan HDPE berdinding tebal tahan bahan kimia, surfaktan deterjen, pupuk cair, dan pelumas otomotif.",
    "image": "/images/produk-entitas/asiapramulia/064-jerrycan-16-5ltr.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/chemical-and-lubricant-packaging/"
  },
  {
    "id": "aspra-065-jerrycan-20ltr-2",
    "name": "Jerrycan 20 Liter (Putih Natural)",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "chemical-and-lubricant-packaging",
    "subCategoryIds": [
      "chemical-and-lubricant-packaging",
      "botol-minyak"
    ],
    "subCategoryLabel": "Kemasan Bahan Kimia dan Pelumas",
    "material": "HDPE",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "description": "Wadah industri Jerrycan 20 Liter (Putih Natural) berbahan HDPE berdinding tebal tahan bahan kimia, surfaktan deterjen, pupuk cair, dan pelumas otomotif.",
    "image": "/images/produk-entitas/asiapramulia/065-jerrycan-20ltr.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/chemical-and-lubricant-packaging/"
  },
  {
    "id": "aspra-066-jerrycan-30ltr",
    "name": "Jerrycan 30 Liter",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "chemical-and-lubricant-packaging",
    "subCategoryIds": [
      "chemical-and-lubricant-packaging",
      "botol-minyak"
    ],
    "subCategoryLabel": "Kemasan Bahan Kimia dan Pelumas",
    "material": "HDPE",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "description": "Wadah industri Jerrycan 30 Liter berbahan HDPE berdinding tebal tahan bahan kimia, surfaktan deterjen, pupuk cair, dan pelumas otomotif.",
    "image": "/images/produk-entitas/asiapramulia/066-jerrycan-30ltr.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/chemical-and-lubricant-packaging/"
  },
  {
    "id": "aspra-067-jerrycan-27ltr",
    "name": "Jerrycan 27 Liter",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "chemical-and-lubricant-packaging",
    "subCategoryIds": [
      "chemical-and-lubricant-packaging",
      "botol-minyak"
    ],
    "subCategoryLabel": "Kemasan Bahan Kimia dan Pelumas",
    "material": "HDPE",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "description": "Wadah industri Jerrycan 27 Liter berbahan HDPE berdinding tebal tahan bahan kimia, surfaktan deterjen, pupuk cair, dan pelumas otomotif.",
    "image": "/images/produk-entitas/asiapramulia/067-jerrycan-27ltr.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/chemical-and-lubricant-packaging/"
  },
  {
    "id": "aspra-068-jerrycan-20ltr",
    "name": "Jerrycan 20 Liter (Biru Chemical)",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "chemical-and-lubricant-packaging",
    "subCategoryIds": [
      "chemical-and-lubricant-packaging",
      "botol-minyak"
    ],
    "subCategoryLabel": "Kemasan Bahan Kimia dan Pelumas",
    "material": "HDPE",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "description": "Wadah industri Jerrycan 20 Liter (Biru Chemical) berbahan HDPE berdinding tebal tahan bahan kimia, surfaktan deterjen, pupuk cair, dan pelumas otomotif.",
    "image": "/images/produk-entitas/asiapramulia/068-jerrycan-20ltr.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/chemical-and-lubricant-packaging/"
  },
  {
    "id": "aspra-069-jerrycan-5l",
    "name": "Jerrycan 5 Liter",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "chemical-and-lubricant-packaging",
    "subCategoryIds": [
      "chemical-and-lubricant-packaging",
      "botol-minyak"
    ],
    "subCategoryLabel": "Kemasan Bahan Kimia dan Pelumas",
    "material": "HDPE",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "description": "Wadah industri Jerrycan 5 Liter berbahan HDPE berdinding tebal tahan bahan kimia, surfaktan deterjen, pupuk cair, dan pelumas otomotif.",
    "image": "/images/produk-entitas/asiapramulia/069-jerrycan-5ltr.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/chemical-and-lubricant-packaging/"
  },
  {
    "id": "aspra-070-pot-lulur",
    "name": "Pot Lulur",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "cosmetic-and-pharmacy-packaging",
    "subCategoryLabel": "Kemasan Perawatan Pribadi",
    "material": "PP",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 27,7 ± 0,2 mm · Ø/L 84 ± 0,2 mm (Ø snap)",
    "weight": "12 ± 1 gr",
    "description": "Cocok untuk kemasan kosmetik seperti lulur mandi, bedak tabur, pelembab, dll.",
    "image": "/images/produk-entitas/asiapramulia/070-pot-lulur.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/cosmetic-and-pharmacy-packaging/"
  },
  {
    "id": "aspra-071-pet-can-pop-600-ml",
    "name": "PET Can Pop 600 ml",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "petcan",
    "subCategoryLabel": "Kaleng PET",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 168 ± 1 mm · Ø/L 75 ± 0,5 mm",
    "weight": "36 ± 2 gr",
    "description": "Pet Can berbahan plastik PET (Polyethylene Terephthalate). Cocok untuk makanan kemasan seperti biskuit, keripik, sambal, permen, kacang, dll. Bahan Food Grade. Warna Pet Can bening. Harga sudah termasuk Tabung, Tutup Alumunium dan Tutup LLD.",
    "image": "/images/produk-entitas/asiapramulia/071-pet-can-pop-600ml.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/petcan/"
  },
  {
    "id": "aspra-072-botol-kopi-1-liter",
    "name": "Botol Kopi 1 Liter",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "botol-horeka",
    "subCategoryLabel": "Kemasan Horeka",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 230 ± 1 mm · Ø/L 83,5 ± 0,5 mm",
    "weight": "45 ± 1 gr",
    "description": "Kemasan Botol Kopi 1 Liter berbahan PET Food Grade dari PT Asia Pramulia Tbk, ideal untuk minuman kafe, jus, kopi, susu, herbal, saus, dan lini Horeca.",
    "image": "/images/produk-entitas/asiapramulia/072-botol-kopi-1ltr.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/botol-horeka/"
  },
  {
    "id": "aspra-073-botol-ayu-1-liter",
    "name": "Botol Ayu 1 Liter",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "botol-horeka",
    "subCategoryLabel": "Kemasan Horeka",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 253 ± 1 mm · Ø/L 83,5 ± 0,5 mm",
    "weight": "45 ± 1,5 gr",
    "description": "Kemasan Botol Ayu 1 Liter berbahan PET Food Grade dari PT Asia Pramulia Tbk, ideal untuk minuman kafe, jus, kopi, susu, herbal, saus, dan lini Horeca.",
    "image": "/images/produk-entitas/asiapramulia/073-botol-ayu-1ltr.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/botol-horeka/"
  },
  {
    "id": "aspra-074-botol-anggun-350-ml",
    "name": "Botol Anggun 350 ml",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "botol-horeka",
    "subCategoryLabel": "Kemasan Horeka",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 148 ± 1 mm · Ø/L 66 ± 0,5 mm",
    "weight": "25 ± 1,5 gr",
    "description": "Kemasan Botol Anggun 350 ml berbahan PET Food Grade dari PT Asia Pramulia Tbk, ideal untuk minuman kafe, jus, kopi, susu, herbal, saus, dan lini Horeca.",
    "image": "/images/produk-entitas/asiapramulia/074-botol-anggun-350ml.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/botol-horeka/"
  },
  {
    "id": "aspra-075-botol-kapsul-140ml-coklat-pet",
    "name": "Botol Kapsul 140 ml Coklat PET",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "cosmetic-and-pharmacy-packaging",
    "subCategoryLabel": "Kemasan Perawatan Pribadi",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 85 ± 1 mm · Ø/L 55 ± 0,5 mm",
    "weight": "19 ± 1 gr",
    "description": "Botol bahan PET (Polyethylene Terephthalate) plastik. Cocok buat kemasan kapsul, vitamin, sirup obat, suplemen makanan, bumbu, dll. Bahan Food Grade. Warna botol Coklat. Harga sudah termasuk tutup botol (warna hitam/putih).",
    "image": "/images/produk-entitas/asiapramulia/075-botol-kapsul-140ml-coklat-pet.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/cosmetic-and-pharmacy-packaging/"
  },
  {
    "id": "aspra-076-botol-kapsul-140ml-pet",
    "name": "Botol Kapsul 140 ml PSS PET",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "cosmetic-and-pharmacy-packaging",
    "subCategoryLabel": "Kemasan Perawatan Pribadi",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 85 ± 1 mm · Ø/L 55 ± 0,5 mm",
    "weight": "19 ± 1 gr",
    "description": "Botol bahan PET (Polyethylene Terephthalate) plastik. Cocok buat kemasan kapsul, vitamin, sirup obat, suplemen makanan, bumbu, dll. Bahan Food Grade. Warna botol Putih Susu (PSS). Harga sudah termasuk tutup botol (warna hitam/putih).",
    "image": "/images/produk-entitas/asiapramulia/076-botol-kapsul-140ml-pss-pet.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/cosmetic-and-pharmacy-packaging/"
  },
  {
    "id": "aspra-077-botol-vitamin-280ml-pet",
    "name": "Botol Vitamin 1000 PET",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "cosmetic-and-pharmacy-packaging",
    "subCategoryLabel": "Kemasan Perawatan Pribadi",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 115 ± 1 mm · Ø/L 65 ± 0,5 mm",
    "weight": "27 ± 1 gr",
    "description": "Botol bahan PET (Polyethylene Terephthalate) plastik. Cocok buat kemasan kapsul, vitamin, sirup obat, suplemen makanan, bumbu, dll. Bahan Food Grade. Warna botol Putih Susu (PSS). Harga sudah termasuk tutup botol (warna hitam/putih).",
    "image": "/images/produk-entitas/asiapramulia/077-botol-vitamin-1000-pet.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/cosmetic-and-pharmacy-packaging/"
  },
  {
    "id": "aspra-078-botol-safe-5-ltr",
    "name": "Botol Aman 5 Liter",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "botol-minyak",
    "subCategoryLabel": "Kemasan Minyak",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 327 ± 1 mm · Ø/L 139 X 157 ± 0,5 mm",
    "weight": "120 ± 4 gr",
    "description": "Botol & kemasan minyak goreng Botol Aman 5 Liter (PET) Food Grade yang kokoh, higienis, dan tahan distribusi ritel maupun curah.",
    "image": "/images/produk-entitas/asiapramulia/078-botol-safe-5ltr.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/botol-minyak/"
  },
  {
    "id": "aspra-079-jar-sealing-machine-portable",
    "name": "Jar Sealing Machine Portable Automatic/semi-automatic",
    "category": "Mesin Kemasan & Minuman",
    "subCategoryId": "lain-lain",
    "subCategoryLabel": "Lainnya",
    "material": "Mesin",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 50-300 mm(customized if over 200 mm) · Ø/L 400 (L) *600 (W) *700 mm",
    "weight": "67 kg",
    "description": "Produk penunjang kemasan industri Jar Sealing Machine Portable Automatic/semi-automatic (Mesin) berkualitas tinggi dari lini produksi PT Asia Pramulia Tbk.",
    "image": "/images/produk-entitas/asiapramulia/079-jar-sealing-machine-portable-automatic-semi-automatic.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/lain-lain/"
  },
  {
    "id": "aspra-080-jar-sealing-machine-portable-putar-a",
    "name": "Jar Sealing Machine Portable – White Non-rotating Can",
    "category": "Mesin Kemasan & Minuman",
    "subCategoryId": "lain-lain",
    "subCategoryLabel": "Lainnya",
    "material": "Mesin",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "Ø/L 320 * 470 * 710 mm",
    "weight": "about 50 kg",
    "description": "Produk penunjang kemasan industri Jar Sealing Machine Portable – White Non-rotating Can (Mesin) berkualitas tinggi dari lini produksi PT Asia Pramulia Tbk.",
    "image": "/images/produk-entitas/asiapramulia/080-jar-sealing-machine-portable-white-non-rotating-can.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/lain-lain/"
  },
  {
    "id": "aspra-081-tutup-bumbu",
    "name": "Tutup Toples Bumbu Polos",
    "category": "Toples & Kemasan Makanan",
    "subCategoryId": "cap",
    "subCategoryLabel": "Tutup Botol dan Toples",
    "material": "PP",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 14 ± 0,2 mm",
    "weight": "4,5 ± 0,5 gr",
    "description": "Penutup presisi Tutup Toples Bumbu Polos (PP) untuk botol dan toples dengan segel rapat (neck ulir, fliptop, tabur bumbu, hingga tutup centel).",
    "image": "/images/produk-entitas/asiapramulia/081-tutup-toples-bumbu-polos.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/cap/"
  },
  {
    "id": "aspra-082-botol-coklat-250ml-nat-pet",
    "name": "Botol Coklat 250 ml",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "botol-horeka",
    "subCategoryLabel": "Kemasan Horeka",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 153,5 ± 1 mm · Ø/L 52 ± 0,5 mm",
    "weight": "27 ± 1 gr",
    "description": "Suitable for beverage product such juice, cocolate drink, coffee, tea,  mineral water, soyband juice, Herbal Juice, Silky Puding, Date palm Juice, Etc. Food grade raw material, “HALAL” sertified. The price included bottle cap.",
    "image": "/images/produk-entitas/asiapramulia/082-botol-coklat-250ml.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/botol-horeka/"
  },
  {
    "id": "aspra-083-toples-udang-300-ml",
    "name": "Toples Udang 300 ml",
    "category": "Toples & Kemasan Makanan",
    "subCategoryId": "toples",
    "subCategoryLabel": "Kemasan Makanan / Biskuit",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 108 ± 1 mm · Ø/L 66 ± 0,5 mm",
    "weight": "21 ± 1 gr",
    "description": "Toples bahan PET (Polyethylene Terephthalate) plastik. Cocok buat makanan kemasan seperti sambal, bumbu olahan, bumbu dapur,bubuk dll. Bahan Food Grade. Warna toples bening. Harga sudah termasuk tutup toples. Tutup tersedia Hi Sheet/Induction. Untuk informasi lebih lanjut, Anda dapat langsung menghubungi nomor Konsultan Penjualan & Pengemasan yang telah tercantum.",
    "image": "/images/produk-entitas/asiapramulia/083-toples-udang-300ml.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/toples/"
  },
  {
    "id": "aspra-084-toples-polos-1200-ml",
    "name": "Toples Polos 1200 ml",
    "category": "Toples & Kemasan Makanan",
    "subCategoryId": "toples",
    "subCategoryLabel": "Kemasan Makanan / Biskuit",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 217 ± 1 mm · Ø/L 91,5 ± 0,5 mm",
    "weight": "61 ± 1 gr",
    "description": "Toples bahan PET (Polyethylene Terephthalate) plastik. Cocok buat makanan kemasan seperti permen, cokelat, biskuit, jelly dll. Bahan Food Grade. Warna toples bening. Harga termasuk body dan tutup. Toples ini memiliki 2 pilihan tutup yaitu tutup centhel (dengan pegangan) dan tutup langgeng (tanpa pegangan).",
    "image": "/images/produk-entitas/asiapramulia/084-toples-polos-1200ml.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/toples/"
  },
  {
    "id": "aspra-085-botol-cabe-200-ml",
    "name": "Botol Cabe 200 ml",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "botol-horeka",
    "subCategoryLabel": "Kemasan Horeka",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 122 ± 1 mm · Ø/L 53 ± 0,5 mm",
    "weight": "14,5 ± 0,5 gr",
    "description": "Botol berbahan plastik PET (Polyethylene Terephthalate). Cocok untuk minuman kemasan seperti jus, susu, sari dele, sari kurma, silky puding, jamu, dan lain-lain. Bahan Food Grade. Warna botol bening. Harga sudah termasuk tutup botol.",
    "image": "/images/produk-entitas/asiapramulia/085-botol-cabe-200ml.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/botol-horeka/"
  },
  {
    "id": "aspra-086-thinwall-750ml",
    "name": "Thinwall Food Container 750 ml",
    "category": "Toples & Kemasan Makanan",
    "subCategoryId": "lain-lain",
    "subCategoryLabel": "Lainnya",
    "material": "PP",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 57 ± 1 MM · Ø/L 92 X 147 ± 0,5 MM",
    "weight": "19 ± 1 GR",
    "description": "Thinwall 750ml can be heated up to 120°C, Food grade raw material, and “HALAL” sertified. The price included thinwall cap.",
    "image": "/images/produk-entitas/asiapramulia/086-thinwall-750ml.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/lain-lain/"
  },
  {
    "id": "aspra-087-pet-can-84-x-110-aluminium-2",
    "name": "PET Can 84X120 Aluminium",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "petcan",
    "subCategoryLabel": "Kaleng PET",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 118 ± 1 mm · Ø/L 84,5 ± 0,5 mm",
    "weight": "40 ± 3 gr",
    "description": "PET Can bahan PET (Polyethylene Terephthalate) plastik. Cocok buat makanan kemasan seperti biskuit, keripik, sambal, permen, kacang, dll. Bahan Food Grade. Warna Pet Can bening. Harga sudah termasuk Tabung, Tutup Alumunium, dan Tutup LLD.",
    "image": "/images/produk-entitas/asiapramulia/087-pet-can-84x120-aluminium.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/petcan/"
  },
  {
    "id": "aspra-088-pet-can-84-x-110-aluminium",
    "name": "PET Can 84X110 Aluminium",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "petcan",
    "subCategoryLabel": "Kaleng PET",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 108 ± 1 mm · Ø/L 84,5 ± 0,5 mm",
    "weight": "40 ± 3 gr",
    "description": "Pet Can berbahan plastik PET (Polyethylene Terephthalate). Cocok untuk makanan kemasan seperti biskuit, keripik, sambal, permen, kacang, dll. Bahan Food Grade. Warna Pet Can bening. Harga sudah termasuk Tabung, Tutup Alumunium dan Tutup LLD.",
    "image": "/images/produk-entitas/asiapramulia/088-pet-can-84x110-aluminium.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/petcan/"
  },
  {
    "id": "aspra-089-botol-saos-620-ml-pull-up",
    "name": "BOTOL SAUS 620 ML Tipe Pull-Up",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "botol-horeka",
    "subCategoryLabel": "Kemasan Horeka",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 267,5 ± 1 mm · Ø/L 65 ± 0,5 mm",
    "weight": "33 ± 1 gr",
    "description": "Botol bahan PET (Polyethylene Terephthalate) plastik. Cocok untuk kemasan kecap, saos, dll. Bahan Food Grade. Warna botol bening. Harga sudah termasuk tutup botol.",
    "image": "/images/produk-entitas/asiapramulia/089-botol-saos-620ml-pull-up.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/botol-horeka/"
  },
  {
    "id": "aspra-090-botol-saos-620-ml-petlin",
    "name": "Botol Saus 620 ml PETLIN",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "botol-horeka",
    "subCategoryLabel": "Kemasan Horeka",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 271 ± 1 mm · Ø/L 65 ± 0,5 mm",
    "weight": "34 ± 1 gr",
    "description": "Botol bahan PET (Polyethylene Terephthalate) plastik. Cocok untuk kemasan kecap, saos, dll. Bahan Food Grade. Warna botol bening. Harga sudah termasuk tutup botol.",
    "image": "/images/produk-entitas/asiapramulia/090-botol-saos-620ml-petlin.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/botol-horeka/"
  },
  {
    "id": "aspra-091-botol-saos-620-ml-fliptop",
    "name": "Botol Saus 620 ml dengan Tutup Fliptop",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "botol-horeka",
    "subCategoryLabel": "Kemasan Horeka",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 267,5 ± 1 mm · Ø/L 65 ± 0,5 mm",
    "weight": "33 ± 1 gr",
    "description": "Botol bahan PET (Polyethylene Terephthalate) plastik. Cocok untuk kemasan kecap, saos, dll. Bahan Food Grade. Warna botol bening. Harga sudah termasuk tutup botol.",
    "image": "/images/produk-entitas/asiapramulia/091-botol-saos-620ml-fliptop.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/botol-horeka/"
  },
  {
    "id": "aspra-092-toples-udang-300-ml-sumpel",
    "name": "Toples Udang 300 ml + Sumpel",
    "category": "Toples & Kemasan Makanan",
    "subCategoryId": "toples",
    "subCategoryLabel": "Kemasan Makanan / Biskuit",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 108 ± 1 mm · Ø/L 66 ± 0,5 mm",
    "weight": "21 ± 1 gr",
    "description": "Toples bahan PET (Polyethylene Terephthalate) plastik. Cocok buat makanan kemasan seperti sambal, bumbu olahan, bumbu dapur,bubuk dll. Bahan Food Grade. Warna toples bening. Harga sudah termasuk tutup toples. Tutup tersedia Hi Sheet/Induction. Untuk informasi lebih lanjut, Anda dapat langsung menghubungi nomor Konsultan Penjualan & Pengemasan yang telah tercantum.",
    "image": "/images/produk-entitas/asiapramulia/092-toples-udang-300ml-sumpel.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/toples/"
  },
  {
    "id": "aspra-093-toples-bumbu-200-ml-sumpel",
    "name": "Toples Bumbu 200 ml + Sumpel",
    "category": "Toples & Kemasan Makanan",
    "subCategoryId": "toples",
    "subCategoryLabel": "Kemasan Makanan / Biskuit",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 110,5 ± 0,5 mm · Ø/L 53,5 ± 0,3 mm",
    "weight": "21 ± 1 gr",
    "description": "Terbuat dari bahan plastik PET (Polyethylene Terephthalate). Cocok untuk makanan kemasan seperti permen, cokelat, biskuit, jelly dll. Bahan Food Grade. Warna toples bening. Harga sudah termasuk body dan tutup. Toples ini memiliki 2 pilihan tutup yaitu tutup centel (dengan pegangan) dan tutup langgeng (tanpa pegangan). Untuk informasi lebih lanjut, Anda dapat langsung menghubungi nomor Konsultan Penjualan & Pengemasan yang telah tercantum.",
    "image": "/images/produk-entitas/asiapramulia/093-toples-bumbu-200ml-sumpel.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/toples/"
  },
  {
    "id": "aspra-094-toples-lada-150-ml-sumpel",
    "name": "Toples Lada 150 ml + Sumpel",
    "category": "Toples & Kemasan Makanan",
    "subCategoryId": "toples",
    "subCategoryLabel": "Kemasan Makanan / Biskuit",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 95 ± 1 mm · Ø/L 54 ± 0,5 mm",
    "weight": "21 ± 1 gr",
    "description": "Toples bahan PET (Polyethylene Terephthalate) plastik. Cocok buat makanan kemasan seperti sambal, bumbu olahan, bumbu dapur,bubuk dll. Bahan Food Grade. Warna toples bening. Harga sudah termasuk tutup toples. Tutup tersedia Hi Sheet/Induction. Untuk informasi lebih lanjut, Anda dapat langsung menghubungi nomor Konsultan Penjualan & Pengemasan yang telah tercantum.",
    "image": "/images/produk-entitas/asiapramulia/094-toples-lada-150ml-sumpel.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/toples/"
  },
  {
    "id": "aspra-095-toples-madu-175-ml-sumpel",
    "name": "Toples Madu 175 ml + Sumpel",
    "category": "Toples & Kemasan Makanan",
    "subCategoryId": "toples",
    "subCategoryLabel": "Kemasan Makanan / Biskuit",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 78,5 ± 0,5 mm · Ø/L 71 ± 0,5 mm",
    "weight": "21 ± 1 gr",
    "description": "Toples bahan PET (Polyethylene Terephthalate) plastik. Cocok buat makanan kemasan seperti sambal, bumbu olahan, bumbu dapur,bubuk dll. Bahan Food Grade. Warna toples bening. Harga sudah termasuk tutup toples. Tutup tersedia Hi Sheet/Induction. Untuk informasi lebih lanjut, Anda dapat langsung menghubungi nomor Konsultan Penjualan & Pengemasan yang telah tercantum.",
    "image": "/images/produk-entitas/asiapramulia/095-toples-madu-175ml-sumpel.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/toples/"
  },
  {
    "id": "aspra-096-toples-pala-100-ml-sumpel",
    "name": "Toples Pala 100 ml + Sumpel",
    "category": "Toples & Kemasan Makanan",
    "subCategoryId": "toples",
    "subCategoryLabel": "Kemasan Makanan / Biskuit",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 70 ± 1 mm · Ø/L 53 ± 0,5 mm",
    "weight": "21 ± 1 gr",
    "description": "Toples bahan PET (Polyethylene Terephthalate) plastik. Cocok buat makanan kemasan seperti sambal, bumbu olahan, bumbu dapur,bubuk dll. Bahan Food Grade. Warna toples bening. Harga sudah termasuk tutup toples. Tutup tersedia Hi Sheet/Induction. Untuk informasi lebih lanjut, Anda dapat langsung menghubungi nomor Konsultan Penjualan & Pengemasan yang telah tercantum.",
    "image": "/images/produk-entitas/asiapramulia/096-toples-pala-100ml-sumpel.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/toples/"
  },
  {
    "id": "aspra-097-egg-tray-kecil",
    "name": "Egg tray kecil",
    "category": "Toples & Kemasan Makanan",
    "subCategoryId": "lain-lain",
    "subCategoryLabel": "Lainnya",
    "material": "HDPE",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 58,5 ± 0,5 MM · Ø/L 295 ± 1 MM X 291 ± 0,5 MM",
    "weight": "165 ± 2 GR",
    "description": "Produk penunjang kemasan industri Egg tray kecil (HDPE) berkualitas tinggi dari lini produksi PT Asia Pramulia Tbk.",
    "image": "/images/produk-entitas/asiapramulia/097-egg-tray-kecil.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/lain-lain/"
  },
  {
    "id": "aspra-098-jar-sealing-machine",
    "name": "Jar Sealing Machine",
    "category": "Mesin Kemasan & Minuman",
    "subCategoryId": "lain-lain",
    "subCategoryLabel": "Lainnya",
    "material": "Mesin",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 50-180 mm (300 mm) · Ø/L 680 x 380 x 1280 mm",
    "weight": "125 kg",
    "description": "Produk penunjang kemasan industri Jar Sealing Machine (Mesin) berkualitas tinggi dari lini produksi PT Asia Pramulia Tbk.",
    "image": "/images/produk-entitas/asiapramulia/098-jar-sealing-machine.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/lain-lain/"
  },
  {
    "id": "aspra-099-botol-bowling-350ml",
    "name": "Botol Bowling 350 ml",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "botol-horeka",
    "subCategoryLabel": "Kemasan Horeka",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 188 ± 1 mm · Ø/L 64,7 ± 0,5 mm",
    "weight": "25 ± 1,5 gr",
    "description": "Suitable for beverage product such juice, cocolate drink, coffee, tea,  mineral water, soyband juice, Herbal Juice, Silky Puding, Date palm Juice, Etc. Food grade raw material, “HALAL” sertified. The price included bottle cap.",
    "image": "/images/produk-entitas/asiapramulia/099-botol-bowling-350ml.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/botol-horeka/"
  },
  {
    "id": "aspra-100-toples-bulat-500-gr",
    "name": "Toples Bulat 500 gr",
    "category": "Toples & Kemasan Makanan",
    "subCategoryId": "toples",
    "subCategoryLabel": "Kemasan Makanan / Biskuit",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 91 ± 1 mm · Ø/L 105,5 ± 0,5 mm",
    "weight": "43 ± 2 gr",
    "description": "Terbuat dari bahan plastik PET (Polyethylene Terephthalate). Cocok untuk makanan kemasan seperti permen, cokelat, biskuit, jelly dll. Bahan Food Grade. Warna toples bening. Harga sudah termasuk body dan tutup. Toples ini memiliki 2 pilihan tutup yaitu tutup centel (dengan pegangan) dan tutup langgeng (tanpa pegangan). Untuk informasi lebih lanjut, Anda dapat langsung menghubungi nomor Konsultan Penjualan & Pengemasan yang telah tercantum.",
    "image": "/images/produk-entitas/asiapramulia/100-toples-bulat-500gr.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/toples/"
  },
  {
    "id": "aspra-101-botol-bintang-900-ml",
    "name": "Botol Bintang 900 ml",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "botol-minyak",
    "subCategoryLabel": "Kemasan Minyak",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 256,4 ± 1 mm · Ø/L 69,4 ± 1 mm",
    "weight": "28 ± 1 gr",
    "description": "Botol berbahan plastik PET (Polyethylene Terephthalate). Cocok digunakan sebagai kemasan minyak. Bahan Food Grade. Warna botol bening. Harga sudah termasuk tutup botol.",
    "image": "/images/produk-entitas/asiapramulia/101-botol-bintang-900ml.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/botol-minyak/"
  },
  {
    "id": "aspra-102-botol-dt-800-ml",
    "name": "Botol DT 800 ml",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "botol-minyak",
    "subCategoryLabel": "Kemasan Minyak",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 263 ± 1 mm · Ø/L 79,5 ± 0,5 mm",
    "weight": "28 ± 1 gr",
    "description": "Botol bahan PET (Polyethylene Terephthalate) plastik. Cocok digunakan sebagai kemasan minyak. Bahan Food Grade. Warna botol bening. Harga sudah termasuk tutup botol.",
    "image": "/images/produk-entitas/asiapramulia/102-botol-dt-800ml.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/botol-minyak/"
  },
  {
    "id": "aspra-103-botol-jeruk-620-ml",
    "name": "Botol Jeruk 620 ml",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "botol-minyak",
    "subCategoryLabel": "Kemasan Minyak",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 248 ± 1 mm · Ø/L 65,5 ± 0,5 mm",
    "weight": "28 ± 1 gr",
    "description": "Botol bahan PET (Polyethylene Terephthalate) plastik. Cocok digunakan sebagai kemasan minyak, saos, dan kecap. Bahan Food Grade. Warna botol bening. Harga sudah termasuk tutup botol.",
    "image": "/images/produk-entitas/asiapramulia/103-botol-jeruk-620ml.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/botol-minyak/"
  },
  {
    "id": "aspra-104-toples-polos-500-ml",
    "name": "Toples Polos 500 ml",
    "category": "Toples & Kemasan Makanan",
    "subCategoryId": "toples",
    "subCategoryLabel": "Kemasan Makanan / Biskuit",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 111 ± 1 mm · Ø/L 86,5 ± 0,5 mm",
    "weight": "43 ± 2 gr",
    "description": "Terbuat dari bahan plastik PET (Polyethylene Terephthalate). Cocok untuk makanan kemasan seperti permen, cokelat, biskuit, jelly dll. Bahan Food Grade. Warna toples bening. Harga sudah termasuk body dan tutup. Toples ini memiliki 2 pilihan tutup yaitu tutup centel (dengan pegangan) dan tutup langgeng (tanpa pegangan). Untuk informasi lebih lanjut, Anda dapat langsung menghubungi nomor Konsultan Penjualan & Pengemasan yang telah tercantum.",
    "image": "/images/produk-entitas/asiapramulia/104-toples-polos-500ml.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/toples/"
  },
  {
    "id": "aspra-105-botol-dt-400-ml",
    "name": "Botol DT 400 ml",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "botol-minyak",
    "subCategoryLabel": "Kemasan Minyak",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 204 ± 1 mm · Ø/L 55 ± 0,5 mm",
    "weight": "14,5 ± 0,5 gr",
    "description": "Botol berbahan plastik PET (Polyethylene Terephthalate). Cocok digunakan sebagai kemasan minyak. Bahan Food Grade. Warna botol bening. Harga sudah termasuk tutup botol.",
    "image": "/images/produk-entitas/asiapramulia/105-botol-dt-400ml.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/botol-minyak/"
  },
  {
    "id": "aspra-106-botol-square-250-ml-petlin",
    "name": "Botol Square 250 ml PETLIN",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "botol-minyak",
    "subCategoryLabel": "Kemasan Minyak",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 185 ± 1 mm · Ø/L 44,5 x 44,5 ± 0,5 mm",
    "weight": "15 ± 1 gr",
    "description": "Botol berbahan plastik PET (Polyethylene Terephthalate). Cocok digunakan sebagai kemasan minyak. Bahan Food Grade. Warna botol bening. Harga sudah termasuk tutup botol.",
    "image": "/images/produk-entitas/asiapramulia/106-botol-square-250ml-petlin.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/botol-minyak/"
  },
  {
    "id": "aspra-107-botol-minyak-485-ml-petlin",
    "name": "Botol Minyak 485 ml PETLIN",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "botol-minyak",
    "subCategoryLabel": "Kemasan Minyak",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 201 ± 1 mm · Ø/L 65,5 ± 0,5 mm",
    "weight": "21 ± 0,5 gr",
    "description": "Botol berbahan plastik PET (Polyethylene Terephthalate). Cocok digunakan sebagai kemasan minyak. Bahan Food Grade. Warna botol bening. Harga sudah termasuk tutup botol.",
    "image": "/images/produk-entitas/asiapramulia/107-botol-minyak-485ml-petlin.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/botol-minyak/"
  },
  {
    "id": "aspra-108-botol-dt-860-ml",
    "name": "Botol DT 860 ml",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "botol-minyak",
    "subCategoryLabel": "Kemasan Minyak",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 263,5 ± 1 mm · Ø/L 78,5 ± 0,5 mm",
    "weight": "28 ± 1 gr",
    "description": "Botol berbahan plastik PET (Polyethylene Terephthalate). Cocok digunakan sebagai kemasan minyak. Bahan Food Grade. Warna botol bening. Harga sudah termasuk tutup botol.",
    "image": "/images/produk-entitas/asiapramulia/108-botol-dt-860ml.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/botol-minyak/"
  },
  {
    "id": "aspra-109-botol-saos-620-ml-ulir",
    "name": "Botol Saus 620 ml Ulir",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "botol-horeka",
    "subCategoryLabel": "Kemasan Horeka",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 278 ± 1 mm · Ø/L 64,5 ± 0,5 mm",
    "description": "Botol bahan PET (Polyethylene Terephthalate) plastik. Cocok untuk kemasan kecap, saos, sirup (tidak bersoda) dll. Bahan Food Grade. Warna botol bening. Harga sudah termasuk tutup botol.",
    "image": "/images/produk-entitas/asiapramulia/109-botol-saos-620ml-ulir.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/botol-horeka/"
  },
  {
    "id": "aspra-110-botol-air-1500-ml",
    "name": "Botol Air 1500 ml",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "botol-horeka",
    "subCategoryLabel": "Kemasan Horeka",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 317,5 ± 1 mm · Ø/L 85,5 ± 0,5 mm",
    "weight": "28 ± 1 gr",
    "description": "Botol bahan PET (Polyethylene Terephthalate) plastik. Cocok buat minuman kemasan seperti jus, susu, sari dele, sari kurma, silky pudding, jamu, air mineral, dll. Bahan Food Grade. Warna botol bening. Harga sudah termasuk tutup botol.",
    "image": "/images/produk-entitas/asiapramulia/110-botol-air-1500ml.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/botol-horeka/"
  },
  {
    "id": "aspra-111-botol-aki-1-lt",
    "name": "Botol Aki 1 Liter",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "botol-horeka",
    "subCategoryLabel": "Kemasan Horeka",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 263 ± 1 mm · Ø/L 79 ± 0,5 mm",
    "weight": "28 ± 1 gr",
    "description": "Botol bahan PET (Polyethylene Terephthalate) plastik. Cocok buat minuman kemasan seperti jus, susu, sari dele, sari kurma, silky puding, jamu, air mineral, minyak, dll. Bahan Food Grade. Warna botol bening. Harga sudah termasuk tutup botol.",
    "image": "/images/produk-entitas/asiapramulia/111-botol-aki-1ltr.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/botol-horeka/"
  },
  {
    "id": "aspra-112-botol-air-600-ml",
    "name": "Botol Air 600 ml",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "botol-horeka",
    "subCategoryLabel": "Kemasan Horeka",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 224,7 ± 1 mm · Ø/L 66 ± 0,5 mm",
    "weight": "14,5 ± 0,5 gr",
    "description": "Botol berbahan plastik PET (Polyethylene Terephthalate). Cocok untuk minuman kemasan seperti jus, susu, sari dele, sari kurma, puding sutra, jamu, dll. Bahan Food Grade. Warna botol bening. Harga sudah termasuk tutup botol.",
    "image": "/images/produk-entitas/asiapramulia/112-botol-air-600ml.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/botol-horeka/"
  },
  {
    "id": "aspra-113-pp-can-75-x-50-aluminium",
    "name": "PP Can 75x50 Aluminium",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "petcan",
    "subCategoryLabel": "Kaleng PET",
    "material": "PP",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 57 ± 0,5 mm · Ø/L 68,5 ± 0,3 mm",
    "weight": "13,5 ± 1 gr",
    "description": "Pet Can berbahan plastik PET (Polyethylene Terephthalate). Cocok untuk makanan kemasan seperti biskuit, keripik, sambal, permen, kacang, dll. Bahan Food Grade. Warna Pet Can bening. Harga sudah termasuk Tabung, Tutup Alumunium dan Tutup LLD.",
    "image": "/images/produk-entitas/asiapramulia/113-pp-can-75x50-aluminium.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/petcan/"
  },
  {
    "id": "aspra-114-botol-ceria-2-ltr",
    "name": "Botol Ceria 2 Liter",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "botol-minyak",
    "subCategoryLabel": "Kemasan Minyak",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 311 ± 1 mm · Ø/L 97 ± 0,5 mm",
    "weight": "68 ± 2 gr",
    "description": "Botol berbahan plastik PET (Polyethylene Terephthalate). Cocok digunakan sebagai kemasan minyak. Bahan Food Grade. Warna botol bening. Harga sudah termasuk tutup botol.",
    "image": "/images/produk-entitas/asiapramulia/114-botol-ceria-2ltr.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/botol-minyak/"
  },
  {
    "id": "aspra-115-botol-dt-430",
    "name": "Botol DT 430 ml",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "botol-minyak",
    "subCategoryLabel": "Kemasan Minyak",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 202 ± 1 mm · Ø/L 58 ± 0,5 mm",
    "weight": "14,5 ± 0,5 gr",
    "description": "Botol berbahan plastik PET (Polyethylene Terephthalate). Cocok digunakan sebagai kemasan minyak. Bahan Food Grade. Warna botol bening. Harga sudah termasuk tutup botol.",
    "image": "/images/produk-entitas/asiapramulia/115-botol-dt-430ml.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/botol-minyak/"
  },
  {
    "id": "aspra-116-botol-aloha-700ml",
    "name": "Botol Aloha 700 ml",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "botol-minyak",
    "subCategoryLabel": "Kemasan Minyak",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 259 ± 1 mm · Ø/L 68,5 ± 0,5 mm",
    "weight": "28 ± 1 gr",
    "description": "Botol berbahan plastik PET (Polyethylene Terephthalate). Cocok digunakan sebagai kemasan minyak. Bahan Food Grade. Warna botol bening. Harga sudah termasuk tutup botol.",
    "image": "/images/produk-entitas/asiapramulia/116-botol-aloha-700ml.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/botol-minyak/"
  },
  {
    "id": "aspra-117-botol-abadi-1-ltr",
    "name": "Botol Abadi 1 Liter",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "botol-minyak",
    "subCategoryLabel": "Kemasan Minyak",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 258 ± 1 mm · Ø/L 72,5 ± 0,5 mm",
    "weight": "28 ± 1 gr",
    "description": "Botol berbahan plastik PET (Polyethylene Terephthalate). Cocok digunakan sebagai kemasan minyak. Bahan Food Grade. Warna botol bening. Harga sudah termasuk tutup botol.",
    "image": "/images/produk-entitas/asiapramulia/117-botol-abadi-1ltr.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/botol-minyak/"
  },
  {
    "id": "aspra-118-egg-tray",
    "name": "Egg Tray",
    "category": "Toples & Kemasan Makanan",
    "subCategoryId": "lain-lain",
    "subCategoryLabel": "Lainnya",
    "material": "HDPE",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 50 ± 0,5 MM · Ø/L 314 ± 1 MM X 315,5 ± 0,5 MM",
    "weight": "220 ± 3 GR",
    "description": "Produk penunjang kemasan industri Egg Tray (HDPE) berkualitas tinggi dari lini produksi PT Asia Pramulia Tbk.",
    "image": "/images/produk-entitas/asiapramulia/118-egg-tray.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/lain-lain/"
  },
  {
    "id": "aspra-119-toples-polos-600-ml",
    "name": "Toples Polos 600 ml",
    "category": "Toples & Kemasan Makanan",
    "subCategoryId": "toples",
    "subCategoryLabel": "Kemasan Makanan / Biskuit",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 130 ± 1 mm · Ø/L 91,5 ± 0,5 mm",
    "weight": "43 ± 2 gr",
    "description": "Terbuat dari bahan plastik PET (Polyethylene Terephthalate). Cocok untuk makanan kemasan seperti permen, cokelat, biskuit, jelly dll. Bahan Food Grade. Warna toples bening. Harga sudah termasuk body dan tutup. Toples ini memiliki 2 pilihan tutup yaitu tutup centel (dengan pegangan) dan tutup langgeng (tanpa pegangan). Untuk informasi lebih lanjut, Anda dapat langsung menghubungi nomor Konsultan Penjualan & Pengemasan yang telah tercantum.",
    "image": "/images/produk-entitas/asiapramulia/119-toples-polos-600ml.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/toples/"
  },
  {
    "id": "aspra-120-toples-bulat-1-kg",
    "name": "Toples Bulat 1 kg",
    "category": "Toples & Kemasan Makanan",
    "subCategoryId": "toples",
    "subCategoryLabel": "Kemasan Makanan / Biskuit",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 125 ± 1 mm · Ø/L 120 ± 0,5 mm",
    "weight": "43 ± 2 gr",
    "description": "Terbuat dari bahan plastik PET (Polyethylene Terephthalate). Cocok untuk makanan kemasan seperti permen, cokelat, biskuit, jelly dll. Bahan Food Grade. Warna toples bening. Harga sudah termasuk body dan tutup. Toples ini memiliki 2 pilihan tutup yaitu tutup centel (dengan pegangan) dan tutup langgeng (tanpa pegangan). Untuk informasi lebih lanjut, Anda dapat langsung menghubungi nomor Konsultan Penjualan & Pengemasan yang telah tercantum.",
    "image": "/images/produk-entitas/asiapramulia/120-toples-bulat-1kg.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/toples/"
  },
  {
    "id": "aspra-121-toples-polos-900-ml",
    "name": "Toples Polos 900 ml",
    "category": "Toples & Kemasan Makanan",
    "subCategoryId": "toples",
    "subCategoryLabel": "Kemasan Makanan / Biskuit",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 170 ± 1 mm · Ø/L 91,5 ± 0,5 mm",
    "weight": "61 ± 1 gr",
    "description": "Toples bahan PET (Polyethylene Terephthalate) plastik. Cocok buat makanan kemasan seperti permen, cokelat, biskuit, jelly dll. Bahan Food Grade. Warna toples bening. Harga termasuk body dan tutup. Toples ini memiliki 2 pilihan tutup yaitu tutup centel (dengan pegangan) dan tutup langgeng (tanpa pegangan).",
    "image": "/images/produk-entitas/asiapramulia/121-toples-polos-900ml.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/toples/"
  },
  {
    "id": "aspra-122-toples-long-stik",
    "name": "Toples Stik Panjang",
    "category": "Toples & Kemasan Makanan",
    "subCategoryId": "toples",
    "subCategoryLabel": "Kemasan Makanan / Biskuit",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 174,5 ± 1 mm · Ø/L 98 ± 0,5 mm",
    "weight": "61 ± 1 gr",
    "description": "Toples bahan PET (Polyethylene Terephthalate) plastik. Cocok buat makanan kemasan seperti permen, cokelat, biskuit, jelly dll. Bahan Food Grade. Warna toples bening. Harga termasuk body dan tutup. Toples ini memiliki 2 pilihan tutup yaitu tutup centel (dengan pegangan) dan tutup langgeng (tanpa pegangan).",
    "image": "/images/produk-entitas/asiapramulia/122-toples-long-stik.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/toples/"
  },
  {
    "id": "aspra-123-pail-25kg",
    "name": "Pail 25 kg",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "pail",
    "subCategoryLabel": "Kemasan Cat",
    "material": "PP",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 370,5 ± 1 mm · Ø/L 269 ± 0,5 mm",
    "weight": "775 ± 5 gr",
    "description": "Ember dengan bahan PP (Polypropylene). Dapat digunakan sebagai kemasan kucing bahkan makanan. Bahan Food Grade. Warna ember PSS (Putih Susu). Harga sudah termasuk tutup dan pegangan.",
    "image": "/images/produk-entitas/asiapramulia/123-pail-25kg.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/pail/"
  },
  {
    "id": "aspra-124-pail-10kg",
    "name": "Pail 10 kg",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "pail",
    "subCategoryLabel": "Kemasan Cat",
    "material": "PP",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 262 ± 1 mm · Ø/L 229 ± 1 mm",
    "weight": "383 ± 7 gr",
    "description": "Ember dengan bahan PP (Polypropylene). Dapat digunakan sebagai kemasan kucing bahkan makanan. Bahan Food Grade. Warna ember PSS (Putih Susu). Harga sudah termasuk tutup dan pegangan. Untuk informasi lebih lanjut, Anda dapat langsung menghubungi nomor Konsultan Penjualan & Pengemasan yang telah tercantum.",
    "image": "/images/produk-entitas/asiapramulia/124-pail-10kg.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/pail/"
  },
  {
    "id": "aspra-125-kaleng-metal-1kg",
    "name": "Kaleng Metal 1 kg",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "pail",
    "subCategoryLabel": "Kemasan Cat",
    "material": "PP",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 145 ± 0,5 mm · Ø/L 102,5 ± 0,3 mm",
    "weight": "72 ± 2 gr",
    "description": "Kaleng dengan bahan PP (Polypropylene ). Dapat digunakan sebagai kemasan kucing bahkan makanan. Bahan Food Grade. Warna kaleng PSS (Putih Susu). Harga sudah termasuk tutup. Untuk informasi lebih lanjut, Anda dapat langsung menghubungi nomor Konsultan Penjualan & Pengemasan yang telah tercantum.",
    "image": "/images/produk-entitas/asiapramulia/125-kaleng-metal-1kg.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/pail/"
  },
  {
    "id": "aspra-126-pail-5-kg",
    "name": "Pail 5 kg",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "pail",
    "subCategoryLabel": "Kemasan Cat",
    "material": "PP",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 200 ± 1 mm · Ø/L 163 ± 0,5 mm",
    "weight": "180 ± 3 gr",
    "description": "Ember dengan bahan PP (Polypropylene). Dapat digunakan sebagai kemasan kucing bahkan makanan. Bahan Food Grade. Warna ember PSS (Putih Susu). Harga sudah termasuk tutup dan pegangan. Untuk informasi lebih lanjut, Anda dapat langsung menghubungi nomor Konsultan Penjualan & Pengemasan yang telah tercantum.",
    "image": "/images/produk-entitas/asiapramulia/126-pail-5kg.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/pail/"
  },
  {
    "id": "aspra-127-galon-5kg-a",
    "name": "Galon 5 kg",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "pail",
    "subCategoryLabel": "Kemasan Cat",
    "material": "PP",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 190,5 ± 0,5 mm · Ø/L 178 ± 0,5 mm",
    "weight": "175 ± 3 gr",
    "description": "Galon dengan bahan PP (Polypropylene). Dapat digunakan sebagai kemasan kucing bahkan makanan. Bahan Food Grade. Warna galon PSS (Putih Susu). Harga sudah termasuk tutup dan pegangan. Untuk informasi lebih lanjut, Anda dapat langsung menghubungi nomor Konsultan Penjualan & Pengemasan yang telah tercantum.",
    "image": "/images/produk-entitas/asiapramulia/127-galon-5kg.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/pail/"
  },
  {
    "id": "aspra-128-galon-25kg",
    "name": "Galon 2,5 kg",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "pail",
    "subCategoryLabel": "Kemasan Cat",
    "material": "PP",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 165 ± 1 mm · Ø/L 151 ± 0,3 mm",
    "weight": "130 ± 2 gr",
    "description": "Galon dengan bahan PP (Polypropylene ). Dapat digunakan sebagai kemasan kucing bahkan makanan. Bahan Food Grade. Warna galon PSS (Putih Susu). Harga sudah termasuk tutup dan pegangan. Untuk informasi lebih lanjut, Anda dapat langsung menghubungi nomor Konsultan Penjualan & Pengemasan yang telah tercantum.",
    "image": "/images/produk-entitas/asiapramulia/128-galon-2-5kg.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/pail/"
  },
  {
    "id": "aspra-129-kaleng-1-kg",
    "name": "Kaleng 1 kg",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "pail",
    "subCategoryLabel": "Kemasan Cat",
    "material": "PP",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 130,5 ± 0,5 mm · Ø/L 107 ± 0,3 mm",
    "weight": "65 ± 2,5 gr",
    "description": "Kaleng dengan bahan PP (Polypropylene ). Dapat digunakan sebagai kemasan kucing bahkan makanan. Bahan Food Grade. Warna kaleng PSS (Putih Susu). Harga sudah termasuk tutup. Untuk informasi lebih lanjut, Anda dapat langsung menghubungi nomor Konsultan Penjualan & Pengemasan yang telah tercantum.",
    "image": "/images/produk-entitas/asiapramulia/129-kaleng-1kg.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/pail/"
  },
  {
    "id": "aspra-130-galon-air-19-ltr-natural",
    "name": "Galon Air 19 Liter Natural",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "galon-air",
    "subCategoryLabel": "Galon Air dan Kemasan AMDK",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 492 ± 5 mm · Ø/L 274 ± 5 mm",
    "weight": "680 ± 5 gr",
    "description": "Galon bahan PET (Polyethylene Terephthalate) plastik. Cocok untuk AMDK. Bahan Food Grade dan BPA Free. Warna galon natural.",
    "image": "/images/produk-entitas/asiapramulia/130-galon-air-19ltr-natural.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/galon-air/"
  },
  {
    "id": "aspra-131-galon-air-12-ltr-biru",
    "name": "Galon Guci 12 Liter Biru Kran",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "galon-air",
    "subCategoryLabel": "Galon Air dan Kemasan AMDK",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 315 ± 1 mm · Ø/L 258 ± 2 mm",
    "weight": "386 ± 4 gr",
    "description": "Galon bahan PET (Polyethylene Terephthalate) plastik. Cocok untuk AMDK, juice, minuman apapun. Bahan Food Grade dan BPA Free. Warna galon natural. Harga sudah termasuk tutup dan kran.",
    "image": "/images/produk-entitas/asiapramulia/131-galon-guci-12ltr-biru-kran.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/galon-air/"
  },
  {
    "id": "aspra-132-galon-air-19-ltr-mulut-lebar-kran",
    "name": "Galon Guci 19 Liter Kran",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "galon-air",
    "subCategoryLabel": "Galon Air dan Kemasan AMDK",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 425 ± 5 mm · Ø/L 276 ± 5 mm",
    "weight": "635 ± 5 gr",
    "description": "Galon berbahan plastik PET (Polyethylene Terephthalate). Cocok untuk AMDK, jus, minuman apapun. Bahan Food Grade dan BPA Free. Warna galon natural. Harga sudah termasuk tutup dan kran.",
    "image": "/images/produk-entitas/asiapramulia/132-galon-guci-19ltr-kran.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/galon-air/"
  },
  {
    "id": "aspra-133-galon-air-19-ltr-biru",
    "name": "Galon Air 19 Liter Biru PET ( BPA FREE )",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "galon-air",
    "subCategoryLabel": "Galon Air dan Kemasan AMDK",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 492 ± 5 mm · Ø/L 274 ± 5 mm",
    "weight": "710 ± 3 gr",
    "description": "Galon bahan PET (Polyethylene Terephthalate) plastik. Cocok untuk AMDK. Bahan Food Grade dan BPA Free. Warna galon biru.",
    "image": "/images/produk-entitas/asiapramulia/133-galon-air-19ltr-biru-pet-bpa-free.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/galon-air/"
  },
  {
    "id": "aspra-134-galon-air-5-ltr-kran",
    "name": "Galon Air 5 Liter dengan Kran",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "galon-air",
    "subCategoryLabel": "Galon Air dan Kemasan AMDK",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 315,5 ± 1,5 mm · Ø/L 171 ± 1 mm",
    "weight": "120 ± 4 gr",
    "description": "Galon berbahan plastik PET (Polyethylene Terephthalate). Cocok untuk AMDK, jus, minuman apapun. Bahan Food Grade dan BPA Free. Warna galon natural. Harga sudah termasuk tutup dan kran.",
    "image": "/images/produk-entitas/asiapramulia/134-galon-air-5ltr-kran.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/galon-air/"
  },
  {
    "id": "aspra-135-galon-air-5-ltr-biru",
    "name": "Galon Air 5 Liter Biru",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "galon-air",
    "subCategoryLabel": "Galon Air dan Kemasan AMDK",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 315,5 ± 1,5 mm · Ø/L 171 ± 1 mm",
    "weight": "120 ± 4 gr",
    "description": "Galon bahan PET (Polyethylene Terephthalate) plastik. Cocok untuk AMDK. Bahan Food Grade dan BPA Free. Warna galon biru.",
    "image": "/images/produk-entitas/asiapramulia/135-galon-air-5ltr-biru.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/galon-air/"
  },
  {
    "id": "aspra-136-galon-air-2-liter",
    "name": "Galon Air 2 Liter",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "galon-air",
    "subCategoryLabel": "Galon Air dan Kemasan AMDK",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 230 ± 1 mm · Ø/L 133 ± 0,5 mm",
    "weight": "120 ± 4 gr",
    "description": "Galon bahan PET (Polyethylene Terephthalate) plastik. Cocok untuk AMDK. Bahan Food Grade dan BPA Free. Warna galon biru.",
    "image": "/images/produk-entitas/asiapramulia/136-galon-air-2ltr.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/galon-air/"
  },
  {
    "id": "aspra-137-botol-barokah-250ml",
    "name": "Botol Barokah 250 ml",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "botol-minyak",
    "subCategoryLabel": "Kemasan Minyak",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 167 ± 1 mm · Ø/L 47 ± 0,5 mm",
    "weight": "14,5 ± 0,5 gr",
    "description": "Botol berbahan plastik PET (Polyethylene Terephthalate). Cocok digunakan sebagai kemasan minyak. Bahan Food Grade. Warna botol bening. Harga sudah termasuk tutup botol.",
    "image": "/images/produk-entitas/asiapramulia/137-botol-barokah-250ml.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/botol-minyak/"
  },
  {
    "id": "aspra-138-botol-kuda-1l",
    "name": "Botol Kuda 1 Liter",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "botol-minyak",
    "subCategoryLabel": "Kemasan Minyak",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 263,5 ± 1 mm · Ø/L 80 ± 0,5 mm",
    "weight": "28 ± 1 gr",
    "description": "Botol berbahan plastik PET (Polyethylene Terephthalate). Cocok digunakan sebagai kemasan minyak. Bahan Food Grade. Warna botol bening. Harga sudah termasuk tutup botol.",
    "image": "/images/produk-entitas/asiapramulia/138-botol-kuda-1ltr.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/botol-minyak/"
  },
  {
    "id": "aspra-139-toples-astor-medium",
    "name": "Toples Astor Ukuran Sedang",
    "category": "Toples & Kemasan Makanan",
    "subCategoryId": "toples",
    "subCategoryLabel": "Kemasan Makanan / Biskuit",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 168 ± 1 mm · Ø/L 145,5 ± 0,5 mm",
    "weight": "98 ± 3 gr",
    "description": "Terbuat dari bahan plastik PET (Polyethylene Terephthalate). Cocok untuk makanan kemasan seperti permen, cokelat, biskuit, jelly dll. Bahan Food Grade. Warna toples bening. Harga sudah termasuk body dan tutup. Toples ini memiliki 2 pilihan tutup yaitu tutup centel (dengan pegangan) dan tutup langgeng (tanpa pegangan). Untuk informasi lebih lanjut, Anda dapat langsung menghubungi nomor Konsultan Penjualan & Pengemasan yang telah tercantum.",
    "image": "/images/produk-entitas/asiapramulia/139-toples-astor-medium.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/toples/"
  },
  {
    "id": "aspra-140-toples-astor-jumbo",
    "name": "Toples Astor Jumbo",
    "category": "Toples & Kemasan Makanan",
    "subCategoryId": "toples",
    "subCategoryLabel": "Kemasan Makanan / Biskuit",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 168 ± 1 mm · Ø/L 143,5 ± 0,5 mm",
    "weight": "98 ± 3 gr",
    "description": "Terbuat dari bahan plastik PET (Polyethylene Terephthalate). Cocok untuk makanan kemasan seperti permen, cokelat, biskuit, jelly dll. Bahan Food Grade. Warna toples bening. Harga sudah termasuk body dan tutup. Toples ini memiliki 2 pilihan tutup yaitu tutup centel (dengan pegangan) dan tutup langgeng (tanpa pegangan). Untuk informasi lebih lanjut, Anda dapat langsung menghubungi nomor Konsultan Penjualan & Pengemasan yang telah tercantum.",
    "image": "/images/produk-entitas/asiapramulia/140-toples-astor-jumbo.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/toples/"
  },
  {
    "id": "aspra-141-toplesbulat-18-kg",
    "name": "Toples Bulat 1,8 kg",
    "category": "Toples & Kemasan Makanan",
    "subCategoryId": "toples",
    "subCategoryLabel": "Kemasan Makanan / Biskuit",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 212 ± 1 mm · Ø/L 119 ± 0,5 mm",
    "weight": "61 ± 1 gr",
    "description": "Terbuat dari bahan plastik PET (Polyethylene Terephthalate). Cocok untuk makanan kemasan seperti permen, cokelat, biskuit, jelly dll. Bahan Food Grade. Warna toples bening. Harga sudah termasuk body dan tutup. Toples ini memiliki 2 pilihan tutup yaitu tutup centel (dengan pegangan) dan tutup langgeng (tanpa pegangan). Untuk informasi lebih lanjut, Anda dapat langsung menghubungi nomor Konsultan Penjualan & Pengemasan yang telah tercantum.",
    "image": "/images/produk-entitas/asiapramulia/141-toples-bulat-1-8kg.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/toples/"
  },
  {
    "id": "aspra-142-toples-bulat-16-kg",
    "name": "Toples Bulat 1,6 kg",
    "category": "Toples & Kemasan Makanan",
    "subCategoryId": "toples",
    "subCategoryLabel": "Kemasan Makanan / Biskuit",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 188,5 ± 1 mm · Ø/L 119 ± 0,5 mm",
    "weight": "61 ± 1 gr",
    "description": "Terbuat dari bahan plastik PET (Polyethylene Terephthalate). Cocok untuk makanan kemasan seperti permen, cokelat, biskuit, jelly dll. Bahan Food Grade. Warna toples bening. Harga sudah termasuk body dan tutup. Toples ini memiliki 2 pilihan tutup yaitu tutup centel (dengan pegangan) dan tutup langgeng (tanpa pegangan). Untuk informasi lebih lanjut, Anda dapat langsung menghubungi nomor Konsultan Penjualan & Pengemasan yang telah tercantum.",
    "image": "/images/produk-entitas/asiapramulia/142-toples-bulat-1-6kg.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/toples/"
  },
  {
    "id": "aspra-143-toples-kotak-1-kg",
    "name": "Toples Kotak 1 kg",
    "category": "Toples & Kemasan Makanan",
    "subCategoryId": "toples",
    "subCategoryLabel": "Kemasan Makanan / Biskuit",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 172 ± 1 mm · Ø/L 88 X 91 ± 0,5 mm",
    "weight": "61 ± 1 gr",
    "description": "Terbuat dari bahan plastik PET (Polyethylene Terephthalate). Cocok untuk makanan kemasan seperti permen, cokelat, biskuit, jelly dll. Bahan Food Grade. Warna toples bening. Harga sudah termasuk body dan tutup. Toples ini memiliki 2 pilihan tutup yaitu tutup centel (dengan pegangan) dan tutup langgeng (tanpa pegangan). Untuk informasi lebih lanjut, Anda dapat langsung menghubungi nomor Konsultan Penjualan & Pengemasan yang telah tercantum.",
    "image": "/images/produk-entitas/asiapramulia/143-toples-kotak-1kg.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/toples/"
  },
  {
    "id": "aspra-144-toples-rempah-150ml",
    "name": "Toples Rempah-rempah 150 ml",
    "category": "Toples & Kemasan Makanan",
    "subCategoryId": "toples",
    "subCategoryLabel": "Kemasan Makanan / Biskuit",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 81,5 ± 0,5 mm · Ø/L 54,5 ± 0,5 mm",
    "weight": "21 ± 1 gr",
    "description": "Toples bahan PET (Polyethylene Terephthalate) plastik. Cocok buat makanan kemasan seperti sambal, bumbu olahan, bumbu dapur,bubuk dll. Bahan Food Grade. Warna toples bening. Harga sudah termasuk tutup toples. Tutup tersedia Hi Sheet/Induction. Untuk informasi lebih lanjut, Anda dapat langsung menghubungi nomor Konsultan Penjualan & Pengemasan yang telah tercantum.",
    "image": "/images/produk-entitas/asiapramulia/144-toples-rempah-150ml.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/toples/"
  },
  {
    "id": "aspra-145-toples-pala-100-ml",
    "name": "Toples Pala 100 ml",
    "category": "Toples & Kemasan Makanan",
    "subCategoryId": "toples",
    "subCategoryLabel": "Kemasan Makanan / Biskuit",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 70 ± 1 mm · Ø/L 53 ± 0,5 mm",
    "weight": "21 ± 1 gr",
    "description": "Toples bahan PET (Polyethylene Terephthalate) plastik. Cocok buat makanan kemasan seperti sambal, bumbu olahan, bumbu dapur,bubuk dll. Bahan Food Grade. Warna toples bening. Harga sudah termasuk tutup toples. Tutup tersedia Hi Sheet/Induction. Untuk informasi lebih lanjut, Anda dapat langsung menghubungi nomor Konsultan Penjualan & Pengemasan yang telah tercantum.",
    "image": "/images/produk-entitas/asiapramulia/145-toples-pala-100ml.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/toples/"
  },
  {
    "id": "aspra-146-toplesmadu-175-ml",
    "name": "Toples Madu 175 ml",
    "category": "Toples & Kemasan Makanan",
    "subCategoryId": "toples",
    "subCategoryLabel": "Kemasan Makanan / Biskuit",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 78,5 ± 0,5 mm · Ø/L 71 ± 0,5 mm",
    "weight": "21 ± 1 gr",
    "description": "Toples bahan PET (Polyethylene Terephthalate) plastik. Cocok buat makanan kemasan seperti sambal, bumbu olahan, bumbu dapur,bubuk dll. Bahan Food Grade. Warna toples bening. Harga sudah termasuk tutup toples. Tutup tersedia Hi Sheet/Induction. Untuk informasi lebih lanjut, Anda dapat langsung menghubungi nomor Konsultan Penjualan & Pengemasan yang telah tercantum.",
    "image": "/images/produk-entitas/asiapramulia/146-toples-madu-175ml.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/toples/"
  },
  {
    "id": "aspra-147-toples-lada-150-ml",
    "name": "Toples Lada 150 ml",
    "category": "Toples & Kemasan Makanan",
    "subCategoryId": "toples",
    "subCategoryLabel": "Kemasan Makanan / Biskuit",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 95 ± 1 mm · Ø/L 54 ± 0,5 mm",
    "weight": "21 ± 1 gr",
    "description": "Toples bahan PET (Polyethylene Terephthalate) plastik. Cocok buat makanan kemasan seperti sambal, bumbu olahan, bumbu dapur,bubuk dll. Bahan Food Grade. Warna toples bening. Harga sudah termasuk tutup toples. Tutup tersedia Hi Sheet/Induction. Untuk informasi lebih lanjut, Anda dapat langsung menghubungi nomor Konsultan Penjualan & Pengemasan yang telah tercantum.",
    "image": "/images/produk-entitas/asiapramulia/147-toples-lada-150ml.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/toples/"
  },
  {
    "id": "aspra-148-toplesbumbu-200-ml",
    "name": "Toples Bumbu 200 ml",
    "category": "Toples & Kemasan Makanan",
    "subCategoryId": "toples",
    "subCategoryLabel": "Kemasan Makanan / Biskuit",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 110,5 ± 0,5 mm · Ø/L 53,5 ± 0,3 mm",
    "weight": "21 ± 1 gr",
    "description": "Toples bahan PET (Polyethylene Terephthalate) plastik. Cocok buat makanan kemasan seperti sambal, bumbu olahan, bumbu dapur,bubuk dll. Bahan Food Grade. Warna toples bening. Harga sudah termasuk tutup toples. Tutup tersedia Hi Sheet/Induction. Untuk informasi lebih lanjut, Anda dapat langsung menghubungi nomor Konsultan Penjualan & Pengemasan yang telah tercantum.",
    "image": "/images/produk-entitas/asiapramulia/148-toples-bumbu-200ml.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/toples/"
  },
  {
    "id": "aspra-149-pet-can-juice",
    "name": "PET Can Juice 350 ml",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "petcan",
    "subCategoryLabel": "Kaleng PET",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 123,5 ± 1 mm · Ø/L 68,7 ± 0,5 mm",
    "weight": "26 ± 1,5 gr",
    "description": "Pet Can berbahan plastik PET (Polyethylene Terephthalate). Cocok untuk makanan kemasan seperti biskuit, keripik, sambal, permen, kacang, dll. Bahan Food Grade. Warna Pet Can bening. Harga sudah termasuk Tabung, Tutup Alumunium dan Tutup LLD.",
    "image": "/images/produk-entitas/asiapramulia/149-pet-can-juice.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/petcan/"
  },
  {
    "id": "aspra-150-pet-can-84-x-300",
    "name": "PET Can 84X300 Aluminium",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "petcan",
    "subCategoryLabel": "Kaleng PET",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 300 ± 1 mm · Ø/L 84,5 ± 0,5 mm",
    "weight": "55 ± 3 gr",
    "description": "Pet Can bahan PET (Polyethylene Terephthalate) plastik. Cocok buat makanan kemasan seperti biskuit, keripik, sambal, permen, kacang, dll. Bahan Food Grade. Warna Pet Can bening. Harga sudah termasuk Tabung, Tutup Aluminium dan Tutup LLD.",
    "image": "/images/produk-entitas/asiapramulia/150-pet-can-84x300-aluminium.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/petcan/"
  },
  {
    "id": "aspra-151-pet-can-84-x-200",
    "name": "PET Can 84X200 Aluminium",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "petcan",
    "subCategoryLabel": "Kaleng PET",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 200 ± 1 mm · Ø/L 84,5 ± 0,5 mm",
    "weight": "53 ± 3 gr",
    "description": "Pet Can bahan PET (Polyethylene Terephthalate) plastik. Cocok buat makanan kemasan seperti biskuit, keripik, sambal, permen, kacang, dll. Bahan Food Grade. Warna Pet Can bening. Harga sudah termasuk Tabung, Tutup Aluminium dan Tutup LLD.",
    "image": "/images/produk-entitas/asiapramulia/151-pet-can-84x200-aluminium.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/petcan/"
  },
  {
    "id": "aspra-152-pet-can-84-x-135",
    "name": "PET Can 84X135 Aluminium",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "petcan",
    "subCategoryLabel": "Kaleng PET",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 135 ± 1 mm · Ø/L 84,5 ± 0,5 mm",
    "weight": "50 ± 3 gr",
    "description": "Pet Can berbahan plastik PET (Polyethylene Terephthalate). Cocok untuk makanan kemasan seperti biskuit, keripik, sambal, permen, kacang, dll. Bahan Food Grade. Warna Pet Can bening. Harga sudah termasuk Tabung, Tutup Alumunium dan Tutup LLD.",
    "image": "/images/produk-entitas/asiapramulia/152-pet-can-84x135-aluminium.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/petcan/"
  },
  {
    "id": "aspra-153-pet-can-84-x-120",
    "name": "Kaleng PET 84X120",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "petcan",
    "subCategoryLabel": "Kaleng PET",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 118 ± 1 mm · Ø/L 84 ± 0,5 mm",
    "weight": "42 ± 1 gr",
    "description": "Pet Can berbahan plastik PET (Polyethylene Terephthalate). Cocok untuk makanan kemasan seperti biskuit, keripik, sambal, permen, kacang, dll. Bahan Food Grade. Warna Pet Can bening. Harga sudah termasuk Tabung, Tutup Alumunium dan Tutup LLD.",
    "image": "/images/produk-entitas/asiapramulia/153-kaleng-pet-84x120.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/petcan/"
  },
  {
    "id": "aspra-154-pet-can-84-x-110",
    "name": "KALENG PET 84 x 110",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "petcan",
    "subCategoryLabel": "Kaleng PET",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 108 ± 1 mm · Ø/L 84,5 ± 0,5 mm",
    "weight": "42 ± 3 gr",
    "description": "Pet Can berbahan plastik PET (Polyethylene Terephthalate). Cocok untuk makanan kemasan seperti biskuit, keripik, sambal, permen, kacang, dll. Bahan Food Grade. Warna Pet Can bening. Harga sudah termasuk Tabung, Tutup Alumunium dan Tutup LLD.",
    "image": "/images/produk-entitas/asiapramulia/154-kaleng-pet-84-x-110.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/petcan/"
  },
  {
    "id": "aspra-155-pet-can-84-x-60",
    "name": "PET Can 84X60 Aluminium",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "petcan",
    "subCategoryLabel": "Kaleng PET",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 59 ± 0,5 mm · Ø/L 84,5 ± 0,5 mm",
    "weight": "12 ± 1,5 gr",
    "description": "Pet Can berbahan plastik PET (Polyethylene Terephthalate). Cocok untuk makanan kemasan seperti biskuit, keripik, sambal, permen, kacang, dll. Bahan Food Grade. Warna Pet Can bening. Harga sudah termasuk Tabung, Tutup Alumunium dan Tutup LLD.",
    "image": "/images/produk-entitas/asiapramulia/155-pet-can-84x60-aluminium.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/petcan/"
  },
  {
    "id": "aspra-156-pet-can-75-x-90",
    "name": "PET Can 75X90 Aluminium",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "petcan",
    "subCategoryLabel": "Kaleng PET",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 88 ± 0,5 mm · Ø/L 67,5 ± 0,5 mm",
    "weight": "16 ± 1,5 gr",
    "description": "Pet Can berbahan plastik PET (Polyethylene Terephthalate). Cocok untuk makanan kemasan seperti biskuit, keripik, sambal, permen, kacang, dll. Bahan Food Grade. Warna Pet Can bening. Harga sudah termasuk Tabung, Tutup Alumunium dan Tutup LLD.",
    "image": "/images/produk-entitas/asiapramulia/156-pet-can-75x90-aluminium.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/petcan/"
  },
  {
    "id": "aspra-157-pet-can-75-x-50",
    "name": "PET Can 75X50 Aluminium",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "petcan",
    "subCategoryLabel": "Kaleng PET",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 50 ± 1 mm · Ø/L 68 ± 0,5 mm",
    "weight": "11 ± 1 gr",
    "description": "Pet Can berbahan plastik PET (Polyethylene Terephthalate). Cocok untuk makanan kemasan seperti biskuit, keripik, sambal, permen, kacang, dll. Bahan Food Grade. Warna Pet Can bening. Harga sudah termasuk Tabung, Tutup Alumunium dan Tutup LLD.",
    "image": "/images/produk-entitas/asiapramulia/157-pet-can-75x50-aluminium.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/petcan/"
  },
  {
    "id": "aspra-158-botol-gingseng-150-ml",
    "name": "Botol Gingseng 150 ml",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "botol-horeka",
    "subCategoryLabel": "Kemasan Horeka",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 131,5 ± 1 mm · Ø/L 47,5 ± 0,5 mm",
    "weight": "14,5 ± 0,5 gr",
    "description": "Botol berbahan plastik PET (Polyethylene Terephthalate). Cocok untuk minuman kemasan seperti jus, susu, sari dele, sari kurma, silky puding, jamu, dan lain-lain. Bahan Food Grade. Warna botol bening. Harga sudah termasuk tutup botol.",
    "image": "/images/produk-entitas/asiapramulia/158-botol-gingseng-150ml.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/botol-horeka/"
  },
  {
    "id": "aspra-159-botol-juice-500-ml",
    "name": "Botol Jus 500 ml",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "botol-horeka",
    "subCategoryLabel": "Kemasan Horeka",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 179 ± 1 mm · Ø/L 68,2 ± 0,5 mm",
    "weight": "14,5 ± 0,5 gr",
    "description": "Botol berbahan plastik PET (Polyethylene Terephthalate). Cocok untuk minuman kemasan seperti jus, susu, sari dele, sari kurma, puding sutra, jamu, dll. Bahan Food Grade. Warna botol bening. Harga sudah termasuk tutup botol.",
    "image": "/images/produk-entitas/asiapramulia/159-botol-juice-500ml.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/botol-horeka/"
  },
  {
    "id": "aspra-160-botol-detox-250-ml",
    "name": "Botol Detox250 ml",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "botol-horeka",
    "subCategoryLabel": "Kemasan Horeka",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 110,5 ± 1 mm · Ø/L 64,5 ± 0,5 mm",
    "weight": "14,5 ± 0,5 gr",
    "description": "Botol bahan PET (Polyethylene Terephthalate) plastik. Cocok buat minuman kemasan seperti jus, susu, sari dele, sari kurma, silky puding, jamu, dll. Bahan Food Grade. Warna botol bening. Harga sudah termasuk tutup botol.",
    "image": "/images/produk-entitas/asiapramulia/160-botol-detox-250ml.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/botol-horeka/"
  },
  {
    "id": "aspra-161-botol-flexy-330-ml",
    "name": "Botol Flexy 330 ml",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "botol-horeka",
    "subCategoryLabel": "Kemasan Horeka",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 195 ± 1 mm · Ø/L 67,5 ± 0,5 mm",
    "weight": "25 ± 1,5 gr",
    "description": "Botol berbahan plastik PET (Polyethylene Terephthalate). Cocok untuk minuman kemasan seperti jus, susu, sari dele, sari kurma, silky puding, jamu, dan lain-lain. Bahan Food Grade. Warna botol bening. Harga sudah termasuk tutup botol.",
    "image": "/images/produk-entitas/asiapramulia/161-botol-flexy-330ml.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/botol-horeka/"
  },
  {
    "id": "aspra-162-botol-kopi-270-ml",
    "name": "Botol Kopi 250 ml",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "botol-horeka",
    "subCategoryLabel": "Kemasan Horeka",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 153 ± 1 mm · Ø/L 57 ± 0,5 mm",
    "weight": "27 ± 1 gr",
    "description": "Suitable for beverage product such juice, cocolate drink, coffe, tea,  mineral water, soyband juice, Herbal Juice, Silky Pudding, Date palm Juice, Etc. Food grade raw material, “HALAL” sertified. The price included bottle cap.",
    "image": "/images/produk-entitas/asiapramulia/162-botol-kopi-250ml.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/botol-horeka/"
  },
  {
    "id": "aspra-163-botol-lemon-250-ml",
    "name": "Botol Lemon 250 ml",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "botol-horeka",
    "subCategoryLabel": "Kemasan Horeka",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 135,5 ± 1 mm · Ø/L 50,5 ± 0,5 mm",
    "weight": "27 ± 1 gr",
    "description": "Botol bahan PET (Polyethylene Terephthalate) plastik. Cocok buat minuman kemasan seperti jus, susu, sari dele, sari kurma, silky pudding, jamu, dll. Bahan Food Grade. Warna botol bening. Harga sudah termasuk tutup botol.",
    "image": "/images/produk-entitas/asiapramulia/163-botol-lemon-250ml.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/botol-horeka/"
  },
  {
    "id": "aspra-164-botol-round-250-ml",
    "name": "Botol Bulat 250 ml",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "botol-horeka",
    "subCategoryLabel": "Kemasan Horeka",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 123,5 ± 1 mm · Ø/L 65 ± 0,5 mm",
    "weight": "14,5 ± 0,5 gr",
    "description": "Suitable for beverage product such juice, mineral water, soyband juice, Herbal Juice, Silky Pudding, Date palm Juice, Etc. Food grade raw material, “HALAL” sertified. The price included bottle cap.",
    "image": "/images/produk-entitas/asiapramulia/164-botol-round-250ml.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/botol-horeka/"
  },
  {
    "id": "aspra-165-botol-takar-330-ml",
    "name": "Botol Takar 330 ml",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "botol-horeka",
    "subCategoryLabel": "Kemasan Horeka",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 147,5 ± 1 mm · Ø/L 85 ± 0,5 mm",
    "weight": "25 ± 1,5 gr",
    "description": "Suitable for beverage product such juice, mineral water, soyband juice, Herbal Juice, Silky Puding, Date palm Juice, Etc. Food grade raw material, “HALAL” sertified. The price included bottle cap.",
    "image": "/images/produk-entitas/asiapramulia/165-botol-takar-330ml.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/botol-horeka/"
  },
  {
    "id": "aspra-166-botol-berlian-350-ml",
    "name": "Botol Berlian 350 ml",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "botol-horeka",
    "subCategoryLabel": "Kemasan Horeka",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 163 ± 1 mm · Ø/L 58,7 X 63,7 ± 0,5 mm",
    "weight": "25 ± 1,5 gr",
    "description": "Botol berbahan plastik PET (Polyethylene Terephthalate). Cocok untuk minuman kemasan seperti jus, susu, sari dele, sari kurma, puding sutra, jamu, dll. Bahan Food Grade. Warna botol bening. Harga sudah termasuk tutup botol.",
    "image": "/images/produk-entitas/asiapramulia/166-botol-berlian-350ml.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/botol-horeka/"
  },
  {
    "id": "aspra-167-botol-pir-250-ml",
    "name": "Botol Pir 250 ml",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "botol-horeka",
    "subCategoryLabel": "Kemasan Horeka",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 140 ± 1 mm · Ø/L 59 ± 0,5 mm",
    "weight": "14,5 ± 0,5 gr",
    "description": "Botol berbahan plastik PET (Polyethylene Terephthalate). Cocok untuk minuman kemasan seperti jus, susu, sari dele, sari kurma, puding sutra, jamu, dll. Bahan Food Grade. Warna botol bening. Harga sudah termasuk tutup botol.",
    "image": "/images/produk-entitas/asiapramulia/167-botol-pir-250ml.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/botol-horeka/"
  },
  {
    "id": "aspra-168-botol-cantik-600-ml",
    "name": "Botol Cantik 600 ml",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "botol-horeka",
    "subCategoryLabel": "Kemasan Horeka",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 202 ± 1 mm · Ø/L 72,5 ± 0,5 mm",
    "weight": "25 ± 1,5 gr",
    "description": "Suitable for beverage product such juice, mineral water, soyband juice, Herbal Juice, Silky Puding, Date palm Juice, Etc. Food grade raw material, “HALAL” sertified. The price included bottle cap.",
    "image": "/images/produk-entitas/asiapramulia/168-botol-cantik-600ml.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/botol-horeka/"
  },
  {
    "id": "aspra-169-botol-almond-500-ml",
    "name": "Botol Almond 500 ml",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "botol-horeka",
    "subCategoryLabel": "Kemasan Horeka",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 189 ± 1 mm · Ø/L 64 ± 0,5 mm",
    "weight": "25 ± 1,5 gr",
    "description": "Botol berbahan plastik PET (Polyethylene Terephthalate). Cocok untuk minuman kemasan seperti jus, susu, sari dele, sari kurma, puding sutra, jamu, dll. Bahan Food Grade. Warna botol bening. Harga sudah termasuk tutup botol.",
    "image": "/images/produk-entitas/asiapramulia/169-botol-almond-500ml.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/botol-horeka/"
  },
  {
    "id": "aspra-170-botol-almond-250-ml",
    "name": "Botol Almond 250 ml",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "botol-horeka",
    "subCategoryLabel": "Kemasan Horeka",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 149 ± 1 mm · Ø/L 51,5 ± 0,5 mm",
    "weight": "14,5 ± 0,5 gr",
    "description": "Suitable for beverage product such juice, mineral water, soyband juice, herbal Juice, silky pudding, date palm Juice, Etc. Food grade raw material, “HALAL” sertified. The price included bottle cap.",
    "image": "/images/produk-entitas/asiapramulia/170-botol-almond-250ml.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/botol-horeka/"
  },
  {
    "id": "aspra-171-botol-jelly-100-ml",
    "name": "Botol Jelly 100 ml",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "botol-horeka",
    "subCategoryLabel": "Kemasan Horeka",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 110 ± 0,5 mm · Ø/L 41,5 ± 0,5 mm",
    "weight": "14,5 ± 0,5 gr",
    "description": "Botol berbahan plastik PET (Polyethylene Terephthalate). Cocok untuk minuman kemasan seperti jus, susu, sari dele, sari kurma, silky puding, jamu, dan lain-lain. Bahan Food Grade. Warna botol bening. Harga sudah termasuk tutup botol.",
    "image": "/images/produk-entitas/asiapramulia/171-botol-jelly-100ml.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/botol-horeka/"
  },
  {
    "id": "aspra-172-botol-jelly-50-ml",
    "name": "Botol Jelly 50 ml",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "botol-horeka",
    "subCategoryLabel": "Kemasan Horeka",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 73,6 ± 1 mm · Ø/L 35,5 ± 0,5 mm",
    "weight": "10,5 ± 0,5 gr",
    "description": "Botol berbahan plastik PET (Polyethylene Terephthalate). Cocok untuk minuman kemasan seperti jus, susu, sari dele, sari kurma, silky puding, jamu, dan lain-lain. Bahan Food Grade. Warna botol bening. Harga sudah termasuk tutup botol.",
    "image": "/images/produk-entitas/asiapramulia/172-botol-jelly-50ml.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/botol-horeka/"
  },
  {
    "id": "aspra-173-botol-jelly-80-ml",
    "name": "Botol Jelly 80 ml",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "botol-horeka",
    "subCategoryLabel": "Kemasan Horeka",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 91 ± 1 mm · Ø/L 40 ± 0,5 mm",
    "weight": "10,5 ± 0,5 gr",
    "description": "Botol berbahan plastik PET (Polyethylene Terephthalate). Cocok untuk minuman kemasan seperti jus, susu, sari dele, sari kurma, puding sutra, jamu, dll. Bahan Food Grade. Warna botol bening. Harga sudah termasuk tutup botol.",
    "image": "/images/produk-entitas/asiapramulia/173-botol-jelly-80ml.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/botol-horeka/"
  },
  {
    "id": "aspra-174-botol-sehat-330-ml",
    "name": "Botol Sehat 330 ml",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "botol-horeka",
    "subCategoryLabel": "Kemasan Horeka",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 164 ± 0,5 mm · Ø/L 58 ± 0,5 mm",
    "weight": "10,5 ± 0,5 gr",
    "description": "Botol berbahan plastik PET (Polyethylene Terephthalate). Cocok untuk minuman kemasan seperti jus, susu, sari dele, sari kurma, puding sutra, jamu, dll. Bahan Food Grade. Warna botol bening. Harga sudah termasuk tutup botol.",
    "image": "/images/produk-entitas/asiapramulia/174-botol-sehat-330ml.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/botol-horeka/"
  },
  {
    "id": "aspra-175-botol-bola-250-ml",
    "name": "Botol Bola 250 ml",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "botol-horeka",
    "subCategoryLabel": "Kemasan Horeka",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 91,5 ± 1 mm · Ø/L 79,5 ± 0,5 mm",
    "weight": "14,5 ± 0,5 gr",
    "description": "Botol berbahan plastik PET (Polyethylene Terephthalate). Cocok untuk minuman kemasan seperti jus, susu, sari dele, sari kurma, puding sutra, jamu, dll. Bahan Food Grade. Warna botol bening. Harga sudah termasuk tutup botol.",
    "image": "/images/produk-entitas/asiapramulia/175-botol-bola-250ml.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/botol-horeka/"
  },
  {
    "id": "aspra-176-botol-ayu-350-ml",
    "name": "Botol Ayu 350 ml",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "botol-horeka",
    "subCategoryLabel": "Kemasan Horeka",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 149 ± 1 mm · Ø/L 66 ± 0,5 mm",
    "weight": "27 ± 1 gr",
    "description": "Botol berbahan plastik PET (Polyethylene Terephthalate). Cocok untuk minuman kemasan seperti jus, susu, sari dele, sari kurma, puding sutra, jamu, dll. Bahan Food Grade. Warna botol bening. Harga sudah termasuk tutup botol.",
    "image": "/images/produk-entitas/asiapramulia/176-botol-ayu-350ml.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/botol-horeka/"
  },
  {
    "id": "aspra-177-botol-cherry-250-ml",
    "name": "Botol Cerry 250 ml",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "botol-horeka",
    "subCategoryLabel": "Kemasan Horeka",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 132 ± 1 mm · Ø/L 60 ± 0,5 mm",
    "weight": "14,5 ± 0,5 gr",
    "description": "Botol berbahan plastik PET (Polyethylene Terephthalate). Cocok untuk minuman kemasan seperti jus, susu, sari dele, sari kurma, puding sutra, jamu, dll. Bahan Food Grade. Warna botol bening. Harga sudah termasuk tutup botol.",
    "image": "/images/produk-entitas/asiapramulia/177-botol-cerry-250ml.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/botol-horeka/"
  },
  {
    "id": "aspra-178-botol-lampu-320-ml",
    "name": "Botol Lampu 320 ml",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "botol-horeka",
    "subCategoryLabel": "Kemasan Horeka",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 138,5 ± 1 mm · Ø/L 77,4 ± 0,5 mm",
    "weight": "25 ± 1,5 gr",
    "description": "Botol berbahan plastik PET (Polyethylene Terephthalate). Cocok untuk minuman kemasan seperti jus, susu, sari dele, sari kurma, puding sutra, jamu, dll. Bahan Food Grade. Warna botol bening. Harga sudah termasuk tutup botol.",
    "image": "/images/produk-entitas/asiapramulia/178-botol-lampu-320ml.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/botol-horeka/"
  },
  {
    "id": "aspra-179-botol-taro-250-ml-nat-pet",
    "name": "Botol Taro 250 ml NAT PET",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "botol-horeka",
    "subCategoryLabel": "Kemasan Horeka",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 133 ± 1 mm · Ø/L 52 ± 0,5 mm",
    "weight": "10,5 ± 0,5 gr",
    "description": "Botol Taro ini terbuat dari bahan material PET (Polyetylene Terephthalate ). Botol Taro ini berstandar food grade sehingga aman digunakan untuk kemasan minuman. Dengan pilihan warna tutup putih, hitam, coklat, merah, kuning, biru, oranye dan hijau.",
    "image": "/images/produk-entitas/asiapramulia/179-botol-taro-250ml-nat-pet.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/botol-horeka/"
  },
  {
    "id": "aspra-180-botol-cantik-350-ml",
    "name": "Botol Cantik 350 ml",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "botol-horeka",
    "subCategoryLabel": "Kemasan Horeka",
    "material": "PET",
    "entity": "PT Asia Pramulia Tbk",
    "companyKey": "PT Asia Pramulia Tbk",
    "dimensions": "T 148 ± 1 mm · Ø/L 66 ± 0,5 mm",
    "weight": "25 ± 1,5 gr",
    "description": "Suitable for beverage product such juice, cocolate drink, coffe, tea,  mineral water, soyband juice, Herbal Juice, Silky Puding, Date palm Juice, Etc. Food grade raw material, “HALAL” sertified. The price included bottle cap.",
    "image": "/images/produk-entitas/asiapramulia/180-botol-cantik-350ml.webp",
    "imageFit": "contain",
    "sourceUrl": "https://asiapramulia.com/id/product-category/botol-horeka/"
  }
];

export const ASPRA_PRODUCT_TRANSLATIONS: {
  en: Record<string, AspraProductLocalization>;
  zh: Record<string, AspraProductLocalization>;
} = {
  en: {
  "aspra-001-galon-round-5-liter": {
    "name": "Galon Round 5 Liter",
    "description": "Food-grade BPA-Free PET water gallon (Galon Round 5 Liter) built for AMDK drinking water bottling and dispenser distribution.",
    "subCategoryLabel": "Water Gallons & Bottled Water"
  },
  "aspra-002-galon-ulir-15-liter": {
    "name": "Galon Ulir 15 Liter",
    "description": "Food-grade BPA-Free PET water gallon (Galon Ulir 15 Liter) built for AMDK drinking water bottling and dispenser distribution.",
    "subCategoryLabel": "Water Gallons & Bottled Water"
  },
  "aspra-003-gallon-15l": {
    "name": "Galon Snap 15 Liter",
    "description": "Food-grade BPA-Free PET water gallon (Galon Snap 15 Liter) built for AMDK drinking water bottling and dispenser distribution.",
    "subCategoryLabel": "Water Gallons & Bottled Water"
  },
  "aspra-004-aluminium-easy-open-ends": {
    "name": "Aluminium Easy Open Ends",
    "description": "Industrial packaging support item (Aluminium Easy Open Ends) backed by PT Asia Pramulia Tbk manufacturing quality.",
    "subCategoryLabel": "Others (Machinery, Trays & Ends)"
  },
  "aspra-005-toples-slim-460ml": {
    "name": "Toples Slim 460 ml",
    "description": "Toples bahan PET (Polyethylene Terephthalate) plastik. Cocok buat makanan kemasan seperti permen, cokelat, biskuit, jelly dll. Bahan Food Grade. Warna toples bening. Harga termasuk body dan tutup. Toples ini memiliki 2 pilihan tutup yaitu tutup centel (dengan pegangan) dan tutup langgeng (tanpa pegangan).",
    "subCategoryLabel": "Food & Biscuit Jars"
  },
  "aspra-006-toples-kendi-640ml": {
    "name": "Toples Kendi 640 ml",
    "description": "Toples bahan PET (Polyethylene Terephthalate) plastik. Cocok buat makanan kemasan seperti permen, cokelat, biskuit, jelly dll. Bahan Food Grade. Warna toples bening. Harga termasuk body dan tutup. Toples ini memiliki 2 pilihan tutup yaitu tutup centel (dengan pegangan) dan tutup langgeng (tanpa pegangan).",
    "subCategoryLabel": "Food & Biscuit Jars"
  },
  "aspra-007-toples-okta-600ml": {
    "name": "Toples OKTA 600 ml",
    "description": "Toples bahan PET (Polyethylene Terephthalate) plastik. Cocok buat makanan kemasan seperti permen, cokelat, biskuit, jelly dll. Bahan Food Grade. Warna toples bening. Harga termasuk body dan tutup. Toples ini memiliki 2 pilihan tutup yaitu tutup centel (dengan pegangan) dan tutup langgeng (tanpa pegangan).",
    "subCategoryLabel": "Food & Biscuit Jars"
  },
  "aspra-008-botol-bear-620ml": {
    "name": "Botol Bear 620 ml",
    "description": "Food-grade PET packaging (Botol Bear 620 ml) manufactured by PT Asia Pramulia Tbk, ideal for cafe beverages, coffee, juices, milk, syrups, and Horeca applications.",
    "subCategoryLabel": "Horeca Packaging"
  },
  "aspra-009-botol-oju-650ml": {
    "name": "Botol OJU 650 ml",
    "description": "Food-grade PET packaging (Botol OJU 650 ml) manufactured by PT Asia Pramulia Tbk, ideal for cafe beverages, coffee, juices, milk, syrups, and Horeca applications.",
    "subCategoryLabel": "Horeca Packaging"
  },
  "aspra-010-botol-syrup-750ml": {
    "name": "Botol Syrup 750 ml",
    "description": "Food-grade PET packaging (Botol Syrup 750 ml) manufactured by PT Asia Pramulia Tbk, ideal for cafe beverages, coffee, juices, milk, syrups, and Horeca applications.",
    "subCategoryLabel": "Horeca Packaging"
  },
  "aspra-011-botol-round-ulir-2ltr": {
    "name": "Botol Round Ulir 2 Liter",
    "description": "Botol bahan PET (Polyethylene Terephthalate) plastik. Cocok digunakan sebagai kemasan minyak. Bahan Food Grade. Warna botol bening. Harga sudah termasuk tutup botol.",
    "subCategoryLabel": "Cooking Oil Packaging"
  },
  "aspra-012-tutup-berri-pet": {
    "name": "Berry PET Jar Lid",
    "description": "Precision-molded PET closure (Berry PET Jar Lid) engineered for tight leak-proof sealing across bottles and jars.",
    "subCategoryLabel": "Bottle & Jar Closures"
  },
  "aspra-013-pet-can-spin-330ml": {
    "name": "PET Can Spin 330 ml",
    "description": "Pet Can bahan PET (Polyethylene Terephthalate) plastik. Cocok buat makanan kemasan seperti biskuit, keripik, sambal, permen, kacang, dll. Bahan Food Grade. Warna Pet Can bening. Harga sudah termasuk Tabung, Tutup Alumunium dan Tutup LLD.",
    "subCategoryLabel": "PET Cans"
  },
  "aspra-014-toples-polos-1000ml-2": {
    "name": "Toples Polos 1000 ml",
    "description": "Toples bahan PET (Polyethylene Terephthalate) plastik. Cocok buat makanan kemasan seperti permen, cokelat, biskuit, jelly dll. Bahan Food Grade. Warna toples bening. Harga termasuk body dan tutup. Toples ini memiliki 2 pilihan tutup yaitu tutup centel (dengan pegangan) dan tutup langgeng (tanpa pegangan).",
    "subCategoryLabel": "Food & Biscuit Jars"
  },
  "aspra-015-toples-polos-700ml": {
    "name": "Toples Polos 700 ml",
    "description": "Toples bahan PET (Polyethylene Terephthalate) plastik. Cocok buat makanan kemasan seperti permen, cokelat, biskuit, jelly dll. Bahan Food Grade. Warna toples bening. Harga termasuk body dan tutup. Toples ini memiliki 2 pilihan tutup yaitu tutup centel (dengan pegangan) dan tutup langgeng (tanpa pegangan).",
    "subCategoryLabel": "Food & Biscuit Jars"
  },
  "aspra-016-toples-polos-400ml": {
    "name": "Toples Polos 400 ml",
    "description": "Airtight food-grade PET jar (Toples Polos 400 ml) designed to keep spices, seasonings, honey, cookies, and dry snacks fresh.",
    "subCategoryLabel": "Food & Biscuit Jars"
  },
  "aspra-017-toples-polos-200ml": {
    "name": "Toples Polos 200 ml",
    "description": "Toples bahan PET (Polyethylene Terephthalate) plastik. Cocok buat makanan kemasan seperti permen, cokelat, biskuit, jelly dll. Bahan Food Grade. Warna toples bening. Harga termasuk body dan tutup. Toples ini memiliki 2 pilihan tutup yaitu tutup centel (dengan pegangan) dan tutup langgeng (tanpa pegangan).",
    "subCategoryLabel": "Food & Biscuit Jars"
  },
  "aspra-018-pet-can-flexi-350ml": {
    "name": "PET Can Flexi 350 ml",
    "description": "Pet Can bahan PET (Polyethylene Terephthalate) plastik. Cocok buat makanan kemasan seperti biskuit, keripik, sambal, permen, kacang, dll. Bahan Food Grade. Warna Pet Can bening. Harga sudah termasuk Tabung, Tutup Alumunium dan Tutup LLD.",
    "subCategoryLabel": "PET Cans"
  },
  "aspra-019-botol-vitco-80ml": {
    "name": "Botol VITCO 80 ml",
    "description": "Botol bahan PET (Polyethylene Terephthalate) plastik. Cocok buat minuman kemasan seperti jus, susu, sari dele, sari kurma, silky pudding, jamu, dll. Bahan Food Grade. Warna botol bening. Harga sudah termasuk tutup botol.",
    "subCategoryLabel": "Horeca Packaging"
  },
  "aspra-020-botol-vitco-50ml": {
    "name": "Botol VITCO 50 ml",
    "description": "Botol bahan PET (Polyethylene Terephthalate) plastik. Cocok buat minuman kemasan seperti jus, susu, sari dele, sari kurma, silky pudding, jamu, dll. Bahan Food Grade. Warna botol bening. Harga sudah termasuk tutup botol.",
    "subCategoryLabel": "Horeca Packaging"
  },
  "aspra-021-toples-polos-800ml": {
    "name": "Toples Polos 800 ml",
    "description": "Airtight food-grade PET jar (Toples Polos 800 ml) designed to keep spices, seasonings, honey, cookies, and dry snacks fresh.",
    "subCategoryLabel": "Food & Biscuit Jars"
  },
  "aspra-022-tutup-tabur": {
    "name": "Spice Shaker Flip Cap",
    "description": "Precision-molded PP closure (Spice Shaker Flip Cap) engineered for tight leak-proof sealing across bottles and jars.",
    "subCategoryLabel": "Bottle & Jar Closures"
  },
  "aspra-023-botol-legen-1400ml": {
    "name": "Botol Legen 1400 ml",
    "description": "Food-grade PET packaging (Botol Legen 1400 ml) manufactured by PT Asia Pramulia Tbk, ideal for cafe beverages, coffee, juices, milk, syrups, and Horeca applications.",
    "subCategoryLabel": "Horeca Packaging"
  },
  "aspra-024-pet-can-75x70-aluminium": {
    "name": "PET Can 75X70 Aluminium",
    "description": "Crystal-clear PET can packaging (PET Can 75X70 Aluminium) compatible with aluminium easy-open seam closures for ready-to-drink beverages and snacks.",
    "subCategoryLabel": "PET Cans"
  },
  "aspra-025-toples-tumbar-175ml": {
    "name": "Toples Tumbar 175 ml",
    "description": "Toples bahan PET (Polyethylene Terephthalate) plastik. Cocok buat makanan kemasan seperti sambal, bumbu olahan, bumbu dapur,bubuk dll. Bahan Food Grade. Warna toples bening. Harga sudah termasuk tutup toples. Tutup tersedia Hi Sheet/Induction.",
    "subCategoryLabel": "Food & Biscuit Jars"
  },
  "aspra-026-botol-dt-500ml": {
    "name": "Botol DT 500 ml",
    "description": "Botol bahan PET (Polyethylene Terephthalate) plastik. Cocok digunakan sebagai kemasan minyak. Bahan Food Grade. Warna botol bening. Harga sudah termasuk tutup botol.",
    "subCategoryLabel": "Cooking Oil Packaging"
  },
  "aspra-027-pp-can-84x75": {
    "name": "PP Can 84X75",
    "description": "Pet Can bahan PET (Polyethylene Terephthalate) plastik. Cocok buat makanan kemasan seperti biskuit, keripik, sambal, permen, kacang, dll. Bahan Food Grade. Warna Pet Can bening. Harga sudah termasuk Tabung, Tutup Alumunium dan Tutup LLD.",
    "subCategoryLabel": "PET Cans"
  },
  "aspra-028-botol-batik-250ml": {
    "name": "Botol Batik 250 ml",
    "description": "Botol bahan PET (Polyethylene Terephthalate) plastik. Cocok buat minuman kemasan seperti jus, susu, sari dele, sari kurma, silky pudding, jamu, dll. Bahan Food Grade. Warna botol bening. Harga sudah termasuk tutup botol.",
    "subCategoryLabel": "Horeca Packaging"
  },
  "aspra-029-pet-can-gelas-350ml": {
    "name": "PET Can Gelas 350 ml",
    "description": "Pet Can bahan PET (Polyethylene Terephthalate) plastik. Cocok buat makanan kemasan seperti biskuit, keripik, sambal, permen, kacang, dll. Bahan Food Grade. Warna Pet Can bening. Harga sudah termasuk Tabung, Tutup Alumunium dan Tutup LLD.",
    "subCategoryLabel": "PET Cans"
  },
  "aspra-030-tutup-long-neck": {
    "name": "Long Neck Bottle Cap",
    "description": "Precision-molded HDPE closure (Long Neck Bottle Cap) engineered for tight leak-proof sealing across bottles and jars.",
    "subCategoryLabel": "Bottle & Jar Closures"
  },
  "aspra-031-tutup-fliptop-polos": {
    "name": "Plain Fliptop Cap",
    "description": "Precision-molded LDPE closure (Plain Fliptop Cap) engineered for tight leak-proof sealing across bottles and jars.",
    "subCategoryLabel": "Bottle & Jar Closures"
  },
  "aspra-032-tutup-petlin": {
    "name": "Petlin Screw Cap",
    "description": "Precision-molded LDPE closure (Petlin Screw Cap) engineered for tight leak-proof sealing across bottles and jars.",
    "subCategoryLabel": "Bottle & Jar Closures"
  },
  "aspra-033-tutup-pull-up-ab-polos": {
    "name": "Plain AB Pull-Up Cap",
    "description": "Precision-molded LDPE / HDPE closure (Plain AB Pull-Up Cap) engineered for tight leak-proof sealing across bottles and jars.",
    "subCategoryLabel": "Bottle & Jar Closures"
  },
  "aspra-034-tutup-short-neck": {
    "name": "Short Neck Bottle Cap",
    "description": "Precision-molded HDPE closure (Short Neck Bottle Cap) engineered for tight leak-proof sealing across bottles and jars.",
    "subCategoryLabel": "Bottle & Jar Closures"
  },
  "aspra-035-tutup-langgeng-pet": {
    "name": "Langgeng Clear PET Jar Lid",
    "description": "Precision-molded PET closure (Langgeng Clear PET Jar Lid) engineered for tight leak-proof sealing across bottles and jars.",
    "subCategoryLabel": "Bottle & Jar Closures"
  },
  "aspra-036-tutup-langgeng": {
    "name": "Langgeng PP Jar Lid",
    "description": "Precision-molded PP closure (Langgeng PP Jar Lid) engineered for tight leak-proof sealing across bottles and jars.",
    "subCategoryLabel": "Bottle & Jar Closures"
  },
  "aspra-037-tutup-toples-langgeng-nat-pet": {
    "name": "Langgeng Natural PET Jar Lid",
    "description": "Precision-molded PET closure (Langgeng Natural PET Jar Lid) engineered for tight leak-proof sealing across bottles and jars.",
    "subCategoryLabel": "Bottle & Jar Closures"
  },
  "aspra-038-tutup-centel": {
    "name": "Handle Carry Jar Lid (Tutup Centel)",
    "description": "Precision-molded PP closure (Handle Carry Jar Lid (Tutup Centel)) engineered for tight leak-proof sealing across bottles and jars.",
    "subCategoryLabel": "Bottle & Jar Closures"
  },
  "aspra-039-toples-jinten-200ml": {
    "name": "Toples Jinten 200 ml",
    "description": "Toples bahan PET (Polyethylene Terephthalate) plastik. Cocok buat makanan kemasan seperti sambal, bumbu olahan, bumbu dapur,bubuk dll. Bahan Food Grade. Warna toples bening. Harga sudah termasuk tutup toples. Tutup tersedia Hi Sheet/Induction.",
    "subCategoryLabel": "Food & Biscuit Jars"
  },
  "aspra-040-botol-minyak-5ltr-square": {
    "name": "Botol Minyak 5 Liter Square",
    "description": "Hygienic food-grade PET cooking oil packaging (Botol Minyak 5 Liter Square) engineered for retail shelves and commercial oil distribution.",
    "subCategoryLabel": "Cooking Oil Packaging"
  },
  "aspra-041-toples-karakter-puppy": {
    "name": "Toples Karakter A",
    "description": "Toples bahan PET (Polyethylene Terephthalate) plastik. Cocok buat makanan kemasan seperti permen, cokelat, biskuit, jelly dll. Bahan Food Grade. Warna toples bening. Harga termasuk body dan tutup. Toples ini memiliki 2 pilihan tutup yaitu tutup centel (dengan pegangan) dan tutup langgeng (tanpa pegangan).",
    "subCategoryLabel": "Food & Biscuit Jars"
  },
  "aspra-042-toples-kitten": {
    "name": "Toples Karakter C",
    "description": "Toples bahan PET (Polyethylene Terephthalate) plastik. Cocok buat makanan kemasan seperti permen, cokelat, biskuit, jelly dll. Bahan Food Grade. Warna toples bening. Harga termasuk body dan tutup. Toples ini memiliki 2 pilihan tutup yaitu tutup centel (dengan pegangan) dan tutup langgeng (tanpa pegangan).",
    "subCategoryLabel": "Food & Biscuit Jars"
  },
  "aspra-043-toples-polos-300-gr": {
    "name": "Toples Polos 300 ml",
    "description": "Airtight food-grade PET jar (Toples Polos 300 ml) designed to keep spices, seasonings, honey, cookies, and dry snacks fresh.",
    "subCategoryLabel": "Food & Biscuit Jars"
  },
  "aspra-044-botol-ciu-250-ml": {
    "name": "Botol CU 250 ml",
    "description": "Food-grade PET packaging (Botol CU 250 ml) manufactured by PT Asia Pramulia Tbk, ideal for cafe beverages, coffee, juices, milk, syrups, and Horeca applications.",
    "subCategoryLabel": "Horeca Packaging"
  },
  "aspra-045-pet-can-pop-350-ml": {
    "name": "PET Can Pop 350 ml",
    "description": "Pet Can Pop 350ml terbuat dari bahan PET ( Polyethylene Terephthalate ) plastik. Cocok untuk minuman apapun seperti kopi, juice, susu, dll. Bahan Food Grade. Berwarna bening. Harga sudah termasuk Tabung & Tutup Aluminium.",
    "subCategoryLabel": "PET Cans"
  },
  "aspra-046-pet-can-pop-250-ml": {
    "name": "PET Can Pop 250 ml",
    "description": "Pet Can bahan PET (Polyethylene Terephthalate) plastik. Cocok buat makanan kemasan seperti biskuit, keripik, sambal, permen, kacang, dll. Bahan Food Grade. Warna Pet Can bening. Harga sudah termasuk Tabung, Tutup Alumunium dan Tutup LLD.",
    "subCategoryLabel": "PET Cans"
  },
  "aspra-047-botol-spray-250ml": {
    "name": "Botol Spray 250 ml",
    "description": "Hygienic PET personal care & pharmaceutical container (Botol Spray 250 ml) for body lotions, sprays, capsules, vitamins, and cream jars.",
    "subCategoryLabel": "Personal Care & Pharmacy"
  },
  "aspra-048-botol-body-lotion-250ml": {
    "name": "Botol Body Lotion 250 ml",
    "description": "Hygienic PET personal care & pharmaceutical container (Botol Body Lotion 250 ml) for body lotions, sprays, capsules, vitamins, and cream jars.",
    "subCategoryLabel": "Personal Care & Pharmacy"
  },
  "aspra-049-petcan-hut-330ml": {
    "name": "PET Can HUT 350 ml",
    "description": "Pet Can bahan PET (Polyethylene Terephthalate) plastik. Cocok buat makanan kemasan seperti biskuit, keripik, sambal, permen, kacang, dll. Bahan Food Grade. Warna Pet Can bening. Harga sudah termasuk Tabung, Tutup Alumunium dan Tutup LLD.",
    "subCategoryLabel": "PET Cans"
  },
  "aspra-050-petcan-hut-180ml": {
    "name": "PET Can HUT 180 ml",
    "description": "Pet Can bahan PET (Polyethylene Terephthalate) plastik. Cocok buat makanan kemasan seperti biskuit, keripik, sambal, permen, kacang, dll. Bahan Food Grade. Warna Pet Can bening. Harga sudah termasuk Tabung, Tutup Alumunium dan Tutup LLD.",
    "subCategoryLabel": "PET Cans"
  },
  "aspra-051-botol-kecap-620ml": {
    "name": "Botol Kecap 620 ml",
    "description": "Food-grade PET packaging (Botol Kecap 620 ml) manufactured by PT Asia Pramulia Tbk, ideal for cafe beverages, coffee, juices, milk, syrups, and Horeca applications.",
    "subCategoryLabel": "Horeca Packaging"
  },
  "aspra-052-botol-kecap-330-ml": {
    "name": "Botol Kecap 330 ml",
    "description": "Food-grade PET packaging (Botol Kecap 330 ml) manufactured by PT Asia Pramulia Tbk, ideal for cafe beverages, coffee, juices, milk, syrups, and Horeca applications.",
    "subCategoryLabel": "Horeca Packaging"
  },
  "aspra-053-botol-sirup-1ltr": {
    "name": "Botol Sirup 1 Liter",
    "description": "Food-grade PET packaging (Botol Sirup 1 Liter) manufactured by PT Asia Pramulia Tbk, ideal for cafe beverages, coffee, juices, milk, syrups, and Horeca applications.",
    "subCategoryLabel": "Horeca Packaging"
  },
  "aspra-054-botol-kimia-5ltr": {
    "name": "HDPE Chemical Bottle 5 L",
    "description": "Heavy-duty chemical-resistant HDPE container (HDPE Chemical Bottle 5 L) tailored for detergents, liquid fertilizers, industrial chemicals, and lubricants.",
    "subCategoryLabel": "Chemical & Lubricant Packaging"
  },
  "aspra-055-botol-pupuk": {
    "name": "HDPE Fertilizer Bottle",
    "description": "Heavy-duty chemical-resistant HDPE container (HDPE Fertilizer Bottle) tailored for detergents, liquid fertilizers, industrial chemicals, and lubricants.",
    "subCategoryLabel": "Chemical & Lubricant Packaging"
  },
  "aspra-056-botol-deterjen-1ltr": {
    "name": "HDPE Detergent Bottle 1 L",
    "description": "Heavy-duty chemical-resistant HDPE container (HDPE Detergent Bottle 1 L) tailored for detergents, liquid fertilizers, industrial chemicals, and lubricants.",
    "subCategoryLabel": "Chemical & Lubricant Packaging"
  },
  "aspra-057-botol-kimia-1ltr": {
    "name": "HDPE Chemical Bottle 1 L",
    "description": "Heavy-duty chemical-resistant HDPE container (HDPE Chemical Bottle 1 L) tailored for detergents, liquid fertilizers, industrial chemicals, and lubricants.",
    "subCategoryLabel": "Chemical & Lubricant Packaging"
  },
  "aspra-058-jerrycan-lubricant-5ltr": {
    "name": "HDPE Lubricant Jerrycan 5 L",
    "description": "Heavy-duty chemical-resistant HDPE container (HDPE Lubricant Jerrycan 5 L) tailored for detergents, liquid fertilizers, industrial chemicals, and lubricants.",
    "subCategoryLabel": "Chemical & Lubricant Packaging"
  },
  "aspra-059-jerrycan-1ltr-panjang": {
    "name": "Tall HDPE Jerrycan 1 L",
    "description": "Heavy-duty chemical-resistant HDPE container (Tall HDPE Jerrycan 1 L) tailored for detergents, liquid fertilizers, industrial chemicals, and lubricants.",
    "subCategoryLabel": "Chemical & Lubricant Packaging"
  },
  "aspra-060-jerrycan-1ltr": {
    "name": "HDPE Jerrycan 1 L",
    "description": "Heavy-duty chemical-resistant HDPE container (HDPE Jerrycan 1 L) tailored for detergents, liquid fertilizers, industrial chemicals, and lubricants.",
    "subCategoryLabel": "Chemical & Lubricant Packaging"
  },
  "aspra-061-jerrycan-500ml": {
    "name": "HDPE Jerrycan 500 ml",
    "description": "Heavy-duty chemical-resistant HDPE container (HDPE Jerrycan 500 ml) tailored for detergents, liquid fertilizers, industrial chemicals, and lubricants.",
    "subCategoryLabel": "Chemical & Lubricant Packaging"
  },
  "aspra-062-jerrycan-4ltr": {
    "name": "Jerrycan 4 Liter",
    "description": "Heavy-duty chemical-resistant HDPE container (Jerrycan 4 Liter) tailored for detergents, liquid fertilizers, industrial chemicals, and lubricants.",
    "subCategoryLabel": "Chemical & Lubricant Packaging"
  },
  "aspra-063-botol-hs-250ml": {
    "name": "Botol HS 275 ml",
    "description": "Hygienic PET personal care & pharmaceutical container (Botol HS 275 ml) for body lotions, sprays, capsules, vitamins, and cream jars.",
    "subCategoryLabel": "Personal Care & Pharmacy"
  },
  "aspra-064-jerrycan-16-5-ltr": {
    "name": "Jerrycan 16,5 Liter",
    "description": "Heavy-duty chemical-resistant HDPE container (Jerrycan 16,5 Liter) tailored for detergents, liquid fertilizers, industrial chemicals, and lubricants.",
    "subCategoryLabel": "Chemical & Lubricant Packaging"
  },
  "aspra-065-jerrycan-20ltr-2": {
    "name": "HDPE Jerrycan 20 Liter (Natural White)",
    "description": "Heavy-duty chemical-resistant HDPE container (HDPE Jerrycan 20 Liter (Natural White)) tailored for detergents, liquid fertilizers, industrial chemicals, and lubricants.",
    "subCategoryLabel": "Chemical & Lubricant Packaging"
  },
  "aspra-066-jerrycan-30ltr": {
    "name": "Jerrycan 30 Liter",
    "description": "Heavy-duty chemical-resistant HDPE container (Jerrycan 30 Liter) tailored for detergents, liquid fertilizers, industrial chemicals, and lubricants.",
    "subCategoryLabel": "Chemical & Lubricant Packaging"
  },
  "aspra-067-jerrycan-27ltr": {
    "name": "Jerrycan 27 Liter",
    "description": "Heavy-duty chemical-resistant HDPE container (Jerrycan 27 Liter) tailored for detergents, liquid fertilizers, industrial chemicals, and lubricants.",
    "subCategoryLabel": "Chemical & Lubricant Packaging"
  },
  "aspra-068-jerrycan-20ltr": {
    "name": "HDPE Jerrycan 20 Liter (Chemical Blue)",
    "description": "Heavy-duty chemical-resistant HDPE container (HDPE Jerrycan 20 Liter (Chemical Blue)) tailored for detergents, liquid fertilizers, industrial chemicals, and lubricants.",
    "subCategoryLabel": "Chemical & Lubricant Packaging"
  },
  "aspra-069-jerrycan-5l": {
    "name": "Jerrycan 5 Liter",
    "description": "Heavy-duty chemical-resistant HDPE container (Jerrycan 5 Liter) tailored for detergents, liquid fertilizers, industrial chemicals, and lubricants.",
    "subCategoryLabel": "Chemical & Lubricant Packaging"
  },
  "aspra-070-pot-lulur": {
    "name": "Pot Lulur",
    "description": "Hygienic PP personal care & pharmaceutical container (Pot Lulur) for body lotions, sprays, capsules, vitamins, and cream jars.",
    "subCategoryLabel": "Personal Care & Pharmacy"
  },
  "aspra-071-pet-can-pop-600-ml": {
    "name": "PET Can Pop 600 ml",
    "description": "Pet Can bahan PET (Polyethylene Terephthalate) plastik. Cocok buat makanan kemasan seperti biskuit, keripik, sambal, permen, kacang, dll. Bahan Food Grade. Warna Pet Can bening. Harga sudah termasuk Tabung, Tutup Alumunium dan Tutup LLD.",
    "subCategoryLabel": "PET Cans"
  },
  "aspra-072-botol-kopi-1-liter": {
    "name": "Botol Kopi 1 Liter",
    "description": "Food-grade PET packaging (Botol Kopi 1 Liter) manufactured by PT Asia Pramulia Tbk, ideal for cafe beverages, coffee, juices, milk, syrups, and Horeca applications.",
    "subCategoryLabel": "Horeca Packaging"
  },
  "aspra-073-botol-ayu-1-liter": {
    "name": "Botol Ayu 1 Liter",
    "description": "Food-grade PET packaging (Botol Ayu 1 Liter) manufactured by PT Asia Pramulia Tbk, ideal for cafe beverages, coffee, juices, milk, syrups, and Horeca applications.",
    "subCategoryLabel": "Horeca Packaging"
  },
  "aspra-074-botol-anggun-350-ml": {
    "name": "Botol Anggun 350 ml",
    "description": "Food-grade PET packaging (Botol Anggun 350 ml) manufactured by PT Asia Pramulia Tbk, ideal for cafe beverages, coffee, juices, milk, syrups, and Horeca applications.",
    "subCategoryLabel": "Horeca Packaging"
  },
  "aspra-075-botol-kapsul-140ml-coklat-pet": {
    "name": "Botol Kapsul 140 ml Coklat PET",
    "description": "Hygienic PET personal care & pharmaceutical container (Botol Kapsul 140 ml Coklat PET) for body lotions, sprays, capsules, vitamins, and cream jars.",
    "subCategoryLabel": "Personal Care & Pharmacy"
  },
  "aspra-076-botol-kapsul-140ml-pet": {
    "name": "Botol Kapsul 140 ml PSS PET",
    "description": "Hygienic PET personal care & pharmaceutical container (Botol Kapsul 140 ml PSS PET) for body lotions, sprays, capsules, vitamins, and cream jars.",
    "subCategoryLabel": "Personal Care & Pharmacy"
  },
  "aspra-077-botol-vitamin-280ml-pet": {
    "name": "Botol Vitamin 1000 PET",
    "description": "Hygienic PET personal care & pharmaceutical container (Botol Vitamin 1000 PET) for body lotions, sprays, capsules, vitamins, and cream jars.",
    "subCategoryLabel": "Personal Care & Pharmacy"
  },
  "aspra-078-botol-safe-5-ltr": {
    "name": "Botol Safe 5 Liter",
    "description": "Hygienic food-grade PET cooking oil packaging (Botol Safe 5 Liter) engineered for retail shelves and commercial oil distribution.",
    "subCategoryLabel": "Cooking Oil Packaging"
  },
  "aspra-079-jar-sealing-machine-portable": {
    "name": "Jar Sealing Machine Portable Automatic/semi-automatic",
    "description": "Industrial packaging support item (Jar Sealing Machine Portable Automatic/semi-automatic) backed by PT Asia Pramulia Tbk manufacturing quality.",
    "subCategoryLabel": "Others (Machinery, Trays & Ends)"
  },
  "aspra-080-jar-sealing-machine-portable-putar-a": {
    "name": "Jar Sealing Machine Portable – White Non-rotating Can",
    "description": "Industrial packaging support item (Jar Sealing Machine Portable – White Non-rotating Can) backed by PT Asia Pramulia Tbk manufacturing quality.",
    "subCategoryLabel": "Others (Machinery, Trays & Ends)"
  },
  "aspra-081-tutup-bumbu": {
    "name": "Plain Spice Jar Screw Cap",
    "description": "Precision-molded PP closure (Plain Spice Jar Screw Cap) engineered for tight leak-proof sealing across bottles and jars.",
    "subCategoryLabel": "Bottle & Jar Closures"
  },
  "aspra-082-botol-coklat-250ml-nat-pet": {
    "name": "Botol Coklat 250 ml",
    "description": "Food-grade PET packaging (Botol Coklat 250 ml) manufactured by PT Asia Pramulia Tbk, ideal for cafe beverages, coffee, juices, milk, syrups, and Horeca applications.",
    "subCategoryLabel": "Horeca Packaging"
  },
  "aspra-083-toples-udang-300-ml": {
    "name": "Toples Udang 300 ml",
    "description": "Toples bahan PET (Polyethylene Terephthalate) plastik. Cocok buat makanan kemasan seperti sambal, bumbu olahan, bumbu dapur,bubuk dll. Bahan Food Grade. Warna toples bening. Harga sudah termasuk tutup toples. Tutup tersedia Hi Sheet/Induction.",
    "subCategoryLabel": "Food & Biscuit Jars"
  },
  "aspra-084-toples-polos-1200-ml": {
    "name": "Toples Polos 1200 ml",
    "description": "Airtight food-grade PET jar (Toples Polos 1200 ml) designed to keep spices, seasonings, honey, cookies, and dry snacks fresh.",
    "subCategoryLabel": "Food & Biscuit Jars"
  },
  "aspra-085-botol-cabe-200-ml": {
    "name": "Botol Cabe 200 ml",
    "description": "Botol bahan PET (Polyethylene Terephthalate) plastik. Cocok buat minuman kemasan seperti jus, susu, sari dele, sari kurma, silky puding, jamu, dll. Bahan Food Grade. Warna botol bening. Harga sudah termasuk tutup botol.",
    "subCategoryLabel": "Horeca Packaging"
  },
  "aspra-086-thinwall-750ml": {
    "name": "Thinwall 750 ml",
    "description": "Industrial packaging support item (Thinwall 750 ml) backed by PT Asia Pramulia Tbk manufacturing quality.",
    "subCategoryLabel": "Others (Machinery, Trays & Ends)"
  },
  "aspra-087-pet-can-84-x-110-aluminium-2": {
    "name": "PET Can 84X120 Aluminium",
    "description": "Crystal-clear PET can packaging (PET Can 84X120 Aluminium) compatible with aluminium easy-open seam closures for ready-to-drink beverages and snacks.",
    "subCategoryLabel": "PET Cans"
  },
  "aspra-088-pet-can-84-x-110-aluminium": {
    "name": "PET Can 84X110 Aluminium",
    "description": "Pet Can bahan PET (Polyethylene Terephthalate) plastik. Cocok buat makanan kemasan seperti biskuit, keripik, sambal, permen, kacang, dll. Bahan Food Grade. Warna Pet Can bening. Harga sudah termasuk Tabung, Tutup Alumunium dan Tutup LLD.",
    "subCategoryLabel": "PET Cans"
  },
  "aspra-089-botol-saos-620-ml-pull-up": {
    "name": "Botol Saus 620 ml Pull Up",
    "description": "Food-grade PET packaging (Botol Saus 620 ml Pull Up) manufactured by PT Asia Pramulia Tbk, ideal for cafe beverages, coffee, juices, milk, syrups, and Horeca applications.",
    "subCategoryLabel": "Horeca Packaging"
  },
  "aspra-090-botol-saos-620-ml-petlin": {
    "name": "Botol Saus 620 ml PETLIN",
    "description": "Food-grade PET packaging (Botol Saus 620 ml PETLIN) manufactured by PT Asia Pramulia Tbk, ideal for cafe beverages, coffee, juices, milk, syrups, and Horeca applications.",
    "subCategoryLabel": "Horeca Packaging"
  },
  "aspra-091-botol-saos-620-ml-fliptop": {
    "name": "Botol Saus 620 ml Fliptop",
    "description": "Food-grade PET packaging (Botol Saus 620 ml Fliptop) manufactured by PT Asia Pramulia Tbk, ideal for cafe beverages, coffee, juices, milk, syrups, and Horeca applications.",
    "subCategoryLabel": "Horeca Packaging"
  },
  "aspra-092-toples-udang-300-ml-sumpel": {
    "name": "Toples Udang 300 ml + Sumpel",
    "description": "Toples bahan PET (Polyethylene Terephthalate) plastik. Cocok buat makanan kemasan seperti sambal, bumbu olahan, bumbu dapur,bubuk dll. Bahan Food Grade. Warna toples bening. Harga sudah termasuk tutup toples. Tutup tersedia Hi Sheet/Induction.",
    "subCategoryLabel": "Food & Biscuit Jars"
  },
  "aspra-093-toples-bumbu-200-ml-sumpel": {
    "name": "Toples Bumbu 200 ml + Sumpel",
    "description": "Toples bahan PET (Polyethylene Terephthalate) plastik. Cocok buat makanan kemasan seperti permen, cokelat, biskuit, jelly dll. Bahan Food Grade. Warna toples bening. Harga termasuk body dan tutup. Toples ini memiliki 2 pilihan tutup yaitu tutup centel (dengan pegangan) dan tutup langgeng (tanpa pegangan).",
    "subCategoryLabel": "Food & Biscuit Jars"
  },
  "aspra-094-toples-lada-150-ml-sumpel": {
    "name": "Toples Lada 150 ml + Sumpel",
    "description": "Toples bahan PET (Polyethylene Terephthalate) plastik. Cocok buat makanan kemasan seperti sambal, bumbu olahan, bumbu dapur,bubuk dll. Bahan Food Grade. Warna toples bening. Harga sudah termasuk tutup toples. Tutup tersedia Hi Sheet/Induction.",
    "subCategoryLabel": "Food & Biscuit Jars"
  },
  "aspra-095-toples-madu-175-ml-sumpel": {
    "name": "Toples Madu 175 ml + Sumpel",
    "description": "Toples bahan PET (Polyethylene Terephthalate) plastik. Cocok buat makanan kemasan seperti sambal, bumbu olahan, bumbu dapur,bubuk dll. Bahan Food Grade. Warna toples bening. Harga sudah termasuk tutup toples. Tutup tersedia Hi Sheet/Induction.",
    "subCategoryLabel": "Food & Biscuit Jars"
  },
  "aspra-096-toples-pala-100-ml-sumpel": {
    "name": "Toples Pala 100 ml + Sumpel",
    "description": "Toples bahan PET (Polyethylene Terephthalate) plastik. Cocok buat makanan kemasan seperti sambal, bumbu olahan, bumbu dapur,bubuk dll. Bahan Food Grade. Warna toples bening. Harga sudah termasuk tutup toples. Tutup tersedia Hi Sheet/Induction.",
    "subCategoryLabel": "Food & Biscuit Jars"
  },
  "aspra-097-egg-tray-kecil": {
    "name": "Small Plastic Egg Tray",
    "description": "Industrial packaging support item (Small Plastic Egg Tray) backed by PT Asia Pramulia Tbk manufacturing quality.",
    "subCategoryLabel": "Others (Machinery, Trays & Ends)"
  },
  "aspra-098-jar-sealing-machine": {
    "name": "Jar Sealing Machine",
    "description": "Industrial packaging support item (Jar Sealing Machine) backed by PT Asia Pramulia Tbk manufacturing quality.",
    "subCategoryLabel": "Others (Machinery, Trays & Ends)"
  },
  "aspra-099-botol-bowling-350ml": {
    "name": "Botol Bowling 350 ml",
    "description": "Food-grade PET packaging (Botol Bowling 350 ml) manufactured by PT Asia Pramulia Tbk, ideal for cafe beverages, coffee, juices, milk, syrups, and Horeca applications.",
    "subCategoryLabel": "Horeca Packaging"
  },
  "aspra-100-toples-bulat-500-gr": {
    "name": "Toples Bulat 500 gr",
    "description": "Toples bahan PET (Polyethylene Terephthalate) plastik. Cocok buat makanan kemasan seperti permen, cokelat, biskuit, jelly dll. Bahan Food Grade. Warna toples bening. Harga termasuk body dan tutup. Toples ini memiliki 2 pilihan tutup yaitu tutup centel (dengan pegangan) dan tutup langgeng (tanpa pegangan).",
    "subCategoryLabel": "Food & Biscuit Jars"
  },
  "aspra-101-botol-bintang-900-ml": {
    "name": "Botol Bintang 900 ml",
    "description": "Botol bahan PET (Polyethylene Terephthalate) plastik. Cocok digunakan sebagai kemasan minyak. Bahan Food Grade. Warna botol bening. Harga sudah termasuk tutup botol.",
    "subCategoryLabel": "Cooking Oil Packaging"
  },
  "aspra-102-botol-dt-800-ml": {
    "name": "Botol DT 800 ml",
    "description": "Hygienic food-grade PET cooking oil packaging (Botol DT 800 ml) engineered for retail shelves and commercial oil distribution.",
    "subCategoryLabel": "Cooking Oil Packaging"
  },
  "aspra-103-botol-jeruk-620-ml": {
    "name": "Botol Jeruk 620 ml",
    "description": "Hygienic food-grade PET cooking oil packaging (Botol Jeruk 620 ml) engineered for retail shelves and commercial oil distribution.",
    "subCategoryLabel": "Cooking Oil Packaging"
  },
  "aspra-104-toples-polos-500-ml": {
    "name": "Toples Polos 500 ml",
    "description": "Toples bahan PET (Polyethylene Terephthalate) plastik. Cocok buat makanan kemasan seperti permen, cokelat, biskuit, jelly dll. Bahan Food Grade. Warna toples bening. Harga termasuk body dan tutup. Toples ini memiliki 2 pilihan tutup yaitu tutup centel (dengan pegangan) dan tutup langgeng (tanpa pegangan).",
    "subCategoryLabel": "Food & Biscuit Jars"
  },
  "aspra-105-botol-dt-400-ml": {
    "name": "Botol DT 400 ml",
    "description": "Botol bahan PET (Polyethylene Terephthalate) plastik. Cocok digunakan sebagai kemasan minyak. Bahan Food Grade. Warna botol bening. Harga sudah termasuk tutup botol.",
    "subCategoryLabel": "Cooking Oil Packaging"
  },
  "aspra-106-botol-square-250-ml-petlin": {
    "name": "Botol Square 250 ml PETLIN",
    "description": "Botol bahan PET (Polyethylene Terephthalate) plastik. Cocok digunakan sebagai kemasan minyak. Bahan Food Grade. Warna botol bening. Harga sudah termasuk tutup botol.",
    "subCategoryLabel": "Cooking Oil Packaging"
  },
  "aspra-107-botol-minyak-485-ml-petlin": {
    "name": "Botol Minyak 485 ml PETLIN",
    "description": "Botol bahan PET (Polyethylene Terephthalate) plastik. Cocok digunakan sebagai kemasan minyak. Bahan Food Grade. Warna botol bening. Harga sudah termasuk tutup botol.",
    "subCategoryLabel": "Cooking Oil Packaging"
  },
  "aspra-108-botol-dt-860-ml": {
    "name": "Botol DT 860 ml",
    "description": "Botol bahan PET (Polyethylene Terephthalate) plastik. Cocok digunakan sebagai kemasan minyak. Bahan Food Grade. Warna botol bening. Harga sudah termasuk tutup botol.",
    "subCategoryLabel": "Cooking Oil Packaging"
  },
  "aspra-109-botol-saos-620-ml-ulir": {
    "name": "Botol Saus 620 ml Ulir",
    "description": "Food-grade PET packaging (Botol Saus 620 ml Ulir) manufactured by PT Asia Pramulia Tbk, ideal for cafe beverages, coffee, juices, milk, syrups, and Horeca applications.",
    "subCategoryLabel": "Horeca Packaging"
  },
  "aspra-110-botol-air-1500-ml": {
    "name": "Botol Air 1500 ml",
    "description": "Food-grade PET packaging (Botol Air 1500 ml) manufactured by PT Asia Pramulia Tbk, ideal for cafe beverages, coffee, juices, milk, syrups, and Horeca applications.",
    "subCategoryLabel": "Horeca Packaging"
  },
  "aspra-111-botol-aki-1-lt": {
    "name": "Botol Aki 1 Liter",
    "description": "Food-grade PET packaging (Botol Aki 1 Liter) manufactured by PT Asia Pramulia Tbk, ideal for cafe beverages, coffee, juices, milk, syrups, and Horeca applications.",
    "subCategoryLabel": "Horeca Packaging"
  },
  "aspra-112-botol-air-600-ml": {
    "name": "Botol Air 600 ml",
    "description": "Botol bahan PET (Polyethylene Terephthalate) plastik. Cocok buat minuman kemasan seperti jus, susu, sari dele, sari kurma, silky pudding, jamu, dll. Bahan Food Grade. Warna botol bening. Harga sudah termasuk tutup botol.",
    "subCategoryLabel": "Horeca Packaging"
  },
  "aspra-113-pp-can-75-x-50-aluminium": {
    "name": "PP Can 75X50 Aluminium",
    "description": "Pet Can bahan PET (Polyethylene Terephthalate) plastik. Cocok buat makanan kemasan seperti biskuit, keripik, sambal, permen, kacang, dll. Bahan Food Grade. Warna Pet Can bening. Harga sudah termasuk Tabung, Tutup Alumunium dan Tutup LLD.",
    "subCategoryLabel": "PET Cans"
  },
  "aspra-114-botol-ceria-2-ltr": {
    "name": "Botol Ceria 2 Liter",
    "description": "Botol bahan PET (Polyethylene Terephthalate) plastik. Cocok digunakan sebagai kemasan minyak. Bahan Food Grade. Warna botol bening. Harga sudah termasuk tutup botol.",
    "subCategoryLabel": "Cooking Oil Packaging"
  },
  "aspra-115-botol-dt-430": {
    "name": "Botol DT 430 ml",
    "description": "Botol bahan PET (Polyethylene Terephthalate) plastik. Cocok digunakan sebagai kemasan minyak. Bahan Food Grade. Warna botol bening. Harga sudah termasuk tutup botol.",
    "subCategoryLabel": "Cooking Oil Packaging"
  },
  "aspra-116-botol-aloha-700ml": {
    "name": "Botol Aloha 700 ml",
    "description": "Botol bahan PET (Polyethylene Terephthalate) plastik. Cocok digunakan sebagai kemasan minyak. Bahan Food Grade. Warna botol bening. Harga sudah termasuk tutup botol.",
    "subCategoryLabel": "Cooking Oil Packaging"
  },
  "aspra-117-botol-abadi-1-ltr": {
    "name": "Botol Abadi 1 Liter",
    "description": "Botol bahan PET (Polyethylene Terephthalate) plastik. Cocok digunakan sebagai kemasan minyak. Bahan Food Grade. Warna botol bening. Harga sudah termasuk tutup botol.",
    "subCategoryLabel": "Cooking Oil Packaging"
  },
  "aspra-118-egg-tray": {
    "name": "Egg Tray",
    "description": "Industrial packaging support item (Egg Tray) backed by PT Asia Pramulia Tbk manufacturing quality.",
    "subCategoryLabel": "Others (Machinery, Trays & Ends)"
  },
  "aspra-119-toples-polos-600-ml": {
    "name": "Toples Polos 600 ml",
    "description": "Toples bahan PET (Polyethylene Terephthalate) plastik. Cocok buat makanan kemasan seperti permen, cokelat, biskuit, jelly dll. Bahan Food Grade. Warna toples bening. Harga termasuk body dan tutup. Toples ini memiliki 2 pilihan tutup yaitu tutup centel (dengan pegangan) dan tutup langgeng (tanpa pegangan).",
    "subCategoryLabel": "Food & Biscuit Jars"
  },
  "aspra-120-toples-bulat-1-kg": {
    "name": "Toples Bulat 1 kg",
    "description": "Toples bahan PET (Polyethylene Terephthalate) plastik. Cocok buat makanan kemasan seperti permen, cokelat, biskuit, jelly dll. Bahan Food Grade. Warna toples bening. Harga termasuk body dan tutup. Toples ini memiliki 2 pilihan tutup yaitu tutup centel (dengan pegangan) dan tutup langgeng (tanpa pegangan).",
    "subCategoryLabel": "Food & Biscuit Jars"
  },
  "aspra-121-toples-polos-900-ml": {
    "name": "Toples Polos 900 ml",
    "description": "Airtight food-grade PET jar (Toples Polos 900 ml) designed to keep spices, seasonings, honey, cookies, and dry snacks fresh.",
    "subCategoryLabel": "Food & Biscuit Jars"
  },
  "aspra-122-toples-long-stik": {
    "name": "Toples Long Stik",
    "description": "Airtight food-grade PET jar (Toples Long Stik) designed to keep spices, seasonings, honey, cookies, and dry snacks fresh.",
    "subCategoryLabel": "Food & Biscuit Jars"
  },
  "aspra-123-pail-25kg": {
    "name": "Pail 25 kg",
    "description": "Pail dengan bahan PP (Polypropylene). Dapat digunakan sebagai kemasan cat bahkan makanan. Bahan Food Grade. Warna pail PSS (Putih Susu). Harga sudah termasuk tutup dan pegangan.",
    "subCategoryLabel": "Paint Pails & Cans"
  },
  "aspra-124-pail-10kg": {
    "name": "PP Paint Pail 10 kg",
    "description": "Pail dengan bahan PP (Polypropylene). Dapat digunakan sebagai kemasan cat bahkan makanan. Bahan Food Grade. Warna pail PSS (Putih Susu). Harga sudah termasuk tutup dan pegangan.",
    "subCategoryLabel": "Paint Pails & Cans"
  },
  "aspra-125-kaleng-metal-1kg": {
    "name": "Metal-Style Plastic Can 1 kg",
    "description": "Kaleng dengan bahan PP (Polypropylene). Dapat digunakan sebagai kemasan cat bahkan makanan. Bahan Food Grade. Warna kaleng PSS (Putih Susu). Harga sudah termasuk tutup.",
    "subCategoryLabel": "Paint Pails & Cans"
  },
  "aspra-126-pail-5-kg": {
    "name": "Pail 5 kg",
    "description": "Pail dengan bahan PP (Polypropylene). Dapat digunakan sebagai kemasan cat bahkan makanan. Bahan Food Grade. Warna pail PSS (Putih Susu). Harga sudah termasuk tutup dan pegangan.",
    "subCategoryLabel": "Paint Pails & Cans"
  },
  "aspra-127-galon-5kg-a": {
    "name": "Galon 5 kg",
    "description": "Galon dengan bahan PP (Polypropylene). Dapat digunakan sebagai kemasan cat bahkan makanan. Bahan Food Grade. Warna galon PSS (Putih Susu). Harga sudah termasuk tutup dan pegangan.",
    "subCategoryLabel": "Paint Pails & Cans"
  },
  "aspra-128-galon-25kg": {
    "name": "Galon 2,5 kg",
    "description": "Galon dengan bahan PP (Polypropylene). Dapat digunakan sebagai kemasan cat bahkan makanan. Bahan Food Grade. Warna galon PSS (Putih Susu). Harga sudah termasuk tutup dan pegangan.",
    "subCategoryLabel": "Paint Pails & Cans"
  },
  "aspra-129-kaleng-1-kg": {
    "name": "Kaleng 1 kg",
    "description": "Kaleng dengan bahan PP (Polypropylene). Dapat digunakan sebagai kemasan cat bahkan makanan. Bahan Food Grade. Warna kaleng PSS (Putih Susu). Harga sudah termasuk tutup.",
    "subCategoryLabel": "Paint Pails & Cans"
  },
  "aspra-130-galon-air-19-ltr-natural": {
    "name": "Galon Air 19 Liter Natural",
    "description": "Food-grade BPA-Free PET water gallon (Galon Air 19 Liter Natural) built for AMDK drinking water bottling and dispenser distribution.",
    "subCategoryLabel": "Water Gallons & Bottled Water"
  },
  "aspra-131-galon-air-12-ltr-biru": {
    "name": "Galon Guci 12 Liter Biru Kran",
    "description": "Food-grade BPA-Free PET water gallon (Galon Guci 12 Liter Biru Kran) built for AMDK drinking water bottling and dispenser distribution.",
    "subCategoryLabel": "Water Gallons & Bottled Water"
  },
  "aspra-132-galon-air-19-ltr-mulut-lebar-kran": {
    "name": "Galon Guci 19 Liter Kran",
    "description": "Galon bahan PET (Polyethylene Terephthalate) plastik. Cocok untuk AMDK, juice, minuman apapun. Bahan Food Grade dan BPA Free. Warna galon natural. Harga sudah termasuk tutup dan kran.",
    "subCategoryLabel": "Water Gallons & Bottled Water"
  },
  "aspra-133-galon-air-19-ltr-biru": {
    "name": "Galon Air 19 Liter Biru PET ( BPA FREE )",
    "description": "Food-grade BPA-Free PET water gallon (Galon Air 19 Liter Biru PET ( BPA FREE )) built for AMDK drinking water bottling and dispenser distribution.",
    "subCategoryLabel": "Water Gallons & Bottled Water"
  },
  "aspra-134-galon-air-5-ltr-kran": {
    "name": "Galon Air 5 Liter Kran",
    "description": "Galon bahan PET (Polyethylene Terephthalate) plastik. Cocok untuk AMDK, juice, minuman apapun. Bahan Food Grade dan BPA Free. Warna galon natural. Harga sudah termasuk tutup dan kran.",
    "subCategoryLabel": "Water Gallons & Bottled Water"
  },
  "aspra-135-galon-air-5-ltr-biru": {
    "name": "Galon Air 5 Liter Biru",
    "description": "Food-grade BPA-Free PET water gallon (Galon Air 5 Liter Biru) built for AMDK drinking water bottling and dispenser distribution.",
    "subCategoryLabel": "Water Gallons & Bottled Water"
  },
  "aspra-136-galon-air-2-liter": {
    "name": "Galon Air 2 Liter",
    "description": "Food-grade BPA-Free PET water gallon (Galon Air 2 Liter) built for AMDK drinking water bottling and dispenser distribution.",
    "subCategoryLabel": "Water Gallons & Bottled Water"
  },
  "aspra-137-botol-barokah-250ml": {
    "name": "Botol Barokah 250 ml",
    "description": "Botol bahan PET (Polyethylene Terephthalate) plastik. Cocok digunakan sebagai kemasan minyak. Bahan Food Grade. Warna botol bening. Harga sudah termasuk tutup botol.",
    "subCategoryLabel": "Cooking Oil Packaging"
  },
  "aspra-138-botol-kuda-1l": {
    "name": "Botol Kuda 1 Liter",
    "description": "Botol bahan PET (Polyethylene Terephthalate) plastik. Cocok digunakan sebagai kemasan minyak. Bahan Food Grade. Warna botol bening. Harga sudah termasuk tutup botol.",
    "subCategoryLabel": "Cooking Oil Packaging"
  },
  "aspra-139-toples-astor-medium": {
    "name": "Toples Astor Medium",
    "description": "Toples bahan PET (Polyethylene Terephthalate) plastik. Cocok buat makanan kemasan seperti permen, cokelat, biskuit, jelly dll. Bahan Food Grade. Warna toples bening. Harga termasuk body dan tutup. Toples ini memiliki 2 pilihan tutup yaitu tutup centel (dengan pegangan) dan tutup langgeng (tanpa pegangan).",
    "subCategoryLabel": "Food & Biscuit Jars"
  },
  "aspra-140-toples-astor-jumbo": {
    "name": "Toples Astor Jumbo",
    "description": "Toples bahan PET (Polyethylene Terephthalate) plastik. Cocok buat makanan kemasan seperti permen, cokelat, biskuit, jelly dll. Bahan Food Grade. Warna toples bening. Harga termasuk body dan tutup. Toples ini memiliki 2 pilihan tutup yaitu tutup centel (dengan pegangan) dan tutup langgeng (tanpa pegangan).",
    "subCategoryLabel": "Food & Biscuit Jars"
  },
  "aspra-141-toplesbulat-18-kg": {
    "name": "Toples Bulat 1,8 kg",
    "description": "Toples bahan PET (Polyethylene Terephthalate) plastik. Cocok buat makanan kemasan seperti permen, cokelat, biskuit, jelly dll. Bahan Food Grade. Warna toples bening. Harga termasuk body dan tutup. Toples ini memiliki 2 pilihan tutup yaitu tutup centel (dengan pegangan) dan tutup langgeng (tanpa pegangan).",
    "subCategoryLabel": "Food & Biscuit Jars"
  },
  "aspra-142-toples-bulat-16-kg": {
    "name": "Toples Bulat 1,6 kg",
    "description": "Toples bahan PET (Polyethylene Terephthalate) plastik. Cocok buat makanan kemasan seperti permen, cokelat, biskuit, jelly dll. Bahan Food Grade. Warna toples bening. Harga termasuk body dan tutup. Toples ini memiliki 2 pilihan tutup yaitu tutup centel (dengan pegangan) dan tutup langgeng (tanpa pegangan).",
    "subCategoryLabel": "Food & Biscuit Jars"
  },
  "aspra-143-toples-kotak-1-kg": {
    "name": "Toples Kotak 1 kg",
    "description": "Toples bahan PET (Polyethylene Terephthalate) plastik. Cocok buat makanan kemasan seperti permen, cokelat, biskuit, jelly dll. Bahan Food Grade. Warna toples bening. Harga termasuk body dan tutup. Toples ini memiliki 2 pilihan tutup yaitu tutup centel (dengan pegangan) dan tutup langgeng (tanpa pegangan).",
    "subCategoryLabel": "Food & Biscuit Jars"
  },
  "aspra-144-toples-rempah-150ml": {
    "name": "Toples Rempah 150 ml",
    "description": "Toples bahan PET (Polyethylene Terephthalate) plastik. Cocok buat makanan kemasan seperti sambal, bumbu olahan, bumbu dapur,bubuk dll. Bahan Food Grade. Warna toples bening. Harga sudah termasuk tutup toples. Tutup tersedia Hi Sheet/Induction.",
    "subCategoryLabel": "Food & Biscuit Jars"
  },
  "aspra-145-toples-pala-100-ml": {
    "name": "Toples Pala 100 ml",
    "description": "Toples bahan PET (Polyethylene Terephthalate) plastik. Cocok buat makanan kemasan seperti sambal, bumbu olahan, bumbu dapur,bubuk dll. Bahan Food Grade. Warna toples bening. Harga sudah termasuk tutup toples. Tutup tersedia Hi Sheet/Induction.",
    "subCategoryLabel": "Food & Biscuit Jars"
  },
  "aspra-146-toplesmadu-175-ml": {
    "name": "Toples Madu 175 ml",
    "description": "Toples bahan PET (Polyethylene Terephthalate) plastik. Cocok buat makanan kemasan seperti sambal, bumbu olahan, bumbu dapur,bubuk dll. Bahan Food Grade. Warna toples bening. Harga sudah termasuk tutup toples. Tutup tersedia Hi Sheet/Induction.",
    "subCategoryLabel": "Food & Biscuit Jars"
  },
  "aspra-147-toples-lada-150-ml": {
    "name": "Toples Lada 150 ml",
    "description": "Toples bahan PET (Polyethylene Terephthalate) plastik. Cocok buat makanan kemasan seperti sambal, bumbu olahan, bumbu dapur,bubuk dll. Bahan Food Grade. Warna toples bening. Harga sudah termasuk tutup toples. Tutup tersedia Hi Sheet/Induction.",
    "subCategoryLabel": "Food & Biscuit Jars"
  },
  "aspra-148-toplesbumbu-200-ml": {
    "name": "Toples Bumbu 200 ml",
    "description": "Toples bahan PET (Polyethylene Terephthalate) plastik. Cocok buat makanan kemasan seperti sambal, bumbu olahan, bumbu dapur,bubuk dll. Bahan Food Grade. Warna toples bening. Harga sudah termasuk tutup toples. Tutup tersedia Hi Sheet/Induction.",
    "subCategoryLabel": "Food & Biscuit Jars"
  },
  "aspra-149-pet-can-juice": {
    "name": "PET Can Juice",
    "description": "Pet Can bahan PET (Polyethylene Terephthalate) plastik. Cocok buat makanan kemasan seperti biskuit, keripik, sambal, permen, kacang, dll. Bahan Food Grade. Warna Pet Can bening. Harga sudah termasuk Tabung, Tutup Alumunium dan Tutup LLD.",
    "subCategoryLabel": "PET Cans"
  },
  "aspra-150-pet-can-84-x-300": {
    "name": "PET Can 84X300 Aluminium",
    "description": "Crystal-clear PET can packaging (PET Can 84X300 Aluminium) compatible with aluminium easy-open seam closures for ready-to-drink beverages and snacks.",
    "subCategoryLabel": "PET Cans"
  },
  "aspra-151-pet-can-84-x-200": {
    "name": "PET Can 84X200 Aluminium",
    "description": "Crystal-clear PET can packaging (PET Can 84X200 Aluminium) compatible with aluminium easy-open seam closures for ready-to-drink beverages and snacks.",
    "subCategoryLabel": "PET Cans"
  },
  "aspra-152-pet-can-84-x-135": {
    "name": "PET Can 84X135 Aluminium",
    "description": "Pet Can bahan PET (Polyethylene Terephthalate) plastik. Cocok buat makanan kemasan seperti biskuit, keripik, sambal, permen, kacang, dll. Bahan Food Grade. Warna Pet Can bening. Harga sudah termasuk Tabung, Tutup Alumunium dan Tutup LLD.",
    "subCategoryLabel": "PET Cans"
  },
  "aspra-153-pet-can-84-x-120": {
    "name": "Kaleng PET 84X120",
    "description": "Pet Can bahan PET (Polyethylene Terephthalate) plastik. Cocok buat makanan kemasan seperti biskuit, keripik, sambal, permen, kacang, dll. Bahan Food Grade. Warna Pet Can bening. Harga sudah termasuk Tabung, Tutup Alumunium dan Tutup LLD.",
    "subCategoryLabel": "PET Cans"
  },
  "aspra-154-pet-can-84-x-110": {
    "name": "KALENG PET 84 x 110",
    "description": "Pet Can bahan PET (Polyethylene Terephthalate) plastik. Cocok buat makanan kemasan seperti biskuit, keripik, sambal, permen, kacang, dll. Bahan Food Grade. Warna Pet Can bening. Harga sudah termasuk Tabung, Tutup Alumunium dan Tutup LLD.",
    "subCategoryLabel": "PET Cans"
  },
  "aspra-155-pet-can-84-x-60": {
    "name": "PET Can 84X60 Aluminium",
    "description": "Pet Can bahan PET (Polyethylene Terephthalate) plastik. Cocok buat makanan kemasan seperti biskuit, keripik, sambal, permen, kacang, dll. Bahan Food Grade. Warna Pet Can bening. Harga sudah termasuk Tabung, Tutup Alumunium dan Tutup LLD.",
    "subCategoryLabel": "PET Cans"
  },
  "aspra-156-pet-can-75-x-90": {
    "name": "PET Can 75X90 Aluminium",
    "description": "Pet Can bahan PET (Polyethylene Terephthalate) plastik. Cocok buat makanan kemasan seperti biskuit, keripik, sambal, permen, kacang, dll. Bahan Food Grade. Warna Pet Can bening. Harga sudah termasuk Tabung, Tutup Alumunium dan Tutup LLD.",
    "subCategoryLabel": "PET Cans"
  },
  "aspra-157-pet-can-75-x-50": {
    "name": "PET Can 75X50 Aluminium",
    "description": "Pet Can bahan PET (Polyethylene Terephthalate) plastik. Cocok buat makanan kemasan seperti biskuit, keripik, sambal, permen, kacang, dll. Bahan Food Grade. Warna Pet Can bening. Harga sudah termasuk Tabung, Tutup Alumunium dan Tutup LLD.",
    "subCategoryLabel": "PET Cans"
  },
  "aspra-158-botol-gingseng-150-ml": {
    "name": "Botol Gingseng 150 ml",
    "description": "Botol bahan PET (Polyethylene Terephthalate) plastik. Cocok buat minuman kemasan seperti jus, susu, sari dele, sari kurma, silky puding, jamu, dll. Bahan Food Grade. Warna botol bening. Harga sudah termasuk tutup botol.",
    "subCategoryLabel": "Horeca Packaging"
  },
  "aspra-159-botol-juice-500-ml": {
    "name": "Botol Juice 500 ml",
    "description": "Botol bahan PET (Polyethylene Terephthalate) plastik. Cocok buat minuman kemasan seperti jus, susu, sari dele, sari kurma, silky pudding, jamu, dll. Bahan Food Grade. Warna botol bening. Harga sudah termasuk tutup botol.",
    "subCategoryLabel": "Horeca Packaging"
  },
  "aspra-160-botol-detox-250-ml": {
    "name": "Botol Detox250 ml",
    "description": "Food-grade PET packaging (Botol Detox250 ml) manufactured by PT Asia Pramulia Tbk, ideal for cafe beverages, coffee, juices, milk, syrups, and Horeca applications.",
    "subCategoryLabel": "Horeca Packaging"
  },
  "aspra-161-botol-flexy-330-ml": {
    "name": "Botol Flexy 330 ml",
    "description": "Botol bahan PET (Polyethylene Terephthalate) plastik. Cocok buat minuman kemasan seperti jus, susu, sari dele, sari kurma, silky puding, jamu, dll. Bahan Food Grade. Warna botol bening. Harga sudah termasuk tutup botol.",
    "subCategoryLabel": "Horeca Packaging"
  },
  "aspra-162-botol-kopi-270-ml": {
    "name": "Botol Kopi 250 ml",
    "description": "Food-grade PET packaging (Botol Kopi 250 ml) manufactured by PT Asia Pramulia Tbk, ideal for cafe beverages, coffee, juices, milk, syrups, and Horeca applications.",
    "subCategoryLabel": "Horeca Packaging"
  },
  "aspra-163-botol-lemon-250-ml": {
    "name": "Botol Lemon 250 ml",
    "description": "Food-grade PET packaging (Botol Lemon 250 ml) manufactured by PT Asia Pramulia Tbk, ideal for cafe beverages, coffee, juices, milk, syrups, and Horeca applications.",
    "subCategoryLabel": "Horeca Packaging"
  },
  "aspra-164-botol-round-250-ml": {
    "name": "Botol Round 250 ml",
    "description": "Food-grade PET packaging (Botol Round 250 ml) manufactured by PT Asia Pramulia Tbk, ideal for cafe beverages, coffee, juices, milk, syrups, and Horeca applications.",
    "subCategoryLabel": "Horeca Packaging"
  },
  "aspra-165-botol-takar-330-ml": {
    "name": "Botol Takar 330 ml",
    "description": "Food-grade PET packaging (Botol Takar 330 ml) manufactured by PT Asia Pramulia Tbk, ideal for cafe beverages, coffee, juices, milk, syrups, and Horeca applications.",
    "subCategoryLabel": "Horeca Packaging"
  },
  "aspra-166-botol-berlian-350-ml": {
    "name": "Botol Berlian 350 ml",
    "description": "Botol bahan PET (Polyethylene Terephthalate) plastik. Cocok buat minuman kemasan seperti jus, susu, sari dele, sari kurma, silky pudding, jamu, dll. Bahan Food Grade. Warna botol bening. Harga sudah termasuk tutup botol.",
    "subCategoryLabel": "Horeca Packaging"
  },
  "aspra-167-botol-pir-250-ml": {
    "name": "Botol Pir 250 ml",
    "description": "Botol bahan PET (Polyethylene Terephthalate) plastik. Cocok buat minuman kemasan seperti jus, susu, sari dele, sari kurma, silky pudding, jamu, dll. Bahan Food Grade. Warna botol bening. Harga sudah termasuk tutup botol.",
    "subCategoryLabel": "Horeca Packaging"
  },
  "aspra-168-botol-cantik-600-ml": {
    "name": "Botol Cantik 600 ml",
    "description": "Food-grade PET packaging (Botol Cantik 600 ml) manufactured by PT Asia Pramulia Tbk, ideal for cafe beverages, coffee, juices, milk, syrups, and Horeca applications.",
    "subCategoryLabel": "Horeca Packaging"
  },
  "aspra-169-botol-almond-500-ml": {
    "name": "Botol Almond 500 ml",
    "description": "Botol bahan PET (Polyethylene Terephthalate) plastik. Cocok buat minuman kemasan seperti jus, susu, sari dele, sari kurma, silky pudding, jamu, dll. Bahan Food Grade. Warna botol bening. Harga sudah termasuk tutup botol.",
    "subCategoryLabel": "Horeca Packaging"
  },
  "aspra-170-botol-almond-250-ml": {
    "name": "Botol Almond 250 ml",
    "description": "Food-grade PET packaging (Botol Almond 250 ml) manufactured by PT Asia Pramulia Tbk, ideal for cafe beverages, coffee, juices, milk, syrups, and Horeca applications.",
    "subCategoryLabel": "Horeca Packaging"
  },
  "aspra-171-botol-jelly-100-ml": {
    "name": "Botol Jelly 100 ml",
    "description": "Botol bahan PET (Polyethylene Terephthalate) plastik. Cocok buat minuman kemasan seperti jus, susu, sari dele, sari kurma, silky puding, jamu, dll. Bahan Food Grade. Warna botol bening. Harga sudah termasuk tutup botol.",
    "subCategoryLabel": "Horeca Packaging"
  },
  "aspra-172-botol-jelly-50-ml": {
    "name": "Botol Jelly 50 ml",
    "description": "Botol bahan PET (Polyethylene Terephthalate) plastik. Cocok buat minuman kemasan seperti jus, susu, sari dele, sari kurma, silky puding, jamu, dll. Bahan Food Grade. Warna botol bening. Harga sudah termasuk tutup botol.",
    "subCategoryLabel": "Horeca Packaging"
  },
  "aspra-173-botol-jelly-80-ml": {
    "name": "Botol Jelly 80 ml",
    "description": "Botol bahan PET (Polyethylene Terephthalate) plastik. Cocok buat minuman kemasan seperti jus, susu, sari dele, sari kurma, silky pudding, jamu, dll. Bahan Food Grade. Warna botol bening. Harga sudah termasuk tutup botol.",
    "subCategoryLabel": "Horeca Packaging"
  },
  "aspra-174-botol-sehat-330-ml": {
    "name": "Botol Sehat 330 ml",
    "description": "Botol bahan PET (Polyethylene Terephthalate) plastik. Cocok buat minuman kemasan seperti jus, susu, sari dele, sari kurma, silky pudding, jamu, dll. Bahan Food Grade. Warna botol bening. Harga sudah termasuk tutup botol.",
    "subCategoryLabel": "Horeca Packaging"
  },
  "aspra-175-botol-bola-250-ml": {
    "name": "Botol Bola 250 ml",
    "description": "Botol bahan PET (Polyethylene Terephthalate) plastik. Cocok buat minuman kemasan seperti jus, susu, sari dele, sari kurma, silky pudding, jamu, dll. Bahan Food Grade. Warna botol bening. Harga sudah termasuk tutup botol.",
    "subCategoryLabel": "Horeca Packaging"
  },
  "aspra-176-botol-ayu-350-ml": {
    "name": "Botol Ayu 350 ml",
    "description": "Botol bahan PET (Polyethylene Terephthalate) plastik. Cocok buat minuman kemasan seperti jus, susu, sari dele, sari kurma, silky pudding, jamu, dll. Bahan Food Grade. Warna botol bening. Harga sudah termasuk tutup botol.",
    "subCategoryLabel": "Horeca Packaging"
  },
  "aspra-177-botol-cherry-250-ml": {
    "name": "Botol Cerry 250 ml",
    "description": "Botol bahan PET (Polyethylene Terephthalate) plastik. Cocok buat minuman kemasan seperti jus, susu, sari dele, sari kurma, silky pudding, jamu, dll. Bahan Food Grade. Warna botol bening. Harga sudah termasuk tutup botol.",
    "subCategoryLabel": "Horeca Packaging"
  },
  "aspra-178-botol-lampu-320-ml": {
    "name": "Botol Lampu 320 ml",
    "description": "Botol bahan PET (Polyethylene Terephthalate) plastik. Cocok buat minuman kemasan seperti jus, susu, sari dele, sari kurma, silky pudding, jamu, dll. Bahan Food Grade. Warna botol bening. Harga sudah termasuk tutup botol.",
    "subCategoryLabel": "Horeca Packaging"
  },
  "aspra-179-botol-taro-250-ml-nat-pet": {
    "name": "Botol Taro 250 ml NAT PET",
    "description": "Botol Taro ini terbuat dari bahan material PET ( Polyetylene Terephthalate ). Botol Taro ini berstandar food grade sehingga aman digunakan untuk kemasan minuman. Dengan pilihan warna tutup putih, hitam, coklat, merah, kuning, biru, orange dan hijau.",
    "subCategoryLabel": "Horeca Packaging"
  },
  "aspra-180-botol-cantik-350-ml": {
    "name": "Botol Cantik 350 ml",
    "description": "Food-grade PET packaging (Botol Cantik 350 ml) manufactured by PT Asia Pramulia Tbk, ideal for cafe beverages, coffee, juices, milk, syrups, and Horeca applications.",
    "subCategoryLabel": "Horeca Packaging"
  }
},
  zh: {
  "aspra-001-galon-round-5-liter": {
    "name": "Galon Round 5 Liter · BPA-Free 饮用水桶",
    "description": "食品级不含双酚A (BPA-Free) PET 饮用水桶（Galon Round 5 Liter），适合饮用水厂 (AMDK) 灌装及家庭办公饮水机使用。（尺寸 T 324.0 ± 1.0 mm · Ø/L 171.0 ± 1.0 mm，重量 90.0 ± 3.0 gr）",
    "subCategoryLabel": "桶装水与饮用水 (AMDK) 包装"
  },
  "aspra-002-galon-ulir-15-liter": {
    "name": "Galon Ulir 15 Liter · BPA-Free 饮用水桶",
    "description": "食品级不含双酚A (BPA-Free) PET 饮用水桶（Galon Ulir 15 Liter），适合饮用水厂 (AMDK) 灌装及家庭办公饮水机使用。（尺寸 T 438.0 ± 2.0 mm · Ø/L 255.0 ± 5.0 mm，重量 270.0 ± 2.0 gr）",
    "subCategoryLabel": "桶装水与饮用水 (AMDK) 包装"
  },
  "aspra-003-gallon-15l": {
    "name": "Galon Snap 15 Liter · BPA-Free 饮用水桶",
    "description": "食品级不含双酚A (BPA-Free) PET 饮用水桶（Galon Snap 15 Liter），适合饮用水厂 (AMDK) 灌装及家庭办公饮水机使用。（尺寸 T 450.0 ± 2.0 mm · Ø/L 255.0 ± 5.0 mm，重量 273.5 ± 2.0 gr）",
    "subCategoryLabel": "桶装水与饮用水 (AMDK) 包装"
  },
  "aspra-004-aluminium-easy-open-ends": {
    "name": "食品级铝制易拉罐封盖 (EOE)",
    "description": "PT Asia Pramulia Tbk 供应的工业级包装配套产品与设备（Aluminium Easy Open Ends）。（重量 11 ± 1 gr）",
    "subCategoryLabel": "其他配件、蛋托与封罐机械"
  },
  "aspra-005-toples-slim-460ml": {
    "name": "Toples Slim 460 ml · PET 食品密封罐",
    "description": "食品级 PET 高密封广口罐（Toples Slim 460 ml），专为调味香料、辣椒酱、蜂蜜、曲奇饼干及坚果零食防潮保鲜设计。（尺寸 T 155 ± 1,5 mm · Ø/L 64,5 ± 0,5 mm，重量 32 ± 1 gr）",
    "subCategoryLabel": "食品、饼干与调味品罐"
  },
  "aspra-006-toples-kendi-640ml": {
    "name": "Toples Kendi 640 ml · PET 食品密封罐",
    "description": "食品级 PET 高密封广口罐（Toples Kendi 640 ml），专为调味香料、辣椒酱、蜂蜜、曲奇饼干及坚果零食防潮保鲜设计。（尺寸 T 142 ± 1,5 mm · Ø/L 80,5 ± 0,5 mm，重量 32 ± 1 gr）",
    "subCategoryLabel": "食品、饼干与调味品罐"
  },
  "aspra-007-toples-okta-600ml": {
    "name": "Toples OKTA 600 ml · PET 食品密封罐",
    "description": "食品级 PET 高密封广口罐（Toples OKTA 600 ml），专为调味香料、辣椒酱、蜂蜜、曲奇饼干及坚果零食防潮保鲜设计。（尺寸 T 130 ± 1 mm · Ø/L 91 ± 0,5 mm，重量 42 ± 2 gr）",
    "subCategoryLabel": "食品、饼干与调味品罐"
  },
  "aspra-008-botol-bear-620ml": {
    "name": "Botol Bear 620 ml · PET 饮品包装瓶",
    "description": "PT Asia Pramulia Tbk 生产的食品级 PET 包装（Botol Bear 620 ml），适用于咖啡店、现制茶饮、果汁、乳饮及餐饮行业 (Horeca)。（尺寸 T 261 ± 1 mm · Ø/L 74 ± 0,5 mm，重量 42 ± 1 gr）",
    "subCategoryLabel": "餐饮与水饮包装 (Horeca)"
  },
  "aspra-009-botol-oju-650ml": {
    "name": "Botol OJU 650 ml · PET 饮品包装瓶",
    "description": "PT Asia Pramulia Tbk 生产的食品级 PET 包装（Botol OJU 650 ml），适用于咖啡店、现制茶饮、果汁、乳饮及餐饮行业 (Horeca)。（尺寸 T 265 ± 1,5 mm · Ø/L 76 ± 1 mm，重量 42± 1 gr）",
    "subCategoryLabel": "餐饮与水饮包装 (Horeca)"
  },
  "aspra-010-botol-syrup-750ml": {
    "name": "Botol Syrup 750 ml · PET 饮品包装瓶",
    "description": "PT Asia Pramulia Tbk 生产的食品级 PET 包装（Botol Syrup 750 ml），适用于咖啡店、现制茶饮、果汁、乳饮及餐饮行业 (Horeca)。（尺寸 T 299 ± 1 mm · Ø/L 66,5 ± 0,5 mm，重量 42 ± 1 gr）",
    "subCategoryLabel": "餐饮与水饮包装 (Horeca)"
  },
  "aspra-011-botol-round-ulir-2ltr": {
    "name": "Botol Round Ulir 2 Liter · PET 食用油瓶",
    "description": "食品级 PET 食用油包装容器（Botol Round Ulir 2 Liter），透明度高、结构稳固，适配商超零售及餐饮油品灌装。（重量 68 ± 2 gr）",
    "subCategoryLabel": "食用油包装容器"
  },
  "aspra-012-tutup-berri-pet": {
    "name": "Berry PET Jar Lid · 塑料瓶盖/罐盖",
    "description": "精密注塑 PET 瓶盖与罐盖配件（Berry PET Jar Lid），密封性优异，适配各类饮料瓶及食品调味罐。",
    "subCategoryLabel": "瓶盖、调味翻盖与罐盖配件"
  },
  "aspra-013-pet-can-spin-330ml": {
    "name": "PET Can Spin 330 ml · 透明 PET/PP 易拉罐",
    "description": "高透明 PET 易拉罐包装（PET Can Spin 330 ml），可配铝制易拉密封盖，凸显冷萃饮品与零食色泽。（尺寸 T 125 ± 1 mm · Ø/L 68 ± 0,5 mm，重量 24 ± 1 gr）",
    "subCategoryLabel": "PET 透明易拉罐"
  },
  "aspra-014-toples-polos-1000ml-2": {
    "name": "Toples Polos 1000 ml · PET 食品密封罐",
    "description": "食品级 PET 高密封广口罐（Toples Polos 1000 ml），专为调味香料、辣椒酱、蜂蜜、曲奇饼干及坚果零食防潮保鲜设计。（尺寸 T 185,5 ± 1 mm · Ø/L 91,5 ± 0,5 mm，重量 61 ± 1 gr）",
    "subCategoryLabel": "食品、饼干与调味品罐"
  },
  "aspra-015-toples-polos-700ml": {
    "name": "Toples Polos 700 ml · PET 食品密封罐",
    "description": "食品级 PET 高密封广口罐（Toples Polos 700 ml），专为调味香料、辣椒酱、蜂蜜、曲奇饼干及坚果零食防潮保鲜设计。（尺寸 T 140,5 ± 1 mm · Ø/L 91 ± 0,5 mm，重量 42 ± 2 gr）",
    "subCategoryLabel": "食品、饼干与调味品罐"
  },
  "aspra-016-toples-polos-400ml": {
    "name": "Toples Polos 400 ml · PET 食品密封罐",
    "description": "食品级 PET 高密封广口罐（Toples Polos 400 ml），专为调味香料、辣椒酱、蜂蜜、曲奇饼干及坚果零食防潮保鲜设计。（尺寸 T 96 ± 1 mm · Ø/L 91 ± 0,5 mm，重量 42 ± 2 gr）",
    "subCategoryLabel": "食品、饼干与调味品罐"
  },
  "aspra-017-toples-polos-200ml": {
    "name": "Toples Polos 200 ml · PET 食品密封罐",
    "description": "食品级 PET 高密封广口罐（Toples Polos 200 ml），专为调味香料、辣椒酱、蜂蜜、曲奇饼干及坚果零食防潮保鲜设计。（尺寸 T 66 ± 1 mm · Ø/L 91 ± 0,5 mm，重量 31 ± 1 gr）",
    "subCategoryLabel": "食品、饼干与调味品罐"
  },
  "aspra-018-pet-can-flexi-350ml": {
    "name": "PET Can Flexi 350 ml · 透明 PET/PP 易拉罐",
    "description": "高透明 PET 易拉罐包装（PET Can Flexi 350 ml），可配铝制易拉密封盖，凸显冷萃饮品与零食色泽。（尺寸 T 123,5 ± 1 mm · Ø/L 72,5 ± 0,5 mm，重量 26 ± 1,5 gr）",
    "subCategoryLabel": "PET 透明易拉罐"
  },
  "aspra-019-botol-vitco-80ml": {
    "name": "Botol VITCO 80 ml · PET 饮品包装瓶",
    "description": "PT Asia Pramulia Tbk 生产的食品级 PET 包装（Botol VITCO 80 ml），适用于咖啡店、现制茶饮、果汁、乳饮及餐饮行业 (Horeca)。（尺寸 T 85,5 ± 1 mm · Ø/L 38,5 ± 0,5 mm，重量 10,5 ± 0,5 gr）",
    "subCategoryLabel": "餐饮与水饮包装 (Horeca)"
  },
  "aspra-020-botol-vitco-50ml": {
    "name": "Botol VITCO 50 ml · PET 饮品包装瓶",
    "description": "PT Asia Pramulia Tbk 生产的食品级 PET 包装（Botol VITCO 50 ml），适用于咖啡店、现制茶饮、果汁、乳饮及餐饮行业 (Horeca)。（尺寸 T 71,5 ± 1 mm · Ø/L 33,5 ± 0,5 mm，重量 10,5 ± 0,5 gr）",
    "subCategoryLabel": "餐饮与水饮包装 (Horeca)"
  },
  "aspra-021-toples-polos-800ml": {
    "name": "Toples Polos 800 ml · PET 食品密封罐",
    "description": "食品级 PET 高密封广口罐（Toples Polos 800 ml），专为调味香料、辣椒酱、蜂蜜、曲奇饼干及坚果零食防潮保鲜设计。（尺寸 T 155,5 ± 1 mm · Ø/L 90,7 ± 0,5 mm，重量 61 ± 1 gr）",
    "subCategoryLabel": "食品、饼干与调味品罐"
  },
  "aspra-022-tutup-tabur": {
    "name": "Spice Shaker Flip Cap · 塑料瓶盖/罐盖",
    "description": "精密注塑 PP 瓶盖与罐盖配件（Spice Shaker Flip Cap），密封性优异，适配各类饮料瓶及食品调味罐。（尺寸 T 18 ± 0,3 mm，重量 7,4 ± 0,5 gr）",
    "subCategoryLabel": "瓶盖、调味翻盖与罐盖配件"
  },
  "aspra-023-botol-legen-1400ml": {
    "name": "Botol Legen 1400 ml · PET 饮品包装瓶",
    "description": "PT Asia Pramulia Tbk 生产的食品级 PET 包装（Botol Legen 1400 ml），适用于咖啡店、现制茶饮、果汁、乳饮及餐饮行业 (Horeca)。（尺寸 T 319,5 ± 1,5 mm · Ø/L 84 ± 1 mm，重量 28 ± 1 gr）",
    "subCategoryLabel": "餐饮与水饮包装 (Horeca)"
  },
  "aspra-024-pet-can-75x70-aluminium": {
    "name": "PET Can 75X70 Aluminium · 透明 PET/PP 易拉罐",
    "description": "高透明 PET 易拉罐包装（PET Can 75X70 Aluminium），可配铝制易拉密封盖，凸显冷萃饮品与零食色泽。（尺寸 T 67 ± 1 mm · Ø/L 67,5 ± 0,5 mm，重量 14,5 ± 1 gr）",
    "subCategoryLabel": "PET 透明易拉罐"
  },
  "aspra-025-toples-tumbar-175ml": {
    "name": "Toples Tumbar 175 ml · PET 食品密封罐",
    "description": "食品级 PET 高密封广口罐（Toples Tumbar 175 ml），专为调味香料、辣椒酱、蜂蜜、曲奇饼干及坚果零食防潮保鲜设计。（尺寸 T 112 ± 1 mm，重量 20 ± 2 gr）",
    "subCategoryLabel": "食品、饼干与调味品罐"
  },
  "aspra-026-botol-dt-500ml": {
    "name": "Botol DT 500 ml · PET 食用油瓶",
    "description": "食品级 PET 食用油包装容器（Botol DT 500 ml），透明度高、结构稳固，适配商超零售及餐饮油品灌装。（重量 14,5 ± 0,5 gr）",
    "subCategoryLabel": "食用油包装容器"
  },
  "aspra-027-pp-can-84x75": {
    "name": "PP Can 84X75 · 透明 PET/PP 易拉罐",
    "description": "高透明 PP 易拉罐包装（PP Can 84X75），可配铝制易拉密封盖，凸显冷萃饮品与零食色泽。（尺寸 T 75 ± 1 mm · Ø/L 79 ± 0,5 mm，重量 17 ± 1 gr）",
    "subCategoryLabel": "PET 透明易拉罐"
  },
  "aspra-028-botol-batik-250ml": {
    "name": "Botol Batik 250 ml · PET 饮品包装瓶",
    "description": "PT Asia Pramulia Tbk 生产的食品级 PET 包装（Botol Batik 250 ml），适用于咖啡店、现制茶饮、果汁、乳饮及餐饮行业 (Horeca)。（尺寸 T 136 ± 1 mm · Ø/L 47,5 x 50,5 ± 0,5 mm，重量 26 ± 1 gr）",
    "subCategoryLabel": "餐饮与水饮包装 (Horeca)"
  },
  "aspra-029-pet-can-gelas-350ml": {
    "name": "PET Can Gelas 350 ml · 透明 PET/PP 易拉罐",
    "description": "高透明 PET 易拉罐包装（PET Can Gelas 350 ml），可配铝制易拉密封盖，凸显冷萃饮品与零食色泽。（尺寸 T 91 ± 1 mm · Ø/L 85,5 ± 0,05 mm，重量 24 ± 2 gr）",
    "subCategoryLabel": "PET 透明易拉罐"
  },
  "aspra-030-tutup-long-neck": {
    "name": "Long Neck Bottle Cap · 塑料瓶盖/罐盖",
    "description": "精密注塑 HDPE 瓶盖与罐盖配件（Long Neck Bottle Cap），密封性优异，适配各类饮料瓶及食品调味罐。（尺寸 T 16,5 ± 0,2 mm，重量 1,8 ± 0,2 gr）",
    "subCategoryLabel": "瓶盖、调味翻盖与罐盖配件"
  },
  "aspra-031-tutup-fliptop-polos": {
    "name": "Plain Fliptop Cap · 塑料瓶盖/罐盖",
    "description": "精密注塑 LDPE 瓶盖与罐盖配件（Plain Fliptop Cap），密封性优异，适配各类饮料瓶及食品调味罐。（尺寸 T 20,5 ± 0,2 mm，重量 5,5 ± 0,3 gr）",
    "subCategoryLabel": "瓶盖、调味翻盖与罐盖配件"
  },
  "aspra-032-tutup-petlin": {
    "name": "Petlin Screw Cap · 塑料瓶盖/罐盖",
    "description": "精密注塑 LDPE 瓶盖与罐盖配件（Petlin Screw Cap），密封性优异，适配各类饮料瓶及食品调味罐。（尺寸 T 13 ± 0,3 mm，重量 2,7 ± 0,3 gr）",
    "subCategoryLabel": "瓶盖、调味翻盖与罐盖配件"
  },
  "aspra-033-tutup-pull-up-ab-polos": {
    "name": "Plain AB Pull-Up Cap · 塑料瓶盖/罐盖",
    "description": "精密注塑 LDPE / HDPE 瓶盖与罐盖配件（Plain AB Pull-Up Cap），密封性优异，适配各类饮料瓶及食品调味罐。（尺寸 T 20,2 ± 0,3 mm，重量 4,5 ± 0,5 gr）",
    "subCategoryLabel": "瓶盖、调味翻盖与罐盖配件"
  },
  "aspra-034-tutup-short-neck": {
    "name": "Short Neck Bottle Cap · 塑料瓶盖/罐盖",
    "description": "精密注塑 HDPE 瓶盖与罐盖配件（Short Neck Bottle Cap），密封性优异，适配各类饮料瓶及食品调味罐。（尺寸 T 11,3 ± 0,2 mm，重量 1,3 ± 0,2 gr）",
    "subCategoryLabel": "瓶盖、调味翻盖与罐盖配件"
  },
  "aspra-035-tutup-langgeng-pet": {
    "name": "Langgeng Clear PET Jar Lid · 塑料瓶盖/罐盖",
    "description": "精密注塑 PET 瓶盖与罐盖配件（Langgeng Clear PET Jar Lid），密封性优异，适配各类饮料瓶及食品调味罐。（重量 17 ± 1 gr）",
    "subCategoryLabel": "瓶盖、调味翻盖与罐盖配件"
  },
  "aspra-036-tutup-langgeng": {
    "name": "Langgeng PP Jar Lid · 塑料瓶盖/罐盖",
    "description": "精密注塑 PP 瓶盖与罐盖配件（Langgeng PP Jar Lid），密封性优异，适配各类饮料瓶及食品调味罐。（尺寸 T 16,2 ± 0,3 mm，重量 12,5 ± 1 gr）",
    "subCategoryLabel": "瓶盖、调味翻盖与罐盖配件"
  },
  "aspra-037-tutup-toples-langgeng-nat-pet": {
    "name": "Langgeng Natural PET Jar Lid · 塑料瓶盖/罐盖",
    "description": "精密注塑 PET 瓶盖与罐盖配件（Langgeng Natural PET Jar Lid），密封性优异，适配各类饮料瓶及食品调味罐。（尺寸 T 17,5 ± 0,3 mm，重量 17 ± 1 gr）",
    "subCategoryLabel": "瓶盖、调味翻盖与罐盖配件"
  },
  "aspra-038-tutup-centel": {
    "name": "Handle Carry Jar Lid (Tutup Centel) · 塑料瓶盖/罐盖",
    "description": "精密注塑 PP 瓶盖与罐盖配件（Handle Carry Jar Lid (Tutup Centel)），密封性优异，适配各类饮料瓶及食品调味罐。（尺寸 T 27,5 ± 0,5 mm，重量 13,5 ± 1 gr）",
    "subCategoryLabel": "瓶盖、调味翻盖与罐盖配件"
  },
  "aspra-039-toples-jinten-200ml": {
    "name": "Toples Jinten 200 ml · PET 食品密封罐",
    "description": "食品级 PET 高密封广口罐（Toples Jinten 200 ml），专为调味香料、辣椒酱、蜂蜜、曲奇饼干及坚果零食防潮保鲜设计。（尺寸 T 85 ± 1 mm · Ø/L 79,2 ± 54,5 mm，重量 20 ± 2 gr）",
    "subCategoryLabel": "食品、饼干与调味品罐"
  },
  "aspra-040-botol-minyak-5ltr-square": {
    "name": "Botol Minyak 5 Liter Square · PET 食用油瓶",
    "description": "食品级 PET 食用油包装容器（Botol Minyak 5 Liter Square），透明度高、结构稳固，适配商超零售及餐饮油品灌装。（尺寸 T 323 ± 1,5 mm · Ø/L 125 X 181 ± 0,5 mm，重量 120 ± 4 gr）",
    "subCategoryLabel": "食用油包装容器"
  },
  "aspra-041-toples-karakter-puppy": {
    "name": "Toples Karakter A · PET 食品密封罐",
    "description": "食品级 PET 高密封广口罐（Toples Karakter A），专为调味香料、辣椒酱、蜂蜜、曲奇饼干及坚果零食防潮保鲜设计。（尺寸 T 116,1 ± 1 mm · Ø/L 117,6 ± 0,5 mm，重量 43 ± 2 gr）",
    "subCategoryLabel": "食品、饼干与调味品罐"
  },
  "aspra-042-toples-kitten": {
    "name": "Toples Karakter C · PET 食品密封罐",
    "description": "食品级 PET 高密封广口罐（Toples Karakter C），专为调味香料、辣椒酱、蜂蜜、曲奇饼干及坚果零食防潮保鲜设计。（尺寸 T 166,1 ± 1 mm · Ø/L 117,6 ± 0,5 mm，重量 43 ± 2 gr）",
    "subCategoryLabel": "食品、饼干与调味品罐"
  },
  "aspra-043-toples-polos-300-gr": {
    "name": "Toples Polos 300 ml · PET 食品密封罐",
    "description": "食品级 PET 高密封广口罐（Toples Polos 300 ml），专为调味香料、辣椒酱、蜂蜜、曲奇饼干及坚果零食防潮保鲜设计。（尺寸 T 71,5 ± 1 mm · Ø/L 92,5 ± 0,5 mm，重量 43 ± 2 gr）",
    "subCategoryLabel": "食品、饼干与调味品罐"
  },
  "aspra-044-botol-ciu-250-ml": {
    "name": "Botol CU 250 ml · PET 饮品包装瓶",
    "description": "PT Asia Pramulia Tbk 生产的食品级 PET 包装（Botol CU 250 ml），适用于咖啡店、现制茶饮、果汁、乳饮及餐饮行业 (Horeca)。（尺寸 T 135 ± 1 mm · Ø/L 42,8 x 74 ± 0,5 mm，重量 28 ± 1 gr）",
    "subCategoryLabel": "餐饮与水饮包装 (Horeca)"
  },
  "aspra-045-pet-can-pop-350-ml": {
    "name": "PET Can Pop 350 ml · 透明 PET/PP 易拉罐",
    "description": "高透明 PET 易拉罐包装（PET Can Pop 350 ml），可配铝制易拉密封盖，凸显冷萃饮品与零食色泽。（尺寸 T 170,5 ± 1 mm · Ø/L 55,5 ± 0,5 mm，重量 25 ± 1,5 gr）",
    "subCategoryLabel": "PET 透明易拉罐"
  },
  "aspra-046-pet-can-pop-250-ml": {
    "name": "PET Can Pop 250 ml · 透明 PET/PP 易拉罐",
    "description": "高透明 PET 易拉罐包装（PET Can Pop 250 ml），可配铝制易拉密封盖，凸显冷萃饮品与零食色泽。（尺寸 T 126 ± 1 mm · Ø/L 55,5 ± 0,5 mm，重量 26 ± 1,5 gr）",
    "subCategoryLabel": "PET 透明易拉罐"
  },
  "aspra-047-botol-spray-250ml": {
    "name": "Botol Spray 250 ml · 个护/医药包装瓶",
    "description": "洁净级 PET 个人护理与医药包装（Botol Spray 250 ml），适用于乳液、喷雾、营养胶囊、片剂及护肤霜包装。（尺寸 T 154 ± 1 mm · Ø/L 50 ± 0,5 mm，重量 24 ± 0,5 gr）",
    "subCategoryLabel": "个护、美妆与医药包装"
  },
  "aspra-048-botol-body-lotion-250ml": {
    "name": "Botol Body Lotion 250 ml · 个护/医药包装瓶",
    "description": "洁净级 PET 个人护理与医药包装（Botol Body Lotion 250 ml），适用于乳液、喷雾、营养胶囊、片剂及护肤霜包装。（尺寸 T 166 ± 1 mm · Ø/L 50 ± 0,5 mm，重量 24 ± 0,5 gr）",
    "subCategoryLabel": "个护、美妆与医药包装"
  },
  "aspra-049-petcan-hut-330ml": {
    "name": "PET Can HUT 350 ml · 透明 PET/PP 易拉罐",
    "description": "高透明 PET 易拉罐包装（PET Can HUT 350 ml），可配铝制易拉密封盖，凸显冷萃饮品与零食色泽。（尺寸 T 132 ± 1 mm · Ø/L 63 ± 0,5 mm，重量 27,5 ± 1,5 gr）",
    "subCategoryLabel": "PET 透明易拉罐"
  },
  "aspra-050-petcan-hut-180ml": {
    "name": "PET Can HUT 180 ml · 透明 PET/PP 易拉罐",
    "description": "高透明 PET 易拉罐包装（PET Can HUT 180 ml），可配铝制易拉密封盖，凸显冷萃饮品与零食色泽。（尺寸 T 77 ± 1 mm · Ø/L 63 ± 0,5 mm，重量 27 ± 1,5 gr）",
    "subCategoryLabel": "PET 透明易拉罐"
  },
  "aspra-051-botol-kecap-620ml": {
    "name": "Botol Kecap 620 ml · PET 饮品包装瓶",
    "description": "PT Asia Pramulia Tbk 生产的食品级 PET 包装（Botol Kecap 620 ml），适用于咖啡店、现制茶饮、果汁、乳饮及餐饮行业 (Horeca)。（尺寸 T 268,6 ± 1,5 mm · Ø/L 69 ± 0,5 mm，重量 28 ± 1 gr）",
    "subCategoryLabel": "餐饮与水饮包装 (Horeca)"
  },
  "aspra-052-botol-kecap-330-ml": {
    "name": "Botol Kecap 330 ml · PET 饮品包装瓶",
    "description": "PT Asia Pramulia Tbk 生产的食品级 PET 包装（Botol Kecap 330 ml），适用于咖啡店、现制茶饮、果汁、乳饮及餐饮行业 (Horeca)。（尺寸 T 204,5 ± 1 mm · Ø/L 55,5 ± 0,5 mm，重量 14,5 ± 0,5 gr）",
    "subCategoryLabel": "餐饮与水饮包装 (Horeca)"
  },
  "aspra-053-botol-sirup-1ltr": {
    "name": "Botol Sirup 1 Liter · PET 饮品包装瓶",
    "description": "PT Asia Pramulia Tbk 生产的食品级 PET 包装（Botol Sirup 1 Liter），适用于咖啡店、现制茶饮、果汁、乳饮及餐饮行业 (Horeca)。（尺寸 T 291,5 ± 1 mm · Ø/L 86,5 ± 0,5 mm，重量 42 ± 1 gr）",
    "subCategoryLabel": "餐饮与水饮包装 (Horeca)"
  },
  "aspra-054-botol-kimia-5ltr": {
    "name": "HDPE Chemical Bottle 5 L · 化工/润滑油 HDPE 包装",
    "description": "加厚耐化学腐蚀 HDPE 工业容器（HDPE Chemical Bottle 5 L），适用于洗涤剂、农化液肥、化工试剂及润滑油灌装。",
    "subCategoryLabel": "化工、农化与润滑油包装"
  },
  "aspra-055-botol-pupuk": {
    "name": "HDPE Fertilizer Bottle · 化工/润滑油 HDPE 包装",
    "description": "加厚耐化学腐蚀 HDPE 工业容器（HDPE Fertilizer Bottle），适用于洗涤剂、农化液肥、化工试剂及润滑油灌装。",
    "subCategoryLabel": "化工、农化与润滑油包装"
  },
  "aspra-056-botol-deterjen-1ltr": {
    "name": "HDPE Detergent Bottle 1 L · 化工/润滑油 HDPE 包装",
    "description": "加厚耐化学腐蚀 HDPE 工业容器（HDPE Detergent Bottle 1 L），适用于洗涤剂、农化液肥、化工试剂及润滑油灌装。",
    "subCategoryLabel": "化工、农化与润滑油包装"
  },
  "aspra-057-botol-kimia-1ltr": {
    "name": "HDPE Chemical Bottle 1 L · 化工/润滑油 HDPE 包装",
    "description": "加厚耐化学腐蚀 HDPE 工业容器（HDPE Chemical Bottle 1 L），适用于洗涤剂、农化液肥、化工试剂及润滑油灌装。",
    "subCategoryLabel": "化工、农化与润滑油包装"
  },
  "aspra-058-jerrycan-lubricant-5ltr": {
    "name": "HDPE Lubricant Jerrycan 5 L · 化工/润滑油 HDPE 包装",
    "description": "加厚耐化学腐蚀 HDPE 工业容器（HDPE Lubricant Jerrycan 5 L），适用于洗涤剂、农化液肥、化工试剂及润滑油灌装。",
    "subCategoryLabel": "化工、农化与润滑油包装"
  },
  "aspra-059-jerrycan-1ltr-panjang": {
    "name": "Tall HDPE Jerrycan 1 L · 化工/润滑油 HDPE 包装",
    "description": "加厚耐化学腐蚀 HDPE 工业容器（Tall HDPE Jerrycan 1 L），适用于洗涤剂、农化液肥、化工试剂及润滑油灌装。",
    "subCategoryLabel": "化工、农化与润滑油包装"
  },
  "aspra-060-jerrycan-1ltr": {
    "name": "HDPE Jerrycan 1 L · 化工/润滑油 HDPE 包装",
    "description": "加厚耐化学腐蚀 HDPE 工业容器（HDPE Jerrycan 1 L），适用于洗涤剂、农化液肥、化工试剂及润滑油灌装。",
    "subCategoryLabel": "化工、农化与润滑油包装"
  },
  "aspra-061-jerrycan-500ml": {
    "name": "HDPE Jerrycan 500 ml · 化工/润滑油 HDPE 包装",
    "description": "加厚耐化学腐蚀 HDPE 工业容器（HDPE Jerrycan 500 ml），适用于洗涤剂、农化液肥、化工试剂及润滑油灌装。",
    "subCategoryLabel": "化工、农化与润滑油包装"
  },
  "aspra-062-jerrycan-4ltr": {
    "name": "Jerrycan 4 Liter · 化工/润滑油 HDPE 包装",
    "description": "加厚耐化学腐蚀 HDPE 工业容器（Jerrycan 4 Liter），适用于洗涤剂、农化液肥、化工试剂及润滑油灌装。",
    "subCategoryLabel": "化工、农化与润滑油包装"
  },
  "aspra-063-botol-hs-250ml": {
    "name": "Botol HS 275 ml · 个护/医药包装瓶",
    "description": "洁净级 PET 个人护理与医药包装（Botol HS 275 ml），适用于乳液、喷雾、营养胶囊、片剂及护肤霜包装。（尺寸 T 177 ± 1 mm · Ø/L 75,5 ± 0,5 mm，重量 24 ± 0,5 gr）",
    "subCategoryLabel": "个护、美妆与医药包装"
  },
  "aspra-064-jerrycan-16-5-ltr": {
    "name": "Jerrycan 16,5 Liter · 化工/润滑油 HDPE 包装",
    "description": "加厚耐化学腐蚀 HDPE 工业容器（Jerrycan 16,5 Liter），适用于洗涤剂、农化液肥、化工试剂及润滑油灌装。",
    "subCategoryLabel": "化工、农化与润滑油包装"
  },
  "aspra-065-jerrycan-20ltr-2": {
    "name": "HDPE Jerrycan 20 Liter (Natural White) · 化工/润滑油 HDPE 包装",
    "description": "加厚耐化学腐蚀 HDPE 工业容器（HDPE Jerrycan 20 Liter (Natural White)），适用于洗涤剂、农化液肥、化工试剂及润滑油灌装。",
    "subCategoryLabel": "化工、农化与润滑油包装"
  },
  "aspra-066-jerrycan-30ltr": {
    "name": "Jerrycan 30 Liter · 化工/润滑油 HDPE 包装",
    "description": "加厚耐化学腐蚀 HDPE 工业容器（Jerrycan 30 Liter），适用于洗涤剂、农化液肥、化工试剂及润滑油灌装。",
    "subCategoryLabel": "化工、农化与润滑油包装"
  },
  "aspra-067-jerrycan-27ltr": {
    "name": "Jerrycan 27 Liter · 化工/润滑油 HDPE 包装",
    "description": "加厚耐化学腐蚀 HDPE 工业容器（Jerrycan 27 Liter），适用于洗涤剂、农化液肥、化工试剂及润滑油灌装。",
    "subCategoryLabel": "化工、农化与润滑油包装"
  },
  "aspra-068-jerrycan-20ltr": {
    "name": "HDPE Jerrycan 20 Liter (Chemical Blue) · 化工/润滑油 HDPE 包装",
    "description": "加厚耐化学腐蚀 HDPE 工业容器（HDPE Jerrycan 20 Liter (Chemical Blue)），适用于洗涤剂、农化液肥、化工试剂及润滑油灌装。",
    "subCategoryLabel": "化工、农化与润滑油包装"
  },
  "aspra-069-jerrycan-5l": {
    "name": "Jerrycan 5 Liter · 化工/润滑油 HDPE 包装",
    "description": "加厚耐化学腐蚀 HDPE 工业容器（Jerrycan 5 Liter），适用于洗涤剂、农化液肥、化工试剂及润滑油灌装。",
    "subCategoryLabel": "化工、农化与润滑油包装"
  },
  "aspra-070-pot-lulur": {
    "name": "Pot Lulur · 个护/医药包装瓶",
    "description": "洁净级 PP 个人护理与医药包装（Pot Lulur），适用于乳液、喷雾、营养胶囊、片剂及护肤霜包装。（尺寸 T 27,7 ± 0,2 mm · Ø/L 84 ± 0,2 mm (Ø snap)，重量 12 ± 1 gr）",
    "subCategoryLabel": "个护、美妆与医药包装"
  },
  "aspra-071-pet-can-pop-600-ml": {
    "name": "PET Can Pop 600 ml · 透明 PET/PP 易拉罐",
    "description": "高透明 PET 易拉罐包装（PET Can Pop 600 ml），可配铝制易拉密封盖，凸显冷萃饮品与零食色泽。（尺寸 T 168 ± 1 mm · Ø/L 75 ± 0,5 mm，重量 36 ± 2 gr）",
    "subCategoryLabel": "PET 透明易拉罐"
  },
  "aspra-072-botol-kopi-1-liter": {
    "name": "Botol Kopi 1 Liter · PET 饮品包装瓶",
    "description": "PT Asia Pramulia Tbk 生产的食品级 PET 包装（Botol Kopi 1 Liter），适用于咖啡店、现制茶饮、果汁、乳饮及餐饮行业 (Horeca)。（尺寸 T 230 ± 1 mm · Ø/L 83,5 ± 0,5 mm，重量 45 ± 1 gr）",
    "subCategoryLabel": "餐饮与水饮包装 (Horeca)"
  },
  "aspra-073-botol-ayu-1-liter": {
    "name": "Botol Ayu 1 Liter · PET 饮品包装瓶",
    "description": "PT Asia Pramulia Tbk 生产的食品级 PET 包装（Botol Ayu 1 Liter），适用于咖啡店、现制茶饮、果汁、乳饮及餐饮行业 (Horeca)。（尺寸 T 253 ± 1 mm · Ø/L 83,5 ± 0,5 mm，重量 45 ± 1,5 gr）",
    "subCategoryLabel": "餐饮与水饮包装 (Horeca)"
  },
  "aspra-074-botol-anggun-350-ml": {
    "name": "Botol Anggun 350 ml · PET 饮品包装瓶",
    "description": "PT Asia Pramulia Tbk 生产的食品级 PET 包装（Botol Anggun 350 ml），适用于咖啡店、现制茶饮、果汁、乳饮及餐饮行业 (Horeca)。（尺寸 T 148 ± 1 mm · Ø/L 66 ± 0,5 mm，重量 25 ± 1,5 gr）",
    "subCategoryLabel": "餐饮与水饮包装 (Horeca)"
  },
  "aspra-075-botol-kapsul-140ml-coklat-pet": {
    "name": "Botol Kapsul 140 ml Coklat PET · 个护/医药包装瓶",
    "description": "洁净级 PET 个人护理与医药包装（Botol Kapsul 140 ml Coklat PET），适用于乳液、喷雾、营养胶囊、片剂及护肤霜包装。（尺寸 T 85 ± 1 mm · Ø/L 55 ± 0,5 mm，重量 19 ± 1 gr）",
    "subCategoryLabel": "个护、美妆与医药包装"
  },
  "aspra-076-botol-kapsul-140ml-pet": {
    "name": "Botol Kapsul 140 ml PSS PET · 个护/医药包装瓶",
    "description": "洁净级 PET 个人护理与医药包装（Botol Kapsul 140 ml PSS PET），适用于乳液、喷雾、营养胶囊、片剂及护肤霜包装。（尺寸 T 85 ± 1 mm · Ø/L 55 ± 0,5 mm，重量 19 ± 1 gr）",
    "subCategoryLabel": "个护、美妆与医药包装"
  },
  "aspra-077-botol-vitamin-280ml-pet": {
    "name": "Botol Vitamin 1000 PET · 个护/医药包装瓶",
    "description": "洁净级 PET 个人护理与医药包装（Botol Vitamin 1000 PET），适用于乳液、喷雾、营养胶囊、片剂及护肤霜包装。（尺寸 T 115 ± 1 mm · Ø/L 65 ± 0,5 mm，重量 27 ± 1 gr）",
    "subCategoryLabel": "个护、美妆与医药包装"
  },
  "aspra-078-botol-safe-5-ltr": {
    "name": "Botol Safe 5 Liter · PET 食用油瓶",
    "description": "食品级 PET 食用油包装容器（Botol Safe 5 Liter），透明度高、结构稳固，适配商超零售及餐饮油品灌装。（尺寸 T 327 ± 1 mm · Ø/L 139 X 157 ± 0,5 mm，重量 120 ± 4 gr）",
    "subCategoryLabel": "食用油包装容器"
  },
  "aspra-079-jar-sealing-machine-portable": {
    "name": "全自动/半自动封罐机 (Jar Sealing Machine Portable Automatic/semi-automatic)",
    "description": "PT Asia Pramulia Tbk 供应的工业级包装配套产品与设备（Jar Sealing Machine Portable Automatic/semi-automatic）。（尺寸 T 50-300 mm(customized if over 200 mm) · Ø/L 400 (L) *600 (W) *700 mm，重量 67 kg）",
    "subCategoryLabel": "其他配件、蛋托与封罐机械"
  },
  "aspra-080-jar-sealing-machine-portable-putar-a": {
    "name": "全自动/半自动封罐机 (Jar Sealing Machine Portable – White Non-rotating Can)",
    "description": "PT Asia Pramulia Tbk 供应的工业级包装配套产品与设备（Jar Sealing Machine Portable – White Non-rotating Can）。（尺寸 Ø/L 320 * 470 * 710 mm，重量 about 50 kg）",
    "subCategoryLabel": "其他配件、蛋托与封罐机械"
  },
  "aspra-081-tutup-bumbu": {
    "name": "Plain Spice Jar Screw Cap · 塑料瓶盖/罐盖",
    "description": "精密注塑 PP 瓶盖与罐盖配件（Plain Spice Jar Screw Cap），密封性优异，适配各类饮料瓶及食品调味罐。（尺寸 T 14 ± 0,2 mm，重量 4,5 ± 0,5 gr）",
    "subCategoryLabel": "瓶盖、调味翻盖与罐盖配件"
  },
  "aspra-082-botol-coklat-250ml-nat-pet": {
    "name": "Botol Coklat 250 ml · PET 饮品包装瓶",
    "description": "PT Asia Pramulia Tbk 生产的食品级 PET 包装（Botol Coklat 250 ml），适用于咖啡店、现制茶饮、果汁、乳饮及餐饮行业 (Horeca)。（尺寸 T 153,5 ± 1 mm · Ø/L 52 ± 0,5 mm，重量 27 ± 1 gr）",
    "subCategoryLabel": "餐饮与水饮包装 (Horeca)"
  },
  "aspra-083-toples-udang-300-ml": {
    "name": "Toples Udang 300 ml · PET 食品密封罐",
    "description": "食品级 PET 高密封广口罐（Toples Udang 300 ml），专为调味香料、辣椒酱、蜂蜜、曲奇饼干及坚果零食防潮保鲜设计。（尺寸 T 108 ± 1 mm · Ø/L 66 ± 0,5 mm，重量 21 ± 1 gr）",
    "subCategoryLabel": "食品、饼干与调味品罐"
  },
  "aspra-084-toples-polos-1200-ml": {
    "name": "Toples Polos 1200 ml · PET 食品密封罐",
    "description": "食品级 PET 高密封广口罐（Toples Polos 1200 ml），专为调味香料、辣椒酱、蜂蜜、曲奇饼干及坚果零食防潮保鲜设计。（尺寸 T 217 ± 1 mm · Ø/L 91,5 ± 0,5 mm，重量 61 ± 1 gr）",
    "subCategoryLabel": "食品、饼干与调味品罐"
  },
  "aspra-085-botol-cabe-200-ml": {
    "name": "Botol Cabe 200 ml · PET 饮品包装瓶",
    "description": "PT Asia Pramulia Tbk 生产的食品级 PET 包装（Botol Cabe 200 ml），适用于咖啡店、现制茶饮、果汁、乳饮及餐饮行业 (Horeca)。（尺寸 T 122 ± 1 mm · Ø/L 53 ± 0,5 mm，重量 14,5 ± 0,5 gr）",
    "subCategoryLabel": "餐饮与水饮包装 (Horeca)"
  },
  "aspra-086-thinwall-750ml": {
    "name": "食品级 PP 薄壁一次性餐盒 (750 ml)",
    "description": "PT Asia Pramulia Tbk 供应的工业级包装配套产品与设备（Thinwall 750 ml）。（尺寸 T 57 ± 1 MM · Ø/L 92 X 147 ± 0,5 MM，重量 19 ± 1 GR）",
    "subCategoryLabel": "其他配件、蛋托与封罐机械"
  },
  "aspra-087-pet-can-84-x-110-aluminium-2": {
    "name": "PET Can 84X120 Aluminium · 透明 PET/PP 易拉罐",
    "description": "高透明 PET 易拉罐包装（PET Can 84X120 Aluminium），可配铝制易拉密封盖，凸显冷萃饮品与零食色泽。（尺寸 T 118 ± 1 mm · Ø/L 84,5 ± 0,5 mm，重量 40 ± 3 gr）",
    "subCategoryLabel": "PET 透明易拉罐"
  },
  "aspra-088-pet-can-84-x-110-aluminium": {
    "name": "PET Can 84X110 Aluminium · 透明 PET/PP 易拉罐",
    "description": "高透明 PET 易拉罐包装（PET Can 84X110 Aluminium），可配铝制易拉密封盖，凸显冷萃饮品与零食色泽。（尺寸 T 108 ± 1 mm · Ø/L 84,5 ± 0,5 mm，重量 40 ± 3 gr）",
    "subCategoryLabel": "PET 透明易拉罐"
  },
  "aspra-089-botol-saos-620-ml-pull-up": {
    "name": "Botol Saus 620 ml Pull Up · PET 饮品包装瓶",
    "description": "PT Asia Pramulia Tbk 生产的食品级 PET 包装（Botol Saus 620 ml Pull Up），适用于咖啡店、现制茶饮、果汁、乳饮及餐饮行业 (Horeca)。（尺寸 T 267,5 ± 1 mm · Ø/L 65 ± 0,5 mm，重量 33 ± 1 gr）",
    "subCategoryLabel": "餐饮与水饮包装 (Horeca)"
  },
  "aspra-090-botol-saos-620-ml-petlin": {
    "name": "Botol Saus 620 ml PETLIN · PET 饮品包装瓶",
    "description": "PT Asia Pramulia Tbk 生产的食品级 PET 包装（Botol Saus 620 ml PETLIN），适用于咖啡店、现制茶饮、果汁、乳饮及餐饮行业 (Horeca)。（尺寸 T 271 ± 1 mm · Ø/L 65 ± 0,5 mm，重量 34 ± 1 gr）",
    "subCategoryLabel": "餐饮与水饮包装 (Horeca)"
  },
  "aspra-091-botol-saos-620-ml-fliptop": {
    "name": "Botol Saus 620 ml Fliptop · PET 饮品包装瓶",
    "description": "PT Asia Pramulia Tbk 生产的食品级 PET 包装（Botol Saus 620 ml Fliptop），适用于咖啡店、现制茶饮、果汁、乳饮及餐饮行业 (Horeca)。（尺寸 T 267,5 ± 1 mm · Ø/L 65 ± 0,5 mm，重量 33 ± 1 gr）",
    "subCategoryLabel": "餐饮与水饮包装 (Horeca)"
  },
  "aspra-092-toples-udang-300-ml-sumpel": {
    "name": "Toples Udang 300 ml + Sumpel · PET 食品密封罐",
    "description": "食品级 PET 高密封广口罐（Toples Udang 300 ml + Sumpel），专为调味香料、辣椒酱、蜂蜜、曲奇饼干及坚果零食防潮保鲜设计。（尺寸 T 108 ± 1 mm · Ø/L 66 ± 0,5 mm，重量 21 ± 1 gr）",
    "subCategoryLabel": "食品、饼干与调味品罐"
  },
  "aspra-093-toples-bumbu-200-ml-sumpel": {
    "name": "Toples Bumbu 200 ml + Sumpel · PET 食品密封罐",
    "description": "食品级 PET 高密封广口罐（Toples Bumbu 200 ml + Sumpel），专为调味香料、辣椒酱、蜂蜜、曲奇饼干及坚果零食防潮保鲜设计。（尺寸 T 110,5 ± 0,5 mm · Ø/L 53,5 ± 0,3 mm，重量 21 ± 1 gr）",
    "subCategoryLabel": "食品、饼干与调味品罐"
  },
  "aspra-094-toples-lada-150-ml-sumpel": {
    "name": "Toples Lada 150 ml + Sumpel · PET 食品密封罐",
    "description": "食品级 PET 高密封广口罐（Toples Lada 150 ml + Sumpel），专为调味香料、辣椒酱、蜂蜜、曲奇饼干及坚果零食防潮保鲜设计。（尺寸 T 95 ± 1 mm · Ø/L 54 ± 0,5 mm，重量 21 ± 1 gr）",
    "subCategoryLabel": "食品、饼干与调味品罐"
  },
  "aspra-095-toples-madu-175-ml-sumpel": {
    "name": "Toples Madu 175 ml + Sumpel · PET 食品密封罐",
    "description": "食品级 PET 高密封广口罐（Toples Madu 175 ml + Sumpel），专为调味香料、辣椒酱、蜂蜜、曲奇饼干及坚果零食防潮保鲜设计。（尺寸 T 78,5 ± 0,5 mm · Ø/L 71 ± 0,5 mm，重量 21 ± 1 gr）",
    "subCategoryLabel": "食品、饼干与调味品罐"
  },
  "aspra-096-toples-pala-100-ml-sumpel": {
    "name": "Toples Pala 100 ml + Sumpel · PET 食品密封罐",
    "description": "食品级 PET 高密封广口罐（Toples Pala 100 ml + Sumpel），专为调味香料、辣椒酱、蜂蜜、曲奇饼干及坚果零食防潮保鲜设计。（尺寸 T 70 ± 1 mm · Ø/L 53 ± 0,5 mm，重量 21 ± 1 gr）",
    "subCategoryLabel": "食品、饼干与调味品罐"
  },
  "aspra-097-egg-tray-kecil": {
    "name": "工业级耐用塑料鸡蛋托 (Small Plastic Egg Tray)",
    "description": "PT Asia Pramulia Tbk 供应的工业级包装配套产品与设备（Small Plastic Egg Tray）。（尺寸 T 58,5 ± 0,5 MM · Ø/L 295 ± 1 MM X 291 ± 0,5 MM，重量 165 ± 2 GR）",
    "subCategoryLabel": "其他配件、蛋托与封罐机械"
  },
  "aspra-098-jar-sealing-machine": {
    "name": "全自动/半自动封罐机 (Jar Sealing Machine)",
    "description": "PT Asia Pramulia Tbk 供应的工业级包装配套产品与设备（Jar Sealing Machine）。（尺寸 T 50-180 mm (300 mm) · Ø/L 680 x 380 x 1280 mm，重量 125 kg）",
    "subCategoryLabel": "其他配件、蛋托与封罐机械"
  },
  "aspra-099-botol-bowling-350ml": {
    "name": "Botol Bowling 350 ml · PET 饮品包装瓶",
    "description": "PT Asia Pramulia Tbk 生产的食品级 PET 包装（Botol Bowling 350 ml），适用于咖啡店、现制茶饮、果汁、乳饮及餐饮行业 (Horeca)。（尺寸 T 188 ± 1 mm · Ø/L 64,7 ± 0,5 mm，重量 25 ± 1,5 gr）",
    "subCategoryLabel": "餐饮与水饮包装 (Horeca)"
  },
  "aspra-100-toples-bulat-500-gr": {
    "name": "Toples Bulat 500 gr · PET 食品密封罐",
    "description": "食品级 PET 高密封广口罐（Toples Bulat 500 gr），专为调味香料、辣椒酱、蜂蜜、曲奇饼干及坚果零食防潮保鲜设计。（尺寸 T 91 ± 1 mm · Ø/L 105,5 ± 0,5 mm，重量 43 ± 2 gr）",
    "subCategoryLabel": "食品、饼干与调味品罐"
  },
  "aspra-101-botol-bintang-900-ml": {
    "name": "Botol Bintang 900 ml · PET 食用油瓶",
    "description": "食品级 PET 食用油包装容器（Botol Bintang 900 ml），透明度高、结构稳固，适配商超零售及餐饮油品灌装。（尺寸 T 256,4 ± 1 mm · Ø/L 69,4 ± 1 mm，重量 28 ± 1 gr）",
    "subCategoryLabel": "食用油包装容器"
  },
  "aspra-102-botol-dt-800-ml": {
    "name": "Botol DT 800 ml · PET 食用油瓶",
    "description": "食品级 PET 食用油包装容器（Botol DT 800 ml），透明度高、结构稳固，适配商超零售及餐饮油品灌装。（尺寸 T 263 ± 1 mm · Ø/L 79,5 ± 0,5 mm，重量 28 ± 1 gr）",
    "subCategoryLabel": "食用油包装容器"
  },
  "aspra-103-botol-jeruk-620-ml": {
    "name": "Botol Jeruk 620 ml · PET 食用油瓶",
    "description": "食品级 PET 食用油包装容器（Botol Jeruk 620 ml），透明度高、结构稳固，适配商超零售及餐饮油品灌装。（尺寸 T 248 ± 1 mm · Ø/L 65,5 ± 0,5 mm，重量 28 ± 1 gr）",
    "subCategoryLabel": "食用油包装容器"
  },
  "aspra-104-toples-polos-500-ml": {
    "name": "Toples Polos 500 ml · PET 食品密封罐",
    "description": "食品级 PET 高密封广口罐（Toples Polos 500 ml），专为调味香料、辣椒酱、蜂蜜、曲奇饼干及坚果零食防潮保鲜设计。（尺寸 T 111 ± 1 mm · Ø/L 86,5 ± 0,5 mm，重量 43 ± 2 gr）",
    "subCategoryLabel": "食品、饼干与调味品罐"
  },
  "aspra-105-botol-dt-400-ml": {
    "name": "Botol DT 400 ml · PET 食用油瓶",
    "description": "食品级 PET 食用油包装容器（Botol DT 400 ml），透明度高、结构稳固，适配商超零售及餐饮油品灌装。（尺寸 T 204 ± 1 mm · Ø/L 55 ± 0,5 mm，重量 14,5 ± 0,5 gr）",
    "subCategoryLabel": "食用油包装容器"
  },
  "aspra-106-botol-square-250-ml-petlin": {
    "name": "Botol Square 250 ml PETLIN · PET 食用油瓶",
    "description": "食品级 PET 食用油包装容器（Botol Square 250 ml PETLIN），透明度高、结构稳固，适配商超零售及餐饮油品灌装。（尺寸 T 185 ± 1 mm · Ø/L 44,5 x 44,5 ± 0,5 mm，重量 15 ± 1 gr）",
    "subCategoryLabel": "食用油包装容器"
  },
  "aspra-107-botol-minyak-485-ml-petlin": {
    "name": "Botol Minyak 485 ml PETLIN · PET 食用油瓶",
    "description": "食品级 PET 食用油包装容器（Botol Minyak 485 ml PETLIN），透明度高、结构稳固，适配商超零售及餐饮油品灌装。（尺寸 T 201 ± 1 mm · Ø/L 65,5 ± 0,5 mm，重量 21 ± 0,5 gr）",
    "subCategoryLabel": "食用油包装容器"
  },
  "aspra-108-botol-dt-860-ml": {
    "name": "Botol DT 860 ml · PET 食用油瓶",
    "description": "食品级 PET 食用油包装容器（Botol DT 860 ml），透明度高、结构稳固，适配商超零售及餐饮油品灌装。（尺寸 T 263,5 ± 1 mm · Ø/L 78,5 ± 0,5 mm，重量 28 ± 1 gr）",
    "subCategoryLabel": "食用油包装容器"
  },
  "aspra-109-botol-saos-620-ml-ulir": {
    "name": "Botol Saus 620 ml Ulir · PET 饮品包装瓶",
    "description": "PT Asia Pramulia Tbk 生产的食品级 PET 包装（Botol Saus 620 ml Ulir），适用于咖啡店、现制茶饮、果汁、乳饮及餐饮行业 (Horeca)。（尺寸 T 278 ± 1 mm · Ø/L 64,5 ± 0,5 mm）",
    "subCategoryLabel": "餐饮与水饮包装 (Horeca)"
  },
  "aspra-110-botol-air-1500-ml": {
    "name": "Botol Air 1500 ml · PET 饮品包装瓶",
    "description": "PT Asia Pramulia Tbk 生产的食品级 PET 包装（Botol Air 1500 ml），适用于咖啡店、现制茶饮、果汁、乳饮及餐饮行业 (Horeca)。（尺寸 T 317,5 ± 1 mm · Ø/L 85,5 ± 0,5 mm，重量 28 ± 1 gr）",
    "subCategoryLabel": "餐饮与水饮包装 (Horeca)"
  },
  "aspra-111-botol-aki-1-lt": {
    "name": "Botol Aki 1 Liter · PET 饮品包装瓶",
    "description": "PT Asia Pramulia Tbk 生产的食品级 PET 包装（Botol Aki 1 Liter），适用于咖啡店、现制茶饮、果汁、乳饮及餐饮行业 (Horeca)。（尺寸 T 263 ± 1 mm · Ø/L 79 ± 0,5 mm，重量 28 ± 1 gr）",
    "subCategoryLabel": "餐饮与水饮包装 (Horeca)"
  },
  "aspra-112-botol-air-600-ml": {
    "name": "Botol Air 600 ml · PET 饮品包装瓶",
    "description": "PT Asia Pramulia Tbk 生产的食品级 PET 包装（Botol Air 600 ml），适用于咖啡店、现制茶饮、果汁、乳饮及餐饮行业 (Horeca)。（尺寸 T 224,7 ± 1 mm · Ø/L 66 ± 0,5 mm，重量 14,5 ± 0,5 gr）",
    "subCategoryLabel": "餐饮与水饮包装 (Horeca)"
  },
  "aspra-113-pp-can-75-x-50-aluminium": {
    "name": "PP Can 75X50 Aluminium · 透明 PET/PP 易拉罐",
    "description": "高透明 PP 易拉罐包装（PP Can 75X50 Aluminium），可配铝制易拉密封盖，凸显冷萃饮品与零食色泽。（尺寸 T 57 ± 0,5 mm · Ø/L 68,5 ± 0,3 mm，重量 13,5 ± 1 gr）",
    "subCategoryLabel": "PET 透明易拉罐"
  },
  "aspra-114-botol-ceria-2-ltr": {
    "name": "Botol Ceria 2 Liter · PET 食用油瓶",
    "description": "食品级 PET 食用油包装容器（Botol Ceria 2 Liter），透明度高、结构稳固，适配商超零售及餐饮油品灌装。（尺寸 T 311 ± 1 mm · Ø/L 97 ± 0,5 mm，重量 68 ± 2 gr）",
    "subCategoryLabel": "食用油包装容器"
  },
  "aspra-115-botol-dt-430": {
    "name": "Botol DT 430 ml · PET 食用油瓶",
    "description": "食品级 PET 食用油包装容器（Botol DT 430 ml），透明度高、结构稳固，适配商超零售及餐饮油品灌装。（尺寸 T 202 ± 1 mm · Ø/L 58 ± 0,5 mm，重量 14,5 ± 0,5 gr）",
    "subCategoryLabel": "食用油包装容器"
  },
  "aspra-116-botol-aloha-700ml": {
    "name": "Botol Aloha 700 ml · PET 食用油瓶",
    "description": "食品级 PET 食用油包装容器（Botol Aloha 700 ml），透明度高、结构稳固，适配商超零售及餐饮油品灌装。（尺寸 T 259 ± 1 mm · Ø/L 68,5 ± 0,5 mm，重量 28 ± 1 gr）",
    "subCategoryLabel": "食用油包装容器"
  },
  "aspra-117-botol-abadi-1-ltr": {
    "name": "Botol Abadi 1 Liter · PET 食用油瓶",
    "description": "食品级 PET 食用油包装容器（Botol Abadi 1 Liter），透明度高、结构稳固，适配商超零售及餐饮油品灌装。（尺寸 T 258 ± 1 mm · Ø/L 72,5 ± 0,5 mm，重量 28 ± 1 gr）",
    "subCategoryLabel": "食用油包装容器"
  },
  "aspra-118-egg-tray": {
    "name": "工业级耐用塑料鸡蛋托 (Egg Tray)",
    "description": "PT Asia Pramulia Tbk 供应的工业级包装配套产品与设备（Egg Tray）。（尺寸 T 50 ± 0,5 MM · Ø/L 314 ± 1 MM X 315,5 ± 0,5 MM，重量 220 ± 3 GR）",
    "subCategoryLabel": "其他配件、蛋托与封罐机械"
  },
  "aspra-119-toples-polos-600-ml": {
    "name": "Toples Polos 600 ml · PET 食品密封罐",
    "description": "食品级 PET 高密封广口罐（Toples Polos 600 ml），专为调味香料、辣椒酱、蜂蜜、曲奇饼干及坚果零食防潮保鲜设计。（尺寸 T 130 ± 1 mm · Ø/L 91,5 ± 0,5 mm，重量 43 ± 2 gr）",
    "subCategoryLabel": "食品、饼干与调味品罐"
  },
  "aspra-120-toples-bulat-1-kg": {
    "name": "Toples Bulat 1 kg · PET 食品密封罐",
    "description": "食品级 PET 高密封广口罐（Toples Bulat 1 kg），专为调味香料、辣椒酱、蜂蜜、曲奇饼干及坚果零食防潮保鲜设计。（尺寸 T 125 ± 1 mm · Ø/L 120 ± 0,5 mm，重量 43 ± 2 gr）",
    "subCategoryLabel": "食品、饼干与调味品罐"
  },
  "aspra-121-toples-polos-900-ml": {
    "name": "Toples Polos 900 ml · PET 食品密封罐",
    "description": "食品级 PET 高密封广口罐（Toples Polos 900 ml），专为调味香料、辣椒酱、蜂蜜、曲奇饼干及坚果零食防潮保鲜设计。（尺寸 T 170 ± 1 mm · Ø/L 91,5 ± 0,5 mm，重量 61 ± 1 gr）",
    "subCategoryLabel": "食品、饼干与调味品罐"
  },
  "aspra-122-toples-long-stik": {
    "name": "Toples Long Stik · PET 食品密封罐",
    "description": "食品级 PET 高密封广口罐（Toples Long Stik），专为调味香料、辣椒酱、蜂蜜、曲奇饼干及坚果零食防潮保鲜设计。（尺寸 T 174,5 ± 1 mm · Ø/L 98 ± 0,5 mm，重量 61 ± 1 gr）",
    "subCategoryLabel": "食品、饼干与调味品罐"
  },
  "aspra-123-pail-25kg": {
    "name": "Pail 25 kg · PP 密封涂料桶",
    "description": "抗冲击防漏 PP 涂料桶（Pail 25 kg），密封盖设计稳固，适用于建筑内外墙乳胶漆、防水涂料及胶粘剂。（尺寸 T 370,5 ± 1 mm · Ø/L 269 ± 0,5 mm，重量 775 ± 5 gr）",
    "subCategoryLabel": "涂料桶与化工圆桶"
  },
  "aspra-124-pail-10kg": {
    "name": "PP Paint Pail 10 kg · PP 密封涂料桶",
    "description": "抗冲击防漏 PP 涂料桶（PP Paint Pail 10 kg），密封盖设计稳固，适用于建筑内外墙乳胶漆、防水涂料及胶粘剂。（尺寸 T 262 ± 1 mm · Ø/L 229 ± 1 mm，重量 383 ± 7 gr）",
    "subCategoryLabel": "涂料桶与化工圆桶"
  },
  "aspra-125-kaleng-metal-1kg": {
    "name": "Metal-Style Plastic Can 1 kg · PP 密封涂料桶",
    "description": "抗冲击防漏 PP 涂料桶（Metal-Style Plastic Can 1 kg），密封盖设计稳固，适用于建筑内外墙乳胶漆、防水涂料及胶粘剂。（尺寸 T 145 ± 0,5 mm · Ø/L 102,5 ± 0,3 mm，重量 72 ± 2 gr）",
    "subCategoryLabel": "涂料桶与化工圆桶"
  },
  "aspra-126-pail-5-kg": {
    "name": "Pail 5 kg · PP 密封涂料桶",
    "description": "抗冲击防漏 PP 涂料桶（Pail 5 kg），密封盖设计稳固，适用于建筑内外墙乳胶漆、防水涂料及胶粘剂。（尺寸 T 200 ± 1 mm · Ø/L 163 ± 0,5 mm，重量 180 ± 3 gr）",
    "subCategoryLabel": "涂料桶与化工圆桶"
  },
  "aspra-127-galon-5kg-a": {
    "name": "Galon 5 kg · PP 密封涂料桶",
    "description": "抗冲击防漏 PP 涂料桶（Galon 5 kg），密封盖设计稳固，适用于建筑内外墙乳胶漆、防水涂料及胶粘剂。（尺寸 T 190,5 ± 0,5 mm · Ø/L 178 ± 0,5 mm，重量 175 ± 3 gr）",
    "subCategoryLabel": "涂料桶与化工圆桶"
  },
  "aspra-128-galon-25kg": {
    "name": "Galon 2,5 kg · PP 密封涂料桶",
    "description": "抗冲击防漏 PP 涂料桶（Galon 2,5 kg），密封盖设计稳固，适用于建筑内外墙乳胶漆、防水涂料及胶粘剂。（尺寸 T 165 ± 1 mm · Ø/L 151 ± 0,3 mm，重量 130 ± 2 gr）",
    "subCategoryLabel": "涂料桶与化工圆桶"
  },
  "aspra-129-kaleng-1-kg": {
    "name": "Kaleng 1 kg · PP 密封涂料桶",
    "description": "抗冲击防漏 PP 涂料桶（Kaleng 1 kg），密封盖设计稳固，适用于建筑内外墙乳胶漆、防水涂料及胶粘剂。（尺寸 T 130,5 ± 0,5 mm · Ø/L 107 ± 0,3 mm，重量 65 ± 2,5 gr）",
    "subCategoryLabel": "涂料桶与化工圆桶"
  },
  "aspra-130-galon-air-19-ltr-natural": {
    "name": "Galon Air 19 Liter Natural · BPA-Free 饮用水桶",
    "description": "食品级不含双酚A (BPA-Free) PET 饮用水桶（Galon Air 19 Liter Natural），适合饮用水厂 (AMDK) 灌装及家庭办公饮水机使用。（尺寸 T 492 ± 5 mm · Ø/L 274 ± 5 mm，重量 680 ± 5 gr）",
    "subCategoryLabel": "桶装水与饮用水 (AMDK) 包装"
  },
  "aspra-131-galon-air-12-ltr-biru": {
    "name": "Galon Guci 12 Liter Biru Kran · BPA-Free 饮用水桶",
    "description": "食品级不含双酚A (BPA-Free) PET 饮用水桶（Galon Guci 12 Liter Biru Kran），适合饮用水厂 (AMDK) 灌装及家庭办公饮水机使用。（尺寸 T 315 ± 1 mm · Ø/L 258 ± 2 mm，重量 386 ± 4 gr）",
    "subCategoryLabel": "桶装水与饮用水 (AMDK) 包装"
  },
  "aspra-132-galon-air-19-ltr-mulut-lebar-kran": {
    "name": "Galon Guci 19 Liter Kran · BPA-Free 饮用水桶",
    "description": "食品级不含双酚A (BPA-Free) PET 饮用水桶（Galon Guci 19 Liter Kran），适合饮用水厂 (AMDK) 灌装及家庭办公饮水机使用。（尺寸 T 425 ± 5 mm · Ø/L 276 ± 5 mm，重量 635 ± 5 gr）",
    "subCategoryLabel": "桶装水与饮用水 (AMDK) 包装"
  },
  "aspra-133-galon-air-19-ltr-biru": {
    "name": "Galon Air 19 Liter Biru PET ( BPA FREE ) · BPA-Free 饮用水桶",
    "description": "食品级不含双酚A (BPA-Free) PET 饮用水桶（Galon Air 19 Liter Biru PET ( BPA FREE )），适合饮用水厂 (AMDK) 灌装及家庭办公饮水机使用。（尺寸 T 492 ± 5 mm · Ø/L 274 ± 5 mm，重量 710 ± 3 gr）",
    "subCategoryLabel": "桶装水与饮用水 (AMDK) 包装"
  },
  "aspra-134-galon-air-5-ltr-kran": {
    "name": "Galon Air 5 Liter Kran · BPA-Free 饮用水桶",
    "description": "食品级不含双酚A (BPA-Free) PET 饮用水桶（Galon Air 5 Liter Kran），适合饮用水厂 (AMDK) 灌装及家庭办公饮水机使用。（尺寸 T 315,5 ± 1,5 mm · Ø/L 171 ± 1 mm，重量 120 ± 4 gr）",
    "subCategoryLabel": "桶装水与饮用水 (AMDK) 包装"
  },
  "aspra-135-galon-air-5-ltr-biru": {
    "name": "Galon Air 5 Liter Biru · BPA-Free 饮用水桶",
    "description": "食品级不含双酚A (BPA-Free) PET 饮用水桶（Galon Air 5 Liter Biru），适合饮用水厂 (AMDK) 灌装及家庭办公饮水机使用。（尺寸 T 315,5 ± 1,5 mm · Ø/L 171 ± 1 mm，重量 120 ± 4 gr）",
    "subCategoryLabel": "桶装水与饮用水 (AMDK) 包装"
  },
  "aspra-136-galon-air-2-liter": {
    "name": "Galon Air 2 Liter · BPA-Free 饮用水桶",
    "description": "食品级不含双酚A (BPA-Free) PET 饮用水桶（Galon Air 2 Liter），适合饮用水厂 (AMDK) 灌装及家庭办公饮水机使用。（尺寸 T 230 ± 1 mm · Ø/L 133 ± 0,5 mm，重量 120 ± 4 gr）",
    "subCategoryLabel": "桶装水与饮用水 (AMDK) 包装"
  },
  "aspra-137-botol-barokah-250ml": {
    "name": "Botol Barokah 250 ml · PET 食用油瓶",
    "description": "食品级 PET 食用油包装容器（Botol Barokah 250 ml），透明度高、结构稳固，适配商超零售及餐饮油品灌装。（尺寸 T 167 ± 1 mm · Ø/L 47 ± 0,5 mm，重量 14,5 ± 0,5 gr）",
    "subCategoryLabel": "食用油包装容器"
  },
  "aspra-138-botol-kuda-1l": {
    "name": "Botol Kuda 1 Liter · PET 食用油瓶",
    "description": "食品级 PET 食用油包装容器（Botol Kuda 1 Liter），透明度高、结构稳固，适配商超零售及餐饮油品灌装。（尺寸 T 263,5 ± 1 mm · Ø/L 80 ± 0,5 mm，重量 28 ± 1 gr）",
    "subCategoryLabel": "食用油包装容器"
  },
  "aspra-139-toples-astor-medium": {
    "name": "Toples Astor Medium · PET 食品密封罐",
    "description": "食品级 PET 高密封广口罐（Toples Astor Medium），专为调味香料、辣椒酱、蜂蜜、曲奇饼干及坚果零食防潮保鲜设计。（尺寸 T 168 ± 1 mm · Ø/L 145,5 ± 0,5 mm，重量 98 ± 3 gr）",
    "subCategoryLabel": "食品、饼干与调味品罐"
  },
  "aspra-140-toples-astor-jumbo": {
    "name": "Toples Astor Jumbo · PET 食品密封罐",
    "description": "食品级 PET 高密封广口罐（Toples Astor Jumbo），专为调味香料、辣椒酱、蜂蜜、曲奇饼干及坚果零食防潮保鲜设计。（尺寸 T 168 ± 1 mm · Ø/L 143,5 ± 0,5 mm，重量 98 ± 3 gr）",
    "subCategoryLabel": "食品、饼干与调味品罐"
  },
  "aspra-141-toplesbulat-18-kg": {
    "name": "Toples Bulat 1,8 kg · PET 食品密封罐",
    "description": "食品级 PET 高密封广口罐（Toples Bulat 1,8 kg），专为调味香料、辣椒酱、蜂蜜、曲奇饼干及坚果零食防潮保鲜设计。（尺寸 T 212 ± 1 mm · Ø/L 119 ± 0,5 mm，重量 61 ± 1 gr）",
    "subCategoryLabel": "食品、饼干与调味品罐"
  },
  "aspra-142-toples-bulat-16-kg": {
    "name": "Toples Bulat 1,6 kg · PET 食品密封罐",
    "description": "食品级 PET 高密封广口罐（Toples Bulat 1,6 kg），专为调味香料、辣椒酱、蜂蜜、曲奇饼干及坚果零食防潮保鲜设计。（尺寸 T 188,5 ± 1 mm · Ø/L 119 ± 0,5 mm，重量 61 ± 1 gr）",
    "subCategoryLabel": "食品、饼干与调味品罐"
  },
  "aspra-143-toples-kotak-1-kg": {
    "name": "Toples Kotak 1 kg · PET 食品密封罐",
    "description": "食品级 PET 高密封广口罐（Toples Kotak 1 kg），专为调味香料、辣椒酱、蜂蜜、曲奇饼干及坚果零食防潮保鲜设计。（尺寸 T 172 ± 1 mm · Ø/L 88 X 91 ± 0,5 mm，重量 61 ± 1 gr）",
    "subCategoryLabel": "食品、饼干与调味品罐"
  },
  "aspra-144-toples-rempah-150ml": {
    "name": "Toples Rempah 150 ml · PET 食品密封罐",
    "description": "食品级 PET 高密封广口罐（Toples Rempah 150 ml），专为调味香料、辣椒酱、蜂蜜、曲奇饼干及坚果零食防潮保鲜设计。（尺寸 T 81,5 ± 0,5 mm · Ø/L 54,5 ± 0,5 mm，重量 21 ± 1 gr）",
    "subCategoryLabel": "食品、饼干与调味品罐"
  },
  "aspra-145-toples-pala-100-ml": {
    "name": "Toples Pala 100 ml · PET 食品密封罐",
    "description": "食品级 PET 高密封广口罐（Toples Pala 100 ml），专为调味香料、辣椒酱、蜂蜜、曲奇饼干及坚果零食防潮保鲜设计。（尺寸 T 70 ± 1 mm · Ø/L 53 ± 0,5 mm，重量 21 ± 1 gr）",
    "subCategoryLabel": "食品、饼干与调味品罐"
  },
  "aspra-146-toplesmadu-175-ml": {
    "name": "Toples Madu 175 ml · PET 食品密封罐",
    "description": "食品级 PET 高密封广口罐（Toples Madu 175 ml），专为调味香料、辣椒酱、蜂蜜、曲奇饼干及坚果零食防潮保鲜设计。（尺寸 T 78,5 ± 0,5 mm · Ø/L 71 ± 0,5 mm，重量 21 ± 1 gr）",
    "subCategoryLabel": "食品、饼干与调味品罐"
  },
  "aspra-147-toples-lada-150-ml": {
    "name": "Toples Lada 150 ml · PET 食品密封罐",
    "description": "食品级 PET 高密封广口罐（Toples Lada 150 ml），专为调味香料、辣椒酱、蜂蜜、曲奇饼干及坚果零食防潮保鲜设计。（尺寸 T 95 ± 1 mm · Ø/L 54 ± 0,5 mm，重量 21 ± 1 gr）",
    "subCategoryLabel": "食品、饼干与调味品罐"
  },
  "aspra-148-toplesbumbu-200-ml": {
    "name": "Toples Bumbu 200 ml · PET 食品密封罐",
    "description": "食品级 PET 高密封广口罐（Toples Bumbu 200 ml），专为调味香料、辣椒酱、蜂蜜、曲奇饼干及坚果零食防潮保鲜设计。（尺寸 T 110,5 ± 0,5 mm · Ø/L 53,5 ± 0,3 mm，重量 21 ± 1 gr）",
    "subCategoryLabel": "食品、饼干与调味品罐"
  },
  "aspra-149-pet-can-juice": {
    "name": "PET Can Juice · 透明 PET/PP 易拉罐",
    "description": "高透明 PET 易拉罐包装（PET Can Juice），可配铝制易拉密封盖，凸显冷萃饮品与零食色泽。（尺寸 T 123,5 ± 1 mm · Ø/L 68,7 ± 0,5 mm，重量 26 ± 1,5 gr）",
    "subCategoryLabel": "PET 透明易拉罐"
  },
  "aspra-150-pet-can-84-x-300": {
    "name": "PET Can 84X300 Aluminium · 透明 PET/PP 易拉罐",
    "description": "高透明 PET 易拉罐包装（PET Can 84X300 Aluminium），可配铝制易拉密封盖，凸显冷萃饮品与零食色泽。（尺寸 T 300 ± 1 mm · Ø/L 84,5 ± 0,5 mm，重量 55 ± 3 gr）",
    "subCategoryLabel": "PET 透明易拉罐"
  },
  "aspra-151-pet-can-84-x-200": {
    "name": "PET Can 84X200 Aluminium · 透明 PET/PP 易拉罐",
    "description": "高透明 PET 易拉罐包装（PET Can 84X200 Aluminium），可配铝制易拉密封盖，凸显冷萃饮品与零食色泽。（尺寸 T 200 ± 1 mm · Ø/L 84,5 ± 0,5 mm，重量 53 ± 3 gr）",
    "subCategoryLabel": "PET 透明易拉罐"
  },
  "aspra-152-pet-can-84-x-135": {
    "name": "PET Can 84X135 Aluminium · 透明 PET/PP 易拉罐",
    "description": "高透明 PET 易拉罐包装（PET Can 84X135 Aluminium），可配铝制易拉密封盖，凸显冷萃饮品与零食色泽。（尺寸 T 135 ± 1 mm · Ø/L 84,5 ± 0,5 mm，重量 50 ± 3 gr）",
    "subCategoryLabel": "PET 透明易拉罐"
  },
  "aspra-153-pet-can-84-x-120": {
    "name": "Kaleng PET 84X120 · 透明 PET/PP 易拉罐",
    "description": "高透明 PET 易拉罐包装（Kaleng PET 84X120），可配铝制易拉密封盖，凸显冷萃饮品与零食色泽。（尺寸 T 118 ± 1 mm · Ø/L 84 ± 0,5 mm，重量 42 ± 1 gr）",
    "subCategoryLabel": "PET 透明易拉罐"
  },
  "aspra-154-pet-can-84-x-110": {
    "name": "KALENG PET 84 x 110 · 透明 PET/PP 易拉罐",
    "description": "高透明 PET 易拉罐包装（KALENG PET 84 x 110），可配铝制易拉密封盖，凸显冷萃饮品与零食色泽。（尺寸 T 108 ± 1 mm · Ø/L 84,5 ± 0,5 mm，重量 42 ± 3 gr）",
    "subCategoryLabel": "PET 透明易拉罐"
  },
  "aspra-155-pet-can-84-x-60": {
    "name": "PET Can 84X60 Aluminium · 透明 PET/PP 易拉罐",
    "description": "高透明 PET 易拉罐包装（PET Can 84X60 Aluminium），可配铝制易拉密封盖，凸显冷萃饮品与零食色泽。（尺寸 T 59 ± 0,5 mm · Ø/L 84,5 ± 0,5 mm，重量 12 ± 1,5 gr）",
    "subCategoryLabel": "PET 透明易拉罐"
  },
  "aspra-156-pet-can-75-x-90": {
    "name": "PET Can 75X90 Aluminium · 透明 PET/PP 易拉罐",
    "description": "高透明 PET 易拉罐包装（PET Can 75X90 Aluminium），可配铝制易拉密封盖，凸显冷萃饮品与零食色泽。（尺寸 T 88 ± 0,5 mm · Ø/L 67,5 ± 0,5 mm，重量 16 ± 1,5 gr）",
    "subCategoryLabel": "PET 透明易拉罐"
  },
  "aspra-157-pet-can-75-x-50": {
    "name": "PET Can 75X50 Aluminium · 透明 PET/PP 易拉罐",
    "description": "高透明 PET 易拉罐包装（PET Can 75X50 Aluminium），可配铝制易拉密封盖，凸显冷萃饮品与零食色泽。（尺寸 T 50 ± 1 mm · Ø/L 68 ± 0,5 mm，重量 11 ± 1 gr）",
    "subCategoryLabel": "PET 透明易拉罐"
  },
  "aspra-158-botol-gingseng-150-ml": {
    "name": "Botol Gingseng 150 ml · PET 饮品包装瓶",
    "description": "PT Asia Pramulia Tbk 生产的食品级 PET 包装（Botol Gingseng 150 ml），适用于咖啡店、现制茶饮、果汁、乳饮及餐饮行业 (Horeca)。（尺寸 T 131,5 ± 1 mm · Ø/L 47,5 ± 0,5 mm，重量 14,5 ± 0,5 gr）",
    "subCategoryLabel": "餐饮与水饮包装 (Horeca)"
  },
  "aspra-159-botol-juice-500-ml": {
    "name": "Botol Juice 500 ml · PET 饮品包装瓶",
    "description": "PT Asia Pramulia Tbk 生产的食品级 PET 包装（Botol Juice 500 ml），适用于咖啡店、现制茶饮、果汁、乳饮及餐饮行业 (Horeca)。（尺寸 T 179 ± 1 mm · Ø/L 68,2 ± 0,5 mm，重量 14,5 ± 0,5 gr）",
    "subCategoryLabel": "餐饮与水饮包装 (Horeca)"
  },
  "aspra-160-botol-detox-250-ml": {
    "name": "Botol Detox250 ml · PET 饮品包装瓶",
    "description": "PT Asia Pramulia Tbk 生产的食品级 PET 包装（Botol Detox250 ml），适用于咖啡店、现制茶饮、果汁、乳饮及餐饮行业 (Horeca)。（尺寸 T 110,5 ± 1 mm · Ø/L 64,5 ± 0,5 mm，重量 14,5 ± 0,5 gr）",
    "subCategoryLabel": "餐饮与水饮包装 (Horeca)"
  },
  "aspra-161-botol-flexy-330-ml": {
    "name": "Botol Flexy 330 ml · PET 饮品包装瓶",
    "description": "PT Asia Pramulia Tbk 生产的食品级 PET 包装（Botol Flexy 330 ml），适用于咖啡店、现制茶饮、果汁、乳饮及餐饮行业 (Horeca)。（尺寸 T 195 ± 1 mm · Ø/L 67,5 ± 0,5 mm，重量 25 ± 1,5 gr）",
    "subCategoryLabel": "餐饮与水饮包装 (Horeca)"
  },
  "aspra-162-botol-kopi-270-ml": {
    "name": "Botol Kopi 250 ml · PET 饮品包装瓶",
    "description": "PT Asia Pramulia Tbk 生产的食品级 PET 包装（Botol Kopi 250 ml），适用于咖啡店、现制茶饮、果汁、乳饮及餐饮行业 (Horeca)。（尺寸 T 153 ± 1 mm · Ø/L 57 ± 0,5 mm，重量 27 ± 1 gr）",
    "subCategoryLabel": "餐饮与水饮包装 (Horeca)"
  },
  "aspra-163-botol-lemon-250-ml": {
    "name": "Botol Lemon 250 ml · PET 饮品包装瓶",
    "description": "PT Asia Pramulia Tbk 生产的食品级 PET 包装（Botol Lemon 250 ml），适用于咖啡店、现制茶饮、果汁、乳饮及餐饮行业 (Horeca)。（尺寸 T 135,5 ± 1 mm · Ø/L 50,5 ± 0,5 mm，重量 27 ± 1 gr）",
    "subCategoryLabel": "餐饮与水饮包装 (Horeca)"
  },
  "aspra-164-botol-round-250-ml": {
    "name": "Botol Round 250 ml · PET 饮品包装瓶",
    "description": "PT Asia Pramulia Tbk 生产的食品级 PET 包装（Botol Round 250 ml），适用于咖啡店、现制茶饮、果汁、乳饮及餐饮行业 (Horeca)。（尺寸 T 123,5 ± 1 mm · Ø/L 65 ± 0,5 mm，重量 14,5 ± 0,5 gr）",
    "subCategoryLabel": "餐饮与水饮包装 (Horeca)"
  },
  "aspra-165-botol-takar-330-ml": {
    "name": "Botol Takar 330 ml · PET 饮品包装瓶",
    "description": "PT Asia Pramulia Tbk 生产的食品级 PET 包装（Botol Takar 330 ml），适用于咖啡店、现制茶饮、果汁、乳饮及餐饮行业 (Horeca)。（尺寸 T 147,5 ± 1 mm · Ø/L 85 ± 0,5 mm，重量 25 ± 1,5 gr）",
    "subCategoryLabel": "餐饮与水饮包装 (Horeca)"
  },
  "aspra-166-botol-berlian-350-ml": {
    "name": "Botol Berlian 350 ml · PET 饮品包装瓶",
    "description": "PT Asia Pramulia Tbk 生产的食品级 PET 包装（Botol Berlian 350 ml），适用于咖啡店、现制茶饮、果汁、乳饮及餐饮行业 (Horeca)。（尺寸 T 163 ± 1 mm · Ø/L 58,7 X 63,7 ± 0,5 mm，重量 25 ± 1,5 gr）",
    "subCategoryLabel": "餐饮与水饮包装 (Horeca)"
  },
  "aspra-167-botol-pir-250-ml": {
    "name": "Botol Pir 250 ml · PET 饮品包装瓶",
    "description": "PT Asia Pramulia Tbk 生产的食品级 PET 包装（Botol Pir 250 ml），适用于咖啡店、现制茶饮、果汁、乳饮及餐饮行业 (Horeca)。（尺寸 T 140 ± 1 mm · Ø/L 59 ± 0,5 mm，重量 14,5 ± 0,5 gr）",
    "subCategoryLabel": "餐饮与水饮包装 (Horeca)"
  },
  "aspra-168-botol-cantik-600-ml": {
    "name": "Botol Cantik 600 ml · PET 饮品包装瓶",
    "description": "PT Asia Pramulia Tbk 生产的食品级 PET 包装（Botol Cantik 600 ml），适用于咖啡店、现制茶饮、果汁、乳饮及餐饮行业 (Horeca)。（尺寸 T 202 ± 1 mm · Ø/L 72,5 ± 0,5 mm，重量 25 ± 1,5 gr）",
    "subCategoryLabel": "餐饮与水饮包装 (Horeca)"
  },
  "aspra-169-botol-almond-500-ml": {
    "name": "Botol Almond 500 ml · PET 饮品包装瓶",
    "description": "PT Asia Pramulia Tbk 生产的食品级 PET 包装（Botol Almond 500 ml），适用于咖啡店、现制茶饮、果汁、乳饮及餐饮行业 (Horeca)。（尺寸 T 189 ± 1 mm · Ø/L 64 ± 0,5 mm，重量 25 ± 1,5 gr）",
    "subCategoryLabel": "餐饮与水饮包装 (Horeca)"
  },
  "aspra-170-botol-almond-250-ml": {
    "name": "Botol Almond 250 ml · PET 饮品包装瓶",
    "description": "PT Asia Pramulia Tbk 生产的食品级 PET 包装（Botol Almond 250 ml），适用于咖啡店、现制茶饮、果汁、乳饮及餐饮行业 (Horeca)。（尺寸 T 149 ± 1 mm · Ø/L 51,5 ± 0,5 mm，重量 14,5 ± 0,5 gr）",
    "subCategoryLabel": "餐饮与水饮包装 (Horeca)"
  },
  "aspra-171-botol-jelly-100-ml": {
    "name": "Botol Jelly 100 ml · PET 饮品包装瓶",
    "description": "PT Asia Pramulia Tbk 生产的食品级 PET 包装（Botol Jelly 100 ml），适用于咖啡店、现制茶饮、果汁、乳饮及餐饮行业 (Horeca)。（尺寸 T 110 ± 0,5 mm · Ø/L 41,5 ± 0,5 mm，重量 14,5 ± 0,5 gr）",
    "subCategoryLabel": "餐饮与水饮包装 (Horeca)"
  },
  "aspra-172-botol-jelly-50-ml": {
    "name": "Botol Jelly 50 ml · PET 饮品包装瓶",
    "description": "PT Asia Pramulia Tbk 生产的食品级 PET 包装（Botol Jelly 50 ml），适用于咖啡店、现制茶饮、果汁、乳饮及餐饮行业 (Horeca)。（尺寸 T 73,6 ± 1 mm · Ø/L 35,5 ± 0,5 mm，重量 10,5 ± 0,5 gr）",
    "subCategoryLabel": "餐饮与水饮包装 (Horeca)"
  },
  "aspra-173-botol-jelly-80-ml": {
    "name": "Botol Jelly 80 ml · PET 饮品包装瓶",
    "description": "PT Asia Pramulia Tbk 生产的食品级 PET 包装（Botol Jelly 80 ml），适用于咖啡店、现制茶饮、果汁、乳饮及餐饮行业 (Horeca)。（尺寸 T 91 ± 1 mm · Ø/L 40 ± 0,5 mm，重量 10,5 ± 0,5 gr）",
    "subCategoryLabel": "餐饮与水饮包装 (Horeca)"
  },
  "aspra-174-botol-sehat-330-ml": {
    "name": "Botol Sehat 330 ml · PET 饮品包装瓶",
    "description": "PT Asia Pramulia Tbk 生产的食品级 PET 包装（Botol Sehat 330 ml），适用于咖啡店、现制茶饮、果汁、乳饮及餐饮行业 (Horeca)。（尺寸 T 164 ± 0,5 mm · Ø/L 58 ± 0,5 mm，重量 10,5 ± 0,5 gr）",
    "subCategoryLabel": "餐饮与水饮包装 (Horeca)"
  },
  "aspra-175-botol-bola-250-ml": {
    "name": "Botol Bola 250 ml · PET 饮品包装瓶",
    "description": "PT Asia Pramulia Tbk 生产的食品级 PET 包装（Botol Bola 250 ml），适用于咖啡店、现制茶饮、果汁、乳饮及餐饮行业 (Horeca)。（尺寸 T 91,5 ± 1 mm · Ø/L 79,5 ± 0,5 mm，重量 14,5 ± 0,5 gr）",
    "subCategoryLabel": "餐饮与水饮包装 (Horeca)"
  },
  "aspra-176-botol-ayu-350-ml": {
    "name": "Botol Ayu 350 ml · PET 饮品包装瓶",
    "description": "PT Asia Pramulia Tbk 生产的食品级 PET 包装（Botol Ayu 350 ml），适用于咖啡店、现制茶饮、果汁、乳饮及餐饮行业 (Horeca)。（尺寸 T 149 ± 1 mm · Ø/L 66 ± 0,5 mm，重量 27 ± 1 gr）",
    "subCategoryLabel": "餐饮与水饮包装 (Horeca)"
  },
  "aspra-177-botol-cherry-250-ml": {
    "name": "Botol Cerry 250 ml · PET 饮品包装瓶",
    "description": "PT Asia Pramulia Tbk 生产的食品级 PET 包装（Botol Cerry 250 ml），适用于咖啡店、现制茶饮、果汁、乳饮及餐饮行业 (Horeca)。（尺寸 T 132 ± 1 mm · Ø/L 60 ± 0,5 mm，重量 14,5 ± 0,5 gr）",
    "subCategoryLabel": "餐饮与水饮包装 (Horeca)"
  },
  "aspra-178-botol-lampu-320-ml": {
    "name": "Botol Lampu 320 ml · PET 饮品包装瓶",
    "description": "PT Asia Pramulia Tbk 生产的食品级 PET 包装（Botol Lampu 320 ml），适用于咖啡店、现制茶饮、果汁、乳饮及餐饮行业 (Horeca)。（尺寸 T 138,5 ± 1 mm · Ø/L 77,4 ± 0,5 mm，重量 25 ± 1,5 gr）",
    "subCategoryLabel": "餐饮与水饮包装 (Horeca)"
  },
  "aspra-179-botol-taro-250-ml-nat-pet": {
    "name": "Botol Taro 250 ml NAT PET · PET 饮品包装瓶",
    "description": "PT Asia Pramulia Tbk 生产的食品级 PET 包装（Botol Taro 250 ml NAT PET），适用于咖啡店、现制茶饮、果汁、乳饮及餐饮行业 (Horeca)。（尺寸 T 133 ± 1 mm · Ø/L 52 ± 0,5 mm，重量 10,5 ± 0,5 gr）",
    "subCategoryLabel": "餐饮与水饮包装 (Horeca)"
  },
  "aspra-180-botol-cantik-350-ml": {
    "name": "Botol Cantik 350 ml · PET 饮品包装瓶",
    "description": "PT Asia Pramulia Tbk 生产的食品级 PET 包装（Botol Cantik 350 ml），适用于咖啡店、现制茶饮、果汁、乳饮及餐饮行业 (Horeca)。（尺寸 T 148 ± 1 mm · Ø/L 66 ± 0,5 mm，重量 25 ± 1,5 gr）",
    "subCategoryLabel": "餐饮与水饮包装 (Horeca)"
  }
},
};
