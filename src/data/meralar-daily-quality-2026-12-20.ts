import type { EnrichedMera, ResearchSource } from "./meralar-tumu-core";

const date = "2026-12-20";
const nationalRules: ResearchSource[] = [
  {
    label: "Resmî Gazete — 6/2 Numaralı Amatör Su Ürünleri Avcılığı Tebliği",
    url: "https://www.resmigazete.gov.tr/eskiler/2024/08/20240811-4.htm",
    note: "2024/21 sayılı ana metin; içsuda tür, dönem, boy, miktar, takım ve alan hükümleri uygulanır. Tek başına belirli kıyıya erişim hakkı vermez.",
  },
  {
    label: "Tarım ve Orman Bakanlığı — 2025/12 değişikliği",
    url: "https://rize.tarimorman.gov.tr/Duyuru/311/",
    note: "6/2 Tebliği'nin 2025 değişikliği ana metinle birlikte değerlendirilir.",
  },
  {
    label: "Tarım ve Orman Bakanlığı — 2026/26 değişikliği",
    url: "https://rize.tarimorman.gov.tr/Sayfalar/Detay.aspx?Liste=Duyuru&OgeId=361",
    note: "16 Eylül 2026 değişikliği ana metin ve 2025 değişikliğiyle birlikte uygulanır.",
  },
];

type Fish = { name: string; scientificName: string };
type Review = {
  slug: string;
  lat: number;
  lng: number;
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
    "slug": "ulusal-ankara-akyar-baraj-golu",
    "lat": 40.6032566,
    "lng": 32.5847234,
    "distanceKmFromIstanbulCenter": 306.831,
    "identityAndSpecies": "Akyar Barajı: 12 Ağustos 2022 pullu sazan ve turna tür kaydı. Geçmiş kayıt güncel stok garantisi değildir.",
    "access": "İçme suyu havzası, özel koruma sınırı ve izinli kıyı ayrıca doğrulanmalı. Kamusal olta kıyısı teyit edilmeden av planı yapılmamalıdır.",
    "law": "6/2 ve 2025/12 ile 2026/26 değişiklikleri; yerel kısıtlar, işletme ve koruma alanları ayrıca teyit edilmelidir.",
    "risk": "Su seviyesi değişebilir, akıntı, çamurlu ve dik şevlerde kayma ve boğulma riski vardır; suya girmeyin.",
    "transport": "Akyar Barajı genel su konumu; giriş noktası değildir. İçme suyu havzası, özel koruma sınırı ve izinli kıyı ayrıca doğrulanmalı. Kamusal olta kıyısı teyit edilmeden av planı yapılmamalıdır.",
    "shoreProfile": "Su seviyesi değişebilir, akıntı, çamurlu ve dik şevlerde kayma ve boğulma riski vardır; suya girmeyin. İçme suyu havzası, özel koruma sınırı ve izinli kıyı ayrıca doğrulanmalı. Kamusal olta kıyısı teyit edilmeden av planı yapılmamalıdır.",
    "fish": [
      {
        "name": "Sazan",
        "scientificName": "Cyprinus carpio"
      },
      {
        "name": "Turna",
        "scientificName": "Esox lucius"
      }
    ],
    "speciesSource": {
      "label": "ABB — Akyar Barajı saha örneklemesi",
      "url": "https://s.ankara.bel.tr/files/2024/02/22/856f8c1a4b9ea4e6531331103fc36d08.pdf#page=145",
      "note": "12 Ağustos 2022 pullu sazan ve turna tür kaydı."
    },
    "contextSources": [
      {
        "label": "Ankara İl Tarım — kontrol teknesi",
        "url": "https://ankara.tarimorman.gov.tr/Haber/185/Kizilcahamam-Ve-Camlidere-Goletlerine-Yeni-Kontrol-Teknesi",
        "note": "Akyar Barajı denetim ve ticari av yasağı bağlamı."
      }
    ],
    "evidenceLevel": "Suya özgü tarihli tür kaydı",
    "family": "Ankara Büyükşehir Belediyesi"
  },
  {
    "slug": "ulusal-ankara-camlidere-baraj-golu",
    "lat": 40.4121062,
    "lng": 32.3444172,
    "distanceKmFromIstanbulCenter": 291.333,
    "identityAndSpecies": "Çamlıdere Barajı: 11 Temmuz 2023 turna ve tatlı su levreği kaydı; koordinat etiketleri ters olduğundan mevcut genel pin korunur. Geçmiş kayıt güncel stok garantisi değildir.",
    "access": "İçme suyu koruma planına göre izinli kıyı ve koruma kuşağı ayrıca teyit edilmeli. Kamusal olta kıyısı teyit edilmeden av planı yapılmamalıdır.",
    "law": "6/2 ve 2025/12 ile 2026/26 değişiklikleri; yerel kısıtlar, işletme ve koruma alanları ayrıca teyit edilmelidir.",
    "risk": "Su seviyesi değişebilir, akıntı, çamurlu ve dik şevlerde kayma ve boğulma riski vardır; suya girmeyin.",
    "transport": "Çamlıdere Barajı genel su konumu; giriş noktası değildir. İçme suyu koruma planına göre izinli kıyı ve koruma kuşağı ayrıca teyit edilmeli. Kamusal olta kıyısı teyit edilmeden av planı yapılmamalıdır.",
    "shoreProfile": "Su seviyesi değişebilir, akıntı, çamurlu ve dik şevlerde kayma ve boğulma riski vardır; suya girmeyin. İçme suyu koruma planına göre izinli kıyı ve koruma kuşağı ayrıca teyit edilmeli. Kamusal olta kıyısı teyit edilmeden av planı yapılmamalıdır.",
    "fish": [
      {
        "name": "Turna",
        "scientificName": "Esox lucius"
      },
      {
        "name": "Tatlı su levreği",
        "scientificName": "Perca fluviatilis"
      }
    ],
    "speciesSource": {
      "label": "ABB — Çamlıdere Barajı saha örneklemesi",
      "url": "https://s.ankara.bel.tr/files/2024/02/22/856f8c1a4b9ea4e6531331103fc36d08.pdf#page=74",
      "note": "11 Temmuz 2023 turna ve tatlı su levreği kaydı; koordinat etiketleri ters olduğundan mevcut genel pin korunur."
    },
    "contextSources": [
      {
        "label": "Tarım ve Orman Bakanlığı — özel koruma planı",
        "url": "https://www.tarimorman.gov.tr/SYGM/Sayfalar/Detay.aspx?Liste=Duyuru&OgeId=182",
        "note": "Çamlıdere ve Işıklı havzası özel hükümleri."
      }
    ],
    "evidenceLevel": "Suya özgü tarihli tür kaydı",
    "family": "Ankara Büyükşehir Belediyesi"
  },
  {
    "slug": "ulusal-ankara-kesikkopru-baraj-golu",
    "lat": 39.3347342,
    "lng": 33.4643462,
    "distanceKmFromIstanbulCenter": 424.076,
    "identityAndSpecies": "Kesikköprü Barajı: 15 Haziran 2021 sazan ve turna tür kaydı. Geçmiş kayıt güncel stok garantisi değildir.",
    "access": "İşletme, yerel kısıtlar ve kamusal olta kıyısı doğrulanmadı. Kamusal olta kıyısı teyit edilmeden av planı yapılmamalıdır.",
    "law": "6/2 ve 2025/12 ile 2026/26 değişiklikleri; yerel kısıtlar, işletme ve koruma alanları ayrıca teyit edilmelidir.",
    "risk": "Su seviyesi değişebilir, akıntı, çamurlu ve dik şevlerde kayma ve boğulma riski vardır; suya girmeyin.",
    "transport": "Kesikköprü Barajı genel su konumu; giriş noktası değildir. İşletme, yerel kısıtlar ve kamusal olta kıyısı doğrulanmadı. Kamusal olta kıyısı teyit edilmeden av planı yapılmamalıdır.",
    "shoreProfile": "Su seviyesi değişebilir, akıntı, çamurlu ve dik şevlerde kayma ve boğulma riski vardır; suya girmeyin. İşletme, yerel kısıtlar ve kamusal olta kıyısı doğrulanmadı. Kamusal olta kıyısı teyit edilmeden av planı yapılmamalıdır.",
    "fish": [
      {
        "name": "Sazan",
        "scientificName": "Cyprinus carpio"
      },
      {
        "name": "Turna",
        "scientificName": "Esox lucius"
      }
    ],
    "speciesSource": {
      "label": "ABB — Kesikköprü Barajı saha örneklemesi",
      "url": "https://s.ankara.bel.tr/files/2024/02/22/856f8c1a4b9ea4e6531331103fc36d08.pdf#page=45",
      "note": "15 Haziran 2021 sazan ve turna tür kaydı."
    },
    "contextSources": [
      {
        "label": "Ankara İl Tarım — sazan balıklandırması",
        "url": "https://ankara.tarimorman.gov.tr/Haber/462/Ankara-Goletleri-Milyonlarca-Yavru-Sazanla-Bereketleniyor",
        "note": "Kesikköprü Baraj Gölü 250 bin yavru sazan salımı."
      }
    ],
    "evidenceLevel": "Suya özgü tarihli tür kaydı",
    "family": "Ankara Büyükşehir Belediyesi"
  }
];

function reviewSources(review: Review): ResearchSource[] {
  return [review.speciesSource, ...review.contextSources, ...nationalRules];
}

export const promotionDecisions20261220 = reviews.map(review => ({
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

export function applyDailyAvlakQuality20261220(routes: Map<string, EnrichedMera>): void {
  for (const review of reviews) {
    const previous = routes.get(review.slug);
    if (!previous || previous.confidence !== "D" || (previous.qualityGrade && previous.qualityGrade !== "D") || previous.indexing === "index") {
      throw new Error(`${date} D/noindex başlangıç kaydı uyuşmuyor: ${review.slug}`);
    }

    const sources = [...new Map([...(previous.sources ?? []), ...reviewSources(review)].map(source => [source.url, source])).values()];
    routes.set(review.slug, {
      ...previous,
      lat: review.lat,
      lng: review.lng,
      locationPrecision: "Genel bölge",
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
