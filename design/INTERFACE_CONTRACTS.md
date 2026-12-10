# SPL Study — UI interface contracts (design branch)

Status: proposal. Nothing in `js/app.js`, `data/`, `courses/` or the storage schema has been changed on this branch.
Audience: the agent that owns question banks, adaptive logic and data architecture.

The three prototype directions (canvas: "SPL Study — Three design directions") all read the same data. Everything below is
**additive**: existing question IDs, course IDs, `spl_platform_state_v2`, `spl_1019_study_state_v1` migration, `qStats`,
`qSR`, `errorLogs`, `examHistory` and the selection logic stay as they are.

## 1. What the new UI already gets from existing data

| UI element | Source today |
|---|---|
| Question stem, options, answer, per-option explanation, tip, law reference | `q.q`, `q.opts`, `q.ans`, `q.wrongExps[]`, `q.tip`, `q.lawRef`, `q.sources[]` |
| Difficulty, question type, past-exam pattern | `q.diff`, `q.type`, `q.pastPattern` |
| Knowledge unit grouping | `q.knowledge_id` (1015 and 1019 batches), fallback `q.groupId` / `q.id` (legacy) |
| Error categories on the question screen | `ERROR_CATEGORIES`, `updateErrorCategory(qid, cat)` |
| Option elimination | `activeSession.eliminated[i]` (exists) |
| Review queue counts and reasons | `getReviewQueueItems()` |
| Chapter status words (Oturdu / Gelişiyor / Zayıf / Başlanmadı) | `computeChapterStats()` → `learned / growing / weak / unmeasured` |
| Chapter exam weight (B's "shelf") | `CHAPTERS[].weight` |
| Readiness / predicted score | `computeMetrics().readiness`, `examAvg` |
| Resume reading | `state.pdf.page`, `chapterPages` |
| Exam countdown | `daysUntilExam()` |

## 2. Required additions (all three directions)

### 2.1 Knowledge-unit labels — **blocking**
The UI talks about units in words ("Her hâlde ortak yer sayılan alanlar"), but `knowledge_id` values are bare slugs.

```js
// data/knowledge_units.js (new, one per course or merged)
const KNOWLEDGE_UNITS = {
  "k_ch5_tanimlar": { course_id: "1019", ch: 5, label: "Eklenti, ortak yer ve bağımsız bölüm tanımları",
                      lawRef: "634 s. KMK m.2", short: "Eklenti tanımı" },
  // …
};
```
Fallback when missing: `q.subtopic`. The UI must never show a raw `k_…` id except in Direction B, where it is shown on purpose as a secondary mono code.

### 2.2 Per-unit statistics
```js
computeUnitStats(knowledgeId, courseId) → {
  total, attempted, correct, attempts,            // across all variations in the unit
  accuracy,                                        // 0–100 | null
  status: "learned" | "growing" | "weak" | "unmeasured",   // same thresholds as computeChapterStats
  lastErrorCat,                                    // from errorLogs
  nextDue,                                         // min qSR.nextDue over the unit's questions
  variationsSeen                                   // distinct question ids answered
}
```

### 2.3 Per-session answer log
`finishSession()` stores only `{correct, total, score}`. The results screens need per-question rows and per-unit grouping.
Add to `activeSession` (kept in `examHistory` only as a summary, max 30 as today):

```js
sess.answers = [{ qid, selected, correct, elapsedMs, confidence /* see 3.1 */, eliminated: [idx…] }]
sess.result.units = [{ knowledge_id, correct, total, statusBefore, statusAfter }]
sess.result.errorCats = { bilgi: 0, kavram: 1, sure_oran: 2, istisna: 0, kok: 0, hesap: 0 }
```

### 2.4 Next recommendation
One function the results screen and the Today screen both call:
```js
getNextRecommendation(courseId, lastSession?) → {
  title,                         // "Pekiştirme testi"
  questionIds,                   // already selected by your algorithm
  estMinutes,
  composition: [{ knowledge_id, count, reason }],   // "3 · Ortak yer istisnaları · olumsuz köklü varyasyonlar"
  rationale                      // one or two plain sentences
}
```

### 2.5 Today plan
```js
getTodayPlan(courseIds) → [{
  kind: "review" | "adaptive" | "reading" | "calc" | "exam",
  courseId, minutes, count, title, reason,
  launch: () => void            // calls startSession / navigate as today
}]
```
Total should respect `dailyMinutes`. Order matters (the UI numbers the items).

## 3. Optional additions (direction-specific)

### 3.1 Confidence rating — Direction C
Before checking, the learner picks *Tahmin / Kısmen / Eminim*. Proposed use in your algorithm:
- wrong + `sure` → misconception: schedule tomorrow, top of queue
- right + `guess` → do not count toward "learned"
Store as `sess.answers[].confidence` and optionally `qStats[qid].lastConfidence`. Default `null` (UI hides the step if disabled).

### 3.2 Negative-stem emphasis — Directions A and B
UI highlights "değildir / yanlıştır / hariç / yer almaz" in the stem. Either derive with a regex in the UI or add
`q.stemEmphasis: "yer almaz"` to questions of `type` `olumsuz` / `istisna`.

### 3.3 Calculation scratchpad — Direction C
Lines per question: `state.scratch[qid] = ["40000000*0,03", …]` (cap 20 lines, cleared on reset). UI only.

### 3.4 Unit history string — Direction A margin
"6 denemede 2 doğru" — covered by 2.2.

## 4. Storage

All new fields live inside the existing per-course object in `spl_platform_state_v2` with defaults on load:
`answers` inside sessions, `scratch: {}`, `qStats[qid].lastConfidence` (optional). No new localStorage keys,
no IndexedDB changes. Export/import backup keeps working because it serialises the whole state.

## 5. Things the UI will not do
- It does not select questions; it only displays `questionIds` returned by your functions.
- It does not recompute spaced-repetition intervals.
- Mock content lives only in the design canvas; nothing on this branch writes to real state.
