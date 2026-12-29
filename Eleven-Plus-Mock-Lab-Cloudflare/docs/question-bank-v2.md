# Mock Lab v2 — question bank and exam integrity

This is an independent practice product, not a replica of or examination by GL Assessment, Kendrick School or The Buckinghamshire Grammar Schools.

## Scope
- Ten 80-question mocks, 20 questions per domain. All 800 complete question instances are unique under a structural signature including prompt, choices and visual data. Procedural variants still share skill families; that is not a claim of 800 psychometrically independent items.
- Ten original 250–280-word passages, six distinct comprehension items per passage, 70 distinct vocabulary targets, varied grammar.
- Compound words, two-answer classification, two-step codes, analogies, deduction and ordering.
- Twenty mathematics skill templates per mock, including multi-step calculation, reverse percentages, fractions, conditional probability, chart interpretation and composite diagrams.
- Twenty graphical reasoning items per mock: matrices, sequences, analogies, reflection, folding and cube nets. Vector marks are drawn locally; no copied exam assets.
- Balanced answer positions, shuffled distractors, stable question IDs and five choices. Exact multi-select marking.
- Two explicitly approximate practice profiles. Kendrick-style: two 45-minute working papers. Bucks-style: 45-minute verbal paper, four five-minute spatial sections and a 25-minute maths section. The real schools' protected question counts and exact timings are not asserted.
- Section deadlines use wall-clock time and persist locally; submitted and expired sections lock. A fresh retake clears old answers and asks for confirmation. Different practice profiles have separate records, but use the same bank.
- Results are raw marks, skill profiles and editorial difficulty estimates. They are NOT age-standardised, percentile ranks, or predicted admission results. The old local-storage key is preserved but not reused, because the questions changed.

## Validation
Run `npm run test:bank` (Node >=22.13). Validates 800 questions, option integrity, exact-content uniqueness, graphical stimuli, reading lengths, answer-position distribution, exact maths answer recalc, both timing profiles and multi-select marking. Run `npm run typecheck:app` and `npm test` for app type and build/worker checks. The app-only config avoids the starter’s pre-existing missing Cloudflare Worker type declarations.

## Further work
A panel of independent 11+ teachers and an opt-in pilot with unseen items are needed to rate item validity, response times, discrimination and difficulty. Expand the bank with new skill templates and human-authored reading/vocabulary items rather than inflating item count with parameter variations. Use server-side attempts and question delivery if a secure exam product is required; the current browser-based question bank and local results are appropriate only for practice.
