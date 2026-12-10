// SPL 1015 İnşaat ve Gayrimenkul Muhasebesi — Batch 1 (75 Özgün, Derinlemesine Doğrulanmış Soru)
// MKT: 30.06.2026 | Doğrulama Tarihi: 2026-12-10 | Bölümler: 1, 2, 3
const QUESTIONS_1015_B1 = [
  {
    "id": "a1_1",
    "course_id": "1015",
    "ch": 1,
    "subtopic": "İnşaat Türleri ve Özel/Taahhüt Ayrımı",
    "diff": "kolay",
    "type": "karsilastirma",
    "q": "Özel inşaat işletmeleri ile inşaat taahhüt işletmeleri arasındaki temel ayrım aşağıdakilerden hangisinde doğru ifade edilmiştir?",
    "opts": [
      "Özel inşaatlar yalnızca kamu idarelerine karşı yapılırken, taahhüt inşaatları sadece gerçek kişilere karşı yürütülür.",
      "Özel inşaatta işletme kendi nam ve hesabına üretim yaparken, taahhüt inşaatta başkası hesabına sözleşme karşılığı iş yapılır.",
      "Özel inşaat işlerinde hakediş raporu düzenlenmesi zorunluyken, taahhüt işlerinde yalnızca tapu devri esas alınır.",
      "Özel inşaatlarda maliyetler 740 hesapta izlenirken, taahhüt inşaatlarında üretim maliyetleri 152 hesapta toplanır.",
      "Özel inşaatlar her durumda birden fazla takvim yılına yayılırken, taahhüt işleri tek takvim yılında tamamlanır."
    ],
    "ans": 1,
    "exp": "Özel inşaat işletmeleri kendi nam ve hesabına satmak veya kullanmak amacıyla inşaat yaparken; taahhüt işletmeleri bir işveren adına sözleşme veya ihale karşılığında bedel mukabili yapım işini üstlenir.",
    "wrongExps": [
      "Kamu idarelerine yapılan yapım işleri özel inşaat değil, ihale kapsamındaki inşaat taahhüt işidir.",
      null,
      "Hakediş raporu taahhüt işlerine özgüdür; özel inşaatta bağımsız bölümlerin alıcılara teslimi esastır.",
      "Özel inşaatta üretim maliyetleri 710–730 hesaplarda, taahhüt işlerinde ise hizmet maliyeti olarak 740 hesapta izlenir.",
      "Hem özel inşaatlar hem de taahhüt inşaatları işin büyüklüğüne göre bir yıldan kısa veya uzun sürebilir."
    ],
    "tip": "Özel inşaat = kendi namına üret/sat (yap-sat veya kendi kullanımı); Taahhüt = başkası hesabına sözleşmeyle yap.",
    "lawRef": "6098 TBK m.470, 193 GVK m.42",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "SPL 1015 Müfredatı (3.1)",
      "6098 sayılı TBK"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch1_ozel_taahhut",
    "groupId": "k15_ch1_ozel_taahhut",
    "pastPattern": true,
    "origin": "1015_b1"
  },
  {
    "id": "a1_2",
    "course_id": "1015",
    "ch": 1,
    "subtopic": "İnşaat Türleri ve Özel/Taahhüt Ayrımı",
    "diff": "kolay",
    "type": "mevzuat",
    "q": "6098 sayılı Türk Borçlar Kanunu uyarınca yüklenicinin bir yapı veya eser meydana getirmeyi, işsahibinin de bunun karşılığında bir bedel ödemeyi üstlendiği sözleşme türü aşağıdakilerden hangisidir?",
    "opts": [
      "Eser sözleşmesi",
      "Vekâlet sözleşmesi",
      "Adi ortaklık sözleşmesi",
      "Finansal kiralama sözleşmesi",
      "Alım-satım aracılık sözleşmesi"
    ],
    "ans": 0,
    "exp": "6098 sayılı TBK m.470 uyarınca yüklenicinin bir eser meydana getirmeyi, işsahibinin de bunun karşılığında bir bedel ödemeyi üstlendiği sözleşme eser sözleşmesidir ve inşaat taahhüt sözleşmeleri bu kapsamdadır.",
    "wrongExps": [
      null,
      "Vekâlet sözleşmesinde belirli bir sonuç (eser) taahhüdü değil, özenli iş görme borcu esastır.",
      "Adi ortaklık sözleşmesinde iki veya daha fazla kişi ortak bir amaca ulaşmak için emek ve mallarını birleştirir.",
      "Finansal kiralama bir varlığın kullanım hakkının kira bedeli karşılığında devrini konu alır.",
      "Aracılık sözleşmesi (simsarlık) taraflar arasında sözleşme kurulmasına aracılık edilmesini düzenler."
    ],
    "tip": "İnşaat taahhüt sözleşmelerinin özel hukuktaki temel karşılığı TBK m.470 Eser Sözleşmesidir.",
    "lawRef": "6098 sayılı TBK m.470",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "6098 sayılı Türk Borçlar Kanunu"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch1_eser_sozlesmesi",
    "groupId": "k15_ch1_eser_sozlesmesi",
    "pastPattern": true,
    "origin": "1015_b1"
  },
  {
    "id": "a1_3",
    "course_id": "1015",
    "ch": 1,
    "subtopic": "İnşaat Türleri ve Özel/Taahhüt Ayrımı",
    "diff": "orta",
    "type": "vaka",
    "q": "Kuzey Yapı A.Ş., mülkiyeti kendisine ait arsa üzerinde 24 daireli bir konut projesi inşa ederek daireleri üçüncü kişilere satmayı, eş zamanlı olarak da bir belediyenin köprü projesini ihale yoluyla üstlenmeyi planlamaktadır. Bu iki faaliyetin sınıflandırılması aşağıdakilerden hangisinde doğrudur?",
    "opts": [
      "Her iki faaliyet de kamu yararı taşıdığından yıllara yaygın inşaat taahhüt işi sayılır.",
      "Konut projesi hizmet üretimi, köprü projesi ise işletmenin kendi kullanımı için inşaattır.",
      "Konut projesi özel inşaat (yap-sat), köprü projesi ise inşaat taahhüt işi niteliğindedir.",
      "Konut projesi kat karşılığı taahhüt, köprü projesi ise özel inşaat niteliğindedir.",
      "Her iki faaliyet de mülkiyet devri içerdiğinden özel inşaat kapsamında muhasebeleştirilir."
    ],
    "ans": 2,
    "exp": "Kendi arsası üzerinde satmak amacıyla konut üretimi özel inşaat (yap-sat) faaliyetidir; belediye adına ihale ile üstlenilen köprü yapımı ise başkası hesabına yürütülen inşaat taahhüt işidir.",
    "wrongExps": [
      "Kendi arsası üzerinde satmak üzere yapılan konut inşaatı taahhüt işi değil özel inşaattır.",
      "Konut satışı mamul üretimi niteliğinde özel inşaattır; köprü ise işletmenin kendi kullanımı için değil belediye hesabına yapılır.",
      null,
      "Arsa işletmeye ait olduğundan kat karşılığı söz konusu değildir; köprü projesi de özel inşaat değil taahhüttür.",
      "Köprü projesinde mülkiyet baştan idareye aittir ve iş sözleşmeye dayalı taahhüt kapsamındadır."
    ],
    "tip": "Aynı inşaat şirketi hem özel inşaat hem taahhüt işi yapabilir; muhasebe hesapları her iki faaliyet için ayrı takip edilir.",
    "lawRef": "193 GVK m.42, MSUGT",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "SPL 1015 Müfredatı (3.1)",
      "193 sayılı GVK"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch1_karma_faaliyet",
    "groupId": "k15_ch1_karma_faaliyet",
    "pastPattern": false,
    "origin": "1015_b1"
  },
  {
    "id": "a1_4",
    "course_id": "1015",
    "ch": 1,
    "subtopic": "İnşaat Türleri ve Özel/Taahhüt Ayrımı",
    "diff": "orta",
    "type": "oncul",
    "q": "İnşaat sektörünün üretim ve finansman özellikleriyle ilgili aşağıdaki ifadelerden hangileri doğrudur?\nI. Üretim süreci genellikle uzun olduğundan enflasyon ve fiyat dalgalanmalarına duyarlıdır.\nII. Ürünler sabit konumlu olup şantiye organizasyonu her projeye özgü olarak kurulur.\nIII. Seri üretim bandı sayesinde tüm projelerde standart birim maliyetler önceden kesinleşir.",
    "opts": [
      "Yalnız I",
      "Yalnız II",
      "I ve III",
      "I ve II",
      "I, II ve III"
    ],
    "ans": 3,
    "exp": "İnşaat projeleri uzun süreli, fiyat dalgalanmalarına duyarlı ve sabit konumlu (proje bazlı şantiye kurulumu gerektiren) üretim özelliklerine sahiptir; ancak her proje kendine özgü olduğundan seri üretimdeki gibi standart birim maliyet önceden kesinleşmez.",
    "wrongExps": [
      "II numaralı öncül de inşaat sektörünün temel yapısal özelliklerinden biridir.",
      "I numaralı öncül de uzun yapım süresi ve maliyet riskleri açısından doğrudur.",
      "III numaralı öncül yanlıştır; inşaat üretimi sipariş/proje bazlı olup standart seri üretim yapısına uymaz.",
      null,
      "III numaralı öncül inşaat sektörünün proje bazlı niteliğiyle çeliştiği için doğru değildir."
    ],
    "tip": "İnşaat üretimi 'proje bazlı, sabit konumlu, uzun süreli ve hava/zemin koşullarına duyarlı' özellik taşır.",
    "lawRef": "SPL 1015 Çalışma Esasları (3.1)",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "SPL 1015 Müfredatı (3.1)"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch1_sektor_ozellikleri",
    "groupId": "k15_ch1_sektor_ozellikleri",
    "pastPattern": true,
    "origin": "1015_b1"
  },
  {
    "id": "a1_5",
    "course_id": "1015",
    "ch": 1,
    "subtopic": "İnşaat Türleri ve Özel/Taahhüt Ayrımı",
    "diff": "zor",
    "type": "olumsuz",
    "q": "Özel inşaat türlerinden biri olan 'kendi kullanımı için yapılan inşaat' ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
    "opts": [
      "İşletme yeni fabrika veya idari bina gibi duran varlık ihtiyacını kendi imkânlarıyla karşılar.",
      "İnşaat tamamlanıp kullanıma hazır hale gelene kadar maliyetler 258 Yapılmakta Olan Yatırımlar hesabında izlenir.",
      "İnşaat tamamlandığında biriken toplam maliyet ilgili maddi duran varlık hesabına (örneğin 252 Binalar) aktarılır.",
      "Bu kapsamda yapılan inşaatların maliyeti tamamlanana kadar 170 Yıllara Yaygın İnşaat Maliyetleri hesabında takip edilir.",
      "İşletmenin bu inşaatı satmak amacıyla yapmamış olması, onu yap-sat özel inşaatından ayıran temel unsurdur."
    ],
    "ans": 3,
    "exp": "170 Yıllara Yaygın İnşaat ve Onarım Maliyetleri hesabı yalnızca başkası hesabına yapılan taahhüt işlerinde kullanılır; işletmenin kendi kullanımı için yaptığı inşaatlar 258 Yapılmakta Olan Yatırımlar hesabında izlenir.",
    "wrongExps": [
      "Kendi kullanımı için inşaat, işletmenin faaliyetlerinde kullanacağı bina veya tesisleri bizzat inşa etmesidir.",
      "Yatırım tamamlanana kadar yapılan tüm harcamalar 258 Yapılmakta Olan Yatırımlar hesabının borç tarafında biriktirilir.",
      "Kullanıma hazır hale gelindiğinde 258 hesap alacaklandırılarak 252 Binalar gibi ilgili duran varlık hesabına devredilir.",
      null,
      "Yap-sat inşaatında amaç ticari satış (stok/152), kendi kullanımı için inşaatta amaç uzun vadeli kullanımdır (252)."
    ],
    "tip": "Kendi kullanımı için bina → 258 → 252; Yap-sat özel inşaat → 710/720/730 → 151 → 152; Taahhüt → 740 → 170.",
    "lawRef": "MSUGT (258, 252, 170 Hesapları)",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "MSUGT Tekdüzen Hesap Planı"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch1_kendi_kullanimi",
    "groupId": "k15_ch1_kendi_kullanimi",
    "pastPattern": true,
    "origin": "1015_b1"
  },
  {
    "id": "a1_6",
    "course_id": "1015",
    "ch": 1,
    "subtopic": "İhale Usulleri ve Sözleşme Türleri",
    "diff": "kolay",
    "type": "mevzuat",
    "q": "4734 sayılı Kamu İhale Kanunu m.18 uyarınca kamu yapım işlerinde uygulanabilecek temel ihale usulleri aşağıdakilerin hangisinde eksiksiz olarak verilmiştir?",
    "opts": [
      "Açık ihale usulü, belli istekliler arasında ihale usulü ve pazarlık usulü",
      "Açık ihale usulü, kapalı zarf usulü ve doğrudan temin usulü",
      "Açık ihale usulü, pazarlık usulü ve yarışma usulü",
      "Belli istekliler arasında ihale usulü, doğrudan temin ve emanet usulü",
      "Açık ihale usulü, belli istekliler arasında ihale usulü ve doğrudan temin"
    ],
    "ans": 0,
    "exp": "4734 sayılı Kamu İhale Kanunu m.18 uyarınca üç ihale usulü vardır: Açık ihale usulü, belli istekliler arasında ihale usulü ve pazarlık usulü. Doğrudan temin (m.22) bir ihale usulü değil, alım yöntemidir.",
    "wrongExps": [
      null,
      "Kapalı zarf 2886 sayılı Devlet İhale Kanununa özgüdür; doğrudan temin ise 4734 sayılı Kanunda ihale usulü değildir.",
      "Yarışma usulü (tasarım yarışması) 4734 m.18'de sayılan üç temel ihale usulünden biri değildir.",
      "Doğrudan temin ve emanet usulü 4734 sayılı Kanun m.18'deki ihale usulleri arasında yer almaz.",
      "Doğrudan temin 4964 sayılı Kanun değişikliğiyle ihale usulü olmaktan çıkarılıp ayrı bir alım yöntemi olarak düzenlenmiştir."
    ],
    "tip": "4734 m.18 üçlüsü: Açık ihale + Belli istekliler + Pazarlık. 'Doğrudan temin' ihale usulü DEĞİLDİR!",
    "lawRef": "4734 sayılı KİK m.18, m.22",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "4734 sayılı Kamu İhale Kanunu"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch1_ihale_usulleri",
    "groupId": "k15_ch1_ihale_usulleri",
    "pastPattern": true,
    "origin": "1015_b1"
  },
  {
    "id": "a1_7",
    "course_id": "1015",
    "ch": 1,
    "subtopic": "İhale Usulleri ve Sözleşme Türleri",
    "diff": "orta",
    "type": "mevzuat",
    "q": "4734 sayılı Kamu İhale Kanunu uyarınca işin özelliğinin uzmanlık ve/veya ileri teknoloji gerektirmesi nedeniyle açık ihale usulünün uygulanamadığı yapım işlerinde, ön yeterlik değerlendirmesi sonucunda idarece davet edilen isteklilerin teklif verebildiği ihale usulü hangisidir?",
    "opts": [
      "Açık ihale usulü",
      "Doğrudan temin yöntemi",
      "Pazarlık usulü",
      "Çerçeve anlaşma usulü",
      "Belli istekliler arasında ihale usulü"
    ],
    "ans": 4,
    "exp": "4734 sayılı KİK m.20 uyarınca uzmanlık veya ileri teknoloji gerektiren yapım işlerinde ön yeterlik değerlendirmesi yapılarak yeterli bulunan adayların davet edilmesi suretiyle yürütülen usul 'belli istekliler arasında ihale usulü'dür.",
    "wrongExps": [
      "Açık ihale usulünde ön yeterlik daveti olmaksızın bütün istekliler doğrudan teklif verebilir.",
      "Doğrudan temin ihale ilanı ve teminat zorunluluğu bulunmayan istisnai bir alım yöntemidir.",
      "Pazarlık usulü doğal afet, aciliyet, savunma veya açık ihalede teklif çıkmaması gibi m.21'deki özel hallerde uygulanır.",
      "Çerçeve anlaşma ayrı bir ihale usulü değil, belirli bir süre boyunca yapılacak alımların koşullarını belirleyen anlaşmadır.",
      null
    ],
    "tip": "Ön yeterlik + davet + uzmanlık/ileri teknoloji = Belli istekliler arasında ihale usulü (4734 m.20).",
    "lawRef": "4734 sayılı KİK m.20",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "4734 sayılı Kamu İhale Kanunu"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch1_belli_istekliler",
    "groupId": "k15_ch1_belli_istekliler",
    "pastPattern": true,
    "origin": "1015_b1"
  },
  {
    "id": "a1_8",
    "course_id": "1015",
    "ch": 1,
    "subtopic": "İhale Usulleri ve Sözleşme Türleri",
    "diff": "orta",
    "type": "karsilastirma",
    "q": "4735 sayılı Kamu İhale Sözleşmeleri Kanunu m.6 uyarınca 'anahtar teslimi götürü bedel sözleşme' ile 'birim fiyat sözleşme' arasındaki temel fark aşağıdakilerden hangisidir?",
    "opts": [
      "Anahtar teslimi götürü bedelde uygulama projeleri ve mahal listelerine göre tek toplam bedel; birim fiyatta ön/kesin projeye göre her iş kalemi için ayrı birim fiyat teklif edilir.",
      "Anahtar teslimi götürü bedel yalnızca özel sektörde kullanılırken, birim fiyat sözleşmesi yalnızca kamu ihalelerinde uygulanır.",
      "Anahtar teslimi götürü bedelde kesin teminat alınmazken, birim fiyat sözleşmesinde %6 oranında kesin teminat alınır.",
      "Birim fiyat sözleşmesinde işin sonunda metraj ölçümü yapılmazken, anahtar teslimi götürü bedelde her kalem tek tek ölçülür.",
      "Birim fiyat sözleşmesinde yükleniciye avans verilebilirken, anahtar teslimi götürü bedel sözleşmesinde hakediş ödemesi yapılmaz."
    ],
    "ans": 0,
    "exp": "4735 sayılı Kanun m.6 uyarınca anahtar teslimi götürü bedel sözleşmesi uygulama projeleri ve mahal listelerine dayalı olarak işin tamamı için tek bir toplam bedel üzerinden; birim fiyat sözleşmesi ise ön veya kesin projelere göre her bir iş kaleminin miktarı ile teklif edilen birim fiyatların çarpımı üzerinden düzenlenir.",
    "wrongExps": [
      null,
      "Her iki sözleşme türü de 4735 sayılı Kanun m.6 kapsamında kamu yapım işlerinde uygulanmaktadır.",
      "Her iki sözleşme türünde de 4734 m.43 uyarınca ihale bedeli üzerinden %6 kesin teminat alınır.",
      "Metraj ölçümü birim fiyat sözleşmesinde esastır; anahtar teslimi götürü bedelde ödemeler ilerleme yüzdesine (pursantaj) göre yapılır.",
      "Anahtar teslimi götürü bedel sözleşmelerinde de işin ilerleme yüzdesine bağlı olarak ara hakediş ödemeleri yapılır."
    ],
    "tip": "Anahtar teslimi = uygulama projesi + tek toplam bedel (pursantaj); Birim fiyat = ön/kesin proje + iş kalemi × birim fiyat.",
    "lawRef": "4735 sayılı KİSK m.6",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "4735 sayılı Kamu İhale Sözleşmeleri Kanunu"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch1_sozlesme_turleri",
    "groupId": "k15_ch1_sozlesme_turleri",
    "pastPattern": true,
    "origin": "1015_b1"
  },
  {
    "id": "a1_9",
    "course_id": "1015",
    "ch": 1,
    "subtopic": "İhale Usulleri ve Sözleşme Türleri",
    "diff": "orta",
    "type": "vaka",
    "q": "Bir işveren, kapsamı başlangıçta kesin olarak belirlenemeyen karmaşık bir endüstriyel tesis yenileme işini müteahhide verirken, belgelendirilen tüm fiili yapım maliyetlerinin ödenmesini ve buna ek olarak bu maliyetlerin %12'si oranında yüklenici ücreti verilmesini kararlaştırmıştır. Bu sözleşme türü aşağıdakilerden hangisidir?",
    "opts": [
      "Anahtar teslimi götürü bedel sözleşme",
      "Maliyet artı kâr (maliyet + yüzde) sözleşmesi",
      "Kat karşılığı inşaat sözleşmesi",
      "Birim fiyat sözleşmesi",
      "Hasılat paylaşımı sözleşmesi"
    ],
    "ans": 1,
    "exp": "Fiili ve belgelenmiş maliyetlerin işveren tarafından karşılandığı, üzerine sabit bir tutar veya maliyetin belirli bir yüzdesi oranında yüklenici kârı eklendiği sözleşme türü 'maliyet artı kâr' (cost-plus) sözleşmesidir.",
    "wrongExps": [
      "Anahtar teslimi götürü bedelde başlangıçta sabit bir toplam fiyat belirlenir ve maliyet riski yüklenicide kalır.",
      null,
      "Kat karşılığı sözleşmede bedel nakit yerine arsa payı karşılığında bağımsız bölüm teslimiyle ödenir.",
      "Birim fiyat sözleşmesinde her imalat kalemi için önceden anlaşılmış sabit birim fiyatlar uygulanır.",
      "Hasılat paylaşımı sözleşmesinde satış gelirleri arsa sahibi ve yüklenici arasında belirli oranlarda bölüşülür."
    ],
    "tip": "Maliyet + Kâr sözleşmesinde maliyet artış riski ağırlıklı olarak işverendedir; kapsamı belirsiz acil/karmaşık işlerde tercih edilir.",
    "lawRef": "6098 TBK m.481, SPL 1015 (3.1)",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "SPL 1015 Müfredatı (3.1)",
      "6098 sayılı TBK"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch1_maliyet_arti_kar",
    "groupId": "k15_ch1_maliyet_arti_kar",
    "pastPattern": true,
    "origin": "1015_b1"
  },
  {
    "id": "a1_10",
    "course_id": "1015",
    "ch": 1,
    "subtopic": "İhale Usulleri ve Sözleşme Türleri",
    "diff": "zor",
    "type": "oran",
    "q": "4734 sayılı Kamu İhale Kanunu m.33 ve m.43 uyarınca bir yapım işi ihalesinde isteklilerden alınan geçici teminat ile ihale üzerinde kalan istekliden sözleşme imzalanmadan önce alınan kesin teminatın asgari oranları aşağıdakilerin hangisinde doğru verilmiştir?",
    "opts": [
      "Geçici teminat %1, kesin teminat %3",
      "Geçici teminat %2, kesin teminat %5",
      "Geçici teminat %3, kesin teminat %6",
      "Geçici teminat %5, kesin teminat %10",
      "Geçici teminat %6, kesin teminat %12"
    ],
    "ans": 2,
    "exp": "4734 sayılı KİK m.33'e göre teklif edilen bedelin en az %3'ü oranında geçici teminat, m.43'e göre ise sözleşme imzalanmadan önce ihale bedeli üzerinden %6 oranında kesin teminat alınır.",
    "wrongExps": [
      "Geçici teminat %1 değil en az %3, kesin teminat ise %3 değil %6 oranındadır.",
      "Kanunda öngörülen standart geçici ve kesin teminat oranları %2 ve %5 değildir.",
      null,
      "%5 ve %10 oranları 4734 sayılı Kanunun standart geçici/kesin teminat oranları değildir.",
      "%6 oranı geçici değil kesin teminat oranıdır; kesin teminat da %12 değil %6 olarak hesaplanır."
    ],
    "tip": "4734 KİK teminat oranları kolay ezber: Geçici = %3, Kesin = %6 (tam 2 katı).",
    "lawRef": "4734 sayılı KİK m.33, m.43",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "4734 sayılı Kamu İhale Kanunu"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch1_teminat_oranlari",
    "groupId": "k15_ch1_teminat_oranlari",
    "pastPattern": true,
    "origin": "1015_b1"
  },
  {
    "id": "a1_11",
    "course_id": "1015",
    "ch": 1,
    "subtopic": "İhale Usulleri ve Sözleşme Türleri",
    "diff": "zor",
    "type": "hesaplama",
    "q": "Bir kamu hastanesi yapım ihalesinde 40.000.000 TL teklif vererek ihaleyi kazanan yüklenicinin, 4734 sayılı Kanun uyarınca teklif aşamasında vermesi gereken asgari geçici teminat ile sözleşme öncesinde yatırması gereken kesin teminat tutarı sırasıyla kaç TL'dir?",
    "opts": [
      "1.000.000 TL ve 2.000.000 TL",
      "1.200.000 TL ve 2.000.000 TL",
      "1.600.000 TL ve 3.200.000 TL",
      "1.200.000 TL ve 2.400.000 TL",
      "2.000.000 TL ve 4.000.000 TL"
    ],
    "ans": 3,
    "exp": "Asgari geçici teminat = 40.000.000 × %3 = 1.200.000 TL; kesin teminat = 40.000.000 × %6 = 2.400.000 TL'dir.",
    "wrongExps": [
      "Bu tutarlar %2,5 ve %5 oranlarına karşılık gelir; yasal oranlar %3 ve %6'dır.",
      "Geçici teminat doğru olmakla birlikte kesin teminat %5 (2.000.000 TL) değil %6 (2.400.000 TL) olarak hesaplanır.",
      "Bu tutarlar %4 ve %8 oranlarıyla hesaplanmıştır; 4734 sayılı Kanun %3 ve %6 oranlarını öngörür.",
      null,
      "%5 ve %10 oranları kullanılmıştır; yasal oranlar %3 ve %6'dır."
    ],
    "tip": "40.000.000 × 0,03 = 1.200.000 TL (geçici) ve 40.000.000 × 0,06 = 2.400.000 TL (kesin).",
    "lawRef": "4734 sayılı KİK m.33, m.43",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "4734 sayılı Kamu İhale Kanunu"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch1_teminat_hesap",
    "groupId": "k15_ch1_teminat_hesap",
    "pastPattern": false,
    "origin": "1015_b1"
  },
  {
    "id": "a1_12",
    "course_id": "1015",
    "ch": 1,
    "subtopic": "İhale Usulleri ve Sözleşme Türleri",
    "diff": "orta",
    "type": "istisna",
    "q": "4734 sayılı Kamu İhale Kanunu m.21 kapsamında 'pazarlık usulü' ile ihale yapılabilecek hallerden biri aşağıdakilerden hangisidir?",
    "opts": [
      "İdarenin yalnızca daha düşük maliyet beklentisiyle ilansız olarak büyük bir otoyol yaptırmak istemesi",
      "Doğal afet, salgın hastalık veya can/mal kaybı tehlikesi gibi öngörülemeyen olaylar nedeniyle işin ivedi yapılmasının zorunlu olması",
      "Ön yeterlik değerlendirmesi yapılmaksızın tüm isteklilerin rekabet etmesinin hedeflenmesi",
      "Uygulama projeleri tamamlanmış rutin bir okul binasının standart takvim içinde ihale edilmesi",
      "Yüklenicinin talebi üzerine sözleşme imzalandıktan sonra işin kapsamının iki katına çıkarılması"
    ],
    "ans": 1,
    "exp": "4734 sayılı KİK m.21/b uyarınca doğal afetler, salgın hastalıklar, can veya mal kaybı tehlikesi gibi ani ve beklenmeyen olayların ortaya çıkması üzerine ihalenin ivedi olarak yapılmasının zorunlu olması pazarlık usulü nedenidir.",
    "wrongExps": [
      "Salt maliyet beklentisi pazarlık usulü şartı değildir; büyük yapım işlerinde temel usul açık veya belli istekliler ihalesidir.",
      null,
      "Tüm isteklilerin doğrudan teklif verebildiği temel usul pazarlık değil açık ihale usulüdür.",
      "Rutin ve aciliyet taşımayan projelerde açık ihale usulü esas alınır.",
      "Sözleşme imzalandıktan sonra iş artışı 4735 m.24 sınırlarına tabidir ve pazarlık usulü gerekçesi oluşturmaz."
    ],
    "tip": "Pazarlık usulü (4734 m.21) istisnai bir usuldür: doğal afet/aciliyet, savunma/güvenlik veya açık ihalede teklif çıkmaması gibi hallerde kullanılır.",
    "lawRef": "4734 sayılı KİK m.21",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "4734 sayılı Kamu İhale Kanunu"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch1_pazarlik_usulu",
    "groupId": "k15_ch1_pazarlik_usulu",
    "pastPattern": false,
    "origin": "1015_b1"
  },
  {
    "id": "a1_13",
    "course_id": "1015",
    "ch": 1,
    "subtopic": "İhale Usulleri ve Sözleşme Türleri",
    "diff": "zor",
    "type": "mevzuat",
    "q": "4735 sayılı Kamu İhale Sözleşmeleri Kanunu m.6 uyarınca niteliği itibarıyla işin bir kısmı için anahtar teslimi götürü bedel, bir kısmı için birim fiyat teklifi alınmak suretiyle düzenlenen yapım sözleşmesi aşağıdakilerden hangisidir?",
    "opts": [
      "Maliyet artı sabit ücret sözleşmesi",
      "Hasılat paylaşımı sözleşmesi",
      "Alt yüklenici devir sözleşmesi",
      "Çerçeve yapım sözleşmesi",
      "Karma sözleşme"
    ],
    "ans": 4,
    "exp": "4735 sayılı KİSK m.6/d bendi uyarınca yapım işlerinde niteliği itibarıyla işin bir kısmı için anahtar teslimi götürü bedel, diğer kısmı için birim fiyat esasına göre düzenlenen sözleşmelere 'karma sözleşme' denir.",
    "wrongExps": [
      "Maliyet artı sabit ücret sözleşmesi özel sektörde kullanılan bir bedel türüdür, 4735 m.6'da yer almaz.",
      "Hasılat paylaşımı arsa geliştirme projelerinde kullanılan bir model olup 4735 m.6 karma sözleşme tanımı değildir.",
      "Alt yüklenici devir sözleşmesi yüklenici ile taşeron arasındaki ilişkiyi düzenler.",
      "Çerçeve anlaşmalar birden fazla alımın genel şartlarını belirler, anahtar teslimi + birim fiyat birleşimi değildir.",
      null
    ],
    "tip": "4735 m.6 yapım sözleşmesi türleri: Anahtar teslimi götürü bedel, Birim fiyat ve ikisinin birleşimi olan Karma sözleşme.",
    "lawRef": "4735 sayılı KİSK m.6",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "4735 sayılı Kamu İhale Sözleşmeleri Kanunu"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch1_karma_sozlesme",
    "groupId": "k15_ch1_karma_sozlesme",
    "pastPattern": false,
    "origin": "1015_b1"
  },
  {
    "id": "a1_14",
    "course_id": "1015",
    "ch": 1,
    "subtopic": "Hakediş, Geçici ve Kesin Kabul Süreçleri",
    "diff": "kolay",
    "type": "mevzuat",
    "q": "193 sayılı Gelir Vergisi Kanunu m.44 uyarınca geçici ve kesin kabul usulüne tabi olan inşaat ve onarma işlerinde vergi hukuku açısından 'işin bitim tarihi' aşağıdakilerden hangisidir?",
    "opts": [
      "Geçici kabulün yapıldığını gösteren tutanağın idarece onaylandığı tarih",
      "Kesin kabul tutanağının idarece onaylandığı tarih",
      "Yüklenicinin şantiyeden son iş makinesini çıkardığı tarih",
      "Son ara hakediş faturasının düzenlendiği tarih",
      "Kesin teminat mektubunun yükleniciye iade edildiği tarih"
    ],
    "ans": 0,
    "exp": "GVK m.44 uyarınca geçici ve kesin kabul usulüne tabi inşaat ve onarma işlerinde işin bitim tarihi, geçici kabulün yapıldığını gösteren tutanağın idarece onaylandığı tarihtir.",
    "wrongExps": [
      null,
      "Kesin kabul teminat süresi (genellikle 12 ay) sonunda yapılır; vergisel bitim tarihi kesin kabul değil geçici kabulün idarece onay tarihidir.",
      "Şantiye tahliyesi fiili bir durumdur; geçici/kesin kabul usulüne tabi işlerde idare onayı aranır.",
      "Ara hakediş faturası işin tamamlandığını göstermez; bitim tarihi geçici kabul tutanağının onay tarihidir.",
      "Kesin teminatın iadesi kesin kabul ve SGK ilişiksizlik belgesinden sonra gerçekleşir."
    ],
    "tip": "EN KLASİK SINAV TUZAĞI: Geçici kabulün İDARECE ONAYLANDIĞI tarih = işin bitim tarihi (kesin kabul değil!).",
    "lawRef": "193 sayılı GVK m.44",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "193 sayılı Gelir Vergisi Kanunu"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch1_isin_bitim_tarihi",
    "groupId": "k15_ch1_isin_bitim_tarihi",
    "pastPattern": true,
    "origin": "1015_b1"
  },
  {
    "id": "a1_15",
    "course_id": "1015",
    "ch": 1,
    "subtopic": "Hakediş, Geçici ve Kesin Kabul Süreçleri",
    "diff": "orta",
    "type": "vaka",
    "q": "Bir kamu yapım işinde yüklenici imalatları 18.12.2025 tarihinde tamamlamış, geçici kabul komisyonu 26.12.2025 tarihinde tutanağı düzenlemiş, ancak ihale makamı (idare) bu tutanağı 08.01.2026 tarihinde onaylamıştır. GVK m.44 uyarınca bu işin kâr veya zararı hangi yılın geliri olarak beyan edilir?",
    "opts": [
      "İmalatlar 2025 yılında tamamlandığı için 2025 yılının",
      "Geçici kabul tutanağı idarece 08.01.2026'da onaylandığı için 2026 yılının",
      "Komisyon tutanağı 26.12.2025'te imzalandığı için 2025 yılının",
      "Kesin kabul 12 ay sonra yapılacağı için 2027 yılının",
      "Harcamaların ağırlıklı kısmı 2025'te yapıldığı için 2025 ve 2026 yıllarına bölünerek"
    ],
    "ans": 1,
    "exp": "GVK m.44 gereğince geçici kabul tutanağının düzenlenmesi yeterli değildir; tutanağın idarece onaylandığı tarih (08.01.2026) işin bitim tarihi olduğundan kâr veya zarar 2026 yılı kazancı olarak beyan edilir.",
    "wrongExps": [
      "Geçici kabul usulüne tabi işlerde fiili tamamlanma tarihi değil, geçici kabul tutanağının idarece onay tarihi esas alınır.",
      null,
      "Komisyonun tutanağı imzalama tarihi değil, ihale yetkilisinin (idarenin) onay tarihi belirleyicidir.",
      "Kesin kabul tarihi vergisel bitim tarihi değildir; kesin kabul sonrası yapılan giderler yapıldığı yılın gideri sayılır.",
      "Yıllara yaygın inşaat kâr/zararı yıllara bölünmez; tamamı işin bittiği tek yılda beyan edilir."
    ],
    "tip": "Aralık sonu tutanak + Ocak başı idare onayı = İş YENİ YILDA (Ocak tarihli yılda) bitmiş sayılır!",
    "lawRef": "193 sayılı GVK m.44",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "193 sayılı Gelir Vergisi Kanunu"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch1_bitim_tarihi_vaka",
    "groupId": "k15_ch1_bitim_tarihi_vaka",
    "pastPattern": true,
    "origin": "1015_b1"
  },
  {
    "id": "a1_16",
    "course_id": "1015",
    "ch": 1,
    "subtopic": "Hakediş, Geçici ve Kesin Kabul Süreçleri",
    "diff": "orta",
    "type": "mevzuat",
    "q": "İnşaat taahhüt işlerinde 'hakediş raporu' (istihkak) kavramının temel işlevi aşağıdakilerden hangisidir?",
    "opts": [
      "Yapının imar mevzuatına uygunluğunu belgeleyerek yapı kullanma izni (iskân) alınmasını sağlamak",
      "Yüklenicinin sözleşme kapsamında belirli bir döneme kadar gerçekleştirdiği imalatların ölçülüp bedelinin ödenmesine esas oluşturmak",
      "İşletmenin dönem sonu stoklarını FIFO veya ağırlıklı ortalama maliyet yöntemine göre değerlemek",
      "Müteahhidin arsa sahibine devredeceği bağımsız bölümlerin tapu paylaşım oranını belirlemek",
      "İhale öncesinde isteklilerin teknik ve mali yeterliliklerini puanlayarak kısa liste oluşturmak"
    ],
    "ans": 1,
    "exp": "Hakediş raporu, taahhüt işlerinde yüklenicinin sözleşme kapsamında fiilen gerçekleştirdiği imalat miktarlarını ve bunlara karşılık gelen ödeme tutarlarını (kesintiler, fiyat farkı, avans mahsubu dahil) tespit eden temel belgedir.",
    "wrongExps": [
      "Yapı kullanma izni (iskân) belediye veya ilgili idarece verilen ayrı bir ruhsat belgesidir.",
      null,
      "Stok değerleme yöntemleri dönem sonu envanter işlemlerine ilişkindir, hakediş raporunun konusu değildir.",
      "Arsa payı paylaşımı kat karşılığı inşaat sözleşmesinde belirlenir; hakediş taahhüt işlerine özgüdür.",
      "İhale öncesi yeterlik değerlendirmesi ön yeterlik komisyonu tarafından yapılır, hakediş sözleşme sonrası yürütülür."
    ],
    "tip": "Hakediş = Taahhüt işinde yapılan imalatın ölçümü + sözleşme bedeli üzerinden dönemsel ödeme belgesi.",
    "lawRef": "Yapım İşleri Genel Şartnamesi m.39",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "Yapım İşleri Genel Şartnamesi",
      "SPL 1015 Müfredatı (3.1)"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch1_hakedis_tanimi",
    "groupId": "k15_ch1_hakedis_tanimi",
    "pastPattern": true,
    "origin": "1015_b1"
  },
  {
    "id": "a1_17",
    "course_id": "1015",
    "ch": 1,
    "subtopic": "Hakediş, Geçici ve Kesin Kabul Süreçleri",
    "diff": "orta",
    "type": "sure",
    "q": "Kamu yapım işlerinde geçici kabul ile kesin kabul arasında yer alan ve yüklenicinin ortaya çıkabilecek kusur ve eksiklikleri gidermekle yükümlü olduğu 'teminat süresi', Yapım İşleri Genel Şartnamesi uyarınca kural olarak en az ne kadardır?",
    "opts": [
      "3 ay",
      "6 ay",
      "12 ay",
      "24 ay",
      "36 ay"
    ],
    "ans": 2,
    "exp": "Yapım İşleri Genel Şartnamesi m.42 uyarınca yapım işlerinde geçici kabul ile kesin kabul arasında geçecek teminat süresi, sözleşmede aksine bir hüküm yoksa en az 12 aydır.",
    "wrongExps": [
      "3 ay yapım işlerindeki standart teminat süresi değildir.",
      "6 ay bazı küçük onarım işlerinde özel olarak belirlenebilse de genel asgari kural 12 aydır.",
      null,
      "24 ay idarece işin niteliğine göre sözleşmede daha uzun belirlenebilir ancak asgari süre 12 aydır.",
      "36 ay genel asgari teminat süresi değildir."
    ],
    "tip": "Geçici kabul → Teminat süresi (kural olarak en az 12 ay) → Kesin kabul → Kesin teminatın iadesi.",
    "lawRef": "Yapım İşleri Genel Şartnamesi m.42",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "Yapım İşleri Genel Şartnamesi"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch1_teminat_suresi",
    "groupId": "k15_ch1_teminat_suresi",
    "pastPattern": false,
    "origin": "1015_b1"
  },
  {
    "id": "a1_18",
    "course_id": "1015",
    "ch": 1,
    "subtopic": "Hakediş, Geçici ve Kesin Kabul Süreçleri",
    "diff": "zor",
    "type": "oncul",
    "q": "4735 sayılı Kamu İhale Sözleşmeleri Kanunu m.13 uyarınca bir kamu yapım işinde yüklenicinin kesin teminatının tamamının iade edilebilmesi için aşağıdakilerden hangilerinin gerçekleşmesi gerekir?\nI. Kesin hesap ve kesin kabul tutanağının idarece onaylanması\nII. Sosyal Güvenlik Kurumundan ilişiksizlik belgesinin getirilmesi\nIII. İşin geçici kabulünün henüz yapılmamış olması",
    "opts": [
      "Yalnız I",
      "Yalnız II",
      "I ve III",
      "I ve II",
      "I, II ve III"
    ],
    "ans": 3,
    "exp": "4735 sayılı KİSK m.13 uyarınca yapım işlerinde kesin teminatın tamamının iadesi için kesin hesap ve kesin kabul tutanağının onaylanması ile SGK'dan ilişiksizlik belgesinin ibraz edilmesi şarttır.",
    "wrongExps": [
      "Kesin kabul onayı tek başına yeterli değildir; SGK ilişiksizlik belgesi de aranır.",
      "SGK ilişiksizlik belgesi yanında kesin hesap ve kesin kabul tutanağının onaylanmış olması gerekir.",
      "III numaralı öncül yanlıştır; kesin kabul geçici kabulden sonra yapılır, geçici kabul olmadan kesin teminat iade edilmez.",
      null,
      "III numaralı öncül hukuken imkânsızdır; geçici kabul yapılmadan kesin kabule ve teminat iadesine geçilemez."
    ],
    "tip": "Kesin teminatın tamamının iadesi = Kesin hesap & Kesin kabul onayı + SGK İlişiksizlik Belgesi (4735 m.13).",
    "lawRef": "4735 sayılı KİSK m.13",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "4735 sayılı Kamu İhale Sözleşmeleri Kanunu"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch1_kesin_teminat_iade",
    "groupId": "k15_ch1_kesin_teminat_iade",
    "pastPattern": true,
    "origin": "1015_b1"
  },
  {
    "id": "a1_19",
    "course_id": "1015",
    "ch": 1,
    "subtopic": "Hakediş, Geçici ve Kesin Kabul Süreçleri",
    "diff": "zor",
    "type": "mevzuat",
    "q": "193 sayılı Gelir Vergisi Kanunu m.44 uyarınca, işin bitim tarihinden (geçici kabul tutanağının onayından) sonra söz konusu işle ilgili olarak yapılan giderler ve her ne nam ile olursa olsun elde edilen hasılat vergi uygulamasında nasıl dikkate alınır?",
    "opts": [
      "İlgili işin bittiği geçmiş yılın beyannamesi düzeltilerek geriye dönük olarak eklenir.",
      "Gelecek yıllara ait gider ve gelir olarak bilançoda 5 yıl süreyle bekletilir.",
      "Yalnızca kesin teminat tutarından mahsup edilir, vergi matrahına yansıtılmaz.",
      "Kanunen kabul edilmeyen gider ve vergiden istisna gelir olarak ayrıştırılır.",
      "Bu giderlerin yapıldığı ve hasılatın elde edildiği yılın kâr veya zararının tespitinde dikkate alınır."
    ],
    "ans": 4,
    "exp": "GVK m.44/2 uyarınca işin bitim tarihinden sonra bu işlerle ilgili olarak yapılan giderler ve her ne nam ile olursa olsun elde edilen hasılat, bu giderlerin yapıldığı veya hasılatın elde edildiği yılın kâr veya zararının tespitinde dikkate alınır.",
    "wrongExps": [
      "Geriye dönük düzeltme beyannamesi verilmez; ortaya çıktıkları dönemin gelir tablosuna alınırlar.",
      "Bilançoda 5 yıl bekletilmesine ilişkin bir mevzuat hükmü bulunmamaktadır.",
      "Teminat mahsubu vergi matrahına yansıtma yükümlülüğünü ortadan kaldırmaz.",
      "İşle ilgili gerçek giderler KKEG sayılmaz, yapıldığı yılın ticari kazancından indirilebilir.",
      null
    ],
    "tip": "Bitim tarihinden SONRA doğan gider/hasılat (ör. kesin kabuldeki kesinti/onarım veya fiyat farkı) → GERİYE DÖNMEZ, doğduğu yılın K/Z'sine girer!",
    "lawRef": "193 sayılı GVK m.44/2",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "193 sayılı Gelir Vergisi Kanunu"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch1_bitim_sonrasi_gider",
    "groupId": "k15_ch1_bitim_sonrasi_gider",
    "pastPattern": true,
    "origin": "1015_b1"
  },
  {
    "id": "a1_20",
    "course_id": "1015",
    "ch": 1,
    "subtopic": "Hakediş, Geçici ve Kesin Kabul Süreçleri",
    "diff": "orta",
    "type": "hesaplama",
    "q": "Birim fiyat sözleşmesiyle üstlenilen bir yol yapım işinde yüklenici, 3. hakediş dönemine kadar kümülatif 18.500.000 TL tutarında imalat gerçekleştirmiştir. Önceki iki hakedişte toplam 11.200.000 TL kümülatif imalat bedeli onaylandığına göre, 3. hakediş dönemine ait brüt hakediş (dönem imalat) tutarı kaç TL'dir?",
    "opts": [
      "7.300.000 TL",
      "6.800.000 TL",
      "7.700.000 TL",
      "11.200.000 TL",
      "29.700.000 TL"
    ],
    "ans": 0,
    "exp": "Hakedişler kümülatif (birikimli) düzenlenir. Cari dönem brüt hakediş tutarı = 3. hakediş kümülatif tutarı (18.500.000 TL) − önceki hakediş kümülatif tutarı (11.200.000 TL) = 7.300.000 TL'dir.",
    "wrongExps": [
      null,
      "18.500.000 − 11.200.000 işlemi 6.800.000 değil 7.300.000 TL sonucunu verir.",
      "Çıkarma işleminde 400.000 TL fazla hesaplama yapılmıştır.",
      "11.200.000 TL cari dönem değil önceki dönemlerin kümülatif toplamıdır.",
      "Önceki dönem tutarı kümülatif tutara eklenmez, çıkarılır."
    ],
    "tip": "Dönem Hakedişi = Bu Dönem Kümülatif İmalat − Önceki Dönem Kümülatif İmalat.",
    "lawRef": "Yapım İşleri Genel Şartnamesi m.39",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "Yapım İşleri Genel Şartnamesi"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch1_kumulatif_hakedis",
    "groupId": "k15_ch1_kumulatif_hakedis",
    "pastPattern": false,
    "origin": "1015_b1"
  },
  {
    "id": "a1_21",
    "course_id": "1015",
    "ch": 2,
    "subtopic": "Muhasebenin Temel Kavramları ve İlkeleri",
    "diff": "kolay",
    "type": "mevzuat",
    "q": "Muhasebe Uygulama Genel Tebliği (MSUGT) uyarınca, işlemlerin muhasebeye yansıtılmasında ve değerlendirilmesinde biçimlerinden çok ekonomik özlerinin esas alınmasını gerektiren temel muhasebe kavramı aşağıdakilerden hangisidir?",
    "opts": [
      "Maliyet esası kavramı",
      "İşletmenin sürekliliği kavramı",
      "Özün önceliği kavramı",
      "Tarafsızlık ve belgelendirme kavramı",
      "Parayla ölçülme kavramı"
    ],
    "ans": 2,
    "exp": "Özün önceliği kavramı, işlemlerin muhasebeye yansıtılmasında ve onlara ilişkin değerlendirmelerin yapılmasında hukuki biçimlerinden çok ekonomik özlerinin esas alınmasını gerektirir (örneğin vadeli çeklerin alacak senedi gibi değerlendirilmesi).",
    "wrongExps": [
      "Maliyet esası, varlıkların edinme maliyetleriyle kayda alınmasını ifade eder.",
      "İşletmenin sürekliliği, faaliyetlerin belirli bir süreye bağlı olmaksızın süreceği varsayımına dayanır.",
      null,
      "Tarafsızlık ve belgelendirme, kayıtların gerçek durumu yansıtan objektif belgelere dayanmasını öngörür.",
      "Parayla ölçülme, iktisadi olayların ortak bir ölçü olan ulusal para birimiyle ifade edilmesini gerektirir."
    ],
    "tip": "Vadeli çekin senet gibi, finansal kiralamanın varlık alımı gibi kaydedilmesi = Özün Önceliği!",
    "lawRef": "MSUGT (Temel Kavramlar - 12. Kavram)",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "1 Sıra No.lu MSUGT"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch2_ozun_onceligi",
    "groupId": "k15_ch2_ozun_onceligi",
    "pastPattern": true,
    "origin": "1015_b1"
  },
  {
    "id": "a1_22",
    "course_id": "1015",
    "ch": 2,
    "subtopic": "Muhasebenin Temel Kavramları ve İlkeleri",
    "diff": "kolay",
    "type": "mevzuat",
    "q": "Bir inşaat şirketinin tahsilinde gecikme ve belirsizlik oluşan alacağı için 'Şüpheli Ticari Alacaklar Karşılığı' ayırarak gider yazması, ancak kesinleşmemiş muhtemel bir kazancı gelir olarak kaydetmemesi hangi temel muhasebe kavramının gereğidir?",
    "opts": [
      "İhtiyatlılık kavramı",
      "Tutarlılık kavramı",
      "Kişilik kavramı",
      "Tam açıklama kavramı",
      "Sosyal sorumluluk kavramı"
    ],
    "ans": 0,
    "exp": "İhtiyatlılık kavramı, muhasebe olaylarında temkinli davranılmasını, işletmenin karşılaşabileceği muhtemel gider ve zararlar için karşılık ayrılmasını, buna karşılık muhtemel gelir ve kârların ancak gerçekleştiklerinde kayda alınmasını öngörür.",
    "wrongExps": [
      null,
      "Tutarlılık, muhasebe politikalarının birbirini izleyen dönemlerde değiştirilmeden uygulanmasını ifade eder.",
      "Kişilik kavramı, işletmenin ortaklarından ve yöneticilerinden ayrı bir kişiliğe sahip olduğunu belirtir.",
      "Tam açıklama, mali tabloların bilgi kullanıcılarının doğru karar almasına yetecek açıklıkta olmasını gerektirir.",
      "Sosyal sorumluluk, muhasebenin yalnızca belirli grupların değil tüm toplumun çıkarlarını gözetmesini ifade eder."
    ],
    "tip": "Karşılık ayırmak (şüpheli alacak, stok değer düşüklüğü, kıdem tazminatı) = İhtiyatlılık Kavramı.",
    "lawRef": "MSUGT (Temel Kavramlar - 10. Kavram)",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "1 Sıra No.lu MSUGT"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch2_ihtiyatlilik",
    "groupId": "k15_ch2_ihtiyatlilik",
    "pastPattern": true,
    "origin": "1015_b1"
  },
  {
    "id": "a1_23",
    "course_id": "1015",
    "ch": 2,
    "subtopic": "Muhasebenin Temel Kavramları ve İlkeleri",
    "diff": "orta",
    "type": "vaka",
    "q": "Bir müteahhitlik şirketinin büyük ortağı, ailesinin yazlık evinin tadilat masraflarını şirket kasasından ödemiş ve bu faturaları şirketin şantiye giderleri arasına kaydettirmiştir. Bu uygulama öncelikle hangi temel muhasebe kavramına aykırıdır?",
    "opts": [
      "Dönemsellik kavramına",
      "Kişilik kavramına",
      "Tutarlılık kavramına",
      "Önemlilik kavramına",
      "Maliyet esası kavramına"
    ],
    "ans": 1,
    "exp": "Kişilik kavramı, işletmenin sahiplerinden, yöneticilerinden ve diğer ilgililerden ayrı bir kişiliğe sahip olduğunu ve muhasebe işlemlerinin yalnızca işletme kişiliği adına yürütülmesi gerektiğini ifade eder.",
    "wrongExps": [
      "Dönemsellik kavramı gelir ve giderlerin ait oldukları dönemlere kaydedilmesiyle ilgilidir.",
      null,
      "Tutarlılık kavramı seçilen muhasebe yöntemlerinin dönemler arası devamlılığına ilişkindir.",
      "Önemlilik kavramı bir hesap kaleminin mali tablo kararlarını etkileme derecesini ifade eder.",
      "Maliyet esası varlıkların elde etme değeriyle muhasebeleştirilmesini düzenler."
    ],
    "tip": "Ortağın kişisel harcamasını şirket gideri yazmak = Kişilik Kavramı ihlali!",
    "lawRef": "MSUGT (Temel Kavramlar - 2. Kavram)",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "1 Sıra No.lu MSUGT"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch2_kisilik_kavrami",
    "groupId": "k15_ch2_kisilik_kavrami",
    "pastPattern": true,
    "origin": "1015_b1"
  },
  {
    "id": "a1_24",
    "course_id": "1015",
    "ch": 2,
    "subtopic": "Muhasebenin Temel Kavramları ve İlkeleri",
    "diff": "orta",
    "type": "vaka",
    "q": "Bir gayrimenkul şirketi 01.10.2025 tarihinde şantiye binası için 12 aylık sigorta poliçesi yaptırmış ve 240.000 TL primin tamamını peşin ödemiştir. Şirket 2025 yılında yalnızca 3 aylık kısım olan 60.000 TL'yi gider yazıp kalan 180.000 TL'yi 180 Gelecek Aylara Ait Giderler hesabına almıştır. Bu kayıt hangi temel kavramın doğrudan sonucudur?",
    "opts": [
      "İşletmenin sürekliliği kavramı",
      "Parayla ölçülme kavramı",
      "Maliyet esası kavramı",
      "Dönemsellik kavramı",
      "Sosyal sorumluluk kavramı"
    ],
    "ans": 3,
    "exp": "Dönemsellik kavramı, işletmenin sınırsız sayılan ömrünün belli dönemlere bölünmesini, her dönemin gelir ve giderlerinin tahakkuk esasına göre ait oldukları dönemde muhasebeleştirilmesini gerektirir.",
    "wrongExps": [
      "İşletmenin sürekliliği, ömrün sınırsız olduğu genel varsayımını koyar; gelir-giderin yıllara ayrıştırılması dönemsellik kavramıdır.",
      "Parayla ölçülme, olayların ulusal para birimiyle kaydını ifade eder.",
      "Maliyet esası, edinim bedeliyle değerlemeyi düzenler.",
      null,
      "Sosyal sorumluluk, muhasebenin tüm paydaşlara karşı tarafsız ve dürüst sorumluluğunu vurgular."
    ],
    "tip": "180/280 Gelecek Aylara/Yıllara Ait Giderler ve 380/480 Gelecek Aylara/Yıllara Ait Gelirler hesapları = Dönemsellik Kavramı.",
    "lawRef": "MSUGT (Temel Kavramlar - 4. Kavram)",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "1 Sıra No.lu MSUGT"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch2_donemsellik",
    "groupId": "k15_ch2_donemsellik",
    "pastPattern": true,
    "origin": "1015_b1"
  },
  {
    "id": "a1_25",
    "course_id": "1015",
    "ch": 2,
    "subtopic": "Muhasebenin Temel Kavramları ve İlkeleri",
    "diff": "orta",
    "type": "mevzuat",
    "q": "Bir işletmenin geçmiş yıllarda uyguladığı amortisman veya stok değerleme yöntemini geçerli ve haklı bir neden olmaksızın her yıl keyfi olarak değiştirmesi, öncelikle hangi temel muhasebe kavramına aykırılık oluşturur?",
    "opts": [
      "Tutarlılık kavramına",
      "İhtiyatlılık kavramına",
      "Kişilik kavramına",
      "Tarafsızlık kavramına",
      "Parayla ölçülme kavramına"
    ],
    "ans": 0,
    "exp": "Tutarlılık kavramı, mali durumun ve faaliyet sonuçlarının dönemler arasında karşılaştırılabilmesi için seçilen muhasebe politikalarının birbirini izleyen dönemlerde değiştirilmeden uygulanmasını; haklı nedenlerle değişiklik yapılırsa bunun dipnotlarda açıklanmasını gerektirir.",
    "wrongExps": [
      null,
      "İhtiyatlılık muhtemel zararlar için karşılık ayrılmasıyla ilgilidir.",
      "Kişilik kavramı işletme ile ortak varlıklarının ayrımını düzenler.",
      "Tarafsızlık kavramı kayıtların objektif belgelere dayanmasını öngörür.",
      "Parayla ölçülme ekonomik olayların para birimiyle ifade edilmesidir."
    ],
    "tip": "Dönemler arası karşılaştırılabilirlik + politika değişirse dipnotta açıklama = Tutarlılık Kavramı.",
    "lawRef": "MSUGT (Temel Kavramlar - 8. Kavram)",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "1 Sıra No.lu MSUGT"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch2_tutarlilik",
    "groupId": "k15_ch2_tutarlilik",
    "pastPattern": true,
    "origin": "1015_b1"
  },
  {
    "id": "a1_26",
    "course_id": "1015",
    "ch": 2,
    "subtopic": "Muhasebenin Temel Kavramları ve İlkeleri",
    "diff": "zor",
    "type": "karsilastirma",
    "q": "MSUGT'de yer alan 'maliyet esası kavramı' ile ilgili aşağıdaki ifadelerden hangisi doğrudur?",
    "opts": [
      "Para mevcudu ve alacaklar dahil bilançodaki tüm varlık kalemleri hiçbir istisna olmaksızın yalnızca tarihi maliyetle değerlenir.",
      "Para mevcudu, alacaklar ve maliyetinin belirlenmesi mümkün veya uygun olmayan diğer kalemler hariç, varlık ve hizmetler elde edilme maliyetleriyle muhasebeleştirilir.",
      "Enflasyon dönemlerinde maliyet esası tamamen yürürlükten kalkar ve tüm kalemler yalnızca piyasa satış fiyatıyla kayda alınır.",
      "Maliyet esası yalnızca stoklar için geçerli olup maddi duran varlıklar her dönem rayiç bedelle izlenir.",
      "Maliyet esası kavramı işletmenin tasfiye halinde olduğu varsayımına dayanarak hurda değerini esas alır."
    ],
    "ans": 1,
    "exp": "MSUGT'ye göre maliyet esası kavramı; para mevcudu, alacaklar ve maliyetinin belirlenmesi mümkün veya uygun olmayan diğer kalemler hariç olmak üzere, işletme tarafından edinilen varlık ve hizmetlerin muhasebeleştirilmesinde elde edilme maliyetlerinin esas alınması gerektiğini ifade eder.",
    "wrongExps": [
      "Para mevcudu ve alacaklar bu kuralın açık istisnasını oluşturur; itibari/tasarruf değeriyle değerlenirler.",
      null,
      "Maliyet esası temel kuraldır; enflasyon düzeltmesi özel yasal şartlar oluştuğunda ayrıca uygulanır.",
      "Maliyet esası hem stoklar hem de maddi duran varlıklar için temel kayıt ölçüsüdür.",
      "Maliyet esası tasfiye varsayımına değil, işletmenin sürekliliği kavramına dayanır."
    ],
    "tip": "Maliyet esasının klasik istisnası: Para mevcudu, alacaklar ve maliyeti belirlenemeyen kalemler hariç!",
    "lawRef": "MSUGT (Temel Kavramlar - 6. Kavram)",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "1 Sıra No.lu MSUGT"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch2_maliyet_esasi",
    "groupId": "k15_ch2_maliyet_esasi",
    "pastPattern": true,
    "origin": "1015_b1"
  },
  {
    "id": "a1_27",
    "course_id": "1015",
    "ch": 2,
    "subtopic": "Muhasebenin Temel Kavramları ve İlkeleri",
    "diff": "zor",
    "type": "mevzuat",
    "q": "Bir inşaat şirketinin bilançosunda yer almamakla birlikte şirket aleyhine açılmış yüksek tutarlı bir tazminat davasının ve verilen teminat mektuplarının finansal tablo dipnotlarında açıkça belirtilmesi, hangi temel muhasebe kavramının gereğidir?",
    "opts": [
      "Parayla ölçülme kavramının",
      "İşletmenin sürekliliği kavramının",
      "Kişilik kavramının",
      "Maliyet esası kavramının",
      "Tam açıklama kavramının"
    ],
    "ans": 4,
    "exp": "Tam açıklama kavramı, mali tabloların bu tablolardan yararlanacak kişi ve kuruluşların doğru karar vermelerine yardımcı olacak ölçüde yeterli, açık ve anlaşılır olmasını; tablo içi kalemlerin yanı sıra kararları etkileyebilecek önemli olayların dipnotlarda açıklanmasını gerektirir.",
    "wrongExps": [
      "Parayla ölçülme, iktisadi olayların para birimi cinsinden kaydedilmesini ifade eder.",
      "İşletmenin sürekliliği, faaliyetlerin öngörülebilir gelecekte devam edeceği varsayımıdır.",
      "Kişilik kavramı işletme ile ortakların ayrılığını ifade eder.",
      "Maliyet esası varlıkların edinim bedeliyle kaydını düzenler.",
      null
    ],
    "tip": "Bilanço dipnotlarında ipotek, teminat mektubu, dava ve taahhütlerin açıklanması = Tam Açıklama Kavramı.",
    "lawRef": "MSUGT (Temel Kavramlar - 9. Kavram)",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "1 Sıra No.lu MSUGT"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch2_tam_aciklama",
    "groupId": "k15_ch2_tam_aciklama",
    "pastPattern": true,
    "origin": "1015_b1"
  },
  {
    "id": "a1_28",
    "course_id": "1015",
    "ch": 2,
    "subtopic": "Muhasebenin Temel Kavramları ve İlkeleri",
    "diff": "orta",
    "type": "oncul",
    "q": "MSUGT'de düzenlenen 'işletmenin sürekliliği kavramı' ile ilgili aşağıdaki ifadelerden hangileri doğrudur?\nI. İşletmelerin faaliyetlerini bir süreye bağlı olmaksızın sürdüreceğini ifade eder.\nII. Maliyet esası kavramının temelini oluşturur.\nIII. İşletme sahiplerinin yaşam süreleriyle sınırlıdır.",
    "opts": [
      "Yalnız I",
      "Yalnız II",
      "I ve II",
      "II ve III",
      "I, II ve III"
    ],
    "ans": 2,
    "exp": "İşletmenin sürekliliği kavramı, işletmenin faaliyetlerini sınırsız bir süre boyunca sürdüreceğini varsayar ve maliyet esası kavramının temelini oluşturur; işletmenin ömrü sahiplerinin yaşam süreleriyle bağlı değildir.",
    "wrongExps": [
      "II numaralı öncül de doğrudur; süreklilik varsayımı olmadan tarihi maliyet esası uygulanamaz.",
      "I numaralı öncül de kavramın temel tanımıdır.",
      null,
      "III numaralı öncül yanlıştır; işletmenin sürekliliği ortakların yaşam süresinden bağımsızdır.",
      "III numaralı öncül yanlış olduğu için tüm öncüller doğru değildir."
    ],
    "tip": "Süreklilik kavramı ortakların ömrüne bağlı DEĞİLDİR ve maliyet esasının dayanağıdır.",
    "lawRef": "MSUGT (Temel Kavramlar - 3. Kavram)",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "1 Sıra No.lu MSUGT"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch2_sureklilik",
    "groupId": "k15_ch2_sureklilik",
    "pastPattern": false,
    "origin": "1015_b1"
  },
  {
    "id": "a1_29",
    "course_id": "1015",
    "ch": 2,
    "subtopic": "Muhasebenin Temel Kavramları ve İlkeleri",
    "diff": "orta",
    "type": "mevzuat",
    "q": "Bir hesap kalemi veya mali olayın nispi ağırlık ve değerinin, mali tablolara dayanılarak yapılacak değerlemeleri veya alınacak kararları etkileyebilecek düzeyde olmasını ifade eden temel muhasebe kavramı hangisidir?",
    "opts": [
      "Önemlilik kavramı",
      "Tutarlılık kavramı",
      "Özün önceliği kavramı",
      "İhtiyatlılık kavramı",
      "Dönemsellik kavramı"
    ],
    "ans": 0,
    "exp": "Önemlilik kavramı, bir hesap kalemi veya mali bir olayın nispi ağırlık ve değerinin mali tablo kullanıcılarının kararlarını etkileyebilecek düzeyde olması halinde finansal tablolarda mutlaka ayrı ve doğru biçimde gösterilmesini ifade eder.",
    "wrongExps": [
      null,
      "Tutarlılık, muhasebe politikalarının dönemler arası devamlılığına ilişkindir.",
      "Özün önceliği, hukuki biçim yerine ekonomik özün esas alınmasıdır.",
      "İhtiyatlılık, muhtemel zararlara karşılık ayrılmasını ve temkinli olmayı ifade eder.",
      "Dönemsellik, gelir ve giderlerin ilgili dönemlere tahakkuk ettirilmesidir."
    ],
    "tip": "'Nispi ağırlık ve değer' + 'kararları etkileme düzeyi' anahtar ifadeleri = Önemlilik Kavramı.",
    "lawRef": "MSUGT (Temel Kavramlar - 11. Kavram)",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "1 Sıra No.lu MSUGT"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch2_onemlilik",
    "groupId": "k15_ch2_onemlilik",
    "pastPattern": false,
    "origin": "1015_b1"
  },
  {
    "id": "a1_30",
    "course_id": "1015",
    "ch": 2,
    "subtopic": "Muhasebenin Temel Kavramları ve İlkeleri",
    "diff": "zor",
    "type": "olumsuz",
    "q": "MSUGT'de yer alan 'Gelir Tablosu İlkeleri' ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
    "opts": [
      "Gerçekleşmemiş satışlar, gelir ve kârlar gerçekleşmiş gibi veya gerçekleşenler gerçek tutarından farklı gösterilmemelidir.",
      "Belli bir dönemin satışları ve gelirleri bunları elde etmek için yapılan satışların maliyeti ve giderlerle karşılaştırılmalıdır.",
      "Maddi ve maddi olmayan duran varlıklar için uygun amortisman ve tükenme payı ayrılmalıdır.",
      "Bilanço tarihinde var olan ve sonucu belirsiz bir veya birkaç olayın gelecekte ortaya çıkması muhtemel zararları için karşılık ayrılmamalı, kesinleşmesi beklenmelidir.",
      "Maliyetler maddi duran varlıklar, stoklar, onarım ve bakım ve diğer gider grupları arasında uygun bir şekilde dağıtılmalıdır."
    ],
    "ans": 3,
    "exp": "Gelir tablosu ilkeleri ve ihtiyatlılık kavramı uyarınca bilanço tarihinde var olan muhtemel zarar ve giderler için karşılık ayrılması gerekir; kesinleşmesinin beklenmesi ilkeye aykırıdır.",
    "wrongExps": [
      "Gerçekleşmemiş gelirlerin kaydedilmemesi gelir tablosu ilkelerinin temel kuralıdır.",
      "Gelir ve giderlerin eşleştirilmesi (dönemsellik) gelir tablosu ilkelerinin özüdür.",
      "Duran varlıklar için düzenli amortisman ve tükenme payı ayrılması gelir tablosu ilkelerindendir.",
      null,
      "Maliyetlerin varlık ve gider grupları arasında doğru dağıtılması gelir tablosu ilkeleri arasındadır."
    ],
    "tip": "Gelir tablosu ilkeleri: Muhtemel zarar için karşılık AYIR, gerçekleşmemiş kârı YAZMA!",
    "lawRef": "MSUGT (Gelir Tablosu İlkeleri)",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "1 Sıra No.lu MSUGT"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch2_gelir_tablosu_ilkeleri",
    "groupId": "k15_ch2_gelir_tablosu_ilkeleri",
    "pastPattern": true,
    "origin": "1015_b1"
  },
  {
    "id": "a1_31",
    "course_id": "1015",
    "ch": 2,
    "subtopic": "Bilanço, Gelir Tablosu ve Hesap İşleyişi",
    "diff": "kolay",
    "type": "mevzuat",
    "q": "Tekdüzen Hesap Planı'nda hesapların borç ve alacak işleyiş kurallarına ilişkin aşağıdaki ifadelerden hangisi doğrudur?",
    "opts": [
      "Aktif (varlık) hesaplarında artışlar alacak tarafına, azalışlar borç tarafına kaydedilir.",
      "Pasif (kaynak) hesaplarında artışlar borç tarafına, azalışlar alacak tarafına kaydedilir.",
      "Aktif (varlık) hesaplarında artışlar borç tarafına, pasif (kaynak) hesaplarında artışlar alacak tarafına kaydedilir.",
      "Gelir hesapları ilk kayıtlarını borç tarafından alır ve daima borç kalanı verir.",
      "Gider hesapları ilk kayıtlarını alacak tarafından alır ve dönem sonunda pasife devredilir."
    ],
    "ans": 2,
    "exp": "Muhasebenin çift taraflı kayıt sisteminde aktif (varlık) hesapları borçtan artar alacaktan azalır; pasif (kaynak) hesapları ise alacaktan artar borçtan azalır. Giderler borç, gelirler alacak taraflı çalışır.",
    "wrongExps": [
      "Aktif hesaplar borçtan artar, alacaktan azalır; tersi pasif hesaplar için geçerlidir.",
      "Pasif hesaplar alacaktan artar, borçtan azalır.",
      null,
      "Gelir hesapları alacak taraflı çalışır ve alacak kalanı verir.",
      "Gider hesapları borç taraflı çalışır ve dönem sonunda 690 Dönem Kârı veya Zararı hesabına devredilir."
    ],
    "tip": "Altın kural: Varlık & Gider = Borçtan artar; Borç, Özkaynak & Gelir = Alacaktan artar.",
    "lawRef": "MSUGT (Tekdüzen Hesap Çerçevesi)",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "1 Sıra No.lu MSUGT"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch2_borc_alacak",
    "groupId": "k15_ch2_borc_alacak",
    "pastPattern": true,
    "origin": "1015_b1"
  },
  {
    "id": "a1_32",
    "course_id": "1015",
    "ch": 2,
    "subtopic": "Bilanço, Gelir Tablosu ve Hesap İşleyişi",
    "diff": "kolay",
    "type": "hesaplama",
    "q": "Bir inşaat şirketinin 31.12.2025 tarihli bilançosunda Dönen Varlıklar 1.800.000 TL, Duran Varlıklar 2.400.000 TL, Kısa Vadeli Yabancı Kaynaklar 1.150.000 TL ve Uzun Vadeli Yabancı Kaynaklar 1.350.000 TL'dir. Bilanço temel denkliğine göre şirketin Özkaynakları kaç TL'dir?",
    "opts": [
      "1.450.000 TL",
      "1.700.000 TL",
      "1.950.000 TL",
      "2.500.000 TL",
      "3.050.000 TL"
    ],
    "ans": 1,
    "exp": "Toplam Varlıklar = 1.800.000 + 2.400.000 = 4.200.000 TL; Toplam Yabancı Kaynaklar (Borçlar) = 1.150.000 + 1.350.000 = 2.500.000 TL. Özkaynaklar = Toplam Varlıklar − Toplam Borçlar = 4.200.000 − 2.500.000 = 1.700.000 TL'dir.",
    "wrongExps": [
      "Toplam borçlar 2.750.000 TL değil 2.500.000 TL olduğundan 1.450.000 TL hatalıdır.",
      null,
      "Çıkarma işleminde 250.000 TL fazla hesaplama yapılmıştır.",
      "2.500.000 TL özkaynak değil toplam yabancı kaynaklar (kısa + uzun vadeli borçlar) tutarıdır.",
      "3.050.000 TL, yalnızca kısa vadeli borçların düşülmesiyle elde edilen hatalı tutardır."
    ],
    "tip": "Bilanço Denkliği: Varlıklar (Dönen + Duran) = Yabancı Kaynaklar (KV + UV) + Özkaynaklar.",
    "lawRef": "MSUGT (Bilanço İlkeleri)",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "1 Sıra No.lu MSUGT"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch2_bilanco_denkligi",
    "groupId": "k15_ch2_bilanco_denkligi",
    "pastPattern": true,
    "origin": "1015_b1"
  },
  {
    "id": "a1_33",
    "course_id": "1015",
    "ch": 2,
    "subtopic": "Bilanço, Gelir Tablosu ve Hesap İşleyişi",
    "diff": "orta",
    "type": "olumsuz",
    "q": "Tekdüzen Hesap Planı'nda yer alan aşağıdaki hesaplardan hangisi 'aktifi düzenleyici (eksi karakterli)' bir hesap DEĞİLDİR?",
    "opts": [
      "257 Birikmiş Amortismanlar (-)",
      "129 Şüpheli Ticari Alacaklar Karşılığı (-)",
      "103 Verilen Çekler ve Ödeme Emirleri (-)",
      "158 Stok Değer Düşüklüğü Karşılığı (-)",
      "501 Ödenmemiş Sermaye (-)"
    ],
    "ans": 4,
    "exp": "501 Ödenmemiş Sermaye (-) hesabı 50 Ödenmiş Sermaye grubunda yer alan bir 'pasifi düzenleyici' hesaptır; diğer dört seçenek aktifte yer alıp ilgili varlık grubundan indirim olarak düşülen aktifi düzenleyici hesaplardır.",
    "wrongExps": [
      "257 Birikmiş Amortismanlar (-) maddi duran varlıkları düzenleyen aktif eksi karakterli hesaptır.",
      "129 Şüpheli Ticari Alacaklar Karşılığı (-) ticari alacakları düzenleyen aktif eksi karakterli hesaptır.",
      "103 Verilen Çekler ve Ödeme Emirleri (-) hazır değerleri düzenleyen aktif eksi karakterli hesaptır.",
      "158 Stok Değer Düşüklüğü Karşılığı (-) stokları düzenleyen aktif eksi karakterli hesaptır.",
      null
    ],
    "tip": "1 ve 2 ile başlayan (-) hesaplar = Aktifi düzenleyici (alacak kalanı verir); 3, 4, 5 ile başlayan (-) hesaplar = Pasifi düzenleyici (borç kalanı verir).",
    "lawRef": "MSUGT (Tekdüzen Hesap Planı)",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "1 Sıra No.lu MSUGT"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch2_duzenleyici_hesaplar",
    "groupId": "k15_ch2_duzenleyici_hesaplar",
    "pastPattern": true,
    "origin": "1015_b1"
  },
  {
    "id": "a1_34",
    "course_id": "1015",
    "ch": 2,
    "subtopic": "Bilanço, Gelir Tablosu ve Hesap İşleyişi",
    "diff": "orta",
    "type": "hesaplama",
    "q": "Bir inşaat işletmesinin 25 Maddi Duran Varlıklar grubundaki brüt tutarı 6.000.000 TL, 257 Birikmiş Amortismanlar (-) hesabının alacak kalanı ise 1.450.000 TL'dir. Bu işletmenin bilançosunda Maddi Duran Varlıklar net toplamı kaç TL olarak görünür?",
    "opts": [
      "4.450.000 TL",
      "4.550.000 TL",
      "4.650.000 TL",
      "6.000.000 TL",
      "7.450.000 TL"
    ],
    "ans": 1,
    "exp": "257 Birikmiş Amortismanlar (-) hesabı aktifi düzenleyici (indirim) bir hesaptır. Net Maddi Duran Varlıklar = 6.000.000 − 1.450.000 = 4.550.000 TL'dir.",
    "wrongExps": [
      "6.000.000 − 1.450.000 işlemi 4.450.000 değil 4.550.000 TL eder.",
      null,
      "Çıkarma işleminde 100.000 TL hata yapılmıştır.",
      "Birikmiş amortisman düşülmeden brüt tutarın net toplam olarak gösterilmesi bilanço ilkelerine aykırıdır.",
      "257 hesabı aktif toplamına eklenmez, eksi karakterli olduğu için düşülür."
    ],
    "tip": "Net Duran Varlık = Brüt Maliyet − 257 Birikmiş Amortismanlar.",
    "lawRef": "MSUGT (257 Hesabı)",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "1 Sıra No.lu MSUGT"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch2_net_mdv",
    "groupId": "k15_ch2_net_mdv",
    "pastPattern": false,
    "origin": "1015_b1"
  },
  {
    "id": "a1_35",
    "course_id": "1015",
    "ch": 2,
    "subtopic": "Bilanço, Gelir Tablosu ve Hesap İşleyişi",
    "diff": "orta",
    "type": "mevzuat",
    "q": "Tekdüzen Hesap Planı'nda, mal veya hizmet alımı sırasında satıcılara ödenen ve vergi dairesinden indirim konusu yapılacak olan Katma Değer Vergisi ile mal/hizmet satışında alıcılardan tahsil edilen Katma Değer Vergisi sırasıyla hangi hesaplarda izlenir?",
    "opts": [
      "391 Hesaplanan KDV ve 191 İndirilecek KDV",
      "190 Devreden KDV ve 360 Ödenecek Vergi ve Fonlar",
      "191 İndirilecek KDV ve 391 Hesaplanan KDV",
      "193 Peşin Ödenen Vergiler ve 391 Hesaplanan KDV",
      "191 İndirilecek KDV ve 190 Devreden KDV"
    ],
    "ans": 2,
    "exp": "Mal ve hizmet alımlarında yüklenilen KDV aktif karakterli 191 İndirilecek KDV hesabının borcuna; satışlarda alıcıdan tahsil edilen KDV ise pasif karakterli 391 Hesaplanan KDV hesabının alacağına kaydedilir.",
    "wrongExps": [
      "Hesapların sırası ters verilmiştir; alımda 191, satışta 391 kullanılır.",
      "190 ve 360 hesapları ay sonu KDV mahsup/tahakkuk kaydında ortaya çıkan bakiye hesaplarıdır.",
      null,
      "193 hesabı KDV için değil, peşin ödenen gelir/kurumlar vergisi ve stopajlar (ör. %5 inşaat stopajı) için kullanılır.",
      "Satışta tahsil edilen KDV 190 hesabına değil 391 Hesaplanan KDV hesabına kaydedilir."
    ],
    "tip": "Alımda 191 İndirilecek KDV (Borç) — Satışta 391 Hesaplanan KDV (Alacak). Ay sonunda 391 > 191 ise 360 Ödenecek Vergi; 191 > 391 ise 190 Devreden KDV.",
    "lawRef": "MSUGT (191 ve 391 Hesapları)",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "1 Sıra No.lu MSUGT"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch2_kdv_hesaplari",
    "groupId": "k15_ch2_kdv_hesaplari",
    "pastPattern": true,
    "origin": "1015_b1"
  },
  {
    "id": "a1_36",
    "course_id": "1015",
    "ch": 2,
    "subtopic": "Bilanço, Gelir Tablosu ve Hesap İşleyişi",
    "diff": "zor",
    "type": "hesaplama",
    "q": "Bir inşaat malzemeleri şirketinin 2025 yılı gelir tablosu verileri şöyledir: Brüt Satışlar 12.000.000 TL, Satış İndirimleri 600.000 TL, Satışların Maliyeti 7.900.000 TL, Faaliyet Giderleri 1.100.000 TL. Buna göre şirketin Brüt Satış Kârı ile Faaliyet Kârı sırasıyla kaç TL'dir?",
    "opts": [
      "4.100.000 TL ve 3.000.000 TL",
      "3.500.000 TL ve 2.400.000 TL",
      "3.500.000 TL ve 3.000.000 TL",
      "4.100.000 TL ve 2.400.000 TL",
      "2.400.000 TL ve 1.300.000 TL"
    ],
    "ans": 1,
    "exp": "Net Satışlar = 12.000.000 − 600.000 = 11.400.000 TL. Brüt Satış Kârı = 11.400.000 − 7.900.000 = 3.500.000 TL. Faaliyet Kârı = 3.500.000 − 1.100.000 = 2.400.000 TL'dir.",
    "wrongExps": [
      "Satış indirimleri (600.000 TL) brüt satışlardan düşülmeden hesaplama yapılmıştır.",
      null,
      "Brüt satış kârından faaliyet giderleri (1.100.000 TL) düşüldüğünde 3.000.000 değil 2.400.000 TL kalır.",
      "Brüt satış kârı hesaplanırken satış indirimleri ihmal edilmiştir.",
      "2.400.000 TL brüt satış kârı değil faaliyet kârıdır."
    ],
    "tip": "Gelir Tablosu zinciri: Brüt Satışlar − Satış İndirimleri = Net Satışlar − Satışların Maliyeti = Brüt Satış Kârı − Faaliyet Giderleri = Faaliyet Kârı.",
    "lawRef": "MSUGT (Gelir Tablosu Formatı)",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "1 Sıra No.lu MSUGT"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch2_gelir_tablosu_hesap",
    "groupId": "k15_ch2_gelir_tablosu_hesap",
    "pastPattern": true,
    "origin": "1015_b1"
  },
  {
    "id": "a1_37",
    "course_id": "1015",
    "ch": 2,
    "subtopic": "Bilanço, Gelir Tablosu ve Hesap İşleyişi",
    "diff": "orta",
    "type": "mevzuat",
    "q": "Tekdüzen Hesap Planı'nda, özel inşaat yapan bir müteahhidin henüz inşaat tamamlanıp teslim edilmeden alıcılardan peşin olarak tahsil ettiği daire satış bedelleri hangi hesapta izlenir?",
    "opts": [
      "600 Yurt İçi Satışlar",
      "120 Alıcılar",
      "350 Yıllara Yaygın İnşaat ve Onarım Hakediş Bedelleri",
      "340 Alınan Sipariş Avansları",
      "152 Mamuller"
    ],
    "ans": 3,
    "exp": "Özel inşaatta bağımsız bölüm alıcıya fiilen teslim edilmeden (veya tapuda devredilmeden) hasılat doğmaz; önceden tahsil edilen peşinatlar pasif karakterli 340 Alınan Sipariş Avansları hesabının alacağında izlenir.",
    "wrongExps": [
      "600 Yurt İçi Satışlar hesabı ancak dairenin teslimi gerçekleştiğinde hasılat yazılmak üzere kullanılır.",
      "120 Alıcılar hesabı teslimden sonra doğan senetsiz ticari alacakları izler, peşin avansları değil.",
      "350 hesabı yalnızca GVK m.42 kapsamındaki yıllara yaygın taahhüt inşaat hakedişleri için kullanılır.",
      null,
      "152 Mamuller tamamlanmış ve satışa hazır dairelerin maliyetini gösteren aktif stok hesabıdır."
    ],
    "tip": "Özel inşaatta teslim öncesi peşinat = 340 Alınan Sipariş Avansları (asla 600 değil!).",
    "lawRef": "MSUGT (340 Hesabı)",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "1 Sıra No.lu MSUGT"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch2_340_avans",
    "groupId": "k15_ch2_340_avans",
    "pastPattern": true,
    "origin": "1015_b1"
  },
  {
    "id": "a1_38",
    "course_id": "1015",
    "ch": 2,
    "subtopic": "Bilanço, Gelir Tablosu ve Hesap İşleyişi",
    "diff": "orta",
    "type": "karsilastirma",
    "q": "Tekdüzen Hesap Planı'nda 150, 151 ve 152 numaralı stok hesaplarının özel inşaat işletmesindeki doğru eşleştirilmesi aşağıdakilerden hangisidir?",
    "opts": [
      "150 Tamamlanmış daireler, 151 İnşaatı süren daireler, 152 Şantiyedeki demir ve çimento",
      "150 Şantiyedeki demir ve çimento, 151 Tamamlanmış daireler, 152 İnşaatı süren daireler",
      "150 Şantiyedeki demir ve çimento, 151 İnşaatı devam eden daireler, 152 Tamamlanmış satışa hazır daireler",
      "150 Taahhüt hakedişleri, 151 İş makineleri, 152 Arsa ve araziler",
      "150 İnşaatı devam eden daireler, 151 Şantiyedeki demir ve çimento, 152 Satılan dairelerin maliyeti"
    ],
    "ans": 2,
    "exp": "Tekdüzen Hesap Planı'nda 150 İlk Madde ve Malzeme (demir, çimento, beton vb.), 151 Yarı Mamuller-Üretim (henüz tamamlanmamış inşaat maliyetleri) ve 152 Mamuller (tamamlanmış satışa hazır bağımsız bölümler) hesaplarıdır.",
    "wrongExps": [
      "150 ve 152 hesaplarının içerikleri ters verilmiştir.",
      "151 yarı mamulleri, 152 ise tamamlanmış mamulleri ifade eder.",
      null,
      "Taahhüt hakedişleri 350'de, iş makineleri 253'te, arsa ve araziler 250'de izlenir.",
      "Satılan dairelerin maliyeti 152'de değil 620 Satılan Mamuller Maliyeti hesabında izlenir."
    ],
    "tip": "Üretim akışı: 150 (İlk Madde) → 710/720/730 (Maliyet) → 151 (Yarı Mamul) → 152 (Mamul) → 620 (Satılan Mamul Maliyeti).",
    "lawRef": "MSUGT (150, 151, 152 Hesapları)",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "1 Sıra No.lu MSUGT"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch2_stok_akisi",
    "groupId": "k15_ch2_stok_akisi",
    "pastPattern": true,
    "origin": "1015_b1"
  },
  {
    "id": "a1_39",
    "course_id": "1015",
    "ch": 2,
    "subtopic": "Bilanço, Gelir Tablosu ve Hesap İşleyişi",
    "diff": "zor",
    "type": "vaka",
    "q": "Bir inşaat işletmesi 500.000 TL + %20 KDV tutarında inşaat demirini yarısı banka havalesiyle, kalan yarısı 60 gün vadeli kredili (veresiye) olarak satın almıştır. Bu işleme ilişkin doğru yevmiye kaydı aşağıdakilerden hangisidir?",
    "opts": [
      "Borç: 150 İlk Madde ve Malzeme 500.000, 191 İndirilecek KDV 100.000 / Alacak: 102 Bankalar 300.000, 320 Satıcılar 300.000",
      "Borç: 150 İlk Madde ve Malzeme 600.000 / Alacak: 102 Bankalar 300.000, 320 Satıcılar 300.000",
      "Borç: 150 İlk Madde ve Malzeme 500.000, 391 Hesaplanan KDV 100.000 / Alacak: 102 Bankalar 300.000, 120 Alıcılar 300.000",
      "Borç: 102 Bankalar 300.000, 320 Satıcılar 300.000 / Alacak: 150 İlk Madde ve Malzeme 500.000, 191 İndirilecek KDV 100.000",
      "Borç: 710 Direkt İlk Madde 500.000, 191 İndirilecek KDV 100.000 / Alacak: 100 Kasa 300.000, 321 Borç Senetleri 300.000"
    ],
    "ans": 0,
    "exp": "KDV = 500.000 × %20 = 100.000 TL, toplam fatura = 600.000 TL'dir. Alınan malzeme 150 (500.000) ve 191 (100.000) hesaplarına borç; banka havalesi 102 Bankalar (300.000) ve senetsiz veresiye borç 320 Satıcılar (300.000) hesaplarına alacak kaydedilir.",
    "wrongExps": [
      null,
      "İndirim konusu yapılabilen KDV malzeme maliyetine eklenmez, 191 İndirilecek KDV hesabına ayrı yazılır.",
      "Alımda 391 değil 191 kullanılır; veresiye borç da 120 Alıcılar değil 320 Satıcılar hesabına yazılır.",
      "Borç ve alacak tarafları tamamen ters yazılmıştır.",
      "Ödeme banka havalesiyle yapıldığı için 100 Kasa değil 102 Bankalar, senetsiz borç için 321 değil 320 Satıcılar kullanılır."
    ],
    "tip": "Fatura toplamı = 500.000 + 100.000 = 600.000 TL → Yarısı 102 Bankalar (300.000), yarısı 320 Satıcılar (300.000).",
    "lawRef": "MSUGT (150, 191, 102, 320 Hesapları)",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "1 Sıra No.lu MSUGT"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch2_alim_yevmiye",
    "groupId": "k15_ch2_alim_yevmiye",
    "pastPattern": true,
    "origin": "1015_b1"
  },
  {
    "id": "a1_40",
    "course_id": "1015",
    "ch": 2,
    "subtopic": "Bilanço, Gelir Tablosu ve Hesap İşleyişi",
    "diff": "zor",
    "type": "hesaplama",
    "q": "Bir şirketin 120 Alıcılar hesabının dönem başı borç kalanı 850.000 TL'dir. Dönem içinde müşterilere 2.400.000 TL kredili satış yapılmış, müşterilerden 1.950.000 TL tahsil edilmiş ve 150.000 TL tutarında satıştan iade alınmıştır. Dönem sonunda 120 Alıcılar hesabının kalanı kaç TL'dir?",
    "opts": [
      "1.300.000 TL borç kalanı",
      "1.450.000 TL borç kalanı",
      "950.000 TL alacak kalanı",
      "1.150.000 TL borç kalanı",
      "1.150.000 TL alacak kalanı"
    ],
    "ans": 3,
    "exp": "120 Alıcılar aktif hesaptır: Borç toplamı = 850.000 + 2.400.000 = 3.250.000 TL; Alacak toplamı = 1.950.000 + 150.000 = 2.100.000 TL. Dönem sonu kalanı = 3.250.000 − 2.100.000 = 1.150.000 TL borç kalanıdır.",
    "wrongExps": [
      "150.000 TL'lik satıştan iade alacaktan düşülmeden hesaplanmıştır.",
      "Satıştan iade alacak yerine borca eklendiğinde 1.450.000 TL çıkar ki bu hatalıdır.",
      "120 Alıcılar aktif hesap olduğundan borç toplamı fazla iken alacak kalanı vermez.",
      null,
      "Borç toplamı alacak toplamından büyük olduğundan bakiye alacak değil borç kalanıdır."
    ],
    "tip": "120 Alıcılar: Borç = Dönem başı + Kredili satış; Alacak = Tahsilat + İade/İskonto. Kalan = Borç − Alacak.",
    "lawRef": "MSUGT (120 Alıcılar Hesabı)",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "1 Sıra No.lu MSUGT"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch2_120_bakiye",
    "groupId": "k15_ch2_120_bakiye",
    "pastPattern": false,
    "origin": "1015_b1"
  },
  {
    "id": "a1_41",
    "course_id": "1015",
    "ch": 2,
    "subtopic": "Bilanço, Gelir Tablosu ve Hesap İşleyişi",
    "diff": "zor",
    "type": "mevzuat",
    "q": "Tekdüzen Hesap Planı'nda, işletmenin ticari faaliyetinde satmak üzere değil, uzun vadeli kullanmak üzere satın aldığı arsalar ve tamamlanmış binalar ile yıllara yaygın taahhüt işinde kesilen %5 gelir/kurumlar vergisi stopajı sırasıyla hangi hesaplarda izlenir?",
    "opts": [
      "150, 152 ve 360",
      "250, 252 ve 391",
      "258, 252 ve 191",
      "250, 258 ve 340",
      "250, 252 ve 193"
    ],
    "ans": 4,
    "exp": "Kullanım amaçlı arsalar 250 Arazi ve Arsalar, tamamlanmış binalar 252 Binalar, yıllara yaygın inşaat hakedişlerinden kesilen %5 stopaj ise 193 Peşin Ödenen Vergiler ve Fonlar hesabında izlenir.",
    "wrongExps": [
      "150 ve 152 stok hesaplarıdır; 360 ise kesilen değil ödenecek vergi borcunu gösterir.",
      "391 Hesaplanan KDV hesabıdır, gelir/kurumlar vergisi stopajı 193'te izlenir.",
      "258 tamamlanmamış yatırımları, 191 ise indirilecek KDV'yi izler.",
      "258 tamamlanmış binayı değil yapılmakta olan yatırımı, 340 ise alınan avansları izler.",
      null
    ],
    "tip": "250 Arazi ve Arsalar | 252 Binalar | 193 Peşin Ödenen Vergiler (stopaj alacağı!).",
    "lawRef": "MSUGT (250, 252, 193 Hesapları)",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "1 Sıra No.lu MSUGT"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch2_hesap_eslestirme",
    "groupId": "k15_ch2_hesap_eslestirme",
    "pastPattern": true,
    "origin": "1015_b1"
  },
  {
    "id": "a1_42",
    "course_id": "1015",
    "ch": 2,
    "subtopic": "7/A ve 7/B Maliyet Seçenekleri",
    "diff": "orta",
    "type": "karsilastirma",
    "q": "Tekdüzen Hesap Planı'nda yer alan 7/A ve 7/B maliyet hesapları seçenekleri arasındaki temel sınıflandırma farkı aşağıdakilerden hangisidir?",
    "opts": [
      "7/A seçeneği giderleri yalnızca dönem sonunda kaydederken, 7/B seçeneği yalnızca nakit esasına göre çalışır.",
      "7/A seçeneği giderleri çeşit esasına göre (790–797), 7/B seçeneği ise fonksiyon esasına göre (710–780) sınıflandırır.",
      "7/A seçeneği giderleri fonksiyon esasına göre (710–780), 7/B seçeneği ise çeşit esasına göre (790–797) sınıflandırır.",
      "7/A seçeneği yalnızca küçük ticaret işletmeleri için zorunluyken, 7/B seçeneği büyük sanayi işletmeleri için zorunludur.",
      "7/A seçeneğinde yansıtma hesapları kullanılmazken, 7/B seçeneğinde her gider grubunun ayrı yansıtma hesabı vardır."
    ],
    "ans": 2,
    "exp": "7/A seçeneğinde giderler yapıldıkları anda 'fonksiyon esasına' göre (710–780) kaydedilir; 7/B seçeneğinde ise giderler yıl içinde 'çeşit esasına' göre (790–797) izlenip dönem sonunda gider dağıtım tablosuyla fonksiyonlara aktarılır.",
    "wrongExps": [
      "Her iki seçenekte de giderler tahakkuk esasına göre oluştukları anda deftere kaydedilir.",
      "Fonksiyon ve çeşit kavramlarının seçeneklerle eşleştirilmesi ters verilmiştir.",
      null,
      "Tam tersine, belirli aktif toplamı veya net satış hadlerini aşan büyük üretim ve hizmet işletmeleri 7/A seçeneğini kullanmak zorundadır.",
      "7/A seçeneğinde her gider hesabının ayrı yansıtma hesabı (711, 721, 731, 741, 771 vb.) bulunur; 7/B'de ise tek yansıtma hesabı (798) kullanılır."
    ],
    "tip": "7/A = Fonksiyon (710–780, büyük işletmeler) | 7/B = Çeşit (790–797, küçük işletmeler, tek yansıtma 798).",
    "lawRef": "MSUGT (7. Maliyet Hesapları)",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "1 Sıra No.lu MSUGT"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch2_7a_7b_farki",
    "groupId": "k15_ch2_7a_7b_farki",
    "pastPattern": true,
    "origin": "1015_b1"
  },
  {
    "id": "a1_43",
    "course_id": "1015",
    "ch": 2,
    "subtopic": "7/A ve 7/B Maliyet Seçenekleri",
    "diff": "orta",
    "type": "mevzuat",
    "q": "7/A maliyet seçeneğini uygulayan bir inşaat taahhüt işletmesinde, doğrudan üstlenilen yol yapım projesine ilişkin şantiye giderleri ile şirket genel merkezindeki muhasebe personeli maaşları sırasıyla hangi hesaplarda izlenir?",
    "opts": [
      "710 Direkt İlk Madde ve 760 Pazarlama Satış Dağıtım Giderleri",
      "730 Genel Üretim Giderleri ve 780 Finansman Giderleri",
      "790 İlk Madde ve Malzeme Giderleri ve 791 İşçi Ücret ve Giderleri",
      "740 Hizmet Üretim Maliyeti ve 770 Genel Yönetim Giderleri",
      "622 Satılan Hizmet Maliyeti ve 632 Genel Yönetim Giderleri"
    ],
    "ans": 3,
    "exp": "İnşaat taahhüt işleri hizmet üretimi niteliğinde olduğundan 7/A seçeneğinde doğrudan proje maliyetleri 740 Hizmet Üretim Maliyeti hesabında, şirket merkezinin idari giderleri ise 770 Genel Yönetim Giderleri hesabında izlenir.",
    "wrongExps": [
      "710 mal üreten özel inşaat/sanayi işletmelerinde kullanılır; muhasebe maaşları da 760 değil 770'tir.",
      "Taahhüt işlerinin ana maliyet hesabı 740'tır; muhasebe maaşları finansman gideri (780) değildir.",
      "790 ve 791 hesapları 7/A seçeneğine değil 7/B çeşit esası seçeneğine aittir.",
      null,
      "622 ve 632 gelir tablosu hesaplarıdır; 7/A'da giderler önce 740 ve 770'e kaydedilip yansıtma hesaplarıyla 6'lı hesaplara aktarılır."
    ],
    "tip": "Taahhüt şantiyesi = 740 Hizmet Üretim Maliyeti; Genel merkez yönetimi = 770 Genel Yönetim Giderleri.",
    "lawRef": "MSUGT (740 ve 770 Hesapları)",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "1 Sıra No.lu MSUGT"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch2_740_770",
    "groupId": "k15_ch2_740_770",
    "pastPattern": true,
    "origin": "1015_b1"
  },
  {
    "id": "a1_44",
    "course_id": "1015",
    "ch": 2,
    "subtopic": "7/A ve 7/B Maliyet Seçenekleri",
    "diff": "zor",
    "type": "oncul",
    "q": "7/A maliyet seçeneğindeki hesap işleyişiyle ilgili aşağıdaki ifadelerden hangileri doğrudur?\nI. 710, 720 ve 730 hesapları dönem sonunda 711, 721 ve 731 yansıtma hesapları aracılığıyla 151 Yarı Mamuller-Üretim hesabına aktarılır.\nII. 740 Hizmet Üretim Maliyeti hesabı dönem sonunda 741 yansıtma hesabı aracılığıyla (yıllara yaygın olmayan taahhütlerde) 622 Satılan Hizmet Maliyeti hesabına aktarılır.\nIII. 770 Genel Yönetim Giderleri hesabı yıl içinde alacak taraflı çalışır ve dönem sonunda 771 hesabının alacağına devredilerek kapatılır.",
    "opts": [
      "Yalnız I",
      "Yalnız II",
      "I ve III",
      "II ve III",
      "I ve II"
    ],
    "ans": 4,
    "exp": "7/A seçeneğinde 710–730 üretim hesapları yansıtma hesaplarıyla 151'e, 740 hesabı ise 741 üzerinden 622'ye (yıllara yaygınsa 170'e) aktarılır. III numaralı öncül yanlıştır çünkü 770 gider hesabı yıl içinde borç taraflı çalışır, dönem sonunda 771 borç / 770 alacak kaydıyla kapatılır.",
    "wrongExps": [
      "II numaralı öncül de 740–741–622 akışı açısından doğrudur.",
      "I numaralı öncül de 710/720/730 üretim maliyetlerinin 151'e yansıtılması açısından doğrudur.",
      "III numaralı öncül yanlıştır; 770 gider hesabı yıl içinde alacak değil borç taraflı çalışır.",
      "III numaralı öncüldeki borç/alacak yönü ters ifade edilmiştir.",
      null
    ],
    "tip": "7'li maliyet hesapları yıl içinde BORÇ çalışır; dönem sonunda yansıtma (7x1) ALACAK / ilgili 151-170-622-632 BORÇ, ardından 7x1 BORÇ / 7x0 ALACAK ile kapanır.",
    "lawRef": "MSUGT (7/A Yansıtma İşleyişi)",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "1 Sıra No.lu MSUGT"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch2_yansitma_akisi",
    "groupId": "k15_ch2_yansitma_akisi",
    "pastPattern": false,
    "origin": "1015_b1"
  },
  {
    "id": "a1_45",
    "course_id": "1015",
    "ch": 2,
    "subtopic": "7/A ve 7/B Maliyet Seçenekleri",
    "diff": "zor",
    "type": "mevzuat",
    "q": "7/B maliyet seçeneğini uygulayan küçük ölçekli bir inşaat onarım işletmesinde, yıl içinde 790–797 çeşit hesaplarında biriken giderlerin dönem sonunda fonksiyonlarına göre ilgili maliyet ve sonuç hesaplarına aktarılmasında kullanılan yansıtma hesabı hangisidir?",
    "opts": [
      "798 Gider Çeşitleri Yansıtma Hesabı",
      "741 Hizmet Üretim Maliyeti Yansıtma Hesabı",
      "799 Üretim Maliyet Hesabı",
      "731 Genel Üretim Giderleri Yansıtma Hesabı",
      "690 Dönem Kârı veya Zararı Hesabı"
    ],
    "ans": 0,
    "exp": "7/B seçeneğinde 790–797 hesaplarında biriken tüm gider çeşitleri, dönem sonunda gider dağıtım tablosu esas alınarak tek bir yansıtma hesabı olan 798 Gider Çeşitleri Yansıtma Hesabı aracılığıyla ilgili üretim/hizmet veya sonuç hesaplarına aktarılır.",
    "wrongExps": [
      null,
      "741 hesabı 7/B seçeneğine değil 7/A seçeneğine ait bir yansıtma hesabıdır.",
      "799 Üretim Maliyet Hesabı yansıtma hesabı değil, üretim maliyetlerinin toplandığı borç taraflı geçici hesaptır.",
      "731 hesabı 7/A seçeneğine özgüdür.",
      "690 hesabı dönem sonu kâr/zarar özetleme hesabıdır, 7/B yansıtma hesabı değildir."
    ],
    "tip": "7/B'de çeşit hesapları = 790–797; Yansıtma = 798; Üretim toplama = 799.",
    "lawRef": "MSUGT (798 Hesabı)",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "1 Sıra No.lu MSUGT"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch2_798_yansitma",
    "groupId": "k15_ch2_798_yansitma",
    "pastPattern": false,
    "origin": "1015_b1"
  },
  {
    "id": "a1_46",
    "course_id": "1015",
    "ch": 3,
    "subtopic": "Stok Maliyet Yöntemleri (FIFO, AOM, LIFO)",
    "diff": "kolay",
    "type": "mevzuat",
    "q": "TMS 2 Stoklar standardı ve yürürlükteki Vergi Usul Kanunu (VUK) hükümleri birlikte değerlendirildiğinde, kullanımı kesinlikle YASAK olan stok maliyet hesaplama yöntemi aşağıdakilerden hangisidir?",
    "opts": [
      "İlk Giren İlk Çıkar (FIFO) yöntemi",
      "Ağırlıklı Ortalama Maliyet yöntemi",
      "Son Giren İlk Çıkar (LIFO) yöntemi",
      "Gerçek Parti Maliyeti (Özel Tanımlama) yöntemi",
      "Hareketli Ağırlıklı Ortalama Maliyet yöntemi"
    ],
    "ans": 2,
    "exp": "Son Giren İlk Çıkar (LIFO) yöntemi hem TMS 2 Stoklar standardında kesinlikle yasaktır hem de 5024 sayılı Kanun ile 01.01.2004 tarihinden itibaren VUK uygulamasından kaldırılmıştır.",
    "wrongExps": [
      "FIFO yöntemi hem TMS 2'de hem de VUK uygulamasında geçerli bir maliyet formülüdür.",
      "Ağırlıklı Ortalama Maliyet yöntemi hem TMS 2'de hem VUK'ta kabul edilen temel yöntemlerdendir.",
      null,
      "Gerçek Parti Maliyeti yöntemi özellikle ikame edilemeyen özel stoklarda TMS 2'de zorunlu olarak kullanılır.",
      "Hareketli ağırlıklı ortalama yöntemi ağırlıklı ortalama maliyet formülünün sürekli envanter uygulamasıdır ve geçerlidir."
    ],
    "tip": "LIFO = TMS 2'de YASAK + Güncel VUK'ta YASAK! Geçerli üçlü: Gerçek Parti, FIFO, Ağırlıklı Ortalama.",
    "lawRef": "TMS 2 m.25, VUK m.274 (5024 s.K.)",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "KGK TMS 2 Stoklar",
      "213 sayılı VUK"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch3_lifo_yasak",
    "groupId": "k15_ch3_lifo_yasak",
    "pastPattern": true,
    "origin": "1015_b1"
  },
  {
    "id": "a1_47",
    "course_id": "1015",
    "ch": 3,
    "subtopic": "Stok Maliyet Yöntemleri (FIFO, AOM, LIFO)",
    "diff": "orta",
    "type": "hesaplama",
    "q": "Bir inşaat şirketinin dönem içi inşaat demiri hareketleri şöyledir: 01.01 dönem başı 100 ton × 20.000 TL, 10.03 alım 150 ton × 24.000 TL, 20.05 alım 50 ton × 28.000 TL. Dönem içinde şantiyeye toplam 180 ton demir sevk edildiğine göre, FIFO (İlk Giren İlk Çıkar) yöntemine göre üretime sevk edilen demirin maliyeti ile dönem sonu stok maliyeti sırasıyla kaç TL'dir?",
    "opts": [
      "4.200.000 TL ve 2.800.000 TL",
      "3.920.000 TL ve 3.080.000 TL",
      "4.480.000 TL ve 2.520.000 TL",
      "3.800.000 TL ve 3.200.000 TL",
      "4.000.000 TL ve 3.000.000 TL"
    ],
    "ans": 1,
    "exp": "FIFO'da ilk giren 180 ton sevk edilir: 100 ton × 20.000 = 2.000.000 TL + 80 ton × 24.000 = 1.920.000 TL; toplam sevk maliyeti = 3.920.000 TL. Kalan 120 ton dönem sonu stok = 70 ton × 24.000 (1.680.000) + 50 ton × 28.000 (1.400.000) = 3.080.000 TL'dir.",
    "wrongExps": [
      "4.200.000 TL ağırlıklı ortalama maliyet sonucudur (7.000.000 / 300 × 180), FIFO sonucu değildir.",
      null,
      "4.480.000 TL son girenlerin ilk çıktığı (yasak LIFO) varsayımına göre hesaplanmıştır.",
      "80 tonluk ikinci partinin birim fiyatı 24.000 TL yerine hatalı alınmıştır.",
      "Toplam maliyet 7.000.000 TL olmakla birlikte FIFO katman hesabı 3.920.000 TL ve 3.080.000 TL verir."
    ],
    "tip": "FIFO'da sevk = en eski katmandan başla; dönem sonu stok = en yeni katmanlardan kalır. Sağlama: 3.920.000 + 3.080.000 = 7.000.000 TL.",
    "lawRef": "TMS 2 m.25–27",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "KGK TMS 2 Stoklar"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch3_fifo_hesap",
    "groupId": "k15_ch3_fifo_hesap",
    "pastPattern": true,
    "origin": "1015_b1"
  },
  {
    "id": "a1_48",
    "course_id": "1015",
    "ch": 3,
    "subtopic": "Stok Maliyet Yöntemleri (FIFO, AOM, LIFO)",
    "diff": "orta",
    "type": "hesaplama",
    "q": "Bir yapı malzemesi firmasının dönem içi seramik stok girişleri şöyledir: 200 birim × 100 TL, 300 birim × 150 TL ve 500 birim × 170 TL. Dönem içinde 650 birim satıldığına göre, Dönem Sonu Ağırlıklı Ortalama Maliyet yöntemine göre Satılan Malın Maliyeti (SMM) ve Dönem Sonu Stok tutarı sırasıyla kaç TL'dir?",
    "opts": [
      "97.500 TL ve 52.500 TL",
      "90.500 TL ve 59.500 TL",
      "107.500 TL ve 42.500 TL",
      "91.000 TL ve 59.000 TL",
      "95.000 TL ve 55.000 TL"
    ],
    "ans": 0,
    "exp": "Toplam maliyet = (200×100) + (300×150) + (500×170) = 20.000 + 45.000 + 85.000 = 150.000 TL; toplam miktar = 1.000 birim. Ağırlıklı ortalama birim maliyet = 150.000 / 1.000 = 150 TL. SMM = 650 × 150 = 97.500 TL; Dönem sonu stok = 350 × 150 = 52.500 TL'dir.",
    "wrongExps": [
      null,
      "90.500 TL ve 59.500 TL, ağırlıklı ortalama değil FIFO yönteminin sonucudur.",
      "107.500 TL ve 42.500 TL, yasak olan LIFO varsayımıyla hesaplanmıştır.",
      "91.000 TL, basit aritmetik ortalama ((100+150+170)/3 = 140 TL) kullanılarak yapılan hatalı hesaptır.",
      "Toplam 150.000 TL doğru olmakla birlikte 650 × 150 işlemi 95.000 değil 97.500 TL verir."
    ],
    "tip": "Basit aritmetik ortalama DEĞİL, ağırlıklı ortalama = Toplam Maliyet / Toplam Miktar = 150.000 / 1.000 = 150 TL!",
    "lawRef": "TMS 2 m.25–27",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "KGK TMS 2 Stoklar"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch3_aom_hesap",
    "groupId": "k15_ch3_aom_hesap",
    "pastPattern": true,
    "origin": "1015_b1"
  },
  {
    "id": "a1_49",
    "course_id": "1015",
    "ch": 3,
    "subtopic": "Stok Maliyet Yöntemleri (FIFO, AOM, LIFO)",
    "diff": "zor",
    "type": "hesaplama",
    "q": "Sürekli envanter ve Hareketli Ağırlıklı Ortalama Maliyet yöntemini uygulayan bir işletmenin Nisan ayı stok hareketleri şöyledir: 01.04 dönem başı 100 adet × 400 TL; 10.04 alım 100 adet × 500 TL; 15.04 satış 120 adet; 25.04 alım 120 adet × 600 TL. Buna göre 15.04 satışının maliyeti ile 25.04 alımı sonrası yeni ortalama birim maliyet sırasıyla kaç TL'dir?",
    "opts": [
      "50.000 TL ve 500 TL",
      "60.000 TL ve 525 TL",
      "54.000 TL ve 525 TL",
      "54.000 TL ve 540 TL",
      "48.000 TL ve 540 TL"
    ],
    "ans": 3,
    "exp": "10.04 sonrası: 200 adet, toplam 90.000 TL → birim = 450 TL. 15.04 satışı: 120 × 450 = 54.000 TL; kalan 80 adet × 450 = 36.000 TL. 25.04 alımı sonrası: (80+120) = 200 adet, toplam 36.000 + 72.000 = 108.000 TL → yeni birim maliyet = 108.000 / 200 = 540 TL'dir.",
    "wrongExps": [
      "50.000 TL FIFO satış maliyetidir; hareketli ortalamada 10.04 sonrası 450 TL uygulanır.",
      "15.04 satışı 500 TL değil 450 TL ortalama maliyetle hesaplanır.",
      "525 TL, 450 TL ile 600 TL'nin miktar ağırlığı dikkate alınmadan basit ortalamasıdır.",
      null,
      "15.04 satışının maliyeti 120 × 400 = 48.000 TL değil 120 × 450 = 54.000 TL'dir."
    ],
    "tip": "Hareketli AOM'de her YENİ ALIMDA ortalama güncellenir; satışta ortalama değişmez, kalan stok o ortalamayla yeni alıma eklenir.",
    "lawRef": "TMS 2 m.27, VUK m.274",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "KGK TMS 2 Stoklar"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch3_hareketli_aom",
    "groupId": "k15_ch3_hareketli_aom",
    "pastPattern": true,
    "origin": "1015_b1"
  },
  {
    "id": "a1_50",
    "course_id": "1015",
    "ch": 3,
    "subtopic": "Stok Maliyet Yöntemleri (FIFO, AOM, LIFO)",
    "diff": "orta",
    "type": "karsilastirma",
    "q": "İnşaat malzemesi fiyatlarının sürekli yükseldiği (enflasyonist) bir ekonomik ortamda, FIFO yönteminin Ağırlıklı Ortalama Maliyet (AOM) yöntemine kıyasla finansal tablolara etkisi aşağıdakilerden hangisinde doğru özetlenmiştir?",
    "opts": [
      "Satılan malın maliyeti daha yüksek, brüt kâr daha düşük ve dönem sonu stok değeri daha düşük çıkar.",
      "Satılan malın maliyeti daha yüksek, dönem sonu stok değeri daha yüksek ve vergi matrahı daha düşük çıkar.",
      "Hem satılan malın maliyeti hem de dönem sonu stok değeri AOM ile her zaman eşit sonuç verir.",
      "Satılan malın maliyeti daha düşük, brüt kâr daha düşük ve dönem sonu stok değeri daha yüksek çıkar.",
      "Satılan malın maliyeti daha düşük, brüt kâr daha yüksek ve dönem sonu stok değeri daha yüksek çıkar."
    ],
    "ans": 4,
    "exp": "Yükselen fiyat ortamında FIFO'da en eski (düşük) maliyetler satılan malın maliyetine giderken en yeni (yüksek) maliyetler dönem sonu stokta kalır; bu nedenle AOM'ye göre SMM daha düşük, brüt kâr ve dönem sonu stok daha yüksek çıkar.",
    "wrongExps": [
      "Bu etki yükselen fiyat ortamında değil, fiyatların sürekli düştüğü (deflasyonist) ortamda görülür.",
      "SMM daha yüksek değil daha düşük, vergi matrahı ise daha yüksek çıkar.",
      "Fiyatlar değiştiğinde FIFO ve AOM farklı SMM ve dönem sonu stok tutarları üretir.",
      "SMM daha düşük çıktığında brüt kâr daha düşük değil daha yüksek olur.",
      null
    ],
    "tip": "Enflasyonda FIFO = Eski ucuzlar satılır → Düşük SMM → YÜKSEK Kâr → YÜKSEK Vergi → YÜKSEK Dönem Sonu Stok!",
    "lawRef": "TMS 2 m.25–27",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "KGK TMS 2 Stoklar"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch3_enflasyon_fifo_aom",
    "groupId": "k15_ch3_enflasyon_fifo_aom",
    "pastPattern": true,
    "origin": "1015_b1"
  },
  {
    "id": "a1_51",
    "course_id": "1015",
    "ch": 3,
    "subtopic": "Stok Maliyet Yöntemleri (FIFO, AOM, LIFO)",
    "diff": "zor",
    "type": "karsilastirma",
    "q": "Hammadde alış fiyatlarının dönem boyunca istikrarlı biçimde DÜŞTÜĞÜ (deflasyonist) bir piyasada, FIFO yöntemini uygulayan bir işletmenin Ağırlıklı Ortalama Maliyet yöntemini uygulayan özdeş bir işletmeye göre finansal tablo sonuçları nasıl olur?",
    "opts": [
      "FIFO uygulayan işletmenin dönem sonu stoğu daha yüksek, vergi yükü daha fazla olur.",
      "FIFO uygulayan işletmenin satışların maliyeti daha düşük, brüt satış kârı daha yüksek olur.",
      "FIFO uygulayan işletmenin satışların maliyeti daha yüksek, brüt satış kârı ve dönem sonu stoğu daha düşük olur.",
      "Her iki işletmenin brüt kârı aynı kalır, yalnızca nakit akışları farklılaşır.",
      "FIFO uygulayan işletmenin satışların maliyeti daha yüksek, dönem sonu stoğu ise daha yüksek olur."
    ],
    "ans": 2,
    "exp": "Fiyatların sürekli düştüğü ortamda ilk alınan (en pahalı) stoklar FIFO ile satışların maliyetine yansıtılır; son alınan (en ucuz) stoklar bilançoda kalır. Dolayısıyla SMM daha yüksek, brüt kâr ve dönem sonu stok daha düşük çıkar.",
    "wrongExps": [
      "Fiyatlar düşerken son alınan ucuz partiler stokta kaldığı için FIFO'nun dönem sonu stoğu daha düşük olur.",
      "Bu durum fiyatların yükseldiği (enflasyonist) ortam için geçerlidir, düşen fiyat ortamı için değil.",
      null,
      "Stok maliyet formülü değiştiğinde brüt kâr ve vergi matrahı doğrudan etkilenir.",
      "Toplam mal maliyeti sabit olduğundan hem SMM'nin hem dönem sonu stoğun aynı anda daha yüksek olması matematiksel olarak imkânsızdır."
    ],
    "tip": "Deflasyonda her şey tersine döner: FIFO'da eski PAHALILAR satılır → Yüksek SMM → Düşük Kâr → Düşük Dönem Sonu Stok.",
    "lawRef": "TMS 2 m.25–27",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "KGK TMS 2 Stoklar"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch3_deflasyon_fifo_aom",
    "groupId": "k15_ch3_deflasyon_fifo_aom",
    "pastPattern": false,
    "origin": "1015_b1"
  },
  {
    "id": "a1_52",
    "course_id": "1015",
    "ch": 3,
    "subtopic": "Stok Maliyet Yöntemleri (FIFO, AOM, LIFO)",
    "diff": "zor",
    "type": "hesaplama",
    "q": "Bir işletme dönem içinde önce 400 adet × 50 TL, ardından 600 adet × 70 TL maliyetle mal satın almış ve dönem sonunda toplam 500 adet mal satmıştır. İşletmenin Ağırlıklı Ortalama Maliyet yerine FIFO yöntemini seçmesi halinde brüt satış kârı nasıl değişir?",
    "opts": [
      "4.000 TL daha düşük çıkar.",
      "6.000 TL daha yüksek çıkar.",
      "2.000 TL daha düşük çıkar.",
      "Değişmez, her iki yöntemde aynı çıkar.",
      "4.000 TL daha yüksek çıkar."
    ],
    "ans": 4,
    "exp": "Toplam maliyet = (400×50) + (600×70) = 62.000 TL, AOM birim = 62 TL → AOM SMM = 500 × 62 = 31.000 TL. FIFO SMM = (400×50) + (100×70) = 27.000 TL. FIFO'da SMM 4.000 TL daha düşük olduğundan brüt satış kârı 4.000 TL daha yüksek çıkar.",
    "wrongExps": [
      "SMM 4.000 TL azaldığı için kâr azalmaz, 4.000 TL artar.",
      "Fark 31.000 − 27.000 = 4.000 TL'dir, 6.000 TL değildir.",
      "Yükselen fiyat ortamında FIFO kârı AOM'den daha düşük değil daha yüksek olur.",
      "Alış fiyatları 50 TL'den 70 TL'ye yükseldiği için iki yöntem farklı SMM üretir.",
      null
    ],
    "tip": "Kâr farkı = AOM SMM (31.000) − FIFO SMM (27.000) = +4.000 TL (FIFO lehine yüksek kâr).",
    "lawRef": "TMS 2 m.25–27",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "KGK TMS 2 Stoklar"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch3_fifo_aom_kar_farki",
    "groupId": "k15_ch3_fifo_aom_kar_farki",
    "pastPattern": true,
    "origin": "1015_b1"
  },
  {
    "id": "a1_53",
    "course_id": "1015",
    "ch": 3,
    "subtopic": "Stok Maliyet Yöntemleri (FIFO, AOM, LIFO)",
    "diff": "orta",
    "type": "mevzuat",
    "q": "TMS 2 Stoklar m.23 uyarınca, normal şartlarda birbirleri ile ikame edilemeyen stok kalemleri ile özel projeler için üretilen ve ayrılan mal veya hizmetlerin maliyetlerinin belirlenmesinde hangi yöntem kullanılmalıdır?",
    "opts": [
      "Gerçek parti maliyeti (özel tanımlama) yöntemi",
      "İlk Giren İlk Çıkar (FIFO) yöntemi",
      "Dönem Sonu Ağırlıklı Ortalama Maliyet yöntemi",
      "Son Giren İlk Çıkar (LIFO) yöntemi",
      "Standart perakende satış fiyatı yöntemi"
    ],
    "ans": 0,
    "exp": "TMS 2 m.23 gereğince birbirleriyle ikame edilemeyen stok kalemleri ile özel projeler için üretilen ve ayrılan mal/hizmetlerin maliyetleri, her bir varlığın kendi özel maliyetinin dikkate alındığı 'gerçek parti maliyeti (özel tanımlama)' yöntemiyle belirlenir.",
    "wrongExps": [
      null,
      "FIFO birbirinin yerine ikame edilebilen çok sayıda benzer stok kalemi için kullanılır.",
      "Ağırlıklı ortalama maliyet homojen ve ikame edilebilir stoklar için uygulanır.",
      "LIFO yöntemi TMS 2 kapsamında hiçbir stok türü için kullanılamaz.",
      "Perakende yöntemi genellikle çok sayıda hızlı değişen ve benzer kâr marjlı ticari mallar için kullanılır."
    ],
    "tip": "İkame edilemeyen benzersiz projeler / lüks villa / özel bağımsız bölümler = Gerçek Parti Maliyeti (TMS 2 m.23).",
    "lawRef": "TMS 2 m.23",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "KGK TMS 2 Stoklar"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch3_gercek_parti",
    "groupId": "k15_ch3_gercek_parti",
    "pastPattern": true,
    "origin": "1015_b1"
  },
  {
    "id": "a1_54",
    "course_id": "1015",
    "ch": 3,
    "subtopic": "Stok Maliyet Yöntemleri (FIFO, AOM, LIFO)",
    "diff": "orta",
    "type": "mevzuat",
    "q": "TMS 2 Stoklar m.25 uyarınca, bir işletmenin stok maliyet hesaplama formüllerini farklı stok gruplarında kullanmasına ilişkin kural aşağıdakilerden hangisidir?",
    "opts": [
      "İşletme aynı nitelikteki stok kalemleri için farklı şantiyelerde bulunduğu gerekçesiyle farklı maliyet formülleri kullanabilir.",
      "İşletme benzer nitelik ve kullanıma sahip tüm stoklar için aynı maliyet formülünü kullanmalı; farklı nitelik veya kullanıma sahip stoklar için farklı formüller kullanabilir.",
      "İşletme tüm stok gruplarında istisnasız olarak yalnızca tek bir maliyet formülü kullanmak zorundadır.",
      "İşletme kârını dengelemek amacıyla her raporlama döneminde FIFO ve AOM arasında serbestçe geçiş yapabilir.",
      "İşletme yalnızca farklı coğrafi bölgelerdeki stoklar için LIFO yöntemini istisnai olarak seçebilir."
    ],
    "ans": 1,
    "exp": "TMS 2 m.25 uyarınca benzer nitelik ve kullanıma sahip tüm stoklar için aynı maliyet formülü kullanılmalıdır; ancak farklı nitelik veya kullanıma sahip stoklar için farklı maliyet formülleri kullanılması haklı görülebilir. Yalnızca coğrafi konum veya vergi kurallarının farklı olması tek başına farklı formül gerekçesi değildir.",
    "wrongExps": [
      "TMS 2 m.26'ya göre stokların farklı coğrafi bölgelerde veya şantiyelerde bulunması tek başına farklı formül kullanımını haklı kılmaz.",
      null,
      "Farklı nitelik veya kullanıma sahip stok grupları (örneğin bir faaliyet bölümünde farklı amaçla kullanılan stoklar) için farklı formül seçilebilir.",
      "Muhasebe politikası tutarlılığı gereği keyfi dönemlik değişiklik yapılamaz.",
      "LIFO yöntemi hiçbir coğrafi bölge veya istisna için TMS 2'de kullanılamaz."
    ],
    "tip": "Benzer nitelik ve kullanım → Aynı formül; Farklı nitelik/kullanım → Farklı formül OK; Sadece coğrafi konum farkı → Yeterli gerekçe DEĞİL!",
    "lawRef": "TMS 2 m.25–26",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "KGK TMS 2 Stoklar"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch3_tms2_tutarlilik",
    "groupId": "k15_ch3_tms2_tutarlilik",
    "pastPattern": false,
    "origin": "1015_b1"
  },
  {
    "id": "a1_55",
    "course_id": "1015",
    "ch": 3,
    "subtopic": "Stok Maliyet Yöntemleri (FIFO, AOM, LIFO)",
    "diff": "zor",
    "type": "oncul",
    "q": "213 sayılı Vergi Usul Kanunu m.274 ve TMS 2 Stoklar standardının stok değerleme yaklaşımı karşılaştırıldığında aşağıdaki ifadelerden hangileri doğrudur?\nI. VUK m.274'te emtia kural olarak maliyet bedeliyle değerlenir; maliyet bedeline nazaran değerleme günündeki satış bedelleri %10 ve daha fazla düşüklük gösterirse emsal bedel ölçüsü uygulanabilir.\nII. TMS 2'de stoklar her raporlama döneminde maliyet değeri ile net gerçekleşebilir değerden (NGD) düşük olanıyla değerlenir.\nIII. Hem VUK hem TMS 2'de LIFO yöntemi dönem sonu stok değerlemesinde serbestçe uygulanabilir.",
    "opts": [
      "Yalnız I",
      "Yalnız II",
      "II ve III",
      "I ve II",
      "I, II ve III"
    ],
    "ans": 3,
    "exp": "VUK m.274 emtiayı maliyet bedeliyle değerler ve satış bedelinde %10 veya daha fazla düşüklük halinde emsal bedel olanağı tanır; TMS 2 ise maliyet ve NGD'den düşük olanını esas alır. III numaralı öncül yanlıştır çünkü LIFO her ikisinde de yasaktır.",
    "wrongExps": [
      "II numaralı öncül de TMS 2 m.9'un temel değerleme kuralıdır.",
      "I numaralı öncül de VUK m.274'teki %10 düşüklük kuralını doğru ifade etmektedir.",
      "III numaralı öncül yanlıştır; LIFO hem VUK'ta hem TMS 2'de yasaktır.",
      null,
      "III numaralı öncül yanlış olduğundan üç öncülün tamamı doğru değildir."
    ],
    "tip": "VUK m.274: Maliyet bedeli (satış bedeli %10+ düşükse emsal bedel); TMS 2: min(Maliyet, NGD). İkisinde de LIFO YASAK!",
    "lawRef": "VUK m.274, TMS 2 m.9, m.25",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "213 sayılı VUK",
      "KGK TMS 2 Stoklar"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch3_vuk_tms2_karsilastirma",
    "groupId": "k15_ch3_vuk_tms2_karsilastirma",
    "pastPattern": true,
    "origin": "1015_b1"
  },
  {
    "id": "a1_56",
    "course_id": "1015",
    "ch": 3,
    "subtopic": "Maliyet Bedeli Kapsamı ve Değer Düşüklüğü",
    "diff": "orta",
    "type": "hesaplama",
    "q": "Bir inşaat şirketinin satış amaçlı stoklarında kayıtlı bir malzemenin maliyeti 1.200.000 TL'dir. Dönem sonunda tahmini satış fiyatı 1.350.000 TL, tahmini tamamlanma maliyeti 140.000 TL ve tahmini satış giderleri 90.000 TL olarak belirlenmiştir. TMS 2 uyarınca bu stoğun dönem sonu bilanço değeri ve ayrılacak değer düşüklüğü karşılığı sırasıyla kaç TL'dir?",
    "opts": [
      "1.200.000 TL ve 0 TL",
      "1.210.000 TL ve 0 TL",
      "1.120.000 TL ve 80.000 TL",
      "1.260.000 TL ve 60.000 TL",
      "1.060.000 TL ve 140.000 TL"
    ],
    "ans": 2,
    "exp": "Net Gerçekleşebilir Değer (NGD) = 1.350.000 − 140.000 − 90.000 = 1.120.000 TL'dir. Maliyet (1.200.000 TL) > NGD (1.120.000 TL) olduğundan stok 1.120.000 TL ile değerlenir ve aradaki 80.000 TL değer düşüklüğü karşılığı (gider) yazılır.",
    "wrongExps": [
      "NGD maliyetin altında kaldığı için stok 1.200.000 TL ile taşınamaz.",
      "1.210.000 TL yalnızca tamamlanma maliyeti düşülerek elde edilmiştir; tahmini satış giderleri de düşülmelidir.",
      null,
      "1.260.000 TL yalnızca satış giderleri düşülerek hesaplanmıştır; tamamlanma maliyeti ihmal edilmiştir.",
      "Çıkarma işleminde 60.000 TL fazla indirim yapılmıştır."
    ],
    "tip": "NGD = Tahmini Satış Fiyatı − Tahmini Tamamlanma Maliyeti − Tahmini Satış Giderleri. Bilanço Değeri = min(Maliyet, NGD).",
    "lawRef": "TMS 2 m.6, m.9",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "KGK TMS 2 Stoklar"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch3_ngd_hesap",
    "groupId": "k15_ch3_ngd_hesap",
    "pastPattern": true,
    "origin": "1015_b1"
  },
  {
    "id": "a1_57",
    "course_id": "1015",
    "ch": 3,
    "subtopic": "Maliyet Bedeli Kapsamı ve Değer Düşüklüğü",
    "diff": "zor",
    "type": "hesaplama",
    "q": "Maliyeti 800.000 TL olan bir konut stoğunun dönem sonundaki tahmini satış fiyatı 1.050.000 TL, tahmini tamamlanma maliyeti 100.000 TL ve tahmini satış gideri 70.000 TL'dir. TMS 2 Stoklar standardına göre bu stok dönem sonunda bilançoda hangi tutar üzerinden raporlanır ve gelir tablosuna ne kaydedilir?",
    "opts": [
      "880.000 TL üzerinden raporlanır ve 80.000 TL değer artış kârı yazılır.",
      "950.000 TL üzerinden raporlanır ve 150.000 TL değer artış kârı yazılır.",
      "880.000 TL üzerinden raporlanır ve 80.000 TL özkaynaklara kaydedilir.",
      "720.000 TL üzerinden raporlanır ve 80.000 TL değer düşüklüğü gideri yazılır.",
      "800.000 TL üzerinden raporlanır ve gelir tablosuna herhangi bir değer artışı kaydedilmez."
    ],
    "ans": 4,
    "exp": "NGD = 1.050.000 − 100.000 − 70.000 = 880.000 TL'dir. TMS 2 m.9 uyarınca stoklar maliyet (800.000 TL) ile NGD'den (880.000 TL) DÜŞÜK olanıyla değerlenir; dolayısıyla bilanço değeri 800.000 TL olarak kalır ve değer artışı kâr yazılmaz.",
    "wrongExps": [
      "NGD maliyetin üzerinde olduğunda stok NGD'ye yükseltilmez ve gerçekleşmemiş kâr yazılmaz.",
      "Hem satış gideri ihmal edilmiş hem de maliyetin üzerine çıkarılarak TMS 2 m.9 ihlal edilmiştir.",
      "TMS 2 stoklar için yeniden değerleme veya özkaynakta değer artışı kaydına izin vermez.",
      "NGD (880.000 TL) maliyetten (800.000 TL) yüksek olduğundan değer düşüklüğü söz konusu değildir.",
      null
    ],
    "tip": "KLASİK TUZAK: NGD > Maliyet ise stok MALİYETLE kalır, asla yukarı değerleme yapılmaz!",
    "lawRef": "TMS 2 m.9",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "KGK TMS 2 Stoklar"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch3_ngd_maliyet_tuzak",
    "groupId": "k15_ch3_ngd_maliyet_tuzak",
    "pastPattern": true,
    "origin": "1015_b1"
  },
  {
    "id": "a1_58",
    "course_id": "1015",
    "ch": 3,
    "subtopic": "Maliyet Bedeli Kapsamı ve Değer Düşüklüğü",
    "diff": "zor",
    "type": "vaka",
    "q": "Maliyeti 500.000 TL olan bir inşaat malzemesi stoğu için önceki yıl NGD'si 420.000 TL'ye düştüğünden 80.000 TL değer düşüklüğü karşılığı ayrılmıştır. İzleyen yılda piyasa koşullarının iyileşmesiyle aynı stoğun NGD'si 530.000 TL'ye yükselmiştir. TMS 2 m.33 uyarınca dönem sonunda yapılacak işlem aşağıdakilerden hangisidir?",
    "opts": [
      "Stok 530.000 TL'ye çıkarılır ve 110.000 TL dönem geliri kaydedilir.",
      "Daha önce ayrılan değer düşüklüğü karşılığı iptal edilemez, stok 420.000 TL olarak kalır.",
      "Stok 530.000 TL'ye çıkarılır; 80.000 TL kâr/zarara, 30.000 TL özkaynaklara kaydedilir.",
      "En fazla önceki indirim tutarı olan 80.000 TL iptal edilerek stok orijinal maliyeti olan 500.000 TL'ye getirilir.",
      "Yalnızca 30.000 TL iptal edilir ve stok 450.000 TL üzerinden değerlenir."
    ],
    "ans": 3,
    "exp": "TMS 2 m.33 uyarınca değer düşüklüğüne yol açan koşullar ortadan kalktığında ayrılan karşılık iptal edilir; ancak iptal tutarı başlangıçtaki indirim tutarını (80.000 TL) aşamaz ve yeni defter değeri orijinal maliyeti (500.000 TL) geçemez.",
    "wrongExps": [
      "Stokların defter değeri hiçbir zaman orijinal maliyetin (500.000 TL) üzerine çıkarılamaz.",
      "TMS 2 m.33 koşullar iyileştiğinde daha önce ayrılan stok değer düşüklüğünün iptal edilmesini zorunlu kılar.",
      "30.000 TL'lik maliyet üstü kısım özkaynaklara da yazılamaz.",
      null,
      "İptal tutarı NGD artışı ile sınırlı olup 80.000 TL'nin tamamı iptal edilerek maliyet bedeline dönülür."
    ],
    "tip": "Stok değer düşüklüğü iptalinde TAVAN = Orijinal Maliyet (en fazla daha önce düşülen tutar kadar iptal!).",
    "lawRef": "TMS 2 m.33",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "KGK TMS 2 Stoklar"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch3_ngd_iptal",
    "groupId": "k15_ch3_ngd_iptal",
    "pastPattern": true,
    "origin": "1015_b1"
  },
  {
    "id": "a1_59",
    "course_id": "1015",
    "ch": 3,
    "subtopic": "Maliyet Bedeli Kapsamı ve Değer Düşüklüğü",
    "diff": "zor",
    "type": "hesaplama",
    "q": "Bir inşaat firması ithal bir iş makinesi için şu harcamaları yapmıştır: Liste alış fiyatı 1.000.000 TL, satıcının yaptığı ticari iskonto 50.000 TL, nakliye ve sigorta 40.000 TL, gümrük vergisi 60.000 TL, indirilebilir KDV 190.000 TL, şantiyede kurulum/montaj 30.000 TL, makine operatörünün eğitim gideri 25.000 TL. TMS 16 ve VUK m.262 uyarınca makinenin aktifleştirilecek maliyet bedeli kaç TL'dir?",
    "opts": [
      "1.080.000 TL",
      "1.105.000 TL",
      "1.130.000 TL",
      "1.270.000 TL",
      "1.050.000 TL"
    ],
    "ans": 0,
    "exp": "Maliyet bedeli = Alış fiyatı (1.000.000) − Ticari iskonto (50.000) + Nakliye/sigorta (40.000) + Gümrük vergisi (60.000) + Montaj (30.000) = 1.080.000 TL'dir. İndirilebilir KDV (191) ve personel eğitim gideri (dönem gideri) maliyete dahil edilmez.",
    "wrongExps": [
      null,
      "1.105.000 TL, maliyete dahil edilmemesi gereken 25.000 TL personel eğitim giderinin eklenmesiyle bulunmuştur.",
      "1.130.000 TL, 50.000 TL'lik ticari iskontonun maliyetten düşülmemesi sonucu elde edilmiştir.",
      "1.270.000 TL, indirim konusu yapılabilen 190.000 TL KDV'nin maliyete eklenmesiyle yapılan hatalı hesaptır.",
      "1.050.000 TL, 30.000 TL'lik kurulum/montaj giderinin maliyete dahil edilmemesiyle bulunmuştur."
    ],
    "tip": "Maliyete DAHİL: Net alış + nakliye + sigorta + gümrük + montaj. HARİÇ: İndirilebilir KDV, personel eğitimi, açılış/reklam, anormal fire.",
    "lawRef": "TMS 16 m.16–19, VUK m.262",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "KGK TMS 16",
      "213 sayılı VUK"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch3_maliyet_bedeli_hesap",
    "groupId": "k15_ch3_maliyet_bedeli_hesap",
    "pastPattern": true,
    "origin": "1015_b1"
  },
  {
    "id": "a1_60",
    "course_id": "1015",
    "ch": 3,
    "subtopic": "Maliyet Bedeli Kapsamı ve Değer Düşüklüğü",
    "diff": "orta",
    "type": "olumsuz",
    "q": "TMS 2 Stoklar m.16 uyarınca aşağıdakilerden hangisi stokların maliyetine dahil EDİLMEZ ve oluştuğu dönemde doğrudan gider olarak muhasebeleştirilir?",
    "opts": [
      "Satın alınan inşaat malzemelerinin şantiyeye getirilmesi için ödenen nakliye giderleri",
      "Üretim aşamaları arasında zorunlu olmayan mamul depolama giderleri ve anormal fireler",
      "İthal edilen malzemeler için ödenen ve vergi dairesinden iade alınamayan gümrük vergileri",
      "Satın alma sırasında yapılan yükleme, boşaltma ve nakliye sigortası giderleri",
      "Dönüştürme maliyetleri kapsamında yer alan direkt işçilik ve normal kapasiteye göre dağıtılan sabit genel üretim giderleri"
    ],
    "ans": 1,
    "exp": "TMS 2 m.16 uyarınca normalin üzerindeki (anormal) fire ve kayıplar, bir sonraki üretim aşaması için zorunlu olanlar dışındaki depolama giderleri, genel yönetim giderleri ve satış giderleri stok maliyetine dahil edilmez; doğrudan dönem gideri yazılır.",
    "wrongExps": [
      "Satın alma nakliye giderleri TMS 2 m.11 uyarınca stokların satın alma maliyetine dahildir.",
      null,
      "Vergi dairesinden iade alınamayan gümrük ve benzeri vergiler stok maliyetine eklenir.",
      "Yükleme, boşaltma ve nakliye sigortası doğrudan elde etmeye ilişkin giderler olup maliyete dahildir.",
      "Direkt işçilik ve normal kapasiteye göre dağıtılan sabit GÜG, TMS 2 m.12–13 uyarınca dönüştürme maliyetine dahildir."
    ],
    "tip": "TMS 2 m.16 Dört Yasaklı Maliyet: (1) Anormal fire, (2) Zorunlu olmayan depolama, (3) Genel yönetim gideri, (4) Satış gideri.",
    "lawRef": "TMS 2 m.16",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "KGK TMS 2 Stoklar"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch3_tms2_haric_giderler",
    "groupId": "k15_ch3_tms2_haric_giderler",
    "pastPattern": true,
    "origin": "1015_b1"
  },
  {
    "id": "a1_61",
    "course_id": "1015",
    "ch": 3,
    "subtopic": "Maliyet Bedeli Kapsamı ve Değer Düşüklüğü",
    "diff": "zor",
    "type": "mevzuat",
    "q": "213 sayılı Vergi Usul Kanunu m.270 uyarınca, gayrimenkullerin satın alınması sırasında ödenen noter, mahkeme, kıymet takdiri, komisyon ve emlak/tapu harçlarının muhasebeleştirilmesi konusunda mükellefe tanınan yetki aşağıdakilerden hangisidir?",
    "opts": [
      "Bu giderlerin tamamı mutlaka kanunen kabul edilmeyen gider (KKEG) olarak kaydedilmelidir.",
      "Bu giderlerin tamamı zorunlu olarak doğrudan dönem gideri yazılır, maliyete eklenemez.",
      "Bu giderlerin yarısı maliyete eklenir, kalan yarısı ise 5 yılda eşit tutarlarla itfa edilir.",
      "Bu giderlerin tamamı zorunlu olarak gayrimenkulün maliyet bedeline eklenir, gider yazılamaz.",
      "Mükellef bu giderleri gayrimenkulün maliyet bedeline eklemekte veya doğrudan genel giderler arasına yazmakta serbesttir."
    ],
    "ans": 4,
    "exp": "VUK m.270/2 uyarınca gayrimenkul alımında ödenen noter, mahkeme, kıymet takdiri, komisyon ve emlak alım/tapu harçları gibi giderleri maliyet bedeline ithal etmekte veya genel giderler arasında göstermekte mükellefler serbesttir.",
    "wrongExps": [
      "İşletme faaliyetine ilişkin gayrimenkul alım harçları KKEG değil, indirilebilir gider veya maliyet unsurudur.",
      "Mükellef isterse bu harcamaları doğrudan gider yazmak yerine gayrimenkulün maliyet bedeline ekleyebilir.",
      "VUK m.270'te yarı yarıya bölme veya 5 yıllık itfa kuralı bulunmamaktadır.",
      "Zorunlu maliyetleştirme yalnızca binayı yıkıp arsayı tesviye gibi m.270/1 giderleri içindir; tapu harcı ve komisyonda seçimlik hak vardır.",
      null
    ],
    "tip": "VUK m.270 seçimlik hak: Gayrimenkul alımında tapu harcı, noter, komisyon → İster MALİYETE ekle, ister GİDER yaz!",
    "lawRef": "213 sayılı VUK m.270",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "213 sayılı VUK"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch3_vuk270_secimlik",
    "groupId": "k15_ch3_vuk270_secimlik",
    "pastPattern": true,
    "origin": "1015_b1"
  },
  {
    "id": "a1_62",
    "course_id": "1015",
    "ch": 3,
    "subtopic": "Maliyet Bedeli Kapsamı ve Değer Düşüklüğü",
    "diff": "orta",
    "type": "vaka",
    "q": "Dönem sonunda depoda bulunan inşaat malzemelerinde 75.000 TL tutarında değer düşüklüğü tespit edilmiş ve karşılık ayrılmasına karar verilmiştir. Tekdüzen Hesap Planı'na göre yapılacak doğru yevmiye kaydı aşağıdakilerden hangisidir?",
    "opts": [
      "Borç: 158 Stok Değer Düşüklüğü Karşılığı 75.000 / Alacak: 654 Karşılık Giderleri 75.000",
      "Borç: 157 Diğer Stoklar 75.000 / Alacak: 150 İlk Madde ve Malzeme 75.000",
      "Borç: 654 Karşılık Giderleri 75.000 / Alacak: 158 Stok Değer Düşüklüğü Karşılığı 75.000",
      "Borç: 770 Genel Yönetim Giderleri 75.000 / Alacak: 150 İlk Madde ve Malzeme 75.000",
      "Borç: 689 Diğer Olağandışı Giderler 75.000 / Alacak: 257 Birikmiş Amortismanlar 75.000"
    ],
    "ans": 2,
    "exp": "Stok değer düşüklüğü karşılığı ayrıldığında gider hesabı olan 654 Karşılık Giderleri borçlandırılır, aktifi düzenleyici (eksi karakterli) 158 Stok Değer Düşüklüğü Karşılığı (-) hesabı alacaklandırılır.",
    "wrongExps": [
      "Borç ve alacak tarafları ters yazılmıştır; karşılık ayrılırken 654 borç, 158 alacak çalışır.",
      "157 hesabı bozulan malın sınıflandırılmasında kullanılır ancak değer düşüklüğü karşılığı kaydı 654/158 ile yapılır.",
      null,
      "Stok değer düşüklüğü doğrudan 150 hesaptan düşülmez, düzenleyici 158 hesabında izlenir.",
      "257 Birikmiş Amortismanlar maddi duran varlıklar içindir, stoklar için kullanılmaz."
    ],
    "tip": "Karşılık ayırma: 654 (Borç) / 158 (Alacak). Karşılık iptali: 158 (Borç) / 644 Konusu Kalmayan Karşılıklar (Alacak).",
    "lawRef": "MSUGT (158, 654 Hesapları)",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "1 Sıra No.lu MSUGT"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch3_158_yevmiye",
    "groupId": "k15_ch3_158_yevmiye",
    "pastPattern": true,
    "origin": "1015_b1"
  },
  {
    "id": "a1_63",
    "course_id": "1015",
    "ch": 3,
    "subtopic": "Maliyet Bedeli Kapsamı ve Değer Düşüklüğü",
    "diff": "zor",
    "type": "mevzuat",
    "q": "213 sayılı Vergi Usul Kanunu m.278 uyarınca, yangın, deprem ve su basması gibi afetler yüzünden yahut bozulmak, çürümek, kırılmak ve paslanmak gibi haller neticesinde iktisadi kıymetlerinde önemli bir azalış vaki olan emtia hangi değerleme ölçüsü ile değerlenir?",
    "opts": [
      "İtibari değer ile",
      "Tasarruf değeri ile",
      "Borsa rayici ile",
      "Mukayyet değer ile",
      "Emsal bedeli ile"
    ],
    "ans": 4,
    "exp": "VUK m.278 uyarınca afetler veya bozulma, çürüme, kırılma gibi nedenlerle iktisadi kıymetinde önemli azalış oluşan emtia (kıymeti düşen mallar) Takdir Komisyonu marifetiyle tespit edilen 'emsal bedeli' ile değerlenir.",
    "wrongExps": [
      "İtibari değer kasa mevcudu ve çıkarılan tahvil/hisse senetlerinin üzerinde yazılı değerdir.",
      "Tasarruf değeri senetli alacak ve borçların reeskontunda kullanılan peşin değerdir.",
      "Borsa rayici menkul kıymetler ve yabancı paralar için borsada oluşan değerdir.",
      "Mukayyet değer hesaplarda kayıtlı defter değeridir, kıymeti düşen mallarda kullanılmaz.",
      null
    ],
    "tip": "VUK m.278 Kıymeti Düşen Mallar (sel, yangın, bozulma) = Emsal Bedeli (Takdir Komisyonu tespitiyle).",
    "lawRef": "213 sayılı VUK m.278, m.267",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "213 sayılı VUK"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch3_vuk278_emsal",
    "groupId": "k15_ch3_vuk278_emsal",
    "pastPattern": true,
    "origin": "1015_b1"
  },
  {
    "id": "a1_64",
    "course_id": "1015",
    "ch": 3,
    "subtopic": "Amortisman Yöntemleri ve Kıst Amortisman",
    "diff": "orta",
    "type": "hesaplama",
    "q": "Maliyet bedeli 1.200.000 TL, tahminî kalıntı (hurda) değeri 200.000 TL ve faydalı ömrü 5 yıl olan bir kule vincin doğrusal (normal) amortisman yöntemine göre yıllık amortisman tutarı TMS 16 ve VUK hükümlerine göre sırasıyla kaç TL'dir?",
    "opts": [
      "240.000 TL ve 240.000 TL",
      "200.000 TL ve 200.000 TL",
      "240.000 TL ve 200.000 TL",
      "200.000 TL ve 240.000 TL",
      "280.000 TL ve 240.000 TL"
    ],
    "ans": 3,
    "exp": "TMS 16'ya göre amortismana tabi tutar = Maliyet − Kalıntı Değer = 1.200.000 − 200.000 = 1.000.000 TL; yıllık amortisman = 1.000.000 / 5 = 200.000 TL. VUK m.315'te kalıntı değer düşülmez; yıllık amortisman = 1.200.000 / 5 = 240.000 TL'dir.",
    "wrongExps": [
      "TMS 16'da kalıntı değer düşülmeden 240.000 TL hesaplanması hatalıdır.",
      "VUK uygulamasında kalıntı değer düşülmez; maliyetin tamamı amortismana tabi tutulur.",
      "TMS 16 ve VUK sonuçlarının sırası ters verilmiştir.",
      null,
      "Kalıntı değer maliyete eklenmez, TMS 16'da maliyetten çıkarılır."
    ],
    "tip": "TMS 16 = (Maliyet − Kalıntı Değer) / Ömür; VUK = Maliyet / Ömür (VUK'ta hurda/kalıntı değer düşülmez!).",
    "lawRef": "TMS 16 m.53, VUK m.315",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "KGK TMS 16",
      "213 sayılı VUK"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch3_dogrusal_tms16_vuk",
    "groupId": "k15_ch3_dogrusal_tms16_vuk",
    "pastPattern": true,
    "origin": "1015_b1"
  },
  {
    "id": "a1_65",
    "course_id": "1015",
    "ch": 3,
    "subtopic": "Amortisman Yöntemleri ve Kıst Amortisman",
    "diff": "zor",
    "type": "hesaplama",
    "q": "Maliyeti 1.000.000 TL ve faydalı ömrü 5 yıl olan bir ekskavatör için VUK Mük. m.315 uyarınca Azalan Bakiyeler Usulü seçilmiştir. Bu ekskavatörün 2. yıl ve 5. (son) yıl amortisman tutarları sırasıyla kaç TL'dir?",
    "opts": [
      "400.000 TL ve 129.600 TL",
      "200.000 TL ve 200.000 TL",
      "240.000 TL ve 51.840 TL",
      "300.000 TL ve 129.600 TL",
      "240.000 TL ve 129.600 TL"
    ],
    "ans": 4,
    "exp": "Normal oran = %20, azalan bakiyeler oranı = 2 × %20 = %40. 1. yıl: 1.000.000 × %40 = 400.000 (kalan 600.000); 2. yıl: 600.000 × %40 = 240.000 (kalan 360.000); 3. yıl: 360.000 × %40 = 144.000 (kalan 216.000); 4. yıl: 216.000 × %40 = 86.400 (kalan 129.600); 5. (son) yıl: kalanın tamamı = 129.600 TL'dir.",
    "wrongExps": [
      "400.000 TL 2. yıl değil 1. yıl amortisman tutarıdır.",
      "200.000 TL azalan bakiyeler değil normal (doğrusal) amortisman sonucudur.",
      "51.840 TL (129.600 × %40) son yılda da %40 uygulanarak yapılan hatadır; son yılda kalanın TAMAMI ayrılır.",
      "2. yıl amortismanı 600.000 × %40 = 240.000 TL'dir, 300.000 TL değildir.",
      null
    ],
    "tip": "Azalan bakiyeler (5 yıl, %40): Y1=400B, Y2=240B, Y3=144B, Y4=86,4B, Y5(son yıl)=Kalanın tamamı 129,6B!",
    "lawRef": "213 sayılı VUK Mük. m.315",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "213 sayılı VUK"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch3_azalan_bakiyeler_hesap",
    "groupId": "k15_ch3_azalan_bakiyeler_hesap",
    "pastPattern": true,
    "origin": "1015_b1"
  },
  {
    "id": "a1_66",
    "course_id": "1015",
    "ch": 3,
    "subtopic": "Amortisman Yöntemleri ve Kıst Amortisman",
    "diff": "zor",
    "type": "hesaplama",
    "q": "Maliyeti 900.000 TL ve faydalı ömrü 3 yıl olan bir şantiye yazılım/donanım sistemi için VUK Mük. m.315 uyarınca Azalan Bakiyeler Usulü uygulanmaktadır. Bu varlığın 1. yıl ve 3. (son) yıl amortisman tutarları sırasıyla kaç TL'dir?",
    "opts": [
      "450.000 TL ve 225.000 TL",
      "600.000 TL ve 100.000 TL",
      "450.000 TL ve 112.500 TL",
      "300.000 TL ve 300.000 TL",
      "600.000 TL ve 200.000 TL"
    ],
    "ans": 0,
    "exp": "Normal oran = 1/3 (%33,33). İki katı %66,67 olmasına karşın VUK Mük. m.315 gereği azalan bakiyeler oranı %50'yi geçemez. 1. yıl: 900.000 × %50 = 450.000 TL (kalan 450.000); 2. yıl: 450.000 × %50 = 225.000 TL (kalan 225.000); 3. (son) yıl: kalanın tamamı = 225.000 TL'dir.",
    "wrongExps": [
      null,
      "%66,67 oranı uygulanarak 600.000 TL bulunmuştur; oysa yasal tavan %50'dir.",
      "Son yılda kalan 225.000 TL'nin yarısı (112.500 TL) değil tamamı amortisman olarak ayrılır.",
      "300.000 TL normal (doğrusal) amortisman sonucudur.",
      "%66,67 oranı kullanılarak hem tavan kuralı hem de son yıl kuralı ihlal edilmiştir."
    ],
    "tip": "ÜST SINIR TUZAĞI: Faydalı ömür 3 yıl (veya 2 yıl) olsa bile Azalan Bakiyeler oranı ASLA %50'yi geçemez!",
    "lawRef": "213 sayılı VUK Mük. m.315",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "213 sayılı VUK"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch3_azalan_50_tavan",
    "groupId": "k15_ch3_azalan_50_tavan",
    "pastPattern": true,
    "origin": "1015_b1"
  },
  {
    "id": "a1_67",
    "course_id": "1015",
    "ch": 3,
    "subtopic": "Amortisman Yöntemleri ve Kıst Amortisman",
    "diff": "zor",
    "type": "hesaplama",
    "q": "Maliyeti 1.000.000 TL ve faydalı ömrü 5 yıl olan bir iş makinesi için 1. yılda Azalan Bakiyeler Usulü (%40) ile 400.000 TL amortisman ayrılmıştır. İşletme 2. yılda Normal Amortisman Usulüne geçmeye karar verirse, 2. yılda ayıracağı amortisman tutarı kaç TL olur?",
    "opts": [
      "200.000 TL",
      "150.000 TL",
      "240.000 TL",
      "120.000 TL",
      "Azalan bakiyelerden normal amortismana geçilemez."
    ],
    "ans": 1,
    "exp": "VUK Mük. m.320 uyarınca azalan bakiyelerden normal amortismana geçilebilir; geçiş halinde henüz yok edilmemiş net değer (1.000.000 − 400.000 = 600.000 TL) kalan amortisman süresine (4 yıl) eşit olarak bölünür: 600.000 / 4 = 150.000 TL.",
    "wrongExps": [
      "200.000 TL başlangıç maliyeti (1.000.000 / 5) üzerinden hesaplanmıştır; kalan net değer kalan ömre bölünmelidir.",
      null,
      "240.000 TL azalan bakiyeler usulüne devam edilmesi halindeki 2. yıl amortismanıdır.",
      "600.000 TL kalan 4 yıla değil hatalı olarak 5 yıla bölünmüştür.",
      "Normalden azalan bakiyelere geçilemez; ancak azalan bakiyelerden normal amortismana geçiş serbesttir."
    ],
    "tip": "Azalan → Normal geçiş formülü: Kalan Net Değer / Kalan Faydalı Ömür = 600.000 / 4 = 150.000 TL!",
    "lawRef": "213 sayılı VUK Mük. m.320",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "213 sayılı VUK"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch3_azalandan_normale_gecis",
    "groupId": "k15_ch3_azalandan_normale_gecis",
    "pastPattern": true,
    "origin": "1015_b1"
  },
  {
    "id": "a1_68",
    "course_id": "1015",
    "ch": 3,
    "subtopic": "Amortisman Yöntemleri ve Kıst Amortisman",
    "diff": "kolay",
    "type": "mevzuat",
    "q": "213 sayılı Vergi Usul Kanunu Mük. m.320 uyarınca amortisman usulünün değiştirilmesine ilişkin yasal kural aşağıdakilerden hangisidir?",
    "opts": [
      "Normal amortisman usulünden azalan bakiyeler usulüne her yıl serbestçe geçilebilir.",
      "Her iki yöntem arasında hiçbir şekilde geçiş yapılamaz.",
      "Normal amortisman usulünden azalan bakiyelere geçilemez; ancak azalan bakiyeler usulünden normal amortisman usulüne geçilebilir.",
      "Yalnızca Hazine ve Maliye Bakanlığının özel izniyle normal amortismandan azalan bakiyelere geçilebilir.",
      "Azalan bakiyeler usulünden normal amortismana yalnızca faydalı ömrün son yılında geçilebilir."
    ],
    "ans": 2,
    "exp": "VUK Mük. m.320 uyarınca bir iktisadi kıymet için normal amortisman usulüne göre amortisman ayrılmaya başlandıktan sonra bu usulden dönülüp azalan bakiyelere geçilemez; buna karşılık azalan bakiyeler usulünden normal amortismana dönülebilir.",
    "wrongExps": [
      "Normal amortisman usulünden azalan bakiyeler usulüne geçilmesi kanunen yasaktır.",
      "Tek yönlü geçiş (azalan bakiyeler → normal) kanunen serbesttir.",
      null,
      "Kanun normal amortismandan azalan bakiyelere geçiş için bakanlık izni yolu öngörmemiştir.",
      "Azalan bakiyelerden normal amortismana izleyen herhangi bir yılda geçilebilir, son yıl şartı yoktur."
    ],
    "tip": "Tek yönlü sokak: Azalan Bakiyeler → Normal (SERBEST) | Normal → Azalan Bakiyeler (YASAK!).",
    "lawRef": "213 sayılı VUK Mük. m.320",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "213 sayılı VUK"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch3_usul_degisikligi",
    "groupId": "k15_ch3_usul_degisikligi",
    "pastPattern": true,
    "origin": "1015_b1"
  },
  {
    "id": "a1_69",
    "course_id": "1015",
    "ch": 3,
    "subtopic": "Amortisman Yöntemleri ve Kıst Amortisman",
    "diff": "kolay",
    "type": "mevzuat",
    "q": "213 sayılı Vergi Usul Kanunu m.320 uyarınca 'kıst amortisman' uygulaması aşağıdakilerden hangisi için geçerlidir?",
    "opts": [
      "İşletmenin aktifine kayıtlı tüm binalar ve iş makineleri için",
      "Yalnızca yılın son üç ayında satın alınan tüm maddi duran varlıklar için",
      "Yalnızca ticari kamyon, tır ve beton mikseri gibi ağır yük araçları için",
      "Yalnızca kiralama veya taksi işletmeciliği faaliyetinde kullanılan binek otomobiller için",
      "Faaliyetleri binek otomobil kiralama veya işletme olmayan işletmelere ait binek otomobiller için"
    ],
    "ans": 4,
    "exp": "VUK m.320 uyarınca kıst amortisman, faaliyetleri kısmen veya tamamen binek otomobillerinin kiralanması veya çeşitli şekillerde işletilmesi olanların bu amaçla kullandıkları hariç olmak üzere, işletmelere ait binek otomobiller için uygulanır.",
    "wrongExps": [
      "Bina ve iş makineleri kıst amortismana tabi değildir; yılın sonunda alınsalar bile tam yıllık amortisman ayrılır.",
      "Yılın son üç ayında alınma genel bir kıst amortisman şartı değildir; kural sadece binek otomobillere özgüdür.",
      "Kamyon, tır ve beton mikseri binek otomobil olmadığından tam yıllık amortismana tabidir.",
      "Araç kiralama ve taksi işletmelerinin bu amaçla kullandığı binek otomobiller kıst amortisman kapsamı dışındadır.",
      null
    ],
    "tip": "VUK Kıst Amortisman = SADECE binek otomobiller (rent-a-car / taksi / sürücü kursu araçları HARİÇ!).",
    "lawRef": "213 sayılı VUK m.320",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "213 sayılı VUK"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch3_kist_kapsam",
    "groupId": "k15_ch3_kist_kapsam",
    "pastPattern": true,
    "origin": "1015_b1"
  },
  {
    "id": "a1_70",
    "course_id": "1015",
    "ch": 3,
    "subtopic": "Amortisman Yöntemleri ve Kıst Amortisman",
    "diff": "zor",
    "type": "hesaplama",
    "q": "Bir inşaat taahhüt şirketi 22 Ekim 2025 tarihinde şantiye kontrollerinde kullanılmak üzere 1.200.000 TL amortismana esas bedelli bir binek otomobil satın almıştır (faydalı ömür 5 yıl, normal amortisman %20). VUK m.320 uyarınca bu otomobil için 1. yıl (2025) ve 5. yıl (2029) ayrılacak amortisman tutarları sırasıyla kaç TL'dir?",
    "opts": [
      "40.000 TL ve 440.000 TL",
      "60.000 TL ve 240.000 TL",
      "240.000 TL ve 240.000 TL",
      "60.000 TL ve 420.000 TL",
      "80.000 TL ve 400.000 TL"
    ],
    "ans": 3,
    "exp": "Yıllık tam amortisman = 1.200.000 × %20 = 240.000 TL (aylık 20.000 TL). İktisap edilen Ekim ayı tam sayılır: Ekim, Kasım, Aralık = 3 ay. 1. yıl = 240.000 × (3/12) = 60.000 TL. İlk yıl ayrılmayan 180.000 TL son yıla eklenir: 5. yıl = 240.000 + 180.000 = 420.000 TL'dir.",
    "wrongExps": [
      "40.000 TL Ekim ayı hariç tutularak (2 ay) hesaplanmıştır; oysa iktisap edilen ay kesri TAM ay sayılır.",
      "İlk yıl ayrılmayan 180.000 TL yanmaz, son yıl amortismanına eklenir.",
      "Binek otomobilde ilk yıl tam amortisman (240.000 TL) ayrılamaz, kıst uygulanır.",
      null,
      "22 Ekim'den yıl sonuna 4 ay değil 3 ay vardır."
    ],
    "tip": "Kıst amortisman adımları: (1) İktisap ayı TAM sayılır (Ekim-Kasım-Aralık = 3 ay), (2) 1. yıl = Yıllık × 3/12, (3) Ayrılmayan 9/12 son yıla EKLENİR!",
    "lawRef": "213 sayılı VUK m.320",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "213 sayılı VUK"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch3_kist_hesap",
    "groupId": "k15_ch3_kist_hesap",
    "pastPattern": true,
    "origin": "1015_b1"
  },
  {
    "id": "a1_71",
    "course_id": "1015",
    "ch": 3,
    "subtopic": "Amortisman Yöntemleri ve Kıst Amortisman",
    "diff": "orta",
    "type": "vaka",
    "q": "Bir inşaat şirketi 28 Aralık 2025 tarihinde şantiyede hafriyat taşımak üzere 2.500.000 TL maliyetli bir damperli kamyon (faydalı ömür 5 yıl, normal amortisman) satın almıştır. Şirket 2025 yılı için bu kamyona VUK uyarınca ne kadar amortisman ayırabilir?",
    "opts": [
      "Aralık ayı tek ay sayıldığından 1/12 oranında 41.667 TL",
      "Yılın son 4 günü kaldığından günlük kıst hesapla 5.479 TL",
      "Sadece 2026 yılından itibaren amortisman ayırabilir, 2025'te 0 TL",
      "Yalnızca yarım yıl oranında 250.000 TL",
      "Kamyon binek otomobil olmadığından tam yıllık 500.000 TL"
    ],
    "ans": 4,
    "exp": "VUK m.320'deki kıst amortisman kuralı yalnızca binek otomobiller için geçerlidir. Damperli kamyon ticari araç olup binek otomobil sayılmadığından 28 Aralık'ta alınsa dahi 2025 yılında tam yıllık amortisman (2.500.000 × %20 = 500.000 TL) ayrılabilir.",
    "wrongExps": [
      "1/12 kıst hesabı kamyonlar için değil, yalnızca binek otomobiller için uygulanır.",
      "VUK'ta kamyonlar için zorunlu günlük kıst amortisman kuralı yoktur (günlük kıst m.320'de yalnızca isteğe bağlıdır).",
      "2025 yılında aktife giren kamyon için aynı yılda tam amortisman ayrılabilir.",
      "Yarım yıllık amortisman uygulaması VUK mevzuatında bulunmamaktadır.",
      null
    ],
    "tip": "31 Aralık'ta alınan kamyon/vinç/bina → VUK'ta TAM YILLIK amortisman! Kıst sadece binek otomobilde.",
    "lawRef": "213 sayılı VUK m.320",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "213 sayılı VUK"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch3_kist_istisna_kamyon",
    "groupId": "k15_ch3_kist_istisna_kamyon",
    "pastPattern": true,
    "origin": "1015_b1"
  },
  {
    "id": "a1_72",
    "course_id": "1015",
    "ch": 3,
    "subtopic": "Amortisman Yöntemleri ve Kıst Amortisman",
    "diff": "orta",
    "type": "merci",
    "q": "213 sayılı Vergi Usul Kanunu m.317 uyarınca yangın, deprem, su basması gibi afetler, yeni icatlar nedeniyle teknik değer kaybı veya cebri çalışma hallerinde uygulanacak 'fevkalade ekonomik ve teknik amortisman nispetlerini' mükellefin müracaatı üzerine belirlemeye yetkili merci hangisidir?",
    "opts": [
      "Hazine ve Maliye Bakanlığı",
      "Sermaye Piyasası Kurulu",
      "Kamu Gözetimi, Muhasebe ve Denetim Standartları Kurumu",
      "Ticaret Bakanlığı",
      "İlgili ilin Ticaret ve Sanayi Odası"
    ],
    "ans": 0,
    "exp": "VUK m.317 uyarınca afetler, yeni icatlar nedeniyle teknik kıymet düşüklüğü veya cebri çalışma sebebiyle değer kaybeden iktisadi kıymetler için fevkalade amortisman oranları, mükellefin başvurusu üzerine ilgili bakanlıkların mütalaası alınarak Hazine ve Maliye Bakanlığınca belirlenir.",
    "wrongExps": [
      null,
      "SPK sermaye piyasası kurumlarını düzenler, VUK fevkalade amortisman oranı belirlemez.",
      "KGK muhasebe ve finansal raporlama standartlarını yayımlar, vergisel fevkalade amortisman oranını belirlemez.",
      "Ticaret Bakanlığı vergi hukuku kapsamında amortisman nispeti belirleme mercii değildir.",
      "Ticaret ve Sanayi Odalarının fevkalade amortisman oranı belirleme yetkisi yoktur."
    ],
    "tip": "Fevkalade amortisman (VUK m.317): Afet / Yeni icat / Cebri çalışma → Başvuru mercii = Hazine ve Maliye Bakanlığı.",
    "lawRef": "213 sayılı VUK m.317",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "213 sayılı VUK"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch3_fevkalade_amortisman",
    "groupId": "k15_ch3_fevkalade_amortisman",
    "pastPattern": true,
    "origin": "1015_b1"
  },
  {
    "id": "a1_73",
    "course_id": "1015",
    "ch": 3,
    "subtopic": "Amortisman Yöntemleri ve Kıst Amortisman",
    "diff": "orta",
    "type": "vaka",
    "q": "7/A seçeneğini kullanan bir inşaat taahhüt şirketinde, yalnızca taahhüt şantiyesinde kullanılan beton pompası için dönem sonunda 180.000 TL amortisman hesaplanmıştır. Yapılacak doğru yevmiye kaydı aşağıdakilerden hangisidir?",
    "opts": [
      "Borç: 257 Birikmiş Amortismanlar 180.000 / Alacak: 740 Hizmet Üretim Maliyeti 180.000",
      "Borç: 740 Hizmet Üretim Maliyeti 180.000 / Alacak: 257 Birikmiş Amortismanlar 180.000",
      "Borç: 770 Genel Yönetim Giderleri 180.000 / Alacak: 253 Tesis, Makine ve Cihazlar 180.000",
      "Borç: 760 Pazarlama Satış Giderleri 180.000 / Alacak: 257 Birikmiş Amortismanlar 180.000",
      "Borç: 654 Karşılık Giderleri 180.000 / Alacak: 257 Birikmiş Amortismanlar 180.000"
    ],
    "ans": 1,
    "exp": "Taahhüt şantiyesinde kullanılan iş makinesinin amortismanı doğrudan hizmet üretim maliyetidir (740 borç); karşılığında aktifi düzenleyici 257 Birikmiş Amortismanlar (-) hesabı alacaklandırılır (endirekt yöntem).",
    "wrongExps": [
      "Borç ve alacak yönleri ters yazılmıştır; 257 hesabı amortisman ayrılırken alacaklandırılır.",
      null,
      "Hem şantiye makinesi 770 değil 740'a yazılmalı hem de 253 yerine 257 Birikmiş Amortismanlar kullanılmalıdır.",
      "Şantiye beton pompası pazarlama gideri (760) değil hizmet üretim maliyetidir (740).",
      "Amortisman gideri 654 Karşılık Giderleri hesabında izlenmez."
    ],
    "tip": "Amortisman kaydı (7/A): İlgili 7'li gider hesabı (şantiye taahhüt = 740, özel inşaat = 730, merkez = 770) BORÇ / 257 ALACAK.",
    "lawRef": "MSUGT (257, 740 Hesapları)",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "1 Sıra No.lu MSUGT"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch3_257_yevmiye",
    "groupId": "k15_ch3_257_yevmiye",
    "pastPattern": true,
    "origin": "1015_b1"
  },
  {
    "id": "a1_74",
    "course_id": "1015",
    "ch": 3,
    "subtopic": "Amortisman Yöntemleri ve Kıst Amortisman",
    "diff": "zor",
    "type": "hesaplama",
    "q": "Kayıtlı maliyet bedeli 2.000.000 TL ve 257 Birikmiş Amortismanlar hesabındaki birikmiş amortismanı 1.250.000 TL olan bir iş makinesi, KDV hariç 900.000 TL bedelle satılmıştır. Bu satış işleminden doğan kâr veya zarar tutarı aşağıdakilerden hangisidir?",
    "opts": [
      "1.100.000 TL zarar",
      "350.000 TL zarar",
      "150.000 TL kâr",
      "150.000 TL zarar",
      "350.000 TL kâr"
    ],
    "ans": 2,
    "exp": "Net Defter Değeri = Maliyet (2.000.000) − Birikmiş Amortisman (1.250.000) = 750.000 TL. Satış Sonucu = Satış Bedeli (900.000) − Net Defter Değeri (750.000) = +150.000 TL kâr (679 Diğer Olağandışı Gelir ve Kârlar).",
    "wrongExps": [
      "Birikmiş amortisman dikkate alınmadan doğrudan 900.000 − 2.000.000 işlemi yapılmıştır.",
      "Satış bedeli birikmiş amortismanla karşılaştırılarak (900.000 − 1.250.000) hatalı sonuç bulunmuştur.",
      null,
      "Satış bedeli (900.000 TL) net defter değerinden (750.000 TL) büyük olduğundan zarar değil kâr doğar.",
      "Satış kârı 350.000 TL değil 150.000 TL'dir."
    ],
    "tip": "Duran Varlık Satış K/Z = Satış Bedeli − (Maliyet − Birikmiş Amortisman). Satışta 257 BORÇ, 253 ALACAK yazılarak kapatılır!",
    "lawRef": "VUK m.328, MSUGT (257, 679)",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "213 sayılı VUK",
      "1 Sıra No.lu MSUGT"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch3_satis_kar_zarar",
    "groupId": "k15_ch3_satis_kar_zarar",
    "pastPattern": true,
    "origin": "1015_b1"
  },
  {
    "id": "a1_75",
    "course_id": "1015",
    "ch": 3,
    "subtopic": "Amortisman Yöntemleri ve Kıst Amortisman",
    "diff": "zor",
    "type": "sure",
    "q": "213 sayılı Vergi Usul Kanunu m.328 uyarınca, satılan bir iş makinesinin yenilenmesinin zorunlu olması veya işletme yönetiminin bu konuda karar verip teşebbüse geçmesi halinde, satıştan doğan kâr '549 Özel Fonlar' (yenileme fonu) hesabında en fazla kaç yıl süreyle vergilendirilmeden bekletilebilir?",
    "opts": [
      "1 yıl",
      "2 yıl",
      "5 yıl",
      "3 yıl",
      "10 yıl"
    ],
    "ans": 3,
    "exp": "VUK m.328 uyarınca amortismana tabi iktisadi kıymetlerin satışından doğan kâr, yenileme amacıyla pasifte geçici bir hesapta (549 Özel Fonlar) satışın yapıldığı yılı takip eden 3. takvim yılının sonuna kadar (azami 3 yıl) tutulabilir ve yeni iktisadi kıymetin amortismanlarına mahsup edilir.",
    "wrongExps": [
      "Yenileme fonu süresi 1 yıl değil 3 yıldır.",
      "Kanunda öngörülen bekleme süresi 2 yıl değil 3 yıldır.",
      "5 yıl genel zarar mahsup süresidir; yenileme fonu süresi 3 yıldır.",
      null,
      "10 yıl defter saklama/zamanaşımı süreleriyle ilgili olup yenileme fonu süresi değildir."
    ],
    "tip": "VUK m.328 Yenileme Fonu = 549 Özel Fonlar + En fazla 3 YIL + Yeni makinenin amortismanına mahsup (kullanılmazsa 3. yıl kâra eklenir).",
    "lawRef": "213 sayılı VUK m.328",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "213 sayılı VUK"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch3_yenileme_fonu",
    "groupId": "k15_ch3_yenileme_fonu",
    "pastPattern": true,
    "origin": "1015_b1"
  }
];
