// SPL 1019 Sayısal Tuzaklar ve Aralıklı Tekrar Kartları (41 Tuzak, 68 Kart)
const TRAPS = [
  {
    "ch": 1,
    "topic": "III-62.3 Tebliği'ne göre KDU, GDU ve SDU için asgari tecrübe süreleri kaç yıldır?",
    "val": "Süre",
    "trap": "KDU: 1 yıl | GDU: 3 yıl | SDU: 5 yıl"
  },
  {
    "ch": 1,
    "topic": "Değerleme kuruluşu asgari ödenmiş sermayesi, SDU asgari payı ve toplam SDU pay/oy oranı nedir?",
    "val": "Oran/Tutar",
    "trap": "1.000.000 TL nakit | Her SDU en az %10 | En az 2 SDU toplam %51"
  },
  {
    "ch": 1,
    "topic": "Asgari değerleme kadrosu ve GDU Yardımcısı oranı nedir?",
    "val": "Kadro",
    "trap": "En az 2'si SDU olmak üzere 10 tam zamanlı GDU + kadronun en az %10'u GDU Yardımcısı"
  },
  {
    "ch": 1,
    "topic": "Dışarıdan hizmet alımı hasılat sınırı vs. tek müşteriden bağımsızlığı kaldıran hasılat sınırı?",
    "val": "Karıştırılan",
    "trap": "Dışarıdan hizmet: yıllık max %25 | Tek müşteri (son 5 yıl): %40'ı aşarsa bağımsızlık kalkar"
  },
  {
    "ch": 1,
    "topic": "III-62.3 rutin bildirim süresi, eksik belge tamamlama süresi ve rapor saklama süresi?",
    "val": "Süre",
    "trap": "Rutin bildirim: 6 iş günü | Eksik belge: 30 gün | Rapor saklama: en az 10 yıl (sitede 5 yıl finansal)"
  },
  {
    "ch": 2,
    "topic": "TMK Olağan vs. Olağanüstü kazandırıcı zamanaşımı süreleri ve iyi niyet farkı?",
    "val": "Karıştırılan",
    "trap": "Olağan (m.712): 10 yıl + iyi niyet ŞART | Olağanüstü (m.713): 20 yıl (iyi niyet aranmaz)"
  },
  {
    "ch": 2,
    "topic": "Zilyetlik davası (TMK m.984) vs. 3091 sayılı Kanun idari koruma süreleri?",
    "val": "Karıştırılan",
    "trap": "TMK m.984: 2 ay / 1 yıl | 3091 s.K.: 60 gün / 1 yıl (kamu malında süre yok)"
  },
  {
    "ch": 2,
    "topic": "Yasal önalım (şufa) hakkı süresi vs. sözleşmesel alım/geri alım/önalım şerh etkisi?",
    "val": "Süre",
    "trap": "Yasal önalım: bildirimden 3 ay, her halde 2 yıl | Şerh etkisi: en fazla 10 yıl"
  },
  {
    "ch": 2,
    "topic": "Bağımsız-sürekli irtifakın tapuya kaydı için min süre, üst hakkı ve tüzel kişi intifa max süresi?",
    "val": "Süre",
    "trap": "Tapuya ayrı sayfa: min 30 yıl | Üst hakkı & tüzel intifa: max 100 yıl (üst hakkı 3/4 dolunca uzatılır)"
  },
  {
    "ch": 2,
    "topic": "Kanuni ipotek tescil süresi ve süreli ipotekte terkin bekleme süresi?",
    "val": "Süre",
    "trap": "Kanuni ipotek: 3 ay (hak düşürücü) | Süreli ipotek terkin: süre bitiminden 30 gün"
  },
  {
    "ch": 3,
    "topic": "3194 İmar Kanunu güncel DOP üst sınırı ve parselasyon planı yapma süresi?",
    "val": "2026 Güncel",
    "trap": "DOP üst sınırı: %45 (eski %40 değil!) | Parselasyon süresi: plan kesinleşmesinden 5 yıl"
  },
  {
    "ch": 3,
    "topic": "Yapı ruhsatı başlama, bitirme, yenileme sayısı ve iskan inceleme süresi?",
    "val": "Süre",
    "trap": "Başlama: 2 yıl | Bitirme: 5 yıl | Yenileme: max 2 kez (5'er yıl) | Ruhsat & İskan inceleme: 30 gün"
  },
  {
    "ch": 3,
    "topic": "PAİY belirsiz TAKS sınırı, çekme+KAKS'lı TAKS sınırı ve emsal harici alan tavanı?",
    "val": "Oran/Tutar",
    "trap": "Belirsiz TAKS: %40 | Çekme+KAKS TAKS: %60 | Emsal harici: emsale esas alanın max %30'u"
  },
  {
    "ch": 3,
    "topic": "3194 Ek m.8 Değer Artış Payı güncel oranı, peşin indirimi ve GDK sayısı?",
    "val": "2026 Güncel",
    "trap": "Değer farkının %90'ı | Peşin %10 indirim (1 ay) | 4 taksit | En az 2 lisanslı GDK ortalaması"
  },
  {
    "ch": 3,
    "topic": "3194 m.32 ruhsatsız yapı tapuya bildirim, uygun hale getirme ve Bakanlık yıkım süreleri?",
    "val": "Süre",
    "trap": "Tapuya: 7 gün | Uygun hale getirme: 1 ay | Bakanlık: 2 ay karar yoksa / 6 ay yıkılmazsa (%100 fazla tahsil)"
  },
  {
    "ch": 3,
    "topic": "3194 m.42 ruhsatsız yapı ceza artırımı ve hazır beton üreticisi cezası?",
    "val": "Oran/Tutar",
    "trap": "Ruhsatsız artırım: %180 | Can-mal tehdidi: %100 | Hazır beton cezası: 500.000 TL"
  },
  {
    "ch": 4,
    "topic": "5543 İskân Kanunu başvuru süreleri (Göçmen / Göçebe / Kamulaştırılan)?",
    "val": "Süre",
    "trap": "Göçmen: 2 yıl | Göçebe: 180 gün | Kamulaştırılan: 90 gün (duyuru 30 gün)"
  },
  {
    "ch": 4,
    "topic": "İskân taşınmaz borçlandırması vadesi, peşin ödeme indirimi ve takyit kaldırma süresi?",
    "val": "Oran/Tutar",
    "trap": "Faizsiz, 60. ayda ilk taksit, 15 yılda 15 taksit | Peşin indirim: %65 | Takyit kaldırma: 5. yıl sonu"
  },
  {
    "ch": 5,
    "topic": "KMK Yönetim planı değişikliği, ortak yerlerde dış cephe boyası ve meskende lokanta çoğunluğu?",
    "val": "Çoğunluk",
    "trap": "Yönetim planı & dış cephe boyası: 4/5 | Meskende lokanta/dükkân/reklam: Oybirliği"
  },
  {
    "ch": 5,
    "topic": "KMK azami oy hakkı, vekâlet sınırı, yönetici zorunluluğu ve gecikme tazminatı?",
    "val": "Karıştırılan",
    "trap": "Max oy: 1/3 | Vekâlet: %5 (≤40 bölümde max 2 kişi) | Yönetici: 8+ bölüm | Gecikme: aylık %5"
  },
  {
    "ch": 5,
    "topic": "Kat irtifakında kat mülkiyeti yönetimine geçiş eşiği ve devre mülk en az süresi?",
    "val": "Oran/Tutar",
    "trap": "Fiilen tamamlanma + 2/3 fiili kullanım | Devre mülk: en az 7 gün (sadece mesken)"
  },
  {
    "ch": 6,
    "topic": "5393 Belediye kuruluş nüfusu, köye dönüşme nüfusu ve kentsel dönüşüm alanı büyüklüğü?",
    "val": "2026 Güncel",
    "trap": "Kuruluş: 5.000+ | Köye dönüşüm (2025): <2.000 | Kentsel dönüşüm: 5–500 hektar (harç 1/4)"
  },
  {
    "ch": 6,
    "topic": "5393 Belediye vs. 5216 Büyükşehir: Toplantı haftası, karar iade süresi, encümen üyesi?",
    "val": "Karıştırılan",
    "trap": "5393: 1. hafta / 5 gün iade / 5-7 encümen | 5216: 2. hafta / 7 gün iade / 11 encümen"
  },
  {
    "ch": 7,
    "topic": "5216 Büyükşehir kuruluş nüfusu, ilçe imar zımni onay ve uygulama planı yapma süresi?",
    "val": "Süre",
    "trap": "Nüfus: >750.000 (kanunla) | Zımni onay: 3 ay | İlçe uygulama planı süresi: 1 yıl"
  },
  {
    "ch": 8,
    "topic": "2942 Kamulaştırma taksitlendirme, 7. madde şerhi ve geri alma hakkı süreleri?",
    "val": "Süre",
    "trap": "Taksit: min 1/6 peşin + max 5 yıl | m.7 şerhi: 6 ay | Geri alma: 5 yıl bekle + 1 yıl içinde kullan"
  },
  {
    "ch": 8,
    "topic": "Kamulaştırmada trampa üst sınırı, kısmen kamulaştırma indirimi ve acele kamulaştırma süresi?",
    "val": "Oran/Tutar",
    "trap": "Trampa: max %120 | Kısmen değer artışı indirimi: max %50 | Acele kıymet takdiri: 7 gün"
  },
  {
    "ch": 9,
    "topic": "2644 Tapu Kanunu yabancı gerçek kişi alan sınırları, proje süresi ve satış vaadi şerhi?",
    "val": "Süre",
    "trap": "Kişi başı 30 ha (CB 60 ha) | İlçe özel mülkiyet %10 | Proje: 2 yıl | Satış vaadi şerhi: 5 yılda re'sen terkin"
  },
  {
    "ch": 10,
    "topic": "3402 Kadastro askı süresi, hak düşürücü süre ve zilyetlikle iktisap dönüm sınırları?",
    "val": "Karıştırılan",
    "trap": "Askı: 30 gün (Kadastro Mah.) | Hak düşürücü: 10 yıl (m.41 hariç) | 20 yıl: Sulu 40 / Kuru 100 dönüm"
  },
  {
    "ch": 11,
    "topic": "4708 Yapı Denetimi güncel hizmet bedeli oranları (7534 s.K.) ve sorumluluk süreleri?",
    "val": "2026 Güncel",
    "trap": "≤1.000 m²: %1,75 | 1.001–50.000 m²: %1,50 | >50.000 m²: %1,25 || Taşıyıcı 15 yıl / Diğer 2 yıl"
  },
  {
    "ch": 12,
    "topic": "6306 Kentsel Dönüşüm güncel karar çoğunluğu, yıkım süresi, itiraz süresi ve kira yardımı?",
    "val": "2026 Güncel",
    "trap": "Salt çoğunluk (%50+1) | Yıkım: max 90 gün | İtiraz: 15 gün (7 kişi heyet) | Kira: 18 / 48 ay (kiracı 2 kat)"
  },
  {
    "ch": 13,
    "topic": "TBK Depozito üst sınırı, kiracı fesih bildirimi, 10 yıl uzama bildirimi ve yeni malik tahliyesi?",
    "val": "Süre",
    "trap": "Depozito: 3 kira (iade 3 ay) | Kiracı: 15 gün | 10 yıl uzama: 3 ay | Yeni malik: 1 ay bildirim + 6 ay"
  },
  {
    "ch": 14,
    "topic": "Emlak vergisi oranları (Normal/Büyükşehir), taksit ayları ve 2026 Değerli Konut Vergisi sınırı?",
    "val": "2026 Güncel",
    "trap": "Konut ‰1-2, İşyeri ‰2-4, Arsa ‰3-6, Arazi ‰1-2 | Mart-Mayıs & Kasım | 2026 DKV: 17.711.000 TL (‰3-6-10, 20 Şubat)"
  },
  {
    "ch": 15,
    "topic": "2026 Değer Artış Kazancı istisnası, elde tutma süresi, ÜFE eşiği ve güncel KDV oranları?",
    "val": "2026 Güncel",
    "trap": "5 yıl | 2026 istisna: 150.000 TL | ÜFE eşiği: %10 | KDV: %1 (6306 ≤150 m²) / %10 (≤150 m² & arsa) / %20"
  },
  {
    "ch": 16,
    "topic": "GMSİ götürü gider oranı, emsal kira bedeli, işyeri stopajı ve 2026 tevkifatsız beyan sınırı?",
    "val": "2026 Güncel",
    "trap": "Götürü: %15 (2 yıl) | Emsal: %5 (bina/arazi) | Stopaj: %20 (Muhtasar 23/26) | 2026 beyan sınırı: 22.000 TL"
  },
  {
    "ch": 17,
    "topic": "TDUB üyelik süresi, güncel YK üye/nisap sayıları, disiplin itirazı ve 2025 aidat kuralı?",
    "val": "2026 Güncel",
    "trap": "Üyelik: 3 ay | YK: 7 asıl+7 yedek (nisap 5/4) | Disiplin itiraz: 10 iş günü | Giriş: 2/20, Aidat: 1 / ‰2-‰3 (min 10)"
  },
  {
    "ch": 16,
    "topic": "GVK m.74/4 Konut Kredi Faizi (7566 s.K.)",
    "val": "Konutta YOK / İşyerinde VAR",
    "trap": "19.12.2025 tarihli 7566 s.K. ile konut kira gelirinden borç faizi indirimi kaldırıldı; sadece işyeri kiralarında ve konutta %5 iktisap bedeli indirimi (5 yıl) devam eder."
  },
  {
    "ch": 16,
    "topic": "2026 Konut (Mesken) Kira İstisnası",
    "val": "58.000 TL (2026)",
    "trap": "2025 yılındaki 47.000 TL ile karıştırma! 332 Seri No.lu GVK Tebliği ile 2026 tutarı 58.000 TL, GVK m.86/1-d beyan sınırı 22.000 TL oldu."
  },
  {
    "ch": 15,
    "topic": "2026 Değer Artış Kazancı İstisnası",
    "val": "150.000 TL (2026)",
    "trap": "2025 yılındaki 120.000 TL ile karıştırma! 332 Seri No.lu Tebliğ ile 2026 tutarı 150.000 TL. 5 yıl dolunca vergi yok."
  },
  {
    "ch": 17,
    "topic": "TDUB YK ve DK Görev Süresi (29.08.2025)",
    "val": "3 Yıl (Max 3 dönem)",
    "trap": "Eski soru bankalarında 2 yıl yazar! 29.08.2025 tarihli 10288 sayılı CBK ile hem Yönetim Kurulu hem Denetleme Kurulu görev süresi 3 yıla çıkarıldı."
  },
  {
    "ch": 12,
    "topic": "6306 Riskli Yapı Karar Çoğunluğu",
    "val": "Salt Çoğunluk (%50+1)",
    "trap": "Eski 2/3 çoğunluk şartı 7471 sayılı Kanun ile kaldırıldı! Artık paydaşların hisseleri oranında salt çoğunluğu (%50 den fazlası) yeterlidir."
  },
  {
    "ch": 16,
    "topic": "GVK/KVK Beyan Süresi (Kanun vs VUK 115)",
    "val": "Kanun: 25 Mart / Sirküler: 31 Mart",
    "trap": "GVK m.92 kanun metninde 25 Mart, KVK m.14 metninde 25 Nisan yazar; VUK 115 Sirküleri ile fiilen 31 Mart ve 30 Nisan uzatılmıştır. Soru kökünde kanun metnine dikkat et!"
  }
];

const FLASHCARDS = [
  {
    "id": "f1_1",
    "ch": 1,
    "front": "Banka veya kamu kuruluşlarının sermayesinin en az %51'ine sahip olduğu GDK'larda SDU pay sahipliği şartı nasıl uygulanır?",
    "back": "SDU'ların %51 pay/oy sahibi olma şartı aranmaz; ancak pay sahipliği dışındaki tüm SDU niteliklerini taşıyan en az 2 GDU, yönetim kurulu kararıyla SDU unvanı ve yükümlülükleriyle atanır (III-62.3 m.4/2)."
  },
  {
    "id": "f1_2",
    "ch": 1,
    "front": "Tam zamanlı bir GDU'nun başka bir faaliyette bulunma yasağının iki istisnası nedir?",
    "back": "Değerleme faaliyetlerini engellememek kaydıyla mahkemelerde bilirkişilik yapması ve eğitmen olarak hizmet vermesi tam zamanlılığa aykırı değildir (III-62.3 m.14/2)."
  },
  {
    "id": "f1_3",
    "ch": 1,
    "front": "Değerleme raporunun Sonuç bölümünde nihai değer takdirinin 3 temel kuralı nedir?",
    "back": "(1) Peşin satış fiyatı esasıyla TL üzerinden, (2) KDV hariç takdir edilir (KDV ayrıca eklenir), (3) Projelerde tamamlanmış kısmın arsa dahil TL değeri takdir edilir (Ek: Asgari Hususlar m.7/b)."
  },
  {
    "id": "f1_4",
    "ch": 1,
    "front": "İşin kabulünden sonra bağımsızlığı ortadan kaldıran bir durum öğrenilirse ne yapılır?",
    "back": "İş derhal sona erdirilir, gerekçeleriyle en geç 6 iş günü içinde Kurula bildirilir ve çalışma notları yerine geçecek kuruluşa devredilir (III-62.3 m.20/3)."
  },
  {
    "id": "f2_1",
    "ch": 2,
    "front": "Anapara (kapital) ipoteği ile Üst Sınır (maksimal) ipoteği arasındaki temel fark nedir?",
    "back": "Anapara ipoteğinde faiz ve takip giderleri tapudaki anaparaya İLAVETEN istenebilir; üst sınır ipoteğinde tüm yan alacaklar tapudaki üst sınır tutarı İÇİNDEN karşılanır (TMK m.851, 875)."
  },
  {
    "id": "f2_2",
    "ch": 2,
    "front": "Sabit Derece İlkesi nedir ve iki istisnası nelerdir?",
    "back": "1. derecedeki ipotek bitince 2. derece kendiliğinden 1. dereceye yükselmez (m.871). İstisnaları: (1) Tapuya şerh edilmiş boşalan dereceye ilerleme hakkı, (2) Paraya çevirme anında üst derecenin boş olması."
  },
  {
    "id": "f2_3",
    "ch": 2,
    "front": "İntifa hakkı ile Oturma (Sükna) hakkı arasındaki 3 temel fark nedir?",
    "back": "(1) İntifa gerçek+tüzel kişi ve taşınır/taşınmazda; oturma sadece taşınmazda ve gerçek kişi lehine. (2) İntifanın kullanılması devredilebilir; oturmanın kullanılması dahi devredilemez. (3) İntifa tam yararlanma, oturma sadece konut olarak oturma verir."
  },
  {
    "id": "f2_4",
    "ch": 2,
    "front": "İpotekli borç senedi ile İrat senedi arasındaki temel farklar nelerdir?",
    "back": "İpotekli borç senedi her taşınmazda kurulur ve kişisel sorumluluk vardır. İrat senedi sadece tarım arazisi, konut ve yapı arsasında kurulur, borçlu mutlaka maliktir ve kişisel sorumluluk YOKTUR."
  },
  {
    "id": "f3_1",
    "ch": 3,
    "front": "İmar mevzuatında aynı konudaki hükümlerin uygulama öncelik sırası nasıldır?",
    "back": "(1) İmar Kanunu / Özel Kanunlar → (2) İmar Planı → (3) Plan Notları → (4) Yönetmelikler (örn. PAİY)."
  },
  {
    "id": "f3_2",
    "ch": 3,
    "front": "Bir parselden ikinci kez DOP kesintisi yapılabilir mi?",
    "back": "Kural olarak yapılamaz. İstisna: İmar planı kararıyla yapılaşma koşulu ve nüfusta artış olursa, yeni değer öncekinden az olmamak kaydıyla %45'e kadar tamamlama kesintisi yapılabilir (3194 m.18/7)."
  },
  {
    "id": "f3_3",
    "ch": 3,
    "front": "3194 Ek m.8 Değer Artış Payı'nın büyükşehirlerde dağılım oranları nedir?",
    "back": "Değer farkının %90'ı alınır (peşin %10 indirim). Büyükşehirde: %25 Büyükşehir, %25 İlçe Belediyesi, %25 Dönüşüm Projeleri Özel Hesabı, %25 Genel Bütçe."
  },
  {
    "id": "f3_4",
    "ch": 3,
    "front": "PAİY'de %30 emsal harici kotasını tüketmeden doğrudan emsal harici sayılan başlıca alanlar nelerdir?",
    "back": "Zorunlu yangın merdiveni, 6 m² yangın güvenlik holü, bahçedeki açık otoparklar, bodrumda zorunlu otoparkın 2 katı, sığınak, asansör, konutta 150 m² ortak mescit/müştemilat, 100 m² çocuk oyun alanı (PAİY m.5/8)."
  },
  {
    "id": "f4_1",
    "ch": 4,
    "front": "5543 sayılı İskân Kanunu'nda verilen taşınmazlarda takyit ne zaman kalkar ve ipotek sırası nedir?",
    "back": "Temlikten itibaren 5. yılın sonunda borcun tamamı ödenirse tapudaki belirtme kalkar (m.21). Verilen taşınmazlarda Hazine lehine 1. derecede ve 1. sırada ipotek tesis edilir (m.27/6)."
  },
  {
    "id": "f4_2",
    "ch": 4,
    "front": "İskân Kanunu taşınmaz borçlandırması faizli midir? Vadesi ve peşin indirimi nedir?",
    "back": "Taşınmaz borçlandırması FAİZSİZDİR; 60. ayda ilk taksit olmak üzere 15 yılda 15 eşit taksitte ödenir. Sözleşme aşamasında peşin ödemede %65 indirim yapılır (m.27)."
  },
  {
    "id": "f4_3",
    "ch": 4,
    "front": "İskân Yönetmeliği'ne göre rayiç bedel tespitinde SPK lisanslı GDK'lara hangi şartla başvurulur?",
    "back": "Hak sahibi sayısının 2/3'ünden fazlasının itirazı halinde Bakanlık görüşüyle 2 adet SPK yetkilendirmeli GDK raporunun ortalaması esas alınabilir (Yön. m.15/3)."
  },
  {
    "id": "f4_4",
    "ch": 4,
    "front": "Merkezî İskân Komisyonu ile Mahallî İskân Komisyonu karar usulleri nasıl farklılaşır?",
    "back": "Merkezî İskân Komisyonu OY ÇOKLUĞU ile, hak sahipliği ve tahsisi karara bağlayan Mahallî İskân Komisyonu ise OY BİRLİĞİ ile karar alır (5543 m.18)."
  },
  {
    "id": "f5_1",
    "ch": 5,
    "front": "KMK m.20'ye göre hangi ortak giderler EŞİT, hangileri ARSA PAYI oranında paylaşılır?",
    "back": "EŞİT: Kapıcı, kaloriferci, bahçıvan, bekçi giderleri. ARSA PAYI: Sigorta, ortak yer bakım-onarım-güçlendirme, yönetici aylığı ve ortak tesis işletme giderleri."
  },
  {
    "id": "f5_2",
    "ch": 5,
    "front": "KMK'da yönetim planı değişikliği ile çatının reklam için kiralanması çoğunlukları nedir?",
    "back": "Yönetim planı değişikliği ve dış cephe boyası: 4/5 (m.19, 28). Dış duvar/çatının reklam için kiralanması ve kat ilavesi: OYBİRLİĞİ (m.44, 45)."
  },
  {
    "id": "f5_3",
    "ch": 5,
    "front": "Kat malikleri kurulunda bir malikin azami oyu ve bir vekilin azami vekâlet sınırı nedir?",
    "back": "Bir malik toplam oyların en fazla 1/3'ünü kullanabilir. Bir vekil oy sayısının en fazla %5'ini kullanabilir (40 ve daha az bağımsız bölümde en fazla 2 kişiye vekâlet edebilir, m.31)."
  },
  {
    "id": "f5_4",
    "ch": 5,
    "front": "Yapı kullanma izni alınınca kat irtifakından kat mülkiyetine geçiş nasıl yapılır?",
    "back": "İskân belgesinin elektronik ortamda gönderilmesiyle cins değişikliği ve kat mülkiyetine geçiş RE'SEN yapılır ve döner sermaye hizmet bedelinden muaftır (KMK m.10/5)."
  },
  {
    "id": "f6_1",
    "ch": 6,
    "front": "5393 sayılı Belediye Kanunu'nda belediye kuruluşu, mahalle kuruluşu ve köye dönüşme nüfusları nedir?",
    "back": "Belediye kuruluşu: 5.000+ (m.4). Mahalle: en az 500 (m.9). Köye dönüşüm (2025/7551): 2.000'in altı (m.11)."
  },
  {
    "id": "f6_2",
    "ch": 6,
    "front": "5393 m.73 kentsel dönüşüm ve gelişim alanının büyüklük sınırları ve kamu mülkiyeti şartı nedir?",
    "back": "En az 5 hektar, en çok 500 hektar. Kamunun mülkiyet veya kullanımındaki yerlerde Cumhurbaşkanı kararı şarttır. Münferit yapılarda harçların 1/4'ü alınır."
  },
  {
    "id": "f6_3",
    "ch": 6,
    "front": "Belediye iç borçlanmasında Bakanlık onayı ne zaman gerekir ve borç stok sınırı nedir?",
    "back": "Yılı içinde %10'u aşan iç borçlanmada meclis salt çoğunluğu + Çevre ve Şehircilik Bakanlığı onayı gerekir. Borç stok sınırı yeniden değerlemeli bütçe gelirlerinin 1 katı (büyükşehir 1,5 katı)dır (m.68)."
  },
  {
    "id": "f6_4",
    "ch": 6,
    "front": "5393 m.69 kapsamında belediyenin ürettiği arsa, konut ve işyerlerinin hangileri 2886 Devlet İhale Kanunu'na tabi değildir?",
    "back": "Arsalar HARİÇ üretilen konut ve işyerlerinin satışı 2886 sayılı Devlet İhale Kanunu'na tabi değildir (yani arsalar 2886'ya tabidir)."
  },
  {
    "id": "f7_1",
    "ch": 7,
    "front": "5216 sayılı Büyükşehir Kanunu'ndaki imar '1 yıl' ve '3 ay' süreleri neleri ifade eder?",
    "back": "1 yıl: Nazım plandan sonra uygulama/parselasyon planı yapmayan ilçenin planını büyükşehir yapar (m.7/b). 3 ay: İlçe imar kararları görüşülmezse zımnen onaylanır (m.14) ve ruhsatsız yapı giderilmezse büyükşehir devreye girer (m.11)."
  },
  {
    "id": "f7_2",
    "ch": 7,
    "front": "Büyükşehir vs. İlçe Belediyesi arasında gayrisıhhi müesseseler ve katı atık görev paylaşımı nasıldır?",
    "back": "Büyükşehir: 1. sınıf GSM, katı atık bertaraf/depolama, tıbbi/sanayi atıklar. İlçe: Sıhhi işyerleri, 2.-3. sınıf GSM, katı atıkların kaynakta toplanıp aktarma istasyonuna taşınması (m.7)."
  },
  {
    "id": "f7_3",
    "ch": 7,
    "front": "Büyükşehir belediyesinde başkan yardımcısı var mıdır? İlçe belediye başkanı büyükşehir başkan vekili olabilir mi?",
    "back": "Hayır. Başkan yardımcısı bulunmaz (genel sekreter vardır, m.21). İlçe belediye başkanları meclisin doğal üyesidir ancak büyükşehir başkan vekili OLAMAZLAR (m.17)."
  },
  {
    "id": "f7_4",
    "ch": 7,
    "front": "5393 (Belediye) ile 5216 (Büyükşehir) arasındaki 4 temel sayısal meclis/encümen farkı nedir?",
    "back": "Toplantı: 1. hafta vs 2. hafta | Başkan iade süresi: 5 gün vs 7 gün | İhtisas komisyonu: 3–5 vs 5–9 kişi | Encümen: 5 veya 7 vs 11 kişi."
  },
  {
    "id": "f8_1",
    "ch": 8,
    "front": "2942 sayılı Kamulaştırma Kanunu'na göre hangi durumlarda ayrıca kamu yararı kararı alınmaz/onaylanmaz?",
    "back": "Onaylı imar planına veya ilgili bakanlıklarca onaylı özel plan ve projeye göre yapılacak hizmetlerde ayrıca kamu yararı kararı alınmaz ve onaylanmaz (m.6)."
  },
  {
    "id": "f8_2",
    "ch": 8,
    "front": "Kamulaştırma bedelinin mahkemece tespitinde hangi tarih esas alınır ve bilirkişi kurulunda kim zorunludur?",
    "back": "İdare tarafından belgelerin mahkemeye verildiği gün (DAVA TARİHİ) esas alınır (m.15). En az 3 kişilik kurulda en az 1 SPK lisanslı GDU veya taşınmaz geliştirme YL/DR uzmanı zorunludur."
  },
  {
    "id": "f8_3",
    "ch": 8,
    "front": "Trampa yoluyla kamulaştırmada idarenin vereceği taşınmazın değeri en fazla ne kadar olabilir?",
    "back": "Kamulaştırma bedelinin %120'sini aşamaz (kamu hizmetine tahsisli olmayan mal olmalı); aradaki fark nakit olarak karşılanır (m.26)."
  },
  {
    "id": "f8_4",
    "ch": 8,
    "front": "Kamulaştırmada eski malikin geri alma hakkı ne zaman doğar, ne zaman düşer ve nerede uygulanmaz?",
    "back": "Kesinleşmeden itibaren 5 yıl amaca uygun işlem yapılmazsa doğar, 1 yıl içinde kullanılmazsa düşer (kanuni faizle ödenir). m.3/2 taksitli projelerde ve 1164 s.K. kamulaştırmalarında UYGULANMAZ (m.23)."
  },
  {
    "id": "f9_1",
    "ch": 9,
    "front": "2644 m.35'e göre yabancı gerçek kişilerin taşınmaz edinimindeki yüzölçümü ve proje sınırları nedir?",
    "back": "Ülke genelinde kişi başı max 30 hektar (CB 60 ha artırabilir), ilçe özel mülkiyet alanının max %10'u. Yapısız taşınmazda 2 yıl içinde proje Bakanlık onayına sunulmalıdır."
  },
  {
    "id": "f9_2",
    "ch": 9,
    "front": "Yabancı ülkede kurulu tüzel kişiler ile Türkiye'de kurulu %50+ yabancı sermayeli şirketlerin (m.36) farkı nedir?",
    "back": "Yabancı ülkede kurulu ticaret şirketleri sadece özel kanunlarla edinebilir (diğer yabancı tüzel kişiler edinemez). Türkiye'de kurulu %50+ yabancı sermayeli şirketler ana sözleşmedeki faaliyet konuları için edinebilir."
  },
  {
    "id": "f9_3",
    "ch": 9,
    "front": "Noterde düzenlenen satış vaadi sözleşmesi tapuya nasıl şerh edilir ve ne zaman silinir?",
    "back": "Taraflardan birinin tek taraflı istemiyle şerh edilir; şerhten itibaren 5 yıl içinde satış yapılmazsa tapu müdürünce re'sen terkin olunur (2644 m.26)."
  },
  {
    "id": "f9_4",
    "ch": 9,
    "front": "Tapuda hangi şerhler tasarrufu KISITLAR, hangileri YASAKLAR?",
    "back": "KISITLAYAN (satılabilir): İcra haczi, ihtiyati haciz. YASAKLAYAN (devredilemez): İhtiyati tedbir, iflas, konkordato, aile yurdu, 31/b şerhi (TST m.48-49)."
  },
  {
    "id": "f10_1",
    "ch": 10,
    "front": "Kadastro Komisyonu kimlerden oluşur, nasıl toplanır ve tanık dinleyebilir mi?",
    "back": "Kadastro müdürü/yardımcısı + 1 kadastro üyesi + kontrol mühendisi veya tasarruf kontrol memuru (3 kişi tam üye, oy çokluğu). Belgeye karşı tanık DİNLENMEZ (3402 m.3, 10)."
  },
  {
    "id": "f10_2",
    "ch": 10,
    "front": "3402 m.14'e göre tapusuz taşınmazın belgesiz zilyetlikle iktisap şartları nedir?",
    "back": "Çekişmesiz ve aralıksız en az 20 yıl malik sıfatıyla zilyetlik + aynı çalışma alanında sulu toprakta 40 dönüm, kuru toprakta 100 dönüm (dahil)."
  },
  {
    "id": "f10_3",
    "ch": 10,
    "front": "3402 m.12'deki 10 yıllık hak düşürücü süre ne zaman başlar ve hangi hallerde uygulanmaz?",
    "back": "Kadastro tutanağının kesinleştiği tarihten başlar. m.41 teknik hataların düzeltilmesinde (Sulh Hukuk, 30 gün) ve Ek m.1 vakıf şerhli taşınmazlarda uygulanmaz."
  },
  {
    "id": "f10_4",
    "ch": 10,
    "front": "2/B kadastrosu (Ek m.4) ikinci kadastro sayılır mı, kimin adına tescil edilir ve hangi ilan yapılır?",
    "back": "İkinci kadastro sayılmaz. Hazine adına tescil edilir, fiili kullanıcı ve muhdesat beyanlar hanesinde gösterilir. Sadece 30 günlük askı ilanı yapılır."
  },
  {
    "id": "f11_1",
    "ch": 11,
    "front": "4708 sayılı Kanun'da 7534 s.K. ile güncellenen yapı denetimi hizmet bedeli oranları nedir?",
    "back": "≤1.000 m²: %1,75 (≤500 m²'de max %3,50) | 1.001–50.000 m²: %1,50 | >50.000 m²: %1,25. 1 yılı aşan sürede yıllık %5 artar."
  },
  {
    "id": "f11_2",
    "ch": 11,
    "front": "Yapı denetim kuruluşunun sorumluluk süreleri ne kadardır ve ne zaman başlar?",
    "back": "Yapı kullanma izni (iskân) alındığı tarihten itibaren taşıyıcı sistemde 15 yıl, taşıyıcı olmayan diğer kısımlarda 2 yıl (4708 m.3)."
  },
  {
    "id": "f11_3",
    "ch": 11,
    "front": "Hangi yapılar 4708 Yapı Denetimi Kanunu kapsamı dışındadır?",
    "back": "İmar m.26 kamu ve m.27 ruhsatsız yapıları; bodrum hariç max 2 kat ve toplam 200 m² müstakil yapılar; entegre olmayan tarım-hayvancılık; GES/RES; köy/nüfusu 5.000 altı belediyede max 2 kat ve 500 m² konutlar."
  },
  {
    "id": "f11_4",
    "ch": 11,
    "front": "Yapı denetim teminatının hukuki niteliği nedir ve ne zaman irat kaydedilir?",
    "back": "385.079,10 TL (her 1 Şubat Yİ-ÜFE/TÜFE ortalamasıyla güncellenir); haczedilemez ve tedbir konulamaz. Gerçeğe aykırı beyan veya m.8 yaptırımlarıyla belge iptalinde irat kaydedilir."
  },
  {
    "id": "f12_1",
    "ch": 12,
    "front": "7471 sayılı Kanun sonrası 6306'da riskli yapı karar çoğunluğu ve yıkım süresi nedir?",
    "back": "Kararlar hisseleri oranında paydaşların SALT ÇOĞUNLUĞU (%50+1) ile alınır (eski 2/3 kalktı). Yıkım için maliklere 90 günden fazla olmamak üzere süre verilir (eski 60+30 kalktı)."
  },
  {
    "id": "f12_2",
    "ch": 12,
    "front": "Riskli yapı tespitinde tebligat nasıl yapılır, itiraz süresi nedir ve kim inceler?",
    "back": "Tutanak yapıya asılır + e-Devlet + muhtarlıkta 15 gün ilanla tebliğ edilir. İtiraz 15 gün içinde yapılır; 4 üniversite öğretim üyesi + 3 Bakanlık/Başkanlık temsilcisinden oluşan 7 kişilik teknik heyet inceler (m.3)."
  },
  {
    "id": "f12_3",
    "ch": 12,
    "front": "6306 sayılı Kanun'da kira yardımı süreleri ve tutarları nasıldır?",
    "back": "Maliklere riskli yapıda 18 ay, riskli/rezerv alanda max 48 ay; kiracılara 2 kat, sınırlı ayni hak sahibi ve kapıcıya 5 kat defaten. Başvuru 1 yıl; kira + faiz desteği birlikte alınamaz (Yön. m.16)."
  },
  {
    "id": "f12_4",
    "ch": 12,
    "front": "Özel mülkiyetteki taşınmazın Rezerv Yapı Alanı ilan ettirilme şartı nedir?",
    "back": "Yapılaşmaya esas arsa metrekaresinin %30'unun mülkiyetinin devrine muvafakat edilmesi veya aynı miktarın değerinin Dönüşüm Projeleri Özel Hesabına ödenmesi şarttır (m.3/7)."
  },
  {
    "id": "f13_1",
    "ch": 13,
    "front": "TBK m.342'ye göre konut ve çatılı işyeri kiralarında güvence (depozito) sınırı ve iade süresi nedir?",
    "back": "En fazla 3 aylık kira bedeli (vadeli tasarruf hesabı/banka deposu). Sözleşme bitiminden 3 ay içinde kiraya veren dava/icra bildirimi yapmazsa banka kiracıya iade eder."
  },
  {
    "id": "f13_2",
    "ch": 13,
    "front": "Belirli süreli konut kira sözleşmesinde kiraya veren ne zaman sebep göstermeksizin feshedebilir?",
    "back": "Süre bitimine dayanarak feshedemez. Ancak 10 yıllık uzama süresi sonunda, izleyen her uzama yılının bitiminden en az 3 ay önce yazılı bildirimle sebepsiz sona erdirebilir (TBK m.347-348)."
  },
  {
    "id": "f13_3",
    "ch": 13,
    "front": "Kiralananı satın alan yeni malikin gereksinim nedeniyle iki seçimlik tahliye yolu nedir?",
    "back": "(1) Edinmeden itibaren 1 ay içinde yazılı bildirim + 6 ay sonra dava, VEYA (2) Sözleşme süresinin bitiminden itibaren 1 ay içinde dava (TBK m.351)."
  },
  {
    "id": "f13_4",
    "ch": 13,
    "front": "Kira tespit davası hangi halde yeni kira döneminin başlangıcından itibaren etkili olur?",
    "back": "Yeni dönemden en geç 30 gün önce dava açılmışsa, ya da bu sürede yazılı artırım bildirimi yapılıp yeni dönem sonuna kadar dava açılmışsa, ya da sözleşmede artış hükmü varsa (TBK m.345)."
  },
  {
    "id": "f14_1",
    "ch": 14,
    "front": "Büyükşehir sınırlarında konut, işyeri, arsa ve arazi emlak vergisi oranları nelerdir?",
    "back": "Normal oranların 2 katı: Konut ‰2, İşyeri/Diğer Bina ‰4, Arsa ‰6, Arazi ‰2 (EVK m.8, 18)."
  },
  {
    "id": "f14_2",
    "ch": 14,
    "front": "2026 yılı Değerli Konut Vergisi alt sınırı, oranları ve beyan/ödeme tarihleri nedir?",
    "back": "Alt sınır 17.711.000 TL (aşan kısım matrah). Oranlar: ‰3 (26.567.000'e kadar), ‰6 (35.425.000'e kadar), ‰10 (fazlası). Beyan: 20 Şubat (GİB); Ödeme: Şubat ve Ağustos."
  },
  {
    "id": "f14_3",
    "ch": 14,
    "front": "Emlak vergisinde sıfır oran (indirimli bina vergisi) şartları nelerdir?",
    "back": "Hiçbir geliri olmayanlar, sadece SGK aylığı alanlar, gaziler, engelliler, şehit dul ve yetimlerinin Türkiye'de brüt 200 m²'yi geçmeyen tek meskeni (yazlık hariç, EVK m.8)."
  },
  {
    "id": "f14_4",
    "ch": 14,
    "front": "Tasarrufu kanunla kısıtlanan taşınmazın emlak vergisi nasıl tahsil edilir?",
    "back": "Kısıtlama süresince 1/10 oranında tahsil edilir. Satış, kamulaştırma veya hibede zamanaşımına uğramamış 9/10'luk kısım muaccel hale gelir (EVK m.30)."
  },
  {
    "id": "f15_1",
    "ch": 15,
    "front": "Değer artış kazancı 5 yıl kuralı, 2026 istisnası ve ÜFE endeksleme şartı nedir?",
    "back": "İvazsız hariç 5 yıl içinde satışta doğar. 2026 istisnası 150.000 TL (Seri No: 332). Satış ayı hariç ÜFE artışı %10 veya üzerindeyse maliyet bedeli endekslenir (GVK Mük. m.80-81)."
  },
  {
    "id": "f15_2",
    "ch": 15,
    "front": "01.04.2022 sonrası ruhsatlı 180 m² (6306 dışı) bir konutun tesliminde güncel KDV nasıl uygulanır?",
    "back": "Kademeli uygulanır: Net alanın 150 m²'ye kadar kısmı %10, 150 m²'yi aşan 30 m²'lik kısmı %20 KDV'ye tabidir."
  },
  {
    "id": "f15_3",
    "ch": 15,
    "front": "Güncel KVK m.5/1-e'de genel kurumların 2 yıl tuttuğu taşınmazların satış istisnası var mıdır?",
    "back": "HAYIR! Taşınmazlar m.5/1-e kapsamından çıkarılmıştır (sadece iştirak hisseleri vb. %75 istisnadır). Taşınmazlarda yalnızca m.5/1-f banka/finansal kiralama devri (%50), sat-kirala-geri al ve kira sertifikası istisnası vardır."
  },
  {
    "id": "f15_4",
    "ch": 15,
    "front": "Mirasla edinilen arsa kat karşılığı verilip alınan daire 1 yıl içinde satılırsa değer artış kazancı doğar mı?",
    "back": "HAYIR! İvazsız iktisap edilme niteliği değişmediğinden değer artış kazancına tabi olmaz (76 s. GVK Sirküleri)."
  },
  {
    "id": "f16_1",
    "ch": 16,
    "front": "GVK m.73 emsal kira bedeli oranı nedir ve hangi 4 durumda uygulanmaz?",
    "back": "Bina/arazide vergi değerinin %5'i (diğer mal/haklarda %10). İstisnalar: Boş yerin muhafazası; usul-füru-kardeş ikameti (tek konut); akrabalarla aynı evde oturma; kamu kurum kiralamaları."
  },
  {
    "id": "f16_2",
    "ch": 16,
    "front": "GMSİ götürü gider oranı, kimlerin seçemeyeceği ve dönüş süresi nedir?",
    "back": "İstisna sonrası hasılatın %15'i indirilir. Hakları kiraya verenler seçemez. Seçenler 2 yıl geçmedikçe gerçek gidere dönemez (GVK m.74)."
  },
  {
    "id": "f16_3",
    "ch": 16,
    "front": "GMSİ'de geçmiş ve gelecek yıllara ait kira tahsilatları hangi yılın geliri sayılır?",
    "back": "Geçmiş yıllara ait sonradan tahsil edilen kiralar TAHSİL EDİLDİĞİ YILIN; gelecek yıllara ait peşin kiralar ise İLGİLİ BULUNDUKLARI YILLARIN geliri sayılır (GVK m.72)."
  },
  {
    "id": "f16_4",
    "ch": 16,
    "front": "Özel mülkiyetteki gayrimenkulün kiralanması ile işletme hakkı kiralanmasının KDV farkı nedir?",
    "back": "İktisadi işletmeye dahil olmayan gayrimenkulün kiralanması KDV'den İSTİSNADIR (m.17/4-d). İşletme hakkının (kantin, otopark vb.) veya iktisadi işletmeye dahil taşınmazın kiralanması %20 KDV'ye tabidir."
  },
  {
    "id": "f17_1",
    "ch": 17,
    "front": "TDUB'a üyelik kimler için zorunludur, süresi nedir ve uyulmazsa ne olur?",
    "back": "GD lisansı alan uzmanlar ve yetkilendirilen kuruluşlar 3 ay içinde başvurmalıdır (kamu çalışanları ve KDU'lar ihtiyari). Başvurmayan uzmanın lisansı SPK tarafından iptal edilir (Statü m.8)."
  },
  {
    "id": "f17_2",
    "ch": 17,
    "front": "TDUB Yönetim Kurulu güncel üye sayısı, dağılımı, görev süresi ve nisapları nedir?",
    "back": "7 asıl + 7 yedek (2 gerçek + 2 tüzel + 2 bağımsız + 1 TSPB). Görev 3 yıl, max 3 dönem. Toplantı nisabı 5, karar nisabı 4 olumlu oy (Statü m.16, 18)."
  },
  {
    "id": "f17_3",
    "ch": 17,
    "front": "TDUB Statüsü m.28 disiplin cezaları ve itiraz süresi nedir?",
    "back": "Uyarı, kınama, idari para cezası (5.000–50.000 TL), üyeliğin askıya alınması (max 6 ay), üyeliğin iptali. Tebliğden itibaren 10 iş günü içinde SPK'ya itiraz edilir."
  },
  {
    "id": "f17_4",
    "ch": 17,
    "front": "29.08.2025 değişikliğine göre TDUB giriş ücreti ve yıllık aidat sınırları nedir?",
    "back": "Giriş: gerçek kişi min 2, tüzel kişi min 20 rapor ücreti (ilk yıl aidat yok). Yıllık aidat: gerçek kişi min 1 rapor; tüzel kişi hasılatın ‰2–‰3'ü (min 10 rapor). Ödeme: Ocak sonu; ayrılmada iade yok (m.30)."
  }
];
