# RRB Station Master Mock Test (TCS iON style)

A React + Vite practice app for RRB Station Master (CEN 08/2026), using the official 100-question / 120-minute / 1-mark pattern with 1/3 negative marking.

## Run it

```bash
npm install
npm run dev
```

Production build: `npm run build`. Unit tests: `npm test`.

## Day-wise practice

The navbar has a **Choose Exam** dropdown (RRB Station Master and Anglo-Eastern ETO, with a disabled "More exams coming soon" placeholder) next to the identically styled **Practice Day** dropdown:

- **Day 1** — questions from the attached `RRB Station Master CEN No. 08_2026 — Day 1 Mock Test.pdf` (`src/data/day1Pdf.js`), 17-page paper (paper code SM-2026-MOCK-DAY-1, Easy-to-Moderate Graduate Level) with the same 30/30/20/20 pattern (Mathematics Q1–20 / Physics Q21–30; Logical Reasoning Q61–70 plus two 5-question RC passages Q71–80), DI data sets (divisions table, Rs. 120-crore budget pie chart, ticket-sales bar chart + caselet, Express/Suburban line graph, certification Venn, Data Sufficiency and floor Data Arrangement), formula-first solutions, and short per-question topic badges. This is now the only practice day (Days 2–6 removed).

Keying notes are documented at the top of each bank:

- Day 1 Q12 corrects option A 420 → 405, since the AP sum (a = 6, d = 3) is 405 with no matching printed option.
- Day 1 Q31/Q33: as printed South (184/200) and West (138/150) tie at 92% on-time; South on-time trains are corrected 184 → 185 (92.5%, key B) and Q33 option C 88.6% → 88.7% to match 798/900.
- Day 1 Q44/Q45: as printed the Suburban average (211.8) matches no option and the S–E difference ties at 60 in 2022/2024/2026; Suburban 2022 is corrected 180 → 170, giving average 209.8 (key C) and a unique smallest difference in 2022 (key A).
- Day 1 Q56–60 directions add "E lives on floor 5" so the floor arrangement is unique (D–B–A–F–E–C); as printed a second arrangement (D–B–A–C–F–E) also satisfied the clues, and Q60 option C is corrected "E and A" → "F and E".
- Day 1 Q92 corrects RAIL = 54 → 40 (18+1+9+12 per the stated sum-of-positions rule) and option A 36 → 33, since GATE = 7+1+20+5 = 33.
- Day 1 Q97 corrects option C "F" → "Cannot be determined", since E and F are interchangeable opposite B and no such option was printed.
- **Anglo-Eastern ETO** — authored mock aligned item-by-item to the official 18-subject syllabus (`src/data/etoPdf.js`, `src/data/eto.js`; Rev: 30052024), following the official Online Entrance Test pattern shown exactly on the syllabus cards: Part - 1 (2 hours, total 100 marks, degree level for ETO; Maths, Physics, Chemistry, English, Aptitude, General Knowledge + Electrical Engineering topics; negative marking only for DNS candidates — none for GME/ETO) followed by Part - 2 Psy Test ("personality based questions", 1 hour). This app's mock is the Part - 1 paper (100 questions, no negative marking): Core Electrical & Machines (79 Q: General, AC/DC circuits & power, Electric Circuits & Fields, Electronics/rectifiers, Batteries, Measuring Instruments, Air-conditioning, Electrical Machines, Protection), Electronics, Power Systems & Control (21 Q: Signals & Systems, Power Systems, Control Systems, Power Electronics). English (§17) and Aptitude (§18) are listed on the syllabus cards; formula-first solutions in `src/data/etoSolutions.js`, short topic badges in `src/data/etoTopics.js`.


The papers use the official sections: Basic Science & Mathematics (30), Data Analysis & Interpretation (30), Logical Capability (20) and Mental Reasoning (20), with derived answer keys, their charts/tables/RC passages, and formula-first step-by-step explanations.

## Features

- **Exam interface**: sticky utility navbar with metadata-rich CHOOSE EXAM and PRACTICE DAY dropdowns and a live answered counter, plus a dark test banner with candidate, total timer, average-time-per-question pace, Stop/Resume Timer, Reset Timer (restores the full duration while keeping answers), Instructions and Submit; section tabs; the current question's **topic badge** beside its number; colour-coded question palette with active highlighting; submission summary.
- **Step-by-Step Solution card**: collapsible card under each question with numbered steps, Formula / Rule Used, Quick Tip and Watch Out callouts, generated dynamically per question.
- **Google AI Mode link**: next to each question (and in answer review) opens the exact question text in a new tab with Google Search AI Mode (`&udm=50`). Implemented as a real anchor (`<a target="_blank">`) so popup blockers cannot silently swallow the click; the tooltip reads "Open in Google AI Mode".
- **Questions Covered in This Paper**: a paper-mapped topic browser with grouped/flat views, section filters and search. Each topic card shows exact question-number pills (e.g. Q54–Q56) from the selected paper, taken from per-question tags in `src/data/questionTopics.js`. Click a topic name for a 10-question quiz or a number pill to jump straight to that question in the full paper.
- **Saved progress**: scores, attempts, selection and the live exam session (answers, markings, visited questions, current question and timer) auto-save in browser local storage, so a reload resumes the same paper exactly where you left off. Includes JSON backup/import and a progress drawer. Submitting or retaking clears the active session.

## Data files

- `src/data/stationMaster.js` — sections and exam constants
- `src/data/day1Pdf.js`, `src/data/day1Solutions.js` — Day 1 (Station Master) question bank and formula-first solutions
- `src/data/day1Topics.js` — per-question topic tags
- `src/data/eto.js`, `src/data/etoPdf.js`, `src/data/etoSolutions.js`, `src/data/etoTopics.js` — Anglo-Eastern ETO sections/syllabus, question bank, solutions and topic tags
- `src/data/exams.js` — exam/day registry
- `src/data/visuals.js`, `src/components/Visual.jsx` — charts, tables, Venn and other visuals
- `src/data/questionTopics.js`, `src/data/topics.js` — paper-specific topic tags and quizzes
- `src/data/questionTricks.js` — solution-card generator
- `src/lib/progress.js` — storage and backup
- `src/App.jsx`, `src/styles.css` — screens and styling

Practice tool only; not affiliated with RRB or TCS iON.
