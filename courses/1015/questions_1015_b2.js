// SPL 1015 (İnşaat ve Gayrimenkul Muhasebesi) Soru Bankası — Batch 2 (75 Özgün, Derinlemesine Doğrulanmış Soru)
// MKT: 30.06.2026 | Doğrulama Tarihi: 2026-12-10 | Bölümler: 4 (35 soru), 5 (40 soru)
const QUESTIONS_1015_B2 = [
  {
    "id": "a2_1",
    "course_id": "1015",
    "ch": 4,
    "subtopic": "Özel İnşaat ve Maliyet Hesapları",
    "diff": "kolay",
    "type": "mevzuat",
    "q": "Kendi nam ve hesabına satmak üzere konut veya işyeri inşa eden bir özel inşaat işletmesinde (7/A seçeneği) üretim maliyetlerinin mamul satışına kadar izlediği doğru hesap akışı aşağıdakilerden hangisidir?",
    "opts": [
      "740 Hizmet Üretim Maliyeti → 170 Yıllara Yaygın İnşaat Maliyetleri → 622 Satılan Hizmet Maliyeti",
      "790 İlk Madde ve Malzeme Giderleri → 258 Yapılmakta Olan Yatırımlar → 252 Binalar",
      "710/720/730 Üretim Giderleri → 151 Yarı Mamuller → 152 Mamuller → 620 Satılan Mamuller Maliyeti",
      "153 Ticari Mallar → 151 Yarı Mamuller → 350 Hakediş Bedelleri → 621 Satılan Ticari Mallar Maliyeti",
      "770 Genel Yönetim Giderleri → 150 İlk Madde ve Malzeme → 152 Mamuller → 632 Genel Yönetim Giderleri"
    ],
    "ans": 2,
    "exp": "Özel inşaat işletmeleri üretim işletmesi niteliğindedir; 7/A seçeneğinde maliyetler 710, 720 ve 730 hesaplarda toplanıp yansıtma hesapları aracılığıyla 151 Yarı Mamuller'e, inşaat bitince 152 Mamuller'e ve satış yapılınca 620 Satılan Mamuller Maliyeti'ne aktarılır.",
    "wrongExps": [
      "740 → 170 → 622 akışı özel inşaatlarda değil, GVK m.42 kapsamındaki yıllara yaygın inşaat taahhüt işlerinde kullanılır.",
      "258 → 252 akışı satmak üzere yapılan özel inşaatlar için değil, işletmenin kendi kullanımı için inşa ettiği binalar içindir.",
      null,
      "153 Ticari Mallar ve 350 Hakediş Bedelleri hesapları özel inşaat üretim akışının bir parçası değildir.",
      "770 Genel Yönetim Giderleri dönem gideridir ve stok üretim maliyet akışına (152 Mamuller) dahil edilmez."
    ],
    "tip": "Özel inşaat = Üretim işletmesi (710/720/730 → 151 → 152 → 620); Taahhüt inşaatı = Hizmet işletmesi (740 → 170 → 622).",
    "lawRef": "MSUGT (Tekdüzen Hesap Planı)",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "MSUGT Tekdüzen Hesap Planı",
      "SPL 1015 Müfredatı (3.3)"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch4_ozel_akis",
    "groupId": "k15_ch4_ozel_akis",
    "pastPattern": true,
    "origin": "1015_b2"
  },
  {
    "id": "a2_2",
    "course_id": "1015",
    "ch": 4,
    "subtopic": "Özel İnşaat ve Maliyet Hesapları",
    "diff": "kolay",
    "type": "mevzuat",
    "q": "Satmak amacıyla konut projesi yürüten bir özel inşaat işletmesi, 150 İlk Madde ve Malzeme hesabında izlediği inşaat demiri ve hazır betonu şantiyede üretime sevk ettiğinde aşağıdaki hesaplardan hangisini borçlandırır?",
    "opts": [
      "710 Direkt İlk Madde ve Malzeme Giderleri",
      "720 Direkt İşçilik Giderleri",
      "730 Genel Üretim Giderleri",
      "740 Hizmet Üretim Maliyeti",
      "151 Yarı Mamuller - Üretim"
    ],
    "ans": 0,
    "exp": "İnşaatın ana bünyesine doğrudan giren ve hangi yapı için ne kadar tüketildiği doğrudan izlenebilen demir, beton, tuğla gibi malzemeler depodan (150) çekildiğinde 710 Direkt İlk Madde ve Malzeme Giderleri hesabına borç kaydedilir.",
    "wrongExps": [
      null,
      "720 Direkt İşçilik Giderleri yalnızca inşaatta doğrudan çalışan işçilerin ücret ve SGK primleri için kullanılır.",
      "730 Genel Üretim Giderleri yapıya doğrudan yüklenemeyen yardımcı malzeme, şantiye elektriği ve amortisman gibi giderleri izler.",
      "740 Hizmet Üretim Maliyeti özel inşaatlarda değil, taahhüt (hizmet) niteliğindeki inşaat işlerinde kullanılır.",
      "151 Yarı Mamuller hesabına aktarım doğrudan 150'den değil, dönem sonunda 711/721/731 yansıtma hesapları üzerinden yapılır."
    ],
    "tip": "Demir, çimento, hazır beton ve tuğla özel inşaatta 150'den 710'a aktarılır.",
    "lawRef": "MSUGT (710 Hesap İşleyişi)",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "MSUGT Tekdüzen Hesap Planı"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch4_710_malzeme",
    "groupId": "k15_ch4_710_malzeme",
    "pastPattern": true,
    "origin": "1015_b2"
  },
  {
    "id": "a2_3",
    "course_id": "1015",
    "ch": 4,
    "subtopic": "Özel İnşaat ve Maliyet Hesapları",
    "diff": "orta",
    "type": "vaka",
    "q": "Kuzey Yapı A.Ş., kaba inşaatı devam eden konut projesindeki bir daire için alıcıyla satış vaadi sözleşmesi imzalamış ve banka hesabına 1.500.000 TL peşinat tahsil etmiştir. Bu tahsilatın muhasebe kaydında alacaklandırılması gereken hesap hangisidir?",
    "opts": [
      "600 Yurt İçi Satışlar",
      "350 Yıllara Yaygın İnşaat ve Onarım Hakediş Bedelleri",
      "380 Gelecek Aylara Ait Gelirler",
      "340 Alınan Sipariş Avansları",
      "151 Yarı Mamuller - Üretim"
    ],
    "ans": 3,
    "exp": "Özel inşaatlarda konutun fiili teslimi veya tapu tescili gerçekleşmeden önce müşterilerden alınan peşinat ve taksitler hasılat sayılmaz; işletmenin teslim borcunu göstermek üzere 340 Alınan Sipariş Avansları hesabına alacak kaydedilir.",
    "wrongExps": [
      "600 Yurt İçi Satışlar hesabı ancak dairenin alıcıya fiilen teslimi veya tapuda devri gerçekleştiğinde alacaklandırılır.",
      "350 hesabı yalnızca GVK m.42 kapsamındaki yıllara yaygın inşaat taahhüt işlerinde idareden alınan hakedişler için kullanılır.",
      "380 Gelecek Aylara Ait Gelirler, peşin tahsil edilen kira veya faiz gibi dönem gelirleri için kullanılır; mal/konut satış avansı 340'ta izlenir.",
      null,
      "151 Yarı Mamuller maliyet hesabıdır; müşteri tahsilatlarıyla alacaklandırılarak inşaat maliyetinden düşülmez."
    ],
    "tip": "Maketten/topraktan konut satışında teslim öncesi alınan her peşinat 340 Alınan Sipariş Avansları'dır; 600 yazılmaz!",
    "lawRef": "MSUGT (340 Hesap), VUK",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "MSUGT Tekdüzen Hesap Planı"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch4_340_avans",
    "groupId": "k15_ch4_340_avans",
    "pastPattern": true,
    "origin": "1015_b2"
  },
  {
    "id": "a2_4",
    "course_id": "1015",
    "ch": 4,
    "subtopic": "Özel İnşaat ve Maliyet Hesapları",
    "diff": "orta",
    "type": "karsilastirma",
    "q": "Özel inşaat işletmesinde (7/A seçeneği) doğrudan sıva ve duvar örme işinde çalışan ustaların brüt ücretleri ile şantiye şefinin maaşı ve şantiye elektrik giderleri sırasıyla hangi maliyet hesaplarında izlenir?",
    "opts": [
      "710 Direkt İlk Madde ve Malzeme — 770 Genel Yönetim Giderleri",
      "720 Direkt İşçilik Giderleri — 730 Genel Üretim Giderleri",
      "730 Genel Üretim Giderleri — 720 Direkt İşçilik Giderleri",
      "720 Direkt İşçilik Giderleri — 770 Genel Yönetim Giderleri",
      "740 Hizmet Üretim Maliyeti — 760 Pazarlama Satış ve Dağıtım Giderleri"
    ],
    "ans": 1,
    "exp": "Doğrudan inşa faaliyetinde çalışan ustaların ücretleri 720 Direkt İşçilik Giderleri'nde; üretim sürecini yöneten ve destekleyen şantiye şefi maaşı (endirekt işçilik) ile şantiye elektrik giderleri ise 730 Genel Üretim Giderleri'nde izlenir.",
    "wrongExps": [
      "İşçi ücretleri 710 malzeme hesabına yazılmaz; şantiye giderleri ise merkez yönetimi (770) değil üretim maliyeti (730) unsurudur.",
      null,
      "Sıralama ters verilmiştir; ustalar direkt işçilik (720), şantiye şefi ve şantiye elektriği ise genel üretim gideridir (730).",
      "Şantiye şefi ve şantiye elektriği genel merkeze değil doğrudan şantiye üretimine ait olduğundan 770 değil 730'da izlenir.",
      "740 özel inşaatta kullanılmaz; şantiye elektriği de pazarlama gideri (760) değildir."
    ],
    "tip": "Şantiyedeki endirekt işçilik (şantiye şefi, bekçi), enerji ve şantiye amortismanı 730 GÜG'dür; merkez ofis giderleri 770'tir.",
    "lawRef": "MSUGT (720 ve 730 Hesaplar)",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "MSUGT Tekdüzen Hesap Planı"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch4_720_730",
    "groupId": "k15_ch4_720_730",
    "pastPattern": true,
    "origin": "1015_b2"
  },
  {
    "id": "a2_5",
    "course_id": "1015",
    "ch": 4,
    "subtopic": "Özel İnşaat ve Maliyet Hesapları",
    "diff": "orta",
    "type": "hesaplama",
    "q": "Bir özel inşaat işletmesinin 2026 yılında henüz tamamlanmamış konut projesi için yaptığı harcamalar; 710 Direkt İlk Madde ve Malzeme Giderleri 4.200.000 TL, 720 Direkt İşçilik Giderleri 1.800.000 TL, 730 Genel Üretim Giderleri 1.200.000 TL ve 770 Genel Yönetim Giderleri 600.000 TL'dir. 31.12.2026 bilançosunda 151 Yarı Mamuller hesabında raporlanacak tutar kaç TL'dir?",
    "opts": [
      "4.200.000 TL",
      "6.000.000 TL",
      "6.600.000 TL",
      "7.800.000 TL",
      "7.200.000 TL"
    ],
    "ans": 4,
    "exp": "151 Yarı Mamuller hesabına yalnızca üretim maliyetleri (710 + 720 + 730) yansıtma hesapları (711/721/731) üzerinden aktarılır: 4.200.000 + 1.800.000 + 1.200.000 = 7.200.000 TL. 770 Genel Yönetim Giderleri (600.000 TL) dönem gideri olarak 632'ye aktarılır.",
    "wrongExps": [
      "Yalnızca 710 malzeme tutarı alınmış, 720 direkt işçilik ve 730 genel üretim giderleri ihmal edilmiştir.",
      "730 Genel Üretim Giderleri (1.200.000 TL) üretim maliyetine dahil edilmemiştir.",
      "730 yerine dönem gideri olan 770 Genel Yönetim Giderleri (600.000 TL) hatalı olarak eklenmiştir.",
      "Dönem gideri niteliğindeki 770 Genel Yönetim Giderleri (600.000 TL) stok maliyetine hatalı olarak dahil edilmiştir.",
      null
    ],
    "tip": "151 Yarı Mamuller = 710 + 720 + 730. Genel yönetim (770) ve pazarlama (760) giderleri dönem gideridir, 151'e girmez!",
    "lawRef": "MSUGT (151, 711, 721, 731 Hesaplar)",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "MSUGT Tekdüzen Hesap Planı"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch4_151_yansitma",
    "groupId": "k15_ch4_151_yansitma",
    "pastPattern": true,
    "origin": "1015_b2"
  },
  {
    "id": "a2_6",
    "course_id": "1015",
    "ch": 4,
    "subtopic": "Özel İnşaat ve Maliyet Hesapları",
    "diff": "zor",
    "type": "hesaplama",
    "q": "Toplam inşaat maliyeti 24.000.000 TL olan bir özel inşaat projesinde her biri 120 m² olan 10 adet daire ve her biri 300 m² olan 4 adet dükkân tamamlanmıştır. Maliyetlerin brüt m² esasına göre dağıtıldığı projede 6 daire ve 1 dükkân satıldığında 620 Satılan Mamuller Maliyeti hesabına aktarılacak tutar kaç TL'dir?",
    "opts": [
      "9.000.000 TL",
      "10.200.000 TL",
      "11.400.000 TL",
      "12.000.000 TL",
      "13.800.000 TL"
    ],
    "ans": 1,
    "exp": "Toplam satılabilir alan = (10 × 120) + (4 × 300) = 1.200 + 1.200 = 2.400 m². Birim m² maliyeti = 24.000.000 / 2.400 = 10.000 TL/m². Bir daire maliyeti = 120 × 10.000 = 1.200.000 TL; bir dükkân maliyeti = 300 × 10.000 = 3.000.000 TL. Satılanların maliyeti (620) = (6 × 1.200.000) + (1 × 3.000.000) = 7.200.000 + 3.000.000 = 10.200.000 TL'dir.",
    "wrongExps": [
      "Satılan 1 dükkânın 300 m² yerine 180 m² olarak hesaplanması veya bir dairenin eksik sayılması sonucu oluşan hatalı tutardır.",
      null,
      "Satılan 7 bağımsız bölüm için 6 yerine 7 daire maliyeti ve 1 dükkân maliyeti toplanarak 1.200.000 TL fazla hesaplanmıştır.",
      "Toplam 14 bağımsız bölüm eşit varsayılarak 7/14 = %50 oranıyla 12.000.000 TL bulunmuştur; oysa dağıtım m² esaslıdır.",
      "Satılanlar yerine stokta kalan 4 daire ve 3 dükkânın maliyeti (4×1,2M + 3×3M = 13.800.000 TL) hesaplanmıştır."
    ],
    "tip": "m² dağıtımında önce toplam satılabilir alanı bul, sonra 1 m² maliyetini çıkarıp satılan toplam m² ile çarp!",
    "lawRef": "VUK m.275, MSUGT (152 ve 620 Hesaplar)",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "VUK m.275",
      "MSUGT Tekdüzen Hesap Planı"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch4_m2_dagitim",
    "groupId": "k15_ch4_m2_dagitim",
    "pastPattern": true,
    "origin": "1015_b2"
  },
  {
    "id": "a2_7",
    "course_id": "1015",
    "ch": 4,
    "subtopic": "Özel İnşaat ve Maliyet Hesapları",
    "diff": "zor",
    "type": "hesaplama",
    "q": "Toplam maliyeti 18.000.000 TL olarak tamamlanan özel inşaat projesinde 4 adet A tipi daire (her biri 100 şerefiye puanı), 4 adet B tipi daire (her biri 125 şerefiye puanı) ve 2 adet C tipi dubleks (her biri 150 şerefiye puanı) bulunmaktadır. Maliyetlerin şerefiye puanına göre dağıtılması hâlinde bir adet C tipi dubleksin birim maliyeti kaç TL'dir?",
    "opts": [
      "1.500.000 TL",
      "1.800.000 TL",
      "1.875.000 TL",
      "2.250.000 TL",
      "2.700.000 TL"
    ],
    "ans": 3,
    "exp": "Toplam şerefiye puanı = (4 × 100) + (4 × 125) + (2 × 150) = 400 + 500 + 300 = 1.200 puan. Bir puanın maliyeti = 18.000.000 / 1.200 = 15.000 TL/puan. Bir adet C tipi dubleks maliyeti = 150 × 15.000 = 2.250.000 TL'dir.",
    "wrongExps": [
      "1.500.000 TL, 100 şerefiye puanlı bir adet A tipi dairenin birim maliyetidir (100 × 15.000 TL).",
      "1.800.000 TL, şerefiye puanları dikkate alınmadan 18.000.000 TL'nin 10 bağımsız bölüme eşit bölünmesiyle bulunur.",
      "1.875.000 TL, 125 şerefiye puanlı bir adet B tipi dairenin birim maliyetidir (125 × 15.000 TL).",
      null,
      "2.700.000 TL, toplam şerefiye puanının 1.000 puan olarak hatalı toplanmasıyla (18.000 × 150) elde edilmiştir."
    ],
    "tip": "Şerefiye dağıtımı: Toplam Puan = Σ(Adet × Puan), Birim Puan Maliyeti = Toplam Maliyet / Toplam Puan.",
    "lawRef": "VUK m.275, Maliyet Muhasebesi Esasları",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "VUK m.275",
      "SPL 1015 Müfredatı (3.3)"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch4_serefiye_dagitim",
    "groupId": "k15_ch4_serefiye_dagitim",
    "pastPattern": true,
    "origin": "1015_b2"
  },
  {
    "id": "a2_8",
    "course_id": "1015",
    "ch": 4,
    "subtopic": "Özel İnşaat ve Maliyet Hesapları",
    "diff": "orta",
    "type": "olumsuz",
    "q": "Özel inşaat işletmelerinde bağımsız bölüm satışına ilişkin hasılatın (600 Yurt İçi Satışlar) ve satılan mamul maliyetinin (620 SMM) muhasebeleştirilmesi bakımından aşağıdaki olaylardan hangisi tek başına hasılat kaydı için yeterli DEĞİLDİR?",
    "opts": [
      "İnşaat devam ederken alıcı ile noter huzurunda satış vaadi sözleşmesi imzalanıp bedelin %50'sinin tahsil edilmesi",
      "Tamamlanan konutun alıcı adına tapu sicilinde tescil edilerek mülkiyetin devredilmesi",
      "Tapu tescili henüz yapılmamış olsa da tamamlanan konutun anahtarlarının alıcıya teslim edilerek fiilen kullanıma açılması",
      "İskânı alınmış işyerinin tapuda alıcıya devredilip satış faturasının düzenlenmesi",
      "Tamamlanan dairenin fiilen alıcının tasarrufuna bırakılıp elektrik ve su aboneliklerinin alıcı adına geçirilmesi"
    ],
    "ans": 0,
    "exp": "İnşaat devam ederken satış vaadi sözleşmesi imzalanması ve peşinat tahsil edilmesi teslim niteliği taşımaz; alınan bedel 340 Alınan Sipariş Avansları hesabında izlenir ve hasılat kaydı yapılmaz.",
    "wrongExps": [
      null,
      "Tapu sicilinde mülkiyetin alıcı adına tescil edilmesi kesin teslim hükmündedir ve hasılat kaydını gerektirir.",
      "VUK ve KDVK uygulamasında tapu öncesi fiili teslim ve kullanıma açma da teslim sayılır; hasılat doğar.",
      "İskânlı işyerinin tapuda devri ve faturalanması hasılat ve SMM kaydının tüm şartlarını sağlar.",
      "Dairenin fiilen alıcının tasarrufuna bırakılması ve abonelik devri fiili teslimin göstergesidir; hasılat kaydı yapılır."
    ],
    "tip": "Satış vaadi sözleşmesi ve kapora/peşinat = 340 Avans; Tapu tescili veya fiili teslim = 600 Hasılat!",
    "lawRef": "VUK m.229–231, KDVK m.10",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "VUK",
      "KDV Genel Uygulama Tebliği"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch4_hasilat_anis",
    "groupId": "k15_ch4_hasilat_anis",
    "pastPattern": true,
    "origin": "1015_b2"
  },
  {
    "id": "a2_9",
    "course_id": "1015",
    "ch": 4,
    "subtopic": "Özel İnşaat ve Maliyet Hesapları",
    "diff": "zor",
    "type": "vaka",
    "q": "Bir özel inşaat firması tamamladığı dairenin anahtarlarını 10 Kasım 2026 tarihinde alıcıya teslim etmiş, alıcı aynı ay daireye taşınarak elektrik ve su aboneliklerini üzerine almıştır. Ancak tapu devri 20 Ocak 2027 tarihinde gerçekleşmiştir. Vergi mevzuatı ve dönemsellik ilkesi uyarınca bu satışın hasılatı ve KDV'si hangi dönemde doğmuştur?",
    "opts": [
      "Hem hasılat hem KDV tapu tescil tarihi olan Ocak 2027'de doğar.",
      "KDV Kasım 2026'da doğar, ancak kurumlar vergisi hasılatı Ocak 2027'de beyan edilir.",
      "Hasılat Ocak 2027'de, satılan mamul maliyeti ise Kasım 2026'da kaydedilir.",
      "Hasılat ve KDV, konutun yapı kullanma izninin alındığı tarihten bağımsız olarak 2027 geçici vergi döneminde doğar.",
      "Fiili teslim Kasım 2026 tarihinde gerçekleştiği için hasılat ve KDV Kasım 2026 döneminde doğar."
    ],
    "ans": 4,
    "exp": "Vergi hukukunda ve özün önceliği ilkesi uyarınca gayrimenkulün tapudan önce fiilen alıcının tasarrufuna bırakılması (anahtar teslimi, oturuma başlama, abonelik devri) teslim hükmündedir; bu nedenle fatura Kasım 2026'da (7 gün içinde) düzenlenir, hasılat ve KDV Kasım 2026'da doğar.",
    "wrongExps": [
      "Tapu devrinden önce fiili teslim ve kullanım başladığında vergiyi doğuran olay tapu tarihine ertelenemez.",
      "Fiili teslim hem KDVK m.10 hem de gelir/kurumlar vergisi ticari kazanç tahakkuk esası bakımından aynı dönemde (Kasım 2026) sonuç doğurur.",
      "Dönemsellik ve eşleştirme ilkesi gereği hasılat ile o hasılata ilişkin SMM farklı yıllara kaydedilemez.",
      "Vergiyi doğuran olay 2027'ye sarkmaz; fiili teslim tarihi olan Kasım 2026 esas alınır.",
      null
    ],
    "tip": "Tapu tescili ile fiili teslimden HANGİSİ ÖNCE gerçekleşirse vergiyi doğuran olay (fatura, KDV, 600 hasılat) o tarihte doğar!",
    "lawRef": "KDVK m.10/a, VUK m.231/5, MSUGT (Özün Önceliği)",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "KDV Genel Uygulama Tebliği",
      "VUK"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch4_fiili_teslim",
    "groupId": "k15_ch4_fiili_teslim",
    "pastPattern": true,
    "origin": "1015_b2"
  },
  {
    "id": "a2_10",
    "course_id": "1015",
    "ch": 4,
    "subtopic": "Özel İnşaat ve Maliyet Hesapları",
    "diff": "orta",
    "type": "oncul",
    "q": "Özel inşaat işletmesinde inşaatı tamamen bitirilip yapı kullanma izni (iskân) alınmış ancak 31 Aralık itibarıyla henüz satılmamış dairelere ilişkin aşağıdaki ifadelerden hangileri doğrudur?\nI. Bilançonun Dönen Varlıklar grubunda 152 Mamuller hesabında raporlanır.\nII. Satılmamış olsalar dahi yıl sonunda 620 Satılan Mamuller Maliyeti hesabına aktarılır.\nIII. Satış gerçekleşmediği için gelir tablosunda bu dairelere ilişkin hasılat veya maliyet gösterilmez.",
    "opts": [
      "Yalnız I",
      "I ve II",
      "I ve III",
      "II ve III",
      "I, II ve III"
    ],
    "ans": 2,
    "exp": "Tamamlanmış ancak henüz satılmamış daireler 151'den 152 Mamuller hesabına aktarılır ve bilançoda Dönen Varlıklar altında stok olarak raporlanır (I doğru). Satış gerçekleşmediği için 620 SMM'ye aktarılmaz ve gelir tablosunu etkilemez (II yanlış, III doğru).",
    "wrongExps": [
      "III. öncül de doğrudur; satılmayan mamullerin maliyeti gelir tablosuna değil bilançoya yansır.",
      "II. öncül yanlıştır; satılmayan dairelerin maliyeti 620 SMM'ye aktarılırsa dönem kârı haksız yere düşürülmüş olur.",
      null,
      "II. öncül yanlıştır ve I. öncül doğrudur; tamamlanan stoklar 152 Mamuller hesabında yer alır.",
      "II. öncül yanlış olduğundan tüm öncüller birlikte doğru olamaz."
    ],
    "tip": "Tamamlandı + Satılmadı = 152 Mamuller (Bilanço); Tamamlandı + Satıldı = 620 SMM (Gelir Tablosu).",
    "lawRef": "MSUGT (152 ve 620 Hesaplar)",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "MSUGT Tekdüzen Hesap Planı"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch4_tamamlanmis_sunum",
    "groupId": "k15_ch4_tamamlanmis_sunum",
    "pastPattern": false,
    "origin": "1015_b2"
  },
  {
    "id": "a2_11",
    "course_id": "1015",
    "ch": 4,
    "subtopic": "Özel İnşaat ve Maliyet Hesapları",
    "diff": "zor",
    "type": "hesaplama",
    "q": "Bir özel inşaat işletmesi, daha önce alıcıdan 4.500.000 TL sipariş avansı aldığı 120 m²'lik konutu tamamlamış ve KDV hariç 6.000.000 TL (%10 KDV) bedelle tapuda devretmiştir. Avans mahsup edildikten sonra kalan tutar alıcı tarafından işletmenin banka hesabına yatırılmıştır. Bu satış kaydında 102 Bankalar hesabına borç ve 600 Yurt İçi Satışlar hesabına alacak kaydedilecek tutarlar sırasıyla kaç TL'dir?",
    "opts": [
      "2.100.000 TL — 6.000.000 TL",
      "1.500.000 TL — 6.000.000 TL",
      "2.100.000 TL — 6.600.000 TL",
      "1.500.000 TL — 1.500.000 TL",
      "6.600.000 TL — 6.000.000 TL"
    ],
    "ans": 0,
    "exp": "KDV dahil fatura toplamı = 6.000.000 + (6.000.000 × %10) = 6.600.000 TL'dir. Daha önce alınan 4.500.000 TL avans (340 borç) mahsup edildiğinde bankaya yatan tutar (102 borç) = 6.600.000 − 4.500.000 = 2.100.000 TL olur. 600 Yurt İçi Satışlar hesabına ise KDV hariç 6.000.000 TL alacak yazılır (391 Hesaplanan KDV = 600.000 TL).",
    "wrongExps": [
      null,
      "Bankaya yatan tutar hesaplanırken 600.000 TL tutarındaki %10 KDV (391) ihmal edilmiştir.",
      "600 Yurt İçi Satışlar hesabına KDV dahil 6.600.000 TL değil, KDV hariç 6.000.000 TL kaydedilir.",
      "Hasılat olarak yalnızca kalan tahsilat yazılamaz; konutun tamamının satış bedeli 600'e alacak kaydedilir.",
      "Daha önce alınan 4.500.000 TL'lik 340 avans mahsup edilmeden tüm fatura bedeli bankaya yazılmıştır."
    ],
    "tip": "Satış kaydı: 340 Avanslar (B) + 102 Bankalar (B) = 600 Satışlar (A) + 391 Hesaplanan KDV (A).",
    "lawRef": "MSUGT (102, 340, 391, 600 Hesaplar)",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "MSUGT Tekdüzen Hesap Planı"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch4_avans_mahsup",
    "groupId": "k15_ch4_avans_mahsup",
    "pastPattern": true,
    "origin": "1015_b2"
  },
  {
    "id": "a2_12",
    "course_id": "1015",
    "ch": 4,
    "subtopic": "Özel İnşaat ve Maliyet Hesapları",
    "diff": "orta",
    "type": "karsilastirma",
    "q": "Özel inşaat işletmesinin konut projesini tanıtmak amacıyla satış ofisinde yaptığı reklam harcamaları (760) ile genel merkez muhasebe personeli maaşları (770) dönem sonunda nasıl muhasebeleştirilir?",
    "opts": [
      "731 Yansıtma hesabıyla 151 Yarı Mamuller hesabına aktarılıp inşaat maliyetine eklenir.",
      "Tamamlanan dairelerin m² oranına göre 152 Mamuller hesabına dağıtılır.",
      "Gelecek yıllara ait gider olarak 280 hesabında aktifleştirilip satış yılında giderleştirilir.",
      "170 Yıllara Yaygın İnşaat Maliyetleri hesabına devredilerek iş bitimine kadar bekletilir.",
      "761 ve 771 yansıtma hesaplarıyla doğrudan 631 ve 632 dönem giderlerine aktarılır."
    ],
    "ans": 4,
    "exp": "Tekdüzen Hesap Planı ve TMS 2/VUK maliyet esasları gereği pazarlama-satış giderleri (760) ile genel yönetim giderleri (770) üretim maliyetine dahil edilmez; dönem sonunda 761/771 yansıtma hesaplarıyla 631 ve 632 faaliyet giderlerine aktarılarak dönem kâr/zararına yansıtılır.",
    "wrongExps": [
      "760 ve 770 hesapları üretim gideri değildir; 151 Yarı Mamuller'e yalnızca 710, 720 ve 730 aktarılır.",
      "Reklam ve merkez yönetim giderleri stok maliyetine (152 Mamuller) eklenemez.",
      "Gerçekleşmiş dönem reklam ve genel merkez maaş giderleri 280 hesabında ertelenemez.",
      "170 hesabı özel inşaatlarda değil yıllara yaygın taahhüt işlerinde kullanılır.",
      null
    ],
    "tip": "760 (Pazarlama) ve 770 (Genel Yönetim) özel inşaatta stok maliyetine girmez; doğrudan 631 ve 632 dönem gideridir.",
    "lawRef": "MSUGT (760, 770, 631, 632), VUK m.275",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "MSUGT Tekdüzen Hesap Planı",
      "VUK m.275"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch4_donem_gideri",
    "groupId": "k15_ch4_donem_gideri",
    "pastPattern": false,
    "origin": "1015_b2"
  },
  {
    "id": "a2_13",
    "course_id": "1015",
    "ch": 4,
    "subtopic": "Özel İnşaat ve Maliyet Hesapları",
    "diff": "zor",
    "type": "hesaplama",
    "q": "İki takvim yılında tamamlanan bir özel inşaat projesinde 2025 yılı üretim maliyeti 9.000.000 TL (yıl sonunda 151 hesabına devredilmiş), 2026 yılı üretim maliyeti 6.000.000 TL'dir. 2026 yılında 10 adet eşdeğer daire tamamlanarak 152 Mamuller'e alınmış ve bunların 7 adedi tanesi KDV hariç 2.200.000 TL'den satılmıştır. 2026 yılı brüt satış kârı ve yıl sonu 152 Mamuller bakiyesi sırasıyla kaç TL'dir?",
    "opts": [
      "4.900.000 TL — 3.000.000 TL",
      "4.200.000 TL — 4.500.000 TL",
      "4.900.000 TL — 4.500.000 TL",
      "6.400.000 TL — 4.500.000 TL",
      "9.400.000 TL — 1.800.000 TL"
    ],
    "ans": 2,
    "exp": "Toplam inşaat maliyeti = 9.000.000 + 6.000.000 = 15.000.000 TL. Birim daire maliyeti = 15.000.000 / 10 = 1.500.000 TL. 7 dairenin satış hasılatı = 7 × 2.200.000 = 15.400.000 TL; 620 SMM = 7 × 1.500.000 = 10.500.000 TL. Brüt satış kârı = 15.400.000 − 10.500.000 = 4.900.000 TL. Stokta kalan 3 dairenin 152 Mamuller bakiyesi = 3 × 1.500.000 = 4.500.000 TL'dir.",
    "wrongExps": [
      "Kalan 3 dairenin maliyeti 4.500.000 TL'dir; 3.000.000 TL yalnızca 2 dairenin maliyetine karşılık gelir.",
      "Brüt satış kârı 6 daire üzerinden (6 × 700.000 = 4.200.000 TL) eksik hesaplanmıştır.",
      null,
      "2025'ten devreden 9.000.000 TL yerine yalnızca 2026 maliyetiyle hatalı kâr türetilmiştir.",
      "9.000.000 TL ilk yıl maliyeti 152'ye eklenmeden yalnızca 6.000.000 TL üzerinden hesaplama yapılmıştır."
    ],
    "tip": "Çok yıllık özel inşaatta önceki yılın 151 bakiyesi ile bitim yılı üretim maliyetleri toplanarak 152 Mamuller'e aktarılır.",
    "lawRef": "MSUGT (151, 152, 600, 620 Hesaplar)",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "MSUGT Tekdüzen Hesap Planı"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch4_ikiyillik_ozel",
    "groupId": "k15_ch4_ikiyillik_ozel",
    "pastPattern": true,
    "origin": "1015_b2"
  },
  {
    "id": "a2_14",
    "course_id": "1015",
    "ch": 4,
    "subtopic": "Özel İnşaat ve Maliyet Hesapları",
    "diff": "kolay",
    "type": "sure",
    "q": "Kendi arsası üzerine 2025 yılında başlayıp 2027 yılında tamamlayacağı konutları satmak amacıyla inşa eden bir özel inşaat şirketinin GVK m.42 ve geçici vergi karşısındaki durumu hakkında hangisi doğrudur?",
    "opts": [
      "İnşaat 1 yıldan uzun sürdüğü için GVK m.42 kapsamındadır ve geçici vergiye tabi değildir.",
      "GVK m.42 kapsamı dışındadır; satışlar gerçekleştikçe geçici vergi dönemlerinde beyan edilir.",
      "Yalnızca 2027 yılı sonunda tek seferde %5 stopaj ödeyerek gelir vergisinden istisna olur.",
      "İnşaat devam ederken alınan her avans tutarı üzerinden geçici vergi hesaplanmak zorundadır.",
      "Birden fazla yıla yayıldığı için maliyetler 170, satış avansları ise 350 hesapta izlenir."
    ],
    "ans": 1,
    "exp": "GVK m.42 yalnızca başkası hesabına yapılan taahhüt işlerini kapsar. Özel inşaatlar kaç yıl sürerse sürsün GVK m.42 kapsamında değildir; genel esaslara ve geçici vergiye tabidir, ancak kâr/zarar teslimin yapıldığı geçici vergi döneminde doğar.",
    "wrongExps": [
      "Özel inşaatta 'taahhüt' unsuru bulunmadığından birden fazla yıla yayılması GVK m.42 kapsamına girmesini sağlamaz.",
      null,
      "Özel inşaat satışlarında %5 yıllara yaygın inşaat stopajı uygulanmaz ve vergi istisnası söz konusu değildir.",
      "Alınan avanslar hasılat değildir; geçici vergi matrahı avans tahsilinde değil teslim/tapu devrinde doğar.",
      "170 ve 350 hesapları özel inşaatlarda değil yalnızca yıllara yaygın taahhüt işlerinde kullanılır."
    ],
    "tip": "Özel inşaat 5 yıl bile sürse GVK m.42'ye GİRMEZ! 170/350 kullanılmaz, %5 stopaj kesilmez, geçici vergiye tabidir.",
    "lawRef": "193 sayılı GVK m.42, Mük. m.120",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "193 sayılı Gelir Vergisi Kanunu"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch4_ozel_gvk42",
    "groupId": "k15_ch4_ozel_gvk42",
    "pastPattern": true,
    "origin": "1015_b2"
  },
  {
    "id": "a2_15",
    "course_id": "1015",
    "ch": 4,
    "subtopic": "Arsa Karşılığı (Kat Karşılığı) İnşaat Muhasebesi",
    "diff": "kolay",
    "type": "mevzuat",
    "q": "Arsa karşılığı (kat karşılığı) inşaat muhasebesinde, müteahhidin arsa sahibine devretmek üzere inşa ettiği bağımsız bölümler için katlandığı inşaat maliyetinin niteliği aşağıdakilerden hangisidir?",
    "opts": [
      "Kanunen kabul edilmeyen gider olarak dönem matrahına eklenir.",
      "Müteahhidin 689 Diğer Olağandışı Gider ve Zararlar hesabına yazılır.",
      "Arsa sahibinden alacak olarak 120 Alıcılar hesabında tahsil edilene kadar bekletilir.",
      "Müteahhide kalan bağımsız bölümlerin arsa maliyetini oluşturur.",
      "760 Pazarlama Satış ve Dağıtım Giderleri hesabına aktarılarak dönem gideri yapılır."
    ],
    "ans": 3,
    "exp": "Kat karşılığı inşaatta müteahhit arsayı nakit yerine bağımsız bölüm vererek edinmektedir. Dolayısıyla arsa sahibine bırakılan bağımsız bölümlerin inşaat maliyeti, müteahhide kalan bağımsız bölümlerin arsa maliyetini oluşturur ve bu bölümlerin toplam maliyetine eklenir.",
    "wrongExps": [
      "Arsa karşılığı verilen dairelerin maliyeti ticari faaliyetin doğrudan arsa edinim maliyetidir; KKEG değildir.",
      "Bu tutar olağandışı bir zarar değil, müteahhidin elde ettiği arsa payının gerçek maliyet bedelidir.",
      "Müteahhit arsa sahibinden bu daireler için nakit satış bedeli tahsil etmez; karşılığında arsa payı alır.",
      null,
      "Arsa edinim maliyeti pazarlama gideri (760) değil, stok (152 Mamuller) maliyetinin doğrudan unsurudur."
    ],
    "tip": "Kat karşılığı inşaatta: Arsa Sahibine Verilenlerin Maliyeti = Müteahhide Kalanların Arsa Maliyeti!",
    "lawRef": "VUK m.262, m.275, MSUGT",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "VUK m.262 ve m.275",
      "SPL 1015 Müfredatı (3.3)"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch4_kat_karsiligi_mantik",
    "groupId": "k15_ch4_kat_karsiligi_mantik",
    "pastPattern": true,
    "origin": "1015_b2"
  },
  {
    "id": "a2_16",
    "course_id": "1015",
    "ch": 4,
    "subtopic": "Arsa Karşılığı (Kat Karşılığı) İnşaat Muhasebesi",
    "diff": "zor",
    "type": "hesaplama",
    "q": "Bir müteahhit, %40 arsa payı karşılığında 20 adet eşdeğer dairelik bir bina inşa etmiştir (8 daire arsa sahibine, 12 daire müteahhide kalmıştır). Binanın toplam inşaat maliyeti 24.000.000 TL'dir. Buna göre müteahhide kalan her bir dairenin toplam birim maliyeti (inşaat maliyeti + arsa payı maliyeti) kaç TL'dir?",
    "opts": [
      "1.200.000 TL",
      "1.440.000 TL",
      "1.600.000 TL",
      "1.800.000 TL",
      "2.000.000 TL"
    ],
    "ans": 4,
    "exp": "Her bir dairenin salt inşaat maliyeti = 24.000.000 / 20 = 1.200.000 TL'dir. Arsa sahibine verilen 8 dairenin maliyeti (8 × 1.200.000 = 9.600.000 TL), müteahhide kalan 12 dairenin arsa maliyetini oluşturur. Müteahhide kalan 12 dairenin toplam maliyeti = 14.400.000 + 9.600.000 = 24.000.000 TL; birim maliyeti = 24.000.000 / 12 = 2.000.000 TL'dir.",
    "wrongExps": [
      "1.200.000 TL yalnızca salt inşaat maliyetidir; arsa sahibine verilen 8 dairenin arsa maliyeti yüklenmemiştir.",
      "1.440.000 TL, müteahhidin kendi 12 dairesinin maliyetinin (%60) 10 daireye bölünmesi gibi hatalı bir oranla türetilmiştir.",
      "1.600.000 TL, arsa payının yalnızca yarısının müteahhit dairelerine dağıtılması sonucu oluşan yanlış tutardır.",
      "1.800.000 TL, toplam maliyetin 12 yerine 13,33 daireye bölünmesine denk gelen hatalı hesaplamadır.",
      null
    ],
    "tip": "Pratik formül: Kat karşılığı eşdeğer dairelerde Müteahhit 1 Daire Maliyeti = Toplam İnşaat Maliyeti / Müteahhide Kalan Daire Sayısı!",
    "lawRef": "VUK m.275, MSUGT",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "VUK m.275",
      "SPL 1015 Müfredatı (3.3)"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch4_kat_birim_maliyet",
    "groupId": "k15_ch4_kat_birim_maliyet",
    "pastPattern": true,
    "origin": "1015_b2"
  },
  {
    "id": "a2_17",
    "course_id": "1015",
    "ch": 4,
    "subtopic": "Arsa Karşılığı (Kat Karşılığı) İnşaat Muhasebesi",
    "diff": "zor",
    "type": "hesaplama",
    "q": "Kat karşılığı inşaat sözleşmesi kapsamında toplam 1.600 m² satılabilir alan inşa edilmiş; bunun 600 m²'si arsa sahibine, 1.000 m²'si müteahhide bırakılmıştır. Toplam inşaat harcaması 32.000.000 TL'dir. Arsa sahibine verilen bölümün arsa maliyeti ile müteahhidin 100 m²'lik bir dairesinin toplam birim maliyeti sırasıyla kaç TL'dir?",
    "opts": [
      "12.000.000 TL — 2.000.000 TL",
      "20.000.000 TL — 3.200.000 TL",
      "12.000.000 TL — 3.200.000 TL",
      "10.000.000 TL — 2.800.000 TL",
      "16.000.000 TL — 3.600.000 TL"
    ],
    "ans": 2,
    "exp": "Salt 1 m² inşaat maliyeti = 32.000.000 / 1.600 = 20.000 TL/m². Arsa sahibine verilen 600 m²'nin maliyeti (arsa maliyeti) = 600 × 20.000 = 12.000.000 TL. Müteahhide kalan 1.000 m²'nin toplam maliyeti = 32.000.000 TL (32.000 TL/m²). Dolayısıyla müteahhidin 100 m²'lik bir dairesinin toplam maliyeti = 100 × 32.000 = 3.200.000 TL'dir.",
    "wrongExps": [
      "2.000.000 TL yalnızca 100 m²'nin salt inşaat maliyetidir; 1.200.000 TL'lik arsa maliyeti payı eklenmemiştir.",
      "20.000.000 TL arsa sahibine verilen kısmın değil, müteahhide kalan 1.000 m²'nin salt inşaat maliyetidir.",
      null,
      "600/1600 oranı %37,5 olup arsa maliyeti 12.000.000 TL'dir; 10.000.000 TL yanlış oranla hesaplanmıştır.",
      "Arsa payı %50 varsayılarak 16.000.000 TL bulunmuştur; oysa arsa sahibinin payı 600/1600'dür."
    ],
    "tip": "Müteahhidin 1 m² toplam maliyeti = Toplam İnşaat Harcaması / Müteahhide Kalan m²!",
    "lawRef": "VUK m.275, MSUGT",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "VUK m.275"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch4_kat_m2_maliyet",
    "groupId": "k15_ch4_kat_m2_maliyet",
    "pastPattern": true,
    "origin": "1015_b2"
  },
  {
    "id": "a2_18",
    "course_id": "1015",
    "ch": 4,
    "subtopic": "Arsa Karşılığı (Kat Karşılığı) İnşaat Muhasebesi",
    "diff": "orta",
    "type": "mevzuat",
    "q": "7104 sayılı Kanun değişikliği sonrası 3065 sayılı KDV Kanunu m.27/6 uyarınca, arsa karşılığı inşaat işlerinde müteahhidin arsa sahibine teslim ettiği bağımsız bölümler için KDV matrahı hangi esasa göre belirlenir?",
    "opts": [
      "VUK m.267/2 maliyet bedeli esasına göre (toptan %5, perakende %10 ilavesiyle)",
      "Belediye tarafından belirlenen emlak vergisi asgari metrekare değeri üzerinden",
      "VUK m.267 birinci sıradaki ortalama fiyat esasına göre yalnızca son ay satışlarının yarısı alınarak",
      "Sadece arsa sahibine yapılan dairelerin salt inşaat maliyetine hiçbir oran eklenmeden",
      "Tapu harcına esas beyan değerinin iki katı üzerinden"
    ],
    "ans": 0,
    "exp": "KDVK m.27/6 uyarınca arsa karşılığı inşaat işlerinde arsa sahibine bırakılan konut veya işyerlerinin tesliminde KDV matrahı, VUK m.267 ikinci sıradaki maliyet bedeli esasına göre (toptan teslimlerde %5, perakende teslimlerde %10 kâr ilavesiyle) belirlenen emsal bedeldir.",
    "wrongExps": [
      null,
      "Emlak vergisi değeri tapu harcında alt sınır oluşturur; KDV matrahında VUK m.267/2 maliyet bedeli esası zorunludur.",
      "7104 sayılı Kanun ile birinci sıra (ortalama fiyat) yerine doğrudan ikinci sıra (maliyet bedeli esası) kanunlaştırılmıştır.",
      "KDVK m.27/6 gereği salt maliyet bedeli yeterli değildir; maliyet bedeline %5 veya %10 oranının eklenmesi gerekir.",
      "Tapu harcı beyan değerinin iki katı şeklinde bir KDV matrah kuralı mevzuatta bulunmamaktadır."
    ],
    "tip": "Kat karşılığı arsa sahibine teslim KDV matrahı = VUK m.267/2 (Maliyet Bedeli + Toptan %5 / Perakende %10)!",
    "lawRef": "3065 sayılı KDVK m.27/6, VUK m.267/2",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "3065 sayılı KDV Kanunu m.27/6",
      "KDV Genel Uygulama Tebliği"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch4_kat_kdv_matrah",
    "groupId": "k15_ch4_kat_kdv_matrah",
    "pastPattern": true,
    "origin": "1015_b2"
  },
  {
    "id": "a2_19",
    "course_id": "1015",
    "ch": 4,
    "subtopic": "Arsa Karşılığı (Kat Karşılığı) İnşaat Muhasebesi",
    "diff": "zor",
    "type": "hesaplama",
    "q": "Müteahhidin arsa karşılığı inşaat sözleşmesi uyarınca arsa sahibine teslim ettiği konutların toplam inşaat maliyeti 10.000.000 TL'dir. Teslimin perakende satış niteliğinde olduğu ve ilgili konutların KDV oranının %10 olduğu varsayıldığında, KDVK m.27/6 ve VUK m.267/2 uyarınca KDV matrahı ile hesaplanan KDV tutarı sırasıyla kaç TL'dir?",
    "opts": [
      "10.000.000 TL — 1.000.000 TL",
      "10.500.000 TL — 1.050.000 TL",
      "11.000.000 TL — 2.200.000 TL",
      "11.000.000 TL — 1.100.000 TL",
      "12.000.000 TL — 1.200.000 TL"
    ],
    "ans": 3,
    "exp": "VUK m.267/2 maliyet bedeli esasında perakende teslimler için maliyet bedeline %10 eklenir: KDV Matrahı = 10.000.000 × 1,10 = 11.000.000 TL. Hesaplanan KDV = 11.000.000 × %10 = 1.100.000 TL'dir.",
    "wrongExps": [
      "Maliyet bedeline %10 perakende emsal kâr marjı eklenmeden doğrudan 10.000.000 TL matrah alınmıştır.",
      "%10 perakende oranı yerine %5 toptan oranı uygulanarak 10.500.000 TL matrah bulunmuştur.",
      "Matrah doğru (11.000.000 TL) ancak KDV oranı soruda belirtilen %10 yerine %20 uygulanmıştır.",
      null,
      "Maliyet bedeline %10 yerine %20 eklenerek matrah 12.000.000 TL'ye yükseltilmiştir."
    ],
    "tip": "Perakende ise Maliyet × 1,10; Toptan ise Maliyet × 1,05. Sonra bulunan matrahı ilgili KDV oranıyla çarp!",
    "lawRef": "3065 sayılı KDVK m.27/6, VUK m.267/2",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "3065 sayılı KDV Kanunu m.27/6",
      "VUK m.267"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch4_kat_kdv_hesap",
    "groupId": "k15_ch4_kat_kdv_hesap",
    "pastPattern": true,
    "origin": "1015_b2"
  },
  {
    "id": "a2_20",
    "course_id": "1015",
    "ch": 4,
    "subtopic": "Arsa Karşılığı (Kat Karşılığı) İnşaat Muhasebesi",
    "diff": "zor",
    "type": "oran",
    "q": "VUK m.267 ikinci sıradaki maliyet bedeli esasına göre emsal bedel hesaplanırken, maliyet bedeline toptan satışlar ve perakende satışlar için eklenecek oranlar sırasıyla aşağıdakilerden hangisidir?",
    "opts": [
      "%10 — %20",
      "%5 — %10",
      "%10 — %5",
      "%5 — %15",
      "%8 — %18"
    ],
    "ans": 1,
    "exp": "213 sayılı VUK m.267/2 uyarınca maliyet bedeli bilinen emtianın emsal bedeli, bu maliyet bedeline toptan satışlar için %5, perakende satışlar için %10 ilave edilmek suretiyle bulunur.",
    "wrongExps": [
      "%10 ve %20 oranları VUK m.267/2'de yer almaz; KDV oranlarıyla karıştırılmamalıdır.",
      null,
      "Sıralama ters verilmiştir; %5 toptan satışlar, %10 ise perakende satışlar içindir.",
      "Perakende satışlar için kanuni ekleme oranı %15 değil %10'dur.",
      "%8 ve %18 eski KDV oranları olup VUK m.267 emsal bedel ekleme oranlarıyla ilgisizdir."
    ],
    "tip": "VUK m.267/2: Toptan %5, Perakende %10 (Toptan daha küçük oran!).",
    "lawRef": "213 sayılı VUK m.267/2",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "213 sayılı Vergi Usul Kanunu m.267"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch4_vuk267_oran",
    "groupId": "k15_ch4_vuk267_oran",
    "pastPattern": true,
    "origin": "1015_b2"
  },
  {
    "id": "a2_21",
    "course_id": "1015",
    "ch": 4,
    "subtopic": "Arsa Karşılığı (Kat Karşılığı) İnşaat Muhasebesi",
    "diff": "orta",
    "type": "vaka",
    "q": "Ticari bir işletmeye dahil olmayan şahsi arsasını kat karşılığı müteahhide veren gerçek kişi (vergi mükellefi değil) ile müteahhit arasındaki belge düzeni ve KDV yükümlülüğü hakkında hangisi doğrudur?",
    "opts": [
      "Arsa sahibi müteahhide %20 KDV'li arsa satış faturası düzenlemek zorundadır.",
      "Müteahhit arsa sahibine verdiği daireler için fatura düzenlemez, yalnızca gider pusulası keser.",
      "Her iki tarafın teslimi de trampa sayıldığı için KDV'den tamamen istisna tutulur.",
      "Şahsi arsa devri KDV dışındadır; müteahhit arsa sahibine verdiği daireler için emsal bedelden KDV hesaplar.",
      "Müteahhit arsa sahibine fatura keser ancak KDV hesaplamaz; KDV yalnızca üçüncü kişilere satışta doğar."
    ],
    "ans": 3,
    "exp": "Arsa sahibi vergi mükellefi olmayan gerçek kişi ise şahsi arsasının devri KDV'ye tabi değildir (müteahhit arsa alımını gider pusulası ile belgelendirir). Buna karşılık müteahhit ticari işletme olduğundan arsa sahibine teslim ettiği bağımsız bölümler için VUK m.267/2 emsal bedel üzerinden KDV hesaplayarak fatura düzenler.",
    "wrongExps": [
      "Vergi mükellefi olmayan gerçek kişinin şahsi arsasını devretmesi ticari faaliyet sayılmaz; fatura kesemez ve KDV hesaplamaz.",
      "Müteahhit arsa sahibine teslim ettiği bağımsız bölümler için fatura düzenlemek ve KDV hesaplamak zorundadır.",
      "KDVK m.2/5 uyarınca trampa iki ayrı teslim sayılır; müteahhidin bağımsız bölüm teslimi KDV'ye tabidir.",
      null,
      "Müteahhidin arsa sahibine teslim ettiği bağımsız bölümler KDV'ye tabidir; KDV hesaplanmaması vergi ziyaına yol açar."
    ],
    "tip": "Şahsi arsa sahibi → Arsa devrinde KDV YOK; Müteahhit → Arsa sahibine daire tesliminde emsal bedelden KDV VAR!",
    "lawRef": "3065 sayılı KDVK m.2/5, m.27/6, VUK m.234",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "KDV Genel Uygulama Tebliği",
      "VUK m.234"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch4_belge_duzeni",
    "groupId": "k15_ch4_belge_duzeni",
    "pastPattern": true,
    "origin": "1015_b2"
  },
  {
    "id": "a2_22",
    "course_id": "1015",
    "ch": 4,
    "subtopic": "Arsa Karşılığı (Kat Karşılığı) İnşaat Muhasebesi",
    "diff": "zor",
    "type": "oncul",
    "q": "76 sayılı Gelir Vergisi Sirküleri uyarınca, gerçek kişi arsa sahibinin sahip olduğu arsayı kat karşılığı müteahhide vermesi ve karşılığında bağımsız bölümler edinmesi sürecine ilişkin aşağıdaki ifadelerden hangileri doğrudur?\nI. Arsa sahibinin edindiği birden fazla bağımsız bölümü aynı yıl içinde farklı kişilere veya birbirini izleyen yıllarda satması devamlılık arz ederse ticari kazanç hükümleri uygulanır.\nII. Arsanın kat karşılığı müteahhide verilmesi suretiyle edinilen bağımsız bölümlerin tek seferde aynı kişiye toplu satışı, arsanın iktisabından 5 yıl geçmese dahi her hâlükârda ticari kazanç sayılır.\nIII. Arsa sahibinin kat karşılığı edindiği bağımsız bölümlerin yeni bir iktisap olarak kabul edilmesi nedeniyle, bunların 5 yıl içinde elden çıkarılmasında (ticari kazanç sayılmayan hâllerde) değer artış kazancı gündeme gelebilir.",
    "opts": [
      "Yalnız I",
      "I ve III",
      "I ve II",
      "II ve III",
      "I, II ve III"
    ],
    "ans": 1,
    "exp": "76 sayılı GVK Sirküleri'ne göre kat karşılığı edinilen bağımsız bölümlerin aynı yılda birden fazla kişiye veya ardışık yıllarda satışı devamlılık nedeniyle ticari kazanç doğurabilir (I doğru). Ayrıca inşaatla yeni bir cins (bağımsız bölüm) iktisap edildiğinden, ticari kazanç sayılmayan tekil satışlarda 5 yıllık elde tutma süresi bağımsız bölümlerin iktisap/tapu tarihinden başlar ve değer artış kazancı doğabilir (III doğru). II yanlıştır: tek seferde tek kişiye satışta devamlılık unsuru yoktur, ticari kazanç değil şartları varsa değer artış kazancı incelenir.",
    "wrongExps": [
      "III. öncül de 76 sayılı GVK Sirküleri'nin temel ilkelerinden biridir ve doğrudur.",
      null,
      "II. öncül yanlıştır; aynı kişiye tek seferde toplu satışta devamlılık unsuru oluşmadığı için ticari kazanç sayılmaz.",
      "II. öncül yanlıştır; I. öncül ise devamlılık kriterini doğru biçimde ifade etmektedir.",
      "II. öncül yanlış olduğundan tüm öncüller birlikte doğru değildir."
    ],
    "tip": "76 sayılı GVK Sirküleri: Aynı yılda farklı kişilere / ardışık yıllarda satış = Ticari Kazanç; Tekil satış (5 yıl içinde) = Değer Artış Kazancı!",
    "lawRef": "76 Sayılı GVK Sirküleri, GVK m.37 ve Mük. m.80",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "76 Sayılı GVK Sirküleri"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch4_76_sirkuler",
    "groupId": "k15_ch4_76_sirkuler",
    "pastPattern": true,
    "origin": "1015_b2"
  },
  {
    "id": "a2_23",
    "course_id": "1015",
    "ch": 4,
    "subtopic": "Arsa Karşılığı (Kat Karşılığı) İnşaat Muhasebesi",
    "diff": "orta",
    "type": "olumsuz",
    "q": "Arsa karşılığı inşaat işlerinin müteahhit nezdinde muhasebeleştirilmesine ilişkin aşağıdaki ifadelerden hangisi YANLIŞTIR?",
    "opts": [
      "İnşaat süresince yapılan tüm malzeme, işçilik ve genel üretim giderleri 710, 720 ve 730 hesaplarda izlenir.",
      "Arsa sahibine bırakılan bağımsız bölümlerin inşaat maliyeti, müteahhide kalan bağımsız bölümlerin maliyetine arsa maliyeti olarak eklenir.",
      "Müteahhit kendisine kalan daireleri teslim öncesi sattığında aldığı peşinatları 340 Alınan Sipariş Avansları hesabına kaydeder.",
      "Arsa sahibine teslim edilen daireler için hesaplanan KDV, 391 Hesaplanan KDV hesabında izlenir.",
      "Arsa sahibine teslim edilen dairelerin emsal bedeli üzerinden müteahhit lehine kurumlar vergisi matrahına tabi satış kârı doğar."
    ],
    "ans": 4,
    "exp": "Kat karşılığı inşaatta müteahhidin kârı, arsa sahibine verdiği dairelerden değil kendisine kalan dairelerin üçüncü kişilere satışından doğar. Arsa sahibine teslim edilen daireler için düzenlenen faturada yalnızca KDV matrahı (emsal bedel) üzerinden KDV hesaplanır; arsa maliyeti ile mahsuplaştığı için ayrıca gelir/kurumlar vergisine tabi bir ticari kâr yaratmaz.",
    "wrongExps": [
      "Kat karşılığı inşaat özel inşaat niteliğinde olduğundan üretim giderleri 710, 720 ve 730 hesaplarda izlenir.",
      "Arsa sahibine verilen bağımsız bölümlerin maliyeti, müteahhidin arsa edinim maliyetini oluşturur.",
      "Teslim gerçekleşmeden üçüncü kişilerden alınan peşinatlar 340 Alınan Sipariş Avansları hesabında izlenir.",
      "Müteahhidin arsa sahibine teslim ettiği bağımsız bölümler için hesapladığı KDV 391 Hesaplanan KDV'ye yazılır.",
      null
    ],
    "tip": "Müteahhidin kurumlar vergisi kârı arsa sahibine verdiği dairelerden değil, KENDİSİNE KALAN dairelerin satışından doğar!",
    "lawRef": "VUK m.275, KDVK m.27/6, MSUGT",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "KDV Genel Uygulama Tebliği",
      "MSUGT"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch4_kat_kar_dogusu",
    "groupId": "k15_ch4_kat_kar_dogusu",
    "pastPattern": false,
    "origin": "1015_b2"
  },
  {
    "id": "a2_24",
    "course_id": "1015",
    "ch": 4,
    "subtopic": "Arsa Karşılığı (Kat Karşılığı) İnşaat Muhasebesi",
    "diff": "zor",
    "type": "vaka",
    "q": "Kentsel dönüşüm kapsamında kat karşılığı inşaat sözleşmesi imzalayan bir müteahhit, sözleşme gereği inşaat süresince arsa sahiplerine toplam 2.500.000 TL kira yardımı ödemiştir. Müteahhidin bu kira yardımlarını muhasebeleştirme şekli aşağıdakilerden hangisidir?",
    "opts": [
      "689 Diğer Olağandışı Gider ve Zararlar hesabına yazılır ve kanunen kabul edilmeyen gider sayılır.",
      "770 Genel Yönetim Giderleri hesabına yazılarak doğrudan ilgili yılın dönem gideri yapılır.",
      "Arsa edinim maliyetinin bir unsuru olarak inşaat maliyetine (710/730 → 151 → 152) dahil edilir.",
      "120 Alıcılar hesabına borç kaydedilip inşaat bitiminde arsa sahiplerinden tahsil edilir.",
      "264 Özel Maliyetler hesabında aktifleştirilerek 5 yılda eşit tutarlarla itfa edilir."
    ],
    "ans": 2,
    "exp": "Kat karşılığı inşaat sözleşmesi uyarınca arsa sahiplerine ödenen nakit farklar veya kira yardımları, arsanın edinilmesi için katlanılan doğrudan bir maliyet unsurudur. Bu nedenle dönem gideri (770) yapılmaz; inşaat maliyetine (arsa maliyetine) eklenerek müteahhide kalan dairelerin maliyetine yansıtılır.",
    "wrongExps": [
      "Sözleşmeye dayalı kira yardımı ticari kazancın elde edilmesiyle ilgili gerçek bir arsa maliyetidir; KKEG değildir.",
      "Kira yardımı genel merkez yönetim gideri değildir; doğrudan projenin arsa maliyetine eklenmelidir.",
      null,
      "Sözleşme gereği müteahhidin üstlendiği kira yardımı geri tahsil edilmez; 120 Alıcılar'a kaydedilemez.",
      "264 Özel Maliyetler kiralanan gayrimenkullere yapılan değer artırıcı harcamalar içindir; arsa sahibine kira yardımı bu kapsamda değildir."
    ],
    "tip": "Kat karşılığı sözleşmede arsa sahibine ödenen kira yardımı veya nakit fark = Arsa Maliyeti (İnşaat Maliyetine Eklenir)!",
    "lawRef": "VUK m.262, m.275, GİB Özelgeleri",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "VUK m.262 ve m.275"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch4_kira_yardimi",
    "groupId": "k15_ch4_kira_yardimi",
    "pastPattern": true,
    "origin": "1015_b2"
  },
  {
    "id": "a2_25",
    "course_id": "1015",
    "ch": 4,
    "subtopic": "Arsa Karşılığı (Kat Karşılığı) İnşaat Muhasebesi",
    "diff": "orta",
    "type": "karsilastirma",
    "q": "Müteahhidin kendi satın aldığı arsa üzerine yaptığı özel inşaat ile kat karşılığı (arsa karşılığı) yaptığı özel inşaat arasındaki temel maliyet muhasebesi farkı aşağıdakilerden hangisidir?",
    "opts": [
      "Kendi arsasında arsa bedeli 710 hesabına alınır; kat karşılığında arsa maliyeti verilen daire maliyetidir.",
      "Kendi arsasında 710–730 hesapları kullanılırken; kat karşılığı inşaatta 740 ve 170 hesapları kullanılır.",
      "Kendi arsasında 340 avans hesabı kullanılırken; kat karşılığı inşaatta 350 hakediş hesabı kullanılır.",
      "Kendi arsasında yapılan inşaatta geçici vergi ödenirken; kat karşılığı inşaatta geçici vergi ödenmez.",
      "Kendi arsasında KDV oranı %20 iken; kat karşılığı inşaatta tüm teslimler %1 KDV'ye tabidir."
    ],
    "ans": 0,
    "exp": "Her iki inşaat türü de özel inşaat niteliğindedir ve 710–730 → 151 → 152 akışını izler. Temel fark arsa maliyetinin oluşumundadır: kendi arsasında satın alınan arsa bedeli maliyetlere aktarılır; kat karşılığında ise arsa sahibine verilen dairelerin inşaat maliyeti müteahhidin arsa maliyetini oluşturur.",
    "wrongExps": [
      null,
      "Kat karşılığı inşaat da özel inşaat niteliğindedir; 740 ve 170 hesapları yalnızca yıllara yaygın taahhüt işlerinde kullanılır.",
      "350 hakediş hesabı kat karşılığı özel inşaatta değil, yıllara yaygın taahhüt işlerinde kullanılır.",
      "Her iki özel inşaat türü de GVK m.42 kapsamı dışındadır ve geçici vergiye tabidir.",
      "KDV oranları inşaatın kendi arsasında veya kat karşılığı yapılmasına göre değil, konutun m²'si, ruhsat tarihi ve 6306 durumuna göre belirlenir."
    ],
    "tip": "Kat karşılığı inşaat da bir ÖZEL İNŞAATTIR; 740/170/350 kullanılmaz, fark yalnızca arsa maliyetinin oluşumudur.",
    "lawRef": "MSUGT, VUK m.275",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "MSUGT Tekdüzen Hesap Planı",
      "VUK m.275"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch4_kendi_vs_kat",
    "groupId": "k15_ch4_kendi_vs_kat",
    "pastPattern": false,
    "origin": "1015_b2"
  },
  {
    "id": "a2_26",
    "course_id": "1015",
    "ch": 4,
    "subtopic": "Arsa Karşılığı (Kat Karşılığı) İnşaat Muhasebesi",
    "diff": "zor",
    "type": "hesaplama",
    "q": "Kat karşılığı inşaatta 15 eşdeğer daire tamamlanmış; 6'sı arsa sahibine, 9'u müteahhide kalmıştır. Toplam inşaat maliyeti 27.000.000 TL olup ayrıca arsa sahibine sözleşme gereği 1.800.000 TL kira yardımı ödenmiştir. Müteahhit kendisine kalan 9 daireden 5'ini tanesi KDV hariç 4.000.000 TL'den sattığına göre, bu satıştan elde edilen brüt satış kârı kaç TL'dir?",
    "opts": [
      "3.000.000 TL",
      "3.600.000 TL",
      "4.000.000 TL",
      "5.000.000 TL",
      "11.000.000 TL"
    ],
    "ans": 2,
    "exp": "Müteahhidin katlandığı toplam maliyet = 27.000.000 (inşaat) + 1.800.000 (arsa sahibine kira yardımı) = 28.800.000 TL'dir. Müteahhide kalan 9 dairenin birim maliyeti = 28.800.000 / 9 = 3.200.000 TL. Satılan 5 dairenin hasılatı = 5 × 4.000.000 = 20.000.000 TL; 620 SMM = 5 × 3.200.000 = 16.000.000 TL. Brüt satış kârı = 20.000.000 − 16.000.000 = 4.000.000 TL'dir.",
    "wrongExps": [
      "1.800.000 TL kira yardımının tamamı 5 daireye yüklenirse (15M + 1,8M = 16,8M) veya yanlış bölünürse bu tutar çıkar; oysa kira yardımı 9 daireye eşit dağılır.",
      "Birim maliyetin 3.280.000 TL gibi hatalı hesaplanmasıyla elde edilen yanlış kâr tutarıdır.",
      null,
      "1.800.000 TL kira yardımı inşaat maliyetine dahil edilmeden (27M / 9 = 3M) hesaplandığında 5.000.000 TL bulunur.",
      "Arsa sahibine verilen 6 dairenin maliyeti müteahhit dairelerine eklenmeden yalnızca 27M / 15 = 1,8M birim maliyetle hesaplanmıştır."
    ],
    "tip": "Kat karşılığında kira yardımı dahil tüm proje maliyetini müteahhide kalan daire sayısına böl!",
    "lawRef": "VUK m.262, m.275, MSUGT",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "VUK m.275",
      "MSUGT"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch4_kat_brut_kar",
    "groupId": "k15_ch4_kat_brut_kar",
    "pastPattern": true,
    "origin": "1015_b2"
  },
  {
    "id": "a2_27",
    "course_id": "1015",
    "ch": 4,
    "subtopic": "Arsa Karşılığı (Kat Karşılığı) İnşaat Muhasebesi",
    "diff": "orta",
    "type": "istisna",
    "q": "3065 sayılı KDV Kanunu m.2/5 uyarınca arsa karşılığı inşaat işleri, arsa sahibinin arsa payı teslimi ve müteahhidin bağımsız bölüm teslimi olmak üzere iki ayrı teslim (trampa) sayılır. Aşağıdaki durumlardan hangisinde arsa sahibinin müteahhide arsa payı devri KDV'ye TABİDİR?",
    "opts": [
      "Anonim şirketin aktifinde iki yıldan kısa süredir kayıtlı arsanın kat karşılığı devredilmesi",
      "Arsanın vergi mükellefi olmayan gerçek kişiye miras yoluyla intikal etmiş olması",
      "Arsanın gerçek kişinin şahsi mülkiyetinde bulunup ticari işletmeye dahil olmaması",
      "Arsanın serbest meslek erbabı bir doktorun mesleki faaliyetinden bağımsız şahsi arsası olması",
      "Arsanın emekli bir gerçek kişi tarafından 10 yıl önce şahsi yatırım olarak alınmış olması"
    ],
    "ans": 0,
    "exp": "Ticari işletmenin (ör. A.Ş.) aktifine kayıtlı bir arsanın kat karşılığı müteahhide devri ticari teslim niteliğinde olup KDV'ye tabidir (15.07.2023 sonrası aktife giren taşınmazlarda 2 yıllık KDV istisnası da kaldırılmıştır; zaten 2 yıldan kısa süreli aktifte de istisna yoktur). Gerçek kişilerin ticari işletmeye dahil olmayan şahsi arsalarının devri ise KDV'nin konusuna girmez.",
    "wrongExps": [
      null,
      "Miras yoluyla edinilen şahsi arsanın devri ticari faaliyet kapsamında değildir, KDV doğmaz.",
      "Ticari işletmeye dahil olmayan şahsi arsanın devri KDV'nin konusuna girmez.",
      "Serbest meslek erbabının şahsi mülkiyetindeki (envantere dahil olmayan) arsa devri KDV'ye tabi değildir.",
      "Emekli gerçek kişinin şahsi yatırım amaçlı arsasını kat karşılığı vermesi KDV'ye tabi değildir."
    ],
    "tip": "Arsa payı devrinde KDV: Şahsi arsa = KDV YOK; Ticari işletme aktifindeki arsa = KDV VAR!",
    "lawRef": "3065 sayılı KDVK m.1, m.2/5",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "3065 sayılı KDV Kanunu",
      "KDV Genel Uygulama Tebliği"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch4_arsa_kdv_istisna",
    "groupId": "k15_ch4_arsa_kdv_istisna",
    "pastPattern": false,
    "origin": "1015_b2"
  },
  {
    "id": "a2_28",
    "course_id": "1015",
    "ch": 4,
    "subtopic": "Kendi Kullanımı İçin Yapılan İnşaatlar",
    "diff": "kolay",
    "type": "mevzuat",
    "q": "Bir sanayi işletmesinin kendi üretim faaliyetlerinde kullanmak üzere inşa ettirdiği fabrika binası için inşaat süresince yaptığı malzeme, işçilik ve taşeron harcamaları bilançoda hangi hesapta izlenir?",
    "opts": [
      "151 Yarı Mamuller - Üretim",
      "258 Yapılmakta Olan Yatırımlar",
      "170 Yıllara Yaygın İnşaat ve Onarım Maliyetleri",
      "252 Binalar",
      "264 Özel Maliyetler"
    ],
    "ans": 1,
    "exp": "İşletmenin satmak için değil kendi kullanımı için yaptığı maddi duran varlık (fabrika, depo, idare binası) inşaatlarına ilişkin tüm harcamalar, inşaat tamamlanıp kullanıma hazır olana kadar 258 Yapılmakta Olan Yatırımlar hesabında toplanır.",
    "wrongExps": [
      "151 Yarı Mamuller satmak amacıyla üretilen özel inşaat stokları için kullanılır.",
      null,
      "170 hesabı başkası hesabına yapılan yıllara yaygın inşaat taahhüt işleri için kullanılır.",
      "252 Binalar hesabına aktarım inşaat sürerken değil, bina tamamlanıp kullanıma hazır hâle geldiğinde yapılır.",
      "264 Özel Maliyetler işletmenin kiraladığı gayrimenkullere yaptığı geliştirme harcamaları içindir."
    ],
    "tip": "Kendi kullanımı için inşaat: Devam ederken 258 Yapılmakta Olan Yatırımlar → Bitince 252 Binalar!",
    "lawRef": "MSUGT (258 Hesap İşleyişi)",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "MSUGT Tekdüzen Hesap Planı"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch4_258_hesap",
    "groupId": "k15_ch4_258_hesap",
    "pastPattern": true,
    "origin": "1015_b2"
  },
  {
    "id": "a2_29",
    "course_id": "1015",
    "ch": 4,
    "subtopic": "Kendi Kullanımı İçin Yapılan İnşaatlar",
    "diff": "kolay",
    "type": "mevzuat",
    "q": "İşletmenin kendi kullanımı için inşa ettiği lojistik deposu tamamlanıp yapı kullanma izni alınarak kullanıma hazır hâle geldiğinde yapılması gereken aktifleştirme yevmiye kaydı aşağıdakilerden hangisidir?",
    "opts": [
      "152 Mamuller (Borç) / 151 Yarı Mamuller (Alacak)",
      "258 Yapılmakta Olan Yatırımlar (Borç) / 252 Binalar (Alacak)",
      "620 Satılan Mamuller Maliyeti (Borç) / 258 Yapılmakta Olan Yatırımlar (Alacak)",
      "250 Arazi ve Arsalar (Borç) / 258 Yapılmakta Olan Yatırımlar (Alacak)",
      "252 Binalar (Borç) / 258 Yapılmakta Olan Yatırımlar (Alacak)"
    ],
    "ans": 4,
    "exp": "Kendi kullanımı için yapılan depo inşaatı tamamlandığında 258 Yapılmakta Olan Yatırımlar hesabı alacaklandırılarak kapatılır ve toplam maliyet 252 Binalar hesabının borcuna aktarılır.",
    "wrongExps": [
      "152/151 kaydı satmak amacıyla yapılan özel inşaatlar içindir; kendi kullanılan depo stok değildir.",
      "Borç ve alacak tarafları ters yazılmıştır; 252 Binalar borçlu, 258 alacaklı olmalıdır.",
      "Kendi kullanımı için yapılan bina satılmadığı için 620 SMM hesabına aktarılmaz.",
      "İnşa edilen yapı arsa değil bina olduğundan 250 Arazi ve Arsalar değil 252 Binalar borçlandırılır.",
      null
    ],
    "tip": "Kapanış kaydı: 252 Binalar (B) / 258 Yapılmakta Olan Yatırımlar (A).",
    "lawRef": "MSUGT (252 ve 258 Hesaplar)",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "MSUGT Tekdüzen Hesap Planı"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch4_258_to_252",
    "groupId": "k15_ch4_258_to_252",
    "pastPattern": true,
    "origin": "1015_b2"
  },
  {
    "id": "a2_30",
    "course_id": "1015",
    "ch": 4,
    "subtopic": "Kendi Kullanımı İçin Yapılan İnşaatlar",
    "diff": "orta",
    "type": "olumsuz",
    "q": "Bir işletmenin kendi kullanımı için inşa ettiği idare binası kapsamında aşağıdakilerden hangisi 258 Yapılmakta Olan Yatırımlar hesabının maliyetine DAHİL EDİLMEZ?",
    "opts": [
      "İnşaat ruhsatı, mimari proje çizimi ve hafriyat bedelleri",
      "İnşaatta kullanılan hazır beton, demir ve tesisat malzemeleri",
      "İnşaatın tamamlanmasına kadar yalnızca bu yatırım için kullanılan kredinin faiz giderleri",
      "Bina 252 Binalar hesabına aktarıldıktan sonraki dönemlerde yapılan rutin bakım ve elektrik giderleri",
      "İnşaat süresince şantiyede çalışan işçilerin ücret ve işveren SGK primleri"
    ],
    "ans": 3,
    "exp": "Bina tamamlanıp kullanıma hazır hâle gelerek 252 Binalar hesabına aktarıldıktan sonraki dönemlerde yapılan rutin bakım, onarım, boya-badana ve elektrik giderleri yatırım maliyeti değildir; doğrudan dönem gideri (730/770) olarak kaydedilir.",
    "wrongExps": [
      "Proje, ruhsat ve hafriyat giderleri binanın inşa maliyetinin doğrudan unsurudur ve 258'e borç kaydedilir.",
      "İnşaat malzemeleri 258 Yapılmakta Olan Yatırımlar hesabının temel maliyet kalemidir.",
      "VUK 163 Sıra No.lu Tebliğ uyarınca yatırımın aktifleştirildiği dönemin sonuna kadar oluşan yatırım kredisi faizleri maliyete eklenir.",
      null,
      "İnşaatta çalışan işçilerin ücret ve SGK primleri bina maliyetinin parçası olarak 258'e kaydedilir."
    ],
    "tip": "Aktife alma öncesi proje, ruhsat, malzeme, işçilik, yatırım faizi = 258 Maliyet; Aktife alma sonrası rutin bakım = Dönem Gideri!",
    "lawRef": "VUK m.262, 163 Sıra No.lu VUK Tebliği",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "VUK m.262",
      "163 Sıra No.lu VUK Genel Tebliği"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch4_258_kapsam",
    "groupId": "k15_ch4_258_kapsam",
    "pastPattern": false,
    "origin": "1015_b2"
  },
  {
    "id": "a2_31",
    "course_id": "1015",
    "ch": 4,
    "subtopic": "Kendi Kullanımı İçin Yapılan İnşaatlar",
    "diff": "orta",
    "type": "sure",
    "q": "İşletmenin kendi kullanımı için inşa ettiği ve 258 Yapılmakta Olan Yatırımlar hesabında izlediği fabrika binası için amortisman ayrılmaya ne zaman başlanır?",
    "opts": [
      "İnşaat ruhsatının alındığı ve ilk hafriyat harcamasının 258'e kaydedildiği yıldan itibaren",
      "İnşaat tamamlanıp 252 Binalar hesabına aktarıldığı hesap döneminden itibaren",
      "Kaba inşaatın %50'sinin tamamlandığı geçici vergi döneminden itibaren",
      "İnşaat için çekilen yatırım kredisinin ilk taksitinin ödendiği tarihten itibaren",
      "İnşaat tamamlandıktan sonraki ikinci hesap döneminin başından itibaren"
    ],
    "ans": 1,
    "exp": "VUK m.313 ve m.320 ile TMS 16 uyarınca yapılmakta olan yatırımlar (258) henüz kullanıma hazır olmadığından amortismana tabi değildir. Amortisman, bina tamamlanıp 252 Binalar hesabına aktarıldığı (aktife girdiği) yıldan itibaren ayrılmaya başlanır.",
    "wrongExps": [
      "258 Yapılmakta Olan Yatırımlar hesabındaki tamamlanmamış inşaatlar için amortisman ayrılmaz.",
      null,
      "Kaba inşaatın %50'ye ulaşması aktifleştirme ve amortisman başlangıcı için geçerli bir ölçüt değildir.",
      "Kredi ödeme takvimi ile duran varlığın amortisman başlangıcı arasında bir bağ yoktur.",
      "Aktifleştirildiği yıldan itibaren amortisman ayrılabilir; ikinci yılı beklemek gerekmez."
    ],
    "tip": "258 Yapılmakta Olan Yatırımlar'a amortisman AYRILMAZ! Amortisman 252 Binalar'a devirle başlar.",
    "lawRef": "213 sayılı VUK m.313, m.320",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "213 sayılı VUK m.313 ve m.320"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch4_258_amortisman",
    "groupId": "k15_ch4_258_amortisman",
    "pastPattern": true,
    "origin": "1015_b2"
  },
  {
    "id": "a2_32",
    "course_id": "1015",
    "ch": 4,
    "subtopic": "Kendi Kullanımı İçin Yapılan İnşaatlar",
    "diff": "zor",
    "type": "hesaplama",
    "q": "Bir işletme kendi kullanımı için arsa maliyeti 4.000.000 TL (250 Arazi ve Arsalar hesabında ayrı izlenmeye devam edecektir) olan arsası üzerine fabrika binası inşa etmektedir. İnşaat sürecinde malzeme ve işçilik harcamaları 11.500.000 TL, ruhsat ve proje harçları 500.000 TL, inşaat tamamlanana kadar yatırım kredisi için ödenen faiz 1.000.000 TL ve bina aktife alındıktan sonra (sonraki yılda) ödenen kredi faizi 300.000 TL'dir. İşletme sonraki yıl faizlerini gider yazmayı tercih ettiğine göre, 258'den 252 Binalar hesabına aktarılacak bina maliyeti kaç TL'dir?",
    "opts": [
      "11.500.000 TL",
      "12.000.000 TL",
      "13.300.000 TL",
      "13.000.000 TL",
      "17.000.000 TL"
    ],
    "ans": 3,
    "exp": "258'den 252 Binalar hesabına aktarılacak maliyet = 11.500.000 (malzeme/işçilik) + 500.000 (ruhsat/proje) + 1.000.000 (inşaat dönemi kredi faizi) = 13.000.000 TL'dir. Arsa bedeli (4.000.000 TL) 250 hesapta ayrı izlenmeye devam edecektir; sonraki yıl faizi (300.000 TL) ise işletmenin tercihiyle 780 Finansman Giderleri'ne yazılır.",
    "wrongExps": [
      "Ruhsat/proje harçları (500.000 TL) ve inşaat dönemi kredi faizi (1.000.000 TL) ihmal edilmiştir.",
      "İnşaat dönemine ait 1.000.000 TL yatırım kredisi faizi (VUK 163 Tebliğ gereği zorunlu aktifleştirme) eklenmemiştir.",
      "Aktife alma sonrasındaki 300.000 TL faiz işletme gider yazmayı tercih ettiği hâlde hatalı olarak maliyete eklenmiştir.",
      null,
      "250 Arazi ve Arsalar hesabında ayrı izleneceği belirtilen 4.000.000 TL arsa bedeli bina maliyetine eklenmiştir."
    ],
    "tip": "VUK 163 Tebliğ: Aktife alma yılı sonuna kadar yatırım kredisi faizleri ZORUNLU maliyet; sonraki yıllar İHTİYARİ (maliyet veya 780 gider).",
    "lawRef": "VUK m.262, 163 Sıra No.lu VUK Tebliği",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "163 Sıra No.lu VUK Genel Tebliği",
      "VUK m.262"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch4_252_maliyet_hesap",
    "groupId": "k15_ch4_252_maliyet_hesap",
    "pastPattern": true,
    "origin": "1015_b2"
  },
  {
    "id": "a2_33",
    "course_id": "1015",
    "ch": 4,
    "subtopic": "Kendi Kullanımı İçin Yapılan İnşaatlar",
    "diff": "orta",
    "type": "karsilastirma",
    "q": "Satmak amacıyla yapılan özel inşaat ile işletmenin kendi kullanımı için yaptığı inşaatın Tekdüzen Hesap Planı ve bilanço sınıflandırması açısından karşılaştırılması hangisinde doğru verilmiştir?",
    "opts": [
      "Satmak amaçlı inşaat Dönen Varlıklar (151/152); kendi kullanımı için inşaat Duran Varlıklar (258/252) grubundadır.",
      "Her iki inşaat türü de tamamlanana kadar 170 Yıllara Yaygın İnşaat Maliyetleri hesabında izlenir.",
      "Satmak amaçlı inşaat Duran Varlıklar (252) grubunda; kendi kullanımı için yapılan inşaat Dönen Varlıklar (152) grubunda izlenir.",
      "Satmak amaçlı inşaatta amortisman ayrılırken, kendi kullanımı için yapılan inşaatta amortisman ayrılmaz.",
      "Kendi kullanımı için yapılan inşaatta maliyetler 740 hesapta; satmak amaçlı inşaatta 770 hesapta toplanır."
    ],
    "ans": 0,
    "exp": "Satmak amacıyla yapılan özel inşaatlar stok niteliğinde olup Dönen Varlıklar (151 Yarı Mamuller → 152 Mamuller) grubunda izlenir ve amortismana tabi değildir. Kendi kullanımı için yapılan inşaatlar ise Maddi Duran Varlık niteliğinde olup Duran Varlıklar (258 → 252 Binalar) grubunda izlenir ve bitince amortismana tabi tutulur.",
    "wrongExps": [
      null,
      "170 hesabı ne satmak amaçlı özel inşaatta ne de kendi kullanımı için yapılan inşaatta kullanılır; yalnızca yıllara yaygın taahhüt işlerindedir.",
      "Sınıflandırma ters verilmiştir; satmak amaçlı inşaat stok (Dönen Varlık), kendi kullanım amaçlı inşaat MDV (Duran Varlık) niteliğindedir.",
      "Durum tam tersidir: satmak amaçlı stoklara amortisman ayrılmaz, kendi kullanılan binalara (252) amortisman ayrılır.",
      "740 taahhüt işlerinde, 770 ise genel yönetim giderlerinde kullanılır; her iki eşleştirme de yanlıştır."
    ],
    "tip": "Satmak için → 151/152 (Stok, Amortisman YOK); Kullanmak için → 258/252 (MDV, Bitince Amortisman VAR).",
    "lawRef": "MSUGT (15 ve 25 Hesap Grupları)",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "MSUGT Tekdüzen Hesap Planı"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch4_satis_vs_kullanim",
    "groupId": "k15_ch4_satis_vs_kullanim",
    "pastPattern": true,
    "origin": "1015_b2"
  },
  {
    "id": "a2_34",
    "course_id": "1015",
    "ch": 4,
    "subtopic": "Kendi Kullanımı İçin Yapılan İnşaatlar",
    "diff": "zor",
    "type": "vaka",
    "q": "Kendi fabrikasını inşa eden bir anonim şirket, inşaat süresince aldığı malzeme ve taşeron faturalarındaki KDV'yi 191 İndirilecek KDV hesabına kaydetmiştir. Fabrika tamamlanıp 258 Yapılmakta Olan Yatırımlar hesabından 252 Binalar hesabına aktarıldığında KDV uygulaması açısından aşağıdakilerden hangisi doğrudur?",
    "opts": [
      "İşletme kendi adına %20 KDV'li satış faturası düzenleyerek 391 Hesaplanan KDV kaydeder.",
      "İnşaat süresince 191'e yazılan tüm KDV tutarları indirimden çıkarılıp 252 Binalar maliyetine eklenir.",
      "Dahili aktarım teslim sayılmadığından fatura kesilmez ve KDV doğmaz; 191 KDV indirimi korunur.",
      "Aktarım sırasında KDV matrahının 4/10'u oranında KDV tevkifatı beyan edilir.",
      "Kendi kullanımı için yapılan binalarda KDV istisnası nedeniyle 191'deki KDV devlete iade edilir."
    ],
    "ans": 2,
    "exp": "İşletmenin vergiye tabi faaliyetlerinde kullanmak üzere kendi adına yaptığı fabrika inşaatının 258'den 252'ye devri bir teslim veya hizmet ifası değildir; fatura kesilmez ve 391 Hesaplanan KDV doğmaz. İnşaat sırasında yüklenilen ve 191'de izlenen KDV'ler genel esaslara göre indirim konusu yapılmaya devam eder.",
    "wrongExps": [
      "İşletmenin kendi maddi duran varlığını aktifleştirmesi üçüncü kişiye satış olmadığından fatura kesilmez ve KDV hesaplanmaz.",
      "Vergiye tabi faaliyetlerde kullanılacak bina için yüklenilen KDV indirim hakkına sahiptir; maliyete atılması gerekmez.",
      null,
      "258'den 252'ye dahili aktarım bir yapım işi satışı olmadığından KDV tevkifatı uygulanmaz.",
      "KDV indirimi işletmenin yasal hakkıdır; vergiye tabi işletme kullandığı bina için indirdiği KDV'yi devlete geri ödemez."
    ],
    "tip": "258 → 252 dahili aktarımında fatura YOK, 391 Hesaplanan KDV YOK; inşaat girdilerindeki 191 KDV indirimi geçerlidir.",
    "lawRef": "3065 sayılı KDVK m.2, m.29",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "3065 sayılı KDV Kanunu"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch4_258_kdv",
    "groupId": "k15_ch4_258_kdv",
    "pastPattern": false,
    "origin": "1015_b2"
  },
  {
    "id": "a2_35",
    "course_id": "1015",
    "ch": 4,
    "subtopic": "Kendi Kullanımı İçin Yapılan İnşaatlar",
    "diff": "orta",
    "type": "coklu",
    "q": "İşletmenin kendi kullanımı için inşa ettiği depo binasına ilişkin aşağıdaki ifadelerden hangileri doğrudur?\nI. İnşaat devam ederken 258 Yapılmakta Olan Yatırımlar hesabında biriken tutarlar için amortisman ayrılmaz.\nII. Bina tamamlanıp 252 Binalar hesabına devredildiğinde 600 Yurt İçi Satışlar hesabına hasılat kaydedilir.\nIII. Bina 252 Binalar hesabına aktarıldıktan sonra VUK m.315 faydalı ömür esasına göre amortisman ayrılır.",
    "opts": [
      "Yalnız I",
      "Yalnız III",
      "I ve II",
      "II ve III",
      "I ve III"
    ],
    "ans": 4,
    "exp": "Yapılmakta olan yatırımlar (258) henüz kullanıma hazır olmadığı için amortismana tabi değildir (I doğru). Bina tamamlanıp 252 Binalar hesabına aktarıldığında bir satış söz konusu olmadığından 600 hasılat yazılmaz (II yanlış), ancak aktifleştirme döneminden itibaren VUK m.315 uyarınca amortisman ayrılmaya başlanır (III doğru).",
    "wrongExps": [
      "III. öncül de doğrudur; 252 Binalar hesabına aktarımla birlikte amortisman süreci başlar.",
      "I. öncül de doğrudur; 258 hesabında izlenen tamamlanmamış yatırım amortismana tabi tutulmaz.",
      "II. öncül yanlıştır; kendi kullanımı için yapılan binanın aktifleştirilmesi satış hasılatı (600) doğurmaz.",
      "II. öncül yanlıştır; I. öncül ise doğru olduğundan bu seçenek eksiktir.",
      null
    ],
    "tip": "Kendi kullanımı için bina: 258'de amortisman YOK, 252'ye geçişte hasılat YOK, 252'de amortisman VAR.",
    "lawRef": "MSUGT (252, 258), VUK m.315",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "MSUGT Tekdüzen Hesap Planı",
      "VUK m.315"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch4_258_coklu",
    "groupId": "k15_ch4_258_coklu",
    "pastPattern": false,
    "origin": "1015_b2"
  },
  {
    "id": "a2_36",
    "course_id": "1015",
    "ch": 5,
    "subtopic": "Yıllara Yaygın İnşaat Şartları ve Maliyet-Hakediş Hesapları",
    "diff": "kolay",
    "type": "mevzuat",
    "q": "193 sayılı Gelir Vergisi Kanunu m.42 uyarınca bir işin 'yıllara yaygın inşaat ve onarım işi' sayılabilmesi için aşağıdaki üç şartın hangisinde birlikte sağlanması gerekir?",
    "opts": [
      "İnşaat veya onarım işi olması — Kendi nam ve hesabına yapılması — En az 12 aydan uzun sürmesi",
      "İnşaat/onarım işi olması — Başkası hesabına taahhüt olması — Birden fazla takvim yılına yayılması",
      "Kamu idaresine karşı yapılması — Anahtar teslimi götürü bedelli olması — Birden fazla takvim yılına sirayet etmesi",
      "İnşaat işi olması — Kat karşılığı sözleşmeye dayanması — Sözleşme bedelinin 5.000.000 TL'yi aşması",
      "Onarım işi olmaması — Yalnızca yeni bina inşası olması — İki tam yıldan fazla sürmesi"
    ],
    "ans": 1,
    "exp": "GVK m.42 kapsamında bir işin yıllara yaygın sayılması için üç şartın birlikte varlığı aranır: (1) Faaliyetin inşaat ve onarım işi olması, (2) Başkası hesabına taahhüt şeklinde yapılması, (3) İşin birden fazla takvim yılına sirayet etmesi.",
    "wrongExps": [
      "Kendi nam ve hesabına yapılan iş özel inşaattır; ayrıca 12 aydan uzun sürme şartı değil birden fazla takvim yılına sirayet şartı aranır.",
      null,
      "GVK m.42 yalnızca kamu idarelerini değil özel sektör taahhütlerini de kapsar; bedel türünün götürü olması şart değildir.",
      "Kat karşılığı inşaat özel inşaat niteliğindedir ve GVK m.42'de herhangi bir parasal alt sınır bulunmaz.",
      "Hem inşaat hem onarım işleri kapsama girer ve iki tam yıl şartı yoktur."
    ],
    "tip": "GVK m.42'nin 3 altın şartı: İnşaat/Onarım + Taahhüt (Başkası Hesabına) + Birden Fazla Takvim Yılı!",
    "lawRef": "193 sayılı GVK m.42",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "193 sayılı Gelir Vergisi Kanunu m.42",
      "SPL 1015 Müfredatı (3.3)"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch5_gvk42_sartlar",
    "groupId": "k15_ch5_gvk42_sartlar",
    "pastPattern": true,
    "origin": "1015_b2"
  },
  {
    "id": "a2_37",
    "course_id": "1015",
    "ch": 5,
    "subtopic": "Yıllara Yaygın İnşaat Şartları ve Maliyet-Hakediş Hesapları",
    "diff": "kolay",
    "type": "mevzuat",
    "q": "GVK m.42 kapsamındaki bir yıllara yaygın inşaat taahhüt işinde (7/A seçeneği) yıl içinde katlanılan direkt şantiye maliyetleri önce hangi hesapta toplanır ve dönem sonunda yansıtma hesabıyla hangi bilanço hesabına aktarılır?",
    "opts": [
      "710 Direkt İlk Madde ve Malzeme → 151 Yarı Mamuller",
      "730 Genel Üretim Giderleri → 258 Yapılmakta Olan Yatırımlar",
      "770 Genel Yönetim Giderleri → 180 Gelecek Aylara Ait Giderler",
      "740 Hizmet Üretim Maliyeti → 170–177 Yıllara Yaygın İnşaat ve Onarım Maliyetleri",
      "740 Hizmet Üretim Maliyeti → 350–357 Yıllara Yaygın İnşaat ve Onarım Hakediş Bedelleri"
    ],
    "ans": 3,
    "exp": "Taahhüt inşaatı hizmet niteliğindedir. Yıl içinde yapılan direkt maliyetler 740 Hizmet Üretim Maliyeti hesabına borç yazılır; dönem sonunda 741 Hizmet Üretim Maliyeti Yansıtma Hesabı aracılığıyla 170–177 Yıllara Yaygın İnşaat ve Onarım Maliyetleri hesabına aktarılır.",
    "wrongExps": [
      "710 ve 151 hesapları yıllara yaygın taahhüt işlerinde değil, satmak amacıyla yapılan özel inşaatlarda kullanılır.",
      "258 Yapılmakta Olan Yatırımlar yalnızca işletmenin kendi kullanımı için yaptığı inşaatlarda kullanılır.",
      "Şantiye direkt maliyetleri 770 veya 180 hesaplarda değil 740 → 170 akışında izlenir.",
      null,
      "350–357 hesapları maliyetleri değil, işverenden alınan hakediş bedellerini izleyen pasif hesaplardır."
    ],
    "tip": "Yıllara yaygın taahhüt maliyeti: Yıl içi 740 → Dönem sonu 741 yansıtma ile 170–177!",
    "lawRef": "MSUGT (740, 741, 170–177 Hesaplar)",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "MSUGT Tekdüzen Hesap Planı"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch5_740_to_170",
    "groupId": "k15_ch5_740_to_170",
    "pastPattern": true,
    "origin": "1015_b2"
  },
  {
    "id": "a2_38",
    "course_id": "1015",
    "ch": 5,
    "subtopic": "Yıllara Yaygın İnşaat Şartları ve Maliyet-Hakediş Hesapları",
    "diff": "kolay",
    "type": "mevzuat",
    "q": "Yıllara yaygın inşaat ve onarım taahhüt işlerinde yüklenicinin işin devamı süresince düzenleyip idarece onaylanan hakediş bedelleri, iş tamamlanana kadar bilançoda hangi hesap grubunda izlenir?",
    "opts": [
      "350–357 Yıllara Yaygın İnşaat ve Onarım Hakediş Bedelleri",
      "600 Yurt İçi Satışlar",
      "170–177 Yıllara Yaygın İnşaat ve Onarım Maliyetleri",
      "380 Gelecek Aylara Ait Gelirler",
      "440 Alınan Sipariş Avansları"
    ],
    "ans": 0,
    "exp": "GVK m.42 gereği yıllara yaygın inşaat işlerinde kâr/zarar işin bittiği yılda tespit edilir. Bu nedenle iş sürerken tahakkuk eden hakedişler 600 hasılat hesabına yazılmaz; bilançonun Kısa Vadeli Yabancı Kaynaklar grubundaki 350–357 Yıllara Yaygın İnşaat ve Onarım Hakediş Bedelleri hesabında biriktirilir.",
    "wrongExps": [
      null,
      "600 Yurt İçi Satışlar hesabına aktarım iş sürerken değil, yalnızca işin bittiği yılda 350'nin kapatılmasıyla yapılır.",
      "170–177 hesapları hakediş gelirlerini değil, katlanılan inşaat maliyetlerini izleyen aktif hesaplardır.",
      "380 hesabı peşin tahsil edilen kira/faiz gibi gelirler içindir; taahhüt hakedişleri özel olarak 350–357'de izlenir.",
      "440 hesabı uzun vadeli sipariş avansları içindir; onaylanmış yıllara yaygın inşaat hakedişleri 350–357'de izlenir."
    ],
    "tip": "Maliyetler = 170–177 (Aktif/Borç); Hakedişler = 350–357 (Pasif/Alacak).",
    "lawRef": "MSUGT (350–357 Hesaplar), GVK m.42",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "MSUGT Tekdüzen Hesap Planı",
      "193 sayılı GVK m.42"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch5_350_hakedis",
    "groupId": "k15_ch5_350_hakedis",
    "pastPattern": true,
    "origin": "1015_b2"
  },
  {
    "id": "a2_39",
    "course_id": "1015",
    "ch": 5,
    "subtopic": "Yıllara Yaygın İnşaat Şartları ve Maliyet-Hakediş Hesapları",
    "diff": "orta",
    "type": "sure",
    "q": "15 Ekim 2025 tarihinde sözleşmesi imzalanarak yer teslimi yapılan ve 10 Mart 2026 tarihinde (toplam yaklaşık 5 ayda) geçici kabulü onaylanarak bitirilen bir kamu okulu onarım taahhüt işi hakkında aşağıdakilerden hangisi doğrudur?",
    "opts": [
      "Toplam süre 12 ayı aşmadığı için GVK m.42 kapsamında değildir.",
      "İnşaat değil onarım işi olduğu için yıllara yaygın inşaat hükümlerine tabi değildir.",
      "2025 yılında yapılan harcamalar 2025 yılı gelir tablosuna gider yazılır, 2026'da kalan kâr beyan edilir.",
      "Yalnızca 6 aydan uzun süren taahhüt işleri yıllara yaygın sayıldığından geçici vergiye tabidir.",
      "Birden fazla takvim yılına sirayet ettiği için GVK m.42 kapsamındadır ve kâr 2026 yılında tespit edilir."
    ],
    "ans": 4,
    "exp": "GVK m.42'de aranan süre şartı '12 ayı aşmak' değil, 'birden fazla takvim yılına sirayet etmek'tir. Ekim 2025'te başlayıp Mart 2026'da biten onarım taahhüt işi 2025 ve 2026 takvim yıllarına yayıldığı için yıllara yaygın inşaat/onarım işidir; kâr/zarar 2026 yılında tespit edilir.",
    "wrongExps": [
      "Kanunda 12 ay sınırı yoktur; 1 ay bile sürse (ör. 20 Aralık–20 Ocak) iki takvim yılına yayılıyorsa yıllara yaygındır.",
      "GVK m.42 hem inşaat hem de onarım işlerini açıkça kapsamına almaktadır.",
      "2025 harcamaları 170 hesapta 2026'ya devredilir; 2025 gelir tablosuna gider yazılmaz.",
      "6 ay sınırı diye bir kural yoktur; iş yıllara yaygın olduğu için geçici vergiye de tabi değildir.",
      null
    ],
    "tip": "Süre tuzağına düşme! 12 ay şartı YOK; 2 takvim yılına dokunması (ör. Ekim 2025 – Mart 2026) yeterlidir!",
    "lawRef": "193 sayılı GVK m.42",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "193 sayılı GVK m.42"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch5_takvim_yili_sart",
    "groupId": "k15_ch5_takvim_yili_sart",
    "pastPattern": true,
    "origin": "1015_b2"
  },
  {
    "id": "a2_40",
    "course_id": "1015",
    "ch": 5,
    "subtopic": "Yıllara Yaygın İnşaat Şartları ve Maliyet-Hakediş Hesapları",
    "diff": "orta",
    "type": "vaka",
    "q": "10 Ocak 2025 tarihinde yer teslimi yapılan ve 20 Aralık 2025 tarihinde geçici kabul tutanağı idarece onaylanan 11,5 aylık bir köprü inşaat taahhüt işinin vergilendirilmesi ve muhasebesi hakkında hangisi doğrudur?",
    "opts": [
      "11,5 ay sürdüğü için yıllara yaygın sayılır ve hakedişlerden %5 stopaj kesilir.",
      "Hakedişler 350 hesapta izlenir ve 2026 yılı kurumlar vergisi beyannamesinde beyan edilir.",
      "Aynı takvim yılında bitirildiği için GVK m.42 dışındadır; genel esaslara ve geçici vergiye tabidir.",
      "Kamu ihalesi kapsamında olduğu için süresine bakılmaksızın GVK m.42 uygulanır.",
      "Maliyetler 170 hesapta toplanıp 2026 yılında 622 Satılan Hizmet Maliyeti'ne devredilir."
    ],
    "ans": 2,
    "exp": "İş 10 Ocak 2025'te başlayıp 20 Aralık 2025'te bittiğinden tek bir takvim yılı içinde tamamlanmıştır. Birden fazla takvim yılına sirayet etme şartı gerçekleşmediği için GVK m.42 kapsamına girmez; hakedişlerden %5 stopaj kesilmez, gelir ve giderler 2025 yılı geçici vergi ve yıllık beyannamesine dahil edilir.",
    "wrongExps": [
      "Aynı takvim yılı içinde tamamlanan işler 11,5 ay sürse dahi yıllara yaygın değildir ve %5 stopaja tabi olmaz.",
      "İş 2025'te bittiği için kâr/zarar 2025 yılında beyan edilir; 350 hesabı kullanılmaz.",
      null,
      "Kamu ihalesi olması tek başına GVK m.42 için yeterli değildir; işin birden fazla takvim yılına yayılması şarttır.",
      "Tek yılda biten taahhüt işinde 740 doğrudan 622'ye yansıtılır; 170 hesapla ertesi yıla devir yapılmaz."
    ],
    "tip": "10 Ocak – 20 Aralık (aynı yıl) = Yıllara yaygın DEĞİL! 25 Aralık – 10 Ocak (iki yıl) = Yıllara yaygın!",
    "lawRef": "193 sayılı GVK m.42",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "193 sayılı GVK m.42"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch5_ayni_yil_taahhut",
    "groupId": "k15_ch5_ayni_yil_taahhut",
    "pastPattern": true,
    "origin": "1015_b2"
  },
  {
    "id": "a2_41",
    "course_id": "1015",
    "ch": 5,
    "subtopic": "Yıllara Yaygın İnşaat Şartları ve Maliyet-Hakediş Hesapları",
    "diff": "orta",
    "type": "mevzuat",
    "q": "Tekdüzen Hesap Planı'nda yer alan `178 Yıllara Yaygın İnşaat Enflasyon Düzeltme Hesabı`nın (ve pasifteki `358` hesabının) işlevi aşağıdakilerden hangisidir?",
    "opts": [
      "170–177 ve 350–357 hesaplarının enflasyon düzeltme farklarını işin bitimine kadar izlemek",
      "Yıllara yaygın inşaatlarda taşeronlara verilen nakit avansların kur farklarını izlemek",
      "İşveren idarece hakedişlerden kesilen fiyat farkı cezalarını gelir tablosuna aktarmak",
      "Ortak kullanılan iş makinelerinin amortisman tutarlarını gün sayısına göre dağıtmak",
      "Yıllara yaygın inşaat hakedişlerinden kesilen %5 stopajların enflasyon endekslemesini yapmak"
    ],
    "ans": 0,
    "exp": "178 Yıllara Yaygın İnşaat Enflasyon Düzeltme Hesabı (ve karşılığı olan 358), VUK Mük. m.298 kapsamında enflasyon düzeltmesi yapılan dönemlerde 170–177 maliyetler ile 350–357 hakedişlerin enflasyon düzeltme farklarının izlendiği hesaptır. Bu farklar iş devam ettiği sürece dönem kâr/zararına yazılmaz, işin bittiği yılda kâr/zarar hesabına devredilir.",
    "wrongExps": [
      null,
      "Taşeron avansları 179 Taşeronlara Verilen Avanslar hesabında izlenir; 178 enflasyon düzeltme farkları içindir.",
      "Fiyat farkları veya cezalar 178'de değil hakediş (350) veya maliyet (740/170) hesaplarında izlenir.",
      "Ortak amortisman dağıtımı 730/740 → 170 akışında yapılır; 178 bununla ilgili değildir.",
      "%5 stopajlar 193/295 hesaplarda izlenir; 178 hesabı stopaj endekslemesi için kullanılmaz."
    ],
    "tip": "178 ve 358 hesapları yalnızca yıllara yaygın inşaat enflasyon düzeltme farklarını iş bitimine kadar park etmek için kullanılır.",
    "lawRef": "MSUGT (178 ve 358 Hesaplar), VUK Mük. m.298",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "MSUGT Tekdüzen Hesap Planı",
      "VUK Mük. m.298"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch5_178_enflasyon",
    "groupId": "k15_ch5_178_enflasyon",
    "pastPattern": false,
    "origin": "1015_b2"
  },
  {
    "id": "a2_42",
    "course_id": "1015",
    "ch": 5,
    "subtopic": "Yıllara Yaygın İnşaat Şartları ve Maliyet-Hakediş Hesapları",
    "diff": "orta",
    "type": "vaka",
    "q": "2024 yılında başlayan yıllara yaygın bir baraj inşaatı 2026 yılında geçici kabulün onaylanmasıyla tamamlanmıştır. 2026 yılı sonunda 170 Yıllara Yaygın İnşaat ve Onarım Maliyetleri ile 350 Yıllara Yaygın İnşaat ve Onarım Hakediş Bedelleri hesaplarının gelir tablosuna devir kayıtları nasıl yapılır?",
    "opts": [
      "170 Borç / 600 Alacak ve 622 Borç / 350 Alacak",
      "350 Borç / 622 Alacak ve 600 Borç / 170 Alacak",
      "350 Borç / 600 Yurt İçi Satışlar Alacak ve 622 Borç / 170 Alacak",
      "170 Borç / 152 Mamuller Alacak ve 350 Borç / 340 Alınan Sipariş Avansları Alacak",
      "350 Borç / 679 Diğer Olağandışı Gelirler Alacak ve 689 Borç / 170 Alacak"
    ],
    "ans": 2,
    "exp": "İşin bittiği yılda alacak bakiyesi veren 350 Hakediş Bedelleri hesabı borçlandırılarak 600 Yurt İçi Satışlar hesabının alacağına; borç bakiyesi veren 170 Maliyetler hesabı ise alacaklandırılarak 622 Satılan Hizmet Maliyeti hesabının borcuna devredilir.",
    "wrongExps": [
      "Hesaplar tamamen ters eşleştirilmiştir; 170 maliyet hesabı 600 hasılata, 350 hakediş hesabı 622 maliyete aktarılamaz.",
      "350 hasılat niteliğinde olduğundan 600'e, 170 maliyet niteliğinde olduğundan 622'ye aktarılmalıdır.",
      null,
      "Taahhüt inşaatında 152 Mamuller kullanılmaz ve iş bitiminde 350 hesabı avans hesabına değil 600 satışlara devredilir.",
      "Taahhüt inşaatı işletmenin esas faaliyetidir; olağandışı hesaplar (679/689) değil 600 ve 622 kullanılır."
    ],
    "tip": "İş bitince 2 kapanış kaydı: (1) 350 (B) / 600 (A) — (2) 622 (B) / 170 (A).",
    "lawRef": "MSUGT (170, 350, 600, 622 Hesaplar)",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "MSUGT Tekdüzen Hesap Planı"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch5_devir_kaydi",
    "groupId": "k15_ch5_devir_kaydi",
    "pastPattern": true,
    "origin": "1015_b2"
  },
  {
    "id": "a2_43",
    "course_id": "1015",
    "ch": 5,
    "subtopic": "Yıllara Yaygın İnşaat Şartları ve Maliyet-Hakediş Hesapları",
    "diff": "zor",
    "type": "hesaplama",
    "q": "2024 yılında başlayıp 2026 yılında geçici kabulü onaylanarak tamamlanan bir otoyol taahhüt işinin yıllara göre verileri şöyledir:\n• 2024: Maliyet 14.000.000 TL, Hakediş 16.000.000 TL\n• 2025: Maliyet 21.000.000 TL, Hakediş 24.000.000 TL\n• 2026: Maliyet 10.000.000 TL, Kesin Hakediş 15.000.000 TL\nBuna göre 2026 yılı gelir tablosuna yansıtılacak brüt satış kârı kaç TL'dir?",
    "opts": [
      "5.000.000 TL",
      "7.000.000 TL",
      "8.000.000 TL",
      "12.000.000 TL",
      "10.000.000 TL"
    ],
    "ans": 4,
    "exp": "GVK m.42 uyarınca tüm yılların hakedişleri ve maliyetleri işin bittiği 2026 yılında toplanarak kâr tespit edilir. Toplam Hakediş (350 → 600) = 16.000.000 + 24.000.000 + 15.000.000 = 55.000.000 TL. Toplam Maliyet (170 → 622) = 14.000.000 + 21.000.000 + 10.000.000 = 45.000.000 TL. 2026 Brüt Satış Kârı = 55.000.000 − 45.000.000 = 10.000.000 TL'dir.",
    "wrongExps": [
      "5.000.000 TL yalnızca 2026 yılının hakediş-maliyet farkıdır (15M − 10M); 2024 ve 2025 farkları ihmal edilmiştir.",
      "7.000.000 TL, 2025 yılının 3.000.000 TL kâr farkı dışarıda bırakılarak hatalı hesaplanmıştır.",
      "8.000.000 TL, 2024 yılının 2.000.000 TL kâr farkı dışarıda bırakılarak hatalı hesaplanmıştır.",
      "12.000.000 TL, maliyet toplamı 43.000.000 TL gibi yanlış toplanarak elde edilmiştir.",
      null
    ],
    "tip": "Yıllara yaygın inşaatta işin bittiği yılın kârı = Tüm Yılların Toplam Hakedişi − Tüm Yılların Toplam Maliyeti!",
    "lawRef": "193 sayılı GVK m.42, MSUGT",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "193 sayılı GVK m.42"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch5_bitim_kar_hesap",
    "groupId": "k15_ch5_bitim_kar_hesap",
    "pastPattern": true,
    "origin": "1015_b2"
  },
  {
    "id": "a2_44",
    "course_id": "1015",
    "ch": 5,
    "subtopic": "Yıllara Yaygın İnşaat Şartları ve Maliyet-Hakediş Hesapları",
    "diff": "orta",
    "type": "merci",
    "q": "193 sayılı GVK m.44 uyarınca geçici ve kesin kabul usulüne tabi kamu inşaat ve onarım taahhüt işlerinde işin bitim tarihi hangi merciin onay tarihine bağlanmıştır?",
    "opts": [
      "Yüklenicinin bağlı olduğu vergi dairesinin kesin kabulü onayladığı tarih",
      "Geçici kabulü gösteren tutanağın işveren idarece onaylandığı tarih",
      "Sayıştay tarafından kesin hakediş raporunun tescil edildiği tarih",
      "Belediye imar müdürlüğünce yapı kullanma izin belgesinin verildiği tarih",
      "Kamu İhale Kurumu tarafından teminat mektubunun iade edildiği tarih"
    ],
    "ans": 1,
    "exp": "GVK m.44'e göre inşaat ve onarım işlerinde geçici ve kesin kabul usulüne tabi olan hâllerde geçici kabulün yapıldığını gösteren tutanağın idarece onaylandığı tarih, işin bitim tarihi olarak kabul edilir.",
    "wrongExps": [
      "Vergi dairesinin kabul tutanağı onaylama yetkisi yoktur; ayrıca kesin kabul değil geçici kabul esastır.",
      null,
      "Sayıştay denetimi veya kesin hakediş tescili GVK m.44'te işin bitim tarihi olarak öngörülmemiştir.",
      "Yapı kullanma izni (iskân) belediye işlemidir; GVK m.44 kamu taahhüt işlerinde idarenin geçici kabul onayını esas alır.",
      "Kamu İhale Kurumu işin kabul mercisi değildir; kabul onayı sözleşme tarafı olan işveren idareye aittir."
    ],
    "tip": "GVK m.44 Bitim Tarihi: Geçici kabul tutanağının İDARECE ONAYLANDIĞI tarih (kesin kabul değil, tutanağın düzenlendiği gün değil!).",
    "lawRef": "193 sayılı GVK m.44",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "193 sayılı GVK m.44"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch5_gvk44_bitim",
    "groupId": "k15_ch5_gvk44_bitim",
    "pastPattern": true,
    "origin": "1015_b2"
  },
  {
    "id": "a2_45",
    "course_id": "1015",
    "ch": 5,
    "subtopic": "Yıllara Yaygın İnşaat Şartları ve Maliyet-Hakediş Hesapları",
    "diff": "orta",
    "type": "istisna",
    "q": "Geçici ve kesin kabul usulüne tabi olmayan (örneğin özel bir fabrika sahibine taahhüt edilen) yıllara yaygın inşaat ve onarım işlerinde, GVK m.44 uyarınca işin bitim tarihi nasıl belirlenir?",
    "opts": [
      "Sözleşmede yazılı başlangıç tarihinden tam bir yıl sonraki tarih",
      "Son hakediş bedelinin yüklenicinin banka hesabına yattığı tarih",
      "İşveren tarafından noter kanalıyla kesin ibra belgesinin düzenlendiği tarih",
      "İşin fiilen tamamlandığı veya fiilen bırakıldığı tarih",
      "Yüklenicinin şantiyedeki tüm SGK işçilerinin çıkışını bildirdiği yılı izleyen yılın ilk günü"
    ],
    "ans": 3,
    "exp": "GVK m.44 uyarınca geçici ve kesin kabul usulüne tabi olmayan diğer hâllerde işin fiilen tamamlandığı veya fiilen bırakıldığı tarih, işin bitim tarihi olarak kabul edilir.",
    "wrongExps": [
      "Sözleşme başlangıcından bir yıl sonrası gibi varsayımsal bir bitim tarihi kanunda yer almaz.",
      "Ödeme/tahsilat tarihi değil, işin fiilen tamamlanması veya bırakılması esastır.",
      "Noter ibrası GVK m.44'te aranan bir bitim kriteri değildir.",
      null,
      "Ertesi yılın ilk günü değil, işin fiilen tamamlandığı veya bırakıldığı tarih esas alınır."
    ],
    "tip": "GVK m.44: Kabul usulüne tabi ise → İdarece geçici kabul onay tarihi; Tabi değilse → Fiilen tamamlanma/bırakılma tarihi!",
    "lawRef": "193 sayılı GVK m.44",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "193 sayılı GVK m.44"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch5_fiili_bitim",
    "groupId": "k15_ch5_fiili_bitim",
    "pastPattern": true,
    "origin": "1015_b2"
  },
  {
    "id": "a2_46",
    "course_id": "1015",
    "ch": 5,
    "subtopic": "Yıllara Yaygın İnşaat Şartları ve Maliyet-Hakediş Hesapları",
    "diff": "zor",
    "type": "vaka",
    "q": "2025 yılında geçici kabulü idarece onaylanarak bitirilen ve kârı 2025 yılı kurumlar vergisi beyannamesinde beyan edilen yıllara yaygın bir taahhüt işiyle ilgili olarak 2026 yılında 1.200.000 TL kesin hesap farkı (ek hakediş) tahakkuk etmiş ve 250.000 TL garanti kapsamında onarım gideri yapılmıştır. GVK m.44 uyarınca bu tutarlar nasıl işleme tabi tutulur?",
    "opts": [
      "2025 yılı kurumlar vergisi beyannamesi düzeltilerek her iki tutar da 2025 kâr/zararına eklenir.",
      "Ek hakediş 2026 gelirine yazılır, ancak 250.000 TL onarım gideri iş bittiği için KKEG sayılır.",
      "Geçmiş yıl beyannamesi düzeltilmeksizin tahakkuk ettikleri 2026 yılının kâr/zararına dahil edilir.",
      "Her iki tutar da 350 ve 170 hesaplarda yeniden açılarak kesin kabul yılına kadar bilançoda bekletilir.",
      "1.200.000 TL ek hakedişten %5 stopaj kesilir ve 2025 yılı stopaj mahsubuna eklenir."
    ],
    "ans": 2,
    "exp": "GVK m.44/2 açık hükmüne göre bitim tarihinden sonra bu işlerle ilgili olarak yapılan giderler ve her ne nam ile olursa olsun elde edilen hasılat, bu giderlerin yapıldığı veya hasılatın elde edildiği senenin kâr veya zararının tespitinde nazara alınır; geçmiş yıl beyannamesi düzeltilmez.",
    "wrongExps": [
      "GVK m.44/2 gereği bitim sonrası gelir ve giderler için geçmiş yıl (2025) beyannamesi düzeltilmez.",
      "Bitim sonrası yapılan garanti/onarım giderleri KKEG değil, yapıldığı 2026 yılının indirilebilir gideridir.",
      null,
      "İş 2025'te bittiğinden 170 ve 350 hesaplar yeniden açılamaz; tutarlar doğrudan 2026 gelir tablosuna yansır.",
      "Bitim tarihinden sonra tahakkuk eden ek hakedişler artık 2026 yılının normal geliridir; 2025 beyannamesine eklenmez."
    ],
    "tip": "GVK m.44/2: İş bittikten sonra gelen ek hakediş ve giderler → Geçmiş yıl DÜZELTİLMEZ, doğdukları yılın kâr/zararına yazılır!",
    "lawRef": "193 sayılı GVK m.44/2",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "193 sayılı GVK m.44"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch5_bitim_sonrasi",
    "groupId": "k15_ch5_bitim_sonrasi",
    "pastPattern": true,
    "origin": "1015_b2"
  },
  {
    "id": "a2_47",
    "course_id": "1015",
    "ch": 5,
    "subtopic": "Yıllara Yaygın İnşaat Şartları ve Maliyet-Hakediş Hesapları",
    "diff": "zor",
    "type": "oncul",
    "q": "Yıllara yaygın bir inşaat taahhüt işini üstlenen ana yüklenicinin işin mekanik tesisat kısmını bir taşerona (alt yükleniciye) devretmesi durumunda aşağıdakilerden hangileri doğrudur?\nI. Taşeronun üstlendiği iş de birden fazla takvim yılına sirayet ediyorsa, taşeron bakımından da GVK m.42 hükümleri uygulanır.\nII. Taşeronun işi yıllara yaygın ise ana yüklenici taşerona yaptığı hakediş ödemelerinden (avanslar dahil) vergi kesintisi (stopaj) yapmak zorundadır.\nIII. Taşeronun üstlendiği iş aynı takvim yılı içinde başlayıp bitiyorsa, ana iş yıllara yaygın olsa bile taşeronun işi GVK m.42 kapsamına girmez.",
    "opts": [
      "Yalnız I",
      "I ve II",
      "I ve III",
      "II ve III",
      "I, II ve III"
    ],
    "ans": 4,
    "exp": "Her taşeronun işi kendi sözleşmesi ve süresine göre bağımsız değerlendirilir: Taşeronun işi birden fazla takvim yılına yayılıyorsa taşeron için de GVK m.42 uygulanır (I doğru) ve ana yüklenici taşerona ödediği hakedişlerden stopaj kesmek zorundadır (II doğru). Taşeronun işi aynı yıl içinde başlayıp bitiyorsa ana iş yıllara yaygın olsa bile taşeron için GVK m.42 uygulanmaz (III doğru).",
    "wrongExps": [
      "II. ve III. öncüller de taşeronluk ilişkisinde GVK m.42 ve m.94/3 uyarınca tamamen doğrudur.",
      "III. öncül de doğrudur; taşeronun yıllara yaygınlık şartı kendi işinin süresine göre belirlenir.",
      "II. öncül de doğrudur; ana yüklenici yıllara yaygın iş yapan taşerona ödediği hakedişten stopaj keser.",
      "I. öncül de doğrudur; birden fazla takvim yılına yayılan taşeronluk işi GVK m.42 kapsamındadır.",
      null
    ],
    "tip": "Taşeronun işi kendi süresine göre değerlendirilir: İki takvim yılına yayılıyorsa GVK m.42 + %5 stopaj VAR; aynı yılda bitiyorsa YOK!",
    "lawRef": "193 sayılı GVK m.42, m.94/3",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "193 sayılı GVK m.42 ve m.94/3"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch5_taseron_durumu",
    "groupId": "k15_ch5_taseron_durumu",
    "pastPattern": true,
    "origin": "1015_b2"
  },
  {
    "id": "a2_48",
    "course_id": "1015",
    "ch": 5,
    "subtopic": "Yıllara Yaygın İnşaat Şartları ve Maliyet-Hakediş Hesapları",
    "diff": "orta",
    "type": "olumsuz",
    "q": "Aşağıdaki faaliyetlerden hangisi 193 sayılı GVK m.42 kapsamında 'yıllara yaygın inşaat ve onarım işi' olarak DEĞERLENDİRİLMEZ?",
    "opts": [
      "Kasım 2025'te başlayıp Mayıs 2026'da bitecek bir belediye hastanesi güçlendirme ve onarım taahhüdü",
      "Müteahhidin kendi arsası üzerine 2025–2027 arasında satmak amacıyla yaptığı apartman inşaatı",
      "Karayolları Genel Müdürlüğüne karşı 3 yıl sürecek otoyol ve viyadük yapım taahhüt işi",
      "Özel bir sanayi şirketine karşı taahhüt edilen ve iki takvim yılına yayılan fabrika binası inşaatı",
      "Devlet Su İşlerine karşı 24 ay sürecek baraj ve hidroelektrik santral inşaat taahhüt işi"
    ],
    "ans": 1,
    "exp": "Müteahhidin kendi arsası üzerine satmak amacıyla yaptığı apartman inşaatı 'özel inşaat'tır; başkası hesabına taahhüt unsuru bulunmadığından 2 veya daha fazla yıl sürse dahi GVK m.42 kapsamına girmez.",
    "wrongExps": [
      "Başkası (belediye) hesabına taahhüt şeklinde yapılan ve 2025–2026 takvim yıllarına yayılan onarım işi GVK m.42 kapsamındadır.",
      null,
      "Kamu idaresine karşı taahhüt edilen ve 3 yıl süren otoyol/viyadük işi GVK m.42'nin tipik örneğidir.",
      "Taahhüt işinin kamu yerine özel sektöre karşı yapılması GVK m.42 kapsamına girmesini engellemez.",
      "DSİ'ye karşı taahhüt edilen 24 aylık baraj inşaatı GVK m.42'nin tüm şartlarını taşır."
    ],
    "tip": "Kendi arsasına veya kat karşılığı satmak için inşaat = ÖZEL İNŞAAT (GVK m.42 dışı)!",
    "lawRef": "193 sayılı GVK m.42",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "193 sayılı GVK m.42"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch5_kapsam_disi",
    "groupId": "k15_ch5_kapsam_disi",
    "pastPattern": true,
    "origin": "1015_b2"
  },
  {
    "id": "a2_49",
    "course_id": "1015",
    "ch": 5,
    "subtopic": "Yıllara Yaygın İnşaat Şartları ve Maliyet-Hakediş Hesapları",
    "diff": "zor",
    "type": "karsilastirma",
    "q": "Başlangıçta Mart 2025'te başlayıp Kasım 2025'te bitirilmesi kararlaştırılan bir kamu inşaat taahhüt işine, 15 Ekim 2025 tarihinde idarece 4 ay süre uzatımı verilerek işin bitimi Mart 2026'ya ertelenmiştir. Bu işin GVK m.42 kapsamına girmesi ve stopaj uygulaması hakkında aşağıdakilerden hangisi doğrudur?",
    "opts": [
      "Başlangıç sözleşmesi aynı yılda bitecek şekilde yapıldığı için iş 2026'ya sarksada GVK m.42 kapsamına girmez.",
      "15 Ekim 2025'ten önce ödenen tüm hakedişler için geriye dönük gecikme faiziyle stopaj düzeltmesi yapılır.",
      "İşin 2025 yılındaki kârı 2025'te beyan edilir, yalnızca 2026'daki kısmı GVK m.42'ye tabi olur.",
      "Süre uzatımıyla ertesi yıla sarktığı tarihten itibaren GVK m.42 kapsamına girer ve kâr 2026 yılına ertelenir.",
      "İşin yıllara yaygın sayılabilmesi için toplam sürenin süre uzatımıyla birlikte en az 18 aya ulaşması gerekir."
    ],
    "ans": 3,
    "exp": "Aynı yıl içinde bitirilmesi öngörülen bir taahhüt işi süre uzatımı veya fiili gecikme nedeniyle ertesi takvim yılına sarkarsa, süre uzatımının yapıldığı (veya işin ertesi yıla sarktığının kesinleştiği) tarihten itibaren GVK m.42 kapsamına girer. Önceki ödemeler için geriye dönük stopaj cezası aranmaz; bu tarihten sonraki ödemelerden stopaj kesilir ve kâr/zarar işin bittiği 2026'da tespit edilir.",
    "wrongExps": [
      "Sözleşmedeki ilk süre değil, işin fiilen veya süre uzatımıyla birden fazla takvim yılına sirayet etmesi esas alınır.",
      "Süre uzatımı öncesinde iş yıllara yaygın olmadığından, önceki hakedişlere geriye dönük stopaj cezası uygulanmaz.",
      "Yıllara yaygın hâle gelen işin kâr/zararı bölünmez; tamamı 170/350 hesaplarla 2026'ya devredilir.",
      null,
      "GVK m.42'de 18 ay gibi bir süre şartı bulunmamaktadır."
    ],
    "tip": "Süre uzatımıyla ertesi yıla sarkan iş: Uzatım tarihinden itibaren GVK m.42 + ileriye dönük stopaj + kâr/zarar bitim yılına!",
    "lawRef": "193 sayılı GVK m.42, m.94/3, GİB Özelgeleri",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "193 sayılı GVK m.42",
      "GİB Mevzuat Uygulaması"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch5_sure_uzatimi",
    "groupId": "k15_ch5_sure_uzatimi",
    "pastPattern": true,
    "origin": "1015_b2"
  },
  {
    "id": "a2_50",
    "course_id": "1015",
    "ch": 5,
    "subtopic": "Ortak Genel Giderlerin Dağıtılması",
    "diff": "kolay",
    "type": "mevzuat",
    "q": "193 sayılı GVK m.43 uyarınca bir işletmenin birden fazla yıllara yaygın inşaat ve onarım işini birlikte yapması hâlinde (başka bir faaliyeti yokken), her yıl müşterek (ortak) genel giderler bu işlere hangi esasa göre dağıtılır?",
    "opts": [
      "Yıl içinde her bir iş için yapılan harcama tutarlarının birbirine oranı nispetinde",
      "Her bir işin sözleşme bedellerinin toplam sözleşme bedeline oranı nispetinde",
      "Her bir işten o yıl içinde tahsil edilen hakediş tutarlarının birbirine oranı nispetinde",
      "Her bir şantiyede çalışan işçi sayısının toplam işçi sayısına oranı nispetinde",
      "Her bir işin devam ettiği gün sayısının 360 güne oranı nispetinde"
    ],
    "ans": 0,
    "exp": "GVK m.43/1 uyarınca yıl içinde birden fazla inşaat ve onarım işinin birlikte yapılması hâlinde, her yıla ait müşterek genel giderler bu işlere ait harcamaların birbirine olan nispeti dahilinde dağıtılır.",
    "wrongExps": [
      null,
      "Sözleşme bedeli değil, fiilen yıl içinde yapılan harcama tutarları dağıtım anahtarıdır.",
      "Hakediş tutarları yıllara yaygın işler arasındaki ortak genel gider dağıtımında esas alınmaz.",
      "İşçi sayısı GVK m.43'te öngörülen bir ortak genel gider dağıtım ölçütü değildir.",
      "Gün sayısı ortak genel giderler için değil, ortak kullanılan makine/tesisat amortismanları için geçerlidir."
    ],
    "tip": "GVK m.43 Kuralı: Ortak Genel Gider = Yıl İçi HARCAMA Oranı; Ortak Amortisman = Kullanılan GÜN Sayısı!",
    "lawRef": "193 sayılı GVK m.43/1",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "193 sayılı GVK m.43"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch5_gvk43_harcama",
    "groupId": "k15_ch5_gvk43_harcama",
    "pastPattern": true,
    "origin": "1015_b2"
  },
  {
    "id": "a2_51",
    "course_id": "1015",
    "ch": 5,
    "subtopic": "Ortak Genel Giderlerin Dağıtılması",
    "diff": "orta",
    "type": "mevzuat",
    "q": "193 sayılı GVK m.43/2 uyarınca yıllara yaygın inşaat ve onarım işlerinin, yıllara yaygın olmayan diğer işlerle (örneğin inşaat malzemesi ticareti veya aynı yıl biten taahhüt) birlikte yapılması hâlinde ortak genel giderlerin dağıtım anahtarı aşağıdakilerden hangisidir?",
    "opts": [
      "Tüm işlerin yıl içinde yapılan harcama tutarlarının birbirine oranı",
      "Tüm işlerin yıl içinde elde ettikleri hasılat ve hakediş tutarlarının birbirine oranı",
      "Yıllara yaygın işlerin hakediş tutarları ile diğer işlerin maliyet tutarlarının birbirine oranı",
      "Yıllara yaygın işlerin harcamaları ile diğer işlerin hasılatları oranında",
      "Ortak genel giderlerin tamamı diğer işlere yüklenir, yıllara yaygın işlere pay verilmez"
    ],
    "ans": 3,
    "exp": "GVK m.43/2 uyarınca yıl içinde tek veya birden fazla inşaat ve onarım işinin bu madde şümulüne girmeyen işlerle birlikte yapılması hâlinde, her yıla ait müşterek genel giderler, bu işlere ait harcamalar ile diğer işlere ait satış ve hasılat tutarlarının birbirine olan nispeti dahilinde dağıtılır.",
    "wrongExps": [
      "Diğer işlerde (ticaret, hizmet vb.) harcama/maliyet değil, satış ve hasılat tutarı esas alınır.",
      "Yıllara yaygın inşaat işlerinde hakediş tutarı değil, yıl içi harcama tutarı dikkate alınır.",
      "Tam tersi verilmiştir: yıllara yaygın işlerde harcama, diğer işlerde hasılat alınmalıdır.",
      null,
      "GVK m.43 ortak genel giderlerin her iki faaliyet grubuna kanuni orana göre dağıtılmasını emreder."
    ],
    "tip": "Karışık faaliyette GVK m.43 formülü: Yıllara Yaygın İş → HARCAMA | Diğer İşler → HASILAT!",
    "lawRef": "193 sayılı GVK m.43/2",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "193 sayılı GVK m.43"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch5_gvk43_diger_is",
    "groupId": "k15_ch5_gvk43_diger_is",
    "pastPattern": true,
    "origin": "1015_b2"
  },
  {
    "id": "a2_52",
    "course_id": "1015",
    "ch": 5,
    "subtopic": "Ortak Genel Giderlerin Dağıtılması",
    "diff": "orta",
    "type": "hesaplama",
    "q": "Yalnızca iki yıllara yaygın inşaat taahhüt işi yürüten bir şirketin 2026 yılı harcamaları A İşi için 12.000.000 TL, B İşi için 18.000.000 TL'dir. 2026 yılı toplam ortak genel yönetim gideri 3.000.000 TL olduğuna göre, A ve B işlerine dağıtılacak ortak genel gider tutarları sırasıyla kaç TL'dir?",
    "opts": [
      "1.500.000 TL — 1.500.000 TL",
      "1.200.000 TL — 1.800.000 TL",
      "1.800.000 TL — 1.200.000 TL",
      "1.000.000 TL — 2.000.000 TL",
      "900.000 TL — 2.100.000 TL"
    ],
    "ans": 1,
    "exp": "Toplam yıl içi harcama = 12.000.000 + 18.000.000 = 30.000.000 TL. A İşinin dağıtım oranı = 12 / 30 = %40 → 3.000.000 × %40 = 1.200.000 TL. B İşinin dağıtım oranı = 18 / 30 = %60 → 3.000.000 × %60 = 1.800.000 TL'dir.",
    "wrongExps": [
      "Ortak genel giderler iş sayısına göre eşit bölünmez; harcama tutarları oranında dağıtılır.",
      null,
      "A ve B işlerinin payları ters verilmiştir; daha fazla harcama yapan B İşi %60 pay alır.",
      "Harcama oranları 1/3 ve 2/3 olarak yanlış hesaplanmıştır; 12/30 = %40 ve 18/30 = %60'tır.",
      "%30 ve %70 oranları harcama verileriyle uyuşmamaktadır."
    ],
    "tip": "Oran = İşin Yıl İçi Harcaması / Toplam Yıl İçi Harcama. 12M / 30M = %40, 18M / 30M = %60.",
    "lawRef": "193 sayılı GVK m.43/1",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "193 sayılı GVK m.43"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch5_ortak_gider_hesap1",
    "groupId": "k15_ch5_ortak_gider_hesap1",
    "pastPattern": true,
    "origin": "1015_b2"
  },
  {
    "id": "a2_53",
    "course_id": "1015",
    "ch": 5,
    "subtopic": "Ortak Genel Giderlerin Dağıtılması",
    "diff": "zor",
    "type": "hesaplama",
    "q": "Bir şirketin 2026 yılında X ve Y yıllara yaygın inşaat taahhüt işleri ile Z inşaat malzemesi ticaret faaliyeti vardır:\n• X İşi: 2025'ten devreden maliyet 10.000.000 TL, 2026 yılı harcaması 15.000.000 TL\n• Y İşi: 2026 yılı harcaması 25.000.000 TL\n• Z Ticaret: 2026 yılı satış hasılatı 10.000.000 TL, satılan mal maliyeti 8.000.000 TL\n2026 yılı ortak genel gideri 5.000.000 TL olduğuna göre, GVK m.43 uyarınca X İşine düşecek ortak genel gider payı kaç TL'dir?",
    "opts": [
      "1.500.000 TL",
      "2.083.333 TL",
      "1.562.500 TL",
      "2.500.000 TL",
      "1.250.000 TL"
    ],
    "ans": 0,
    "exp": "GVK m.43'te iki kritik kural vardır: (1) Önceki yıldan devreden 10.000.000 TL maliyet DİKKATE ALINMAZ, yalnızca 2026 yılı harcamaları alınır; (2) Z ticaret işinde maliyet değil HASILAT (10.000.000 TL) alınır. Dağıtım tabanı = 15.000.000 (X) + 25.000.000 (Y) + 10.000.000 (Z hasılat) = 50.000.000 TL. X İşinin payı = (15 / 50) × 5.000.000 = 1.500.000 TL'dir.",
    "wrongExps": [
      null,
      "2025'ten devreden 10.000.000 TL maliyet X İşinin 2026 harcamasına hatalı olarak eklenmiştir (25/60 × 5M).",
      "Z ticaret işi için hasılat (10M) yerine maliyet (8M) alınarak 15/48 × 5M = 1.562.500 TL bulunmuştur.",
      "Y İşinin payı (25/50 × 5M = 2.500.000 TL) hesaplanmıştır; soru X İşini sormaktadır.",
      "X İşinin 2025'ten devreden maliyeti paydaya eklenip paya eklenmeyerek 15/60 × 5M = 1.250.000 TL bulunmuştur."
    ],
    "tip": "GVK m.43 çifte tuzağı: (1) Geçmiş yıldan devreden 170 bakiyesini AT, (2) Diğer işte maliyeti değil HASILATI al!",
    "lawRef": "193 sayılı GVK m.43/1–2",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "193 sayılı GVK m.43"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch5_ortak_gider_devir_tuzak",
    "groupId": "k15_ch5_ortak_gider_devir_tuzak",
    "pastPattern": true,
    "origin": "1015_b2"
  },
  {
    "id": "a2_54",
    "course_id": "1015",
    "ch": 5,
    "subtopic": "Ortak Genel Giderlerin Dağıtılması",
    "diff": "zor",
    "type": "hesaplama",
    "q": "Bir müteahhitlik şirketinin 2026 yılında yürüttüğü üç yıllara yaygın inşaat işinin verileri şöyledir:\n• A İşi: 2026 Harcaması 8.000.000 TL | 2026 Hakedişi 10.000.000 TL\n• B İşi: 2026 Harcaması 12.000.000 TL | 2026 Hakedişi 15.000.000 TL\n• C İşi: 2026 Harcaması 20.000.000 TL | 2026 Hakedişi 18.000.000 TL\n2026 yılı ortak genel gideri 4.000.000 TL olduğuna göre, C İşine aktarılacak ortak genel gider payı kaç TL'dir?",
    "opts": [
      "1.674.419 TL",
      "1.800.000 TL",
      "2.000.000 TL",
      "1.200.000 TL",
      "1.333.333 TL"
    ],
    "ans": 2,
    "exp": "Yıllara yaygın inşaat işleri arasında ortak genel giderler hakedişlere göre değil, yıl içi HARCAMA tutarlarına göre dağıtılır. Toplam yıl içi harcama = 8.000.000 + 12.000.000 + 20.000.000 = 40.000.000 TL. C İşinin payı = (20 / 40) × 4.000.000 = 2.000.000 TL'dir.",
    "wrongExps": [
      "Harcamalar yerine hakediş toplamı (43M) üzerinden 18/43 × 4M = 1.674.419 TL hesaplanmıştır.",
      "C İşinin 18.000.000 TL hakedişinin 40.000.000 TL harcama toplamına bölünmesiyle elde edilen hatalı tutardır.",
      null,
      "1.200.000 TL, B İşine düşen ortak genel gider payıdır (12/40 × 4M).",
      "Üç işe eşit dağıtım yapılarak 4.000.000 / 3 = 1.333.333 TL bulunmuştur."
    ],
    "tip": "Soruda yıllara yaygın işlerin hakedişleri çeldirici olarak verilir; hakedişleri görmezden gel, HARCAMALARI kullan!",
    "lawRef": "193 sayılı GVK m.43/1",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "193 sayılı GVK m.43"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch5_hakedis_celdirici",
    "groupId": "k15_ch5_hakedis_celdirici",
    "pastPattern": true,
    "origin": "1015_b2"
  },
  {
    "id": "a2_55",
    "course_id": "1015",
    "ch": 5,
    "subtopic": "Ortak Genel Giderlerin Dağıtılması",
    "diff": "orta",
    "type": "olumsuz",
    "q": "GVK m.43 kapsamında ortak genel giderlerin dağıtımına ilişkin hesaplamalarda aşağıdaki tutarlardan hangisi dağıtım anahtarına (oranlamaya) DAHİL EDİLMEZ?",
    "opts": [
      "Yıllara yaygın A inşaatı için ilgili takvim yılında yapılan direkt malzeme ve işçilik harcamaları",
      "Yıllara yaygın B inşaatı için ilgili takvim yılında taşeronlara ödenen inşaat bedelleri",
      "İşletmenin aynı yılda başlayıp biten C taahhüt işinden elde ettiği satış hasılatı",
      "İşletmenin ticari mal satış faaliyetinden ilgili takvim yılında elde ettiği satış hasılatı",
      "Yıllara yaygın A inşaatının önceki takvim yıllarından 170 hesabıyla devreden kümülatif maliyeti"
    ],
    "ans": 4,
    "exp": "GVK m.43 uyarınca her yıla ait müşterek genel giderler, yalnızca İLGİLİ TAKVİM YILINDA yapılan harcamalar (ve diğer işlerde ilgili yıl hasılatı) oranında dağıtılır. Önceki yıllardan devreden 170 hesap bakiyesi dağıtım anahtarına dahil edilmez.",
    "wrongExps": [
      "İlgili yılda yapılan direkt malzeme ve işçilik harcamaları dağıtım anahtarının temel unsurudur.",
      "İlgili yılda taşeronlara ödenen iş bedelleri o işin yıl içi harcamasıdır ve anahtara dahildir.",
      "Aynı yıl biten taahhüt işi 'diğer iş' niteliğinde olup yıl içi hasılatı dağıtım anahtarına dahil edilir.",
      "Ticari mal satış hasılatı GVK m.43/2 gereği diğer iş hasılatı olarak dağıtım anahtarına dahil edilir.",
      null
    ],
    "tip": "Her yılın ortak genel gideri yalnızca O YILIN harcamalarına/hasılatına göre dağıtılır; geçmiş yıl devirleri dahil edilmez.",
    "lawRef": "193 sayılı GVK m.43",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "193 sayılı GVK m.43"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch5_anahtar_disi",
    "groupId": "k15_ch5_anahtar_disi",
    "pastPattern": false,
    "origin": "1015_b2"
  },
  {
    "id": "a2_56",
    "course_id": "1015",
    "ch": 5,
    "subtopic": "Ortak Genel Giderlerin Dağıtılması",
    "diff": "zor",
    "type": "hesaplama",
    "q": "Bir şirketin 2026 yılında bir yıllara yaygın taahhüt işi (A İşi: 2026 harcaması 30.000.000 TL) ve bir aynı takvim yılında başlayıp biten taahhüt işi (B İşi: 2026 hasılatı 20.000.000 TL, 2026 harcaması 16.000.000 TL) bulunmaktadır. 2026 yılı ortak genel gideri 2.500.000 TL olduğuna göre, 2026 yılı gelir tablosunda doğrudan dönem gideri (632) olarak giderleştirilecek ortak genel gider tutarı kaç TL'dir?",
    "opts": [
      "869.565 TL",
      "1.000.000 TL",
      "1.250.000 TL",
      "1.500.000 TL",
      "2.500.000 TL"
    ],
    "ans": 1,
    "exp": "B İşi aynı yılda bittiği için GVK m.42 kapsamı dışındaki 'diğer iş' niteliğindedir ve dağıtım anahtarında B İşinin harcaması (16M) değil HASILATI (20M) esas alınır. Dağıtım tabanı = 30.000.000 (A harcama) + 20.000.000 (B hasılat) = 50.000.000 TL. A İşine (170'e) gidecek pay = (30/50) × 2.500.000 = 1.500.000 TL. B İşine (2026 gelir tablosu 632 dönem giderine) gidecek pay = (20/50) × 2.500.000 = 1.000.000 TL'dir.",
    "wrongExps": [
      "B İşi için hasılat (20M) yerine harcama (16M) alınarak 16/46 × 2,5M = 869.565 TL bulunmuştur.",
      null,
      "İki işe eşit (%50–%50) dağıtım yapılarak 1.250.000 TL bulunmuştur.",
      "1.500.000 TL, yıllara yaygın A İşine (170 hesaba) aktarılacak paydır; soru 2026 gelir tablosuna gidecek kısmı sormaktadır.",
      "Ortak genel giderin tamamı dönem gideri yazılamaz; A İşine düşen %60'lık kısım 170 hesaba aktarılmak zorundadır."
    ],
    "tip": "Yıllara yaygın işe düşen pay → 170'e (bilanço); Diğer işe düşen pay → 632'ye (o yılın gelir tablosu)!",
    "lawRef": "193 sayılı GVK m.43/2, MSUGT",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "193 sayılı GVK m.43"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch5_632_vs_170",
    "groupId": "k15_ch5_632_vs_170",
    "pastPattern": true,
    "origin": "1015_b2"
  },
  {
    "id": "a2_57",
    "course_id": "1015",
    "ch": 5,
    "subtopic": "Ortak Genel Giderlerin Dağıtılması",
    "diff": "zor",
    "type": "vaka",
    "q": "Yıllara yaygın inşaat taahhüt işleri yapan bir işletmede yıl boyunca `770 Genel Yönetim Giderleri` hesabında toplanan ortak genel giderlerin, dönem sonunda GVK m.43 uyarınca yıllara yaygın inşaat işine isabet eden payının aktarılması için yapılacak yevmiye kaydı aşağıdakilerden hangisidir?",
    "opts": [
      "632 Genel Yönetim Giderleri (Borç) / 170 Yıllara Yaygın İnşaat Maliyetleri (Alacak)",
      "740 Hizmet Üretim Maliyeti (Borç) / 770 Genel Yönetim Giderleri (Alacak)",
      "350 Yıllara Yaygın İnşaat Hakediş Bedelleri (Borç) / 771 Genel Yönetim Giderleri Yansıtma (Alacak)",
      "170 Yıllara Yaygın İnşaat Maliyetleri (Borç) / 771 GYG Yansıtma (Alacak)",
      "151 Yarı Mamuller (Borç) / 771 Genel Yönetim Giderleri Yansıtma Hesabı (Alacak)"
    ],
    "ans": 3,
    "exp": "Tekdüzen Hesap Planı'nda (7/A) 770 hesapta biriken ortak genel giderler doğrudan alacaklandırılmaz; 771 Genel Yönetim Giderleri Yansıtma Hesabı alacaklandırılarak yıllara yaygın işe düşen pay 170–177 Yıllara Yaygın İnşaat ve Onarım Maliyetleri hesabına borç kaydedilir.",
    "wrongExps": [
      "Bu kayıt 170'i azaltır; oysa ortak genel gider payı 170 hesabına borç kaydedilerek maliyeti artırmalıdır.",
      "7/A seçeneğinde 770 hesabı doğrudan alacaklandırılarak aktarım yapılmaz; yansıtma hesabı (771) kullanılır.",
      "350 hakediş bedelleri hesabı ortak genel gider payıyla borçlandırılmaz.",
      null,
      "151 Yarı Mamuller özel inşaatlarda kullanılır; yıllara yaygın taahhüt işinde 170 hesabı borçlandırılır."
    ],
    "tip": "Ortak giderin yıllara yaygın işe aktarımı: 170 Yıllara Yaygın İnşaat Maliyetleri (B) / 771 GYG Yansıtma (A).",
    "lawRef": "MSUGT (170, 770, 771 Hesaplar)",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "MSUGT Tekdüzen Hesap Planı"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch5_771_to_170",
    "groupId": "k15_ch5_771_to_170",
    "pastPattern": true,
    "origin": "1015_b2"
  },
  {
    "id": "a2_58",
    "course_id": "1015",
    "ch": 5,
    "subtopic": "Ortak Genel Giderlerin Dağıtılması",
    "diff": "orta",
    "type": "karsilastirma",
    "q": "Birden fazla yıllara yaygın taahhüt şantiyesi bulunan bir inşaat şirketinde, yalnızca A köprü şantiyesinde görevli şantiye bekçisinin ücreti ile genel merkezdeki muhasebe müdürünün maaşının muhasebeleştirilmesi arasındaki fark aşağıdakilerden hangisidir?",
    "opts": [
      "Şantiye bekçisi doğrudan A işinin 740/170 maliyetine yazılır; merkez müdürü 770 üzerinden dağıtılır.",
      "Her iki gider de 770 Genel Yönetim Giderleri hesabında toplanarak GVK m.43 uyarınca harcama oranında dağıtılır.",
      "Şantiye bekçisi ücreti GVK m.43'e göre gün sayısına oranlanarak dağıtılır; merkez müdürü maaşı 632'ye yazılır.",
      "Her iki gider de doğrudan 632 Genel Yönetim Giderleri hesabına aktarılarak dönem gideri yapılır.",
      "Merkez muhasebe müdürü maaşı A işinin 740 hesabına, şantiye bekçisi ücreti 760 pazarlama hesabına kaydedilir."
    ],
    "ans": 0,
    "exp": "Doğrudan tek bir işle (A şantiyesi) ilişkilendirilebilen giderler müşterek/ortak genel gider değildir; doğrudan o işin 740 Hizmet Üretim Maliyeti (dönem sonunda 170) hesabına yazılır. Birden fazla işe hizmet eden genel merkez giderleri ise 770'te toplanıp GVK m.43 uyarınca dağıtılır.",
    "wrongExps": [
      null,
      "Yalnızca A şantiyesine ait bekçi ücreti diğer şantiyelere dağıtılmaz; doğrudan A işinin maliyetidir.",
      "Gün sayısına göre dağıtım yalnızca ortak makinelerin amortismanı içindir; ayrıca bekçi ücreti doğrudan A işine aittir.",
      "Yıllara yaygın inşaatlara ait giderler iş bitmeden doğrudan 632'ye yazılamaz.",
      "Merkez müdürü tüm işlere hizmet eder (ortak gider); şantiye bekçisi ise pazarlama gideri değildir."
    ],
    "tip": "Tek şantiyeye özgü gider → Doğrudan o işin 740/170'ine (dağıtım YOK); Merkez ortak gider → 770 → GVK m.43 dağıtımı!",
    "lawRef": "193 sayılı GVK m.43, MSUGT",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "193 sayılı GVK m.43",
      "MSUGT"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch5_direkt_vs_ortak",
    "groupId": "k15_ch5_direkt_vs_ortak",
    "pastPattern": false,
    "origin": "1015_b2"
  },
  {
    "id": "a2_59",
    "course_id": "1015",
    "ch": 5,
    "subtopic": "Ortak Genel Giderlerin Dağıtılması",
    "diff": "zor",
    "type": "hesaplama",
    "q": "Bir inşaat şirketinin 2026 yılında A ve B olmak üzere iki yıllara yaygın taahhüt işi vardır. A İşi 30 Haziran 2026 tarihinde geçici kabul onaylanarak bitmiş olup 2026 yılı harcaması 9.000.000 TL'dir. B İşi 2027 yılına devretmekte olup 2026 yılı harcaması 21.000.000 TL'dir. 2026 yılı toplam ortak genel gideri 3.600.000 TL olduğuna göre, A İşinin 2026 yılı ortak genel giderinden alacağı pay kaç TL'dir?",
    "opts": [
      "0 TL (yıl içinde bittiği için pay almaz)",
      "540.000 TL",
      "1.800.000 TL",
      "2.520.000 TL",
      "1.080.000 TL"
    ],
    "ans": 4,
    "exp": "GVK m.43 uyarınca yıllara yaygın bir iş yıl içinde bitse dahi, o takvim yılında yaptığı harcama tutarı oranında yıl sonu ortak genel gider dağıtımından pay alır (ve bu pay o yıl biten işin maliyetine eklenir). Toplam 2026 harcaması = 9.000.000 + 21.000.000 = 30.000.000 TL. A İşinin payı = (9 / 30) × 3.600.000 = 1.080.000 TL'dir.",
    "wrongExps": [
      "Yıl içinde biten yıllara yaygın iş de ilgili yılın ortak genel gider dağıtımına o yılki harcamasıyla katılır.",
      "A İşinin 6 ay çalıştığı varsayılarak 1.080.000 TL'nin yarısı alınmıştır; GVK m.43'te ortak genel gider dağıtımı gün/ay değil harcama esaslıdır.",
      "İki işe eşit dağıtım yapılarak 3.600.000 / 2 = 1.800.000 TL bulunmuştur.",
      "2.520.000 TL, 2027'ye devreden B İşinin payıdır (21/30 × 3,6M).",
      null
    ],
    "tip": "Yıl içinde biten yıllara yaygın iş de o yılki harcaması oranında ortak genel giderden pay alır; ay/gün kıstı yapılmaz!",
    "lawRef": "193 sayılı GVK m.43/1",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "193 sayılı GVK m.43"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch5_yilici_biten_pay",
    "groupId": "k15_ch5_yilici_biten_pay",
    "pastPattern": true,
    "origin": "1015_b2"
  },
  {
    "id": "a2_60",
    "course_id": "1015",
    "ch": 5,
    "subtopic": "Ortak Genel Giderlerin Dağıtılması",
    "diff": "orta",
    "type": "oncul",
    "q": "GVK m.43 kapsamında müşterek (ortak) genel giderlerin dağıtımına ilişkin aşağıdaki ifadelerden hangileri doğrudur?\nI. Birden fazla yıllara yaygın inşaat işi varsa, ortak genel giderler yıl içinde her bir iş için yapılan harcamalar oranında dağıtılır.\nII. Yıllara yaygın inşaat işleriyle birlikte ticari mal satışı da varsa, dağıtım yıllara yaygın işlerin harcamaları ile ticari satış hasılatı oranında yapılır.\nIII. İşletmenin genel merkezinde ödenen vergi cezaları gibi kanunen kabul edilmeyen giderler (KKEG) ortak genel gider dağıtımına dahil edilerek 170 hesaba aktarılır.",
    "opts": [
      "Yalnız I",
      "Yalnız II",
      "I ve II",
      "II ve III",
      "I, II ve III"
    ],
    "ans": 2,
    "exp": "I ve II. öncüller GVK m.43/1 ve m.43/2 hükümlerini birebir yansıtır ve doğrudur. III. öncül yanlıştır: vergi cezası gibi kanunen kabul edilmeyen giderler (KKEG) ortak genel gider dağıtımına konu edilmez ve gelecek yıllara 170 hesapla devredilmez; ilgili yılın mali kârına eklenir.",
    "wrongExps": [
      "II. öncül de GVK m.43/2 uyarınca tamamen doğrudur.",
      "I. öncül de GVK m.43/1 uyarınca tamamen doğrudur.",
      null,
      "III. öncül yanlıştır; KKEG'ler ortak genel gider dağıtım matrahından çıkarılır.",
      "III. öncül yanlış olduğundan tüm öncüller birlikte doğru kabul edilemez."
    ],
    "tip": "KKEG (vergi cezası, gecikme zammı vb.) ortak genel gider dağıtımına SOKULMAZ; dağıtımdan önce düşülür!",
    "lawRef": "193 sayılı GVK m.43, KVK m.11",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "193 sayılı GVK m.43",
      "5520 sayılı KVK m.11"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch5_kkeg_dagitim",
    "groupId": "k15_ch5_kkeg_dagitim",
    "pastPattern": false,
    "origin": "1015_b2"
  },
  {
    "id": "a2_61",
    "course_id": "1015",
    "ch": 5,
    "subtopic": "Ortak Genel Giderlerin Dağıtılması",
    "diff": "zor",
    "type": "hesaplama",
    "q": "Bir şirketin 2026 yılında K yıllara yaygın inşaat işi (2026 harcaması 16.000.000 TL), L yıllara yaygın inşaat işi (2026 harcaması 24.000.000 TL) ve M gayrimenkul kiralama faaliyeti (2026 kira hasılatı 10.000.000 TL) vardır. 2026 yılında 770 hesapta biriken 4.500.000 TL genel yönetim giderinin 500.000 TL'si vergi cezası (KKEG) niteliğindedir. Dağıtılabilir ortak genel gider üzerinden L İşine düşecek pay kaç TL'dir?",
    "opts": [
      "2.160.000 TL",
      "1.280.000 TL",
      "1.440.000 TL",
      "2.400.000 TL",
      "1.920.000 TL"
    ],
    "ans": 4,
    "exp": "Önce KKEG niteliğindeki 500.000 TL vergi cezası dağıtılabilir ortak genel giderden düşülür: 4.500.000 − 500.000 = 4.000.000 TL. Dağıtım tabanı = 16.000.000 (K harcama) + 24.000.000 (L harcama) + 10.000.000 (M kira hasılatı) = 50.000.000 TL. L İşinin payı = (24 / 50) × 4.000.000 = 1.920.000 TL'dir.",
    "wrongExps": [
      "500.000 TL KKEG düşülmeden 4.500.000 TL üzerinden hesaplama yapılmıştır (24/50 × 4,5M = 2.160.000 TL).",
      "1.280.000 TL, K İşine düşen ortak genel gider payıdır (16/50 × 4M).",
      "1.440.000 TL, K İşine KKEG düşülmeden hesaplanan paydır (16/50 × 4,5M).",
      "M kira hasılatı (10M) dağıtım tabanına alınmadan 24/40 × 4M = 2.400.000 TL hesaplanmıştır.",
      null
    ],
    "tip": "Adım 1: Ortak Giderden KKEG'yi düş! Adım 2: Taban = Yıllara Yaygın Harcamalar + Diğer İş Hasılatları. Adım 3: Oranla!",
    "lawRef": "193 sayılı GVK m.43/2, KVK m.11",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "193 sayılı GVK m.43"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch5_kkeg_hesap",
    "groupId": "k15_ch5_kkeg_hesap",
    "pastPattern": true,
    "origin": "1015_b2"
  },
  {
    "id": "a2_62",
    "course_id": "1015",
    "ch": 5,
    "subtopic": "Ortak Genel Giderlerin Dağıtılması",
    "diff": "orta",
    "type": "istisna",
    "q": "Sadece tek bir yıllara yaygın inşaat taahhüt işi yapan ve yıl içinde başka hiçbir ticari veya sınai faaliyeti bulunmayan bir inşaat şirketinin 770 Genel Yönetim Giderleri hesabında biriken giderleri nasıl işleme tabi tutulur?",
    "opts": [
      "Oranlama yapılmaksızın tamamı (%100) o tek yıllara yaygın işin 170 maliyet hesabına aktarılır.",
      "Yarısı 170 hesaba, yarısı ise 632 dönem gideri hesabına aktarılır.",
      "Genel yönetim gideri olduğu için tamamı 632 hesaba aktarılıp dönem zararı yazılır.",
      "İşin tahmini tamamlanma yüzdesine göre bir kısmı 170'e, kalanı 280'e aktarılır.",
      "Başka iş olmadığı için GVK m.43 uygulanamaz ve tamamı KKEG sayılır."
    ],
    "ans": 0,
    "exp": "İşletmenin ilgili yılda yalnızca tek bir yıllara yaygın inşaat işi varsa ve başka hiçbir faaliyeti bulunmuyorsa, merkez genel yönetim giderlerinin tamamı bu tek işle ilgili olduğundan %100'ü 771 yansıtma hesabıyla 170 Yıllara Yaygın İnşaat Maliyetleri hesabına aktarılır (KKEG hariç).",
    "wrongExps": [
      null,
      "%50–%50 gibi keyfi bir bölme kuralı mevzuatta yoktur.",
      "Başka bir faaliyeti olmayan işletmenin genel yönetim giderleri devam eden tek yıllara yaygın inşaat işinin maliyetine yüklenir.",
      "Tamamlanma yüzdesiyle 280 hesaba aktarma uygulaması GVK m.42–43 sisteminde yer almaz.",
      "Tek iş olması giderin KKEG sayılmasına yol açmaz; tamamı o işin maliyetine aktarılır."
    ],
    "tip": "Tek yıllara yaygın iş + başka faaliyet yok = Genel yönetim giderlerinin %100'ü (KKEG hariç) 170'e gider!",
    "lawRef": "193 sayılı GVK m.42–43",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "193 sayılı GVK m.43"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch5_tek_is_ortak",
    "groupId": "k15_ch5_tek_is_ortak",
    "pastPattern": false,
    "origin": "1015_b2"
  },
  {
    "id": "a2_63",
    "course_id": "1015",
    "ch": 5,
    "subtopic": "Ortak Amortismanların Dağıtılması ve Hakediş Kayıtları",
    "diff": "kolay",
    "type": "mevzuat",
    "q": "193 sayılı GVK m.43/3 uyarınca, birden fazla inşaat ve onarım işinde ortak kullanılan makine, tesisat ve ulaştırma araçlarının amortismanları bu işlere hangi esasa göre dağıtılır?",
    "opts": [
      "Her bir iş için yıl içinde yapılan harcama tutarları oranında",
      "Her bir işin sözleşme bedelleri oranında",
      "Makine, tesisat ve araçların her bir işte kullanıldıkları gün sayısına göre",
      "Her bir işten tahsil edilen hakediş tutarları oranında",
      "Her bir şantiyedeki mühendis ve işçi sayısına göre"
    ],
    "ans": 2,
    "exp": "GVK m.43/3 uyarınca tek veya birden fazla inşaat ve onarım işinde ortak kullanılan makine, tesisat ve ulaştırma vasıtalarının amortismanları, bunların her bir işte kullanıldıkları gün sayısına göre dağıtılır.",
    "wrongExps": [
      "Harcama tutarları oranı ortak genel giderler içindir; ortak iş makinesi amortismanları gün esasına göre dağıtılır.",
      "Sözleşme bedeli ortak amortisman dağıtımında kullanılan bir ölçü değildir.",
      null,
      "Hakediş tutarları ortak amortisman dağıtımında dikkate alınmaz.",
      "Personel sayısı GVK m.43'te öngörülen bir dağıtım anahtarı değildir."
    ],
    "tip": "SPL 1015'in en sevilen karşılaştırması: Ortak Genel Gider = HARCAMA | Ortak Makine Amortismanı = KULLANILAN GÜN!",
    "lawRef": "193 sayılı GVK m.43/3",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "193 sayılı GVK m.43"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch5_amort_gun",
    "groupId": "k15_ch5_amort_gun",
    "pastPattern": true,
    "origin": "1015_b2"
  },
  {
    "id": "a2_64",
    "course_id": "1015",
    "ch": 5,
    "subtopic": "Ortak Amortismanların Dağıtılması ve Hakediş Kayıtları",
    "diff": "orta",
    "type": "hesaplama",
    "q": "Yıllık amortisman tutarı 720.000 TL olan bir ekskavatör, 2026 yılında (1 yıl = 360 gün esasıyla) A yıllara yaygın inşaatında 120 gün, B yıllara yaygın inşaatında 240 gün kullanılmıştır. GVK m.43 uyarınca A ve B inşaatlarının maliyetlerine aktarılacak amortisman tutarları sırasıyla kaç TL'dir?",
    "opts": [
      "360.000 TL — 360.000 TL",
      "240.000 TL — 480.000 TL",
      "480.000 TL — 240.000 TL",
      "180.000 TL — 540.000 TL",
      "300.000 TL — 420.000 TL"
    ],
    "ans": 1,
    "exp": "Günlük amortisman = 720.000 / 360 = 2.000 TL/gün. A inşaatına düşen pay = 120 gün × 2.000 = 240.000 TL. B inşaatına düşen pay = 240 gün × 2.000 = 480.000 TL'dir.",
    "wrongExps": [
      "İki işe eşit bölünmüştür; oysa B işinde A işinin iki katı gün kullanılmıştır.",
      null,
      "A ve B işlerinin tutarları ters yazılmıştır; 120 gün çalışan A işi 240.000 TL almalıdır.",
      "1/4 ve 3/4 oranları kullanılmıştır; oysa 120/360 = 1/3 ve 240/360 = 2/3'tür.",
      "Gün sayılarıyla uyuşmayan hatalı bir dağıtım yapılmıştır."
    ],
    "tip": "Günlük Amortisman = Yıllık Amortisman / 360 (veya 365); sonra her işin gün sayısıyla çarp!",
    "lawRef": "193 sayılı GVK m.43/3",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "193 sayılı GVK m.43"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch5_amort_hesap1",
    "groupId": "k15_ch5_amort_hesap1",
    "pastPattern": true,
    "origin": "1015_b2"
  },
  {
    "id": "a2_65",
    "course_id": "1015",
    "ch": 5,
    "subtopic": "Ortak Amortismanların Dağıtılması ve Hakediş Kayıtları",
    "diff": "zor",
    "type": "hesaplama",
    "q": "Yıllık amortismanı 360.000 TL olan bir kule vinç 2026 yılında (360 gün üzerinden) A yıllara yaygın inşaatında 150 gün, B yıllara yaygın inşaatında 120 gün çalışmış; kalan 90 gün ise depoda boş (atıl) beklemiştir. 2026 yılında A İşinin harcaması 20.000.000 TL, B İşinin harcaması 30.000.000 TL'dir. GVK m.43 uyarınca A İşine düşecek TOPLAM amortisman payı (doğrudan gün payı + boş günlerin ortak genel gider payı) kaç TL'dir?",
    "opts": [
      "150.000 TL",
      "200.000 TL",
      "174.000 TL",
      "186.000 TL",
      "195.000 TL"
    ],
    "ans": 3,
    "exp": "Günlük amortisman = 360.000 / 360 = 1.000 TL/gün.\n• A'nın doğrudan gün payı = 150 × 1.000 = 150.000 TL.\n• B'nin doğrudan gün payı = 120 × 1.000 = 120.000 TL.\n• Boş kalan 90 günün amortismanı = 90 × 1.000 = 90.000 TL olup GVK m.43 uyarınca ORTAK GENEL GİDER sayılır ve harcama oranında dağıtılır!\n• A'nın boş günlerden alacağı pay = (20 / 50) × 90.000 = 36.000 TL.\n• A İşine düşen toplam amortisman = 150.000 + 36.000 = 186.000 TL'dir.",
    "wrongExps": [
      "150.000 TL yalnızca doğrudan çalışılan 150 günün payıdır; boş kalan 90 günün ortak genel gider payı (36.000 TL) eklenmemiştir.",
      "Boş kalan 90 gün yok sayılıp 360.000 TL doğrudan 150/270 oranıyla A'ya dağıtılmıştır (200.000 TL); oysa boş günler harcama oranında dağıtılır.",
      "B İşine düşen toplam amortisman (120.000 + 54.000 = 174.000 TL) hesaplanmıştır; soru A İşini sormaktadır.",
      null,
      "Boş kalan 90 günün 90.000 TL'si iki işe eşit (45.000 TL) bölünerek 150.000 + 45.000 = 195.000 TL bulunmuştur."
    ],
    "tip": "Boş/atıl günlerin amortismanı = ORTAK GENEL GİDER → Harcama oranında dağıt! Doğrudan çalışılan gün + Boş gün payı = Toplam!",
    "lawRef": "193 sayılı GVK m.43/3",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "193 sayılı GVK m.43"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch5_bos_gun_hesap",
    "groupId": "k15_ch5_bos_gun_hesap",
    "pastPattern": true,
    "origin": "1015_b2"
  },
  {
    "id": "a2_66",
    "course_id": "1015",
    "ch": 5,
    "subtopic": "Ortak Amortismanların Dağıtılması ve Hakediş Kayıtları",
    "diff": "zor",
    "type": "mevzuat",
    "q": "GVK m.43 uygulaması uyarınca, yıllara yaygın inşaat işlerinde ortak kullanılan bir iş makinesinin yılın belirli bir döneminde hiçbir şantiyede çalışmayıp boş (atıl) kalması veya bakım-onarım nedeniyle beklemesi durumunda, boş kalınan günlere isabet eden amortisman tutarı nasıl işleme tabi tutulur?",
    "opts": [
      "Müşterek (ortak) genel giderlere dahil edilerek harcama/hasılat oranına göre dağıtılır.",
      "Kanunen kabul edilmeyen gider (KKEG) sayılarak vergi matrahına eklenir.",
      "Hiçbir işe dağıtılmadan amortisman hakkı kaybedilir ve ayrılmaz.",
      "Sadece makinenin o yıl en çok çalıştığı şantiyenin 170 hesabına eklenir.",
      "257 Birikmiş Amortismanlar hesabından düşülerek ertesi yıla ertelenir."
    ],
    "ans": 0,
    "exp": "GVK m.43 uygulamasında ortak kullanılan makine ve araçların herhangi bir işte kullanılmayarak boş kaldıkları (veya tamir-bakımda bekledikleri) günlere isabet eden amortisman tutarları müşterek (ortak) genel gider sayılır ve genel gider dağıtım anahtarına (harcama/hasılat oranı) göre işlere dağıtılır.",
    "wrongExps": [
      null,
      "Makinenin boş kalması amortismanın KKEG sayılmasına neden olmaz; amortisman gideri geçerlidir ve ortak genel giderlere eklenir.",
      "Boş kalınan günler için amortisman hakkı kaybolmaz; yıllık amortisman tam ayrılır.",
      "Boş günlerin amortismanı tek bir şantiyeye değil, ortak genel gider olarak tüm işlere harcama/hasılat oranında dağıtılır.",
      "Amortisman ertesi yıla ertelenmez (VUK m.320 gereği zamanında ayrılmayan amortisman sonraki yıllarda ayrılamaz)."
    ],
    "tip": "Makinenin boş/bakım günleri = Ortak Genel Gider (harcama/hasılat oranında dağıtılır)!",
    "lawRef": "193 sayılı GVK m.43/3",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "193 sayılı GVK m.43"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch5_bos_gun_kural",
    "groupId": "k15_ch5_bos_gun_kural",
    "pastPattern": true,
    "origin": "1015_b2"
  },
  {
    "id": "a2_67",
    "course_id": "1015",
    "ch": 5,
    "subtopic": "Ortak Amortismanların Dağıtılması ve Hakediş Kayıtları",
    "diff": "zor",
    "type": "hesaplama",
    "q": "Bir inşaat şirketi 1 Temmuz 2026 tarihinde 2.400.000 TL bedelle %20 normal amortisman oranına tabi bir beton pompası (iş makinesi) satın almıştır. Makine satın alındığı tarihten yıl sonuna kadar geçen 180 günlük sürenin tamamında X yıllara yaygın inşaatında 108 gün, Y yıllara yaygın inşaatında 72 gün kullanılmıştır. GVK m.43 uyarınca 2026 yılında X inşaatına aktarılacak amortisman tutarı kaç TL'dir?",
    "opts": [
      "144.000 TL",
      "192.000 TL",
      "288.000 TL",
      "240.000 TL",
      "360.000 TL"
    ],
    "ans": 2,
    "exp": "İş makinesi binek otomobil olmadığı için kıst amortismana tabi değildir; 2026 yılı tam amortismanı = 2.400.000 × %20 = 480.000 TL'dir. Yıl içinde alınan makinenin aktife girmeden önceki 180 günü boş gün sayılmaz; 480.000 TL'nin tamamı iktisap tarihinden sonraki 180 gün üzerinden dağıtılır. X İşinin payı = (108 / 180) × 480.000 = 0,60 × 480.000 = 288.000 TL'dir.",
    "wrongExps": [
      "İş makinesine hatalı olarak kıst amortisman (6 ay = 240.000 TL) uygulanarak 108/180 × 240.000 = 144.000 TL bulunmuştur.",
      "192.000 TL, Y inşaatına düşen amortisman payıdır (72/180 × 480.000 TL).",
      null,
      "İktisap öncesi 180 gün hatalı olarak boş gün sayılıp yalnızca yarısının dağıtılması veya eşit bölme sonucu 240.000 TL bulunmuştur.",
      "480.000 TL'nin %75'i gibi gün oranıyla uyuşmayan hatalı bir oran kullanılmıştır."
    ],
    "tip": "Yıl içinde alınan iş makinesinde: (1) Kıst amortisman YOK (tam yıl ayrılır), (2) İktisap öncesi günler boş gün SAYILMAZ!",
    "lawRef": "193 sayılı GVK m.43/3, VUK m.320",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "193 sayılı GVK m.43",
      "213 sayılı VUK m.320"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch5_yilici_alinan_makine",
    "groupId": "k15_ch5_yilici_alinan_makine",
    "pastPattern": true,
    "origin": "1015_b2"
  },
  {
    "id": "a2_68",
    "course_id": "1015",
    "ch": 5,
    "subtopic": "Ortak Amortismanların Dağıtılması ve Hakediş Kayıtları",
    "diff": "orta",
    "type": "karsilastirma",
    "q": "GVK m.43 uygulaması kapsamında, genel merkez ofisinde kullanılan mobilya, bilgisayar ve fotokopi makinesi gibi büro demirbaşlarının amortismanları ile şantiyelerde ortak kullanılan dozer ve vinç gibi iş makinelerinin amortismanlarının dağıtım esasları arasındaki fark nedir?",
    "opts": [
      "Büro demirbaşları gün esasına göre, iş makineleri ise harcama esasına göre dağıtılır.",
      "Her ikisi de şantiyelerde kullanıldıkları gün sayısına göre dağıtılır.",
      "Büro demirbaşları KKEG sayılırken, iş makineleri gün esasına göre dağıtılır.",
      "Her ikisi de yalnızca işin bittiği yılda tek seferde 622 Satılan Hizmet Maliyeti'ne yazılır.",
      "Büro demirbaşları ortak genel gider (harcama/hasılat); iş makineleri gün sayısına göre dağıtılır."
    ],
    "ans": 4,
    "exp": "GVK m.43/3'teki gün esası şantiyelerde ortak kullanılan makine, tesisat ve ulaştırma araçları içindir. Merkez büroda kullanılan mobilya, bilgisayar gibi demirbaşların amortismanları ise doğrudan ortak genel giderlere (770) dahil edilerek harcama/hasılat oranında dağıtılır.",
    "wrongExps": [
      "Dağıtım esasları tam ters verilmiştir; büro demirbaşları harcama/hasılat (ortak genel gider), iş makineleri gün esaslıdır.",
      "Büro demirbaşlarının hangi şantiye için kaç gün kullanıldığı ölçülemez; bunlar ortak genel gider olarak dağıtılır.",
      "Büro demirbaşlarının amortismanı KKEG değil, yasal olarak indirilebilir genel yönetim gideridir.",
      "Amortismanlar her yıl düzenli olarak ayrılıp ilgili işlerin 170 hesaplarına aktarılır; iş bitimine ertelenmez.",
      null
    ],
    "tip": "Büro demirbaşı amortismanı (bilgisayar, masa) → Ortak Genel Gider (Harcama oranı); İş makinesi/kamyon → Gün sayısı!",
    "lawRef": "193 sayılı GVK m.43/1–3",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "193 sayılı GVK m.43"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch5_buro_vs_makine",
    "groupId": "k15_ch5_buro_vs_makine",
    "pastPattern": true,
    "origin": "1015_b2"
  },
  {
    "id": "a2_69",
    "course_id": "1015",
    "ch": 5,
    "subtopic": "Ortak Amortismanların Dağıtılması ve Hakediş Kayıtları",
    "diff": "orta",
    "type": "vaka",
    "q": "Yıllara yaygın bir tünel taahhüt işinde yüklenici, henüz ilk hakediş düzenlenmeden önce sözleşme uyarınca idareden 4.000.000 TL iş avansı (peşinat) almış ve idare bu avanstan %5 (200.000 TL) stopaj keserek kalan 3.800.000 TL'yi bankaya yatırmıştır. Yüklenicinin yapacağı yevmiye kaydı aşağıdakilerden hangisidir?",
    "opts": [
      "102 Bankalar 3.800.000 (B), 689 Giderler 200.000 (B) / 600 Yurt İçi Satışlar 4.000.000 (A)",
      "102 Bankalar 4.000.000 (B) / 350 Yıllara Yaygın İnşaat Hakediş Bedelleri 4.000.000 (A)",
      "102 Bankalar 3.800.000 (B), 193 Peşin Ödenen Vergiler 200.000 (B) / 350 Hakediş Bedelleri 4.000.000 (A)",
      "102 Bankalar 3.800.000 (B), 193 Peşin Ödenen Vergiler 200.000 (B) / 340 Alınan Sipariş Avansları 4.000.000 (A)",
      "102 Bankalar 3.800.000 (B), 360 Ödenecek Vergiler 200.000 (B) / 340 Alınan Sipariş Avansları 4.000.000 (A)"
    ],
    "ans": 3,
    "exp": "Hakediş düzenlenmeden alınan iş avansı 340 Alınan Sipariş Avansları hesabına alacak yazılır (hakediş düzenlendiğinde 350'ye mahsup edilir). GVK m.94/3 gereği avans olarak ödenenler dahil %5 stopaj kesilir ve yüklenici bu kesintiyi 193 Peşin Ödenen Vergiler ve Fonlar hesabına borç kaydeder.",
    "wrongExps": [
      "Alınan avans 600 satış hasılatı değildir; kesilen stopaj da 689 gider değil 193 peşin ödenen vergidir.",
      "Stopaj kesintisi (200.000 TL) kayda alınmamış ve henüz hakediş onaylanmadığı hâlde 350 hesabı kullanılmıştır.",
      "Hakediş düzenlenmeden alınan avanslar önce 340 Alınan Sipariş Avansları'nda izlenir, hakedişten mahsup edilince kapatılır.",
      null,
      "Kesilen stopaj yüklenici için 360 ödenecek vergi değil, iş bitiminde mahsup edeceği 193 peşin ödenen vergidir."
    ],
    "tip": "Yıllara yaygın iş avansı: 102 Bankalar (B) + 193 Peşin Ödenen Vergiler (B) / 340 Alınan Sipariş Avansları (A)!",
    "lawRef": "193 sayılı GVK m.94/3, MSUGT (193, 340 Hesaplar)",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "193 sayılı GVK m.94/3",
      "MSUGT Tekdüzen Hesap Planı"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch5_avans_kaydi",
    "groupId": "k15_ch5_avans_kaydi",
    "pastPattern": true,
    "origin": "1015_b2"
  },
  {
    "id": "a2_70",
    "course_id": "1015",
    "ch": 5,
    "subtopic": "Ortak Amortismanların Dağıtılması ve Hakediş Kayıtları",
    "diff": "zor",
    "type": "hesaplama",
    "q": "Yıllara yaygın bir karayolu taahhüt işinde kamu idaresine düzenlenen 1 no.lu hakediş bedeli KDV hariç 10.000.000 TL'dir. KDV oranı %20, yapım işleri KDV tevkifatı 4/10, GVK m.94/3 stopajı %5 ve sözleşme gereği nakit teminat kesintisi KDV hariç hakedişin %10'udur. Tüm kesintiler yapıldıktan sonra müteahhidin banka hesabına yatacak net tutar kaç TL'dir?",
    "opts": [
      "10.500.000 TL",
      "9.700.000 TL",
      "9.900.000 TL",
      "8.500.000 TL",
      "10.700.000 TL"
    ],
    "ans": 1,
    "exp": "KDV hariç hakediş = 10.000.000 TL.\n• Toplam KDV (%20) = 2.000.000 TL; 4/10 tevkifat (800.000 TL) idarece vergi dairesine ödenir, kalan 6/10 KDV (1.200.000 TL) müteahhide ödenir.\n• Tevkifat sonrası brüt tutar = 10.000.000 + 1.200.000 = 11.200.000 TL.\n• %5 Gelir/Kurumlar Vergisi stopajı = −500.000 TL (193 borç).\n• %10 Nakit teminat kesintisi = −1.000.000 TL (126/226 borç).\n• Bankaya yatan net tutar = 11.200.000 − 500.000 − 1.000.000 = 9.700.000 TL'dir.",
    "wrongExps": [
      "4/10 KDV tevkifatı (800.000 TL) düşülmeden tüm KDV müteahhide ödenmiş gibi (12.000.000 − 1.500.000) hesaplanmıştır.",
      null,
      "Eski %3 stopaj (300.000 TL) uygulanarak 11.200.000 − 300.000 − 1.000.000 = 9.900.000 TL bulunmuştur; güncel stopaj %5'tir.",
      "KDV (1.200.000 TL) hiç eklenmeden yalnızca 10.000.000 − 500.000 − 1.000.000 = 8.500.000 TL hesaplanmıştır.",
      "%10 nakit teminat kesintisi (1.000.000 TL) düşülmeden 11.200.000 − 500.000 = 10.700.000 TL bulunmuştur."
    ],
    "tip": "Net Tahsilat = Hakediş + (6/10 KDV) − (%5 Stopaj) − (Teminat Kesintisi)!",
    "lawRef": "GVK m.94/3, KDV GUT (601 Yapım İşleri 4/10), MSUGT",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "193 sayılı GVK m.94/3",
      "KDV Genel Uygulama Tebliği"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch5_hakedis_net_tahsilat",
    "groupId": "k15_ch5_hakedis_net_tahsilat",
    "pastPattern": true,
    "origin": "1015_b2"
  },
  {
    "id": "a2_71",
    "course_id": "1015",
    "ch": 5,
    "subtopic": "Ortak Amortismanların Dağıtılması ve Hakediş Kayıtları",
    "diff": "orta",
    "type": "vaka",
    "q": "Yıllara yaygın inşaat taahhüt işinde 2 no.lu hakediş faturası düzenlendiğinde ve idarece %5 stopaj kesintisi yapıldığında, yüklenicinin yapacağı yevmiye kaydında borçlu ve alacaklı temel hesaplar aşağıdakilerden hangisidir?",
    "opts": [
      "Borç: 102 Bankalar, 770 Genel Yönetim Giderleri | Alacak: 600 Yurt İçi Satışlar, 391 Hesaplanan KDV",
      "Borç: 120 Alıcılar, 360 Ödenecek Vergiler | Alacak: 350 Hakediş Bedelleri, 191 İndirilecek KDV",
      "Borç: 170 Yıllara Yaygın İnşaat Maliyetleri, 193 Peşin Ödenen Vergiler | Alacak: 350 Hakediş Bedelleri, 391 Hesaplanan KDV",
      "Borç: 102 Bankalar, 193 Peşin Ödenen Vergiler | Alacak: 600 Yurt İçi Satışlar, 391 Hesaplanan KDV",
      "Borç: 102 Bankalar, 193 Peşin Ödenen Vergiler | Alacak: 350 Hakediş Bedelleri, 391 Hesaplanan KDV"
    ],
    "ans": 4,
    "exp": "Yıllara yaygın inşaat hakediş kaydında: tahsil edilecek net tutar 102 Bankalar'a (veya 120 Alıcılar'a), kesilen %5 stopaj 193 Peşin Ödenen Vergiler ve Fonlar'a borç; KDV hariç hakediş 350 Yıllara Yaygın İnşaat ve Onarım Hakediş Bedelleri'ne, tahsil edilecek KDV ise 391 Hesaplanan KDV'ye alacak yazılır.",
    "wrongExps": [
      "Stopaj 770 gider değil 193 peşin ödenen vergidir; hakediş de 600 değil 350 hesapta izlenir.",
      "Kesilen stopaj 360 değil 193 borçtur; satış KDV'si de 191 değil 391 alacak olarak kaydedilir.",
      "Hakediş tahsilatında 170 maliyet hesabı borçlandırılmaz; 102 Bankalar veya 120 Alıcılar borçlandırılır.",
      "İş devam ederken 600 Yurt İçi Satışlar hesabı kullanılmaz; 350 Hakediş Bedelleri hesabı alacaklandırılır.",
      null
    ],
    "tip": "Hakediş Kaydı: 102/120 (B) + 193 Stopaj (B) / 350 Hakediş (A) + 391 KDV (A).",
    "lawRef": "MSUGT (102, 120, 193, 350, 391 Hesaplar)",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "MSUGT Tekdüzen Hesap Planı"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch5_hakedis_yevmiye",
    "groupId": "k15_ch5_hakedis_yevmiye",
    "pastPattern": true,
    "origin": "1015_b2"
  },
  {
    "id": "a2_72",
    "course_id": "1015",
    "ch": 5,
    "subtopic": "Ortak Amortismanların Dağıtılması ve Hakediş Kayıtları",
    "diff": "orta",
    "type": "olumsuz",
    "q": "Yıllara yaygın inşaat taahhüt işlerinde hakediş ödemelerinden kesilerek `193 Peşin Ödenen Vergiler ve Fonlar` hesabına kaydedilen %5 stopajlara ilişkin aşağıdaki ifadelerden hangisi YANLIŞTIR?",
    "opts": [
      "Stopaj kesintisi KDV hariç hakediş (veya avans) matrahı üzerinden hesaplanır.",
      "İnşaat devam ettiği sürece her yıl sonunda 371 hesaba devredilip o yılın kurumlar vergisi beyannamesinde mahsup edilir.",
      "İşin birden fazla yıl sürmesi hâlinde 193 hesaptaki tutar, işin bittiği yıla kadar 295 Peşin Ödenen Vergiler ve Fonlar hesabında izlenebilir.",
      "İşin bittiği yılın yıllık gelir veya kurumlar vergisi beyannamesinde hesaplanan vergiden mahsup edilir.",
      "Mahsup sonrası artan stopaj tutarı mevzuat çerçevesinde diğer vergi borçlarına mahsup veya nakden iade talep edilebilir."
    ],
    "ans": 1,
    "exp": "Yıllara yaygın inşaat işlerinden kesilen stopajlar, işin kâr/zararı henüz beyan edilmediği için devam eden yıllarda 371 hesaba devredilip mahsup EDİLEMEZ! Yalnızca işin bittiği yılın yıllık gelir/kurumlar vergisi beyannamesinde mahsup edilir.",
    "wrongExps": [
      "KDV matraha dahil değildir; %5 stopaj KDV hariç hakediş veya avans üzerinden kesilir.",
      null,
      "Tekdüzen Hesap Planı'na göre 1 yıldan uzun vadeli bekleyecek stopajlar 295 Peşin Ödenen Vergiler ve Fonlar hesabına aktarılabilir.",
      "Stopajlar işin bittiği yılın yıllık beyannamesinde hesaplanan vergiden mahsup edilir.",
      "Hesaplanan vergiyi aşan (veya işin zararla bitmesi hâlinde kalan) stopajlar diğer vergi borçlarına mahsup veya iade alınabilir."
    ],
    "tip": "Yıllara yaygın inşaat stopajı (193/295), iş devam ederken mahsup EDİLEMEZ; işin BİTTİĞİ yıl mahsup edilir!",
    "lawRef": "193 sayılı GVK m.42, m.94/3, m.121, MSUGT",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "193 sayılı GVK m.121",
      "MSUGT Tekdüzen Hesap Planı"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch5_193_mahsup",
    "groupId": "k15_ch5_193_mahsup",
    "pastPattern": true,
    "origin": "1015_b2"
  },
  {
    "id": "a2_73",
    "course_id": "1015",
    "ch": 5,
    "subtopic": "Ortak Amortismanların Dağıtılması ve Hakediş Kayıtları",
    "diff": "zor",
    "type": "hesaplama",
    "q": "Yıllık amortismanı 540.000 TL olan bir dozer, 2026 yılında (360 gün üzerinden) A yıllara yaygın inşaatında 180 gün, B yıllara yaygın inşaatında 100 gün ve işletmenin satmak amacıyla yaptığı C özel inşaatında 80 gün çalışmıştır. GVK m.43 uyarınca A, B ve C inşaatlarına aktarılacak amortisman tutarları sırasıyla kaç TL'dir?",
    "opts": [
      "180.000 TL — 180.000 TL — 180.000 TL",
      "270.000 TL — 120.000 TL — 150.000 TL",
      "300.000 TL — 150.000 TL — 90.000 TL",
      "270.000 TL — 150.000 TL — 120.000 TL",
      "240.000 TL — 180.000 TL — 120.000 TL"
    ],
    "ans": 3,
    "exp": "Günlük amortisman = 540.000 / 360 = 1.500 TL/gün.\n• A yıllara yaygın inşaatı (170'e) = 180 × 1.500 = 270.000 TL.\n• B yıllara yaygın inşaatı (170'e) = 100 × 1.500 = 150.000 TL.\n• C özel inşaatı (730 → 151'e) = 80 × 1.500 = 120.000 TL.\nToplam = 270.000 + 150.000 + 120.000 = 540.000 TL'dir.",
    "wrongExps": [
      "Üç işe eşit bölünmüştür; oysa gün sayıları 180, 100 ve 80'dir.",
      "B ve C inşaatlarının payları yer değiştirmiştir; 100 gün çalışan B işi 150.000 TL, 80 gün çalışan C işi 120.000 TL alır.",
      "Günlük amortisman 1.500 TL olmasına rağmen A ve C işleri için hatalı çarpımlar yapılmıştır.",
      null,
      "A ve B işlerinin gün sayıları 160 ve 120 olarak yanlış okunmuştur."
    ],
    "tip": "Makine hem yıllara yaygın hem özel inşaatta kullanıldıysa her işe çalıştığı gün sayısı oranında amortisman verilir!",
    "lawRef": "193 sayılı GVK m.43/3",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "193 sayılı GVK m.43"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch5_amort_uc_is",
    "groupId": "k15_ch5_amort_uc_is",
    "pastPattern": true,
    "origin": "1015_b2"
  },
  {
    "id": "a2_74",
    "course_id": "1015",
    "ch": 5,
    "subtopic": "Ortak Amortismanların Dağıtılması ve Hakediş Kayıtları",
    "diff": "zor",
    "type": "hesaplama",
    "q": "2026 yılında geçici kabulü onaylanarak tamamlanan yıllara yaygın bir taahhüt işinde 350 Hakediş Bedelleri toplamı 40.000.000 TL, 170 Maliyetler toplamı ise 32.000.000 TL'dir. 2026 yılı sonunda yapılan GVK m.43 dağıtımında bu işe ortak genel giderlerden 1.600.000 TL ve ortak makine amortismanından 400.000 TL pay hesaplanmış olup bu iki tutar henüz 170 hesaba aktarılmamıştır. Dağıtım kayıtları yapıldıktan sonra bu işin kesin vergi öncesi kârı kaç TL'dir?",
    "opts": [
      "6.000.000 TL",
      "8.000.000 TL",
      "6.400.000 TL",
      "7.600.000 TL",
      "10.000.000 TL"
    ],
    "ans": 0,
    "exp": "İşin bitim yılı sonunda GVK m.43'e göre hesaplanan ortak genel gider payı (1.600.000 TL) ve ortak amortisman payı (400.000 TL) işin maliyetine (170 → 622) eklenir. Toplam Maliyet = 32.000.000 + 1.600.000 + 400.000 = 34.000.000 TL. Kesin vergi öncesi kâr = 40.000.000 − 34.000.000 = 6.000.000 TL'dir.",
    "wrongExps": [
      null,
      "Ortak genel gider (1.600.000 TL) ve ortak amortisman (400.000 TL) payları maliyete eklenmeden 40M − 32M = 8.000.000 TL bulunmuştur.",
      "Yalnızca 1.600.000 TL ortak genel gider eklenmiş, 400.000 TL ortak amortisman payı unutulmuştur.",
      "Yalnızca 400.000 TL ortak amortisman eklenmiş, 1.600.000 TL ortak genel gider payı unutulmuştur.",
      "Ortak gider ve amortisman payları maliyetten düşülerek kâr hatalı biçimde artırılmıştır."
    ],
    "tip": "Kesin Kâr = 350 Toplam Hakediş − (170 Direkt Maliyet + Ortak Genel Gider Payı + Ortak Amortisman Payı)!",
    "lawRef": "193 sayılı GVK m.42–43, MSUGT",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "193 sayılı GVK m.42 ve m.43"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch5_kesin_kar_ortakli",
    "groupId": "k15_ch5_kesin_kar_ortakli",
    "pastPattern": true,
    "origin": "1015_b2"
  },
  {
    "id": "a2_75",
    "course_id": "1015",
    "ch": 5,
    "subtopic": "Ortak Amortismanların Dağıtılması ve Hakediş Kayıtları",
    "diff": "orta",
    "type": "coklu",
    "q": "Yıllara yaygın inşaat taahhüt işlerinde hakediş ödemelerinden yapılan kesintiler ve avans mahsuplarına ilişkin aşağıdaki ifadelerden hangileri doğrudur?\nI. İdarece hakedişten kesilen nakit teminatlar yüklenici tarafından 126/226 Verilen Depozito ve Teminatlar hesabına borç kaydedilir.\nII. Daha önce 340 Alınan Sipariş Avansları hesabına kaydedilen iş avansı, hakedişten mahsup edildikçe 340 hesabına borç yazılarak kapatılır.\nIII. Hakediş öncesinde ödenen iş avanslarından GVK m.94/3 uyarınca stopaj kesintisi yapılmaz; stopaj yalnızca kesin hakedişte uygulanır.",
    "opts": [
      "Yalnız I",
      "Yalnız II",
      "I ve II",
      "II ve III",
      "I, II ve III"
    ],
    "ans": 2,
    "exp": "Hakedişten kesilen nakit teminatlar iş bitiminde geri alınacağından 126/226 Verilen Depozito ve Teminatlar hesabında izlenir (I doğru). Önceden alınan ve 340'ta izlenen avans, hakedişten mahsup edildikçe 340 borçlandırılarak kapatılır (II doğru). III yanlıştır: GVK m.94/3 açık hükmü gereği 'avans olarak ödenenler dahil' %5 stopaj kesintisi yapılır.",
    "wrongExps": [
      "II. öncül de Tekdüzen Hesap Planı'nda avans mahsubunun doğru işleyişini göstermektedir.",
      "I. öncül de nakit teminat kesintilerinin doğru muhasebe kaydını göstermektedir.",
      null,
      "III. öncül yanlıştır; avans ödemeleri de GVK m.94/3 kapsamında %5 stopaja tabidir.",
      "III. öncül yanlış olduğundan tüm öncüller birlikte doğru değildir."
    ],
    "tip": "Nakit teminat kesintisi = 126/226 (B); Avans mahsubu = 340 (B); Avanstan stopaj = VAR (GVK m.94/3 'avanslar dahil')!",
    "lawRef": "193 sayılı GVK m.94/3, MSUGT (126, 226, 340 Hesaplar)",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "193 sayılı GVK m.94/3",
      "MSUGT Tekdüzen Hesap Planı"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch5_teminat_avans_coklu",
    "groupId": "k15_ch5_teminat_avans_coklu",
    "pastPattern": true,
    "origin": "1015_b2"
  }
];
