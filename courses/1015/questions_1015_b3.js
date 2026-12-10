// SPL 1015 — İnşaat ve Gayrimenkul Muhasebesi (MKT: 30.06.2026)
// Soru Bankası Paket 3 (Bölüm 6: İnşaatta Vergi, Stopaj & KDV Tevkifatı | Bölüm 7: SGK Asgari İşçilik & İlişiksizlik)

const QUESTIONS_1015_B3 = [
  {
    "id": "a3_1",
    "course_id": "1015",
    "ch": 6,
    "subtopic": "Yıllara Yaygın İnşaat Stopajı ve Geçici Vergi",
    "diff": "kolay",
    "type": "oran",
    "q": "GVK m.94/3 ve KVK m.15/1-a uyarınca, genel kapsamdaki yıllara yaygın inşaat ve onarım taahhüt işleri dolayısıyla yapılan hakediş ödemelerinden kesilmesi gereken güncel gelir/kurumlar vergisi stopaj oranı yüzde kaçtır?",
    "opts": [
      "%1",
      "%3",
      "%5",
      "%10",
      "%15"
    ],
    "ans": 2,
    "exp": "3491 sayılı Cumhurbaşkanı Kararı ile 01.03.2021 tarihinden itibaren genel kapsamdaki yıllara yaygın inşaat ve onarım işleri hakediş ödemelerinde stopaj oranı %3'ten %5'e yükseltilmiştir.",
    "wrongExps": [
      "%1 oranı genel oran olmayıp yalnızca 9707 sayılı CBK ile belirlenen raylı ulaşım sistemleri ve gemi inşası işlerine uygulanır.",
      "%3 oranı 01.03.2021 öncesinde yürürlükte olan eski stopaj oranıdır ve güncel mevzuatta yerini %5'e bırakmıştır.",
      null,
      "%10 oranı serbest meslek veya kira gibi farklı stopaj kalemlerinde geçerli olup yıllara yaygın inşaat hakedişlerinde uygulanmaz.",
      "%15 oranı kâr payı dağıtımı gibi farklı gelir unsurlarına ilişkin olup inşaat hakediş stopajı değildir."
    ],
    "tip": "Eski soru bankalarındaki %3 tuzağına düşme: Genel yıllara yaygın inşaat stopajı %5'tir!",
    "lawRef": "GVK m.94/3, KVK m.15/1-a, 3491 sayılı CBK",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_gib_stopaj"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch6_stopaj_genel",
    "groupId": "k15_ch6_stopaj_genel",
    "pastPattern": true,
    "origin": "1015_b3"
  },
  {
    "id": "a3_2",
    "course_id": "1015",
    "ch": 6,
    "subtopic": "Yıllara Yaygın İnşaat Stopajı ve Geçici Vergi",
    "diff": "orta",
    "type": "istisna",
    "q": "9707 sayılı Cumhurbaşkanı Kararı (01.04.2025 yürürlüklü) uyarınca, demiryolu hattı, tramvay, metro gibi raylı ulaşım sistemleri ile gemi inşası ve onarımına ilişkin yıllara yaygın taahhüt işlerinde uygulanan stopaj oranı kaçtır?",
    "opts": [
      "%0",
      "%1",
      "%2",
      "%3",
      "%5"
    ],
    "ans": 1,
    "exp": "9707 sayılı CBK ile 01.04.2025 tarihinden itibaren demiryolu, tramvay, metro gibi raylı ulaşım sistemleri ile gemi inşası ve onarımı kapsamındaki yıllara yaygın işlerde hakediş stopaj oranı %1 olarak belirlenmiştir.",
    "wrongExps": [
      "Bu işler stopajdan tamamen muaf (%0) tutulmamış, indirimli %1 oranına tabi kılınmıştır.",
      null,
      "9707 sayılı CBK'da raylı sistem ve gemi inşası işleri için %2 şeklinde bir oran öngörülmemiştir.",
      "%3 eski genel oran olup 9707 sayılı CBK ile getirilen özel indirimli oran değildir.",
      "%5 genel yıllara yaygın inşaat stopaj oranıdır; raylı sistem ve gemi inşası bu orandan istisna edilmiştir."
    ],
    "tip": "2025 güncel mevzuat bombası: Raylı sistem (metro/tramvay/demiryolu) ve gemi inşasında stopaj %1'dir!",
    "lawRef": "9707 sayılı CBK (RG: 29.03.2025), GVK m.94/3, KVK m.15/1-a",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_gib_stopaj"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch6_stopaj_9707",
    "groupId": "k15_ch6_stopaj_9707",
    "pastPattern": false,
    "origin": "1015_b3"
  },
  {
    "id": "a3_3",
    "course_id": "1015",
    "ch": 6,
    "subtopic": "Yıllara Yaygın İnşaat Stopajı ve Geçici Vergi",
    "diff": "orta",
    "type": "mevzuat",
    "q": "Yıllara yaygın inşaat ve onarım işlerinde gelir/kurumlar vergisi stopajının matrahına ve kapsamına ilişkin aşağıdaki ifadelerden hangisi doğrudur?",
    "opts": [
      "Stopaj yalnızca kesin hakediş üzerinden kesilir, avans ödemelerinden stopaj kesilmez.",
      "Stopaj KDV dahil toplam hakediş tutarı üzerinden hesaplanır.",
      "Stopaj yalnızca işin bittiği yılda yapılan son hakediş ödemesinden kesilir.",
      "Stopaj, avanslar dahil olmak üzere KDV hariç hakediş tutarı üzerinden kesilir.",
      "Stopaj yalnızca nakit ödemelerde uygulanır, hesaben ödeme durumunda doğmaz."
    ],
    "ans": 3,
    "exp": "GVK m.94/3 ve KVK m.15/1-a uyarınca yıllara yaygın inşaat işlerinde avans olarak ödenenler dahil olmak üzere KDV hariç tüm hakediş ödemelerinden (nakden veya hesaben) stopaj kesilir.",
    "wrongExps": [
      "Kanun metni açıkça 'avans olarak ödenenler dahil' ifadesini içerdiğinden iş avanslarından da stopaj kesilmesi zorunludur.",
      "Katma değer vergisi bir harcama vergisi olup stopaj matrahına dahil edilmez; kesinti KDV hariç tutar üzerinden yapılır.",
      "Stopaj her bir ara hakediş ve avans ödemesi aşamasında kesilir, işin sonuna ertelenmez.",
      null,
      "GVK m.94 uyarınca vergi tevkifatı yükümlülüğü hem nakden hem de hesaben yapılan ödemelerde doğar."
    ],
    "tip": "Stopaj matrahı = KDV HARİÇ hakediş + avanslar (nakden veya hesaben).",
    "lawRef": "GVK m.94/3, m.96; KVK m.15/1-a",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_gib_stopaj"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch6_stopaj_matrah",
    "groupId": "k15_ch6_stopaj_matrah",
    "pastPattern": true,
    "origin": "1015_b3"
  },
  {
    "id": "a3_4",
    "course_id": "1015",
    "ch": 6,
    "subtopic": "Yıllara Yaygın İnşaat Stopajı ve Geçici Vergi",
    "diff": "kolay",
    "type": "mevzuat",
    "q": "Yıllara yaygın inşaat taahhüt işinde işveren tarafından hakedişten kesilen %5 vergi stopajı, yüklenici (müteahhit) işletmenin muhasebe kayıtlarında hangi hesaba kaydedilir?",
    "opts": [
      "193 Peşin Ödenen Vergiler ve Fonlar hesabına borç",
      "360 Ödenecek Vergi ve Fonlar hesabına alacak",
      "740 Hizmet Üretim Maliyeti hesabına borç",
      "350 Yıllara Yaygın İnşaat ve Onarım Hakediş Bedelleri hesabına borç",
      "691 Dönem Kârı Vergi ve Diğer Yasal Yükümlülük Karşılıkları hesabına borç"
    ],
    "ans": 0,
    "exp": "Yüklenicinin hakedişinden kesilen stopajlar işin bittiği yılda hesaplanacak gelir/kurumlar vergisinden mahsup edileceği için aktif karakterli 193 Peşin Ödenen Vergiler ve Fonlar hesabının borcuna kaydedilir.",
    "wrongExps": [
      null,
      "360 Ödenecek Vergi ve Fonlar hesabı stopajı kesip vergi dairesine ödeyecek olan işverenin (ödemeyi yapanın) kullanacağı pasif hesaptır.",
      "Vergi stopajı bir üretim maliyeti unsuru değildir; 740 Hizmet Üretim Maliyeti hesabına gider yazılamaz.",
      "350 hesap brüt hakediş tutarının alacak kaydedildiği hesaptır; stopaj bu hesaptan düşülmez.",
      "691 hesap dönem sonunda hesaplanan gelir/kurumlar vergisi karşılığı içindir; kesilen stopajların izlendiği hesap 193'tür."
    ],
    "tip": "Yüklenici için kesilen stopaj alacaktır -> 193 BORÇ; İşveren için vergi dairesine borçtur -> 360 ALACAK.",
    "lawRef": "MSUGT Tekdüzen Hesap Planı (193 Hesap), GVK m.94/3",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_gib_stopaj"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch6_stopaj_193",
    "groupId": "k15_ch6_stopaj_193",
    "pastPattern": true,
    "origin": "1015_b3"
  },
  {
    "id": "a3_5",
    "course_id": "1015",
    "ch": 6,
    "subtopic": "Yıllara Yaygın İnşaat Stopajı ve Geçici Vergi",
    "diff": "orta",
    "type": "hesaplama",
    "q": "Genel kapsamdaki yıllara yaygın bir bina taahhüt işinde düzenlenen hakediş faturasının %20 KDV dahil toplam tutarı 3.600.000 TL'dir. Bu hakediş üzerinden kesilmesi gereken gelir/kurumlar vergisi stopajı kaç TL'dir?",
    "opts": [
      "90.000 TL",
      "120.000 TL",
      "144.000 TL",
      "150.000 TL",
      "180.000 TL"
    ],
    "ans": 3,
    "exp": "Öncelikle KDV hariç matrah bulunur: 3.600.000 / 1,20 = 3.000.000 TL. Genel yıllara yaygın inşaat stopajı KDV hariç tutar üzerinden %5 olarak hesaplanır: 3.000.000 × %5 = 150.000 TL.",
    "wrongExps": [
      "90.000 TL, güncel %5 yerine yürürlükten kalkmış eski %3 oranının uygulanmasıyla (3.000.000 × %3) bulunur.",
      "120.000 TL, hatalı olarak %4 oranı uygulanmasıyla elde edilen geçersiz tutardır.",
      "144.000 TL, KDV ayrıştırmasını 3.600.000 × 0,80 = 2.880.000 TL şeklinde yanlış yaparak %5 uygulanmasının sonucudur.",
      null,
      "180.000 TL, stopajın KDV dahil 3.600.000 TL tutar üzerinden %5 hesaplanması hatasından kaynaklanır."
    ],
    "tip": "KDV dahil tutar verilirse önce 1,20'ye bölerek KDV'yi arındır, sonra %5 stopaj al!",
    "lawRef": "GVK m.94/3, KVK m.15/1-a",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_gib_stopaj"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch6_stopaj_hesap",
    "groupId": "k15_ch6_stopaj_hesap",
    "pastPattern": true,
    "origin": "1015_b3"
  },
  {
    "id": "a3_6",
    "course_id": "1015",
    "ch": 6,
    "subtopic": "Yıllara Yaygın İnşaat Stopajı ve Geçici Vergi",
    "diff": "zor",
    "type": "hesaplama",
    "q": "Bir yüklenici firma 2025 yılı Mayıs ayında, KDV hariç 20.000.000 TL tutarında bir metro (raylı ulaşım sistemi) inşaatı hakedişi ile KDV hariç 10.000.000 TL tutarında bir hastane binası inşaatı hakedişi düzenlemiştir. Her iki iş de yıllara yaygın olduğuna göre, bu iki hakedişten kesilecek toplam stopaj tutarı kaç TL'dir?",
    "opts": [
      "300.000 TL",
      "600.000 TL",
      "700.000 TL",
      "1.100.000 TL",
      "1.500.000 TL"
    ],
    "ans": 2,
    "exp": "9707 sayılı CBK uyarınca 01.04.2025 sonrası metro inşaatı hakedişinden %1 stopaj (20.000.000 × %1 = 200.000 TL), genel kapsamdaki hastane inşaatı hakedişinden %5 stopaj (10.000.000 × %5 = 500.000 TL) kesilir. Toplam stopaj = 200.000 + 500.000 = 700.000 TL'dir.",
    "wrongExps": [
      "300.000 TL, her iki hakedişe de %1 oranı uygulanması (30.000.000 × %1) hatasından kaynaklanır.",
      "600.000 TL, metro işine hatalı olarak %0,5 veya hastane işine farklı oran uygulanmasıyla çıkan yanlış tutardır.",
      null,
      "1.100.000 TL, metro işine eski %3 oranı (600.000 TL) ve hastane işine %5 (500.000 TL) uygulanmasının sonucudur.",
      "1.500.000 TL, 9707 sayılı CBK istisnasını göz ardı ederek her iki işe de %5 uygulanmasıyla (30.000.000 × %5) bulunur."
    ],
    "tip": "Aynı soruda iki farklı iş türü varsa ayır: Raylı sistem/gemi %1, diğer binalar %5!",
    "lawRef": "9707 sayılı CBK, GVK m.94/3, KVK m.15/1-a",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_gib_stopaj"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch6_stopaj_karma",
    "groupId": "k15_ch6_stopaj_karma",
    "pastPattern": false,
    "origin": "1015_b3"
  },
  {
    "id": "a3_7",
    "course_id": "1015",
    "ch": 6,
    "subtopic": "Yıllara Yaygın İnşaat Stopajı ve Geçici Vergi",
    "diff": "kolay",
    "type": "olumsuz",
    "q": "GVK m.42 kapsamındaki yıllara yaygın inşaat ve onarım işlerinin geçici vergi ve yıllık beyan rejimiyle ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
    "opts": [
      "Bu işlerden elde edilen kazançlar üzerinden üçer aylık geçici vergi beyan edilmez.",
      "İşin kâr veya zararı kesin olarak işin bittiği takvim yılında tespit edilir.",
      "İşin bittiği yılda tespit edilen kazanç, o yılın yıllık gelir veya kurumlar vergisi beyannamesine dahil edilir.",
      "Yıllara yaygın inşaat işi yanında ticari mal satışı varsa, mal satışından doğan kazanç geçici vergiye tabidir.",
      "İş devam ederken alınan hakedişler geçici vergi matrahına gelir olarak eklenir."
    ],
    "ans": 4,
    "exp": "GVK Mükerrer m.120 uyarınca yıllara yaygın inşaat ve onarım işlerinden elde edilen kazançlar geçici vergi kapsamı dışındadır; iş devam ederken alınan hakedişler 350 hesapta izlenir ve geçici vergi matrahına eklenmez.",
    "wrongExps": [
      "Doğrudur; GVK Mük. m.120 gereği yıllara yaygın inşaat kazançları geçici vergiye tabi tutulmaz.",
      "Doğrudur; GVK m.42 hükmüne göre kâr veya zarar işin bittiği yılda kesin olarak belirlenir.",
      "Doğrudur; işin bittiği yılın kazancı ilgili dönemin yıllık beyannamesiyle beyan edilir.",
      "Doğrudur; geçici vergi muafiyeti yalnızca GVK m.42 kapsamındaki inşaat işine özgüdür, diğer ticari faaliyetler geçici vergiye tabidir.",
      null
    ],
    "tip": "Yıllara yaygın inşaatta geçici vergi YOKTUR; hakedişler bitime kadar 350 hesapta bekler.",
    "lawRef": "GVK m.42, GVK Mük. m.120",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_gib_stopaj"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch6_gecici_vergi",
    "groupId": "k15_ch6_gecici_vergi",
    "pastPattern": true,
    "origin": "1015_b3"
  },
  {
    "id": "a3_8",
    "course_id": "1015",
    "ch": 6,
    "subtopic": "Yıllara Yaygın İnşaat Stopajı ve Geçici Vergi",
    "diff": "orta",
    "type": "karsilastirma",
    "q": "Aynı takvim yılı içinde başlayıp aynı yıl içinde tamamlanan (örneğin 15.02.2025 – 20.11.2025) bir inşaat taahhüt işi ile yıllara yaygın bir taahhüt işinin vergilendirilmesi karşılaştırıldığında hangisi doğrudur?",
    "opts": [
      "Aynı yıl biten taahhüt işinde %5 stopaj uygulanmaz, ancak elde edilen kazanç geçici vergiye tabidir.",
      "Aynı yıl biten taahhüt işinde de %5 stopaj uygulanır ve geçici vergi beyan edilmez.",
      "Her iki iş türünde de %5 stopaj uygulanır, ancak yalnızca yıllara yaygın olanda geçici vergi ödenir.",
      "Aynı yıl biten taahhüt işinde hem stopaj hem de geçici vergi muafiyeti birlikte uygulanır.",
      "Yıllara yaygın işte geçici vergi her çeyrekte ödenir, aynı yıl biten işte yalnızca yıl sonunda ödenir."
    ],
    "ans": 0,
    "exp": "Aynı takvim yılında başlayıp biten taahhüt işleri GVK m.42 kapsamına girmez; bu nedenle hakedişlerden %5 stopaj kesilmez, elde edilen kazanç ise normal ticari kazanç gibi geçici vergiye tabi tutulur.",
    "wrongExps": [
      null,
      "GVK m.94/3 stopajı yalnızca birden fazla takvim yılına sirayet eden işler içindir; aynı yıl biten işlerde stopaj yapılmaz.",
      "Yıllara yaygın işlerde geçici vergi ödenmez, aynı yıl biten işlerde ise stopaj uygulanmaz; ifadeler tamamen ters verilmiştir.",
      "Aynı yıl biten işlerde geçici vergi muafiyeti söz konusu değildir; normal geçici vergi rejimine tabidir.",
      "Yıllara yaygın işler geçici vergiye tabi olmadığı gibi, aynı yıl biten işler de ilgili çeyreklerde geçici vergiye tabidir."
    ],
    "tip": "Altın simetri: Aynı yıl biten taahhüt = Stopaj YOK + Geçici Vergi VAR | Yıllara yaygın = Stopaj VAR + Geçici Vergi YOK.",
    "lawRef": "GVK m.42, m.94/3, Mük. m.120",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_gib_stopaj"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch6_ayni_yil_karsilastirma",
    "groupId": "k15_ch6_ayni_yil_karsilastirma",
    "pastPattern": true,
    "origin": "1015_b3"
  },
  {
    "id": "a3_9",
    "course_id": "1015",
    "ch": 6,
    "subtopic": "Yıllara Yaygın İnşaat Stopajı ve Geçici Vergi",
    "diff": "zor",
    "type": "vaka",
    "q": "10.04.2025 tarihinde başlayıp 15.11.2025 tarihinde bitirilmesi sözleşmeye bağlanan bir taahhüt işinde, Haziran ve Eylül aylarında stopajsız iki hakediş ödenmiştir. 20.10.2025 tarihinde yapılan ek sözleşmeyle işin bitim tarihi 30.03.2026'ya uzatılmıştır. Bu durumda %5 stopaj uygulaması nasıl yapılır?",
    "opts": [
      "İşin başlangıçtaki sözleşmesi aynı yıl içinde bittiği için 2026'daki ödemelerden de stopaj kesilmez.",
      "Haziran ve Eylül hakedişleri dahil tüm hakedişler için geriye dönük düzeltme beyannamesiyle %5 stopaj ödenir.",
      "Yalnızca 01.01.2026 tarihinden sonra ödenen hakedişlerden %5 stopaj kesilir.",
      "20.10.2025 tarihinden sonraki hakedişlerden %5 stopaj kesilir; önceki ödemelere uygulanmaz.",
      "Stopaj yerine yalnızca 2025 yıl sonu kârı üzerinden %25 geçici vergi hesaplanır."
    ],
    "ans": 3,
    "exp": "Başlangıçta aynı yılda bitirilmesi öngörülen bir taahhüt işi süre uzatımıyla ertesi yıla sarkarsa, iş bu durumun kesinleştiği (ek sözleşme/süre uzatımı) tarihten itibaren yıllara yaygın hâle gelir. Bu tarihten sonra yapılan hakediş ödemelerinden %5 stopaj kesilir; önceki ödemelere geriye dönük kesinti yapılmaz.",
    "wrongExps": [
      "Süre uzatımıyla iş fiilen birden fazla takvim yılına sirayet ettiğinden yıllara yaygın rejime geçer ve stopaj doğar.",
      "Süre uzatımından önce ödenen hakedişler o tarihte yıllara yaygın kapsamda olmadığından geriye dönük stopaj tarhiyatı yapılmaz.",
      "Stopaj yükümlülüğü yeni yılın başını beklemez; işin yıllara yaygın hâle geldiği ek sözleşme tarihinden sonraki ilk ödemeyle başlar.",
      null,
      "İş yıllara yaygın hâle geldikten sonra geçici vergi kapsamından çıkar ve stopaj rejimine girer."
    ],
    "tip": "Sonradan ertesi yıla sarkan işte stopaj, süre uzatımı/ek sözleşme tarihinden SONRAKİ ödemelerde başlar (geriye yürümez).",
    "lawRef": "GVK m.42, m.94/3, 1 Seri No.lu KVK Genel Tebliği (m.15.3.1.1)",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_gib_stopaj"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch6_sure_uzatimi_stopaj",
    "groupId": "k15_ch6_sure_uzatimi_stopaj",
    "pastPattern": true,
    "origin": "1015_b3"
  },
  {
    "id": "a3_10",
    "course_id": "1015",
    "ch": 6,
    "subtopic": "Yıllara Yaygın İnşaat Stopajı ve Geçici Vergi",
    "diff": "orta",
    "type": "vaka",
    "q": "Yıllara yaygın bir okul inşaatı taahhüdünü üstlenen ABC İnşaat A.Ş., sözleşme gereği işverenden 4.000.000 TL tutarında iş avansı almış ve %5 stopaj kesildikten sonra kalan tutar banka hesabına yatırılmıştır. ABC İnşaat A.Ş.'nin yapması gereken yevmiye kaydı aşağıdakilerden hangisidir?",
    "opts": [
      "102 Bankalar (B) 3.800.000 / 193 Peşin Ödenen Vergiler (B) 200.000 / 340 Alınan Sipariş Avansları (A) 4.000.000",
      "102 Bankalar (B) 4.000.000 / 340 Alınan Sipariş Avansları (A) 3.800.000 / 360 Ödenecek Vergiler (A) 200.000",
      "102 Bankalar (B) 3.800.000 / 770 Genel Yönetim Giderleri (B) 200.000 / 600 Yurtiçi Satışlar (A) 4.000.000",
      "102 Bankalar (B) 3.800.000 / 193 Peşin Ödenen Vergiler (B) 200.000 / 600 Yurtiçi Satışlar (A) 4.000.000",
      "102 Bankalar (B) 3.880.000 / 193 Peşin Ödenen Vergiler (B) 120.000 / 340 Alınan Sipariş Avansları (A) 4.000.000"
    ],
    "ans": 0,
    "exp": "4.000.000 TL iş avansından %5 stopaj (200.000 TL) kesilerek 193 Peşin Ödenen Vergiler ve Fonlar hesabına borç, kalan 3.800.000 TL 102 Bankalar hesabına borç, toplam 4.000.000 TL ise 340 Alınan Sipariş Avansları (veya ilgili 350 alt avans) hesabına alacak kaydedilir.",
    "wrongExps": [
      null,
      "Stopaj yüklenici tarafından değil işveren tarafından kesilip ödenir; bu yüzden yüklenici 360 hesabı kullanmaz ve bankaya net 3.800.000 TL girer.",
      "Kesilen stopaj gider (770) değildir, ayrıca yıllara yaygın işte alınan avans 600 Yurtiçi Satışlar hasılatına yazılamaz.",
      "Yıllara yaygın inşaat tamamlanmadan alınan avanslar 600 Yurtiçi Satışlar hesabına gelir kaydedilemez.",
      "120.000 TL tutarı güncel %5 yerine eski %3 oranıyla hesaplandığı için hatalıdır."
    ],
    "tip": "Yüklenici kaydı: 102 Bankalar (B) + 193 Peşin Ödenen Vergiler (B) = Brüt Avans (340 A).",
    "lawRef": "GVK m.94/3, MSUGT (193, 340 Hesaplar)",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_gib_stopaj"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch6_avans_yevmiye",
    "groupId": "k15_ch6_avans_yevmiye",
    "pastPattern": true,
    "origin": "1015_b3"
  },
  {
    "id": "a3_11",
    "course_id": "1015",
    "ch": 6,
    "subtopic": "Yıllara Yaygın İnşaat Stopajı ve Geçici Vergi",
    "diff": "zor",
    "type": "oncul",
    "q": "Yıllara yaygın inşaat işlerinde hakedişlerden kesilen %5 stopajların mahsubu ve muhasebeleştirilmesiyle ilgili aşağıdaki ifadelerden hangileri doğrudur?\nI. Kesilen stopajlar, işin devam ettiği yıllardaki diğer faaliyetlerden doğan geçici vergiden mahsup edilebilir.\nII. Kesilen stopajlar, yalnızca işin bittiği yılın yıllık gelir veya kurumlar vergisi beyannamesinde hesaplanan vergiden mahsup edilir.\nIII. İşin bittiği yılda hesaplanan vergiden fazla olan stopaj tutarı mükellefe mahsuben veya nakden iade edilebilir.",
    "opts": [
      "Yalnız I",
      "Yalnız II",
      "I ve III",
      "II ve III",
      "I, II ve III"
    ],
    "ans": 3,
    "exp": "Yıllara yaygın inşaat hakedişlerinden kesilen stopajlar, iş devam ederken başka faaliyetlerin geçici vergisinden mahsup edilemez (I yanlış). Yalnızca işin bittiği yılın yıllık beyannamesinde hesaplanan vergiden mahsup edilir (II doğru) ve mahsup edilemeyen fazla kısım iade alınabilir (III doğru).",
    "wrongExps": [
      "I. öncül yanlıştır; yıllara yaygın iş bitmeden o işe ait stopajlar diğer faaliyetlerin geçici vergisinden mahsup edilemez.",
      "III. öncül de doğru olduğu için yalnızca II seçeneği eksiktir.",
      "I. öncül yanlış olduğundan I ve III birleşimi hatalıdır.",
      null,
      "I. öncül geçici vergiden mahsup yasağına aykırı olduğu için tüm öncüller doğru olamaz."
    ],
    "tip": "193'te biriken inşaat stopajları iş bitene kadar bekler; iş bitince yıllık vergiden mahsup edilir, artanı iade alınır.",
    "lawRef": "GVK m.121, KVK m.34",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_gib_stopaj"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch6_stopaj_mahsup",
    "groupId": "k15_ch6_stopaj_mahsup",
    "pastPattern": true,
    "origin": "1015_b3"
  },
  {
    "id": "a3_12",
    "course_id": "1015",
    "ch": 6,
    "subtopic": "Yıllara Yaygın İnşaat Stopajı ve Geçici Vergi",
    "diff": "orta",
    "type": "mevzuat",
    "q": "Yıllara yaygın bir inşaat taahhüt işini üstlenen ana yüklenici şirketin, bu işin bir bölümünü yine birden fazla takvim yılına sirayet edecek şekilde bir alt yükleniciye (taşerona) devretmesi hâlinde stopaj uygulaması nasıl olur?",
    "opts": [
      "Ana yüklenici zaten işverence stopaja tabi tutulduğu için taşeron hakedişlerinden ayrıca stopaj kesmez.",
      "Taşeron hakedişlerinden stopajı ana yüklenici değil, doğrudan asıl işveren keser.",
      "Taşeron hakedişlerinden yalnızca %1 indirimli stopaj kesilir.",
      "Taşerona ödenen tutarlarda stopaj yerine yalnızca KDV tevkifatı uygulanır.",
      "Ana yüklenici, taşerona ödediği hakediş ve avanslardan %5 stopaj kesip muhtasarla beyan eder."
    ],
    "ans": 4,
    "exp": "Alt yükleniciye (taşerona) yaptırılan iş de birden fazla takvim yılına sirayet eden inşaat taahhüt işi niteliğindeyse, ödemeyi yapan ana yüklenici GVK m.94/3 ve KVK m.15/1-a uyarınca taşeron hakedişlerinden %5 stopaj kesip muhtasar beyanname ile beyan etmek zorundadır.",
    "wrongExps": [
      "Ana yüklenicinin kendi hakedişinden stopaj kesilmesi, taşerona yaptığı ödemelerdeki vergi sorumluluğunu ortadan kaldırmaz.",
      "Stopaj sorumluluğu ödemeyi bizzat yapan kişiye (ana yükleniciye) aittir; asıl işveren taşeronla sözleşme tarafı değildir.",
      "%1 oranı taşeronluk ilişkisine değil, 9707 sayılı CBK kapsamındaki raylı sistem ve gemi inşası işlerine özgüdür.",
      "KDV tevkifatı ile gelir/kurumlar vergisi stopajı birbirinden bağımsız yükümlülüklerdir; ikisi birlikte uygulanır.",
      null
    ],
    "tip": "Taşeronun işi de yıllara yaygınsa, ana yüklenici işveren gibi davranır ve taşerondan %5 stopaj keser.",
    "lawRef": "GVK m.94/3, KVK m.15/1-a",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_gib_stopaj"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch6_taseron_stopaj",
    "groupId": "k15_ch6_taseron_stopaj",
    "pastPattern": true,
    "origin": "1015_b3"
  },
  {
    "id": "a3_13",
    "course_id": "1015",
    "ch": 6,
    "subtopic": "Yıllara Yaygın İnşaat Stopajı ve Geçici Vergi",
    "diff": "zor",
    "type": "hesaplama",
    "q": "Başka faaliyeti bulunmayan XYZ İnşaat A.Ş., 2024 yılında başladığı genel kapsamdaki yıllara yaygın inşaat işini 2025 yılında tamamlamıştır. İş boyunca toplam KDV hariç 45.000.000 TL hakediş tahsil etmiş ve %5 stopaj kesilmiştir. İşin tamamlanmasıyla 12.000.000 TL safi kurum kazancı elde edildiğine göre (%25 KVK oranıyla), yıllık kurumlar vergisi beyannamesinde ödenecek nihai kurumlar vergisi kaç TL'dir?",
    "opts": [
      "300.000 TL",
      "500.000 TL",
      "750.000 TL",
      "1.250.000 TL",
      "3.000.000 TL"
    ],
    "ans": 2,
    "exp": "Hesaplanan Kurumlar Vergisi = 12.000.000 × %25 = 3.000.000 TL'dir. İş boyunca kesilip 193 hesapta biriken %5 stopaj = 45.000.000 × %5 = 2.250.000 TL'dir. Ödenecek nihai vergi = 3.000.000 − 2.250.000 = 750.000 TL olarak bulunur.",
    "wrongExps": [
      "300.000 TL, hatalı olarak %20 KVK oranı (2.400.000 TL) varsayılıp 2.100.000 TL düşülmesiyle elde edilen yanlış tutardır.",
      "500.000 TL, hesaplanan vergi veya stopaj çarpımında yapılan aritmetik hatadan kaynaklanır.",
      null,
      "1.250.000 TL, stopajın hatalı şekilde 1.750.000 TL alınmasıyla bulunan geçersiz sonuçtur.",
      "3.000.000 TL, daha önce kesilen 2.250.000 TL stopaj mahsup edilmeden bulunan brüt kurumlar vergisidir."
    ],
    "tip": "Ödenecek KVK = (Kazanç × %25) − (Toplam KDV Hariç Hakediş × %5).",
    "lawRef": "KVK m.15/1-a, m.32, m.34",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_gib_stopaj"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch6_kvk_mahsup_hesap",
    "groupId": "k15_ch6_kvk_mahsup_hesap",
    "pastPattern": true,
    "origin": "1015_b3"
  },
  {
    "id": "a3_14",
    "course_id": "1015",
    "ch": 6,
    "subtopic": "Yıllara Yaygın İnşaat Stopajı ve Geçici Vergi",
    "diff": "orta",
    "type": "oran",
    "q": "5520 sayılı Kurumlar Vergisi Kanunu m.32 uyarınca, sermaye şirketi (A.Ş. veya Ltd. Şti.) statüsündeki inşaat ve taahhüt işletmelerinin (finans kurumu olmayan) kurum kazançlarına uygulanan genel Kurumlar Vergisi oranı yüzde kaçtır?",
    "opts": [
      "%20",
      "%22",
      "%23",
      "%25",
      "%30"
    ],
    "ans": 3,
    "exp": "7456 sayılı Kanun ile KVK m.32'de yapılan değişiklik sonrasında finansal kuruluşlar dışındaki genel kurumlar (inşaat şirketleri dahil) için yürürlükteki Kurumlar Vergisi oranı %25'tir.",
    "wrongExps": [
      "%20 eski genel kurumlar vergisi oranı olup 7456 sayılı Kanun değişikliğiyle yükseltilmiştir.",
      "%22 oranı 2018–2020 dönemlerinde geçici olarak uygulanan eski orandır.",
      "%23 oranı 2022 yılında geçici olarak uygulanan eski orandır.",
      null,
      "%30 oranı bankalar, finansal kiralama ve sigorta şirketleri gibi finansal kurumlar için geçerlidir."
    ],
    "tip": "Güncel genel KVK oranı %25 (finansal kurumlar %30); eski %20/%22/%23 oranlarına dikkat!",
    "lawRef": "5520 sayılı KVK m.32",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_gib_stopaj"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch6_kvk_oran",
    "groupId": "k15_ch6_kvk_oran",
    "pastPattern": true,
    "origin": "1015_b3"
  },
  {
    "id": "a3_15",
    "course_id": "1015",
    "ch": 6,
    "subtopic": "Yıllara Yaygın İnşaat Stopajı ve Geçici Vergi",
    "diff": "zor",
    "type": "coklu",
    "q": "Yıllara yaygın inşaat işlerinde stopaj ve muhasebe uygulamasına ilişkin aşağıdakilerden hangileri doğrudur?\nI. Yalnızca inşaat malzemesi tedarikine ilişkin satış sözleşmeleri GVK m.42 ve %5 stopaj kapsamına girmez.\nII. Döviz cinsinden ödenen yıllara yaygın hakedişlerde stopaj, ödeme günündeki TCMB döviz alış kuru üzerinden TL'ye çevrilerek hesaplanır.\nIII. İşin bittiği yılın sonunda 193 hesapta biriken stopajlar, 371 Dönem Kârının Peşin Ödenen Vergi ve Diğer Yükümlülükleri hesabına devredilir.",
    "opts": [
      "Yalnız I",
      "I ve II",
      "I ve III",
      "II ve III",
      "I, II ve III"
    ],
    "ans": 4,
    "exp": "Üç ifade de doğrudur: Sadece malzeme satışı taahhüt inşaatı değildir ve stopaja tabi tutulmaz (I); dövizli ödemelerde ödeme günündeki TCMB döviz alış kuru esas alınır (II); işin bittiği yıl sonunda 193 hesaptaki stopajlar 371 hesaba aktarılarak bilançoda 370 hesapla karşılaştırılır (III).",
    "wrongExps": [
      "II ve III. öncüller de mevzuata ve Tekdüzen Hesap Planına uygun olduğundan yalnız I eksiktir.",
      "III. öncül Tekdüzen Hesap Planı dönem sonu kapanış kuralı gereği doğru olduğu için I ve II eksiktir.",
      "II. öncül dövizli hakediş değerleme kuralına uygun olduğu için I ve III eksiktir.",
      "I. öncül sadece malzeme satışının GVK m.42 dışında kalması kuralı gereği doğru olduğundan II ve III eksiktir.",
      null
    ],
    "tip": "İş bitince 193 -> 371 devri yapılır; sadece malzeme satışında inşaat stopajı olmaz.",
    "lawRef": "GVK m.42, m.94/3, VUK m.280, MSUGT (193, 371 Hesaplar)",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_gib_stopaj"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch6_stopaj_detay",
    "groupId": "k15_ch6_stopaj_detay",
    "pastPattern": false,
    "origin": "1015_b3"
  },
  {
    "id": "a3_16",
    "course_id": "1015",
    "ch": 6,
    "subtopic": "Yapım İşlerinde KDV ve KDV Tevkifatı",
    "diff": "kolay",
    "type": "oran",
    "q": "KDV Genel Uygulama Tebliği (601 kodu) uyarınca, yapım işleri ile bu işlerle birlikte ifa edilen mühendislik-mimarlık ve etüt-proje hizmetlerinde uygulanan güncel KDV tevkifat oranı nedir?",
    "opts": [
      "2/10",
      "3/10",
      "4/10",
      "5/10",
      "7/10"
    ],
    "ans": 2,
    "exp": "35 Seri No.lu KDV Tebliği ile 01.03.2021 tarihinden itibaren yapım işleri ile bu işlerle birlikte ifa edilen mühendislik-mimarlık ve etüt-proje hizmetlerinde (601 kodu) KDV tevkifat oranı 3/10'dan 4/10'a çıkarılmıştır.",
    "wrongExps": [
      "2/10 oranı yük taşımacılığı hizmeti gibi farklı hizmet türlerinde uygulanan tevkifat oranıdır.",
      "3/10 oranı 01.03.2021 öncesinde geçerli olan eski yapım işi tevkifat oranıdır.",
      null,
      "5/10 oranı fason tekstil, servis taşımacılığı veya bazı bakım-onarım hizmetlerinde uygulanan orandır.",
      "7/10 oranı makine-teçhizat bakım onarım hizmetleri gibi farklı hizmet gruplarına aittir."
    ],
    "tip": "Eski 3/10 tuzağına düşme: Yapım işleri (601) güncel KDV tevkifatı 4/10'dur!",
    "lawRef": "KDV Genel Uygulama Tebliği I/C-2.1.3.2.1 (35 Seri No.lu Tebliğ)",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_gib_kdv"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch6_tevkifat_oran",
    "groupId": "k15_ch6_tevkifat_oran",
    "pastPattern": true,
    "origin": "1015_b3"
  },
  {
    "id": "a3_17",
    "course_id": "1015",
    "ch": 6,
    "subtopic": "Yapım İşlerinde KDV ve KDV Tevkifatı",
    "diff": "orta",
    "type": "mevzuat",
    "q": "Yapım işlerinde (601 kodu) 4/10 KDV tevkifatının uygulanacağı alıcılar ve parasal sınır açısından aşağıdakilerden hangisi doğrudur?",
    "opts": [
      "Belirlenmiş alıcılara sınır olmadan; diğer KDV mükelleflerine KDV dahil 5.000.000 TL üzeri uygulanır.",
      "Hem belirlenmiş alıcılara hem diğer KDV mükelleflerine KDV hariç 5.000.000 TL ve üzerindeyse uygulanır.",
      "Yalnızca kamu kurum ve kuruluşlarına yapılan yapım işlerinde uygulanır, özel şirketlere uygulanmaz.",
      "Diğer KDV mükelleflerine KDV dahil bedel 2.000.000 TL ve üzerindeyse uygulanır.",
      "Belirlenmiş alıcılara KDV dahil 1.000.000 TL ve üzerindeyse uygulanır, diğer KDV mükelleflerine uygulanmaz."
    ],
    "ans": 0,
    "exp": "KDV Genel Uygulama Tebliği uyarınca yapım işlerinde 4/10 tevkifat; belirlenmiş alıcılara karşı (genel fatura tevkifat sınırı saklı kalmak üzere) özel bir proje sınırı aranmaksızın, diğer KDV mükelleflerine karşı ise KDV dahil bedeli 5.000.000 TL ve üzerinde olan işlerde uygulanır.",
    "wrongExps": [
      null,
      "Belirlenmiş alıcılarda 5.000.000 TL proje sınırı aranmaz ve sınır KDV hariç değil KDV dahil tutar üzerinden ölçülür.",
      "Özel sektördeki diğer KDV mükelleflerine yapılan KDV dahil 5.000.000 TL ve üzeri yapım işleri de tevkifata tabidir.",
      "5.000.000 TL sınırı geçerlidir; 2.000.000 TL şeklinde bir yapım işi tevkifat sınırı bulunmamaktadır.",
      "Belirlenmiş alıcılarda 1.000.000 TL sınırı yoktur ve diğer KDV mükellefleri de 5.000.000 TL üzeri işlerde kapsamdadır."
    ],
    "tip": "Belirlenmiş alıcı -> Sınır YOK | Diğer KDV mükellefi -> KDV DAHİL 5.000.000 TL ve üzeri!",
    "lawRef": "KDV Genel Uygulama Tebliği I/C-2.1.3.2.1.1",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_gib_kdv"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch6_tevkifat_sinir",
    "groupId": "k15_ch6_tevkifat_sinir",
    "pastPattern": true,
    "origin": "1015_b3"
  },
  {
    "id": "a3_18",
    "course_id": "1015",
    "ch": 6,
    "subtopic": "Yapım İşlerinde KDV ve KDV Tevkifatı",
    "diff": "orta",
    "type": "merci",
    "q": "Yapım işleri kapsamında tevkif edilen 4/10 oranındaki katma değer vergisi kim tarafından ve hangi beyanname ile vergi dairesine beyan edilir?",
    "opts": [
      "Yüklenici tarafından 1 No.lu KDV Beyannamesi ile",
      "Alıcı (işveren) tarafından yalnızca yıllık kurumlar vergisi beyannamesi ile",
      "Alıcı (işveren) tarafından Muhtasar ve Prim Hizmet Beyannamesi ile",
      "Yüklenici tarafından 2 No.lu KDV Beyannamesi ile",
      "Alıcı (işveren) tarafından 2 No.lu KDV Beyannamesi ile sorumlu sıfatıyla"
    ],
    "ans": 4,
    "exp": "Kısmi KDV tevkifatında tevkif edilen 4/10'luk kısım, hizmetin alıcısı (işveren) tarafından sorumlu sıfatıyla 2 No.lu KDV Beyannamesi (KDV-2) ile beyan edilip vergi dairesine ödenir. Yüklenici ise kalan 6/10'luk KDV'yi 1 No.lu KDV Beyannamesi ile beyan eder.",
    "wrongExps": [
      "Yüklenici 1 No.lu KDV Beyannamesinde yalnızca tevkifat dışında kalan 6/10'luk KDV kısmını beyan eder.",
      "KDV aylık vergilendirme dönemine tabidir; yıllık kurumlar vergisi beyannamesiyle beyan edilmez.",
      "Muhtasar ve Prim Hizmet Beyannamesi ile %5 gelir/kurumlar vergisi stopajı beyan edilir, KDV tevkifatı beyan edilmez.",
      "2 No.lu KDV Beyannamesini satıcı (yüklenici) değil, vergi sorumlusu sıfatıyla alıcı verir.",
      null
    ],
    "tip": "%5 Stopaj -> Muhtasar (MPHB) | 4/10 KDV Tevkifatı -> Alıcının KDV-2 Beyannamesi!",
    "lawRef": "KDVK m.9/1, KDV Genel Uygulama Tebliği I/C-2.1.1",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_gib_kdv"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch6_kdv2_beyan",
    "groupId": "k15_ch6_kdv2_beyan",
    "pastPattern": true,
    "origin": "1015_b3"
  },
  {
    "id": "a3_19",
    "course_id": "1015",
    "ch": 6,
    "subtopic": "Yapım İşlerinde KDV ve KDV Tevkifatı",
    "diff": "zor",
    "type": "hesaplama",
    "q": "Bir kamu idaresine (belirlenmiş alıcı) yapılan yıllara yaygın bina inşaatı işinde KDV hariç 10.000.000 TL tutarında hakediş düzenlenmiştir. %20 KDV, 4/10 KDV tevkifatı ve %5 gelir/kurumlar vergisi stopajı uygulandığında, işverenin yüklenicinin banka hesabına net ödeyeceği tutar kaç TL'dir?",
    "opts": [
      "10.300.000 TL",
      "10.500.000 TL",
      "10.700.000 TL",
      "10.900.000 TL",
      "11.500.000 TL"
    ],
    "ans": 2,
    "exp": "KDV hariç hakediş = 10.000.000 TL. Toplam KDV (%20) = 2.000.000 TL. 4/10 KDV tevkifatı = 800.000 TL olduğundan yükleniciye ödenecek 6/10 KDV = 1.200.000 TL'dir. %5 stopaj = 10.000.000 × %5 = 500.000 TL'dir. Net ödenecek tutar = 10.000.000 + 1.200.000 − 500.000 = 10.700.000 TL.",
    "wrongExps": [
      "10.300.000 TL, 4/10 yerine hatalı olarak 6/10 KDV tevkifatı yapılıp satıcıya 4/10 KDV bırakılmasıyla bulunur.",
      "10.500.000 TL, KDV tevkifatı sonrası ödenecek KDV tutarının eksik hesaplanmasından kaynaklanır.",
      null,
      "10.900.000 TL, eski %3 stopaj (300.000 TL) uygulanmasıyla (10.000.000 + 1.200.000 − 300.000) ortaya çıkan tuzak cevaptır.",
      "11.500.000 TL, 4/10 KDV tevkifatı yapılmadan tüm 2.000.000 TL KDV'nin satıcıya ödenmesiyle (12.000.000 − 500.000) bulunur."
    ],
    "tip": "Net Ödeme = Hakediş + (KDV × 6/10) − (Hakediş × %5) -> 10M + 1,2M − 0,5M = 10,7M TL!",
    "lawRef": "GVK m.94/3, KVK m.15/1-a, KDV GUT I/C-2.1.3.2.1",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_gib_stopaj",
      "s1015_gib_kdv"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch6_net_hakedis_hesap",
    "groupId": "k15_ch6_net_hakedis_hesap",
    "pastPattern": true,
    "origin": "1015_b3"
  },
  {
    "id": "a3_20",
    "course_id": "1015",
    "ch": 6,
    "subtopic": "Yapım İşlerinde KDV ve KDV Tevkifatı",
    "diff": "zor",
    "type": "hesaplama",
    "q": "Yıllara yaygın bir inşaat taahhüt işinde belediyeye (belirlenmiş alıcı) KDV hariç 5.000.000 TL hakediş faturası düzenlenmiş; %20 KDV, 4/10 KDV tevkifatı ve %5 stopaj uygulanarak net tutar yüklenicinin bankasına yatırılmıştır. Yüklenicinin yevmiye kaydında 102 Bankalar (B) ve 391 Hesaplanan KDV (A) tutarları sırasıyla kaç TL'dir?",
    "opts": [
      "102 Bankalar: 5.350.000 TL | 391 Hesaplanan KDV: 600.000 TL",
      "102 Bankalar: 5.350.000 TL | 391 Hesaplanan KDV: 1.000.000 TL",
      "102 Bankalar: 5.750.000 TL | 391 Hesaplanan KDV: 1.000.000 TL",
      "102 Bankalar: 5.450.000 TL | 391 Hesaplanan KDV: 600.000 TL",
      "102 Bankalar: 5.150.000 TL | 391 Hesaplanan KDV: 400.000 TL"
    ],
    "ans": 0,
    "exp": "KDV hariç hakediş = 5.000.000 TL (350 Alacak). Toplam %20 KDV = 1.000.000 TL olup 4/10'u (400.000 TL) alıcıca tevkif edildiğinden yüklenici 391 Hesaplanan KDV hesabına yalnızca 6/10'luk kısım olan 600.000 TL alacak yazar. %5 stopaj = 250.000 TL (193 Borç). 102 Bankalar (Borç) = 5.000.000 + 600.000 − 250.000 = 5.350.000 TL olur.",
    "wrongExps": [
      null,
      "391 Hesaplanan KDV hesabına tevkif edilen 400.000 TL dahil edilmez; satıcı yalnızca 600.000 TL beyan eder.",
      "5.750.000 TL ve 1.000.000 TL değerleri 4/10 KDV tevkifatının hiç uygulanmadığı duruma aittir.",
      "5.450.000 TL tutarı eski %3 stopaj (150.000 TL) kullanılarak hesaplandığı için hatalıdır.",
      "400.000 TL alıcının tevkif ettiği KDV'dir; satıcının 391 hesabına yazacağı tutar 600.000 TL'dir."
    ],
    "tip": "Yüklenici kaydı: 102 (5.350.000 B) + 193 (250.000 B) = 350 (5.000.000 A) + 391 (600.000 A) -> Borç=Alacak=5.600.000!",
    "lawRef": "MSUGT (102, 193, 350, 391), GVK m.94/3, KDV GUT I/C-2.1.3.2.1",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_gib_stopaj",
      "s1015_gib_kdv"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch6_hakedis_yevmiye_tam",
    "groupId": "k15_ch6_hakedis_yevmiye_tam",
    "pastPattern": true,
    "origin": "1015_b3"
  },
  {
    "id": "a3_21",
    "course_id": "1015",
    "ch": 6,
    "subtopic": "Yapım İşlerinde KDV ve KDV Tevkifatı",
    "diff": "orta",
    "type": "vaka",
    "q": "Belirlenmiş alıcı statüsünde olmayan özel bir tekstil şirketine (diğer KDV mükellefi) ait fabrika ek binası yapım işi, KDV hariç 4.000.000 TL (%20 KDV dahil 4.800.000 TL) bedelle sözleşmeye bağlanmıştır. Bu yapım işinde KDV tevkifatı uygulaması nasıl olur?",
    "opts": [
      "Bedel KDV dahil 5.000.000 TL altında kaldığı için tevkifat uygulanmaz; tüm KDV satıcıya ödenir.",
      "Yapım işi olduğu için bedele bakılmaksızın 4/10 oranında KDV tevkifatı uygulanır.",
      "Bedel KDV hariç 4.000.000 TL olduğundan indirimli 2/10 oranında KDV tevkifatı uygulanır.",
      "Özel şirketlere yapılan yapım işlerinde bedel ne olursa olsun hiçbir zaman KDV tevkifatı uygulanmaz.",
      "Tevkifat yalnızca 4.000.000 TL ile 5.000.000 TL arasındaki fark üzerinden hesaplanır."
    ],
    "ans": 0,
    "exp": "Belirlenmiş alıcı dışındaki diğer KDV mükelleflerine yapılan yapım işlerinde 4/10 KDV tevkifatı uygulanabilmesi için KDV dahil toplam iş bedelinin 5.000.000 TL ve üzerinde olması gerekir. KDV dahil bedel 4.800.000 TL ile sınırın altında kaldığından tevkifat yapılmaz.",
    "wrongExps": [
      null,
      "Bedele bakılmaksızın tevkifat yalnızca belirlenmiş alıcılara yapılan yapım işlerinde geçerlidir.",
      "Yapım işlerinde bedele göre kademeli 2/10 gibi bir tevkifat oranı bulunmamaktadır.",
      "Diğer KDV mükelleflerine yapılan KDV dahil 5.000.000 TL ve üzeri yapım işlerinde 4/10 tevkifat zorunludur.",
      "Tevkifat sınır aşılırsa toplam bedel üzerinden uygulanır; sınır altındayken fark üzerinden hesaplanmaz."
    ],
    "tip": "Özel KDV mükellefi (belirlenmiş alıcı değil) + KDV dahil bedel < 5.000.000 TL = KDV Tevkifatı YOK!",
    "lawRef": "KDV Genel Uygulama Tebliği I/C-2.1.3.2.1.1",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_gib_kdv"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch6_sinir_alti_vaka",
    "groupId": "k15_ch6_sinir_alti_vaka",
    "pastPattern": true,
    "origin": "1015_b3"
  },
  {
    "id": "a3_22",
    "course_id": "1015",
    "ch": 6,
    "subtopic": "Yapım İşlerinde KDV ve KDV Tevkifatı",
    "diff": "zor",
    "type": "vaka",
    "q": "Belirlenmiş alıcı olmayan bir KDV mükellefine yapılan yapım işi başlangıçta KDV dahil 4.500.000 TL olarak sözleşmeye bağlanmış ve ilk hakediş tevkifatsız düzenlenmiştir. Daha sonra projenin genişlemesi nedeniyle sözleşme bedeli KDV dahil 5.400.000 TL'ye çıkmıştır. KDV Genel Uygulama Tebliği'ne göre tevkifat nasıl uygulanır?",
    "opts": [
      "İlk sözleşme 5.000.000 TL altında olduğu için projenin tamamı tevkifatsız bitirilir.",
      "İlk hakediş için geriye dönük düzeltme faturası kesilerek geçmiş dönem KDV-2 beyannamesi verilir.",
      "Proje genişlemesi durumunda tevkifat oranı 4/10 yerine 5/10 olarak uygulanır.",
      "Yalnızca 5.000.000 TL'yi aşan 400.000 TL'lik kısım için 4/10 tevkifat uygulanır.",
      "Bedelin 5.000.000 TL sınırını aştığı tarihten itibaren düzenlenen hakedişlerde 4/10 tevkifat uygulanır."
    ],
    "ans": 4,
    "exp": "KDV Genel Uygulama Tebliği I/C-2.1.3.2.1.1 uyarınca projenin genişlemesi veya sözleşme bedelinin güncellenmesi nedeniyle iş bedelinin sonradan 5.000.000 TL'yi aşması hâlinde, bu durumun ortaya çıktığı tarihten itibaren tevkifat uygulanır; önceki dönemlere geriye dönük işlem yapılmaz.",
    "wrongExps": [
      "Bedel 5.000.000 TL'yi aştıktan sonra tevkifatsız devam edilmesi tebliğ hükmüne aykırıdır.",
      "Tebliğ açıkça durumun ortaya çıktığı tarihten itibaren tevkifat öngörür; geriye dönük düzeltme zorunluluğu getirmez.",
      "Yapım işlerinde tevkifat oranı sabittir (4/10); sözleşme artışıyla 5/10'a yükselmez.",
      "Sınır aşıldıktan sonra düzenlenen hakedişlerin tamamı üzerinden 4/10 tevkifat uygulanır, yalnızca aşan fark üzerinden değil.",
      null
    ],
    "tip": "Sonradan 5M TL'yi aşan yapım işinde tevkifat, aşımın ortaya çıktığı tarihten İTİBAREN başlar (geriye dönük düzeltme yok).",
    "lawRef": "KDV Genel Uygulama Tebliği I/C-2.1.3.2.1.1",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_gib_kdv"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch6_sinir_asimi_vaka",
    "groupId": "k15_ch6_sinir_asimi_vaka",
    "pastPattern": false,
    "origin": "1015_b3"
  },
  {
    "id": "a3_23",
    "course_id": "1015",
    "ch": 6,
    "subtopic": "Yapım İşlerinde KDV ve KDV Tevkifatı",
    "diff": "orta",
    "type": "karsilastirma",
    "q": "Yapım işlerinde KDV tevkifatı açısından 'belirlenmiş alıcılar' (kamu idareleri, belediyeler, bankalar, halka açık şirketler vb.) ile 'diğer KDV mükellefleri' arasındaki temel fark aşağıdakilerden hangisidir?",
    "opts": [
      "Belirlenmiş alıcılarda tevkifat oranı 5/10, diğer KDV mükelleflerinde 4/10'dur.",
      "Diğer KDV mükellefleri yalnızca yıllara yaygın işlerde, belirlenmiş alıcılar ise yalnızca aynı yıl biten işlerde tevkifat yapar.",
      "Belirlenmiş alıcılar KDV-2 beyannamesi vermezken, diğer KDV mükellefleri KDV-2 beyannamesi verir.",
      "Belirlenmiş alıcılarda 5.000.000 TL sınırı aranmaz; diğer KDV mükelleflerinde KDV dahil 5.000.000 TL şartı vardır.",
      "Belirlenmiş alıcılara yapılan işlerde KDV oranı %10, diğer KDV mükelleflerine yapılan işlerde %20'dir."
    ],
    "ans": 3,
    "exp": "Her iki alıcı grubunda da yapım işleri tevkifat oranı 4/10'dur; temel fark, belirlenmiş alıcılarda 5.000.000 TL proje sınırının aranmaması, diğer KDV mükelleflerinde ise KDV dahil 5.000.000 TL ve üzeri şartının aranmasıdır.",
    "wrongExps": [
      "Her iki grupta da yapım işleri KDV tevkifat oranı aynı olup 4/10'dur.",
      "KDV tevkifatı işin yıllara yaygın olup olmamasına bağlı değildir; aynı yıl biten yapım işlerinde de uygulanır.",
      "Tevkifat yapan her iki alıcı grubu da tevkif ettiği KDV'yi 2 No.lu KDV Beyannamesiyle beyan etmek zorundadır.",
      null,
      "Yapım işlerinde KDV oranı alıcının statüsüne göre %10 veya %20 şeklinde değişmez."
    ],
    "tip": "Oran ikisinde de 4/10; fark yalnızca 5.000.000 TL proje sınırında!",
    "lawRef": "KDV Genel Uygulama Tebliği I/C-2.1.3.1 ve I/C-2.1.3.2.1",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_gib_kdv"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch6_belirlenmis_karsilastirma",
    "groupId": "k15_ch6_belirlenmis_karsilastirma",
    "pastPattern": true,
    "origin": "1015_b3"
  },
  {
    "id": "a3_24",
    "course_id": "1015",
    "ch": 6,
    "subtopic": "Yapım İşlerinde KDV ve KDV Tevkifatı",
    "diff": "zor",
    "type": "hesaplama",
    "q": "Büyükşehir belediyesine (belirlenmiş alıcı) 2025 yılı Haziran ayında yapılan yıllara yaygın bir metro (raylı ulaşım sistemi) yapım işinde KDV hariç 20.000.000 TL hakediş düzenlenmiştir. %20 KDV, 4/10 KDV tevkifatı ve 9707 sayılı CBK uyarınca %1 stopaj dikkate alındığında, yükleniciye ödenecek net tutar kaç TL'dir?",
    "opts": [
      "21.400.000 TL",
      "21.800.000 TL",
      "22.000.000 TL",
      "22.200.000 TL",
      "23.800.000 TL"
    ],
    "ans": 3,
    "exp": "KDV hariç hakediş = 20.000.000 TL. Toplam %20 KDV = 4.000.000 TL; 4/10 tevkifat (1.600.000 TL) alıcıda kalır, satıcıya ödenecek 6/10 KDV = 2.400.000 TL'dir. Metro işinde %1 stopaj = 20.000.000 × %1 = 200.000 TL'dir. Net ödenecek tutar = 20.000.000 + 2.400.000 − 200.000 = 22.200.000 TL.",
    "wrongExps": [
      "21.400.000 TL, metro işinde 9707 CBK %1 istisnasını atlayıp %5 stopaj (1.000.000 TL) kesilmesiyle bulunan tuzak tutardır.",
      "21.800.000 TL, eski %3 stopaj (600.000 TL) uygulanmasının sonucudur.",
      "22.000.000 TL, stopajın hatalı olarak %2 (400.000 TL) hesaplanmasıyla bulunur.",
      null,
      "23.800.000 TL, 4/10 KDV tevkifatı yapılmadan tüm 4.000.000 TL KDV'nin satıcıya ödenmesiyle (24.000.000 − 200.000) bulunur."
    ],
    "tip": "Metro + Yıllara Yaygın + Belediye = %1 Stopaj + 4/10 KDV Tevkifatı -> 20M + 2,4M − 0,2M = 22,2M TL!",
    "lawRef": "9707 sayılı CBK, GVK m.94/3, KDV GUT I/C-2.1.3.2.1",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_gib_stopaj",
      "s1015_gib_kdv"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch6_metro_net_hesap",
    "groupId": "k15_ch6_metro_net_hesap",
    "pastPattern": false,
    "origin": "1015_b3"
  },
  {
    "id": "a3_25",
    "course_id": "1015",
    "ch": 6,
    "subtopic": "Yapım İşlerinde KDV ve KDV Tevkifatı",
    "diff": "orta",
    "type": "olumsuz",
    "q": "KDV Genel Uygulama Tebliği'ne göre aşağıdakilerden hangisi 601 kodu kapsamındaki 'yapım işleri ile bu işlerle birlikte ifa edilen mühendislik-mimarlık ve etüt-proje hizmetleri' 4/10 KDV tevkifatı kapsamında değildir?",
    "opts": [
      "Kamu idaresine yapılan köprü ve karayolu inşaatı taahhüdü",
      "Yapım işi sözleşmesi kapsamında birlikte ifa edilen mimari proje çizimi",
      "Bir hastane inşaatının elektrik ve mekanik tesisat taahhüt işleri",
      "Montaj veya yapım taahhüdü içermeyen salt çimento ve demir satışı",
      "Kamu binasının kapsamlı bakım, onarım ve güçlendirme taahhüdü"
    ],
    "ans": 3,
    "exp": "Montaj, kurulum veya inşaat taahhüdü içermeyen salt inşaat malzemesi (çimento, demir, tuğla vb.) teslimleri mal teslimi niteliğinde olup 601 kodu kapsamındaki yapım işi KDV tevkifatına tabi değildir.",
    "wrongExps": [
      "Köprü ve karayolu inşaatı doğrudan yapım işi olup belirlenmiş alıcıya karşı 4/10 tevkifata tabidir.",
      "Yapım işiyle birlikte ifa edilen mühendislik-mimarlık ve etüt-proje hizmetleri açıkça 601 kapsamındadır.",
      "İnşaatın ayrılmaz parçası olan elektrik ve mekanik tesisat taahhütleri yapım işi tevkifatına girer.",
      null,
      "Binaların bakım, onarım, tadilat ve güçlendirme taahhüt işleri yapım işi kapsamında 4/10 tevkifata tabidir."
    ],
    "tip": "Sadece malzeme satışı (taahhüt/montaj yok) -> 601 yapım işi tevkifatı YOK!",
    "lawRef": "KDV Genel Uygulama Tebliği I/C-2.1.3.2.1.2",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_gib_kdv"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch6_tevkifat_kapsam_disi",
    "groupId": "k15_ch6_tevkifat_kapsam_disi",
    "pastPattern": true,
    "origin": "1015_b3"
  },
  {
    "id": "a3_26",
    "course_id": "1015",
    "ch": 6,
    "subtopic": "Yapım İşlerinde KDV ve KDV Tevkifatı",
    "diff": "zor",
    "type": "hesaplama",
    "q": "KDV mükellefi olan bir sanayi şirketi, yeni fabrika binası için yükleniciden KDV hariç 8.000.000 TL (%20 KDV dahil 9.600.000 TL) tutarında yapım işi hakediş faturası almıştır. 4/10 KDV tevkifatı uygulandığında, işverenin (alıcının) kayıtlarında 191 İndirilecek KDV ve 360 Ödenecek Vergi ve Fonlar (KDV-2) tutarları sırasıyla kaç TL olur?",
    "opts": [
      "191 İndirilecek KDV: 960.000 TL | 360 KDV-2: 640.000 TL",
      "191 İndirilecek KDV: 1.600.000 TL | 360 KDV-2: 640.000 TL",
      "191 İndirilecek KDV: 1.600.000 TL | 360 KDV-2: 960.000 TL",
      "191 İndirilecek KDV: 640.000 TL | 360 KDV-2: 640.000 TL",
      "191 İndirilecek KDV: 1.600.000 TL | 360 KDV-2: 480.000 TL"
    ],
    "ans": 1,
    "exp": "Toplam KDV = 8.000.000 × %20 = 1.600.000 TL'dir. Alıcı, 4/10 tevkifat tutarı olan 640.000 TL'yi 360 Ödenecek Vergiler (KDV-2) hesabına, satıcıya ödeyeceği 6/10'luk 960.000 TL ile birlikte toplam 1.600.000 TL'nin tamamını ise (KDV-2'nin ödenmesi şartıyla) 191 İndirilecek KDV hesabına kaydeder.",
    "wrongExps": [
      "Alıcı yalnızca satıcıya ödediği 960.000 TL'yi değil, KDV-2 ile ödediği 640.000 TL dahil toplam 1.600.000 TL'yi indirim konusu yapar.",
      null,
      "960.000 TL satıcıya ödenen 6/10'luk KDV'dir; alıcının KDV-2 ile beyan edeceği 4/10'luk tutar 640.000 TL'dir.",
      "Alıcının indirebileceği KDV yalnızca tevkif edilen kısım değildir; toplam 1.600.000 TL'dir.",
      "480.000 TL tutarı güncel 4/10 yerine eski 3/10 oranı kullanılarak hesaplandığı için hatalıdır."
    ],
    "tip": "Alıcı için: 191 İndirilecek KDV = Toplam KDV'nin %100'ü (10/10) | 360 KDV-2 = 4/10!",
    "lawRef": "KDVK m.29, KDV Genel Uygulama Tebliği I/C-2.1.1",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_gib_kdv"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch6_alici_kdv_kaydi",
    "groupId": "k15_ch6_alici_kdv_kaydi",
    "pastPattern": true,
    "origin": "1015_b3"
  },
  {
    "id": "a3_27",
    "course_id": "1015",
    "ch": 6,
    "subtopic": "Yapım İşlerinde KDV ve KDV Tevkifatı",
    "diff": "orta",
    "type": "oncul",
    "q": "Bir kamu idaresine karşı üstlenilen yapım işinin, ana yüklenici tarafından kısmen alt yüklenicilere (taşeronlara) devredilmesi hâlinde KDV tevkifatı uygulamasına ilişkin aşağıdaki ifadelerden hangileri doğrudur?\nI. Ana yüklenici belirlenmiş alıcı olmasa dahi, alt yüklenicilerin ana yükleniciye düzenlediği yapım işi faturalarında 4/10 KDV tevkifatı uygulanır.\nII. Alt yüklenici de işi ikinci bir alt yükleniciye devrederse tevkifat zincirleme olarak devam eder.\nIII. Alt yüklenicilerin ana yükleniciye düzenlediği faturalarda tevkifat oranı 2/10'a düşer.",
    "opts": [
      "Yalnız I",
      "Yalnız II",
      "I ve II",
      "II ve III",
      "I, II ve III"
    ],
    "ans": 2,
    "exp": "KDV Genel Uygulama Tebliği I/C-2.1.3.2.1.2 uyarınca, tevkifat kapsamındaki bir yapım işinin yüklenicisi işi alt yüklenicilere devrettiğinde, ilk yüklenici belirlenmiş alıcı olmasa bile alt yüklenicilerin düzenlediği faturalarda (ve sonraki devirlerde) 4/10 oranında tevkifat uygulanır. Oran 2/10'a düşmez (III yanlış).",
    "wrongExps": [
      "II. öncül de zincirleme tevkifat kuralı gereği doğru olduğundan yalnız I eksiktir.",
      "I. öncül de ana yüklenicinin belirlenmiş alıcı olma şartı aranmaksızın tevkifat yapması kuralı gereği doğrudur.",
      null,
      "III. öncül yanlıştır; alt yüklenici aşamasında tevkifat oranı değişmez, yine 4/10 uygulanır.",
      "III. öncül hatalı olduğundan tüm öncüllerin doğru olması mümkün değildir."
    ],
    "tip": "Ana iş tevkifata tabiyse, alt yüklenicilere (taşeronlara) yapılan devirlerde de 4/10 tevkifat zincirleme uygulanır!",
    "lawRef": "KDV Genel Uygulama Tebliği I/C-2.1.3.2.1.2",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_gib_kdv"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch6_taseron_tevkifat",
    "groupId": "k15_ch6_taseron_tevkifat",
    "pastPattern": true,
    "origin": "1015_b3"
  },
  {
    "id": "a3_28",
    "course_id": "1015",
    "ch": 6,
    "subtopic": "Yapım İşlerinde KDV ve KDV Tevkifatı",
    "diff": "orta",
    "type": "sure",
    "q": "7491 sayılı Kanun değişikliği sonrası yürürlükteki KDVK m.41 ve m.46 hükümlerine göre, yapım işinde 4/10 KDV tevkifatı yapan alıcının 2 No.lu KDV Beyannamesini (KDV-2) beyan etme ve ödeme süreleri aşağıdakilerden hangisidir?",
    "opts": [
      "İzleyen ayın 21. günü akşamına kadar beyan, 23. günü akşamına kadar ödeme",
      "İzleyen ayın 26. günü akşamına kadar beyan ve aynı gün ödeme",
      "İzleyen ayın 28. günü akşamına kadar beyan ve aynı gün ödeme",
      "İzleyen ayın 15. günü akşamına kadar beyan, 20. günü akşamına kadar ödeme",
      "Üç aylık dönemleri izleyen ayın 26. günü akşamına kadar beyan ve ödeme"
    ],
    "ans": 0,
    "exp": "7491 sayılı Kanun ile KDVK m.41 ve m.46'da yapılan düzenleme gereği, vergi kesintisi yapmakla sorumlu tutulanların 2 No.lu KDV Beyannamelerini vergilendirme dönemini izleyen ayın 21. günü akşamına kadar beyan etmeleri ve 23. günü akşamına kadar ödemeleri gerekir.",
    "wrongExps": [
      null,
      "26. gün kuralı eski düzenleme ile 1 No.lu KDV/Muhtasar takvimine ait olup güncel KDV-2 süresi 21'i beyan, 23'ü ödemedir.",
      "28. gün kuralı 1 No.lu KDV beyannamesinin uzatılmış beyan ve ödeme tarihidir; KDV-2 için geçerli değildir.",
      "KDV-2 için ayın 15'i ve 20'si şeklinde bir yasal süre bulunmamaktadır.",
      "KDV-2 beyannamesi üçer aylık değil, aylık vergilendirme dönemleri itibarıyla verilir."
    ],
    "tip": "Güncel KDV-2 takvimi: İzleyen ayın 21'i BEYAN, 23'ü ÖDEME (7491 s.K.)!",
    "lawRef": "KDVK m.41, m.46 (7491 sayılı Kanun değişikliği)",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_gib_kdv"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch6_kdv2_sure",
    "groupId": "k15_ch6_kdv2_sure",
    "pastPattern": false,
    "origin": "1015_b3"
  },
  {
    "id": "a3_29",
    "course_id": "1015",
    "ch": 6,
    "subtopic": "Yapım İşlerinde KDV ve KDV Tevkifatı",
    "diff": "zor",
    "type": "vaka",
    "q": "Bir kamu üniversitesine (belirlenmiş alıcı) yapılan laboratuvar onarım ve yapım işinde %20 KDV dahil toplam tutarı 6.000.000 TL olan fatura düzenlenmiştir. Bu faturada alıcı tarafından tevkif edilecek KDV ve satıcı tarafından tahsil edilecek KDV tutarları sırasıyla kaç TL'dir?",
    "opts": [
      "Tevkif edilecek: 480.000 TL | Satıcıya ödenecek: 720.000 TL",
      "Tevkif edilecek: 300.000 TL | Satıcıya ödenecek: 700.000 TL",
      "Tevkif edilecek: 600.000 TL | Satıcıya ödenecek: 400.000 TL",
      "Tevkif edilecek: 400.000 TL | Satıcıya ödenecek: 600.000 TL",
      "Tevkif edilecek: 500.000 TL | Satıcıya ödenecek: 500.000 TL"
    ],
    "ans": 3,
    "exp": "KDV dahil 6.000.000 TL'den KDV hariç tutar = 6.000.000 / 1,20 = 5.000.000 TL, toplam KDV = 1.000.000 TL bulunur. 4/10 KDV tevkifatı = 1.000.000 × 4/10 = 400.000 TL; satıcıya ödenecek 6/10 KDV = 1.000.000 × 6/10 = 600.000 TL'dir.",
    "wrongExps": [
      "480.000 TL ve 720.000 TL değerleri, KDV dahil tutar üzerinden %20 KDV (1.200.000 TL) hesaplanması hatasından kaynaklanır.",
      "300.000 TL ve 700.000 TL değerleri güncel 4/10 yerine eski 3/10 oranının uygulanmasıyla bulunur.",
      "600.000 TL ve 400.000 TL değerleri tevkif edilen (4/10) ile satıcıya ödenecek (6/10) tutarların ters yazılmasıdır.",
      null,
      "500.000 TL ve 500.000 TL değerleri yapım işleri için geçersiz olan 5/10 oranı kullanılmasının sonucudur."
    ],
    "tip": "Önce KDV'yi içinden çıkar (6.000.000 / 1,20 = 5.000.000 -> KDV = 1.000.000), sonra 4/10 ve 6/10'a böl!",
    "lawRef": "KDV Genel Uygulama Tebliği I/C-2.1.3.2.1",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_gib_kdv"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch6_kdv_dahil_tevkifat",
    "groupId": "k15_ch6_kdv_dahil_tevkifat",
    "pastPattern": true,
    "origin": "1015_b3"
  },
  {
    "id": "a3_30",
    "course_id": "1015",
    "ch": 6,
    "subtopic": "Özel İnşaat ve İşin Bitim Tarihi Vergilendirmesi",
    "diff": "kolay",
    "type": "mevzuat",
    "q": "193 sayılı Gelir Vergisi Kanunu m.44 uyarınca, geçici ve kesin kabul usulüne tabi olan yıllara yaygın inşaat ve onarım işlerinde işin bitim tarihi olarak aşağıdakilerden hangisi esas alınır?",
    "opts": [
      "Kesin kabul tutanağının idarece onaylandığı tarih",
      "Geçici kabul tutanağının idarece onaylandığı tarih",
      "Son hakediş faturasının düzenlendiği tarih",
      "İnşaat sözleşmesinde yazan tahmini teslim tarihi",
      "Kesin teminat mektubunun yükleniciye iade edildiği tarih"
    ],
    "ans": 1,
    "exp": "GVK m.44/1 açıkça, geçici ve kesin kabul usulüne tabi olan hâllerde 'geçici kabulün yapıldığını gösteren tutanağın idarece onaylandığı tarihin' işin bitim tarihi sayılacağını hükme bağlamıştır.",
    "wrongExps": [
      "İşin bitim tarihi kesin kabulde değil, geçici kabul tutanağının idarece onaylandığı tarihte gerçekleşir.",
      null,
      "Son hakedişin düzenlenmesi veya ödenmesi vergi hukuku açısından işin bitim tarihini belirlemez.",
      "Sözleşmedeki tahmini tarih değil, geçici kabul tutanağının fiilen idarece onaylandığı tarih geçerlidir.",
      "Kesin teminat iadesi kesin kabul ve SGK ilişiksizlik sonrası gerçekleşir; vergisel bitim tarihi değildir."
    ],
    "tip": "GVK m.44 klasik sınav sorusu: Geçici kabul tutanağının İDARECE ONAYLANDIĞI tarih!",
    "lawRef": "193 sayılı GVK m.44/1",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_gib_stopaj"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch6_bitim_gecici_kabul",
    "groupId": "k15_ch6_bitim_gecici_kabul",
    "pastPattern": true,
    "origin": "1015_b3"
  },
  {
    "id": "a3_31",
    "course_id": "1015",
    "ch": 6,
    "subtopic": "Özel İnşaat ve İşin Bitim Tarihi Vergilendirmesi",
    "diff": "orta",
    "type": "mevzuat",
    "q": "193 sayılı GVK m.44 uyarınca, geçici ve kesin kabul usulüne tabi OLMAYAN yıllara yaygın inşaat ve onarım işlerinde işin bitim tarihi aşağıdakilerden hangisidir?",
    "opts": [
      "İşin fiilen tamamlandığı veya fiilen bırakıldığı tarih",
      "Yapı kullanma izin belgesinin (iskân) alındığı tarih",
      "İşverenle ilk sözleşmenin imzalandığı takvim yılının son günü",
      "Son hakediş bedelinin banka hesabına tahsil edildiği tarih",
      "SGK ilişiksizlik belgesinin düzenlendiği tarih"
    ],
    "ans": 0,
    "exp": "GVK m.44/1'e göre geçici ve kesin kabul usulüne tabi olmayan işlerde işin bitim tarihi, işin fiilen tamamlandığı veya fiilen bırakıldığı tarihtir.",
    "wrongExps": [
      null,
      "Yapı kullanma izni özel inşaatlar veya idari süreçlerle ilgilidir; GVK m.44'te taahhüt işinin bitim ölçütü fiili tamamlanma/bırakılmadır.",
      "Sözleşmenin imzalandığı yılın son günü işin bitim tarihi olarak kabul edilmez.",
      "Tahsilat esası değil fiili tamamlanma/bırakılma tarihi esas alınır.",
      "SGK ilişiksizlik belgesi sosyal güvenlik sürecine aittir, GVK m.44 anlamında işin bitim tarihi değildir."
    ],
    "tip": "Geçici kabul varsa -> İdarece onay tarihi | Geçici kabul yoksa -> Fiilen tamamlandığı veya bırakıldığı tarih.",
    "lawRef": "193 sayılı GVK m.44/1",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_gib_stopaj"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch6_bitim_fiili",
    "groupId": "k15_ch6_bitim_fiili",
    "pastPattern": true,
    "origin": "1015_b3"
  },
  {
    "id": "a3_32",
    "course_id": "1015",
    "ch": 6,
    "subtopic": "Özel İnşaat ve İşin Bitim Tarihi Vergilendirmesi",
    "diff": "orta",
    "type": "vaka",
    "q": "2024 yılında başlayan ve geçici kabul usulüne tabi olan bir köprü inşaatında, geçici kabul komisyonu tutanağı 22 Aralık 2025 tarihinde düzenlemiş, ancak idare bu tutanağı 8 Ocak 2026 tarihinde onaylamıştır. Bu işten elde edilen kâr/zarar hangi yılın kazancı sayılır ve hangi yıl beyan edilir?",
    "opts": [
      "2024 yılı kazancı sayılır, 2025 yılında beyan edilir.",
      "2025 yılı kazancı sayılır, 2026 yılında beyan edilir.",
      "Kesin kabul yapılmadığı için hiçbir yılda beyan edilmez.",
      "2025 ve 2026 yıllarına gün oranıyla bölünerek beyan edilir.",
      "2026 yılı kazancı sayılır, 2027 yılında beyan edilir."
    ],
    "ans": 4,
    "exp": "GVK m.44 uyarınca tutanağın düzenlendiği tarih (22.12.2025) değil, idarece onaylandığı tarih (08.01.2026) işin bitim tarihidir. Dolayısıyla iş 2026 yılında bitmiş sayılır ve kazancı 2026 yılı kazancı olarak 2027 yılında yıllık beyannameyle beyan edilir.",
    "wrongExps": [
      "2024 işin başlangıç yılıdır; yıllara yaygın işlerde kazanç başlangıç yılında beyan edilmez.",
      "22 Aralık 2025 yalnızca tutanağın düzenlenme tarihidir; idare onayı 2026'ya sarktığı için 2025 yılı kazancı sayılmaz.",
      "Vergisel bitim için kesin kabul beklenmez; geçici kabulün idarece onayı yeterlidir.",
      "Yıllara yaygın inşaat kazancı yıllara bölünmez; tamamı bitim yılının kazancı kabul edilir.",
      null
    ],
    "tip": "Tutanak Aralık'ta düzenlense bile İDARE ONAYI Ocak'taysa, kazanç yeni yıla aittir!",
    "lawRef": "193 sayılı GVK m.42, m.44/1",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_gib_stopaj"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch6_bitim_yil_sarkma",
    "groupId": "k15_ch6_bitim_yil_sarkma",
    "pastPattern": true,
    "origin": "1015_b3"
  },
  {
    "id": "a3_33",
    "course_id": "1015",
    "ch": 6,
    "subtopic": "Özel İnşaat ve İşin Bitim Tarihi Vergilendirmesi",
    "diff": "zor",
    "type": "vaka",
    "q": "Geçici kabulü 2025 yılında onaylanarak tamamlanan bir yıllara yaygın inşaat işine ilişkin olarak, 2026 yılında kesin kabul öncesi bazı eksikliklerin giderilmesi için 600.000 TL harcama yapılmış ve idareden 1.000.000 TL fiyat farkı tahsil edilmiştir. GVK m.44/2 uyarınca bu gider ve hasılat nasıl vergilendirilir?",
    "opts": [
      "2025 yılı beyannamesi için düzeltme beyannamesi verilerek 2025 kazancına eklenir.",
      "2026 yılı kâr veya zararının tespitinde doğrudan dikkate alınır.",
      "Yalnızca 1.000.000 TL fiyat farkı 2026 geliri yazılır, 600.000 TL gider kanunen kabul edilmeyen gider sayılır.",
      "Her ikisi de yıllara yaygın iş kapandığı için vergi dışı bırakılır.",
      "170 ve 350 hesaplar yeniden açılarak kesin kabul tarihine kadar bilançoda bekletilir."
    ],
    "ans": 1,
    "exp": "GVK m.44/2 açıkça 'Bitim tarihinden sonra bu işlerle ilgili olarak yapılan giderler ve her ne nam ile olursa olsun elde edilen hasılat, bu giderlerin yapıldığı veya hasılatın elde edildiği senenin kâr veya zararının tespitinde nazara alınır' hükmünü taşır.",
    "wrongExps": [
      "Kanun hükmü gereği geçmiş yıl (2025) beyannamesi düzeltilmez; işlem gerçekleştiği yılın (2026) sonucuna yansıtılır.",
      null,
      "İşle ilgili sonradan yapılan onarım/eksik giderme harcamaları KKEG değildir; yapıldığı yılın gideri olarak indirilir.",
      "Sonradan elde edilen fiyat farkı ve yapılan giderler vergi dışı bırakılmaz; dönemsel olarak 2026 kâr/zararına girer.",
      "İşin bitimiyle 170 ve 350 hesaplar kapatılmıştır; sonradan oluşan gelir ve giderler için tekrar yıllara yaygın hesap açılmaz."
    ],
    "tip": "Bitim tarihinden SONRA doğan gider ve hasılat -> Gerçekleştiği yılın kâr/zararına yazılır (geçmiş yıl düzeltilmez)!",
    "lawRef": "193 sayılı GVK m.44/2",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_gib_stopaj"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch6_bitim_sonrasi_gider",
    "groupId": "k15_ch6_bitim_sonrasi_gider",
    "pastPattern": true,
    "origin": "1015_b3"
  },
  {
    "id": "a3_34",
    "course_id": "1015",
    "ch": 6,
    "subtopic": "Özel İnşaat ve İşin Bitim Tarihi Vergilendirmesi",
    "diff": "kolay",
    "type": "oran",
    "q": "01.04.2022 tarihinden sonra yapı ruhsatı alınan ve 6306 sayılı Kanun (kentsel dönüşüm) kapsamında OLMAYAN normal konutların net alanı 150 m²'ye kadar olan kısmının tesliminde uygulanan güncel KDV oranı yüzde kaçtır?",
    "opts": [
      "%1",
      "%8",
      "%10",
      "%18",
      "%20"
    ],
    "ans": 2,
    "exp": "5359 sayılı CBK (01.04.2022) ve ardından 7346 sayılı CBK (Temmuz 2023) düzenlemeleri uyarınca, 01.04.2022 sonrası ruhsatlı normal konutların net alanının 150 m²'ye kadar olan kısmına %10 KDV oranı uygulanır.",
    "wrongExps": [
      "%1 oranı 6306 sayılı Kanun kapsamındaki dönüşüm konutlarının 150 m²'ye kadar olan kısmı için geçerlidir.",
      "%8 oranı Temmuz 2023 öncesinde geçerli olan eski indirimli KDV oranıdır; 7346 sayılı CBK ile %10'a çıkarılmıştır.",
      null,
      "%18 oranı Temmuz 2023 öncesinde geçerli olan eski genel KDV oranıdır.",
      "%20 oranı 150 m²'yi aşan konut kısmı ile işyeri teslimlerinde uygulanır."
    ],
    "tip": "Konut KDV 3'lüsü: 6306 dönüşüm ≤150 m² = %1 | Normal konut ≤150 m² = %10 | >150 m² aşan kısım & işyeri = %20!",
    "lawRef": "5359 sayılı CBK, 7346 sayılı CBK, KDVK m.28",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_gib_kdv"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch6_konut_kdv_oran",
    "groupId": "k15_ch6_konut_kdv_oran",
    "pastPattern": true,
    "origin": "1015_b3"
  },
  {
    "id": "a3_35",
    "course_id": "1015",
    "ch": 6,
    "subtopic": "Özel İnşaat ve İşin Bitim Tarihi Vergilendirmesi",
    "diff": "zor",
    "type": "hesaplama",
    "q": "Yapı ruhsatı 2024 yılında alınan (6306 kapsamı dışı) ve net alanı 180 m² olan bir konut, özel inşaat müteahhidi tarafından KDV hariç 9.000.000 TL'ye satılmıştır. Güncel kademeli KDV oranlarına göre bu satışta hesaplanacak toplam KDV kaç TL'dir?",
    "opts": [
      "900.000 TL",
      "1.050.000 TL",
      "1.200.000 TL",
      "1.500.000 TL",
      "1.800.000 TL"
    ],
    "ans": 1,
    "exp": "01.04.2022 sonrası ruhsatlı normal konutlarda net alanın 150 m²'ye kadar olan kısmına %10, 150 m²'yi aşan kısmına %20 KDV uygulanır. 150 m²'ye isabet eden bedel = (150/180) × 9.000.000 = 7.500.000 TL → KDV = 750.000 TL. Aşan 30 m²'ye isabet eden bedel = (30/180) × 9.000.000 = 1.500.000 TL → KDV = 300.000 TL. Toplam KDV = 750.000 + 300.000 = 1.050.000 TL'dir.",
    "wrongExps": [
      "900.000 TL, tüm 180 m²'ye %10 uygulanması (9.000.000 × %10) hatasından kaynaklanır.",
      null,
      "1.200.000 TL, metrekare oranlamasında yapılan hatalı bölme sonucu elde edilen yanlış tutardır.",
      "1.500.000 TL, 150 m²'lik kısmın yanlış oranla vergilendirilmesinden doğar.",
      "1.800.000 TL, 150 m²'yi aştığı için konutun tamamına %20 uygulanması (eski sistem hatası) sonucudur."
    ],
    "tip": "Yeni sistem kademeli: 150 m²'ye kadar %10, sadece 150 m²'yi AŞAN kısım %20! (Tamamı %20 değil!)",
    "lawRef": "5359 sayılı CBK, 7346 sayılı CBK, KDV GUT III/B-2.1.1",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_gib_kdv"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch6_kademeli_konut_kdv",
    "groupId": "k15_ch6_kademeli_konut_kdv",
    "pastPattern": true,
    "origin": "1015_b3"
  },
  {
    "id": "a3_36",
    "course_id": "1015",
    "ch": 6,
    "subtopic": "Özel İnşaat ve İşin Bitim Tarihi Vergilendirmesi",
    "diff": "orta",
    "type": "oran",
    "q": "6306 sayılı Afet Riski Altındaki Alanların Dönüştürülmesi Hakkında Kanun kapsamındaki riskli yapılarda inşa edilen net alanı 150 m²'ye kadar olan konut teslimleri ile konut yapı kooperatiflerine yapılan inşaat taahhüt işlerinde uygulanan KDV oranı yüzde kaçtır?",
    "opts": [
      "%0 (Tam istisna)",
      "%1",
      "%5",
      "%10",
      "%20"
    ],
    "ans": 1,
    "exp": "6306 sayılı Kanun kapsamındaki rezerv yapı alanı ve riskli alan/yapılarda net alanı 150 m²'ye kadar olan konut teslimleri ile konut yapı kooperatiflerine yapılan inşaat taahhüt işlerinde %1 KDV oranı uygulanır.",
    "wrongExps": [
      "Bu teslimler tam istisna (%0) kapsamında olmayıp indirimli %1 KDV oranına tabidir.",
      null,
      "Türk KDV sisteminde %5 şeklinde bir KDV oranı bulunmamaktadır.",
      "%10 oranı 6306 kapsamı dışındaki normal konutların 150 m²'ye kadar olan kısmı ile arsa/arazi teslimlerinde geçerlidir.",
      "%20 oranı 150 m²'yi aşan konut kısımları ile ticari işyerlerinde uygulanır."
    ],
    "tip": "6306 kentsel dönüşüm (≤150 m²) ve konut yapı kooperatifi taahhüt işleri = %1 KDV!",
    "lawRef": "2007/13033 sayılı BKK (I) sayılı Liste, 5359 sayılı CBK",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_gib_kdv"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch6_6306_koop_kdv",
    "groupId": "k15_ch6_6306_koop_kdv",
    "pastPattern": true,
    "origin": "1015_b3"
  },
  {
    "id": "a3_37",
    "course_id": "1015",
    "ch": 6,
    "subtopic": "Özel İnşaat ve İşin Bitim Tarihi Vergilendirmesi",
    "diff": "orta",
    "type": "karsilastirma",
    "q": "Bir inşaat şirketinin aktifinde ticari mal (stok) olarak kayıtlı boş arsa/arazi satışı ile ticari işyeri (dükkân/ofis) satışında uygulanan güncel KDV oranları aşağıdakilerin hangisinde doğru verilmiştir?",
    "opts": [
      "Arsa/arazi: %1 | İşyeri: %10",
      "Arsa/arazi: %10 | İşyeri: %10",
      "Arsa/arazi: %20 | İşyeri: %20",
      "Arsa/arazi: %10 | İşyeri: %20",
      "Arsa/arazi: %20 | İşyeri: %10"
    ],
    "ans": 3,
    "exp": "5359 ve 7346 sayılı CBK düzenlemeleriyle arsa ve arazi teslimlerinde KDV oranı %10 olarak belirlenmiştir; ticari işyeri (dükkân, ofis, depo vb.) teslimleri ise genel oran olan %20 KDV'ye tabidir.",
    "wrongExps": [
      "Arsa ve arazi teslimleri %1 değil %10, işyerleri ise %10 değil %20 KDV'ye tabidir.",
      "İşyeri teslimlerinde %10 indirimli oran değil, genel %20 oranı uygulanır.",
      "Arsa ve arazi teslimleri 2022 yılında indirimli orana alınmış olup güncel oranı %20 değil %10'dur.",
      null,
      "Oranlar tam tersi verilmiştir: Arsa/arazi %10, işyeri %20'dir."
    ],
    "tip": "Arsa/arazi = %10 KDV | İşyeri (dükkân/ofis) = %20 KDV!",
    "lawRef": "5359 sayılı CBK, 7346 sayılı CBK (II Sayılı Liste)",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_gib_kdv"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch6_arsa_isyeri_kdv",
    "groupId": "k15_ch6_arsa_isyeri_kdv",
    "pastPattern": true,
    "origin": "1015_b3"
  },
  {
    "id": "a3_38",
    "course_id": "1015",
    "ch": 6,
    "subtopic": "Özel İnşaat ve İşin Bitim Tarihi Vergilendirmesi",
    "diff": "zor",
    "type": "mevzuat",
    "q": "7104 sayılı Kanun ile KDVK m.2/5 ve m.27/6'da yapılan düzenleme uyarınca, arsa karşılığı (kat karşılığı) inşaat işlerinde müteahhidin arsa sahibine teslim ettiği bağımsız bölümler için KDV matrahı nasıl belirlenir?",
    "opts": [
      "Arsa sahibine yapılan teslim trampa sayılmadığı için KDV doğmaz.",
      "Yalnızca belediye emlak vergisi rayiç bedeli KDV matrahı olarak alınır.",
      "Müteahhidin arsa sahibine teslim ettiği daireler için maliyet bedelinin %50'si KDV matrahı kabul edilir.",
      "Bağımsız bölümlerin VUK m.267/2 (maliyet bedeli esası) ile tespit edilen emsal bedeli esas alınır.",
      "Arsa sahibinin arsa payı devri KDV'ye tabi olup müteahhidin daire teslimi KDV'den istisnadır."
    ],
    "ans": 3,
    "exp": "KDVK m.2/5 ve m.27/6 uyarınca arsa karşılığı inşaat işlerinde iki ayrı teslim vardır: Arsa sahibinin müteahhide bıraktığı arsa payı devri ve müteahhidin arsa sahibine teslim ettiği bağımsız bölümler. Müteahhidin arsa sahibine tesliminde KDV matrahı, VUK m.267/2 (maliyet bedeli esasına toptan %5, perakende %10 ilavesi) uyarınca belirlenen emsal bedeldir.",
    "wrongExps": [
      "KDVK m.2/5 açıkça arsa karşılığı inşaatı iki ayrı teslim (trampa) olarak tanımlamış ve KDV'ye tabi kılmıştır.",
      "KDV matrahında emlak vergisi rayiç değeri değil, VUK m.267/2 maliyet bedeli esasına göre emsal bedel kullanılır.",
      "VUK m.267/2'de maliyet bedeline %50 değil, toptan satışlarda %5, perakende satışlarda %10 kâr marjı eklenir.",
      null,
      "Müteahhidin arsa sahibine yaptığı bağımsız bölüm teslimi KDV'den istisna değildir; emsal bedel üzerinden faturalandırılır."
    ],
    "tip": "Kat karşılığı KDV matrahı = VUK m.267/2 Emsal Bedel (Maliyet + Toptan %5 / Perakende %10).",
    "lawRef": "KDVK m.2/5, m.27/6 (7104 sayılı Kanun), VUK m.267/2",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_gib_kdv"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch6_arsa_karsiligi_kdv",
    "groupId": "k15_ch6_arsa_karsiligi_kdv",
    "pastPattern": true,
    "origin": "1015_b3"
  },
  {
    "id": "a3_39",
    "course_id": "1015",
    "ch": 6,
    "subtopic": "Özel İnşaat ve İşin Bitim Tarihi Vergilendirmesi",
    "diff": "orta",
    "type": "istisna",
    "q": "KDVK m.13/1-i uyarınca Türkiye'de yerleşmiş olmayan yabancı uyruklu gerçek kişilere veya yurt dışında yaşayan Türk vatandaşlarına yapılan ilk konut/işyeri tesliminde KDV istisnasından yararlanabilmek için, tapu siciline şerh konulması gereken elden çıkarmama (satmama) süresi kaç yıldır?",
    "opts": [
      "1 yıl",
      "2 yıl",
      "3 yıl",
      "5 yıl",
      "10 yıl"
    ],
    "ans": 2,
    "exp": "7394 sayılı Kanun ile KDVK m.13/1-i'de yapılan değişiklik sonrası, yabancı uyruklu kişilere bedeli döviz olarak Türkiye'ye getirilmek şartıyla yapılan ilk konut/işyeri teslimindeki KDV istisnası için tapuya konulacak satılamaz şerhi süresi 1 yıldan 3 yıla çıkarılmıştır.",
    "wrongExps": [
      "1 yıl, 7394 sayılı Kanun değişikliği öncesinde yürürlükte olan eski şerh süresidir.",
      "KDVK m.13/1-i kapsamında 2 yıllık bir elde tutma süresi öngörülmemiştir.",
      null,
      "5 yıl, gerçek kişilerin gayrimenkul satışında GVK Mük. m.80 değer artışı kazancı istisnası süresidir.",
      "10 yıl şeklinde bir KDV istisnası elde tutma şartı bulunmamaktadır."
    ],
    "tip": "Yabancılara ilk konut KDV istisnası (KDVK m.13/1-i): İlk teslim + Döviz girişi + 3 YIL satmama şerhi!",
    "lawRef": "KDVK m.13/1-i (7394 sayılı Kanun değişikliği)",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_gib_kdv"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch6_yabanci_kdv_istisna",
    "groupId": "k15_ch6_yabanci_kdv_istisna",
    "pastPattern": true,
    "origin": "1015_b3"
  },
  {
    "id": "a3_40",
    "course_id": "1015",
    "ch": 6,
    "subtopic": "Özel İnşaat ve İşin Bitim Tarihi Vergilendirmesi",
    "diff": "zor",
    "type": "oncul",
    "q": "Müteahhitlerin kendi nam ve hesabına satmak üzere yaptığı özel inşaat (yap-sat) işlerinin vergilendirilmesine ilişkin aşağıdaki ifadelerden hangileri doğrudur?\nI. İnşaat birden fazla takvim yılına yayılsa dahi GVK m.42 kapsamına girmez ve %5 stopaja tabi tutulmaz.\nII. İnşaat devam ederken alıcılardan tahsil edilen daire satış peşinatları (avanslar) tahsil edildiği dönemde hasılat yazılmaz, 340 hesapta izlenir.\nIII. Bağımsız bölümlerin satış kârı, dairelerin fiilen teslim edildiği veya tapuda alıcı adına tescil edildiği dönemde doğar ve geçici vergiye tabidir.",
    "opts": [
      "Yalnız I",
      "I ve II",
      "I ve III",
      "II ve III",
      "I, II ve III"
    ],
    "ans": 4,
    "exp": "Üç öncül de doğrudur: Özel inşaat (yap-sat) taahhüt işi olmadığı için yıllara yayılsa bile GVK m.42 kapsamına girmez (I); teslim öncesi alınan peşinatlar 340 Alınan Sipariş Avansları hesabında izlenir (II); satış kazancı teslim/tescil döneminde doğar ve geçici vergiye tabidir (III).",
    "wrongExps": [
      "II ve III. öncüller de özel inşaat muhasebe ve vergi esaslarına uygun olduğundan yalnız I eksiktir.",
      "III. öncül teslim/tescil anında kazancın doğması ve geçici vergiye tabi olması kuralı gereği doğrudur.",
      "II. öncül avansların hasılat yazılmayıp 340 hesapta izlenmesi kuralı gereği doğrudur.",
      "I. öncül özel inşaatın GVK m.42 kapsamı dışında kalması kuralı gereği doğrudur.",
      null
    ],
    "tip": "Özel inşaat (yap-sat) 3 yıl sürse bile GVK m.42'ye GİRMEZ: Stopaj YOK, Geçici Vergi VAR, Avans = 340!",
    "lawRef": "GVK m.42, VUK m.229, MSUGT (340 Hesap)",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_gib_stopaj"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch6_ozel_insaat_vergi",
    "groupId": "k15_ch6_ozel_insaat_vergi",
    "pastPattern": true,
    "origin": "1015_b3"
  },
  {
    "id": "a3_41",
    "course_id": "1015",
    "ch": 7,
    "subtopic": "Özel Bina ve İhale İşlerinde Asgari İşçilik",
    "diff": "kolay",
    "type": "mevzuat",
    "q": "5510 sayılı Sosyal Sigortalar ve Genel Sağlık Sigortası Kanunu m.85 uyarınca, SGK tarafından yürütülen asgari işçilik araştırması temel olarak hangi iki iş grubunda zorunlu olarak uygulanır?",
    "opts": [
      "Özel nitelikteki bina inşaatları ve ihale konusu işler",
      "Yalnızca kamu kurumlarına yapılan ihale konusu işler ve tarım işleri",
      "Yalnızca ticari perakende satış işyerleri ve özel hastaneler",
      "Yalnızca yıllara yaygın taahhüt işleri ve finansal kiralama sözleşmeleri",
      "Tüm hizmet işletmeleri ve serbest meslek büroları"
    ],
    "ans": 0,
    "exp": "5510 sayılı Kanun m.85 ve m.90 uyarınca SGK asgari işçilik uygulaması, özel nitelikteki bina inşaatları (iskân belgesi için) ve kamu idareleri/kuruluşlarınca ihale edilen ihale konusu işler (kesin teminat iadesi için) kapsamında zorunlu olarak yürütülür.",
    "wrongExps": [
      null,
      "Tarım işleri değil özel nitelikteki bina inşaatları asgari işçilik araştırmasının ikinci ana grubudur.",
      "Perakende ticaret veya özel hastane işletmeciliği 5510 m.85 kapsamında standart asgari işçilik araştırmasına tabi değildir.",
      "Asgari işçilik yalnızca yıllara yaygın işlerle sınırlı değildir; aynı yılda biten özel bina ve ihale işlerini de kapsar.",
      "Tüm hizmet işletmeleri veya serbest meslek büroları için ilişiksizlik odaklı asgari işçilik araştırması yapılmaz."
    ],
    "tip": "5510 m.85 Asgari İşçilik = (1) Özel Nitelikteki Bina İnşaatları + (2) İhale Konusu İşler!",
    "lawRef": "5510 sayılı Kanun m.85, m.90",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_sgk"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch7_asgari_kapsam",
    "groupId": "k15_ch7_asgari_kapsam",
    "pastPattern": true,
    "origin": "1015_b3"
  },
  {
    "id": "a3_42",
    "course_id": "1015",
    "ch": 7,
    "subtopic": "Özel Bina ve İhale İşlerinde Asgari İşçilik",
    "diff": "kolay",
    "type": "mevzuat",
    "q": "Özel nitelikteki bina inşaatlarında SGK asgari işçilik araştırmasına esas inşaat maliyeti kural olarak nasıl hesaplanır?",
    "opts": [
      "Binanın tapudaki satış bedeli × %25",
      "Toplam inşaat alanı (m²) × Bakanlık yapı yaklaşık birim maliyeti",
      "Yalnızca arsa rayiç bedeli + yapı ruhsat harcı tutarı",
      "Toplam daire sayısı × asgari ücretin yıllık brüt tutarı",
      "İnşaatın yalnızca kaba yapı harcamaları toplamı × %15"
    ],
    "ans": 1,
    "exp": "Özel bina inşaatlarında asgari işçilik hesabına esas inşaat maliyeti, yapının toplam inşaat alanı (m²) ile Çevre, Şehircilik ve İklim Değişikliği Bakanlığınca her yıl yayımlanan yapı sınıf ve grubuna ait birim maliyet bedelinin çarpılmasıyla belirlenir.",
    "wrongExps": [
      "Tapudaki satış bedeli piyasa fiyatını yansıtır ve arsa payı içerdiğinden SGK maliyet hesabında esas alınmaz.",
      null,
      "Arsa rayiç bedeli ve ruhsat harcı bina yapım maliyetini temsil etmez; asgari işçilik hesabına dahil edilmez.",
      "Hesaplama daire sayısı veya asgari ücret üzerinden değil, m² alanı ve bakanlık birim maliyeti üzerinden yapılır.",
      "Yalnızca kaba yapı harcamaları değil, binanın tüm yapı sınıfına karşılık gelen bakanlık birim maliyeti esas alınır."
    ],
    "tip": "Özel Bina Maliyeti = Toplam İnşaat Alanı (m²) × Çevre, Şehircilik ve İklim Değişikliği Bakanlığı Birim Maliyeti!",
    "lawRef": "5510 sayılı Kanun m.85, Sosyal Sigorta İşlemleri Yönetmeliği m.111",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_sgk"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch7_ozel_bina_maliyet",
    "groupId": "k15_ch7_ozel_bina_maliyet",
    "pastPattern": true,
    "origin": "1015_b3"
  },
  {
    "id": "a3_43",
    "course_id": "1015",
    "ch": 7,
    "subtopic": "Özel Bina ve İhale İşlerinde Asgari İşçilik",
    "diff": "orta",
    "type": "mevzuat",
    "q": "Özel nitelikteki bina inşaatlarında SGK inşaat maliyetinin hesaplanmasında hangi yılın yapı yaklaşık birim maliyetinin esas alınacağına ilişkin kural aşağıdakilerden hangisidir?",
    "opts": [
      "Her durumda inşaatın başladığı yılın birim maliyeti esas alınır.",
      "Her durumda inşaatın bitirildiği yılın birim maliyeti esas alınır.",
      "Yapı ruhsatının alındığı yıldan bir sonraki yılın birim maliyeti esas alınır.",
      "İnşaatın sürdüğü tüm yılların birim maliyetlerinin aritmetik ortalaması esas alınır.",
      "Aynı yıl bitenlerde o yılın, sonraki yılda bitenlerde bitimden önceki yılın birim maliyeti alınır."
    ],
    "ans": 4,
    "exp": "Sosyal Sigorta İşlemleri Yönetmeliği m.111 uyarınca, başladığı yıl içinde bitirilen özel bina inşaatlarında o yılın; başladığı yıldan sonraki yıllarda bitirilenlerde ise bitirildiği yıldan bir önceki yılın birim maliyet bedeli esas alınır.",
    "wrongExps": [
      "Çok yıllık inşaatlarda başlangıç yılının birim maliyeti değil, bitimden bir önceki yılın birim maliyeti alınır.",
      "Sonraki yıllarda biten inşaatlarda bitirildiği yılın değil, bitirildiği yıldan bir önceki yılın birim maliyeti uygulanır.",
      "Ruhsat tarihinden sonraki yıl değil, bitim yılı (aynı yıl) veya bitimden bir önceki yıl (farklı yıl) esas alınır.",
      "2004 öncesi dönemlerde uygulanan yıllık ortalama yöntemi yürürlükte değildir; güncel kural bitimden bir önceki yıl esasıdır.",
      null
    ],
    "tip": "Aynı yıl başlayıp biten -> O YIL | Sonraki yılda biten -> BİTİM YILINDAN BİR ÖNCEKİ YIL!",
    "lawRef": "Sosyal Sigorta İşlemleri Yönetmeliği m.111/2",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_sgk"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch7_birim_maliyet_yili",
    "groupId": "k15_ch7_birim_maliyet_yili",
    "pastPattern": true,
    "origin": "1015_b3"
  },
  {
    "id": "a3_44",
    "course_id": "1015",
    "ch": 7,
    "subtopic": "Özel Bina ve İhale İşlerinde Asgari İşçilik",
    "diff": "orta",
    "type": "vaka",
    "q": "15 Mayıs 2023 tarihinde yapımına başlanan ve 20 Eylül 2025 tarihinde tamamlanan özel nitelikteki bir apartman inşaatının SGK asgari işçilik maliyet hesabında hangi yılın birim maliyet bedeli esas alınır?",
    "opts": [
      "2024 yılı birim maliyeti",
      "2023 yılı birim maliyeti",
      "2022 yılı birim maliyeti",
      "2025 yılı birim maliyeti",
      "2023–2025 yılları ortalaması"
    ],
    "ans": 0,
    "exp": "İnşaat başladığı 2023 yılından sonraki bir yıl olan 2025 yılında tamamlandığı için, Yönetmelik m.111 gereği bitirildiği yıldan bir önceki yıl olan 2024 yılı yapı yaklaşık birim maliyet bedeli esas alınır.",
    "wrongExps": [
      null,
      "2023 yılı başlangıç yılıdır; yalnızca aynı yıl (2023) bitseydi esas alınırdı.",
      "2022 yılı inşaatın başlamasından önceki yıl olup maliyet hesabında kullanılmaz.",
      "2025 yılı bitim yılıdır; başladığı yıldan sonraki yılda biten inşaatlarda bitim yılının kendisi değil bir önceki yıl alınır.",
      "Güncel yönetmelikte yılların ortalaması alınmaz, tek bir yılın (2024) birim maliyeti uygulanır."
    ],
    "tip": "2023'te başlayıp 2025'te bitti -> 2025 − 1 = 2024 yılı birim maliyeti!",
    "lawRef": "Sosyal Sigorta İşlemleri Yönetmeliği m.111/2",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_sgk"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch7_birim_maliyet_vaka",
    "groupId": "k15_ch7_birim_maliyet_vaka",
    "pastPattern": true,
    "origin": "1015_b3"
  },
  {
    "id": "a3_45",
    "course_id": "1015",
    "ch": 7,
    "subtopic": "Özel Bina ve İhale İşlerinde Asgari İşçilik",
    "diff": "orta",
    "type": "mevzuat",
    "q": "İhale konusu inşaat işlerinde SGK asgari işçilik hesabına esas toplam istihkak (hakediş) tutarının belirlenmesine ilişkin aşağıdaki ifadelerden hangisi doğrudur?",
    "opts": [
      "KDV dahil toplam istihkak tutarı alınır, fiyat farkları hariç tutulur.",
      "Yalnızca son yılda ödenen hakediş tutarları dikkate alınır.",
      "Yalnızca ihale sözleşmesindeki ilk keşif bedeli alınır, ek işler ve fiyat farkları dikkate alınmaz.",
      "KDV hariç istihkak tutarından %5 gelir/kurumlar vergisi stopajı düşüldükten sonraki net tutar esas alınır.",
      "KDV hariç toplam istihkak tutarına ödenen fiyat farkları ve akreditif bedelleri dahil edilir."
    ],
    "ans": 4,
    "exp": "İhale konusu işlerde asgari işçilik hesabına esas tutar, işin tamamı için ödenen KDV hariç toplam istihkak (hakediş) tutarı olup varsa fiyat farkı ve akreditif bedelleri de bu tutara dahil edilir.",
    "wrongExps": [
      "KDV istihkak tutarına dahil edilmez; buna karşılık fiyat farkları istihkak tutarına dahil edilir.",
      "İşin yalnızca son yılı değil, başından sonuna kadar ödenen tüm istihkaklar toplanır.",
      "İlk keşif bedeli değil, iş bitiminde fiilen gerçekleşen tüm ek işler ve fiyat farkları dahil toplam istihkak esas alınır.",
      "Gelir/kurumlar vergisi stopajı istihkak matrahından düşülmez; brüt (KDV hariç) istihkak esas alınır.",
      null
    ],
    "tip": "İhale İstihkak Matrahı = KDV HARİÇ Hakediş + Fiyat Farkı + Akreditif!",
    "lawRef": "Sosyal Sigorta İşlemleri Yönetmeliği m.110",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_sgk"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch7_ihale_istihkak",
    "groupId": "k15_ch7_ihale_istihkak",
    "pastPattern": true,
    "origin": "1015_b3"
  },
  {
    "id": "a3_46",
    "course_id": "1015",
    "ch": 7,
    "subtopic": "Özel Bina ve İhale İşlerinde Asgari İşçilik",
    "diff": "kolay",
    "type": "oran",
    "q": "SGK ünitesi tarafından yapılan asgari işçilik ön değerlendirmesinde, iş kolu için belirlenen asgari işçilik oranına yüzde kaç oranında eksiltme (indirim) uygulanır?",
    "opts": [
      "%10",
      "%15",
      "%20",
      "%25",
      "%30"
    ],
    "ans": 3,
    "exp": "5510 sayılı Kanun m.85 ve Sosyal Sigorta İşlemleri Yönetmeliği m.110–111 uyarınca SGK ünitesi tarafından yapılan ön değerlendirmede, faturalı işçilik belgeleri incelenmeden asgari işçilik oranına %25 oranında eksiltme uygulanır.",
    "wrongExps": [
      "%10 oranı SGK asgari işçilik ön değerlendirme eksiltme oranı değildir.",
      "%15 oranı mevzuatta öngörülen standart ünite eksiltme oranı değildir.",
      "%20 oranı KDV genel oranı olup SGK ön değerlendirme eksiltmesi değildir.",
      null,
      "%30 şeklinde bir ön değerlendirme eksiltme oranı bulunmamaktadır."
    ],
    "tip": "SGK Ünitece Ön Değerlendirme Eksiltmesi = %25 (oran × 0,75)!",
    "lawRef": "5510 sayılı Kanun m.85, SSİY m.110, m.111",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_sgk"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch7_eksiltme_25",
    "groupId": "k15_ch7_eksiltme_25",
    "pastPattern": true,
    "origin": "1015_b3"
  },
  {
    "id": "a3_47",
    "course_id": "1015",
    "ch": 7,
    "subtopic": "Özel Bina ve İhale İşlerinde Asgari İşçilik",
    "diff": "orta",
    "type": "karsilastirma",
    "q": "SGK ünitesince yapılan ön değerlendirme ile SGK müfettişi veya SMMM/YMM tarafından yapılan inceleme arasındaki temel fark aşağıdakilerden hangisidir?",
    "opts": [
      "Ünitede %25 eksiltme yapılır ve fatura düşülmez; müfettiş/SMMM-YMM incelemesinde eksiltme yapılmaz.",
      "Hem ünitece ön değerlendirmede hem de müfettiş/SMMM-YMM incelemesinde %25 eksiltme zorunlu olarak uygulanır.",
      "Ünitece ön değerlendirmede %25 eksiltme yapılmaz; eksiltme yalnızca müfettiş incelemesinde uygulanır.",
      "SMMM/YMM raporlarında %50 eksiltme yapılırken SGK müfettişi incelemesinde %25 eksiltme yapılır.",
      "Müfettiş ve SMMM/YMM incelemesi yalnızca özel bina inşaatlarında yapılır, ihale işlerinde yapılamaz."
    ],
    "ans": 0,
    "exp": "SGK ünitesi defter ve fatura incelemesi yapmaksızın hızlı araştırma için asgari işçilik oranını %25 eksiltir. Buna karşılık işverenin defter, kayıt ve işçilik faturalarının incelendiği SGK müfettişi veya SMMM/YMM incelemelerinde %25 eksiltme yapılmaz, tam oran uygulanır ve belgeli işçilikler değerlendirilir.",
    "wrongExps": [
      null,
      "Müfettiş ve SMMM/YMM incelemelerinde %25 eksiltme kesinlikle uygulanmaz; tam asgari işçilik oranı kullanılır.",
      "Durum tam tersidir: %25 eksiltme yalnızca ünitece ön değerlendirmede uygulanır.",
      "SMMM/YMM raporlarında %50 eksiltme diye bir uygulama yoktur; her iki incelemede de eksiltme oranı %0'dır.",
      "Hem özel bina inşaatlarında hem de ihale konusu işlerde müfettiş veya SMMM/YMM incelemesi yapılabilir."
    ],
    "tip": "Ünite = %25 eksiltme VAR, fatura düşümü YOK | Müfettiş / SMMM-YMM = %25 eksiltme YOK, fatura düşümü VAR!",
    "lawRef": "5510 sayılı Kanun m.85, Asgari İşçilik Yönetmeliği",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_sgk"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch7_unite_vs_mufettis",
    "groupId": "k15_ch7_unite_vs_mufettis",
    "pastPattern": true,
    "origin": "1015_b3"
  },
  {
    "id": "a3_48",
    "course_id": "1015",
    "ch": 7,
    "subtopic": "Özel Bina ve İhale İşlerinde Asgari İşçilik",
    "diff": "orta",
    "type": "hesaplama",
    "q": "Tebliğde belirlenen asgari işçilik oranı %9 olan bir betonarme bina inşaatında, SGK ünitesince yapılan ön değerlendirmede %25 eksiltme uygulandığında esas alınacak indirimli asgari işçilik oranı yüzde kaç olur?",
    "opts": [
      "%4,50",
      "%6,25",
      "%6,75",
      "%7,20",
      "%7,50"
    ],
    "ans": 2,
    "exp": "Ünitece ön değerlendirmede asgari işçilik oranına %25 eksiltme uygulanır: %9 − (%9 × 0,25) = %9 × 0,75 = %6,75.",
    "wrongExps": [
      "%4,50 oranı %25 değil %50 eksiltme yapılmasıyla elde edilen yanlış sonuçtur.",
      "%6,25 oranı aritmetik hatadan kaynaklanan geçersiz bir orandır.",
      null,
      "%7,20 oranı %25 yerine %20 eksiltme uygulanmasının (%9 × 0,80) sonucudur.",
      "%7,50 oranı %10 asgari işçilik oranına %25 eksiltme uygulanmasıyla (%10 × 0,75) bulunur."
    ],
    "tip": "En sık çıkan oran: %9 × 0,75 = %6,75 (ve %12 × 0,75 = %9)!",
    "lawRef": "5510 sayılı Kanun m.85, SSİY m.111",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_sgk"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch7_oran_675_hesap",
    "groupId": "k15_ch7_oran_675_hesap",
    "pastPattern": true,
    "origin": "1015_b3"
  },
  {
    "id": "a3_49",
    "course_id": "1015",
    "ch": 7,
    "subtopic": "Özel Bina ve İhale İşlerinde Asgari İşçilik",
    "diff": "zor",
    "type": "hesaplama",
    "q": "Asgari işçilik oranı %12 olan bir ihale konusu yapım işinde KDV hariç toplam istihkak tutarı 40.000.000 TL'dir. SGK ünitesince yapılan ön değerlendirmede (%25 eksiltme ile) işverenin bildirmiş olması gereken asgari prime esas kazanç (PEK) tutarı kaç TL'dir?",
    "opts": [
      "2.700.000 TL",
      "3.200.000 TL",
      "3.600.000 TL",
      "4.200.000 TL",
      "4.800.000 TL"
    ],
    "ans": 2,
    "exp": "Ünitece ön değerlendirmede %25 eksiltmeli oran = %12 × 0,75 = %9'dur. Bildirilmesi gereken asgari PEK tutarı = 40.000.000 × %9 = 3.600.000 TL olarak hesaplanır.",
    "wrongExps": [
      "2.700.000 TL, %12 yerine %9 oranına %25 eksiltme (%6,75) uygulanmasıyla bulunur.",
      "3.200.000 TL, hatalı olarak %8 oranı uygulanmasının sonucudur.",
      null,
      "4.200.000 TL, hatalı olarak %10,5 oranı uygulanmasının sonucudur.",
      "4.800.000 TL, %25 eksiltme yapılmadan tam %12 oranının uygulanmasıyla (40.000.000 × %12) elde edilir."
    ],
    "tip": "Ünitece gereken PEK = İstihkak × (Oran × 0,75) -> 40.000.000 × %9 = 3.600.000 TL.",
    "lawRef": "5510 sayılı Kanun m.85, SSİY m.110",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_sgk"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch7_ihale_pek_hesap",
    "groupId": "k15_ch7_ihale_pek_hesap",
    "pastPattern": true,
    "origin": "1015_b3"
  },
  {
    "id": "a3_50",
    "course_id": "1015",
    "ch": 7,
    "subtopic": "Özel Bina ve İhale İşlerinde Asgari İşçilik",
    "diff": "zor",
    "type": "mevzuat",
    "q": "SGK müfettişi veya SMMM/YMM tarafından yapılan asgari işçilik incelemesinde, 'salt işçilik faturaları' ile 'malzemeli işçilik faturaları' nasıl değerlendirilir?",
    "opts": [
      "Her iki fatura türü de doğrudan bildirilmesi gereken asgari işçilik (PEK) tutarından düşülür.",
      "Fatura düşümü yalnızca SGK ünitece ön değerlendirmede yapılır, müfettiş incelemesinde faturalar kabul edilmez.",
      "Malzemeli işçilik faturaları doğrudan işçilik tutarından düşülür, salt işçilik faturaları dikkate alınmaz.",
      "Salt işçilik faturaları işçilikten, malzemeli işçilik faturaları ise toplam maliyet/istihkaktan düşülür.",
      "Salt işçilik faturalarının yalnızca %25'i, malzemeli işçilik faturalarının ise tamamı işçilikten düşülür."
    ],
    "ans": 3,
    "exp": "Müfettiş veya SMMM/YMM incelemesinde (eksiltme yapılmaksızın): Sadece işçilik içeren (salt işçilik) faturalar doğrudan bildirilmesi gereken işçilik tutarından düşülür; hem malzeme hem işçilik içeren (malzemeli işçilik) faturalar ise işçilik kısmı ayrıştırılamadığı için işin toplam maliyetinden/istihkakından düşülür.",
    "wrongExps": [
      "Malzemeli işçilik faturaları içinde malzeme bedeli de bulunduğundan doğrudan işçilik (PEK) tutarından düşülemez.",
      "Ünitece ön değerlendirmede fatura düşümü yapılmaz; faturalar yalnızca müfettiş veya SMMM/YMM incelemesinde değerlendirilir.",
      "Kural tam tersi verilmiştir: Salt işçilik doğrudan işçilikten, malzemeli işçilik ise toplam maliyet/istihkaktan düşülür.",
      null,
      "Salt işçilik faturalarında %25 gibi bir kesinti yoktur; mevzuata uygun salt işçilik faturalarının tamamı işçilikten düşülür."
    ],
    "tip": "Salt işçilik faturası -> İşçilikten (PEK'ten) düş | Malzemeli işçilik faturası -> Toplam Maliyet/İstihkaktan düş!",
    "lawRef": "Sosyal Sigorta İşlemleri Yönetmeliği m.111, SMMM/YMM Asgari İşçilik Tebliği",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_sgk"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch7_fatura_dusumu",
    "groupId": "k15_ch7_fatura_dusumu",
    "pastPattern": true,
    "origin": "1015_b3"
  },
  {
    "id": "a3_51",
    "course_id": "1015",
    "ch": 7,
    "subtopic": "Özel Bina ve İhale İşlerinde Asgari İşçilik",
    "diff": "zor",
    "type": "oncul",
    "q": "Özel nitelikteki bina inşaatlarında asgari işçilik maliyetinin tespitine ilişkin aşağıdaki ifadelerden hangileri doğrudur?\nI. Yapının farklı sınıflara giren kısımları (örneğin konut ve kapalı otopark) varsa, her kısım kendi yapı sınıfına ait birim maliyetle ayrı ayrı hesaplanıp toplanır.\nII. İşverenin defter ve belgelerine göre tespit edilen fiili inşaat maliyeti, bakanlık birim maliyetine göre hesaplanan tutardan yüksekse yüksek olan maliyet esas alınır.\nIII. İnşaatın başladığı yıl içinde bitirilmesi hâlinde bir önceki yılın birim maliyeti uygulanır.",
    "opts": [
      "Yalnız I",
      "I ve II",
      "I ve III",
      "II ve III",
      "I, II ve III"
    ],
    "ans": 1,
    "exp": "Farklı yapı sınıflarına giren bölümler kendi birim maliyetleriyle ayrı ayrı hesaplanır (I doğru) ve defter/belgelere göre oluşan maliyet bakanlık birim maliyetinden yüksekse yüksek olan esas alınır (II doğru). Başladığı yıl biten inşaatlarda bir önceki yıl değil, o yılın birim maliyeti uygulanır (III yanlış).",
    "wrongExps": [
      "II. öncül de yüksek maliyetin esas alınması kuralı gereği doğru olduğundan yalnız I eksiktir.",
      null,
      "III. öncül yanlıştır; aynı yıl başlayıp bitenlerde o yılın birim maliyeti geçerlidir.",
      "I. öncül doğru, III. öncül yanlış olduğu için II ve III seçeneği hatalıdır.",
      "III. öncül yönetmelik kuralına aykırı olduğu için tüm öncüller doğru olamaz."
    ],
    "tip": "Farklı sınıflar ayrı toplanır + Defter maliyeti daha yüksekse yüksek olan alınır + Aynı yıl bitende O YIL!",
    "lawRef": "Sosyal Sigorta İşlemleri Yönetmeliği m.111",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_sgk"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch7_ozel_bina_oncul",
    "groupId": "k15_ch7_ozel_bina_oncul",
    "pastPattern": false,
    "origin": "1015_b3"
  },
  {
    "id": "a3_52",
    "course_id": "1015",
    "ch": 7,
    "subtopic": "Özel Bina ve İhale İşlerinde Asgari İşçilik",
    "diff": "orta",
    "type": "olumsuz",
    "q": "İhale konusu işlerde SGK asgari işçilik araştırmasına ilişkin aşağıdaki ifadelerden hangisi yanlıştır?",
    "opts": [
      "İşin tamamı için ödenen fiyat farkları istihkak tutarına eklenir.",
      "Birden fazla işçilik oranına tabi kalem içeren karma ihalelerde her kalem kendi oranıyla değerlendirilebilir.",
      "Ünitece yapılan ön değerlendirmede asgari işçilik oranına %25 eksiltme uygulanır.",
      "İşin kesin teminatının iadesi için SGK'dan ilişiksizlik belgesi alınması şarttır.",
      "İşveren tarafından ödenen KDV tutarları toplam istihkak tutarına dahil edilir."
    ],
    "ans": 4,
    "exp": "İhale konusu işlerde asgari işçilik matrahına esas toplam istihkak tutarı KDV HARİÇ olarak hesaplanır; KDV tutarları istihkak matrahına dahil edilmez.",
    "wrongExps": [
      "Doğrudur; fiyat farkları ve akreditif bedelleri toplam istihkak tutarına dahil edilir.",
      "Doğrudur; ayrı oranlı kalemlerin istihkakları belirlenebiliyorsa her kaleme kendi oranı uygulanabilir.",
      "Doğrudur; SGK ünitece ön değerlendirmede standart %25 eksiltme uygulanır.",
      "Doğrudur; 5510 m.90 gereği ilişiksizlik belgesi olmadan kesin teminat iade edilemez.",
      null
    ],
    "tip": "KDV ne stopaj matrahına ne de SGK asgari işçilik istihkak matrahına DAHİL EDİLMEZ!",
    "lawRef": "5510 sayılı Kanun m.85, m.90; SSİY m.110",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_sgk"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch7_ihale_olumsuz",
    "groupId": "k15_ch7_ihale_olumsuz",
    "pastPattern": true,
    "origin": "1015_b3"
  },
  {
    "id": "a3_53",
    "course_id": "1015",
    "ch": 7,
    "subtopic": "Özel Bina ve İhale İşlerinde Asgari İşçilik",
    "diff": "zor",
    "type": "vaka",
    "q": "2025 yılı Mart ayında başlayıp 2025 yılı Kasım ayında tamamlanan 2.000 m² toplam alanlı özel bir bina inşaatında, 2024 yılı birim maliyeti 15.000 TL/m², 2025 yılı birim maliyeti 18.000 TL/m²'dir. Asgari işçilik oranı %9 olduğuna göre, SGK ünitesince ön değerlendirmede (%25 eksiltmeli) bildirilmesi gereken asgari PEK tutarı kaç TL'dir?",
    "opts": [
      "2.025.000 TL",
      "2.430.000 TL",
      "2.700.000 TL",
      "3.000.000 TL",
      "3.240.000 TL"
    ],
    "ans": 1,
    "exp": "İnşaat başladığı 2025 yılı içinde bittiği için 2025 yılı birim maliyeti (18.000 TL/m²) esas alınır. Maliyet = 2.000 × 18.000 = 36.000.000 TL. Ünitece %25 eksiltmeli oran = %9 × 0,75 = %6,75. Gereken PEK = 36.000.000 × %6,75 = 2.430.000 TL'dir.",
    "wrongExps": [
      "2.025.000 TL, aynı yıl bitmesine rağmen hatalı olarak 2024 birim maliyeti (15.000 TL/m²) kullanılmasıyla (30M × %6,75) bulunur.",
      null,
      "2.700.000 TL, 2024 birim maliyeti ve eksiltmesiz %9 oranının kullanılmasıyla (30M × %9) bulunur.",
      "3.000.000 TL, yanlış birim maliyet ve oran kombinasyonuyla elde edilen geçersiz tutardır.",
      "3.240.000 TL, 2025 maliyetine %25 eksiltme yapılmadan tam %9 uygulanmasıyla (36M × %9) bulunur."
    ],
    "tip": "Önce yılı yakala: Aynı yıl (2025) bitti -> 2025 birim maliyeti (18.000) -> 36M × %6,75 = 2.430.000 TL!",
    "lawRef": "5510 sayılı Kanun m.85, SSİY m.111",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_sgk"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch7_ayni_yil_pek_vaka",
    "groupId": "k15_ch7_ayni_yil_pek_vaka",
    "pastPattern": true,
    "origin": "1015_b3"
  },
  {
    "id": "a3_54",
    "course_id": "1015",
    "ch": 7,
    "subtopic": "Eksik İşçilik ve Fark Prim Hesaplamaları",
    "diff": "orta",
    "type": "hesaplama",
    "q": "Toplam alanı 1.500 m² ve esas alınacak birim maliyeti 16.000 TL/m² olan özel bir bina inşaatının asgari işçilik oranı %9'dur. İşveren inşaat süresince SGK'ya toplam 1.220.000 TL prime esas kazanç (PEK) bildirmiştir. SGK ünitesince yapılan ön değerlendirmede (%25 eksiltmeli) ortaya çıkan eksik işçilik (fark PEK) tutarı kaç TL'dir?",
    "opts": [
      "280.000 TL",
      "360.000 TL",
      "400.000 TL",
      "640.000 TL",
      "940.000 TL"
    ],
    "ans": 2,
    "exp": "İnşaat maliyeti = 1.500 × 16.000 = 24.000.000 TL. Ünitece indirimli oran = %9 × 0,75 = %6,75. Gereken asgari PEK = 24.000.000 × %6,75 = 1.620.000 TL. Eksik işçilik (fark PEK) = 1.620.000 − 1.220.000 = 400.000 TL'dir.",
    "wrongExps": [
      "280.000 TL, gereken PEK tutarının hatalı olarak 1.500.000 TL alınmasıyla bulunan yanlış farktır.",
      "360.000 TL, maliyet veya eksiltme oranında yapılan hesaplama hatasından doğar.",
      null,
      "640.000 TL, hatalı oran (%7,75) kullanılmasıyla bulunan geçersiz sonuçtur.",
      "940.000 TL, %25 eksiltme yapılmadan tam %9 uygulanmasıyla (2.160.000 − 1.220.000) elde edilen tuzak cevaptır."
    ],
    "tip": "Fark PEK = (Maliyet × Oran × 0,75) − Bildirilen PEK -> 1.620.000 − 1.220.000 = 400.000 TL.",
    "lawRef": "5510 sayılı Kanun m.85, SSİY m.111",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_sgk"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch7_fark_pek_hesap",
    "groupId": "k15_ch7_fark_pek_hesap",
    "pastPattern": true,
    "origin": "1015_b3"
  },
  {
    "id": "a3_55",
    "course_id": "1015",
    "ch": 7,
    "subtopic": "Eksik İşçilik ve Fark Prim Hesaplamaları",
    "diff": "zor",
    "type": "hesaplama",
    "q": "İnşaat maliyeti 40.000.000 TL, asgari işçilik oranı %9 olan özel bir bina inşaatında işveren SGK'ya 2.100.000 TL prime esas kazanç bildirmiştir. SGK ünitesince %25 eksiltme uygulanarak hesaplanan eksik işçilik üzerinden, prim oranının %37,5 olduğu varsayımıyla işverenin ödemesi gereken fark prim tutarı kaç TL'dir?",
    "opts": [
      "180.000 TL",
      "200.000 TL",
      "225.000 TL",
      "375.000 TL",
      "562.500 TL"
    ],
    "ans": 2,
    "exp": "Ünitece indirimli oran = %9 × 0,75 = %6,75. Gereken PEK = 40.000.000 × %6,75 = 2.700.000 TL. Eksik işçilik (fark PEK) = 2.700.000 − 2.100.000 = 600.000 TL. Fark prim tutarı = 600.000 × %37,5 = 225.000 TL'dir.",
    "wrongExps": [
      "180.000 TL, fark PEK'e %37,5 yerine hatalı olarak %30 prim oranı uygulanmasıyla bulunur.",
      "200.000 TL, fark PEK veya prim çarpımında yuvarlama/işlem hatası yapılmasından kaynaklanır.",
      null,
      "375.000 TL, eksik işçilik tutarının hatalı olarak 1.000.000 TL alınmasıyla bulunur.",
      "562.500 TL, %25 eksiltme uygulanmadan tam %9 üzerinden (3.600.000 − 2.100.000 = 1.500.000 × %37,5) hesaplanan tuzak cevaptır."
    ],
    "tip": "3 adım: (1) İndirimli oran (%6,75) -> (2) Fark PEK (600.000) -> (3) Fark Prim (600.000 × %37,5 = 225.000 TL)!",
    "lawRef": "5510 sayılı Kanun m.85",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_sgk"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch7_fark_prim_hesap",
    "groupId": "k15_ch7_fark_prim_hesap",
    "pastPattern": true,
    "origin": "1015_b3"
  },
  {
    "id": "a3_56",
    "course_id": "1015",
    "ch": 7,
    "subtopic": "Eksik İşçilik ve Fark Prim Hesaplamaları",
    "diff": "zor",
    "type": "hesaplama",
    "q": "İhale konusu bir altyapı işinde KDV hariç hakediş toplamı 50.000.000 TL, ödenen fiyat farkı 10.000.000 TL'dir. Asgari işçilik oranı %8 olup yüklenici SGK'ya 3.100.000 TL PEK bildirmiştir. Ünitece %25 eksiltme ve %37,5 fark prim oranı esas alındığında ödenecek fark prim tutarı kaç TL'dir?",
    "opts": [
      "0 TL",
      "150.000 TL",
      "187.500 TL",
      "375.000 TL",
      "637.500 TL"
    ],
    "ans": 2,
    "exp": "Toplam istihkak = 50.000.000 + 10.000.000 (fiyat farkı) = 60.000.000 TL. Ünitece indirimli oran = %8 × 0,75 = %6. Gereken PEK = 60.000.000 × %6 = 3.600.000 TL. Fark PEK = 3.600.000 − 3.100.000 = 500.000 TL. Fark prim = 500.000 × %37,5 = 187.500 TL'dir.",
    "wrongExps": [
      "0 TL sonucu, fiyat farkının istihkak tutarına eklenmemesi (50M × %6 = 3.000.000 < 3.100.000) hatasından kaynaklanır.",
      "150.000 TL, fark PEK'e %37,5 yerine %30 prim uygulanmasıyla elde edilen yanlış tutardır.",
      null,
      "375.000 TL, fark PEK'in hatalı olarak 1.000.000 TL bulunmasından doğar.",
      "637.500 TL, %25 eksiltme yapılmadan tam %8 uygulanmasıyla (4.800.000 − 3.100.000 = 1.700.000 × %37,5) bulunur."
    ],
    "tip": "Fiyat farkını istihkaka EKLEMEYİ UNUTMA! (50M + 10M = 60M -> %6 = 3,6M -> Fark = 500K -> × %37,5 = 187.500 TL).",
    "lawRef": "5510 sayılı Kanun m.85, SSİY m.110",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_sgk"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch7_ihale_fark_prim",
    "groupId": "k15_ch7_ihale_fark_prim",
    "pastPattern": true,
    "origin": "1015_b3"
  },
  {
    "id": "a3_57",
    "course_id": "1015",
    "ch": 7,
    "subtopic": "Eksik İşçilik ve Fark Prim Hesaplamaları",
    "diff": "zor",
    "type": "hesaplama",
    "q": "Maliyeti 20.000.000 TL ve asgari işçilik oranı %10 olan bir inşaatta işveren SGK'ya 1.400.000 TL PEK bildirmiş, ayrıca elinde 650.000 TL tutarında geçerli salt işçilik faturası bulunmaktadır. Ünitece ön değerlendirme ile SMMM/YMM incelemesinde ortaya çıkacak eksik işçilik (fark PEK) tutarları sırasıyla kaç TL'dir?",
    "opts": [
      "Ünite: 100.000 TL | SMMM/YMM: 0 TL",
      "Ünite: 0 TL | SMMM/YMM: 100.000 TL",
      "Ünite: 600.000 TL | SMMM/YMM: 0 TL",
      "Ünite: 100.000 TL | SMMM/YMM: 600.000 TL",
      "Ünite: 0 TL | SMMM/YMM: 0 TL"
    ],
    "ans": 0,
    "exp": "Ünitece ön değerlendirmede %25 eksiltme uygulanır (%10 × 0,75 = %7,5), fatura düşülmez: Gereken = 20.000.000 × %7,5 = 1.500.000 TL; Fark PEK = 1.500.000 − 1.400.000 = 100.000 TL. SMMM/YMM incelemesinde %25 eksiltme yapılmaz (%10 → 2.000.000 TL), ancak 650.000 TL salt işçilik faturası doğrudan işçilikten düşülür: Gereken = 2.000.000 − 650.000 = 1.350.000 TL ≤ 1.400.000 TL olduğundan Fark PEK = 0 TL olur.",
    "wrongExps": [
      null,
      "Değerler ters verilmiştir; ünitede fatura düşülmediği için 100.000 TL fark çıkar, SMMM/YMM incelemesinde fatura sayesinde fark sıfırlanır.",
      "Ünitede %25 eksiltme uygulandığı için gereken PEK 2.000.000 TL değil 1.500.000 TL'dir; dolayısıyla fark 600.000 TL değil 100.000 TL'dir.",
      "SMMM/YMM incelemesinde 650.000 TL salt işçilik faturası düşüldüğü için 600.000 TL fark çıkmaz.",
      "Ünitece ön değerlendirmede fatura düşülemediğinden 100.000 TL eksik işçilik oluşur, 0 TL değildir."
    ],
    "tip": "Yüksek salt işçilik faturası varsa SMMM/YMM incelemesi (eksiltmesiz ama fatura düşümlü) üniteden daha avantajlı olabilir!",
    "lawRef": "5510 sayılı Kanun m.85, SSİY m.111",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_sgk"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch7_unite_vs_smmm_hesap",
    "groupId": "k15_ch7_unite_vs_smmm_hesap",
    "pastPattern": false,
    "origin": "1015_b3"
  },
  {
    "id": "a3_58",
    "course_id": "1015",
    "ch": 7,
    "subtopic": "Eksik İşçilik ve Fark Prim Hesaplamaları",
    "diff": "orta",
    "type": "hesaplama",
    "q": "İnşaat maliyeti 30.000.000 TL ve asgari işçilik oranı %8 olan bir özel bina inşaatında, işveren SGK'ya 1.950.000 TL PEK bildirmiştir. SGK ünitesince %25 eksiltmeli ön değerlendirme sonucunda durum ne olur?",
    "opts": [
      "450.000 TL eksik işçilik çıkar ve fark prim tahakkuk ettirilir.",
      "Eksik işçilik çıkmaz; fazla bildirilen 150.000 TL işçilik işverene iade edilmez.",
      "150.000 TL fazla bildirim işverene nakden iade edilir.",
      "150.000 TL fazla bildirim işverenin başka bir inşaat dosyasındaki eksik işçiliğine mahsup edilir.",
      "50.000 TL eksik işçilik çıkar."
    ],
    "ans": 1,
    "exp": "Ünitece indirimli oran = %8 × 0,75 = %6. Gereken asgari PEK = 30.000.000 × %6 = 1.800.000 TL'dir. İşveren 1.950.000 TL bildirerek asgari tutarı 150.000 TL aşmıştır; dolayısıyla eksik işçilik (fark prim) çıkmaz. Fiilen çalışan işçiler için ödenen bu primler asgari sınırı aştığı gerekçesiyle iade veya başka dosyaya mahsup edilmez.",
    "wrongExps": [
      "450.000 TL, %25 eksiltme yapılmadan tam %8 uygulanması (2.400.000 − 1.950.000) hatasından kaynaklanır.",
      null,
      "Sigortalıların gerçek çalışmaları üzerinden ödenen primler asgari işçiliği aştı diye işverene iade edilmez.",
      "Her inşaat dosyası bağımsız değerlendirilir; bir dosyadaki fazla işçilik başka bir dosyanın eksik işçiliğine aktarılamaz.",
      "Bildirilen 1.950.000 TL, gereken 1.800.000 TL'den büyük olduğu için hiçbir eksik işçilik oluşmaz."
    ],
    "tip": "Bildirilen PEK ≥ Gereken PEK ise fark = 0 TL! Fazla bildirilen prim iade edilmez, başka dosyaya devredilmez.",
    "lawRef": "5510 sayılı Kanun m.85, SSİY m.111",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_sgk"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch7_fazla_bildirim",
    "groupId": "k15_ch7_fazla_bildirim",
    "pastPattern": true,
    "origin": "1015_b3"
  },
  {
    "id": "a3_59",
    "course_id": "1015",
    "ch": 7,
    "subtopic": "Eksik İşçilik ve Fark Prim Hesaplamaları",
    "diff": "zor",
    "type": "hesaplama",
    "q": "İhale konusu bir bina onarım işinin %20 KDV dahil toplam istihkak tutarı 36.000.000 TL, asgari işçilik oranı %10 ve bildirilen PEK tutarı 1.850.000 TL'dir. SGK ünitesince %25 eksiltme ve %37,5 fark prim oranı uygulanarak hesaplanacak fark prim tutarı kaç TL'dir?",
    "opts": [
      "120.000 TL",
      "150.000 TL",
      "225.000 TL",
      "318.750 TL",
      "431.250 TL"
    ],
    "ans": 1,
    "exp": "Öncelikle KDV arındırılır: 36.000.000 / 1,20 = 30.000.000 TL (KDV hariç istihkak). Ünitece indirimli oran = %10 × 0,75 = %7,5. Gereken PEK = 30.000.000 × %7,5 = 2.250.000 TL. Fark PEK = 2.250.000 − 1.850.000 = 400.000 TL. Fark prim = 400.000 × %37,5 = 150.000 TL'dir.",
    "wrongExps": [
      "120.000 TL, 400.000 TL fark PEK'e %37,5 yerine %30 prim oranı uygulanmasının sonucudur.",
      null,
      "225.000 TL, fark PEK'in hatalı olarak 600.000 TL alınmasıyla bulunan geçersiz tutardır.",
      "318.750 TL, KDV arındırılmadan 36.000.000 TL üzerinden hesap yapılmasıyla (2.700.000 − 1.850.000 = 850.000 × %37,5) çıkan tuzak cevaptır.",
      "431.250 TL, KDV hariç tutara %25 eksiltme yapılmadan tam %10 uygulanmasıyla (3.000.000 − 1.850.000 = 1.150.000 × %37,5) bulunur."
    ],
    "tip": "İstihkak KDV DAHİL verilirse önce 1,20'ye böl -> 30M × %7,5 = 2,25M -> Fark 400K × %37,5 = 150.000 TL!",
    "lawRef": "5510 sayılı Kanun m.85, SSİY m.110",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_sgk"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch7_kdv_dahil_istihkak",
    "groupId": "k15_ch7_kdv_dahil_istihkak",
    "pastPattern": true,
    "origin": "1015_b3"
  },
  {
    "id": "a3_60",
    "course_id": "1015",
    "ch": 7,
    "subtopic": "Eksik İşçilik ve Fark Prim Hesaplamaları",
    "diff": "orta",
    "type": "mevzuat",
    "q": "5510 sayılı Kanun m.85 uyarınca hesaplanıp işverenden tahsil edilen eksik işçilik fark prim tutarlarının, işyerinde çalışan sigortalıların hizmet günlerine ve emeklilik kayıtlarına etkisi nedir?",
    "opts": [
      "İnşaatta çalışan tüm sigortalılara eşit şekilde prim günü olarak dağıtılır.",
      "En son işten ayrılan sigortalının prime esas kazancına eklenir.",
      "İşverenin belirleyeceği sigortalıların emeklilik hesaplarına aktarılır.",
      "Yalnızca şantiye şefinin sigorta prim gününe eklenir.",
      "Hiçbir sigortalının hizmet gününe yansıtılmaz; doğrudan Kuruma gelir kaydedilir."
    ],
    "ans": 4,
    "exp": "5510 sayılı Kanun m.85/3 uyarınca, re'sen tahakkuk ettirilip tahsil edilen eksik işçilik fark primleri belirli bir sigortalıya ait fiili çalışma tespitine dayanmadığı için hiçbir sigortalının hizmetine veya kazancına mal edilmez, doğrudan Kuruma gelir kaydedilir.",
    "wrongExps": [
      "Fark işçilik primleri isimsiz/soyut bir fark olduğundan mevcut çalışanlara eşit dağıtılması mümkün değildir.",
      "Son ayrılan sigortalıya eklenmesi gibi bir yasal düzenleme bulunmamaktadır.",
      "İşverenin tercihine göre sigortalılara gün dağıtılması söz konusu değildir.",
      "Şantiye şefinin prim gününe eklenmesi kanuna aykırıdır; hiçbir şahsa mal edilmez.",
      null
    ],
    "tip": "Eksik işçilik fark primi = İsimsizdir -> Hiçbir sigortalının hizmet cetveline eklenmez, SGK'ya gelir yazılır!",
    "lawRef": "5510 sayılı Kanun m.85/3",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_sgk"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch7_fark_prim_hizmet",
    "groupId": "k15_ch7_fark_prim_hizmet",
    "pastPattern": true,
    "origin": "1015_b3"
  },
  {
    "id": "a3_61",
    "course_id": "1015",
    "ch": 7,
    "subtopic": "Eksik İşçilik ve Fark Prim Hesaplamaları",
    "diff": "zor",
    "type": "vaka",
    "q": "Düzenli prim ödeyen ve normal aylık bildirimlerinde 5 puanlık Hazine teşvikinden yararlanan bir inşaat şirketi, özel bina inşaatının bitiminde ortaya çıkan 500.000 TL eksik işçilik fark primini öderken bu teşvikten yararlanabilir mi?",
    "opts": [
      "Hayır, eksik işçilik fark priminde 5 puanlık Hazine indirimi ve diğer teşvikler uygulanmaz.",
      "Evet, işverenin borcu olmadığı için fark primde de 5 puanlık Hazine indirimi uygulanır.",
      "Evet, ancak yalnızca fark prim tutarının yarısı için teşvik uygulanır.",
      "Evet, işveren fark primi 15 gün içinde peşin öderse 5 puanlık indirimden yararlanır.",
      "Hayır, ancak yalnızca ihale konusu işlerde uygulanır, özel bina inşaatlarında uygulanmaz."
    ],
    "ans": 0,
    "exp": "5510 sayılı Kanun m.81/ı ve m.85 uyarınca prim teşvikleri (5 puanlık Hazine indirimi dahil) yalnızca süresinde verilen aylık prim ve hizmet belgelerine/MPHB'ye ilişkindir; eksik işçilik nedeniyle tahakkuk ettirilen fark primlerde hiçbir prim teşviki uygulanmaz.",
    "wrongExps": [
      null,
      "İşverenin düzenli prim ödemesi fark işçilik priminde teşvik hakkı doğurmaz.",
      "Fark prim tutarının yarısı için teşvik uygulanması şeklinde bir mevzuat hükmü yoktur.",
      "Peşin ödeme indirimi veya 15 gün şartıyla 5 puanlık Hazine teşviki fark primde geçerli olmaz.",
      "Ne ihale konusu işlerde ne de özel bina inşaatlarında eksik işçilik fark primine teşvik uygulanmaz."
    ],
    "tip": "Eksik işçilik fark priminde 5 puanlık Hazine teşviki (veya diğer teşvikler) UYGULANMAZ!",
    "lawRef": "5510 sayılı Kanun m.81/ı, m.85",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_sgk"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch7_fark_prim_tesvik",
    "groupId": "k15_ch7_fark_prim_tesvik",
    "pastPattern": false,
    "origin": "1015_b3"
  },
  {
    "id": "a3_62",
    "course_id": "1015",
    "ch": 7,
    "subtopic": "Eksik İşçilik ve Fark Prim Hesaplamaları",
    "diff": "orta",
    "type": "sure",
    "q": "5510 sayılı Kanun m.85 uyarınca SGK tarafından re'sen tahakkuk ettirilerek işverene tebliğ edilen eksik işçilik prim borcuna karşı, işverenin ilgili SGK ünitesine itiraz etme süresi tebliğ tarihinden itibaren ne kadardır?",
    "opts": [
      "7 gün",
      "15 gün",
      "1 ay",
      "60 gün",
      "3 ay"
    ],
    "ans": 2,
    "exp": "5510 sayılı Kanun m.85/4 uyarınca Kurumca tebliğ edilen eksik işçilik prim borcuna karşı işverenler, tebliğ tarihinden itibaren 1 ay içinde ilgili SGK ünitesine itiraz edebilirler; itiraz takibi durdurur.",
    "wrongExps": [
      "7 gün genel icra itiraz süresi olup SGK eksik işçilik prim borcu itiraz süresi değildir.",
      "15 gün idari para cezalarına itiraz süresidir; eksik işçilik prim borcuna itiraz süresi 1 aydır.",
      null,
      "60 gün genel idari yargı dava açma süresidir; SGK ünitesine idari itiraz süresi 1 aydır.",
      "3 ay şeklinde bir eksik işçilik itiraz süresi mevzuatta yer almaz."
    ],
    "tip": "SGK Eksik İşçilik Prim Borcuna İtiraz Süresi = 1 AY (İdari para cezası itirazı 15 gün ile karıştırma!).",
    "lawRef": "5510 sayılı Kanun m.85/4",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_sgk"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch7_itiraz_suresi",
    "groupId": "k15_ch7_itiraz_suresi",
    "pastPattern": true,
    "origin": "1015_b3"
  },
  {
    "id": "a3_63",
    "course_id": "1015",
    "ch": 7,
    "subtopic": "Eksik İşçilik ve Fark Prim Hesaplamaları",
    "diff": "zor",
    "type": "mevzuat",
    "q": "5510 sayılı Kanun m.85 kapsamında SGK denetim ve kontrolle görevli memurlarınca (müfettiş/denetmen) tespit edilen eksik işçilikte 'uzlaşma' müessesesine ilişkin aşağıdaki ifadelerden hangisi doğrudur?",
    "opts": [
      "Eksik işçilik borçlarında hiçbir şekilde uzlaşma talep edilemez.",
      "Borç kesinleşmeden uzlaşma talep edilebilir; uzlaşılan tutar kesinleşir ve dava açılamaz.",
      "Uzlaşma yalnızca SGK ünitesince yapılan %25 eksiltmeli ön değerlendirme borçları için geçerlidir.",
      "Uzlaşma sağlandıktan sonra işveren isterse 30 gün içinde iş mahkemesinde dava açabilir.",
      "Uzlaşma yalnızca idari para cezalarını kapsar, eksik işçilik prim aslını kapsamaz."
    ],
    "ans": 1,
    "exp": "5510 sayılı Kanun m.85/8 uyarınca SGK denetim elemanlarınca tespit edilen eksik işçilik tutarları için, rapor Kuruma gönderilmeden önce (veya tahakkuk kesinleşmeden) işveren uzlaşma talep edebilir. Uzlaşma sağlanırsa uzlaşılan tutar kesinleşir ve artık dava konusu yapılamaz.",
    "wrongExps": [
      "5510 m.85/8 ile eksik işçilikte uzlaşma hakkı açıkça tanınmıştır.",
      null,
      "Uzlaşma ünitece ön değerlendirme için değil, denetim elemanlarınca yapılan inceleme raporları için öngörülmüştür.",
      "Uzlaşma tutanağı kesindir; uzlaşmaya varılan konular hakkında hiçbir yargı merciinde dava açılamaz.",
      "5510 m.85/8 uzlaşması doğrudan raporla tespit edilen eksik işçilik prim tutarını (ve buna bağlı gecikme/ceza yükünü) kapsar."
    ],
    "tip": "Eksik işçilikte uzlaşma: Denetim raporu için geçerlidir; uzlaşılırsa KESİNLEŞİR ve DAVA AÇILAMAZ!",
    "lawRef": "5510 sayılı Kanun m.85/8",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_sgk"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch7_uzlasma",
    "groupId": "k15_ch7_uzlasma",
    "pastPattern": true,
    "origin": "1015_b3"
  },
  {
    "id": "a3_64",
    "course_id": "1015",
    "ch": 7,
    "subtopic": "Eksik İşçilik ve Fark Prim Hesaplamaları",
    "diff": "zor",
    "type": "hesaplama",
    "q": "İki farklı yapı sınıfından oluşan özel bir bina inşaatında; 1.000 m² konut bölümünün birim maliyeti 20.000 TL/m², 500 m² kapalı otopark bölümünün birim maliyeti 12.000 TL/m²'dir. Binanın tamamı için asgari işçilik oranı %10 olup işveren SGK'ya 1.550.000 TL PEK bildirmiştir. SGK ünitesince %25 eksiltmeli ön değerlendirmede eksik işçilik (fark PEK) kaç TL'dir?",
    "opts": [
      "250.000 TL",
      "350.000 TL",
      "400.000 TL",
      "650.000 TL",
      "1.050.000 TL"
    ],
    "ans": 2,
    "exp": "Konut maliyeti = 1.000 × 20.000 = 20.000.000 TL; Otopark maliyeti = 500 × 12.000 = 6.000.000 TL; Toplam inşaat maliyeti = 26.000.000 TL. Ünitece indirimli oran = %10 × 0,75 = %7,5. Gereken PEK = 26.000.000 × %7,5 = 1.950.000 TL. Fark PEK = 1.950.000 − 1.550.000 = 400.000 TL'dir.",
    "wrongExps": [
      "250.000 TL, otopark bölümünün eksik hesaplanmasıyla elde edilen hatalı sonuçtur.",
      "350.000 TL, aritmetik yuvarlama hatasından kaynaklanır.",
      null,
      "650.000 TL, tüm 1.500 m²'nin 20.000 TL/m² ile çarpılması (30M × %7,5 = 2.250.000 − 1.550.000 = 700.000) benzeri hatalı maliyetten doğar.",
      "1.050.000 TL, %25 eksiltme yapılmadan tam %10 uygulanmasıyla (2.600.000 − 1.550.000) elde edilen tuzak cevaptır."
    ],
    "tip": "Farklı yapı sınıflarını ayrı ayrı çarpıp topla: (1.000×20.000) + (500×12.000) = 26M -> × %7,5 = 1,95M -> Fark 400K!",
    "lawRef": "5510 sayılı Kanun m.85, SSİY m.111",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_sgk"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch7_karma_sinif_hesap",
    "groupId": "k15_ch7_karma_sinif_hesap",
    "pastPattern": false,
    "origin": "1015_b3"
  },
  {
    "id": "a3_65",
    "course_id": "1015",
    "ch": 7,
    "subtopic": "Eksik İşçilik ve Fark Prim Hesaplamaları",
    "diff": "orta",
    "type": "oncul",
    "q": "SGK asgari işçilik ve fark prim uygulamasına ilişkin aşağıdaki ifadelerden hangileri doğrudur?\nI. Ünitece ön değerlendirmede hesaplanan fark prim tutarı işverence ödenirse, müfettiş incelemesine gerek kalmadan ilişiksizlik belgesi verilir.\nII. Tahsil edilen eksik işçilik fark primleri sigortalıların emeklilik hizmet günlerine eklenmez.\nIII. Eksik işçilik fark primi üzerinden gecikme cezası ve gecikme zammı hesaplanamaz.",
    "opts": [
      "Yalnız I",
      "I ve II",
      "I ve III",
      "II ve III",
      "I, II ve III"
    ],
    "ans": 1,
    "exp": "Ünitece ön değerlendirmede çıkan fark prim ödendiğinde (veya teminata bağlandığında) ilişiksizlik belgesi verilir (I doğru) ve bu primler sigortalıların hizmet günlerine eklenmez (II doğru). Ancak işin bitim tarihini izleyen aydan itibaren süresinde ödenmeyen fark primlere gecikme cezası ve zammı uygulanır (III yanlış).",
    "wrongExps": [
      "II. öncül de 5510 m.85/3 gereği doğru olduğu için yalnız I eksiktir.",
      null,
      "III. öncül yanlıştır; vadesinde ödenmeyen eksik işçilik prim borçlarına gecikme cezası ve zammı işler.",
      "I. öncül doğru, III. öncül yanlış olduğu için II ve III birleşimi hatalıdır.",
      "III. öncül hatalı olduğundan tüm öncüllerin doğru olması mümkün değildir."
    ],
    "tip": "Ünite fark primi ödenirse müfettişe gitmeden ilişiksizlik alınır; fark prim sigortalı gününe eklenmez!",
    "lawRef": "5510 sayılı Kanun m.85, m.89",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_sgk"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch7_fark_prim_oncul",
    "groupId": "k15_ch7_fark_prim_oncul",
    "pastPattern": true,
    "origin": "1015_b3"
  },
  {
    "id": "a3_66",
    "course_id": "1015",
    "ch": 7,
    "subtopic": "İlişiksizlik Belgesi ve SGK Yükümlülükleri",
    "diff": "kolay",
    "type": "mevzuat",
    "q": "5510 sayılı Kanun m.90 uyarınca SGK tarafından düzenlenen 'İlişiksizlik Belgesi', özel bina inşaatları ve ihale konusu işlerde sırasıyla hangi işlemler için zorunlu bir ön şarttır?",
    "opts": [
      "Özel bina: Yapı kullanma izni (iskân) alınması | İhale işi: Kesin teminatın iadesi",
      "Özel bina: Yapı ruhsatı alınması | İhale işi: İhaleye teklif verilmesi",
      "Özel bina: Arsa tapusunun alınması | İhale işi: İlk hakedişin ödenmesi",
      "Özel bina: Kat irtifakı kurulması | İhale işi: Geçici teminatın iadesi",
      "Özel bina: Emlak vergisi beyanı | İhale işi: Sözleşmenin imzalanması"
    ],
    "ans": 0,
    "exp": "5510 sayılı Kanun m.90 uyarınca özel nitelikteki bina inşaatlarında yapı kullanma izin belgesi (iskân) alınabilmesi, ihale konusu işlerde ise yüklenicinin kesin teminatının iade edilebilmesi için SGK'dan ilişiksizlik (borcu yoktur) belgesi alınması zorunludur.",
    "wrongExps": [
      null,
      "Yapı ruhsatı ve teklif verme inşaatın başlangıç aşamasıdır; ilişiksizlik belgesi işin bitiminde aranır.",
      "Arsa tapusu ve ilk hakediş ödemesi ilişiksizlik belgesine bağlı değildir.",
      "Kat irtifakı inşaat aşamasında kurulabilir ve geçici teminat sözleşme imzalanınca iade edilir; ilişiksizlik kesin teminat içindir.",
      "Emlak vergisi beyanı ve sözleşme imzalanması aşamalarında ilişiksizlik belgesi aranmaz."
    ],
    "tip": "İlişiksizlik Belgesi = Özel Binada İSKÂN (Yapı Kullanma İzni) + İhale İşinde KESİN TEMİNAT İADESİ!",
    "lawRef": "5510 sayılı Kanun m.90",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_sgk"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch7_ilisiksizlik_amac",
    "groupId": "k15_ch7_ilisiksizlik_amac",
    "pastPattern": true,
    "origin": "1015_b3"
  },
  {
    "id": "a3_67",
    "course_id": "1015",
    "ch": 7,
    "subtopic": "İlişiksizlik Belgesi ve SGK Yükümlülükleri",
    "diff": "kolay",
    "type": "sure",
    "q": "5510 sayılı Kanun m.11 uyarınca bir inşaat işyerinde işveren, 'İşyeri Bildirgesi'ni SGK'ya en geç ne zaman vermek zorundadır?",
    "opts": [
      "Sigortalı çalıştırılmaya başlanmadan en az 15 gün önce",
      "Sigortalı çalıştırılmaya başlanılan tarihten sonraki 10 gün içinde",
      "İlk hakedişin tahsil edildiği ayın sonuna kadar",
      "Yapı ruhsatının alındığı günü izleyen 1 ay içinde",
      "En geç sigortalı çalıştırılmaya başlanılan tarihte"
    ],
    "ans": 4,
    "exp": "5510 sayılı Kanun m.11/3 uyarınca işveren, işyeri bildirgesini en geç sigortalı çalıştırmaya başladığı tarihte Kuruma vermekle yükümlüdür.",
    "wrongExps": [
      "15 gün önce bildirim zorunluluğu yoktur; son tarih sigortalı çalıştırmaya başlanılan gündür.",
      "10 gün süresi sigortalı işten ayrılış bildirgesi içindir; işyeri bildirgesinde sonradan 10 gün tanınmaz.",
      "İşyeri bildirgesi hakediş tahsilatına değil, fiilen sigortalı çalıştırılmaya başlandığı tarihe bağlıdır.",
      "1 ay içinde bildirim belediyelerin yapı ruhsatını SGK'ya bildirme süresidir, işverenin işyeri bildirgesi süresi değildir.",
      null
    ],
    "tip": "SGK İşyeri Bildirgesi = En geç sigortalı çalıştırılmaya başlanılan TARİHTE!",
    "lawRef": "5510 sayılı Kanun m.11/3",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_sgk"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch7_isyeri_bildirgesi",
    "groupId": "k15_ch7_isyeri_bildirgesi",
    "pastPattern": true,
    "origin": "1015_b3"
  },
  {
    "id": "a3_68",
    "course_id": "1015",
    "ch": 7,
    "subtopic": "İlişiksizlik Belgesi ve SGK Yükümlülükleri",
    "diff": "orta",
    "type": "istisna",
    "q": "5510 sayılı Kanun m.8/1-a uyarınca, inşaat, balıkçılık ve tarım işyerlerinde işe başlatılacak sigortalılar için 'Sigortalı İşe Giriş Bildirgesi'nin SGK'ya verilmesine ilişkin özel istisna süresi aşağıdakilerden hangisidir?",
    "opts": [
      "Çalışmaya başlanılan tarihten en az 3 gün önce",
      "Çalışmaya başlanılan tarihten en az 1 gün önce",
      "Çalışmaya başlanılan tarihten itibaren 10 gün içinde",
      "En geç çalışmaya başlanılan günün sonuna kadar",
      "Çalışmaya başlanılan ayın son gününe kadar"
    ],
    "ans": 3,
    "exp": "Genel kural sigortalı işe giriş bildirgesinin çalışmaya başlamadan en az 1 gün önce verilmesidir; ancak 5510 sayılı Kanun m.8/1-a inşaat, balıkçılık ve tarım işyerlerine özel istisna getirerek bildirgenin en geç çalışmaya başlanılan gün (gün sonuna kadar) verilebilmesine imkân tanımıştır.",
    "wrongExps": [
      "Mevzuatta işe giriş bildirgesi için 3 gün önce şeklinde bir süre bulunmamaktadır.",
      "En az 1 gün önce kuralı normal işyerleri için geçerlidir; inşaat işyerleri bu kuralın istisnasıdır.",
      "10 gün süresi işe giriş için değil, sigortalı işten ayrılış bildirgesi için geçerlidir.",
      null,
      "Ay sonuna kadar süre ilk defa işyeri bildirgesi verilen işyerlerinde 1 ay içindeki ilk bildirimlere özgü farklı bir istisnadır."
    ],
    "tip": "İnşaat işyeri istisnası (5510 m.8): İşe giriş bildirgesi çalışmaya başlanılan GÜN SONUNA KADAR verilebilir!",
    "lawRef": "5510 sayılı Kanun m.8/1-a",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_sgk"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch7_ise_giris_istisna",
    "groupId": "k15_ch7_ise_giris_istisna",
    "pastPattern": true,
    "origin": "1015_b3"
  },
  {
    "id": "a3_69",
    "course_id": "1015",
    "ch": 7,
    "subtopic": "İlişiksizlik Belgesi ve SGK Yükümlülükleri",
    "diff": "orta",
    "type": "merci",
    "q": "İnşaat işinin tamamlanması ve asgari işçilik borçlarının kapatılması sonrasında, iskân veya kesin teminat iadesi için gerekli olan İlişiksizlik Belgesini düzenlemeye yetkili merci aşağıdakilerden hangisidir?",
    "opts": [
      "İlgili belediye imar müdürlüğü",
      "İlgili vergi dairesi müdürlüğü",
      "Çevre, Şehircilik ve İklim Değişikliği İl Müdürlüğü",
      "İlgili SGK İl Müdürlüğü / Sosyal Güvenlik Merkezi",
      "Kamu İhale Kurumu (KİK)"
    ],
    "ans": 3,
    "exp": "İlişiksizlik belgesi, işyerinin tescilli bulunduğu Sosyal Güvenlik İl Müdürlüğü veya Sosyal Güvenlik Merkezi (SGK) tarafından, işverenin prim ve eksik işçilik borcu bulunmadığının tespiti üzerine düzenlenir.",
    "wrongExps": [
      "Belediye imar müdürlüğü ilişiksizlik belgesini düzenleyen değil, iskân aşamasında talep eden mercidir.",
      "Vergi dairesi vergi borcu yoktur yazısı verir; SGK asgari işçilik ilişiksizlik belgesini düzenlemez.",
      "Çevre, Şehircilik ve İklim Değişikliği Bakanlığı yapı birim maliyetlerini yayımlar, ilişiksizlik belgesi vermez.",
      null,
      "Kamu İhale Kurumu ihale mevzuatını düzenler; kesin teminat iadesi için SGK ilişiksizlik belgesi düzenleme yetkisi yoktur."
    ],
    "tip": "Birim maliyet -> Çevre, Şehircilik ve İklim Değişikliği Bakanlığı | İlişiksizlik Belgesi -> SGK!",
    "lawRef": "5510 sayılı Kanun m.90, SSİY m.110–111",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_sgk"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch7_ilisiksizlik_merci",
    "groupId": "k15_ch7_ilisiksizlik_merci",
    "pastPattern": true,
    "origin": "1015_b3"
  },
  {
    "id": "a3_70",
    "course_id": "1015",
    "ch": 7,
    "subtopic": "İlişiksizlik Belgesi ve SGK Yükümlülükleri",
    "diff": "orta",
    "type": "sure",
    "q": "5510 sayılı Kanun m.9 uyarınca, bir inşaat şantiyesinde çalışırken işten ayrılan sigortalı için 'Sigortalı İşten Ayrılış Bildirgesi' SGK'ya en geç hangi sürede verilmelidir?",
    "opts": [
      "İşten ayrılış tarihini takip eden 10 gün içinde",
      "İşten ayrılış tarihini takip eden 3 gün içinde",
      "İşten ayrıldığı günün sonuna kadar",
      "İşten ayrılış tarihini takip eden 15 gün içinde",
      "İşten ayrılış tarihini takip eden 1 ay içinde"
    ],
    "ans": 0,
    "exp": "5510 sayılı Kanun m.9/2 uyarınca sigortalılığı sona erenler için Sigortalı İşten Ayrılış Bildirgesi, işten ayrılış tarihini takip eden 10 gün içinde SGK'ya bildirilmek zorundadır.",
    "wrongExps": [
      null,
      "3 iş günü süresi iş kazası bildirimi içindir; işten ayrılış bildirgesi 10 gündür.",
      "Aynı gün sonuna kadar süresi inşaatlarda işe giriş bildirgesi için geçerlidir, işten ayrılış için 10 gün tanınmıştır.",
      "15 gün süresi idari para cezalarına itiraz veya ihale sözleşmesinin kuruma bildirilme süresidir.",
      "1 ay süresi eksik işçilik prim borcuna itiraz veya ilk tescilde işe giriş süresiyle ilgilidir."
    ],
    "tip": "SGK 4 kritik süre: İşyeri = Başlama günü | İnşaat işe giriş = Aynı gün | İşten ayrılış = 10 gün | Eksik işçilik itiraz = 1 ay!",
    "lawRef": "5510 sayılı Kanun m.9/2",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_sgk"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch7_isten_ayrilis_sure",
    "groupId": "k15_ch7_isten_ayrilis_sure",
    "pastPattern": true,
    "origin": "1015_b3"
  },
  {
    "id": "a3_71",
    "course_id": "1015",
    "ch": 7,
    "subtopic": "İlişiksizlik Belgesi ve SGK Yükümlülükleri",
    "diff": "zor",
    "type": "vaka",
    "q": "Bir inşaat taahhüt şirketi (asıl işveren), üstlendiği hastane inşaatının sıva ve boya işlerini bir alt işverene (taşerona) vermiştir. 5510 sayılı Kanun m.12 uyarınca alt işverenin SGK dosya tescili ve prim borçlarından sorumluluk durumu nasıl olur?",
    "opts": [
      "Alt işveren SGK'da tamamen bağımsız yeni bir işyeri dosyası açar ve asıl işverenin hiçbir sorumluluğu olmaz.",
      "Alt işveren asıl işverenin dosyasında aracı kodu alır; asıl işveren SGK borçlarından müteselsilen sorumludur.",
      "Alt işverenin çalıştırdığı işçiler doğrudan asıl işverenin bordrosunda gösterilir, aracı kodu açılmaz.",
      "Asıl işveren yalnızca eksik işçilik priminden sorumludur, alt işverenin aylık SGK prim borçlarından sorumlu tutulamaz.",
      "Alt işveren yalnızca kamu ihalelerinde müteselsil sorumluluk doğurur, özel bina inşaatlarında doğurmaz."
    ],
    "ans": 1,
    "exp": "5510 sayılı Kanun m.12/6 uyarınca alt işveren kendi adına ayrı işyeri bildirgesi vermez; asıl işverenin işyeri sicil numarası üzerinden aracı (alt işveren) numarası alarak bildirim yapar. Asıl işveren, alt işverenin Kuruma karşı olan yükümlülüklerinden alt işverenle birlikte (müteselsilen) sorumludur.",
    "wrongExps": [
      "Alt işveren bağımsız işyeri dosyası açmaz ve asıl işverenin müteselsil sorumluluğu kanunen zorunludur.",
      null,
      "Alt işveren kendi çalıştırdığı işçileri kendi aracı kodu üzerinden bildirir, asıl işverenin bordrosuna yazmaz.",
      "Müteselsil sorumluluk alt işverenin aylık prim, gecikme zammı ve idari para cezası dahil tüm SGK yükümlülüklerini kapsar.",
      "5510 m.12/6 müteselsil sorumluluğu hem özel bina inşaatlarında hem de ihale konusu işlerde geçerlidir."
    ],
    "tip": "Alt işveren (taşeron) = Yeni işyeri bildirgesi YOK (aracı kodu alır) + Asıl işveren MÜTESELSİLEN sorumlu!",
    "lawRef": "5510 sayılı Kanun m.12/6",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_sgk"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch7_alt_isveren_sgk",
    "groupId": "k15_ch7_alt_isveren_sgk",
    "pastPattern": true,
    "origin": "1015_b3"
  },
  {
    "id": "a3_72",
    "course_id": "1015",
    "ch": 7,
    "subtopic": "İlişiksizlik Belgesi ve SGK Yükümlülükleri",
    "diff": "orta",
    "type": "karsilastirma",
    "q": "Faaliyetini sürdüren bir perakende ticaret işyeri (normal işyeri) ile bir bina inşaatı şantiyesinde, yeni işe alınacak bir işçi için SGK Sigortalı İşe Giriş Bildirgesinin verilme süreleri karşılaştırıldığında hangisi doğrudur?",
    "opts": [
      "Her iki işyerinde de işe başlamadan en az 1 gün önce verilmesi zorunludur.",
      "Normal işyerinde en az 1 gün önce; inşaat işyerinde çalışmaya başlanılan gün içinde verilir.",
      "Normal işyerinde çalışmaya başlanılan gün içinde; inşaat işyerinde ise 10 gün içinde verilir.",
      "Normal işyerinde işe başlamadan 7 gün önce; inşaat işyerinde ise 1 gün önce verilir.",
      "Her iki işyerinde de çalışmaya başlanılan günün sonuna kadar verilebilir."
    ],
    "ans": 1,
    "exp": "5510 sayılı Kanun m.8/1-a uyarınca normal işyerlerinde sigortalı işe giriş bildirgesi çalışmaya başlamadan en az 1 gün önce verilmek zorundayken, inşaat (balıkçılık ve tarım) işyerlerinde en geç çalışmaya başlanılan gün içinde (gün sonuna kadar) verilebilir.",
    "wrongExps": [
      "İnşaat işyerleri 1 gün önce kuralından kanunen istisna tutulmuştur.",
      null,
      "Normal işyerinde aynı gün değil en az 1 gün önce; inşaat işyerinde ise 10 gün değil aynı gün içinde bildirim yapılır.",
      "Mevzuatta normal işyerleri için 7 gün önce bildirim şartı bulunmamaktadır.",
      "Aynı gün bildirim imkânı genel değil; inşaat, balıkçılık ve tarım işyerlerine tanınmış özel bir istisnadır."
    ],
    "tip": "Normal işyeri = En az 1 GÜN ÖNCE | İnşaat işyeri = Çalışmaya başlanılan GÜN İÇİNDE!",
    "lawRef": "5510 sayılı Kanun m.8/1-a",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_sgk"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch7_ise_giris_karsilastirma",
    "groupId": "k15_ch7_ise_giris_karsilastirma",
    "pastPattern": true,
    "origin": "1015_b3"
  },
  {
    "id": "a3_73",
    "course_id": "1015",
    "ch": 7,
    "subtopic": "İlişiksizlik Belgesi ve SGK Yükümlülükleri",
    "diff": "zor",
    "type": "olumsuz",
    "q": "5510 sayılı Kanun m.90 (prim ve idari para cezası borçlarının hakedişlerden mahsubu, ödenmesi ve ilişiksizlik belgesi aranması) hükümlerine ilişkin aşağıdaki ifadelerden hangisi yanlıştır?",
    "opts": [
      "İhale makamları, yüklenicinin SGK'ya borcu olmadığına dair belgeyi görmeden kesin teminatı iade edemez.",
      "Belediyeler ve ruhsat vermeye yetkili diğer merciler, SGK ilişiksizlik belgesi ibraz edilmeden yapı kullanma izni (iskân) veremez.",
      "Kamu idareleri ihale yoluyla yaptırdıkları işleri üstlenenleri ve adreslerini sözleşme imzalandıktan sonra SGK'ya bildirmekle yükümlüdür.",
      "Yüklenicinin SGK'ya prim borcu varsa, ihale makamı bu borcu yüklenicinin hakedişinden keserek SGK'ya aktarabilir.",
      "İhale konusu işlerde yüklenicinin kesin teminatı, SGK ilişiksizlik belgesi beklenmeden geçici kabul tutanağıyla serbest bırakılabilir."
    ],
    "ans": 4,
    "exp": "5510 sayılı Kanun m.90/2 uyarınca ihale makamları, işverenin Kuruma borcunun bulunmadığını gösterir ilişiksizlik belgesi ibraz edilmedikçe kesin teminatı kesinlikle iade edemezler; geçici kabul tutanağı tek başına kesin teminatın serbest bırakılması için yeterli değildir.",
    "wrongExps": [
      "Doğrudur; 5510 m.90/2 kesin teminat iadesini SGK ilişiksizlik belgesine bağlamıştır.",
      "Doğrudur; 5510 m.90/4 yapı kullanma izni (iskân) için SGK ilişiksizlik belgesini zorunlu kılar.",
      "Doğrudur; 5510 m.90/1 gereği ihale makamları yüklenici bilgilerini 15 gün içinde SGK'ya bildirmek zorundadır.",
      "Doğrudur; 5510 m.90/2 uyarınca işverenin prim borcu hakedişlerden kesilerek Kuruma ödenebilir.",
      null
    ],
    "tip": "Geçici kabul ≠ Kesin teminat iadesi! Kesin teminat için mutlaka SGK İlişiksizlik Belgesi şarttır.",
    "lawRef": "5510 sayılı Kanun m.90",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_sgk"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch7_m90_olumsuz",
    "groupId": "k15_ch7_m90_olumsuz",
    "pastPattern": true,
    "origin": "1015_b3"
  },
  {
    "id": "a3_74",
    "course_id": "1015",
    "ch": 7,
    "subtopic": "İlişiksizlik Belgesi ve SGK Yükümlülükleri",
    "diff": "zor",
    "type": "coklu",
    "q": "5510 sayılı Kanun kapsamındaki bildirim yükümlülüklerine ilişkin aşağıdaki ifadelerden hangileri doğrudur?\nI. Valilikler, belediyeler ve ruhsat vermeye yetkili diğer merciler, verdikleri yapı ruhsatlarını veriliş tarihinden itibaren 1 ay içinde SGK'ya bildirirler.\nII. İhale makamları, ihale yoluyla yaptırdıkları işleri üstlenenleri ve adreslerini 15 gün içinde SGK'ya bildirirler.\nIII. İnşaat işvereni, işyeri bildirgesini en geç sigortalı çalıştırmaya başladığı tarihte SGK'ya vermek zorundadır.",
    "opts": [
      "Yalnız I",
      "I ve II",
      "I ve III",
      "II ve III",
      "I, II ve III"
    ],
    "ans": 4,
    "exp": "Üç ifade de 5510 sayılı Kanun hükümlerine tam olarak uygundur: Yapı ruhsatlarının belediye/idarelerce SGK'ya bildirilme süresi 1 ay (m.11/6), ihale makamlarının yükleniciyi SGK'ya bildirme süresi 15 gün (m.90/1) ve işverenin işyeri bildirgesi verme süresi en geç sigortalı çalıştırmaya başlanılan tarihtir (m.11/3).",
    "wrongExps": [
      "II ve III. öncüller de kanundaki yasal bildirim sürelerine uygun olduğundan yalnız I eksiktir.",
      "III. öncül m.11/3 gereği doğru olduğundan I ve II eksiktir.",
      "II. öncül m.90/1 gereği doğru olduğundan I ve III eksiktir.",
      "I. öncül m.11/6 gereği doğru olduğundan II ve III eksiktir.",
      null
    ],
    "tip": "SGK bildirim üçlüsü: Yapı ruhsatı (belediye) = 1 ay | İhale sözleşmesi (idare) = 15 gün | İşyeri bildirgesi (işveren) = Başlama günü!",
    "lawRef": "5510 sayılı Kanun m.11/3, m.11/6, m.90/1",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_sgk"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch7_bildirim_uclusu",
    "groupId": "k15_ch7_bildirim_uclusu",
    "pastPattern": false,
    "origin": "1015_b3"
  },
  {
    "id": "a3_75",
    "course_id": "1015",
    "ch": 7,
    "subtopic": "İlişiksizlik Belgesi ve SGK Yükümlülükleri",
    "diff": "zor",
    "type": "vaka",
    "q": "İhale konusu bir okul inşaatında asıl işveren (ana yüklenici) kendi bordrosundan 1.400.000 TL PEK, aynı işyeri dosyası üzerinden aracı kodu alan alt işverenler (taşeronlar) ise toplam 800.000 TL PEK bildirmiştir. İş için ünitece hesaplanan bildirilmesi gereken asgari PEK 2.100.000 TL olduğuna göre, SGK asgari işçilik değerlendirmesi nasıl sonuçlanır?",
    "opts": [
      "Alt işverenlerin bildirimleri dikkate alınmaz; asıl işveren adına 700.000 TL eksik işçilik çıkar.",
      "Alt işverenlerin bildirimlerinin yalnızca %50'si eklenir; 300.000 TL eksik işçilik çıkar.",
      "Asıl işverene 100.000 TL fazla prim iadesi yapılır.",
      "Alt işverenlerin bildirimi ancak SGK müfettişi incelemesiyle kabul edilebilir; ünitece ön değerlendirmede 700.000 TL fark çıkar.",
      "Toplam bildirim 2.200.000 TL olduğundan asgari işçilik sağlanır ve eksik işçilik çıkmaz."
    ],
    "ans": 4,
    "exp": "Sosyal Sigorta İşlemleri Yönetmeliği m.110 uyarınca, asıl işverenin işyeri sicil numarası üzerinden aracı kodu alarak bildirim yapan alt işverenlerin (taşeronların) bildirdikleri prime esas kazançlar da o işin toplam bildirilen PEK tutarına dahil edilir. Toplam 1.400.000 + 800.000 = 2.200.000 TL ≥ 2.100.000 TL olduğundan eksik işçilik çıkmaz.",
    "wrongExps": [
      "Alt işverenlerin aynı işyeri dosyası üzerinden bildirdiği PEK tutarları ünitece doğrudan toplama dahil edilir.",
      "Alt işveren bildirimlerinin %50'sinin alınması gibi bir kısıtlama yoktur; %100'ü dahil edilir.",
      "Asgari işçilik tutarını aşan 100.000 TL'lik prim bildirimi işverene iade edilmez.",
      "Aracı kodlu alt işveren bildirimleri aynı dosya altında göründüğü için müfettiş incelemesine gerek olmadan ünitece doğrudan toplanır.",
      null
    ],
    "tip": "Taşeronun (aracı kodlu alt işverenin) bildirdiği PEK'ler, asıl işverenin bildirilen PEK toplamına %100 DAHİL EDİLİR!",
    "lawRef": "5510 sayılı Kanun m.12/6, m.85; SSİY m.110",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_sgk"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch7_taseron_pek_dahil",
    "groupId": "k15_ch7_taseron_pek_dahil",
    "pastPattern": true,
    "origin": "1015_b3"
  }
];
