import type { EnrichedMera, ResearchSource } from "./meralar-tumu-core";

const date = "2026-11-29";
const regulationSources: ResearchSource[] = [
  {
    label: "Tarım ve Orman Bakanlığı — 6/2 Amatör Avcılık Tebliği",
    url: "https://yalova.tarimorman.gov.tr/Sayfalar/Detay.aspx?Liste=Duyuru&OgeId=513",
    note: "Amatör içsu avcılığı ve içme suyu rezervuarlarına ilişkin ulusal koşulları belirler.",
  },
  {
    label: "Tarım ve Orman Bakanlığı — 2025/12 değişikliği",
    url: "https://www.tarimorman.gov.tr/HHGM/Haber/142/",
    note: "16 Nisan 2025 değişikliği 6/2 Tebliği ile birlikte uygulanır.",
  },
  {
    label: "Tarım ve Orman Bakanlığı — 2026/26 değişikliği",
    url: "https://rize.tarimorman.gov.tr/Lists/Duyuru/Attachments/361/20260916-5.pdf",
    note: "16 Eylül 2026 değişikliği 6/2 Tebliği ile birlikte uygulanır.",
  },
];
const stocking2024 = "https://istanbul.tarimorman.gov.tr/Sayfalar/GormeEngellilerDetay.aspx?Liste=Haber&OgeId=2734";
const stocking2025 = "https://istanbul.tarimorman.gov.tr/Sayfalar/GormeEngellilerDetay.aspx?Liste=Haber&OgeId=2965";
const dsiInventory = "https://bolge14.dsi.gov.tr/Sayfa/Detay/1188";
const evidenceLevel = "Suya özgü resmî sazan yavrusu salımı";

type WaterReview = {
  slug: string;
  distanceKmFromIstanbulCenter: number;
  identityAndSpecies: string;
  access: string;
  law: string;
  risk: string;
  speciesSource: ResearchSource;
  contextSources: [ResearchSource, ...ResearchSource[]];
};

const reviews: WaterReview[] = [
  {
    slug: "ankara-500km-istanbul-mahmut-sevket-pasa-goleti",
    distanceKmFromIstanbulCenter: 24.51,
    identityAndSpecies: "DSİ, Beykoz'daki Mahmut Şevket Paşa Göleti'ni ayrı bir su yapısı olarak listeliyor. İstanbul İl Tarım ve Orman Müdürlüğü, 22 Ağustos 2024'te bu gölete sazan yavrusu bırakıldığını kaydetti.",
    access: "Gölet kıyısında hukuka uygun kamusal olta erişimi doğrulanmadı.",
    law: "6/2 Tebliği ve değişiklikleri geçerlidir. Mahmutşevketpaşa Mahallesi'ndeki doğal sit alanı tescili belgelenmiştir. Gölet kıyısının hangi koruma ve işletme koşullarına tabi olduğu teyit bekliyor.",
    risk: "İşletme yapılarından, kapalı geçişlerden ve kaygan kıyıdan uzak durun.",
    speciesSource: {
      label: "İstanbul İl Tarım — 22 Ağustos 2024 Mahmutşevketpaşa balıklandırması",
      url: stocking2024,
      note: "Sazan yavrusu bırakılan beş Beykoz göleti arasında Mahmutşevketpaşa'yı adıyla listeler. İlçe toplamı tek göletin miktarını göstermez.",
    },
    contextSources: [
      { label: "DSİ 14. Bölge Müdürlüğü — İstanbul gölet envanteri", url: dsiInventory, note: "Beykoz Mahmutşevketpaşa Göleti'ni ayrı tesis olarak listeler." },
      { label: "İstanbul Çevre, Şehircilik ve İklim Değişikliği İl Müdürlüğü — Mahmutşevketpaşa doğal sit tescili", url: "https://istanbul.csb.gov.tr/beykoz-ilcesi-mahmutsevketpasa-mahallesi-2-etabi-dogal-sit-alani-revize-etabi-duyurusu-duyuru-448879", note: "İkinci etap revize tescilini duyurur. Göletin hangi kesiminde hangi koşulun uygulandığı belirlenmedi." },
    ],
  },
  {
    slug: "ankara-500km-istanbul-pasamandira-goleti",
    distanceKmFromIstanbulCenter: 27.46,
    identityAndSpecies: "Paşamandıra Göleti, Beykoz'da sulama işlevi olan bir su yapısıdır. İstanbul İl Tarım ve Orman Müdürlüğünün 7 Ağustos 2025 duyurusu gölete sazan yavrusu bırakıldığını kaydeder.",
    access: "Sulama göletinde güvenli ve kamusal olta kıyısı doğrulanmadı.",
    law: "6/2 Tebliği ve değişiklikleri, göletin güncel işletme ve varsa koruma koşullarıyla birlikte uygulanır. Göletin kıyısına özgü av statüsü teyit bekliyor.",
    risk: "Sulama yapıları ve kapalı sahalardan uzak durun. Gölet işletilirken su seviyesi ve kıyı zemini değişebilir.",
    speciesSource: {
      label: "İstanbul İl Tarım — 7 Ağustos 2025 Paşamandıra balıklandırması",
      url: stocking2025,
      note: "Sazan yavrusu bırakılan üç Beykoz sulama göleti arasında Paşamandıra'yı adıyla listeler.",
    },
    contextSources: [
      { label: "Su Yönetimi Genel Müdürlüğü — Marmara Havzası Kuraklık Planı", url: "https://www.tarimorman.gov.tr/SYGM/Belgeler/S%C3%87D%20kurakl%C4%B1k/Marmara_Kurakl%C4%B1k_Nihai_S%C3%87D_KBR_30.01.2023.pdf", note: "Paşamandıra Göleti'ni işletmedeki sulama tesisi olarak tanımlar." },
      { label: "DSİ 14. Bölge Müdürlüğü — Beykoz Paşamandıra Göleti", url: dsiInventory, note: "Paşamandıra Göleti'ni ayrı tesis olarak listeler." },
    ],
  },
  {
    slug: "ulusal-istanbul-omerli-baraj-golu",
    distanceKmFromIstanbulCenter: 35.68,
    identityAndSpecies: "Ömerli, İstanbul'un içme suyu rezervuarlarından biridir. İstanbul İl Tarım ve Orman Müdürlüğü, 27 Ağustos 2026'da rezervuarın Paşaköy bölümüne 250 bin sazan yavrusu bırakıldığını kaydetti.",
    access: "İçme suyu rezervuarında hukuka uygun kamusal olta kıyısı doğrulanmadı.",
    law: "6/2 Tebliği su alma noktasının 300 metreden yakınına av yasağı getirir. Ömerli için yayımlanan havza planı taslak statüsündedir. Ulusal mesafe sınırı ve balıklandırma, kıyıda av izni sağlamaz.",
    risk: "Su alma yapısı, baraj tesisi, koruma ve güvenlik hatlarından uzak durun.",
    speciesSource: {
      label: "İstanbul İl Tarım — 27 Ağustos 2026 Ömerli Paşaköy balıklandırması",
      url: "https://istanbul.tarimorman.gov.tr/Sayfalar/GormeEngellilerDetay.aspx?Liste=Haber&OgeId=3144",
      note: "Ömerli Baraj Gölü'nün Paşaköy bölümüne 250 bin sazan yavrusu bırakıldığını bildirir.",
    },
    contextSources: [
      { label: "Tarım ve Orman Bakanlığı — Ömerli Havzası taslak planı askı ilanı", url: "https://www.tarimorman.gov.tr/Sayfalar/Detay.aspx?Liste=Duyuru&OgeId=1810", note: "Rezervuarın içme suyu işlevini ve ilan edilen havza metninin taslak statüsünü tanımlar." },
      { label: "İstanbul İl Tarım — 7 Ağustos 2025 Ömerli balıklandırması", url: stocking2025, note: "Rezervuarın farklı bölümlerindeki ayrı sazan salımlarını kaydeder." },
    ],
  },
];

function reviewSources(review: WaterReview): ResearchSource[] {
  return [review.speciesSource, ...review.contextSources, ...regulationSources];
}

export const promotionDecisions20261128 = reviews.map(review => ({
  slug: review.slug,
  baselineGrade: "D",
  finalGrade: "C",
  previousIndexing: "noindex",
  distanceKmFromIstanbulCenter: review.distanceKmFromIstanbulCenter,
  identityAndSpecies: review.identityAndSpecies,
  access: review.access,
  law: review.law,
  sources: reviewSources(review).map(source => source.url),
}));

export function applyDailyAvlakQuality20261128(routes: Map<string, EnrichedMera>): void {
  for (const review of reviews) {
    const previous = routes.get(review.slug);
    if (!previous || (previous.qualityGrade ?? previous.confidence) !== "D") {
      throw new Error(`${date} D başlangıç kaydı uyuşmuyor: ${review.slug}`);
    }

    const sources = [...new Map([...(previous.sources ?? []), ...reviewSources(review)].map(source => [source.url, source])).values()];
    const context = review.contextSources[0];
    routes.set(review.slug, {
      ...previous,
      confidence: "C",
      qualityGrade: "C",
      indexing: "hold",
      updatedAt: date,
      researchedAt: date,
      fish: ["Sazan"],
      methods: [],
      baits: [],
      vehicleAccess: "Kontrol edilmeli",
      camping: "Kontrol edilmeli",
      amenities: [],
      accommodationOptions: [],
      summary: `${review.identityAndSpecies} ${review.access}`,
      verification: `${evidenceLevel}. ${review.access}`,
      navigationNote: "Harita pini su kütlesinin genel konumudur. Gölet veya barajın kıyı girişini göstermez.",
      navigationVerified: false,
      transport: "Genel su konumu haritada gösterilir. Kamusal kıyı girişi teyit bekliyor. Suya ulaşmak için işletme yolu, kapalı geçiş veya özel parseller kullanılmamalıdır.",
      shoreProfile: `${review.access} Harita pini su alanını gösterir. Yaya geçişi ve avlanmaya açık bir kıyı bölümü ayrıca doğrulanmalıdır.`,
      crowdNote: "Kıyının kullanım ve geçiş koşulları teyit bekliyor.",
      longIntro: [review.identityAndSpecies, review.law],
      cautions: [review.risk, review.access, "Güncel resmî duyurulara ve sahadaki kısıtlara uyun."],
      planningNotes: [review.law, review.access],
      seasonalNotes: ["Salım kaydı yavru sazanın suya bırakıldığını belgeler. Yetişkin stok ve av dönemi ayrıca değerlendirilir."],
      researchStatus: "Suya özgü tür kanıtı doğrulandı, av erişimi teyit bekliyor",
      researchSummary: `${review.identityAndSpecies} ${review.access} ${review.law}`,
      sources,
      fishEvidence: [{
        name: "Sazan",
        scientificName: "Cyprinus carpio",
        evidenceLevel,
        sourceLabel: review.speciesSource.label,
        sourceUrl: review.speciesSource.url,
        note: review.speciesSource.note,
      }],
      accessEvidence: [{ label: context.label, value: "Su kütlesi ve kısıt bağlamı", sourceUrl: context.url, note: review.access }],
      qualityAssessment: {
        model: "expanded-v2",
        reviewedAt: date,
        identityVerified: true,
        speciesRouteSpecific: true,
        currentLawResolved: false,
        safePublicAccessVerified: false,
        independentStrongFamilies: ["İstanbul İl Tarım ve Orman Müdürlüğü balıklandırma kayıtları"],
        localContentVerified: false,
        fieldOrEquivalentVerified: false,
        unresolvedRisks: [review.access, review.law],
      },
      confidenceProfile: {
        model: "evidence-v1",
        overall: "C",
        reviewedAt: date,
        identity: { level: "strong", label: "Suya özgü resmî kaynak", note: review.identityAndSpecies },
        species: { level: "strong", label: evidenceLevel, note: review.speciesSource.note },
        legal: { level: "partial", label: "Ulusal koşullar ve yerel inceleme", note: review.law },
        access: { level: "unverified", label: "Olta erişimi teyitsiz", note: review.access },
        field: { level: "unverified", label: "Saha teyidi yok", note: review.risk },
      },
    });
  }
}
