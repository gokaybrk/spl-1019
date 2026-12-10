// SPL 1019 Soru Bankası — Batch 5 (Bölüm 13–16: Taşınmaz Kiraları, Emlak/DKV, Alım-Satım/İnşa & Kira Vergilendirme)
// 65 Özgün ve Bağımsız Doğrulanmış Soru | MKT: 30.06.2026 | Doğrulama Tarihi: 2026-12-10
const QUESTIONS_BATCH_5 = [
  {
    "id": "b5_1",
    "ch": 13,
    "subtopic": "Kira Sözleşmesi, Ayıp ve Güvence Bedeli",
    "diff": "kolay",
    "type": "mevzuat",
    "q": "6098 sayılı Türk Borçlar Kanunu uyarınca konut ve çatılı işyeri kiralarına ilişkin hükümlerin uygulama alanı hakkında aşağıdakilerden hangisi doğrudur?",
    "opts": [
      "Geçici kullanıma özgülenmiş taşınmazların altı ay ve daha kısa süreli kiralamalarına uygulanmaz.",
      "Kamu kurum ve kuruluşlarının yaptığı tüm kira sözleşmeleri bu hükümlerin tamamen dışındadır.",
      "Geçerli olabilmesi için sözleşmenin mutlaka noterde resmî şekle uygun düzenlenmesi zorunludur.",
      "Sadece gerçek kişiler arasındaki kiralamalara uygulanır; tüzel kişi kiracıları kapsamaz.",
      "Kiralananla birlikte kiracıya bırakılan taşınır eşyalar bu hükümlerin kapsamına hiçbir şekilde girmez."
    ],
    "ans": 0,
    "exp": "TBK m.339 uyarınca konut ve çatılı işyeri kiralarına ilişkin hükümler, nitelikleri gereği geçici kullanıma özgülenmiş taşınmazların 6 ay ve daha kısa süreli kiralamalarında uygulanmaz; buna karşılık kamu kurumlarının bütün kira sözleşmelerini kapsar.",
    "wrongExps": [
      null,
      "TBK m.339/2 gereğince kamu kurum ve kuruluşlarının hangi usulle olursa olsun yaptıkları bütün kira sözleşmelerine de bu hükümler uygulanır.",
      "Kira sözleşmesi şekil serbestisine tabidir; yazılı veya noter şekli geçerlilik şartı değildir.",
      "Tüzel kişilerin kiracı veya kiraya veren olduğu konut ve çatılı işyeri kiraları da bu kapsamdadır.",
      "TBK m.339/1'e göre kiracıya kiralananla birlikte bırakılan eşyalar hakkında da konut ve çatılı işyeri kira hükümleri uygulanır."
    ],
    "tip": "TBK m.339: Kamu kurum kiraları DAHİL; geçici kullanıma özgülenmiş yerlerin ≤6 ay kiraları HARİÇ.",
    "lawRef": "6098 sayılı TBK m.299, m.339",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "6098 sayılı Türk Borçlar Kanunu m.339",
      "SPL 1019 Mevzuat Ders Notları"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch13_kapsam",
    "groupId": "k_ch13_kapsam",
    "pastPattern": true,
    "origin": "batch_5"
  },
  {
    "id": "b5_2",
    "ch": 13,
    "subtopic": "Kira Sözleşmesi, Ayıp ve Güvence Bedeli",
    "diff": "orta",
    "type": "olumsuz",
    "q": "6098 sayılı TBK m.305 ve m.306 uyarınca kiralanan taşınmazın sonradan ayıplı duruma gelmesi hâlinde kiracının kullanabileceği haklar arasında aşağıdakilerden hangisi yer almaz?",
    "opts": [
      "Kiraya verenden ayıpların giderilmesini talep etme",
      "Kira bedelinden ayıpla orantılı bir indirim yapılmasını isteme",
      "Önemli ayıp bulunması hâlinde kira sözleşmesini feshetme",
      "Uygun süre tanımadan doğrudan taşınmazı üçüncü kişiye alt kiraya verme",
      "Verilen uygun sürede giderilmeyen ayıbı kiraya veren hesabına gidertip kira bedelinden indirme"
    ],
    "ans": 3,
    "exp": "TBK m.305-306'ya göre kiralanan sonradan ayıplı hâle gelirse kiracı; ayıbın giderilmesini, kira bedelinden orantılı indirimi, zararın giderilmesini, önemli ayıpta feshi veya uygun sürede giderilmezse kiraya veren hesabına ayıbı giderip kiradan indirmeyi isteyebilir. Alt kira bir ayıp yaptırımı değildir.",
    "wrongExps": [
      "TBK m.305/1 uyarınca kiracı kiraya verenden ayıpların giderilmesini isteyebilir.",
      "TBK m.305/1 uyarınca kira bedelinden ayıpla orantılı indirim talep etme hakkı vardır.",
      "TBK m.305/2 uyarınca önemli ayıp durumunda kiracının sözleşmeyi fesih hakkı saklıdır.",
      null,
      "TBK m.306/1 uyarınca uygun sürede giderilmeyen ayıp kiraya veren hesabına giderilerek alacağı kira bedelinden indirilebilir."
    ],
    "tip": "Sonradan ayıpta seçimlik haklar: Giderim, indirim, tazminat, önemli ayıpta fesih, uygun süre sonrası kiraya veren hesabına giderim/değiştirme.",
    "lawRef": "6098 sayılı TBK m.305-306",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "6098 sayılı Türk Borçlar Kanunu m.305-306"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch13_ayip",
    "groupId": "k_ch13_ayip",
    "pastPattern": false,
    "origin": "batch_5"
  },
  {
    "id": "b5_3",
    "ch": 13,
    "subtopic": "Kira Sözleşmesi, Ayıp ve Güvence Bedeli",
    "diff": "orta",
    "type": "karsilastirma",
    "q": "6098 sayılı TBK uyarınca kiracının kira bedelini ödemede temerrüde düşmesi durumunda, kiraya verenin sözleşmeyi feshedebilmek için kiracıya yazılı olarak vereceği asgari ödeme süreleri adi kira, konut/çatılı işyeri kirası ve ürün kirası için sırasıyla kaç gündür?",
    "opts": [
      "10 gün — 30 gün — 60 gün",
      "15 gün — 30 gün — 90 gün",
      "7 gün — 15 gün — 30 gün",
      "10 gün — 60 gün — 90 gün",
      "30 gün — 60 gün — 90 gün"
    ],
    "ans": 0,
    "exp": "TBK m.315/2'ye göre temerrüt hâlinde kiracıya verilecek yazılı süre adi (genel) kiralarda en az 10 gün, konut ve çatılı işyeri kiralarında en az 30 gündür; ürün (hasılat) kiralarında ise TBK m.362/2 uyarınca bu süre en az 60 gündür.",
    "wrongExps": [
      null,
      "Adi kirada 15 gün ve ürün kirasında 90 gün değil, sırasıyla 10 ve 60 gündür.",
      "7 gün ve 15 gün TBK'daki temerrüt ihtar süreleri değildir; 15 gün kiracının fesih bildirim süresidir.",
      "Konut/çatılı işyerinde 60 gün değil 30 gün, ürün kirasında 90 gün değil 60 gündür.",
      "30 gün adi kiranın değil konut/çatılı işyeri kirasının süresidir."
    ],
    "tip": "Temerrüt yazılı süre merdiveni: Adi kira 10 gün < Konut/Çatılı İşyeri 30 gün < Ürün kirası 60 gün.",
    "lawRef": "6098 sayılı TBK m.315/2, m.362/2",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "6098 sayılı Türk Borçlar Kanunu m.315, m.362"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch13_temerrut",
    "groupId": "k_ch13_temerrut",
    "pastPattern": true,
    "origin": "batch_5"
  },
  {
    "id": "b5_4",
    "ch": 13,
    "subtopic": "Alt Kira, Kira Artışı ve Tahliye Sebepleri",
    "diff": "zor",
    "type": "vaka",
    "q": "Bir işyerini 5 yıllığına kiralayan A Ltd. Şti., sözleşmenin 2. yılında kira ilişkisini B A.Ş.'ye devretmek istemekte ve kiraya verenden yazılı rıza talep etmektedir. TBK m.323 uyarınca bu devir ve A Ltd. Şti.'nin sorumluluğu hakkında aşağıdakilerden hangisi doğrudur?",
    "opts": [
      "Haklı sebep yoksa rıza verilir; A Ltd. Şti. en fazla 2 yıl müteselsilen sorumludur.",
      "İşyeri kiralarında yazılı rıza aranmaz; devir tek taraflı bildirimle geçerli olur.",
      "Kiraya veren işyeri kirası olduğu için hiçbir sebep göstermeksizin rıza vermekten kaçınabilir.",
      "Kiraya veren rıza verse dahi A Ltd. Şti. kalan 3 yıllık sürenin tamamı boyunca müteselsilen sorumlu kalır.",
      "Devir hâlinde A Ltd. Şti.'nin önceki ve sonraki kira borçlarından sorumluluğu devir tarihinde derhâl sona erer."
    ],
    "ans": 0,
    "exp": "TBK m.323 uyarınca kiracı yazılı rıza almadıkça kira ilişkisini devredemez; ancak işyeri kiralarında kiraya veren haklı sebep olmadıkça rıza vermekten kaçınamaz. Devreden kiracı, kira sözleşmesinin bitimine kadar ve en fazla 2 yıl süreyle devralanla birlikte müteselsilen sorumlu olur.",
    "wrongExps": [
      null,
      "İşyeri kirası dâhil tüm kira ilişkisi devirlerinde kiraya verenin yazılı rızası şarttır.",
      "Konut kiralarında kiraya veren serbestçe kaçınabilirken, işyeri kiralarında haklı sebep yoksa rıza vermekten kaçınamaz.",
      "Kalan süre 3 yıl olsa bile devreden kiracının müteselsil sorumluluğu kanunen en fazla 2 yıl ile sınırlıdır.",
      "TBK m.323/3 gereğince işyeri kirası devrinde devredenin sorumluluğu derhâl bitmez, en fazla 2 yıl sürer."
    ],
    "tip": "İşyeri kira devri (TBK m.323): Haklı sebep yoksa rıza verilir + devreden max 2 yıl müteselsil sorumlu!",
    "lawRef": "6098 sayılı TBK m.323",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "6098 sayılı Türk Borçlar Kanunu m.323"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch13_devir",
    "groupId": "k_ch13_devir",
    "pastPattern": true,
    "origin": "batch_5"
  },
  {
    "id": "b5_5",
    "ch": 13,
    "subtopic": "Alt Kira, Kira Artışı ve Tahliye Sebepleri",
    "diff": "orta",
    "type": "karsilastirma",
    "q": "6098 sayılı TBK m.322 uyarınca alt kira ve kullanım hakkının devri bakımından genel (adi) kira ile konut ve çatılı işyeri kirası arasındaki temel fark aşağıdakilerden hangisidir?",
    "opts": [
      "Adi kirada zarar vermemek şartıyla serbest, konut ve çatılı işyerinde yazılı rızaya tabidir.",
      "Adi kirada alt kira tamamen yasaklanmışken, konut ve çatılı işyerinde serbest bırakılmıştır.",
      "Her iki kira türünde de alt kira için yalnızca sözlü bildirim yeterlidir.",
      "Konut kiralarında yazılı rıza aranır, ancak çatılı işyeri kiralarında rıza aranmaz.",
      "Alt kiracı her iki kira türünde de asıl kiraya verene karşı doğrudan sorumlu tutulamaz."
    ],
    "ans": 0,
    "exp": "TBK m.322/1'e göre adi kirada kiracı, kiraya verene zarar verecek bir değişikliğe yol açmamak koşuluyla kiralananı alt kiraya verebilir; m.322/2'ye göre ise konut ve çatılı işyeri kiralarında kiraya verenin yazılı rızası şarttır.",
    "wrongExps": [
      null,
      "Tam tersidir; kısıtlama adi kirada değil konut ve çatılı işyeri kirasındadır.",
      "Konut ve çatılı işyerinde sözlü bildirim değil, kiraya verenin yazılı rızası zorunludur.",
      "TBK m.322/2 hem konut hem de çatılı işyeri kiraları için yazılı rıza şartı öngörür.",
      "TBK m.322/3'e göre alt kiracı, kiracıya tanınandan başka biçimde kullanırsa kiraya verene karşı doğrudan sorumlu olur."
    ],
    "tip": "Alt kira: Adi kirada zarar vermemek şartıyla serbest; konut ve çatılı işyerinde YAZILI RIZA şart.",
    "lawRef": "6098 sayılı TBK m.322",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "6098 sayılı Türk Borçlar Kanunu m.322"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch13_altkira",
    "groupId": "k_ch13_altkira",
    "pastPattern": false,
    "origin": "batch_5"
  },
  {
    "id": "b5_6",
    "ch": 13,
    "subtopic": "Kira Sözleşmesi, Ayıp ve Güvence Bedeli",
    "diff": "orta",
    "type": "sure",
    "q": "6098 sayılı TBK m.342 uyarınca konut ve çatılı işyeri kiralarında depozito (güvence bedeli) en fazla kaç aylık kira bedeli olabilir ve kira sözleşmesinin bitiminden itibaren kaç ay içinde dava veya icra takibi bildirimi yapılmazsa banka güvenceyi kiracıya geri vermekle yükümlüdür?",
    "opts": [
      "2 aylık kira bedeli — 1 ay",
      "3 aylık kira bedeli — 2 ay",
      "6 aylık kira bedeli — 3 ay",
      "2 aylık kira bedeli — 6 ay",
      "3 aylık kira bedeli — 3 ay"
    ],
    "ans": 4,
    "exp": "TBK m.342'ye göre konut ve çatılı işyeri kiralarında kiracının güvence verme borcu 3 aylık kira bedelini aşamaz. Sözleşmenin sona ermesini izleyen 3 ay içinde kiraya veren dava açtığını veya icra/iflas takibine giriştiğini bankaya yazılı bildirmezse banka, kiracının istemi üzerine güvenceyi iade eder.",
    "wrongExps": [
      "Güvence üst sınırı 2 aylık değil 3 aylık kira bedelidir; iade bekleme süresi de 1 ay değil 3 aydır.",
      "Üst sınır doğru olsa da bankanın iade için bekleyeceği bildirim süresi 2 ay değil 3 aydır.",
      "Depozito üst sınırı 6 aylık değil, en fazla 3 aylık kira bedelidir.",
      "Hem üst sınır (3 ay) hem de bildirim süresi (3 ay) hatalıdır.",
      null
    ],
    "tip": "TBK m.342 '3-3 Kuralı': Max 3 aylık kira bedeli, vadeli hesap, bitimden 3 ay içinde bildirim yoksa iade!",
    "lawRef": "6098 sayılı TBK m.342",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "6098 sayılı Türk Borçlar Kanunu m.342"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch13_depozito",
    "groupId": "k_ch13_depozito",
    "pastPattern": true,
    "origin": "batch_5"
  },
  {
    "id": "b5_7",
    "ch": 13,
    "subtopic": "Kira Sözleşmesi, Ayıp ve Güvence Bedeli",
    "diff": "orta",
    "type": "oncul",
    "q": "Konut ve çatılı işyeri kiralarında güvence (depozito) bedeline ilişkin aşağıdaki ifadelerden hangileri doğrudur?\nI. Para olarak kararlaştırılan güvence, kiraya verenin onayı olmaksızın çekilmemek üzere vadeli bir tasarruf hesabına yatırılır.\nII. Banka, güvenceyi ancak her iki tarafın rızasıyla veya icra takibinin kesinleşmesi ya da kesinleşmiş mahkeme kararına dayanarak geri verebilir.\nIII. Güvence olarak kıymetli evrak verilmesi kanunen yasaklanmıştır.",
    "opts": [
      "Yalnız I",
      "I ve II",
      "I ve III",
      "II ve III",
      "I, II ve III"
    ],
    "ans": 1,
    "exp": "TBK m.342/2 uyarınca para vadeli tasarruf hesabına yatırılır ve banka güvenceyi ancak iki tarafın rızasıyla, icra takibinin kesinleşmesiyle veya kesinleşmiş mahkeme kararına dayanarak geri verebilir (I ve II doğru). Kıymetli evrak da güvence olarak bankaya depo edilebilir (III yanlış).",
    "wrongExps": [
      "II. öncül de TBK m.342/3'te açıkça düzenlenen doğru bir kuraldır.",
      null,
      "III. öncül yanlıştır; TBK m.342/2 kıymetli evrakın da bankaya depo edilmesine imkân tanır.",
      "I. öncül de doğrudur ve III. öncül yanlıştır.",
      "III. öncül yanlıştır; para veya kıymetli evrak güvence olarak verilebilir."
    ],
    "tip": "Güvence para ise vadeli tasarruf hesabına, kıymetli evrak ise bankaya depo edilir.",
    "lawRef": "6098 sayılı TBK m.342",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "6098 sayılı Türk Borçlar Kanunu m.342"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch13_depozito",
    "groupId": "k_ch13_depozito",
    "pastPattern": false,
    "origin": "batch_5"
  },
  {
    "id": "b5_8",
    "ch": 13,
    "subtopic": "Alt Kira, Kira Artışı ve Tahliye Sebepleri",
    "diff": "zor",
    "type": "mevzuat",
    "q": "6098 sayılı TBK m.344 uyarınca konut ve çatılı işyeri kiralarında kira bedelinin belirlenmesine ilişkin aşağıdaki ifadelerden hangisi yanlıştır?",
    "opts": [
      "Yenilenen kira dönemlerindeki artış anlaşmaları, bir önceki kira yılının TÜFE 12 aylık ortalamasını geçmemek koşuluyla geçerlidir.",
      "Beş yıldan uzun süreli veya beş yıldan sonra yenilenen sözleşmelerde yeni kira bedeli hâkim tarafından emsal kira bedelleri de gözetilerek hakkaniyete göre belirlenir.",
      "Sözleşmede kira bedeli yabancı para olarak kararlaştırılmışsa, aşırı ifa güçlüğü saklı kalmak üzere beş yıl geçmedikçe değişiklik yapılamaz.",
      "Taraflar artış oranı kararlaştırmamışsa, hâkim bir önceki yılın Yİ-ÜFE 12 aylık ortalamasını üst sınır kabul ederek belirleme yapar.",
      "Beş yıllık sürenin ardından yapılan kira tespitinden sonraki her beş yılın sonunda aynı esasla yeniden tespit istenebilir."
    ],
    "ans": 3,
    "exp": "TBK m.344'te yasal üst sınır Yİ-ÜFE değil, tüketici fiyat endeksindeki (TÜFE) 12 aylık ortalamalara göre değişim oranıdır. Taraflar artış anlaşması yapmamışsa da hâkim bir önceki kira yılının TÜFE 12 aylık ortalamasını geçmemek üzere hakkaniyete göre belirler.",
    "wrongExps": [
      "TBK m.344/1'e göre yenilenen dönem artışları TÜFE 12 aylık ortalamasıyla sınırlıdır.",
      "TBK m.344/3 uyarınca 5 yıl sonunda TÜFE, kiralananın durumu ve emsal kira bedelleri gözetilerek hakkaniyete göre belirlenir.",
      "TBK m.344/4'e göre yabancı para kiralarında 5 yıl değişiklik yasağı vardır (m.138 aşırı ifa güçlüğü saklı).",
      null,
      "TBK m.344/3 gereğince ilk 5 yılın ardından izleyen her 5 yılın sonunda yeniden rayiç tespit istenebilir."
    ],
    "tip": "TBK m.344: Üst sınır TÜFE 12 aylık ortalama (Yİ-ÜFE değil!). Yabancı para kirada 5 yıl değişiklik yasağı.",
    "lawRef": "6098 sayılı TBK m.344",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "6098 sayılı Türk Borçlar Kanunu m.344"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch13_kira_artisi",
    "groupId": "k_ch13_kira_artisi",
    "pastPattern": true,
    "origin": "batch_5"
  },
  {
    "id": "b5_9",
    "ch": 13,
    "subtopic": "Alt Kira, Kira Artışı ve Tahliye Sebepleri",
    "diff": "zor",
    "type": "vaka",
    "q": "01.07.2020 başlangıç tarihli 1 yıllık konut kira sözleşmesi her yıl yenilenerek devam etmektedir. Kiraya veren, 01.07.2026 tarihinde başlayacak 7. kira döneminin başından itibaren geçerli olmak üzere emsal rayice göre kira tespit davası açmak istemektedir. TBK m.345 uyarınca kiraya veren, önceden yazılı bildirim yapmamışsa bu davayı en geç hangi tarihe kadar açmalıdır?",
    "opts": [
      "01.06.2026 (yeni dönem başlangıcından en geç 30 gün önce)",
      "15.06.2026 (yeni dönem başlangıcından en geç 15 gün önce)",
      "01.04.2026 (yeni dönem başlangıcından en geç 3 ay önce)",
      "01.07.2026 (yeni dönem başlangıcı gününe kadar)",
      "31.07.2026 (yeni dönem başlangıcından itibaren 30 gün içinde)"
    ],
    "ans": 0,
    "exp": "TBK m.345/2 uyarınca kira bedelinin belirlenmesine ilişkin dava her zaman açılabilir; ancak belirlenen bedelin yeni kira döneminin başlangıcından itibaren geçerli olabilmesi için davanın yeni dönemin başlangıcından en geç 30 gün önceki bir tarihte açılması (veya bu süre içinde yazılı bildirim yapılmış olması) gerekir.",
    "wrongExps": [
      null,
      "15 gün, kiracının belirli süreli sözleşmeyi uzatmama bildirim süresidir (TBK m.347).",
      "3 ay, kiraya verenin 10 yıllık uzama yılı sonrası fesih bildirim süresidir (TBK m.347).",
      "Yeni dönem günü açılan davada (sözleşmede artış şartı yoksa) belirlenen bedel bir sonraki dönemden itibaren geçerli olur.",
      "Dönem başladıktan sonra açılan dava, ancak yazılı bildirim veya sözleşmede artış hükmü varsa o döneme etki eder."
    ],
    "tip": "TBK m.345: Yeni dönem başından geçerli kira tespiti için en geç 30 GÜN ÖNCE dava veya yazılı bildirim!",
    "lawRef": "6098 sayılı TBK m.345",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "6098 sayılı Türk Borçlar Kanunu m.345"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch13_tespit_suresi",
    "groupId": "k_ch13_tespit_suresi",
    "pastPattern": true,
    "origin": "batch_5"
  },
  {
    "id": "b5_10",
    "ch": 13,
    "subtopic": "Alt Kira, Kira Artışı ve Tahliye Sebepleri",
    "diff": "orta",
    "type": "sure",
    "q": "6098 sayılı TBK m.347 uyarınca belirli süreli konut ve çatılı işyeri kira sözleşmelerinde bildirim yoluyla sona ermeye ilişkin süreler aşağıdakilerin hangisinde doğru verilmiştir?",
    "opts": [
      "Kiracı en az 15 gün önce; kiraya veren 10 yıllık uzama yılı sonrası en az 3 ay önce bildirebilir.",
      "Kiracı süre bitiminden en az 30 gün önce; kiraya veren 5 yıllık uzama yılı sonunda en az 3 ay önce bildirim yapabilir.",
      "Kiracı süre bitiminden en az 15 gün önce; kiraya veren 10 yıllık uzama yılı sonunda en az 1 ay önce bildirim yapabilir.",
      "Kiracı süre bitiminden en az 3 ay önce; kiraya veren 10 yıllık uzama yılı sonunda en az 6 ay önce bildirim yapabilir.",
      "Kiracı süre bitiminden en az 7 gün önce; kiraya veren ilk 5 yılın sonunda sebep göstermeksizin bildirim yapabilir."
    ],
    "ans": 0,
    "exp": "TBK m.347/1 gereğince belirli süreli sözleşmelerde kiracı, süre bitiminden en az 15 gün önce yazılı bildirimde bulunmazsa sözleşme aynı koşullarla 1 yıl uzar. Kiraya veren ise ancak 10 yıllık uzama süresi sonunda, bu süreyi izleyen her uzama yılının bitiminden en az 3 ay önce yazılı bildirimle sebepsiz feshedebilir.",
    "wrongExps": [
      null,
      "Kiracı için 30 gün değil 15 gün; kiraya veren için 5 yıl değil 10 yıllık uzama süresi gerekir.",
      "Kiraya verenin 10 yıllık uzama sonrası bildirim süresi 1 ay değil, en az 3 aydır.",
      "Kiracı için 3 ay ve kiraya veren için 6 ay süreleri kanunda yer almaz.",
      "Kiracı için 7 gün değil 15 gün; kiraya veren 5 yıl sonunda sebepsiz fesih yapamaz."
    ],
    "tip": "TBK m.347: Kiracı ≥15 gün önce; kiraya veren 10 yıllık uzama süresi sonunda ≥3 ay önce yazılı bildirim.",
    "lawRef": "6098 sayılı TBK m.347",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "6098 sayılı Türk Borçlar Kanunu m.347"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch13_bildirim_fesih",
    "groupId": "k_ch13_bildirim_fesih",
    "pastPattern": true,
    "origin": "batch_5"
  },
  {
    "id": "b5_11",
    "ch": 13,
    "subtopic": "Alt Kira, Kira Artışı ve Tahliye Sebepleri",
    "diff": "zor",
    "type": "vaka",
    "q": "İçinde kiracı bulunan bir konutu 10.03.2026 tarihinde satın alan yeni malik M, kendisinin konut gereksinimi sebebiyle kiracıyı TBK m.351 uyarınca tahliye etmek istemektedir. Mevcut kira sözleşmesinin bitimine 2 yıl vardır. M'nin izlemesi gereken yasal prosedür aşağıdakilerden hangisidir?",
    "opts": [
      "Satın alma tarihinden itibaren 15 gün içinde ihtar çekip 3 ay sonra tahliye davası açmalıdır.",
      "Satın alma tarihinden itibaren 3 ay içinde ihtar çekip 6 ay sonra tahliye davası açmalıdır.",
      "Sözleşmenin bitimine 2 yıl olduğundan yeni malik 2 yıl dolmadan hiçbir şekilde tahliye davası açamaz.",
      "Edinmeden 1 ay içinde yazılı ihtar çekip, 6 ay sonra tahliye davası açmalıdır.",
      "Edinme tarihinden itibaren 1 ay içinde doğrudan icra takibi veya tahliye davası açmalıdır."
    ],
    "ans": 3,
    "exp": "TBK m.351/1 uyarınca kiralananı sonradan edinen kişi, kendisi, eşi, altsoyu, üstsoyu veya kanun gereği bakmakla yükümlü olduğu kişiler için konut/işyeri gereksinimi varsa, edinme tarihinden başlayarak 1 ay içinde durumu kiracıya yazılı olarak bildirmek koşuluyla, 6 ay sonra açacağı davayla sözleşmeyi sona erdirebilir.",
    "wrongExps": [
      "Yazılı bildirim süresi 15 gün değil 1 ay, bekleme süresi 3 ay değil 6 aydır.",
      "Bildirim süresi 3 ay değil, edinmeden itibaren 1 aydır.",
      "TBK m.351 yeni malike sözleşme sonunu beklemeden 1 ay ihtar + 6 ay sonra dava açma hakkı tanır.",
      null,
      "Doğrudan 1 ay içinde dava açma hakkı sadece sözleşme süresinin bitimi hâlinde (m.351/2) veya tahliye taahhüdünde (m.352/1) geçerlidir."
    ],
    "tip": "Yeni malik gereksinimi (TBK m.351): Edinmeden 1 ay içinde yazılı ihtar + 6 ay sonra dava!",
    "lawRef": "6098 sayılı TBK m.351",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "6098 sayılı Türk Borçlar Kanunu m.351"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch13_yeni_malik",
    "groupId": "k_ch13_yeni_malik",
    "pastPattern": true,
    "origin": "batch_5"
  },
  {
    "id": "b5_12",
    "ch": 13,
    "subtopic": "Alt Kira, Kira Artışı ve Tahliye Sebepleri",
    "diff": "orta",
    "type": "istisna",
    "q": "6098 sayılı TBK m.350 uyarınca kiraya veren, aşağıdaki kişilerden hangisinin konut veya işyeri gereksinimine dayanarak tahliye davası açamaz?",
    "opts": [
      "Eşi",
      "Üstsoyu (anne, baba, büyükanne, büyükbaba)",
      "Altsoyu (çocukları, torunları)",
      "Kanun gereği bakmakla yükümlü olduğu kardeşi",
      "Bakmakla yükümlü olmadığı amcası"
    ],
    "ans": 4,
    "exp": "TBK m.350/1 uyarınca gereksinim sebebiyle tahliye; kiraya verenin kendisi, eşi, altsoyu, üstsoyu veya kanun gereği bakmakla yükümlü olduğu diğer kişiler için istenebilir. Kanun gereği bakmakla yükümlü olmadığı amcası bu kapsamda değildir.",
    "wrongExps": [
      "Kiraya verenin eşi TBK m.350/1'de açıkça sayılmıştır.",
      "Üstsoy (anne, baba vb.) gereksinim sebebiyle tahliye kapsamındadır.",
      "Altsoy (çocuk, torun vb.) gereksinim sebebiyle tahliye kapsamındadır.",
      "TMK m.364 uyarınca refah hâlinde bulunan kişi, yardım etmediği takdirde yoksulluğa düşecek kardeşine bakmakla yükümlü olduğundan kapsama girer.",
      null
    ],
    "tip": "TBK m.350 gereksinim kapsamı: Kendisi + eşi + altsoy + üstsoy + kanunen bakmakla yükümlü olduğu kişiler.",
    "lawRef": "6098 sayılı TBK m.350/1",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "6098 sayılı Türk Borçlar Kanunu m.350"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch13_gereksinim",
    "groupId": "k_ch13_gereksinim",
    "pastPattern": false,
    "origin": "batch_5"
  },
  {
    "id": "b5_13",
    "ch": 13,
    "subtopic": "Alt Kira, Kira Artışı ve Tahliye Sebepleri",
    "diff": "zor",
    "type": "coklu",
    "q": "6098 sayılı TBK m.352 uyarınca kiracıdan kaynaklanan dava yoluyla tahliye sebepleri hakkında aşağıdakilerden hangileri doğrudur?\nI. Yazılı tahliye taahhüdünün geçerli olabilmesi için kiralananın teslim edilmesinden sonra verilmiş olması gerekir.\nII. Yazılı tahliye taahhüdüne dayalı icra başvurusu veya tahliye davası, taahhüt edilen tarihten başlayarak 1 ay içinde açılmalıdır.\nIII. Bir yıl ve daha uzun süreli sözleşmelerde bir kira yılı içinde iki haklı ihtara sebep olan kiracıya karşı, o kira yılının bitiminden başlayarak 1 ay içinde tahliye davası açılabilir.",
    "opts": [
      "Yalnız I",
      "I ve II",
      "I ve III",
      "II ve III",
      "I, II ve III"
    ],
    "ans": 4,
    "exp": "TBK m.352/1 gereğince yazılı tahliye taahhüdü kiralananın teslim edilmesinden sonra verilmiş olmalı ve taahhüt tarihinden itibaren 1 ay içinde icra/dava yoluna başvurulmalıdır. TBK m.352/2 gereğince 1 kira yılı içinde 2 haklı ihtar üzerine kira yılının bitiminden itibaren 1 ay içinde dava açılabilir. Üç öncül de doğrudur.",
    "wrongExps": [
      "II. ve III. öncüller de TBK m.352'de açıkça yer alan doğru hükümlerdir.",
      "III. öncül olan iki haklı ihtar kuralı da doğrudur.",
      "II. öncül olan 1 aylık icra/dava süresi de doğrudur.",
      "I. öncül olan teslim sonrası taahhüt şartı da doğrudur.",
      null
    ],
    "tip": "TBK m.352 '1 Ay Kuralı': Tahliye taahhüdü (teslimden sonra) -> 1 ay içinde icra/dava; 2 haklı ihtar -> kira yılı sonundan 1 ay içinde dava.",
    "lawRef": "6098 sayılı TBK m.352",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "6098 sayılı Türk Borçlar Kanunu m.352"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch13_tahliye_352",
    "groupId": "k_ch13_tahliye_352",
    "pastPattern": true,
    "origin": "batch_5"
  },
  {
    "id": "b5_14",
    "ch": 13,
    "subtopic": "Alt Kira, Kira Artışı ve Tahliye Sebepleri",
    "diff": "zor",
    "type": "vaka",
    "q": "Kiraya veren K, oğlunun konut gereksinimi gerekçesiyle mahkeme kararıyla kiracı C'yi tahliye ettirmiş; ancak 8 ay sonra haklı bir sebep olmaksızın konutu üçüncü kişi D'ye kiraya vermiştir. TBK m.355 uyarınca yeniden kiralama yasağı süresi ve K'nin C'ye ödemekle yükümlü olduğu asgari tazminat aşağıdakilerin hangisinde doğru verilmiştir?",
    "opts": [
      "3 yıl — Son kira yılında ödenmiş olan 1 yıllık kira bedelinden az olmamak üzere tazminat",
      "2 yıl — Son kira yılında ödenmiş olan 6 aylık kira bedelinden az olmamak üzere tazminat",
      "3 yıl — Yeni kiracıyla yapılan sözleşmedeki 1 yıllık kira bedelinin iki katı tazminat",
      "5 yıl — Son kira yılında ödenmiş olan 1 yıllık kira bedelinden az olmamak üzere tazminat",
      "1 yıl — Eski kiracının taşınma masrafları ile sınırlı maddi tazminat"
    ],
    "ans": 0,
    "exp": "TBK m.355 uyarınca gereksinim amacıyla kiralananın boşaltılmasını sağlayan kiraya veren, haklı sebep olmaksızın 3 yıl geçmedikçe kiralananı eski kiracıdan başkasına kiralayamaz. Aykırı davranırsa eski kiracısına son kira yılında ödenmiş olan 1 yıllık kira bedelinden az olmamak üzere tazminat ödemekle yükümlüdür.",
    "wrongExps": [
      null,
      "Yasak süresi 2 yıl değil 3 yıl, asgari tazminat da 6 aylık değil 1 yıllık kira bedelidir.",
      "Tazminatın alt sınırı yeni kira bedelinin iki katı değil, son kira yılında ödenmiş 1 yıllık kira bedelidir.",
      "Yeniden kiralama yasağı süresi 5 yıl değil 3 yıldır.",
      "Yasak süresi 1 yıl değildir ve tazminat sadece taşınma masraflarıyla sınırlı tutulamaz."
    ],
    "tip": "TBK m.355: Gereksinim veya yeniden inşa tahliyesinde 3 yıl kiralama yasağı; ihlalde en az son 1 yıllık kira tazminatı!",
    "lawRef": "6098 sayılı TBK m.355",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "6098 sayılı Türk Borçlar Kanunu m.355"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch13_yeniden_kiralama",
    "groupId": "k_ch13_yeniden_kiralama",
    "pastPattern": true,
    "origin": "batch_5"
  },
  {
    "id": "b5_15",
    "ch": 13,
    "subtopic": "Alt Kira, Kira Artışı ve Tahliye Sebepleri",
    "diff": "orta",
    "type": "mevzuat",
    "q": "6098 sayılı TBK m.350/2 ve m.355/2 uyarınca yeniden inşa veya imar amacıyla esaslı onarım nedeniyle tahliye edilen taşınmazlar hakkında aşağıdakilerden hangisi doğrudur?",
    "opts": [
      "Taşınmaz yeni hâliyle kiraya verilirken eski kiracının hiçbir öncelik hakkı bulunmaz.",
      "Yeniden inşa nedeniyle tahliyede kiraya veren 5 yıl boyunca taşınmazı satamaz.",
      "Esaslı onarım sırasında kiralananın kullanımı mümkün olsa dahi tahliye davası açılabilir.",
      "Eski hâliyle 3 yıl başkasına kiralanamaz; yeni hâlinde eski kiracının 1 aylık öncelik hakkı vardır.",
      "Eski kiracının öncelik hakkı, yeni yapının iskân tarihinden itibaren 6 ay boyunca geçerlidir."
    ],
    "ans": 3,
    "exp": "TBK m.355/2 uyarınca yeniden inşa/imar amacıyla boşaltılan taşınmazlar eski hâli ile haklı sebep olmaksızın 3 yıl geçmedikçe başkasına kiralanamaz. Eski kiracının, yeni durumu ve yeni kira bedeli ile öncelik hakkı vardır; bu hak kiraya verenin yazılı bildirimini izleyen 1 ay içinde kullanılmazsa sona erer.",
    "wrongExps": [
      "TBK m.355/2 eski kiracıya yeni hâliyle kiralama konusunda açıkça öncelik hakkı tanır.",
      "TBK m.355 satış yasağı değil, 3 yıllık yeniden kiralama yasağı öngörür.",
      "TBK m.350/2'ye göre tahliye için onarım sırasında kiralananın kullanımının imkânsız olması şarttır.",
      null,
      "Öncelik hakkının kullanım süresi 6 ay değil, yazılı bildirimden itibaren 1 aydır."
    ],
    "tip": "Yeniden inşa tahliyesi: Kullanım imkânsız olmalı; eski hâliyle 3 yıl yasak; yeni hâlinde eski kiracıya 1 aylık öncelik hakkı.",
    "lawRef": "6098 sayılı TBK m.350/2, m.355/2",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "6098 sayılı Türk Borçlar Kanunu m.350, m.355"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch13_yeniden_insa",
    "groupId": "k_ch13_yeniden_insa",
    "pastPattern": false,
    "origin": "batch_5"
  },
  {
    "id": "b5_16",
    "ch": 13,
    "subtopic": "Hazine Taşınmazlarının Kiralanması",
    "diff": "zor",
    "type": "sure",
    "q": "2886 sayılı Devlet İhale Kanunu m.64 ve Hazine Taşınmazlarının İdaresi Hakkında Yönetmelik uyarınca Hazine taşınmazlarının kiralanmasında genel azami süre ve 3 yıldan uzun kiralamalarda izin mercii aşağıdakilerin hangisinde doğru verilmiştir?",
    "opts": [
      "Azami 5 yıl — Valilik",
      "Azami 10 yıl — Defterdarlık",
      "Azami 30 yıl — Cumhurbaşkanlığı",
      "Azami 10 yıl — Çevre, Şehircilik ve İklim Değişikliği Bakanlığı",
      "Azami 49 yıl — Hazine ve Maliye Bakanlığı"
    ],
    "ans": 3,
    "exp": "2886 sayılı Devlet İhale Kanunu m.64 ve Hazine Taşınmazlarının İdaresi Hakkında Yönetmelik uyarınca Hazine taşınmazlarının kiralanma süresi kural olarak en fazla 10 yıldır; 3 yıldan fazla süreli kiralamalar için Çevre, Şehircilik ve İklim Değişikliği Bakanlığının (Milli Emlak) izni gereklidir.",
    "wrongExps": [
      "Genel azami süre 5 yıl değil 10 yıldır ve 3 yıl üstü izin mercii valilik değildir.",
      "3 yıldan fazla süreli kiralamalarda izin yetkisi defterdarlıkta değil Bakanlıktadır.",
      "30 yıl Belediye Kanunu'nda sınırlı ayni hak üst sınırıdır; Hazine kiralarında genel üst sınır 10 yıldır.",
      null,
      "49 yıl genel kiralama süresi değil, belirli nitelikli kamu/turizm irtifak haklarına özgü üst sınırdır."
    ],
    "tip": "Hazine taşınmaz kirası: Kural olarak max 10 yıl; >3 yıl için ÇŞİDB izni şart!",
    "lawRef": "2886 sayılı DİK m.64; Hazine Taşınmazları Yönetmeliği",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "2886 sayılı Devlet İhale Kanunu m.64",
      "Hazine Taşınmazlarının İdaresi Hakkında Yönetmelik"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch13_hazine_kira",
    "groupId": "k_ch13_hazine_kira",
    "pastPattern": true,
    "origin": "batch_5"
  },
  {
    "id": "b5_17",
    "ch": 13,
    "subtopic": "Hazine Taşınmazlarının Kiralanması",
    "diff": "zor",
    "type": "istisna",
    "q": "2886 sayılı Devlet İhale Kanunu m.64 uyarınca kiraya verilecek Hazine taşınmazlarında kural olan 10 yıllık azami kiralama süresinin aşılabileceği istisnai alanlar arasında aşağıdakilerden hangisi yer alır?",
    "opts": [
      "Yalnızca belediyelere kiralanan açık otopark alanları",
      "Özel okullara spor sahası olarak kiralanan her türlü taşınmaz",
      "Gerçek kişilere konut yapımı için tahsis edilen tüm arsalar",
      "Turistik tesis yerleri ile enerji üretim, iletim ve dağıtım tesislerinin arazileri",
      "Beş hektardan küçük tüm tarım arazileri"
    ],
    "ans": 3,
    "exp": "2886 sayılı DİK m.64'e göre genel üst sınır 10 yıl olmakla birlikte; turistik tesis kurulacak yerlerin ve turistik tesislerin, enerji üretimi tesisleri ile iletim ve dağıtım tesis/şebekelerinin ihtiyacı olan arazilerin ve doğal gaz iletim/dağıtım tesislerinin kiralamalarında 10 yıldan fazla süreyle kiralama yapılabilir.",
    "wrongExps": [
      "Belediyelere kiralanan açık otoparklar DİK m.64'teki 10 yıl üstü istisnalar arasında sayılmamıştır.",
      "Özel okul spor sahaları için 2886 m.64'te genel bir 10 yıl aşım istisnası bulunmaz.",
      "Gerçek kişilere konut amaçlı arsa kiralamaları 10 yıllık istisna kapsamında değildir.",
      null,
      "Küçük tarım arazilerinin kiralanması 10 yıl kuralına tabidir."
    ],
    "tip": "2886 m.64 — 10 yıl üst sınır istisnası: Turistik tesis + Enerji/Doğal gaz üretim-iletim-dağıtım tesisleri.",
    "lawRef": "2886 sayılı Devlet İhale Kanunu m.64",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "2886 sayılı Devlet İhale Kanunu m.64"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch13_hazine_istisna",
    "groupId": "k_ch13_hazine_istisna",
    "pastPattern": false,
    "origin": "batch_5"
  },
  {
    "id": "b5_18",
    "ch": 14,
    "subtopic": "Bina/Arsa/Arazi Vergisi Oranları ve Büyükşehir Katı",
    "diff": "kolay",
    "type": "mevzuat",
    "q": "1319 sayılı Emlak Vergisi Kanunu m.3 ve m.13 uyarınca bina, arsa ve arazi vergisinin mükellefi sırasıyla kimdir?",
    "opts": [
      "Malik — intifa hakkı sahibi — malik gibi tasarruf eden",
      "Kiracı — malik — intifa hakkı sahibi",
      "İntifa hakkı sahibi — kiracı — malik",
      "Malik — oturma hakkı sahibi — taşınmazı fiilen kullanan kiracı",
      "Yalnızca tapu kütüğünde malik görünen kişi; başka hiç kimse mükellef olamaz"
    ],
    "ans": 0,
    "exp": "EVK m.3 ve m.13'e göre emlak vergisinin mükellefi sırasıyla malik, varsa intifa hakkı sahibi, her ikisi de yoksa taşınmaza malik gibi tasarruf edendir. Kiracı hiçbir hâlde emlak vergisinin mükellefi değildir.",
    "wrongExps": [
      null,
      "Kiracı emlak vergisinin mükellefi olamaz.",
      "Mükellefiyet sıralamasında malik birincildir ve kiracı mükellef değildir.",
      "Kiracı mükellef değildir; malik varsa intifa hakkı sahibi mükellef olur.",
      "İntifa hakkı varsa intifa hakkı sahibi, ikisi de yoksa malik gibi tasarruf eden mükellef olur."
    ],
    "tip": "Emlak vergisi mükellefi sırası: Malik > İntifa hakkı sahibi > Malik gibi tasarruf eden (Kiracı ASLA değil!).",
    "lawRef": "1319 sayılı EVK m.3, m.13",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "1319 sayılı Emlak Vergisi Kanunu m.3, m.13"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch14_mukellef",
    "groupId": "k_ch14_mukellef",
    "pastPattern": true,
    "origin": "batch_5"
  },
  {
    "id": "b5_19",
    "ch": 14,
    "subtopic": "Bina/Arsa/Arazi Vergisi Oranları ve Büyükşehir Katı",
    "diff": "orta",
    "type": "istisna",
    "q": "1319 sayılı Emlak Vergisi Kanunu m.2 uyarınca aşağıdakilerden hangisi bina vergisinin konusuna giren 'bina' terimi kapsamında sayılmaz?",
    "opts": [
      "Su üzerinde kazıklar üzerine kurulmuş sabit ahşap iskele binası",
      "Kat Mülkiyeti Kanunu'na göre oluşturulmuş bağımsız bölüm",
      "Çelik konstrüksiyonla karada inşa edilmiş sabit depo",
      "Nakil vasıtalarına takılıp çekilebilen seyyar ev (karavan)",
      "Taş ve tuğladan yapılmış sabit bağ evi"
    ],
    "ans": 3,
    "exp": "EVK m.2 uyarınca bina tabiri, yapıldığı madde ne olursa olsun gerek karada gerek su üzerindeki sabit inşaatın hepsini (kat mülkiyeti bağımsız bölümleri dâhil) kapsar; ancak yüzer havuzlar, yüzer evler, çadırlar ve nakil vasıtalarına takılıp çekilebilen seyyar evler bina sayılmaz.",
    "wrongExps": [
      "Su üzerindeki sabit inşaatlar EVK m.2'ye göre bina sayılır.",
      "Kat Mülkiyeti Kanunu'na göre bağımsız bölümler bina kapsamındadır.",
      "Yapıldığı madde ne olursa olsun karadaki sabit inşaatlar binadır.",
      null,
      "Sabit bağ evi, yapıldığı maddeye bakılmaksızın bina terimine girer."
    ],
    "tip": "EVK m.2: Karada/su üstünde SABİT inşaat = Bina; yüzer yapılar, çadırlar, seyyar evler = Bina DEĞİL.",
    "lawRef": "1319 sayılı EVK m.2",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "1319 sayılı Emlak Vergisi Kanunu m.2"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch14_bina_terimi",
    "groupId": "k_ch14_bina_terimi",
    "pastPattern": true,
    "origin": "batch_5"
  },
  {
    "id": "b5_20",
    "ch": 14,
    "subtopic": "Daimi ve Geçici Muaflıklar",
    "diff": "zor",
    "type": "istisna",
    "q": "1319 sayılı Emlak Vergisi Kanunu m.4 uyarınca aşağıdaki binalardan hangisinin bina vergisinden daimi olarak muaf tutulabilmesi için 'kiraya verilmemek şartı' aranmaz?",
    "opts": [
      "Kamu yararına çalışan derneklere ait binalar",
      "Zirai istihsalde kullanılmak şartıyla makine ve alet depoları",
      "Dini hizmetlerin ifasına mahsus ve umuma açık bulunan ibadethaneler",
      "Belediyelerin yolcu taşıma işletme binaları ve kapalı durak yerleri",
      "Karşılıklı olmak şartıyla yabancı devletlere ait elçilik binaları"
    ],
    "ans": 3,
    "exp": "EVK m.4'ün parantez içi hükmü gereğince m.4/(a), (b) ve (s) bentlerinde yazılı binalar için 'kiraya verilmemek şartı' aranmaz. Belediyelerin yolcu taşıma işletme binaları ile köylerin soğuk hava işletme binaları m.4/(b) kapsamında olduğundan kiraya verilse dahi muaftır.",
    "wrongExps": [
      "Kamu yararına çalışan dernek binaları (m.4/e) kiraya verilmemek şartıyla daimi muaftır.",
      "Zirai istihsalde kullanılan depolar (m.4/h) kiraya verilmemek şartına tabidir.",
      "İbadethaneler (m.4/c) için maddenin genel 'kiraya verilmemek' şartı geçerlidir.",
      null,
      "Yabancı devlet elçilik binaları (m.4/ö) kiraya verilmemek ve karşılıklılık şartına tabidir."
    ],
    "tip": "EVK m.4 kiraya verilmemek şartı ARANMAYANLAR: (a) Devlet/belediye/üniversite binaları, (b) Belediye yolcu taşıma & köy soğuk hava deposu, (s) Belediye/mücavir alan dışı binalar.",
    "lawRef": "1319 sayılı EVK m.4",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "1319 sayılı Emlak Vergisi Kanunu m.4"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch14_daimi_muaflık",
    "groupId": "k_ch14_daimi_muaflık",
    "pastPattern": true,
    "origin": "batch_5"
  },
  {
    "id": "b5_21",
    "ch": 14,
    "subtopic": "Daimi ve Geçici Muaflıklar",
    "diff": "orta",
    "type": "olumsuz",
    "q": "1319 sayılı Emlak Vergisi Kanunu m.14 uyarınca arazi (ve arsa) vergisinden daimi olarak muaf tutulan taşınmazlar hakkında aşağıdakilerden hangisi yanlıştır?",
    "opts": [
      "Umuma tahsisli mezarlıklar arazi vergisinden daimi muaftır.",
      "Belediye ve mücavir alan sınırları içinde bulunan ve belediyeye ait araziler kiraya verilmemek şartı aranmaksızın muaftır.",
      "Toplu Konut İdaresi Başkanlığına (TOKİ) ait arsa ve araziler daimi muafiyet kapsamındadır.",
      "Bir mükellefin bir belediye sınırları içindeki tüm arsalarının toplam vergi değerinin 10.000 TL'si vergiden istisnadır.",
      "Karşılıklılık şartıyla yabancı devletlerin elçiliklerine tahsisli araziler daimi muaftır."
    ],
    "ans": 3,
    "exp": "EVK m.16'daki 10.000 TL'lik istisna yalnızca ARAZİLER için geçerlidir; ARSAlar bu istisnadan yararlanamaz! Dolayısıyla arsaların 10.000 TL'sinin istisna olduğu ifadesi yanlıştır.",
    "wrongExps": [
      "EVK m.14/c uyarınca mezarlıklar arazi vergisinden daimi muaftır.",
      "EVK m.14/a uyarınca belediyelere ait araziler daimi muaftır.",
      "TOKİ'ye ait arsa ve araziler ilgili mevzuat ve EVK m.14 uyarınca daimi muafiyet kapsamındadır.",
      null,
      "EVK m.14/e uyarınca karşılıklılık şartıyla yabancı devlet elçilik arazileri muaftır."
    ],
    "tip": "EVK m.16 tuzağı: 10.000 TL istisna sadece ARAZİ için geçerlidir, ARSA için uygulanmaz!",
    "lawRef": "1319 sayılı EVK m.14, m.16",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "1319 sayılı Emlak Vergisi Kanunu m.14, m.16"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch14_arazi_muaflık",
    "groupId": "k_ch14_arazi_muaflık",
    "pastPattern": true,
    "origin": "batch_5"
  },
  {
    "id": "b5_22",
    "ch": 14,
    "subtopic": "Daimi ve Geçici Muaflıklar",
    "diff": "orta",
    "type": "sure",
    "q": "1319 sayılı Emlak Vergisi Kanunu m.5 uyarınca geçici bina vergisi muaflık sürelerine ilişkin aşağıdaki eşleştirmelerden hangisi yanlıştır?",
    "opts": [
      "Yeni inşa edilen mesken binalarının vergi değerinin 1/4'ü — 5 yıl",
      "Doğal afet nedeniyle yıkılan binaların yerine 5 yıl içinde yapılan binalar — 10 yıl",
      "Turizm Endüstrisini Teşvik Kanunu kapsamındaki turizm belgeli tesisler — 5 yıl",
      "Fuar, sergi ve panayır yerlerinde inşa edilen binalar — Bu yerlerin açık bulundukları sürece",
      "Yatırım Teşvik Belgesi kapsamında inşa edilen sanayi binaları — 15 yıl"
    ],
    "ans": 4,
    "exp": "EVK m.5/g uyarınca Yatırım Teşvik Belgesi kapsamında inşa edilen binaların geçici muafiyet süresi 15 yıl değil, inşalarının sona erdiği tarihi takip eden bütçe yılından itibaren 5 yıldır.",
    "wrongExps": [
      "EVK m.5/a uyarınca yeni meskenlerin vergi değerinin 1/4'ü 5 yıl süreyle geçici muaftır.",
      "EVK m.5/e uyarınca doğal afet sonrası 5 yıl içinde yapılan binalar 10 yıl süreyle geçici muaftır.",
      "EVK m.5/b uyarınca turizm müessesesi belgeli tesisler 5 yıl geçici muaftır.",
      "EVK m.5/c uyarınca fuar, sergi ve panayır binaları açık bulundukları zamanlara münhasır olarak muaftır.",
      null
    ],
    "tip": "Geçici bina muaflıkları: Yeni mesken (1/4) 5 yıl, Turizm 5 yıl, Yatırım Teşvik 5 yıl, Doğal afet 10 yıl, Fuar açık kaldığı sürece.",
    "lawRef": "1319 sayılı EVK m.5",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "1319 sayılı Emlak Vergisi Kanunu m.5"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch14_gecici_muaflık",
    "groupId": "k_ch14_gecici_muaflık",
    "pastPattern": true,
    "origin": "batch_5"
  },
  {
    "id": "b5_23",
    "ch": 14,
    "subtopic": "Bina/Arsa/Arazi Vergisi Oranları ve Büyükşehir Katı",
    "diff": "kolay",
    "type": "oran",
    "q": "1319 sayılı Emlak Vergisi Kanunu m.8 ve m.18 uyarınca büyükşehir belediyesi sınırları ve mücavir alanları içinde uygulanan (artırımlı) emlak vergisi oranları mesken, diğer binalar (işyeri), arazi ve arsa için sırasıyla binde kaçtır?",
    "opts": [
      "‰1 — ‰2 — ‰1 — ‰3",
      "‰3 — ‰6 — ‰2 — ‰6",
      "‰2 — ‰3 — ‰1 — ‰6",
      "‰1 — ‰4 — ‰2 — ‰4",
      "‰2 — ‰4 — ‰2 — ‰6"
    ],
    "ans": 4,
    "exp": "EVK m.8 ve m.18 uyarınca normal oranlar mesken ‰1, işyeri ‰2, arazi ‰1, arsa ‰3'tür. Büyükşehir belediyesi sınırları ve mücavir alanlarında bu oranlar %100 artırımlı (2 kat) uygulanır: mesken ‰2, işyeri ‰4, arazi ‰2, arsa ‰6.",
    "wrongExps": [
      "Bunlar büyükşehir dışındaki normal emlak vergisi oranlarıdır.",
      "Büyükşehirde mesken ‰2, işyeri ‰4'tür.",
      "Büyükşehirde işyeri ‰4, arazi ‰2'dir.",
      "Büyükşehirde mesken ‰2, arsa ‰6'dır.",
      null
    ],
    "tip": "Normal: Mesken 1, İşyeri 2, Arazi 1, Arsa 3 (binde). Büyükşehirde hepsi x2: 2-4-2-6!",
    "lawRef": "1319 sayılı EVK m.8, m.18",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "1319 sayılı Emlak Vergisi Kanunu m.8, m.18"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch14_oranlar",
    "groupId": "k_ch14_oranlar",
    "pastPattern": true,
    "origin": "batch_5"
  },
  {
    "id": "b5_24",
    "ch": 14,
    "subtopic": "Bina/Arsa/Arazi Vergisi Oranları ve Büyükşehir Katı",
    "diff": "orta",
    "type": "hesaplama",
    "q": "Büyükşehir belediyesi sınırları içinde yer alan bir ilçede mükellef T'nin vergi değeri 4.000.000 TL olan bir arsası ile vergi değeri 2.500.000 TL olan bir işyeri bulunmaktadır. Mükellef T'nin bu taşınmazlar için ödeyeceği yıllık toplam emlak vergisi kaç TL'dir?",
    "opts": [
      "17.000 TL",
      "24.000 TL",
      "29.000 TL",
      "34.000 TL",
      "40.000 TL"
    ],
    "ans": 3,
    "exp": "Büyükşehir sınırları içinde oranlar %100 artırımlı uygulanır: Arsa (‰6) = 4.000.000 × 0,006 = 24.000 TL; İşyeri (‰4) = 2.500.000 × 0,004 = 10.000 TL. Yıllık toplam emlak vergisi = 24.000 + 10.000 = 34.000 TL'dir.",
    "wrongExps": [
      "17.000 TL, büyükşehir artırımı yapılmadan normal oranlarla (‰3 ve ‰2) hesaplanan tutardır.",
      "24.000 TL yalnızca arsa vergisi olup işyeri vergisi eklenmemiştir.",
      "29.000 TL, işyerine büyükşehir dışı ‰2 oranı uygulanarak yapılan hatalı toplamadır.",
      null,
      "40.000 TL, her iki taşınmaza da ‰6 uygulanması veya hatalı çarpım sonucudur."
    ],
    "tip": "Hesaplamada önce ilin büyükşehir olup olmadığına bak: Büyükşehirde Arsa ‰6, İşyeri ‰4, Mesken ‰2, Arazi ‰2.",
    "lawRef": "1319 sayılı EVK m.8, m.18",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "1319 sayılı Emlak Vergisi Kanunu m.8, m.18"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch14_hesap_emlak",
    "groupId": "k_ch14_hesap_emlak",
    "pastPattern": true,
    "origin": "batch_5"
  },
  {
    "id": "b5_25",
    "ch": 14,
    "subtopic": "Bina/Arsa/Arazi Vergisi Oranları ve Büyükşehir Katı",
    "diff": "zor",
    "type": "hesaplama",
    "q": "Büyükşehir statüsünde OLMAYAN bir ilde bulunan ve vergi değeri 3.000.000 TL olan bir işyeri ile vergi değeri 2.000.000 TL olan bir meskenin (sıfır oran şartları yok) yıllık toplam emlak vergisi kaç TL'dir?",
    "opts": [
      "6.000 TL",
      "10.000 TL",
      "12.000 TL",
      "16.000 TL",
      "8.000 TL"
    ],
    "ans": 4,
    "exp": "Büyükşehir olmayan ilde normal oranlar uygulanır: İşyeri (‰2) = 3.000.000 × 0,002 = 6.000 TL; Mesken (‰1) = 2.000.000 × 0,001 = 2.000 TL. Toplam yıllık emlak vergisi = 6.000 + 2.000 = 8.000 TL'dir.",
    "wrongExps": [
      "6.000 TL yalnızca işyerinin vergisidir; mesken vergisi (2.000 TL) eklenmemiştir.",
      "10.000 TL, meskene işyeri oranı (‰2) uygulanarak yapılan hatalı hesaplamadır.",
      "12.000 TL, işyerine büyükşehir oranı (‰4) uygulanarak bulunmuştur.",
      "16.000 TL, her iki taşınmaza da büyükşehir katı uygulanmasıyla elde edilen tutardır.",
      null
    ],
    "tip": "Soru kökünde 'büyükşehir OLMAYAN' ifadesine dikkat: Normal oranlar (Mesken ‰1, İşyeri ‰2).",
    "lawRef": "1319 sayılı EVK m.8",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "1319 sayılı Emlak Vergisi Kanunu m.8"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch14_hesap_emlak",
    "groupId": "k_ch14_hesap_emlak",
    "pastPattern": false,
    "origin": "batch_5"
  },
  {
    "id": "b5_26",
    "ch": 14,
    "subtopic": "Daimi ve Geçici Muaflıklar",
    "diff": "orta",
    "type": "vaka",
    "q": "1319 sayılı EVK m.8/2 uyarınca indirimli (sıfır) bina vergisi oranı uygulamasından aşağıdaki mükelleflerden hangisi yararlanabilir?",
    "opts": [
      "Sadece SGK emekli aylığı alan ve Türkiye'de brüt 220 m² büyüklüğünde tek meskeni bulunan kişi",
      "Hiçbir geliri olmayan ancak Türkiye'de her biri 90 m² olan iki ayrı meskeni bulunan kişi",
      "Sadece SGK emekli aylığı alan ve yılda yalnızca yaz aylarında kullandığı 100 m² tek yazlığı bulunan kişi",
      "Özel bir bankada maaşlı çalışan ve brüt 120 m² tek meskeni bulunan kişi",
      "Sadece SGK emekli aylığı alan ve Türkiye'de brüt 160 m² büyüklüğünde tek meskeni bulunan kişi"
    ],
    "ans": 4,
    "exp": "EVK m.8/2 uyarınca hiçbir geliri olmadığını belgeleyenler, gelirleri münhasıran SGK aylığından ibaret olanlar, gaziler, engelliler, şehitlerin dul ve yetimleri Türkiye sınırları içinde brüt 200 m²'yi geçmeyen tek meskenleri için indirimli (sıfır) bina vergisi oranından yararlanır.",
    "wrongExps": [
      "Brüt 200 m² sınırı aşıldığından (220 m²) sıfır oran uygulanamaz.",
      "Tek mesken şartı ihlal edildiğinden iki meskeni bulunan kişi hiçbir meskeni için sıfır orandan yararlanamaz.",
      "Muayyen zamanlarda dinlenme amacıyla kullanılan yazlık konutlarda sıfır oran uygulanmaz.",
      "Aktif ücret geliri olanlar (engelli/gazi/şehit yakını değilse) sıfır oran kapsamına girmez.",
      null
    ],
    "tip": "Sıfır oran: Brüt ≤200 m² + TEK mesken + (gelirsiz / sadece SGK aylığı / engelli / gazi / şehit dul-yetimi). Yazlık hariç!",
    "lawRef": "1319 sayılı EVK m.8/2",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "1319 sayılı Emlak Vergisi Kanunu m.8/2"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch14_sifir_oran",
    "groupId": "k_ch14_sifir_oran",
    "pastPattern": true,
    "origin": "batch_5"
  },
  {
    "id": "b5_27",
    "ch": 14,
    "subtopic": "Tadil Sebepleri, Ödeme ve Değerli Konut Vergisi (DKV)",
    "diff": "zor",
    "type": "vaka",
    "q": "Bir mükellef, 15 Kasım 2026 tarihinde yeni bir konut satın almıştır. 1319 sayılı Emlak Vergisi Kanunu m.23 uyarınca bu mükellefin ilgili belediyeye emlak vergisi bildirimini en geç ne zamana kadar vermesi gerekir?",
    "opts": [
      "31 Aralık 2026 tarihine kadar",
      "15 Aralık 2026 tarihine kadar",
      "20 Şubat 2027 tarihine kadar",
      "31 Mayıs 2027 tarihine kadar",
      "15 Şubat 2027 tarihine kadar"
    ],
    "ans": 4,
    "exp": "EVK m.23 uyarınca vergi değerini tadil eden sebeplerin (satın alma dâhil) bulunması hâlinde değişiklik bütçe yılı içinde bildirilir; ancak değişiklik bütçe yılının son üç ayı içinde (Ekim-Kasım-Aralık) gerçekleşmişse olayın vuku bulduğu tarihten itibaren 3 ay içinde bildirim verilir (15 Kasım + 3 ay = 15 Şubat).",
    "wrongExps": [
      "Bütçe yılının ilk 9 ayında alınan taşınmazlarda yıl sonuna kadar bildirim yapılır; son 3 ayda 3 aylık ek süre işler.",
      "1 aylık bildirim süresi EVK m.23'te yer almaz.",
      "20 Şubat, Değerli Konut Vergisi beyanname verme son günüdür.",
      "Mayıs sonu 1. taksit ödeme son günüdür, bildirim süresi değildir.",
      null
    ],
    "tip": "EVK m.23 bildirim: İlk 9 ayda -> yıl sonuna kadar; son 3 ayda (Ekim-Kasım-Aralık) -> olaydan itibaren 3 AY içinde!",
    "lawRef": "1319 sayılı EVK m.23, m.33",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "1319 sayılı Emlak Vergisi Kanunu m.23"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch14_bildirim",
    "groupId": "k_ch14_bildirim",
    "pastPattern": true,
    "origin": "batch_5"
  },
  {
    "id": "b5_28",
    "ch": 14,
    "subtopic": "Tadil Sebepleri, Ödeme ve Değerli Konut Vergisi (DKV)",
    "diff": "orta",
    "type": "sure",
    "q": "1319 sayılı Emlak Vergisi Kanunu m.30 uyarınca emlak vergisinin ödeme taksit dönemleri aşağıdakilerin hangisinde doğru verilmiştir?",
    "opts": [
      "Birinci taksit Mart, Nisan ve Mayıs aylarında; ikinci taksit Kasım ayı içinde",
      "Birinci taksit Şubat ayı içinde; ikinci taksit Ağustos ayı içinde",
      "Birinci taksit Mart ayı içinde; ikinci taksit Temmuz ayı içinde",
      "Birinci taksit Ocak ve Şubat aylarında; ikinci taksit Ekim ayı içinde",
      "Birinci taksit Nisan ayı içinde; ikinci taksit Aralık ayı içinde"
    ],
    "ans": 0,
    "exp": "EVK m.30 uyarınca emlak vergisi, birinci taksiti Mart, Nisan ve Mayıs aylarında, ikinci taksiti Kasım ayı içinde olmak üzere iki eşit taksitte ödenir.",
    "wrongExps": [
      null,
      "Şubat ve Ağustos taksitleri Değerli Konut Vergisi (DKV) ödeme dönemleridir.",
      "Mart ve Temmuz taksitleri Gelir Vergisi ödeme dönemleridir.",
      "Ocak-Şubat ve Ekim dönemleri Emlak Vergisi için geçerli değildir.",
      "Nisan ve Aralık dönemleri Emlak Vergisi taksit dönemleri değildir."
    ],
    "tip": "Taksit karşılaştırması: Emlak Vergisi (Mart-Nisan-Mayıs & Kasım) vs DKV (Şubat & Ağustos) vs GV (Mart & Temmuz).",
    "lawRef": "1319 sayılı EVK m.30",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "1319 sayılı Emlak Vergisi Kanunu m.30"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch14_odeme",
    "groupId": "k_ch14_odeme",
    "pastPattern": true,
    "origin": "batch_5"
  },
  {
    "id": "b5_29",
    "ch": 14,
    "subtopic": "Tadil Sebepleri, Ödeme ve Değerli Konut Vergisi (DKV)",
    "diff": "zor",
    "type": "oran",
    "q": "1319 sayılı Emlak Vergisi Kanunu m.30 uyarınca imar planında yeşil alan veya okul alanı olarak ayrılıp henüz imar programına alınmadığı için tasarrufu kanunlarla kısıtlanan bir arsanın emlak vergisi, kısıtlılık süresince hangi oranda tahsil ve tecil edilir?",
    "opts": [
      "Tamamı (%100) tecil edilir, hiç vergi tahsil edilmez.",
      "1/4 oranında tahsil edilir, 3/4'ü terkin edilir.",
      "1/2 oranında tahsil edilir, 1/2'si tecil edilir.",
      "1/10 oranında tahsil edilir, 9/10'u tecil edilir.",
      "1/5 oranında tahsil edilir, 4/5'i tecil edilir."
    ],
    "ans": 3,
    "exp": "EVK m.30/son uyarınca kanunlar veya diğer kamu düzeni koyan mevzuatla tasarrufu kısıtlanan bina, arsa ve arazinin vergisi, kısıtlamanın devam ettiği sürece 1/10 oranında tahsil olunur; kalan 9/10'u tecil edilir. Taşınmaz satılır, kamulaştırılır veya bağışlanırsa zamanaşımına uğramamış tecilli kısım muaccel olur.",
    "wrongExps": [
      "Kısıtlılık tam muafiyet sağlamaz; 1/10 oranında tahsilat yapılır.",
      "1/4 oranı yeni mesken geçici muafiyet oranıdır, kısıtlılık oranı değildir.",
      "1/2 tahsilat oranı EVK'da öngörülmemiştir.",
      null,
      "1/5 oranı kısıtlılık için geçerli değildir."
    ],
    "tip": "Kısıtlılık (EVK m.30): 1/10 tahsil + 9/10 tecil (satış/kamulaştırmada zamanaşımına uğramamış 9/10 muaccel olur).",
    "lawRef": "1319 sayılı EVK m.30",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "1319 sayılı Emlak Vergisi Kanunu m.30"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch14_kisitlilik",
    "groupId": "k_ch14_kisitlilik",
    "pastPattern": true,
    "origin": "batch_5"
  },
  {
    "id": "b5_30",
    "ch": 14,
    "subtopic": "Tadil Sebepleri, Ödeme ve Değerli Konut Vergisi (DKV)",
    "diff": "zor",
    "type": "mevzuat",
    "q": "88 Seri No.lu Emlak Vergisi Kanunu Genel Tebliği uyarınca 2026 yılında uygulanacak Değerli Konut Vergisi (DKV) alt sınırı (matrah başlangıcı) kaç TL'dir?",
    "opts": [
      "12.880.000 TL",
      "15.709.000 TL",
      "17.711.000 TL",
      "22.500.000 TL",
      "26.567.000 TL"
    ],
    "ans": 2,
    "exp": "88 Seri No.lu EVK Genel Tebliği ile 2026 yılı için Değerli Konut Vergisi kapsamına girme alt sınırı 17.711.000 TL olarak belirlenmiştir. Bina vergi değeri bu tutarı aşan mesken nitelikli taşınmazlar DKV'ye tabidir.",
    "wrongExps": [
      "12.880.000 TL, 2024 yılı DKV alt sınırıdır.",
      "15.709.000 TL, 2025 yılı DKV alt sınırıdır.",
      null,
      "22.500.000 TL herhangi bir yılın DKV dilim eşiği değildir.",
      "26.567.000 TL, 2026 yılında ‰3 diliminin üst sınırıdır, alt sınır değildir."
    ],
    "tip": "2026 DKV alt sınırı (Seri No: 88): 17.711.000 TL! (2025: 15.709.000 TL idi — güncel yıla dikkat!)",
    "lawRef": "1319 sayılı EVK m.42, 44; EVK GT Seri No: 88 (2026)",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "1319 sayılı EVK m.42-44",
      "Emlak Vergisi Kanunu Genel Tebliği Seri No: 88"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch14_dkv_sinir",
    "groupId": "k_ch14_dkv_sinir",
    "pastPattern": true,
    "origin": "batch_5"
  },
  {
    "id": "b5_31",
    "ch": 14,
    "subtopic": "Tadil Sebepleri, Ödeme ve Değerli Konut Vergisi (DKV)",
    "diff": "zor",
    "type": "vaka",
    "q": "2026 yılında Türkiye sınırları içinde bina vergi değerleri sırasıyla 18.000.000 TL, 24.000.000 TL ve 32.000.000 TL olan üç adet mesken nitelikli taşınmazı bulunan mükellef A'nın Değerli Konut Vergisi (DKV) muafiyeti nasıl uygulanır?",
    "opts": [
      "Üç adet meskeni bulunduğu için hiçbir meskeni DKV muafiyetinden yararlanamaz.",
      "En yüksek değerli olan 32.000.000 TL'lik meskeni DKV'den muaf tutulur.",
      "Mükellef dilediği bir meskeni seçerek DKV muafiyetinden yararlandırabilir.",
      "En düşük değerli tek meskeni (18.000.000 TL) muaftır; diğer ikisi için DKV öder.",
      "Her üç mesken de 200 m²'den küçükse tamamı DKV'den muaftır."
    ],
    "ans": 3,
    "exp": "EVK m.46/b uyarınca Türkiye sınırları içinde mesken nitelikli tek taşınmazı olanlar muaf olduğu gibi, birden fazla mesken nitelikli taşınmazı bulunanların da DKV konusuna girenlerden en düşük değerli tek meskeni (intifa hakkına sahip olunanlar dâhil) DKV'den muaftır.",
    "wrongExps": [
      "Birden fazla meskeni olanlar da en düşük değerli tek meskenleri için muafiyetten yararlanır.",
      "Muafiyet en yüksek değerli değil, en düşük değerli tek mesken için uygulanır.",
      "Mükellefe seçim hakkı tanınmamıştır; kanun doğrudan en düşük değerli meskeni muaf tutar.",
      null,
      "200 m² şartı DKV'de değil, indirimli (sıfır) bina vergisi oranında (m.8/2) geçerlidir."
    ],
    "tip": "DKV muafiyeti (EVK m.46): Tek mesken muaf; çok meskende EN DÜŞÜK değerli 1 mesken muaf!",
    "lawRef": "1319 sayılı EVK m.46/b",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "1319 sayılı Emlak Vergisi Kanunu m.46"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch14_dkv_muaflık",
    "groupId": "k_ch14_dkv_muaflık",
    "pastPattern": true,
    "origin": "batch_5"
  },
  {
    "id": "b5_32",
    "ch": 14,
    "subtopic": "Tadil Sebepleri, Ödeme ve Değerli Konut Vergisi (DKV)",
    "diff": "zor",
    "type": "hesaplama",
    "q": "2026 yılı itibarıyla Değerli Konut Vergisi (DKV) kapsamına giren iki meskeni bulunan bir mükellefin düşük değerli meskeni muaf tutulduktan sonra, vergiye tabi diğer meskeninin bina vergi değeri 22.711.000 TL'dir. 88 Seri No.lu Tebliğe göre (2026 alt sınır: 17.711.000 TL; 26.567.000 TL'ye kadar aşan kısım ‰3) bu mesken için 2026 yılında ödenecek DKV tutarı kaç TL'dir?",
    "opts": [
      "15.000 TL",
      "68.133 TL",
      "30.000 TL",
      "50.000 TL",
      "26.568 TL"
    ],
    "ans": 0,
    "exp": "DKV'de matrah, taşınmazın toplam değeri değil alt sınırı aşan kısımdır: 22.711.000 - 17.711.000 = 5.000.000 TL. İlk dilim (17.711.000 – 26.567.000 TL arası) oranı ‰3 olduğundan ödenecek DKV = 5.000.000 × 0,003 = 15.000 TL'dir.",
    "wrongExps": [
      null,
      "68.133 TL, alt sınır düşülmeden tüm değer (22.711.000 × ‰3) üzerinden yapılan hatalı hesaplamadır.",
      "30.000 TL, ilk dilime ‰3 yerine ‰6 oranı uygulanmasıyla bulunmuştur.",
      "50.000 TL, ilk dilime ‰10 oranı uygulanmasıyla bulunmuştur.",
      "26.568 TL, ilk dilimin tamamı (26.567.000 TL) doldurulduğunda ödenen tutardır."
    ],
    "tip": "DKV hesabı artan oranlıdır: Sadece 17.711.000 TL'yi AŞAN kısım üzerinden dilim oranları (‰3 / ‰6 / ‰10) uygulanır!",
    "lawRef": "1319 sayılı EVK m.44; EVK GT Seri No: 88",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "1319 sayılı EVK m.44",
      "Emlak Vergisi Kanunu Genel Tebliği Seri No: 88"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch14_dkv_hesap",
    "groupId": "k_ch14_dkv_hesap",
    "pastPattern": false,
    "origin": "batch_5"
  },
  {
    "id": "b5_33",
    "ch": 14,
    "subtopic": "Tadil Sebepleri, Ödeme ve Değerli Konut Vergisi (DKV)",
    "diff": "orta",
    "type": "merci",
    "q": "Değerli Konut Vergisi (DKV) beyannamesinin verileceği süre, ödeme taksitleri ve verginin gelir aidiyeti hakkında aşağıdakilerden hangisi doğrudur?",
    "opts": [
      "Mart ayının 25. günü sonuna kadar ilgili belediyeye beyan edilir; belediye bütçesi geliridir.",
      "Şubat ayının 20. günü sonuna kadar vergi dairesine beyan edilir; gelirinin yarısı belediyeye, yarısı genel bütçeye aktarılır.",
      "Şubat ayının son gününe kadar ilgili belediyeye beyan edilir; Mart-Mayıs ve Kasım aylarında ödenir.",
      "Ocak ayının 20. günü sonuna kadar vergi dairesine beyan edilir; tek taksitte ödenir ve büyükşehir belediyesi geliridir.",
      "20 Şubat sonuna kadar vergi dairesine beyan edilir; Şubat ve Ağustos taksitleriyle genel bütçeye ödenir."
    ],
    "ans": 4,
    "exp": "EVK m.47 ve m.48 uyarınca DKV beyannamesi izleyen yılın Şubat ayının 20. günü sonuna kadar taşınmazın bulunduğu yerdeki yetkili vergi dairesine (GİB) verilir; Şubat ve Ağustos aylarının sonuna kadar 2 eşit taksitte ödenir ve genel bütçe geliridir.",
    "wrongExps": [
      "DKV belediyeye değil vergi dairesine beyan edilir ve genel bütçe geliridir.",
      "DKV'nin tamamı genel bütçe geliridir; belediyelere pay aktarılmaz.",
      "Beyan son günü 20 Şubat'tır; Mart-Mayıs ve Kasım taksitleri emlak vergisine aittir.",
      "Beyan Ocak 20 değil Şubat 20'dir; tek taksit değil iki taksittir ve büyükşehir geliri değildir.",
      null
    ],
    "tip": "DKV özet: Beyan 20 Şubat (Vergi Dairesi), ödeme Şubat & Ağustos (2 taksit), gelir = GENEL BÜTÇE!",
    "lawRef": "1319 sayılı EVK m.47, m.48",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "1319 sayılı Emlak Vergisi Kanunu m.47-48"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch14_dkv_beyan",
    "groupId": "k_ch14_dkv_beyan",
    "pastPattern": true,
    "origin": "batch_5"
  },
  {
    "id": "b5_34",
    "ch": 15,
    "subtopic": "Değer Artış Kazancı",
    "diff": "kolay",
    "type": "sure",
    "q": "193 sayılı Gelir Vergisi Kanunu Mükerrer m.80/6 uyarınca ivazsız iktisaplar hariç olmak üzere, gerçek kişilerin edindikleri gayrimenkulleri iktisap tarihinden başlayarak kaç yıl içinde elden çıkarmalarından doğan kazançlar değer artış kazancı sayılır ve 2026 yılı istisna tutarı (Seri No: 332) kaç TL'dir?",
    "opts": [
      "4 yıl — 120.000 TL",
      "5 yıl — 120.000 TL",
      "5 yıl — 150.000 TL",
      "2 yıl — 150.000 TL",
      "5 yıl — 58.000 TL"
    ],
    "ans": 2,
    "exp": "GVK Mük. m.80/6 uyarınca gayrimenkullerin iktisap tarihinden başlayarak 5 tam yıl içinde elden çıkarılmasından doğan kazançlar değer artış kazancıdır. 332 Seri No.lu GVK Genel Tebliği ile 2026 yılı değer artış kazancı istisnası 150.000 TL olarak belirlenmiştir.",
    "wrongExps": [
      "Süre 4 yıl değil 5 yıldır; 120.000 TL ise 2025 yılı istisnasıdır.",
      "120.000 TL, 2025 yılı istisnasıdır; 2026 yılı istisnası 150.000 TL'dir.",
      null,
      "2 yıl kurumlar vergisi/KDV aktifte tutma süresidir; gerçek kişi değer artış kazancı süresi 5 yıldır.",
      "58.000 TL, 2026 yılı değer artış kazancı değil mesken kira geliri (GMSİ) istisnasıdır."
    ],
    "tip": "Gerçek kişi Değer Artış Kazancı: 5 tam yıl + 2026 istisnası 150.000 TL (2025'te 120.000 TL idi).",
    "lawRef": "193 sayılı GVK Mük. m.80/6; GVK GT Seri No: 332",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "193 sayılı Gelir Vergisi Kanunu Mük. m.80",
      "GVK Genel Tebliği Seri No: 332"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch15_dak_temel",
    "groupId": "k_ch15_dak_temel",
    "pastPattern": true,
    "origin": "batch_5"
  },
  {
    "id": "b5_35",
    "ch": 15,
    "subtopic": "Değer Artış Kazancı",
    "diff": "orta",
    "type": "istisna",
    "q": "193 sayılı GVK Mükerrer m.80/6 uyarınca aşağıdakilerden hangisinin 5 yıl içinde satılmasından elde edilen kazanç değer artış kazancı kapsamında vergilendirilmez?",
    "opts": [
      "3 yıl önce banka kredisiyle satın alınan konutun satışı",
      "2 yıl önce trampa (takas) yoluyla edinilen arsanın satışı",
      "1 yıl önce mirastan ivazsız intikal eden dairenin tek seferde satışı",
      "4 yıl önce açık artırmadan ihale ile satın alınan dükkânın satışı",
      "3 yıl önce kat irtifakı tapusuyla bedel ödenerek alınan dairenin satışı"
    ],
    "ans": 2,
    "exp": "GVK Mük. m.80/6 parantez içi hükmü gereğince ivazsız olarak iktisap edilen (miras veya bağış yoluyla edinilen) gayrimenkullerin elden çıkarılmasından doğan kazançlar, 5 yıl içinde satılsa dahi değer artış kazancı olarak vergilendirilmez.",
    "wrongExps": [
      "Bedel karşılığı (ivazlı) satın alınan konutun 5 yıl içinde satışı değer artış kazancına tabidir.",
      "Trampa ivazlı bir iktisap olduğundan 5 yıl içinde satışta değer artış kazancı doğar.",
      null,
      "İhale ile satın alma ivazlı iktisaptır ve 5 yıl içinde satışta vergiye tabidir.",
      "Bedel ödenerek alınan kat irtifaklı dairenin 5 yıl içinde satışı değer artış kazancı oluşturur."
    ],
    "tip": "İvazsız iktisap (miras/bağış) -> 1 gün sonra bile satılsa Değer Artış Kazancı YOK!",
    "lawRef": "193 sayılı GVK Mük. m.80/6",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "193 sayılı Gelir Vergisi Kanunu Mük. m.80/6"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch15_ivazsiz",
    "groupId": "k_ch15_ivazsiz",
    "pastPattern": true,
    "origin": "batch_5"
  },
  {
    "id": "b5_36",
    "ch": 15,
    "subtopic": "Değer Artış Kazancı",
    "diff": "zor",
    "type": "hesaplama",
    "q": "Gerçek kişi M, 2023 yılında 2.000.000 TL'ye satın aldığı konutu 2026 yılında 4.000.000 TL'ye satmış ve satış sırasında kendi payına düşen 80.000 TL tapu harcını ödemiştir. Alıştan bir önceki ay Yİ-ÜFE endeksi 1.000, satıştan bir önceki ay Yİ-ÜFE endeksi 1.500 olduğuna göre (2026 istisnası: 150.000 TL), M'nin gelir vergisine tabi değer artış kazancı matrahı kaç TL'dir?",
    "opts": [
      "770.000 TL",
      "920.000 TL",
      "850.000 TL",
      "1.770.000 TL",
      "1.850.000 TL"
    ],
    "ans": 0,
    "exp": "1) Yİ-ÜFE artış oranı = (1.500 - 1.000) / 1.000 = %50 ≥ %10 olduğundan endeksleme yapılır. 2) Endekslenmiş maliyet = 2.000.000 × (1.500 / 1.000) = 3.000.000 TL. 3) Safi değer artışı = 4.000.000 - 3.000.000 - 80.000 (satış harcı) = 920.000 TL. 4) 2026 istisnası düşülür: 920.000 - 150.000 = 770.000 TL.",
    "wrongExps": [
      null,
      "920.000 TL, 2026 yılı 150.000 TL istisnası düşülmeden önceki safi değer artışıdır.",
      "850.000 TL, satıcının ödediği 80.000 TL tapu harcı gider olarak düşülmeden bulunan tutardır.",
      "1.770.000 TL, maliyet bedeline Yİ-ÜFE endekslemesi yapılmadan hesaplanan tutardır.",
      "1.850.000 TL, hem endeksleme hem de tapu harcı gideri ihmal edilerek bulunmuştur."
    ],
    "tip": "Değer Artış Kazancı adımları: (1) ÜFE ≥%10 ise maliyeti endeksle -> (2) Satış - Endeksli Maliyet - Satış Harç/Gideri -> (3) 150.000 TL istisnayı düş!",
    "lawRef": "193 sayılı GVK Mük. m.80, Mük. m.81; Seri No: 332",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "193 sayılı GVK Mük. m.81",
      "GVK Genel Tebliği Seri No: 332"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch15_ufe_hesap",
    "groupId": "k_ch15_ufe_hesap",
    "pastPattern": true,
    "origin": "batch_5"
  },
  {
    "id": "b5_37",
    "ch": 15,
    "subtopic": "Değer Artış Kazancı",
    "diff": "zor",
    "type": "hesaplama",
    "q": "Gerçek kişi N, 2025 yılında 3.000.000 TL'ye satın aldığı arsayı 2026 yılında 3.600.000 TL'ye satmıştır (satış gideri ihmal). Alıştan bir önceki ay Yİ-ÜFE endeksi 2.500, satıştan bir önceki ay Yİ-ÜFE endeksi 2.700'dür. 2026 yılı istisnası 150.000 TL olduğuna göre, N'nin vergiye tabi değer artış kazancı matrahı kaç TL'dir?",
    "opts": [
      "210.000 TL",
      "360.000 TL",
      "450.000 TL",
      "600.000 TL",
      "300.000 TL"
    ],
    "ans": 2,
    "exp": "Yİ-ÜFE artış oranı = (2.700 - 2.500) / 2.500 = 200 / 2.500 = %8'dir. GVK Mük. m.81/son uyarınca endeksleme yapılabilmesi için artış oranının %10 veya üzerinde olması şarttır; %8 < %10 olduğundan endeksleme YAPILMAZ! Safi kazanç = 3.600.000 - 3.000.000 = 600.000 TL; istisna düşülünce matrah = 600.000 - 150.000 = 450.000 TL'dir.",
    "wrongExps": [
      "210.000 TL, %8 artışla hatalı şekilde endeksleme (3.240.000 TL) yapılarak bulunan tutardır.",
      "360.000 TL, hatalı endeksleme yapılıp istisna düşülmeden elde edilen sonuçtur.",
      null,
      "600.000 TL, 150.000 TL'lik 2026 istisnası düşülmeden önceki brüt kârdır.",
      "300.000 TL, maliyetin %5 oranında artırılması gibi kanunda olmayan bir varsayımla elde edilir."
    ],
    "tip": "GVK Mük. m.81 tuzağı: Yİ-ÜFE artışı %10'un ALTINDAYSA (örn. %8) endeksleme ASLA yapılmaz!",
    "lawRef": "193 sayılı GVK Mük. m.81/son",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "193 sayılı Gelir Vergisi Kanunu Mük. m.81"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch15_ufe_esik",
    "groupId": "k_ch15_ufe_esik",
    "pastPattern": true,
    "origin": "batch_5"
  },
  {
    "id": "b5_38",
    "ch": 15,
    "subtopic": "Değer Artış Kazancı",
    "diff": "zor",
    "type": "vaka",
    "q": "Gerçek kişi S, 2018 yılında satın aldığı büyük bir araziyi 2021 yılında (iktisaptan 3 yıl sonra) parselleyerek 12 imar parseline ayırmış; bu parselleri ise 2026 yılında (iktisaptan 8 yıl sonra) satmıştır. 193 sayılı GVK m.37/6 uyarınca bu satıştan elde edilen kazancın vergisel niteliği nedir?",
    "opts": [
      "5 tam yıl geçtiği için tamamen gelir vergisinden istisnadır.",
      "Değer artış kazancı olarak vergilendirilir ve 150.000 TL istisna uygulanır.",
      "5 yıl içinde parsellendiği için daha sonra satılsa da ticari kazançtır.",
      "Arızi kazanç olarak beyan edilir.",
      "Gayrimenkul sermaye iradı kapsamında değerlendirilir."
    ],
    "ans": 2,
    "exp": "GVK m.37/6 uyarınca satın alınan veya trampa suretiyle iktisap olunan arazinin iktisap tarihinden itibaren 5 yıl içinde parsellenerek bu müddet içinde veya daha sonraki yıllarda kısmen veya tamamen satılmasından elde edilen kazançlar ticari kazançtır.",
    "wrongExps": [
      "5 yıl içinde parselasyon yapıldığı için 5 yıl sonra satılması vergi istisnası sağlamaz.",
      "Bu durum değer artış kazancı değil, kanunen doğrudan ticari kazançtır.",
      null,
      "Arızi kazanç, süreklilik taşımayan faaliyetler içindir; m.37/6 açıkça ticari kazanç hükmü koyar.",
      "GMSİ kira gelirleri içindir, taşınmaz satış kazançlarını kapsamaz."
    ],
    "tip": "GVK m.37/6: Arazi iktisaptan itibaren 5 yıl içinde PARSELLENİRSE, 10 yıl sonra satılsa bile TİCARİ KAZANÇTIR!",
    "lawRef": "193 sayılı GVK m.37/6",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "193 sayılı Gelir Vergisi Kanunu m.37/6"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch15_ticari_parsel",
    "groupId": "k_ch15_ticari_parsel",
    "pastPattern": true,
    "origin": "batch_5"
  },
  {
    "id": "b5_39",
    "ch": 15,
    "subtopic": "Değer Artış Kazancı",
    "diff": "orta",
    "type": "karsilastirma",
    "q": "Gerçek kişilerin gayrimenkul alım-satım kazançlarının 'ticari kazanç' mı yoksa 'değer artış kazancı' mı sayılacağının tespitinde aşağıdakilerden hangisi ticari kazanç göstergesi olarak kabul edilir?",
    "opts": [
      "Kişisel ihtiyaç için 3 yıl önce alınan tek konutun başka bir semtten ev almak üzere satılması",
      "Bağış yoluyla edinilen konutun 4 yıl sonra satılması",
      "Miras kalan bir tarlanın 2 yıl sonra tek seferde bir alıcıya satılması",
      "6 yıl önce satın alınan tek bir arsanın satılması",
      "Aynı yılda birden fazla veya arka arkaya yıllarda devamlı gayrimenkul satışı"
    ],
    "ans": 4,
    "exp": "GVK m.37/4 ve yerleşik uygulama uyarınca aynı yılda birden fazla veya arka arkaya yıllarda kazanç elde etme amacıyla devamlı gayrimenkul alım-satımı ticari faaliyet sayılır ve elde edilen kazanç ticari kazanç olarak vergilendirilir.",
    "wrongExps": [
      "Tek seferlik kişisel ihtiyaç satışı 5 yıl içinde olduğundan değer artış kazancıdır, ticari kazanç değildir.",
      "Bağış (ivazsız) yoluyla edinilen konutun tek seferde satışı vergiden istisnadır.",
      "Mirasla (ivazsız) edinilen tarlanın tek seferde satışı gelir vergisine tabi değildir.",
      "6 yıl sonra tek satışta 5 yıllık süre geçtiğinden değer artış kazancı da ticari kazanç da doğmaz.",
      null
    ],
    "tip": "Devamlılık (aynı yılda birden fazla / arka arkaya yıllarda satış) = Ticari Kazanç; tekil satış (≤5 yıl) = Değer Artış Kazancı.",
    "lawRef": "193 sayılı GVK m.37/4, Mük. m.80/6",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "193 sayılı GVK m.37/4",
      "76 sayılı GVK Sirküleri"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch15_ticari_ayrim",
    "groupId": "k_ch15_ticari_ayrim",
    "pastPattern": true,
    "origin": "batch_5"
  },
  {
    "id": "b5_40",
    "ch": 15,
    "subtopic": "Değer Artış Kazancı",
    "diff": "zor",
    "type": "vaka",
    "q": "76 sayılı Gelir Vergisi Sirküleri uyarınca, babasından miras yoluyla (ivazsız) intikal eden arsayı kat karşılığı inşaat sözleşmesiyle müteahhite verip karşılığında 3 adet daire alan gerçek kişi B'nin bu daireleri satmasına ilişkin aşağıdakilerden hangisi doğrudur?",
    "opts": [
      "Arsanın kat karşılığı verilmesi yeni bir ivazlı iktisap olduğundan tek bir dairenin satışı dahi değer artış kazancı doğurur.",
      "Mirasın ivazsız niteliği sürer; devamlılık yoksa değer artış kazancı doğmaz.",
      "Alınan dairelerin tamamı ne şekilde satılırsa satılsın mutlaka kurumlar vergisine tabidir.",
      "Kat karşılığı alınan dairelerde 5 yıllık süre dairelerin satış tarihinden itibaren başlar.",
      "Sadece ilk satılan daire istisna olup, ikinci daire her hâlde değer artış kazancı sayılır."
    ],
    "ans": 1,
    "exp": "76 sayılı GVK Sirkülerine göre ivazsız (miras/bağış) edinilen arsanın kat karşılığı müteahhite verilerek karşılığında bağımsız bölüm alınması hâlinde ivazsız iktisap niteliği devam ettiğinden, ticari kazanç şartları oluşmadıkça değer artış kazancı doğmaz.",
    "wrongExps": [
      "Satın alınan arsa için yeni iktisap sayılırken, mirasla edinilen arsada ivazsız nitelik korunur.",
      null,
      "Gerçek kişiler kurumlar vergisi mükellefi değildir.",
      "5 yıllık süre satış tarihinden değil, ivazlı iktisaplarda iktisap/iskân tarihinden başlar.",
      "İvazsız iktisapta değer artış kazancı doğmaz; çoklu satış devamlılık arz ederse ticari kazanç gündeme gelir."
    ],
    "tip": "76 sayılı GVK Sirküleri: Miras arsa -> kat karşılığı daire = İvazsız nitelik sürer, Değer Artış Kazancı YOK!",
    "lawRef": "193 sayılı GVK Mük. m.80/6; 76 sayılı GVK Sirküleri",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "76 sayılı Gelir Vergisi Sirküleri",
      "193 sayılı GVK Mük. m.80"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch15_kat_karsiligi",
    "groupId": "k_ch15_kat_karsiligi",
    "pastPattern": true,
    "origin": "batch_5"
  },
  {
    "id": "b5_41",
    "ch": 15,
    "subtopic": "Kurumlar Vergisi İstisnaları ve Beyan",
    "diff": "zor",
    "type": "mevzuat",
    "q": "5520 sayılı Kurumlar Vergisi Kanunu m.5/1-e ve Geçici m.16'nın güncel (2026) hükmüne göre, kurumların aktifinde en az 2 tam yıl süreyle tuttukları taşınmazların satışından doğan kazançlara ilişkin istisna uygulaması nasıldır?",
    "opts": [
      "15.07.2023 sonrası alınanlarda istisna yok; öncesi aktifte olanlarda %25 istisna vardır.",
      "İktisap tarihine bakılmaksızın tüm taşınmaz satış kazançlarının %50'si kurumlar vergisinden istisnadır.",
      "İktisap tarihine bakılmaksızın tüm taşınmaz satış kazançlarının %75'i kurumlar vergisinden istisnadır.",
      "15.07.2023 sonrası iktisap edilen taşınmazlarda %25, öncesi iktisap edilenlerde %50 istisna uygulanır.",
      "Taşınmaz ticaretiyle uğraşan şirketler dâhil tüm kurumlar %25 istisnadan yararlanır."
    ],
    "ans": 0,
    "exp": "7456 sayılı Kanun (15.07.2023) ile KVK m.5/1-e'deki genel taşınmaz satış kazancı istisnası yürürlükten kaldırılmıştır. 15.07.2023 sonrası alınan taşınmazlarda istisna yoktur; Geçici m.16 gereğince 15.07.2023 öncesi aktifte yer alan taşınmazlarda (2 tam yıl tutma şartıyla) istisna oranı %25 olarak uygulanır.",
    "wrongExps": [
      null,
      "%50 oranı 15.07.2023 öncesi eski orandı; güncel hâlde yeni taşınmazlarda istisna kaldırılmış, eskilerde %25'e indirilmiştir.",
      "%75 oranı çok daha eski dönemlere ait olup yürürlükten kalkmıştır.",
      "Tarihler ters verilmiştir; 15.07.2023 sonrasında istisna tamamen kalkmıştır.",
      "Taşınmaz ticareti ve kiralamasıyla uğraşanların bu amaçla ellerinde bulundurdukları taşınmazlar hiçbir dönemde istisna kapsamında olmamıştır."
    ],
    "tip": "KVK m.5/1-e taşınmaz kırılımı (15.07.2023): Öncesi aktifte -> %25; Sonrası alınan -> %0 (İstisna YOK)!",
    "lawRef": "5520 sayılı KVK m.5/1-e, Geçici m.16 (7456 s.K.)",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "5520 sayılı Kurumlar Vergisi Kanunu m.5/1-e, Geçici m.16",
      "7456 sayılı Kanun"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch15_kvk_tasinmaz",
    "groupId": "k_ch15_kvk_tasinmaz",
    "pastPattern": true,
    "origin": "batch_5"
  },
  {
    "id": "b5_42",
    "ch": 15,
    "subtopic": "Kurumlar Vergisi İstisnaları ve Beyan",
    "diff": "zor",
    "type": "oran",
    "q": "5520 sayılı KVK m.5/1-e'nin güncel hükmü uyarınca kurumların aktifinde en az 2 tam yıl süreyle bulunan iştirak hisselerinin satışından doğan kazançlarda uygulanan istisna oranı ve istisna kazancın pasifte özel bir fon hesabında tutulma süresi aşağıdakilerin hangisinde doğru verilmiştir?",
    "opts": [
      "%75 istisna — 3 yıl fon hesabında tutma",
      "%50 istisna — 5 yıl fon hesabında tutma",
      "%25 istisna — 5 yıl fon hesabında tutma",
      "%50 istisna — 2 yıl fon hesabında tutma",
      "%100 istisna — 5 yıl fon hesabında tutma"
    ],
    "ans": 1,
    "exp": "KVK m.5/1-e'nin güncel (9160 sayılı CBK ile değişik) hükmü uyarınca kurumların aktifinde en az 2 tam yıl süreyle bulunan iştirak hisselerinin satışından doğan kazançların %50'si kurumlar vergisinden istisnadır. İstisna edilen kazanç, satışın yapıldığı yılı izleyen 5. yılın sonuna kadar pasifte özel bir fon hesabında tutulmalıdır.",
    "wrongExps": [
      "İştirak hissesi istisna oranı %75'ten %50'ye indirilmiştir ve fon süresi 3 yıl değil 5 yıldır.",
      null,
      "%25 oranı iştirak hisseleri için değil, 15.07.2023 öncesi aktifte yer alan taşınmazlar içindir.",
      "2 yıl aktifte tutma ve bedelin tahsil süresidir; özel fon hesabında tutma süresi 5 yıldır.",
      "İştirak hissesi satış kazancı %100 değil %50 oranında istisnadır."
    ],
    "tip": "KVK m.5/1-e iştirak hissesi (güncel): 2 tam yıl aktif + %50 istisna + 2 yılda tahsil + 5 yıl özel fon hesabı!",
    "lawRef": "5520 sayılı KVK m.5/1-e (9160 sayılı CBK ile değişik)",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "5520 sayılı Kurumlar Vergisi Kanunu m.5/1-e",
      "9160 sayılı Cumhurbaşkanı Kararı"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch15_kvk_istirak",
    "groupId": "k_ch15_kvk_istirak",
    "pastPattern": true,
    "origin": "batch_5"
  },
  {
    "id": "b5_43",
    "ch": 15,
    "subtopic": "Kurumlar Vergisi İstisnaları ve Beyan",
    "diff": "orta",
    "type": "oran",
    "q": "5520 sayılı Kurumlar Vergisi Kanunu m.32 uyarınca genel kurumlar vergisi oranı ile bankalar, finansal kiralama, faktoring, sermaye piyasası ve sigorta şirketlerine uygulanan kurumlar vergisi oranı sırasıyla yüzde kaçtır?",
    "opts": [
      "%20 — %25",
      "%22 — %25",
      "%25 — %30",
      "%25 — %25",
      "%20 — %30"
    ],
    "ans": 2,
    "exp": "KVK m.32/1 uyarınca genel kurumlar vergisi oranı %25'tir. Bankalar, 6361 sayılı Kanun kapsamındaki şirketler, elektronik ödeme/para kuruluşları, yetkili döviz müesseseleri, varlık yönetim şirketleri, sermaye piyasası kurumları ile sigorta/reasürans ve emeklilik şirketlerinin kurum kazançları üzerinden %30 oranında alınır.",
    "wrongExps": [
      "%20 ve %25 eski oranlardır; 7456 sayılı Kanun ile %25 ve %30'a yükseltilmiştir.",
      "%22 eski geçici oran olup yürürlükte değildir.",
      null,
      "Finans/bankacılık ve sigorta kurumlarına genel oran olan %25 değil, %30 uygulanır.",
      "Genel kurumlar vergisi oranı %20 değil %25'tir."
    ],
    "tip": "KVK m.32 oranları: Genel %25 | Banka, finans, SPK kurumları, sigorta %30!",
    "lawRef": "5520 sayılı KVK m.32",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "5520 sayılı Kurumlar Vergisi Kanunu m.32"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch15_kvk_oran",
    "groupId": "k_ch15_kvk_oran",
    "pastPattern": true,
    "origin": "batch_5"
  },
  {
    "id": "b5_44",
    "ch": 15,
    "subtopic": "Kurumlar Vergisi İstisnaları ve Beyan",
    "diff": "orta",
    "type": "sure",
    "q": "5520 sayılı Kurumlar Vergisi Kanunu m.14 metnine göre kurumlar vergisi beyannamesi hesap döneminin kapandığı ayı izleyen hangi dönemde verilir ve 115 Sıra No.lu VUK Sirküleri uyarınca fiilî son beyan günü nedir?",
    "opts": [
      "3. ayın 1–25'i (Mart) — Fiilî son gün 31 Mart",
      "4. ayın 1–25'i (Nisan) — Fiilî son gün 30 Nisan",
      "4. ayın 1–15'i (Nisan) — Fiilî son gün 25 Nisan",
      "5. ayın 1–25'i (Mayıs) — Fiilî son gün 31 Mayıs",
      "2. ayın 1–20'si (Şubat) — Fiilî son gün 28 Şubat"
    ],
    "ans": 1,
    "exp": "KVK m.14/3 kanun metnine göre kurumlar vergisi beyannamesi hesap döneminin kapandığı ayı izleyen 4. ayın 1. gününden 25. günü akşamına kadar (1–25 Nisan) verilir; 115 Sıra No.lu VUK Sirküleri ile beyan ve ödeme süresi 4. ayın son gününe (30 Nisan) kadar kalıcı olarak uzatılmıştır.",
    "wrongExps": [
      "Mart ayı (1–25 Mart / 31 Mart) gelir vergisi beyannamesine aittir, kurumlar vergisine değil.",
      null,
      "KVK m.14 metninde 1–15 Nisan değil 1–25 Nisan yazılıdır.",
      "Mayıs ayı kurumlar vergisi beyan dönemi değildir.",
      "Şubat ayı DKV beyan dönemidir."
    ],
    "tip": "KV Beyanı: KVK m.14 metni 4. ayın 1–25'i (1–25 Nisan); VUK 115 Sirküler ile fiilî son gün 30 Nisan!",
    "lawRef": "5520 sayılı KVK m.14; VUK Sirküleri No: 115",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "5520 sayılı KVK m.14",
      "115 Sıra No.lu VUK Sirküleri"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch15_kvk_beyan",
    "groupId": "k_ch15_kvk_beyan",
    "pastPattern": true,
    "origin": "batch_5"
  },
  {
    "id": "b5_45",
    "ch": 15,
    "subtopic": "Kurumlar Vergisi İstisnaları ve Beyan",
    "diff": "zor",
    "type": "hesaplama",
    "q": "X A.Ş., 2020 yılında (15.07.2023 öncesi) 4.000.000 TL'ye aktife aldığı fabrika arsasını 2026 yılında 12.000.000 TL'ye satmış ve satış kazancının tamamını yasal şartlara uygun şekilde tahsil edip özel fon hesabına almıştır. Genel kurumlar vergisi oranı %25 olduğuna göre, X A.Ş.'nin bu satıştan doğan kurumlar vergisi tutarı kaç TL'dir?",
    "opts": [
      "1.000.000 TL",
      "1.500.000 TL",
      "2.000.000 TL",
      "500.000 TL",
      "1.800.000 TL"
    ],
    "ans": 1,
    "exp": "1) Satış kazancı = 12.000.000 - 4.000.000 = 8.000.000 TL. 2) Taşınmaz 15.07.2023 öncesi aktifte yer aldığı ve 2 tam yıldan fazla tutulduğu için Geçici m.16 uyarınca %25 istisna uygulanır: İstisna = 8.000.000 × %25 = 2.000.000 TL. 3) Vergiye tabi matrah = 8.000.000 - 2.000.000 = 6.000.000 TL. 4) Kurumlar vergisi (%25) = 6.000.000 × %25 = 1.500.000 TL.",
    "wrongExps": [
      "1.000.000 TL, eski %50 istisna oranı uygulanarak yapılan hatalı hesaplamadır.",
      null,
      "2.000.000 TL, hiç istisna uygulanmadan 8.000.000 TL'nin %25'i alınarak bulunmuştur.",
      "500.000 TL, eski %75 istisna oranı uygulanarak yapılan hatalı hesaplamadır.",
      "1.800.000 TL, matraha %30 finans kurumu oranı uygulanmasıyla elde edilmiştir."
    ],
    "tip": "15.07.2023 öncesi taşınmazda %25 istisna -> kalan %75 matrah × %25 KV = kazancın %18,75'i!",
    "lawRef": "5520 sayılı KVK Geçici m.16, m.32",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "5520 sayılı Kurumlar Vergisi Kanunu Geçici m.16, m.32"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch15_kvk_hesap",
    "groupId": "k_ch15_kvk_hesap",
    "pastPattern": false,
    "origin": "batch_5"
  },
  {
    "id": "b5_46",
    "ch": 15,
    "subtopic": "Taşınmaz Teslimlerinde KDV Oranları ve İstisnalar",
    "diff": "orta",
    "type": "oran",
    "q": "Güncel (2026) KDV oranları uyarınca; (I) 6306 sayılı Kanun kapsamındaki dönüşüm projelerinde net 150 m²'ye kadar konut teslimi, (II) arsa ve arazi teslimi, (III) işyeri (dükkân/ofis) teslimi için geçerli KDV oranları sırasıyla yüzde kaçtır?",
    "opts": [
      "%1 — %8 — %18",
      "%1 — %10 — %20",
      "%10 — %10 — %20",
      "%1 — %20 — %20",
      "%10 — %20 — %20"
    ],
    "ans": 1,
    "exp": "7346 sayılı CBK (10.07.2023 sonrası güncel oranlar) uyarınca 6306 kapsamındaki dönüşüm projelerinde net 150 m²'ye kadar konutlar %1, arsa ve arazi teslimleri %10, işyeri teslimleri %20 KDV'ye tabidir.",
    "wrongExps": [
      "%8 ve %18 eski KDV oranlarıdır; 10.07.2023'ten itibaren %10 ve %20 olarak uygulanmaktadır.",
      null,
      "6306 dönüşüm projelerindeki ≤150 m² konutlar %10 değil %1 KDV'ye tabidir.",
      "Arsa ve arazi teslimleri %20 değil %10 KDV'ye tabidir.",
      "Hem 6306 dönüşüm konutu (%1) hem de arsa/arazi (%10) oranları hatalıdır."
    ],
    "tip": "Güncel KDV (10.07.2023+): 6306 ≤150 m² & Kooperatif = %1 | Normal ≤150 m² & Arsa/Arazi = %10 | >150 m² aşan kısım & İşyeri = %20.",
    "lawRef": "3065 sayılı KDVK m.28; 7346 sayılı CBK",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "3065 sayılı KDV Kanunu",
      "7346 sayılı Cumhurbaşkanı Kararı"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch15_kdv_oran",
    "groupId": "k_ch15_kdv_oran",
    "pastPattern": true,
    "origin": "batch_5"
  },
  {
    "id": "b5_47",
    "ch": 15,
    "subtopic": "Taşınmaz Teslimlerinde KDV Oranları ve İstisnalar",
    "diff": "zor",
    "type": "hesaplama",
    "q": "6306 sayılı Kanun kapsamında OLMAYAN ve yapı ruhsatı 01.04.2022 tarihinden sonra alınmış bir projede net alanı 200 m² olan konut, müteahhit tarafından KDV hariç 6.000.000 TL bedelle satılmıştır. Güncel KDV oranlarına göre bu teslimde hesaplanacak toplam KDV kaç TL'dir?",
    "opts": [
      "600.000 TL",
      "1.200.000 TL",
      "750.000 TL",
      "900.000 TL",
      "450.000 TL"
    ],
    "ans": 2,
    "exp": "01.04.2022 sonrası ruhsatlı normal konutlarda kademeli KDV uygulanır: 150 m²'ye kadar kısım (%10) = (150/200) × 6.000.000 = 4.500.000 TL × %10 = 450.000 TL; 150 m²'yi aşan 50 m²'lik kısım (%20) = (50/200) × 6.000.000 = 1.500.000 TL × %20 = 300.000 TL. Toplam KDV = 450.000 + 300.000 = 750.000 TL'dir.",
    "wrongExps": [
      "600.000 TL, tamamına %10 uygulanması hâlinde bulunur; 150 m²'yi aşan kısım %20'ye tabidir.",
      "1.200.000 TL, tamamına %20 uygulanması hâlinde bulunur; güncel sistemde ilk 150 m² %10'a tabidir.",
      null,
      "900.000 TL, ortalama %15 gibi hatalı bir oran varsayımıyla elde edilir.",
      "450.000 TL yalnızca 150 m²'lik kısmın KDV'sidir; aşan 50 m²'nin KDV'si (300.000 TL) eksiktir."
    ],
    "tip": "Kademeli konut KDV hesabı: Bedeli m²'ye orantıla -> ilk 150 m²'ye %10 (6306 ise %1), aşan kısma %20!",
    "lawRef": "3065 sayılı KDVK m.28; 5359 ve 7346 sayılı CBK",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "5359 sayılı CBK",
      "7346 sayılı CBK"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch15_kdv_hesap_normal",
    "groupId": "k_ch15_kdv_hesap_normal",
    "pastPattern": true,
    "origin": "batch_5"
  },
  {
    "id": "b5_48",
    "ch": 15,
    "subtopic": "Taşınmaz Teslimlerinde KDV Oranları ve İstisnalar",
    "diff": "zor",
    "type": "hesaplama",
    "q": "6306 sayılı Kanun kapsamındaki bir kentsel dönüşüm projesinde inşa edilen net alanı 180 m² olan konut, KDV hariç 5.400.000 TL bedelle teslim edilmiştir. Güncel KDV oranlarına göre bu teslimde hesaplanacak toplam KDV kaç TL'dir?",
    "opts": [
      "54.000 TL",
      "225.000 TL",
      "630.000 TL",
      "1.080.000 TL",
      "180.000 TL"
    ],
    "ans": 1,
    "exp": "6306 dönüşüm projelerinde net 150 m²'ye kadar kısım %1, 150 m²'yi aşan kısım %20 KDV'ye tabidir: 150 m² kısım = (150/180) × 5.400.000 = 4.500.000 TL × %1 = 45.000 TL; aşan 30 m² kısım = (30/180) × 5.400.000 = 900.000 TL × %20 = 180.000 TL. Toplam KDV = 45.000 + 180.000 = 225.000 TL'dir.",
    "wrongExps": [
      "54.000 TL, tüm 180 m²'ye %1 uygulanmasıyla bulunur; aşan 30 m² %20'ye tabidir.",
      null,
      "630.000 TL, 6306 dışı normal konut gibi ilk 150 m²'ye %10 uygulanmasıyla elde edilen sonuçtur.",
      "1.080.000 TL, tüm 180 m²'ye %20 uygulanmasıyla elde edilmiştir.",
      "180.000 TL yalnızca aşan 30 m²'lik kısmın KDV'sidir; ilk 150 m²'nin 45.000 TL KDV'si eksiktir."
    ],
    "tip": "6306 dönüşüm konutu >150 m² ise: İlk 150 m² = %1, aşan kısım = %20!",
    "lawRef": "3065 sayılı KDVK m.28; 5359 ve 7346 sayılı CBK",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "5359 sayılı CBK",
      "7346 sayılı CBK"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch15_kdv_hesap_6306",
    "groupId": "k_ch15_kdv_hesap_6306",
    "pastPattern": false,
    "origin": "batch_5"
  },
  {
    "id": "b5_49",
    "ch": 15,
    "subtopic": "Taşınmaz Teslimlerinde KDV Oranları ve İstisnalar",
    "diff": "orta",
    "type": "istisna",
    "q": "3065 sayılı KDV Kanunu m.13/1-i uyarınca yabancılara ve yurt dışında yaşayan Türk vatandaşlarına dövizle yapılan konut veya işyeri teslimlerindeki KDV istisnasına ilişkin aşağıdakilerden hangisi yanlıştır?",
    "opts": [
      "İstisna yalnızca konut veya işyeri olarak inşa edilen binaların ilk tesliminde uygulanır.",
      "Satış bedelinin tamamının döviz olarak Türkiye'ye getirilmesi zorunludur.",
      "Tapu kütüğüne taşınmazın 1 yıl boyunca satılamayacağına dair şerh konulması yeterlidir.",
      "Çalışma veya oturma izni alarak 6 aydan fazla süreyle yurt dışında yaşayan Türk vatandaşları yararlanabilir.",
      "Arsa ve arazi teslimleri bu istisna kapsamında değildir."
    ],
    "ans": 2,
    "exp": "7394 sayılı Kanun değişikliğiyle KDVK m.13/1-i kapsamındaki elde tutma (satmama) şerhi süresi 1 yıldan 3 yıla çıkarılmıştır. Dolayısıyla '1 yıl şerh yeterlidir' ifadesi yanlıştır.",
    "wrongExps": [
      "KDVK m.13/1-i yalnızca konut veya işyeri olarak inşa edilen binaların ilk teslimini kapsar.",
      "Bedelin döviz olarak Türkiye'ye getirilmesi temel şarttır.",
      null,
      "Çalışma veya oturma izniyle 6 aydan fazla yurt dışında yaşayan Türk vatandaşları (gurbetçiler) yararlanır.",
      "İstisna sadece konut ve işyerlerini kapsar; arsa ve arazi teslimleri kapsam dışıdır."
    ],
    "tip": "KDVK m.13/1-i tuzağı: Satmama şerhi eski 1 yıl değil, 3 YILDIR! (İlk teslim + döviz + konut/işyeri).",
    "lawRef": "3065 sayılı KDVK m.13/1-i",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "3065 sayılı KDV Kanunu m.13/1-i"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch15_kdv_yabanci",
    "groupId": "k_ch15_kdv_yabanci",
    "pastPattern": true,
    "origin": "batch_5"
  },
  {
    "id": "b5_50",
    "ch": 15,
    "subtopic": "Taşınmaz Teslimlerinde KDV Oranları ve İstisnalar",
    "diff": "zor",
    "type": "coklu",
    "q": "7555 ve 7566 sayılı Kanunlarla güncellenen 3065 sayılı KDVK m.17/4-p uyarınca aşağıdakilerden hangilerinin taşınmaz teslimleri KDV'den istisnadır?\nI. Hazinece yapılan taşınmaz teslimleri\nII. Vakıflar Genel Müdürlüğünün yönettiği ve temsil ettiği mazbut vakıfların taşınmaz teslimleri\nIII. Yatırım İzleme ve Koordinasyon Başkanlıklarının (YİKOB) taşınmaz teslimleri\nIV. Toplu Konut İdaresi Başkanlığının (TOKİ) inşa ettiği konut ve işyeri teslimleri",
    "opts": [
      "I ve II",
      "I, II ve III",
      "I, III ve IV",
      "II, III ve IV",
      "I, II, III ve IV"
    ],
    "ans": 1,
    "exp": "KDVK m.17/4-p (7555 s.K. ile mazbut vakıflar ve 7566 s.K. ile YİKOB eklenmiştir) uyarınca Hazine, mazbut vakıflar ve YİKOB'ların taşınmaz teslimleri istisnadır (I, II, III doğru). Buna karşılık TOKİ ve Kentsel Dönüşüm Başkanlığının yalnızca arsa ve arazi teslimleri istisnadır; konut ve işyeri teslimleri istisna değildir (IV yanlış).",
    "wrongExps": [
      "III. öncül olan YİKOB taşınmaz teslimleri de 7566 sayılı Kanunla m.17/4-p kapsamına alınmıştır.",
      null,
      "IV. öncül yanlıştır; TOKİ'nin konut/işyeri değil yalnızca arsa ve arazi teslimleri istisnadır.",
      "I. öncül doğru, IV. öncül yanlıştır.",
      "IV. öncül yanlıştır; TOKİ konut ve işyerleri KDV'ye tabidir."
    ],
    "tip": "KDVK m.17/4-p (2025/2026): Hazine + Mazbut Vakıflar (7555) + YİKOB (7566) = taşınmaz istisna; TOKİ & KDB = YALNIZCA arsa/arazi!",
    "lawRef": "3065 sayılı KDVK m.17/4-p (7555 & 7566 s.K.)",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "3065 sayılı KDVK m.17/4-p",
      "7555 sayılı Kanun",
      "7566 sayılı Kanun"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch15_kdv_17_4p",
    "groupId": "k_ch15_kdv_17_4p",
    "pastPattern": true,
    "origin": "batch_5"
  },
  {
    "id": "b5_51",
    "ch": 15,
    "subtopic": "Taşınmaz Teslimlerinde KDV Oranları ve İstisnalar",
    "diff": "zor",
    "type": "vaka",
    "q": "İmalat faaliyetinde bulunan Y A.Ş., Ekim 2023 tarihinde (15.07.2023 sonrası) satın alıp aktifine kaydettiği bir depoyu Aralık 2026 tarihinde (3 yıl 2 ay sonra) satmıştır. 3065 sayılı KDVK m.17/4-r ve Geçici m.43 uyarınca bu teslimde KDV istisnası uygulanır mı?",
    "opts": [
      "Evet; aktifte 2 tam yıldan fazla kaldığı için KDV'den istisnadır.",
      "Evet; imalat şirketi olduğu için tarih ayrımı yapılmaksızın KDV'den istisnadır.",
      "Hayır; 15.07.2023 sonrası aktife alındığından istisna uygulanmaz, %20 KDV hesaplanır.",
      "Hayır; ancak 5 tam yıl aktifte tutulduktan sonra KDV istisnası uygulanabilir.",
      "Kısmen istisnadır; satış bedelinin yarısı üzerinden %10 KDV hesaplanır."
    ],
    "ans": 2,
    "exp": "7456 sayılı Kanun (15.07.2023) ile kurumların aktifinde 2 yıl tutulan taşınmazlara ilişkin KDVK m.17/4-r istisnası kaldırılmış; Geçici m.43 ile yalnızca 15.07.2023 tarihinden önce aktifte yer alan taşınmazlar için istisna korunmuştur. Ekim 2023'te alınan deponun satışı %20 KDV'ye tabidir.",
    "wrongExps": [
      "2 tam yıl aktifte kalma şartı 15.07.2023'ten önce aktife alınmış taşınmazlar için geçerlidir.",
      "İmalat şirketleri için 15.07.2023 sonrası alınan taşınmazlara özel bir KDVK m.17/4-r istisnası yoktur.",
      null,
      "5 yıl aktifte tutulsa dahi 15.07.2023 sonrası alınan taşınmazlarda m.17/4-r istisnası doğmaz.",
      "KDV'de kısmi %50 istisna veya işyeri/depoda %10 oranı söz konusu değildir."
    ],
    "tip": "KDVK m.17/4-r (taşınmaz): Sadece 15.07.2023 ÖNCESİ aktifte olan ve 2 yıl tutulan taşınmazlarda geçerli!",
    "lawRef": "3065 sayılı KDVK m.17/4-r, Geçici m.43 (7456 s.K.)",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "3065 sayılı KDV Kanunu m.17/4-r, Geçici m.43",
      "7456 sayılı Kanun"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch15_kdv_17_4r",
    "groupId": "k_ch15_kdv_17_4r",
    "pastPattern": true,
    "origin": "batch_5"
  },
  {
    "id": "b5_52",
    "ch": 15,
    "subtopic": "Taşınmaz Teslimlerinde KDV Oranları ve İstisnalar",
    "diff": "orta",
    "type": "oran",
    "q": "492 sayılı Harçlar Kanunu uyarınca gayrimenkullerin ivaz karşılığında (satış yoluyla) devir ve iktisabında tapu harcı oranı ve matrah kuralı aşağıdakilerin hangisinde doğru verilmiştir?",
    "opts": [
      "Alıcı ‰15 + satıcı ‰15 = toplam ‰30; yalnızca emlak vergisi değeri üzerinden",
      "Alıcı ‰20 + satıcı ‰20 (‰40); emlak vergisi değerinden az olmamak üzere gerçek bedel",
      "Yalnızca alıcıdan ‰40; gerçek satış bedeli üzerinden",
      "Alıcı ‰20 + satıcı ‰20 = toplam ‰40; belediye rayicinin yarısı üzerinden",
      "Alıcı ‰10 + satıcı ‰10 = toplam ‰20; değerleme raporu bedeli üzerinden"
    ],
    "ans": 1,
    "exp": "492 sayılı Harçlar Kanunu'na bağlı (4) sayılı tarife uyarınca gayrimenkul satışında tapu harcı, emlak vergisi değerinden az olmamak üzere beyan edilen gerçek devir ve iktisap bedeli üzerinden devreden ve devralan için ayrı ayrı binde 20 (toplam binde 40) oranında alınır.",
    "wrongExps": [
      "Oran binde 15 değil binde 20'dir ve matrah yalnızca emlak vergisi değeri değil, ondan az olmamak üzere gerçek bedeldir.",
      null,
      "Harç kanunen yalnızca alıcıdan değil, alıcı ve satıcıdan ayrı ayrı ‰20 olarak alınır.",
      "Matrah belediye rayicinin yarısı olamaz; en az emlak vergisi değeri kadar olmalıdır.",
      "Oran binde 10 değil binde 20'dir."
    ],
    "tip": "Tapu harcı: Alıcı ‰20 + Satıcı ‰20 = ‰40; matrah ≥ Emlak Vergisi Değeri olmak üzere gerçek satış bedeli!",
    "lawRef": "492 sayılı Harçlar Kanunu m.63, (4) Sayılı Tarife",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "492 sayılı Harçlar Kanunu m.63"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch15_tapu_harci",
    "groupId": "k_ch15_tapu_harci",
    "pastPattern": true,
    "origin": "batch_5"
  },
  {
    "id": "b5_53",
    "ch": 15,
    "subtopic": "Taşınmaz Teslimlerinde KDV Oranları ve İstisnalar",
    "diff": "zor",
    "type": "mevzuat",
    "q": "7566 sayılı Kanun (RG 19.12.2025) ile 492 sayılı Harçlar Kanunu m.63'te yapılan güncel değişiklik uyarınca, gayrimenkul satışında tapu harcına esas bedelin gerçek alım-satım bedelinden düşük beyan edildiğinin tespiti hâlinde aradaki fark harç için uygulanacak vergi ziyaı cezası oranı nedir?",
    "opts": [
      "Fark harcın %25'i oranında vergi ziyaı cezası",
      "Fark harcın %50'si oranında vergi ziyaı cezası",
      "Fark harcın 1 katı (%100'ü) oranında vergi ziyaı cezası",
      "Fark harcın 3 katı (%300'ü) oranında vergi ziyaı cezası",
      "Sadece gecikme faizi alınır, vergi ziyaı cezası kesilmez"
    ],
    "ans": 2,
    "exp": "7566 sayılı Kanun ile 492 sayılı Harçlar Kanunu m.63'teki '%25' ibaresi 'bir kat' olarak değiştirilmiştir. Buna göre gerçek devir bedelinden düşük beyanda aradaki farka isabet eden tapu harcı için 1 kat (%100) vergi ziyaı cezası uygulanır.",
    "wrongExps": [
      "%25 oranı 7566 sayılı Kanun öncesindeki eski orandır; 1 katına çıkarılmıştır.",
      "%50 oranı Harçlar Kanunu m.63'te yer alan ceza oranı değildir.",
      null,
      "3 kat ceza VUK m.359 kaçakçılık suçları içindir; m.63'te 1 kat uygulanır.",
      "Düşük beyanda gecikme faizinin yanı sıra 1 kat vergi ziyaı cezası da kesilir."
    ],
    "tip": "7566 sayılı Kanun (2025/2026): Tapuda düşük beyan vergi ziyaı cezası %25'ten 1 KATINA (%100) çıkarıldı!",
    "lawRef": "492 sayılı Harçlar Kanunu m.63 (7566 s.K. ile değişik)",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "492 sayılı Harçlar Kanunu m.63",
      "7566 sayılı Kanun (RG 19.12.2025)"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch15_harclar_7566",
    "groupId": "k_ch15_harclar_7566",
    "pastPattern": true,
    "origin": "batch_5"
  },
  {
    "id": "b5_54",
    "ch": 15,
    "subtopic": "Taşınmaz Teslimlerinde KDV Oranları ve İstisnalar",
    "diff": "zor",
    "type": "hesaplama",
    "q": "Gerçek satış bedeli 5.000.000 TL olan bir konut, tapuda 2.000.000 TL (emlak vergisi değeri) üzerinden beyan edilerek satılmıştır. Daha sonra vergi incelemesinde gerçek bedel tespit edilmiştir. 7566 sayılı Kanun sonrası güncel 492 sayılı Harçlar Kanunu m.63 uyarınca, YALNIZCA ALICI adına tarh edilecek eksik tapu harcı ve vergi ziyaı cezası toplamı kaç TL'dir? (Gecikme faizi hariç)",
    "opts": [
      "75.000 TL",
      "60.000 TL",
      "120.000 TL",
      "240.000 TL",
      "150.000 TL"
    ],
    "ans": 2,
    "exp": "1) Eksik beyan edilen matrah farkı = 5.000.000 - 2.000.000 = 3.000.000 TL. 2) Alıcı payına düşen eksik tapu harcı (‰20) = 3.000.000 × 0,02 = 60.000 TL. 3) 7566 sayılı Kanunla vergi ziyaı cezası 1 kat (%100) = 60.000 TL. 4) Alıcı adına toplam (harç + ceza) = 60.000 + 60.000 = 120.000 TL.",
    "wrongExps": [
      "75.000 TL, eski %25 ceza oranı (60.000 + 15.000) kullanılarak bulunan tutardır.",
      "60.000 TL yalnızca eksik tapu harcı olup 1 kat vergi ziyaı cezası eklenmemiştir.",
      null,
      "240.000 TL, hem alıcı hem satıcı toplamı (120.000 + 120.000) için hesaplanan tutardır; soru yalnız alıcıyı sormaktadır.",
      "150.000 TL, her iki tarafa eski %25 ceza uygulandığında çıkan toplam tutardır."
    ],
    "tip": "Düşük beyan hesabı (7566 sonrası): Taraf başı eksik harç = Fark × ‰20; Ceza = 1 kat eksik harç -> Toplam = 2 × Eksik Harç!",
    "lawRef": "492 sayılı Harçlar Kanunu m.63 (7566 s.K.)",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "492 sayılı Harçlar Kanunu m.63",
      "7566 sayılı Kanun"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch15_harclar_hesap",
    "groupId": "k_ch15_harclar_hesap",
    "pastPattern": false,
    "origin": "batch_5"
  },
  {
    "id": "b5_55",
    "ch": 15,
    "subtopic": "Değer Artış Kazancı",
    "diff": "zor",
    "type": "sure",
    "q": "193 sayılı Gelir Vergisi Kanunu uyarınca dar mükellef gerçek kişilerin Türkiye'de bulunan gayrimenkullerini 5 yıl içinde elden çıkarmalarından doğan değer artış kazançları için münferit beyanname verme süresi kaç gündür?",
    "opts": [
      "Satış tarihinden itibaren 7 gün içinde",
      "Satış tarihinden itibaren 15 gün içinde",
      "Satış tarihinden itibaren 30 gün içinde",
      "İzleyen yılın Mart ayının 1–25'i arasında",
      "Satış tarihinden itibaren 3 ay içinde"
    ],
    "ans": 1,
    "exp": "GVK m.101 uyarınca dar mükellefiyete tabi gerçek kişilerin gayrimenkul elden çıkarmalarından doğan diğer kazanç ve iratları (değer artış kazancı), kazancın iktisap olunduğu (elden çıkarıldığı) tarihten itibaren 15 gün içinde münferit beyanname ile beyan edilir.",
    "wrongExps": [
      "7 günlük bir münferit beyanname süresi GVK'da yoktur.",
      null,
      "30 gün değil, 15 gün içinde münferit beyanname verilir.",
      "Mart ayı beyanı tam mükellefler için geçerlidir; dar mükellefler 15 günde münferit beyanname verir.",
      "3 ay emlak vergisi son 3 ay bildirim süresidir, münferit beyanname süresi değildir."
    ],
    "tip": "Dar mükellef gayrimenkul satışında münferit beyanname: 15 GÜN içinde!",
    "lawRef": "193 sayılı GVK m.101",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "193 sayılı Gelir Vergisi Kanunu m.101"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch15_dar_mukellef",
    "groupId": "k_ch15_dar_mukellef",
    "pastPattern": true,
    "origin": "batch_5"
  },
  {
    "id": "b5_56",
    "ch": 15,
    "subtopic": "Değer Artış Kazancı",
    "diff": "orta",
    "type": "mevzuat",
    "q": "193 sayılı Gelir Vergisi Kanunu m.42–44 uyarınca birden fazla takvim yılına sirayet eden (yıllara yaygın) inşaat ve onarma işlerinde kâr veya zararın tespit zamanı aşağıdakilerden hangisidir?",
    "opts": [
      "Her takvim yılı sonunda hakediş tutarları üzerinden ayrı ayrı tespit edilir.",
      "İnşaat sözleşmesinin imzalandığı takvim yılında peşin olarak tespit edilir.",
      "İşin bittiği yılda (geçici kabul onay tarihinde) kati olarak tespit edilir.",
      "Kesin kabul tutanağının onaylandığı yılı izleyen yılda tespit edilir.",
      "İlk hakedişin tahsil edildiği yılda tespit edilir."
    ],
    "ans": 2,
    "exp": "GVK m.42 ve m.44 uyarınca yıllara yaygın inşaat ve onarma işlerinde kâr veya zarar işin bittiği yıl kati olarak tespit edilir ve tamamı o yılın geliri sayılarak mezkûr yıl beyannamesinde gösterilir. İşin bitim tarihi, geçici kabul usulüne tabi işlerde geçici kabul tutanağının idarece onaylandığı tarihtir.",
    "wrongExps": [
      "Yıllara yaygın inşaat işlerinde yıllık bazda değil, işin bittiği yılda topluca kâr-zarar tespiti yapılır.",
      "Sözleşme imzalandığında henüz kazanç gerçekleşmemiştir.",
      null,
      "Bitim tarihi kesin kabul değil, geçici kabul tutanağının idarece onaylandığı tarihtir.",
      "Hakediş tahsilatında sadece gelir/kurumlar vergisi kesintisi (%5) yapılır, kesin kâr-zarar iş bitiminde hesaplanır."
    ],
    "tip": "Yıllara yaygın inşaat (GVK m.42-44): Kâr/zarar işin BİTTİĞİ YIL (geçici kabul onay tarihi) tespit edilir!",
    "lawRef": "193 sayılı GVK m.42, m.44",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "193 sayılı Gelir Vergisi Kanunu m.42, m.44"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch15_yillara_yaygin",
    "groupId": "k_ch15_yillara_yaygin",
    "pastPattern": true,
    "origin": "batch_5"
  },
  {
    "id": "b5_57",
    "ch": 15,
    "subtopic": "Taşınmaz Teslimlerinde KDV Oranları ve İstisnalar",
    "diff": "orta",
    "type": "olumsuz",
    "q": "Taşınmaz teslimleri ve inşaat işlerinde KDV uygulamasına ilişkin aşağıdaki ifadelerden hangisi yanlıştır?",
    "opts": [
      "Konut yapı kooperatiflerine yapılan inşaat taahhüt işlerinde KDV oranı %1'dir.",
      "İktisadi işletmeye dâhil olmayan gayrimenkullerin kiraya verilmesi işlemleri KDV'den istisnadır.",
      "İşletme hakkı niteliğindeki kantin veya otopark kiralamaları %20 KDV'ye tabidir.",
      "Arsa ve arazi teslimlerinde güncel KDV oranı %10'dur.",
      "Konut yapı kooperatiflerinin üyelerine yaptığı tüm işyeri teslimleri %1 KDV'ye tabidir."
    ],
    "ans": 4,
    "exp": "Konut yapı kooperatiflerine yapılan inşaat taahhüt işleri %1 KDV'ye tabi olmakla birlikte, işyeri teslimleri genel oran olan %20 KDV'ye tabidir; kooperatifin üyelerine işyeri tesliminde %1 oranı uygulanmaz.",
    "wrongExps": [
      "Konut yapı kooperatiflerine yapılan inşaat taahhüt işleri %1 KDV'ye tabidir.",
      "KDVK m.17/4-d uyarınca iktisadi işletmeye dâhil olmayan gayrimenkullerin kiralanması KDV'den istisnadır.",
      "İşletme hakkı kiralamaları (kantin, otopark vb.) ticari nitelikte olup genel oran (%20) KDV'ye tabidir.",
      "Arsa ve arazi teslimleri güncel olarak %10 KDV'ye tabidir.",
      null
    ],
    "tip": "Konut yapı kooperatifi: İnşaat taahhüt işleri %1; işyeri teslimleri %20!",
    "lawRef": "3065 sayılı KDVK m.17/4-d, m.28",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "3065 sayılı KDV Kanunu m.17/4-d, m.28"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch15_kdv_kooperatif",
    "groupId": "k_ch15_kdv_kooperatif",
    "pastPattern": false,
    "origin": "batch_5"
  },
  {
    "id": "b5_58",
    "ch": 15,
    "subtopic": "Kurumlar Vergisi İstisnaları ve Beyan",
    "diff": "zor",
    "type": "oncul",
    "q": "5520 sayılı Kurumlar Vergisi Kanunu m.5/1-e uyarınca iştirak hissesi (ve 15.07.2023 öncesi taşınmaz) satış kazancı istisnasından yararlanabilmek için aranan şartlar hakkında aşağıdakilerden hangileri doğrudur?\nI. Kıymetin kurum aktifinde en az 2 tam yıl (730 gün) süreyle yer almış olması\nII. Satış bedelinin satışın yapıldığı yılı izleyen 2. takvim yılının sonuna kadar tahsil edilmesi\nIII. İstisna edilen kazancın satışın yapıldığı yılı izleyen 5. yılın sonuna kadar pasifte özel bir fon hesabında tutulması",
    "opts": [
      "Yalnız I",
      "I ve II",
      "I ve III",
      "II ve III",
      "I, II ve III"
    ],
    "ans": 4,
    "exp": "KVK m.5/1-e istisnasının üç temel kümülatif şartı vardır: (I) en az 2 tam yıl aktifte bulundurma, (II) satış bedelinin satış yılını izleyen 2. takvim yılı sonuna kadar tahsili, (III) istisna kazancın satış yılını izleyen 5. yıl sonuna kadar pasifte özel fon hesabında tutulması. Üçü de doğrudur.",
    "wrongExps": [
      "II. ve III. öncüller de KVK m.5/1-e'nin zorunlu şartlarıdır.",
      "III. öncül olan 5 yıllık özel fon hesabı şartı da zorunludur.",
      "II. öncül olan 2 yıl içinde tahsil şartı da zorunludur.",
      "I. öncül olan 2 tam yıl aktifte tutma şartı da zorunludur.",
      null
    ],
    "tip": "KVK m.5/1-e '2-2-5 Kuralı': 2 tam yıl aktifte + 2 yılda tahsil + 5 yıl özel fon hesabında!",
    "lawRef": "5520 sayılı KVK m.5/1-e",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "5520 sayılı Kurumlar Vergisi Kanunu m.5/1-e"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch15_kvk_sartlar",
    "groupId": "k_ch15_kvk_sartlar",
    "pastPattern": true,
    "origin": "batch_5"
  },
  {
    "id": "b5_59",
    "ch": 16,
    "subtopic": "GMSİ Kapsamı ve Mesken İstisnası",
    "diff": "kolay",
    "type": "olumsuz",
    "q": "332 Seri No.lu GVK Genel Tebliği ile 2026 yılı için 58.000 TL olarak belirlenen mesken kira geliri istisnasından (GVK m.21) aşağıdakilerden hangisi yararlanabilir?",
    "opts": [
      "Ticari kazancını yıllık gelir vergisi beyannamesi ile bildirmek mecburiyetinde olan kişi",
      "Serbest meslek kazancı nedeniyle yıllık beyanname veren avukat",
      "2026 yılında elde ettiği ücret ve kira gelirlerinin gayrisafi toplamı GVK m.103 3. dilim ücret sınırını (1.500.000 TL) aşan kişi",
      "2026 yılı mesken kira gelirini süresinde beyan etmeyip vergi dairesince tespit edilen kişi",
      "Sadece emekli maaşı ve yıllık 240.000 TL mesken kira geliri bulunan ve gelirini süresinde beyan eden kişi"
    ],
    "ans": 4,
    "exp": "GVK m.21 uyarınca ticari, zirai veya mesleki kazancını beyan etmek zorunda olanlar, toplam gelirleri 3. dilim ücret sınırını (2026: 1.500.000 TL) aşanlar ve istisna haddi üstünde gelir elde edip süresinde beyan etmeyenler istisnadan yararlanamaz. Yalnızca emekli maaşı ve 240.000 TL mesken kira geliri olup süresinde beyan eden kişi 58.000 TL istisnadan yararlanır.",
    "wrongExps": [
      "Ticari kazancını yıllık beyanname ile bildirmek zorunda olanlar mesken kira istisnasından yararlanamaz.",
      "Serbest meslek kazancı beyan edenler mesken kira istisnasından yararlanamaz.",
      "Toplam gayrisafi geliri GVK m.103 3. dilim ücret sınırını (2026: 1.500.000 TL) aşanlar yararlanamaz.",
      "Süresinde beyan etmeyen veya eksik beyan edenler istisna hakkını kaybeder.",
      null
    ],
    "tip": "2026 Mesken Kira İstisnası: 58.000 TL! Ticari/zirai/mesleki beyan verenler, toplamı 3. dilimi (1,5 M TL) aşanlar ve süresinde beyan etmeyenler YARARLANAMAZ.",
    "lawRef": "193 sayılı GVK m.21; GVK GT Seri No: 332",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "193 sayılı GVK m.21",
      "GVK Genel Tebliği Seri No: 332"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch16_mesken_istisna",
    "groupId": "k_ch16_mesken_istisna",
    "pastPattern": true,
    "origin": "batch_5"
  },
  {
    "id": "b5_60",
    "ch": 16,
    "subtopic": "Götürü ve Gerçek Gider Yöntemleri",
    "diff": "zor",
    "type": "mevzuat",
    "q": "7566 sayılı Kanun m.1 (RG 19.12.2025) ile 193 sayılı GVK m.74/4'te yapılan güncel değişiklik uyarınca, gayrimenkul sermaye iradında gerçek gider yöntemini seçen mükelleflerin gider indirimi hakkında aşağıdakilerden hangisi doğrudur?",
    "opts": [
      "Hem konutlar hem de işyerleri için ödenen kredi faizlerinin gerçek gider olarak indirilmesi tamamen kaldırılmıştır.",
      "Konut kredi faizi indirimi kalkmış; işyeri faizi ile konutta %5 iktisap indirimi sürmektedir.",
      "Konutlarda kredi faizi indirimi devam etmekte, ancak %5 iktisap bedeli indirimi kaldırılmıştır.",
      "Hem konut hem işyeri için 5 yıl boyunca iktisap bedelinin %5'i indirimi uygulanır.",
      "Konutlarda kredi faizi indirimi yalnızca ilk 2 yıl ile sınırlandırılmıştır."
    ],
    "ans": 1,
    "exp": "7566 sayılı Kanun m.1 (01.01.2025'ten itibaren elde edilen gelirlere uygulanmak üzere) ile GVK m.74/4 değiştirilerek kiraya verilen KONUTLARA ilişkin borç faizlerinin (kredi faizlerinin) gider olarak indirilmesi kaldırılmıştır. İşyerleri için kredi faizi indirimi ile konutlarda iktisap yılından itibaren 5 yıl boyunca 1 konut için iktisap bedelinin %5'i indirimi devam etmektedir.",
    "wrongExps": [
      "İşyerleri için kredi faizi indirimi kaldırılmamış, devam ettirilmiştir.",
      null,
      "Tam tersidir; konutlarda kredi faizi indirimi kaldırılmış, %5 iktisap bedeli indirimi korunmuştur.",
      "İktisap bedelinin %5'i indirimi işyerleri için değil, yalnızca 1 adet konut için geçerlidir.",
      "Konutlarda kredi faizi indirimi 2 yılla sınırlandırılmamış, tamamen kaldırılmıştır."
    ],
    "tip": "7566 sayılı Kanun m.1 (GVK m.74/4): Konut kredi faizi indirimi KALKTI; işyeri kredi faizi + konutta %5 iktisap bedeli (5 yıl, 1 konut) DEVAM!",
    "lawRef": "193 sayılı GVK m.74/4 (7566 s.K. m.1)",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "193 sayılı GVK m.74/4",
      "7566 sayılı Kanun m.1 (RG 19.12.2025)"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch16_7566_faiz",
    "groupId": "k_ch16_7566_faiz",
    "pastPattern": true,
    "origin": "batch_5"
  },
  {
    "id": "b5_61",
    "ch": 16,
    "subtopic": "Götürü ve Gerçek Gider Yöntemleri",
    "diff": "orta",
    "type": "hesaplama",
    "q": "2026 yılında yalnızca 258.000 TL mesken kira geliri elde eden ve istisnadan (58.000 TL) yararlanma şartlarını taşıyan mükellef K, götürü gider yöntemini seçmiştir. Mükellef K'nin vergiye tabi safi gayrimenkul sermaye iradı kaç TL'dir ve götürü gider yönteminden en erken kaç yıl sonra dönebilir?",
    "opts": [
      "170.000 TL — 2 yıl",
      "200.000 TL — 2 yıl",
      "161.300 TL — 3 yıl",
      "170.000 TL — 5 yıl",
      "219.300 TL — 2 yıl"
    ],
    "ans": 0,
    "exp": "1) İstisna sonrası hasılat = 258.000 - 58.000 = 200.000 TL. 2) Götürü gider (%15) = 200.000 × %15 = 30.000 TL. 3) Safi irat = 200.000 - 30.000 = 170.000 TL. GVK m.74/son uyarınca götürü gider usulünü seçenler 2 yıl geçmedikçe bu usulden dönemezler (hak kiralamasında uygulanmaz).",
    "wrongExps": [
      null,
      "200.000 TL, %15 götürü gider (30.000 TL) düşülmeden önceki istisna sonrası hasılattır.",
      "161.300 TL, istisna düşülmeden %15 alınıp sonra istisna düşülerek yapılan hatalı işlemdir ve dönüş süresi 3 yıl değil 2 yıldır.",
      "Götürü giderden dönüş süresi 5 yıl değil 2 yıldır.",
      "219.300 TL, 58.000 TL mesken istisnası hiç düşülmeden %15 götürü gider uygulanmasıyla elde edilmiştir."
    ],
    "tip": "Götürü gider: Önce 58.000 TL istisnayı düş -> kalanın %15'ini indir -> 2 yıl dönülemez (hak kiralamasında YOK)!",
    "lawRef": "193 sayılı GVK m.21, m.74/son; Seri No: 332",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "193 sayılı GVK m.74",
      "GVK Genel Tebliği Seri No: 332"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch16_goturu_hesap",
    "groupId": "k_ch16_goturu_hesap",
    "pastPattern": true,
    "origin": "batch_5"
  },
  {
    "id": "b5_62",
    "ch": 16,
    "subtopic": "Götürü ve Gerçek Gider Yöntemleri",
    "diff": "zor",
    "type": "hesaplama",
    "q": "2026 yılında 290.000 TL yıllık konut kira geliri elde eden (istisna: 58.000 TL) ve gerçek gider yöntemini seçen mükellef G'nin belgelendirilmiş indirilebilir toplam gerçek gideri 100.000 TL'dir. GVK m.74 uyarınca istisnaya isabet eden giderin indirilememesi kuralına göre, G'nin vergiye tabi safi kira geliri kaç TL'dir?",
    "opts": [
      "132.000 TL",
      "152.000 TL",
      "190.000 TL",
      "232.000 TL",
      "172.000 TL"
    ],
    "ans": 1,
    "exp": "1) İstisna sonrası hasılat = 290.000 - 58.000 = 232.000 TL. 2) İndirilebilecek gider = Toplam Gider × (İstisna Sonrası Hasılat / Toplam Hasılat) = 100.000 × (232.000 / 290.000) = 100.000 × 0,80 = 80.000 TL (20.000 TL istisnaya isabet ettiği için indirilemez). 3) Safi irat = 232.000 - 80.000 = 152.000 TL.",
    "wrongExps": [
      "132.000 TL, istisnaya isabet eden 20.000 TL gider de düşülerek (232.000 - 100.000) yapılan hatalı hesaplamadır.",
      null,
      "190.000 TL, 58.000 TL istisna uygulanmadan 290.000 - 100.000 şeklinde hesaplanan tutardır.",
      "232.000 TL, gerçek gider hiç düşülmeden önceki istisna sonrası hasılattır.",
      "172.000 TL, hatalı oranlama (%60 gider indirimi) sonucu elde edilir."
    ],
    "tip": "Gerçek gider formülü: İndirilebilir Gider = Gider × [(Hasılat − İstisna) / Hasılat]. İstisnaya düşen gider indirilemez!",
    "lawRef": "193 sayılı GVK m.74",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "193 sayılı Gelir Vergisi Kanunu m.74"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch16_gercek_gider_hesap",
    "groupId": "k_ch16_gercek_gider_hesap",
    "pastPattern": true,
    "origin": "batch_5"
  },
  {
    "id": "b5_63",
    "ch": 16,
    "subtopic": "Emsal Kira Bedeli, Stopaj ve Beyan",
    "diff": "orta",
    "type": "istisna",
    "q": "193 sayılı GVK m.73 uyarınca bina ve arazide emlak vergi değerinin %5'i (diğer mal ve haklarda %10'u) olarak uygulanan emsal kira bedeli esası, aşağıdaki durumların hangisinde UYGULANIR?",
    "opts": [
      "Boş kalan bir konutun muhafazası amacıyla bedelsiz olarak bir bekçinin ikametine bırakılması",
      "Mal sahibinin tek konutunu bedelsiz olarak kız kardeşinin ikametine tahsis etmesi",
      "Mal sahibinin oturmakta olduğu dairede kayınvalidesiyle birlikte ikamet etmesi",
      "Mal sahibinin boş dairesini bedelsiz olarak dayısının veya arkadaşının ikametine tahsis etmesi",
      "Bir belediyenin mülkiyetindeki binayı kamu yararına düşük bedelle kiralaması"
    ],
    "ans": 3,
    "exp": "GVK m.73'e göre emsal kira bedeli uygulanmayan hâller: (1) boş yerin muhafazası, (2) usul, füru veya kardeşlerin ikametine tahsis (her biri için tek konut), (3) mal sahibiyle birlikte akrabaların aynı evde ikameti, (4) kamu kurum kiralamaları. Dayı veya arkadaş usul/füru/kardeş kapsamına girmediğinden emsal kira bedeli UYGULANIR!",
    "wrongExps": [
      "Boş gayrimenkulün muhafazası amacıyla bedelsiz bırakılması m.73/1 istisnasıdır.",
      "Usul, füru veya kardeşin ikametine tahsis (tek konut) m.73/2 istisnasıdır.",
      "Mal sahibi ile birlikte akrabaların aynı evde ikameti m.73/3 istisnasıdır.",
      null,
      "Kamu kurum ve kuruluşlarınca yapılan kiralamalar m.73/4 istisnasıdır."
    ],
    "tip": "Emsal kira (%5 bina/arazi, %10 diğer): Usul-füru-kardeş (1 konut) MUAF; amca, dayı, hala, teyze, arkadaş TABİ!",
    "lawRef": "193 sayılı GVK m.73",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "193 sayılı Gelir Vergisi Kanunu m.73"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch16_emsal_kira",
    "groupId": "k_ch16_emsal_kira",
    "pastPattern": true,
    "origin": "batch_5"
  },
  {
    "id": "b5_64",
    "ch": 16,
    "subtopic": "Emsal Kira Bedeli, Stopaj ve Beyan",
    "diff": "zor",
    "type": "oran",
    "q": "193 sayılı Gelir Vergisi Kanunu m.94 ve m.86/1-d (332 Seri No.lu Tebliğ) uyarınca işyeri kira ödemelerindeki gelir vergisi stopaj oranı ile tevkifata ve istisna uygulamasına konu olmayan kira gelirleri (örn. basit usuldeki mükellefe kiralanan işyeri) için 2026 yılı beyan sınırı aşağıdakilerin hangisinde doğru verilmiştir?",
    "opts": [
      "%15 stopaj — 18.000 TL",
      "%20 stopaj — 18.000 TL",
      "%20 stopaj — 22.000 TL",
      "%10 stopaj — 22.000 TL",
      "%20 stopaj — 58.000 TL"
    ],
    "ans": 2,
    "exp": "GVK m.94/5 uyarınca işyeri kira ödemelerinde brüt tutar üzerinden %20 gelir vergisi stopajı yapılır. Tevkifata ve istisna uygulamasına konu olmayan GMSİ'lerde (örn. basit usul mükellefe kiralanan işyeri) GVK m.86/1-d beyan sınırı 2026 yılı için 22.000 TL'dir (Seri No: 332).",
    "wrongExps": [
      "Stopaj oranı %15 değil %20; 18.000 TL ise 2025 yılı sınırıdır.",
      "18.000 TL 2025 yılı sınırıdır; 2026 yılı sınırı 22.000 TL'dir.",
      null,
      "İşyeri kira stopajı %10 değil %20'dir.",
      "58.000 TL, 2026 yılı mesken kira istisnası olup GVK m.86/1-d beyan sınırı değildir."
    ],
    "tip": "İşyeri kira stopajı = %20; 2026 tevkifatsız/istisnasız GMSİ beyan sınırı (m.86/1-d) = 22.000 TL!",
    "lawRef": "193 sayılı GVK m.94/5, m.86/1-d; Seri No: 332",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "193 sayılı GVK m.86, m.94",
      "GVK Genel Tebliği Seri No: 332"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch16_stopaj_sinir",
    "groupId": "k_ch16_stopaj_sinir",
    "pastPattern": true,
    "origin": "batch_5"
  },
  {
    "id": "b5_65",
    "ch": 16,
    "subtopic": "Emsal Kira Bedeli, Stopaj ve Beyan",
    "diff": "orta",
    "type": "sure",
    "q": "193 sayılı Gelir Vergisi Kanunu m.92 uyarınca yıllık gelir vergisi beyannamesinin (GMSİ dâhil) ölüm hâlinde ve memleketi terk hâlinde verilme süreleri sırasıyla aşağıdakilerden hangisidir?",
    "opts": [
      "Ölüm tarihinden itibaren 3 ay içinde — Memleketi terkten sonraki 15 gün içinde",
      "Ölüm tarihinden itibaren 4 ay içinde — Memleketi terkten önceki 15 gün içinde",
      "Ölüm tarihinden itibaren 6 ay içinde — Memleketi terkten önceki 30 gün içinde",
      "Ölüm tarihinden itibaren 4 ay içinde — Memleketi terkten sonraki 30 gün içinde",
      "İzleyen yılın Mart ayında — Memleketi terkten önceki 15 gün içinde"
    ],
    "ans": 1,
    "exp": "GVK m.92 uyarınca takvim yılı içinde memleketi terk edenlerin beyannameleri memleketi terke takaddüm eden (terkten önceki) 15 gün içinde; ölüm hâlinde ise ölüm tarihinden itibaren 4 ay içinde mirasçılar tarafından verilir.",
    "wrongExps": [
      "Ölümde 3 ay değil 4 ay; memleketi terkte terkten sonra değil terkten ÖNCE 15 gün içinde verilir.",
      null,
      "Ölümde 6 ay değil 4 ay; memleketi terkte 30 gün değil 15 gün uygulanır.",
      "Memleketi terkte terkten sonraki 30 gün değil, terkten önceki 15 gün içinde beyan edilir.",
      "Ölüm hâlinde izleyen yılın Mart ayı beklenmez, ölüm tarihinden itibaren 4 ay içinde verilir."
    ],
    "tip": "GVK m.92 istisna beyan süreleri: Ölüm -> 4 AY içinde; Memleketi terk -> terkten ÖNCE 15 GÜN içinde!",
    "lawRef": "193 sayılı GVK m.92",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "193 sayılı Gelir Vergisi Kanunu m.92"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch16_beyan_ozel",
    "groupId": "k_ch16_beyan_ozel",
    "pastPattern": true,
    "origin": "batch_5"
  }
];
