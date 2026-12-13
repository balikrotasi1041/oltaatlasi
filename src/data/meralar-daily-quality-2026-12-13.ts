import type { EnrichedMera, ResearchSource } from "./meralar-tumu-core";

const date = "2026-12-13";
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
    "slug": "ankara-500km-usak-ucpinar-goleti",
    "distanceKmFromIstanbulCenter": 282.068,
    "identityAndSpecies": "Üçpınar’da sazan balıklandırması ve gümüşi havuz balığı saha araştırması.",
    "access": "Kamusal olta kıyısı ve güncel işletme izni doğrulanmadı; av planı yapılmamalıdır.",
    "law": "6/2 kuralları uygulanır. Güncel kiralama, üretim ve kıyı erişimi statüsü teyit bekliyor.",
    "risk": "Set, savak, çamurlu ve eğimli kıyıya yaklaşmayın. Belirsiz erişimde avlanmayın.",
    "transport": "Üçpınar Göleti harita pini suyun genel konumudur. Geçerli kamusal giriş doğrulanmadığı için rota navigasyon amacıyla kullanılmamalıdır.",
    "shoreProfile": "Su varlığına özgü tarihli araştırma vardır. Kıyı ve işletme sınırları yerinde ve idareden teyit bekliyor.",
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
      "label": "SAREM — Uşak ili balık faunası",
      "url": "https://arastirma.tarimorman.gov.tr/sarem/Belgeler/PdfDosyalar/U%C5%9Fak%20%C4%B0li%20Bal%C4%B1k%20Faunas%C4%B1.pdf#page=69",
      "note": "Üçpınar’da sazan balıklandırması ve gümüşi havuz balığı saha araştırması."
    },
    "contextSources": [
      {
        "label": "Uşak İl Tarım — tür ve dönem kısıtları",
        "url": "https://usak.tarimorman.gov.tr/Sayfalar/Detay.aspx?TermId=75e4c318-41ca-41af-939c-a5f9ed498c10&TermSetId=b3cf7237-6ff8-4b42-9dd4-52b1ba318b06&TermStoreId=368e785b-af33-487d-a98d-c11d5495130b&UrlSuffix=462%2FIlimizde-Su-Urunleri-Avciligi-Ve-Satis-Yasaklari",
        "note": "İl düzeyindeki mevsim kısıtları; son ulusal değişikliklerle birlikte değerlendirilir."
      },
      {
        "label": "Uşak İl Tarım duyurusu — yerel kiralama kısıtları (haber aktarımı)",
        "url": "https://www.usakhaber.com/usak/usak-il-tarim-mudurlugu-duyurdu-su-urunleri-av-yasagi-basladi-12264",
        "note": "2025 duyurusunda altı projeli kiralık su sayılıyor; Takmak ve Kızılcasöğüt bu listede yok."
      }
    ],
    "evidenceLevel": "Suya özgü kurumsal tür kaydı",
    "family": "SAREM"
  },
  {
    "slug": "ankara-500km-usak-gogem-goleti",
    "distanceKmFromIstanbulCenter": 258.6,
    "identityAndSpecies": "Göğem DSİ sulama göleti saha formunda sazan mevcut tür olarak kayıtlı.",
    "access": "Kamusal olta kıyısı ve güncel işletme izni doğrulanmadı; av planı yapılmamalıdır.",
    "law": "6/2 kuralları uygulanır. Güncel kiralama, üretim ve kıyı erişimi statüsü teyit bekliyor.",
    "risk": "Set, savak, çamurlu ve eğimli kıyıya yaklaşmayın. Belirsiz erişimde avlanmayın.",
    "transport": "Göğem Göleti harita pini suyun genel konumudur. Geçerli kamusal giriş doğrulanmadığı için rota navigasyon amacıyla kullanılmamalıdır.",
    "shoreProfile": "Su varlığına özgü tarihli araştırma vardır. Kıyı ve işletme sınırları yerinde ve idareden teyit bekliyor.",
    "fish": [
      {
        "name": "Sazan",
        "scientificName": "Cyprinus carpio"
      }
    ],
    "speciesSource": {
      "label": "Zafer Kalkınma Ajansı — Göğem saha envanteri",
      "url": "https://dokuman.zafer.gov.tr/uiassets/filemanagement/B%C4%B0LG%C4%B0BANKASI/usak/usak-afyon-su-urunleri-kapasitesinin-belirlenmesi.pdf#page=121",
      "note": "Göğem DSİ sulama göleti saha formunda sazan mevcut tür olarak kayıtlı."
    },
    "contextSources": [
      {
        "label": "Uşak Olay — 24 Temmuz 2025 balıklandırması",
        "url": "https://www.usakolay.com/yasam/usakta-231-bin-500-sazan-yavrusu-goletlere-birakildi-57764h",
        "note": "İl Tarım programına ait gölet adları ve sazan salımı; güncel stok ölçümü değildir."
      },
      {
        "label": "Uşak Valiliği — mesire yerleri",
        "url": "https://usak.gov.tr/mesire-yerleri",
        "note": "Göğem piknik alanı, av izni kanıtı değildir."
      },
      {
        "label": "Uşak İl Tarım — tür ve dönem kısıtları",
        "url": "https://usak.tarimorman.gov.tr/Sayfalar/Detay.aspx?TermId=75e4c318-41ca-41af-939c-a5f9ed498c10&TermSetId=b3cf7237-6ff8-4b42-9dd4-52b1ba318b06&TermStoreId=368e785b-af33-487d-a98d-c11d5495130b&UrlSuffix=462%2FIlimizde-Su-Urunleri-Avciligi-Ve-Satis-Yasaklari",
        "note": "İl düzeyindeki mevsim kısıtları; son ulusal değişikliklerle birlikte değerlendirilir."
      },
      {
        "label": "Uşak İl Tarım duyurusu — yerel kiralama kısıtları (haber aktarımı)",
        "url": "https://www.usakhaber.com/usak/usak-il-tarim-mudurlugu-duyurdu-su-urunleri-av-yasagi-basladi-12264",
        "note": "2025 duyurusunda altı projeli kiralık su sayılıyor; Takmak ve Kızılcasöğüt bu listede yok."
      }
    ],
    "evidenceLevel": "Suya özgü kurumsal tür kaydı",
    "family": "Zafer Kalkınma Ajansı"
  },
  {
    "slug": "ankara-500km-usak-ahat-goleti",
    "distanceKmFromIstanbulCenter": 272.296,
    "identityAndSpecies": "Ahat sulama göleti için Cyprinus carpio ve Carassius gibelio kaydı; tarihi yarı entansif üretim kaydı.",
    "access": "Kamusal olta kıyısı ve güncel işletme izni doğrulanmadı; av planı yapılmamalıdır.",
    "law": "6/2 kuralları uygulanır. Güncel kiralama, üretim ve kıyı erişimi statüsü teyit bekliyor. Tarihi yarı entansif üretim kaydı nedeniyle 6/2 Madde 13 kiralık su kısıtları özellikle kontrol edilmelidir.",
    "risk": "Set, savak, çamurlu ve eğimli kıyıya yaklaşmayın. Belirsiz erişimde avlanmayın.",
    "transport": "Ahat Göleti harita pini suyun genel konumudur. Geçerli kamusal giriş doğrulanmadığı için rota navigasyon amacıyla kullanılmamalıdır.",
    "shoreProfile": "Su varlığına özgü tarihli araştırma vardır. Kıyı ve işletme sınırları yerinde ve idareden teyit bekliyor.",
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
      "label": "Zafer Kalkınma Ajansı — Ahat saha envanteri",
      "url": "https://dokuman.zafer.gov.tr/uiassets/filemanagement/B%C4%B0LG%C4%B0BANKASI/usak/usak-afyon-su-urunleri-kapasitesinin-belirlenmesi.pdf#page=134",
      "note": "Ahat sulama göleti için Cyprinus carpio ve Carassius gibelio kaydı; tarihi yarı entansif üretim kaydı."
    },
    "contextSources": [
      {
        "label": "Uşak Olay — 24 Temmuz 2025 balıklandırması",
        "url": "https://www.usakolay.com/yasam/usakta-231-bin-500-sazan-yavrusu-goletlere-birakildi-57764h",
        "note": "İl Tarım programına ait gölet adları ve sazan salımı; güncel stok ölçümü değildir."
      },
      {
        "label": "Uşak İl Tarım — tür ve dönem kısıtları",
        "url": "https://usak.tarimorman.gov.tr/Sayfalar/Detay.aspx?TermId=75e4c318-41ca-41af-939c-a5f9ed498c10&TermSetId=b3cf7237-6ff8-4b42-9dd4-52b1ba318b06&TermStoreId=368e785b-af33-487d-a98d-c11d5495130b&UrlSuffix=462%2FIlimizde-Su-Urunleri-Avciligi-Ve-Satis-Yasaklari",
        "note": "İl düzeyindeki mevsim kısıtları; son ulusal değişikliklerle birlikte değerlendirilir."
      },
      {
        "label": "Uşak İl Tarım duyurusu — yerel kiralama kısıtları (haber aktarımı)",
        "url": "https://www.usakhaber.com/usak/usak-il-tarim-mudurlugu-duyurdu-su-urunleri-av-yasagi-basladi-12264",
        "note": "2025 duyurusunda altı projeli kiralık su sayılıyor; Takmak ve Kızılcasöğüt bu listede yok."
      }
    ],
    "evidenceLevel": "Suya özgü kurumsal tür kaydı",
    "family": "Zafer Kalkınma Ajansı"
  }
];

function reviewSources(review: Review): ResearchSource[] {
  return [review.speciesSource, ...review.contextSources, ...nationalRules];
}

export const promotionDecisions20261213 = reviews.map(review => ({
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

export function applyDailyAvlakQuality20261213(routes: Map<string, EnrichedMera>): void {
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
