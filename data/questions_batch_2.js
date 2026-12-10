// SPL 1019 Soru Bankası — Batch 2 (76 Özgün, Çok Kaynaklı ve Bağımsız Doğrulanmış Soru)
// MKT: 30.06.2026 | Doğrulama Tarihi: 2026-12-10 | Bölüm 2 (Part 2: 18), Bölüm 3 (50), Bölüm 7 (8)
const QUESTIONS_BATCH_2 = [
  // ==================== BÖLÜM 2: TÜRK MEDENİ KANUNU (PART 2: SINIRLI AYNİ HAKLAR, REHİN, ZİLYETLİK, TAPU SİCİLİ) ====================
  {
    id: "b2_1", ch: 2, subtopic: "Sınırlı Ayni Haklar (İrtifak, Rehin, Yük)", diff: "orta", type: "mevzuat",
    q: "4721 sayılı Türk Medeni Kanunu'na göre taşınmaz lehine irtifak hakkının kurulması ve niteliğine ilişkin aşağıdaki ifadelerden hangisi doğrudur?",
    opts: [
      "Taşınmaz lehine irtifak hakkı, yararlanan taşınmazın malikine değil bizzat taşınmaza bağlıdır ve tescille kurulur.",
      "Taşınmaz lehine irtifak hakkı sadece yazılı sözleşmeyle kurulur, tapuya tescili bildirici niteliktedir.",
      "Yüklü taşınmazın maliki, irtifak hakkı gereğince kural olarak olumlu bir edimde bulunmakla yükümlüdür.",
      "Taşınmaz lehine irtifak hakkı, yararlanan taşınmazdan bağımsız olarak üçüncü kişilere devredilebilir.",
      "Taşınmaz lehine irtifak hakkı yalnızca gerçek kişilerin malik olduğu taşınmazlar arasında kurulabilir."
    ],
    ans: 0,
    exp: "TMK m.779-780 uyarınca taşınmaz lehine irtifak hakkı bir taşınmaz (yüklü) üzerinde diğer bir taşınmaz (yararlanan) lehine konulmuş bir yük olup kurulması için tapu kütüğüne tescil şarttır; hak yararlanan taşınmazın mülkiyetine bağlıdır.",
    wrongExps: [
      null,
      "Taşınmaz lehine irtifak hakkının kurulması için tapu kütüğüne tescil kurucu şarttır, yalnızca yazılı sözleşme yetmez.",
      "Yüklü taşınmaz maliki kural olarak katlanma veya kaçınma borcu altındadır; yan edim dışında olumlu edim yükümlülüğü taşınmaz yüküne özgüdür.",
      "Taşınmaz lehine irtifak yararlanan taşınmaza bağlı eşyaya bağlı haktır; taşınmazdan ayrı devredilemez.",
      "Yararlanan veya yüklü taşınmazın maliki gerçek kişi olabileceği gibi tüzel kişi de olabilir."
    ],
    tip: "Taşınmaz lehine irtifak: katlanma/kaçınma yükü + tescil kurucu + taşınmazdan ayrı devredilemez.",
    lawRef: "4721 sayılı TMK m.779-780", splPage: null, pdfPage: null,
    sources: ["4721 sayılı Türk Medeni Kanunu", "SPL 1019 Mevzuat Analizi"],
    verifiedAt: "2026-12-10", verifyStatus: "verified", knowledge_id: "k_ch2_irtifak_genel", groupId: "k_ch2_irtifak_genel", pastPattern: true, origin: "batch_2"
  },
  {
    id: "b2_2", ch: 2, subtopic: "Sınırlı Ayni Haklar (İrtifak, Rehin, Yük)", diff: "kolay", type: "sure",
    q: "4721 sayılı Türk Medeni Kanunu'na göre tüzel kişiler lehine kurulan intifa hakkı en çok ne kadar süreyle devam edebilir?",
    opts: [
      "30 yıl",
      "49 yıl",
      "100 yıl",
      "50 yıl",
      "99 yıl"
    ],
    ans: 2,
    exp: "TMK m.797/2 uyarınca tüzel kişilerin intifa hakkı kararlaştırılan sürenin dolması veya kişiliğin sona ermesiyle biter; ancak tüzel kişilerin intifa hakkı en çok 100 yıl devam edebilir.",
    wrongExps: [
      "30 yıl, bağımsız ve sürekli hakların tapuda ayrı sayfaya kaydedilebilmesi için aranan asgari süredir.",
      "49 yıl, kamu taşınmazlarında bazı irtifak/kullanma izni uygulamalarında görülür; TMK intifa sınırı değildir.",
      null,
      "50 yıl, TMK'da intifa hakkı için öngörülen azami süre değildir.",
      "99 yıl değil, Kanun metninde açıkça yüz (100) yıl olarak düzenlenmiştir."
    ],
    tip: "İntifa süresi: Gerçek kişi ömür boyu, tüzel kişi en çok 100 yıl (TMK m.797).",
    lawRef: "4721 sayılı TMK m.797", splPage: null, pdfPage: null,
    sources: ["4721 sayılı Türk Medeni Kanunu", "SPL 1019 Mevzuat Analizi"],
    verifiedAt: "2026-12-10", verifyStatus: "verified", knowledge_id: "k_ch2_intifa", groupId: "k_ch2_intifa", pastPattern: true, origin: "batch_2"
  },
  {
    id: "b2_3", ch: 2, subtopic: "Sınırlı Ayni Haklar (İrtifak, Rehin, Yük)", diff: "orta", type: "karsilastirma",
    q: "4721 sayılı Türk Medeni Kanunu kapsamında intifa hakkı ile oturma (sükna) hakkının karşılaştırılmasına ilişkin aşağıdakilerden hangisi doğrudur?",
    opts: [
      "Her iki hak da yalnızca taşınmazlar üzerinde ve sadece gerçek kişiler lehine kurulabilir.",
      "İntifa hakkının kullanılması devredilebilirken, oturma hakkının kullanılması dahi devredilemez.",
      "Oturma hakkı tüzel kişiler lehine en çok 100 yıl süreyle kurulabilirken, intifa hakkı yalnızca gerçek kişilere tanınabilir.",
      "İntifa hakkı mirasçılara geçebilirken, oturma hakkı hak sahibinin ölümüyle sona erer.",
      "Her iki hakta da hak sahibi taşınmazı üçüncü kişilere kiraya vererek kira geliri elde edebilir."
    ],
    ans: 1,
    exp: "TMK m.806'ya göre intifa hakkının kendisi devredilemese de kullanılması aksi kararlaştırılmadıkça başkasına devredilebilir (örneğin kiraya verilebilir). Buna karşılık TMK m.823 uyarınca oturma hakkı devredilemez, mirasçılara geçmez ve kullanılması dahi başkasına bırakılamaz.",
    wrongExps: [
      "İntifa hakkı taşınır, taşınmaz, hak ve malvarlığı üzerinde gerçek veya tüzel kişiler lehine kurulabilir; yalnızca taşınmaz ve gerçek kişi şartı oturma hakkına özgüdür.",
      null,
      "Oturma hakkı yalnızca gerçek kişiler lehine kurulabilir; tüzel kişiler lehine en çok 100 yıl kurulabilen hak intifa hakkıdır.",
      "Ne intifa hakkı ne de oturma hakkı mirasçılara geçer; her ikisi de kişiye sıkı sıkıya bağlıdır.",
      "Oturma hakkı sahibi binayı başkasına kiraya veremez; sadece kendisi ve aksi düzenlenmedikçe ailesi/ev halkıyla oturabilir."
    ],
    tip: "İntifa = kullanımı devredilebilir (kiraya verilebilir); Oturma (Sükna) = kullanımı DAHİ devredilemez, sadece gerçek kişi!",
    lawRef: "4721 sayılı TMK m.794, 806, 823-824", splPage: null, pdfPage: null,
    sources: ["4721 sayılı Türk Medeni Kanunu", "SPL 1019 Mevzuat Analizi"],
    verifiedAt: "2026-12-10", verifyStatus: "verified", knowledge_id: "k_ch2_intifa_oturma", groupId: "k_ch2_intifa_oturma", pastPattern: true, origin: "batch_2"
  },
  {
    id: "b2_4", ch: 2, subtopic: "Sınırlı Ayni Haklar (İrtifak, Rehin, Yük)", diff: "zor", type: "oncul",
    q: "4721 sayılı Türk Medeni Kanunu'nun üst hakkına ilişkin düzenlemeleri (m.826-836) çerçevesinde aşağıdakilerden hangileri doğrudur?\nI. Bağımsız ve sürekli nitelikte (en az 30 yıl) kurulan üst hakkı, hak sahibinin istemiyle tapu kütüğünde ayrı bir sayfaya taşınmaz olarak kaydedilebilir.\nII. Üst hakkı bağımsız bir hak olarak en çok 100 yıl için kurulabilir.\nIII. Üst hakkı, süresinin yarısı dolduktan sonra önceden yapılan taahhüt uyarınca 100 yıl daha uzatılabilir.",
    opts: [
      "Yalnız I",
      "Yalnız II",
      "I ve III",
      "I ve II",
      "I, II ve III"
    ],
    ans: 3,
    exp: "TMK m.826/3 uyarınca en az 30 yıl süreli bağımsız ve sürekli üst hakkı ayrı sayfaya taşınmaz olarak kaydedilebilir (I doğru). TMK m.836/1 gereği üst hakkı bağımsız olarak en çok 100 yıl için kurulabilir (II doğru). Ancak uzatma sürenin yarısı değil 3/4'ü dolduktan sonra yapılabilir ve bu konuda önceden yapılan taahhüt bağlayıcı değildir (III yanlış).",
    wrongExps: [
      "II. öncül de TMK m.836/1 gereğince doğrudur.",
      "I. öncül de TMK m.826/3 gereğince doğrudur.",
      "III. öncül iki açıdan yanlıştır: 3/4 süre şartı vardır ve önceden yapılan uzatma taahhüdü bağlayıcı değildir.",
      null,
      "III. öncül TMK m.836/2'ye aykırı olduğundan tüm öncüller doğru değildir."
    ],
    tip: "Üst hakkı: min 30 yıl (ayrı sayfa), max 100 yıl, sürenin 3/4'ü dolunca uzatılabilir (önceden taahhüt geçersiz).",
    lawRef: "4721 sayılı TMK m.826, 836", splPage: null, pdfPage: null,
    sources: ["4721 sayılı Türk Medeni Kanunu", "SPL 1019 Mevzuat Analizi"],
    verifiedAt: "2026-12-10", verifyStatus: "verified", knowledge_id: "k_ch2_ust_hakki", groupId: "k_ch2_ust_hakki", pastPattern: true, origin: "batch_2"
  },
  {
    id: "b2_5", ch: 2, subtopic: "Sınırlı Ayni Haklar (İrtifak, Rehin, Yük)", diff: "orta", type: "olumsuz",
    q: "4721 sayılı Türk Medeni Kanunu'nda düzenlenen kaynak hakkı ve taşınmaz yüküne ilişkin aşağıdaki ifadelerden hangisi yanlıştır?",
    opts: [
      "Kaynak hakkı, aksi kararlaştırılmadıkça başkasına devredilebilir ve mirasçılara geçer.",
      "Bağımsız nitelikte ve en az 30 yıl için kurulan kaynak hakkı tapu kütüğüne taşınmaz olarak kaydedilebilir.",
      "Taşınmaz yükü, yüklü taşınmazın malikini yalnızca o taşınmazla sorumlu olmak üzere bir şey vermeye veya yapmaya zorunlu kılar.",
      "Taşınmaz yükünün tapu kütüğüne tescilinde Türk parası veya yabancı para ile belirlenmiş bir değer gösterilir.",
      "Taşınmaz yükünde borçlu malik, edim yerine getirilmezse hem taşınmazıyla hem de tüm kişisel malvarlığıyla sınırsız sorumludur."
    ],
    ans: 4,
    exp: "TMK m.839 uyarınca taşınmaz yükünde yüklü taşınmazın maliki yalnızca o taşınmazla sorumludur; borçtan dolayı kişisel malvarlığıyla sınırsız sorumluluğu yoktur (sadece muaccel olmuş edimler için 3 yıl geçmeden kişisel sorumluluk istisnası m.848'de yer alır, kural ayni sorumluluktur).",
    wrongExps: [
      "TMK m.837/2 uyarınca kaynak hakkı aksi kararlaştırılmadıkça devredilebilir ve mirasçılara geçer.",
      "TMK m.837/3 gereği bağımsız ve en az 30 yıl süreli kaynak hakkı tapuya taşınmaz olarak kaydedilebilir.",
      "TMK m.839'daki taşınmaz yükü tanımı tam olarak taşınmazla sınırlı verme veya yapma borcudur.",
      "TMK m.840 uyarınca taşınmaz yükünün tescilinde değeri Türk parası veya yabancı para ile gösterilir.",
      null
    ],
    tip: "Taşınmaz yükü = 'verme veya yapma' borcu + malikin sorumluluğu SADECE o taşınmazla sınırlıdır.",
    lawRef: "4721 sayılı TMK m.837, 839-840", splPage: null, pdfPage: null,
    sources: ["4721 sayılı Türk Medeni Kanunu", "SPL 1019 Mevzuat Analizi"],
    verifiedAt: "2026-12-10", verifyStatus: "verified", knowledge_id: "k_ch2_kaynak_yuk", groupId: "k_ch2_kaynak_yuk", pastPattern: false, origin: "batch_2"
  },
  {
    id: "b2_6", ch: 2, subtopic: "Sınırlı Ayni Haklar (İrtifak, Rehin, Yük)", diff: "orta", type: "mevzuat",
    q: "4721 sayılı Türk Medeni Kanunu'na göre taşınmaz rehni türleri arasında borçlunun hiçbir kişisel sorumluluğunun bulunmadığı, borcun yalnızca rehinli taşınmazın değeriyle teminat altına alındığı rehin türü hangisidir?",
    opts: [
      "İrat senedi",
      "Anapara ipoteği",
      "Üst sınır ipoteği",
      "İpotekli borç senedi",
      "Kanuni yapı alacaklısı ipoteği"
    ],
    ans: 0,
    exp: "TMK m.850'de sayılan üç taşınmaz rehni türünden irat senedinde (m.903) borçlunun kişisel sorumluluğu yoktur; alacak yalnızca rehinli taşınmaz üzerindeki bir yük olarak güvence altına alınır.",
    wrongExps: [
      null,
      "Anapara ipoteğinde borçlu hem kişisel malvarlığıyla hem de rehinli taşınmazla sorumludur.",
      "Üst sınır ipoteği kişisel bir alacağı güvence altına alır; borçlunun kişisel sorumluluğu devam eder.",
      "İpotekli borç senedinde taşınmaz rehniyle güvence altına alınmış kişisel bir alacak söz konusudur (m.898).",
      "Yapı alacaklısı ipoteği, yüklenicinin kişisel alacağını güvence altına alan kanuni ipotek türüdür."
    ],
    tip: "TMK'da 3 taşınmaz rehni: İpotek, İpotekli Borç Senedi, İrat Senedi (kişisel sorumluluk YOK).",
    lawRef: "4721 sayılı TMK m.850, 898, 903", splPage: null, pdfPage: null,
    sources: ["4721 sayılı Türk Medeni Kanunu", "SPL 1019 Mevzuat Analizi"],
    verifiedAt: "2026-12-10", verifyStatus: "verified", knowledge_id: "k_ch2_rehin_turleri", groupId: "k_ch2_rehin_turleri", pastPattern: true, origin: "batch_2"
  },
  {
    id: "b2_7", ch: 2, subtopic: "Sınırlı Ayni Haklar (İrtifak, Rehin, Yük)", diff: "zor", type: "vaka",
    q: "Bir taşınmaz üzerinde 1. derecede 2.000.000 TL tutarında A Bankası lehine, 2. derecede ise 1.500.000 TL tutarında B Bankası lehine ipotek bulunmaktadır. Taşınmaz maliki A Bankası'na olan borcunu ödeyerek 1. derecedeki ipoteği terkin ettirmiştir. Taraflar arasında tapuya şerh edilmiş bir anlaşma bulunmadığına göre, TMK'daki sabit dereceler sistemi uyarınca hukuki sonuç nedir?",
    opts: [
      "B Bankası'nın ipoteği terkin anında kendiliğinden 1. dereceye yükselir.",
      "B Bankası, mahkemeye başvurarak 1. dereceye ilerleme hakkını tek taraflı tescil ettirebilir.",
      "1. derece boş kalır; malik buraya yeni ipotek kurabilir, B Bankası 2. derecede kalır.",
      "1. derecenin terkiniyle birlikte 2. derecedeki ipotek de 3 ay içinde yenilenmezse kendiliğinden düşer.",
      "B Bankası 1. dereceye geçer, ancak aradaki 500.000 TL'lik fark için malik lehine saklı pay oluşur."
    ],
    ans: 2,
    exp: "TMK m.871'de düzenlenen sabit dereceler ilkesi gereğince ön sıradaki rehin terkin edildiğinde sonraki rehin kendiliğinden boş dereceye ilerlemez. Malik boşalan 1. dereceye yeni bir rehin kurabilir. Sonraki alacaklının boş dereceye geçebilmesi için resmî şekilde yapılmış ve tapuya şerh edilmiş 'boş dereceye ilerleme sözleşmesi' şarttır.",
    wrongExps: [
      "Kendiliğinden ilerleme sistemi Türk hukukunda değil, sabit dereceler sistemi benimsenmiştir.",
      "Boş dereceye ilerleme hakkı tek taraflı dava ile değil, ancak malikle yapılan resmî sözleşme ve tapu şerhiyle kazanılır.",
      null,
      "Ön sıradaki ipoteğin terkini sonraki sıradaki ipoteğin geçerliliğini etkilemez.",
      "Şerh edilmiş bir ilerleme sözleşmesi olmadığından B Bankası 1. dereceye geçemez."
    ],
    tip: "Sabit dereceler sistemi (m.871): Ön derece boşalırsa arka derece kendiliğinden ilerlemez; şerhli resmî sözleşme şart!",
    lawRef: "4721 sayılı TMK m.871", splPage: null, pdfPage: null,
    sources: ["4721 sayılı Türk Medeni Kanunu", "SPL 1019 Mevzuat Analizi"],
    verifiedAt: "2026-12-10", verifyStatus: "verified", knowledge_id: "k_ch2_sabit_derece", groupId: "k_ch2_sabit_derece", pastPattern: true, origin: "batch_2"
  },
  {
    id: "b2_8", ch: 2, subtopic: "Sınırlı Ayni Haklar (İrtifak, Rehin, Yük)", diff: "zor", type: "karsilastirma",
    q: "Anapara ipoteği ile üst sınır (maksimal) ipoteği arasındaki farka ilişkin aşağıdaki ifadelerden hangisi doğrudur?",
    opts: [
      "Anapara ipoteğinde tüm yan alacaklar tapuda yazılı miktara dâhil iken, üst sınır ipoteğinde faiz ve giderler limite ek olarak karşılanır.",
      "Üst sınır ipoteğinde asıl alacak, faiz, gecikme faizi ve takip giderlerinin tamamı tapuda belirtilen azami tutar içinde kalmak kaydıyla güvence altındadır.",
      "Üst sınır ipoteği yalnızca yabancı para cinsinden alacaklar için, anapara ipoteği ise sadece Türk lirası alacaklar için kurulabilir.",
      "Anapara ipoteğinde borç ödenmezse mülkiyetin alacaklıya geçeceği kararlaştırılabilirken, üst sınır ipoteğinde bu yasaktır.",
      "Üst sınır ipoteği yalnızca sabit dereceler sistemine tabi iken, anapara ipoteğinde kıdeme öncelik ilkesi uygulanır."
    ],
    ans: 1,
    exp: "TMK m.851 ve m.875 uyarınca anapara ipoteğinde alacak belirli olup takip giderleri, gecikme faizi ve 3 yıllık sözleşme faizi ipotek miktarına ek olarak güvence altındadır. Üst sınır (maksimal) ipoteğinde ise asıl alacak ve tüm fer'iler tapuda yazılı üst limit içinde kalmak şartıyla teminat kapsamındadır.",
    wrongExps: [
      "İfade tam tersine çevrilmiştir; limite dâhil olan üst sınır ipoteği, limite ek güvence sağlayan anapara ipoteğidir.",
      null,
      "TMK m.851/2 şartları dahilinde her iki ipotek de yabancı para üzerinden kurulabilir.",
      "Lex commissoria yasağı (TMK m.873/2) tüm taşınmaz rehni türleri için kesin emredici hükümdür.",
      "Her iki ipotek türü de taşınmaz rehni olduğundan sabit dereceler sistemine tabidir."
    ],
    tip: "Anapara ipoteği = faiz/gider limite EK; Üst sınır ipoteği = her şey limit İÇİNDE!",
    lawRef: "4721 sayılı TMK m.851, 873, 875", splPage: null, pdfPage: null,
    sources: ["4721 sayılı Türk Medeni Kanunu", "SPL 1019 Mevzuat Analizi"],
    verifiedAt: "2026-12-10", verifyStatus: "verified", knowledge_id: "k_ch2_ipotek_turleri", groupId: "k_ch2_ipotek_turleri", pastPattern: true, origin: "batch_2"
  },
  {
    id: "b2_9", ch: 2, subtopic: "Sınırlı Ayni Haklar (İrtifak, Rehin, Yük)", diff: "zor", type: "sure",
    q: "4721 sayılı Türk Medeni Kanunu'na göre zanaatkâr ve yüklenicilerin yapı işlerinden doğan alacakları için sahip oldukları kanuni yapı alacaklısı ipoteğinin tescil süresi ve bu haktan feragat edilmesine ilişkin kural aşağıdakilerden hangisidir?",
    opts: [
      "Yüklenilen işin tamamlanmasından başlayarak 6 ay içinde tescil edilmelidir; sözleşmeyle önceden feragat edilebilir.",
      "Sözleşmenin imzalanmasından başlayarak 1 yıl içinde tescil edilmelidir; önceden feragat edilemez.",
      "Yapı kullanma izninin alınmasından başlayarak 3 ay içinde tescil edilmelidir; yazılı onayla önceden feragat edilebilir.",
      "Yüklenilen işin tamamlanmasından başlayarak 3 ay içinde tescil edilmelidir; bu haktan önceden feragat edilemez.",
      "İnşaatın başlangıcından başlayarak 2 yıl içinde tescil edilmelidir; noter senediyle önceden feragat edilebilir."
    ],
    ans: 3,
    exp: "TMK m.893/son uyarınca kanuni ipotek hakkından önceden feragat edilemez. TMK m.895/2 gereğince yapı alacaklısı ipoteğinin tescili, yüklenilen işin tamamlanmasından başlayarak 3 ay içinde yapılmalıdır.",
    wrongExps: [
      "Süre 6 ay değil 3 aydır ve kanuni ipotek hakkından önceden feragat geçersizdir.",
      "Süre sözleşme imzasından değil işin tamamlanmasından itibaren 3 aydır.",
      "Başlangıç anı yapı kullanma izni değil fiilen işin tamamlanmasıdır; ayrıca önceden feragat yasaktır.",
      null,
      "2 yıllık süre yapı ruhsatına başlama süresidir; yapı alacaklısı ipoteğinde süre 3 aydır ve feragat edilemez."
    ],
    tip: "Yapı alacaklısı ipoteği: İşin tamamlanmasından itibaren 3 AY içinde tescil + ÖNCEDEN FERAGAT EDİLEMEZ (TMK m.893, 895).",
    lawRef: "4721 sayılı TMK m.893, 895", splPage: null, pdfPage: null,
    sources: ["4721 sayılı Türk Medeni Kanunu", "SPL 1019 Mevzuat Analizi"],
    verifiedAt: "2026-12-10", verifyStatus: "verified", knowledge_id: "k_ch2_kanuni_ipotek", groupId: "k_ch2_kanuni_ipotek", pastPattern: true, origin: "batch_2"
  },
  {
    id: "b2_10", ch: 2, subtopic: "Sınırlı Ayni Haklar (İrtifak, Rehin, Yük)", diff: "orta", type: "istisna",
    q: "4721 sayılı Türk Medeni Kanunu m.893 uyarınca tescile tabi kanuni ipotek hakkı tanınan alacaklılar arasında aşağıdakilerden hangisi yer almaz?",
    opts: [
      "Satıştan doğan alacağı için taşınmazını satan kişi",
      "Elbirliği ortaklığına giren taşınmazlarda paylaşmadan doğan alacakları için birlikte mirasçılar",
      "Bir taşınmaz üzerinde yapılan yapı işlerinde malzeme vererek veya vermeyerek emek sarf eden zanaatkârlar",
      "Bir taşınmaz üzerinde yapılan yapı işlerini üstlenen yükleniciler",
      "Kiraya verdiği taşınmazın ödenmeyen kira bedellerini tahsil edemeyen kiraya veren"
    ],
    ans: 4,
    exp: "TMK m.893'te tescile tabi kanuni ipotek hakkı yalnızca üç gruba tanınmıştır: satıcı (satış bedeli), elbirliği ortakları (paylaşma alacağı) ve yapı alacaklıları (zanaatkâr ve yükleniciler). Kiraya verenin ödenmeyen kira bedeli için taşınmaz üzerinde kanuni ipotek hakkı yoktur (TBK m.336'daki hapis hakkı taşınırlar içindir).",
    wrongExps: [
      "Satıcının satış bedeli alacağı TMK m.893/1-b.1 kapsamında kanuni ipotek hakkı verir.",
      "Elbirliği ortaklarının paylaşmadan doğan alacakları TMK m.893/1-b.2 kapsamındadır.",
      "Zanaatkârların yapı işlerinden doğan alacakları TMK m.893/1-b.3 kapsamındadır.",
      "Yüklenicilerin yapı işlerinden doğan alacakları TMK m.893/1-b.3 kapsamındadır.",
      null
    ],
    tip: "TMK m.893 kanuni ipotek 3'lüsü: Satıcı + Elbirliği paylaşma ortağı + Zanaatkâr/Yüklenici. Kiraya veren YOK!",
    lawRef: "4721 sayılı TMK m.893", splPage: null, pdfPage: null,
    sources: ["4721 sayılı Türk Medeni Kanunu", "SPL 1019 Mevzuat Analizi"],
    verifiedAt: "2026-12-10", verifyStatus: "verified", knowledge_id: "k_ch2_kanuni_ipotek_kisiler", groupId: "k_ch2_kanuni_ipotek_kisiler", pastPattern: false, origin: "batch_2"
  },
  {
    id: "b2_11", ch: 2, subtopic: "Sınırlı Ayni Haklar (İrtifak, Rehin, Yük)", diff: "orta", type: "vaka",
    q: "Borçlu A, aldığı 5.000.000 TL kredinin teminatı olarak dairesi üzerinde alacaklı B lehine ipotek kurmuş; ipotek senedine 'Borç vadesinde ödenmezse taşınmazın mülkiyeti doğrudan alacaklı B'ye geçer' hükmünü ekletmiştir. TMK m.873 uyarınca bu hükmün geçerliliği nedir?",
    opts: [
      "Borç vadesinden önce konulduğu için kesin olarak geçersizdir (lex commissoria yasağı).",
      "Tapu müdürlüğünde resmî senetle düzenlendiği için geçerlidir.",
      "Alacaklı taşınmazın rayiç bedelinin üzerinde bir alacaklıysa geçerlidir.",
      "Borçlu tacir sıfatına sahipse geçerli, tüketici ise geçersizdir.",
      "İpotek sözleşmesinin tamamını geçersiz hâle getirir, ipotek de terkin edilir."
    ],
    ans: 0,
    exp: "TMK m.873/2 uyarınca borcun ödenmemesi hâlinde rehinli taşınmazın mülkiyetinin alacaklıya geçeceğine ilişkin sözleşme hükmü (lex commissoria) geçersizdir. Bu kısmi hükümsüzlük ipoteğin tamamını değil yalnızca mülkiyetin geçişine dair maddeyi geçersiz kılar.",
    wrongExps: [
      null,
      "Resmî şekle uyulması emredici hukuk kuralına aykırı lex commissoria hükmünü geçerli kılmaz.",
      "Alacağın rayiç bedelle ilişkisi bu kesin yasağı ortadan kaldırmaz.",
      "TMK m.873/2 tacir-tüketici ayrımı yapmaksızın herkes için emredicidir.",
      "Kısmi butlan gereği yalnızca mülkiyetin geçmesine dair şart geçersizdir; ipotek geçerliliğini korur."
    ],
    tip: "Lex Commissoria (TMK m.873/2): 'Borç ödenmezse mülkiyet alacaklıya geçer' şartı KESİN GEÇERSİZ (ipotek geçerli kalır).",
    lawRef: "4721 sayılı TMK m.873/2", splPage: null, pdfPage: null,
    sources: ["4721 sayılı Türk Medeni Kanunu", "SPL 1019 Mevzuat Analizi"],
    verifiedAt: "2026-12-10", verifyStatus: "verified", knowledge_id: "k_ch2_lex_commissoria", groupId: "k_ch2_lex_commissoria", pastPattern: true, origin: "batch_2"
  },
  {
    id: "b2_12", ch: 2, subtopic: "Zilyetlik ve Tapu Sicili", diff: "orta", type: "vaka",
    q: "Malik M, sahip olduğu daireyi kiracı K'ya kiralamış ve anahtarını teslim etmiştir. Bu hukuki ilişkide M ile K'nın zilyetlik türleri aşağıdakilerden hangisinde doğru eşleştirilmiştir?",
    opts: [
      "M: Fer'i ve dolaysız zilyet — K: Asli ve dolaylı zilyet",
      "M: Asli ve dolaylı zilyet — K: Fer'i ve dolaysız zilyet",
      "M: Asli ve dolaysız zilyet — K: Zilyet yardımcısı",
      "M: Dolaylı zilyet yardımcısı — K: Asli ve dolaysız zilyet",
      "M: Müşterek zilyet — K: Elbirliği zilyedi"
    ],
    ans: 1,
    exp: "TMK m.974-975 uyarınca bir şeyde malik sıfatıyla zilyet olan kimse (M) asli zilyet, taşınmazı fiilen elinde bulundurmayıp kiracı aracılığıyla hâkimiyetini sürdürdüğü için dolaylı zilyettir. Kiracı (K) ise sınırlı ayni veya kişisel bir hakka dayanarak fiili hâkimiyeti doğrudan elinde bulundurduğundan fer'i ve dolaysız zilyettir.",
    wrongExps: [
      "Sıfatlar ters verilmiştir; malik asli ve dolaylı, kiracı fer'i ve dolaysız zilyettir.",
      null,
      "Kiracı zilyet yardımcısı (örn. ev çalışanı) değil, bağımsız kira hakkına dayanan fer'i zilyettir.",
      "Malik zilyet yardımcısı değildir; kiracı da malik sıfatıyla hareket etmediğinden asli zilyet olamaz.",
      "Müşterek ve elbirliği zilyetlik aynı sıfatla birlikte zilyet olunan hâllerde (örn. paydaşlar, mirasçılar) söz konusudur."
    ],
    tip: "Kiralayan malik = Asli + Dolaylı zilyet; Kiracı = Fer'i + Dolaysız zilyet (TMK m.974-975).",
    lawRef: "4721 sayılı TMK m.974-975", splPage: null, pdfPage: null,
    sources: ["4721 sayılı Türk Medeni Kanunu", "SPL 1019 Mevzuat Analizi"],
    verifiedAt: "2026-12-10", verifyStatus: "verified", knowledge_id: "k_ch2_zilyetlik_turleri", groupId: "k_ch2_zilyetlik_turleri", pastPattern: true, origin: "batch_2"
  },
  {
    id: "b2_13", ch: 2, subtopic: "Zilyetlik ve Tapu Sicili", diff: "zor", type: "sure",
    q: "Taşınmaz zilyetliğine yapılan gasp veya saldırılarda; 4721 sayılı TMK m.984 kapsamındaki zilyetlik davası ile 3091 sayılı Kanun kapsamındaki idari başvuru süreleri aşağıdakilerden hangisinde doğru verilmiştir?",
    opts: [
      "TMK zilyetlik davası: öğrenmeden 30 gün / her hâlde 6 ay — 3091 sayılı Kanun: öğrenmeden 60 gün / her hâlde 1 yıl",
      "TMK zilyetlik davası: öğrenmeden 60 gün / her hâlde 2 yıl — 3091 sayılı Kanun: öğrenmeden 2 ay / her hâlde 1 yıl",
      "TMK zilyetlik davası: öğrenmeden 2 ay / her hâlde 1 yıl — 3091 sayılı Kanun: öğrenmeden 60 gün / her hâlde 1 yıl",
      "TMK zilyetlik davası: öğrenmeden 1 yıl / her hâlde 5 yıl — 3091 sayılı Kanun: öğrenmeden 60 gün / her hâlde 2 yıl",
      "TMK zilyetlik davası: öğrenmeden 3 ay / her hâlde 1 yıl — 3091 sayılı Kanun: öğrenmeden 30 gün / her hâlde 1 yıl"
    ],
    ans: 2,
    exp: "TMK m.984'e göre gasp ve saldırıdan doğan zilyetlik davaları fiil ve failin öğrenilmesinden başlayarak 2 ay ve her hâlde fiilin üzerinden 1 yıl geçmekle düşer. 3091 sayılı Taşınmaz Mal Zilyetliğine Yapılan Tecavüzlerin Önlenmesi Hakkında Kanun m.4'te ise idari başvuru süresi öğrenmeden itibaren 60 gün ve her hâlde 1 yıldır (kamu mallarında süre sınırı yoktur).",
    wrongExps: [
      "TMK m.984 süresi 30 gün / 6 ay değil, 2 ay / 1 yıldır.",
      "TMK m.984 üst sınırı 2 yıl değil 1 yıldır; ayrıca TMK '2 ay', 3091 '60 gün' ifadesini kullanır.",
      null,
      "1 yıl / 5 yıl süreleri zilyetlik davasına değil haksız fiil veya zamanaşımı hükümlerine yakındır.",
      "TMK'da 3 ay değil 2 ay, 3091'de 30 gün değil 60 gün öngörülmüştür."
    ],
    tip: "Zilyetlik koruma süreleri: TMK m.984 = 2 ay / 1 yıl; 3091 s.K. idari başvuru = 60 gün / 1 yıl!",
    lawRef: "4721 sayılı TMK m.984; 3091 sayılı Kanun m.4", splPage: null, pdfPage: null,
    sources: ["4721 sayılı Türk Medeni Kanunu", "3091 sayılı Kanun"],
    verifiedAt: "2026-12-10", verifyStatus: "verified", knowledge_id: "k_ch2_zilyetlik_dava", groupId: "k_ch2_zilyetlik_dava", pastPattern: true, origin: "batch_2"
  },
  {
    id: "b2_14", ch: 2, subtopic: "Zilyetlik ve Tapu Sicili", diff: "orta", type: "istisna",
    q: "4721 sayılı Türk Medeni Kanunu m.997 ve Tapu Sicili Tüzüğü uyarınca aşağıdakilerden hangisi tapu sicilinin ANA sicilleri arasında yer almaz?",
    opts: [
      "Tapu kütüğü",
      "Kat mülkiyeti kütüğü",
      "Yevmiye defteri",
      "Aziller sicili",
      "Resmî belgeler ve plan"
    ],
    ans: 3,
    exp: "TMK m.997 ve TST m.7 uyarınca tapu sicilinin ana sicilleri; tapu kütüğü, kat mülkiyeti kütüğü, yevmiye defteri, resmî belgeler ve plandır. Aziller sicili ise mal sahipleri sicili, düzeltmeler sicili ve kamu orta malları siciliyle birlikte yardımcı siciller arasında yer alır.",
    wrongExps: [
      "Tapu kütüğü, tapu sicilinin en temel ana sicilidir.",
      "Kat mülkiyeti kütüğü TMK m.997'de sayılan ana sicillerdendir.",
      "Yevmiye defteri, başvuruların tarih ve sıra numarasıyla kaydedildiği ana sicildir.",
      null,
      "Resmî belgeler (resmî senet, mahkeme kararı vb.) ve kadastro planı ana sicil unsurlarıdır."
    ],
    tip: "Ana siciller (5'li): Tapu kütüğü, Kat mülkiyeti kütüğü, Yevmiye defteri, Resmî belgeler, Plan. Aziller/Mal sahipleri/Düzeltmeler = Yardımcı!",
    lawRef: "4721 sayılı TMK m.997; TST m.7", splPage: null, pdfPage: null,
    sources: ["4721 sayılı Türk Medeni Kanunu", "Tapu Sicili Tüzüğü"],
    verifiedAt: "2026-12-10", verifyStatus: "verified", knowledge_id: "k_ch2_tapu_sicil_unsur", groupId: "k_ch2_tapu_sicil_unsur", pastPattern: true, origin: "batch_2"
  },
  {
    id: "b2_15", ch: 2, subtopic: "Zilyetlik ve Tapu Sicili", diff: "zor", type: "coklu",
    q: "4721 sayılı Türk Medeni Kanunu m.1009-1011 uyarınca tapu kütüğüne 'şerh' verilebilecek hususların üç ana kategorisi aşağıdakilerden hangisinde eksiksiz ve doğru verilmiştir?",
    opts: [
      "Ayni haklar — İrtifak hakları — Taşınmaz rehinleri",
      "Kişisel haklar — Eklentiler — Kamu hukuku kısıtlamaları",
      "Tasarruf yetkisi kısıtlamaları — Eklentiler — Geçici tesciller",
      "Kişisel haklar — İpotek dereceleri — Muhdesat kayıtları",
      "Kişisel haklar — Tasarruf yetkisi kısıtlamaları — Geçici tescil"
    ],
    ans: 4,
    exp: "TMK m.1009 (kişisel hakların şerhi), m.1010 (tasarruf yetkisinin kısıtlanmasının şerhi) ve m.1011 (geçici tescil şerhi) tapu kütüğüne şerh verilebilecek üç ana kategoriyi oluşturur. Eklentiler ve muhdesat şerhler değil beyanlar hanesine yazılır; ayni haklar ise tescil edilir.",
    wrongExps: [
      "Ayni haklar, irtifak hakları ve taşınmaz rehinleri şerh değil tescil konusudur.",
      "Eklentiler ve kamu hukuku kısıtlamaları şerh değil beyanlar sütununa kaydedilir (m.1012).",
      "Eklentiler beyanlar hanesine yazılır, şerh kategorisi değildir.",
      "İpotek dereceleri rehin sütununda tescil edilir; muhdesat ise beyanlar hanesinde gösterilir.",
      null
    ],
    tip: "Şerh 3'lüsü (m.1009-1011): Kişisel haklar + Tasarruf yetkisi kısıtlaması + Geçici tescil!",
    lawRef: "4721 sayılı TMK m.1009-1011", splPage: null, pdfPage: null,
    sources: ["4721 sayılı Türk Medeni Kanunu", "SPL 1019 Mevzuat Analizi"],
    verifiedAt: "2026-12-10", verifyStatus: "verified", knowledge_id: "k_ch2_serhler", groupId: "k_ch2_serhler", pastPattern: true, origin: "batch_2"
  },
  {
    id: "b2_16", ch: 2, subtopic: "Zilyetlik ve Tapu Sicili", diff: "orta", type: "mevzuat",
    q: "4721 sayılı Türk Medeni Kanunu m.1012 kapsamında tapu kütüğünün 'beyanlar' sütununa yapılan kayıtların hukuki niteliğine ilişkin aşağıdakilerden hangisi doğrudur?",
    opts: [
      "Yeni bir ayni hak kurmaz; taşınmaza ilişkin fiilî veya hukukî durumları bildirici olarak alenileştirir.",
      "Kişisel hakları ayni hakka dönüştürerek tüm üçüncü kişilere karşı ileri sürülebilir kılar.",
      "Yalnızca mahkeme kararıyla yazılabilir, malikin istemiyle eklenti kaydı yapılamaz.",
      "Taşınmazın devrini ve üzerinde ipotek kurulmasını her hâlde kesin olarak yasaklar.",
      "Tapu siciline güven ilkesi kapsamında iyiniyetli üçüncü kişiye mutlak mülkiyet kazandırır."
    ],
    ans: 0,
    exp: "TMK m.1012 uyarınca beyanlar (eklentiler, kamu hukuku kısıtlamaları, yönetim planı, riskli yapı, muhdesat vb.) kural olarak yeni bir ayni hak kurmaz; taşınmaza ilişkin fiilî veya hukukî durumları alenileştiren açıklayıcı/bildirici kayıtlardır.",
    wrongExps: [
      null,
      "Kişisel hakların güçlendirilmesi beyanların değil, TMK m.1009 kapsamındaki şerhlerin işlevidir.",
      "TMK m.1012/1 uyarınca bir taşınmazın eklentileri bizzat malikin istemi üzerine beyanlar sütununa yazılır.",
      "Beyanlar kural olarak tasarruf yasağı oluşturmaz; tasarruf yasağı m.1010 şerhleriyle (ihtiyati tedbir, iflas vb.) doğar.",
      "Beyanlar mülkiyet kazandıran bir tescil işlemi değildir."
    ],
    tip: "Beyanlar (m.1012) = Bildirici/açıklayıcı kayıt (eklenti, yönetim planı, muhdesat, riskli yapı); ayni hak kurmaz.",
    lawRef: "4721 sayılı TMK m.1012", splPage: null, pdfPage: null,
    sources: ["4721 sayılı Türk Medeni Kanunu", "SPL 1019 Mevzuat Analizi"],
    verifiedAt: "2026-12-10", verifyStatus: "verified", knowledge_id: "k_ch2_beyanlar", groupId: "k_ch2_beyanlar", pastPattern: false, origin: "batch_2"
  },
  {
    id: "b2_17", ch: 2, subtopic: "Zilyetlik ve Tapu Sicili", diff: "zor", type: "vaka",
    q: "A'ya ait özel mülkiyete elverişli taşınmaz, sahte bir vekâletname kullanılarak B adına yolsuz olarak tescil edilmiştir. Durumu bilmeyen ve gerekli özeni göstermesine rağmen sahteciliği anlayamayan iyiniyetli C, tapu kaydına güvenerek taşınmazı B'den satın alıp adına tescil ettirmiştir. TMK m.1023 uyarınca aşağıdakilerden hangisi doğrudur?",
    opts: [
      "Sahte vekâletnameyle yapılan ilk tescil yolsuz olduğundan C'nin kazanımı da kesin olarak geçersizdir.",
      "C, tapu siciline güven ilkesi gereğince tescil anında mülkiyeti derhâl kazanır; A'nın tazminat talebi Devlete ve B'ye yönelir.",
      "C mülkiyeti ancak 10 yıl boyunca davasız ve aralıksız zilyetliğini sürdürürse olağan zamanaşımıyla kazanabilir.",
      "A, 1 yıl içinde tapu iptali davası açarsa C'nin iyiniyetine bakılmaksızın mülkiyeti geri alır.",
      "C yalnızca ödediği satış bedelini A'dan isteyebilir, taşınmaz A adına tescil edilir."
    ],
    ans: 1,
    exp: "TMK m.1023 uyarınca tapu kütüğündeki tescile iyiniyetle dayanarak mülkiyet veya bir başka ayni hak kazanan üçüncü kişi (C) bu kazanımında derhâl korunur (süre gerekmez). İlk yolsuz tescilin tarafı olan B korunmaz; ancak B'den iyiniyetle devralan C mülkiyeti kazanır, eski malik A ise Devletin kusursuz sorumluluğu (m.1007) ve B'ye karşı tazminat yoluna başvurabilir.",
    wrongExps: [
      "İlk tescilin sahte vekâletnameye dayanması B'nin kazanımını engeller; ancak iyiniyetli 3. kişi C, TMK m.1023 gereği korunur.",
      null,
      "10 yıllık olağan zamanaşımı (m.712) yolsuz tescili doğrudan kendi adına yaptıran iyiniyetli kişi içindir; iyiniyetli 3. kişi (m.1023) derhâl kazanır.",
      "Özel mülkiyete elverişli taşınmazda iyiniyetli 3. kişiye karşı 1 yıllık iptal istisnası yoktur.",
      "Mülkiyet C'de kalır; zarar gören eski malik A tazminat talep eder."
    ],
    tip: "TMK m.1023: İyiniyetli 3. kişi tapuya güvenle DERHÂL kazanır (10 yıl beklemez); istisnası özel mülkiyete elverişsiz kamu malıdır!",
    lawRef: "4721 sayılı TMK m.1023, 1007", splPage: null, pdfPage: null,
    sources: ["4721 sayılı Türk Medeni Kanunu", "SPL 1019 Mevzuat Analizi"],
    verifiedAt: "2026-12-10", verifyStatus: "verified", knowledge_id: "k_ch2_tapu_guven", groupId: "k_ch2_tapu_guven", pastPattern: true, origin: "batch_2"
  },
  {
    id: "b2_18", ch: 2, subtopic: "Zilyetlik ve Tapu Sicili", diff: "zor", type: "oncul",
    q: "4721 sayılı Türk Medeni Kanunu m.1007'de düzenlenen tapu sicilinin tutulmasından Devletin sorumluluğu hakkında aşağıdakilerden hangileri doğrudur?\nI. Devletin sorumluluğu kusursuz (objektif) ve asli niteliktedir.\nII. Devlet, zararın doğmasında kusuru bulunan tapu görevlilerine ödediği tazminat için rücu eder.\nIII. Bu sorumluluktan doğan tazminat davaları idare mahkemelerinde görülür.",
    opts: [
      "Yalnız I",
      "I ve III",
      "I ve II",
      "II ve III",
      "I, II ve III"
    ],
    ans: 2,
    exp: "TMK m.1007 gereğince Devlet tapu sicilinin tutulmasından doğan bütün zararlardan kusursuz ve asli olarak sorumludur (I doğru) ve kusuru bulunan görevlilere rücu eder (II doğru). Ancak TMK m.1007'den doğan tazminat davaları idari yargıda değil, adli yargıda (Asliye Hukuk Mahkemesinde) görülür (III yanlış).",
    wrongExps: [
      "Devletin kusurlu görevlilere rücu hakkı (II) da TMK m.1007/2'de açıkça düzenlenmiştir.",
      "III. öncül yanlıştır; TMK m.1007 davalarında görevli yargı yolu adli yargıdır (Asliye Hukuk Mahkemesi).",
      null,
      "I. öncül doğru, III. öncül yanlıştır.",
      "III. öncül yanlıştır; idare mahkemesi değil adli yargı görevlidir."
    ],
    tip: "TMK m.1007: Devlet kusursuz + asli sorumlu, görevliye rücu eder, görevli mahkeme ADLİ YARGI (Asliye Hukuk)!",
    lawRef: "4721 sayılı TMK m.1007", splPage: null, pdfPage: null,
    sources: ["4721 sayılı Türk Medeni Kanunu", "Yargıtay HGK İçtihatları"],
    verifiedAt: "2026-12-10", verifyStatus: "verified", knowledge_id: "k_ch2_devlet_sorumluluk", groupId: "k_ch2_devlet_sorumluluk", pastPattern: true, origin: "batch_2"
  },

  // ==================== BÖLÜM 3: 3194 SAYILI İMAR KANUNU, PAİY, MPYY ====================
  {
    id: "b2_19", ch: 3, subtopic: "Mekânsal Planlama Kademeleri", diff: "kolay", type: "mevzuat",
    q: "Mekânsal Planlar Yapım Yönetmeliği (MPYY) uyarınca mekânsal planlama kademelenmesinin üst ölçekten alt ölçeğe doğru sıralaması aşağıdakilerden hangisidir?",
    opts: [
      "Çevre Düzeni Planı — Mekânsal Strateji Planı — Nazım İmar Planı — Uygulama İmar Planı",
      "Mekânsal Strateji Planı — Nazım İmar Planı — Çevre Düzeni Planı — Uygulama İmar Planı",
      "Bölge Planı — Çevre Düzeni Planı — Uygulama İmar Planı — Nazım İmar Planı",
      "Mekânsal Strateji Planı — Çevre Düzeni Planı — Nazım İmar Planı — Uygulama İmar Planı",
      "Nazım İmar Planı — Çevre Düzeni Planı — Uygulama İmar Planı — Parselasyon Planı"
    ],
    ans: 3,
    exp: "MPYY m.6 uyarınca mekânsal planlar kapsadıkları alan ve amaçları açısından üstten alta doğru; Mekânsal Strateji Planı → Çevre Düzeni Planı → Nazım İmar Planı → Uygulama İmar Planı olarak kademelenir. Alt kademedeki planların üst kademedeki planlara uygun olması zorunludur.",
    wrongExps: [
      "Mekânsal Strateji Planı en üst kademedir; Çevre Düzeni Planının altında değildir.",
      "Çevre Düzeni Planı, Nazım İmar Planının üstündedir.",
      "Uygulama İmar Planı en alt kademedir; Nazım İmar Planının üstünde yer almaz.",
      null,
      "Nazım İmar Planı, Çevre Düzeni Planının altındadır; Parselasyon Planı ise imar planı değil uygulama aracıdır."
    ],
    tip: "Plan hiyerarşisi: Mekânsal Strateji → Çevre Düzeni → Nazım İmar → Uygulama İmar (M-Ç-N-U).",
    lawRef: "3194 sayılı İmar Kanunu m.6; MPYY m.6", splPage: null, pdfPage: null,
    sources: ["3194 sayılı İmar Kanunu", "Mekânsal Planlar Yapım Yönetmeliği"],
    verifiedAt: "2026-12-10", verifyStatus: "verified", knowledge_id: "k_ch3_plan_kademeleri", groupId: "k_ch3_plan_kademeleri", pastPattern: true, origin: "batch_2"
  },
  {
    id: "b2_20", ch: 3, subtopic: "Mekânsal Planlama Kademeleri", diff: "orta", type: "karsilastirma",
    q: "3194 sayılı İmar Kanunu ve Mekânsal Planlar Yapım Yönetmeliği uyarınca nazım imar planı ile uygulama imar planının standart ölçekleri aşağıdakilerden hangisinde doğru verilmiştir?",
    opts: [
      "Nazım İmar Planı: 1/50.000 veya 1/100.000 — Uygulama İmar Planı: 1/5.000",
      "Nazım İmar Planı: 1/5.000 (büyükşehirlerde 1/5.000-1/25.000) — Uygulama İmar Planı: 1/500",
      "Nazım İmar Planı: 1/25.000 veya 1/50.000 — Uygulama İmar Planı: 1/1.000 veya 1/5.000",
      "Nazım İmar Planı: 1/100.000 — Uygulama İmar Planı: 1/1.000",
      "Nazım İmar Planı: 1/5.000 (büyükşehirlerde 1/5.000-1/25.000) — Uygulama İmar Planı: 1/1.000"
    ],
    ans: 4,
    exp: "MPYY m.4 ve 5216 sayılı Kanun m.7/b uyarınca Nazım İmar Planı 1/5.000 ölçekte (büyükşehir belediyesi sınırları içinde 1/5.000 ile 1/25.000 arasındaki ölçeklerde), Uygulama İmar Planı ise 1/1.000 ölçekte hazırlanır.",
    wrongExps: [
      "1/50.000 ve 1/100.000 Çevre Düzeni Planının ölçekleridir.",
      "Uygulama İmar Planının standart ölçeği 1/500 değil 1/1.000'dir.",
      "1/50.000 Çevre Düzeni Planı ölçeğidir; 1/5.000 ise Uygulama değil Nazım İmar Planı ölçeğidir.",
      "1/100.000 Çevre Düzeni Planı ölçeğidir.",
      null
    ],
    tip: "Ölçekler: Çevre Düzeni 1/50.000-100.000 | Nazım 1/5.000 (Büyükşehir 1/5.000-25.000) | Uygulama 1/1.000.",
    lawRef: "MPYY m.4; 5216 sayılı Kanun m.7/b", splPage: null, pdfPage: null,
    sources: ["Mekânsal Planlar Yapım Yönetmeliği", "5216 sayılı Kanun"],
    verifiedAt: "2026-12-10", verifyStatus: "verified", knowledge_id: "k_ch3_plan_olcekleri", groupId: "k_ch3_plan_olcekleri", pastPattern: true, origin: "batch_2"
  },
  {
    id: "b2_21", ch: 3, subtopic: "Mekânsal Planlama Kademeleri", diff: "orta", type: "mevzuat",
    q: "3194 sayılı İmar Kanunu m.8/a'da tanımlanan 'Bölge Planları'nın temel amacı ve niteliği aşağıdakilerden hangisidir?",
    opts: [
      "Sosyo-ekonomik gelişme eğilimlerini, sektörel hedefleri ve altyapı dağılımını belirler.",
      "Yapı adalarını, bunların yoğunluk ve düzenini, yolları ve uygulamaya esas olacak diğer bilgileri ayrıntılarıyla gösterir.",
      "Her ilçe belediyesi tarafından zorunlu olarak 1/1.000 ölçekte hazırlanır ve belediye meclisince onaylanır.",
      "Yalnızca nüfusu 10.000'i aşan belediyelerde encümen kararıyla yürürlüğe konulur.",
      "Parselasyon işlemlerinin tapuya tescili için doğrudan dayanak teşkil eden kadastral haritalardır."
    ],
    ans: 0,
    exp: "3194 sayılı Kanun m.8/a uyarınca Bölge Planları; sosyo-ekonomik gelişme eğilimlerini, yerleşmelerin gelişme potansiyelini, sektörel hedefleri, faaliyetlerin ve altyapıların dağılımını belirlemek üzere hazırlanan üst ölçekli sosyo-ekonomik politika belgeleridir (MPYY'deki mekânsal plan kademelenmesinde yer almaz).",
    wrongExps: [
      null,
      "Yapı adaları, yoğunluk ve düzeni ayrıntılarıyla gösteren plan Uygulama İmar Planıdır.",
      "1/1.000 ölçekte ilçe belediyesince hazırlanan plan Uygulama İmar Planıdır.",
      "Nüfusu 10.000'i aşan yerlerde zorunlu olan plan imar planıdır, bölge planı değildir.",
      "Parselasyonun doğrudan dayanağı 1/1.000 Uygulama İmar Planıdır."
    ],
    tip: "Bölge Planı = sosyo-ekonomik gelişme eğilimleri & sektörel hedefler (kalkınma/strateji boyutlu, 3194 m.8/a).",
    lawRef: "3194 sayılı İmar Kanunu m.8/a", splPage: null, pdfPage: null,
    sources: ["3194 sayılı İmar Kanunu", "SPL 1019 Mevzuat Analizi"],
    verifiedAt: "2026-12-10", verifyStatus: "verified", knowledge_id: "k_ch3_bolge_plani", groupId: "k_ch3_bolge_plani", pastPattern: false, origin: "batch_2"
  },
  {
    id: "b2_22", ch: 3, subtopic: "Mekânsal Planlama Kademeleri", diff: "orta", type: "sure",
    q: "3194 sayılı İmar Kanunu m.8/b uyarınca belediye meclisince onaylanan imar planlarının askı ilan süresi ve askı süresi içinde yapılan itirazların belediye meclisince karara bağlanma süresi sırasıyla nedir?",
    opts: [
      "15 gün askı — 30 gün itiraz inceleme",
      "1 ay (30 gün) askı — 15 gün itiraz inceleme",
      "30 gün askı — 30 gün itiraz inceleme",
      "1 ay askı — 60 gün itiraz inceleme",
      "2 ay askı — 15 gün itiraz inceleme"
    ],
    ans: 1,
    exp: "3194 sayılı İmar Kanunu m.8/b gereğince belediye meclisince onaylanan imar planları ilan yerlerinde ve idarenin internet sayfasında 1 ay (30 gün) süreyle eş zamanlı ilan edilir. Bu süre içinde yapılan itirazlar belediye meclisince 15 gün içinde incelenerek kesin karara bağlanır.",
    wrongExps: [
      "Süreler ters verilmiştir; askı 1 ay, itiraz inceleme 15 gündür.",
      null,
      "İtirazın belediye meclisince karara bağlanma süresi 30 gün değil 15 gündür.",
      "60 gün idari yargıda dava açma süresidir, belediye meclisinin itiraz inceleme süresi değildir.",
      "Askı süresi 2 ay değil 1 aydır."
    ],
    tip: "İmar planı onayı (m.8/b): Belediye Meclisi onaylar → 1 ay askı (ilan yeri + internet) → 15 gün itiraz değerlendirme!",
    lawRef: "3194 sayılı İmar Kanunu m.8/b", splPage: null, pdfPage: null,
    sources: ["3194 sayılı İmar Kanunu", "SPL 1019 Mevzuat Analizi"],
    verifiedAt: "2026-12-10", verifyStatus: "verified", knowledge_id: "k_ch3_plan_aski_itiraz", groupId: "k_ch3_plan_aski_itiraz", pastPattern: true, origin: "batch_2"
  },
  {
    id: "b2_23", ch: 3, subtopic: "Mekânsal Planlama Kademeleri", diff: "orta", type: "sure",
    q: "3194 sayılı İmar Kanunu m.10 uyarınca belediyeler, imar planlarının yürürlüğe girmesinden itibaren en geç ne kadar süre içinde 5 yıllık imar programlarını hazırlamak zorundadırlar?",
    opts: [
      "1 ay",
      "6 ay",
      "3 ay",
      "1 yıl",
      "15 gün"
    ],
    ans: 2,
    exp: "3194 sayılı İmar Kanunu m.10 gereğince belediyeler, imar planlarının yürürlüğe girmesinden en geç 3 ay içinde bu planı tatbik etmek üzere 5 yıllık imar programlarını hazırlarlar.",
    wrongExps: [
      "1 ay, imar planı ve parselasyon planının askı ilan süresidir.",
      "6 ay değil, 3 ay içinde 5 yıllık imar programı hazırlanmalıdır.",
      null,
      "1 yıl, alt ölçekli planların üst plana uyumlu hâle getirilme süresidir.",
      "15 gün, plan itirazlarının belediye meclisince karara bağlanma süresidir."
    ],
    tip: "5 yıllık imar programı: İmar planının yürürlüğe girmesinden en geç 3 AY içinde hazırlanır (m.10).",
    lawRef: "3194 sayılı İmar Kanunu m.10", splPage: null, pdfPage: null,
    sources: ["3194 sayılı İmar Kanunu", "SPL 1019 Mevzuat Analizi"],
    verifiedAt: "2026-12-10", verifyStatus: "verified", knowledge_id: "k_ch3_imar_programi", groupId: "k_ch3_imar_programi", pastPattern: true, origin: "batch_2"
  },
  {
    id: "b2_24", ch: 3, subtopic: "Mekânsal Planlama Kademeleri", diff: "zor", type: "merci",
    q: "3194 sayılı İmar Kanunu m.9 uyarınca Çevre, Şehircilik ve İklim Değişikliği Bakanlığı'nın re'sen imar planı yapma, yaptırma, değiştirme ve onaylama yetkisi bulunan hâller arasında aşağıdakilerden hangisi yer almaz?",
    opts: [
      "Birden fazla belediyeyi ilgilendiren metropoliten imar planları",
      "Genel hayata müessir afetlere maruz bölgelerde yapılacak imar planları",
      "Toplu konut uygulaması veya Gecekondu Kanunu'nun uygulanması gereken alanlara ilişkin planlar",
      "Tek bir özel parsel sahibinin ticari amaçlı emsal artış değişikliği talebi",
      "Kamu yapıları ve enerji tesisleriyle ilgili alt ve üst yapıya dair imar planları"
    ],
    ans: 3,
    exp: "3194 sayılı Kanun m.9 uyarınca Bakanlık; kamu yapıları ve enerji tesisleri, birden fazla belediyeyi ilgilendiren metropoliten planlar, afet bölgeleri, toplu konut ve gecekondu önleme alanları, demiryolu/karayolu/havaalanı gibi kamu yararı gerektiren hâllerde re'sen plan yetkisine sahiptir. Tek bir özel parsel sahibinin ticari emsal artış talebi Bakanlığın m.9 re'sen yetki kapsamında değildir.",
    wrongExps: [
      "Birden fazla belediyeyi ilgilendiren metropoliten planlar m.9 kapsamında Bakanlık yetkisindedir.",
      "Genel hayata müessir afet bölgeleri m.9'da açıkça Bakanlığın re'sen yetki alanı sayılmıştır.",
      "Toplu konut ve gecekondu uygulaması gerektiren alanlar m.9 kapsamındadır.",
      null,
      "Kamu yapıları ve enerji tesislerine dair planlar m.9'un temel yetki sebeplerindendir."
    ],
    tip: "Bakanlığın m.9 re'sen plan yetkisi: Kamu yapıları, enerji, metropoliten, afet, toplu konut, gecekondu, ulaşım tesisleri.",
    lawRef: "3194 sayılı İmar Kanunu m.9", splPage: null, pdfPage: null,
    sources: ["3194 sayılı İmar Kanunu", "SPL 1019 Mevzuat Analizi"],
    verifiedAt: "2026-12-10", verifyStatus: "verified", knowledge_id: "k_ch3_bakanlik_resen", groupId: "k_ch3_bakanlik_resen", pastPattern: true, origin: "batch_2"
  },
  {
    id: "b2_25", ch: 3, subtopic: "Mekânsal Planlama Kademeleri", diff: "orta", type: "mevzuat",
    q: "3194 sayılı İmar Kanunu m.7/b uyarınca son nüfus sayımına göre nüfusu kaçı aşan yerleşmelerin imar planlarını yaptırmaları mecburidir?",
    opts: [
      "2.000",
      "5.000",
      "20.000",
      "50.000",
      "10.000"
    ],
    ans: 4,
    exp: "3194 sayılı İmar Kanunu m.7/b gereğince son nüfus sayımına göre nüfusu 10.000'i aşan yerleşmelerin imar planlarının yaptırılmaları mecburidir. Nüfusu 10.000'i aşmayan yerleşmelerde imar planı yapılmasının gerekip gerekmediğine belediye meclisi karar verir.",
    wrongExps: [
      "2.000, belediyenin köye dönüştürülmesi için 5393 s.K.'da öngörülen nüfus eşiğidir.",
      "5.000, yeni belediye kurulabilmesi için 5393 s.K.'da aranan asgari nüfus şartıdır.",
      "20.000, İmar Kanunu m.7'de yer alan bir eşik değildir.",
      "50.000, stratejik plan hazırlama zorunluluğu (5393 m.41) eşiğidir.",
      null
    ],
    tip: "Nüfus eşikleri: 500 mahalle | 2.000 köy dönüşümü | 5.000 belediye | 10.000 imar planı zorunlu | 750.000 büyükşehir!",
    lawRef: "3194 sayılı İmar Kanunu m.7/b", splPage: null, pdfPage: null,
    sources: ["3194 sayılı İmar Kanunu", "SPL 1019 Mevzuat Analizi"],
    verifiedAt: "2026-12-10", verifyStatus: "verified", knowledge_id: "k_ch3_nufus_plan", groupId: "k_ch3_nufus_plan", pastPattern: true, origin: "batch_2"
  },
  {
    id: "b2_26", ch: 3, subtopic: "Mekânsal Planlama Kademeleri", diff: "zor", type: "oran",
    q: "3194 sayılı İmar Kanunu'nun güncel Ek 8. maddesi uyarınca uygulama imar planı değişikliği sonucu taşınmazda oluşan değer artışının yüzde kaçı 'değer artış payı' olarak alınır?",
    opts: [
      "%90",
      "%100",
      "%50",
      "%45",
      "%75"
    ],
    ans: 0,
    exp: "3194 sayılı İmar Kanunu Ek m.8 (7534 sayılı Kanun ile değişik güncel metin) uyarınca uygulama imar planı değişikliği sonucu taşınmazda oluşan değer artışının %90'ı değer artış payı olarak alınır (eski %100 oranı %90'a indirilmiştir).",
    wrongExps: [
      null,
      "%100 eski düzenlemedeki orandı; güncel mevzuatta (MKT 30.06.2026) %90 olarak uygulanmaktadır.",
      "%50, 2942 sayılı Kanun'da kısmen kamulaştırmadaki değer artışı indirim üst sınırıdır.",
      "%45, m.18 kapsamındaki düzenleme ortaklık payı (DOP) üst sınırıdır.",
      "%75, KVK m.5/1-e iştirak hissesi satış istisnası oranıdır."
    ],
    tip: "GÜNCEL DEĞİŞİKLİK! Değer Artış Payı (Ek m.8): Eski %100 kalktı → yeni oran %90! Peşin ödemede %10 indirim.",
    lawRef: "3194 sayılı İmar Kanunu Ek m.8 (7534 s.K. ile değişik)", splPage: null, pdfPage: null,
    sources: ["3194 sayılı İmar Kanunu", "7534 sayılı Kanun"],
    verifiedAt: "2026-12-10", verifyStatus: "verified", knowledge_id: "k_ch3_deger_artis_payi_oran", groupId: "k_ch3_deger_artis_payi_oran", pastPattern: true, origin: "batch_2"
  },
  {
    id: "b2_27", ch: 3, subtopic: "Mekânsal Planlama Kademeleri", diff: "zor", type: "hesaplama",
    q: "Bir taşınmazın uygulama imar planı değişikliği öncesindeki piyasa değeri 10.000.000 TL, plan değişikliği sonrasındaki değeri ise iki SPK lisanslı değerleme kuruluşu raporlarının ortalamasına göre 18.000.000 TL olarak tespit edilmiştir. Malik değer artış payını tebliğden itibaren 1 ay içinde peşin ödemeyi tercih ederse ödeyeceği net tutar kaç TL'dir?",
    opts: [
      "8.000.000 TL",
      "6.480.000 TL",
      "7.200.000 TL",
      "7.600.000 TL",
      "5.760.000 TL"
    ],
    ans: 1,
    exp: "Değer artışı = 18.000.000 - 10.000.000 = 8.000.000 TL'dir. Ek m.8 uyarınca değer artış payı farkın %90'ıdır: 8.000.000 × %90 = 7.200.000 TL. Peşin ödemede %10 indirim uygulandığından ödenecek net tutar: 7.200.000 × %90 = 6.480.000 TL olur.",
    wrongExps: [
      "8.000.000 TL toplam değer farkıdır; hem %90 oranı hem de %10 peşin ödeme indirimi dikkate alınmamıştır.",
      null,
      "7.200.000 TL indirim öncesi değer artış payıdır; 1 ay içinde peşin ödemede %10 indirim düşülmelidir.",
      "7.600.000 TL hatalı oran hesabından kaynaklanır.",
      "5.760.000 TL, %20 indirim varsayımıyla elde edilen yanlış sonuçtur."
    ],
    tip: "Değer Artış Payı hesabı: (Yeni - Eski) × %90 = Pay; peşin ödenirse Pay × %90 (yani %10 indirim).",
    lawRef: "3194 sayılı İmar Kanunu Ek m.8", splPage: null, pdfPage: null,
    sources: ["3194 sayılı İmar Kanunu", "7534 sayılı Kanun"],
    verifiedAt: "2026-12-10", verifyStatus: "verified", knowledge_id: "k_ch3_deger_artis_hesap", groupId: "k_ch3_deger_artis_hesap", pastPattern: false, origin: "batch_2"
  },
  {
    id: "b2_28", ch: 3, subtopic: "Mekânsal Planlama Kademeleri", diff: "zor", type: "oncul",
    q: "3194 sayılı İmar Kanunu Ek m.8 kapsamında değer artış payının tespiti ve tahsiline ilişkin aşağıdakilerden hangileri doğrudur?\nI. Değer tespiti, en az 2 SPK lisanslı gayrimenkul değerleme kuruluşunca yapılan değerlemelerin ortalamasından az olmamak üzere belirlenir.\nII. Değer artış payı ödenmeden taşınmazın satışı yapılamaz ve yapı ruhsatı düzenlenemez.\nIII. Taksitli ödeme seçilirse 1., 6., 12. ve 18. aylarda 4 eşit taksit hâlinde TÜFE oranında artırılarak ödenir.",
    opts: [
      "Yalnız I",
      "I ve II",
      "I, II ve III",
      "II ve III",
      "Yalnız III"
    ],
    ans: 2,
    exp: "3194 Ek m.8 güncel hükümleri uyarınca değer tespiti en az 2 SPK lisanslı GDK raporunun ortalamasından az olmamak üzere yapılır (I doğru), pay ödenmeden satış ve yapı ruhsatı işlemleri gerçekleştirilemez (II doğru) ve taksitli ödemede 1., 6., 12. ve 18. aylarda 4 taksit (TÜFE artışlı) uygulanır (III doğru).",
    wrongExps: [
      "II ve III. öncüller de Ek m.8'de açıkça düzenlenmiştir.",
      "III. öncüldeki 4 taksit (1., 6., 12., 18. aylar, TÜFE) kuralı da doğrudur.",
      null,
      "I. öncüldeki en az 2 SPK lisanslı GDK ortalaması kuralı da doğrudur.",
      "I ve II. öncüller de Kanun gereği doğrudur."
    ],
    tip: "Değer Artış Payı: %90 oran + min 2 SPK GDK ortalaması + peşin %10 indirim veya 4 taksit (1-6-12-18. ay TÜFE) + ödenmeden satış/ruhsat YOK.",
    lawRef: "3194 sayılı İmar Kanunu Ek m.8", splPage: null, pdfPage: null,
    sources: ["3194 sayılı İmar Kanunu", "7534 sayılı Kanun"],
    verifiedAt: "2026-12-10", verifyStatus: "verified", knowledge_id: "k_ch3_deger_artis_usul", groupId: "k_ch3_deger_artis_usul", pastPattern: false, origin: "batch_2"
  },
  {
    id: "b2_29", ch: 3, subtopic: "Mekânsal Planlama Kademeleri", diff: "orta", type: "merci",
    q: "3194 sayılı İmar Kanunu m.45 uyarınca belediye sınırları dışında olup imar mevzuatı bakımından belediyenin kontrol ve mesuliyeti altına verilmek istenen 'mücavir alan' sınırlarını kesin olarak onaylamaya yetkili merci aşağıdakilerden hangisidir?",
    opts: [
      "Belediye Meclisi",
      "İl Genel Meclisi",
      "Valilik",
      "Çevre, Şehircilik ve İklim Değişikliği Bakanlığı",
      "İçişleri Bakanlığı"
    ],
    ans: 3,
    exp: "3194 sayılı İmar Kanunu m.45 uyarınca mücavir alan sınırları belediye meclisi ve il idare kurulu kararına dayanarak vilayetlerce Çevre, Şehircilik ve İklim Değişikliği Bakanlığına gönderilir; Bakanlık bunları inceleyerek aynen veya değiştirerek tasdik etmeye veya değiştirmek üzere iadeye yetkilidir.",
    wrongExps: [
      "Belediye meclisi yalnızca teklif kararı alır, kesin onay yetkisine sahip değildir.",
      "İl genel meclisi değil il idare kurulu görüş/karar sürecinde yer alır; kesin onay Bakanlığa aittir.",
      "Valilik kararı Bakanlığa gönderir, tek başına kesin tasdik yetkisi yoktur.",
      null,
      "İmar mevzuatı kapsamındaki mücavir alan tasdik merci İçişleri Bakanlığı değil ÇŞİDB'dir."
    ],
    tip: "Mücavir alan (m.45): Belediye Meclisi + İl İdare Kurulu kararı → Valilik gönderir → ÇŞİDB onaylar!",
    lawRef: "3194 sayılı İmar Kanunu m.45", splPage: null, pdfPage: null,
    sources: ["3194 sayılı İmar Kanunu", "SPL 1019 Mevzuat Analizi"],
    verifiedAt: "2026-12-10", verifyStatus: "verified", knowledge_id: "k_ch3_mucavir_alan", groupId: "k_ch3_mucavir_alan", pastPattern: true, origin: "batch_2"
  },
  {
    id: "b2_30", ch: 3, subtopic: "Mekânsal Planlama Kademeleri", diff: "zor", type: "sure",
    q: "3194 sayılı İmar Kanunu m.8/b'nin güncel hükmüne göre, kesinleşen imar planları veya parselasyon planlarına karşı açılacak iptal davaları, planın kesinleştiği tarihten itibaren her hâlde en geç kaç yıl içinde açılabilir?",
    opts: [
      "1 yıl",
      "2 yıl",
      "3 yıl",
      "10 yıl",
      "5 yıl"
    ],
    ans: 4,
    exp: "3194 sayılı İmar Kanunu m.8/b'nin güncel düzenlemesine göre kesinleşen imar planlarına veya parselasyon planlarına karşı kesinleşme tarihinden itibaren her hâlde 5 yıl içinde dava açılabilir.",
    wrongExps: [
      "1 yıl, alt ölçekli planların üst plana uyumlu hâle getirilmesi için tanınan idari süredir.",
      "2 yıl, yapı ruhsatı sonrası inşaata başlama süresidir.",
      "3 yıl, imar planı dava üst sınırı değildir.",
      "10 yıl, kadastro sonrası hak düşürücü süredir (3402 s.K. m.12).",
      null
    ],
    tip: "Kesinleşen imar planlarına karşı dava açma üst sınırı: Her hâlde 5 YIL (3194 m.8/b güncel).",
    lawRef: "3194 sayılı İmar Kanunu m.8/b", splPage: null, pdfPage: null,
    sources: ["3194 sayılı İmar Kanunu", "SPL 1019 Mevzuat Analizi"],
    verifiedAt: "2026-12-10", verifyStatus: "verified", knowledge_id: "k_ch3_plan_dava_suresi", groupId: "k_ch3_plan_dava_suresi", pastPattern: false, origin: "batch_2"
  },
  {
    id: "b2_31", ch: 3, subtopic: "Mekânsal Planlama Kademeleri", diff: "orta", type: "mevzuat",
    q: "İmar uygulamasında mevzuat ve plan hükümleri arasında çelişki bulunması hâlinde uygulanacak hüküm önceliği sırası aşağıdakilerden hangisidir?",
    opts: [
      "İmar ve Özel Kanunlar > İmar Planı > Plan Notları > Yönetmelikler",
      "Yönetmelikler > Plan Notları > İmar Planı > İmar Kanunu",
      "Plan Notları > İmar Planı > Yönetmelikler > Özel Kanunlar",
      "İmar Planı > İmar Kanunu > Yönetmelikler > Plan Notları",
      "Özel Kanunlar > Yönetmelikler > İmar Planı > Plan Notları"
    ],
    ans: 0,
    exp: "İmar hukukunda normlar hiyerarşisi ve uygulama önceliği; (1) İmar Kanunu ve Özel Kanunlar, (2) İmar Planı, (3) Plan Notları ve (4) Yönetmelikler (PAİY vb.) şeklindedir. Yönetmelik hükümleri imar planı ve plan notlarında hüküm bulunmayan hâllerde uygulanır.",
    wrongExps: [
      null,
      "Yönetmelikler kanun ve imar planının üstünde yer alamaz.",
      "Özel kanunlar en alt sırada değil en üst sıradadır.",
      "İmar planı, kanunun üstünde değildir.",
      "Yönetmelikler, imar planı ve plan notlarından sonra uygulanır."
    ],
    tip: "Uygulama sırası: Kanun > İmar Planı > Plan Notları > Yönetmelik (PAİY).",
    lawRef: "3194 sayılı İmar Kanunu; PAİY m.1-2", splPage: null, pdfPage: null,
    sources: ["3194 sayılı İmar Kanunu", "Planlı Alanlar İmar Yönetmeliği"],
    verifiedAt: "2026-12-10", verifyStatus: "verified", knowledge_id: "k_ch3_hukum_sirasi", groupId: "k_ch3_hukum_sirasi", pastPattern: true, origin: "batch_2"
  },
  {
    id: "b2_32", ch: 3, subtopic: "Parselasyon ve Arazi Düzenlemesi", diff: "orta", type: "merci",
    q: "3194 sayılı İmar Kanunu m.16 uyarınca belediye ve mücavir alan hudutları içindeki gayrimenkullerin re'sen veya müracaat üzerine tevhit (birleştirme) ve ifrazı (ayırma) hangi organın onayı ile yapılır?",
    opts: [
      "Belediye Meclisi",
      "Belediye Encümeni",
      "Tapu Müdürlüğü",
      "İl İdare Kurulu",
      "Kadastro Müdürlüğü"
    ],
    ans: 1,
    exp: "3194 sayılı İmar Kanunu m.16 gereğince belediye ve mücavir alan sınırları içindeki ifraz ve tevhit işlemleri Belediye Encümeni, bu sınırlar dışındakiler ise İl İdare Kurulu tarafından onaylanır.",
    wrongExps: [
      "Belediye meclisi imar planını onaylar; ifraz, tevhit ve parselasyon onayı encümene aittir.",
      null,
      "Tapu müdürlüğü onay merci değil, encümen kararı üzerine tescil/terkin işlemini yapan makamdır.",
      "İl İdare Kurulu, belediye ve mücavir alan sınırları dışındaki yerlerde yetkilidir.",
      "Kadastro müdürlüğü teknik kontrolü yapar, idari onay kararı encümene aittir."
    ],
    tip: "İmar planı onayı = MECLİS; İfraz / Tevhit / Parselasyon (m.16, 19) onayı = ENCÜMEN (dışında İl İdare Kurulu)!",
    lawRef: "3194 sayılı İmar Kanunu m.16", splPage: null, pdfPage: null,
    sources: ["3194 sayılı İmar Kanunu", "SPL 1019 Mevzuat Analizi"],
    verifiedAt: "2026-12-10", verifyStatus: "verified", knowledge_id: "k_ch3_ifraz_tevhit_merci", groupId: "k_ch3_ifraz_tevhit_merci", pastPattern: true, origin: "batch_2"
  },
  {
    id: "b2_33", ch: 3, subtopic: "Parselasyon ve Arazi Düzenlemesi", diff: "orta", type: "sure",
    q: "3194 sayılı İmar Kanunu m.16 uyarınca ifraz ve tevhit başvurularının belediye/valilikçe karara bağlanma süresi, kararın tapuya bildirilme süresi ve tapu dairesince tescil/terkin süresi sırasıyla nedir?",
    opts: [
      "15 gün — 30 gün — 15 gün",
      "30 gün — 30 gün — 15 gün",
      "30 gün — 15 gün — 1 ay",
      "1 ay — 10 gün — 15 gün",
      "60 gün — 15 gün — 1 ay"
    ],
    ans: 2,
    exp: "3194 sayılı İmar Kanunu m.16/2 uyarınca onaylama işlemi müracaatın intikalinden itibaren en geç 30 gün içinde sonuçlandırılır, tescil veya terkin için 15 gün içinde tapuya bildirilir ve tapu dairesi işlemi 1 ay içinde sonuçlandırmak zorundadır.",
    wrongExps: [
      "Encümen karar süresi 15 gün değil 30 gün, tapuya bildirim 30 gün değil 15 gündür.",
      "Tapuya bildirim süresi 30 gün değil 15 gün, tapu işlem süresi ise 1 aydır.",
      null,
      "Tapuya bildirim süresi 10 gün değil 15 gündür.",
      "İdarenin onaylama süresi 60 gün değil en geç 30 gündür."
    ],
    tip: "İfraz/Tevhit süre zinciri (m.16): 30 gün onay → 15 gün tapuya bildirim → 1 ay tapuda tescil!",
    lawRef: "3194 sayılı İmar Kanunu m.16/2", splPage: null, pdfPage: null,
    sources: ["3194 sayılı İmar Kanunu", "SPL 1019 Mevzuat Analizi"],
    verifiedAt: "2026-12-10", verifyStatus: "verified", knowledge_id: "k_ch3_ifraz_sure", groupId: "k_ch3_ifraz_sure", pastPattern: true, origin: "batch_2"
  },
  {
    id: "b2_34", ch: 3, subtopic: "Parselasyon ve Arazi Düzenlemesi", diff: "kolay", type: "oran",
    q: "3194 sayılı İmar Kanunu'nun 18. maddesi uyarınca arazi ve arsa düzenlemesinde düzenlemeye tabi tutulan arazi ve arsaların yüzölçümünden alınabilecek Düzenleme Ortaklık Payı (DOP) azami oranı yüzde kaçtır?",
    opts: [
      "%35",
      "%40",
      "%30",
      "%45",
      "%50"
    ],
    ans: 3,
    exp: "3194 sayılı İmar Kanunu m.18/2 (7181 sayılı Kanun ile değişik) uyarınca düzenlemeye tabi tutulan arazi ve arsaların düzenlemeden önceki yüzölçümlerinin en fazla %45'i Düzenleme Ortaklık Payı (DOP) olarak kesilebilir.",
    wrongExps: [
      "%35, 2003 yılı öncesindeki eski DOP üst sınırıdır.",
      "%40, 2019 (7181 s.K.) öncesindeki eski DOP üst sınırıdır.",
      "%30, PAİY emsal harici alan sınırı ve İmar Hakkı Aktarımı artış sınırıdır.",
      null,
      "%50 DOP üst sınırı değildir; %45'i aşan kısım için kamulaştırma veya takas gerekir."
    ],
    tip: "DOP tarihçesi: %35 → %40 → GÜNCEL %45 (3194 m.18).",
    lawRef: "3194 sayılı İmar Kanunu m.18/2", splPage: null, pdfPage: null,
    sources: ["3194 sayılı İmar Kanunu", "SPL 1019 Mevzuat Analizi"],
    verifiedAt: "2026-12-10", verifyStatus: "verified", knowledge_id: "k_ch3_dop_ust_sinir", groupId: "k_ch3_dop_ust_sinir", pastPattern: true, origin: "batch_2"
  },
  {
    id: "b2_35", ch: 3, subtopic: "Parselasyon ve Arazi Düzenlemesi", diff: "zor", type: "hesaplama",
    q: "Toplam alanı 100.000 m² olan bir düzenleme sahasında kadastro parsellerinin toplam alanı 96.000 m², düzenleme ile kapanan kadastro yollarının toplam alanı ise 4.000 m²'dir. Uygulama imar planına göre düzenleme sahasında ayrılan toplam umumi ve kamu hizmet alanı 42.400 m²'dir. 3194 sayılı Kanun m.18 uyarınca bu düzenleme sahasında uygulanacak Düzenleme Ortaklık Payı Oranı (DOPO) yüzde kaçtır?",
    opts: [
      "%42,4",
      "%45,0",
      "%38,4",
      "%44,17",
      "%40,0"
    ],
    ans: 4,
    exp: "3194 m.18 uyarınca kapanan kadastro yolları öncelikle umumi hizmet alanlarına (DOP hesabına) tahsis edilerek DOP'tan düşülür. Kadastro parsellerinden karşılanması gereken net DOP alanı = 42.400 - 4.000 = 38.400 m²'dir. DOPO = 38.400 / 96.000 = 0,40 yani %40,0 olarak hesaplanır.",
    wrongExps: [
      "%42,4, kapanan yollar düşülmeden 42.400 / 100.000 alınarak yapılan hatalı hesaptır.",
      "%45,0 yasal üst sınırdır; bu örnekteki net oran %40'tır.",
      "%38,4, 38.400 m²'nin 96.000 m² yerine 100.000 m²'ye bölünmesiyle oluşan hatalı sonuçtur.",
      "%44,17, kapanan 4.000 m² yol düşülmeden 42.400 / 96.000 hesabından çıkan yanlış orandır.",
      null
    ],
    tip: "DOPO hesabı: Önce kapanan yolları umumi hizmetten DÜŞ, sonra kalanı düzenlemeye giren kadastro parselleri toplamına BÖL!",
    lawRef: "3194 sayılı İmar Kanunu m.18", splPage: null, pdfPage: null,
    sources: ["3194 sayılı İmar Kanunu", "Arazi ve Arsa Düzenlemeleri Hakkında Yönetmelik"],
    verifiedAt: "2026-12-10", verifyStatus: "verified", knowledge_id: "k_ch3_dopo_hesap_1", groupId: "k_ch3_dopo_hesap_1", pastPattern: true, origin: "batch_2"
  },
  {
    id: "b2_36", ch: 3, subtopic: "Parselasyon ve Arazi Düzenlemesi", diff: "zor", type: "hesaplama",
    q: "Bir imar uygulamasında düzenleme sahasına giren kadastro parsellerinin toplam alanı 50.000 m² (kapanan yol yoktur) ve imar planında öngörülen umumi hizmet alanlarının toplamı 25.000 m²'dir. Bu sahada 2.000 m²'lik kadastro parseline sahip malik M'ye verilecek imar parselinin alanı ve belediyenin %45'i aşan kısım için yapması gereken işlem nedir?",
    opts: [
      "M'ye 1.100 m² parsel verilir; %45'i aşan 2.500 m² kamulaştırılır veya belediyece karşılanır.",
      "M'ye 1.000 m² imar parseli verilir; %50 oranında DOP kesintisi doğrudan uygulanır.",
      "M'ye 1.100 m² imar parseli verilir; %45'i aşan 2.500 m² için maliklerden ilave KOP kesintisi yapılır.",
      "M'ye 1.200 m² imar parseli verilir; eksik kalan 5.000 m² Hazine tarafından bedelsiz devredilir.",
      "M'ye 1.100 m² imar parseli verilir; %45'i aşan 5.000 m²'lik alan için kamulaştırma yapılır."
    ],
    ans: 0,
    exp: "İhtiyaç duyulan oran 25.000 / 50.000 = %50 olup yasal %45 sınırını aşmaktadır. En fazla %45 DOP kesilebilir: 50.000 × %45 = 22.500 m². Aşan kısım 25.000 - 22.500 = 2.500 m² olup belediye mülkiyetinden/takasla karşılanamazsa kamulaştırılır. M'nin 2.000 m² parselinden %45 kesilirse (900 m²), M'ye 2.000 - 900 = 1.100 m² imar parseli tahsis edilir.",
    wrongExps: [
      null,
      "%50 DOP kesintisi yasal %45 üst sınırına aykırıdır.",
      "KOP uygulaması 7181 sayılı Kanunla kaldırılmıştır; %45 üzeri kesinti yapılamaz.",
      "%40 kesinti varsayımı (1.200 m²) yanlıştır; yasal üst sınır %45'tir.",
      "%45'i aşan alan 5.000 m² değil 2.500 m²'dir (25.000 - 22.500)."
    ],
    tip: "DOP %45'i aşarsa: Kesinti %45'te sabitlenir (Parsel × 0,55 = İmar Parseli); aşan alan belediye taşınmazı veya KAMULAŞTIRMA ile karşılanır!",
    lawRef: "3194 sayılı İmar Kanunu m.18/2-3", splPage: null, pdfPage: null,
    sources: ["3194 sayılı İmar Kanunu", "Arazi ve Arsa Düzenlemeleri Hakkında Yönetmelik"],
    verifiedAt: "2026-12-10", verifyStatus: "verified", knowledge_id: "k_ch3_dopo_hesap_2", groupId: "k_ch3_dopo_hesap_2", pastPattern: true, origin: "batch_2"
  },
  {
    id: "b2_37", ch: 3, subtopic: "Parselasyon ve Arazi Düzenlemesi", diff: "zor", type: "vaka",
    q: "A'ya ait 10.000 m² tarla, 2015 yılında yapılan 18. madde uygulamasında %30 DOP kesintisine uğrayarak 7.000 m² imar parseline dönüşmüştür. 2025 yılında yapılan yeni imar planı değişikliği sonrası bölgede ikinci kez 18. madde uygulaması yapılmış ve yeni DOPO %42 olarak hesaplanmıştır. 3194 sayılı Kanun m.18 uyarınca A'nın parselinden bu ikinci uygulamada kesilebilecek azami oran nedir?",
    opts: [
      "Daha önce bir kez DOP alındığı için hiçbir suretle ilave kesinti yapılamaz (%0).",
      "Toplamda %45'i aşmamak üzere yalnızca önceki oranla arasındaki fark kadar (%12) ilave kesinti yapılabilir.",
      "Yeni uygulama bağımsız olduğu için 7.000 m² üzerinden yeniden tam %42 kesinti yapılabilir.",
      "İkinci uygulamada yasal üst sınır olan %45'e tamamlanacak şekilde %15 kesinti zorunludur.",
      "Malikin yazılı muvafakati alınmadan yeni düzenleme sahasına dâhil edilemez."
    ],
    ans: 1,
    exp: "3194 sayılı İmar Kanunu m.18/6 uyarınca kural olarak bir parselden birden fazla DOP alınamaz. Ancak imar planı değişikliği nedeniyle önceki DOP oranından daha fazla DOP kesilmesi gereken bir durum oluşursa, önceki kesinti oranı ile yeni oran arasındaki fark kadar (toplam %45'i geçmemek üzere: %42 - %30 = %12) ilave kesinti yapılabilir.",
    wrongExps: [
      "Kural tek kesintidir, ancak plan değişikliğiyle artan DOP ihtiyacında aradaki fark kadar (max %45 toplam) ilave kesinti istisnası vardır.",
      null,
      "Yeniden tam %42 kesilmesi mükerrer DOP yasağına açıkça aykırıdır.",
      "Yeni DOPO %42 olduğu için %45'e tamamlama (%15) yapılamaz; yalnızca %42 - %30 = %12 fark alınabilir.",
      "18. madde uygulamasında maliklerin muvafakati aranmaz."
    ],
    tip: "Mükerrer DOP kuralı (m.18/6): Kural olarak 1 kez; ancak plan değişikliğinde eski oranla fark kadar (toplam ≤ %45) tamamlanabilir!",
    lawRef: "3194 sayılı İmar Kanunu m.18/6", splPage: null, pdfPage: null,
    sources: ["3194 sayılı İmar Kanunu", "Arazi ve Arsa Düzenlemeleri Hakkında Yönetmelik"],
    verifiedAt: "2026-12-10", verifyStatus: "verified", knowledge_id: "k_ch3_mukerrer_dop", groupId: "k_ch3_mukerrer_dop", pastPattern: true, origin: "batch_2"
  },
  {
    id: "b2_38", ch: 3, subtopic: "Parselasyon ve Arazi Düzenlemesi", diff: "orta", type: "istisna",
    q: "3194 sayılı İmar Kanunu m.18/3 uyarınca Düzenleme Ortaklık Payları (DOP), düzenlemeye tabi tutulan yerlerin ihtiyacı olan umumi ve kamu hizmet alanları için kullanılır. Aşağıdakilerden hangisi DOP ile karşılanabilecek alanlar arasında yer almaz?",
    opts: [
      "MEB'e bağlı temel eğitim ve ortaöğretim tesis alanları",
      "İbadet yeri ve karakol alanları",
      "Özel ticari alışveriş merkezi ve konut arsaları",
      "Sağlık Bakanlığına bağlı sağlık tesis alanları",
      "Yol, meydan, park, otopark ve çocuk bahçesi alanları"
    ],
    ans: 2,
    exp: "3194 sayılı Kanun m.18/3 uyarınca DOP yalnızca kamuya açık umumi ve kamu hizmet alanları (yol, park, okul, sağlık tesisi, ibadet yeri, karakol, resmî kurum, pazar yeri, belediye hizmet alanı vb.) için kullanılabilir; özel mülkiyete konu ticari AVM veya konut arsaları DOP'tan karşılanamaz.",
    wrongExps: [
      "MEB'e bağlı temel eğitim ve ortaöğretim tesis alanları 7181 s.K. ile DOP kapsamına alınmıştır.",
      "İbadet yeri ve karakol alanları m.18/3'te açıkça sayılan DOP alanlarıdır.",
      null,
      "Sağlık Bakanlığına bağlı sağlık tesis alanları 7181 s.K. ile DOP kapsamındadır.",
      "Yol, meydan, park, otopark ve çocuk bahçesi klasik DOP alanlarıdır."
    ],
    tip: "7181 sonrası okul, sağlık tesisi, resmî kurum, pazar yeri, ibadet yeri, karakol HEP DOP (%45) içinde; ticari/özel alanlar DOP dışı!",
    lawRef: "3194 sayılı İmar Kanunu m.18/3", splPage: null, pdfPage: null,
    sources: ["3194 sayılı İmar Kanunu", "SPL 1019 Mevzuat Analizi"],
    verifiedAt: "2026-12-10", verifyStatus: "verified", knowledge_id: "k_ch3_dop_alanlari", groupId: "k_ch3_dop_alanlari", pastPattern: true, origin: "batch_2"
  },
  {
    id: "b2_39", ch: 3, subtopic: "Parselasyon ve Arazi Düzenlemesi", diff: "orta", type: "sure",
    q: "3194 sayılı İmar Kanunu m.19 uyarınca belediye encümeni veya il idare kurulunca onaylanan parselasyon planlarının ilan (askı) süresi ve kesinleşme usulü aşağıdakilerden hangisidir?",
    opts: [
      "15 gün süreyle asılır; itiraz olmazsa 15 günün sonunda kesinleşir.",
      "1 ay süreyle asılır; kesinleşmesi için belediye meclisinin ikinci onayı gerekir.",
      "45 gün süreyle asılır; Çevre, Şehircilik ve İklim Değişikliği Bakanlığı onayıyla kesinleşir.",
      "1 ay süreyle ilgili idarede asılır ve mutad vasıtalarla duyurulur; bu sürenin sonunda kesinleşir.",
      "60 gün süreyle tapu müdürlüğünde asılır; bu sürenin sonunda re'sen tescil edilir."
    ],
    ans: 3,
    exp: "3194 sayılı İmar Kanunu m.19 gereğince imar planlarına göre parselasyon planları hazırlanıp belediye ve mücavir alan içinde belediye encümeni, dışında il idare kurulu onayı ile yürürlüğe girer; bu planlar 1 ay müddetle ilgili idarede asılır, ayrıca mutad vasıtalarla duyurulur ve bu sürenin sonunda kesinleşir.",
    wrongExps: [
      "Parselasyon planının askı süresi 15 gün değil 1 aydır.",
      "Parselasyon planı belediye meclisinin değil encümenin onayıyla yapılır ve ikinci meclis onayı aranmaz.",
      "Askı süresi 45 gün değildir ve normal parselasyonda Bakanlık onayı gerekmez.",
      null,
      "Askı süresi 60 gün değil 1 aydır ve tapu müdürlüğünde değil ilgili idarede (belediye/valilik) asılır."
    ],
    tip: "Parselasyon planı (m.19): Encümen (veya İl İdare Kurulu) onaylar → 1 ay askı → süre sonunda kesinleşir!",
    lawRef: "3194 sayılı İmar Kanunu m.19", splPage: null, pdfPage: null,
    sources: ["3194 sayılı İmar Kanunu", "SPL 1019 Mevzuat Analizi"],
    verifiedAt: "2026-12-10", verifyStatus: "verified", knowledge_id: "k_ch3_parselasyon_aski", groupId: "k_ch3_parselasyon_aski", pastPattern: true, origin: "batch_2"
  },
  {
    id: "b2_40", ch: 3, subtopic: "Parselasyon ve Arazi Düzenlemesi", diff: "zor", type: "karsilastirma",
    q: "3194 sayılı İmar Kanunu m.18'de 7181 sayılı Kanun ile yapılan değişiklik sonrasında eski Kamu Ortaklık Payı (KOP) uygulaması ile güncel DOP uygulaması arasındaki ilişki aşağıdakilerden hangisinde doğru açıklanmıştır?",
    opts: [
      "KOP oranı %15 olarak sabitlenmiş, DOP oranı ise %40'ta bırakılmıştır.",
      "Eski KOP alanları DOP kapsamına alınarak KOP uygulaması kaldırılmış ve DOP üst sınırı %40'tan %45'e çıkarılmıştır.",
      "KOP uygulaması yalnızca büyükşehir belediyelerinde %20 oranında uygulanmaya devam etmektedir.",
      "Hem %45 DOP hem de ayrıca %10 KOP olmak üzere toplam %55 kesinti yapılabilir.",
      "Okul ve sağlık tesisleri tamamen DOP dışına çıkarılarak yalnızca kamulaştırma yoluyla edinilmektedir."
    ],
    ans: 1,
    exp: "7181 sayılı Kanun ile 3194 m.18 değiştirilerek eski Kamu Ortaklık Payı (KOP) ayrımı kaldırılmış; okul, sağlık tesisi, resmî kurum gibi kamu hizmet alanları da doğrudan DOP kapsamına dâhil edilerek DOP üst sınırı %40'tan %45'e yükseltilmiştir.",
    wrongExps: [
      "KOP ayrı bir oranla devam etmemekte, DOP oranı ise %40 değil %45'tir.",
      null,
      "Büyükşehirlerde ayrı bir %20 KOP uygulaması bulunmamaktadır.",
      "Toplam kesinti hiçbir şekilde %45'i aşamaz; ilave KOP kesintisi yoktur.",
      "MEB okulları ve Sağlık Bakanlığı tesisleri DOP dışına çıkarılmamış, aksine DOP kapsamına alınmıştır."
    ],
    tip: "7181 Devrimi: KOP kalktı → tüm umumi/kamu hizmet alanları tek çatı altında %45 DOP kapsamına girdi!",
    lawRef: "3194 sayılı İmar Kanunu m.18 (7181 s.K. ile değişik)", splPage: null, pdfPage: null,
    sources: ["3194 sayılı İmar Kanunu", "SPL 1019 Mevzuat Analizi"],
    verifiedAt: "2026-12-10", verifyStatus: "verified", knowledge_id: "k_ch3_kop_vs_dop", groupId: "k_ch3_kop_vs_dop", pastPattern: true, origin: "batch_2"
  },
  {
    id: "b2_41", ch: 3, subtopic: "Parselasyon ve Arazi Düzenlemesi", diff: "zor", type: "oran",
    q: "3194 sayılı İmar Kanunu'nun güncel 13. maddesinde düzenlenen 'İmar Hakkı Aktarımı' kapsamında, kamu hizmet alanında kaldığı için yapılaşma hakkı verilemeyen parselin imar hakkı başka bir alıcı parsele aktarıldığında, alıcı parselin emsali en fazla yüzde kaç oranında artırılabilir?",
    opts: [
      "%10",
      "%20",
      "%45",
      "%50",
      "%30"
    ],
    ans: 4,
    exp: "3194 sayılı İmar Kanunu m.13 (7534 sayılı Kanun ile değişik güncel metin) uyarınca imar hakkı aktarımında alıcı parselin emsali, aktarılan imar hakkı kapsamında en fazla %30 oranında artırılabilir.",
    wrongExps: [
      "%10, değer artış payında peşin ödeme indirim oranıdır.",
      "%20, imar hakkı aktarımı artış üst sınırı değildir.",
      "%45, m.18 düzenleme ortaklık payı üst sınırıdır.",
      "%50, kısmen kamulaştırmada değer artışı indirim üst sınırıdır.",
      null
    ],
    tip: "Güncel (7534 s.K.) İmar Hakkı Aktarımı (m.13): Alıcı parselin emsali en fazla %30 artırılabilir!",
    lawRef: "3194 sayılı İmar Kanunu m.13 (7534 s.K.)", splPage: null, pdfPage: null,
    sources: ["3194 sayılı İmar Kanunu", "7534 sayılı Kanun"],
    verifiedAt: "2026-12-10", verifyStatus: "verified", knowledge_id: "k_ch3_imar_hakki_aktarimi", groupId: "k_ch3_imar_hakki_aktarimi", pastPattern: false, origin: "batch_2"
  },
  {
    id: "b2_42", ch: 3, subtopic: "Parselasyon ve Arazi Düzenlemesi", diff: "zor", type: "oncul",
    q: "3194 sayılı İmar Kanunu m.18 kapsamındaki arazi ve arsa düzenlemesi (şuyulandırma) hakkında aşağıdakilerden hangileri doğrudur?\nI. İmar hududu içindeki binalı veya binasız arsa ve araziler, maliklerinin muvafakati aranmaksızın düzenlemeye tabi tutulabilir.\nII. Parselasyon planlarının, imar planının kesinleşmesinden itibaren 5 yıl içinde yapılması esastır.\nIII. Düzenleme sonucu oluşan imar parsellerinin mümkün mertebe eski parselin bulunduğu yerden verilmesi gerekir.",
    opts: [
      "I, II ve III",
      "Yalnız I",
      "I ve II",
      "II ve III",
      "I ve III"
    ],
    ans: 0,
    exp: "3194 m.18 uyarınca arazi ve arsa düzenlemesinde maliklerin muvafakati aranmaz (I doğru), parselasyon planlarının imar planı kesinleşmesinden itibaren 5 yıl içinde yapılması gerekir (II doğru) ve dağıtımın mümkün mertebe eski parselin bulunduğu yerden (yerinde tahsis ilkesi) yapılması esastır (III doğru).",
    wrongExps: [
      null,
      "II ve III. öncüller de 3194 m.18 ve ilgili yönetmelik gereğince doğrudur.",
      "III. öncüldeki yerinde tahsis ilkesi de doğrudur.",
      "I. öncüldeki malik muvafakati aranmaması kuralı m.18/1'in temel ilkesidir.",
      "II. öncüldeki 5 yıllık parselasyon yapım süresi de güncel m.18 hükmüdür."
    ],
    tip: "m.18 ilkeleri: Malik muvafakati ARANMAZ + 5 yılda parselasyon + mümkün mertebe yerinden tahsis!",
    lawRef: "3194 sayılı İmar Kanunu m.18", splPage: null, pdfPage: null,
    sources: ["3194 sayılı İmar Kanunu", "Arazi ve Arsa Düzenlemeleri Hakkında Yönetmelik"],
    verifiedAt: "2026-12-10", verifyStatus: "verified", knowledge_id: "k_ch3_m18_ilkeler", groupId: "k_ch3_m18_ilkeler", pastPattern: true, origin: "batch_2"
  },
  {
    id: "b2_43", ch: 3, subtopic: "Parselasyon ve Arazi Düzenlemesi", diff: "orta", type: "olumsuz",
    q: "3194 sayılı İmar Kanunu m.15'te düzenlenen ifraz ve tevhit işlemlerine ilişkin aşağıdaki ifadelerden hangisi yanlıştır?",
    opts: [
      "İmar planlarına göre yol, meydan, yeşil saha ve park gibi umumi hizmetlere ayrılan yerlere rastlayan taşınmazların bu kısımlarının ifrazına veya tevhidine izin verilmez.",
      "İmar parselasyon planı tamamlanmış olan yerlerde yapılacak ifraz veya tevhitlerin bu planlara uygun olması şarttır.",
      "Mevcut hâlleriyle inşaat yapmaya elverişli olmayan parseller, komşu parsellerle tevhit edilerek imar planına uygun hâle getirilebilir.",
      "İmar planlarında parsel cepheleri tayin edilmeyen yerlerde yapılacak ifrazların asgari cephe ve derinlikleri yönetmelikle belirlenir.",
      "Belediye sınırları içindeki tüm ifraz ve tevhit işlemlerinde, taşınmazın bulunduğu parselden %45 oranında DOP kesintisi yapılması zorunludur."
    ],
    ans: 4,
    exp: "3194 m.15-16 kapsamındaki isteğe bağlı ifraz ve tevhit işlemlerinde DOP kesintisi yapılmaz; DOP kesintisi yalnızca m.18 kapsamındaki arazi ve arsa düzenlemesinde uygulanır (m.15-16'da ise yola/yeşil alana isabet eden kısımlar malikin rızasıyla bedelsiz terk edilebilir).",
    wrongExps: [
      "m.15/1 uyarınca umumi hizmetlere ayrılan kısımların ifraz ve tevhidine izin verilmez.",
      "m.15/2 gereği parselasyon planı tamamlanmış yerlerde ifraz/tevhit bu planlara uygun olmalıdır.",
      "İnşaata elverişsiz parsellerin tevhit yoluyla uygun hâle getirilmesi imar hukukunun temel uygulamasıdır.",
      "m.15/3 uyarınca cephe ve derinlikler planda yoksa yönetmelik (PAİY) esaslarına göre belirlenir.",
      null
    ],
    tip: "m.15-16 (isteğe bağlı ifraz/tevhit) ≠ m.18 (re'sen düzenleme): DOP sadece m.18'de kesilir, m.15-16'da DOP kesilmez!",
    lawRef: "3194 sayılı İmar Kanunu m.15, 18", splPage: null, pdfPage: null,
    sources: ["3194 sayılı İmar Kanunu", "SPL 1019 Mevzuat Analizi"],
    verifiedAt: "2026-12-10", verifyStatus: "verified", knowledge_id: "k_ch3_ifraz_vs_m18", groupId: "k_ch3_ifraz_vs_m18", pastPattern: true, origin: "batch_2"
  },
  {
    id: "b2_44", ch: 3, subtopic: "Parselasyon ve Arazi Düzenlemesi", diff: "zor", type: "hesaplama",
    q: "Bir arazi düzenlemesinde düzenleme sahasındaki kadastro parsellerinin toplam alanı 80.000 m²'dir. Düzenleme sonucunda oluşturulan imar parsellerinin toplam alanı 52.000 m² olup sahada kapanan kadastro yolu bulunmamaktadır. Bu düzenlemede 1.500 m² kadastro parseli bulunan malik K'nın parselinden kesilecek DOP alanı ve K'ya tahsis edilecek imar parseli alanı sırasıyla kaç m²'dir?",
    opts: [
      "675 m² DOP — 825 m² imar parseli",
      "525 m² DOP — 975 m² imar parseli",
      "600 m² DOP — 900 m² imar parseli",
      "450 m² DOP — 1.050 m² imar parseli",
      "575 m² DOP — 925 m² imar parseli"
    ],
    ans: 1,
    exp: "Toplam DOP alanı = 80.000 - 52.000 = 28.000 m². DOPO = 28.000 / 80.000 = 0,35 (%35). Yasal %45 sınırının altında olduğundan %35 uygulanır. Malik K'nın 1.500 m² parselinden kesilecek DOP = 1.500 × 0,35 = 525 m²; K'ya tahsis edilecek imar parseli = 1.500 - 525 = 975 m²'dir.",
    wrongExps: [
      "675 m² ve 825 m², %45 üst sınır uygulandığında çıkacak değerlerdir; bu soruda DOPO %35'tir.",
      null,
      "600 m² ve 900 m², %40 oranı varsayımıyla elde edilen yanlış sonuçtur.",
      "450 m² ve 1.050 m², %30 oranı varsayımıyla elde edilen yanlış sonuçtur.",
      "575 m² ve 925 m², hatalı çarpma sonucu bulunmuştur."
    ],
    tip: "DOPO = (Kadastro Toplamı - İmar Parselleri Toplamı) / Kadastro Toplamı → (80.000 - 52.000) / 80.000 = %35.",
    lawRef: "3194 sayılı İmar Kanunu m.18", splPage: null, pdfPage: null,
    sources: ["3194 sayılı İmar Kanunu", "Arazi ve Arsa Düzenlemeleri Hakkında Yönetmelik"],
    verifiedAt: "2026-12-10", verifyStatus: "verified", knowledge_id: "k_ch3_dopo_hesap_3", groupId: "k_ch3_dopo_hesap_3", pastPattern: true, origin: "batch_2"
  },
  {
    id: "b2_45", ch: 3, subtopic: "Parselasyon ve Arazi Düzenlemesi", diff: "zor", type: "mevzuat",
    q: "3194 sayılı İmar Kanunu m.18 kapsamında yapılan arazi ve arsa düzenlemesinde, bir parselin üzerinde mevcut bir yapı bulunması ve bu parselin düzenleme sonucu hisselendirilmesi gerekmesi hâlinde aşağıdakilerden hangisi uygulanır?",
    opts: [
      "Üzerinde yapı bulunan parseller hiçbir şartta 18. madde düzenleme sahasına dâhil edilemez.",
      "Mevcut yapı belediyece derhâl yıkılır ve arsa boş olarak dağıtıma tabi tutulur.",
      "Yapı mümkünse müstakil parselde korunur; zorunlu hisselendirmede bedeli ödenir veya muhdesat yazılır.",
      "Yapı malikine %45 yerine %10 oranında indirimli DOP uygulanır.",
      "Yapının bulunduğu parselin tamamı Hazine adına tescil edilerek malikine başka ilçeden arsa verilir."
    ],
    ans: 2,
    exp: "3194 m.18 uyarınca binalı arsalar da düzenlemeye dâhil edilebilir; uygulama sırasında mevcut yapıların mümkün mertebe korunarak müstakil imar parseline tahsis edilmesi esastır. Zorunlu hisselendirmede yapı bedelinin ödenmesi veya tapu kütüğünün beyanlar hanesinde muhdesat kaydıyla korunması yoluna gidilir.",
    wrongExps: [
      "m.18/1 açıkça 'binalı veya binasız arsa ve arazileri' kapsadığını belirtir.",
      "Mevcut ruhsatlı yapıların derhâl yıkılması söz konusu değildir; korunması esastır.",
      null,
      "Düzenleme sahasındaki tüm parsellere eşit DOPO uygulanır; binalı parsele farklı DOPO uygulanmaz.",
      "Parselin Hazine adına tescili ve başka ilçeden arsa verilmesi m.18'de yer almayan bir uygulamadır."
    ],
    tip: "m.18 binalı parselleri de kapsar; tüm parsellere EŞİT DOPO uygulanır, mevcut yapı mümkünse müstakil parselde korunur.",
    lawRef: "3194 sayılı İmar Kanunu m.18", splPage: null, pdfPage: null,
    sources: ["3194 sayılı İmar Kanunu", "Arazi ve Arsa Düzenlemeleri Hakkında Yönetmelik"],
    verifiedAt: "2026-12-10", verifyStatus: "verified", knowledge_id: "k_ch3_binali_parsel_m18", groupId: "k_ch3_binali_parsel_m18", pastPattern: false, origin: "batch_2"
  },
  {
    id: "b2_46", ch: 3, subtopic: "Yapı Ruhsatı ve İskân (Yapı Kullanma)", diff: "kolay", type: "sure",
    q: "3194 sayılı İmar Kanunu m.29 uyarınca yapı ruhsatı alınan bir yapıya başlama ve yapıyı bitirme süreleri ruhsat tarihinden itibaren sırasıyla kaç yıldır?",
    opts: [
      "1 yıl içinde başlama — 3 yıl içinde bitirme",
      "2 yıl içinde başlama — 4 yıl içinde bitirme",
      "1 yıl içinde başlama — 5 yıl içinde bitirme",
      "2 yıl içinde başlama — 5 yıl içinde bitirme",
      "3 yıl içinde başlama — 5 yıl içinde bitirme"
    ],
    ans: 3,
    exp: "3194 sayılı İmar Kanunu m.29 uyarınca yapıya başlama müddeti ruhsat tarihinden itibaren 2 yıldır. Bu müddet zarfında yapıya başlanmadığı veya yapıya başlanıp da her ne sebeple olursa olsun başlama müddetiyle birlikte 5 yıl içinde bitirilmediği takdirde verilen ruhsat hükümsüz sayılır.",
    wrongExps: [
      "Başlama 1 yıl değil 2 yıl, bitirme 3 yıl değil 5 yıldır.",
      "Bitirme süresi 4 yıl değil 5 yıldır.",
      "Başlama süresi 1 yıl değil 2 yıldır.",
      null,
      "Başlama süresi 3 yıl değil 2 yıldır."
    ],
    tip: "Yapı ruhsatı altın kuralı (m.29): 2 yılda BAŞLA, 5 yılda BİTİR!",
    lawRef: "3194 sayılı İmar Kanunu m.29", splPage: null, pdfPage: null,
    sources: ["3194 sayılı İmar Kanunu", "SPL 1019 Mevzuat Analizi"],
    verifiedAt: "2026-12-10", verifyStatus: "verified", knowledge_id: "k_ch3_ruhsat_2_5_yil", groupId: "k_ch3_ruhsat_2_5_yil", pastPattern: true, origin: "batch_2"
  },
  {
    id: "b2_47", ch: 3, subtopic: "Yapı Ruhsatı ve İskân (Yapı Kullanma)", diff: "orta", type: "sure",
    q: "3194 sayılı İmar Kanunu m.22 uyarınca yapı ruhsatı başvurusu eksiksiz ise belediye veya valilikçe en geç kaç gün içinde yapı ruhsatı verilir; projelerde eksik veya yanlış varsa başvuru tarihinden itibaren en geç kaç gün içinde yazılı olarak bildirilir?",
    opts: [
      "15 gün içinde ruhsat — 7 gün içinde eksik bildirimi",
      "60 gün içinde ruhsat — 30 gün içinde eksik bildirimi",
      "30 gün içinde ruhsat — 10 gün içinde eksik bildirimi",
      "45 gün içinde ruhsat — 15 gün içinde eksik bildirimi",
      "30 gün içinde ruhsat — 15 gün içinde eksik bildirimi"
    ],
    ans: 4,
    exp: "3194 sayılı İmar Kanunu m.22 uyarınca eksiksiz başvuruda müracaat tarihinden itibaren en geç 30 gün içinde yapı ruhsatı verilir. Eksik veya yanlış bulunursa müracaat tarihinden itibaren 15 gün içinde yazılı olarak bildirilir; eksiklikler tamamlanınca en geç 15 gün içinde ruhsat düzenlenir.",
    wrongExps: [
      "Ruhsat verme süresi 15 gün değil 30 gündür; eksik bildirimi 7 gün değil 15 gündür.",
      "Ruhsat verme süresi 60 gün değil 30 gündür.",
      "Eksik/yanlış bildirim süresi 10 gün değil 15 gündür.",
      "Ruhsat verme süresi 45 gün değil 30 gündür.",
      null
    ],
    tip: "Yapı ruhsatı inceleme (m.22): Eksiksizse 30 gün; eksik varsa 15 günde bildir → tamamlanınca 15 günde ruhsat!",
    lawRef: "3194 sayılı İmar Kanunu m.22", splPage: null, pdfPage: null,
    sources: ["3194 sayılı İmar Kanunu", "SPL 1019 Mevzuat Analizi"],
    verifiedAt: "2026-12-10", verifyStatus: "verified", knowledge_id: "k_ch3_ruhsat_basvuru_sure", groupId: "k_ch3_ruhsat_basvuru_sure", pastPattern: true, origin: "batch_2"
  },
  {
    id: "b2_48", ch: 3, subtopic: "Yapı Ruhsatı ve İskân (Yapı Kullanma)", diff: "orta", type: "istisna",
    q: "3194 sayılı İmar Kanunu m.21 uyarınca aşağıdakilerden hangisi yapı ruhsatına tabi olan bir işlemdir?",
    opts: [
      "Binanın taşıyıcı sistemini (kolon/kiriş) etkileyen esaslı tadilat",
      "İç ve dış sıva, boya ve badana işlerinin yenilenmesi",
      "Bina çatısında mevcut biçimi değiştirmeden kiremit aktarılması ve oluk tamiri",
      "Bağımsız bölüm içinde döşeme ve tavan kaplamalarının yenilenmesi",
      "Mevcut elektrik ve sıhhi tesisat arızalarının tamir edilmesi"
    ],
    ans: 0,
    exp: "3194 m.21/3 uyarınca derz, iç ve dış sıva, boya, badana, oluk, dere, doğrama, döşeme ve tavan kaplamaları, elektrik ve sıhhi tesisat tamirleri ile çatı onarımı ve kiremit aktarılması gibi basit tamir ve tadiller ruhsata tabi değildir. Ancak taşıyıcı unsuru etkileyen esaslı tadilatlar yapı ruhsatına tabidir.",
    wrongExps: [
      null,
      "İç/dış sıva, boya ve badana m.21/3 gereği ruhsata tabi olmayan basit tamir kapsamındadır.",
      "Çatı onarımı, kiremit aktarılması ve oluk tamiri ruhsat gerektirmez.",
      "Döşeme ve tavan kaplamaları m.21/3'te açıkça ruhsattan muaf sayılmıştır.",
      "Elektrik ve sıhhi tesisat tamirleri ruhsata tabi değildir."
    ],
    tip: "Taşıyıcı sistemi/bağımsız bölüm alanını değiştirmeyen sıva-boya-kiremit-tesisat tamiri RUHSATSIZ; taşıyıcı sisteme müdahale RUHSATLI!",
    lawRef: "3194 sayılı İmar Kanunu m.21/3", splPage: null, pdfPage: null,
    sources: ["3194 sayılı İmar Kanunu", "SPL 1019 Mevzuat Analizi"],
    verifiedAt: "2026-12-10", verifyStatus: "verified", knowledge_id: "k_ch3_basit_tamir", groupId: "k_ch3_basit_tamir", pastPattern: true, origin: "batch_2"
  },
  {
    id: "b2_49", ch: 3, subtopic: "Yapı Ruhsatı ve İskân (Yapı Kullanma)", diff: "zor", type: "vaka",
    q: "Belediye ve mücavir alan sınırları dışında bulunan bir köyün yerleşik alanı içinde, köy nüfusuna kayıtlı ve köyde sürekli oturan çiftçi Z, kendi ihtiyacı için 2 katlı konut ve entegre tesis niteliğinde olmayan bir ahır yapmak istemektedir. 3194 sayılı İmar Kanunu m.27 uyarınca Z'nin bu yapılar için izlemesi gereken hukuki prosedür nedir?",
    opts: [
      "Belediyeden standart yapı ruhsatı ve yapı denetim hizmeti almak zorundadır.",
      "Ruhsata tabi değildir; ancak valilik proje incelemesi ve muhtarlık izni şarttır.",
      "Hiçbir kurumdan izin veya proje incelemesi almadan doğrudan inşaata başlayabilir.",
      "Yalnızca Çevre, Şehircilik ve İklim Değişikliği Bakanlığı'nın izniyle inşaat yapabilir.",
      "Konut için yapı ruhsatı alması zorunlu, ahır için ise yalnızca muhtarlık izni yeterlidir."
    ],
    ans: 1,
    exp: "3194 sayılı Kanun m.27 uyarınca belediye ve mücavir alan sınırları dışında köy yerleşik alanları ve civarında, köy nüfusuna kayıtlı ve köyde sürekli oturanlarca yapılan konut, entegre tesis niteliğinde olmayan hayvancılık ve tarım amaçlı yapılar ile köy bakkalı, berberi, kahvehanesi gibi yapılar yapı ruhsatına tabi değildir; ancak etüt ve projelerinin valilikçe incelenmesi ve muhtarlıktan yazılı izin alınması zorunludur.",
    wrongExps: [
      "Belediye ve mücavir alan dışında kalan köy yerleşik alanında belediye yetkili değildir ve bu yapılar ruhsata tabi değildir.",
      null,
      "Ruhsata tabi olmaması denetimsiz olduğu anlamına gelmez; valilik proje incelemesi ve muhtarlık izni zorunludur.",
      "Bakanlık izni değil valilik incelemesi ve muhtarlık izni aranır.",
      "Hem konut hem de entegre olmayan ahır aynı m.27 istisnasına tabidir."
    ],
    tip: "m.27 Köy Yerleşik Alanı: Köy nüfusuna kayıtlı + sürekli oturan → konut/entegre olmayan tarım-hayvancılık RUHSATSIZ ama Valilik proje incelemesi + Muhtarlık izni ŞART!",
    lawRef: "3194 sayılı İmar Kanunu m.27", splPage: null, pdfPage: null,
    sources: ["3194 sayılı İmar Kanunu", "SPL 1019 Mevzuat Analizi"],
    verifiedAt: "2026-12-10", verifyStatus: "verified", knowledge_id: "k_ch3_koy_yerlesik", groupId: "k_ch3_koy_yerlesik", pastPattern: true, origin: "batch_2"
  },
  {
    id: "b2_50", ch: 3, subtopic: "Yapı Ruhsatı ve İskân (Yapı Kullanma)", diff: "orta", type: "sure",
    q: "3194 sayılı İmar Kanunu m.30-31 uyarınca tamamlanan bir yapı için yapılan yapı kullanma izni (iskân) başvurusu ilgili idarece en geç kaç gün içinde sonuçlandırılır ve iskânı olmayan yapılara ilişkin altyapı kısıtlaması nedir?",
    opts: [
      "15 gün içinde sonuçlandırılır; yalnızca doğalgaz bağlanamaz.",
      "60 gün içinde sonuçlandırılır; geçici su ve elektrik bağlanabilir.",
      "30 gün içinde sonuçlandırılır; iskânsız yapıya elektrik, su ve kanalizasyon bağlanamaz.",
      "30 gün içinde cevap verilmezse iskân kendiliğinden verilmiş sayılır.",
      "45 gün içinde sonuçlandırılır; sadece ticari işletme ruhsatı verilemez."
    ],
    ans: 2,
    exp: "3194 sayılı Kanun m.30 uyarınca yapı kullanma izni başvurusu belediye veya valilikçe 30 gün içinde incelenerek sonuçlandırılır. m.31 gereğince kullanma izni verilmeyen ve alınmayan yapılar izin alınıncaya kadar elektrik, su ve kanalizasyon hizmetlerinden ve tesislerinden faydalandırılmazlar.",
    wrongExps: [
      "İnceleme süresi 15 gün değil 30 gündür ve elektrik, su, kanalizasyon hizmetlerinin tamamı yasaktır.",
      "İnceleme süresi 60 gün değil 30 gündür.",
      null,
      "30 gün içinde cevap verilmemesi hâlinde iskânın zımnen verilmiş sayılacağına dair hüküm kaldırılmıştır; idari sorumluluk doğar.",
      "Süre 45 gün değil 30 gündür."
    ],
    tip: "Yapı Kullanma İzni / İskân (m.30-31): 30 günde sonuçlanır; iskân yoksa elektrik, su, kanalizasyon BAĞLANAMAZ!",
    lawRef: "3194 sayılı İmar Kanunu m.30-31", splPage: null, pdfPage: null,
    sources: ["3194 sayılı İmar Kanunu", "SPL 1019 Mevzuat Analizi"],
    verifiedAt: "2026-12-10", verifyStatus: "verified", knowledge_id: "k_ch3_iskan", groupId: "k_ch3_iskan", pastPattern: true, origin: "batch_2"
  },
  {
    id: "b2_51", ch: 3, subtopic: "Yapı Ruhsatı ve İskân (Yapı Kullanma)", diff: "orta", type: "sure",
    q: "3194 sayılı İmar Kanunu m.28 uyarınca yapı denetimi kapsamı dışında kalan yapılarda görev üstlenen fenni mesuller, yapıda ruhsat ve eklerine aykırı bir husus tespit ettiklerinde bunu en geç kaç iş günü içinde ilgili idareye bildirmekle yükümlüdürler?",
    opts: [
      "3 iş günü",
      "5 iş günü",
      "10 iş günü",
      "6 iş günü",
      "15 iş günü"
    ],
    ans: 3,
    exp: "3194 sayılı İmar Kanunu m.28 uyarınca fenni mesuller, yapıda ruhsat ve eklerine aykırı olarak yapılan işleri tespit ettikleri tarihten itibaren 6 iş günü içinde ilgili idareye yazılı olarak bildirmek zorundadırlar.",
    wrongExps: [
      "3 iş günü fenni mesul bildirim süresi değildir.",
      "5 iş günü değil, Kanunda açıkça 6 iş günü öngörülmüştür.",
      "10 iş günü, m.42 idari para cezalarının verilme süresidir.",
      null,
      "15 iş günü değil 6 iş günü içinde bildirim yapılmalıdır."
    ],
    tip: "Fenni mesul aykırılık bildirimi: 6 İŞ GÜNÜ (m.28) — SPK rutin bildirimleri (III-62.3) de 6 iş günüdür!",
    lawRef: "3194 sayılı İmar Kanunu m.28", splPage: null, pdfPage: null,
    sources: ["3194 sayılı İmar Kanunu", "SPL 1019 Mevzuat Analizi"],
    verifiedAt: "2026-12-10", verifyStatus: "verified", knowledge_id: "k_ch3_fenni_mesul", groupId: "k_ch3_fenni_mesul", pastPattern: true, origin: "batch_2"
  },
  {
    id: "b2_52", ch: 3, subtopic: "Yapı Ruhsatı ve İskân (Yapı Kullanma)", diff: "zor", type: "hesaplama",
    q: "1.000 m² yüzölçümlü bir imar parselinde uygulama imar planı yapılaşma koşulları TAKS = 0,30 ve KAKS (Emsal) = 1,80 olarak belirlenmiştir. Planda kat adedi sınırlaması bulunmadığına göre, bu parselde taban alanı azami kaç m², toplam emsale esas inşaat alanı kaç m² ve tam taban alanı kullanıldığında yapılabilecek kat adedi kaçtır?",
    opts: [
      "Taban alanı 300 m² — Emsal alanı 1.500 m² — 5 kat",
      "Taban alanı 400 m² — Emsal alanı 1.800 m² — 4 kat",
      "Taban alanı 300 m² — Emsal alanı 1.800 m² — 5 kat",
      "Taban alanı 360 m² — Emsal alanı 1.800 m² — 5 kat",
      "Taban alanı 300 m² — Emsal alanı 1.800 m² — 6 kat"
    ],
    ans: 4,
    exp: "Azami Taban Alanı = Parsel Alanı × TAKS = 1.000 × 0,30 = 300 m². Toplam Emsale Esas İnşaat Alanı = Parsel Alanı × KAKS = 1.000 × 1,80 = 1.800 m². Tam taban alanı (300 m²) kullanıldığında kat adedi = 1.800 / 300 (veya KAKS / TAKS = 1,80 / 0,30) = 6 kat olarak hesaplanır.",
    wrongExps: [
      "Emsal alanı 1.000 × 1,80 = 1.800 m²'dir, 1.500 m² değildir.",
      "Taban alanı TAKS 0,30 ile 300 m² olur; 400 m² %40 TAKS varsayımıdır.",
      "1.800 / 300 = 6 kat eder, 5 kat değildir.",
      "Taban alanı 360 m² değil 300 m²'dir.",
      null
    ],
    tip: "TAKS × Parsel = Taban Alanı | KAKS × Parsel = Toplam Emsal Alanı | KAKS / TAKS = Kat Adedi!",
    lawRef: "Planlı Alanlar İmar Yönetmeliği (PAİY) m.4-5", splPage: null, pdfPage: null,
    sources: ["Planlı Alanlar İmar Yönetmeliği", "SPL 1019 Mevzuat Analizi"],
    verifiedAt: "2026-12-10", verifyStatus: "verified", knowledge_id: "k_ch3_taks_kaks_hesap", groupId: "k_ch3_taks_kaks_hesap", pastPattern: true, origin: "batch_2"
  },
  {
    id: "b2_53", ch: 3, subtopic: "Yapı Ruhsatı ve İskân (Yapı Kullanma)", diff: "zor", type: "oran",
    q: "Planlı Alanlar İmar Yönetmeliği (PAİY) m.5 uyarınca uygulama imar planında TAKS (Taban Alanı Kat Sayısı) belirtilmemiş ise taban alanı parsel alanının en fazla yüzde kaçı olabilir; ancak çekme mesafeleri ile KAKS (Emsal) belirlenmiş ise TAKS azami yüzde kaça kadar çıkabilir?",
    opts: [
      "Belirsiz TAKS max %40 — Çekme + KAKS belirlenmişse max %60",
      "Belirsiz TAKS max %30 — Çekme + KAKS belirlenmişse max %50",
      "Belirsiz TAKS max %45 — Çekme + KAKS belirlenmişse max %60",
      "Belirsiz TAKS max %40 — Çekme + KAKS belirlenmişse max %70",
      "Belirsiz TAKS max %35 — Çekme + KAKS belirlenmişse max %55"
    ],
    ans: 0,
    exp: "PAİY m.5/6 uyarınca uygulama imar planında TAKS belirlenmemişse ayrık ve blok nizamda taban alanı parsel alanının %40'ını geçemez. Ancak çekme mesafeleri ile KAKS/Emsal belirlenmiş ise taban alanı (çekme mesafeleri içinde kalmak kaydıyla) en fazla %60'a kadar uygulanabilir.",
    wrongExps: [
      null,
      "%30 emsal harici alan sınırıdır, belirsiz TAKS üst sınırı %40'tır.",
      "%45 DOP üst sınırıdır; belirsiz TAKS %40'tır.",
      "Çekme ve KAKS belirlenmiş olsa bile TAKS üst sınırı %70 değil %60'tır.",
      "%35 ve %55 PAİY'de yer alan TAKS üst sınırları değildir."
    ],
    tip: "PAİY TAKS sınırları: Planda yoksa max %40; çekme mesafesi + KAKS varsa max %60!",
    lawRef: "PAİY m.5/6", splPage: null, pdfPage: null,
    sources: ["Planlı Alanlar İmar Yönetmeliği", "SPL 1019 Mevzuat Analizi"],
    verifiedAt: "2026-12-10", verifyStatus: "verified", knowledge_id: "k_ch3_paiy_taks_sinir", groupId: "k_ch3_paiy_taks_sinir", pastPattern: true, origin: "batch_2"
  },
  {
    id: "b2_54", ch: 3, subtopic: "Yapı Ruhsatı ve İskân (Yapı Kullanma)", diff: "zor", type: "hesaplama",
    q: "Planlı Alanlar İmar Yönetmeliği (PAİY) m.23 uyarınca ayrık nizamda inşa edilecek 8 katlı bir binada, imar planında aksine bir hüküm bulunmaması hâlinde uygulanacak asgari ön bahçe ve yan bahçe çekme mesafeleri sırasıyla kaç metredir?",
    opts: [
      "Ön bahçe 5,00 m — Yan bahçe 3,00 m",
      "Ön bahçe 5,00 m — Yan bahçe 5,00 m",
      "Ön bahçe 5,00 m — Yan bahçe 4,00 m",
      "Ön bahçe 3,00 m — Yan bahçe 5,00 m",
      "Ön bahçe 6,00 m — Yan bahçe 4,50 m"
    ],
    ans: 1,
    exp: "PAİY m.23 uyarınca ön bahçe mesafesi en az 5,00 metredir. Yan bahçe mesafesi 4 kata kadar (4 kat dâhil) en az 3,00 metre olup 4 kattan fazla her kat için 0,50 metre artırılır. 8 katlı binada 4 kat fazlası vardır: 3,00 + (4 × 0,50) = 5,00 metre yan bahçe mesafesi gerekir.",
    wrongExps: [
      "3,00 m yan bahçe mesafesi yalnızca 4 kata kadar olan binalar içindir.",
      null,
      "4,00 m yan bahçe mesafesi 6 katlı bina içindir (3 + 2×0,50).",
      "Ön bahçe mesafesi en az 3,00 m değil 5,00 m'dir.",
      "Ön bahçe asgari 5,00 m, 8 kat için yan bahçe ise 5,00 m'dir."
    ],
    tip: "PAİY Çekme Mesafeleri (m.23): Ön ≥ 5 m | Yan/Arka (≤4 kat) ≥ 3 m, 4 kattan sonra her kat için +0,50 m!",
    lawRef: "PAİY m.23", splPage: null, pdfPage: null,
    sources: ["Planlı Alanlar İmar Yönetmeliği", "SPL 1019 Mevzuat Analizi"],
    verifiedAt: "2026-12-10", verifyStatus: "verified", knowledge_id: "k_ch3_cekme_mesafesi", groupId: "k_ch3_cekme_mesafesi", pastPattern: true, origin: "batch_2"
  },
  {
    id: "b2_55", ch: 3, subtopic: "Yapı Ruhsatı ve İskân (Yapı Kullanma)", diff: "zor", type: "istisna",
    q: "Planlı Alanlar İmar Yönetmeliği (PAİY) m.5/8 uyarınca yönetmelikte sayılan belirli emsal harici alanların toplamı, parselin toplam emsale esas alanının %30'unu aşamaz. Aşağıdakilerden hangisi bu %30 sınırına dâhil edilmeden DOĞRUDAN emsal harici bırakılan alanlar arasında yer almaz?",
    opts: [
      "Yangın merdiveni ve asgari 6 m² yangın güvenlik holü",
      "Zorunlu sığınak alanı",
      "Bağımsız bölümlerin kapalı çıkma (cumba) ve normal kat balkon alanları",
      "Bodrum katlarda yapılan zorunlu otopark alanının 2 katına kadar otopark alanı",
      "Binanın zorunlu su deposu, kazan dairesi ve enerji odası"
    ],
    ans: 2,
    exp: "PAİY m.5/8 uyarınca yangın merdiveni ve 6 m² yangın güvenlik holü, zorunlu sığınak, bodrumda yapılan zorunlu otoparkın 2 katına kadar otopark alanı ile su deposu/kazan dairesi/enerji odası %30 sınırına dâhil edilmeden doğrudan emsal haricidir. Buna karşılık bağımsız bölümlerin açık/gömme balkonlarının belirli kısımları %30 sınırına tabidir, kapalı çıkmalar ise doğrudan emsale dâhildir.",
    wrongExps: [
      "Yangın merdiveni ve 6 m² yangın güvenlik holü %30 sınırına tabi olmadan doğrudan emsal haricidir.",
      "Zorunlu sığınak alanı %30 sınırının dışındadır.",
      null,
      "Bodrum katlarda zorunlu otoparkın 2 katına kadar olan alan %30 sınırına dâhil edilmez.",
      "Zorunlu tesisat alanları (su deposu, kazan dairesi, enerji odası) %30 sınırına tabi değildir."
    ],
    tip: "PAİY %30 emsal harici istisnaları (doğrudan hariç): Yangın merdiveni + 6 m² hol + Sığınak + Bodrumda 2× zorunlu otopark + Tesisat odaları!",
    lawRef: "PAİY m.5/8", splPage: null, pdfPage: null,
    sources: ["Planlı Alanlar İmar Yönetmeliği", "SPL 1019 Mevzuat Analizi"],
    verifiedAt: "2026-12-10", verifyStatus: "verified", knowledge_id: "k_ch3_emsal_harici_30", groupId: "k_ch3_emsal_harici_30", pastPattern: true, origin: "batch_2"
  },
  {
    id: "b2_56", ch: 3, subtopic: "Yapı Ruhsatı ve İskân (Yapı Kullanma)", diff: "zor", type: "hesaplama",
    q: "Parsel alanı 2.000 m² ve Emsal (KAKS) = 1,50 olan bir arsada inşa edilecek binada, PAİY m.5/8 kapsamında %30 sınırına tabi emsal harici ortak alanlar (kat holleri, ortak merdiven, balkon payları vb.) azami kaç m² olarak projelendirilebilir ve %30 sınırına tabi alanlarla birlikte yapılabilecek toplam alan (doğrudan hariç sığınak/otopark hariç) kaç m² olur?",
    opts: [
      "Emsal harici max 600 m² — Toplam 3.600 m²",
      "Emsal harici max 750 m² — Toplam 3.750 m²",
      "Emsal harici max 1.000 m² — Toplam 4.000 m²",
      "Emsal harici max 900 m² — Toplam 3.900 m²",
      "Emsal harici max 450 m² — Toplam 3.450 m²"
    ],
    ans: 3,
    exp: "Parselin toplam emsale esas alanı = 2.000 × 1,50 = 3.000 m²'dir. PAİY m.5/8 uyarınca %30 sınırına tabi emsal harici alanlar toplamı emsale esas alanın %30'unu geçemez: 3.000 × %30 = 900 m². Toplam alan (doğrudan hariç tutulan sığınak/otopark vb. hariç) = 3.000 + 900 = 3.900 m² olur.",
    wrongExps: [
      "600 m², %30'un parsel alanı (2.000 m²) üzerinden alınmasıyla yapılan hatalı hesaptır; %30 emsale esas alan üzerinden hesaplanır.",
      "750 m², %25 oranına karşılık gelir; PAİY sınırı %30'dur.",
      "1.000 m², 3.000 m²'nin %30'unu aşmaktadır.",
      null,
      "450 m², %15 oranına karşılık gelir."
    ],
    tip: "%30 sınırı parsel alanının değil, EMSALE ESAS ALANIN (Parsel × KAKS) %30'udur!",
    lawRef: "PAİY m.5/8", splPage: null, pdfPage: null,
    sources: ["Planlı Alanlar İmar Yönetmeliği", "SPL 1019 Mevzuat Analizi"],
    verifiedAt: "2026-12-10", verifyStatus: "verified", knowledge_id: "k_ch3_emsal_harici_hesap", groupId: "k_ch3_emsal_harici_hesap", pastPattern: false, origin: "batch_2"
  },
  {
    id: "b2_57", ch: 3, subtopic: "Yapı Ruhsatı ve İskân (Yapı Kullanma)", diff: "orta", type: "mevzuat",
    q: "Planlı Alanlar İmar Yönetmeliği'nde (PAİY) 'bina yüksekliği (Yençok / Gabari)' kavramı aşağıdakilerden hangisini ifade eder?",
    opts: [
      "Binanın temel tabanından çatı mahyasına kadar olan toplam dikey mesafeyi",
      "Parselin yola bakan cephesinin toplam yatay uzunluğunu",
      "Binanın bodrum katları dâhil tüm katlarının brüt alanları toplamını",
      "İki komşu parseldeki binalar arasındaki asgari yatay açıklığı",
      "Binanın kot aldığı noktadan saçak seviyesine kadar olan yüksekliğini"
    ],
    ans: 4,
    exp: "PAİY m.4 uyarınca bina yüksekliği (Yençok / eski tabirle Hmax / Gabari), binanın kot aldığı noktadan saçak seviyesine kadar olan yüksekliğidir (çatı mahyası ve bodrum temeli buna dâhil değildir).",
    wrongExps: [
      "Temel tabanından çatı mahyasına kadar olan mesafe yapı yüksekliğine yakın olup bina yüksekliği (Yençok) kot noktasından saçak seviyesinedir.",
      "Yola bakan cephe uzunluğu parsel cephesidir.",
      "Tüm katların alan toplamı yapı inşaat alanıdır.",
      "İki bina arası yatay açıklık çekme/bahçe mesafesi kavramıdır.",
      null
    ],
    tip: "Bina Yüksekliği (Yençok / Gabari) = Kot aldığı noktadan SAÇAK seviyesine kadar olan mesafe!",
    lawRef: "PAİY m.4", splPage: null, pdfPage: null,
    sources: ["Planlı Alanlar İmar Yönetmeliği", "SPL 1019 Mevzuat Analizi"],
    verifiedAt: "2026-12-10", verifyStatus: "verified", knowledge_id: "k_ch3_gabari_yencok", groupId: "k_ch3_gabari_yencok", pastPattern: true, origin: "batch_2"
  },
  {
    id: "b2_58", ch: 3, subtopic: "Yapı Ruhsatı ve İskân (Yapı Kullanma)", diff: "zor", type: "vaka",
    q: "10.03.2020 tarihinde yapı ruhsatı alan müteahhit M, 15.05.2021 tarihinde inşaata fiilen başlamış ancak finansal sorunlar nedeniyle binayı 5 yıllık süre içinde tamamlayamamıştır. M, 5 yıllık süre dolmadan önce ruhsat yenileme başvurusunda bulunmuştur. 3194 sayılı Kanun m.29 ve PAİY uyarınca ruhsat yenilemeye ilişkin aşağıdakilerden hangisi doğrudur?",
    opts: [
      "5 yıl dolmadan başvuruda ruhsat en çok 2 kez 5'er yıl harçsız yenilenebilir.",
      "Yapı ruhsatı hiçbir şartta yenilenemez; 5 yıl dolunca bina derhâl yıkılır.",
      "Ruhsat yalnızca 1 kez ve en fazla 1 yıl süreyle uzatılabilir.",
      "Ruhsat yenilemesinde binanın başlangıçtaki ruhsat harcının iki katı tutarında ceza harcı alınır.",
      "2 yıl içinde başlandığı için 5 yıllık bitirme süresi kendiliğinden 10 yıla uzar, yenileme gerekmez."
    ],
    ans: 0,
    exp: "3194 m.29 ve PAİY m.54/6 uyarınca 2 yıl içinde başlanan ancak 5 yıl içinde bitirilemeyen yapılarda 5 yıllık süre içinde yapılan başvuru üzerine ruhsat yenilenebilir (güncel düzenlemede en çok 2 kez 5'er yıl süreyle); kısmen yapılan kısımlar kazanılmış hak sayılır ve yenilemede yeniden ruhsat harcı alınmaz.",
    wrongExps: [
      null,
      "5 yıllık süre içinde ruhsat yenileme imkânı vardır, doğrudan yıkım uygulanmaz.",
      "Yenileme 1 yıl değil 5'er yıllık dönemler hâlinde (en çok 2 kez) yapılır.",
      "Süresi içinde yapılan ruhsat yenilemesinde iki katı harç alınmaz, harç muafiyeti vardır.",
      "5 yıllık bitirme süresi kendiliğinden 10 yıla uzamaz; mutlaka ruhsat yenilemesi gerekir."
    ],
    tip: "Ruhsat yenileme (m.29): 5 yıl içinde başvur → harçsız yenileme (en çok 2 kez 5'er yıl)!",
    lawRef: "3194 sayılı İmar Kanunu m.29; PAİY m.54", splPage: null, pdfPage: null,
    sources: ["3194 sayılı İmar Kanunu", "Planlı Alanlar İmar Yönetmeliği"],
    verifiedAt: "2026-12-10", verifyStatus: "verified", knowledge_id: "k_ch3_ruhsat_yenileme", groupId: "k_ch3_ruhsat_yenileme", pastPattern: false, origin: "batch_2"
  },
  {
    id: "b2_59", ch: 3, subtopic: "Yapı Ruhsatı ve İskân (Yapı Kullanma)", diff: "orta", type: "mevzuat",
    q: "3194 sayılı İmar Kanunu m.26 uyarınca kamu kurum ve kuruluşlarınca yapılacak veya yaptırılacak yapılara yapı ruhsatı verilmesine ilişkin özel düzenleme aşağıdakilerden hangisidir?",
    opts: [
      "Kamu yapıları her türlü imar planı ve ruhsat yükümlülüğünden tamamen muaftır.",
      "Plana uygun olmak ve fenni mesuliyetin kurumca üstlenilmesi kaydıyla avan projeye göre ruhsat verilir.",
      "Kamu yapılarında mutlaka özel yapı denetim kuruluşu ile sözleşme imzalanması zorunludur.",
      "Kamu yapıları yalnızca Cumhurbaşkanı kararı ile ruhsatlandırılabilir.",
      "Kamu yapıları için sadece belediye meclisinin sözlü izni yeterlidir."
    ],
    ans: 1,
    exp: "3194 sayılı Kanun m.26 uyarınca kamu kurum ve kuruluşlarınca yapılacak veya yaptırılacak yapılara; imar planlarında o maksada tahsis edilmiş olmak, plan ve mevzuata aykırı olmamak üzere mimari, statik, tesisat ve her türlü fenni mesuliyetin bu kamu kurum ve kuruluşlarınca üstlenilmesi ve mülkiyetin belgelenmesi kaydıyla avan projeye göre ruhsat verilir.",
    wrongExps: [
      "Kamu yapıları da kural olarak plan ve ruhsata tabidir (sadece güvenlik/TSK gizli yapıları istisnadır).",
      null,
      "m.26 kamu yapıları 4708 sayılı Yapı Denetimi Kanunu kapsamı dışındadır; fenni mesuliyeti kamu kurumu üstlenir.",
      "Ruhsat merci yine ilgili belediye veya valiliktir, Cumhurbaşkanı değildir.",
      "Sözlü izinle yapı yapılamaz; avan projeye göre yazılı yapı ruhsatı düzenlenir."
    ],
    tip: "m.26 Kamu Yapıları: Fenni mesuliyet kamu kurumunda (4708 dışı) + mülkiyet belgesi + AVAN PROJEYE göre ruhsat!",
    lawRef: "3194 sayılı İmar Kanunu m.26", splPage: null, pdfPage: null,
    sources: ["3194 sayılı İmar Kanunu", "SPL 1019 Mevzuat Analizi"],
    verifiedAt: "2026-12-10", verifyStatus: "verified", knowledge_id: "k_ch3_kamu_yapilari", groupId: "k_ch3_kamu_yapilari", pastPattern: true, origin: "batch_2"
  },
  {
    id: "b2_60", ch: 3, subtopic: "Yapı Ruhsatı ve İskân (Yapı Kullanma)", diff: "zor", type: "olumsuz",
    q: "Planlı Alanlar İmar Yönetmeliği (PAİY) kapsamında taban alanı hesabına dâhil edilmeyen alanlar hakkında aşağıdakilerden hangisi yanlıştır?",
    opts: [
      "Tamamen toprağın altında kalan ve yola/komşu parsele tecavüz etmeyen bodrum katlar taban alanına dâhil edilmez.",
      "Bahçede yapılan açık otopark alanları taban alanına dâhil edilmez.",
      "Bina girişindeki üstü açık merdiven ve engelli rampaları taban alanına dâhil edilmez.",
      "Binanın zemin katındaki tüm kapalı ticari dükkân ve konut odaları taban alanına dâhil edilmez.",
      "Zorunlu olarak yapılan yangın merdivenleri taban alanına dâhil edilmez."
    ],
    ans: 3,
    exp: "PAİY m.4 ve m.5 uyarınca binanın zemin katındaki kapalı kullanım alanları (dükkân, konut odası vb.) doğrudan taban alanının kendisini oluşturur ve taban alanına dâhildir. Buna karşılık toprağın altında kalan bodrumlar, açık otoparklar, açık giriş merdiveni/engelli rampası ve zorunlu yangın merdivenleri taban alanına dâhil edilmez.",
    wrongExps: [
      "Toprak altında kalan bodrum katlar (çekme/kot şartlarına uyarak) taban alanına dâhil edilmez.",
      "Açık otoparklar yapı tabanı sayılmadığından taban alanına dâhil edilmez.",
      "Üstü açık giriş merdiveni ve engelli rampası taban alanı haricidir.",
      null,
      "Zorunlu yangın merdivenleri PAİY gereği taban alanına dâhil edilmez."
    ],
    tip: "Taban alanı = Bahçede yapılan eklenti/yapılar dâhil binanın zemine oturan brüt alanı; zemin kat kapalı alanları elbette DÂHİLDİR!",
    lawRef: "PAİY m.4-5", splPage: null, pdfPage: null,
    sources: ["Planlı Alanlar İmar Yönetmeliği", "SPL 1019 Mevzuat Analizi"],
    verifiedAt: "2026-12-10", verifyStatus: "verified", knowledge_id: "k_ch3_taban_alani", groupId: "k_ch3_taban_alani", pastPattern: false, origin: "batch_2"
  },
  {
    id: "b2_61", ch: 3, subtopic: "İmar Cezaları ve Yıkım", diff: "kolay", type: "sure",
    q: "3194 sayılı İmar Kanunu m.32 uyarınca ruhsatsız veya ruhsat ve eklerine aykırı olduğu tespit edilerek mühürlenen bir yapının sahibi, yapıyı ruhsata uygun hâle getirmek veya ruhsat almak için mühürleme tarihinden itibaren en çok ne kadar süreye sahiptir?",
    opts: [
      "7 gün",
      "15 gün",
      "1 ay",
      "2 ay",
      "3 ay"
    ],
    ans: 2,
    exp: "3194 sayılı İmar Kanunu m.32 uyarınca yapı tatil zaptıyla mühürlenerek durdurulan yapının sahibi, mühürleme tarihinden itibaren en çok 1 ay içinde yapısını ruhsata uygun hâle getirerek veya ruhsat alarak belediyeden/valilikten mührün kaldırılmasını isteyebilir.",
    wrongExps: [
      "7 gün, mühürleme işleminin tapu müdürlüğüne beyanlar hanesine işlenmek üzere bildirilme süresidir.",
      "15 gün değil en çok 1 ay süre tanınır.",
      null,
      "2 ay, 1 aylık süre sonunda idarenin yıkım kararı almaması hâlinde Bakanlık müdahalesi için aranan süredir.",
      "3 ay, m.32'de yapı sahibine verilen uygunlaştırma süresi değildir."
    ],
    tip: "m.32 süre zinciri: 7 gün tapu beyanı → 1 AY yapı sahibine süre → 2 ay yıkım kararı / 6 ay yıkım yapılmazsa Bakanlık yıkar!",
    lawRef: "3194 sayılı İmar Kanunu m.32", splPage: null, pdfPage: null,
    sources: ["3194 sayılı İmar Kanunu", "SPL 1019 Mevzuat Analizi"],
    verifiedAt: "2026-12-10", verifyStatus: "verified", knowledge_id: "k_ch3_m32_1ay", groupId: "k_ch3_m32_1ay", pastPattern: true, origin: "batch_2"
  },
  {
    id: "b2_62", ch: 3, subtopic: "İmar Cezaları ve Yıkım", diff: "zor", type: "merci",
    q: "3194 sayılı İmar Kanunu m.32 uyarınca ruhsatsız bir yapı hakkında 1 aylık süre dolmasına rağmen belediye encümenince 2 ay içinde yıkım kararı alınmaz veya yıkım kararı alınmasına rağmen 6 ay içinde yıkım gerçekleştirilmezse hangi merci yıkımı gerçekleştirir ve yıkım masrafı nasıl tahsil edilir?",
    opts: [
      "Valilik yıkar; masraf yalnızca yapı sahibinden %20 fazlasıyla tahsil edilir.",
      "Büyükşehir belediyesi yıkar; masraf Hazine tarafından karşılanır.",
      "İçişleri Bakanlığı yıkar; masraf %50 fazlasıyla ilçe belediyesinden tahsil edilir.",
      "ÇŞİDB yıkar; yıkım masrafı %100 fazlasıyla ilgili belediyeden tahsil edilir.",
      "Cumhuriyet Başsavcılığı yıkar; masraf ilgili idarenin bütçesinden %25 fazlasıyla kesilir."
    ],
    ans: 3,
    exp: "3194 sayılı İmar Kanunu m.32'nin güncel hükmüne göre 2 ay içinde yıkım kararı alınmayan veya 6 ay içinde yıkılmayan yapılar Çevre, Şehircilik ve İklim Değişikliği Bakanlığı tarafından yıkılır veya yıktırılır; yıkım masrafı %100 fazlasıyla ilgili idareden (İller Bankası payından kesilerek vb.) tahsil edilir.",
    wrongExps: [
      "Yıkım yetkisi valilikte değil ÇŞİDB'dedir ve masraf %20 değil %100 fazlasıyla idareden tahsil edilir.",
      "Bakanlığın ikame yıkım yetkisinde masraf Hazinece üstlenilmez.",
      "Yetkili bakanlık İçişleri değil Çevre, Şehircilik ve İklim Değişikliği Bakanlığıdır; oran da %50 değil %100'dür.",
      null,
      "Yıkım idari bir işlemdir, Cumhuriyet Başsavcılığı tarafından yürütülmez."
    ],
    tip: "m.32 Bakanlık ikame yıkımı: 2 ayda karar yok VEYA 6 ayda yıkım yok → ÇŞİDB yıkar, masrafı %100 FAZLASIYLA idareden tahsil eder!",
    lawRef: "3194 sayılı İmar Kanunu m.32", splPage: null, pdfPage: null,
    sources: ["3194 sayılı İmar Kanunu", "SPL 1019 Mevzuat Analizi"],
    verifiedAt: "2026-12-10", verifyStatus: "verified", knowledge_id: "k_ch3_m32_bakanlik_yikim", groupId: "k_ch3_m32_bakanlik_yikim", pastPattern: true, origin: "batch_2"
  },
  {
    id: "b2_63", ch: 3, subtopic: "İmar Cezaları ve Yıkım", diff: "orta", type: "sure",
    q: "3194 sayılı İmar Kanunu m.32 ve m.42 uyarınca; (1) mühürleme işleminin tapu müdürlüğüne beyanlar hanesine işlenmek üzere bildirilme süresi ile (2) idari para cezalarının belediye encümeni veya il idare kurulunca verilme süresi sırasıyla nedir?",
    opts: [
      "3 gün — 15 iş günü",
      "15 gün — 30 iş günü",
      "10 gün — 7 iş günü",
      "5 gün — 15 gün",
      "7 gün — 10 iş günü"
    ],
    ans: 4,
    exp: "3194 sayılı İmar Kanunu m.32 gereğince yapı tatil zaptı ve mühürleme işlemi en geç 7 gün içinde tapu müdürlüğüne beyanlar hanesine işlenmek üzere bildirilir. m.42 gereğince idari para cezaları ise tespite müteakip 10 iş günü içinde belediye encümeni veya il idare kurulunca verilir.",
    wrongExps: [
      "Tapu bildirimi 3 gün değil 7 gün, para cezası süresi 15 iş günü değil 10 iş günüdür.",
      "15 gün ve 30 iş günü süreleri yanlıştır.",
      "Süreler karışık ve hatalıdır; 7 gün tapu, 10 iş günü encümen ceza süresidir.",
      "5 gün ve 15 gün m.32 ve m.42 süreleri değildir.",
      null
    ],
    tip: "İmar ceza süreleri: Mühürleme → tapuya 7 GÜN (m.32) | İdari para cezası → encümen 10 İŞ GÜNÜ (m.42)!",
    lawRef: "3194 sayılı İmar Kanunu m.32, 42", splPage: null, pdfPage: null,
    sources: ["3194 sayılı İmar Kanunu", "SPL 1019 Mevzuat Analizi"],
    verifiedAt: "2026-12-10", verifyStatus: "verified", knowledge_id: "k_ch3_m32_m42_sure", groupId: "k_ch3_m32_m42_sure", pastPattern: true, origin: "batch_2"
  },
  {
    id: "b2_64", ch: 3, subtopic: "İmar Cezaları ve Yıkım", diff: "zor", type: "oran",
    q: "3194 sayılı İmar Kanunu m.42 uyarınca temel idari para cezasına uygulanacak artırım oranları bakımından; (1) yapının tamamen ruhsatsız olması, (2) yapının can ve mal emniyetini tehdit etmesi ve (3) yapının yapılaşmaya yasak alanda yapılması hâllerindeki artırım yüzdeleri sırasıyla aşağıdakilerden hangisidir?",
    opts: [
      "%180 — %100 — %80",
      "%100 — %180 — %80",
      "%180 — %80 — %100",
      "%150 — %100 — %60",
      "%200 — %100 — %50"
    ],
    ans: 0,
    exp: "3194 sayılı İmar Kanunu m.42/2-c uyarınca temel para cezasına; yapının ruhsatsız olması hâlinde %180, can ve mal emniyetini tehdit etmesi hâlinde %100, imar mevzuatı veya özel kanunlarla yapılaşmaya yasak alanda yapılması hâlinde ise %80 oranında artırım uygulanır.",
    wrongExps: [
      null,
      "%180 ruhsatsız yapı, %100 can ve mal güvenliği tehdidi oranıdır; yerleri ters verilmiştir.",
      "Can ve mal güvenliği tehdidi %100, yapılaşmaya yasak alan %80'dir.",
      "%150 ve %60 oranları m.42/2-c'de bu bentler için öngörülen oranlar değildir.",
      "%200 ve %50 oranları yanlıştır."
    ],
    tip: "m.42 artırım üçlüsü: Ruhsatsız = %180 | Can-mal güvenliği tehdidi = %100 | Yapılaşmaya yasak alan = %80!",
    lawRef: "3194 sayılı İmar Kanunu m.42/2-c", splPage: null, pdfPage: null,
    sources: ["3194 sayılı İmar Kanunu", "SPL 1019 Mevzuat Analizi"],
    verifiedAt: "2026-12-10", verifyStatus: "verified", knowledge_id: "k_ch3_m42_artirim", groupId: "k_ch3_m42_artirim", pastPattern: true, origin: "batch_2"
  },
  {
    id: "b2_65", ch: 3, subtopic: "İmar Cezaları ve Yıkım", diff: "zor", type: "mevzuat",
    q: "3194 sayılı İmar Kanunu m.42'nin güncel hükmüne göre, yapı ruhsatı bulunmayan (ruhsatsız) bir yapıya hazır beton döktüğü tespit edilen hazır beton firmasına uygulanacak idari para cezası tutarı ne kadardır?",
    opts: [
      "100.000 TL",
      "500.000 TL",
      "250.000 TL",
      "1.000.000 TL",
      "50.000 TL"
    ],
    ans: 1,
    exp: "3194 sayılı İmar Kanunu m.42'ye eklenen güncel düzenleme uyarınca yapı ruhsatı bulunmayan yapılara hazır beton döken firmalara 500.000 TL idari para cezası uygulanır.",
    wrongExps: [
      "100.000 TL değil, güncel mevzuatta 500.000 TL öngörülmüştür.",
      null,
      "250.000 TL hatalı tutardır.",
      "1.000.000 TL, III-62.3 değerleme kuruluşu asgari sermaye tutarıdır; hazır beton cezası 500.000 TL'dir.",
      "50.000 TL, 4708 sayılı Yapı Denetimi Kanunu'ndaki asgari idari para cezasıdır."
    ],
    tip: "Ruhsatsız yapıya hazır beton dökme cezası: 500.000 TL (3194 m.42 güncel)!",
    lawRef: "3194 sayılı İmar Kanunu m.42", splPage: null, pdfPage: null,
    sources: ["3194 sayılı İmar Kanunu", "SPL 1019 Mevzuat Analizi"],
    verifiedAt: "2026-12-10", verifyStatus: "verified", knowledge_id: "k_ch3_hazir_beton_ceza", groupId: "k_ch3_hazir_beton_ceza", pastPattern: false, origin: "batch_2"
  },
  {
    id: "b2_66", ch: 3, subtopic: "İmar Cezaları ve Yıkım", diff: "zor", type: "vaka",
    q: "Ruhsata aykırı imalat nedeniyle hakkında m.32 uyarınca mühürleme ve m.42 uyarınca henüz tahsil edilmemiş idari para cezası tesis edilen malik X, 1 aylık yasal süre içinde aykırılığı gidererek yapıyı ruhsatına uygun hâle getirmiştir. 3194 sayılı Kanun m.42 uyarınca bu durumun hukuki sonucu nedir?",
    opts: [
      "Yapı mührü kaldırılsa bile tahsil edilmemiş idari para cezası faiziyle birlikte tahsil edilir.",
      "Tahsil edilmemiş para cezasının yalnızca %50'si terkin edilir, kalan yarısı ödenir.",
      "Mühür kaldırılır ve henüz tahsil edilmemiş olan idari para cezası ilgili idarece iptal edilir.",
      "Encümen yeni bir karar alarak para cezasını hapis cezasına dönüştürür.",
      "Aykırılık giderildiği için parseldeki yapı ruhsatı 5 yıl süreyle askıya alınır."
    ],
    ans: 2,
    exp: "3194 sayılı İmar Kanunu m.42/2-ç uyarınca ruhsata aykırılığın m.32'de öngörülen 1 aylık süre içinde giderilerek yapının ruhsata uygun hâle getirilmesi durumunda yapı mührü kaldırılır ve henüz tahsil edilmemiş olan idari para cezası ilgili idarece kaldırılır (tahsil edilmiş olanlar iade edilmez).",
    wrongExps: [
      "1 ay içinde aykırılık giderildiğinde henüz tahsil edilmemiş ceza tahsil edilmez, kaldırılır.",
      "Kanunda %50 kısmi terkin değil, tahsil edilmemiş cezanın tamamen kaldırılması öngörülür.",
      null,
      "Encümenin idari para cezasını hapis cezasına dönüştürme yetkisi yoktur.",
      "Ruhsata uygun hâle getirilen yapının ruhsatı 5 yıl askıya alınmaz, aksine mühür kaldırılır."
    ],
    tip: "m.32'de 1 ay içinde aykırılık giderilirse mühür kalkar ve yıkım düşer; m.42 cezası için tahsil edilip edilmeme durumu kritiktir.",
    lawRef: "3194 sayılı İmar Kanunu m.32, 42", splPage: null, pdfPage: null,
    sources: ["3194 sayılı İmar Kanunu", "SPL 1019 Mevzuat Analizi"],
    verifiedAt: "2026-12-10", verifyStatus: "verified", knowledge_id: "k_ch3_m42_giderme", groupId: "k_ch3_m42_giderme", pastPattern: false, origin: "batch_2"
  },
  {
    id: "b2_67", ch: 3, subtopic: "İmar Cezaları ve Yıkım", diff: "orta", type: "merci",
    q: "3194 sayılı İmar Kanunu m.32 ve m.42 uyarınca belediye ve mücavir alan sınırları içinde ruhsatsız yapılar hakkında yıkım kararı ve idari para cezası vermeye yetkili organ aşağıdakilerden hangisidir?",
    opts: [
      "Belediye Meclisi",
      "Belediye İmar Müdürü",
      "İdare Mahkemesi",
      "Belediye Encümeni",
      "Tapu Müdürü"
    ],
    ans: 3,
    exp: "3194 sayılı İmar Kanunu m.32 ve m.42 uyarınca belediye ve mücavir alan sınırları içinde yıkım kararı ve idari para cezası verme yetkisi Belediye Encümenine (bu sınırlar dışında İl İdare Kuruluna) aittir.",
    wrongExps: [
      "Belediye meclisi normatif/plan kararları alır; bireysel yıkım ve para cezası yetkisi encümendedir.",
      "İmar müdürlüğü tespit ve mühürleme (yapı tatil zaptı) yapar, yıkım ve para cezası kararı alamaz.",
      "İdare mahkemesi ceza veren merci değil, verilen encümen kararına karşı açılan davaya bakan yargı merciidir.",
      null,
      "Tapu müdürü yalnızca m.32 bildirimini beyanlar hanesine işler."
    ],
    tip: "Belediye içinde: Plan = MECLİS | İfraz, Tevhit, Parselasyon, Yıkım (m.32), Para Cezası (m.42) = ENCÜMEN!",
    lawRef: "3194 sayılı İmar Kanunu m.32, 42", splPage: null, pdfPage: null,
    sources: ["3194 sayılı İmar Kanunu", "SPL 1019 Mevzuat Analizi"],
    verifiedAt: "2026-12-10", verifyStatus: "verified", knowledge_id: "k_ch3_ceza_merci", groupId: "k_ch3_ceza_merci", pastPattern: true, origin: "batch_2"
  },
  {
    id: "b2_68", ch: 3, subtopic: "İmar Cezaları ve Yıkım", diff: "zor", type: "coklu",
    q: "3194 sayılı İmar Kanunu m.42 uyarınca idari para cezalarının uygulanabileceği muhataplar ve sorumluluk esaslarına ilişkin aşağıdaki ifadelerden hangileri doğrudur?\nI. Ruhsatsız veya ruhsata aykırı yapı yapan yapı sahibi hakkında para cezası uygulanır.\nII. Aykırı yapıyı inşa eden yapı müteahhidi hakkında da para cezası uygulanır.\nIII. Aykırılığı 6 iş günü içinde idareye bildirmeyen fenni mesul hakkında da para cezası uygulanır.",
    opts: [
      "Yalnız I",
      "I ve II",
      "I ve III",
      "II ve III",
      "I, II ve III"
    ],
    ans: 4,
    exp: "3194 sayılı İmar Kanunu m.42/2 uyarınca idari para cezaları; ruhsat alınmaksızın veya ruhsata aykırı yapı yapan yapı sahibine, yapı müteahhidine ve aykırılığı 6 iş günü içinde idareye bildirmeyen ilgili fenni mesullere ayrı ayrı uygulanır.",
    wrongExps: [
      "Yapı müteahhidi ve bildirim görevini ihmal eden fenni mesul de m.42 muhatabıdır.",
      "III. öncüldeki fenni mesul sorumluluğu da m.42/2'de açıkça düzenlenmiştir.",
      "II. öncüldeki yapı müteahhidi de m.42/2 kapsamındadır.",
      "I. öncüldeki yapı sahibi temel muhataptır.",
      null
    ],
    tip: "m.42 ceza muhatapları: Yapı sahibi + Yapı müteahhidi + 6 iş gününde bildirmeyen fenni mesul!",
    lawRef: "3194 sayılı İmar Kanunu m.42/2", splPage: null, pdfPage: null,
    sources: ["3194 sayılı İmar Kanunu", "SPL 1019 Mevzuat Analizi"],
    verifiedAt: "2026-12-10", verifyStatus: "verified", knowledge_id: "k_ch3_m42_muhatap", groupId: "k_ch3_m42_muhatap", pastPattern: false, origin: "batch_2"
  },

  // ==================== BÖLÜM 7: 5216 SAYILI BÜYÜKŞEHİR BELEDİYESİ KANUNU ====================
  {
    id: "b2_69", ch: 7, subtopic: "Kuruluş Şartları ve Sınırlar", diff: "kolay", type: "mevzuat",
    q: "5216 sayılı Büyükşehir Belediyesi Kanunu m.4-5 uyarınca bir il belediyesinin büyükşehir belediyesine dönüştürülmesi için gereken asgari toplam nüfus, kuruluş aracı ve büyükşehir belediyesinin sınırları aşağıdakilerden hangisinde doğru verilmiştir?",
    opts: [
      "Toplam nüfusu 750.000'den fazla iller — Kanunla kurulur — Sınırı il mülki sınırıdır.",
      "Toplam nüfusu 500.000'den fazla iller — Cumhurbaşkanı kararıyla kurulur — Sınırı 50 km yarıçaplı alandır.",
      "Toplam nüfusu 750.000'den fazla iller — Cumhurbaşkanı kararıyla kurulur — Sınırı merkez ilçe sınırıdır.",
      "Toplam nüfusu 1.000.000'dan fazla iller — Kanunla kurulur — Sınırı il mülki sınırıdır.",
      "Toplam nüfusu 750.000'den fazla iller — Bakanlar Kurulu kararıyla kurulur — Sınırı mücavir alan sınırıdır."
    ],
    ans: 0,
    exp: "5216 sayılı Büyükşehir Belediyesi Kanunu m.4 ve m.5 (6360 sayılı Kanun ile değişik) uyarınca toplam nüfusu 750.000'den fazla olan illerin il belediyeleri kanunla büyükşehir belediyesine dönüştürülebilir ve büyükşehir belediyelerinin sınırları il mülki sınırlarıdır.",
    wrongExps: [
      null,
      "Nüfus eşiği 500.000 değil 750.000, kuruluş aracı kanundur ve sınır il mülki sınırıdır.",
      "Büyükşehir belediyesi Cumhurbaşkanı kararıyla değil kanunla kurulur ve sınırı tüm il mülki sınırıdır.",
      "Nüfus eşiği 1.000.000 değil 750.000'dir.",
      "Kuruluş aracı kanundur ve sınırı mücavir alan değil il mülki sınırıdır."
    ],
    tip: "Büyükşehir (5216 m.4-5): >750.000 nüfus + KANUNLA kuruluş + İL MÜLKİ SINIRI (30 büyükşehir)!",
    lawRef: "5216 sayılı Büyükşehir Belediyesi Kanunu m.4-5", splPage: null, pdfPage: null,
    sources: ["5216 sayılı Büyükşehir Belediyesi Kanunu", "SPL 1019 Mevzuat Analizi"],
    verifiedAt: "2026-12-10", verifyStatus: "verified", knowledge_id: "k_ch7_kurulus_sinir", groupId: "k_ch7_kurulus_sinir", pastPattern: true, origin: "batch_2"
  },
  {
    id: "b2_70", ch: 7, subtopic: "Kuruluş Şartları ve Sınırlar", diff: "orta", type: "mevzuat",
    q: "Büyükşehir belediyesi bulunan illerde 6360 sayılı Kanun ile il özel idarelerinin tüzel kişiliği kaldırılarak, merkezi idarenin ildeki yatırım ve koordinasyon görevlerini yürütmek üzere valilik bünyesinde kurulan birim aşağıdakilerden hangisidir?",
    opts: [
      "İl İmar ve Şehircilik Konseyi",
      "Yatırım İzleme ve Koordinasyon Başkanlığı (YİKOB)",
      "Büyükşehir Altyapı Genel Sekreterliği",
      "Bölgesel Kalkınma ve Planlama İdaresi",
      "İl Mahalli İdareler Birliği"
    ],
    ans: 1,
    exp: "6360 sayılı Kanun ile büyükşehir belediyesi bulunan 30 ilde il özel idareleri kaldırılmış; bakanlıkların ve diğer merkezi idare kuruluşlarının ildeki yatırım, yapım, bakım, onarım ve koordinasyon işlerini yürütmek üzere valiliklere bağlı Yatırım İzleme ve Koordinasyon Başkanlığı (YİKOB) kurulmuştur.",
    wrongExps: [
      "Böyle bir idari birim büyükşehir mevzuatında yer almamaktadır.",
      null,
      "Genel sekreterlik büyükşehir belediyesinin iç idari organıdır, valilik bünyesinde değildir.",
      "Kalkınma ajansları bölgesel düzeyde faaliyet gösterir, il özel idaresinin yerini alan valilik birimi değildir.",
      "İl mahalli idareler birliği kaldırılan il özel idaresinin yerine kurulan yapı değildir."
    ],
    tip: "30 Büyükşehirde İl Özel İdaresi YOK → yerine valilik bünyesinde YİKOB (Yatırım İzleme ve Koordinasyon Başkanlığı) var!",
    lawRef: "6360 sayılı Kanun; 3152 sayılı Kanun m.28/A", splPage: null, pdfPage: null,
    sources: ["6360 sayılı Kanun", "5216 sayılı Büyükşehir Belediyesi Kanunu"],
    verifiedAt: "2026-12-10", verifyStatus: "verified", knowledge_id: "k_ch7_yikob", groupId: "k_ch7_yikob", pastPattern: true, origin: "batch_2"
  },
  {
    id: "b2_71", ch: 7, subtopic: "Büyükşehir ve İlçe Belediyesi Yetki Paylaşımı", diff: "orta", type: "sure",
    q: "5216 sayılı Büyükşehir Belediyesi Kanunu m.7/b ve m.14 uyarınca; (1) nazım imar planının yürürlüğe girmesinden itibaren ilçe belediyesi kaç yıl içinde uygulama imar planını yapmazsa büyükşehir belediyesi bu planı yapmaya yetkilidir ve (2) ilçe belediye meclislerinin imara ilişkin kararları büyükşehir belediye meclisince kaç ay içinde görüşülmezse onaylanmış sayılır?",
    opts: [
      "6 ay içinde yapmazsa — 1 ay içinde görüşülmezse",
      "2 yıl içinde yapmazsa — 6 ay içinde görüşülmezse",
      "1 yıl içinde yapmazsa — 3 ay içinde görüşülmezse",
      "1 yıl içinde yapmazsa — 1 ay içinde görüşülmezse",
      "3 yıl içinde yapmazsa — 3 ay içinde görüşülmezse"
    ],
    ans: 2,
    exp: "5216 sayılı Kanun m.7/b uyarınca nazım imar planının yürürlüğe girdiği tarihten itibaren 1 yıl içinde uygulama imar planlarını yapmayan ilçe belediyelerinin uygulama imar planlarını büyükşehir belediyesi yapmaya yetkilidir. m.14 uyarınca ilçe belediye meclisi imar kararları 3 ay içinde büyükşehir meclisince görüşülmezse onaylanmış sayılır.",
    wrongExps: [
      "İlçeye tanınan süre 6 ay değil 1 yıl, büyükşehir inceleme süresi 1 ay değil 3 aydır.",
      "İlçeye tanınan süre 2 yıl değil 1 yıl, büyükşehir inceleme süresi 6 ay değil 3 aydır.",
      null,
      "Büyükşehir belediye meclisinin ilçe imar kararlarını görüşme süresi 1 ay değil 3 aydır.",
      "İlçeye tanınan süre 3 yıl değil 1 yıldır."
    ],
    tip: "5216 İmar Süreleri: İlçe 1 YILDA 1/1.000 yapmazsa Büyükşehir yapar | İlçe imar kararı 3 AYDA görüşülmezse onaylanmış sayılır!",
    lawRef: "5216 sayılı Büyükşehir Belediyesi Kanunu m.7/b, m.14", splPage: null, pdfPage: null,
    sources: ["5216 sayılı Büyükşehir Belediyesi Kanunu", "SPL 1019 Mevzuat Analizi"],
    verifiedAt: "2026-12-10", verifyStatus: "verified", knowledge_id: "k_ch7_imar_sureler", groupId: "k_ch7_imar_sureler", pastPattern: true, origin: "batch_2"
  },
  {
    id: "b2_72", ch: 7, subtopic: "Büyükşehir ve İlçe Belediyesi Yetki Paylaşımı", diff: "zor", type: "karsilastirma",
    q: "5216 sayılı Büyükşehir Belediyesi Kanunu m.7 uyarınca büyükşehir belediyesi ile ilçe belediyeleri arasındaki görev ve yetki dağılımına ilişkin aşağıdakilerden hangisi doğrudur?",
    opts: [
      "1/1.000 ölçekli uygulama imar planlarını hazırlamak büyükşehir belediyesinin, 1/5.000 nazım imar planını onaylamak ilçe belediyesinin görevidir.",
      "2. ve 3. sınıf gayrisıhhi müesseseleri ruhsatlandırmak büyükşehir belediyesinin, 1. sınıf gayrisıhhi müesseseleri ruhsatlandırmak ilçe belediyesinin görevidir.",
      "Katı atıkların kaynakta toplanıp aktarma istasyonuna taşınması büyükşehir belediyesinin, depolanması ve bertarafı ilçe belediyesinin görevidir.",
      "Nazım imar planı ve 1. sınıf GSM ruhsatı büyükşehirde; 1/1.000 uygulama planı ve 2.-3. sınıf GSM ilçe belediyesindedir.",
      "İtfaiye, toptancı halleri ve mezbahalar ilçe belediyelerinin münhasır yetki alanındadır."
    ],
    ans: 3,
    exp: "5216 m.7 uyarınca büyükşehir belediyesi 1/5.000-1/25.000 nazım imar planlarını yapar/onaylar, ilçe 1/1.000 uygulama planlarını aynen veya değiştirerek onaylar; ayrıca 1. sınıf GSM, toptancı halleri, mezbaha, itfaiye ve katı atık bertaraf/depolamayı yürütür. İlçe belediyesi ise 1/1.000 uygulama imar planını hazırlar, sıhhi işyerleri ile 2. ve 3. sınıf GSM'leri ruhsatlandırır ve katı atıkları kaynakta toplayıp aktarma istasyonuna taşır.",
    wrongExps: [
      "Plan yetkileri ters verilmiştir; nazım plan büyükşehirin, uygulama planı yapımı ilçenindir.",
      "GSM sınıfları ters verilmiştir; 1. sınıf GSM büyükşehirin, 2. ve 3. sınıf GSM ilçenindir.",
      "Katı atık görevleri ters verilmiştir; toplama/taşıma ilçenin, depolama/bertaraf büyükşehirindir.",
      null,
      "İtfaiye, toptancı halleri ve mezbahalar ilçe değil büyükşehir belediyesinin görevidir."
    ],
    tip: "Büyükşehir = 1/5000-25000 Nazım + 1. sınıf GSM + İtfaiye + Hal/Mezbaha + Bertaraf | İlçe = 1/1000 Uygulama + Sıhhi & 2-3. sınıf GSM + Toplama!",
    lawRef: "5216 sayılı Büyükşehir Belediyesi Kanunu m.7", splPage: null, pdfPage: null,
    sources: ["5216 sayılı Büyükşehir Belediyesi Kanunu", "SPL 1019 Mevzuat Analizi"],
    verifiedAt: "2026-12-10", verifyStatus: "verified", knowledge_id: "k_ch7_gorev_paylasimi", groupId: "k_ch7_gorev_paylasimi", pastPattern: true, origin: "batch_2"
  },
  {
    id: "b2_73", ch: 7, subtopic: "Büyükşehir ve İlçe Belediyesi Yetki Paylaşımı", diff: "zor", type: "olumsuz",
    q: "5216 sayılı Büyükşehir Belediyesi Kanunu'nda büyükşehir belediye meclisi ve başkana ilişkin düzenlemeler hakkında aşağıdakilerden hangisi yanlıştır?",
    opts: [
      "İlçe belediye başkanları, büyükşehir belediye meclisinin doğal üyesidir.",
      "Büyükşehir belediye meclisi her ayın ikinci haftası toplanır.",
      "Büyükşehir belediye başkanı, hukuka aykırı gördüğü meclis kararlarını 7 gün içinde gerekçesini belirterek meclise iade edebilir.",
      "Büyükşehir belediye meclisine her ilçe belediye meclisinden üyelerinin 1/5'i oranında üye katılır.",
      "İlçe belediye başkanları, büyükşehir belediye başkanının yokluğunda büyükşehir belediye başkan vekili olarak görevlendirilebilir."
    ],
    ans: 4,
    exp: "5216 sayılı Kanun m.17/2 uyarınca ilçe belediye başkanları büyükşehir belediye meclisinin doğal üyesi olmalarına karşın büyükşehir belediye başkan vekili olamazlar. Diğer seçeneklerdeki meclis oluşumu (ilçe meclislerinin 1/5'i), her ayın ikinci haftası toplanma ve 7 gün içinde iade kuralları doğrudur.",
    wrongExps: [
      "5216 m.12 gereği ilçe belediye başkanları büyükşehir belediye meclisinin doğal üyesidir.",
      "5216 m.13 uyarınca büyükşehir meclisi her ayın ikinci haftası toplanır (5393'te ilk hafta).",
      "5216 m.14 uyarınca büyükşehir başkanının karar iade süresi 7 gündür (5393'te 5 gün).",
      "2972 s.K. ve 5216 m.12 uyarınca her ilçe meclisi üyelerinin 1/5'i büyükşehir meclisine katılır.",
      null
    ],
    tip: "5216 Meclis Tuzakları: 2. hafta toplanır + 7 gün iade + ilçe başkanları doğal üye AMA BÜYÜKŞEHİR BAŞKAN VEKİLİ OLAMAZ!",
    lawRef: "5216 sayılı Büyükşehir Belediyesi Kanunu m.12-14, 17", splPage: null, pdfPage: null,
    sources: ["5216 sayılı Büyükşehir Belediyesi Kanunu", "SPL 1019 Mevzuat Analizi"],
    verifiedAt: "2026-12-10", verifyStatus: "verified", knowledge_id: "k_ch7_meclis_baskan", groupId: "k_ch7_meclis_baskan", pastPattern: true, origin: "batch_2"
  },
  {
    id: "b2_74", ch: 7, subtopic: "Büyükşehir ve İlçe Belediyesi Yetki Paylaşımı", diff: "orta", type: "vaka",
    q: "Büyükşehir belediyesi, imar denetim yetkisi kapsamında bir ilçe belediyesi sınırlarında ruhsatsız ve imara aykırı bir yapı tespit ederek aykırılığın giderilmesini ilçe belediyesinden istemiştir. İlçe belediyesi belirlenen sürede gerekli işlemi yapmamıştır. 5216 sayılı Kanun m.11 uyarınca eksiklik kaç ay içinde giderilmezse büyükşehir belediyesi 3194 sayılı Kanun'un 32. ve 42. maddelerindeki yetkileri doğrudan kullanabilir?",
    opts: [
      "3 ay",
      "1 ay",
      "15 gün",
      "6 ay",
      "1 yıl"
    ],
    ans: 0,
    exp: "5216 sayılı Büyükşehir Belediyesi Kanunu m.11 uyarınca büyükşehir belediyesi, ilçe belediyelerinin imar uygulamalarını denetlemeye yetkilidir; tespit edilen eksiklik ve aykırılıkların giderilmesi için ilgili belediyeye en fazla 3 ay süre verir. Bu süre içinde giderilmezse büyükşehir belediyesi 3194 m.32 (yıkım) ve m.42 (para cezası) yetkilerini doğrudan kullanır.",
    wrongExps: [
      null,
      "1 ay, 3194 m.32'de yapı sahibine verilen süredir; 5216 m.11'de ilçe belediyesine verilen süre 3 aydır.",
      "15 gün, büyükşehirin imar denetiminde ilçe belediyesinden istediği bilgi ve belgelerin verilme süresidir.",
      "6 ay, 3194 m.32'de yıkım kararının uygulanmaması hâlinde Bakanlık müdahalesi süresidir.",
      "1 yıl, ilçenin nazım plandan sonra uygulama imar planını yapma süresidir."
    ],
    tip: "5216 m.11 İmar Denetimi: Bilgi-belge verme 15 GÜN | Eksiklik/kaçak yapı giderilmezse 3 AY sonra Büyükşehir m.32 & m.42 yetkisini kullanır!",
    lawRef: "5216 sayılı Büyükşehir Belediyesi Kanunu m.11", splPage: null, pdfPage: null,
    sources: ["5216 sayılı Büyükşehir Belediyesi Kanunu", "SPL 1019 Mevzuat Analizi"],
    verifiedAt: "2026-12-10", verifyStatus: "verified", knowledge_id: "k_ch7_imar_denetim", groupId: "k_ch7_imar_denetim", pastPattern: false, origin: "batch_2"
  },
  {
    id: "b2_75", ch: 7, subtopic: "UKOME ve AYKOME", diff: "orta", type: "merci",
    q: "5216 sayılı Büyükşehir Belediyesi Kanunu m.8 ve m.9 uyarınca büyükşehir belediyesi bünyesinde kurulan Altyapı Koordinasyon Merkezi (AYKOME) ile Ulaşım Koordinasyon Merkezi (UKOME) tarafından alınan kararlar hangi makamın onayı ile yürürlüğe girer?",
    opts: [
      "İçişleri Bakanı",
      "Büyükşehir Belediye Başkanı",
      "Büyükşehir Belediye Meclisi",
      "Vali",
      "Ulaştırma ve Altyapı Bakanı"
    ],
    ans: 1,
    exp: "5216 sayılı Büyükşehir Belediyesi Kanunu m.8 (AYKOME) ve m.9 (UKOME) uyarınca her iki koordinasyon merkezi de Büyükşehir Belediye Başkanı veya görevlendireceği kişinin başkanlığında toplanır ve alınan kararlar Büyükşehir Belediye Başkanının onayı ile yürürlüğe girer.",
    wrongExps: [
      "İçişleri Bakanı UKOME veya AYKOME kararlarının onay merci değildir.",
      null,
      "Kararlar büyükşehir belediye meclisinin değil Büyükşehir Belediye Başkanının onayıyla yürürlüğe girer.",
      "Vali bu merkezlerin karar onay merci değildir.",
      "Ulaştırma ve Altyapı Bakanlığı temsilcisi UKOME üyesidir, ancak onay makamı Büyükşehir Belediye Başkanıdır."
    ],
    tip: "Hem UKOME (m.9) hem AYKOME (m.8) kararları → BÜYÜKŞEHİR BELEDİYE BAŞKANININ ONUYLA yürürlüğe girer!",
    lawRef: "5216 sayılı Büyükşehir Belediyesi Kanunu m.8-9", splPage: null, pdfPage: null,
    sources: ["5216 sayılı Büyükşehir Belediyesi Kanunu", "SPL 1019 Mevzuat Analizi"],
    verifiedAt: "2026-12-10", verifyStatus: "verified", knowledge_id: "k_ch7_ukome_aykome_onay", groupId: "k_ch7_ukome_aykome_onay", pastPattern: true, origin: "batch_2"
  },
  {
    id: "b2_76", ch: 7, subtopic: "UKOME ve AYKOME", diff: "zor", type: "oncul",
    q: "5216 sayılı Büyükşehir Belediyesi Kanunu m.8-9'da düzenlenen AYKOME ve UKOME'nin görev ve bağlayıcılığına ilişkin aşağıdakilerden hangileri doğrudur?\nI. AYKOME, büyükşehir içindeki kamu kurum ve kuruluşları ile özel kuruluşların altyapı kazı ruhsatlarını verir ve ortak harcamalara katılım paylarını belirler.\nII. UKOME, büyükşehir içindeki kara, deniz, su, göl ve demiryolu üzerindeki her türlü taşımacılık hizmetlerinin koordinasyonunu sağlar.\nIII. AYKOME ve UKOME kararları büyükşehir belediyesi, tüm ilçe belediyeleri ve ilgili diğer kamu kurum ve kuruluşlarını bağlar.",
    opts: [
      "Yalnız I",
      "I ve II",
      "II ve III",
      "I, II ve III",
      "Yalnız III"
    ],
    ans: 3,
    exp: "5216 sayılı Kanun m.8 uyarınca AYKOME altyapı hizmetlerini koordine eder, kazı ruhsatlarını verir ve ortak harcama paylarını belirler (I doğru). m.9 uyarınca UKOME kara, deniz, su, göl ve demiryolu üzerindeki her türlü taşımacılık hizmetlerini koordine eder (II doğru). Her iki kurulun başkan onaylı kararları büyükşehir, ilçe belediyeleri ve ilgili tüm kamu kurumlarını bağlar (III doğru).",
    wrongExps: [
      "II ve III. öncüller de 5216 m.8-9 gereğince doğrudur.",
      "III. öncüldeki bağlayıcılık kuralı da 5216 m.8 ve m.9'da açıkça yer almaktadır.",
      "I. öncüldeki AYKOME görev tanımı da doğrudur.",
      null,
      "I ve II. öncüller de Kanundaki açık görev tanımlarıdır."
    ],
    tip: "AYKOME = Altyapı + Kazı ruhsatı | UKOME = Kara/deniz/su/göl/demiryolu ulaşım koordinasyonu | İkisi de tüm belediye ve kamu kurumlarını BAĞLAR!",
    lawRef: "5216 sayılı Büyükşehir Belediyesi Kanunu m.8-9", splPage: null, pdfPage: null,
    sources: ["5216 sayılı Büyükşehir Belediyesi Kanunu", "SPL 1019 Mevzuat Analizi"],
    verifiedAt: "2026-12-10", verifyStatus: "verified", knowledge_id: "k_ch7_ukome_aykome_gorev", groupId: "k_ch7_ukome_aykome_gorev", pastPattern: false, origin: "batch_2"
  }
];
