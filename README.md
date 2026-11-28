# Multi-Exam Mock Test App (TCS iON style)

A React + Vite app with a navbar switcher for three exams:

| Exam | Questions | Duration | Sections | Marking |
| --- | --- | --- | --- | --- |
| RRB Station Master (CEN 08/2026) | 100 | 120 min | Basic Science, Mathematical & Analytical Capability 60 · Logical Capability 20 · Mental Reasoning 20 | +1 / −1/3 |
| RRB NTPC (Under Graduate) CBT-1 | 100 | 90 min | General Awareness 40 · General Intelligence & Reasoning 30 · Numerical Ability 30 | +1 / −1/3 |
| CAT | 66 | 120 min (40 min per section) | VARC 24 · DILR 22 · QA 20 | +1 / −1 for MCQs; TITA has no negative marking |

## Run it

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (default `http://localhost:5173`). Production build: `npm run build`. Unit tests: `npm test` (7 tests covering linear equations, quadratics, percentages, ratios, geometry, unknown types and every question in all banks).

## Navbar switcher

The exam tabs at the top switch between the three exams. Switching resets the test to the instructions screen for that exam and restores its default medium. The selected exam controls the section tabs, syllabus chips, timer, marking scheme, language policy and result layout.

## Day-wise practice (Station Master only)

A **Practice Day** dropdown appears in the navbar when Station Master is selected:

- **Day 1** — the 100-question practice paper imported from `RRB Station Master - Day 1 Practice Paper.pdf`, including its passenger-traffic table, beverage Venn data and Kavach RC passage (`src/data/day1Pdf.js`)
- **Day 2** — a fresh 100-question paper with new questions and two new RC passages (`src/data/stationMasterDay2.js`), selected by default. This will be replaced when the Day 2 PDF is supplied; only the question/passage data changes.

Both days use the same official 60/20/20 pattern, 120-minute timer and 1/3 negative marking. Switching days resets the test to that day's instructions screen, and the chosen day is shown on the instructions, exam header and result screen. Add future days by appending a `{ id, label, subtitle, questions, passages }` entry to the `days` array in `src/data/exams.js`.

## Learning features

- **Save my progress**: every finished test (full paper or topic quiz) is saved in browser local storage with score, accuracy, date, exam and day. The **📊 Progress** button in the navbar opens a drawer with totals, best score, recent attempts, a **Download backup** / **Import backup** pair for a JSON file, and a button to restart the 4-week plan.
- **Week-wise topic tracker**: a 4-week plan per exam, calculated from the date you first opened the app. The current week is highlighted on the instructions screen and in the progress drawer; you can switch weeks manually to see each week's focus topics.
- **Step-by-Step Solution card**: shown under every question and built by the strictly guarded generator in `src/data/questionTricks.js`. The card title is **⚡ Step-by-Step Solution** and it always contains four parts: numbered solving steps taken from the same approach as the post-submit explanation, a **Formula / Rule Used** box with the general law/formula (or Key Concept for RC and factual questions), a **Quick Tip** box with a topic-specific exam shortcut, and a **Watch out** box with that topic's common trap. Rules are topic-guarded (a quadratic rule only fires for x², conceptual RC never gets a fake equation, work problems legitimately use LCM), and unknown types get a generic breakdown. No question text or raw parameter lists are injected.
- **Topic-wise exams**: choose any topic from the current paper for a 10-question quiz (or fewer if the topic has fewer questions) with the normal palette, timer, marking and result review. Topic quizzes are saved separately in progress.

## Features

- **Instructions screen**: exam-specific pattern, syllabus chips, language selection (or English-only note for CAT), marking scheme and candidate details. Station Master also shows the official qualification/CBAT/merit details.
- **Exam interface**: sticky navbar, total timer, colour-coded question palette, section tabs, passage display for passage-based questions, and scrollable palettes for large sections.
- **CAT-specific**: a separate 40-minute timer per section with automatic advance when a section expires, plus TITA numeric input questions ("No negative" marker).
- **TCS iON-style actions**: Save & Next, Clear Response, Mark for Review & Next, submission confirmation; ← / → arrow keys navigate questions.
- **Stop Timer**: in practice mode, the Stop Timer button (or `P` key) pauses both the total and sectional timers. Click Resume or press `P` again to continue; a paused banner makes the state obvious. Not available in the real exam.
- **Real exam-style visuals**: DI questions display proper rendered tables, bar charts, line graphs, pie charts, scatter plots, statistical curves, stacked bars and Venn diagrams instead of text descriptions. Visuals are shared across question sets and also appear in the answer review.
- **Auto-submit** when the total timer reaches zero.
- **Result screen**: raw score with each exam's marking scheme, accuracy, section-wise performance, and expandable review with passages, answers and explanations. Filters: Correct / Incorrect / Skipped / Marked.

## Data files

- `src/data/exams.js` — exam registry and per-exam config (duration, marking, languages, sections, questions, passages).
- `src/data/stationMaster.js` — Day 1 official CEN 08/2026 question bank (100).
- `src/data/stationMasterDay2.js` — Day 2 new question bank (100) with fresh passages.
- `src/data/visuals.js` + `src/components/Visual.jsx` — chart/table specs and SVG/CSS renderers for DI questions in both days.
- `src/data/ntpcUG.js` — NTPC UG bank (100; reuses relevant Station Master reasoning/math questions).
- `src/data/cat.js` — CAT-style bank (66) with VARC/DILR passages and TITA questions.
- `src/App.jsx` — screens and exam logic. `src/styles.css` — styling.

Question fields: `id`, `section`, optional `passageId`, `text`, `options` (empty for TITA), `answer` (0-based MCQ index or numeric value for TITA), `explanation`, optional `type: 'tita'` and `tolerance`.

Practice tool only; not affiliated with RRB, CAT validators or TCS iON.
