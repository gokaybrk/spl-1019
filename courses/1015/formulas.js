// SPL 1015 — Aranabilir Muhasebe ve Hesaplama Formül Kütüphanesi (16 Formül, MKT: 30.06.2026)

const FORMULAS_1015 = [
  {
    id: "f_linear_dep", ch: 3, name: "Doğrusal (Normal) Amortisman",
    mathHtml: `Yıllık Amortisman = <span class="math-frac"><span>Maliyet Bedeli − Kalıntı Değer</span><span>Faydalı Ömür (Yıl)</span></span>`,
    purpose: "Maddi duran varlığın maliyetini faydalı ömrü boyunca her yıla eşit tutarda dağıtmak.",
    vars: "Maliyet Bedeli (alış + nakliye + montaj), Kalıntı (Hurda) Değer (VUK'ta 0 kabul edilir; TMS 16'da düşülür), Faydalı Ömür.",
    conditions: "TMS 16'da varlık kullanıma hazır olduğunda başlar; VUK'ta aktife girdiği yıl tam yıl ayrılır.",
    exceptions: "Boş arsa ve araziler amortismana tabi değildir (TMS 16 m.58, VUK m.314).",
    example: "Maliyet: 1.200.000 TL, Kalıntı: 200.000 TL, Ömür: 5 yıl → (1.200.000 − 200.000) / 5 = 200.000 TL/yıl.",
    mistakes: "VUK sorularında kalıntı değer düşmek veya boş arsa payına amortisman ayırmak.",
    ref: "VUK m.315 · TMS 16 m.50–62", splPage: null
  },
  {
    id: "f_declining_dep", ch: 3, name: "Azalan Bakiyeler Yöntemi (VUK)",
    mathHtml: `Oran = min(2 × Normal Oran, %50) &nbsp;|&nbsp; Yıllık Amortisman = Net Defter Değeri × Oran`,
    purpose: "Varlığın ilk yıllarında daha yüksek amortisman gideri yazmak.",
    vars: "Net Defter Değeri = Maliyet − Birikmiş Amortisman. Son yılda kalan tutarın tamamı gider yazılır.",
    conditions: "Bilanço esasına göre defter tutan mükellefler uygulayabilir.",
    exceptions: "Normal yöntemden azalan bakiyelere GEÇİLEMEZ; azalan bakiyelerden normale geçilebilir (VUK Mük. m.320). Oran %50'yi aşamaz.",
    example: "Ömür 5 yıl → Normal %20 → Azalan %40. 1.000.000 TL için 1. yıl: 400.000 TL; 2. yıl: 600.000 × %40 = 240.000 TL.",
    mistakes: "3 yıllık varlıkta %66,67 uygulamak (üst sınır %50!) veya son yılda kalanı sıfırlamamak.",
    ref: "VUK Mükerrer m.315", splPage: null
  },
  {
    id: "f_kist_dep", ch: 3, name: "Kıst Amortisman (Binek Otomobil)",
    mathHtml: `İlk Yıl Amortismanı = <span class="math-frac"><span>Yıllık Amortisman</span><span>12</span></span> × Kalan Ay Sayısı (İktisap Ayı Tam)`,
    purpose: "Binek otomobillerde iktisap edildiği yıl yalnızca aktife girdiği aydan yıl sonuna kadar amortisman ayırmak.",
    vars: "Kalan Ay = 12 − İktisap Ayı + 1 (ör. Ekim = 10. ay → 3 ay).",
    conditions: "VUK m.320 uyarınca faaliyetleri binek oto kiralama/işletme olmayan işletmelerin binek otomobillerinde zorunludur.",
    exceptions: "İlk yıl ayrılmayan kısım son yıl amortismanına eklenir; yok olmaz.",
    example: "1.200.000 TL, 5 yıl (yıllık 240.000 TL), 15 Ekim alımı (3 ay): 240.000 × 3/12 = 60.000 TL. Eksik 180.000 TL 5. yıla eklenir.",
    mistakes: "İktisap ayını yarım saymak veya eksik kısmı sonraki yıla (2. yıla) eklemek (son yıla eklenir!).",
    ref: "VUK m.320", splPage: null
  },
  {
    id: "f_aom", ch: 3, name: "Ağırlıklı Ortalama Maliyet (Stok)",
    mathHtml: `Birim Maliyet = <span class="math-frac"><span>Dönem Başı Stok Tutarı + Dönem İçi Alışlar Tutarı</span><span>Dönem Başı Miktar + Dönem İçi Alışlar Miktarı</span></span>`,
    purpose: "Benzer stok birimlerinin ortalama maliyetini bularak SMM ve dönem sonu stoğunu değerlemek.",
    vars: "Satılan Malın Maliyeti (SMM) = Satılan Miktar × Birim Maliyet.",
    conditions: "TMS 2 ve VUK kapsamında geçerlidir.",
    exceptions: "LIFO yöntemi hem TMS 2'de hem VUK'ta yasaktır.",
    example: "100 adet × 50 TL + 300 adet × 70 TL = 26.000 TL / 400 adet = 65 TL/adet.",
    mistakes: "Fiyatların basit aritmetik ortalamasını almak ((50+70)/2 = 60 TL hatası!).",
    ref: "TMS 2 m.25–27 · VUK m.274", splPage: null
  },
  {
    id: "f_nrv", ch: 3, name: "Net Gerçekleşebilir Değer (NGD — TMS 2)",
    mathHtml: `NGD = Tahmini Satış Fiyatı − Tahmini Tamamlanma Maliyeti − Tahmini Satış Giderleri`,
    purpose: "Stokların maliyet bedeli ile NGD'den DÜŞÜK olanıyla değerlenmesini sağlamak.",
    vars: "Değer Düşüklüğü Karşılığı = max(0, Maliyet − NGD).",
    conditions: "Her raporlama dönemi sonunda yeniden değerlendirilir.",
    exceptions: "NGD sonradan artarsa önceki değer düşüklüğü (ilk maliyeti aşmamak kaydıyla) iptal edilir.",
    example: "Maliyet 500.000 TL, Satış 540.000 TL, Tamamlama 40.000 TL, Satış Gideri 30.000 TL → NGD = 470.000 TL → 30.000 TL değer düşüklüğü.",
    mistakes: "Satış giderlerini (komisyon, nakliye) düşmeyi unutmak veya NGD > Maliyet iken kâr yazmak.",
    ref: "TMS 2 m.6, m.9, m.28", splPage: null
  },
  {
    id: "f_ortak_gider", ch: 5, name: "Ortak Genel Gider Dağıtımı (GVK m.43)",
    mathHtml: `İşe Düşen Ortak Gider = Toplam Ortak Gider × <span class="math-frac"><span>İlgili İşin Yıllık Harcaması</span><span>Tüm İşlerin Toplam Yıllık Harcaması</span></span>`,
    purpose: "Birden fazla yıllara yaygın inşaat işinin ortak genel giderlerini her işe adil dağıtmak.",
    vars: "Yalnızca yıllara yaygın işler varsa HARCAMA oranı; yıllara yaygın + diğer işler varsa harcama + diğer işlerin HASILAT toplamı esas alınır.",
    conditions: "Yıl sonunda 170–177 hesaplarına dağıtılır.",
    exceptions: "Ortak makinelerin amortismanı bu formülle değil, KULLANIM GÜNÜ oranıyla dağıtılır!",
    example: "A işi harcama 6.000.000, B işi 4.000.000, Ortak gider 1.000.000 → A payı: 1.000.000 × (6/10) = 600.000 TL.",
    mistakes: "Ortak genel gideri hakediş tutarına veya gün sayısına göre dağıtmak.",
    ref: "193 sayılı GVK m.43/1", splPage: null
  },
  {
    id: "f_ortak_amort", ch: 5, name: "Ortak Amortisman Dağıtımı (GVK m.43)",
    mathHtml: `İşe Düşen Amortisman = Yıllık Amortisman × <span class="math-frac"><span>Makinenin İlgili İşte Kullanıldığı Gün</span><span>365 (veya Toplam Kullanım Günü)</span></span>`,
    purpose: "Birden fazla inşaatta kullanılan ortak tesisat, makine ve ulaştırma araçlarının amortismanını dağıtmak.",
    vars: "Boşta (kullanılmadan) geçen günlere isabet eden amortisman ortak genel giderlere eklenip harcama oranıyla dağıtılır.",
    conditions: "Yalnızca birden fazla işte ortak kullanılan duran varlıklarda uygulanır.",
    exceptions: "Tek bir inşaata tahsisli makinenin amortismanı doğrudan o işin maliyetine yazılır.",
    example: "Yıllık amortisman 360.000 TL; A işinde 240 gün, B işinde 120 gün → A payı: 240.000 TL, B payı: 120.000 TL.",
    mistakes: "Ortak amortismanı harcama oranına göre dağıtmak (gün/süre esastır!).",
    ref: "193 sayılı GVK m.43/3", splPage: null
  },
  {
    id: "f_stopaj", ch: 6, name: "Yıllara Yaygın İnşaat Hakediş Stopajı",
    mathHtml: `Stopaj = Hakediş Tutarı (KDV Hariç) × %5 &nbsp;<span style="font-size:12px;color:var(--text-muted);">(Raylı sistem / Gemi: %1)</span>`,
    purpose: "GVK m.42 kapsamındaki yıllara yaygın inşaat hakediş ve avanslarından kesilecek vergi tevkifatını hesaplamak.",
    vars: "Kesilen tutar müteahhit kayıtlarında 193 Peşin Ödenen Vergiler ve Fonlar hesabına borç yazılır.",
    conditions: "İşin yıllara yaygın olması (birden fazla takvim yılına sarkması) şarttır.",
    exceptions: "Aynı yıl başlayıp aynı yıl biten inşaat işlerinde stopaj KESİLMEZ. 9707 CBK ile raylı ulaşım/gemi işlerinde %1 uygulanır.",
    example: "2.000.000 TL (KDV hariç) hakediş → Stopaj = 2.000.000 × %5 = 100.000 TL.",
    mistakes: "Stopajı KDV dahil tutar üzerinden hesaplamak veya eski %3 oranını kullanmak.",
    ref: "GVK m.94/3 · KVK m.15/1-a · 9707 CBK", splPage: null
  },
  {
    id: "f_kdv_tevkifat", ch: 6, name: "Yapım İşleri KDV Tevkifatı (601 Kodu)",
    mathHtml: `Tevkif Edilen KDV = (Hakediş × %20) × <span class="math-frac"><span>4</span><span>10</span></span> &nbsp;|&nbsp; Satıcıya Ödenen KDV = Hesaplanan KDV × <span class="math-frac"><span>6</span><span>10</span></span>`,
    purpose: "Yapım işlerinde alıcının KDV-2 ile sorumlu sıfatıyla beyan edeceği ve satıcıya ödeyeceği KDV tutarlarını ayırmak.",
    vars: "Net Ödenecek = Hakediş + Satıcıya Ödenen KDV (6/10) − Stopaj (%5).",
    conditions: "Belirlenmiş alıcılarda tutar sınırı yok; diğer KDV mükelleflerinde KDV dahil 5.000.000 TL ve üzeri.",
    exceptions: "Hem alıcı hem satıcı belirlenmiş alıcıysa tevkifat uygulanmaz.",
    example: "1.000.000 TL hakediş: KDV 200.000 TL → Tevkifat (4/10) = 80.000 TL, Satıcıya KDV = 120.000 TL, Stopaj (%5) = 50.000 TL → Net Ödeme = 1.070.000 TL.",
    mistakes: "Eski 3/10 oranını kullanmak veya tevkifatı hakediş bedelinin %40'ı sanmak (KDV'nin 4/10'udur!).",
    ref: "KDV Genel Uygulama Tebliği (I/C-2.1.3.2.1)", splPage: null
  },
  {
    id: "f_asgari_iscilik", ch: 7, name: "Özel Bina SGK Asgari İşçilik ve Eksik İşçilik",
    mathHtml: `Gerekli PEK = (Alan × Birim Maliyet) × (Oran × 0,75) &nbsp;|&nbsp; Fark PEK = Gerekli PEK − Bildirilen PEK`,
    purpose: "SGK ilişiksizlik belgesi için bildirilmesi gereken asgari prime esas kazancı ve fark işçiliği hesaplamak.",
    vars: "Ünitece ön değerlendirmede asgari işçilik oranına %25 eksiltme (× 0,75) uygulanır.",
    conditions: "Özel nitelikli bina inşaatlarında yapı yaklaşık birim maliyeti esas alınır.",
    exceptions: "SGK müfettişi veya SMMM/YMM raporunda %25 eksiltme uygulanmaz (tam oran kullanılır).",
    example: "1.000 m² × 10.000 TL = 10.000.000 TL; Oran %9 → Ünite oranı %6,75 → Gerekli PEK = 675.000 TL. Bildirilen 575.000 TL → Fark PEK = 100.000 TL.",
    mistakes: "Eksiltmeyi %25 puan düşmek sanmak (%9 × 0,75 = %6,75!) veya Fark PEK ile Fark Primini karıştırmak.",
    ref: "5510 sayılı SSGSSK m.85", splPage: null
  },
  {
    id: "f_tms23_cap", ch: 8, name: "TMS 23 Genel Borçlanma Aktifleştirme Oranı",
    mathHtml: `Aktifleştirme Oranı = <span class="math-frac"><span>Dönem İçi Genel Borçlanma Maliyetleri Toplamı</span><span>Ağırlıklı Ortalama Genel Borç Tutarı</span></span>`,
    purpose: "Özellikli varlık inşasında kullanılan genel amaçlı kredilerden aktifleştirilecek faiz tutarını bulmak.",
    vars: "Aktifleştirilecek Tutar = Ağırlıklı Ortalama Harcama × Aktifleştirme Oranı (fiili borçlanma maliyetini aşamaz).",
    conditions: "Harcama yapılması, borçlanma maliyetine katlanılması ve hazırlık faaliyetlerinin başlaması gerekir.",
    exceptions: "Spesifik (özel amaçlı) kredide geçici yatırım geliri aktifleştirilen borçlanma maliyetinden DÜŞÜLÜR.",
    example: "10M TL (%20) ve 10M TL (%30) genel kredi → Ort. oran %25. Yıl ortası harcama 4M TL → Aktifleştirme = 4M × %25 = 1.000.000 TL.",
    mistakes: "Spesifik krediden elde edilen geçici mevduat faizini düşmeyi unutmak.",
    ref: "TMS 23 m.12, m.14", splPage: null
  },
  {
    id: "f_tms36_imp", ch: 8, name: "TMS 36 Geri Kazanılabilir Tutar ve Değer Düşüklüğü",
    mathHtml: `Geri Kazanılabilir Tutar = max(GUD − Satış Maliyetleri, Kullanım Değeri) &nbsp;|&nbsp; Zarar = Defter Değeri − GKT`,
    purpose: "Varlığın defter değerinin geri kazanılabilir tutarı aşıp aşmadığını test etmek.",
    vars: "Defter Değeri > Geri Kazanılabilir Tutar ise aradaki fark değer düşüklüğü zararıdır.",
    conditions: "Her raporlama tarihinde değer düşüklüğü göstergesi olup olmadığı incelenir.",
    exceptions: "Şerefiye (Goodwill) için ayrılan değer düşüklüğü zararı sonraki dönemlerde ASLA iptal edilemez.",
    example: "Defter Değeri 5.000.000, GUD−Satış 4.200.000, Kullanım Değeri 4.600.000 → GKT = 4.600.000 → Zarar = 400.000 TL.",
    mistakes: "GKT için düşük olanı seçmek (YÜKSEK olan seçilir!) veya satış maliyetlerini GUD'den düşmemek.",
    ref: "TMS 36 m.6, m.18, m.59", splPage: null
  },
  {
    id: "f_tfrs15_poc", ch: 8, name: "TFRS 15 Tamamlanma Oranı (Girdi / Maliyet Yöntemi)",
    mathHtml: `Tamamlanma Oranı = <span class="math-frac"><span>Katlanılan Kümülatif Maliyet</span><span>Tahmini Toplam Sözleşme Maliyeti</span></span> &nbsp;|&nbsp; Hasılat = Sözleşme Bedeli × Oran`,
    purpose: "Zamana yayılı inşaat sözleşmelerinde dönem hasılatını ve kârını ölçmek.",
    vars: "Dönem Hasılatı = Kümülatif Hasılat − Önceki Dönemlerde Kaydedilen Hasılat.",
    conditions: "TFRS 15 m.35'teki zamana yayılı 3 kriterden en az birinin sağlanması gerekir.",
    exceptions: "Önemli verimsizlikler (anormal fire) tamamlanma oranı payına dahil edilmez.",
    example: "Sözleşme 20M TL, Toplam Tahmini Maliyet 16M TL, 1. yıl maliyet 6,4M TL → Oran = 6,4/16 = %40 → 1. yıl hasılat = 8M TL, kâr = 1,6M TL.",
    mistakes: "2. yılda kümülatif hasılattan 1. yıl hasılatını düşmeyi unutmak.",
    ref: "TFRS 15 m.35, m.39–45", splPage: null
  },
  {
    id: "f_tms40_fv", ch: 8, name: "TMS 40 Gerçeğe Uygun Değer Değişimi",
    mathHtml: `Dönem Kâr/Zarar Etkisi = Dönem Sonu GUD − Dönem Başı GUD (veya Maliyet)`,
    purpose: "Yatırım amaçlı gayrimenkullerde GUD modeli uygulandığında gelir tablosu etkisini belirlemek.",
    vars: "Pozitif fark gelir, negatif fark gider olarak doğrudan Kâr/Zarar'a yansıtılır.",
    conditions: "GUD modeli seçildiğinde tüm YAG'lara uygulanır ve amortisman ayrılmaz.",
    exceptions: "TMS 16'dan (kendi kullanım) TMS 40'a (GUD) geçişteki pozitif fark Kâr/Zarar'a değil Özkaynaklara (OCI) yazılır.",
    example: "Dönem başı GUD 12.000.000 TL, Dönem sonu GUD 14.500.000 TL → Kâr/Zarar'a +2.500.000 TL gelir; amortisman = 0 TL.",
    mistakes: "GUD modelinde amortisman ayırmak veya değer artışını Özkaynaklara (OCI) yazmak.",
    ref: "TMS 40 m.33–35, m.61–63", splPage: null
  },
  {
    id: "f_arsa_maliyet", ch: 4, name: "Arsa Karşılığı İnşaatta Müteahhit Birim Maliyeti",
    mathHtml: `Müteahhit Birim Maliyeti = <span class="math-frac"><span>Toplam İnşaat Maliyeti (Arsa Sahibine Verilenler Dahil)</span><span>Müteahhide Kalan Bağımsız Bölüm Sayısı (veya m²)</span></span>`,
    purpose: "Arsa sahibine bırakılan dairelerin maliyetini müteahhide kalan dairelere arsa payı maliyeti olarak yüklemek.",
    vars: "Arsa sahibine teslim edilen dairelerin inşaat maliyeti = Müteahhidin katlandığı arsa bedelidir.",
    conditions: "Eşit nitelikli bağımsız bölümlerde adet, farklı büyüklüklerde m² veya şerefiye puanı kullanılır.",
    exceptions: "Arsa sahibine ayrıca nakit ödeme yapıldıysa toplam maliyete eklenir.",
    example: "20 eşit daire toplam 40.000.000 TL maliyet; 10 daire arsa sahibine, 10 daire müteahhide → Müteahhidin 1 dairesinin maliyeti = 40M / 10 = 4.000.000 TL.",
    mistakes: "Toplam maliyeti 20 daireye bölüp arsa payı maliyetini ihmal etmek (2M TL hatası!).",
    ref: "VUK m.267, m.275 · 76 Sayılı GVK Sirküleri", splPage: null
  },
  {
    id: "f_tfrs16_rou", ch: 8, name: "TFRS 16 Kullanım Hakkı Varlığı İlk Ölçümü",
    mathHtml: `Kullanım Hakkı Varlığı = Kira Yükümlülüğü (BKD) + Peşin Kiralar + Başlangıç Doğrudan Maliyetleri − Teşvikler`,
    purpose: "Kiracının bilançosunda aktifleştireceği Kullanım Hakkı Varlığının başlangıç maliyetini hesaplamak.",
    vars: "Kira Yükümlülüğü = Ödenmemiş kira ödemelerinin zımni faiz (veya alternatif borçlanma faizi) ile bugünkü değeri.",
    conditions: "Süresi >12 ay ve düşük değerli olmayan tüm kiralamalarda kiracı uygular.",
    exceptions: "Kısa vadeli (≤12 ay, satın alma opsiyonsuz) veya düşük değerli varlık kiralarında kiracı doğrudan gider yazabilir.",
    example: "Kira yükümlülüğü BKD 1.000.000 + Peşinat 100.000 + Komisyon 30.000 − Teşvik 20.000 = 1.110.000 TL.",
    mistakes: "Alınan kiralama teşviklerini eklemek (düşülür!) veya kiraya verende de tek model uygulamak.",
    ref: "TFRS 16 m.22–26", splPage: null
  }
];
