// SPL 1019 Gayrimenkul Mevzuatı — Resmî 17 Alt Konu Başlığı (MKT: 30.06.2026)
const CHAPTERS = [
  {
    "id": 1,
    "short": "III-62.3 Tebliği",
    "weight": 9,
    "title": "1. Gayrimenkul Değerleme Kuruluşları Hakkında Tebliğ (III-62.3)",
    "notes": [
      "Kapsam dışı değerleme raporlarına ilişkin şikâyetler münhasıran TDUB'a yapılır ve Birlik kararları kesindir (m.1). Kurul yetkilendirmesi kuruluşun işlemlerinin tekeffülü anlamına gelmez (m.6).",
      "Yetkilendirme şartları: Anonim şirket, unvanda 'gayrimenkul/taşınmaz değerleme', tüm paylar nama yazılı, asgari 1.000.000 TL nakit ödenmiş sermaye (her yıl YDO ile güncellenir) (m.4).",
      "Ortaklık & Kadro: Pay ve oy haklarının en az %51'i en az 2 SDU'ya ait olmalı (banka/kamu %51+ ortaklığında pay şartı aranmaz, YK kararıyla en az 2 SDU atanır). En az 2'si SDU olmak üzere asgari 10 tam zamanlı GDU + kadronun en az %10'u GDU Yardımcısı (m.4, 8).",
      "Tecrübe şartları: KDU 1 yıl, GDU 3 yıl (4 yıllık üni + GD lisansı), SDU 5 yıl + %10 pay (raporları tek başına imzalamaya yetkili) (m.3, 8, 9).",
      "SDU pay devirleri ve tüm esas sözleşme değişiklikleri SPK uygun görüşüne tabidir (uygun görüşsüz SDU pay devri hükümsüzdür). Diğer pay devirleri, şube açılışı ve rutin bildirimler 6 iş günü içinde Kurula bildirilir (m.10, 11, 26).",
      "SP mevzuatı kapsamındaki değerlemelerde dışarıdan hizmet alınamaz; kapsam dışı işlerde dışarıdan hizmet hasılatı toplam hasılatın %25'ini geçemez (m.11).",
      "Emlak komisyonculuğu kesin yasaktır. Uzmanlar hizmet verdikleri müşteri ve iştiraklerinde 2 yıl görev alamaz. Mahkeme bilirkişiliği ve eğitmenlik tam zamanlılığa aykırı değildir (m.12, 14).",
      "Bağımsızlığı kaldıran haller: 3. derece dahil kan/sıhri hısımlar ve eşin menfaati; son 2 yıl ortaklık/yöneticilik/ticari ilişki; geçmiş yıl ücretinin geçerli nedensiz ödenmemesi; son 5 takvim yılında toplam hasılatın %40'ından fazlasının tek kişi/bağlı ortaklıklardan elde edilmesi (m.17).",
      "Nihai değer peşin satış fiyatı esasıyla TL ve KDV hariç takdir edilir (KDV ayrıca eklenir). Rapor ve çalışma kağıtları en az 10 yıl saklanır; sitede 5 yıllık finansal rapor yayınlanır (m.23, 26, 27)."
    ],
    "splCode": "4.1",
    "lawRef": "III-62.3 sayılı SPK Tebliği",
    "subtopics": [
      "Yetkilendirme ve Kuruluş Şartları",
      "Ortaklık ve Kadro Yapısı",
      "Bağımsızlık ve Yasaklar",
      "Raporlama, Sır Saklama ve Denetim"
    ],
    "splPageStart": null,
    "splPageEnd": null
  },
  {
    "id": 2,
    "short": "Türk Medeni Kanunu",
    "weight": 10,
    "title": "2. Türk Medeni Kanunu (Taşınmaz Mülkiyeti, Sınırlı Ayni Haklar, Zilyetlik, Tapu Sicili)",
    "notes": [
      "Ayni hak ilkeleri: Sınırlı sayı, belirlilik, aleniyet, zamanaşımına uğramama, kıdeme öncelik (rehinlerde kıdeme öncelik yerine 'sabit derece ilkesi' geçerlidir, m.871).",
      "Paylı mülkiyette olağan yönetim tek başına, önemli yönetim (kira, paydaşlıktan çıkarma) pay+paydaş çoğunluğu, olağanüstü yönetim/tasarruf oybirliği ister. Elbirliği mülkiyetinde her işlem oybirliği gerektirir (m.688-703).",
      "Taşınmaz mülkiyetinin konusu: Arazi, tapuda ayrı sayfaya kayıtlı bağımsız-sürekli haklar (en az 30 yıl veya süresiz) ve kat mülkiyeti kütüğüne kayıtlı bağımsız bölümler (m.704).",
      "Tescilsiz kazanma halleri: İşgal, miras, kamulaştırma, cebri icra, mahkeme ilamı (m.705/II). Taşınmaz satış sözleşmesi resmi şekle tabidir, mülkiyet tescille geçer.",
      "Kazandırıcı zamanaşımı: Olağan (m.712) = yolsuz tescil + iyi niyet + 10 yıl; Olağanüstü (m.713) = tapusuz/maliki belirsiz/20 yıl önce gaip + 20 yıl (iyi niyet aranmaz).",
      "Yasal önalım (şufa) hakkı paylı mülkiyette payın 3. kişiye satışında doğar (cebri icra, bağış, miras, kamulaştırma, paydaşa satışta doğmaz); bildirimden 3 ay, her halde 2 yıl içinde dava ile kullanılır (m.732-733). Alım/geri alım/önalım şerh etkisi en fazla 10 yıl.",
      "İrtifaklar: İntifa (gerçek kişi ömür boyu, tüzel kişi max 100 yıl; kullanılması devredilebilir), Oturma/Sükna (sadece taşınmaz ve gerçek kişi; kullanılması dahi devredilemez), Üst hakkı (max 100 yıl; sürenin 3/4'ü dolunca 100 yıl daha uzatılabilir).",
      "Taşınmaz rehni: İpotek, ipotekli borç senedi, irat senedi (kişisel sorumluluk yok). Anapara ipoteğinde yan alacaklar limite ek, üst sınır ipoteğinde limit içindedir. Lex Commissoria (borç ödenmezse mülkiyetin geçmesi) kesin geçersizdir (m.873). Kanuni ipotek tescil süresi 3 aydır.",
      "Zilyetlik davası: öğrenmeden 2 ay, her halde 1 yıl (m.984). 3091 s. Kanun idari koruma: öğrenmeden 60 gün, her halde 1 yıl (kamu mallarında süre yok). Tapu siciline güven (m.1023) iyi niyetli 3. kişiyi derhal korur; Devletin sorumluluğu (m.1007) kusursuz ve aslidir."
    ],
    "splCode": "4.2",
    "lawRef": "4721 sayılı TMK (m.704-761, 779-938, 973-1027)",
    "subtopics": [
      "Taşınmaz Mülkiyeti ve Kazanımı",
      "Paylı ve Elbirliği Mülkiyet",
      "Sınırlı Ayni Haklar (İrtifak, Rehin, Yük)",
      "Zilyetlik ve Tapu Sicili"
    ],
    "splPageStart": null,
    "splPageEnd": null
  },
  {
    "id": 3,
    "short": "İmar Kanunu",
    "weight": 12,
    "title": "3. İmar Kanunu (3194) ve İlgili Yönetmelikler (PAİY / MPYY)",
    "notes": [
      "Hüküm uygulama sırası: (1) İmar/Özel Kanunlar > (2) İmar Planı > (3) Plan Notları > (4) Yönetmelikler. Nüfusu 10.000'i aşan yerleşmelerde imar planı zorunludur (m.7).",
      "Plan hiyerarşisi: Mekânsal Strateji Planı (1/250.000-500.000) > Çevre Düzeni Planı (1/50.000-100.000) > Nazım İmar Planı (1/5.000-25.000) > Uygulama İmar Planı (1/1.000). Alt plan uyumu 1 yıl + üst kurum resen 6 ay = toplam 18 ay.",
      "Planlar belediye/valilik ilan yeri ve internette 1 ay (30 gün) askıya çıkarılır; plan değişikliğinde alanda en az 2 tabela ile 30 gün duyuru yapılır. İtiraz 15 gün içinde karara bağlanır; kesinleşen planlara dava süresi her halde 5 yıldır (m.8/b).",
      "DOP (m.18) üst sınırı %45'tir. Kapanan yollar önce DOP'tan düşülür. Parselasyon planı imar planı kesinleşmesinden itibaren 5 yıl içinde yapılır ve 1 ay askıya çıkarılır. İmar Hakkı Aktarımında alıcı parsel emsali max %30 artırılabilir (m.13).",
      "Yapı ruhsatı başvurusu 30 günde sonuçlanır (m.22). Yapıya başlama 2 yıl, bitirme 5 yıl (m.29); en çok 2 kez 5'er yıl yenilenebilir. Yapı kullanma izni (iskan) 30 günde sonuçlanır; iskansız yapıya elektrik/su/kanalizasyon bağlanamaz (m.30-31).",
      "Ruhsatsız/aykırı yapı (m.32): Mühürleme en geç 7 günde tapu beyanlar hanesine bildirilir. En çok 1 ayda uygun hale getirilmezse yıkım kararı alınır; 2 ayda karar alınmayan veya 6 ayda yıkılmayan yapıyı Bakanlık yıkar ve maliyeti %100 fazlasıyla idareden tahsil eder.",
      "Madde 42 idari para cezaları 10 iş gününde verilir (fenni mesul bildirimi 6 iş günü). Ruhsatsız yapı artırım oranı %180, can-mal güvenliği tehdidi %100, yapılaşmaya yasak alan %80'dir. Ruhsatsız yapıya hazır beton cezası 500.000 TL'dir.",
      "Değer Artış Payı (Ek m.8 — güncel): Değer farkının %90'ı alınır (en az 2 lisanslı GDK ortalamasından az olmamak üzere). Peşin ödemede %10 indirim (1 ay), taksitte 4 taksit (1., 6., 12., 18. ay, TÜFE). Ödenmeden satış ve ruhsat yapılamaz.",
      "PAİY: Belirsiz TAKS max %40; çekme+KAKS varsa TAKS max %60. Emsal harici alan toplamı emsale esas alanın %30'unu aşamaz (yangın merdiveni, 6 m² hol, bodrumda zorunlu otoparkın 2 katı, sığınak %30'a dahil değildir)."
    ],
    "splCode": "4.3",
    "lawRef": "3194 sayılı İmar Kanunu, PAİY, MPYY",
    "subtopics": [
      "Mekânsal Planlama Kademeleri",
      "Parselasyon ve DOP/DOPO (m.18)",
      "Yapı Ruhsatı ve İskân (Yapı Kullanma)",
      "İmar Cezaları ve Yıkım"
    ],
    "splPageStart": null,
    "splPageEnd": null
  },
  {
    "id": 4,
    "short": "İskân Kanunu",
    "weight": 4,
    "title": "4. İskân Kanunu (5543) ve Uygulama Yönetmeliği",
    "notes": [
      "Göçmenlerin vatandaşlığa alınması Cumhurbaşkanı kararıyladır; Göçmen Belgesi 2 yıl geçerlidir (m.7-8). Merkezî İskân Komisyonu oy çokluğu, Mahallî İskân Komisyonu oy birliği ile karar alır (m.18).",
      "Başvuru süreleri: İskânlı göçmenler gelişten 2 yıl (m.10), göçebeler duyuru bitiminden 180 gün (m.11), yerleri kamulaştırılanlar duyuru bitiminden 90 gün (m.12; duyuru 30 gün).",
      "Temlike vali/kaymakam yetkilidir; taşınmaz yaşayan aile fertleri adına eşit hisselerle tescil edilir ve Hazine lehine 1. derece 1. sırada ipotek konulur (m.19, 27/6).",
      "Takyit (m.21): Borç ödenmeden satılamaz/haczedilemez; en erken 5. yılın sonunda borcun tamamı ödenirse tapudaki belirtme kaldırılır.",
      "Borçlandırma (m.27): Taşınmaz borcu faizsizdir; 60. ayda (5 yıl ödemesiz) ilk taksit olmak üzere 15 yılda 15 eşit taksitte ödenir. Sözleşme aşamasında peşin ödemede %65 indirim yapılır. İşletme/konut kredileri faize (%2; yöresel %1; arsa %5) tabidir.",
      "Kıymet Takdir Komisyonu rayiç bedeline hak sahiplerinin 2/3'ünden fazlası itiraz ederse Bakanlık görüşüyle 2 SPK lisanslı GDK raporunun ortalaması esas alınabilir (Yön. m.15/3)."
    ],
    "splCode": "4.4",
    "lawRef": "5543 sayılı İskân Kanunu ve Yönetmeliği",
    "subtopics": [
      "Göçmen ve İskân Kavramları",
      "Arazi/Arsa Temini ve Şartları",
      "Hak Sahipliği ve Temlik Kısıtlamaları (10 Yıl)"
    ],
    "splPageStart": null,
    "splPageEnd": null
  },
  {
    "id": 5,
    "short": "Kat Mülkiyeti",
    "weight": 8,
    "title": "5. Kat Mülkiyeti Kanunu (634)",
    "notes": [
      "Yapı kullanma izni düzenlenen yapılarda cins değişikliği ve kat irtifakından kat mülkiyetine geçiş re'sen yapılır ve döner sermaye bedelinden muaftır (m.10/5).",
      "Arsa payı kuruluş tarihindeki konum/büyüklük değerine göre belirlenir; sonradan oluşan değer değişimiyle değiştirilemez, ayrı devredilemez. Anagayrimenkulde ortaklığın giderilmesi ve diğer kat maliklerinin önalım hakkı yoktur (m.3, 5, 7, 8).",
      "Kat irtifaklı yapıda bina fiilen tamamlanmış ve bağımsız bölümlerin 2/3'ü fiilen kullanılmaya başlanmışsa kat mülkiyeti yönetim hükümleri uygulanır (m.17/son).",
      "Ortak giderler (m.20): Kapıcı, kaloriferci, bahçıvan, bekçi giderleri EŞİT; sigorta, bakım-onarım-güçlendirme, yönetici aylığı ve ortak tesis işletme giderleri ARSA PAYI oranında paylaşılır. Gecikme tazminatı aylık %5'tir.",
      "Yasak işler (m.24): Hastane, dispanser, klinik, poliklinik, ecza lab. KESİN YASAKTIR (muayenehane hariç). Meskende lokanta, fırın, dükkân, eğlence yeri açılması OYBİRLİĞİ gerektirir.",
      "Çoğunluklar: Yönetim planı değişikliği (m.28) ve ortak yerlerde inşaat/dış cephe boyası (m.19) = 4/5. İlk toplantı, yönetici ve denetçi seçimi = Sayı + Arsa Payı çoğunluğu. Kat ilavesi ve çatı/duvar reklam kiralaması = Oybirliği (m.44-45).",
      "Oy sınırları (m.31): Bir malik toplam oyların max 1/3'ünü kullanabilir. Bir vekil oy sayısının max %5'ini kullanabilir (40 ve daha az bağımsız bölümde max 2 kişi).",
      "8 ve üzeri bağımsız bölümde yönetici mecburidir (m.34). Sulh mahkemesinin atadığı yönetici 6 ay değiştirilemez. Kat maliki yönetici, karar yoksa normal yönetim giderlerinin yarısına katılmaz (m.40). Devre mülk sadece meskende ve en az 7 gün kurulur (m.59)."
    ],
    "splCode": "4.5",
    "lawRef": "634 sayılı Kat Mülkiyeti Kanunu",
    "subtopics": [
      "Bağımsız Bölüm, Eklenti ve Ortak Yerler",
      "Kat İrtifakı ve Kat Mülkiyeti Kurulması",
      "Kat Malikleri Kurulu ve Çoğunluklar (4/5, 5/5)",
      "Yönetim Planı ve Giderlere Katılma"
    ],
    "splPageStart": null,
    "splPageEnd": null
  },
  {
    "id": 6,
    "short": "Belediye Kanunu",
    "weight": 5,
    "title": "6. Belediye Kanunu (5393) ve İlgili Yönetmelikler",
    "notes": [
      "Kuruluş (m.4, 9, 11): Nüfusu 5.000+ yerlerde kurulabilir (il/ilçe merkezinde zorunlu); kurulu belediyeye 5.000 m'den yakın kurulamaz. Mahalle nüfusu en az 500. 18.06.2025 (7551 s.K.) ile nüfusu 2.000'in altına düşen belediyeler köye dönüştürülür. Kesinleşen sınır 5 yıl değiştirilemez.",
      "Meclis her ayın ilk haftası toplanır; karar yeter sayısı katılanların salt çoğunluğu (üye tam sayısının 1/4'ünden az olamaz). Başkan hukuka aykırı kararı 5 gün içinde iade eder. Encümen haftada en az 1 toplanır, çekimser oy kullanılmaz.",
      "Yetki ayrımı: 3 yıldan fazla kiralama, max 30 yıl sınırlı ayni hak, imar planı onayı, borçlanma = MECLİS (m.18). Kamulaştırma kararı alma/uygulama ve 3 yıla kadar kiralama = ENCÜMEN (m.34).",
      "Borçlanma (m.68): Borç stok üst sınırı yeniden değerlemeli bütçe gelirlerinin 1 katı (büyükşehir 1,5 katı). Yılı içinde %10'u aşan iç borçlanmada Bakanlık onayı gerekir (Cumhurbaşkanı onaylı büyük altyapı ve SUKAP/AB projeleri sınır dışı).",
      "Arsa/Konut üretimi (m.69): Tarım arazileri ve özel koruma alanları hariç üretilebilir. Arsalar hariç konut ve işyerlerinin satışı 2886 sayılı Devlet İhale Kanunu'na tabi değildir.",
      "Kentsel dönüşüm ve gelişim alanı (m.73): En az 5 hektar, en çok 500 hektar (kamu mülkiyetinde Cumhurbaşkanı kararı şart). Münferit yapılarda vergi/resim/harçların 1/4'ü alınır."
    ],
    "splCode": "4.6",
    "lawRef": "5393 sayılı Belediye Kanunu",
    "subtopics": [
      "Kuruluş ve Sınır Tespiti (6 Ay)",
      "Belediye Meclisi, Encümen ve Başkan",
      "Taşınmaz Tasarrufu ve Kiralama Yetkileri"
    ],
    "splPageStart": null,
    "splPageEnd": null
  },
  {
    "id": 7,
    "short": "Büyükşehir Kanunu",
    "weight": 4,
    "title": "7. Büyükşehir Belediyesi Kanunu (5216)",
    "notes": [
      "Toplam nüfusu 750.000'den fazla iller kanunla büyükşehir olabilir; sınırı il mülki sınırıdır (30 büyükşehir, m.4-5).",
      "İmar yetkisi (m.7/b): 1/5.000 – 1/25.000 nazım imar planını Büyükşehir yapar/onaylar; ilçenin 1/1.000 uygulama imar ve parselasyon planlarını aynen veya değiştirerek onaylar. Nazım plandan sonra 1 yıl içinde uygulama planı yapmayan ilçenin planını Büyükşehir yapar.",
      "Süreler (m.11, 14): İlçe meclisi imar kararları 3 ay içinde görüşülmezse onaylanmış sayılır. İmar denetiminde bilgi verme 15 gün; eksiklik/ruhsatsız yapı giderilmezse 3 ay sonra Büyükşehir 3194 m.32 ve m.42 yetkilerini kullanır.",
      "Görev paylaşımı (m.7): 1. sınıf gayrisıhhi müesseseler, toptancı halleri, mezbahalar, itfaiye, katı atık bertaraf/depolama, tıbbi/sanayi atık = BÜYÜKŞEHİR. Sıhhi işyerleri, 2.-3. sınıf GSM, katı atıkların kaynakta toplanıp aktarma istasyonuna taşınması = İLÇE.",
      "5393 vs 5216 farkları: Büyükşehir meclisi her ayın 2. haftası toplanır, başkan kararları 7 gün içinde iade eder, ihtisas komisyonları 5-9 kişi, encümen 11 kişidir. Başkan yardımcısı bulunmaz (genel sekreter vardır); ilçe başkanları meclisin doğal üyesidir ancak büyükşehir başkan vekili olamazlar (m.13-21).",
      "İlçe bütçe değişikliğine 10 gün içinde Danıştay'a itiraz edilir (30 günde karar). Büyükşehir bütçe gelirinin max %10'unu ilçelere yardım olarak verebilir (m.25, 27)."
    ],
    "splCode": "4.7",
    "lawRef": "5216 sayılı Büyükşehir Belediyesi Kanunu",
    "subtopics": [
      "Kuruluş Şartı (750.000 Nüfus) ve Sınır",
      "Büyükşehir ve İlçe Belediyesi Yetki Paylaşımı",
      "UKOME ve AYKOME"
    ],
    "splPageStart": null,
    "splPageEnd": null
  },
  {
    "id": 8,
    "short": "Kamulaştırma",
    "weight": 7,
    "title": "8. Kamulaştırma Kanunu (2942)",
    "notes": [
      "Yalnızca Devlet ve kamu tüzel kişileri yeterli ödenekle kamulaştırma yapabilir; bedel nakden ve peşin ödenir. Taksitlendirme (enerji/sulama/iskân/orman/kıyı/turizm): en az 1/6 peşin + max 5 yıl eşit taksit + en yüksek Devlet borcu faizi. Küçük çiftçiye her hâlde peşin (m.3).",
      "Onaylı imar planı veya bakanlık onaylı özel plan/projelerde ayrıca kamu yararı kararı alınmaz/onaylanmaz (m.6). Üniversite kararını rektör, belediye kararını kaymakam/vali onaylar; Cumhurbaşkanı ve Bakanlık kararları onaysızdır (m.5-6).",
      "7. madde şerhi: 6 ay içinde m.10 davası belgesi getirilmezse tapu şerhi re'sen siler. Tapulu taşınmazda satın alma usulü önceliklidir (malik başvurusu 15 gün, anlaşma sonrası tescil/ödeme en geç 45 gün, m.7-8).",
      "Bedel tespiti ve tescil (m.10, 15): Asliye Hukuk Mahkemesi görevlidir. Değer tespitinde DAVA TARİHİ (belgelerin mahkemeye verildiği gün) esas alınır. En az 3 kişilik bilirkişi kurulunda en az 1 SPK lisanslı GDU veya taşınmaz geliştirme YL/DR uzmanı zorunludur.",
      "Kısmen kamulaştırmada artan kısımdaki değer artışı bedelden düşülür ancak indirim bedelin %50'sini geçemez (m.12). Trampa taşınmazının değeri kamulaştırma bedelinin %120'sini aşamaz (m.26).",
      "Geri alma hakkı (m.23): Kesinleşmeden itibaren 5 yıl amaca uygun işlem yapılmazsa doğar, 1 yıl içinde kullanılmazsa düşer (m.3/2 taksitli projelerde uygulanmaz). Acele kamulaştırmada (m.27) mahkeme 7 gün içinde kıymet takdiri yapar.",
      "30/01/2026 itibarıyla yürürlüğe giren AYM kararıyla imar planı kısıtlılığından (hukuki el atma) doğan bedel davalarında İDARİ YARGI görevlidir (Ek m.1)."
    ],
    "splCode": "4.8",
    "lawRef": "2942 sayılı Kamulaştırma Kanunu",
    "subtopics": [
      "Kamu Yararı Kararı ve Onay Mercileri",
      "Satın Alma Usulü ve Bedel Tespiti (m.10)",
      "Taksitle Ödeme (1/6 Peşin, 5 Yıl) ve Küçük Çiftçi",
      "Acele Kamulaştırma ve Geri Alma Hakkı"
    ],
    "splPageStart": null,
    "splPageEnd": null
  },
  {
    "id": 9,
    "short": "Tapu Kanunu",
    "weight": 6,
    "title": "9. Tapu Kanunu (2644) ve Tapu Sicili Tüzüğü",
    "notes": [
      "Ticaret şirketlerinin yetki belgesi 1 yıl geçerlidir; kamu kurumu niteliğindeki meslek kuruluşlarından yetki belgesi istenmez (TST m.18). Yaşlılardan otomatik sağlık raporu istenmez, sadece fiil ehliyetinden şüphe halinde istenir (TST m.19).",
      "Resmi senet tapu müdürlüğünde düzenlenir; taraflar farklı tapu müdürlüklerinde irade açıklayabilir (m.26). Akte ve tescile ilişkin tapu işleri idari emirlerle durdurulamaz (m.28).",
      "Noterde düzenlenen satış vaadi ve arsa payı karşılığı inşaat sözleşmeleri tek tarafın talebiyle şerh edilir; 5 yıl içinde satış yapılmazsa tapu müdürünce re'sen terkin edilir (m.26).",
      "Okuma-yazma bilmeme, imza atamama, kimlik şüphesi ve ölünceye kadar bakma sözleşmesinde 2 tanık zorunludur; engellilerde tanık isteğe bağlıdır (TST m.24). Ret kararına itiraz 15 gün Bölge Müd. + 15 gün Genel Müd. (TST m.26).",
      "Şerh ayrımı: Haciz ve ihtiyati haciz tasarrufu KISITLAR (satılabilir); ihtiyati tedbir, iflas, konkordato ve 31/b şerhi tasarrufu YASAKLAR (TST m.48-49).",
      "Yabancı gerçek kişiler (m.35): Kişi başı ülke genelinde max 30 hektar (Cumhurbaşkanı 2 katına = 60 ha artırabilir), ilçe özel mülkiyet alanının max %10'u. Yapısız taşınmazda 2 yılda proje onayı şart (aykırılıkta max 1 yılda tasfiye). Yabancı alıcı/satıcı satışlarında değerleme raporu zorunludur.",
      "Yabancı ülkede kurulu ticaret şirketleri sadece özel kanunlarla edinebilir; diğer yabancı tüzel kişiler edinemez. Türkiye'de kurulu %50+ yabancı sermayeli şirketler (m.36) faaliyet konusu için edinebilir. Taşınmaz rehninde (ipotek) bu sınırlamalar uygulanmaz. Ölümden 2 yıl içinde intikal olmazsa tapu müdürlüğü yargıya başvurabilir (Ek m.1)."
    ],
    "splCode": "4.9",
    "lawRef": "2644 sayılı Tapu Kanunu ve Tapu Sicili Tüzüğü",
    "subtopics": [
      "Resmî Şekil ve Tescil Yetkilileri",
      "Yabancıların Taşınmaz Edinimi (%10 / 30-60 ha)",
      "Köy Mezarlıkları ve Özel Tescil Hükümleri"
    ],
    "splPageStart": null,
    "splPageEnd": null
  },
  {
    "id": 10,
    "short": "Kadastro Kanunu",
    "weight": 5,
    "title": "10. Kadastro Kanunu (3402)",
    "notes": [
      "İlan süreleri: Kadastro bölgesi 1 ay, çalışma alanı (köy/mahalle) 15 gün, mevki/ada 7 gün önceden ilan edilir (m.2, 4, 6).",
      "Kadastro ekibi: En az 2 teknisyen + muhtar + 3 bilirkişi (40 yaş üstü). Kadastro Komisyonu: Müdür/yardımcısı + 1 kadastro üyesi + kontrol mühendisi/tasarruf kontrol memuru (3 kişi tam üye ile toplanır, oy çokluğuyla karar alır; belgeye karşı tanık dinlenmez, m.3, 10).",
      "Askı ilanı (m.11-12): Ekip bitiminden en geç 3 ay içinde 30 gün süreyle askıya çıkarılır. 30 günde Kadastro Mahkemesinde dava açılmazsa kesinleşir ve en geç 3 ayda tapuya tescil edilir.",
      "10 yıllık hak düşürücü süre (m.12): Kesinleşmeden itibaren 10 yıl geçince kadastro öncesi sebeplerle dava açılamaz. Ancak m.41 teknik hataların düzeltilmesinde (Sulh Hukuk, 30 gün dava) 10 yıllık hak düşürücü süre aranmaz!",
      "Zilyetlikle iktisap (m.14): Tapusuz taşınmazda 20 yıl çekişmesiz/aralıksız zilyetlikle aynı çalışma alanında sulu toprakta 40 dönüm, kuru toprakta 100 dönüm (dahil) iktisap edilebilir; üstü için 31/12/1981 öncesi vergi kaydı vb. belge şarttır.",
      "Kamu orta malları (mera, yaylak) özel siciline yazılır, zamanaşımıyla kazanılamaz (m.16, 18). 22/a yenileme ve Ek m.4 2/B kadastrosu ikinci kadastro sayılmaz; 2/B alanları Hazine adına tescil edilir, fiili kullanıcı/muhdesat beyanlar hanesine yazılır (sadece 30 günlük askı ilanı yapılır)."
    ],
    "splCode": "4.10",
    "lawRef": "3402 sayılı Kadastro Kanunu",
    "subtopics": [
      "Kadastro Çalışma Alanı ve İlan (15 Gün)",
      "Askı İlanı (30 Gün) ve İtirazlar",
      "10 Yıllık Hak Düşürücü Süre (m.12)"
    ],
    "splPageStart": null,
    "splPageEnd": null
  },
  {
    "id": 11,
    "short": "Yapı Denetimi",
    "weight": 5,
    "title": "11. Yapı Denetimi Hakkında Kanun (4708) ve Yönetmeliği",
    "notes": [
      "Kapsam dışı yapılar (m.1): İmar m.26 kamu yapıları ve m.27 ruhsatsız yapılar; bodrum hariç max 2 kat ve toplam 200 m² müstakil yapılar (aynı parselde birden fazla yapı varsa toplamı 200 m²'yi geçince tabi olur); entegre olmayan tarım/hayvancılık; GES ve RES'ler; köy/iskân dışı/nüfusu 5.000 altı belediyede max 2 kat ve 500 m² konutlar.",
      "Kuruluş ortaklarının tamamı mimar/mühendis olmalı; başka ticari faaliyet yasaktır. Yapı sahibi müteahhidi vekil tayin edemez. 75 yaş üstü şantiyede denetim yapamaz (m.2-3).",
      "Sorumluluk süreleri (m.3): Yapı kullanma izni (iskân) tarihinden itibaren taşıyıcı sistemde 15 yıl, taşıyıcı olmayan diğer kısımlarda 2 yıl. Periyodik denetim 5 yılda birdir (Ek m.1).",
      "Güncel hizmet bedeli oranları (7534 s.K. — 5/12/2024 değişikliği, m.5/5): ≤1.000 m² %1,75 (≤500 m²'de max %3,50); 1.001-50.000 m² %1,50; >50.000 m² %1,25. 1 yılı aşan sürede yıllık %5 artar. Güçlendirmede min %25. İdare %3 + Bakanlık %3 pay alır. 500 m² üstü elektronik dağıtıma tabidir.",
      "Teminat 385.079,10 TL (her 1 Şubat Yİ-ÜFE+TÜFE ortalamasıyla güncellenir), haczedilemez ve tedbir konulamaz. Belge iptalinde irat kaydedilir (m.8, Yön. m.32-33).",
      "Cezalar (m.8-9): Asgari idari para cezası 50.000 TL (itiraz 15 gün, ödeme 1 ay). Son 10 yılda 3 kez 1 yıl men veya 15 yılda taşıyıcı sistemde onarılamaz hasar = Merkez Komisyonu teklifiyle Bakanlıkça belge iptali + ortaklara 3 yıl yasak. Görevi kötüye kullanma 6 ay – 3 yıl hapis."
    ],
    "splCode": "4.11",
    "lawRef": "4708 sayılı Yapı Denetimi Kanunu",
    "subtopics": [
      "Yapı Denetim Kuruluşu Şartları ve Hizmet Bedeli (%1,5)",
      "Taşıyıcı (15 Yıl) ve Taşıyıcı Olmayan (2 Yıl) Sorumluluk",
      "Denetçi Yasakları ve İdari Yaptırımlar"
    ],
    "splPageStart": null,
    "splPageEnd": null
  },
  {
    "id": 12,
    "short": "6306 Kentsel Dönüşüm",
    "weight": 7,
    "title": "12. Afet Riski Altındaki Alanların Dönüştürülmesi (6306)",
    "notes": [
      "7471 sayılı Kanun (2023) devrimi: Eski 2/3 çoğunluk kalktı! Riskli yapı parsellerinde kararlar hisseleri oranında paydaşların SALT ÇOĞUNLUĞU (%50+1) ile alınır (izale-i şüyu davası buna engel değildir). Sadece boş parselin tevhidi için boş parselde oybirliği gerekir (m.6).",
      "Yetki ayrımı: Riskli Alan (yapıların en az %65'i imara aykırı alanlar dahil) = CUMHURBAŞKANI; Rezerv Yapı Alanı = BAKANLIK (m.2, Ek m.1). Özel mülkiyetin rezerv alan talebi için arsa m²'sinin %30'u devredilir veya bedeli ödenir (m.3/7).",
      "Riskli yapı tespiti: En geç 10 iş gününde tapu beyanlar hanesine bildirilir. Tutanak yapıya asılır + e-Devlet + muhtarlıkta 15 gün ilanla tebliğ edilir. İtiraz 15 gün içinde yapılır; 7 kişilik teknik heyet (4 üni + 3 Bakanlık/Başkanlık) inceler (m.3).",
      "Tahliye/Yıkım (7471 güncel m.5): Maliklere 90 günden fazla olmamak üzere süre verilir (eski 60+30 kalktı!). Engellemede mülki idare amiri izniyle kolluk kuvveti kapalı kapıları açabilir. İdari dava süresi 30 gündür (m.6/9).",
      "Müteahhit kuralları: Ruhsat öncesi %6 teminat/bina tamamlama sigortası; satış izni tamamlanma oranının %10 altı; 1 yıl işe başlamama veya 6 ay durmada salt çoğunlukla fesih + 30 gün ihtar (m.6/10-14).",
      "Kira yardımı (Yön. m.16): Maliklere riskli yapıda 18 ay, riskli/rezerv alanda max 48 ay; kiracılara 2 kat, sınırlı ayni hak sahibi ve kapıcıya 5 kat defaten. Başvuru 1 yıl (faiz desteği 3 yıl); kira + faiz desteği birlikte alınamaz.",
      "Harç/vergi muafiyeti (m.7/9-10): Mevcut yapının imara uygunluğu aranmaz. Özel uygulamalarda belediye harç/ücret muafiyeti mevcut inşaat alanının 1,5 katına kadardır."
    ],
    "splCode": "4.12",
    "lawRef": "6306 sayılı Afet Riski Kanunu (7471 ile değişik)",
    "subtopics": [
      "Riskli Yapı Tespiti, Tapu Bildirimi (10 Gün) ve İtiraz",
      "Yıkım Süresi (Max 90 Gün) ve Salt Çoğunluk (%50+1)",
      "Rezerv Yapı Alanı, Kira Yardımı ve Muafiyetler"
    ],
    "splPageStart": null,
    "splPageEnd": null
  },
  {
    "id": 13,
    "short": "Taşınmaz Kiraları",
    "weight": 5,
    "title": "13. Taşınmaz Kiralarına İlişkin Mevzuat (TBK & Kamu Taşınmazları)",
    "notes": [
      "Konut ve çatılı işyeri hükümleri kamu kurumlarının kiralarını da kapsar; ancak geçici kullanıma özgülenmiş yerlerin (yazlık/pansiyon) 6 ay ve daha kısa kiralamalarına uygulanmaz (TBK m.339).",
      "Temerrüt ihtar süresi: Genel kiralarda en az 10 gün, konut ve çatılı işyerinde en az 30 gün (TBK m.315). İşyeri kirası devrinde devreden kiracı en fazla 2 yıl müteselsilen sorumludur (m.323).",
      "Güvence / Depozito (TBK m.342): En fazla 3 aylık kira bedeli; vadeli tasarruf hesabına yatırılır. Sözleşme bitiminden 3 ay içinde dava/icra bildirimi yapılmazsa banka kiracıya iade eder.",
      "Kira artışı (TBK m.344): Bir önceki kira yılının TÜFE 12 aylık ortalamasını geçemez. 5 yıldan uzun/5 yıl sonra yenilenen sözleşmelerde hâkim TÜFE + emsal + kiralananın durumuna göre hakkaniyetle belirler. Yeni dönemden en geç 30 gün önce dava/bildirim dönemin başından geçerli olur (m.345).",
      "Sona erme (TBK m.347-349): Kiracı süre bitiminden en az 15 gün önce yazılı bildirim yapmazsa 1 yıl uzar. Kiraya veren ancak 10 yıllık uzama süresi sonunda, izleyen her uzama yılının bitiminden en az 3 ay önce yazılı bildirimle sebepsiz feshedebilir. Aile konutunda eşin açık rızası şarttır.",
      "Yeni malik tahliyesi (m.351): Edinmeden 1 ay içinde yazılı bildirim + 6 ay sonra dava (veya süre bitiminden 1 ay içinde dava). Gereksinim tahliyesinde 3 yıl yeniden kiralama yasağı vardır; ihlalde en az son yıl ödenen 1 yıllık kira tazminatı ödenir (m.355).",
      "Hazine taşınmazları en fazla 10 yıl kiralanır (3 yıldan fazlası Bakanlık izni). 22.05.2026 (7579 s.K.) 4706 Ek m.7 ile kamu taşınmazı net gelirinin %40'ı idarelere, %60'ı kentsel dönüşüm/sosyal konuta aktarılır."
    ],
    "splCode": "4.13",
    "lawRef": "6098 sayılı TBK (m.299-356) & Kamu Taşınmazları",
    "subtopics": [
      "Kira Sözleşmesi, Ayıp ve Güvence Bedeli (3 Ay)",
      "Alt Kira, Kira Artışı ve Tahliye Sebepleri",
      "Hazine Taşınmazlarının Kiralanması"
    ],
    "splPageStart": null,
    "splPageEnd": null
  },
  {
    "id": 14,
    "short": "Emlak Vergisi",
    "weight": 5,
    "title": "14. Emlak Vergisi Kanunu (1319) ve Değerli Konut Vergisi",
    "notes": [
      "Mükellef sırasıyla: Malik > İntifa hakkı sahibi > Malik gibi tasarruf eden. Elbirliği mülkiyette müteselsil, paylı mülkiyette hisse oranında sorumluluk. Emlak vergisi belediyelere aittir; Değerli Konut Vergisi (DKV) GİB'e ödenir ve genel bütçe geliridir.",
      "Oranlar (Normal / Büyükşehir 2 katı): Mesken ‰1 / ‰2; Diğer bina (işyeri) ‰2 / ‰4; Arsa ‰3 / ‰6; Arazi ‰1 / ‰2 (EVK m.8, 18). Cumhurbaşkanı yarısına indirebilir veya 3 katına çıkarabilir.",
      "Sıfır oran (m.8): Hiçbir geliri olmayanlar, sadece SGK aylığı alanlar, gaziler, engelliler, şehit dul ve yetimlerinin Türkiye'de brüt 200 m²'yi geçmeyen tek meskeni (yazlık hariç).",
      "Geçici muaflıklar (m.5, 15): Yeni meskenin 1/4'ü 5 yıl; turizm & yatırım teşvik 5 yıl; doğal afet binaları 10 yıl (5 yılda inşa). Arazide ağaçlandırma 50 yıl, ıslah 10 yıl, bağ/bahçe 2-15 yıl. Arazi istisnası 10.000 TL (arsa hariç).",
      "Bildirim ve ödeme (m.23, 30): Vergi değerini tadil eden sebepte bütçe yılı içinde (son 3 ayda olmuşsa olaydan itibaren 3 ay içinde) belediyeye bildirim. Ödeme 2 taksit: Mart-Nisan-Mayıs ve Kasım. Kısıtlı taşınmazda vergi 1/10 tahsil edilir (satışta zamanaşımına uğramamış 9/10 muaccel olur).",
      "2026 Değerli Konut Vergisi (Seri No: 88 Tebliğ): Alt sınır 17.711.000 TL (aşan kısım matrah). 26.567.000 TL'ye kadar ‰3; 35.425.000 TL'ye kadar ‰6; fazlası ‰10. En düşük değerli 1 mesken muaftır. Beyan 20 Şubat, ödeme Şubat ve Ağustos (2 taksit)."
    ],
    "splCode": "4.14",
    "lawRef": "1319 sayılı Emlak Vergisi Kanunu (Seri No:88)",
    "subtopics": [
      "Bina/Arsa/Arazi Vergisi Oranları ve Büyükşehir Katı",
      "Daimi ve Geçici Muaflıklar",
      "Tadil Sebepleri, Ödeme ve Değerli Konut Vergisi (DKV)"
    ],
    "splPageStart": null,
    "splPageEnd": null
  },
  {
    "id": 15,
    "short": "Alım-Satım & İnşa Vergisi",
    "weight": 5,
    "title": "15. Gayrimenkul Alım-Satım ve İnşa Kazançlarının Vergilendirilmesi",
    "notes": [
      "Ticari kazanç vs Değer Artış Kazancı: Devamlı alım-satım/inşa veya arazinin iktisaptan itibaren 5 yıl içinde parsellenerek (ne zaman satılırsa satılsın) satılması TİCARİ KAZANÇTIR (GVK m.37/6).",
      "Değer Artış Kazancı (GVK Mük. m.80/6): İvazsız (miras/bağış) hariç gayrimenkullerin iktisaptan itibaren 5 yıl içinde satışı. 2026 istisnası 150.000 TL'dir (Seri No: 332). ÜFE endekslemesi için artışın %10 veya üzeri olması şarttır (satış ayı hariç).",
      "Mirasla edinilen taşınmazın kat karşılığı verilip alınan dairesi satılırsa ivazsız niteliği değişmediğinden değer artış kazancı doğmaz (76 s. Sirküler). Yıllara yaygın inşaatta kâr-zarar işin bittiği yıl (geçici kabul onay tarihi) tespit edilir (m.42-44).",
      "GVK 2026 tarifesi: %15 (190 bin) – %20 (400 bin) – %27 (1 milyon / ücret 1,5 milyon) – %35 (5,3 milyon) – %40. Beyan 1-25 Mart, ödeme Mart ve Temmuz. Dar mükellef gayrimenkul satışında 15 günde münferit beyanname.",
      "Kurumlar Vergisi (KVK m.32, 32/C): Genel %25, finans/banka/YİD %30, sanayi sicil/zirai üretim (21.05.2026-7582) %12,5, yurt içi asgari KV %10. Beyan 4. ayın (Nisan) 1-25'i. Güncel KVK m.5/1-e'de genel taşınmaz satış istisnası YOKTUR (sadece iştirak hisseleri %75; bankalara borç karşılığı devirde taşınmaz %50 m.5/1-f).",
      "Güncel KDV oranları (10.07.2023 sonrası): 6306 kapsamı 150 m² altı konut & kooperatif inşaat taahhüt = %1; Normal 150 m² altı konut & arsa/arazi = %10; 150 m² aşan kısım & işyeri = %20. Yabancılara dövizle ilk konut/işyeri teslimi istisnası (3 yıl elde tutma şartı, m.13/1-i). TOKİ istisnası sadece arsa/arazi; 02.04.2026-7577 ile kamulaştırma devri KDV'den istisnadır (m.17/4-ğ)."
    ],
    "splCode": "4.15",
    "lawRef": "193 sayılı GVK (Seri No:332), 5520 KVK, 3065 KDVK",
    "subtopics": [
      "Değer Artış Kazancı (5 Yıl, 150.000 TL, %10 ÜFE)",
      "Kurumlar Vergisi İstisnaları ve Beyan",
      "Taşınmaz Teslimlerinde KDV Oranları ve İstisnalar (m.17/4-p)"
    ],
    "splPageStart": null,
    "splPageEnd": null
  },
  {
    "id": 16,
    "short": "Kira Vergilendirme",
    "weight": 5,
    "title": "16. Gayrimenkullerin Kiraya Verilmesinden Elde Edilen Kazançların Vergilendirilmesi",
    "notes": [
      "GMSİ'de tahsil esası geçerlidir: Geçmiş yıl kiraları tahsil edildiği yılın, gelecek yıllara ait peşin kiralar ilgili bulundukları yılların geliri sayılır (GVK m.72).",
      "Konut kira istisnası (GVK m.21): Sadece mesken kirasına uygulanır (metindeki tutar 2025 için 47.000 TL). Çok ortaklı 1 konutta her ortağa ayrı, 1 kişinin çok konutunda toplamına tek defa uygulanır. Ticari/zirai/mesleki beyan verenler, toplam geliri 3. dilim ücret sınırını (2026: 1.500.000 TL) aşanlar ve süresinde beyan etmeyenler yararlanamaz.",
      "Emsal kira bedeli (GVK m.73): Bina ve arazide emlak vergi değerinin %5'i (diğer mal/haklarda %10). Uygulanmayan 4 hal: Boş yerin muhafazası, usul-füru-kardeş ikameti (tek konut), akrabalarla aynı evde oturma, kamu kurum kiralamaları.",
      "Götürü gider (GVK m.74): İstisna sonrası hasılatın %15'i; seçenler 2 yıl geçmeden dönemez (hak kiralarında uygulanmaz). Gerçek giderde 1 konut için 5 yıl boyunca iktisap bedelinin %5'i + beton/kârgirde %2 amortisman indirilir.",
      "İşyeri kira stopajı (GVK m.94, 98): Uygulama oranı brüt tutar üzerinden %20 (konutta ve ticari işletme aktifindeki gayrimenkulde stopaj yok). Muhtasar beyan ertesi ayın 23'ü, ödeme 26'sı. Tevkifatsız/istisnasız GMSİ 2026 beyan sınırı 22.000 TL (m.86/1-d); tevkifatlı işyeri beyan sınırı 2026 için 400.000 TL.",
      "Yıllık GV beyanı 1-25 Mart (ölüm 4 ay, ülkeyi terk önceki 15 gün), ödeme Mart ve Temmuz. İktisadi işletmeye dahil olmayan gayrimenkul kiralaması KDV'den istisnadır (KDVK m.17/4-d); işletme hakkı (kantin/otopark) kiralaması %20 KDV'ye tabidir.",
      "7566 sayılı Kanun m.1 (RG 19.12.2025, yürürlük 01.01.2025): GVK m.74/4 değiştirilerek kiraya verilen KONUTLARA ilişkin kredi faizlerinin gerçek gider olarak indirilmesi kaldırıldı (işyerleri için devam eder). 2026 mesken kira istisnası: 58.000 TL (Seri No: 332 Tebliğ)."
    ],
    "splCode": "4.16",
    "lawRef": "193 sayılı GVK (7566 ile değişik m.74/4, m.21, m.73, m.94)",
    "subtopics": [
      "GMSİ Kapsamı ve Mesken İstisnası (2026: 58.000 TL)",
      "Götürü (%15 / 2 Yıl) ve Gerçek Gider (Konut Faizi Hariç)",
      "Emsal Kira (%5), Stopaj ve Beyan"
    ],
    "splPageStart": null,
    "splPageEnd": null
  },
  {
    "id": 17,
    "short": "TDUB Statüsü",
    "weight": 4,
    "title": "17. Türkiye Değerleme Uzmanları Birliği (TDUB) Statüsü",
    "notes": [
      "6362 sayılı SPKn m.76'ya dayalı kamu tüzel kişiliğine sahip meslek birliğidir; merkezi İstanbul'dadır. Üyeler tüm rapor verilerini MKK Gayrimenkul Bilgi Merkezi A.Ş.'ye bildirir (m.5-7, 32).",
      "Üyelik (m.8): GD lisansı alan uzmanlar ve yetkilendirilen kuruluşlar 3 ay içinde başvurmak zorundadır (uymayan uzmanın lisansı SPK'ca iptal edilir). Kamuda çalışan uzmanlar ve KDU'lar için ihtiyaridir (kamudan ayrılan 3 ayda başvurur). Aidat ödenmezse üyelik karara gerek olmaksızın kendiliğinden askıya alınır.",
      "Genel Kurul (29.08.2025 güncel, m.11-15): Her yıl Kasım ayında olağan toplanır. Üyelerin 1/5'inin başvurusuyla olağanüstü toplanır. 1. ve 2. toplantı arası en az 15 gün (2. toplantıda nisap yok). Seçimler yargı gözetiminde gizli oy açık tasnif ile yapılır (itiraz 2 iş günü).",
      "Yönetim Kurulu (29.08.2025 güncel, m.16-18): 7 asıl, 7 yedek üye (2 gerçek kişi + 2 tüzel kişi + 2 bağımsız [10 yıl SP tecrübesi, son 5 yıl ilişkisiz] + 1 TSPB temsilcisi). Görev süresi 3 yıl, üst üste max 3 dönem. Toplantı nisabı 5, karar nisabı 4 olumlu oy; mazeretsiz art arda 3 toplantıya katılmayan istifa sayılır.",
      "Denetleme Kurulu (m.20): 3 asıl, 3 yedek (3 yıl, max 3 dönem). Disiplin Komitesi (m.23): 7 asıl, 7 yedek (3 yıl, 15 yıl tecrübe). Tüm komite kararları YK onayı olmadan uygulanamaz (m.27).",
      "Disiplin cezaları (m.28): Uyarı, kınama, idari para cezası (5.000–50.000 TL), üyeliğin askıya alınması (max 6 ay), üyeliğin iptali. İtiraz 10 iş günü içinde SPK'ya yapılır.",
      "Giriş & Aidat (29.08.2025 güncel, m.30): Giriş ücreti gerçek kişi min 2, tüzel kişi min 20 rapor ücreti (ilk yıl aidat yok). Yıllık aidat gerçek kişi min 1 rapor ücreti; tüzel kişi hasılatın ‰2–‰3'ü (min 10 rapor ücreti). Ödeme Ocak sonu; ayrılmada iade edilmez."
    ],
    "splCode": "4.17",
    "lawRef": "TDUB Statüsü (RG 29.08.2025 - 10288 CBK)",
    "subtopics": [
      "Birlik Üyeliği, Aidat ve Askıya Alma",
      "Genel Kurul, Yönetim ve Denetleme Kurulu (3 Yıl)",
      "Standartlar & Disiplin Komiteleri ve Cezalar"
    ],
    "splPageStart": null,
    "splPageEnd": null
  }
];
