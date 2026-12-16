import type { EnrichedMera, ResearchSource } from "./meralar-tumu-core";

const date = "2026-12-16";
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
    "slug": "ulusal-usak-kucukler-baraj-golu",
    "lat": 38.868889,
    "lng": 29.618056,
    "distanceKmFromIstanbulCenter": 244.049,
    "identityAndSpecies": "Küçükler Barajı: Zafer Kalkınma Ajansı saha envanteri sazan ve gümüşi havuz balığı kaydı verir. Geçmiş saha verisi güncel stok garantisi değildir.",
    "access": "İçme suyu havzası olduğu için üretime kapalı; içme suyu alma alanı ve havza koruma sınırları doğrulanmadı. Kamusal olta kıyısı teyit edilmeden av planı yapılmamalıdır.",
    "law": "6/2 ve 2025/12 ile 2026/26 değişiklikleri; yerel kısıtlar, işletme ve koruma alanları ayrıca teyit edilmelidir. İçme suyu havzası olduğu için üretime kapalı; içme suyu alma alanı ve havza koruma sınırları doğrulanmadı.",
    "risk": "Su seviyesi değişebilir, çamurlu ve dik şevlerde kayma ve boğulma riski vardır; set, savak ve kapalı alanlara girmeyin.",
    "transport": "Küçükler Barajı genel su konumu saha envanterinden; giriş noktası değildir. İçme suyu havzası olduğu için üretime kapalı; içme suyu alma alanı ve havza koruma sınırları doğrulanmadı. Kamusal olta kıyısı teyit edilmeden av planı yapılmamalıdır.",
    "shoreProfile": "Su seviyesi değişebilir, çamurlu ve dik şevlerde kayma ve boğulma riski vardır; set, savak ve kapalı alanlara girmeyin. İçme suyu havzası olduğu için üretime kapalı; içme suyu alma alanı ve havza koruma sınırları doğrulanmadı. Kamusal olta kıyısı teyit edilmeden av planı yapılmamalıdır.",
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
      "label": "Zafer Kalkınma Ajansı — Küçükler Barajı saha envanteri",
      "url": "https://dokuman.zafer.gov.tr/uiassets/filemanagement/B%C4%B0LG%C4%B0BANKASI/usak/usak-afyon-su-urunleri-kapasitesinin-belirlenmesi.pdf#page=149",
      "note": "Küçükler Barajı: Zafer Kalkınma Ajansı saha envanteri sazan ve gümüşi havuz balığı kaydı verir. Geçmiş saha verisi güncel stok garantisi değildir."
    },
    "contextSources": [
      {
        "label": "ÇŞİDB — Gediz Havzası planı",
        "url": "https://webdosya.csb.gov.tr/db/scd/icerikler/ged-z-nhyp-scd-raporu-20190808111349.pdf#page=70",
        "note": "Uşak içme suyu barajı."
      }
    ],
    "evidenceLevel": "Suya özgü kurumsal tür kaydı",
    "family": "Zafer Kalkınma Ajansı"
  },
  {
    "slug": "ankara-500km-usak-dumenler-goleti",
    "lat": 38.8425,
    "lng": 29.821667,
    "distanceKmFromIstanbulCenter": 251.318,
    "identityAndSpecies": "Dümenler Göleti: Zafer Kalkınma Ajansı saha envanteri sazan ve gümüşi havuz balığı kaydı verir. Geçmiş saha verisi güncel stok garantisi değildir.",
    "access": "2018 tarihli kiralama bildirimi var; güncel av hakkı doğrulanmadı. Kamusal olta kıyısı teyit edilmeden av planı yapılmamalıdır.",
    "law": "6/2 ve 2025/12 ile 2026/26 değişiklikleri; yerel kısıtlar, işletme ve koruma alanları ayrıca teyit edilmelidir. 2018 tarihli kiralama bildirimi var; güncel av hakkı doğrulanmadı.",
    "risk": "Su seviyesi değişebilir, çamurlu ve dik şevlerde kayma ve boğulma riski vardır; set, savak ve kapalı alanlara girmeyin.",
    "transport": "Dümenler Göleti genel su konumu saha envanterinden; giriş noktası değildir. 2018 tarihli kiralama bildirimi var; güncel av hakkı doğrulanmadı. Kamusal olta kıyısı teyit edilmeden av planı yapılmamalıdır.",
    "shoreProfile": "Su seviyesi değişebilir, çamurlu ve dik şevlerde kayma ve boğulma riski vardır; set, savak ve kapalı alanlara girmeyin. 2018 tarihli kiralama bildirimi var; güncel av hakkı doğrulanmadı. Kamusal olta kıyısı teyit edilmeden av planı yapılmamalıdır.",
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
      "label": "Zafer Kalkınma Ajansı — Dümenler Göleti saha envanteri",
      "url": "https://dokuman.zafer.gov.tr/uiassets/filemanagement/B%C4%B0LG%C4%B0BANKASI/usak/usak-afyon-su-urunleri-kapasitesinin-belirlenmesi.pdf#page=139",
      "note": "Dümenler Göleti: Zafer Kalkınma Ajansı saha envanteri sazan ve gümüşi havuz balığı kaydı verir. Geçmiş saha verisi güncel stok garantisi değildir."
    },
    "contextSources": [
      {
        "label": "Uşak İl Kültür ve Turizm Müdürlüğü — mesire yerleri",
        "url": "https://usak.ktb.gov.tr/TR-75315/mesire-yerleri.html",
        "note": "Banaz Dümenler göleti adıyla yer alır."
      },
      {
        "label": "2018 kiralama bildirimi (tarihsel)",
        "url": "https://haber.suforumu.com/usak-ili-icin-su-urunleri-avlanma-zamanlari-ve-uyulmasi-gereken-kurallar/",
        "note": "Dümenler projeye dayalı kiralama kaydı; güncel izin olarak kullanılmaz."
      }
    ],
    "evidenceLevel": "Suya özgü kurumsal tür kaydı",
    "family": "Zafer Kalkınma Ajansı"
  },
  {
    "slug": "ulusal-usak-ahmetler-baraj-golu",
    "lat": 38.410556,
    "lng": 29.093889,
    "distanceKmFromIstanbulCenter": 289.014,
    "identityAndSpecies": "Ahmetler Göleti: Zafer Kalkınma Ajansı saha envanteri sazan ve gümüşi havuz balığı kaydı verir. Geçmiş saha verisi güncel stok garantisi değildir.",
    "access": "Sulama kotu değişir; işletme ve kamusal olta kıyısı doğrulanmadı. Kamusal olta kıyısı teyit edilmeden av planı yapılmamalıdır.",
    "law": "6/2 ve 2025/12 ile 2026/26 değişiklikleri; yerel kısıtlar, işletme ve koruma alanları ayrıca teyit edilmelidir. Sulama kotu değişir; işletme ve kamusal olta kıyısı doğrulanmadı.",
    "risk": "Su seviyesi değişebilir, çamurlu ve dik şevlerde kayma ve boğulma riski vardır; set, savak ve kapalı alanlara girmeyin.",
    "transport": "Ahmetler Göleti genel su konumu saha envanterinden; giriş noktası değildir. Sulama kotu değişir; işletme ve kamusal olta kıyısı doğrulanmadı. Kamusal olta kıyısı teyit edilmeden av planı yapılmamalıdır.",
    "shoreProfile": "Su seviyesi değişebilir, çamurlu ve dik şevlerde kayma ve boğulma riski vardır; set, savak ve kapalı alanlara girmeyin. Sulama kotu değişir; işletme ve kamusal olta kıyısı doğrulanmadı. Kamusal olta kıyısı teyit edilmeden av planı yapılmamalıdır.",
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
      "label": "Zafer Kalkınma Ajansı — Ahmetler Göleti saha envanteri",
      "url": "https://dokuman.zafer.gov.tr/uiassets/filemanagement/B%C4%B0LG%C4%B0BANKASI/usak/usak-afyon-su-urunleri-kapasitesinin-belirlenmesi.pdf#page=153",
      "note": "Ahmetler Göleti: Zafer Kalkınma Ajansı saha envanteri sazan ve gümüşi havuz balığı kaydı verir. Geçmiş saha verisi güncel stok garantisi değildir."
    },
    "contextSources": [
      {
        "label": "Eşme Kaymakamlığı — İlçe Tarım",
        "url": "https://esme.gov.tr/ilce-tarim-mudurlugu",
        "note": "Eşme göletlerinin genel idari bağlamı."
      }
    ],
    "evidenceLevel": "Suya özgü kurumsal tür kaydı",
    "family": "Zafer Kalkınma Ajansı"
  }
];

function reviewSources(review: Review): ResearchSource[] {
  return [review.speciesSource, ...review.contextSources, ...nationalRules];
}

export const promotionDecisions20261216 = reviews.map(review => ({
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

export function applyDailyAvlakQuality20261216(routes: Map<string, EnrichedMera>): void {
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
