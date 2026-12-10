// SPL 1015 — İnşaat ve Gayrimenkul Muhasebesi (MKT: 30.06.2026)
// Resmî SPL 5 Ana Başlık (3.1–3.5) -> 8 Odaklı Çalışma Bölümü (Bağımsız denetim kapsam dışıdır)

const RATES_1015_2026 = {
  effectiveAsOf: "2026-06-30",
  yillaraYayginStopajGenel: 0.05,         // GVK m.94/3 & KVK m.15/1-a (%5)
  yillaraYayginStopajRayliGemi: 0.01,     // 9707 sayılı CBK (01.04.2025): raylı sistem/gemi (%1)
  kdvGenel: 0.20,                         // Genel KDV oranı (%20)
  kdvKonutNormal150Alti: 0.10,            // 01.04.2022 sonrası ruhsatlı normal konut ≤150 m² (%10)
  kdvDonusum6306VeKoop: 0.01,             // 6306 dönüşüm ≤150 m² ve konut yapı kooperatifleri (%1)
  kdvTevkifatYapimOrani: 0.40,            // 601 kodu: 4/10 (%40)
  kdvTevkifatDigerMukellefSinir: 5000000, // Diğer KDV mükellefleri için KDV dahil 5.000.000 TL
  kvkGenelOran: 0.25,                     // Kurumlar Vergisi genel oranı (%25)
  sgkOnDegerlendirmeEksiltme: 0.25,       // Ünitece asgari işçilik ön değerlendirme indirimi (%25)
  sgkPrimOraniFarkIscilik: 0.375,         // Örnek/standart fark işçilik prim oranı (sorularda açıkça belirtilir)
  azalanBakiyeAzamiOran: 0.50             // VUK Mük. m.315: normal oranın 2 katı, en fazla %50
};

const CHAPTERS_1015 = [
  {
    id: 1, splCode: "3.1", short: "İnşaat Sektörü & Çalışma Esasları", weight: 8,
    title: "1. İnşaat Sektörüne İlişkin Genel Bilgiler ve Çalışma Esasları",
    lawRef: "4734 KİK, 4735 KİSK, 6098 TBK (Eser Sözleşmesi)",
    subtopics: ["İnşaat Türleri ve Özel/Taahhüt Ayrımı", "İhale Usulleri ve Sözleşme Türleri", "Hakediş, Geçici ve Kesin Kabul Süreçleri"],
    splPageStart: null, splPageEnd: null,
    notes: [
      "İnşaat işleri temel olarak ikiye ayrılır: Özel inşaat (kendi nam ve hesabına satmak/kullanmak üzere yapılan) ve İnşaat taahhüt (başkası hesabına sözleşme/ihale karşılığı yapılan).",
      "Taahhüt işlerinde kesin kabul (geçici kabul tutanağının idarece onaylandığı tarih) GVK m.44 uyarınca işin bitim tarihidir; fiilen bırakılma veya tamamlanma hâlinde o tarih esas alınır.",
      "Anahtar teslimi götürü bedel, birim fiyat ve maliyet+kâr inşaat sözleşmelerinin temel bedel türleridir."
    ]
  },
  {
    id: 2, splCode: "3.2", short: "Genel Muhasebe & Finansal Tablolar", weight: 14,
    title: "2. Muhasebenin Temel Kavramları, İlkeleri, Bilanço ve Gelir Tablosu",
    lawRef: "MSUGT (Tekdüzen Hesap Planı), VUK",
    subtopics: ["Muhasebenin Temel Kavramları ve İlkeleri", "Bilanço, Gelir Tablosu ve Hesap İşleyişi", "7/A ve 7/B Maliyet Seçenekleri"],
    splPageStart: null, splPageEnd: null,
    notes: [
      "12 Temel Kavram: Sosyal sorumluluk, Kişilik, İşletmenin sürekliliği, Dönemsellik, Parayla ölçülme, Maliyet esası, Tarafsızlık ve belgelendirme, Tutarlılık, Tam açıklama, İhtiyatlılık, Önemlilik, Özün önceliği.",
      "Aktif (varlık) hesaplar borçtan artar, alacaktan azalır; Pasif (kaynak) hesaplar alacaktan artar, borçtan azalır. Giderler borç, gelirler alacak taraflı çalışır.",
      "7/A seçeneği giderleri fonksiyon esasına (710/720/730/740/750/760/770/780), 7/B seçeneği ise çeşit esasına (790–797) göre izler."
    ]
  },
  {
    id: 3, splCode: "3.2", short: "Stoklar, Amortisman & Değerleme", weight: 14,
    title: "3. Stok Değerleme (FIFO / AOM / LIFO), Amortisman ve Değer Düşüklüğü",
    lawRef: "VUK m.274–320, TMS 2, TMS 16",
    subtopics: ["Stok Maliyet Yöntemleri (FIFO, AOM, LIFO)", "Amortisman Yöntemleri ve Kıst Amortisman", "Maliyet Bedeli Kapsamı ve Değer Düşüklüğü"],
    splPageStart: null, splPageEnd: null,
    notes: [
      "LIFO (Son Giren İlk Çıkar) yöntemi TMS 2'de KESİNLİKLE YASAKTIR; VUK'ta da 2004 sonrası kaldırılmıştır. TMS 2'de yalnızca gerçek parti maliyeti, FIFO ve Ağırlıklı Ortalama Maliyet kabul edilir.",
      "VUK Azalan Bakiyeler: Normal amortisman oranının 2 katı uygulanır, ancak %50'yi geçemez; son yılda kalan net defter değeri tamamen amorti edilir. Doğrusaldan azalan bakiyelere GEÇİLEMEZ; azalan bakiyelerden doğrusala geçilebilir.",
      "Kıst amortisman (VUK m.320): Yalnızca işletmelere ait binek otomobillerde iktisap edilen ay tam sayılarak uygulanır; ilk yıl ayrılmayan kısım son yıl amortismanına eklenir."
    ]
  },
  {
    id: 4, splCode: "3.3", short: "Özel & Arsa Karşılığı İnşaat Muhasebesi", weight: 13,
    title: "4. Özel İnşaat, Arsa Karşılığı İnşaat ve Kendi Kullanımı İçin İnşaatlar",
    lawRef: "MSUGT, VUK, 76 Sayılı GVK Sirküleri",
    subtopics: ["Özel İnşaat ve Maliyet Hesapları", "Arsa Karşılığı (Kat Karşılığı) İnşaat Muhasebesi", "Kendi Kullanımı İçin Yapılan İnşaatlar"],
    splPageStart: null, splPageEnd: null,
    notes: [
      "Özel inşaat işletmelerinde üretim maliyetleri 710, 720, 730 hesaplarda izlenir; dönem sonunda 151 Yarı Mamuller'e, inşaat bitince 152 Mamuller'e aktarılır. Satıştan önce alınan avanslar 340 Alınan Sipariş Avansları hesabında izlenir (hasılat yazılmaz).",
      "İşletmenin kendi kullanımı için inşa ettiği bina tamamlanana kadar 258 Yapılmakta Olan Yatırımlar hesabında izlenir, kullanıma hazır olunca 252 Binalar hesabına aktarılır.",
      "Arsa karşılığı inşaatta müteahhidin arsa sahibine verdiği bağımsız bölümlerin maliyeti, müteahhide kalan bağımsız bölümlerin arsa maliyetini oluşturur."
    ]
  },
  {
    id: 5, splCode: "3.3", short: "Yıllara Yaygın İnşaat & Ortak Giderler", weight: 15,
    title: "5. Yıllara Yaygın İnşaat Taahhüt İşleri, 170/350 Hesapları ve Ortak Gider Dağıtımı",
    lawRef: "193 sayılı GVK m.42–44, MSUGT (170–178, 350–358)",
    subtopics: ["Yıllara Yaygın İnşaat Şartları ve Maliyet-Hakediş Hesapları", "Ortak Genel Giderlerin Dağıtılması", "Ortak Amortismanların Dağıtılması ve Hakediş Kayıtları"],
    splPageStart: null, splPageEnd: null,
    notes: [
      "GVK m.42 (Yıllara Yaygın İnşaat) 3 şartı: (1) İnşaat ve onarım işi olması, (2) Başkası hesabına taahhüt şeklinde yapılması, (3) Birden fazla takvim yılına sirayet etmesi. Kâr/zarar işin BİTTİĞİ yıl tespit edilir.",
      "Taahhüt maliyetleri yıl içinde 740 Hizmet Üretim Maliyeti -> dönem sonunda 170–177 Yıllara Yaygın İnşaat ve Onarım Maliyetleri'ne; hakedişler 350–357 Yıllara Yaygın İnşaat ve Onarım Hakediş Bedelleri'ne aktarılır.",
      "GVK m.43: Ortak genel giderler yıl içinde yapılan HARCAMA tutarları (diğer işlerde hasılat) oranında dağıtılır. Ortak kullanılan makinelerin amortismanları ise her işte KULLANILDIKLARI GÜNLER (süre) esasına göre dağıtılır."
    ]
  },
  {
    id: 6, splCode: "3.4", short: "İnşaatta Vergi, Stopaj & KDV Tevkifatı", weight: 13,
    title: "6. İnşaat İşlerinde Gelir/Kurumlar Vergisi, Stopaj ve KDV Tevkifatı",
    lawRef: "GVK m.42–44, m.94/3, KVK m.15, KDVK & 35 Seri No.lu Tebliğ",
    subtopics: ["Yıllara Yaygın İnşaat Stopajı ve Geçici Vergi", "Yapım İşlerinde KDV ve KDV Tevkifatı", "Özel İnşaat ve İşin Bitim Tarihi Vergilendirmesi"],
    splPageStart: null, splPageEnd: null,
    notes: [
      "Yıllara yaygın inşaat hakediş ödemelerinden (avanslar dahil, KDV hariç matrah üzerinden) genel olarak %5 stopaj kesilir (193 Peşin Ödenen Vergiler hesabına borç). Raylı ulaşım ve gemi inşasında 9707 CBK ile %1 uygulanır.",
      "Yıllara yaygın inşaat işleri geçici vergiye tabi DEĞİLDİR; kâr/zarar işin bittiği yılın yıllık beyannamesinde beyan edilir.",
      "Yapım işleri (601 kodu) KDV tevkifat oranı 4/10'dur. Belirlenmiş alıcılara (kamu vb.) tutar sınırı olmadan; diğer KDV mükelleflerine KDV dahil bedel 5.000.000 TL ve üzerindeyse uygulanır."
    ]
  },
  {
    id: 7, splCode: "3.4", short: "SGK Asgari İşçilik & İlişiksizlik", weight: 10,
    title: "7. Sosyal Güvenlik Mevzuatı, Asgari İşçilik ve Eksik İşçilik Hesaplamaları",
    lawRef: "5510 sayılı SSGSSK m.85, 90, Asgari İşçilik Yönetmeliği",
    subtopics: ["Özel Bina ve İhale İşlerinde Asgari İşçilik", "Eksik İşçilik ve Fark Prim Hesaplamaları", "İlişiksizlik Belgesi ve SGK Yükümlülükleri"],
    splPageStart: null, splPageEnd: null,
    notes: [
      "Özel bina inşaatı maliyeti = Toplam İnşaat Alanı (m²) × Çevre, Şehircilik ve İklim Değişikliği Bakanlığı Yapı Yaklaşık Birim Maliyeti.",
      "SGK ünitece yapılan ön değerlendirmede asgari işçilik oranına %25 eksiltme uygulanır (ör. %9 -> %6,75). Müfettiş veya SMMM/YMM incelemesinde %25 eksiltme uygulanmaz.",
      "Eksik İşçilik (Fark PEK) = (İnşaat Maliyeti × Uygulanan İşçilik Oranı) − Bildirilen PEK. Fark primi ödenmeden yapı kullanma izni (iskân) için İlişiksizlik Belgesi verilmez."
    ]
  },
  {
    id: 8, splCode: "3.5", short: "TMS / TFRS (2, 16, 23, 36, 40, 15, 16)", weight: 13,
    title: "8. İnşaat ve Gayrimenkullere İlişkin Türkiye Muhasebe Standartları (TMS/TFRS)",
    lawRef: "TMS 2, TMS 16, TMS 23, TMS 36, TMS 40, TFRS 15, TFRS 16",
    subtopics: ["TMS 2, TMS 16 ve TMS 23 (Stok, MDV, Borçlanma)", "TMS 36 ve TMS 40 (Değer Düşüklüğü, YAG ve Geçişler)", "TFRS 15 ve TFRS 16 (Hasılat ve Kiralamalar)"],
    splPageStart: null, splPageEnd: null,
    notes: [
      "TMS 16 Yeniden Değerleme Modeli: Değer artışı Özkaynaklarda (Yeniden Değerleme Artışı / OCI) izlenir; ancak daha önce kâr/zarara yazılan değer düşüklüğünü iptal eden kısım Kâr/Zarar'a (gelir) yazılır.",
      "TMS 40 Gerçeğe Uygun Değer (GUD) Modeli: Amortisman AYRILMAZ; her dönem GUD değişimleri (artış veya azalış) doğrudan KÂR veya ZARAR'a yazılır!",
      "TMS 16 -> TMS 40 (GUD modeli) geçişinde geçiş tarihindeki pozitif fark TMS 16 yeniden değerleme gibi Özkaynaklara (OCI) yazılır; TMS 2 (Stok) -> TMS 40 (GUD) geçişinde ise fark doğrudan Kâr/Zarar'a yazılır!",
      "TFRS 16: Kiracı (kısa vadeli ≤12 ay ve düşük değerli istisnalar hariç) tek model uygular (Kullanım Hakkı Varlığı + Kira Yükümlülüğü); Kiraya veren ise Finansal Kiralama / Faaliyet Kiralaması ayrımı yapmaya devam eder."
    ]
  }
];

const SOURCES_1015 = [
  { id: "s1015_spl_curr", tier: 2, title: "SPL Sınav Konuları ve Alt Konu Başlıkları (1015 — 3.1 ila 3.5)", url: "https://spl.com.tr/sinav-konulari-ve-alt-konu-basliklari/", pubDate: "2026", accessDate: "2026-12-10", type: "Resmî Müfredat", chapters: [1,2,3,4,5,6,7,8], freshness: "Güncel", reliability: "Çok Yüksek", status: "5 ana başlık doğrulandı; bağımsız denetim kapsam dışı bırakıldı" },
  { id: "s1015_spl_mkt", tier: 2, title: "SPL Mevzuat Kesim Tarihi (30.06.2026)", url: "https://spl.com.tr/mevzuat-kesim-tarihi/", pubDate: "2026", accessDate: "2026-12-10", type: "Resmî Sınav Kuralı", chapters: [1,2,3,4,5,6,7,8], freshness: "Güncel", reliability: "Çok Yüksek", status: "18 Aralık 2026 sınavı için MKT = 30.06.2026 doğrulandı" },
  { id: "s1015_kgk", tier: 1, title: "KGK Türkiye Muhasebe ve Finansal Raporlama Standartları (TMS 2, 16, 23, 36, 40; TFRS 15, 16)", url: "https://www.kgk.gov.tr/", pubDate: "2026", accessDate: "2026-12-10", type: "Resmî Muhasebe Standartları", chapters: [3,8], freshness: "Güncel", reliability: "Çok Yüksek", status: "Standart hükümleri doğrulandı" },
  { id: "s1015_gib_stopaj", tier: 1, title: "GVK m.42–44, m.94/3 & 9707 CBK (Yıllara Yaygın İnşaat %5 / %1 Stopaj)", url: "https://www.gib.gov.tr/", pubDate: "2025-03-29", accessDate: "2026-12-10", type: "Resmî Vergi Mevzuatı", chapters: [5,6], freshness: "Güncel (2026)", reliability: "Çok Yüksek", status: "Genel %5, raylı sistem/gemi %1 doğrulandı" },
  { id: "s1015_gib_kdv", tier: 1, title: "KDV Genel Uygulama Tebliği (Yapım İşleri 4/10 Tevkifat, 5M TL Sınır)", url: "https://www.gib.gov.tr/", pubDate: "2026", accessDate: "2026-12-10", type: "Resmî KDV Tebliği", chapters: [6], freshness: "Güncel (2026)", reliability: "Çok Yüksek", status: "601 kodu 4/10 tevkifat doğrulandı" },
  { id: "s1015_sgk", tier: 1, title: "5510 sayılı Kanun m.85 & SGK Asgari İşçilik Uygulaması (%25 Eksiltme)", url: "https://www.sgk.gov.tr/", pubDate: "2025-02-27", accessDate: "2026-12-10", type: "Resmî SGK Mevzuatı", chapters: [7], freshness: "Güncel (2026)", reliability: "Çok Yüksek", status: "Ünitece %25 eksiltme ve fark PEK formülü doğrulandı" }
];

const CONFLICTS_1015 = [
  { id: "c1015_stopaj", chapter: 6, title: "Yıllara Yaygın İnşaat Stopaj Oranı: %3 (Eski) → %5 (Genel) & %1 (9707 CBK)", splNoteOrOld: "2021 öncesi soru bankalarında stopaj oranı %3 olarak geçer.", currentLaw: "3491 sayılı CBK ile genel oran %5'e çıkarıldı; 9707 sayılı CBK (01.04.2025) ile demiryolu/metro/tramvay ve gemi inşasında %1 uygulanır.", effectiveDate: "01.03.2021 & 01.04.2025", examGuidance: "Aksi belirtilmedikçe genel yıllara yaygın inşaat stopajı %5'tir." },
  { id: "c1015_tevkifat", chapter: 6, title: "Yapım İşleri KDV Tevkifatı: 3/10 (Eski) → 4/10 (Güncel)", splNoteOrOld: "Eski kaynaklarda yapım işleri KDV tevkifatı 3/10 olarak yer alır.", currentLaw: "35 Seri No.lu Tebliğ sonrası güncel oran 4/10'dur (diğer KDV mükelleflerinde KDV dahil 5.000.000 TL sınırıyla).", effectiveDate: "01.03.2021 (2026 geçerli)", examGuidance: "Sınavda yapım işleri tevkifatı 4/10 esas alınır." },
  { id: "c1015_lifo", chapter: 3, title: "LIFO Yöntemi: TMS 2 ve VUK'ta Yasak!", splNoteOrOld: "Eski ders kitapları LIFO hesaplamasını teorik olarak anlatabilir.", currentLaw: "Hem TMS 2 Stoklar standardında hem güncel VUK hükümlerinde LIFO yöntemi yasaktır (yalnızca Gerçek Parti, FIFO ve Ağırlıklı Ortalama geçerlidir).", effectiveDate: "Yürürlükte", examGuidance: "Hangi yöntem TMS 2'de kullanılamaz sorusunun klasik cevabı LIFO'dur." },
  { id: "c1015_tms40_amort", chapter: 8, title: "TMS 40 Gerçeğe Uygun Değer Modelinde Amortisman Ayrılmaz", splNoteOrOld: "Adaylar TMS 16 yeniden değerleme modeliyle karıştırıp amortisman ayırır.", currentLaw: "TMS 40 Maliyet Modelinde amortisman ayrılır; Gerçeğe Uygun Değer Modelinde amortisman AYRILMAZ ve değer değişimi doğrudan Kâr/Zarar'a yazılır.", effectiveDate: "Yürürlükte", examGuidance: "TMS 16 Yeniden Değerleme -> OCI + Amortisman VAR; TMS 40 GUD -> Kâr/Zarar + Amortisman YOK." }
];

const TRAPS_1015 = [
  { ch: 3, topic: "LIFO Kullanımı (TMS 2 & VUK)", val: "YASAK", trap: "Hem TMS 2'de hem güncel VUK'ta LIFO kullanılamaz; yalnızca FIFO, Ağırlıklı Ortalama ve Gerçek Parti Maliyeti geçerlidir." },
  { ch: 3, topic: "Amortisman Yöntemi Değişikliği (VUK)", val: "Azalan → Normal OK / Tersine YASAK", trap: "Normal (doğrusal) amortismandan azalan bakiyelere GEÇİLEMEZ; azalan bakiyelerden normale geçilebilir." },
  { ch: 3, topic: "Azalan Bakiyeler Üst Sınırı", val: "2× Normal, Max %50", trap: "Faydalı ömür 3 yıl olsa bile (2 × %33,33 = %66,67) oran %50'yi aşamaz!" },
  { ch: 5, topic: "Ortak Genel Gider vs Ortak Amortisman (GVK m.43)", val: "Gider: Harcama / Amortisman: Gün", trap: "Ortak genel giderler HARCAMA oranına göre, ortak makinelerin amortismanları KULLANILDIKLARI GÜN sayısına göre dağıtılır!" },
  { ch: 5, topic: "Yıllara Yaygın İnşaat Geçici Vergi", val: "TABİ DEĞİL", trap: "GVK m.42 kapsamındaki yıllara yaygın inşaat işlerinden geçici vergi alınmaz; kâr/zarar işin bittiği yıl beyan edilir." },
  { ch: 6, topic: "Yıllara Yaygın İnşaat Stopaj Oranı", val: "%5 (Raylı/Gemi: %1)", trap: "Eski %3 oranına düşme! Genel oran %5, 01.04.2025 sonrası demiryolu/metro/gemi inşasında %1'dir." },
  { ch: 6, topic: "Yapım İşleri KDV Tevkifatı (601)", val: "4/10 (5M TL sınır)", trap: "Eski 3/10 oranına düşme! Belirlenmiş alıcıda sınır yok; diğer KDV mükelleflerinde KDV dahil 5.000.000 TL ve üzeri 4/10." },
  { ch: 7, topic: "SGK Asgari İşçilik %25 Eksiltme", val: "Ünite: VAR / Müfettiş: YOK", trap: "Ünitece ön değerlendirmede orandan %25 düşülür (ör. %9 → %6,75); müfettiş/SMMM-YMM incelemesinde eksiltme yapılmaz!" },
  { ch: 8, topic: "TMS 40 GUD Modeli Amortisman", val: "AMORTİSMAN YOK", trap: "TMS 40 Gerçeğe Uygun Değer modelinde amortisman ayrılmaz ve değer değişimi Özkaynaklara değil doğrudan Kâr/Zarar'a yazılır." },
  { ch: 8, topic: "TMS 16 → TMS 40 vs TMS 2 → TMS 40 Geçişi", val: "16→40: OCI / 2→40: Kâr-Zarar", trap: "Kendi kullanılan bina (TMS 16) GUD'lu YAG'a geçerken pozitif fark OCI'ya; Stok (TMS 2) GUD'lu YAG'a geçerken fark doğrudan Kâr/Zarar'a yazılır!" },
  { ch: 8, topic: "TFRS 16 Kiracı vs Kiraya Veren", val: "Kiracı: Tek Model / Veren: İkili", trap: "TFRS 16 faaliyet/finansal ayrımını yalnızca KİRACI için kaldırdı; KİRAYA VEREN hâlâ faaliyet ve finansal kiralama ayrımı yapar!" },
  { ch: 8, topic: "TMS 23 Borçlanma Maliyetleri", val: "Özellikli Varlıkta Aktifleştir", trap: "Genel borçlanmalarda aktifleştirme oranı (ağırlıklı ortalama borçlanma maliyeti) uygulanır; faaliyete uzun ara verilirse aktifleştirme durdurulur." }
];

const FLASHCARDS_1015 = [
  { id: "fc15_1", ch: 2, q: "7/A ve 7/B maliyet seçenekleri arasındaki temel fark nedir?", a: "7/A giderleri fonksiyon esasına (710/720/730/740/770), 7/B ise çeşit esasına (790–797) göre izler." },
  { id: "fc15_2", ch: 3, q: "TMS 2 Stoklar standardına göre Net Gerçekleşebilir Değer (NGD) nasıl hesaplanır?", a: "NGD = Tahmini Satış Fiyatı − Tahmini Tamamlanma Maliyeti − Tahmini Satış Giderleri. Stoklar maliyet ve NGD'den DÜŞÜK olanıyla değerlenir." },
  { id: "fc15_3", ch: 3, q: "TMS 2 ve VUK kapsamında LIFO yöntemi kullanılabilir mi?", a: "Hayır. LIFO hem TMS 2'de hem VUK'ta yasaktır." },
  { id: "fc15_4", ch: 4, q: "Özel inşaat işletmesinin konut satışından önce müşteriden aldığı peşinat hangi hesapta izlenir?", a: "340 Alınan Sipariş Avansları (pasif hesap — teslim gerçekleşmeden hasılat yazılmaz)." },
  { id: "fc15_5", ch: 4, q: "İşletmenin kendi kullanımı için inşa ettiği fabrika tamamlanana kadar hangi hesapta izlenir?", a: "258 Yapılmakta Olan Yatırımlar (tamamlanınca 252 Binalar hesabına devredilir)." },
  { id: "fc15_6", ch: 5, q: "Yıllara yaygın inşaat taahhüt işlerinde maliyetler ve hakedişler dönem sonunda hangi hesaplarda toplanır?", a: "Maliyetler 170–177 Yıllara Yaygın İnşaat ve Onarım Maliyetleri (borç), hakedişler 350–357 Yıllara Yaygın İnşaat ve Onarım Hakediş Bedelleri (alacak) hesaplarında toplanır." },
  { id: "fc15_7", ch: 5, q: "GVK m.43 uyarınca ortak genel giderler ile ortak makine amortismanları nasıl dağıtılır?", a: "Ortak genel giderler HARCAMA oranına göre; ortak makine amortismanları ise her işte KULLANILDIKLARI GÜN sayısına göre dağıtılır." },
  { id: "fc15_8", ch: 6, q: "Yıllara yaygın inşaat hakedişlerinde güncel stopaj oranı ve KDV tevkifat oranı nedir?", a: "Genel stopaj %5 (raylı sistem/gemi %1); yapım işleri KDV tevkifatı 4/10 (601 kodu)." },
  { id: "fc15_9", ch: 7, q: "SGK ünitece asgari işçilik ön değerlendirmesinde hangi indirim uygulanır?", a: "Asgari işçilik oranına %25 eksiltme uygulanır (müfettiş/SMMM-YMM incelemesinde uygulanmaz)." },
  { id: "fc15_10", ch: 8, q: "TMS 40 Gerçeğe Uygun Değer modelinde amortisman ayrılır mı ve değer artışı nereye yazılır?", a: "Amortisman ayrılmaz; GUD artışı veya azalışı doğrudan dönem Kâr/Zarar'ına yazılır." },
  { id: "fc15_11", ch: 8, q: "TMS 16'dan TMS 40'a (GUD modeli) geçişte oluşan pozitif değer farkı nereye kaydedilir?", a: "Özkaynaklarda Yeniden Değerleme Artışı (Diğer Kapsamlı Gelir — OCI) hesabına kaydedilir (TMS 2'den geçişte ise Kâr/Zarar'a)." },
  { id: "fc15_12", ch: 8, q: "TMS 36'ya göre Geri Kazanılabilir Tutar nasıl belirlenir?", a: "Satış Maliyetleri Düşülmüş Gerçeğe Uygun Değer ile Kullanım Değerinden YÜKSEK olanıdır. Defter değeri bunu aşarsa değer düşüklüğü zararı yazılır." }
];
