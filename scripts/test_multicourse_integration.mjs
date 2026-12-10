#!/usr/bin/env node
// Integration test for V1->V2 localStorage migration, idempotency, and course state isolation
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");

// Minimal DOM + localStorage mock for testing app.js data/migration/engine logic
function createEnv(initialStorage = {}) {
  const store = { ...initialStorage };
  const elements = {};
  const makeEl = (id = "") => ({
    id,
    innerHTML: "",
    textContent: "",
    value: "",
    style: {},
    dataset: {},
    className: "",
    classList: {
      _set: new Set(),
      add(...c) { c.forEach(x => this._set.add(x)); },
      remove(...c) { c.forEach(x => this._set.delete(x)); },
      toggle(c, f) { if (f === undefined) { this._set.has(c) ? this._set.delete(c) : this._set.add(c); } else if (f) this._set.add(c); else this._set.delete(c); },
      contains(c) { return this._set.has(c); }
    },
    addEventListener() {},
    setAttribute() {},
    removeAttribute() {},
    getAttribute() { return null; },
    querySelector() { return makeEl(); },
    querySelectorAll() { return []; },
    appendChild() {},
    remove() {},
    focus() {},
    getContext() { return null; }
  });

  const sandbox = {
    console,
    Math,
    Date,
    JSON,
    Set,
    Map,
    Array,
    Object,
    Number,
    String,
    Boolean,
    RegExp,
    Error,
    parseInt,
    parseFloat,
    isNaN,
    setTimeout: () => 0,
    clearTimeout: () => {},
    setInterval: () => 0,
    clearInterval: () => {},
    localStorage: {
      getItem: k => (k in store ? store[k] : null),
      setItem: (k, v) => { store[k] = String(v); },
      removeItem: k => { delete store[k]; },
      _store: store
    },
    window: {
      location: { hash: "" },
      addEventListener() {},
      scrollTo() {},
      matchMedia: () => ({ matches: false })
    },
    document: {
      body: makeEl("body"),
      documentElement: makeEl("html"),
      getElementById: id => (elements[id] ||= makeEl(id)),
      querySelector: () => makeEl(),
      querySelectorAll: () => [],
      createElement: tag => makeEl(tag),
      addEventListener() {}
    },
    navigator: { clipboard: { writeText: async () => {} } },
    confirm: () => true,
    alert: () => {}
  };
  sandbox.window.document = sandbox.document;
  sandbox.window.localStorage = sandbox.localStorage;
  sandbox.globalThis = sandbox;

  const files = [
    "data/curriculum.js",
    "data/sources.js",
    "data/questions_legacy.js",
    "data/questions_pilot.js",
    "data/questions_batch_1.js",
    "data/questions_batch_2.js",
    "data/questions_batch_3.js",
    "data/questions_batch_4.js",
    "data/questions_batch_5.js",
    "data/traps_flashcards.js",
    "data/tools.js",
    "courses/1015/config.js",
    "courses/1015/formulas.js",
    "courses/1015/comparisons.js",
    "courses/1015/calc_engine.js",
    "courses/1015/journal_entries.js",
    "courses/1015/questions_1015_b1.js",
    "courses/1015/questions_1015_b2.js",
    "courses/1015/questions_1015_b3.js",
    "courses/1015/questions_1015_b4.js",
    "courses/registry.js",
    "js/app.js"
  ];

  const ctx = vm.createContext(sandbox);
  for (const f of files) {
    const code = fs.readFileSync(path.join(root, f), "utf8");
    vm.runInContext(code, ctx, { filename: f });
  }
  return { ctx, store };
}

function assert(cond, msg) {
  if (!cond) {
    console.error("ASSERTION FAILED:", msg);
    process.exit(1);
  }
}

// 1. Test V1 -> V2 migration with realistic user V1 data
const v1Seed = {
  theme: "dark",
  examDate: "2026-12-18",
  dailyGoal: 35,
  dailyReadingGoal: 20,
  onboarded: true,
  streak: 7,
  lastStudyDate: "2026-12-10",
  xp: 420,
  readChapters: { "1": true, "2": true },
  chapterPages: { "1": { start: 1, end: 18 } },
  qStats: {
    "q1": { attempts: 2, correct: 1, lastAt: 1700000000000, lastChoice: 2 },
    "p1": { attempts: 1, correct: 0, lastAt: 1700000001000, lastChoice: 1 }
  },
  qSR: { "p1": { box: 0, due: 1700000002000, intervalDays: 1, lastReason: "İlk yanlış" } },
  errorLogs: [{ qid: "p1", ch: 1, subtopic: "Yetki", type: "direct", errorCat: "bilgi_eksikligi", chosen: 1, correct: 0, ts: 1700000001000 }],
  examHistory: [{ ts: 1700000005000, score: 76, correct: 19, total: 25, durationSec: 1200 }],
  pdf: { lastPage: 44, totalPages: 250, pageOffset: 4, highlights: [], notes: [] }
};

const env1 = createEnv({ spl_1019_study_state_v1: JSON.stringify(v1Seed) });
// app.js already invokes loadPlatformState() on load; verify V1 backup & V2 creation
assert(env1.store["spl_1019_study_state_v1"] === JSON.stringify(v1Seed), "V1 localStorage backup was altered!");
assert(Boolean(env1.store["spl_platform_state_v2"]), "V2 localStorage key was not created!");

const migrated1019 = vm.runInContext("platformState.courses['1019']", env1.ctx);
const fresh1015 = vm.runInContext("platformState.courses['1015']", env1.ctx);

assert(migrated1019.qStats["q1"].correct === 1, "1019 qStats not migrated");
assert(migrated1019.qStats["p1"].attempts === 1, "1019 p1 not migrated");
assert(migrated1019.errorLogs.length === 1, "1019 errorLogs not migrated");
assert(migrated1019.examHistory.length === 1 && migrated1019.examHistory[0].score === 76, "1019 examHistory not migrated");
assert(migrated1019.pdf.lastPage === 44, "1019 pdf lastPage not migrated");
assert(Object.keys(fresh1015.qStats).length === 0, "1015 qStats should start empty");
assert(fresh1015.errorLogs.length === 0, "1015 errorLogs should start empty");
assert(fresh1015.examHistory.length === 0, "1015 examHistory should start empty");

// 2. Test idempotency: running loadPlatformState() again does NOT duplicate errorLogs or examHistory
vm.runInContext("platformState = loadPlatformState(); state = platformState.courses[platformState.activeCourseId];", env1.ctx);
const afterReload1019 = vm.runInContext("platformState.courses['1019']", env1.ctx);
assert(afterReload1019.errorLogs.length === 1, "Idempotency failed: errorLogs duplicated!");
assert(afterReload1019.examHistory.length === 1, "Idempotency failed: examHistory duplicated!");

// 3. Test course switching & isolation
const counts = vm.runInContext(`
  switchCourse("1019");
  const c1019 = { id: platformState.activeCourseId, qCount: getQuestions().length, chCount: getChapters().length };
  switchCourse("1015");
  const c1015 = { id: platformState.activeCourseId, qCount: getQuestions().length, chCount: getChapters().length };
  ({ c1019, c1015 });
`, env1.ctx);

assert(counts.c1019.id === "1019" && counts.c1019.qCount === 505 && counts.c1019.chCount === 17, `Unexpected 1019 counts: ${JSON.stringify(counts.c1019)}`);
assert(counts.c1015.id === "1015" && counts.c1015.qCount === 300 && counts.c1015.chCount === 8, `Unexpected 1015 counts: ${JSON.stringify(counts.c1015)}`);

// 4. Test registry comingSoon courses cannot be activated
const regCheck = vm.runInContext(`
  const r = COURSE_REGISTRY;
  const activeIds = Object.values(r).filter(c => c.active).map(c => c.id);
  const soonIds = Object.values(r).filter(c => c.comingSoon).map(c => c.id);
  switchCourse("1014"); // should ignore inactive course
  ({ activeIds, soonIds, currentAfter1014: platformState.activeCourseId });
`, env1.ctx);

assert(regCheck.activeIds.sort().join(",") === "1015,1019", `Active courses mismatch: ${regCheck.activeIds}`);
assert(regCheck.soonIds.includes("1014") && regCheck.soonIds.includes("1001"), `Coming soon courses missing: ${regCheck.soonIds}`);
assert(regCheck.currentAfter1014 === "1015", "Inactive course 1014 should not be switchable!");

// 5. Test 1015 Dynamic Calc + Journal Entry + Exam isolation
const isolationCheck = vm.runInContext(`
  switchCourse("1015");
  const tpl = CALC_TEMPLATES_1015[0];
  generateDynamicProblem(tpl.template_id);
  const prob = uiState.calcCurrent.problem;
  selectDynamicOption(prob.ans);
  checkDynamicAnswer();

  // Test Journal Entry (both wrong & exact right)
  selectJournalScenario(0);
  const target = JOURNAL_ENTRIES_1015[0];
  uiState.journalRows = [{ side: "B", code: "100", amount: 100 }, { side: "A", code: "350", amount: 50 }];
  checkJournalEntry();
  const jeWrongOk = uiState.journalFeedback.ok;
  uiState.journalRows = [
    ...target.debits.map(d => ({ side: "B", code: d.code, amount: d.amount })),
    ...target.credits.map(c => ({ side: "A", code: c.code, amount: c.amount }))
  ];
  checkJournalEntry();
  const jeRightOk = uiState.journalFeedback.ok;

  // Test Official 25-Q Exam for 1015
  launchOfficialExam();
  const examQCount = state.activeSession.qIds.length;
  const examAll1015 = state.activeSession.qIds.every(id => id.startsWith("a"));

  ({
    c1015CalcAttempts: platformState.courses["1015"].calcStats.attempts,
    c1019CalcAttempts: platformState.courses["1019"].calcStats?.attempts || 0,
    jeWrongOk,
    jeRightOk,
    c1015JournalSolved: platformState.courses["1015"].journalStats.solvedIds.length,
    c1019JournalSolved: platformState.courses["1019"].journalStats?.solvedIds?.length || 0,
    examQCount,
    examAll1015,
    probOpts: prob.opts.length
  });
`, env1.ctx);

assert(isolationCheck.probOpts === 5, "Dynamic calc did not produce 5 options");
assert(isolationCheck.c1015CalcAttempts === 1 && isolationCheck.c1019CalcAttempts === 0, "Dynamic calc stats leaked into 1019!");
assert(isolationCheck.jeWrongOk === false && isolationCheck.jeRightOk === true, "Journal entry validator failed!");
assert(isolationCheck.c1015JournalSolved === 1 && isolationCheck.c1019JournalSolved === 0, "Journal stats leaked into 1019!");
assert(isolationCheck.examQCount === 25 && isolationCheck.examAll1015 === true, "1015 exam did not pull 25 strictly-1015 questions!");

console.log("PASSED: Multi-course migration, idempotency, registry isolation, course switching, dynamic calc, journal entry, and 1015 exam integration tests.");
