// SPL 1019 Akıllı Sınav Hazırlık Platformu — Modüler Uygulama Motoru
// Tüm veri localStorage'da saklanır; mevcut spl_1019_study_state_v1 verisi korunur.

const QUESTIONS = [...QUESTIONS_LEGACY, ...QUESTIONS_PILOT].filter(q => q.verifyStatus === "verified");
const STORAGE_KEY = "spl_1019_study_state_v1";
const LETTERS = ["A", "B", "C", "D", "E"];
const DIFF_LABELS = { kolay: "Kolay", orta: "Orta", zor: "Zor" };

const STUDY_MODES = [
  { id: "all", label: "Genel Tekrar", desc: "Tüm doğrulanmış sorular" },
  { id: "chapter", label: "Konu Bazlı", desc: "Seçili bölüm soruları" },
  { id: "page_range", label: "Sayfa Aralığı", desc: "SPL PDF sayfa aralığı" },
  { id: "mistakes", label: "Yanlış Konular", desc: "Hata yaptığın soru ve konular" },
  { id: "due_sr", label: "Akıllı Tekrar (Varyasyon)", desc: "1-3-7 gün vadesi gelen kavramlar" },
  { id: "sure", label: "Süre & Zamanaşımı", desc: "Gün, ay ve yıl süreleri" },
  { id: "oran", label: "Oran & Çoğunluk", desc: "Yüzde, nisap ve pay oranları" },
  { id: "merci", label: "Yetkili Kurumlar", desc: "Onay ve karar mercileri" },
  { id: "istisna", label: "İstisna & Olumsuz", desc: "İstisnalar ve 'değildir' kökleri" },
  { id: "zor", label: "Zor Sorular", desc: "Yüksek zorluk düzeyi" },
  { id: "past_pattern", label: "Geçmiş Sınav Tarzı", desc: "Finansed 2017–2022 analizinden özgün" }
];

function todayStr() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function defaultState() {
  return {
    qStats: {},
    qSR: {},
    errorLogs: [],
    fcStats: {},
    examHistory: [],
    streak: { count: 0, lastDate: null },
    dailyXP: { date: todayStr(), xp: 0, goal: 50 },
    examDate: EXAM_RULES.examDate,
    theme: "system",
    chapterPages: {},
    readChapters: {},
    candidateNotes: []
  };
}

let state = loadState();
function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    return { ...defaultState(), ...parsed };
  } catch (e) {
    return defaultState();
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {}
  updateHeaderAndBadges();
}

function daysUntilExam() {
  const target = new Date((state.examDate || EXAM_RULES.examDate) + "T09:00:00");
  const now = new Date();
  return Math.max(0, Math.ceil((target - now) / 86400000));
}

function applyTheme() {
  const root = document.documentElement;
  if (state.theme === "dark") root.setAttribute("data-theme", "dark");
  else if (state.theme === "light") root.setAttribute("data-theme", "light");
  else root.removeAttribute("data-theme");
  const btn = document.getElementById("theme-toggle-btn");
  if (btn) {
    const labels = { system: "Tema: Oto", light: "Tema: Açık", dark: "Tema: Koyu" };
    btn.textContent = labels[state.theme] || "Tema";
  }
}

function cycleTheme() {
  const order = ["system", "light", "dark"];
  state.theme = order[(order.indexOf(state.theme) + 1) % order.length];
  applyTheme();
  saveState();
}

function addXP(amount) {
  const today = todayStr();
  if (state.dailyXP.date !== today) {
    state.dailyXP = { date: today, xp: 0, goal: state.dailyXP.goal || 50 };
  }
  state.dailyXP.xp += amount;
  if (state.streak.lastDate !== today) {
    if (!state.streak.lastDate) {
      state.streak.count = 1;
    } else {
      const prev = new Date(state.streak.lastDate + "T00:00:00");
      const curr = new Date(today + "T00:00:00");
      const diffDays = Math.round((curr - prev) / 86400000);
      state.streak.count = diffDays === 1 ? state.streak.count + 1 : 1;
    }
    state.streak.lastDate = today;
  }
  saveState();
}

function getQStat(qid) {
  if (!state.qStats[qid]) {
    state.qStats[qid] = { attempts: 0, correct: 0, wrongStreak: 0, lastResult: null, lastConf: null, highConfWrong: 0, lastAt: 0 };
  }
  return state.qStats[qid];
}

function inferErrorCategory(q) {
  if (!q) return "bilgi";
  if (q.type === "hesaplama") return "hesap";
  if (q.type === "sure" || q.type === "oran") return "sure_oran";
  if (q.type === "istisna") return "istisna";
  if (q.type === "olumsuz") return "kok";
  if (q.type === "karsilastirma") return "kavram";
  return "bilgi";
}

function scheduleQuestionSR(qid, isCorrect) {
  const now = Date.now();
  const remDays = daysUntilExam();
  // 1 gün -> 3 gün -> 7 gün; sınav 10 günden azsa aralıklar dinamik sıkıştırılır
  const scale = remDays <= 5 ? 0.4 : remDays <= 14 ? 0.65 : 1;
  const baseIntervals = [1, 3, 7];
  const prev = state.qSR[qid] || { stage: 0, nextDue: 0, lastCorrect: false };
  if (!isCorrect) {
    const days = Math.max(0.5, baseIntervals[0] * scale);
    state.qSR[qid] = { stage: 0, nextDue: now + days * 86400000, lastCorrect: false };
  } else {
    const nextStage = Math.min(2, prev.lastCorrect ? prev.stage + 1 : 1);
    const days = Math.max(1, Math.round(baseIntervals[nextStage] * scale));
    state.qSR[qid] = { stage: nextStage, nextDue: now + days * 86400000, lastCorrect: true };
  }
}

function recordAnswer(qid, isCorrect, confidence) {
  const s = getQStat(qid);
  s.attempts += 1;
  s.lastResult = isCorrect;
  s.lastConf = confidence || "orta";
  s.lastAt = Date.now();
  if (isCorrect) {
    s.correct += 1;
    s.wrongStreak = 0;
  } else {
    s.wrongStreak += 1;
    if (confidence === "emin") s.highConfWrong += 1;
    const q = QUESTIONS.find(x => x.id === qid);
    if (q) {
      state.errorLogs.push({
        id: "err_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
        qid: q.id,
        ch: q.ch,
        groupId: q.groupId,
        cat: inferErrorCategory(q),
        confirmed: false,
        ts: Date.now()
      });
      if (state.errorLogs.length > 500) state.errorLogs = state.errorLogs.slice(-500);
    }
  }
  scheduleQuestionSR(qid, isCorrect);
  addXP(isCorrect ? 5 : 2);
}

function updateLastErrorCategory(qid, cat) {
  for (let i = state.errorLogs.length - 1; i >= 0; i--) {
    if (state.errorLogs[i].qid === qid) {
      state.errorLogs[i].cat = cat;
      state.errorLogs[i].confirmed = true;
      break;
    }
  }
  saveState();
  if (currentTab === "practice") renderPracticeView();
}

function getDueSRQuestions() {
  const now = Date.now();
  const dueGroups = new Set();
  const dueDirect = [];
  for (const [qid, sr] of Object.entries(state.qSR || {})) {
    if (sr.nextDue && sr.nextDue <= now) {
      const q = QUESTIONS.find(x => x.id === qid);
      if (q) {
        dueDirect.push(q);
        if (q.groupId) dueGroups.add(q.groupId);
      }
    }
  }
  // Akıllı varyasyon: Aynı kavram grubundaki (groupId) FARKLI bir soruyu öne çıkar!
  const picked = [];
  const used = new Set();
  for (const dq of dueDirect) {
    const variations = QUESTIONS.filter(x => x.groupId === dq.groupId && x.id !== dq.id && !used.has(x.id));
    if (variations.length > 0) {
      // En az çözülen varyasyonu seç
      variations.sort((a, b) => getQStat(a.id).attempts - getQStat(b.id).attempts);
      picked.push({ ...variations[0], _isVariationOf: dq.id });
      used.add(variations[0].id);
    } else if (!used.has(dq.id)) {
      picked.push(dq);
      used.add(dq.id);
    }
  }
  return picked;
}

function getFCStat(fid) {
  if (!state.fcStats[fid]) {
    state.fcStats[fid] = { ease: 2.5, interval: 0, reps: 0, due: 0 };
  }
  return state.fcStats[fid];
}

function rateFlashcard(fid, quality) {
  const s = getFCStat(fid);
  const now = Date.now();
  const remDays = daysUntilExam();
  const scale = remDays <= 10 ? 0.6 : 1;
  if (quality === 0) {
    s.reps = 0;
    s.interval = 0;
    s.ease = Math.max(1.3, s.ease - 0.2);
    s.due = now + 5 * 60 * 1000;
  } else {
    if (s.reps === 0) s.interval = 1;
    else if (s.reps === 1) s.interval = Math.max(1, Math.round(3 * scale));
    else {
      const mult = quality === 1 ? 1.2 : quality === 2 ? s.ease : s.ease * 1.3;
      s.interval = Math.max(1, Math.round(s.interval * mult * scale));
    }
    s.reps += 1;
    if (quality === 1) s.ease = Math.max(1.3, s.ease - 0.15);
    if (quality === 3) s.ease = Math.min(3.0, s.ease + 0.15);
    s.due = now + s.interval * 86400000;
  }
  addXP(3);
}

function getDueFlashcards(chapterFilter) {
  const now = Date.now();
  return FLASHCARDS.filter(c => {
    if (chapterFilter && chapterFilter !== "all" && c.ch !== Number(chapterFilter)) return false;
    const s = getFCStat(c.id);
    return s.due <= now;
  });
}

function getMistakeQuestions() {
  return QUESTIONS.filter(q => {
    const s = state.qStats[q.id];
    return s && s.attempts > 0 && (s.lastResult === false || s.wrongStreak > 0);
  });
}

function getHighConfWrongQuestions() {
  return QUESTIONS.filter(q => {
    const s = state.qStats[q.id];
    return s && s.highConfWrong > 0;
  });
}

function computeChapterMastery(chId) {
  const qs = QUESTIONS.filter(q => q.ch === chId);
  let attempted = 0, correctTotal = 0, attemptsTotal = 0, mastered = 0;
  for (const q of qs) {
    const s = state.qStats[q.id];
    if (s && s.attempts > 0) {
      attempted++;
      correctTotal += s.correct;
      attemptsTotal += s.attempts;
      if (s.lastResult === true && s.correct / s.attempts >= 0.65) mastered++;
    }
  }
  const acc = attemptsTotal > 0 ? Math.round((correctTotal / attemptsTotal) * 100) : 0;
  const pct = qs.length > 0 ? Math.round((mastered / qs.length) * 100) : 0;
  return { total: qs.length, attempted, mastered, acc, pct };
}

function computeReadinessBreakdown() {
  // 1. Konu kapsamı (40%)
  let weightedCov = 0, totalWeight = 0;
  let totalCorrect = 0, totalAttempts = 0;
  for (const ch of CHAPTERS) {
    const m = computeChapterMastery(ch.id);
    weightedCov += (m.total ? (m.attempted / m.total) * 100 : 0) * ch.weight;
    totalWeight += ch.weight;
  }
  const coverageScore = totalWeight ? Math.round(weightedCov / totalWeight) : 0;

  // 2. Varyasyon ve soru başarısı (35%)
  const groupPerf = {};
  for (const q of QUESTIONS) {
    const s = state.qStats[q.id];
    if (s && s.attempts > 0) {
      totalCorrect += s.correct;
      totalAttempts += s.attempts;
      const g = q.groupId || q.id;
      if (!groupPerf[g]) groupPerf[g] = { c: 0, a: 0 };
      groupPerf[g].c += s.correct;
      groupPerf[g].a += s.attempts;
    }
  }
  const overallAcc = totalAttempts ? Math.round((totalCorrect / totalAttempts) * 100) : 0;
  const groupKeys = Object.keys(groupPerf);
  const variationScore = groupKeys.length
    ? Math.round((groupKeys.filter(k => groupPerf[k].c / groupPerf[k].a >= 0.7).length / groupKeys.length) * 100)
    : 0;

  // 3. Son deneme performansı (25%)
  const recentExams = (state.examHistory || []).slice(0, 3);
  const examScore = recentExams.length
    ? Math.round(recentExams.reduce((s, e) => s + e.score, 0) / recentExams.length)
    : overallAcc;

  const composite = totalAttempts === 0
    ? 0
    : Math.round(coverageScore * 0.4 + ((overallAcc + variationScore) / 2) * 0.35 + examScore * 0.25);

  return { composite, coverageScore, variationScore, overallAcc, examScore, totalAttempts };
}

function getChapterPageRange(chId) {
  const custom = state.chapterPages && state.chapterPages[chId];
  if (custom && custom.start && custom.end) return { start: Number(custom.start), end: Number(custom.end), calibrated: true };
  return { start: null, end: null, calibrated: false };
}

function getReadPagesSummary() {
  let readChaptersCount = 0;
  let readPagesCount = 0;
  let totalCalibratedPages = 0;
  for (const ch of CHAPTERS) {
    const p = getChapterPageRange(ch.id);
    if (p.calibrated) totalCalibratedPages += Math.max(0, p.end - p.start + 1);
    if (state.readChapters && state.readChapters[ch.id]) {
      readChaptersCount++;
      if (p.calibrated) readPagesCount += Math.max(0, p.end - p.start + 1);
    }
  }
  return {
    readChaptersCount,
    curriculumPct: Math.round((readChaptersCount / CHAPTERS.length) * 100),
    readPagesCount,
    totalCalibratedPages
  };
}

function esc(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function updateHeaderAndBadges() {
  const today = todayStr();
  const xp = state.dailyXP.date === today ? state.dailyXP.xp : 0;
  document.getElementById("hdr-streak").textContent = state.streak.count;
  document.getElementById("hdr-xp").textContent = `${xp}/${state.dailyXP.goal || 50}`;
  document.getElementById("hdr-qcount").textContent = QUESTIONS.length;

  const rem = daysUntilExam();
  const cd = document.getElementById("hdr-countdown");
  if (cd) cd.textContent = rem > 0 ? `Sınava ${rem} gün (18 Ara 2026)` : "Sınav Günü!";

  const dueCount = getDueFlashcards("all").length + getDueSRQuestions().length;
  const dueBadge = document.getElementById("nav-due-badge");
  dueBadge.textContent = dueCount;
  dueBadge.classList.toggle("hidden", dueCount === 0);

  const mistakeCount = getMistakeQuestions().length;
  const mBadge = document.getElementById("nav-mistakes-badge");
  mBadge.textContent = mistakeCount;
  mBadge.classList.toggle("hidden", mistakeCount === 0);
}

let currentTab = "dashboard";
function switchTab(tab) {
  currentTab = tab;
  document.querySelectorAll(".view-section").forEach(s => s.classList.add("hidden"));
  const target = document.getElementById("view-" + tab);
  if (target) target.classList.remove("hidden");
  document.querySelectorAll(".tab-btn").forEach(b => {
    b.classList.toggle("active", b.dataset.tab === tab);
  });
  if (tab === "dashboard") renderDashboard();
  else if (tab === "exam") renderExamView();
  else if (tab === "practice") renderPracticeView();
  else if (tab === "flashcards") renderFlashcardsView();
  else if (tab === "traps") renderTrapsView();
  else if (tab === "notes") renderNotesView();
  else if (tab === "sources") renderSourcesView();
}

// ==================== 1. GELİŞMİŞ PERFORMANS PANELİ (DASHBOARD) ====================
function renderExamTrendSVG(history) {
  if (!history || history.length === 0) {
    return `<div class="h-28 flex items-center justify-center text-xs text-[var(--muted-foreground)] bg-[var(--content)] rounded-lg border border-dashed border-[var(--border)]">Henüz deneme çözülmedi. İlk 25 soruluk e-LS denemeni başlat.</div>`;
  }
  const items = history.slice(0, 8).reverse();
  const w = 360, h = 110, padX = 24, padY = 16;
  const step = items.length > 1 ? (w - padX * 2) / (items.length - 1) : 0;
  const yFor = s => h - padY - (Math.min(100, Math.max(0, s)) / 100) * (h - padY * 2);
  const pts = items.map((e, i) => `${padX + i * step},${yFor(e.score)}`).join(" ");
  return `
    <svg viewBox="0 0 ${w} ${h}" class="w-full h-28 overflow-visible">
      <line x1="${padX}" y1="${yFor(60)}" x2="${w - padX}" y2="${yFor(60)}" stroke="var(--success)" stroke-dasharray="3 3" stroke-width="1" opacity="0.6" />
      <text x="${w - padX + 3}" y="${yFor(60) + 3}" font-size="9" fill="var(--success)">60</text>
      <line x1="${padX}" y1="${yFor(50)}" x2="${w - padX}" y2="${yFor(50)}" stroke="var(--warning)" stroke-dasharray="3 3" stroke-width="1" opacity="0.6" />
      <text x="${w - padX + 3}" y="${yFor(50) + 3}" font-size="9" fill="var(--warning)">50</text>
      ${items.length > 1 ? `<polyline fill="none" stroke="var(--primary)" stroke-width="2" points="${pts}" />` : ""}
      ${items.map((e, i) => {
        const cx = padX + i * step, cy = yFor(e.score);
        return `<circle cx="${cx}" cy="${cy}" r="3.5" fill="var(--primary)" />
                <text x="${cx}" y="${cy - 7}" text-anchor="middle" font-size="9" font-weight="700" fill="var(--foreground)">${e.score}</text>`;
      }).join("")}
    </svg>
  `;
}

function renderDashboard() {
  const rb = computeReadinessBreakdown();
  const mistakes = getMistakeQuestions().length;
  const dueSR = getDueSRQuestions().length;
  const dueCards = getDueFlashcards("all").length;
  const solvedUnique = QUESTIONS.filter(q => state.qStats[q.id] && state.qStats[q.id].attempts > 0).length;
  const readSum = getReadPagesSummary();
  const remDays = daysUntilExam();
  const today = todayStr();
  const todayXP = state.dailyXP.date === today ? state.dailyXP.xp : 0;
  const xpPct = Math.min(100, Math.round((todayXP / (state.dailyXP.goal || 50)) * 100));

  const weakChapters = CHAPTERS
    .map(c => ({ ...c, m: computeChapterMastery(c.id) }))
    .sort((a, b) => (a.m.pct - b.m.pct) || (b.weight - a.weight))
    .slice(0, 4);

  // Error category distribution
  const errCounts = {};
  for (const e of (state.errorLogs || [])) errCounts[e.cat] = (errCounts[e.cat] || 0) + 1;
  const topErrors = ERROR_CATEGORIES
    .map(c => ({ ...c, count: errCounts[c.id] || 0 }))
    .filter(c => c.count > 0)
    .sort((a, b) => b.count - a.count);

  const el = document.getElementById("view-dashboard");
  el.innerHTML = `
    <!-- Top Swiss KPI Strip -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
      <div class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-4 space-y-1.5">
        <div class="flex items-center justify-between text-[11px] uppercase tracking-wider text-[var(--muted-foreground)] font-semibold">
          <span>Hazır Olma Tahmini</span>
          <span class="text-[var(--primary)]">Sınava ${remDays} gün</span>
        </div>
        <div class="text-3xl font-extrabold tracking-tight">${rb.composite}<span class="text-sm font-normal text-[var(--muted-foreground)]">/100</span></div>
        <div class="text-[11px] text-[var(--muted-foreground)]">Kapsam %${rb.coverageScore} • Varyasyon %${rb.variationScore} • Deneme ${rb.examScore}</div>
        <p class="text-[10px] text-[var(--muted-foreground)] pt-1 border-t border-[var(--border)]">Tahmini çalışma göstergesidir; resmî sınav sonucu garantisi değildir.</p>
      </div>

      <div class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-4 space-y-1.5">
        <div class="flex items-center justify-between text-[11px] uppercase tracking-wider text-[var(--muted-foreground)] font-semibold">
          <span>Genel Başarı &amp; Banka</span>
          <span class="text-[var(--success)]">${QUESTIONS.length} Doğrulanmış</span>
        </div>
        <div class="text-3xl font-extrabold tracking-tight">%${rb.overallAcc}</div>
        <div class="text-xs text-[var(--muted-foreground)]">${solvedUnique}/${QUESTIONS.length} özgün soru çözüldü (${rb.totalAttempts} deneme)</div>
        <div class="w-full h-1.5 bg-[var(--content)] rounded-full overflow-hidden">
          <div class="h-full bg-[var(--primary)]" style="width:${Math.round((solvedUnique / QUESTIONS.length) * 100)}%"></div>
        </div>
      </div>

      <div class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-4 space-y-1.5">
        <div class="flex items-center justify-between text-[11px] uppercase tracking-wider text-[var(--muted-foreground)] font-semibold">
          <span>Okunan SPL &amp; Müfredat</span>
          <span>${readSum.readChaptersCount}/17 Bölüm</span>
        </div>
        <div class="text-3xl font-extrabold tracking-tight">%${readSum.curriculumPct}</div>
        <div class="text-xs text-[var(--muted-foreground)]">
          ${readSum.totalCalibratedPages > 0 ? `${readSum.readPagesCount}/${readSum.totalCalibratedPages} kalibre SPL sayfası` : "Sayfa takibi için Cep Notları'ndan PDF sayfalarını gir"}
        </div>
        <button onclick="switchTab('notes')" class="text-[11px] font-semibold text-[var(--primary)] hover:underline">Okunan bölümleri işaretle →</button>
      </div>

      <div class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-4 space-y-1.5">
        <div class="flex items-center justify-between text-[11px] uppercase tracking-wider text-[var(--muted-foreground)] font-semibold">
          <span>Günlük Hedef &amp; Tekrar</span>
          <span>${todayXP}/${state.dailyXP.goal || 50} XP</span>
        </div>
        <div class="text-3xl font-extrabold tracking-tight">${dueSR + dueCards}<span class="text-sm font-normal text-[var(--muted-foreground)]"> bekleyen</span></div>
        <div class="text-xs text-[var(--muted-foreground)]">${dueSR} soru varyasyonu • ${dueCards} kart • ${mistakes} aktif yanlış</div>
        <div class="w-full h-1.5 bg-[var(--content)] rounded-full overflow-hidden">
          <div class="h-full bg-[var(--success)]" style="width:${xpPct}%"></div>
        </div>
      </div>
    </div>

    <!-- Quick Action Bar -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
      <button onclick="startNewExam(); switchTab('exam');" class="text-left p-3.5 rounded-xl bg-[var(--foreground)] text-[var(--card)] hover:opacity-90 transition">
        <div class="text-xs font-bold">25 Soruluk e-LS Denemesi</div>
        <div class="text-[11px] opacity-80 mt-0.5">45 dk • Baraj 50 / Ort. 60</div>
      </button>
      <button onclick="openPracticeMode('page_range')" class="text-left p-3.5 rounded-xl bg-[var(--card)] border border-[var(--border)] hover:border-[var(--primary)] transition">
        <div class="text-xs font-bold">Sayfa Bazlı Test Oluştur</div>
        <div class="text-[11px] text-[var(--muted-foreground)] mt-0.5">Okuduğun SPL sayfalarından test</div>
      </button>
      <button onclick="openPracticeMode('due_sr')" class="text-left p-3.5 rounded-xl bg-[var(--card)] border border-[var(--border)] hover:border-[var(--primary)] transition">
        <div class="text-xs font-bold">Akıllı Tekrar (${dueSR} Varyasyon)</div>
        <div class="text-[11px] text-[var(--muted-foreground)] mt-0.5">1-3-7 gün dinamik tekrar</div>
      </button>
      <button onclick="openPracticeMode('past_pattern')" class="text-left p-3.5 rounded-xl bg-[var(--card)] border border-[var(--border)] hover:border-[var(--primary)] transition">
        <div class="text-xs font-bold">Geçmiş Sınav Tarzı</div>
        <div class="text-[11px] text-[var(--muted-foreground)] mt-0.5">Finansed 2017–2022 analizli</div>
      </button>
    </div>

    <!-- Analytics 2-Column Grid -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <!-- Deneme Puan Trendi -->
      <div class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-4 space-y-3">
        <div class="flex items-center justify-between">
          <h2 class="text-sm font-bold">Son Denemelerde Puan Değişimi</h2>
          <span class="text-[11px] text-[var(--muted-foreground)]">Baraj: 50 • Ort: 60</span>
        </div>
        ${renderExamTrendSVG(state.examHistory)}
      </div>

      <!-- Yanlış Analizi & Karıştırılan Kavramlar -->
      <div class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-4 space-y-3">
        <div class="flex items-center justify-between">
          <h2 class="text-sm font-bold">Yanlış Analizi (6 Kategori)</h2>
          <span class="text-[11px] text-[var(--muted-foreground)]">${(state.errorLogs || []).length} kayıt</span>
        </div>
        ${topErrors.length === 0 ? `
          <div class="h-28 flex items-center justify-center text-xs text-[var(--muted-foreground)] bg-[var(--content)] rounded-lg border border-dashed border-[var(--border)]">
            Soru çözdükçe hata nedenlerin (bilgi, kavram, süre/oran, istisna, kök, hesap) burada sınıflandırılır.
          </div>
        ` : `
          <div class="space-y-2">
            ${topErrors.map(e => {
              const pct = Math.round((e.count / state.errorLogs.length) * 100);
              return `
                <div>
                  <div class="flex justify-between text-xs mb-0.5">
                    <span class="font-medium">${e.label}</span>
                    <span class="text-[var(--muted-foreground)]">${e.count} (%${pct})</span>
                  </div>
                  <div class="w-full h-1.5 bg-[var(--content)] rounded-full overflow-hidden">
                    <div class="h-full bg-[var(--error)]" style="width:${pct}%"></div>
                  </div>
                </div>
              `;
            }).join("")}
          </div>
        `}
      </div>
    </div>

    <!-- Zayıf Konular & 17 Bölüm Matrisi -->
    <div class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-4 space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 class="text-sm font-bold">17 Resmî SPL Bölümü — Konu Bazlı Başarı</h2>
          <p class="text-[11px] text-[var(--muted-foreground)]">Öncelikli çalışman gereken zayıf konular: ${weakChapters.map(w => w.short).join(" • ")}</p>
        </div>
        <span class="text-[11px] text-[var(--muted-foreground)]">Bölüme tıkla → Konu Testi</span>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
        ${CHAPTERS.map(ch => {
          const m = computeChapterMastery(ch.id);
          const barColor = m.pct >= 70 ? "bg-[var(--success)]" : m.pct >= 40 ? "bg-[var(--warning)]" : "bg-[var(--primary)]";
          const isRead = state.readChapters && state.readChapters[ch.id];
          return `
            <button onclick="openChapterPractice(${ch.id})" class="text-left p-3 rounded-lg border border-[var(--border)] bg-[var(--content)]/60 hover:border-[var(--primary)] transition space-y-1.5">
              <div class="flex items-center justify-between gap-2">
                <span class="text-xs font-bold truncate">${ch.splCode} ${esc(ch.short)}</span>
                <span class="text-[11px] font-semibold shrink-0">${m.attempted > 0 ? "%" + m.acc : "—"}</span>
              </div>
              <div class="w-full h-1.5 bg-[var(--border)] rounded-full overflow-hidden">
                <div class="h-full ${barColor}" style="width:${m.pct}%"></div>
              </div>
              <div class="flex justify-between text-[11px] text-[var(--muted-foreground)]">
                <span>${m.attempted}/${m.total} soru</span>
                <span>${isRead ? "Okundu" : "Ağırlık %" + ch.weight}</span>
              </div>
            </button>
          `;
        }).join("")}
      </div>
    </div>
  `;
}

// ==================== 2. RESMÎ e-LS DENEME SİMÜLASYONU (25 SORU / 45 DK) ====================
let examSession = null;
let examTimerHandle = null;

function generateWeightedExamQuestions() {
  const picked = [];
  const used = new Set();
  const shuffle = arr => arr.slice().sort(() => Math.random() - 0.5);
  for (const ch of CHAPTERS) {
    const pool = shuffle(QUESTIONS.filter(q => q.ch === ch.id));
    if (pool.length > 0) {
      picked.push(pool[0]);
      used.add(pool[0].id);
    }
  }
  const heavyChapters = [3, 3, 2, 1, 5, 8, 12, 15, 14, 11];
  for (const chId of heavyChapters) {
    if (picked.length >= EXAM_RULES.questionCount) break;
    const pool = shuffle(QUESTIONS.filter(q => q.ch === chId && !used.has(q.id)));
    if (pool.length > 0) {
      picked.push(pool[0]);
      used.add(pool[0].id);
    }
  }
  return shuffle(picked);
}

function startNewExam() {
  stopExamTimer();
  const qs = generateWeightedExamQuestions();
  examSession = {
    questions: qs,
    answers: Array(qs.length).fill(null),
    eliminated: Array.from({ length: qs.length }, () => new Set()),
    flagged: Array(qs.length).fill(false),
    confidence: Array(qs.length).fill("orta"),
    idx: 0,
    startTime: Date.now(),
    remainingSec: EXAM_RULES.durationMinutes * 60,
    finished: false,
    result: null
  };
  examTimerHandle = setInterval(() => {
    if (!examSession || examSession.finished) return;
    examSession.remainingSec--;
    const tEl = document.getElementById("exam-timer-val");
    if (tEl) tEl.textContent = formatSec(examSession.remainingSec);
    if (examSession.remainingSec <= 0) finishExam();
  }, 1000);
  renderExamView();
}

function stopExamTimer() {
  if (examTimerHandle) { clearInterval(examTimerHandle); examTimerHandle = null; }
}

function formatSec(sec) {
  const m = Math.floor(Math.max(0, sec) / 60);
  const s = Math.max(0, sec) % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function finishExam() {
  if (!examSession || examSession.finished) return;
  stopExamTimer();
  examSession.finished = true;
  const elapsed = Math.min(EXAM_RULES.durationMinutes * 60, Math.round((Date.now() - examSession.startTime) / 1000));
  let correct = 0, highConfWrong = 0;
  examSession.questions.forEach((q, i) => {
    const a = examSession.answers[i];
    const isRight = a === q.ans;
    if (isRight) correct++;
    else if (a !== null && examSession.confidence[i] === "emin") highConfWrong++;
    if (a !== null) recordAnswer(q.id, isRight, examSession.confidence[i]);
  });
  const score = correct * EXAM_RULES.pointsPerQuestion;
  const res = {
    date: new Date().toLocaleDateString("tr-TR"),
    correct,
    total: examSession.questions.length,
    score,
    elapsedSec: elapsed,
    highConfWrong
  };
  examSession.result = res;
  state.examHistory.unshift(res);
  if (state.examHistory.length > 30) state.examHistory = state.examHistory.slice(0, 30);
  saveState();
  renderExamView();
}

function renderExamView() {
  const el = document.getElementById("view-exam");
  if (!examSession) {
    el.innerHTML = `
      <div class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-6 max-w-2xl mx-auto space-y-4">
        <div>
          <span class="text-[11px] font-semibold uppercase tracking-wider text-[var(--primary)]">Resmî SPL e-LS Kuralları (Doğrulandı)</span>
          <h2 class="text-lg font-bold mt-1">SPL 1019 Gayrimenkul Mevzuatı Deneme Sınavı</h2>
          <p class="text-xs text-[var(--muted-foreground)] mt-1">17 resmî SPL bölümünün tamamından ağırlıklı 25 özgün soru • MKT: 30.06.2026</p>
        </div>
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center">
          <div class="p-3 rounded-lg bg-[var(--content)] border border-[var(--border)]"><div class="text-lg font-bold">25</div><div class="text-[11px] text-[var(--muted-foreground)]">Soru (4 puan)</div></div>
          <div class="p-3 rounded-lg bg-[var(--content)] border border-[var(--border)]"><div class="text-lg font-bold">45 dk</div><div class="text-[11px] text-[var(--muted-foreground)]">Süre</div></div>
          <div class="p-3 rounded-lg bg-[var(--content)] border border-[var(--border)]"><div class="text-lg font-bold">50 / 60</div><div class="text-[11px] text-[var(--muted-foreground)]">Baraj / Ort.</div></div>
          <div class="p-3 rounded-lg bg-[var(--content)] border border-[var(--border)]"><div class="text-lg font-bold">Yok</div><div class="text-[11px] text-[var(--muted-foreground)]">Yanlış Götürmez</div></div>
        </div>
        <button onclick="startNewExam()" class="w-full py-2.5 rounded-lg bg-[var(--foreground)] text-[var(--card)] font-bold text-sm hover:opacity-90 transition">
          25 Soruluk Denemeyi Başlat
        </button>
      </div>
    `;
    return;
  }

  if (examSession.finished) {
    const r = examSession.result;
    const statusLabel = r.score >= 60 ? "Lisans Ortalaması Üstü (≥60)" : r.score >= 50 ? "Ders Barajını Geçti (50–59)" : "Baraj Altı (<50)";
    const statusColor = r.score >= 60 ? "text-[var(--success)]" : r.score >= 50 ? "text-[var(--warning)]" : "text-[var(--error)]";
    el.innerHTML = `
      <div class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-5 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-4">
          <div>
            <div class="text-xs font-semibold ${statusColor}">${statusLabel}</div>
            <h2 class="text-2xl font-extrabold">${r.score} Puan <span class="text-sm font-normal text-[var(--muted-foreground)]">(${r.correct}/${r.total} Doğru • ${formatSec(r.elapsedSec)})</span></h2>
          </div>
          <button onclick="startNewExam()" class="px-4 py-2 rounded-lg bg-[var(--foreground)] text-[var(--card)] text-xs font-bold">Yeni Deneme Başlat</button>
        </div>
        <div class="space-y-3">
          ${examSession.questions.map((q, i) => {
            const a = examSession.answers[i];
            const ok = a === q.ans;
            return `
              <div class="p-3.5 rounded-xl border ${ok ? "border-[var(--success)]/40" : "border-[var(--error)]/50"} bg-[var(--content)]/50 space-y-1.5">
                <div class="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                  <span class="font-bold">${i + 1}. Soru • ${esc(CHAPTERS.find(c => c.id === q.ch)?.short || "")} • ${esc(q.lawRef)}</span>
                  <span class="font-bold ${ok ? "text-[var(--success)]" : "text-[var(--error)]"}">${ok ? "Doğru" : a === null ? "Boş" : "Yanlış (" + LETTERS[a] + ")"} • Doğru: ${LETTERS[q.ans]}</span>
                </div>
                <p class="text-xs font-medium whitespace-pre-line">${esc(q.q)}</p>
                <p class="text-xs text-[var(--muted-foreground)]"><strong>Çözüm:</strong> ${esc(q.exp)}</p>
              </div>
            `;
          }).join("")}
        </div>
      </div>
    `;
    return;
  }

  const i = examSession.idx;
  const q = examSession.questions[i];
  const ch = CHAPTERS.find(c => c.id === q.ch);
  const answeredCount = examSession.answers.filter(a => a !== null).length;

  el.innerHTML = `
    <div class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-3.5 flex flex-wrap items-center justify-between gap-2">
      <div class="text-xs font-semibold">Soru ${i + 1} / ${examSession.questions.length} <span class="text-[var(--muted-foreground)] font-normal">• ${answeredCount} yanıtlandı</span></div>
      <div class="flex items-center gap-2">
        <span class="px-2.5 py-1 rounded-lg bg-[var(--content)] border border-[var(--border)] text-xs font-mono font-bold" id="exam-timer-val">${formatSec(examSession.remainingSec)}</span>
        <button onclick="if(confirm('Sınavı bitirmek istiyor musun?')) finishExam()" class="px-3 py-1 rounded-lg bg-[var(--error)] text-white text-xs font-bold">Sınavı Bitir</button>
      </div>
    </div>

    <div class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-5 space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[var(--muted-foreground)]">
        <span>${ch ? ch.splCode + " " + esc(ch.short) : ""} • ${esc(QUESTION_TYPE_META[q.type]?.label || q.type)}</span>
        <button onclick="toggleExamFlag()" class="px-2 py-0.5 rounded border ${examSession.flagged[i] ? "border-[var(--warning)] text-[var(--warning)] font-bold" : "border-[var(--border)]"}">${examSession.flagged[i] ? "Bayraklı (F)" : "Bayrakla (F)"}</button>
      </div>
      <p class="text-sm font-medium whitespace-pre-line leading-relaxed">${esc(q.q)}</p>
      <div class="space-y-2">
        ${q.opts.map((opt, oi) => {
          const isSel = examSession.answers[i] === oi;
          const isElim = examSession.eliminated[i].has(oi);
          return `
            <div class="flex items-stretch gap-1.5 ${isElim ? "opt-eliminated" : ""}">
              <button onclick="selectExamOption(${oi})" class="flex-1 text-left p-3 rounded-lg border border-[var(--border)] hover:border-[var(--primary)] transition flex items-start gap-2.5 ${isSel ? "opt-selected" : "bg-[var(--content)]/40"}">
                <span class="w-6 h-6 rounded border border-[var(--border)] bg-[var(--card)] flex items-center justify-center text-xs font-bold shrink-0">${LETTERS[oi]}</span>
                <span class="opt-text text-xs sm:text-sm">${esc(opt)}</span>
              </button>
              <button onclick="toggleExamEliminate(${oi})" title="Şıkkı ele" class="px-2 rounded-lg border border-[var(--border)] bg-[var(--content)] text-[11px] text-[var(--muted-foreground)] hover:text-[var(--error)]">✕</button>
            </div>
          `;
        }).join("")}
      </div>
      <div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[var(--border)]">
        <button onclick="navExam(-1)" ${i === 0 ? "disabled" : ""} class="px-3 py-1.5 rounded-lg border border-[var(--border)] text-xs font-semibold disabled:opacity-40">← Önceki</button>
        <div class="flex items-center gap-1 text-[11px]">
          <span class="text-[var(--muted-foreground)] mr-1">Güven:</span>
          ${["tahmin", "orta", "emin"].map(c => `<button onclick="setExamConf('${c}')" class="px-2 py-1 rounded border ${examSession.confidence[i] === c ? "border-[var(--primary)] text-[var(--primary)] font-bold" : "border-[var(--border)]"}">${c === "tahmin" ? "Tahmin" : c === "orta" ? "Orta" : "Emin"}</button>`).join("")}
        </div>
        <button onclick="navExam(1)" class="px-3 py-1.5 rounded-lg bg-[var(--foreground)] text-[var(--card)] text-xs font-semibold">${i === examSession.questions.length - 1 ? "Sınavı Bitir" : "Sonraki →"}</button>
      </div>
    </div>

    <div class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-3 flex flex-wrap gap-1.5">
      ${examSession.questions.map((_, qi) => {
        const ans = examSession.answers[qi] !== null;
        const flg = examSession.flagged[qi];
        const cur = qi === i;
        let cls = "bg-[var(--content)] border-[var(--border)]";
        if (cur) cls = "bg-[var(--foreground)] text-[var(--card)] border-[var(--foreground)]";
        else if (flg) cls = "bg-[var(--warning)]/20 border-[var(--warning)] text-[var(--warning)]";
        else if (ans) cls = "bg-[var(--primary)]/15 border-[var(--primary)] text-[var(--primary)]";
        return `<button onclick="examSession.idx=${qi}; renderExamView();" class="w-8 h-8 rounded border text-xs font-bold ${cls}">${qi + 1}</button>`;
      }).join("")}
    </div>
  `;
}

function selectExamOption(oi) { examSession.answers[examSession.idx] = oi; renderExamView(); }
function toggleExamEliminate(oi) {
  const set = examSession.eliminated[examSession.idx];
  if (set.has(oi)) set.delete(oi); else set.add(oi);
  renderExamView();
}
function toggleExamFlag() { examSession.flagged[examSession.idx] = !examSession.flagged[examSession.idx]; renderExamView(); }
function setExamConf(c) { examSession.confidence[examSession.idx] = c; renderExamView(); }
function navExam(delta) {
  if (!examSession) return;
  const next = examSession.idx + delta;
  if (next >= examSession.questions.length) {
    if (confirm("Son sorudasın. Sınavı bitirip puanını görmek ister misin?")) finishExam();
    return;
  }
  if (next >= 0) { examSession.idx = next; renderExamView(); }
}

// ==================== 3. ÇALIŞMA MODLARI & SAYFA BAZLI TEST ====================
let pState = {
  mode: "all",
  ch: "all",
  diff: "all",
  pageStart: "",
  pageEnd: "",
  limit: 20,
  idx: 0,
  selected: null,
  pool: []
};

function openPracticeMode(mode) {
  pState.mode = mode;
  pState.idx = 0;
  pState.selected = null;
  buildPracticePool();
  switchTab("practice");
}

function openChapterPractice(chId) {
  pState.mode = "chapter";
  pState.ch = String(chId);
  pState.idx = 0;
  pState.selected = null;
  buildPracticePool();
  switchTab("practice");
}

function buildPracticePool() {
  let list = [];
  if (pState.mode === "mistakes") {
    list = getMistakeQuestions();
  } else if (pState.mode === "due_sr") {
    list = getDueSRQuestions();
  } else if (pState.mode === "page_range") {
    const ps = Number(pState.pageStart);
    const pe = Number(pState.pageEnd);
    if (ps > 0 && pe >= ps) {
      const matchingChs = new Set();
      for (const ch of CHAPTERS) {
        const r = getChapterPageRange(ch.id);
        if (r.calibrated && !(r.end < ps || r.start > pe)) matchingChs.add(ch.id);
      }
      list = QUESTIONS.filter(q => (q.splPage && q.splPage >= ps && q.splPage <= pe) || matchingChs.has(q.ch));
    } else {
      list = [];
    }
  } else {
    list = QUESTIONS.filter(q => {
      if (pState.mode === "chapter" && pState.ch !== "all" && q.ch !== Number(pState.ch)) return false;
      if (pState.mode === "sure" && q.type !== "sure") return false;
      if (pState.mode === "oran" && q.type !== "oran") return false;
      if (pState.mode === "merci" && q.type !== "merci") return false;
      if (pState.mode === "istisna" && !["istisna", "olumsuz"].includes(q.type)) return false;
      if (pState.mode === "zor" && q.diff !== "zor") return false;
      if (pState.mode === "past_pattern" && !q.pastPattern) return false;
      return true;
    });
  }

  if (pState.diff !== "all") list = list.filter(q => q.diff === pState.diff);
  if (pState.mode === "page_range" && pState.limit > 0) list = list.slice(0, pState.limit);
  pState.pool = list;
  if (pState.idx >= list.length) pState.idx = 0;
  pState.selected = null;
}

function selectPracticeOption(oi) {
  if (pState.selected !== null) return;
  const q = pState.pool[pState.idx];
  if (!q) return;
  pState.selected = oi;
  recordAnswer(q.id, oi === q.ans, "orta");
  renderPracticeView();
}

function navPractice(delta) {
  if (!pState.pool.length) return;
  pState.idx = (pState.idx + delta + pState.pool.length) % pState.pool.length;
  pState.selected = null;
  renderPracticeView();
}

function renderPracticeView() {
  if (pState.pool.length === 0 && pState.mode === "all") buildPracticePool();
  const el = document.getElementById("view-practice");
  const q = pState.pool[pState.idx];
  const hasCalibratedPages = Object.values(state.chapterPages || {}).some(p => p && p.start && p.end);

  el.innerHTML = `
    <!-- 11 Özel Çalışma Modu -->
    <div class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-4 space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <h2 class="text-sm font-bold">Özel Çalışma Modları (${QUESTIONS.length} Doğrulanmış Soru)</h2>
        <div class="flex items-center gap-2 text-xs">
          <select onchange="pState.diff=this.value; buildPracticePool(); renderPracticeView();" class="px-2.5 py-1 rounded-lg border border-[var(--border)] bg-[var(--content)] text-xs">
            <option value="all" ${pState.diff === "all" ? "selected" : ""}>Tüm Zorluklar</option>
            <option value="kolay" ${pState.diff === "kolay" ? "selected" : ""}>Kolay</option>
            <option value="orta" ${pState.diff === "orta" ? "selected" : ""}>Orta</option>
            <option value="zor" ${pState.diff === "zor" ? "selected" : ""}>Zor</option>
          </select>
        </div>
      </div>

      <div class="flex flex-wrap gap-1.5">
        ${STUDY_MODES.map(m => `
          <button onclick="openPracticeMode('${m.id}')" class="px-2.5 py-1.5 rounded-lg text-xs font-medium border transition ${pState.mode === m.id ? "bg-[var(--foreground)] text-[var(--card)] border-[var(--foreground)]" : "bg-[var(--content)] border-[var(--border)] hover:border-[var(--primary)]"}">
            ${m.label}
          </button>
        `).join("")}
      </div>

      ${pState.mode === "chapter" ? `
        <div class="pt-2 border-t border-[var(--border)]">
          <select onchange="pState.ch=this.value; buildPracticePool(); renderPracticeView();" class="w-full sm:w-auto px-3 py-1.5 rounded-lg border border-[var(--border)] bg-[var(--content)] text-xs">
            <option value="all">Tüm 17 Bölüm</option>
            ${CHAPTERS.map(c => `<option value="${c.id}" ${pState.ch === String(c.id) ? "selected" : ""}>${c.splCode} ${esc(c.short)}</option>`).join("")}
          </select>
        </div>
      ` : ""}

      ${pState.mode === "page_range" ? `
        <div class="pt-2 border-t border-[var(--border)] space-y-2.5">
          ${!hasCalibratedPages ? `
            <div class="p-3 rounded-lg bg-[var(--warning)]/10 border border-[var(--warning)]/40 text-xs">
              <strong>SPL PDF Sayfa Eşleştirmesi Gerekli:</strong> Sayfa numaraları kesinlikle uydurulmamıştır. Sayfa bazlı test için önce
              <button onclick="switchTab('notes')" class="underline font-bold text-[var(--primary)]">Cep Notları &amp; Sayfalar</button> sekmesinden SPL 1019 PDF'inin bölüm başlangıç–bitiş sayfalarını girin.
            </div>
          ` : ""}
          <div class="flex flex-wrap items-end gap-2 text-xs">
            <div>
              <label class="block text-[11px] text-[var(--muted-foreground)] mb-1">Başlangıç Sayfası</label>
              <input type="number" min="1" value="${esc(pState.pageStart)}" onchange="pState.pageStart=this.value" placeholder="Örn: 42" class="w-28 px-2.5 py-1.5 rounded-lg border border-[var(--border)] bg-[var(--content)]" />
            </div>
            <div>
              <label class="block text-[11px] text-[var(--muted-foreground)] mb-1">Bitiş Sayfası</label>
              <input type="number" min="1" value="${esc(pState.pageEnd)}" onchange="pState.pageEnd=this.value" placeholder="Örn: 65" class="w-28 px-2.5 py-1.5 rounded-lg border border-[var(--border)] bg-[var(--content)]" />
            </div>
            <div>
              <label class="block text-[11px] text-[var(--muted-foreground)] mb-1">Soru Sayısı</label>
              <input type="number" min="1" max="50" value="${pState.limit}" onchange="pState.limit=Number(this.value)||20" class="w-24 px-2.5 py-1.5 rounded-lg border border-[var(--border)] bg-[var(--content)]" />
            </div>
            <button onclick="buildPracticePool(); renderPracticeView();" class="px-4 py-1.5 rounded-lg bg-[var(--primary)] text-white font-semibold">Sayfa Testini Oluştur</button>
          </div>
        </div>
      ` : ""}
    </div>

    ${!q ? `
      <div class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-8 text-center space-y-2">
        <p class="text-sm font-bold">Bu filtrede gösterilecek soru bulunamadı.</p>
        <p class="text-xs text-[var(--muted-foreground)]">
          ${pState.mode === "due_sr" ? "Şu an tekrar vadesi gelmiş kavram yok — harika! Genel Tekrar veya Geçmiş Sınav Tarzı ile devam edebilirsin." :
            pState.mode === "mistakes" ? "Aktif yanlışın bulunmuyor." :
            pState.mode === "page_range" ? "Geçerli bir sayfa aralığı girip 'Sayfa Testini Oluştur'a tıkla (ve Cep Notları sekmesinden bölüm sayfalarını kalibre ettiğinden emin ol)." :
            "Farklı bir zorluk veya çalışma modu seçebilirsin."}
        </p>
      </div>
    ` : renderQuestionCard(q)}
  `;
}

function renderQuestionCard(q) {
  const ch = CHAPTERS.find(c => c.id === q.ch);
  const pRange = getChapterPageRange(q.ch);
  const pageLabel = q.splPage ? `SPL s.${q.splPage}` : pRange.calibrated ? `SPL s.${pRange.start}–${pRange.end}` : "SPL sayfa: kalibre edilmedi";
  const answered = pState.selected !== null;
  const isRight = answered && pState.selected === q.ans;
  const lastErr = !isRight && answered ? [...(state.errorLogs || [])].reverse().find(e => e.qid === q.id) : null;

  return `
    <div class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-5 space-y-4">
      <!-- Meta Header -->
      <div class="flex flex-wrap items-center justify-between gap-2 text-[11px]">
        <div class="flex flex-wrap items-center gap-1.5">
          <span class="px-2 py-0.5 rounded bg-[var(--content)] border border-[var(--border)] font-bold">${pState.idx + 1} / ${pState.pool.length}</span>
          <span class="px-2 py-0.5 rounded bg-[var(--content)] border border-[var(--border)]">${ch ? ch.splCode + " " + esc(ch.short) : ""}</span>
          <span class="px-2 py-0.5 rounded bg-[var(--content)] border border-[var(--border)]">${esc(QUESTION_TYPE_META[q.type]?.label || q.type)}</span>
          <span class="px-2 py-0.5 rounded bg-[var(--content)] border border-[var(--border)]">${DIFF_LABELS[q.diff] || q.diff}</span>
          ${q.pastPattern ? `<span class="px-2 py-0.5 rounded bg-[var(--primary)]/10 text-[var(--primary)] font-semibold">Geçmiş Sınav Tarzı</span>` : ""}
          ${q._isVariationOf ? `<span class="px-2 py-0.5 rounded bg-[var(--warning)]/15 text-[var(--warning)] font-semibold">Kavram Varyasyonu</span>` : ""}
        </div>
        <span class="text-[var(--success)] font-semibold">Doğrulandı (${q.verifiedAt})</span>
      </div>

      <!-- Stem -->
      <p class="text-sm sm:text-[15px] font-medium whitespace-pre-line leading-relaxed">${esc(q.q)}</p>

      <!-- 5 Options -->
      <div class="space-y-2">
        ${q.opts.map((opt, oi) => {
          let cls = "bg-[var(--content)]/40 border-[var(--border)] hover:border-[var(--primary)]";
          if (answered) {
            if (oi === q.ans) cls = "opt-correct";
            else if (oi === pState.selected) cls = "opt-wrong";
            else cls = "bg-[var(--content)]/20 border-[var(--border)] opacity-70";
          }
          return `
            <button onclick="selectPracticeOption(${oi})" ${answered ? "disabled" : ""} class="w-full text-left p-3 rounded-lg border transition flex items-start gap-2.5 ${cls}">
              <span class="w-6 h-6 rounded border border-[var(--border)] bg-[var(--card)] flex items-center justify-center text-xs font-bold shrink-0">${LETTERS[oi]}</span>
              <div class="flex-1 space-y-1">
                <div class="text-xs sm:text-sm">${esc(opt)}</div>
                ${answered && oi !== q.ans && q.wrongExps && q.wrongExps[oi] ? `<div class="text-[11px] text-[var(--muted-foreground)]">↳ ${esc(q.wrongExps[oi])}</div>` : ""}
              </div>
            </button>
          `;
        }).join("")}
      </div>

      ${answered ? `
        <!-- Explanation & Sources -->
        <div class="p-4 rounded-xl border ${isRight ? "border-[var(--success)]/40 bg-[var(--success)]/5" : "border-[var(--error)]/40 bg-[var(--error)]/5"} space-y-2.5 text-xs">
          <div class="font-bold ${isRight ? "text-[var(--success)]" : "text-[var(--error)]"}">
            ${isRight ? "Doğru Yanıt!" : `Yanlış Yanıt — Doğru Seçenek: ${LETTERS[q.ans]}`}
          </div>
          <p class="leading-relaxed"><strong>Detaylı Çözüm:</strong> ${esc(q.exp)}</p>
          ${q.tip ? `<p class="text-[var(--primary)] font-medium"><strong>Sınav Notu:</strong> ${esc(q.tip)}</p>` : ""}
          ${q.conflictNote ? `<div class="p-2.5 rounded-lg bg-[var(--warning)]/15 border border-[var(--warning)]/40 text-[11px]"><strong>Mevzuat / SPL Notu Farkı:</strong> ${esc(q.conflictNote)}</div>` : ""}
          <div class="flex flex-wrap gap-x-4 gap-y-1 pt-2 border-t border-[var(--border)] text-[11px] text-[var(--muted-foreground)]">
            <span><strong>Mevzuat:</strong> ${esc(q.lawRef)}</span>
            <span><strong>Alt Konu:</strong> ${esc(q.subtopic || "—")}</span>
            <span><strong>Sayfa:</strong> ${esc(pageLabel)}</span>
            <span><strong>Kaynak:</strong> ${esc((q.sources || []).join(" • "))}</span>
          </div>

          ${!isRight && lastErr ? `
            <div class="pt-2.5 border-t border-[var(--border)] space-y-1.5">
              <div class="flex items-center justify-between text-[11px]">
                <span class="font-semibold">Yanlış Nedeni (${lastErr.confirmed ? "Doğrulandı" : "Tahmini — değiştirmek için tıkla"}):</span>
              </div>
              <div class="flex flex-wrap gap-1.5">
                ${ERROR_CATEGORIES.map(ec => `
                  <button onclick="updateLastErrorCategory('${q.id}','${ec.id}')" class="px-2 py-1 rounded border text-[11px] transition ${lastErr.cat === ec.id ? "bg-[var(--error)] text-white border-[var(--error)] font-semibold" : "bg-[var(--card)] border-[var(--border)] hover:border-[var(--primary)]"}">
                    ${ec.label}
                  </button>
                `).join("")}
              </div>
            </div>
          ` : ""}
        </div>
      ` : ""}

      <!-- Footer Navigation -->
      <div class="flex items-center justify-between pt-2 border-t border-[var(--border)]">
        <button onclick="navPractice(-1)" class="px-3 py-1.5 rounded-lg border border-[var(--border)] text-xs font-semibold">← Önceki</button>
        <span class="text-[11px] text-[var(--muted-foreground)] hidden sm:inline">Kısayol: <span class="kbd">A–E</span> / <span class="kbd">1–5</span> seç • <span class="kbd">Enter</span> sonraki</span>
        <button onclick="navPractice(1)" class="px-3.5 py-1.5 rounded-lg bg-[var(--foreground)] text-[var(--card)] text-xs font-semibold">Sonraki Soru →</button>
      </div>
    </div>
  `;
}

// ==================== 4. ARALIKLI TEKRAR (SORU VARYASYONU + FLASHCARD) ====================
let fcFilter = "all";
let fcFlipped = false;

function renderFlashcardsView() {
  const dueSR = getDueSRQuestions();
  const due = getDueFlashcards(fcFilter);
  const card = due[0];
  const el = document.getElementById("view-flashcards");

  el.innerHTML = `
    <div class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
      <div>
        <h2 class="text-sm font-bold">Akıllı Aralıklı Tekrar (1 – 3 – 7 Gün • Dinamik)</h2>
        <p class="text-xs text-[var(--muted-foreground)]">Sınava ${daysUntilExam()} gün kaldığı için tekrar aralıkları otomatik optimize edilir.</p>
      </div>
      <div class="flex items-center gap-2">
        <button onclick="openPracticeMode('due_sr')" class="px-3 py-1.5 rounded-lg bg-[var(--primary)] text-white text-xs font-semibold">
          Vadesi Gelen Soru Varyasyonları (${dueSR.length})
        </button>
        <select onchange="fcFilter=this.value; fcFlipped=false; renderFlashcardsView();" class="px-2.5 py-1.5 rounded-lg border border-[var(--border)] bg-[var(--content)] text-xs">
          <option value="all">Tüm Bölümler (${getDueFlashcards("all").length})</option>
          ${CHAPTERS.map(c => `<option value="${c.id}" ${fcFilter === String(c.id) ? "selected" : ""}>${c.splCode} ${esc(c.short)}</option>`).join("")}
        </select>
      </div>
    </div>

    ${!card ? `
      <div class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-8 text-center space-y-2">
        <p class="text-sm font-bold text-[var(--success)]">Bu filtredeki tüm tekrar kartlarını tamamladın!</p>
        <p class="text-xs text-[var(--muted-foreground)]">Toplam ${FLASHCARDS.length} bilgi kartı SM-2 algoritmasıyla takip ediliyor.</p>
      </div>
    ` : `
      <div class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-6 max-w-2xl mx-auto space-y-4">
        <div class="flex items-center justify-between text-[11px] text-[var(--muted-foreground)]">
          <span>${CHAPTERS.find(c => c.id === card.ch)?.splCode || ""} ${esc(CHAPTERS.find(c => c.id === card.ch)?.short || "")}</span>
          <span>Kalan kart: ${due.length}</span>
        </div>
        <div onclick="fcFlipped=!fcFlipped; renderFlashcardsView();" class="min-h-[160px] p-5 rounded-xl bg-[var(--content)] border border-[var(--border)] cursor-pointer flex flex-col justify-center">
          <div class="text-[11px] uppercase tracking-wider text-[var(--muted-foreground)] mb-2 font-semibold">${fcFlipped ? "CEVAP" : "KAVRAM / SORU (Tıkla)"}</div>
          <p class="text-sm sm:text-base font-medium leading-relaxed">${esc(fcFlipped ? card.a : card.q)}</p>
        </div>
        ${fcFlipped ? `
          <div class="grid grid-cols-4 gap-2 text-xs">
            <button onclick="rateFlashcard('${card.id}',0); fcFlipped=false; renderFlashcardsView();" class="py-2 rounded-lg border border-[var(--error)] text-[var(--error)] font-semibold">Tekrar (5 dk)</button>
            <button onclick="rateFlashcard('${card.id}',1); fcFlipped=false; renderFlashcardsView();" class="py-2 rounded-lg border border-[var(--warning)] text-[var(--warning)] font-semibold">Zor</button>
            <button onclick="rateFlashcard('${card.id}',2); fcFlipped=false; renderFlashcardsView();" class="py-2 rounded-lg border border-[var(--primary)] text-[var(--primary)] font-semibold">İyi</button>
            <button onclick="rateFlashcard('${card.id}',3); fcFlipped=false; renderFlashcardsView();" class="py-2 rounded-lg border border-[var(--success)] text-[var(--success)] font-semibold">Kolay</button>
          </div>
        ` : `<button onclick="fcFlipped=true; renderFlashcardsView();" class="w-full py-2 rounded-lg bg-[var(--foreground)] text-[var(--card)] text-xs font-bold">Cevabı Göster</button>`}
      </div>
    `}
  `;
}

// ==================== 5. SAYISAL TUZAKLAR ====================
let trapSearch = "";
function renderTrapsView() {
  const q = trapSearch.trim().toLowerCase();
  const list = TRAPS.filter(t => !q || (t.topic + " " + t.val + " " + t.trap).toLowerCase().includes(q));
  document.getElementById("view-traps").innerHTML = `
    <div class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-4 space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 class="text-sm font-bold">Sayısal Tuzaklar &amp; 2026 Güncel Limitler (${TRAPS.length})</h2>
          <p class="text-xs text-[var(--muted-foreground)]">Sınavda en sık karıştırılan süreler, oranlar ve 2025–2026 mevzuat değişiklikleri</p>
        </div>
        <input type="search" value="${esc(trapSearch)}" oninput="trapSearch=this.value; renderTrapsView();" placeholder="Tuzak veya kanun ara..." class="px-3 py-1.5 rounded-lg border border-[var(--border)] bg-[var(--content)] text-xs w-full sm:w-64" />
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5">
        ${list.map(t => `
          <div class="p-3.5 rounded-lg border border-[var(--border)] bg-[var(--content)]/50 space-y-1">
            <div class="flex items-center justify-between gap-2">
              <span class="text-xs font-bold">${esc(t.topic)}</span>
              <span class="px-2 py-0.5 rounded bg-[var(--primary)]/10 text-[var(--primary)] text-[11px] font-bold shrink-0">${esc(t.val)}</span>
            </div>
            <p class="text-xs text-[var(--muted-foreground)]">${esc(t.trap)}</p>
          </div>
        `).join("")}
      </div>
    </div>
  `;
}

// ==================== 6. CEP NOTLARI & SPL SAYFA KALİBRASYONU ====================
function saveChapterPageRange(chId, field, val) {
  if (!state.chapterPages) state.chapterPages = {};
  if (!state.chapterPages[chId]) state.chapterPages[chId] = { start: null, end: null };
  state.chapterPages[chId][field] = val ? Number(val) : null;
  saveState();
}

function toggleReadChapter(chId) {
  if (!state.readChapters) state.readChapters = {};
  state.readChapters[chId] = !state.readChapters[chId];
  saveState();
  renderNotesView();
}

function renderNotesView() {
  document.getElementById("view-notes").innerHTML = `
    <div class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-4 space-y-2">
      <h2 class="text-sm font-bold">17 Resmî SPL Bölümü — Cep Notları &amp; PDF Sayfa Eşleştirme</h2>
      <p class="text-xs text-[var(--muted-foreground)]">
        Sayfa numaraları kaynakta doğrulanmadan uydurulmaz. SPL 1019 çalışma notu PDF'inin İçindekiler sayfasından her bölümün başlangıç–bitiş sayfasını aşağıya girdiğinde <strong>Sayfa Bazlı Test Oluşturma</strong> ve <strong>Okunan Sayfa Takibi</strong> anında aktif olur.
      </p>
    </div>
    <div class="space-y-3">
      ${CHAPTERS.map(ch => {
        const p = getChapterPageRange(ch.id);
        const isRead = state.readChapters && state.readChapters[ch.id];
        return `
          <div class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-4 space-y-3">
            <div class="flex flex-wrap items-start justify-between gap-2 border-b border-[var(--border)] pb-2.5">
              <div>
                <div class="text-[11px] font-semibold text-[var(--primary)]">SPL ${ch.splCode} • ${esc(ch.lawRef)}</div>
                <h3 class="text-sm font-bold">${esc(ch.title)}</h3>
              </div>
              <div class="flex flex-wrap items-center gap-2 text-xs">
                <label class="flex items-center gap-1 text-[11px] text-[var(--muted-foreground)]">
                  s.
                  <input type="number" min="1" value="${p.start || ""}" onchange="saveChapterPageRange(${ch.id},'start',this.value)" placeholder="Baş" class="w-14 px-1.5 py-1 rounded border border-[var(--border)] bg-[var(--content)] text-xs text-[var(--foreground)]" />
                  –
                  <input type="number" min="1" value="${p.end || ""}" onchange="saveChapterPageRange(${ch.id},'end',this.value)" placeholder="Bit" class="w-14 px-1.5 py-1 rounded border border-[var(--border)] bg-[var(--content)] text-xs text-[var(--foreground)]" />
                </label>
                <button onclick="toggleReadChapter(${ch.id})" class="px-2.5 py-1 rounded-lg border text-[11px] font-semibold ${isRead ? "bg-[var(--success)] text-white border-[var(--success)]" : "border-[var(--border)] bg-[var(--content)]"}">
                  ${isRead ? "Okundu ✓" : "Okudum İşaretle"}
                </button>
                <button onclick="openChapterPractice(${ch.id})" class="px-2.5 py-1 rounded-lg bg-[var(--foreground)] text-[var(--card)] text-[11px] font-semibold">Test Çöz</button>
              </div>
            </div>
            <ul class="list-disc pl-5 space-y-1.5 text-xs text-[var(--foreground)]/90">
              ${ch.notes.map(n => `<li>${esc(n)}</li>`).join("")}
            </ul>
          </div>
        `;
      }).join("")}
    </div>
  `;
}

// ==================== 7. KAYNAKLAR, ÇELİŞKİLER & ADAY DENEYİMİ YÜKLEME ====================
function addCandidateExperience(ev) {
  ev.preventDefault();
  const ch = Number(document.getElementById("cand-ch").value);
  const srcType = document.getElementById("cand-type").value;
  const title = document.getElementById("cand-title").value.trim();
  const content = document.getElementById("cand-content").value.trim();
  const fileInput = document.getElementById("cand-file");
  const fileName = fileInput && fileInput.files[0] ? fileInput.files[0].name : "";
  if (!title && !content) return;
  if (!state.candidateNotes) state.candidateNotes = [];
  state.candidateNotes.unshift({
    id: "cn_" + Date.now(),
    ch,
    sourceType: srcType,
    title: title || "Aday Notu",
    content,
    fileName,
    ts: new Date().toLocaleDateString("tr-TR")
  });
  saveState();
  renderSourcesView();
}

function deleteCandidateNote(id) {
  state.candidateNotes = (state.candidateNotes || []).filter(n => n.id !== id);
  saveState();
  renderSourcesView();
}

function renderSourcesView() {
  const notes = state.candidateNotes || [];
  const freqByCh = {};
  notes.forEach(n => { freqByCh[n.ch] = (freqByCh[n.ch] || 0) + 1; });

  document.getElementById("view-sources").innerHTML = `
    <!-- Kaynak Hiyerarşisi -->
    <div class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-4 space-y-3">
      <h2 class="text-sm font-bold">4 Katmanlı Kaynak Güvenilirlik Hiyerarşisi</h2>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
        ${SOURCE_HIERARCHY.map(h => `
          <div class="p-3 rounded-lg bg-[var(--content)] border border-[var(--border)] space-y-1">
            <div class="text-[11px] font-bold text-[var(--primary)]">Seviye ${h.tier} • ${h.badge}</div>
            <div class="text-xs font-bold">${esc(h.name)}</div>
            <p class="text-[11px] text-[var(--muted-foreground)]">${esc(h.role)}</p>
          </div>
        `).join("")}
      </div>
    </div>

    <!-- Mevzuat - SPL Çelişki ve 2026 Güncelleme Tablosu -->
    <div class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-4 space-y-3">
      <div>
        <h2 class="text-sm font-bold">Mevzuat – SPL Notu Farklılık ve 2026 Güncelleme Takibi</h2>
        <p class="text-xs text-[var(--muted-foreground)]">Eski kaynaklar, SPL ders notu ve güncel yürürlükteki mevzuat arasındaki kritik farklar gizlenmeden işaretlenir.</p>
      </div>
      <div class="space-y-2.5">
        ${LEGISLATION_CONFLICTS.map(c => `
          <div class="p-3.5 rounded-lg border border-[var(--warning)]/40 bg-[var(--warning)]/5 space-y-1 text-xs">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="font-bold">Bölüm ${c.chapter} • ${esc(c.title)}</span>
              <span class="text-[11px] text-[var(--muted-foreground)]">Yürürlük: ${esc(c.effectiveDate)}</span>
            </div>
            <p class="text-[var(--muted-foreground)]"><strong>Eski / Not:</strong> ${esc(c.splNoteOrOld)}</p>
            <p><strong>Güncel Mevzuat:</strong> ${esc(c.currentLaw)}</p>
            <p class="text-[var(--primary)] font-medium"><strong>Sınav Notu:</strong> ${esc(c.examGuidance)}</p>
          </div>
        `).join("")}
      </div>
    </div>

    <!-- Manuel Aday Deneyimi & Kaynak Yükleme Sistemi (Seviye 4) -->
    <div class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-4 space-y-4">
      <div>
        <span class="text-[11px] font-semibold uppercase tracking-wider text-[var(--warning)]">Seviye 4 • Yardımcı Sıklık Verisi (Doğrulanmış Sınav Sorusu Değildir)</span>
        <h2 class="text-sm font-bold mt-0.5">Aday Deneyimi, Telegram Mesajı &amp; Kaynak Yükleme</h2>
        <p class="text-xs text-[var(--muted-foreground)]">Telegram notlarını, hatırlanan sınav konularını, PDF veya ekran görüntüsü referanslarını kaydedip hangi konulardan sık soru geldiğini takip et.</p>
      </div>
      <form onsubmit="addCandidateExperience(event)" class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
        <select id="cand-ch" class="px-3 py-2 rounded-lg border border-[var(--border)] bg-[var(--content)]">
          ${CHAPTERS.map(c => `<option value="${c.id}">${c.splCode} ${esc(c.short)}</option>`).join("")}
        </select>
        <select id="cand-type" class="px-3 py-2 rounded-lg border border-[var(--border)] bg-[var(--content)]">
          <option value="Telegram Mesajı">Telegram Mesajı</option>
          <option value="Hatırlanan Sınav Konusu">Hatırlanan Sınav Konusu</option>
          <option value="PDF / Ders Notu">PDF / Ders Notu Referansı</option>
          <option value="Ekran Görüntüsü Notu">Ekran Görüntüsü Notu</option>
        </select>
        <input id="cand-title" type="text" placeholder="Kısa başlık (Örn: Aralık 2026 e-LS 6306 salt çoğunluk soruldu)" class="px-3 py-2 rounded-lg border border-[var(--border)] bg-[var(--content)] sm:col-span-2" />
        <textarea id="cand-content" rows="2" placeholder="Mesaj metni, hatırlanan kavram veya dikkat notu..." class="px-3 py-2 rounded-lg border border-[var(--border)] bg-[var(--content)] sm:col-span-2"></textarea>
        <div class="flex items-center justify-between sm:col-span-2 gap-2 flex-wrap">
          <input id="cand-file" type="file" accept=".pdf,.png,.jpg,.jpeg,.txt" class="text-[11px] text-[var(--muted-foreground)]" />
          <button type="submit" class="px-4 py-2 rounded-lg bg-[var(--foreground)] text-[var(--card)] font-bold">Deneyim Kaydet</button>
        </div>
      </form>

      ${notes.length > 0 ? `
        <div class="space-y-2 pt-2 border-t border-[var(--border)]">
          <div class="text-xs font-bold">Kaydedilen Aday Deneyimleri (${notes.length})</div>
          ${notes.map(n => `
            <div class="p-3 rounded-lg bg-[var(--content)] border border-[var(--border)] flex items-start justify-between gap-2 text-xs">
              <div class="space-y-0.5">
                <div class="flex flex-wrap items-center gap-1.5 text-[11px] text-[var(--muted-foreground)]">
                  <span class="font-bold text-[var(--foreground)]">${esc(n.title)}</span>
                  <span>• ${esc(CHAPTERS.find(c => c.id === n.ch)?.short || "")}</span>
                  <span>• ${esc(n.sourceType)}</span>
                  <span>• ${esc(n.ts)}</span>
                  ${n.fileName ? `<span>• Ek: ${esc(n.fileName)}</span>` : ""}
                </div>
                ${n.content ? `<p class="text-[var(--muted-foreground)]">${esc(n.content)}</p>` : ""}
              </div>
              <button onclick="deleteCandidateNote('${n.id}')" class="text-[11px] text-[var(--error)] shrink-0">Sil</button>
            </div>
          `).join("")}
        </div>
      ` : ""}
    </div>

    <!-- Kayıtlı Bilgi Tabanı Kaynakları -->
    <div class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-4 space-y-3">
      <h2 class="text-sm font-bold">Doğrulanmış Kaynak Envanteri (${KNOWLEDGE_SOURCES.length} Kaynak)</h2>
      <div class="overflow-x-auto">
        <table class="w-full text-left text-xs border-collapse">
          <thead>
            <tr class="border-b border-[var(--border)] text-[11px] text-[var(--muted-foreground)]">
              <th class="py-2 pr-3">Seviye</th>
              <th class="py-2 pr-3">Kaynak</th>
              <th class="py-2 pr-3">Tür</th>
              <th class="py-2 pr-3">Yayın / Erişim</th>
              <th class="py-2">Durum</th>
            </tr>
          </thead>
          <tbody>
            ${KNOWLEDGE_SOURCES.map(s => `
              <tr class="border-b border-[var(--border)]/60">
                <td class="py-2 pr-3 font-bold">S${s.tier}</td>
                <td class="py-2 pr-3"><a href="${esc(s.url)}" target="_blank" rel="noopener" class="text-[var(--primary)] hover:underline font-medium">${esc(s.title)}</a></td>
                <td class="py-2 pr-3 text-[var(--muted-foreground)]">${esc(s.type)}</td>
                <td class="py-2 pr-3 text-[var(--muted-foreground)] whitespace-nowrap">${esc(s.pubDate)} / ${esc(s.accessDate)}</td>
                <td class="py-2 text-[var(--muted-foreground)]">${esc(s.status)}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

// ==================== AYARLAR, YEDEKLEME & KLAVYE KISAYOLLARI ====================
function openSettingsModal() {
  document.getElementById("daily-goal-select").value = String(state.dailyXP.goal || 50);
  document.getElementById("exam-date-input").value = state.examDate || EXAM_RULES.examDate;
  const m = document.getElementById("settings-modal");
  m.classList.remove("hidden");
  m.classList.add("flex");
}
function closeSettingsModal() {
  const m = document.getElementById("settings-modal");
  m.classList.add("hidden");
  m.classList.remove("flex");
}
function updateDailyGoal(val) { state.dailyXP.goal = Number(val) || 50; saveState(); if (currentTab === "dashboard") renderDashboard(); }
function updateExamDate(val) { if (val) { state.examDate = val; saveState(); if (currentTab === "dashboard") renderDashboard(); } }

function exportProgress() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `spl_1019_yedek_${todayStr()}.json`;
  a.click();
}
function importProgress(ev) {
  const file = ev.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(reader.result);
      state = { ...defaultState(), ...parsed };
      applyTheme();
      saveState();
      switchTab(currentTab);
      closeSettingsModal();
      alert("Yedek başarıyla geri yüklendi.");
    } catch (e) {
      alert("Geçersiz JSON yedek dosyası.");
    }
  };
  reader.readAsText(file);
}
function resetAllProgress() {
  if (!confirm("Tüm çalışma geçmişin, yanlış kayıtların ve notların silinecek. Emin misin?")) return;
  state = defaultState();
  applyTheme();
  saveState();
  switchTab("dashboard");
  closeSettingsModal();
}

// Keyboard Shortcuts (Desktop)
document.addEventListener("keydown", e => {
  if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)) return;
  const k = e.key.toLowerCase();
  const optMap = { "1": 0, "2": 1, "3": 2, "4": 3, "5": 4, a: 0, b: 1, c: 2, d: 3, e: 4 };
  if (currentTab === "practice" && pState.pool.length > 0) {
    if (k in optMap) selectPracticeOption(optMap[k]);
    else if (e.key === "ArrowRight" || e.key === "Enter") navPractice(1);
    else if (e.key === "ArrowLeft") navPractice(-1);
  } else if (currentTab === "exam" && examSession && !examSession.finished) {
    if (k in optMap) selectExamOption(optMap[k]);
    else if (e.key === "ArrowRight" || e.key === "Enter") navExam(1);
    else if (e.key === "ArrowLeft") navExam(-1);
    else if (k === "f") toggleExamFlag();
  }
});

// Init
applyTheme();
updateHeaderAndBadges();
buildPracticePool();
renderDashboard();
