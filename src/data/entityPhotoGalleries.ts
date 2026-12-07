import type { Locale } from "@/i18n/LanguageContext";

export interface EntityGallerySlide {
  src: string;
  caption: Record<Locale, string>;
  fit?: "cover" | "contain";
  position?: "center" | "top";
}

// Shared 5-photo facility, machinery & team asset set for CV Asia and PT Asia Plastik
const ASIA_PLASTIK_SHARED_GALLERY: EntityGallerySlide[] = [
  {
    src: "/images/web/entities/asia-plastik-1.webp",
    caption: {
      id: "Tampak Depan Gedung Operasional & Pabrik",
      en: "Main Operational Building & Factory Facade",
      zh: "运营总部与生产工厂外景",
    },
    fit: "cover",
    position: "center",
  },
  {
    src: "/images/web/entities/asia-plastik-2.webp",
    caption: {
      id: "Suasana Lantai Produksi & Area Manufaktur",
      en: "Production Floor & Manufacturing Operations",
      zh: "生产车间与制造作业现场",
    },
    fit: "cover",
    position: "center",
  },
  {
    src: "/images/web/entities/asia-plastik-3.webp",
    caption: {
      id: "Mesin Blow Moulding Kapasitas Besar & Teknisi",
      en: "Large-Capacity Blow Moulding Machinery & Technicians",
      zh: "大型中空吹塑设备与技术团队",
    },
    fit: "cover",
    position: "center",
  },
  {
    src: "/images/web/entities/asia-plastik-4.webp",
    caption: {
      id: "Tim Manajemen & Pengembangan Produk",
      en: "Management & Product Development Team",
      zh: "管理层与产品研发团队",
    },
    fit: "cover",
    position: "top",
  },
  {
    src: "/images/web/entities/asia-plastik-5.webp",
    caption: {
      id: "Tim Quality Control & Inspeksi Mutu Produk",
      en: "Quality Control & Product Inspection Team",
      zh: "质量控制与成品检验团队",
    },
    fit: "cover",
    position: "top",
  },
];

export const ENTITY_PHOTO_GALLERIES: Record<string, EntityGallerySlide[]> = {
  "cv-asia": ASIA_PLASTIK_SHARED_GALLERY,
  "pt-asia-plastik": ASIA_PLASTIK_SHARED_GALLERY,

  "pt-asia-pramulia": [
    {
      src: "/images/web/entities/aspra-4.webp",
      caption: {
        id: "Manajemen PT Asia Pramulia Tbk pada Associate Gathering 2025",
        en: "PT Asia Pramulia Tbk Leadership at Associate Gathering 2025",
        zh: "PT Asia Pramulia Tbk 管理团队出席 2025 合作伙伴峰会",
      },
      fit: "cover",
      position: "center",
    },
    {
      src: "/images/web/entities/aspra-5.webp",
      caption: {
        id: "Eksekutif ASPRA Meninjau Lini Kemasan PET Showroom",
        en: "ASPRA Executives Reviewing PET Packaging Showroom Line",
        zh: "ASPRA 管理层检视展厅 PET 包装系列产品",
      },
      fit: "cover",
      position: "top",
    },
    {
      src: "/images/web/entities/aspra-2.webp",
      caption: {
        id: "Penghargaan K3 Perkantoran Terbaik Kota Surabaya",
        en: "Best Office OHS (K3) Award of Surabaya City",
        zh: "荣获泗水市最佳办公职业健康安全 (K3) 奖",
      },
      fit: "contain",
      position: "center",
    },
    {
      src: "/images/web/entities/aspra-1.webp",
      caption: {
        id: "Tim PT Asia Pramulia Tbk dalam Aksi Lingkungan",
        en: "PT Asia Pramulia Tbk Team Environmental Initiative",
        zh: "PT Asia Pramulia Tbk 环保公益团队",
      },
      fit: "cover",
      position: "top",
    },
    {
      src: "/images/web/entities/aspra-3.webp",
      caption: {
        id: "Tim ASPRA Peduli dalam Program Sosial",
        en: "ASPRA Care Team Social Responsibility Program",
        zh: "ASPRA 关爱团队社会公益行动",
      },
      fit: "cover",
      position: "top",
    },
  ],

  "pt-bioplast-unggul": [
    {
      src: "/images/web/entities/bioplast-1.webp",
      caption: {
        id: "Kawasan Gedung Pabrik & Pergudangan Bioplast",
        en: "Bioplast Factory Complex & Warehouse Facility",
        zh: "Bioplast 厂区与现代化仓储全景",
      },
      fit: "cover",
      position: "center",
    },
    {
      src: "/images/web/entities/bioplast-2.webp",
      caption: {
        id: "Lini Mesin Produksi & Inspeksi Botol Otomatis",
        en: "Automated Bottle Production & Inspection Machinery",
        zh: "自动化塑料瓶生产与检测线",
      },
      fit: "cover",
      position: "center",
    },
    {
      src: "/images/web/entities/bioplast-3.webp",
      caption: {
        id: "Operator Mesin di Lantai Produksi Bioplast",
        en: "Machine Operator on the Bioplast Production Floor",
        zh: "Bioplast 车间一线机械操作人员",
      },
      fit: "cover",
      position: "top",
    },
    {
      src: "/images/web/entities/bioplast-4.webp",
      caption: {
        id: "Tampak Gedung Kantor PT Bioplast Unggul",
        en: "PT Bioplast Unggul Office Building Facade",
        zh: "PT Bioplast Unggul 办公大楼外景",
      },
      fit: "cover",
      position: "center",
    },
    {
      src: "/images/web/entities/bioplast-5.webp",
      caption: {
        id: "Grand Opening Marketing Office PT Bioplast Unggul",
        en: "PT Bioplast Unggul Marketing Office Grand Opening",
        zh: "PT Bioplast Unggul 营销中心盛大开业合影",
      },
      fit: "cover",
      position: "center",
    },
  ],

  "pt-yoewono-jaya-mandiri": [
    {
      src: "/images/web/entities/yjm-1.webp",
      caption: {
        id: "Suasana Lantai Pabrik & Jalur Konveyor Botol",
        en: "Factory Floor & Automated Bottle Conveyor Line",
        zh: "工厂车间与自动化瓶装输送生产线",
      },
      fit: "cover",
      position: "center",
    },
    {
      src: "/images/web/entities/yjm-2.webp",
      caption: {
        id: "Mesin Rotary Stainless Steel di Lantai Produksi",
        en: "Stainless Steel Rotary Machine on Production Floor",
        zh: "车间不锈钢旋转灌装与包装设备",
      },
      fit: "cover",
      position: "center",
    },
    {
      src: "/images/web/entities/yjm-3.webp",
      caption: {
        id: "Instalasi Sistem Konveyor Pengemasan Industri",
        en: "Industrial Packaging Conveyor Line Installation",
        zh: "工业包装输送系统现场安装",
      },
      fit: "cover",
      position: "center",
    },
    {
      src: "/images/web/entities/yjm-4.webp",
      caption: {
        id: "Sistem Mesin Palletizing & Lini Pengemasan YJM",
        en: "YJM Automated Palletizing & Packaging Line System",
        zh: "YJM 自动化码垛与整线包装设备",
      },
      fit: "contain",
      position: "center",
    },
    {
      src: "/images/web/entities/yjm-5.webp",
      caption: {
        id: "Unit Mesin Pengemasan Minuman Otomatis",
        en: "Automated Beverage Packaging Machine Unit",
        zh: "全自动饮料包装生产机组",
      },
      fit: "contain",
      position: "center",
    },
  ],

  "pt-jaya-inovatif-masindo": [
    {
      src: "/images/web/entities/jim-1.webp",
      caption: {
        id: "Suasana Lini Mesin PET Blow-Molding di Pabrik",
        en: "PET Blow-Molding Production Line Atmosphere",
        zh: "PET 吹瓶生产线现场作业环境",
      },
      fit: "cover",
      position: "center",
    },
    {
      src: "/images/web/entities/jim-2.webp",
      caption: {
        id: "Mesin PET Blow-Molding ECO Series Automatic Servo",
        en: "ECO Series Automatic Servo PET Blow-Molding Machine",
        zh: "ECO 系列全自动伺服 PET 吹瓶机",
      },
      fit: "contain",
      position: "center",
    },
    {
      src: "/images/web/entities/jim-3.webp",
      caption: {
        id: "Mesin TURBO Series Full Servo High-Speed",
        en: "TURBO Series Full Servo High-Speed Blow-Molding",
        zh: "TURBO 系列全伺服高速吹瓶机",
      },
      fit: "contain",
      position: "center",
    },
    {
      src: "/images/web/entities/jim-4.webp",
      caption: {
        id: "Mesin Large Bottle Servo Automatic BS Series",
        en: "BS Series Large Bottle Servo Automatic Machine",
        zh: "BS 系列大瓶全自动伺服吹瓶机",
      },
      fit: "contain",
      position: "center",
    },
    {
      src: "/images/web/entities/jim-5.webp",
      caption: {
        id: "Mesin Blow-Molding Industri Berkapasitas Tinggi",
        en: "High-Output Industrial Blow-Molding System",
        zh: "高产能工业级吹塑成型机组",
      },
      fit: "contain",
      position: "center",
    },
  ],

  "pt-sinergi-abadi-plastik": [
    {
      src: "/images/web/entities/siaplast-1.webp",
      caption: {
        id: "Armada Pengiriman & Gedung Operasional Siaplast",
        en: "Siaplast Delivery Fleet & Operational Building",
        zh: "Siaplast 配送车队与运营基地外景",
      },
      fit: "cover",
      position: "center",
    },
    {
      src: "/images/web/entities/siaplast-2.webp",
      caption: {
        id: "Mesin Vibratory Feeder Pengolahan Bijih Plastik Virgin",
        en: "Vibratory Feeder Machinery for Virgin Resin Pellets",
        zh: "原生塑料颗粒振动给料筛选设备",
      },
      fit: "cover",
      position: "center",
    },
    {
      src: "/images/web/entities/siaplast-3.webp",
      caption: {
        id: "Tim Operasional Memeriksa Kualitas Resin Murni",
        en: "Operations Staff Inspecting Pure Virgin Resin Quality",
        zh: "运营人员现场检验高纯度原生树脂颗粒",
      },
      fit: "cover",
      position: "center",
    },
    {
      src: "/images/web/entities/siaplast-4.webp",
      caption: {
        id: "Inspeksi Higienis Material Polimer Original",
        en: "Hygienic Inspection of Original Polymer Material",
        zh: "原厂聚合物材料洁净质检流程",
      },
      fit: "cover",
      position: "center",
    },
    {
      src: "/images/web/entities/siaplast-5.webp",
      caption: {
        id: "Jaringan Kontainer & Logistik Distribusi Resin",
        en: "Container & National Resin Distribution Logistics",
        zh: "树脂原料集装箱物流与配送网络",
      },
      fit: "cover",
      position: "center",
    },
  ],
};
