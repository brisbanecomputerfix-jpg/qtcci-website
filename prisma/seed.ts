import crypto from "crypto";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding QTCCI database...");

  const isProd = process.env.NODE_ENV === "production";
  const adminPassword = process.env.ADMIN_PASSWORD || "QtcciAdmin2026!";
  const memberPassword =
    process.env.MEMBER_DEFAULT_PASSWORD ||
    (isProd ? crypto.randomBytes(24).toString("hex") : "QtcciMember2026!");

  const adminHash = await bcrypt.hash(adminPassword, 10);
  const memberHash = await bcrypt.hash(memberPassword, 10);

  const now = new Date("2026-12-16T00:00:00Z");
  const nextYear = new Date("2027-12-31T23:59:59Z");

  // 1. Admin & Demo Member + 7 Public Verified Members
  let admin = await prisma.user.upsert({
    where: { email: "admin@qtcci.org.au" },
    update: { avatarUrl: "/images/board/tugrul-durali-v2.jpg" },
    create: {
      email: "admin@qtcci.org.au",
      passwordHash: adminHash,
      fullName: "Dr Tugrul Durali",
      salutation: "Dr",
      role: "ADMIN",
      membershipTier: "CORPORATE",
      membershipStatus: "ACTIVE",
      memberNumber: "QTCCI-2026-0001",
      companyName: "QTCCI Secretariat & AgriTech Robotics",
      position: "Founding President",
      industry: "AgriTech & Business Development",
      bio: "Founding President of the Queensland Turkish Chamber of Commerce & Industry. Specialist in agricultural automation, animal welfare systems, and Australia–Türkiye trade diplomacy.",
      city: "Brisbane",
      country: "Australia",
      tradeFocus: "Export to Türkiye · AgriTech · Trade Policy",
      phone: "1300 284 268",
      website: "https://qtcci.org.au",
      linkedinUrl: "https://www.linkedin.com/in/tugrul-durali-b70b741b/",
      avatarUrl: "/images/board/tugrul-durali-v2.jpg",
      isDirectoryPublic: true,
      joinedAt: now,
      expiresAt: nextYear,
    },
  });

  if (
    process.env.ADMIN_PASSWORD &&
    !(await bcrypt.compare(adminPassword, admin.passwordHash))
  ) {
    admin = await prisma.user.update({
      where: { id: admin.id },
      data: { passwordHash: adminHash },
    });
    console.log("Rotated admin@qtcci.org.au password from ADMIN_PASSWORD.");
  }

  let demoMember = await prisma.user.upsert({
    where: { email: "member@qtcci.org.au" },
    update: { avatarUrl: "/images/board/aykut-kalmaz-v3.jpg" },
    create: {
      email: "member@qtcci.org.au",
      passwordHash: memberHash,
      fullName: "Aykut Kalmaz",
      salutation: "Mr",
      role: "MEMBER",
      membershipTier: "CORPORATE",
      membershipStatus: "ACTIVE",
      memberNumber: "QTCCI-2026-0002",
      companyName: "Anatolia Cloud & Cyber Advisory",
      position: "Principal Director",
      industry: "Cyber Security & Cloud Computing",
      bio: "Advising Queensland SMEs and Turkish technology exporters on ISO27001 readiness, cloud infrastructure, and cross-border business intelligence.",
      city: "Brisbane",
      country: "Australia",
      tradeFocus: "Tech Services · Cyber Security · B2B Partnerships",
      phone: "+61 400 123 456",
      website: "https://qtcci.org.au",
      linkedinUrl: "https://www.linkedin.com/in/aykutkalmaz/",
      avatarUrl: "/images/board/aykut-kalmaz-v3.jpg",
      isDirectoryPublic: true,
      joinedAt: now,
      expiresAt: nextYear,
    },
  });

  if (
    isProd &&
    (await bcrypt.compare("QtcciMember2026!", demoMember.passwordHash))
  ) {
    const rotatedMemberHash = await bcrypt.hash(
      crypto.randomBytes(24).toString("hex"),
      10
    );
    demoMember = await prisma.user.update({
      where: { id: demoMember.id },
      data: { passwordHash: rotatedMemberHash },
    });
    console.log("Rotated legacy demo password on member@qtcci.org.au.");
  }

  const directoryMembers = [
    {
      email: "cem@qtcci.org.au",
      fullName: "Cem Ercan",
      salutation: "Mr",
      membershipTier: "CORPORATE",
      memberNumber: "QTCCI-2026-0003",
      companyName: "Ercan Legal & Vocational Partners",
      position: "Vice President & Principal Solicitor",
      industry: "Law & Vocational Education",
      bio: "Commercial law, cross-border corporate structuring, and vocational training partnerships between Queensland institutions and Turkish industry groups.",
      city: "Brisbane",
      country: "Australia",
      tradeFocus: "Legal Advisory · Education · Corporate Structuring",
      linkedinUrl: "https://www.linkedin.com/in/cem-ercan-729937203/",
      avatarUrl: "/images/board/cem-ercan.webp",
    },
    {
      email: "hasan@qtcci.org.au",
      fullName: "Hasan Basyigit",
      salutation: "Mr",
      membershipTier: "CORPORATE",
      memberNumber: "QTCCI-2026-0004",
      companyName: "Bosphorus Financial Strategy Group",
      position: "Treasurer & Managing Partner",
      industry: "Finance & International Economics",
      bio: "Financial strategy, cross-border capital planning, and export trade finance advisory for Australian and Turkish enterprises.",
      city: "Gold Coast",
      country: "Australia",
      tradeFocus: "Trade Finance · Investment · M&A Advisory",
      linkedinUrl: "https://www.linkedin.com/in/hasan-basyigit-a0b274295/",
      avatarUrl: "/images/board/hasan-basyigit-v2.jpg",
    },
    {
      email: "secretary@qtcci.org.au",
      fullName: "Dr Nilufer Kurt",
      salutation: "Dr",
      membershipTier: "INDIVIDUAL",
      memberNumber: "QTCCI-2026-0005",
      companyName: "The University of Queensland · Energy & Sustainability",
      position: "Secretary – Board Member & Principal Project Energy Officer",
      industry: "Mining & Sustainable Energy",
      bio: "Principal Project Energy Officer at The University of Queensland with over a decade of international experience across Australia, Canada, Germany, and Türkiye in mineral processing, asset management (BHP), ESG reporting, and clean energy transitions. BMin, MMinEng, MSustEnergy, PhD.",
      city: "Brisbane",
      country: "Australia",
      tradeFocus: "Mining · Sustainable Energy · ESG & Decarbonisation",
      linkedinUrl: "https://www.linkedin.com/in/nilufer-kurt",
      avatarUrl: "/images/board/nilufer-kurt.webp",
    },
    {
      email: "sam@qtcci.org.au",
      fullName: "Sam Serdar Yilmaz",
      salutation: "Mr",
      membershipTier: "CORPORATE",
      memberNumber: "QTCCI-2026-0007",
      companyName: "Pacific Project Controls Pty Ltd",
      position: "Director of Revenue & Execution",
      industry: "Infrastructure & Project Management",
      bio: "Sales leadership and EPC project controls for renewable energy, mining services, and commercial construction projects across Queensland.",
      city: "Brisbane",
      country: "Australia",
      tradeFocus: "Infrastructure · Project Controls · B2B Sales",
      linkedinUrl: "https://www.linkedin.com/in/sam-serdar-yilmaz-68448324/",
      avatarUrl: "/images/board/sam-yilmaz.jpg",
    },
    {
      email: "sadullah@qtcci.org.au",
      fullName: "Sadullah Karatas",
      salutation: "Mr",
      membershipTier: "CORPORATE",
      memberNumber: "QTCCI-2026-0008",
      companyName: "Karatas Robotics & Industrial Automation",
      position: "Lead Mechatronics Engineer",
      industry: "Automation, Robotics & Manufacturing",
      bio: "Turnkey robotic packaging, CNC automation, and smart factory integration linking Turkish machinery OEMs with Queensland manufacturers.",
      city: "Logan",
      country: "Australia",
      tradeFocus: "Industrial Machinery · Robotics · Manufacturing",
      linkedinUrl: "https://www.linkedin.com/in/sadullah-karatas000/",
      avatarUrl: "/images/board/sadullah-karatas-v2.jpg",
    },
    {
      email: "info@aegeanstone.example.com",
      fullName: "Kerem Demirci",
      salutation: "Mr",
      membershipTier: "CORPORATE",
      memberNumber: "QTCCI-2026-0009",
      companyName: "Aegean Travertine & Stone Australia",
      position: "Managing Director",
      industry: "Construction & Building Materials",
      bio: "Direct importer of Denizli travertine, Afyon marble, and architectural natural stone supplying Queensland luxury residential and commercial developments.",
      city: "Izmir / Brisbane",
      country: "Türkiye",
      tradeFocus: "Import from Türkiye · Natural Stone · Construction",
      website: "https://qtcci.org.au",
    },
  ];

  await prisma.user.deleteMany({
    where: { email: { in: ["erin@qtcci.org.au", "fulya@qtcci.org.au"] } },
  });

  const memberByEmail = new Map<string, typeof admin>([
    [admin.email, admin],
    [demoMember.email, demoMember],
  ]);
  for (const m of directoryMembers) {
    const user = await prisma.user.upsert({
      where: { email: m.email },
      update: {
        linkedinUrl: m.linkedinUrl,
        avatarUrl: m.avatarUrl,
      },
      create: {
        email: m.email,
        passwordHash: memberHash,
        fullName: m.fullName,
        salutation: m.salutation,
        role: "MEMBER",
        membershipTier: m.membershipTier,
        membershipStatus: "ACTIVE",
        memberNumber: m.memberNumber,
        companyName: m.companyName,
        position: m.position,
        industry: m.industry,
        bio: m.bio,
        city: m.city,
        country: m.country,
        tradeFocus: m.tradeFocus,
        website: m.website,
        linkedinUrl: m.linkedinUrl,
        avatarUrl: m.avatarUrl,
        isDirectoryPublic: true,
        joinedAt: now,
        expiresAt: nextYear,
      },
    });
    memberByEmail.set(user.email, user);
  }

  // 2. Seminars (6 Core Tracks + Networking Evening, set in 2027)
  const seminarsData = [
    {
      slug: "qld-turkiye-exports-imports-customs-2027",
      titleEn: "Exports & Imports: Navigating Australian–Turkish Customs & Biosecurity",
      titleTr: "İhracat ve İthalat: Avustralya–Türkiye Gümrük ve Biyogüvenlik Rehberi",
      category: "Exports / Imports",
      summaryEn:
        "Practical compliance briefing covering ABF tariffs, DAFF biosecurity permits, Incoterms 2026, and freight corridors between Izmir/Mersin and Port of Brisbane.",
      summaryTr:
        "ABF gümrük tarifeleri, DAFF biyogüvenlik izinleri, Incoterms kuralları ve İzmir/Mersin–Brisbane liman lojistiği üzerine uygulamalı seminer.",
      descriptionEn:
        "Join experienced trade practitioners and freight compliance specialists for a step-by-step walkthrough of importing Turkish food, textiles, machinery, and natural stone into Queensland—and exporting Australian agritech, meat, and education services to Türkiye.",
      descriptionTr:
        "Türkiye'den Queensland'e gıda, tekstil, makine ve doğal taş ithalatı ile Avustralya'dan Türkiye'ye tarım teknolojileri ve hizmet ihracatı süreçlerini adım adım inceleyin.",
      speakerName: "Dr Tugrul Durali & Port Logistics Panel",
      speakerRole: "QTCCI Founding President & Trade Advisors",
      location: "Brisbane CBD Chamber Suite & Zoom Live",
      isOnline: false,
      startsAt: new Date("2027-02-18T17:30:00+10:00"),
      endsAt: new Date("2027-02-18T19:30:00+10:00"),
      capacity: 60,
      membersOnly: true,
      priceAud: 0,
      imageUrl: "/images/seminars/seminar-1.jpg",
    },
    {
      slug: "cross-border-taxation-legislation-2027",
      titleEn: "Taxation & Legislation: Australia–Türkiye Double Tax Treaty Essentials",
      titleTr: "Vergilendirme ve Mevzuat: Çifte Vergilendirmeyi Önleme Anlaşması",
      category: "Taxation / Legislation",
      summaryEn:
        "Understand corporate structuring, GST/VAT obligations, withholding tax relief, and bilateral commercial contracts under Australian and Turkish law.",
      summaryTr:
        "Avustralya ve Türk hukuku kapsamında şirket kurulumu, GST/KDV yükümlülükleri, stopaj indirimleri ve ticari sözleşme esaslarını öğrenin.",
      descriptionEn:
        "Led by legal and international finance leaders, this seminar unpacks the Australia–Türkiye Double Taxation Agreement, subsidiary vs. branch registration in Queensland, and risk-mitigation clauses for cross-border agreements.",
      descriptionTr:
        "Hukuk ve uluslararası finans uzmanlarının sunumuyla Avustralya–Türkiye Çifte Vergilendirmeyi Önleme Anlaşması ve Queensland'de şirketleşme modelleri ele alınacaktır.",
      speakerName: "Cem Ercan & Hasan Basyigit",
      speakerRole: "QTCCI Vice President (Law) & Treasurer (Finance)",
      location: "Brisbane Market Conference Room",
      isOnline: false,
      startsAt: new Date("2027-03-11T18:00:00+10:00"),
      endsAt: new Date("2027-03-11T20:00:00+10:00"),
      capacity: 45,
      membersOnly: true,
      priceAud: 0,
      imageUrl: "/images/seminars/seminar-2.jpg",
    },
    {
      slug: "startups-scaling-queensland-turkiye-2027",
      titleEn: "Start-ups & Innovation: Launching & Funding High-Growth Ventures",
      titleTr: "Start-up ve İnovasyon: Yüksek Büyümeli Girişimler ve Yatırım",
      category: "Start-ups",
      summaryEn:
        "Explore Queensland R&D tax incentives, Turkish technopark engineering talent, and early-stage market validation strategies.",
      summaryTr:
        "Queensland Ar-Ge teşvikleri, Türk teknopark mühendislik ekosistemi ve erken aşama pazar doğrulama stratejilerini keşfedin.",
      descriptionEn:
        "Designed for founders and tech entrepreneurs bridging Brisbane's innovation precincts with Istanbul and Ankara technoparks. Covers entity setup, IP protection, and angel/grant pathways.",
      descriptionTr:
        "Brisbane inovasyon merkezleri ile İstanbul/Ankara teknoparkları arasında köprü kurmak isteyen girişimciler için şirketleşme, fikri mülkiyet ve hibe yolları.",
      speakerName: "Aykut Kalmaz",
      speakerRole: "QTCCI Founding Member · Cyber & Cloud Director",
      location: "Online Interactive Webinar",
      isOnline: true,
      startsAt: new Date("2027-04-08T18:00:00+10:00"),
      endsAt: new Date("2027-04-08T19:30:00+10:00"),
      capacity: 120,
      membersOnly: false,
      priceAud: 0,
      imageUrl: "/images/seminars/seminar-4.jpg",
    },
    {
      slug: "strategic-marketing-australian-market-2027",
      titleEn: "Strategic Marketing: Positioning Turkish & QLD Brands for Growth",
      titleTr: "Stratejik Pazarlama: Avustralya ve Türkiye Pazarlarında Konumlandırma",
      category: "Strategic Marketing",
      summaryEn:
        "Learn how to localize value propositions, win B2B buyers, and build high-trust digital authority in Queensland's competitive industries.",
      summaryTr:
        "Queensland'in rekabetçi sektörlerinde değer önerisini yerelleştirme, B2B alıcı kazanma ve dijital otorite oluşturma stratejileri.",
      descriptionEn:
        "A hands-on masterclass covering market segmentation, distributor pitch decks, and omnichannel B2B demand generation tailored for bilateral trade.",
      descriptionTr:
        "İkili ticaret için pazar segmentasyonu, distribütör sunumları ve çok kanallı B2B talep yaratma üzerine uygulamalı atölye.",
      speakerName: "QTCCI Marketing & Trade Advisory Panel",
      speakerRole: "Bilateral Brand & Market Entry Specialists",
      location: "Brisbane CBD & Livestream",
      isOnline: false,
      startsAt: new Date("2027-05-06T17:30:00+10:00"),
      endsAt: new Date("2027-05-06T19:30:00+10:00"),
      capacity: 50,
      membersOnly: true,
      priceAud: 0,
      imageUrl: "/images/seminars/seminar-5.jpg",
    },
    {
      slug: "customer-experience-excellence-2027",
      titleEn: "Customer Experience: Cross-Cultural Trust & Retention Mastery",
      titleTr: "Müşteri Deneyimi: Kültürlerarası Güven ve Sadakat Yönetimi",
      category: "Customer Experience",
      summaryEn:
        "Elevate client retention across Australian and Turkish business cultures through service design, SLA benchmarks, and relationship management.",
      summaryTr:
        "Avustralya ve Türkiye iş kültürleri arasında hizmet tasarımı, SLA standartları ve ilişki yönetimi ile müşteri sadakatini artırın.",
      descriptionEn:
        "Discover why high-performing trade partners retain long-term contracts in Queensland by aligning communication norms, post-sale support, and customer journey touchpoints.",
      descriptionTr:
        "Queensland'de uzun vadeli ticari ortaklıkların arkasındaki iletişim standartları ve satış sonrası müşteri deneyimi pratikleri.",
      speakerName: "QTCCI Business Leadership Panel",
      speakerRole: "Customer Experience & Service Leadership",
      location: "Online Interactive Webinar",
      isOnline: true,
      startsAt: new Date("2027-06-03T18:00:00+10:00"),
      endsAt: new Date("2027-06-03T19:30:00+10:00"),
      capacity: 100,
      membersOnly: true,
      priceAud: 0,
      imageUrl: "/images/seminars/seminar-3.jpg",
    },
    {
      slug: "project-management-brisbane-2032-olympics-2027",
      titleEn: "Project Management & Brisbane 2032 Infrastructure Supply Chains",
      titleTr: "Proje Yönetimi ve Brisbane 2032 Altyapı Tedarik Zinciri Fırsatları",
      category: "Project Management",
      summaryEn:
        "How Queensland and Turkish engineering, construction, and automation firms can partner on major infrastructure tenders ahead of Brisbane 2032.",
      summaryTr:
        "Brisbane 2032 öncesi büyük altyapı ihalelerinde Queensland ve Türk mühendislik, inşaat ve otomasyon firmalarının iş birliği modelleri.",
      descriptionEn:
        "Covers EPC project controls, procurement pre-qualification in Queensland, and joint-venture governance for international contractors and suppliers.",
      descriptionTr:
        "EPC proje kontrol süreçleri, Queensland ihale ön yeterlilik şartları ve uluslararası ortak girişim yönetişimi.",
      speakerName: "Sam Serdar Yilmaz & Sadullah Karatas",
      speakerRole: "QTCCI Board Members · Project Controls & Automation",
      location: "Brisbane City Hall Executive Room",
      isOnline: false,
      startsAt: new Date("2027-07-15T17:30:00+10:00"),
      endsAt: new Date("2027-07-15T20:00:00+10:00"),
      capacity: 75,
      membersOnly: false,
      priceAud: 0,
      imageUrl: "/images/seminars/seminar-6.jpg",
    },
  ];

  for (const s of seminarsData) {
    await prisma.seminar.upsert({
      where: { slug: s.slug },
      update: {
        speakerName: s.speakerName,
        speakerRole: s.speakerRole,
      },
      create: s,
    });
  }

  // 3. Trade & Partnership Board (only seed if empty)
  const existingTrades = await prisma.tradeOpportunity.count();
  if (existingTrades === 0) {
    await prisma.tradeOpportunity.createMany({
      data: [
        {
          authorId: memberByEmail.get("info@aegeanstone.example.com")!.id,
          title: "Direct Supply of Denizli Travertine & Afyon Marble Slabs for QLD Developers",
          type: "IMPORT_FROM_TR",
          sector: "Construction & Building Materials",
          corridor: "Türkiye → Queensland",
          summary:
            "Seeking Brisbane & Gold Coast commercial builders, tilers, and architectural stone distributors for container-load natural stone supply.",
          details:
            "Factory-direct pricing FOB Izmir or CIF Port of Brisbane. Custom cut-to-size pavers, pool coping, and honed interior slabs available with full QA documentation.",
          contactEmail: "info@aegeanstone.example.com",
          status: "OPEN",
        },
        {
          authorId: admin.id,
          title: "Queensland Smart Livestock & Precision AgriTech Export Partners",
          type: "EXPORT_TO_TR",
          sector: "AgriTech & Agriculture",
          corridor: "Queensland → Türkiye",
          summary:
            "Looking for Turkish agricultural integrators and regional distributors interested in Australian automated livestock welfare & monitoring tech.",
          details:
            "Proven Queensland field deployments reducing labour overhead and improving herd health metrics. Technical training and joint pilot support provided.",
          contactEmail: "president@qtcci.org.au",
          status: "OPEN",
        },
        {
          authorId: memberByEmail.get("sadullah@qtcci.org.au")!.id,
          title: "Joint Venture: Industrial Packaging & CNC Automation Integration in SEQ",
          type: "JOINT_VENTURE",
          sector: "Manufacturing & Robotics",
          corridor: "QLD ⇄ Türkiye",
          summary:
            "Partnering with Turkish industrial machinery OEMs seeking local Queensland commissioning, maintenance, and compliance engineering.",
          details:
            "We provide Australian Standards (AS/NZS 4024) safety compliance, on-site robotic integration, and ongoing preventative maintenance across South East Queensland.",
          contactEmail: "sadullah@qtcci.org.au",
          status: "OPEN",
        },
        {
          authorId: demoMember.id,
          title: "Cross-Border Cyber Security & ISO27001 Readiness for Export Firms",
          type: "SERVICE_OFFER",
          sector: "Technology & Cyber Security",
          corridor: "QLD ⇄ Türkiye",
          summary:
            "Specialised cloud security audits and Essential Eight compliance advisory for Turkish SaaS firms entering Australian enterprise supply chains.",
          details:
            "Fixed-scope 4-week security posture review, vendor questionnaire readiness, and data residency guidance for Australian corporate procurement.",
          contactEmail: "aykut@qtcci.org.au",
          status: "OPEN",
        },
        {
          authorId: memberByEmail.get("hasan@qtcci.org.au")!.id,
          title: "Co-Investment & Trade Finance Advisory for Bilateral Clean Energy Projects",
          type: "INVESTMENT",
          sector: "Finance & Clean Energy",
          corridor: "QLD ⇄ Türkiye",
          summary:
            "Connecting institutional and family-office investors interested in Queensland renewable energy and Turkish industrial supply partnerships.",
          details:
            "Full financial modelling, bilateral tax treaty structuring, and introduction to legal & regulatory stakeholders in both jurisdictions.",
          contactEmail: "hasan@qtcci.org.au",
          status: "OPEN",
        },
      ],
    });
  }

  // 4. Newsroom Articles (bilingual, zero Lorem Ipsum)
  const articles = [
    {
      slug: "qtcci-launches-digital-member-portal-and-trade-board",
      titleEn: "QTCCI Launches New Digital Member Portal, Live Trade Board & Directory",
      titleTr: "QTCCI Yeni Dijital Üye Portalı, Ticaret Panosu ve Üye Rehberini Başlattı",
      excerptEn:
        "Members can now apply online, access a verified digital QR membership card, RSVP to seminars with calendar sync, and post bilateral trade opportunities.",
      excerptTr:
        "Üyeler artık çevrimiçi başvurabilir, QR kodlu dijital üyelik kartına erişebilir, seminerlere tek tıkla kayıt olabilir ve ticaret fırsatları yayınlayabilir.",
      contentEn:
        "The Queensland Turkish Chamber of Commerce & Industry (QTCCI) has unveiled its upgraded digital platform designed to accelerate trade, commerce, and professional connections between Queensland and Türkiye.\n\nKey additions include an authenticated Member Portal with scannable digital membership cards, a searchable public directory of verified businesses, live Brisbane–Istanbul time & AUD/TRY currency intelligence, and a member-driven Trade & Partnership Board.\n\nCorporate, Individual, and Student applicants can now complete membership applications directly online alongside downloadable PDF forms.",
      contentTr:
        "Queensland Türk Ticaret ve Sanayi Odası (QTCCI), Queensland ile Türkiye arasındaki ticaret, yatırım ve profesyonel iş birliklerini hızlandırmak amacıyla yenilenen dijital platformunu duyurdu.\n\nYeni platformda doğrulanmış işletmeler için aranabilir Üye Rehberi, QR kodlu Dijital Üye Kartı sunan Üye Portalı, anlık Brisbane–İstanbul saat ve AUD/TRY kur paneli ile Üye Ticaret ve Ortaklık Panosu yer alıyor.\n\nKurumsal, Bireysel ve Öğrenci üyelik başvuruları artık indirilebilir PDF formların yanı sıra doğrudan çevrimiçi olarak da yapılabiliyor.",
      category: "Chamber Announcement",
      imageUrl: "/images/hero/brisbane-skyline.webp",
      publishedAt: new Date("2026-12-01T09:00:00Z"),
      featured: true,
    },
    {
      slug: "queensland-turkiye-corridor-2032-infrastructure-outlook",
      titleEn: "Brisbane 2032 & Anatolian Engineering: Where Bilateral Supply Chains Meet",
      titleTr: "Brisbane 2032 ve Anadolu Mühendisliği: İkili Tedarik Zinciri Fırsatları",
      excerptEn:
        "As Queensland scales major transport, stadium, and clean-energy infrastructure, Turkish construction materials and industrial OEMs are uniquely positioned to partner.",
      excerptTr:
        "Queensland büyük ulaşım ve temiz enerji projelerini hızlandırırken, Türk yapı malzemeleri ve sanayi üreticileri güçlü ortaklık fırsatları sunuyor.",
      contentEn:
        "With South East Queensland preparing for an unprecedented decade of infrastructure delivery toward 2032, local project directors are actively diversifying resilient supplier networks.\n\nTürkiye's globally competitive natural stone, structural steel fabrication, industrial automation, and modular building sectors align strongly with Queensland's demand. Through QTCCI's Market Entry and Distributors/Partnerships services, firms on both sides can de-risk pre-qualification and establish compliant local joint ventures.",
      contentTr:
        "Güneydoğu Queensland 2032 hedefleri doğrultusunda büyük bir altyapı yatırım dönemine girerken, yerel proje yöneticileri güvenilir tedarik zincirlerini çeşitlendiriyor.\n\nTürkiye'nin doğal taş, çelik konstrüksiyon, endüstriyel otomasyon ve yapı malzemeleri alanındaki küresel rekabet gücü, Queensland'deki taleple doğrudan örtüşüyor. QTCCI'nin Pazar Girişi ve Ortaklık danışmanlığı ile firmalar yerel ortak girişimleri güvenle kurabiliyor.",
      category: "Trade Intelligence",
      imageUrl: "/images/hero/istanbul-skyline.jpg",
      publishedAt: new Date("2026-11-18T09:00:00Z"),
      featured: true,
    },
    {
      slug: "australian-biosecurity-guide-for-turkish-food-exporters",
      titleEn: "Key Biosecurity & Labelling Steps for Specialty Food Imports from Türkiye",
      titleTr: "Türkiye'den Gıda İthalatında Avustralya Biyogüvenlik ve Etiketleme Rehberi",
      excerptEn:
        "A concise checklist covering BICON import permits, Country of Origin Labelling (CoOL), and freight documentation before shipping to Brisbane.",
      excerptTr:
        "Brisbane limanına sevkiyat öncesinde BICON ithalat izinleri, menşe ülke etiketlemesi ve gümrük belgeleri için temel kontrol listesi.",
      contentEn:
        "Turkish olive oil, dried fruits, confectionery, and specialty gourmet products continue to see rising demand across Queensland hospitality and retail.\n\nBefore dispatching commercial containers, importers should verify HS tariff classifications via the Department of Agriculture, Fisheries and Forestry (DAFF) BICON database, confirm Australian standard nutrition panels, and engage customs brokers experienced with Mediterranean consignments.",
      contentTr:
        "Türk zeytinyağı, kuru meyve, şekerleme ve gurme gıda ürünlerine Queensland perakende ve gastronomi sektöründe artan bir talep bulunuyor.\n\nTicari sevkiyat öncesinde ithalatçıların DAFF BICON sistemi üzerinden izin koşullarını doğrulaması, Avustralya besin değeri etiketleme kurallarına uyum sağlaması ve gümrük müşavirliği desteği alması kritik önem taşıyor.",
      category: "Export / Import",
      imageUrl: "/images/pillars/inform.jpg",
      publishedAt: new Date("2026-10-25T09:00:00Z"),
      featured: false,
    },
    {
      slug: "agritech-and-vocational-education-delegation-recap",
      titleEn: "Strengthening AgriTech & Vocational Education Ties Across QLD and Türkiye",
      titleTr: "Queensland ve Türkiye Arasında Tarım Teknolojileri ve Mesleki Eğitim İş Birliği",
      excerptEn:
        "QTCCI board members highlight emerging collaboration in precision agriculture, robotics training, and university-industry exchange.",
      excerptTr:
        "QTCCI yönetim kurulu üyeleri hassas tarım, robotik eğitimi ve üniversite-sanayi iş birliğindeki yeni fırsatları değerlendirdi.",
      contentEn:
        "Board leaders from QTCCI recently convened industry stakeholders across Brisbane to map practical collaboration in agricultural automation, mechatronics training, and ELICOS pathways.\n\nBy pairing Queensland's world-leading agricultural R&D with Türkiye's agile manufacturing base, member companies can co-develop export-ready technologies for broader Asia-Pacific and EMEA markets.",
      contentTr:
        "QTCCI yönetim kurulu üyeleri, Brisbane'de tarımsal otomasyon, mekatronik eğitimi ve uluslararası eğitim programları alanlarında pratik iş birliği modellerini ele aldı.\n\nQueensland'in tarımsal Ar-Ge gücü ile Türkiye'nin esnek üretim kapasitesini bir araya getiren üye firmalar, Asya-Pasifik ve EMEA pazarları için ortak çözümler geliştirebiliyor.",
      category: "Community & Board",
      imageUrl: "/images/pillars/connect.jpg",
      publishedAt: new Date("2026-10-04T09:00:00Z"),
      featured: false,
    },
  ];

  for (const art of articles) {
    await prisma.newsArticle.upsert({
      where: { slug: art.slug },
      update: {},
      create: art,
    });
  }

  // 5. Sample Pending Applications & Inquiries for Admin Console (non-production or explicit SEED_DEMO_DATA=true)
  const shouldSeedDemoForms =
    process.env.SEED_DEMO_DATA === "true" || !isProd;

  const existingApps = await prisma.membershipApplication.count();
  if (shouldSeedDemoForms && existingApps === 0) {
    await prisma.membershipApplication.createMany({
      data: [
        {
          tier: "CORPORATE",
          salutation: "Ms",
          fullName: "Selin Kaya",
          birthDate: "1988-05-14",
          email: "selin@anatoliafoods.example.com",
          mobilePhone: "+61 412 889 320",
          workPhone: "+61 7 3100 4420",
          address: "42 Eagle Street, Brisbane QLD 4000",
          companyName: "Anatolia Gourmet Imports Pty Ltd",
          position: "Managing Director",
          industry: "Food & Beverage Import",
          activitiesJson: JSON.stringify([
            "Networking events",
            "Business seminars and trainings",
            "Business and Joint Venture opportunities",
          ]),
          constitutionConsent: true,
          status: "PENDING",
        },
        {
          tier: "STUDENT",
          salutation: "Mr",
          fullName: "Emre Yildiz",
          birthDate: "2002-09-21",
          email: "emre.yildiz@uq.example.edu.au",
          mobilePhone: "+61 433 210 988",
          address: "St Lucia QLD 4067",
          educationalInstitution: "The University of Queensland",
          educationalProgram: "Bachelor of Commerce (International Business)",
          activitiesJson: JSON.stringify([
            "Networking events",
            "Business seminars and trainings",
          ]),
          constitutionConsent: true,
          status: "PENDING",
        },
      ],
    });
  }

  const existingInquiries = await prisma.inquiry.count();
  if (shouldSeedDemoForms && existingInquiries === 0) {
    await prisma.inquiry.createMany({
      data: [
        {
          source: "SEMINAR",
          fullName: "Mehmet Ozkan",
          email: "mehmet@ozkanengineering.example.com",
          phone: "+61 411 778 230",
          subject: "Exports / Imports",
          message:
            "Interested in the upcoming 2027 Exports/Imports seminar and corporate group registration for 3 team members.",
          status: "NEW",
        },
        {
          source: "CONTACT",
          fullName: "Claire Henderson",
          email: "claire@qldtrade.example.com.au",
          subject: "Bilateral Trade Delegation Partnership",
          message:
            "We would like to discuss co-hosting a Queensland–Türkiye AgriTech briefing in Q2 2027.",
          status: "IN_REVIEW",
        },
      ],
    });
  }

  // Section Access Policies (idempotent; update: {} preserves Admin toggles across deploys)
  const accessPolicySeeds = [
    {
      key: "directory",
      labelEn: "Member Directory",
      labelTr: "Üye Rehberi",
      descriptionEn:
        "Verified Queensland & Turkish business profiles, industries, and links.",
      descriptionTr:
        "Doğrulanmış Queensland ve Türk işletme profilleri, sektörler ve bağlantılar.",
      routePath: "/directory",
      accessMode: "PUBLIC",
    },
    {
      key: "trade-board",
      labelEn: "Trade & Partnership Board",
      labelTr: "Ticaret ve Ortaklık Panosu",
      descriptionEn:
        "Bilateral export, import, joint venture, and B2B procurement listings.",
      descriptionTr:
        "İkili ihracat, ithalat, ortak girişim ve B2B tedarik ilanları.",
      routePath: "/trade-board",
      accessMode: "TEASER",
    },
    {
      key: "trade-hub",
      labelEn: "QLD ↔ Türkiye Trade Hub",
      labelTr: "QLD ↔ Türkiye Ticaret Merkezi",
      descriptionEn:
        "Brisbane 2032 procurement roadmap, import/export compliance checklists & QLD grants tracker.",
      descriptionTr:
        "Brisbane 2032 ihale yol haritası, ithalat/ihracat kontrol listeleri ve QLD hibe takipçisi.",
      routePath: "/trade-hub",
      accessMode: "PUBLIC",
    },
    {
      key: "seminars",
      labelEn: "Seminars & Events",
      labelTr: "Seminerler ve Etkinlikler",
      descriptionEn:
        "Executive trainings, bilingual briefings, seat availability, and online RSVP.",
      descriptionTr:
        "Yönetici eğitimleri, çift dilli brifingler, kontenjan durumu ve çevrimiçi kayıt.",
      routePath: "/seminars",
      accessMode: "PUBLIC",
    },
    {
      key: "news",
      labelEn: "News & Trade Dispatch",
      labelTr: "Haberler ve Ticaret Bülteni",
      descriptionEn:
        "Chamber announcements, delegation recaps, and bilateral policy updates.",
      descriptionTr:
        "Oda duyuruları, heyet özetleri ve ikili ticaret politikası güncellemeleri.",
      routePath: "/news",
      accessMode: "PUBLIC",
    },
    {
      key: "vault",
      labelEn: "Members-Only Vault",
      labelTr: "Üyelere Özel Kasa",
      descriptionEn:
        "Seminar slides & recordings, vetted advisor panel, M2M perks & Chamber visa/support desk.",
      descriptionTr:
        "Seminer sunumları ve kayıtları, onaylı danışman paneli, üye avantajları ve Oda destek masası.",
      routePath: "/portal?tab=vault",
      accessMode: "MEMBERS_ONLY",
    },
  ];

  for (const policy of accessPolicySeeds) {
    await prisma.sectionAccessPolicy.upsert({
      where: { key: policy.key },
      update: {},
      create: policy,
    });
  }

  // Vault Resources (6 bilingual seminar slides, recordings, briefs & templates)
  const vaultResourceSeeds = [
    {
      slug: "brisbane-2032-giica-tender-briefing-deck",
      titleEn: "Brisbane 2032 GIICA Infrastructure & Tier-1 Vendor Briefing Deck",
      titleTr: "Brisbane 2032 GIICA Altyapı ve Tier-1 Tedarikçi Brifing Sunumu",
      category: "SEMINAR_SLIDES",
      seminarTrack: "Project Management",
      speakerName: "QTCCI Infrastructure Working Group",
      durationLabel: "42 Slides · PDF Brief",
      summaryEn:
        "Executive slide deck covering GIICA venue delivery timelines, QTenders registration, ICN Gateway work packages, and Queensland Local Content weighting for Turkish engineering JV partners.",
      summaryTr:
        "GIICA tesis teslim takvimleri, QTenders kaydı, ICN Gateway iş paketleri ve Türk mühendislik ortak girişimleri için Queensland Yerli Katkı puanlamasını kapsayan yönetici sunumu.",
      keyTakeawaysEn:
        "Register on ICN Gateway with QLD Capability Statement before Tier-1 EOI windows close.\nJoint ventures with QBCC-licensed local contractors earn up to 25% local benefits weighting.\nPrioritise precast steel, acoustic engineering, modular hospitality fit-outs, and MEP packages.",
      keyTakeawaysTr:
        "Tier-1 ön yeterlilik pencereleri kapanmadan önce QLD Yeterlilik Beyanı ile ICN Gateway'e kaydolun.\nQBCC lisanslı yerel yüklenicilerle kurulan ortak girişimler %25'e kadar yerel katkı puanı avantajı sağlar.\nPrefabrik çelik, akustik mühendislik, modüler konaklama donanımı ve MEP paketlerine odaklanın.",
      featured: true,
    },
    {
      slug: "daff-bicon-turkish-food-import-recording",
      titleEn: "DAFF BICON Walkthrough: Importing Turkish Food & Agri Products to QLD",
      titleTr: "DAFF BICON Uygulamalı Rehber: Türkiye'den QLD'ye Gıda ve Tarım İthalatı",
      category: "VIDEO_RECORDING",
      seminarTrack: "Exports / Imports",
      speakerName: "Alev Demir & Brisbane Customs Desk",
      durationLabel: "48 min · HD Recording",
      summaryEn:
        "Step-by-step live walkthrough of Australia's BICON biosecurity permit lookup, FSANZ nutrition panel formatting, phytosanitary certificates from Türkiye, and Port of Brisbane clearance timelines.",
      summaryTr:
        "Avustralya BICON biyogüvenlik izin sorgulaması, FSANZ besin etiketi düzenlemesi, Türkiye bitki sağlığı sertifikaları ve Brisbane Limanı gümrükleme süreçlerinin adım adım video kaydı.",
      keyTakeawaysEn:
        "Verify HS tariff code and BICON import permit requirement 6 weeks prior to container stuffing in Mersin or Izmir.\nEnsure importer details, country of origin bar, and allergen bolding meet FSANZ Standard 1.2.1 before printing labels.\nBook FCL fumigation or heat-treatment certificates through DAFF-recognised Turkish providers.",
      keyTakeawaysTr:
        "Mersin veya İzmir'de konteyner yüklemesinden 6 hafta önce GTİP kodunu ve BICON ithalat izni şartını doğrulayın.\nEtiket baskısı öncesi ithalatçı bilgisi, menşe şeridi ve kalın alerjen uyarısının FSANZ Standart 1.2.1'e uyduğundan emin olun.\nDAFF onaylı Türk firmalarından FCL fümigasyon veya ısıl işlem sertifikalarını önceden alın.",
      featured: true,
    },
    {
      slug: "australia-turkiye-dta-pty-ltd-structuring-deck",
      titleEn: "Australia–Türkiye Double Taxation Agreement & Pty Ltd Structuring",
      titleTr: "Avustralya–Türkiye Çifte Vergilendirmeyi Önleme Anlaşması ve Pty Ltd Kurulumu",
      category: "SEMINAR_SLIDES",
      seminarTrack: "Taxation / Legislation",
      speakerName: "Cem Ercan & Bilateral Tax Panel",
      durationLabel: "36 Slides · Legal & Tax Deck",
      summaryEn:
        "Practical comparative deck on Australian Pty Ltd subsidiary setup vs. local distributor agreements, withholding tax ceilings under the Australia–Türkiye DTA, and Director ID / ASIC compliance.",
      summaryTr:
        "Avustralya'da Pty Ltd iştirak kurulumu ile yerel distribütörlük sözleşmelerinin karşılaştırması, Avustralya–Türkiye ÇVÖA stopaj tavanları ve Director ID / ASIC uyumu üzerine pratik sunum.",
      keyTakeawaysEn:
        "At least one director of an Australian Pty Ltd must ordinarily reside in Australia; all directors require a Director ID before appointment.\nDouble Taxation Agreement caps dividend, interest, and royalty withholding rates when residency certificates are lodged.\nDistinguish GST-registered importer obligations from cross-border service billing.",
      keyTakeawaysTr:
        "Avustralya Pty Ltd şirketinin en az bir direktörü Avustralya'da yerleşik olmalıdır; atama öncesi tüm direktörler Director ID almalıdır.\nMukimlik belgesi sunulduğunda ÇVÖA temettü, faiz ve gayri maddi hak bedeli stopaj oranlarını sınırlar.\nGST kayıtlı ithalatçı yükümlülüklerini sınır ötesi hizmet faturalamasından net biçimde ayırın.",
      featured: false,
    },
    {
      slug: "qld-tiq-export-grants-playbook-2026-2027",
      titleEn: "2026–2027 Queensland & TIQ Export Grants Application Playbook",
      titleTr: "2026–2027 Queensland ve TIQ İhracat Hibeleri Başvuru Rehberi",
      category: "MARKET_BRIEF",
      seminarTrack: "Start-ups",
      speakerName: "QTCCI Trade & Grants Desk",
      durationLabel: "22 Pages · Action Playbook",
      summaryEn:
        "Consolidated briefing comparing TIQ Go Global Export Program, Federal EMDG Tier 1–3 rounds, Business Basics QLD, and Brisbane City Council growth vouchers with winning budget templates.",
      summaryTr:
        "TIQ Go Global İhracat Programı, Federal EMDG Kademe 1–3 turları, Business Basics QLD ve Brisbane Belediyesi büyüme çeklerini örnek bütçe şablonlarıyla karşılaştıran brifing.",
      keyTakeawaysEn:
        "Prepare clean ABN activity statements and matched-funding bank evidence ahead of TIQ round openings.\nKeep written quotes from two independent suppliers on file before submitting QLD SME grant milestones.\nPair EMDG marketing milestones with QTCCI delegation missions to Türkiye to maximise reimbursable outreach.",
      keyTakeawaysTr:
        "TIQ başvuru pencereleri açılmadan önce güncel ABN faaliyet belgelerini ve eş finansman banka kanıtlarını hazırlayın.\nQLD KOBİ hibe başvurusu öncesi iki bağımsız tedarikçiden yazılı teklif alın.\nGeri ödemeli pazarlama giderlerini artırmak için EMDG adımlarını QTCCI Türkiye ticaret heyetleriyle eşleştirin.",
      featured: true,
    },
    {
      slug: "iso27001-enterprise-cyber-readiness-recording",
      titleEn: "Winning Australian Tier-1 Contracts: ISO27001 & Essential Eight Briefing",
      titleTr: "Avustralya Kurumsal İhalelerini Kazanma: ISO27001 ve Essential Eight Kaydı",
      category: "VIDEO_RECORDING",
      seminarTrack: "Strategic Marketing",
      speakerName: "Aykut Kalmaz · Anatolia Cloud & Cyber Advisory",
      durationLabel: "39 min · Technical Briefing",
      summaryEn:
        "How Turkish SaaS, fintech, and engineering vendors pass Queensland Government and Tier-1 contractor vendor security questionnaires using ASD Essential Eight and ISO27001 controls.",
      summaryTr:
        "Türk SaaS, fintek ve mühendislik firmalarının ASD Essential Eight ve ISO27001 kontrolleri ile Queensland Hükümeti ve Tier-1 yüklenici güvenlik denetimlerini nasıl geçeceğini anlatan brifing.",
      keyTakeawaysEn:
        "Map Turkish data privacy (KVKK) controls cleanly to Australian Privacy Principles (APPs) for client onboarding.\nImplementing Essential Eight Maturity Level 2 removes 80% of Tier-1 IT procurement friction.\nHost telemetry and primary Australian backups in Sydney or Melbourne cloud regions when bidding QLD projects.",
      keyTakeawaysTr:
        "Müşteri kabul süreçlerinde KVKK kontrollerini Avustralya Gizlilik İlkeleri (APPs) ile eşleştirin.\nEssential Eight Olgunluk Düzeyi 2 uygulaması Tier-1 BT tedarik engellerinin %80'ini ortadan kaldırır.\nQLD projelerine teklif verirken birincil Avustralya yedeklerini Sydney veya Melbourne bölgelerinde barındırın.",
      featured: false,
    },
    {
      slug: "qld-turkiye-jv-term-sheet-checklist",
      titleEn: "QLD ↔ Türkiye Joint Venture & Distribution Term Sheet Checklist",
      titleTr: "QLD ↔ Türkiye Ortak Girişim ve Distribütörlük Ön Protokol Kontrol Listesi",
      category: "TEMPLATE",
      seminarTrack: "Customer Experience",
      speakerName: "QTCCI Commercial Panel",
      durationLabel: "Template & Clause Guide",
      summaryEn:
        "Pre-lawyer commercial checklist covering exclusivity territories, AUD/TRY FX adjustment bands, Incoterms 2020 risk transfer, product liability insurance, and dispute jurisdiction.",
      summaryTr:
        "Münhasırlık bölgeleri, AUD/TRY kur uyarlama bantları, Incoterms 2020 risk devri, ürün sorumluluk sigortası ve uyuşmazlık yetki alanını kapsayan sözleşme öncesi kontrol listesi.",
      keyTakeawaysEn:
        "Specify Incoterms 2020 (CIF Brisbane vs. FOB Izmir/Mersin) and marine cargo insurance responsibility explicitly.\nInclude AUD settlement mechanics and semi-annual price review triggers for long-lead supply agreements.\nConfirm Queensland governing law or neutral institutional arbitration before signing multi-year exclusivity.",
      keyTakeawaysTr:
        "Incoterms 2020 teslim şeklini (CIF Brisbane / FOB İzmir-Mersin) ve deniz nakliyat sigortası sorumluluğunu açıkça yazın.\nUzun vadeli tedarik sözleşmelerinde AUD ödeme esasını ve altı aylık fiyat gözden geçirme mekanizmasını belirleyin.\nÇok yıllık münhasırlık imzalamadan önce Queensland hukuku veya tarafsız kurumsal tahkimi netleştirin.",
      featured: false,
    },
  ];

  for (const resource of vaultResourceSeeds) {
    await prisma.vaultResource.upsert({
      where: { slug: resource.slug },
      update: {},
      create: resource,
    });
  }

  // Vetted Advisor Panel (5 bilingual specialists across QLD ↔ Türkiye corridor)
  const advisorSeeds = [
    {
      slug: "cem-ercan-commercial-legal",
      fullName: "Cem Ercan",
      firmName: "Ercan Legal & Vocational Partners",
      specialty: "LEGAL_MIGRATION",
      languages: "English, Turkish",
      city: "Brisbane QLD",
      bioEn:
        "Principal Solicitor advising bilateral enterprises on Pty Ltd incorporation, commercial distribution agreements, Brisbane 2032 JV structuring, and skilled/business visa pathways.",
      bioTr:
        "Pty Ltd şirket kurulumu, ticari distribütörlük sözleşmeleri, Brisbane 2032 ortak girişim yapılanmaları ve iş/nitelikli vize yolları konularında danışmanlık veren kıdemli hukukçu.",
      memberBenefitEn:
        "Complimentary 30-minute initial bilateral scoping call + 15% preferential member fee on standard Pty Ltd incorporation.",
      memberBenefitTr:
        "Ücretsiz 30 dakikalık ilk kapsam görüşmesi + standart Pty Ltd kuruluşunda üyelere özel %15 indirim.",
      contactEmail: "advisory-legal@qtcci.org.au",
      contactPhone: "+61 7 3100 8810",
      website: "https://qtcci.org.au",
    },
    {
      slug: "selin-aksoy-tax-dta",
      fullName: "Selin Aksoy CPA",
      firmName: "Bosphorus Tax & Cross-Border Accounting",
      specialty: "TAX_ACCOUNTING",
      languages: "English, Turkish",
      city: "Brisbane & Gold Coast",
      bioEn:
        "Registered Tax Agent & CPA specialising in Australia–Türkiye Double Taxation Agreement advisory, GST importer registration, R&D Tax Incentive claims, and subsidiary bookkeeping.",
      bioTr:
        "Avustralya–Türkiye ÇVÖA danışmanlığı, GST ithalatçı kaydı, Ar-Ge Vergi Teşviki başvuruları ve iştirak muhasebesinde uzman CPA ve kayıtlı vergi müşaviri.",
      memberBenefitEn:
        "Priority ABN / GST setup audit and fixed-fee quarterly BAS onboarding for QTCCI Active Members.",
      memberBenefitTr:
        "QTCCI Aktif Üyeleri için öncelikli ABN / GST kurulum kontrolü ve sabit ücretli üç aylık BAS başlangıç paketi.",
      contactEmail: "advisory-tax@qtcci.org.au",
      contactPhone: "+61 7 3100 8820",
      website: "https://qtcci.org.au",
    },
    {
      slug: "hakan-yilmaz-customs-freight",
      fullName: "Hakan Yilmaz",
      firmName: "Coral Sea Customs & Corridor Logistics",
      specialty: "CUSTOMS_FREIGHT",
      languages: "English, Turkish",
      city: "Port of Brisbane",
      bioEn:
        "Licensed Australian Customs Broker managing Izmir/Mersin–Brisbane sea & air freight lanes, DAFF BICON food clearances, BMSB seasonal compliance, and bonded warehousing.",
      bioTr:
        "İzmir/Mersin–Brisbane deniz ve hava kargo hatları, DAFF BICON gıda gümrüklemeleri, BMSB mevsimsel uyumu ve antrepo yönetimi konusunda lisanslı gümrük müşaviri.",
      memberBenefitEn:
        "Free tariff classification pre-check (up to 5 HS codes) + 10% brokerage discount on first trial container.",
      memberBenefitTr:
        "İlk 5 GTİP kodu için ücretsiz tarife ön kontrolü + ilk deneme konteynerinde %10 gümrük müşavirliği indirimi.",
      contactEmail: "advisory-customs@qtcci.org.au",
      contactPhone: "+61 7 3100 8830",
      website: "https://qtcci.org.au",
    },
    {
      slug: "aykut-kalmaz-cyber-iso",
      fullName: "Aykut Kalmaz",
      firmName: "Anatolia Cloud & Cyber Advisory",
      specialty: "TECH_CYBER",
      languages: "English, Turkish",
      city: "Brisbane QLD",
      bioEn:
        "Cloud architecture & security lead helping Queensland SMEs and Turkish tech firms meet ISO27001, ASD Essential Eight, and enterprise procurement security gates.",
      bioTr:
        "Queensland KOBİ'leri ve Türk teknoloji firmalarının ISO27001, ASD Essential Eight ve kurumsal ihale güvenlik denetimlerini geçmesine rehberlik eden bulut ve siber güvenlik lideri.",
      memberBenefitEn:
        "Complimentary 45-minute Essential Eight readiness diagnostic + preferential member day-rate.",
      memberBenefitTr:
        "Ücretsiz 45 dakikalık Essential Eight hazırlık değerlendirmesi + üyelere özel indirimli danışmanlık tarifesi.",
      contactEmail: "advisory-cyber@qtcci.org.au",
      contactPhone: "+61 400 123 456",
      website: "https://qtcci.org.au",
    },
    {
      slug: "claire-henderson-grants-tiq",
      fullName: "Claire Henderson",
      firmName: "Sunshine Export & Grants Strategy",
      specialty: "GRANT_ADVISORY",
      languages: "English",
      city: "Brisbane CBD",
      bioEn:
        "Former trade facilitation advisor assisting Queensland exporters and Turkish JV investors with TIQ Go Global grants, EMDG applications, and ICN Gateway capability statements.",
      bioTr:
        "Queensland ihracatçılarına ve Türk ortak girişim yatırımcılarına TIQ Go Global hibeleri, EMDG başvuruları ve ICN Gateway yeterlilik dosyaları konusunda destek veren kıdemli hibe danışmanı.",
      memberBenefitEn:
        "Free 1-page Grant & EMDG Eligibility Matrix review for Active Corporate & Individual Members.",
      memberBenefitTr:
        "Aktif Kurumsal ve Bireysel Üyeler için ücretsiz 1 sayfalık Hibe ve EMDG Uygunluk Matrisi incelemesi.",
      contactEmail: "advisory-grants@qtcci.org.au",
      contactPhone: "+61 7 3100 8850",
      website: "https://qtcci.org.au",
    },
  ];

  for (const advisor of advisorSeeds) {
    await prisma.vettedAdvisor.upsert({
      where: { slug: advisor.slug },
      update: {},
      create: advisor,
    });
  }

  // Member-to-Member Perks (6 redeemable offers with codes)
  const perkSeeds = [
    {
      slug: "ercan-legal-incorporation-perk",
      partnerName: "Ercan Legal & Vocational Partners",
      category: "LEGAL_TAX",
      titleEn: "15% Off Australian Pty Ltd Setup & Commercial Contract Review",
      titleTr: "Avustralya Pty Ltd Kurulumu ve Ticari Sözleşme İncelemesinde %15 İndirim",
      discountBadge: "15% OFF",
      descriptionEn:
        "Applies to initial company incorporation advisory, shareholder agreements, or supplier contract localization under Queensland law.",
      descriptionTr:
        "İlk şirket kuruluş danışmanlığı, ortaklık sözleşmeleri veya Queensland hukukuna göre tedarikçi sözleşmesi uyarlamalarında geçerlidir.",
      redemptionCode: "QTCCI-LEGAL15",
      redemptionUrl: "https://qtcci.org.au/contact",
      validUntil: "31 Dec 2027",
    },
    {
      slug: "anatolia-cyber-iso-audit",
      partnerName: "Anatolia Cloud & Cyber Advisory",
      category: "TECH_CLOUD",
      titleEn: "Complimentary Essential Eight & Vendor Security Gap Assessment",
      titleTr: "Ücretsiz Essential Eight ve Kurumsal Tedarikçi Güvenlik Açığı Analizi",
      discountBadge: "FREE AUDIT ($950 VALUE)",
      descriptionEn:
        "Receive a scored 1-hour technical review of your Microsoft 365 / cloud security posture before bidding on Brisbane 2032 or government tenders.",
      descriptionTr:
        "Brisbane 2032 veya kamu ihalelerine teklif vermeden önce Microsoft 365 ve bulut güvenlik duruşunuz için 1 saatlik puanlı teknik inceleme alın.",
      redemptionCode: "QTCCI-CYBER26",
      redemptionUrl: "https://qtcci.org.au/contact",
      validUntil: "31 Dec 2027",
    },
    {
      slug: "coral-sea-customs-clearance",
      partnerName: "Coral Sea Customs & Corridor Logistics",
      category: "TRAVEL_LOGISTICS",
      titleEn: "Free HS Tariff Pre-Check + 10% First Shipment Brokerage Discount",
      titleTr: "Ücretsiz GTİP Tarife Ön Kontrolü + İlk Sevkiyatta %10 Müşavirlik İndirimi",
      discountBadge: "10% OFF + FREE HS CHECK",
      descriptionEn:
        "Valid for commercial shipments moving between Turkish ports (Izmir, Mersin, Ambarli) and Brisbane Airport or Port of Brisbane.",
      descriptionTr:
        "Türkiye limanları (İzmir, Mersin, Ambarlı) ile Brisbane Limanı veya Havalimanı arasındaki ticari sevkiyatlarda geçerlidir.",
      redemptionCode: "QTCCI-FREIGHT10",
      redemptionUrl: "https://qtcci.org.au/trade-hub",
      validUntil: "31 Dec 2027",
    },
    {
      slug: "brisbane-cbd-executive-boardroom",
      partnerName: "QTCCI Secretariat & Partner Hub",
      category: "EVENTS_WORKSPACE",
      titleEn: "20% Member Rate on Brisbane CBD Meeting & Delegation Boardrooms",
      titleTr: "Brisbane CBD Toplantı ve Heyet Salonlarında %20 Üye İndirimi",
      discountBadge: "20% MEMBER RATE",
      descriptionEn:
        "Book bilingual-ready executive boardrooms in Brisbane CBD for visiting Turkish delegations, supplier tastings, or investor pitch sessions.",
      descriptionTr:
        "Ziyaretçi Türk heyetleri, tedarikçi tadım etkinlikleri veya yatırımcı sunumları için Brisbane CBD'de toplantı odaları ayırtın.",
      redemptionCode: "QTCCI-CBD20",
      redemptionUrl: "https://qtcci.org.au/contact",
      validUntil: "31 Dec 2027",
    },
    {
      slug: "naati-turkish-english-translation",
      partnerName: "Anatolia Certified Translations QLD",
      category: "TRANSLATION",
      titleEn: "15% Off NAATI-Certified Turkish ↔ English Corporate Documents",
      titleTr: "NAATI Onaylı Türkçe ↔ İngilizce Kurumsal Çevirilerde %15 İndirim",
      discountBadge: "15% OFF NAATI",
      descriptionEn:
        "Priority turnaround on trade registry extracts, powers of attorney, HACCP certificates, and tender dossiers.",
      descriptionTr:
        "Ticaret sicil gazetesi, vekaletname, HACCP sertifikası ve ihale dosyalarının NAATI onaylı çevirilerinde öncelikli teslim ve indirim.",
      redemptionCode: "QTCCI-NAATI15",
      redemptionUrl: "https://qtcci.org.au/contact",
      validUntil: "31 Dec 2027",
    },
    {
      slug: "qtcci-delegation-priority-pass",
      partnerName: "QTCCI Bilateral Trade Desk",
      category: "DELEGATIONS",
      titleEn: "Priority Seat Allocation on 2027 Queensland–Türkiye Trade Missions",
      titleTr: "2027 Queensland–Türkiye Ticaret Heyetlerinde Öncelikli Kontenjan",
      discountBadge: "VIP ALLOCATION",
      descriptionEn:
        "Guaranteed early-access registration and B2B matchmaking priority for DEİK / Istanbul / Ankara / Izmir chamber delegation visits.",
      descriptionTr:
        "DEİK, İstanbul, Ankara ve İzmir oda ziyaretlerinde garantili erken kayıt ve birebir B2B eşleştirme önceliği.",
      redemptionCode: "QTCCI-DELEGATE",
      redemptionUrl: "https://qtcci.org.au/portal?tab=vault",
      validUntil: "31 Dec 2027",
    },
  ];

  for (const perk of perkSeeds) {
    await prisma.memberPerk.upsert({
      where: { slug: perk.slug },
      update: {},
      create: perk,
    });
  }

  console.log("Seed complete!");
}

main()
  .catch((err) => {
    console.error("Seed error:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
