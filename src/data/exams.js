import {
  SECTIONS as smSections,
  PASSAGES as smPassages,
  LANGUAGES as smLanguages,
  QUESTIONS as smQuestions,
  EXAM_DURATION_SECONDS as smDuration,
  MARKS_PER_QUESTION as smMarks,
  NEGATIVE_MARKING as smNegative,
  NEGATIVE_MARKING_LABEL as smNegativeLabel,
} from './stationMaster.js'
import {
  PASSAGES as day1PdfPassages,
  QUESTIONS as day1PdfQuestions,
} from './day1Pdf.js'
import {
  PASSAGES as day2Passages,
  QUESTIONS as day2Questions,
} from './stationMasterDay2.js'
import {
  SECTIONS as ntpcSections,
  QUESTIONS as ntpcQuestions,
} from './ntpcUG.js'
import {
  SECTIONS as catSections,
  PASSAGES as catPassages,
  QUESTIONS as catQuestions,
} from './cat.js'

export const EXAMS = [
  {
    id: 'station-master',
    name: 'RRB Station Master',
    shortName: 'Station Master',
    tagline: 'CEN 08/2026 · CBT',
    durationSeconds: smDuration,
    sectionTimeLimit: null,
    marksPerQuestion: smMarks,
    negativeMarking: smNegative,
    negativeLabel: smNegativeLabel,
    sections: smSections,
    passages: smPassages,
    languages: smLanguages,
    questions: smQuestions,
    patternNote:
      'Official CEN 08/2026 pattern: 60 + 20 + 20 questions, 1 mark each, 120 minutes. 1/3 mark deducted per wrong answer. Scores are normalised across shifts. Topic lists and the section split are indicative.',
    showSelectionProcess: true,
    days: [
      {
        id: 'day-1',
        label: 'Day 1',
        subtitle: 'PDF practice paper',
        questions: day1PdfQuestions,
        passages: day1PdfPassages,
      },
      {
        id: 'day-2',
        label: 'Day 2',
        subtitle: "Today's practice paper",
        questions: day2Questions,
        passages: day2Passages,
      },
    ],
  },
  {
    id: 'ntpcg-ug',
    name: 'RRB NTPC (Under Graduate)',
    shortName: 'RRB NTPC (UG)',
    tagline: 'CBT-1 · Screening',
    durationSeconds: 90 * 60,
    sectionTimeLimit: null,
    marksPerQuestion: 1,
    negativeMarking: 1 / 3,
    negativeLabel: '1/3',
    sections: ntpcSections,
    passages: {},
    languages: smLanguages,
    questions: ntpcQuestions,
    patternNote:
      'RRB NTPC UG CBT-1 pattern: 100 questions in 90 minutes — General Awareness 40, General Intelligence & Reasoning 30, Numerical Ability 30. 1/3 mark deducted per wrong answer.',
    showSelectionProcess: false,
  },
  {
    id: 'cat',
    name: 'CAT',
    shortName: 'CAT',
    tagline: 'VARC · DILR · QA',
    durationSeconds: 120 * 60,
    sectionTimeLimit: 40 * 60,
    marksPerQuestion: 1,
    negativeMarking: 1,
    negativeLabel: '1',
    sections: catSections,
    passages: catPassages,
    languages: [{ code: 'en', name: 'English', native: 'English' }],
    questions: catQuestions,
    patternNote:
      'CAT-style pattern: 66 questions in three sections — VARC 24, DILR 22, QA 20. Each section has a 40-minute limit. +1 for a correct MCQ, −1 for a wrong MCQ, and no negative marking for TITA (type-in-answer) questions. The paper is in English only. The exact mix varies by year.',
    showSelectionProcess: false,
  },
]

export const DEFAULT_EXAM_ID = EXAMS[0].id
export const DEFAULT_DAY_ID = 'day-2'

export function getExam(id, dayId = DEFAULT_DAY_ID) {
  const base = EXAMS.find((exam) => exam.id === id) || EXAMS[0]
  if (!base.days) return base
  const day = base.days.find((d) => d.id === dayId) || base.days[base.days.length - 1]
  return { ...base, questions: day.questions, passages: day.passages, activeDay: day }
}
