#!/usr/bin/env node
// Automated verification for SPL 1015 Dynamic Calculation Engine (20 templates x 100 runs = 2,000 tests)
// and Interactive Journal Entries (15 scenarios: Borç === Alacak + valid TDHP codes)
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const code = [
  fs.readFileSync(path.join(root, "courses/1015/config.js"), "utf8"),
  fs.readFileSync(path.join(root, "courses/1015/calc_engine.js"), "utf8"),
  fs.readFileSync(path.join(root, "courses/1015/journal_entries.js"), "utf8")
].join("\n");

const { CALC_TEMPLATES_1015, JOURNAL_ENTRIES_1015, TDHP_ACCOUNTS } = new Function(
  code + "; return { CALC_TEMPLATES_1015, JOURNAL_ENTRIES_1015, TDHP_ACCOUNTS };"
)();

const errors = [];
let totalRuns = 0;

for (const tpl of CALC_TEMPLATES_1015) {
  for (let i = 0; i < 100; i++) {
    totalRuns++;
    const g = tpl.generate();
    if (!g.q || g.q.length < 30) errors.push(`${tpl.template_id}: short stem`);
    if (!Array.isArray(g.opts) || g.opts.length !== 5) errors.push(`${tpl.template_id}: opts != 5`);
    if (new Set(g.opts).size !== 5) errors.push(`${tpl.template_id}: duplicate options ${JSON.stringify(g.opts)}`);
    if (g.opts.some(o => /NaN|undefined|Infinity/.test(o))) errors.push(`${tpl.template_id}: invalid number ${JSON.stringify(g.opts)}`);
    if (typeof g.ans !== "number" || g.ans < 0 || g.ans > 4) errors.push(`${tpl.template_id}: invalid ans ${g.ans}`);
    if (!Array.isArray(g.steps) || g.steps.length < 2) errors.push(`${tpl.template_id}: missing steps`);
  }
}

const validCodes = new Set(TDHP_ACCOUNTS.map(a => a.code));
for (const je of JOURNAL_ENTRIES_1015) {
  const sumD = je.debits.reduce((s, x) => s + x.amount, 0);
  const sumC = je.credits.reduce((s, x) => s + x.amount, 0);
  if (sumD !== sumC) errors.push(`${je.id}: Borç(${sumD}) !== Alacak(${sumC})`);
  for (const row of [...je.debits, ...je.credits]) {
    if (!validCodes.has(row.code)) errors.push(`${je.id}: unknown TDHP code ${row.code}`);
    if (row.amount <= 0) errors.push(`${je.id}: non-positive amount`);
  }
}

if (errors.length > 0) {
  console.error("FAILED:", errors.slice(0, 10));
  process.exit(1);
}
console.log(`PASSED: ${CALC_TEMPLATES_1015.length} calc templates (${totalRuns} randomized runs, 0 errors) & ${JOURNAL_ENTRIES_1015.length} journal entries (100% Borç=Alacak).`);
