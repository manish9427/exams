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

- **Day 1** — questions from `RRB Station Master CEN 08_2026 — Day 1 Practice Paper.pdf` (`src/data/day1Pdf.js`), 30/30/20/20 split with derived answers
- **Day 2** — questions from `RRB Station Master CEN No. 08_2026 — Day 2 Practice Paper.pdf` (`src/data/day2Pdf.js`), 30/30/20/20 split with derived step-by-step solutions
- **Day 3** — questions from `RRB Station Master CEN No. 08_2026 — Day 3 Practice Paper.pdf` (`src/data/day3Pdf.js`), 30/30/20/20 split with derived step-by-step solutions
- **Day 4** — questions from `RRB Station Master CEN No. 08_2026 — Day 4 Practice Paper.pdf` (`src/data/day4Pdf.js`), 30/30/20/20 split with derived step-by-step solutions
- **Day 5** — questions from `RRB Station Master CEN 08_2026 — Day 5 Practice Paper.pdf` (`src/data/day5Pdf.js`), 30/30/20/20 split with derived answers
- **Day 6** — questions from `RRB Station Master CEN 08_2026 — Day 6 Practice Paper.pdf` (`src/data/day6Pdf.js`), 30/30/20/20 split with derived answers
- **Day 7** — questions from `RRB Station Master CEN 08_2026 — Day 7 Practice Paper.pdf` (`src/data/day7Pdf.js`), 30/30/20/20 split with derived answers
- **Day 8** — questions from `RRB Station Master CEN 08_2026 — Day 8 Practice Paper (Syllabus-Corrected).pdf` (`src/data/day8Pdf.js`), 30/30/20/20 split with derived answers
- **Day 9** — questions from `RRB Station Master CEN 08_2026 — Day 9 Practice Paper.pdf` (`src/data/day9Pdf.js`), 30/30/20/20 split with derived answers

The papers use the official sections: Basic Science & Mathematics (30), Data Analysis & Interpretation (30), Logical Capability (20) and Mental Reasoning (20), with answer keys from the PDFs, their charts/tables/RC passages, and short explanations.

## Features

- **Exam interface**: sticky utility navbar with metadata-rich CHOOSE EXAM and PRACTICE DAY dropdowns and a live answered counter, plus a dark test banner with candidate, total timer, average-time-per-question pace, Stop Timer, Instructions and Submit; section tabs; colour-coded question palette with active highlighting; submission summary.
- **Step-by-Step Solution card**: collapsible card under each question with numbered steps, Formula / Rule Used, Quick Tip and Watch Out callouts, generated dynamically per question.
- **Google Lens button**: next to each question (and in answer review) opens the exact question text in a new tab with Google Search AI Mode (`&udm=50`). The tooltip reads "Open in Google AI Mode".
- **Questions Covered in This Paper**: a paper-mapped topic browser with grouped/flat views, section filters and search. Each topic card shows exact question-number pills (e.g. Q54–Q56) from the selected paper, taken from per-question tags in `src/data/questionTopics.js`. Click a topic name for a 10-question quiz or a number pill to jump straight to that question in the full paper.
- **Saved progress**: scores, attempts, selection and the live exam session (answers, markings, visited questions, current question and timer) auto-save in browser local storage, so a reload resumes the same paper exactly where you left off. Includes JSON backup/import and a progress drawer. Submitting or retaking clears the active session.

## Data files

- `src/data/stationMaster.js` — sections and exam constants
- `src/data/day1Pdf.js` through `src/data/day9Pdf.js` — question banks
- `src/data/day6Topics.js` — per-question topic tags for Day 6
- `src/data/exams.js` — exam/day registry
- `src/data/visuals.js`, `src/components/Visual.jsx` — charts, tables, Venn and other visuals
- `src/data/questionTopics.js`, `src/data/topics.js` — paper-specific topic tags and quizzes
- `src/data/questionTricks.js` — solution-card generator
- `src/lib/progress.js` — storage and backup
- `src/App.jsx`, `src/styles.css` — screens and styling

Practice tool only; not affiliated with RRB or TCS iON.
