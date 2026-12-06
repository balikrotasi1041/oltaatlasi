import type { EnrichedMera, ResearchSource } from "./meralar-tumu-core";

const date = "2026-12-06";
const slug = "istanbul-arnavutkoy-karaburun-ondeniz-dogu-kiyisi";

const coast: ResearchSource = {
  label: "TÜRÇEV — Arnavutköy Belediyesi Karaburun Plajı",
  url: "https://www.mavibayrak.org.tr/turkiye/plaj.aspx?plaj_refno=2134",
  note: "2026 kaydı kumlu kıyının halk plajı olduğunu ve toplu taşıma bulunduğunu gösterir."
};
const beachMap: ResearchSource = {
  label: "TÜRÇEV — Karaburun Plajı'nın erişim haritası",
  url: "https://www.mavibayrak.org.tr/images/plaj/493109361Karaburun%20Plaj%C4%B1%20Haritas%C4%B1.png",
  note: "Şematik harita kamusal plajı barınağın doğusunda gösterir. Atış noktası veya av izni belgesi değildir."
};
const swimming: ResearchSource = {
  label: "Anadolu Ajansı — İstanbul İl Yüzme Suyu Komisyonunun 2026 listesi",
  url: "https://www.aa.com.tr/tr/gundem/istanbulda-95-nokta-yuzme-alani-olarak-belirlendi/3952780",
  note: "2026 listesi Durusu Karaburun Öndeniz Doğu tarafını, Arka Deniz ve Yeniköy yüzme alanlarından ayrı adla kaydeder."
};
const inspection: ResearchSource = {
  label: "İstanbul İl Tarım ve Orman Müdürlüğü — Karaburun kıyı bandı denetimi",
  url: "https://istanbul.tarimorman.gov.tr/Sayfalar/Detay.aspx?TermId=0069152d-9984-4dd2-a999-f06cd66392fc&TermSetId=013f24a8-4f3b-4247-8a02-33d0fbf2782a&TermStoreId=368e785b-af33-487d-a98d-c11d5495130b&UrlSuffix=1313",
  note: "Karaburun kıyı merasını ve balıkçı barınağını ayrı adlarla içeren resmî denetim kaydıdır."
};
const municipality: ResearchSource = {
  label: "Arnavutköy Belediyesi — Karaburun Halk Plajı 2026 duyurusu",
  url: "https://www.arnavutkoy.bel.tr/haberler/1524/arnavutkoyuen-mavi-bayrakli-karaburun-sahili-istanbulun-yeni-gozdesi",
  note: "26 Haziran 2026 tarihli duyuru Karaburun Halk Plajı kimliğini ve kamusal kıyı kullanımını belgeler."
};
const shoreMap: ResearchSource = {
  label: "Rota Senin — 24 Kasım 2026 Karaburun kıyı gözlemi",
  url: "https://www.rotasenin.com/karaburun-plaji-arnavutkoy",
  note: "Karaburun plajı için yaklaşık kıyı yaklaşım koordinatını, liman çevresini, Yeniköy yönünü ve dalga riskini belirtir."
};
const catchReport: ResearchSource = {
  label: "Balık Sevdam — 19 Mayıs 2018 Karaburun liman dışı kıyı avı kaydı",
  url: "https://www.baliksevdam.com/konu/istanbul-karaburun-hk.20839/page-3",
  note: "Birinci el paylaşım, limanın sağında kalan sahilden oltaya bir trakonya geldiğini kaydeder. Plaj haritasıyla birlikte bu tarif doğudaki açık kıyı olarak yorumlanır. Raporda pusula yönü ve kesin atış noktası yoktur."
};
const weather: ResearchSource = {
  label: "Arnavutköy Kaymakamlığı — yüksek dalgaya bağlı geçici denize giriş yasağı",
  url: "https://www.arnavutkoy.gov.tr/5442-sayili-il-idaresi-kanunu-geregince-30-31-temmuz-2026-persembe-ve-cuma-gunleri-denize-girmek-yasaklanmistir",
  note: "Temmuz 2026 tarihli ilçe duyurusu, yüksek dalganın geçici yerel kısıtlama nedeni olduğunu gösterir."
};
const transit: ResearchSource = {
  label: "İETT — 336K güzergâhı ve Karaburun Limanı durağı",
  url: "https://www.iett.istanbul/RouteStation/RouteDetail?hkod=336K&routename=YEN%C4%B0K%C3%96Y+%2F+KARABURUN+-+MESC%C4%B0D%C4%B0+SELAM",
  note: "Kumsala yürüyüş için Karaburun Limanı durağını gösterir. Liman sahasına giriş doğrulaması olarak kullanılmaz."
};
const handling: ResearchSource = {
  label: "Tarım ve Orman Bakanlığı yayın arşivi — amatör balıkçılık güvenliği",
  url: "https://cdniys.tarimorman.gov.tr/api/File/GetGaleriFile/425/DosyaGaleri/1010/114.pdf#page=78",
  note: "Trakonyayı temas riski taşıyan zehirli balıklar arasında sayar."
};
const law: ResearchSource = {
  label: "Tarım ve Orman Bakanlığı — 6/2 amatör avcılık tebliği",
  url: "https://trabzon.tarimorman.gov.tr/Sayfalar/Detay.aspx?Liste=Duyuru&OgeId=241",
  note: "Madde 16/5, 1 Nisan–15 Kasım arasında kıyıdan 200 metreyi geçmeyen şamandıralı yüzme alanlarında su ürünleri avcılığını yasaklar."
};
const law2025: ResearchSource = {
  label: "Tarım ve Orman Bakanlığı — 2025/12 değişikliği",
  url: "https://sanliurfa.tarimorman.gov.tr/Sayfalar/Detay.aspx?Liste=Duyuru&OgeId=572",
  note: "16 Nisan 2025 tarihli 6/2 tebliğ değişikliğidir."
};
const law2026: ResearchSource = {
  label: "Tarım ve Orman Bakanlığı — 2026/26 değişikliği",
  url: "https://rize.tarimorman.gov.tr/Lists/Duyuru/Attachments/361/20260916-5.pdf",
  note: "16 Eylül 2026 tarihli 6/2 tebliğ değişikliğidir. Boğaz trafik ayrım şeridi yasağı bu açık Karadeniz kıyı kesimi dışındadır."
};

export const karaburunRoute20261206: EnrichedMera = {
  slug,
  name: "Karaburun Öndeniz Doğu Kıyısı",
  province: "İstanbul",
  district: "Arnavutköy",
  region: "Marmara",
  waterType: "Deniz",
  zone: "Karaburun balıkçı barınağının doğusunda, Yeniköy yönündeki Öndeniz kumluğunun kamusal kıyı kesimi. Barınak, mendirek, açıkta kalan kayalar ve Yeniköy Halk Plajı kapsam dışıdır.",
  lat: 41.3396,
  lng: 28.6902,
  locationPrecision: "Genel bölge",
  summary: "Karaburun barınağının Yeniköy yönündeki Karadeniz kıyısıdır. Tarihli kıyı raporunda trakonya yan avı bildirilir. Rehber yalnız 16 Kasım–31 Mart arasında, dalganın erişmediği kuru ve açık kamusal kumsalı kapsar.",
  fish: ["Trakonya"],
  methods: ["Kuru kumdan kontrollü dip oltası"],
  baits: ["Kesilmiş balık yemi"],
  camping: "Uygun değil",
  vehicleAccess: "Kontrol edilmeli",
  amenities: ["Kamusal kumsal", "Karaburun Limanı İETT durağı"],
  cautions: [
    "1 Nisan–15 Kasım arasında kıyıdan 200 metreyi geçmeyen şamandıralı yüzme alanlarında av yasaktır. Yüzücüler, yasak levhası veya geçici kordon varken olta atmayın.",
    "Karadeniz dalgası kuru görünen kumu da basabilir. Suya girmeyin. Dalgakırana, barınak mendireğine veya açıktaki kayalara çıkmayın. Yüksek dalga ve kıyı uyarısında avı erteleyin.",
    "Trakonyanın dikenlerine çıplak elle dokunmayın. Güvenli biçimde ayıramayacağınız balığı elde tutmayın. İğne ve misina artıklarını kıyıda bırakmayın."
  ],
  verification: "6 Aralık 2026: Karaburun'un kamusal kıyı yaklaşımı, Öndeniz Doğu yüzme alanının ayrı adı, tarihli liman dışı trakonya kaydı, 6/2 değişiklikleri ve ilçe dalga uyarıları incelendi.",
  updatedAt: date,
  publishedAt: date,
  researchedAt: date,
  confidence: "C",
  qualityGrade: "C+",
  indexing: "index",
  image: `/images/meralar/ulusal/${slug}.svg`,
  socialImage: `/images/meralar/ulusal/${slug}.svg`,
  navigationNote: "Karaburun Limanı durağı yakınından kamusal sahil güzergâhını takip edin. Pin kıyı yaklaşımını gösterir. Barınak, çalışma sahası ve çevrili kıyılara girmeyin.",
  shoreProfile: "Karaburun Öndeniz'in Yeniköy yönündeki kesimi açık Karadeniz'e bakar. Kumsalın kuru genişliği dalga ve rüzgârla değişir. Suyun ulaştığı banttan, mendirek taşlarından ve kıyı çalışması çevresinden uzak durun.",
  transport: "İETT 336K hattındaki Karaburun Limanı durağından kıyının açık kamusal girişine yürüyün. Sefer ve giriş koşullarını yola çıkmadan önce kontrol edin.",
  crowdNote: "Yürüyüşçülerin kullandığı kıyı hattında açık bir atış koridoru yoksa takım açmayın.",
  longIntro: [
    "Öndeniz Doğu, Karaburun balıkçı barınağının Yeniköy yönündeki açık kumluk kıyısında yer alır. İstanbul İl Yüzme Suyu Komisyonu Öndeniz Doğu tarafını Arka Deniz'den ayrı listeler. Buradaki yaklaşım kamusal kumsal üzerinden ve barınak dışındadır.",
    "19 Mayıs 2018 avına ilişkin birinci el paylaşım, limanın sağındaki sahilden bir trakonya yan avını kaydeder. Buradaki sağ tarifi, karadan denize bakış ve plaj haritasıyla birlikte doğu kıyısı olarak yorumlandı. Kesin atış noktası ile güncel av verimi bilinmiyor. Sayfa, zehirli dikeni bulunan bu balığı hedef olarak önermez."
  ],
  planningNotes: [
    "Kıyı kullanımını 16 Kasım–31 Mart ile sınırlayın. Geçici kapatma veya kaymakamlığın yüksek dalga duyurusu varsa gitmeyin.",
    "Kumsalda atış mesafesi kalmadığında barınak veya mendireğe geçmeyin. Karaburun’da dalga hızla yükseldiğinde kıyıdan ayrılın."
  ],
  seasonalNotes: ["Tarihli trakonya gözlemi mevsimsel bolluk ölçümü değildir. Amatör deniz avında güncel 6/2 tebliğinin takım, tür, boy ve miktar hükümleri geçerlidir."],
  sources: [coast, beachMap, swimming, inspection, municipality, shoreMap, catchReport, weather, transit, handling, law, law2025, law2026],
  researchStatus: "6 Aralık 2026 C+ kıyı araştırması",
  researchSummary: "Öndeniz Doğu'nun ayrı kıyı kimliği ve kamusal yaklaşımı kurumsal kayıtlardan, trakonya varlığı tarihli kıyı raporundan ve dönem koşulları yürürlükteki 6/2 metninden doğrulandı.",
  fishEvidence: [
    { name: "Trakonya", evidenceLevel: "Tarihli ve kıyı kesimine özgü birinci el yan av kaydı", sourceLabel: catchReport.label, sourceUrl: catchReport.url, note: "Paylaşım limanın sağındaki sahili tarif eder. Trakonya hedef tür olarak önerilmez." }
  ],
  accommodationOptions: [],
  accessEvidence: [
    { label: coast.label, value: "Liman dışında kumlu halk plajı ve toplu taşıma", sourceUrl: coast.url, note: "Güncel giriş koşulu, geçici kordon, yüzücüler ve yerel levhalar yerinde kontrol edilir." },
    { label: shoreMap.label, value: "Kasım 2026 kıyı yaklaşımı", sourceUrl: shoreMap.url, note: "Yaklaşık pin atış noktası değildir." }
  ],
  navigationVerified: false,
  qualityAssessment: {
    model: "expanded-v2", reviewedAt: date, identityVerified: true, speciesRouteSpecific: true,
    currentLawResolved: true, safePublicAccessVerified: true,
    independentStrongFamilies: ["TÜRÇEV — Karaburun Plajı 2026 kaydı", "İstanbul İl Yüzme Suyu Komisyonu — Öndeniz Doğu"],
    localContentVerified: true, fieldOrEquivalentVerified: false, unresolvedRisks: []
  },
  confidenceProfile: {
    model: "evidence-v1", overall: "C", reviewedAt: date,
    identity: { level: "strong", label: "Öndeniz Doğu alan kaydı ve kıyı yaklaşımı", note: "Barınak dışındaki Karadeniz kıyısı, Arka Deniz ve Yeniköy'den ayrılır." },
    species: { level: "partial", label: "Tarihli trakonya yan avı", note: "Limanın sağındaki kıyı tanımı plaj haritasıyla birlikte yorumlandı. Kesin atış noktası ve güncel stok ölçümü yoktur." },
    legal: { level: "strong", label: "6/2, değişiklikleri ve yerel alan kaydı", note: "Madde 16/5 ve yürürlükteki değişiklikler incelendi. Rota 16 Kasım–31 Mart dönemindeki açık kıyıyla sınırlıdır." },
    access: { level: "partial", label: "Belgelenmiş halk plajı", note: "Kamusal yaklaşım varken ve kuru kumluk güvenliyken değerlendirilir." },
    field: { level: "unverified", label: "Yeni saha ziyareti yapılmadı", note: "Konum yaklaşık erişim referansıdır." }
  }
};
