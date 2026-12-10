// SPL 1015 — TMS / TFRS ve Muhasebe Standartları Karşılaştırma Merkezi (10 Tablo)

const COMPARISONS_1015 = [
  {
    title: "1. TMS 16 (Maddi Duran Varlıklar) vs TMS 40 (Yatırım Amaçlı Gayrimenkuller)",
    cols: ["Kriter", "TMS 16 (Kendi Kullanımı)", "TMS 40 (Yatırım Amaçlı Gayrimenkul)"],
    rows: [
      ["Elde Tutma Amacı", "Mal/hizmet üretimi, idari amaç veya kiraya verme dışı kullanım", "Kira geliri veya değer artışı kazancı elde etmek"],
      ["Sonraki Ölçüm Modelleri", "Maliyet Modeli veya Yeniden Değerleme Modeli", "Maliyet Modeli veya Gerçeğe Uygun Değer (GUD) Modeli"],
      ["Amortisman", "Her iki modelde de amortisman AYRILIR", "Maliyet modelinde ayrılır; GUD modelinde AYRILMAZ"],
      ["Değer Artışının Muhasebesi", "Yeniden Değerleme Artışı → Özkaynaklar (OCI)", "GUD Modelinde → Doğrudan Kâr veya Zarar (Gelir Tablosu)"]
    ]
  },
  {
    title: "2. TMS 2 (Stoklar) vs TMS 40 (Yatırım Amaçlı Gayrimenkuller)",
    cols: ["Kriter", "TMS 2 (Satılmak Üzere İnşa Edilen Konut/Arsa)", "TMS 40 (Yatırım Amaçlı Gayrimenkul)"],
    rows: [
      ["Amaç", "Olağan iş akışı içinde satılmak üzere elde tutulan gayrimenkul", "Uzun vadeli kira geliri veya değer artışı için elde tutulan"],
      ["Değerleme Kuralı", "Maliyet ve Net Gerçekleşebilir Değerden DÜŞÜK olanı", "Maliyet Modeli veya Gerçeğe Uygun Değer Modeli"],
      ["Değer Artışı", "Maliyetin üzerinde değerleme YAPILAMAZ", "GUD modelinde piyasa değerine yükseltilip Kâr/Zarar yazılır"],
      ["TMS 2 → TMS 40 (GUD) Geçişi", "—", "Geçiş tarihindeki GUD ile defter değeri farkı doğrudan Kâr/Zarar'a yazılır"]
    ]
  },
  {
    title: "3. TMS 16: Maliyet Modeli vs Yeniden Değerleme Modeli",
    cols: ["Kriter", "Maliyet Modeli", "Yeniden Değerleme Modeli"],
    rows: [
      ["Bilanço Değeri", "Maliyet − Birikmiş Amortisman − Değer Düşüklüğü", "Yeniden Değerlenmiş Tutar (GUD) − Sonraki Birikmiş Amortisman"],
      ["Değer Artışı", "Kaydedilmez", "Özkaynaklara (OCI) yazılır (önceki değer düşüklüğünü iptal eden kısım hariç: Kâr/Zarar)"],
      ["Değer Azalışı", "TMS 36 uyarınca doğrudan Kâr/Zarar (gider)", "Önce mevcut Yeniden Değerleme Artışı fonundan mahsup, aşan kısım Kâr/Zarar"],
      ["Uygulama Kapsamı", "Sınıf bazında seçilir", "Aynı sınıftaki TÜM varlıklar birlikte yeniden değerlenir"]
    ]
  },
  {
    title: "4. TMS 40: Maliyet Modeli vs Gerçeğe Uygun Değer (GUD) Modeli",
    cols: ["Kriter", "TMS 40 Maliyet Modeli", "TMS 40 GUD Modeli"],
    rows: [
      ["Amortisman", "TMS 16 ilkelerine göre ayrılır", "Amortisman AYRILMAZ"],
      ["Değer Değişimi", "Değer artışı kaydedilmez; azalış TMS 36 gideri", "Artış ve azalışların tamamı ilgili dönem Kâr/Zarar'ına yazılır"],
      ["Dipnot Yükümlülüğü", "Gayrimenkulün GUD'u dipnotlarda açıklanmak zorundadır", "GUD ölçüm yöntem ve varsayımları açıklanır"]
    ]
  },
  {
    title: "5. TFRS 16: Kiracı vs Kiraya Veren Muhasebesi",
    cols: ["Kriter", "Kiracı (Lessee)", "Kiraya Veren (Lessor)"],
    rows: [
      ["Kiralama Sınıflandırması", "Tek model (Faaliyet/Finansal ayrımı YOK)", "İkili model devam eder: Finansal Kiralama vs Faaliyet Kiralaması"],
      ["Bilanço Kaydı", "Kullanım Hakkı Varlığı (Aktif) + Kira Yükümlülüğü (Pasif)", "Finansal: Kiralama Alacağı; Faaliyet: Varlık bilançoda kalır"],
      ["Gelir Tablosu Etkisi", "Amortisman Gideri + Faiz Gideri", "Finansal: Finansman Geliri; Faaliyet: Doğrusal Kira Geliri"],
      ["İstisnalar", "≤12 ay kısa vadeli ve düşük değerli varlıklarda doğrudan gider", "—"]
    ]
  },
  {
    title: "6. Finansal Kiralama vs Faaliyet Kiralaması (Kiraya Veren — TFRS 16)",
    cols: ["Kriter", "Finansal Kiralama", "Faaliyet Kiralaması"],
    rows: [
      ["Risk ve Getiriler", "Mülkiyetten kaynaklanan risk ve getirilerin TAMAMINA YAKINI devredilir", "Risk ve getiriler kiraya verende kalır"],
      ["Göstergeler", "Mülkiyet devri, ekonomik ömrün büyük kısmı, BKD ≈ GUD, özel nitelikli varlık", "Bu göstergelerin hiçbiri sağlanmaz"],
      ["Amortisman", "Kiraya veren amortisman ayırmaz (varlığı bilanço dışı bırakır)", "Kiraya veren varlık üzerinden amortisman ayırmaya devam eder"]
    ]
  },
  {
    title: "7. Gayrimenkul Kullanım Değişiklikleri (Transferler — TMS 40 m.57–65)",
    cols: ["Transfer Yönü", "Muhasebeleştirme Kuralı (GUD Modeli Varsayımıyla)", "Farkın Yazılacağı Yer"],
    rows: [
      ["TMS 16 → TMS 40 (GUD)", "Geçiş tarihine kadar TMS 16 uygulanır; fark yeniden değerleme gibi işlenir", "Pozitif fark: Özkaynaklar (OCI) · Negatif fark: Kâr/Zarar"],
      ["TMS 2 → TMS 40 (GUD)", "Stok defter değeri ile geçiş tarihindeki GUD karşılaştırılır", "Doğrudan Kâr veya Zarar (Gelir Tablosu)"],
      ["TMS 40 (GUD) → TMS 16 / TMS 2", "Geçiş tarihindeki GUD, yeni standardın varsayılan maliyeti olur", "Sonraki dönemlerde TMS 16 veya TMS 2 uygulanır"]
    ]
  },
  {
    title: "8. Özel İnşaat İşleri vs Yıllara Yaygın İnşaat Taahhüt İşleri",
    cols: ["Kriter", "Özel İnşaat (Yap-Sat)", "Yıllara Yaygın İnşaat Taahhüt (GVK m.42)"],
    rows: [
      ["Maliyet Hesapları", "710 / 720 / 730 → 151 Yarı Mamul → 152 Mamul", "740 Hizmet Üretim → 170–177 Yıllara Yaygın İnşaat Maliyetleri"],
      ["Alınan Tutarlar", "340 Alınan Sipariş Avansları (teslimde 600)", "350–357 Yıllara Yaygın İnşaat Hakediş Bedelleri (bitimde 600)"],
      ["Stopaj & Geçici Vergi", "Stopaj YOK · Satış oldukça geçici vergiye TABİ", "%5 Stopaj VAR (raylı/gemi %1) · Geçici vergiye TABİ DEĞİL"],
      ["Vergilendirme Zamanı", "Bağımsız bölümün teslimi / tapu tescili yapıldığı dönem", "İşin bittiği (geçici kabul onayının yapıldığı) yıl"]
    ]
  },
  {
    title: "9. Değer Düşüklüğü (TMS 36) vs Yeniden Değerleme (TMS 16)",
    cols: ["Kriter", "Değer Düşüklüğü (TMS 36)", "Yeniden Değerleme (TMS 16)"],
    rows: [
      ["Ölçüt", "Defter Değeri > Geri Kazanılabilir Tutar", "Sınıf bazında düzenli olarak Gerçeğe Uygun Değer"],
      ["Önceki Zararın İptali", "Maliyet modelinde tarihi amorti edilmiş değeri aşmamak şartıyla Kâr/Zarar'a gelir", "Önce önceki zararı iptal eden kısım Kâr/Zarar'a, aşan kısım OCI'ya"],
      ["Şerefiye İstisnası", "Şerefiye değer düşüklüğü ASLA iptal edilemez", "Şerefiye yeniden değerlenemez"]
    ]
  },
  {
    title: "10. Aktifleştirilen Maliyetler vs Dönem Giderleri (TMS 16 / TMS 2 / TMS 23)",
    cols: ["Aktifleştirilen (Maliyete Dahil)", "Dönem Gideri Yazılan (Maliyete Dahil Edilmez)"],
    rows: [
      ["Satın alma bedeli, ithalat vergileri, iade alınmayan vergiler", "İndirilebilen KDV ve ticari iskontolar (düşülür)"],
      ["Saha hazırlığı, nakliye, yükleme-boşaltma, montaj, test maliyetleri", "Açılış töreni, yeni ürün tanıtım ve reklam giderleri"],
      ["Sökme, taşıma ve sahanın restorasyonuna ilişkin tahmini yükümlülük", "Genel yönetim giderleri ve anormal fire/israf maliyetleri"],
      ["Özellikli varlık inşası dönemindeki borçlanma maliyetleri (TMS 23)", "Varlık kullanıma hazır olduktan sonraki faiz ve depolama giderleri"]
    ]
  }
];
