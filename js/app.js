// SPL 1019 Gayrimenkul Mevzuatı — Redesign Engine (Linear / Notion / UWorld / Swiss)
// Tüm kullanıcı verileri localStorage (spl_1019_study_state_v1) içinde otomatik korunur.

const QUESTIONS = [...QUESTIONS_LEGACY, ...QUESTIONS_PILOT].filter(q => q.verifyStatus === "verified");
const STORAGE_KEY = "spl_1019_study_state_v1";
const LETTERS = ["A", "B", "C", "D", "E"];
const DIFF_LABELS = { kolay: "Kolay", orta: "Orta", zor: "Zor" };
const GENERIC_WRONG_EXP = "Bu seçenek ilgili mevzuat hükmüyle (bkz. çözüm) çelişmektedir.";

const NAV_TITLES = {
  overview: "Genel Bakış",
  curriculum: "Müfredat",
  solve: "Soru Çöz",
  exams: "Deneme Sınavları",
  review: "Tekrar Kuyruğu",
  performance: "Performans",
  sources: "Kaynaklar",
  settings: "Ayarlar"
};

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
    candidateNotes: [],
    flaggedQuestions: {},
    reportedIssues: [],
    savedPresets: [],
    activeSession: null,
    lastCompletedExam: null
  };
}

let state = loadState();
let currentRoute = "overview";
let examTimerHandle = null;
let expandedChapters = new Set();
let uiState = {
  solveView: "builder", // "builder" | "session"
  builder: {
    scope: "all",       // "all" | "chapter" | "page_range"
    ch: "1",
    pageStart: "",
    pageEnd: "",
    count: 10,
    diff: "all",
    type: "all",
    mode: "practice"    // "practice" | "exam"
  },
  reviewTab: "queue",   // "queue" | "cards" | "traps"
  reviewGroup: "chapter", // "chapter" | "error" | "due"
  fcFilter: "all",
  fcFlipped: false,
  trapSearch: "",
  sourcesTab: "updates", // "updates" | "experience" | "inventory"
  reportOpenFor: null
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    return { ...defaultState(), ...JSON.parse(raw) };
  } catch (e) {
    return defaultState();
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {}
  updateChrome();
}

function esc(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function daysUntilExam() {
  const target = new Date((state.examDate || EXAM_RULES.examDate) + "T09:00:00");
  return Math.max(0, Math.ceil((target - new Date()) / 86400000));
}

function applyTheme() {
  const root = document.documentElement;
  if (state.theme === "dark") root.setAttribute("data-theme", "dark");
  else if (state.theme === "light") root.setAttribute("data-theme", "light");
  else root.removeAttribute("data-theme");
}

function setTheme(theme) {
  state.theme = theme;
  applyTheme();
  saveState();
  if (currentRoute === "settings") render();
}

// ==================== MOBILE DRAWER & ROUTING ====================
function openMobileMenu() {
  document.getElementById("app-sidebar").classList.add("open");
  document.getElementById("drawer-backdrop").classList.add("open");
}

function closeMobileMenu() {
  document.getElementById("app-sidebar").classList.remove("open");
  document.getElementById("drawer-backdrop").classList.remove("open");
}

function navigate(route) {
  currentRoute = route;
  closeMobileMenu();
  if (typeof window !== "undefined" && window.scrollTo) window.scrollTo(0, 0);
  if (route === "solve" && state.activeSession && !state.activeSession.finished && state.activeSession.kind !== "official_exam") {
    uiState.solveView = "session";
  }
  updateChrome();
  render();
}

function updateChrome() {
  const rem = daysUntilExam();
  const cdText = rem > 0 ? `${rem} gün` : "Bugün";
  const sbCd = document.getElementById("sb-countdown");
  const mbCd = document.getElementById("mobile-countdown");
  if (sbCd) sbCd.textContent = cdText;
  if (mbCd) mbCd.textContent = rem > 0 ? `Sınava ${rem} gün` : "Sınav Günü";

  const today = todayStr();
  const xp = state.dailyXP.date === today ? state.dailyXP.xp : 0;
  const sbXp = document.getElementById("sb-xp");
  if (sbXp) sbXp.textContent = `${xp}/${state.dailyXP.goal || 50} XP`;

  const qBadge = document.getElementById("nav-q-badge");
  if (qBadge) qBadge.textContent = QUESTIONS.length;

  const reviewCount = getReviewQueueItems().length;
  const rBadge = document.getElementById("nav-review-badge");
  if (rBadge) {
    rBadge.textContent = reviewCount;
    rBadge.classList.toggle("hidden", reviewCount === 0);
  }

  const mTitle = document.getElementById("mobile-view-title");
  if (mTitle) mTitle.textContent = NAV_TITLES[currentRoute] || "SPL 1019";

  document.querySelectorAll("[data-nav]").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.nav === currentRoute);
  });
}

// ==================== LEARNING ENGINE (STATS, SR, ERRORS) ====================
function addXP(amount) {
  const today = todayStr();
  if (state.dailyXP.date !== today) {
    state.dailyXP = { date: today, xp: 0, goal: state.dailyXP.goal || 50 };
  }
  state.dailyXP.xp += amount;
  if (state.streak.lastDate !== today) {
    if (!state.streak.lastDate) state.streak.count = 1;
    else {
      const prev = new Date(state.streak.lastDate + "T00:00:00");
      const curr = new Date(today + "T00:00:00");
      state.streak.count = Math.round((curr - prev) / 86400000) === 1 ? state.streak.count + 1 : 1;
    }
    state.streak.lastDate = today;
  }
}

function getQStat(qid) {
  if (!state.qStats[qid]) {
    state.qStats[qid] = { attempts: 0, correct: 0, wrongStreak: 0, lastResult: null, lastAt: 0 };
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
  const rem = daysUntilExam();
  const scale = rem <= 5 ? 0.4 : rem <= 14 ? 0.65 : 1;
  const intervals = [1, 3, 7];
  const prev = state.qSR[qid] || { stage: 0, nextDue: 0, lastCorrect: false };
  if (!isCorrect) {
    const days = Math.max(0.5, intervals[0] * scale);
    state.qSR[qid] = { stage: 0, nextDue: now + days * 86400000, lastCorrect: false, intervalLabel: "1 gün" };
  } else {
    const nextStage = Math.min(2, prev.lastCorrect ? prev.stage + 1 : 1);
    const days = Math.max(1, Math.round(intervals[nextStage] * scale));
    state.qSR[qid] = { stage: nextStage, nextDue: now + days * 86400000, lastCorrect: true, intervalLabel: `${days} gün` };
  }
}

function recordAnswer(qid, isCorrect) {
  const s = getQStat(qid);
  s.attempts += 1;
  s.lastResult = isCorrect;
  s.lastAt = Date.now();
  if (isCorrect) {
    s.correct += 1;
    s.wrongStreak = 0;
  } else {
    s.wrongStreak += 1;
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
      if (state.errorLogs.length > 600) state.errorLogs = state.errorLogs.slice(-600);
    }
  }
  scheduleQuestionSR(qid, isCorrect);
  addXP(isCorrect ? 5 : 2);
  saveState();
}

function updateErrorCategory(qid, cat) {
  for (let i = state.errorLogs.length - 1; i >= 0; i--) {
    if (state.errorLogs[i].qid === qid) {
      state.errorLogs[i].cat = cat;
      state.errorLogs[i].confirmed = true;
      break;
    }
  }
  saveState();
  render();
}

function getReviewQueueItems() {
  const now = Date.now();
  const items = [];
  const seen = new Set();
  for (const q of QUESTIONS) {
    const st = state.qStats[q.id];
    const sr = state.qSR[q.id];
    const isWrong = st && st.attempts > 0 && (st.lastResult === false || st.wrongStreak > 0);
    const isDue = sr && sr.nextDue && sr.nextDue <= now;
    if ((isWrong || isDue) && !seen.has(q.id)) {
      seen.add(q.id);
      const lastErr = [...(state.errorLogs || [])].reverse().find(e => e.qid === q.id);
      const errObj = ERROR_CATEGORIES.find(e => e.id === (lastErr ? lastErr.cat : inferErrorCategory(q)));
      const variations = QUESTIONS.filter(x => x.groupId === q.groupId && x.id !== q.id);
      const reason = isWrong
        ? `Son çözüm yanlış (${errObj ? errObj.label : "Bilgi eksikliği"})`
        : `Tekrar vadesi geldi (${sr.intervalLabel || "1-3-7 gün"})`;
      items.push({
        q,
        isWrong,
        isDue,
        errorCat: lastErr ? lastErr.cat : inferErrorCategory(q),
        errorLabel: errObj ? errObj.label : "Bilgi eksikliği",
        reason,
        nextDue: sr ? sr.nextDue : now,
        variationCount: variations.length,
        variationId: variations.length > 0 ? variations[0].id : null
      });
    }
  }
  return items.sort((a, b) => (b.isWrong - a.isWrong) || (a.nextDue - b.nextDue));
}

function getChapterPageRange(chId) {
  const c = state.chapterPages && state.chapterPages[chId];
  if (c && c.start && c.end) return { start: Number(c.start), end: Number(c.end), calibrated: true };
  return { start: null, end: null, calibrated: false };
}

function computeChapterStats(chId) {
  const qs = QUESTIONS.filter(q => q.ch === chId);
  let solved = 0, correct = 0, attempts = 0, mastered = 0, due = 0;
  const now = Date.now();
  for (const q of qs) {
    const s = state.qStats[q.id];
    const sr = state.qSR[q.id];
    if (s && s.attempts > 0) {
      solved++;
      correct += s.correct;
      attempts += s.attempts;
      if (s.lastResult === true && s.correct / s.attempts >= 0.7) mastered++;
      if (s.lastResult === false || (sr && sr.nextDue && sr.nextDue <= now)) due++;
    }
  }
  const acc = attempts > 0 ? Math.round((correct / attempts) * 100) : null;
  let status = "Başlanmadı";
  let statusTone = "";
  if (solved > 0) {
    if (mastered >= Math.ceil(qs.length * 0.7) && acc >= 75) { status = "Öğrenildi"; statusTone = "tag-success"; }
    else if (acc < 60) { status = "Zayıf"; statusTone = "tag-danger"; }
    else { status = "Gelişiyor"; statusTone = "tag-warning"; }
  }
  return { total: qs.length, solved, attempts, acc, mastered, due, status, statusTone };
}

function computeMetrics() {
  let uniqueSolved = 0, totalCorrect = 0, totalAnswers = 0;
  const groupPerf = {};
  for (const q of QUESTIONS) {
    const s = state.qStats[q.id];
    if (s && s.attempts > 0) {
      uniqueSolved++;
      totalCorrect += s.correct;
      totalAnswers += s.attempts;
      const g = q.groupId || q.id;
      if (!groupPerf[g]) groupPerf[g] = { c: 0, a: 0 };
      groupPerf[g].c += s.correct;
      groupPerf[g].a += s.attempts;
    }
  }
  const accuracy = totalAnswers > 0 ? Math.round((totalCorrect / totalAnswers) * 100) : 0;
  const coveragePct = Math.round((uniqueSolved / QUESTIONS.length) * 100);
  const gKeys = Object.keys(groupPerf);
  const variationPct = gKeys.length
    ? Math.round((gKeys.filter(k => groupPerf[k].c / groupPerf[k].a >= 0.7).length / gKeys.length) * 100)
    : 0;
  const recentExams = (state.examHistory || []).slice(0, 3);
  const examAvg = recentExams.length
    ? Math.round(recentExams.reduce((s, e) => s + e.score, 0) / recentExams.length)
    : null;

  // Damped readiness score (prevents 1 question from inflating readiness to 60!)
  const sampleConfidence = Math.min(1, uniqueSolved / 40);
  const rawScore = coveragePct * 0.35 + accuracy * 0.25 + variationPct * 0.2 + (examAvg !== null ? examAvg : accuracy) * 0.2;
  const readiness = Math.round(rawScore * sampleConfidence);

  const readChaptersCount = CHAPTERS.filter(c => state.readChapters && state.readChapters[c.id]).length;
  const readPct = Math.round((readChaptersCount / CHAPTERS.length) * 100);

  return { uniqueSolved, totalAnswers, accuracy, coveragePct, variationPct, examAvg, readiness, readChaptersCount, readPct };
}

// ==================== UNIFIED SESSION ENGINE (PRACTICE & EXAM) ====================
function stopExamTimer() {
  if (examTimerHandle) { clearInterval(examTimerHandle); examTimerHandle = null; }
}

function formatSec(sec) {
  const m = Math.floor(Math.max(0, sec) / 60);
  const s = Math.max(0, sec) % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function startSession(opts) {
  stopExamTimer();
  const qs = opts.questions || [];
  if (qs.length === 0) {
    alert("Seçilen kriterlere uygun soru bulunamadı. Filtreleri genişletip tekrar deneyin.");
    return;
  }
  state.activeSession = {
    id: "sess_" + Date.now(),
    title: opts.title || "Çalışma Testi",
    mode: opts.mode || "practice", // "practice" | "exam"
    kind: opts.kind || "custom",   // "custom" | "official_exam"
    qIds: qs.map(q => q.id),
    idx: 0,
    selected: Array(qs.length).fill(null),
    checked: Array(qs.length).fill(false),
    eliminated: Array.from({ length: qs.length }, () => []),
    startTime: Date.now(),
    durationSec: opts.durationSec || (opts.mode === "exam" ? EXAM_RULES.durationMinutes * 60 : null),
    remainingSec: opts.durationSec || (opts.mode === "exam" ? EXAM_RULES.durationMinutes * 60 : null),
    finished: false,
    result: null
  };
  uiState.solveView = "session";
  uiState.reportOpenFor = null;
  saveState();

  if (state.activeSession.mode === "exam" && state.activeSession.remainingSec) {
    startSessionTimer();
  }
  navigate(opts.kind === "official_exam" ? "exams" : "solve");
}

function startSessionTimer() {
  stopExamTimer();
  examTimerHandle = setInterval(() => {
    const sess = state.activeSession;
    if (!sess || sess.finished || sess.mode !== "exam" || sess.remainingSec === null) {
      stopExamTimer();
      return;
    }
    sess.remainingSec = Math.max(0, sess.remainingSec - 1);
    const el = document.getElementById("session-timer");
    if (el) el.textContent = formatSec(sess.remainingSec);
    if (sess.remainingSec <= 0) finishSession();
  }, 1000);
}

function getSessionQuestions(sess) {
  if (!sess) return [];
  return sess.qIds.map(id => QUESTIONS.find(q => q.id === id)).filter(Boolean);
}

function selectOption(oi) {
  const sess = state.activeSession;
  if (!sess || sess.finished) return;
  if (sess.mode === "practice" && sess.checked[sess.idx]) return;
  sess.selected[sess.idx] = oi;
  saveState();
  render();
}

function checkPracticeAnswer() {
  const sess = state.activeSession;
  if (!sess || sess.finished || sess.mode !== "practice") return;
  const sel = sess.selected[sess.idx];
  if (sel === null || sess.checked[sess.idx]) return;
  const q = QUESTIONS.find(x => x.id === sess.qIds[sess.idx]);
  if (!q) return;
  sess.checked[sess.idx] = true;
  recordAnswer(q.id, sel === q.ans);
  render();
}

function toggleEliminate(oi) {
  const sess = state.activeSession;
  if (!sess || sess.finished) return;
  const arr = sess.eliminated[sess.idx] || [];
  const pos = arr.indexOf(oi);
  if (pos >= 0) arr.splice(pos, 1);
  else arr.push(oi);
  sess.eliminated[sess.idx] = arr;
  saveState();
  render();
}

function toggleFlagQuestion(qid) {
  if (!state.flaggedQuestions) state.flaggedQuestions = {};
  state.flaggedQuestions[qid] = !state.flaggedQuestions[qid];
  saveState();
  render();
}

function submitIssueReport(qid) {
  const input = document.getElementById("issue-note-input");
  const note = input ? input.value.trim() : "";
  if (!state.reportedIssues) state.reportedIssues = [];
  state.reportedIssues.unshift({
    id: "rep_" + Date.now(),
    qid,
    note: note || "İnceleme talep edildi",
    date: new Date().toLocaleDateString("tr-TR")
  });
  uiState.reportOpenFor = null;
  saveState();
  render();
}

function navSession(delta) {
  const sess = state.activeSession;
  if (!sess || sess.finished) return;
  const next = sess.idx + delta;
  if (next >= 0 && next < sess.qIds.length) {
    sess.idx = next;
    uiState.reportOpenFor = null;
    saveState();
    render();
  }
}

function jumpSession(i) {
  const sess = state.activeSession;
  if (!sess || i < 0 || i >= sess.qIds.length) return;
  sess.idx = i;
  uiState.reportOpenFor = null;
  saveState();
  render();
}

function finishSession() {
  const sess = state.activeSession;
  if (!sess || sess.finished) return;
  stopExamTimer();
  sess.finished = true;
  const qs = getSessionQuestions(sess);
  let correct = 0;
  qs.forEach((q, i) => {
    const sel = sess.selected[i];
    const ok = sel === q.ans;
    if (ok) correct++;
    if (sel !== null && !sess.checked[i]) {
      sess.checked[i] = true;
      recordAnswer(q.id, ok);
    }
  });
  const elapsedSec = Math.round((Date.now() - sess.startTime) / 1000);
  const score = sess.kind === "official_exam"
    ? correct * EXAM_RULES.pointsPerQuestion
    : Math.round((correct / qs.length) * 100);

  sess.result = {
    date: new Date().toLocaleDateString("tr-TR"),
    correct,
    total: qs.length,
    score,
    elapsedSec,
    kind: sess.kind
  };

  if (sess.kind === "official_exam") {
    state.examHistory.unshift(sess.result);
    if (state.examHistory.length > 30) state.examHistory = state.examHistory.slice(0, 30);
    state.lastCompletedExam = JSON.parse(JSON.stringify(sess));
  }
  saveState();
  render();
}

function closeSessionToBuilder() {
  uiState.solveView = "builder";
  render();
}

function solveSimilarQuestion(qid) {
  const current = QUESTIONS.find(x => x.id === qid);
  if (!current) return;
  const others = QUESTIONS.filter(x => x.groupId === current.groupId && x.id !== qid);
  const pool = others.length > 0 ? others : QUESTIONS.filter(x => x.ch === current.ch && x.id !== qid);
  if (pool.length === 0) return;
  pool.sort((a, b) => getQStat(a.id).attempts - getQStat(b.id).attempts);
  startSession({
    title: `Benzer Soru — ${CHAPTERS.find(c => c.id === current.ch)?.short || ""}`,
    mode: "practice",
    kind: "custom",
    questions: pool.slice(0, 5)
  });
}

// ==================== QUICK START & TEST BUILDER ====================
function shuffle(arr) {
  return arr.slice().sort(() => Math.random() - 0.5);
}

function launchOfficialExam() {
  const picked = [];
  const used = new Set();
  for (const ch of CHAPTERS) {
    const pool = shuffle(QUESTIONS.filter(q => q.ch === ch.id));
    if (pool.length) { picked.push(pool[0]); used.add(pool[0].id); }
  }
  const heavy = [3, 3, 2, 1, 5, 8, 12, 15, 14, 11];
  for (const chId of heavy) {
    if (picked.length >= EXAM_RULES.questionCount) break;
    const pool = shuffle(QUESTIONS.filter(q => q.ch === chId && !used.has(q.id)));
    if (pool.length) { picked.push(pool[0]); used.add(pool[0].id); }
  }
  startSession({
    title: "SPL 1019 e-LS Deneme Sınavı (25 Soru)",
    mode: "exam",
    kind: "official_exam",
    questions: shuffle(picked),
    durationSec: EXAM_RULES.durationMinutes * 60
  });
}

function launchQuickPreset(presetId) {
  if (presetId === "quick10") {
    const pool = shuffle(QUESTIONS).sort((a, b) => getQStat(a.id).attempts - getQStat(b.id).attempts).slice(0, 10);
    startSession({ title: "10 Soruluk Hızlı Test", mode: "practice", questions: pool });
  } else if (presetId === "topic25") {
    const weakCh = CHAPTERS.map(c => ({ id: c.id, s: computeChapterStats(c.id) })).sort((a, b) => (a.s.acc ?? -1) - (b.s.acc ?? -1))[0];
    const chQs = QUESTIONS.filter(q => q.ch === weakCh.id);
    const rest = shuffle(QUESTIONS.filter(q => q.ch !== weakCh.id));
    startSession({ title: `25 Soruluk Konu Odaklı Test (${CHAPTERS.find(c => c.id === weakCh.id).short})`, mode: "practice", questions: [...shuffle(chQs), ...rest].slice(0, 25) });
  } else if (presetId === "mistakes") {
    const items = getReviewQueueItems();
    const qs = items.map(it => (it.variationId ? QUESTIONS.find(x => x.id === it.variationId) : it.q)).filter(Boolean);
    const unique = [...new Map(qs.map(q => [q.id, q])).values()];
    if (unique.length === 0) {
      alert("Tekrar kuyruğunda aktif yanlış veya vadesi gelmiş soru bulunmuyor.");
      return;
    }
    startSession({ title: "Yanlışlar ve Tekrar Varyasyonları", mode: "practice", questions: unique.slice(0, 20) });
  } else if (presetId === "read_pages") {
    const readChIds = new Set(CHAPTERS.filter(c => state.readChapters && state.readChapters[c.id]).map(c => c.id));
    if (readChIds.size === 0) {
      alert("Henüz okundu olarak işaretlenen bir bölüm yok. Müfredat sekmesinden okuduğun bölümleri işaretle.");
      navigate("curriculum");
      return;
    }
    const pool = shuffle(QUESTIONS.filter(q => readChIds.has(q.ch))).slice(0, 20);
    startSession({ title: "Okuduğum Bölümlerden Test", mode: "practice", questions: pool });
  } else if (presetId === "exam25") {
    launchOfficialExam();
  }
}

function launchCustomTest() {
  const b = uiState.builder;
  let pool = QUESTIONS.slice();
  let label = "Özel Test";

  if (b.scope === "chapter") {
    const chId = Number(b.ch);
    pool = pool.filter(q => q.ch === chId);
    label = CHAPTERS.find(c => c.id === chId)?.short || "Konu Testi";
  } else if (b.scope === "page_range") {
    const ps = Number(b.pageStart), pe = Number(b.pageEnd);
    if (!ps || !pe || pe < ps) {
      alert("Lütfen geçerli bir başlangıç ve bitiş sayfa numarası girin.");
      return;
    }
    const matchingChs = new Set();
    for (const c of CHAPTERS) {
      const r = getChapterPageRange(c.id);
      if (r.calibrated && !(r.end < ps || r.start > pe)) matchingChs.add(c.id);
    }
    pool = pool.filter(q => (q.splPage && q.splPage >= ps && q.splPage <= pe) || matchingChs.has(q.ch));
    label = `Sayfa ${ps}–${pe} Testi`;
  }

  if (b.diff !== "all") pool = pool.filter(q => q.diff === b.diff);
  if (b.type === "past_pattern") pool = pool.filter(q => q.pastPattern);
  else if (b.type !== "all") pool = pool.filter(q => q.type === b.type);

  const count = Math.max(1, Math.min(50, Number(b.count) || 10));
  startSession({
    title: `${label} (${Math.min(count, pool.length)} Soru)`,
    mode: b.mode,
    kind: "custom",
    questions: shuffle(pool).slice(0, count)
  });
}

function saveCurrentPreset() {
  const b = uiState.builder;
  const chName = b.scope === "chapter" ? (CHAPTERS.find(c => c.id === Number(b.ch))?.short || "") : b.scope === "page_range" ? `s.${b.pageStart}-${b.pageEnd}` : "Tüm Konular";
  const name = `${chName} • ${b.count} soru • ${b.mode === "exam" ? "Sınav" : "Pratik"}`;
  if (!state.savedPresets) state.savedPresets = [];
  state.savedPresets.unshift({ id: "pre_" + Date.now(), name, config: { ...b } });
  if (state.savedPresets.length > 6) state.savedPresets = state.savedPresets.slice(0, 6);
  saveState();
  render();
}

function runSavedPreset(id) {
  const p = (state.savedPresets || []).find(x => x.id === id);
  if (!p) return;
  uiState.builder = { ...uiState.builder, ...p.config };
  launchCustomTest();
}

function deleteSavedPreset(id) {
  state.savedPresets = (state.savedPresets || []).filter(x => x.id !== id);
  saveState();
  render();
}

function launchChapterTest(chId) {
  const ch = CHAPTERS.find(c => c.id === chId);
  const qs = shuffle(QUESTIONS.filter(q => q.ch === chId));
  startSession({ title: `${ch.splCode} ${ch.short}`, mode: "practice", questions: qs });
}

// ==================== FLASHCARDS (SM-2) ====================
function getFCStat(fid) {
  if (!state.fcStats[fid]) state.fcStats[fid] = { ease: 2.5, interval: 0, reps: 0, due: 0 };
  return state.fcStats[fid];
}

function rateFlashcard(fid, quality) {
  const s = getFCStat(fid);
  const now = Date.now();
  const scale = daysUntilExam() <= 10 ? 0.6 : 1;
  if (quality === 0) {
    s.reps = 0; s.interval = 0; s.ease = Math.max(1.3, s.ease - 0.2); s.due = now + 5 * 60000;
  } else {
    if (s.reps === 0) s.interval = 1;
    else if (s.reps === 1) s.interval = Math.max(1, Math.round(3 * scale));
    else s.interval = Math.max(1, Math.round(s.interval * (quality === 1 ? 1.2 : quality === 2 ? s.ease : s.ease * 1.3) * scale));
    s.reps += 1;
    if (quality === 1) s.ease = Math.max(1.3, s.ease - 0.15);
    if (quality === 3) s.ease = Math.min(3.0, s.ease + 0.15);
    s.due = now + s.interval * 86400000;
  }
  uiState.fcFlipped = false;
  addXP(3);
  saveState();
  render();
}

function getDueFlashcards(chFilter) {
  const now = Date.now();
  return FLASHCARDS.filter(c => {
    if (chFilter && chFilter !== "all" && c.ch !== Number(chFilter)) return false;
    return getFCStat(c.id).due <= now;
  });
}

// ==================== MAIN RENDER DISPATCHER ====================
function render() {
  const main = document.getElementById("app-main");
  if (!main) return;
  const isFocusedSession =
    (currentRoute === "solve" && uiState.solveView === "session" && state.activeSession && state.activeSession.kind !== "official_exam") ||
    (currentRoute === "exams" && state.activeSession && state.activeSession.kind === "official_exam" && !state.activeSession.finished);

  main.classList.toggle("narrow", isFocusedSession);

  if (currentRoute === "overview") main.innerHTML = renderOverview();
  else if (currentRoute === "curriculum") main.innerHTML = renderCurriculum();
  else if (currentRoute === "solve") main.innerHTML = renderSolve();
  else if (currentRoute === "exams") main.innerHTML = renderExams();
  else if (currentRoute === "review") main.innerHTML = renderReview();
  else if (currentRoute === "performance") main.innerHTML = renderPerformance();
  else if (currentRoute === "sources") main.innerHTML = renderSources();
  else if (currentRoute === "settings") main.innerHTML = renderSettings();
}

// ==================== 1. GENEL BAKIŞ (DECISION DASHBOARD) ====================
function renderOverview() {
  const m = computeMetrics();
  const rem = daysUntilExam();
  const reviewItems = getReviewQueueItems();
  const today = todayStr();
  const todayXP = state.dailyXP.date === today ? state.dailyXP.xp : 0;
  const xpGoal = state.dailyXP.goal || 50;
  const lastExam = (state.examHistory || [])[0] || null;
  const weakest = CHAPTERS.map(c => ({ c, s: computeChapterStats(c.id) }))
    .sort((a, b) => (a.s.acc ?? -1) - (b.s.acc ?? -1) || b.c.weight - a.c.weight)[0];

  // Dynamic single primary CTA
  let ctaTitle, ctaDesc, ctaLabel, ctaAction;
  const sess = state.activeSession;
  if (sess && !sess.finished) {
    ctaTitle = `Kaldığın yerden devam et: ${sess.title}`;
    ctaDesc = `${sess.idx + 1} / ${sess.qIds.length}. sorudasın. İlerlemen otomatik kaydedildi.`;
    ctaLabel = "Çalışmaya Devam Et";
    ctaAction = sess.kind === "official_exam" ? "navigate('exams')" : "uiState.solveView='session'; navigate('solve')";
  } else if (reviewItems.length > 0) {
    ctaTitle = `${reviewItems.length} soru tekrar kuyruğunda bekliyor`;
    ctaDesc = "Yanlış yaptığın kavramları farklı soru varyasyonlarıyla pekiştirerek kalıcı öğrenme sağla.";
    ctaLabel = "Tekrar Kuyruğunu Başlat";
    ctaAction = "launchQuickPreset('mistakes')";
  } else if (!lastExam) {
    ctaTitle = "Seviyeni görmek için ilk 25 soruluk e-LS denemesini çöz";
    ctaDesc = "Resmî SPL formatı: 25 soru, 45 dakika, 50 ders barajı / 60 lisans ortalaması.";
    ctaLabel = "e-LS Denemesini Başlat";
    ctaAction = "launchOfficialExam()";
  } else {
    ctaTitle = `Öncelikli konu: ${weakest.c.splCode} ${weakest.c.short}`;
    ctaDesc = `Bu bölümde ${weakest.s.solved}/${weakest.s.total} soru çözüldü${weakest.s.acc !== null ? ` (başarı %${weakest.s.acc})` : ""}.`;
    ctaLabel = "Konu Testini Başlat";
    ctaAction = `launchChapterTest(${weakest.c.id})`;
  }

  return `
    <div class="page-header">
      <div>
        <div class="page-eyebrow">SPL 1019 • MKT 30.06.2026</div>
        <h1 class="page-title">Genel Bakış</h1>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button class="btn" onclick="launchQuickPreset('quick10')">10 Soruluk Hızlı Test</button>
      </div>
    </div>

    <!-- Dynamic Next-Step Banner -->
    <div class="hero-action">
      <div>
        <h2>${esc(ctaTitle)}</h2>
        <p>${esc(ctaDesc)}</p>
      </div>
      <button class="btn btn-dark btn-lg" onclick="${ctaAction}">${ctaLabel} →</button>
    </div>

    <!-- Flat 4-Cell Metric Strip -->
    <div class="metric-strip">
      <div class="metric-cell">
        <div class="metric-label">Sınava Kalan Gün</div>
        <div class="metric-val mono">${rem}</div>
        <div class="metric-sub">18 Aralık 2026</div>
      </div>
      <div class="metric-cell">
        <div class="metric-label">Günlük Çalışma</div>
        <div class="metric-val mono">${todayXP}<span style="font-size:14px;color:var(--text-muted);font-weight:400;">/${xpGoal} XP</span></div>
        <div class="metric-sub">${state.streak.count} günlük seri</div>
      </div>
      <div class="metric-cell">
        <div class="metric-label">Tekrar Bekleyen</div>
        <div class="metric-val mono">${reviewItems.length}</div>
        <div class="metric-sub">${getDueFlashcards("all").length} bilgi kartı hazır</div>
      </div>
      <div class="metric-cell">
        <div class="metric-label">Son Deneme</div>
        <div class="metric-val mono">${lastExam ? lastExam.score + " puan" : "—"}</div>
        <div class="metric-sub">${lastExam ? `${lastExam.correct}/${lastExam.total} doğru • ${lastExam.date}` : "Henüz deneme yok"}</div>
      </div>
    </div>

    <!-- Focused 2-Column Action Area -->
    <div class="grid-2">
      <div>
        <h3 class="section-heading">
          <span>Bugünün Çalışma Görevleri</span>
          <button class="btn btn-ghost btn-sm" onclick="navigate('solve')">Tüm Modlar →</button>
        </h3>
        <div class="list-clean">
          <div class="list-row list-row-clickable" onclick="launchQuickPreset('mistakes')">
            <div>
              <div style="font-weight:500;">Yanlışları varyasyonlarla tekrar et</div>
              <div style="font-size:12px;color:var(--text-muted);">${reviewItems.length > 0 ? `${reviewItems.length} kavram tekrar bekliyor` : "Aktif yanlış bulunmuyor"}</div>
            </div>
            <span class="tag ${reviewItems.length > 0 ? "tag-danger" : "tag-success"}">${reviewItems.length > 0 ? reviewItems.length + " soru" : "Tamam"}</span>
          </div>
          <div class="list-row list-row-clickable" onclick="launchChapterTest(${weakest.c.id})">
            <div>
              <div style="font-weight:500;">En zayıf konuyu güçlendir</div>
              <div style="font-size:12px;color:var(--text-muted);">${weakest.c.splCode} ${esc(weakest.c.short)}</div>
            </div>
            <span class="tag">Test Başlat</span>
          </div>
          <div class="list-row list-row-clickable" onclick="launchOfficialExam()">
            <div>
              <div style="font-weight:500;">25 soruluk e-LS denemesi çöz</div>
              <div style="font-size:12px;color:var(--text-muted);">45 dk • Gerçek sınav temposu</div>
            </div>
            <span class="tag tag-accent">45 dk</span>
          </div>
        </div>
      </div>

      <div>
        <h3 class="section-heading">
          <span>Okuma ve Öğrenme İlerlemesi</span>
          <button class="btn btn-ghost btn-sm" onclick="navigate('curriculum')">Müfredat →</button>
        </h3>
        <div class="list-clean">
          <div class="list-row">
            <div style="flex:1;">
              <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:6px;">
                <span style="font-weight:500;">Okuma İlerlemesi (SPL Bölümleri)</span>
                <span class="mono" style="color:var(--text-muted);">${m.readChaptersCount}/17 (%${m.readPct})</span>
              </div>
              <div class="bar"><div class="bar-fill" style="width:${m.readPct}%"></div></div>
            </div>
          </div>
          <div class="list-row">
            <div style="flex:1;">
              <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:6px;">
                <span style="font-weight:500;">Soru Bankası Kapsamı</span>
                <span class="mono" style="color:var(--text-muted);">${m.uniqueSolved}/${QUESTIONS.length} (%${m.coveragePct})</span>
              </div>
              <div class="bar"><div class="bar-fill success" style="width:${m.coveragePct}%"></div></div>
            </div>
          </div>
          <div class="list-row list-row-clickable" onclick="navigate('performance')">
            <div>
              <div style="font-weight:500;">Genel Doğruluk &amp; Hazır Olma</div>
              <div style="font-size:12px;color:var(--text-muted);">Doğruluk %${m.accuracy} (${m.totalAnswers} yanıt) • Tahmini skor ${m.readiness}/100</div>
            </div>
            <span class="tag">Detay →</span>
          </div>
        </div>
      </div>
    </div>
  `;
}

// ==================== 2. SORU ÇÖZ (BUILDER + UWORLD WORKSPACE) ====================
function renderSolve() {
  if (uiState.solveView === "session" && state.activeSession && state.activeSession.kind !== "official_exam") {
    return renderSessionWorkspace(state.activeSession);
  }
  return renderTestBuilder();
}

function renderTestBuilder() {
  const b = uiState.builder;
  const presets = state.savedPresets || [];
  const hasActive = state.activeSession && !state.activeSession.finished && state.activeSession.kind !== "official_exam";

  return `
    <div class="page-header">
      <div>
        <div class="page-eyebrow">${QUESTIONS.length} Doğrulanmış Soru • 17 Bölüm</div>
        <h1 class="page-title">Soru Çöz</h1>
      </div>
      ${hasActive ? `<button class="btn btn-primary" onclick="uiState.solveView='session'; render();">Aktif Teste Dön (${state.activeSession.idx + 1}/${state.activeSession.qIds.length}) →</button>` : ""}
    </div>

    <!-- Hızlı Başlangıç (1 Tık) -->
    <div class="section-block">
      <h2 class="section-heading"><span>Hızlı Başlat</span></h2>
      <div class="preset-grid">
        <button class="preset-btn" onclick="launchQuickPreset('quick10')">
          <strong>10 Soruluk Hızlı Test</strong>
          <span>Az çözülenlerden karma</span>
        </button>
        <button class="preset-btn" onclick="launchQuickPreset('topic25')">
          <strong>25 Soruluk Konu Testi</strong>
          <span>Zayıf konuya öncelikli</span>
        </button>
        <button class="preset-btn" onclick="launchQuickPreset('mistakes')">
          <strong>Yanlışları Tekrar Et</strong>
          <span>${getReviewQueueItems().length} kuyruk / varyasyon</span>
        </button>
        <button class="preset-btn" onclick="launchQuickPreset('read_pages')">
          <strong>Okuduğum Sayfalardan</strong>
          <span>Okundu işaretli bölümler</span>
        </button>
        <button class="preset-btn" onclick="launchQuickPreset('exam25')">
          <strong>Genel Deneme (25)</strong>
          <span>45 dk • Sınav modu</span>
        </button>
      </div>
    </div>

    <!-- Özel Test Oluşturucu -->
    <div class="section-block">
      <h2 class="section-heading">
        <span>Özel Test Oluştur</span>
        <button class="btn btn-sm" onclick="saveCurrentPreset()">Ayarı Kaydet</button>
      </h2>
      <div class="surface" style="padding:20px;">
        <div class="form-grid" style="margin-bottom:16px;">
          <div>
            <label class="field-label" for="b-scope">Kapsam</label>
            <select id="b-scope" class="select" onchange="uiState.builder.scope=this.value; render();">
              <option value="all" ${b.scope === "all" ? "selected" : ""}>Tüm Konular (17 Bölüm)</option>
              <option value="chapter" ${b.scope === "chapter" ? "selected" : ""}>Belirli Konu / Bölüm</option>
              <option value="page_range" ${b.scope === "page_range" ? "selected" : ""}>SPL PDF Sayfa Aralığı</option>
            </select>
          </div>
          ${b.scope === "chapter" ? `
            <div>
              <label class="field-label" for="b-ch">Bölüm Seç</label>
              <select id="b-ch" class="select" onchange="uiState.builder.ch=this.value">
                ${CHAPTERS.map(c => `<option value="${c.id}" ${String(b.ch) === String(c.id) ? "selected" : ""}>${c.splCode} ${esc(c.short)}</option>`).join("")}
              </select>
            </div>
          ` : ""}
          ${b.scope === "page_range" ? `
            <div>
              <label class="field-label" for="b-ps">Başlangıç Sayfası</label>
              <input id="b-ps" type="number" min="1" class="input" value="${esc(b.pageStart)}" placeholder="Örn: 42" onchange="uiState.builder.pageStart=this.value" />
            </div>
            <div>
              <label class="field-label" for="b-pe">Bitiş Sayfası</label>
              <input id="b-pe" type="number" min="1" class="input" value="${esc(b.pageEnd)}" placeholder="Örn: 65" onchange="uiState.builder.pageEnd=this.value" />
            </div>
          ` : ""}
          <div>
            <label class="field-label" for="b-count">Soru Sayısı</label>
            <select id="b-count" class="select" onchange="uiState.builder.count=Number(this.value)">
              ${[5, 10, 15, 20, 25, 40].map(n => `<option value="${n}" ${b.count === n ? "selected" : ""}>${n} soru</option>`).join("")}
            </select>
          </div>
          <div>
            <label class="field-label" for="b-diff">Zorluk</label>
            <select id="b-diff" class="select" onchange="uiState.builder.diff=this.value">
              <option value="all" ${b.diff === "all" ? "selected" : ""}>Tümü</option>
              <option value="kolay" ${b.diff === "kolay" ? "selected" : ""}>Kolay</option>
              <option value="orta" ${b.diff === "orta" ? "selected" : ""}>Orta</option>
              <option value="zor" ${b.diff === "zor" ? "selected" : ""}>Zor</option>
            </select>
          </div>
          <div>
            <label class="field-label" for="b-type">Soru Türü</label>
            <select id="b-type" class="select" onchange="uiState.builder.type=this.value">
              <option value="all" ${b.type === "all" ? "selected" : ""}>Tüm Türler</option>
              <option value="past_pattern" ${b.type === "past_pattern" ? "selected" : ""}>Geçmiş Sınav Tarzı (Finansed)</option>
              ${Object.entries(QUESTION_TYPE_META).map(([k, v]) => `<option value="${k}" ${b.type === k ? "selected" : ""}>${v.label}</option>`).join("")}
            </select>
          </div>
          <div>
            <label class="field-label" for="b-mode">Çalışma Modu</label>
            <select id="b-mode" class="select" onchange="uiState.builder.mode=this.value">
              <option value="practice" ${b.mode === "practice" ? "selected" : ""}>Practice (Anlık Açıklama)</option>
              <option value="exam" ${b.mode === "exam" ? "selected" : ""}>Exam (Sınav Sonu)</option>
            </select>
          </div>
        </div>
        ${b.scope === "page_range" ? `<p style="font-size:12px;color:var(--text-muted);margin:0 0 12px;">Sayfa bazlı filtreleme için <a href="#" onclick="navigate('curriculum');return false;">Müfredat</a> tablosundan bölüm sayfa aralıklarını girmiş olmalısın.</p>` : ""}
        <div style="display:flex;justify-content:flex-end;">
          <button class="btn btn-primary btn-lg" onclick="launchCustomTest()">Testi Başlat →</button>
        </div>
      </div>
    </div>

    ${presets.length > 0 ? `
      <div class="section-block">
        <h2 class="section-heading"><span>Kayıtlı Test Ayarları</span></h2>
        <div class="list-clean">
          ${presets.map(p => `
            <div class="list-row">
              <span style="font-size:13px;font-weight:500;">${esc(p.name)}</span>
              <div style="display:flex;gap:6px;">
                <button class="btn btn-sm btn-primary" onclick="runSavedPreset('${p.id}')">Başlat</button>
                <button class="btn btn-sm btn-ghost" onclick="deleteSavedPreset('${p.id}')">Sil</button>
              </div>
            </div>
          `).join("")}
        </div>
      </div>
    ` : ""}
  `;
}

function renderSessionWorkspace(sess) {
  const qs = getSessionQuestions(sess);
  if (sess.finished) return renderSessionSummary(sess, qs);

  const i = sess.idx;
  const q = qs[i];
  if (!q) return "";
  const ch = CHAPTERS.find(c => c.id === q.ch);
  const sel = sess.selected[i];
  const isPractice = sess.mode === "practice";
  const isChecked = isPractice && sess.checked[i];
  const isFlagged = !!(state.flaggedQuestions && state.flaggedQuestions[q.id]);
  const elimSet = new Set(sess.eliminated[i] || []);
  const progressPct = Math.round(((i + 1) / qs.length) * 100);
  const pRange = getChapterPageRange(q.ch);
  const pageText = q.splPage ? `SPL s.${q.splPage}` : pRange.calibrated ? `SPL s.${pRange.start}–${pRange.end}` : "SPL sayfa kalibre edilmedi";
  const primarySource = KNOWLEDGE_SOURCES.find(s => s.chapters.includes(q.ch)) || KNOWLEDGE_SOURCES[0];

  // Check if question has specific (non-boilerplate) distractor notes
  const hasSpecificWrongExps = Array.isArray(q.wrongExps) && q.wrongExps.some((w, idx) => idx !== q.ans && w && w !== GENERIC_WRONG_EXP);
  const lastErr = isChecked && sel !== q.ans ? [...(state.errorLogs || [])].reverse().find(e => e.qid === q.id) : null;

  return `
    <!-- Slim Progress Bar -->
    <div class="bar" style="margin-bottom:16px;"><div class="bar-fill" style="width:${progressPct}%"></div></div>

    <!-- Focused Workspace Top Bar -->
    <div class="q-topbar">
      <div class="q-meta">
        <span class="mono" style="font-weight:600;color:var(--text);">Soru ${i + 1} / ${qs.length}</span>
        <span>•</span>
        <span>${ch ? `${ch.splCode} ${esc(ch.short)}` : ""}</span>
        ${q.subtopic ? `<span>/ ${esc(q.subtopic)}</span>` : ""}
        <span class="tag">${isPractice ? "Practice" : "Exam"}</span>
      </div>
      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
        ${!isPractice && sess.remainingSec !== null ? `<span id="session-timer" class="tag tag-accent mono">${formatSec(sess.remainingSec)}</span>` : ""}
        <button class="btn btn-sm ${isFlagged ? "tag-warning" : ""}" onclick="toggleFlagQuestion('${q.id}')" title="Soruyu işaretle (F)">${isFlagged ? "İşaretli" : "İşaretle"}</button>
        <button class="btn btn-sm btn-ghost" onclick="uiState.reportOpenFor = uiState.reportOpenFor === '${q.id}' ? null : '${q.id}'; render();">Hata Bildir</button>
        ${sess.kind === "official_exam"
          ? `<button class="btn btn-sm btn-danger" onclick="finishSession()">Sınavı Bitir</button>`
          : `<button class="btn btn-sm btn-ghost" onclick="closeSessionToBuilder()">Testten Çık</button>`}
      </div>
    </div>

    ${uiState.reportOpenFor === q.id ? `
      <div class="surface-subtle" style="padding:12px 14px;margin-bottom:16px;display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
        <label class="sr-only" for="issue-note-input">Hatalı soru açıklaması</label>
        <input id="issue-note-input" class="input" style="flex:1;min-width:200px;" placeholder="Sorudaki olası mevzuat veya yazım hatasını kısaca belirt..." />
        <button class="btn btn-sm btn-primary" onclick="submitIssueReport('${q.id}')">Bildirimi Kaydet</button>
        <button class="btn btn-sm btn-ghost" onclick="uiState.reportOpenFor=null; render();">Vazgeç</button>
      </div>
    ` : ""}

    <!-- Question Stem -->
    <div class="q-stem">${esc(q.q)}</div>

    <!-- 5 Answer Options -->
    <div class="opt-list">
      ${q.opts.map((opt, oi) => {
        const isSel = sel === oi;
        const isElim = elimSet.has(oi);
        let cls = "";
        if (isChecked) {
          if (oi === q.ans) cls = "correct";
          else if (isSel) cls = "wrong";
          else cls = "dimmed";
        } else if (isSel) {
          cls = "selected";
        }
        return `
          <div class="opt-row ${isElim ? "opt-eliminated" : ""}">
            <button class="opt-btn ${cls}" onclick="selectOption(${oi})" ${isChecked ? "disabled" : ""}>
              <span class="opt-key">${LETTERS[oi]}</span>
              <span class="opt-body">${esc(opt)}</span>
            </button>
            ${!isChecked ? `<button class="opt-elim-btn" onclick="toggleEliminate(${oi})" title="Seçeneği ele" aria-label="${LETTERS[oi]} seçeneğini ele">✕</button>` : ""}
          </div>
        `;
      }).join("")}
    </div>

    <!-- Practice Check / Navigation Footer -->
    <div class="q-footer">
      <div style="display:flex;gap:8px;">
        <button class="btn" onclick="navSession(-1)" ${i === 0 ? "disabled" : ""}>← Önceki</button>
        ${isPractice && !isChecked
          ? `<button class="btn btn-primary" onclick="checkPracticeAnswer()" ${sel === null ? "disabled" : ""}>Cevabı Kontrol Et</button>`
          : ""}
      </div>
      <div style="font-size:12px;color:var(--text-muted);" class="hidden-mobile">
        <span class="kbd">A–E</span> seç • <span class="kbd">Enter</span> ${isPractice && !isChecked ? "kontrol et" : "sonraki"} • <span class="kbd">←/→</span> gezin
      </div>
      <div>
        ${i < qs.length - 1
          ? `<button class="btn btn-dark" onclick="navSession(1)">Sonraki Soru →</button>`
          : `<button class="btn btn-primary" onclick="finishSession()">${isPractice ? "Testi Tamamla" : "Sınavı Bitir"}</button>`}
      </div>
    </div>

    <!-- Layered UWorld-style Explanation (Practice Mode after Check) -->
    ${isChecked ? `
      <div class="exp-panel">
        <div class="exp-header ${sel === q.ans ? "ok" : "bad"}">
          <span>${sel === q.ans ? "Doğru Yanıt" : `Yanlış Yanıt — Doğru Seçenek: ${LETTERS[q.ans]}`}</span>
          <button class="btn btn-sm" onclick="solveSimilarQuestion('${q.id}')">Benzer Soru Çöz</button>
        </div>

        <div class="exp-section">
          <div class="exp-label">Doğru Cevabın Gerekçesi</div>
          <div>${esc(q.exp)}</div>
          ${q.tip ? `<div style="margin-top:8px;color:var(--text-secondary);"><strong>Özet:</strong> ${esc(q.tip)}</div>` : ""}
          ${q.conflictNote ? `<div style="margin-top:8px;padding:8px 10px;border-radius:6px;background:var(--warning-soft);border:1px solid var(--warning-border);font-size:12px;"><strong>Mevzuat / SPL Notu Farkı:</strong> ${esc(q.conflictNote)}</div>` : ""}
        </div>

        ${hasSpecificWrongExps ? `
          <div class="exp-section">
            <div class="exp-label">Diğer Seçenekler Neden Yanlış?</div>
            <div style="display:flex;flex-direction:column;gap:6px;">
              ${q.wrongExps.map((w, oi) => oi === q.ans || !w || w === GENERIC_WRONG_EXP ? "" : `
                <div style="font-size:13px;color:var(--text-secondary);">
                  <strong class="mono">${LETTERS[oi]}:</strong> ${esc(w)}
                </div>
              `).join("")}
            </div>
          </div>
        ` : ""}

        <div class="exp-section">
          <div class="exp-meta-grid">
            <div>
              <div class="exp-label">Kanun &amp; Madde</div>
              <div style="font-weight:500;">${esc(q.lawRef)}</div>
            </div>
            <div>
              <div class="exp-label">SPL Çalışma Notu</div>
              <div>${esc(pageText)}</div>
            </div>
            <div>
              <div class="exp-label">Kaynak Bağlantısı</div>
              <a href="${esc(primarySource.url)}" target="_blank" rel="noopener">${esc(primarySource.type)} ↗</a>
            </div>
          </div>
        </div>

        ${sel !== q.ans && lastErr ? `
          <div class="exp-section" style="background:var(--bg-subtle);">
            <div class="exp-label">Yanlış Nedeni (${lastErr.confirmed ? "Doğrulandı" : "Tahmini — değiştirmek için seç"})</div>
            <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:6px;">
              ${ERROR_CATEGORIES.map(ec => `
                <button class="btn btn-sm ${lastErr.cat === ec.id ? "btn-danger" : ""}" onclick="updateErrorCategory('${q.id}','${ec.id}')">${ec.label}</button>
              `).join("")}
            </div>
          </div>
        ` : ""}
      </div>
    ` : ""}

    <!-- Compact Question Navigator (Exam Mode) -->
    ${!isPractice ? `
      <div class="q-nav-grid" aria-label="Soru gezgini">
        ${qs.map((qq, qi) => {
          const isCur = qi === i;
          const isAns = sess.selected[qi] !== null;
          const isFlg = !!(state.flaggedQuestions && state.flaggedQuestions[qq.id]);
          const cls = isCur ? "current" : isFlg ? "flagged" : isAns ? "answered" : "";
          return `<button class="q-nav-dot ${cls}" onclick="jumpSession(${qi})">${qi + 1}</button>`;
        }).join("")}
      </div>
    ` : ""}
  `;
}

function renderSessionSummary(sess, qs) {
  const r = sess.result;
  const isOfficial = sess.kind === "official_exam";
  const statusTag = isOfficial
    ? (r.score >= 60 ? `<span class="tag tag-success">Lisans Ortalaması Üstü (≥60)</span>` : r.score >= 50 ? `<span class="tag tag-warning">Ders Barajını Geçti (50–59)</span>` : `<span class="tag tag-danger">Baraj Altı (&lt;50)</span>`)
    : `<span class="tag tag-accent">Tamamlandı</span>`;

  return `
    <div class="page-header">
      <div>
        <div class="page-eyebrow">${esc(sess.title)}</div>
        <h1 class="page-title">${r.score} ${isOfficial ? "Puan" : "% Başarı"}</h1>
        <p class="page-subtitle">${r.correct}/${r.total} doğru • Süre: ${formatSec(r.elapsedSec)}</p>
      </div>
      <div style="display:flex;gap:8px;align-items:center;">
        ${statusTag}
        <button class="btn btn-primary" onclick="${isOfficial ? "launchOfficialExam()" : "uiState.solveView='builder'; render();"}">${isOfficial ? "Yeni Deneme" : "Yeni Test Oluştur"}</button>
      </div>
    </div>

    <div class="list-clean">
      ${qs.map((q, i) => {
        const sel = sess.selected[i];
        const ok = sel === q.ans;
        return `
          <div class="list-row" style="flex-direction:column;align-items:stretch;gap:6px;padding:14px 16px;">
            <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;font-size:12px;">
              <span class="mono" style="font-weight:600;">${i + 1}. Soru • ${esc(q.lawRef)}</span>
              <span class="tag ${ok ? "tag-success" : "tag-danger"}">${ok ? "Doğru" : sel === null ? "Boş" : `Yanlış (${LETTERS[sel]}) • Doğru: ${LETTERS[q.ans]}`}</span>
            </div>
            <div style="font-size:13px;font-weight:500;">${esc(q.q)}</div>
            <div style="font-size:12px;color:var(--text-secondary);line-height:1.55;"><strong>Çözüm:</strong> ${esc(q.exp)}</div>
          </div>
        `;
      }).join("")}
    </div>
  `;
}

// ==================== 3. MÜFREDAT (EXPANDABLE SWISS TABLE) ====================
function toggleChapterExpand(chId) {
  if (expandedChapters.has(chId)) expandedChapters.delete(chId);
  else expandedChapters.add(chId);
  render();
}

function toggleChapterRead(chId) {
  if (!state.readChapters) state.readChapters = {};
  state.readChapters[chId] = !state.readChapters[chId];
  saveState();
  render();
}

function saveChapterPage(chId, field, val) {
  if (!state.chapterPages) state.chapterPages = {};
  if (!state.chapterPages[chId]) state.chapterPages[chId] = { start: null, end: null };
  state.chapterPages[chId][field] = val ? Number(val) : null;
  saveState();
}

function renderCurriculum() {
  const m = computeMetrics();
  return `
    <div class="page-header">
      <div>
        <div class="page-eyebrow">SPL 1019 Resmî Müfredat (4.1 – 4.17)</div>
        <h1 class="page-title">Müfredat</h1>
        <p class="page-subtitle">Okuma ilerlemesi (%${m.readPct}) ve öğrenme performansı ayrı izlenir. Alt konular ve cep notları için satıra tıklayın.</p>
      </div>
      <button class="btn btn-primary" onclick="launchQuickPreset('read_pages')">Okuduğum Bölümlerden Test</button>
    </div>

    <div class="table-wrap">
      <table class="data-table">
        <thead>
          <tr>
            <th>Konu</th>
            <th>Okuma</th>
            <th>Çözülen</th>
            <th>Başarı</th>
            <th>Durum</th>
            <th>Tekrar</th>
            <th style="text-align:right;">İşlem</th>
          </tr>
        </thead>
        <tbody>
          ${CHAPTERS.map(ch => {
            const s = computeChapterStats(ch.id);
            const isRead = !!(state.readChapters && state.readChapters[ch.id]);
            const p = getChapterPageRange(ch.id);
            const isExp = expandedChapters.has(ch.id);
            return `
              <tr class="row-hover">
                <td>
                  <button onclick="toggleChapterExpand(${ch.id})" style="text-align:left;width:100%;display:flex;flex-direction:column;gap:2px;">
                    <span style="font-weight:600;color:var(--text);">
                      <span class="mono" style="color:var(--text-muted);margin-right:6px;">${isExp ? "▾" : "▸"} ${ch.splCode}</span>${esc(ch.short)}
                    </span>
                    <span style="font-size:12px;color:var(--text-muted);">${esc(ch.lawRef)}${p.calibrated ? ` • s.${p.start}–${p.end}` : ""}</span>
                  </button>
                </td>
                <td>
                  <button class="btn btn-sm ${isRead ? "tag-success" : ""}" onclick="toggleChapterRead(${ch.id})">${isRead ? "Okundu" : "Okunmadı"}</button>
                </td>
                <td class="mono">${s.solved}/${s.total}</td>
                <td class="mono">${s.acc !== null ? "%" + s.acc : "—"}</td>
                <td><span class="tag ${s.statusTone}">${s.status}</span></td>
                <td class="mono">${s.due > 0 ? `<span class="tag tag-danger">${s.due}</span>` : "0"}</td>
                <td style="text-align:right;">
                  <button class="btn btn-sm" onclick="launchChapterTest(${ch.id})">Test Başlat</button>
                </td>
              </tr>
              ${isExp ? `
                <tr class="ch-expand-row">
                  <td colspan="7">
                    <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;margin-bottom:12px;padding-bottom:12px;border-bottom:1px solid var(--border);">
                      <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;">
                        <span style="font-size:12px;font-weight:600;color:var(--text-muted);">Alt Konular:</span>
                        ${(ch.subtopics || []).map(st => `<span class="tag">${esc(st)}</span>`).join("")}
                      </div>
                      <div style="display:flex;align-items:center;gap:6px;font-size:12px;">
                        <label for="pg-s-${ch.id}" style="color:var(--text-muted);">SPL PDF Sayfa:</label>
                        <input id="pg-s-${ch.id}" type="number" min="1" class="input" style="width:68px;height:28px;" placeholder="Baş" value="${p.start || ""}" onchange="saveChapterPage(${ch.id},'start',this.value)" />
                        <span>–</span>
                        <input id="pg-e-${ch.id}" type="number" min="1" class="input" style="width:68px;height:28px;" placeholder="Bit" value="${p.end || ""}" onchange="saveChapterPage(${ch.id},'end',this.value)" />
                      </div>
                    </div>
                    <ul style="margin:0;padding-left:18px;display:flex;flex-direction:column;gap:6px;font-size:13px;color:var(--text-secondary);line-height:1.55;">
                      ${ch.notes.map(n => `<li>${esc(n)}</li>`).join("")}
                    </ul>
                  </td>
                </tr>
              ` : ""}
            `;
          }).join("")}
        </tbody>
      </table>
    </div>
  `;
}

// ==================== 4. DENEME SINAVLARI ====================
function renderExams() {
  if (state.activeSession && state.activeSession.kind === "official_exam") {
    return renderSessionWorkspace(state.activeSession);
  }
  const hist = state.examHistory || [];
  return `
    <div class="page-header">
      <div>
        <div class="page-eyebrow">Resmî SPL e-LS Formatı</div>
        <h1 class="page-title">Deneme Sınavları</h1>
        <p class="page-subtitle">25 soru • 45 dakika • 4 puan/soru • Yanlış doğruyu götürmez • Ders barajı 50, lisans ortalaması 60.</p>
      </div>
      <button class="btn btn-primary" onclick="launchOfficialExam()">Yeni e-LS Denemesi Başlat</button>
    </div>

    ${hist.length === 0 ? `
      <div class="empty-state">
        <h3>Henüz deneme sınavı çözülmedi</h3>
        <p>17 bölümden ağırlıklı seçilen 25 soruluk e-LS simülasyonu ile gerçek sınav süresini test et.</p>
        <button class="btn btn-dark" onclick="launchOfficialExam()">İlk Denemeyi Başlat</button>
      </div>
    ` : `
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Tarih</th>
              <th>Puan</th>
              <th>Doğru / Toplam</th>
              <th>Süre</th>
              <th>Durum</th>
            </tr>
          </thead>
          <tbody>
            ${hist.map(e => `
              <tr>
                <td class="mono">${esc(e.date)}</td>
                <td class="mono" style="font-weight:600;">${e.score}</td>
                <td class="mono">${e.correct} / ${e.total}</td>
                <td class="mono">${formatSec(e.elapsedSec)}</td>
                <td><span class="tag ${e.score >= 60 ? "tag-success" : e.score >= 50 ? "tag-warning" : "tag-danger"}">${e.score >= 60 ? "≥ 60 (Ortalama Üstü)" : e.score >= 50 ? "50–59 (Baraj Geçti)" : "< 50 (Baraj Altı)"}</span></td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    `}
  `;
}

// ==================== 5. TEKRAR KUYRUĞU & YANLIŞ ANALİZİ ====================
function renderReview() {
  const items = getReviewQueueItems();
  const dueCards = getDueFlashcards(uiState.fcFilter);

  return `
    <div class="page-header">
      <div>
        <div class="page-eyebrow">Aralıklı Tekrar (1 – 3 – 7 Gün • Dinamik)</div>
        <h1 class="page-title">Tekrar Kuyruğu</h1>
      </div>
      ${items.length > 0 ? `<button class="btn btn-primary" onclick="launchQuickPreset('mistakes')">Kuyruğu Varyasyonlarla Çöz (${items.length})</button>` : ""}
    </div>

    <div class="subtabs">
      <button class="subtab ${uiState.reviewTab === "queue" ? "active" : ""}" onclick="uiState.reviewTab='queue'; render();">Yanlışlar &amp; Tekrar (${items.length})</button>
      <button class="subtab ${uiState.reviewTab === "cards" ? "active" : ""}" onclick="uiState.reviewTab='cards'; render();">Bilgi Kartları (${dueCards.length})</button>
      <button class="subtab ${uiState.reviewTab === "traps" ? "active" : ""}" onclick="uiState.reviewTab='traps'; render();">Sayısal Tuzaklar (${TRAPS.length})</button>
    </div>

    ${uiState.reviewTab === "queue" ? renderReviewQueueList(items) :
      uiState.reviewTab === "cards" ? renderFlashcardsTab(dueCards) :
      renderTrapsTab()}
  `;
}

function renderReviewQueueList(items) {
  if (items.length === 0) {
    return `
      <div class="empty-state">
        <h3>Tekrar kuyruğun temiz</h3>
        <p>Yanlış yaptığın veya 1–3–7 günlük tekrar vadesi gelen sorular burada otomatik gruplanır.</p>
        <button class="btn btn-dark" onclick="launchQuickPreset('quick10')">10 Soruluk Hızlı Test Çöz</button>
      </div>
    `;
  }

  // Group items by selected criterion
  const groups = {};
  for (const it of items) {
    let key;
    if (uiState.reviewGroup === "error") key = it.errorLabel;
    else if (uiState.reviewGroup === "due") key = it.isWrong ? "Hemen Tekrar (Son Çözüm Yanlış)" : "Vadesi Gelen Aralıklı Tekrar";
    else {
      const ch = CHAPTERS.find(c => c.id === it.q.ch);
      key = ch ? `${ch.splCode} ${ch.short}` : "Diğer";
    }
    if (!groups[key]) groups[key] = [];
    groups[key].push(it);
  }

  return `
    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:16px;flex-wrap:wrap;">
      <div style="display:flex;gap:6px;align-items:center;font-size:12px;">
        <span style="color:var(--text-muted);">Grupla:</span>
        <button class="btn btn-sm ${uiState.reviewGroup === "chapter" ? "btn-dark" : ""}" onclick="uiState.reviewGroup='chapter'; render();">Konu</button>
        <button class="btn btn-sm ${uiState.reviewGroup === "error" ? "btn-dark" : ""}" onclick="uiState.reviewGroup='error'; render();">Hata Türü</button>
        <button class="btn btn-sm ${uiState.reviewGroup === "due" ? "btn-dark" : ""}" onclick="uiState.reviewGroup='due'; render();">Tekrar Tarihi</button>
      </div>
    </div>

    ${Object.entries(groups).map(([gName, list]) => `
      <div class="section-block" style="margin-bottom:20px;">
        <h3 class="section-heading"><span>${esc(gName)}</span><span class="mono" style="font-size:12px;color:var(--text-muted);">${list.length}</span></h3>
        <div class="list-clean">
          ${list.map(it => `
            <div class="list-row">
              <div style="min-width:0;flex:1;">
                <div style="font-size:13px;font-weight:500;margin-bottom:4px;">${esc(it.q.q.slice(0, 130))}${it.q.q.length > 130 ? "..." : ""}</div>
                <div style="display:flex;flex-wrap:wrap;gap:6px;font-size:11px;color:var(--text-muted);">
                  <span class="tag ${it.isWrong ? "tag-danger" : "tag-warning"}">${esc(it.reason)}</span>
                  <span>${esc(it.q.subtopic || "")}</span>
                  <span>• ${esc(it.q.lawRef)}</span>
                </div>
              </div>
              <div style="display:flex;gap:6px;flex-shrink:0;">
                ${it.variationId
                  ? `<button class="btn btn-sm btn-primary" onclick="solveSimilarQuestion('${it.q.id}')">Varyasyon Çöz</button>`
                  : `<button class="btn btn-sm" onclick="startSession({title:'Tekrar',mode:'practice',questions:[QUESTIONS.find(x=>x.id==='${it.q.id}')]})">Tekrar Çöz</button>`}
              </div>
            </div>
          `).join("")}
        </div>
      </div>
    `).join("")}
  `;
}

function renderFlashcardsTab(dueCards) {
  const card = dueCards[0];
  return `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;gap:8px;flex-wrap:wrap;">
      <span style="font-size:13px;color:var(--text-muted);">SM-2 algoritması • Kalan kart: <strong class="mono">${dueCards.length}</strong> / ${FLASHCARDS.length}</span>
      <label class="sr-only" for="fc-filter">Bölüm filtresi</label>
      <select id="fc-filter" class="select" style="width:auto;" onchange="uiState.fcFilter=this.value; uiState.fcFlipped=false; render();">
        <option value="all">Tüm Bölümler</option>
        ${CHAPTERS.map(c => `<option value="${c.id}" ${String(uiState.fcFilter) === String(c.id) ? "selected" : ""}>${c.splCode} ${esc(c.short)}</option>`).join("")}
      </select>
    </div>

    ${!card ? `
      <div class="empty-state">
        <h3>Bu bölümdeki tüm kartlar tamamlandı</h3>
        <p>Tekrar vadesi gelince kartlar otomatik olarak kuyruğa döner.</p>
      </div>
    ` : `
      <div class="surface" style="max-width:680px;margin:0 auto;padding:24px;">
        <div style="font-size:12px;color:var(--text-muted);margin-bottom:12px;">
          ${CHAPTERS.find(c => c.id === card.ch)?.splCode || ""} ${esc(CHAPTERS.find(c => c.id === card.ch)?.short || "")}
        </div>
        <div onclick="uiState.fcFlipped=!uiState.fcFlipped; render();" style="min-height:140px;padding:20px;border-radius:6px;background:var(--bg-subtle);border:1px solid var(--border);cursor:pointer;display:flex;flex-direction:column;justify-content:center;">
          <div class="exp-label">${uiState.fcFlipped ? "CEVAP" : "KAVRAM / SORU (Tıkla)"}</div>
          <div style="font-size:15px;font-weight:500;line-height:1.6;">${esc(uiState.fcFlipped ? card.a : card.q)}</div>
        </div>
        <div style="margin-top:16px;display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap;">
          ${uiState.fcFlipped ? `
            <button class="btn btn-danger" onclick="rateFlashcard('${card.id}',0)">Tekrar (5 dk)</button>
            <button class="btn" onclick="rateFlashcard('${card.id}',1)">Zor</button>
            <button class="btn btn-primary" onclick="rateFlashcard('${card.id}',2)">İyi</button>
            <button class="btn" onclick="rateFlashcard('${card.id}',3)">Kolay</button>
          ` : `<button class="btn btn-dark" onclick="uiState.fcFlipped=true; render();">Cevabı Göster</button>`}
        </div>
      </div>
    `}
  `;
}

function renderTrapsTab() {
  const q = uiState.trapSearch.trim().toLowerCase();
  const list = TRAPS.filter(t => !q || (t.topic + " " + t.val + " " + t.trap).toLowerCase().includes(q));
  return `
    <div style="margin-bottom:16px;">
      <label class="sr-only" for="trap-search">Tuzak ara</label>
      <input id="trap-search" type="search" class="input" style="max-width:340px;" value="${esc(uiState.trapSearch)}" oninput="uiState.trapSearch=this.value; render();" placeholder="Süre, oran veya kanun ara..." />
    </div>
    <div class="table-wrap">
      <table class="data-table">
        <thead>
          <tr><th>Kavram / Kanun</th><th>Doğru Değer</th><th>Sınav Tuzağı</th></tr>
        </thead>
        <tbody>
          ${list.map(t => `
            <tr>
              <td style="font-weight:600;white-space:nowrap;">${esc(t.topic)}</td>
              <td><span class="tag tag-accent mono">${esc(t.val)}</span></td>
              <td style="color:var(--text-secondary);">${esc(t.trap)}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `;
}

// ==================== 6. PERFORMANS ANALİZİ ====================
function renderSparklineSVG(history) {
  if (!history || history.length === 0) {
    return `<div style="padding:28px;text-align:center;font-size:13px;color:var(--text-muted);">Deneme çözdükçe puan grafiği burada oluşur.</div>`;
  }
  const items = history.slice(0, 10).reverse();
  const w = 420, h = 120, px = 28, py = 18;
  const step = items.length > 1 ? (w - px * 2) / (items.length - 1) : 0;
  const yFor = v => h - py - (Math.min(100, Math.max(0, v)) / 100) * (h - py * 2);
  const pts = items.map((e, i) => `${px + i * step},${yFor(e.score)}`).join(" ");
  return `
    <svg viewBox="0 0 ${w} ${h}" style="width:100%;height:130px;display:block;">
      <line x1="${px}" y1="${yFor(60)}" x2="${w - px}" y2="${yFor(60)}" stroke="var(--success)" stroke-dasharray="3 3" stroke-width="1" />
      <text x="${w - px + 4}" y="${yFor(60) + 3}" font-size="10" fill="var(--success)">60</text>
      <line x1="${px}" y1="${yFor(50)}" x2="${w - px}" y2="${yFor(50)}" stroke="var(--warning)" stroke-dasharray="3 3" stroke-width="1" />
      <text x="${w - px + 4}" y="${yFor(50) + 3}" font-size="10" fill="var(--warning)">50</text>
      ${items.length > 1 ? `<polyline fill="none" stroke="var(--accent)" stroke-width="2" points="${pts}" />` : ""}
      ${items.map((e, i) => {
        const cx = px + i * step, cy = yFor(e.score);
        return `<circle cx="${cx}" cy="${cy}" r="3.5" fill="var(--accent)" /><text x="${cx}" y="${cy - 8}" text-anchor="middle" font-size="10" font-weight="600" fill="var(--text)">${e.score}</text>`;
      }).join("")}
    </svg>
  `;
}

function renderPerformance() {
  const m = computeMetrics();
  const errCounts = {};
  for (const e of (state.errorLogs || [])) errCounts[e.cat] = (errCounts[e.cat] || 0) + 1;
  const errRows = ERROR_CATEGORIES.map(c => ({ ...c, count: errCounts[c.id] || 0 })).sort((a, b) => b.count - a.count);
  const weakList = CHAPTERS.map(c => ({ c, s: computeChapterStats(c.id) })).sort((a, b) => (a.s.acc ?? 101) - (b.s.acc ?? 101)).slice(0, 5);

  return `
    <div class="page-header">
      <div>
        <div class="page-eyebrow">Analiz ve Hazırlık Durumu</div>
        <h1 class="page-title">Performans</h1>
        <p class="page-subtitle">Hazır olma skoru konu kapsamı, varyasyon başarısı ve deneme ortalamasından hesaplanan tahmini göstergedir; resmî sınav sonucu garantisi değildir.</p>
      </div>
    </div>

    <div class="metric-strip">
      <div class="metric-cell">
        <div class="metric-label">Tahmini Hazır Olma</div>
        <div class="metric-val mono">${m.readiness}<span style="font-size:14px;color:var(--text-muted);font-weight:400;">/100</span></div>
        <div class="metric-sub">Kapsam %${m.coveragePct} • Varyasyon %${m.variationPct}</div>
      </div>
      <div class="metric-cell">
        <div class="metric-label">Genel Başarı Oranı</div>
        <div class="metric-val mono">%${m.accuracy}</div>
        <div class="metric-sub">${m.totalAnswers} toplam yanıt</div>
      </div>
      <div class="metric-cell">
        <div class="metric-label">Müfredat Okuma</div>
        <div class="metric-val mono">${m.readChaptersCount}/17</div>
        <div class="metric-sub">%${m.readPct} tamamlandı</div>
      </div>
      <div class="metric-cell">
        <div class="metric-label">Doğrulanmış Soru</div>
        <div class="metric-val mono">${QUESTIONS.length}</div>
        <div class="metric-sub">${m.uniqueSolved} özgün soru çözüldü</div>
      </div>
    </div>

    <div class="grid-2 section-block">
      <div>
        <h3 class="section-heading"><span>Deneme Puan Trendi</span><span style="font-size:12px;color:var(--text-muted);">Baraj 50 / Ort 60</span></h3>
        <div class="surface" style="padding:12px;">${renderSparklineSVG(state.examHistory)}</div>
      </div>
      <div>
        <h3 class="section-heading"><span>Hata Türü Dağılımı</span><span class="mono" style="font-size:12px;color:var(--text-muted);">${(state.errorLogs || []).length} kayıt</span></h3>
        <div class="list-clean">
          ${errRows.map(e => {
            const pct = state.errorLogs.length ? Math.round((e.count / state.errorLogs.length) * 100) : 0;
            return `
              <div class="list-row">
                <span style="font-size:13px;">${e.label}</span>
                <div style="display:flex;align-items:center;gap:10px;width:45%;">
                  <div class="bar"><div class="bar-fill danger" style="width:${pct}%"></div></div>
                  <span class="mono" style="font-size:12px;color:var(--text-muted);min-width:48px;text-align:right;">${e.count} (%${pct})</span>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      </div>
    </div>

    <div class="section-block">
      <h3 class="section-heading"><span>En Zayıf Konular</span></h3>
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>Bölüm</th><th>Çözülen</th><th>Başarı</th><th>Tekrar</th><th style="text-align:right;">Aksiyon</th></tr></thead>
          <tbody>
            ${weakList.map(({ c, s }) => `
              <tr>
                <td style="font-weight:500;">${c.splCode} ${esc(c.short)}</td>
                <td class="mono">${s.solved}/${s.total}</td>
                <td class="mono">${s.acc !== null ? "%" + s.acc : "—"}</td>
                <td class="mono">${s.due}</td>
                <td style="text-align:right;"><button class="btn btn-sm" onclick="launchChapterTest(${c.id})">Çalış</button></td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

// ==================== 7. KAYNAKLAR (CLEAN SUB-TABS, ZERO NESTED CARDS) ====================
function addCandidateNote(ev) {
  ev.preventDefault();
  const ch = Number(document.getElementById("cand-ch").value);
  const sourceType = document.getElementById("cand-type").value;
  const title = document.getElementById("cand-title").value.trim();
  const content = document.getElementById("cand-content").value.trim();
  const f = document.getElementById("cand-file");
  const fileName = f && f.files[0] ? f.files[0].name : "";
  if (!title && !content) return;
  if (!state.candidateNotes) state.candidateNotes = [];
  state.candidateNotes.unshift({
    id: "cn_" + Date.now(), ch, sourceType, title: title || "Aday Notu", content, fileName, ts: new Date().toLocaleDateString("tr-TR")
  });
  saveState();
  render();
}

function deleteCandidateNote(id) {
  state.candidateNotes = (state.candidateNotes || []).filter(n => n.id !== id);
  saveState();
  render();
}

function renderSources() {
  const notes = state.candidateNotes || [];
  return `
    <div class="page-header">
      <div>
        <div class="page-eyebrow">Çok Kaynaklı Bilgi Tabanı • MKT 30.06.2026</div>
        <h1 class="page-title">Kaynaklar</h1>
      </div>
    </div>

    <div class="subtabs">
      <button class="subtab ${uiState.sourcesTab === "updates" ? "active" : ""}" onclick="uiState.sourcesTab='updates'; render();">2026 Güncellemeler &amp; Çelişkiler (${LEGISLATION_CONFLICTS.length})</button>
      <button class="subtab ${uiState.sourcesTab === "experience" ? "active" : ""}" onclick="uiState.sourcesTab='experience'; render();">Aday Deneyimi Ekle (${notes.length})</button>
      <button class="subtab ${uiState.sourcesTab === "inventory" ? "active" : ""}" onclick="uiState.sourcesTab='inventory'; render();">Kaynak Envanteri (${KNOWLEDGE_SOURCES.length})</button>
    </div>

    ${uiState.sourcesTab === "updates" ? `
      <div class="list-clean">
        ${LEGISLATION_CONFLICTS.map(c => `
          <div class="list-row" style="flex-direction:column;align-items:stretch;gap:6px;padding:16px;">
            <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;">
              <strong style="font-size:14px;">Bölüm ${c.chapter} • ${esc(c.title)}</strong>
              <span class="tag tag-warning mono">Yürürlük: ${esc(c.effectiveDate)}</span>
            </div>
            <div style="font-size:13px;color:var(--text-muted);"><strong>Eski / Not:</strong> ${esc(c.splNoteOrOld)}</div>
            <div style="font-size:13px;"><strong>Güncel Mevzuat:</strong> ${esc(c.currentLaw)}</div>
            <div style="font-size:12px;color:var(--accent);font-weight:500;">${esc(c.examGuidance)}</div>
          </div>
        `).join("")}
      </div>
    ` : uiState.sourcesTab === "experience" ? `
      <div class="section-block">
        <p style="font-size:13px;color:var(--text-muted);margin:0 0 14px;">Telegram mesajları, hatırlanan sınav konuları veya PDF notları doğrulanmış sınav sorusu olarak değil, konu sıklığına dair yardımcı veri (Seviye 4) olarak saklanır.</p>
        <form onsubmit="addCandidateNote(event)" class="surface" style="padding:18px;display:flex;flex-direction:column;gap:12px;">
          <div class="form-grid">
            <div>
              <label class="field-label" for="cand-ch">İlgili Bölüm</label>
              <select id="cand-ch" class="select">${CHAPTERS.map(c => `<option value="${c.id}">${c.splCode} ${esc(c.short)}</option>`).join("")}</select>
            </div>
            <div>
              <label class="field-label" for="cand-type">Kaynak Türü</label>
              <select id="cand-type" class="select">
                <option value="Telegram Mesajı">Telegram Mesajı</option>
                <option value="Hatırlanan Konu">Hatırlanan Sınav Konusu</option>
                <option value="PDF / Ders Notu">PDF / Ders Notu</option>
                <option value="Ekran Görüntüsü">Ekran Görüntüsü Notu</option>
              </select>
            </div>
          </div>
          <div>
            <label class="field-label" for="cand-title">Başlık</label>
            <input id="cand-title" type="text" class="input" placeholder="Örn: 6306 salt çoğunluk ve 90 gün yıkım soruldu" />
          </div>
          <div>
            <label class="field-label" for="cand-content">Detay / Mesaj Metni</label>
            <textarea id="cand-content" class="textarea" placeholder="Hatırlanan kavram veya dikkat edilmesi gereken detay..."></textarea>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
            <div>
              <label class="field-label" for="cand-file">Dosya Referansı (PDF / Görsel, isteğe bağlı)</label>
              <input id="cand-file" type="file" accept=".pdf,.png,.jpg,.jpeg,.txt" style="font-size:12px;" />
            </div>
            <button type="submit" class="btn btn-primary">Kaydet</button>
          </div>
        </form>
      </div>
      ${notes.length > 0 ? `
        <div class="list-clean">
          ${notes.map(n => `
            <div class="list-row">
              <div>
                <div style="font-weight:500;font-size:13px;">${esc(n.title)}</div>
                <div style="font-size:12px;color:var(--text-muted);">${esc(CHAPTERS.find(c => c.id === n.ch)?.short || "")} • ${esc(n.sourceType)} • ${esc(n.ts)}${n.fileName ? ` • ${esc(n.fileName)}` : ""}</div>
                ${n.content ? `<div style="font-size:13px;color:var(--text-secondary);margin-top:4px;">${esc(n.content)}</div>` : ""}
              </div>
              <button class="btn btn-sm btn-ghost" onclick="deleteCandidateNote('${n.id}')">Sil</button>
            </div>
          `).join("")}
        </div>
      ` : ""}
    ` : `
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>Seviye</th><th>Kaynak</th><th>Tür</th><th>Yayın / Erişim</th><th>Durum</th></tr></thead>
          <tbody>
            ${KNOWLEDGE_SOURCES.map(s => `
              <tr>
                <td class="mono" style="font-weight:600;">S${s.tier}</td>
                <td><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.title)}</a></td>
                <td style="color:var(--text-muted);">${esc(s.type)}</td>
                <td class="mono" style="color:var(--text-muted);white-space:nowrap;">${esc(s.pubDate)} / ${esc(s.accessDate)}</td>
                <td style="color:var(--text-secondary);">${esc(s.status)}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    `}
  `;
}

// ==================== 8. AYARLAR ====================
function updateExamDate(v) { if (v) { state.examDate = v; saveState(); render(); } }
function updateDailyGoal(v) { state.dailyXP.goal = Number(v) || 50; saveState(); render(); }

function exportBackup() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `spl_1019_yedek_${todayStr()}.json`;
  a.click();
}

function importBackup(ev) {
  const file = ev.target.files[0];
  if (!file) return;
  const r = new FileReader();
  r.onload = () => {
    try {
      state = { ...defaultState(), ...JSON.parse(r.result) };
      applyTheme();
      saveState();
      render();
      alert("Yedek geri yüklendi.");
    } catch (e) {
      alert("Geçersiz JSON dosyası.");
    }
  };
  r.readAsText(file);
}

function resetProgress() {
  if (!confirm("Tüm çalışma geçmişin, yanlış kayıtların ve ayarların sıfırlanacak. Emin misin?")) return;
  stopExamTimer();
  state = defaultState();
  applyTheme();
  saveState();
  navigate("overview");
}

function renderSettings() {
  const issues = state.reportedIssues || [];
  return `
    <div class="page-header">
      <div>
        <div class="page-eyebrow">Tercihler &amp; Veri Yönetimi</div>
        <h1 class="page-title">Ayarlar</h1>
      </div>
    </div>

    <div class="list-clean section-block">
      <div class="list-row">
        <div>
          <div style="font-weight:500;">Görünüm Teması</div>
          <div style="font-size:12px;color:var(--text-muted);">Açık, koyu veya sistem tercihine uyumlu tema</div>
        </div>
        <div style="display:flex;gap:6px;">
          ${[["system", "Sistem"], ["light", "Açık"], ["dark", "Koyu"]].map(([k, lbl]) => `
            <button class="btn btn-sm ${state.theme === k ? "btn-dark" : ""}" onclick="setTheme('${k}')">${lbl}</button>
          `).join("")}
        </div>
      </div>

      <div class="list-row">
        <div>
          <label for="set-exam-date" style="font-weight:500;">Sınav Tarihi</label>
          <div style="font-size:12px;color:var(--text-muted);">Aralıklı tekrar aralıkları bu tarihe göre dinamik ayarlanır</div>
        </div>
        <input id="set-exam-date" type="date" class="input" style="width:170px;" value="${esc(state.examDate || EXAM_RULES.examDate)}" onchange="updateExamDate(this.value)" />
      </div>

      <div class="list-row">
        <div>
          <label for="set-xp-goal" style="font-weight:500;">Günlük XP Hedefi</label>
          <div style="font-size:12px;color:var(--text-muted);">1 doğru soru = 5 XP • 1 bilgi kartı = 3 XP</div>
        </div>
        <select id="set-xp-goal" class="select" style="width:170px;" onchange="updateDailyGoal(this.value)">
          ${[30, 50, 100, 150, 250].map(g => `<option value="${g}" ${(state.dailyXP.goal || 50) === g ? "selected" : ""}>${g} XP / gün</option>`).join("")}
        </select>
      </div>

      <div class="list-row">
        <div>
          <div style="font-weight:500;">Veri Yedekleme (JSON)</div>
          <div style="font-size:12px;color:var(--text-muted);">Tüm ilerleme, sayfa eşleştirmeleri ve aday notları dışa aktarılır</div>
        </div>
        <div style="display:flex;gap:8px;">
          <button class="btn btn-sm btn-primary" onclick="exportBackup()">Dışa Aktar</button>
          <label class="btn btn-sm" style="cursor:pointer;">
            İçe Aktar
            <input type="file" accept=".json" onchange="importBackup(event)" class="hidden" />
          </label>
        </div>
      </div>

      <div class="list-row">
        <div>
          <div style="font-weight:500;color:var(--danger);">Tüm Verileri Sıfırla</div>
          <div style="font-size:12px;color:var(--text-muted);">Bu işlem geri alınamaz; öncesinde JSON yedek almanız önerilir</div>
        </div>
        <button class="btn btn-sm btn-danger" onclick="resetProgress()">Sıfırla</button>
      </div>
    </div>

    <div class="section-block">
      <h3 class="section-heading"><span>Klavye Kısayolları</span></h3>
      <div class="list-clean">
        <div class="list-row"><span>Cevap seçimi</span><span><span class="kbd">A</span> – <span class="kbd">E</span> veya <span class="kbd">1</span> – <span class="kbd">5</span></span></div>
        <div class="list-row"><span>Cevabı kontrol et / Sonraki soru</span><span class="kbd">Enter</span></div>
        <div class="list-row"><span>Önceki / Sonraki soru</span><span><span class="kbd">←</span> / <span class="kbd">→</span></span></div>
        <div class="list-row"><span>Soruyu işaretle</span><span class="kbd">F</span></div>
      </div>
    </div>

    ${issues.length > 0 ? `
      <div class="section-block">
        <h3 class="section-heading"><span>Bildirilen Soru İncelemeleri (${issues.length})</span></h3>
        <div class="list-clean">
          ${issues.map(r => `<div class="list-row"><span class="mono">${esc(r.qid)}</span><span style="flex:1;margin:0 12px;font-size:13px;">${esc(r.note)}</span><span class="mono" style="font-size:12px;color:var(--text-muted);">${esc(r.date)}</span></div>`).join("")}
        </div>
      </div>
    ` : ""}
  `;
}

// ==================== KEYBOARD SHORTCUTS (CONFLICT-SAFE) ====================
document.addEventListener("keydown", e => {
  const tag = document.activeElement?.tagName;
  if (["INPUT", "TEXTAREA", "SELECT"].includes(tag)) return;
  if (e.metaKey || e.ctrlKey || e.altKey) return;

  const sess = state.activeSession;
  const inWorkspace =
    sess && !sess.finished &&
    ((currentRoute === "solve" && uiState.solveView === "session" && sess.kind !== "official_exam") ||
     (currentRoute === "exams" && sess.kind === "official_exam"));

  if (!inWorkspace) return;

  const k = e.key.toLowerCase();
  const optMap = { a: 0, b: 1, c: 2, d: 3, e: 4, "1": 0, "2": 1, "3": 2, "4": 3, "5": 4 };
  if (k in optMap) {
    e.preventDefault();
    selectOption(optMap[k]);
  } else if (e.key === "Enter") {
    e.preventDefault();
    if (sess.mode === "practice" && !sess.checked[sess.idx] && sess.selected[sess.idx] !== null) {
      checkPracticeAnswer();
    } else if (sess.idx < sess.qIds.length - 1) {
      navSession(1);
    }
  } else if (e.key === "ArrowRight") {
    e.preventDefault();
    navSession(1);
  } else if (e.key === "ArrowLeft") {
    e.preventDefault();
    navSession(-1);
  } else if (k === "f") {
    e.preventDefault();
    toggleFlagQuestion(sess.qIds[sess.idx]);
  }
});

// ==================== INIT ====================
applyTheme();
if (state.activeSession && !state.activeSession.finished && state.activeSession.mode === "exam" && state.activeSession.remainingSec > 0) {
  startSessionTimer();
}
updateChrome();
render();
