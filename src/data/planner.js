// Four-week revision plans, one per exam. The current week is calculated from
// the date the learner first opened the app (stored in progress.startDate).

export const WEEK_PLANS = {
  'station-master': [
    { week: 1, title: 'Build the base', topics: ['Number System & LCM–HCF', 'Percentage, Profit & Loss', 'Ratio, Average & Time–Speed–Distance', 'Basic Science: force, energy, electricity'] },
    { week: 2, title: 'Core reasoning', topics: ['Syllogism & Assumptions', 'Blood Relations & Family Tree', 'Clocks, Calendars & Puzzles', 'Analogy, Series & Coding–Decoding'] },
    { week: 3, title: 'Data & comprehension', topics: ['Tables, Bar & Pie Charts', 'Venn Diagrams & Data Sufficiency', 'Grouped Mean, Median & Mode', 'English Reading Comprehension'] },
    { week: 4, title: 'Revision & mocks', topics: ['Full Paper Day 1', 'Full Paper Day 2', 'Geometry, Mensuration & Trigonometry', 'Ranking, Arrangements & mixed revision'] },
  ],
  'ntpcg-ug': [
    { week: 1, title: 'General Awareness base', topics: ['Polity & Constitution', 'History & Geography', 'Railway facts & records', 'Static GK & current affairs'] },
    { week: 2, title: 'Reasoning fundamentals', topics: ['Syllogism & Assumptions', 'Blood Relations', 'Analogy & Series', 'Coding–Decoding & Ranking'] },
    { week: 3, title: 'Numerical Ability', topics: ['Number System & Arithmetic', 'Percentage, Profit & Loss', 'Time, Speed & Work', 'Geometry & Statistics'] },
    { week: 4, title: 'Revision & mocks', topics: ['Mixed General Awareness', 'Mixed Reasoning', 'Mixed Mathematics', 'Full CBT-1 mock'] },
  ],
  cat: [
    { week: 1, title: 'VARC foundation', topics: ['Reading Comprehension', 'Main idea & tone', 'Vocabulary in context', 'Logical structure of passages'] },
    { week: 2, title: 'Quant foundation', topics: ['Arithmetic', 'Algebra', 'Number System', 'Geometry & Mensuration'] },
    { week: 3, title: 'DILR sets', topics: ['Tables & caselets', 'Pie charts & graphs', 'Arrangements', 'Data sufficiency & TITA'] },
    { week: 4, title: 'Sectional mocks', topics: ['VARC timed sets', 'DILR timed sets', 'QA timed sets', 'Full CAT-style mock'] },
  ],
}

export function getPlan(examId) {
  return WEEK_PLANS[examId] || WEEK_PLANS['station-master']
}

export function getCurrentWeek(startDate) {
  const start = new Date(startDate || Date.now())
  const days = Math.floor((Date.now() - start.getTime()) / 86_400_000)
  return Math.min(4, Math.max(1, Math.floor(days / 7) + 1))
}
