// SPL Gayrimenkul Değerleme Lisansı — Çok Dersli Öğrenme Platformu Motoru (1019 & 1015)
// Güvenli idempotent migration (spl_1019_study_state_v1 -> spl_platform_state_v2)

const STORAGE_KEY_V1 = "spl_1019_study_state_v1";
const STORAGE_KEY_V2 = "spl_platform_state_v2";
const LETTERS = ["A", "B", "C", "D", "E"];
const DIFF_LABELS = { kolay: "Kolay", orta: "Orta", zor: "Zor" };
const GENERIC_WRONG_EXP = "Bu seçenek ilgili mevzuat hükmüyle (bkz. çözüm) çelişmektedir.";

const COURSE_REGISTRY = buildCourseRegistry();

const NAV_TITLES = {
  today: "Bugün",
  curriculum: "Derslerim",
  solve: "Soru Çöz",
  exams: "Denemeler",
  review: "Tekrar",
  pdf: "Notlarım",
  performance: "İlerlemem",
  tools: "Çalışma Araçları",
  sources: "Kaynaklar",
  settings: "Ayarlar"
};

function todayStr() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function defaultCourseState(courseId) {
  const cfg = COURSE_REGISTRY[courseId] || COURSE_REGISTRY["1019"];
  return {
    onboarded: false,
    dailyMinutes: 60,
    dailyPagesGoal: 15,
    qStats: {},
    qSR: {},
    errorLogs: [],
    fcStats: {},
    examHistory: [],
    streak: { count: 0, lastDate: null },
    dailyXP: { date: todayStr(), xp: 0, goal: 50 },
    examDate: cfg.defaultExamDate || "2026-12-18",
    chapterPages: {},
    readChapters: {},
    pdf: { page: 1, offset: 0, zoom: 1.15, leftWidthPct: 58, fileName: "", notes: [] },
    candidateNotes: [],
    flaggedQuestions: {},
    reportedIssues: [],
    savedPresets: [],
    activeSession: null,
    calcStats: { attempts: 0, correct: 0, byTemplate: {} },
    journalStats: { attempts: 0, correct: 0, solvedIds: [] },
    solveTimeMsTotal: 0,
    solveTimeCount: 0
  };
}

function loadPlatformState() {
  try {
    const rawV2 = localStorage.getItem(STORAGE_KEY_V2);
    if (rawV2) {
      const parsed = JSON.parse(rawV2);
      const courses = parsed.courses || {};
      courses["1019"] = { ...defaultCourseState("1019"), ...(courses["1019"] || {}) };
      courses["1019"].pdf = { ...defaultCourseState("1019").pdf, ...(courses["1019"].pdf || {}) };
      courses["1015"] = { ...defaultCourseState("1015"), ...(courses["1015"] || {}) };
      courses["1015"].pdf = { ...defaultCourseState("1015").pdf, ...(courses["1015"].pdf || {}) };
      return {
        version: 2,
        migratedFromV1: !!parsed.migratedFromV1,
        activeCourseId: COURSE_REGISTRY[parsed.activeCourseId]?.active ? parsed.activeCourseId : "1019",
        theme: parsed.theme || "system",
        courses
      };
    }

    // Idempotent Migration from V1 (leaves spl_1019_study_state_v1 intact as backup!)
    const rawV1 = localStorage.getItem(STORAGE_KEY_V1);
    const c1019 = defaultCourseState("1019");
    let theme = "system";
    let migrated = false;
    if (rawV1) {
      const v1 = JSON.parse(rawV1);
      Object.assign(c1019, v1);
      c1019.pdf = { ...defaultCourseState("1019").pdf, ...(v1.pdf || {}) };
      if (v1.theme) theme = v1.theme;
      migrated = true;
    }
    const fresh = {
      version: 2,
      migratedFromV1: migrated,
      activeCourseId: "1019",
      theme,
      courses: { "1019": c1019, "1015": defaultCourseState("1015") }
    };
    localStorage.setItem(STORAGE_KEY_V2, JSON.stringify(fresh));
    return fresh;
  } catch (e) {
    return {
      version: 2, migratedFromV1: false, activeCourseId: "1019", theme: "system",
      courses: { "1019": defaultCourseState("1019"), "1015": defaultCourseState("1015") }
    };
  }
}

let platformState = loadPlatformState();
let state = platformState.courses[platformState.activeCourseId];

// Active Course Accessors (zero hardcoded 1019!)
function getActiveCourse() { return COURSE_REGISTRY[platformState.activeCourseId] || COURSE_REGISTRY["1019"]; }
function getChapters(cid) { return (COURSE_REGISTRY[cid || platformState.activeCourseId]?.chapters) || []; }
function getQuestions(cid) { return (COURSE_REGISTRY[cid || platformState.activeCourseId]?.questions) || []; }
function getTraps(cid) { return (COURSE_REGISTRY[cid || platformState.activeCourseId]?.traps) || []; }
function getFlashcards(cid) { return (COURSE_REGISTRY[cid || platformState.activeCourseId]?.flashcards) || []; }
function getSources(cid) { return (COURSE_REGISTRY[cid || platformState.activeCourseId]?.sources) || []; }
function getConflicts(cid) { return (COURSE_REGISTRY[cid || platformState.activeCourseId]?.conflicts) || []; }

let currentRoute = "today";
let examTimerHandle = null;
let expandedChapters = new Set();
let questionStartedAt = Date.now();

let pdfRuntime = { doc: null, numPages: 0, rendering: false, fullscreen: false, rightTab: "mini", error: null };

let uiState = {
  solveView: "builder",
  builder: { primary: "karma", ch: "1", pageStart: "", pageEnd: "", showAdvanced: false, count: 10, diff: "all", type: "all", mode: "practice" },
  reviewTab: "notebook",
  reviewGroup: "chapter",
  fcFilter: "all",
  fcFlipped: false,
  trapSearch: "",
  toolsTab: "deadlines",
  acctToolsTab: "calc", // "calc" | "journal" | "formulas" | "comparisons"
  formulaSearch: "",
  calcCurrent: null,    // { tpl, problem, selected, checked }
  journalIdx: 0,
  journalRows: [
    { side: "B", code: "102", amount: "" },
    { side: "A", code: "350", amount: "" }
  ],
  journalFeedback: null,
  sourcesTab: "updates",
  reportOpenFor: null
};

function saveState() {
  try {
    platformState.courses[platformState.activeCourseId] = state;
    localStorage.setItem(STORAGE_KEY_V2, JSON.stringify(platformState));
  } catch (e) {}
  updateChrome();
}

function switchCourse(courseId) {
  if (!COURSE_REGISTRY[courseId] || !COURSE_REGISTRY[courseId].active) return;
  stopExamTimer();
  platformState.activeCourseId = courseId;
  state = platformState.courses[courseId];
  expandedChapters.clear();
  uiState.solveView = "builder";
  uiState.builder.ch = "1";
  uiState.reportOpenFor = null;
  uiState.calcCurrent = null;
  uiState.journalFeedback = null;
  uiState.todayOpen = undefined;
  uiState.todayDone = {};
  uiState.sumOpen = null;
  if (state.activeSession && !state.activeSession.finished && state.activeSession.mode === "exam" && state.activeSession.remainingSec > 0) {
    startSessionTimer();
  }
  saveState();
  render();
}

function esc(str) {
  return String(str || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function daysUntilExamFor(courseState) {
  const s = courseState || state;
  const parts = (s.examDate || "2026-12-18").split("-").map(Number);
  if (parts.length !== 3) return 0;
  const target = new Date(parts[0], parts[1] - 1, parts[2]);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.max(0, Math.round((target - today) / 86400000));
}

function daysUntilExam() { return daysUntilExamFor(state); }

function applyTheme() {
  const root = document.documentElement;
  if (platformState.theme === "dark") root.setAttribute("data-theme", "dark");
  else if (platformState.theme === "light") root.setAttribute("data-theme", "light");
  else root.removeAttribute("data-theme");
}

function setTheme(theme) {
  platformState.theme = theme;
  applyTheme();
  saveState();
  if (currentRoute === "settings") render();
}

// ==================== NAVIGATION & CHROME ====================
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
  const course = getActiveCourse();
  const rem = daysUntilExam();
  const cdText = rem > 0 ? `${rem} gün` : "Bugün";
  const sbCd = document.getElementById("sb-countdown");
  const mbCd = document.getElementById("mobile-countdown");
  if (sbCd) sbCd.textContent = cdText;
  if (mbCd) mbCd.textContent = rem > 0 ? `Sınava ${rem} gün` : "Sınav Günü";

  const bCode = document.getElementById("brand-code");
  const bTitle = document.getElementById("brand-title");
  if (bCode) bCode.textContent = course.id;
  if (bTitle) bTitle.textContent = course.shortName;
  if (typeof document !== "undefined") {
    document.title = `SPL ${course.id} — ${course.name} | SPL Çalışma Platformu`;
  }

  const sel = document.getElementById("course-select");
  if (sel && sel.value !== course.id) sel.value = course.id;
  document.querySelectorAll("[data-course]").forEach(el => {
    const cid = el.dataset.course;
    el.classList.toggle("is-active", cid === course.id);
    el.setAttribute("aria-current", cid === course.id ? "true" : "false");
    const ring = document.getElementById("ring-" + cid);
    if (ring && COURSE_REGISTRY[cid]) { try { ring.style.setProperty("--p", computeMetrics(cid).coveragePct + "%"); } catch (e) {} }
  });
  const sbDate = document.getElementById("sb-exam-date");
  if (sbDate && state.examDate) sbDate.textContent = new Date(state.examDate + "T00:00:00").toLocaleDateString("tr-TR", { day: "numeric", month: "long" });

  const printedPage = Math.max(1, (state.pdf.page || 1) + (state.pdf.offset || 0));
  const sbPos = document.getElementById("sb-reading-pos");
  if (sbPos) sbPos.textContent = `s.${printedPage}`;

  const cBadge = document.getElementById("nav-curr-badge");
  if (cBadge) cBadge.textContent = course.chapters.length;
  const qBadge = document.getElementById("nav-q-badge");
  if (qBadge) qBadge.textContent = course.questions.length;

  const reviewCount = getReviewQueueItems().length;
  const rBadge = document.getElementById("nav-review-badge");
  if (rBadge) {
    rBadge.textContent = reviewCount;
    rBadge.classList.toggle("hidden", reviewCount === 0);
  }

  const toolsBtn = document.querySelector('[data-nav="tools"] span');
  if (toolsBtn) toolsBtn.textContent = course.toolsMode === "accounting" ? "Muhasebe Stüdyosu" : "Mevzuat Araçları";

  const mTitle = document.getElementById("mobile-view-title");
  if (mTitle) mTitle.textContent = `${course.id} · ${NAV_TITLES[currentRoute] || ""}`;

  document.querySelectorAll("[data-nav]").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.nav === currentRoute);
  });
}

// ==================== LEARNING ENGINE (PER-COURSE) ====================
function addXP(amount) {
  const today = todayStr();
  if (state.dailyXP.date !== today) state.dailyXP = { date: today, xp: 0, goal: state.dailyXP.goal || 50 };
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

function getQStat(qid, cState) {
  const st = cState || state;
  if (!st.qStats[qid]) st.qStats[qid] = { attempts: 0, correct: 0, wrongStreak: 0, lastResult: null, lastAt: 0 };
  return st.qStats[qid];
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
  const elapsed = Math.min(180000, Math.max(1000, Date.now() - questionStartedAt));
  state.solveTimeMsTotal = (state.solveTimeMsTotal || 0) + elapsed;
  state.solveTimeCount = (state.solveTimeCount || 0) + 1;
  questionStartedAt = Date.now();

  if (isCorrect) { s.correct += 1; s.wrongStreak = 0; }
  else {
    s.wrongStreak += 1;
    const q = getQuestions().find(x => x.id === qid);
    if (q) {
      state.errorLogs.push({ id: "err_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6), qid: q.id, ch: q.ch, groupId: q.groupId, cat: inferErrorCategory(q), confirmed: false, ts: Date.now() });
      if (state.errorLogs.length > 600) state.errorLogs = state.errorLogs.slice(-600);
    }
  }
  scheduleQuestionSR(qid, isCorrect);
  addXP(isCorrect ? 5 : 2);
  saveState();
}

function updateErrorCategory(qid, cat) {
  for (let i = state.errorLogs.length - 1; i >= 0; i--) {
    if (state.errorLogs[i].qid === qid) { state.errorLogs[i].cat = cat; state.errorLogs[i].confirmed = true; break; }
  }
  saveState();
  render();
}

function getReviewQueueItems(cid) {
  const cId = cid || platformState.activeCourseId;
  const cState = platformState.courses[cId];
  const qs = getQuestions(cId);
  const now = Date.now();
  const items = [];
  for (const q of qs) {
    const st = cState.qStats[q.id];
    const sr = cState.qSR[q.id];
    const isWrong = st && st.attempts > 0 && (st.lastResult === false || st.wrongStreak > 0);
    const isDue = sr && sr.nextDue && sr.nextDue <= now;
    if (isWrong || isDue) {
      const lastErr = [...(cState.errorLogs || [])].reverse().find(e => e.qid === q.id);
      const errObj = ERROR_CATEGORIES.find(e => e.id === (lastErr ? lastErr.cat : inferErrorCategory(q)));
      const variations = qs.filter(x => x.groupId === q.groupId && x.id !== q.id);
      items.push({
        q, groupId: q.groupId || q.id, isWrong, isDue,
        errorCat: lastErr ? lastErr.cat : inferErrorCategory(q),
        errorLabel: errObj ? errObj.label : "Bilgi eksikliği",
        reason: isWrong ? `Son çözüm yanlış (${errObj ? errObj.label : "Bilgi eksikliği"})` : `Tekrar vadesi geldi (${sr.intervalLabel || "1-3-7 gün"})`,
        nextDue: sr ? sr.nextDue : now,
        variationId: variations.length > 0 ? variations[0].id : null
      });
    }
  }
  return items.sort((a, b) => (b.isWrong - a.isWrong) || (a.nextDue - b.nextDue));
}

function getDeduplicatedNotebook(items) {
  const byGroup = new Map();
  for (const it of items) {
    if (!byGroup.has(it.groupId)) byGroup.set(it.groupId, { ...it, mergedCount: 1 });
    else {
      const ex = byGroup.get(it.groupId);
      ex.mergedCount += 1;
      if (it.isWrong) ex.isWrong = true;
    }
  }
  return [...byGroup.values()];
}

function getChapterPageRange(chId) {
  const c = state.chapterPages && state.chapterPages[chId];
  if (c && c.start && c.end) return { start: Number(c.start), end: Number(c.end), calibrated: true };
  return { start: null, end: null, calibrated: false };
}

function getChapterForPrintedPage(printedPage) {
  const chs = getChapters();
  for (const ch of chs) {
    const r = getChapterPageRange(ch.id);
    if (r.calibrated && printedPage >= r.start && printedPage <= r.end) return ch;
  }
  return chs[0];
}

function computeChapterStats(chId, cid) {
  const cId = cid || platformState.activeCourseId;
  const cState = platformState.courses[cId];
  const qs = getQuestions(cId).filter(q => q.ch === chId);
  let solved = 0, correct = 0, attempts = 0, mastered = 0, due = 0;
  const now = Date.now();
  for (const q of qs) {
    const s = cState.qStats[q.id];
    const sr = cState.qSR[q.id];
    if (s && s.attempts > 0) {
      solved++; correct += s.correct; attempts += s.attempts;
      if (s.lastResult === true && s.correct / s.attempts >= 0.7) mastered++;
      if (s.lastResult === false || (sr && sr.nextDue && sr.nextDue <= now)) due++;
    }
  }
  const acc = attempts > 0 ? Math.round((correct / attempts) * 100) : null;
  let status = "Ölçülmedi", statusKey = "unmeasured", statusTone = "";
  if (solved > 0) {
    if (mastered >= Math.ceil(qs.length * 0.7) && acc >= 75) { status = "Öğrenildi"; statusKey = "learned"; statusTone = "tag-success"; }
    else if (acc < 60) { status = "Zayıf"; statusKey = "weak"; statusTone = "tag-danger"; }
    else { status = "Gelişiyor"; statusKey = "growing"; statusTone = "tag-warning"; }
  }
  return { total: qs.length, solved, attempts, acc, mastered, due, status, statusKey, statusTone };
}

function computeMetrics(cid) {
  const cId = cid || platformState.activeCourseId;
  const cState = platformState.courses[cId];
  const qs = getQuestions(cId);
  const chs = getChapters(cId);
  let uniqueSolved = 0, totalCorrect = 0, totalAnswers = 0;
  const groupPerf = {};
  for (const q of qs) {
    const s = cState.qStats[q.id];
    if (s && s.attempts > 0) {
      uniqueSolved++; totalCorrect += s.correct; totalAnswers += s.attempts;
      const g = q.groupId || q.id;
      if (!groupPerf[g]) groupPerf[g] = { c: 0, a: 0 };
      groupPerf[g].c += s.correct; groupPerf[g].a += s.attempts;
    }
  }
  const accuracy = totalAnswers > 0 ? Math.round((totalCorrect / totalAnswers) * 100) : null;
  const coveragePct = qs.length ? Math.round((uniqueSolved / qs.length) * 100) : 0;
  const gKeys = Object.keys(groupPerf);
  const variationPct = gKeys.length ? Math.round((gKeys.filter(k => groupPerf[k].c / groupPerf[k].a >= 0.7).length / gKeys.length) * 100) : 0;
  const recentExams = (cState.examHistory || []).slice(0, 3);
  const examAvg = recentExams.length ? Math.round(recentExams.reduce((s, e) => s + e.score, 0) / recentExams.length) : null;
  const sampleConfidence = Math.min(1, uniqueSolved / 40);
  const accVal = accuracy ?? 0;
  const rawScore = coveragePct * 0.35 + accVal * 0.25 + variationPct * 0.2 + (examAvg !== null ? examAvg : accVal) * 0.2;
  const readiness = uniqueSolved === 0 ? null : Math.round(rawScore * sampleConfidence);
  const readChaptersCount = chs.filter(c => cState.readChapters && cState.readChapters[c.id]).length;
  const readPct = chs.length ? Math.round((readChaptersCount / chs.length) * 100) : 0;
  const avgSec = cState.solveTimeCount > 0 ? Math.round((cState.solveTimeMsTotal / cState.solveTimeCount) / 1000) : null;
  return { uniqueSolved, totalAnswers, accuracy, coveragePct, variationPct, examAvg, readiness, readChaptersCount, readPct, totalQuestions: qs.length, totalChapters: chs.length, avgSec };
}

function computeAccountingBreakdown() {
  const qs = getQuestions("1015");
  const st = platformState.courses["1015"];
  const bucket = (pred) => {
    let c = 0, a = 0;
    for (const q of qs) {
      if (!pred(q)) continue;
      const s = st.qStats[q.id];
      if (s && s.attempts > 0) { c += s.correct; a += s.attempts; }
    }
    return a > 0 ? { acc: Math.round((c / a) * 100), attempts: a } : { acc: null, attempts: 0 };
  };
  return {
    theory: bucket(q => ["mevzuat", "istisna", "olumsuz", "oncul", "karsilastirma"].includes(q.type)),
    calcStatic: bucket(q => q.type === "hesaplama"),
    calcDynamic: st.calcStats.attempts > 0 ? { acc: Math.round((st.calcStats.correct / st.calcStats.attempts) * 100), attempts: st.calcStats.attempts } : { acc: null, attempts: 0 },
    journal: st.journalStats.attempts > 0 ? { acc: Math.round((st.journalStats.correct / st.journalStats.attempts) * 100), attempts: st.journalStats.attempts } : { acc: null, attempts: 0 },
    standards: bucket(q => q.ch === 8),
    taxSgk: bucket(q => q.ch === 6 || q.ch === 7)
  };
}

// ==================== SESSION ENGINE ====================
function stopExamTimer() { if (examTimerHandle) { clearInterval(examTimerHandle); examTimerHandle = null; } }
function formatSec(sec) {
  const m = Math.floor(Math.max(0, sec) / 60);
  const s = Math.max(0, sec) % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function startSession(opts) {
  stopExamTimer();
  const qs = opts.questions || [];
  if (qs.length === 0) { alert("Seçilen filtrelere uyan doğrulanmış soru bulunamadı."); return; }
  const rules = getActiveCourse().examRules;
  state.activeSession = {
    id: "sess_" + Date.now(),
    courseId: platformState.activeCourseId,
    title: opts.title || "Çalışma Testi",
    mode: opts.mode || "practice",
    kind: opts.kind || "custom",
    qIds: qs.map(q => q.id),
    idx: 0,
    selected: Array(qs.length).fill(null),
    checked: Array(qs.length).fill(false),
    eliminated: Array.from({ length: qs.length }, () => []),
    startTime: Date.now(),
    durationSec: opts.durationSec || (opts.mode === "exam" ? rules.durationMinutes * 60 : null),
    remainingSec: opts.durationSec || (opts.mode === "exam" ? rules.durationMinutes * 60 : null),
    finished: false,
    result: null
  };
  questionStartedAt = Date.now();
  uiState.solveView = "session";
  uiState.reportOpenFor = null;
  saveState();
  if (state.activeSession.mode === "exam" && state.activeSession.remainingSec) startSessionTimer();
  navigate(opts.kind === "official_exam" ? "exams" : "solve");
}

function startSessionTimer() {
  stopExamTimer();
  examTimerHandle = setInterval(() => {
    const sess = state.activeSession;
    if (!sess || sess.finished || sess.mode !== "exam" || sess.remainingSec === null) { stopExamTimer(); return; }
    sess.remainingSec = Math.max(0, sess.remainingSec - 1);
    const el = document.getElementById("session-timer");
    if (el) el.textContent = formatSec(sess.remainingSec);
    if (sess.remainingSec <= 0) finishSession();
  }, 1000);
}

function getSessionQuestions(sess) {
  const qs = getQuestions();
  return sess ? sess.qIds.map(id => qs.find(q => q.id === id)).filter(Boolean) : [];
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
  const q = getQuestions().find(x => x.id === sess.qIds[sess.idx]);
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
  if (pos >= 0) arr.splice(pos, 1); else arr.push(oi);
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
  state.reportedIssues.unshift({ id: "rep_" + Date.now(), qid, note: note || "İnceleme talep edildi", date: new Date().toLocaleDateString("tr-TR") });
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
    questionStartedAt = Date.now();
    uiState.reportOpenFor = null;
    saveState();
    render();
  }
}

function jumpSession(i) {
  const sess = state.activeSession;
  if (!sess || i < 0 || i >= sess.qIds.length) return;
  sess.idx = i;
  questionStartedAt = Date.now();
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
  const rules = getActiveCourse().examRules;
  let correct = 0;
  qs.forEach((q, i) => {
    const sel = sess.selected[i];
    const ok = sel === q.ans;
    if (ok) correct++;
    if (sel !== null && !sess.checked[i]) { sess.checked[i] = true; recordAnswer(q.id, ok); }
  });
  const elapsedSec = Math.round((Date.now() - sess.startTime) / 1000);
  const score = sess.kind === "official_exam" ? correct * rules.pointsPerQuestion : Math.round((correct / qs.length) * 100);
  sess.result = { date: new Date().toLocaleDateString("tr-TR"), correct, total: qs.length, score, elapsedSec, kind: sess.kind };
  if (sess.kind === "official_exam") {
    state.examHistory.unshift(sess.result);
    if (state.examHistory.length > 30) state.examHistory = state.examHistory.slice(0, 30);
  }
  saveState();
  render();
}

function exitSession() {
  if (state.activeSession && state.activeSession.kind === "official_exam" && !state.activeSession.finished) {
    if (!confirm("Deneme sınavından çıkmak istiyor musun? İlerlemen kaydedilecek.")) return;
    stopExamTimer();
    navigate("today");
    return;
  }
  uiState.solveView = "builder";
  render();
}

function solveSimilarQuestion(qid) {
  const qs = getQuestions();
  const current = qs.find(x => x.id === qid);
  if (!current) return;
  const others = qs.filter(x => x.groupId === current.groupId && x.id !== qid);
  const pool = others.length > 0 ? others : qs.filter(x => x.ch === current.ch && x.id !== qid);
  if (!pool.length) return;
  pool.sort((a, b) => getQStat(a.id).attempts - getQStat(b.id).attempts);
  startSession({ title: `Benzer Soru — ${getChapters().find(c => c.id === current.ch)?.short || ""}`, mode: "practice", questions: pool.slice(0, 5) });
}

function jumpToPdfForChapter(chId) {
  const r = getChapterPageRange(chId);
  if (r.calibrated) { state.pdf.page = Math.max(1, r.start - (state.pdf.offset || 0)); saveState(); }
  navigate("pdf");
}

// ==================== TEST BUILDER ====================
function shuffle(arr) { return arr.slice().sort(() => Math.random() - 0.5); }

function getBuilderMatchingPool() {
  const b = uiState.builder;
  const qsAll = getQuestions();
  let pool = [];
  if (b.primary === "mistakes") {
    const items = getReviewQueueItems();
    const qs = items.map(it => (it.variationId ? qsAll.find(x => x.id === it.variationId) : it.q)).filter(Boolean);
    pool = [...new Map(qs.map(q => [q.id, q])).values()];
  } else if (b.primary === "read_pages") {
    const ps = Number(b.pageStart), pe = Number(b.pageEnd);
    if (ps > 0 && pe >= ps) {
      const chSet = new Set();
      for (const c of getChapters()) {
        const r = getChapterPageRange(c.id);
        if (r.calibrated && !(r.end < ps || r.start > pe)) chSet.add(c.id);
      }
      pool = qsAll.filter(q => (q.splPage && q.splPage >= ps && q.splPage <= pe) || chSet.has(q.ch));
    } else {
      const readChIds = new Set(getChapters().filter(c => state.readChapters && state.readChapters[c.id]).map(c => c.id));
      pool = qsAll.filter(q => readChIds.has(q.ch));
    }
  } else if (b.primary === "chapter") {
    pool = qsAll.filter(q => q.ch === Number(b.ch));
  } else {
    pool = qsAll.slice();
  }
  if (b.diff !== "all") pool = pool.filter(q => q.diff === b.diff);
  if (b.type === "past_pattern") pool = pool.filter(q => q.pastPattern);
  else if (b.type !== "all") pool = pool.filter(q => q.type === b.type);
  return pool;
}

function launchOfficialExam() {
  const course = getActiveCourse();
  const qsAll = course.questions;
  const picked = [], used = new Set(), usedKnowledge = new Set();
  const canPick = q => !used.has(q.id) && !usedKnowledge.has(q.knowledge_id || q.groupId || q.id);
  const take = q => { picked.push(q); used.add(q.id); usedKnowledge.add(q.knowledge_id || q.groupId || q.id); };

  for (const ch of course.chapters) {
    const pool = shuffle(qsAll.filter(q => q.ch === ch.id && canPick(q)));
    if (pool.length) take(pool[0]);
  }
  for (const chId of (course.heavyChapters || [])) {
    if (picked.length >= course.examRules.questionCount) break;
    const pool = shuffle(qsAll.filter(q => q.ch === chId && canPick(q)));
    if (pool.length) take(pool[0]);
  }
  while (picked.length < course.examRules.questionCount) {
    const pool = shuffle(qsAll.filter(canPick));
    if (!pool.length) break;
    take(pool[0]);
  }
  startSession({
    title: `${course.code} e-LS Deneme Sınavı (${course.examRules.questionCount} Soru)`,
    mode: "exam",
    kind: "official_exam",
    questions: shuffle(picked),
    durationSec: course.examRules.durationMinutes * 60
  });
}

function launchBuilderTest() {
  const b = uiState.builder;
  if (b.primary === "exam") { launchOfficialExam(); return; }
  const pool = getBuilderMatchingPool();
  if (pool.length === 0) return;
  const count = Math.min(pool.length, Math.max(1, Number(b.count) || 10));
  const titles = {
    read_pages: b.pageStart && b.pageEnd ? `Sayfa ${b.pageStart}–${b.pageEnd} Testi` : "Okuduğum Sayfalardan Test",
    chapter: `${getChapters().find(c => c.id === Number(b.ch))?.short || "Konu"} Testi`,
    karma: "Karma Çalışma Testi",
    mistakes: "Yanlışlar ve Tekrar Varyasyonları"
  };
  startSession({ title: `${titles[b.primary] || "Test"} (${count} Soru)`, mode: b.mode, kind: "custom", questions: shuffle(pool).slice(0, count) });
}

function widenBuilderFilters() { uiState.builder.diff = "all"; uiState.builder.type = "all"; render(); }
function saveCurrentPreset() {
  const b = uiState.builder;
  const label = b.primary === "chapter" ? (getChapters().find(c => c.id === Number(b.ch))?.short || "") : b.primary === "read_pages" ? (b.pageStart ? `s.${b.pageStart}-${b.pageEnd}` : "Okunan Sayfalar") : b.primary === "mistakes" ? "Yanlışlar" : "Karma";
  const name = `${label} · ${b.count} soru · ${b.mode === "exam" ? "Sınav Modu" : "Alıştırma Modu"}`;
  if (!state.savedPresets) state.savedPresets = [];
  state.savedPresets.unshift({ id: "pre_" + Date.now(), name, config: { ...b } });
  if (state.savedPresets.length > 6) state.savedPresets = state.savedPresets.slice(0, 6);
  saveState(); render();
}
function runSavedPreset(id) { const p = (state.savedPresets || []).find(x => x.id === id); if (!p) return; uiState.builder = { ...uiState.builder, ...p.config }; launchBuilderTest(); }
function deleteSavedPreset(id) { state.savedPresets = (state.savedPresets || []).filter(x => x.id !== id); saveState(); render(); }
function launchChapterTest(chId) {
  const ch = getChapters().find(c => c.id === chId);
  const qs = shuffle(getQuestions().filter(q => q.ch === chId));
  startSession({ title: `${ch.splCode} · ${ch.short}`, mode: "practice", questions: qs });
}

// ==================== DYNAMIC CALC & JOURNAL INTERACTIONS (1015) ====================
function generateDynamicProblem(templateId) {
  const tpls = getActiveCourse().calcTemplates || [];
  const tpl = templateId ? tpls.find(t => t.template_id === templateId) : tpls[Math.floor(Math.random() * tpls.length)];
  if (!tpl) return;
  uiState.calcCurrent = { tpl, problem: tpl.generate(), selected: null, checked: false };
  render();
}

function selectDynamicOption(oi) {
  if (!uiState.calcCurrent || uiState.calcCurrent.checked) return;
  uiState.calcCurrent.selected = oi;
  render();
}

function checkDynamicAnswer() {
  const c = uiState.calcCurrent;
  if (!c || c.checked || c.selected === null) return;
  c.checked = true;
  const ok = c.selected === c.problem.ans;
  state.calcStats.attempts = (state.calcStats.attempts || 0) + 1;
  if (ok) state.calcStats.correct = (state.calcStats.correct || 0) + 1;
  if (!state.calcStats.byTemplate) state.calcStats.byTemplate = {};
  const bt = state.calcStats.byTemplate[c.tpl.template_id] || { attempts: 0, correct: 0 };
  bt.attempts += 1;
  if (ok) bt.correct += 1;
  state.calcStats.byTemplate[c.tpl.template_id] = bt;
  addXP(ok ? 5 : 2);
  saveState();
  render();
}

function selectJournalScenario(idx) {
  uiState.journalIdx = idx;
  uiState.journalRows = [{ side: "B", code: "102", amount: "" }, { side: "A", code: "350", amount: "" }];
  uiState.journalFeedback = null;
  render();
}

function addJournalRow(side) {
  uiState.journalRows.push({ side, code: side === "B" ? "191" : "391", amount: "" });
  render();
}

function removeJournalRow(idx) {
  if (uiState.journalRows.length <= 2) return;
  uiState.journalRows.splice(idx, 1);
  render();
}

function checkJournalEntry() {
  const entries = getActiveCourse().journalEntries || [];
  const target = entries[uiState.journalIdx];
  if (!target) return;
  const userDebits = uiState.journalRows.filter(r => r.side === "B" && Number(r.amount) > 0);
  const userCredits = uiState.journalRows.filter(r => r.side === "A" && Number(r.amount) > 0);
  const sumB = userDebits.reduce((s, r) => s + Number(r.amount), 0);
  const sumA = userCredits.reduce((s, r) => s + Number(r.amount), 0);

  const issues = [];
  if (sumB === 0 || sumA === 0) issues.push("Borç ve Alacak tarafına en az birer geçerli tutar girilmelidir.");
  if (sumB !== sumA) issues.push(`Borç toplamı (${sumB.toLocaleString("tr-TR")} TL) ile Alacak toplamı (${sumA.toLocaleString("tr-TR")} TL) eşit değil.`);

  const matchSide = (expected, actual, label) => {
    const expMap = Object.fromEntries(expected.map(x => [x.code, x.amount]));
    const actMap = {};
    for (const r of actual) actMap[r.code] = (actMap[r.code] || 0) + Number(r.amount);
    for (const [code, amt] of Object.entries(expMap)) {
      if (!actMap[code]) issues.push(`${label} tarafında ${code} hesabı eksik.`);
      else if (actMap[code] !== amt) issues.push(`${label} tarafındaki ${code} hesabının tutarı ${amt.toLocaleString("tr-TR")} TL olmalıdır.`);
    }
    for (const code of Object.keys(actMap)) {
      if (!expMap[code]) issues.push(`${label} tarafında ${code} hesabı bu işlemde yer almamalıdır.`);
    }
  };
  matchSide(target.debits, userDebits, "Borç");
  matchSide(target.credits, userCredits, "Alacak");

  const ok = issues.length === 0;
  state.journalStats.attempts = (state.journalStats.attempts || 0) + 1;
  if (ok) {
    state.journalStats.correct = (state.journalStats.correct || 0) + 1;
    if (!state.journalStats.solvedIds.includes(target.id)) state.journalStats.solvedIds.push(target.id);
  }
  uiState.journalFeedback = { ok, issues };
  addXP(ok ? 6 : 2);
  saveState();
  render();
}

// ==================== PDF.JS & FLASHCARDS & CTRL+K ====================
function handlePdfFileSelect(ev) {
  const file = ev.target.files[0]; if (!file) return;
  if (typeof pdfjsLib === "undefined") { pdfRuntime.error = "PDF.js yüklenemedi (çevrimdışı olabilirsiniz)."; render(); return; }
  pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
  const reader = new FileReader();
  reader.onload = async () => {
    try {
      pdfRuntime.error = null;
      const doc = await pdfjsLib.getDocument({ data: new Uint8Array(reader.result) }).promise;
      pdfRuntime.doc = doc; pdfRuntime.numPages = doc.numPages; state.pdf.fileName = file.name;
      if (state.pdf.page > doc.numPages) state.pdf.page = 1;
      saveState(); render(); renderPdfCanvas();
    } catch (e) { pdfRuntime.error = "PDF açılamadı: " + (e.message || ""); render(); }
  };
  reader.readAsArrayBuffer(file);
}
async function renderPdfCanvas() {
  if (!pdfRuntime.doc || pdfRuntime.rendering) return;
  const canvas = document.getElementById("pdf-canvas"); if (!canvas) return;
  pdfRuntime.rendering = true;
  try {
    const page = await pdfRuntime.doc.getPage(Math.max(1, Math.min(pdfRuntime.numPages, state.pdf.page || 1)));
    const vp = page.getViewport({ scale: state.pdf.zoom || 1.15 });
    canvas.height = vp.height; canvas.width = vp.width;
    await page.render({ canvasContext: canvas.getContext("2d"), viewport: vp }).promise;
  } finally { pdfRuntime.rendering = false; }
}
function stepPdfPage(delta) { state.pdf.page = Math.max(1, Math.min(pdfRuntime.numPages || 999, (state.pdf.page || 1) + delta)); saveState(); render(); if (pdfRuntime.doc) renderPdfCanvas(); }
function setPdfPage(val) { const n = Number(val); if (!n || n < 1) return; state.pdf.page = pdfRuntime.numPages ? Math.min(pdfRuntime.numPages, n) : n; saveState(); render(); if (pdfRuntime.doc) renderPdfCanvas(); }
function setPdfZoom(delta) { state.pdf.zoom = Math.max(0.6, Math.min(2.2, +((state.pdf.zoom || 1.15) + delta).toFixed(2))); saveState(); if (pdfRuntime.doc) renderPdfCanvas(); }
function addPdfPersonalNote(ev) {
  ev.preventDefault();
  const text = document.getElementById("pdf-note-text")?.value.trim(); if (!text) return;
  const printedPage = Math.max(1, (state.pdf.page || 1) + (state.pdf.offset || 0));
  const ch = getChapterForPrintedPage(printedPage);
  if (!state.pdf.notes) state.pdf.notes = [];
  state.pdf.notes.unshift({ id: "pn_" + Date.now(), pdfPage: state.pdf.page || 1, printedPage, ch: ch.id, text, date: new Date().toLocaleDateString("tr-TR") });
  saveState(); render();
}
function deletePdfNote(id) { state.pdf.notes = (state.pdf.notes || []).filter(n => n.id !== id); saveState(); render(); }
function startPdfRangeTest() {
  uiState.builder.primary = "read_pages";
  uiState.builder.pageStart = Number(document.getElementById("pdf-range-s")?.value) || "";
  uiState.builder.pageEnd = Number(document.getElementById("pdf-range-e")?.value) || "";
  uiState.solveView = "builder";
  navigate("solve");
}
function initPdfResizer() {
  const resizer = document.getElementById("pdf-resizer"), left = document.getElementById("pdf-panel-left"), ws = document.getElementById("pdf-workspace");
  if (!resizer || !left || !ws) return;
  let dragging = false;
  resizer.onmousedown = () => { dragging = true; document.body.style.userSelect = "none"; };
  window.onmousemove = e => {
    if (!dragging) return;
    const rect = ws.getBoundingClientRect();
    const pct = Math.max(35, Math.min(78, Math.round(((e.clientX - rect.left) / rect.width) * 100)));
    left.style.width = pct + "%"; state.pdf.leftWidthPct = pct;
  };
  window.onmouseup = () => { if (dragging) { dragging = false; document.body.style.userSelect = ""; saveState(); } };
}

function getFCStat(fid) { if (!state.fcStats[fid]) state.fcStats[fid] = { ease: 2.5, interval: 0, reps: 0, due: 0 }; return state.fcStats[fid]; }
function rateFlashcard(fid, quality) {
  const s = getFCStat(fid); const now = Date.now(); const scale = daysUntilExam() <= 10 ? 0.6 : 1;
  if (quality === 0) { s.reps = 0; s.interval = 0; s.ease = Math.max(1.3, s.ease - 0.2); s.due = now + 5 * 60000; }
  else {
    if (s.reps === 0) s.interval = 1;
    else if (s.reps === 1) s.interval = Math.max(1, Math.round(3 * scale));
    else s.interval = Math.max(1, Math.round(s.interval * (quality === 1 ? 1.2 : quality === 2 ? s.ease : s.ease * 1.3) * scale));
    s.reps += 1; if (quality === 1) s.ease = Math.max(1.3, s.ease - 0.15); if (quality === 3) s.ease = Math.min(3.0, s.ease + 0.15);
    s.due = now + s.interval * 86400000;
  }
  uiState.fcFlipped = false; addXP(3); saveState(); render();
}
function getDueFlashcards(chFilter) {
  const now = Date.now();
  return getFlashcards().filter(c => (!chFilter || chFilter === "all" || c.ch === Number(chFilter)) && getFCStat(c.id).due <= now);
}

function openSearchModal() {
  const el = document.getElementById("cmd-palette"); if (!el) return;
  el.classList.remove("hidden");
  const inp = document.getElementById("cmd-input"); if (inp) { inp.value = ""; inp.focus(); }
  renderSearchResults("");
}
function closeSearchModal() { const el = document.getElementById("cmd-palette"); if (el) el.classList.add("hidden"); }
function renderSearchResults(query) {
  const box = document.getElementById("cmd-results"); if (!box) return;
  const course = getActiveCourse();
  const q = (query || "").trim().toLowerCase();
  if (!q) {
    box.innerHTML = `<div style="padding:18px 16px;font-size:13px;color:var(--text-muted);">${course.code} içinde kanun, standart, formül, süre veya soru arayın...</div>`;
    return;
  }
  const hits = [];
  for (const c of course.chapters) {
    if ((c.title + " " + c.lawRef + " " + c.short).toLowerCase().includes(q)) {
      hits.push({ kind: "Bölüm", title: `${c.splCode} · ${c.short}`, sub: c.lawRef, action: `closeSearchModal(); expandedChapters.add(${c.id}); navigate('curriculum');` });
    }
  }
  if (course.formulas) {
    for (const f of course.formulas) {
      if ((f.name + " " + f.ref + " " + f.purpose).toLowerCase().includes(q)) {
        hits.push({ kind: "Formül", title: f.name, sub: f.ref, action: `closeSearchModal(); uiState.acctToolsTab='formulas'; navigate('tools');` });
      }
    }
  }
  for (const item of course.questions) {
    if ((item.q + " " + item.lawRef + " " + item.exp).toLowerCase().includes(q)) {
      hits.push({ kind: "Soru", title: item.q.slice(0, 95) + (item.q.length > 95 ? "..." : ""), sub: item.lawRef, action: `closeSearchModal(); startSession({title:'Arama Sonucu',mode:'practice',questions:[getQuestions().find(x=>x.id==='${item.id}')]});` });
    }
    if (hits.length >= 14) break;
  }
  box.innerHTML = hits.length === 0
    ? `<div style="padding:18px 16px;font-size:13px;color:var(--text-muted);">"${esc(query)}" için sonuç bulunamadı.</div>`
    : hits.slice(0, 14).map(h => `<button class="cmd-item" onclick="${h.action}"><div><div style="font-size:13px;font-weight:500;">${esc(h.title)}</div><div style="font-size:11px;color:var(--text-muted);">${esc(h.sub)}</div></div><span class="tag">${h.kind}</span></button>`).join("");
}

// ==================== MAIN RENDER ====================
function render() {
  const main = document.getElementById("app-main"); if (!main) return;
  const isFocusedSession =
    (currentRoute === "solve" && uiState.solveView === "session" && state.activeSession && !state.activeSession.finished && state.activeSession.kind !== "official_exam") ||
    (currentRoute === "exams" && state.activeSession && state.activeSession.kind === "official_exam" && !state.activeSession.finished);
  const isSplitChecked = isFocusedSession && state.activeSession.mode === "practice" && state.activeSession.checked[state.activeSession.idx];

  document.body.classList.toggle("focus-mode", isFocusedSession);
  main.classList.toggle("full-bleed", currentRoute === "pdf");
  main.classList.toggle("wide", false);
  main.classList.toggle("narrow", isFocusedSession || (currentRoute === "solve" && uiState.solveView === "session" && !!state.activeSession) || (currentRoute === "exams" && !!state.activeSession && state.activeSession.kind === "official_exam"));

  if (currentRoute === "today") main.innerHTML = renderToday();
  else if (currentRoute === "pdf") { main.innerHTML = renderPdfWorkspace(); initPdfResizer(); if (pdfRuntime.doc) renderPdfCanvas(); }
  else if (currentRoute === "curriculum") main.innerHTML = renderCurriculum();
  else if (currentRoute === "solve") main.innerHTML = renderSolve();
  else if (currentRoute === "exams") main.innerHTML = renderExams();
  else if (currentRoute === "review") main.innerHTML = renderReview();
  else if (currentRoute === "tools") main.innerHTML = renderTools();
  else if (currentRoute === "performance") main.innerHTML = renderPerformance();
  else if (currentRoute === "sources") main.innerHTML = renderSources();
  else if (currentRoute === "settings") main.innerHTML = renderSettings();
}

// ==================== CALM WORKSPACE — UI HELPERS (read-only on learning state) ====================
const WS_NEG_RE = /(değildir|yanlıştır|hariçtir|hariç|yer almaz|yoktur|olamaz|aykırıdır|söylenemez|bulunmaz|gerekmez|edilemez)/i;

function wsIcon(name, size) {
  const s = size || 16;
  const paths = {
    sun: '<circle cx="8" cy="8" r="3" fill="currentColor"/><path d="M8 1v2M8 13v2M1 8h2M13 8h2M3 3l1.4 1.4M11.6 11.6L13 13M3 13l1.4-1.4M11.6 4.4L13 3" stroke="currentColor" stroke-width="1.3"/>',
    close: '<path d="M3 3l10 10M13 3L3 13" stroke="currentColor" stroke-width="1.5"/>',
    back: '<path d="M10 3L5 8l5 5" stroke="currentColor" stroke-width="1.5" fill="none"/>',
    chev: '<path d="M6 3.5L10.5 8 6 12.5" stroke="currentColor" stroke-width="1.5" fill="none"/>',
    book: '<path d="M2 3h5a1.5 1.5 0 0 1 1 .5V14a1.5 1.5 0 0 0-1-.5H2zM14 3H9a1.5 1.5 0 0 0-1 .5V14a1.5 1.5 0 0 1 1-.5h5z" fill="none" stroke="currentColor" stroke-width="1.3"/>',
    clock: '<circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M8 4.5V8l2.5 1.5" stroke="currentColor" stroke-width="1.3" fill="none"/>'
  };
  return `<svg width="${s}" height="${s}" viewBox="0 0 16 16" aria-hidden="true">${paths[name] || ""}</svg>`;
}

// Turkish 3rd-person possessive suffix after a numeral: 9'u, 7'si, 12'si, 40'ı
function trPoss(n) {
  const v = Math.abs(Math.round(n));
  const ones = { 1: "i", 2: "si", 3: "ü", 4: "ü", 5: "i", 6: "sı", 7: "si", 8: "i", 9: "u" };
  const tens = { 1: "u", 2: "si", 3: "u", 4: "ı", 5: "si", 6: "ı", 7: "i", 8: "i", 9: "ı" };
  let suf;
  if (v === 0) suf = "ı";
  else if (v % 10 !== 0) suf = ones[v % 10];
  else if (v % 100 !== 0) suf = tens[(v / 10) % 10];
  else if (v % 1000 !== 0) suf = "ü";
  else suf = "i";
  return `${v}’${suf}`;
}

function wsStem(q) {
  const safe = esc(q.q);
  const m = safe.match(WS_NEG_RE);
  if (!m) return { html: safe, neg: false };
  return { html: safe.replace(WS_NEG_RE, '<span class="neg">$1</span>'), neg: true };
}

// Learning status per subtopic (what the learner calls a "konu"); derived only from qStats / errorLogs.
function wsTopicStats(cid) {
  const cId = cid || platformState.activeCourseId;
  const cState = platformState.courses[cId];
  const map = {};
  for (const q of getQuestions(cId)) {
    const key = `${q.ch}|${q.subtopic || ""}`;
    if (!map[key]) map[key] = { key, cid: cId, ch: q.ch, label: q.subtopic || (getChapters(cId).find(c => c.id === q.ch)?.short || ""), total: 0, solved: 0, attempts: 0, correct: 0, lawRef: q.lawRef, qids: [] };
    const t = map[key];
    t.total++; t.qids.push(q.id);
    const s = cState.qStats[q.id];
    if (s && s.attempts > 0) { t.solved++; t.attempts += s.attempts; t.correct += s.correct; }
  }
  const errs = cState.errorLogs || [];
  return Object.values(map).map(t => {
    t.acc = t.attempts ? Math.round((t.correct / t.attempts) * 100) : null;
    const tErr = errs.filter(e => t.qids.includes(e.qid));
    const counts = {};
    tErr.forEach(e => { counts[e.cat] = (counts[e.cat] || 0) + 1; });
    const topCat = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];
    const catObj = topCat ? ERROR_CATEGORIES.find(c => c.id === topCat[0]) : null;
    t.topError = catObj ? catObj.label.toLowerCase() : null;
    t.level = t.acc === null ? 0 : t.acc >= 80 ? 5 : t.acc >= 65 ? 4 : t.acc >= 50 ? 3 : t.acc >= 35 ? 2 : 1;
    return t;
  });
}

function wsWeakTopics(cid, limit) {
  return wsTopicStats(cid)
    .filter(t => t.solved > 0 && t.acc !== null && t.acc < 75)
    .sort((a, b) => (a.acc - b.acc) || (b.attempts - a.attempts))
    .slice(0, limit || 5);
}

function wsMeter(level) {
  const cls = level <= 2 ? "lvl-weak" : level <= 3 ? "lvl-mid" : "lvl-good";
  return `<span class="ws-meter ${cls}" role="img" aria-label="Ustalık ${level} / 5">${[1, 2, 3, 4, 5].map(i => `<i class="${i <= level ? "on" : ""}"></i>`).join("")}</span>`;
}

// Focused test on one subtopic: wrong and unseen questions first, then the rest of the subtopic, topped up from the chapter.
// Selection stays within the existing question bank and uses startSession unchanged (see design/INTERFACE_CONTRACTS.md §2.4).
function launchTopicTest(ch, subtopic) {
  const all = getQuestions();
  const st = id => state.qStats[id];
  const rank = q => { const s = st(q.id); if (!s || !s.attempts) return 1; if (s.lastResult === false) return 0; return 2; };
  let pool = all.filter(q => q.ch === ch && (q.subtopic || "") === subtopic);
  pool = shuffle(pool).sort((a, b) => rank(a) - rank(b));
  const chapterExtra = shuffle(all.filter(q => q.ch === ch && (q.subtopic || "") !== subtopic)).sort((a, b) => rank(a) - rank(b));
  const picked = [...pool.slice(0, 8), ...chapterExtra].slice(0, 10);
  startSession({ title: `Konu testi · ${subtopic || getChapters().find(c => c.id === ch)?.short || ""}`, mode: "practice", kind: "custom", questions: picked });
}

// Variations of the questions missed in a session (same knowledge unit / group), never the same question ids.
function launchRemediation() {
  const sess = state.activeSession;
  if (!sess) return;
  const qs = getSessionQuestions(sess);
  const missed = qs.filter((q, i) => sess.selected[i] !== q.ans);
  if (!missed.length) return;
  const all = getQuestions();
  const used = new Set(sess.qIds);
  const out = [];
  const add = q => { if (q && !used.has(q.id) && out.length < 12) { used.add(q.id); out.push(q); } };
  for (const m of missed) {
    const unit = m.knowledge_id || m.groupId;
    shuffle(all.filter(q => unit && (q.knowledge_id || q.groupId) === unit)).slice(0, 2).forEach(add);
  }
  for (const m of missed) shuffle(all.filter(q => q.ch === m.ch && (q.subtopic || "") === (m.subtopic || ""))).slice(0, 2).forEach(add);
  for (const m of missed) shuffle(all.filter(q => q.ch === m.ch)).slice(0, 1).forEach(add);
  if (!out.length) { missed.forEach(m => { used.delete(m.id); add(m); }); }
  startSession({ title: `Pekiştirme · ${missed.length} kaçırılan soru`, mode: "practice", kind: "custom", questions: out });
}

function wsToggle(key, val) { uiState[key] = uiState[key] === val ? null : val; render(); }

// ==================== 1. BUGÜN ====================
function completeOnboarding(ev) {
  ev.preventDefault();
  const d = document.getElementById("ob-date")?.value;
  const p = Number(document.getElementById("ob-page")?.value) || 1;
  const mins = Number(document.getElementById("ob-mins")?.value) || 60;
  if (d) state.examDate = d;
  state.pdf.page = Math.max(1, p);
  state.dailyMinutes = mins;
  state.onboarded = true;
  saveState(); render();
}

function wsTodayPlan(course, m, reviewItems, weak, printedPage, activeChapter) {
  const tasks = [];
  const sess = state.activeSession;
  if (sess && !sess.finished) {
    const answered = sess.selected.filter(x => x !== null).length;
    tasks.push({
      id: "resume", title: `Yarım kalan testi bitir`, sub: `${esc(sess.title)} · ${answered} / ${sess.qIds.length} yanıtlandı`,
      min: sess.remainingSec ? `${Math.ceil(sess.remainingSec / 60)} dk kaldı` : "",
      why: "Seçimlerin kaydedildi. Kaldığın sorudan devam edersin; tamamladığında bu testin bilgi birimi analizi çıkar.",
      cta: "Teste dön", action: sess.kind === "official_exam" ? "navigate('exams')" : "uiState.solveView='session'; navigate('solve')"
    });
  }
  const wrongN = reviewItems.filter(it => it.isWrong).length;
  if (reviewItems.length > 0) {
    tasks.push({
      id: "review", title: `${reviewItems.length} soruyu tekrar et`,
      sub: `${wrongN > 0 ? `${wrongN} yanlış yanıtladığın` : ""}${wrongN > 0 && reviewItems.length - wrongN > 0 ? ", " : ""}${reviewItems.length - wrongN > 0 ? `${reviewItems.length - wrongN} tekrar vadesi gelen` : ""}`,
      min: `${Math.max(5, Math.round(reviewItems.length * 1.2))} dk`,
      why: "Yanlış yaptığın bilgiler, mümkünse aynı bilginin farklı bir soru kurgusuyla geri gelir. Doğru yanıtladıkça tekrar aralığı 1, 3 ve 7 güne uzar.",
      cta: "Tekrara başla", action: "uiState.builder.primary='mistakes'; uiState.builder.mode='practice'; launchBuilderTest()"
    });
  } else if (m.uniqueSolved > 0) {
    tasks.push({ id: "review", done: true, title: "Tekrar kuyruğu temiz", sub: "Bugün vadesi gelen soru yok", min: "", why: "", cta: "", action: "" });
  }
  if (weak.length > 0) {
    const w = weak[0];
    tasks.push({
      id: "focus", title: `Konu testi: ${esc(w.label)}`,
      sub: `${Math.min(10, getQuestions().filter(q => q.ch === w.ch).length)} soru · önce yanlışların ve görmediğin sorular`,
      min: "15 dk",
      why: `Bu konuda ${w.attempts} denemede ${w.correct} doğru yaptın (%${w.acc}).${w.topError ? ` Hataların çoğu: ${esc(w.topError)}.` : ""} Test, aynı konudan görmediğin sorularla ayrımı yeniden ölçer.`,
      cta: "Testi başlat", action: `launchTopicTest(${w.ch}, ${JSON.stringify(w.label).replace(/"/g, "&quot;")})`
    });
  } else {
    tasks.push({
      id: "focus", title: m.uniqueSolved === 0 ? "İlk ölçüm: 10 soruluk karma test" : "Karma test: 10 soru",
      sub: m.uniqueSolved === 0 ? "Hangi konularda güçlü olduğunu gösterir" : "Tüm müfredattan, görmediğin sorular dahil",
      min: "15 dk",
      why: m.uniqueSolved === 0 ? `${course.code} için henüz ölçüm yok. Bu test zayıf konuları bulur; bu sayfa ondan sonra sana özel plan çıkarır.` : "Ölçülen konularında belirgin bir zayıflık yok. Karma test, henüz ölçülmemiş konuları açığa çıkarır.",
      cta: "Testi başlat", action: "uiState.builder.primary='karma'; uiState.builder.count=10; uiState.builder.mode='practice'; launchBuilderTest()"
    });
  }
  if (course.id === "1015") {
    tasks.push({
      id: "calc", title: "Hesaplama alıştırması", sub: "Dinamik problemler · her açılışta yeni rakamlar", min: "10 dk",
      why: "Teminat, hakediş, KDV tevkifatı ve maliyet hesapları ezberle değil uygulayarak oturur. Problemler her seferinde farklı rakamlarla üretilir.",
      cta: "Alıştırmaya geç", action: "uiState.acctToolsTab='calc'; navigate('tools')"
    });
  }
  tasks.push({
    id: "read", title: `Okuma: s. ${printedPage}–${printedPage + (state.dailyPagesGoal || 15)}`,
    sub: `${esc(activeChapter.splCode || "")} · ${esc(activeChapter.short || "")}`, min: `${Math.round((state.dailyPagesGoal || 15) * 1.6)} dk`,
    why: "Kaldığın sayfadan devam edersin. Okuduğun aralıktan kısa bir test açmak için Soru çöz › Okuduğum sayfalardan seçeneğini kullan.",
    cta: "Okumaya geç", action: "navigate('pdf')"
  });
  return tasks;
}

function renderToday() {
  const course = getActiveCourse();
  const m = computeMetrics();
  const rem = daysUntilExam();
  const reviewItems = getReviewQueueItems();
  const lastExam = (state.examHistory || [])[0] || null;
  const printedPage = Math.max(1, (state.pdf.page || 1) + (state.pdf.offset || 0));
  const activeChapter = getChapterForPrintedPage(printedPage) || {};
  const weak = wsWeakTopics(course.id, 5);
  const showOnboarding = !state.onboarded && m.uniqueSolved === 0 && !lastExam;
  const todayLabel = new Date().toLocaleDateString("tr-TR", { weekday: "long", day: "numeric", month: "long" });
  const tasks = wsTodayPlan(course, m, reviewItems, weak, printedPage, activeChapter);
  const totalMin = tasks.filter(t => !t.done).reduce((s, t) => s + (parseInt(t.min, 10) || 0), 0);
  const firstOpen = tasks.find(t => !t.done);
  if (uiState.todayOpen === undefined) uiState.todayOpen = firstOpen ? firstOpen.id : null;
  if (!uiState.todayDone) uiState.todayDone = {};
  const examDateFormatted = state.examDate ? new Date(state.examDate + "T00:00:00").toLocaleDateString("tr-TR", { day: "numeric", month: "long" }) : "";

  let focusKicker, focusText;
  if (weak.length > 0) {
    const w = weak[0];
    focusKicker = `Bugünün odağı · ${course.code}`;
    focusText = `${esc(w.label)} konusunu sağlamlaştır. ${w.attempts} denemede ${w.correct} doğru; ${w.topError ? `hataların çoğu ${esc(w.topError)}.` : "bu konu en düşük isabetin."}`;
  } else if (m.uniqueSolved === 0) {
    focusKicker = `Başlangıç · ${course.code}`;
    focusText = `${course.questions.length} doğrulanmış soru hazır. Önce kısa bir karma testle nerede olduğunu ölçelim; plan ondan sonra sana göre şekillenir.`;
  } else {
    focusKicker = `Bugünün odağı · ${course.code}`;
    focusText = `Ölçülen konularında belirgin bir zayıflık yok. Henüz çalışmadığın bölümleri açmak ve tekrar kuyruğunu temiz tutmak yeterli.`;
  }

  const weekAgo = Date.now() - 7 * 86400000;
  const weekSolved = Object.values(state.qStats || {}).filter(s => s.lastAt && s.lastAt >= weekAgo).length;

  return `
    <header class="ws-head">
      <div class="ws-head-row">${wsIcon("sun", 26)}<h1 class="ws-title">Bugün</h1></div>
      <p class="ws-sub">${esc(todayLabel.charAt(0).toLocaleUpperCase("tr-TR") + todayLabel.slice(1))} · ${rem > 0 ? `Sınava ${rem} gün` : "Sınav günü"} · ${totalMin > 0 ? `${totalMin} dakikalık plan, sırayla` : "plan tamam"}</p>
    </header>

    ${showOnboarding ? `
      <form onsubmit="completeOnboarding(event)" class="ws-next" style="margin-top:0;">
        <h2>${course.code} çalışma planını belirle</h2>
        <p style="margin:0;font-size:14px;color:var(--text-secondary);">Sınav tarihin ve okuma konumun yalnızca bu tarayıcıda saklanır.</p>
        <div class="form-grid">
          <div><label class="field-label" for="ob-date">Sınav tarihi</label><input id="ob-date" type="date" class="input" value="${esc(state.examDate)}" /></div>
          <div><label class="field-label" for="ob-page">Okuduğun sayfa</label><input id="ob-page" type="number" min="1" class="input mono" value="${printedPage}" /></div>
          <div><label class="field-label" for="ob-mins">Günlük süre</label><select id="ob-mins" class="select">${[30, 45, 60, 90, 120].map(v => `<option value="${v}" ${(state.dailyMinutes || 60) === v ? "selected" : ""}>${v} dk / gün</option>`).join("")}</select></div>
        </div>
        <div class="ws-actions"><button type="submit" class="btn btn-primary">Planı kaydet</button><button type="button" class="btn btn-ghost" onclick="state.onboarded=true; saveState(); render();">Şimdi değil</button></div>
      </form>
    ` : ""}

    <section class="ws-focus" aria-label="Bugünün odağı">
      <span class="ws-focus-kicker">${focusKicker}</span>
      <p class="ws-focus-text">${focusText}</p>
    </section>

    <section class="ws-tasks" aria-label="Bugünün planı">
      ${tasks.map(t => {
        const done = t.done || !!uiState.todayDone[t.id];
        const open = !done && uiState.todayOpen === t.id && t.why;
        return `
        <div class="ws-task ${open ? "is-open" : ""} ${done ? "is-done" : ""}">
          <div class="ws-task-row">
            <button class="ws-check ${done ? "done" : ""}" role="checkbox" aria-checked="${done}" aria-label="${done ? "Tamamlandı" : "Tamamlandı olarak işaretle"}: ${t.title.replace(/"/g, "&quot;")}" ${t.done ? "disabled" : `onclick="uiState.todayDone['${t.id}']=!uiState.todayDone['${t.id}']; render();"`}>${done ? "✓" : ""}</button>
            <button class="ws-task-main" ${t.why ? `onclick="wsToggle('todayOpen','${t.id}')" aria-expanded="${!!open}"` : "disabled"}>
              <span class="ws-task-title">${t.title}</span>
              <span class="ws-task-sub">${t.sub}</span>
            </button>
            <span class="ws-task-meta">${t.min}</span>
          </div>
          ${open ? `
            <div class="ws-task-body">
              <p>${t.why}</p>
              <div class="ws-actions">
                <button class="btn btn-dark" onclick="${t.action}">${t.cta}</button>
                <span class="ws-hint">${t.id === "focus" || t.id === "review" ? "Alıştırma modu · cevap anında açıklanır" : ""}</span>
              </div>
            </div>` : ""}
        </div>`;
      }).join("")}
    </section>

    <section class="ws-section" aria-label="Kaldığın yerden">
      <h2 class="ws-section-title">Kaldığın yerden</h2>
      <button class="ws-line" onclick="navigate('pdf')">
        <span class="ws-line-main"><span class="ws-line-title">${esc(activeChapter.short || "Notlar")} · s. ${printedPage}</span><span class="ws-line-sub">${state.pdf.fileName ? esc(state.pdf.fileName) : "PDF çalışma alanı"}${activeChapter.lawRef ? ` · ${esc(activeChapter.lawRef)}` : ""}</span></span>
        <span class="ws-line-end">${wsIcon("book")}</span>
      </button>
      ${lastExam ? `
      <button class="ws-line" onclick="navigate('exams')">
        <span class="ws-line-main"><span class="ws-line-title">Son deneme: ${lastExam.score} puan</span><span class="ws-line-sub">${esc(lastExam.date)} · ${lastExam.correct} / ${lastExam.total} doğru · ${lastExam.score >= 60 ? "lisans ortalamasının üstünde" : lastExam.score >= 50 ? "modül barajı geçildi" : "baraj (50) altında"}</span></span>
        <span class="ws-line-end">${wsIcon("clock")}</span>
      </button>` : `
      <button class="ws-line" onclick="launchOfficialExam()">
        <span class="ws-line-main"><span class="ws-line-title">Henüz deneme çözmedin</span><span class="ws-line-sub">${course.examRules.questionCount} soru · ${course.examRules.durationMinutes} dakika · resmî format</span></span>
        <span class="ws-line-end">${wsIcon("clock")}</span>
      </button>`}
    </section>

    <section class="ws-section" aria-label="Zorlandığın konular">
      <h2 class="ws-section-title">Zorlandığın konular <span class="count">${weak.length ? `${weak.length} konu` : ""}</span></h2>
      ${weak.length === 0 ? `<div class="ws-empty">${m.uniqueSolved === 0 ? "İlk testten sonra isabeti en düşük konular burada sıralanır; birine dokunarak o konuya özel test açabilirsin." : "İsabeti %75’in altında kalan bir konu yok."}</div>` :
        weak.map(w => `
        <button class="ws-line" onclick="launchTopicTest(${w.ch}, ${JSON.stringify(w.label).replace(/"/g, "&quot;")})">
          <span class="ws-line-main"><span class="ws-line-title">${esc(w.label)}</span><span class="ws-line-sub">${esc(getChapters().find(c => c.id === w.ch)?.short || "")} · ${w.correct} / ${w.attempts} doğru${w.topError ? ` · ${esc(w.topError)}` : ""}</span></span>
          <span class="ws-line-end">${wsMeter(w.level)}</span>
        </button>`).join("")}
    </section>

    <p class="ws-note">
      ${m.uniqueSolved > 0 ? `Son 7 günde <strong>${weekSolved}</strong> farklı soru çözdün; genel isabetin <strong>%${m.accuracy}</strong>. ` : ""}${m.readiness !== null ? `Hazırlık göstergen <strong>%${m.readiness}</strong>. ` : ""}Sınav: <strong>${esc(examDateFormatted)}</strong>. <a href="#" onclick="navigate('performance'); return false;">İlerlemeyi aç</a>
    </p>
  `;
}

// ==================== 2. PDF ÇALIŞMA ALANI ====================
function renderPdfWorkspace() {
  const course = getActiveCourse();
  const pdfPage = state.pdf.page || 1;
  const offset = state.pdf.offset || 0;
  const printedPage = Math.max(1, pdfPage + offset);
  const activeCh = getChapterForPrintedPage(printedPage);
  const chQuestions = getQuestions().filter(q => q.ch === activeCh.id);
  const pageNotes = state.pdf.notes || [];
  const leftW = state.pdf.leftWidthPct || 58;

  return `
    <div id="pdf-workspace" class="pdf-workspace ${pdfRuntime.fullscreen ? "fullscreen" : ""}">
      <div id="pdf-panel-left" class="pdf-panel-left" style="width:${pdfRuntime.fullscreen ? "100%" : leftW + "%"};">
        <div class="pdf-toolbar">
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
            <label class="btn btn-sm btn-primary" style="cursor:pointer;">${pdfRuntime.doc ? "PDF Değiştir" : `${course.code} PDF Aç`}<input type="file" accept=".pdf" onchange="handlePdfFileSelect(event)" class="hidden" /></label>
            <button class="btn btn-sm" onclick="stepPdfPage(-1)" aria-label="Önceki sayfa">←</button>
            <span class="mono">PDF</span>
            <input type="number" min="1" class="input mono" style="width:58px;height:28px;padding:2px 6px;" value="${pdfPage}" onchange="setPdfPage(this.value)" aria-label="PDF sayfa" />
            <span class="mono" style="color:var(--text-muted);">/ ${pdfRuntime.numPages || "?"}</span>
            <button class="btn btn-sm" onclick="stepPdfPage(1)" aria-label="Sonraki sayfa">→</button>
          </div>
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
            <label style="display:flex;align-items:center;gap:4px;color:var(--text-muted);"><span>Basılı: s.<strong class="mono" style="color:var(--text);">${printedPage}</strong></span><input type="number" class="input mono" style="width:52px;height:28px;padding:2px 6px;" value="${offset}" onchange="state.pdf.offset=Number(this.value)||0; saveState(); render();" aria-label="Sayfa ofseti" /></label>
            <button class="btn btn-sm" onclick="setPdfZoom(-0.15)">−</button>
            <button class="btn btn-sm" onclick="setPdfZoom(0.15)">+</button>
            <button class="btn btn-sm" onclick="pdfRuntime.fullscreen=!pdfRuntime.fullscreen; render();">${pdfRuntime.fullscreen ? "Paneli Göster" : "Tam Ekran"}</button>
          </div>
        </div>
        <div class="pdf-canvas-wrap">
          ${pdfRuntime.error ? `<div class="surface" style="padding:12px 16px;border-color:var(--danger-border);color:var(--danger);font-size:13px;">${esc(pdfRuntime.error)}</div>` : ""}
          ${pdfRuntime.doc ? `<canvas id="pdf-canvas"></canvas>` : `
            <div class="empty-state" style="max-width:460px;margin:auto;">
              <h3>${course.code} Ders Notu PDF Okuyucu</h3>
              <p>Bilgisayarındaki resmî <strong>${course.code}</strong> PDF dosyasını açarak yan panelde özet, notlar ve ilgili sayfa sorularıyla çalış.</p>
              <label class="btn btn-primary" style="cursor:pointer;">PDF Seç<input type="file" accept=".pdf" onchange="handlePdfFileSelect(event)" class="hidden" /></label>
              <p style="font-size:11px;color:var(--text-muted);margin-top:12px;">Sorular önceden doğrulanmış ${course.questions.length} soruluk yerel bankadan eşleştirilir.</p>
            </div>
          `}
        </div>
      </div>
      <div id="pdf-resizer" class="pdf-resizer"></div>
      <div class="pdf-panel-right">
        <div class="pdf-toolbar" style="justify-content:flex-start;gap:16px;">
          <button class="subtab ${pdfRuntime.rightTab === "mini" ? "active" : ""}" style="padding:4px 0;" onclick="pdfRuntime.rightTab='mini'; render();">Mini Test (${chQuestions.length})</button>
          <button class="subtab ${pdfRuntime.rightTab === "summary" ? "active" : ""}" style="padding:4px 0;" onclick="pdfRuntime.rightTab='summary'; render();">Özet</button>
          <button class="subtab ${pdfRuntime.rightTab === "notes" ? "active" : ""}" style="padding:4px 0;" onclick="pdfRuntime.rightTab='notes'; render();">Notlarım (${pageNotes.length})</button>
        </div>
        <div class="pdf-right-body">
          ${pdfRuntime.rightTab === "mini" ? `
            <div style="margin-bottom:14px;"><div class="page-eyebrow">Aktif Bölüm (s.${printedPage})</div><div style="font-weight:600;font-size:14px;">${activeCh.splCode} · ${esc(activeCh.short)}</div></div>
            <div class="surface-subtle" style="padding:12px;margin-bottom:14px;">
              <div style="font-size:12px;font-weight:600;margin-bottom:8px;">Sayfa Aralığından Test Oluştur</div>
              <div style="display:flex;gap:6px;align-items:center;">
                <input id="pdf-range-s" type="number" min="1" class="input mono" style="height:30px;" value="${Math.max(1, printedPage - 10)}" />
                <span>–</span>
                <input id="pdf-range-e" type="number" min="1" class="input mono" style="height:30px;" value="${printedPage}" />
                <button class="btn btn-sm btn-primary" onclick="startPdfRangeTest()">Oluştur</button>
              </div>
            </div>
            <div class="list-clean">
              ${chQuestions.slice(0, 6).map((q, idx) => `<div class="list-row list-row-clickable" onclick="startSession({title:'PDF Mini Test · ${esc(activeCh.short)}',mode:'practice',questions:getQuestions().filter(x=>x.ch===${activeCh.id}).slice(${idx})})"><div style="font-size:12.5px;line-height:1.45;">${esc(q.q.slice(0, 110))}${q.q.length > 110 ? "..." : ""}</div><span class="tag">Çöz</span></div>`).join("")}
            </div>
          ` : pdfRuntime.rightTab === "summary" ? `
            <div style="margin-bottom:12px;"><div class="page-eyebrow">${activeCh.splCode} · ${esc(activeCh.lawRef)}</div><h3 style="margin:0;font-size:15px;font-weight:600;">${esc(activeCh.short)}</h3></div>
            <ul style="margin:0;padding-left:18px;display:flex;flex-direction:column;gap:8px;font-size:13px;line-height:1.6;color:var(--text-secondary);">${activeCh.notes.map(n => `<li>${esc(n)}</li>`).join("")}</ul>
          ` : `
            <form onsubmit="addPdfPersonalNote(event)" style="display:flex;flex-direction:column;gap:8px;margin-bottom:16px;">
              <label class="field-label" for="pdf-note-text">s.${printedPage} için kişisel not ekle</label>
              <textarea id="pdf-note-text" class="textarea" placeholder="Önemli kural, formül veya hatırlatma..."></textarea>
              <div style="display:flex;justify-content:flex-end;"><button type="submit" class="btn btn-sm btn-primary">Kaydet</button></div>
            </form>
            ${pageNotes.length === 0 ? `<div style="font-size:13px;color:var(--text-muted);text-align:center;padding:20px;">Henüz not eklenmedi.</div>` : `<div class="list-clean">${pageNotes.map(n => `<div class="list-row" style="align-items:flex-start;"><div style="flex:1;cursor:pointer;" onclick="setPdfPage(${n.pdfPage})"><div style="font-size:11px;color:var(--accent);font-weight:600;margin-bottom:2px;" class="mono">Basılı s.${n.printedPage} · ${esc(n.date)}</div><div style="font-size:13px;">${esc(n.text)}</div></div><button class="btn btn-sm btn-ghost" onclick="deletePdfNote('${n.id}')">Sil</button></div>`).join("")}</div>`}
          `}
        </div>
      </div>
    </div>
  `;
}

// ==================== 3. SORU ÇÖZ ====================
function renderSolve() {
  if (uiState.solveView === "session" && state.activeSession && state.activeSession.kind !== "official_exam") {
    return renderSessionWorkspace(state.activeSession);
  }
  const course = getActiveCourse();
  const b = uiState.builder;
  const matching = getBuilderMatchingPool();
  const requested = b.primary === "exam" ? course.examRules.questionCount : Number(b.count) || 10;
  const insufficient = b.primary !== "exam" && matching.length < requested;
  const presets = state.savedPresets || [];
  const hasActive = state.activeSession && !state.activeSession.finished && state.activeSession.kind !== "official_exam";

  return `
    <div class="page-header">
      <div>
        <div class="page-eyebrow">${course.code} · ${course.questions.length} Doğrulanmış Soru</div>
        <h1 class="page-title">Soru Çöz</h1>
      </div>
      <div style="display:flex;gap:8px;">
        ${course.id === "1015" ? `<button class="btn" onclick="uiState.acctToolsTab='calc'; navigate('tools');">Dinamik Hesaplama (20)</button>` : ""}
        ${hasActive ? `<button class="btn btn-primary" onclick="uiState.solveView='session'; render();">Aktif Teste Dön (${state.activeSession.idx + 1}/${state.activeSession.qIds.length}) →</button>` : ""}
      </div>
    </div>

    <div class="preset-grid">
      ${[
        ["read_pages", "Okuduğum sayfalardan", "Sayfa aralığı veya okunanlar"],
        ["chapter", "Konu testi", `${course.chapters.length} bölümden biri`],
        ["karma", "Karma test", "Tüm müfredattan"],
        ["mistakes", "Yanlışları tekrar et", `${getReviewQueueItems().length} kuyruk sorusu`],
        ["exam", "Genel deneme", "25 soru · 45 dk"]
      ].map(([id, title, sub]) => `<button class="preset-btn ${b.primary === id ? "active" : ""}" onclick="uiState.builder.primary='${id}'; render();"><strong>${title}</strong><span>${sub}</span></button>`).join("")}
    </div>

    <div class="surface section-block" style="padding:20px;">
      ${b.primary === "chapter" ? `
        <div style="margin-bottom:16px;max-width:440px;">
          <label class="field-label" for="b-ch">Bölüm Seç</label>
          <select id="b-ch" class="select" onchange="uiState.builder.ch=this.value; render();">
            ${course.chapters.map(c => `<option value="${c.id}" ${String(b.ch) === String(c.id) ? "selected" : ""}>${c.splCode} · ${esc(c.short)} (${course.questions.filter(q => q.ch === c.id).length} soru)</option>`).join("")}
          </select>
        </div>
      ` : ""}

      ${b.primary === "read_pages" ? `
        <div class="form-grid" style="margin-bottom:12px;max-width:460px;">
          <div><label class="field-label" for="b-ps">Başlangıç Sayfası</label><input id="b-ps" type="number" min="1" class="input mono" value="${esc(b.pageStart)}" placeholder="Örn: 1" oninput="uiState.builder.pageStart=this.value; render();" /></div>
          <div><label class="field-label" for="b-pe">Bitiş Sayfası</label><input id="b-pe" type="number" min="1" class="input mono" value="${esc(b.pageEnd)}" placeholder="Örn: 60" oninput="uiState.builder.pageEnd=this.value; render();" /></div>
        </div>
        <p style="font-size:12px;color:var(--text-muted);margin:0 0 14px;">Sayfa aralığı boş bırakılırsa Müfredat'ta "Okundu" işaretlediğin bölümler kullanılır.</p>
      ` : ""}

      ${b.primary !== "exam" ? `
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:${b.showAdvanced ? "14px" : "0"};">
          <button class="btn btn-sm btn-ghost" onclick="uiState.builder.showAdvanced=!uiState.builder.showAdvanced; render();">${b.showAdvanced ? "▾ Gelişmiş filtreleri gizle" : "▸ Gelişmiş filtreler (Soru sayısı, zorluk, tür, mod)"}</button>
          <button class="btn btn-sm" onclick="saveCurrentPreset()">Ayarı Kaydet</button>
        </div>
        ${b.showAdvanced ? `
          <div class="form-grid" style="padding-top:12px;border-top:1px solid var(--border);margin-bottom:14px;">
            <div><label class="field-label" for="b-count">Soru Sayısı</label><select id="b-count" class="select" onchange="uiState.builder.count=Number(this.value); render();">${[5,10,15,20,25,40].map(n => `<option value="${n}" ${b.count === n ? "selected" : ""}>${n} soru</option>`).join("")}</select></div>
            <div><label class="field-label" for="b-diff">Zorluk</label><select id="b-diff" class="select" onchange="uiState.builder.diff=this.value; render();"><option value="all" ${b.diff === "all" ? "selected" : ""}>Tümü</option><option value="kolay" ${b.diff === "kolay" ? "selected" : ""}>Kolay</option><option value="orta" ${b.diff === "orta" ? "selected" : ""}>Orta</option><option value="zor" ${b.diff === "zor" ? "selected" : ""}>Zor</option></select></div>
            <div><label class="field-label" for="b-type">Soru Türü</label><select id="b-type" class="select" onchange="uiState.builder.type=this.value; render();"><option value="all" ${b.type === "all" ? "selected" : ""}>Tüm Türler</option>${Object.entries(QUESTION_TYPE_META).map(([k, v]) => `<option value="${k}" ${b.type === k ? "selected" : ""}>${v.label}</option>`).join("")}</select></div>
            <div><label class="field-label" for="b-mode">Çalışma Modu</label><select id="b-mode" class="select" onchange="uiState.builder.mode=this.value; render();"><option value="practice" ${b.mode === "practice" ? "selected" : ""}>Alıştırma Modu (Anlık Çözüm)</option><option value="exam" ${b.mode === "exam" ? "selected" : ""}>Sınav Modu (Sonunda Çözüm)</option></select></div>
          </div>
        ` : ""}
      ` : ""}

      <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;padding-top:14px;margin-top:12px;border-top:1px solid var(--border);">
        <div style="font-size:13px;">
          ${b.primary === "exam" ? `<strong>25 doğrulanmış soru</strong> · 45 dakika · Resmî SPL e-LS formatı`
            : `Eşleşen doğrulanmış soru: <strong class="mono">${matching.length}</strong>${insufficient ? ` <span class="tag tag-warning" style="margin-left:6px;">İstenen ${requested}, mevcut ${matching.length}</span>` : ""}`}
        </div>
        <div style="display:flex;gap:8px;align-items:center;">
          ${insufficient && (b.diff !== "all" || b.type !== "all") ? `<button class="btn btn-sm" onclick="widenBuilderFilters()">Filtreleri Genişlet</button>` : ""}
          <button class="btn btn-primary btn-lg" onclick="launchBuilderTest()" ${b.primary !== "exam" && matching.length === 0 ? "disabled" : ""}>
            ${b.primary === "exam" ? "25 Soruluk Denemeyi Başlat →" : `Testi Başlat (${Math.min(requested, matching.length)} Soru) →`}
          </button>
        </div>
      </div>
    </div>

    ${presets.length > 0 ? `<div class="section-block"><h3 class="section-heading"><span>Kayıtlı Test Ayarları</span></h3><div class="list-clean">${presets.map(p => `<div class="list-row"><span style="font-size:13px;font-weight:500;">${esc(p.name)}</span><div style="display:flex;gap:6px;"><button class="btn btn-sm btn-primary" onclick="runSavedPreset('${p.id}')">Başlat</button><button class="btn btn-sm btn-ghost" onclick="deleteSavedPreset('${p.id}')">Sil</button></div></div>`).join("")}</div></div>` : ""}
  `;
}

function renderSessionWorkspace(sess) {
  const qs = getSessionQuestions(sess);
  if (sess.finished) return renderSessionSummary(sess, qs);
  const i = sess.idx, q = qs[i]; if (!q) return "";
  const ch = getChapters().find(c => c.id === q.ch);
  const sel = sess.selected[i];
  const isPractice = sess.mode === "practice";
  const isOfficial = sess.kind === "official_exam";
  const isChecked = isPractice && sess.checked[i];
  const isFlagged = !!(state.flaggedQuestions && state.flaggedQuestions[q.id]);
  const elimSet = new Set(sess.eliminated[i] || []);
  const pRange = getChapterPageRange(q.ch);
  const pageText = q.splPage ? `SPL s. ${q.splPage}` : pRange.calibrated ? `SPL s. ${pRange.start}–${pRange.end}` : "";
  const srcs = getSources();
  const primarySource = srcs.find(s => s.chapters.includes(q.ch)) || srcs[0];
  const wrongList = Array.isArray(q.wrongExps) ? q.wrongExps.map((w, oi) => ({ w, oi })).filter(x => x.oi !== q.ans && x.w && x.w !== GENERIC_WRONG_EXP) : [];
  const lastErr = isChecked && sel !== q.ans ? [...(state.errorLogs || [])].reverse().find(e => e.qid === q.id) : null;
  const matchingTrap = getTraps().find(t => t.ch === q.ch);
  const stem = wsStem(q);
  const typeLabel = (typeof QUESTION_TYPE_META !== "undefined" && QUESTION_TYPE_META[q.type]) ? QUESTION_TYPE_META[q.type].label : "";
  const sr = state.qSR[q.id];
  const qStat = state.qStats[q.id];
  const isLast = i === qs.length - 1;

  const ticks = qs.map((qq, qi) => {
    let c = "";
    if (qi === i) c = "cur";
    else if (isPractice && sess.checked[qi]) c = sess.selected[qi] === qq.ans ? "ok" : "bad";
    else if (sess.selected[qi] !== null) c = "ans";
    return `<i class="${c}"></i>`;
  }).join("");

  const opts = q.opts.map((opt, oi) => {
    const isSel = sel === oi, isElim = elimSet.has(oi);
    let st = isSel ? "is-sel" : "";
    let tag = "";
    if (isChecked) {
      st = oi === q.ans ? "is-ok" : isSel ? "is-bad" : "is-dim";
      tag = oi === q.ans ? "Doğru cevap" : isSel ? "Senin cevabın" : "";
    }
    const why = isChecked && isSel && oi !== q.ans && q.wrongExps && q.wrongExps[oi] && q.wrongExps[oi] !== GENERIC_WRONG_EXP ? q.wrongExps[oi] : "";
    return `
      <div class="ws-opt ${st} ${isElim && !isChecked ? "is-elim" : ""} ${isChecked ? "is-checked" : ""}">
        <button class="ws-opt-btn" onclick="selectOption(${oi})" ${isChecked ? "disabled" : ""} role="radio" aria-checked="${isSel}">
          <span class="ws-key">${LETTERS[oi]}</span>
          <span class="ws-opt-text">${esc(opt)}</span>
          <span class="ws-opt-tag">${tag}</span>
        </button>
        ${!isChecked ? `<button class="ws-elim" onclick="toggleEliminate(${oi})" aria-label="${LETTERS[oi]} seçeneğini ${isElim ? "geri al" : "ele"}" title="${isElim ? "Geri al" : "Ele"}">${isElim ? "geri" : "ele"}</button>` : ""}
        ${why ? `<p class="ws-opt-why">${esc(why)}</p>` : ""}
      </div>`;
  }).join("");

  const nextBtn = isLast
    ? `<button class="btn btn-dark" onclick="finishSession()">${isPractice ? "Testi bitir ve sonucu gör" : "Sınavı bitir"}</button>`
    : `<button class="btn ${isChecked || !isPractice ? "btn-dark" : ""}" onclick="navSession(1)">Sonraki soru →</button>`;

  const explanation = isChecked ? `
    <section class="ws-exp" aria-label="Cevap açıklaması">
      <div class="ws-verdict ${sel === q.ans ? "ok" : "bad"}">
        <h2>${sel === q.ans ? "Doğru." : "Bu kez olmadı."}</h2>
        <span>${sel === q.ans ? "" : `Doğru cevap ${LETTERS[q.ans]}`}</span>
      </div>
      <p class="ws-exp-text">${esc(q.exp)}</p>
      ${q.tip ? `<blockquote class="ws-rule">${esc(q.tip)}</blockquote>` : ""}
      ${q.conflictNote ? `<div class="ws-src" style="padding:10px 12px;border-radius:8px;background:var(--warning-soft);color:var(--warning);">${esc(q.conflictNote)}</div>` : ""}
      ${wrongList.length ? `
        <div>
          <div class="ws-label">Diğer seçenekler neden yanlış?</div>
          ${wrongList.map(x => `<div class="ws-wrong"><b>${LETTERS[x.oi]}</b><span>${esc(x.w)}</span></div>`).join("")}
        </div>` : ""}
      ${(matchingTrap && matchingTrap.topic && matchingTrap.trap && sel !== q.ans) ? `<div class="ws-src"><strong>Dikkat · ${esc(matchingTrap.topic)}${matchingTrap.val ? ` (${esc(matchingTrap.val)})` : ""}:</strong> ${esc(matchingTrap.trap)}</div>` : ""}
      <div class="ws-src">
        <div><strong>Kaynak</strong> · ${esc(q.lawRef)}${pageText ? ` · ${esc(pageText)}` : ""} · <a href="#" onclick="jumpToPdfForChapter(${q.ch}); return false;">Notlarda aç</a>${primarySource && primarySource.url ? ` · <a href="${esc(primarySource.url)}" target="_blank" rel="noopener">${esc(primarySource.type)} ↗</a>` : ""}</div>
        <div><strong>Bu konu</strong> · ${esc(q.subtopic || (ch ? ch.short : ""))}${qStat && qStat.attempts > 1 ? ` · bugüne kadar ${qStat.attempts} denemede ${qStat.correct} doğru` : ""}${sr && sr.intervalLabel ? ` · ${sel === q.ans ? "tekrar" : "farklı bir kurguyla tekrar"} ${esc(sr.intervalLabel)} sonra` : ""}</div>
      </div>
      ${lastErr ? `
        <div>
          <div class="ws-label">Neden kaçırdın? <span style="font-weight:400;">Seçimin, tekrar sorularının türünü belirler.</span></div>
          <div class="ws-cause" role="group" aria-label="Hata nedeni">
            ${ERROR_CATEGORIES.filter(ec => getActiveCourse().toolsMode === "accounting" || ec.id !== "hesap").map(ec => `<button aria-pressed="${lastErr.cat === ec.id}" onclick="updateErrorCategory('${q.id}','${ec.id}')">${ec.label}</button>`).join("")}
          </div>
        </div>` : ""}
      <div class="ws-actions">
        ${nextBtn}
        <button class="btn" onclick="solveSimilarQuestion('${q.id}')">Benzer soru çöz</button>
        <button class="btn btn-ghost" onclick="uiState.reportOpenFor = uiState.reportOpenFor === '${q.id}' ? null : '${q.id}'; render();">Hata bildir</button>
      </div>
    </section>` : "";

  return `
    <div class="ws-sbar">
      <button class="ws-icon-btn" onclick="${isOfficial ? "exitSession()" : "exitSession()"}" aria-label="Testten çık">${wsIcon("close", 14)}</button>
      <div class="ws-sbar-mid">
        <div class="ws-sbar-top"><span>${esc(sess.title)}</span><span class="mono">${i + 1} / ${qs.length}</span></div>
        <div class="ws-ticks" role="progressbar" aria-valuenow="${i + 1}" aria-valuemin="1" aria-valuemax="${qs.length}" aria-label="Soru ${i + 1} / ${qs.length}">${qs.length <= 60 ? ticks : ""}</div>
      </div>
      <div class="ws-sbar-end">
        ${!isPractice && sess.remainingSec !== null ? `<span id="session-timer" class="ws-timer" aria-label="Kalan süre">${formatSec(sess.remainingSec)}</span>` : ""}
        ${isOfficial ? `<button class="btn btn-sm" onclick="if(confirm('Sınavı bitirmek istiyor musun?')) finishSession()">Bitir</button>` : `<button class="btn btn-sm" onclick="finishSession()">Bitir</button>`}
      </div>
    </div>

    ${uiState.reportOpenFor === q.id ? `<div class="ws-actions" style="margin-bottom:20px;"><input id="issue-note-input" class="input" style="flex:1;min-width:200px;" placeholder="Sorudaki olası hatayı kısaca yaz" /><button class="btn btn-sm btn-primary" onclick="submitIssueReport('${q.id}')">Kaydet</button><button class="btn btn-sm btn-ghost" onclick="uiState.reportOpenFor=null; render();">Vazgeç</button></div>` : ""}

    <article class="ws-q" aria-label="Soru">
      <div class="ws-q-meta">
        <span class="ws-q-num">Soru ${i + 1}</span>
        <span>${ch ? esc(ch.short) : ""}${q.subtopic ? ` · ${esc(q.subtopic)}` : ""}</span>
        <span>${esc(DIFF_LABELS[q.diff] || "")}${typeLabel ? ` · ${esc(typeLabel)}` : ""}${q.pastPattern ? " · Geçmiş sınavlarda benzeri çıktı" : ""}</span>
      </div>
      <p class="ws-stem">${stem.html}</p>
      ${stem.neg && !isChecked ? `<p class="ws-neg-note">Olumsuz soru kökü: listede olmayanı ya da yanlış olanı arıyorsun.</p>` : ""}
      <div class="ws-opts" role="radiogroup" aria-label="Cevap seçenekleri">${opts}</div>
      ${!isChecked ? `
        <div class="ws-q-foot">
          ${isPractice ? `<button class="btn btn-dark" onclick="checkPracticeAnswer()" ${sel === null ? "disabled" : ""}>Cevabı kontrol et</button>` : nextBtn}
          ${isPractice ? (isLast ? "" : `<button class="btn btn-ghost" onclick="navSession(1)">Atla</button>`) : ""}
          ${i > 0 ? `<button class="btn btn-ghost" onclick="navSession(-1)">← Önceki</button>` : ""}
          <button class="btn btn-ghost" onclick="toggleFlagQuestion('${q.id}')" aria-pressed="${isFlagged}">${isFlagged ? "İşaretlendi" : "İşaretle"}</button>
          <span class="ws-hint"><span class="kbd">A–E</span> seç · <span class="kbd">Enter</span> ${isPractice ? "kontrol" : "sonraki"} · <span class="kbd">F</span> işaretle</span>
        </div>` : ""}
      ${explanation}
    </article>

    ${!isPractice ? `<div class="ws-qgrid" aria-label="Sorular">${qs.map((qq, qi) => `<button class="${qi === i ? "current" : (state.flaggedQuestions && state.flaggedQuestions[qq.id]) ? "flagged" : sess.selected[qi] !== null ? "answered" : ""}" onclick="jumpSession(${qi})" aria-label="Soru ${qi + 1}">${qi + 1}</button>`).join("")}</div>` : ""}
  `;
}

function renderSessionSummary(sess, qs) {
  const r = sess.result;
  const isOfficial = sess.kind === "official_exam";
  const groups = {};
  qs.forEach((q, i) => {
    const key = `${q.ch}|${q.subtopic || ""}`;
    if (!groups[key]) groups[key] = { key, ch: q.ch, label: q.subtopic || (getChapters().find(c => c.id === q.ch)?.short || ""), items: [], correct: 0 };
    const ok = sess.selected[i] === q.ans;
    groups[key].items.push({ q, i, ok, sel: sess.selected[i] });
    if (ok) groups[key].correct++;
  });
  const gl = Object.values(groups).map(g => {
    g.total = g.items.length;
    g.status = g.correct === g.total ? "learned" : g.correct / g.total >= 0.5 ? "growing" : "weak";
    const errs = g.items.filter(x => !x.ok).map(x => [...(state.errorLogs || [])].reverse().find(e => e.qid === x.q.id)).filter(Boolean);
    const cat = errs.length ? ERROR_CATEGORIES.find(c => c.id === errs[0].cat) : null;
    g.errLabel = cat ? cat.label.toLowerCase() : null;
    return g;
  });
  const weakG = gl.filter(g => g.status === "weak"), midG = gl.filter(g => g.status === "growing"), okG = gl.filter(g => g.status === "learned");
  const missed = qs.filter((q, i) => sess.selected[i] !== q.ans);
  const blank = qs.filter((q, i) => sess.selected[i] === null).length;
  const avgSec = r.total ? Math.round(r.elapsedSec / r.total) : 0;

  let headline;
  if (isOfficial) {
    headline = `${r.score} puan. ${r.score >= 60 ? "Lisans ortalaması için gereken 60’ın üstündesin." : r.score >= 50 ? "Modül barajını (50) geçtin; lisans ortalaması için 60 gerekiyor." : "Modül barajı 50; bu denemede altında kaldın."}`;
  } else {
    const best = okG[0], worst = weakG[0] || midG[0];
    headline = `${r.total} sorudan ${trPoss(r.correct)} doğru.${best && worst ? ` ${esc(best.label)} oturdu; ${esc(worst.label)} tekrar istiyor.` : !worst && r.correct === r.total ? " Bu testteki konuların hepsi oturdu." : ""}`;
  }

  const errCounts = {};
  missed.forEach(q => { const e = [...(state.errorLogs || [])].reverse().find(x => x.qid === q.id); if (e) errCounts[e.cat] = (errCounts[e.cat] || 0) + 1; });
  const errLine = Object.entries(errCounts).sort((a, b) => b[1] - a[1]).map(([k, n]) => `${n} · ${(ERROR_CATEGORIES.find(c => c.id === k)?.label || k).toLowerCase()}`).join(", ");
  const nextWeak = wsWeakTopics(platformState.activeCourseId, 1)[0];

  const groupBlock = (list, title, cls) => list.length === 0 ? "" : `
    <section class="ws-section">
      <h2 class="ws-section-title ${cls}">${title} <span class="count">${list.length}</span></h2>
      ${list.map(g => {
        const open = uiState.sumOpen === g.key;
        return `
        <button class="ws-line" onclick="wsToggle('sumOpen', ${JSON.stringify(g.key).replace(/"/g, "&quot;")})" aria-expanded="${open}">
          <span class="ws-line-main"><span class="ws-line-title">${esc(g.label)}</span><span class="ws-line-sub">${esc(getChapters().find(c => c.id === g.ch)?.short || "")}${g.errLabel ? ` · hata: ${esc(g.errLabel)}` : ""}</span></span>
          <span class="ws-line-end"><span class="${g.status === "learned" ? "ws-ok" : g.status === "weak" ? "ws-bad" : ""}">${g.correct} / ${g.total}</span><span style="display:inline-flex;transform:${open ? "rotate(90deg)" : "none"}">${wsIcon("chev", 12)}</span></span>
        </button>
        ${open ? `<div class="ws-unit-qs">${g.items.map(x => `
          <div class="ws-unit-q"><span class="n">${x.i + 1}</span>
            <span><span style="display:block;">${esc(x.q.q.length > 150 ? x.q.q.slice(0, 150) + "…" : x.q.q)}</span>${!x.ok ? `<span style="display:block;margin-top:4px;color:var(--text-secondary);">${esc(x.q.exp)}</span>` : ""}</span>
            <span class="${x.ok ? "ws-ok" : "ws-bad"}">${x.ok ? "Doğru" : x.sel === null ? "Boş" : `${LETTERS[x.sel]} → ${LETTERS[x.q.ans]}`}</span>
          </div>`).join("")}</div>` : ""}`;
      }).join("")}
    </section>`;

  return `<div class="ws-summary">
    <header style="display:flex;flex-direction:column;gap:6px;">
      <a href="#" onclick="navigate('today'); return false;" class="ws-hint" style="display:inline-flex;align-items:center;gap:4px;">${wsIcon("back", 12)} Bugün</a>
      <span class="ws-hint" style="margin-top:14px;">${esc(sess.title)} · ${formatSec(r.elapsedSec)} · soru başına ${avgSec} sn${blank ? ` · ${blank} boş` : ""}</span>
      <h1 class="ws-res-title">${headline}</h1>
    </header>

    <section class="ws-next" aria-label="Sıradaki adım">
      <span class="ws-focus-kicker">Sıradaki adım</span>
      ${missed.length > 0 ? `
        <h2>Pekiştirme: kaçırdığın ${missed.length} sorunun konuları</h2>
        <ul>
          <li>Aynı bilgiler, bu testte görmediğin farklı soru kurgularıyla sorulur; ezber değil ayrım ölçülür.</li>
          ${errLine ? `<li>Hata türlerin: ${esc(errLine)}. Soru ekranında hata nedenini düzeltebilirsin.</li>` : ""}
          <li>Kaçırdığın sorular tekrar kuyruğuna eklendi; doğru yanıtladıkça aralık 1, 3 ve 7 güne uzar.</li>
        </ul>
        <div class="ws-actions"><button class="btn btn-dark" onclick="launchRemediation()">Pekiştirmeye başla</button><button class="btn" onclick="uiState.builder.primary='mistakes'; uiState.builder.mode='practice'; launchBuilderTest()">Tüm tekrar kuyruğu</button></div>
      ` : nextWeak ? `
        <h2>Sıradaki konu: ${esc(nextWeak.label)}</h2>
        <ul><li>Bu testte hepsi doğru. Ölçülen konular arasında isabeti en düşük olan bu (%${nextWeak.acc}).</li></ul>
        <div class="ws-actions"><button class="btn btn-dark" onclick="launchTopicTest(${nextWeak.ch}, ${JSON.stringify(nextWeak.label).replace(/"/g, "&quot;")})">Konu testini başlat</button></div>
      ` : `
        <h2>Yeni bir test</h2>
        <ul><li>Bu testte hepsi doğru ve zayıf konu görünmüyor. Henüz ölçülmeyen bölümler için karma test öneriyoruz.</li></ul>
        <div class="ws-actions"><button class="btn btn-dark" onclick="uiState.builder.primary='karma'; uiState.builder.count=10; launchBuilderTest()">Karma test: 10 soru</button></div>
      `}
    </section>

    ${groupBlock(weakG, "Tekrar gerekiyor", "is-danger")}
    ${groupBlock(midG, "Gelişiyor", "is-warning")}
    ${groupBlock(okG, "Oturdu", "")}

    <div class="ws-actions" style="margin-top:8px;">
      <button class="btn" onclick="${isOfficial ? "launchOfficialExam()" : "uiState.solveView='builder'; render();"}">${isOfficial ? "Yeni deneme" : "Yeni test oluştur"}</button>
      <button class="btn btn-ghost" onclick="navigate('today')">Bugün’e dön</button>
    </div>
  </div>`;
}

// ==================== 4. MÜFREDAT & 5. DENEMELER & 6. TEKRAR ====================
function toggleChapterExpand(chId) { if (expandedChapters.has(chId)) expandedChapters.delete(chId); else expandedChapters.add(chId); render(); }
function toggleChapterRead(chId) { if (!state.readChapters) state.readChapters = {}; state.readChapters[chId] = !state.readChapters[chId]; saveState(); render(); }
function saveChapterPage(chId, field, val) {
  if (!state.chapterPages) state.chapterPages = {};
  if (!state.chapterPages[chId]) state.chapterPages[chId] = { start: null, end: null };
  state.chapterPages[chId][field] = val ? Number(val) : null;
  saveState();
}

function renderCurriculum() {
  const course = getActiveCourse();
  const m = computeMetrics();
  const activeCourses = ["1019", "1015"];

  return `
    <header class="page-header" style="margin-bottom:20px;">
      <div>
        <div class="page-eyebrow">SPL Gayrimenkul Değerleme Lisansı · MKT 30.06.2026</div>
        <h1 class="page-title">Derslerim</h1>
        <p class="page-subtitle">Her dersin müfredatı, okuma ilerlemesi ve öğrenme performansı ayrı izlenir.</p>
      </div>
      <button class="btn btn-primary" onclick="uiState.builder.primary='read_pages'; uiState.solveView='builder'; navigate('solve');">Okunan Sayfalardan Test →</button>
    </header>

    <!-- Ders Çalışma Alanı Sekmeleri -->
    <div class="course-tabs" role="tablist" aria-label="Ders seçimi">
      ${activeCourses.map(cid => {
        const c = COURSE_REGISTRY[cid];
        const isAct = cid === course.id;
        return `
          <button class="course-tab ${isAct ? "active" : ""}" role="tab" aria-selected="${isAct}" onclick="switchCourse('${cid}')">
            <span>${c.code} · ${esc(c.name)}</span>
            <span class="course-tab-count">(${c.chapters.length} bölüm · ${c.questions.length} soru)</span>
          </button>
        `;
      }).join("")}
    </div>

    <!-- Aktif Ders Özet Şeridi (Okuma ve Öğrenme Ayrı) -->
    <section class="course-summary-bar" aria-label="Ders özeti">
      <div class="course-summary-metrics">
        <div>
          <div class="cs-stat-lbl">Okuma İlerlemesi</div>
          <div class="cs-stat-val">${m.readChaptersCount}/${m.totalChapters} bölüm (%${m.readPct})</div>
        </div>
        <div>
          <div class="cs-stat-lbl">Çözülen Soru</div>
          <div class="cs-stat-val">${m.uniqueSolved} / ${m.totalQuestions}</div>
        </div>
        <div>
          <div class="cs-stat-lbl">Öğrenme Doğruluğu</div>
          <div class="cs-stat-val">${m.accuracy !== null ? `%${m.accuracy}` : "Ölçülmedi"}</div>
        </div>
        <div>
          <div class="cs-stat-lbl">Tekrar Bekleyen</div>
          <div class="cs-stat-val">${getReviewQueueItems().length}</div>
        </div>
      </div>
      <div class="course-quick-links">
        <button class="btn btn-sm" onclick="navigate('tools')">${course.toolsMode === "accounting" ? "Muhasebe Stüdyosu" : "Mevzuat Araçları"}</button>
        <button class="btn btn-sm" onclick="navigate('sources')">Kaynaklar</button>
        <button class="btn btn-sm" onclick="navigate('performance')">İlerlemem</button>
      </div>
    </section>

    <!-- Genişletilebilir Müfredat Listesi -->
    <section class="chapter-list" aria-label="${course.code} konu listesi">
      <div class="chapter-list-head">
        <span>Bölüm ve Mevzuat Kapsamı</span>
        <span>Okuma</span>
        <span>Çözülen</span>
        <span>Öğrenme</span>
        <span style="text-align:right;">Çalışma</span>
      </div>
      ${course.chapters.map(ch => {
        const s = computeChapterStats(ch.id);
        const isRead = !!(state.readChapters && state.readChapters[ch.id]);
        const p = getChapterPageRange(ch.id);
        const isExp = expandedChapters.has(ch.id);
        return `
          <div class="chapter-item">
            <div class="chapter-row">
              <button class="chapter-trigger" onclick="toggleChapterExpand(${ch.id})" aria-expanded="${isExp}">
                <span class="chapter-title-line">
                  <span class="chapter-code">${isExp ? "▾" : "▸"} ${ch.splCode}</span>
                  <span>${esc(ch.short)}</span>
                </span>
                <span class="chapter-ref">${esc(ch.lawRef)}${p.calibrated ? ` · s.${p.start}–${p.end}` : ""}</span>
              </button>

              <div>
                <button class="read-pill ${isRead ? "is-read" : ""}" onclick="toggleChapterRead(${ch.id})">${isRead ? "Okundu" : "Okunmadı"}</button>
              </div>

              <div class="mono" style="font-size:13.5px;color:var(--text);">
                ${s.solved} / ${s.total}
                ${s.due > 0 ? `<div style="font-size:11px;color:var(--danger);">${s.due} tekrar</div>` : ""}
              </div>

              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                <span class="mono" style="font-size:13px;font-weight:500;">${s.acc !== null ? `%${s.acc}` : "Ölçülmedi"}</span>
                ${s.acc !== null ? `<span class="tag ${s.statusTone}">${s.status}</span>` : ""}
              </div>

              <div style="text-align:right;">
                <button class="btn btn-sm" onclick="launchChapterTest(${ch.id})">Test Çöz</button>
              </div>
            </div>

            ${isExp ? `
              <div class="chapter-detail">
                <div class="chapter-detail-top">
                  <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;">
                    <span style="font-size:12px;font-weight:600;color:var(--text-secondary);">Alt konular:</span>
                    ${(ch.subtopics || []).map(st => `<span class="tag">${esc(st)}</span>`).join("")}
                  </div>
                  <div style="display:flex;align-items:center;gap:6px;font-size:12px;">
                    <span style="color:var(--text-secondary);">SPL PDF sayfa:</span>
                    <input type="number" min="1" class="input mono" style="width:68px;height:30px;" placeholder="Baş" value="${p.start || ""}" onchange="saveChapterPage(${ch.id},'start',this.value)" />
                    <span>–</span>
                    <input type="number" min="1" class="input mono" style="width:68px;height:30px;" placeholder="Bit" value="${p.end || ""}" onchange="saveChapterPage(${ch.id},'end',this.value)" />
                  </div>
                </div>
                <ul class="chapter-notes">${ch.notes.map(n => `<li>${esc(n)}</li>`).join("")}</ul>
              </div>
            ` : ""}
          </div>
        `;
      }).join("")}
    </section>
  `;
}

function renderExams() {
  if (state.activeSession && state.activeSession.kind === "official_exam") return renderSessionWorkspace(state.activeSession);
  const course = getActiveCourse(), hist = state.examHistory || [];
  return `
    <div class="page-header">
      <div><div class="page-eyebrow">${course.code} · Resmî SPL e-LS Formatı</div><h1 class="page-title">Deneme Sınavları</h1><p class="page-subtitle">25 soru · 45 dakika · 4 puan/soru · Ders barajı 50, lisans ortalaması 60.</p></div>
      <button class="btn btn-primary" onclick="launchOfficialExam()">Yeni e-LS Denemesi Başlat</button>
    </div>
    ${hist.length === 0 ? `<div class="empty-state"><h3>${course.code} için henüz deneme çözülmedi</h3><p>25 soruluk resmî e-LS simülasyonu ile sınav temposunu test et.</p><button class="btn btn-dark" onclick="launchOfficialExam()">İlk Denemeyi Başlat</button></div>`
      : `<div class="table-wrap"><table class="data-table"><thead><tr><th>Tarih</th><th>Puan</th><th>Doğru / Toplam</th><th>Süre</th><th>Durum</th></tr></thead><tbody>${hist.map(e => `<tr><td class="mono">${esc(e.date)}</td><td class="mono" style="font-weight:600;">${e.score}</td><td class="mono">${e.correct}/${e.total}</td><td class="mono">${formatSec(e.elapsedSec)}</td><td><span class="tag ${e.score >= 60 ? "tag-success" : e.score >= 50 ? "tag-warning" : "tag-danger"}">${e.score >= 60 ? "≥60 Ortalama Üstü" : e.score >= 50 ? "50–59 Baraj Geçti" : "<50 Baraj Altı"}</span></td></tr>`).join("")}</tbody></table></div>`}
  `;
}

function renderReview() {
  const course = getActiveCourse();
  const items = getReviewQueueItems(), notebook = getDeduplicatedNotebook(items), dueCards = getDueFlashcards(uiState.fcFilter);
  return `
    <div class="page-header">
      <div><div class="page-eyebrow">${course.code} · Aralıklı Tekrar (1–3–7 Gün)</div><h1 class="page-title">Tekrar Kuyruğu</h1></div>
      ${items.length > 0 ? `<button class="btn btn-primary" onclick="uiState.builder.primary='mistakes'; launchBuilderTest();">Kuyruğu Varyasyonlarla Çöz (${items.length})</button>` : ""}
    </div>
    <div class="subtabs">
      <button class="subtab ${uiState.reviewTab === "notebook" ? "active" : ""}" onclick="uiState.reviewTab='notebook'; render();">Otomatik Yanlış Defteri (${notebook.length})</button>
      <button class="subtab ${uiState.reviewTab === "cards" ? "active" : ""}" onclick="uiState.reviewTab='cards'; render();">Bilgi Kartları (${dueCards.length})</button>
      <button class="subtab ${uiState.reviewTab === "traps" ? "active" : ""}" onclick="uiState.reviewTab='traps'; render();">Sınav Tuzakları (${course.traps.length})</button>
    </div>
    ${uiState.reviewTab === "notebook" ? renderNotebookTab(notebook) : uiState.reviewTab === "cards" ? renderFlashcardsTab(dueCards) : renderTrapsTab()}
  `;
}

function renderNotebookTab(notebook) {
  if (!notebook.length) return `<div class="empty-state"><h3>Yanlış defterin temiz</h3><p>Yanlış yaptığın veya tekrar vadesi gelen kavramlar burada birleştirilerek listelenir.</p><button class="btn btn-dark" onclick="navigate('solve')">Soru Çözmeye Başla</button></div>`;
  const chs = getChapters();
  return `<div class="list-clean">${notebook.map(it => `<div class="list-row" style="align-items:flex-start;"><div style="flex:1;"><div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:4px;"><span class="tag ${it.isWrong ? "tag-danger" : "tag-warning"}">${esc(it.reason)}</span><span class="tag">${esc(chs.find(c => c.id === it.q.ch)?.short || "")}</span><span class="tag">${esc(it.q.lawRef)}</span></div><div style="font-size:13px;font-weight:500;margin-bottom:4px;">${esc(it.q.tip || it.q.exp.slice(0, 140))}</div><div style="font-size:12px;color:var(--text-muted);">${esc(it.q.exp)}</div></div><button class="btn btn-sm btn-primary" onclick="solveSimilarQuestion('${it.q.id}')">Varyasyon Çöz</button></div>`).join("")}</div>`;
}

function renderFlashcardsTab(dueCards) {
  const card = dueCards[0], chs = getChapters();
  return `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;"><span style="font-size:13px;color:var(--text-muted);">Kalan kart: <strong class="mono">${dueCards.length}</strong> / ${getFlashcards().length}</span><select class="select" style="width:auto;" onchange="uiState.fcFilter=this.value; uiState.fcFlipped=false; render();"><option value="all">Tüm Bölümler</option>${chs.map(c => `<option value="${c.id}" ${String(uiState.fcFilter) === String(c.id) ? "selected" : ""}>${c.splCode} · ${esc(c.short)}</option>`).join("")}</select></div>
    ${!card ? `<div class="empty-state"><h3>Tüm kartlar tamamlandı</h3><p>Vadesi gelince kartlar otomatik olarak kuyruğa döner.</p></div>` : `<div class="surface" style="max-width:680px;margin:0 auto;padding:24px;"><div onclick="uiState.fcFlipped=!uiState.fcFlipped; render();" style="min-height:140px;padding:20px;border-radius:6px;background:var(--bg-subtle);border:1px solid var(--border);cursor:pointer;display:flex;flex-direction:column;justify-content:center;"><div class="exp-label">${uiState.fcFlipped ? "CEVAP" : "KAVRAM / SORU (Tıkla)"}</div><div style="font-size:15px;font-weight:500;line-height:1.6;">${esc(uiState.fcFlipped ? card.a : card.q)}</div></div><div style="margin-top:16px;display:flex;gap:8px;justify-content:flex-end;">${uiState.fcFlipped ? `<button class="btn btn-danger" onclick="rateFlashcard('${card.id}',0)">Tekrar</button><button class="btn" onclick="rateFlashcard('${card.id}',1)">Zor</button><button class="btn btn-primary" onclick="rateFlashcard('${card.id}',2)">İyi</button><button class="btn" onclick="rateFlashcard('${card.id}',3)">Kolay</button>` : `<button class="btn btn-dark" onclick="uiState.fcFlipped=true; render();">Cevabı Göster</button>`}</div></div>`}
  `;
}

function renderTrapsTab() {
  const q = uiState.trapSearch.trim().toLowerCase();
  const list = getTraps().filter(t => !q || (t.topic + " " + t.val + " " + t.trap).toLowerCase().includes(q));
  return `<div style="margin-bottom:14px;"><input type="search" class="input" style="max-width:340px;" value="${esc(uiState.trapSearch)}" oninput="uiState.trapSearch=this.value; render();" placeholder="Tuzak ara..." /></div><div class="table-wrap"><table class="data-table"><thead><tr><th>Konu</th><th>Kritik Değer</th><th>Sınav Tuzağı</th></tr></thead><tbody>${list.map(t => `<tr><td style="font-weight:600;">${esc(t.topic)}</td><td><span class="tag tag-accent mono">${esc(t.val)}</span></td><td style="color:var(--text-secondary);">${esc(t.trap)}</td></tr>`).join("")}</tbody></table></div>`;
}

// ==================== 7. ARAÇLAR (1019 MEVZUAT ARAÇLARI / 1015 MUHASEBE STÜDYOSU) ====================
function renderTools() {
  const course = getActiveCourse();
  if (course.toolsMode === "accounting") return renderAccountingStudio(course);
  return renderLawTools();
}

function renderAccountingStudio(course) {
  const tpls = course.calcTemplates || [];
  const entries = course.journalEntries || [];
  const formulas = course.formulas || [];
  const comps = course.comparisons || [];

  return `
    <div class="page-header">
      <div>
        <div class="page-eyebrow">SPL 1015 · Deterministik Hesaplama, Yevmiye &amp; Standart Merkezi</div>
        <h1 class="page-title">Muhasebe Stüdyosu</h1>
      </div>
    </div>

    <div class="subtabs">
      <button class="subtab ${uiState.acctToolsTab === "calc" ? "active" : ""}" onclick="uiState.acctToolsTab='calc'; render();">Dinamik Hesaplama (${tpls.length} Şablon)</button>
      <button class="subtab ${uiState.acctToolsTab === "journal" ? "active" : ""}" onclick="uiState.acctToolsTab='journal'; render();">Yevmiye Kaydı Pratiği (${entries.length})</button>
      <button class="subtab ${uiState.acctToolsTab === "formulas" ? "active" : ""}" onclick="uiState.acctToolsTab='formulas'; render();">Formül Kütüphanesi (${formulas.length})</button>
      <button class="subtab ${uiState.acctToolsTab === "comparisons" ? "active" : ""}" onclick="uiState.acctToolsTab='comparisons'; render();">TMS/TFRS Karşılaştırmaları (${comps.length})</button>
    </div>

    ${uiState.acctToolsTab === "calc" ? renderDynamicCalcTab(tpls) :
      uiState.acctToolsTab === "journal" ? renderJournalTab(entries) :
      uiState.acctToolsTab === "formulas" ? renderFormulasTab(formulas) :
      renderComparisonsTab(comps)}
  `;
}

function renderDynamicCalcTab(tpls) {
  const c = uiState.calcCurrent;
  return `
    <div class="studio-split">
      <div class="list-clean" style="max-height:70vh;overflow-y:auto;">
        <div class="list-row" style="background:var(--bg-subtle);"><strong style="font-size:12px;">20 Parametrik Şablon</strong><button class="btn btn-sm btn-primary" onclick="generateDynamicProblem()">Rastgele</button></div>
        ${tpls.map(t => `<div class="list-row list-row-clickable ${c && c.tpl.template_id === t.template_id ? "active-course" : ""}" onclick="generateDynamicProblem('${t.template_id}')"><div style="font-size:12.5px;font-weight:500;">${esc(t.title)}<div style="font-size:11px;color:var(--text-muted);">${esc(t.standardRef)}</div></div></div>`).join("")}
      </div>

      <div>
        ${!c ? `
          <div class="empty-state">
            <h3>Deterministik Dinamik Hesaplama Motoru</h3>
            <p>Soldan bir hesaplama şablonu seçin veya rastgele yeni bir soru üretin. Her çalıştırmada yeni geçerli sayılar ve 5 benzersiz şık deterministik olarak hesaplanır.</p>
            <button class="btn btn-primary" onclick="generateDynamicProblem()">Rastgele Hesaplama Sorusu Üret</button>
          </div>
        ` : `
          <div class="q-card">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;gap:8px;flex-wrap:wrap;">
              <div><span class="tag tag-accent">${esc(c.tpl.title)}</span> <span class="mono" style="font-size:11px;color:var(--text-muted);margin-left:6px;">${esc(c.problem.lawRef)}</span></div>
              <button class="btn btn-sm" onclick="generateDynamicProblem('${c.tpl.template_id}')">Yeni Sayılarla Üret ↻</button>
            </div>
            <div class="q-stem">${esc(c.problem.q)}</div>
            <div class="opt-list">
              ${c.problem.opts.map((opt, oi) => {
                const cls = c.checked ? (oi === c.problem.ans ? "correct" : c.selected === oi ? "wrong" : "dimmed") : (c.selected === oi ? "selected" : "");
                return `<button class="opt-btn ${cls}" onclick="selectDynamicOption(${oi})" ${c.checked ? "disabled" : ""}><span class="opt-key">${LETTERS[oi]}</span><span class="opt-body mono">${esc(opt)}</span></button>`;
              }).join("")}
            </div>
            <div class="q-footer">
              <button class="btn btn-primary" onclick="checkDynamicAnswer()" ${c.checked || c.selected === null ? "disabled" : ""}>Hesabı Kontrol Et</button>
              <button class="btn btn-dark" onclick="generateDynamicProblem()">Sonraki Rastgele Şablon →</button>
            </div>
            ${c.checked ? `
              <div class="exp-panel" style="margin-top:16px;">
                <div class="exp-header ${c.selected === c.problem.ans ? "ok" : "bad"}"><span>${c.selected === c.problem.ans ? "Doğru Hesaplama" : `Yanlış — Doğru: ${LETTERS[c.problem.ans]} (${c.problem.opts[c.problem.ans]})`}</span></div>
                <div class="exp-section"><div class="exp-label">Adım Adım Çözüm</div><div style="display:flex;flex-direction:column;gap:6px;">${c.problem.steps.map(st => `<div>${esc(st)}</div>`).join("")}</div></div>
                <div class="exp-section" style="background:var(--accent-soft);"><div class="exp-label" style="color:var(--accent);">Sınav Kuralı</div><div>${esc(c.problem.tip)}</div></div>
              </div>
            ` : ""}
          </div>
        `}
      </div>
    </div>
  `;
}

function renderJournalTab(entries) {
  const cur = entries[uiState.journalIdx] || entries[0];
  const sumB = uiState.journalRows.filter(r => r.side === "B").reduce((s, r) => s + (Number(r.amount) || 0), 0);
  const sumA = uiState.journalRows.filter(r => r.side === "A").reduce((s, r) => s + (Number(r.amount) || 0), 0);

  return `
    <div class="studio-split">
      <div class="list-clean" style="max-height:70vh;overflow-y:auto;">
        ${entries.map((je, idx) => {
          const solved = (state.journalStats.solvedIds || []).includes(je.id);
          return `<div class="list-row list-row-clickable" style="${idx === uiState.journalIdx ? "background:var(--accent-soft);" : ""}" onclick="selectJournalScenario(${idx})"><div style="font-size:12.5px;font-weight:500;">${idx + 1}. ${esc(je.title)}</div>${solved ? `<span class="tag tag-success">✓</span>` : ""}</div>`;
        }).join("")}
      </div>

      <div class="q-card">
        <div class="page-eyebrow">İnteraktif Yevmiye Kaydı · Senaryo ${uiState.journalIdx + 1}/${entries.length}</div>
        <h3 style="margin:0 0 8px;font-size:16px;font-weight:600;">${esc(cur.title)}</h3>
        <p style="font-size:14px;line-height:1.6;margin:0 0 16px;">${esc(cur.scenario)}</p>

        <div style="margin-bottom:12px;">
          ${uiState.journalRows.map((row, idx) => `
            <div class="je-row">
              <select class="select" onchange="uiState.journalRows[${idx}].side=this.value; render();" aria-label="Yön">
                <option value="B" ${row.side === "B" ? "selected" : ""}>Borç (B)</option>
                <option value="A" ${row.side === "A" ? "selected" : ""}>Alacak (A)</option>
              </select>
              <select class="select" onchange="uiState.journalRows[${idx}].code=this.value;" aria-label="Hesap kodu">
                ${TDHP_ACCOUNTS.map(a => `<option value="${a.code}" ${row.code === a.code ? "selected" : ""}>${a.code} — ${esc(a.name)}</option>`).join("")}
              </select>
              <input type="number" min="0" class="input mono" placeholder="Tutar (TL)" value="${esc(row.amount)}" oninput="uiState.journalRows[${idx}].amount=this.value;" aria-label="Tutar" />
              <button class="btn btn-sm btn-ghost" onclick="removeJournalRow(${idx})" title="Satırı sil">✕</button>
            </div>
          `).join("")}
        </div>

        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;padding:10px 12px;border-radius:6px;background:var(--bg-subtle);border:1px solid var(--border);margin-bottom:14px;font-size:12.5px;">
          <div style="display:flex;gap:6px;">
            <button class="btn btn-sm" onclick="addJournalRow('B')">+ Borç Satırı</button>
            <button class="btn btn-sm" onclick="addJournalRow('A')">+ Alacak Satırı</button>
          </div>
          <div class="mono">Borç: <strong>${sumB.toLocaleString("tr-TR")}</strong> · Alacak: <strong>${sumA.toLocaleString("tr-TR")}</strong> ${sumB === sumA && sumB > 0 ? `<span class="tag tag-success">Eşit</span>` : `<span class="tag tag-warning">Eşit Değil</span>`}</div>
        </div>

        <div style="display:flex;justify-content:space-between;">
          <button class="btn btn-primary" onclick="checkJournalEntry()">Yevmiye Kaydını Kontrol Et</button>
          <button class="btn" onclick="selectJournalScenario((uiState.journalIdx + 1) % ${entries.length})">Sonraki Senaryo →</button>
        </div>

        ${uiState.journalFeedback ? `
          <div class="exp-panel" style="margin-top:16px;">
            <div class="exp-header ${uiState.journalFeedback.ok ? "ok" : "bad"}"><span>${uiState.journalFeedback.ok ? "Yevmiye Kaydı Doğru!" : "Kayıtta Eksik veya Hata Var"}</span></div>
            ${!uiState.journalFeedback.ok ? `<div class="exp-section"><ul style="margin:0;padding-left:18px;color:var(--danger);font-size:13px;">${uiState.journalFeedback.issues.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>` : ""}
            <div class="exp-section">
              <div class="exp-label">Doğru Yevmiye Kaydı (${esc(cur.ref)})</div>
              <div class="mono" style="font-size:12.5px;display:flex;flex-direction:column;gap:4px;">
                ${cur.debits.map(d => `<div><strong>B</strong> · ${d.code} ${esc(TDHP_ACCOUNTS.find(a => a.code === d.code)?.name || "")} — ${d.amount.toLocaleString("tr-TR")} TL</div>`).join("")}
                ${cur.credits.map(c => `<div style="padding-left:20px;"><strong>A</strong> · ${c.code} ${esc(TDHP_ACCOUNTS.find(a => a.code === c.code)?.name || "")} — ${c.amount.toLocaleString("tr-TR")} TL</div>`).join("")}
              </div>
              <p style="margin:10px 0 0;font-size:13px;color:var(--text-secondary);">${esc(cur.exp)}</p>
            </div>
          </div>
        ` : ""}
      </div>
    </div>
  `;
}

function renderFormulasTab(formulas) {
  const q = uiState.formulaSearch.trim().toLowerCase();
  const list = formulas.filter(f => !q || (f.name + " " + f.purpose + " " + f.ref).toLowerCase().includes(q));
  return `
    <div style="margin-bottom:14px;"><input type="search" class="input" style="max-width:360px;" value="${esc(uiState.formulaSearch)}" oninput="uiState.formulaSearch=this.value; render();" placeholder="Formül, standart veya kanun ara (örn. TMS 36, amortisman)..." /></div>
    <div style="display:flex;flex-direction:column;gap:14px;">
      ${list.map(f => `
        <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
            <div><strong style="font-size:15px;">${esc(f.name)}</strong> <span class="mono" style="font-size:11px;color:var(--text-muted);margin-left:6px;">${esc(f.ref)}</span></div>
            <button class="btn btn-sm btn-primary" onclick="launchChapterTest(${f.ch})">Bu Formülden Test Çöz →</button>
          </div>
          <div class="math-box">${f.mathHtml}</div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:10px;font-size:12.5px;color:var(--text-secondary);">
            <div><strong>Kullanım &amp; Değişkenler:</strong> ${esc(f.purpose)} ${esc(f.vars)}</div>
            <div><strong>Koşullar &amp; İstisnalar:</strong> ${esc(f.conditions)} ${esc(f.exceptions)}</div>
            <div><strong>Çözümlü Örnek:</strong> ${esc(f.example)}</div>
            <div><strong style="color:var(--danger);">Sık Yapılan Hata:</strong> ${esc(f.mistakes)}</div>
          </div>
        </div>
      `).join("")}
    </div>
  `;
}

function renderComparisonsTab(comps) {
  return `<div style="display:flex;flex-direction:column;gap:20px;">${comps.map(cmp => `<div><h3 class="section-heading"><span>${esc(cmp.title)}</span></h3><div class="table-wrap"><table class="data-table"><thead><tr>${cmp.cols.map(c => `<th>${esc(c)}</th>`).join("")}</tr></thead><tbody>${cmp.rows.map(row => `<tr>${row.map((cell, ci) => `<td style="${ci === 0 ? "font-weight:600;" : "color:var(--text-secondary);"}">${esc(cell)}</td>`).join("")}</tr>`).join("")}</tbody></table></div></div>`).join("")}</div>`;
}

function renderLawTools() {
  return `
    <div class="page-header">
      <div><div class="page-eyebrow">SPL 1019 · Doğrulanmış Mevzuat Referansı</div><h1 class="page-title">Mevzuat Araçları</h1></div>
      <button class="btn" onclick="openSearchModal()">Hızlı Ara (Ctrl+K)</button>
    </div>
    <div class="subtabs">
      <button class="subtab ${uiState.toolsTab === "deadlines" ? "active" : ""}" onclick="uiState.toolsTab='deadlines'; render();">Süreler &amp; Zamanaşımı (${DEADLINES_LIB.length})</button>
      <button class="subtab ${uiState.toolsTab === "ratios" ? "active" : ""}" onclick="uiState.toolsTab='ratios'; render();">Oranlar &amp; Sınırlar (${RATIOS_LIMITS_LIB.length})</button>
      <button class="subtab ${uiState.toolsTab === "authorities" ? "active" : ""}" onclick="uiState.toolsTab='authorities'; render();">Yetkili Merciler (${AUTHORITIES_LIB.length})</button>
      <button class="subtab ${uiState.toolsTab === "comparisons" ? "active" : ""}" onclick="uiState.toolsTab='comparisons'; render();">Karşılaştırmalar (${COMPARISONS_LIB.length})</button>
      <button class="subtab ${uiState.toolsTab === "flowcharts" ? "active" : ""}" onclick="uiState.toolsTab='flowcharts'; render();">Süreç Akışları (${FLOWCHARTS_LIB.length})</button>
    </div>
    ${uiState.toolsTab === "deadlines" ? `<div class="table-wrap"><table class="data-table"><thead><tr><th>Konu</th><th>Süre</th><th>Mevzuat</th><th>Açıklama</th></tr></thead><tbody>${DEADLINES_LIB.map(d => `<tr><td style="font-weight:500;">${esc(d.title)}</td><td><span class="tag tag-accent mono">${esc(d.value)}</span></td><td class="mono" style="font-size:12px;">${esc(d.law)}</td><td style="color:var(--text-secondary);font-size:12.5px;">${esc(d.note)}</td></tr>`).join("")}</tbody></table></div>`
    : uiState.toolsTab === "ratios" ? `<div class="table-wrap"><table class="data-table"><thead><tr><th>Kural</th><th>Oran / Tutar</th><th>Mevzuat</th><th>Not</th></tr></thead><tbody>${RATIOS_LIMITS_LIB.map(r => `<tr><td style="font-weight:500;">${esc(r.title)}</td><td><span class="tag tag-accent mono">${esc(r.value)}</span></td><td class="mono" style="font-size:12px;">${esc(r.law)}</td><td style="color:var(--text-secondary);font-size:12.5px;">${esc(r.note)}</td></tr>`).join("")}</tbody></table></div>`
    : uiState.toolsTab === "authorities" ? `<div class="table-wrap"><table class="data-table"><thead><tr><th>İşlem</th><th>Yetkili Merci</th><th>Mevzuat</th></tr></thead><tbody>${AUTHORITIES_LIB.map(a => `<tr><td style="font-weight:500;">${esc(a.action)}</td><td style="font-weight:600;color:var(--accent);">${esc(a.authority)}</td><td class="mono" style="font-size:12px;">${esc(a.law)}</td></tr>`).join("")}</tbody></table></div>`
    : uiState.toolsTab === "comparisons" ? renderComparisonsTab(COMPARISONS_LIB)
    : `<div class="grid-2">${FLOWCHARTS_LIB.map(fl => `<div class="surface" style="padding:18px;"><div class="page-eyebrow">${esc(fl.law)}</div><h3 style="margin:0 0 14px;font-size:14px;font-weight:600;">${esc(fl.title)}</h3><div class="flow-steps">${fl.steps.map(st => `<div class="flow-step"><div style="font-size:13px;font-weight:600;">${esc(st.step)}</div><div style="font-size:12px;color:var(--text-secondary);margin-top:2px;">${esc(st.detail)}</div></div>`).join("")}</div></div>`).join("")}</div>`}
  `;
}

// ==================== 8. PERFORMANS (COURSE-INDEPENDENT + 1015 ACCOUNTING BREAKDOWN) ====================
function renderSparklineSVG(history) {
  if (!history || !history.length) return `<div style="padding:28px;text-align:center;font-size:13px;color:var(--text-muted);">Deneme çözdükçe puan grafiği burada oluşur.</div>`;
  const items = history.slice(0, 10).reverse();
  const w = 420, h = 120, px = 28, py = 18;
  const step = items.length > 1 ? (w - px * 2) / (items.length - 1) : 0;
  const yFor = v => h - py - (Math.min(100, Math.max(0, v)) / 100) * (h - py * 2);
  const pts = items.map((e, i) => `${px + i * step},${yFor(e.score)}`).join(" ");
  return `<svg viewBox="0 0 ${w} ${h}" style="width:100%;height:126px;display:block;"><line x1="${px}" y1="${yFor(60)}" x2="${w - px}" y2="${yFor(60)}" stroke="var(--success)" stroke-dasharray="3 3" stroke-width="1" /><line x1="${px}" y1="${yFor(50)}" x2="${w - px}" y2="${yFor(50)}" stroke="var(--warning)" stroke-dasharray="3 3" stroke-width="1" />${items.length > 1 ? `<polyline fill="none" stroke="var(--accent)" stroke-width="2" points="${pts}" />` : ""}${items.map((e, i) => `<circle cx="${px + i * step}" cy="${yFor(e.score)}" r="3.5" fill="var(--accent)" /><text x="${px + i * step}" y="${yFor(e.score) - 8}" text-anchor="middle" font-size="10" font-weight="600" fill="var(--text)">${e.score}</text>`).join("")}</svg>`;
}

function renderPerformance() {
  const course = getActiveCourse();
  const m = computeMetrics();
  const errCounts = {};
  for (const e of (state.errorLogs || [])) errCounts[e.cat] = (errCounts[e.cat] || 0) + 1;
  const errRows = ERROR_CATEGORIES.map(c => ({ ...c, count: errCounts[c.id] || 0 })).sort((a, b) => b.count - a.count);
  const acct = course.id === "1015" ? computeAccountingBreakdown() : null;

  return `
    <div class="page-header">
      <div>
        <div class="page-eyebrow">${course.code} · Bağımsız Performans Analizi</div>
        <h1 class="page-title">Performans</h1>
        <p class="page-subtitle">Hazır olma skoru çalışma göstergesidir; kesin sınav sonucu tahmini değildir. Ölçülmemiş alanlar başarısız sayılmaz.</p>
      </div>
    </div>

    <div class="metric-strip">
      <div class="metric-cell"><div class="metric-label">Tahmini Hazır Olma</div><div class="metric-val mono">${m.readiness !== null ? m.readiness + "/100" : "Ölçülmedi"}</div><div class="metric-sub">Kapsam %${m.coveragePct} · Varyasyon %${m.variationPct}</div></div>
      <div class="metric-cell"><div class="metric-label">Genel Doğruluk</div><div class="metric-val mono">${m.accuracy !== null ? "%" + m.accuracy : "Ölçülmedi"}</div><div class="metric-sub">${m.totalAnswers} toplam yanıt</div></div>
      <div class="metric-cell"><div class="metric-label">Ort. Soru Süresi</div><div class="metric-val mono">${m.avgSec !== null ? m.avgSec + " sn" : "Ölçülmedi"}</div><div class="metric-sub">Hedef: ≤108 sn/soru</div></div>
      <div class="metric-cell"><div class="metric-label">Doğrulanmış Soru</div><div class="metric-val mono">${m.totalQuestions}</div><div class="metric-sub">${m.uniqueSolved} benzersiz çözüldü</div></div>
    </div>

    ${acct ? `
      <div class="section-block">
        <h3 class="section-heading"><span>SPL 1015 Muhasebe Yetkinlik Kırılımı</span></h3>
        <div class="list-clean">
          ${[
            ["Teorik Bilgi Başarısı", acct.theory],
            ["Hesaplama Başarısı (Statik Banka)", acct.calcStatic],
            ["Dinamik Hesaplama Stüdyosu (20 Şablon)", acct.calcDynamic],
            ["Yevmiye Kaydı & Hesap Kodu Pratiği", acct.journal],
            ["TMS / TFRS Standartları Başarısı", acct.standards],
            ["Vergi & SGK Asgari İşçilik Başarısı", acct.taxSgk]
          ].map(([lbl, stat]) => `
            <div class="list-row">
              <span style="font-size:13px;font-weight:500;">${lbl}</span>
              <span class="mono" style="font-size:13px;">${stat.acc !== null ? `<strong>%${stat.acc}</strong> (${stat.attempts} işlem)` : `<span style="color:var(--text-muted);">Ölçülmedi</span>`}</span>
            </div>
          `).join("")}
        </div>
      </div>
    ` : ""}

    <div class="section-block">
      <h3 class="section-heading"><span>${course.chapters.length} Bölümlük Öğrenme Haritası</span></h3>
      <div class="learning-map">
        ${course.chapters.map(ch => {
          const s = computeChapterStats(ch.id);
          return `<button class="map-tile status-${s.statusKey}" onclick="launchChapterTest(${ch.id})"><div style="display:flex;justify-content:space-between;font-size:11px;color:var(--text-muted);margin-bottom:4px;"><span class="mono">${ch.splCode}</span><span class="mono" style="font-weight:600;color:var(--text);">${s.acc !== null ? "%" + s.acc : "—"}</span></div><div style="font-size:12.5px;font-weight:600;margin-bottom:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(ch.short)}</div><div style="font-size:11px;color:var(--text-muted);">${s.solved}/${s.total} · ${s.status}</div></button>`;
        }).join("")}
      </div>
    </div>

    <div class="grid-2 section-block">
      <div><h3 class="section-heading"><span>Deneme Puan Trendi</span></h3><div class="surface" style="padding:12px;">${renderSparklineSVG(state.examHistory)}</div></div>
      <div><h3 class="section-heading"><span>Hata Türü Dağılımı</span></h3><div class="list-clean">${errRows.map(e => { const pct = state.errorLogs.length ? Math.round((e.count / state.errorLogs.length) * 100) : 0; return `<div class="list-row"><span style="font-size:13px;">${e.label}</span><div style="display:flex;align-items:center;gap:10px;width:45%;"><div class="bar"><div class="bar-fill danger" style="width:${pct}%"></div></div><span class="mono" style="font-size:12px;color:var(--text-muted);min-width:48px;text-align:right;">${e.count} (%${pct})</span></div></div>`; }).join("")}</div></div>
    </div>
  `;
}

// ==================== 9. KAYNAKLAR & 10. AYARLAR ====================
function addCandidateNote(ev) {
  ev.preventDefault();
  const ch = Number(document.getElementById("cand-ch").value);
  const sourceType = document.getElementById("cand-type").value;
  const title = document.getElementById("cand-title").value.trim();
  const content = document.getElementById("cand-content").value.trim();
  if (!title && !content) return;
  if (!state.candidateNotes) state.candidateNotes = [];
  state.candidateNotes.unshift({ id: "cn_" + Date.now(), ch, sourceType, title: title || "Aday Notu", content, ts: new Date().toLocaleDateString("tr-TR") });
  saveState(); render();
}
function deleteCandidateNote(id) { state.candidateNotes = (state.candidateNotes || []).filter(n => n.id !== id); saveState(); render(); }

function renderSources() {
  const course = getActiveCourse(), notes = state.candidateNotes || [];
  return `
    <div class="page-header"><div><div class="page-eyebrow">${course.code} · MKT ${course.mktLabel}</div><h1 class="page-title">Kaynaklar</h1></div></div>
    <div class="subtabs">
      <button class="subtab ${uiState.sourcesTab === "updates" ? "active" : ""}" onclick="uiState.sourcesTab='updates'; render();">2026 Güncellemeler &amp; Çelişkiler (${course.conflicts.length})</button>
      <button class="subtab ${uiState.sourcesTab === "experience" ? "active" : ""}" onclick="uiState.sourcesTab='experience'; render();">Aday Deneyimi (${notes.length})</button>
      <button class="subtab ${uiState.sourcesTab === "inventory" ? "active" : ""}" onclick="uiState.sourcesTab='inventory'; render();">Kaynak Envanteri (${course.sources.length})</button>
    </div>
    ${uiState.sourcesTab === "updates" ? `<div class="list-clean">${course.conflicts.map(c => `<div class="list-row" style="flex-direction:column;align-items:stretch;gap:6px;padding:16px;"><div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;"><strong style="font-size:14px;">Bölüm ${c.chapter} · ${esc(c.title)}</strong><span class="tag tag-warning mono">${esc(c.effectiveDate)}</span></div><div style="font-size:13px;color:var(--text-muted);"><strong>Eski / Not:</strong> ${esc(c.splNoteOrOld)}</div><div style="font-size:13px;"><strong>Güncel:</strong> ${esc(c.currentLaw)}</div><div style="font-size:12px;color:var(--accent);font-weight:500;">${esc(c.examGuidance)}</div></div>`).join("")}</div>`
    : uiState.sourcesTab === "experience" ? `<form onsubmit="addCandidateNote(event)" class="surface section-block" style="padding:18px;display:flex;flex-direction:column;gap:12px;"><div class="form-grid"><div><label class="field-label" for="cand-ch">Bölüm</label><select id="cand-ch" class="select">${course.chapters.map(c => `<option value="${c.id}">${c.splCode} · ${esc(c.short)}</option>`).join("")}</select></div><div><label class="field-label" for="cand-type">Tür</label><select id="cand-type" class="select"><option value="Telegram Mesajı">Telegram Mesajı</option><option value="Hatırlanan Konu">Hatırlanan Konu</option><option value="PDF Notu">PDF Notu</option></select></div></div><input id="cand-title" class="input" placeholder="Başlık" /><textarea id="cand-content" class="textarea" placeholder="Detay..."></textarea><div style="display:flex;justify-content:flex-end;"><button type="submit" class="btn btn-primary">Kaydet</button></div></form>${notes.length ? `<div class="list-clean">${notes.map(n => `<div class="list-row"><div><div style="font-weight:500;font-size:13px;">${esc(n.title)}</div><div style="font-size:12px;color:var(--text-muted);">${esc(n.sourceType)} · ${esc(n.ts)}</div></div><button class="btn btn-sm btn-ghost" onclick="deleteCandidateNote('${n.id}')">Sil</button></div>`).join("")}</div>` : ""}`
    : `<div class="table-wrap"><table class="data-table"><thead><tr><th>Seviye</th><th>Kaynak</th><th>Tür</th><th>Durum</th></tr></thead><tbody>${course.sources.map(s => `<tr><td class="mono" style="font-weight:600;">S${s.tier}</td><td><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.title)}</a></td><td style="color:var(--text-muted);">${esc(s.type)}</td><td style="color:var(--text-secondary);">${esc(s.status)}</td></tr>`).join("")}</tbody></table></div>`}
  `;
}

function updateExamDate(v) { if (v) { state.examDate = v; saveState(); render(); } }
function updateDailyPages(v) { state.dailyPagesGoal = Math.max(1, Number(v) || 15); saveState(); render(); }
function exportBackup() {
  const blob = new Blob([JSON.stringify(platformState, null, 2)], { type: "application/json" });
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = `spl_platform_yedek_${todayStr()}.json`; a.click();
}
function importBackup(ev) {
  const file = ev.target.files[0]; if (!file) return;
  const r = new FileReader();
  r.onload = () => {
    try {
      const parsed = JSON.parse(r.result);
      if (parsed.courses) { platformState = parsed; }
      else { platformState.courses["1019"] = { ...defaultCourseState("1019"), ...parsed }; }
      state = platformState.courses[platformState.activeCourseId];
      applyTheme(); saveState(); render(); alert("Yedek geri yüklendi.");
    } catch (e) { alert("Geçersiz JSON dosyası."); }
  };
  r.readAsText(file);
}
function resetActiveCourse() {
  const course = getActiveCourse();
  if (!confirm(`${course.code} dersinin çalışma verileri sıfırlanacak (diğer dersler korunur). Emin misin?`)) return;
  stopExamTimer();
  platformState.courses[course.id] = defaultCourseState(course.id);
  state = platformState.courses[course.id];
  saveState(); navigate("today");
}

function renderSettings() {
  const course = getActiveCourse();
  return `
    <div class="page-header"><div><div class="page-eyebrow">${course.code} · Çok Dersli Platform Ayarları</div><h1 class="page-title">Ayarlar</h1></div></div>
    <div class="list-clean section-block">
      <div class="list-row"><div><div style="font-weight:500;">Görünüm Teması</div><div style="font-size:12px;color:var(--text-muted);">Tüm dersler için geçerlidir</div></div><div style="display:flex;gap:6px;">${[["system","Sistem"],["light","Açık"],["dark","Koyu"]].map(([k,lbl])=>`<button class="btn btn-sm ${platformState.theme===k?"btn-dark":""}" onclick="setTheme('${k}')">${lbl}</button>`).join("")}</div></div>
      <div class="list-row"><div><label for="set-exam-date" style="font-weight:500;">${course.code} Sınav Tarihi</label><div style="font-size:12px;color:var(--text-muted);">Her dersin sınav tarihi bağımsız yönetilir</div></div><input id="set-exam-date" type="date" class="input" style="width:170px;" value="${esc(state.examDate)}" onchange="updateExamDate(this.value)" /></div>
      <div class="list-row"><div><label for="set-pages-goal" style="font-weight:500;">Günlük Okuma Hedefi (Sayfa)</label></div><input id="set-pages-goal" type="number" min="1" max="100" class="input mono" style="width:110px;" value="${state.dailyPagesGoal || 15}" onchange="updateDailyPages(this.value)" /></div>
      <div class="list-row"><div><div style="font-weight:500;">Tüm Platform Yedekleme (JSON)</div><div style="font-size:12px;color:var(--text-muted);">1019 + 1015 tüm ilerleme ve notlar (V1 yedekleri de uyumludur)</div></div><div style="display:flex;gap:8px;"><button class="btn btn-sm btn-primary" onclick="exportBackup()">Dışa Aktar</button><label class="btn btn-sm" style="cursor:pointer;">İçe Aktar<input type="file" accept=".json" onchange="importBackup(event)" class="hidden" /></label></div></div>
      <div class="list-row"><div><div style="font-weight:500;color:var(--danger);">${course.code} Verilerini Sıfırla</div><div style="font-size:12px;color:var(--text-muted);">Yalnızca aktif dersin verisini sıfırlar</div></div><button class="btn btn-sm btn-danger" onclick="resetActiveCourse()">Sıfırla</button></div>
    </div>
  `;
}

// ==================== KEYBOARD SHORTCUTS ====================
document.addEventListener("keydown", e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    const modal = document.getElementById("cmd-palette");
    if (modal && !modal.classList.contains("hidden")) closeSearchModal(); else openSearchModal();
    return;
  }
  if (e.key === "Escape") {
    const modal = document.getElementById("cmd-palette");
    if (modal && !modal.classList.contains("hidden")) { closeSearchModal(); return; }
  }
  const tag = document.activeElement?.tagName;
  if (["INPUT", "TEXTAREA", "SELECT"].includes(tag) || e.metaKey || e.ctrlKey || e.altKey) return;
  const sess = state.activeSession;
  const inWs = sess && !sess.finished && ((currentRoute === "solve" && uiState.solveView === "session" && sess.kind !== "official_exam") || (currentRoute === "exams" && sess.kind === "official_exam"));
  if (!inWs) return;
  const k = e.key.toLowerCase();
  const optMap = { a:0, b:1, c:2, d:3, e:4, "1":0, "2":1, "3":2, "4":3, "5":4 };
  if (k in optMap) { e.preventDefault(); selectOption(optMap[k]); }
  else if (e.key === "Enter") { e.preventDefault(); if (sess.mode === "practice" && !sess.checked[sess.idx] && sess.selected[sess.idx] !== null) checkPracticeAnswer(); else if (sess.idx < sess.qIds.length - 1) navSession(1); }
  else if (e.key === "ArrowRight") { e.preventDefault(); navSession(1); }
  else if (e.key === "ArrowLeft") { e.preventDefault(); navSession(-1); }
  else if (k === "f") { e.preventDefault(); toggleFlagQuestion(sess.qIds[sess.idx]); }
});

// ==================== INIT ====================
applyTheme();
if (state.activeSession && !state.activeSession.finished && state.activeSession.mode === "exam" && state.activeSession.remainingSec > 0) startSessionTimer();
updateChrome();
render();
