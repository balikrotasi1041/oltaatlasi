import type { EnrichedMera, ResearchSource } from "./meralar-tumu-core";

const date = "2026-12-14";
const nationalRules: ResearchSource[] = [
  {
    label: "Resmî Gazete — 6/2 Numaralı Amatör Su Ürünleri Avcılığı Tebliği",
    url: "https://www.resmigazete.gov.tr/eskiler/2024/08/20240811-4.htm",
    note: "2024/21 sayılı ana metin; içsuda tür, dönem, boy, miktar, takım ve alan hükümleri uygulanır. Tek başına belirli kıyıya erişim hakkı vermez.",
  },
  {
    label: "Tarım ve Orman Bakanlığı — 2025/12 değişikliği",
    url: "https://www.tarimorman.gov.tr/HHGM/Haber/142/",
    note: "6/2 Tebliği'nin 2025 değişikliği ana metinle birlikte değerlendirilir.",
  },
  {
    label: "Tarım ve Orman Bakanlığı — 2026/26 değişikliği",
    url: "https://rize.tarimorman.gov.tr/Lists/Duyuru/Attachments/361/20260916-5.pdf",
    note: "16 Eylül 2026 değişikliği ana metin ve 2025 değişikliğiyle birlikte uygulanır.",
  },
];

type Fish = { name: string; scientificName: string };
type Review = {
  slug: string;
  distanceKmFromIstanbulCenter: number;
  identityAndSpecies: string;
  access: string;
  law: string;
  risk: string;
  transport: string;
  shoreProfile: string;
  fish: Fish[];
  speciesSource: ResearchSource;
  contextSources: ResearchSource[];
  evidenceLevel: string;
  family: string;
};

const reviews: Review[] = [
  {
    "slug": "ankara-500km-usak-kizilhisar-goleti",
    "distanceKmFromIstanbulCenter": 259.898,
    "identityAndSpecies": "Banaz DSİ sulama göleti saha formunda sazan kayıtlıdır.",
    "access": "Kamusal olta kıyısı ve işletme statüsü henüz doğrulanmadı; av planı yapılmamalıdır.",
    "law": "6/2 ulusal kuralları ve güncel il/ilçe kiralama, koruma ve erişim kararları doğrulanmalıdır. Tarihi orman içi kapalı sulak alan çalışması nedeniyle güncel DKMP izni özellikle teyit edilmelidir.",
    "risk": "Sulama suyu kotu değişebilir; set, savak ve eğimli çamurlu kıyılardan uzak durun.",
    "transport": "Kızılhisar Göleti harita pini suyun genel konumudur; giriş ve atış noktası teyidi bulunmadığından rota navigasyon amacıyla kullanılmamalıdır.",
    "shoreProfile": "Bu sulama göletinde kıyı zemini ve güncel su kotu ölçülmedi. Set ve savak çevresi, özel arazi ve dik şevler rota dışıdır. Kamusal olta kıyısı ve işletme statüsü henüz doğrulanmadı; av planı yapılmamalıdır.",
    "fish": [
      {
        "name": "Sazan",
        "scientificName": "Cyprinus carpio"
      }
    ],
    "speciesSource": {
      "label": "Zafer Kalkınma Ajansı — Kızılhisar Göleti saha envanteri",
      "url": "https://dokuman.zafer.gov.tr/uiassets/filemanagement/B%C4%B0LG%C4%B0BANKASI/usak/usak-afyon-su-urunleri-kapasitesinin-belirlenmesi.pdf#page=145",
      "note": "Banaz DSİ sulama göleti saha formunda sazan kayıtlıdır."
    },
    "contextSources": [
      {
        "label": "Uşak Olay — 2025 sazan salımı",
        "url": "https://www.usakolay.com/yasam/usakta-231-bin-500-sazan-yavrusu-goletlere-birakildi-57764h",
        "note": "24 Temmuz 2025 gölet bazlı salım listesinde bu su adı yer alır."
      }
    ],
    "evidenceLevel": "Suya özgü kurumsal tür kaydı",
    "family": "Zafer Kalkınma Ajansı"
  },
  {
    "slug": "ankara-500km-usak-gullubag-goleti",
    "distanceKmFromIstanbulCenter": 292.588,
    "identityAndSpecies": "Eşme Eğridere üzerindeki sulama göletinde sazan ve Carassius gibelio kayıtlıdır.",
    "access": "Kamusal olta kıyısı ve işletme statüsü henüz doğrulanmadı; av planı yapılmamalıdır.",
    "law": "6/2 ulusal kuralları ve güncel il/ilçe kiralama, koruma ve erişim kararları doğrulanmalıdır.",
    "risk": "Sulama suyu kotu değişebilir; set, savak ve eğimli çamurlu kıyılardan uzak durun.",
    "transport": "Güllübağ Göleti harita pini suyun genel konumudur; giriş ve atış noktası teyidi bulunmadığından rota navigasyon amacıyla kullanılmamalıdır.",
    "shoreProfile": "Bu sulama göletinde kıyı zemini ve güncel su kotu ölçülmedi. Set ve savak çevresi, özel arazi ve dik şevler rota dışıdır. Kamusal olta kıyısı ve işletme statüsü henüz doğrulanmadı; av planı yapılmamalıdır.",
    "fish": [
      {
        "name": "Sazan",
        "scientificName": "Cyprinus carpio"
      },
      {
        "name": "Gümüşi havuz balığı",
        "scientificName": "Carassius gibelio"
      }
    ],
    "speciesSource": {
      "label": "Zafer Kalkınma Ajansı — Güllübağ Göleti saha envanteri",
      "url": "https://dokuman.zafer.gov.tr/uiassets/filemanagement/B%C4%B0LG%C4%B0BANKASI/usak/usak-afyon-su-urunleri-kapasitesinin-belirlenmesi.pdf#page=156",
      "note": "Eşme Eğridere üzerindeki sulama göletinde sazan ve Carassius gibelio kayıtlıdır."
    },
    "contextSources": [
      {
        "label": "Uşak Olay — 2025 sazan salımı",
        "url": "https://www.usakolay.com/yasam/usakta-231-bin-500-sazan-yavrusu-goletlere-birakildi-57764h",
        "note": "24 Temmuz 2025 gölet bazlı salım listesinde bu su adı yer alır."
      }
    ],
    "evidenceLevel": "Suya özgü kurumsal tür kaydı",
    "family": "Zafer Kalkınma Ajansı"
  },
  {
    "slug": "ankara-500km-usak-isalar-goleti",
    "distanceKmFromIstanbulCenter": 280.318,
    "identityAndSpecies": "Eşme Çınarlı Deresi sulama göletinde sazan ve Carassius gibelio kayıtlıdır; İsalar HİS ayrı gölettir.",
    "access": "Kamusal olta kıyısı ve işletme statüsü henüz doğrulanmadı; av planı yapılmamalıdır.",
    "law": "6/2 ulusal kuralları ve güncel il/ilçe kiralama, koruma ve erişim kararları doğrulanmalıdır.",
    "risk": "Sulama suyu kotu değişebilir; set, savak ve eğimli çamurlu kıyılardan uzak durun.",
    "transport": "İsalar Göleti harita pini suyun genel konumudur; giriş ve atış noktası teyidi bulunmadığından rota navigasyon amacıyla kullanılmamalıdır.",
    "shoreProfile": "Bu sulama göletinde kıyı zemini ve güncel su kotu ölçülmedi. Set ve savak çevresi, özel arazi ve dik şevler rota dışıdır. Kamusal olta kıyısı ve işletme statüsü henüz doğrulanmadı; av planı yapılmamalıdır.",
    "fish": [
      {
        "name": "Sazan",
        "scientificName": "Cyprinus carpio"
      },
      {
        "name": "Gümüşi havuz balığı",
        "scientificName": "Carassius gibelio"
      }
    ],
    "speciesSource": {
      "label": "Zafer Kalkınma Ajansı — İsalar Göleti saha envanteri",
      "url": "https://dokuman.zafer.gov.tr/uiassets/filemanagement/B%C4%B0LG%C4%B0BANKASI/usak/usak-afyon-su-urunleri-kapasitesinin-belirlenmesi.pdf#page=158",
      "note": "Eşme Çınarlı Deresi sulama göletinde sazan ve Carassius gibelio kayıtlıdır; İsalar HİS ayrı gölettir."
    },
    "contextSources": [
      {
        "label": "Uşak Olay — 2025 sazan salımı",
        "url": "https://www.usakolay.com/yasam/usakta-231-bin-500-sazan-yavrusu-goletlere-birakildi-57764h",
        "note": "24 Temmuz 2025 gölet bazlı salım listesinde bu su adı yer alır."
      }
    ],
    "evidenceLevel": "Suya özgü kurumsal tür kaydı",
    "family": "Zafer Kalkınma Ajansı"
  }
];

function reviewSources(review: Review): ResearchSource[] {
  return [review.speciesSource, ...review.contextSources, ...nationalRules];
}

export const promotionDecisions20261214 = reviews.map(review => ({
  slug: review.slug,
  baselineGrade: "D",
  finalGrade: "C",
  previousIndexing: "noindex",
  publishedIndexing: "hold",
  distanceKmFromIstanbulCenter: review.distanceKmFromIstanbulCenter,
  identityAndSpecies: review.identityAndSpecies,
  access: review.access,
  law: review.law,
  sources: reviewSources(review).map(source => source.url),
}));

export function applyDailyAvlakQuality20261214(routes: Map<string, EnrichedMera>): void {
  for (const review of reviews) {
    const previous = routes.get(review.slug);
    if (!previous || previous.confidence !== "D" || (previous.qualityGrade && previous.qualityGrade !== "D") || previous.indexing === "index") {
      throw new Error(`${date} D/noindex başlangıç kaydı uyuşmuyor: ${review.slug}`);
    }

    const sources = [...new Map([...(previous.sources ?? []), ...reviewSources(review)].map(source => [source.url, source])).values()];
    routes.set(review.slug, {
      ...previous,
      confidence: "C",
      qualityGrade: "C",
      indexing: "hold",
      updatedAt: date,
      researchedAt: date,
      fish: review.fish.map(fish => fish.name),
      methods: [],
      baits: [],
      vehicleAccess: "Kontrol edilmeli",
      camping: "Kontrol edilmeli",
      amenities: [],
      accommodationOptions: [],
      summary: `${review.identityAndSpecies} ${review.access}`,
      verification: `${review.evidenceLevel}. ${review.access}`,
      navigationNote: "Harita pini su kütlesinin genel konumudur; kamusal kıyı girişi veya olta atış noktası değildir.",
      navigationVerified: false,
      transport: review.transport,
      shoreProfile: review.shoreProfile,
      crowdNote: "Güncel ziyaret ve av yoğunluğu ölçülmedi; kıyı koşulları yerinde ayrıca doğrulanmalıdır.",
      longIntro: [review.identityAndSpecies, review.law],
      cautions: [review.risk, review.access, "Güncel resmî karar, levha ve koruma/işletme sınırlarını kontrol edin."],
      planningNotes: [review.law, review.access],
      seasonalNotes: ["Tür kaydı güncel bolluk, av dönemi veya belirli kıyıda av izni güvencesi değildir."],
      researchStatus: "Suya özgü balık türü doğrulandı; olta erişimi ve yerel hukuk teyit bekliyor",
      researchSummary: `${review.identityAndSpecies} ${review.access} ${review.law}`,
      sources,
      fishEvidence: review.fish.map(fish => ({
        ...fish,
        evidenceLevel: review.evidenceLevel,
        sourceLabel: review.speciesSource.label,
        sourceUrl: review.speciesSource.url,
        note: review.speciesSource.note,
      })),
      accessEvidence: review.contextSources.map(context => ({
        label: context.label,
        value: "Kimlik, ziyaret veya koruma bağlamı; olta izni değildir",
        sourceUrl: context.url,
        note: context.note,
      })),
      qualityAssessment: {
        model: "expanded-v2",
        reviewedAt: date,
        identityVerified: true,
        speciesRouteSpecific: true,
        currentLawResolved: false,
        safePublicAccessVerified: false,
        independentStrongFamilies: [review.family],
        localContentVerified: false,
        fieldOrEquivalentVerified: false,
        unresolvedRisks: [review.access, review.law],
      },
      confidenceProfile: {
        model: "evidence-v1",
        overall: "C",
        reviewedAt: date,
        identity: { level: "strong", label: "Su kimliği resmî/kurumsal kaynakla eşleşti", note: review.identityAndSpecies },
        species: { level: "strong", label: review.evidenceLevel, note: review.speciesSource.note },
        legal: { level: "partial", label: "Ulusal kurallar belli, yerel sınır teyitsiz", note: review.law },
        access: { level: "unverified", label: "Olta kıyısı teyitsiz", note: review.access },
        field: { level: "unverified", label: "Saha teyidi yok", note: review.risk },
      },
    });
  }
}
