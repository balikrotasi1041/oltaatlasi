import type { EnrichedMera, ResearchSource } from "./meralar-tumu-core";

const date = "2026-12-06";
const slug = "istanbul-silivri-selimpasa-duruman-acik-kiyi";
const municipality: ResearchSource = {
  label: "Silivri Belediyesi — Halaskargazi Caddesi sahil bandı düzenlemesi",
  url: "https://www.silivri.bel.tr/haber/selimpasa-halaskargazi-caddesi-sahil-bandi-nda-duzenleme-calismalari-gerceklestirildi/2217",
  note: "12 Kasım 2026 tarihli belediye duyurusu, sahil bandındaki yaya alanı düzenlemesini, beş iniş merdivenini ve dört seyir terasını belgeler. Rota yalnız kuru ve boş kumsal kesimini kapsar."
};
const swimmingArea: ResearchSource = {
  label: "Anadolu Ajansı — İstanbul İl Yüzme Suyu Komisyonunun 2026 alan listesi",
  url: "https://www.aa.com.tr/tr/gundem/istanbulda-95-nokta-yuzme-alani-olarak-belirlendi/3952780",
  note: "Komisyon Selimpaşa Duruman ve Selimpaşa Başkent Sitesi önü mevkilerini ayrı yüzme alanları olarak listeler."
};
const coastalInventory: ResearchSource = {
  label: "Çevre, Şehircilik ve İklim Değişikliği Bakanlığı — Selimpaşa Duruman kıyı envanteri",
  url: "https://webdosya.csb.gov.tr/db/ced/icerikler/turk-ye-cevre-sorunlar--ve-oncel-kler-_2023_yayina-hazir-hal--20250915105505.pdf#page=140",
  note: "Bakanlık tablosunda Selimpaşa Duruman, Silivri Kumluk ve diğer yüzme noktalarından ayrı adla kaydedilir."
};
const catchReport: ResearchSource = {
  label: "Balık Sevdam — Bahattin'in Selimpaşa Duruman mırmır raporu",
  url: "https://www.baliksevdam.com/konu/tekirdag-marmara-ereglisi-yeniciftlik-sultankoy-silivri-balik-durumu.4216/page-97",
  note: "8 Eylül 2015 tarihli 963 numaralı paylaşım, Selimpaşa sahilinden boru kurduyla mırmır avını bildirir. Aynı kişinin 9 Eylül tarihli 966 numaralı mesajı mevkiyi Duruman olarak belirtir. Kesin atış noktası verilmez."
};
const approachMap: ResearchSource = {
  label: "OpenStreetMap — Halaskargazi Caddesi yaya kıyı yaklaşımı",
  url: "https://www.openstreetmap.org/node/2380242400",
  note: "Harita pini denize paralel yaya hattındaki yaklaşık yaklaşım noktasını gösterir. Atış noktası ya da plaj sınırı göstermez."
};
const beachMap: ResearchSource = {
  label: "OpenStreetMap — Selimpaşa kumluk kıyı kıvrımı",
  url: "https://www.openstreetmap.org/way/662233971",
  note: "Halaskargazi Caddesi ile Marmara Denizi arasında uzanan kıyı kesimi kumsal olarak haritalanmıştır."
};
const law: ResearchSource = {
  label: "Tarım ve Orman Bakanlığı — 6/2 amatör avcılık tebliği",
  url: "https://yalova.tarimorman.gov.tr/Sayfalar/Detay.aspx?Liste=Duyuru&OgeId=513",
  note: "Madde 16/5 uyarınca 1 Nisan–15 Kasım arasında kıyıdan 200 metreyi geçmeyen, şamandıralarla çevrilmiş yüzme alanlarında su ürünleri avcılığı yasaktır."
};
const law2025: ResearchSource = {
  label: "Tarım ve Orman Bakanlığı — 2025/12 tebliğ değişikliği",
  url: "https://www.tarimorman.gov.tr/HHGM/Haber/142/",
  note: "6/2'yi değiştiren 16 Nisan 2025 düzenlemesidir."
};
const law2026: ResearchSource = {
  label: "Tarım ve Orman Bakanlığı — 2026/26 tebliğ değişikliği",
  url: "https://rize.tarimorman.gov.tr/Lists/Duyuru/Attachments/361/20260916-5.pdf",
  note: "16 Eylül 2026 tarihli 6/2 değişikliği incelendi. Boğaz trafik ayrım şeridi hükmü Selimpaşa'nın açık Marmara kıyısını kapsamaz."
};

export const coastalRoute20261206: EnrichedMera = {
  slug,
  name: "Selimpaşa Duruman Açık Kıyısı",
  province: "İstanbul",
  district: "Silivri",
  region: "Marmara",
  waterType: "Deniz",
  zone: "Selimpaşa balıkçı barınağının doğusunda, Halaskargazi Caddesi kamusal sahil bandının deniz tarafında kalan Duruman kumluğu. Başkent Sitesi yüzme alanı, barınak, iskele ve özel tesisler kapsam dışıdır.",
  lat: 41.0514413,
  lng: 28.380677,
  locationPrecision: "Genel bölge",
  summary: "Silivri'nin Selimpaşa mahallesinde Marmara'ya açılan kumluk kıyıdır. Tarihli bir kıyı raporu Duruman'da mırmır avı kaydeder. Bu rota yalnız 16 Kasım–31 Mart arasında, yerel kapatma bulunmadığı ve kumsal güvenli olduğu zamanlar için planlanır.",
  fish: ["Mırmır"],
  methods: ["Kumlukta kıyıdan dip oltası", "Çevre boşken kontrollü kıyı atışı"],
  baits: ["Boru kurdu"],
  camping: "Uygun değil",
  vehicleAccess: "Kontrol edilmeli",
  amenities: ["Kamusal kıyı yürüyüş hattı", "Kumsala iniş merdivenleri"],
  cautions: [
    "Duruman resmî yüzme alanıdır. 1 Nisan–15 Kasım arasında kıyıdan 200 metreyi geçmeyen, şamandıralarla çevrili yüzme alanlarında av yasaktır. Yüzücüler, yerel kapatma veya yasak levhası varsa takım açmayın.",
    "Lodos ve dalga kuru kum şeridini daraltabilir. Islak merdivenlerden, taş tahkimattan ve su birikintilerinden geçmeyin. Suya girmeyin. Dalga düzenli olarak durduğunuz hattı ıslatıyorsa kıyıdan ayrılın.",
    "Yaya hattından, iniş merdivenlerinden ve seyir teraslarından atış yapmayın. Barınak ağzı, iskele, özel tesisler ve bağlama alanlarına girmeyin."
  ],
  verification: "6 Aralık 2026: Duruman'ın ayrı kıyı ve yüzme alanı kaydı, belediyenin güncel kamu erişimi bilgisi, mevkiyi adlandıran tarihli mırmır raporu ve 6/2 değişiklikleri incelendi.",
  updatedAt: date,
  publishedAt: date,
  researchedAt: date,
  confidence: "C",
  qualityGrade: "C+",
  indexing: "index",
  image: `/images/meralar/ulusal/${slug}.svg`,
  socialImage: `/images/meralar/ulusal/${slug}.svg`,
  navigationNote: "Halaskargazi Caddesi kamusal sahil bandını kullanın. Pin yaya yaklaşımını gösterir. Kumsala açık kamu merdivenlerinden inin ve deniz koşullarını kuru zeminden değerlendirin.",
  shoreProfile: "Asıl rota Halaskargazi Caddesi'nin deniz tarafındaki kum şerididir. Lodos, dalga ve ortak yaya kullanımı kıyıda güvenle durulabilecek alanı daraltabilir. Merdiven ve terastan takım kullanılmaz.",
  transport: "Selimpaşa içinde Halaskargazi Caddesi ile sahil bandına yaklaşın. Kıyıya yürüyerek inin. Araç bırakma durumunu ve geçici düzenlemeleri yerinde kontrol edin.",
  crowdNote: "Kumsalı yürüyüşçüler ve diğer ziyaretçilerle paylaşırsınız. Olta atış koridoru boş kalmıyorsa avı erteleyin.",
  longIntro: [
    "Bu sayfa Selimpaşa Duruman'ın Halaskargazi Caddesi ile açık Marmara arasında kalan kumluk kesimini kapsar. Belediye sahil bandındaki kamu merdivenlerini belgeler. İl Yüzme Suyu Komisyonu Duruman'ı Başkent Sitesi önü ve diğer Silivri sahillerinden ayrı tanımlar.",
    "Duruman mevkiini adlandıran tarihli birinci el rapor, kıyıdan boru kurduyla mırmır avını kaydeder. Raporda güncel stok veya yıl boyu av verimi ölçülmemiştir. Raporun Eylül tarihli olması, kumsalda o ay avlanma izni vermez. Bu rehber yüzme dönemi dışında ve kuru kıyıdan erişimle sınırlıdır."
  ],
  planningNotes: [
    "Planı 16 Kasım–31 Mart dönemiyle sınırlayın. Geçici kordon, yerel uyarı ya da yüzücü varsa balık avlamayın.",
    "Kumsal güvenli atışa yeterli mesafe bırakmıyorsa teras veya merdivene geçmeyin. O gün avı erteleyin."
  ],
  seasonalNotes: ["Tarihli mırmır avı kaydı stok tahmini değildir. Güncel boy, miktar ve takım hükümlerini 6/2 ve değişikliklerinden kontrol edin."],
  sources: [municipality, swimmingArea, coastalInventory, catchReport, approachMap, beachMap, law, law2025, law2026],
  researchStatus: "6 Aralık 2026 C+ kıyı araştırması",
  researchSummary: "Selimpaşa Duruman ayrı yüzme alanı ve kumluk olarak doğrulandı. Belediye düzenlemesi güncel kamusal erişimi, tarihli fotoğraflı av raporu mırmırı destekler. Av rehberi yüzme sezonu dışıyla sınırlıdır.",
  fishEvidence: [
    { name: "Mırmır", evidenceLevel: "Tarihli, fotoğraflı ve mevkiye özgü birinci el av raporu", sourceLabel: catchReport.label, sourceUrl: catchReport.url, note: "Av paylaşımı ve aynı kişinin yer teyidi aynı tartışma sayfasındadır. Atış noktası, güncel bolluk ve sezon verimi doğrulanmamıştır." }
  ],
  accommodationOptions: [],
  accessEvidence: [
    { label: municipality.label, value: "2026 yılında belgelenmiş sahil bandı ve kamusal kumsal inişleri", sourceUrl: municipality.url, note: "Kumsala iniş, yaya hattından yapılır. Av için yalnız kuru ve boş kumluk değerlendirilir." },
    { label: approachMap.label, value: "Yaya hattında kıyı yaklaşım noktası", sourceUrl: approachMap.url, note: "Rota pini atış noktasını belirlemez." }
  ],
  navigationVerified: false,
  qualityAssessment: {
    model: "expanded-v2", reviewedAt: date, identityVerified: true, speciesRouteSpecific: true, currentLawResolved: true, safePublicAccessVerified: true,
    independentStrongFamilies: ["Silivri Belediyesi — güncel Halaskargazi kıyı erişimi", "İstanbul İl Yüzme Suyu Komisyonu — 2026 Duruman alan kaydı"],
    localContentVerified: true, fieldOrEquivalentVerified: false, unresolvedRisks: []
  },
  confidenceProfile: {
    model: "evidence-v1", overall: "C", reviewedAt: date,
    identity: { level: "strong", label: "Ayrı Duruman alanı ve Halaskargazi kıyı hattı", note: "Yüzme alanı listesi Duruman'ı Başkent Sitesi önünden ayrı gösterir." },
    species: { level: "partial", label: "Tarihli mırmır avı", note: "Avı yapan kişi Duruman mevkiini belirtir. Güncel stok verisi yoktur." },
    legal: { level: "strong", label: "6/2 ve Duruman yüzme alanı kaydı", note: "Madde 16/5 incelendi. Rota yalnız 16 Kasım–31 Mart ve geçici engel bulunmayan kıyı koşullarıyla sınırlandı." },
    access: { level: "partial", label: "Belgelendirilmiş kamusal kumsal yaklaşımı", note: "Belediye yaya hattını ve kumsala inen merdivenleri belgeler. Güvenli atış alanı yerinde değerlendirilir." },
    field: { level: "unverified", label: "Yeni saha ziyareti yapılmadı", note: "Harita pini kamusal kıyı yaklaşımını gösterir." }
  }
};
