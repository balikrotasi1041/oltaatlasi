import type { EnrichedMera, ResearchSource } from "./meralar-tumu-core";

const date = "2026-12-06";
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
    slug: "ankara-500km-istanbul-sakligol",
    distanceKmFromIstanbulCenter: 52.9,
    identityAndSpecies: "Şile Karamandere'deki Saklıgöl, resmî 2024 balıklandırma duyurusunda adıyla geçen ayrı bir yapay göldür. İstanbul İl Tarım bu suya sazan yavrusu bırakıldığını kaydeder; salım yetişkin stok veya av verimi kanıtı değildir.",
    access: "Göl çevresinde ziyaret ve işletme kullanımı belgeli. Güncel saha rehberi kıyıdan balık tutmanın yasak olduğunu bildiriyor. Açık bir kamusal olta kıyısı doğrulanmadı.",
    law: "6/2 ana tebliği ile 2025/12 ve 2026/26 değişiklikleri geçerlidir. Saklıgöl'ün sulama yapısı, orman ve işletme sınırlarına özgü güncel olta statüsü ayrıca teyit edilmelidir; balıklandırma bu izni vermez.",
    risk: "Set, savak, su alma yapısı, özel işletme alanı ve kapalı orman yoluna girmeyin; ıslak eğimli zeminde suya yaklaşmayın.",
    transport: "Şile Karamandere yerleşimi göle genel yaklaşım referansıdır. Harita pini göl yüzeyini gösterir; son yol, araç parkı ve kamusal olta kıyısı için yönlendirme değildir. İşletme kapısı veya orman bariyeri geçilmemelidir.",
    shoreProfile: "Karamandere Saklıgöl'ün kıyısında ziyaret ve yürüyüş kullanımı bulunur; bu olta atılabilecek kesimin açık olduğunu göstermez. Su yapısının set, savak ve su alma kısımları ile özel işletme kıyıları kapsam dışıdır. Açık ve güvenli olta bölümü kurumca doğrulanana kadar av planı yapılmamalıdır.",
    fish: [{ name: "Sazan", scientificName: "Cyprinus carpio" }],
    evidenceLevel: "Suya özgü 2024 resmî sazan yavrusu salımı",
    family: "İstanbul İl Tarım ve Orman Müdürlüğü balıklandırma kaydı",
    speciesSource: {
      label: "İstanbul İl Tarım — 22 Ağustos 2024 Karamandere-Saklıgöl balıklandırması",
      url: "https://istanbul.tarimorman.gov.tr/Sayfalar/GormeEngellilerDetay.aspx?Liste=Haber&OgeId=2734",
      note: "Şile'de Karamandere-Saklıgöl'ü sazan yavrusu salınan su olarak adıyla listeler; Şile toplamı tek göl miktarı veya av garantisi değildir.",
    },
    contextSources: [
      {
        label: "Rota Senin — Karamandere Saklıgöl kıyı koşulları",
        url: "https://www.rotasenin.com/sile-sakligol",
        note: "Güncel saha rehberi kıyıdan balık tutulmasının yasak olduğunu bildirir. Bu bilgi işletme ve resmî kıyı kurallarını yerinde doğrulama gereğini ortadan kaldırmaz.",
      },
      {
        label: "Şile Oya-Ali Osman Keçici Sosyal Bilimler Lisesi — Saklıgöl gezisi",
        url: "https://silesbl.meb.k12.tr/icerikler/sakligolgezisi_15904388.html",
        note: "Saklıgöl'ü Şile Karamandere'deki yapay göl olarak yerleştirir. Ziyaret kaydı olta izni değildir.",
      },
      {
        label: "Şile yeni keşif rotaları — Karamandere Saklıgöl",
        url: "https://blacksea-cbc.net/wp-content/uploads/2021/11/BSB79_ECOTOUR-NET_-_New-Discovery-Routes-in-Sile-Turkey_EN_TR.pdf",
        note: "Karamandere'deki yapay baraj gölü ile kıyı yürüyüşünü tarif eder; işletme dışı olta erişimini kanıtlamaz.",
      },
    ],
  },
  {
    slug: "ankara-500km-sakarya-akgol",
    distanceKmFromIstanbulCenter: 123.05,
    identityAndSpecies: "Söğütlü Akgöl, resmî çevre raporundaki Küçük Akgöl'dür; Ferizli'deki Büyük Akgöl'den ayrıdır. Sakarya Üniversitesi bağlantılı 2017–2018 doğrudan örneklemesi gölde turna, tatlısu levreği ve kızılkanat kaydetti.",
    access: "DKMP Küçük Akgöl'de olta balıkçılığı yapıldığını kaydediyor. Doğal sit ve mahalli sulak alanda oltaya açık kıyının sınırı ve güncel yerel şartlar teyit edilmedi.",
    law: "6/2 ana tebliği ve değişiklikleri uygulanır. Resmî çevre raporu Küçük Akgöl çevresini doğal sit, DKMP kaydı mahalli öneme haiz sulak alan olarak listeler. Güncel koruma planı ve avlanabilir kıyı sınırı çözülmeden indeks salımı yapılmaz.",
    risk: "Sığ, sazlık ve kaygan zeminde suya girmeyin; koruma zonu, kuş üreme alanı ve özel parsel sınırlarına yaklaşmayın.",
    transport: "Söğütlü'nün Akgöl Mahallesi, Küçük Akgöl için genel yerleşim referansıdır; Ferizli'deki Büyük Akgöl'e yönlendirmeyin. Harita işareti gölün genel su konumudur; mesire yolu, park ve olta atılabilecek kıyı kesimi ayrı doğrulama ister.",
    shoreProfile: "Küçük Akgöl resmî kayıtlarda mesire çevresi bulunan sığ bir doğal göldür. Sazlık, çamur ve koruma kuşakları nedeniyle kıyının tümü güvenli veya avlanmaya açık varsayılamaz. Akademik balık örneklemesi araştırma izniyle yapılmış olabilir; ziyaret alanı ya da olta kullanım hakkı yerine geçmez.",
    fish: [
      { name: "Turna", scientificName: "Esox lucius" },
      { name: "Tatlısu levreği", scientificName: "Perca fluviatilis" },
      { name: "Kızılkanat", scientificName: "Scardinius erythrophthalmus" },
    ],
    evidenceLevel: "Küçük Akgöl'e özgü hakemli saha örneklemesi",
    family: "Sakarya Üniversitesi saha araştırması",
    speciesSource: {
      label: "Helli ve Bilgin (2024) — Küçük Akgöl balık faunası",
      url: "https://dergipark.org.tr/tr/pub/biodicon/article/1366147",
      note: "2017–2018 saha örneklemesinde bu üç tür açıkça raporlanır. Makalenin Alburnus tür adı özet ve sonuçta farklı olduğundan burada kullanılmadı; güncel av yoğunluğu çıkarılmaz.",
    },
    contextSources: [
      {
        label: "Sakarya İl Çevre Durum Raporu — Akgöl (Küçük Akgöl)",
        url: "https://webdosya.csb.gov.tr/db/ced/icerikler/sakarya-ilcdr-2023-1-20240614095821.pdf",
        note: "Söğütlü Akgöl'ü Küçük Akgöl adıyla ve doğal sit bağlamıyla listeler; Büyük Akgöl ile karıştırılmaz.",
      },
      {
        label: "DKMP 1. Bölge Müdürlüğü — Küçük Akgöl sulak alan profili",
        url: "https://bolge1.tarimorman.gov.tr/Menu/48/Sulak-Alanlar",
        note: "Küçük Akgöl'ün sit ve sulak alan statüsüyle birlikte olta balıkçılığı yapıldığını kaydeder. Uygun kıyı sınırı veya güncel koşullar belirtilmez.",
      },
      {
        label: "Millî Eğitim Bakanlığı — Küçük Akgöl mesire alanı",
        url: "https://okuldisiogrenme.eba.gov.tr/mekan-detay/kucuk-akgol-piknik-ve-mesire-alani-826",
        note: "Akgöl Söğütlü'deki mesire ziyaretini belgeler; koruma statüsündeki av iznini kanıtlamaz.",
      },
    ],
  },
  {
    slug: "ankara-500km-balikesir-manyas-kusgolu",
    distanceKmFromIstanbulCenter: 125.27,
    identityAndSpecies: "Manyas Kuşgölü, Manyas Baraj Gölü'nden ayrı doğal göldür. DKMP'nin Manyas Kuş Gölü sulak alan profilinde sazan, turna ve yayın balığı bu göle özgü türler olarak listelenmiştir.",
    access: "Kuşcenneti Milli Parkı, Ramsar alanı ve tarihsel ticari istihsal kiralaması nedeniyle belirli kamusal amatör olta kıyısının bugünkü durumu doğrulanmadı; ziyaretçi girişinden av izni çıkarılmamalıdır.",
    law: "6/2 ana tebliği ve değişiklikleri ile korunan alanın özel kararları birlikte geçerlidir. Balıkesir İl Tarımın 2022 ticari istihsal şartnamesi, Milli Park mutlak koruma bölgesini avcılık dışında bırakır. Güncel kira sınırı ve İl Müdürlüğünce belirlenmiş amatör kıyı teyit edilmedi.",
    risk: "Milli parkın korunan kuş üreme alanlarına, sazlık ve batak zemine girilmemeli; açık su ve kıyı seviyesi rüzgâr ve mevsime göre değişebilir.",
    transport: "Manyas Kuşgölü'nün Bandırma yönündeki genel harita pini göl kimliği içindir; Kuşcenneti ziyaretçi girişi veya olta kıyısı değildir. Manyas Baraj Gölü'ne ait yol, stok ve kiralama belgeleri bu doğal göle taşınmamalıdır.",
    shoreProfile: "Manyas Kuşgölü geniş, sığ ve koruma statülü bir sulak alandır. Sazlık, bataklık ve kuş üreme habitatı erişimi sınırlar; kıyının tamamı kamusal olta alanı kabul edilemez. Resmî tür listesi balık varlığını gösterir, fakat güncel amatör av izni ve güvenli kıyı sektörünü göstermez.",
    fish: [
      { name: "Sazan", scientificName: "Cyprinus carpio" },
      { name: "Turna", scientificName: "Esox lucius" },
      { name: "Yayın", scientificName: "Silurus glanis" },
    ],
    evidenceLevel: "Manyas Kuş Gölü'ne özgü DKMP tür listesi",
    family: "Doğa Koruma ve Milli Parklar Genel Müdürlüğü sulak alan profili",
    speciesSource: {
      label: "DKMP — Türkiye'nin önemli sulak alanları: Manyas Gölü",
      url: "https://www.tarimorman.gov.tr/DKMP/Belgeler/Peyzaj%20E-Kitap/3-%20ramsar%20alanlar_%C4%B0%C3%87%20SAYFALAR.pdf",
      note: "Manyas (Kuş) Gölü balıkları arasında sazan, turna ve yayını adıyla listeler; tarihli profil güncel stok veya amatör izin belgesi değildir.",
    },
    contextSources: [
      {
        label: "DKMP — Kuşcenneti Milli Parkı alan profili",
        url: "https://ekotaban.tarimorman.gov.tr/alan/53",
        note: "Gölün Ramsar ve park koruma bağlamını, ziyaretçi girişini açıklar. Park ziyaret izni balık avı izni değildir.",
      },
      {
        label: "Balıkesir İl Tarım — Manyas (Kuş) Gölü 2022 istihsal kiralama ilanı",
        url: "https://balikesir.tarimorman.gov.tr/Sayfalar/Detay.aspx?TermId=075cccc3-fd28-45a8-9773-886e80955497&TermSetId=84520646-651b-43db-b791-d9fdc230a613&TermStoreId=368e785b-af33-487d-a98d-c11d5495130b&UrlSuffix=277",
        note: "Kuş Gölü'nü adıyla konu eden tarihli ticari istihsal ilanıdır. Bugünkü sözleşmeyi veya amatör kıyı iznini göstermez.",
      },
      {
        label: "Balıkesir İl Tarım — Manyas Kuş Gölü 2022 teknik şartnamesi",
        url: "https://balikesir.tarimorman.gov.tr/Lists/Duyuru/Attachments/269/2%2BTeknik%2BSartname%2BTaslagi_Ek-1.pdf",
        note: "Tarihsel şartname, Milli Park mutlak koruma bölgesini avcılık dışında bırakır. Güncel kira durumu veya amatör kıyı tahsisini göstermez.",
      },
    ],
  },
];

function reviewSources(review: Review): ResearchSource[] {
  return [review.speciesSource, ...review.contextSources, ...nationalRules];
}

export const promotionDecisions20261206 = reviews.map(review => ({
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

export function applyDailyAvlakQuality20261206(routes: Map<string, EnrichedMera>): void {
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
