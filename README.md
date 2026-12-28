# RRB Station Master Mock Test (TCS iON style)

A React + Vite practice app for RRB Station Master (CEN 08/2026), using the official 100-question / 120-minute / 1-mark pattern with 1/3 negative marking.

## Run it

```bash
npm install
npm run dev
```

Production build: `npm run build`. Unit tests: `npm test`.

## Day-wise practice

The navbar has a **Choose Exam** dropdown (currently RRB Station Master, with a disabled "More exams coming soon" placeholder) next to the identically styled **Practice Day** dropdown:

- **Day 1** — questions from the attached `RRB Station Master CEN 08_2026 — Day 1 Mock Test.pdf` (`src/data/day1Pdf.js`), fully rebuilt from the 20-page paper: 30/30/20/20 split, all 100 questions and options checked against the PDF, with formula-first solutions, DI visuals and both RC passages.
- **Day 2** — questions from the attached `RRB Station Master CEN 08_2026 — Day 2 Mock Test.pdf` (re-synced 19 Dec 2026; `src/data/day2Pdf.js`), with the same 30/30/20/20 pattern, four DI data sets (table, scatter plot, normal curve and three-set Venn), and formula-first solutions.
- **Day 3** — questions from the attached `RRB Station Master CEN 08_2026 — Day 3 Mock Test.pdf` (`src/data/day3Pdf.js`), 18-page paper with the same 30/30/20/20 pattern, four DI data sets (zonal table, scatter plot, normal curve and three-set Venn), formula-first solutions, and syllabus-chip topic badges.
- **Day 4 (Revised Edition)** — questions from the attached `RRB Station Master CEN 08_2026 — Day 4 Mock Test (Revised).pdf` (`src/data/day4Pdf.js`), 8-page revised paper (paper code SM-2026-MOCK-DAY-04 (Rev.)) with the same 30/30/20/20 pattern (Physics Q1–12 / Mathematics Q13–30), six DI data sets (text caselet, station table, line graph, scatter plot, normal curve and Venn region counts), formula-first solutions, and syllabus-chip topic badges. This edition supersedes the earlier Day 4 bank in the Day 4 practice slot.
- **Day 5** — questions from the attached `RRB Station Master CEN 08_2026 — Day 5 Mock Test.pdf` (`src/data/day5Pdf.js`), 17-page paper with the same 30/30/20/20 pattern, three DI data sets (terminal table, scatter plot and normal curve), formula-first solutions, and syllabus-chip topic badges.
- **Day 6** — questions from the attached `RRB Station Master CEN 08_2026 — Day 6 Mock Test.pdf` (`src/data/day6Pdf.js`), 17-page paper with the same 30/30/20/20 pattern, four DI data sets (corridor table, scatter plot, normal curve and three-set Venn), formula-first solutions, and syllabus-chip topic badges.

Keying notes are documented at the top of each bank:

- Day 1 Q48 is keyed D because the given data allows two possible volumes (792 cm³ or 924 cm³).
- Day 1 Q92 was corrected to A (4): the shared digits 1, 5 and 2 belong to the shared letters I, T and E, leaving the digit 4 (unique to EDIT) as the code for D. The earlier positional reading contradicted the method used in Q90.
- Day 2 Q61 reads "exactly one of S2 and S3 is Occupied" because the printed "cannot both be Occupied" also admitted option B; the corrected rule makes the keyed option D unique.
- Day 2 Q70 adds "Q is at the top" because the printed clues admitted four arrangements; the added clue fixes position 3 as S (option C).
- Day 2 Q100 adds "C6 is ahead of C4" because the printed clues admitted both C2 and C3 at position 2; the added clue fixes C3 (option C).
- Day 3 Q11 states the expenditure ratio as 3 : 4 (printed 4 : 3 forces a negative scale); P's income is ₹16,800 (option B).
- Day 3 Q18 corrects the third RHS 4 → 2 so (1, 2, 3) satisfies all three equations (option A).
- Day 3 Q50 options list B as the fourth arrangement's neighbour; the clues force B immediate right of F, keyed B.
- Day 3 Q56 adds "T is immediately above R" so floor 4 is uniquely T (option C).
- Day 3 Q82's two example triads imply different second-step permutations; keyed to the RAIL example — CALM (option A).
- Day 4 was replaced wholesale by the Revised Edition (see above); the earlier bank's keying notes no longer apply.
- Day 5 Q41 adds "E is immediate left of D" so the person opposite B is uniquely E (option C); the printed clues left E/F interchangeable.
- Day 6 Q43 adds "T is immediate right of S" so the person opposite Q is uniquely T (option C); the printed clues left T/U interchangeable.
- Day 6 Q44 adds "D is at the extreme left end" so position 2 from the left is uniquely E (option D); the printed clues left D/E interchangeable at positions 1–2.

The papers use the official sections: Basic Science & Mathematics (30), Data Analysis & Interpretation (30), Logical Capability (20) and Mental Reasoning (20), with derived answer keys, their charts/tables/RC passages, and formula-first step-by-step explanations.

## Features

- **Exam interface**: sticky utility navbar with metadata-rich CHOOSE EXAM and PRACTICE DAY dropdowns and a live answered counter, plus a dark test banner with candidate, total timer, average-time-per-question pace, Stop/Resume Timer, Reset Timer (restores the full duration while keeping answers), Instructions and Submit; section tabs; the current question's **topic badge** beside its number; colour-coded question palette with active highlighting; submission summary.
- **Step-by-Step Solution card**: collapsible card under each question with numbered steps, Formula / Rule Used, Quick Tip and Watch Out callouts, generated dynamically per question.
- **Google AI Mode link**: next to each question (and in answer review) opens the exact question text in a new tab with Google Search AI Mode (`&udm=50`). Implemented as a real anchor (`<a target="_blank">`) so popup blockers cannot silently swallow the click; the tooltip reads "Open in Google AI Mode".
- **Questions Covered in This Paper**: a paper-mapped topic browser with grouped/flat views, section filters and search. Each topic card shows exact question-number pills (e.g. Q54–Q56) from the selected paper, taken from per-question tags in `src/data/questionTopics.js`. Click a topic name for a 10-question quiz or a number pill to jump straight to that question in the full paper.
- **Saved progress**: scores, attempts, selection and the live exam session (answers, markings, visited questions, current question and timer) auto-save in browser local storage, so a reload resumes the same paper exactly where you left off. Includes JSON backup/import and a progress drawer. Submitting or retaking clears the active session.

## Data files

- `src/data/stationMaster.js` — sections and exam constants
- `src/data/day1Pdf.js`, `src/data/day1Solutions.js` — Day 1 question bank and formula-first solutions
- `src/data/day2Pdf.js`, `src/data/day2Solutions.js` — Day 2 question bank and formula-first solutions
- `src/data/day3Pdf.js`, `src/data/day3Solutions.js` — Day 3 question bank and formula-first solutions
- `src/data/day4Pdf.js`, `src/data/day4Solutions.js` — Day 4 question bank and formula-first solutions
- `src/data/day5Pdf.js`, `src/data/day5Solutions.js` — Day 5 question bank and formula-first solutions
- `src/data/day6Pdf.js`, `src/data/day6Solutions.js` — Day 6 question bank and formula-first solutions
- `src/data/day1Topics.js`, `src/data/day2Topics.js`, `src/data/day3Topics.js`, `src/data/day4Topics.js`, `src/data/day5Topics.js`, `src/data/day6Topics.js` — per-question topic tags
- `src/data/exams.js` — exam/day registry
- `src/data/visuals.js`, `src/components/Visual.jsx` — charts, tables, Venn and other visuals
- `src/data/questionTopics.js`, `src/data/topics.js` — paper-specific topic tags and quizzes
- `src/data/questionTricks.js` — solution-card generator
- `src/lib/progress.js` — storage and backup
- `src/App.jsx`, `src/styles.css` — screens and styling

Practice tool only; not affiliated with RRB or TCS iON.
