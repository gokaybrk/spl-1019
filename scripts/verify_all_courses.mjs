#!/usr/bin/env node
// Multi-Course Independent Verifier for SPL Study Platform (1019 + 1015)
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");

function loadConst(relPath, varNames) {
  const code = fs.readFileSync(path.join(root, relPath), "utf8");
  return new Function(code + `; return { ${varNames.join(", ")} };`)();
}

const { CHAPTERS } = loadConst("data/curriculum.js", ["CHAPTERS"]);
const { QUESTION_TYPE_META } = loadConst("data/sources.js", ["QUESTION_TYPE_META"]);
const { CHAPTERS_1015 } = loadConst("courses/1015/config.js", ["CHAPTERS_1015"]);

const validTypes = new Set(Object.keys(QUESTION_TYPE_META));
const FORBIDDEN_1015_RE = /\b(bağımsız denetim görüşü|baş denetçi|denetim riski|olumsuz denetim görüşü|sınırlı olumlu görüş|görüş bildirmekten kaçınma|denetçi rotasyon)\b/i;

function loadQuestionsFromDir(dirRel, regex, defaultCourseId) {
  const fullDir = path.join(root, dirRel);
  const files = fs.readdirSync(fullDir).filter(f => regex.test(f)).sort();
  const list = [];
  const counts = {};
  for (const f of files) {
    const code = fs.readFileSync(path.join(fullDir, f), "utf8");
    const m = code.match(/const\s+(QUESTIONS_[A-Z0-9_]+)\s*=/);
    if (!m) continue;
    const arr = new Function(code + `; return ${m[1]};`)();
    counts[f] = arr.length;
    arr.forEach(q => list.push({ ...q, course_id: q.course_id || defaultCourseId }));
  }
  return { list, counts };
}

function tokens(s) {
  return new Set(String(s || "").toLowerCase().replace(/[^a-zçğıöşü0-9\s]/g, " ").split(/\s+/).filter(w => w.length > 3));
}

function auditCourse(courseId, questions, chapters, globalIdSet) {
  const validChapters = new Set(chapters.map(c => c.id));
  const errors = [];
  const warnings = [];
  const verified = [];
  const ansDist = [0, 0, 0, 0, 0];
  const diffDist = { kolay: 0, orta: 0, zor: 0 };
  const typeCounts = {};
  const chCounts = {};
  const kuSet = new Set();
  let longestCorrect = 0;
  let boilerplateWrong = 0;

  for (const q of questions) {
    const qErr = [];
    if (globalIdSet.has(q.id)) qErr.push(`GLOBAL_DUP_ID:${q.id}`);
    globalIdSet.add(q.id);
    if (q.course_id !== courseId) qErr.push(`COURSE_ID_MISMATCH:${q.course_id}`);
    if (!validChapters.has(q.ch)) qErr.push(`INVALID_CH:${q.ch}`);
    if (!validTypes.has(q.type)) qErr.push(`INVALID_TYPE:${q.type}`);
    if (!["kolay", "orta", "zor"].includes(q.diff)) qErr.push(`INVALID_DIFF:${q.diff}`);
    if (!Array.isArray(q.opts) || q.opts.length !== 5) qErr.push("OPTS!=5");
    if (typeof q.ans !== "number" || q.ans < 0 || q.ans > 4) qErr.push("INVALID_ANS");
    if (!q.q || q.q.trim().length < 25) qErr.push("SHORT_STEM");
    if (!q.exp || q.exp.trim().length < 25) qErr.push("SHORT_EXP");
    if (!q.lawRef || q.lawRef.trim().length < 3) qErr.push("NO_LAWREF");
    if (!Array.isArray(q.sources) || q.sources.length === 0) qErr.push("NO_SOURCES");
    if (!q.verifiedAt) qErr.push("NO_VERIFIED_AT");
    if (!Array.isArray(q.wrongExps) || q.wrongExps.length !== 5) qErr.push("WRONG_EXPS!=5");
    if (Array.isArray(q.opts) && q.opts.length === 5) {
      const norm = new Set(q.opts.map(o => String(o).trim().toLowerCase()));
      if (norm.size !== 5) qErr.push("DUP_OPTS");
    }
    if (q.subtopic && /(%|\b\d+\s*(yıl|ay|gün|tl|milyon|bin)\b|\b\d+\/\d+\b)/i.test(q.subtopic)) qErr.push(`SPOILER_SUBTOPIC:${q.subtopic}`);
    if (courseId === "1015" && FORBIDDEN_1015_RE.test(`${q.q} ${q.exp} ${q.subtopic || ""}`)) {
      qErr.push("OUT_OF_SCOPE_AUDIT_TOPIC");
    }

    if (courseId === "1015" || /^batch_/.test(q.origin || "")) {
      if (!q.knowledge_id) qErr.push("NO_KNOWLEDGE_ID");
      const badW = (q.wrongExps || []).some((w, idx) => idx !== q.ans && (!w || w.length < 10 || /bu seçenek yanlıştır|bkz\. çözüm/i.test(w)));
      if (badW) {
        boilerplateWrong++;
        warnings.push(`[GENERIC_WRONG_EXP] ${q.id}`);
      }
      if (Array.isArray(q.opts) && q.opts.length === 5) {
        const lens = q.opts.map(o => String(o).length);
        if (lens[q.ans] === Math.max(...lens) && lens.filter(l => l === lens[q.ans]).length === 1) longestCorrect++;
      }
    }

    if (qErr.length) {
      errors.push(`[${courseId}:${q.id}] ${qErr.join(", ")}`);
      continue;
    }
    if (q.verifyStatus === "verified") {
      verified.push(q);
      ansDist[q.ans]++;
      diffDist[q.diff]++;
      typeCounts[q.type] = (typeCounts[q.type] || 0) + 1;
      chCounts[q.ch] = (chCounts[q.ch] || 0) + 1;
      kuSet.add(q.knowledge_id || q.groupId || q.id);
    }
  }

  // Near-duplicate check within course & chapter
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
  if (nearDups.length) warnings.push(`[NEAR_DUPS] ${nearDups.length} pairs`);

  const ansPct = ansDist.map(n => verified.length ? +((n / verified.length) * 100).toFixed(1) : 0);
  ansPct.forEach((p, i) => {
    if (p < 15 || p > 25) warnings.push(`[ANS_IMBALANCE] ${["A","B","C","D","E"][i]}=${p}%`);
  });

  const diffPct = Object.fromEntries(Object.entries(diffDist).map(([k, v]) => [k, verified.length ? +((v / verified.length) * 100).toFixed(1) : 0]));
  const chapterBreakdown = chapters.map(c => ({ ch: c.id, short: c.short, count: chCounts[c.id] || 0 }));

  return {
    courseId,
    total: questions.length,
    verified: verified.length,
    uniqueKnowledgeUnits: kuSet.size,
    ansDist,
    ansPct,
    diffDist,
    diffPct,
    longestCorrectPct: verified.length ? +((longestCorrect / verified.length) * 100).toFixed(1) : 0,
    boilerplateWrong,
    typeCounts,
    chapterBreakdown,
    nearDuplicates: nearDups,
    errors,
    warnings
  };
}

const globalIdSet = new Set();
const q1019 = loadQuestionsFromDir("data", /^questions_.*\.js$/, "1019");
const q1015 = loadQuestionsFromDir("courses/1015", /^questions_1015_.*\.js$/, "1015");

const rep1019 = auditCourse("1019", q1019.list, CHAPTERS, globalIdSet);
const rep1015 = auditCourse("1015", q1015.list, CHAPTERS_1015, globalIdSet);

const summary = {
  totalQuestionsAllCourses: rep1019.verified + rep1015.verified,
  globalUniqueIds: globalIdSet.size,
  courses: {
    "1019": { files: q1019.counts, ...rep1019 },
    "1015": { files: q1015.counts, ...rep1015 }
  }
};

console.log(JSON.stringify(summary, null, 2));

const allErrors = [...rep1019.errors, ...rep1015.errors];
if (allErrors.length > 0) {
  console.error(`\nFAILED: ${allErrors.length} error(s) across courses.`);
  process.exit(1);
}
console.log(`\nPASSED: 1019 (${rep1019.verified}) + 1015 (${rep1015.verified}) = ${summary.totalQuestionsAllCourses} verified questions, 0 ID collisions, 0 errors.`);
