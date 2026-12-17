export interface HeroSlide {
  src: string;
  alt: string;
  labelEn: string;
  labelTr: string;
  captionEn: string;
  captionTr: string;
}

export interface StakeholderLink {
  id: string;
  code: string;
  region: "QLD" | "AU" | "TR";
  categoryEn: string;
  categoryTr: string;
  nameEn: string;
  nameTr: string;
  descEn: string;
  descTr: string;
  url: string;
}

export interface SponsorshipTier {
  id: string;
  nameEn: string;
  nameTr: string;
  badgeEn: string;
  badgeTr: string;
  summaryEn: string;
  summaryTr: string;
}

export interface BoardMember {
  id: string;
  name: string;
  roleEn: string;
  roleTr: string;
  expertiseEn: string;
  expertiseTr: string;
  qualificationsEn: string;
  qualificationsTr: string;
  email: string;
  linkedinUrl?: string;
  imageUrl: string;
}

export interface PillarItem {
  id: string;
  titleEn: string;
  titleTr: string;
  bodyEn: string;
  bodyTr: string;
  imageUrl: string;
  badgeEn: string;
  badgeTr: string;
}

export interface ServiceItem {
  id: string;
  titleEn: string;
  titleTr: string;
  summaryEn: string;
  summaryTr: string;
  bulletsEn: string[];
  bulletsTr: string[];
  imageUrl: string;
  iconName:
    | "Users"
    | "Globe"
    | "Handshake"
    | "Scale"
    | "Ship"
    | "Briefcase";
}

export interface SeminarTrack {
  id: string;
  topicKey: string;
  titleEn: string;
  titleTr: string;
  descEn: string;
  descTr: string;
  imageUrl: string;
}

export interface MembershipTierInfo {
  id: "CORPORATE" | "INDIVIDUAL" | "STUDENT";
  nameEn: string;
  nameTr: string;
  priceAud: number;
  priceLabelEn: string;
  priceLabelTr: string;
  eligibilityEn: string;
  eligibilityTr: string;
  featuresEn: string[];
  featuresTr: string[];
  pdfUrl: string;
  featured?: boolean;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    src: "/images/hero/brisbane-skyline.webp",
    alt: "Brisbane CBD skyline along the Brisbane River in Queensland",
    labelEn: "Brisbane · Queensland",
    labelTr: "Brisbane · Queensland",
    captionEn: "Brisbane CBD & River Commercial Precinct",
    captionTr: "Brisbane İş Merkezi ve Nehir Ticaret Bölgesi",
  },
  {
    src: "/images/hero/istanbul-skyline.jpg",
    alt: "Istanbul historic peninsula skyline overlooking the Sea of Marmara",
    labelEn: "Istanbul · Türkiye",
    labelTr: "İstanbul · Türkiye",
    captionEn: "Istanbul Trade Hub & Maritime Corridor",
    captionTr: "İstanbul Ticaret Merkezi ve Deniz Koridoru",
  },
  {
    src: "/images/hero/slider-3.jpg",
    alt: "Golden sunset over the Golden Horn and Galata Bridge in Istanbul",
    labelEn: "Golden Horn · Istanbul",
    labelTr: "Haliç · İstanbul",
    captionEn: "Connecting Anatolian Enterprise with Queensland",
    captionTr: "Anadolu Girişimciliğini Queensland ile Buluşturuyoruz",
  },
  {
    src: "/images/hero/slider-4.jpg",
    alt: "Brisbane River twilight skyline with Riverside Expressway and Kurilpa Bridge",
    labelEn: "Brisbane Twilight",
    labelTr: "Brisbane Alacakaranlık",
    captionEn: "Brisbane 2032 Infrastructure & Growth Gateway",
    captionTr: "Brisbane 2032 Altyapı ve Büyüme Kapısı",
  },
  {
    src: "/images/hero/slider-5.jpg",
    alt: "Istanbul Suleymaniye Mosque and ferries at dusk under a crescent moon",
    labelEn: "Bosphorus Dusk · Türkiye",
    labelTr: "İstanbul Akşamı · Türkiye",
    captionEn: "Bilateral Diplomacy, Culture & Executive Networks",
    captionTr: "İkili Diplomasi, Kültür ve Yönetici Ağları",
  },
  {
    src: "/images/hero/slider-6.jpg",
    alt: "Brisbane city skyline illuminated at night reflecting on the Brisbane River",
    labelEn: "Brisbane Night Skyline",
    labelTr: "Brisbane Gece Silüeti",
    captionEn: "24/7 Queensland–Türkiye Commercial Bridge",
    captionTr: "7/24 Queensland–Türkiye Ticaret Köprüsü",
  },
];

export const QTCCI_CONTACT = {
  organizationName: "Queensland Turkish Chamber of Commerce & Industry Association Incorporated",
  shortName: "QTCCI",
  phone: "1300 284 268",
  phoneHref: "tel:1300284268",
  email: "secretary@qtcci.org.au",
  postalAddress: "PO Box 21 Brisbane Market, QLD 4106, Australia",
  website: "https://qtcci.org.au",
  linkedin:
    "https://www.linkedin.com/company/queensland-turkish-chamber-of-commerce-industry-association-incorporated/",
  facebook: "https://www.facebook.com/QTCCI/",
};

export const PILLARS: PillarItem[] = [
  {
    id: "inform",
    titleEn: "Inform",
    titleTr: "Bilgilendir",
    badgeEn: "01 · Market Intelligence",
    badgeTr: "01 · Pazar İstihbaratı",
    bodyEn:
      "For businesses, accessing the right information is vital. However, sometimes it may be hard, time consuming or costly. As QTCCI, we offer our members access to accurate information through our seminars and services given by highly respected experts and business leaders.",
    bodyTr:
      "İşletmeler için doğru bilgiye ulaşmak hayati önem taşır; ancak bu süreç zaman alıcı ve maliyetli olabilir. QTCCI olarak üyelerimize saygın uzmanlar ve iş dünyası liderleri tarafından sunulan seminerler ve danışmanlık hizmetleriyle güvenilir bilgiye doğrudan erişim sağlıyoruz.",
    imageUrl: "/images/pillars/inform.jpg",
  },
  {
    id: "guide",
    titleEn: "Guide",
    titleTr: "Yönlendir",
    badgeEn: "02 · Tailored Advisory",
    badgeTr: "02 · Özel Danışmanlık",
    bodyEn:
      "Sometimes accessing information is not enough. As a business you may need a consultant who understands the dynamics of your industry and can guide you through your journey. Our expert consultant team offers tailored support from beginning to end with a wide range of services.",
    bodyTr:
      "Bazen yalnızca bilgiye ulaşmak yeterli olmaz. Sektör dinamiklerini anlayan ve büyüme yolculuğunuzda size rehberlik edecek uzmanlara ihtiyaç duyarsınız. Danışman ekibimiz, baştan sona kişiye ve kuruma özel kapsamlı destek sunar.",
    imageUrl: "/images/pillars/guide.jpg",
  },
  {
    id: "connect",
    titleEn: "Connect",
    titleTr: "Bağlantı Kur",
    badgeEn: "03 · Executive Network",
    badgeTr: "03 · Yönetici Ağı",
    bodyEn:
      "In today’s global business world, networking is the ultimate support for your business to grow. By delivering a range of events, we connect our members and partners to decision makers and industry leaders and help them establish effective relationships and business opportunities.",
    bodyTr:
      "Günümüzün küresel iş dünyasında güçlü bir ağ, büyümenin en temel dayanağıdır. Düzenlediğimiz etkinliklerle üyelerimizi ve iş ortaklarımızı karar vericiler ve sektör liderleriyle buluşturarak kalıcı iş fırsatları yaratıyoruz.",
    imageUrl: "/images/pillars/connect.jpg",
  },
  {
    id: "enhance",
    titleEn: "Enhance",
    titleTr: "Güçlendir",
    badgeEn: "04 · Bilateral Scale",
    badgeTr: "04 · İkili Büyüme",
    bodyEn:
      "Accessing accurate information and resources quickly, getting the right direction and building effective relationships will take your business to the next level. We will walk on your side through your business journey and help your business enhance.",
    bodyTr:
      "Doğru bilgi ve kaynaklara hızla erişmek, doğru yönlendirmeyi almak ve etkili ilişkiler kurmak işletmenizi bir üst seviyeye taşır. İş yolculuğunuzda yanınızda yürüyerek sürdürülebilir büyümenizi destekliyoruz.",
    imageUrl: "/images/pillars/enhance.jpg",
  },
];

export const BOARD_MEMBERS: BoardMember[] = [
  {
    id: "tugrul-durali",
    name: "Dr Tugrul Durali",
    roleEn: "Founding President",
    roleTr: "Kurucu Başkan",
    expertiseEn: "Business Development, Agricultural Automation, Animal Welfare",
    expertiseTr: "İş Geliştirme, Tarımsal Otomasyon, Hayvan Refahı",
    qualificationsEn: "Doctor of Veterinary Medicine",
    qualificationsTr: "Veteriner Hekimliği Doktorası (DVM)",
    email: "president@qtcci.org.au",
    linkedinUrl: "https://www.linkedin.com/in/tugrul-durali-b70b741b/",
    imageUrl: "/images/board/tugrul-durali-v2.jpg",
  },
  {
    id: "cem-ercan",
    name: "Cem Ercan",
    roleEn: "Vice President – Founding Member",
    roleTr: "Başkan Yardımcısı – Kurucu Üye",
    expertiseEn: "Law and Vocational Education",
    expertiseTr: "Hukuk ve Mesleki Eğitim",
    qualificationsEn: "Bachelor of Laws, Graduate Diploma of Legal Practice",
    qualificationsTr: "Hukuk Lisansı (LLB), Hukuk Uygulamaları Yüksek Lisans Diploması",
    email: "cem@qtcci.org.au",
    linkedinUrl: "https://www.linkedin.com/in/cem-ercan-729937203/",
    imageUrl: "/images/board/cem-ercan.webp",
  },
  {
    id: "hasan-basyigit",
    name: "Hasan Basyigit",
    roleEn: "Treasurer – Founding Member",
    roleTr: "Sayman – Kurucu Üye",
    expertiseEn: "Entrepreneur, Business Development, Financial Strategy",
    expertiseTr: "Girişimci, İş Geliştirme, Finansal Strateji",
    qualificationsEn: "Master of International Economics & Finance, MBA",
    qualificationsTr: "Uluslararası Ekonomi ve Finans Yüksek Lisansı, MBA",
    email: "hasan@qtcci.org.au",
    linkedinUrl: "https://www.linkedin.com/in/hasan-basyigit-a0b274295/",
    imageUrl: "/images/board/hasan-basyigit-v2.jpg",
  },
  {
    id: "nilufer-kurt",
    name: "Dr Nilufer Kurt",
    roleEn: "Secretary – Board Member",
    roleTr: "Genel Sekreter – Yönetim Kurulu Üyesi",
    expertiseEn: "Mining and Energy",
    expertiseTr: "Madencilik ve Enerji",
    qualificationsEn: "BMin, MMinEng, MSustEnergy, PhD",
    qualificationsTr: "BMin, MMinEng, MSustEnergy, PhD",
    email: "secretary@qtcci.org.au",
    linkedinUrl: "https://www.linkedin.com/in/nilufer-kurt",
    imageUrl: "/images/board/nilufer-kurt.webp",
  },
  {
    id: "aykut-kalmaz",
    name: "Aykut Kalmaz",
    roleEn: "Founding Member",
    roleTr: "Kurucu Üye",
    expertiseEn: "Business Intelligence, Cyber Security & Cloud Computing",
    expertiseTr: "İş Zekâsı, Siber Güvenlik ve Bulut Bilişim",
    qualificationsEn: "Master of International Relations",
    qualificationsTr: "Uluslararası İlişkiler Yüksek Lisansı",
    email: "aykut@qtcci.org.au",
    linkedinUrl: "https://www.linkedin.com/in/aykutkalmaz/",
    imageUrl: "/images/board/aykut-kalmaz-v3.jpg",
  },
  {
    id: "sam-yilmaz",
    name: "Sam Serdar Yilmaz",
    roleEn: "Founding Member",
    roleTr: "Kurucu Üye",
    expertiseEn: "Sales Leadership, Revenue Growth, Project Execution / Control",
    expertiseTr: "Satış Liderliği, Gelir Artışı, Proje Yönetimi ve Kontrolü",
    qualificationsEn: "Master of Business Administration",
    qualificationsTr: "İşletme Yüksek Lisansı (MBA)",
    email: "sam@qtcci.org.au",
    linkedinUrl: "https://www.linkedin.com/in/sam-serdar-yilmaz-68448324/",
    imageUrl: "/images/board/sam-yilmaz.jpg",
  },
  {
    id: "sadullah-karatas",
    name: "Sadullah Karatas",
    roleEn: "Board Member",
    roleTr: "Yönetim Kurulu Üyesi",
    expertiseEn: "Automation, Robotics, Manufacturing",
    expertiseTr: "Otomasyon, Robotik ve İmalat",
    qualificationsEn: "Bachelor of Mechanical Engineering",
    qualificationsTr: "Makine Mühendisliği Lisansı",
    email: "secretary@qtcci.org.au",
    linkedinUrl: "https://www.linkedin.com/in/sadullah-karatas000/",
    imageUrl: "/images/board/sadullah-karatas-v2.jpg",
  },
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: "networking-events",
    titleEn: "Networking Events",
    titleTr: "Networking Etkinlikleri",
    summaryEn:
      "Curated business mixers, trade roundtables, and executive receptions linking Queensland leaders with Turkish counterparts.",
    summaryTr:
      "Queensland iş liderlerini Türk muadilleriyle buluşturan özel iş buluşmaları, ticaret yuvarlak masa toplantıları ve yönetici resepsiyonları.",
    bulletsEn: [
      "Bilateral B2B matchmaking & delegation hosting",
      "Direct access to government, industry & chamber stakeholders",
    ],
    bulletsTr: [
      "İkili B2B eşleştirme ve heyet ağırlama",
      "Kamu, sanayi ve oda temsilcilerine doğrudan erişim",
    ],
    imageUrl: "/images/services/service-1.jpg",
    iconName: "Users",
  },
  {
    id: "market-entry",
    titleEn: "Market Entry Services",
    titleTr: "Pazar Girişi Hizmetleri",
    summaryEn:
      "Evidence-led market potential analysis for products and services entering Australia or expanding into Türkiye.",
    summaryTr:
      "Avustralya pazarına giren veya Türkiye'ye açılan ürün ve hizmetler için veriye dayalı pazar potansiyeli analizi.",
    bulletsEn: [
      "Sector sizing, pricing benchmarks & competitor mapping",
      "Go-to-market roadmaps tailored to QLD & Turkish regions",
    ],
    bulletsTr: [
      "Sektör büyüklüğü, fiyatlama ve rakip analizi",
      "Queensland ve Türkiye bölgelerine özel pazara giriş yol haritası",
    ],
    imageUrl: "/images/services/service-2.jpg",
    iconName: "Globe",
  },
  {
    id: "distributors-partnerships",
    titleEn: "Distributors / Partnerships",
    titleTr: "Distribütörlük ve Ortaklıklar",
    summaryEn:
      "Vetted introductions to qualified wholesalers, regional distributors, joint-venture partners, and commercial agents.",
    summaryTr:
      "Doğrulanmış toptancılar, bölgesel distribütörler, ortak girişim (JV) ortakları ve ticari acentelerle doğrudan tanıştırma.",
    bulletsEn: [
      "Partner screening across QLD & Anatolian trade hubs",
      "Joint venture & supply-chain facilitation",
    ],
    bulletsTr: [
      "Queensland ve Anadolu ticaret merkezlerinde ortak taraması",
      "Ortak girişim ve tedarik zinciri koordinasyonu",
    ],
    imageUrl: "/images/services/service-3.jpg",
    iconName: "Handshake",
  },
  {
    id: "legal-fiscal",
    titleEn: "Legal and Fiscal Consultations",
    titleTr: "Hukuki ve Mali Danışmanlık",
    summaryEn:
      "Guidance on company setup, commercial contracts, taxation structures, and bilateral regulatory considerations.",
    summaryTr:
      "Şirket kuruluşu, ticari sözleşmeler, vergi yapılandırması ve ikili mevzuat süreçlerinde uzman yönlendirmesi.",
    bulletsEn: [
      "Entity incorporation & cross-border tax treaty referrals",
      "Contractual risk & compliance orientation",
    ],
    bulletsTr: [
      "Şirket kurulumu ve çifte vergilendirme anlaşması yönlendirmesi",
      "Sözleşme riski ve mevzuat uyumu rehberliği",
    ],
    imageUrl: "/images/services/service-4.jpg",
    iconName: "Scale",
  },
  {
    id: "import-export",
    titleEn: "Import / Export Requirements",
    titleTr: "İthalat / İhracat Gereklilikleri",
    summaryEn:
      "Navigate Australian Border Force customs, DAFF biosecurity, Turkish export documentation, and port logistics.",
    summaryTr:
      "Avustralya Gümrük (ABF), DAFF biyogüvenlik kuralları, Türk ihracat belgeleri ve liman lojistiği süreçlerinde destek.",
    bulletsEn: [
      "Tariff, quarantine & labelling compliance checklists",
      "Customs broker & sea/air freight introductions",
    ],
    bulletsTr: [
      "Tarife, karantina ve etiketleme uyumluluk kontrolleri",
      "Gümrük müşaviri ve deniz/hava kargo bağlantıları",
    ],
    imageUrl: "/images/services/service-5.jpg",
    iconName: "Ship",
  },
  {
    id: "jobs-recruitments",
    titleEn: "Jobs and Recruitments",
    titleTr: "İstihdam ve İşe Alım",
    summaryEn:
      "Connecting member enterprises with bilingual professionals, skilled engineers, graduates, and trade specialists.",
    summaryTr:
      "Üye işletmeleri iki dilli profesyoneller, nitelikli mühendisler, mezunlar ve dış ticaret uzmanlarıyla buluşturma.",
    bulletsEn: [
      "Bilingual talent referrals & graduate placements",
      "Workforce & vocational training pathways in Queensland",
    ],
    bulletsTr: [
      "İki dilli yetenek yönlendirmesi ve mezun eşleştirme",
      "Queensland'de iş gücü ve mesleki eğitim kanalları",
    ],
    imageUrl: "/images/services/service-6.jpg",
    iconName: "Briefcase",
  },
];

export const SEMINAR_TRACKS: SeminarTrack[] = [
  {
    id: "exports-imports",
    topicKey: "Exports / Imports",
    titleEn: "Exports / Imports",
    titleTr: "İhracat / İthalat",
    descEn: "Customs clearance, biosecurity permits, Incoterms, and QLD–Türkiye shipping lanes.",
    descTr: "Gümrükleme, biyogüvenlik izinleri, Incoterms ve Queensland–Türkiye lojistik hatları.",
    imageUrl: "/images/seminars/seminar-1.jpg",
  },
  {
    id: "startups",
    topicKey: "Start-ups",
    titleEn: "Start-ups",
    titleTr: "Start-up'lar",
    descEn: "Company launch, R&D incentives, technopark talent, and cross-border scaling.",
    descTr: "Şirket kurulumu, Ar-Ge teşvikleri, teknopark yeteneği ve uluslararası ölçeklenme.",
    imageUrl: "/images/seminars/seminar-4.jpg",
  },
  {
    id: "taxation-legislation",
    topicKey: "Taxation / Legislation",
    titleEn: "Taxation / Legislation",
    titleTr: "Vergilendirme / Mevzuat",
    descEn: "Double taxation treaties, GST/VAT compliance, and corporate governance.",
    descTr: "Çifte vergilendirme anlaşmaları, GST/KDV uyumu ve kurumsal yönetişim.",
    imageUrl: "/images/seminars/seminar-2.jpg",
  },
  {
    id: "strategic-marketing",
    topicKey: "Strategic Marketing",
    titleEn: "Strategic Marketing",
    titleTr: "Stratejik Pazarlama",
    descEn: "Brand localization, B2B market positioning, and export demand generation.",
    descTr: "Marka yerelleştirme, B2B pazar konumlandırma ve ihracat talep oluşturma.",
    imageUrl: "/images/seminars/seminar-5.jpg",
  },
  {
    id: "customer-experience",
    topicKey: "Customer Experience",
    titleEn: "Customer Experience",
    titleTr: "Müşteri Deneyimi",
    descEn: "Cross-cultural trust, client retention, and service excellence frameworks.",
    descTr: "Kültürlerarası güven, müşteri sadakati ve hizmet mükemmelliği modelleri.",
    imageUrl: "/images/seminars/seminar-3.jpg",
  },
  {
    id: "project-management",
    topicKey: "Project Management",
    titleEn: "Project Management",
    titleTr: "Proje Yönetimi",
    descEn: "EPC project controls, risk governance, and Brisbane 2032 supply readiness.",
    descTr: "EPC proje kontrolü, risk yönetimi ve Brisbane 2032 tedarik hazırlığı.",
    imageUrl: "/images/seminars/seminar-6.jpg",
  },
];

export const MEMBERSHIP_TIERS: MembershipTierInfo[] = [
  {
    id: "CORPORATE",
    nameEn: "Corporate Membership",
    nameTr: "Kurumsal Üyelik",
    priceAud: 500,
    priceLabelEn: "$500 AUD / year",
    priceLabelTr: "Yıllık 500 AUD",
    eligibilityEn:
      "For firms or corporate bodies currently involved in trade in Queensland or other Australian states, or intending to trade in and/or with Australia. QTCCI Board members can only be appointed from Corporate and Individual Members.",
    eligibilityTr:
      "Queensland veya Avustralya'da aktif ticaret yapan ya da Avustralya ile ticaret yapmayı planlayan firmalar ve tüzel kişiler içindir. QTCCI Yönetim Kurulu üyeleri yalnızca Kurumsal ve Bireysel Üyeler arasından seçilebilir.",
    featuresEn: [
      "Full voting rights at QTCCI General Meetings",
      "Verified Corporate profile in the Public Member Directory",
      "Post bilateral listings on the Trade & Partnership Board",
      "Priority access to Member-Only Seminars & B2B delegations",
      "Digital Corporate Member Card with QR verification",
    ],
    featuresTr: [
      "QTCCI Genel Kurullarında tam oy hakkı",
      "Herkese Açık Üye Rehberinde doğrulanmış Kurumsal profil",
      "Ticaret ve Ortaklık Panosunda ilan yayınlama yetkisi",
      "Üyelere özel seminer ve B2B heyetlerde öncelikli erişim",
      "QR doğrulamalı Dijital Kurumsal Üye Kartı",
    ],
    pdfUrl: "/docs/QTCCI-Membership-Corporate-Application-Form-V2.pdf",
    featured: true,
  },
  {
    id: "INDIVIDUAL",
    nameEn: "Individual Membership",
    nameTr: "Bireysel Üyelik",
    priceAud: 100,
    priceLabelEn: "$100 AUD / year",
    priceLabelTr: "Yıllık 100 AUD",
    eligibilityEn:
      "For business owners, sole traders, or PAYG professionals (engineers, lawyers, consultants, sales leaders) trading in or engaging with Australia & Türkiye.",
    eligibilityTr:
      "Avustralya ve Türkiye ile ilgilenen işletme sahipleri, serbest meslek mensupları veya profesyoneller (mühendis, avukat, danışman vb.) içindir.",
    featuresEn: [
      "Full voting rights at QTCCI General Meetings",
      "Professional profile in the QTCCI Member Directory",
      "Access to Member-Only Seminars & Networking Events",
      "Trade & Partnership Board viewing & inquiry access",
      "Digital Individual Member Card with QR verification",
    ],
    featuresTr: [
      "QTCCI Genel Kurullarında oy hakkı",
      "QTCCI Üye Rehberinde profesyonel profil",
      "Üyelere özel seminer ve networking etkinliklerine katılım",
      "Ticaret Panosu ilanlarına ve doğrudan iletişim bilgilerine erişim",
      "QR doğrulamalı Dijital Bireysel Üye Kartı",
    ],
    pdfUrl: "/docs/QTCCI-Membership-Individual-Application-Form-V2.pdf",
  },
  {
    id: "STUDENT",
    nameEn: "Student Membership",
    nameTr: "Öğrenci Üyeliği",
    priceAud: 0,
    priceLabelEn: "Free ($0 / year)",
    priceLabelTr: "Ücretsiz (Yıllık 0 AUD)",
    eligibilityEn:
      "For students studying in Queensland or across Australia pursuing a career in business or a business-related discipline.",
    eligibilityTr:
      "Queensland veya Avustralya genelinde işletme ya da ilgili alanlarda öğrenim gören üniversite ve yüksekokul öğrencileri içindir.",
    featuresEn: [
      "Complimentary annual membership (no annual fee)",
      "Attend General Meetings (non-voting observer)",
      "Access to career mentorship, networking & seminar events",
      "Connect with Queensland & Turkish business founders",
      "Digital Student Member Pass with QR verification",
    ],
    featuresTr: [
      "Yıllık aidat muafiyeti (tamamen ücretsiz)",
      "Genel Kurullara gözlemci olarak katılım (oy hakkı hariç)",
      "Kariyer mentorluğu, networking ve seminerlere erişim",
      "Queensland ve Türk iş kurucularıyla tanışma fırsatı",
      "QR doğrulamalı Dijital Öğrenci Üye Kartı",
    ],
    pdfUrl: "/docs/QTCCI-Membership-Student-Application-Form-V2.pdf",
  },
];

export const QTCCI_ACTIVITIES = [
  { id: "Networking events", en: "Networking events", tr: "Networking etkinlikleri" },
  {
    id: "Business seminars and trainings",
    en: "Business seminars and trainings",
    tr: "İş seminerleri ve eğitimler",
  },
  {
    id: "Business and Joint Venture opportunities",
    en: "Business and Joint Venture opportunities",
    tr: "İş ve Ortak Girişim (JV) fırsatları",
  },
  {
    id: "Lobbying for our members & community",
    en: "Lobbying for our members & community",
    tr: "Üyelerimiz ve topluluğumuz için savunuculuk",
  },
  {
    id: "Social & community activities",
    en: "Social & community activities",
    tr: "Sosyal ve topluluk etkinlikleri",
  },
];

export const BILATERAL_STAKEHOLDERS: StakeholderLink[] = [
  {
    id: "tiq",
    code: "TIQ",
    region: "QLD",
    categoryEn: "QLD Trade & Investment",
    categoryTr: "QLD Ticaret ve Yatırım",
    nameEn: "Trade and Investment Queensland",
    nameTr: "Trade and Investment Queensland (TIQ)",
    descEn:
      "Queensland Government's global business agency supporting exporters, international investors, and bilateral trade missions.",
    descTr:
      "Queensland Hükümeti'nin ihracatçıları, uluslararası yatırımcıları ve ikili ticaret heyetlerini destekleyen resmi ekonomi kurumu.",
    url: "https://www.tiq.qld.gov.au",
  },
  {
    id: "bcq",
    code: "BCQ",
    region: "QLD",
    categoryEn: "State Peak Chamber",
    categoryTr: "Eyalet Ticaret Odası",
    nameEn: "Business Chamber Queensland",
    nameTr: "Business Chamber Queensland",
    descEn:
      "Peak business organisation advocating for Queensland employers, industry policy, workplace compliance, and export growth.",
    descTr:
      "Queensland iş dünyasını, sanayi politikalarını, mevzuat uyumunu ve ihracat büyümesini temsil eden eyalet çatı kuruluşu.",
    url: "https://businesschamberqld.com.au",
  },
  {
    id: "tr-embassy",
    code: "TR EMB",
    region: "TR",
    categoryEn: "Diplomatic Mission",
    categoryTr: "Büyükelçilik",
    nameEn: "Embassy of Türkiye in Canberra",
    nameTr: "T.C. Kanberra Büyükelçiliği",
    descEn:
      "Official diplomatic representation of the Republic of Türkiye in Australia supporting bilateral commerce and institutional ties.",
    descTr:
      "Türkiye Cumhuriyeti'nin Avustralya'daki resmi diplomatik temsilciliği ve ikili kurumsal ilişkiler merkezi.",
    url: "https://canberra-emb.mfa.gov.tr",
  },
  {
    id: "tr-consulate",
    code: "TR CG",
    region: "TR",
    categoryEn: "Consulate-General (NSW & QLD)",
    categoryTr: "Başkonsolosluk (NSW & QLD)",
    nameEn: "Consulate-General of Türkiye in Sydney",
    nameTr: "T.C. Sidney Başkonsolosluğu",
    descEn:
      "Consular, commercial attestation, and community services covering Queensland and New South Wales.",
    descTr:
      "Queensland ve Yeni Güney Galler bölgelerine hizmet veren konsolosluk, ticari tasdik ve vatandaşlık işlemleri mercii.",
    url: "https://sydney-cg.mfa.gov.tr",
  },
  {
    id: "tr-trade",
    code: "TRADE",
    region: "TR",
    categoryEn: "Commercial Counsellor",
    categoryTr: "Ticaret Bakanlığı",
    nameEn: "Ministry of Trade of Türkiye",
    nameTr: "T.C. Ticaret Bakanlığı",
    descEn:
      "Official Turkish export incentives, bilateral trade agreements, and Commercial Counsellor market intelligence.",
    descTr:
      "Türkiye'nin resmi ihracat teşvikleri, dış ticaret mevzuatı ve Ticaret Müşavirliği pazar istihbaratı portalı.",
    url: "https://www.trade.gov.tr",
  },
  {
    id: "deik",
    code: "DEİK",
    region: "TR",
    categoryEn: "Bilateral Business Council",
    categoryTr: "İkili İş Konseyi",
    nameEn: "DEİK · Foreign Economic Relations Board",
    nameTr: "DEİK · Türkiye–Avustralya İş Konseyi",
    descEn:
      "Türkiye's Foreign Economic Relations Board leading the Türkiye–Australia Business Council and private-sector delegations.",
    descTr:
      "Türkiye–Avustralya İş Konseyi aracılığıyla özel sektör heyetlerini ve ikili yatırım ortaklıklarını koordine eden kurum.",
    url: "https://www.deik.org.tr",
  },
  {
    id: "austrade",
    code: "AUSTRADE",
    region: "AU",
    categoryEn: "Federal Trade Commission",
    categoryTr: "Federal Ticaret Komisyonu",
    nameEn: "Austrade",
    nameTr: "Austrade · Avustralya Ticaret Komisyonu",
    descEn:
      "Australian Government trade, investment, and EMDG export grant agency with regional representation covering Türkiye.",
    descTr:
      "Avustralya Federal Hükümeti'nin ihracat, yatırım ve EMDG hibe programlarını yürüten resmi ticaret ajansı.",
    url: "https://www.austrade.gov.au",
  },
  {
    id: "icn",
    code: "ICN",
    region: "QLD",
    categoryEn: "Brisbane 2032 Supply Chain",
    categoryTr: "Brisbane 2032 Tedarik Ağı",
    nameEn: "Industry Capability Network (ICN)",
    nameTr: "Industry Capability Network (ICN)",
    descEn:
      "Gateway connecting domestic and international joint-venture suppliers with Brisbane 2032 and major QLD infrastructure tenders.",
    descTr:
      "Yerli ve uluslararası ortak girişim tedarikçilerini Brisbane 2032 ve büyük Queensland altyapı ihaleleriyle buluşturan platform.",
    url: "https://gateway.icn.org.au/brisbane2032games",
  },
];

export const SPONSORSHIP_TIERS: SponsorshipTier[] = [
  {
    id: "platinum",
    nameEn: "Platinum Partner",
    nameTr: "Platin Partner",
    badgeEn: "Annual Headline",
    badgeTr: "Yıllık Ana Partner",
    summaryEn:
      "Headline branding across all QTCCI events, homepage & directory placement, delegation co-hosting, and executive roundtable speaking.",
    summaryTr:
      "Tüm QTCCI etkinliklerinde ana marka görünürlüğü, ana sayfa ve rehberde öne çıkarma, heyet ev sahipliği ve yönetici panellerinde konuşma hakkı.",
  },
  {
    id: "gold",
    nameEn: "Gold Corporate Sponsor",
    nameTr: "Altın Kurumsal Sponsor",
    badgeEn: "Year-Round",
    badgeTr: "Yıl Boyu Görünürlük",
    summaryEn:
      "Featured placement in the QTCCI Member Directory, co-branded bilateral briefing spotlight, and priority B2B introductions.",
    summaryTr:
      "QTCCI Üye Rehberinde öncelikli konumlandırma, ortak markalı sektörel bülten görünürlüğü ve öncelikli B2B tanıştırma desteği.",
  },
  {
    id: "event",
    nameEn: "Seminar & Event Sponsor",
    nameTr: "Seminer ve Etkinlik Sponsoru",
    badgeEn: "Single Briefing",
    badgeTr: "Etkinlik Bazlı",
    summaryEn:
      "Exclusive sponsor of a Brisbane executive mixer or online bilateral seminar with keynote welcome and direct attendee outreach.",
    summaryTr:
      "Brisbane'deki yönetici buluşmaları veya çevrimiçi ikili seminerlerde özel açılış konuşması ve katılımcı ağına doğrudan erişim imkânı.",
  },
];
