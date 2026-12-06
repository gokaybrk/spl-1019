#!/usr/bin/env node
// SPL 1019 Bağımsız Soru Doğrulama ve Kalite Denetim Hattı
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");

function loadConst(relPath, varNames) {
  const code = fs.readFileSync(path.join(root, relPath), "utf8");
  const fn = new Function(code + `; return { ${varNames.join(", ")} };`);
  return fn();
}

const { CHAPTERS } = loadConst("data/curriculum.js", ["CHAPTERS"]);
const { QUESTION_TYPE_META } = loadConst("data/sources.js", ["QUESTION_TYPE_META"]);
const { QUESTIONS_LEGACY } = loadConst("data/questions_legacy.js", ["QUESTIONS_LEGACY"]);
const { QUESTIONS_PILOT } = loadConst("data/questions_pilot.js", ["QUESTIONS_PILOT"]);

const ALL = [...QUESTIONS_LEGACY, ...QUESTIONS_PILOT];
const validChapters = new Set(CHAPTERS.map(c => c.id));
const validTypes = new Set(Object.keys(QUESTION_TYPE_META));

const errors = [];
const warnings = [];
const idSet = new Set();
const ansDist = [0, 0, 0, 0, 0];
const pilotAnsDist = [0, 0, 0, 0, 0];
const chCounts = {};
const typeCounts = {};
let pilotLongestCorrect = 0;

for (const q of ALL) {
  if (idSet.has(q.id)) errors.push(`[DUPLICATE_ID] ${q.id}`);
  idSet.add(q.id);

  if (!validChapters.has(q.ch)) errors.push(`[INVALID_CH] ${q.id}: ch=${q.ch}`);
  if (!validTypes.has(q.type)) errors.push(`[INVALID_TYPE] ${q.id}: type=${q.type}`);
  if (!Array.isArray(q.opts) || q.opts.length !== 5) errors.push(`[OPTS_COUNT] ${q.id}`);
  if (typeof q.ans !== "number" || q.ans < 0 || q.ans > 4) errors.push(`[INVALID_ANS] ${q.id}`);
  if (!q.exp || q.exp.length < 20) errors.push(`[SHORT_EXP] ${q.id}`);
  if (!q.lawRef) errors.push(`[NO_LAWREF] ${q.id}`);
  if (!Array.isArray(q.sources) || q.sources.length === 0) errors.push(`[NO_SOURCES] ${q.id}`);
  if (!q.verifiedAt) errors.push(`[NO_VERIFIED_AT] ${q.id}`);
  if (q.verifyStatus !== "verified") warnings.push(`[UNVERIFIED] ${q.id}`);
  if (!Array.isArray(q.wrongExps) || q.wrongExps.length !== 5) errors.push(`[WRONG_EXPS] ${q.id}`);

  // Check for duplicate options within same question
  const normOpts = new Set(q.opts.map(o => o.trim().toLowerCase()));
  if (normOpts.size !== 5) errors.push(`[DUP_OPTS] ${q.id}`);

  ansDist[q.ans]++;
  chCounts[q.ch] = (chCounts[q.ch] || 0) + 1;
  typeCounts[q.type] = (typeCounts[q.type] || 0) + 1;

  if (q.origin === "pilot_2026") {
    pilotAnsDist[q.ans]++;
    const lens = q.opts.map(o => o.length);
    if (lens[q.ans] === Math.max(...lens) && lens.filter(l => l === lens[q.ans]).length === 1) {
      pilotLongestCorrect++;
    }
  }
}

// Near-duplicate stem check (Jaccard word similarity > 0.72)
function tokens(s) {
  return new Set(s.toLowerCase().replace(/[^a-zçğıöşü0-9\s]/g, " ").split(/\s+/).filter(w => w.length > 3));
}
const tokList = ALL.map(q => ({ id: q.id, t: tokens(q.q) }));
const nearDups = [];
for (let i = 0; i < tokList.length; i++) {
  for (let j = i + 1; j < tokList.length; j++) {
    const a = tokList[i].t, b = tokList[j].t;
    let inter = 0;
    for (const w of a) if (b.has(w)) inter++;
    const union = a.size + b.size - inter;
    const sim = union ? inter / union : 0;
    if (sim > 0.72) nearDups.push({ a: tokList[i].id, b: tokList[j].id, sim: +sim.toFixed(2) });
  }
}
if (nearDups.length > 0) warnings.push(`[NEAR_DUPLICATES] ${nearDups.length} pairs: ${JSON.stringify(nearDups)}`);

// Check A-E balance (14% - 26%)
const ansPct = ansDist.map(n => +((n / ALL.length) * 100).toFixed(1));
ansPct.forEach((p, i) => {
  if (p < 14 || p > 26) warnings.push(`[ANS_IMBALANCE] Option ${["A","B","C","D","E"][i]} = ${p}%`);
});

// Check every chapter has >= 7 questions
CHAPTERS.forEach(c => {
  if ((chCounts[c.id] || 0) < 7) warnings.push(`[LOW_CH_COVERAGE] Ch ${c.id} (${c.short}): ${chCounts[c.id] || 0}`);
});

const report = {
  totalQuestions: ALL.length,
  legacyCount: QUESTIONS_LEGACY.length,
  pilotCount: QUESTIONS_PILOT.length,
  verifiedCount: ALL.filter(q => q.verifyStatus === "verified").length,
  answerDistribution: { counts: ansDist, pct: ansPct },
  pilotAnswerDistribution: pilotAnsDist,
  pilotLongestCorrectRate: +((pilotLongestCorrect / QUESTIONS_PILOT.length) * 100).toFixed(1),
  byChapter: chCounts,
  byType: typeCounts,
  nearDuplicates: nearDups,
  errors,
  warnings
};

console.log(JSON.stringify(report, null, 2));
if (errors.length > 0) {
  console.error(`\nFAILED: ${errors.length} verification error(s).`);
  process.exit(1);
}
console.log(`\nPASSED: ${report.verifiedCount}/${report.totalQuestions} questions independently verified (${warnings.length} warnings).`);
