// SPL 1019 Mevzuata Özel Öğrenme Araçları — Doğrulanmış Mevzuat Verileri (MKT: 30.06.2026)

const DEADLINES_LIB = [
  { ch: 1, title: "Değerleme uzmanının hizmet verdiği ortaklıkta görev alma yasağı", value: "2 yıl", law: "III-62.3 sayılı Tebliğ", note: "Hizmet verilen ortaklık ve iştiraklerinde her ne unvanla olursa olsun 2 yıl geçmeden görev alınamaz." },
  { ch: 2, title: "Taşınmazda olağan kazandırıcı zamanaşımı", value: "10 yıl", law: "4721 sayılı TMK m.712", note: "Tapu kütüğüne yolsuz tescil + davasız, aralıksız, iyiniyetli zilyetlik." },
  { ch: 2, title: "Taşınmazda olağanüstü kazandırıcı zamanaşımı", value: "20 yıl", law: "4721 sayılı TMK m.713", note: "Tapuya kayıtlı olmayan taşınmazda davasız, aralıksız, malik sıfatıyla zilyetlik." },
  { ch: 2, title: "Üst hakkının sürekli nitelik kazanma alt sınırı / azami süresi", value: "En az 30 yıl / En çok 100 yıl", law: "4721 sayılı TMK m.826, m.836", note: "Bağımsız ve en az 30 yıllık (veya süresiz) üst hakkı tapuya ayrı taşınmaz olarak kaydedilebilir." },
  { ch: 2, title: "Kanuni ipotek haklarının tescil süresi (satıcı, mirasçı, yapı alacaklısı)", value: "3 ay", law: "4721 sayılı TMK m.894-895", note: "Mülkiyetin naklinden veya yüklenilen işin tamamlanmasından itibaren 3 ay." },
  { ch: 3, title: "Belediyelerin 5 yıllık imar programlarını hazırlama süresi", value: "3 ay", law: "3194 sayılı İmar Kanunu m.10", note: "İmar planının yürürlüğe girmesinden itibaren en geç 3 ay içinde 5 yıllık program hazırlanır." },
  { ch: 3, title: "Parselasyon planlarının askı süresi", value: "1 ay", law: "3194 sayılı İmar Kanunu m.19", note: "Belediye encümeni / il idare kurulu onayı sonrası 1 ay askıda kalır." },
  { ch: 3, title: "Yapı ruhsatı sonrası inşaata başlama ve bitirme süreleri", value: "2 yıl başla / 5 yıl bitir", law: "3194 sayılı İmar Kanunu m.29", note: "Süresinde başlanmaz veya 5 yılda bitirilip yenilenmezse ruhsat hükümsüz kalır." },
  { ch: 4, title: "İskân Kanunu taşınmaz temlik kısıtlaması (satılamaz/haczedilemez)", value: "10 yıl", law: "5543 sayılı İskân Kanunu m.21", note: "Temlik tarihinden itibaren 10 yıl satılamaz, bağışlanamaz, terhin/haciz edilemez." },
  { ch: 5, title: "Kat malikleri kurulu 1. ve 2. toplantı arası süre", value: "En az 7 gün, en geç 15 gün", law: "634 sayılı KMK m.30", note: "TDUB Genel Kurulundaki en az 15 gün kuralıyla karıştırılmamalıdır." },
  { ch: 6, title: "Yeni kurulan belediyenin sınır tespiti / kesinleşen sınırın değişmezliği", value: "6 ay tespit / 5 yıl değişmez", law: "5393 sayılı Belediye Kanunu m.6", note: "Zorunlu nedenler olmadıkça kesinleşen sınırlar 5 yıl değiştirilemez." },
  { ch: 7, title: "İlçenin uygulama imar planı yapmaması hâlinde Büyükşehir yetkisi", value: "1 yıl", law: "5216 sayılı Kanun m.7/b", note: "Nazım imar planı yürürlüğe girdikten 1 yıl içinde ilçe yapmazsa Büyükşehir yapar." },
  { ch: 8, title: "Kamulaştırma bedelinin taksitlendirme azami süresi", value: "En fazla 5 yıl", law: "2942 sayılı Kamulaştırma Kanunu m.3", note: "En az 1/6 peşin; küçük çiftçiye istisnasız peşin ödenir." },
  { ch: 10, title: "Kadastro başlangıç duyurusu / askı ilanı / hak düşürücü dava süresi", value: "15 gün / 30 gün / 10 yıl", law: "3402 sayılı Kadastro Kanunu m.4, 11, 12", note: "15 gün önce duyuru, 30 gün askı ilanı, kesinleşmeden itibaren 10 yıl hak düşürücü süre." },
  { ch: 11, title: "Yapı denetim kuruluşu sorumluluk süreleri (iskândan itibaren)", value: "Taşıyıcı: 15 yıl / Diğer: 2 yıl", law: "4708 sayılı Kanun m.3/2", note: "Yapı kullanma izninin (iskân) alındığı tarihten itibaren başlar." },
  { ch: 12, title: "6306 riskli yapı tapu bildirimi / tespite itiraz / yıkım süresi", value: "10 iş günü / 15 gün / Max 90 gün", law: "6306 sayılı Kanun m.3, m.5", note: "Yıkım için maliklere tek seferde 90 günden fazla olmamak üzere süre verilir." },
  { ch: 13, title: "Yeni malikin gereksinim sebebiyle tahliye ihtarı ve dava süresi", value: "1 ay ihtar / 6 ay sonra dava", law: "6098 sayılı TBK m.351", note: "Edinme tarihinden itibaren 1 ay içinde yazılı bildirim, 6 ay sonra tahliye davası." },
  { ch: 14, title: "Yeni inşa edilen mesken geçici emlak vergisi muaflığı", value: "5 yıl", law: "1319 sayılı EVK m.5/a", note: "İnşaatın bittiği yılı izleyen bütçe yılından itibaren 5 yıl boyunca değerin 1/4'ü muaf." },
  { ch: 15, title: "Gerçek kişi taşınmaz satışında değer artış kazancı istisna eşiği", value: "5 tam yıl", law: "193 sayılı GVK Mük. m.80/6", note: "İktisap tarihinden itibaren 5 tam yıl geçtikten sonra elden çıkarmada vergi doğmaz." },
  { ch: 16, title: "Götürü gider yönteminden vazgeçme bekleme süresi", value: "2 yıl", law: "193 sayılı GVK m.74", note: "Götürü gideri seçen mükellef 2 yıl geçmedikçe gerçek gider usulüne dönemez." },
  { ch: 17, title: "TDUB Yönetim ve Denetleme Kurulu görev süresi / Askıya alma üst sınırı", value: "3 yıl / Max 6 ay", law: "TDUB Statüsü m.16, 20, 28 (RG 29.08.2025)", note: "29.08.2025 değişikliğiyle görev süresi 2 yıldan 3 yıla çıkarılmıştır." }
];

const RATIOS_LIMITS_LIB = [
  { ch: 1, title: "Değerleme kuruluşunda SDU asgari pay ve oy hakkı", value: "%51 (en az 2 SDU)", law: "III-62.3 sayılı Tebliğ m.4", note: "Kadroda en az 10 tam zamanlı GDU (en az 2'si SDU) ve kadronun %10'u GDU Yardımcısı." },
  { ch: 3, title: "Düzenleme Ortaklık Payı Oranı (DOPO) azami sınırı", value: "En fazla %45", law: "3194 sayılı İmar Kanunu m.18", note: "DOPO = (Katılım Kütlesi − Dağıtım Kütlesi) / Katılım Kütlesi." },
  { ch: 5, title: "KMK yönetim planı değişikliği ve farklı renk dış cephe boyası", value: "4/5 (Bütün kat malikleri)", law: "634 sayılı KMK m.19, m.28", note: "Yeni bağımsız bölüm ilavesi ve temliki tasarruflar için oybirliği (5/5) aranır." },
  { ch: 7, title: "Büyükşehir belediyesi kuruluş asgari nüfusu", value: "750.000+", law: "5216 sayılı Kanun m.4", note: "Toplam nüfusu 750.000'den fazla olan il belediyeleri kanunla dönüştürülebilir." },
  { ch: 8, title: "Taksitli kamulaştırmada asgari peşinat oranı", value: "En az 1/6 peşin", law: "2942 sayılı Kanun m.3", note: "Kalan tutar en fazla 5 yılda eşit taksitlerle ve en yüksek Devlet borcu faiziyle ödenir." },
  { ch: 9, title: "Yabancı gerçek kişilerin taşınmaz edinim sınırları", value: "İlçe %10 / 30 ha (CB: 60 ha)", law: "2644 sayılı Tapu Kanunu m.35", note: "Özel mülkiyete konu ilçe yüzölçümünün %10'unu ve ülke genelinde 30 hektarı aşamaz." },
  { ch: 11, title: "Yapı denetim sermaye şartı ve hizmet bedeli alt sınırı", value: "%100 mimar/mühendis • Min %1,5", law: "4708 sayılı Kanun m.1, m.5", note: "Ödenmiş sermayenin tamamı mimar/mühendise ait olmalı; hizmet bedeli yaklaşık maliyetin %1,5'inden az olamaz." },
  { ch: 12, title: "6306 riskli yapı parsellerinde yeniden yapım/satış karar çoğunluğu", value: "Salt çoğunluk (%50+1)", law: "6306 sayılı Kanun m.6 (7471 s.K.)", note: "Eski 2/3 kuralı Kasım 2023'te kaldırılmıştır; paydaşların hisseleri oranında salt çoğunluk yeterlidir." },
  { ch: 13, title: "Konut ve çatılı işyeri kiralarında güvence (depozito) üst sınırı", value: "En fazla 3 aylık kira", law: "6098 sayılı TBK m.342", note: "Nakit depozito vadeli tasarruf hesabına yatırılır." },
  { ch: 14, title: "Emlak vergisi oranları (Normal / Büyükşehir)", value: "Mesken ‰1-‰2 • İşyeri ‰2-‰4 • Arsa ‰3-‰6 • Arazi ‰1-‰2", law: "1319 sayılı EVK m.8, m.18", note: "Büyükşehir belediyesi sınırları ve mücavir alanlarda oranlar %100 artırımlı uygulanır." },
  { ch: 14, title: "2026 Değerli Konut Vergisi (DKV) alt sınırı", value: "17.711.000 TL (2026)", law: "1319 sayılı EVK (Seri No: 88 Tebliğ)", note: "Türkiye'de tek meskeni olanlar muaftır; birden fazla meskende en düşük değerli biri muaftır." },
  { ch: 15, title: "2026 Değer Artış Kazancı istisnası ve ÜFE endeksleme şartı", value: "150.000 TL • ÜFE ≥ %10", law: "193 sayılı GVK Mük. m.80-81 (Seri No: 332)", note: "Endeks artışı %10 ve üzerindeyse maliyet bedeli endekslenir." },
  { ch: 15, title: "KVK m.5/1-e iştirak hissesi satış kazancı istisnası", value: "%50 istisna (2 tam yıl)", law: "5520 sayılı KVK m.5/1-e", note: "15.07.2023 sonrası iktisap edilen taşınmazlarda KVK m.5/1-e istisnası uygulanmaz." },
  { ch: 16, title: "2026 Mesken kira geliri istisnası, götürü gider ve emsal kira", value: "58.000 TL • Götürü %15 • Emsal %5", law: "193 sayılı GVK m.21, 73, 74 (Seri No: 332)", note: "GVK m.86/1-d tevkifatsız GMSİ beyan sınırı 2026 için 22.000 TL'dir." }
];

const AUTHORITIES_LIB = [
  { ch: 1, action: "Kapsam dışı değerleme raporu şikâyetleri", authority: "Münhasıran TDUB (Kararları kesindir)", law: "III-62.3 sayılı Tebliğ m.1/4" },
  { ch: 1, action: "Gayrimenkul değerleme kuruluşlarının yetkilendirilmesi ve denetimi", authority: "Sermaye Piyasası Kurulu (SPK)", law: "III-62.3 sayılı Tebliğ m.4, 24" },
  { ch: 3, action: "İmar planlarının onaylanması (belediye sınırlarında)", authority: "Belediye Meclisi", law: "3194 sayılı İmar Kanunu m.8" },
  { ch: 3, action: "Parselasyon planlarının onaylanması (belediye / mücavir alan içi)", authority: "Belediye Encümeni (Dışında: İl İdare Kurulu)", law: "3194 sayılı İmar Kanunu m.19" },
  { ch: 4, action: "Göçmenlerin Türk vatandaşlığına alınması", authority: "Cumhurbaşkanı", law: "5543 sayılı İskân Kanunu m.8" },
  { ch: 6, action: "Belediye sınırlarının kesinleşmesi", authority: "Belediye Meclisi kararı + Kaymakam görüşü + Vali onayı", law: "5393 sayılı Belediye Kanunu m.6" },
  { ch: 6, action: "Belediye taşınmazlarının kiralanması (≤ 3 yıl vs > 3 yıl)", authority: "≤ 3 yıl: Belediye Encümeni | > 3 yıl: Belediye Meclisi", law: "5393 sayılı Belediye Kanunu m.18, m.34" },
  { ch: 7, action: "UKOME ve AYKOME kararlarının yürürlüğe girmesi", authority: "Büyükşehir Belediye Başkanı onayı (Vali değil)", law: "5216 sayılı Kanun m.9" },
  { ch: 8, action: "Birden fazla il sınırında Devlet yararına kamu yararı kararı", authority: "Cumhurbaşkanı (ayrıca onay gerekmez)", law: "2942 sayılı Kamulaştırma Kanunu m.5, m.6" },
  { ch: 9, action: "Kamu tüzel kişisi taşınmazlarının tapuda tescil temsilcisi", authority: "İl Özel İdare: Vali • Belediye: Başkan • Köy: Muhtar", law: "2644 sayılı Tapu Kanunu m.1" },
  { ch: 10, action: "30 günlük askı süresi içindeki kadastro itiraz davaları", authority: "Kadastro Mahkemesi (Kesinleşme sonrası 10 yıl: Asliye Hukuk)", law: "3402 sayılı Kadastro Kanunu m.11, m.25" },
  { ch: 12, action: "Riskli alan kararı / Rezerv yapı alanı belirlenmesi", authority: "Riskli Alan: Cumhurbaşkanı • Rezerv Yapı Alanı: Kentsel Dönüşüm Başkanlığı", law: "6306 sayılı Kanun m.2" },
  { ch: 17, action: "Değerleme meslek standartlarını oluşturma ve güncelleme", authority: "TDUB Standartlar Komitesi (YK onayıyla yürürlüğe girer)", law: "TDUB Statüsü m.24, m.27" }
];

const COMPARISONS_LIB = [
  {
    title: "Değerleme Kuruluşu (III-62.3) vs Yapı Denetim Kuruluşu (4708)",
    cols: ["Kriter", "Değerleme Kuruluşu (III-62.3)", "Yapı Denetim Kuruluşu (4708)"],
    rows: [
      ["Meslek Mensubu Sermaye Payı", "En az %51 (en az 2 SDU)", "%100 (tamamı mimar veya mühendis)"],
      ["Şirket Türü & Pay", "A.Ş., tüm paylar nama yazılı", "Sermaye şirketi, münhasıran yapı denetim"],
      ["Asgari Hizmet Bedeli / Ücret", "Asgari ücret tarifesi; şarta/değere bağlanamaz", "Yapı yaklaşık maliyetinin en az %1,5'i"],
      ["Sorumluluk / Yasak Süresi", "Hizmet verilen şirkette 2 yıl görev yasağı", "İskândan itibaren 15 yıl taşıyıcı / 2 yıl diğer"]
    ]
  },
  {
    title: "İmar Planı (3194 m.8) vs Parselasyon Planı (3194 m.18-19)",
    cols: ["Kriter", "İmar Planı (Nazım / Uygulama)", "Parselasyon Planı (m.18)"],
    rows: [
      ["Onay Mercii (Belediye içi)", "Belediye Meclisi", "Belediye Encümeni"],
      ["Askı Süresi", "1 ay (30 gün)", "1 ay"],
      ["Mekânsal Plan Kademesi mi?", "Evet (Nazım ve Uygulama İmar Planı)", "Hayır (Uygulama aracıdır)"],
      ["DOP Kesintisi", "Planda donatı alanları ayrılır", "En fazla %45 DOPO ile kesinti yapılır"]
    ]
  },
  {
    title: "Belediye Meclisi vs Belediye Encümeni (5393 s.K.)",
    cols: ["İşlem", "Belediye Meclisi (m.18)", "Belediye Encümeni (m.34)"],
    rows: [
      ["Taşınmaz Kiralama", "3 yıldan fazla süreli kiralama", "Süresi 3 yılı geçmemek üzere kiralama"],
      ["Satış, Trampa, Tahsis", "Karar alma yetkisi", "Meclis kararlarını uygulama"],
      ["Plan Onayı", "İmar planlarını onaylama", "Parselasyon ve kamulaştırma kararları"]
    ]
  },
  {
    title: "Konut vs İşyeri Kira Geliri Vergilendirmesi (2026 — 7566 s.K. Sonrası)",
    cols: ["Kriter", "Konut (Mesken) Kirası", "İşyeri Kirası"],
    rows: [
      ["2026 İstisna (GVK m.21)", "58.000 TL (tek istisna)", "İstisna yok"],
      ["Kredi Faizi Gider İndirimi (m.74/4)", "KALDIRILDI (7566 s.K. — 01.01.2025'ten itibaren)", "Gerçek gider usulünde İNDİRİLEBİLİR"],
      ["İktisap Bedelinin %5'i İndirimi", "1 adet konutta 5 yıl süreyle DEVAM", "Uygulanmaz"],
      ["Stopaj (Tevkifat)", "Yok", "%20 stopaj (kiracı vergi sorumlusuysa)"]
    ]
  },
  {
    title: "Kişiye Bağlı İrtifaklar (TMK): Düzenli vs Düzensiz",
    cols: ["Özellik", "İntifa & Oturma (Sükna)", "Üst & Kaynak Hakkı"],
    rows: [
      ["Devir ve Miras", "Devredilemez, mirasçılara geçmez", "Aksi kararlaştırılmadıkça devredilir ve mirasla geçer"],
      ["Tapuda Ayrı Sayfa", "Hayır", "Bağımsız + en az 30 yıl (üst hakkı) ise evet"],
      ["Azami Süre", "Gerçek kişide ömür boyu; tüzel kişide max 100 yıl (intifa)", "Üst hakkı en çok 100 yıl"]
    ]
  }
];

const FLOWCHARTS_LIB = [
  {
    id: "flow_6306",
    ch: 12,
    title: "6306 Sayılı Kanun — Riskli Yapı Dönüşüm Süreci (7471 s.K. Güncel)",
    law: "6306 sayılı Kanun m.3, m.5, m.6",
    steps: [
      { step: "1. Riskli Yapı Tespiti", detail: "Maliklerden biri veya Başkanlıkça lisanslı kuruluşa tespit yaptırılır." },
      { step: "2. Tapu Bildirimi (10 İş Günü)", detail: "Tespit en geç 10 iş günü içinde tapunun beyanlar hanesine işlenmek üzere bildirilir." },
      { step: "3. İtiraz Süresi (15 Gün)", detail: "Tebliğden itibaren 15 gün içinde teknik heyete itiraz edilebilir." },
      { step: "4. Yıkım Süresi (Max 90 Gün)", detail: "Kesinleşen riskli yapının yıkımı için maliklere tek seferde 90 günden fazla olmamak üzere süre verilir." },
      { step: "5. Salt Çoğunluk Kararı (%50+1)", detail: "Yeniden yapım, kat karşılığı veya satış kararları paydaşların hisseleri oranında salt çoğunluğu ile alınır." }
    ]
  },
  {
    id: "flow_2942",
    ch: 8,
    title: "2942 Sayılı Kanun — Kamulaştırma Süreci",
    law: "2942 sayılı Kanun m.5, m.8, m.10, m.27",
    steps: [
      { step: "1. Ödenek & Kamu Yararı Kararı", detail: "Yeterli ödenek ayrılır; yetkili merci kamu yararı kararı alır ve onaylatır." },
      { step: "2. Satın Alma Usulü (Öncelikli)", detail: "Kıymet takdir komisyonu bedel belirler; uzlaşma komisyonu malike tebligat gönderir (15 gün başvuru)." },
      { step: "3. Bedel Tespiti ve Tescil Davası (m.10)", detail: "Anlaşma olmazsa İdare Asliye Hukuk Mahkemesinde dava açar." },
      { step: "4. Bedelin Ödenmesi", detail: "Kural olarak nakden ve peşin (istisna projelerde min 1/6 peşin + max 5 yıl; küçük çiftçiye her hâlde peşin)." },
      { step: "İstisna: Acele Kamulaştırma (m.27)", detail: "Yalnızca 7 gün içinde mahkemece kıymet takdiri yaptırılıp bedel bankaya yatırılarak el konulabilir." }
    ]
  },
  {
    id: "flow_3402",
    ch: 10,
    title: "3402 Sayılı Kanun — Kadastro ve İtiraz Süreci",
    law: "3402 sayılı Kanun m.4, m.11, m.12, m.25",
    steps: [
      { step: "1. Başlangıç Duyurusu (En Az 15 Gün)", detail: "Kadastro müdürü çalışma alanını en az 15 gün önceden duyurur." },
      { step: "2. Sınırlandırma ve Tutanak", detail: "Kadastro ekibi ve bilirkişiler hak sahipliğini tespit ederek tutanak düzenler." },
      { step: "3. Askı İlanı (30 Gün)", detail: "Askı cetvelleri 30 gün ilan edilir; bu sürede davalar Kadastro Mahkemesinde açılır." },
      { step: "4. Kesinleşme ve Tapuya Tescil", detail: "İtiraz edilmeyen tutanaklar kesinleşip tapu kütüğüne tescil edilir." },
      { step: "5. Hak Düşürücü Süre (10 Yıl)", detail: "Kesinleşmeden itibaren 10 yıl geçtikten sonra kadastro öncesi sebeplerle dava açılamaz (Asliye Hukuk)." }
    ]
  },
  {
    id: "flow_3194",
    ch: 3,
    title: "3194 Sayılı Kanun — İmar Planından Yapı Kullanma İznine",
    law: "3194 sayılı Kanun m.8, m.10, m.18, m.19, m.29",
    steps: [
      { step: "1. İmar Planı Onayı & Askı", detail: "Belediye Meclisi onaylar, 1 ay askıya çıkarılır." },
      { step: "2. 5 Yıllık İmar Programı (3 Ay)", detail: "Plan yürürlüğe girdikten en geç 3 ay içinde 5 yıllık program hazırlanır." },
      { step: "3. Parselasyon & DOP (m.18–19)", detail: "Belediye Encümeni onaylar (1 ay askı); DOPO en fazla %45 uygulanır." },
      { step: "4. Yapı Ruhsatı (2 Yıl Başla / 5 Yıl Bitir)", detail: "Ruhsat tarihinden itibaren 2 yıl içinde başlanmalı, 5 yıl içinde bitirilmelidir." },
      { step: "5. Yapı Kullanma İzni (İskân)", detail: "Yapı denetim (15 yıl taşıyıcı / 2 yıl diğer) sorumluluğu iskân tarihinde başlar." }
    ]
  }
];
