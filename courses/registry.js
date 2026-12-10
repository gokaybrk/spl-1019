// SPL Gayrimenkul Değerleme Lisansı — Merkezi Çok Dersli Kayıt Sistemi (Course Registry)
// Aktif dersler: 1019 (Gayrimenkul Mevzuatı) & 1015 (İnşaat ve Gayrimenkul Muhasebesi)
// Gelecek dersler (1014, 1001) çalışır durumda gösterilmez, "Yakında" olarak işaretlenir.

function buildCourseRegistry() {
  const q1019 = [
    ...(typeof QUESTIONS_LEGACY !== "undefined" ? QUESTIONS_LEGACY : []),
    ...(typeof QUESTIONS_PILOT !== "undefined" ? QUESTIONS_PILOT : []),
    ...(typeof QUESTIONS_BATCH_1 !== "undefined" ? QUESTIONS_BATCH_1 : []),
    ...(typeof QUESTIONS_BATCH_2 !== "undefined" ? QUESTIONS_BATCH_2 : []),
    ...(typeof QUESTIONS_BATCH_3 !== "undefined" ? QUESTIONS_BATCH_3 : []),
    ...(typeof QUESTIONS_BATCH_4 !== "undefined" ? QUESTIONS_BATCH_4 : []),
    ...(typeof QUESTIONS_BATCH_5 !== "undefined" ? QUESTIONS_BATCH_5 : [])
  ].filter(q => q.verifyStatus === "verified").map(q => ({ ...q, course_id: "1019" }));

  const q1015 = [
    ...(typeof QUESTIONS_1015_B1 !== "undefined" ? QUESTIONS_1015_B1 : []),
    ...(typeof QUESTIONS_1015_B2 !== "undefined" ? QUESTIONS_1015_B2 : []),
    ...(typeof QUESTIONS_1015_B3 !== "undefined" ? QUESTIONS_1015_B3 : []),
    ...(typeof QUESTIONS_1015_B4 !== "undefined" ? QUESTIONS_1015_B4 : [])
  ].filter(q => q.verifyStatus === "verified").map(q => ({ ...q, course_id: "1015" }));

  return {
    "1019": {
      id: "1019",
      code: "SPL 1019",
      name: "Gayrimenkul Mevzuatı",
      shortName: "Gayrimenkul Mevzuatı",
      active: true,
      mktLabel: "30.06.2026",
      defaultExamDate: "2026-12-18",
      examRules: { questionCount: 25, durationMinutes: 45, pointsPerQuestion: 4, modulePassingScore: 50, licenseAverageScore: 60 },
      chapters: typeof CHAPTERS !== "undefined" ? CHAPTERS : [],
      questions: q1019,
      traps: typeof TRAPS !== "undefined" ? TRAPS : [],
      flashcards: typeof FLASHCARDS !== "undefined" ? FLASHCARDS : [],
      sources: typeof KNOWLEDGE_SOURCES !== "undefined" ? KNOWLEDGE_SOURCES : [],
      conflicts: typeof LEGISLATION_CONFLICTS !== "undefined" ? LEGISLATION_CONFLICTS : [],
      toolsMode: "law",
      heavyChapters: [3, 3, 2, 1, 5, 8, 12, 15, 14, 11]
    },
    "1015": {
      id: "1015",
      code: "SPL 1015",
      name: "İnşaat ve Gayrimenkul Muhasebesi",
      shortName: "İnşaat Muhasebesi",
      active: true,
      mktLabel: "30.06.2026",
      defaultExamDate: "2026-12-18",
      examRules: { questionCount: 25, durationMinutes: 45, pointsPerQuestion: 4, modulePassingScore: 50, licenseAverageScore: 60 },
      chapters: typeof CHAPTERS_1015 !== "undefined" ? CHAPTERS_1015 : [],
      questions: q1015,
      traps: typeof TRAPS_1015 !== "undefined" ? TRAPS_1015 : [],
      flashcards: typeof FLASHCARDS_1015 !== "undefined" ? FLASHCARDS_1015 : [],
      sources: typeof SOURCES_1015 !== "undefined" ? SOURCES_1015 : [],
      conflicts: typeof CONFLICTS_1015 !== "undefined" ? CONFLICTS_1015 : [],
      formulas: typeof FORMULAS_1015 !== "undefined" ? FORMULAS_1015 : [],
      comparisons: typeof COMPARISONS_1015 !== "undefined" ? COMPARISONS_1015 : [],
      calcTemplates: typeof CALC_TEMPLATES_1015 !== "undefined" ? CALC_TEMPLATES_1015 : [],
      journalEntries: typeof JOURNAL_ENTRIES_1015 !== "undefined" ? JOURNAL_ENTRIES_1015 : [],
      rates: typeof RATES_1015_2026 !== "undefined" ? RATES_1015_2026 : {},
      toolsMode: "accounting",
      heavyChapters: [8, 8, 8, 8, 5, 5, 6, 6, 3, 3, 4, 4, 7, 7, 2, 2, 1]
    },
    "1014": {
      id: "1014",
      code: "SPL 1014",
      name: "Gayrimenkul Değerleme Esasları",
      shortName: "Değerleme Esasları",
      active: false,
      comingSoon: true,
      mktLabel: "30.06.2026"
    },
    "1001": {
      id: "1001",
      code: "SPL 1001",
      name: "Dar Kapsamlı Sermaye Piyasası Mevzuatı ve Meslek Kuralları",
      shortName: "Dar Kapsamlı SPK",
      active: false,
      comingSoon: true,
      mktLabel: "30.06.2026"
    }
  };
}
