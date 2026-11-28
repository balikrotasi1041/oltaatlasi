import type { EnrichedMera, ResearchSource } from "./meralar-tumu-core";

const date = "2026-11-29";
const slug = "istanbul-sariyer-boyacikoy-baltalimani-acik-kiyi";
const inspection: ResearchSource = {
  label: "İstanbul İl Tarım ve Orman Müdürlüğü — Baltalimanı–Emirgan olta denetimi",
  url: "https://istanbul.tarimorman.gov.tr/Haber/1450/Sariyer-Sahil-Seridinde-Tarabya-Buyukdere-Tarabya-Istinye-Baltalimani-Emirgan-Olmak-Uzere-Toplam-3-Bolgede-Amator-Ve-Sportif-Olta-Balikciligi-Yapanlara-Yonelik-Denetim-Yapilmistir",
  note: "23 Aralık 2020 denetimi Baltalimanı–Emirgan kıyısında amatör olta balıkçılığını belgeler."
};
const inventory: ResearchSource = {
  label: "İstanbul Valiliği — Deniz Çöpleri İl Eylem Planı 2025–2029",
  url: "https://webdosya.csb.gov.tr/db/istanbul/icerikler/den-z-copler--eylem-plan_-son-1-20250106094748.pdf",
  note: "Baltalimanı ve Emirgan'ı ayrı deniz yüzeyi kesimleri olarak, Baltalimanı Kemik Hastanesi ve Emirgan'ı ayrı kıyı envanteri kayıtları olarak listeler."
};
const catchReport: ResearchSource = {
  label: "Balık Avı — Murat Bozkurt'un Boyacıköy kıyı raporu",
  url: "https://www.balikavi.net/konu/istanbul-anadolu-yakasi-av-raporlari.43318/page-5#post-878764",
  note: "25 Kasım 2011 tarihli 91 numaralı birinci el rapor, Boyacıköy ile Emirgan İskelesi arasındaki kıyıda istavrit avını bildirir."
};
const shoreUse: ResearchSource = {
  label: "Sarıyer Posta — Baltalimanı kıyısında kamusal kullanım ve dere ağzı gözlemi",
  url: "https://www.sariyerposta.com/baltalimani-deniz-renk-degistirdi-vatandaslar-endiseli",
  note: "3 Şubat 2026 tarihli saha haberi sahildeki yürüyüşçüleri ve oltacıları belgeler. Güneydeki Kanlıkavak Deresi ağzında gözlenen renk değişiminin nedeni haberde doğrulanmamıştır."
};
const coastPhotos: ResearchSource = {
  label: "wowTURKEY — Baltalimanı kıyı fotoğrafları",
  url: "https://www.wowturkey.com/konu/istanbul-baltalimani.9542/",
  note: "2025'te yayımlanan olta fotoğrafı ve Mayıs 2026 kıyı fotoğrafı kuru sert zemini, kıyı kullanımını ve fener çevresinden ayrılması gereken açık su kenarını gösterir."
};
const shoreMap: ResearchSource = {
  label: "OpenStreetMap — Boyacıköy açık kıyı çizgisi",
  url: "https://www.openstreetmap.org/node/13685222382",
  note: "Boyacıköy durağı yakınında, Baltalimanı Feneri'nin kuzeyinde kalan kıyı çizgisini konumlandırır."
};
const busStop: ResearchSource = {
  label: "İETT — Boyacıköy durağı",
  url: "https://iett.istanbul/StationDetail?dkod=112222",
  note: "Sakıp Sabancı Caddesi üzerindeki kamusal yaklaşım için durak referansıdır."
};
const law: ResearchSource = {
  label: "Tarım ve Orman Bakanlığı — 6/2 amatör avcılık tebliği",
  url: "https://yalova.tarimorman.gov.tr/Sayfalar/Detay.aspx?Liste=Duyuru&OgeId=513",
  note: "Denizdeki olta takımı, tür, boy, miktar ve işaretli yüzme alanı hükümlerinin ana metnidir."
};
const law2025: ResearchSource = {
  label: "Tarım ve Orman Bakanlığı — 2025/12 tebliğ değişikliği",
  url: "https://www.tarimorman.gov.tr/HHGM/Haber/142/",
  note: "6/2'yi değiştiren 16 Nisan 2025 düzenlemesidir."
};
const law2026: ResearchSource = {
  label: "Tarım ve Orman Bakanlığı — 2026/26 tebliğ değişikliği",
  url: "https://rize.tarimorman.gov.tr/Lists/Duyuru/Attachments/361/20260916-5.pdf",
  note: "16 Eylül 2026 değişikliği istavrit için asgari boyu 12 cm olarak günceller, İstanbul ve Çanakkale boğazlarında trafik ayrım şeridinde su ürünleri avcılığını yasaklar."
};

export const coastalRoute20261128: EnrichedMera = {
  slug,
  name: "Boyacıköy–Baltalimanı Açık Kıyısı",
  province: "İstanbul",
  district: "Sarıyer",
  region: "Marmara",
  waterType: "Deniz",
  zone: "Boyacıköy durağına doğru Sakıp Sabancı Caddesi'nin deniz tarafında kalan, Baltalimanı Deniz Feneri'nin kuzeyindeki kamusal açık kıyı. Fener çevresi, dere ağzı, tesis kıyıları ve Emirgan İskelesi ayrı alanlardır.",
  lat: 41.1006274,
  lng: 29.0551232,
  locationPrecision: "Genel bölge",
  summary: "Boyacıköy durağı yakınında, Boğaz'a açılan kısa kıyı kesimidir. Tarihli bir kıyı raporu bu hatta istavrit avını kaydeder. Taşma yapan tekne dalgasına, güçlü akıntıya ve daralan yaya hattına dikkat edin.",
  fish: ["İstavrit"],
  methods: ["Kıyıdan kontrollü çapari", "Hafif kıyı oltası"],
  baits: ["İstavrit çaparisi", "Ufak yapay yem"],
  camping: "Uygun değil",
  vehicleAccess: "Kontrol edilmeli",
  amenities: ["Kıyı yürüyüş hattı", "İETT Boyacıköy durağı"],
  cautions: [
    "Boğaz trafik ayrım şeridine, bağlama noktalarına ve manevra alanlarına olta atmayın. Fener, hastane ve Polisevi sınırlarına girmeyin.",
    "Güneydeki Kanlıkavak Deresi ağzını, renk değişimi, köpük veya keskin koku görülen su kesimlerini kullanmayın. Yerel çevre ve sağlık uyarılarını izleyin.",
    "Geçişi kapatmadan güvenle atış yapabileceğiniz kadar geniş, kuru ve sağlam bir kıyı yoksa takım açmayın. Islak beton kenarından ve suya inen merdivenlerden uzak durun."
  ],
  verification: "29 Kasım 2026: Baltalimanı kıyı envanteri ve denetim kaydı, Boyacıköy odaklı tarihli istavrit raporu, güncel kamusal kullanım kaynakları ve yürürlükteki 6/2 değişiklikleri incelendi.",
  updatedAt: date,
  publishedAt: date,
  researchedAt: date,
  confidence: "C",
  qualityGrade: "C+",
  indexing: "index",
  image: `/images/meralar/ulusal/${slug}.svg`,
  socialImage: `/images/meralar/ulusal/${slug}.svg`,
  navigationNote: "Boyacıköy durağı civarındaki kamusal yürüyüş hattından yaklaşın. Harita pini kıyı çizgisini gösterir. Fener girişini, Polisevi ya da hastane geçişlerini kullanmayın.",
  shoreProfile: "Sakıp Sabancı Caddesi ile Boğaz arasındaki bu kesim, fenerin kuzeyindeki kısa açık kıyıdır. Geçen teknelerin dalgası kuru zemine kadar ulaşabilir. Yaya yolunun daraldığı kısımlarda ve ıslak kıyı kenarında avlanmayın.",
  transport: "Sahil yolu üzerindeki İETT Boyacıköy durağından kamuya açık yaya geçişini kullanın. Özel tesis girişleri ve araç yolu kıyıya geçiş rotası değildir.",
  crowdNote: "Yürüyüş hattı ve araç yolu birbirine yakındır. Çevrede yürüyenler varsa atışı durdurun ve geçiş koridorunu boş bırakın.",
  longIntro: [
    "Bu rota Baltalimanı Feneri'nin kuzeyinde, Boyacıköy durağına yakın kıyı açıklığını kapsar. Emirgan'ın koru ve aktif iskele çevresi kuzeyde ayrı bir rotadır. İl Tarım ve Orman Müdürlüğü Baltalimanı–Emirgan hattında kıyı oltacılığını denetim kaydına almıştır.",
    "Boyacıköy ile Emirgan arasındaki kıyı için tarihli av raporu istavrit bildirir. Burada güncel balık yoğunluğu veya av verimi ölçülmemiştir. Güneydeki dere ağzında 2026'da gözlenen renk değişimi nedeniyle dere ağzı sayfa kapsamı dışında tutulur."
  ],
  planningNotes: [
    "Kıyıda levha veya geçici kordon varsa uyarıyı izleyin. Ortak yaya hattını açık bırakın.",
    "Tekne dalgası ya da akıntı takımı güvenli kıyı açıklığının dışına taşıyorsa avı durdurun."
  ],
  seasonalNotes: ["Tarihli istavrit raporu tek bir av gününe aittir. 2026/26 değişikliğine göre istavrit için asgari boy 12 cm'dir. Deniz avında güncel miktar ve takım hükümlerini de kontrol edin."],
  sources: [inspection, inventory, catchReport, shoreUse, coastPhotos, shoreMap, busStop, law, law2025, law2026],
  researchStatus: "29 Kasım 2026 C+ kıyı araştırması",
  researchSummary: "Valilik kıyı envanteri ile ayrı Baltalimanı kimliği, İl Tarım denetimi ile kıyı oltacılığı, tarihli Boyacıköy raporu ile istavrit ve güncel gözlem ile kamusal yaklaşım doğrulandı.",
  fishEvidence: [
    { name: "İstavrit", evidenceLevel: "Tarihli ve kıyı kesimi belirten birinci el av raporu", sourceLabel: catchReport.label, sourceUrl: catchReport.url, note: "Rapor Boyacıköy–Emirgan İskelesi kıyı hattını açıkça adlandırır." }
  ],
  accommodationOptions: [],
  accessEvidence: [
    { label: shoreUse.label, value: "2026 sahil yürüyüşü ve kıyıdan olta kullanımı", sourceUrl: shoreUse.url, note: "Kamuya açık kıyı kullanımı belgelenir. Kanlıkavak Deresi ağzı kapsam dışıdır." },
    { label: shoreMap.label, value: "Fener dışında kalan Boyacıköy kıyı referansı", sourceUrl: shoreMap.url, note: "Yaya ve kıyı güvenliği koşulları ziyaret günü kontrol edilir." }
  ],
  navigationVerified: false,
  qualityAssessment: { model: "expanded-v2", reviewedAt: date, identityVerified: true, speciesRouteSpecific: true, currentLawResolved: true, safePublicAccessVerified: true, independentStrongFamilies: ["İstanbul İl Tarım ve Orman Müdürlüğü — Baltalimanı kıyı denetimi", "İstanbul Valiliği — Baltalimanı kıyı envanteri"], localContentVerified: true, fieldOrEquivalentVerified: false, unresolvedRisks: [] },
  confidenceProfile: {
    model: "evidence-v1", overall: "C", reviewedAt: date,
    identity: { level: "strong", label: "Ayrı Baltalimanı kıyı kaydı ve Boyacıköy harita referansı", note: "Fenerin kuzeyindeki kamusal kesim Emirgan iskele rotasından ayrılır." },
    species: { level: "partial", label: "Tarihli Boyacıköy–Emirgan kıyı avı", note: "İstavrit kaydı kıyı kesimiyle ilişkilidir. Güncel stok ölçülmemiştir." },
    legal: { level: "strong", label: "6/2 ve değişiklikleri", note: "Boğaz trafik ayrım şeridi, deniz olta kuralları ve yerel alan kayıtları incelendi." },
    access: { level: "partial", label: "Belgelenmiş kamusal yürüyüş kıyısı", note: "Fener, dere ağzı ve tesis girişleri dışında yalnız uygun kuru kıyı açıklığı değerlendirilir." },
    field: { level: "unverified", label: "Yeni saha ziyareti yapılmadı", note: "Konum kıyı çizgisi için harita referansıdır." }
  }
};
