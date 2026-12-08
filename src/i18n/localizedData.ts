import {
  ASIA_GROUP_DATA,
  CertificationItem,
  CsrInitiative,
  CustomerLogoSector,
  GalleryProductCategory,
  GalleryProductItem,
  Subsidiary,
  TimelineMilestone,
} from "@/data/asiaGroupData";
import { Locale } from "./LanguageContext";
import { ASIA_PLASTIK_PRODUCT_TRANSLATIONS } from "@/data/asiaPlastikProducts";

type TimelineCategory = TimelineMilestone["category"];
type SubsidiaryCategory = Subsidiary["category"];
type CsrCategory = NonNullable<CsrInitiative["category"]>;

interface TimelineOverlay {
  categoryLabel: string;
  location: string;
  subtitle?: string;
  description: string;
}

interface SubsidiaryOverlay {
  categoryLabel: string;
  location: string;
  tagline: string;
  fullParagraphs: string[];
  productList?: string[];
  highlights: string[];
}

interface CsrOverlay {
  categoryLabel: string;
  title: string;
  location: string;
  summary: string;
  fullParagraphs: string[];
  metricBadge: string;
}

interface CertificationOverlay {
  name: string;
  holder: string;
  issuer: string;
  initialDate?: string;
  issuedDate?: string;
  validUntil?: string;
  address?: string;
  scope: string;
  highlights?: string[];
}

interface GalleryProductOverlay {
  name: string;
  description: string;
  subCategoryLabel?: string;
  dimensions?: string;
  weight?: string;
}

interface LocaleDataPack {
  brand: {
    tagline: string;
    origin: string;
    techniques: string[];
    coreSectors: string[];
    exportMarkets: string[];
    aboutParagraphs: string[];
  };
  founder: {
    title: string;
    birth: string;
    bio: string;
    vision: string;
    mission: string;
  };
  contact: {
    address: string;
    commitment: string;
  };
  timelineCategories: Record<TimelineCategory, string>;
  subsidiaryCategories: Record<SubsidiaryCategory, string>;
  csrCategories: Record<CsrCategory, string>;
  galleryCategories: Record<GalleryProductCategory, string>;
  customerSectors: Record<CustomerLogoSector, string>;
  timeline: Record<string, TimelineOverlay>;
  subsidiaries: Record<string, SubsidiaryOverlay>;
  csrInitiatives: Record<string, CsrOverlay>;
  certifications: Record<string, CertificationOverlay>;
  galleryProducts: Record<string, GalleryProductOverlay>;
}

const DATA_TRANSLATIONS: Record<Exclude<Locale, "id">, LocaleDataPack> = {
  en: {
    brand: {
      tagline: "A leading global-standard plastic manufacturing group.",
      origin: "Sidodadi, Surabaya, Indonesia",
      techniques: ["Injection Moulding", "Blow Moulding"],
      coreSectors: [
        "Food & Beverage",
        "Cosmetics",
        "Household Goods",
        "Chemicals",
        "Civil & Infrastructure",
      ],
      exportMarkets: [
        "Indonesia",
        "Malaysia",
        "Philippines",
        "India",
        "Vietnam",
        "Australia",
        "Singapore",
        "South Africa",
      ],
      aboutParagraphs: [
        "Asia Group is a leading plastic manufacturing group in Indonesia with over 40 years of industrial experience. Starting from a family business established in 1962 in Sidodadi, Surabaya, Asia Group has grown into a trusted partner delivering high-quality packaging solutions across diverse industries.",
        "Built on decades of operational expertise and technological advancement, Asia Group focuses on injection moulding and blow moulding, producing a wide portfolio of precision plastic packaging tailored for food and beverage, cosmetics, and household goods.",
        "As consumer expectations and market dynamics continue to evolve, we remain steadfast in innovation, consistently raising product quality and service excellence. Customer trust and satisfaction sit at the center of our operations.",
        "Over the years, Asia Group has forged strategic partnerships with major corporations across Indonesia, delivering packaging that is not only functional and durable, but also safe and environmentally responsible.",
        "Our footprint extends well beyond Indonesia. Today, our products reach customers in Malaysia, the Philippines, India, Vietnam, Australia, Singapore, and South Africa, demonstrating global competitiveness backed by uncompromising quality standards.",
        "Alongside plastic manufacturing, Asia Group has diversified into circular plastic recycling and industrial trading, reflecting our commitment to environmental stewardship and integrated industrial value creation.",
      ],
    },
    founder: {
      title: "Founder of Asia Group",
      birth: "Surabaya, January 21, 1955",
      bio: "Mr. Alex Yoe was born in Surabaya on January 21, 1955. Growing up in a family rooted in the plastic manufacturing industry immersed him in the craft from an early age. In his twenties, he pioneered his own plastic helmet manufacturing facility, achieving widespread market success. To this day, Mr. Alex remains driven by continuous learning and adopting the latest plastic manufacturing technologies.",
      vision:
        "Continuously pursuing knowledge and innovation fueled by curiosity and sustainable growth.",
      mission:
        "Giving back sincerely to society and the environment through every action to create positive impact, sustainability, and lasting contribution across every facet of life.",
    },
    contact: {
      address:
        "Jalan Rungkut Industri III/52, Surabaya, East Java, Indonesia 60293",
      commitment:
        "Our management commitment is to continuously enhance product quality and service excellence.",
    },
    timelineCategories: {
      "Manufaktur Plastik": "Plastic Manufacture",
      "Daur Ulang": "Recycling",
      "Perusahaan Dagang": "Trading Company",
      Warisan: "Heritage",
    },
    subsidiaryCategories: {
      "Manufaktur Plastik": "Plastic Manufacture",
      "Daur Ulang": "Recycling",
      "Perusahaan Dagang": "Trading Company",
    },
    csrCategories: {
      Lingkungan: "Environment",
      Sosial: "Social",
    },
    galleryCategories: {
      "Kemasan Minuman & F&B": "Beverage & F&B Packaging",
      "Toples & Kemasan Makanan": "Food & Spice Jars",
      "Industri, Kimia & Logistik": "Industrial, Chemical & Logistics",
      "Infrastruktur & Keselamatan Jalan": "Infrastructure & Road Safety",
      "Mesin Kemasan & Minuman": "Packaging & Beverage Machinery",
      "Biji Plastik (Virgin Resin)": "Plastic Resins (Virgin Pellets)",
    },
    customerSectors: {
      "F&B & Konsumsi": "F&B & Consumer",
      "Kosmetik & Farmasi": "Cosmetics & Pharma",
      "Kimia, Agrokimia & Cat": "Chemicals, Agro & Paint",
      "Manufaktur & Institusi": "Manufacturing & Institutions",
    },
    timeline: {
      "1982-CV Asia": {
        categoryLabel: "Plastic Manufacture",
        location: "SIER Industrial Estate, Surabaya",
        description:
          "In 1982, Asia Group built its first factory, CV Asia, on a 4,600 m² site inside the SIER Industrial Estate, Surabaya.",
      },
      "1985-CV Asia Maju": {
        categoryLabel: "Heritage",
        location: "Central Java",
        description:
          "In 1985, in collaboration with business partners, Asia Plastik expanded into Central Java by founding CV Asia Maju as part of its strategic regional growth.",
      },
      "1991-PT Asia Pramulia Tbk (ASPRA)": {
        categoryLabel: "Plastic Manufacture",
        subtitle: "Formerly PT Naralex",
        location: "Sidoarjo, East Java",
        description:
          "To serve growing demand for plastic packaging in East Java, Asia Group established PT Naralex in Sidoarjo in 1991, later becoming PT Asia Pramulia Tbk.",
      },
      "2000-PT Bioplast Unggul": {
        categoryLabel: "Plastic Manufacture",
        subtitle: "Formerly Central Asia",
        location: "Pasar Kemis, Tangerang, West Java",
        description:
          "In 2000, Asia Plastik expanded into West Java by establishing the Central Asia plant in Pasar Kemis, Tangerang, now operating as PT Bioplast Unggul.",
      },
      "2002-PT Sinergi Abadi Plastik (Siaplast)": {
        categoryLabel: "Trading Company",
        subtitle: "Formerly Himpunan Abadi",
        location: "Indonesia",
        description:
          "Founded in 2002 as plastic resin trading company Himpunan Abadi, and rebranded in 2024 as PT Sinergi Abadi Plastik (Siaplast).",
      },
      "2009-PT Yoewono Jaya Mandiri (YJM)": {
        categoryLabel: "Trading Company",
        location: "Surabaya, Indonesia",
        description:
          "Established as a trading company supplying preform moulds, now evolved into a specialist supplier and in-house producer of geosynthetics, Prefabricated Vertical Drains (PVD), and draincell systems.",
      },
      "2011-PT Asia Plastik": {
        categoryLabel: "Plastic Manufacture",
        location: "SIER Industrial Estate, Surabaya",
        description:
          "In 2011, to expand production capacity, Asia Plastik acquired an additional 1.25 hectares in the SIER Industrial Estate, Surabaya.",
      },
      "2015-PT Asia Plastik (Gunung Gangsir)": {
        categoryLabel: "Recycling",
        location: "Gunung Gangsir Industrial Area, Pasuruan",
        description:
          "In 2015, Asia Plastik acquired 15 hectares in Gunung Gangsir, Pasuruan to establish a large-scale plastic recycling center supporting environmental sustainability.",
      },
      "2024-PT Jaya Inovatif Masindo (JIM)": {
        categoryLabel: "Trading Company",
        location: "Indonesia",
        description:
          "PT Jaya Inovatif Masindo focuses on supplying high-performance plastic packaging machinery, specializing in PET blow-molding technology.",
      },
    },
    subsidiaries: {
      "cv-asia": {
        categoryLabel: "Plastic Manufacture",
        location:
          "SIER Industrial Estate, Surabaya (4,600 m² + 1.25 ha expansion in 2011)",
        tagline: "Pioneering Plant & Multi-Sector Packaging Leader",
        fullParagraphs: [
          "In 1982, Asia Group founded its very first plant, CV Asia, inside the SIER Industrial Estate, Surabaya, spanning 4,600 square meters. Focused on plastic manufacturing, CV Asia has grown into a premier industry leader.",
          "The facility produces a comprehensive range of plastic products, including plastic pallets, industrial crates, foldable boxes, traffic cones, traffic barriers, PET bottles (for beverages, cooking oil, fertilizers, and cosmetics), spice jars, PET water gallons, jerrycans, HDPE bottles, plastic cans, pails, float balls, crab baskets, and shell baskets.",
          "In 2011, CV Asia expanded its manufacturing footprint by acquiring an additional 1.25 hectares in the SIER Industrial Estate to keep pace with rising market demand.",
          "Backed by decades of craftsmanship and strict quality standards, CV Asia continues to deliver high-grade packaging for food & beverage, chemical, and cosmetic brands through continuous investment in innovation and sustainability.",
        ],
        productList: [
          "Plastic Pallets",
          "Industrial Crates",
          "Foldable Boxes",
          "Traffic Cones",
          "Road Barriers (Traffic Blocks)",
          "PET Bottles (Beverages, Oil, Agro, Cosmetics)",
          "Spice Jars",
          "PET Water Gallons",
          "Plastic Jerrycans",
          "HDPE Bottles",
          "Plastic Cans",
          "Wall Paint & Industrial Pails",
          "Float Balls",
          "Crab Baskets",
          "Shell Baskets",
        ],
        highlights: [
          "Founded 1982 in SIER Industrial Estate, Surabaya (4,600 m²)",
          "+1.25-hectare facility expansion at SIER completed in 2011",
          "Complete portfolio for industrial logistics, road safety & F&B packaging",
          "Serving F&B, chemical, cosmetic, logistics & fishery sectors",
        ],
      },
      "pt-asia-pramulia": {
        categoryLabel: "Plastic Manufacture",
        location:
          "Sidoarjo & Gunung Gangsir, Pasuruan (2024 PET Gallon Facility)",
        tagline: "Standard & Custom Packaging for SMEs to Large Enterprises",
        fullParagraphs: [
          "In 1991, Asia Group founded PT Naralex in Sidoarjo, East Java, to meet rapidly growing regional demand for plastic packaging. Now known as PT Asia Pramulia Tbk (ASPRA), the company provides tailored packaging solutions ranging from SMEs to large enterprises.",
          "ASPRA manufactures PET, HDPE, and PP bottles, jars, and containers for food & beverage, cosmetics, and chemical industries, offering both catalog standard moulds and custom designs.",
          "Committed to innovation, quality, and sustainability, ASPRA's modern facilities uphold strict quality standards that elevate partner brand value with reliable, efficient packaging.",
          "In 2024, PT Asia Pramulia Tbk launched a dedicated new facility in Gunung Gangsir, Pasuruan focused on PET water gallon production to serve the growing drinking water industry.",
        ],
        productList: [
          "PET, HDPE & PP Bottles",
          "Jars & Packaging Containers",
          "Standard Catalog Packaging",
          "Custom Moulded Packaging",
          "PET Water Gallons (2024 Gunung Gangsir Plant)",
        ],
        highlights: [
          "Founded 1991 in Sidoarjo (originally PT Naralex)",
          "New 2024 Gunung Gangsir plant dedicated to PET water gallons",
          "Standard & custom packaging in PET, HDPE, and PP",
          "Serving SMEs to multinational corporations across F&B, cosmetics & chemicals",
        ],
      },
      "pt-bioplast-unggul": {
        categoryLabel: "Plastic Manufacture",
        location: "Pasar Kemis, Tangerang, West Java",
        tagline: "West Java Manufacturing Hub Serving Western Indonesia",
        fullParagraphs: [
          "In 2000, Asia Group expanded into West Java by establishing its third manufacturing plant, Central Asia, in Pasar Kemis, Tangerang, now operating as PT Bioplast Unggul.",
          "PT Bioplast Unggul specializes in plastic packaging manufacturing, delivering dependable packaging for both small-to-medium enterprises and major industrial corporations.",
          "The plant manufactures high-quality PET, HDPE, and PP packaging for food & beverage, cosmetics, chemicals, and beyond, available in both standard and custom specifications.",
          "As an integral part of Asia Group, its strategic location in Greater Jakarta strengthens regional distribution and customer responsiveness across Western Indonesia.",
        ],
        productList: [
          "PET Bottles & Jars",
          "HDPE & PP Containers",
          "Standard Packaging",
          "Custom Packaging",
        ],
        highlights: [
          "Founded 2000 (originally Central Asia) in Pasar Kemis, Tangerang",
          "Strategic plant serving West Java and Western Indonesia",
          "PET, HDPE & PP packaging in standard and custom lines",
          "Supporting SMEs through enterprise-scale supply chains",
        ],
      },
      "pt-asia-plastik": {
        categoryLabel: "Recycling",
        location: "Gunung Gangsir, Pasuruan (15 Hectares)",
        tagline: "15-Hectare Circular Plastic Processing & Recycling Center",
        fullParagraphs: [
          "In 2015, Asia Group expanded its sustainability initiatives by acquiring 15 hectares in the Gunung Gangsir Industrial Area, Pasuruan.",
          "This site houses PT Asia Plastik's integrated plastic waste processing and recycling plant. Committed to the circular economy, PT Asia Plastik transforms post-consumer and industrial plastic waste into high-grade recycled PET, HDPE, and PP raw materials for internal group manufacturing and external domestic/export producers.",
          "Amid rising global focus on plastic stewardship, PT Asia Plastik plays a vital role in Asia Group's closed-loop supply chain, helping reduce landfill waste while conserving virgin resources.",
        ],
        productList: [
          "Recycled PET Raw Material",
          "Recycled HDPE Raw Material",
          "Recycled PP Raw Material",
          "Post-Consumer & Industrial Waste Processing",
        ],
        highlights: [
          "Processes PET, HDPE, and PP waste into high-grade recycled materials",
          "Supports Asia Group's integrated closed-loop supply chain",
          "Supplies recycled feedstocks domestically and internationally",
          "Reduces landfill plastic waste and conserves virgin resources",
        ],
      },
      "pt-yoewono-jaya-mandiri": {
        categoryLabel: "Trading Company",
        location: "Surabaya, Indonesia",
        tagline:
          "Geosynthetics, In-House PVD & Draincell Systems for Civil Infrastructure",
        fullParagraphs: [
          "PT Yoewono Jaya Mandiri (YJM) is a trading and engineering manufacturer specializing in geosynthetic materials as well as an in-house producer of Prefabricated Vertical Drains (PVD) and draincell systems. Headquartered in Surabaya, YJM serves civil engineering, construction, and infrastructure projects across Indonesia.",
          "YJM focuses on advanced geosynthetic solutions for soil stabilization, erosion control, drainage, and structural reinforcement, with in-house PVD and draincell widely deployed in land reclamation, highway construction, and foundation improvement.",
          "Backed by a dedicated engineering team and strong nationwide project portfolio, YJM delivers technically reliable and environmentally responsible infrastructure solutions.",
        ],
        productList: [
          "Geosynthetic Materials",
          "Prefabricated Vertical Drains (PVD) (In-House)",
          "Draincell Systems (In-House)",
          "Soil Stabilization & Erosion Control",
          "Land Reclamation, Road & Foundation Improvement",
        ],
        highlights: [
          "In-house production of Prefabricated Vertical Drains (PVD) & draincell",
          "Geosynthetic solutions for soil stabilization, erosion control & drainage",
          "Structural reinforcement for land reclamation, highways & foundations",
          "Proven civil engineering project portfolio across Indonesia",
        ],
      },
      "pt-jaya-inovatif-masindo": {
        categoryLabel: "Trading Company",
        location: "Indonesia",
        tagline:
          "High-Performance Plastic Packaging Machinery & PET Blow-Molding Technology",
        fullParagraphs: [
          "PT Jaya Inovatif Masindo (JIM) specializes in supplying plastic packaging manufacturing machinery, with core expertise in PET blow-molding systems. Backed by nearly 40 years of group industrial experience, JIM delivers innovative solutions tailored to evolving client production needs.",
          "JIM provides high-efficiency machinery engineered to boost output, safeguard product consistency, and scale with businesses of every size, supported end-to-end from machine selection and commissioning through after-sales technical service.",
        ],
        productList: [
          "PET Blow-Molding Machines",
          "Plastic Packaging Machinery",
          "Equipment Selection Consulting",
          "Installation & After-Sales Technical Support",
        ],
        highlights: [
          "PET blow-molding machines engineered for efficiency and consistency",
          "Comprehensive guidance from machinery selection to installation",
          "Dedicated after-sales service and engineering support team",
          "Scalable machinery solutions from SMEs to industrial factories",
        ],
      },
      "pt-sinergi-abadi-plastik": {
        categoryLabel: "Trading Company",
        location: "Indonesia (siaplast.id)",
        tagline: "Trusted Polymer Resin Distributor Serving 500+ B2B Clients",
        fullParagraphs: [
          "Founded in 2002 (formerly Himpunan Abadi, rebranded in 2024), PT Sinergi Abadi Plastik, widely known as Siaplast, is a trusted distributor of high-grade polymer resins sourced directly from premier domestic and international producers.",
          "Siaplast offers a complete polymer lineup, including PE, PP, PET, HDPE, LDPE, LLDPE, and ABS, compatible with injection molding, blow molding, extrusion, thermoforming, and compression molding for food containers, industrial packaging, housewares, automotive parts, furniture, and toys.",
          "Having served over 500 B2B clients across more than 20 years, Siaplast provides competitive wholesale pricing and flexible payment terms tailored to partner businesses (siaplast.id).",
        ],
        productList: [
          "PE & PP Resins",
          "PET & HDPE Resins",
          "LDPE, LLDPE & ABS Resins",
          "Injection & Blow Molding Grades",
          "Extrusion, Thermoforming & Compression Grades",
        ],
        highlights: [
          "Comprehensive polymer range: PE, PP, PET, HDPE, LDPE, LLDPE & ABS",
          "Compatible with injection, blow molding, extrusion & thermoforming",
          "Trusted by 500+ B2B clients across more than 20 years",
          "Competitive wholesale pricing with flexible payment terms",
        ],
      },
    },
    csrInitiatives: {
      "kenjeran-cleanup": {
        categoryLabel: "Environment",
        title: "Environment – Kenjeran Beach Cleanup",
        location: "Kenjeran Coastline, Surabaya",
        summary:
          "Coastal cleanup action by PT Asia Pramulia Tbk (ASPRA) mobilizing 30–40 team members to reduce coastal plastic pollution.",
        fullParagraphs: [
          "PT Asia Pramulia Tbk (ASPRA) organized a beach cleanup at Kenjeran Beach, Surabaya in concrete response to the 2023 Ministry of Environment and Forestry (KLHK) report documenting 17.4 million tons of annual waste in Indonesia, 18% of which is plastic.",
          "Carrying forward our sustainability commitment since 1991, 30–40 ASPRA team members actively collected and sorted coastal debris, while reinforcing long-term PET plastic recycling collaboration.",
        ],
        metricBadge: "30–40 Team Members",
      },
      "wonorejo-mangrove": {
        categoryLabel: "Environment",
        title: "Environment – Wonorejo Mangrove Conservation",
        location: "Wonorejo River Coastline, Surabaya",
        summary:
          "Planting of 500 mangrove seedlings alongside coastal cleanup at Wonorejo River, Surabaya by PT Asia Pramulia Tbk (ASPRA).",
        fullParagraphs: [
          "PT Asia Pramulia Tbk (ASPRA) strengthened its environmental stewardship through a mangrove conservation CSR initiative along Surabaya's eastern coastline.",
          "Along the Wonorejo River estuary in Surabaya, the ASPRA team planted 500 mangrove seedlings while conducting a thorough shoreline cleanup.",
          "This initiative protects coastal habitats, curtails plastic pollution, and sustains local biodiversity for lasting social, ecological, and economic benefits.",
        ],
        metricBadge: "500 Mangrove Seedlings",
      },
      "hargo-dedali": {
        categoryLabel: "Social",
        title: "Social – Christmas Elderly Care Visit",
        location: "Hargo Dedali Elderly Home, Surabaya",
        summary:
          "A heartwarming Christmas charity visit sharing care and joy with senior residents at Panti Werdha Hargo Dedali, Surabaya.",
        fullParagraphs: [
          "During the Christmas season, employees of PT Asia Pramulia Tbk (ASPRA) held a community outreach visit at Panti Werdha Hargo Dedali, an elderly care home in Surabaya.",
          "Themed 'Let's Share, Sharing is Caring', the initiative brought warmth, fellowship, and genuine attention to the senior residents living at the home.",
          "This action reflects ASPRA's enduring commitment to fostering meaningful community bonds and a culture of compassion.",
        ],
        metricBadge: "Hargo Dedali Home",
      },
      "sola-gratia": {
        categoryLabel: "Social",
        title: "Social – Orphanage Charity & Educational Outing",
        location: "Sola Gratia Orphanage & Transmart, Surabaya",
        summary:
          "PT Asia Plastik's social outreach with Sola Gratia Orphanage combining essential staple donations with an educational & recreational outing at Transmart.",
        fullParagraphs: [
          "PT Asia Plastik hosted a social outreach gathering with children from Sola Gratia Orphanage to share encouragement, warmth, and tangible support for young generations.",
          "Activities included donating daily necessities followed by an enjoyable educational and recreational outing at Transmart filled with interactive games.",
          "Asia Plastik hopes this program inspires children's enthusiasm for learning while cultivating long-term positive community impact.",
        ],
        metricBadge: "Sola Gratia & Transmart",
      },
    },
    certifications: {
      "food-grade": {
        name: "Food Grade Certification",
        holder: "Titanvene® HD5401GA Resin (Asia Group Material Standard)",
        issuer: "PT Lotte Chemical Titan Nusantara",
        issuedDate: "February 18, 2013",
        address:
          "Cilegon Plant, Banten & Pasir Gudang, Johor (Group Raw Material Standard)",
        scope:
          "Confirmation statement from PT Lotte Chemical Titan Nusantara verifying Titanvene® HD5401GA resin compliance with EU Regulation (EU) No 10/2011, US FDA 21 CFR Part 177 Subpart B, and BPOM RI Regulation HK.03.1.23.07.11.6664 for food-contact applications.",
        highlights: [
          "EU Regulation No. 10/2011",
          "US FDA 21 CFR Part 177",
          "BPOM RI HK.03.1.23.07.11.6664",
        ],
      },
      halal: {
        name: "Halal Certification",
        holder: "CV Asia",
        issuer: "BPJPH Republic of Indonesia (LPPOM MUI Halal Decree)",
        issuedDate: "February 22, 2022",
        validUntil: "February 22, 2026",
        address:
          "Jl. Rungkut Industri III No. 27A, Surabaya, East Java 60293",
        scope:
          "BPJPH Halal Certificate (ID00410000251901021) issued under LPPOM MUI decree (LPPOM JI-07170009460222) covering CV Asia's plastic packaging products.",
        highlights: [
          "Cert No: ID00410000251901021",
          "Issued: Feb 22, 2022",
          "Valid until: Feb 22, 2026",
        ],
      },
      haccp: {
        name: "HACCP Certification",
        holder: "PT Asia Pramulia",
        issuer: "PT Global System International (GSI)",
        initialDate: "November 21, 2022",
        issuedDate: "November 21, 2024",
        validUntil: "November 21, 2025",
        address:
          "Jl. Raya Kedung Asem No. 9, Kedung Baruk, Rungkut, Surabaya 60298",
        scope:
          "Hazard Analysis & Critical Control Points (CXC 1-1969 Rev. 2020) certification for food plastic packaging manufacturing (material receiving, molding, injection, blowing, cutting, packing & dispatch).",
        highlights: [
          "Initial Cert: Nov 21, 2022",
          "Issued: Nov 21, 2024",
          "Valid until: Nov 21, 2025",
        ],
      },
      iso9001: {
        name: "ISO 9001:2015 Quality Management",
        holder: "CV Asia",
        issuer: "Intertek SAI Global (JAS-ANZ & KAN Accredited)",
        initialDate: "June 23, 2005",
        issuedDate: "April 3, 2023",
        validUntil: "June 22, 2026",
        address:
          "Jl. Rungkut Industri III/27A & Jl. Rungkut Industri III No. 52, Surabaya, East Java",
        scope:
          "ISO 9001:2015 Quality Management System certification covering the design, development, and manufacture of plastic packaging across Rungkut Industri III/27A & III No. 52 Surabaya.",
        highlights: [
          "Cert No: QEC22404",
          "Certified Since June 23, 2005",
          "Valid until: June 22, 2026",
        ],
      },
      tkdn: {
        name: "TKDN Certification (48.51%)",
        holder: "CV Asia",
        issuer: "Ministry of Industry, Republic of Indonesia",
        issuedDate: "March 25, 2025",
        validUntil: "3 years from official endorsement date",
        address:
          "Jl. Rungkut Industri III/27A & III/52, Rungkut Menanggal, Surabaya 60293",
        scope:
          "Domestic Component Level (TKDN) certification of 48.51% for Colored PET Bottles (100 ml – 500 ml), HS Code 39233090, KBLI 22220 (Report No. TKDN-1611-2501711).",
        highlights: [
          "TKDN Score: 48.51%",
          "Colored PET Bottles (100–500 ml)",
          "Issued: Mar 25, 2025",
        ],
      },
    },
    galleryProducts: {
      ...ASIA_PLASTIK_PRODUCT_TRANSLATIONS.en,
      "gal-pet-can-peach": {
        name: "PET Juice & Fresh Beverage Can 350 ml",
        description:
          "Transparent 350 ml PET can packaging for fresh fruit beverages with seam-top closure.",
      },
      "gal-pet-can-americano": {
        name: "PET Coffee Can (Americano, Hazelnut, Mocha)",
        description:
          "Ready-to-drink transparent PET cans popular for specialty Americano, Hazelnut, and Mocha coffee.",
      },
      "gal-pet-can-latte": {
        name: "PET Matcha Latte & Cafe Cups",
        description:
          "Modern PET cans and beverage cups tailored for coffee shops, matcha bars, and contemporary beverage chains.",
      },
      "gal-pet-coffee-syrup": {
        name: "Specialty Coffee & Syrup Bottles",
        description:
          "Assorted PET silhouettes including 250 ml flat pocket flasks and palm-sugar coffee bottles.",
      },
      "gal-es-doger": {
        name: "Es Doger & Dessert Drink Bottles",
        description:
          "Wide-mouth PET bottles with tamper-evident caps for traditional dessert drinks, boba, and fruit beverages.",
      },
      "gal-botol-jus": {
        name: "Herbal, Juice & Jelly Drink Bottles",
        description:
          "Compact PET bottles (150–350 ml) for herbal tonics, fresh juices, and jelly beverages.",
      },
      "gal-soymilk": {
        name: "Square Soymilk & Dairy Bottles",
        description:
          "Ergonomic square-profile bottles ideal for fresh soymilk, dairy drinks, and health beverages.",
      },
      "gal-cooking-oil-bottle": {
        name: "Premium PET Cooking Oil Bottles",
        description:
          "Ribbed high-clarity PET bottles engineered for retail cooking oil and kitchen staples.",
      },
      "gal-bumbu-dapur": {
        name: "Kitchen Spice Shaker Jars",
        description:
          "Practical seasoning jars with flip-top shaker lids for salt, coriander, mushroom bouillon, and pepper.",
      },
      "gal-toples-rempah": {
        name: "Whole Spice Jars (Cardamom, Black Pepper, Chili)",
        description:
          "Wide-mouth transparent PET jars preserving aroma for cardamom, peppercorns, star anise, and chili flakes.",
      },
      "gal-toples-bawang": {
        name: "175 ml Ground Garlic & Seasoning Jar",
        description:
          "Airtight red-cap 175 ml cylindrical jar keeping garlic powder and ground spices crisp and dry.",
      },
      "gal-toples-cookies": {
        name: "Cookie & Pastry Clear PET Jars",
        description:
          "Glass-clear wide-lid PET jars showcasing gourmet cookies, seasonal pastries, and confectionery.",
      },
      "gal-toples-pasta": {
        name: "Tall Pasta, Nut & Biscuit Jars",
        description:
          "Multi-height food-contact PET cylinders for spaghetti, cashews, almonds, and crisp biscuits.",
      },
      "gal-toples-modular": {
        name: "Modular Cylinder Snack Jars",
        description:
          "Four modular heights with sleek metallic screw caps for chips, coffee beans, nuts, and dry foods.",
      },
      "gal-toples-popcorn": {
        name: "Handle-Carry Snack & Popcorn Tub",
        description:
          "Large-capacity transparent tub with built-in carry handle for popcorn and family snacks.",
      },
      "gal-jerigen-kimia": {
        name: "Industrial Chemical Jerrycans (Anti Foam)",
        description:
          "Heavy-duty blue HDPE jerrycans built for chemical resistance and stable stacking with Anti Foam and agrochemicals.",
      },
      "gal-jerigen-minyak": {
        name: "18-Liter Cooking Oil Jerrycan",
        description:
          "Food-grade 18L HDPE jerrycan engineered for bulk cooking oil distribution and commercial kitchens.",
      },
      "gal-jerigen-seri": {
        name: "Multi-Size HDPE Jerrycan Series",
        description:
          "Standard HDPE jerrycans with red tamper-evident caps for mild chemicals, food liquids, and lubricants.",
      },
      "gal-botol-hdpe-seri": {
        name: "Multi-Capacity HDPE Industrial Bottles",
        description:
          "White HDPE bottles with red security seals for agrochemicals, liquid fertilizers, pharma, and industrial liquids.",
      },
      "gal-ember-cat-25kg": {
        name: "25 kg Wall Paint Pail",
        description:
          "Tight-seal heavy-duty bucket with reinforced handle for architectural paints and industrial coatings.",
      },
      "gal-ember-cat-seri": {
        name: "Wall Paint Pails (1 kg & 4 kg Series)",
        description:
          "Multi-capacity paint pails supporting IML labeling and stable retail shelf stacking.",
      },
      "gal-ember-biru": {
        name: "Heavy-Duty Blue Industrial Pail",
        description:
          "Impact-resistant navy pails for chemicals, lubricants, inks, and bulk food ingredients.",
      },
      "gal-palet-plastik": {
        name: "Heavy-Duty Plastic Pallets",
        description:
          "Forklift-ready injection-moulded plastic pallets built for warehousing, manufacturing, and export logistics.",
      },
      "gal-keranjang-industri": {
        name: "Industrial & Fishery Crates",
        description:
          "Stackable ventilated plastic crates designed for factory logistics, agriculture, and cold-chain seafood.",
      },
      "gal-botol-pump": {
        name: "Amber Cosmetic & Lotion Pump Bottles",
        description:
          "Sleek amber PET pump bottles for skincare serums, liquid soaps, shampoos, and hospitality amenities.",
      },
      "gal-road-barrier": {
        name: "Interlocking Road Barrier (Traffic Block)",
        description:
          "High-visibility blow-moulded interlocking barriers for highway traffic management and civil projects.",
      },
      "gal-traffic-cone": {
        name: "Reflective Traffic Cones",
        description:
          "Weighted-base orange safety cones with high-visibility reflective collars for roads and work zones.",
      },
    },
  },

  zh: {
    brand: {
      tagline: "立足印尼、面向全球的领先塑料制造集团。",
      origin: "印度尼西亚东爪哇省泗水市 Sidodadi",
      techniques: ["注塑成型 (Injection Moulding)", "吹塑成型 (Blow Moulding)"],
      coreSectors: [
        "食品与饮料",
        "化妆品",
        "日用家居",
        "化工原料",
        "土木与基础设施",
      ],
      exportMarkets: [
        "印度尼西亚",
        "马来西亚",
        "菲律宾",
        "印度",
        "越南",
        "澳大利亚",
        "新加坡",
        "南非",
      ],
      aboutParagraphs: [
        "Asia Group 是印度尼西亚领先的塑料制造集团，拥有超过 40 年的行业深耕经验。集团始于 1962 年在泗水 Sidodadi 创立的家族企业，如今已成长为为各行各业提供高品质塑料包装解决方案的可靠品牌。",
        "依托数十年积淀的制造工艺与技术进步，Asia Group 专注于注塑成型（Injection Moulding）与吹塑成型（Blow Moulding），为食品饮料、化妆品及日用家居领域精密制造多样化包装产品。",
        "伴随消费需求与市场趋势不断演进，我们始终秉持创新精神，持续提升产品品质与服务水准。客户的信任与满意始终是我们运营的核心基石。",
        "多年来，Asia Group 与印尼众多大型企业建立了战略合作伙伴关系，致力于提供兼具实用功能、安全标准与环保责任的优质包装方案。",
        "集团业务版图已稳步拓展至海外市场。目前产品远销马来西亚、菲律宾、印度、越南、澳大利亚、新加坡及南非，在恪守严格品质标准的同时展现出强劲的国际竞争力。",
        "除核心塑料制造业务外，Asia Group 亦积极布局塑料循环再生与工业贸易领域，以一体化、可持续的现代工业模式践行环境保护与产业价值共创。",
      ],
    },
    founder: {
      title: "Asia Group 创始人",
      birth: "1955 年 1 月 21 日生于泗水",
      bio: "Alex Yoe 先生于 1955 年 1 月 21 日出生在泗水。成长于塑料制造世家的背景，使他自幼便熟悉该行业的工艺与运作。二十多岁时，他独立创办了自己的塑料头盔制造工厂并大获成功。至今，Alex 先生依然保持着不断学习的热情，持续引入塑料制造领域的先进技术。",
      vision: "以好奇心与持续成长为驱动力，永不止步地追求知识与技术创新。",
      mission:
        "通过每一次行动真诚回馈社会与自然环境，为生活与行业的方方面面带来积极影响、可持续发展与切实贡献。",
    },
    contact: {
      address:
        "印度尼西亚东爪哇省泗水市 Rungkut 工业区 III/52 号（邮编 60293）",
      commitment: "我们管理层的承诺是持续提升产品质量与服务水准。",
    },
    timelineCategories: {
      "Manufaktur Plastik": "塑料制造",
      "Daur Ulang": "循环再生",
      "Perusahaan Dagang": "贸易与工程",
      Warisan: "历史传承",
    },
    subsidiaryCategories: {
      "Manufaktur Plastik": "塑料制造",
      "Daur Ulang": "循环再生",
      "Perusahaan Dagang": "贸易与工程",
    },
    csrCategories: {
      Lingkungan: "环境保护",
      Sosial: "社会关怀",
    },
    galleryCategories: {
      "Kemasan Minuman & F&B": "饮料与餐饮包装",
      "Toples & Kemasan Makanan": "食品与调味品罐",
      "Industri, Kimia & Logistik": "工业、化工与物流",
      "Infrastruktur & Keselamatan Jalan": "基建与道路安全",
      "Mesin Kemasan & Minuman": "饮料与包装机械",
      "Biji Plastik (Virgin Resin)": "原生塑料颗粒树脂",
    },
    customerSectors: {
      "F&B & Konsumsi": "食品饮料与日消",
      "Kosmetik & Farmasi": "美妆与医药健康",
      "Kimia, Agrokimia & Cat": "化工、农化与涂料",
      "Manufaktur & Institusi": "制造业与机构",
    },
    timeline: {
      "1982-CV Asia": {
        categoryLabel: "塑料制造",
        location: "泗水 SIER 工业区",
        description:
          "1982 年，Asia Group 在泗水 SIER 工业区占地 4,600 平方米的地块建成了集团第一家工厂 CV Asia。",
      },
      "1985-CV Asia Maju": {
        categoryLabel: "历史传承",
        location: "中爪哇省",
        description:
          "1985 年，Asia Plastik 携手商业伙伴向中爪哇拓展版图，创立 CV Asia Maju，迈出区域战略增长的重要一步。",
      },
      "1991-PT Asia Pramulia Tbk (ASPRA)": {
        categoryLabel: "塑料制造",
        subtitle: "前身为 PT Naralex",
        location: "东爪哇诗都阿佐 (Sidoarjo)",
        description:
          "为满足东爪哇日益增长的塑料包装需求，Asia Group 于 1991 年在诗都阿佐创立 PT Naralex（现上市名称为 PT Asia Pramulia Tbk）。",
      },
      "2000-PT Bioplast Unggul": {
        categoryLabel: "塑料制造",
        subtitle: "前身为 Central Asia",
        location: "西爪哇唐格朗 Pasar Kemis",
        description:
          "2000 年，Asia Plastik 进军西爪哇，在唐格朗 Pasar Kemis 设立 Central Asia 工厂，即如今的 PT Bioplast Unggul。",
      },
      "2002-PT Sinergi Abadi Plastik (Siaplast)": {
        categoryLabel: "贸易与工程",
        subtitle: "前身为 Himpunan Abadi",
        location: "印度尼西亚",
        description:
          "2002 年作为塑料粒子贸易企业 Himpunan Abadi 创立，并于 2024 年正式更名为 PT Sinergi Abadi Plastik (Siaplast)。",
      },
      "2009-PT Yoewono Jaya Mandiri (YJM)": {
        categoryLabel: "贸易与工程",
        location: "印度尼西亚泗水",
        description:
          "起步于瓶坯模具贸易，现已发展为土工合成材料专业供应商，并自主生产预制垂直排水板（PVD）及蓄排水格栅（Draincell）系统。",
      },
      "2011-PT Asia Plastik": {
        categoryLabel: "塑料制造",
        location: "泗水 SIER 工业区",
        description:
          "2011 年，为进一步扩大产能，Asia Plastik 在泗水 SIER 工业区增购 1.25 公顷土地以扩建生产基地。",
      },
      "2015-PT Asia Plastik (Gunung Gangsir)": {
        categoryLabel: "循环再生",
        location: "岩望 Gunung Gangsir 工业区",
        description:
          "2015 年，Asia Plastik 在岩望 Gunung Gangsir 收购 15 公顷工业用地，建立大型塑料循环再生中心以践行环保承诺。",
      },
      "2024-PT Jaya Inovatif Masindo (JIM)": {
        categoryLabel: "贸易与工程",
        location: "印度尼西亚",
        description:
          "PT Jaya Inovatif Masindo 专注于塑料包装机械供应，核心深耕高速 PET 吹瓶成型技术。",
      },
    },
    subsidiaries: {
      "cv-asia": {
        categoryLabel: "塑料制造",
        location: "泗水 SIER 工业区（占地 4,600㎡，2011 年扩建 1.25 公顷）",
        tagline: "集团创始旗舰厂 · 跨行业综合包装领军企业",
        fullParagraphs: [
          "1982 年，Asia Group 在泗水 SIER 工业区占地 4,600 平方米的土地上建立了集团第一座工厂 CV Asia，专注于塑料制造并发展为行业标杆企业。",
          "工厂产品矩阵丰富，涵盖重型塑料托盘、工业周转筐、折叠箱、交通锥、水马隔离墩、PET 瓶（饮料、食用油、肥料及化妆品用）、调味品罐、PET 饮用水桶、化工桶、HDPE 瓶、塑料罐、涂料桶、浮球及海产捕捞筐等。",
          "2011 年，为应对持续增长的市场需求，CV Asia 在 SIER 工业区新增购地 1.25 公顷扩大产能。",
          "依托数十载工艺传承与严苛品控，CV Asia 持续投资技术创新与可持续发展，为食品饮料、化工及美妆品牌提供稳定可靠的包装解决方案。",
        ],
        productList: [
          "重型塑料托盘",
          "工业周转筐",
          "折叠周转箱",
          "反光交通锥",
          "道路水马隔离墩",
          "PET 瓶（饮料、食用油、农化、美妆）",
          "调味品罐",
          "PET 饮用水大桶",
          "工业化工与食品桶",
          "HDPE 塑料瓶",
          "透明塑料易拉罐",
          "工业与涂料塑料桶",
          "工业浮球",
          "海产捕捞蟹筐",
          "贝类周转筐",
        ],
        highlights: [
          "1982 年创立于泗水 SIER 工业区（4,600 平方米）",
          "2011 年在 SIER 完成 +1.25 公顷扩建工程",
          "产品全覆盖工业物流、道路安全及食品饮料包装",
          "服务食品饮料、化工、化妆品、物流与渔业行业",
        ],
      },
      "pt-asia-pramulia": {
        categoryLabel: "塑料制造",
        location: "诗都阿佐 & 岩望 Gunung Gangsir（2024 新建 PET 水桶厂）",
        tagline: "面向中小企业及大型工业品牌的标准与定制包装",
        fullParagraphs: [
          "1991 年，Asia Group 在东爪哇诗都阿佐设立 PT Naralex，如今更名为上市公司 PT Asia Pramulia Tbk (ASPRA)，为中小企业至大型跨国企业提供全方位包装支持。",
          "ASPRA 专注生产 PET、HDPE 与 PP 材质的瓶、罐及各类容器，服务食品饮料、美妆及化工客户，同时提供目录标准品与客户定制模具开发。",
          "秉持创新、品质与可持续理念，ASPRA 现代化的生产车间严格执行最高质检标准，以高效可靠的包装助力客户品牌价值提升。",
          "2024 年，ASPRA 在岩望 Gunung Gangsir 投建全新工厂，专注生产食品级 PET 饮用水大桶，充分满足当地饮用水行业的蓬勃需求。",
        ],
        productList: [
          "PET / HDPE / PP 塑料瓶",
          "食品罐与包装容器",
          "标准目录系列包装",
          "客户专模定制包装",
          "PET 饮用水大桶（2024 Gunung Gangsir 新厂）",
        ],
        highlights: [
          "1991 年创立于诗都阿佐（原名 PT Naralex）",
          "2024 年投产 Gunung Gangsir 专属 PET 大桶新厂",
          "提供 PET、HDPE、PP 标准款与定制款包装方案",
          "服务从中小企业到大型消费品、美妆与化工集团",
        ],
      },
      "pt-bioplast-unggul": {
        categoryLabel: "塑料制造",
        location: "西爪哇唐格朗 Pasar Kemis",
        tagline: "辐射印尼西部及大雅加达地区的核心制造基地",
        fullParagraphs: [
          "2000 年，Asia Group 将制造业版图拓展至西爪哇，在唐格朗 Pasar Kemis 成立第三家制造厂 Central Asia，现以 PT Bioplast Unggul 名称运营。",
          "PT Bioplast Unggul 致力于为中小企业及大型工业客户提供高可靠性的塑料包装产品。",
          "工厂生产高品质 PET、HDPE 及 PP 包装容器，广泛应用于食品饮料、化妆品及化工行业，均支持标准规格及来样定制。",
          "作为集团战略布局的重要支点，其大雅加达区位优势显著强化了集团在印尼西部市场的服务响应能力。",
        ],
        productList: [
          "PET 瓶与食品罐",
          "HDPE 与 PP 包装容器",
          "标准系列包装",
          "定制化包装开发",
        ],
        highlights: [
          "2000 年创立于唐格朗 Pasar Kemis（原 Central Asia）",
          "扎根西爪哇，高效辐射印尼西部客户群",
          "全系提供 PET、HDPE 及 PP 标准品与定制品",
          "兼顾成长型中小企业与大型品牌规模化采购需求",
        ],
      },
      "pt-asia-plastik": {
        categoryLabel: "循环再生",
        location: "岩望 Gunung Gangsir（占地 15 公顷）",
        tagline: "15 公顷一体化塑料循环处理与再生制造中心",
        fullParagraphs: [
          "2015 年，Asia Group 在东爪哇岩望 Gunung Gangsir 工业区购置 15 公顷土地，进一步扩大集团环保可持续发展布局。",
          "该基地承载了 PT Asia Plastik 废旧塑料处理与再生生产线。作为循环经济的践行者，工厂将消费后及工业废塑料高效再生为高品质 PET、HDPE 与 PP 原料，供集团内部制造及国内外塑料制品厂使用。",
          "在全球日益重视减少塑料污染的背景下，PT Asia Plastik 在集团闭环供应链中发挥着核心纽带作用，有效减少填埋垃圾并节约原生石化资源。",
        ],
        productList: [
          "再生 PET 原料",
          "再生 HDPE 原料",
          "再生 PP 原料",
          "消费后及工业废塑料回收处理",
        ],
        highlights: [
          "将 PET、HDPE、PP 废料高效加工为高纯度再生原料",
          "深度赋能 Asia Group 一体化闭环绿色供应链",
          "面向印尼本土及海外制造企业稳定供应再生粒料",
          "切实减少垃圾填埋量并保护自然原生资源",
        ],
      },
      "pt-yoewono-jaya-mandiri": {
        categoryLabel: "贸易与工程",
        location: "印度尼西亚泗水",
        tagline: "土工合成材料及自主生产 PVD 排水板与蓄排水格栅系统",
        fullParagraphs: [
          "PT Yoewono Jaya Mandiri (YJM) 是一家专注于土工合成材料的贸易与制造企业，并自主生产预制垂直排水板（PVD）及蓄排水格栅（Draincell）系统，总部位于泗水，服务全印尼土木工程、建筑与基建项目。",
          "YJM 重点提供用于软基加固、水土保持、排蓄水及结构加筋的先进土工材料，其自主生产的 PVD 与 Draincell 广泛应用于围海造陆、公路修筑及地基处理工程。",
          "依托专业工程团队与丰富的全国标杆项目履历，YJM 持续提供兼顾工程可靠性与生态友好的基础设施解决方案。",
        ],
        productList: [
          "土工合成材料系列",
          "预制垂直排水板 (PVD) (自主生产)",
          "蓄排水格栅系统 (Draincell) (自主生产)",
          "软土路基加固与水土保持",
          "围垦工程、公路与地基改良方案",
        ],
        highlights: [
          "自主生产预制垂直排水板（PVD）与蓄排水格栅系统",
          "为土体稳定、防冲刷与排水提供全套土工方案",
          "广泛服务于填海造地、道路交通与大型地基加固",
          "拥有遍布印度尼西亚全国的基建工程成功案例",
        ],
      },
      "pt-jaya-inovatif-masindo": {
        categoryLabel: "贸易与工程",
        location: "印度尼西亚",
        tagline: "高性能塑料包装机械与 PET 吹瓶成型技术服务商",
        fullParagraphs: [
          "PT Jaya Inovatif Masindo (JIM) 专注于塑料包装生产设备供应，核心优势聚焦 PET 吹瓶成型技术。依托集团近 40 年制造业实战经验，JIM 持续为客户提供高性价比的创新产线方案。",
          "JIM 供应的精密设备致力于帮助客户提升生产效率、保持产品尺寸与透明度一致性并实现产能弹性扩展，从设备选型、现场安装到售后技术支持全程护航。",
        ],
        productList: [
          "PET 全自动/半自动吹瓶机",
          "塑料包装成型成套设备",
          "设备选型与产线规划咨询",
          "现场安装调试与售后技术服务",
        ],
        highlights: [
          "高能效 PET 吹瓶机确保产线节拍与制品一致性",
          "提供从设备选型到安装验收的全周期专业指导",
          "专职售后服务与工程技术团队快速响应",
          "灵活适配从中小企业到大型工厂的扩展需求",
        ],
      },
      "pt-sinergi-abadi-plastik": {
        categoryLabel: "贸易与工程",
        location: "印度尼西亚（siaplast.id）",
        tagline: "备受信赖的塑料树脂分销商 · 服务 500+ B2B 企业客户",
        fullParagraphs: [
          "PT Sinergi Abadi Plastik（简称 Siaplast，前身为 2002 年创立的 Himpunan Abadi，于 2024 年更名）是一家备受行业信赖的高品质塑料树脂分销商，货源直采自国内外头部石化生产商。",
          "Siaplast 供应品类齐全的聚合物原料（涵盖 PE、PP、PET、HDPE、LDPE、LLDPE 与 ABS），全面适配注塑、吹塑、挤出、热成型及模压等各类加工工艺，满足食品容器、工业包装、家居用品、汽车配件、家具与玩具制造需求。",
          "二十余年来累计服务超过 500 家 B2B 制造客户，Siaplast 以极具竞争力的批发价格与灵活账期方案助力合作伙伴稳健成长（siaplast.id）。",
        ],
        productList: [
          "PE 与 PP 聚合物树脂",
          "PET 与 HDPE 树脂原料",
          "LDPE、LLDPE 与 ABS 工程塑料",
          "注塑与吹塑级专用料",
          "挤出、热成型与模压级树脂",
        ],
        highlights: [
          "树脂品规齐全：PE、PP、PET、HDPE、LDPE、LLDPE 与 ABS",
          "广泛兼容注塑、吹塑、挤出、吸塑热成型与模压工艺",
          "逾 20 年行业服务积淀，累计信赖客户超 500 家 B2B 企业",
          "提供极具竞争力的批发价位与灵活定制付款方式",
        ],
      },
    },
    csrInitiatives: {
      "kenjeran-cleanup": {
        categoryLabel: "环境保护",
        title: "环保行动 – Kenjeran 海滩净滩公益活动",
        location: "泗水 Kenjeran 海岸线",
        summary:
          "PT Asia Pramulia Tbk (ASPRA) 组织 30–40 名员工开展海岸净滩行动，切实减少滨海塑料废弃物污染。",
        fullParagraphs: [
          "针对印尼环境与林业部（KLHK）2023 年报告指出的全国年产 1,740 万吨垃圾（其中 18% 为塑料垃圾）现状，PT Asia Pramulia Tbk (ASPRA) 在泗水 Kenjeran 海滩发起了专题净滩环保行动。",
          "延续自 1991 年以来的环保初心，30 至 40 名 ASPRA 员工深入海岸线清理并分类回收垃圾，并积极推进长期 PET 塑料再生合作，为海洋生态带来持续改善。",
        ],
        metricBadge: "30–40 名团队成员",
      },
      "wonorejo-mangrove": {
        categoryLabel: "环境保护",
        title: "环保行动 – Wonorejo 红树林生态保育",
        location: "泗水 Wonorejo 河口海岸",
        summary:
          "PT Asia Pramulia Tbk (ASPRA) 在泗水 Wonorejo 河口栽种 500 株红树林幼苗并同步开展海滩清理。",
        fullParagraphs: [
          "PT Asia Pramulia Tbk (ASPRA) 持续践行企业环境责任，在泗水东部沿海地区开展红树林生态修复 CSR 专项行动。",
          "团队在 Wonorejo 河口海岸亲手种下 500 株红树林幼苗，并全面清理周边海岸散落垃圾。",
          "该项目有助于保护红树林湿地生态系统、抑制塑料污染并维护本土生物多样性，为周边社区与行业带来长远的生态、社会与经济效益。",
        ],
        metricBadge: "500 株红树林幼苗",
      },
      "hargo-dedali": {
        categoryLabel: "社会关怀",
        title: "社会关怀 – 圣诞敬老院公益慰问",
        location: "泗水 Panti Werdha Hargo Dedali 敬老院",
        summary:
          "PT Asia Pramulia Tbk (ASPRA) 员工在圣诞佳节走访泗水 Hargo Dedali 敬老院，与长者共度温馨时光。",
        fullParagraphs: [
          "在圣诞节温暖氛围中，PT Asia Pramulia Tbk (ASPRA) 员工代表前往泗水 Panti Werdha Hargo Dedali 敬老院开展爱心慰问活动。",
          "活动以“Let's Share, Sharing is Caring（携手分享，关爱同行）”为主题，为院内休养的长辈们送上关爱、陪伴与节日喜悦。",
          "这一举措彰显了 ASPRA 持续构建和谐社区关系、传递善意与人文关怀的企业温度。",
        ],
        metricBadge: "Hargo Dedali 敬老院",
      },
      "sola-gratia": {
        categoryLabel: "社会关怀",
        title: "社会关怀 – 孤儿院捐赠与研学欢聚日",
        location: "泗水 Sola Gratia 孤儿院 & Transmart",
        summary:
          "PT Asia Plastik 向 Sola Gratia 孤儿院捐赠生活物资，并带领孩子们前往 Transmart 开展寓教于乐的主题活动。",
        fullParagraphs: [
          "PT Asia Plastik 携手 Sola Gratia 孤儿院举办儿童关爱日活动，为需要帮助的青少年群体带去关怀与成长鼓励。",
          "活动当天不仅向孤儿院捐赠了日常必需生活物资，还组织孩子们前往 Transmart 体验丰富多彩的互动科普与休闲娱乐项目。",
          "Asia Plastik 希望借此激发孩子们的求知热情，持续为当地社区播种温暖与正向影响。",
        ],
        metricBadge: "Sola Gratia & Transmart",
      },
    },
    certifications: {
      "food-grade": {
        name: "食品级安全合规认证 (Food Grade)",
        holder: "Titanvene® HD5401GA 树脂（Asia Group 原料标准）",
        issuer: "PT Lotte Chemical Titan Nusantara",
        issuedDate: "2013 年 2 月 18 日",
        address: "万丹省芝勒贡工厂 & 柔佛巴西古当（集团原料标准）",
        scope:
          "PT Lotte Chemical Titan Nusantara 出具官方确认函，证明所供 Titanvene® HD5401GA 树脂符合欧盟法规 (EU) No 10/2011、美国 FDA 21 CFR Part 177 Subpart B 及印尼食药监局 BPOM RI HK.03.1.23.07.11.6664 食品接触材料安全标准。",
        highlights: [
          "欧盟 (EU) No. 10/2011",
          "美国 FDA 21 CFR Part 177",
          "印尼 BPOM RI 食品接触标准",
        ],
      },
      halal: {
        name: "印尼官方清真认证 (Halal)",
        holder: "CV Asia",
        issuer: "印尼宗教部清真产品保障局 BPJPH（依据 LPPOM MUI 决议）",
        issuedDate: "2022 年 2 月 22 日",
        validUntil: "2026 年 2 月 22 日",
        address: "东爪哇省泗水市 Rungkut 工业区 III No. 27A（邮编 60293）",
        scope:
          "基于 LPPOM MUI 清真审查决议（LPPOM JI-07170009460222）获颁 BPJPH 清真证书（ID00410000251901021），覆盖 CV Asia 塑料包装系列产品。",
        highlights: [
          "证书编号：ID00410000251901021",
          "签发日期：2022 年 2 月 22 日",
          "有效期至：2026 年 2 月 22 日",
        ],
      },
      haccp: {
        name: "HACCP 食品安全体系认证",
        holder: "PT Asia Pramulia",
        issuer: "PT Global System International (GSI)",
        initialDate: "2022 年 11 月 21 日",
        issuedDate: "2024 年 11 月 21 日",
        validUntil: "2025 年 11 月 21 日",
        address: "东爪哇省泗水市 Jl. Raya Kedung Asem No. 9（邮编 60298）",
        scope:
          "危害分析与关键控制点（CXC 1-1969 Rev. 2020）认证，覆盖食品塑料包装全流程制造（来料验收、模具成型、注塑、吹塑、裁切、包装与发货）。",
        highlights: [
          "首次获证：2022 年 11 月 21 日",
          "换证签发：2024 年 11 月 21 日",
          "有效期至：2025 年 11 月 21 日",
        ],
      },
      iso9001: {
        name: "ISO 9001:2015 质量管理体系认证",
        holder: "CV Asia",
        issuer: "Intertek SAI Global（获 JAS-ANZ 与 KAN 权威认可）",
        initialDate: "2005 年 6 月 23 日",
        issuedDate: "2023 年 4 月 3 日",
        validUntil: "2026 年 6 月 22 日",
        address: "东爪哇省泗水市 Rungkut 工业区 III/27A 与 III No. 52 厂区",
        scope:
          "ISO 9001:2015 质量管理体系认证，覆盖泗水 Rungkut 工业区 III/27A 与 III No. 52 厂区的塑料包装设计、开发与生产全过程。",
        highlights: [
          "证书编号：QEC22404",
          "自 2005 年 6 月 23 日起持续获证",
          "有效期至：2026 年 6 月 22 日",
        ],
      },
      tkdn: {
        name: "印尼本土化率认证 TKDN (48.51%)",
        holder: "CV Asia",
        issuer: "印度尼西亚共和国工业部",
        issuedDate: "2025 年 3 月 25 日",
        validUntil: "自批准签署之日起 3 年有效",
        address: "东爪哇省泗水市 Rungkut 工业区 III/27A 与 III/52 号（邮编 60293）",
        scope:
          "经印尼工业部核验，彩色 PET 塑料瓶（100 ml – 500 ml，HS 编码 39233090，KBLI 22220）国内组件含量（TKDN）达 48.51%（报告编号 TKDN-1611-2501711）。",
        highlights: [
          "TKDN 比例：48.51%",
          "彩色 PET 瓶（100–500 ml）",
          "签发日期：2025 年 3 月 25 日",
        ],
      },
    },
    galleryProducts: {
      ...ASIA_PLASTIK_PRODUCT_TRANSLATIONS.zh,
      "gal-pet-can-peach": {
        name: "350ml 透明 PET 果汁易拉罐",
        description:
          "配备金属卷封盖的 350 ml 高透明 PET 易拉罐，专为鲜榨果汁与冷饮打造。",
      },
      "gal-pet-can-americano": {
        name: "咖啡饮品 PET 易拉罐（美式/榛果/摩卡）",
        description:
          "即饮型透明 PET 易拉罐，广受咖啡馆及冷萃咖啡品牌欢迎。",
      },
      "gal-pet-can-latte": {
        name: "抹茶拿铁与潮饮 PET 易拉罐及饮品杯",
        description:
          "专为精品咖啡店、茶饮门店与现制饮品设计的现代透明 PET 罐与杯装方案。",
      },
      "gal-pet-coffee-syrup": {
        name: "精品咖啡瓶与风味糖浆瓶",
        description:
          "包含 250 ml 扁平随身瓶及焦糖/椰糖拿铁专用瓶在内的多样 PET 瓶型选择。",
      },
      "gal-es-doger": {
        name: "甜品饮品宽口 PET 瓶",
        description:
          "配有防盗防篡改瓶盖的宽口 PET 瓶，适用于甜品饮品、波霸奶茶与果汁。",
      },
      "gal-botol-jus": {
        name: "草本茶饮、果汁与果冻饮品瓶",
        description:
          "150–350 ml 多容量紧凑型 PET 瓶，适配养生饮品、鲜榨果汁与吸吸果冻饮。",
      },
      "gal-soymilk": {
        name: "方形鲜豆奶与乳品瓶",
        description:
          "符合人体工程学的方形瓶身，专为鲜磨豆奶、乳饮料及健康饮品打造。",
      },
      "gal-cooking-oil-bottle": {
        name: "高端家用 PET 食用油瓶",
        description:
          "带有加强筋结构的高透明度 PET 食用油瓶，适合商超零售及家庭厨房。",
      },
      "gal-bumbu-dapur": {
        name: "厨房撒粉调味罐（盐/芫荽/蘑菇精/胡椒）",
        description:
          "搭配翻盖双孔撒粉盖的实用食品级调味罐，防潮且便于厨房取用。",
      },
      "gal-toples-rempah": {
        name: "广口香料罐（豆蔻/黑胡椒/辣椒/八角）",
        description:
          "高透光广口 PET 香料罐，牢牢锁住整粒及研磨香料的浓郁风味。",
      },
      "gal-toples-bawang": {
        name: "175ml 蒜粉与研磨香料密封罐",
        description:
          "配红色密封旋盖的 175 ml 圆柱调味罐，确保持久干燥不结块。",
      },
      "gal-toples-cookies": {
        name: "曲奇饼干透明 PET 礼品罐",
        description:
          "媲美玻璃般通透质感的大口径 PET 罐，凸显曲奇、糕点与糖果色泽。",
      },
      "gal-toples-pasta": {
        name: "意面、坚果与饼干高身储存罐",
        description:
          "多高度规格的食品接触级透明 PET 罐，适用于意大利面、腰果、杏仁及脆饼。",
      },
      "gal-toples-modular": {
        name: "模块化金属旋盖零食圆柱罐",
        description:
          "四种模块化高度搭配金属质感旋盖，适配薯片、咖啡豆、坚果与干货。",
      },
      "gal-toples-popcorn": {
        name: "便携提手爆米花与家庭分享罐",
        description:
          "大容量高透明塑料罐并带一体式提手，专为爆米花与家庭装零食设计。",
      },
      "gal-jerigen-kimia": {
        name: "工业化工塑料桶（Anti Foam 专用）",
        description:
          "高耐腐蚀蓝色重型 HDPE 堆码桶，专为消泡剂及农化工业液体设计。",
      },
      "gal-jerigen-minyak": {
        name: "18升食品级散装食用油桶",
        description:
          "专为商用餐饮厨房及大宗食用油配送打造的 18 升重型 HDPE 容器。",
      },
      "gal-jerigen-seri": {
        name: "多规格标准 HDPE 塑料桶",
        description:
          "配备红色防盗盖的多尺寸 HDPE 塑料桶，适配温和化工液、食品原料与润滑油。",
      },
      "gal-botol-hdpe-seri": {
        name: "多容量 HDPE 工业/农化药瓶",
        description:
          "带红色防盗封口的白色高密度 HDPE 瓶，广泛用于农药化肥、医药与化工液体。",
      },
      "gal-ember-cat-25kg": {
        name: "25kg 重型内墙漆塑料桶",
        description:
          "密封卡扣盖搭配加固提梁的重型塑料桶，专为建筑乳胶漆与工业涂料设计。",
      },
      "gal-ember-cat-seri": {
        name: "1kg & 4kg 涂料乳胶漆桶系列",
        description:
          "支持模内贴标（IML）且便于商超货架稳固堆码的多容量涂料桶。",
      },
      "gal-ember-biru": {
        name: "深蓝色重型工业圆桶",
        description:
          "耐冲击抗跌落的深蓝塑料桶，适用于化工试剂、润滑油、油墨及大宗食品配料。",
      },
      "gal-palet-plastik": {
        name: "重型注塑塑料托盘（卡板）",
        description:
          "兼容叉车四向进叉的重型注塑塑料托盘，大幅提升仓储周转与出口集装箱效率。",
      },
      "gal-keranjang-industri": {
        name: "工业与水产冷链透气周转筐",
        description:
          "可稳固堆叠的镂空透气塑料筐，专为工厂物流、果蔬农业及海鲜水产冷链运输打造。",
      },
      "gal-botol-pump": {
        name: "琥珀色美妆洗护按压泵瓶",
        description:
          "质感优雅的琥珀色 PET 按压泵瓶，适用于护肤品、洗手液、洗发露与星级酒店洗护备品。",
      },
      "gal-road-barrier": {
        name: "互锁式吹塑水马道路隔离墩",
        description:
          "醒目高可见度的吹塑互锁水马隔离墩，广泛用于公路交通疏导与市政施工隔离。",
      },
      "gal-traffic-cone": {
        name: "带加重底座反光交通锥",
        description:
          "配高反光环带及防倾倒加重底座的橙色交通路锥，保障道路与作业区安全。",
      },
    },
  },
};

export function getLocalizedAsiaGroupData(locale: Locale) {
  if (locale === "id") {
    return {
      brand: ASIA_GROUP_DATA.brand,
      founder: ASIA_GROUP_DATA.founder,
      contact: ASIA_GROUP_DATA.contact,
      customerSectors: {
        "F&B & Konsumsi": "F&B & Konsumsi",
        "Kosmetik & Farmasi": "Kosmetik & Farmasi",
        "Kimia, Agrokimia & Cat": "Kimia, Agrokimia & Cat",
        "Manufaktur & Institusi": "Manufaktur & Institusi",
      } as Record<CustomerLogoSector, string>,
      timeline: ASIA_GROUP_DATA.timeline.map((m) => ({
        ...m,
        categoryLabel: m.category,
      })),
      subsidiaries: ASIA_GROUP_DATA.subsidiaries.map((s) => ({
        ...s,
        categoryLabel: s.category,
      })),
      csrInitiatives: ASIA_GROUP_DATA.csrInitiatives.map((c) => ({
        ...c,
        categoryLabel: c.category ?? "CSR",
      })),
      certifications: ASIA_GROUP_DATA.certifications,
      galleryProducts: ASIA_GROUP_DATA.galleryProducts.map((p) => ({
        ...p,
        categoryLabel: p.category,
      })),
      customerLogos: ASIA_GROUP_DATA.customerLogos,
    };
  }

  const pack = DATA_TRANSLATIONS[locale];

  return {
    brand: {
      ...ASIA_GROUP_DATA.brand,
      ...pack.brand,
    },
    founder: {
      ...ASIA_GROUP_DATA.founder,
      ...pack.founder,
    },
    contact: {
      ...ASIA_GROUP_DATA.contact,
      ...pack.contact,
    },
    customerSectors: pack.customerSectors,
    timeline: ASIA_GROUP_DATA.timeline.map((m) => {
      const key = `${m.year}-${m.entity}`;
      const overlay = pack.timeline[key];
      return {
        ...m,
        categoryLabel:
          overlay?.categoryLabel ??
          pack.timelineCategories[m.category] ??
          m.category,
        location: overlay?.location ?? m.location,
        subtitle: overlay?.subtitle ?? m.subtitle,
        description: overlay?.description ?? m.description,
      };
    }),
    subsidiaries: ASIA_GROUP_DATA.subsidiaries.map((s) => {
      const overlay = pack.subsidiaries[s.id];
      return {
        ...s,
        categoryLabel:
          overlay?.categoryLabel ??
          pack.subsidiaryCategories[s.category] ??
          s.category,
        location: overlay?.location ?? s.location,
        tagline: overlay?.tagline ?? s.tagline,
        fullParagraphs: overlay?.fullParagraphs ?? s.fullParagraphs,
        productList: overlay?.productList ?? s.productList,
        highlights: overlay?.highlights ?? s.highlights,
      };
    }),
    csrInitiatives: ASIA_GROUP_DATA.csrInitiatives.map((c) => {
      const overlay = pack.csrInitiatives[c.id];
      const cat = c.category ?? "Lingkungan";
      return {
        ...c,
        categoryLabel: overlay?.categoryLabel ?? pack.csrCategories[cat] ?? cat,
        title: overlay?.title ?? c.title,
        location: overlay?.location ?? c.location,
        summary: overlay?.summary ?? c.summary,
        fullParagraphs: overlay?.fullParagraphs ?? c.fullParagraphs,
        metricBadge: overlay?.metricBadge ?? c.metricBadge,
      };
    }),
    certifications: ASIA_GROUP_DATA.certifications.map((cert): CertificationItem => {
      const overlay = pack.certifications[cert.id];
      return overlay ? { ...cert, ...overlay } : cert;
    }),
    galleryProducts: ASIA_GROUP_DATA.galleryProducts.map(
      (prod): GalleryProductItem & { categoryLabel: string } => {
        const overlay = pack.galleryProducts[prod.id];
        return {
          ...prod,
          name: overlay?.name ?? prod.name,
          description: overlay?.description ?? prod.description,
          subCategoryLabel: overlay?.subCategoryLabel ?? prod.subCategoryLabel,
          dimensions: overlay?.dimensions ?? prod.dimensions,
          weight: overlay?.weight ?? prod.weight,
          categoryLabel: pack.galleryCategories[prod.category] ?? prod.category,
        };
      }
    ),
    customerLogos: ASIA_GROUP_DATA.customerLogos,
  };
}
