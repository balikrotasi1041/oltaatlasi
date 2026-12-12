import type { EnrichedMera, ResearchSource } from "./meralar-tumu-core";

const date = "2026-12-12";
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
    "slug": "ankara-500km-bolu-sunnet-golu",
    "distanceKmFromIstanbulCenter": 178.974,
    "identityAndSpecies": "DKMP park profili gölde sazan ve kadife bulunduğunu ve balık tutma yasağını kaydeder.",
    "access": "Av planı yapılmamalıdır. Yürüyüş ve seyir alanlarında görevli uyarılarına uyun.",
    "law": "6/2 Ek 4 Sünnet Gölü’nü tamamen yasak içsular arasında listeler.",
    "risk": "Su kenarındaki kaygan, eğimli veya buzlu zeminlerden uzak durun. Koruma sınırlarına uyun.",
    "transport": "Sünnet Gölü, Göynük / Bolu çevresindeki ziyaretçi girişleri genel yaklaşım referansıdır. Harita pini su konumudur; kıyı girişi olarak kullanılmamalıdır. Giriş ve yol koşulları yerinde kontrol edilmelidir.",
    "shoreProfile": "Park veya göl çevresindeki ziyaretçi kullanımı, bütün kıyının avlanabilir olduğunu göstermez. Kaygan kenarlardan, koruma bölgelerinden ve işaretli sınırdan uzak durun. Av planı yapılmamalıdır. Yürüyüş ve seyir alanlarında görevli uyarılarına uyun.",
    "fish": [
      {
        "name": "Sazan",
        "scientificName": "Cyprinus carpio"
      },
      {
        "name": "Kadife",
        "scientificName": "Tinca tinca"
      }
    ],
    "speciesSource": {
      "label": "DKMP — Sünnet Gölü, Göynük / Bolu",
      "url": "https://ekotaban.tarimorman.gov.tr/alan/372",
      "note": "DKMP park profili gölde sazan ve kadife bulunduğunu ve balık tutma yasağını kaydeder."
    },
    "contextSources": [
      {
        "label": "6/2 — Ek 4 yer yasakları",
        "url": "https://www.resmigazete.gov.tr/eskiler/2024/08/20240811-4-1.pdf",
        "note": "Sünnet Gölü tamamen yasak içsu listesinde."
      }
    ],
    "evidenceLevel": "Suya özgü DKMP tür kaydı",
    "family": "Doğa Koruma ve Milli Parklar Genel Müdürlüğü"
  },
  {
    "slug": "ankara-500km-amasya-borabay-golu",
    "distanceKmFromIstanbulCenter": 603.31,
    "identityAndSpecies": "DKMP gölde sazan ve yayın bulunduğunu belirtir. Kültür Portalı 14 Eylül 2026 güncellenen sayfasında sportif oltayı kaydeder.",
    "access": "Parkın genel ziyareti belgeli; yerel av kıyısı ve güncel işletme koşulları araştırılıyor.",
    "law": "Güncel koruma planındaki oltaya ayrılmış kıyı sınırı ayrıca teyit edilmelidir.",
    "risk": "Su kenarındaki kaygan, eğimli veya buzlu zeminlerden uzak durun. Koruma sınırlarına uyun.",
    "transport": "Boraboy Gölü, Taşova / Amasya çevresindeki ziyaretçi girişleri genel yaklaşım referansıdır. Harita pini su konumudur; kıyı girişi olarak kullanılmamalıdır. Giriş ve yol koşulları yerinde kontrol edilmelidir.",
    "shoreProfile": "Park veya göl çevresindeki ziyaretçi kullanımı, bütün kıyının avlanabilir olduğunu göstermez. Kaygan kenarlardan, koruma bölgelerinden ve işaretli sınırdan uzak durun. Parkın genel ziyareti belgeli; yerel av kıyısı ve güncel işletme koşulları araştırılıyor.",
    "fish": [
      {
        "name": "Sazan",
        "scientificName": "Cyprinus carpio"
      },
      {
        "name": "Yayın",
        "scientificName": "Silurus glanis"
      }
    ],
    "speciesSource": {
      "label": "DKMP — Boraboy Gölü, Taşova / Amasya",
      "url": "https://ekotaban.tarimorman.gov.tr/tr/Harita/Alan?id=241",
      "note": "DKMP gölde sazan ve yayın bulunduğunu belirtir. Kültür Portalı 14 Eylül 2026 güncellenen sayfasında sportif oltayı kaydeder."
    },
    "contextSources": [
      {
        "label": "Kültür Portalı — sportif olta balıkçılığı",
        "url": "https://www.kulturportali.gov.tr/turkiye/amasya/turizmaktiviteleri/sportif-olta-balikciligi-boraboy-golu",
        "note": "14 Eylül 2026 güncellemesi sportif olta etkinliğini listeler."
      }
    ],
    "evidenceLevel": "Suya özgü DKMP tür kaydı",
    "family": "Doğa Koruma ve Milli Parklar Genel Müdürlüğü"
  },
  {
    "slug": "ulusal-trabzon-sera-golu",
    "distanceKmFromIstanbulCenter": 892.084,
    "identityAndSpecies": "DKMP göle 1981 yılında aynalı sazan salındığını kaydeder. Bu tarihli balıklandırma güncel stok ölçümü değildir.",
    "access": "Kıyıda görevli izni ve avlanabilir yer belirlenmeden av planı yapılmamalıdır.",
    "law": "Park profili olta için görevli izni alınabileceğini belirtir. Güncel yerel koşul ve kıyı sınırı teyit bekliyor.",
    "risk": "Su kenarındaki kaygan, eğimli veya buzlu zeminlerden uzak durun. Koruma sınırlarına uyun.",
    "transport": "Sera Gölü, Akçaabat / Trabzon çevresindeki ziyaretçi girişleri genel yaklaşım referansıdır. Harita pini su konumudur; kıyı girişi olarak kullanılmamalıdır. Giriş ve yol koşulları yerinde kontrol edilmelidir.",
    "shoreProfile": "Park veya göl çevresindeki ziyaretçi kullanımı, bütün kıyının avlanabilir olduğunu göstermez. Kaygan kenarlardan, koruma bölgelerinden ve işaretli sınırdan uzak durun. Kıyıda görevli izni ve avlanabilir yer belirlenmeden av planı yapılmamalıdır.",
    "fish": [
      {
        "name": "Sazan",
        "scientificName": "Cyprinus carpio"
      }
    ],
    "speciesSource": {
      "label": "DKMP — Sera Gölü, Akçaabat / Trabzon",
      "url": "https://ekotaban.tarimorman.gov.tr/alan/358",
      "note": "DKMP göle 1981 yılında aynalı sazan salındığını kaydeder. Bu tarihli balıklandırma güncel stok ölçümü değildir."
    },
    "contextSources": [],
    "evidenceLevel": "Suya özgü DKMP tür kaydı",
    "family": "Doğa Koruma ve Milli Parklar Genel Müdürlüğü"
  }
];

function reviewSources(review: Review): ResearchSource[] {
  return [review.speciesSource, ...review.contextSources, ...nationalRules];
}

export const promotionDecisions20261212 = reviews.map(review => ({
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

export function applyDailyAvlakQuality20261212(routes: Map<string, EnrichedMera>): void {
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
