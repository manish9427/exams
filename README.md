# RRB Station Master — TCS iON Style Mock Test

A React + Vite practice application following the **official CEN 08/2026 exam pattern and syllabus** for RRB Station Master (source: `RRB-Station-Master-CEN-08-2026-ExamPattern-Syllabus.pdf`).

## Run it

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (by default `http://localhost:5173`).

Production build: `npm run build` (output in `dist/`).

## Official pattern implemented

| Section | Questions / Marks |
| --- | --- |
| Basic Science, Mathematical and Analytical Capability | **60 / 60** |
| Logical Capability | **20 / 20** |
| Mental Reasoning | **20 / 20** |
| **Total** | **100 / 100** in **120 minutes** |

- **Negative marking:** 1/3 mark deducted for each wrong answer.
- **Normalisation:** CBT held in multiple shifts uses normalised marks (official para 15.4). The result screen shows the raw score and notes this.
- The first section covers **Basic Science & Mathematics (30 marks)** — number system, ratio/proportion, averages, percentages, profit/loss/discounts, time/speed/distance, power & work, algebra, linear equations, AP, LCM/HCF, geometry & trigonometry, area/volumes, basic probability & statistics, units, density, energy, friction, heat, electricity, levers — and **Data Analysis & Interpretation (30 marks)** — text, tabular and graphical data, scatter plots, pie charts, statistical curves, Venn diagrams, data sufficiency and data arrangement.
- **Logical Capability:** binary logic, syllogism, clocks & calendars, assumptions, blood relations/family tree, logic-based puzzles, plus English Reading Comprehension (passages from History, Society, Literature, Science, Environment, Abstract, Mythology, Technology and Culture; main idea, supporting idea, application, logical structure & style).
- **Mental Reasoning:** analogy, series completion, coding–decoding, ranking & arrangements.
- Topic lists and the 60/20/20 split are **indicative**, as stated in the notification.

## Language policy

Questions are available in **English, Hindi and 13 regional Indian languages** (Assamese, Bengali, Gujarati, Kannada, Konkani, Malayalam, Manipuri, Marathi, Odia, Punjabi, Tamil, Telugu, Urdu). Questions are displayed in the opted language **and in English**; the language option cannot be changed after application. This practice app shows the English version for all questions and locks the chosen medium when the test starts. **Reading Comprehension passages and questions are in English only.**

## Selection process shown on the instructions screen

- CBT qualifying marks: UR/EWS 40%, OBC-NCL 30%, SC 30%, ST 25%.
- CBAT: candidates up to 8 times the vacancies per community; English/Hindi only; minimum T-Score 42 in each battery; no negative marking.
- Final merit: 70% normalized CBT + 30% CBAT; tie-break by age then given name (A–Z).

## App features

- Instructions screen with official pattern, syllabus chips, language selection, qualifying marks and selection process.
- Exam interface: 120-minute timer, three section tabs, passage display for English RC, colour-coded question palette, scrollable palette for the 60-question section.
- TCS iON-style actions: Save & Next, Clear Response, Mark for Review & Next, submission confirmation; ← / → arrow keys navigate.
- Auto-submit when the timer reaches zero.
- Result screen: raw score with 1/3 negative marking, accuracy, section-wise performance, and expandable review with passages, answers and explanations. Filters: Correct / Incorrect / Skipped / Marked.

## Customise

- Sections, syllabus topics, languages, passages, questions, duration and marking: `src/data/questions.js`.
  - Question fields: `id`, `section`, optional `passageId`, `text`, `options`, `answer` (0-based index), `explanation`.
  - RC passages live in the `PASSAGES` object.
- Screen logic: `src/App.jsx` · Styling: `src/styles.css`

Practice tool only; not affiliated with RRB or TCS iON.
