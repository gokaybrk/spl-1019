// SPL 1015 — İnteraktif Yevmiye Kaydı (Muhasebe Kaydı) Pratik Senaryoları (15 Senaryo)
// Borç = Alacak eşitliği ve Tekdüzen Hesap Planı kodları otomatik doğrulanır.

const TDHP_ACCOUNTS = [
  { code: "100", name: "Kasa" },
  { code: "102", name: "Bankalar" },
  { code: "120", name: "Alıcılar" },
  { code: "150", name: "İlk Madde ve Malzeme" },
  { code: "151", name: "Yarı Mamuller - Üretim" },
  { code: "152", name: "Mamuller" },
  { code: "170", name: "Yıllara Yaygın İnşaat ve Onarım Maliyetleri" },
  { code: "191", name: "İndirilecek KDV" },
  { code: "193", name: "Peşin Ödenen Vergiler ve Fonlar" },
  { code: "250", name: "Arazi ve Arsalar" },
  { code: "252", name: "Binalar" },
  { code: "253", name: "Tesis, Makine ve Cihazlar" },
  { code: "257", name: "Birikmiş Amortismanlar (-)" },
  { code: "258", name: "Yapılmakta Olan Yatırımlar" },
  { code: "320", name: "Satıcılar" },
  { code: "340", name: "Alınan Sipariş Avansları" },
  { code: "350", name: "Yıllara Yaygın İnşaat ve Onarım Hakediş Bedelleri" },
  { code: "360", name: "Ödenecek Vergi ve Fonlar" },
  { code: "391", name: "Hesaplanan KDV" },
  { code: "600", name: "Yurt İçi Satışlar" },
  { code: "620", name: "Satılan Mamuller Maliyeti (-)" },
  { code: "622", name: "Satılan Hizmet Maliyeti (-)" },
  { code: "710", name: "Direkt İlk Madde ve Malzeme Giderleri" },
  { code: "720", name: "Direkt İşçilik Giderleri" },
  { code: "730", name: "Genel Üretim Giderleri" },
  { code: "740", name: "Hizmet Üretim Maliyeti" },
  { code: "741", name: "Hizmet Üretim Maliyeti Yansıtma Hesabı" },
  { code: "770", name: "Genel Yönetim Giderleri" }
];

const JOURNAL_ENTRIES_1015 = [
  {
    id: "je_1", ch: 4, title: "Özel İnşaatta Peşin Demir Alımı (+%20 KDV)",
    scenario: "Özel inşaat (yap-sat) yapan işletme, şantiyede kullanılmak üzere 500.000 TL + %20 KDV (100.000 TL) tutarında inşaat demiri satın almış ve toplam 600.000 TL'yi banka hesabından ödemiştir.",
    debits: [{ code: "150", amount: 500000 }, { code: "191", amount: 100000 }],
    credits: [{ code: "102", amount: 600000 }],
    exp: "Stoka alınan inşaat malzemesi 150 İlk Madde ve Malzeme hesabına borç, %20 KDV 191 İndirilecek KDV hesabına borç, bankadan ödenen toplam 600.000 TL ise 102 Bankalar hesabına alacak yazılır.",
    ref: "MSUGT (150, 191, 102)"
  },
  {
    id: "je_2", ch: 4, title: "Özel İnşaatta Müşteriden Konut Ön Avansı Alınması",
    scenario: "İnşaatı devam eden bir daire için müşteriden 1.200.000 TL tutarında ön ödeme (avans) banka hesabına tahsil edilmiştir (henüz teslim ve tapu devri yapılmamıştır).",
    debits: [{ code: "102", amount: 1200000 }],
    credits: [{ code: "340", amount: 1200000 }],
    exp: "Teslim gerçekleşmeden alınan peşinat hasılat (600) yazılmaz; 340 Alınan Sipariş Avansları hesabına alacak, 102 Bankalar hesabına borç kaydedilir.",
    ref: "MSUGT (102, 340) · Dönemsellik İlkesi"
  },
  {
    id: "je_3", ch: 4, title: "Kendi Kullanımı İçin Yapılan Fabrikanın Tamamlanması",
    scenario: "İşletmenin kendi idari ve üretim faaliyetlerinde kullanmak üzere 258 Yapılmakta Olan Yatırımlar hesabında biriktirdiği 8.500.000 TL maliyetli fabrika binası tamamlanıp kullanıma hazır hâle gelmiştir.",
    debits: [{ code: "252", amount: 8500000 }],
    credits: [{ code: "258", amount: 8500000 }],
    exp: "Tamamlanan kendi kullanımına yönelik bina 258 Yapılmakta Olan Yatırımlar hesabından çıkarılıp (alacak) 252 Binalar hesabına (borç) aktarılır.",
    ref: "MSUGT (252, 258) · TMS 16"
  },
  {
    id: "je_4", ch: 5, title: "Yıllara Yaygın İnşaat Maliyetinin Dönem Sonunda 170'e Aktarılması",
    scenario: "Yıllara yaygın inşaat taahhüt işinde dönem boyunca 740 Hizmet Üretim Maliyeti hesabında biriken 4.200.000 TL'lik maliyet, dönem sonunda yansıtma hesabıyla yıllara yaygın inşaat maliyetlerine devredilmektedir.",
    debits: [{ code: "170", amount: 4200000 }],
    credits: [{ code: "741", amount: 4200000 }],
    exp: "740'ta biriken taahhüt maliyeti dönem sonunda 741 Hizmet Üretim Maliyeti Yansıtma Hesabı alacağı ile 170 Yıllara Yaygın İnşaat ve Onarım Maliyetleri hesabına borç aktarılır.",
    ref: "MSUGT (170, 741) · GVK m.42"
  },
  {
    id: "je_5", ch: 6, title: "Yıllara Yaygın İnşaat Hakediş Tahsilatı (%5 Stopajlı, KDV Hariç Basit)",
    scenario: "Yıllara yaygın inşaat taahhüt işinde 2.000.000 TL hakediş onaylanmıştır (KDV istisnası varsayımıyla). İşveren %5 stopaj (100.000 TL) kesip kalan 1.900.000 TL'yi müteahhidin banka hesabına yatırmıştır.",
    debits: [{ code: "102", amount: 1900000 }, { code: "193", amount: 100000 }],
    credits: [{ code: "350", amount: 2000000 }],
    exp: "Hakediş tutarı iş bitmediği için 600 değil 350 Yıllara Yaygın İnşaat Hakediş Bedelleri hesabına alacak yazılır; kesilen %5 stopaj 193 Peşin Ödenen Vergiler hesabına borç yazılır.",
    ref: "GVK m.42, m.94/3 · MSUGT (102, 193, 350)"
  },
  {
    id: "je_6", ch: 6, title: "Yıllara Yaygın İnşaatta %20 KDV + %5 Stopajlı Hakediş Kaydı",
    scenario: "Yıllara yaygın inşaat işinde 1.000.000 TL hakediş + %20 KDV (200.000 TL, tevkifatsız) faturası kesilmiş; %5 stopaj (50.000 TL) kesildikten sonra kalan 1.150.000 TL bankaya yatırılmıştır.",
    debits: [{ code: "102", amount: 1150000 }, { code: "193", amount: 50000 }],
    credits: [{ code: "350", amount: 1000000 }, { code: "391", amount: 200000 }],
    exp: "KDV (200.000 TL) 391 Hesaplanan KDV'ye, hakediş (1.000.000 TL) 350'ye alacak; %5 stopaj (50.000 TL) 193'e ve net tahsilat (1.150.000 TL) 102 Bankalar'a borç yazılır.",
    ref: "GVK m.94/3 · MSUGT (102, 193, 350, 391)"
  },
  {
    id: "je_7", ch: 5, title: "Yıllara Yaygın İnşaatın Bitiminde Hakedişlerin Hasılata Devri",
    scenario: "Geçici kabul tutanağı onaylanarak tamamlanan yıllara yaygın inşaat işinde 350 hesabında biriken 15.000.000 TL'lik hakediş bedelleri gelir tablosuna aktarılmaktadır.",
    debits: [{ code: "350", amount: 15000000 }],
    credits: [{ code: "600", amount: 15000000 }],
    exp: "İşin bittiği yıl 350 Yıllara Yaygın İnşaat Hakediş Bedelleri hesabı borçlandırılarak kapatılır ve 600 Yurt İçi Satışlar hesabına alacak kaydedilir.",
    ref: "GVK m.42, m.44 · MSUGT (350, 600)"
  },
  {
    id: "je_8", ch: 5, title: "Yıllara Yaygın İnşaatın Bitiminde Maliyetlerin Giderleştirilmesi",
    scenario: "Geçici kabulü onaylanan yıllara yaygın inşaat işinde 170 hesabında biriken 11.400.000 TL maliyet tutarı satışların maliyetine aktarılmaktadır.",
    debits: [{ code: "622", amount: 11400000 }],
    credits: [{ code: "170", amount: 11400000 }],
    exp: "İşin bitiminde 170 Yıllara Yaygın İnşaat Maliyetleri hesabı alacaklandırılarak kapatılır ve 622 Satılan Hizmet Maliyeti hesabına borç yazılır.",
    ref: "GVK m.42, m.44 · MSUGT (622, 170)"
  },
  {
    id: "je_9", ch: 3, title: "İnşaat Makinesi İçin Dönem Sonu Amortisman Kaydı (7/A)",
    scenario: "İnşaat taahhüt işinde kullanılan ekskavatör için dönem sonunda 320.000 TL amortisman ayrılmıştır (7/A seçeneği).",
    debits: [{ code: "740", amount: 320000 }],
    credits: [{ code: "257", amount: 320000 }],
    exp: "Taahhüt işinde kullanılan makinenin amortismanı 740 Hizmet Üretim Maliyeti hesabına borç, 257 Birikmiş Amortismanlar (aktif düzenleyici) hesabına alacak kaydedilir.",
    ref: "MSUGT (740, 257) · VUK m.315"
  },
  {
    id: "je_10", ch: 2, title: "Genel Yönetim Binası Amortisman Kaydı (7/A)",
    scenario: "İnşaat şirketinin merkez ofis binası için dönem sonunda 180.000 TL amortisman ayrılmıştır.",
    debits: [{ code: "770", amount: 180000 }],
    credits: [{ code: "257", amount: 180000 }],
    exp: "Merkez ofis idari amaçlı olduğundan amortisman 770 Genel Yönetim Giderleri hesabına borç, 257 Birikmiş Amortismanlar hesabına alacak yazılır.",
    ref: "MSUGT (770, 257)"
  },
  {
    id: "je_11", ch: 4, title: "Özel İnşaatta Tamamlanan Konutun Satışı (Avans Mahsubu ile)",
    scenario: "Özel inşaat işletmesi, daha önce 1.000.000 TL avans (340) aldığı konutu 3.000.000 TL + %10 KDV (300.000 TL) bedelle teslim etmiştir. Kalan 2.300.000 TL bankadan tahsil edilmiştir.",
    debits: [{ code: "340", amount: 1000000 }, { code: "102", amount: 2300000 }],
    credits: [{ code: "600", amount: 3000000 }, { code: "391", amount: 300000 }],
    exp: "Önceden alınan 340 avans borçlandırılarak kapatılır, kalan 2.300.000 TL 102 Bankalar'a borç; satış bedeli 3.000.000 TL 600'e ve %10 KDV 391'e alacak yazılır.",
    ref: "MSUGT (340, 102, 600, 391)"
  },
  {
    id: "je_12", ch: 4, title: "Satılan Özel İnşaat Dairesinin Maliyet Kaydı",
    scenario: "Teslimi yapılan ve 152 Mamuller hesabında 2.150.000 TL maliyetle izlenen dairenin satış maliyeti kaydı yapılmaktadır.",
    debits: [{ code: "620", amount: 2150000 }],
    credits: [{ code: "152", amount: 2150000 }],
    exp: "Satılan daire 152 Mamuller hesabından çıkarılır (alacak) ve 620 Satılan Mamuller Maliyeti hesabına borç yazılır.",
    ref: "MSUGT (620, 152)"
  },
  {
    id: "je_13", ch: 4, title: "Özel İnşaat Şantiyesine Depodan Malzeme Sevk Edilmesi",
    scenario: "150 İlk Madde ve Malzeme hesabında izlenen 750.000 TL tutarındaki hazır beton ve demir, özel inşaat projesinde doğrudan kullanılmak üzere şantiyeye sevk edilmiştir.",
    debits: [{ code: "710", amount: 750000 }],
    credits: [{ code: "150", amount: 750000 }],
    exp: "Özel inşaatta doğrudan kullanılan malzeme 710 Direkt İlk Madde ve Malzeme Giderleri hesabına borç, 150 hesabına alacak kaydedilir.",
    ref: "MSUGT (710, 150)"
  },
  {
    id: "je_14", ch: 2, title: "Kredili (Veresiye) İş Makinesi Alımı (+%20 KDV)",
    scenario: "İnşaat işletmesi 2.000.000 TL + %20 KDV (400.000 TL) tutarında bir beton pompasını vadeli (veresiye) olarak satın almıştır.",
    debits: [{ code: "253", amount: 2000000 }, { code: "191", amount: 400000 }],
    credits: [{ code: "320", amount: 2400000 }],
    exp: "İş makinesi 253 Tesis, Makine ve Cihazlar hesabına borç, KDV 191'e borç, satıcıya olan toplam borç 320 Satıcılar hesabına alacak kaydedilir.",
    ref: "MSUGT (253, 191, 320)"
  },
  {
    id: "je_15", ch: 6, title: "Yapım İşinde 4/10 KDV Tevkifatlı Fatura — Alıcı (Müşteri) Kaydı",
    scenario: "Belirlenmiş alıcı konumundaki işletme, 1.000.000 TL + %20 KDV (200.000 TL) tutarındaki yapım işi faturasını (4/10 KDV tevkifatı = 80.000 TL) kayıtlarına almaktadır (tutar henüz ödenmemiştir).",
    debits: [{ code: "258", amount: 1000000 }, { code: "191", amount: 200000 }],
    credits: [{ code: "320", amount: 1120000 }, { code: "360", amount: 80000 }],
    exp: "Alıcı toplam KDV'nin tamamını (200.000 TL) 191'e borç yazar; tevkif ettiği 4/10'luk kısım (80.000 TL) KDV-2 ile ödenmek üzere 360 Ödenecek Vergi ve Fonlar'a, kalan 1.120.000 TL ise 320 Satıcılar'a alacak yazılır.",
    ref: "KDV GUT (601 Kodu 4/10) · MSUGT (258, 191, 320, 360)"
  }
];
