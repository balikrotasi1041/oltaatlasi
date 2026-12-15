import type { EnrichedMera, ResearchSource } from "./meralar-tumu-core";

const date = "2026-12-15";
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
    "slug": "ankara-500km-usak-yesilkavak-goleti",
    "distanceKmFromIstanbulCenter": 301.096,
    "identityAndSpecies": "Yeşilkavak için sazan ve Carassius gibelio kayıtlı; rekreasyon potansiyeli geçmiş saha çalışmasıdır.",
    "access": "Kamusal olta kıyısı ve işletme statüsü henüz doğrulanmadı; av planı yapılmamalıdır.",
    "law": "6/2 ulusal kuralları ve güncel il/ilçe kiralama, koruma ve erişim kararları doğrulanmalıdır.",
    "risk": "Sulama suyu kotu değişebilir; set, savak ve eğimli çamurlu kıyılardan uzak durun.",
    "transport": "Yeşilkavak Göleti harita pini suyun genel konumudur; giriş ve atış noktası teyidi bulunmadığından rota navigasyon amacıyla kullanılmamalıdır.",
    "shoreProfile": "Bu sulama göletinde kıyı zemini ve güncel su kotu ölçülmedi. Set ve savak çevresi, özel arazi ve dik şevler rota dışıdır. Kamusal olta kıyısı ve işletme statüsü henüz doğrulanmadı; av planı yapılmamalıdır.",
    "fish": [
      {
        "name": "Gümüşi havuz balığı",
        "scientificName": "Carassius gibelio"
      },
      {
        "name": "Sazan",
        "scientificName": "Cyprinus carpio"
      }
    ],
    "speciesSource": {
      "label": "Zafer Kalkınma Ajansı — Yeşilkavak saha envanteri",
      "url": "https://dokuman.zafer.gov.tr/uiassets/filemanagement/B%C4%B0LG%C4%B0BANKASI/usak/usak-afyon-su-urunleri-kapasitesinin-belirlenmesi.pdf#page=169",
      "note": "Yeşilkavak için sazan ve Carassius gibelio kayıtlı; rekreasyon potansiyeli geçmiş saha çalışmasıdır."
    },
    "contextSources": [
      {
        "label": "Eşme Kaymakamlığı — İlçe Tarım Müdürlüğü",
        "url": "https://esme.gov.tr/ilce-tarim-mudurlugu",
        "note": "2016 yılı gölet bazlı sazan balıklandırma kayıtları."
      }
    ],
    "evidenceLevel": "Suya özgü kurumsal tür kaydı",
    "family": "Zafer Kalkınma Ajansı"
  },
  {
    "slug": "ankara-500km-usak-alahabali-goleti",
    "distanceKmFromIstanbulCenter": 281.484,
    "identityAndSpecies": "2008 Alahabalı Göleti Carassius gibelio tür kaydı.",
    "access": "Kamusal olta kıyısı ve işletme statüsü henüz doğrulanmadı; av planı yapılmamalıdır.",
    "law": "6/2 ulusal kuralları ve güncel il/ilçe kiralama, koruma ve erişim kararları doğrulanmalıdır. İçme suyu alma noktasına 300 m içinde avcılık yasaktır; koruma sınırı belirsizdir.",
    "risk": "Sulama suyu kotu değişebilir; set, savak ve eğimli çamurlu kıyılardan uzak durun.",
    "transport": "Alahabalı Göleti harita pini suyun genel konumudur; giriş ve atış noktası teyidi bulunmadığından rota navigasyon amacıyla kullanılmamalıdır.",
    "shoreProfile": "Bu sulama göletinde kıyı zemini ve güncel su kotu ölçülmedi. Set ve savak çevresi, özel arazi ve dik şevler rota dışıdır. Kamusal olta kıyısı ve işletme statüsü henüz doğrulanmadı; av planı yapılmamalıdır.",
    "fish": [
      {
        "name": "Gümüşi havuz balığı",
        "scientificName": "Carassius gibelio"
      }
    ],
    "speciesSource": {
      "label": "Uşak 2023 Çevre Durum Raporu",
      "url": "https://webdosya.csb.gov.tr/db/ced/icerikler/usak_icdr-2023-20240909145702.pdf#page=199",
      "note": "2008 Alahabalı Göleti Carassius gibelio tür kaydı."
    },
    "contextSources": [
      {
        "label": "Eşme Kaymakamlığı — İlçe Tarım Müdürlüğü",
        "url": "https://esme.gov.tr/ilce-tarim-mudurlugu",
        "note": "2016 yılı gölet bazlı sazan balıklandırma kayıtları."
      },
      {
        "label": "Uşak 2020 Çevre Durum Raporu",
        "url": "https://webdosya.csb.gov.tr/db/ced/icerikler/2020_usak_il_cevre_durum_raporu-20210929160257.pdf#page=26",
        "note": "Alahabalı Göleti içme suyu ve sulama amacıyla kayıtlı."
      }
    ],
    "evidenceLevel": "Suya özgü kurumsal tür kaydı",
    "family": "ÇŞİDB"
  },
  {
    "slug": "ankara-500km-usak-poslu-goleti",
    "distanceKmFromIstanbulCenter": 303.078,
    "identityAndSpecies": "Poslu Göleti için sazan ve Carassius gibelio kayıtlı.",
    "access": "Kamusal olta kıyısı ve işletme statüsü henüz doğrulanmadı; av planı yapılmamalıdır.",
    "law": "6/2 ulusal kuralları ve güncel il/ilçe kiralama, koruma ve erişim kararları doğrulanmalıdır.",
    "risk": "Sulama suyu kotu değişebilir; set, savak ve eğimli çamurlu kıyılardan uzak durun.",
    "transport": "Poslu Göleti harita pini suyun genel konumudur; giriş ve atış noktası teyidi bulunmadığından rota navigasyon amacıyla kullanılmamalıdır.",
    "shoreProfile": "Bu sulama göletinde kıyı zemini ve güncel su kotu ölçülmedi. Set ve savak çevresi, özel arazi ve dik şevler rota dışıdır. Kamusal olta kıyısı ve işletme statüsü henüz doğrulanmadı; av planı yapılmamalıdır.",
    "fish": [
      {
        "name": "Gümüşi havuz balığı",
        "scientificName": "Carassius gibelio"
      },
      {
        "name": "Sazan",
        "scientificName": "Cyprinus carpio"
      }
    ],
    "speciesSource": {
      "label": "Zafer Kalkınma Ajansı — Poslu saha envanteri",
      "url": "https://dokuman.zafer.gov.tr/uiassets/filemanagement/B%C4%B0LG%C4%B0BANKASI/usak/usak-afyon-su-urunleri-kapasitesinin-belirlenmesi.pdf#page=163",
      "note": "Poslu Göleti için sazan ve Carassius gibelio kayıtlı."
    },
    "contextSources": [
      {
        "label": "Eşme Kaymakamlığı — İlçe Tarım Müdürlüğü",
        "url": "https://esme.gov.tr/ilce-tarim-mudurlugu",
        "note": "2016 yılı gölet bazlı sazan balıklandırma kayıtları."
      },
      {
        "label": "Eşme Kaymakamlığı — Göletler",
        "url": "https://www.esme.gov.tr/goletler",
        "note": "Poslu ayrı bir sulama göleti olarak kayıtlı."
      }
    ],
    "evidenceLevel": "Suya özgü kurumsal tür kaydı",
    "family": "Zafer Kalkınma Ajansı"
  }
];

function reviewSources(review: Review): ResearchSource[] {
  return [review.speciesSource, ...review.contextSources, ...nationalRules];
}

export const promotionDecisions20261215 = reviews.map(review => ({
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

export function applyDailyAvlakQuality20261215(routes: Map<string, EnrichedMera>): void {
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
