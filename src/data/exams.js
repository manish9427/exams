import {
  SECTIONS as smSections,
  EXAM_DURATION_SECONDS as smDuration,
  MARKS_PER_QUESTION as smMarks,
  NEGATIVE_MARKING as smNegative,
  NEGATIVE_MARKING_LABEL as smNegativeLabel,
} from './stationMaster.js'
import {
  PASSAGES as day1PdfPassages,
  QUESTIONS as day1PdfQuestions,
} from './day1Pdf.js'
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
    passages: day1PdfPassages,
    questions: day1PdfQuestions,
    patternNote:
      'Total Duration: 120 minutes | Total Questions: 100 | There will be negative marking, and 1/3 mark shall be deducted for each wrong answer. | Normalization will be done for CBT held in multiple shifts. The CBT is of screening nature and the standard of questions for the CBT will be generally in conformity with the educational standards prescribed for the posts. The normalized score of CBT shall be used for short listing of candidates for CBAT as per their merit.',
    showSelectionProcess: true,
    days: [
      {
        id: 'day-1',
        label: 'Day 1',
        subtitle: 'Full-length mock test',
        questions: day1PdfQuestions,
        passages: day1PdfPassages,
      },
    ],
  },
]

export const DEFAULT_EXAM_ID = EXAMS[0].id
export const DEFAULT_DAY_ID = 'day-1'

export function getExam(id, dayId = DEFAULT_DAY_ID) {
  const base = EXAMS.find((exam) => exam.id === id) || EXAMS[0]
  if (!base.days) return base
  const day = base.days.find((d) => d.id === dayId) || base.days[base.days.length - 1]
  return { ...base, questions: day.questions, passages: day.passages, activeDay: day }
}
