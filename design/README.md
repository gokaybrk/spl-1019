# SPL Study — Visual direction exploration

Branch: `design/visual-directions` · not merged · no production code changed.

Prototypes: Claude design canvas "SPL Study — Three design directions" (9 working screens: Today, question solving, test results × 3 directions). They use realistic Turkish SPL content taken from the real banks (b3_2 KMK m.4, b1_25 TMK m.998, a1_11 4734 s. KİK teminat) and plausible mock progress.

## Directions

| | A — Paper & Sage | B — Modern Library | C — Quiet Workspace |
|---|---|---|---|
| Idea | A daily editorial letter | An architectural index / ledger | A calm task list (Things / Craft) |
| Type | Newsreader (serif) + Instrument Sans | Archivo (incl. condensed) + Source Serif 4 + IBM Plex Mono | Geist + Geist Mono |
| Palette | Warm paper #F3F0E8, ink #1F231E, sage #3F5A3C, brick #8C4A37 | Neutral #EDECE7, ink #121412, library green #1F4D3A, oxblood #8E2F24 | Off-white #FBFBF9, ink #1C1D1A, sage-teal #2F6B57 |
| Navigation | Left text sidebar, focus mode hides it | Top bar: course tabs + section tabs | Left lists sidebar (Bugün, Tekrar, Dersler) |
| Today | Headline sentence about *why* today's focus; plan in margin; 17-chapter status list | Big "Bugün", program table, weak-unit table with codes, 17-chapter "shelf" (width = exam weight, fill = mastery) | Four checkable tasks, one expanded with its reason and start button |
| Question | Serif stem, margin metadata, negative-stem underline, error-cause picker after a miss | 7/5 split; option elimination; source hidden until answered; distractor-by-distractor analysis in the rail | Numbered options, confidence step (Tahmin / Kısmen / Eminim), scratchpad for calculations |
| Results | Sentence verdict, Anladıkların / Zorlandıkların, recommended test with composition, question table | Ledger: unit table with codes, status, "what happened", error-pattern bars, next-test spec sheet | Next step first, then units grouped Tekrar gerekiyor / Gelişiyor / Oturdu, confidence insight |
| Best for | Reading-heavy law courses, calm daily use | Dense overview, power use on desktop, many courses | Mobile, quick daily sessions, accounting practice |

## Visual QA done
Rendered every screen at 1440 px and 390 px; checked answered states, error picker, elimination, confidence step, expandable rows; fixed phone overflow (A grid gutters, A chapter list, B header/nav), link underlines in B and low-contrast "ele" control. Text colours were chosen for ≥ 4.5:1 on their grounds.

## Next step
Pick one direction (or a named mix, e.g. "C structure with A typography"). Then: tokens + components on this branch, the remaining five screens (course/curriculum, adaptive test builder, explanation/remediation, PDF workspace, review queue), and integration against `INTERFACE_CONTRACTS.md`.
