// SPL 1015 — Deterministik Dinamik Hesaplama Motoru (20 Parametrik Şablon)
// Tüm hesaplamalar istemci tarafında deterministik fonksiyonlarla yapılır; RATES_1015_2026 kullanılır.

const CALC_UTILS = {
  pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; },
  tl(n) { return Math.round(n).toLocaleString("tr-TR") + " TL"; },
  pct(n) { return "%" + Number(n).toFixed(n % 1 === 0 ? 0 : 2).replace(".", ","); },
  buildOptions(correctVal, wrongCandidates, fmt) {
    const cRound = Math.round(correctVal * 100) / 100;
    const set = new Set([cRound]);
    const wrongs = [];
    for (const w of wrongCandidates) {
      const r = Math.round(w * 100) / 100;
      if (Number.isFinite(r) && r >= 0 && !set.has(r)) {
        set.add(r);
        wrongs.push(r);
      }
      if (wrongs.length === 4) break;
    }
    let mult = 1.15;
    while (wrongs.length < 4) {
      const cand = Math.round((cRound > 0 ? cRound * mult : mult * 10000));
      if (!set.has(cand)) { set.add(cand); wrongs.push(cand); }
      mult += 0.12;
    }
    const ans = Math.floor(Math.random() * 5);
    const allVals = wrongs.slice(0, 4);
    allVals.splice(ans, 0, cRound);
    return { opts: allVals.map(v => fmt(v)), ans };
  }
};

const CALC_TEMPLATES_1015 = [
  {
    template_id: "tpl_linear_dep", knowledge_id: "k15_ch3_dogrusal_amort", ch: 3,
    title: "Doğrusal (Normal) Amortisman (TMS 16)", standardRef: "TMS 16 m.50–62",
    generate() {
      const cost = CALC_UTILS.pick([800000, 1000000, 1200000, 1500000, 1800000, 2400000]);
      const residual = CALC_UTILS.pick([100000, 200000, 300000]);
      const life = CALC_UTILS.pick([4, 5, 8, 10]);
      const ansVal = (cost - residual) / life;
      const { opts, ans } = CALC_UTILS.buildOptions(ansVal, [cost / life, (cost + residual) / life, ansVal * 2, ansVal * 0.5], CALC_UTILS.tl);
      return {
        q: `TMS 16 uyarınca maliyet bedeli ${CALC_UTILS.tl(cost)}, tahmini kalıntı (hurda) değeri ${CALC_UTILS.tl(residual)} ve faydalı ömrü ${life} yıl olan bir iş makinesinin doğrusal yönteme göre yıllık amortisman tutarı kaç TL'dir?`,
        opts, ans,
        steps: [
          `1. Amortismana Tabi Tutar = Maliyet − Kalıntı Değer = ${CALC_UTILS.tl(cost)} − ${CALC_UTILS.tl(residual)} = ${CALC_UTILS.tl(cost - residual)}`,
          `2. Yıllık Amortisman = ${CALC_UTILS.tl(cost - residual)} / ${life} yıl = ${CALC_UTILS.tl(ansVal)}`
        ],
        tip: "TMS 16'da kalıntı değer maliyetten düşülür; VUK'ta ise kalıntı değer dikkate alınmaz.",
        lawRef: "TMS 16 m.50–53"
      };
    }
  },
  {
    template_id: "tpl_declining_dep", knowledge_id: "k15_ch3_azalan_bakiye", ch: 3,
    title: "Azalan Bakiyeler Yöntemi (2. Yıl — VUK)", standardRef: "VUK Mük. m.315",
    generate() {
      const cost = CALC_UTILS.pick([500000, 800000, 1000000, 1500000, 2000000]);
      const life = CALC_UTILS.pick([4, 5, 8, 10]);
      const rate = Math.min(RATES_1015_2026.azalanBakiyeAzamiOran, (1 / life) * 2);
      const y1 = cost * rate;
      const y2 = (cost - y1) * rate;
      const { opts, ans } = CALC_UTILS.buildOptions(y2, [y1, cost / life, (cost - cost / life) * (1 / life), y2 * 0.5], CALC_UTILS.tl);
      return {
        q: `VUK Mükerrer m.315 uyarınca azalan bakiyeler yöntemini seçen bir inşaat işletmesinin ${CALC_UTILS.tl(cost)} bedelle aldığı ve faydalı ömrü ${life} yıl olan makinenin 2. yıl amortisman tutarı kaç TL'dir?`,
        opts, ans,
        steps: [
          `1. Normal Oran = 1/${life} = ${CALC_UTILS.pct((1 / life) * 100)} → Azalan Bakiyeler Oranı = min(2×Normal, %50) = ${CALC_UTILS.pct(rate * 100)}`,
          `2. 1. Yıl Amortismanı = ${CALC_UTILS.tl(cost)} × ${CALC_UTILS.pct(rate * 100)} = ${CALC_UTILS.tl(y1)}`,
          `3. 2. Yıl Net Defter Değeri = ${CALC_UTILS.tl(cost - y1)} → 2. Yıl Amortismanı = ${CALC_UTILS.tl(cost - y1)} × ${CALC_UTILS.pct(rate * 100)} = ${CALC_UTILS.tl(y2)}`
        ],
        tip: "Azalan bakiyeler oranı normal oranın 2 katıdır ancak %50'yi geçemez; her yıl net defter değeri üzerinden hesaplanır.",
        lawRef: "VUK Mükerrer m.315"
      };
    }
  },
  {
    template_id: "tpl_kist_dep", knowledge_id: "k15_ch3_kist_amort", ch: 3,
    title: "Kıst Amortisman (Binek Otomobil — VUK)", standardRef: "VUK m.320",
    generate() {
      const cost = CALC_UTILS.pick([600000, 900000, 1200000, 1500000, 1800000]);
      const month = CALC_UTILS.pick([4, 7, 9, 10, 11]);
      const monthNames = { 4: "Nisan", 7: "Temmuz", 9: "Eylül", 10: "Ekim", 11: "Kasım" };
      const remMonths = 12 - month + 1;
      const annual = cost / 5;
      const firstYear = (annual / 12) * remMonths;
      const { opts, ans } = CALC_UTILS.buildOptions(firstYear, [annual, (annual / 12) * (remMonths - 1), annual - firstYear, (annual / 12) * month], CALC_UTILS.tl);
      return {
        q: `Bir inşaat şirketi 15 ${monthNames[month]} tarihinde ${CALC_UTILS.tl(cost)} bedelle (faydalı ömür 5 yıl) bir binek otomobil satın almıştır. VUK m.320 kıst amortisman hükmüne göre bu aracın iktisap yılındaki normal amortisman tutarı kaç TL'dir?`,
        opts, ans,
        steps: [
          `1. Yıllık Normal Amortisman = ${CALC_UTILS.tl(cost)} / 5 = ${CALC_UTILS.tl(annual)}`,
          `2. İktisap ayı (${monthNames[month]}) tam sayılır → Kalan ay sayısı = 12 − ${month} + 1 = ${remMonths} ay`,
          `3. İlk Yıl Kıst Amortismanı = (${CALC_UTILS.tl(annual)} / 12) × ${remMonths} = ${CALC_UTILS.tl(firstYear)}`
        ],
        tip: "Kıst amortismanda iktisap ayı tam sayılır; ilk yıl ayrılmayan kısım son (5.) yıl amortismanına eklenir.",
        lawRef: "VUK m.320"
      };
    }
  },
  {
    template_id: "tpl_fifo", knowledge_id: "k15_ch3_fifo", ch: 3,
    title: "FIFO Yöntemiyle Satılan Malın Maliyeti (SMM)", standardRef: "TMS 2 m.25–27",
    generate() {
      const q1 = CALC_UTILS.pick([100, 150, 200]);
      const p1 = CALC_UTILS.pick([400, 500, 600]);
      const q2 = CALC_UTILS.pick([200, 250, 300]);
      const p2 = p1 + CALC_UTILS.pick([100, 150, 200]);
      const sold = q1 + CALC_UTILS.pick([50, 100, 120]);
      const smm = q1 * p1 + (sold - q1) * p2;
      const ending = (q1 + q2 - sold) * p2;
      const avg = ((q1 * p1 + q2 * p2) / (q1 + q2)) * sold;
      const lifo = sold <= q2 ? sold * p2 : q2 * p2 + (sold - q2) * p1;
      const { opts, ans } = CALC_UTILS.buildOptions(smm, [ending, avg, lifo, sold * p1], CALC_UTILS.tl);
      return {
        q: `Bir inşaat işletmesinin dönem başı demir stoğu ${q1} ton × ${CALC_UTILS.tl(p1)}, dönem içi alışı ise ${q2} ton × ${CALC_UTILS.tl(p2)}'dir. Dönem içinde ${sold} ton demir inşaatta kullanıldığına göre FIFO yöntemine göre kullanılan malzemenin maliyeti kaç TL'dir?`,
        opts, ans,
        steps: [
          `1. FIFO (İlk Giren İlk Çıkar): Önce dönem başı ${q1} ton × ${CALC_UTILS.tl(p1)} = ${CALC_UTILS.tl(q1 * p1)} kullanılır.`,
          `2. Kalan ${sold - q1} ton yeni alıştan: ${sold - q1} ton × ${CALC_UTILS.tl(p2)} = ${CALC_UTILS.tl((sold - q1) * p2)}`,
          `3. Toplam Maliyet = ${CALC_UTILS.tl(q1 * p1)} + ${CALC_UTILS.tl((sold - q1) * p2)} = ${CALC_UTILS.tl(smm)}`
        ],
        tip: "Enflasyon ortamında FIFO en düşük SMM, en yüksek dönem sonu stok ve en yüksek brüt kâr üretir.",
        lawRef: "TMS 2 m.25–27"
      };
    }
  },
  {
    template_id: "tpl_aom", knowledge_id: "k15_ch3_aom", ch: 3,
    title: "Ağırlıklı Ortalama Maliyet (Dönem Sonu Stok)", standardRef: "TMS 2 m.27",
    generate() {
      const q1 = CALC_UTILS.pick([100, 200]);
      const p1 = CALC_UTILS.pick([300, 400, 500]);
      const q2 = q1 * 3;
      const p2 = p1 + CALC_UTILS.pick([80, 120, 160]);
      const totQ = q1 + q2;
      const unitCost = (q1 * p1 + q2 * p2) / totQ;
      const endQ = CALC_UTILS.pick([100, 150, 200]);
      const endVal = endQ * unitCost;
      const { opts, ans } = CALC_UTILS.buildOptions(endVal, [endQ * ((p1 + p2) / 2), endQ * p2, endQ * p1, (totQ - endQ) * unitCost], CALC_UTILS.tl);
      return {
        q: `Dönem başında ${q1} adet × ${CALC_UTILS.tl(p1)} ve dönem içinde ${q2} adet × ${CALC_UTILS.tl(p2)} alım yapan bir yapı malzemesi işletmesinde dönem sonunda ${endQ} adet stok kalmıştır. Ağırlıklı Ortalama Maliyet yöntemine göre dönem sonu stok tutarı kaç TL'dir?`,
        opts, ans,
        steps: [
          `1. Toplam Maliyet = (${q1} × ${p1}) + (${q2} × ${p2}) = ${CALC_UTILS.tl(q1 * p1 + q2 * p2)}`,
          `2. Ağırlıklı Ortalama Birim Maliyet = ${CALC_UTILS.tl(q1 * p1 + q2 * p2)} / ${totQ} adet = ${CALC_UTILS.tl(unitCost)}`,
          `3. Dönem Sonu Stok = ${endQ} × ${CALC_UTILS.tl(unitCost)} = ${CALC_UTILS.tl(endVal)}`
        ],
        tip: "Basit aritmetik ortalama ((p1+p2)/2) değil, miktar ağırlıklı ortalama alınır.",
        lawRef: "TMS 2 m.27 · VUK m.274"
      };
    }
  },
  {
    template_id: "tpl_nrv", knowledge_id: "k15_ch3_ngd", ch: 3,
    title: "TMS 2 Net Gerçekleşebilir Değer & Değer Düşüklüğü", standardRef: "TMS 2 m.9, m.28",
    generate() {
      const cost = CALC_UTILS.pick([2000000, 3000000, 4000000, 5000000]);
      const sell = cost + CALC_UTILS.pick([100000, 200000]);
      const comp = CALC_UTILS.pick([200000, 300000]);
      const sellExp = CALC_UTILS.pick([100000, 150000]);
      const nrv = sell - comp - sellExp;
      const loss = cost - nrv;
      const { opts, ans } = CALC_UTILS.buildOptions(loss, [nrv, cost - (sell - comp), sell - cost, loss + sellExp], CALC_UTILS.tl);
      return {
        q: `Satılmak üzere inşa edilen bir konutun mevcut maliyeti ${CALC_UTILS.tl(cost)}, tahmini satış fiyatı ${CALC_UTILS.tl(sell)}, tahmini tamamlanma maliyeti ${CALC_UTILS.tl(comp)} ve tahmini satış giderleri ${CALC_UTILS.tl(sellExp)}'dir. TMS 2 uyarınca ayrılması gereken stok değer düşüklüğü karşılığı kaç TL'dir?`,
        opts, ans,
        steps: [
          `1. NGD = Tahmini Satış − Tamamlama Maliyeti − Satış Giderleri = ${CALC_UTILS.tl(sell)} − ${CALC_UTILS.tl(comp)} − ${CALC_UTILS.tl(sellExp)} = ${CALC_UTILS.tl(nrv)}`,
          `2. Maliyet (${CALC_UTILS.tl(cost)}) > NGD (${CALC_UTILS.tl(nrv)}) olduğundan Değer Düşüklüğü = ${CALC_UTILS.tl(loss)}`
        ],
        tip: "Stoklar maliyet ve NGD'den düşük olanıyla değerlenir; hem tamamlama maliyeti hem satış giderleri düşülür.",
        lawRef: "TMS 2 m.6, m.9, m.28"
      };
    }
  },
  {
    template_id: "tpl_ortak_gider", knowledge_id: "k15_ch5_ortak_gider", ch: 5,
    title: "Ortak Genel Gider Dağıtımı (GVK m.43)", standardRef: "193 sayılı GVK m.43/1",
    generate() {
      const expA = CALC_UTILS.pick([3000000, 4000000, 6000000]);
      const expB = CALC_UTILS.pick([2000000, 4000000, 6000000]);
      const common = CALC_UTILS.pick([500000, 1000000, 1500000, 2000000]);
      const shareA = common * (expA / (expA + expB));
      const { opts, ans } = CALC_UTILS.buildOptions(shareA, [common - shareA, common / 2, common * (expA / expB), shareA * 0.8], CALC_UTILS.tl);
      return {
        q: `İki yıllara yaygın inşaat işi yürüten bir müteahhit yıl içinde A işine ${CALC_UTILS.tl(expA)}, B işine ${CALC_UTILS.tl(expB)} doğrudan harcama yapmıştır. Yıl içi ortak genel yönetim gideri ${CALC_UTILS.tl(common)} olduğuna göre GVK m.43 uyarınca A işine dağıtılacak ortak gider payı kaç TL'dir?`,
        opts, ans,
        steps: [
          `1. Toplam Harcama = ${CALC_UTILS.tl(expA)} + ${CALC_UTILS.tl(expB)} = ${CALC_UTILS.tl(expA + expB)}`,
          `2. A İşinin Harcama Payı = ${expA} / ${expA + expB} = ${CALC_UTILS.pct((expA / (expA + expB)) * 100)}`,
          `3. A İşine Düşen Ortak Gider = ${CALC_UTILS.tl(common)} × (${expA}/${expA + expB}) = ${CALC_UTILS.tl(shareA)}`
        ],
        tip: "Ortak genel giderler HARCAMA oranına göre dağıtılır; eşit paylaştırma veya hakediş oranı yanlıştır.",
        lawRef: "193 sayılı GVK m.43/1"
      };
    }
  },
  {
    template_id: "tpl_ortak_amort", knowledge_id: "k15_ch5_ortak_amort", ch: 5,
    title: "Ortak Makine Amortisman Dağıtımı (GVK m.43)", standardRef: "193 sayılı GVK m.43/3",
    generate() {
      const annual = CALC_UTILS.pick([360000, 720000, 1080000, 1440000]);
      const daysA = CALC_UTILS.pick([90, 120, 150, 180, 240]);
      const daysB = 360 - daysA;
      const shareA = annual * (daysA / 360);
      const { opts, ans } = CALC_UTILS.buildOptions(shareA, [annual - shareA, annual / 2, annual * 0.25, shareA * 1.2], CALC_UTILS.tl);
      return {
        q: `Yıllık amortisman tutarı ${CALC_UTILS.tl(annual)} olan bir kule vinç, yıl içinde (360 gün üzerinden) A inşaatında ${daysA} gün, B inşaatında ${daysB} gün kullanılmıştır. GVK m.43 uyarınca A inşaatına aktarılacak amortisman tutarı kaç TL'dir?`,
        opts, ans,
        steps: [
          `1. GVK m.43/3 uyarınca ortak makinelerin amortismanı her işte KULLANILDIKLARI GÜN sayısına göre dağıtılır.`,
          `2. A İnşaatı Payı = ${CALC_UTILS.tl(annual)} × (${daysA} / 360) = ${CALC_UTILS.tl(shareA)}`
        ],
        tip: "Ortak genel gider = HARCAMA oranı | Ortak amortisman = KULLANIM GÜNÜ oranı!",
        lawRef: "193 sayılı GVK m.43/3"
      };
    }
  },
  {
    template_id: "tpl_hakedis_stopaj", knowledge_id: "k15_ch6_stopaj", ch: 6,
    title: "Yıllara Yaygın Hakediş Stopaj Hesabı (%5)", standardRef: "GVK m.94/3 · KVK m.15/1-a",
    generate() {
      const hakedis = CALC_UTILS.pick([1000000, 2000000, 3000000, 4500000, 6000000]);
      const stopaj = hakedis * RATES_1015_2026.yillaraYayginStopajGenel;
      const { opts, ans } = CALC_UTILS.buildOptions(stopaj, [hakedis * 0.03, hakedis * 1.20 * 0.05, hakedis * 0.01, hakedis * 0.10], CALC_UTILS.tl);
      return {
        q: `GVK m.42 kapsamındaki genel bir yıllara yaygın bina inşaatı taahhüt işinde müteahhide KDV hariç ${CALC_UTILS.tl(hakedis)} (%20 KDV ayrıca hesaplanmıştır) tutarında hakediş ödenmektedir. İşveren tarafından kesilmesi gereken gelir/kurumlar vergisi stopajı kaç TL'dir?`,
        opts, ans,
        steps: [
          `1. Genel yıllara yaygın inşaat hakediş stopaj oranı %5'tir ve KDV HARİÇ tutar üzerinden hesaplanır.`,
          `2. Stopaj = ${CALC_UTILS.tl(hakedis)} × %5 = ${CALC_UTILS.tl(stopaj)}`
        ],
        tip: "Stopaj KDV hariç hakedişten %5 hesaplanır (eski %3 tuzağına ve KDV dahil matrah tuzağına düşme!).",
        lawRef: "GVK m.94/3 · 3491 sayılı CBK"
      };
    }
  },
  {
    template_id: "tpl_kdv_tevkifat", knowledge_id: "k15_ch6_kdv_tevkifat", ch: 6,
    title: "Yapım İşleri KDV Tevkifatı (4/10) ve Net Ödeme", standardRef: "KDV GUT (I/C-2.1.3.2.1)",
    generate() {
      const hakedis = CALC_UTILS.pick([1000000, 2000000, 2500000, 5000000]);
      const kdv = hakedis * RATES_1015_2026.kdvGenel;
      const tevkifat = kdv * RATES_1015_2026.kdvTevkifatYapimOrani;
      const stopaj = hakedis * RATES_1015_2026.yillaraYayginStopajGenel;
      const netPay = hakedis + (kdv - tevkifat) - stopaj;
      const { opts, ans } = CALC_UTILS.buildOptions(netPay, [hakedis + kdv - stopaj, hakedis + (kdv * 0.7) - stopaj, hakedis + kdv - tevkifat, hakedis - stopaj], CALC_UTILS.tl);
      return {
        q: `Bir kamu kurumuna yapılan yıllara yaygın yapım işinde KDV hariç ${CALC_UTILS.tl(hakedis)} hakediş düzenlenmiştir. %20 KDV, 4/10 KDV tevkifatı ve %5 gelir/kurumlar stopajı uygulandığında müteahhidin banka hesabına ödenecek net tutar kaç TL'dir?`,
        opts, ans,
        steps: [
          `1. Hesaplanan KDV (%20) = ${CALC_UTILS.tl(kdv)} → Alıcı Tevkifatı (4/10) = ${CALC_UTILS.tl(tevkifat)} → Satıcıya KDV (6/10) = ${CALC_UTILS.tl(kdv - tevkifat)}`,
          `2. Hakediş Stopajı (%5) = ${CALC_UTILS.tl(stopaj)}`,
          `3. Net Ödeme = ${CALC_UTILS.tl(hakedis)} + ${CALC_UTILS.tl(kdv - tevkifat)} − ${CALC_UTILS.tl(stopaj)} = ${CALC_UTILS.tl(netPay)}`
        ],
        tip: "Net Ödeme = Hakediş + (KDV × 6/10) − (Hakediş × %5).",
        lawRef: "KDV GUT (601 Kodu 4/10) · GVK m.94/3"
      };
    }
  },
  {
    template_id: "tpl_sgk_asgari", knowledge_id: "k15_ch7_asgari_iscilik", ch: 7,
    title: "SGK Özel Bina Asgari İşçilik (%25 Eksiltmeli)", standardRef: "5510 sayılı Kanun m.85",
    generate() {
      const area = CALC_UTILS.pick([1000, 1500, 2000, 2500]);
      const unitCost = CALC_UTILS.pick([8000, 10000, 12000]);
      const rawRate = CALC_UTILS.pick([0.08, 0.09, 0.12]);
      const totalCost = area * unitCost;
      const effRate = rawRate * (1 - RATES_1015_2026.sgkOnDegerlendirmeEksiltme);
      const reqPek = totalCost * effRate;
      const { opts, ans } = CALC_UTILS.buildOptions(reqPek, [totalCost * rawRate, totalCost * rawRate * 0.25, reqPek * 0.375, totalCost * (rawRate - 0.02)], CALC_UTILS.tl);
      return {
        q: `Toplam inşaat alanı ${area.toLocaleString("tr-TR")} m², yapı yaklaşık birim maliyeti ${CALC_UTILS.tl(unitCost)}/m² ve asgari işçilik oranı ${CALC_UTILS.pct(rawRate * 100)} olan özel bina inşaatında SGK ünitece (%25 eksiltmeli) ön değerlendirmede bildirilmesi gereken asgari PEK tutarı kaç TL'dir?`,
        opts, ans,
        steps: [
          `1. İnşaat Maliyeti = ${area} m² × ${CALC_UTILS.tl(unitCost)} = ${CALC_UTILS.tl(totalCost)}`,
          `2. Ünite Eksiltmeli Oran = ${CALC_UTILS.pct(rawRate * 100)} × 0,75 = ${CALC_UTILS.pct(effRate * 100)}`,
          `3. Gerekli PEK = ${CALC_UTILS.tl(totalCost)} × ${CALC_UTILS.pct(effRate * 100)} = ${CALC_UTILS.tl(reqPek)}`
        ],
        tip: "Ünitece ön değerlendirmede orana %25 eksiltme (× 0,75) uygulanır; müfettiş incelemesinde eksiltme yapılmaz.",
        lawRef: "5510 sayılı SSGSSK m.85"
      };
    }
  },
  {
    template_id: "tpl_sgk_fark_prim", knowledge_id: "k15_ch7_fark_prim", ch: 7,
    title: "SGK Eksik İşçilik (Fark PEK) ve Fark Primi", standardRef: "5510 sayılı Kanun m.85",
    generate() {
      const reqPek = CALC_UTILS.pick([800000, 1000000, 1200000, 1500000]);
      const declared = reqPek - CALC_UTILS.pick([200000, 300000, 400000]);
      const diffPek = reqPek - declared;
      const primRate = 0.375;
      const farkPrim = diffPek * primRate;
      const { opts, ans } = CALC_UTILS.buildOptions(farkPrim, [diffPek, reqPek * primRate, declared * primRate, diffPek * 0.25], CALC_UTILS.tl);
      return {
        q: `Bir özel bina inşaatında bildirilmesi gereken asgari PEK tutarı ${CALC_UTILS.tl(reqPek)}, işverence SGK'ya bildirilen PEK toplamı ise ${CALC_UTILS.tl(declared)}'dir. Prim oranı %37,5 olduğuna göre ilişiksizlik belgesi için ödenmesi gereken fark işçilik primi kaç TL'dir?`,
        opts, ans,
        steps: [
          `1. Eksik İşçilik (Fark PEK) = ${CALC_UTILS.tl(reqPek)} − ${CALC_UTILS.tl(declared)} = ${CALC_UTILS.tl(diffPek)}`,
          `2. Fark İşçilik Primi = ${CALC_UTILS.tl(diffPek)} × %37,5 = ${CALC_UTILS.tl(farkPrim)}`
        ],
        tip: "Fark PEK matrahtır; ödenecek prim tutarı Fark PEK × Prim Oranı ile bulunur.",
        lawRef: "5510 sayılı SSGSSK m.85"
      };
    }
  },
  {
    template_id: "tpl_tms23_specific", knowledge_id: "k15_ch8_tms23_spesifik", ch: 8,
    title: "TMS 23 Spesifik Borçlanma Maliyeti Aktifleştirme", standardRef: "TMS 23 m.12",
    generate() {
      const loan = CALC_UTILS.pick([10000000, 15000000, 20000000]);
      const rate = CALC_UTILS.pick([0.20, 0.24, 0.30]);
      const months = CALC_UTILS.pick([6, 9, 12]);
      const interest = loan * rate * (months / 12);
      const tempIncome = CALC_UTILS.pick([150000, 250000, 400000]);
      const cap = interest - tempIncome;
      const { opts, ans } = CALC_UTILS.buildOptions(cap, [interest, interest + tempIncome, loan * rate, cap * 0.5], CALC_UTILS.tl);
      return {
        q: `Özellikli bir gayrimenkul inşası için özel olarak kullanılan ${CALC_UTILS.tl(loan)} tutarındaki ve yıllık ${CALC_UTILS.pct(rate * 100)} faizli kredi ${months} ay boyunca inşaat sürecinde kullanılmıştır. Kullanılmayan kredi kısmının geçici mevduatından ${CALC_UTILS.tl(tempIncome)} faiz geliri elde edildiğine göre TMS 23 uyarınca aktifleştirilecek borçlanma maliyeti kaç TL'dir?`,
        opts, ans,
        steps: [
          `1. Dönem Faiz Gideri = ${CALC_UTILS.tl(loan)} × ${CALC_UTILS.pct(rate * 100)} × (${months}/12) = ${CALC_UTILS.tl(interest)}`,
          `2. TMS 23 m.12: Spesifik krediden elde edilen geçici yatırım geliri düşülür: ${CALC_UTILS.tl(interest)} − ${CALC_UTILS.tl(tempIncome)} = ${CALC_UTILS.tl(cap)}`
        ],
        tip: "Spesifik borçlanmada geçici yatırım geliri aktifleştirilen borçlanma maliyetinden MUTLAKA düşülür.",
        lawRef: "TMS 23 m.12"
      };
    }
  },
  {
    template_id: "tpl_tfrs15_poc", knowledge_id: "k15_ch8_tfrs15_poc", ch: 8,
    title: "TFRS 15 Tamamlanma Oranı Hasılat ve Brüt Kâr", standardRef: "TFRS 15 m.35, m.39",
    generate() {
      const contract = CALC_UTILS.pick([20000000, 30000000, 40000000]);
      const estCost = contract * 0.80;
      const pct = CALC_UTILS.pick([0.25, 0.35, 0.40, 0.60]);
      const incurred = estCost * pct;
      const revenue = contract * pct;
      const profit = revenue - incurred;
      const { opts, ans } = CALC_UTILS.buildOptions(profit, [revenue, contract - estCost, incurred, profit * 1.5], CALC_UTILS.tl);
      return {
        q: `TFRS 15 kapsamında zamana yayılı hasılat kriterlerini sağlayan bir inşaat taahhüt sözleşmesinin bedeli ${CALC_UTILS.tl(contract)}, tahmini toplam maliyeti ${CALC_UTILS.tl(estCost)}'dir. 1. yılda fiilen ${CALC_UTILS.tl(incurred)} maliyetine katlanıldığına göre 1. yıl finansal tablolarına yansıtılacak brüt kâr kaç TL'dir?`,
        opts, ans,
        steps: [
          `1. Tamamlanma Oranı = ${CALC_UTILS.tl(incurred)} / ${CALC_UTILS.tl(estCost)} = ${CALC_UTILS.pct(pct * 100)}`,
          `2. 1. Yıl Hasılatı = ${CALC_UTILS.tl(contract)} × ${CALC_UTILS.pct(pct * 100)} = ${CALC_UTILS.tl(revenue)}`,
          `3. 1. Yıl Brüt Kârı = ${CALC_UTILS.tl(revenue)} − ${CALC_UTILS.tl(incurred)} = ${CALC_UTILS.tl(profit)}`
        ],
        tip: "Tamamlanma oranı = Katlanılan Kümülatif Maliyet / Tahmini Toplam Maliyet.",
        lawRef: "TFRS 15 m.35–45"
      };
    }
  },
  {
    template_id: "tpl_tms36_imp", knowledge_id: "k15_ch8_tms36_gkt", ch: 8,
    title: "TMS 36 Değer Düşüklüğü Zararı", standardRef: "TMS 36 m.18, m.59",
    generate() {
      const nbv = CALC_UTILS.pick([6000000, 8000000, 10000000]);
      const fvLessCost = nbv - CALC_UTILS.pick([1200000, 1500000]);
      const viu = nbv - CALC_UTILS.pick([600000, 800000]);
      const recov = Math.max(fvLessCost, viu);
      const loss = nbv - recov;
      const { opts, ans } = CALC_UTILS.buildOptions(loss, [nbv - fvLessCost, recov, viu - fvLessCost, loss * 0.5], CALC_UTILS.tl);
      return {
        q: `Defter değeri ${CALC_UTILS.tl(nbv)} olan bir ticari binanın satış maliyetleri düşülmüş gerçeğe uygun değeri ${CALC_UTILS.tl(fvLessCost)}, kullanım değeri ise ${CALC_UTILS.tl(viu)}'dir. TMS 36 uyarınca ayrılması gereken değer düşüklüğü zararı kaç TL'dir?`,
        opts, ans,
        steps: [
          `1. Geri Kazanılabilir Tutar = max(GUD−Satış, Kullanım Değeri) = max(${CALC_UTILS.tl(fvLessCost)}, ${CALC_UTILS.tl(viu)}) = ${CALC_UTILS.tl(recov)}`,
          `2. Değer Düşüklüğü Zararı = Defter Değeri − GKT = ${CALC_UTILS.tl(nbv)} − ${CALC_UTILS.tl(recov)} = ${CALC_UTILS.tl(loss)}`
        ],
        tip: "Geri Kazanılabilir Tutar iki değerden YÜKSEK olanıdır (düşük olanla karıştırma!).",
        lawRef: "TMS 36 m.18, m.59"
      };
    }
  },
  {
    template_id: "tpl_tms40_fv", knowledge_id: "k15_ch8_tms40_gud", ch: 8,
    title: "TMS 40 Gerçeğe Uygun Değer Değişimi", standardRef: "TMS 40 m.35",
    generate() {
      const startFv = CALC_UTILS.pick([10000000, 12000000, 15000000]);
      const endFv = startFv + CALC_UTILS.pick([1500000, 2200000, 3000000]);
      const gain = endFv - startFv;
      const depDistractor = startFv * 0.02;
      const { opts, ans } = CALC_UTILS.buildOptions(gain, [gain - depDistractor, 0, depDistractor, gain + depDistractor], CALC_UTILS.tl);
      return {
        q: `TMS 40 Gerçeğe Uygun Değer (GUD) modelini uygulayan bir GYO'nun dönem başı GUD'u ${CALC_UTILS.tl(startFv)} olan (faydalı ömrü 50 yıl) yatırım amaçlı binasının dönem sonu GUD'u ${CALC_UTILS.tl(endFv)} olarak değerlenmiştir. Bu gayrimenkul nedeniyle dönem Kâr/Zarar tablosuna yansıyacak net gelir kaç TL'dir?`,
        opts, ans,
        steps: [
          `1. TMS 40 GUD modelinde AMORTİSMAN AYRILMAZ (50 yıl bilgisi çeldiricidir).`,
          `2. GUD Artışı = ${CALC_UTILS.tl(endFv)} − ${CALC_UTILS.tl(startFv)} = ${CALC_UTILS.tl(gain)} (doğrudan Kâr/Zarar'a gelir yazılır).`
        ],
        tip: "TMS 40 GUD modelinde amortisman sıfırdır; değer değişiminin tamamı Kâr/Zarar'a yazılır.",
        lawRef: "TMS 40 m.33–35"
      };
    }
  },
  {
    template_id: "tpl_tms16_reval_imp", knowledge_id: "k15_ch8_tms16_iptal", ch: 8,
    title: "TMS 16 Yeniden Değerleme & Önceki Değer Düşüklüğü İptali", standardRef: "TMS 16 m.39",
    generate() {
      const nbv = CALC_UTILS.pick([4000000, 5000000, 6000000]);
      const prevLoss = CALC_UTILS.pick([400000, 600000, 800000]);
      const newFv = nbv + prevLoss + CALC_UTILS.pick([500000, 700000, 1000000]);
      const totalUp = newFv - nbv;
      const toOci = totalUp - prevLoss;
      const { opts, ans } = CALC_UTILS.buildOptions(toOci, [totalUp, prevLoss, totalUp + prevLoss, 0], CALC_UTILS.tl);
      return {
        q: `TMS 16 Yeniden Değerleme Modelini uygulayan bir işletmenin defter değeri ${CALC_UTILS.tl(nbv)} olan arsası için önceki yılda Kâr/Zarar tablosuna ${CALC_UTILS.tl(prevLoss)} değer düşüklüğü zararı yazılmıştır. Cari yılda arsanın gerçeğe uygun değeri ${CALC_UTILS.tl(newFv)} olduğuna göre Özkaynaklara (Yeniden Değerleme Artışı / OCI) kaydedilecek tutar kaç TL'dir?`,
        opts, ans,
        steps: [
          `1. Toplam Değer Artışı = ${CALC_UTILS.tl(newFv)} − ${CALC_UTILS.tl(nbv)} = ${CALC_UTILS.tl(totalUp)}`,
          `2. Önceki Kâr/Zarar düşüşünü iptal eden ${CALC_UTILS.tl(prevLoss)} Kâr/Zarar'a (gelir) yazılır.`,
          `3. Aşan kısım Özkaynaklara (OCI) yazılır: ${CALC_UTILS.tl(totalUp)} − ${CALC_UTILS.tl(prevLoss)} = ${CALC_UTILS.tl(toOci)}`
        ],
        tip: "Önceki değer düşüklüğünü geri alan kısım Kâr/Zarar'a, onu aşan artış Özkaynaklara (OCI) yazılır!",
        lawRef: "TMS 16 m.39"
      };
    }
  },
  {
    template_id: "tpl_tms16_to_40", knowledge_id: "k15_ch8_tms16_40_gecis", ch: 8,
    title: "TMS 16 → TMS 40 (GUD) Kullanım Değişikliği", standardRef: "TMS 40 m.61–62",
    generate() {
      const nbv = CALC_UTILS.pick([8000000, 10000000, 12000000]);
      const fv = nbv + CALC_UTILS.pick([2000000, 3000000, 4000000]);
      const diff = fv - nbv;
      const { opts, ans } = CALC_UTILS.buildOptions(diff, [0, diff * 0.5, nbv, fv], CALC_UTILS.tl);
      return {
        q: `Kendi idari binası (TMS 16) olarak kullandığı ve defter değeri ${CALC_UTILS.tl(nbv)} olan gayrimenkulü boşaltıp kiraya vererek GUD modelindeki Yatırım Amaçlı Gayrimenkule (TMS 40) dönüştüren işletmede, geçiş tarihindeki GUD ${CALC_UTILS.tl(fv)}'dir. Bu geçişte Özkaynaklarda (Diğer Kapsamlı Gelir — OCI) muhasebeleştirilecek tutar kaç TL'dir?`,
        opts, ans,
        steps: [
          `1. TMS 40 m.61–62 uyarınca TMS 16'dan GUD'lu TMS 40'a geçişte pozitif fark TMS 16 yeniden değerleme gibi Özkaynaklara (OCI) yazılır.`,
          `2. OCI Artışı = ${CALC_UTILS.tl(fv)} − ${CALC_UTILS.tl(nbv)} = ${CALC_UTILS.tl(diff)}`
        ],
        tip: "TMS 16 → TMS 40 (GUD) pozitif fark = OCI | TMS 2 → TMS 40 (GUD) fark = Kâr/Zarar!",
        lawRef: "TMS 40 m.61–62"
      };
    }
  },
  {
    template_id: "tpl_arsa_karsiligi", knowledge_id: "k15_ch4_arsa_maliyet", ch: 4,
    title: "Arsa Karşılığı İnşaat Müteahhit Birim Maliyeti", standardRef: "VUK m.267, m.275",
    generate() {
      const totalUnits = CALC_UTILS.pick([20, 24, 30]);
      const ownerUnits = totalUnits / 2;
      const builderUnits = totalUnits - ownerUnits;
      const costPerBuilt = CALC_UTILS.pick([1500000, 2000000, 2500000]);
      const totalCost = totalUnits * costPerBuilt;
      const builderUnitCost = totalCost / builderUnits;
      const { opts, ans } = CALC_UTILS.buildOptions(builderUnitCost, [costPerBuilt, totalCost / ownerUnits * 0.75, builderUnitCost * 1.25, costPerBuilt * 1.5], CALC_UTILS.tl);
      return {
        q: `Arsa karşılığı inşaat sözleşmesine göre toplam ${totalUnits} eşit nitelikli daire inşa edilmiş ve toplam inşaat maliyeti ${CALC_UTILS.tl(totalCost)} olmuştur. Dairelerin ${ownerUnits} adedi arsa sahibine teslim edildiğine göre müteahhide kalan 1 dairenin arsa payı dahil birim maliyeti kaç TL'dir?`,
        opts, ans,
        steps: [
          `1. Arsa sahibine teslim edilen ${ownerUnits} dairenin maliyeti, müteahhidin arsa maliyetini oluşturur.`,
          `2. Toplam inşaat maliyeti müteahhide kalan ${builderUnits} daireye bölünür: ${CALC_UTILS.tl(totalCost)} / ${builderUnits} = ${CALC_UTILS.tl(builderUnitCost)}`
        ],
        tip: "Müteahhidin birim maliyeti = Toplam İnşaat Maliyeti / Müteahhide Kalan Daire Sayısı.",
        lawRef: "VUK m.267, m.275"
      };
    }
  },
  {
    template_id: "tpl_tfrs16_rou", knowledge_id: "k15_ch8_tfrs16_rou", ch: 8,
    title: "TFRS 16 Kullanım Hakkı Varlığı İlk Ölçümü", standardRef: "TFRS 16 m.24",
    generate() {
      const liab = CALC_UTILS.pick([1000000, 1500000, 2000000, 2500000]);
      const prepay = CALC_UTILS.pick([100000, 200000]);
      const direct = CALC_UTILS.pick([40000, 60000, 80000]);
      const incentive = CALC_UTILS.pick([20000, 30000, 50000]);
      const rou = liab + prepay + direct - incentive;
      const { opts, ans } = CALC_UTILS.buildOptions(rou, [liab + prepay + direct + incentive, liab + prepay - incentive, liab + direct, liab], CALC_UTILS.tl);
      return {
        q: `TFRS 16 uyarınca bir ofis binası kiralayan kiracı işletmenin başlangıçta ölçtüğü kira yükümlülüğü ${CALC_UTILS.tl(liab)}, peşin ödenen kira ${CALC_UTILS.tl(prepay)}, başlangıç doğrudan maliyetleri ${CALC_UTILS.tl(direct)} ve kiraya verenden alınan kiralama teşviki ${CALC_UTILS.tl(incentive)}'dir. Kullanım Hakkı Varlığının başlangıç maliyeti kaç TL'dir?`,
        opts, ans,
        steps: [
          `1. TFRS 16 m.24: Kullanım Hakkı Varlığı = Kira Yükümlülüğü + Peşin Kiralar + Başlangıç Doğrudan Maliyetleri − Alınan Teşvikler`,
          `2. ${CALC_UTILS.tl(liab)} + ${CALC_UTILS.tl(prepay)} + ${CALC_UTILS.tl(direct)} − ${CALC_UTILS.tl(incentive)} = ${CALC_UTILS.tl(rou)}`
        ],
        tip: "Alınan kiralama teşvikleri Kullanım Hakkı Varlığı maliyetinden DÜŞÜLÜR!",
        lawRef: "TFRS 16 m.24"
      };
    }
  }
];
