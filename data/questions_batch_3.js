// SPL 1019 Soru Bankası — Batch 3 (78 Özgün, Doğrulanmış Soru)
// Bölümler: Ch 5 (34), Ch 8 (34), Ch 11 (10) | MKT: 30.06.2026 | Doğrulama: 2026-12-10
const QUESTIONS_BATCH_3 = [
  {
    "id": "b3_1",
    "ch": 5,
    "subtopic": "Bağımsız Bölüm, Eklenti ve Ortak Yerler",
    "diff": "kolay",
    "type": "mevzuat",
    "q": "634 sayılı Kat Mülkiyeti Kanunu'nun 2. maddesine göre, bir bağımsız bölümün dışında olup doğrudan doğruya o bölüme tahsis edilmiş olan kömürlük, su deposu, garaj, elektrik veya su saati yuvaları gibi yerlere ne ad verilir?",
    "opts": [
      "Eklenti",
      "Ortak yer",
      "Ana yapı",
      "Arsa payı",
      "Bağımsız bölüm"
    ],
    "ans": 0,
    "exp": "634 sayılı KMK m.2/c uyarınca bir bağımsız bölümün dışında olup doğrudan doğruya o bölüme tahsis edilmiş yerler 'eklenti' olarak tanımlanır.",
    "wrongExps": [
      null,
      "Ortak yerler, bağımsız bölümler dışında kalıp bütün kat maliklerinin korunma ve ortaklaşa kullanma veya faydalanmasına yarayan yerlerdir.",
      "Ana yapı, kat mülkiyetine konu gayrimenkulün esas yapı kısmını ifade eder.",
      "Arsa payı, arsanın bağımsız bölümlere tahsis edilen ortak mülkiyet payıdır.",
      "Bağımsız bölüm, anagayrimenkulün ayrı ayrı ve başlı başına kullanılmaya elverişli olup bağımsız mülkiyete konu olan bölümüdür."
    ],
    "tip": "Bağımsız bölümün dışında + doğrudan o bölüme tahsisli yer = Eklenti (KMK m.2/c).",
    "lawRef": "634 sayılı KMK m.2",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "634 sayılı Kat Mülkiyeti Kanunu m.2"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch5_tanimlar",
    "groupId": "k_ch5_tanimlar",
    "pastPattern": true,
    "origin": "batch_3"
  },
  {
    "id": "b3_2",
    "ch": 5,
    "subtopic": "Bağımsız Bölüm, Eklenti ve Ortak Yerler",
    "diff": "orta",
    "type": "istisna",
    "q": "634 sayılı Kat Mülkiyeti Kanunu'nun 4. maddesi uyarınca sözleşmede aksi kararlaştırılmamış olsa dahi her hâlde ortak yer sayılan alanlar arasında aşağıdakilerden hangisi yer almaz?",
    "opts": [
      "Temeller, ana duvarlar ve bağımsız bölümleri ayıran ortak duvarlar",
      "Genel giriş kapıları, antreler, merdivenler, asansörler ve sahanlıklar",
      "Kapıcı daire veya odaları ile genel kömürlük ve ortak garajlar",
      "Sadece bir bağımsız bölüme doğrudan tahsis edilip tapuya işlenmiş depo",
      "Çatılar, bacalar, genel dam terasları, yağmur olukları ve yangın emniyet merdivenleri"
    ],
    "ans": 3,
    "exp": "KMK m.4'te sayılan yerler ortak yerlerdir; buna karşılık yalnızca tek bir bağımsız bölüme tahsis edilip tapu kütüğünün beyanlar hanesine işlenen depo, ortak yer değil o bölümün 'eklentisi' niteliğindedir.",
    "wrongExps": [
      "Temeller, ana duvarlar ve ortak duvarlar KMK m.4/a uyarınca mutlak ortak yerdir.",
      "Genel giriş kapıları, merdivenler ve asansörler KMK m.4/b kapsamında ortak yer sayılır.",
      "Kapıcı daireleri, genel kömürlükler ve ortak garajlar KMK m.4/b gereği ortak yerlerdendir.",
      null,
      "Çatılar, bacalar, genel dam terasları ve yangın merdivenleri KMK m.4/c kapsamında ortak yerdir."
    ],
    "tip": "Genel kömürlük/garaj ortak yerdir; tek bir daireye tahsisli kömürlük/depo ise eklentidir.",
    "lawRef": "634 sayılı KMK m.4, m.6",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "634 sayılı Kat Mülkiyeti Kanunu m.4"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch5_ortak_yerler",
    "groupId": "k_ch5_ortak_yerler",
    "pastPattern": true,
    "origin": "batch_3"
  },
  {
    "id": "b3_3",
    "ch": 5,
    "subtopic": "Bağımsız Bölüm, Eklenti ve Ortak Yerler",
    "diff": "zor",
    "type": "vaka",
    "q": "Kat mülkiyetine tabi bir apartmanda 4 numaralı dairenin maliki, dairesine ait tapuda kayıtlı kömürlük eklentisini dairesini satmaksızın yalnızca kömürlük olarak dışarıdan bir üçüncü kişiye devretmek istemektedir. 634 sayılı Kanun'a göre bu işlem hakkında aşağıdakilerden hangisi doğrudur?",
    "opts": [
      "Kat malikleri kurulunun salt çoğunluk kararıyla üçüncü kişiye devredilebilir.",
      "Eklentiler bağımsız bölümün bütünleyici parçası olduğundan bağımsız bölümden ayrı olarak tek başına devredilemez.",
      "Yönetim planında yasaklayıcı hüküm bulunmadıkça tapu müdürlüğünde ayrı bir sayfa açılarak satılabilir.",
      "Belediyeden tadilat ruhsatı alınması hâlinde müstakil bağımsız bölüm gibi üçüncü kişiye satılabilir.",
      "Diğer kat maliklerinin önalım hakkını kullanmaması şartıyla üçüncü kişiye devredilebilir."
    ],
    "ans": 1,
    "exp": "KMK m.6 uyarınca eklentiler, kat mülkiyeti kütüğünün beyanlar hanesine kaydedilir ve bağımsız bölümün bütünleyici parçası sayılır; bu nedenle bağımsız bölümden ayrı olarak tek başına devredilemez veya üzerinde ayrı ayni hak kurulamaz.",
    "wrongExps": [
      "Kurul kararıyla dahi eklentinin bağımsız bölümden koparılarak üçüncü kişiye mülkiyet devri mümkün değildir.",
      null,
      "Eklentiler için tapuda ayrı bağımsız bölüm sayfası açılamaz; yalnızca beyanlar hanesine işlenir.",
      "Tadilat ruhsatı eklenti niteliğini tek başına bağımsız mülkiyet devrine elverişli kılmaz; bağımsız bölüm yaratılması için tüm maliklerin oybirliği ve proje değişikliği gerekir.",
      "KMK m.8 uyarınca kat mülkiyetinde zaten diğer kat maliklerinin yasal önalım hakkı yoktur."
    ],
    "tip": "Eklenti = bağımsız bölümün bütünleyici parçası; ayrı devredilemez, sadece beyanlar hanesine yazılır (KMK m.6).",
    "lawRef": "634 sayılı KMK m.6",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "634 sayılı Kat Mülkiyeti Kanunu m.6"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch5_eklenti",
    "groupId": "k_ch5_eklenti",
    "pastPattern": false,
    "origin": "batch_3"
  },
  {
    "id": "b3_4",
    "ch": 5,
    "subtopic": "Bağımsız Bölüm, Eklenti ve Ortak Yerler",
    "diff": "zor",
    "type": "oncul",
    "q": "634 sayılı Kat Mülkiyeti Kanunu'nda düzenlenen arsa payına ilişkin aşağıdaki ifadelerden hangileri doğrudur?\nI. Arsa payları, kat irtifakı veya kat mülkiyetinin kurulduğu tarihteki bağımsız bölüm değerleriyle oranlı olarak tahsis edilir.\nII. Bağımsız bölümlerin değerinde sonradan meydana gelen artış veya eksilmeler nedeniyle arsa paylarının değiştirilmesi istenebilir.\nIII. Arsa payı, bağlı olduğu kat mülkiyetinden veya kat irtifakından ayrı olarak devredilemez ve miras yoluyla geçemez.\nIV. Arsa paylarının bağımsız bölümlerin kuruluş tarihindeki değerleriyle oranlı olarak tahsis edilmediği hâllerde her kat maliki arsa paylarının yeniden düzenlenmesi için mahkemeye başvurabilir.",
    "opts": [
      "Yalnız I ve III",
      "I, II ve III",
      "I, II, III ve IV",
      "II, III ve IV",
      "I, III ve IV"
    ],
    "ans": 4,
    "exp": "KMK m.3 ve m.5 uyarınca arsa payı kuruluş tarihindeki değere göre belirlenir (I doğru), bağımsız bölümden ayrı devredilemez (III doğru) ve baştan oranlı tahsis edilmemişse düzeltme davası açılabilir (IV doğru). Ancak kuruluş sonrası değer değişmeleri arsa payının değiştirilmesi sebebi olamaz (II yanlış).",
    "wrongExps": [
      "IV. öncülde belirtilen arsa payının düzeltilmesi davası KMK m.3/2'de açıkça tanınmıştır.",
      "II. öncül yanlıştır; sonradan oluşan değer değişimleri arsa payını değiştirmez.",
      "II. öncül yanlış olduğundan tüm öncüllerin doğru sayılması hatalıdır.",
      "II. öncül kanuna aykırıdır; değer tespiti yalnızca kuruluş tarihine göre yapılır.",
      null
    ],
    "tip": "Arsa payı kuruluş tarihindeki değere göredir; sonradan oluşan değer değişimi düzeltme sebebi DEĞİLDİR (KMK m.3).",
    "lawRef": "634 sayılı KMK m.3, m.5",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "634 sayılı Kat Mülkiyeti Kanunu m.3, m.5"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch5_arsa_payi",
    "groupId": "k_ch5_arsa_payi",
    "pastPattern": true,
    "origin": "batch_3"
  },
  {
    "id": "b3_5",
    "ch": 5,
    "subtopic": "Bağımsız Bölüm, Eklenti ve Ortak Yerler",
    "diff": "orta",
    "type": "olumsuz",
    "q": "634 sayılı Kat Mülkiyeti Kanunu'nun 7 ve 8. maddeleri uyarınca ortaklığın giderilmesi ve önalım (şufa) hakkına ilişkin aşağıdaki ifadelerden hangisi yanlıştır?",
    "opts": [
      "Kat mülkiyetine veya kat irtifakına tabi olan anagayrimenkulde ortaklığın giderilmesi istenemez.",
      "Bağımsız bölümlerin her biri ayrı bir taşınmaz gibi dava ve takip konusu olabilir ve bunlarda ortaklığın giderilmesi istenebilir.",
      "Bir bağımsız bölümün satılması hâlinde diğer kat maliklerinin kanundan doğan yasal önalım hakkı vardır.",
      "Bağımsız bir bölümün paydaşlarından biri kendi payını üçüncü kişiye satarsa o bağımsız bölümün diğer paydaşları önalım hakkını kullanabilir.",
      "Kat malikleri arasındaki sözleşmede aksi kararlaştırılmamışsa bağımsız bölümün satışında diğer kat maliklerine öncelik tanınmaz."
    ],
    "ans": 2,
    "exp": "KMK m.8/1 uyarınca kat mülkiyeti kurulmuş bir gayrimenkulün bağımsız bölümlerinden birinin veya kat irtifakı bağlanmış arsa payının satılması hâlinde diğer kat maliklerinin veya irtifak hakkı sahiplerinin öncelikle satın alma (önalım) hakkı YOKTUR.",
    "wrongExps": [
      "KMK m.7/1 gereği anagayrimenkulün tamamı için ortaklığın giderilmesi istenemez.",
      "KMK m.7/2 uyarınca tek bir bağımsız bölüm paylı mülkiyetteyse o bölüm için ortaklığın giderilmesi istenebilir.",
      null,
      "Tek bir bağımsız bölümün kendi paydaşları arasında TMK m.732 gereği yasal önalım hakkı işler.",
      "KMK m.8/2 uyarınca sözleşmeyle aksinin kararlaştırılması saklı olmak üzere diğer kat maliklerinin önalım hakkı yoktur."
    ],
    "tip": "Anagayrimenkulde izale-i şüyu YOK, diğer kat maliklerinin yasal önalım hakkı YOK (KMK m.7–8).",
    "lawRef": "634 sayılı KMK m.7, m.8",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "634 sayılı Kat Mülkiyeti Kanunu m.7, m.8"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch5_onalim_izale",
    "groupId": "k_ch5_onalim_izale",
    "pastPattern": true,
    "origin": "batch_3"
  },
  {
    "id": "b3_6",
    "ch": 5,
    "subtopic": "Kat İrtifakı ve Kat Mülkiyeti Kurulması",
    "diff": "orta",
    "type": "karsilastirma",
    "q": "Kat irtifakı ile kat mülkiyeti arasındaki temel farklar dikkate alındığında aşağıdaki karşılaştırmalardan hangisi doğrudur?",
    "opts": [
      "Kat irtifakı arsa payına bağlı bir irtifak hakkı iken kat mülkiyeti arsa payı ve ortak yerlerle bağlantılı özel bir mülkiyet türüdür.",
      "Kat irtifakında yönetim planı verilmesi zorunlu değilken kat mülkiyetinde yönetim planı tapuya sunulur.",
      "Kat irtifakı yalnızca tamamlanmış yapılarda, kat mülkiyeti ise inşaatı başlamamış arsalarda kurulur.",
      "Kat irtifakı tapu kütüğünün ayrı bir kat mülkiyeti kütüğüne tescil edilirken kat mülkiyeti arazi kütüğünün beyanlar hanesine yazılır.",
      "Kat irtifakı kurulabilmesi için yapı kullanma izin belgesi zorunlu iken kat mülkiyetinde yalnızca mimari proje yeterlidir."
    ],
    "ans": 0,
    "exp": "KMK m.1 ve m.2 uyarınca kat irtifakı, yapılmakta veya ileride yapılacak yapı için arsa payına bağlı bir irtifak hakkıdır; kat mülkiyeti ise tamamlanmış yapıda arsa payı ve ortak yerlerle bağlantılı özel bir mülkiyettir.",
    "wrongExps": [
      null,
      "KMK m.14 uyarınca kat irtifakı kurulurken de yönetim planının tapu idaresine verilmesi zorunludur.",
      "Tam tersidir: kat irtifakı yapılmakta/yapılacak yapıda, kat mülkiyeti tamamlanmış yapıda kurulur.",
      "Tam tersidir: kat irtifakı arsanın tapu kütüğü sayfasının irtifak hakları sütununa, kat mülkiyeti ise kat mülkiyeti kütüğüne tescil edilir.",
      "Yapı kullanma izin belgesi (iskân) kat irtifakında değil, kat mülkiyetine geçişte aranır."
    ],
    "tip": "Kat irtifakı = arsa payına bağlı irtifak hakkı (inşaat öncesi/sırası); Kat mülkiyeti = özel mülkiyet (tamamlanmış yapı).",
    "lawRef": "634 sayılı KMK m.1, m.2, m.14",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "634 sayılı Kat Mülkiyeti Kanunu m.1, m.2, m.14"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch5_irtifak_mulkiyet_fark",
    "groupId": "k_ch5_irtifak_mulkiyet_fark",
    "pastPattern": true,
    "origin": "batch_3"
  },
  {
    "id": "b3_7",
    "ch": 5,
    "subtopic": "Kat İrtifakı ve Kat Mülkiyeti Kurulması",
    "diff": "zor",
    "type": "coklu",
    "q": "634 sayılı Kat Mülkiyeti Kanunu'nun 12. maddesine göre kat mülkiyetinin kurulması için tapu idaresine verilecek belgeler arasında aşağıdakilerden hangileri yer alır?\nI. Yetkili makamca onaylı mimari proje ve vaziyet planı\nII. Yapı kullanma izin belgesi\nIII. Bütün maliklerce imzalanmış yönetim planı\nIV. Her bağımsız bölümün arsa payını, cinsini ve eklentilerini gösteren maliklerce imzalı liste",
    "opts": [
      "Yalnız I ve II",
      "Yalnız I, II ve III",
      "Yalnız II, III ve IV",
      "Yalnız I, III ve IV",
      "I, II, III ve IV"
    ],
    "ans": 4,
    "exp": "KMK m.12 uyarınca kat mülkiyeti kurulması için onaylı mimari proje (birden çok yapı varsa vaziyet planı), yapı kullanma izin belgesi, yönetim planı ve bağımsız bölümlerin arsa payları ile eklentilerini gösteren liste tapu idaresine sunulur.",
    "wrongExps": [
      "Yönetim planı ve bağımsız bölüm listesi de KMK m.12'de zorunlu belgeler arasındadır.",
      "Bağımsız bölümlerin arsa paylarını ve eklentilerini gösteren liste de zorunludur.",
      "Onaylı mimari proje ve vaziyet planı olmadan kat mülkiyeti kurulamaz.",
      "Yapı kullanma izin belgesi (iskân) kat mülkiyetinin temel belgelerindendir.",
      null
    ],
    "tip": "Kat mülkiyeti kuruluş belgeleri (KMK m.12): Proje/vaziyet planı + iskân + yönetim planı + arsa payı/eklenti listesi.",
    "lawRef": "634 sayılı KMK m.12",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "634 sayılı Kat Mülkiyeti Kanunu m.12"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch5_kurulus_belgeleri",
    "groupId": "k_ch5_kurulus_belgeleri",
    "pastPattern": true,
    "origin": "batch_3"
  },
  {
    "id": "b3_8",
    "ch": 5,
    "subtopic": "Kat İrtifakı ve Kat Mülkiyeti Kurulması",
    "diff": "zor",
    "type": "mevzuat",
    "q": "634 sayılı Kat Mülkiyeti Kanunu'nun 11. maddesi uyarınca henüz kadastrosu yapılmamış yerlerde kurulan kat mülkiyeti hangi sicile tescil edilir?",
    "opts": [
      "Tapu sicili yerine geçen geçici parselasyon defterine",
      "Belediye imar arşivinde tutulan yapı kullanma siciline",
      "Tapu Sicil Tüzüğü'ne ekli örneğe göre tutulan Kat Mülkiyeti Zabıt Defteri'ne",
      "Noterliklerce tasdik edilen özel kat irtifakı kütüğüne",
      "Kadastro tamamlanıncaya kadar yalnızca aziller siciline"
    ],
    "ans": 2,
    "exp": "KMK m.11/2 uyarınca henüz kadastrosu yapılmamış yerlerde kat mülkiyeti, Tapu Sicili Tüzüğü'ne ekli örneğe göre tutulan 'Kat Mülkiyeti Zabıt Defteri'ne tescil olunur.",
    "wrongExps": [
      "Geçici parselasyon defteri diye bir kat mülkiyeti tescil sicili mevzuatta yoktur.",
      "Belediye imar arşivi ayni hak tescili yapılan bir tapu sicili değildir.",
      null,
      "Noterlikler kat mülkiyeti veya kat irtifakı kütüğü tutamaz.",
      "Aziller sicili yalnızca vekâletten azil kayıtlarını içerir, mülkiyet tescili yapılmaz."
    ],
    "tip": "Kadastrosu yapılmamış yerde kat mülkiyeti → Kat Mülkiyeti Zabıt Defteri (KMK m.11).",
    "lawRef": "634 sayılı KMK m.11",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "634 sayılı Kat Mülkiyeti Kanunu m.11"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch5_zabit_defteri",
    "groupId": "k_ch5_zabit_defteri",
    "pastPattern": false,
    "origin": "batch_3"
  },
  {
    "id": "b3_9",
    "ch": 5,
    "subtopic": "Kat İrtifakı ve Kat Mülkiyeti Kurulması",
    "diff": "orta",
    "type": "mevzuat",
    "q": "634 sayılı Kat Mülkiyeti Kanunu'nun 10. maddesinin 5. fıkrası uyarınca kat irtifakı kurulmuş ve yapı kullanma izin belgesi düzenlenmiş bir yapıda kat mülkiyetine geçiş süreci hakkında aşağıdakilerden hangisi doğrudur?",
    "opts": [
      "Kat maliklerinin tamamının tapu müdürlüğünde yeniden resmî senet imzalaması zorunludur.",
      "İskân belgesinin alınmasından itibaren 1 yıl içinde maliklerin başvurusu olmazsa kat irtifakı kendiliğinden iptal edilir.",
      "Kat mülkiyetine geçiş ancak Sulh Hukuk Mahkemesi kararıyla gerçekleştirilebilir.",
      "İskânın tapuya gönderilmesiyle cins değişikliği ve geçiş re'sen yapılır; döner sermayeden muaftır.",
      "Geçiş işlemi sırasında her bağımsız bölüm için binde 20 oranında tapu harcı tahsil edilir."
    ],
    "ans": 3,
    "exp": "KMK m.10/5 uyarınca yapı kullanma izin belgesi düzenlenen yapılarda cins değişikliği ve kat irtifakından kat mülkiyetine geçiş işlemi, yetkili idarenin belgeleri tapuya göndermesi üzerine tapu müdürlüğünce re'sen yapılır ve bu işlemler döner sermaye hizmet bedelinden muaftır.",
    "wrongExps": [
      "5912 sayılı Kanun değişikliğiyle tüm maliklerin yeniden tapuda senet imzalaması zorunluluğu kaldırılmıştır.",
      "1 yıl içinde başvuru yapılmaması kat irtifakını iptal etmez; idare belgeleri göndererek re'sen geçişi sağlar.",
      "Mahkeme kararı gerekmez; tapu idaresi re'sen tescil işlemini tamamlar.",
      null,
      "Kat irtifakından kat mülkiyetine re'sen geçişte satış harcı niteliğinde binde 20 harç alınmaz ve döner sermaye bedeli muaftır."
    ],
    "tip": "İskân sonrası kat irtifakından kat mülkiyetine geçiş RE'SEN yapılır ve döner sermaye bedelinden MUAFTIR (KMK m.10/5).",
    "lawRef": "634 sayılı KMK m.10/5",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "634 sayılı Kat Mülkiyeti Kanunu m.10/5"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch5_resen_gecis",
    "groupId": "k_ch5_resen_gecis",
    "pastPattern": true,
    "origin": "batch_3"
  },
  {
    "id": "b3_10",
    "ch": 5,
    "subtopic": "Kat İrtifakı ve Kat Mülkiyeti Kurulması",
    "diff": "zor",
    "type": "oran",
    "q": "634 sayılı Kat Mülkiyeti Kanunu'nun 17. maddesine göre kat irtifakı kurulmuş gayrimenkullerde yapı fiilen tamamlanmışsa, kat mülkiyetine geçilmemiş olsa dahi bağımsız bölümlerin en az ne kadarının fiilen kullanılmaya başlanması hâlinde anagayrimenkulün yönetiminde kat mülkiyeti hükümleri uygulanır?",
    "opts": [
      "1/2'si",
      "2/3'ü",
      "3/4'ü",
      "4/5'i",
      "Tamamı"
    ],
    "ans": 1,
    "exp": "KMK m.17/son uyarınca kat irtifakı kurulmuş gayrimenkullerde yapı fiilen tamamlanmış ve bağımsız bölümlerin üçte ikisi (2/3) fiilen kullanılmaya başlanmışsa, kat mülkiyetine geçilmemiş olsa dahi anagayrimenkulün yönetiminde kat mülkiyeti hükümleri uygulanır.",
    "wrongExps": [
      "1/2 oranı olağan toplantı nisabıdır; kat irtifakında yönetim geçiş eşiği 2/3'tür.",
      null,
      "3/4 oranı KMK m.17/son'da öngörülen kullanım eşiği değildir.",
      "4/5 oranı yönetim planı değişikliği ve ortak yer tadilat nisabıdır.",
      "Bağımsız bölümlerin tamamının kullanılması şart değildir; 2/3'ünün fiilen kullanımı yeterlidir."
    ],
    "tip": "Kat irtifaklı bina fiilen bitti + bağımsız bölümlerin 2/3'ü kullanılıyor = Kat Mülkiyeti yönetim hükümleri (KMK m.17/son).",
    "lawRef": "634 sayılı KMK m.17/son",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "634 sayılı Kat Mülkiyeti Kanunu m.17"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch5_irtifak_yonetim",
    "groupId": "k_ch5_irtifak_yonetim",
    "pastPattern": true,
    "origin": "batch_3"
  },
  {
    "id": "b3_11",
    "ch": 5,
    "subtopic": "Kat İrtifakı ve Kat Mülkiyeti Kurulması",
    "diff": "orta",
    "type": "sure",
    "q": "634 sayılı Kat Mülkiyeti Kanunu'nun 49. maddesi uyarınca kat irtifakı kurulurken verilen plana göre yapının tamamlanması için öngörülen süre içinde yapı yapılmazsa, kat irtifakının kurulduğu tarihten itibaren kaç yıl geçtikten sonra maliklerden birinin istemi üzerine sulh hâkimi kat irtifakının sona ermesine karar verebilir?",
    "opts": [
      "5 yıl",
      "3 yıl",
      "2 yıl",
      "7 yıl",
      "10 yıl"
    ],
    "ans": 0,
    "exp": "KMK m.49/3 uyarınca kat irtifakı kurulmasına esas plana göre 5 yıl içinde yapı yapılmazsa, maliklerden birinin istemi üzerine sulh hâkimi gerektiğinde ilgilileri de dinleyerek kat irtifakının sona ermesine veya belli bir süre uzatılmasına karar verebilir.",
    "wrongExps": [
      null,
      "3 yıl, KMK m.49'da kat irtifakının sona erdirilmesi için öngörülen süre değildir.",
      "2 yıl, İmar Kanunu m.29'da yapı ruhsatı sonrası inşaata başlama süresidir.",
      "7 yıl, Kat Mülkiyeti Kanunu'nda kat irtifakına ilişkin bir süre değildir.",
      "10 yıl, toplu yapılarda geçici yönetimin azami süresidir."
    ],
    "tip": "Kat irtifakında 5 yıl içinde yapı yapılmazsa sulh hâkimi irtifakı sona erdirebilir veya uzatabilir (KMK m.49).",
    "lawRef": "634 sayılı KMK m.49",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "634 sayılı Kat Mülkiyeti Kanunu m.49"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch5_irtifak_sona_erme",
    "groupId": "k_ch5_irtifak_sona_erme",
    "pastPattern": false,
    "origin": "batch_3"
  },
  {
    "id": "b3_12",
    "ch": 5,
    "subtopic": "Kat İrtifakı ve Kat Mülkiyeti Kurulması",
    "diff": "zor",
    "type": "vaka",
    "q": "Altı kişi birlikte bir arsa satın alarak üzerinde konut inşa etmek istemektedir. Paydaşlardan beşi kat irtifakına geçiş kararı almış, ancak altıncı paydaş noterlikçe yapılan tebligata rağmen 2 ay içinde bu karara uymamıştır. 634 sayılı Kanun Ek m.4'e göre diğer paydaşların izleyebileceği hukuki yol aşağıdakilerden hangisidir?",
    "opts": [
      "Kat irtifakı ancak oybirliğiyle kurulabileceğinden ortaklığın giderilmesi dışında bir yol yoktur.",
      "Asliye Hukuk Mahkemesinde kamulaştırma usulüne göre bedel tespiti davası açılır.",
      "Noter ihtarı üzerine tapu müdürlüğü, 4/5 çoğunluğun talebiyle karara uymayan paydaşın payını idari kararla devreder.",
      "4/5 çoğunlukla Sulh Hukuk Mahkemesinden payın rayiç bedeli depo edilerek iptali ve diğer paydaşlara tescili istenir.",
      "Belediye encümeninden resen kat irtifakı tesisi talep edilir."
    ],
    "ans": 3,
    "exp": "KMK Ek m.4 uyarınca 5 veya daha fazla kişinin birlikte yapı yaptırmak amacıyla arsa edinmesi ve en az 4/5 çoğunluğun kat irtifakına geçiş kararına noter tebligatından itibaren 2 ay içinde uymayan paydaşın payının, rayiç bedeli mahkeme veznesine depo edilmek suretiyle iptali ve isteyen diğer paydaşlar adına tesciline Sulh Hukuk Mahkemesi karar verir.",
    "wrongExps": [
      "KMK Ek m.4, 5 ve daha fazla kişinin ortak arsa edinmesinde 4/5 çoğunluğa özel bir istisna tanımıştır.",
      "Görevli mahkeme Asliye Hukuk değil Sulh Hukuk Mahkemesidir ve işlem kamulaştırma değildir.",
      "Tapu müdürlüğü mülkiyet hakkını idari kararla iptal edemez; Sulh Hukuk Mahkemesi kararı şarttır.",
      null,
      "Belediye encümeninin özel mülkiyette kat irtifakı kurma yetkisi yoktur."
    ],
    "tip": "5+ kişi ortak arsa + 4/5 çoğunluk + noter ihtarından 2 ay direnme → Sulh Hukuk'tan pay iptali/tescili (KMK Ek m.4).",
    "lawRef": "634 sayılı KMK Ek m.4",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "634 sayılı Kat Mülkiyeti Kanunu Ek m.4"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch5_ek_m4",
    "groupId": "k_ch5_ek_m4",
    "pastPattern": false,
    "origin": "batch_3"
  },
  {
    "id": "b3_13",
    "ch": 5,
    "subtopic": "Yönetim Planı ve Giderlere Katılma",
    "diff": "kolay",
    "type": "mevzuat",
    "q": "634 sayılı Kat Mülkiyeti Kanunu'nun 20. maddesine göre aralarında başka türlü anlaşma olmadıkça kat malikleri aşağıdaki giderlerden hangisine EŞİT olarak katılmakla yükümlüdür?",
    "opts": [
      "Anagayrimenkulün sigorta primlerine",
      "Kapıcı, kaloriferci, bahçıvan ve bekçi giderleri ile avansına",
      "Ortak yerlerin bakım, koruma, güçlendirme ve onarım giderlerine",
      "Yönetici aylığına ve ortak tesislerin işletme giderlerine",
      "Dış cephe mantolama ve çatı yenileme giderlerine"
    ],
    "ans": 1,
    "exp": "KMK m.20/1-a uyarınca aralarında başka türlü anlaşma olmadıkça kat malikleri; kapıcı, kaloriferci, bahçıvan ve bekçi giderlerine ve bunlar için toplanacak avansa EŞİT olarak katılırlar.",
    "wrongExps": [
      "Sigorta primleri KMK m.20/1-b uyarınca arsa payı oranında paylaşılır.",
      null,
      "Ortak yerlerin bakım, koruma, güçlendirme ve onarım giderleri arsa payı oranındadır.",
      "Yönetici aylığı ve ortak tesislerin işletme giderleri arsa payı oranında ödenir.",
      "Dış cephe mantolama ve çatı yenileme giderleri onarım kapsamında olup arsa payı oranında paylaşılır."
    ],
    "tip": "EŞİT = Kapıcı, kaloriferci, bahçıvan, bekçi. ARSA PAYI = Sigorta, bakım-onarım-güçlendirme, yönetici aylığı, ortak tesis işletme (KMK m.20).",
    "lawRef": "634 sayılı KMK m.20",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "634 sayılı Kat Mülkiyeti Kanunu m.20"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch5_ortak_gider_oran",
    "groupId": "k_ch5_ortak_gider_oran",
    "pastPattern": true,
    "origin": "batch_3"
  },
  {
    "id": "b3_14",
    "ch": 5,
    "subtopic": "Yönetim Planı ve Giderlere Katılma",
    "diff": "zor",
    "type": "hesaplama",
    "q": "Yönetim planında gider paylaşımına dair özel bir hüküm bulunmayan 10 bağımsız bölümlü bir apartmanda, aylık 50.000 TL kapıcı gideri ve 200.000 TL tutarında çatı onarım gideri yapılmıştır. Arsa payı 12/100 olan bir kat malikinin 634 sayılı Kanun'un 20. maddesine göre ödemesi gereken toplam tutar kaç TL'dir?",
    "opts": [
      "25.000 TL",
      "34.000 TL",
      "30.000 TL",
      "27.000 TL",
      "29.000 TL"
    ],
    "ans": 4,
    "exp": "KMK m.20 uyarınca kapıcı gideri eşit paylaşılır: 50.000 / 10 = 5.000 TL. Çatı onarım gideri arsa payı oranında paylaşılır: 200.000 × (12/100) = 24.000 TL. Toplam borç: 5.000 + 24.000 = 29.000 TL'dir.",
    "wrongExps": [
      "25.000 TL, her iki giderin de eşit bölünmesi (250.000 / 10) hâlinde çıkan hatalı sonuçtur.",
      "34.000 TL, kanuni paylaştırma kuralına uymayan hatalı toplamadır.",
      "30.000 TL, her iki giderin de arsa payıyla çarpılması (250.000 × 0,12) sonucu oluşan hatalı tutardır.",
      "27.000 TL, kapıcı giderinin arsa payıyla, çatı giderinin eşit hesaplanması veya yanlış oranlamayla bulunur.",
      null
    ],
    "tip": "Hesaplama sorularında önce giderleri ayır: personel (eşit) + bakım/onarım/sigorta (arsa payı).",
    "lawRef": "634 sayılı KMK m.20",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "634 sayılı Kat Mülkiyeti Kanunu m.20"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch5_gider_hesap",
    "groupId": "k_ch5_gider_hesap",
    "pastPattern": true,
    "origin": "batch_3"
  },
  {
    "id": "b3_15",
    "ch": 5,
    "subtopic": "Yönetim Planı ve Giderlere Katılma",
    "diff": "orta",
    "type": "hesaplama",
    "q": "634 sayılı Kat Mülkiyeti Kanunu'nun 20. maddesi uyarınca 10.000 TL tutarındaki ortak gider payını ödemede tam 3 ay geciken bir kat malikinin ödemekle yükümlü olduğu gecikme tazminatı tutarı kaç TL'dir?",
    "opts": [
      "500 TL",
      "1.000 TL",
      "1.500 TL",
      "2.000 TL",
      "3.000 TL"
    ],
    "ans": 2,
    "exp": "KMK m.20/2 uyarınca gider veya avans payını ödemeyen kat maliki, geciktiği günler için AYLIK %5 hesabıyla gecikme tazminatı ödemekle yükümlüdür. 10.000 × %5 × 3 ay = 1.500 TL'dir.",
    "wrongExps": [
      "500 TL yalnızca 1 aylık (%5) gecikme tazminatıdır.",
      "1.000 TL yalnızca 2 aylık gecikme tazminatına karşılık gelir.",
      null,
      "2.000 TL, aylık %5 yerine yanlış oran veya 4 aylık hesaplama sonucudur.",
      "3.000 TL, aylık %10 gibi kanunda yer almayan bir oranla hesaplanmıştır."
    ],
    "tip": "Ortak gider gecikme tazminatı: AYLIK %5 (gün hesabıyla) (KMK m.20/2).",
    "lawRef": "634 sayılı KMK m.20/2",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "634 sayılı Kat Mülkiyeti Kanunu m.20"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch5_gecikme_tazminati",
    "groupId": "k_ch5_gecikme_tazminati",
    "pastPattern": true,
    "origin": "batch_3"
  },
  {
    "id": "b3_16",
    "ch": 5,
    "subtopic": "Yönetim Planı ve Giderlere Katılma",
    "diff": "zor",
    "type": "vaka",
    "q": "Zemin kattaki bağımsız bölümün maliki, apartmanın asansörünü ve çatı terasını fiilen hiç kullanmadığını ileri sürerek asansör bakım ve çatı onarım giderlerine katılmayacağını yönetime yazılı olarak bildirmiştir. 634 sayılı Kanun'a göre bu itirazın hukuki sonucu nedir?",
    "opts": [
      "Yönetim planında muafiyet yoksa kullanma hakkından vazgeçmek veya ihtiyaç duymamak gider borcunu kaldırmaz.",
      "Zemin kat maliki asansörden fiilen yararlanmadığı için asansör giderinden muaf tutulur.",
      "Kat malikleri kurulu salt çoğunlukla zemin kat malikini tüm ortak giderlerden muaf tutmak zorundadır.",
      "Zemin kat maliki yalnızca çatı onarımına katılır, asansör giderinin ise yarısını öder.",
      "Sulh Hukuk Mahkemesine başvurularak asansörün zemin kat düğmesi iptal edilirse ödeme yükümlülüğü sona erer."
    ],
    "ans": 0,
    "exp": "KMK m.20/son açıkça düzenlemiştir: Kat malikleri ortak yer veya tesisler üzerindeki kullanma hakkından vazgeçmek veya kendi bağımsız bölümünün durumu dolayısıyla bunlardan faydalanmaya lüzum ve ihtiyaç bulunmadığını ileri sürmek suretiyle bu gider ve avans payını ödemekten kaçınamaz (yönetim planında aksine hüküm yoksa).",
    "wrongExps": [
      null,
      "Fiilen yararlanmamak kanundan doğan katılım borcunu kendiliğinden ortadan kaldırmaz.",
      "Kurulun zemin kat malikini muaf tutma zorunluluğu yoktur; muafiyet ancak yönetim planı hükmüyle (4/5 değişiklikle) tanınabilir.",
      "Kanunda zemin katlar için asansör giderinin yarısının ödenmesine dair bir kural yoktur.",
      "Asansör düğmesinin iptali mülkiyetten kaynaklanan ortak gider sorumluluğunu kaldırmaz."
    ],
    "tip": "Kullanma hakkından vazgeçmek veya 'ihtiyacım yok' demek ortak gider borcunu kaldırmaz (KMK m.20/son).",
    "lawRef": "634 sayılı KMK m.20/son",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "634 sayılı Kat Mülkiyeti Kanunu m.20"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch5_giderden_kacinma",
    "groupId": "k_ch5_giderden_kacinma",
    "pastPattern": true,
    "origin": "batch_3"
  },
  {
    "id": "b3_17",
    "ch": 5,
    "subtopic": "Yönetim Planı ve Giderlere Katılma",
    "diff": "zor",
    "type": "mevzuat",
    "q": "634 sayılı Kat Mülkiyeti Kanunu'nun 22. maddesi uyarınca ortak gider borcunun teminatı, kiracının sorumluluğu ve kanuni ipotek hakkı hakkında aşağıdakilerden hangisi doğrudur?",
    "opts": [
      "Kiracı, kat malikinin ortak gider borcundan malik ile birlikte sınırsız olarak müteselsilen sorumludur.",
      "Kanuni ipotek yalnızca gecikme tazminatı için kurulabilir, asıl aidat borcunu kapsamaz.",
      "Kanuni ipotek tescili için kat malikleri kurulunun oybirliği ile karar alması şarttır.",
      "Kiracı tarafından ödenen ortak gider borcu, kat malikine olan kira borcundan mahsup edilemez.",
      "Borç için kanuni ipotek tescil edilebilir; kiracının müteselsil sorumluluğu kira miktarı ile sınırlıdır."
    ],
    "ans": 4,
    "exp": "KMK m.22 uyarınca kat malikinin borcu nedeniyle bağımsız bölümde kira akdine veya başka bir sebebe dayanarak devamlı surette faydalananlar da müteselsilen sorumludur; ancak kiracının sorumluluğu ödemekle yükümlü olduğu kira miktarı ile sınırlı olup yaptığı ödeme kira borcundan düşülür. Ayrıca borç ödenmezse diğer kat malikleri lehine kanuni ipotek hakkı tescil edilebilir.",
    "wrongExps": [
      "Kiracının sorumluluğu sınırsız değildir; ödemekle yükümlü olduğu kira tutarıyla sınırlıdır.",
      "Kanuni ipotek asıl gider/avans borcunu ve fer'ilerini birlikte güvence altına alır.",
      "Kanuni ipotek tescili için oybirliği aranmaz; borcun mahkemece tespit edilmesi üzerine yönetici veya kat maliklerinden birinin yazılı istemiyle tescil edilir.",
      "KMK m.22/1 gereği kiracının ödediği ortak gider tutarı kira borcundan düşülür.",
      null
    ],
    "tip": "Kiracı aidattan kira tutarıyla sınırlı müteselsil sorumludur (ödediğini kiradan düşer) + kanuni ipotek hakkı vardır (KMK m.22).",
    "lawRef": "634 sayılı KMK m.22",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "634 sayılı Kat Mülkiyeti Kanunu m.22"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch5_kanuni_ipotek",
    "groupId": "k_ch5_kanuni_ipotek",
    "pastPattern": true,
    "origin": "batch_3"
  },
  {
    "id": "b3_18",
    "ch": 5,
    "subtopic": "Yönetim Planı ve Giderlere Katılma",
    "diff": "zor",
    "type": "vaka",
    "q": "Bir apartmanda ortak gider borcunu sürekli ödemeyen ve diğer kat maliklerinin haklarını çekilmez hâle getiren bir malikin bağımsız bölümünün mülkiyetinin devri istenmektedir. 634 sayılı Kanun'un 25. maddesine göre ortak gider borcu sebebiyle çekilmezlik şartının gerçekleşmiş sayılması için aşağıdaki hâllerden hangisi öngörülmüştür?",
    "opts": [
      "Bir takvim yılı içinde üst üste 2 ay aidat ödenmemesi",
      "Toplam borcun bağımsız bölümün emlak vergisi değerinin %10'unu aşması",
      "İki takvim yılı içinde 3 defa icra veya dava takibine sebep olunması",
      "Beş takvim yılı içinde en az 1 defa icra takibine uğranılması",
      "Yöneticinin noterden tek bir ihtarname göndermesine rağmen 15 gün içinde ödeme yapılmaması"
    ],
    "ans": 2,
    "exp": "KMK m.25/3-a uyarınca ortak giderlerden ve avanstan kendi payına düşen borçları ödemediği için hakkında iki takvim yılı içinde 3 defa icra veya dava takibi yapılmasına sebep olunması hâlinde çekilmezlik şartı gerçekleşmiş sayılır ve bağımsız bölüm mülkiyetinin devri istenebilir.",
    "wrongExps": [
      "İki ay gecikme yalnızca icra takibi ve aylık %5 gecikme tazminatı doğurur; mülkiyet devri sebebi değildir.",
      "Kanunda borcun emlak vergisi değerine oranına bağlı bir çekilmezlik kriteri yoktur.",
      null,
      "Beş yılda 1 takip yeterli değildir; kanun iki takvim yılında 3 defa icra veya dava takibini arar.",
      "Tek bir ihtarnameye uymamak mülkiyetin zorunlu devri için yeterli değildir."
    ],
    "tip": "Kat mülkiyetinin zorunlu devri (KMK m.25): 2 takvim yılında 3 defa icra/dava takibi = çekilmezlik karinesi!",
    "lawRef": "634 sayılı KMK m.25",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "634 sayılı Kat Mülkiyeti Kanunu m.25"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch5_mulkiyet_devri",
    "groupId": "k_ch5_mulkiyet_devri",
    "pastPattern": false,
    "origin": "batch_3"
  },
  {
    "id": "b3_19",
    "ch": 5,
    "subtopic": "Yönetim Planı ve Giderlere Katılma",
    "diff": "orta",
    "type": "istisna",
    "q": "634 sayılı Kat Mülkiyeti Kanunu'nun 24. maddesinin 1. fıkrasına göre tapuda mesken, iş veya ticaret yeri olarak gösterilen bağımsız bölümlerde kurulması KESİN OLARAK YASAK olan sağlık tesisleri arasında aşağıdakilerden hangisi yer almaz (istisna tutulmuştur)?",
    "opts": [
      "Hastane",
      "Dispanser",
      "Klinik ve poliklinik",
      "Muayenehane",
      "Ecza laboratuvarı"
    ],
    "ans": 3,
    "exp": "KMK m.24/1 uyarınca anagayrimenkulün kütükte mesken, iş veya ticaret yeri olarak gösterilen bağımsız bölümünde hastane, dispanser, klinik, poliklinik, ecza laboratuvarı gibi müesseseler kurulamaz; ancak dispanser, klinik, poliklinik niteliğinde olmayan MUAYENEHANELER bu yasağın dışındadır.",
    "wrongExps": [
      "Hastane kurulması KMK m.24/1 gereği kesin olarak yasaktır.",
      "Dispanser kurulması KMK m.24/1 uyarınca kesin yasak kapsamındadır.",
      "Klinik ve poliklinik açılması KMK m.24/1 gereği kesin olarak yasaktır.",
      null,
      "Ecza laboratuvarı KMK m.24/1'de sayılan kesin yasak tesisler arasındadır."
    ],
    "tip": "KMK m.24/1 kesin yasak: Hastane, dispanser, klinik, poliklinik, ecza laboratuvarı. İSTİSNA: Muayenehane!",
    "lawRef": "634 sayılı KMK m.24/1",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "634 sayılı Kat Mülkiyeti Kanunu m.24"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch5_yasak_isler_saglik",
    "groupId": "k_ch5_yasak_isler_saglik",
    "pastPattern": true,
    "origin": "batch_3"
  },
  {
    "id": "b3_20",
    "ch": 5,
    "subtopic": "Yönetim Planı ve Giderlere Katılma",
    "diff": "orta",
    "type": "vaka",
    "q": "Tapuda mesken olarak kayıtlı bir bağımsız bölümde lokanta veya kahvehane açılmak istenmektedir. 634 sayılı Kat Mülkiyeti Kanunu'nun 24. maddesine göre bu faaliyetin yapılabilmesi için kat malikleri kurulunda hangi karar yeter sayısı aranır?",
    "opts": [
      "Katılanların salt çoğunluğu",
      "Bütün kat maliklerinin oybirliği",
      "Bütün kat maliklerinin 4/5 çoğunluğu",
      "Sayı ve arsa payı çoğunluğu",
      "Sadece zemin kat maliklerinin 2/3 çoğunluğu"
    ],
    "ans": 1,
    "exp": "KMK m.24/2 uyarınca tapuda mesken olarak gösterilen bağımsız bölümde sinema, tiyatro, kahvehane, gazino, pavyon, bar, kulüp, dans salonu, fırın, lokanta, pastane, süthane, imalathane, boyahane, basımevi, dükkân, galeri ve çarşı gibi yerler ancak kat malikleri kurulunun OYBİRLİĞİ ile vereceği kararla açılabilir.",
    "wrongExps": [
      "Salt çoğunluk yalnızca olağan yönetim işleri için yeterlidir.",
      null,
      "4/5 çoğunluk yönetim planı değişikliği ve ortak yer tadilatında uygulanır; meskende lokanta açmaya yetmez.",
      "Sayı ve arsa payı çoğunluğu yönetici/denetçi seçimi ve faydalı yeniliklerde aranır.",
      "Zemin kat maliklerinin kararı değil, tüm kat maliklerinin oybirliği gerekir."
    ],
    "tip": "Meskende lokanta, kahvehane, sinema, fırın, dükkân, galeri açma = OYBİRLİĞİ (KMK m.24/2).",
    "lawRef": "634 sayılı KMK m.24/2",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "634 sayılı Kat Mülkiyeti Kanunu m.24"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch5_yasak_isler_oybirligi",
    "groupId": "k_ch5_yasak_isler_oybirligi",
    "pastPattern": true,
    "origin": "batch_3"
  },
  {
    "id": "b3_21",
    "ch": 5,
    "subtopic": "Yönetim Planı ve Giderlere Katılma",
    "diff": "orta",
    "type": "oran",
    "q": "634 sayılı Kat Mülkiyeti Kanunu'nun 28. maddesine göre bütün kat maliklerini bağlayan sözleşme hükmündeki yönetim planının değiştirilebilmesi için gereken karar yeter sayısı aşağıdakilerden hangisidir?",
    "opts": [
      "Bütün kat maliklerinin 4/5 oyu",
      "Sayı ve arsa payı bakımından yarıdan fazlası",
      "Bütün kat maliklerinin 2/3 oyu",
      "Toplantıya katılanların salt çoğunluğu",
      "Bütün kat maliklerinin oybirliği"
    ],
    "ans": 0,
    "exp": "KMK m.28/3 uyarınca yönetim planının değiştirilmesi için bütün kat maliklerinin beşte dördünün (4/5) oyu şarttır.",
    "wrongExps": [
      null,
      "Sayı ve arsa payı çoğunluğu yönetici seçimi ve faydalı yenilikler içindir.",
      "2/3 çoğunluk yönetim planı değişikliğinde yeterli değildir.",
      "Salt çoğunlukla yönetim planı değiştirilemez.",
      "Yönetim planının ilk kuruluşunda tüm maliklerin imzası gerekir; ancak sonradan değiştirilmesinde oybirliği değil 4/5 çoğunluk aranır."
    ],
    "tip": "Yönetim planı değişikliği = Tüm kat maliklerinin 4/5'i (KMK m.28).",
    "lawRef": "634 sayılı KMK m.28",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "634 sayılı Kat Mülkiyeti Kanunu m.28"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch5_yonetim_plani",
    "groupId": "k_ch5_yonetim_plani",
    "pastPattern": true,
    "origin": "batch_3"
  },
  {
    "id": "b3_22",
    "ch": 5,
    "subtopic": "Kat Malikleri Kurulu ve Karar Yeter Sayıları",
    "diff": "orta",
    "type": "sure",
    "q": "634 sayılı Kat Mülkiyeti Kanunu'nun 29. maddesi uyarınca kat malikleri kurulunun olağanüstü toplantıya çağrılmasında çağrı yazısı toplantı tarihinden en az kaç gün önce tebliğ edilmeli ve ilk toplantıda yeter sayı sağlanamazsa ikinci toplantı ilk toplantıdan en az kaç, en geç kaç gün sonra yapılmalıdır?",
    "opts": [
      "En az 7 gün önce çağrı; ikinci toplantı en az 7, en geç 15 gün sonra",
      "En az 30 gün önce çağrı; ikinci toplantı en az 7, en geç 15 gün sonra",
      "En az 15 gün önce çağrı; ikinci toplantı en az 15, en geç 30 gün sonra",
      "En az 15 gün önce çağrı; ikinci toplantı en az 7, en geç 15 gün sonra",
      "En az 10 gün önce çağrı; ikinci toplantı en az 5, en geç 10 gün sonra"
    ],
    "ans": 3,
    "exp": "KMK m.29/2 uyarınca olağanüstü toplantı çağrısı istenilen tarihten en az 15 gün önce bütün kat maliklerine imzalattırılmak veya taahhütlü mektupla bildirilmek suretiyle yapılır. İlk toplantıda yeter sayı sağlanamazsa ikinci toplantı, ilk toplantıdan en az 7 gün ve en geç 15 gün sonra yapılır.",
    "wrongExps": [
      "Olağanüstü toplantı çağrısı 7 gün değil, en az 15 gün önce yapılmalıdır.",
      "Çağrı süresi 30 gün değil 15 gündür.",
      "İkinci toplantı 15–30 gün sonra değil, en az 7 ve en geç 15 gün içinde yapılmalıdır.",
      null,
      "10 gün çağrı ve 5–10 gün aralık KMK m.29'da öngörülen süreler değildir."
    ],
    "tip": "Olağanüstü çağrı: en az 15 gün önce. 1. ve 2. toplantı arası: en az 7, en geç 15 gün (KMK m.29).",
    "lawRef": "634 sayılı KMK m.29",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "634 sayılı Kat Mülkiyeti Kanunu m.29"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch5_toplanti_cagri",
    "groupId": "k_ch5_toplanti_cagri",
    "pastPattern": true,
    "origin": "batch_3"
  },
  {
    "id": "b3_23",
    "ch": 5,
    "subtopic": "Kat Malikleri Kurulu ve Karar Yeter Sayıları",
    "diff": "orta",
    "type": "karsilastirma",
    "q": "634 sayılı Kat Mülkiyeti Kanunu'nun 30. maddesi uyarınca kat malikleri kurulunun birinci ve ikinci toplantılarındaki toplantı ve olağan karar yeter sayıları hakkında aşağıdakilerden hangisi doğrudur?",
    "opts": [
      "Her iki toplantıda da kat maliklerinin sayı ve arsa payı bakımından yarıdan fazlasının katılımı zorunludur.",
      "İlk toplantıda sayı ve arsa payı yarıdan fazlası aranır; ikinci toplantıda nisapsız katılanların salt çoğunluğu yeterlidir.",
      "Birinci toplantıda yalnızca sayı çoğunluğu aranır; ikinci toplantıda ise arsa payı çoğunluğu gerekir.",
      "Birinci toplantıda 2/3 çoğunluk, ikinci toplantıda ise en az 1/3 katılım zorunludur.",
      "İkinci toplantıda karar alınabilmesi için tüm kat maliklerinin en az 1/4'ünün olumlu oyu şarttır."
    ],
    "ans": 1,
    "exp": "KMK m.30 uyarınca kat malikleri kurulu birinci toplantıda sayı ve arsa payı bakımından yarıdan fazlasıyla toplanır ve oy çokluğuyla karar verir. Yeter sayı sağlanamadığı için yapılan ikinci toplantıda toplantı yeter sayısı aranmaz ve kararlar (özel nisap gerektirenler hariç) katılanların salt çoğunluğu ile alınır.",
    "wrongExps": [
      "İkinci toplantıda sayı ve arsa payı bakımından yarıdan fazla katılım şartı aranmaz.",
      null,
      "Birinci toplantıda hem sayı hem arsa payı bakımından yarıdan fazla (çifte çoğunluk) aranır.",
      "2/3 veya 1/3 toplantı nisapları KMK m.30'da yer almaz.",
      "Üye tam sayısının 1/4'ü kuralı Belediye Kanunu meclis kararlarına aittir, KMK'da yoktur."
    ],
    "tip": "1. toplantı = Sayı + Arsa Payı yarıdan fazlası. 2. toplantı = Toplantı nisabı YOK, katılanların salt çoğunluğu (KMK m.30).",
    "lawRef": "634 sayılı KMK m.30",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "634 sayılı Kat Mülkiyeti Kanunu m.30"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch5_toplanti_nisap",
    "groupId": "k_ch5_toplanti_nisap",
    "pastPattern": true,
    "origin": "batch_3"
  },
  {
    "id": "b3_24",
    "ch": 5,
    "subtopic": "Kat Malikleri Kurulu ve Karar Yeter Sayıları",
    "diff": "zor",
    "type": "hesaplama",
    "q": "15 bağımsız bölümlü bir apartmanda 8 bağımsız bölümün maliki olan Bay (A), kat malikleri kurulu toplantısında 634 sayılı Kanun'un 31. maddesine göre en fazla kaç oy kullanabilir?",
    "opts": [
      "1 oy",
      "3 oy",
      "8 oy",
      "7 oy",
      "5 oy"
    ],
    "ans": 4,
    "exp": "KMK m.31/2 uyarınca bir kişi birden fazla bağımsız bölüme malikse her bağımsız bölüm için ayrı bir oy hakkı vardır; ancak malik olduğu bağımsız bölümlerin sayısı ne olursa olsun sahip olacağı oy sayısı bütün oyların üçte birinden (1/3) fazla olamaz. 15 / 3 = 5 oy.",
    "wrongExps": [
      "Tek oy kuralı yalnızca tek bağımsız bölüme sahip olanlar veya paylı tek bölüm temsilcisi içindir.",
      "3 oy, 1/5 oranına denk gelir; kanuni üst sınır 1/3'tür.",
      "8 oy, malikin sahip olduğu bölüm sayısıdır ancak 1/3 tavan kuralı gereği 5 oyla sınırlandırılır.",
      "7 oy, toplam oyların 1/3'ü olan 5 oyu aştığı için kullanılamaz.",
      null
    ],
    "tip": "Tek malikin oy üst sınırı: Toplam oyların 1/3'ü (kesirler dikkate alınmaz) (KMK m.31/2).",
    "lawRef": "634 sayılı KMK m.31/2",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "634 sayılı Kat Mülkiyeti Kanunu m.31"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch5_oy_siniri",
    "groupId": "k_ch5_oy_siniri",
    "pastPattern": true,
    "origin": "batch_3"
  },
  {
    "id": "b3_25",
    "ch": 5,
    "subtopic": "Kat Malikleri Kurulu ve Karar Yeter Sayıları",
    "diff": "zor",
    "type": "hesaplama",
    "q": "634 sayılı Kat Mülkiyeti Kanunu'nun 31. maddesine göre vekâletle oy kullanma sınırı dikkate alındığında; (I) 60 bağımsız bölümlü bir sitede ve (II) 36 bağımsız bölümlü bir apartmanda, bir kişi vekil olarak en fazla kaç kat malikini temsil edebilir?",
    "opts": [
      "I: 2 kişi — II: 2 kişi",
      "I: 6 kişi — II: 3 kişi",
      "I: 3 kişi — II: 2 kişi",
      "I: 5 kişi — II: 4 kişi",
      "I: 3 kişi — II: 1 kişi"
    ],
    "ans": 2,
    "exp": "KMK m.31/4 uyarınca bir kişi, oy sayısının %5'inden fazlasını kullanmak üzere vekil tayin edilemez; ancak 40 ve daha az sayıdaki kat mülkiyetine tabi taşınmazlarda bir kişi en fazla 2 kişiye vekâlet edebilir. 60 × %5 = 3 kişi; 36 bağımsız bölüm (≤40) için en fazla 2 kişidir.",
    "wrongExps": [
      "60 bağımsız bölüm 40'ı aştığından %5 kuralı (3 kişi) uygulanır, 2 ile sınırlı kalmaz.",
      "%10 değil %5 sınırı uygulanır; 40 ve altında da üst sınır 2 kişidir.",
      null,
      "5 ve 4 kişi kanundaki %5 ve 2 kişi sınırlarını aşmaktadır.",
      "40 ve daha az bağımsız bölümlü yapıda vekil en fazla 1 değil 2 kişiyi temsil edebilir."
    ],
    "tip": "Vekil sınırı: >40 bölümde en fazla %5; ≤40 bölümde en fazla 2 kişi (KMK m.31/4).",
    "lawRef": "634 sayılı KMK m.31/4",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "634 sayılı Kat Mülkiyeti Kanunu m.31"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch5_vekalet_siniri",
    "groupId": "k_ch5_vekalet_siniri",
    "pastPattern": true,
    "origin": "batch_3"
  },
  {
    "id": "b3_26",
    "ch": 5,
    "subtopic": "Kat Malikleri Kurulu ve Karar Yeter Sayıları",
    "diff": "zor",
    "type": "oncul",
    "q": "634 sayılı Kat Mülkiyeti Kanunu'nda öngörülen karar yeter sayılarına ilişkin aşağıdaki eşleştirmelerden hangileri doğrudur?\nI. Ortak yerlerin daha rahat kullanılmasına yarayan faydalı yenilik ve ilaveler → Sayı ve arsa payı çoğunluğu\nII. Ortak yerlerde inşaat, onarım, tesis ve dış cephenin değişik renkte boyanması → Bütün kat maliklerinin 4/5 yazılı rızası\nIII. Anagayrimenkule yeni kat ilavesi veya çekme katın tam kata çevrilmesi → Bütün kat maliklerinin 4/5 çoğunluğu\nIV. Anagayrimenkulün dış duvarlarının veya çatısının reklam amacıyla kiralanması → Bütün kat maliklerinin oybirliği",
    "opts": [
      "Yalnız I, II ve IV",
      "Yalnız I ve II",
      "Yalnız II, III ve IV",
      "Yalnız I ve IV",
      "I, II, III ve IV"
    ],
    "ans": 0,
    "exp": "KMK m.42 (faydalı yenilikler = sayı + arsa payı çoğunluğu), m.19/2 (ortak yerlerde inşaat/onarım/dış cephe boyası = 4/5 yazılı rıza) ve m.45 (dış duvar/çatı reklam kiralaması = oybirliği) doğrudur. Ancak III. öncüldeki kat ilavesi (m.44) 4/5 değil OYBİRLİĞİ gerektirir.",
    "wrongExps": [
      null,
      "IV. öncüldeki dış duvar/çatı reklam kiralaması KMK m.45 uyarınca oybirliği gerektirdiğinden doğrudur.",
      "III. öncül yanlıştır; KMK m.44 gereği yeni kat ilavesi oybirliğiyle mümkündür.",
      "II. öncüldeki 4/5 yazılı rıza kuralı KMK m.19/2'ye göre doğrudur.",
      "III. öncül hatalı olduğundan tüm öncüller doğru değildir."
    ],
    "tip": "Faydalı yenilik = Sayı+Arsa Payı (m.42); Ortak yer tadilat/dış cephe = 4/5 (m.19); Kat ilavesi & reklam kirası = Oybirliği (m.44–45).",
    "lawRef": "634 sayılı KMK m.19, m.42, m.44, m.45",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "634 sayılı Kat Mülkiyeti Kanunu m.19, m.42, m.44, m.45"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch5_karar_nisaplari",
    "groupId": "k_ch5_karar_nisaplari",
    "pastPattern": true,
    "origin": "batch_3"
  },
  {
    "id": "b3_27",
    "ch": 5,
    "subtopic": "Kat Malikleri Kurulu ve Karar Yeter Sayıları",
    "diff": "zor",
    "type": "vaka",
    "q": "Engelli bir kat maliki, apartman girişine tekerlekli sandalye rampası yapılması için proje tadilatı talep etmiştir. 634 sayılı Kanun'un 42. maddesinin 2. fıkrasına göre bu talep üzerine kat malikleri kurulu en geç ne kadar sürede toplanmalı ve hangi çoğunlukla karar vermelidir?",
    "opts": [
      "Kurul toplantısına gerek olmadan yönetici tek başına karar verip yaptırmalıdır.",
      "En geç 15 gün içinde toplanmalı, 4/5 çoğunlukla karar vermelidir.",
      "En geç 3 ay içinde toplanmalı, bütün kat maliklerinin oybirliğiyle karar vermelidir.",
      "En geç 1 ay içinde toplanmalı, toplantıya katılanların salt çoğunluğuyla karar vermelidir.",
      "En geç 3 ay içinde toplanmalı, kat maliklerinin sayı ve arsa payı çoğunluğuyla karar vermelidir."
    ],
    "ans": 4,
    "exp": "KMK m.42/2 uyarınca engellilerin yaşamı için zorunluluk göstermesi hâlinde proje tadili, kat maliklerinin en geç 3 ay içinde yapacakları toplantıda görüşülerek sayı ve arsa payı çoğunluğu ile karara bağlanır; bu sürede toplantı yapılmaz veya talep reddedilirse bina güvenliğinin tehlikeye sokulmadığını bildiren komisyon raporuyla yetkili merciden proje tadili alınabilir.",
    "wrongExps": [
      "Yönetici tek başına proje tadilatı kararı alamaz; kurul kararı veya reddi hâlinde ilgili komisyon raporu gerekir.",
      "15 gün ve 4/5 çoğunluk aranmaz; kanun en geç 3 ay içinde sayı ve arsa payı çoğunluğuyla karar verilmesini öngörür.",
      "Engellilerin yaşamı için zorunlu proje tadilatında oybirliği değil sayı ve arsa payı çoğunluğu yeterlidir.",
      "Süre 1 ay değil 3 aydır ve yalnızca katılanların salt çoğunluğu değil sayı ve arsa payı çoğunluğu aranır.",
      null
    ],
    "tip": "Engelliler için zorunlu proje tadili: En geç 3 ay içinde toplantı + sayı ve arsa payı çoğunluğu (KMK m.42/2).",
    "lawRef": "634 sayılı KMK m.42/2",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "634 sayılı Kat Mülkiyeti Kanunu m.42/2"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch5_engelli_tadilat",
    "groupId": "k_ch5_engelli_tadilat",
    "pastPattern": false,
    "origin": "batch_3"
  },
  {
    "id": "b3_28",
    "ch": 5,
    "subtopic": "Kat Malikleri Kurulu ve Karar Yeter Sayıları",
    "diff": "orta",
    "type": "oran",
    "q": "634 sayılı Kat Mülkiyeti Kanunu'nun 34. maddesine göre anagayrimenkulde yönetici atanması kaç ve daha fazla bağımsız bölüm bulunması hâlinde mecburidir ve yönetici hangi çoğunlukla seçilir?",
    "opts": [
      "4 ve daha fazla bağımsız bölüm — katılanların salt çoğunluğu",
      "6 ve daha fazla bağımsız bölüm — sayı ve arsa payı çoğunluğu",
      "8 ve daha fazla bağımsız bölüm — sayı ve arsa payı çoğunluğu",
      "8 ve daha fazla bağımsız bölüm — 4/5 çoğunluk",
      "10 ve daha fazla bağımsız bölüm — sayı ve arsa payı çoğunluğu"
    ],
    "ans": 2,
    "exp": "KMK m.34 uyarınca anagayrimenkulün 8 veya daha fazla bağımsız bölümü varsa yönetici atanması mecburidir. Yönetici, kat maliklerinin hem sayı hem arsa payı bakımından çoğunluğu tarafından atanır.",
    "wrongExps": [
      "4 bağımsız bölüm zorunluluk eşiği değildir; ayrıca salt çoğunluk yeterli değildir.",
      "6 bağımsız bölüm değil, 8 ve daha fazla bağımsız bölümde yönetici mecburidir.",
      null,
      "Yönetici atanmasında 4/5 değil sayı ve arsa payı çoğunluğu aranır.",
      "10 bağımsız bölüm değil 8 bağımsız bölüm kanuni eşiktir."
    ],
    "tip": "8+ bağımsız bölüm = yönetici ZORUNLU (sayı + arsa payı çoğunluğu). Sulh hâkimi atarsa 6 ay değiştirilemez (KMK m.34).",
    "lawRef": "634 sayılı KMK m.34",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "634 sayılı Kat Mülkiyeti Kanunu m.34"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch5_yonetici_atanmasi",
    "groupId": "k_ch5_yonetici_atanmasi",
    "pastPattern": true,
    "origin": "batch_3"
  },
  {
    "id": "b3_29",
    "ch": 5,
    "subtopic": "Kat Malikleri Kurulu ve Karar Yeter Sayıları",
    "diff": "zor",
    "type": "mevzuat",
    "q": "634 sayılı Kat Mülkiyeti Kanunu'nun 36 ve 40. maddeleri uyarınca kat malikleri arasından seçilen yöneticinin hakları ve defter tutma yükümlülüğü hakkında aşağıdakilerden hangisi doğrudur?",
    "opts": [
      "Kat maliki olan yönetici, yönetim planında veya kurul kararında ücret belirlenmemişse normal yönetim giderlerinin tamamından muaf tutulur.",
      "Yönetici, defter ve belgeleri yalnızca görev süresince saklar; görev bitiminde imha edebilir.",
      "Dışarıdan atanan profesyonel yöneticiye ücret ödenebilmesi için tüm kat maliklerinin oybirliği gerekir.",
      "Kat maliki yönetici normal yönetim giderlerinin yarısına katılmaz; karar defteri Ocak sonuna kadar notere kapatılır.",
      "Sulh hukuk mahkemesince atanan yönetici, kat malikleri kurulunca 1 yıl geçmedikçe değiştirilemez."
    ],
    "ans": 3,
    "exp": "KMK m.40/2 uyarınca kat malikleri arasından atanmış yönetici, normal yönetim giderlerine katılıp katılmayacağı kararlaştırılmamışsa, kendisine düşen normal yönetim giderlerinin YARISINA katılmaz. KMK m.36/2 gereği yönetici, her takvim yılının bitmesinden başlayarak 1 ay içinde (Ocak ayı sonuna kadar) karar defterini notere kapattırmakla yükümlüdür.",
    "wrongExps": [
      "Karar yoksa normal yönetim giderlerinin tamamından değil, yalnızca yarısından muaf olur.",
      "Yönetici belgeleri muntazam bir dosyada saklayıp yeni yöneticiye devretmek zorundadır.",
      "Dışarıdan atanan yönetici sözleşmede belirlenen ücreti (veya mahkemece takdir edilen ücreti) alır; oybirliği aranmaz.",
      null,
      "KMK m.34/son gereği mahkemece atanan yönetici 1 yıl değil, 6 ay geçmedikçe değiştirilemez."
    ],
    "tip": "Kat maliki yönetici (karar yoksa) normal yönetim giderlerinin 1/2'sine katılmaz (m.40); defter kapanış tasdiki Ocak sonu (m.36).",
    "lawRef": "634 sayılı KMK m.34, m.36, m.40",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "634 sayılı Kat Mülkiyeti Kanunu m.36, m.40"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch5_yonetici_hak_defter",
    "groupId": "k_ch5_yonetici_hak_defter",
    "pastPattern": true,
    "origin": "batch_3"
  },
  {
    "id": "b3_30",
    "ch": 5,
    "subtopic": "Kat Malikleri Kurulu ve Karar Yeter Sayıları",
    "diff": "orta",
    "type": "olumsuz",
    "q": "634 sayılı Kat Mülkiyeti Kanunu'nun 41. maddesinde düzenlenen denetçi ve denetim kurulu hakkında aşağıdaki ifadelerden hangisi yanlıştır?",
    "opts": [
      "Kat malikleri kurulu, yöneticinin görevindeki tutumunu devamlı olarak denetler ve haklı bir sebebin çıkması hâlinde onu her zaman değiştirebilir.",
      "Denetçi veya denetim kurulu üyeleri, kat malikleri dışından serbest muhasebeci veya avukatlar arasından da seçilebilir.",
      "Denetçi veya 3 kişilik denetim kurulu, kat maliklerinin sayı ve arsa payı çoğunluğuyla seçilir.",
      "Denetim kurulu, yönetim planında yazılı zamanlarda, zaman yazılmamışsa her takvim yılının birinci ayı içinde kat malikleri kuruluna rapor verir.",
      "Denetim sonuçları ve alınan kararlar, sayfaları noter mührüyle onaylı bir deftere yazılarak tarih ve imza konur."
    ],
    "ans": 1,
    "exp": "KMK m.41/3 uyarınca yönetici dışarıdan atanabileceği hâlde, denetçi veya denetim kurulu üyelerinin mutlaka KAT MALİKLERİ ARASINDAN sayı ve arsa payı çoğunluğuyla seçilmesi zorunludur; dışarıdan denetçi seçilemez.",
    "wrongExps": [
      "KMK m.41/1 uyarınca kurul yöneticiyi sürekli denetler ve haklı sebeple her zaman değiştirebilir.",
      null,
      "KMK m.41/3 gereği denetçi veya 3 kişilik denetim kurulu sayı ve arsa payı çoğunluğuyla seçilir.",
      "KMK m.41/4 uyarınca belirli zaman yoksa her takvim yılının birinci ayı (Ocak) içinde rapor sunulur.",
      "KMK m.41/son gereği denetim raporları noter onaylı deftere işlenip imzalanır."
    ],
    "tip": "Yönetici dışarıdan seçilebilir (m.34), ancak DENETÇİ / DENETİM KURULU mutlaka kat malikleri arasından seçilir (m.41)!",
    "lawRef": "634 sayılı KMK m.41",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "634 sayılı Kat Mülkiyeti Kanunu m.41"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch5_denetci",
    "groupId": "k_ch5_denetci",
    "pastPattern": true,
    "origin": "batch_3"
  },
  {
    "id": "b3_31",
    "ch": 5,
    "subtopic": "Kat Malikleri Kurulu ve Karar Yeter Sayıları",
    "diff": "zor",
    "type": "sure",
    "q": "634 sayılı Kat Mülkiyeti Kanunu'nun 33. maddesine göre kat malikleri kurulu kararına karşı iptal davası açma süreleri ve görevli mahkeme aşağıdakilerin hangisinde doğru verilmiştir?",
    "opts": [
      "Toplantıya katılan aykırı oy sahibi 1 ay, katılmayan öğrenmeden 1 ay ve her hâlde 6 ay — Sulh Hukuk Mahkemesi",
      "Toplantıya katılan aykırı oy sahibi 15 gün, katılmayan öğrenmeden 1 ay ve her hâlde 3 ay — Asliye Hukuk Mahkemesi",
      "Toplantıya katılan aykırı oy sahibi 30 gün, katılmayan öğrenmeden 60 gün ve her hâlde 1 yıl — Sulh Hukuk Mahkemesi",
      "Toplantıya katılan veya katılmayan tüm malikler için karar tarihinden itibaren 6 ay — Sulh Hukuk Mahkemesi",
      "Toplantıya katılan aykırı oy sahibi 1 ay, katılmayan öğrenmeden 3 ay ve her hâlde 1 yıl — Asliye Hukuk Mahkemesi"
    ],
    "ans": 0,
    "exp": "KMK m.33/1 uyarınca kurul toplantısına katılan ancak aykırı oy kullanan her kat maliki karar tarihinden itibaren 1 ay içinde, toplantıya katılmayan her kat maliki kararı öğrenmesinden itibaren 1 ay içinde ve her hâlde karar tarihinden başlayarak 6 ay içinde anagayrimenkulün bulunduğu yerdeki Sulh Hukuk Mahkemesine iptal davası açabilir (yok veya mutlak butlanla hükümsüz kararlarda süre koşulu aranmaz).",
    "wrongExps": [
      null,
      "15 gün ve 3 ay süreleri ile Asliye Hukuk Mahkemesi bilgisi yanlıştır.",
      "Katılmayan için 60 gün ve 1 yıl değil, öğrenmeden 1 ay ve her hâlde 6 aydır.",
      "Toplantıya katılıp aykırı oy kullanan malik için süre 6 ay değil, karar tarihinden itibaren 1 aydır.",
      "Görevli mahkeme Asliye Hukuk değil Sulh Hukuk Mahkemesidir ve süreler 3 ay/1 yıl değildir."
    ],
    "tip": "Kurul kararının iptali (KMK m.33): Katılan aykırı oy = 1 ay; Katılmayan = öğrenmeden 1 ay, her hâlde 6 ay → Sulh Hukuk!",
    "lawRef": "634 sayılı KMK m.33",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "634 sayılı Kat Mülkiyeti Kanunu m.33"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch5_iptal_davasi",
    "groupId": "k_ch5_iptal_davasi",
    "pastPattern": true,
    "origin": "batch_3"
  },
  {
    "id": "b3_32",
    "ch": 5,
    "subtopic": "Kat Malikleri Kurulu ve Karar Yeter Sayıları",
    "diff": "orta",
    "type": "merci",
    "q": "634 sayılı Kat Mülkiyeti Kanunu'nun Ek 1. maddesi uyarınca bu Kanunun uygulanmasından doğacak her türlü anlaşmazlıkta değerine veya miktarına bakılmaksızın görevli mahkeme aşağıdakilerden hangisidir?",
    "opts": [
      "Asliye Hukuk Mahkemesi",
      "Tüketici Mahkemesi",
      "Asliye Ticaret Mahkemesi",
      "Sulh Hukuk Mahkemesi",
      "İdare Mahkemesi"
    ],
    "ans": 3,
    "exp": "KMK Ek m.1 uyarınca Kat Mülkiyeti Kanunu'nun uygulanmasından doğacak her türlü anlaşmazlık, dava konusunun değerine bakılmaksızın Sulh Hukuk Mahkemelerinde çözümlenir.",
    "wrongExps": [
      "Asliye Hukuk Mahkemesi genel görevli mahkeme olmakla birlikte KMK uyuşmazlıklarında görevli değildir.",
      "Tüketici Mahkemesi tüketici işlemlerine bakar; kat malikleri arası KMK uyuşmazlıkları Sulh Hukuk'ta görülür.",
      "Asliye Ticaret Mahkemesi ticari davalara bakar, kat mülkiyeti uyuşmazlıklarında görevli değildir.",
      null,
      "İdare Mahkemesi idari işlemlere ilişkin davalara bakar."
    ],
    "tip": "KMK'dan doğan her türlü uyuşmazlık → Değerine bakılmaksızın Sulh Hukuk Mahkemesi (KMK Ek m.1).",
    "lawRef": "634 sayılı KMK Ek m.1",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "634 sayılı Kat Mülkiyeti Kanunu Ek m.1"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch5_gorevli_mahkeme",
    "groupId": "k_ch5_gorevli_mahkeme",
    "pastPattern": true,
    "origin": "batch_3"
  },
  {
    "id": "b3_33",
    "ch": 5,
    "subtopic": "Bağımsız Bölüm, Eklenti ve Ortak Yerler",
    "diff": "zor",
    "type": "oncul",
    "q": "634 sayılı Kat Mülkiyeti Kanunu'nun 57–65. maddelerinde (7392 sayılı Kanunla değişik) düzenlenen devre mülk hakkına ilişkin aşağıdaki ifadelerden hangileri doğrudur?\nI. Devre mülk hakkı yalnızca mesken olarak kullanılmaya elverişli yapı veya bağımsız bölümlerde kurulabilir.\nII. Devre mülk hakkının yılın belirli dönemlerine ayrılması ve 7 günden daha az süreli olmaması gerekir.\nIII. Devre mülk hakkı sahipleri, sözleşmede aksi kararlaştırılmadıkça ortaklığın giderilmesini isteyemez.\nIV. Devre mülk hakkı, müşterek mülkiyet payına bağlı bir irtifak hakkı olup tapu kütüğünün beyanlar hanesine işaret edilir.",
    "opts": [
      "Yalnız I ve III",
      "I, II, III ve IV",
      "Yalnız II ve IV",
      "Yalnız I, II ve IV",
      "Yalnız I, III ve IV"
    ],
    "ans": 1,
    "exp": "KMK m.57–63 uyarınca devre mülk hakkı sadece mesken niteliğindeki yapı/bağımsız bölümlerde müşterek mülkiyet payına bağlı irtifak hakkı olarak kurulur (I, IV), 7392 sayılı Kanun değişikliğiyle dönem süresi en az 7 gündür (II) ve sözleşmede aksi kararlaştırılmadıkça ortaklığın giderilmesi istenemez (III).",
    "wrongExps": [
      "II (7 gün asgari süre) ve IV (beyanlar hanesine işaret) de kanunun açık hükümleridir.",
      null,
      "I ve III. öncüller de KMK m.57 ve m.63 uyarınca doğrudur.",
      "III. öncül KMK m.63'e göre doğrudur; ortaklığın giderilmesi istenemez.",
      "II. öncül 7392 sayılı Kanunla (2022) 15 günden 7 güne indirildiği için güncel mevzuata göre doğrudur."
    ],
    "tip": "Devre mülk (KMK m.57–63): Sadece meskende + en az 7 gün (7392 s.K. güncel!) + izale-i şüyu yok + beyanlar hanesine işlenir.",
    "lawRef": "634 sayılı KMK m.57–63 (7392 s.K. değişik)",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "634 sayılı Kat Mülkiyeti Kanunu m.57–63",
      "7392 sayılı Kanun"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch5_devre_mulk",
    "groupId": "k_ch5_devre_mulk",
    "pastPattern": true,
    "origin": "batch_3"
  },
  {
    "id": "b3_34",
    "ch": 5,
    "subtopic": "Kat Malikleri Kurulu ve Karar Yeter Sayıları",
    "diff": "zor",
    "type": "sure",
    "q": "634 sayılı Kat Mülkiyeti Kanunu'nun 73. maddesi uyarınca toplu yapılarda yönetim planında öngörülen geçici yönetim, en geç toplu yapının bitimini izleyen 1 yıl sonrasına kadar ve her hâlde toplu yapı kapsamındaki ilk yapı ruhsatının alınmasından itibaren en fazla kaç yıl süreyle devam edebilir?",
    "opts": [
      "3 yıl",
      "5 yıl",
      "7 yıl",
      "15 yıl",
      "10 yıl"
    ],
    "ans": 4,
    "exp": "KMK m.73/2 uyarınca toplu yapılarda geçici yönetim en geç toplu yapının bitimini izleyen 1 yıl sonrasına kadar devam edebilir; ancak bu süre, her hâlde toplu yapı kapsamındaki ilk yapı ruhsatının alınmasından itibaren 10 yıl geçmekle sona erer.",
    "wrongExps": [
      "3 yıl, geçici yönetim için öngörülen azami süre değildir.",
      "5 yıl, kat irtifakında yapının tamamlanma süresidir; toplu yapı geçici yönetim üst sınırı 10 yıldır.",
      "7 yıl, KMK m.73'te yer alan bir süre değildir.",
      "15 yıl, 4708 sayılı Kanun'da taşıyıcı sistem sorumluluk süresidir.",
      null
    ],
    "tip": "Toplu yapıda geçici yönetim: Bitimden max 1 yıl, her hâlde ilk ruhsattan max 10 yıl (KMK m.73).",
    "lawRef": "634 sayılı KMK m.73",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "634 sayılı Kat Mülkiyeti Kanunu m.73"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch5_toplu_yapi",
    "groupId": "k_ch5_toplu_yapi",
    "pastPattern": true,
    "origin": "batch_3"
  },
  {
    "id": "b3_35",
    "ch": 8,
    "subtopic": "Kamu Yararı Kararı ve Onay Mercileri",
    "diff": "kolay",
    "type": "mevzuat",
    "q": "2942 sayılı Kamulaştırma Kanunu'nun temel ilkeleri çerçevesinde kamulaştırma işleminin başlatılabilmesi için aşağıdakilerden hangisi zorunlu şartlardan biridir?",
    "opts": [
      "Kamulaştırma işleminin mutlaka özel hukuk tüzel kişisi eliyle yürütülmesi",
      "Taşınmaz malikinin işlem öncesinde yazılı muvafakatinin alınması",
      "Kamulaştırma bedelinin tamamı için yeterli ödeneğin önceden temin edilmiş olması",
      "Bedelin her hâlde en az üç yıllık eşit taksitler hâlinde ödenmesi",
      "Taşınmazın öncelikle hazine adına kiralanmış olması"
    ],
    "ans": 2,
    "exp": "2942 sayılı Kanun m.3 uyarınca idareler, yeterli ödenek temin etmeden kamulaştırma işlemlerine başlayamazlar; ayrıca bedelin nakden ve peşin ödenmesi esastır.",
    "wrongExps": [
      "Kamulaştırma yetkisi yalnızca Devlet ve kamu tüzel kişilerine aittir.",
      "Kamulaştırma, kamu yararı gereği malikin rızası aranmaksızın yapılan cebri bir idari işlemdir.",
      null,
      "Esas olan nakden ve peşin ödemedir; taksitlendirme yalnızca Kanunda sayılan istisnai projelerde mümkündür.",
      "Kamulaştırma öncesinde taşınmazın kiralanması gibi bir ön koşul bulunmamaktadır."
    ],
    "tip": "Kamulaştırmanın 3 temel direği: Kamu tüzel kişisi + yeterli ödenek + nakden ve peşin ödeme (m.1, m.3).",
    "lawRef": "2942 sayılı Kamulaştırma K. m.1, m.3",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "2942 sayılı Kamulaştırma Kanunu m.1, m.3"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch8_temel_ilkeler",
    "groupId": "k_ch8_temel_ilkeler",
    "pastPattern": true,
    "origin": "batch_3"
  },
  {
    "id": "b3_36",
    "ch": 8,
    "subtopic": "Bedel Ödeme Esasları ve Taksitlendirme",
    "diff": "orta",
    "type": "istisna",
    "q": "2942 sayılı Kamulaştırma Kanunu'nun 3. maddesi uyarınca bedelin taksitle ödenebileceği kamulaştırma amaçları arasında aşağıdakilerden hangisi yer almaz?",
    "opts": [
      "Belediyenin şehir içi katlı otopark ve pazar yeri yapımı",
      "İskân projelerinin uygulanması ve yeni ormanların yetiştirilmesi",
      "Kıyıların korunması ve turizm amaçlı kamulaştırmalar",
      "Büyük enerji ve sulama projelerinin gerçekleştirilmesi",
      "Tarım reformunun uygulanmasına yönelik kamulaştırmalar"
    ],
    "ans": 0,
    "exp": "2942 sayılı Kanun m.3/2'de taksitlendirme yalnızca tarım reformu, büyük enerji ve sulama projeleri, iskân projeleri, yeni orman yetiştirme, kıyıların korunması ve turizm amaçlı kamulaştırmalarla sınırlıdır. Belediye otoparkı veya pazar yeri bu kapsamda değildir.",
    "wrongExps": [
      null,
      "İskân projeleri ve yeni orman yetiştirilmesi taksitlendirilebilen hâllerdendir.",
      "Kıyıların korunması ve turizm amaçlı kamulaştırmalar taksitlendirme kapsamındadır.",
      "Büyük enerji ve sulama projeleri m.3/2'de açıkça taksitlendirme kapsamında sayılmıştır.",
      "Tarım reformunun uygulanması Anayasa m.46 ve 2942 s.K. m.3/2 gereği taksitlendirme alanlarındandır."
    ],
    "tip": "Taksitli kamulaştırma (m.3/2): Tarım reformu, büyük enerji/sulama, iskân, yeni orman, kıyı koruma, turizm.",
    "lawRef": "2942 sayılı Kamulaştırma K. m.3/2",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "2942 sayılı Kamulaştırma Kanunu m.3"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch8_taksit_kapsam",
    "groupId": "k_ch8_taksit_kapsam",
    "pastPattern": true,
    "origin": "batch_3"
  },
  {
    "id": "b3_37",
    "ch": 8,
    "subtopic": "Bedel Ödeme Esasları ve Taksitlendirme",
    "diff": "zor",
    "type": "hesaplama",
    "q": "Büyük bir enerji projesi kapsamında kamulaştırılan taşınmazın kesinleşen bedeli 12.000.000 TL'dir. 2942 sayılı Kanun'un 3. maddesine göre idare bedeli azami sürede taksitlendirmek isterse peşin ödeyeceği en düşük tutar, kalan taksit süresi ve uygulanacak faiz türü aşağıdakilerin hangisinde doğru verilmiştir?",
    "opts": [
      "1.200.000 TL peşin — 10 yıl eşit taksit — yasal faiz",
      "3.000.000 TL peşin — 3 yıl eşit taksit — ticari temerrüt faizi",
      "2.400.000 TL peşin — 5 yıl eşit taksit — kamu alacakları gecikme zammı",
      "4.000.000 TL peşin — 4 yıl eşit taksit — TCMB politika faizi",
      "2.000.000 TL peşin — 5 yıl eşit taksit — Devlet borçları için öngörülen en yüksek faiz"
    ],
    "ans": 4,
    "exp": "2942 sayılı Kanun m.3/2 gereği taksitle ödemede ilk taksit (peşinat) toplam bedelin en az 1/6'sı olmalıdır (12.000.000 / 6 = 2.000.000 TL). Kalan tutar en fazla 5 yılda eşit taksitlerle ödenir ve taksitlere Devlet borçları için öngörülen en yüksek faiz haddi uygulanır.",
    "wrongExps": [
      "Peşinat oranı 1/10 değil en az 1/6, azami süre ise 10 yıl değil 5 yıldır.",
      "Peşinat alt sınırı 1/4 değil 1/6'dır ve faiz türü ticari temerrüt faizi değildir.",
      "Peşinat 1/5 (2.400.000 TL) değil 1/6 (2.000.000 TL) olup gecikme zammı değil en yüksek Devlet borcu faizi uygulanır.",
      "Peşinat 1/3 değil 1/6, vade 4 yıl değil en fazla 5 yıldır.",
      null
    ],
    "tip": "Taksitli kamulaştırma formülü: Min 1/6 peşin + max 5 yıl eşit taksit + en yüksek Devlet borcu faizi (m.3/2).",
    "lawRef": "2942 sayılı Kamulaştırma K. m.3/2",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "2942 sayılı Kamulaştırma Kanunu m.3"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch8_taksit_hesap",
    "groupId": "k_ch8_taksit_hesap",
    "pastPattern": true,
    "origin": "batch_3"
  },
  {
    "id": "b3_38",
    "ch": 8,
    "subtopic": "Bedel Ödeme Esasları ve Taksitlendirme",
    "diff": "orta",
    "type": "vaka",
    "q": "Büyük bir sulama projesi kapsamında tarım arazisi kamulaştırılan ve toprağını bizzat işleyen küçük çiftçi Bay (K)'nın kamulaştırma bedelinin ödenme biçimi hakkında 2942 sayılı Kanun'un 3. maddesine göre aşağıdakilerden hangisi doğrudur?",
    "opts": [
      "Yarısı peşin, kalan yarısı 2 yıl içinde iki taksitte ödenir.",
      "Büyük sulama projesi olduğu için 1/6'sı peşin, kalanı 5 yılda taksitle ödenir.",
      "Bedel her hâlde ve istisnasız olarak peşin ödenir.",
      "İdarenin bütçe imkânına göre 3 yıl vadeli Devlet tahvili ile ödenir.",
      "Küçük çiftçi yalnızca trampa yoluyla başka bir arazi talep edebilir."
    ],
    "ans": 2,
    "exp": "Anayasa m.46 ve 2942 sayılı Kanun m.3/3 gereği kamulaştırılan topraktan o toprağı doğrudan doğruya işleten küçük çiftçiye ait olanların bedeli, proje taksitlendirme kapsamında olsa dahi HER HÂLDE peşin ödenir.",
    "wrongExps": [
      "Yarısı peşin / 2 yıl taksit biçiminde bir kanuni düzenleme bulunmamaktadır.",
      "Sulama projesi taksitlendirilebilir olsa da küçük çiftçinin bedeli taksitlendirmeye tabi tutulamaz.",
      null,
      "Kamulaştırma bedeli nakden ödenir; tahville ödeme zorunlu tutulamaz.",
      "Trampa ancak malikin kabulü hâlinde uygulanabilir; küçük çiftçinin peşin nakit hakkı vardır."
    ],
    "tip": "Taksitli projede bile KÜÇÜK ÇİFTÇİNİN bedeli her hâlde PEŞİN ödenir (m.3/3).",
    "lawRef": "2942 sayılı Kamulaştırma K. m.3/3",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "2942 sayılı Kamulaştırma Kanunu m.3"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch8_kucuk_ciftci",
    "groupId": "k_ch8_kucuk_ciftci",
    "pastPattern": true,
    "origin": "batch_3"
  },
  {
    "id": "b3_39",
    "ch": 8,
    "subtopic": "Kamu Yararı Kararı ve Onay Mercileri",
    "diff": "orta",
    "type": "merci",
    "q": "2942 sayılı Kamulaştırma Kanunu'nun 5 ve 6. maddeleri uyarınca kamu yararı kararını veren merci ile bu kararı onaylayan merci eşleştirmelerinden hangisi yanlıştır?",
    "opts": [
      "Köy yararına kamulaştırmada: Köy ihtiyar kurulu → İlçe sınırında kaymakam, il merkezinde vali",
      "Belediye yararına kamulaştırmada: Belediye encümeni → İlçe sınırında kaymakam, il merkezinde vali",
      "İl özel idaresi yararına kamulaştırmada: İl daimi encümeni → Vali",
      "Büyükşehir belediyesi yararına kamulaştırmada: Belediye meclisi → Çevre, Şehircilik ve İklim Değişikliği Bakanı",
      "Yükseköğretim Kurulu veya üniversite yararına kamulaştırmada: Yönetim kurulu → YÖK Başkanı veya rektör"
    ],
    "ans": 3,
    "exp": "2942 sayılı Kanun m.5–6 uyarınca belediye (büyükşehir dâhil) yararına kamulaştırmalarda kamu yararı kararını belediye encümeni verir ve il merkezlerinde vali (ilçelerde kaymakam) onaylar; Bakanlık onayı aranmaz.",
    "wrongExps": [
      "Köy ihtiyar kurulunun kararı ilçede kaymakam, il merkezinde vali onayı ile tamamlanır (m.5–6).",
      "Belediye encümeninin kararı ilçede kaymakam, il merkezinde vali tarafından onaylanır (m.5–6).",
      "İl özel idaresi lehine encümen kararı vali tarafından onaylanır (m.5–6).",
      null,
      "Üniversitelerde yönetim kurulunun kamu yararı kararını rektör, YÖK'te YÖK Başkanı onaylar (m.6)."
    ],
    "tip": "Köy/Belediye encümeni → Kaymakam/Vali; İl encümeni/İl idare kurulu → Vali; Üniversite → Rektör (m.5–6).",
    "lawRef": "2942 sayılı Kamulaştırma K. m.5, m.6",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "2942 sayılı Kamulaştırma Kanunu m.5, m.6"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch8_kamu_yarari_merci",
    "groupId": "k_ch8_kamu_yarari_merci",
    "pastPattern": true,
    "origin": "batch_3"
  },
  {
    "id": "b3_40",
    "ch": 8,
    "subtopic": "Kamu Yararı Kararı ve Onay Mercileri",
    "diff": "orta",
    "type": "istisna",
    "q": "2942 sayılı Kamulaştırma Kanunu'nun 6. maddesine göre onaylı imar planına veya ilgili bakanlıklarca onaylı özel plan ve projelere göre yapılacak hizmetler için kamulaştırma sürecinde aşağıdakilerden hangisi geçerlidir?",
    "opts": [
      "Kamu yararı kararı alınması ve valilikçe onaylanması zorunludur.",
      "Ayrıca kamu yararı kararı ve onayı gerekmez; yetkili icra organınca başlama kararı alınır.",
      "Yalnızca Cumhurbaşkanı onayı ile kamu yararı kararı kesinleşir.",
      "Belediye meclisi 2/3 çoğunlukla yeniden kamu yararı kararı almak zorundadır.",
      "Danıştay'dan ön izin alındıktan sonra kamulaştırmaya geçilir."
    ],
    "ans": 1,
    "exp": "2942 sayılı Kanun m.6/son uyarınca onaylı imar planına veya ilgili bakanlıklarca onaylı özel plan ve projesine göre yapılacak hizmetler için ayrıca kamu yararı kararı alınmasına ve onaylanmasına gerek yoktur; yetkili icra organınca kamulaştırmaya başlama kararı alınması yeterlidir.",
    "wrongExps": [
      "Onaylı imar planı kamu yararını zaten ortaya koyduğundan ayrıca kamu yararı kararı ve onayı istenmez.",
      null,
      "Cumhurbaşkanı onayı bu istisnada aranmaz.",
      "Belediye meclisinin 2/3 çoğunlukla karar alması gibi bir şart yoktur.",
      "Danıştay'dan ön izin alınması yalnızca m.30 kamu kurumları arası devir uyuşmazlığında söz konusudur."
    ],
    "tip": "Onaylı imar planı / Bakanlık onaylı özel plan-proje varsa → ayrıca kamu yararı kararı ve onayı GEREKMEZ (m.6/son).",
    "lawRef": "2942 sayılı Kamulaştırma K. m.6/son",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "2942 sayılı Kamulaştırma Kanunu m.6"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch8_onaysiz_kamu_yarari",
    "groupId": "k_ch8_onaysiz_kamu_yarari",
    "pastPattern": true,
    "origin": "batch_3"
  },
  {
    "id": "b3_41",
    "ch": 8,
    "subtopic": "Kamu Yararı Kararı ve Onay Mercileri",
    "diff": "zor",
    "type": "merci",
    "q": "2942 sayılı Kamulaştırma Kanunu'nun 5 ve 6. maddeleri uyarınca aşağıdakilerden hangisinin verdiği kamu yararı kararının ayrıca başka bir onay merciine sunulmasına gerek yoktur?",
    "opts": [
      "Bakanlıklar veya Cumhurbaşkanı tarafından verilen karar",
      "Belediye encümeninin verdiği karar",
      "İl idare kurulunun verdiği karar",
      "Köy ihtiyar kurulunun verdiği karar",
      "Kamu iktisadi teşebbüsü yönetim kurulunun verdiği karar"
    ],
    "ans": 0,
    "exp": "2942 sayılı Kanun m.6/2 uyarınca Cumhurbaşkanı veya bakanlıklar tarafından verilen kamu yararı kararlarının ayrıca başka bir merci tarafından onaylanmasına gerek yoktur.",
    "wrongExps": [
      null,
      "Belediye encümeni kararı ilçede kaymakam, il merkezinde valinin onayına tabidir.",
      "İl idare kurulu kararı valinin onayına tabidir.",
      "Köy ihtiyar kurulu kararı kaymakam veya valinin onayına tabidir.",
      "KİT yönetim kurulu kararları denetimine tabi oldukları bakanın onayına sunulur."
    ],
    "tip": "Cumhurbaşkanı ve Bakanlıkların kamu yararı kararları ONAYA TABİ DEĞİLDİR (m.6/2).",
    "lawRef": "2942 sayılı Kamulaştırma K. m.6/2",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "2942 sayılı Kamulaştırma Kanunu m.6"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch8_bakanlik_onaysiz",
    "groupId": "k_ch8_bakanlik_onaysiz",
    "pastPattern": true,
    "origin": "batch_3"
  },
  {
    "id": "b3_42",
    "ch": 8,
    "subtopic": "Satın Alma Usulü ve Bedel Tespiti",
    "diff": "orta",
    "type": "sure",
    "q": "2942 sayılı Kamulaştırma Kanunu'nun 7. maddesi uyarınca tapu siciline konulan kamulaştırma şerhi tarihinden itibaren en geç kaç ay içinde 10. maddeye göre bedel tespiti ve tescil davası açıldığına dair mahkemeden alınacak belge tapu idaresine verilmezse şerh re'sen silinir?",
    "opts": [
      "3 ay",
      "2 yıl",
      "1 yıl",
      "6 ay",
      "90 gün"
    ],
    "ans": 3,
    "exp": "2942 sayılı Kanun m.7/son uyarınca kamulaştırma şerhi tarihinden itibaren 6 ay içinde 10. maddeye göre kamulaştırma bedelinin tespitiyle idare adına tescili isteğinde bulunulduğuna dair mahkemeden alınacak belge tapu idaresine ibraz edilmezse, bu şerh tapu idaresince re'sen silinir.",
    "wrongExps": [
      "3 ay, m.7 şerhinin düşme süresi değil; m.22 vazgeçme sonrası malikin geri alma süresidir.",
      "2 yıl, kamulaştırma şerhinin geçerlilik süresi değildir.",
      "1 yıl, m.23 geri alma hakkının kullanılma süresidir.",
      null,
      "90 gün (3 ay) kanundaki 6 aylık süreden kısadır."
    ],
    "tip": "7. madde şerhi: 6 ay içinde m.10 dava belgesi gelmezse tapu şerhi RE'SEN siler!",
    "lawRef": "2942 sayılı Kamulaştırma K. m.7",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "2942 sayılı Kamulaştırma Kanunu m.7"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch8_madde7_serhi",
    "groupId": "k_ch8_madde7_serhi",
    "pastPattern": true,
    "origin": "batch_3"
  },
  {
    "id": "b3_43",
    "ch": 8,
    "subtopic": "Satın Alma Usulü ve Bedel Tespiti",
    "diff": "kolay",
    "type": "mevzuat",
    "q": "2942 sayılı Kamulaştırma Kanunu'nun 8. maddesi uyarınca tapuda kayıtlı taşınmazların kamulaştırılmasında öncelikle uygulanan satın alma usulünde, idare bünyesinde oluşturulan kıymet takdir komisyonu ile uzlaşma komisyonu en az kaçer kişiden oluşur?",
    "opts": [
      "En az 2'şer kişi",
      "En az 3'er kişi",
      "En az 5'er kişi",
      "Kıymet takdir 5, uzlaşma 3 kişi",
      "Kıymet takdir 3, uzlaşma 5 kişi"
    ],
    "ans": 1,
    "exp": "2942 sayılı Kanun m.8 uyarınca tapuda kayıtlı taşınmazlarda öncelikle satın alma usulü uygulanır; bu kapsamda idare bünyesinde en az 3 kişiden oluşan bir veya birden fazla kıymet takdir komisyonu ile yine en az 3 kişiden oluşan uzlaşma komisyonu görevlendirilir.",
    "wrongExps": [
      "Komisyonlar 2 kişiyle oluşturulamaz; asgari üye sayısı 3'tür.",
      null,
      "Asgari sayı 5 değil 3 kişidir.",
      "Kıymet takdir komisyonu için 5 kişi şartı yoktur, her ikisi de en az 3 kişidir.",
      "Uzlaşma komisyonu için 5 kişi şartı yoktur, her ikisi de en az 3 kişidir."
    ],
    "tip": "Satın alma usulü (m.8): Kıymet takdir komisyonu min 3 kişi + Uzlaşma komisyonu min 3 kişi.",
    "lawRef": "2942 sayılı Kamulaştırma K. m.8",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "2942 sayılı Kamulaştırma Kanunu m.8"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch8_komisyonlar",
    "groupId": "k_ch8_komisyonlar",
    "pastPattern": true,
    "origin": "batch_3"
  },
  {
    "id": "b3_44",
    "ch": 8,
    "subtopic": "Satın Alma Usulü ve Bedel Tespiti",
    "diff": "orta",
    "type": "sure",
    "q": "2942 sayılı Kamulaştırma Kanunu'nun 8. maddesine göre satın alma usulünde idarenin pazarlık davetini içeren yazısının tebliğinden itibaren malikin idareye başvuru süresi ile anlaşma tutanağı düzenlenmesi hâlinde idarenin bedeli hazır edip tescil/ferağ işlemlerini tamamlama süresi aşağıdakilerin hangisinde doğru verilmiştir?",
    "opts": [
      "7 gün başvuru — en geç 30 gün içinde ödeme ve ferağ",
      "10 gün başvuru — en geç 30 gün içinde ödeme ve ferağ",
      "15 gün başvuru — en geç 90 gün içinde ödeme ve ferağ",
      "30 gün başvuru — en geç 60 gün içinde ödeme ve ferağ",
      "15 gün başvuru — en geç 45 gün içinde ödeme ve ferağ"
    ],
    "ans": 4,
    "exp": "2942 sayılı Kanun m.8 uyarınca idare, tahmini bedeli belirtmeksizin pazarlıkla satın alma niyetini resmî taahhütlü yazıyla bildirir. Malik tebliğden itibaren 15 gün içinde başvurursa görüşme yapılır; anlaşma tutanağından itibaren en geç 45 gün içinde bedel hazır edilerek ferağ ve ödeme tamamlanır.",
    "wrongExps": [
      "7 gün ve 30 gün süreleri m.8 satın alma usulü süreleri değildir.",
      "10 gün, m.10 davasında malikin delil bildirme süresidir; m.8 başvuru süresi 15 gündür.",
      "Ödeme ve ferağ için 90 gün değil, en geç 45 gün öngörülmüştür.",
      "30 gün, m.14 iptal davası süresidir; m.8'de 15 gün ve 45 gün uygulanır.",
      null
    ],
    "tip": "Satın alma usulü takvimi (m.8): Tahmini bedel yazılmaz → Malik 15 günde başvurur → Anlaşmada en geç 45 günde ödeme/ferağ!",
    "lawRef": "2942 sayılı Kamulaştırma K. m.8",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "2942 sayılı Kamulaştırma Kanunu m.8"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch8_satin_alma_sure",
    "groupId": "k_ch8_satin_alma_sure",
    "pastPattern": true,
    "origin": "batch_3"
  },
  {
    "id": "b3_45",
    "ch": 8,
    "subtopic": "Satın Alma Usulü ve Bedel Tespiti",
    "diff": "zor",
    "type": "olumsuz",
    "q": "2942 sayılı Kamulaştırma Kanunu'nun 8. maddesi kapsamında yürütülen satın alma usulü hakkında aşağıdaki ifadelerden hangisi yanlıştır?",
    "opts": [
      "İdarenin malike gönderdiği davet yazısında kıymet takdir komisyonunca belirlenen tahmini bedel belirtilmez.",
      "Uzlaşma görüşmelerinde anlaşmaya varılan bedel, kıymet takdir komisyonunca tespit edilen tahmini değeri geçemez.",
      "Ferağ verildikten sonra malik bedel düşüklüğü nedeniyle Asliye Hukuk'ta bedel artırım davası açabilir.",
      "Anlaşma yoluyla satın alınan taşınmaz, Kanun kapsamında kamulaştırılmış sayılır.",
      "Malik 15 gün içinde başvurmaz veya görüşmede anlaşma sağlanamazsa idare 10. madde uyarınca mahkemeye başvurur."
    ],
    "ans": 2,
    "exp": "2942 sayılı Kanun m.8/son açıkça hükme bağlar: Satın alma usulüyle anlaşma sağlanıp ferağ verilerek devredilen taşınmaz kamulaştırılmış sayılır ve bu kamulaştırmaya veya bedeline karşı itiraz davası AÇILAMAZ.",
    "wrongExps": [
      "m.8 gereği davet yazısında tahmini bedel açıklanmaz.",
      "Anlaşma bedeli, kıymet takdir komisyonunun belirlediği tahmini bedeli aşamaz.",
      null,
      "Anlaşmayla devredilen taşınmaz hukuken kamulaştırılmış sayılır.",
      "Uzlaşma sağlanamazsa m.10 bedel tespiti ve tescil davası açılır."
    ],
    "tip": "m.8 uzlaşmayla ferağ verildikten sonra kamulaştırmaya ve bedeline karşı İTİRAZ DAVASI AÇILAMAZ!",
    "lawRef": "2942 sayılı Kamulaştırma K. m.8",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "2942 sayılı Kamulaştırma Kanunu m.8"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch8_uzlasma_sonuc",
    "groupId": "k_ch8_uzlasma_sonuc",
    "pastPattern": true,
    "origin": "batch_3"
  },
  {
    "id": "b3_46",
    "ch": 8,
    "subtopic": "Satın Alma Usulü ve Bedel Tespiti",
    "diff": "orta",
    "type": "merci",
    "q": "2942 sayılı Kamulaştırma Kanunu'nun 10. maddesine göre satın alma usulüyle anlaşma sağlanamaması hâlinde idarenin açacağı bedel tespiti ve tescil davasında görevli mahkeme ve ilk duruşma günü için öngörülen azami süre aşağıdakilerin hangisinde doğru verilmiştir?",
    "opts": [
      "Asliye Hukuk Mahkemesi — başvuru tarihinden itibaren en geç 30 gün",
      "Sulh Hukuk Mahkemesi — başvuru tarihinden itibaren en geç 15 gün",
      "İdare Mahkemesi — başvuru tarihinden itibaren en geç 30 gün",
      "Asliye Hukuk Mahkemesi — başvuru tarihinden itibaren en geç 60 gün",
      "Asliye Ticaret Mahkemesi — başvuru tarihinden itibaren en geç 45 gün"
    ],
    "ans": 0,
    "exp": "2942 sayılı Kanun m.10 uyarınca kamulaştırma bedelinin tespiti ve taşınmazın idare adına tescili davası taşınmazın bulunduğu yer Asliye Hukuk Mahkemesinde açılır; mahkeme, idarenin başvuru tarihinden itibaren en geç 30 gün sonrası için duruşma günü belirler.",
    "wrongExps": [
      null,
      "Sulh Hukuk Mahkemesi değil Asliye Hukuk Mahkemesi görevlidir ve süre 15 değil 30 gündür.",
      "İdare Mahkemesi kamulaştırma işleminin iptali davasına bakar, bedel tespiti ve tescil davasına bakmaz.",
      "İlk duruşma günü 60 gün değil en geç 30 gün sonrası için tayin edilir.",
      "Asliye Ticaret Mahkemesi kamulaştırma davalarında görevli değildir."
    ],
    "tip": "m.10 bedel tespiti ve tescil: Taşınmazın bulunduğu yer Asliye Hukuk Mahkemesi + ilk duruşma max 30 gün!",
    "lawRef": "2942 sayılı Kamulaştırma K. m.10",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "2942 sayılı Kamulaştırma Kanunu m.10"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch8_m10_mahkeme",
    "groupId": "k_ch8_m10_mahkeme",
    "pastPattern": true,
    "origin": "batch_3"
  },
  {
    "id": "b3_47",
    "ch": 8,
    "subtopic": "Satın Alma Usulü ve Bedel Tespiti",
    "diff": "zor",
    "type": "mevzuat",
    "q": "Anayasa Mahkemesi'nin 10.07.2025 tarihli (E.2025/148, K.2025/141) kararı ile 2942 sayılı Kamulaştırma Kanunu'nun 10. maddesinde yapılan iptal sonucunda, malike gönderilen meşruhatlı davetiyede hangi yükümlülüğe ilişkin ibare yürürlükten kaldırılmıştır?",
    "opts": [
      "İdari yargıda 30 gün içinde iptal davası açma zorunluluğu",
      "Adli yargıda maddi hatalara karşı düzeltim davası açma süresi",
      "Bilirkişi kurulunda en az bir SPK lisanslı değerleme uzmanı bulunması şartı",
      "Taşınmaz malikinin 10 gün içinde savunma ve delillerini bildirme hakkı",
      "İptal davasına ek olarak \"ve yürütmenin durdurulması kararı aldıklarını\" belgeleme şartı"
    ],
    "ans": 4,
    "exp": "Anayasa Mahkemesi 10.07.2025 tarihli E.2025/148, K.2025/141 sayılı kararıyla 2942 sayılı Kanun m.10'da yer alan 've yürütmenin durdurulması kararı aldıklarını' ibaresini mülkiyet hakkı ve etkili başvuru hakkına aykırı bularak iptal etmiştir. Böylece idari yargıda iptal davası açıldığının belgelenmesi yeterlidir; ayrıca yürütmenin durdurulması kararı alma şartı kalkmıştır.",
    "wrongExps": [
      "30 günlük iptal davası açma süresi devam etmektedir; iptal edilen yalnızca YD kararı belgeleme şartıdır.",
      "Maddi hatalara karşı 30 günlük düzeltim davası süresi iptal edilmemiştir.",
      "Bilirkişi kurulunda lisanslı değerleme uzmanı bulunması şartı m.15'te aynen geçerlidir.",
      "Malikin savunma ve delil bildirme hakkına ilişkin hüküm iptal konusu değildir.",
      null
    ],
    "tip": "GÜNCEL AYM (10.07.2025, E.2025/148 K.2025/141): m.10'daki 've yürütmenin durdurulması kararı aldıklarını' şartı İPTAL EDİLDİ!",
    "lawRef": "2942 s.K. m.10 & AYM 10.07.2025 E.2025/148 K.2025/141",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "2942 sayılı Kamulaştırma Kanunu m.10",
      "AYM E.2025/148 K.2025/141"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch8_aym_2025",
    "groupId": "k_ch8_aym_2025",
    "pastPattern": false,
    "origin": "batch_3"
  },
  {
    "id": "b3_48",
    "ch": 8,
    "subtopic": "Satın Alma Usulü ve Bedel Tespiti",
    "diff": "zor",
    "type": "vaka",
    "q": "Kamulaştırma bedel tespiti ve tescil davasında meşruhatlı davetiyeyi tebliğ alan malik, 20. günde İdare Mahkemesinde kamulaştırma işleminin iptali davası açtığını belgeleyerek Asliye Hukuk Mahkemesine sunmuştur; ancak idari yargıdan henüz yürütmenin durdurulması kararı çıkmamıştır. AYM'nin 10.07.2025 tarihli (E.2025/148, K.2025/141) kararı sonrası güncel hukuki durum nedir?",
    "opts": [
      "Yürütmenin durdurulması kararı sunulmadığından Asliye Hukuk Mahkemesi derhâl idare adına tescil kararı verir.",
      "İptal davası 15 gün içinde açılmadığı için süre yönünden reddedilir.",
      "İptal davası açıldığının belgelenmesi yeterlidir; YD kararı aranmadan tescil verilmesi hukuka aykırıdır.",
      "Asliye Hukuk Mahkemesi dosyayı doğrudan Danıştay'a devreder.",
      "Malik yalnızca bedel tespiti davasından feragat ederse iptal davası görülebilir."
    ],
    "ans": 2,
    "exp": "AYM'nin 10.07.2025 tarihli E.2025/148, K.2025/141 sayılı iptal kararıyla m.10'daki 've yürütmenin durdurulması kararı aldıklarını' belgeleme şartı kaldırılmıştır. Süresinde (30 gün içinde) idari yargıda iptal davası açıldığını belgeleyen malikin YD kararı sunamaması, tescilin önünde engel oluşturmaması için gerekçe yapılamaz.",
    "wrongExps": [
      "Bu uygulama AYM'nin 2025 iptal kararından önceki eski düzenlemeye aittir; artık yürürlükte değildir.",
      "İdari yargıda iptal davası açma süresi 15 gün değil, tebligattan itibaren 30 gündür (m.14).",
      null,
      "Asliye Hukuk Mahkemesi dosyayı Danıştay'a devretmez; idari yargıdaki sonucu bekletici mesele yapar.",
      "Malikin bedel davasından feragati söz konusu değildir; zaten bedel davasının davacısı idaredir."
    ],
    "tip": "AYM 2025 sonrası: 30 gün içinde İdare Mahkemesinde iptal davası açıldığını belgelemek yeter; YD kararı şartı yok!",
    "lawRef": "2942 s.K. m.10, m.14 & AYM E.2025/148 K.2025/141",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "2942 sayılı Kamulaştırma Kanunu m.10, m.14",
      "AYM E.2025/148 K.2025/141"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch8_aym_2025_vaka",
    "groupId": "k_ch8_aym_2025_vaka",
    "pastPattern": false,
    "origin": "batch_3"
  },
  {
    "id": "b3_49",
    "ch": 8,
    "subtopic": "Satın Alma Usulü ve Bedel Tespiti",
    "diff": "orta",
    "type": "sure",
    "q": "2942 sayılı Kamulaştırma Kanunu'nun 14. maddesine göre kamulaştırmaya konu taşınmazın maliki, mahkemece yapılan tebligat gününden (kendilerine tebligat yapılamayanlar için gazete ile yapılan ilan tarihinden) itibaren kaç gün içinde kamulaştırma işlemine karşı idari yargıda iptal ve maddi hatalara karşı adli yargıda düzeltim davası açabilir?",
    "opts": [
      "15 gün",
      "60 gün",
      "45 gün",
      "30 gün",
      "90 gün"
    ],
    "ans": 3,
    "exp": "2942 sayılı Kanun m.14/1 uyarınca kamulaştırma işlemine karşı idari yargıda iptal davası ve maddi hatalara karşı adli yargıda düzeltim davası açma süresi, mahkeme tebligatından (veya gazete ilanından) itibaren 30 gündür.",
    "wrongExps": [
      "15 gün, m.8 satın alma usulünde malikin idareye başvuru süresidir.",
      "Genel idari dava süresi 60 gün olmakla birlikte 2942 s.K. m.14 özel olarak 30 günlük dava süresi öngörür.",
      "45 gün, m.8'de anlaşma sonrası idarenin ödeme ve ferağ süresidir.",
      null,
      "90 gün kamulaştırma iptal davası süresi değildir."
    ],
    "tip": "Özel dava süresi tuzağı! İYUK genel süre 60 gündür ama kamulaştırma iptal/düzeltim davası 30 GÜNDÜR (m.14)!",
    "lawRef": "2942 sayılı Kamulaştırma K. m.14",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "2942 sayılı Kamulaştırma Kanunu m.14"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch8_dava_suresi",
    "groupId": "k_ch8_dava_suresi",
    "pastPattern": true,
    "origin": "batch_3"
  },
  {
    "id": "b3_50",
    "ch": 8,
    "subtopic": "Satın Alma Usulü ve Bedel Tespiti",
    "diff": "zor",
    "type": "coklu",
    "q": "2942 sayılı Kamulaştırma Kanunu'nun 10 ve 15. maddelerine göre bedel tespiti davasında görevlendirilen bilirkişi kurulu ve değerleme tarihi hakkında aşağıdakilerden hangileri doğrudur?\nI. Bilirkişi kurulu en az 3 kişiden oluşur.\nII. Kurulda en az birinin SPK lisanslı gayrimenkul değerleme uzmanı veya taşınmaz geliştirme alanında yüksek lisans/doktora yapmış uzman olması zorunludur.\nIII. Kamulaştırma bedelinin tespitinde değerlendirme tarihi, kamu yararı kararının alındığı tarihtir.\nIV. Değerlendirme tarihi, davanın açıldığı (belgelerin mahkemeye verildiği) gündür.",
    "opts": [
      "Yalnız I ve III",
      "Yalnız I, II ve IV",
      "Yalnız I, II ve III",
      "Yalnız II ve IV",
      "I, II, III ve IV"
    ],
    "ans": 1,
    "exp": "2942 sayılı Kanun m.15 uyarınca bilirkişi kurulu en az 3 kişiden oluşur (I) ve kurulda en az 1 SPK lisanslı GDU veya taşınmaz geliştirme alanında YL/DR yapmış uzman bulunması zorunludur (II). Değerlendirme tarihi ise kamu yararı kararı tarihi değil, belgelerin mahkemeye verildiği gün yani DAVA TARİHİDİR (IV doğru, III yanlış).",
    "wrongExps": [
      "III. öncül yanlıştır; değerleme tarihi kamu yararı karar tarihi değil dava tarihidir.",
      null,
      "III. öncül hatalı olduğundan bu seçenek yanlıştır.",
      "I. öncül (en az 3 kişilik kurul) de Kanun m.15 gereği doğrudur.",
      "III ve IV. öncüller birbiriyle çeliştiğinden tamamı doğru olamaz."
    ],
    "tip": "Bilirkişi kurulu: Min 3 kişi + min 1 SPK lisanslı GDU/YL-DR uzman (m.15). Değerleme tarihi = DAVA TARİHİ (m.10)!",
    "lawRef": "2942 sayılı Kamulaştırma K. m.10, m.15",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "2942 sayılı Kamulaştırma Kanunu m.10, m.15"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch8_bilirkisi_tarih",
    "groupId": "k_ch8_bilirkisi_tarih",
    "pastPattern": true,
    "origin": "batch_3"
  },
  {
    "id": "b3_51",
    "ch": 8,
    "subtopic": "Satın Alma Usulü ve Bedel Tespiti",
    "diff": "kolay",
    "type": "mevzuat",
    "q": "2942 sayılı Kamulaştırma Kanunu'nun 11. maddesine göre kamulaştırma bedelinin tespitinde taşınmaz türlerine göre esas alınan değerleme ölçütleri aşağıdakilerin hangisinde doğru eşleştirilmiştir?",
    "opts": [
      "Arazi: Net gelir — Arsa: Emsal satış karşılaştırması — Yapı: Resmî birim fiyat ve maliyet (yıpranma düşülerek)",
      "Arazi: Emsal karşılaştırma — Arsa: Net gelir — Yapı: Emlak vergisi beyanı",
      "Arazi: Resmî birim fiyat — Arsa: Kapitalizasyon faizi — Yapı: Kira çarpanı",
      "Arazi: Emlak vergisi değeri — Arsa: Yeniden yapım maliyeti — Yapı: Emsal karşılaştırma",
      "Arazi: İmar planı beklenti değeri — Arsa: Gelir yöntemi — Yapı: Sigorta rayiç bedeli"
    ],
    "ans": 0,
    "exp": "2942 sayılı Kanun m.11/1-f, g, h uyarınca bedel tespitinde; arazilerde taşınmazın mevki ve şartlarına göre olduğu gibi kullanılması hâlinde getireceği NET GELİR, arsalarda kamulaştırma gününden önceki özel amacı olmayan EMSAL SATIŞLAR, yapılarda ise resmî birim fiyatları ve yapı maliyet hesapları ile YIPRANMA PAYI esas alınır.",
    "wrongExps": [
      null,
      "Arazi ile arsanın yöntemleri ters verilmiştir; yapılarda da emlak vergisi beyanı tek başına esas alınmaz.",
      "Arazide resmî birim fiyat değil net gelir, arsada ise emsal karşılaştırma esastır.",
      "Emlak vergisi değeri tek başına bedel ölçütü değildir; arsada maliyet değil emsal karşılaştırma uygulanır.",
      "m.11/son uyarınca ilerisi için düşünülen imar/kullanım beklenti değerleri dikkate alınmaz."
    ],
    "tip": "m.11 üçlüsü: Arazi = Net Gelir | Arsa = Emsal Karşılaştırma | Yapı = Resmî Birim Fiyat + Maliyet − Yıpranma Payı.",
    "lawRef": "2942 sayılı Kamulaştırma K. m.11",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "2942 sayılı Kamulaştırma Kanunu m.11"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch8_m11_esaslar",
    "groupId": "k_ch8_m11_esaslar",
    "pastPattern": true,
    "origin": "batch_3"
  },
  {
    "id": "b3_52",
    "ch": 8,
    "subtopic": "Satın Alma Usulü ve Bedel Tespiti",
    "diff": "zor",
    "type": "karsilastirma",
    "q": "2942 sayılı Kamulaştırma Kanunu'nun 11. maddesi uyarınca kamulaştırma bedelinin belirlenmesinde dikkate alınacak ve alınmayacak unsurlara ilişkin aşağıdaki ifadelerden hangisi doğrudur?",
    "opts": [
      "Kamulaştırmayı gerektiren imar ve hizmet teşebbüsünün sebep olacağı değer artışları mutlaka bedele eklenir.",
      "Taşınmazın ileride imar planına alınarak konut veya ticaret alanına dönüşmesi hâlinde getireceği muhtemel kâr bedel hesabına katılır.",
      "Arsalarda yalnızca kamulaştırma tarihinden sonraki emsal satışlar karşılaştırmaya esas alınır.",
      "Kamulaştırma teşebbüsünün değer artışları ile ilerisi için düşünülen kullanım kârları dikkate alınmaz.",
      "Taşınmazın vergi beyanı, bedel tespitinde bağlayıcı üst sınır olarak uygulanır."
    ],
    "ans": 3,
    "exp": "2942 sayılı Kanun m.11/son açıkça hükme bağlar: Bedelin tespitinde, kamulaştırmayı gerektiren imar ve hizmet teşebbüsünün sebep olacağı değer artışları ile ilerisi için düşünülen kullanma şekillerine göre getireceği kâr dikkate alınmaz.",
    "wrongExps": [
      "Kamulaştırma projesinin yaratacağı değer artışı bedele eklenmez, tam tersine dışarıda bırakılır.",
      "İlerisi için düşünülen kullanım biçimlerinden doğacak varsayımsal kâr bedel tespitinde dikkate alınmaz.",
      "Arsalarda kamulaştırma (değerleme) gününden ÖNCEKİ özel amacı olmayan emsal satışlar esas alınır.",
      null,
      "Vergi beyanı yardımcı ölçütlerden biridir ancak bağlayıcı üst sınır oluşturmaz."
    ],
    "tip": "m.11/son yasakları: Kamulaştırma projesinin değer artışı + ilerisi için varsayımsal kullanım kârı DİKKATE ALINMAZ!",
    "lawRef": "2942 sayılı Kamulaştırma K. m.11/son",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "2942 sayılı Kamulaştırma Kanunu m.11"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch8_m11_dikkate_alinmayan",
    "groupId": "k_ch8_m11_dikkate_alinmayan",
    "pastPattern": true,
    "origin": "batch_3"
  },
  {
    "id": "b3_53",
    "ch": 8,
    "subtopic": "Satın Alma Usulü ve Bedel Tespiti",
    "diff": "zor",
    "type": "vaka",
    "q": "Bir yol projesi nedeniyle taşınmazının %70'i kamulaştırılan malik, geriye kalan %30'luk parçanın geometrik şekli ve küçüklüğü nedeniyle artık yararlanmaya elverişsiz hâle geldiğini görmüştür. 2942 sayılı Kanun'un 12. maddesine göre malik, kalan kısmın da kamulaştırılmasını kamulaştırma kararının tebliğinden itibaren en geç kaç gün içinde idareye yazılı başvurarak talep edebilir?",
    "opts": [
      "15 gün",
      "30 gün",
      "45 gün",
      "60 gün",
      "90 gün"
    ],
    "ans": 1,
    "exp": "2942 sayılı Kanun m.12/son uyarınca kısmen kamulaştırılan taşınmazın arta kalan kısmı yararlanmaya elverişsiz ise, malikin kamulaştırma kararının tebliğinden itibaren en geç 30 gün içinde idareye yazılı başvurusu üzerine bu kısmın da kamulaştırılması zorunludur.",
    "wrongExps": [
      "15 gün, m.8 satın alma usulünde pazarlık başvuru süresidir.",
      null,
      "45 gün, m.8 uzlaşma sonrası ödeme ve ferağ süresidir.",
      "60 gün, m.30 kamu kurumları arası devirde Danıştay karar süresidir.",
      "90 gün kanunda kısmi kamulaştırma talebi için öngörülen süre değildir."
    ],
    "tip": "Kısmi kamulaştırmada artan kısım işe yaramazsa → Tebliğden en geç 30 gün içinde tamamının kamulaştırılması istenir (m.12).",
    "lawRef": "2942 sayılı Kamulaştırma K. m.12",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "2942 sayılı Kamulaştırma Kanunu m.12"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch8_kismi_kamulastirma_talep",
    "groupId": "k_ch8_kismi_kamulastirma_talep",
    "pastPattern": true,
    "origin": "batch_3"
  },
  {
    "id": "b3_54",
    "ch": 8,
    "subtopic": "Bedel Ödeme Esasları ve Taksitlendirme",
    "diff": "zor",
    "type": "hesaplama",
    "q": "Kısmen kamulaştırılan bir arsanın kamulaştırılan bölümünün bedeli 2.000.000 TL olarak belirlenmiştir. Kamulaştırma projesi sebebiyle malikin elinde kalan bölümde 1.400.000 TL tutarında değer artışı meydana geldiği tespit edilmiştir. 2942 sayılı Kanun'un 12. maddesine göre malike ödenecek net kamulaştırma bedeli kaç TL'dir?",
    "opts": [
      "600.000 TL",
      "2.000.000 TL",
      "1.300.000 TL",
      "1.400.000 TL",
      "1.000.000 TL"
    ],
    "ans": 4,
    "exp": "2942 sayılı Kanun m.12/1-c uyarınca kamulaştırma dışında kalan kısımda kamulaştırma nedeniyle kıymet artışı olursa, artış miktarı tespit edilerek kamulaştırma bedelinden düşülür; ANCAK bu indirim kamulaştırma bedelinin %50'sinden fazla olamaz. 2.000.000 × %50 = 1.000.000 TL azami indirimdir. Ödenecek net bedel: 2.000.000 − 1.000.000 = 1.000.000 TL.",
    "wrongExps": [
      "600.000 TL, %50 tavanı göz ardı edilerek 1.400.000 TL'nin tamamının düşülmesiyle çıkan hatalı sonuçtur.",
      "2.000.000 TL, m.12/1-c indirim kuralı hiç uygulanmadan bırakılan brüt bedeldir.",
      "1.300.000 TL, değer artışının yarısının (700.000 TL) düşülmesiyle elde edilen yanlış hesaptır; %50 tavanı kamulaştırma bedeline uygulanır.",
      "1.400.000 TL, artan kısımdaki değer artışı tutarıdır, ödenecek bedel değildir.",
      null
    ],
    "tip": "Kısmi kamulaştırmada değer artışı indirimi kamulaştırma bedelinin %50'sini GEÇEMEZ (m.12/1-c)!",
    "lawRef": "2942 sayılı Kamulaştırma K. m.12/1-c",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "2942 sayılı Kamulaştırma Kanunu m.12"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch8_kismi_deger_artisi",
    "groupId": "k_ch8_kismi_deger_artisi",
    "pastPattern": true,
    "origin": "batch_3"
  },
  {
    "id": "b3_55",
    "ch": 8,
    "subtopic": "Bedel Ödeme Esasları ve Taksitlendirme",
    "diff": "orta",
    "type": "sure",
    "q": "2942 sayılı Kamulaştırma Kanunu'nun 10. maddesinin 9. fıkrası uyarınca kamulaştırma bedelinin tespiti ve tescili davasının ne kadar süre içinde sonuçlandırılamaması hâlinde, tespit edilen kamulaştırma bedeline bu sürenin bitiminden itibaren kanuni faiz işletilir?",
    "opts": [
      "2 ay",
      "3 ay",
      "4 ay",
      "6 ay",
      "1 yıl"
    ],
    "ans": 2,
    "exp": "2942 sayılı Kanun m.10/9 uyarınca kamulaştırma bedelinin tespiti için açılan davanın 4 ay içinde sonuçlandırılamaması hâlinde, tespit edilen bedele bu 4 aylık sürenin bitiminden itibaren kanuni faiz işletilir.",
    "wrongExps": [
      "2 ay kanunda faiz başlangıcı için öngörülen süre değildir.",
      "3 ay değil 4 aylık dava süresi esas alınır.",
      null,
      "6 ay, m.7 şerhinin düşme süresidir; m.10/9 faiz başlangıç eşiği 4 aydır.",
      "1 yıl, m.23 geri alma davası açma süresidir."
    ],
    "tip": "m.10 davası 4 AYDA bitmezse 4 ayın sonundan itibaren tespit edilen bedele KANUNİ FAİZ işler (m.10/9)!",
    "lawRef": "2942 sayılı Kamulaştırma K. m.10/9",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "2942 sayılı Kamulaştırma Kanunu m.10"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch8_dort_ay_faiz",
    "groupId": "k_ch8_dort_ay_faiz",
    "pastPattern": true,
    "origin": "batch_3"
  },
  {
    "id": "b3_56",
    "ch": 8,
    "subtopic": "Bedel Ödeme Esasları ve Taksitlendirme",
    "diff": "zor",
    "type": "oran",
    "q": "2942 sayılı Kamulaştırma Kanunu'nun 26. maddesi uyarınca malikin kabul etmesi şartıyla uygulanan trampa yoluyla kamulaştırmada, idarenin vereceği taşınmazın değeri kamulaştırma bedelinin en fazla yüzde kaçına kadar olabilir (değer farkı en fazla hangi oranda olabilir)?",
    "opts": [
      "Kamulaştırma bedelinin %120'sini (fark %20'yi) aşamaz.",
      "Kamulaştırma bedelinin %115'ini (fark %15'i) aşamaz.",
      "Kamulaştırma bedelinin %110'unu (fark %10'u) aşamaz.",
      "Kamulaştırma bedelinin %125'ini (fark %25'i) aşamaz.",
      "Kamulaştırma bedelinin %150'sini (fark %50'yi) aşamaz."
    ],
    "ans": 0,
    "exp": "2942 sayılı Kanun m.26 uyarınca trampa yoluyla kamulaştırma malikin kabulüne bağlıdır; idarece verilecek taşınmazın değeri kamulaştırma bedelinin %120'sini aşamaz (aradaki fark %20'yi geçemez) ve bedel farkı taraflarca nakden karşılanır.",
    "wrongExps": [
      null,
      "%15 oranı m.26'da öngörülen sınır değildir.",
      "%10 fark sınırı değil, %20 fark (%120 tavan) sınırı uygulanır.",
      "%25 oranı değil %20 fark sınırı geçerlidir.",
      "%50 oranı m.12 kısmi kamulaştırmadaki değer artışı indirim tavanıdır."
    ],
    "tip": "Trampa (m.26): Malikin rızası şart + idare taşınmazı max %120 (fark max %20) + fark nakden ödenir.",
    "lawRef": "2942 sayılı Kamulaştırma K. m.26",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "2942 sayılı Kamulaştırma Kanunu m.26"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch8_trampa_oran",
    "groupId": "k_ch8_trampa_oran",
    "pastPattern": true,
    "origin": "batch_3"
  },
  {
    "id": "b3_57",
    "ch": 8,
    "subtopic": "Bedel Ödeme Esasları ve Taksitlendirme",
    "diff": "zor",
    "type": "hesaplama",
    "q": "Kamulaştırma bedeli 5.000.000 TL olarak belirlenen bir arsanın maliki, trampa yoluyla kamulaştırmayı kabul etmiştir. 2942 sayılı Kanun'un 26. maddesine göre idarenin trampa olarak teklif edebileceği kamu taşınmazının azami değeri ve bu değerde gerçekleşen trampada malikin idareye nakden ödeyeceği fark tutarı aşağıdakilerin hangisinde doğru verilmiştir?",
    "opts": [
      "5.500.000 TL — 500.000 TL fark",
      "5.000.000 TL — fark ödenmez",
      "6.250.000 TL — 1.250.000 TL fark",
      "7.500.000 TL — 2.500.000 TL fark",
      "6.000.000 TL — 1.000.000 TL fark"
    ],
    "ans": 4,
    "exp": "2942 sayılı Kanun m.26 uyarınca idarenin vereceği taşınmazın değeri kamulaştırma bedelinin %120'sini aşamaz. 5.000.000 × 1,20 = 6.000.000 TL azami değerdir; aradaki 1.000.000 TL fark malik tarafından nakden ödenir.",
    "wrongExps": [
      "5.500.000 TL %110'a karşılık gelir; kanuni üst sınır %120'dir.",
      "Birebir eşit değer şartı yoktur; %20'ye kadar olan fark nakden karşılanarak trampa yapılabilir.",
      "6.250.000 TL (%125) kanundaki %120 tavanını aşmaktadır.",
      "7.500.000 TL (%150) trampa tavan sınırının çok üzerindedir.",
      null
    ],
    "tip": "Trampa hesabı: Kamulaştırma bedeli × 1,20 = İdare taşınmazı tavanı; farkı fazla değeri alan taraf nakden öder.",
    "lawRef": "2942 sayılı Kamulaştırma K. m.26",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "2942 sayılı Kamulaştırma Kanunu m.26"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch8_trampa_hesap",
    "groupId": "k_ch8_trampa_hesap",
    "pastPattern": false,
    "origin": "batch_3"
  },
  {
    "id": "b3_58",
    "ch": 8,
    "subtopic": "Acele Kamulaştırma ve Geri Alma Hakkı",
    "diff": "orta",
    "type": "merci",
    "q": "2942 sayılı Kamulaştırma Kanunu'nun 27. maddesi uyarınca 3634 sayılı Milli Müdafaa Mükellefiyeti Kanunu'nun uygulanmasında yurt savunması ihtiyacı dışında, aceleliğine karar verilebilecek diğer hâllerde acele kamulaştırma kararı almaya yetkili merci aşağıdakilerden hangisidir?",
    "opts": [
      "Taşınmazın bulunduğu ilin valisi",
      "İlgili büyükşehir belediye meclisi",
      "Cumhurbaşkanı",
      "Danıştay İdari Dava Daireleri Kurulu",
      "Asliye Hukuk Mahkemesi"
    ],
    "ans": 2,
    "exp": "2942 sayılı Kanun m.27 uyarınca yurt savunması ihtiyacı veya özel kanunlarda öngörülen olağanüstü durumlar dışında, aceleliğine CUMHURBAŞKANI tarafından karar verilecek hâllerde acele kamulaştırma uygulanabilir.",
    "wrongExps": [
      "Valinin acele kamulaştırma kararı alma yetkisi bulunmamaktadır.",
      "Belediye meclisleri acele kamulaştırma kararı veremez.",
      null,
      "Danıştay yargı organıdır; acele kamulaştırma kararı alma yetkisi yoktur.",
      "Asliye Hukuk Mahkemesi acele kamulaştırma kararı değil, bu karar üzerine 7 gün içinde kıymet takdiri yapar."
    ],
    "tip": "Acele kamulaştırma (m.27) genel yetkili mercii: CUMHURBAŞKANI!",
    "lawRef": "2942 sayılı Kamulaştırma K. m.27",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "2942 sayılı Kamulaştırma Kanunu m.27"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch8_acele_merci",
    "groupId": "k_ch8_acele_merci",
    "pastPattern": true,
    "origin": "batch_3"
  },
  {
    "id": "b3_59",
    "ch": 8,
    "subtopic": "Acele Kamulaştırma ve Geri Alma Hakkı",
    "diff": "orta",
    "type": "sure",
    "q": "2942 sayılı Kamulaştırma Kanunu'nun 27. maddesine göre acele kamulaştırmada, idarenin istemi üzerine mahkeme tarafından 10. madde çerçevesinde seçilecek bilirkişilerce taşınmazın kıymetinin takdir edilmesi için öngörülen süre kaç gündür?",
    "opts": [
      "3 gün",
      "30 gün",
      "15 gün",
      "7 gün",
      "45 gün"
    ],
    "ans": 3,
    "exp": "2942 sayılı Kanun m.27 uyarınca acele kamulaştırmada kıymet takdiri dışındaki işlemler sonradan tamamlanmak üzere, ilgili idarenin istemi ile mahkemece 7 gün içinde o taşınmaz malın 11. maddedeki esaslar dairesinde değeri tespit ettirilir ve bedel bankaya yatırılarak taşınmaza el konulabilir.",
    "wrongExps": [
      "3 gün kanunda öngörülen kıymet takdiri süresi değildir.",
      "30 gün, m.10 normal bedel tespiti davasında ilk duruşma üst sınırıdır.",
      "15 gün, m.8 satın alma usulünde malikin başvuru süresidir.",
      null,
      "45 gün, m.8 uzlaşma sonrası ödeme ve ferağ süresidir."
    ],
    "tip": "Acele kamulaştırmada mahkeme kıymet takdiri süresi: 7 GÜN (m.27)!",
    "lawRef": "2942 sayılı Kamulaştırma K. m.27",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "2942 sayılı Kamulaştırma Kanunu m.27"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch8_acele_sure",
    "groupId": "k_ch8_acele_sure",
    "pastPattern": true,
    "origin": "batch_3"
  },
  {
    "id": "b3_60",
    "ch": 8,
    "subtopic": "Acele Kamulaştırma ve Geri Alma Hakkı",
    "diff": "zor",
    "type": "olumsuz",
    "q": "2942 sayılı Kamulaştırma Kanunu'nun 27. maddesinde düzenlenen acele kamulaştırmanın hukuki niteliği ve sonuçlarına ilişkin aşağıdaki ifadelerden hangisi yanlıştır?",
    "opts": [
      "Acele kamulaştırmada kıymet takdiri dışındaki işlemler el koyma sonrasında tamamlanır.",
      "Acele el koyma kararının verilmesiyle birlikte taşınmazın mülkiyeti doğrudan ve kesin olarak idareye geçer.",
      "Mahkemece 7 gün içinde takdir edilen bedel, mal sahibi adına bankaya yatırılmadan taşınmaza el konulamaz.",
      "Acele el koyma sonrasında idarenin satın alma usulünü ve anlaşma olmazsa m.10 bedel tespiti ve tescil davasını yürütmesi gerekir.",
      "Acele kamulaştırma kararına karşı idari yargıda iptal davası açılması mümkündür."
    ],
    "ans": 1,
    "exp": "Acele kamulaştırmada verilen el koyma kararı taşınmazın mülkiyetini idareye GEÇİRMEZ; yalnızca idareye taşınmaza fiilen el koyma (zilyetlik) yetkisi tanır. Mülkiyetin geçmesi için m.8 uzlaşma veya m.10 bedel tespiti ve tescil davasının tamamlanması zorunludur.",
    "wrongExps": [
      "m.27 gereği kıymet takdiri dışındaki normal kamulaştırma işlemleri sonradan tamamlanır.",
      null,
      "Takdir edilen bedelin bankaya yatırılması el koymanın zorunlu ön şartıdır.",
      "Acele el koyma mülkiyet devri sağlamadığından m.8 ve m.10 süreci mutlaka işletilir.",
      "Cumhurbaşkanının acele kamulaştırma kararı bir idari işlem olup Danıştay'da iptal davasına konu edilebilir."
    ],
    "tip": "Acele el koyma ≠ Mülkiyet geçişi! Sadece fiili el koyma sağlar; mülkiyet m.8 veya m.10 ile geçer.",
    "lawRef": "2942 sayılı Kamulaştırma K. m.27",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "2942 sayılı Kamulaştırma Kanunu m.27"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch8_acele_nitelik",
    "groupId": "k_ch8_acele_nitelik",
    "pastPattern": true,
    "origin": "batch_3"
  },
  {
    "id": "b3_61",
    "ch": 8,
    "subtopic": "Acele Kamulaştırma ve Geri Alma Hakkı",
    "diff": "orta",
    "type": "sure",
    "q": "2942 sayılı Kamulaştırma Kanunu'nun 23. maddesi uyarınca kamulaştırma bedelinin kesinleşmesi tarihinden itibaren kaç yıl içinde kamulaştırma amacına uygun hiçbir işlem veya tesisat yapılmazsa eski malikin geri alma hakkı doğar ve bu hak doğduğu tarihten itibaren kaç yıl içinde kullanılmazsa düşer?",
    "opts": [
      "5 yıl işlem yapılmazsa doğar — 1 yıl içinde kullanılmazsa düşer",
      "3 yıl işlem yapılmazsa doğar — 6 ay içinde kullanılmazsa düşer",
      "5 yıl işlem yapılmazsa doğar — 2 yıl içinde kullanılmazsa düşer",
      "10 yıl işlem yapılmazsa doğar — 1 yıl içinde kullanılmazsa düşer",
      "2 yıl işlem yapılmazsa doğar — 1 yıl içinde kullanılmazsa düşer"
    ],
    "ans": 0,
    "exp": "2942 sayılı Kanun m.23 uyarınca kamulaştırma bedelinin kesinleşmesinden itibaren 5 yıl içinde amaca uygun hiçbir işlem veya tesisat yapılmaz veya kamu yararına yönelik bir ihtiyaca tahsis edilmeyerek taşınmaz olduğu gibi bırakılırsa, eski malik veya mirasçıları bedeli kanuni faiziyle ödeyerek geri alabilir. Bu hak doğduğu tarihten itibaren 1 yıl içinde kullanılmazsa düşer.",
    "wrongExps": [
      null,
      "Süreler 3 yıl ve 6 ay değil, 5 yıl ve 1 yıldır.",
      "Geri alma hakkının hak düşürücü süresi 2 yıl değil 1 yıldır.",
      "Bekleme süresi 10 yıl değil 5 yıldır.",
      "2 yıl bekleme süresi m.23'te yer almaz."
    ],
    "tip": "Geri alma hakkı (m.23): 5 yıl işlem yok → 1 yıl içinde dava (kullanılmazsa düşer).",
    "lawRef": "2942 sayılı Kamulaştırma K. m.23",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "2942 sayılı Kamulaştırma Kanunu m.23"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch8_geri_alma_sure",
    "groupId": "k_ch8_geri_alma_sure",
    "pastPattern": true,
    "origin": "batch_3"
  },
  {
    "id": "b3_62",
    "ch": 8,
    "subtopic": "Acele Kamulaştırma ve Geri Alma Hakkı",
    "diff": "zor",
    "type": "istisna",
    "q": "2942 sayılı Kamulaştırma Kanunu'nun 23. maddesine göre eski malikin geri alma hakkı aşağıdaki kamulaştırmaların hangisinde uygulanmaz?",
    "opts": [
      "Belediye hizmet binası yapımı için yapılan kamulaştırmada",
      "Köy meydanı ve sağlık ocağı yapımı için yapılan kamulaştırmada",
      "İlçe içi park ve yeşil alan düzenlemesi için yapılan kamulaştırmada",
      "Büyük enerji, sulama, iskân, yeni orman, kıyı koruma ve turizm amaçlı kamulaştırmalarda",
      "Üniversite kampüs alanı genişletilmesi için yapılan kamulaştırmada"
    ],
    "ans": 3,
    "exp": "2942 sayılı Kanun m.23/son açıkça istisna getirmiştir: 3. maddenin 2. fıkrasında belirtilen amaçlarla (büyük enerji/sulama, iskân, yeni orman, kıyı koruma, turizm, tarım reformu) yapılan kamulaştırmalarda eski malikin geri alma hakkı uygulanmaz.",
    "wrongExps": [
      "Belediye hizmet binası m.3/2 kapsamında olmadığından şartları oluşursa geri alma hakkı doğabilir.",
      "Köy meydanı veya sağlık ocağı kamulaştırması m.3/2 kapsamında değildir.",
      "Park ve yeşil alan kamulaştırmaları m.3/2 istisnasına girmez.",
      null,
      "Üniversite kampüsü m.3/2 taksitli projeleri arasında sayılmamıştır."
    ],
    "tip": "m.3/2 taksitli projelerde (enerji/sulama/iskân/orman/kıyı/turizm) m.23 GERİ ALMA HAKKI UYGULANMAZ!",
    "lawRef": "2942 sayılı Kamulaştırma K. m.23/son",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "2942 sayılı Kamulaştırma Kanunu m.23"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch8_geri_alma_istisna",
    "groupId": "k_ch8_geri_alma_istisna",
    "pastPattern": true,
    "origin": "batch_3"
  },
  {
    "id": "b3_63",
    "ch": 8,
    "subtopic": "Acele Kamulaştırma ve Geri Alma Hakkı",
    "diff": "zor",
    "type": "oncul",
    "q": "2942 sayılı Kamulaştırma Kanunu'nun 21 ve 22. maddelerinde düzenlenen kamulaştırmadan vazgeçme hâllerine ilişkin aşağıdaki ifadelerden hangileri doğrudur?\nI. İdare, kamulaştırmanın her safhasında kamulaştırma kararı veren ve onaylayan yetkili merciin kararı ile kamulaştırmadan tek taraflı vazgeçebilir.\nII. Dava sırasında kamulaştırmadan vazgeçilirse dava giderleri malik üzerinde bırakılır.\nIII. Kamulaştırmanın kesinleşmesinden sonra taşınmaza ihtiyaç kalmaması hâlinde idare durumu eski malike tebliğ eder ve malik tebliğden itibaren 3 ay içinde bedeli ödeyerek taşınmazı geri alabilir.\nIV. Kamulaştırmanın kesinleşmesinden sonra vazgeçme hâlinde malik taşınmazı geri alırken aldığı kamulaştırma bedelini kanuni faiziyle birlikte öder.",
    "opts": [
      "Yalnız I, III ve IV",
      "Yalnız I ve III",
      "Yalnız II ve III",
      "Yalnız I ve IV",
      "I, II, III ve IV"
    ],
    "ans": 1,
    "exp": "m.21 gereği idare her safhada tek taraflı vazgeçebilir (I doğru), ancak dava giderleri idareye aittir (II yanlış). m.22 gereği kesinleşmeden sonra vazgeçmede eski malike tebligat yapılır ve malik 3 ay içinde aldığı bedeli (faizsiz!) ödeyerek taşınmazı geri alabilir (III doğru; faiz şartı m.23'te olup m.22'de faizsiz ödeme esastır, IV yanlış).",
    "wrongExps": [
      "IV. öncül yanlıştır; m.22 kesinleşme sonrası vazgeçmede malik aldığı kamulaştırma bedelini faizsiz olarak öder (kanuni faiz m.23 geri alma hakkındadır).",
      null,
      "II. öncül yanlıştır; m.21 uyarınca tek taraflı vazgeçmede yargılama giderleri idareye yüklenir.",
      "III. öncül m.22 uyarınca doğrudur; IV. öncül ise faiz yönünden hatalıdır.",
      "II ve IV. öncüller hatalı olduğundan tüm öncüller doğru olamaz."
    ],
    "tip": "m.21 vazgeçme: yargılama gideri İDAREDE. m.22 kesinleşme sonrası vazgeçme: tebliğden 3 AY içinde FAİZSİZ geri alma!",
    "lawRef": "2942 sayılı Kamulaştırma K. m.21, m.22",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "2942 sayılı Kamulaştırma Kanunu m.21, m.22"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch8_vazgecme",
    "groupId": "k_ch8_vazgecme",
    "pastPattern": false,
    "origin": "batch_3"
  },
  {
    "id": "b3_64",
    "ch": 8,
    "subtopic": "Kamu Yararı Kararı ve Onay Mercileri",
    "diff": "orta",
    "type": "sure",
    "q": "2942 sayılı Kamulaştırma Kanunu'nun 30. maddesi uyarınca bir kamu tüzel kişisine ait taşınmazın başka bir kamu idaresince devralınması talebinde taraflar arasında devir konusunda anlaşmazlık çıkarsa, uyuşmazlığı kaç gün içinde ve hangi yargı mercii kesin olarak karara bağlar?",
    "opts": [
      "30 gün içinde — Asliye Hukuk Mahkemesi",
      "30 gün içinde — Bölge İdare Mahkemesi",
      "90 gün içinde — Uyuşmazlık Mahkemesi",
      "60 gün içinde — Yargıtay ilgili hukuk dairesi",
      "60 gün içinde — Danıştay'ın ilgili idari dairesi"
    ],
    "ans": 4,
    "exp": "2942 sayılı Kanun m.30 uyarınca kamu tüzel kişileri ve kurumları birbirine ait taşınmazları kamulaştıramaz, devir talep edebilir. Malik idare 60 gün içinde muvafakat vermez veya cevaplamazsa, alıcı idarenin başvurusu üzerine Danıştay'ın ilgili idari dairesi 60 gün içinde kesin karar verir.",
    "wrongExps": [
      "Asliye Hukuk Mahkemesi m.30 devir uyuşmazlığında değil, yalnızca bedel uyuşmazlığında (m.10 usulüyle) görevlidir.",
      "Bölge İdare Mahkemesi değil Danıştay'ın ilgili idari dairesi yetkilidir.",
      "Uyuşmazlık Mahkemesi yargı kolları arası görev uyuşmazlıklarına bakar.",
      "Yargıtay adli yargı üst merciidir; m.30 devir kararını Danıştay verir.",
      null
    ],
    "tip": "Kamu kurumları birbirinin malını kamulaştıramaz (m.30)! Devir anlaşmazlığında DANIŞTAY 60 GÜNDE kesin karar verir.",
    "lawRef": "2942 sayılı Kamulaştırma K. m.30",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "2942 sayılı Kamulaştırma Kanunu m.30"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch8_kurumlar_arasi_devir",
    "groupId": "k_ch8_kurumlar_arasi_devir",
    "pastPattern": true,
    "origin": "batch_3"
  },
  {
    "id": "b3_65",
    "ch": 8,
    "subtopic": "Acele Kamulaştırma ve Geri Alma Hakkı",
    "diff": "zor",
    "type": "karsilastirma",
    "q": "Kamulaştırmasız fiili el atma ile imar planı kısıtlılığından kaynaklanan kamulaştırmasız hukuki el atma (2942 sayılı Kanun Ek m.1 ve güncel AYM kararları) arasındaki görevli yargı kolu ayrımı aşağıdakilerin hangisinde doğru verilmiştir?",
    "opts": [
      "Fiili el atma: İdari yargı — Hukuki el atma: Adli yargı",
      "Her iki el atma türünde de yalnızca Sulh Hukuk Mahkemesi görevlidir.",
      "Fiili el atma: Adli yargı (Asliye Hukuk) — Hukuki el atma: İdari yargı (İdare Mahkemesi)",
      "Her iki el atma türünde de ilk derece mahkemesi olarak Danıştay görevlidir.",
      "Fiili el atma: Tüketici Mahkemesi — Hukuki el atma: Anayasa Mahkemesi"
    ],
    "ans": 2,
    "exp": "İdarenin hiçbir kamulaştırma işlemi yapmadan taşınmaza fiziksel olarak el koyması (fiili el atma) haksız fiil niteliğinde olup adli yargıda (Asliye Hukuk Mahkemesi) görülür. İmar planlarında kamu hizmetine ayrılıp uzun süre kamulaştırılmama (hukuki el atma) hâlinde ise idari yargı (İdare Mahkemesi) görevlidir (Ek m.1 ve 30.01.2026 yürürlüklü AYM kararı).",
    "wrongExps": [
      "Görevli yargı kolları tam tersi verilmiştir.",
      "Sulh Hukuk Mahkemesi kamulaştırmasız el atma davalarında görevli değildir.",
      null,
      "Danıştay ilk derece olarak bireysel el atma bedel davalarına bakmaz.",
      "Tüketici Mahkemesi ve AYM bu davaların ilk derece görevli mahkemeleri değildir."
    ],
    "tip": "Fiili el atma (fiziksel işgal) = ADLİ YARGI (Asliye Hukuk). Hukuki el atma (imar kısıtlılığı) = İDARİ YARGI!",
    "lawRef": "2942 sayılı Kamulaştırma K. Ek m.1",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "2942 sayılı Kamulaştırma Kanunu Ek m.1",
      "AYM Ek m.1 Kararı (Yürürlük 30.01.2026)"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch8_el_atma_yargi",
    "groupId": "k_ch8_el_atma_yargi",
    "pastPattern": true,
    "origin": "batch_3"
  },
  {
    "id": "b3_66",
    "ch": 8,
    "subtopic": "Satın Alma Usulü ve Bedel Tespiti",
    "diff": "zor",
    "type": "vaka",
    "q": "İdare, henüz kadastrosu yapılmadığı için tapuda kayıtlı olmayan ancak bir köy sakini tarafından yıllardır zilyetlikle kullanılan bir araziyi kamulaştırmak istemektedir. 2942 sayılı Kanun'un 19. maddesi uyarınca izlenecek usul hakkında aşağıdakilerden hangisi doğrudur?",
    "opts": [
      "İdare tutanakla Asliye Hukuk Mahkemesine başvurur; bedel bloke edilip ilanla idare adına tescil yapılır.",
      "Tapuda kayıtlı olmayan taşınmazlarda satın alma usulü zorunludur; m.10 davası açılamaz.",
      "Tapuda kayıtlı olmayan taşınmazlar hiçbir şekilde kamulaştırılamaz; önce kadastro beklenir.",
      "Tapusuz taşınmaz Hazine malı sayıldığından zilyede hiçbir bedel ödenmeden el konulur.",
      "Zilyedin bedel alabilmesi için en az 50 yıllık vergi kaydı ibraz etmesi şarttır."
    ],
    "ans": 0,
    "exp": "2942 sayılı Kanun m.19 uyarınca tapuda kayıtlı olmayan taşınmazların kamulaştırılmasında idare, taşınmazın mülkiyet ve zilyetlik durumunu tutanakla tespit edip Asliye Hukuk Mahkemesine başvurur. Zilyedin iktisap şartlarını taşıdığı anlaşılırsa tespit edilen bedel bloke edilip ilan süreciyle idare adına tescile ve bedelin ödenmesine karar verilir.",
    "wrongExps": [
      null,
      "Tapuda kayıtlı olmayan taşınmazlarda m.8 satın alma usulü değil, doğrudan m.19 yargısal tespit usulü uygulanır.",
      "m.19 tapusuz taşınmazların da kamulaştırılabilmesine açıkça imkân tanır.",
      "Zilyetlikle iktisap koşullarını taşıyan zilyede kamulaştırma bedeli ödenir.",
      "50 yıllık vergi kaydı şartı yoktur; TMK/Kadastro Kanunu'ndaki 20 yıllık zilyetlik şartları araştırılır."
    ],
    "tip": "Tapusuz taşınmaz kamulaştırması (m.19): Satın alma usulü yok → doğrudan Asliye Hukuk'ta zilyetlik/bedel tespiti + ilan!",
    "lawRef": "2942 sayılı Kamulaştırma K. m.19",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "2942 sayılı Kamulaştırma Kanunu m.19"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch8_tapusuz_kamulastirma",
    "groupId": "k_ch8_tapusuz_kamulastirma",
    "pastPattern": false,
    "origin": "batch_3"
  },
  {
    "id": "b3_67",
    "ch": 8,
    "subtopic": "Bedel Ödeme Esasları ve Taksitlendirme",
    "diff": "orta",
    "type": "mevzuat",
    "q": "2942 sayılı Kamulaştırma Kanunu'nun 10. maddesinin 8. fıkrası uyarınca Asliye Hukuk Mahkemesince verilen taşınmazın idare adına tescili ve bedelin ödenmesi hükmüne karşı kanun yolları (istinaf/temyiz) hakkında aşağıdakilerden hangisi doğrudur?",
    "opts": [
      "Hem tescil hükmü hem bedel hükmü kesin olup hiçbir kanun yoluna başvurulamaz.",
      "Yalnızca tescil hükmü istinaf ve temyiz edilebilir; bedele ilişkin hüküm kesindir.",
      "Tescil kararı ancak Yargıtay onamasından sonra tapuya işlenebilir.",
      "Sadece idare bedele karşı istinaf yoluna başvurabilir, malikin başvuru hakkı yoktur.",
      "İdare adına tescil hükmü kesindir; tespit edilen bedele karşı istinaf ve temyiz hakkı saklıdır."
    ],
    "ans": 4,
    "exp": "2942 sayılı Kanun m.10/8 gereği mahkemece verilen taşınmaz malın idare adına tesciline ve kamulaştırma bedelinin hak sahibine ödenmesine ilişkin kararda, tescil hükmü KESİN olup tarafların bedele ilişkin istinaf/temyiz hakları saklıdır.",
    "wrongExps": [
      "Bedel hükmüne karşı kanun yolu açıktır, kesin olan sadece tescil hükmüdür.",
      "Tam tersidir: tescil hükmü kesin, bedel hükmü kanun yoluna açıktır.",
      "Tescil hükmü kesin olduğundan Yargıtay onaması beklenmeksizin tapuda tescil yapılır.",
      "Hem idarenin hem de malikin bedel yönünden kanun yoluna başvurma hakkı vardır.",
      null
    ],
    "tip": "m.10/8 kuralı: TESCİL hükmü KESİN, BEDEL yönünden istinaf/temyiz AÇIK!",
    "lawRef": "2942 sayılı Kamulaştırma K. m.10/8",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "2942 sayılı Kamulaştırma Kanunu m.10"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch8_tescil_kesinlik",
    "groupId": "k_ch8_tescil_kesinlik",
    "pastPattern": true,
    "origin": "batch_3"
  },
  {
    "id": "b3_68",
    "ch": 8,
    "subtopic": "Acele Kamulaştırma ve Geri Alma Hakkı",
    "diff": "zor",
    "type": "vaka",
    "q": "İdare lehine tapuya tescil edilen ancak eski maliki tarafından boşaltılmayan bir taşınmazın tahliyesi için 2942 sayılı Kanun'un 20. maddesi uyarınca icra müdürlüğünce gönderilen boşaltma emrinde tanınan süre kaç gündür ve ekili arazilerde boşaltma ne zamana bırakılır?",
    "opts": [
      "7 gün — ekili arazide derhâl boşaltılır",
      "30 gün — ekili arazide 1 yıl ertelenir",
      "15 gün — ekili arazide hasat sonuna bırakılır",
      "10 gün — ekili arazide hasat sonu beklenmez",
      "45 gün — ekili arazide ziraat odası izni beklenir"
    ],
    "ans": 2,
    "exp": "2942 sayılı Kanun m.20 uyarınca idare lehine tescil edilen taşınmaz boşaltılmazsa icra memuru taşınmazı 15 gün içinde boşaltmaları için ilgililere tebligat yapar; ekili arazinin boşaltılması hasat sonuna bırakılır (hasat zamanının beklenmesi mümkün değilse ekin bedeli ödenerek boşaltma sağlanır).",
    "wrongExps": [
      "Boşaltma süresi 7 gün değil 15 gündür ve ekili arazide kural olarak hasat sonu beklenir.",
      "Süre 30 gün değildir ve ekili arazi 1 yıl değil hasat sonuna kadar bırakılır.",
      null,
      "Boşaltma süresi 10 gün değil 15 gündür.",
      "45 gün m.8 ödeme/ferağ süresidir; boşaltma emri süresi 15 gündür."
    ],
    "tip": "Kamulaştırılan taşınmazın boşaltılması (m.20): İcra emriyle 15 GÜN + ekili arazide HASAT SONU beklenir!",
    "lawRef": "2942 sayılı Kamulaştırma K. m.20",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "2942 sayılı Kamulaştırma Kanunu m.20"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch8_bosaltma",
    "groupId": "k_ch8_bosaltma",
    "pastPattern": false,
    "origin": "batch_3"
  },
  {
    "id": "b3_69",
    "ch": 11,
    "subtopic": "Yapı Denetim Kuruluşu Şartları ve Hizmet Bedeli",
    "diff": "kolay",
    "type": "istisna",
    "q": "4708 sayılı Yapı Denetimi Hakkında Kanun'un 1. maddesi uyarınca aşağıdaki yapılardan hangisi yapı denetimi kapsamı DIŞINDA bırakılan istisnai yapılardan biri değildir (4708 sayılı Kanuna tabidir)?",
    "opts": [
      "3194 sayılı İmar Kanunu m.26 kapsamındaki kamu yapı ve tesisleri",
      "Bodrum katı dışında en çok iki katlı ve yapı inşaat alanı toplam 200 m²'yi geçmeyen müstakil yapılar",
      "Entegre tesis niteliğinde olmayan tarım ve hayvancılık amaçlı yapı ve tesisler",
      "Belediye sınırları içinde inşa edilecek 4 katlı ve toplam 850 m² inşaat alanlı konut apartmanı",
      "Güneş enerjisi santralleri (GES) ve rüzgâr enerjisi santralleri (RES)"
    ],
    "ans": 3,
    "exp": "4708 sayılı Kanun m.1/2 uyarınca İmar m.26 kamu yapıları, bodrum hariç max 2 kat ve 200 m² müstakil yapılar, entegre olmayan tarım/hayvancılık yapıları ile GES ve RES'ler kapsam dışıdır. Belediye sınırlarındaki 4 katlı 850 m² konut apartmanı ise 4708 sayılı Kanun kapsamında yapı denetimine tabidir.",
    "wrongExps": [
      "İmar Kanunu m.26 kapsamındaki kamu yapıları m.1/2 uyarınca 4708 kapsamı dışındadır.",
      "Bodrum hariç en çok 2 katlı ve toplam 200 m²'yi geçmeyen müstakil yapılar kapsam dışıdır.",
      "Entegre tesis niteliğinde olmayan tarım ve hayvancılık yapıları kapsam dışıdır.",
      null,
      "Güneş ve rüzgâr enerjisi santralleri m.1/2 gereği kapsam dışı bırakılmıştır."
    ],
    "tip": "4708 kapsam dışı (m.1/2): Kamu (m.26), ruhsatsız (m.27), bodrum hariç ≤2 kat & ≤200 m² müstakil, entegre olmayan tarım/hayvancılık, GES/RES, köy/≤5.000 nüfuslu belediyede ≤2 kat & ≤500 m² konut.",
    "lawRef": "4708 sayılı Yapı Denetimi K. m.1/2",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "4708 sayılı Yapı Denetimi Hakkında Kanun m.1"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch11_kapsam_disi",
    "groupId": "k_ch11_kapsam_disi",
    "pastPattern": true,
    "origin": "batch_3"
  },
  {
    "id": "b3_70",
    "ch": 11,
    "subtopic": "Yapı Denetim Kuruluşu Şartları ve Hizmet Bedeli",
    "diff": "zor",
    "type": "vaka",
    "q": "Bir arsa sahibi, nüfusu 150.000 olan bir ilçe belediyesi sınırları içindeki tek bir imar parselinde her biri tek katlı olmak üzere 120 m² ve 110 m² inşaat alanlı iki ayrı müstakil konut yaptırmak istemektedir. 4708 sayılı Kanun'un 1. maddesine göre bu yapıların yapı denetimine tabi olup olmadığı konusunda aşağıdakilerden hangisi doğrudur?",
    "opts": [
      "Her iki konut da ayrı ayrı 200 m²'nin altında olduğu için yapı denetimine tabi değildir.",
      "Aynı parselde toplam inşaat alanı 200 m²'yi (230 m²) aştığından her iki yapı da 4708 kapsamına tabidir.",
      "Sadece daha büyük olan 120 m²'lik konut yapı denetimine tabi tutulur.",
      "Tek katlı oldukları için inşaat alanına bakılmaksızın yapı denetiminden muaftır.",
      "Toplam alan 500 m²'nin altında kaldığı için belediye meclisi kararıyla muaf tutulur."
    ],
    "ans": 1,
    "exp": "4708 sayılı Kanun m.1/2 uyarınca bodrum katı dışında en çok 2 katlı ve yapı inşaat alanı toplam 200 m²'yi geçmeyen müstakil yapılar kapsam dışıdır; ancak aynı parselde birden fazla yapı varsa toplam inşaat alanı 200 m²'yi (120 + 110 = 230 m²) aştığı anda tüm yapılar yapı denetimine tabi olur.",
    "wrongExps": [
      "Ayrı ayrı 200 m² altı olması yetmez; aynı parseldeki yapıların toplam inşaat alanı 200 m²'yi geçmemelidir.",
      null,
      "Parsel toplamı 200 m²'yi geçtiğinde sadece biri değil parseldeki yapılar birlikte kapsama girer.",
      "Kat sayısının 1 olması alan sınırını (200 m²) ortadan kaldırmaz.",
      "500 m² istisnası yalnızca köy yerleşik alanları ve nüfusu 5.000'in altındaki belediyeler için geçerlidir."
    ],
    "tip": "Tek parselde birden fazla yapı varsa TOPLAM inşaat alanı 200 m²'yi geçince 4708'e TABİ OLUR (m.1/2)!",
    "lawRef": "4708 sayılı Yapı Denetimi K. m.1/2",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "4708 sayılı Yapı Denetimi Hakkında Kanun m.1"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch11_parsel_200m2_vaka",
    "groupId": "k_ch11_parsel_200m2_vaka",
    "pastPattern": false,
    "origin": "batch_3"
  },
  {
    "id": "b3_71",
    "ch": 11,
    "subtopic": "Yapı Denetim Kuruluşu Şartları ve Hizmet Bedeli",
    "diff": "orta",
    "type": "olumsuz",
    "q": "4708 sayılı Yapı Denetimi Hakkında Kanun'a göre yapı denetim kuruluşlarının kuruluş, ortaklık ve iş dağıtım esasları hakkında aşağıdakilerden hangisi yanlıştır?",
    "opts": [
      "Yapı denetim kuruluşu ortaklarının en az %51'inin mimar veya mühendis olması yeterli olup kalan %49'luk pay dışarıdan yatırımcılara ait olabilir.",
      "Yapı denetim kuruluşları, yapı denetimi faaliyetleri dışında başka hiçbir ticari faaliyette bulunamaz.",
      "500 m²'nin üzerindeki yapılarda yapı denetim kuruluşu, Çevre, Şehircilik ve İklim Değişikliği Bakanlığınca elektronik ortamda (havuz sistemiyle) belirlenir.",
      "Yapı denetim kuruluşunun ödenmiş sermayesinin tamamının (%100'ünün) mimar veya mühendislere ait olması zorunludur.",
      "Yapı denetim kuruluşları Bakanlıktan izin belgesi almadan faaliyete başlayamaz."
    ],
    "ans": 0,
    "exp": "4708 sayılı Kanun m.1/3-d uyarınca yapı denetim kuruluşunun sermayesinin %51'i değil TAMAMININ (%100'ünün) mimar veya mühendislere ait olması şarttır; dışarıdan mimar/mühendis olmayan ortak kabul edilemez.",
    "wrongExps": [
      null,
      "m.3/son uyarınca yapı denetim kuruluşları denetim dışında başka ticari faaliyette bulunamaz.",
      "7534 sayılı Kanun değişikliğiyle 500 m² üstü yapılarda elektronik dağıtım sistemi uygulanır.",
      "Kuruluş ortaklarının tamamının (%100) mimar veya mühendis olması zorunludur.",
      "Bakanlıktan izin belgesi alınmadan yapı denetim faaliyeti yürütülemez."
    ],
    "tip": "Yapı denetim kuruluşu ortaklığı: %100 mimar/mühendis (III-62.3'teki %51 SDU kuralıyla KARIŞTIRMA!).",
    "lawRef": "4708 sayılı Yapı Denetimi K. m.1, m.3, m.5",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "4708 sayılı Yapı Denetimi Hakkında Kanun m.1, m.3, m.5"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch11_kurulus_sartlari",
    "groupId": "k_ch11_kurulus_sartlari",
    "pastPattern": true,
    "origin": "batch_3"
  },
  {
    "id": "b3_72",
    "ch": 11,
    "subtopic": "Yapı Denetim Kuruluşu Şartları ve Hizmet Bedeli",
    "diff": "zor",
    "type": "oran",
    "q": "7534 sayılı Kanunla değişik 4708 sayılı Yapı Denetimi Hakkında Kanun'un 5. maddesinin 5. fıkrasına göre (12.06.2025 yürürlük), yapı inşaat alanına göre yapı denetimi hizmet bedeli oranları aşağıdakilerin hangisinde doğru verilmiştir?",
    "opts": [
      "Tüm yapılarda sabit %1,50",
      "1.000 m²'ye kadar %2,50 — 1.001 ile 50.000 m² arası %1,75 — 50.000 m² üzeri %1,50",
      "500 m²'ye kadar %2,00 — 501 ile 10.000 m² arası %1,50 — 10.000 m² üzeri %1,00",
      "1.000 m²'ye kadar %1,75 — 1.001 ile 50.000 m² arası %1,50 — 50.000 m² üzeri %1,25",
      "1.000 m²'ye kadar %1,50 — 1.001 ile 50.000 m² arası %1,25 — 50.000 m² üzeri %1,00"
    ],
    "ans": 3,
    "exp": "7534 sayılı Kanunla değişik 4708 s.K. m.5/5 uyarınca yapı denetimi hizmet bedeli oranı; yapı inşaat alanı 1.000 m²'ye kadar (dâhil) %1,75 (500 m²'ye kadar yapılarda max %3,50), 1.001–50.000 m² arası %1,50, 50.000 m² üzeri yapılarda %1,25'tir. Hizmet süresi 1 yılı aşarsa her yıl için %5 artırılır.",
    "wrongExps": [
      "Sabit %1,50 kuralı 7534 sayılı Kanunla kademeli orana dönüştürülmüştür.",
      "%2,50 / %1,75 / %1,50 oranları hatalıdır.",
      "%2,00 / %1,50 / %1,00 kademeleri kanundaki güncel oranlar değildir.",
      null,
      "1.000 m²'ye kadar %1,50 değil %1,75, 50.000 m² üzeri ise %1,25'tir."
    ],
    "tip": "7534 s.K. güncel 4708 m.5/5 oranları: ≤1.000 m² → %1,75 | 1.001–50.000 m² → %1,50 | >50.000 m² → %1,25!",
    "lawRef": "4708 sayılı Yapı Denetimi K. m.5/5 (7534 s.K. değişik)",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "4708 sayılı Yapı Denetimi Hakkında Kanun m.5",
      "7534 sayılı Kanun"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch11_hizmet_bedeli_oran",
    "groupId": "k_ch11_hizmet_bedeli_oran",
    "pastPattern": true,
    "origin": "batch_3"
  },
  {
    "id": "b3_73",
    "ch": 11,
    "subtopic": "Yapı Denetim Kuruluşu Şartları ve Hizmet Bedeli",
    "diff": "zor",
    "type": "hesaplama",
    "q": "Toplam yapı inşaat alanı 2.500 m² ve yapı yaklaşık maliyeti 20.000.000 TL olan bir binanın yapı denetim hizmet bedeli emanet hesaba yatırılmıştır. 4708 sayılı Kanun'un 5. maddesine göre temel hizmet bedeli ile bu bedelden ilgili idare ve Bakanlık hesabına aktarılacak toplam pay tutarı kaç TL'dir?",
    "opts": [
      "Hizmet bedeli: 350.000 TL — İdare + Bakanlık toplam payı: 21.000 TL",
      "Hizmet bedeli: 300.000 TL — İdare + Bakanlık toplam payı: 18.000 TL",
      "Hizmet bedeli: 300.000 TL — İdare + Bakanlık toplam payı: 9.000 TL",
      "Hizmet bedeli: 250.000 TL — İdare + Bakanlık toplam payı: 15.000 TL",
      "Hizmet bedeli: 300.000 TL — İdare + Bakanlık toplam payı: 30.000 TL"
    ],
    "ans": 1,
    "exp": "2.500 m² inşaat alanı 1.001–50.000 m² aralığında olduğundan hizmet bedeli oranı %1,50'dir: 20.000.000 × %1,50 = 300.000 TL. Emanet hesaba yatırılan hizmet bedelinin %3'ü ilgili idareye, %3'ü Bakanlık hesabına (toplam %6) aktarılır: 300.000 × %6 = 18.000 TL.",
    "wrongExps": [
      "350.000 TL %1,75 oranıyla hesaplanmıştır; 2.500 m² yapıda oran %1,50'dir.",
      null,
      "9.000 TL yalnızca tek bir payın (%3) tutarıdır; idare %3 + Bakanlık %3 = toplam %6 (18.000 TL) kesilir.",
      "250.000 TL %1,25 oranına karşılık gelir; bu oran 50.000 m² üzerindeki yapılar içindir.",
      "30.000 TL %10 kesintiye denk gelir; kanuni toplam kesinti %6'dır."
    ],
    "tip": "Emanet hesap kesintisi: %3 İdare + %3 Bakanlık = toplam %6 (4708 s.K. m.5/5).",
    "lawRef": "4708 sayılı Yapı Denetimi K. m.5/5",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "4708 sayılı Yapı Denetimi Hakkında Kanun m.5"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch11_hizmet_bedeli_hesap",
    "groupId": "k_ch11_hizmet_bedeli_hesap",
    "pastPattern": false,
    "origin": "batch_3"
  },
  {
    "id": "b3_74",
    "ch": 11,
    "subtopic": "Denetçi Yasakları ve İdari Yaptırımlar",
    "diff": "orta",
    "type": "mevzuat",
    "q": "4708 sayılı Yapı Denetimi Hakkında Kanun'un 3 ve 5. maddelerinde yer alan vekâlet ve denetçi yasaklarına ilişkin aşağıdaki ifadelerden hangisi doğrudur?",
    "opts": [
      "Yapı sahibi, yapı denetim hizmet sözleşmesini imzalamak üzere yapı müteahhidini vekil tayin edebilir.",
      "70 yaşını dolduran denetçi mimar ve mühendislerin belgeleri derhâl iptal edilir.",
      "Denetçi mimar ve mühendisler aynı anda başka bir inşaat şirketinin şantiye şefliğini yürütebilir.",
      "Yapı denetimi hizmet bedeli doğrudan yapı müteahhidi tarafından yapı denetim kuruluşunun ticari hesabına ödenir.",
      "Müteahhit vekil tayin edilemez; denetçiler ticari iş yapamaz ve 75 yaşını dolduranlar şantiyede denetim yapamaz."
    ],
    "ans": 4,
    "exp": "4708 sayılı Kanun m.5/1 uyarınca yapı sahibi yapı müteahhidini vekil tayin edemez; hizmet bedeli yapı sahibince emanet hesaba yatırılır. m.3 uyarınca denetçi mimar ve mühendisler başka ticari faaliyette bulunamaz ve 75 yaşını dolduranlar şantiyede denetim yapamaz.",
    "wrongExps": [
      "m.5/1 açıkça yapı sahibinin yapı müteahhidini vekil tayin etmesini yasaklar.",
      "Şantiyede denetim yapmama yaş sınırı 70 değil 75 yaştır.",
      "Denetçi mimar ve mühendisler denetim kuruluşu dışında şantiye şefliği veya ticari faaliyet yürütemez.",
      "Hizmet bedeli doğrudan kuruluşa değil, yapı sahibince ilgili idarenin açtığı emanet hesaba yatırılır.",
      null
    ],
    "tip": "4708 üç altın yasak: Müteahhit vekil OLAMAZ (m.5) + Denetçi ticari iş YAPAMAZ + 75 yaş üstü şantiyede denetim YAPAMAZ (m.3).",
    "lawRef": "4708 sayılı Yapı Denetimi K. m.3, m.5",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "4708 sayılı Yapı Denetimi Hakkında Kanun m.3, m.5"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch11_yasaklar",
    "groupId": "k_ch11_yasaklar",
    "pastPattern": true,
    "origin": "batch_3"
  },
  {
    "id": "b3_75",
    "ch": 11,
    "subtopic": "Yapı Denetim Sorumluluk Süreleri",
    "diff": "orta",
    "type": "sure",
    "q": "4708 sayılı Yapı Denetimi Hakkında Kanun'un 3. maddesine göre yapı denetim kuruluşları, denetçi mimar ve mühendisler, proje müellifleri, laboratuvarlar ve yapı müteahhidi; yapının ruhsat ve eklerine aykırı yapılmasından doğan hasarlardan yapı kullanma izninin alındığı tarihten itibaren taşıyıcı sistemde ve taşıyıcı olmayan diğer kısımlarda sırasıyla kaç yıl sorumludur?",
    "opts": [
      "Taşıyıcı sistem: 10 yıl — Taşıyıcı olmayan kısımlar: 2 yıl",
      "Taşıyıcı sistem: 15 yıl — Taşıyıcı olmayan kısımlar: 5 yıl",
      "Taşıyıcı sistem: 15 yıl — Taşıyıcı olmayan kısımlar: 2 yıl",
      "Taşıyıcı sistem: 20 yıl — Taşıyıcı olmayan kısımlar: 3 yıl",
      "Taşıyıcı sistem: 5 yıl — Taşıyıcı olmayan kısımlar: 1 yıl"
    ],
    "ans": 2,
    "exp": "4708 sayılı Kanun m.3/2 uyarınca ilgili tüm sorumlular, yapı kullanma izninin (iskân) alındığı tarihten itibaren yapının taşıyıcı sisteminden dolayı 15 yıl, taşıyıcı olmayan diğer kısımlardan dolayı 2 yıl süreyle yapı sahibine karşı müteselsilen sorumludur.",
    "wrongExps": [
      "Taşıyıcı sistem sorumluluğu 10 yıl değil 15 yıldır.",
      "Taşıyıcı olmayan kısımlarda sorumluluk 5 yıl değil 2 yıldır.",
      null,
      "20 yıl ve 3 yıl süreleri 4708 sayılı Kanun m.3'te yer almaz.",
      "5 yıl ve 1 yıl süreleri hatalıdır; kanun 15 yıl ve 2 yıl öngörür."
    ],
    "tip": "İskân tarihinden itibaren sorumluluk (4708 m.3/2): Taşıyıcı sistem = 15 YIL | Taşıyıcı olmayan = 2 YIL!",
    "lawRef": "4708 sayılı Yapı Denetimi K. m.3/2",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "4708 sayılı Yapı Denetimi Hakkında Kanun m.3"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch11_sorumluluk_suresi",
    "groupId": "k_ch11_sorumluluk_suresi",
    "pastPattern": true,
    "origin": "batch_3"
  },
  {
    "id": "b3_76",
    "ch": 11,
    "subtopic": "Yapı Denetim Sorumluluk Süreleri",
    "diff": "zor",
    "type": "karsilastirma",
    "q": "4708 sayılı Yapı Denetimi Hakkında Kanun (Ek m.1 dâhil) ile 3194 sayılı İmar Kanunu'ndaki fenni mesuliyet ve periyodik denetim ilişkisi hakkında aşağıdakilerden hangisi doğrudur?",
    "opts": [
      "Fenni mesuliyet görevini yapı denetim kuruluşu üstlenir; iskân sonrası periyodik denetim 5 yılda bir yapılır.",
      "4708 kapsamındaki yapılarda yapı denetim kuruluşunun yanı sıra ayrıca fenni mesul atanması zorunludur.",
      "Periyodik bina denetimi yalnızca 20 yıldan eski kamu binalarında uygulanır.",
      "Yapı denetim kuruluşunun sorumluluğu yapı kullanma izninin verildiği gün tamamen sona erer.",
      "Fenni mesuliyet yalnızca belediye fen işleri müdürlüğü tarafından yürütülebilir."
    ],
    "ans": 0,
    "exp": "4708 sayılı Kanun kapsamındaki yapılarda İmar Kanunu'ndaki fenni mesuliyet görevi yapı denetim kuruluşu tarafından yerine getirilir (kapsam dışı yapılarda fenni mesuliyet sürer). Ayrıca Ek m.1 uyarınca yapıların periyodik denetimi 5 yılda bir yapılır.",
    "wrongExps": [
      null,
      "4708 kapsamındaki yapılarda ayrıca fenni mesul atanmaz; bu görevi yapı denetim kuruluşu üstlenir.",
      "Ek m.1 kapsamındaki periyodik denetim süresi 20 yıl değil 5 yılda birdir.",
      "Sorumluluk iskân günü bitmez; tam tersine 15 yıl (taşıyıcı) ve 2 yıl (taşıyıcı olmayan) süreleri iskân tarihinde başlar.",
      "Fenni mesuliyet belediye fen işlerince değil serbest mimar/mühendisler veya 4708 kapsamında yapı denetim kuruluşlarınca yürütülür."
    ],
    "tip": "4708 kapsamı = Yapı denetim kuruluşu (fenni mesuliyet yerine geçer). Periyodik denetim = 5 YILDA BİR (Ek m.1).",
    "lawRef": "4708 sayılı Yapı Denetimi K. m.2, Ek m.1",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "4708 sayılı Yapı Denetimi Hakkında Kanun m.2, Ek m.1"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch11_fenni_periyodik",
    "groupId": "k_ch11_fenni_periyodik",
    "pastPattern": false,
    "origin": "batch_3"
  },
  {
    "id": "b3_77",
    "ch": 11,
    "subtopic": "Denetçi Yasakları ve İdari Yaptırımlar",
    "diff": "orta",
    "type": "coklu",
    "q": "4708 sayılı Yapı Denetimi Hakkında Kanun'a göre laboratuvar kuruluşları ve yapı denetim kuruluşlarının teminatına ilişkin aşağıdaki ifadelerden hangileri doğrudur?\nI. Laboratuvar kuruluşları, inşaat ve yapı malzemeleriyle ilgili ham madde ve mamul madde üzerinde numune alma ve deney yapma faaliyetini Bakanlıktan izin belgesi alarak yürütür.\nII. Yapı denetim kuruluşlarının Bakanlığa verdiği teminatlar haczedilemez ve üzerlerine ihtiyati tedbir konulamaz.\nIII. İzin belgesi iptal edilen yapı denetim kuruluşunun teminatı Hazineye irat kaydedilir.\nIV. Laboratuvar kuruluşları kendi deney yaptıkları yapının müteahhitliğini de üstlenebilir.",
    "opts": [
      "Yalnız I ve II",
      "I, II, III ve IV",
      "Yalnız II ve IV",
      "Yalnız I, III ve IV",
      "Yalnız I, II ve III"
    ],
    "ans": 4,
    "exp": "4708 sayılı Kanun m.1, m.8 ve Yönetmelik m.32–33 uyarınca laboratuvarlar Bakanlıktan izin belgesiyle çalışır (I doğru), yapı denetim teminatları haczedilemez ve tedbir konulamaz (II doğru), belge iptalinde teminat irat kaydedilir (III doğru). Laboratuvarlar bağımsız olup müteahhitlik üstlenemez (IV yanlış).",
    "wrongExps": [
      "III. öncül de doğrudur; izin belgesi iptal edildiğinde teminat Hazineye irat kaydedilir.",
      "IV. öncül hatalı olduğundan tamamı doğru değildir.",
      "IV. öncül yanlıştır; laboratuvarlar denetledikleri/deney yaptıkları yapının müteahhitliğini üstlenemez.",
      "IV. öncül bağımsızlık ilkesine aykırı olduğu için yanlıştır.",
      null
    ],
    "tip": "4708 teminat kuralı: Haczedilemez, tedbir konulamaz, belge iptalinde Hazineye irat kaydedilir!",
    "lawRef": "4708 sayılı Yapı Denetimi K. m.1, m.8",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "4708 sayılı Yapı Denetimi Hakkında Kanun m.1, m.8"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch11_laboratuvar_teminat",
    "groupId": "k_ch11_laboratuvar_teminat",
    "pastPattern": false,
    "origin": "batch_3"
  },
  {
    "id": "b3_78",
    "ch": 11,
    "subtopic": "Denetçi Yasakları ve İdari Yaptırımlar",
    "diff": "zor",
    "type": "oncul",
    "q": "4708 sayılı Yapı Denetimi Hakkında Kanun'un 8 ve 9. maddelerinde (7534 sayılı Kanunla değişik) öngörülen idari ve cezai yaptırımlar hakkında aşağıdaki ifadelerden hangileri doğrudur?\nI. Son 10 yıl içinde üç kez 1 yıl yeni iş almaktan men cezası alan veya 15 yıllık sorumluluk süresinde taşıyıcı sistemde onarılamaz hasara yol açan yapı denetim kuruluşunun izin belgesi Bakanlıkça iptal edilir.\nII. İzin belgesi iptal edilen kuruluşun ortakları 3 yıl süreyle başka bir yapı denetim veya laboratuvar kuruluşunda görev alamaz.\nIII. İdari para cezalarının alt sınırı 50.000 TL olup cezaya karşı 15 gün içinde itiraz edilebilir ve ödeme süresi 1 aydır.\nIV. Kanun hükümlerinin uygulanması sırasında görevini kötüye kullanan kuruluş ortakları ve denetçiler hakkında 6 aydan 3 yıla kadar hapis cezası öngörülür.",
    "opts": [
      "Yalnız I ve III",
      "Yalnız I, II ve IV",
      "I, II, III ve IV",
      "Yalnız I, II ve III",
      "Yalnız II ve III"
    ],
    "ans": 2,
    "exp": "4708 sayılı Kanun m.8–9 (7534 s.K. güncel) uyarınca son 10 yılda 3 kez 1 yıl men veya 15 yılda taşıyıcı sistemde onarılamaz hasar = Merkez Komisyonu teklifiyle Bakanlıkça belge iptali (I), ortaklara 3 yıl yasak (II), asgari idari para cezası 50.000 TL / 15 gün itiraz / 1 ay ödeme (III) ve görevi kötüye kullanmada 6 ay–3 yıl hapis cezası (IV) hükümlerinin tamamı doğrudur.",
    "wrongExps": [
      "II (ortaklara 3 yıl yasak) ve IV (6 ay–3 yıl hapis) de m.8–9'da açıkça düzenlenmiştir.",
      "III. öncül (50.000 TL alt sınır, 15 gün itiraz, 1 ay ödeme) de 7534 s.K. ile güncel doğru bilgidir.",
      null,
      "IV. öncül m.9 ceza hükmü gereği doğrudur.",
      "I ve IV. öncüller de kanunun açık hükümleridir."
    ],
    "tip": "4708 m.8–9 yaptırımlar: 10 yılda 3× men = iptal + ortaklara 3 yıl yasak + min 50.000 TL İPC + 6 ay–3 yıl hapis!",
    "lawRef": "4708 sayılı Yapı Denetimi K. m.8, m.9 (7534 s.K. değişik)",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "4708 sayılı Yapı Denetimi Hakkında Kanun m.8, m.9",
      "7534 sayılı Kanun"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k_ch11_yaptirimlar",
    "groupId": "k_ch11_yaptirimlar",
    "pastPattern": true,
    "origin": "batch_3"
  }
];
