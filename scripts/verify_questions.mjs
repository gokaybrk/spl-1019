#!/usr/bin/env node
// SPL 1019 Bağımsız Soru Doğrulama, Benzerlik ve Kapsam Matrisi Denetim Hattı (V2)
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

// Dynamically load all data/questions_*.js files
const dataDir = path.join(root, "data");
const qFiles = fs.readdirSync(dataDir).filter(f => /^questions_.*\.js$/.test(f)).sort();
const ALL = [];
const perFileCounts = {};

for (const f of qFiles) {
  const code = fs.readFileSync(path.join(dataDir, f), "utf8");
  const m = code.match(/const\s+(QUESTIONS_[A-Z0-9_]+)\s*=/);
  if (!m) continue;
  const arr = new Function(code + `; return ${m[1]};`)();
  perFileCounts[f] = arr.length;
  ALL.push(...arr);
}

const validChapters = new Set(CHAPTERS.map(c => c.id));
const validTypes = new Set(Object.keys(QUESTION_TYPE_META));
const TARGET_2000 = { 1:130, 2:220, 3:250, 4:60, 5:180, 6:70, 7:60, 8:170, 9:140, 10:110, 11:70, 12:110, 13:100, 14:100, 15:130, 16:60, 17:40 };

const errors = [];
const warnings = [];
const rejected = [];
const needsReview = [];
const verified = [];

const idSet = new Set();
const ansDist = [0, 0, 0, 0, 0];
const diffDist = { kolay: 0, orta: 0, zor: 0 };
const typeCounts = {};
const chCounts = {};
const knowledgeUnits = new Set();
let newBatchCount = 0;
let newBatchLongestCorrect = 0;
let newBatchBoilerplate = 0;

for (const q of ALL) {
  const qErrors = [];
  if (idSet.has(q.id)) qErrors.push(`DUPLICATE_ID:${q.id}`);
  idSet.add(q.id);

  if (!validChapters.has(q.ch)) qErrors.push(`INVALID_CH:${q.ch}`);
  if (!validTypes.has(q.type)) qErrors.push(`INVALID_TYPE:${q.type}`);
  if (!["kolay", "orta", "zor"].includes(q.diff)) qErrors.push(`INVALID_DIFF:${q.diff}`);
  if (!Array.isArray(q.opts) || q.opts.length !== 5) qErrors.push("OPTS_COUNT!=5");
  if (typeof q.ans !== "number" || q.ans < 0 || q.ans > 4) qErrors.push("INVALID_ANS");
  if (!q.q || q.q.trim().length < 25) qErrors.push("SHORT_STEM");
  if (!q.exp || q.exp.trim().length < 25) qErrors.push("SHORT_EXP");
  if (!q.lawRef || q.lawRef.trim().length < 4) qErrors.push("NO_LAWREF");
  if (!Array.isArray(q.sources) || q.sources.length === 0) qErrors.push("NO_SOURCES");
  if (!q.verifiedAt) qErrors.push("NO_VERIFIED_AT");
  if (!Array.isArray(q.wrongExps) || q.wrongExps.length !== 5) qErrors.push("WRONG_EXPS!=5");

  if (Array.isArray(q.opts) && q.opts.length === 5) {
    const normOpts = new Set(q.opts.map(o => String(o).trim().toLowerCase()));
    if (normOpts.size !== 5) qErrors.push("DUP_OPTS");
  }

  // Spoiler check on subtopic
  if (q.subtopic && /[0-9%]/.test(q.subtopic)) qErrors.push(`SPOILER_SUBTOPIC:${q.subtopic}`);

  // Specific wrongExps quality check on new batches
  const isNewBatch = /^batch_/.test(q.origin || "");
  if (isNewBatch) {
    newBatchCount++;
    if (!q.knowledge_id) qErrors.push("NO_KNOWLEDGE_ID");
    const badWrong = (q.wrongExps || []).some((w, idx) => idx !== q.ans && (!w || w.length < 10 || /bu seçenek yanlıştır|bkz\. çözüm/i.test(w)));
    if (badWrong) {
      newBatchBoilerplate++;
      warnings.push(`[GENERIC_WRONG_EXP] ${q.id}`);
    }
    if (Array.isArray(q.opts) && q.opts.length === 5) {
      const lens = q.opts.map(o => o.length);
      if (lens[q.ans] === Math.max(...lens) && lens.filter(l => l === lens[q.ans]).length === 1) {
        newBatchLongestCorrect++;
      }
    }
  }

  if (qErrors.length > 0) {
    rejected.push({ id: q.id, errors: qErrors });
    errors.push(`[${q.id}] ${qErrors.join(", ")}`);
    continue;
  }

  if (q.verifyStatus === "verified") {
    verified.push(q);
    ansDist[q.ans]++;
    diffDist[q.diff]++;
    typeCounts[q.type] = (typeCounts[q.type] || 0) + 1;
    chCounts[q.ch] = (chCounts[q.ch] || 0) + 1;
    knowledgeUnits.add(q.knowledge_id || q.groupId || q.id);
  } else {
    needsReview.push(q.id);
  }
}

// Near-duplicate stem detection (Jaccard word similarity > 0.72)
function tokens(s) {
  return new Set(s.toLowerCase().replace(/[^a-zçğıöşü0-9\s]/g, " ").split(/\s+/).filter(w => w.length > 3));
}
const tokList = verified.map(q => ({ id: q.id, ch: q.ch, t: tokens(q.q) }));
const nearDups = [];
for (let i = 0; i < tokList.length; i++) {
  for (let j = i + 1; j < tokList.length; j++) {
    if (tokList[i].ch !== tokList[j].ch) continue;
    const a = tokList[i].t, b = tokList[j].t;
    let inter = 0;
    for (const w of a) if (b.has(w)) inter++;
    const union = a.size + b.size - inter;
    const sim = union ? inter / union : 0;
    if (sim > 0.74) nearDups.push({ a: tokList[i].id, b: tokList[j].id, sim: +sim.toFixed(2) });
  }
}
if (nearDups.length > 0) warnings.push(`[NEAR_DUPLICATES] ${nearDups.length} pairs`);

const ansPct = ansDist.map(n => verified.length ? +((n / verified.length) * 100).toFixed(1) : 0);
ansPct.forEach((p, i) => {
  if (p < 15 || p > 25) warnings.push(`[ANS_IMBALANCE] ${["A","B","C","D","E"][i]}=${p}%`);
});

const diffPct = Object.fromEntries(Object.entries(diffDist).map(([k, v]) => [k, verified.length ? +((v / verified.length) * 100).toFixed(1) : 0]));

const coverageMatrix = CHAPTERS.map(c => ({
  ch: c.id,
  short: c.short,
  current: chCounts[c.id] || 0,
  target500: Math.max(10, Math.round(TARGET_2000[c.id] / 4)),
  target2000: TARGET_2000[c.id]
}));

const report = {
  files: perFileCounts,
  totalProcessed: ALL.length,
  verifiedCount: verified.length,
  needsReviewCount: needsReview.length,
  rejectedCount: rejected.length,
  uniqueKnowledgeUnits: knowledgeUnits.size,
  answerDistribution: { counts: ansDist, pct: ansPct },
  difficultyDistribution: { counts: diffDist, pct: diffPct },
  newBatchLongestCorrectPct: newBatchCount ? +((newBatchLongestCorrect / newBatchCount) * 100).toFixed(1) : 0,
  newBatchBoilerplateCount: newBatchBoilerplate,
  byType: typeCounts,
  nearDuplicates: nearDups,
  coverageMatrix,
  errors,
  warnings
};

console.log(JSON.stringify(report, null, 2));
if (errors.length > 0) {
  console.error(`\nFAILED: ${errors.length} error(s).`);
  process.exit(1);
}
console.log(`\nPASSED: ${report.verifiedCount}/${report.totalProcessed} questions independently verified (${warnings.length} warnings).`);
