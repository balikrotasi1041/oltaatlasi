import type { EnrichedMera, ResearchSource } from "./meralar-tumu-core";

const date = "2026-11-29";
const stocking: ResearchSource = {
  label: "İstanbul İl Tarım ve Orman Müdürlüğü — 2024 Oruçoğlu Göleti balıklandırması",
  url: "https://istanbul.tarimorman.gov.tr/Sayfalar/GormeEngellilerDetay.aspx?Liste=Haber&OgeId=2734",
  note: "22 Ağustos 2024'te sazan yavrusu bırakılan Şile suları arasında Oruçoğlu Göleti'ni adıyla sayar."
};
const earlierStocking: ResearchSource = {
  label: "İstanbul İl Tarım ve Orman Müdürlüğü — 2022 Oruçoğlu Göleti balıklandırması",
  url: "https://istanbul.tarimorman.gov.tr/Sayfalar/GormeEngellilerDetay.aspx?Liste=Haber&OgeId=2113",
  note: "11 Ağustos 2022'deki sazan salımında Oruçoğlu Göleti ayrı su kütlesi olarak kaydedilmiştir."
};
const pondMap: ResearchSource = {
  label: "İBB Tarımsal Hizmetler — İstanbul göletleri haritası",
  url: "https://tarim.ibb.istanbul/tr/birimlerimiz/3/harita.html",
  note: "Şile Oruçoğlu Köyü Göleti'ni Kervansaray ve Karamandere göletlerinden ayrı konumda listeler."
};
const water: ResearchSource = {
  label: "Tarım ve Orman Bakanlığı — Marmara Havzası su yapıları envanteri",
  url: "https://webdosya.csb.gov.tr/db/scd/icerikler/onayli-marmara-havzasi-typ-n-ha--kbr-20220920131904.pdf",
  note: "Oruçoğlu Göleti'ni sulama amaçlı, Ömerli Barajı'nı ise içme suyu amaçlı ayrı tesisler olarak gösterir."
};
const communityTrail: ResearchSource = {
  label: "İstanbul Doğa — Kasım 2026 Oruçoğlu Göleti yürüyüşü",
  url: "https://www.istanbuldoga.net/etkinlik_5031.py",
  note: "8 Kasım 2026 gölet ve Kuzey Ormanları yürüyüşünü herkese açık katılım koşuluyla kaydeder. Organize etkinlik kaydı kıyıda ayrı bir av izni vermez."
};
const shoreTrail: ResearchSource = {
  label: "Avrasya Dağcılık — Oruçoğlu Göleti kıyı GPS kaydı",
  url: "https://tr.wikiloc.com/gezi-yuruyus-rotalari/orucoglu-goleti-kuzey-ormanlari-30603080",
  note: "Oruçoğlu yerleşimi üzerinden gölet başına ulaşılan 2018 yürüyüşünü ve kıyının devamında dikenli, yer yer geçilemeyen zemini bildirir."
};
const polygon: ResearchSource = {
  label: "OpenStreetMap — Oruçoğlu Göleti su poligonu",
  url: "https://www.openstreetmap.org/way/260885311",
  note: "Göletin su alanını gösterir. Kullanılan koordinat su referansıdır."
};
const basinDraft: ResearchSource = {
  label: "İSKİ — Ömerli Baraj Gölü Havzası Koruma Planı taslağı",
  url: "https://www.iski.gov.tr/web/assets/SayfalarDocs/%C3%96merli%20Baraj%20G%C3%B6l%C3%BC%20Havzas%C4%B1%20Koruma%20Plan%20Tasla%C4%9F%C4%B1.PDF",
  note: "Taslak, Ömerli göl aynasını ana barajın +62 m su kotuyla tanımlar ve Oruçoğlu Deresi'ni ayrı bir besleyici olarak listeler. Rota Ömerli Baraj Gölü'nü ve korunan dere kesimlerini kapsamaz."
};
const law: ResearchSource = {
  label: "Resmî Gazete — 6/2 amatör avcılık tebliği",
  url: "https://www.resmigazete.gov.tr/eskiler/2024/08/20240811-4.htm",
  note: "İçsularda ve orman içi sularda amatör avcılığın tür, dönem, boy, miktar ve takım hükümlerini düzenler."
};
const lawAnnex: ResearchSource = {
  label: "Resmî Gazete — 6/2 tebliğinin içsu yer yasağı ekleri",
  url: "https://www.resmigazete.gov.tr/eskiler/2024/08/20240811-4-1.pdf",
  note: "Ek-4 ve Ek-5 içinde Oruçoğlu Göleti'ne özgü bir yer yasağı bulunmuyor."
};
const amendment2025: ResearchSource = {
  label: "Resmî Gazete — 2025/12 amatör avcılık değişikliği",
  url: "https://www.resmigazete.gov.tr/eskiler/2025/04/20250416-4.htm",
  note: "6/2 tebliğinin 16 Nisan 2025 tarihli değişikliğidir."
};
const amendment2026: ResearchSource = {
  label: "Tarım ve Orman Bakanlığı — 2026/26 amatör avcılık değişikliği",
  url: "https://rize.tarimorman.gov.tr/Lists/Duyuru/Attachments/361/20260916-5.pdf",
  note: "6/2 tebliğinin 16 Eylül 2026 tarihli değişikliğidir."
};

export const inlandRoute20261128: EnrichedMera = {
  slug: "istanbul-sile-orucoglu-goleti",
  name: "Oruçoğlu Göleti",
  province: "İstanbul",
  district: "Şile",
  region: "Marmara",
  waterType: "Gölet",
  zone: "Oruçoğlu Mahallesi yönünden ulaşılan sulama göletinin açık kıyısı. Set, sulama yapıları, korunan dere kesimleri ve Ömerli Baraj Gölü kapsam dışındadır.",
  lat: 41.0639,
  lng: 29.506,
  locationPrecision: "Genel bölge",
  summary: "Şile Oruçoğlu Mahallesi'ndeki sulama göletine 2022 ve 2024 programlarında sazan yavrusu bırakıldı. Gölet çevresine köy yönünden yaklaşılır. Yapı ve dere sınırları, çamur ile kapalı orman girişleri kıyı seçimini etkileyebilir.",
  fish: ["Sazan"],
  methods: ["Mevzuata uygun kıyıdan dip oltası", "Şamandıralı kıyı oltası"],
  baits: ["Mısır", "Hamur"],
  vehicleAccess: "Kontrol edilmeli",
  camping: "Kontrol edilmeli",
  amenities: [],
  cautions: [
    "Set, savak ve sulama yapılarından uzak durun. İşaretli güvenlik sınırına veya özel araziye girmeyin.",
    "Kıyıda çamur, sık çalılık ve dik kenarlar bulunabilir. Yağış sonrası dere geçişi yapmayın.",
    "Orman girişine dair dönemsel kararları ve İSKİ'nin saha levhalarını hareket gününde kontrol edin."
  ],
  verification: "29 Kasım 2026: İki resmî sazan salımı, İBB gölet envanteri, sulama amacı, kasım ayındaki organize yürüyüş, su poligonu ve 6/2 yer yasağı ekleriyle birlikte yürürlükteki hükümler incelendi.",
  updatedAt: date,
  publishedAt: date,
  researchedAt: date,
  confidence: "C",
  qualityGrade: "C+",
  indexing: "index",
  image: "/images/meralar/ulusal/istanbul-sile-orucoglu-goleti.svg",
  socialImage: "/images/meralar/ulusal/istanbul-sile-orucoglu-goleti.svg",
  navigationNote: "Koordinat su alanını gösterir. Oruçoğlu Mahallesi'nden gelin ve yalnız açık genel yaklaşımı kullanın. Gölet çevresinin tamamını takip etmek yer yer mümkün olmayabilir.",
  shoreProfile: "Ormanla çevrili sulama göletinde batı yönünden genel yaklaşım bulunur. Atış için yalnız işaretli yasak ve teknik alanların dışında kalan kuru, sağlam zemini değerlendirin.",
  transport: "Oruçoğlu Mahallesi üzerinden ilerleyin. Son bölümde kaplama, araç geçişi ve kıyıya yaya erişimi yerinde kontrol edilir.",
  crowdNote: "Patikada yürüyüşçüler varsa atış için güvenli boşluk bırakın.",
  longIntro: [
    "İstanbul İl Tarım ve Orman Müdürlüğünün 2022 ve 2024 kayıtları Oruçoğlu Göleti'ni yavru sazan bırakılan Şile suları arasında adıyla gösterir. Güncel stok büyüklüğü hakkında ölçüm bulunmaz.",
    "İBB'nin gölet haritası ve Bakanlığın su yapıları envanteri sulama göletini Ömerli Baraj Gölü'nden ayrı kaydeder. Kasım 2026 yürüyüşü gölet çevresindeki kullanımı belgeler. Av için işletme, orman ve kıyı erişimi işaretlerini ayrı kontrol edin."
  ],
  planningNotes: [
    "İşaretli kapatma, çit, işletme alanı veya dik zemin varsa kıyıyı kullanmayın.",
    "Geçmiş balıklandırma verisini yetişkin stok veya yakalama olasılığı olarak yorumlamayın."
  ],
  seasonalNotes: [
    "İstanbul'da sazan için 15 Mart–15 Haziran kapalı dönemi uygulanır. Av günü güncel tür, takım, boy, miktar ve orman giriş kurallarını kontrol edin."
  ],
  sources: [stocking, earlierStocking, pondMap, water, communityTrail, shoreTrail, polygon, basinDraft, law, lawAnnex, amendment2025, amendment2026],
  researchStatus: "29 Kasım 2026 C+ içsu araştırması",
  researchSummary: "Oruçoğlu Göleti'ne özgü resmî sazan salımları, su kimliği, kamuya açık yürüyüş ve kıyı yaklaşımı ile yürürlükteki avcılık hükümleri incelendi.",
  fishEvidence: [
    { name: "Sazan", scientificName: "Cyprinus carpio", evidenceLevel: "Resmî rota-özel balıklandırma", sourceLabel: stocking.label, sourceUrl: stocking.url, note: "2022 ve 2024 salım programlarında adıyla kayıtlıdır." }
  ],
  accommodationOptions: [],
  navigationVerified: false,
  accessEvidence: [
    { label: communityTrail.label, value: "Gölet çevresinde 2026 herkese açık yürüyüş", sourceUrl: communityTrail.url, note: "Etkinlik için oluşturulan izin ve katılım koşulları yerinde av izni anlamına gelmez." },
    { label: shoreTrail.label, value: "Oruçoğlu Mahallesi'nden gölete tarihsel yaklaşım", sourceUrl: shoreTrail.url, note: "Kesintisiz kıyı patikası bulunmadığı, çamur ve dere geçişi olabileceği bildirilir." }
  ],
  qualityAssessment: {
    model: "expanded-v2",
    reviewedAt: date,
    identityVerified: true,
    speciesRouteSpecific: true,
    currentLawResolved: true,
    safePublicAccessVerified: true,
    independentStrongFamilies: ["İstanbul İl Tarım ve Orman Müdürlüğü — Oruçoğlu Göleti rota-özel sazan kayıtları"],
    localContentVerified: true,
    fieldOrEquivalentVerified: false,
    unresolvedRisks: []
  },
  confidenceProfile: {
    model: "evidence-v1",
    overall: "C",
    reviewedAt: date,
    identity: { level: "strong", label: "İBB ve Bakanlık gölet envanterleri", note: "Oruçoğlu'nun ayrı sulama göleti olduğu doğrulanır." },
    species: { level: "strong", label: "Gölete özgü resmî sazan salımı", note: "İki farklı yılın salım kayıtlarında su adı geçer." },
    legal: { level: "strong", label: "6/2 ve güncel değişiklikler", note: "İçsu ve orman içi su hükümleri uygulanır. İşaretli alanlar kapsam dışıdır." },
    access: { level: "partial", label: "Güncel açık yürüyüş ve kıyı kaydı", note: "Son kıyı geçişi ve levhalar yerinde kontrol edilir." },
    field: { level: "unverified", label: "Yeni saha teyidi yok", note: "Kıyının durumu ve kullanım koşulları değişebilir." }
  }
};
