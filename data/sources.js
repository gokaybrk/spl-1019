// SPL 1019 Çok Kaynaklı Bilgi Tabanı, Güvenilirlik Hiyerarşisi ve Mevzuat Çelişki Takibi
// Erişim ve Doğrulama Tarihi: 2026-12-06 | Sınav Tarihi: 18 Aralık 2026 | MKT: 30.06.2026

const EXAM_RULES = {
  courseCode: "1019",
  courseName: "Gayrimenkul Mevzuatı",
  examDate: "2026-12-18",
  mktDate: "2026-06-30",
  mktLabel: "30 Haziran 2026 (16 Temmuz – 31 Aralık 2026 sınav dönemi)",
  questionCount: 25,
  durationMinutes: 45,
  optionCount: 5,
  pointsPerQuestion: 4,
  wrongPenalty: 0,
  modulePassingScore: 50,
  licenseAverageScore: 60,
  sourceUrl: "https://spl.com.tr/mevzuat-kesim-tarihi/"
};

const SOURCE_HIERARCHY = [
  { tier: 1, name: "Güncel Resmî Mevzuat", role: "Hukuki doğruluk ve yürürlük teyidi (Kanun, CBK, Yönetmelik, Tebliğ)", badge: "Birincil Otorite" },
  { tier: 2, name: "Resmî SPL Çalışma Notları & Müfredat", role: "Sınav kapsamı, alt konu sınırları ve resmî terminoloji (MKT: 30.06.2026)", badge: "Kapsam Otoritesi" },
  { tier: 3, name: "Finansed & Alternatif Eğitim Analizleri", role: "Soru kökü biçimi, çeldirici kurgusu ve zorluk kalibrasyonu (resmî kitapçık değildir)", badge: "Stil & Kalibrasyon" },
  { tier: 4, name: "Aday Deneyimleri (Manuel / Topluluk)", role: "Tahmini konu sıklığı ve hatırlanan odak noktaları (doğrulanmış soru değildir)", badge: "Yardımcı Sinyal" }
];

const KNOWLEDGE_SOURCES = [
  {
    id: "src_spl_curriculum",
    tier: 2,
    title: "SPL Sınav Konuları ve Alt Konu Başlıkları (1019 Gayrimenkul Mevzuatı)",
    url: "https://spl.com.tr/sinav-konulari-ve-alt-konu-basliklari/",
    pubDate: "2026",
    accessDate: "2026-12-06",
    type: "Resmî Müfredat",
    chapters: [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17],
    freshness: "Güncel",
    reliability: "Çok Yüksek",
    status: "Erişildi ve 17 alt başlık doğrulandı"
  },
  {
    id: "src_spl_mkt",
    tier: 2,
    title: "SPL Mevzuat Kesim Tarihi Tablosu (2026)",
    url: "https://spl.com.tr/mevzuat-kesim-tarihi/",
    pubDate: "2026",
    accessDate: "2026-12-06",
    type: "Resmî Sınav Kuralı",
    chapters: [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17],
    freshness: "Güncel",
    reliability: "Çok Yüksek",
    status: "16 Temmuz–31 Aralık 2026 için MKT = 30.06.2026 doğrulandı"
  },
  {
    id: "src_spl_update_table",
    tier: 2,
    title: "SPL 1019 Gayrimenkul Mevzuatı Güncelleme Tablosu (31.12.2025)",
    url: "https://spl.com.tr/wp-content/uploads/2026/01/1019_Guncelleme-Tablosu_31122025.pdf",
    pubDate: "2026-01-01",
    accessDate: "2026-12-06",
    type: "Resmî Güncelleme Tablosu",
    chapters: [3,6,8,12,13,14,15,16,17],
    freshness: "Güncel",
    reliability: "Çok Yüksek",
    status: "7 sayfalık güncelleme tablosu tam analiz edildi (7566, 7555, Seri No:332, Seri No:88, TDUB 29.08.2025)"
  },
  {
    id: "src_spl_notes_pdf",
    tier: 2,
    title: "SPL 1019 Çalışma Notu PDF (MKT: 30.06.2026)",
    url: "https://spl.com.tr/wp-content/uploads/2026/09/1019_MKT_30062026_202609151756.pdf",
    pubDate: "2026-09-15",
    accessDate: "2026-12-06",
    type: "Resmî Ders Notu PDF",
    chapters: [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17],
    freshness: "Güncel",
    reliability: "Çok Yüksek",
    status: "PDF doğrudan sunucudan okunamadı; sayfa numaraları uydurulmadı, kullanıcı PDF/İçindekiler kalibrasyonu eklendi"
  },
  {
    id: "src_law_7566",
    tier: 1,
    title: "7566 sayılı Kanun (GVK m.74/4 Konut Faiz Gideri, EVK Geçici m.23, KDVK m.17/4-p)",
    url: "https://www.resmigazete.gov.tr/",
    pubDate: "2025-12-19",
    accessDate: "2026-12-06",
    type: "Resmî Kanun Değişikliği",
    chapters: [14,15,16],
    freshness: "Güncel (Yürürlük: 01.01.2025 / 01.01.2026)",
    reliability: "Çok Yüksek",
    status: "Doğrulandı"
  },
  {
    id: "src_law_gvk332",
    tier: 1,
    title: "332 Seri No.lu Gelir Vergisi Genel Tebliği & 88 Seri No.lu Emlak Vergisi Tebliği (2026 Tutarları)",
    url: "https://www.gib.gov.tr/",
    pubDate: "2025-12-31",
    accessDate: "2026-12-06",
    type: "Resmî Vergi Tebliği",
    chapters: [14,15,16],
    freshness: "Güncel (2026 Takvim Yılı)",
    reliability: "Çok Yüksek",
    status: "Mesken istisnası 58.000 TL, Değer artış 150.000 TL, GVK 86/1-d 22.000 TL, DKV eşiği 17.711.000 TL doğrulandı"
  },
  {
    id: "src_law_tdub2025",
    tier: 1,
    title: "TDUB Statüsü Değişikliği (10288 sayılı CBK, RG 29.08.2025 – 33001)",
    url: "https://tdub.org.tr/duyuru/turkiye-degerleme-uzmanlari-birligi-statusunde-degisiklik-yapilmasina-iliskin-karar-hk-",
    pubDate: "2025-08-29",
    accessDate: "2026-12-06",
    type: "Resmî Cumhurbaşkanı Kararı",
    chapters: [17],
    freshness: "Güncel",
    reliability: "Çok Yüksek",
    status: "YK/DK görev süresi 3 yıl, Olağan GK Kasım ayı doğrulandı"
  },
  {
    id: "src_law_6306",
    tier: 1,
    title: "6306 sayılı Kanun (7471 sayılı Kanun Değişikliği & Uygulama Yönetmeliği)",
    url: "https://www.mevzuat.gov.tr/",
    pubDate: "2023-11-09",
    accessDate: "2026-12-06",
    type: "Resmî Kanun & Yönetmelik",
    chapters: [12],
    freshness: "Güncel (2026 Yönetmelik değişikliği dahil)",
    reliability: "Çok Yüksek",
    status: "Salt çoğunluk (%50+1), Kentsel Dönüşüm Başkanlığı, max 90 gün yıkım doğrulandı"
  },
  {
    id: "src_finansed_2017",
    tier: 3,
    title: "Finansed 2017-2 Gayrimenkul Mevzuatı Çıkmış Sorulara Benzer Örnekler (_6.pdf)",
    url: "https://www.finansed.com/Webkontrol/uploads/Fck/2017_2_gm_sorular_6.pdf",
    pubDate: "2017-12-09",
    accessDate: "2026-12-06",
    type: "Geçmiş Sınav Analizi (Resmî Kitapçık Değildir)",
    chapters: [1,2,3,4,5,8,9,10,11,13,14,16],
    freshness: "Tarihsel (Güncel mevzuatla süzüldü)",
    reliability: "Orta-Yüksek (Stil Referansı)",
    status: "Erişildi ve analiz edildi (Not: _4.pdf bağlantısı kaldırılmış, _6.pdf güncel sürümü analiz edildi)"
  },
  {
    id: "src_finansed_2019",
    tier: 3,
    title: "Finansed 2019-2 Gayrimenkul Mevzuatı Çıkmış Sorulara Benzer Örnekler",
    url: "https://www.finansed.com/Webkontrol/uploads/Fck/2019_2_gm_sorular_1.pdf",
    pubDate: "2019-12-07",
    accessDate: "2026-12-06",
    type: "Geçmiş Sınav Analizi (Resmî Kitapçık Değildir)",
    chapters: [1,2,3,4,5,6,10,11,12,13,14,16],
    freshness: "Tarihsel (Güncel mevzuatla süzüldü)",
    reliability: "Orta-Yüksek (Stil Referansı)",
    status: "Erişildi ve 19 soru kalıbı analiz edildi"
  },
  {
    id: "src_finansed_2020",
    tier: 3,
    title: "Finansed 2020-1 Gayrimenkul Mevzuatı Çıkmış Sorulara Benzer Örnekler",
    url: "https://www.finansed.com/Webkontrol/uploads/Fck/2020_1_gm.pdf",
    pubDate: "2020-07-11",
    accessDate: "2026-12-06",
    type: "Geçmiş Sınav Analizi (Resmî Kitapçık Değildir)",
    chapters: [1,2,3,5,6,7,8,9,10,11,12,13,14,15,16,17],
    freshness: "Tarihsel (Güncel mevzuatla süzüldü)",
    reliability: "Orta-Yüksek (Stil Referansı)",
    status: "Erişildi ve 23 soru kalıbı (DOPO, KVK, Belediye, Kadastro, TDUB) analiz edildi"
  },
  {
    id: "src_finansed_2022",
    tier: 3,
    title: "Finansed 2022-1 Gayrimenkul Mevzuatı Çıkmış Sorulara Benzer Örnekler",
    url: "https://www.finansed.com/Webkontrol/uploads/Fck/2022_1_gm_sorular.pdf",
    pubDate: "2022-07-02",
    accessDate: "2026-12-06",
    type: "Geçmiş Sınav Analizi (Resmî Kitapçık Değildir)",
    chapters: [1,2,3,4,5,6,9,10,11,12,13,14,16,17],
    freshness: "Tarihsel (Güncel mevzuatla süzüldü)",
    reliability: "Orta-Yüksek (Stil Referansı)",
    status: "Erişildi ve 25 soru kalıbı tam analiz edildi"
  },
  {
    id: "src_finansed_2026_errata",
    tier: 3,
    title: "Finansed 2026/Temmuz Gayrimenkul Mevzuatı Soru Bankası Güncelleme Tablosu",
    url: "https://www.finansed.com/Webkontrol/uploads/Fck/GM__Soru_Bankasi_2026_2_Guncelleme.pdf",
    pubDate: "2026-07-01",
    accessDate: "2026-12-06",
    type: "Eğitim Kaynağı Güncellemesi",
    chapters: [2,15,17],
    freshness: "Güncel (2026/2)",
    reliability: "Orta-Yüksek",
    status: "TDUB 3 yıl ve KVK %50 iştirak hissesi istisnası doğrulandı"
  },
  {
    id: "src_finansanalitik",
    tier: 3,
    title: "FinansAnalitik SPL 1019 Gayrimenkul Mevzuatı Konu Anlatımı",
    url: "https://finansanalitik.com/spl-gayrimenkul-mevzuati",
    pubDate: "2026",
    accessDate: "2026-12-06",
    type: "Alternatif Eğitim Platformu",
    chapters: [1],
    freshness: "Güncel",
    reliability: "Orta-Yüksek",
    status: "Kamuya açık III-62.3 özeti incelendi (telifli içerik kopyalanmadı)"
  },
  {
    id: "src_finlisans",
    tier: 3,
    title: "FinLisans SPL 1019 Güncelleme Özeti ve Rehber",
    url: "https://www.finlisans.com/ders-notlari/gayrimenkul-mevzuati",
    pubDate: "2026-10-02",
    accessDate: "2026-12-06",
    type: "Alternatif Eğitim Platformu",
    chapters: [1,2,3,15,16,17],
    freshness: "Güncel",
    reliability: "Orta",
    status: "Kamuya açık meta veriler incelendi (üyelik duvarı aşılmadı)"
  },
  {
    id: "src_inaccessible_finansed",
    tier: 3,
    title: "Erişilemeyen Finansed PDF Bağlantıları (2018_2_gm_sorular_1.pdf, 2021_1_gm.pdf)",
    url: "https://www.finansed.com/Webkontrol/uploads/Fck/2021_1_gm.pdf",
    pubDate: "Bilinmiyor",
    accessDate: "2026-12-06",
    type: "Erişim Engeli Kaydı",
    chapters: [],
    freshness: "Erişilemedi",
    reliability: "Doğrulanamadı",
    status: "Sunucuda 404/erişim engeli nedeniyle indirilemedi; şeffaflık gereği kaydedildi"
  }
];

const LEGISLATION_CONFLICTS = [
  {
    id: "conf_gvk74_4",
    chapter: 16,
    title: "Konut Kira Gelirinde Kredi Faizi İndirimi Kaldırıldı (7566 s.K.)",
    splNoteOrOld: "Eski soru bankaları ve 2025 öncesi notlar, konut olarak kiraya verilen gayrimenkullerin alımında kullanılan kredi faizlerinin gerçek gider usulünde indirilebileceğini belirtir.",
    currentLaw: "7566 sayılı Kanun m.1 (RG 19.12.2025, yürürlük 01.01.2025): GVK m.74/4 'Konutlar hariç olmak üzere' şeklinde değiştirildi. Kredi faizi indirimi artık yalnızca İŞYERİ kiralarında geçerlidir; konutta %5 iktisap bedeli indirimi (5 yıl, 1 konut) devam eder.",
    effectiveDate: "01.01.2025 (Yayımlanma: 19.12.2025)",
    examGuidance: "30.06.2026 MKT kapsamındadır. Sınavda konut kredi faizinin indirilemeyeceği kuralı geçerlidir."
  },
  {
    id: "conf_tdub_2025",
    chapter: 17,
    title: "TDUB Yönetim Kurulu ve Denetleme Kurulu Görev Süresi: 2 Yıl -> 3 Yıl",
    splNoteOrOld: "2025 öncesi kaynaklarda TDUB Yönetim Kurulu ve Denetleme Kurulu görev süresi 2 yıl, Olağan Genel Kurul Mayıs ayı olarak yer alır.",
    currentLaw: "10288 sayılı CBK (RG 29.08.2025-33001): YK (m.16/7) ve DK (m.20/3) görev süresi 3 yıl, Olağan Genel Kurul (m.11/2) Kasım ayı olarak değiştirildi.",
    effectiveDate: "29.08.2025",
    examGuidance: "30.06.2026 MKT kapsamındadır. Eski 2 yıl şıkkına düşmeyin."
  },
  {
    id: "conf_6306_majority",
    chapter: 12,
    title: "6306 sayılı Kanun Riskli Yapı Karar Çoğunluğu: 2/3 -> Salt Çoğunluk (%50+1)",
    splNoteOrOld: "2023 öncesi Finansed analizleri ve eski soru bankalarında 6306 m.6 için en az 2/3 çoğunluk aranır.",
    currentLaw: "7471 sayılı Kanun (Kasım 2023) ve güncel Uygulama Yönetmeliği: Riskli yapılarda yeniden yapım/satış/kat karşılığı kararları paydaşların hisseleri oranında SALT ÇOĞUNLUĞU (%50'den fazlası) ile alınır; yıkım süresi tek seferde max 90 gündür.",
    effectiveDate: "09.11.2023 (2026 Yönetmelik güncellemesi dahil)",
    examGuidance: "Kesinlikle salt çoğunluk (%50+1) geçerlidir."
  },
  {
    id: "conf_vuk115_deadlines",
    chapter: 16,
    title: "Beyanname Tarihleri: Kanun Metni (25 Mart / 25 Nisan / 23'ü) vs VUK 115 Sirküleri",
    splNoteOrOld: "GVK m.92 kanun metni '25 Mart', GVK m.98 '23'ü akşamı', KVK m.14 '25 Nisan' ibarelerini hâlâ korur; SPL çalışma notları kanun metnini doğrudan alıntılar.",
    currentLaw: "115 Sıra No.lu VUK Sirküleri ile fiili beyan süreleri sırasıyla 31 Mart, ertesi ayın 26'sı ve 30 Nisan olarak sürekli uzatılmıştır.",
    effectiveDate: "2019 (Sürekli Sirküler)",
    examGuidance: "Soru kökünde 'Kanun hükmüne göre' deniyorsa kanun metni (25 Mart / 23'ü / 25 Nisan) ile VUK 115 farkını birlikte bilin; iki tarih aynı soruda çeldirici yapılmaz."
  },
  {
    id: "conf_2026_tax_limits",
    chapter: 15,
    title: "2026 Yılı Vergi İstisna ve Hadleri (332 & 88 Seri No.lu Tebliğler)",
    splNoteOrOld: "2025 yılı tutarları: Mesken kira istisnası 47.000 TL, Değer artış kazancı 120.000 TL, Beyan sınırı 18.000 TL idi.",
    currentLaw: "31.12.2025 RG 332 Seri No.lu GVK Tebliği (2026): Mesken kira istisnası 58.000 TL, Değer artış kazancı istisnası 150.000 TL, Tevkifatsız GMSİ beyan sınırı 22.000 TL; 88 Seri No.lu EVK Tebliği DKV alt sınırı 17.711.000 TL.",
    effectiveDate: "01.01.2026",
    examGuidance: "30.06.2026 MKT kapsamındadır. 2026 yılı tutarları esas alınır."
  },
  {
    id: "conf_kdv_17_4p",
    chapter: 15,
    title: "KDV Kanunu m.17/4-p Taşınmaz Satış İstisnası Genişletildi (7555 & 7566 s.K.)",
    splNoteOrOld: "Önceki metinde yalnızca Hazine, belediyeler, il özel idareleri, TOKİ ve Kentsel Dönüşüm Başkanlığı yer alıyordu.",
    currentLaw: "7555 s.K. m.7 (20.07.2025) ile Vakıflar Genel Müdürlüğünün yönettiği mazbut vakıflar, 7566 s.K. m.14 (yürürlük 01.01.2026) ile Yatırım İzleme ve Koordinasyon Başkanlıkları (YİKOB) da istisna kapsamına eklendi.",
    effectiveDate: "20.07.2025 & 01.01.2026",
    examGuidance: "30.06.2026 MKT kapsamındadır."
  }
];

const QUESTION_TYPE_META = {
  mevzuat: { label: "Doğrudan Mevzuat", targetPct: 20 },
  sure: { label: "Süre & Zamanaşımı", targetPct: 10 },
  oran: { label: "Oran & Çoğunluk", targetPct: 10 },
  merci: { label: "Yetkili Kurum/Merci", targetPct: 8 },
  istisna: { label: "İstisnalar", targetPct: 10 },
  olumsuz: { label: "Olumsuz Soru Kökü", targetPct: 10 },
  oncul: { label: "Öncüllü (I-II-III)", targetPct: 12 },
  vaka: { label: "Olay & Senaryo", targetPct: 10 },
  karsilastirma: { label: "Kavram Karşılaştırma", targetPct: 5 },
  hesaplama: { label: "Vergi/Harç/DOPO Hesap", targetPct: 3 },
  coklu: { label: "Çoklu Mevzuat", targetPct: 2 }
};

const ERROR_CATEGORIES = [
  { id: "bilgi", label: "Bilgi eksikliği", desc: "İlgili mevzuat hükmü veya kavram henüz pekişmemiş." },
  { id: "kavram", label: "Kavram karışıklığı", desc: "Birbirine benzeyen iki hukuki kavram/kurum karıştırılmış." },
  { id: "sure_oran", label: "Süre veya oran hatası", desc: "Gün/ay/yıl süresi, yüzde oranı veya nisap yanlış hatırlanmış." },
  { id: "istisna", label: "İstisnayı bilmeme", desc: "Genel kural bilinmesine rağmen kanuni istisna gözden kaçmış." },
  { id: "kok", label: "Soru kökünü yanlış okuma", desc: "'Değildir / yanlıştır / hariç' gibi olumsuz kök gözden kaçmış." },
  { id: "hesap", label: "Hesaplama hatası", desc: "Vergi, matrah, istisna indirimi veya DOPO işleminde hata yapılmış." }
];
