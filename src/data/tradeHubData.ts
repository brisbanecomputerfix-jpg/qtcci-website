export interface ProcurementPortal {
  name: string;
  operator: string;
  roleEn: string;
  roleTr: string;
  url: string;
  ctaEn: string;
  ctaTr: string;
}

export interface PathwayStep {
  step: string;
  titleEn: string;
  titleTr: string;
  descEn: string;
  descTr: string;
  actionEn: string;
  actionTr: string;
}

export interface SectorMatch {
  titleEn: string;
  titleTr: string;
  turkishStrengthEn: string;
  turkishStrengthTr: string;
  qldDemandEn: string;
  qldDemandTr: string;
}

export interface ChecklistItem {
  id: string;
  titleEn: string;
  titleTr: string;
  detailEn: string;
  detailTr: string;
}

export interface TradeChecklist {
  id: string;
  direction: "IMPORT_FROM_TR" | "EXPORT_TO_TR";
  categoryEn: string;
  categoryTr: string;
  subtitleEn: string;
  subtitleTr: string;
  agencyBadge: string;
  officialUrl: string;
  officialLabelEn: string;
  officialLabelTr: string;
  items: ChecklistItem[];
}

export interface GrantProgram {
  id: string;
  category: "EXPORT" | "GROWTH" | "INNOVATION" | "COUNCIL";
  titleEn: string;
  titleTr: string;
  provider: string;
  statusEn: string;
  statusTr: string;
  amountEn: string;
  amountTr: string;
  eligibilityEn: string;
  eligibilityTr: string;
  summaryEn: string;
  summaryTr: string;
  url: string;
}

export const BRISBANE_2032_PORTALS: ProcurementPortal[] = [
  {
    name: "Gateway by ICN — Brisbane 2032",
    operator: "Industry Capability Network (ICN) & Organising Committee",
    roleEn:
      "Primary Supplier Portal for Brisbane 2032 work packages and Expressions of Interest (EOIs). Prime contractors review ICN profiles when shortlisting subcontractors.",
    roleTr:
      "Brisbane 2032 iş paketleri ve Ön Yeterlilik/İlgi Beyanı (EOI) başvuruları için ana tedarikçi portalı. Ana yükleniciler alt yüklenici seçerken ICN profillerini inceler.",
    url: "https://gateway.icn.org.au/brisbane2032games",
    ctaEn: "Open Brisbane 2032 Portal",
    ctaTr: "Brisbane 2032 Portalını Aç",
  },
  {
    name: "GIICA Procurement",
    operator: "Games Independent Infrastructure and Coordination Authority",
    roleEn:
      "Delivers 17 new and upgraded Games venues plus Athletes Villages across Queensland. Publishes major venue delivery, design, and certifier tenders.",
    roleTr:
      "Queensland genelinde 17 yeni ve yenilenmiş Olimpiyat tesisi ile Sporcu Köyleri projelerini yürütür. Büyük tesis inşaat ve danışmanlık ihalelerini yayınlar.",
    url: "https://giica.au/procurement",
    ctaEn: "View GIICA Tenders",
    ctaTr: "GIICA İhalelerini Gör",
  },
  {
    name: "QTenders (Queensland Government)",
    operator: "QLD Department of Housing & Public Works / VendorPanel",
    roleEn:
      "Official Queensland Government tender noticeboard for roads, rail, public works, utilities, and council-linked infrastructure contracts.",
    roleTr:
      "Yol, raylı sistem, kamu altyapısı ve belediye ihaleleri için Queensland Eyalet Hükümeti'nin resmi ihale bildirim platformudur.",
    url: "https://qtenders.epw.qld.gov.au",
    ctaEn: "Explore QTenders",
    ctaTr: "QTenders'a Git",
  },
];

export const BRISBANE_2032_STEPS: PathwayStep[] = [
  {
    step: "01",
    titleEn: "Register on ICN Gateway & QTenders",
    titleTr: "ICN Gateway ve QTenders'a Kaydolun",
    descEn:
      "Create a complete company capability profile on Gateway by ICN (Brisbane 2032 project page) and set automated sector alerts on QTenders / VendorPanel.",
    descTr:
      "Gateway by ICN (Brisbane 2032 sayfası) üzerinde detaylı şirket profili oluşturun ve QTenders / VendorPanel üzerinden sektör bazlı otomatik ihale uyarıları kurun.",
    actionEn: "Required before submitting EOIs",
    actionTr: "EOI başvuruları öncesi zorunlu adım",
  },
  {
    step: "02",
    titleEn: "Build a QLD Joint Venture or Local Partner",
    titleTr: "Queensland'li Yerel Ortak veya JV Kurun",
    descEn:
      "Brisbane 2032 procurement places heavy weighting on Local Industry Participation and Australian SME involvement. Turkish firms succeed fastest by partnering with a licensed Queensland contractor or distributor.",
    descTr:
      "Brisbane 2032 ihalelerinde Yerel Sanayi Katılımı (Local Industry Participation) yüksek puan taşır. Türk firmaları en hızlı başarıyı lisanslı bir Queensland yüklenicisi veya distribütörü ile ortaklık kurarak elde eder.",
    actionEn: "Connect via QTCCI Directory & Trade Board",
    actionTr: "QTCCI Rehberi ve Ticaret Panosu ile eşleşin",
  },
  {
    step: "03",
    titleEn: "Align with Australian Standards & PQC",
    titleTr: "Avustralya Standartları ve PQC Uyumu",
    descEn:
      "Ensure compliance with the National Construction Code (NCC), AS/NZS structural & electrical standards, QBCC licensing (for QLD building work), ISO 9001/14001/45001, and QLD Prequalification (PQC).",
    descTr:
      "National Construction Code (NCC), AS/NZS yapı/elektrik standartları, QBCC lisansı, ISO 9001/14001/45001 ve Queensland Ön Yeterlilik (PQC) gerekliliklerini hazırlayın.",
    actionEn: "Critical for Tier-1 & Tier-2 tenders",
    actionTr: "Tier-1 ve Tier-2 alt yüklenicilik için kritik",
  },
  {
    step: "04",
    titleEn: "Document ESG, Sustainability & Circular Supply",
    titleTr: "ESG, Sürdürülebilirlik ve Döngüsel Ekonomi",
    descEn:
      "Brisbane 2032 enforces strict climate-positive and ethical-sourcing rules. Prepare verified Environmental Product Declarations (EPDs), Modern Slavery statements, and embodied-carbon metrics.",
    descTr:
      "Brisbane 2032 iklim-pozitif ve etik tedarik kuralları uygular. Çevresel Ürün Beyanları (EPD), Modern Kölelik beyanı ve karbon ayak izi verilerinizi hazır tutun.",
    actionEn: "Differentiator in tender scoring",
    actionTr: "İhale puanlamasında güçlü avantaj",
  },
];

export const BRISBANE_2032_SECTORS: SectorMatch[] = [
  {
    titleEn: "Natural Stone, Ceramics & Architectural Finishes",
    titleTr: "Doğal Taş, Seramik ve Mimari Kaplamalar",
    turkishStrengthEn: "Denizli travertine, Afyon marble, vitrified ceramics",
    turkishStrengthTr: "Denizli traverteni, Afyon mermeri, vitrifiye seramik",
    qldDemandEn: "Stadium concourses, Games Villages & hospitality precincts",
    qldDemandTr: "Stadyum alanları, Sporcu Köyleri ve konaklama projeleri",
  },
  {
    titleEn: "Structural Steel, Facades & Modular Construction",
    titleTr: "Yapısal Çelik, Cephe ve Modüler İnşaat",
    turkishStrengthEn: "High-capacity Turkish steel fabricators & curtain-wall OEMs",
    turkishStrengthTr: "Yüksek kapasiteli Türk çelik ve giydirme cephe üreticileri",
    qldDemandEn: "17 new/upgraded venues & SEQ transit interchanges",
    qldDemandTr: "17 yeni/yenilenmiş tesis ve Güneydoğu QLD ulaşım projeleri",
  },
  {
    titleEn: "Industrial Automation, Robotics & MEP Systems",
    titleTr: "Endüstriyel Otomasyon, Robotik ve MEP Sistemleri",
    turkishStrengthEn: "Smart HVAC, switchgear, cable trays & CNC robotics",
    turkishStrengthTr: "Akıllı iklimlendirme, şalt ekipmanları, kablo tavaları ve robotik",
    qldDemandEn: "Arena energy efficiency, modular plant rooms & logistics hubs",
    qldDemandTr: "Tesis enerji verimliliği, modüler mekanik odalar ve lojistik",
  },
  {
    titleEn: "Clean Energy, Solar & Grid Storage",
    titleTr: "Temiz Enerji, Güneş ve Enerji Depolama",
    turkishStrengthEn: "Transformers, solar mounting structures & battery enclosures",
    turkishStrengthTr: "Transformatörler, güneş konstrüksiyonları ve batarya kabinleri",
    qldDemandEn: "Climate-positive Games & Queensland renewable energy zones",
    qldDemandTr: "İklim-pozitif Olimpiyatlar ve QLD yenilenebilir enerji bölgeleri",
  },
  {
    titleEn: "Hospitality Fit-Out, Furniture & Textiles",
    titleTr: "Otelcilik Donanımı, Mobilya ve Tekstil",
    turkishStrengthEn: "Contract furniture, hotel linens, acoustic & commercial textiles",
    turkishStrengthTr: "Kontrat mobilya, otel tekstili ve akustik kaplamalar",
    qldDemandEn: "Athletes Villages, SEQ hotels & Brisbane Riverfront precincts",
    qldDemandTr: "Sporcu Köyleri, SEQ otelleri ve Brisbane nehir çevresi",
  },
  {
    titleEn: "Engineering Consultancy & Project Controls",
    titleTr: "Mühendislik Müşavirliği ve Proje Kontrol",
    turkishStrengthEn: "International mega-project EPC, BIM & MEP design talent",
    turkishStrengthTr: "Uluslararası mega proje EPC, BIM ve MEP tasarım deneyimi",
    qldDemandEn: "Addressing Queensland's acute civil & MEP engineering shortage",
    qldDemandTr: "Queensland'deki mühendislik ve proje kontrol kapasite açığı",
  },
];

export const TRADE_CHECKLISTS: TradeChecklist[] = [
  {
    id: "import-food",
    direction: "IMPORT_FROM_TR",
    categoryEn: "Food & Gourmet",
    categoryTr: "Gıda ve Gurme Ürünler",
    subtitleEn: "Olive oil, dried figs/apricots, spices, confectionery, beverages",
    subtitleTr: "Zeytinyağı, kuru meyve, baharat, şekerleme, içecekler",
    agencyBadge: "DAFF BICON + FSANZ + ABF",
    officialUrl: "https://bicon.agriculture.gov.au",
    officialLabelEn: "Check DAFF BICON Database",
    officialLabelTr: "DAFF BICON Sistemini Sorgula",
    items: [
      {
        id: "if-1",
        titleEn: "1. Search DAFF BICON before placing any supplier order",
        titleTr: "1. Sipariş vermeden önce DAFF BICON veritabanını kontrol edin",
        detailEn:
          "Look up the exact product & Türkiye origin on BICON to confirm whether it is permitted, needs heat/fumigation treatment, or requires an import permit.",
        detailTr:
          "Ürünün yasaklı olup olmadığını, ısıl işlem/fümigasyon veya ön izin gerektirip gerektirmediğini BICON üzerinden doğrulayın.",
      },
      {
        id: "if-2",
        titleEn: "2. Apply for a Biosecurity Import Permit (if required)",
        titleTr: "2. Gerekliyse Biyogüvenlik İthalat İzni (Permit) alın",
        detailEn:
          "Dairy-containing, composite, or seed/nut items often require an approved BICON permit BEFORE goods depart Türkiye.",
        detailTr:
          "Süt içeriği, kuruyemiş veya tohum barındıran ürünlerde mal Türkiye'den çıkmadan izin onaylanmış olmalıdır.",
      },
      {
        id: "if-3",
        titleEn: "3. Verify FSANZ Food Standards & Country of Origin Labelling",
        titleTr: "3. FSANZ Gıda Standartları ve Menşe Etiketlemesini doğrulayın",
        detailEn:
          "Labels must show English Nutrition Information Panel, allergen declarations (PEAL), importer Australian address, and 'Product of Türkiye' / CoOL rules.",
        detailTr:
          "İngilizce besin değeri tablosu, alerjen bildirimleri, Avustralyalı ithalatçı adresi ve menşe ülke etiketi zorunludur.",
      },
      {
        id: "if-4",
        titleEn: "4. Prepare Imported Food Inspection Scheme (IFIS) documents",
        titleTr: "4. İthal Gıda Denetim Planı (IFIS) belgelerini hazırlayın",
        detailEn:
          "Risk-categorised foods (e.g. sesame/tahini, spices, dried fruit aflatoxin checks) require accredited lab certificates or border sampling.",
        detailTr:
          "Risk kategorisindeki gıdalar (tahin/susam, baharat, kuru meyve aflatoksin analizi) için laboratuvar testleri veya sınır numunesi gerekir.",
      },
      {
        id: "if-5",
        titleEn: "5. Lodge Full Import Declaration via a licensed Customs Broker",
        titleTr: "5. Lisanslı Gümrük Müşaviri ile Tam İthalat Beyanı verin",
        detailEn:
          "Submit Commercial Invoice, Packing List, Bill of Lading/AWB, and manufacturer declarations before arrival at Port of Brisbane.",
        detailTr:
          "Fatura, çeki listesi, konşimento ve üretici beyanlarını Brisbane Limanı varışı öncesinde sisteme girin.",
      },
    ],
  },
  {
    id: "import-textiles",
    direction: "IMPORT_FROM_TR",
    categoryEn: "Textiles & Apparel",
    categoryTr: "Tekstil ve Hazır Giyim",
    subtitleEn: "Cotton home linens, towels, apparel, upholstery fabrics",
    subtitleTr: "Pamuklu ev tekstili, havlu, hazır giyim, döşemelik kumaş",
    agencyBadge: "ABF + ACCC Product Safety",
    officialUrl: "https://www.abf.gov.au/importing-exporting-and-manufacturing/importing/how-to-import",
    officialLabelEn: "ABF How-to-Import Guide",
    officialLabelTr: "ABF İthalat Rehberi",
    items: [
      {
        id: "it-1",
        titleEn: "1. Confirm HS Tariff Code, 5% Duty & 10% GST Calculation",
        titleTr: "1. GTİP (HS) Kodunu, %5 Gümrük Vergisini ve %10 GST'yi hesaplayın",
        detailEn:
          "Most apparel & textiles attract 5% customs duty (unless a Tariff Concession Order applies) plus 10% GST on Customs Value + Freight + Insurance + Duty.",
        detailTr:
          "Çoğu tekstil ürününde %5 gümrük vergisi (muafiyet yoksa) ve toplam gümrüklü değer üzerinden %10 GST uygulanır.",
      },
      {
        id: "it-2",
        titleEn: "2. Meet Mandatory Care & Fibre Content Labelling",
        titleTr: "2. Zorunlu Bakım Talimatı ve Elyaf İçeriği Etiketlemesini sağlayın",
        detailEn:
          "Garments and home textiles must carry permanent, legible English care instructions (AS/NZS 1957) and accurate fibre composition percentages.",
        detailTr:
          "Ürünlerde kalıcı, okunaklı İngilizce yıkama/bakım etiketi (AS/NZS 1957) ve doğru elyaf oranları yer almalıdır.",
      },
      {
        id: "it-3",
        titleEn: "3. Check ACCC Mandatory Safety Standards (Children's Nightwear)",
        titleTr: "3. ACCC Zorunlu Güvenlik Standartlarını (Çocuk Gecelikleri) kontrol edin",
        detailEn:
          "Children's nightwear (sizes 00–14) requires strict AS/NZS 1249 flammability testing and sewn-in red/white fire-hazard warning labels.",
        detailTr:
          "Çocuk pijama/gecelikleri için AS/NZS 1249 yanmazlık testi ve kırmızı/beyaz uyarı etiketi zorunludur.",
      },
      {
        id: "it-4",
        titleEn: "4. Ensure Timber Pallets & Packaging Comply with ISPM 15",
        titleTr: "4. Ahşap Palet ve Ambalajların ISPM 15 Standardına Uygunluğunu sağlayın",
        detailEn:
          "Use stamped ISPM 15 heat-treated pallets or plastic pallets and include a Packing Declaration to avoid costly Brisbane wharf fumigation.",
        detailTr:
          "Brisbane limanında ek fümigasyon cezası yaşamamak için damgalı ISPM 15 palet veya plastik palet ve Ambalaj Beyanı kullanın.",
      },
      {
        id: "it-5",
        titleEn: "5. Clear Seasonal BMSB Hitchhiker Pest Rules (Sep–Apr)",
        titleTr: "5. Mevsimsel Kahverengi Kokarca (BMSB) Kurallarına Uyun (Eyl–Nis)",
        detailEn:
          "During Sept–April shipping windows from Türkiye, verify whether container cargo requires offshore BMSB treatment before arrival.",
        detailTr:
          "Eylül–Nisan sevkiyat döneminde Türkiye çıkışlı konteynerlerde BMSB ön işlemi gerekip gerekmediğini kontrol edin.",
      },
    ],
  },
  {
    id: "import-building",
    direction: "IMPORT_FROM_TR",
    categoryEn: "Building Materials & Stone",
    categoryTr: "Yapı Malzemeleri ve Doğal Taş",
    subtitleEn: "Travertine, marble, ceramics, aluminium profiles, glass, sanitaryware",
    subtitleTr: "Traverten, mermer, seramik, alüminyum profil, cam, vitrifiye",
    agencyBadge: "ABF Asbestos Border + NCC + DAFF",
    officialUrl: "https://www.abf.gov.au/importing-exporting-and-manufacturing/prohibited-goods/categories/asbestos",
    officialLabelEn: "ABF Asbestos Border Requirements",
    officialLabelTr: "ABF Asbest Sınır Kuralları",
    items: [
      {
        id: "ib-1",
        titleEn: "1. Obtain NATA-Accredited Asbestos-Free Test Reports",
        titleTr: "1. Akredite 'Asbest İçermez' (Asbestos-Free) Test Raporu Alın",
        detailEn:
          "Australia has a zero-tolerance ban on asbestos. Natural stone, tiles, cementitious boards, and gaskets require accredited lab test reports—not just a supplier letter.",
        detailTr:
          "Avustralya'da asbest kesinlikle yasaktır. Doğal taş, seramik ve yapı levhaları için yalnızca üretici beyanı değil, akredite laboratuvar raporu şarttır.",
      },
      {
        id: "ib-2",
        titleEn: "2. Verify NCC & Australian Standards (AS/NZS & WaterMark)",
        titleTr: "2. NCC ve Avustralya Standartlarını (AS/NZS ve WaterMark) doğrulayın",
        detailEn:
          "Plumbing/taps require WaterMark certification; architectural glass needs AS 1288 / AS/NZS 2208; pool/outdoor stone needs AS 4586 slip-resistance ratings.",
        detailTr:
          "Sıhhi tesisat ürünleri için WaterMark, camlar için AS/NZS 2208 ve dış mekân taşları için AS 4586 kaymazlık testi gereklidir.",
      },
      {
        id: "ib-3",
        titleEn: "3. Guarantee Soil-Free Stone Crates & ISPM 15 Timber",
        titleTr: "3. Toprak/Böcek İçermeyen Kasa ve ISPM 15 Ahşap Kullanın",
        detailEn:
          "Quarried blocks and stone crates must be completely free of soil, bark, and pests, and packed in ISPM 15 certified timber crates.",
        detailTr:
          "Taş sandıkları toprak, kabuk ve zararlılardan tamamen arındırılmış ve ISPM 15 sertifikalı ahşap ile paketlenmiş olmalıdır.",
      },
      {
        id: "ib-4",
        titleEn: "4. Check BMSB High-Risk Tariff Treatment (Sep–Apr)",
        titleTr: "4. BMSB Yüksek Riskli GTİP İlaçlama Zorunluluğunu Kontrol Edin",
        detailEn:
          "Chapters 68–73 (stone, ceramics, glass, steel/aluminium) shipped between Sep 1 and Apr 30 commonly require certified sulfuryl fluoride / heat treatment.",
        detailTr:
          "1 Eylül–30 Nisan arasında sevk edilen taş, seramik, cam ve metal ürünlerde çıkış limanında BMSB sertifikalı işlem zorunludur.",
      },
      {
        id: "ib-5",
        titleEn: "5. Prepare Engineer / Builder QA Dossiers for QLD Projects",
        titleTr: "5. Queensland Projeleri İçin Teknik Veri ve Kalite Dosyası Hazırlayın",
        detailEn:
          "Provide compressive strength, water absorption, batch traceability, and local Brisbane warehousing/delivery terms for commercial builders.",
        detailTr:
          "Yükleniciler için basınç dayanımı, su emme testleri, parti izlenebilirliği ve Brisbane teslim koşullarını sunun.",
      },
    ],
  },
  {
    id: "export-agribusiness",
    direction: "EXPORT_TO_TR",
    categoryEn: "Agribusiness & Food",
    categoryTr: "Tarım ve Gıda İhracatı",
    subtitleEn: "Beef/lamb, pulses, grains, macadamias, honey, dairy & agritech",
    subtitleTr: "Kırmızı et, bakliyat, tahıl, makademya, bal, süt ürünleri ve tarım tek.",
    agencyBadge: "DAFF EXDOC / NEXDOC + Tarım Bakanlığı",
    officialUrl: "https://www.agriculture.gov.au/biosecurity-trade/export",
    officialLabelEn: "DAFF Australian Export Hub",
    officialLabelTr: "DAFF Avustralya İhracat Merkezi",
    items: [
      {
        id: "ea-1",
        titleEn: "1. Register as a DAFF Export Establishment & Check MICoR",
        titleTr: "1. DAFF İhracat Tesisi Kaydı Yapın ve MICoR Şartlarını İnceleyin",
        detailEn:
          "Check Australia's Manual of Importing Country Requirements (MICoR) for Türkiye-specific protocols on meat, dairy, grains, or horticulture.",
        detailTr:
          "Avustralya MICoR sisteminden Türkiye'nin et, süt, tahıl veya bitkisel ürünlere özel ithalat protokollerini kontrol edin.",
      },
      {
        id: "ea-2",
        titleEn: "2. Obtain Turkish Importer Pre-Approval & Halal Certification",
        titleTr: "2. Türk İthalatçı Ön İzni ve Helal Sertifikası Alın",
        detailEn:
          "Your Turkish buyer typically obtains a Control Certificate (Kontrol Belgesi) from Türkiye's Ministry of Agriculture and Forestry; meat exports require accredited Halal certs.",
        detailTr:
          "Türk alıcının Tarım ve Orman Bakanlığı'ndan Kontrol Belgesi alması, et ihracatında ise akredite Helal sertifikası sunulması gerekir.",
      },
      {
        id: "ea-3",
        titleEn: "3. Issue EXDOC / NEXDOC Health & Phytosanitary Certificates",
        titleTr: "3. EXDOC / NEXDOC Sağlık ve Bitki Sağlığı Sertifikalarını Düzenleyin",
        detailEn:
          "Generate official Australian government export permits, phytosanitary certificates, and Chamber-endorsed Certificates of Origin prior to sailing.",
        detailTr:
          "Gemi kalkışı öncesinde resmi sağlık/bitki sağlığı sertifikalarını ve Ticaret Odası onaylı Menşe Şahadetnamesini hazırlayın.",
      },
      {
        id: "ea-4",
        titleEn: "4. Plan Port of Brisbane → Mersin / Izmir / Istanbul Cold-Chain",
        titleTr: "4. Brisbane Limanı → Mersin / İzmir / İstanbul Soğuk Zincirini Planlayın",
        detailEn:
          "Verify reefer container transit times (typically 32–42 days via Singapore/Port Klang transshipment) and shelf-life remaining rules upon Turkish customs entry.",
        detailTr:
          "Frigorifik konteyner transit sürelerini (genellikle 32–42 gün) ve Türkiye gümrüğünde kalan raf ömrü şartlarını hesaba katın.",
      },
      {
        id: "ea-5",
        titleEn: "5. Structure Payment via Irrevocable LC or Export Finance Australia",
        titleTr: "5. Ödemeyi Gayrikabili Rücu Akreditif (LC) veya EFA ile Güvenceye Alın",
        detailEn:
          "Use confirmed Letters of Credit in AUD or USD and hedge currency exposure with live AUD/TRY monitoring.",
        detailTr:
          "AUD veya USD cinsinden teyitli akreditif kullanın ve kur riskini canlı AUD/TRY takibiyle yönetin.",
      },
    ],
  },
  {
    id: "export-mets",
    direction: "EXPORT_TO_TR",
    categoryEn: "Mining Tech & METS",
    categoryTr: "Madencilik Teknolojileri (METS)",
    subtitleEn: "Mineral processing sensors, safety software, automation, dewatering",
    subtitleTr: "Cevher hazırlama sensörleri, iş güvenliği yazılımı, otomasyon",
    agencyBadge: "TIQ METS + CE / ATEX + TÜRKPATENT",
    officialUrl: "https://www.tiq.qld.gov.au/export",
    officialLabelEn: "TIQ Export Support Services",
    officialLabelTr: "TIQ İhracat Destek Hizmetleri",
    items: [
      {
        id: "em-1",
        titleEn: "1. Tap TIQ's Free METS Export Advisory & Trade Missions",
        titleTr: "1. TIQ'nun Ücretsiz METS İhracat Danışmanlığı ve Heyetlerinden Yararlanın",
        detailEn:
          "Trade and Investment Queensland offers dedicated METS market intelligence, buyer introductions, and international trade-show missions.",
        detailTr:
          "Trade and Investment Queensland (TIQ), madencilik teknolojileri firmalarına ücretsiz pazar analizi ve alıcı eşleştirme desteği sağlar.",
      },
      {
        id: "em-2",
        titleEn: "2. Align Hardware with CE Marking & EU/Turkish Safety Directives",
        titleTr: "2. Ekipmanları CE İşareti ve AB/Türk İş Güvenliği Direktiflerine Uyarlayın",
        detailEn:
          "Türkiye follows EU technical harmonisation: machinery and underground/surface mining electronics require CE conformity (and ATEX for explosive atmospheres).",
        detailTr:
          "Türkiye AB teknik mevzuatını uygular; maden makineleri ve elektronik cihazlar için CE (ve patlayıcı ortamlar için ATEX) uyumu şarttır.",
      },
      {
        id: "em-3",
        titleEn: "3. Appoint a Turkish Technical Representative or JV Partner",
        titleTr: "3. Türkiye'de Yerel Teknik Temsilci veya Ortak Belirleyin",
        detailEn:
          "Turkish gold, copper, and coal operators expect Turkish-language commissioning support, local spare parts, and fast on-site SLAs.",
        detailTr:
          "Türk altın, bakır ve kömür işletmeleri Türkçe saha desteği, yedek parça stoğu ve hızlı servis SLA'ları bekler.",
      },
      {
        id: "em-4",
        titleEn: "4. Use an ATA Carnet for Demo Equipment & Turkish Expos",
        titleTr: "4. Demo Cihazlar ve Fuarlar İçin ATA Karnesi Kullanın",
        detailEn:
          "Bring trial sensors or demo units into Türkiye duty-free for up to 12 months via an Australian Chamber-issued ATA Carnet.",
        detailTr:
          "Deneme sensörlerini ve fuar ekipmanlarını ATA Karnesi ile Türkiye'ye gümrük vergisi ödemeden geçici olarak sokabilirsiniz.",
      },
      {
        id: "em-5",
        titleEn: "5. Protect IP with TÜRKPATENT & Apply Double Tax Treaty Rules",
        titleTr: "5. Fikri Mülkiyeti TÜRKPATENT ile Koruyun ve Çifte Vergi Anlaşmasını Uygulayın",
        detailEn:
          "Register trademarks/patents in Türkiye prior to pilot trials and review Australia–Türkiye Double Tax Agreement royalty/service withholding rates.",
        detailTr:
          "Pilot saha testleri öncesi marka/patent tescili yapın ve Avustralya–Türkiye Çifte Vergilendirmeyi Önleme Anlaşması oranlarını inceleyin.",
      },
    ],
  },
  {
    id: "export-education",
    direction: "EXPORT_TO_TR",
    categoryEn: "Education & Training",
    categoryTr: "Eğitim, ELICOS ve Mesleki Eğitim",
    subtitleEn: "Universities, VET/TAFE providers, ELICOS colleges, corporate training",
    subtitleTr: "Üniversiteler, VET/TAFE kolejleri, ELICOS ve kurumsal eğitim",
    agencyBadge: "CRICOS / ESOS + Study Queensland",
    officialUrl: "https://www.studyaustralia.gov.au",
    officialLabelEn: "Study Australia & CRICOS Resources",
    officialLabelTr: "Study Australia Kaynakları",
    items: [
      {
        id: "ee-1",
        titleEn: "1. Confirm Active CRICOS & ESOS National Code Registration",
        titleTr: "1. Aktif CRICOS ve ESOS Ulusal Kod Kaydını Doğrulayın",
        detailEn:
          "Only CRICOS-registered courses can enrol Turkish Student Visa (Subclass 500) holders in Queensland; verify TEQSA or ASQA scope.",
        detailTr:
          "Öğrenci Vizesi (Subclass 500) ile Türk öğrenci kabul edebilmek için kursların aktif CRICOS kaydına sahip olması zorunludur.",
      },
      {
        id: "ee-2",
        titleEn: "2. Partner with Vetted Turkish Education Agencies",
        titleTr: "2. Doğrulanmış Türk Eğitim Danışmanlık Acenteleri ile Çalışın",
        detailEn:
          "Execute written ESOS-compliant agency agreements with reputable Istanbul, Ankara, and Izmir student recruitment partners.",
        detailTr:
          "İstanbul, Ankara ve İzmir'deki güvenilir eğitim acenteleri ile ESOS uyumlu yazılı temsilcilik sözleşmeleri imzalayın.",
      },
      {
        id: "ee-3",
        titleEn: "3. Map Articulation & YÖK Equivalency Pathways",
        titleTr: "3. Yatay Geçiş ve YÖK Denklik Süreçlerini Haritalayın",
        detailEn:
          "Clarify credit transfers from Turkish universities and highlight TEQSA-accredited degrees eligible for YÖK recognition in Türkiye.",
        detailTr:
          "Türk üniversitelerinden kredi transferi imkânlarını ve YÖK denkliği süreçlerini adaylara şeffaf biçimde sunun.",
      },
      {
        id: "ee-4",
        titleEn: "4. Prepare Genuine Student (GS) & Financial Evidentiary Packs",
        titleTr: "4. Genuine Student (GS) ve Finansal Belge Rehberliği Sunun",
        detailEn:
          "Provide clear Subclass 500 Genuine Student guidance, OSHC insurance options, and realistic Brisbane/Gold Coast living-cost budgets.",
        detailTr:
          "Subclass 500 GS kriterleri, OSHC sağlık sigortası ve Brisbane/Gold Coast yaşam maliyetleri hakkında net rehberlik sağlayın.",
      },
      {
        id: "ee-5",
        titleEn: "5. Leverage Study Queensland & QTCCI Industry Placements",
        titleTr: "5. Study Queensland ve QTCCI Sektör Staj Ağından Yararlanın",
        detailEn:
          "Connect incoming Turkish business & engineering students with QTCCI Student Membership and Queensland corporate internships.",
        detailTr:
          "Gelen Türk öğrencileri QTCCI Öğrenci Üyeliği ve Queensland üye firmalarındaki staj olanaklarıyla buluşturun.",
      },
    ],
  },
];

export const QLD_GRANTS: GrantProgram[] = [
  {
    id: "tiq-market-accelerator",
    category: "EXPORT",
    titleEn: "TIQ Market Accelerator Program (MAP)",
    titleTr: "TIQ Pazar Hızlandırma Programı (MAP)",
    provider: "Trade and Investment Queensland (TIQ)",
    statusEn: "Competitive Rounds",
    statusTr: "Dönemsel Başvuru",
    amountEn: "Up to $30,000 AUD (1:1 matched)",
    amountTr: "30.000 AUD'a kadar (%50 eş finansman)",
    eligibilityEn:
      "Queensland SMEs (<200 employees), 2+ years trading history, active ABN & GST registration.",
    eligibilityTr:
      "200'den az çalışanlı Queensland KOBİ'leri, en az 2 yıllık ticari geçmiş, aktif ABN ve GST kaydı.",
    summaryEn:
      "Co-funds international market entry activities—including overseas trade missions, market validation, buyer engagement, and export product adaptation.",
    summaryTr:
      "Yurt dışı ticaret heyetleri, pazar doğrulama, alıcı buluşmaları ve ihracata yönelik ürün adaptasyonu giderlerine destek sağlar.",
    url: "https://www.tiq.qld.gov.au/export/grants-and-assistance",
  },
  {
    id: "tiq-mets-support",
    category: "EXPORT",
    titleEn: "TIQ Export Advisory & METS Export Support",
    titleTr: "TIQ İhracat Danışmanlığı ve METS İhracat Desteği",
    provider: "Trade and Investment Queensland (TIQ)",
    statusEn: "Ongoing / Free",
    statusTr: "Sürekli / Ücretsiz",
    amountEn: "Free 1-on-1 Advisory & Trade Missions",
    amountTr: "Ücretsiz Birebir Danışmanlık & Heyetler",
    eligibilityEn:
      "Queensland-based exporters across agribusiness, METS, education, food & beverage, and clean tech.",
    eligibilityTr:
      "Tarım, madencilik teknolojileri (METS), eğitim, gıda ve temiz teknoloji alanlarındaki QLD ihracatçıları.",
    summaryEn:
      "Book a free consultation with TIQ trade commissioners for market intelligence, distributor introductions, and global trade-mission access.",
    summaryTr:
      "Pazar istihbaratı, distribütör bağlantıları ve uluslararası ticaret heyetlerine katılım için TIQ uzmanlarıyla ücretsiz görüşme planlayın.",
    url: "https://www.tiq.qld.gov.au/export/grants-and-assistance",
  },
  {
    id: "austrade-emdg",
    category: "EXPORT",
    titleEn: "Export Market Development Grants (EMDG)",
    titleTr: "İhracat Pazarı Geliştirme Hibesi (EMDG)",
    provider: "Austrade (Australian Government)",
    statusEn: "Annual Rounds",
    statusTr: "Yıllık Başvuru Dönemleri",
    amountEn: "Tiered Matched Grants (Tiers 1–3)",
    amountTr: "Kademeli Eş Finansmanlı Hibe (Tier 1–3)",
    eligibilityEn:
      "Australian SMEs with <$20M turnover actively promoting Australian goods, services, or IP overseas.",
    eligibilityTr:
      "Cirosu 20M AUD altında olup Avustralya menşeli ürün, hizmet veya fikri mülkiyeti yurt dışında pazarlayan KOBİ'ler.",
    summaryEn:
      "Supports overseas marketing, trade fairs, international buyer visits, and foreign market representation across three growth tiers.",
    summaryTr:
      "Üç büyüme kademesi üzerinden yurt dışı pazarlama, fuar katılımı, alıcı ziyaretleri ve temsilcilik giderlerini destekler.",
    url: "https://www.austrade.gov.au/en/how-we-can-help-you/grants/export-market-development-grants",
  },
  {
    id: "business-qld-finder",
    category: "GROWTH",
    titleEn: "Business Queensland Grants & Assistance Finder",
    titleTr: "Business Queensland Hibe ve Destek Rehberi",
    provider: "Queensland Government",
    statusEn: "Live Portal & Alerts",
    statusTr: "Canlı Portal ve Uyarılar",
    amountEn: "Statewide Small Business & Workforce Grants",
    amountTr: "Eyalet Çapında KOBİ ve İstihdam Hibeleri",
    eligibilityEn:
      "Queensland small and medium enterprises across all industries and regional councils.",
    eligibilityTr:
      "Tüm sektörlerdeki Queensland küçük ve orta ölçekli işletmeleri.",
    summaryEn:
      "Official central directory for active Queensland Business Basics / Boost grants, workforce training subsidies, and disaster/resilience support.",
    summaryTr:
      "Queensland'deki güncel KOBİ hibeleri, iş gücü eğitim destekleri ve dijitalleşme programları için resmi merkezi arama portalıdır.",
    url: "https://www.business.qld.gov.au/starting-business/advice-support/grants",
  },
  {
    id: "mentoring-for-growth",
    category: "GROWTH",
    titleEn: "Mentoring for Growth (M4G) Program",
    titleTr: "Büyüme İçin Mentorluk (M4G) Programı",
    provider: "Department of Customer Services, Open Data and Small & Family Business",
    statusEn: "Ongoing / Free",
    statusTr: "Sürekli / Ücretsiz",
    amountEn: "Free Executive Panel Mentoring",
    amountTr: "Ücretsiz Uzman Mentorluk Paneli",
    eligibilityEn:
      "Eligible Queensland small businesses operating for 1+ year looking to scale, export, or restructure.",
    eligibilityTr:
      "En az 1 yıldır faaliyet gösteren ve ölçeklenmek veya ihracata açılmak isteyen QLD küçük işletmeleri.",
    summaryEn:
      "Connects SME owners with volunteer commercial, finance, marketing, and export mentors for practical 1-on-1 growth strategy sessions.",
    summaryTr:
      "KOBİ sahiplerini finans, pazarlama ve ihracat alanlarında deneyimli gönüllü mentorlarla birebir strateji seanslarında buluşturur.",
    url: "https://www.business.qld.gov.au/running-business/support-assistance/mentoring",
  },
  {
    id: "advance-qld",
    category: "INNOVATION",
    titleEn: "Advance Queensland Innovation & Commercialisation Grants",
    titleTr: "Advance Queensland İnovasyon ve Ticarileştirme Hibeleri",
    provider: "Advance Queensland",
    statusEn: "Rolling Streams",
    statusTr: "Açık Programlar",
    amountEn: "Ignite Ideas / Female Founders / Industry Research",
    amountTr: "Ignite Ideas / Kadın Girişimciler / Ar-Ge",
    eligibilityEn:
      "High-growth Queensland startups, AgriTech/CleanTech innovators, and industry-university partnerships.",
    eligibilityTr:
      "Yüksek büyüme potansiyelli QLD start-up'ları, Tarım/Temiz Teknoloji girişimleri ve üniversite-sanayi ortaklıkları.",
    summaryEn:
      "Supports commercialisation of new products, pilot deployments, and R&D collaborations with Queensland universities such as UQ, QUT, and Griffith.",
    summaryTr:
      "Yeni ürünlerin ticarileştirilmesi, pilot saha uygulamaları ve UQ, QUT, Griffith gibi üniversitelerle Ar-Ge iş birliklerini destekler.",
    url: "https://advance.qld.gov.au",
  },
  {
    id: "rd-tax-incentive",
    category: "INNOVATION",
    titleEn: "R&D Tax Incentive (R&DTI)",
    titleTr: "Ar-Ge Vergi Teşviki (R&DTI)",
    provider: "AusIndustry & ATO",
    statusEn: "Ongoing (Annual Claim)",
    statusTr: "Sürekli (Yıllık Başvuru)",
    amountEn: "Up to 43.5% Refundable Tax Offset (<$20M)",
    amountTr: "%43,5'e Kadar İade Edilebilir Vergi İndirimi",
    eligibilityEn:
      "Australian-incorporated companies conducting eligible experimental R&D activities in Australia.",
    eligibilityTr:
      "Avustralya'da tescilli olup Avustralya sınırları içinde nitelikli Ar-Ge faaliyeti yürüten şirketler.",
    summaryEn:
      "Reduces R&D costs for Turkish-Australian engineering, robotics, software, and manufacturing firms developing novel solutions in Queensland.",
    summaryTr:
      "Queensland'de yeni yazılım, robotik, mühendislik veya üretim çözümleri geliştiren Türk-Avustralya şirketlerinin Ar-Ge maliyetlerini düşürür.",
    url: "https://business.gov.au/grants-and-programs/research-and-development-tax-incentive",
  },
  {
    id: "brisbane-city-council",
    category: "COUNCIL",
    titleEn: "Business in Brisbane & Suburban Business Hub Workshops",
    titleTr: "Business in Brisbane ve Belediye İş Atölyeleri",
    provider: "Brisbane City Council",
    statusEn: "Ongoing / Free Workshops",
    statusTr: "Sürekli / Ücretsiz Atölyeler",
    amountEn: "Free Local Procurement, Marketing & Digital Clinics",
    amountTr: "Ücretsiz Yerel İhale, Pazarlama ve Dijital Eğitimler",
    eligibilityEn:
      "Brisbane-based small businesses, sole traders, hospitality operators, and startups.",
    eligibilityTr:
      "Brisbane merkezli küçük işletmeler, serbest çalışanlar ve yeni girişimler.",
    summaryEn:
      "Offers free weekly workshops at the Suburban Business Hub (Nundah & Mt Gravatt), 24/7 Business Hotline (133 BNE), and Brisbane City Council tender readiness.",
    summaryTr:
      "Suburban Business Hub'da ücretsiz haftalık eğitimler, 7/24 İş Destek Hattı ve Brisbane Belediyesi tedarik ihalelerine hazırlık oturumları sunar.",
    url: "https://www.brisbane.qld.gov.au/business-in-brisbane",
  },
  {
    id: "gold-coast-logan-councils",
    category: "COUNCIL",
    titleEn: "Gold Coast & Logan City SME Capability Workshops",
    titleTr: "Gold Coast ve Logan Belediyesi KOBİ Gelişim Atölyeleri",
    provider: "City of Gold Coast & Logan Office of Economic Development",
    statusEn: "Ongoing Calendar",
    statusTr: "Sürekli Etkinlik Takvimi",
    amountEn: "Investment Concierge, Tender Workshops & Grants",
    amountTr: "Yatırım Rehberliği, İhale Atölyeleri ve Destekler",
    eligibilityEn:
      "Businesses operating or expanding into Gold Coast and Logan industrial/commercial corridors.",
    eligibilityTr:
      "Gold Coast ve Logan sanayi/ticaret bölgelerinde faaliyet gösteren veya yatırım yapan işletmeler.",
    summaryEn:
      "Access local council procurement briefings, manufacturing cluster events, and development concierge services across South East Queensland's growth corridors.",
    summaryTr:
      "Güneydoğu Queensland'in büyüme koridorlarında yerel ihale bilgilendirmeleri, sanayi kümelenme buluşmaları ve yatırım kolaylaştırma desteği sunar.",
    url: "https://www.logan.qld.gov.au/business",
  },
];
