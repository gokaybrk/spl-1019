// SPL 1019 Pilot Soru Bankası — 56 Özgün, Çok Kaynaklı ve Bağımsız Doğrulanmış Soru
// MKT: 30.06.2026 | Doğrulama Tarihi: 2026-12-06 | Tüm 17 Bölüm & 11 Soru Türü
const QUESTIONS_PILOT = [
  // ==================== BÖLÜM 1: III-62.3 TEBLİĞİ ====================
  {
    id: "p1", ch: 1, subtopic: "Bağımsızlık ve Yasaklar", diff: "orta", type: "sure",
    q: "III-62.3 sayılı Tebliğ uyarınca gayrimenkul değerleme uzmanları, değerleme hizmeti verdikleri ortaklıklarda ve bunların iştiraklerinde hizmetin tamamlanmasından itibaren en az ne kadar süre geçmedikçe her ne unvanla olursa olsun görev alamazlar?",
    opts: ["2 yıl", "1 yıl", "3 yıl", "5 yıl", "6 ay"],
    ans: 0,
    exp: "III-62.3 sayılı Tebliğ uyarınca değerleme uzmanları, değerleme hizmeti verdikleri ortaklıklarda ve iştiraklerinde aradan 2 yıl geçmedikçe herhangi bir unvanla görev alamazlar.",
    wrongExps: [null, "1 yıl bekleme süresi yetersizdir; Tebliğ 2 yıllık soğuma süresi öngörür.", "3 yıl değil, 2 yıl geçmesi gerekir.", "5 yıl bağımsızlık yasağı süresi değildir; arşiv/saklama süreleriyle karıştırılmamalıdır.", "6 ay, TDUB üyeliğinin geçici askıya alınma üst sınırıdır."],
    tip: "Değerleme uzmanının hizmet verdiği şirkette görev alma yasağı: 2 yıl.",
    lawRef: "III-62.3 sayılı Tebliğ", splPage: null, pdfPage: null,
    sources: ["III-62.3 sayılı SPK Tebliği", "Finansed 2017-2 & 2022-1 Sınav Analizi (Stil)"],
    verifiedAt: "2026-12-06", verifyStatus: "verified", groupId: "ch1_g2", pastPattern: true, origin: "pilot_2026"
  },
  {
    id: "p2", ch: 1, subtopic: "Yetkilendirme ve Kuruluş Şartları", diff: "kolay", type: "olumsuz",
    q: "III-62.3 sayılı Tebliğ kapsamında Kurul listesine alınmak üzere başvuracak gayrimenkul değerleme kuruluşlarının taşıması gereken şartlar hakkında aşağıdakilerden hangisi yanlıştır?",
    opts: [
      "Anonim şirket şeklinde kurulmuş olmaları gerekir.",
      "Hisse senetlerinin tamamının hamiline yazılı olması gerekir.",
      "Ticaret unvanlarında 'gayrimenkul değerleme' veya 'taşınmaz değerleme' ibaresi yer almalıdır.",
      "Asgari ödenmiş sermayelerinin tamamının nakit karşılığı çıkarılmış olması şarttır.",
      "Esas sözleşmelerinin Türk Ticaret Kanunu hükümlerine uygun olması gerekir."
    ],
    ans: 1,
    exp: "III-62.3 sayılı Tebliğ m.4 uyarınca gayrimenkul değerleme kuruluşlarının paylarının tamamının NAMA yazılı olması zorunludur; hamiline yazılı pay çıkarılamaz.",
    wrongExps: ["Anonim şirket olma şartı doğrudur.", null, "Unvanda 'gayrimenkul değerleme' veya 'taşınmaz değerleme' ibaresi zorunludur.", "Asgari ödenmiş sermayenin nakit karşılığı ödenmiş olması gerekir.", "Esas sözleşmenin TTK ve Tebliğ hükümlerine uygunluğu şarttır."],
    tip: "Değerleme şirketlerinde paylar istisnasız NAMA yazılıdır; hamiline yazılı pay tuzağı sık sorulur.",
    lawRef: "III-62.3 sayılı Tebliğ m.4", splPage: null, pdfPage: null,
    sources: ["III-62.3 sayılı SPK Tebliği", "Finansed 2019-2 Sınav Analizi (Stil)"],
    verifiedAt: "2026-12-06", verifyStatus: "verified", groupId: "ch1_g1", pastPattern: true, origin: "pilot_2026"
  },
  {
    id: "p3", ch: 1, subtopic: "Raporlama, Sır Saklama ve Denetim", diff: "orta", type: "istisna",
    q: "III-62.3 sayılı Tebliğ uyarınca değerleme uzmanlarının sır saklama yükümlülüğüne rağmen, değerleme işine ilişkin bilgilerin üçüncü kişilere açıklanabileceği istisnai hâller arasında aşağıdakilerden hangisi yer almaz?",
    opts: [
      "Müşterinin bilgi paylaşımına ilişkin açık onayının veya talebinin bulunması",
      "Mevzuat uyarınca yetkili kamu kurum ve kuruluşlarınca bilgi talep edilmesi",
      "İlgili meslek odaları veya birliklerce mesleki amaçlarla bilgi istenmesi",
      "Taşınmazla ilgilenen potansiyel alıcı bir tüzel kişinin yazılı başvuruda bulunması",
      "Sermaye Piyasası Kurulu tarafından denetim kapsamında bilgi talep edilmesi"
    ],
    ans: 3,
    exp: "Sır saklama yükümlülüğü; müşterinin açık onayı/talebi, yetkili kamu kuruluşlarının talebi veya meslek odaları/birliklerce mesleki amaçla talep edilmesi hâllerinde istisnaya tabidir. Potansiyel alıcı üçüncü bir tüzel kişinin talebi tek başına sır saklama istisnası değildir.",
    wrongExps: ["Müşterinin açık onayı istisna kapsamındadır.", "Yetkili kamu kurumlarının talebi istisna kapsamındadır.", "Meslek odaları ve Birliğin mesleki amaçlı talebi istisnadır.", null, "SPK yetkili kamu otoritesi olarak her türlü bilgiyi talep edebilir."],
    tip: "Sır saklama görevden ayrıldıktan sonra da sürer; potansiyel alıcı/üçüncü kişi talebi istisna değildir.",
    lawRef: "III-62.3 sayılı Tebliğ", splPage: null, pdfPage: null,
    sources: ["III-62.3 sayılı SPK Tebliği", "Finansed 2019-2 Sınav Analizi (Stil)"],
    verifiedAt: "2026-12-06", verifyStatus: "verified", groupId: "ch1_g4", pastPattern: true, origin: "pilot_2026"
  },
  {
    id: "p4", ch: 1, subtopic: "Bağımsızlık ve Yasaklar", diff: "orta", type: "olumsuz",
    q: "Gayrimenkul değerleme hizmeti karşılığında alınacak ücrete ilişkin aşağıdaki ifadelerden hangisi yanlıştır?",
    opts: [
      "Değerleme ücreti, değerleme kuruluşu ile müşteri arasında sözleşmeyle belirlenir.",
      "Değerleme ücretinin ödenmesi herhangi bir şarta bağlanamaz.",
      "Değerleme ücreti, önceden kararlaştırılmış bir değer tahminine endekslenemez.",
      "Değerleme ücreti, değerleme işleminin tamamlanmasından sonra belirlenemez.",
      "Değerleme ücreti, raporda takdir edilecek piyasa değerinin belirli bir yüzdesi olarak kararlaştırılabilir."
    ],
    ans: 4,
    exp: "Değerleme ücreti takdir edilecek değerin yüzdesine veya sonuca bağlanamaz; bu durum bağımsızlığı ortadan kaldıran hâllerdendir.",
    wrongExps: ["Ücret taraflar arasında (asgari tarife hükümleri saklı kalmak kaydıyla) sözleşmeyle belirlenir.", "Ücretin ödenmesi şarta bağlanamaz.", "Önceden kararlaştırılmış değer tahminine bağlanamaz.", "İşlem tamamlandıktan sonra ücret belirlenmesi bağımsızlığı zedeler.", null],
    tip: "Ücret ne şarta, ne değer tahminine, ne de takdir edilen değerin yüzdesine bağlanabilir!",
    lawRef: "III-62.3 sayılı Tebliğ", splPage: null, pdfPage: null,
    sources: ["III-62.3 sayılı SPK Tebliği", "Finansed 2022-1 Sınav Analizi (Stil)"],
    verifiedAt: "2026-12-06", verifyStatus: "verified", groupId: "ch1_g3", pastPattern: true, origin: "pilot_2026"
  },

  // ==================== BÖLÜM 2: TÜRK MEDENİ KANUNU ====================
  {
    id: "p5", ch: 2, subtopic: "Sınırlı Ayni Haklar (İrtifak, Rehin, Yük)", diff: "kolay", type: "sure",
    q: "4721 sayılı Türk Medeni Kanunu uyarınca bağımsız ve sürekli nitelikteki bir üst hakkının, sahibinin istemi üzerine tapu kütüğüne ayrı bir taşınmaz olarak kaydedilebilmesi için en az kaç yıl süreyle kurulmuş olması gerekir?",
    opts: ["30 yıl", "10 yıl", "20 yıl", "49 yıl", "100 yıl"],
    ans: 0,
    exp: "TMK m.826/3 uyarınca üst hakkı, belirsiz süreli veya en az 30 yıl için kurulmuşsa sürekli nitelik taşır ve bağımsız olması hâlinde tapu kütüğüne taşınmaz olarak kaydedilebilir. Üst hakkı en çok 100 yıl için kurulabilir (m.836).",
    wrongExps: [null, "10 yıl, olağan kazandırıcı zamanaşımı ve taşınmaz satış vaadi şerh süresidir.", "20 yıl, olağanüstü kazandırıcı zamanaşımı süresidir.", "49 yıl kamu taşınmazı irtifak uygulamalarında sık görülse de TMK süreklilik alt sınırı 30 yıldır.", "100 yıl üst hakkının kurulabileceği azami (en fazla) süredir, asgari süre değil."],
    tip: "Üst hakkı: En az 30 yıl = sürekli (tapuya taşınmaz kaydedilir); En fazla 100 yıl = azami süre.",
    lawRef: "4721 sayılı TMK m.826, m.836", splPage: null, pdfPage: null,
    sources: ["4721 sayılı TMK", "Finansed 2022-1 Sınav Analizi (Stil)"],
    verifiedAt: "2026-12-06", verifyStatus: "verified", groupId: "ch2_g3", pastPattern: true, origin: "pilot_2026"
  },
  {
    id: "p6", ch: 2, subtopic: "Taşınmaz Mülkiyeti ve Kazanımı", diff: "kolay", type: "sure",
    q: "4721 sayılı Türk Medeni Kanunu'na göre geçerli bir hukuki sebep olmaksızın tapu kütüğüne malik olarak yazılan kişi, taşınmaz üzerindeki zilyetliğini davasız, aralıksız ve iyiniyetle kaç yıl sürdürürse mülkiyet hakkına itiraz edilemez?",
    opts: ["5 yıl", "10 yıl", "15 yıl", "20 yıl", "30 yıl"],
    ans: 1,
    exp: "TMK m.712 uyarınca olağan kazandırıcı zamanaşımı süresi 10 yıldır. Tapuya kayıtlı olmayan taşınmazlarda uygulanan olağanüstü zamanaşımı süresi ise 20 yıldır (TMK m.713).",
    wrongExps: ["5 yıl taşınır mallarda kazandırıcı zamanaşımı süresidir.", null, "15 yıl TMK kazandırıcı zamanaşımı süresi değildir.", "20 yıl tapusuz taşınmazlarda olağanüstü zamanaşımı süresidir.", "30 yıl üst hakkı süreklilik alt sınırıdır."],
    tip: "Tapuda kayıtlı + iyiniyetli = 10 yıl (Olağan). Tapusuz = 20 yıl (Olağanüstü).",
    lawRef: "4721 sayılı TMK m.712", splPage: null, pdfPage: null,
    sources: ["4721 sayılı TMK", "Finansed 2019-2 & 2020-1 Sınav Analizi (Stil)"],
    verifiedAt: "2026-12-06", verifyStatus: "verified", groupId: "ch2_g1", pastPattern: true, origin: "pilot_2026"
  },
  {
    id: "p7", ch: 2, subtopic: "Sınırlı Ayni Haklar (İrtifak, Rehin, Yük)", diff: "orta", type: "karsilastirma",
    q: "4721 sayılı Türk Medeni Kanunu'nda düzenlenen irtifak hakları karşılaştırıldığında, aksi kararlaştırılmadıkça başkasına devredilebilen ve mirasçılara geçebilen irtifak hakkı aşağıdakilerden hangisidir?",
    opts: [
      "İntifa hakkı",
      "Oturma (sükna) hakkı",
      "Bağımsız üst hakkı",
      "Sadece malikin şahsına bağlı geçit hakkı",
      "Kişiye sıkı sıkıya bağlı kullanım hakkı"
    ],
    ans: 2,
    exp: "TMK m.826/2 uyarınca üst hakkı, aksi kararlaştırılmış olmadıkça devredilebilir ve mirasçılara geçer (kaynak hakkı da aksine anlaşma yoksa devredilebilir). Buna karşılık intifa ve oturma (sükna) hakları hak sahibinin şahsına bağlıdır; mirasçılara geçmez.",
    wrongExps: ["İntifa hakkı hak sahibinin ölümüyle sona erer, mirasçılara geçmez.", "Oturma (sükna) hakkı başkasına devredilemez ve mirasçılara geçmez (TMK m.823).", null, "Şahsa bağlı dar irtifaklar kural olarak devredilemez.", "Kişiye sıkı sıkıya bağlı haklar miras yoluyla geçmez."],
    tip: "İntifa & Oturma = Düzenli kişiye bağlı (mirasla geçmez). Üst & Kaynak = Düzensiz (aksi yoksa devredilir/mirasla geçer).",
    lawRef: "4721 sayılı TMK m.823, m.826, m.837", splPage: null, pdfPage: null,
    sources: ["4721 sayılı TMK", "Finansed 2017-2 & 2022-1 Sınav Analizi (Stil)"],
    verifiedAt: "2026-12-06", verifyStatus: "verified", groupId: "ch2_g3", pastPattern: true, origin: "pilot_2026"
  },
  {
    id: "p8", ch: 2, subtopic: "Zilyetlik ve Tapu Sicili", diff: "orta", type: "karsilastirma",
    q: "Tapu kütüğüne şerh edilmiş bir kira sözleşmesine sahip olan kiracı (B), taşınmaz malikinin daha sonra üçüncü kişi (D) lehine kurduğu ve kira hakkına zarar veren üst hakkının terkinini dava yoluyla talep ettiğinde, şerhin hangi etkisine dayanmaktadır?",
    opts: [
      "Kurucu tescil etkisi",
      "Açıklayıcı beyan etkisi",
      "Eşyaya bağlı borç etkisi",
      "Şerhin munzam etkisi",
      "Tasarruf yetkisi kısıtlaması etkisi"
    ],
    ans: 3,
    exp: "Şerh edilen kira sözleşmesinin taşınmazı sonradan satın alan yeni malike karşı ileri sürülebilmesi 'eşyaya bağlı borç etkisi', sonradan kurulan ve şerh sahibinin hakkına zarar veren ayni hakların terkinini isteyebilmesi ise 'şerhin munzam etkisi' olarak adlandırılır.",
    wrongExps: ["Kurucu etki ayni hakların tescilinde söz konusudur.", "Beyanlar hanesi bildirici niteliktedir, şerh değildir.", "Eşyaya bağlı borç etkisi yeni malike karşı kira sözleşmesini ileri sürmektir.", null, "Tasarruf yetkisi kısıtlaması ayrı bir şerh türüdür (TMK m.1010)."],
    tip: "Yeni malike karşı ileri sürme = Eşyaya bağlı borç etkisi; sonradan kurulan zararlı ayni hakkı terkin ettirme = Munzam etki.",
    lawRef: "4721 sayılı TMK m.1009", splPage: null, pdfPage: null,
    sources: ["4721 sayılı TMK", "Finansed 2017-2 Sınav Analizi (Stil)"],
    verifiedAt: "2026-12-06", verifyStatus: "verified", groupId: "ch2_g4", pastPattern: true, origin: "pilot_2026"
  },
  {
    id: "p9", ch: 2, subtopic: "Paylı ve Elbirliği Mülkiyet", diff: "zor", type: "oncul",
    q: "4721 sayılı Türk Medeni Kanunu m.692 uyarınca paylı mülkiyette aşağıdaki işlemlerden hangileri, oybirliğiyle aksi kararlaştırılmış olmadıkça bütün paydaşların kabulüne (oybirliğine) bağlıdır?\nI. Paylı malın özgülendiği amacın değiştirilmesi\nII. Olağan koruma ölçüsünü aşan yapı işlerine girişilmesi\nIII. Paylı malın tamamı üzerinde tasarruf işlemlerinin yapılması",
    opts: ["Yalnız I", "I ve II", "I ve III", "II ve III", "I, II ve III"],
    ans: 4,
    exp: "TMK m.692 (Olağanüstü yönetim işleri ve tasarruflar) uyarınca her üç işlem de oybirliğiyle aksi kararlaştırılmadıkça bütün paydaşların kabulüne (oybirliğine) bağlıdır.",
    wrongExps: ["II ve III de oybirliği gerektirir.", "III. öncül (tamamı üzerinde tasarruf) de oybirliğine tabidir.", "II. öncül (olağanı aşan yapı işleri) de oybirliğine tabidir.", "I. öncül (özgülenme amacının değiştirilmesi) de oybirliğine tabidir.", null],
    tip: "Paylı mülkiyette: Olağan = her paydaş; Önemli = pay+paydaş çoğunluğu; Olağanüstü (amaç değişikliği, aşan yapı, tamamında tasarruf) = OYBİRLİĞİ.",
    lawRef: "4721 sayılı TMK m.692", splPage: null, pdfPage: null,
    sources: ["4721 sayılı TMK", "Finansed 2019-2 Sınav Analizi (Stil)"],
    verifiedAt: "2026-12-06", verifyStatus: "verified", groupId: "ch2_g2", pastPattern: true, origin: "pilot_2026"
  },
  {
    id: "p10", ch: 2, subtopic: "Sınırlı Ayni Haklar (İrtifak, Rehin, Yük)", diff: "orta", type: "sure",
    q: "4721 sayılı Türk Medeni Kanunu m.894 uyarınca satıcıların, mirasçıların ve diğer elbirliği ortaklarının kanuni ipotek haklarının geçerli şekilde tescil edilebilmesi için mülkiyetin naklini izleyen en geç ne kadar süre içinde tapu kütüğüne tescil edilmiş olması gerekir?",
    opts: ["3 ay", "1 ay", "6 ay", "1 yıl", "30 gün"],
    ans: 0,
    exp: "TMK m.894 uyarınca satıcıların, mirasçıların ve diğer elbirliği ortaklarının kanuni ipotek haklarının mülkiyetin naklini izleyen 3 ay içinde tapu kütüğüne tescil edilmiş olması gerekir. Yapı alacaklısı ipoteğinde ise yüklenilen işin tamamlanmasından itibaren 3 ay içinde tescil gerekir (m.895).",
    wrongExps: [null, "1 ay değil, 3 aydır.", "6 ay değil, 3 aydır.", "1 yıl değil, 3 aydır.", "30 gün değil, 3 aydır."],
    tip: "Kanuni ipotek tescil süresi (satıcı, mirasçı, yapı alacaklısı) = 3 ay! Ayrıca kanuni ipotekten önceden feragat edilemez.",
    lawRef: "4721 sayılı TMK m.893-895", splPage: null, pdfPage: null,
    sources: ["4721 sayılı TMK", "Finansed 2022-1 Sınav Analizi (Stil)"],
    verifiedAt: "2026-12-06", verifyStatus: "verified", groupId: "ch2_g3", pastPattern: true, origin: "pilot_2026"
  },

  // ==================== BÖLÜM 3: İMAR KANUNU (3194) ====================
  {
    id: "p11", ch: 3, subtopic: "Parselasyon ve DOP/DOPO (m.18)", diff: "orta", type: "hesaplama",
    q: "3194 sayılı İmar Kanunu m.18 uyarınca yapılan bir arazi ve arsa düzenlemesinde, düzenleme sınırı içinde kalan kadastral parsellerin toplam yüzölçümü 80.000 m², imar planı gereği dağıtıma konu imar parsellerinin toplam yüzölçümü ise 56.000 m²'dir. Bu düzenlemede Düzenleme Ortaklık Payı Oranı (DOPO) yüzde kaçtır?",
    opts: ["%25", "%30", "%35", "%40", "%45"],
    ans: 1,
    exp: "DOP = Katılım Kütlesi − Dağıtım Kütlesi = 80.000 − 56.000 = 24.000 m². DOPO = DOP / Katılım Kütlesi = 24.000 / 80.000 = 0,30 = %30. (Kanuni üst sınır %45'tir.)",
    wrongExps: ["20.000 / 80.000 olsaydı %25 olurdu.", null, "28.000 / 80.000 olsaydı %35 olurdu.", "32.000 / 80.000 olsaydı %40 olurdu.", "%45 kanuni azami DOPO üst sınırıdır; bu sorudaki sonuç %30'dur."],
    tip: "DOPO = (Katılım − Dağıtım) / Katılım. Güncel 3194 m.18 üst sınırı %45'tir (eskiden %40 idi).",
    lawRef: "3194 sayılı İmar Kanunu m.18", splPage: null, pdfPage: null,
    sources: ["3194 sayılı İmar Kanunu", "Finansed 2020-1 Sınav Analizi (Stil)"],
    verifiedAt: "2026-12-06", verifyStatus: "verified", groupId: "ch3_g2", pastPattern: true, origin: "pilot_2026"
  },
  {
    id: "p12", ch: 3, subtopic: "Mekânsal Planlama Kademeleri", diff: "kolay", type: "olumsuz",
    q: "Mekânsal Planlar Yapım Yönetmeliği uyarınca mekânsal planlama kademeleri arasında aşağıdakilerden hangisi yer almaz?",
    opts: [
      "Mekânsal strateji planı",
      "Çevre düzeni planı",
      "Parselasyon planı",
      "Nazım imar planı",
      "Uygulama imar planı"
    ],
    ans: 2,
    exp: "Mekânsal planlama kademeleri üstten alta: Mekânsal Strateji Planı -> Çevre Düzeni Planı -> İmar Planları (Nazım İmar Planı ve Uygulama İmar Planı) şeklindedir. Parselasyon planı (m.18 uygulaması) uygulama aracı olup mekânsal plan kademesi değildir.",
    wrongExps: ["Mekânsal strateji planı en üst kademedir.", "Çevre düzeni planı ikinci kademedir.", null, "Nazım imar planı imar planı kademesindedir.", "Uygulama imar planı en alt kademedir."],
    tip: "Kademe sırası: Mekânsal Strateji -> Çevre Düzeni -> Nazım İmar -> Uygulama İmar. Parselasyon ve Bölge planı mekânsal plan kademesi değildir.",
    lawRef: "Mekânsal Planlar Yapım Yönetmeliği m.6", splPage: null, pdfPage: null,
    sources: ["3194 sayılı İmar Kanunu & MPYY", "Finansed 2019-2 & 2020-1 Sınav Analizi (Stil)"],
    verifiedAt: "2026-12-06", verifyStatus: "verified", groupId: "ch3_g1", pastPattern: true, origin: "pilot_2026"
  },
  {
    id: "p13", ch: 3, subtopic: "Yapı Ruhsatı ve İskân (Yapı Kullanma)", diff: "kolay", type: "sure",
    q: "3194 sayılı İmar Kanunu m.29 uyarınca yapı ruhsatı tarihinden itibaren inşaata başlama süresi ile yapıyı bitirme süresi aşağıdakilerden hangisinde doğru verilmiştir?",
    opts: [
      "Başlama: 1 yıl — Bitirme: 3 yıl",
      "Başlama: 2 yıl — Bitirme: 3 yıl",
      "Başlama: 3 yıl — Bitirme: 5 yıl",
      "Başlama: 2 yıl — Bitirme: 5 yıl",
      "Başlama: 1 yıl — Bitirme: 5 yıl"
    ],
    ans: 3,
    exp: "3194 sayılı Kanun m.29 uyarınca yapıya başlama süresi ruhsat tarihinden itibaren 2 yıl, bitirme süresi ise ruhsat tarihinden itibaren 5 yıldır. 2 yıl içinde başlanmaz veya 5 yıl içinde bitirilip ruhsat yenilenmezse ruhsat hükümsüz sayılır.",
    wrongExps: ["Başlama 2 yıl, bitirme 5 yıldır.", "Bitirme süresi 3 yıl değil 5 yıldır.", "Başlama süresi 3 yıl değil 2 yıldır.", null, "Başlama süresi 1 yıl değil 2 yıldır."],
    tip: "İmar ruhsatı altın kural: 2 yılda BAŞLA, 5 yılda BİTİR!",
    lawRef: "3194 sayılı İmar Kanunu m.29", splPage: null, pdfPage: null,
    sources: ["3194 sayılı İmar Kanunu", "Finansed 2017-2 Sınav Analizi (Stil)"],
    verifiedAt: "2026-12-06", verifyStatus: "verified", groupId: "ch3_g3", pastPattern: true, origin: "pilot_2026"
  },
  {
    id: "p14", ch: 3, subtopic: "Parselasyon ve DOP/DOPO (m.18)", diff: "orta", type: "merci",
    q: "3194 sayılı İmar Kanunu m.19 uyarınca parselasyon planları belediye ve mücavir alan sınırları içinde hangi merciin onayı ile yürürlüğe girer ve kaç gün süreyle askıya çıkarılır?",
    opts: [
      "Belediye Encümeni — 1 ay",
      "Belediye Meclisi — 1 ay",
      "Belediye Encümeni — 15 gün",
      "Valilik (İl İdare Kurulu) — 1 ay",
      "Çevre, Şehircilik ve İklim Değişikliği Bakanlığı — 30 gün"
    ],
    ans: 0,
    exp: "3194 sayılı Kanun m.19 uyarınca parselasyon planları belediye ve mücavir alan içinde Belediye Encümeni (dışında İl İdare Kurulu) onayı ile yürürlüğe girer ve 1 ay süreyle ilgili idarede asılır.",
    wrongExps: [null, "İmar planlarını Belediye Meclisi onaylar; parselasyon planını Belediye Encümeni onaylar!", "Askı süresi 15 gün değil, 1 aydır.", "İl İdare Kurulu belediye ve mücavir alan DIŞINDA yetkilidir.", "Bakanlık istisnai hallerde devreye girer; olağan merci Encümendir."],
    tip: "ÇOK ÖNEMLİ AYRIM: İmar planı = Belediye MECLİSİ; Parselasyon planı = Belediye ENCÜMENİ (1 ay askı).",
    lawRef: "3194 sayılı İmar Kanunu m.19", splPage: null, pdfPage: null,
    sources: ["3194 sayılı İmar Kanunu", "Finansed 2022-1 Sınav Analizi (Stil)"],
    verifiedAt: "2026-12-06", verifyStatus: "verified", groupId: "ch3_g2", pastPattern: true, origin: "pilot_2026"
  },
  {
    id: "p15", ch: 3, subtopic: "Mekânsal Planlama Kademeleri", diff: "kolay", type: "sure",
    q: "3194 sayılı İmar Kanunu m.10 uyarınca belediyeler, imar planlarının yürürlüğe girmesinden itibaren en geç 3 ay içinde bu planı tatbik etmek üzere kaç yıllık imar programlarını hazırlarlar?",
    opts: ["3 yıllık", "5 yıllık", "2 yıllık", "10 yıllık", "4 yıllık"],
    ans: 1,
    exp: "3194 sayılı Kanun m.10 uyarınca belediyeler, imar planlarının yürürlüğe girmesinden en geç 3 ay içinde bu planı tatbik etmek üzere 5 yıllık imar programlarını hazırlarlar.",
    wrongExps: ["3 ay hazırlama süresidir; programın kapsadığı süre 5 yıldır.", null, "2 yıllık değil, 5 yıllıktır.", "10 yıllık değil, 5 yıllıktır.", "4 yıllık değil, 5 yıllıktır."],
    tip: "İmar programı şifresi: 3 AY içinde hazırla -> 5 YILLIK imar programı!",
    lawRef: "3194 sayılı İmar Kanunu m.10", splPage: null, pdfPage: null,
    sources: ["3194 sayılı İmar Kanunu", "Finansed 2022-1 Sınav Analizi (Stil)"],
    verifiedAt: "2026-12-06", verifyStatus: "verified", groupId: "ch3_g1", pastPattern: true, origin: "pilot_2026"
  },

  // ==================== BÖLÜM 4: İSKÂN KANUNU (5543) ====================
  {
    id: "p16", ch: 4, subtopic: "Hak Sahipliği ve Temlik Kısıtlamaları (10 Yıl)", diff: "kolay", type: "sure",
    q: "5543 sayılı İskân Kanunu m.21 uyarınca hak sahiplerine verilen taşınmaz malların temlik tarihinden itibaren satış, bağışlama, rehin ve haciz işlemlerine konu edilememesi için tapu kütüğüne konulan takyit (kısıtlama) süresi kaç yıldır?",
    opts: ["3 yıl", "5 yıl", "10 yıl", "15 yıl", "20 yıl"],
    ans: 2,
    exp: "5543 sayılı İskân Kanunu m.21 uyarınca bu Kanuna göre verilen taşınmaz mallar temlik tarihinden itibaren 10 yıl süre ile hiçbir suretle satılamaz, bağışlanamaz, terhin edilemez, tapu kütüğüne satış vaadi şerhi konulamaz ve haczedilemez.",
    wrongExps: ["3 yıl değildir.", "5 yıl değildir.", null, "15 yıl değildir.", "20 yıl değildir."],
    tip: "İskân Kanunu temlik yasağı (satılamaz/bağışlanamaz/haczedilemez) = 10 YIL! (2019 ve 2022'de soruldu).",
    lawRef: "5543 sayılı İskân Kanunu m.21", splPage: null, pdfPage: null,
    sources: ["5543 sayılı İskân Kanunu", "Finansed 2019-2 & 2022-1 Sınav Analizi (Stil)"],
    verifiedAt: "2026-12-06", verifyStatus: "verified", groupId: "ch4_g3", pastPattern: true, origin: "pilot_2026"
  },
  {
    id: "p17", ch: 4, subtopic: "Arazi/Arsa Temini ve Şartları", diff: "orta", type: "olumsuz",
    q: "5543 sayılı İskân Kanunu hükümlerine göre iskân amaçlı arsa ve arazi temini konusunda aşağıdaki ifadelerden hangisi yanlıştır?",
    opts: [
      "Devletin özel mülkiyetinde olup kamu hizmetine tahsis edilmemiş araziler kullanılabilir.",
      "Köy tüzel kişiliğine ait arazilerin iskân kapsamında kullanılmasında köy ihtiyar heyeti kararı aranır.",
      "Askeri yasak bölgeler ve güvenlik bölgeleri sınırları içinde kalan yerler iskân alanı olarak seçilemez.",
      "Köy tüzel kişiliğine ait arazilerin kıymet takdiri ilgili ilçe belediyesi tarafından yapılır.",
      "Tahsis amacı değiştirilerek Hazine adına tescil edilen orta malları iskân kapsamında kullanılabilir."
    ],
    ans: 3,
    exp: "5543 sayılı Kanun kapsamında köy tüzel kişiliğine ait arazi ve arsaların kıymet takdiri ilgili belediye tarafından değil, mahalli iskân komisyonu / Kamulaştırma Kanunu esaslarına göre ilgili komisyonca yapılır.",
    wrongExps: ["Kamu hizmetine tahsisli olmayan Hazine arazileri kullanılabilir.", "Köy ihtiyar heyeti kararıyla köy arazileri kullanılabilir.", "Askeri yasak ve güvenlik bölgeleri seçilemez.", null, "Tahsis amacı değiştirilip Hazineye tescil edilen orta malları kullanılabilir."],
    tip: "Köy arazisinde belediyenin kıymet takdiri yetkisi yoktur!",
    lawRef: "5543 sayılı İskân Kanunu m.9", splPage: null, pdfPage: null,
    sources: ["5543 sayılı İskân Kanunu", "Finansed 2022-1 Sınav Analizi (Stil)"],
    verifiedAt: "2026-12-06", verifyStatus: "verified", groupId: "ch4_g2", pastPattern: true, origin: "pilot_2026"
  },
  {
    id: "p18", ch: 4, subtopic: "Göçmen ve İskân Kavramları", diff: "orta", type: "merci",
    q: "5543 sayılı İskân Kanunu'na göre göçmen olarak kabul edilen kişilerin Türk vatandaşlığına alınmasına hangi merci karar verir?",
    opts: [
      "Cumhurbaşkanı",
      "İçişleri Bakanlığı",
      "Çevre, Şehircilik ve İklim Değişikliği Bakanlığı",
      "Valilik",
      "Göç İdaresi Başkanlığı"
    ],
    ans: 0,
    exp: "5543 sayılı İskân Kanunu m.8 uyarınca göçmen olarak kabul edilenler gerekli işlemler tamamlandıktan sonra Cumhurbaşkanı kararıyla Türk vatandaşlığına alınır (2018 değişikliği öncesi Bakanlar Kurulu idi).",
    wrongExps: [null, "İçişleri Bakanlığı vatandaşlık işlemlerini yürütür ancak göçmenlerin vatandaşlığa alınma kararı Cumhurbaşkanına aittir.", "İskân uygulamalarını yürütür, vatandaşlık kararı vermez.", "Valilik yerel idari mercidir.", "Göç İdaresi vatandaşlık kararı vermez."],
    tip: "2018 sonrası tüm 'Bakanlar Kurulu' yetkileri 'Cumhurbaşkanı'na geçmiştir. Göçmen vatandaşlığı = Cumhurbaşkanı!",
    lawRef: "5543 sayılı İskân Kanunu m.8", splPage: null, pdfPage: null,
    sources: ["5543 sayılı İskân Kanunu", "Finansed 2017-2 Sınav Analizi (Stil)"],
    verifiedAt: "2026-12-06", verifyStatus: "verified", groupId: "ch4_g1", pastPattern: true, origin: "pilot_2026"
  },

  // ==================== BÖLÜM 5: KAT MÜLKİYETİ KANUNU (634) ====================
  {
    id: "p19", ch: 5, subtopic: "Kat Malikleri Kurulu ve Çoğunluklar (4/5, 5/5)", diff: "kolay", type: "oran",
    q: "634 sayılı Kat Mülkiyeti Kanunu'na göre yönetim planının değiştirilebilmesi ile ana gayrimenkulün dış cephesinde değişik renkte boya veya badana yaptırılabilmesi için bütün kat maliklerinin en az hangi oranda oyu/yazılı rızası gerekir?",
    opts: ["1/2 (Salt çoğunluk)", "4/5", "2/3", "3/4", "5/5 (Oybirliği)"],
    ans: 1,
    exp: "634 sayılı KMK m.28 (yönetim planı değişikliği) ve m.19/2 (ortak yerlerde inşaat, onarım, tesis ve değişik renkte dış badana/boya) için bütün kat maliklerinin 4/5'inin oyu/yazılı rızası aranır.",
    wrongExps: ["Salt çoğunluk olağan kararlar içindir.", null, "2/3 KMK genel yönetim planı oranı değildir.", "3/4 KMK oranı değildir.", "Oybirliği (5/5) yeni bağımsız bölüm ilavesi veya temliki tasarruflar için aranır (m.44-45)."],
    tip: "KMK 4/5 kuralı: Yönetim planı değişikliği + ortak yerde inşaat/farklı renk dış boya = 4/5!",
    lawRef: "634 sayılı KMK m.19, m.28", splPage: null, pdfPage: null,
    sources: ["634 sayılı Kat Mülkiyeti Kanunu", "Finansed 2020-1 & 2022-1 Sınav Analizi (Stil)"],
    verifiedAt: "2026-12-06", verifyStatus: "verified", groupId: "ch5_g3", pastPattern: true, origin: "pilot_2026"
  },
  {
    id: "p20", ch: 5, subtopic: "Kat Malikleri Kurulu ve Çoğunluklar (4/5, 5/5)", diff: "kolay", type: "sure",
    q: "634 sayılı Kat Mülkiyeti Kanunu m.30 uyarınca kat malikleri kurulunun ilk toplantısında yeter sayı sağlanamadığı takdirde yapılacak ikinci toplantı, ilk toplantıdan en az kaç gün sonra ve en geç kaç gün içinde yapılır?",
    opts: [
      "En az 3 gün — En geç 10 gün",
      "En az 5 gün — En geç 15 gün",
      "En az 7 gün — En geç 15 gün",
      "En az 10 gün — En geç 30 gün",
      "En az 15 gün — En geç 30 gün"
    ],
    ans: 2,
    exp: "KMK m.30/2 uyarınca ilk toplantı ile ikinci toplantı arasında bırakılacak zaman 7 günden az olamaz ve ikinci toplantı en geç 15 gün içinde yapılır. İkinci toplantıda toplantı yeter sayısı aranmaz.",
    wrongExps: ["3–10 gün değildir.", "5–15 gün değildir.", null, "10–30 gün değildir.", "15 gün TDUB Genel Kurulu iki toplantı arası asgari süresidir; KMK'da 7–15 gündür!"],
    tip: "KMK 2. toplantı: En az 7 gün, en geç 15 gün! (TDUB GK en az 15 gün ile karıştırma).",
    lawRef: "634 sayılı KMK m.30", splPage: null, pdfPage: null,
    sources: ["634 sayılı Kat Mülkiyeti Kanunu", "Finansed 2022-1 Sınav Analizi (Stil)"],
    verifiedAt: "2026-12-06", verifyStatus: "verified", groupId: "ch5_g3", pastPattern: true, origin: "pilot_2026"
  },
  {
    id: "p21", ch: 5, subtopic: "Bağımsız Bölüm, Eklenti ve Ortak Yerler", diff: "kolay", type: "karsilastirma",
    q: "634 sayılı Kat Mülkiyeti Kanunu m.2 uyarınca, bir bağımsız bölümün dışında olup doğrudan doğruya o bağımsız bölüme tahsis edilmiş kömürlük, su deposu veya şahsi garaj gibi yerlere ne ad verilir?",
    opts: ["Ortak yer", "Ana yapı", "Bağımsız bölüm", "Eklenti", "Kat irtifakı"],
    ans: 3,
    exp: "KMK m.2/c uyarınca bir bağımsız bölümün dışında olup doğrudan doğruya o bölüme tahsis edilmiş yerlere 'eklenti' denir. Bütüne ana gayrimenkul, yalnız esas yapı kısmına ana yapı, bağımsız bölümler dışında kalıp ortaklaşa kullanılan yerlere ortak yer denir.",
    wrongExps: ["Ortak yerler tüm kat maliklerinin ortak kullanımına ayrılmıştır.", "Ana yapı yalnızca esas yapı kısmını ifade eder.", "Bağımsız bölüm ayrı ve başlı başına kullanılmaya elverişli bölümdür.", null, "Kat irtifakı yapılmakta olan yapı üzerindeki irtifak hakkıdır."],
    tip: "KMK temel tanımları: Bütün = Ana gayrimenkul | Esas yapı = Ana yapı | Dışında ama tek bölüme tahsisli = Eklenti.",
    lawRef: "634 sayılı KMK m.2, m.4", splPage: null, pdfPage: null,
    sources: ["634 sayılı Kat Mülkiyeti Kanunu", "Finansed 2019-2 & 2022-1 Sınav Analizi (Stil)"],
    verifiedAt: "2026-12-06", verifyStatus: "verified", groupId: "ch5_g1", pastPattern: true, origin: "pilot_2026"
  },
  {
    id: "p22", ch: 5, subtopic: "Kat İrtifakı ve Kat Mülkiyeti Kurulması", diff: "orta", type: "mevzuat",
    q: "634 sayılı Kat Mülkiyeti Kanunu'na göre henüz kadastrosu yapılmamış olan yerlerde kat mülkiyeti hangi deftere tescil edilerek kurulur?",
    opts: [
      "Kat mülkiyeti zabıt defterine",
      "Kat mülkiyeti kütüğüne",
      "Devre mülk siciline",
      "Belediye imar kütüğüne",
      "Kadastro tutanak defterine"
    ],
    ans: 0,
    exp: "Kadastrosu yapılmış yerlerde kat mülkiyeti 'kat mülkiyeti kütüğüne', henüz kadastrosu yapılmamış yerlerde ise 'kat mülkiyeti zabıt defterine' tescil ile kurulur.",
    wrongExps: [null, "Kat mülkiyeti kütüğü kadastrosu tamamlanmış yerlerde tutulur.", "Devre mülk sicili ayrı bir düzenlemedir.", "Belediyeler tapu tescili yapmaz.", "Kadastro tutanakları mülkiyet kütüğü yerine geçmez."],
    tip: "Kadastro VAR = Kat Mülkiyeti Kütüğü | Kadastro YOK = Kat Mülkiyeti ZABIT Defteri!",
    lawRef: "634 sayılı KMK m.11-13", splPage: null, pdfPage: null,
    sources: ["634 sayılı Kat Mülkiyeti Kanunu", "Finansed 2020-1 Sınav Analizi (Stil)"],
    verifiedAt: "2026-12-06", verifyStatus: "verified", groupId: "ch5_g2", pastPattern: true, origin: "pilot_2026"
  },

  // ==================== BÖLÜM 6: BELEDİYE KANUNU (5393) ====================
  {
    id: "p23", ch: 6, subtopic: "Kuruluş ve Sınır Tespiti (6 Ay)", diff: "kolay", type: "merci",
    q: "5393 sayılı Belediye Kanunu m.6 uyarınca belediye sınırları hangi mercilerin karar, görüş ve onayı ile kesinleşir?",
    opts: [
      "Belediye encümeninin kararı ve valinin görüşü üzerine İçişleri Bakanlığının onayı ile",
      "Belediye meclisinin kararı ve kaymakamın görüşü üzerine valinin onayı ile",
      "İl genel meclisinin kararı ve kaymakamın onayı ile",
      "Belediye başkanının önerisi ve Danıştay kararı ile",
      "Belediye meclisinin kararı üzerine Çevre, Şehircilik ve İklim Değişikliği Bakanlığının onayı ile"
    ],
    ans: 1,
    exp: "5393 sayılı Belediye Kanunu m.6 uyarınca belediye sınırları, belediye meclisinin kararı ve kaymakamın görüşü üzerine valinin onayı ile kesinleşir. Yeni kurulan belediyenin sınırları kuruluşu izleyen 6 ay içinde tespit edilir; kesinleşen sınırlar zorunlu nedenler olmadıkça 5 yıl değiştirilemez.",
    wrongExps: ["Encümen ve İçişleri Bakanlığı değil, Meclis + Kaymakam + Vali sırası geçerlidir.", null, "İl genel meclisi belediye sınırını belirlemez.", "Danıştay belediye sınır onayı yapmaz (belediye kuruluşunda görüş verir).", "Bakanlık onayı değildir."],
    tip: "Belediye sınırı: Meclis KARARI + Kaymakam GÖRÜŞÜ + Vali ONAYI | Tespit: 6 ay | Değişmezlik: 5 yıl.",
    lawRef: "5393 sayılı Belediye Kanunu m.6", splPage: null, pdfPage: null,
    sources: ["5393 sayılı Belediye Kanunu", "Finansed 2019-2 & 2020-1 Sınav Analizi (Stil)"],
    verifiedAt: "2026-12-06", verifyStatus: "verified", groupId: "ch6_g1", pastPattern: true, origin: "pilot_2026"
  },
  {
    id: "p24", ch: 6, subtopic: "Taşınmaz Tasarrufu ve Kiralama Yetkileri", diff: "orta", type: "karsilastirma",
    q: "5393 sayılı Belediye Kanunu m.18 ve m.34 karşılaştırıldığında, belediyeye ait bir taşınmazın süresi 3 yılı geçmemek üzere kiralanmasına karar vermek hangi organın görev ve yetkisidir?",
    opts: [
      "Belediye Meclisi",
      "Belediye Başkanı",
      "Belediye Encümeni",
      "İl İdare Kurulu",
      "İmar Komisyonu"
    ],
    ans: 2,
    exp: "5393 sayılı Kanun m.34/g uyarınca taşınmaz mal satımına, trampasına ve tahsisine ilişkin meclis kararlarını uygulamak ve süresi 3 yılı geçmemek üzere kiralanmasına karar vermek Belediye Encümeninin görevidir. 3 yıldan fazla süreli kiralama ve satış/trampa kararları ise Belediye Meclisine aittir (m.18/e).",
    wrongExps: ["Belediye Meclisi 3 yılı AŞAN kiralamalara ve satış/trampa kararlarına yetkilidir.", "Belediye Başkanı tek başına kiralama kararı vermez.", null, "İl İdare Kurulu belediye organı değildir.", "İmar Komisyonu sadece meclis ihtisas komisyonudur."],
    tip: "Taşınmaz kiralama ayrımı: ≤ 3 yıl = ENCÜMEN | > 3 yıl (veya satış/trampa/tahsis) = MECLİS!",
    lawRef: "5393 sayılı Belediye Kanunu m.18, m.34", splPage: null, pdfPage: null,
    sources: ["5393 sayılı Belediye Kanunu", "Finansed 2022-1 Sınav Analizi (Stil)"],
    verifiedAt: "2026-12-06", verifyStatus: "verified", groupId: "ch6_g3", pastPattern: true, origin: "pilot_2026"
  },
  {
    id: "p25", ch: 6, subtopic: "Kuruluş ve Sınır Tespiti (6 Ay)", diff: "orta", type: "sure",
    q: "5393 sayılı Belediye Kanunu m.6'ya göre yeni kurulan bir belediyenin sınırları kuruluşunu izleyen ne kadar süre içinde tespit edilir ve kesinleşen sınırlar zorunlu nedenler olmadıkça kaç yıl süreyle değiştirilemez?",
    opts: [
      "3 ay içinde tespit edilir — 5 yıl değiştirilemez",
      "6 ay içinde tespit edilir — 10 yıl değiştirilemez",
      "1 yıl içinde tespit edilir — 5 yıl değiştirilemez",
      "6 ay içinde tespit edilir — 5 yıl değiştirilemez",
      "3 ay içinde tespit edilir — 10 yıl değiştirilemez"
    ],
    ans: 3,
    exp: "5393 sayılı Kanun m.6 uyarınca yeni kurulan bir belediyenin sınırları kuruluşu izleyen 6 ay içinde tespit edilir ve kesinleşen sınırlar zorunlu nedenler olmadıkça 5 yıl süre ile değiştirilemez.",
    wrongExps: ["Tespit süresi 3 ay değil 6 aydır.", "Değiştirilememe süresi 10 yıl değil 5 yıldır.", "Tespit süresi 1 yıl değil 6 aydır.", null, "Hem 3 ay hem 10 yıl yanlıştır."],
    tip: "Yeni belediye sınırı: 6 AY içinde tespit, 5 YIL değiştirilemez!",
    lawRef: "5393 sayılı Belediye Kanunu m.6", splPage: null, pdfPage: null,
    sources: ["5393 sayılı Belediye Kanunu", "Finansed 2019-2 Sınav Analizi (Stil)"],
    verifiedAt: "2026-12-06", verifyStatus: "verified", groupId: "ch6_g1", pastPattern: true, origin: "pilot_2026"
  },

  // ==================== BÖLÜM 7: BÜYÜKŞEHİR BELEDİYESİ KANUNU (5216) ====================
  {
    id: "p26", ch: 7, subtopic: "Kuruluş Şartı (750.000 Nüfus) ve Sınır", diff: "kolay", type: "olumsuz",
    q: "5216 sayılı Büyükşehir Belediyesi Kanunu hükümlerine göre aşağıdakilerden hangisi yanlıştır?",
    opts: [
      "Toplam nüfusu 750.000'den fazla olan illerin il belediyeleri kanunla büyükşehir belediyesine dönüştürülebilir.",
      "Büyükşehir belediyelerinin sınırları, ilgili ilin mülki sınırlarıdır.",
      "Büyükşehir belediyesinin organları; büyükşehir belediye meclisi, encümeni ve başkanıdır.",
      "Yolcu ve yük terminalleri ile kapalı ve açık otoparklar yapmak büyükşehir belediyesinin görevleri arasındadır.",
      "Ulaşım Koordinasyon Merkezi (UKOME) kararları valinin onayı ile yürürlüğe girer."
    ],
    ans: 4,
    exp: "5216 sayılı Kanun m.9 uyarınca UKOME kararları valinin değil, Büyükşehir Belediye Başkanının onayı ile yürürlüğe girer.",
    wrongExps: ["750.000 nüfus ve kanunla dönüşüm kuralı doğrudur (m.4).", "Büyükşehir sınırı il mülki sınırıdır (m.5).", "Üç temel organ doğrudur.", "Terminal ve otopark yapmak büyükşehir görevidir (m.7).", null],
    tip: "UKOME ve AYKOME kararları Vali onayıyla değil, BÜYÜKŞEHİR BELEDİYE BAŞKANI onayıyla yürürlüğe girer!",
    lawRef: "5216 sayılı Kanun m.4, m.5, m.9", splPage: null, pdfPage: null,
    sources: ["5216 sayılı Büyükşehir Belediyesi Kanunu", "Finansed 2020-1 Sınav Analizi (Stil)"],
    verifiedAt: "2026-12-06", verifyStatus: "verified", groupId: "ch7_g3", pastPattern: true, origin: "pilot_2026"
  },
  {
    id: "p27", ch: 7, subtopic: "Büyükşehir ve İlçe Belediyesi Yetki Paylaşımı", diff: "orta", type: "karsilastirma",
    q: "5216 sayılı Büyükşehir Belediyesi Kanunu m.7 uyarınca 1/5.000 ile 1/25.000 arasındaki nazım imar planlarını yapmak ve onaylamak hangi idarenin, 1/1.000 ölçekli uygulama imar planlarını yapmak ise kural olarak hangi idarenin görevidir?",
    opts: [
      "Nazım: Büyükşehir Belediyesi — Uygulama: İlçe Belediyesi",
      "Nazım: İl Özel İdaresi — Uygulama: Büyükşehir Belediyesi",
      "Nazım: Bakanlık — Uygulama: Büyükşehir Belediyesi",
      "Nazım: İlçe Belediyesi — Uygulama: Büyükşehir Belediyesi",
      "Her iki plan da yalnızca İlçe Belediyesi tarafından yapılır ve onaylanır."
    ],
    ans: 0,
    exp: "5216 sayılı Kanun m.7/b uyarınca 1/5.000–1/25.000 arası nazım imar planlarını yapmak/onaylamak Büyükşehir Belediyesinin; nazım imar planına uygun 1/1.000 uygulama imar planlarını yapmak ise ilçe belediyelerinin görevidir (onay yetkisi Büyükşehir Belediye Meclisindedir).",
    wrongExps: [null, "Büyükşehir olan illerde İl Özel İdaresi kaldırılmıştır.", "Bakanlık olağan yetkili değildir.", "Görevler ters verilmiştir.", "Uygulama planı ilçe belediyesince yapılır, Büyükşehir Meclisince aynen veya değiştirilerek onaylanır."],
    tip: "Büyükşehirde: Nazım (1/5000-1/25000) = Büyükşehir | Uygulama (1/1000) = İlçe yapar, Büyükşehir onaylar.",
    lawRef: "5216 sayılı Kanun m.7/b", splPage: null, pdfPage: null,
    sources: ["5216 sayılı Büyükşehir Belediyesi Kanunu"],
    verifiedAt: "2026-12-06", verifyStatus: "verified", groupId: "ch7_g2", pastPattern: false, origin: "pilot_2026"
  },
  {
    id: "p28", ch: 7, subtopic: "Büyükşehir ve İlçe Belediyesi Yetki Paylaşımı", diff: "orta", type: "sure",
    q: "5216 sayılı Kanun m.7/b uyarınca büyükşehir belediyesince onaylanan nazım imar planının yürürlüğe girdiği tarihten itibaren ilçe belediyesi kaç yıl içinde uygulama imar planını yapmazsa, büyükşehir belediyesi bu planı yapmaya yetkili hâle gelir?",
    opts: ["6 ay", "1 yıl", "2 yıl", "3 yıl", "5 yıl"],
    ans: 1,
    exp: "5216 sayılı Kanun m.7/b uyarınca nazım imar planının yürürlüğe girmesinden itibaren 1 yıl içinde uygulama imar planını yapmayan ilçe belediyelerinin uygulama imar planlarını yapmaya veya yaptırmaya büyükşehir belediyesi yetkilidir.",
    wrongExps: ["6 ay değil, 1 yıldır.", null, "2 yıl değildir.", "3 yıl değildir.", "5 yıl imar programı süresidir."],
    tip: "İlçe 1 YIL içinde 1/1000 uygulama imar planını yapmazsa Büyükşehir devreye girer!",
    lawRef: "5216 sayılı Kanun m.7/b", splPage: null, pdfPage: null,
    sources: ["5216 sayılı Büyükşehir Belediyesi Kanunu"],
    verifiedAt: "2026-12-06", verifyStatus: "verified", groupId: "ch7_g2", pastPattern: false, origin: "pilot_2026"
  },

  // ==================== BÖLÜM 8: KAMULAŞTIRMA KANUNU (2942) ====================
  {
    id: "p29", ch: 8, subtopic: "Kamu Yararı Kararı ve Onay Mercileri", diff: "kolay", type: "merci",
    q: "2942 sayılı Kamulaştırma Kanunu m.5 uyarınca birden fazla il sınırları içindeki Devlet yararına kamulaştırmalarda kamu yararı kararı vermeye yetkili merci aşağıdakilerden hangisidir?",
    opts: [
      "İlgili illerin valilikleri",
      "Çevre, Şehircilik ve İklim Değişikliği Bakanlığı",
      "Cumhurbaşkanı",
      "İlgili il idare kurulları",
      "Hazine ve Maliye Bakanlığı"
    ],
    ans: 2,
    exp: "2942 sayılı Kamulaştırma Kanunu m.5/b-6 uyarınca birden fazla il sınırları içindeki Devlet yararına kamulaştırmalarda kamu yararı kararı Cumhurbaşkanı tarafından verilir (Cumhurbaşkanı kararları ayrıca onaya tabi değildir).",
    wrongExps: ["Valilik tek il düzeyinde onay merciidir.", "Bakanlıklar tek tek yetkili değildir.", null, "İl idare kurulu bir il sınırları içinde yetkilidir.", "Hazine ve Maliye Bakanlığı genel kamu yararı mercii değildir."],
    tip: "Birden fazla il + Devlet yararına kamulaştırma = CUMHURBAŞKANI (ayrıca onay gerekmez).",
    lawRef: "2942 sayılı Kamulaştırma Kanunu m.5, m.6", splPage: null, pdfPage: null,
    sources: ["2942 sayılı Kamulaştırma Kanunu", "Finansed 2020-1 Sınav Analizi (Stil)"],
    verifiedAt: "2026-12-06", verifyStatus: "verified", groupId: "ch8_g1", pastPattern: true, origin: "pilot_2026"
  },
  {
    id: "p30", ch: 8, subtopic: "Acele Kamulaştırma ve Geri Alma Hakkı", diff: "kolay", type: "mevzuat",
    q: "2942 sayılı Kamulaştırma Kanunu m.27 uyarınca düzenlenen acele kamulaştırmada, diğer tüm işlemler sonradan tamamlanmak üzere taşınmaza el konulmasından ÖNCE mutlaka yapılması gereken işlem aşağıdakilerden hangisidir?",
    opts: [
      "Uzlaşma komisyonu toplantısı",
      "Tapuda tescil işleminin tamamlanması",
      "İmar planı değişikliği",
      "Mahkemece kıymet takdirinin (bedel tespitinin) yapılması",
      "Belediye encümeni onayının alınması"
    ],
    ans: 3,
    exp: "2942 sayılı Kanun m.27 uyarınca yurt savunması ihtiyacı, aceleliğine Cumhurbaşkanınca karar alınan haller veya özel kanunlarla öngörülen olağanüstü durumlarda, kıymet takdiri dışındaki işlemler sonradan tamamlanmak üzere mahkemece 7 gün içinde kıymet takdiri yaptırılıp bedel bankaya yatırılarak taşınmaza el konulabilir.",
    wrongExps: ["Uzlaşma aşaması acele el koymadan önce zorunlu değildir.", "Tescil sonradan tamamlanır.", "İmar planı değişikliği ön şart değildir.", null, "Belediye encümeni onayı şart değildir."],
    tip: "Acele kamulaştırmada tek ön şart: KIYMET TAKDİRİ (7 gün içinde mahkemece yapılır)!",
    lawRef: "2942 sayılı Kamulaştırma Kanunu m.27", splPage: null, pdfPage: null,
    sources: ["2942 sayılı Kamulaştırma Kanunu", "Finansed 2017-2 Sınav Analizi (Stil)"],
    verifiedAt: "2026-12-06", verifyStatus: "verified", groupId: "ch8_g4", pastPattern: true, origin: "pilot_2026"
  },
  {
    id: "p31", ch: 8, subtopic: "Taksitle Ödeme (1/6 Peşin, 5 Yıl) ve Küçük Çiftçi", diff: "orta", type: "istisna",
    q: "2942 sayılı Kamulaştırma Kanunu m.3 uyarınca büyük enerji ve sulama projeleri ile iskân projelerinin gerçekleştirilmesi amacıyla yapılan kamulaştırmalarda taksitle ödeme imkânı bulunmasına karşın, kamulaştırılan toprak kime aitse bedelin tamamı her hâlükârda peşin ödenir?",
    opts: [
      "O toprağı doğrudan doğruya işleten küçük çiftçiye",
      "Anonim şirketlere",
      "Yabancı uyruklu maliklere",
      "Kooperatif tüzel kişiliklerine",
      "Belediye iştiraklerine"
    ],
    ans: 0,
    exp: "Anayasa m.46 ve 2942 sayılı Kanun m.3 uyarınca taksitlendirme yapılabilecek projelerde dahi (1/6 peşin, kalanı max 5 yıl eşit taksit), kamulaştırılan toprağı doğrudan doğruya işleten küçük çiftçiye ait toprakların bedeli her hâlde peşin ödenir.",
    wrongExps: [null, "Anonim şirketler için peşin ödeme istisnası yoktur.", "Yabancı uyruklular için özel peşin ödeme istisnası yoktur.", "Kooperatifler küçük çiftçi sayılmaz.", "Belediye iştirakleri bu istisnaya girmez."],
    tip: "Taksitle kamulaştırma (max 5 yıl, en az 1/6 peşin) istisnası: Toprağı doğrudan işleten KÜÇÜK ÇİFTÇİ -> her hâlde PEŞİN!",
    lawRef: "2942 sayılı Kamulaştırma Kanunu m.3", splPage: null, pdfPage: null,
    sources: ["2942 sayılı Kamulaştırma Kanunu", "Finansed 2017-2 Sınav Analizi (Stil)"],
    verifiedAt: "2026-12-06", verifyStatus: "verified", groupId: "ch8_g3", pastPattern: true, origin: "pilot_2026"
  },

  // ==================== BÖLÜM 9: TAPU KANUNU (2644) ====================
  {
    id: "p32", ch: 9, subtopic: "Yabancıların Taşınmaz Edinimi (%10 / 30-60 ha)", diff: "kolay", type: "oran",
    q: "2644 sayılı Tapu Kanunu m.35 uyarınca yabancı uyruklu gerçek kişilerin edindikleri taşınmazlar ile bağımsız ve sürekli sınırlı ayni hakların toplam alanı, özel mülkiyete konu ilçe yüzölçümünün en fazla yüzde kaçını geçemez ve kişi başına ülke genelinde azami kaç hektardır?",
    opts: [
      "%5 — 15 hektar",
      "%10 — 30 hektar (Cumhurbaşkanı 60 hektara kadar artırabilir)",
      "%15 — 30 hektar",
      "%10 — 50 hektar",
      "%20 — 60 hektar"
    ],
    ans: 1,
    exp: "2644 sayılı Tapu Kanunu m.35 uyarınca yabancı gerçek kişilerin edinebilecekleri taşınmazların toplam alanı özel mülkiyete konu ilçe yüzölçümünün %10'unu ve kişi başına ülke genelinde 30 hektarı geçemez. Cumhurbaşkanı kişi başına miktarı iki katına (60 hektara) kadar artırmaya yetkilidir.",
    wrongExps: ["İlçe sınırı %5 değil %10'dur.", null, "İlçe sınırı %15 değil %10'dur.", "Kişi başı olağan sınır 50 değil 30 hektardır.", "İlçe sınırı %20 değildir."],
    tip: "Yabancı edinimi şifresi: İlçe %10 | Kişi başı 30 ha (Cumhurbaşkanı ile max 60 ha)!",
    lawRef: "2644 sayılı Tapu Kanunu m.35", splPage: null, pdfPage: null,
    sources: ["2644 sayılı Tapu Kanunu", "Finansed 2017-2 & 2022-1 Sınav Analizi (Stil)"],
    verifiedAt: "2026-12-06", verifyStatus: "verified", groupId: "ch9_g2", pastPattern: true, origin: "pilot_2026"
  },
  {
    id: "p33", ch: 9, subtopic: "Resmî Şekil ve Tescil Yetkilileri", diff: "orta", type: "olumsuz",
    q: "2644 sayılı Tapu Kanunu m.1 uyarınca kamu tüzel kişilerine ait taşınmazların tapu siciline tescilinde yetkili kılınan temsilcilerle ilgili aşağıdaki eşleştirmelerden hangisi yanlıştır?",
    opts: [
      "İl özel idaresine ait taşınmazlarda: Vali",
      "Belediyeye ait taşınmazlarda: Belediye Başkanı",
      "Köye ait taşınmazlarda: Kaymakam",
      "Vakfa ait taşınmazlarda: Vakıf müdürü veya memuru",
      "Köye ait taşınmazlarda: Muhtar"
    ],
    ans: 2,
    exp: "2644 sayılı Tapu Kanunu m.1 uyarınca köy tüzel kişiliğine ait taşınmazların tescilinde yetkili merci kaymakam değil, köy muhtarıdır.",
    wrongExps: ["İl özel idaresinde vali yetkilidir.", "Belediyede belediye başkanı yetkilidir.", null, "Vakfa ait taşınmazlarda vakıf müdürü/memuru yetkilidir.", "Köyde muhtar yetkilidir."],
    tip: "Tapu Kanunu m.1: İl Özel İdare = Vali | Belediye = Başkan | Köy = MUHTAR (Kaymakam değil!).",
    lawRef: "2644 sayılı Tapu Kanunu m.1", splPage: null, pdfPage: null,
    sources: ["2644 sayılı Tapu Kanunu", "Finansed 2020-1 Sınav Analizi (Stil)"],
    verifiedAt: "2026-12-06", verifyStatus: "verified", groupId: "ch9_g1", pastPattern: true, origin: "pilot_2026"
  },
  {
    id: "p34", ch: 9, subtopic: "Köy Mezarlıkları ve Özel Tescil Hükümleri", diff: "orta", type: "mevzuat",
    q: "2644 sayılı Tapu Kanunu'na göre köylerde bulunan metruk ve kimsesiz mezarlıklar ile vakfa ait umumi mezarlıkların tescili hakkında aşağıdakilerden hangisi doğrudur?",
    opts: [
      "Her ikisi de Hazine adına tescil olunur.",
      "Her ikisi de ilgili ilçe belediyesi adına tescil olunur.",
      "Metruk mezarlıklar Hazine, vakıf mezarlıkları köy adına tescil olunur.",
      "Metruk ve kimsesiz mezarlıklar köy tüzel kişiliği, vakfa ait umumi mezarlıklar vakıf adına tescil olunur.",
      "Her ikisi de Diyanet İşleri Başkanlığı adına tescil olunur."
    ],
    ans: 3,
    exp: "2644 sayılı Tapu Kanunu uyarınca köylerde bulunan metruk ve kimsesiz mezarlıklar köyün manevi şahsiyeti (tüzel kişiliği) adına, vakfa ait umumi mezarlıklar ise vakıf adına tescil olunur.",
    wrongExps: ["Hazine adına tescil edilmez.", "Belediye adına tescil edilmez.", "Metruk mezarlıklar köy, vakıf mezarlıkları vakıf adına tescil edilir.", null, "Diyanet İşleri Başkanlığı adına tescil edilmez."],
    tip: "Köydeki metruk/kimsesiz mezarlık = KÖY adına; Vakıf mezarlığı = VAKIF adına!",
    lawRef: "2644 sayılı Tapu Kanunu", splPage: null, pdfPage: null,
    sources: ["2644 sayılı Tapu Kanunu", "Finansed 2022-1 Sınav Analizi (Stil)"],
    verifiedAt: "2026-12-06", verifyStatus: "verified", groupId: "ch9_g3", pastPattern: true, origin: "pilot_2026"
  },

  // ==================== BÖLÜM 10: KADASTRO KANUNU (3402) ====================
  {
    id: "p35", ch: 10, subtopic: "Kadastro Çalışma Alanı ve İlan (15 Gün)", diff: "kolay", type: "sure",
    q: "3402 sayılı Kadastro Kanunu m.4 ve m.11 uyarınca kadastrosuna başlanacak mahalle veya köy en az kaç gün önceden duyurulur ve kadastro tutanaklarına göre düzenlenen askı cetvelleri kaç gün süreyle ilan edilir?",
    opts: [
      "15 gün önce duyurulur — 30 gün askıda kalır",
      "30 gün önce duyurulur — 15 gün askıda kalır",
      "7 gün önce duyurulur — 30 gün askıda kalır",
      "15 gün önce duyurulur — 60 gün askıda kalır",
      "10 gün önce duyurulur — 15 gün askıda kalır"
    ],
    ans: 0,
    exp: "3402 sayılı Kadastro Kanunu m.4 uyarınca kadastro müdürü, kadastrosuna başlanacak mahalle veya köyü en az 15 gün önce duyurur; m.11 uyarınca düzenlenen askı cetvelleri ise 30 gün süreyle ilan edilir.",
    wrongExps: [null, "Süreler ters verilmiştir.", "Başlangıç duyurusu 7 değil en az 15 gün öncedir.", "Askı süresi 60 değil 30 gündür.", "Her iki süre de yanlıştır."],
    tip: "Kadastro süre üçlüsü: 15 gün önce duyur -> 30 gün askıda tut -> 10 yıl hak düşürücü süre!",
    lawRef: "3402 sayılı Kadastro Kanunu m.4, m.11", splPage: null, pdfPage: null,
    sources: ["3402 sayılı Kadastro Kanunu", "Finansed 2017-2 & 2020-1 Sınav Analizi (Stil)"],
    verifiedAt: "2026-12-06", verifyStatus: "verified", groupId: "ch10_g1", pastPattern: true, origin: "pilot_2026"
  },
  {
    id: "p36", ch: 10, subtopic: "10 Yıllık Hak Düşürücü Süre (m.12)", diff: "kolay", type: "sure",
    q: "3402 sayılı Kadastro Kanunu m.12 uyarınca kesinleşen kadastro tutanaklarında belirtilen haklara, sınırlandırma ve tespitlere karşı tutanakların kesinleştiği tarihten itibaren kaç yıl geçtikten sonra kadastrodan önceki hukuki sebeplere dayanarak itiraz olunamaz ve dava açılamaz?",
    opts: ["5 yıl", "10 yıl", "15 yıl", "20 yıl", "3 yıl"],
    ans: 1,
    exp: "3402 sayılı Kadastro Kanunu m.12/3 uyarınca tutanakların kesinleştiği tarihten itibaren 10 yıl geçtikten sonra kadastrodan önceki hukuki sebeplere dayanarak itiraz olunamaz ve dava açılamaz (hak düşürücü süredir).",
    wrongExps: ["5 yıl değildir.", null, "15 yıl değildir.", "20 yıl TMK olağanüstü zamanaşımıdır.", "3 yıl değildir."],
    tip: "Kadastro öncesi sebeplere dayanarak dava açma süresi = 10 YIL (hak düşürücü süre — 2019 ve 2022'de soruldu).",
    lawRef: "3402 sayılı Kadastro Kanunu m.12/3", splPage: null, pdfPage: null,
    sources: ["3402 sayılı Kadastro Kanunu", "Finansed 2019-2 & 2022-1 Sınav Analizi (Stil)"],
    verifiedAt: "2026-12-06", verifyStatus: "verified", groupId: "ch10_g3", pastPattern: true, origin: "pilot_2026"
  },
  {
    id: "p37", ch: 10, subtopic: "Askı İlanı (30 Gün) ve İtirazlar", diff: "orta", type: "merci",
    q: "3402 sayılı Kadastro Kanunu'na göre 30 günlük askı ilanı süresi içinde kadastro tespitlerine karşı açılacak davalar hangi mahkemede görülür?",
    opts: [
      "Asliye Hukuk Mahkemesi",
      "Sulh Hukuk Mahkemesi",
      "Kadastro Mahkemesi",
      "İdare Mahkemesi",
      "Ticaret Mahkemesi"
    ],
    ans: 2,
    exp: "3402 sayılı Kadastro Kanunu m.11 ve m.25 uyarınca 30 günlük askı ilanı süresi içinde yapılan itiraz ve davalar Kadastro Mahkemesinde görülür. Askı süresinin geçip tespitin kesinleşmesinden sonra (10 yıllık sürede) açılacak tapu iptali ve tescil davaları ise genel mahkemelerde (Asliye Hukuk) görülür.",
    wrongExps: ["Asliye Hukuk Mahkemesi, tespit kesinleştikten sonraki 10 yıllık sürede yetkilidir.", "Sulh Hukuk Mahkemesi görevli değildir.", null, "İdare Mahkemesi mülkiyet tespiti davasına bakmaz.", "Ticaret Mahkemesi görevli değildir."],
    tip: "30 günlük askı içinde = KADASTRO MAHKEMESİ | Kesinleştikten sonra (10 yıl içinde) = Asliye Hukuk!",
    lawRef: "3402 sayılı Kadastro Kanunu m.11, m.25", splPage: null, pdfPage: null,
    sources: ["3402 sayılı Kadastro Kanunu"],
    verifiedAt: "2026-12-06", verifyStatus: "verified", groupId: "ch10_g2", pastPattern: false, origin: "pilot_2026"
  },

  // ==================== BÖLÜM 11: YAPI DENETİMİ KANUNU (4708) ====================
  {
    id: "p38", ch: 11, subtopic: "Taşıyıcı (15 Yıl) ve Taşıyıcı Olmayan (2 Yıl) Sorumluluk", diff: "kolay", type: "sure",
    q: "4708 sayılı Yapı Denetimi Hakkında Kanun m.3 uyarınca yapı denetim kuruluşları, yapı kullanma izninin alındığı tarihten itibaren yapının taşıyıcı sisteminden ve taşıyıcı olmayan diğer kısımlarından dolayı sırasıyla kaç yıl süreyle sorumludur?",
    opts: [
      "Taşıyıcı: 10 yıl — Taşıyıcı olmayan: 2 yıl",
      "Taşıyıcı: 15 yıl — Taşıyıcı olmayan: 5 yıl",
      "Taşıyıcı: 20 yıl — Taşıyıcı olmayan: 2 yıl",
      "Taşıyıcı: 15 yıl — Taşıyıcı olmayan: 2 yıl",
      "Taşıyıcı: 10 yıl — Taşıyıcı olmayan: 5 yıl"
    ],
    ans: 3,
    exp: "4708 sayılı Kanun m.3/2 uyarınca yapı denetim kuruluşları, yapı kullanma izninin (iskân) alındığı tarihten itibaren yapının taşıyıcı sisteminden dolayı 15 yıl, taşıyıcı olmayan diğer kısımlarından dolayı 2 yıl süreyle sorumludur.",
    wrongExps: ["Taşıyıcı sistem 10 değil 15 yıldır.", "Taşıyıcı olmayan kısımlar 5 değil 2 yıldır.", "Taşıyıcı sistem 20 değil 15 yıldır.", null, "Her iki süre de yanlıştır."],
    tip: "Yapı Denetim sorumluluğu: İskândan itibaren Taşıyıcı = 15 YIL | Taşıyıcı olmayan = 2 YIL! (2017 ve 2022'de soruldu).",
    lawRef: "4708 sayılı Yapı Denetimi Kanunu m.3/2", splPage: null, pdfPage: null,
    sources: ["4708 sayılı Yapı Denetimi Hakkında Kanun", "Finansed 2017-2 & 2022-1 Sınav Analizi (Stil)"],
    verifiedAt: "2026-12-06", verifyStatus: "verified", groupId: "ch11_g2", pastPattern: true, origin: "pilot_2026"
  },
  {
    id: "p39", ch: 11, subtopic: "Yapı Denetim Kuruluşu Şartları ve Hizmet Bedeli (%1,5)", diff: "orta", type: "olumsuz",
    q: "4708 sayılı Yapı Denetimi Hakkında Kanun hükümlerine göre aşağıdakilerden hangisi yanlıştır?",
    opts: [
      "Yapı denetim hizmet bedeli, yapı yaklaşık maliyetinin %1,5'inden az olamaz.",
      "Yapı sahibi, yapım işi için anlaşma yaptığı yapı müteahhidini vekil tayin edemez.",
      "Yapı denetim kuruluşunun denetçi mimar ve mühendisleri, denetim faaliyeti süresince inşaatla ilgili ticari faaliyette bulunamaz.",
      "Yapı denetim kuruluşları imar mevzuatı uyarınca öngörülen fenni mesuliyeti ilgili idareye karşı üstlenir.",
      "Yapı denetim kuruluşlarının ödenmiş sermayelerinin en az %51'inin mimar veya mühendislere ait olması yeterlidir."
    ],
    ans: 4,
    exp: "4708 sayılı Kanun m.1/5 uyarınca yapı denetim kuruluşlarının ödenmiş sermayelerinin %51'i değil, TAMAMININ (%100) mimar veya mühendislere ait olması zorunludur! (%51 şartı III-62.3 gayrimenkul değerleme şirketlerindeki SDU pay oranıdır — sık karıştırılır!)",
    wrongExps: ["Hizmet bedeli alt sınırı %1,5'tir (m.5).", "Yapı sahibi müteahhidi vekil tayin edemez (m.5).", "Denetçilerin inşaatla ilgili başkaca mesleki/ticari faaliyeti yasaktır (m.3).", "Fenni mesuliyet yapı denetim kuruluşunca üstlenilir (m.2).", null],
    tip: "ALTIN KARŞILAŞTIRMA: Değerleme şirketi (III-62.3) = %51 SDU | Yapı Denetim şirketi (4708) = %100 Mimar/Mühendis!",
    lawRef: "4708 sayılı Yapı Denetimi Kanunu m.1/5, m.5", splPage: null, pdfPage: null,
    sources: ["4708 sayılı Yapı Denetimi Hakkında Kanun", "Finansed 2019-2 Sınav Analizi (Stil)"],
    verifiedAt: "2026-12-06", verifyStatus: "verified", groupId: "ch11_g1", pastPattern: true, origin: "pilot_2026"
  },
  {
    id: "p40", ch: 11, subtopic: "Yapı Denetim Kuruluşu Şartları ve Hizmet Bedeli (%1,5)", diff: "orta", type: "oncul",
    q: "4708 sayılı Yapı Denetimi Hakkında Kanun m.5 uyarınca yapı denetimi hizmet sözleşmesinde aşağıdakilerden hangilerinin yer alması zorunludur?\nI. Taahhüt edilen hizmetin konusu, yeri ve inşaat alanı\nII. Hizmet süresi ve yapı denetimi hizmet bedeli\nIII. Yapı denetiminde görev alacak teknik personel listesi",
    opts: ["Yalnız I", "I ve II", "I ve III", "II ve III", "I, II ve III"],
    ans: 4,
    exp: "4708 sayılı Kanun m.5 uyarınca yapı denetimi hizmet sözleşmesinde taahhüt edilen hizmetin konusu, yeri, inşaat alanı, süresi, varsa yapı sahibi ile yapı müteahhidi arasında akdedilen sözleşmede yer alan yapının fiziki özellikleri, yapı denetimi hizmet bedeli ve görev alacak teknik personel listesi yer alır.",
    wrongExps: ["II ve III de zorunludur.", "III de zorunludur.", "II de zorunludur.", "I de zorunludur.", null],
    tip: "Yapı denetim sözleşmesi unsurları: Konu + Yer + Alan + Süre + Bedel + Teknik Personel Listesi.",
    lawRef: "4708 sayılı Yapı Denetimi Kanunu m.5", splPage: null, pdfPage: null,
    sources: ["4708 sayılı Yapı Denetimi Hakkında Kanun", "Finansed 2020-1 Sınav Analizi (Stil)"],
    verifiedAt: "2026-12-06", verifyStatus: "verified", groupId: "ch11_g1", pastPattern: true, origin: "pilot_2026"
  },

  // ==================== BÖLÜM 12: 6306 AFET RİSKİ KANUNU ====================
  {
    id: "p41", ch: 12, subtopic: "Riskli Yapı Tespiti, Tapu Bildirimi (10 Gün) ve İtiraz", diff: "kolay", type: "sure",
    q: "6306 sayılı Afet Riski Altındaki Alanların Dönüştürülmesi Hakkında Kanun m.3 uyarınca riskli olarak tespit edilen yapılar, tapu kütüğünün beyanlar hanesinde belirtilmek üzere tespit tarihinden itibaren en geç kaç iş günü içinde ilgili tapu müdürlüğüne bildirilir?",
    opts: ["10 iş günü", "5 iş günü", "15 iş günü", "20 iş günü", "30 gün"],
    ans: 0,
    exp: "6306 sayılı Kanun m.3/2 uyarınca riskli yapılar, tespiti müteakip en geç 10 iş günü içinde tapu kütüğünün beyanlar hanesinde belirtilmek üzere ilgili tapu müdürlüğüne bildirilir.",
    wrongExps: [null, "5 iş günü değildir.", "15 gün, riskli yapı tespitine itiraz süresidir (bildirim süresi değil!).", "20 iş günü değildir.", "30 gün değildir."],
    tip: "6306 süreleri: Tapuya bildirim = 10 iş günü | Tespite itiraz = 15 gün | Yıkım süresi = tek seferde max 90 gün!",
    lawRef: "6306 sayılı Kanun m.3/2", splPage: null, pdfPage: null,
    sources: ["6306 sayılı Kanun", "Finansed 2019-2 Sınav Analizi (Stil)"],
    verifiedAt: "2026-12-06", verifyStatus: "verified", groupId: "ch12_g1", pastPattern: true, origin: "pilot_2026"
  },
  {
    id: "p42", ch: 12, subtopic: "Yıkım Süresi (Max 90 Gün) ve Salt Çoğunluk (%50+1)", diff: "orta", type: "oran",
    q: "7471 sayılı Kanun ile değişik 6306 sayılı Kanun m.6 uyarınca, üzerindeki riskli yapı yıkıldıktan sonra arsa hâline gelen taşınmazda yeniden bina yaptırılması, kat karşılığı anlaşma veya satış konularında karar alınabilmesi için paydaşların hisseleri oranında hangi çoğunluk yeterlidir?",
    opts: [
      "En az 2/3 çoğunluk",
      "Salt çoğunluk (%50'den fazlası)",
      "En az 4/5 çoğunluk",
      "Oybirliği (%100)",
      "Sayı ve arsa payı bakımından 3/4 çoğunluk"
    ],
    ans: 1,
    exp: "7471 sayılı Kanun ile 6306 sayılı Kanun m.6 değiştirilmiş; önceki 2/3 çoğunluk şartı kaldırılarak paydaşların hisseleri oranında SALT ÇOĞUNLUĞU (%50'den fazlası) ile karar alınabilmesi hükmü getirilmiştir.",
    wrongExps: ["2/3 oranı Kasım 2023 (7471 s.K.) değişikliğiyle yürürlükten kaldırılmıştır!", null, "4/5 KMK yönetim planı oranıdır, 6306 değil.", "Oybirliği aranmaz.", "3/4 değildir."],
    tip: "KRİTİK GÜNCEL MEVZUAT: 6306'da 2/3 kalktı -> Artık hisseleri oranında SALT ÇOĞUNLUK (%50+1)!",
    lawRef: "6306 sayılı Kanun m.6 (7471 s.K. ile değişik)", splPage: null, pdfPage: null,
    sources: ["6306 sayılı Kanun (mevzuat.gov.tr)", "7471 sayılı Kanun"],
    verifiedAt: "2026-12-06", verifyStatus: "verified", groupId: "ch12_g2", pastPattern: true, origin: "pilot_2026"
  },
  {
    id: "p43", ch: 12, subtopic: "Rezerv Yapı Alanı, Kira Yardımı ve Muafiyetler", diff: "kolay", type: "karsilastirma",
    q: "6306 sayılı Kanun m.2 uyarınca zemin yapısı veya üzerindeki yapılaşma sebebiyle can ve mal kaybına yol açma riski taşıyan ve Cumhurbaşkanınca kararlaştırılan alanlara ne ad verilir?",
    opts: [
      "Rezerv yapı alanı",
      "Riskli yapı",
      "Riskli alan",
      "Kentsel dönüşüm ve gelişim proje alanı",
      "Afete maruz bölge"
    ],
    ans: 2,
    exp: "6306 sayılı Kanun m.2/1-ç uyarınca zemin yapısı veya üzerindeki yapılaşma sebebiyle can ve mal kaybına yol açma riski taşıyan ve Cumhurbaşkanınca kararlaştırılan alanlara 'Riskli Alan' denir. Yeni yerleşim alanı olarak kullanılmak üzere Başkanlıkça belirlenen alanlar ise 'Rezerv Yapı Alanı'dır.",
    wrongExps: ["Rezerv yapı alanı yeni yerleşim alanı olarak belirlenen alandır.", "Riskli yapı tekil binayı ifade eder.", null, "5393 sayılı Belediye Kanunu kavramıdır.", "7269 sayılı Umumi Hayata Müessir Afetler Kanunu kavramıdır."],
    tip: "Cumhurbaşkanı kararıyla belirlenen tehlikeli bölge = RİSKLİ ALAN | Yeni yerleşim alanı = REZERV YAPI ALANI.",
    lawRef: "6306 sayılı Kanun m.2", splPage: null, pdfPage: null,
    sources: ["6306 sayılı Kanun", "Finansed 2022-1 Sınav Analizi (Stil)"],
    verifiedAt: "2026-12-06", verifyStatus: "verified", groupId: "ch12_g3", pastPattern: true, origin: "pilot_2026"
  },

  // ==================== BÖLÜM 13: TAŞINMAZ KİRALARI (TBK) ====================
  {
    id: "p44", ch: 13, subtopic: "Kira Sözleşmesi, Ayıp ve Güvence Bedeli (3 Ay)", diff: "kolay", type: "sure",
    q: "6098 sayılı Türk Borçlar Kanunu m.342 uyarınca konut ve çatılı işyeri kiralarında sözleşmeyle kiracıya güvence (depozito) verme borcu getirilmişse, bu güvence en fazla kaç aylık kira bedelini aşamaz?",
    opts: ["1 aylık", "2 aylık", "4 aylık", "3 aylık", "6 aylık"],
    ans: 3,
    exp: "6098 sayılı TBK m.342 uyarınca konut ve çatılı işyeri kiralarında kiracının güvence (depozito) verme borcu en fazla 3 aylık kira bedelini aşamaz. Nakit güvence, kiraya verenin onayı olmaksızın çekilmemek üzere vadeli tasarruf hesabına yatırılır.",
    wrongExps: ["1 aylık değildir.", "2 aylık değildir.", "4 aylık değildir.", null, "6 aylık değildir."],
    tip: "TBK güvence bedeli (depozito) üst sınırı = 3 AYLIK kira bedeli + banka vadeli tasarruf hesabına yatırılır!",
    lawRef: "6098 sayılı TBK m.342", splPage: null, pdfPage: null,
    sources: ["6098 sayılı TBK", "Finansed 2022-1 Sınav Analizi (Stil)"],
    verifiedAt: "2026-12-06", verifyStatus: "verified", groupId: "ch13_g1", pastPattern: true, origin: "pilot_2026"
  },
  {
    id: "p45", ch: 13, subtopic: "Alt Kira, Kira Artışı ve Tahliye Sebepleri", diff: "orta", type: "vaka",
    q: "Konut kira sözleşmesi devam ederken kiracı (M), kiraya verenin yazılı rızasını almadan konutu bir başkasına alt kiraya vermiştir. 6098 sayılı TBK m.322 uyarınca bu durumun hukuki sonucu aşağıdakilerden hangisidir?",
    opts: [
      "Konut ve çatılı işyeri kiralarında kiracı, kiraya verenin yazılı rızası olmaksızın kiralananı başkasına kiralayamaz veya kullanım hakkını devredemez.",
      "Kiracı, kira bedelini düzenli ödediği sürece yazılı rıza almadan alt kira sözleşmesi yapabilir.",
      "Alt kira yalnızca işyerlerinde yasaktır; konutlarda serbesttir.",
      "Sözlü bildirim yapılması hâlinde kiraya verenin onayı aranmaz.",
      "Alt kira sözleşmesi 6 aydan kısa süreli ise yazılı rıza şartı aranmaz."
    ],
    ans: 0,
    exp: "TBK m.322/2 uyarınca kiracı, konut ve çatılı işyeri kiralarında kiraya verenin YAZILI RIZASI olmadıkça kiralananı başkasına kiralayamayacağı gibi, kullanım hakkını da devredemez.",
    wrongExps: [null, "Kira bedelinin düzenli ödenmesi yazılı rıza şartını ortadan kaldırmaz.", "Hem konut hem çatılı işyeri kiralarında yazılı rıza zorunludur.", "Sözlü bildirim yeterli değildir; yazılı rıza şarttır.", "Süreden bağımsız olarak yazılı rıza zorunludur."],
    tip: "Konut ve çatılı işyerinde alt kira / kullanım hakkı devri = Kiraya verenin YAZILI RIZASI şart!",
    lawRef: "6098 sayılı TBK m.322/2", splPage: null, pdfPage: null,
    sources: ["6098 sayılı TBK", "Finansed 2017-2 Sınav Analizi (Stil)"],
    verifiedAt: "2026-12-06", verifyStatus: "verified", groupId: "ch13_g2", pastPattern: true, origin: "pilot_2026"
  },
  {
    id: "p46", ch: 13, subtopic: "Alt Kira, Kira Artışı ve Tahliye Sebepleri", diff: "orta", type: "sure",
    q: "6098 sayılı Türk Borçlar Kanunu m.350 ve m.351 uyarınca, kiralanan taşınmazı sonradan edinen yeni malik, kendisinin veya kanunda sayılan yakınlarının konut/işyeri gereksinimi sebebiyle edinme tarihinden itibaren ne kadar süre içinde kiracıya yazılı bildirimde bulunmak koşuluyla kaç ay sonra tahliye davası açabilir?",
    opts: [
      "15 gün içinde bildirim — 3 ay sonra dava",
      "1 ay içinde bildirim — 6 ay sonra dava",
      "3 ay içinde bildirim — 6 ay sonra dava",
      "1 ay içinde bildirim — 1 yıl sonra dava",
      "2 ay içinde bildirim — 6 ay sonra dava"
    ],
    ans: 1,
    exp: "TBK m.351 uyarınca yeni malik, edinme tarihinden başlayarak 1 ay içinde durumu kiracıya yazılı olarak bildirmek koşuluyla, kira sözleşmesini 6 ay sonra açacağı bir davayla sona erdirebilir (veya sözleşme süresinin bitiminden itibaren 1 ay içinde dava açabilir).",
    wrongExps: ["15 gün – 3 ay değildir.", null, "Bildirim süresi 3 ay değil 1 aydır.", "Dava bekleme süresi 1 yıl değil 6 aydır.", "Bildirim süresi 2 ay değil 1 aydır."],
    tip: "Yeni malikin gereksinimi: Edinmeden itibaren 1 AY içinde yazılı ihtar -> 6 AY sonra tahliye davası!",
    lawRef: "6098 sayılı TBK m.351", splPage: null, pdfPage: null,
    sources: ["6098 sayılı TBK"],
    verifiedAt: "2026-12-06", verifyStatus: "verified", groupId: "ch13_g2", pastPattern: false, origin: "pilot_2026"
  },

  // ==================== BÖLÜM 14: EMLAK VERGİSİ KANUNU (1319) ====================
  {
    id: "p47", ch: 14, subtopic: "Bina/Arsa/Arazi Vergisi Oranları ve Büyükşehir Katı", diff: "orta", type: "hesaplama",
    q: "1319 sayılı Emlak Vergisi Kanunu uyarınca, bir büyükşehir belediyesi sınırları içinde vergi değeri 2.000.000 TL olan bir arsaya ve büyükşehir belediyesi sınırları dışında vergi değeri 1.500.000 TL olan bir meskene sahip olan mükellefin ödeyeceği toplam yıllık emlak vergisi kaç TL'dir?",
    opts: [
      "9.000 TL",
      "12.000 TL",
      "13.500 TL",
      "15.000 TL",
      "7.500 TL"
    ],
    ans: 2,
    exp: "Büyükşehir içinde arsa oranı binde 3 × 2 = binde 6'dır -> 2.000.000 × 0,006 = 12.000 TL. Büyükşehir dışında mesken oranı binde 1'dir -> 1.500.000 × 0,001 = 1.500 TL. Toplam yıllık emlak vergisi = 12.000 + 1.500 = 13.500 TL.",
    wrongExps: ["Büyükşehir katı uygulanmazsa hatalı sonuç çıkar.", "Sadece arsa vergisi 12.000 TL'dir; mesken eklenmelidir.", null, "Büyükşehir dışı meskene binde 2 uygulanırsa 15.000 TL çıkar, yanlıştır.", "Yanlış oran kullanılmıştır."],
    tip: "Normal / Büyükşehir oranları: Mesken ‰1 / ‰2 | İşyeri ‰2 / ‰4 | Arazi ‰1 / ‰2 | Arsa ‰3 / ‰6!",
    lawRef: "1319 sayılı EVK m.8, m.18", splPage: null, pdfPage: null,
    sources: ["1319 sayılı Emlak Vergisi Kanunu", "Finansed 2017-2 & 2022-1 Sınav Analizi (Stil)"],
    verifiedAt: "2026-12-06", verifyStatus: "verified", groupId: "ch14_g1", pastPattern: true, origin: "pilot_2026"
  },
  {
    id: "p48", ch: 14, subtopic: "Daimi ve Geçici Muaflıklar", diff: "kolay", type: "oncul",
    q: "1319 sayılı Emlak Vergisi Kanunu m.3 uyarınca aşağıdakilerden hangileri bina vergisinin mükellefi olabilir?\nI. Binanın maliki\nII. Bina üzerinde intifa hakkı sahibi\nIII. Binanın kiracısı\nIV. Her ikisi de yoksa binaya malik gibi tasarruf edenler",
    opts: ["Yalnız I", "I ve II", "I, II ve III", "I, II ve IV", "I, II, III ve IV"],
    ans: 3,
    exp: "1319 sayılı EVK m.3 uyarınca bina vergisinin mükellefi binanın maliki, varsa intifa hakkı sahibi, her ikisi de yoksa binaya malik gibi tasarruf edenlerdir. Kiracı emlak vergisinin mükellefi değildir.",
    wrongExps: ["İntifa hakkı sahibi ve malik gibi tasarruf edenler de mükellef olabilir.", "IV. öncül de kanunda açıkça sayılmıştır.", "Kiracı (III) bina vergisi mükellefi değildir.", null, "Kiracı (III) mükellef değildir."],
    tip: "Emlak vergisi mükellefi sırası: Malik -> Varsa İntifa Hakkı Sahibi -> Yoksa Malik Gibi Tasarruf Eden. KİRACI ASLA DEĞİL!",
    lawRef: "1319 sayılı EVK m.3", splPage: null, pdfPage: null,
    sources: ["1319 sayılı Emlak Vergisi Kanunu", "Finansed 2020-1 Sınav Analizi (Stil)"],
    verifiedAt: "2026-12-06", verifyStatus: "verified", groupId: "ch14_g2", pastPattern: true, origin: "pilot_2026"
  },
  {
    id: "p49", ch: 14, subtopic: "Daimi ve Geçici Muaflıklar", diff: "orta", type: "hesaplama",
    q: "1319 sayılı Emlak Vergisi Kanunu m.5/a uyarınca yeni inşa edilen ve bina vergi değeri 1.600.000 TL olan bir meskenin geçici mesken muaflığından yararlandığı ilk 5 yıllık dönemde bina vergisi matrahı kaç TL olur?",
    opts: [
      "1.200.000 TL",
      "400.000 TL",
      "800.000 TL",
      "1.600.000 TL",
      "1.000.000 TL"
    ],
    ans: 0,
    exp: "EVK m.5/a uyarınca mesken olarak kullanılan bina veya apartman dairelerinin inşaatının sona erdiği yılı takip eden bütçe yılından itibaren 5 yıl süreyle vergi değerinin 1/4'ü (%25'i) bina vergisinden muaftır. Muafiyet = 1.600.000 × 1/4 = 400.000 TL; Vergiye tabi matrah = 1.600.000 − 400.000 = 1.200.000 TL.",
    wrongExps: [null, "400.000 TL muaf tutulan kısımdır; vergi matrahı kalan 3/4'tür (1.200.000 TL).", "Muafiyet 1/2 değil 1/4'tür.", "Muafiyet düşülmeden tam değer matrah alınmaz.", "Yanlış oran uygulanmıştır."],
    tip: "Yeni mesken geçici muaflığı: 5 yıl boyunca değerin 1/4'ü muaf -> Matrah = değerin 3/4'ü!",
    lawRef: "1319 sayılı EVK m.5/a", splPage: null, pdfPage: null,
    sources: ["1319 sayılı Emlak Vergisi Kanunu", "Finansed 2017-2 Sınav Analizi (Stil)"],
    verifiedAt: "2026-12-06", verifyStatus: "verified", groupId: "ch14_g2", pastPattern: true, origin: "pilot_2026"
  },

  // ==================== BÖLÜM 15: ALIM-SATIM & İNŞA VERGİLENDİRME ====================
  {
    id: "p50", ch: 15, subtopic: "Taşınmaz Teslimlerinde KDV Oranları ve İstisnalar (m.17/4-p)", diff: "zor", type: "mevzuat",
    q: "7555 sayılı Kanun (20.07.2025) ve 7566 sayılı Kanun (yürürlük 01.01.2026) ile güncellenen 3065 sayılı KDV Kanunu m.17/4-p kapsamında taşınmaz satışlarında KDV istisnası tanınan kurumlar arasına yeni eklenenler aşağıdakilerden hangisinde doğru verilmiştir?",
    opts: [
      "Yalnızca serbest bölgeler ve organize sanayi bölgeleri",
      "Vakıflar Genel Müdürlüğünün yönettiği mazbut vakıflar ile Yatırım İzleme ve Koordinasyon Başkanlıkları (YİKOB)",
      "Tüm özel vakıflar ve dernekler",
      "Katılım bankaları ve finansal kiralama şirketleri",
      "Yalnızca Büyükşehir Belediyelerinin iktisadi işletmeleri"
    ],
    ans: 1,
    exp: "7555 sayılı Kanun m.7 ile Vakıflar Genel Müdürlüğünün yönettiği ve temsil ettiği mazbut vakıfların mülkiyetindeki taşınmazlar, 7566 sayılı Kanun m.14 ile de (01.01.2026 yürürlük) Yatırım İzleme ve Koordinasyon Başkanlıklarının (YİKOB) mülkiyetindeki taşınmazlar KDVK m.17/4-p istisnasına eklenmiştir.",
    wrongExps: ["Bu kurumlar 2025/2026 eklemeleri değildir.", null, "Tüm özel vakıf ve dernekler m.17/4-p kapsamına alınmamıştır; mazbut vakıflar eklenmiştir.", "Finansal kurumlar ayrı bentlerde düzenlenir.", "İktisadi işletmeler değil YİKOB eklenmiştir."],
    tip: "2026 MKT YENİ GÜNCELLEME: KDVK m.17/4-p'ye Mazbut Vakıflar (7555 s.K.) + YİKOB (7566 s.K.) eklendi!",
    lawRef: "3065 sayılı KDVK m.17/4-p (7555 & 7566 s.K.)", splPage: null, pdfPage: null,
    sources: ["SPL 1019 Güncelleme Tablosu (31.12.2025)", "7555 ve 7566 sayılı Kanunlar"],
    verifiedAt: "2026-12-06", verifyStatus: "verified", groupId: "ch15_g3", pastPattern: false, origin: "pilot_2026"
  },
  {
    id: "p51", ch: 15, subtopic: "Kurumlar Vergisi İstisnaları ve Beyan", diff: "orta", type: "hesaplama",
    q: "5520 sayılı Kurumlar Vergisi Kanunu m.5/1-e uyarınca, kurumun aktifinde en az iki tam yıl süreyle bulunan iştirak hisselerinin satışından 600.000 TL kazanç elde edilmiştir. Kanuni şartların sağlandığı varsayımıyla bu kazancın kaç TL'si kurumlar vergisinden istisnadır?",
    opts: [
      "150.000 TL",
      "200.000 TL",
      "300.000 TL",
      "450.000 TL",
      "600.000 TL"
    ],
    ans: 2,
    exp: "KVK m.5/1-e (7456 sayılı Kanun sonrası güncel oran) uyarınca en az iki tam yıl aktifte yer alan iştirak hisselerinin satışından doğan kazançların %50'si kurumlar vergisinden istisnadır (600.000 × %50 = 300.000 TL). Not: 15.07.2023 sonrası iktisap edilen taşınmazlar için KVK m.5/1-e istisnası kaldırılmıştır.",
    wrongExps: ["%25 oranı 15.07.2023 öncesi iktisaplı taşınmazlar için geçici maddedeki orandır.", "1/3 oranı yoktur.", null, "%75 oranı eski orandır, %50'ye indirilmiştir.", "Tamamı (%100) istisna değildir."],
    tip: "KVK m.5/1-e güncel: İştirak hissesi = %50 istisna | Yeni alınan taşınmaz = İSTİSNA YOK (15.07.2023 öncesi alınan taşınmaz = %25).",
    lawRef: "5520 sayılı KVK m.5/1-e", splPage: null, pdfPage: null,
    sources: ["5520 sayılı KVK", "Finansed 2026/Temmuz Güncelleme Tablosu"],
    verifiedAt: "2026-12-06", verifyStatus: "verified", groupId: "ch15_g2", pastPattern: true, origin: "pilot_2026"
  },

  // ==================== BÖLÜM 16: KİRA GELİRİ VERGİLENDİRME (GMSİ) ====================
  {
    id: "p52", ch: 16, subtopic: "Götürü (%15 / 2 Yıl) ve Gerçek Gider (Konut Faizi Hariç)", diff: "zor", type: "mevzuat",
    q: "19.12.2025 tarihinde yürürlüğe giren 7566 sayılı Kanun m.1 ile 193 sayılı Gelir Vergisi Kanunu m.74/4'te yapılan değişiklik uyarınca, gayrimenkul sermaye iradında gerçek gider yöntemini seçen bir mükellefin kredi faizi indirimi hakkında aşağıdakilerden hangisi doğrudur?",
    opts: [
      "Hem konut hem işyeri kiralarında kredi faizlerinin tamamı gider olarak indirilebilir.",
      "Yalnızca konut kiralarında kredi faizi indirilebilir; işyerlerinde indirilemez.",
      "Konut kiralarında kredi faizlerinin yalnızca %50'si indirilebilir.",
      "Konut kiralarında borç faizlerinin gider olarak indirilmesi kaldırılmış; faiz indirimi yalnızca konutlar hariç kiraya verilen mal ve haklar (işyeri vb.) ile sınırlandırılmıştır.",
      "Hem konutlarda faiz indirimi hem de iktisap bedelinin %5'i indirimi birlikte kaldırılmıştır."
    ],
    ans: 3,
    exp: "7566 sayılı Kanun m.1 ile GVK m.74/4 'Konutlar hariç olmak üzere kiraya verilen mal ve haklar dolayısıyla yapılan ve bunlara sarf olunan borçların faizleri' şeklinde değiştirilmiştir (01.01.2025'ten itibaren geçerli). Konut olarak kiraya verilen 1 adet gayrimenkulün iktisap yılından itibaren 5 yıl süreyle iktisap bedelinin %5'i indirimi ise devam etmektedir.",
    wrongExps: ["Konut kredi faizi indirimi 7566 s.K. ile kaldırılmıştır.", "Tam tersidir: İşyerinde var, konutta yok.", "%50 oranı diye bir düzenleme yoktur.", null, "Konutta %5 iktisap bedeli indirimi (5 yıl, 1 konut) kaldırılmamıştır, devam eder."],
    tip: "2026 SINAVININ EN KRİTİK GÜNCELLEMESİ (7566 s.K.): Konutta kredi faizi gideri YOK; %5 iktisap bedeli indirimi (5 yıl) DEVAM!",
    lawRef: "193 sayılı GVK m.74/4 (7566 s.K. m.1)", splPage: null, pdfPage: null,
    sources: ["7566 sayılı Kanun (RG 19.12.2025)", "SPL 1019 Güncelleme Tablosu (31.12.2025)"],
    verifiedAt: "2026-12-06", verifyStatus: "verified", groupId: "ch16_g2", pastPattern: false, origin: "pilot_2026"
  },
  {
    id: "p53", ch: 16, subtopic: "GMSİ Kapsamı ve Mesken İstisnası (2026: 58.000 TL)", diff: "orta", type: "hesaplama",
    q: "Başka herhangi bir beyana tabi geliri bulunmayan Bayan (S), 2026 takvim yılında tek konutundan toplam 258.000 TL kira geliri elde etmiş ve götürü gider yöntemini seçmiştir. 332 Seri No.lu GVK Tebliği (2026 mesken istisnası: 58.000 TL) uyarınca Bayan (S)'nin beyan edeceği safi kira geliri (vergi matrahı) kaç TL'dir?",
    opts: [
      "170.000 TL",
      "200.000 TL",
      "219.300 TL",
      "161.300 TL",
      "180.000 TL"
    ],
    ans: 0,
    exp: "1) İstisna sonrası tutar = 258.000 − 58.000 = 200.000 TL. 2) Götürü gider (%15) = 200.000 × %15 = 30.000 TL. 3) Safi irat (matrah) = 200.000 − 30.000 = 170.000 TL.",
    wrongExps: [null, "200.000 TL sadece istisna düşülmüş tutardır; %15 götürü gider (30.000 TL) henüz düşülmemiştir.", "219.300 TL istisna düşülmeden %15 uygulanmış hatalı tutardır.", "258.000 üzerinden %15 düşülüp sonra istisna çıkarılırsa yanlış sonuç çıkar; önce istisna düşülür!", "Yanlış götürü gider oranı (%10) kullanılmıştır."],
    tip: "GMSİ Götürü Gider sırası: ÖNCE 58.000 TL istisnayı düş -> KALANIN %15'ini götürü gider olarak düş!",
    lawRef: "193 sayılı GVK m.21, m.74 (Seri No: 332)", splPage: null, pdfPage: null,
    sources: ["193 sayılı GVK", "332 Seri No.lu GVK Tebliği (2026)", "Finansed 2017-2 Sınav Analizi (Stil)"],
    verifiedAt: "2026-12-06", verifyStatus: "verified", groupId: "ch16_g1", pastPattern: true, origin: "pilot_2026"
  },
  {
    id: "p54", ch: 16, subtopic: "GMSİ Kapsamı ve Mesken İstisnası (2026: 58.000 TL)", diff: "orta", type: "istisna",
    q: "193 sayılı Gelir Vergisi Kanunu m.70 uyarınca aşağıdakilerden hangisinden elde edilen gelir Gayrimenkul Sermaye İradı (GMSİ) olarak nitelendirilmez?",
    opts: [
      "Vakfın gelirinden hizmet karşılığı olmayarak alınan hisseler",
      "Zirai faaliyete fiilen iştirak ederek üründen pay alma karşılığı elde edilen gelirler",
      "Zirai faaliyete bilfiil iştirak etmeksizin sadece üründen pay alan arazi sahiplerinin gelirleri",
      "Voli mahalleri ve dalyanların kiraya verilmesinden elde edilen gelirler",
      "Gayrimenkul olarak tescil edilen hakların kiraya verilmesinden elde edilen gelirler"
    ],
    ans: 1,
    exp: "GVK m.70 uyarınca zirai faaliyete bilfiil iştirak etmeksizin sadece üründen pay alan arazi sahiplerinin gelirleri GMSİ sayılır; buna karşılık zirai faaliyete fiilen katılanların elde ettiği gelir zirai kazançtır, GMSİ değildir.",
    wrongExps: ["Vakfın gelirinden hizmet karşılığı olmaksızın alınan hisseler GMSİ sayılır (m.70).", null, "Zirai faaliyete katılmadan sadece üründen pay alma GMSİ'dir.", "Voli mahalleri ve dalyanların kiralanması GMSİ'dir.", "Gayrimenkul olarak tescil edilen hakların kiralanması GMSİ'dir."],
    tip: "Üründen pay almada kritik ayrım: Fiilen tarıma KATILMIYORSA = GMSİ | Fiilen KATILIYORSA = Zirai Kazanç!",
    lawRef: "193 sayılı GVK m.70", splPage: null, pdfPage: null,
    sources: ["193 sayılı GVK", "Finansed 2020-1 Sınav Analizi (Stil)"],
    verifiedAt: "2026-12-06", verifyStatus: "verified", groupId: "ch16_g1", pastPattern: true, origin: "pilot_2026"
  },

  // ==================== BÖLÜM 17: TDUB STATÜSÜ (29.08.2025 GÜNCEL) ====================
  {
    id: "p55", ch: 17, subtopic: "Standartlar & Disiplin Komiteleri ve Cezalar", diff: "kolay", type: "merci",
    q: "Türkiye Değerleme Uzmanları Birliği (TDUB) Statüsü uyarınca, değerleme mesleğinde belli kalitede faaliyet gösterilmesini temin etmek üzere mesleğe ilişkin genel kabul görmüş standartları oluşturmak ve güncellemek hangi komitenin görevidir?",
    opts: [
      "Disiplin Komitesi",
      "Denetleme Kurulu",
      "Standartlar Komitesi",
      "Aday Öneri Komitesi",
      "Mesleki Eğitim Komitesi"
    ],
    ans: 2,
    exp: "TDUB Statüsü uyarınca mesleğe ilişkin genel kabul görmüş değerleme standartlarını oluşturmak ve güncellemek Standartlar Komitesinin görevidir (kararları Yönetim Kurulu onayıyla yürürlüğe girer).",
    wrongExps: ["Disiplin Komitesi disiplin soruşturmalarını yürütür.", "Denetleme Kurulu Birliğin mali ve idari denetimini yapar.", null, "Aday Öneri Komitesi bağımsız YK üye adaylarını belirler.", "Standart oluşturma görevi Standartlar Komitesindedir."],
    tip: "Değerleme standartlarını oluşturan organ = STANDARTLAR KOMİTESİ (2022'de soruldu).",
    lawRef: "TDUB Statüsü m.24", splPage: null, pdfPage: null,
    sources: ["TDUB Statüsü", "Finansed 2022-1 Sınav Analizi (Stil)"],
    verifiedAt: "2026-12-06", verifyStatus: "verified", groupId: "ch17_g3", pastPattern: true, origin: "pilot_2026"
  },
  {
    id: "p56", ch: 17, subtopic: "Genel Kurul, Yönetim ve Denetleme Kurulu (3 Yıl)", diff: "orta", type: "coklu",
    q: "29.08.2025 tarihli 10288 sayılı CBK ile değişik TDUB Statüsü (m.16, m.20, m.28) uyarınca aşağıdakilerden hangisi doğrudur?",
    opts: [
      "Yönetim Kurulu ve Denetleme Kurulu üyelerinin görev süresi 2 yıldır.",
      "Birlik üyeliğinin askıya alınması disiplin cezası en fazla 12 aya kadar verilebilir.",
      "Olağan Genel Kurul her yıl Mayıs ayında toplanır.",
      "Yönetim Kurulu ve Denetleme Kurulu üyelerinin görev süresi 3 yıldır; Birlik üyeliğinin askıya alınması cezası en fazla 6 ayı aşamaz.",
      "Denetleme Kurulu 5 asıl ve 5 yedek üyeden oluşur."
    ],
    ans: 3,
    exp: "29.08.2025 tarihli değişiklik sonrası TDUB Yönetim Kurulu (7 asıl, 7 yedek) ve Denetleme Kurulu (3 asıl, 3 yedek) görev süresi 3 yıldır; Olağan Genel Kurul Kasım ayında toplanır; Birlik üyeliğinin askıya alınması disiplin cezası ise 6 ayı aşamaz (Statü m.28).",
    wrongExps: ["2 yıl eski süredir; 29.08.2025'te 3 yıla çıkarıldı.", "Askıya alma cezası en fazla 6 aydır, 12 ay değil.", "29.08.2025 değişikliğiyle Olağan Genel Kurul Kasım ayına alındı.", null, "Denetleme Kurulu 3 asıl + 3 yedek üyeden oluşur (YK 7 asıl + 7 yedek)."],
    tip: "TDUB 29.08.2025 özeti: YK (7+7) & DK (3+3) = 3 YIL | Olağan GK = KASIM | Askıya alma cezası = MAX 6 AY!",
    lawRef: "TDUB Statüsü m.11, m.16, m.20, m.28 (RG 29.08.2025)", splPage: null, pdfPage: null,
    sources: ["TDUB Statüsü (RG 29.08.2025)", "Finansed 2020-1 & 2026/Temmuz Güncelleme Tablosu"],
    verifiedAt: "2026-12-06", verifyStatus: "verified", groupId: "ch17_g2", pastPattern: true, origin: "pilot_2026"
  }
];
