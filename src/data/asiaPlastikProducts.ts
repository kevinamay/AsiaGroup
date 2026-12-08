import type { GalleryProductItem } from "./asiaGroupData";

export type AsiaPlastikCategoryId =
  | "pallet-industri"
  | "keranjang-industri"
  | "box-lipat"
  | "blok-lalu-lintas"
  | "botol-pupuk-pet"
  | "kosmetik"
  | "botol-minyak-goreng"
  | "beragam-kemasan-pet"
  | "jerigen-hdpe"
  | "jerigen-chemical-hdpe"
  | "jerigen-oli"
  | "jerigen-lipat"
  | "botol-hdpe"
  | "kaleng-pail-plastik"
  | "perikanan-dan-kelautan";

export interface AsiaPlastikCategoryMeta {
  id: AsiaPlastikCategoryId;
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

export interface AsiaPlastikProductLocalization {
  name: string;
  description: string;
  dimensions?: string;
  weight?: string;
  subCategoryLabel?: string;
}

/**
 * 15 Kategori Resmi CV Asia & PT Asia Plastik
 * Sumber: https://redesign-development-website-perusa.vercel.app/products
 * Total: 81 SKU lengkap (tanpa ada produk yang terlewat).
 */
export const ASIA_PLASTIK_CATEGORIES: AsiaPlastikCategoryMeta[] = [
  {
    "id": "pallet-industri",
    "count": 1,
    "name": {
      "id": "Pallet Industri",
      "en": "Industrial Pallets",
      "zh": "工业塑料托盘"
    },
    "subtitle": {
      "id": "Solusi Palet Plastik Standar Logistik, Higienis & Pergudangan Otomasi",
      "en": "Heavy-Duty Plastic Pallet Solutions for Logistics, Hygiene & Automated Warehousing",
      "zh": "现代化物流、卫生标准与自动化立库重载塑料托盘整体解决方案"
    }
  },
  {
    "id": "keranjang-industri",
    "count": 6,
    "name": {
      "id": "Keranjang Industri",
      "en": "Industrial Crates",
      "zh": "工业塑料周转筐"
    },
    "subtitle": {
      "id": "Wadah Distribusi & Penyimpanan Logistik Industri",
      "en": "Durable Distribution & Storage Containers for Industrial Logistics",
      "zh": "适用于工厂车间、农业果蔬与供应链物流的高承重周转存储筐"
    }
  },
  {
    "id": "box-lipat",
    "count": 2,
    "name": {
      "id": "Box Lipat",
      "en": "Collapsible Boxes",
      "zh": "折叠工业周转箱"
    },
    "subtitle": {
      "id": "Kontainer Lipat Pintar Hemat Ruang Pergudangan",
      "en": "Space-Saving Smart Foldable Containers for Efficient Warehousing",
      "zh": "空箱折叠节省75%空间、适用于循环共用物流的高效智能周转箱"
    }
  },
  {
    "id": "blok-lalu-lintas",
    "count": 3,
    "name": {
      "id": "Blok Lalu Lintas dan Kerucut Lalu Lintas",
      "en": "Traffic Barriers & Cones",
      "zh": "交通隔离水马与路锥"
    },
    "subtitle": {
      "id": "Road Barrier Pembatas Jalan & Kerucut Pengaman Rekayasa Lalu Lintas",
      "en": "Highway Water Barriers & Safety Reflective Cones for Traffic Engineering",
      "zh": "公路安全防撞隔离水马及工程级反光防撞交通锥"
    }
  },
  {
    "id": "botol-pupuk-pet",
    "count": 5,
    "name": {
      "id": "Botol Pupuk PET",
      "en": "Agrochemical PET Bottles",
      "zh": "PET农化肥料瓶"
    },
    "subtitle": {
      "id": "Kemasan Botol Kedap Udara Agrokimia & Cairan Kimia",
      "en": "Airtight & Chemical-Resistant PET Bottles for Agrochemicals & Fertilizers",
      "zh": "高气密性耐化学腐蚀PET农药、肥料及精细化学品专业包装瓶"
    }
  },
  {
    "id": "kosmetik",
    "count": 3,
    "name": {
      "id": "Kosmetik",
      "en": "Cosmetics Packaging",
      "zh": "化妆品与日化包材"
    },
    "subtitle": {
      "id": "Kemasan Botol & Pot Kosmetik, Skincare, dan Personal Care Higienis",
      "en": "Hygienic Jars & Bottles for Skincare, Cosmetics, and Personal Care",
      "zh": "洁净级护肤膏霜瓶、精华瓶、乳液瓶及个人护理用品包装"
    }
  },
  {
    "id": "botol-minyak-goreng",
    "count": 7,
    "name": {
      "id": "Botol Minyak Goreng",
      "en": "Cooking Oil Bottles",
      "zh": "食用油PET瓶"
    },
    "subtitle": {
      "id": "Botol Plastik PET Food Grade Higienis untuk Minyak Goreng & Minyak Nabati",
      "en": "Hygienic Food-Grade PET Bottles for Cooking Oil & Vegetable Oils",
      "zh": "食品级高洁净透明PET食用油、植物油及食用油脂包装瓶"
    }
  },
  {
    "id": "beragam-kemasan-pet",
    "count": 7,
    "name": {
      "id": "Beragam Kemasan PET",
      "en": "Assorted PET Packaging",
      "zh": "综合PET容器与瓶罐"
    },
    "subtitle": {
      "id": "Galon Air Minum, Toples Bumbu, & Beragam Wadah Higienis Food Grade",
      "en": "Drinking Water Gallons, Spice Jars, & Multipurpose Food-Grade Containers",
      "zh": "纯净水大桶、调味品密封罐及多种食品级多功能透明塑料容器"
    }
  },
  {
    "id": "jerigen-hdpe",
    "count": 14,
    "name": {
      "id": "Jerigen HDPE",
      "en": "HDPE Jerry Cans",
      "zh": "HDPE标准手提塑料桶"
    },
    "subtitle": {
      "id": "Wadah Jerigen Blow Moulding Anti Bocor",
      "en": "Leak-Proof Blow Moulding Jerry Cans for Liquids & Detergents",
      "zh": "高密度聚乙烯中空吹塑防漏耐摔手提油水桶与洗涤剂桶"
    }
  },
  {
    "id": "jerigen-chemical-hdpe",
    "count": 4,
    "name": {
      "id": "Jerigen Chemical HDPE",
      "en": "HDPE Chemical Jerry Cans",
      "zh": "HDPE耐酸碱化工桶"
    },
    "subtitle": {
      "id": "Jerigen Khusus Bahan Kimia Industri Standar Heavy Duty",
      "en": "Heavy-Duty UN-Standard Containers for Industrial Chemicals & Acids",
      "zh": "重工业级耐化学品腐蚀、耐酸碱堆码专用防爆中空吹塑桶"
    }
  },
  {
    "id": "jerigen-oli",
    "count": 3,
    "name": {
      "id": "Jerigen Oli",
      "en": "Engine Oil Jerry Cans",
      "zh": "润滑油与机油专用桶"
    },
    "subtitle": {
      "id": "Kemasan Jerigen Pelumas, Oli Mesin, & Cairan Otomotif",
      "en": "Premium Packaging for Lubricants, Engine Oils & Automotive Fluids",
      "zh": "耐油抗渗漏车用润滑油、发动机机油及汽车养护流体专业桶"
    }
  },
  {
    "id": "jerigen-lipat",
    "count": 1,
    "name": {
      "id": "Jerigen Lipat",
      "en": "Collapsible Water Jerry Cans",
      "zh": "户外便携折叠水桶"
    },
    "subtitle": {
      "id": "Jerigen Lipat Praktis Fleksibel untuk Air & Kebutuhan Darurat",
      "en": "Flexible Practical Foldable Water Cans for Emergency & Outdoor Logistics",
      "zh": "轻巧柔韧耐折叠食品级储水桶，适用于野营自驾与应急防灾储备"
    }
  },
  {
    "id": "botol-hdpe",
    "count": 12,
    "name": {
      "id": "Botol HDPE",
      "en": "HDPE Bottles",
      "zh": "HDPE工业与医药瓶"
    },
    "subtitle": {
      "id": "Botol Plastik High-Density Polyethylene untuk Industri, Farmasi & Kimia",
      "en": "High-Density Polyethylene Bottles for Industry, Pharma & Household Chemicals",
      "zh": "高密度聚乙烯抗化学腐蚀瓶，广泛应用于工业清洗、医药及日化"
    }
  },
  {
    "id": "kaleng-pail-plastik",
    "count": 7,
    "name": {
      "id": "Kaleng & Pail Plastik",
      "en": "Plastic Pails & Cans",
      "zh": "涂料桶与工业塑料圆桶"
    },
    "subtitle": {
      "id": "Pail & Ember Industri Bersegel Rapat untuk Cat, Bahan Kimia, & Pasta",
      "en": "Tightly Sealed Industrial Pails & Buckets for Paint, Chemicals & Food Paste",
      "zh": "防渗漏密封卡口工业桶，适用于涂料油漆、化工原料及食品级油脂"
    }
  },
  {
    "id": "perikanan-dan-kelautan",
    "count": 6,
    "name": {
      "id": "Perikanan dan Kelautan",
      "en": "Fisheries & Marine",
      "zh": "海洋捕捞与水产养殖"
    },
    "subtitle": {
      "id": "Pelampung Jaring Nelayan, Pelampung Keramba, & Wadah Hasil Laut",
      "en": "Fishing Net Floats, Aquaculture Cage Buoys, & Seafood Transport Baskets",
      "zh": "抗紫外线耐海水腐蚀浮球、深水网箱养殖浮体及水产透气周转筐"
    }
  }
];

export const ASIA_PLASTIK_PRODUCTS: GalleryProductItem[] = [
  {
    "id": "ap-01-pallet-p-series",
    "name": "Pallet P Series",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "pallet-industri",
    "subCategoryLabel": "Pallet Industri",
    "material": "HDPE / PP",
    "entity": "CV Asia & PT Asia Plastik",
    "companyKey": "CV Asia & PT Asia Plastik",
    "dimensions": "1200 x 1165 x 140 MM",
    "weight": "12 KG",
    "staticLoad": "3.000 KG",
    "description": "Palet plastik dari Asia Plastik dirancang khusus untuk memenuhi kebutuhan industri dan logistik modern. Dibuat dari material berkualitas tinggi, Palet Plastik ini menawarkan ketahanan luar biasa terhadap beban berat, benturan, serta kondisi lingkungan ekstrem. Tidak seperti palet kayu, Palet Plastik bebas dari serpihan, tidak menyerap air, dan lebih tahan terhadap serangan hama.",
    "image": "/images/produk-entitas/asiaplastik/01-pallet-p-series.webp",
    "imageFit": "cover",
    "sourceUrl": "https://redesign-development-website-perusa.vercel.app/products"
  },
  {
    "id": "ap-02-keranjang-industri-kecil",
    "name": "Keranjang Industri Kecil",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "keranjang-industri",
    "subCategoryLabel": "Keranjang Industri",
    "material": "PP / HDPE",
    "entity": "CV Asia & PT Asia Plastik",
    "companyKey": "CV Asia & PT Asia Plastik",
    "dimensions": "620 X 430 X 150 MM",
    "weight": "1,5 KG",
    "description": "Keranjang Industri T-15 dirancang khusus untuk kebutuhan industri yang menuntut ketahanan dan keamanan dalam penyimpanan maupun distribusi. Terbuat dari material plastik berkualitas tinggi yang kuat, tahan lama, dan bersertifikasi food grade, keranjang ini ideal digunakan di industri makanan, manufaktur, pertanian, hingga logistik.",
    "image": "/images/produk-entitas/asiaplastik/02-keranjang-industri-kecil.webp",
    "imageFit": "cover",
    "sourceUrl": "https://redesign-development-website-perusa.vercel.app/products"
  },
  {
    "id": "ap-03-keranjang-industri-t-25",
    "name": "Keranjang Industri T-25",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "keranjang-industri",
    "subCategoryLabel": "Keranjang Industri",
    "material": "PP / HDPE",
    "entity": "CV Asia & PT Asia Plastik",
    "companyKey": "CV Asia & PT Asia Plastik",
    "dimensions": "620 X 430 X 250 MM",
    "weight": "1,82 KG",
    "description": "Keranjang Plastik Industri T-25 dari Asia Plastik adalah solusi ideal untuk kebutuhan penyimpanan dan distribusi dalam berbagai sektor industri. Terbuat dari bahan plastik berkualitas tinggi, keranjang ini kokoh, tahan lama, dan mampu menahan beban berat. Didesain dengan ventilasi optimal untuk menjaga sirkulasi udara, T-25 sangat cocok digunakan di pabrik, gudang, maupun pasar tradisional. Ukurannya yang efisien memudahkan penumpukan dan pengangkutan, menjadikannya pilihan praktis dan ekonomis bagi bisnis Anda.",
    "image": "/images/produk-entitas/asiaplastik/03-keranjang-industri-t-25.webp",
    "imageFit": "cover",
    "sourceUrl": "https://redesign-development-website-perusa.vercel.app/products"
  },
  {
    "id": "ap-04-keranjang-industri-besar",
    "name": "Keranjang Industri Besar",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "keranjang-industri",
    "subCategoryLabel": "Keranjang Industri",
    "material": "PP / HDPE",
    "entity": "CV Asia & PT Asia Plastik",
    "companyKey": "CV Asia & PT Asia Plastik",
    "dimensions": "620 X 430 X 320 MM",
    "weight": "2,25 KG",
    "description": "Keranjang Plastik Industri Besar (Tinggi 32 cm) dari Asia Plastik dirancang untuk memenuhi kebutuhan penyimpanan dan distribusi dalam skala besar. Terbuat dari material plastik berkualitas tinggi yang kuat dan tahan lama, keranjang ini ideal untuk penggunaan di lingkungan industri, pertanian, maupun logistik. Dengan tinggi 32 cm, kapasitasnya besar namun tetap mudah ditata dan ditumpuk, menjadikannya solusi efisien untuk pengelolaan barang dalam jumlah banyak.",
    "image": "/images/produk-entitas/asiaplastik/04-keranjang-industri-besar.webp",
    "imageFit": "cover",
    "sourceUrl": "https://redesign-development-website-perusa.vercel.app/products"
  },
  {
    "id": "ap-05-keranjang-tertutup",
    "name": "Keranjang Tertutup",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "keranjang-industri",
    "subCategoryLabel": "Keranjang Industri",
    "material": "PP / HDPE",
    "entity": "CV Asia & PT Asia Plastik",
    "companyKey": "CV Asia & PT Asia Plastik",
    "dimensions": "430 X 620 X 320 MM",
    "weight": "2,5 KG",
    "description": "Keranjang Plastik Industri Besar Tertutup dari Asia Plastik merupakan pilihan tepat untuk kebutuhan penyimpanan yang aman dan terlindungi. Dengan desain sisi-sisi tertutup, keranjang ini menjaga isi tetap terlindungi dari debu dan kotoran, cocok untuk menyimpan barang kecil maupun bahan sensitif. Terbuat dari plastik berkualitas tinggi yang kokoh dan tahan lama, keranjang ini ideal digunakan di industri manufaktur, pergudangan, hingga distribusi logistik. Desain ergonomisnya juga memudahkan penataan dan pengangkutan.",
    "image": "/images/produk-entitas/asiaplastik/05-keranjang-tertutup.webp",
    "imageFit": "cover",
    "sourceUrl": "https://redesign-development-website-perusa.vercel.app/products"
  },
  {
    "id": "ap-06-keranjang-industri-t-38",
    "name": "Keranjang Industri T-38",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "keranjang-industri",
    "subCategoryLabel": "Keranjang Industri",
    "material": "PP / HDPE",
    "entity": "CV Asia & PT Asia Plastik",
    "companyKey": "CV Asia & PT Asia Plastik",
    "dimensions": "620 X 430 X 380 MM",
    "weight": "2,3 KG",
    "description": "Keranjang Industri Plastik T-38 adalah varian terbesar dari lini keranjang industri Asia Plastik, dirancang khusus untuk memenuhi kebutuhan penyimpanan dan distribusi dalam volume besar. Terbuat dari bahan plastik berkualitas tinggi yang kuat dan tahan lama, T-38 ideal digunakan di sektor industri, pergudangan, dan logistik. Kapasitas ekstra besar dan konstruksi yang kokoh menjadikannya solusi efisien untuk mengangkut barang berat maupun dalam jumlah banyak, dengan tetap mengutamakan kemudahan dalam penataan dan pemindahan.",
    "image": "/images/produk-entitas/asiaplastik/06-keranjang-industri-t-38.webp",
    "imageFit": "cover",
    "sourceUrl": "https://redesign-development-website-perusa.vercel.app/products"
  },
  {
    "id": "ap-07-days-old-chicken-box",
    "name": "Days Old Chicken Box",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "keranjang-industri",
    "subCategoryLabel": "Keranjang Industri",
    "material": "PP / HDPE",
    "entity": "CV Asia & PT Asia Plastik",
    "companyKey": "CV Asia & PT Asia Plastik",
    "dimensions": "668 X 495 X 145 MM",
    "weight": "2,07 KG",
    "description": "Days Old Chicken Box dari Asia Plastik adalah keranjang khusus yang dirancang untuk transportasi ayam (DOC) dengan aman dan nyaman. Terbuat dari bahan plastik yang kuat, higienis, dan mudah dibersihkan, keranjang ini memiliki ventilasi optimal untuk menjaga sirkulasi udara dan kesehatan ayam selama pengiriman. Desainnya yang ergonomis dan kokoh menjadikannya pilihan ideal bagi peternak dan distributor unggas profesional.",
    "image": "/images/produk-entitas/asiaplastik/07-days-old-chicken-box.webp",
    "imageFit": "cover",
    "sourceUrl": "https://redesign-development-website-perusa.vercel.app/products"
  },
  {
    "id": "ap-08-box-lipat",
    "name": "Box Lipat",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "box-lipat",
    "subCategoryLabel": "Box Lipat",
    "material": "PP",
    "entity": "CV Asia & PT Asia Plastik",
    "companyKey": "CV Asia & PT Asia Plastik",
    "dimensions": "400 X 600 X 320 MM",
    "weight": "2,6 KG",
    "description": "Box Lipat Plastik dari Asia Plastik adalah solusi penyimpanan inovatif yang mengutamakan efisiensi dan kepraktisan. Dirancang dengan sistem lipat yang mudah digunakan, keranjang ini dapat dilipat saat tidak digunakan untuk menghemat ruang penyimpanan. Terbuat dari bahan plastik berkualitas tinggi yang kokoh dan tahan lama, box ini cocok untuk kebutuhan industri, logistik, maupun penggunaan sehari-hari. Desain modern dan fungsional menjadikannya pilihan tepat untuk penyimpanan cerdas di era praktis dan dinamis.",
    "image": "/images/produk-entitas/asiaplastik/08-box-lipat.webp",
    "imageFit": "cover",
    "sourceUrl": "https://redesign-development-website-perusa.vercel.app/products"
  },
  {
    "id": "ap-09-box-lipat-lubang",
    "name": "Box Lipat Lubang",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "box-lipat",
    "subCategoryLabel": "Box Lipat",
    "material": "PP",
    "entity": "CV Asia & PT Asia Plastik",
    "companyKey": "CV Asia & PT Asia Plastik",
    "dimensions": "400 X 600 X 320 MM",
    "weight": "2,6 KG",
    "description": "Box Lipat Plastik Berlubang Samping dari Asia Plastik adalah keranjang serbaguna dengan desain inovatif yang dapat dilipat untuk menghemat ruang penyimpanan. Dilengkapi lubang di sisi kanan dan kiri untuk sirkulasi udara serta kemudahan saat diangkat, box ini ideal untuk kebutuhan distribusi, penyimpanan, maupun display produk. Terbuat dari plastik berkualitas tinggi yang kokoh dan tahan lama, produk ini menawarkan solusi praktis dan modern untuk berbagai keperluan industri maupun sehari-hari.",
    "image": "/images/produk-entitas/asiaplastik/09-box-lipat-lubang.webp",
    "imageFit": "cover",
    "sourceUrl": "https://redesign-development-website-perusa.vercel.app/products"
  },
  {
    "id": "ap-10-kerucut-lalu-lintas-50-cm",
    "name": "Kerucut Lalu Lintas 50 CM",
    "category": "Infrastruktur & Keselamatan Jalan",
    "subCategoryId": "blok-lalu-lintas",
    "subCategoryLabel": "Blok Lalu Lintas dan Kerucut Lalu Lintas",
    "material": "HDPE / PVC",
    "entity": "CV Asia & PT Asia Plastik",
    "companyKey": "CV Asia & PT Asia Plastik",
    "dimensions": "300 X 300 X 500 MM",
    "weight": "1,8 KG",
    "description": "Kerucut Lalu Lintas 50 cm (Traffic Cone 50 cm) dari Asia Plastik dirancang khusus untuk manajemen lalu lintas jalan, pembatas zonasi area proyek, serta pengamanan area parkir. Dibuat dari material komposit plastik dan karet berkualitas tinggi yang fleksibel, tahan benturan, serta tidak mudah pecah saat tertabrak kendaraan. Dilengkapi dengan dua lapis stiker reflektif prismatik berdaya pantul tinggi untuk visibilitas maksimal di malam hari dan kondisi cuaca ekstrem. Alas dasar persegi yang stabil memberikan daya tahan terhadap hembusan angin jalan raya.",
    "image": "/images/produk-entitas/asiaplastik/10-kerucut-lalu-lintas-50-cm.webp",
    "imageFit": "cover",
    "sourceUrl": "https://redesign-development-website-perusa.vercel.app/products"
  },
  {
    "id": "ap-11-road-barrier-traffic-block",
    "name": "Road Barrier / Traffic Block",
    "category": "Infrastruktur & Keselamatan Jalan",
    "subCategoryId": "blok-lalu-lintas",
    "subCategoryLabel": "Blok Lalu Lintas dan Kerucut Lalu Lintas",
    "material": "HDPE",
    "entity": "CV Asia & PT Asia Plastik",
    "companyKey": "CV Asia & PT Asia Plastik",
    "dimensions": "1180 X 495 X 780 MM",
    "weight": "16 - 17 KG",
    "description": "Traffic Block / Road Barrier Plastik dari Asia Plastik adalah pembatas jalan portabel berstandar industri yang dirancang untuk rekayasa lalu lintas, pembatas jalur jalan raya, serta pengamanan zona konstruksi. Diproduksi dari bahan HDPE (High Density Polyethylene) murni yang tahan cuaca tropis, radiasi UV, dan benturan keras kendaraan. Dilengkapi lubang pengisian (inlet) untuk air atau pasir guna memberikan bobot serta stabilitas kokoh saat dipasang di lapangan, pengait interkoneksi antar-blok, dan stiker reflektif panah pengarah chevron untuk visibilitas optimal.",
    "image": "/images/produk-entitas/asiaplastik/11-road-barrier-traffic-block.webp",
    "imageFit": "cover",
    "sourceUrl": "https://redesign-development-website-perusa.vercel.app/products"
  },
  {
    "id": "ap-12-kerucut-lalu-lintas-standar-ring-top",
    "name": "Kerucut Lalu Lintas Standar (Ring Top)",
    "category": "Infrastruktur & Keselamatan Jalan",
    "subCategoryId": "blok-lalu-lintas",
    "subCategoryLabel": "Blok Lalu Lintas dan Kerucut Lalu Lintas",
    "material": "HDPE / PVC",
    "entity": "CV Asia & PT Asia Plastik",
    "companyKey": "CV Asia & PT Asia Plastik",
    "dimensions": "500 X 500 X 750 MM",
    "weight": "3,0 KG",
    "description": "Kerucut Lalu Lintas Standar Ring Top dari Asia Plastik merupakan traffic cone spesifikasi berat (heavy duty) dengan alas lebar 500 x 500 mm untuk stabilitas maksimal di area jalan bertrafik tinggi dan berangin kencang. Terbuat dari material karet (rubber) sintetis berkualitas yang lentur, tahan tekanan, dan anti penyok saat terlindas. Dilengkapi lubang cincin (ring top) pada bagian ujung atas yang memudahkan pemasangan rantai pembatas, tali barikade, atau lampu peringatan (warning light), serta dua garis pita reflektif sarang lebah untuk visibilitas optimal.",
    "image": "/images/produk-entitas/asiaplastik/12-kerucut-lalu-lintas-standar-ring-top.webp",
    "imageFit": "cover",
    "sourceUrl": "https://redesign-development-website-perusa.vercel.app/products"
  },
  {
    "id": "ap-13-botol-pupuk-pet-100-cc",
    "name": "Botol Pupuk PET 100 CC",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "botol-pupuk-pet",
    "subCategoryLabel": "Botol Pupuk PET",
    "material": "PET",
    "entity": "CV Asia & PT Asia Plastik",
    "companyKey": "CV Asia & PT Asia Plastik",
    "dimensions": "DIAMETER 47,2 MM - TINGGI 96 MM",
    "weight": "23 GR",
    "description": "Botol kecil berbahan PET berkualitas untuk pupuk cair atau nutrisi tanaman dalam skala kecil. Desainnya yang ringkas sangat ideal untuk produk sampel atau kemasan ritel, dengan material yang memastikan keamanan dan keawetan cairan di dalamnya.",
    "image": "/images/produk-entitas/asiaplastik/13-botol-pupuk-pet-100-cc.webp",
    "imageFit": "cover",
    "sourceUrl": "https://redesign-development-website-perusa.vercel.app/products"
  },
  {
    "id": "ap-14-botol-pupuk-pet-250-cc",
    "name": "Botol Pupuk PET 250 CC",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "botol-pupuk-pet",
    "subCategoryLabel": "Botol Pupuk PET",
    "material": "PET",
    "entity": "CV Asia & PT Asia Plastik",
    "companyKey": "CV Asia & PT Asia Plastik",
    "dimensions": "DIAMETER 65,5 MM - TINGGI 133 MM",
    "weight": "30 GR",
    "description": "Dirancang untuk kebutuhan pertanian dalam kemasan sedang, botol ini ideal untuk produk pupuk cair. Material PET memberikan tingkat kejernihan dan ketahanan yang baik terhadap bahan kimia pertanian, menjaga kualitas produk Anda hingga ke tangan konsumen.",
    "image": "/images/produk-entitas/asiaplastik/14-botol-pupuk-pet-250-cc.webp",
    "imageFit": "cover",
    "sourceUrl": "https://redesign-development-website-perusa.vercel.app/products"
  },
  {
    "id": "ap-15-botol-pupuk-pet-250-cc-with-lining",
    "name": "Botol Pupuk PET 250 CC with Lining",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "botol-pupuk-pet",
    "subCategoryLabel": "Botol Pupuk PET",
    "material": "PET",
    "entity": "CV Asia & PT Asia Plastik",
    "companyKey": "CV Asia & PT Asia Plastik",
    "dimensions": "DIAMETER 65,5 MM - TINGGI 133 MM",
    "weight": "30 GR",
    "description": "Alternatif bentuk botol 250 cc dengan desain bergaris (lining) untuk memberikan cengkeraman yang lebih baik dan tampilan estetika yang berbeda. Botol ini mempertahankan standar kualitas PET yang kuat dan aman untuk berbagai formulasi pupuk cair.",
    "image": "/images/produk-entitas/asiaplastik/15-botol-pupuk-pet-250-cc-with-lining.webp",
    "imageFit": "cover",
    "sourceUrl": "https://redesign-development-website-perusa.vercel.app/products"
  },
  {
    "id": "ap-16-botol-pupuk-pet-500-cc-natural",
    "name": "Botol Pupuk PET 500 CC Natural",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "botol-pupuk-pet",
    "subCategoryLabel": "Botol Pupuk PET",
    "material": "PET",
    "entity": "CV Asia & PT Asia Plastik",
    "companyKey": "CV Asia & PT Asia Plastik",
    "dimensions": "DIAMETER 76 MM - TINGGI 167 MM",
    "weight": "55 GR",
    "description": "Botol pupuk setengah liter berbahan PET kokoh, cocok untuk pupuk cair dan produk pertanian. Warna naturalnya memudahkan pengguna untuk melihat sisa volume cairan, sementara ketebalannya menjamin keamanan selama proses distribusi.",
    "image": "/images/produk-entitas/asiaplastik/16-botol-pupuk-pet-500-cc-natural.webp",
    "imageFit": "cover",
    "sourceUrl": "https://redesign-development-website-perusa.vercel.app/products"
  },
  {
    "id": "ap-17-botol-pupuk-pet-1-liter-natural",
    "name": "Botol Pupuk PET 1 Liter Natural",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "botol-pupuk-pet",
    "subCategoryLabel": "Botol Pupuk PET",
    "material": "PET",
    "entity": "CV Asia & PT Asia Plastik",
    "companyKey": "CV Asia & PT Asia Plastik",
    "dimensions": "DIAMETER 95 MM - TINGGI 216 MM",
    "weight": "55 GR",
    "description": "Ukuran besar untuk kebutuhan distribusi pupuk cair dalam volume lebih banyak. Botol ini ringan namun sangat kuat, dirancang khusus untuk menahan tekanan dan benturan, menjadikannya kemasan andalan untuk produk pertanian komersial.",
    "image": "/images/produk-entitas/asiaplastik/17-botol-pupuk-pet-1-liter-natural.webp",
    "imageFit": "cover",
    "sourceUrl": "https://redesign-development-website-perusa.vercel.app/products"
  },
  {
    "id": "ap-18-botol-pet-100-cc-with-pump",
    "name": "Botol PET 100 CC with Pump",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "kosmetik",
    "subCategoryLabel": "Kosmetik",
    "material": "PET",
    "entity": "CV Asia & PT Asia Plastik",
    "companyKey": "CV Asia & PT Asia Plastik",
    "dimensions": "DIAMETER 47,60 MM - TINGGI 104 MM",
    "weight": "28 GR",
    "description": "Botol Kosmetik PET 100 CC dari Asia Plastik dilengkapi dengan foam pump yang praktis dan higienis, ideal untuk produk perawatan wajah seperti facial wash atau sabun cair. Terbuat dari bahan PET berkualitas, botol ini ringan, kuat, dan tampil elegan dengan desain modern, cocok untuk brand kosmetik yang mengutamakan tampilan profesional dan kemudahan penggunaan.",
    "image": "/images/produk-entitas/asiaplastik/18-botol-pet-100-cc-with-pump.webp",
    "imageFit": "cover",
    "sourceUrl": "https://redesign-development-website-perusa.vercel.app/products"
  },
  {
    "id": "ap-19-botol-pet-gold-300-cc-with-pump",
    "name": "Botol PET Gold 300 CC with Pump",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "kosmetik",
    "subCategoryLabel": "Kosmetik",
    "material": "PET",
    "entity": "CV Asia & PT Asia Plastik",
    "companyKey": "CV Asia & PT Asia Plastik",
    "dimensions": "DIAMETER 60 MM - TINGGI 138 MM",
    "weight": "30 GR",
    "description": "Botol PET 300 CC dengan tutup pump dari Asia Plastik cocok untuk berbagai produk cair, termasuk kosmetik seperti lotion, serum tubuh, atau toner. Terbuat dari bahan PET yang bening, ringan, dan tahan lama, botol ini tampil elegan dan profesional. Dilengkapi dengan pump yang praktis dan higienis, sangat ideal untuk kemasan produk skincare dan personal care.",
    "image": "/images/produk-entitas/asiaplastik/19-botol-pet-gold-300-cc-with-pump.webp",
    "imageFit": "cover",
    "sourceUrl": "https://redesign-development-website-perusa.vercel.app/products"
  },
  {
    "id": "ap-20-botol-pet-500-ml-with-pump",
    "name": "Botol PET 500 ML with Pump",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "kosmetik",
    "subCategoryLabel": "Kosmetik",
    "material": "PET",
    "entity": "CV Asia & PT Asia Plastik",
    "companyKey": "CV Asia & PT Asia Plastik",
    "dimensions": "DIAMETER 76 MM - TINGGI 167 MM",
    "weight": "55 GR",
    "description": "Botol PET 500 ml transparan dengan tutup pump dari Asia Plastik ideal untuk produk cair berukuran besar seperti sabun mandi, sampo, hand sanitizer, atau skincare tubuh. Terbuat dari bahan PET yang kuat dan jernih, botol ini menampilkan isi produk dengan menarik sekaligus menjaga kualitasnya. Dilengkapi pump yang praktis dan higienis, cocok untuk kebutuhan industri kosmetik, perawatan pribadi, maupun rumah tangga.",
    "image": "/images/produk-entitas/asiaplastik/20-botol-pet-500-ml-with-pump.webp",
    "imageFit": "cover",
    "sourceUrl": "https://redesign-development-website-perusa.vercel.app/products"
  },
  {
    "id": "ap-21-botol-minyak-goreng-pet-2-liter-ulir",
    "name": "Botol Minyak Goreng PET 2 Liter Ulir",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "botol-minyak-goreng",
    "subCategoryLabel": "Botol Minyak Goreng",
    "material": "PET",
    "entity": "CV Asia & PT Asia Plastik",
    "companyKey": "CV Asia & PT Asia Plastik",
    "dimensions": "320 X 102 X 102 MM",
    "weight": "38 GR",
    "description": "Botol PET Minyak Goreng 2 Liter kemasan volume tinggi untuk pasar grosir dan distribusi luas. Struktur kokoh, tahan tekanan, dan hemat ruang penyimpanan.",
    "image": "/images/produk-entitas/asiaplastik/21-botol-minyak-goreng-pet-2-liter-ulir.webp",
    "imageFit": "cover",
    "sourceUrl": "https://redesign-development-website-perusa.vercel.app/products"
  },
  {
    "id": "ap-22-botol-minyak-goreng-pet-1-5-liter",
    "name": "Botol Minyak Goreng PET 1,5 Liter",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "botol-minyak-goreng",
    "subCategoryLabel": "Botol Minyak Goreng",
    "material": "PET",
    "entity": "CV Asia & PT Asia Plastik",
    "companyKey": "CV Asia & PT Asia Plastik",
    "dimensions": "255 X 98 X 82 MM",
    "weight": "32 GR",
    "description": "Botol PET Minyak Goreng 1,5 Liter kapasitas lebih besar untuk meningkatkan efisiensi distribusi. Cocok untuk pengisian otomatis dan penggunaan skala industri.",
    "image": "/images/produk-entitas/asiaplastik/22-botol-minyak-goreng-pet-1-5-liter.webp",
    "imageFit": "cover",
    "sourceUrl": "https://redesign-development-website-perusa.vercel.app/products"
  },
  {
    "id": "ap-23-botol-minyak-goreng-pet-1-liter-a",
    "name": "Botol Minyak Goreng PET 1 Liter A",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "botol-minyak-goreng",
    "subCategoryLabel": "Botol Minyak Goreng",
    "material": "PET",
    "entity": "CV Asia & PT Asia Plastik",
    "companyKey": "CV Asia & PT Asia Plastik",
    "dimensions": "261,5 X 72,2 X 72,2 MM",
    "weight": "28 GR",
    "description": "Botol PET Minyak Goreng 1 Liter standar industri untuk distribusi minyak goreng. Tersedia dalam desain ergonomis dan siap memenuhi kebutuhan produksi massal.",
    "image": "/images/produk-entitas/asiaplastik/23-botol-minyak-goreng-pet-1-liter-a.webp",
    "imageFit": "cover",
    "sourceUrl": "https://redesign-development-website-perusa.vercel.app/products"
  },
  {
    "id": "ap-24-botol-minyak-goreng-pet-900-ml",
    "name": "Botol Minyak Goreng PET 900 ML",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "botol-minyak-goreng",
    "subCategoryLabel": "Botol Minyak Goreng",
    "material": "PET",
    "entity": "CV Asia & PT Asia Plastik",
    "companyKey": "CV Asia & PT Asia Plastik",
    "dimensions": "257 X 70 X 70 MM",
    "weight": "28 GR",
    "description": "Botol PET Minyak Goreng 900 ml hampir setara 1 liter, ideal untuk efisiensi logistik dan distribusi retail. Kuat, aman, dan memiliki tampilan yang profesional di rak penjualan.",
    "image": "/images/produk-entitas/asiaplastik/24-botol-minyak-goreng-pet-900-ml.webp",
    "imageFit": "cover",
    "sourceUrl": "https://redesign-development-website-perusa.vercel.app/products"
  },
  {
    "id": "ap-25-botol-minyak-goreng-pet-800-ml",
    "name": "Botol Minyak Goreng PET 800 ML",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "botol-minyak-goreng",
    "subCategoryLabel": "Botol Minyak Goreng",
    "material": "PET",
    "entity": "CV Asia & PT Asia Plastik",
    "companyKey": "CV Asia & PT Asia Plastik",
    "dimensions": "255 X 66 X 66 MM",
    "weight": "28 GR",
    "description": "Botol PET Minyak Goreng 800 ml cocok untuk kebutuhan pengemasan skala menengah. Stabil secara struktur dan kompatibel dengan berbagai jenis tutup dan mesin filling.",
    "image": "/images/produk-entitas/asiaplastik/25-botol-minyak-goreng-pet-800-ml.webp",
    "imageFit": "cover",
    "sourceUrl": "https://redesign-development-website-perusa.vercel.app/products"
  },
  {
    "id": "ap-26-botol-minyak-goreng-pet-620-ml",
    "name": "Botol Minyak Goreng PET 620 ML",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "botol-minyak-goreng",
    "subCategoryLabel": "Botol Minyak Goreng",
    "material": "PET",
    "entity": "CV Asia & PT Asia Plastik",
    "companyKey": "CV Asia & PT Asia Plastik",
    "dimensions": "250 X 65 X 65 MM",
    "weight": "28 GR",
    "description": "Botol PET Minyak Goreng 620 ml, ukuran menengah yang ideal untuk pasar retail modern. Desain ergonomis dan material PET berkualitas tinggi menjamin keamanan produk selama pengiriman.",
    "image": "/images/produk-entitas/asiaplastik/26-botol-minyak-goreng-pet-620-ml.webp",
    "imageFit": "cover",
    "sourceUrl": "https://redesign-development-website-perusa.vercel.app/products"
  },
  {
    "id": "ap-27-botol-minyak-goreng-pet-250-ml",
    "name": "Botol Minyak Goreng PET 250 ML",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "botol-minyak-goreng",
    "subCategoryLabel": "Botol Minyak Goreng",
    "material": "PET",
    "entity": "CV Asia & PT Asia Plastik",
    "companyKey": "CV Asia & PT Asia Plastik",
    "dimensions": "152 X 47 X 47 MM",
    "weight": "11,5 GR",
    "description": "Botol PET Minyak Goreng 250 ml solusi efisien untuk sampel produk atau kemasan retail kecil. Ringan, kuat, dan mudah didistribusikan dalam jumlah besar.",
    "image": "/images/produk-entitas/asiaplastik/27-botol-minyak-goreng-pet-250-ml.webp",
    "imageFit": "cover",
    "sourceUrl": "https://redesign-development-website-perusa.vercel.app/products"
  },
  {
    "id": "ap-28-galon-pet-19-liter",
    "name": "Galon PET 19 Liter",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "beragam-kemasan-pet",
    "subCategoryLabel": "Beragam Kemasan PET",
    "material": "PET",
    "entity": "CV Asia & PT Asia Plastik",
    "companyKey": "CV Asia & PT Asia Plastik",
    "dimensions": "DIAMETER 270 MM - TINGGI 490 MM",
    "weight": "650 GR",
    "description": "Galon PET 19 Liter (5 Gallon) standar industri air minum dalam kemasan (AMDK) dan depot air minum isi ulang. Diproduksi dari material Virgin PET murni berstandar Food Grade, bebas BPA, dengan kejernihan kristal tinggi serta dinding ribbed kokoh yang tahan benturan dan tahan tumpuk untuk distribusi logistik skala besar.",
    "image": "/images/produk-entitas/asiaplastik/28-galon-pet-19-liter.webp",
    "imageFit": "cover",
    "sourceUrl": "https://redesign-development-website-perusa.vercel.app/products"
  },
  {
    "id": "ap-29-galon-pet-15-liter-with-handle",
    "name": "Galon PET 15 Liter with Handle",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "beragam-kemasan-pet",
    "subCategoryLabel": "Beragam Kemasan PET",
    "material": "PET",
    "entity": "CV Asia & PT Asia Plastik",
    "companyKey": "CV Asia & PT Asia Plastik",
    "dimensions": "DIAMETER 250 MM - TINGGI 410 MM",
    "weight": "450 GR",
    "description": "Galon PET 15 Liter dengan tutup pegangan (handle) ergonomis yang memudahkan pengangkatan dan mobilitas distribusi. Sangat ideal untuk kebutuhan air minum keluarga, perkantoran, maupun depot isi ulang modern dengan bahan PET food grade higienis dan tidak berbau.",
    "image": "/images/produk-entitas/asiaplastik/29-galon-pet-15-liter-with-handle.webp",
    "imageFit": "cover",
    "sourceUrl": "https://redesign-development-website-perusa.vercel.app/products"
  },
  {
    "id": "ap-30-galon-pet-kotak-5-liter-with-handle",
    "name": "Galon PET Kotak 5 Liter with Handle",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "beragam-kemasan-pet",
    "subCategoryLabel": "Beragam Kemasan PET",
    "material": "PET",
    "entity": "CV Asia & PT Asia Plastik",
    "companyKey": "CV Asia & PT Asia Plastik",
    "dimensions": "160 X 160 X 330 MM",
    "weight": "140 GR",
    "description": "Galon PET 5 Liter desain kotak hemat ruang (space-saving) dengan pegangan jinjing kokoh dan tutup ulir anti-bocor. Cocok untuk kemasan air minum higienis, minyak kelapa, sabun isi ulang, maupun produk cairan industri retail.",
    "image": "/images/produk-entitas/asiaplastik/30-galon-pet-kotak-5-liter-with-handle.webp",
    "imageFit": "cover",
    "sourceUrl": "https://redesign-development-website-perusa.vercel.app/products"
  },
  {
    "id": "ap-31-botol-pet-minuman-bulat-350-ml-500-ml",
    "name": "Botol PET Minuman Bulat 350 ML / 500 ML",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "beragam-kemasan-pet",
    "subCategoryLabel": "Beragam Kemasan PET",
    "material": "PET",
    "entity": "CV Asia & PT Asia Plastik",
    "companyKey": "CV Asia & PT Asia Plastik",
    "dimensions": "DIAMETER 65 MM - TINGGI 180 MM",
    "weight": "28 GR",
    "description": "Botol kemasan minuman PET silinder bulat dengan tutup ulir segel tamper-evident hitam. Didesain dengan kejernihan premium untuk memperlihatkan warna alami produk minuman segar seperti jus buah, kopi susu cold brew, teh tarik, susu kedelai, dan minuman kekinian.",
    "image": "/images/produk-entitas/asiaplastik/31-botol-pet-minuman-bulat-350-ml-500-ml.webp",
    "imageFit": "cover",
    "sourceUrl": "https://redesign-development-website-perusa.vercel.app/products"
  },
  {
    "id": "ap-32-botol-pet-sabun-cair-450-ml-push-pull-cap",
    "name": "Botol PET Sabun Cair 450 ML (Push Pull Cap)",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "beragam-kemasan-pet",
    "subCategoryLabel": "Beragam Kemasan PET",
    "material": "PET",
    "entity": "CV Asia & PT Asia Plastik",
    "companyKey": "CV Asia & PT Asia Plastik",
    "dimensions": "75 X 50 X 195 MM",
    "weight": "32 GR",
    "description": "Botol PET ergonomis dengan grip samping anti-slip dan tutup push-pull praktis yang presisi dalam mengatur aliran cairan. Sangat sesuai untuk kemasan produk pembersih rumah tangga, sabun cuci piring, sabun tangan cair, deterjen, dan pembersih higienis.",
    "image": "/images/produk-entitas/asiaplastik/32-botol-pet-sabun-cair-450-ml-push-pull-cap.webp",
    "imageFit": "cover",
    "sourceUrl": "https://redesign-development-website-perusa.vercel.app/products"
  },
  {
    "id": "ap-33-botol-pet-air-zam-zam-250-ml",
    "name": "Botol PET Air Zam-Zam 250 ML",
    "category": "Kemasan Minuman & F&B",
    "subCategoryId": "beragam-kemasan-pet",
    "subCategoryLabel": "Beragam Kemasan PET",
    "material": "PET",
    "entity": "CV Asia & PT Asia Plastik",
    "companyKey": "CV Asia & PT Asia Plastik",
    "dimensions": "DIAMETER 55 MM - TINGGI 135 MM",
    "weight": "22 GR",
    "description": "Botol PET 250 ml model ringkas dengan tutup ulir bersegel rapat dan leher kuat. Pilihan utama untuk kemasan air zam-zam oleh-oleh haji dan umroh, madu cair, jamu herbal, minyak habbatussauda, dan sirup konsentrat berkualitas.",
    "image": "/images/produk-entitas/asiaplastik/33-botol-pet-air-zam-zam-250-ml.webp",
    "imageFit": "cover",
    "sourceUrl": "https://redesign-development-website-perusa.vercel.app/products"
  },
  {
    "id": "ap-34-toples-pet-bumbu-200-ml-dengan-flip-top-shaker",
    "name": "Toples PET Bumbu 200 ML dengan Flip-Top Shaker",
    "category": "Toples & Kemasan Makanan",
    "subCategoryId": "beragam-kemasan-pet",
    "subCategoryLabel": "Beragam Kemasan PET",
    "material": "PET / PP",
    "entity": "CV Asia & PT Asia Plastik",
    "companyKey": "CV Asia & PT Asia Plastik",
    "dimensions": "DIAMETER 50 MM - TINGGI 115 MM",
    "weight": "24 GR",
    "description": "Toples silinder berbahan PET food grade jernih dilengkapi tutup shaker dwifungsi (lubang tabur bumbu halus dan bukaan tuang takar). Sangat cocok untuk mengemas garam dapur, lada bubuk, bumbu tabur instan, penyedap rasa, dan rempah-rempah kuliner.",
    "image": "/images/produk-entitas/asiaplastik/34-toples-pet-bumbu-200-ml-dengan-flip-top-shaker.webp",
    "imageFit": "cover",
    "sourceUrl": "https://redesign-development-website-perusa.vercel.app/products"
  },
  {
    "id": "ap-35-jerigen-27-liter",
    "name": "Jerigen 27 Liter",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "jerigen-hdpe",
    "subCategoryLabel": "Jerigen HDPE",
    "material": "HDPE",
    "entity": "CV Asia & PT Asia Plastik",
    "companyKey": "CV Asia & PT Asia Plastik",
    "dimensions": "291 X 232 X 497 MM",
    "weight": "1200 GR",
    "description": "Jerigen 27 liter merupakan pilihan terbaik untuk kebutuhan penyimpanan cairan dalam jumlah besar. Terbuat dari plastik berkualitas tinggi yang tebal dan kuat, jerigen ini dirancang untuk menampung cairan industri, bahan kimia, maupun kebutuhan distribusi air dan minyak dalam skala besar. Dengan kapasitas maksimal, jerigen ini cocok digunakan oleh industri, pabrik, maupun usaha distribusi.",
    "image": "/images/produk-entitas/asiaplastik/35-jerigen-27-liter.webp",
    "imageFit": "cover",
    "sourceUrl": "https://redesign-development-website-perusa.vercel.app/products"
  },
  {
    "id": "ap-36-jerigen-22-liter",
    "name": "Jerigen 22 Liter",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "jerigen-hdpe",
    "subCategoryLabel": "Jerigen HDPE",
    "material": "HDPE",
    "entity": "CV Asia & PT Asia Plastik",
    "companyKey": "CV Asia & PT Asia Plastik",
    "dimensions": "290 X 232 X 419,5 MM",
    "weight": "1200 GR",
    "description": "Ukuran 22 liter memberikan keseimbangan antara daya tampung besar dan kemudahan mobilitas. Jerigen ini praktis digunakan untuk usaha menengah, seperti penyimpanan air minum isi ulang, cairan pembersih, maupun kebutuhan pertanian. Bahan plastiknya tahan lama dan tidak mudah bocor, sehingga aman digunakan berulang kali.",
    "image": "/images/produk-entitas/asiaplastik/36-jerigen-22-liter.webp",
    "imageFit": "cover",
    "sourceUrl": "https://redesign-development-website-perusa.vercel.app/products"
  },
  {
    "id": "ap-37-jerigen-20-liter",
    "name": "Jerigen 20 Liter",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "jerigen-hdpe",
    "subCategoryLabel": "Jerigen HDPE",
    "material": "HDPE",
    "entity": "CV Asia & PT Asia Plastik",
    "companyKey": "CV Asia & PT Asia Plastik",
    "dimensions": "288 X 225 X 398,5 MM",
    "weight": "870 GR",
    "description": "Jerigen 20 liter adalah ukuran paling populer yang serbaguna untuk berbagai kebutuhan. Cocok untuk usaha depot air, industri makanan dan minuman, hingga penyimpanan cairan rumah tangga. Dengan desain ergonomis, jerigen ini mudah dibawa dan dipindahkan, meski berisi penuh.",
    "image": "/images/produk-entitas/asiaplastik/37-jerigen-20-liter.webp",
    "imageFit": "cover",
    "sourceUrl": "https://redesign-development-website-perusa.vercel.app/products"
  },
  {
    "id": "ap-38-jerigen-20-liter-mge",
    "name": "Jerigen 20 Liter MGE",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "jerigen-hdpe",
    "subCategoryLabel": "Jerigen HDPE",
    "material": "HDPE",
    "entity": "CV Asia & PT Asia Plastik",
    "companyKey": "CV Asia & PT Asia Plastik",
    "dimensions": "260 X 230 X 400 MM",
    "weight": "1000 GR",
    "description": "Varian MGE hadir dengan desain dan kekuatan ekstra untuk kebutuhan khusus. Jerigen ini dirancang lebih kokoh, sehingga sangat cocok digunakan dalam industri minyak goreng atau cairan yang membutuhkan keamanan lebih. Kapasitas besar dengan perlindungan ekstra membuatnya menjadi pilihan tepat untuk sektor profesional.",
    "image": "/images/produk-entitas/asiaplastik/38-jerigen-20-liter-mge.webp",
    "imageFit": "cover",
    "sourceUrl": "https://redesign-development-website-perusa.vercel.app/products"
  },
  {
    "id": "ap-39-jerigen-18-liter",
    "name": "Jerigen 18 Liter",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "jerigen-hdpe",
    "subCategoryLabel": "Jerigen HDPE",
    "material": "HDPE",
    "entity": "CV Asia & PT Asia Plastik",
    "companyKey": "CV Asia & PT Asia Plastik",
    "dimensions": "135 X 85 X 232 MM",
    "weight": "860 GR",
    "description": "Jerigen 18 liter adalah solusi praktis untuk kebutuhan penyimpanan cairan dalam kapasitas cukup besar, tetapi tetap hemat ruang. Cocok untuk usaha rumah tangga, pertanian, maupun keperluan sehari-hari. Dengan bahan plastik tebal, jerigen ini awet digunakan dalam jangka panjang.",
    "image": "/images/produk-entitas/asiaplastik/39-jerigen-18-liter.webp",
    "imageFit": "cover",
    "sourceUrl": "https://redesign-development-website-perusa.vercel.app/products"
  },
  {
    "id": "ap-40-jerigen-5-liter-lebar",
    "name": "Jerigen 5 Liter Lebar",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "jerigen-hdpe",
    "subCategoryLabel": "Jerigen HDPE",
    "material": "HDPE",
    "entity": "CV Asia & PT Asia Plastik",
    "companyKey": "CV Asia & PT Asia Plastik",
    "dimensions": "240 X 100 X 273 MM",
    "weight": "340 GR",
    "description": "Jerigen 5 liter lebar memiliki bentuk khusus yang lebih stabil dan mudah ditata. Kapasitas sedang membuatnya ideal untuk penyimpanan air, minyak, atau cairan pembersih dalam skala rumah tangga maupun usaha kecil. Desain lebar juga memudahkan penempatan dan penyimpanan.",
    "image": "/images/produk-entitas/asiaplastik/40-jerigen-5-liter-lebar.webp",
    "imageFit": "cover",
    "sourceUrl": "https://redesign-development-website-perusa.vercel.app/products"
  },
  {
    "id": "ap-41-jerigen-5-liter",
    "name": "Jerigen 5 Liter",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "jerigen-hdpe",
    "subCategoryLabel": "Jerigen HDPE",
    "material": "HDPE",
    "entity": "CV Asia & PT Asia Plastik",
    "companyKey": "CV Asia & PT Asia Plastik",
    "dimensions": "181 X 126 X 327 MM",
    "weight": "180 GR",
    "description": "Jerigen serbaguna dengan ukuran sedang ini menjadi pilihan favorit untuk pemakaian sehari-hari. Ringan, mudah dibawa, dan praktis digunakan untuk kebutuhan rumah tangga maupun usaha kecil, seperti kuliner, pertanian, atau perbengkelan.",
    "image": "/images/produk-entitas/asiaplastik/41-jerigen-5-liter.webp",
    "imageFit": "cover",
    "sourceUrl": "https://redesign-development-website-perusa.vercel.app/products"
  },
  {
    "id": "ap-42-jerigen-4-5-liter",
    "name": "Jerigen 4,5 Liter",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "jerigen-hdpe",
    "subCategoryLabel": "Jerigen HDPE",
    "material": "HDPE",
    "entity": "CV Asia & PT Asia Plastik",
    "companyKey": "CV Asia & PT Asia Plastik",
    "dimensions": "180 X 120 X 320 MM",
    "weight": "180 GR",
    "description": "Dengan kapasitas hampir sama dengan jerigen 5 liter, jerigen 4,5 liter hadir dengan desain ringkas yang membuatnya lebih mudah disimpan. Cocok untuk cairan rumah tangga, kebutuhan traveling, maupun untuk usaha yang memerlukan kemasan sedang.",
    "image": "/images/produk-entitas/asiaplastik/42-jerigen-4-5-liter.webp",
    "imageFit": "cover",
    "sourceUrl": "https://redesign-development-website-perusa.vercel.app/products"
  },
  {
    "id": "ap-43-jerigen-4-liter",
    "name": "Jerigen 4 Liter",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "jerigen-hdpe",
    "subCategoryLabel": "Jerigen HDPE",
    "material": "HDPE",
    "entity": "CV Asia & PT Asia Plastik",
    "companyKey": "CV Asia & PT Asia Plastik",
    "dimensions": "193 X 123 X 291 MM",
    "weight": "170 GR",
    "description": "Jerigen 4 liter dirancang dengan kapasitas pas untuk kebutuhan industri dan rumah tangga, seperti menyimpan air, minyak, maupun cairan pembersih. Ukurannya yang tidak terlalu besar membuatnya mudah dibawa dan digunakan siapa saja.",
    "image": "/images/produk-entitas/asiaplastik/43-jerigen-4-liter.webp",
    "imageFit": "cover",
    "sourceUrl": "https://redesign-development-website-perusa.vercel.app/products"
  },
  {
    "id": "ap-44-jerigen-2-liter",
    "name": "Jerigen 2 Liter",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "jerigen-hdpe",
    "subCategoryLabel": "Jerigen HDPE",
    "material": "HDPE",
    "entity": "CV Asia & PT Asia Plastik",
    "companyKey": "CV Asia & PT Asia Plastik",
    "dimensions": "135 X 85 X 232 MM",
    "weight": "99,6 GR",
    "description": "Jerigen ukuran 2 liter adalah pilihan praktis untuk penyimpanan cairan dalam jumlah kecil hingga sedang. Mudah dibawa bepergian, cocok untuk pemakaian pribadi, usaha kecil, atau kebutuhan harian.",
    "image": "/images/produk-entitas/asiaplastik/44-jerigen-2-liter.webp",
    "imageFit": "cover",
    "sourceUrl": "https://redesign-development-website-perusa.vercel.app/products"
  },
  {
    "id": "ap-45-jerigen-1-8-liter",
    "name": "Jerigen 1,8 Liter",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "jerigen-hdpe",
    "subCategoryLabel": "Jerigen HDPE",
    "material": "HDPE",
    "entity": "CV Asia & PT Asia Plastik",
    "companyKey": "CV Asia & PT Asia Plastik",
    "dimensions": "142 X 86 X 236 MM",
    "weight": "90 GR",
    "description": "Dengan kapasitas yang sedikit lebih kecil dari 2 liter, jerigen ini sangat praktis untuk penggunaan ringan. Cocok digunakan untuk cairan konsumsi maupun non-konsumsi, baik di rumah maupun untuk usaha sampel produk.",
    "image": "/images/produk-entitas/asiaplastik/45-jerigen-1-8-liter.webp",
    "imageFit": "cover",
    "sourceUrl": "https://redesign-development-website-perusa.vercel.app/products"
  },
  {
    "id": "ap-46-jerigen-1-liter-tinggi",
    "name": "Jerigen 1 Liter Tinggi",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "jerigen-hdpe",
    "subCategoryLabel": "Jerigen HDPE",
    "material": "HDPE",
    "entity": "CV Asia & PT Asia Plastik",
    "companyKey": "CV Asia & PT Asia Plastik",
    "dimensions": "89 X 64 X 225 MM",
    "weight": "72 GR",
    "description": "Desain ramping dan tinggi membuat jerigen ini lebih mudah disimpan dalam rak atau ruang terbatas. Cocok untuk cairan kemasan seperti minyak, gula cair, pembersih, atau cairan konsumsi dalam jumlah kecil.",
    "image": "/images/produk-entitas/asiaplastik/46-jerigen-1-liter-tinggi.webp",
    "imageFit": "cover",
    "sourceUrl": "https://redesign-development-website-perusa.vercel.app/products"
  },
  {
    "id": "ap-47-jerigen-1-liter-lebar",
    "name": "Jerigen 1 Liter Lebar",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "jerigen-hdpe",
    "subCategoryLabel": "Jerigen HDPE",
    "material": "HDPE",
    "entity": "CV Asia & PT Asia Plastik",
    "companyKey": "CV Asia & PT Asia Plastik",
    "dimensions": "128 X 71 X 178 MM",
    "weight": "65 GR",
    "description": "Berbeda dengan versi tinggi, jerigen 1 liter lebar memiliki bentuk lebih pendek dan stabil. Ideal untuk penggunaan sehari-hari, dengan kemudahan menuang cairan tanpa khawatir tumpah.",
    "image": "/images/produk-entitas/asiaplastik/47-jerigen-1-liter-lebar.webp",
    "imageFit": "cover",
    "sourceUrl": "https://redesign-development-website-perusa.vercel.app/products"
  },
  {
    "id": "ap-48-jerigen-500-ml",
    "name": "Jerigen 500 ML",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "jerigen-hdpe",
    "subCategoryLabel": "Jerigen HDPE",
    "material": "HDPE",
    "entity": "CV Asia & PT Asia Plastik",
    "companyKey": "CV Asia & PT Asia Plastik",
    "dimensions": "90 X 64,5 X 129,6 MM",
    "weight": "40 GR",
    "description": "Jerigen 500 ml adalah ukuran paling kecil dan sangat praktis untuk kebutuhan pribadi maupun produk sampel. Cocok digunakan untuk cairan rumah tangga, kosmetik cair, atau produk kemasan usaha kecil. Ringkas, ringan, dan mudah dibawa ke mana saja.",
    "image": "/images/produk-entitas/asiaplastik/48-jerigen-500-ml.webp",
    "imageFit": "cover",
    "sourceUrl": "https://redesign-development-website-perusa.vercel.app/products"
  },
  {
    "id": "ap-49-jerigen-32-5-liter-chemical-biru",
    "name": "Jerigen 32,5 Liter Chemical Biru",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "jerigen-chemical-hdpe",
    "subCategoryLabel": "Jerigen Chemical HDPE",
    "material": "HDPE",
    "entity": "CV Asia & PT Asia Plastik",
    "companyKey": "CV Asia & PT Asia Plastik",
    "dimensions": "345 X 272 X 443 MM",
    "weight": "1500 GR",
    "description": "Jerigen 32,5 liter didesain khusus untuk kebutuhan industri dengan kapasitas besar. Terbuat dari plastik HDPE berkualitas tinggi yang tahan terhadap bahan kimia agresif, jerigen ini ideal digunakan untuk penyimpanan maupun distribusi cairan kimia, bahan baku industri, atau cairan berbahaya. Dengan konstruksi tebal dan tutup yang rapat, produk ini menjamin keamanan isi dari kebocoran maupun kontaminasi.",
    "image": "/images/produk-entitas/asiaplastik/49-jerigen-32-5-liter-chemical-biru.webp",
    "imageFit": "cover",
    "sourceUrl": "https://redesign-development-website-perusa.vercel.app/products"
  },
  {
    "id": "ap-50-jerigen-30-kg-chemical-biru",
    "name": "Jerigen 30 KG Chemical Biru",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "jerigen-chemical-hdpe",
    "subCategoryLabel": "Jerigen Chemical HDPE",
    "material": "HDPE",
    "entity": "CV Asia & PT Asia Plastik",
    "companyKey": "CV Asia & PT Asia Plastik",
    "dimensions": "298 X 290 X 516 MM",
    "weight": "1400 GR",
    "description": "Jerigen 30 kg Chemical Blue merupakan pilihan utama untuk industri yang memerlukan wadah tangguh dalam menyimpan cairan kimia. Warna biru berfungsi sebagai identifikasi khusus untuk produk chemical dan membantu melindungi isi dari paparan cahaya. Dengan material yang kuat dan tahan lama, jerigen ini memastikan keamanan dalam transportasi maupun penyimpanan jangka panjang.",
    "image": "/images/produk-entitas/asiaplastik/50-jerigen-30-kg-chemical-biru.webp",
    "imageFit": "cover",
    "sourceUrl": "https://redesign-development-website-perusa.vercel.app/products"
  },
  {
    "id": "ap-51-jerigen-25-kg-chemical-biru",
    "name": "Jerigen 25 KG Chemical Biru",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "jerigen-chemical-hdpe",
    "subCategoryLabel": "Jerigen Chemical HDPE",
    "material": "HDPE",
    "entity": "CV Asia & PT Asia Plastik",
    "companyKey": "CV Asia & PT Asia Plastik",
    "dimensions": "295 X 290 X 455 MM",
    "weight": "1200 GR",
    "description": "Dengan kapasitas 25 kg, jerigen Chemical Blue ini praktis digunakan untuk kebutuhan distribusi dan penyimpanan bahan kimia dalam skala menengah. Terbuat dari plastik berkualitas tinggi, jerigen ini tahan terhadap berbagai jenis zat kimia, serta dilengkapi tutup rapat untuk mencegah kebocoran. Cocok untuk industri kimia, farmasi, hingga pertanian.",
    "image": "/images/produk-entitas/asiaplastik/51-jerigen-25-kg-chemical-biru.webp",
    "imageFit": "cover",
    "sourceUrl": "https://redesign-development-website-perusa.vercel.app/products"
  },
  {
    "id": "ap-52-jerigen-20-kg-chemical",
    "name": "Jerigen 20 KG Chemical",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "jerigen-chemical-hdpe",
    "subCategoryLabel": "Jerigen Chemical HDPE",
    "material": "HDPE",
    "entity": "CV Asia & PT Asia Plastik",
    "companyKey": "CV Asia & PT Asia Plastik",
    "dimensions": "287 X 287 X 381 MM",
    "weight": "900 GR",
    "description": "Jerigen 20 kg Chemical dirancang sebagai solusi wadah serbaguna untuk cairan kimia dengan kapasitas sedang. Desain ergonomis memudahkan pengangkutan, sementara material HDPE yang digunakan memberikan ketahanan optimal terhadap reaksi kimia. Aman digunakan untuk penyimpanan cairan pembersih, bahan industri, maupun produk berbasis kimia lainnya.",
    "image": "/images/produk-entitas/asiaplastik/52-jerigen-20-kg-chemical.webp",
    "imageFit": "cover",
    "sourceUrl": "https://redesign-development-website-perusa.vercel.app/products"
  },
  {
    "id": "ap-53-jerigen-oli-5-liter",
    "name": "Jerigen Oli 5 Liter",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "jerigen-oli",
    "subCategoryLabel": "Jerigen Oli",
    "material": "HDPE",
    "entity": "CV Asia & PT Asia Plastik",
    "companyKey": "CV Asia & PT Asia Plastik",
    "dimensions": "209 X 101 X 324,5 MM",
    "weight": "360 GR",
    "description": "Jerigen oli 5 liter dirancang khusus untuk kebutuhan industri pelumas maupun otomotif. Terbuat dari plastik berkualitas tinggi yang tahan terhadap cairan berminyak dan tidak mudah rusak, jerigen ini dilengkapi desain ergonomis dengan pegangan kokoh untuk memudahkan pemindahan. Kapasitas 5 liter sangat ideal untuk kemasan oli kendaraan pribadi hingga usaha bengkel.",
    "image": "/images/produk-entitas/asiaplastik/53-jerigen-oli-5-liter.webp",
    "imageFit": "cover",
    "sourceUrl": "https://redesign-development-website-perusa.vercel.app/products"
  },
  {
    "id": "ap-54-jerigen-oli-4-5-liter",
    "name": "Jerigen Oli 4,5 Liter",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "jerigen-oli",
    "subCategoryLabel": "Jerigen Oli",
    "material": "HDPE",
    "entity": "CV Asia & PT Asia Plastik",
    "companyKey": "CV Asia & PT Asia Plastik",
    "dimensions": "207,3 X 101,4 X 305,4 MM",
    "weight": "240 GR",
    "description": "Dengan kapasitas 4,5 liter, jerigen oli ini menawarkan ukuran yang lebih ringkas namun tetap cukup untuk kebutuhan distribusi dan penjualan oli. Bentuknya dirancang praktis dengan mulut jerigen yang pas untuk tuangan, sehingga memudahkan saat digunakan oleh konsumen maupun teknisi bengkel.",
    "image": "/images/produk-entitas/asiaplastik/54-jerigen-oli-4-5-liter.webp",
    "imageFit": "cover",
    "sourceUrl": "https://redesign-development-website-perusa.vercel.app/products"
  },
  {
    "id": "ap-55-jerigen-oli-4-liter",
    "name": "Jerigen Oli 4 Liter",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "jerigen-oli",
    "subCategoryLabel": "Jerigen Oli",
    "material": "HDPE",
    "entity": "CV Asia & PT Asia Plastik",
    "companyKey": "CV Asia & PT Asia Plastik",
    "dimensions": "209 X 101 X 287 MM",
    "weight": "240 GR",
    "description": "Jerigen oli 4 liter merupakan pilihan kemasan standar yang banyak digunakan untuk berbagai merek oli kendaraan. Ukurannya pas untuk sekali penggantian oli mobil, sementara bahan plastiknya tahan terhadap sifat pelumas dan menjaga kualitas isi tetap terjamin. Desain kokoh dengan tampilan profesional menjadikan jerigen ini cocok untuk produk oli kemasan premium.",
    "image": "/images/produk-entitas/asiaplastik/55-jerigen-oli-4-liter.webp",
    "imageFit": "cover",
    "sourceUrl": "https://redesign-development-website-perusa.vercel.app/products"
  },
  {
    "id": "ap-56-jerigen-lipat-5-liter",
    "name": "Jerigen Lipat 5 Liter",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "jerigen-lipat",
    "subCategoryLabel": "Jerigen Lipat",
    "material": "LDPE / HDPE",
    "entity": "CV Asia & PT Asia Plastik",
    "companyKey": "CV Asia & PT Asia Plastik",
    "dimensions": "205 X 181 X 181 MM",
    "weight": "140 GR",
    "description": "Jerigen lipat 5 liter ini terbuat dari bahan plastik LDPE (Low Density Polyethylene) yang fleksibel namun tetap kuat. Desain lipatnya membuat jerigen mudah disimpan saat tidak digunakan, sehingga sangat praktis untuk kebutuhan rumah tangga, perjalanan, camping, hingga darurat air.",
    "image": "/images/produk-entitas/asiaplastik/56-jerigen-lipat-5-liter.webp",
    "imageFit": "cover",
    "sourceUrl": "https://redesign-development-website-perusa.vercel.app/products"
  },
  {
    "id": "ap-57-botol-m-1-liter-panjang",
    "name": "Botol M 1 Liter Panjang",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "botol-hdpe",
    "subCategoryLabel": "Botol HDPE",
    "material": "HDPE",
    "entity": "CV Asia & PT Asia Plastik",
    "companyKey": "CV Asia & PT Asia Plastik",
    "dimensions": "DIAMETER 85 MM - TINGGI 230 MM",
    "weight": "80 GR",
    "description": "Botol HDPE 1 liter panjang hadir dengan desain ramping sehingga mudah disimpan dan ditangani. Cocok digunakan untuk cairan industri, pembersih rumah tangga, hingga kebutuhan laboratorium. Material HDPE membuat botol ini tahan terhadap bahan kimia ringan dan menjaga isi tetap aman.",
    "image": "/images/produk-entitas/asiaplastik/57-botol-m-1-liter-panjang.webp",
    "imageFit": "cover",
    "sourceUrl": "https://redesign-development-website-perusa.vercel.app/products"
  },
  {
    "id": "ap-58-botol-m-1000-mk-tutup-takar",
    "name": "Botol M 1000 MK Tutup Takar",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "botol-hdpe",
    "subCategoryLabel": "Botol HDPE",
    "material": "HDPE",
    "entity": "CV Asia & PT Asia Plastik",
    "companyKey": "CV Asia & PT Asia Plastik",
    "dimensions": "205 X 181 X 181 MM",
    "weight": "140 GR",
    "description": "Botol M1000 MK dilengkapi dengan tutup takar yang memudahkan pengguna dalam mengukur cairan sesuai kebutuhan. Ideal untuk produk kimia cair, deterjen, pembersih, maupun pupuk cair. Terbuat dari HDPE berkualitas tinggi yang kuat, tahan bocor, dan praktis digunakan.",
    "image": "/images/produk-entitas/asiaplastik/58-botol-m-1000-mk-tutup-takar.webp",
    "imageFit": "cover",
    "sourceUrl": "https://redesign-development-website-perusa.vercel.app/products"
  },
  {
    "id": "ap-59-botol-m-1000",
    "name": "Botol M 1000",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "botol-hdpe",
    "subCategoryLabel": "Botol HDPE",
    "material": "HDPE",
    "entity": "CV Asia & PT Asia Plastik",
    "companyKey": "CV Asia & PT Asia Plastik",
    "dimensions": "DIAMETER 98,5 MM - TINGGI 216 MM",
    "weight": "80 GR",
    "description": "Botol M1000 adalah pilihan serbaguna untuk berbagai aplikasi. Dengan kapasitas 1 liter, botol ini cocok untuk cairan pembersih, produk kimia, maupun kebutuhan industri lainnya. Desain ergonomis dan tutup rapat menjaga isi tetap aman saat penyimpanan maupun distribusi.",
    "image": "/images/produk-entitas/asiaplastik/59-botol-m-1000.webp",
    "imageFit": "cover",
    "sourceUrl": "https://redesign-development-website-perusa.vercel.app/products"
  },
  {
    "id": "ap-60-botol-kotak-0-5-kg",
    "name": "Botol Kotak 0,5 KG",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "botol-hdpe",
    "subCategoryLabel": "Botol HDPE",
    "material": "HDPE",
    "entity": "CV Asia & PT Asia Plastik",
    "companyKey": "CV Asia & PT Asia Plastik",
    "dimensions": "72,5 X 72,5 X 130 MM",
    "weight": "35 GR",
    "description": "Botol HDPE berbentuk kotak dengan kapasitas 0,5 kg ini praktis untuk produk cair maupun semi-cair. Desain kotak memudahkan penyusunan di rak atau gudang, serta efisien dalam distribusi. Cocok untuk kemasan kecil produk industri, farmasi, maupun rumah tangga.",
    "image": "/images/produk-entitas/asiaplastik/60-botol-kotak-0-5-kg.webp",
    "imageFit": "cover",
    "sourceUrl": "https://redesign-development-website-perusa.vercel.app/products"
  },
  {
    "id": "ap-61-botol-kotak-1-kg",
    "name": "Botol Kotak 1 KG",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "botol-hdpe",
    "subCategoryLabel": "Botol HDPE",
    "material": "HDPE",
    "entity": "CV Asia & PT Asia Plastik",
    "companyKey": "CV Asia & PT Asia Plastik",
    "dimensions": "89 X 89 X 161 MM",
    "weight": "75 GR",
    "description": "Dengan kapasitas lebih besar, botol kotak 1 kg memberikan fleksibilitas lebih untuk berbagai kebutuhan. Bentuk kotak menjadikannya mudah ditata, hemat ruang, dan efisien untuk pengiriman maupun penyimpanan berskala besar.",
    "image": "/images/produk-entitas/asiaplastik/61-botol-kotak-1-kg.webp",
    "imageFit": "cover",
    "sourceUrl": "https://redesign-development-website-perusa.vercel.app/products"
  },
  {
    "id": "ap-62-botol-bioclin",
    "name": "Botol Bioclin",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "botol-hdpe",
    "subCategoryLabel": "Botol HDPE",
    "material": "HDPE",
    "entity": "CV Asia & PT Asia Plastik",
    "companyKey": "CV Asia & PT Asia Plastik",
    "dimensions": "DIAMETER 87,5 MM - TINGGI 244 MM",
    "weight": "65 GR",
    "description": "Botol Bioclin didesain khusus untuk produk cairan pembersih dan desinfektan. Bentuknya ergonomis dengan leher botol yang memudahkan pemasangan tutup flip top atau trigger sprayer. HDPE yang digunakan menjamin ketahanan terhadap bahan kimia pembersih.",
    "image": "/images/produk-entitas/asiaplastik/62-botol-bioclin.webp",
    "imageFit": "cover",
    "sourceUrl": "https://redesign-development-website-perusa.vercel.app/products"
  },
  {
    "id": "ap-63-botol-lysol-1-liter",
    "name": "Botol Lysol 1 Liter",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "botol-hdpe",
    "subCategoryLabel": "Botol HDPE",
    "material": "HDPE",
    "entity": "CV Asia & PT Asia Plastik",
    "companyKey": "CV Asia & PT Asia Plastik",
    "dimensions": "DIAMETER 97,2 MM - TINGGI 200 MM",
    "weight": "110 GR",
    "description": "Botol ini cocok untuk kemasan cairan pembersih dan disinfektan rumah tangga maupun industri. Dengan kapasitas 1 liter, botol Lysol dibuat dari HDPE yang kuat, tahan benturan, dan aman untuk penyimpanan cairan berbasis kimia.",
    "image": "/images/produk-entitas/asiaplastik/63-botol-lysol-1-liter.webp",
    "imageFit": "cover",
    "sourceUrl": "https://redesign-development-website-perusa.vercel.app/products"
  },
  {
    "id": "ap-64-botol-hydro",
    "name": "Botol Hydro",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "botol-hdpe",
    "subCategoryLabel": "Botol HDPE",
    "material": "HDPE",
    "entity": "CV Asia & PT Asia Plastik",
    "companyKey": "CV Asia & PT Asia Plastik",
    "dimensions": "DIAMETER 82 MM - TINGGI 147 MM",
    "weight": "57,2 GR",
    "description": "Botol Hydro dirancang untuk produk cair seperti pupuk cair, nutrisi tanaman, maupun bahan kimia pertanian lainnya. Kapasitas ideal dan desain praktis menjadikan botol ini mudah dibawa, disimpan, dan digunakan.",
    "image": "/images/produk-entitas/asiaplastik/64-botol-hydro.webp",
    "imageFit": "cover",
    "sourceUrl": "https://redesign-development-website-perusa.vercel.app/products"
  },
  {
    "id": "ap-65-botol-500-cc-neck-24-mm-with-pump",
    "name": "Botol 500 CC Neck 24 MM with Pump",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "botol-hdpe",
    "subCategoryLabel": "Botol HDPE",
    "material": "HDPE",
    "entity": "CV Asia & PT Asia Plastik",
    "companyKey": "CV Asia & PT Asia Plastik",
    "dimensions": "DIAMETER 65,5 MM - TINGGI 133 MM",
    "weight": "53,4 GR",
    "description": "Botol HDPE kapasitas 500 cc ini dilengkapi dengan pump berleher 24 mm, ideal untuk cairan pembersih, sabun cair, sanitizer, atau produk kosmetik. Desainnya praktis, higienis, dan memudahkan pengeluaran isi secara terukur.",
    "image": "/images/produk-entitas/asiaplastik/65-botol-500-cc-neck-24-mm-with-pump.webp",
    "imageFit": "cover",
    "sourceUrl": "https://redesign-development-website-perusa.vercel.app/products"
  },
  {
    "id": "ap-66-botol-500-cc-neck-28-mm-with-pump",
    "name": "Botol 500 CC Neck 28 MM with Pump",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "botol-hdpe",
    "subCategoryLabel": "Botol HDPE",
    "material": "HDPE",
    "entity": "CV Asia & PT Asia Plastik",
    "companyKey": "CV Asia & PT Asia Plastik",
    "dimensions": "DIAMETER 74 MM - TINGGI 169 MM",
    "weight": "58,4 GR",
    "description": "Mirip dengan versi 24 mm, botol 500 cc ini menggunakan pump berleher 28 mm untuk cairan dengan viskositas lebih tinggi. Cocok untuk lotion, cairan pembersih, hingga produk kesehatan. Material HDPE membuatnya tahan lama dan aman digunakan.",
    "image": "/images/produk-entitas/asiaplastik/66-botol-500-cc-neck-28-mm-with-pump.webp",
    "imageFit": "cover",
    "sourceUrl": "https://redesign-development-website-perusa.vercel.app/products"
  },
  {
    "id": "ap-67-botol-oli-900-ml",
    "name": "Botol Oli 900 ML",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "botol-hdpe",
    "subCategoryLabel": "Botol HDPE",
    "material": "HDPE",
    "entity": "CV Asia & PT Asia Plastik",
    "companyKey": "CV Asia & PT Asia Plastik",
    "dimensions": "129,5 X 81,3 X 215,5 MM",
    "weight": "80 GR",
    "description": "Botol oli 900 ml hadir dengan desain khusus untuk cairan pelumas otomotif. Bentuk ergonomis memudahkan menuang, sementara HDPE yang digunakan menjamin ketahanan terhadap sifat kimia oli. Kapasitasnya pas untuk kebutuhan servis kendaraan roda dua maupun empat.",
    "image": "/images/produk-entitas/asiaplastik/67-botol-oli-900-ml.webp",
    "imageFit": "cover",
    "sourceUrl": "https://redesign-development-website-perusa.vercel.app/products"
  },
  {
    "id": "ap-68-botol-m-50-500-ml",
    "name": "Botol M 50-500 ML",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "botol-hdpe",
    "subCategoryLabel": "Botol HDPE",
    "material": "HDPE",
    "entity": "CV Asia & PT Asia Plastik",
    "companyKey": "CV Asia & PT Asia Plastik",
    "dimensions": "DIAMETER 36,5 S/D 70 MM - TINGGI 68,8 SD 181 MM",
    "weight": "9 - 40 GR",
    "description": "Botol plastik Seri M tersedia dalam berbagai ukuran mulai dari 50 ml, 100 ml, 250 ml, hingga 500 ml, sehingga fleksibel digunakan sesuai kebutuhan. Terbuat dari bahan plastik berkualitas tinggi yang aman, kuat, dan tahan lama.",
    "image": "/images/produk-entitas/asiaplastik/68-botol-m-50-500-ml.webp",
    "imageFit": "cover",
    "sourceUrl": "https://redesign-development-website-perusa.vercel.app/products"
  },
  {
    "id": "ap-69-kaleng-plastik-0-75-kg",
    "name": "Kaleng Plastik 0,75 KG",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "kaleng-pail-plastik",
    "subCategoryLabel": "Kaleng & Pail Plastik",
    "material": "PP / HDPE",
    "entity": "CV Asia & PT Asia Plastik",
    "companyKey": "CV Asia & PT Asia Plastik",
    "dimensions": "DIAMETER 114 MM - TINGGI 108,5 MM",
    "weight": "55 GR",
    "description": "Kaleng plastik 0,75 kg dirancang khusus sebagai wadah kemasan untuk industri cat dinding, plamir, wood polish, dan produk sejenisnya. Terbuat dari plastik berkualitas tinggi yang kuat dan tahan lama, kaleng ini menjaga isi tetap aman, tidak mudah bocor, serta memiliki tutup rapat untuk mencegah penguapan.",
    "image": "/images/produk-entitas/asiaplastik/69-kaleng-plastik-0-75-kg.webp",
    "imageFit": "cover",
    "sourceUrl": "https://redesign-development-website-perusa.vercel.app/products"
  },
  {
    "id": "ap-70-kaleng-plastik-1-kg",
    "name": "Kaleng Plastik 1 KG",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "kaleng-pail-plastik",
    "subCategoryLabel": "Kaleng & Pail Plastik",
    "material": "PP / HDPE",
    "entity": "CV Asia & PT Asia Plastik",
    "companyKey": "CV Asia & PT Asia Plastik",
    "dimensions": "DIAMETER 114 MM - TINGGI 132 MM",
    "weight": "58 GR",
    "description": "Ukuran Kaleng Plastik 1 kg sangat ideal untuk penjualan ritel hingga skala proyek kecil, dengan tutup rapat yang menjaga kualitas isi tetap konsisten hingga digunakan. Kaleng ini juga mudah dilabeli untuk branding produk sesuai kebutuhan industri.",
    "image": "/images/produk-entitas/asiaplastik/70-kaleng-plastik-1-kg.webp",
    "imageFit": "cover",
    "sourceUrl": "https://redesign-development-website-perusa.vercel.app/products"
  },
  {
    "id": "ap-71-pail-1-kg-mb2-natural",
    "name": "Pail 1 KG MB2 Natural",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "kaleng-pail-plastik",
    "subCategoryLabel": "Kaleng & Pail Plastik",
    "material": "PP / HDPE",
    "entity": "CV Asia & PT Asia Plastik",
    "companyKey": "CV Asia & PT Asia Plastik",
    "dimensions": "DIAMETER 132,2 MM - TINGGI 121,4 MM",
    "weight": "55 GR",
    "description": "Pail plastik 1 kg food grade dirancang aman untuk kemasan makanan seperti snack, kurma, bumbu, dan produk pangan lainnya. Terbuat dari plastik berkualitas tinggi yang tidak berbau, bebas racun, dan sudah memenuhi standar keamanan pangan.",
    "image": "/images/produk-entitas/asiaplastik/71-pail-1-kg-mb2-natural.webp",
    "imageFit": "cover",
    "sourceUrl": "https://redesign-development-website-perusa.vercel.app/products"
  },
  {
    "id": "ap-72-pail-1-kg-mb2-putih-susu",
    "name": "Pail 1 KG MB2 Putih Susu",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "kaleng-pail-plastik",
    "subCategoryLabel": "Kaleng & Pail Plastik",
    "material": "PP / HDPE",
    "entity": "CV Asia & PT Asia Plastik",
    "companyKey": "CV Asia & PT Asia Plastik",
    "dimensions": "DIAMETER 114 MM - TINGGI 108,5 MM",
    "weight": "55 GR",
    "description": "Dengan ukuran praktis 1 kg, pail ini sangat cocok untuk kemasan ritel, menjaga produk tetap higienis, segar, dan terlindung dari kontaminasi. Tutup rapatnya memastikan isi tidak mudah tumpah dan tetap terjaga kualitasnya.",
    "image": "/images/produk-entitas/asiaplastik/72-pail-1-kg-mb2-putih-susu.webp",
    "imageFit": "cover",
    "sourceUrl": "https://redesign-development-website-perusa.vercel.app/products"
  },
  {
    "id": "ap-73-pail-5-kg-panjang",
    "name": "Pail 5 KG Panjang",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "kaleng-pail-plastik",
    "subCategoryLabel": "Kaleng & Pail Plastik",
    "material": "PP / HDPE",
    "entity": "CV Asia & PT Asia Plastik",
    "companyKey": "CV Asia & PT Asia Plastik",
    "dimensions": "DIAMETER 167 MM - TINGGI 199 MM",
    "weight": "200 GR",
    "description": "Pail plastik 5 kg adalah kemasan serbaguna yang bisa digunakan baik untuk industri makanan (seperti margarin, saus, atau adonan) maupun produk non-pangan seperti cat, lem, atau bahan kimia. Dengan kapasitas sedang, pail ini mudah diangkut dan disimpan, serta dilengkapi tutup rapat agar isi tetap aman dari kebocoran dan kontaminasi.",
    "image": "/images/produk-entitas/asiaplastik/73-pail-5-kg-panjang.webp",
    "imageFit": "cover",
    "sourceUrl": "https://redesign-development-website-perusa.vercel.app/products"
  },
  {
    "id": "ap-74-pail-10-kg-mb2",
    "name": "Pail 10 KG MB2",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "kaleng-pail-plastik",
    "subCategoryLabel": "Kaleng & Pail Plastik",
    "material": "PP / HDPE",
    "entity": "CV Asia & PT Asia Plastik",
    "companyKey": "CV Asia & PT Asia Plastik",
    "dimensions": "DIAMETER 322 MM - TINGGI 263,5 MM",
    "weight": "365 GR",
    "description": "Pail plastik 10 kg sangat cocok untuk kebutuhan industri skala menengah. Kapasitasnya cukup besar untuk menyimpan cat, bahan bangunan, margarin, hingga produk kimia cair maupun padat. Terbuat dari plastik tebal yang kuat, pail ini tahan terhadap benturan, mudah ditumpuk, serta aman untuk transportasi jarak jauh.",
    "image": "/images/produk-entitas/asiaplastik/74-pail-10-kg-mb2.webp",
    "imageFit": "cover",
    "sourceUrl": "https://redesign-development-website-perusa.vercel.app/products"
  },
  {
    "id": "ap-75-pail-25-kg-mb5",
    "name": "Pail 25 KG MB5",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "kaleng-pail-plastik",
    "subCategoryLabel": "Kaleng & Pail Plastik",
    "material": "PP / HDPE",
    "entity": "CV Asia & PT Asia Plastik",
    "companyKey": "CV Asia & PT Asia Plastik",
    "dimensions": "DIAMETER 322 MM - TINGGI 370 MM",
    "weight": "760 GR",
    "description": "Pail plastik 25 kg dirancang untuk kebutuhan industri berskala besar. Kapasitas besar ini ideal digunakan untuk penyimpanan cat, bahan kimia, bahan baku makanan, atau produk pabrikan lainnya. Dengan material plastik berkualitas tinggi, pail ini memiliki kekuatan ekstra, tidak mudah pecah, dan mampu melindungi isi dari kebocoran. Desainnya memungkinkan penyimpanan efisien di gudang maupun kontainer, menjadikannya solusi ideal untuk distribusi massal.",
    "image": "/images/produk-entitas/asiaplastik/75-pail-25-kg-mb5.webp",
    "imageFit": "cover",
    "sourceUrl": "https://redesign-development-website-perusa.vercel.app/products"
  },
  {
    "id": "ap-76-float-ball-30-cm",
    "name": "Float Ball 30 CM",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "perikanan-dan-kelautan",
    "subCategoryLabel": "Perikanan dan Kelautan",
    "material": "HDPE / PP",
    "entity": "CV Asia & PT Asia Plastik",
    "companyKey": "CV Asia & PT Asia Plastik",
    "dimensions": "DIAMETER 300 MM",
    "weight": "1300 GR",
    "description": "Pelampung plastik berdiameter 30 cm yang kuat dan tahan cuaca, cocok untuk kebutuhan perikanan, tambak, dan aplikasi perairan ringan.",
    "image": "/images/produk-entitas/asiaplastik/76-float-ball-30-cm.webp",
    "imageFit": "cover",
    "sourceUrl": "https://redesign-development-website-perusa.vercel.app/products"
  },
  {
    "id": "ap-77-float-ball-36-cm",
    "name": "Float Ball 36 CM",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "perikanan-dan-kelautan",
    "subCategoryLabel": "Perikanan dan Kelautan",
    "material": "HDPE / PP",
    "entity": "CV Asia & PT Asia Plastik",
    "companyKey": "CV Asia & PT Asia Plastik",
    "dimensions": "DIAMETER 360 MM",
    "weight": "2000 GR",
    "description": "Pelampung 36 cm dengan daya apung stabil, dirancang untuk penggunaan outdoor dan area perairan jangka panjang.",
    "image": "/images/produk-entitas/asiaplastik/77-float-ball-36-cm.webp",
    "imageFit": "cover",
    "sourceUrl": "https://redesign-development-website-perusa.vercel.app/products"
  },
  {
    "id": "ap-78-float-ball-40-cm",
    "name": "Float Ball 40 CM",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "perikanan-dan-kelautan",
    "subCategoryLabel": "Perikanan dan Kelautan",
    "material": "HDPE / PP",
    "entity": "CV Asia & PT Asia Plastik",
    "companyKey": "CV Asia & PT Asia Plastik",
    "dimensions": "DIAMETER 400 MM",
    "weight": "2300 GR",
    "description": "Pelampung besar 40 cm yang memberikan daya apung maksimal, ideal untuk tambak, keramba, atau kebutuhan industri perairan.",
    "image": "/images/produk-entitas/asiaplastik/78-float-ball-40-cm.webp",
    "imageFit": "cover",
    "sourceUrl": "https://redesign-development-website-perusa.vercel.app/products"
  },
  {
    "id": "ap-79-container-soft-shelled-crab",
    "name": "Container Soft Shelled Crab",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "perikanan-dan-kelautan",
    "subCategoryLabel": "Perikanan dan Kelautan",
    "material": "HDPE / PP",
    "entity": "CV Asia & PT Asia Plastik",
    "companyKey": "CV Asia & PT Asia Plastik",
    "dimensions": "260 X 207 X 105 MM",
    "weight": "232 GR",
    "description": "Wadah khusus untuk penyimpanan dan transportasi kepiting lunak menggunakan material plastik berkualitas, aman, kuat, dan mudah dibersihkan.",
    "image": "/images/produk-entitas/asiaplastik/79-container-soft-shelled-crab.webp",
    "imageFit": "cover",
    "sourceUrl": "https://redesign-development-website-perusa.vercel.app/products"
  },
  {
    "id": "ap-80-clam-basket-type-01",
    "name": "Clam Basket Type 01",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "perikanan-dan-kelautan",
    "subCategoryLabel": "Perikanan dan Kelautan",
    "material": "HDPE / PP",
    "entity": "CV Asia & PT Asia Plastik",
    "companyKey": "CV Asia & PT Asia Plastik",
    "dimensions": "700 X 200 X 200 MM",
    "weight": "1,41 KG",
    "description": "Keranjang kerang berdimensi 700x200x200 mm dengan ventilasi optimal untuk sortir, panen, dan penyimpanan hasil laut.",
    "image": "/images/produk-entitas/asiaplastik/80-clam-basket-type-01.webp",
    "imageFit": "cover",
    "sourceUrl": "https://redesign-development-website-perusa.vercel.app/products"
  },
  {
    "id": "ap-81-clam-basket-type-02",
    "name": "Clam Basket Type 02",
    "category": "Industri, Kimia & Logistik",
    "subCategoryId": "perikanan-dan-kelautan",
    "subCategoryLabel": "Perikanan dan Kelautan",
    "material": "HDPE / PP",
    "entity": "CV Asia & PT Asia Plastik",
    "companyKey": "CV Asia & PT Asia Plastik",
    "dimensions": "850 X 150 X 150 MM",
    "weight": "1,2 KG",
    "description": "Keranjang kerang ukuran 850x150x150 mm yang ramping dan ringan, cocok untuk budidaya serta penanganan hasil panen di area perairan.",
    "image": "/images/produk-entitas/asiaplastik/81-clam-basket-type-02.webp",
    "imageFit": "cover",
    "sourceUrl": "https://redesign-development-website-perusa.vercel.app/products"
  }
];

export const ASIA_PLASTIK_PRODUCT_TRANSLATIONS: {
  en: Record<string, AsiaPlastikProductLocalization>;
  zh: Record<string, AsiaPlastikProductLocalization>;
} = {
  en: {
  "ap-01-pallet-p-series": {
    "name": "Pallet P Series",
    "description": "Industrial plastic pallets from Asia Plastik are specifically engineered for modern logistics and heavy warehousing. Molded from premium-grade polymer, these pallets deliver superior load resistance, impact durability, and resilience in extreme conditions. Unlike wooden pallets, they are splinter-free, non-absorbent, and pest-resistant.",
    "dimensions": "1200 x 1165 x 140 MM",
    "weight": "12 KG",
    "subCategoryLabel": "Industrial Pallets"
  },
  "ap-02-keranjang-industri-kecil": {
    "name": "Small Industrial Crate (T-15)",
    "description": "The T-15 Industrial Crate is designed for industrial needs demanding strength and hygiene in storage and distribution. Made from food-grade certified polymer, ideal for food processing, logistics, and agriculture.",
    "dimensions": "620 X 430 X 150 MM",
    "weight": "1.5 KG",
    "subCategoryLabel": "Industrial Crates"
  },
  "ap-03-keranjang-industri-t-25": {
    "name": "Medium Industrial Crate (T-25)",
    "description": "Medium 25 cm height industrial plastic crate with reinforced ribs and optimal ventilation, ideal for warehouse distribution and food supply chain.",
    "dimensions": "620 X 430 X 250 MM",
    "weight": "1.82 KG",
    "subCategoryLabel": "Industrial Crates"
  },
  "ap-04-keranjang-industri-besar": {
    "name": "Large Industrial Crate (32 CM)",
    "description": "Heavy-duty large industrial crate (32 cm height) engineered for high-volume storage and bulk material distribution with reinforced rim and handles.",
    "dimensions": "620 X 430 X 320 MM",
    "weight": "2.25 KG",
    "subCategoryLabel": "Industrial Crates"
  },
  "ap-05-keranjang-tertutup": {
    "name": "Solid Closed Industrial Crate",
    "description": "Heavy-duty solid closed industrial crate designed for dustproof and secure storage of sensitive parts, electronics, and small components in manufacturing and warehousing.",
    "dimensions": "430 X 620 X 320 MM",
    "weight": "2.5 KG",
    "subCategoryLabel": "Industrial Crates"
  },
  "ap-06-keranjang-industri-t-38": {
    "name": "Extra Large Industrial Crate (T-38)",
    "description": "The largest variant in the Asia Plastik crate lineup, featuring 38 cm height, extra-volume capacity, and reinforced bottom ribs for bulk materials and heavy transit.",
    "dimensions": "620 X 430 X 380 MM",
    "weight": "2.3 KG",
    "subCategoryLabel": "Industrial Crates"
  },
  "ap-07-days-old-chicken-box": {
    "name": "Day-Old Chicken (Doc) Transport Crate",
    "description": "Specialized plastic transport crate engineered for day-old chicks (DOC) with optimal ventilation grids and hygienic easy-to-clean design for commercial poultry logistics.",
    "dimensions": "668 X 495 X 145 MM",
    "weight": "2.07 KG",
    "subCategoryLabel": "Industrial Crates"
  },
  "ap-08-box-lipat": {
    "name": "Standard Foldable Industrial Box",
    "description": "Innovative collapsible plastic container saving up to 75% volume when folded, perfect for returnable transit packaging (RTP), warehouse storage, and e-commerce logistics.",
    "dimensions": "400 X 600 X 320 MM",
    "weight": "2.6 KG",
    "subCategoryLabel": "Collapsible Boxes"
  },
  "ap-09-box-lipat-lubang": {
    "name": "Ventilated Foldable Industrial Crate",
    "description": "Perforated collapsible crate offering superior airflow for agricultural produce, cold chain distribution, and space-saving return logistics.",
    "dimensions": "400 X 600 X 320 MM",
    "weight": "2.6 KG",
    "subCategoryLabel": "Collapsible Boxes"
  },
  "ap-10-kerucut-lalu-lintas-50-cm": {
    "name": "Traffic Cone 50 CM (Reflective)",
    "description": "50 cm durable traffic safety cone with high-intensity reflective sleeve and weather-resistant polymer, ideal for parking zones, commercial plazas, and local road diversions.",
    "dimensions": "BASE 280 X 280 MM - HEIGHT 500 MM",
    "weight": "1.1 KG",
    "subCategoryLabel": "Traffic Barriers & Cones"
  },
  "ap-11-road-barrier-traffic-block": {
    "name": "Water-Filled Road Safety Barrier",
    "description": "Heavy-duty polyethylene road barrier with water or sand ballast capability, interlocking system, and high visibility for highway divisions and construction zones.",
    "dimensions": "1200 X 500 X 800 MM",
    "weight": "10 KG (EMPTY) / UP TO 100+ KG (FILLED)",
    "subCategoryLabel": "Traffic Barriers & Cones"
  },
  "ap-12-kerucut-lalu-lintas-standar-ring-top": {
    "name": "Standard Traffic Cone with Ring Top (70 CM)",
    "description": "70 cm industrial safety cone with convenient ring top handle for quick deployment and barricade tape attachment, featuring heavy weighted base for stability against wind.",
    "dimensions": "BASE 360 X 360 MM - HEIGHT 700 MM",
    "weight": "2.2 KG",
    "subCategoryLabel": "Traffic Barriers & Cones"
  },
  "ap-13-botol-pupuk-pet-100-cc": {
    "name": "Agrochemical PET Bottle 100 CC",
    "description": "100 cc airtight PET bottle with leak-proof cap, chemically resistant to liquid fertilizers, pesticides, and agricultural formulas.",
    "dimensions": "DIAMETER 45 MM - HEIGHT 98 MM",
    "weight": "16 GR",
    "subCategoryLabel": "Agrochemical PET Bottles"
  },
  "ap-14-botol-pupuk-pet-250-cc": {
    "name": "Agrochemical PET Bottle 250 CC",
    "description": "250 cc standard agricultural PET bottle engineered for safe packaging of plant nutrients, herbicides, and biochemical liquids.",
    "dimensions": "DIAMETER 58 MM - HEIGHT 140 MM",
    "weight": "26 GR",
    "subCategoryLabel": "Agrochemical PET Bottles"
  },
  "ap-15-botol-pupuk-pet-250-cc-with-lining": {
    "name": "Agrochemical PET Bottle 250 CC (Induction Lining)",
    "description": "250 cc agrochemical bottle equipped with aluminum induction seal liner to prevent vapor leaks and liquid permeation during transport.",
    "dimensions": "DIAMETER 58 MM - HEIGHT 140 MM",
    "weight": "27 GR",
    "subCategoryLabel": "Agrochemical PET Bottles"
  },
  "ap-16-botol-pupuk-pet-500-cc-natural": {
    "name": "Natural PET Agrochemical Bottle 500 CC",
    "description": "500 cc semi-translucent natural PET bottle enabling clear liquid level visibility while offering superior barrier against agrochemical degradation.",
    "dimensions": "DIAMETER 72 MM - HEIGHT 182 MM",
    "weight": "38 GR",
    "subCategoryLabel": "Agrochemical PET Bottles"
  },
  "ap-17-botol-pupuk-pet-1-liter-natural": {
    "name": "Natural PET Agrochemical Bottle 1 Liter",
    "description": "1 Liter heavy-grade agricultural PET container with reinforced base and tamper-evident cap, designed for bulk fertilizer and chemical distribution.",
    "dimensions": "DIAMETER 88 MM - HEIGHT 235 MM",
    "weight": "62 GR",
    "subCategoryLabel": "Agrochemical PET Bottles"
  },
  "ap-18-botol-pet-100-cc-with-pump": {
    "name": "PET Cosmetic Bottle 100 CC with Pump",
    "description": "100 cc crystal clear PET cosmetic bottle with precision lotion pump dispenser, perfect for sanitizers, toners, and facial serums.",
    "dimensions": "DIAMETER 38 MM - HEIGHT 135 MM",
    "weight": "22 GR",
    "subCategoryLabel": "Cosmetics Packaging"
  },
  "ap-19-botol-pet-gold-300-cc-with-pump": {
    "name": "Luxury Gold PET Bottle 300 CC with Pump",
    "description": "300 cc premium amber-gold PET bottle with lockable pump dispenser, providing UV light protection for premium hair and body lotions.",
    "dimensions": "DIAMETER 56 MM - HEIGHT 175 MM",
    "weight": "35 GR",
    "subCategoryLabel": "Cosmetics Packaging"
  },
  "ap-20-botol-pet-500-ml-with-pump": {
    "name": "PET Bottle 500 ML with Pump Dispenser",
    "description": "500 ml family-size clear PET pump container suitable for liquid soap, hand washes, shampoos, and hotel personal care amenities.",
    "dimensions": "DIAMETER 68 MM - HEIGHT 210 MM",
    "weight": "48 GR",
    "subCategoryLabel": "Cosmetics Packaging"
  },
  "ap-21-botol-minyak-goreng-pet-2-liter-ulir": {
    "name": "PET Cooking Oil Bottle 2 Liter (Spiral Design)",
    "description": "2 Liter PET cooking oil bottle featuring ergonomic spiral ribs for enhanced bottle rigidity and non-slip handling during heavy pouring.",
    "dimensions": "105 X 105 X 315 MM",
    "weight": "48 GR",
    "subCategoryLabel": "Cooking Oil Bottles"
  },
  "ap-22-botol-minyak-goreng-pet-1-5-liter": {
    "name": "PET Cooking Oil Bottle 1.5 Liter",
    "description": "1.5 Liter food-grade PET cooking oil bottle featuring ergonomic waist grip and drip-free cap for easy pouring and supermarket display.",
    "dimensions": "DIAMETER 92 MM - HEIGHT 295 MM",
    "weight": "42 GR",
    "subCategoryLabel": "Cooking Oil Bottles"
  },
  "ap-23-botol-minyak-goreng-pet-1-liter-a": {
    "name": "PET Cooking Oil Bottle 1 Liter (Type A)",
    "description": "Standard 1 Liter PET bottle for vegetable oil and coconut oil packaging with high clarity, food safety compliance, and sturdy base.",
    "dimensions": "DIAMETER 80 MM - HEIGHT 265 MM",
    "weight": "32 GR",
    "subCategoryLabel": "Cooking Oil Bottles"
  },
  "ap-24-botol-minyak-goreng-pet-900-ml": {
    "name": "PET Cooking Oil Bottle 900 ML",
    "description": "900 ml economical size PET bottle designed for competitive retail vegetable oils with lightweight yet durable sidewalls.",
    "dimensions": "DIAMETER 76 MM - HEIGHT 255 MM",
    "weight": "30 GR",
    "subCategoryLabel": "Cooking Oil Bottles"
  },
  "ap-25-botol-minyak-goreng-pet-800-ml": {
    "name": "PET Cooking Oil Bottle 800 ML",
    "description": "800 ml compact food-grade PET bottle tailored for households and specialized oils like sesame and olive oil blends.",
    "dimensions": "DIAMETER 74 MM - HEIGHT 245 MM",
    "weight": "28 GR",
    "subCategoryLabel": "Cooking Oil Bottles"
  },
  "ap-26-botol-minyak-goreng-pet-620-ml": {
    "name": "PET Cooking Oil Bottle 620 ML",
    "description": "620 ml slender PET bottle with elegant lines, suitable for cooking condiments, gourmet culinary oils, and vinegar.",
    "dimensions": "DIAMETER 68 MM - HEIGHT 228 MM",
    "weight": "24 GR",
    "subCategoryLabel": "Cooking Oil Bottles"
  },
  "ap-27-botol-minyak-goreng-pet-250-ml": {
    "name": "PET Cooking Oil Bottle 250 ML",
    "description": "250 ml compact size PET bottle ideal for sample promotions, premium virgin coconut oil, or travel culinary kits.",
    "dimensions": "DIAMETER 50 MM - HEIGHT 165 MM",
    "weight": "18 GR",
    "subCategoryLabel": "Cooking Oil Bottles"
  },
  "ap-28-galon-pet-19-liter": {
    "name": "PET Water Gallon 19 Liter (5 Gallons)",
    "description": "Standard 19 Liter (5 Gallon) BPA-free PET mineral water dispenser bottle with ultra-high transparency and drop-tested durability.",
    "dimensions": "DIAMETER 270 MM - HEIGHT 490 MM",
    "weight": "680 GR",
    "subCategoryLabel": "Assorted PET Packaging"
  },
  "ap-29-galon-pet-15-liter-with-handle": {
    "name": "PET Water Gallon 15 Liter with Ergonomic Handle",
    "description": "15 Liter water bottle integrated with an ergonomic solid side handle for effortless lifting, carrying, and inverted dispenser mounting.",
    "dimensions": "DIAMETER 255 MM - HEIGHT 440 MM",
    "weight": "580 GR",
    "subCategoryLabel": "Assorted PET Packaging"
  },
  "ap-30-galon-pet-kotak-5-liter-with-handle": {
    "name": "Square PET Gallon 5 Liter with Handle",
    "description": "5 Liter square space-efficient PET water container with sturdy top handle, stackable design for refrigerators and pantry storage.",
    "dimensions": "160 X 160 X 310 MM",
    "weight": "140 GR",
    "subCategoryLabel": "Assorted PET Packaging"
  },
  "ap-31-botol-pet-minuman-bulat-350-ml-500-ml": {
    "name": "Round Beverage PET Bottle 350 ML / 500 ML",
    "description": "Classic round transparent PET beverage bottle for fresh juices, cold brew coffees, teas, and dairy drinks with tamper-proof cap.",
    "dimensions": "DIAMETER 62 MM - HEIGHT 190 MM",
    "weight": "22 GR",
    "subCategoryLabel": "Assorted PET Packaging"
  },
  "ap-32-botol-pet-sabun-cair-450-ml-push-pull-cap": {
    "name": "PET Liquid Soap Bottle 450 ML (Push-Pull Cap)",
    "description": "450 ml PET container fitted with a push-pull closure cap for smooth controlled dispensing of dishwashing liquids and floor soaps.",
    "dimensions": "DIAMETER 65 MM - HEIGHT 215 MM",
    "weight": "32 GR",
    "subCategoryLabel": "Assorted PET Packaging"
  },
  "ap-33-botol-pet-air-zam-zam-250-ml": {
    "name": "Zam-Zam Water PET Bottle 250 ML",
    "description": "250 ml specialized PET bottle for packaging and distributing sacred Zam-Zam drinking water and religious gift sets.",
    "dimensions": "DIAMETER 52 MM - HEIGHT 155 MM",
    "weight": "16 GR",
    "subCategoryLabel": "Assorted PET Packaging"
  },
  "ap-34-toples-pet-bumbu-200-ml-dengan-flip-top-shaker": {
    "name": "PET Spice Jar 200 ML with Flip-Top Shaker Lid",
    "description": "200 ml cylindrical food-grade PET spice shaker jar with dual flip-top lid (pour & sift orifices) for pepper, salt, herbs, and spices.",
    "dimensions": "DIAMETER 50 MM - HEIGHT 115 MM",
    "weight": "24 GR",
    "subCategoryLabel": "Assorted PET Packaging"
  },
  "ap-35-jerigen-27-liter": {
    "name": "HDPE Jerry Can 27 Liter",
    "description": "27 Liter extra-large HDPE jerry can with double-ribbed corners and heavy load rating for industrial fluids, food oils, and detergents.",
    "dimensions": "291 X 232 X 497 MM",
    "weight": "1200 GR",
    "subCategoryLabel": "HDPE Jerry Cans"
  },
  "ap-36-jerigen-22-liter": {
    "name": "HDPE Jerry Can 22 Liter",
    "description": "22 Liter heavy-duty HDPE container offering optimal balance between volumetric capacity and manual handling convenience.",
    "dimensions": "290 X 232 X 419.5 MM",
    "weight": "1200 GR",
    "subCategoryLabel": "HDPE Jerry Cans"
  },
  "ap-37-jerigen-20-liter": {
    "name": "HDPE Jerry Can 20 Liter (Standard)",
    "description": "The industry-standard 20 Liter blow-molded jerry can, universally adopted across automotive fluids, chemicals, and industrial logistics.",
    "dimensions": "288 X 225 X 398.5 MM",
    "weight": "870 GR",
    "subCategoryLabel": "HDPE Jerry Cans"
  },
  "ap-38-jerigen-20-liter-mge": {
    "name": "HDPE Jerry Can 20 Liter (MGE Heavy Reinforced)",
    "description": "MGE reinforced 20 Liter jerry can with increased wall thickness (1000g) for severe export conditions and heavy chemical transit.",
    "dimensions": "260 X 230 X 400 MM",
    "weight": "1000 GR",
    "subCategoryLabel": "HDPE Jerry Cans"
  },
  "ap-39-jerigen-18-liter": {
    "name": "HDPE Jerry Can 18 Liter",
    "description": "18 Liter versatile jerry can suited for commercial liquid detergents, sanitizers, and workshop maintenance supplies.",
    "dimensions": "135 X 85 X 232 MM",
    "weight": "860 GR",
    "subCategoryLabel": "HDPE Jerry Cans"
  },
  "ap-40-jerigen-5-liter-lebar": {
    "name": "HDPE Jerry Can 5 Liter (Wide Stable Base)",
    "description": "5 Liter wide-profile jerry can with low center of gravity preventing tip-over during vehicle transit and shelf storage.",
    "dimensions": "240 X 100 X 273 MM",
    "weight": "340 GR",
    "subCategoryLabel": "HDPE Jerry Cans"
  },
  "ap-41-jerigen-5-liter": {
    "name": "HDPE Jerry Can 5 Liter (Standard)",
    "description": "Standard 5 Liter upright jerry can widely used for cleaning solutions, automotive oils, and liquid chemical refills.",
    "dimensions": "181 X 126 X 327 MM",
    "weight": "180 GR",
    "subCategoryLabel": "HDPE Jerry Cans"
  },
  "ap-42-jerigen-4-5-liter": {
    "name": "HDPE Jerry Can 4.5 Liter",
    "description": "4.5 Liter blow-molded container offering a slightly compact footprint while preserving robust strength and leak resistance.",
    "dimensions": "180 X 120 X 320 MM",
    "weight": "180 GR",
    "subCategoryLabel": "HDPE Jerry Cans"
  },
  "ap-43-jerigen-4-liter": {
    "name": "HDPE Jerry Can 4 Liter",
    "description": "4 Liter standard jerry can, typical size for motor engine oil packaging, radiator coolant, and household liquid refills.",
    "dimensions": "193 X 123 X 291 MM",
    "weight": "170 GR",
    "subCategoryLabel": "HDPE Jerry Cans"
  },
  "ap-44-jerigen-2-liter": {
    "name": "HDPE Jerry Can 2 Liter",
    "description": "2 Liter compact jerry can tailored for retail household chemicals, floor cleaner concentrates, and plant fertilizers.",
    "dimensions": "135 X 85 X 232 MM",
    "weight": "99.6 GR",
    "subCategoryLabel": "HDPE Jerry Cans"
  },
  "ap-45-jerigen-1-8-liter": {
    "name": "HDPE Jerry Can 1.8 Liter",
    "description": "1.8 Liter ergonomic small jerry can optimized for consumer retail packs requiring distinct branding and convenient pouring.",
    "dimensions": "142 X 86 X 236 MM",
    "weight": "90 GR",
    "subCategoryLabel": "HDPE Jerry Cans"
  },
  "ap-46-jerigen-1-liter-tinggi": {
    "name": "HDPE Jerry Can 1 Liter (Slender Tall)",
    "description": "1 Liter tall slender jerry can saving shelf width, easy to grip and pour, ideal for brake fluid and laboratory reagents.",
    "dimensions": "89 X 64 X 225 MM",
    "weight": "72 GR",
    "subCategoryLabel": "HDPE Jerry Cans"
  },
  "ap-47-jerigen-1-liter-lebar": {
    "name": "HDPE Jerry Can 1 Liter (Wide Compact)",
    "description": "1 Liter wide-base compact jerry can with low profile and high stability, resistant to accidental tipping.",
    "dimensions": "128 X 71 X 178 MM",
    "weight": "65 GR",
    "subCategoryLabel": "HDPE Jerry Cans"
  },
  "ap-48-jerigen-500-ml": {
    "name": "HDPE Mini Jerry Can 500 ML",
    "description": "500 ml miniature jerry can featuring an adorable yet functional mini-handle, perfect for specialty lubricants and additives.",
    "dimensions": "90 X 64.5 X 129.6 MM",
    "weight": "40 GR",
    "subCategoryLabel": "HDPE Jerry Cans"
  },
  "ap-49-jerigen-32-5-liter-chemical-biru": {
    "name": "HDPE Chemical Blue Jerry Can 32.5 Liter",
    "description": "32.5 Liter heavy-gauge blue HDPE chemical container certified for hazardous acids, caustic alkalis, and industrial solvent transport.",
    "dimensions": "345 X 272 X 443 MM",
    "weight": "1500 GR",
    "subCategoryLabel": "HDPE Chemical Jerry Cans"
  },
  "ap-50-jerigen-30-kg-chemical-biru": {
    "name": "HDPE Chemical Blue Jerry Can 30 KG",
    "description": "30 kg chemical-grade UN standard blue jerry can designed for high-density liquids, sulfuric acid, hydrogen peroxide, and electroplating chemicals.",
    "dimensions": "298 X 290 X 516 MM",
    "weight": "1400 GR",
    "subCategoryLabel": "HDPE Chemical Jerry Cans"
  },
  "ap-51-jerigen-25-kg-chemical-biru": {
    "name": "HDPE Chemical Blue Jerry Can 25 KG",
    "description": "25 kg heavy chemical container with airtight inner vent cap and tamper-proof ring, resistant to environmental stress cracking (ESCR).",
    "dimensions": "295 X 290 X 455 MM",
    "weight": "1200 GR",
    "subCategoryLabel": "HDPE Chemical Jerry Cans"
  },
  "ap-52-jerigen-20-kg-chemical": {
    "name": "HDPE Chemical Jerry Can 20 KG",
    "description": "20 kg multi-purpose chemical container for industrial water treatment chemicals, chlorine, liquid coagulants, and textile dyes.",
    "dimensions": "287 X 287 X 381 MM",
    "weight": "900 GR",
    "subCategoryLabel": "HDPE Chemical Jerry Cans"
  },
  "ap-53-jerigen-oli-5-liter": {
    "name": "Engine Oil Jerry Can 5 Liter",
    "description": "5 Liter premium lubricant bottle engineered with view stripe option, anti-glug neck design, and heat-resistant resin for automotive oils.",
    "dimensions": "209 X 101 X 324.5 MM",
    "weight": "360 GR",
    "subCategoryLabel": "Engine Oil Jerry Cans"
  },
  "ap-54-jerigen-oli-4-5-liter": {
    "name": "Engine Oil Jerry Can 4.5 Liter",
    "description": "4.5 Liter heavy-duty motor oil container with ergonomic angled handle for smooth controlled dispensing in automotive service centers.",
    "dimensions": "207.3 X 101.4 X 305.4 MM",
    "weight": "240 GR",
    "subCategoryLabel": "Engine Oil Jerry Cans"
  },
  "ap-55-jerigen-oli-4-liter": {
    "name": "Engine Oil Jerry Can 4 Liter",
    "description": "4 Liter standard passenger car engine oil container, perfectly sized for four-cylinder engine oil changes with robust side labeling area.",
    "dimensions": "209 X 101 X 287 MM",
    "weight": "240 GR",
    "subCategoryLabel": "Engine Oil Jerry Cans"
  },
  "ap-56-jerigen-lipat-5-liter": {
    "name": "Collapsible Water Jerry Can 5 Liter",
    "description": "5 Liter flexible food-grade LDPE folding water container with integrated on/off dispensing spigot, packs flat for emergency storage and outdoor travel.",
    "dimensions": "205 X 181 X 181 MM",
    "weight": "140 GR",
    "subCategoryLabel": "Collapsible Water Jerry Cans"
  },
  "ap-57-botol-m-1-liter-panjang": {
    "name": "Tall HDPE Bottle 1 Liter (M-Series)",
    "description": "Tall slender 1 Liter HDPE bottle offering excellent shelf utilization, chemical resistance, and secure sealing for laboratory and industrial liquids.",
    "dimensions": "DIAMETER 85 MM - HEIGHT 230 MM",
    "weight": "80 GR",
    "subCategoryLabel": "HDPE Bottles"
  },
  "ap-58-botol-m-1000-mk-tutup-takar": {
    "name": "M1000 MK HDPE Bottle with Measuring Cup Cap",
    "description": "1000 ml HDPE dosing bottle with graduated measuring cup cap for precise liquid dispensing in agrochemicals, cleaners, and concentrates.",
    "dimensions": "205 X 181 X 181 MM",
    "weight": "140 GR",
    "subCategoryLabel": "HDPE Bottles"
  },
  "ap-59-botol-m-1000": {
    "name": "Standard HDPE Bottle 1000 ML (M1000)",
    "description": "Standard round 1000 ml HDPE chemical bottle with heavy-duty neck thread and leak-proof seal for versatile industrial packaging.",
    "dimensions": "DIAMETER 98.5 MM - HEIGHT 216 MM",
    "weight": "80 GR",
    "subCategoryLabel": "HDPE Bottles"
  },
  "ap-60-botol-kotak-0-5-kg": {
    "name": "Square HDPE Bottle 0.5 KG (500 ML)",
    "description": "Square-shaped 0.5 kg capacity HDPE container optimizing carton packing space by 30% compared to round bottles, ideal for powder and liquid chemicals.",
    "dimensions": "72.5 X 72.5 X 130 MM",
    "weight": "35 GR",
    "subCategoryLabel": "HDPE Bottles"
  },
  "ap-61-botol-kotak-1-kg": {
    "name": "Square HDPE Bottle 1 KG (1000 ML)",
    "description": "1 kg capacity square HDPE bottle offering space-saving packing and strong corner impact resistance for industrial dry and liquid products.",
    "dimensions": "89 X 89 X 161 MM",
    "weight": "75 GR",
    "subCategoryLabel": "HDPE Bottles"
  },
  "ap-62-botol-bioclin": {
    "name": "Bioclin HDPE Bottle (Ergonomic Cleaner)",
    "description": "Ergonomically contoured HDPE bottle tailored for household toilet cleaners, tile degreasers, and acidic bathroom solutions.",
    "dimensions": "DIAMETER 87.5 MM - HEIGHT 244 MM",
    "weight": "65 GR",
    "subCategoryLabel": "HDPE Bottles"
  },
  "ap-63-botol-lysol-1-liter": {
    "name": "Lysol Type HDPE Disinfectant Bottle 1 L",
    "description": "Heavy-walled 1 Liter HDPE bottle designed for hospital-grade disinfectant liquids, bleaches, and concentrated sanitizers.",
    "dimensions": "DIAMETER 97.2 MM - HEIGHT 200 MM",
    "weight": "110 GR",
    "subCategoryLabel": "HDPE Bottles"
  },
  "ap-64-botol-hydro": {
    "name": "Hydro HDPE Bottle (Compact Wide Neck)",
    "description": "Compact HDPE bottle with wide neck for easy filling and pouring of viscous liquids, liquid plant foods, and biochemical mixtures.",
    "dimensions": "DIAMETER 82 MM - HEIGHT 147 MM",
    "weight": "57.2 GR",
    "subCategoryLabel": "HDPE Bottles"
  },
  "ap-65-botol-500-cc-neck-24-mm-with-pump": {
    "name": "HDPE Bottle 500 CC (24 MM Pump Dispenser)",
    "description": "500 cc HDPE round bottle fitted with a 24 mm neck lotion pump dispenser, suitable for institutional soaps, lotions, and barrier creams.",
    "dimensions": "DIAMETER 65.5 MM - HEIGHT 133 MM",
    "weight": "53.4 GR",
    "subCategoryLabel": "HDPE Bottles"
  },
  "ap-66-botol-500-cc-neck-28-mm-with-pump": {
    "name": "HDPE Bottle 500 CC (28 MM Heavy Pump)",
    "description": "500 cc HDPE bottle paired with a robust 28 mm pump for high-viscosity gels, heavy lubricants, and commercial wash formulations.",
    "dimensions": "DIAMETER 74 MM - HEIGHT 169 MM",
    "weight": "58.4 GR",
    "subCategoryLabel": "HDPE Bottles"
  },
  "ap-67-botol-oli-900-ml": {
    "name": "Motorcycle Engine Oil Bottle 900 ML",
    "description": "900 ml specially contoured oil bottle with narrow spout neck, ideal for motorcycle 4T/2T engine lubricant packaging.",
    "dimensions": "129.5 X 81.3 X 215.5 MM",
    "weight": "80 GR",
    "subCategoryLabel": "HDPE Bottles"
  },
  "ap-68-botol-m-50-500-ml": {
    "name": "M-Series Multi-Size HDPE Bottles (50-500 ML)",
    "description": "Complete series of versatile M-Series HDPE containers available from 50 ml to 500 ml for pharmaceutical, agrochemical, and lab samples.",
    "dimensions": "DIAMETER 36.5 - 70 MM - HEIGHT 68.8 - 181 MM",
    "weight": "9 - 40 GR",
    "subCategoryLabel": "HDPE Bottles"
  },
  "ap-69-kaleng-plastik-0-75-kg": {
    "name": "Plastic Canister 0.75 KG (Paint & Chemical)",
    "description": "0.75 kg compact plastic can with airtight snap-on lid, corrosion-proof alternative to tinplate for specialty coatings and grease.",
    "dimensions": "DIAMETER 114 MM - HEIGHT 108.5 MM",
    "weight": "55 GR",
    "subCategoryLabel": "Plastic Pails & Cans"
  },
  "ap-70-kaleng-plastik-1-kg": {
    "name": "Plastic Canister 1 KG (Coating & Paste)",
    "description": "1 kg standard plastic canister widely used for architectural paint pastes, wood putty, ink, and automotive refinishing compounds.",
    "dimensions": "DIAMETER 114 MM - HEIGHT 132 MM",
    "weight": "58 GR",
    "subCategoryLabel": "Plastic Pails & Cans"
  },
  "ap-71-pail-1-kg-mb2-natural": {
    "name": "Plastic Pail 1 KG (MB2 Natural Food Grade)",
    "description": "1 kg translucent natural food-grade plastic bucket with airtight tamper-evident lid and handle for jams, dairy, and confectionery pastes.",
    "dimensions": "DIAMETER 132.2 MM - HEIGHT 121.4 MM",
    "weight": "55 GR",
    "subCategoryLabel": "Plastic Pails & Cans"
  },
  "ap-72-pail-1-kg-mb2-putih-susu": {
    "name": "Plastic Pail 1 KG (MB2 Milk White)",
    "description": "1 kg opaque milk-white plastic pail offering superior UV shielding for light-sensitive coatings, wax, and specialty chemicals.",
    "dimensions": "DIAMETER 114 MM - HEIGHT 108.5 MM",
    "weight": "55 GR",
    "subCategoryLabel": "Plastic Pails & Cans"
  },
  "ap-73-pail-5-kg-panjang": {
    "name": "Plastic Pail 5 KG (Tall Cylinder with Handle)",
    "description": "5 kg heavy-duty tall cylinder plastic bucket with reinforced metal or polymer bail handle for commercial wall paints, waterproof pastes, and bulk food ingredients.",
    "dimensions": "DIAMETER 167 MM - HEIGHT 199 MM",
    "weight": "200 GR",
    "subCategoryLabel": "Plastic Pails & Cans"
  },
  "ap-74-pail-10-kg-mb2": {
    "name": "Industrial Plastic Pail 10 KG (MB2)",
    "description": "10 kg industrial-grade plastic bucket with tamper-evident tear strip lid and ergonomic handle for construction chemicals and adhesives.",
    "dimensions": "DIAMETER 322 MM - HEIGHT 263.5 MM",
    "weight": "365 GR",
    "subCategoryLabel": "Plastic Pails & Cans"
  },
  "ap-75-pail-25-kg-mb5": {
    "name": "Heavy Duty Industrial Pail 25 KG (MB5)",
    "description": "25 kg heavy-gauge UN-rated industrial plastic pail featuring heavy rim reinforcement and airtight gasket seal for bulk hazardous and non-hazardous products.",
    "dimensions": "DIAMETER 322 MM - HEIGHT 370 MM",
    "weight": "760 GR",
    "subCategoryLabel": "Plastic Pails & Cans"
  },
  "ap-76-float-ball-30-cm": {
    "name": "Marine Trawl Float Ball 30 CM",
    "description": "30 cm high-buoyancy rotomolded marine float ball engineered with UV-stabilized virgin polymer for deep-sea fishing nets and aquaculture demarcation.",
    "dimensions": "DIAMETER 300 MM",
    "weight": "1300 GR",
    "subCategoryLabel": "Fisheries & Marine"
  },
  "ap-77-float-ball-36-cm": {
    "name": "Marine Aquaculture Float Ball 36 CM",
    "description": "36 cm heavy-duty marine buoy with thick wall thickness (2000g), engineered to withstand wave slamming and long-term seawater exposure.",
    "dimensions": "DIAMETER 360 MM",
    "weight": "2000 GR",
    "subCategoryLabel": "Fisheries & Marine"
  },
  "ap-78-float-ball-40-cm": {
    "name": "Extra Large Marine Buoy Float Ball 40 CM",
    "description": "40 cm maximum-buoyancy marine float ball designed for heavy aquaculture cages, commercial longline fishing, and marine navigation aids.",
    "dimensions": "DIAMETER 400 MM",
    "weight": "2300 GR",
    "subCategoryLabel": "Fisheries & Marine"
  },
  "ap-79-container-soft-shelled-crab": {
    "name": "Soft-Shelled Crab Apartment Box",
    "description": "Dedicated aquaculture isolation box for soft-shelled crab molting and farming, with self-draining water holes to prevent cannibalism and boost survival rates.",
    "dimensions": "260 X 207 X 105 MM",
    "weight": "232 GR",
    "subCategoryLabel": "Fisheries & Marine"
  },
  "ap-80-clam-basket-type-01": {
    "name": "Ventilated Clam & Shellfish Basket (Type 01)",
    "description": "Long rectangular shellfish rearing basket (700x200x200 mm) with flow-through mesh designed for oyster, clam, and mussel offshore cultivation lines.",
    "dimensions": "700 X 200 X 200 MM",
    "weight": "1.41 KG",
    "subCategoryLabel": "Fisheries & Marine"
  },
  "ap-81-clam-basket-type-02": {
    "name": "Slender Shellfish Nursery Basket (Type 02)",
    "description": "Slender and lightweight 850x150x150 mm shellfish basket designed for high-density cage suspension and easy handling during offshore harvesting.",
    "dimensions": "850 X 150 X 150 MM",
    "weight": "1.2 KG",
    "subCategoryLabel": "Fisheries & Marine"
  }
},
  zh: {
  "ap-01-pallet-p-series": {
    "name": "P系列塑料托盘",
    "description": "亚洲塑料 (Asia Plastik) 工业级塑料托盘专为现代化工业物流与智能仓储设计。采用高强度原生原料注塑成型，具备优异的动载承载力、耐冲击性及极端温差适应能力。与传统木质托盘相比，无木刺碎片、不吸水受潮、防霉防虫蛀，符合严格的出口与食品卫生标准。",
    "dimensions": "1200 x 1165 x 140 毫米",
    "weight": "12 千克 (KG)",
    "subCategoryLabel": "工业塑料托盘"
  },
  "ap-02-keranjang-industri-kecil": {
    "name": "小号工业塑料周转筐 (T-15)",
    "description": "T-15型工业塑料周转筐专为严苛工业存储与周转设计，采用高品质食品级安全塑料制造，结构坚固抗摔，广泛适用于食品加工、农业果蔬采摘及车间物料周转。",
    "dimensions": "620 X 430 X 150 毫米",
    "weight": "1.5 千克",
    "subCategoryLabel": "工业塑料周转筐"
  },
  "ap-03-keranjang-industri-t-25": {
    "name": "中号工业塑料周转筐 (T-25)",
    "description": "T-25型工业塑料筐高度为25厘米，采用加强筋网孔透气设计，通风保鲜，承载力强，可多层稳固堆叠，是仓储与配送的高效经济之选。",
    "dimensions": "620 X 430 X 250 毫米",
    "weight": "1.82 千克",
    "subCategoryLabel": "工业塑料周转筐"
  },
  "ap-04-keranjang-industri-besar": {
    "name": "大号工业塑料周转筐 (高32厘米)",
    "description": "大号高承重工业塑料周转筐（高度32厘米），大容量深筐体设计，抗冲击耐摔，配有符合人体工程学的搬运把手，适用于大宗物资仓储与长途运输。",
    "dimensions": "620 X 430 X 320 毫米",
    "weight": "2.25 千克",
    "subCategoryLabel": "工业塑料周转筐"
  },
  "ap-05-keranjang-tertutup": {
    "name": "大号封闭式工业塑料周转筐",
    "description": "大号封闭式工业塑料周转筐，全封闭箱壁设计，有效防尘防潮，保护精密零件与敏感物料，适用于制造装配、无尘车间与仓储周转。",
    "dimensions": "430 X 620 X 320 毫米",
    "weight": "2.5 千克",
    "subCategoryLabel": "工业塑料周转筐"
  },
  "ap-06-keranjang-industri-t-38": {
    "name": "特大号工业塑料周转筐 (T-38)",
    "description": "T-38是亚洲塑料周转筐系列中容积最大的型号（高38厘米），专为大容量、高承重物流与大宗物料周转设计，加固结构确保多层稳固堆叠。",
    "dimensions": "620 X 430 X 380 毫米",
    "weight": "2.3 千克",
    "subCategoryLabel": "工业塑料周转筐"
  },
  "ap-07-days-old-chicken-box": {
    "name": "雏鸡禽苗专用透气运输箱 (DOC BOX)",
    "description": "专为一日龄雏鸡 (DOC) 安全运输设计的专用塑料筐，拥有精密空气流通网孔，保持适宜温湿度，箱体光滑易清洗消毒，深受现代化养殖场信赖。",
    "dimensions": "668 X 495 X 145 毫米",
    "weight": "2.07 千克",
    "subCategoryLabel": "工业塑料周转筐"
  },
  "ap-08-box-lipat": {
    "name": "标准型折叠工业周转箱",
    "description": "创新型可折叠塑料周转箱，空箱折叠后节省高达75%空间，折叠顺畅，锁扣牢固，广泛应用于汽配周转、连锁超市配送及现代化仓储。",
    "dimensions": "400 X 600 X 320 毫米",
    "weight": "2.6 千克",
    "subCategoryLabel": "折叠工业周转箱"
  },
  "ap-09-box-lipat-lubang": {
    "name": "网孔通风型折叠塑料周转箱",
    "description": "箱体四周带有透气网孔的折叠周转箱，专为果蔬生鲜冷链与农产品配送设计，通风散热，耐水洗易风干，空箱回运极度节省运费。",
    "dimensions": "400 X 600 X 320 毫米",
    "weight": "2.6 千克",
    "subCategoryLabel": "折叠工业周转箱"
  },
  "ap-10-kerucut-lalu-lintas-50-cm": {
    "name": "工程级橡胶底座反光路锥 50 CM",
    "description": "50厘米高反光安全路锥，采用高弹性耐候聚合物注塑，配高亮晶格反光膜，抗碾压耐老化，适用于停车场、商业广场与道路施工引导。",
    "dimensions": "底座 280 X 280 毫米 - 高 500 毫米",
    "weight": "1.1 千克",
    "subCategoryLabel": "交通隔离水马与路锥"
  },
  "ap-11-road-barrier-traffic-block": {
    "name": "注水防撞隔离水马 / 交通路障",
    "description": "高密度聚乙烯注水/灌沙防撞隔离水马，互锁拼接卡槽设计，醒目红黄双色，吸能缓冲防撞性能优越，广泛用于高速公路、市政施工与交管分流。",
    "dimensions": "1200 X 500 X 800 毫米",
    "weight": "10 千克 (空重) / 充水后超 100 千克",
    "subCategoryLabel": "交通隔离水马与路锥"
  },
  "ap-12-kerucut-lalu-lintas-standar-ring-top": {
    "name": "环形手柄反光防撞路锥 (70 CM)",
    "description": "70厘米顶部带环手柄工程路锥，便于抓取移动及穿挂警示链条或警戒带，重型加重底座抗风防倾倒，适合道路抢修与高速分流。",
    "dimensions": "底座 360 X 360 毫米 - 高 700 毫米",
    "weight": "2.2 千克",
    "subCategoryLabel": "交通隔离水马与路锥"
  },
  "ap-13-botol-pupuk-pet-100-cc": {
    "name": "100 CC 农化液体肥料PET塑料瓶",
    "description": "100 CC 高阻隔PET农用塑料瓶，耐弱酸弱碱与农化试剂腐蚀，密封防漏盖设计，适用于高浓缩微肥、杀虫剂及试用装液体包装。",
    "dimensions": "直径 45 毫米 - 高 98 毫米",
    "weight": "16 克",
    "subCategoryLabel": "PET农化肥料瓶"
  },
  "ap-14-botol-pupuk-pet-250-cc": {
    "name": "250 CC 农用肥料与农药PET塑料瓶",
    "description": "250 CC 标准农化PET瓶，瓶身抗压耐摔，螺纹口密封严实，适用于植物营养液、除草剂与水溶肥的分装与流通。",
    "dimensions": "直径 58 毫米 - 高 140 毫米",
    "weight": "26 克",
    "subCategoryLabel": "PET农化肥料瓶"
  },
  "ap-15-botol-pupuk-pet-250-cc-with-lining": {
    "name": "250 CC 带铝箔垫片密封农化PET瓶",
    "description": "250 CC 配备电磁感应铝箔封口垫片的农化瓶，彻底杜绝液体挥发与长途颠簸渗漏，确保危险化学液体包装万无一失。",
    "dimensions": "直径 58 毫米 - 高 140 毫米",
    "weight": "27 克",
    "subCategoryLabel": "PET农化肥料瓶"
  },
  "ap-16-botol-pupuk-pet-500-cc-natural": {
    "name": "500 CC 本色半透明农化PET塑料瓶",
    "description": "500 CC 本色高洁净PET瓶，瓶身透明可直观观察内部药液容量，瓶体抗冲击耐老化，是农化行业主力包装规程。",
    "dimensions": "直径 72 毫米 - 高 182 毫米",
    "weight": "38 克",
    "subCategoryLabel": "PET农化肥料瓶"
  },
  "ap-17-botol-pupuk-pet-1-liter-natural": {
    "name": "1升 (1000 CC) 本色农用肥料PET大瓶",
    "description": "1升大容量加厚工业级PET农化瓶，防盗自锁防伪盖，瓶身加强筋增强堆垛刚度，适于大宗叶面肥与有机液肥批发零售。",
    "dimensions": "直径 88 毫米 - 高 235 毫米",
    "weight": "62 克",
    "subCategoryLabel": "PET农化肥料瓶"
  },
  "ap-18-botol-pet-100-cc-with-pump": {
    "name": "100 CC 洁净PET按压泵头化妆品瓶",
    "description": "100 CC 高透亮PET化妆品瓶，配备顺畅按压乳液喷泵，出液细腻均匀，适用于免洗消毒凝胶、护肤爽肤水与精华液。",
    "dimensions": "直径 38 毫米 - 高 135 毫米",
    "weight": "22 克",
    "subCategoryLabel": "化妆品与日化包材"
  },
  "ap-19-botol-pet-gold-300-cc-with-pump": {
    "name": "300 CC 琥珀金高端按压泵PET护肤瓶",
    "description": "300 CC 典雅琥珀金色PET高级瓶，有效阻隔紫外光线保护内部活性成分，配旋转锁扣按压泵，专为高端洗发水与身体乳打造。",
    "dimensions": "直径 56 毫米 - 高 175 毫米",
    "weight": "35 克",
    "subCategoryLabel": "化妆品与日化包材"
  },
  "ap-20-botol-pet-500-ml-with-pump": {
    "name": "500 ML 大容量按压泵PET洗护瓶",
    "description": "500 ML 大容量洁净透明PET按压瓶，手感舒适，泵头回弹迅速，适用于家用洗手液、沐浴露、洗洁精及酒店客房护理。",
    "dimensions": "直径 68 毫米 - 高 210 毫米",
    "weight": "48 克",
    "subCategoryLabel": "化妆品与日化包材"
  },
  "ap-21-botol-minyak-goreng-pet-2-liter-ulir": {
    "name": "2 升 螺旋加强筋PET食用油瓶",
    "description": "2升大容量食用油专用PET瓶，瓶身采用螺旋加强筋设计，显著提高抗压防变形强度，倾倒防滑手感极佳，适于家庭量贩装包装。",
    "dimensions": "105 X 105 X 315 毫米",
    "weight": "48 克",
    "subCategoryLabel": "食用油PET瓶"
  },
  "ap-22-botol-minyak-goreng-pet-1-5-liter": {
    "name": "1.5 升 食品级PET食用油瓶",
    "description": "1.5 升食品级高透明PET食用油瓶，人体工学收腰握持设计，配防滴漏油嘴瓶盖，倾倒平稳不漏油，超市货架展示效果极佳。",
    "dimensions": "直径 92 毫米 - 高 295 毫米",
    "weight": "42 克",
    "subCategoryLabel": "食用油PET瓶"
  },
  "ap-23-botol-minyak-goreng-pet-1-liter-a": {
    "name": "1 升 标准A款PET食用植物油瓶",
    "description": "1升主力规格A款透明PET油瓶，符合FDA/印尼BPOM食品接触标准，晶莹透亮展现纯净油色，螺纹密封防漏性能优异。",
    "dimensions": "直径 80 毫米 - 高 265 毫米",
    "weight": "32 克",
    "subCategoryLabel": "食用油PET瓶"
  },
  "ap-24-botol-minyak-goreng-pet-900-ml": {
    "name": "900 毫升 经济装PET食用油瓶",
    "description": "900毫升经济实用型PET植物油瓶，轻量化高刚性结构，降低包装与物流成本，是快消食用油市场畅销包装。",
    "dimensions": "直径 76 毫米 - 高 255 毫米",
    "weight": "30 克",
    "subCategoryLabel": "食用油PET瓶"
  },
  "ap-25-botol-minyak-goreng-pet-800-ml": {
    "name": "800 毫升 便携装PET食用油瓶",
    "description": "800毫升精巧型食品级PET瓶，适合家庭日常用油、小磨芝麻油及特种植物油包装，手感小巧握持省力。",
    "dimensions": "直径 74 毫米 - 高 245 毫米",
    "weight": "28 克",
    "subCategoryLabel": "食用油PET瓶"
  },
  "ap-26-botol-minyak-goreng-pet-620-ml": {
    "name": "620 毫升 精装PET食用油瓶",
    "description": "620毫升细长高雅PET调味油瓶，线条优美，耐轻度摔落，适用于高档山茶油、果醋及精品厨房调味液体。",
    "dimensions": "直径 68 毫米 - 高 228 毫米",
    "weight": "24 克",
    "subCategoryLabel": "食用油PET瓶"
  },
  "ap-27-botol-minyak-goreng-pet-250-ml": {
    "name": "250 毫升 便携/样品装PET食用油瓶",
    "description": "250毫升迷你食品级PET瓶，专为初榨椰子油、样品试用装及餐饮单人份调味用油定制，轻巧密封防漏。",
    "dimensions": "直径 50 毫米 - 高 165 毫米",
    "weight": "18 克",
    "subCategoryLabel": "食用油PET瓶"
  },
  "ap-28-galon-pet-19-liter": {
    "name": "19升 (5加仑) 食品级PET纯净水大桶",
    "description": "19升 (标准5加仑) 无BPA食品级透明PET饮水桶，晶莹透亮如玻璃质感，耐跌落抗冲击，与所有标准饮水机与抽水泵完美兼容。",
    "dimensions": "直径 270 毫米 - 高 490 毫米",
    "weight": "680 克",
    "subCategoryLabel": "综合PET容器与瓶罐"
  },
  "ap-29-galon-pet-15-liter-with-handle": {
    "name": "15升 带一体式提手PET纯净水桶",
    "description": "15升带侧身一体化坚固手柄PET饮水桶，省力提携，轻松搬运换水，特别适合现代家庭与办公饮用水配送。",
    "dimensions": "直径 255 毫米 - 高 440 毫米",
    "weight": "580 克",
    "subCategoryLabel": "综合PET容器与瓶罐"
  },
  "ap-30-galon-pet-kotak-5-liter-with-handle": {
    "name": "5升 方形便携手提PET纯净水储水桶",
    "description": "5升方形紧凑型PET纯净水桶，顶部配结实加粗提手，方体设计紧凑省空间，易于车载外带、冰箱冷藏与厨房收纳。",
    "dimensions": "160 X 160 X 310 毫米",
    "weight": "140 克",
    "subCategoryLabel": "综合PET容器与瓶罐"
  },
  "ap-31-botol-pet-minuman-bulat-350-ml-500-ml": {
    "name": "350 ML / 500 ML 圆形即饮饮料PET瓶",
    "description": "经典圆形通透PET即饮饮料瓶，配防盗自断圈瓶盖，广泛用于鲜榨果汁、冷萃咖啡、奶茶及乳酸菌饮品包装。",
    "dimensions": "直径 62 毫米 - 高 190 毫米",
    "weight": "22 克",
    "subCategoryLabel": "综合PET容器与瓶罐"
  },
  "ap-32-botol-pet-sabun-cair-450-ml-push-pull-cap": {
    "name": "450 ML 推拉盖PET洗洁精与液体皂瓶",
    "description": "450毫升配备推拉式密封盖的PET包装瓶，开合顺滑出液可控，专为洗洁精、洗车液及日化清洁剂打造。",
    "dimensions": "直径 65 毫米 - 高 215 毫米",
    "weight": "32 克",
    "subCategoryLabel": "综合PET容器与瓶罐"
  },
  "ap-33-botol-pet-air-zam-zam-250-ml": {
    "name": "250 ML 圣水/朝觐纯净水专用PET瓶",
    "description": "250毫升专用水包装瓶，高洁净无味无毒，主要用于朝觐麦加圣水、礼品甘露及圣水伴手礼的安全分装。",
    "dimensions": "直径 52 毫米 - 高 155 毫米",
    "weight": "16 克",
    "subCategoryLabel": "综合PET容器与瓶罐"
  },
  "ap-34-toples-pet-bumbu-200-ml-dengan-flip-top-shaker": {
    "name": "200 ML 翻盖撒粉双开孔PET调味品密封罐",
    "description": "200毫升圆柱形食品级PET透明调味罐，配双开翻盖（一侧多孔撒撒粉、一侧大口倒出），保持调料干燥防潮防结块。",
    "dimensions": "直径 50 毫米 - 高 115 毫米",
    "weight": "24 克",
    "subCategoryLabel": "综合PET容器与瓶罐"
  },
  "ap-35-jerigen-27-liter": {
    "name": "27 升 HDPE重型工业手提塑料桶",
    "description": "27升超大容量高密度聚乙烯手提桶，桶身边角加强防胀筋，耐强力跌落与堆码，适用于工业助剂、商用食用油及大宗液体转运。",
    "dimensions": "291 X 232 X 497 毫米",
    "weight": "1200 克",
    "subCategoryLabel": "HDPE标准手提塑料桶"
  },
  "ap-36-jerigen-22-liter": {
    "name": "22 升 HDPE工业级手提塑料桶",
    "description": "22升工业级防漏塑料桶，兼顾大容量与单人搬运便携性，密闭防渗漏内盖与防盗外盖组合，确保运输安全。",
    "dimensions": "290 X 232 X 419.5 毫米",
    "weight": "1200 克",
    "subCategoryLabel": "HDPE标准手提塑料桶"
  },
  "ap-37-jerigen-20-liter": {
    "name": "20 升 HDPE标准通用型塑料手提桶",
    "description": "行业标准20升吹塑手提塑料桶，市场占有率最高的主力桶型，具有卓越的耐候性、耐冲击性及标准化堆叠槽。",
    "dimensions": "288 X 225 X 398.5 毫米",
    "weight": "870 克",
    "subCategoryLabel": "HDPE标准手提塑料桶"
  },
  "ap-38-jerigen-20-liter-mge": {
    "name": "20 升 MGE型加强款工业塑料桶",
    "description": "MGE型20升特厚重型塑料桶，自重增至1000克，专为极端海运堆垛、重度化学液体及长途颠簸环境特别加固。",
    "dimensions": "260 X 230 X 400 毫米",
    "weight": "1000 克",
    "subCategoryLabel": "HDPE标准手提塑料桶"
  },
  "ap-39-jerigen-18-liter": {
    "name": "18 升 HDPE实用型手提塑料桶",
    "description": "18升实用中大型手提桶，广泛用于商用洗衣液、消毒杀菌液、车辆保养清洗液及车间维修辅料存储。",
    "dimensions": "135 X 85 X 232 毫米",
    "weight": "860 克",
    "subCategoryLabel": "HDPE标准手提塑料桶"
  },
  "ap-40-jerigen-5-liter-lebar": {
    "name": "5 升 宽体稳固型HDPE手提塑料桶",
    "description": "5升宽体加厚手提桶，低重心设计防晃防倾倒，加厚把手提握舒适，适合车载运输与货架平稳陈列。",
    "dimensions": "240 X 100 X 273 毫米",
    "weight": "340 克",
    "subCategoryLabel": "HDPE标准手提塑料桶"
  },
  "ap-41-jerigen-5-liter": {
    "name": "5 升 HDPE标准直立手提塑料桶",
    "description": "5升标准立式手提桶，日化清洁、汽车冷却液与化工原料最广泛采用的轻便包装，配防漏自锁防伪盖。",
    "dimensions": "181 X 126 X 327 毫米",
    "weight": "180 克",
    "subCategoryLabel": "HDPE标准手提塑料桶"
  },
  "ap-42-jerigen-4-5-liter": {
    "name": "4.5 升 HDPE中型手提塑料桶",
    "description": "4.5升中型紧凑手提塑料桶，尺寸微调更利于包装纸箱空间集约化利用，坚固耐用防渗透。",
    "dimensions": "180 X 120 X 320 毫米",
    "weight": "180 克",
    "subCategoryLabel": "HDPE标准手提塑料桶"
  },
  "ap-43-jerigen-4-liter": {
    "name": "4 升 HDPE汽车养护与日化手提桶",
    "description": "4升经典手提桶，机油润滑剂、水箱防冻液与大容量洗洁精通用标准包装，倒液顺畅不挂壁。",
    "dimensions": "193 X 123 X 291 毫米",
    "weight": "170 克",
    "subCategoryLabel": "HDPE标准手提塑料桶"
  },
  "ap-44-jerigen-2-liter": {
    "name": "2 升 HDPE轻便手提塑料桶",
    "description": "2升小巧手提桶，专为家庭日化浓缩液、地板清洁剂及园艺液体肥料零售包装定制，轻便顺手。",
    "dimensions": "135 X 85 X 232 毫米",
    "weight": "99.6 克",
    "subCategoryLabel": "HDPE标准手提塑料桶"
  },
  "ap-45-jerigen-1-8-liter": {
    "name": "1.8 升 HDPE紧凑型塑料手提桶",
    "description": "1.8升精细化容量塑料手提桶，便于消费者单手倾倒操作，是差别化快消品包装的理想方案。",
    "dimensions": "142 X 86 X 236 毫米",
    "weight": "90 克",
    "subCategoryLabel": "HDPE标准手提塑料桶"
  },
  "ap-46-jerigen-1-liter-tinggi": {
    "name": "1 升 细长高款HDPE手提塑料桶",
    "description": "1升细长型高身手提塑料桶，极度节省货架陈列面宽，易于握持倾倒，常用于制动液、刹车油及实验室试剂。",
    "dimensions": "89 X 64 X 225 毫米",
    "weight": "72 克",
    "subCategoryLabel": "HDPE标准手提塑料桶"
  },
  "ap-47-jerigen-1-liter-lebar": {
    "name": "1 升 宽底紧凑款HDPE手提塑料桶",
    "description": "1升宽底紧凑型手提桶，低矮稳固不易倾倒，适合工具箱携带及家庭维修护理液体分装。",
    "dimensions": "128 X 71 X 178 毫米",
    "weight": "65 克",
    "subCategoryLabel": "HDPE标准手提塑料桶"
  },
  "ap-48-jerigen-500-ml": {
    "name": "500 ML 迷你HDPE手提塑料小桶",
    "description": "500毫升袖珍微型手提桶，拥有完整的迷你提手与防漏瓶嘴，是特种润滑油、燃油添加剂及礼品包装的热门选择。",
    "dimensions": "90 X 64.5 X 129.6 毫米",
    "weight": "40 克",
    "subCategoryLabel": "HDPE标准手提塑料桶"
  },
  "ap-49-jerigen-32-5-liter-chemical-biru": {
    "name": "32.5 升 HDPE重级蓝色耐酸碱化工桶",
    "description": "32.5升重型深蓝HDPE化工防腐桶，壁厚坚实（自重1500克），高抗内压防爆防渗，专为强酸强碱、工业溶剂及危险化学品储运研发。",
    "dimensions": "345 X 272 X 443 毫米",
    "weight": "1500 克",
    "subCategoryLabel": "HDPE耐酸碱化工桶"
  },
  "ap-50-jerigen-30-kg-chemical-biru": {
    "name": "30 公斤 (KG) 工业蓝色化工耐酸桶",
    "description": "30公斤重载蓝色化工专用塑料桶，符合国际危包标准，耐硫酸、双氧水及电镀原料等强氧化性介质，抗跌落性能极佳。",
    "dimensions": "298 X 290 X 516 毫米",
    "weight": "1400 克",
    "subCategoryLabel": "HDPE耐酸碱化工桶"
  },
  "ap-51-jerigen-25-kg-chemical-biru": {
    "name": "25 公斤 (KG) 工业级防渗漏化工桶",
    "description": "25公斤高强度化工专用防腐桶，配备带气阀透气内塞与防伪锁紧盖，优异的耐环境应力开裂 (ESCR) 性能保障多层堆叠安全。",
    "dimensions": "295 X 290 X 455 毫米",
    "weight": "1200 克",
    "subCategoryLabel": "HDPE耐酸碱化工桶"
  },
  "ap-52-jerigen-20-kg-chemical": {
    "name": "20 公斤 (KG) 多功能工业耐酸碱桶",
    "description": "20公斤多用途工业化学品包装桶，广泛应用于工业循环水处理药剂、含氯消毒剂、净水絮凝剂及印染化工原料。",
    "dimensions": "287 X 287 X 381 毫米",
    "weight": "900 克",
    "subCategoryLabel": "HDPE耐酸碱化工桶"
  },
  "ap-53-jerigen-oli-5-liter": {
    "name": "5 升 发动机润滑油/机油专用塑料桶",
    "description": "5升优质机油手提桶，专为润滑油与柴机油包装研发，瓶口具备防飞溅倾倒导流设计，耐油耐温抗渗透，尽显高端品质。",
    "dimensions": "209 X 101 X 324.5 毫米",
    "weight": "360 克",
    "subCategoryLabel": "润滑油与机油专用桶"
  },
  "ap-54-jerigen-oli-4-5-liter": {
    "name": "4.5 升 汽车机油与传动油包装桶",
    "description": "4.5升车用润滑油脂包装桶，倾斜式握把符合人体力学，倾倒平顺不滴漏，满足4S店与汽修连锁保养用油需求。",
    "dimensions": "207.3 X 101.4 X 305.4 毫米",
    "weight": "240 克",
    "subCategoryLabel": "润滑油与机油专用桶"
  },
  "ap-55-jerigen-oli-4-liter": {
    "name": "4 升 家用车机油标准手提塑料桶",
    "description": "4升家用轿车机油标准包装桶，四缸发动机换油标准黄金容量，大面积模内贴标/不干胶贴标区域，提升品牌形象。",
    "dimensions": "209 X 101 X 287 毫米",
    "weight": "240 克",
    "subCategoryLabel": "润滑油与机油专用桶"
  },
  "ap-56-jerigen-lipat-5-liter": {
    "name": "5 升 食品级折叠便携储水水桶",
    "description": "5升食品级柔性低密度聚乙烯 (LDPE) 折叠水桶，自带旋转开关水龙头，空桶可彻底压平折叠，专为应急备灾、露营野炊与户外自驾研制。",
    "dimensions": "205 X 181 X 181 毫米",
    "weight": "140 克",
    "subCategoryLabel": "户外便携折叠水桶"
  },
  "ap-57-botol-m-1-liter-panjang": {
    "name": "1 升 细长高款HDPE塑料瓶 (M系列)",
    "description": "1升高身细长型HDPE高密度聚乙烯瓶，具有出色的耐酸碱化学稳定性与耐摔性，广泛用于实验室试剂、工业助剂及液体清洗剂。",
    "dimensions": "直径 85 毫米 - 高 230 毫米",
    "weight": "80 克",
    "subCategoryLabel": "HDPE工业与医药瓶"
  },
  "ap-58-botol-m-1000-mk-tutup-takar": {
    "name": "M1000 MK 带刻度量杯盖HDPE计量瓶",
    "description": "1000毫升配备精准刻度量杯盖的HDPE专业瓶，无需额外量具即可快速精确配比倒取药液，是农药配比与浓缩清洁剂的首选。",
    "dimensions": "205 X 181 X 181 毫米",
    "weight": "140 克",
    "subCategoryLabel": "HDPE工业与医药瓶"
  },
  "ap-59-botol-m-1000": {
    "name": "1000 ML 标准圆型HDPE化工塑料瓶",
    "description": "1000毫升标准圆形高密度聚乙烯瓶，加厚平底稳固抗摔，高密封度防脱螺纹，适用于各类工业液体、润滑油精及化工中间体。",
    "dimensions": "直径 98.5 毫米 - 高 216 毫米",
    "weight": "80 克",
    "subCategoryLabel": "HDPE工业与医药瓶"
  },
  "ap-60-botol-kotak-0-5-kg": {
    "name": "0.5 公斤 (500 ML) 方形HDPE塑料瓶",
    "description": "方形紧凑设计0.5公斤容量HDPE瓶，相比传统圆瓶节省超30%包装纸箱与托盘空间，适用于粉末试剂、化工颗粒及液体助剂包装。",
    "dimensions": "72.5 X 72.5 X 130 毫米",
    "weight": "35 克",
    "subCategoryLabel": "HDPE工业与医药瓶"
  },
  "ap-61-botol-kotak-1-kg": {
    "name": "1 公斤 (1000 ML) 方形加厚HDPE塑料瓶",
    "description": "1公斤大容量方形HDPE瓶，棱角加厚抗摔，整齐码放省空间，适用于兽药原料粉、食品添加剂及工业固液体包装。",
    "dimensions": "89 X 89 X 161 毫米",
    "weight": "75 克",
    "subCategoryLabel": "HDPE工业与医药瓶"
  },
  "ap-62-botol-bioclin": {
    "name": "BIOCLIN 人体工学强力洁厕液专用瓶",
    "description": "专为酸性洁厕剂、瓷砖去油污清洗剂研发的人体工学HDPE瓶，耐强酸腐蚀，握持倾倒防滑顺手，配专业防溅导流嘴。",
    "dimensions": "直径 87.5 毫米 - 高 244 毫米",
    "weight": "65 克",
    "subCategoryLabel": "HDPE工业与医药瓶"
  },
  "ap-63-botol-lysol-1-liter": {
    "name": "1 升 加厚型消毒杀菌液HDPE塑料瓶",
    "description": "110克超厚壁1升高密度聚乙烯瓶，耐次氯酸钠84消毒液与酚类消毒剂腐蚀，不透光抗紫外线，保障医用及家庭消毒剂品质稳定。",
    "dimensions": "直径 97.2 毫米 - 高 200 毫米",
    "weight": "110 克",
    "subCategoryLabel": "HDPE工业与医药瓶"
  },
  "ap-64-botol-hydro": {
    "name": "HYDRO 短款广口高强度HDPE瓶",
    "description": "矮胖款大口径HDPE塑料瓶，加料灌装极速顺畅，适用于水培营养浓缩液、粘稠液体胶体及生化助剂包装。",
    "dimensions": "直径 82 毫米 - 高 147 毫米",
    "weight": "57.2 克",
    "subCategoryLabel": "HDPE工业与医药瓶"
  },
  "ap-65-botol-500-cc-neck-24-mm-with-pump": {
    "name": "500 CC HDPE按压泵头洗手液瓶 (口径24MM)",
    "description": "500 CC 圆柱形HDPE塑料瓶配24mm口径乳液泵，耐酸碱耐油脂，适合工厂车间洗手液、医用洗手消毒凝胶及工业护手膏包装。",
    "dimensions": "直径 65.5 毫米 - 高 133 毫米",
    "weight": "53.4 克",
    "subCategoryLabel": "HDPE工业与医药瓶"
  },
  "ap-66-botol-500-cc-neck-28-mm-with-pump": {
    "name": "500 CC HDPE高流量按压泵瓶 (口径28MM)",
    "description": "500 CC 配28mm大口径强劲抽吸泵的HDPE瓶，出液通畅无堵塞，特别适合高粘度凝胶、磨砂洗手膏及商用洗涤凝露。",
    "dimensions": "直径 74 毫米 - 高 169 毫米",
    "weight": "58.4 克",
    "subCategoryLabel": "HDPE工业与医药瓶"
  },
  "ap-67-botol-oli-900-ml": {
    "name": "900 ML 摩托车四冲程机油专用HDPE瓶",
    "description": "900毫升异型机油瓶，配备细长注油弯嘴导流设计，精准匹配摩托车4T/2T机油加注口，无外溢无漏油。",
    "dimensions": "129.5 X 81.3 X 215.5 毫米",
    "weight": "80 克",
    "subCategoryLabel": "HDPE工业与医药瓶"
  },
  "ap-68-botol-m-50-500-ml": {
    "name": "M系列多规格全能HDPE试剂与样品瓶 (50-500 ML)",
    "description": "M系列多规格高密度聚乙烯塑料瓶家族（涵盖50ml、100ml、250ml、500ml），统一标准化外观，适合药化取样与产品系列化包装。",
    "dimensions": "直径 36.5 至 70 毫米 - 高 68.8 至 181 毫米",
    "weight": "9 至 40 克",
    "subCategoryLabel": "HDPE工业与医药瓶"
  },
  "ap-69-kaleng-plastik-0-75-kg": {
    "name": "0.75 公斤 (KG) 密封防锈工业塑料罐",
    "description": "0.75公斤小规格塑料罐配密封卡扣盖，彻底取代传统易锈马口铁罐，防潮耐酸碱，适用于特种防腐漆、润滑脂与胶粘剂。",
    "dimensions": "直径 114 毫米 - 高 108.5 毫米",
    "weight": "55 克",
    "subCategoryLabel": "涂料桶与工业塑料圆桶"
  },
  "ap-70-kaleng-plastik-1-kg": {
    "name": "1 公斤 (KG) 标准工业涂料与腻子塑料罐",
    "description": "1公斤零售黄金规格工业塑料罐，盖体密封牢固，开合方便耐摔击，广泛用于内外墙涂料色浆、原子灰腻子、油墨及车漆辅料。",
    "dimensions": "直径 114 毫米 - 高 132 毫米",
    "weight": "58 克",
    "subCategoryLabel": "涂料桶与工业塑料圆桶"
  },
  "ap-71-pail-1-kg-mb2-natural": {
    "name": "1 公斤 MB2本色食品级带提手密封圆桶",
    "description": "1公斤本色半透明食品级MB2小圆桶，配备防伪易撕拉密封盖与塑料提手，安全无味，是烘焙果酱、乳酪及调味酱的理想包装。",
    "dimensions": "直径 132.2 毫米 - 高 121.4 毫米",
    "weight": "55 克",
    "subCategoryLabel": "涂料桶与工业塑料圆桶"
  },
  "ap-72-pail-1-kg-mb2-putih-susu": {
    "name": "1 公斤 MB2乳白色遮光防紫外线塑料桶",
    "description": "1公斤高纯净乳白色塑料小桶，遮光抗光敏变质，严密锁扣防泄漏，适用于光敏感乳胶漆、汽车抛光蜡及高档化学品。",
    "dimensions": "直径 114 毫米 - 高 108.5 毫米",
    "weight": "55 克",
    "subCategoryLabel": "涂料桶与工业塑料圆桶"
  },
  "ap-73-pail-5-kg-panjang": {
    "name": "5 公斤 高筒型带坚固提手塑料桶",
    "description": "5公斤深筒加厚工业塑料桶，配备加粗舒适提手，抗跌落耐重压，广泛用于建筑防水涂料、商用调味膏及大包装食品原料。",
    "dimensions": "直径 167 毫米 - 高 199 毫米",
    "weight": "200 克",
    "subCategoryLabel": "涂料桶与工业塑料圆桶"
  },
  "ap-74-pail-10-kg-mb2": {
    "name": "10 公斤 MB2工业级重型涂料密封桶",
    "description": "10公斤大容量工业注塑桶，具有防伪撕拉安全盖与抗疲劳把手，耐受苛刻的堆垛重载，是建筑胶粘剂与工业油漆的标准桶型。",
    "dimensions": "直径 322 毫米 - 高 263.5 毫米",
    "weight": "365 克",
    "subCategoryLabel": "涂料桶与工业塑料圆桶"
  },
  "ap-75-pail-25-kg-mb5": {
    "name": "25 公斤 MB5超重型工业级带胶条大桶",
    "description": "25公斤大容量高刚性工业塑料桶（自重达760克），口沿多重加强筋，配备发泡胶条气密密封盖，专为大宗危险/非危化工原料堆码储运打造。",
    "dimensions": "直径 322 毫米 - 高 370 毫米",
    "weight": "760 克",
    "subCategoryLabel": "涂料桶与工业塑料圆桶"
  },
  "ap-76-float-ball-30-cm": {
    "name": "30 厘米 海洋捕捞高浮力耐压浮球",
    "description": "30厘米高强度抗压海洋浮球，采用抗紫外线耐海水腐蚀原生聚合物注塑，浮力充沛，适合深海拖网、围网及近海养殖浮标标记。",
    "dimensions": "直径 300 毫米",
    "weight": "1300 克",
    "subCategoryLabel": "海洋捕捞与水产养殖"
  },
  "ap-77-float-ball-36-cm": {
    "name": "36 厘米 深水养殖抗风浪浮球 (重2000克)",
    "description": "36厘米重型抗风浪网箱养殖浮球，壁厚坚韧达2000克自重，耐强海流冲击与长时间暴晒，是抗风浪深水网箱养殖的基石浮体。",
    "dimensions": "直径 360 毫米",
    "weight": "2000 克",
    "subCategoryLabel": "海洋捕捞与水产养殖"
  },
  "ap-78-float-ball-40-cm": {
    "name": "40 厘米 特大号海洋极高浮力工程浮标球",
    "description": "40厘米超大容积深海浮标球，提供超大静浮力，经久耐磨抗藤壶附着，专为重型网箱平台、延绳钓捕捞与海上工程导标定制。",
    "dimensions": "直径 400 毫米",
    "weight": "2300 克",
    "subCategoryLabel": "海洋捕捞与水产养殖"
  },
  "ap-79-container-soft-shelled-crab": {
    "name": "软壳蟹与青蟹生态立体养殖盒 (蟹公寓)",
    "description": "软壳蟹独立脱壳养殖专用盒（蟹公寓），设计有精密自排水孔与防残食隔间，极大提高蜕壳成活率与品相，便于立体层叠高效养殖。",
    "dimensions": "260 X 207 X 105 毫米",
    "weight": "232 克",
    "subCategoryLabel": "海洋捕捞与水产养殖"
  },
  "ap-80-clam-basket-type-01": {
    "name": "贝类与牡蛎吊养长条透气网筐 (型号 01)",
    "description": "700x200x200毫米长条型贝类养殖筐，四周精密海水流动网孔促进藻类摄食，耐海水盐蚀，适用于生蚝、文蛤与扇贝的浮筏吊养。",
    "dimensions": "700 X 200 X 200 毫米",
    "weight": "1.41 千克",
    "subCategoryLabel": "海洋捕捞与水产养殖"
  },
  "ap-81-clam-basket-type-02": {
    "name": "贝类与海产采收细长条筐 (型号 02)",
    "description": "850x150x150毫米细长轻巧型海产培育筐，适于狭窄网箱通道穿梭操作，材质坚固耐海水盐雾腐蚀，便于高效分选与起捕运输。",
    "dimensions": "850 X 150 X 150 毫米",
    "weight": "1.2 千克",
    "subCategoryLabel": "海洋捕捞与水产养殖"
  }
},
};
