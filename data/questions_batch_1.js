// SPL 1019 Soru Bankası — Batch 1 (70 Özgün, Derinlemesine Doğrulanmış Soru)
// MKT: 30.06.2026 | Doğrulama Tarihi: 2026-12-10 | Bölümler: 1, 2, 4, 6, 17
const QUESTIONS_BATCH_1 = [
  {
    "id": "b1_1",
    "ch": 1,
    "subtopic": "Yetkilendirme ve Kuruluş Şartları",
    "diff": "kolay",
    "type": "mevzuat",
    "q": "III-62.3 sayılı Tebliğ uyarınca Sermaye Piyasası Kurulu tarafından bir gayrimenkul değerleme kuruluşunun yetkilendirilerek Kurul listesine alınmasının hukuki niteliği hakkında aşağıdakilerden hangisi doğrudur?",
    "opts": [
      "Kuruluşun düzenlediği tüm değerleme raporlarının doğruluğunu Kurulun garanti ettiği anlamına gelir.",
      "Kurulun bu kuruluşun işlemlerini tekeffül ettiği ve kefil olduğu anlamına gelmez.",
      "Kuruluşun sermaye piyasası dışındaki tüm şikâyetlerinin yalnızca Kurulca incelenmesini zorunlu kılar.",
      "Kuruluşa Türkiye Değerleme Uzmanları Birliğine üye olmaksızın faaliyet gösterme imkânı tanır.",
      "Kuruluşun esas sözleşme değişikliklerini Kurulun uygun görüşüne sunma yükümlülüğünü ortadan kaldırır."
    ],
    "ans": 1,
    "exp": "III-62.3 sayılı Tebliğ m.6 uyarınca gayrimenkul değerleme kuruluşlarının Kurul tarafından yetkilendirilmesi, bu kuruluşların işlemlerinin Kurulca tekeffülü (garanti altına alınması) anlamına gelmez.",
    "wrongExps": [
      "Kurul yetkilendirmesi, raporların doğruluğuna ilişkin resmî bir garanti teşkil etmez.",
      null,
      "Sermaye piyasası mevzuatı dışındaki değerleme raporlarına ilişkin şikâyetler münhasıran TDUB'a yapılır.",
      "Yetkilendirilen tüm değerleme kuruluşları 3 ay içinde TDUB'a üye olmak zorundadır.",
      "Yetkilendirme sonrasında da tüm esas sözleşme değişiklikleri SPK'nın uygun görüşüne tabidir."
    ],
    "tip": "SPK yetkilendirmesi asla devlet veya Kurul kefaleti (tekeffülü) anlamına gelmez; bu ifade ilanlarda da kullanılamaz.",
    "lawRef": "III-62.3 sayılı Tebliğ m.6",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "III-62.3 sayılı SPK Tebliği"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch1_tekefful",
    "groupId": "k_ch1_tekefful",
    "pastPattern": true,
    "origin": "batch_1"
  },
  {
    "id": "b1_2",
    "ch": 1,
    "subtopic": "Yetkilendirme ve Kuruluş Şartları",
    "diff": "orta",
    "type": "oran",
    "q": "III-62.3 sayılı Tebliğ uyarınca yetkilendirilmek üzere başvuran bir gayrimenkul değerleme şirketinin asgari ödenmiş sermaye şartına ilişkin aşağıdaki ifadelerden hangisi doğrudur?",
    "opts": [
      "Asgari 1.000.000 TL olup tamamının nakit karşılığı ödenmiş olması ve her yıl yeniden değerleme oranında güncellenmesi gerekir.",
      "Asgari 500.000 TL olup yarısının nakit, yarısının ayni sermaye olarak şirket kuruluşunda taahhüt edilmesi yeterlidir.",
      "Asgari 1.000.000 TL olup sermayenin en az %25'inin nakden ödenmesi, kalanının 24 ayda tamamlanması mümkündür.",
      "Asgari 2.000.000 TL olup yalnızca kuruluş aşamasında aranır, sonraki yıllarda yeniden değerlemeye tabi tutulmaz.",
      "Asgari 1.000.000 TL olup tamamının taşınmaz niteliğinde ayni sermaye ile karşılanması kabul edilmektedir."
    ],
    "ans": 0,
    "exp": "III-62.3 sayılı Tebliğ m.4 uyarınca değerleme kuruluşlarının ödenmiş sermayesinin asgari 1.000.000 TL olması, tamamının nakit karşılığı çıkarılmış bulunması ve tutarın her yıl yeniden değerleme oranında (YDO) güncellenmesi şarttır.",
    "wrongExps": [
      null,
      "Asgari sermaye 500.000 TL değil 1.000.000 TL'dir ve ayni sermaye ile karşılanamaz.",
      "Asgari sermayenin tamamı başvuru anında nakden ödenmiş olmalıdır; 24 aylık taksit istisnası yoktur.",
      "Tebliğdeki başlangıç tutarı 1.000.000 TL'dir ve her yıl YDO ile güncellenmesi esastır.",
      "Asgari ödenmiş sermayenin ayni olarak taşınmazla karşılanması Tebliğe aykırıdır."
    ],
    "tip": "Asgari sermaye: 1.000.000 TL + tamamı NAKİT ödenmiş + her yıl YDO ile güncellenir.",
    "lawRef": "III-62.3 sayılı Tebliğ m.4",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "III-62.3 sayılı SPK Tebliği"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch1_sermaye",
    "groupId": "k_ch1_sermaye",
    "pastPattern": true,
    "origin": "batch_1"
  },
  {
    "id": "b1_3",
    "ch": 1,
    "subtopic": "Ortaklık ve Kadro Yapısı",
    "diff": "zor",
    "type": "vaka",
    "q": "Kamu sermayeli bir mevduat bankası, paylarının %60'ına sahip olacağı yeni bir gayrimenkul değerleme anonim şirketi kurmak için SPK'ya başvurmuştur. III-62.3 sayılı Tebliğ uyarınca bu şirkette sorumlu değerleme uzmanlarına (SDU) ilişkin ortaklık ve atama şartı nasıl uygulanır?",
    "opts": [
      "Bankanın ortaklık oranına bakılmaksızın payların en az %51'i yine iki sorumlu değerleme uzmanına devredilmelidir.",
      "Bankanın %60 payı bulunduğu için sorumlu değerleme uzmanı bulundurma yükümlülüğü tamamen ortadan kalkar.",
      "Sorumlu değerleme uzmanlarının pay sahipliği şartı aranmaz; ancak yönetim kurulu kararıyla en az iki SDU atanır.",
      "En az bir sorumlu değerleme uzmanının sermayede %10 pay sahibi olması şartıyla kalan paylar bankaya ait olabilir.",
      "Sorumlu değerleme uzmanları pay sahibi olmak zorunda değildir; fakat atamaların doğrudan SPK tarafından yapılması gerekir."
    ],
    "ans": 2,
    "exp": "III-62.3 sayılı Tebliğ m.4 uyarınca genel kural pay ve oy haklarının en az %51'inin en az iki SDU'ya ait olmasıdır. Ancak sermayesinin en az %51'i bankalara veya kamu kuruluşlarına ait olan değerleme kuruluşlarında SDU pay sahipliği şartı aranmaz; bu hâlde yönetim kurulu kararıyla en az iki SDU atanır.",
    "wrongExps": [
      "Banka veya kamu kuruluşunun %51 ve üzeri ortaklığında SDU pay şartı istisnası devreye girer.",
      "SDU pay şartı kalksa bile şirkette en az iki SDU'nun yönetim kurulu kararıyla atanması zorunludur.",
      null,
      "Banka/kamu istisnası uygulandığında SDU'lar için %10 veya başka bir oranda pay sahipliği aranmaz.",
      "SDU atamasını SPK değil, değerleme kuruluşunun kendi yönetim kurulu yapar."
    ],
    "tip": "Banka veya kamu %51+ ortaksa: SDU pay şartı YOK, ama YK kararıyla en az 2 SDU ataması ŞART.",
    "lawRef": "III-62.3 sayılı Tebliğ m.4",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "III-62.3 sayılı SPK Tebliği"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch1_sdu_istisna",
    "groupId": "k_ch1_sdu_istisna",
    "pastPattern": true,
    "origin": "batch_1"
  },
  {
    "id": "b1_4",
    "ch": 1,
    "subtopic": "Ortaklık ve Kadro Yapısı",
    "diff": "zor",
    "type": "hesaplama",
    "q": "Sermayesinin tamamı gerçek kişilere ait olan Alfa Gayrimenkul Değerleme A.Ş. bünyesinde 3'ü sorumlu değerleme uzmanı olmak üzere toplam 20 tam zamanlı gayrimenkul değerleme uzmanı çalışmaktadır. III-62.3 sayılı Tebliğ uyarınca şirketin istihdam etmesi gereken asgari GDU Yardımcısı sayısı ve SDU'ların sahip olması gereken asgari toplam pay oranı aşağıdakilerden hangisidir?",
    "opts": [
      "En az 1 GDU Yardımcısı — toplam payların en az %51'i",
      "En az 2 GDU Yardımcısı — toplam payların en az %40'ı",
      "En az 3 GDU Yardımcısı — toplam payların en az %51'i",
      "En az 2 GDU Yardımcısı — toplam payların en az %51'i",
      "En az 4 GDU Yardımcısı — toplam payların en az %60'ı"
    ],
    "ans": 3,
    "exp": "III-62.3 sayılı Tebliğ m.4 ve m.8 uyarınca kuruluşta istihdam edilen tam zamanlı GDU sayısının en az %10'u kadar GDU Yardımcısı çalıştırılması zorunludur (20 × %10 = 2). Gerçek kişilere ait kuruluşta pay ve oy haklarının en az %51'inin en az 2 SDU'ya ait olması gerekir.",
    "wrongExps": [
      "20 tam zamanlı GDU'nun %10'u 1 değil 2 GDU Yardımcısı eder.",
      "SDU'ların sahip olması gereken toplam pay ve oy hakkı oranı %40 değil, en az %51'dir.",
      "Asgari GDU Yardımcısı oranı %15 değil %10'dur; 20 uzman için 2 yardımcı yeterlidir.",
      null,
      "Hem %20 yardımcı oranı hem %60 SDU pay oranı Tebliğdeki asgari sınırların üzerindedir."
    ],
    "tip": "Asgari kadro: en az 10 tam zamanlı GDU (en az 2'si SDU) + GDU kadrosunun en az %10'u GDU Yardımcısı.",
    "lawRef": "III-62.3 sayılı Tebliğ m.4, m.8",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "III-62.3 sayılı SPK Tebliği"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch1_kadro",
    "groupId": "k_ch1_kadro",
    "pastPattern": true,
    "origin": "batch_1"
  },
  {
    "id": "b1_5",
    "ch": 1,
    "subtopic": "Ortaklık ve Kadro Yapısı",
    "diff": "orta",
    "type": "karsilastirma",
    "q": "III-62.3 sayılı Tebliğ uyarınca Konut Değerleme Uzmanı (KDU), Gayrimenkul Değerleme Uzmanı (GDU) ve Sorumlu Değerleme Uzmanı (SDU) için aranan asgari gayrimenkul değerleme tecrübe süreleri sırasıyla aşağıdakilerden hangisidir?",
    "opts": [
      "1 yıl — 2 yıl — 3 yıl",
      "1 yıl — 3 yıl — 4 yıl",
      "2 yıl — 3 yıl — 5 yıl",
      "6 ay — 2 yıl — 5 yıl",
      "1 yıl — 3 yıl — 5 yıl"
    ],
    "ans": 4,
    "exp": "III-62.3 sayılı Tebliğ m.3, m.8 ve m.9 uyarınca KDU için en az 1 yıl, GDU için en az 3 yıl, SDU için ise en az 5 yıl gayrimenkul değerleme tecrübesi aranmaktadır.",
    "wrongExps": [
      "GDU için 2 yıl, SDU için 3 yıl yetersizdir; sırasıyla 3 yıl ve 5 yıl şarttır.",
      "SDU için aranan tecrübe süresi 4 yıl değil, 5 yıldır.",
      "KDU için 2 yıl değil, 1 yıllık tecrübe yeterlidir.",
      "KDU için 6 ay, GDU için 2 yıl Tebliğdeki asgari sürenin altındadır.",
      null
    ],
    "tip": "Tecrübe merdiveni: KDU = 1 yıl, GDU = 3 yıl, SDU = 5 yıl (+ %10 pay, banka/kamu istisnası hariç).",
    "lawRef": "III-62.3 sayılı Tebliğ m.3, m.8, m.9",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "III-62.3 sayılı SPK Tebliği"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch1_tecrube",
    "groupId": "k_ch1_tecrube",
    "pastPattern": true,
    "origin": "batch_1"
  },
  {
    "id": "b1_6",
    "ch": 1,
    "subtopic": "Bağımsızlık ve Yasaklar",
    "diff": "orta",
    "type": "oncul",
    "q": "Bir gayrimenkul değerleme kuruluşunda tam zamanlı çalışan GDU Ayşe Hanım:\nI. Asliye hukuk mahkemesinde görülen kamulaştırma davasında bilirkişilik yapmıştır.\nII. Bir vakıf üniversitesinde yarı zamanlı öğretim görevlisi olarak değerleme dersi vermiştir.\nIII. Hafta sonları bir emlak ofisinde konut kiralama aracılığı yapmıştır.\nIII-62.3 sayılı Tebliğ uyarınca Ayşe Hanım'ın yaptığı faaliyetlerden hangileri tam zamanlı çalışma esasına aykırı değildir?",
    "opts": [
      "Yalnız I",
      "I ve II",
      "I ve III",
      "II ve III",
      "I, II ve III"
    ],
    "ans": 1,
    "exp": "III-62.3 sayılı Tebliğ m.12 uyarınca tam zamanlı çalışan değerleme uzmanlarının mahkemelerde bilirkişilik yapması ve üniversite/eğitim kurumlarında eğitmenlik yapması tam zamanlılığa aykırı değildir. Emlak komisyonculuğu (aracılık) ise kesin olarak yasaktır.",
    "wrongExps": [
      "Üniversitede ders vermek (eğitmenlik) de tam zamanlılık istisnası kapsamındadır.",
      null,
      "Emlak komisyonculuğu Tebliğ m.14 kapsamında kesin yasak olduğundan III. öncül hukuka aykırıdır.",
      "Emlak aracılığı kesin yasak olup tam zamanlılık istisnaları arasında yer almaz.",
      "III. öncüldeki emlak aracılığı faaliyeti kesin olarak yasaklanmıştır."
    ],
    "tip": "Tam zamanlılık istisnaları: Mahkeme bilirkişiliği + Eğitmenlik serbest; emlak komisyonculuğu KESİN YASAK.",
    "lawRef": "III-62.3 sayılı Tebliğ m.12, m.14",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "III-62.3 sayılı SPK Tebliği"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch1_tamzamanli",
    "groupId": "k_ch1_tamzamanli",
    "pastPattern": true,
    "origin": "batch_1"
  },
  {
    "id": "b1_7",
    "ch": 1,
    "subtopic": "Ortaklık ve Kadro Yapısı",
    "diff": "orta",
    "type": "sure",
    "q": "III-62.3 sayılı Tebliğ uyarınca bir gayrimenkul değerleme kuruluşunun yeni şube açması hâlinde şube müdürü atama zorunluluğu ve şube açılışının SPK'ya bildirim süresi aşağıdakilerden hangisinde doğru verilmiştir?",
    "opts": [
      "Şube müdürü olarak tam zamanlı bir GDU/SDU atanması zorunlu değildir — 10 iş günü",
      "Şube müdürü olarak yalnızca SDU atanabilir — 15 iş günü",
      "Şube müdürü olarak en az bir tam zamanlı GDU veya SDU atanır — 6 iş günü",
      "Şube müdürü olarak KDU atanması yeterlidir — 3 iş günü",
      "Şube açılışı için önceden SPK'dan yazılı izin alınır — bildirim süresi yoktur"
    ],
    "ans": 2,
    "exp": "III-62.3 sayılı Tebliğ m.11 ve m.26 uyarınca şube açılabilmesi için şube müdürü olarak tam zamanlı en az bir GDU veya SDU atanması zorunludur ve şube açılışı 6 iş günü içinde Kurula bildirilir.",
    "wrongExps": [
      "Şubede tam zamanlı bir uzman şube müdürü atanması zorunludur ve bildirim süresi 10 değil 6 iş günüdür.",
      "Şube müdürlüğü için yalnızca SDU şartı yoktur, GDU da atanabilir; bildirim 15 değil 6 iş günüdür.",
      null,
      "KDU şube müdürü olarak atanamaz ve bildirim süresi 3 iş günü değildir.",
      "Şube açılışı ön izne değil, açılıştan itibaren 6 iş günü içinde Kurula bildirime tabidir."
    ],
    "tip": "III-62.3'te rutin bildirimlerin neredeyse tamamı (şube, adres, diğer pay devri) 6 İŞ GÜNÜ içinde SPK'ya yapılır.",
    "lawRef": "III-62.3 sayılı Tebliğ m.11, m.26",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "III-62.3 sayılı SPK Tebliği"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch1_sube",
    "groupId": "k_ch1_sube",
    "pastPattern": true,
    "origin": "batch_1"
  },
  {
    "id": "b1_8",
    "ch": 1,
    "subtopic": "Ortaklık ve Kadro Yapısı",
    "diff": "zor",
    "type": "vaka",
    "q": "Beta Gayrimenkul Değerleme A.Ş.'de %30 pay sahibi olan SDU Kemal Bey, hisselerinin tamamını başka bir SDU olan Zeynep Hanım'a devretmiş; taraflar devir sonrasında SPK'ya 6 iş günü içinde bildirimde bulunmuştur. III-62.3 sayılı Tebliğ uyarınca bu pay devrinin hukuki sonucu nedir?",
    "opts": [
      "Devralan kişi de SDU olduğu ve 6 iş günü içinde bildirim yapıldığı için pay devri geçerlidir.",
      "Sorumlu değerleme uzmanlarına ait payların devrinde SPK'nın önceden uygun görüşü alınmadığından devir hükümsüzdür.",
      "Devir geçerli olmakla birlikte şirkete yalnızca idari para cezası uygulanır, pay defterine kayıt yapılabilir.",
      "Devir yalnızca %51 sınırı ihlal edilirse geçersiz olur; %30 pay devrinde Kurul uygun görüşü aranmaz.",
      "Pay devri geçici olarak askıya alınır ve TDUB Yönetim Kurulunun onayıyla geçerlilik kazanır."
    ],
    "ans": 1,
    "exp": "III-62.3 sayılı Tebliğ m.10 uyarınca sorumlu değerleme uzmanlarına ait payların her türlü devri SPK'nın önceden uygun görüşüne tabidir. Uygun görüş alınmaksızın yapılan SDU pay devirleri hükümsüzdür ve pay defterine kaydedilemez.",
    "wrongExps": [
      "Devralanın SDU olması ön uygun görüş zorunluluğunu kaldırmaz; 6 iş günü bildirimi yalnızca SDU dışındaki pay devirleri içindir.",
      null,
      "Yaptırım yalnızca para cezası değildir; uygun görüşsüz SDU pay devri doğrudan hükümsüzdür.",
      "SDU pay devirlerinde oran şartı olmaksızın her türlü devir SPK uygun görüşüne tabidir.",
      "Pay devirlerine uygun görüş verme yetkisi TDUB'a değil, münhasıran SPK'ya aittir."
    ],
    "tip": "SDU pay devri + Tüm esas sözleşme değişiklikleri = ÖNCEDEN SPK uygun görüşü (yoksa SDU devri HÜKÜMSÜZ).",
    "lawRef": "III-62.3 sayılı Tebliğ m.10",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "III-62.3 sayılı SPK Tebliği"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch1_paydevri",
    "groupId": "k_ch1_paydevri",
    "pastPattern": true,
    "origin": "batch_1"
  },
  {
    "id": "b1_9",
    "ch": 1,
    "subtopic": "Yetkilendirme ve Kuruluş Şartları",
    "diff": "orta",
    "type": "merci",
    "q": "III-62.3 sayılı Tebliğ uyarınca yetkilendirilmiş bir gayrimenkul değerleme kuruluşunun esas sözleşmesinde yapacağı her türlü değişiklik için ticaret siciline tescilden önce hangi merciden uygun görüş alması zorunludur?",
    "opts": [
      "Sermaye Piyasası Kurulu",
      "Türkiye Değerleme Uzmanları Birliği",
      "Çevre, Şehircilik ve İklim Değişikliği Bakanlığı",
      "Ticaret Bakanlığı İç Ticaret Genel Müdürlüğü",
      "Tapu ve Kadastro Genel Müdürlüğü"
    ],
    "ans": 0,
    "exp": "III-62.3 sayılı Tebliğ m.10 uyarınca gayrimenkul değerleme kuruluşlarının yapacakları tüm esas sözleşme değişiklikleri için SPK'nın uygun görüşünün alınması zorunludur.",
    "wrongExps": [
      null,
      "TDUB meslek birliğidir; değerleme şirketlerinin esas sözleşme değişikliklerine uygun görüş verme yetkisi yoktur.",
      "Çevre, Şehircilik ve İklim Değişikliği Bakanlığının değerleme kuruluşu esas sözleşmesi üzerinde onay yetkisi bulunmaz.",
      "Anonim şirketlerde genel TTK prosedüründen önce sektörel uygun görüş mercii SPK'dır.",
      "TKGM tapu ve kadastro işlemlerinden sorumludur; şirket esas sözleşmesi onay mercii değildir."
    ],
    "tip": "Esas sözleşme değişikliği = Her türlü değişiklikte SPK uygun görüşü şarttır.",
    "lawRef": "III-62.3 sayılı Tebliğ m.10",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "III-62.3 sayılı SPK Tebliği"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch1_esassoz",
    "groupId": "k_ch1_esassoz",
    "pastPattern": true,
    "origin": "batch_1"
  },
  {
    "id": "b1_10",
    "ch": 1,
    "subtopic": "Bağımsızlık ve Yasaklar",
    "diff": "zor",
    "type": "oran",
    "q": "III-62.3 sayılı Tebliğ uyarınca bir gayrimenkul değerleme kuruluşunun dışarıdan hizmet almasına (dışarıdan değerleme uzmanı kullanmasına) ilişkin aşağıdaki kurallardan hangisi doğrudur?",
    "opts": [
      "Sermaye piyasası mevzuatı kapsamındaki değerlemelerde toplam hasılatın %25'ine kadar dışarıdan hizmet alınabilir.",
      "SP mevzuatı kapsamındaki işlerde yasaktır; kapsam dışı işlerde ise bu hasılat toplam hasılatın %25'ini aşamaz.",
      "Hem sermaye piyasası içi hem kapsam dışı tüm değerlemelerde dışarıdan hizmet alımı kesin olarak yasaktır.",
      "Kapsam dışı değerleme işlerinde dışarıdan hizmet alımı için herhangi bir hasılat sınırı öngörülmemiştir.",
      "Sermaye piyasası mevzuatı kapsamındaki değerlemelerde dışarıdan hizmet alımı yalnızca TDUB onayıyla %10 oranında mümkündür."
    ],
    "ans": 1,
    "exp": "III-62.3 sayılı Tebliğ m.11 uyarınca sermaye piyasası mevzuatı kapsamındaki değerleme işlerinde dışarıdan hizmet alınamaz. Kapsam dışı işlerde ise dışarıdan hizmet alınarak elde edilen hasılat, kuruluşun toplam hasılatının %25'ini geçemez.",
    "wrongExps": [
      "Sermaye piyasası kapsamındaki değerlemelerde dışarıdan hizmet alımı hiçbir oranda yapılamaz.",
      null,
      "Kapsam dışı işlerde %25 hasılat sınırına uymak kaydıyla dışarıdan hizmet alınabilir.",
      "Kapsam dışı işlerde dışarıdan hizmet hasılatı toplam hasılatın %25'i ile sınırlandırılmıştır.",
      "SP mevzuatı kapsamındaki işlerde TDUB onayıyla dahi dışarıdan hizmet alımı istisnası yoktur."
    ],
    "tip": "Dışarıdan hizmet: SP kapsamı = %0 (YASAK), Kapsam dışı = toplam hasılatın en fazla %25'i.",
    "lawRef": "III-62.3 sayılı Tebliğ m.11",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "III-62.3 sayılı SPK Tebliği"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch1_disaridan",
    "groupId": "k_ch1_disaridan",
    "pastPattern": true,
    "origin": "batch_1"
  },
  {
    "id": "b1_11",
    "ch": 1,
    "subtopic": "Bağımsızlık ve Yasaklar",
    "diff": "orta",
    "type": "olumsuz",
    "q": "III-62.3 sayılı Tebliğ kapsamında gayrimenkul değerleme kuruluşlarının ilan ve reklamlarına ilişkin aşağıdaki ifadelerden hangisi yanlıştır?",
    "opts": [
      "İlan ve reklamlarda diğer değerleme kuruluşlarını küçük düşürücü ifadelere yer verilemez.",
      "Kurul tarafından yetkilendirilmiş olmanın resmî bir garanti teşkil ettiği izlenimi yaratılamaz.",
      "Değerleme hizmeti dışında emlak aracılığı sunduğu izlenimini doğuran duyurular yapılamaz.",
      "Müşteri portföyü, referans listesi ve takdir edilen değerlerin büyüklüğü abartılarak kesin kazanç vaadi verilebilir.",
      "İlan ve açıklamalarda gerçeğe aykırı, yanıltıcı ve meslek onuruyla bağdaşmayan beyanlar kullanılamaz."
    ],
    "ans": 3,
    "exp": "III-62.3 sayılı Tebliğ uyarınca ilan ve reklamlarda abartılı, yanıltıcı, kesin sonuç veya kazanç vaadi içeren ifadeler kullanılması yasaktır; objektif ve gerçeğe uygun bilgilendirme esastır.",
    "wrongExps": [
      "Rakipleri küçük düşürücü ve haksız rekabet oluşturan ifadeler yasaktır.",
      "SPK yetkilendirmesi resmî kefalet veya garanti gibi sunulamaz.",
      "Değerleme kuruluşları emlak komisyonculuğu yapamayacağı için bu yönde ilan da veremez.",
      null,
      "Meslek onuruyla bağdaşmayan ve gerçeğe aykırı beyanlar ilan yasakları kapsamındadır."
    ],
    "tip": "İlan/reklamda abartı, yanıltıcılık, rakip karalama ve 'SPK garantili' algısı kesin yasaktır.",
    "lawRef": "III-62.3 sayılı Tebliğ m.15",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "III-62.3 sayılı SPK Tebliği"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch1_ilan",
    "groupId": "k_ch1_ilan",
    "pastPattern": false,
    "origin": "batch_1"
  },
  {
    "id": "b1_12",
    "ch": 1,
    "subtopic": "Raporlama, Sır Saklama ve Denetim",
    "diff": "orta",
    "type": "vaka",
    "q": "Gama Değerleme A.Ş.'de 4 yıl çalıştıktan sonra görevinden ayrılan GDU Burak Bey, eski müşterisi olan bir GYO'nun henüz kamuya açıklanmamış portföy değerleme verilerini bir yatırım fonu yöneticisiyle paylaşmıştır. III-62.3 sayılı Tebliğ uyarınca Burak Bey'in bu eylemi nasıl değerlendirilir?",
    "opts": [
      "Sır saklama yükümlülüğü görevden ayrıldıktan sonra da devam ettiğinden mevzuata açıkça aykırıdır.",
      "Kuruluştan ayrıldığı için sır saklama yükümlülüğü sona ermiştir; ihlal oluşmaz.",
      "Bilgi yalnızca başka bir sermaye piyasası kurumuna verildiği için sır saklama istisnasına girer.",
      "Görevden ayrılmanın üzerinden 1 yıl geçmeden paylaşım yasak, 1 yıl sonrasında ise serbesttir.",
      "GYO'nun yazılı onayı olmasa bile yatırım fonunun talebi sır saklama yükümlülüğünü kaldırır."
    ],
    "ans": 0,
    "exp": "III-62.3 sayılı Tebliğ uyarınca değerleme kuruluşu çalışanları ve yöneticilerinin sır saklama yükümlülüğü görevlerinden ayrıldıktan sonra da süresiz olarak devam eder. Müşterinin açık onayı veya kanuni istisna bulunmadan üçüncü kişilere bilgi verilemez.",
    "wrongExps": [
      null,
      "Sır saklama yükümlülüğü iş akdinin sona ermesiyle ortadan kalkmaz.",
      "Yatırım fonları yetkili kamu otoritesi veya meslek birliği değildir; istisna kapsamına girmez.",
      "Sır saklama yükümlülüğü 1 yıl gibi bir süreyle sınırlı değildir, görev sonrası da sürer.",
      "Üçüncü kişilerin bilgi talebi müşterinin açık onayının yerini tutmaz."
    ],
    "tip": "Sır saklama yükümlülüğü görevden ayrıldıktan sonra da SÜRESİZ devam eder.",
    "lawRef": "III-62.3 sayılı Tebliğ m.16",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "III-62.3 sayılı SPK Tebliği"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch1_sirsaklama",
    "groupId": "k_ch1_sirsaklama",
    "pastPattern": true,
    "origin": "batch_1"
  },
  {
    "id": "b1_13",
    "ch": 1,
    "subtopic": "Bağımsızlık ve Yasaklar",
    "diff": "zor",
    "type": "vaka",
    "q": "Delta Değerleme A.Ş.'nin son 5 takvim yılındaki toplam değerleme hasılatının %44'ü yalnızca X Holding ve onun bağlı ortaklıklarına verilen hizmetlerden elde edilmiştir. III-62.3 sayılı Tebliğ uyarınca bu durumun hukuki sonucu nedir?",
    "opts": [
      "Bağımsızlık yalnızca tek bir yıl içinde %50 eşiği aşılırsa zedelenir; 5 yıllık %44 oranı sorun oluşturmaz.",
      "Son 5 takvim yılında toplam hasılatın %40'ından fazlası tek gruptan elde edildiğinden bağımsızlık kalkar.",
      "X Holding ile yapılan sözleşmelerin SPK'ya 6 iş günü içinde bildirilmesi hâlinde değerleme hizmetine devam edilebilir.",
      "Hasılat yoğunlaşması yalnızca sorumlu değerleme uzmanının kişisel bağımsızlığını etkiler, kuruluş hizmet vermeyi sürdürür.",
      "Bağımsızlığı ortadan kaldıran hâl yalnızca son 3 yılda %30 eşiğinin aşılması durumunda doğar."
    ],
    "ans": 1,
    "exp": "III-62.3 sayılı Tebliğ m.17 uyarınca son 5 takvim yılında toplam değerleme hasılatının %40'ından fazlasının tek bir gerçek veya tüzel kişiden ya da bunların bağlı ortaklıklarından elde edilmesi, değerleme kuruluşunun bağımsızlığını ortadan kaldıran hâllerden biridir.",
    "wrongExps": [
      "Eşik tek yılda %50 değil, son 5 takvim yılında toplam hasılatın %40'ından fazlasıdır.",
      null,
      "6 iş günü bildirimle bağımsızlık ihlali giderilemez.",
      "Hasılat bağımlılığı doğrudan değerleme kuruluşunun kurumsal bağımsızlığını ortadan kaldırır.",
      "Tebliğdeki ölçüt son 3 yılda %30 değil, son 5 takvim yılında %40'tır."
    ],
    "tip": "Hasılat bağımlılığı sınırı: Son 5 takvim yılında toplam hasılatın >%40'ı tek kişi/gruptan gelirse bağımsızlık kalkar.",
    "lawRef": "III-62.3 sayılı Tebliğ m.17",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "III-62.3 sayılı SPK Tebliği"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch1_hasilat40",
    "groupId": "k_ch1_hasilat40",
    "pastPattern": true,
    "origin": "batch_1"
  },
  {
    "id": "b1_14",
    "ch": 1,
    "subtopic": "Bağımsızlık ve Yasaklar",
    "diff": "zor",
    "type": "oncul",
    "q": "III-62.3 sayılı Tebliğ m.17 uyarınca aşağıdakilerden hangileri değerleme kuruluşunun veya uzmanının bağımsızlığını ortadan kaldıran hâller arasında yer alır?\nI. Değerleme uzmanının eşinin kardeşinin (2. derece sıhri hısım) müşteri şirkette yönetim kurulu üyesi olması\nII. Müşterinin, geçmiş yıllara ait değerleme ücretini geçerli bir neden olmaksızın ödememiş olması\nIII. Değerleme uzmanının 18 ay önce müşteri şirketin mali işler müdürlüğünden ayrılmış olması\nIV. Değerleme uzmanının 4. derece kan hısmının (kuzeninin) müşteri şirkette küçük bir paya sahip olması",
    "opts": [
      "I ve II",
      "I, II ve III",
      "II ve III",
      "I, III ve IV",
      "I, II, III ve IV"
    ],
    "ans": 1,
    "exp": "Tebliğ m.17 uyarınca eş ve 3. dereceye kadar (3. derece dahil) kan ve sıhri hısımlar, geçmiş yıl ücretinin geçerli nedensiz ödenmemesi ve son 2 yıl içinde müşteride yöneticilik/ortaklık/ticari ilişki bağımsızlığı ortadan kaldırır. 4. derece kan hısmı (kuzen) 3. derece sınırının dışında kalır.",
    "wrongExps": [
      "18 ay (son 2 yıl içinde) önce müşteride yöneticilik yapmış olmak da (III) bağımsızlığı kaldırır.",
      null,
      "Eşin kardeşi 2. derece sıhri hısımdır ve 3. derece sınırının içinde olduğundan I. öncül de bağımsızlığı kaldırır.",
      "4. derece kan hısmı (IV) 3. derece kapsamına girmez; II. öncül ise bağımsızlığı kaldıran açık bir hâldir.",
      "IV. öncüldeki 4. derece hısım Tebliğ m.17'deki '3. derece dahil' sınırının dışındadır."
    ],
    "tip": "Bağımsızlık hısımlık sınırı: Eş + 3. derece DAHİL kan/sıhri hısımlar (kuzen = 4. derece, kapsam dışı!).",
    "lawRef": "III-62.3 sayılı Tebliğ m.17",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "III-62.3 sayılı SPK Tebliği"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch1_bagimsizlik",
    "groupId": "k_ch1_bagimsizlik",
    "pastPattern": true,
    "origin": "batch_1"
  },
  {
    "id": "b1_15",
    "ch": 1,
    "subtopic": "Bağımsızlık ve Yasaklar",
    "diff": "zor",
    "type": "vaka",
    "q": "Bir gayrimenkul değerleme kuruluşu, bir AVM'nin değerlemesi için müşteriyle 'Takdir edilecek piyasa değeri 500 milyon TL'nin üzerinde çıkarsa asgari tarifeye ek olarak %0,2 başarı primi ödenecektir' şeklinde sözleşme imzalamıştır. III-62.3 sayılı Tebliğ uyarınca bu sözleşme hükmü hakkında ne söylenebilir?",
    "opts": [
      "Asgari ücret tarifesinin altına düşülmediği için serbest sözleşme kuralı gereği geçerlidir.",
      "Değerleme ücreti önceden kararlaştırılmış bir değer tahminine endekslendiği ve şarta bağlandığı için kesinlikle yasaktır.",
      "Müşteri tüzel kişi ise başarı primi öngörülebilir; yasak yalnızca gerçek kişi müşteriler için geçerlidir.",
      "Yalnızca sermaye piyasası dışı değerlemelerde geçerli olup SPK kapsamındaki işlerde uygulanamaz.",
      "Başarı primi toplam ücretin %10'unu aşmadığı sürece bağımsızlığı zedelemez."
    ],
    "ans": 1,
    "exp": "III-62.3 sayılı Tebliğ uyarınca değerleme ücreti herhangi bir şarta bağlanamaz, önceden kararlaştırılmış bir değer tahminine endekslenemez ve değerleme işleminin tamamlanmasından sonra belirlenemez. Başarı primi bu yasağı açıkça ihlal eder.",
    "wrongExps": [
      "Asgari tarifenin üstünde olması, ücretin takdir edilen değere endekslenmesi yasağını ortadan kaldırmaz.",
      null,
      "Ücret yasakları müşteri türüne göre değişmez; hem gerçek hem tüzel kişilerde geçerlidir.",
      "Bağımsızlık ve ücret ilkeleri kuruluşun mesleki faaliyetinin temelidir; başarı primi hiçbir değerlemede kabul edilmez.",
      "Tebliğde başarı primi için %10 gibi bir muafiyet oranı bulunmamaktadır."
    ],
    "tip": "Değerleme ücreti: Şarta bağlanamaz + Değer tahminine endekslenemez + İş bitiminden sonra belirlenemez.",
    "lawRef": "III-62.3 sayılı Tebliğ m.17, m.21",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "III-62.3 sayılı SPK Tebliği"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch1_ucret",
    "groupId": "k_ch1_ucret",
    "pastPattern": true,
    "origin": "batch_1"
  },
  {
    "id": "b1_16",
    "ch": 1,
    "subtopic": "Raporlama, Sır Saklama ve Denetim",
    "diff": "orta",
    "type": "mevzuat",
    "q": "III-62.3 sayılı Tebliğ uyarınca gayrimenkul değerleme kuruluşlarının faaliyetlerinden doğabilecek zararları karşılamak amacıyla yaptırmak zorunda oldukları sigorta türü aşağıdakilerden hangisidir?",
    "opts": [
      "Zorunlu deprem sigortası",
      "İşveren mali sorumluluk sigortası",
      "Mesleki sorumluluk sigortası",
      "Genel alacak ve kredi sigortası",
      "Taşınmaz yangın ve doğal afet sigortası"
    ],
    "ans": 2,
    "exp": "III-62.3 sayılı Tebliğ uyarınca gayrimenkul değerleme kuruluşları, yürüttükleri değerleme faaliyetlerinden doğabilecek zararların tazmini için mesleki sorumluluk sigortası yaptırmak zorundadır.",
    "wrongExps": [
      "Zorunlu deprem sigortası (DASK) mesken sahiplerine yönelik olup değerleme kuruluşu faaliyet sigortası değildir.",
      "İşveren mali sorumluluk sigortası iş kazalarına yöneliktir; değerleme hatalarından doğan zararları kapsamaz.",
      null,
      "Alacak/kredi sigortası ticari tahsilat riskine ilişkindir; Tebliğde zorunlu tutulan sigorta değildir.",
      "Yangın sigortası taşınmazın kendisine ilişkindir, değerleme hizmetinin mesleki sorumluluğunu karşılamaz."
    ],
    "tip": "Değerleme kuruluşlarının mesleki hatalarından doğan zararlara karşı MESLEKİ SORUMLULUK SİGORTASI zorunludur.",
    "lawRef": "III-62.3 sayılı Tebliğ",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "III-62.3 sayılı SPK Tebliği"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch1_sigorta",
    "groupId": "k_ch1_sigorta",
    "pastPattern": true,
    "origin": "batch_1"
  },
  {
    "id": "b1_17",
    "ch": 1,
    "subtopic": "Raporlama, Sır Saklama ve Denetim",
    "diff": "orta",
    "type": "karsilastirma",
    "q": "III-62.3 sayılı Tebliğ uyarınca gayrimenkul değerleme kuruluşlarının (I) değerleme raporları ile çalışma kâğıtlarını saklama süresi ve (II) internet sitelerinde finansal raporlarını yayınlama süresi sırasıyla aşağıdakilerden hangisidir?",
    "opts": [
      "5 yıl — 3 yıl",
      "10 yıl — 3 yıl",
      "5 yıl — 5 yıl",
      "10 yıl — 5 yıl",
      "15 yıl — 10 yıl"
    ],
    "ans": 3,
    "exp": "III-62.3 sayılı Tebliğ m.26 ve m.27 uyarınca değerleme raporları ile çalışma kâğıtları en az 10 yıl süreyle saklanır; kuruluşun internet sitesinde ise son 5 yıllık finansal raporların yayınlanması zorunludur.",
    "wrongExps": [
      "Rapor saklama süresi 5 değil 10 yıl, sitede finansal rapor yayın süresi 3 değil 5 yıldır.",
      "Sitede yayınlanması gereken finansal rapor süresi 3 yıl değil, 5 yıldır.",
      "Çalışma kâğıtları ve raporların saklama süresi 5 değil 10 yıldır.",
      null,
      "15 yıl ve 10 yıl süreleri Tebliğde öngörülen saklama/yayın sürelerinden fazladır."
    ],
    "tip": "Saklama & Yayın: Rapor + çalışma kâğıdı = 10 YIL sakla; İnternet sitesinde finansal rapor = 5 YIL yayınla.",
    "lawRef": "III-62.3 sayılı Tebliğ m.26, m.27",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "III-62.3 sayılı SPK Tebliği"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch1_saklama",
    "groupId": "k_ch1_saklama",
    "pastPattern": true,
    "origin": "batch_1"
  },
  {
    "id": "b1_18",
    "ch": 1,
    "subtopic": "Raporlama, Sır Saklama ve Denetim",
    "diff": "orta",
    "type": "mevzuat",
    "q": "III-62.3 sayılı Tebliğ uyarınca değerleme raporlarında takdir edilen nihai değerin ifade edilme biçimi hakkında aşağıdakilerden hangisi doğrudur?",
    "opts": [
      "Vadeli satış fiyatı esasıyla, döviz cinsinden ve KDV dahil olarak takdir edilir.",
      "Peşin satış fiyatı esasıyla, döviz cinsinden ve KDV hariç olarak takdir edilir.",
      "Peşin satış fiyatı esasıyla, Türk Lirası cinsinden ve KDV dahil olarak takdir edilir.",
      "Vadeli satış fiyatı esasıyla, Türk Lirası cinsinden ve KDV hariç olarak takdir edilir.",
      "Peşin satış fiyatı esasıyla, Türk Lirası cinsinden ve KDV hariç olarak takdir edilir; KDV ayrıca eklenir."
    ],
    "ans": 4,
    "exp": "III-62.3 sayılı Tebliğ m.23 uyarınca değerleme raporlarında nihai değer, peşin satış fiyatı esasıyla Türk Lirası cinsinden ve KDV hariç olarak takdir edilir; KDV tutarı raporda ayrıca gösterilerek eklenir.",
    "wrongExps": [
      "Nihai değer vadeli değil peşin, döviz değil TL ve KDV dahil değil hariç takdir edilir.",
      "Nihai değerin esas para birimi döviz değil Türk Lirasıdır.",
      "Nihai değer KDV dahil değil, KDV hariç olarak takdir edilip KDV ayrıca belirtilir.",
      "Değerleme esası vadeli satış fiyatı değil, peşin satış fiyatıdır.",
      null
    ],
    "tip": "Rapor nihai değeri = Peşin satış fiyatı + TL + KDV hariç (KDV ayrıca eklenir).",
    "lawRef": "III-62.3 sayılı Tebliğ m.23",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "III-62.3 sayılı SPK Tebliği"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch1_nihaideger",
    "groupId": "k_ch1_nihaideger",
    "pastPattern": true,
    "origin": "batch_1"
  },
  {
    "id": "b1_19",
    "ch": 1,
    "subtopic": "Raporlama, Sır Saklama ve Denetim",
    "diff": "kolay",
    "type": "merci",
    "q": "III-62.3 sayılı Tebliğ m.1 uyarınca sermaye piyasası mevzuatı kapsamı dışında kalan bir değerleme raporuna (örneğin banka konut kredisi değerleme raporuna) ilişkin şikâyetler münhasıran hangi kuruma yapılır ve bu kurumun kararlarının niteliği nedir?",
    "opts": [
      "Türkiye Değerleme Uzmanları Birliğine yapılır; Birlik kararları kesindir.",
      "Sermaye Piyasası Kuruluna yapılır; Kurul kararlarına karşı TDUB'a itiraz edilir.",
      "Bankacılık Düzenleme ve Denetleme Kurumuna yapılır; kararları tavsiye niteliğindedir.",
      "Ticaret Bakanlığına yapılır; kararları valilik onayıyla kesinleşir.",
      "Tapu ve Kadastro Genel Müdürlüğüne yapılır; kararları idari yargıya kapalıdır."
    ],
    "ans": 0,
    "exp": "III-62.3 sayılı Tebliğ m.1 uyarınca sermaye piyasası mevzuatı dışındaki değerleme raporlarına ilişkin şikâyetler münhasıran TDUB'a yapılır ve Birliğin bu konudaki kararları kesindir.",
    "wrongExps": [
      null,
      "Kapsam dışı rapor şikâyetleri SPK'ya değil münhasıran TDUB'a yapılır.",
      "BDDK değerleme raporu şikâyet mercii değildir.",
      "Ticaret Bakanlığının kapsam dışı değerleme raporlarını inceleme yetkisi yoktur.",
      "TKGM yalnızca tapu ve kadastro işlemlerinde yetkilidir."
    ],
    "tip": "Kapsam dışı rapor şikâyeti = Münhasıran TDUB + Birlik kararları KESİN.",
    "lawRef": "III-62.3 sayılı Tebliğ m.1",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "III-62.3 sayılı SPK Tebliği"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch1_kapsamdisi",
    "groupId": "k_ch1_kapsamdisi",
    "pastPattern": true,
    "origin": "batch_1"
  },
  {
    "id": "b1_20",
    "ch": 1,
    "subtopic": "Raporlama, Sır Saklama ve Denetim",
    "diff": "orta",
    "type": "mevzuat",
    "q": "III-62.3 sayılı Tebliğ uyarınca bir gayrimenkul değerleme kuruluşu tarafından düzenlenen değerleme raporunu kuruluş adına tek başına imzalamaya yetkili kişi aşağıdakilerden hangisidir?",
    "opts": [
      "Raporu fiilen hazırlayan herhangi bir gayrimenkul değerleme uzmanı yardımcısı",
      "En az 3 yıl tecrübeli herhangi bir gayrimenkul değerleme uzmanı",
      "Sorumlu değerleme uzmanı",
      "Konut değerleme uzmanı (yalnızca konut raporlarında)",
      "Değerleme kuruluşunun mali işlerden sorumlu yönetim kurulu üyesi"
    ],
    "ans": 2,
    "exp": "III-62.3 sayılı Tebliğ uyarınca değerleme raporlarını kuruluş adına tek başına imzalamaya yetkili olan kişi Sorumlu Değerleme Uzmanıdır (SDU).",
    "wrongExps": [
      "GDU Yardımcıları raporları tek başına imzalayamaz; SDU gözetiminde çalışırlar.",
      "GDU raporu hazırlayıp imzalasa da kuruluş adına tek başına nihai imza yetkisi SDU'ya aittir.",
      null,
      "KDU'lar kuruluş adına raporu tek başına imzalamaya yetkili değildir.",
      "SDU niteliği taşımayan yönetim kurulu üyelerinin değerleme raporunu imzalama yetkisi yoktur."
    ],
    "tip": "Raporu kuruluş adına tek başına imzalamaya yetkili = Sorumlu Değerleme Uzmanı (SDU).",
    "lawRef": "III-62.3 sayılı Tebliğ m.3, m.9",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "III-62.3 sayılı SPK Tebliği"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch1_imza",
    "groupId": "k_ch1_imza",
    "pastPattern": true,
    "origin": "batch_1"
  },
  {
    "id": "b1_21",
    "ch": 1,
    "subtopic": "Bağımsızlık ve Yasaklar",
    "diff": "zor",
    "type": "vaka",
    "q": "Omega Değerleme A.Ş. bünyesinde çalışan GDU Mehmet Bey, 10 Mayıs 2025 tarihinde Z Gayrimenkul Yatırım Ortaklığı A.Ş.'nin portföy değerleme raporunu tamamlamıştır. Mehmet Bey, Z GYO'nun %30 oranında iştirak ettiği T İnşaat A.Ş.'den 1 Haziran 2026 tarihinde finans danışmanlığı teklifi almıştır. III-62.3 sayılı Tebliğ uyarınca Mehmet Bey bu görevi kabul edebilir mi?",
    "opts": [
      "Evet, çünkü T İnşaat A.Ş. doğrudan Z GYO değil, yalnızca iştirakidir.",
      "Evet, çünkü finans danışmanlığı değerleme faaliyetinden farklı bir görevdir.",
      "Evet, çünkü değerleme hizmetinin üzerinden 1 yıldan fazla süre geçmiştir.",
      "Hayır, çünkü hizmet verilen ortaklık ve iştiraklerinde 2 yıl geçmedikçe her ne unvanla olursa olsun görev alınamaz.",
      "Hayır, çünkü değerleme uzmanları hizmet verdikleri ortaklıklarda 5 yıl süreyle görev alamaz."
    ],
    "ans": 3,
    "exp": "III-62.3 sayılı Tebliğ m.14 uyarınca değerleme uzmanları, değerleme hizmeti verdikleri ortaklıklarda ve bunların iştiraklerinde hizmetin tamamlanmasından itibaren aradan 2 yıl geçmedikçe her ne unvanla olursa olsun görev alamazlar. 10 Mayıs 2025'ten 1 Haziran 2026'ya 2 yıl dolmamıştır.",
    "wrongExps": [
      "Görev alma yasağı yalnızca müşteri ortaklığı değil, onun iştiraklerini de açıkça kapsar.",
      "Yasak 'her ne unvanla olursa olsun' geçerlidir; görevin finans danışmanlığı olması yasağı kaldırmaz.",
      "Bekleme süresi 1 yıl değil, en az 2 yıldır.",
      null,
      "Görev alma yasağı süresi 5 yıl değil, 2 yıldır."
    ],
    "tip": "2 yıl görev alma yasağı: Hem müşteri ortaklık + hem İŞTİRAKLERİ + her ne unvanla olursa olsun.",
    "lawRef": "III-62.3 sayılı Tebliğ m.14",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "III-62.3 sayılı SPK Tebliği"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch1_2yil_yasak",
    "groupId": "k_ch1_2yil_yasak",
    "pastPattern": true,
    "origin": "batch_1"
  },
  {
    "id": "b1_22",
    "ch": 1,
    "subtopic": "Yetkilendirme ve Kuruluş Şartları",
    "diff": "zor",
    "type": "coklu",
    "q": "III-62.3 sayılı Tebliğ uyarınca yetkilendirilmiş bir gayrimenkul değerleme kuruluşunun aşağıdaki durumlarından hangilerinde SPK tarafından faaliyetlerinin geçici olarak durdurulması veya yetkilendirmesinin iptal edilerek Kurul listesinden çıkarılması söz konusu olabilir?\nI. Yetkilendirme şartlarından birini sonradan kaybetmesi ve verilen sürede gidermemesi\nII. Bağımsızlık ve tarafsızlık ilkelerine aykırı rapor düzenlediğinin tespit edilmesi\nIII. Mesleki sorumluluk sigortasını yenilemeden faaliyet yürütmesi\nIV. Şube açılışını 6 iş günü içinde Kurula bildirmesi",
    "opts": [
      "I ve II",
      "I ve III",
      "II, III ve IV",
      "I, II, III ve IV",
      "I, II ve III"
    ],
    "ans": 4,
    "exp": "Yetkilendirme şartlarının kaybedilmesi, bağımsızlık ilkelerinin ihlali ve zorunlu sigorta yükümlülüğünün yerine getirilmemesi SPK'nın geçici durdurma veya listeden çıkarma (yetki iptali) yaptırımına neden olabilir. IV. öncüldeki 6 iş günü içinde bildirim ise mevzuata uygun bir işlemdir.",
    "wrongExps": [
      "Mesleki sorumluluk sigortasının yaptırılmaması/yenilenmemesi (III) de yaptırım sebebidir.",
      "Bağımsızlık ilkelerine aykırı rapor düzenlenmesi (II) en ağır yaptırım nedenlerinden biridir.",
      "IV. öncül mevzuata uygun bir bildirimdir; yaptırım sebebi olamaz.",
      "IV. öncüldeki 6 iş günü bildirimi hukuka uygun olduğundan yaptırım doğurmaz.",
      null
    ],
    "tip": "Yetkilendirme şartı kaybı, bağımsızlık ihlali ve sigortasız çalışma = SPK askıya alma / yetki iptali sebebi.",
    "lawRef": "III-62.3 sayılı Tebliğ m.7, m.28",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "III-62.3 sayılı SPK Tebliği"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch1_iptal",
    "groupId": "k_ch1_iptal",
    "pastPattern": false,
    "origin": "batch_1"
  },
  {
    "id": "b1_23",
    "ch": 1,
    "subtopic": "Ortaklık ve Kadro Yapısı",
    "diff": "zor",
    "type": "olumsuz",
    "q": "III-62.3 sayılı Tebliğ uyarınca gayrimenkul değerleme kuruluşlarının ortaklık ve kurumsal yapısına ilişkin aşağıdaki ifadelerden hangisi yanlıştır?",
    "opts": [
      "Kuruluşun paylarının tamamının nama yazılı olması şarttır.",
      "Banka veya kamu kuruluşunun %51 ve üzeri paya sahip olduğu durumlarda SDU pay şartı aranmaz.",
      "Sorumlu değerleme uzmanları dışındaki ortakların pay devirleri 6 iş günü içinde SPK'ya bildirilir.",
      "Sorumlu değerleme uzmanlarının her birinin (istisna hariç) şirket sermayesinde en az %10 paya sahip olması gerekir.",
      "Kuruluşta en az 2'si SDU olmak üzere asgari 5 tam zamanlı gayrimenkul değerleme uzmanı istihdam edilmesi yeterlidir."
    ],
    "ans": 4,
    "exp": "III-62.3 sayılı Tebliğ m.4 ve m.8 uyarınca değerleme kuruluşlarında en az 2'si sorumlu değerleme uzmanı olmak üzere asgari 10 tam zamanlı gayrimenkul değerleme uzmanı istihdam edilmesi zorunludur; 5 uzman yeterli değildir.",
    "wrongExps": [
      "Tüm payların nama yazılı olması Tebliğ m.4 gereği zorunludur.",
      "Banka veya kamu kuruluşu %51+ ortaksa SDU pay sahipliği şartı aranmaz.",
      "SDU dışındaki ortakların pay devirleri önceden uygun görüşe değil, 6 iş günü içinde SPK bildirimine tabidir.",
      "İstisna (banka/kamu) dışında SDU'ların en az %10 pay sahibi olması şarttır.",
      null
    ],
    "tip": "Asgari tam zamanlı GDU sayısı 5 değil 10'dur (en az 2'si SDU + en az %10 GDU Yardımcısı).",
    "lawRef": "III-62.3 sayılı Tebliğ m.4, m.8, m.10",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "III-62.3 sayılı SPK Tebliği"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch1_yapigenel",
    "groupId": "k_ch1_yapigenel",
    "pastPattern": true,
    "origin": "batch_1"
  },
  {
    "id": "b1_24",
    "ch": 2,
    "subtopic": "Taşınmaz Mülkiyeti ve Kazanımı",
    "diff": "kolay",
    "type": "oncul",
    "q": "4721 sayılı Türk Medeni Kanunu m.704 uyarınca aşağıdakilerden hangileri taşınmaz mülkiyetinin konusunu oluşturur?\nI. Arazi\nII. Tapu kütüğünde ayrı sayfaya kaydedilen bağımsız ve sürekli haklar\nIII. Kat mülkiyeti kütüğüne kayıtlı bağımsız bölümler\nIV. Taşınmaz üzerindeki geçici inşaat kulübeleri",
    "opts": [
      "I ve II",
      "I ve III",
      "I, II ve III",
      "II, III ve IV",
      "I, II, III ve IV"
    ],
    "ans": 2,
    "exp": "TMK m.704 uyarınca taşınmaz mülkiyetinin konusu üç kalemdir: (1) Arazi, (2) Tapu kütüğünde ayrı sayfaya kaydedilen bağımsız ve sürekli haklar (en az 30 yıl veya süresiz), (3) Kat mülkiyeti kütüğüne kayıtlı bağımsız bölümler. Geçici kulübeler taşınır niteliğindedir.",
    "wrongExps": [
      "Kat mülkiyeti kütüğüne kayıtlı bağımsız bölümler (III) de taşınmaz mülkiyetinin konusudur.",
      "Ayrı sayfaya kayıtlı bağımsız ve sürekli haklar (II) da taşınmaz mülkiyetine konu olur.",
      null,
      "Geçici inşaat kulübeleri (IV) araziye kalıcı bağlanmadığından taşınır mal sayılır.",
      "IV. öncüldeki geçici kulübeler TMK m.728 gereği taşınır maldır."
    ],
    "tip": "TMK m.704 üçlüsü: Arazi + Ayrı sayfaya kayıtlı bağımsız-sürekli haklar (30+ yıl) + Bağımsız bölümler.",
    "lawRef": "4721 sayılı TMK m.704, m.728",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "4721 sayılı Türk Medeni Kanunu"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch2_konu704",
    "groupId": "k_ch2_konu704",
    "pastPattern": true,
    "origin": "batch_1"
  },
  {
    "id": "b1_25",
    "ch": 2,
    "subtopic": "Taşınmaz Mülkiyeti ve Kazanımı",
    "diff": "orta",
    "type": "sure",
    "q": "4721 sayılı Türk Medeni Kanunu uyarınca bir üst hakkının veya kaynak hakkının 'bağımsız ve sürekli hak' sıfatıyla tapu kütüğünde ayrı bir sayfaya taşınmaz olarak kaydedilebilmesi için en az kaç yıl süreli veya süresiz kurulmuş olması gerekir?",
    "opts": [
      "En az 30 yıl veya süresiz",
      "En az 10 yıl veya süresiz",
      "En az 20 yıl veya süresiz",
      "En az 49 yıl veya süresiz",
      "En az 99 yıl veya süresiz"
    ],
    "ans": 0,
    "exp": "TMK m.998 ve m.826 uyarınca bir irtifak hakkının sürekli nitelik kazanarak tapu kütüğünde ayrı sayfaya taşınmaz olarak tescil edilebilmesi için süresiz veya en az 30 yıl süreli olarak kurulması gerekir.",
    "wrongExps": [
      null,
      "10 yıl olağan zamanaşımı ve önalım şerhi süresidir; bağımsız-sürekli hak alt sınırı 30 yıldır.",
      "20 yıl olağanüstü zamanaşımı süresidir; sürekli hak şartı en az 30 yıldır.",
      "49 yıl kamu taşınmazı irtifak uygulamalarında görülse de TMK alt sınırı 30 yıldır.",
      "Üst hakkının üst sınırı 100 yıldır; ayrı sayfaya kayıt için alt sınır 30 yıldır."
    ],
    "tip": "Bağımsız ve sürekli hak = Devredilebilir + mirasçılara geçebilir + en az 30 yıl (veya süresiz).",
    "lawRef": "4721 sayılı TMK m.704, m.826, m.998",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "4721 sayılı Türk Medeni Kanunu"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch2_sureklihak",
    "groupId": "k_ch2_sureklihak",
    "pastPattern": true,
    "origin": "batch_1"
  },
  {
    "id": "b1_26",
    "ch": 2,
    "subtopic": "Taşınmaz Mülkiyeti ve Kazanımı",
    "diff": "orta",
    "type": "istisna",
    "q": "4721 sayılı Türk Medeni Kanunu m.705 uyarınca taşınmaz mülkiyetinin kazanılması kural olarak tescille olur. Aşağıdakilerden hangisi mülkiyetin tescilden önce (tescilsiz) kazanıldığı hâllerden biri değildir?",
    "opts": [
      "Miras",
      "Mahkeme kararı",
      "Cebri icra",
      "Satış vaadi sözleşmesi",
      "Kamulaştırma"
    ],
    "ans": 3,
    "exp": "TMK m.705/II uyarınca miras, mahkeme kararı, cebri icra, işgal ve kamulaştırma hâllerinde mülkiyet tescilden önce kazanılır. Taşınmaz satış vaadi sözleşmesi ise yalnızca borç doğuran (kişisel hak veren) bir ön sözleşmedir; mülkiyeti tescilsiz geçirmez.",
    "wrongExps": [
      "Miras, TMK m.705/II'de sayılan tescilsiz kazanım hâllerindendir.",
      "Mahkeme kararı (yenilik doğuran ilam) mülkiyeti tescilden önce kazandırır.",
      "Cebri icrada ihale kesinleştiğinde mülkiyet tescilden önce alıcıya geçer.",
      null,
      "Kamulaştırma, mülkiyetin tescilsiz kazanıldığı kanuni hâllerden biridir."
    ],
    "tip": "Tescilsiz kazanım 5'lisi (Mİ-MA-CE-İŞ-KA): Miras, Mahkeme kararı, Cebri icra, İşgal, Kamulaştırma.",
    "lawRef": "4721 sayılı TMK m.705",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "4721 sayılı Türk Medeni Kanunu"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch2_tescilsiz",
    "groupId": "k_ch2_tescilsiz",
    "pastPattern": true,
    "origin": "batch_1"
  },
  {
    "id": "b1_27",
    "ch": 2,
    "subtopic": "Taşınmaz Mülkiyeti ve Kazanımı",
    "diff": "zor",
    "type": "vaka",
    "q": "Babasının vefatı üzerine tek mirasçı olarak kalan Selin Hanım, murise ait arsanın mülkiyetini ölüm anında tescilsiz olarak kazanmıştır. Selin Hanım tapuda kendi adına intikal tescili yaptırmadan bu arsayı bir müteahhide satmak veya üzerinde ipotek kurmak isterse TMK m.705/II uyarınca hukuki durum ne olur?",
    "opts": [
      "Mülkiyeti ölüm anında kazandığı için tescil yaptırmadan doğrudan satış ve ipotek işlemi yapabilir.",
      "Mülkiyet tescilsiz kazanılsa da tasarruf işlemi yapabilmek için tapu kütüğüne tescil şarttır.",
      "Yalnızca ipotek tesis edebilir; ancak satış işlemi için tapuda tescil zorunludur.",
      "Ölümden itibaren 6 ay içinde tescil yaptırmazsa mülkiyet hakkını kaybeder.",
      "Veraset ilamını notere ibraz ederek tapu müdürlüğüne gitmeden mülkiyeti devredebilir."
    ],
    "ans": 1,
    "exp": "TMK m.705/II'nin son cümlesine göre, mülkiyeti tescilden önce kazanan kimsenin taşınmaz üzerinde tasarruf işlemleri (satış, bağış, ipotek, irtifak vb.) yapabilmesi, mülkiyetin tapu kütüğüne tescil edilmiş olmasına bağlıdır.",
    "wrongExps": [
      "Tescilsiz kazanım malik sıfatını verir ancak tasarruf yetkisinin kullanılması için açıklayıcı tescil şarttır.",
      null,
      "İpotek tesisi de bir tasarruf işlemidir; tescil yapılmadan ne satış ne de ipotek gerçekleştirilebilir.",
      "Tescil yaptırılmaması mülkiyet hakkının kaybına yol açmaz (Tapu K. Ek m.1 uyarınca 2 yılda intikal olmazsa tapu müdürlüğü yargıya başvurabilir).",
      "Mirasla kazanılan taşınmazın devri tapu sicilinde tescille mümkündür; veraset ilamıyla tescilsiz devir yapılamaz."
    ],
    "tip": "Tescilsiz kazanımda kural: Mülkiyet tescilden önce geçer, ama TASARRUF için tescil ŞARTTIR.",
    "lawRef": "4721 sayılı TMK m.705/II",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "4721 sayılı Türk Medeni Kanunu"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch2_tasarruf705",
    "groupId": "k_ch2_tasarruf705",
    "pastPattern": true,
    "origin": "batch_1"
  },
  {
    "id": "b1_28",
    "ch": 2,
    "subtopic": "Taşınmaz Mülkiyeti ve Kazanımı",
    "diff": "zor",
    "type": "mevzuat",
    "q": "4721 sayılı Türk Medeni Kanunu m.707 uyarınca bir taşınmazın 'işgal' yoluyla mülkiyetinin kazanılmasına ilişkin aşağıdaki ifadelerden hangisi doğrudur?",
    "opts": [
      "Tapuya kayıtlı olmayan sahipsiz araziler 5 yıl işgal edilmekle doğrudan işgal edenin mülkiyetine geçer.",
      "Maliki tarafından 10 yıl terk edilen tapulu taşınmazlar, kaydı terkin edilmese dahi işgal yoluyla kazanılabilir.",
      "Tapulu taşınmazda kaydın malik istemiyle terkini şarttır; tapusuz taşınmaz işgalle kazanılamaz.",
      "Devletin hüküm ve tasarrufu altındaki yerler tarıma elverişli hâle getirilmekle işgal yoluyla kazanılır.",
      "İşgal yoluyla mülkiyet kazanımı yalnızca tarım arazilerinde uygulanır, arsalarda geçerli değildir."
    ],
    "ans": 2,
    "exp": "TMK m.707 uyarınca tapu kütüğüne kayıtlı bir taşınmazın mülkiyetinin işgal yoluyla kazanılması, ancak kaydının malikin istemiyle terkin edilmiş olmasına bağlıdır. Tapuya kayıtlı olmayan taşınmazlar üzerinde işgal yoluyla mülkiyet kazanılamaz.",
    "wrongExps": [
      "Tapuya kayıtlı olmayan taşınmazlar işgal yoluyla değil, şartları varsa 20 yıllık olağanüstü zamanaşımıyla kazanılabilir.",
      "Tapu kaydı malikin istemiyle terkin edilmedikçe terk edilen taşınmaz işgal yoluyla kazanılamaz.",
      null,
      "Devletin hüküm ve tasarrufu altındaki yerler işgal yoluyla kazanılamaz.",
      "TMK m.707 tarım arazisi–arsa ayrımı yapmaz; esas şart kaydın malik istemiyle terkin edilmiş olmasıdır."
    ],
    "tip": "TMK m.707 İşgal tuzağı: Tapusuz taşınmazda işgal OLMAZ! Yalnızca kaydı malik istemiyle terkin edilmiş tapulu taşınmazda olur.",
    "lawRef": "4721 sayılı TMK m.707",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "4721 sayılı Türk Medeni Kanunu"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch2_isgal",
    "groupId": "k_ch2_isgal",
    "pastPattern": true,
    "origin": "batch_1"
  },
  {
    "id": "b1_29",
    "ch": 2,
    "subtopic": "Taşınmaz Mülkiyeti ve Kazanımı",
    "diff": "orta",
    "type": "karsilastirma",
    "q": "4721 sayılı Türk Medeni Kanunu uyarınca olağan zamanaşımı (m.712) ile olağanüstü zamanaşımı (m.713) arasındaki farklara ilişkin aşağıdaki ifadelerden hangisi yanlıştır?",
    "opts": [
      "Olağan zamanaşımında zilyetlik süresi 10 yıl, olağanüstü zamanaşımında 20 yıldır.",
      "Olağan zamanaşımında kişinin iyi niyetli olması şarttır; olağanüstü zamanaşımında iyi niyet aranmaz.",
      "Olağan zamanaşımında taşınmaz tapu kütüğüne zilyet adına yolsuz olarak tescil edilmiş olmalıdır.",
      "Olağanüstü zamanaşımında tapusuz taşınmazların yanı sıra maliki belirsiz veya 20 yıl önce gaipliğine karar verilmiş kişi adına kayıtlı taşınmazlar da kazanılabilir.",
      "Her iki zamanaşımı türünde de mülkiyetin kazanılması için mahkemece en az 3 ay süreli ilan yapılması zorunludur."
    ],
    "ans": 4,
    "exp": "Mahkemece en az 3 ay süreli ilan yapılması yalnızca olağanüstü zamanaşımı (m.713) için aranan bir usul şartıdır. Olağan zamanaşımında (m.712) 10 yıllık iyi niyetli, davasız ve aralıksız zilyetlik dolduğunda yolsuz tescil kendiliğinden düzelir; ayrıca 3 aylık ilan şartı yoktur.",
    "wrongExps": [
      "Olağan zamanaşımı 10 yıl, olağanüstü zamanaşımı 20 yıldır.",
      "Olağan zamanaşımında iyi niyet 10 yıl boyunca sürmelidir; olağanüstü zamanaşımında iyi niyet şartı yoktur.",
      "Olağan zamanaşımının temel ön koşulu, zilyet lehine mevcut bir yolsuz tescilin bulunmasıdır.",
      "TMK m.713/I ve II uyarınca tapusuz, maliki belirsiz veya 20 yıl önce gaipliğine hükmedilmiş kişinin taşınmazları kapsamdadır.",
      null
    ],
    "tip": "Olağan (m.712): Yolsuz tescil + iyi niyet + 10 yıl (ilan yok). Olağanüstü (m.713): Tapusuz/gaip + 20 yıl + iyi niyet yok + 3 ay ilan.",
    "lawRef": "4721 sayılı TMK m.712, m.713",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "4721 sayılı Türk Medeni Kanunu"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch2_zamanasimi",
    "groupId": "k_ch2_zamanasimi",
    "pastPattern": true,
    "origin": "batch_1"
  },
  {
    "id": "b1_30",
    "ch": 2,
    "subtopic": "Taşınmaz Mülkiyeti ve Kazanımı",
    "diff": "zor",
    "type": "vaka",
    "q": "Ahmet Bey, gerçekte geçersiz bir vekâletnameye dayanarak yapılan yolsuz tescille 2015 yılında adına kayıtlı hâle gelen arsayı iyi niyetle kullanmaya başlamıştır. Ancak 2022 yılında vekâletnamenin sahte olduğunu ve tescilin yolsuz olduğunu kesin olarak öğrenmiş, buna rağmen 2026 yılına kadar davasız ve aralıksız zilyetliğini sürdürmüştür. TMK m.712 uyarınca Ahmet Bey mülkiyeti kazanmış mıdır?",
    "opts": [
      "Hayır, iyi niyet 10 yıl boyunca kesintisiz sürmelidir; 7. yılda iyi niyet ortadan kalkmıştır.",
      "Evet, çünkü tescil anında iyi niyetli olması yeterlidir; sonradan öğrenme 10 yıllık süreyi etkilemez.",
      "Evet, çünkü 2015–2026 arasında 10 yıl davasız ve aralıksız zilyetlik tamamlanmıştır.",
      "Hayır, çünkü sahte vekâletname hâlinde olağan değil yalnızca 30 yıllık olağanüstü zamanaşımı uygulanır.",
      "Evet, ancak yalnızca mahkemeye başvurarak 3 aylık ilan yaptırması şartıyla mülkiyeti kazanabilir."
    ],
    "ans": 0,
    "exp": "TMK m.712 uyarınca olağan zamanaşımıyla mülkiyet kazanılabilmesi için iyi niyetin yalnızca başlangıçta bulunması yetmez; 10 yıllık zilyetlik süresinin tamamı boyunca kesintisiz olarak devam etmesi zorunludur. 2022'de (7. yılda) yolsuzluğu öğrenen Ahmet Bey'in iyi niyeti ortadan kalktığından mülkiyeti kazanamaz.",
    "wrongExps": [
      null,
      "Olağan zamanaşımında iyi niyetin sadece tescil anında değil, tüm 10 yıl boyunca sürmesi şarttır.",
      "İyi niyet şartı 7. yılda kesildiği için 10 yılın dolması mülkiyeti kazandırmaz.",
      "Olağanüstü zamanaşımı 30 değil 20 yıldır ve tapulu-maliki belli taşınmazda uygulanmaz.",
      "İyi niyet kesildiğinden mahkeme ilanı ile olağan zamanaşımı eksikliği giderilemez."
    ],
    "tip": "Olağan zamanaşımında (m.712) İYİ NİYET 10 yılın TAMAMINDA kesintisiz devam etmelidir!",
    "lawRef": "4721 sayılı TMK m.712",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "4721 sayılı Türk Medeni Kanunu"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch2_olagan_iyiniyet",
    "groupId": "k_ch2_olagan_iyiniyet",
    "pastPattern": true,
    "origin": "batch_1"
  },
  {
    "id": "b1_31",
    "ch": 2,
    "subtopic": "Taşınmaz Mülkiyeti ve Kazanımı",
    "diff": "zor",
    "type": "mevzuat",
    "q": "4721 sayılı Türk Medeni Kanunu m.708–710 uyarınca doğal olaylarla yeni arazi oluşması ve arazi kayması hakkında aşağıdaki ifadelerden hangisi doğrudur?",
    "opts": [
      "Birikme, dolma veya kamu sularının yatak değiştirmesiyle sahipsiz yerlerde oluşan yararlanmaya elverişli yeni arazi, bitişik özel parsel malikine aittir.",
      "Arazi kayması kural olarak taşınmazlar arasında sınır değişikliğini gerektirmez; ancak yetkili makamlarca belirlenen heyelan bölgelerinde bu kural uygulanmaz.",
      "Toprak kayması sonucu başka bir taşınmaza geçen toprak parçaları, derhal alıcı parsel malikinin mülkiyetine geçer ve geri istenemez.",
      "Yeni oluşan arazinin mülkiyeti 10 yıl süreyle zilyet olan ilk komşu malike tescil edilir.",
      "Heyelan bölgesindeki sınır uyuşmazlıklarında tapu sınırları her koşulda sabit kabul edilir ve değiştirilemez."
    ],
    "ans": 1,
    "exp": "TMK m.708 uyarınca sahipsiz yerlerde doğal olaylarla oluşan yararlanmaya elverişli yeni arazi Devlete aittir. TMK m.709'a göre arazi kayması kural olarak sınır değişikliğini gerektirmez; ancak TMK m.710 uyarınca yetkili makamlarca belirlenen heyelan bölgelerinde bu hüküm uygulanmaz.",
    "wrongExps": [
      "Sahipsiz yerlerde doğal olaylarla oluşan yararlanmaya elverişli arazi bitişik malike değil, Devlete aittir (m.708).",
      null,
      "Kendi arazisinden kopan parçaları ispat eden malik bunları geri alabilir (m.708/II).",
      "Yeni oluşan arazi Devlete ait olup 10 yıllık zilyetlikle komşu malike tescil edilmez.",
      "Heyelan bölgelerinde m.709'un 'sınır değişmez' kuralı uygulanmaz; sınırların yeniden belirlenmesi mümkündür (m.710)."
    ],
    "tip": "TMK m.708–710: Yeni arazi = Devletin; Arazi kayması = kural olarak sınır değişmez (Heyelan bölgesi hariç!).",
    "lawRef": "4721 sayılı TMK m.708, m.709, m.710",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "4721 sayılı Türk Medeni Kanunu"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch2_yeniarazi",
    "groupId": "k_ch2_yeniarazi",
    "pastPattern": false,
    "origin": "batch_1"
  },
  {
    "id": "b1_32",
    "ch": 2,
    "subtopic": "Taşınmaz Mülkiyeti ve Kazanımı",
    "diff": "zor",
    "type": "vaka",
    "q": "Müteahhit Kerem Bey, kendi arsasına bina inşa ederken sınır ölçümündeki hata nedeniyle iyi niyetle komşusu Lale Hanım'ın arsasına 1,2 metre taşmıştır. Lale Hanım bu taşmayı 1 Mart'ta kesin olarak öğrenmiş, ancak 10 Nisan'da itiraz ederek taşan kısmın yıkılmasını talep etmiştir. TMK m.725 uyarınca Kerem Bey'in hukuki imkânı nedir?",
    "opts": [
      "Lale Hanım 30 gün içinde itiraz etmediği için taşan kısım bedelsiz olarak Kerem Bey'e geçer.",
      "Taşkın yapı hiçbir hâlde yıkılamaz; ancak yalnızca irtifak hakkı kurulabilir, mülkiyet devri istenemez.",
      "15 gün içinde itiraz edilmediğinden, koşullar haklıysa iyi niyetli malik bedelle irtifak veya mülkiyet devri isteyebilir.",
      "Taşma 1 metreyi aştığı için Lale Hanım'ın itiraz süresi 1 yıldır ve yıkım zorunludur.",
      "Kerem Bey yalnızca Lale Hanım'ın tüm arsasının mülkiyetini satın almayı talep edebilir."
    ],
    "ans": 2,
    "exp": "TMK m.725 uyarınca zarar gören malik taşmayı öğrendiği tarihten başlayarak 15 gün içinde itiraz etmezse ve durum ile koşullar da haklı gösteriyorsa, taşkın yapıyı iyi niyetle yapan malik uygun bir bedel karşılığında taşan kısım için irtifak hakkı kurulmasını veya bu kısmın bulunduğu arazi parçasının mülkiyetinin kendisine devredilmesini isteyebilir.",
    "wrongExps": [
      "İtiraz süresi 30 gün değil 15 gündür ve devir bedelsiz değil, uygun bir bedel karşılığındadır.",
      "Taşkın yapıyı yapan kişi irtifak hakkı yanında taşan kısmın mülkiyetinin devrini de talep edebilir.",
      null,
      "Kanunda 1 metreyi aşan taşmalar için 1 yıllık ayrı bir itiraz süresi öngörülmemiştir.",
      "Talep tüm komşu arsa için değil, yalnızca taşan kısmın bulunduğu arazi parçası içindir."
    ],
    "tip": "Taşkın yapı (m.725): Öğrenmeden 15 GÜN içinde itiraz yoksa + iyi niyet + durum haklı gösteriyorsa → uygun bedelle irtifak veya mülkiyet devri.",
    "lawRef": "4721 sayılı TMK m.725",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "4721 sayılı Türk Medeni Kanunu"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch2_taskinyapi",
    "groupId": "k_ch2_taskinyapi",
    "pastPattern": true,
    "origin": "batch_1"
  },
  {
    "id": "b1_33",
    "ch": 2,
    "subtopic": "Taşınmaz Mülkiyeti ve Kazanımı",
    "diff": "zor",
    "type": "mevzuat",
    "q": "4721 sayılı Türk Medeni Kanunu m.722–724 uyarınca bir kimsenin kendi malzemesiyle başkasının arazisinde (arazi malikinin rızası olmadan) yapı yapması hâlinde aşağıdaki kurallardan hangisi yanlıştır?",
    "opts": [
      "Arazi maliki, sökülmesi aşırı zarar doğurmadıkça gideri yapıyı yapana ait olmak üzere malzemenin sökülüp kaldırılmasını isteyebilir.",
      "Malzeme sökülmezse arazi maliki yapı yapana uygun bir tazminat ödemekle yükümlüdür.",
      "Yapıyı yapan kişi iyi niyetli değilse, hâkimin hükmedeceği tazminat malzemenin arazi maliki için taşıdığı en az değeri geçmeyebilir.",
      "Yapının değeri açıkça arazinin değerinden fazlaysa, iyi niyetli taraf uygun bir bedel karşılığında yapının ve arazinin tamamının veya yeterli kısmının mülkiyetinin malzeme sahibine verilmesini isteyebilir.",
      "Yapıyı yapan kişi kötü niyetli olsa dahi yapının değeri arazinin değerinden fazlaysa arazinin mülkiyetinin kendisine devrini talep edebilir."
    ],
    "ans": 4,
    "exp": "TMK m.724 uyarınca yapının değeri açıkça arazinin değerinden fazlaysa mülkiyetin malzeme sahibine devrini yalnızca İYİ NİYETLİ taraf isteyebilir. Yapıyı kötü niyetle yapan kişi bu haktan yararlanarak arazinin mülkiyetinin kendisine devrini talep edemez.",
    "wrongExps": [
      "TMK m.722/III uyarınca aşırı zarar doğmadıkça rızasız yapının gideri yapana ait olmak üzere sökülmesi istenebilir.",
      "Malzeme sökülmediğinde arazi malikinin tazminat ödeme yükümlülüğü TMK m.723/I gereğidir.",
      "Kötü niyetli yapı sahibine ödenecek tazminatın en az değeri geçmemesi TMK m.723/III'te düzenlenmiştir.",
      "TMK m.724 uyarınca iyi niyetli taraf (yapı sahibi veya arazi maliki) uygun bedelle mülkiyet devri isteyebilir.",
      null
    ],
    "tip": "TMK m.724 Temliken Tescil şartları: Yapının değeri > Arazi değeri (açıkça) + İYİ NİYET + Uygun bedel.",
    "lawRef": "4721 sayılı TMK m.722, m.723, m.724",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "4721 sayılı Türk Medeni Kanunu"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch2_baskaarazi",
    "groupId": "k_ch2_baskaarazi",
    "pastPattern": true,
    "origin": "batch_1"
  },
  {
    "id": "b1_34",
    "ch": 2,
    "subtopic": "Taşınmaz Mülkiyeti ve Kazanımı",
    "diff": "orta",
    "type": "mevzuat",
    "q": "4721 sayılı Türk Medeni Kanunu m.747 uyarınca taşınmazından genel yola çıkmak için yeterli geçidi bulunmayan malikin 'zorunlu geçit hakkı' talebine ilişkin aşağıdaki ifadelerden hangisi doğrudur?",
    "opts": [
      "Geçit hakkı komşu malikten bedelsiz olarak talep edilir; yalnızca yol bakım giderleri ödenir.",
      "Tam bedel karşılığında, önce önceki mülkiyet/yol durumuna en uygun, sonra en az zarar görecek komşudan istenir.",
      "Geçit hakkı her durumda genel yola geometrik olarak en kısa mesafedeki komşuya karşı açılır; zarar miktarı dikkate alınmaz.",
      "Zorunlu geçit hakkı tapu kütüğüne tescil edilmeksizin yalnızca mahkeme kararının tebliğiyle kişisel hak olarak doğar.",
      "Yalnızca tarım arazileri için istenebilir; imar parsellerinde zorunlu geçit hakkı tanınmaz."
    ],
    "ans": 1,
    "exp": "TMK m.747 uyarınca genel yola yeterli geçidi bulunmayan malik, tam bir bedel karşılığında zorunlu geçit hakkı isteyebilir. Bu hak önce önceki mülkiyet ve yol durumuna göre en uygun düşen, daha sonra ise bundan en az zarar görecek komşuya karşı kullanılır ve tapuya tescil edilir.",
    "wrongExps": [
      "Zorunlu geçit hakkı bedelsiz değil, tam bir bedel (denkleştirme bedeli) karşılığında kurulur.",
      null,
      "Yalnızca geometrik kısalık değil, önceki mülkiyet/yol durumu ve en az zarar görme ilkesi esastır.",
      "Zorunlu geçit bir eşyaya bağlı irtifak hakkı olup tapu kütüğüne tescil edilir.",
      "Zorunlu geçit hakkı arazi niteliğine bakılmaksızın yeterli yolu olmayan tüm taşınmazlar için istenebilir."
    ],
    "tip": "Zorunlu geçit (m.747): Tam bedel + önce önceki mülkiyet/yol durumuna en uygun komşu + sonra en az zarar görecek komşu.",
    "lawRef": "4721 sayılı TMK m.747",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "4721 sayılı Türk Medeni Kanunu"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch2_zorunlugecit",
    "groupId": "k_ch2_zorunlugecit",
    "pastPattern": true,
    "origin": "batch_1"
  },
  {
    "id": "b1_35",
    "ch": 2,
    "subtopic": "Taşınmaz Mülkiyeti ve Kazanımı",
    "diff": "orta",
    "type": "vaka",
    "q": "Komşu parseldeki büyük ceviz ağacının kökleri ve dalları, Murat Bey'in bahçesine taşarak duvarına ve sebze tarhlarına zarar vermektedir. Murat Bey, komşusuna uygun bir süre vererek bunları kesmesini istemiş ancak komşusu hareketsiz kalmıştır. TMK m.740 uyarınca Murat Bey'in hakları nelerdir?",
    "opts": [
      "Kök ve dalları kendisi kesip kendi mülkiyetine geçirebilir.",
      "Yalnızca belediyeye başvurabilir; komşu ağacın dallarına hiçbir hâlde müdahale edemez.",
      "Dalları kesebilir ancak kökleri kesmesi yasaktır; kökler için mutlaka sulh mahkemesinden karar gerekir.",
      "Sadece taşan dallardaki meyveleri toplayabilir; dalları kesme hakkı yoktur.",
      "Ağacın tamamının kökünden sökülmesini kendiliğinden gerçekleştirebilir."
    ],
    "ans": 0,
    "exp": "TMK m.740 uyarınca komşunun arazisine taşarak zarar veren dal ve kökler, komşunun istemi üzerine uygun bir süre içinde kaldırılmazsa, komşu bu dal ve kökleri kesip kendi mülkiyetine geçirebilir.",
    "wrongExps": [
      null,
      "Uygun süre verilip kaldırılmadığında kanun doğrudan komşuya kesip mülkiyetine geçirme yetkisi tanır.",
      "TMK m.740 hem dalları hem kökleri birlikte kapsar; kökler için ayrı bir yasak yoktur.",
      "Ekim/dikim yapılmış veya yapı bulunan araziye taşan dalların meyvelerine katlanma varsa meyve hakkı doğar; zarar veren dalı kesme hakkı ayrıca mevcuttur.",
      "Komşunun hakkı yalnızca kendi arazisine taşan dal ve köklerle sınırlıdır; ağacın tamamını sökemez."
    ],
    "tip": "TMK m.740: Zarar veren taşan kök ve dallar uygun sürede kaldırılmazsa → komşu kesip mülkiyetine geçirebilir.",
    "lawRef": "4721 sayılı TMK m.740",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "4721 sayılı Türk Medeni Kanunu"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch2_komsuluk",
    "groupId": "k_ch2_komsuluk",
    "pastPattern": false,
    "origin": "batch_1"
  },
  {
    "id": "b1_36",
    "ch": 2,
    "subtopic": "Taşınmaz Mülkiyeti ve Kazanımı",
    "diff": "orta",
    "type": "olumsuz",
    "q": "4721 sayılı Türk Medeni Kanunu m.737–738 kapsamında komşuluk hukukundan doğan ödevlere ilişkin aşağıdaki ifadelerden hangisi yanlıştır?",
    "opts": [
      "Taşınmaz maliki, mülkiyet hakkını kullanırken komşularını olumsuz etkileyen aşırı duman, koku, gürültü ve sarsıntıdan kaçınmakla yükümlüdür.",
      "Taşkınlığın hoşgörü sınırını aşıp aşmadığı değerlendirilirken taşınmazın durumu, niteliği ve yerel âdet göz önünde bulundurulur.",
      "Malik, kazı ve yapı yaparken komşu taşınmazların toprağını sarsarak veya mevcut yapıları tehlikeye düşürerek zarar veremez.",
      "Komşuluk hukuku kurallarına aykırı yapı nedeniyle zarar gören komşu, yapının kaldırılmasını veya eski hâle getirilmesini isteyebilir.",
      "Taşkınlık idari ruhsatlı bir işletmeden kaynaklanıyorsa, komşunun hiçbir şekilde tazminat veya önlem talep etme hakkı yoktur."
    ],
    "ans": 4,
    "exp": "İdari ruhsat (işyeri açma veya yapı ruhsatı) bulunması, komşuluk hukukundan doğan taşkınlık sorumluluğunu (TMK m.730, m.737) ortadan kaldırmaz. Ruhsatlı bir tesis dahi hoşgörü sınırını aşan duman, koku, gürültü veya sarsıntıyla zarar veriyorsa komşu önlem ve tazminat isteyebilir.",
    "wrongExps": [
      "TMK m.737/II duman, buğu, kurum, toz, koku, gürültü ve sarsıntı şeklindeki taşkınlıkları açıkça yasaklar.",
      "Hoşgörü sınırı, taşınmazın konumu, niteliği ve yerel âdete göre belirlenir (m.737/II).",
      "Kazı ve yapılarda komşu toprağı sarsmama ve yapıları tehlikeye düşürmeme yükümlülüğü m.738'de düzenlenmiştir.",
      "TMK m.730 uyarınca taşkınlık sonucu zarar gören veya tehlikeyle karşılaşan kimse eski hâle getirme ve önlem isteyebilir.",
      null
    ],
    "tip": "İdari ruhsat komşuluk hukuku sorumluluğunu (m.730/737) kaldırmaz; kusursuz sorumluluk geçerlidir.",
    "lawRef": "4721 sayılı TMK m.730, m.737, m.738",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "4721 sayılı Türk Medeni Kanunu"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch2_taskinlik",
    "groupId": "k_ch2_taskinlik",
    "pastPattern": false,
    "origin": "batch_1"
  },
  {
    "id": "b1_37",
    "ch": 2,
    "subtopic": "Paylı ve Elbirliği Mülkiyet",
    "diff": "orta",
    "type": "istisna",
    "q": "4721 sayılı Türk Medeni Kanunu m.732–733 uyarınca paylı mülkiyete tabi bir taşınmazda yasal önalım (şufa) hakkı aşağıdaki işlemlerden hangisinde kullanılabilir?",
    "opts": [
      "Bir paydaşın payının icra dairesi aracılığıyla cebri artırma yoluyla üçüncü kişiye satılması",
      "Bir paydaşın payını diğer bir paydaşa satması",
      "Bir paydaşın payını üçüncü bir kişiye bağışlaması",
      "Bir paydaşın payını paydaş olmayan üçüncü bir kişiye satış sözleşmesiyle devretmesi",
      "Bir paydaşın payının miras yoluyla yasal mirasçılarına geçmesi"
    ],
    "ans": 3,
    "exp": "TMK m.732 uyarınca yasal önalım hakkı yalnızca paylı mülkiyette bir paydaşın payını tamamen veya kısmen üçüncü bir kişiye satması hâlinde doğar. Cebri artırmayla satışta (m.733/I), paydaşa satışta, bağışta ve miras intikalinde yasal önalım hakkı kullanılmaz.",
    "wrongExps": [
      "TMK m.733/I uyarınca cebri artırmayla satışlarda önalım hakkı kullanılamaz.",
      "Paydaşa yapılan satışta yabancılaşma olmadığından diğer paydaşların önalım hakkı doğmaz.",
      "Bağışlama (ivazsız devir) satış niteliğinde olmadığı için önalım hakkına konu olmaz.",
      null,
      "Miras yoluyla geçiş bir satış işlemi değildir; önalım hakkı doğurmaz."
    ],
    "tip": "Yasal önalım (şufa): SADECE payın 3. kişiye SATIŞINDA doğar (cebri icra, paydaşa satış, bağış, mirasta YOK).",
    "lawRef": "4721 sayılı TMK m.732, m.733",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "4721 sayılı Türk Medeni Kanunu"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch2_onalim_kapsam",
    "groupId": "k_ch2_onalim_kapsam",
    "pastPattern": true,
    "origin": "batch_1"
  },
  {
    "id": "b1_38",
    "ch": 2,
    "subtopic": "Paylı ve Elbirliği Mülkiyet",
    "diff": "zor",
    "type": "vaka",
    "q": "Paylı mülkiyetteki bir tarlanın 1/3 paydaşı olan Ali Bey, payını 15 Ocak 2025 tarihinde üçüncü kişi Can Bey'e satmış ve tapuda devretmiştir. Satış, diğer paydaş Veli Bey'e noter aracılığıyla bildirilmemiştir; ancak Veli Bey satışı 10 Şubat 2025'te köy kahvesinde öğrenmiştir. TMK m.733 uyarınca Veli Bey yasal önalım davasını en geç hangi tarihe kadar ve kime karşı açmalıdır?",
    "opts": [
      "10 Mayıs 2025 tarihine kadar — Satıcı Ali Bey'e karşı",
      "15 Nisan 2025 tarihine kadar — Alıcı Can Bey'e karşı",
      "15 Ocak 2027 tarihine kadar — Alıcı Can Bey'e karşı",
      "15 Ocak 2027 tarihine kadar — Satıcı Ali Bey'e karşı",
      "10 Şubat 2026 tarihine kadar — Tapu Müdürlüğüne karşı"
    ],
    "ans": 2,
    "exp": "TMK m.733/III–IV uyarınca 3 aylık hak düşürücü süre ancak satışın alıcı veya satıcı tarafından NOTER aracılığıyla bildirilmesiyle başlar; haricen (köy kahvesinde) öğrenme 3 aylık süreyi başlatmaz. Bildirim yapılmadığı için her hâlde satış tarihinden itibaren 2 yıllık üst süre (15 Ocak 2027) geçerlidir ve dava m.734 gereği ALICIYA karşı açılır.",
    "wrongExps": [
      "Haricen öğrenme 3 aylık süreyi başlatmaz ve dava satıcıya değil alıcıya karşı açılır.",
      "Noter bildirimi yapılmadığı için satıştan itibaren 3 aylık süre işlemez.",
      null,
      "2 yıllık süre doğrudur ancak yasal önalım davası satıcıya değil, alıcıya karşı açılır (m.734).",
      "1 yıllık bir süre yoktur ve davalı Tapu Müdürlüğü değil alıcıdır."
    ],
    "tip": "Önalım süre tuzağı: 3 ay sadece NOTER bildirimiyle başlar (haricen öğrenme başlatmaz!); her hâlde 2 yıl + davalı ALICI.",
    "lawRef": "4721 sayılı TMK m.733, m.734",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "4721 sayılı Türk Medeni Kanunu"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch2_onalim_sure",
    "groupId": "k_ch2_onalim_sure",
    "pastPattern": true,
    "origin": "batch_1"
  },
  {
    "id": "b1_39",
    "ch": 2,
    "subtopic": "Paylı ve Elbirliği Mülkiyet",
    "diff": "zor",
    "type": "karsilastirma",
    "q": "4721 sayılı Türk Medeni Kanunu m.733/II uyarınca yasal önalım hakkından (I) genel olarak feragat edilmesi ile (II) belirli bir satışta vazgeçilmesi için aranan şekil şartları aşağıdakilerden hangisinde doğru eşleştirilmiştir?",
    "opts": [
      "Genel feragat: Adi yazılı şekil — Belirli satışta vazgeçme: Sözlü beyan",
      "Her ikisi de yalnızca tapuda resmî senetle yapılabilir",
      "Genel feragat: Noter ihtarı — Belirli satışta vazgeçme: Resmî şekil ve tapuya şerh",
      "Genel feragat: Resmî şekil ve tapuya şerh — Belirli satışta vazgeçme: Yazılı şekil",
      "Her ikisi de adi yazılı sözleşmeyle geçerli olur"
    ],
    "ans": 3,
    "exp": "TMK m.733/II uyarınca önalım hakkından (genel olarak) feragatin resmî şekilde yapılması ve tapu kütüğüne şerh verilmesi gerekir. Belirli bir satışta önalım hakkını kullanmaktan vazgeçme ise yazılı şekle tabidir ve satıştan önce veya sonra yapılabilir.",
    "wrongExps": [
      "Genel feragat adi yazılı olamaz; belirli satışta vazgeçme ise sözlü değil yazılı olmalıdır.",
      "Belirli bir satışta vazgeçme için resmî şekil ve tapuya şerh aranmaz, yazılı şekil yeterlidir.",
      "Şekil şartları ters verilmiştir; resmî şekil ve şerh genel feragat içindir.",
      null,
      "Genel feragat adi yazılı sözleşmeyle geçerli olmaz, resmî şekil ve tapuya şerh zorunludur."
    ],
    "tip": "Önalım feragati: Genel feragat = Resmî şekil + Tapuya şerh; Belirli satışta vazgeçme = Yazılı şekil.",
    "lawRef": "4721 sayılı TMK m.733/II",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "4721 sayılı Türk Medeni Kanunu"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch2_onalim_feragat",
    "groupId": "k_ch2_onalim_feragat",
    "pastPattern": true,
    "origin": "batch_1"
  },
  {
    "id": "b1_40",
    "ch": 2,
    "subtopic": "Paylı ve Elbirliği Mülkiyet",
    "diff": "orta",
    "type": "karsilastirma",
    "q": "4721 sayılı Türk Medeni Kanunu m.690–692 uyarınca paylı mülkiyette yönetim ve tasarruf işleri için aranan karar yeter sayıları aşağıdakilerden hangisinde doğru eşleştirilmiştir?",
    "opts": [
      "Olağan yönetim: Tek başına — Önemli yönetim: Pay ve paydaş çoğunluğu — Olağanüstü yönetim/tasarruf: Oybirliği",
      "Olağan yönetim: Paydaş çoğunluğu — Önemli yönetim: Pay çoğunluğu — Olağanüstü yönetim: 4/5 çoğunluk",
      "Olağan yönetim: Tek başına — Önemli yönetim: Yalnızca pay çoğunluğu — Olağanüstü yönetim: Pay ve paydaş çoğunluğu",
      "Olağan yönetim: Pay çoğunluğu — Önemli yönetim: Oybirliği — Olağanüstü yönetim: Oybirliği",
      "Olağan yönetim: Tek başına — Önemli yönetim: 2/3 çoğunluk — Olağanüstü yönetim: Oybirliği"
    ],
    "ans": 0,
    "exp": "TMK m.690'a göre olağan yönetim işlerini paydaşlardan her biri tek başına yapabilir. m.691'e göre önemli yönetim işleri için pay ve paydaş çoğunluğu gerekir. m.692'ye göre olağanüstü yönetim işleri ve taşınmazın tamamı üzerindeki tasarruflar oybirliği gerektirir.",
    "wrongExps": [
      null,
      "Olağan yönetim için çoğunluk aranmaz ve olağanüstü işler 4/5 değil oybirliğine tabidir.",
      "Önemli yönetim için yalnız pay çoğunluğu yetmez, paydaş (sayı) çoğunluğu da gerekir; olağanüstü işler oybirliğidir.",
      "Olağan yönetim tek başına yapılır; önemli yönetim oybirliği değil pay ve paydaş çoğunluğu ister.",
      "Önemli yönetim için 2/3 değil, pay ve paydaş çoğunluğu (%50+1) aranır."
    ],
    "tip": "Paylı mülkiyet üçlüsü: Olağan = 1 kişi; Önemli = Pay + Paydaş çoğunluğu; Olağanüstü/Tasarruf = Oybirliği.",
    "lawRef": "4721 sayılı TMK m.690, m.691, m.692",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "4721 sayılı Türk Medeni Kanunu"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch2_payli_yonetim",
    "groupId": "k_ch2_payli_yonetim",
    "pastPattern": true,
    "origin": "batch_1"
  },
  {
    "id": "b1_41",
    "ch": 2,
    "subtopic": "Paylı ve Elbirliği Mülkiyet",
    "diff": "zor",
    "type": "vaka",
    "q": "Paylı mülkiyete tabi bir iş hanında 4 paydaş bulunmaktadır: A (%40), B (%25), C (%20), D (%15). Bu iş hanının tamamının bir kiracıya kiralanması kararı için aşağıdaki paydaş gruplarından hangisinin olumlu oyu TMK m.691 uyarınca yeterlidir?",
    "opts": [
      "A ve B (%65 pay, 2 paydaş)",
      "A ve C (%60 pay, 2 paydaş)",
      "B, C ve D (%60 pay, 3 paydaş)",
      "A ve D (%55 pay, 2 paydaş)",
      "Yalnızca A, B, C ve D'nin oybirliği (%100 pay, 4 paydaş)"
    ],
    "ans": 2,
    "exp": "Kira sözleşmesi yapılması önemli yönetim işidir (TMK m.691) ve hem PAY çoğunluğunu (>%50) hem de PAYDAŞ çoğunluğunu (4 paydaştan en az 3'ü) birlikte gerektirir. B, C ve D toplam %60 paya ve 3/4 paydaş sayısına sahip oldukları için karar yeter sayısını sağlarlar.",
    "wrongExps": [
      "A ve B'nin payı %65 olsa da 4 paydaştan yalnızca 2'sidir; paydaş çoğunluğu (en az 3) sağlanmamıştır.",
      "A ve C'nin sayısı 2/4 olduğu için paydaş çoğunluğu oluşmamıştır.",
      null,
      "A ve D yalnızca 2 paydaştır; paydaş çoğunluğu sağlanamaz.",
      "Kira sözleşmesi olağanüstü değil önemli yönetim işidir; oybirliği gerekmez."
    ],
    "tip": "Önemli yönetim (kira, tarım değişimi, olağanüstü onarım) = Hem PAY (>%50) hem PAYDAŞ (>n/2) çoğunluğu!",
    "lawRef": "4721 sayılı TMK m.691",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "4721 sayılı Türk Medeni Kanunu"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch2_payli_kira",
    "groupId": "k_ch2_payli_kira",
    "pastPattern": true,
    "origin": "batch_1"
  },
  {
    "id": "b1_42",
    "ch": 2,
    "subtopic": "Paylı ve Elbirliği Mülkiyet",
    "diff": "zor",
    "type": "coklu",
    "q": "4721 sayılı Türk Medeni Kanunu m.692 uyarınca paylı mülkiyette aşağıdaki işlemlerden hangileri aksine anlaşma olmadıkça bütün paydaşların OYBİRLİĞİNİ gerektirir?\nI. Paylı taşınmazın özgülendiği tarım amacının değiştirilerek üzerine otel inşa edilmesi\nII. Paylı taşınmazın tamamının üzerinde banka lehine ipotek tesis edilmesi\nIII. Paylı taşınmazdaki bozuk su tesisatının acilen tamir ettirilmesi\nIV. Paylı taşınmazın tamamının üçüncü bir kişiye satılması",
    "opts": [
      "I ve II",
      "II ve IV",
      "I, II ve III",
      "I, II ve IV",
      "I, II, III ve IV"
    ],
    "ans": 3,
    "exp": "TMK m.692 uyarınca paylı malın özgülendiği amacın değiştirilmesi (I), taşınmazın tamamı üzerinde ipotek/irtifak kurulması (II) ve taşınmazın tamamının devri (IV) olağanüstü yönetim ve tasarruf işleri olup oybirliği gerektirir. Bozuk su tesisatının tamiri (III) ise olağan/ivedi yönetim işi olup tek başına yapılabilir.",
    "wrongExps": [
      "Taşınmazın tamamının satılması (IV) da açıkça oybirliği gerektiren tasarruf işlemidir.",
      "Taşınmazın özgülendiği amacın değiştirilmesi (I) de m.692 uyarınca oybirliğine tabidir.",
      "Acil su tesisatı tamiri (III) olağan yönetim işidir; oybirliği aranmaz.",
      null,
      "III. öncüldeki küçük/acil onarım her paydaşça tek başına yapılabilir."
    ],
    "tip": "Oybirliği (m.692): Amaç değişikliği + Yapı işleri (olağan sınırı aşan) + Tamamının devri/rehni/irtifakı.",
    "lawRef": "4721 sayılı TMK m.690, m.692",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "4721 sayılı Türk Medeni Kanunu"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch2_oybirligi692",
    "groupId": "k_ch2_oybirligi692",
    "pastPattern": true,
    "origin": "batch_1"
  },
  {
    "id": "b1_43",
    "ch": 2,
    "subtopic": "Paylı ve Elbirliği Mülkiyet",
    "diff": "orta",
    "type": "sure",
    "q": "4721 sayılı Türk Medeni Kanunu m.698 uyarınca paylı mülkiyette paylaşmayı (ortaklığın giderilmesini) isteme hakkı, hukuki bir işlemle (paylaşmama sözleşmesiyle) en fazla ne kadar süreyle sınırlandırılabilir ve bu sözleşmenin şekil şartı nedir?",
    "opts": [
      "En fazla 5 yıl — Adi yazılı şekil",
      "En fazla 10 yıl — Adi yazılı şekil ve noter onayı",
      "En fazla 20 yıl — Resmî şekil",
      "Süresiz — Tapuya beyanlar hanesine kayıt",
      "En fazla 10 yıl — Resmî şekil ve tapu kütüğüne şerh"
    ],
    "ans": 4,
    "exp": "TMK m.698/II uyarınca paylaşmayı isteme hakkı hukuki bir işlemle en fazla 10 yıllık süre ile sınırlandırılabilir. Taşınmazlarda paylı mülkiyetin devamına ilişkin sözleşmeler resmî şekle bağlıdır ve tapu kütüğüne şerh verilebilir.",
    "wrongExps": [
      "Azami süre 5 yıl değil 10 yıldır ve taşınmazlarda resmî şekil şarttır.",
      "Taşınmazlarda adi yazılı şekil yeterli değildir; resmî şekil aranır.",
      "Azami sınır 20 yıl değil, 10 yıldır.",
      "Paylaşmama sözleşmesi süresiz yapılamaz; en fazla 10 yıl geçerlidir.",
      null
    ],
    "tip": "Paylaşmama sözleşmesi (m.698): En fazla 10 YIL + Taşınmazda Resmî şekil + Tapuya şerh.",
    "lawRef": "4721 sayılı TMK m.698",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "4721 sayılı Türk Medeni Kanunu"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch2_paylasmama",
    "groupId": "k_ch2_paylasmama",
    "pastPattern": true,
    "origin": "batch_1"
  },
  {
    "id": "b1_44",
    "ch": 2,
    "subtopic": "Paylı ve Elbirliği Mülkiyet",
    "diff": "zor",
    "type": "olumsuz",
    "q": "4721 sayılı Türk Medeni Kanunu m.698–699 uyarınca paylı mülkiyette paylaşma (ortaklığın giderilmesi / izale-i şüyu) davasına ilişkin aşağıdaki ifadelerden hangisi yanlıştır?",
    "opts": [
      "Paylı mal sürekli bir amaca özgülenmişse paylaşma istenemez.",
      "Uygun olmayan bir zamanda (örneğin piyasanın olağanüstü çöktüğü dönemde) paylaşma isteminde bulunulamaz.",
      "Paylaşma biçiminde anlaşma olmazsa hâkim öncelikle malın aynen bölüşülmesine, bu önemli değer kaybına yol açıyorsa satış yoluyla paylaşmaya karar verir.",
      "Satışın yalnızca paydaşlar arasında artırmayla yapılmasına karar verilebilmesi için bütün paydaşların rızası gerekir.",
      "Paylaşma davası açabilmek için paydaşların en az yarısının birlikte dava açması zorunludur."
    ],
    "ans": 4,
    "exp": "TMK m.698/I uyarınca hukuki bir işlem gereğince veya paylı malın sürekli bir amaca özgülenmiş olması sebebiyle paylı mülkiyeti devam ettirme yükümlülüğü bulunmadıkça, paydaşlardan HER BİRİ tek başına malın paylaşılmasını isteyebilir; paydaşların yarısının birlikte dava açması aranmaz.",
    "wrongExps": [
      "Sürekli amaca özgüleme (örneğin ortak geçit, kat mülkiyeti ortak yeri) paylaşma istemini engeller.",
      "TMK m.698/son uyarınca uygun olmayan zamanda paylaşma isteminde bulunulamaz.",
      "TMK m.699 uyarınca aynen taksim esas, değer kaybı varsa açık artırmayla satış ikincildir.",
      "Satışın yalnızca paydaşlar arasında yapılması için bütün paydaşların rızası şarttır (m.699/son).",
      null
    ],
    "tip": "İzale-i şüyu (m.698-699): Tek paydaş bile açabilir; paydaşlar arası satış için OYBİRLİĞİ şarttır.",
    "lawRef": "4721 sayılı TMK m.698, m.699",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "4721 sayılı Türk Medeni Kanunu"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch2_izale",
    "groupId": "k_ch2_izale",
    "pastPattern": true,
    "origin": "batch_1"
  },
  {
    "id": "b1_45",
    "ch": 2,
    "subtopic": "Paylı ve Elbirliği Mülkiyet",
    "diff": "zor",
    "type": "vaka",
    "q": "Paylı mülkiyete tabi bir apartmanda 5 paydaştan biri olan Sinan Bey, ortak giderlere sürekli katılmamakta ve diğer paydaşların kullanımını kasten engellemektedir. Diğer 4 paydaş Sinan Bey'i paydaşlıktan çıkarmak istemektedir. TMK m.696 uyarınca bu davanın açılabilmesi için hangi karar yeter sayısı gereklidir?",
    "opts": [
      "Pay ve paydaş çoğunluğu ile karar alınarak dava açılır.",
      "Diğer paydaşların tamamının oybirliği ile karar alınması şarttır.",
      "Herhangi bir paydaş tek başına paydaşlıktan çıkarma davası açabilir.",
      "Yalnızca en büyük paya sahip paydaşın başvurusu yeterlidir.",
      "Paylı mülkiyette paydaşlıktan çıkarma kurumu yoktur; yalnızca ortaklığın giderilmesi istenebilir."
    ],
    "ans": 0,
    "exp": "TMK m.696/I–II uyarınca kendi tutum ve davranışlarıyla diğer paydaşlara karşı yükümlülüklerini ağır biçimde çiğneyen paydaşın çıkarılması için dava açılması, aksi kararlaştırılmamışsa pay ve paydaş çoğunluğu ile karar verilmesine bağlıdır.",
    "wrongExps": [
      null,
      "Paydaşlıktan çıkarma davası için oybirliği değil, pay ve paydaş çoğunluğu yeterlidir.",
      "Tek bir paydaş tek başına paydaşlıktan çıkarma davası açamaz; çoğunluk kararı gerekir.",
      "Pay çoğunluğu tek başına yetmez, paydaş çoğunluğu da aranır.",
      "TMK m.696 'Paydaşlıktan çıkarma' kurumunu açıkça düzenlemektedir."
    ],
    "tip": "Paydaşlıktan çıkarma (m.696): Pay + paydaş çoğunluğuyla dava → hâkim payın değerini belirleyip diğer paydaşlara devreder.",
    "lawRef": "4721 sayılı TMK m.696",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "4721 sayılı Türk Medeni Kanunu"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch2_paydas_cikarma",
    "groupId": "k_ch2_paydas_cikarma",
    "pastPattern": true,
    "origin": "batch_1"
  },
  {
    "id": "b1_46",
    "ch": 2,
    "subtopic": "Paylı ve Elbirliği Mülkiyet",
    "diff": "kolay",
    "type": "olumsuz",
    "q": "4721 sayılı Türk Medeni Kanunu m.701–703 uyarınca elbirliği (iştirak hâlinde) mülkiyete ilişkin aşağıdaki ifadelerden hangisi yanlıştır?",
    "opts": [
      "Elbirliği mülkiyeti yalnızca kanun veya kanunda öngörülen sözleşmeler uyarınca oluşan topluluklarda doğar.",
      "Elbirliği mülkiyetinde ortakların belirlenmiş payları yoktur; her birinin hakkı ortaklığa giren malların tamamına yaygındır.",
      "Ortaklardan her biri kendi payını tek başına üçüncü bir kişiye satarak ortaklıktan ayrılabilir.",
      "Kanunda veya sözleşmede aksine hüküm bulunmadıkça yönetim ve tasarruf kararları ortakların oybirliği ile alınır.",
      "Ortaklardan her biri, topluluğa giren hakların korunmasını sağlayabilir ve bu korumadan bütün ortaklar yararlanır."
    ],
    "ans": 2,
    "exp": "TMK m.701/II ve m.702 uyarınca elbirliği mülkiyetinde ortakların belirlenmiş payları bulunmadığından, ortaklardan biri tek başına payını üçüncü kişiye devredemez veya üzerinde tasarrufta bulunamaz.",
    "wrongExps": [
      "Elbirliği mülkiyeti sınırlı sayıdadır; sadece kanun veya kanunda öngörülen sözleşmelerle (miras, adi ortaklık vb.) doğar.",
      "Ortakların belirlenmiş payı yoktur; hak malın tamamına yaygındır (m.701/II).",
      null,
      "Elbirliği mülkiyetinde yönetim ve tasarruf işlemlerinde kural oybirliğidir (m.702/II).",
      "TMK m.702/son uyarınca her ortak tek başına ortak hakların korunmasını sağlayabilir."
    ],
    "tip": "Elbirliği mülkiyet: Belirlenmiş pay YOK + Pay devri YOK + Kural OYBİRLİĞİ (koruma işlemleri hariç).",
    "lawRef": "4721 sayılı TMK m.701, m.702",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "4721 sayılı Türk Medeni Kanunu"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch2_elbirligi",
    "groupId": "k_ch2_elbirligi",
    "pastPattern": true,
    "origin": "batch_1"
  },
  {
    "id": "b1_47",
    "ch": 2,
    "subtopic": "Paylı ve Elbirliği Mülkiyet",
    "diff": "orta",
    "type": "karsilastirma",
    "q": "4721 sayılı Türk Medeni Kanunu uyarınca paylı mülkiyet ile elbirliği mülkiyeti arasındaki temel farklara ilişkin aşağıdakilerden hangisi doğrudur?",
    "opts": [
      "Paylı mülkiyette ortakların belirlenmiş payları yoktur; elbirliği mülkiyetinde paylar tapuda kesirli gösterilir.",
      "Paylı mülkiyette yasal önalım hakkı vardır; elbirliği mülkiyetinde bağımsız pay devri olmadığından yasal önalım hakkı uygulanmaz.",
      "Elbirliği mülkiyetinde ortaklar olağan yönetim işlerini tek başına yapabilir; paylı mülkiyette oybirliği gerekir.",
      "Paylı mülkiyet yalnızca kanunla doğar; elbirliği mülkiyeti serbest iradeyle her türlü sözleşmeyle kurulabilir.",
      "Elbirliği mülkiyeti hiçbir şekilde paylı mülkiyete dönüştürülemez."
    ],
    "ans": 1,
    "exp": "Paylı mülkiyette belirlenmiş paylar serbestçe devredilebildiği için 3. kişiye satışta yasal önalım hakkı (m.732) doğar. Elbirliği mülkiyetinde ise belirlenmiş pay ve tek başına pay devri olmadığından yasal önalım hakkı söz konusu değildir.",
    "wrongExps": [
      "Tam tersidir: Belirlenmiş paylar paylı mülkiyette vardır, elbirliği mülkiyetinde yoktur.",
      null,
      "Olağan yönetim işlerini tek başına yapma yetkisi paylı mülkiyette vardır; elbirliğinde kural oybirliğidir.",
      "Kanunda öngörülen hâllerle sınırlı olan elbirliği mülkiyetidir; paylı mülkiyet serbestçe kurulabilir.",
      "TMK m.703 ve m.644 uyarınca elbirliği mülkiyeti paylı mülkiyete dönüştürülebilir."
    ],
    "tip": "Yasal önalım hakkı YALNIZCA paylı mülkiyette vardır; elbirliği mülkiyetinde pay devri olmadığından uygulanmaz.",
    "lawRef": "4721 sayılı TMK m.688, m.701, m.703, m.732",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "4721 sayılı Türk Medeni Kanunu"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch2_payli_elbirligi_fark",
    "groupId": "k_ch2_payli_elbirligi_fark",
    "pastPattern": true,
    "origin": "batch_1"
  },
  {
    "id": "b1_48",
    "ch": 2,
    "subtopic": "Paylı ve Elbirliği Mülkiyet",
    "diff": "zor",
    "type": "vaka",
    "q": "Miras ortaklığı nedeniyle elbirliği mülkiyetine tabi olan bir tarlaya üçüncü bir kişi haksız olarak girerek ürün ekmiştir. Dört mirasçıdan üçü yurt dışında olduğu için ulaşılamamaktadır. Türkiye'deki tek mirasçı olan Deniz Bey, TMK m.702/son uyarınca haksız el atmanın önlenmesi davasını tek başına açabilir mi?",
    "opts": [
      "Hayır, elbirliği mülkiyetinde dava açmak da tasarruf işlemi olduğundan mutlaka 4 mirasçının oybirliği gerekir.",
      "Hayır, en az 3 mirasçının birlikte dava açması şarttır.",
      "Evet, ancak yalnızca kendi miras payı oranında el atmanın önlenmesini isteyebilir.",
      "Evet, ortaklardan her biri topluluğa giren hakların korunmasını tek başına sağlayabilir ve bu korumadan bütün ortaklar yararlanır.",
      "Hayır, önce elbirliği mülkiyetinin paylı mülkiyete çevrilmesi zorunludur."
    ],
    "ans": 3,
    "exp": "TMK m.702/son uyarınca elbirliği mülkiyetinde ortaklardan her biri, topluluğa giren hakların korunmasını (örneğin üçüncü kişiye karşı el atmanın önlenmesi davasını) tek başına sağlayabilir ve bu korumadan bütün ortaklar yararlanır.",
    "wrongExps": [
      "Hakların korunmasına yönelik davalar oybirliği kuralının açık istisnasıdır (m.702/son).",
      "Elbirliği mülkiyetinde 3/4 gibi bir çoğunluk kuralı yoktur; koruma davası tek ortakça açılabilir.",
      "Elbirliğinde belirlenmiş pay olmadığından koruma taşınmazın tamamı için istenir ve tüm ortaklar yararlanır.",
      null,
      "Koruma davası açmak için paylı mülkiyete dönüştürme ön şartı aranmaz."
    ],
    "tip": "Elbirliğinde oybirliğinin en önemli istisnası (m.702/son): Her ortak tek başına HAKLARIN KORUNMASINI sağlayabilir.",
    "lawRef": "4721 sayılı TMK m.702/son",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "4721 sayılı Türk Medeni Kanunu"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch2_elbirligi_koruma",
    "groupId": "k_ch2_elbirligi_koruma",
    "pastPattern": true,
    "origin": "batch_1"
  },
  {
    "id": "b1_49",
    "ch": 4,
    "subtopic": "Göçmen ve İskân Kavramları",
    "diff": "kolay",
    "type": "karsilastirma",
    "q": "5543 sayılı İskân Kanunu m.3 uyarınca Türkiye'ye yerleşmek amacıyla dışarıdan gelen ancak Devletten iskân yardımı istememek şartıyla kabul edilen göçmen türü aşağıdakilerden hangisidir?",
    "opts": [
      "İskânlı göçmen",
      "Toplu göçmen",
      "Serbest göçmen",
      "Münferit iskânlı göçmen",
      "Göçebe iskân hak sahibi"
    ],
    "ans": 2,
    "exp": "5543 sayılı İskân Kanunu m.3 uyarınca Türk soyundan ve Türk kültürüne bağlı olup yerleşmek amacıyla tek başına veya toplu hâlde Türkiye'ye gelip Devletten iskân yardımı istememek şartıyla kabul edilenlere 'serbest göçmen' denir.",
    "wrongExps": [
      "İskânlı göçmen, Devletten özel kanunlarla getirilen ve iskân yardımı talep eden göçmendir.",
      "Toplu göçmen, iki ülke arasındaki anlaşmaya göre toplu olarak gelen göçmendir.",
      null,
      "Münferit göçmen tek veya ailece gelen kişidir; yardım istememe niteliği serbest göçmeni tanımlar.",
      "Göçebeler yurt içinde sabit yerleşimi olmayan Türk vatandaşlarıdır, göçmen değildir."
    ],
    "tip": "Devletten iskân yardımı istemeyen = SERBEST göçmen; yardım isteyen = İSKÂNLI göçmen.",
    "lawRef": "5543 sayılı İskân Kanunu m.3",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "5543 sayılı İskân Kanunu"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch4_gocmen",
    "groupId": "k_ch4_gocmen",
    "pastPattern": true,
    "origin": "batch_1"
  },
  {
    "id": "b1_50",
    "ch": 4,
    "subtopic": "Göçmen ve İskân Kavramları",
    "diff": "orta",
    "type": "merci",
    "q": "5543 sayılı İskân Kanunu m.7–8 uyarınca göçmen olarak kabul edilenlerin Türk vatandaşlığına alınmasına karar veren merci ve geçici kimlik yerine geçen Göçmen Belgesinin geçerlilik süresi aşağıdakilerden hangisinde doğru verilmiştir?",
    "opts": [
      "Cumhurbaşkanı — 2 yıl",
      "İçişleri Bakanlığı — 1 yıl",
      "Çevre, Şehircilik ve İklim Değişikliği Bakanlığı — 3 yıl",
      "Valilik — 2 yıl",
      "TBMM — 5 yıl"
    ],
    "ans": 0,
    "exp": "5543 sayılı İskân Kanunu m.7 ve m.8 uyarınca göçmen olarak kabul edilenler gerekli işlemlerin tamamlanmasının ardından Cumhurbaşkanı kararıyla Türk vatandaşlığına alınırlar. Kendilerine verilen Göçmen Belgesi 2 yıl süreyle geçerlidir.",
    "wrongExps": [
      null,
      "Vatandaşlığa alma kararı İçişleri Bakanlığı değil Cumhurbaşkanı kararıyladır; belge süresi 1 değil 2 yıldır.",
      "Vatandaşlık mercii Çevre Bakanlığı değil Cumhurbaşkanıdır; belge süresi 3 değil 2 yıldır.",
      "Valilik vatandaşlığa alma kararı veremez.",
      "TBMM göçmen vatandaşlığı kararı almaz ve belge süresi 5 yıl değildir."
    ],
    "tip": "İskân Kanunu: Vatandaşlığa alma = CUMHURBAŞKANI kararı; Göçmen Belgesi = 2 YIL geçerli.",
    "lawRef": "5543 sayılı İskân Kanunu m.7, m.8",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "5543 sayılı İskân Kanunu"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch4_vatandaslik",
    "groupId": "k_ch4_vatandaslik",
    "pastPattern": true,
    "origin": "batch_1"
  },
  {
    "id": "b1_51",
    "ch": 4,
    "subtopic": "Arazi/Arsa Temini ve Şartları",
    "diff": "zor",
    "type": "mevzuat",
    "q": "5543 sayılı İskân Kanunu m.9 ve Uygulama Yönetmeliği m.15 uyarınca iskân için arazi ve arsa temini ile bedel tespitine ilişkin aşağıdaki ifadelerden hangisi doğrudur?",
    "opts": [
      "İskân için öncelikle özel mülkiyetteki verimli tarım arazileri kamulaştırılır; Hazine arazileri en son değerlendirilir.",
      "Kıymet Takdir Komisyonu kararlarına karşı hak sahiplerinin hiçbir itiraz hakkı bulunmamaktadır.",
      "İskân amacıyla kamulaştırma yapılması kesinlikle yasaktır; yalnızca rızaen satın alma yolu kullanılabilir.",
      "Rayiç bedele hak sahiplerinin 2/3'ünden fazlası itiraz ederse 2 SPK lisanslı GDK ortalaması esas alınabilir.",
      "Belediye mücavir alanı içindeki Hazine taşınmazları hiçbir koşulda iskân amacıyla tahsis edilemez."
    ],
    "ans": 3,
    "exp": "5543 sayılı Kanun m.9 uyarınca iskân için öncelikle Hazine arazileri tahsis edilir; yeterli arazi bulunmazsa satın alma veya kamulaştırma yapılır. Uygulama Yönetmeliği m.15/3 uyarınca Kıymet Takdir Komisyonunun rayiç bedeline hak sahiplerinin 2/3'ünden fazlası itiraz ederse Bakanlık görüşüyle SPK lisanslı 2 GDK raporunun ortalaması esas alınabilir.",
    "wrongExps": [
      "Öncelik Hazine arazisindedir; özel mülkiyetin satın alınması veya kamulaştırılması ikincil yoldur.",
      "Hak sahiplerinin 2/3'ünden fazlasının itirazıyla SPK lisanslı 2 GDK ortalamasına gidilebilmesi Yönetmelikte öngörülmüştür.",
      "5543 sayılı Kanun m.9, yeterli Hazine arazisi yoksa satın alma ve kamulaştırma yetkisi tanır.",
      null,
      "Hazine taşınmazlarının iskâna tahsisi mücavir alan yasağına tabi değildir."
    ],
    "tip": "İskân kıymet takdirine >2/3 hak sahibi itirazı → Bakanlık görüşüyle 2 SPK lisanslı GDK ortalaması (Yön. m.15/3).",
    "lawRef": "5543 sayılı İskân Kanunu m.9; Uygulama Yön. m.15/3",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "5543 sayılı İskân Kanunu",
      "İskân Kanunu Uygulama Yönetmeliği"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch4_arazi_temin",
    "groupId": "k_ch4_arazi_temin",
    "pastPattern": true,
    "origin": "batch_1"
  },
  {
    "id": "b1_52",
    "ch": 4,
    "subtopic": "Hak Sahipliği ve Temlik Kısıtlamaları",
    "diff": "zor",
    "type": "vaka",
    "q": "5543 sayılı İskân Kanunu kapsamında kendisine tarımsal iskân taşınmazı temlik edilen hak sahibi Hasan Bey, temlik tarihinden 3 yıl sonra borcunun tamamını peşin olarak ödemek ve tapudaki temlik/haciz yasağı belirtmesini derhal kaldırtarak taşınmazı satmak istemektedir. 5543 sayılı Kanun m.21 uyarınca bu talep kabul edilebilir mi?",
    "opts": [
      "Evet, borç ödendiği anda temlik tarihinden kaç yıl geçtiğine bakılmaksızın belirtme derhal kaldırılır.",
      "Hayır, borç ödense dahi temlik tarihinden itibaren 10 yıl dolmadan belirtme hiçbir şekilde kaldırılamaz.",
      "Evet, ancak yalnızca valilik oluruyla ve %10 ceza ödenerek belirtme kaldırılabilir.",
      "Hayır, borç ödenmeden satılamaz ve belirtme en erken 5. yılın sonunda borcun tamamı ödenirse kaldırılır.",
      "Evet, çünkü temlik yasağı yalnızca haciz işlemlerini kapsar; rızai satışa engel değildir."
    ],
    "ans": 3,
    "exp": "5543 sayılı İskân Kanunu m.21 uyarınca bu Kanuna göre verilen taşınmazlar borç ödenmeden satılamaz, devredilemez, haczedilemez. Tapu kütüğündeki bu belirtme, en erken 5. yılın sonunda borcun tamamının ödenmiş olması şartıyla kaldırılır. Dolayısıyla 3. yılda belirtme kaldırılamaz.",
    "wrongExps": [
      "Borcun ödenmesi tek başına 5. yılın sonundan önce belirtmenin kaldırılması için yeterli değildir.",
      "Eski 10 yıllık mutlak yasak değiştirilmiştir; güncel m.21'e göre en erken 5. yıl sonunda borcun tamamı ödenirse belirtme kalkar.",
      "Valilik oluru veya %10 ceza ile 5 yıllık süre kısaltılamaz.",
      null,
      "m.21 yasağı hem rızai satış ve devri hem de haciz ve ipoteği birlikte yasaklar."
    ],
    "tip": "5543 m.21 Takyit: Borç ödenmeden satılamaz/haczedilemez + en erken 5. yılın sonunda borcun tamamı ödenirse belirtme kalkar.",
    "lawRef": "5543 sayılı İskân Kanunu m.21",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "5543 sayılı İskân Kanunu"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch4_takyit21",
    "groupId": "k_ch4_takyit21",
    "pastPattern": true,
    "origin": "batch_1"
  },
  {
    "id": "b1_53",
    "ch": 4,
    "subtopic": "Hak Sahipliği ve Temlik Kısıtlamaları",
    "diff": "zor",
    "type": "oran",
    "q": "5543 sayılı İskân Kanunu m.27 uyarınca hak sahiplerine verilen taşınmazların borçlandırma ve ödeme koşullarına ilişkin aşağıdakilerden hangisi doğrudur?",
    "opts": [
      "Borçlandırma %5 yıllık faize tabidir; ilk taksit 24. ayda başlar ve 10 yılda ödenir.",
      "Borçlandırma faizsizdir; ilk taksit 36. ayda başlar, 10 yılda ödenir ve peşin ödemede %50 indirim yapılır.",
      "Faizsizdir; 60. ayda ilk taksitle 15 yılda 15 eşit taksitte ödenir, sözleşmede peşin ödemede %65 indirim yapılır.",
      "Borçlandırma TÜFE'ye endekslidir; 5 yıl ödemesiz dönemden sonra 20 yılda ödenir.",
      "Borçlandırma faizsizdir; peşin ödeme indirimi yalnızca göçebelere %25 oranında uygulanır."
    ],
    "ans": 2,
    "exp": "5543 sayılı İskân Kanunu m.27 uyarınca taşınmaz borçlandırması faizsizdir; borçlandırmayı takip eden 60. ayda (5 yıl ödemesiz dönem sonunda) ilk taksit ödenmek üzere 15 yılda 15 eşit taksitte tahsil edilir. Sözleşme aşamasında peşin ödemede %65 indirim yapılır.",
    "wrongExps": [
      "Taşınmaz borçlandırması faizsizdir (%5 faiz arsa kredisine ilişkindir); taksitlendirme 15 yıldır.",
      "Ödemesiz dönem 36 değil 60 ay (5 yıl), taksit süresi 15 yıl ve peşin indirim oranı %65'tir.",
      null,
      "Taşınmaz borçlandırması TÜFE'ye endeksli değil faizsizdir ve 20 değil 15 yıl taksitlidir.",
      "Peşin ödeme indirimi %65'tir ve sözleşme aşamasında peşin ödeyen hak sahiplerine uygulanır."
    ],
    "tip": "5543 m.27 Borçlandırma: FAİZSİZ + 60. ayda (5 yıl sonra) ilk taksit + 15 yıl 15 eşit taksit + peşinde %65 indirim.",
    "lawRef": "5543 sayılı İskân Kanunu m.27",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "5543 sayılı İskân Kanunu"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch4_borclandirma",
    "groupId": "k_ch4_borclandirma",
    "pastPattern": true,
    "origin": "batch_1"
  },
  {
    "id": "b1_54",
    "ch": 4,
    "subtopic": "Hak Sahipliği ve Temlik Kısıtlamaları",
    "diff": "orta",
    "type": "karsilastirma",
    "q": "5543 sayılı İskân Kanunu m.18 uyarınca hak sahipliği incelemelerini yapan (I) Merkezî İskân Komisyonu ile (II) Mahallî İskân Komisyonunun karar alma yeter sayıları aşağıdakilerden hangisinde doğru verilmiştir?",
    "opts": [
      "Merkezî İskân Komisyonu: Oy birliği — Mahallî İskân Komisyonu: Oy çokluğu",
      "Her ikisi de oy çokluğu ile karar alır",
      "Her ikisi de oy birliği ile karar alır",
      "Merkezî İskân Komisyonu: 2/3 çoğunluk — Mahallî İskân Komisyonu: Salt çoğunluk",
      "Merkezî İskân Komisyonu: Oy çokluğu — Mahallî İskân Komisyonu: Oy birliği"
    ],
    "ans": 4,
    "exp": "5543 sayılı İskân Kanunu m.18 uyarınca Merkezî İskân Komisyonu oy çokluğu ile, Mahallî İskân Komisyonu ise oy birliği ile karar alır.",
    "wrongExps": [
      "Karar yeter sayıları ters verilmiştir: Merkezî oy çokluğu, Mahallî oy birliğidir.",
      "Mahallî İskân Komisyonu oy çokluğu ile değil, oy birliği ile karar alır.",
      "Merkezî İskân Komisyonu oy birliği değil, oy çokluğu ile karar alır.",
      "Kanunda 2/3 çoğunluk şartı öngörülmemiştir.",
      null
    ],
    "tip": "İskân Komisyonları (m.18): Merkezî = Oy ÇOKLUĞU; Mahallî = Oy BİRLİĞİ (tersini şıklarda tuzak yaparlar!).",
    "lawRef": "5543 sayılı İskân Kanunu m.18",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "5543 sayılı İskân Kanunu"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch4_komisyon",
    "groupId": "k_ch4_komisyon",
    "pastPattern": true,
    "origin": "batch_1"
  },
  {
    "id": "b1_55",
    "ch": 4,
    "subtopic": "Hak Sahipliği ve Temlik Kısıtlamaları",
    "diff": "orta",
    "type": "mevzuat",
    "q": "5543 sayılı İskân Kanunu m.19 ve m.27/6 uyarınca hak sahiplerine verilen taşınmazların temlik ve tapu tescil usulüne ilişkin aşağıdaki ifadelerden hangisi doğrudur?",
    "opts": [
      "Vali/kaymakam yetkilidir; yaşayan aile fertlerine eşit hisseyle tescil edilir ve Hazine lehine 1. sıra ipotek konur.",
      "Temlike belediye başkanı yetkilidir; taşınmaz yalnızca aile reisi adına tescil edilir.",
      "Temlike sulh hukuk hâkimi yetkilidir; taşınmaz aile fertlerine yaş sırasına göre artan hisselerle tescil edilir.",
      "Temlike vali yetkilidir; taşınmaz üzerinde Hazine lehine ipotek konulmaz, yalnızca şerh düşülür.",
      "Temlike Çevre, Şehircilik ve İklim Değişikliği Bakanı yetkilidir; taşınmaz elbirliği mülkiyeti olarak tescil edilir."
    ],
    "ans": 0,
    "exp": "5543 sayılı Kanun m.19 ve m.27/6 uyarınca iskân taşınmazlarının temlikine vali veya kaymakam yetkilidir. Taşınmazlar yaşayan aile fertleri adına eşit hisselerle tescil edilir ve borç tutarı kadar Hazine lehine 1. derece 1. sırada ipotek tesis edilir.",
    "wrongExps": [
      null,
      "Temlik yetkisi belediye başkanında değil vali/kaymakamdadır; tescil yalnız aile reisine değil tüm yaşayan aile fertlerine eşit hisselerle yapılır.",
      "Temlik idari bir işlem olup vali/kaymakam yetkisindedir; hisseler eşit paylaştırılır.",
      "m.27/6 uyarınca Hazine lehine 1. derece 1. sırada ipotek konulması zorunludur.",
      "Temlik yetkisi Bakana değil vali/kaymakama aittir ve tescil eşit hisseli paylı mülkiyet şeklinde yapılır."
    ],
    "tip": "İskân temliki: Vali/Kaymakam yetkili + Yaşayan aile fertlerine EŞİT hisse + Hazine lehine 1. derece 1. sıra ipotek.",
    "lawRef": "5543 sayılı İskân Kanunu m.19, m.27/6",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "5543 sayılı İskân Kanunu"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch4_temlik",
    "groupId": "k_ch4_temlik",
    "pastPattern": true,
    "origin": "batch_1"
  },
  {
    "id": "b1_56",
    "ch": 4,
    "subtopic": "Göçmen ve İskân Kavramları",
    "diff": "zor",
    "type": "sure",
    "q": "5543 sayılı İskân Kanunu m.10–12 uyarınca iskân yardımı talep edebilecek grupların başvuru süreleri aşağıdakilerden hangisinde doğru eşleştirilmiştir?",
    "opts": [
      "İskânlı göçmenler: 1 yıl — Göçebeler: 90 gün — Yerleri kamulaştırılanlar: 60 gün",
      "İskânlı göçmenler: 2 yıl — Göçebeler: 180 gün — Yerleri kamulaştırılanlar: 90 gün",
      "İskânlı göçmenler: 3 yıl — Göçebeler: 180 gün — Yerleri kamulaştırılanlar: 180 gün",
      "İskânlı göçmenler: 2 yıl — Göçebeler: 90 gün — Yerleri kamulaştırılanlar: 30 gün",
      "İskânlı göçmenler: 6 ay — Göçebeler: 120 gün — Yerleri kamulaştırılanlar: 90 gün"
    ],
    "ans": 1,
    "exp": "5543 sayılı İskân Kanunu m.10–12 uyarınca iskânlı göçmenler Türkiye'ye gelişten itibaren 2 yıl içinde, göçebeler duyuru bitiminden itibaren 180 gün içinde, yerleri kamulaştırılanlar ise 30 günlük duyuru bitiminden itibaren 90 gün içinde başvurmalıdır.",
    "wrongExps": [
      "Üç süre de kanuni sürelerin altındadır (2 yıl / 180 gün / 90 gün).",
      null,
      "İskânlı göçmen süresi 3 yıl değil 2 yıl, kamulaştırılanların süresi 180 değil 90 gündür.",
      "Göçebeler için 90 gün değil 180 gün, kamulaştırılanlar için 30 gün değil 90 gün öngörülmüştür.",
      "İskânlı göçmen 6 ay, göçebe 120 gün yanlıştır."
    ],
    "tip": "İskân başvuru süreleri: Göçmen = 2 yıl, Göçebe = 180 gün, Kamulaştırılan = 90 gün (duyuru 30 gün).",
    "lawRef": "5543 sayılı İskân Kanunu m.10, m.11, m.12",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "5543 sayılı İskân Kanunu"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch4_basvuru_sure",
    "groupId": "k_ch4_basvuru_sure",
    "pastPattern": true,
    "origin": "batch_1"
  },
  {
    "id": "b1_57",
    "ch": 6,
    "subtopic": "Kuruluş ve Sınır Tespiti",
    "diff": "kolay",
    "type": "oncul",
    "q": "5393 sayılı Belediye Kanunu m.4 uyarınca bir yerleşim biriminde yeni belediye kurulabilmesine ilişkin aşağıdaki şartlardan hangileri doğrudur?\nI. Nüfusu 5.000 ve üzerinde olan yerleşim birimlerinde belediye kurulabilir.\nII. İl ve ilçe merkezlerinde nüfus şartına bakılmaksızın belediye kurulması zorunludur.\nIII. Kurulu bir belediyenin sınırlarına 5.000 metreden daha yakın olan yerleşim yerlerinde belediye kurulamaz.",
    "opts": [
      "Yalnız I",
      "I ve II",
      "I ve III",
      "II ve III",
      "I, II ve III"
    ],
    "ans": 4,
    "exp": "5393 sayılı Belediye Kanunu m.4 uyarınca nüfusu 5.000 ve üzerinde olan yerleşim birimlerinde belediye kurulabilir; il ve ilçe merkezlerinde belediye kurulması zorunludur. İçme ve kullanma suyu havzaları ile sit ve koruma alanlarında ve meskûn sahası kurulu bir belediyenin sınırlarına 5.000 metreden daha yakın yerlerde belediye kurulamaz.",
    "wrongExps": [
      "İl/ilçe merkezi zorunluluğu (II) ve 5.000 m mesafe şartı (III) de Kanun m.4'te açıkça yer alır.",
      "Kurulu belediyeye 5.000 m mesafe şartı (III) da doğrudur.",
      "İl ve ilçe merkezlerinde belediye kurulması zorunludur (II).",
      "Genel nüfus alt sınırı olan 5.000 şartı (I) da doğrudur.",
      null
    ],
    "tip": "Belediye kuruluşu 5'leri: Nüfus ≥ 5.000 + Mesafe ≥ 5.000 m + Kesinleşen sınır 5 yıl değişmez!",
    "lawRef": "5393 sayılı Belediye Kanunu m.4",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "5393 sayılı Belediye Kanunu"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch6_kurulus",
    "groupId": "k_ch6_kurulus",
    "pastPattern": true,
    "origin": "batch_1"
  },
  {
    "id": "b1_58",
    "ch": 6,
    "subtopic": "Kuruluş ve Sınır Tespiti",
    "diff": "orta",
    "type": "sure",
    "q": "5393 sayılı Belediye Kanunu m.6 uyarınca yeni kurulan bir belediyenin sınırlarının tespiti hangi sürede, hangi onay zinciriyle kesinleşir ve kesinleşen sınırlar kural olarak ne kadar süre değiştirilemez?",
    "opts": [
      "3 ay içinde — Belediye encümeni kararı, vali görüşü, Bakanlık onayı — 3 yıl değiştirilemez",
      "6 ay içinde — Belediye meclisi kararı, kaymakam görüşü, vali onayı — 5 yıl değiştirilemez",
      "1 yıl içinde — Belediye meclisi kararı, vali görüşü, Cumhurbaşkanı onayı — 5 yıl değiştirilemez",
      "6 ay içinde — Belediye başkanı teklifi, kaymakam onayı — 10 yıl değiştirilemez",
      "90 gün içinde — Belediye meclisi kararı, İçişleri Bakanlığı onayı — 5 yıl değiştirilemez"
    ],
    "ans": 1,
    "exp": "5393 sayılı Kanun m.6 uyarınca belediye sınırları, belediyenin kuruluşundan itibaren 6 ay içinde belediye meclisinin kararı, kaymakamın görüşü ve valinin onayı ile kesinleşir. Kesinleşen sınırlar zorunlu nedenler olmadıkça 5 yıl süreyle değiştirilemez.",
    "wrongExps": [
      "Süre 3 değil 6 ay, karar mercii encümen değil meclis, onay mercii vali ve değişmezlik süresi 5 yıldır.",
      null,
      "Süre 1 yıl değil 6 ay, onay mercii Cumhurbaşkanı değil validir.",
      "Sınır kararını başkan değil meclis alır, onayı vali verir ve değişmezlik süresi 10 değil 5 yıldır.",
      "Süre 90 gün değil 6 ay, onay mercii İçişleri Bakanlığı değil validir."
    ],
    "tip": "Sınır tespiti (m.6): 6 AY içinde → Meclis kararı + Kaymakam görüşü + Vali onayı → 5 YIL değişmez.",
    "lawRef": "5393 sayılı Belediye Kanunu m.6",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "5393 sayılı Belediye Kanunu"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch6_sinir",
    "groupId": "k_ch6_sinir",
    "pastPattern": true,
    "origin": "batch_1"
  },
  {
    "id": "b1_59",
    "ch": 6,
    "subtopic": "Kuruluş ve Sınır Tespiti",
    "diff": "orta",
    "type": "oran",
    "q": "5393 sayılı Belediye Kanunu'nun güncel (7551 sayılı Kanunla değişik) hükümlerine göre, nüfusu kaçın altına düşen belediyeler köye dönüştürülür ve bir belediye içinde yeni mahalle kurulabilmesi için asgari nüfus kaç olmalıdır?",
    "opts": [
      "Nüfusu 2.000'in altına düşen belediyeler köye dönüştürülür — Mahalle nüfusu en az 500",
      "Nüfusu 5.000'in altına düşen belediyeler köye dönüştürülür — Mahalle nüfusu en az 1.000",
      "Nüfusu 1.000'in altına düşen belediyeler köye dönüştürülür — Mahalle nüfusu en az 500",
      "Nüfusu 2.000'in altına düşen belediyeler köye dönüştürülür — Mahalle nüfusu en az 250",
      "Nüfusu 3.000'in altına düşen belediyeler köye dönüştürülür — Mahalle nüfusu en az 750"
    ],
    "ans": 0,
    "exp": "5393 sayılı Kanun m.9 uyarınca belediye sınırları içinde nüfusu 500'ün altında mahalle kurulamaz. 18.06.2025 tarihli 7551 sayılı Kanunla değişik m.11 uyarınca ise nüfusu 2.000'in altına düşen belediyeler köye dönüştürülür.",
    "wrongExps": [
      null,
      "5.000 kuruluş alt sınırıdır; köye dönüştürme sınırı 2.000, mahalle alt sınırı 500'dür.",
      "Köye dönüştürme eşiği 1.000 değil 2.000'dir.",
      "Mahalle kuruluş alt sınırı 250 değil 500'dür.",
      "Köye dönüştürme sınırı 3.000, mahalle sınırı 750 değildir."
    ],
    "tip": "5393 nüfus eşikleri: Kuruluş ≥ 5.000 | Köye dönüşme < 2.000 | Mahalle ≥ 500.",
    "lawRef": "5393 sayılı Belediye Kanunu m.9, m.11 (7551 s.K.)",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "5393 sayılı Belediye Kanunu",
      "7551 sayılı Kanun (RG 18.06.2025)"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch6_nufus_esik",
    "groupId": "k_ch6_nufus_esik",
    "pastPattern": true,
    "origin": "batch_1"
  },
  {
    "id": "b1_60",
    "ch": 6,
    "subtopic": "Taşınmaz Tasarrufu ve Kiralama Yetkileri",
    "diff": "zor",
    "type": "karsilastirma",
    "q": "5393 sayılı Belediye Kanunu m.18 ve m.34 uyarınca belediye taşınmazlarına ilişkin aşağıdaki yetkilerden hangisi Belediye Meclisine değil, Belediye Encümenine aittir?",
    "opts": [
      "Belediye taşınmazlarının 3 yıldan fazla süreyle kiralanmasına karar vermek",
      "Belediye taşınmazları üzerinde 30 yılı geçmemek üzere sınırlı ayni hak tesisine karar vermek",
      "Taşınmaz mal alımına, satımına, takasına ve tahsisine karar vermek",
      "Bütçe ve yatırım programında yer alan kamulaştırma kararlarını almak ve uygulamak",
      "Belediye adına borçlanmaya ve imar planlarını onaylamaya karar vermek"
    ],
    "ans": 3,
    "exp": "5393 sayılı Kanun m.34/c uyarınca taşınmaz mal satımına, trampasına ve tahsisine ilişkin meclis kararlarını uygulamak, süresi 3 yılı geçmemek üzere kiralanmasına karar vermek ve kamulaştırma kararlarını almak/uygulamak Belediye Encümeninin görevidir. Diğer seçenekler m.18 uyarınca Meclisin yetkisindedir.",
    "wrongExps": [
      "3 yıldan fazla süreli kiralama m.18/e uyarınca Belediye Meclisinin yetkisindedir.",
      "En fazla 30 yıl sınırlı ayni hak tesisi m.18/e uyarınca Meclis yetkisindedir.",
      "Taşınmaz alım, satım, trampa ve tahsis kararı m.18/e uyarınca Meclise aittir (Encümen uygular).",
      null,
      "Borçlanma ve imar planı onayı m.18 uyarınca Meclisin münhasır yetkisindedir."
    ],
    "tip": "Meclis vs Encümen: >3 yıl kira, ≤30 yıl ayni hak, satış kararı, borçlanma = MECLİS; ≤3 yıl kira + kamulaştırma kararı/uygulama = ENCÜMEN.",
    "lawRef": "5393 sayılı Belediye Kanunu m.18, m.34",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "5393 sayılı Belediye Kanunu"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch6_meclis_encumen",
    "groupId": "k_ch6_meclis_encumen",
    "pastPattern": true,
    "origin": "batch_1"
  },
  {
    "id": "b1_61",
    "ch": 6,
    "subtopic": "Taşınmaz Tasarrufu ve Kiralama Yetkileri",
    "diff": "zor",
    "type": "vaka",
    "q": "Bir ilçe belediyesi, mülkiyetindeki bir sosyal tesisi 2 yıllığına kiraya vermek ve yine mülkiyetindeki boş bir arsa üzerinde 25 yıl süreli üst hakkı tesis etmek istemektedir. 5393 sayılı Belediye Kanunu uyarınca bu iki işlemde yetkili karar organları sırasıyla hangileridir?",
    "opts": [
      "Her ikisinde de Belediye Meclisi",
      "Her ikisinde de Belediye Encümeni",
      "2 yıllık kiralama: Belediye Encümeni — 25 yıllık üst hakkı: Belediye Meclisi",
      "2 yıllık kiralama: Belediye Başkanı — 25 yıllık üst hakkı: Belediye Encümeni",
      "2 yıllık kiralama: Belediye Meclisi — 25 yıllık üst hakkı: Valilik"
    ],
    "ans": 2,
    "exp": "5393 sayılı Kanun m.34 uyarınca süresi 3 yılı geçmeyen kiralamalara karar verme yetkisi Belediye Encümenine aittir (2 yıl ≤ 3 yıl). m.18/e uyarınca 30 yılı geçmemek üzere sınırlı ayni hak (üst hakkı) tesisine karar verme yetkisi ise Belediye Meclisine aittir.",
    "wrongExps": [
      "3 yıla kadar kiralamalarda yetkili organ Meclis değil Encümendir.",
      "Sınırlı ayni hak (üst hakkı) tesisi Encümenin değil Meclisin yetkisindedir.",
      null,
      "Başkan tek başına taşınmaz kiralama kararı veremez; üst hakkı yetkisi de Encümende değil Meclistedir.",
      "Hem 2 yıllık kiralama mercii hem üst hakkı mercii yanlış verilmiştir."
    ],
    "tip": "Kiralama eşiği 3 YIL: ≤3 yıl Encümen, >3 yıl Meclis. Üst hakkı/irtifak (max 30 yıl) = Meclis.",
    "lawRef": "5393 sayılı Belediye Kanunu m.18/e, m.34/g",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "5393 sayılı Belediye Kanunu"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch6_kiralama_vaka",
    "groupId": "k_ch6_kiralama_vaka",
    "pastPattern": true,
    "origin": "batch_1"
  },
  {
    "id": "b1_62",
    "ch": 6,
    "subtopic": "Belediye Meclisi, Encümen ve Başkan",
    "diff": "orta",
    "type": "coklu",
    "q": "5393 sayılı Belediye Kanunu uyarınca belediye meclisi ve encümeninin çalışma esaslarına ilişkin aşağıdaki ifadelerden hangileri doğrudur?\nI. Belediye meclisi her ayın ilk haftası toplanır.\nII. Belediye başkanı, hukuka aykırı gördüğü meclis kararlarını 5 gün içinde gerekçesini belirterek meclise iade edebilir.\nIII. Belediye encümeni haftada birden az olmamak üzere toplanır ve oylamalarda çekimser oy kullanılamaz.\nIV. Meclis karar yeter sayısı hiçbir hâlde üye tam sayısının dörtte birinden az olamaz.",
    "opts": [
      "I ve II",
      "I, II ve III",
      "II, III ve IV",
      "I, III ve IV",
      "I, II, III ve IV"
    ],
    "ans": 4,
    "exp": "5393 sayılı Kanun m.20, m.22, m.23 ve m.35 uyarınca dört ifade de doğrudur: Meclis her ayın ilk haftası toplanır, karar yeter sayısı katılanların salt çoğunluğu olup üye tam sayısının 1/4'ünden az olamaz, başkan 5 gün içinde iade edebilir, encümen haftada en az 1 toplanır ve çekimser oy kullanılmaz.",
    "wrongExps": [
      "III ve IV. öncüller de 5393 sayılı Kanun m.22 ve m.35'in açık hükümleridir.",
      "IV. öncüldeki 1/4 alt sınırı da Kanun m.22 gereği doğrudur.",
      "I. öncül (her ayın ilk haftası) de Kanun m.20 gereği doğrudur (Büyükşehirde 2. haftadır).",
      "II. öncül (başkanın 5 gün iade süresi) de Kanun m.23 gereği doğrudur (Büyükşehirde 7 gündür).",
      null
    ],
    "tip": "5393 vs 5216 farkını unutma: 5393'te Meclis 1. hafta toplanır, iade 5 gün; 5216'da 2. hafta, iade 7 gün!",
    "lawRef": "5393 sayılı Belediye Kanunu m.20, m.22, m.23, m.35",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "5393 sayılı Belediye Kanunu"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch6_calisma",
    "groupId": "k_ch6_calisma",
    "pastPattern": true,
    "origin": "batch_1"
  },
  {
    "id": "b1_63",
    "ch": 6,
    "subtopic": "Taşınmaz Tasarrufu ve Kiralama Yetkileri",
    "diff": "zor",
    "type": "oran",
    "q": "5393 sayılı Belediye Kanunu m.73 uyarınca belediyelerin kentsel dönüşüm ve gelişim alanı ilan edebilmesi için alan büyüklüğü sınırları ile kamu mülkiyetindeki alanlarda aranan onay mercii aşağıdakilerden hangisinde doğru verilmiştir?",
    "opts": [
      "En az 5 hektar, en çok 500 hektar — Kamu mülkiyetindeki alanlarda Cumhurbaşkanı kararı",
      "En az 1 hektar, en çok 100 hektar — Kamu mülkiyetindeki alanlarda Valilik onayı",
      "En az 5 hektar, en çok 250 hektar — Kamu mülkiyetindeki alanlarda İçişleri Bakanlığı onayı",
      "En az 10 hektar, en çok 500 hektar — Kamu mülkiyetindeki alanlarda Çevre Bakanlığı onayı",
      "En az 2 hektar, en çok 1.000 hektar — Kamu mülkiyetindeki alanlarda Belediye Meclisi tek başına yetkilidir"
    ],
    "ans": 0,
    "exp": "5393 sayılı Kanun m.73 uyarınca kentsel dönüşüm ve gelişim proje alanı en az 5 hektar, en çok 500 hektar olabilir. Kamunun mülkiyetinde veya kullanımında olan yerlerde kentsel dönüşüm ve gelişim proje alanı ilan edilebilmesi için Cumhurbaşkanı kararı şarttır.",
    "wrongExps": [
      null,
      "Alan sınırı 1–100 değil 5–500 hektardır; kamu mülkiyetinde onay mercii Valilik değil Cumhurbaşkanıdır.",
      "Üst sınır 250 değil 500 hektardır ve kamu mülkiyetinde merci Cumhurbaşkanıdır.",
      "Alt sınır 10 değil 5 hektardır ve kamu mülkiyetinde merci Cumhurbaşkanıdır.",
      "2–1.000 hektar yanlıştır ve kamu mülkiyetinde belediye meclisi tek başına ilan edemez."
    ],
    "tip": "5393 m.73 Kentsel Dönüşüm: 5 – 500 hektar + Kamu mülkiyetinde Cumhurbaşkanı kararı + Münferit yapılarda harçların 1/4'ü.",
    "lawRef": "5393 sayılı Belediye Kanunu m.73",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "5393 sayılı Belediye Kanunu"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch6_kentsel73",
    "groupId": "k_ch6_kentsel73",
    "pastPattern": true,
    "origin": "batch_1"
  },
  {
    "id": "b1_64",
    "ch": 6,
    "subtopic": "Taşınmaz Tasarrufu ve Kiralama Yetkileri",
    "diff": "zor",
    "type": "vaka",
    "q": "Bir müteahhit, belediyeden olan hak ediş alacağını tahsil etmek için icra takibi başlatmış ve belediyenin (I) aktif olarak itfaiye binası olarak kullanılan taşınmazı, (II) özel kişiye kiraya verilmiş ticari dükkânı ve (III) belediye veznesinde toplanan emlak vergisi gelirleri üzerine haciz konulmasını talep etmiştir. 5393 sayılı Belediye Kanunu m.15/son uyarınca bunlardan hangileri haczedilebilir?",
    "opts": [
      "Yalnız I",
      "Yalnız II",
      "I ve II",
      "II ve III",
      "I, II ve III"
    ],
    "ans": 1,
    "exp": "5393 sayılı Kanun m.15/son uyarınca belediyenin kamu hizmetlerinde fiilen kullanılan malları (itfaiye binası) ile belediye tarafından tahsil edilen vergi, resim ve harç gelirleri (emlak vergisi) haczedilemez. Buna karşılık kamu hizmetine tahsisli olmayan ve ticari amaçla kiraya verilen özel mal niteliğindeki dükkân (II) haczedilebilir.",
    "wrongExps": [
      "Fiilen kamu hizmetinde kullanılan itfaiye binası haczedilemez.",
      null,
      "İtfaiye binası kamu hizmetinde fiilen kullanıldığı için haczedilemez.",
      "Belediyenin tahsil ettiği vergi, resim ve harç gelirleri (III) haczedilemez.",
      "I ve III. kalemler m.15/son gereği haciz yasağı kapsamındadır."
    ],
    "tip": "Belediye haciz yasağı (m.15/son): Kamu hizmetinde FİİLEN kullanılan mallar + Vergi/resim/harç gelirleri + Şartlı bağış + Proje borçlanması = HACZEDİLEMEZ.",
    "lawRef": "5393 sayılı Belediye Kanunu m.15/son",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "5393 sayılı Belediye Kanunu"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch6_haciz",
    "groupId": "k_ch6_haciz",
    "pastPattern": true,
    "origin": "batch_1"
  },
  {
    "id": "b1_65",
    "ch": 6,
    "subtopic": "Taşınmaz Tasarrufu ve Kiralama Yetkileri",
    "diff": "orta",
    "type": "istisna",
    "q": "5393 sayılı Belediye Kanunu m.69 uyarınca belediyelerin düzenli kentleşmeyi sağlamak amacıyla arsa ve konut üretmesine ilişkin aşağıdaki ifadelerden hangisi doğrudur?",
    "opts": [
      "Belediyeler tarım arazilerini de kapsayacak şekilde her türlü taşınmaz üzerinde arsa ve konut üretebilir.",
      "Üretilen tüm arsaların, konutların ve işyerlerinin satışı istisnasız 2886 sayılı Devlet İhale Kanunu'na tabidir.",
      "Tarım ve koruma alanları hariç üretilebilir; arsalar hariç konut ve işyeri satışı 2886 sayılı Kanuna tabi değildir.",
      "Belediyeler yalnızca konut üretebilir; ticari işyeri üretmesi ve satması kesinlikle yasaktır.",
      "Arsa ve konut üretimi yalnızca büyükşehir belediyelerine tanınmış olup ilçe belediyeleri bu yetkiyi kullanamaz."
    ],
    "ans": 2,
    "exp": "5393 sayılı Kanun m.69 uyarınca belediyeler tarım arazileri ve özel koruma alanları hariç olmak üzere arsa, konut ve işyeri üretebilir, kiralayabilir ve satabilir. Arsalar hariç olmak üzere üretilen konut ve işyerlerinin satışı 2886 sayılı Devlet İhale Kanunu hükümlerine tabi değildir.",
    "wrongExps": [
      "m.69 açıkça tarım arazilerini ve özel koruma alanlarını kapsam dışı bırakmıştır.",
      "Arsalar 2886'ya tabi olmakla birlikte konut ve işyerlerinin satışı 2886'dan muaftır.",
      null,
      "m.69 belediyelere konutun yanında işyeri üretme ve satma yetkisi de vermektedir.",
      "Arsa ve konut üretme yetkisi tüm belediyelere tanınmıştır."
    ],
    "tip": "5393 m.69 tuzağı: Arsa satışı 2886'ya TABİ, ama üretilen KONUT ve İŞYERİ satışı 2886'ya tabi DEĞİL!",
    "lawRef": "5393 sayılı Belediye Kanunu m.69",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "5393 sayılı Belediye Kanunu"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch6_arsa_konut",
    "groupId": "k_ch6_arsa_konut",
    "pastPattern": true,
    "origin": "batch_1"
  },
  {
    "id": "b1_66",
    "ch": 6,
    "subtopic": "Belediye Meclisi, Encümen ve Başkan",
    "diff": "zor",
    "type": "oran",
    "q": "5393 sayılı Belediye Kanunu m.68 uyarınca belediyelerin borçlanma sınırlarına ilişkin aşağıdaki ifadelerden hangisi doğrudur?",
    "opts": [
      "Toplam borç stoku yeniden değerlemeli en son kesinleşmiş bütçe gelirlerinin 2 katını geçemez.",
      "Büyükşehir belediyeleri için borç stok üst sınırı yeniden değerlemeli bütçe gelirlerinin 3 katıdır.",
      "Yılı içinde %25'i aşan iç borçlanmalar için meclis kararı tek başına yeterlidir.",
      "Normal belediyede 1 kat, büyükşehirde 1,5 kattır; yılı içinde %10'u aşan iç borçlanmada Bakanlık onayı gerekir.",
      "Belediyelerin hiçbir projede bu borçlanma sınırlarını aşması mümkün değildir; istisna tanınmamıştır."
    ],
    "ans": 3,
    "exp": "5393 sayılı Kanun m.68 uyarınca faiz dâhil iç ve dış borç stok tutarı, yeniden değerleme oranıyla artırılan en son kesinleşmiş bütçe gelirleri toplamının normal belediyelerde 1 katını, büyükşehir belediyelerinde 1,5 katını geçemez. Yılı içinde %10'u aşan iç borçlanmalarda Çevre, Şehircilik ve İklim Değişikliği Bakanlığının onayı gerekir.",
    "wrongExps": [
      "Normal belediyelerde borç stok sınırı 2 kat değil, 1 katıdır.",
      "Büyükşehir belediyelerinde borç stok sınırı 3 kat değil, 1,5 katıdır.",
      "Yılı içinde %10'u aşan iç borçlanmalar için meclis kararının yanında Bakanlık onayı şarttır.",
      null,
      "Cumhurbaşkanı onaylı ileri teknoloji gerektiren büyük altyapı yatırımları ve SUKAP/AB projeleri sınır dışıdır."
    ],
    "tip": "5393 m.68 Borçlanma: Normal = 1 kat, Büyükşehir = 1,5 kat; >%10 iç borçlanma = Bakanlık onayı.",
    "lawRef": "5393 sayılı Belediye Kanunu m.68",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "5393 sayılı Belediye Kanunu"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch6_borclanma",
    "groupId": "k_ch6_borclanma",
    "pastPattern": true,
    "origin": "batch_1"
  },
  {
    "id": "b1_67",
    "ch": 17,
    "subtopic": "Genel Kurul, Yönetim ve Denetleme Kurulu",
    "diff": "orta",
    "type": "mevzuat",
    "q": "29.08.2025 tarihli ve 10288 sayılı Cumhurbaşkanı Kararı ile güncellenen TDUB Statüsü uyarınca Birliğin Olağan Genel Kurul toplantı zamanı ile Yönetim Kurulu ve Denetleme Kurulu üyelerinin görev süresi ve dönem sınırı aşağıdakilerden hangisinde doğru verilmiştir?",
    "opts": [
      "Her yıl Mayıs ayında — 2 yıl görev süresi — üst üste en fazla 2 dönem",
      "Her yıl Haziran ayında — 3 yıl görev süresi — üst üste en fazla 2 dönem",
      "Her yıl Ekim ayında — 4 yıl görev süresi — dönem sınırı yoktur",
      "Her yıl Kasım ayında — 3 yıl görev süresi — üst üste en fazla 3 dönem",
      "İki yılda bir Kasım ayında — 2 yıl görev süresi — üst üste en fazla 3 dönem"
    ],
    "ans": 3,
    "exp": "RG 29.08.2025 tarihli 10288 sayılı Cumhurbaşkanı Kararı ile değiştirilen TDUB Statüsü uyarınca Olağan Genel Kurul her yıl Kasım ayında toplanır; Yönetim Kurulu (7 asıl, 7 yedek) ile Denetleme Kurulu (3 asıl, 3 yedek) üyelerinin görev süresi 3 yıl olup bir üye üst üste en fazla 3 dönem seçilebilir.",
    "wrongExps": [
      "Eski Mayıs / 2 yıl / 2 dönem kuralları 29.08.2025 tarihli 10288 sayılı CBK ile değiştirilmiştir.",
      "Toplantı ayı Haziran değil Kasım, dönem üst sınırı 2 değil 3 dönemdir.",
      "Toplantı ayı Ekim değil Kasım, görev süresi 4 değil 3 yıl ve üst üste 3 dönem sınırı vardır.",
      null,
      "Olağan Genel Kurul iki yılda bir değil her yıl Kasım ayında toplanır ve görev süresi 3 yıldır."
    ],
    "tip": "TDUB 29.08.2025 (10288 CBK) güncellemesi: Olağan GK = Her yıl KASIM; YK & DK = 3 YIL görev, max 3 DÖNEM!",
    "lawRef": "TDUB Statüsü m.11, m.16, m.20 (RG 29.08.2025 - 10288 CBK)",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "TDUB Statüsü (RG 29.08.2025 - 10288 CBK)"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch17_guncel2025",
    "groupId": "k_ch17_guncel2025",
    "pastPattern": true,
    "origin": "batch_1"
  },
  {
    "id": "b1_68",
    "ch": 17,
    "subtopic": "Birlik Üyeliği, Aidat ve Askıya Alma",
    "diff": "zor",
    "type": "vaka",
    "q": "Gayrimenkul değerleme lisansını yeni alan ve özel bir değerleme şirketinde çalışmaya başlayan GDU Emre Bey, TDUB'a üye olduktan sonraki yıl Ocak ayı sonuna kadar ödenmesi gereken yıllık aidatını ödememiştir. TDUB Statüsü uyarınca Emre Bey'in üyeliği hakkında ne olur?",
    "opts": [
      "Disiplin Komitesinin karar alması ve YK'nın onaylaması şartıyla üyeliği 6 ay askıya alınır.",
      "Genel Kurul toplantısında 2/3 çoğunlukla üyelikten çıkarma kararı alınır.",
      "Önce yazılı uyarı verilir; 60 gün içinde ödemezse SPK tarafından lisansı doğrudan iptal edilir.",
      "Yalnızca gecikme faizi uygulanır; üyelik statüsünde herhangi bir değişiklik olmaz.",
      "Üyeliği herhangi bir karara gerek olmaksızın kendiliğinden askıya alınır."
    ],
    "ans": 4,
    "exp": "TDUB Statüsü m.8 ve m.30 uyarınca yıllık aidatını süresi içinde (Ocak sonu) ödemeyen üyelerin Birlik üyeliği, ayrıca bir karara gerek olmaksızın kendiliğinden askıya alınır.",
    "wrongExps": [
      "Aidat ödenmemesi hâlinde disiplin prosedürü veya YK kararına gerek yoktur; askıya alma kendiliğinden gerçekleşir.",
      "Aidat ödenmemesi doğrudan Genel Kurulda çıkarma oylaması gerektirmez.",
      "SPK'ca lisans iptali, lisans alındıktan sonra 3 ay içinde TDUB'a hiç başvurmayan uzmanlar içindir.",
      "Yalnızca gecikme faizi değil, üyeliğin kendiliğinden askıya alınması sonucu doğar.",
      null
    ],
    "tip": "TDUB aidatı ödenmezse (Ocak sonu) → Ayrıca karara gerek olmaksızın KENDİLİĞİNDEN askıya alınır!",
    "lawRef": "TDUB Statüsü m.8, m.30",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "TDUB Statüsü (RG 29.08.2025 - 10288 CBK)"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch17_aidat_aski",
    "groupId": "k_ch17_aidat_aski",
    "pastPattern": true,
    "origin": "batch_1"
  },
  {
    "id": "b1_69",
    "ch": 17,
    "subtopic": "Birlik Üyeliği, Aidat ve Askıya Alma",
    "diff": "orta",
    "type": "merci",
    "q": "TDUB Statüsü m.32 uyarınca Birlik üyelerinin düzenledikleri tüm gayrimenkul değerleme raporlarına ilişkin verileri bildirmek zorunda oldukları kuruluş aşağıdakilerden hangisidir?",
    "opts": [
      "Merkezi Kayıt Kuruluşu Gayrimenkul Bilgi Merkezi A.Ş. (GABİM)",
      "Tapu ve Kadastro Bilgi Sistemi (TAKBİS)",
      "Türkiye Bankalar Birliği Risk Merkezi",
      "Borsa İstanbul Veri Yayın Merkezi",
      "Sermaye Piyasası Lisanslama Sicil ve Eğitim Kuruluşu (SPL)"
    ],
    "ans": 0,
    "exp": "TDUB Statüsü m.32 uyarınca Birlik üyeleri, düzenledikleri tüm değerleme raporlarına ilişkin verileri Merkezi Kayıt Kuruluşu Gayrimenkul Bilgi Merkezi A.Ş.'ye (GABİM) bildirmekle yükümlüdür.",
    "wrongExps": [
      null,
      "TAKBİS tapu ve kadastro verilerine yöneliktir; değerleme rapor verilerinin bildirildiği merci değildir.",
      "TBB Risk Merkezi kredi risklerine ilişkindir; değerleme rapor veri merkezi değildir.",
      "Borsa İstanbul sermaye piyasası araçlarının işlem gördüğü borsadır; değerleme verileri buraya bildirilmez.",
      "SPL lisanslama ve sınav kuruluşudur; rapor veri toplama merkezi değildir."
    ],
    "tip": "TDUB üyelerinin tüm değerleme rapor verilerini bildirdiği kurum = MKK Gayrimenkul Bilgi Merkezi A.Ş. (GABİM).",
    "lawRef": "TDUB Statüsü m.32",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "TDUB Statüsü (RG 29.08.2025 - 10288 CBK)"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch17_gabim",
    "groupId": "k_ch17_gabim",
    "pastPattern": true,
    "origin": "batch_1"
  },
  {
    "id": "b1_70",
    "ch": 17,
    "subtopic": "Standartlar & Disiplin Komiteleri ve Cezalar",
    "diff": "zor",
    "type": "olumsuz",
    "q": "TDUB Statüsü m.27–28 uyarınca Birliğin disiplin cezaları ve komite kararlarının uygulanmasına ilişkin aşağıdaki ifadelerden hangisi yanlıştır?",
    "opts": [
      "Disiplin cezaları uyarı, kınama, 5.000 TL'den 50.000 TL'ye kadar idari para cezası, en fazla 6 ay süreyle üyeliğin askıya alınması ve üyeliğin iptalidir.",
      "Disiplin cezalarına karşı tebliğ tarihinden itibaren 10 iş günü içinde Sermaye Piyasası Kuruluna itiraz edilebilir.",
      "Disiplin Komitesi ve Standartlar Komitesi dâhil tüm komitelerin kararları, Yönetim Kurulu onayı olmadan uygulanamaz.",
      "Disiplin Komitesi 7 asıl ve 7 yedek üyeden oluşur; üyeler 3 yıl süreyle görev yapar.",
      "Disiplin Komitesi tarafından verilen üyeliğin 6 ay süreyle askıya alınması kararı, Yönetim Kurulu onayına gerek kalmaksızın derhal kesinleşir."
    ],
    "ans": 4,
    "exp": "TDUB Statüsü m.27 uyarınca Disiplin Komitesi dâhil tüm komite kararları Yönetim Kurulunun onayı olmadan uygulanamaz. Ayrıca disiplin cezalarına karşı 10 iş günü içinde SPK'ya itiraz yolu açıktır.",
    "wrongExps": [
      "m.28 uyarınca 5 kademeli disiplin cezası (uyarı, kınama, 5.000–50.000 TL para cezası, max 6 ay askıya alma, üyelik iptali) doğrudur.",
      "Disiplin cezalarına itiraz süresi 10 iş günü, mercii ise SPK'dır.",
      "m.27 uyarınca tüm komite kararlarının uygulanabilmesi için Yönetim Kurulu onayı zorunludur.",
      "m.23 uyarınca Disiplin Komitesi 7 asıl ve 7 yedek üyeden oluşur ve görev süresi 3 yıldır.",
      null
    ],
    "tip": "TDUB Disiplin: Max 6 ay askıya alma | 5.000–50.000 TL para cezası | 10 iş günü SPK itiraz | TÜM komite kararları YK onayına tabi!",
    "lawRef": "TDUB Statüsü m.23, m.27, m.28",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "TDUB Statüsü (RG 29.08.2025 - 10288 CBK)"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch17_disiplin",
    "groupId": "k_ch17_disiplin",
    "pastPattern": true,
    "origin": "batch_1"
  }
];
