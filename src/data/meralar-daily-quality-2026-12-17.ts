import type { EnrichedMera, ResearchSource } from "./meralar-tumu-core";

const date = "2026-12-17";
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
    "slug": "ankara-500km-usak-banaz-cayi",
    "lat": 38.662222,
    "lng": 29.732778,
    "distanceKmFromIstanbulCenter": 268.692,
    "identityAndSpecies": "Banaz Çayı: Susuz Köyü kesiminde sazan ve tatlı su kefali saha kaydı. Geçmiş kayıt güncel stok garantisi değildir.",
    "access": "Akarsu boyunca özel mülkiyet, tesis ve yerel av sınırı teyit edilmedi. Kamusal olta kıyısı teyit edilmeden av planı yapılmamalıdır.",
    "law": "6/2 ve 2025/12 ile 2026/26 değişiklikleri; yerel kısıtlar, işletme ve koruma alanları ayrıca teyit edilmelidir.",
    "risk": "Su seviyesi değişebilir, akıntı, çamurlu ve dik şevlerde kayma ve boğulma riski vardır; suya girmeyin.",
    "transport": "Banaz Çayı genel su konumu; giriş noktası değildir. Akarsu boyunca özel mülkiyet, tesis ve yerel av sınırı teyit edilmedi. Kamusal olta kıyısı teyit edilmeden av planı yapılmamalıdır.",
    "shoreProfile": "Su seviyesi değişebilir, akıntı, çamurlu ve dik şevlerde kayma ve boğulma riski vardır; suya girmeyin. Akarsu boyunca özel mülkiyet, tesis ve yerel av sınırı teyit edilmedi. Kamusal olta kıyısı teyit edilmeden av planı yapılmamalıdır.",
    "fish": [
      {
        "name": "Sazan",
        "scientificName": "Cyprinus carpio"
      },
      {
        "name": "Tatlı su kefali",
        "scientificName": "Squalius cephalus"
      }
    ],
    "speciesSource": {
      "label": "Zafer Kalkınma Ajansı — Banaz Çayı Susuz örneklemesi",
      "url": "https://dokuman.zafer.gov.tr/uiassets/filemanagement/B%C4%B0LG%C4%B0BANKASI/usak/usak-afyon-su-urunleri-kapasitesinin-belirlenmesi.pdf#page=90",
      "note": "Susuz Köyü kesiminde sazan ve tatlı su kefali saha kaydı."
    },
    "contextSources": [
      {
        "label": "Uşak ili balık faunası",
        "url": "https://arastirma.tarimorman.gov.tr/sarem/Belgeler/PdfDosyalar/U%C5%9Fak%20%C4%B0li%20Bal%C4%B1k%20Faunas%C4%B1.pdf#page=18",
        "note": "Banaz Çayı suya özgü fauna bağlamı."
      }
    ],
    "evidenceLevel": "Suya özgü tarihli tür kaydı",
    "family": "Zafer Kalkınma Ajansı"
  },
  {
    "slug": "ankara-500km-usak-karaahmetli-goleti",
    "lat": 38.2518264,
    "lng": 28.949562,
    "distanceKmFromIstanbulCenter": 306.505,
    "identityAndSpecies": "Karaahmetli Göleti: 2016 olayında sazan ve yayın balığı bildirildi; güncel stok ve su kalitesi belirsiz. Geçmiş kayıt güncel stok garantisi değildir.",
    "access": "Geçmiş toplu balık ölümü nedeniyle güncel su kalitesi ve stok ayrıca doğrulanmalı. Kamusal olta kıyısı teyit edilmeden av planı yapılmamalıdır.",
    "law": "6/2 ve 2025/12 ile 2026/26 değişiklikleri; yerel kısıtlar, işletme ve koruma alanları ayrıca teyit edilmelidir.",
    "risk": "Su seviyesi değişebilir, akıntı, çamurlu ve dik şevlerde kayma ve boğulma riski vardır; suya girmeyin.",
    "transport": "Karaahmetli Göleti genel su konumu; giriş noktası değildir. Geçmiş toplu balık ölümü nedeniyle güncel su kalitesi ve stok ayrıca doğrulanmalı. Kamusal olta kıyısı teyit edilmeden av planı yapılmamalıdır.",
    "shoreProfile": "Su seviyesi değişebilir, akıntı, çamurlu ve dik şevlerde kayma ve boğulma riski vardır; suya girmeyin. Geçmiş toplu balık ölümü nedeniyle güncel su kalitesi ve stok ayrıca doğrulanmalı. Kamusal olta kıyısı teyit edilmeden av planı yapılmamalıdır.",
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
      "label": "Uşakport — 2016 balık ölümü haberi",
      "url": "https://www.usakport.com.tr/usakta-binlerce-balik-olu-olarak-karaya-vurdu",
      "note": "2016 olayında sazan ve yayın balığı bildirildi; güncel stok ve su kalitesi belirsiz."
    },
    "contextSources": [
      {
        "label": "Eşme Kaymakamlığı — Göletler",
        "url": "https://www.esme.gov.tr/goletler/",
        "note": "Karaahmetli Köyü Sorkun sulama göleti kimliği."
      }
    ],
    "evidenceLevel": "Suya özgü tarihli tür kaydı",
    "family": "Eşme Kaymakamlığı"
  },
  {
    "slug": "ulusal-usak-guneykoy-baraj-golu",
    "lat": 38.38958333,
    "lng": 28.862,
    "distanceKmFromIstanbulCenter": 291.347,
    "identityAndSpecies": "Güneyköy Göleti: Güneyköy Göleti için 2008 Carassius gibelio tür kaydı. Geçmiş kayıt güncel stok garantisi değildir.",
    "access": "İşletme ve kamusal olta kıyısı doğrulanmadı. Kamusal olta kıyısı teyit edilmeden av planı yapılmamalıdır.",
    "law": "6/2 ve 2025/12 ile 2026/26 değişiklikleri; yerel kısıtlar, işletme ve koruma alanları ayrıca teyit edilmelidir.",
    "risk": "Su seviyesi değişebilir, akıntı, çamurlu ve dik şevlerde kayma ve boğulma riski vardır; suya girmeyin.",
    "transport": "Güneyköy Göleti genel su konumu; giriş noktası değildir. İşletme ve kamusal olta kıyısı doğrulanmadı. Kamusal olta kıyısı teyit edilmeden av planı yapılmamalıdır.",
    "shoreProfile": "Su seviyesi değişebilir, akıntı, çamurlu ve dik şevlerde kayma ve boğulma riski vardır; suya girmeyin. İşletme ve kamusal olta kıyısı doğrulanmadı. Kamusal olta kıyısı teyit edilmeden av planı yapılmamalıdır.",
    "fish": [
      {
        "name": "Gümüşi havuz balığı",
        "scientificName": "Carassius gibelio"
      }
    ],
    "speciesSource": {
      "label": "Uşak İl Çevre Durum Raporu 2023",
      "url": "https://webdosya.csb.gov.tr/db/ced/icerikler/usak_icdr-2023-20240909145702.pdf#page=199",
      "note": "Güneyköy Göleti için 2008 Carassius gibelio tür kaydı."
    },
    "contextSources": [
      {
        "label": "Eşme Kaymakamlığı — Göletler",
        "url": "https://www.esme.gov.tr/goletler",
        "note": "Güneyköy, Koca Deresi ve yağmur suyu beslemeli sulama göleti."
      },
      {
        "label": "Akademik sucul böcek saha araştırması",
        "url": "https://www.researchgate.net/publication/317065766_Research_of_aquatic_Coleoptera_fauna_of_The_Inner_Western_Anatolia_Part_-_I_Adephaga",
        "note": "2007 Güneyköy Göleti örnekleme konumu; genel pin."
      }
    ],
    "evidenceLevel": "Suya özgü tarihli tür kaydı",
    "family": "ÇŞİDB"
  }
];

function reviewSources(review: Review): ResearchSource[] {
  return [review.speciesSource, ...review.contextSources, ...nationalRules];
}

export const promotionDecisions20261217 = reviews.map(review => ({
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

export function applyDailyAvlakQuality20261217(routes: Map<string, EnrichedMera>): void {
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
