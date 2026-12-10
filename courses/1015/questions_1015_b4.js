// SPL 1015 — İnşaat ve Gayrimenkul Muhasebesi (MKT: 30.06.2026)
// Batch 4: Bölüm 8 (3.5) — İnşaat ve Gayrimenkullere İlişkin TMS/TFRS (75 Soru)
// Kapsam: TMS 2 (8), TMS 16 (14), TMS 23 (9), TMS 36 (8), TMS 40 (16), TFRS 15 (10), TFRS 16 (10)

const QUESTIONS_1015_B4 = [
  {
    "id": "a4_1",
    "course_id": "1015",
    "ch": 8,
    "subtopic": "TMS 2, TMS 16 ve TMS 23 (Stok, MDV, Borçlanma)",
    "diff": "kolay",
    "type": "mevzuat",
    "q": "TMS 2 Stoklar standardına göre stoklar finansal durum tablosunda (bilançoda) aşağıdakilerden hangisiyle ölçülür?",
    "opts": [
      "Maliyet ve net gerçekleşebilir değerden düşük olanı ile",
      "Maliyet ve gerçeğe uygun değerden yüksek olanı ile",
      "Yalnızca tarihi maliyet bedeli ve enflasyon farkı ile",
      "Yenileme maliyeti ve kullanım değerinden düşük olanı ile",
      "Satış fiyatı ve tamamlanma maliyetinden yüksek olanı ile"
    ],
    "ans": 0,
    "exp": "TMS 2 m.9 uyarınca stoklar, maliyet ve net gerçekleşebilir değerden (NGD) düşük olanı ile ölçülür. Bu kural ihtiyatlılık gereği stokların satışından elde edilmesi beklenenden yüksek bir tutarla bilançoda raporlanmasını engeller.",
    "wrongExps": [
      null,
      "TMS 2 yüksek olanı veya gerçeğe uygun değeri değil, maliyet ile NGD'den düşük olanı esas alır.",
      "Stokların değeri NGD'nin altına düştüğünde tarihi maliyet korunamaz, NGD'ye indirgenir.",
      "Kullanım değeri ve geri kazanılabilir tutar TMS 36 kapsamındadır, TMS 2 ölçüm esası değildir.",
      "Satış fiyatından tamamlanma ve satış giderleri düşülerek NGD bulunur; yüksek olanı seçilmez."
    ],
    "tip": "TMS 2 altın kuralı: min(Maliyet, NGD). NGD < Maliyet ise değer düşüklüğü karşılığı ayrılır.",
    "lawRef": "TMS 2 m.9",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_kgk",
      "s1015_spl_curr"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch8_tms2_olcum",
    "groupId": "k15_ch8_tms2_olcum",
    "pastPattern": true,
    "origin": "1015_b4"
  },
  {
    "id": "a4_2",
    "course_id": "1015",
    "ch": 8,
    "subtopic": "TMS 2, TMS 16 ve TMS 23 (Stok, MDV, Borçlanma)",
    "diff": "orta",
    "type": "hesaplama",
    "q": "Satılmak üzere inşa edilen bir konut projesinde dönem sonu itibarıyla katlanılan mevcut maliyet 4.200.000 TL'dir. Projenin tahmini satış fiyatı 5.000.000 TL, tahmini tamamlanma maliyeti 750.000 TL ve tahmini satış komisyonu 250.000 TL'dir. TMS 2'ye göre bu stokun dönem sonu defter değeri ve ayrılacak değer düşüklüğü gideri nedir?",
    "opts": [
      "Defter değeri 4.200.000 TL; değer düşüklüğü gideri 0 TL",
      "Defter değeri 4.000.000 TL; değer düşüklüğü gideri 200.000 TL",
      "Defter değeri 4.250.000 TL; değer düşüklüğü gideri 0 TL",
      "Defter değeri 3.950.000 TL; değer düşüklüğü gideri 250.000 TL",
      "Defter değeri 4.000.000 TL; değer düşüklüğü gideri 750.000 TL"
    ],
    "ans": 1,
    "exp": "Net Gerçekleşebilir Değer (NGD) = Tahmini Satış Fiyatı − Tahmini Tamamlanma Maliyeti − Tahmini Satış Giderleri = 5.000.000 − 750.000 − 250.000 = 4.000.000 TL'dir. Maliyet (4.200.000 TL) > NGD (4.000.000 TL) olduğu için stok 4.000.000 TL ile değerlenir ve aradaki 200.000 TL değer düşüklüğü gideri yazılır.",
    "wrongExps": [
      "NGD (4.000.000 TL) maliyetin altında kaldığı için stok 4.200.000 TL ile taşınamaz.",
      null,
      "Tahmini satış komisyonu (250.000 TL) da NGD hesabında satış fiyatından indirilmelidir.",
      "4.200.000 TL'den 250.000 TL komisyon doğrudan düşülmez; maliyet ile NGD karşılaştırılır.",
      "Değer düşüklüğü tamamlanma maliyeti kadar değil, maliyet ile NGD arasındaki 200.000 TL fark kadardır."
    ],
    "tip": "NGD = Satış Fiyatı − Tamamlanma Maliyeti − Satış Giderleri. İki kalemi de düşmeyi unutma!",
    "lawRef": "TMS 2 m.6, m.9, m.28",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_kgk",
      "s1015_spl_curr"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch8_tms2_ngd",
    "groupId": "k15_ch8_tms2_ngd",
    "pastPattern": true,
    "origin": "1015_b4"
  },
  {
    "id": "a4_3",
    "course_id": "1015",
    "ch": 8,
    "subtopic": "TMS 2, TMS 16 ve TMS 23 (Stok, MDV, Borçlanma)",
    "diff": "kolay",
    "type": "olumsuz",
    "q": "TMS 2 Stoklar standardına göre aşağıdakilerden hangisi stok maliyet hesaplama yöntemlerinden biri olarak KULLANILAMAZ?",
    "opts": [
      "Gerçek parti maliyeti yöntemi",
      "İlk giren ilk çıkar (FIFO) yöntemi",
      "Son giren ilk çıkar (LIFO) yöntemi",
      "Ağırlıklı ortalama maliyet yöntemi",
      "Standart maliyet (sonuçlar maliyete yakınsa)"
    ],
    "ans": 2,
    "exp": "TMS 2 m.23–25 uyarınca stok maliyetlemesinde gerçek parti maliyeti, FIFO ve ağırlıklı ortalama maliyet yöntemleri kullanılabilir; sonuçların maliyete yakın olması şartıyla standart maliyet ve perakende yöntemleri de teknik olarak uygulanabilir. LIFO yöntemi ise TMS 2'de kesinlikle yasaktır.",
    "wrongExps": [
      "Birbirleriyle ikame edilemeyen özel projeler ve konutlar için gerçek parti maliyeti zorunludur.",
      "FIFO yöntemi TMS 2 m.25 tarafından açıkça izin verilen temel maliyet formüllerindendir.",
      null,
      "Ağırlıklı ortalama maliyet yöntemi (dönemlik veya hareketli) TMS 2 m.25'te kabul edilir.",
      "TMS 2 m.21 uyarınca sonuçlar gerçek maliyete yakınsa standart maliyet tekniği kullanılabilir."
    ],
    "tip": "LIFO hem TMS 2'de hem güncel VUK'ta kesinlikle YASAKTIR.",
    "lawRef": "TMS 2 m.21–25",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_kgk",
      "s1015_spl_curr"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch8_tms2_lifo",
    "groupId": "k15_ch8_tms2_lifo",
    "pastPattern": true,
    "origin": "1015_b4"
  },
  {
    "id": "a4_4",
    "course_id": "1015",
    "ch": 8,
    "subtopic": "TMS 2, TMS 16 ve TMS 23 (Stok, MDV, Borçlanma)",
    "diff": "orta",
    "type": "vaka",
    "q": "Bir gayrimenkul geliştirme şirketi, olağan iş akışı içinde üçüncü kişilere satmak amacıyla 80 dairelik bir konut projesi inşa etmektedir. Tamamlanan ancak henüz satılmayan daireler aşağıdaki standartlardan hangisi kapsamında muhasebeleştirilir?",
    "opts": [
      "TMS 16 Maddi Duran Varlıklar",
      "TMS 40 Yatırım Amaçlı Gayrimenkuller",
      "TFRS 16 Kiralamalar",
      "TMS 2 Stoklar",
      "TMS 38 Maddi Olmayan Duran Varlıklar"
    ],
    "ans": 3,
    "exp": "TMS 2 m.6 ve TMS 40 m.9(a) uyarınca, olağan iş akışı içinde satılmak amacıyla elde tutulan veya bu amaçla inşa/geliştirme aşamasında bulunan gayrimenkuller (yap-sat konut projeleri) TMS 2 Stoklar kapsamında muhasebeleştirilir.",
    "wrongExps": [
      "TMS 16, işletmenin kendi üretim/idari faaliyetlerinde kullanmak üzere elde tuttuğu varlıklar içindir.",
      "TMS 40, kira geliri veya sermaye değer artışı amacıyla elde tutulan gayrimenkulleri kapsar; olağan satış stoktur.",
      "TFRS 16 kiralama sözleşmelerinden doğan kullanım hakkı varlığı ve kira yükümlülüğünü düzenler.",
      null,
      "TMS 38 fiziksel niteliği olmayan varlıkları düzenler; konutlar fiziksel varlıktır."
    ],
    "tip": "Gayrimenkulün standardını AMACI belirler: Olağan satış = TMS 2; Kendi kullanım = TMS 16; Kira/Değer artışı = TMS 40.",
    "lawRef": "TMS 2 m.6; TMS 40 m.9(a)",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_kgk",
      "s1015_spl_curr"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch8_tms2_konut",
    "groupId": "k15_ch8_tms2_konut",
    "pastPattern": true,
    "origin": "1015_b4"
  },
  {
    "id": "a4_5",
    "course_id": "1015",
    "ch": 8,
    "subtopic": "TMS 2, TMS 16 ve TMS 23 (Stok, MDV, Borçlanma)",
    "diff": "orta",
    "type": "olumsuz",
    "q": "TMS 2 Stoklar standardına göre aşağıdakilerden hangisi stokların maliyetine DAHİL EDİLEMEZ ve gerçekleştiği dönemde doğrudan gider olarak muhasebeleştirilir?",
    "opts": [
      "İnşaat malzemesinin şantiyeye taşınması için ödenen nakliye giderleri",
      "Malzeme alımında ödenen ve vergi idaresinden geri alınamayan vergiler",
      "Normal üretim kapasitesine göre dağıtılan sabit genel üretim giderleri",
      "Üretim süreciyle doğrudan ilişkili değişken genel üretim giderleri",
      "Normalin üzerinde gerçekleşen olağandışı malzeme ve işçilik fireleri"
    ],
    "ans": 4,
    "exp": "TMS 2 m.16 uyarınca normalin üzerinde gerçekleşen fire ve kayıplar (olağandışı malzeme, işçilik veya diğer üretim maliyeti israfları) stok maliyetine dahil edilmez; oluştukları dönemde doğrudan gider olarak Kâr/Zarar'a yansıtılır.",
    "wrongExps": [
      "Satın alma sürecindeki taşıma ve yükleme giderleri TMS 2 m.11 gereği stok maliyetine dahildir.",
      "İndirilemeyen veya vergi idaresinden geri alınamayan vergiler satın alma maliyetinin parçasıdır.",
      "Sabit genel üretim giderleri normal kapasite esasına göre dönüştürme maliyetine dağıtılır.",
      "Değişken genel üretim giderleri fiili kullanım esasına göre stok maliyetine eklenir.",
      null
    ],
    "tip": "TMS 2 m.16 hariçler: Olağandışı fireler, zorunlu olmayan depolama giderleri, genel yönetim ve satış giderleri stok maliyetine GİRMEZ.",
    "lawRef": "TMS 2 m.11–16",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_kgk",
      "s1015_spl_curr"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch8_tms2_maliyet_haric",
    "groupId": "k15_ch8_tms2_maliyet_haric",
    "pastPattern": true,
    "origin": "1015_b4"
  },
  {
    "id": "a4_6",
    "course_id": "1015",
    "ch": 8,
    "subtopic": "TMS 2, TMS 16 ve TMS 23 (Stok, MDV, Borçlanma)",
    "diff": "zor",
    "type": "hesaplama",
    "q": "Bir inşaat şirketinin satılık daire stoğunun maliyeti 3.600.000 TL'dir. Önceki dönem sonunda piyasa daralması nedeniyle NGD 3.100.000 TL'ye gerilemiş ve 500.000 TL değer düşüklüğü gideri yazılmıştır. Cari dönem sonunda piyasa canlanmış ve dairenin NGD'si 3.850.000 TL'ye yükselmiştir. TMS 2'ye göre cari dönemde iptal edilecek değer düşüklüğü tutarı ve dairenin yeni defter değeri nedir?",
    "opts": [
      "İptal tutarı 500.000 TL; yeni defter değeri 3.600.000 TL",
      "İptal tutarı 750.000 TL; yeni defter değeri 3.850.000 TL",
      "İptal tutarı 250.000 TL; yeni defter değeri 3.350.000 TL",
      "İptal tutarı 0 TL; yeni defter değeri 3.100.000 TL",
      "İptal tutarı 500.000 TL; yeni defter değeri 3.850.000 TL"
    ],
    "ans": 0,
    "exp": "TMS 2 m.33 uyarınca değer düşüklüğü iptali, ilk değer düşüklüğü tutarıyla (500.000 TL) sınırlıdır; stokun yeni defter değeri maliyet (3.600.000 TL) ile yeni NGD'den (3.850.000 TL) düşük olanı yani 3.600.000 TL olur. İptal edilen 500.000 TL, iptalin gerçekleştiği dönemde gider olarak kaydedilmiş stok tutarını (satışların maliyetini) azaltır.",
    "wrongExps": [
      null,
      "Stokların defter değeri hiçbir zaman maliyetin üzerine çıkarılamaz; 750.000 TL iptal edilemez.",
      "NGD maliyetin üzerine çıktığı için önceki 500.000 TL'lik değer düşüklüğünün tamamı iptal edilir.",
      "TMS 2 m.33 koşullar ortadan kalktığında stok değer düşüklüğünün iptal edilmesini zorunlu kılar.",
      "500.000 TL iptal edildiğinde defter değeri 3.100.000 + 500.000 = 3.600.000 TL olur, 3.850.000 TL değil."
    ],
    "tip": "Stok değer düşüklüğü iptalinde tavan = İLK MALİYET! İptal tutarı satışların maliyetinden düşülür (OCI değil).",
    "lawRef": "TMS 2 m.33–34",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_kgk",
      "s1015_spl_curr"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch8_tms2_iptal",
    "groupId": "k15_ch8_tms2_iptal",
    "pastPattern": true,
    "origin": "1015_b4"
  },
  {
    "id": "a4_7",
    "course_id": "1015",
    "ch": 8,
    "subtopic": "TMS 2, TMS 16 ve TMS 23 (Stok, MDV, Borçlanma)",
    "diff": "orta",
    "type": "mevzuat",
    "q": "TMS 2 Stoklar standardına göre, bir müteahhidin her biri farklı kat, cephe ve metrekareye sahip olan ve birbirleriyle ikame edilemeyen satılık konut birimlerinin maliyetinin belirlenmesinde hangi yöntem uygulanmalıdır?",
    "opts": [
      "Hareketli ağırlıklı ortalama maliyet yöntemi",
      "Gerçek parti maliyeti (özel belirleme) yöntemi",
      "İlk giren ilk çıkar (FIFO) yöntemi",
      "Perakende satış fiyatı yöntemi",
      "Dönem sonu standart maliyet yöntemi"
    ],
    "ans": 1,
    "exp": "TMS 2 m.23 gereği normal şartlarda birbirleriyle ikame edilemeyen kalemler ile özel projeler için üretilen mal veya hizmetlerin maliyetleri, her bir varlığa özgü bireysel maliyetlerin dikkate alındığı gerçek parti maliyeti (özel belirleme) yöntemiyle belirlenir.",
    "wrongExps": [
      "Ağırlıklı ortalama yöntem yalnızca birbirleriyle ikame edilebilen benzer stok kalemleri için uygundur.",
      null,
      "FIFO yöntemi homojen ve birbirleriyle ikame edilebilen stoklar için kullanılır.",
      "Perakende yöntemi genellikle hızla değişen çok sayıda benzer kalem satan perakende sektöründe kullanılır.",
      "Standart maliyet seri üretimde pratik bir ölçüm tekniğidir; özgün projelerde özel belirleme esastır."
    ],
    "tip": "Birbirleriyle ikame edilemeyen özel projeler / özgün gayrimenkuller = Gerçek Parti Maliyeti (TMS 2 m.23).",
    "lawRef": "TMS 2 m.23",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_kgk",
      "s1015_spl_curr"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch8_tms2_gercek_parti",
    "groupId": "k15_ch8_tms2_gercek_parti",
    "pastPattern": false,
    "origin": "1015_b4"
  },
  {
    "id": "a4_8",
    "course_id": "1015",
    "ch": 8,
    "subtopic": "TMS 2, TMS 16 ve TMS 23 (Stok, MDV, Borçlanma)",
    "diff": "zor",
    "type": "oncul",
    "q": "TMS 2 Stoklar standardı kapsamında stok değer düşüklüğü ve iptaline ilişkin aşağıdaki ifadelerden hangileri doğrudur?\nI. Değer düşüklüğü karşılığı ayrılması nedeniyle oluşan gider, değer düşüklüğünün gerçekleştiği dönemde Kâr/Zarar'a yansıtılır.\nII. Değer düşüklüğü iptali nedeniyle oluşan tutar, Özkaynaklarda (Diğer Kapsamlı Gelir) izlenir.\nIII. Stokların NGD'si maliyetin altına indiğinde değer düşüklüğü kalem bazında veya benzer/ilişkili kalemler grubu bazında değerlendirilir.",
    "opts": [
      "Yalnız I",
      "I ve II",
      "I ve III",
      "II ve III",
      "I, II ve III"
    ],
    "ans": 2,
    "exp": "TMS 2 m.29 ve m.34 uyarınca stok değer düşüklüğü gideri gerçekleştiği dönemde Kâr/Zarar'a yansıtılır (I doğru) ve değerlendirme genellikle kalem bazında, bazı durumlarda benzer/ilişkili kalemler grubu bazında yapılır (III doğru). Değer düşüklüğü iptali ise OCI'ya değil, iptalin gerçekleştiği dönemde gider yazılan stok tutarını azaltarak Kâr/Zarar'a yansıtılır (II yanlış).",
    "wrongExps": [
      "III. öncül de TMS 2 m.29 kapsamında doğrudur.",
      "II. öncül yanlıştır; TMS 2'de değer düşüklüğü iptali OCI'ya değil Kâr/Zarar'a yazılır.",
      null,
      "II. öncül yanlıştır, I. öncül ise doğrudur.",
      "II. öncül hatalı olduğu için üç öncül birden doğru değildir."
    ],
    "tip": "TMS 2'de OCI (Diğer Kapsamlı Gelir) YOKTUR! Hem değer düşüklüğü hem iptali Kâr/Zarar'da izlenir.",
    "lawRef": "TMS 2 m.29, m.34",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_kgk",
      "s1015_spl_curr"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch8_tms2_oncul",
    "groupId": "k15_ch8_tms2_oncul",
    "pastPattern": false,
    "origin": "1015_b4"
  },
  {
    "id": "a4_9",
    "course_id": "1015",
    "ch": 8,
    "subtopic": "TMS 2, TMS 16 ve TMS 23 (Stok, MDV, Borçlanma)",
    "diff": "orta",
    "type": "hesaplama",
    "q": "Bir inşaat firması kendi kullanımında olacak prefabrik üretim tesisi için şu harcamaları yapmıştır: Satın alma bedeli 10.000.000 TL, tapu harcı ve noter giderleri 400.000 TL, saha hazırlama ve montaj giderleri 600.000 TL, kullanım ömrü sonundaki zorunlu sökme ve saha restorasyon yükümlülüğünün bugünkü değeri 500.000 TL, tesis açılış töreni ve tanıtım giderleri 300.000 TL, genel yönetim gideri payı 200.000 TL. TMS 16'ya göre tesisin ilk muhasebeleştirme maliyeti kaç TL'dir?",
    "opts": [
      "11.000.000 TL",
      "11.500.000 TL",
      "11.800.000 TL",
      "12.000.000 TL",
      "10.400.000 TL"
    ],
    "ans": 1,
    "exp": "TMS 16 m.16 uyarınca maliyet bedeline satın alma bedeli (10.000.000), tapu/noter (400.000), saha hazırlama/montaj (600.000) ve zorunlu sökme/restorasyon karşılığının bugünkü değeri (500.000) dahil edilir: 10.000.000 + 400.000 + 600.000 + 500.000 = 11.500.000 TL. TMS 16 m.19 gereği açılış/tanıtım (300.000) ve genel yönetim gideri (200.000) maliyete eklenmez.",
    "wrongExps": [
      "Zorunlu sökme ve saha restorasyon yükümlülüğünün bugünkü değeri (500.000 TL) de maliyete eklenmelidir.",
      null,
      "Açılış töreni ve tanıtım giderleri (300.000 TL) TMS 16 m.19 gereği maliyete dahil edilmez.",
      "Açılış/tanıtım ve genel yönetim giderleri dönem gideridir; MDV maliyetine eklenemez.",
      "Saha hazırlama, montaj ve sökme/restorasyon maliyetleri de doğrudan ilişkilendirilebilir unsurlardır."
    ],
    "tip": "TMS 16 maliyet = Alış + İndirilemeyen Vergi + Saha/Montaj + Sökme/Restorasyon Karşılığı (BD). Açılış, reklam, eğitim ve genel yönetim HARİÇ!",
    "lawRef": "TMS 16 m.16–19",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_kgk",
      "s1015_spl_curr"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch8_tms16_maliyet",
    "groupId": "k15_ch8_tms16_maliyet",
    "pastPattern": true,
    "origin": "1015_b4"
  },
  {
    "id": "a4_10",
    "course_id": "1015",
    "ch": 8,
    "subtopic": "TMS 2, TMS 16 ve TMS 23 (Stok, MDV, Borçlanma)",
    "diff": "kolay",
    "type": "olumsuz",
    "q": "TMS 16 Maddi Duran Varlıklar standardına göre aşağıdakilerden hangisi bir binanın veya tesisin maliyet bedeline dahil edilebilecek unsurlardan biri DEĞİLDİR?",
    "opts": [
      "Binanın inşasında doğrudan çalışan şantiye işçilerinin ücretleri",
      "Arsanın kazılması ve inşaat sahasının hazırlanması maliyetleri",
      "Proje çizimi için mimar ve mühendislere ödenen mesleki ücretler",
      "Tesisin faaliyete geçmesi dolayısıyla yapılan açılış ve reklam giderleri",
      "Varlığın kullanım ömrü sonunda sökülmesi ve alanın restorasyon tahmini"
    ],
    "ans": 3,
    "exp": "TMS 16 m.19(a)–(b) uyarınca yeni bir tesisin açılış maliyetleri ile yeni ürün veya hizmetlerin tanıtım ve reklam giderleri maddi duran varlık maliyetine dahil edilmez; gerçekleştiğinde dönem gideri olarak muhasebeleştirilir.",
    "wrongExps": [
      "Varlığın inşasıyla doğrudan ilişkili çalışanlara sağlanan faydalar TMS 16 m.17(a) gereği maliyete girer.",
      "Yerin hazırlanmasına ilişkin maliyetler TMS 16 m.17(b) uyarınca doğrudan maliyete eklenir.",
      "Mimarlık ve mühendislik gibi mesleki ücretler TMS 16 m.17(f) kapsamında maliyete dahildir.",
      null,
      "Sökme ve restorasyon yükümlülüğünün ilk tahmini TMS 16 m.16(c) gereği maliyete dahil edilir."
    ],
    "tip": "TMS 16 m.19 yasak listesi: Açılış maliyeti, tanıtım/reklam, yeni müşteri/personel eğitimi, genel yönetim gideri!",
    "lawRef": "TMS 16 m.16–19",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_kgk",
      "s1015_spl_curr"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch8_tms16_haric",
    "groupId": "k15_ch8_tms16_haric",
    "pastPattern": true,
    "origin": "1015_b4"
  },
  {
    "id": "a4_11",
    "course_id": "1015",
    "ch": 8,
    "subtopic": "TMS 2, TMS 16 ve TMS 23 (Stok, MDV, Borçlanma)",
    "diff": "orta",
    "type": "hesaplama",
    "q": "Bir işletme kendi genel müdürlüğü olarak kullanmak üzere 12.000.000 TL'ye bir gayrimenkul satın almıştır. Toplam bedelin 4.000.000 TL'si arsa payına, 6.000.000 TL'si ana bina yapısına (faydalı ömür 40 yıl) ve 2.000.000 TL'si asansör/iklimlendirme mekanik sistemine (faydalı ömür 10 yıl) aittir. Kalıntı değerler sıfır ve yöntem doğrusal amortisman olduğuna göre, TMS 16 bileşen yaklaşımı uyarınca yıllık toplam amortisman gideri kaç TL'dir?",
    "opts": [
      "300.000 TL",
      "450.000 TL",
      "250.000 TL",
      "400.000 TL",
      "350.000 TL"
    ],
    "ans": 4,
    "exp": "TMS 16 m.43 ve m.58 uyarınca arsa ve bina ayrılabilir varlıklardır; arsanın sınırsız faydalı ömrü olduğundan amortisman ayrılmaz (0 TL). Önemli maliyetli bileşenler ayrı amorti edilir: Ana bina = 6.000.000 / 40 = 150.000 TL; Mekanik sistem = 2.000.000 / 10 = 200.000 TL. Toplam yıllık amortisman = 150.000 + 200.000 = 350.000 TL'dir.",
    "wrongExps": [
      "Toplam 12.000.000 TL'yi arsayı ayırmadan 40 yıla bölmek (300.000 TL) hem arsa hem bileşen kuralına aykırıdır.",
      "Arsa payına da (4.000.000 / 40 = 100.000 TL) amortisman ayırmak TMS 16 m.58'e aykırıdır.",
      "Sadece binayı 40 yıla bölüp mekanik sistemi ihmal etmek ya da yanlış oranlamak 250.000 TL sonucunu vermez.",
      "Mekanik sistem 200.000 TL, ana bina 150.000 TL olup toplam 400.000 TL değil 350.000 TL'dir.",
      null
    ],
    "tip": "TMS 16 Bileşen Yaklaşımı: Arsa = Amortisman YOK (taş ocağı/çöplük hariç); farklı ömürlü önemli bileşenler ayrı amorti edilir.",
    "lawRef": "TMS 16 m.43–44, m.58",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_kgk",
      "s1015_spl_curr"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch8_tms16_bilesen",
    "groupId": "k15_ch8_tms16_bilesen",
    "pastPattern": true,
    "origin": "1015_b4"
  },
  {
    "id": "a4_12",
    "course_id": "1015",
    "ch": 8,
    "subtopic": "TMS 2, TMS 16 ve TMS 23 (Stok, MDV, Borçlanma)",
    "diff": "kolay",
    "type": "istisna",
    "q": "TMS 16 Maddi Duran Varlıklar standardına göre araziler kural olarak sınırsız faydalı ömre sahip olduklarından amortismana tabi tutulmazlar. Aşağıdakilerden hangisi bu kuralın standartta açıkça belirtilen istisnalarından biridir?",
    "opts": [
      "Taş ocakları ve çöp dolgu (atık depolama) alanları",
      "Üzerinde ticari plazalar inşa edilen şehir içi arsalar",
      "Değeri piyasa koşullarıyla yükselen tarım arazileri",
      "Organize sanayi bölgesinde yer alan boş fabrika arsaları",
      "Yeniden değerleme modeli uygulanan tüm arsalar"
    ],
    "ans": 0,
    "exp": "TMS 16 m.58 uyarınca araziler kural olarak sınırsız faydalı ömre sahiptir ve amortismana tabi tutulmaz; ancak taş ocakları ve çöp/atık dolgu alanları gibi sınırlı faydalı ömre sahip arazi türleri bu kuralın istisnası olup amorti edilir.",
    "wrongExps": [
      null,
      "Üzerinde bina bulunması arsanın amortismana tabi tutulmasını gerektirmez; bina ayrı amorti edilir.",
      "Arsanın değerinin artması veya tarım arazisi olması sınırlı faydalı ömür oluşturmaz.",
      "Boş sanayi arsalarının da kural olarak sınırsız faydalı ömrü vardır, amortisman ayrılmaz.",
      "Yeniden değerleme modeli seçilmesi arsanın amortismana tabi olmadığı gerçeğini değiştirmez."
    ],
    "tip": "Arsa amortismanı istisnası: Taş ocakları ve çöp/atık dolgu alanları (sınırlı ömürlü oldukları için).",
    "lawRef": "TMS 16 m.58",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_kgk",
      "s1015_spl_curr"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch8_tms16_arsa_istisna",
    "groupId": "k15_ch8_tms16_arsa_istisna",
    "pastPattern": true,
    "origin": "1015_b4"
  },
  {
    "id": "a4_13",
    "course_id": "1015",
    "ch": 8,
    "subtopic": "TMS 2, TMS 16 ve TMS 23 (Stok, MDV, Borçlanma)",
    "diff": "orta",
    "type": "karsilastirma",
    "q": "TMS 16 kapsamında ilk muhasebeleştirmeden sonra seçilebilen Maliyet Modeli ile Yeniden Değerleme Modeli arasındaki temel fark aşağıdakilerden hangisidir?",
    "opts": [
      "Yeniden değerleme modelinde varlık GUD değerinden sonraki amortisman ve değer düşüklüğü indirilerek izlenir",
      "Yeniden değerleme modeli yalnızca aynı sınıftaki seçili tek bir bina için uygulanabilir",
      "Maliyet modelinde amortisman ayrılır, yeniden değerleme modelinde amortisman ayrılmaz",
      "Maliyet modelinde değer düşüklüğü zararı yalnızca Özkaynaklara kaydedilir",
      "Yeniden değerleme modelinde her dönem oluşan tüm değer artışları doğrudan Kâr/Zarar'a yazılır"
    ],
    "ans": 0,
    "exp": "TMS 16 m.30–31 uyarınca Maliyet Modelinde varlık maliyetinden birikmiş amortisman ve değer düşüklüğü indirilerek izlenir; Yeniden Değerleme Modelinde ise yeniden değerleme tarihindeki gerçeğe uygun değerinden sonraki birikmiş amortisman ve değer düşüklüğü zararları indirilerek izlenir (her iki modelde de amortisman ayrılır).",
    "wrongExps": [
      null,
      "TMS 16 m.36 gereği bir kalem yeniden değerlenirse ait olduğu MDV sınıfının tamamı yeniden değerlenmelidir.",
      "TMS 16 yeniden değerleme modelinde de amortisman ayrılmaya devam edilir (amortismansız model TMS 40 GUD'dur).",
      "Maliyet modelinde değer düşüklüğü zararı Özkaynaklara değil doğrudan Kâr/Zarar'a yazılır.",
      "Yeniden değerleme artışları kural olarak Kâr/Zarar'a değil Özkaynaklara (Diğer Kapsamlı Gelir) kaydedilir."
    ],
    "tip": "TMS 16 Yeniden Değerleme = GUD − Sonraki Birikmiş Amortisman − Sonraki Değer Düşüklüğü. Amortisman VAR + Sınıfın TAMAMI!",
    "lawRef": "TMS 16 m.30–31, m.36",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_kgk",
      "s1015_spl_curr"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch8_tms16_modeller",
    "groupId": "k15_ch8_tms16_modeller",
    "pastPattern": true,
    "origin": "1015_b4"
  },
  {
    "id": "a4_14",
    "course_id": "1015",
    "ch": 8,
    "subtopic": "TMS 2, TMS 16 ve TMS 23 (Stok, MDV, Borçlanma)",
    "diff": "orta",
    "type": "vaka",
    "q": "TMS 16 Yeniden Değerleme Modelini uygulayan bir işletmenin defter değeri 8.000.000 TL olan idari binası (daha önce herhangi bir değer düşüklüğü kaydedilmemiştir) dönem sonunda 9.800.000 TL olarak değerlenmiştir. Ortaya çıkan 1.800.000 TL'lik artış finansal tablolarda nasıl muhasebeleştirilir?",
    "opts": [
      "Dönem Kâr/Zarar tablosunda diğer faaliyet gelirleri olarak kaydedilir",
      "Bilançoda ertelenmiş gelirler yükümlülüğü olarak pasifleştirilir",
      "Özkaynaklarda Yeniden Değerleme Artışı (OCI) olarak kaydedilir",
      "Binanın birikmiş amortisman hesabından düşülerek sıfırlanır",
      "Yalnızca dipnotlarda açıklanır, defter değerine yansıtılmaz"
    ],
    "ans": 2,
    "exp": "TMS 16 m.39 uyarınca bir varlığın defter değeri yeniden değerleme sonucunda artarsa, daha önce Kâr/Zarar'a yazılmış bir değer azalışını iptal etmediği sürece bu artış Diğer Kapsamlı Gelir'de muhasebeleştirilir ve Özkaynaklarda 'Yeniden Değerleme Artışı' başlığı altında toplanır.",
    "wrongExps": [
      "Önceki bir değer düşüklüğünü iptal etmeyen yeniden değerleme artışı Kâr/Zarar'a yazılamaz.",
      "Yeniden değerleme artışı bir borç/yükümlülük değil, özkaynak unsurudur.",
      null,
      "Artış tutarı amortismandan silinmez; varlığın net defter değeri 9.800.000 TL'ye yükseltilir.",
      "Yeniden değerleme modeli seçildiğinde değer artışı bilançoya ve OCI'ya aktif olarak kaydedilir."
    ],
    "tip": "TMS 16 ilk yeniden değerleme artışı → Özkaynaklar (OCI / Yeniden Değerleme Artışı). Kâr/Zarar'a YAZILMAZ!",
    "lawRef": "TMS 16 m.39",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_kgk",
      "s1015_spl_curr"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch8_tms16_yd_artis",
    "groupId": "k15_ch8_tms16_yd_artis",
    "pastPattern": true,
    "origin": "1015_b4"
  },
  {
    "id": "a4_15",
    "course_id": "1015",
    "ch": 8,
    "subtopic": "TMS 2, TMS 16 ve TMS 23 (Stok, MDV, Borçlanma)",
    "diff": "zor",
    "type": "hesaplama",
    "q": "TMS 16 Yeniden Değerleme Modeli ile izlenen ve başlangıç defter değeri 10.000.000 TL olan bir binanın 1. dönem sonu gerçeğe uygun değeri 8.500.000 TL'ye düşmüş ve 1.500.000 TL değer düşüklüğü zararı Kâr/Zarar'a yazılmıştır (amortisman ihmal). 2. dönem sonunda binanın gerçeğe uygun değeri 11.200.000 TL olarak belirlenmiştir. 2. dönemdeki 2.700.000 TL'lik artış nasıl muhasebeleştirilir?",
    "opts": [
      "Tamamı (2.700.000 TL) Özkaynaklarda Yeniden Değerleme Artışı (OCI) olarak kaydedilir",
      "Tamamı (2.700.000 TL) dönem Kâr/Zarar'ına gelir olarak kaydedilir",
      "1.200.000 TL'si Kâr/Zarar'a gelir, 1.500.000 TL'si Özkaynaklara (OCI) kaydedilir",
      "1.500.000 TL'si Kâr/Zarar'a gelir, 1.200.000 TL'si Özkaynaklara (OCI) kaydedilir",
      "1.500.000 TL'si geçmiş yıl kârlarına, 1.200.000 TL'si Kâr/Zarar'a kaydedilir"
    ],
    "ans": 3,
    "exp": "TMS 16 m.39 uyarınca yeniden değerleme artışı, aynı varlığa ilişkin daha önce Kâr/Zarar'da muhasebeleştirilmiş olan değer azalışını (1.500.000 TL) tersine çevirdiği ölçüde Kâr/Zarar'a gelir yazılır. Kalan 2.700.000 − 1.500.000 = 1.200.000 TL'lik kısım ise Özkaynaklarda Yeniden Değerleme Artışı (OCI) olarak kaydedilir.",
    "wrongExps": [
      "Önceki dönemde Kâr/Zarar'a yazılan 1.500.000 TL'lik zarar varken artışın tamamı OCI'ya yazılamaz.",
      "Önceki zararı aşan 1.200.000 TL'lik kısım Kâr/Zarar'a değil Özkaynaklara (OCI) yazılmalıdır.",
      "Tutarlar ters çevrilmiştir; Kâr/Zarar'a yazılacak tutar önceki zarar olan 1.500.000 TL'dir.",
      null,
      "Önceki zararın iptali geçmiş yıl kârlarına değil cari dönem Kâr/Zarar'ına gelir kaydedilir."
    ],
    "tip": "Önce Kâr/Zarar'daki eski yarayı kapat (1,5M → K/Z Gelir), kalan fazlası Özkaynaklara (1,2M → OCI)!",
    "lawRef": "TMS 16 m.39",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_kgk",
      "s1015_spl_curr"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch8_tms16_yd_tersine",
    "groupId": "k15_ch8_tms16_yd_tersine",
    "pastPattern": true,
    "origin": "1015_b4"
  },
  {
    "id": "a4_16",
    "course_id": "1015",
    "ch": 8,
    "subtopic": "TMS 2, TMS 16 ve TMS 23 (Stok, MDV, Borçlanma)",
    "diff": "zor",
    "type": "hesaplama",
    "q": "TMS 16 Yeniden Değerleme Modeliyle izlenen bir fabrika binasının defter değeri 14.000.000 TL olup Özkaynaklarda bu binaya ait 900.000 TL Yeniden Değerleme Artış Fonu (OCI) bulunmaktadır. Dönem sonunda binanın gerçeğe uygun değeri 12.600.000 TL'ye gerilemiştir. Ortaya çıkan 1.400.000 TL'lik azalış nasıl muhasebeleştirilir?",
    "opts": [
      "Tamamı (1.400.000 TL) dönem Kâr/Zarar'ına gider olarak yazılır",
      "Tamamı (1.400.000 TL) Özkaynaklardan (OCI) düşülür ve fon eksi 500.000 TL olur",
      "500.000 TL'si mevcut OCI fonundan düşülür, 900.000 TL'si Kâr/Zarar'a yazılır",
      "900.000 TL'si geçmiş yıl kârlarından, 500.000 TL'si OCI fonundan düşülür",
      "900.000 TL mevcut OCI fonundan mahsup edilir, 500.000 TL Kâr/Zarar gideri yazılır"
    ],
    "ans": 4,
    "exp": "TMS 16 m.40 uyarınca yeniden değerleme azalışı, öncelikle o varlıkla ilgili Özkaynaklarda bulunan Yeniden Değerleme Artış Fonu (900.000 TL) kadar Diğer Kapsamlı Gelir'den düşülerek mahsup edilir. Fonu aşan 1.400.000 − 900.000 = 500.000 TL ise dönem Kâr/Zarar'ına gider (zarar) yazılır.",
    "wrongExps": [
      "Özkaynaklarda aynı varlığa ait 900.000 TL fon varken azalışın tamamı Kâr/Zarar'a yazılamaz.",
      "Yeniden değerleme artış fonu negatif bakiye veremez; fonu aşan tutar Kâr/Zarar'a gider yazılır.",
      "Tutarlar ters verilmiştir; önce 900.000 TL'lik fonun tamamı tüketilir, kalan 500.000 TL zarar yazılır.",
      "Azalış geçmiş yıl kârlarından düşülmez; önce OCI fonu sıfırlanır, kalan kısım dönem zararı olur.",
      null
    ],
    "tip": "Yeniden değerleme azalışında sıra: Önce mevcut OCI fonunu erit (max fon kadar), taşan kısmı Kâr/Zarar'a yaz!",
    "lawRef": "TMS 16 m.40",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_kgk",
      "s1015_spl_curr"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch8_tms16_yd_azalis",
    "groupId": "k15_ch8_tms16_yd_azalis",
    "pastPattern": true,
    "origin": "1015_b4"
  },
  {
    "id": "a4_17",
    "course_id": "1015",
    "ch": 8,
    "subtopic": "TMS 2, TMS 16 ve TMS 23 (Stok, MDV, Borçlanma)",
    "diff": "orta",
    "type": "sure",
    "q": "TMS 16 Maddi Duran Varlıklar standardına göre bir maddi duran varlığın amortismanına ne zaman başlanır ve varlık atıl kaldığında amortisman uygulaması nasıl etkilenir?",
    "opts": [
      "Kullanıma hazır olduğunda başlar; varlık atıl kaldığında amortisman ayrılması durmaz",
      "Fiilen üretime başlandığında başlar; atıl kaldığı aylarda amortisman durdurulur",
      "Fatura tarihinde başlar; bakım-onarım süresince amortisman geçici olarak durdurulur",
      "Ödemesi tamamlandığında başlar; yalnızca satışa çıkarıldığında durur",
      "Kullanıma hazır olduğunda başlar; varlık atıl kaldığında amortisman durdurulur"
    ],
    "ans": 0,
    "exp": "TMS 16 m.55 uyarınca amortisman, varlık yönetimce amaçlanan koşullarda çalışabilecek konuma ve duruma geldiği (kullanıma hazır olduğu) anda başlar. Varlık tamamen itfa edilmedikçe veya TFRS 5 kapsamında satış amaçlı sınıflandırılmadıkça, atıl kalması veya aktif kullanımdan çekilmesi amortisman ayrılmasını DURDURMAZ (üretim miktarı yöntemi hariç).",
    "wrongExps": [
      null,
      "Fiilen kullanılmaya başlanması beklenmez; kullanıma hazır olması yeterlidir ve atıl kalınca durmaz.",
      "Fatura tarihi değil kullanıma hazır olma esastır; bakım veya atıl kalma amortismanı durdurmaz.",
      "Ödeme takvimi amortisman başlangıcını belirlemez; kullanıma hazır olma anı esastır.",
      "Varlık atıl kaldığında amortisman durdurulmaz; yalnızca TFRS 5 satış amaçlı sınıflamada veya bilanço dışı bırakmada durur."
    ],
    "tip": "TMS 16 m.55: Kullanıma HAZIR olunca başlar; ATIL kalınca DURMAZ! (Sadece TFRS 5 satış amaçlı veya tamamen itfa/elden çıkarma durdurur.)",
    "lawRef": "TMS 16 m.55",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_kgk",
      "s1015_spl_curr"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch8_tms16_amort_basla_dur",
    "groupId": "k15_ch8_tms16_amort_basla_dur",
    "pastPattern": true,
    "origin": "1015_b4"
  },
  {
    "id": "a4_18",
    "course_id": "1015",
    "ch": 8,
    "subtopic": "TMS 2, TMS 16 ve TMS 23 (Stok, MDV, Borçlanma)",
    "diff": "zor",
    "type": "mevzuat",
    "q": "TMS 16'ya göre bir maddi duran varlık elden çıkarıldığında, o varlığa ilişkin Özkaynaklarda birikmiş olan Yeniden Değerleme Artış Fonu nasıl işleme tabi tutulur?",
    "opts": [
      "Dönem Kâr/Zarar tablosuna satış kârı olarak aktarılır",
      "Geçmiş Yıllar Kârlarına aktarılabilir; Kâr/Zarar tablosuna aktarılmaz",
      "Yeni satın alınacak maddi duran varlığın maliyetinden indirilir",
      "Sermaye yedeklerinde süresiz olarak bekletilmek zorundadır",
      "Elden çıkarma giderlerini karşılamak üzere dönem giderinden mahsup edilir"
    ],
    "ans": 1,
    "exp": "TMS 16 m.41 uyarınca bir maddi duran varlık bilanço dışı bırakıldığında (veya kullanıldıkça amortisman farkı kadar), Özkaynaklardaki yeniden değerleme artışı doğrudan Geçmiş Yıllar Kârlarına aktarılabilir; ancak hiçbir koşulda Kâr/Zarar'a (yeniden sınıflandırılmak suretiyle) aktarılamaz.",
    "wrongExps": [
      "TMS 16 m.41, yeniden değerleme artış fonunun Kâr/Zarar'a aktarılmasını açıkça yasaklar.",
      null,
      "Eski varlığın özkaynak fonu yeni bir varlığın maliyet bedelinden indirilemez.",
      "Süresiz bekletme zorunluluğu yoktur; varlık elden çıktığında doğrudan geçmiş yıl kârlarına devredilebilir.",
      "Özkaynak fonu dönem giderlerinden mahsup edilerek Kâr/Zarar'ı etkileyemez."
    ],
    "tip": "TMS 16 OCI fonu Kâr/Zarar'a HİÇBİR ZAMAN geri dönmez! Elden çıkınca doğrudan Geçmiş Yıllar Kârlarına aktarılabilir.",
    "lawRef": "TMS 16 m.41",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_kgk",
      "s1015_spl_curr"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch8_tms16_fon_aktarim",
    "groupId": "k15_ch8_tms16_fon_aktarim",
    "pastPattern": true,
    "origin": "1015_b4"
  },
  {
    "id": "a4_19",
    "course_id": "1015",
    "ch": 8,
    "subtopic": "TMS 2, TMS 16 ve TMS 23 (Stok, MDV, Borçlanma)",
    "diff": "orta",
    "type": "mevzuat",
    "q": "TMS 16 uyarınca bir inşaat makinesinin faydalı ömrünün, kalıntı değerinin veya amortisman yönteminin gözden geçirilmesi sonucu yapılan değişiklikler nasıl muhasebeleştirilir?",
    "opts": [
      "Muhasebe politikası değişikliği olarak geriye dönük uygulanır",
      "Önceki dönem hatası olarak geçmiş yıl kârlarından düzeltilir",
      "Muhasebe tahmininde değişiklik olarak ileriye yönelik uygulanır",
      "Yalnızca maliye bakanlığı izniyle dönem sonunda tek seferde düzeltilir",
      "Özkaynaklarda yeniden değerleme fonu üzerinden düzeltilir"
    ],
    "ans": 2,
    "exp": "TMS 16 m.51 ve m.61 uyarınca kalıntı değer, faydalı ömür ve amortisman yöntemi en azından her hesap dönemi sonunda gözden geçirilir; beklentiler önceki tahminlerden farklıysa bu değişiklikler TMS 8 uyarınca 'muhasebe tahmininde değişiklik' olarak ileriye yönelik (prospektif) muhasebeleştirilir.",
    "wrongExps": [
      "Amortisman yöntemi ve ömür değişikliği politika değişikliği değil, tahmin değişikliğidir; geriye dönük uygulanmaz.",
      "Ekonomik ömür veya yöntem güncellemesi hata düzeltmesi değildir.",
      null,
      "TMS 16 uygulamaları vergi idaresi iznine değil, ekonomik fayda tüketim kalıbına dayanır.",
      "Tahmin değişiklikleri özkaynak fonunu değil, cari ve gelecek dönem amortisman giderlerini etkiler."
    ],
    "tip": "Faydalı ömür / Kalıntı değer / Amortisman yöntemi değişikliği = TMS 8 Muhasebe Tahmini Değişikliği = İLERİYE YÖNELİK!",
    "lawRef": "TMS 16 m.51, m.61; TMS 8",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_kgk",
      "s1015_spl_curr"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch8_tms16_tahmin_degisikligi",
    "groupId": "k15_ch8_tms16_tahmin_degisikligi",
    "pastPattern": true,
    "origin": "1015_b4"
  },
  {
    "id": "a4_20",
    "course_id": "1015",
    "ch": 8,
    "subtopic": "TMS 2, TMS 16 ve TMS 23 (Stok, MDV, Borçlanma)",
    "diff": "zor",
    "type": "vaka",
    "q": "Bir inşaat firması, 20 yıl ömürlü şantiye yönetim binasının 8. yılında eski çatı kaplamasını tamamen sökerek yeni ve yalıtımlı çatı kaplaması yaptırmıştır. TMS 16'ya göre bu yenileme harcaması nasıl muhasebeleştirilmelidir?",
    "opts": [
      "Tamamı olağan bakım-onarım gideri olarak doğrudan Kâr/Zarar'a yazılır",
      "Yeni çatı maliyeti binaya eklenir, eski çatının defter değeri bilançoda bırakılır",
      "Yeni çatı maliyeti ayrı bir maddi olmayan duran varlık olarak aktifleştirilir",
      "Yeni çatı defter değerine eklenir, eski parçanın kalan değeri bilanço dışı bırakılır",
      "Eski çatı ile yeni çatı maliyeti arasındaki fark Özkaynaklara kaydedilir"
    ],
    "ans": 3,
    "exp": "TMS 16 m.13 ve m.70 uyarınca bir maddi duran varlığın düzenli aralıklarla yenilenen önemli bir parçası değiştirildiğinde, yeni parçanın maliyeti (muhasebeleştirme kriterlerini karşılıyorsa) varlığın defter değerine dahil edilir ve yenilenen eski parçanın kalan defter değeri bilanço dışı bırakılır.",
    "wrongExps": [
      "Büyük bileşen yenilemeleri günlük bakım-onarım değildir; aktifleştirme kriterlerini sağlar.",
      "Eski parçanın defter değerini bilançoda bırakmak varlık değerini mükerrer şişirir.",
      "Çatı kaplaması fiziksel bir yapı bileşenidir, maddi olmayan duran varlık değildir.",
      null,
      "Parça değişimi yeniden değerleme işlemi değildir; eski parçanın kalan değeri Kâr/Zarar'a (zarar) yansıtılır."
    ],
    "tip": "TMS 16 Parça Yenileme: Yeni parçayı AKTİFLEŞTİR, eski parçanın kalan defter değerini BİLANÇO DIŞI BIRAK!",
    "lawRef": "TMS 16 m.13, m.70",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_kgk",
      "s1015_spl_curr"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch8_tms16_parca_yenileme",
    "groupId": "k15_ch8_tms16_parca_yenileme",
    "pastPattern": false,
    "origin": "1015_b4"
  },
  {
    "id": "a4_21",
    "course_id": "1015",
    "ch": 8,
    "subtopic": "TMS 2, TMS 16 ve TMS 23 (Stok, MDV, Borçlanma)",
    "diff": "zor",
    "type": "oncul",
    "q": "TMS 16 Maddi Duran Varlıklar standardındaki yeniden değerleme uygulamasına ilişkin aşağıdaki ifadelerden hangileri doğrudur?\nI. Bir fabrika binası yeniden değerleme modeline geçirilirse işletmenin tüm binalar sınıfı yeniden değerlenmelidir.\nII. Gerçeğe uygun değeri sık ve önemli ölçüde değişmeyen varlıklar için 3 veya 5 yılda bir yeniden değerleme yeterli olabilir.\nIII. Yeniden değerleme sonucunda birikmiş amortisman, varlığın brüt defter değerinden indirilerek net tutar yeniden değerlenmiş tutara getirilebilir.",
    "opts": [
      "Yalnız I",
      "I ve II",
      "II ve III",
      "I ve III",
      "I, II ve III"
    ],
    "ans": 4,
    "exp": "TMS 16 m.34, m.35(b) ve m.36 uyarınca yeniden değerleme aynı sınıftaki tüm varlıklara uygulanır (I doğru); önemsiz değişim gösteren varlıklarda 3–5 yılda bir yeniden değerleme yeterlidir (II doğru); yeniden değerlemede birikmiş amortisman oransal düzeltilebileceği gibi brüt defter değerinden elimine edilerek de net tutar yeniden değerlenmiş tutara getirilebilir (III doğru).",
    "wrongExps": [
      "II. ve III. öncüller de TMS 16 m.34–35 uyarınca doğrudur.",
      "III. öncül (eliminasyon yöntemi) TMS 16 m.35(b)'de açıkça düzenlenmiştir.",
      "I. öncül de TMS 16 m.36 (sınıf bütünlüğü kuralı) gereği doğrudur.",
      "II. öncül de TMS 16 m.34 uyarınca doğrudur.",
      null
    ],
    "tip": "TMS 16 Yeniden Değerleme 3 Kuralı: Sınıf bütünlüğü + 3–5 yıl sıklık (az değişenlerde) + Oransal veya Eliminasyon yöntemi.",
    "lawRef": "TMS 16 m.34–36",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_kgk",
      "s1015_spl_curr"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch8_tms16_yd_kurallar",
    "groupId": "k15_ch8_tms16_yd_kurallar",
    "pastPattern": false,
    "origin": "1015_b4"
  },
  {
    "id": "a4_22",
    "course_id": "1015",
    "ch": 8,
    "subtopic": "TMS 2, TMS 16 ve TMS 23 (Stok, MDV, Borçlanma)",
    "diff": "zor",
    "type": "vaka",
    "q": "Bir inşaat firması, kule vincini normal kredi vadesini aşan 3 yıl vadeli ve peşin fiyatı 6.000.000 TL, toplam vadeli ödemesi 7.800.000 TL olan bir sözleşmeyle satın almıştır (TMS 23 aktifleştirme şartı oluşmamıştır). TMS 16'ya göre vincin başlangıç maliyeti ve 1.800.000 TL'lik vade farkı nasıl muhasebeleştirilir?",
    "opts": [
      "Vinç 6.000.000 TL ile aktifleştirilir; 1.800.000 TL vade boyunca faiz gideri yazılır",
      "Vinç 7.800.000 TL ile aktifleştirilir; ayrıca faiz gideri yazılmaz",
      "Vinç 6.000.000 TL ile aktifleştirilir; 1.800.000 TL alış tarihinde tek seferde gider yazılır",
      "Vinç 7.800.000 TL ile aktifleştirilir; 1.800.000 TL Özkaynaklarda ertelenir",
      "Vinç 6.900.000 TL ile aktifleştirilir; 900.000 TL faiz gideri yazılır"
    ],
    "ans": 0,
    "exp": "TMS 16 m.23 uyarınca bir maddi duran varlığın maliyeti, muhasebeleştirme tarihindeki peşin fiyat eşdeğeridir (6.000.000 TL). Ödeme normal kredi vadelerinin ötesine ertelenmişse, peşin fiyat ile toplam ödeme arasındaki 1.800.000 TL'lik fark (TMS 23 kapsamında aktifleştirilmedikçe) kredi süresince faiz gideri olarak muhasebeleştirilir.",
    "wrongExps": [
      null,
      "Normal kredi vadesini aşan vade farkı TMS 23 şartları yoksa MDV maliyetine dahil edilemez.",
      "Vade farkı alış gününde tek seferde değil, etkin faiz yöntemiyle 3 yıllık kredi süresince giderleştirilir.",
      "Vade farkı bir özkaynak unsuru değil, finansman (faiz) maliyetidir.",
      "Peşin fiyat eşdeğeri ile toplam ödeme tutarının ortalaması alınmaz; peşin fiyat esastır."
    ],
    "tip": "TMS 16 m.23: Vadeli alımda maliyet = PEŞİN FİYAT EŞDEĞERİ; aradaki fark vade boyunca FAİZ GİDERİ!",
    "lawRef": "TMS 16 m.23",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_kgk",
      "s1015_spl_curr"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch8_tms16_vadeli_alim",
    "groupId": "k15_ch8_tms16_vadeli_alim",
    "pastPattern": false,
    "origin": "1015_b4"
  },
  {
    "id": "a4_23",
    "course_id": "1015",
    "ch": 8,
    "subtopic": "TMS 2, TMS 16 ve TMS 23 (Stok, MDV, Borçlanma)",
    "diff": "kolay",
    "type": "mevzuat",
    "q": "TMS 23 Borçlanma Maliyetleri standardına göre 'özellikli varlık' aşağıdakilerden hangisini ifade eder?",
    "opts": [
      "Yalnızca döviz cinsinden krediyle finanse edilen maddi duran varlıkları",
      "Kullanıma veya satışa hazır hale gelmesi zorunlu olarak uzun süre gerektiren varlıklar",
      "Gerçeğe uygun değer modeliyle ölçülen tüm yatırım amaçlı gayrimenkulleri",
      "Kısa sürede büyük miktarlarda ve rutin olarak seri üretilen stokları",
      "Alındığı anda kullanıma veya satışa hazır durumda bulunan tüm binaları"
    ],
    "ans": 1,
    "exp": "TMS 23 m.5 uyarınca özellikli varlık, amaçlanan kullanıma veya satışa hazır duruma getirilebilmesi zorunlu olarak uzun bir süreyi gerektiren varlıktır (örneğin uzun süren inşaat projeleri, enerji santralleri, inşa halindeki yatırım amaçlı gayrimenkuller).",
    "wrongExps": [
      "Özellikli varlık tanımı borçlanmanın para birimine değil, hazırlık süresinin zorunlu uzunluğuna bağlıdır.",
      null,
      "GUD ile ölçülen varlıklar TMS 23 m.4 uyarınca aktifleştirme zorunluluğu kapsamı dışında bırakılabilir.",
      "TMS 23 m.4 ve m.7 gereği rutin olarak kısa sürede çok miktarda üretilen stoklar özellikli varlık değildir.",
      "TMS 23 m.7 gereği iktisap edildiğinde kullanıma veya satışa hazır olan varlıklar özellikli varlık sayılmaz."
    ],
    "tip": "Özellikli varlık = Kullanıma veya satışa hazır hale gelmesi ZORUNLU OLARAK UZUN SÜRE gerektiren varlık.",
    "lawRef": "TMS 23 m.4–7",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_kgk",
      "s1015_spl_curr"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch8_tms23_ozellikli",
    "groupId": "k15_ch8_tms23_ozellikli",
    "pastPattern": true,
    "origin": "1015_b4"
  },
  {
    "id": "a4_24",
    "course_id": "1015",
    "ch": 8,
    "subtopic": "TMS 2, TMS 16 ve TMS 23 (Stok, MDV, Borçlanma)",
    "diff": "orta",
    "type": "coklu",
    "q": "TMS 23 uyarınca borçlanma maliyetlerinin aktifleştirilmesine başlanabilmesi için aşağıdaki üç şartın tamamının hangi tarihte birlikte gerçekleşmiş olması gerekir?\n1. Varlık için harcama yapılması\n2. Borçlanma maliyetlerine katlanılması\n3. Varlığın amaçlanan kullanıma veya satışa hazır duruma getirilmesi için gerekli faaliyetlere başlanması",
    "opts": [
      "Üç şarttan yalnızca ilkinin gerçekleştiği tarihte",
      "Kredi sözleşmesinin imzalandığı tarihte",
      "Üç şartın tamamının ilk kez birlikte sağlandığı tarihte",
      "İnşaat ruhsatının belediyeye başvurulduğu tarihte",
      "İlk hakediş faturasının düzenlendiği tarihte"
    ],
    "ans": 2,
    "exp": "TMS 23 m.17 uyarınca aktifleştirme başlangıç tarihi, işletmenin (1) varlık için harcama yaptığı, (2) borçlanma maliyetlerine katlandığı ve (3) varlığın amaçlanan kullanıma veya satışa hazır duruma getirilmesi için gerekli faaliyetlere başladığı üç şartın tamamını İLK KEZ birlikte karşıladığı tarihtir.",
    "wrongExps": [
      "Üç şarttan yalnızca birinin sağlanması aktifleştirmeyi başlatmaz; üçü birden gerçekleşmelidir.",
      "Kredi imzalansa bile henüz harcama veya hazırlık faaliyeti yoksa aktifleştirme başlamaz.",
      null,
      "Sadece ruhsat başvurusu harcama ve borçlanma maliyeti olmadan tek başına yeterli değildir.",
      "İlk hakediş faturası değil, harcama + borçlanma maliyeti + hazırlık faaliyetlerinin birlikte başlaması esastır."
    ],
    "tip": "TMS 23 Başlama 3 Şartı: Harcama + Borçlanma Maliyeti + Hazırlık Faaliyeti — ÜÇÜ BİRLİKTE gerçekleştiği gün başlar!",
    "lawRef": "TMS 23 m.17",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_kgk",
      "s1015_spl_curr"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch8_tms23_baslama",
    "groupId": "k15_ch8_tms23_baslama",
    "pastPattern": true,
    "origin": "1015_b4"
  },
  {
    "id": "a4_25",
    "course_id": "1015",
    "ch": 8,
    "subtopic": "TMS 2, TMS 16 ve TMS 23 (Stok, MDV, Borçlanma)",
    "diff": "orta",
    "type": "sure",
    "q": "TMS 23 Borçlanma Maliyetleri standardına göre borçlanma maliyetlerinin aktifleştirilmesine ne zaman son verilir?",
    "opts": [
      "İnşaat kredisi tamamen geri ödendiğinde",
      "Varlığın satış sözleşmesi imzalanıp tapusu devredildiğinde",
      "İlk kira geliri tahsil edildiğinde",
      "Varlığın kullanıma veya satışa hazır hale gelmesi esas itibarıyla tamamlandığında",
      "Projenin kesin kabul tutanağı imzalanıp garanti süresi bittiğinde"
    ],
    "ans": 3,
    "exp": "TMS 23 m.22 uyarınca özellikli varlığın amaçlanan kullanıma veya satışa hazır duruma getirilmesi için gerekli tüm işlemler esas itibarıyla tamamlandığında borçlanma maliyetlerinin aktifleştirilmesine son verilir. Küçük idari işlemler veya alıcının dekorasyon talepleri aktifleştirmeyi uzatmaz.",
    "wrongExps": [
      "Kredi vadesi devam etse bile varlık kullanıma hazır olduğunda aktifleştirme biter; sonraki faiz gider yazılır.",
      "Satışın fiilen gerçekleşmesi beklenmez; satışa hazır duruma gelmesi yeterlidir.",
      "Kira tahsilatı değil, varlığın fiziksel olarak kullanıma hazır hale gelmesi esastır.",
      null,
      "Garanti süresi varlığın kullanıma hazır olmasından sonradır; bu dönemde aktifleştirme yapılamaz."
    ],
    "tip": "TMS 23 Bitiş: Kredi bitince değil, varlık KULLANIMA/SATIŞA HAZIR olunca aktifleştirme SONA ERER!",
    "lawRef": "TMS 23 m.22–23",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_kgk",
      "s1015_spl_curr"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch8_tms23_sona_erme",
    "groupId": "k15_ch8_tms23_sona_erme",
    "pastPattern": true,
    "origin": "1015_b4"
  },
  {
    "id": "a4_26",
    "course_id": "1015",
    "ch": 8,
    "subtopic": "TMS 2, TMS 16 ve TMS 23 (Stok, MDV, Borçlanma)",
    "diff": "orta",
    "type": "hesaplama",
    "q": "Bir inşaat firması, özellikli varlık niteliğindeki fabrika binasının inşasını finanse etmek amacıyla 1 Ocak'ta %20 yıllık faizli 10.000.000 TL spesifik kredi çekmiştir. İnşaat tüm yıl kesintisiz sürmüş, henüz harcanmayan kredi tutarının geçici mevduatta değerlendirilmesinden 350.000 TL faiz geliri elde edilmiştir. TMS 23'e göre yıl sonunda aktifleştirilecek borçlanma maliyeti kaç TL'dir?",
    "opts": [
      "2.000.000 TL",
      "2.350.000 TL",
      "1.350.000 TL",
      "1.750.000 TL",
      "1.650.000 TL"
    ],
    "ans": 4,
    "exp": "TMS 23 m.12 uyarınca özellikli varlık için özel olarak alınan (spesifik) borçlanmalarda, aktifleştirilecek tutar dönem boyunca katlanılan fiili borçlanma maliyetinden (10.000.000 × %20 = 2.000.000 TL), söz konusu fonların geçici olarak değerlendirilmesinden elde edilen yatırım gelirinin (350.000 TL) düşülmesiyle bulunur: 2.000.000 − 350.000 = 1.650.000 TL.",
    "wrongExps": [
      "Geçici yatırım geliri (350.000 TL) kâr/zarara ayrı yazılmaz, aktifleştirilecek borçlanma maliyetinden düşülür.",
      "Geçici yatırım geliri maliyete eklenmez, tam tersine borçlanma maliyetinden indirilir.",
      "2.000.000 TL'den 350.000 TL düşüldüğünde 1.350.000 TL değil 1.650.000 TL elde edilir.",
      "Hesaplama 2.000.000 − 350.000 = 1.650.000 TL'dir, 1.750.000 TL değil.",
      null
    ],
    "tip": "Spesifik borçlanma (TMS 23 m.12): Aktifleştirilecek Tutar = Fiili Faiz Gideri − Geçici Yatırım Geliri!",
    "lawRef": "TMS 23 m.12",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_kgk",
      "s1015_spl_curr"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch8_tms23_spesifik",
    "groupId": "k15_ch8_tms23_spesifik",
    "pastPattern": true,
    "origin": "1015_b4"
  },
  {
    "id": "a4_27",
    "course_id": "1015",
    "ch": 8,
    "subtopic": "TMS 2, TMS 16 ve TMS 23 (Stok, MDV, Borçlanma)",
    "diff": "orta",
    "type": "oran",
    "q": "Özellikli bir bina inşaatını genel amaçlı kredilerle finanse eden işletmenin dönem boyunca devam eden iki genel kredisi vardır: 6.000.000 TL anaparalı %20 faizli kredi ve 4.000.000 TL anaparalı %30 faizli kredi. TMS 23'e göre bu işletmenin uygulayacağı ağırlıklı ortalama aktifleştirme oranı yüzde kaçtır?",
    "opts": [
      "%24",
      "%25",
      "%22",
      "%26",
      "%28"
    ],
    "ans": 0,
    "exp": "TMS 23 m.14 uyarınca aktifleştirme oranı, işletmenin dönem boyunca geçerli genel borçlanmalarının ağırlıklı ortalama borçlanma maliyetidir. Toplam yıllık faiz = (6.000.000 × %20) + (4.000.000 × %30) = 1.200.000 + 1.200.000 = 2.400.000 TL. Toplam anapara = 10.000.000 TL. Aktifleştirme oranı = 2.400.000 / 10.000.000 = %24'tür.",
    "wrongExps": [
      null,
      "%25 basit aritmetik ortalamadır ((20+30)/2); anapara ağırlıkları farklı olduğundan ağırlıklı ortalama alınmalıdır.",
      "Ağırlıklı ortalama faiz 2.400.000 / 10.000.000 = %24'tür, %22 değildir.",
      "%26 ağırlıklar ters çevrildiğinde (4M×%20 + 6M×%30) bulunan yanlış orandır.",
      "Yüksek faizli kredinin ağırlığı %40 olduğundan ortalama %28'e çıkamaz."
    ],
    "tip": "TMS 23 Aktifleştirme Oranı = Toplam Genel Borçlanma Maliyeti / Toplam Genel Borç Anaparası (basit ortalama DEĞİL!).",
    "lawRef": "TMS 23 m.14",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_kgk",
      "s1015_spl_curr"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch8_tms23_oran",
    "groupId": "k15_ch8_tms23_oran",
    "pastPattern": true,
    "origin": "1015_b4"
  },
  {
    "id": "a4_28",
    "course_id": "1015",
    "ch": 8,
    "subtopic": "TMS 2, TMS 16 ve TMS 23 (Stok, MDV, Borçlanma)",
    "diff": "zor",
    "type": "hesaplama",
    "q": "Genel borçlanma aktifleştirme oranı %24 olan (toplam genel borçlanma maliyeti 2.400.000 TL) bir işletme, özellikli varlık niteliğindeki bina inşaatı için 1 Ocak'ta 2.000.000 TL ve 1 Temmuz'da 4.000.000 TL harcama yapmıştır. TMS 23'e göre yıl sonunda aktifleştirilecek borçlanma maliyeti kaç TL'dir?",
    "opts": [
      "1.440.000 TL",
      "960.000 TL",
      "720.000 TL",
      "1.200.000 TL",
      "480.000 TL"
    ],
    "ans": 1,
    "exp": "Ağırlıklı ortalama harcama = (2.000.000 × 12/12) + (4.000.000 × 6/12) = 2.000.000 + 2.000.000 = 4.000.000 TL'dir. Aktifleştirilecek borçlanma maliyeti = 4.000.000 × %24 = 960.000 TL'dir. Bu tutar toplam genel borçlanma maliyetini (2.400.000 TL) aşmadığından tamamı aktifleştirilir.",
    "wrongExps": [
      "1.440.000 TL, 1 Temmuz harcamasına tam yıl (12/12) uygulanması sonucu oluşan hatalı tutardır.",
      null,
      "720.000 TL ağırlıklı ortalama harcamanın 3.000.000 TL alınması durumunda çıkar; doğru ortalama 4.000.000 TL'dir.",
      "1.200.000 TL ağırlıklı harcamanın 5.000.000 TL alınmasıyla bulunur; 1 Temmuz harcaması 6/12 ile çarpılmalıdır.",
      "480.000 TL yalnızca 1 Ocak harcamasının faizidir; 1 Temmuz harcamasının 6 aylık kısmı ihmal edilmiştir."
    ],
    "tip": "Genel borçlanmada: Önce harcamaları süre ağırlıklı topla, sonra aktifleştirme oranıyla çarp (üst sınır = fiili toplam faiz).",
    "lawRef": "TMS 23 m.14",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_kgk",
      "s1015_spl_curr"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch8_tms23_genel_hesap",
    "groupId": "k15_ch8_tms23_genel_hesap",
    "pastPattern": true,
    "origin": "1015_b4"
  },
  {
    "id": "a4_29",
    "course_id": "1015",
    "ch": 8,
    "subtopic": "TMS 2, TMS 16 ve TMS 23 (Stok, MDV, Borçlanma)",
    "diff": "zor",
    "type": "hesaplama",
    "q": "Özellikli varlık inşası için çekilen spesifik kredinin yıllık faiz gideri 1.800.000 TL'dir (geçici yatırım geliri yoktur). Yıl içinde finansman uyuşmazlığı nedeniyle şantiyedeki aktif inşaat faaliyetleri aralıksız 4 ay boyunca tamamen durdurulmuştur (bu durum inşaatın olağan teknik bir aşaması değildir). TMS 23'e göre bu yıla ait faizin ne kadarı aktifleştirilir, ne kadarı dönem gideri yazılır?",
    "opts": [
      "1.800.000 TL aktifleştirilir; 0 TL dönem gideri yazılır",
      "600.000 TL aktifleştirilir; 1.200.000 TL dönem gideri yazılır",
      "1.200.000 TL aktifleştirilir; 600.000 TL dönem gideri yazılır",
      "1.500.000 TL aktifleştirilir; 300.000 TL dönem gideri yazılır",
      "0 TL aktifleştirilir; 1.800.000 TL dönem gideri yazılır"
    ],
    "ans": 2,
    "exp": "TMS 23 m.20 uyarınca özellikli varlığın geliştirilmesine yönelik aktif faaliyetlere uzun süreli ara verildiğinde borçlanma maliyetlerinin aktifleştirilmesine ara verilir. Aylık faiz = 1.800.000 / 12 = 150.000 TL'dir. Aktif çalışılan 8 ay (1.200.000 TL) aktifleştirilir; durdurulan 4 ay (600.000 TL) doğrudan dönem gideri yazılır.",
    "wrongExps": [
      "Uzun süreli olağandışı kesinti dönemindeki borçlanma maliyetleri aktifleştirilemez.",
      "Tutarlar ters çevrilmiştir; aktif çalışma 8 ay (1.200.000 TL), kesinti 4 aydır (600.000 TL).",
      null,
      "Kesinti süresi 2 ay değil 4 aydır; 4 × 150.000 = 600.000 TL gider yazılmalıdır.",
      "Sadece ara verilen dönem gider yazılır; aktif çalışılan 8 aylık kısım aktifleştirilmeye devam eder."
    ],
    "tip": "TMS 23 m.20: Uzun süreli aktif kesintide aktifleştirme DURDURULUR (gider yazılır); olağan teknik beklemede (ör. betonun kuruması) DURDURULMAZ!",
    "lawRef": "TMS 23 m.20–21",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_kgk",
      "s1015_spl_curr"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch8_tms23_durdurma",
    "groupId": "k15_ch8_tms23_durdurma",
    "pastPattern": true,
    "origin": "1015_b4"
  },
  {
    "id": "a4_30",
    "course_id": "1015",
    "ch": 8,
    "subtopic": "TMS 2, TMS 16 ve TMS 23 (Stok, MDV, Borçlanma)",
    "diff": "zor",
    "type": "istisna",
    "q": "TMS 23 Borçlanma Maliyetleri standardına göre aşağıdaki durumlardan hangisinde borçlanma maliyetlerinin aktifleştirilmesine ARA VERİLMEZ?",
    "opts": [
      "Müteahhidin nakit sıkıntısı nedeniyle şantiyeyi 5 ay boyunca kapatması",
      "Ortaklar arasındaki hukuki uyuşmazlık nedeniyle inşaatın 6 ay durması",
      "Betonun teknik gereklilik nedeniyle olağan kürlenme ve kuruma süresinin beklenmesi",
      "Piyasa talebi zayıfladığı için yönetimin kararıyla inşaatın 8 ay ertelenmesi",
      "Ruhsatsız çalışma nedeniyle belediyenin şantiyeyi süresiz mühürlemesi"
    ],
    "ans": 2,
    "exp": "TMS 23 m.21 uyarınca gecikmenin varlığın amaçlanan kullanıma veya satışa hazır duruma getirilme sürecinin doğal ve zorunlu bir parçası olduğu durumlarda (örneğin betonun teknik kürlenme/kuruma süresi veya bölgedeki olağan yüksek su seviyesi) aktifleştirmeye ara verilmez. Nakit sıkıntısı, hukuki uyuşmazlık, talep bekleme veya mühürleme gibi olağandışı uzun kesintilerde ise aktifleştirme durdurulur.",
    "wrongExps": [
      "Nakit sıkıntısı nedeniyle şantiyenin kapanması olağan teknik süreç değildir; aktifleştirme durdurulur.",
      "Ortaklar arası hukuki uyuşmazlık kaynaklı uzun duraksama aktifleştirmeyi durdurur.",
      null,
      "Yönetim kararıyla talebi beklemek için inşaatın ertelenmesi aktif geliştirmeyi kesintiye uğratır.",
      "Mühürleme nedeniyle aktif inşaatın durması halinde aktifleştirmeye ara verilir."
    ],
    "tip": "TMS 23 m.21: Teknik/idari önemli çalışmalar sürüyorsa veya gecikme sürecin DOĞAL/ZORUNLU parçasıysa (betonun kuruması, o bölgede mevsimsel yüksek su seviyesi) aktifleştirme DURMAZ!",
    "lawRef": "TMS 23 m.21",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_kgk",
      "s1015_spl_curr"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch8_tms23_teknik_bekleme",
    "groupId": "k15_ch8_tms23_teknik_bekleme",
    "pastPattern": false,
    "origin": "1015_b4"
  },
  {
    "id": "a4_31",
    "course_id": "1015",
    "ch": 8,
    "subtopic": "TMS 2, TMS 16 ve TMS 23 (Stok, MDV, Borçlanma)",
    "diff": "zor",
    "type": "vaka",
    "q": "Üç ayrı bloktan oluşan bir ticari kompleksin inşası devam ederken A bloğu tamamen bitirilmiş ve diğer blokların inşası sürerken bağımsız olarak kiraya verilmeye hazır hale gelmiştir. TMS 23'e göre A bloğuna ilişkin borçlanma maliyetleri nasıl ele alınmalıdır?",
    "opts": [
      "Diğer iki blok da tamamen bitene kadar A bloğunun borçlanma maliyetleri aktifleştirilmeye devam edilir",
      "A bloğu bağımsız kullanılabildiği için o bloğun borçlanma maliyeti aktifleştirmesi durur",
      "Tüm kompleksin borçlanma maliyetlerinin aktifleştirilmesi A bloğu bitince tamamen durdurulur",
      "A bloğunun faizleri B ve C bloklarının maliyetine aktarılır",
      "A bloğu için daha önce aktifleştirilen tüm faizler iptal edilerek gider yazılır"
    ],
    "ans": 1,
    "exp": "TMS 23 m.24 uyarınca özellikli varlığın yapımı parçalar halinde tamamlanıyor ve her bir parça diğer parçaların yapımı sürerken bağımsız olarak kullanılabiliyorsa, söz konusu parçanın amaçlanan kullanıma hazır hale getirilmesi tamamlandığında o parçaya ait borçlanma maliyetlerinin aktifleştirilmesine son verilir.",
    "wrongExps": [
      "Diğer bloklar tamamlanmasa bile bağımsız kullanılabilen A bloğunda aktifleştirme devam edemez.",
      null,
      "B ve C bloklarının inşası sürdüğünden onlara ilişkin borçlanma maliyetleri aktifleştirilmeye devam eder.",
      "Tamamlanmış bir bloğun faiz giderleri diğer blokların maliyetine kaydırılamaz.",
      "Daha önce usulüne uygun aktifleştirilen maliyetler geriye dönük iptal edilmez."
    ],
    "tip": "TMS 23 m.24: Bağımsız kullanılabilen blok (ör. iş merkezi bloğu) bitince o blokta aktifleştirme DURUR; ancak birlikte çalışmak zorunda olan sanayi tesisi ünitelerinde tüm tesis bitince durur.",
    "lawRef": "TMS 23 m.24–25",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_kgk",
      "s1015_spl_curr"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch8_tms23_kismi_tamamlanma",
    "groupId": "k15_ch8_tms23_kismi_tamamlanma",
    "pastPattern": false,
    "origin": "1015_b4"
  },
  {
    "id": "a4_32",
    "course_id": "1015",
    "ch": 8,
    "subtopic": "TMS 36 ve TMS 40 (Değer Düşüklüğü, YAG ve Geçişler)",
    "diff": "orta",
    "type": "hesaplama",
    "q": "Defter değeri 15.000.000 TL olan bir ticari binanın gerçeğe uygun değeri 14.200.000 TL, satış maliyetleri 400.000 TL ve kullanım değeri 14.100.000 TL olarak hesaplanmıştır. TMS 36'ya göre bu binanın geri kazanılabilir tutarı ve ayrılacak değer düşüklüğü zararı nedir?",
    "opts": [
      "Geri kazanılabilir tutar 13.800.000 TL; değer düşüklüğü zararı 1.200.000 TL",
      "Geri kazanılabilir tutar 14.200.000 TL; değer düşüklüğü zararı 800.000 TL",
      "Geri kazanılabilir tutar 14.100.000 TL; değer düşüklüğü zararı 900.000 TL",
      "Geri kazanılabilir tutar 14.100.000 TL; değer düşüklüğü zararı 1.200.000 TL",
      "Geri kazanılabilir tutar 13.800.000 TL; değer düşüklüğü zararı 900.000 TL"
    ],
    "ans": 2,
    "exp": "Satış Maliyetleri Düşülmüş GUD = 14.200.000 − 400.000 = 13.800.000 TL'dir. TMS 36 m.6 ve m.18 uyarınca Geri Kazanılabilir Tutar = max(Satış Maliyetleri Düşülmüş GUD; Kullanım Değeri) = max(13.800.000; 14.100.000) = 14.100.000 TL'dir. Değer Düşüklüğü Zararı = 15.000.000 − 14.100.000 = 900.000 TL olur.",
    "wrongExps": [
      "Geri kazanılabilir tutar iki değerden düşük olanı değil, YÜKSEK olanı (14.100.000 TL) seçilerek bulunur.",
      "Gerçeğe uygun değerden satış maliyetleri (400.000 TL) mutlaka düşülmelidir.",
      null,
      "GKT 14.100.000 TL iken defter değeriyle fark 1.200.000 TL değil 900.000 TL'dir.",
      "GKT 13.800.000 TL değil, daha yüksek olan 14.100.000 TL'dir."
    ],
    "tip": "TMS 36 Formülü: GKT = max(GUD − Satış Maliyeti, Kullanım Değeri). Zarar = Defter Değeri − GKT (eğer DD > GKT).",
    "lawRef": "TMS 36 m.6, m.18, m.59",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_kgk",
      "s1015_spl_curr"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch8_tms36_gkt_hesap",
    "groupId": "k15_ch8_tms36_gkt_hesap",
    "pastPattern": true,
    "origin": "1015_b4"
  },
  {
    "id": "a4_33",
    "course_id": "1015",
    "ch": 8,
    "subtopic": "TMS 36 ve TMS 40 (Değer Düşüklüğü, YAG ve Geçişler)",
    "diff": "kolay",
    "type": "mevzuat",
    "q": "TMS 36 Varlıklarda Değer Düşüklüğü standardına göre 'Kullanım Değeri' nasıl tanımlanır?",
    "opts": [
      "Bir varlığın piyasa katılımcıları arasındaki olağan işlemde satışından elde edilecek brüt tutar",
      "Bir varlığın yeniden inşa edilmesi için cari dönemde katlanılması gereken yenileme maliyeti",
      "Bir varlığın maliyet bedelinden birikmiş amortismanlar düşüldükten sonra kalan net tutar",
      "Bir varlık veya nakit yaratan birimden elde edilmesi beklenen gelecekteki nakit akışlarının bugünkü değeri",
      "Bir varlığın tasfiye halinde hurda olarak satılmasından elde edilecek tahmini net bedel"
    ],
    "ans": 3,
    "exp": "TMS 36 m.6 uyarınca kullanım değeri, bir varlık veya nakit yaratan birimden elde edilmesi beklenen gelecekteki nakit akışlarının bugünkü değeridir.",
    "wrongExps": [
      "Bu tanım kullanım değerini değil, gerçeğe uygun değeri (TFRS 13) ifade eder.",
      "Yenileme maliyeti, nakit akışlarının bugünkü değerine dayanan kullanım değerinden farklıdır.",
      "Maliyet eksi birikmiş amortisman, kullanım değerini değil defter değerini verir.",
      null,
      "Hurda satış bedeli kullanım değerini değil, kalıntı değeri çağrıştırır."
    ],
    "tip": "Kullanım Değeri = Varlığın işletmede kullanılmaya devam etmesiyle yaratacağı gelecekteki nakit akışlarının BUGÜNKÜ DEĞERİ (BD).",
    "lawRef": "TMS 36 m.6",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_kgk",
      "s1015_spl_curr"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch8_tms36_kullanim_degeri",
    "groupId": "k15_ch8_tms36_kullanim_degeri",
    "pastPattern": true,
    "origin": "1015_b4"
  },
  {
    "id": "a4_34",
    "course_id": "1015",
    "ch": 8,
    "subtopic": "TMS 36 ve TMS 40 (Değer Düşüklüğü, YAG ve Geçişler)",
    "diff": "orta",
    "type": "vaka",
    "q": "Defter değeri 10.000.000 TL olan bir iş makinesinin satış maliyetleri düşülmüş gerçeğe uygun değeri 9.500.000 TL, kullanım değeri ise 10.600.000 TL'dir. TMS 36'ya göre bu varlıkla ilgili muhasebe işlemi ne olmalıdır?",
    "opts": [
      "500.000 TL değer düşüklüğü zararı Kâr/Zarar'a yazılır",
      "600.000 TL değer artış kazancı Kâr/Zarar'a yazılır",
      "600.000 TL yeniden değerleme artışı Özkaynaklara yazılır",
      "1.100.000 TL değer düşüklüğü karşılığı ayrılır",
      "Değer düşüklüğü oluşmamıştır, düzeltme kaydı yapılmaz"
    ],
    "ans": 4,
    "exp": "Geri Kazanılabilir Tutar = max(9.500.000; 10.600.000) = 10.600.000 TL'dir. Geri kazanılabilir tutar (10.600.000 TL) defter değerinden (10.000.000 TL) yüksek olduğu için varlıkta değer düşüklüğü yoktur; TMS 36 kapsamında değer artışı da yazılmaz.",
    "wrongExps": [
      "Satış maliyetleri düşülmüş GUD defter değerinin altında olsa bile kullanım değeri yüksekse değer düşüklüğü olmaz.",
      "TMS 36 değer düşüklüğü standardıdır; defter değerinin üzerindeki GKT için değer artışı yazılmaz.",
      "Kullanım değerinin yüksek çıkması TMS 16 yeniden değerleme artışı oluşturmaz.",
      "9.500.000 TL ile 10.600.000 TL arasındaki fark değer düşüklüğü zararı değildir.",
      null
    ],
    "tip": "TMS 36 m.19: İki değerden (SMD-GUD veya Kullanım Değeri) YALNIZCA BİRİ bile defter değerini aşıyorsa değer düşüklüğü YOKTUR!",
    "lawRef": "TMS 36 m.18–19",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_kgk",
      "s1015_spl_curr"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch8_tms36_zarar_yok",
    "groupId": "k15_ch8_tms36_zarar_yok",
    "pastPattern": true,
    "origin": "1015_b4"
  },
  {
    "id": "a4_35",
    "course_id": "1015",
    "ch": 8,
    "subtopic": "TMS 36 ve TMS 40 (Değer Düşüklüğü, YAG ve Geçişler)",
    "diff": "orta",
    "type": "istisna",
    "q": "TMS 36 Varlıklarda Değer Düşüklüğü standardına göre, daha önceki dönemlerde muhasebeleştirilmiş olan değer düşüklüğü zararının sonraki dönemlerde iptal edilmesi (tersine çevrilmesi) aşağıdaki varlıklardan hangisi için KESİNLİKLE YASAKTIR?",
    "opts": [
      "Şerefiye",
      "Maliyet modeliyle izlenen fabrika binaları",
      "Maliyet modeliyle izlenen yatırım amaçlı gayrimenkuller",
      "Sınırlı faydalı ömürlü inşaat makineleri",
      "Sınırsız faydalı ömürlü marka hakları"
    ],
    "ans": 0,
    "exp": "TMS 36 m.124 uyarınca şerefiye için muhasebeleştirilen bir değer düşüklüğü zararı sonraki bir dönemde ASLA iptal edilemez. Çünkü şerefiyenin geri kazanılabilir tutarındaki sonraki artış, satın alınan şerefiyenin iyileşmesinden ziyade işletme içi yaratılan şerefiyedeki artış olarak kabul edilir.",
    "wrongExps": [
      null,
      "Fabrika binalarında koşullar iyileştiğinde değer düşüklüğü belirli tavan dahilinde iptal edilebilir.",
      "Maliyet modeliyle izlenen YAG'larda TMS 36 kapsamında değer düşüklüğü iptali mümkündür.",
      "İnşaat makinelerinde değer düşüklüğü zararı sonraki dönemlerde iptal edilebilir.",
      "Şerefiye dışındaki maddi olmayan duran varlıklarda değer düşüklüğü iptali mümkündür."
    ],
    "tip": "TMS 36 m.124 Altın Tuzak: ŞEREFİYE değer düşüklüğü ASLA iptal edilemez! (Ayrıca şerefiye her yıl düzenli teste tabidir.)",
    "lawRef": "TMS 36 m.124",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_kgk",
      "s1015_spl_curr"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch8_tms36_serefiye_iptal",
    "groupId": "k15_ch8_tms36_serefiye_iptal",
    "pastPattern": true,
    "origin": "1015_b4"
  },
  {
    "id": "a4_36",
    "course_id": "1015",
    "ch": 8,
    "subtopic": "TMS 36 ve TMS 40 (Değer Düşüklüğü, YAG ve Geçişler)",
    "diff": "zor",
    "type": "hesaplama",
    "q": "Maliyet modeliyle izlenen, başlangıç maliyeti 10.000.000 TL, faydalı ömrü 10 yıl ve kalıntı değeri 0 olan bir binada 2. yıl sonunda (defter değeri 8.000.000 TL iken) 1.600.000 TL değer düşüklüğü yazılmış ve defter değeri 6.400.000 TL'ye inmiştir. Kalan 8 yılda yıllık 800.000 TL amortisman ayrılarak 4. yıl sonunda defter değeri 4.800.000 TL olmuştur. 4. yıl sonunda geri kazanılabilir tutar 7.000.000 TL'ye yükseldiğine göre, TMS 36 uyarınca iptal edilebilecek en fazla değer düşüklüğü tutarı kaç TL'dir?",
    "opts": [
      "2.200.000 TL",
      "1.200.000 TL",
      "1.600.000 TL",
      "800.000 TL",
      "1.000.000 TL"
    ],
    "ans": 1,
    "exp": "TMS 36 m.117 uyarınca şerefiye dışındaki bir varlıkta değer düşüklüğü iptali sonucu ulaşılacak yeni defter değeri, daha önce hiç değer düşüklüğü yazılmasaydı (normal amortismanlarla) varlığın ulaşacağı defter değerini aşamaz. Hiç değer düşüklüğü olmasaydı 4. yıl sonu defter değeri = 10.000.000 − (4 × 1.000.000) = 6.000.000 TL olacaktı. Yeni defter değeri = min(7.000.000; 6.000.000) = 6.000.000 TL olur. İptal tutarı = 6.000.000 − 4.800.000 = 1.200.000 TL'dir.",
    "wrongExps": [
      "7.000.000 − 4.800.000 = 2.200.000 TL yazılması, tarihi amorti edilmiş defter değeri tavanını (6.000.000 TL) aşar.",
      null,
      "Önceki 1.600.000 TL'lik zararın tamamı iptal edilirse defter değeri 6.400.000 TL olur ve 6.000.000 TL tavanını aşar.",
      "4.800.000 TL'den 6.000.000 TL tavanına kadar 1.200.000 TL iptal alanı vardır, 800.000 TL değil.",
      "6.000.000 − 4.800.000 farkı 1.200.000 TL'dir, 1.000.000 TL değildir."
    ],
    "tip": "TMS 36 m.117 İptal Tavanı: Yeni Defter Değeri ≤ Değer düşüklüğü HİÇ OLMASAYDI oluşacak amorti edilmiş defter değeri!",
    "lawRef": "TMS 36 m.117",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_kgk",
      "s1015_spl_curr"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch8_tms36_iptal_tavan",
    "groupId": "k15_ch8_tms36_iptal_tavan",
    "pastPattern": true,
    "origin": "1015_b4"
  },
  {
    "id": "a4_37",
    "course_id": "1015",
    "ch": 8,
    "subtopic": "TMS 36 ve TMS 40 (Değer Düşüklüğü, YAG ve Geçişler)",
    "diff": "orta",
    "type": "olumsuz",
    "q": "TMS 36 Varlıklarda Değer Düşüklüğü standardının kapsamına aşağıdaki varlıklardan hangisi GİRMEZ?",
    "opts": [
      "Maliyet modeliyle izlenen maddi duran varlıklar",
      "Maliyet modeliyle izlenen yatırım amaçlı gayrimenkuller",
      "Sınırlı veya sınırsız faydalı ömürlü maddi olmayan duran varlıklar",
      "İşletme birleşmelerinden doğan şerefiye",
      "GUD modeliyle izlenen yatırım amaçlı gayrimenkuller"
    ],
    "ans": 4,
    "exp": "TMS 36 m.2(f) uyarınca gerçeğe uygun değer modeliyle ölçülen yatırım amaçlı gayrimenkuller (TMS 40) TMS 36 kapsamı dışındadır; çünkü bunlardaki tüm değer değişimleri zaten her dönem doğrudan Kâr/Zarar'a yansıtılır. (Stoklar, ertelenmiş vergi varlıkları ve TFRS 15 sözleşme varlıkları da TMS 36 dışındadır.)",
    "wrongExps": [
      "TMS 16 kapsamındaki maddi duran varlıklar TMS 36 değer düşüklüğü testine tabidir.",
      "TMS 40 maliyet modeli seçilen yatırım amaçlı gayrimenkuller TMS 36 kapsamına girer.",
      "TMS 38 kapsamındaki maddi olmayan duran varlıklar TMS 36 kapsamındadır.",
      "Şerefiye TMS 36 kapsamında her yıl düzenli olarak değer düşüklüğü testine tabi tutulur.",
      null
    ],
    "tip": "TMS 36 Kapsam Dışı Favoriler: Stoklar (TMS 2), GUD'lu YAG (TMS 40), TFRS 15 sözleşme varlıkları, TFRS 9 finansal varlıklar.",
    "lawRef": "TMS 36 m.2",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_kgk",
      "s1015_spl_curr"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch8_tms36_kapsam_disi",
    "groupId": "k15_ch8_tms36_kapsam_disi",
    "pastPattern": true,
    "origin": "1015_b4"
  },
  {
    "id": "a4_38",
    "course_id": "1015",
    "ch": 8,
    "subtopic": "TMS 36 ve TMS 40 (Değer Düşüklüğü, YAG ve Geçişler)",
    "diff": "zor",
    "type": "mevzuat",
    "q": "TMS 36'ya göre bir nakit yaratan birimde (NYB) değer düşüklüğü zararı tespit edildiğinde, bu zarar birimi oluşturan varlıklara hangi sırayla dağıtılır?",
    "opts": [
      "Önce tüm maddi duran varlıklara oransal dağıtılır, artan kısım şerefiyeden düşülür",
      "Yalnızca en yüksek defter değerine sahip gayrimenkulden indirilir",
      "Tüm varlıklara ve şerefiyeye eşit tutarlarda paylaştırılır",
      "Önce şerefiye sıfırlanır, kalan zarar diğer varlıklara defter değeri oranında dağıtılır",
      "Önce stoklardan, sonra ticari alacaklardan ve en son sabit kıymetlerden düşülür"
    ],
    "ans": 3,
    "exp": "TMS 36 m.104 uyarınca bir nakit yaratan birime ilişkin değer düşüklüğü zararı, (a) ilk olarak birime dağıtılmış herhangi bir şerefiyenin defter değerini azaltmak üzere, (b) ardından kalan tutar birimdeki diğer varlıklara her bir varlığın defter değeriyle orantılı olarak dağıtılır.",
    "wrongExps": [
      "Önce maddi duran varlıklar değil, her zaman önce şerefiye azaltılır.",
      "Tek bir varlığa yüklenmez; şerefiye sıfırlandıktan sonra oransal dağıtım yapılır.",
      "Eşit tutar değil, şerefiye sonrası defter değerleriyle orantılı dağıtım esastır.",
      null,
      "Stoklar ve ticari alacaklar TMS 36 kapsamı dışındadır; dağıtım TMS 36 kapsamındaki varlıklara yapılır."
    ],
    "tip": "TMS 36 NYB Dağıtım Sırası: (1) Önce ŞEREFİYE sıfırlanır → (2) Kalan zarar diğer varlıklara defter değeri oranında dağıtılır.",
    "lawRef": "TMS 36 m.104",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_kgk",
      "s1015_spl_curr"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch8_tms36_nyb_dagitim",
    "groupId": "k15_ch8_tms36_nyb_dagitim",
    "pastPattern": false,
    "origin": "1015_b4"
  },
  {
    "id": "a4_39",
    "course_id": "1015",
    "ch": 8,
    "subtopic": "TMS 36 ve TMS 40 (Değer Düşüklüğü, YAG ve Geçişler)",
    "diff": "zor",
    "type": "oncul",
    "q": "TMS 36 kapsamında değer düşüklüğü testi zamanlamasına ilişkin aşağıdaki ifadelerden hangileri doğrudur?\nI. Maddi duran varlıklar için her raporlama dönemi sonunda değer düşüklüğü göstergesi bulunup bulunmadığı değerlendirilir.\nII. Şerefiye ve sınırsız faydalı ömürlü maddi olmayan duran varlıklar, gösterge olmasa bile en az yılda bir kez değer düşüklüğü testine tabi tutulur.\nIII. Değer düşüklüğü zararı ayrıldıktan sonra varlığın kalan faydalı ömrü boyunca yeni defter değeri üzerinden amortisman düzeltilir.",
    "opts": [
      "Yalnız I",
      "I ve II",
      "II ve III",
      "I ve III",
      "I, II ve III"
    ],
    "ans": 4,
    "exp": "TMS 36 m.9, m.10 ve m.63 uyarınca her raporlama tarihinde gösterge kontrolü yapılır (I doğru); şerefiye ve sınırsız ömürlü MODV gösterge aranmaksızın yıllık teste tabidir (II doğru); değer düşüklüğü sonrası gelecek dönem amortismanları yeni defter değeri (eksi kalıntı değer) üzerinden kalan faydalı ömre göre düzeltilir (III doğru).",
    "wrongExps": [
      "II. ve III. öncüller de TMS 36 m.10 ve m.63 gereği doğrudur.",
      "III. öncül de TMS 36 m.63 uyarınca zorunludur.",
      "I. öncül de TMS 36 m.9 uyarınca doğrudur.",
      "II. öncül de TMS 36 m.10 gereği doğrudur.",
      null
    ],
    "tip": "Normal MDV: Gösterge varsa test et. Şerefiye & Sınırsız Ömürlü MODV: Gösterge OLMASA BİLE her yıl test et!",
    "lawRef": "TMS 36 m.9–10, m.63",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_kgk",
      "s1015_spl_curr"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch8_tms36_test_zamani",
    "groupId": "k15_ch8_tms36_test_zamani",
    "pastPattern": false,
    "origin": "1015_b4"
  },
  {
    "id": "a4_40",
    "course_id": "1015",
    "ch": 8,
    "subtopic": "TMS 36 ve TMS 40 (Değer Düşüklüğü, YAG ve Geçişler)",
    "diff": "kolay",
    "type": "mevzuat",
    "q": "TMS 40 Yatırım Amaçlı Gayrimenkuller standardına göre bir gayrimenkulün 'yatırım amaçlı gayrimenkul' (YAG) sayılabilmesi için hangi amaçla elde tutulması gerekir?",
    "opts": [
      "Kira geliri veya sermaye değer artışı (ya da her ikisini) elde etmek amacıyla",
      "İşletmenin mal veya hizmet üretiminde ya da idari amaçlarla kullanmak üzere",
      "Olağan iş akışı içinde kısa sürede üçüncü kişilere satmak amacıyla",
      "Üçüncü kişiler hesabına taahhüt sözleşmesiyle inşa edilmek üzere",
      "İşletme çalışanlarına lojman olarak bedelsiz tahsis edilmek üzere"
    ],
    "ans": 0,
    "exp": "TMS 40 m.5 uyarınca yatırım amaçlı gayrimenkul, mal veya hizmet üretiminde ya da idari amaçlarla kullanılmak veya olağan iş akışı içinde satılmak yerine, kira geliri veya değer artış kazancı ya da her ikisini birden elde etmek amacıyla elde tutulan gayrimenkuldür.",
    "wrongExps": [
      null,
      "Üretim ve idari amaçlı kullanılan gayrimenkuller TMS 16 (sahibi tarafından kullanılan) kapsamındadır.",
      "Olağan iş akışı içinde satılmak üzere elde tutulan gayrimenkuller TMS 2 Stoklar kapsamındadır.",
      "Başkası hesabına inşa edilen gayrimenkuller TFRS 15 kapsamında taahhüt işi olarak muhasebeleştirilir.",
      "Çalışanlara lojman olarak tahsis edilen bina sahibi tarafından kullanılan gayrimenkuldür (TMS 16)."
    ],
    "tip": "YAG = Kira geliri ve/veya Değer artışı! (Kendi kullanım → TMS 16; Olağan satış → TMS 2; Taahhüt → TFRS 15).",
    "lawRef": "TMS 40 m.5, m.8–9",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_kgk",
      "s1015_spl_curr"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch8_tms40_tanim",
    "groupId": "k15_ch8_tms40_tanim",
    "pastPattern": true,
    "origin": "1015_b4"
  },
  {
    "id": "a4_41",
    "course_id": "1015",
    "ch": 8,
    "subtopic": "TMS 36 ve TMS 40 (Değer Düşüklüğü, YAG ve Geçişler)",
    "diff": "orta",
    "type": "olumsuz",
    "q": "TMS 40 standardına göre aşağıdakilerden hangisi yatırım amaçlı gayrimenkul (YAG) örneği DEĞİLDİR?",
    "opts": [
      "Uzun vadeli değer artışı beklentisiyle elde tutulan boş arazi",
      "Gelecekte nasıl kullanılacağına henüz karar verilmemiş boş arsa",
      "Başkasına faaliyet kiralamasıyla kiraya verilmek üzere boş tutulan ofis binası",
      "Olağan iş akışında satılmak üzere inşa edilen konut projesi",
      "Gelecekte yatırım amaçlı gayrimenkul olarak kullanılmak üzere inşa edilmekte olan AVM"
    ],
    "ans": 3,
    "exp": "TMS 40 m.9(a) uyarınca olağan iş akışı içinde satılmak amacıyla elde tutulan veya bu amaçla geliştirilmekte olan gayrimenkuller yatırım amaçlı gayrimenkul değildir; TMS 2 Stoklar kapsamındadır. Diğer dört seçenek TMS 40 m.8'de açıkça YAG örneği olarak sayılmıştır.",
    "wrongExps": [
      "Uzun vadeli değer artışı için tutulan arazi TMS 40 m.8(a) gereği YAG örneğidir.",
      "Gelecekteki kullanımına karar verilmemiş arsa TMS 40 m.8(b) gereği değer artışı amaçlı YAG sayılır.",
      "Faaliyet kiralamasıyla kiraya verilmek üzere boş bekletilen bina TMS 40 m.8(d) gereği YAG'dır.",
      null,
      "Gelecekte YAG olarak kullanılmak üzere inşa halindeki gayrimenkul TMS 40 m.8(e) uyarınca YAG kapsamındadır."
    ],
    "tip": "TMS 40 m.8(b) Sürpriz Bilgi: Kullanımına henüz karar verilmemiş arsa = Değer artışı amaçlı sayılır = TMS 40 (YAG)!",
    "lawRef": "TMS 40 m.8–9",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_kgk",
      "s1015_spl_curr"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch8_tms40_ornekler",
    "groupId": "k15_ch8_tms40_ornekler",
    "pastPattern": true,
    "origin": "1015_b4"
  },
  {
    "id": "a4_42",
    "course_id": "1015",
    "ch": 8,
    "subtopic": "TMS 36 ve TMS 40 (Değer Düşüklüğü, YAG ve Geçişler)",
    "diff": "kolay",
    "type": "karsilastirma",
    "q": "TMS 40 kapsamında Gerçeğe Uygun Değer (GUD) Modeli ile TMS 16 kapsamındaki Yeniden Değerleme Modeli arasındaki en kritik iki fark aşağıdakilerden hangisidir?",
    "opts": [
      "TMS 40 GUD modelinde amortisman ayrılır ve değer artışı OCI'ya yazılır",
      "TMS 40 GUD modelinde amortisman ayrılmaz ve tüm GUD değişimleri doğrudan Kâr/Zarar'a yazılır",
      "TMS 16 yeniden değerleme modelinde amortisman ayrılmaz ve değer artışı Kâr/Zarar'a yazılır",
      "Her iki modelde de amortisman ayrılmaz, yalnızca değer azalışları farklı muhasebeleştirilir",
      "TMS 40 GUD modelinde amortisman ayrılmaz ancak değer artışları Özkaynaklarda (OCI) izlenir"
    ],
    "ans": 1,
    "exp": "TMS 40 m.35 uyarınca GUD modelinde yatırım amaçlı gayrimenkul için AMORTİSMAN AYRILMAZ ve gerçeğe uygun değer değişimlerinden (artış veya azalış) doğan kazanç/kayıplar oluştukları dönemde doğrudan KÂR/ZARAR'a yansıtılır. TMS 16 Yeniden Değerleme modelinde ise amortisman ayrılır ve değer artışı Özkaynaklara (OCI) yazılır.",
    "wrongExps": [
      "Bu özellikler TMS 40 GUD modelinin değil, TMS 16 Yeniden Değerleme modelinin özellikleridir.",
      null,
      "TMS 16 Yeniden Değerleme modelinde amortisman ayrılır ve artış kural olarak OCI'ya yazılır.",
      "TMS 16 Yeniden Değerleme modelinde amortisman ayrılmaya devam edilir.",
      "TMS 40 GUD modelinde değer artışları OCI'ya değil doğrudan Kâr/Zarar'a kaydedilir."
    ],
    "tip": "Sınavın En Sık Çıkan Karşılaştırması: TMS 16 YD = Amortisman VAR + Artış OCI | TMS 40 GUD = Amortisman YOK + Değişim Kâr/Zarar!",
    "lawRef": "TMS 40 m.33–35; TMS 16 m.31, m.39",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_kgk",
      "s1015_spl_curr"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch8_tms40_gud_vs_tms16",
    "groupId": "k15_ch8_tms40_gud_vs_tms16",
    "pastPattern": true,
    "origin": "1015_b4"
  },
  {
    "id": "a4_43",
    "course_id": "1015",
    "ch": 8,
    "subtopic": "TMS 36 ve TMS 40 (Değer Düşüklüğü, YAG ve Geçişler)",
    "diff": "orta",
    "type": "hesaplama",
    "q": "Bir şirket 1 Ocak tarihinde 20.000.000 TL'ye bir ofis binası satın almış ve kira geliri elde etmek amacıyla TMS 40 Gerçeğe Uygun Değer (GUD) modeliyle izlemeye başlamıştır. Binanın faydalı ömrü 40 yıl, yıl sonu gerçeğe uygun değeri ise 23.500.000 TL'dir. Yıl sonunda ayrılacak amortisman gideri ve dönem Kâr/Zarar'ına yansıyacak değerleme etkisi nedir?",
    "opts": [
      "Amortisman gideri 500.000 TL; Kâr/Zarar etkisi +4.000.000 TL",
      "Amortisman gideri 500.000 TL; Kâr/Zarar etkisi 0 TL (OCI'ya +4.000.000 TL)",
      "Amortisman gideri 0 TL; Kâr/Zarar etkisi +3.500.000 TL",
      "Amortisman gideri 0 TL; Kâr/Zarar etkisi 0 TL (OCI'ya +3.500.000 TL)",
      "Amortisman gideri 500.000 TL; Kâr/Zarar etkisi +3.500.000 TL"
    ],
    "ans": 2,
    "exp": "TMS 40 GUD modelinde amortisman AYRILMAZ (0 TL). Yıl sonu GUD (23.500.000 TL) ile başlangıç değeri (20.000.000 TL) arasındaki +3.500.000 TL'lik artış doğrudan dönem Kâr/Zarar tablosuna gelir (kazanç) olarak yansıtılır.",
    "wrongExps": [
      "TMS 40 GUD modelinde amortisman ayrılmaz; 500.000 TL amortisman hesaplanması hatalıdır.",
      "GUD modelinde ne amortisman ayrılır ne de değer artışı OCI'ya yazılır.",
      null,
      "TMS 40 GUD modelinde değer artışı OCI'ya değil doğrudan Kâr/Zarar'a yazılır.",
      "GUD modelinde amortisman gideri sıfırdır; 500.000 TL amortisman ayrılmamalıdır."
    ],
    "tip": "TMS 40 GUD sorusunda 'faydalı ömür 40 yıl' bilgisi ÇELDİRİCİDİR! GUD modelinde amortisman her zaman SIFIRDIR.",
    "lawRef": "TMS 40 m.33–35",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_kgk",
      "s1015_spl_curr"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch8_tms40_gud_artis",
    "groupId": "k15_ch8_tms40_gud_artis",
    "pastPattern": true,
    "origin": "1015_b4"
  },
  {
    "id": "a4_44",
    "course_id": "1015",
    "ch": 8,
    "subtopic": "TMS 36 ve TMS 40 (Değer Düşüklüğü, YAG ve Geçişler)",
    "diff": "orta",
    "type": "mevzuat",
    "q": "TMS 40 kapsamında Maliyet Modelini seçen bir işletme, yatırım amaçlı gayrimenkullerini nasıl ölçer ve dipnotlarda hangi ek bilgiyi açıklamak zorundadır?",
    "opts": [
      "Amortisman ayırmadan tarihi maliyetle izler; dipnot açıklaması gerekmez",
      "TMS 16 Yeniden Değerleme Modelini uygular; gerçeğe uygun değeri açıklamaz",
      "Yalnızca arsa payı için amortisman ayırır; kira gelirini dipnotta gizler",
      "TMS 16 Maliyet Modeli ile izler ve GUD tutarını dipnotlarda açıklar",
      "Maliyet ve NGD'den düşük olanı ile izler; gerçeğe uygun değeri açıklamaz"
    ],
    "ans": 3,
    "exp": "TMS 40 m.56 ve m.79(e) uyarınca Maliyet Modelini seçen işletme, yatırım amaçlı gayrimenkullerini TMS 16 Maliyet Modeli hükümlerine göre (amortisman ve TMS 36 değer düşüklüğü düşülerek) ölçer; buna ek olarak finansal tablo dipnotlarında bu gayrimenkullerin gerçeğe uygun değerini açıklamak zorundadır.",
    "wrongExps": [
      "Maliyet modelinde amortisman ayrılır ve GUD dipnotta açıklanır.",
      "Maliyet modeli TMS 16'nın yeniden değerleme modelini değil, maliyet modelini esas alır.",
      "Arsa payı amortismana tabi değildir; bina amortismana tabidir.",
      null,
      "Maliyet ve NGD'den düşük olanı TMS 2 Stoklar ölçüm esasıdır, TMS 40 değildir."
    ],
    "tip": "TMS 40 Maliyet Modeli = Amortisman VAR + Değer Düşüklüğü VAR + Dipnotta GUD Açıklaması ZORUNLU!",
    "lawRef": "TMS 40 m.56, m.79(e)",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_kgk",
      "s1015_spl_curr"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch8_tms40_maliyet_modeli",
    "groupId": "k15_ch8_tms40_maliyet_modeli",
    "pastPattern": true,
    "origin": "1015_b4"
  },
  {
    "id": "a4_45",
    "course_id": "1015",
    "ch": 8,
    "subtopic": "TMS 36 ve TMS 40 (Değer Düşüklüğü, YAG ve Geçişler)",
    "diff": "orta",
    "type": "hesaplama",
    "q": "TMS 40 Gerçeğe Uygun Değer (GUD) modeliyle izlenen ve dönem başı defter değeri 25.000.000 TL olan bir alışveriş merkezinin dönem sonu gerçeğe uygun değeri 22.800.000 TL'ye düşmüştür. Bu değer düşüşü finansal tablolara nasıl yansıtılır?",
    "opts": [
      "2.200.000 TL Özkaynaklarda yeniden değerleme azalışı olarak düşülür",
      "2.200.000 TL gelecek dönemlere ertelenmiş gider olarak aktifleştirilir",
      "Önce amortisman ayrılır, kalan fark Özkaynaklara kaydedilir",
      "Yalnızca dipnotlarda açıklanır, defter değeri 25.000.000 TL olarak korunur",
      "2.200.000 TL doğrudan dönem Kâr/Zarar'ına değer azalışı zararı olarak yazılır"
    ],
    "ans": 4,
    "exp": "TMS 40 m.35 gereği GUD modelinde hem değer artışları hem değer azalışları (25.000.000 − 22.800.000 = 2.200.000 TL) oluştukları dönemde doğrudan Kâr/Zarar tablosuna yansıtılır; amortisman ayrılmaz ve OCI kullanılmaz.",
    "wrongExps": [
      "TMS 40 GUD modelinde değer azalışı Özkaynaklara (OCI) yazılmaz.",
      "Değer azalışı gelecek dönemlere ertelenemez, cari dönem zararıdır.",
      "GUD modelinde amortisman ayrılmaz ve OCI fonu kullanılmaz.",
      "GUD değişimi dipnotla geçiştirilemez; bilanço değeri 22.800.000 TL'ye indirilir.",
      null
    ],
    "tip": "TMS 40 GUD: Artış da Kâr/Zarar'a, Azalış da Kâr/Zarar'a! OCI hiç devreye girmez.",
    "lawRef": "TMS 40 m.35",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_kgk",
      "s1015_spl_curr"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch8_tms40_gud_azalis",
    "groupId": "k15_ch8_tms40_gud_azalis",
    "pastPattern": false,
    "origin": "1015_b4"
  },
  {
    "id": "a4_46",
    "course_id": "1015",
    "ch": 8,
    "subtopic": "TMS 36 ve TMS 40 (Değer Düşüklüğü, YAG ve Geçişler)",
    "diff": "orta",
    "type": "vaka",
    "q": "Bir şirket satın aldığı 10 katlı iş hanının 3 katını kendi genel müdürlüğü olarak kullanmakta, 7 katını ise üçüncü kişilere kiraya vermektedir. TMS 40'a göre bu karma kullanımlı gayrimenkul nasıl sınıflandırılır?",
    "opts": [
      "Katlar ayrı satılabiliyorsa 3 kat TMS 16, 7 kat TMS 40 olarak izlenir",
      "Çoğunluk kirada olduğu için katlar ayrı satılabilse bile binanın tamamı TMS 40 olarak izlenir",
      "İşletme binada yer aldığı için katlar ayrı satılabilse bile binanın tamamı TMS 16 olarak izlenir",
      "Katlar ayrı satılamıyorsa her durumda %50 TMS 16 ve %50 TMS 40 olarak bölünür",
      "Karma kullanımlı binalar her zaman TMS 2 Stoklar altında izlenir"
    ],
    "ans": 0,
    "exp": "TMS 40 m.10 uyarınca kısmen kendi kullanım, kısmen kiralama amaçlı gayrimenkullerde kısımlar ayrı olarak satılabiliyor (veya finansal kiralamaya konu edilebiliyor) ise ayrı ayrı muhasebeleştirilir (3 kat TMS 16, 7 kat TMS 40). Ayrı satılamıyorsa, yalnızca kendi kullanılan kısım ÖNEMSİZ ise tamamı YAG sayılır; önemliyse tamamı TMS 16 olur.",
    "wrongExps": [
      null,
      "Ayrı satılabilme şartı varsa çoğunluk kuralı uygulanmaz, her kısım kendi standardında ayrı izlenir.",
      "Ayrı satılabiliyorsa kiralanan 7 katın TMS 16'da değil TMS 40'ta izlenmesi gerekir.",
      "Ayrı satılamayan binada keyfi %50-%50 bölme yapılmaz; kendi kullanımın önemsiz olup olmadığına bakılır.",
      "Kira ve kendi kullanım amaçlı binalar olağan satış amacı taşımadığından TMS 2 kapsamına girmez."
    ],
    "tip": "TMS 40 m.10 Karma Kullanım Testi: Ayrı satılabiliyor mu? EVET → Ayır (TMS 16 + TMS 40). HAYIR → Kendi kullanım önemsizse tamamı TMS 40, önemliyse tamamı TMS 16!",
    "lawRef": "TMS 40 m.10",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_kgk",
      "s1015_spl_curr"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch8_tms40_karma_kullanim",
    "groupId": "k15_ch8_tms40_karma_kullanim",
    "pastPattern": true,
    "origin": "1015_b4"
  },
  {
    "id": "a4_47",
    "course_id": "1015",
    "ch": 8,
    "subtopic": "TMS 36 ve TMS 40 (Değer Düşüklüğü, YAG ve Geçişler)",
    "diff": "zor",
    "type": "vaka",
    "q": "Ayrı ayrı satılması mümkün olmayan tek tapulu bir ticari binanın %40'ını işletme kendi merkez ofisi olarak kullanmakta, %60'ını ise kiraya vermektedir. TMS 40 m.10 uyarınca bu binanın tamamı hangi standart kapsamında sınıflandırılmalıdır?",
    "opts": [
      "Tamamı TMS 40 Yatırım Amaçlı Gayrimenkuller kapsamında",
      "Tamamı TMS 16 Maddi Duran Varlıklar kapsamında",
      "%60'ı TMS 40, %40'ı TMS 16 kapsamında",
      "Tamamı TMS 2 Stoklar kapsamında",
      "Tamamı TFRS 16 Kullanım Hakkı Varlığı kapsamında"
    ],
    "ans": 1,
    "exp": "TMS 40 m.10 uyarınca kısımlar ayrı satılamıyorsa, gayrimenkulün tamamı ancak işletmenin kendi kullandığı kısmın ÖNEMSİZ bir pay olması halinde YAG sayılır. %40 gibi önemli bir oran kendi kullanımına ayrıldığı için binanın tamamı TMS 16 Maddi Duran Varlıklar olarak sınıflandırılır.",
    "wrongExps": [
      "Kendi kullanılan %40'lık pay önemsiz değildir; bu nedenle tamamı YAG olarak sınıflandırılamaz.",
      null,
      "Kısımlar ayrı satılamadığı için oran bazlı bölme yapılamaz; tamamı tek standartta izlenir.",
      "Bina olağan iş akışı içinde satılmak üzere elde tutulmadığından TMS 2 kapsamına girmez.",
      "İşletme binanın maliki olduğundan TFRS 16 kiracı kullanım hakkı varlığı söz konusu değildir."
    ],
    "tip": "Ayrı satılamayan karma binada %60 kirada olsa bile kendi kullanım %40 (önemli) ise TAMAMI TMS 16!",
    "lawRef": "TMS 40 m.10",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_kgk",
      "s1015_spl_curr"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch8_tms40_ayri_satilamayan",
    "groupId": "k15_ch8_tms40_ayri_satilamayan",
    "pastPattern": true,
    "origin": "1015_b4"
  },
  {
    "id": "a4_48",
    "course_id": "1015",
    "ch": 8,
    "subtopic": "TMS 36 ve TMS 40 (Değer Düşüklüğü, YAG ve Geçişler)",
    "diff": "zor",
    "type": "hesaplama",
    "q": "Bir işletme, kendi kullandığı (TMS 16 maliyet modeli) ve defter değeri 12.000.000 TL olan merkez binasını boşaltarak üçüncü kişilere kiraya vermiş ve TMS 40 Gerçeğe Uygun Değer (GUD) modeline transfer etmiştir. Kullanım değişikliği tarihindeki GUD 16.500.000 TL'dir. TMS 40'a göre 4.500.000 TL'lik pozitif fark nasıl muhasebeleştirilir?",
    "opts": [
      "Doğrudan dönem Kâr/Zarar tablosuna gelir olarak kaydedilir",
      "Geçmiş yıllar kârlarına doğrudan aktarılır",
      "Özkaynaklarda Yeniden Değerleme Artışı (OCI) olarak kaydedilir",
      "Ertelenmiş kira geliri olarak yükümlülük hesaplarına alınır",
      "Dikkate alınmaz; YAG bilançoya 12.000.000 TL ile aktarılır"
    ],
    "ans": 2,
    "exp": "TMS 40 m.61–62 uyarınca sahibi tarafından kullanılan bir gayrimenkul (TMS 16) GUD modeliyle izlenecek yatırım amaçlı gayrimenkule (TMS 40) transfer edildiğinde, geçiş tarihindeki defter değeri ile GUD arasındaki pozitif fark (4.500.000 TL) TMS 16'daki yeniden değerleme artışı gibi Özkaynaklara (Diğer Kapsamlı Gelir) kaydedilir.",
    "wrongExps": [
      "TMS 16 → TMS 40 (GUD) geçişindeki pozitif fark Kâr/Zarar'a değil OCI'ya yazılır (Kâr/Zarar, TMS 2 → TMS 40 içindir).",
      "Geçiş farkı doğrudan geçmiş yıl kârlarına değil, Özkaynaklarda yeniden değerleme artış fonuna alınır.",
      null,
      "Değerleme farkı kira yükümlülüğü veya ertelenmiş gelir değildir.",
      "GUD modeline geçişte varlık geçiş tarihindeki GUD olan 16.500.000 TL ile ölçülür."
    ],
    "tip": "TMS 16 → TMS 40 (GUD): Pozitif fark = ÖZKAYNAKLAR (OCI)! (Çünkü geçiş anına kadar o değer artışı TMS 16 döneminde oluştu.)",
    "lawRef": "TMS 40 m.61–62",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_kgk",
      "s1015_spl_curr"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch8_tms40_transfer_16_40_pozitif",
    "groupId": "k15_ch8_tms40_transfer_16_40_pozitif",
    "pastPattern": true,
    "origin": "1015_b4"
  },
  {
    "id": "a4_49",
    "course_id": "1015",
    "ch": 8,
    "subtopic": "TMS 36 ve TMS 40 (Değer Düşüklüğü, YAG ve Geçişler)",
    "diff": "zor",
    "type": "hesaplama",
    "q": "Kendi kullanımındaki (TMS 16, daha önce yeniden değerleme fonu bulunmayan) defter değeri 15.000.000 TL olan binasını boşaltarak kiraya veren işletme, binayı TMS 40 GUD modeline transfer etmiştir. Geçiş tarihindeki gerçeğe uygun değer 13.400.000 TL olduğuna göre 1.600.000 TL'lik negatif fark nasıl muhasebeleştirilir?",
    "opts": [
      "Özkaynaklarda negatif yeniden değerleme fonu olarak izlenir",
      "Geçmiş yıllar zararlarına doğrudan aktarılır",
      "Bina 15.000.000 TL ile transfer edilir, düşüş sonraki yıl yazılır",
      "Doğrudan dönem Kâr/Zarar tablosuna değer düşüklüğü zararı yazılır",
      "Ertelenmiş varlık hesabında 5 yıl boyunca itfa edilir"
    ],
    "ans": 3,
    "exp": "TMS 40 m.62(a) uyarınca TMS 16'dan TMS 40 (GUD) modeline geçişte defter değerinde oluşan azalış (15.000.000 − 13.400.000 = 1.600.000 TL), ilgili varlığa ait mevcut bir yeniden değerleme artış fonu yoksa doğrudan dönem Kâr/Zarar'ına zarar olarak kaydedilir.",
    "wrongExps": [
      "Özkaynaklarda negatif yeniden değerleme fonu oluşturulamaz.",
      "Geçiş tarihindeki değer düşüşü geçmiş yıl zararlarına değil cari dönem Kâr/Zarar'ına yazılır.",
      "GUD modeline geçiş anında varlık 13.400.000 TL'ye indirgenmek zorundadır.",
      null,
      "Değer düşüşü aktifleştirilip gelecek yıllara yayılamaz."
    ],
    "tip": "TMS 16 → TMS 40 (GUD): Pozitif fark → OCI (eski zarar yoksa); Negatif fark → Kâr/Zarar (mevcut OCI fonu yoksa)!",
    "lawRef": "TMS 40 m.62(a)",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_kgk",
      "s1015_spl_curr"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch8_tms40_transfer_16_40_negatif",
    "groupId": "k15_ch8_tms40_transfer_16_40_negatif",
    "pastPattern": true,
    "origin": "1015_b4"
  },
  {
    "id": "a4_50",
    "course_id": "1015",
    "ch": 8,
    "subtopic": "TMS 36 ve TMS 40 (Değer Düşüklüğü, YAG ve Geçişler)",
    "diff": "zor",
    "type": "hesaplama",
    "q": "Satılmak üzere inşa edilen ve TMS 2 Stoklar kapsamında 18.000.000 TL defter değeriyle izlenen bir rezidans bloğu, kira geliri elde etmek amacıyla uzun vadeli kiraya verilerek TMS 40 (GUD modeli) kapsamına transfer edilmiştir. Geçiş tarihindeki gerçeğe uygun değer 22.000.000 TL'dir. TMS 40'a göre 4.000.000 TL'lik fark nasıl muhasebeleştirilir?",
    "opts": [
      "Özkaynaklarda Yeniden Değerleme Artışı (OCI) olarak kaydedilir",
      "Geçmiş yıllar kârlarına doğrudan aktarılır",
      "Satış gerçekleşene kadar ertelenmiş gelir hesabında bekletilir",
      "Rezidans 18.000.000 TL ile aktarılır, fark muhasebeleştirilmez",
      "4.000.000 TL doğrudan dönem Kâr/Zarar tablosuna kazanç yazılır"
    ],
    "ans": 4,
    "exp": "TMS 40 m.63 uyarınca stoklardan (TMS 2) gerçeğe uygun değer modeliyle izlenecek yatırım amaçlı gayrimenkule (TMS 40) yapılan transferde, gayrimenkulün geçiş tarihindeki GUD'u (22.000.000 TL) ile önceki defter değeri (18.000.000 TL) arasındaki 4.000.000 TL'lik fark Özkaynaklara değil, doğrudan dönem Kâr/Zarar'ına yazılır.",
    "wrongExps": [
      "OCI kuralı yalnızca TMS 16 → TMS 40 geçişi içindir; TMS 2 → TMS 40 geçişinde fark Kâr/Zarar'a yazılır.",
      "Transfer kazancı geçmiş yıl kârlarına değil cari dönem Kâr/Zarar tablosuna yansıtılır.",
      "TMS 40 m.63 farkın ertelenmesini değil, geçiş tarihinde Kâr/Zarar'da muhasebeleştirilmesini emreder.",
      "GUD modeli uygulandığında yeni defter değeri 22.000.000 TL olur ve fark kayda alınır.",
      null
    ],
    "tip": "KRİTİK AYRIM: TMS 16 → TMS 40 (GUD) pozitif fark = OCI; TMS 2 (Stok) → TMS 40 (GUD) tüm fark = KÂR/ZARAR!",
    "lawRef": "TMS 40 m.63",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_kgk",
      "s1015_spl_curr"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch8_tms40_transfer_2_40",
    "groupId": "k15_ch8_tms40_transfer_2_40",
    "pastPattern": true,
    "origin": "1015_b4"
  },
  {
    "id": "a4_51",
    "course_id": "1015",
    "ch": 8,
    "subtopic": "TMS 36 ve TMS 40 (Değer Düşüklüğü, YAG ve Geçişler)",
    "diff": "zor",
    "type": "hesaplama",
    "q": "TMS 40 GUD modeliyle izlenen ve önceki dönem sonu defter değeri 30.000.000 TL olan bir ofis binası, işletmenin kendi genel müdürlüğü olarak kullanılmaya başlanmıştır (TMS 16'ya transfer). Kullanım değişikliği tarihindeki gerçeğe uygun değer 33.000.000 TL'dir. TMS 40'a göre binanın TMS 16'daki yeni maliyeti ve 3.000.000 TL'lik farkın muhasebeleştirilmesi nasıldır?",
    "opts": [
      "TMS 16 yeni maliyeti 33.000.000 TL'dir; 3.000.000 TL dönem Kâr/Zarar'ına kazanç yazılır",
      "TMS 16 yeni maliyeti 30.000.000 TL'dir; 3.000.000 TL kayda alınmaz",
      "TMS 16 yeni maliyeti 33.000.000 TL'dir; 3.000.000 TL Özkaynaklara (OCI) yazılır",
      "TMS 16 yeni maliyeti ilk satın alma tarihindeki tarihi maliyettir",
      "TMS 16 yeni maliyeti 33.000.000 TL'dir; 3.000.000 TL geçmiş yıl kârlarına aktarılır"
    ],
    "ans": 0,
    "exp": "TMS 40 m.60 uyarınca GUD modeliyle izlenen bir YAG'dan TMS 16'ya (veya TMS 2'ye) transfer yapıldığında, kullanım değişikliği tarihindeki GUD (33.000.000 TL) sonraki muhasebeleştirmeler için yeni varsayılan maliyet olur. Geçiş tarihine kadar YAG kapsamında oluşan 3.000.000 TL'lik GUD artışı ise TMS 40 gereği dönem Kâr/Zarar'ına yazılır.",
    "wrongExps": [
      null,
      "Önceki dönem sonu değeri değil, kullanım değişikliği tarihindeki GUD (33.000.000 TL) yeni maliyet olur.",
      "Geçiş tarihine kadar bina TMS 40 GUD modelinde olduğundan 3.000.000 TL fark OCI'ya değil Kâr/Zarar'a yazılır.",
      "İlk tarihi maliyete dönülmez; geçiş tarihindeki GUD varsayılan maliyet kabul edilir.",
      "GUD değişimi geçmiş yıl kârlarına değil cari dönem Kâr/Zarar tablosuna kaydedilir."
    ],
    "tip": "TMS 40 (GUD) → TMS 16 veya TMS 2: Geçiş tarihindeki GUD = Yeni varsayılan MALİYET! (Geçişe kadarki GUD farkı Kâr/Zarar'a.)",
    "lawRef": "TMS 40 m.60",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_kgk",
      "s1015_spl_curr"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch8_tms40_transfer_40_16",
    "groupId": "k15_ch8_tms40_transfer_40_16",
    "pastPattern": true,
    "origin": "1015_b4"
  },
  {
    "id": "a4_52",
    "course_id": "1015",
    "ch": 8,
    "subtopic": "TMS 36 ve TMS 40 (Değer Düşüklüğü, YAG ve Geçişler)",
    "diff": "orta",
    "type": "mevzuat",
    "q": "TMS 40'a göre bir gayrimenkulün yatırım amaçlı gayrimenkul sınıfına veya bu sınıftan başka bir sınıfa transfer edilebilmesi için temel şart nedir?",
    "opts": [
      "Yönetim kurulunun gelecekte satış yapmayı planladığına dair niyet beyanı",
      "Gayrimenkulün kullanımında fiili bir değişiklik meydana gelmesi",
      "Gayrimenkulün gerçeğe uygun değerinin en az %20 oranında artması",
      "Hesap döneminin sona ermesi ve vergi dairesinden onay alınması",
      "Kiracının kira bedelini ödemede 90 gün gecikmesi"
    ],
    "ans": 1,
    "exp": "TMS 40 m.57 uyarınca YAG sınıfına veya bu sınıftan transferler yalnızca ve yalnızca gayrimenkulün kullanımında bir değişiklik meydana geldiğinde yapılır. Yönetimin tek başına niyet değişikliği kullanım değişikliği kanıtı sayılmaz.",
    "wrongExps": [
      "TMS 40 m.57 gereği yönetimin niyet değişikliği tek başına transfer için yeterli kanıt değildir.",
      null,
      "Değer artışı transfer şartı değildir; fiili kullanım değişikliği aranır.",
      "Transfer dönem sonuna veya vergi dairesi onayına bağlı değildir.",
      "Kiracının ödeme gecikmesi kullanım değişikliği oluşturmaz."
    ],
    "tip": "TMS 40 m.57: Sadece NİYET değişikliği transfer için YETMEZ; FİİLİ kullanım değişikliği şarttır!",
    "lawRef": "TMS 40 m.57",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_kgk",
      "s1015_spl_curr"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch8_tms40_transfer_sart",
    "groupId": "k15_ch8_tms40_transfer_sart",
    "pastPattern": true,
    "origin": "1015_b4"
  },
  {
    "id": "a4_53",
    "course_id": "1015",
    "ch": 8,
    "subtopic": "TMS 36 ve TMS 40 (Değer Düşüklüğü, YAG ve Geçişler)",
    "diff": "orta",
    "type": "vaka",
    "q": "Bir şirket sahip olduğu oteli kendisi işletmekte ve misafirlerine konaklama, restoran ve oda servisi gibi kapsamlı yan hizmetler sunmaktadır. TMS 40'a göre bu otel binası nasıl sınıflandırılır?",
    "opts": [
      "Kira benzeri oda geliri sağladığı için TMS 40 Yatırım Amaçlı Gayrimenkul olarak",
      "Oda satışı yapıldığı için TMS 2 Stoklar olarak",
      "Sunulan yan hizmetler önemli olduğu için TMS 16 (sahibinin kullandığı) olarak",
      "Yalnızca arsa payı TMS 40, bina kısmı TMS 16 olarak",
      "Müşteri sözleşmesi içerdiği için TFRS 15 sözleşme varlığı olarak"
    ],
    "ans": 2,
    "exp": "TMS 40 m.11–12 uyarınca gayrimenkul sahibinin kullanıcılara sunduğu yan hizmetler (güvenlik, bakım vb.) bir bütün olarak önemsizse gayrimenkul YAG sayılır; ancak sahibi tarafından işletilen bir otelde olduğu gibi sunulan hizmetler sözleşmenin önemli bir parçasıysa gayrimenkul TMS 16 kapsamında sahibi tarafından kullanılan gayrimenkul olarak sınıflandırılır.",
    "wrongExps": [
      "Sahibi tarafından işletilen otelde sunulan hizmetler çok önemli olduğundan YAG sayılmaz.",
      "Otel binası satılmak için değil hizmet üretiminde kullanılmak için elde tutulmaktadır.",
      null,
      "Otel binası ile arsası birlikte TMS 16 kapsamında değerlendirilir.",
      "Otel binası fiziksel bir maddi duran varlıktır, TFRS 15 sözleşme varlığı değildir."
    ],
    "tip": "TMS 40 m.11–12 Yan Hizmet Testi: Ofis binasında basit güvenlik/bakım = Önemsiz (TMS 40); Sahibi tarafından işletilen Otel = Önemli hizmet (TMS 16)!",
    "lawRef": "TMS 40 m.11–12",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_kgk",
      "s1015_spl_curr"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch8_tms40_yan_hizmet",
    "groupId": "k15_ch8_tms40_yan_hizmet",
    "pastPattern": true,
    "origin": "1015_b4"
  },
  {
    "id": "a4_54",
    "course_id": "1015",
    "ch": 8,
    "subtopic": "TMS 36 ve TMS 40 (Değer Düşüklüğü, YAG ve Geçişler)",
    "diff": "zor",
    "type": "mevzuat",
    "q": "TMS 40 uyarınca bir işletme yatırım amaçlı gayrimenkullerinde Gerçeğe Uygun Değer (GUD) Modelini seçtikten sonra Maliyet Modeline geri dönmek istemektedir. Standart bu politika değişikliğini nasıl değerlendirir?",
    "opts": [
      "İşletme her hesap dönemi başında iki model arasında serbestçe geçiş yapabilir",
      "Yalnızca yönetim kurulu kararıyla istenen gayrimenkul için maliyet modeline dönülebilir",
      "Maliyet modeline geçişte önceki tüm GUD kazançları Özkaynaklara aktarılır",
      "Piyasa değerlerinin düştüğü yıllarda maliyet modeline geçiş zorunludur",
      "GUD modelinden maliyet modeline dönüşün daha uygun sunum sağlaması son derece olasılık dışıdır"
    ],
    "ans": 4,
    "exp": "TMS 40 m.31 uyarınca muhasebe politikası değişikliği yalnızca daha ihtiyaca uygun sunum sağlıyorsa yapılır ve standart 'gerçeğe uygun değer modelinden maliyet modeline yapılan bir değişikliğin daha uygun bir sunum sağlaması son derece olasılık dışıdır' hükmünü açıkça koymuştur.",
    "wrongExps": [
      "TMS 8 ve TMS 40 m.31 uyarınca modeller arasında keyfi ve serbest geçiş yapılamaz.",
      "Tek bir gayrimenkul için farklı model seçilemez; seçilen politika tüm YAG'lara uygulanır.",
      "Böyle bir geçiş ve OCI aktarımı standartta öngörülmemiştir.",
      "Piyasa düşüşü model değişikliği gerekçesi olamaz; düşüş Kâr/Zarar'a yansıtılır.",
      null
    ],
    "tip": "TMS 40 m.31: Maliyet → GUD geçişi daha uygun sunum sağlayabilir; ancak GUD → Maliyet dönüşü 'SON DERECE OLASILIK DIŞIDIR'!",
    "lawRef": "TMS 40 m.30–31",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_kgk",
      "s1015_spl_curr"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch8_tms40_politika_degisikligi",
    "groupId": "k15_ch8_tms40_politika_degisikligi",
    "pastPattern": false,
    "origin": "1015_b4"
  },
  {
    "id": "a4_55",
    "course_id": "1015",
    "ch": 8,
    "subtopic": "TMS 36 ve TMS 40 (Değer Düşüklüğü, YAG ve Geçişler)",
    "diff": "zor",
    "type": "vaka",
    "q": "Bir ana ortaklık, sahip olduğu iş merkezini kendi bağlı ortaklığına faaliyet kiralamasıyla kiraya vermiştir. Bağlı ortaklık bu binayı kendi idari merkezi olarak kullanmaktadır. TMS 40'a göre bu bina ana ortaklığın bireysel finansal tablolarında ve grubun konsolide finansal tablolarında sırasıyla nasıl sınıflandırılır?",
    "opts": [
      "Bireysel: TMS 16 / Konsolide: TMS 40",
      "Bireysel: TMS 40 / Konsolide: TMS 40",
      "Bireysel: TMS 16 / Konsolide: TMS 16",
      "Bireysel: TMS 40 / Konsolide: TMS 16",
      "Bireysel: TMS 2 / Konsolide: TMS 16"
    ],
    "ans": 3,
    "exp": "TMS 40 m.15 uyarınca ana ortaklığın bireysel (ayrı) finansal tablolarında bina başka bir tüzel kişiye kiraya verildiği için Yatırım Amaçlı Gayrimenkul (TMS 40) sayılır. Ancak konsolide finansal tablolarda grup tek bir ekonomik birim olarak ele alındığından bina grubun kendi kullanımındadır ve TMS 16 Maddi Duran Varlık olarak sınıflandırılır.",
    "wrongExps": [
      "Sıralama ters verilmiştir; bireyselde kira geliri elde edildiği için TMS 40, konsolidede TMS 16 olur.",
      "Konsolide tablolarda grup içi kiralama elimine edilir ve bina grubun kendi kullanımında sayılır.",
      "Ana ortaklığın bireysel tablolarında bina üçüncü taraf niteliğindeki bağlı ortaklığa kiralandığından TMS 40'tır.",
      null,
      "Bina satılmak üzere elde tutulmadığından bireysel tablolarda TMS 2 olmaz."
    ],
    "tip": "TMS 40 m.15 Grup İçi Kiralama: Bireysel tablo = TMS 40 (YAG) | Konsolide tablo = TMS 16 (Kendi Kullanım)!",
    "lawRef": "TMS 40 m.15",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_kgk",
      "s1015_spl_curr"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch8_tms40_grup_ici",
    "groupId": "k15_ch8_tms40_grup_ici",
    "pastPattern": true,
    "origin": "1015_b4"
  },
  {
    "id": "a4_56",
    "course_id": "1015",
    "ch": 8,
    "subtopic": "TFRS 15 ve TFRS 16 (Hasılat ve Kiralamalar)",
    "diff": "kolay",
    "type": "mevzuat",
    "q": "TFRS 15 Müşteri Sözleşmelerinden Hasılat standardının temelini oluşturan 5 aşamalı hasılat modelinin doğru sırası aşağıdakilerden hangisidir?",
    "opts": [
      "Sözleşmeyi tanımla → İşlem bedelini belirle → Edim yükümlülüklerini tanımla → Hasılatı kaydet → Bedeli dağıt",
      "Edim yükümlülüklerini tanımla → Sözleşmeyi tanımla → İşlem bedelini belirle → Bedeli dağıt → Hasılatı kaydet",
      "İşlem bedelini belirle → Sözleşmeyi tanımla → Bedeli dağıt → Edim yükümlülüklerini tanımla → Hasılatı kaydet",
      "Sözleşmeyi tanımla → Edim yükümlülüklerini tanımla → Bedeli dağıt → İşlem bedelini belirle → Hasılatı kaydet",
      "Sözleşme → Edim yükümlülükleri → İşlem bedeli → Bedel dağıtımı → Hasılat kaydı"
    ],
    "ans": 4,
    "exp": "TFRS 15'in 5 aşamalı modeli şu sırayı izler: (1) Müşteri ile sözleşmenin tanımlanması, (2) Sözleşmedeki edim yükümlülüklerinin tanımlanması, (3) İşlem bedelinin belirlenmesi, (4) İşlem bedelinin edim yükümlülüklerine dağıtılması, (5) İşletme edim yükümlülüğünü yerine getirdikçe (zamana yayılı) veya yerine getirdiğinde (belirli bir anda) hasılatın finansal tablolara alınması.",
    "wrongExps": [
      "Edim yükümlülükleri işlem bedelinden önce tanımlanır ve bedel dağıtımı hasılattan önce yapılır.",
      "İlk aşama edim yükümlülükleri değil, geçerli bir müşteri sözleşmesinin tanımlanmasıdır.",
      "İşlem bedeli belirlenmeden önce sözleşme ve edim yükümlülükleri tanımlanmalıdır.",
      "İşlem bedeli belirlenmeden edim yükümlülüklerine dağıtım yapılamaz.",
      null
    ],
    "tip": "TFRS 15 5 Aşama: (1) Sözleşme → (2) Edim Yükümlülüğü → (3) İşlem Bedeli → (4) Dağıtım → (5) Hasılat Kaydı.",
    "lawRef": "TFRS 15 m.9–46",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_kgk",
      "s1015_spl_curr"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch8_tfrs15_5_asama",
    "groupId": "k15_ch8_tfrs15_5_asama",
    "pastPattern": true,
    "origin": "1015_b4"
  },
  {
    "id": "a4_57",
    "course_id": "1015",
    "ch": 8,
    "subtopic": "TFRS 15 ve TFRS 16 (Hasılat ve Kiralamalar)",
    "diff": "orta",
    "type": "coklu",
    "q": "TFRS 15 m.35 uyarınca bir inşaat sözleşmesinde hasılatın 'zamana yayılı' (over time) olarak muhasebeleştirilebilmesi için aşağıdaki kriterlerden hangilerinin sağlanması gerekir?\nI. Müşterinin işletmenin edimini yerine getirmesiyle eşzamanlı olarak faydayı elde edip tüketmesi\nII. İşletmenin ediminin, müşterinin kontrolündeki bir varlığı (ör. müşterinin arsası üzerindeki binayı) oluşturması veya geliştirmesi\nIII. İşletmenin ediminin kendisi için alternatif kullanımı olmayan bir varlık oluşturması ve o ana kadar tamamlanan edim için icra edilebilir ödeme hakkının bulunması",
    "opts": [
      "Bu üç kriterden en az birinin sağlanması yeterlidir",
      "Bu üç kriterin tamamının aynı anda birlikte sağlanması zorunludur",
      "Yalnızca I ve II. kriterlerin birlikte sağlanması gerekir",
      "Yalnızca III. kriterin sağlanması gerekir; I ve II yeterli değildir",
      "Yalnızca sözleşme süresinin 12 ayı aşması yeterlidir"
    ],
    "ans": 0,
    "exp": "TFRS 15 m.35 uyarınca zamana yayılı (over time) hasılat muhasebeleştirmesi için sayılan üç kriterden (a, b veya c) EN AZ BİRİNİN sağlanması yeterlidir. Hiçbiri sağlanmıyorsa hasılat kontrolün devredildiği belirli bir anda (point in time) muhasebeleştirilir.",
    "wrongExps": [
      null,
      "Üç kriterin aynı anda sağlanması gerekmez; herhangi birinin karşılanması zamana yayılı hasılat için yeterlidir.",
      "I ve II'nin birlikte sağlanması şart değildir; tek başlarına da yeterlidirler.",
      "I ve II. kriterler de TFRS 15 m.35'te bağımsız olarak zamana yayılı hasılat sağlayan kriterlerdir.",
      "Sözleşme süresinin uzunluğu tek başına zamana yayılı hasılat kriteri değildir."
    ],
    "tip": "TFRS 15 m.35 Zamana Yayılı 3 Kriter: (1) Eşzamanlı tüketim VEYA (2) Müşteri kontrolündeki varlık üzerinde inşa VEYA (3) Alternatif kullanım yok + İcra edilebilir ödeme hakkı. BİRİ YETER!",
    "lawRef": "TFRS 15 m.35",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_kgk",
      "s1015_spl_curr"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch8_tfrs15_zamana_yayili",
    "groupId": "k15_ch8_tfrs15_zamana_yayili",
    "pastPattern": true,
    "origin": "1015_b4"
  },
  {
    "id": "a4_58",
    "course_id": "1015",
    "ch": 8,
    "subtopic": "TFRS 15 ve TFRS 16 (Hasılat ve Kiralamalar)",
    "diff": "orta",
    "type": "vaka",
    "q": "Bir müteahhit, müşterinin tapulu arsası üzerine anahtar teslimi fabrika binası inşa etmek üzere sözleşme imzalamıştır. İnşaat ilerledikçe yapı üzerindeki yasal ve fiili kontrol arsa sahibi olan müşteriye aittir. TFRS 15'e göre bu inşaat sözleşmesinden doğan hasılat nasıl muhasebeleştirilir?",
    "opts": [
      "Fabrika tamamen bitirilip anahtarı teslim edildiği belirli bir anda (point in time)",
      "Müşteri kontrolündeki varlık üzerinde inşa yapıldığı için zamana yayılı olarak",
      "Yalnızca nakit tahsilat yapıldıkça kasa esasına göre",
      "Garanti süresi dolduğunda tek seferde",
      "Kira geliri gibi TFRS 16 kapsamında"
    ],
    "ans": 1,
    "exp": "TFRS 15 m.35(b) uyarınca işletmenin edimi, oluşturulduğu veya geliştirildiği ölçüde müşterinin kontrol ettiği bir varlığı (müşterinin arsası üzerindeki bina) oluşturuyorsa, kontrol zamana yayılı olarak müşteriye geçer ve hasılat ilerleme ölçümüne göre zamana yayılı (over time) muhasebeleştirilir.",
    "wrongExps": [
      "Kontrol inşaat süresince müşteride olduğundan teslim anına kadar beklenmesi TFRS 15 m.35(b)'ye aykırıdır.",
      null,
      "TFRS 15 nakit tahsilat esasını değil, kontrolün devri (tahakkuk) esasını uygular.",
      "Garanti süresinin bitimi hasılat muhasebeleştirmesini ertelemez.",
      "Taahhüt inşaat sözleşmesi kiralama değildir, TFRS 15 kapsamındadır."
    ],
    "tip": "Müşterinin arsası üzerine inşaat = TFRS 15 m.35(b) = ZAMANA YAYILI (Over Time) hasılat!",
    "lawRef": "TFRS 15 m.35(b)",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_kgk",
      "s1015_spl_curr"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch8_tfrs15_musteri_arsasi",
    "groupId": "k15_ch8_tfrs15_musteri_arsasi",
    "pastPattern": true,
    "origin": "1015_b4"
  },
  {
    "id": "a4_59",
    "course_id": "1015",
    "ch": 8,
    "subtopic": "TFRS 15 ve TFRS 16 (Hasılat ve Kiralamalar)",
    "diff": "orta",
    "type": "vaka",
    "q": "Bir yap-sat müteahhidi kendi arsası üzerinde standart tipte 100 daire inşa etmekte ve müşterilerle ön satış sözleşmeleri yapmaktadır. Müşteri sözleşmeyi feshederse müteahhit daireyi başka bir alıcıya satabilmekte ve o ana kadar yapılan işin tamamı için icra edilebilir ödeme hakkına sahip bulunmamaktadır. TFRS 15'e göre bu daire satışlarının hasılatı ne zaman muhasebeleştirilir?",
    "opts": [
      "Ön satış sözleşmesi imzalanıp peşinat alındığı anda",
      "İnşaat ilerledikçe her dönem tamamlanma yüzdesine göre zamana yayılı olarak",
      "Dairenin kontrolünün müşteriye devredildiği belirli bir anda",
      "İnşaat ruhsatının alındığı tarihte",
      "Belediyeden temel üstü vizesi alındığında"
    ],
    "ans": 2,
    "exp": "TFRS 15 m.35'teki üç kriterden hiçbiri (eşzamanlı tüketim, müşteri arsası üzerinde inşa veya alternatif kullanım olmaması + icra edilebilir ödeme hakkı) sağlanmadığından, standart konut satışında hasılat TFRS 15 m.38 uyarınca dairenin kontrolünün müşteriye devredildiği BELİRLİ BİR ANDA (point in time) muhasebeleştirilir. Önceden alınan peşinatlar sözleşme yükümlülüğü (avans) olarak izlenir.",
    "wrongExps": [
      "Sözleşme imzası ve peşinat tahsilatı kontrol devri değildir; peşinat sözleşme yükümlülüğüdür.",
      "TFRS 15 m.35 kriterleri sağlanmadığı için zamana yayılı (tamamlanma yüzdesi) yöntemi uygulanamaz.",
      null,
      "İnşaat ruhsatı alınması müşteriye kontrol devri anlamına gelmez.",
      "Temel üstü vizesi idari bir aşamadır, hasılat doğurmaz."
    ],
    "tip": "Standart yap-sat konut (kendi arsan + başkasına satabilirsin + icra edilebilir hak yok) = BELİRLİ BİR ANDA (Point in Time) hasılat!",
    "lawRef": "TFRS 15 m.35, m.38",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_kgk",
      "s1015_spl_curr"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch8_tfrs15_belirli_an",
    "groupId": "k15_ch8_tfrs15_belirli_an",
    "pastPattern": true,
    "origin": "1015_b4"
  },
  {
    "id": "a4_60",
    "course_id": "1015",
    "ch": 8,
    "subtopic": "TFRS 15 ve TFRS 16 (Hasılat ve Kiralamalar)",
    "diff": "orta",
    "type": "hesaplama",
    "q": "Zamana yayılı hasılat kriterlerini sağlayan bir inşaat sözleşmesinin toplam bedeli 50.000.000 TL, toplam tahmini maliyeti 40.000.000 TL'dir. 1. yıl sonunda gerçekleşen fiili maliyet 16.000.000 TL olduğuna göre, TFRS 15 maliyet esaslı girdi (tamamlanma oranı) yöntemine göre 1. yılda muhasebeleştirilecek hasılat ve brüt kâr kaç TL'dir?",
    "opts": [
      "Hasılat 16.000.000 TL; Brüt kâr 0 TL",
      "Hasılat 25.000.000 TL; Brüt kâr 9.000.000 TL",
      "Hasılat 20.000.000 TL; Brüt kâr 10.000.000 TL",
      "Hasılat 20.000.000 TL; Brüt kâr 4.000.000 TL",
      "Hasılat 18.000.000 TL; Brüt kâr 2.000.000 TL"
    ],
    "ans": 3,
    "exp": "Tamamlanma oranı = Gerçekleşen Maliyet / Toplam Tahmini Maliyet = 16.000.000 / 40.000.000 = %40'tır. 1. yıl hasılatı = 50.000.000 × %40 = 20.000.000 TL'dir. 1. yıl brüt kârı = Hasılat − Maliyet = 20.000.000 − 16.000.000 = 4.000.000 TL (veya toplam beklenen 10.000.000 TL kârın %40'ı) olur.",
    "wrongExps": [
      "16.000.000 TL maliyet tutarıdır; tamamlanma oranı güvenilir ölçülebildiğinden kâr marjlı hasılat yazılır.",
      "Tamamlanma oranı %50 değil %40'tır (16M / 40M).",
      "10.000.000 TL projenin tamamının beklenen brüt kârıdır; 1. yıl payı bunun %40'ı olan 4.000.000 TL'dir.",
      null,
      "50.000.000 × %40 = 20.000.000 TL'dir, 18.000.000 TL değil."
    ],
    "tip": "Maliyet Esaslı Tamamlanma Oranı = Fiili Maliyet / Toplam Tahmini Maliyet. Hasılat = Sözleşme Bedeli × Oran.",
    "lawRef": "TFRS 15 m.39–41, B18",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_kgk",
      "s1015_spl_curr"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch8_tfrs15_tamamlanma_y1",
    "groupId": "k15_ch8_tfrs15_tamamlanma_y1",
    "pastPattern": true,
    "origin": "1015_b4"
  },
  {
    "id": "a4_61",
    "course_id": "1015",
    "ch": 8,
    "subtopic": "TFRS 15 ve TFRS 16 (Hasılat ve Kiralamalar)",
    "diff": "zor",
    "type": "hesaplama",
    "q": "Toplam sözleşme bedeli 50.000.000 TL ve toplam tahmini maliyeti 40.000.000 TL olan zamana yayılı bir inşaat projesinde 1. yılda 20.000.000 TL hasılat muhasebeleştirilmiştir. 2. yıl sonunda kümülatif (toplam) gerçekleşen maliyet 30.000.000 TL'ye ulaşmış olup toplam tahmini maliyet 40.000.000 TL olarak değişmemiştir. TFRS 15'e göre YALNIZCA 2. yılda muhasebeleştirilecek hasılat kaç TL'dir?",
    "opts": [
      "37.500.000 TL",
      "30.000.000 TL",
      "20.000.000 TL",
      "15.000.000 TL",
      "17.500.000 TL"
    ],
    "ans": 4,
    "exp": "2. yıl sonu kümülatif tamamlanma oranı = 30.000.000 / 40.000.000 = %75'tir. 2. yıl sonu kümülatif hasılat = 50.000.000 × %75 = 37.500.000 TL olur. 1. yılda zaten 20.000.000 TL hasılat yazıldığı için yalnızca 2. yıl hasılatı = 37.500.000 − 20.000.000 = 17.500.000 TL'dir.",
    "wrongExps": [
      "37.500.000 TL iki yılın kümülatif hasılatıdır; 1. yıl hasılatı (20.000.000 TL) düşülmelidir.",
      "30.000.000 TL kümülatif maliyet tutarıdır, 2. yıl hasılatı değildir.",
      "20.000.000 TL 1. yılın hasılatıdır; 2. yıldaki ilerleme %35'tir (%75 − %40).",
      "50.000.000 × %35 = 17.500.000 TL'dir, 15.000.000 TL değil.",
      null
    ],
    "tip": "2. Yıl Hasılatı = (2. Yıl Kümülatif Hasılat) − (1. Yıl Hasılatı). Kümülatif tutarı doğrudan 2. yıl diye işaretleme!",
    "lawRef": "TFRS 15 m.43",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_kgk",
      "s1015_spl_curr"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch8_tfrs15_tamamlanma_y2",
    "groupId": "k15_ch8_tfrs15_tamamlanma_y2",
    "pastPattern": true,
    "origin": "1015_b4"
  },
  {
    "id": "a4_62",
    "course_id": "1015",
    "ch": 8,
    "subtopic": "TFRS 15 ve TFRS 16 (Hasılat ve Kiralamalar)",
    "diff": "zor",
    "type": "hesaplama",
    "q": "Sözleşme bedeli 60.000.000 TL olan bir taahhüt projesinde 1. yıl sonunda gerçekleşen maliyet 15.000.000 TL, toplam tahmini maliyet 50.000.000 TL olduğu için 18.000.000 TL hasılat ve 3.000.000 TL brüt kâr yazılmıştır. 2. yıl sonunda kümülatif maliyet 36.000.000 TL'ye çıkmış ve artan malzeme fiyatları nedeniyle toplam tahmini maliyet 60.000.000 TL'ye revize edilmiştir. 2. yılda muhasebeleştirilecek hasılat ve brüt kâr/zarar nedir?",
    "opts": [
      "2. yıl hasılatı 18.000.000 TL; 2. yıl brüt zararı 3.000.000 TL",
      "2. yıl hasılatı 36.000.000 TL; 2. yıl brüt kârı 0 TL",
      "2. yıl hasılatı 21.000.000 TL; 2. yıl brüt kârı 0 TL",
      "2. yıl hasılatı 18.000.000 TL; 2. yıl brüt kârı 3.000.000 TL",
      "2. yıl hasılatı 15.000.000 TL; 2. yıl brüt zararı 6.000.000 TL"
    ],
    "ans": 0,
    "exp": "2. yıl sonu kümülatif tamamlanma = 36.000.000 / 60.000.000 = %60 → Kümülatif hasılat = 60.000.000 × %60 = 36.000.000 TL. 2. yıl hasılatı = 36.000.000 − 18.000.000 = 18.000.000 TL'dir. 2. yıl maliyeti = 36.000.000 − 15.000.000 = 21.000.000 TL olduğundan 2. yıl brüt kâr/zararı = 18.000.000 − 21.000.000 = −3.000.000 TL (brüt zarar) olur.",
    "wrongExps": [
      null,
      "36.000.000 TL ve 0 TL kümülatif tutarlardır; 1. yıl rakamları düşülerek 2. yıl bulunmalıdır.",
      "2. yıl hasılatı 2. yıl maliyeti kadar değil, kümülatif hasılat farkı olan 18.000.000 TL kadardır.",
      "2. yıl maliyeti (21M) 2. yıl hasılatından (18M) büyük olduğu için kâr değil 3.000.000 TL zarar oluşur.",
      "Kümülatif hasılat 36.000.000 TL olduğundan 2. yıl hasılatı 15.000.000 TL değil 18.000.000 TL'dir."
    ],
    "tip": "Tahmini maliyet revizyonu kümülatif yakalama (catch-up) etkisi yaratır: Kümülatif Hasılat − Önceki Hasılat = Cari Yıl Hasılatı!",
    "lawRef": "TFRS 15 m.43",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_kgk",
      "s1015_spl_curr"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch8_tfrs15_maliyet_revizyon",
    "groupId": "k15_ch8_tfrs15_maliyet_revizyon",
    "pastPattern": true,
    "origin": "1015_b4"
  },
  {
    "id": "a4_63",
    "course_id": "1015",
    "ch": 8,
    "subtopic": "TFRS 15 ve TFRS 16 (Hasılat ve Kiralamalar)",
    "diff": "zor",
    "type": "mevzuat",
    "q": "TFRS 15 kapsamında bir inşaat sözleşmesinde erken aşamada ilerlemenin makul ölçüde ölçülemediği, ancak katlanılan maliyetlerin geri kazanılmasının beklendiği durumda hasılat nasıl muhasebeleştirilir?",
    "opts": [
      "Sözleşme tamamen bitene kadar hem hasılat hem maliyet sıfır yazılır",
      "İlerleme ölçülebilene kadar yalnızca katlanılan maliyet tutarı kadar (sıfır kârla) hasılat yazılır",
      "Tahmini ortalama sektör kâr marjı üzerinden hasılat hesaplanır",
      "Müşteriden alınan avansların tamamı hasılat kaydedilir",
      "Sözleşme bedeli proje süresine eşit bölünerek doğrusal hasılat yazılır"
    ],
    "ans": 1,
    "exp": "TFRS 15 m.45 uyarınca bir edim yükümlülüğünün sonucu makul olarak ölçülemiyorsa, ancak işletme edim yükümlülüğünü yerine getirirken katlandığı maliyetleri geri kazanmayı bekliyorsa, sonuç makul olarak ölçülebilene kadar yalnızca katlanılan maliyet tutarı kadar hasılat (sıfır kâr marjı ile) finansal tablolara alınır.",
    "wrongExps": [
      "Maliyetlerin geri kazanılması bekleniyorsa hasılat sıfır değil, maliyet tutarı kadar yazılır.",
      null,
      "Sonuç güvenilir ölçülemezken tahmini kâr marjı üzerinden kâr yazılamaz.",
      "Alınan avanslar hasılat değil sözleşme yükümlülüğüdür.",
      "İlerleme ölçülemiyorsa süre bazlı doğrusal hasılat yazılamaz."
    ],
    "tip": "TFRS 15 m.45: İlerleme ölçülemiyor ama maliyet kurtarılacaksa → Hasılat = Maliyet (Sıfır Kâr Yöntemi)!",
    "lawRef": "TFRS 15 m.45",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_kgk",
      "s1015_spl_curr"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch8_tfrs15_sifir_kar",
    "groupId": "k15_ch8_tfrs15_sifir_kar",
    "pastPattern": false,
    "origin": "1015_b4"
  },
  {
    "id": "a4_64",
    "course_id": "1015",
    "ch": 8,
    "subtopic": "TFRS 15 ve TFRS 16 (Hasılat ve Kiralamalar)",
    "diff": "orta",
    "type": "karsilastirma",
    "q": "TFRS 15 kapsamında inşaat işletmelerinin bilançosunda yer alan 'Sözleşme Varlığı' ile 'Ticari Alacak' arasındaki temel fark nedir?",
    "opts": [
      "Sözleşme varlığı yalnızca dövizli projelerde, ticari alacak TL projelerde kullanılır",
      "Ticari alacak uzun vadeli, sözleşme varlığı ise her zaman kısa vadelidir",
      "Ticari alacak koşulsuz bir ödeme hakkıdır; sözleşme varlığı ek şartların tamamlanmasına bağlıdır",
      "Sözleşme varlığı pasif (yükümlülük) hesabıdır, ticari alacak aktif hesabıdır",
      "İkisi arasında fark yoktur, aynı tutar istenen başlıkta raporlanabilir"
    ],
    "ans": 2,
    "exp": "TFRS 15 m.107–108 uyarınca ticari alacak, bedelin ödenmesinin yalnızca zamanın geçmesine bağlı olduğu koşulsuz bir hak iken; sözleşme varlığı, işletmenin müşteriye devrettiği mal/hizmetler karşılığında bedele hak kazanmasının zamanın geçmesi dışında başka bir şarta (ör. sözleşmedeki diğer aşamaların tamamlanması veya hakediş onayı) bağlı olduğu aktif kalemidir.",
    "wrongExps": [
      "Ayrım para birimine değil, ödeme hakkının koşulsuz olup olmamasına dayanır.",
      "Her iki kalem de vadesine göre kısa veya uzun vadeli olabilir.",
      null,
      "Sözleşme varlığı pasif değil aktif bir kalemdir (pasif olan 'sözleşme yükümlülüğü'dür).",
      "TFRS 15 m.108 ticari alacak ile sözleşme varlığının ayrı sunulmasını gerektirir."
    ],
    "tip": "Ticari Alacak = Koşulsuz ödeme hakkı (sadece vade beklenir). Sözleşme Varlığı = Şarta bağlı hak (iş yapıldı ama henüz fatura/hakediş koşulu oluşmadı).",
    "lawRef": "TFRS 15 m.107–108",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_kgk",
      "s1015_spl_curr"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch8_tfrs15_sozlesme_varligi",
    "groupId": "k15_ch8_tfrs15_sozlesme_varligi",
    "pastPattern": false,
    "origin": "1015_b4"
  },
  {
    "id": "a4_65",
    "course_id": "1015",
    "ch": 8,
    "subtopic": "TFRS 15 ve TFRS 16 (Hasılat ve Kiralamalar)",
    "diff": "zor",
    "type": "vaka",
    "q": "Bir inşaat firması, müşteri sözleşmesi kapsamında ilerlemeyi maliyet esaslı girdi yöntemiyle ölçerken şantiyeye henüz monte edilmemiş 2.000.000 TL'lik standart asansör ekipmanı teslim almış ve ayrıca şantiyedeki hatalı imalat nedeniyle 500.000 TL'lik öngörülmeyen önemli israf (fire) maliyetine katlanmıştır. TFRS 15'e göre bu iki kalemin tamamlanma oranına etkisi nedir?",
    "opts": [
      "Her ikisi de gerçekleşen maliyete dahil edilerek tamamlanma oranını doğrudan artırır",
      "Öngörülmeyen israf maliyeti tamamlanma oranına dahil edilir, asansör hariç tutulur",
      "Asansör maliyeti tamamlanma oranına tam kâr marjıyla dahil edilir, israf ertelenir",
      "Öngörülmeyen israf orandan hariç tutulur; monte edilmemiş ekipman sıfır kârla hasılat yazılır",
      "Her ikisi de maddi duran varlık olarak aktifleştirilir"
    ],
    "ans": 3,
    "exp": "TFRS 15 B19 uyarınca maliyet esaslı girdi yönteminde sözleşmenin fiyatına yansıtılmamış öngörülmeyen önemli israf/fire maliyetleri ilerleme ölçümünden hariç tutulur. Ayrıca kontrolü müşteriye geçmekle birlikte henüz monte edilmemiş yüksek tutarlı standart malzemeler ilerlemeyi abartacağından, bu malzeme maliyeti kadar hasılat (sıfır kârla) muhasebeleştirilir.",
    "wrongExps": [
      "İsraf ve monte edilmemiş standart ekipmanın doğrudan orana dahil edilmesi kârın yapay olarak öne çekilmesine yol açar.",
      "Öngörülmeyen israf ilerlemeyi yansıtmadığı için tamamlanma oranına dahil edilemez.",
      "Monte edilmemiş standart ekipman üzerinden inşaat kâr marjı yazılamaz.",
      null,
      "Proje malzemesi ve şantiye israfı işletmenin maddi duran varlığı değildir."
    ],
    "tip": "TFRS 15 B19: Öngörülmeyen büyük israf → Tamamlanma oranından HARİÇ! Monte edilmemiş büyük standart ekipman → Sıfır kârla hasılat!",
    "lawRef": "TFRS 15 B19",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_kgk",
      "s1015_spl_curr"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch8_tfrs15_girdi_istisna",
    "groupId": "k15_ch8_tfrs15_girdi_istisna",
    "pastPattern": false,
    "origin": "1015_b4"
  },
  {
    "id": "a4_66",
    "course_id": "1015",
    "ch": 8,
    "subtopic": "TFRS 15 ve TFRS 16 (Hasılat ve Kiralamalar)",
    "diff": "kolay",
    "type": "karsilastirma",
    "q": "TFRS 16 Kiralamalar standardının kiracı ile kiraya veren muhasebeleştirmesi bakımından getirdiği en temel yapısal ayrım aşağıdakilerden hangisidir?",
    "opts": [
      "Hem kiracı hem kiraya veren için faaliyet ve finansal kiralama ayrımı tamamen kaldırılmıştır",
      "Kiracı faaliyet/finansal ayrımı yapmaya devam eder; kiraya veren ise tek muhasebe modeli uygular",
      "Hem kiracı hem kiraya veren tüm kiralamaları yalnızca dönem gideri/geliri olarak izler",
      "Kiraya veren tüm kiralamalarda kullanım hakkı varlığı kaydetmek zorundadır",
      "Kiracı tek model (KHV + Yükümlülük) uygular; kiraya veren Finansal/Faaliyet ayrımını sürdürür"
    ],
    "ans": 4,
    "exp": "TFRS 16, eski TMS 17'deki ikili ayrımı yalnızca KİRACI için kaldırarak tek bilanço içi model (Kullanım Hakkı Varlığı + Kira Yükümlülüğü) getirmiştir. KİRAYA VEREN ise TFRS 16 m.61 uyarınca her bir kiralamayı 'Finansal Kiralama' veya 'Faaliyet Kiralaması' olarak sınıflandırmaya devam eder.",
    "wrongExps": [
      "İkili ayrım kiraya veren için kaldırılmamıştır; yalnızca kiracı için tek model getirilmiştir.",
      "Roller ters verilmiştir; tek modeli uygulayan kiracı, ikili ayrımı sürdüren kiraya verendir.",
      "Kiracıda kiralama kural olarak bilançoya (KHV + Kira Yükümlülüğü) alınır, sadece gider yazılmaz.",
      "Kullanım hakkı varlığını kaydeden taraf kiraya veren değil kiracıdır.",
      null
    ],
    "tip": "TFRS 16 Altın Kural: KİRACI = Tek Model (Bilançoda KHV + Yükümlülük) | KİRAYA VEREN = İkili Model (Finansal vs Faaliyet)!",
    "lawRef": "TFRS 16 m.22, m.61",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_kgk",
      "s1015_spl_curr"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch8_tfrs16_kiraci_veren",
    "groupId": "k15_ch8_tfrs16_kiraci_veren",
    "pastPattern": true,
    "origin": "1015_b4"
  },
  {
    "id": "a4_67",
    "course_id": "1015",
    "ch": 8,
    "subtopic": "TFRS 15 ve TFRS 16 (Hasılat ve Kiralamalar)",
    "diff": "kolay",
    "type": "istisna",
    "q": "TFRS 16 Kiralamalar standardına göre KİRACILAR, aşağıdaki iki kiralama türünde Kullanım Hakkı Varlığı ve Kira Yükümlülüğü kaydetmeyerek kira ödemelerini doğrudan gider yazma (muafiyet) seçeneğini kullanabilirler:",
    "opts": [
      "≤12 ay kısa vadeli (opsiyonsuz) kiralamalar ve düşük değerli dayanak varlıklar",
      "Yalnızca 24 aydan kısa kiralamalar ve gayrimenkul kiralamaları",
      "Yalnızca kamu kurumlarından yapılan kiralamalar ve araç kiralamaları",
      "Döviz cinsinden yapılan kiralamalar ve 5 yıldan kısa makine kiralamaları",
      "Satın alma opsiyonu bulunan kısa vadeli kiralamalar ve arazi kiralamaları"
    ],
    "ans": 0,
    "exp": "TFRS 16 m.5 uyarınca kiracılar iki durumda bilanço içi muhasebeleştirmeden muafiyet seçebilir: (1) Kira süresi 12 ay veya daha kısa olan ve satın alma opsiyonu içermeyen kısa vadeli kiralamalar, (2) Dayanak varlığın yeni iken düşük değerli olduğu kiralamalar (ör. tablet, küçük ofis mobilyası).",
    "wrongExps": [
      null,
      "Süre sınırı 24 ay değil 12 aydır ve gayrimenkuller düşük değerli varlık muafiyetine girmez.",
      "Muafiyet kiraya verenin kamu olmasına veya araç türüne bağlı değildir.",
      "Para birimi veya 5 yıl sınırı TFRS 16 muafiyet kriteri değildir.",
      "Satın alma opsiyonu içeren bir kiralama, süresi 12 aydan kısa olsa bile kısa vadeli kiralama istisnasından yararlanamaz."
    ],
    "tip": "TFRS 16 Kiracı 2 İstisnası: (1) ≤12 ay Kısa Vadeli (satın alma opsiyonu YOK!) + (2) Düşük Değerli Dayanak Varlık (yeni iken).",
    "lawRef": "TFRS 16 m.5–8",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_kgk",
      "s1015_spl_curr"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch8_tfrs16_istisna",
    "groupId": "k15_ch8_tfrs16_istisna",
    "pastPattern": true,
    "origin": "1015_b4"
  },
  {
    "id": "a4_68",
    "course_id": "1015",
    "ch": 8,
    "subtopic": "TFRS 15 ve TFRS 16 (Hasılat ve Kiralamalar)",
    "diff": "orta",
    "type": "sure",
    "q": "Bir inşaat firması, şantiyede kullanmak üzere 10 ay süreli bir ekskavatör kiralama sözleşmesi imzalamıştır. Sözleşmede kiracıya 10. ayın sonunda makineyi piyasa değerinin altında bir bedelle satın alma opsiyonu tanınmıştır. TFRS 16'ya göre kiracı bu sözleşme için 'kısa vadeli kiralama' istisnasını uygulayabilir mi?",
    "opts": [
      "Evet, kira süresi 12 aydan kısa olduğu için istisna uygulanabilir",
      "Hayır, satın alma opsiyonu varsa 12 aydan kısa olsa bile istisna uygulanamaz",
      "Evet, ancak yalnızca opsiyonun kullanılmaması kesinleşirse uygulanabilir",
      "Hayır, iş makineleri hiçbir koşulda kısa vadeli kiralama kapsamına giremez",
      "Evet, kira bedeli düşükse opsiyon dikkate alınmaz"
    ],
    "ans": 1,
    "exp": "TFRS 16 Ek A (Tanımlar) uyarınca 'satın alma opsiyonu içeren bir kiralama, kısa vadeli kiralama değildir.' Süresi 10 ay olsa bile satın alma opsiyonu içerdiğinden kiracı bu istisnayı kullanamaz; Kullanım Hakkı Varlığı ve Kira Yükümlülüğü kaydetmelidir.",
    "wrongExps": [
      "12 ay veya daha kısa olmak tek başına yetmez; satın alma opsiyonu bulunmaması da şarttır.",
      null,
      "Opsiyonun kullanılma olasılığına bakılmaksızın satın alma opsiyonu varlığı istisnayı engeller.",
      "Satın alma opsiyonu yoksa ve süre ≤12 ay ise iş makineleri kısa vadeli kiralama istisnasına girebilir.",
      "Satın alma opsiyonu varken kira bedelinin düşüklüğü kısa vadeli kiralama istisnası sağlamaz."
    ],
    "tip": "TFRS 16 Tuzağı: 10 aylık kiralama + Satın alma opsiyonu = Kısa vadeli kiralama DEĞİLDİR! Bilançoya alınır.",
    "lawRef": "TFRS 16 Ek A, m.5",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_kgk",
      "s1015_spl_curr"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch8_tfrs16_opsiyon_tuzak",
    "groupId": "k15_ch8_tfrs16_opsiyon_tuzak",
    "pastPattern": true,
    "origin": "1015_b4"
  },
  {
    "id": "a4_69",
    "course_id": "1015",
    "ch": 8,
    "subtopic": "TFRS 15 ve TFRS 16 (Hasılat ve Kiralamalar)",
    "diff": "orta",
    "type": "mevzuat",
    "q": "TFRS 16'ya göre KİRAYA VEREN açısından bir kiralamanın 'Finansal Kiralama' olarak sınıflandırılmasını sağlayan temel ilke ve başlıca göstergeler arasında aşağıdakilerden hangisi YER ALMAZ?",
    "opts": [
      "Dayanak varlığın mülkiyetinin kiralama süresi sonunda kiracıya devredilmesi",
      "Kiralama süresinin dayanak varlığın ekonomik ömrünün büyük bir bölümünü kapsaması",
      "Kiralamanın başlangıcında kira ödemelerinin bugünkü değerinin varlığın gerçeğe uygun değerinin neredeyse tamamına ulaşması",
      "Dayanak varlığın yalnızca kiracının büyük değişiklik yapmadan kullanabileceği özel bir yapıda olması",
      "Kiralama sözleşmesinin herhangi bir bildirim süresi olmadan kiracı tarafından cezasız feshedilebilmesi"
    ],
    "ans": 4,
    "exp": "TFRS 16 m.62–63 uyarınca dayanak varlığın mülkiyetinden kaynaklanan tüm risk ve getirilerin büyük ölçüde devredildiği kiralamalar finansal kiralamadır (mülkiyet devri, ekonomik ömrün büyük kısmı, BKD ≈ GUD, özel nitelikli varlık). Kiracının cezasız fesih hakkı risklerin kiracıya devredilmediğini gösterir ve finansal kiralama göstergesi değildir.",
    "wrongExps": [
      "Mülkiyetin kiralama sonunda kiracıya devri TFRS 16 m.63(a)'da sayılan temel finansal kiralama göstergesidir.",
      "Ekonomik ömrün büyük kısmının kapsanması TFRS 16 m.63(c) göstergesidir.",
      "Kira ödemelerinin bugünkü değerinin GUD'un neredeyse tamamı olması TFRS 16 m.63(d) göstergesidir.",
      "Özel nitelikli varlık TFRS 16 m.63(e) kapsamında finansal kiralama göstergesidir.",
      null
    ],
    "tip": "Kiraya Veren Finansal Kiralama 5 Göstergesi (TFRS 16 m.63): Mülkiyet devri, ucuz satın alma opsiyonu, ekonomik ömrün büyük kısmı, BKD ≈ GUD, özel nitelikli varlık!",
    "lawRef": "TFRS 16 m.62–63",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_kgk",
      "s1015_spl_curr"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch8_tfrs16_veren_finansal",
    "groupId": "k15_ch8_tfrs16_veren_finansal",
    "pastPattern": true,
    "origin": "1015_b4"
  },
  {
    "id": "a4_70",
    "course_id": "1015",
    "ch": 8,
    "subtopic": "TFRS 15 ve TFRS 16 (Hasılat ve Kiralamalar)",
    "diff": "orta",
    "type": "karsilastirma",
    "q": "TFRS 16 uyarınca KİRAYA VEREN, bir kiralamayı 'Finansal Kiralama' ile 'Faaliyet Kiralaması' olarak sınıflandırdığında bilançosunda nasıl bir fark oluşur?",
    "opts": [
      "Finansal kiralamada dayanak varlığı bilançoda tutar; faaliyet kiralamasında bilanço dışı bırakır",
      "Her iki kiralama türünde de dayanak varlığı bilançodan çıkarıp alacak kaydeder",
      "Finansal kiralamada varlığı çıkarıp alacak yazar; faaliyet kiralamasında varlığı tutar ve kira geliri yazar",
      "Faaliyet kiralamasında amortisman ayırmaz; finansal kiralamada amortisman ayırır",
      "Her iki kiralama türünde de yalnızca kira tahsilatını bilançoda nakit ve özkaynak olarak izler"
    ],
    "ans": 2,
    "exp": "TFRS 16 m.67 ve m.81–88 uyarınca kiraya veren finansal kiralamada dayanak varlığı bilanço dışı bırakarak net kiralama yatırımına eşit bir alacak kaydeder (faiz geliri yazar). Faaliyet kiralamasında ise dayanak varlık kiraya verenin bilançosunda kalmaya devam eder (amortisman ayrılır) ve kira ödemeleri kural olarak doğrusal yöntemle gelir yazılır.",
    "wrongExps": [
      "Uygulama tam tersidir; finansal kiralamada varlık bilanço dışı bırakılır, faaliyet kiralamasında bilançoda kalır.",
      "Faaliyet kiralamasında dayanak varlık bilanço dışı bırakılmaz.",
      null,
      "Tam tersine, faaliyet kiralamasında varlık bilançoda kaldığı için kiraya veren amortisman ayırır; finansal kiralamada ayırmaz.",
      "Kira tahsilatları özkaynak değil gelir veya alacak tahsilatıdır."
    ],
    "tip": "Kiraya Veren: Finansal Kiralama → Varlığı çıkar, Alacak + Faiz Geliri yaz | Faaliyet Kiralaması → Varlığı tut (Amortisman), Doğrusal Kira Geliri yaz!",
    "lawRef": "TFRS 16 m.67, m.81, m.88",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_kgk",
      "s1015_spl_curr"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch8_tfrs16_veren_fark",
    "groupId": "k15_ch8_tfrs16_veren_fark",
    "pastPattern": true,
    "origin": "1015_b4"
  },
  {
    "id": "a4_71",
    "course_id": "1015",
    "ch": 8,
    "subtopic": "TFRS 15 ve TFRS 16 (Hasılat ve Kiralamalar)",
    "diff": "orta",
    "type": "hesaplama",
    "q": "Bir inşaat firması (kiracı) 5 yıllığına bir depo kiralamıştır. Başlangıç tarihinde kira yükümlülüğünün bugünkü değeri 4.500.000 TL, başlangıçta yapılan peşin kira ödemesi 500.000 TL, kiracının katlandığı başlangıç doğrudan maliyetleri 200.000 TL ve kiraya verenden alınan kiralama teşviki 100.000 TL'dir. TFRS 16'ya göre Kullanım Hakkı Varlığının başlangıç maliyeti kaç TL'dir?",
    "opts": [
      "4.500.000 TL",
      "5.000.000 TL",
      "5.200.000 TL",
      "5.100.000 TL",
      "5.300.000 TL"
    ],
    "ans": 3,
    "exp": "TFRS 16 m.24 uyarınca Kullanım Hakkı Varlığı maliyeti = Kira Yükümlülüğünün İlk Ölçümü (4.500.000) + Başlangıçtaki Peşin Ödemeler (500.000) + Başlangıç Doğrudan Maliyetleri (200.000) − Alınan Kiralama Teşvikleri (100.000) = 5.100.000 TL'dir.",
    "wrongExps": [
      "4.500.000 TL yalnızca kira yükümlülüğüdür; peşin ödeme, doğrudan maliyet ve teşvik de dikkate alınmalıdır.",
      "Başlangıç doğrudan maliyetleri (+200.000) ve alınan teşvik (−100.000) de maliyete yansıtılmalıdır.",
      "Alınan kiralama teşviki (100.000 TL) maliyete eklenmez, maliyetten indirilir.",
      null,
      "100.000 TL teşvik indirilmek yerine eklendiğinde hatalı olarak 5.300.000 TL bulunur."
    ],
    "tip": "TFRS 16 KHV Maliyeti = Kira Yükümlülüğü + Peşin Ödemeler + Başlangıç Doğrudan Maliyetleri + Sökme/Restorasyon − Alınan Teşvikler!",
    "lawRef": "TFRS 16 m.24",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_kgk",
      "s1015_spl_curr"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch8_tfrs16_khv_maliyet",
    "groupId": "k15_ch8_tfrs16_khv_maliyet",
    "pastPattern": true,
    "origin": "1015_b4"
  },
  {
    "id": "a4_72",
    "course_id": "1015",
    "ch": 8,
    "subtopic": "TFRS 15 ve TFRS 16 (Hasılat ve Kiralamalar)",
    "diff": "zor",
    "type": "hesaplama",
    "q": "Bir kiracının 1 Ocak tarihinde kaydettiği başlangıç kira yükümlülüğü 4.000.000 TL'dir. Kiralamadaki zımni faiz oranı yıllık %15 olup her yıl sonunda 1.200.000 TL sabit kira ödemesi yapılmaktadır. TFRS 16'ya göre 1. yılın faiz gideri ve 1. yıl sonundaki kalan kira yükümlülüğü kaç TL'dir?",
    "opts": [
      "Faiz gideri 600.000 TL; yıl sonu kira yükümlülüğü 3.400.000 TL",
      "Faiz gideri 600.000 TL; yıl sonu kira yükümlülüğü 2.800.000 TL",
      "Faiz gideri 420.000 TL; yıl sonu kira yükümlülüğü 3.220.000 TL",
      "Faiz gideri 180.000 TL; yıl sonu kira yükümlülüğü 2.980.000 TL",
      "Faiz gideri 600.000 TL; yıl sonu kira yükümlülüğü 4.600.000 TL"
    ],
    "ans": 0,
    "exp": "TFRS 16 m.36 uyarınca kira yükümlülüğü faiz yansıtılarak artırılır ve yapılan ödemelerle azaltılır. 1. yıl faiz gideri = 4.000.000 × %15 = 600.000 TL'dir. 1. yıl sonu kira yükümlülüğü = 4.000.000 + 600.000 − 1.200.000 = 3.400.000 TL olur.",
    "wrongExps": [
      null,
      "2.800.000 TL, 600.000 TL'lik faiz giderinin yükümlülüğe eklenmemesi durumunda oluşan hatalı bakiyedir.",
      "Faiz gideri yıl sonu ödemesi düşüldükten sonra değil, dönem başı 4.000.000 TL üzerinden hesaplanır.",
      "180.000 TL kira ödemesinin %15'idir; faiz toplam kira yükümlülüğü (4.000.000 TL) üzerinden hesaplanır.",
      "4.600.000 TL, yıl sonunda yapılan 1.200.000 TL'lik kira ödemesinin düşülmemiş halidir."
    ],
    "tip": "Kira Yükümlülüğü Dönem Sonu = Dönem Başı + (Dönem Başı × Faiz Oranı) − Yapılan Kira Ödemesi.",
    "lawRef": "TFRS 16 m.36",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_kgk",
      "s1015_spl_curr"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch8_tfrs16_faiz_yukumluluk",
    "groupId": "k15_ch8_tfrs16_faiz_yukumluluk",
    "pastPattern": true,
    "origin": "1015_b4"
  },
  {
    "id": "a4_73",
    "course_id": "1015",
    "ch": 8,
    "subtopic": "TFRS 15 ve TFRS 16 (Hasılat ve Kiralamalar)",
    "diff": "zor",
    "type": "hesaplama",
    "q": "Bir inşaat firması (kiracı) 5 yıl süreli bir ofis kiralama sözleşmesi kapsamında 5.000.000 TL tutarında Kullanım Hakkı Varlığı kaydetmiştir. Ofis binasının kalan faydalı ömrü 12 yıldır. Sözleşmede kira süresi sonunda mülkiyetin kiracıya devri öngörülmemekte ve makul ölçüde kesin bir satın alma opsiyonu bulunmamaktadır. Doğrusal yöntemle yıllık amortisman gideri kaç TL'dir?",
    "opts": [
      "416.667 TL (12 yıl üzerinden)",
      "1.000.000 TL (5 yıl üzerinden)",
      "500.000 TL (10 yıl üzerinden)",
      "0 TL (Kullanım hakkı varlığına amortisman ayrılmaz)",
      "625.000 TL (8 yıl üzerinden)"
    ],
    "ans": 1,
    "exp": "TFRS 16 m.32 uyarınca kiralama süresi sonunda mülkiyet kiracıya devrediliyorsa veya satın alma opsiyonunun kullanılacağı makul ölçüde kesinse KHV dayanak varlığın faydalı ömrü boyunca; aksi takdirde kiralama süresi (5 yıl) ile faydalı ömürden (12 yıl) KISA OLANI boyunca amorti edilir. Yıllık amortisman = 5.000.000 / 5 = 1.000.000 TL'dir.",
    "wrongExps": [
      "Mülkiyet devri veya kesin satın alma opsiyonu olmadığından 12 yıllık faydalı ömür kullanılamaz.",
      null,
      "10 yıl keyfi bir süredir; kira süresi (5 yıl) esas alınmalıdır.",
      "Maliyet modeliyle izlenen Kullanım Hakkı Varlığı TMS 16 ilkelerine göre amortismana tabidir.",
      "8 yıl standartta yer alan bir süre değildir; kira süresi ile faydalı ömürden kısa olanı (5 yıl) uygulanır."
    ],
    "tip": "TFRS 16 m.32 KHV Amortisman Süresi: Mülkiyet devri/kesin opsiyon VARSA → Faydalı Ömür; YOKSA → min(Kira Süresi, Faydalı Ömür)!",
    "lawRef": "TFRS 16 m.32",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_kgk",
      "s1015_spl_curr"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch8_tfrs16_khv_amortisman",
    "groupId": "k15_ch8_tfrs16_khv_amortisman",
    "pastPattern": true,
    "origin": "1015_b4"
  },
  {
    "id": "a4_74",
    "course_id": "1015",
    "ch": 8,
    "subtopic": "TFRS 15 ve TFRS 16 (Hasılat ve Kiralamalar)",
    "diff": "zor",
    "type": "mevzuat",
    "q": "TFRS 16'ya göre kiracı, kira yükümlülüğünün bugünkü değerini hesaplarken iskonto oranı olarak öncelikle hangi oranı kullanmalıdır?",
    "opts": [
      "Merkez Bankasının politika faiz oranını",
      "Enflasyon (TÜFE) artış oranını",
      "Kolay belirleniyorsa zımni faiz oranı; belirlenemiyorsa alternatif borçlanma oranı",
      "Yalnızca kiraya verenin beyan ettiği risksiz devlet tahvili faizini",
      "Sektördeki ortalama konut kredisi faiz oranını"
    ],
    "ans": 2,
    "exp": "TFRS 16 m.26 uyarınca kira ödemeleri, kolaylıkla belirlenebiliyorsa kiralamadaki zımni faiz oranı kullanılarak iskonto edilir. Bu oran kolaylıkla belirlenemiyorsa kiracı, kendi alternatif borçlanma faiz oranını (incremental borrowing rate) kullanır.",
    "wrongExps": [
      "Merkez Bankası politika faizi TFRS 16 m.26'da tanımlanan iskonto oranı değildir.",
      "Enflasyon oranı kiracının finansman maliyetini yansıtmaz.",
      null,
      "Devlet tahvili faizi kiracının kredi riskini ve kiralama koşullarını yansıtmaz.",
      "Sektör ortalaması değil, sözleşmenin zımni oranı veya kiracının kendi alternatif borçlanma oranı esastır."
    ],
    "tip": "TFRS 16 m.26 İskonto Oranı Sırası: (1) Kiralamadaki Zımni Faiz Oranı → Belirlenemiyorsa (2) Kiracının Alternatif Borçlanma Faiz Oranı!",
    "lawRef": "TFRS 16 m.26",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_kgk",
      "s1015_spl_curr"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch8_tfrs16_iskonto_orani",
    "groupId": "k15_ch8_tfrs16_iskonto_orani",
    "pastPattern": false,
    "origin": "1015_b4"
  },
  {
    "id": "a4_75",
    "course_id": "1015",
    "ch": 8,
    "subtopic": "TFRS 15 ve TFRS 16 (Hasılat ve Kiralamalar)",
    "diff": "zor",
    "type": "oncul",
    "q": "TFRS 16 kapsamında kiracının finansal tablolarına ilişkin aşağıdaki ifadelerden hangileri doğrudur?\nI. Kiracı, Kullanım Hakkı Varlığını amortismana tabi tutar ve kira yükümlülüğü üzerinden faiz gideri kaydeder.\nII. Kullanım Hakkı Varlığı, TMS 40'taki yatırım amaçlı gayrimenkul tanımını karşılıyorsa ve işletme YAG'ları için GUD modelini uyguluyorsa, bu KHV de GUD modeliyle ölçülür.\nIII. Kiracının toplam gideri (amortisman + faiz) kiralama süresinin ilk yıllarında son yıllara göre daha yüksektir.",
    "opts": [
      "Yalnız I",
      "I ve II",
      "II ve III",
      "I, II ve III",
      "I ve III"
    ],
    "ans": 3,
    "exp": "TFRS 16 m.31, m.34 ve m.36 uyarınca kiracı KHV'yi amorti eder ve kira yükümlülüğüne faiz işler (I doğru); YAG tanımını karşılayan KHV'ye işletmenin TMS 40 GUD politikası uygulanır (II doğru); doğrusal amortisman sabit kalırken azalan kira yükümlülüğü nedeniyle faiz gideri ilk yıllarda yüksek, son yıllarda düşük olduğundan toplam gider önden yüklemelidir (III doğru).",
    "wrongExps": [
      "II. ve III. öncüller de TFRS 16 m.34 ve etkin faiz işleyişi gereği doğrudur.",
      "III. öncül de azalan bakiye faizi + doğrusal amortisman yapısı nedeniyle doğrudur.",
      "I. öncül de TFRS 16 kiracı modelinin temelidir.",
      null,
      "II. öncül de TFRS 16 m.34'te açıkça hükme bağlanmıştır."
    ],
    "tip": "TFRS 16 Kiracı Gider Profili: Doğrusal Amortisman (sabit) + Azalan Faiz Gideri = İlk yıllarda daha yüksek toplam gider (önden yüklemeli)!",
    "lawRef": "TFRS 16 m.31–36",
    "splPage": null,
    "pdfPage": null,
    "sources": [
      "s1015_kgk",
      "s1015_spl_curr"
    ],
    "verifiedAt": "2026-12-10",
    "verifyStatus": "verified",
    "knowledge_id": "k15_ch8_tfrs16_oncul_ozet",
    "groupId": "k15_ch8_tfrs16_oncul_ozet",
    "pastPattern": false,
    "origin": "1015_b4"
  }
];
