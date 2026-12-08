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
import {
  PASSAGES as day2PdfPassages,
  QUESTIONS as day2PdfQuestions,
} from './day2Pdf.js'
import {
  PASSAGES as day3PdfPassages,
  QUESTIONS as day3PdfQuestions,
} from './day3Pdf.js'
import {
  PASSAGES as day4PdfPassages,
  QUESTIONS as day4PdfQuestions,
} from './day4Pdf.js'
import {
  PASSAGES as day5PdfPassages,
  QUESTIONS as day5PdfQuestions,
} from './day5Pdf.js'
import {
  PASSAGES as day6PdfPassages,
  QUESTIONS as day6PdfQuestions,
} from './day6Pdf.js'
import {
  PASSAGES as day7PdfPassages,
  QUESTIONS as day7PdfQuestions,
} from './day7Pdf.js'
import {
  PASSAGES as day8PdfPassages,
  QUESTIONS as day8PdfQuestions,
} from './day8Pdf.js'
import {
  PASSAGES as day9PdfPassages,
  QUESTIONS as day9PdfQuestions,
} from './day9Pdf.js'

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
      'CEN 08/2026 CBT: 120 minutes, 100 questions (1 mark each), 1/3 mark deducted per wrong answer. Section-wise: Basic Science, Mathematical & Analytical Capability (60), Logical Capability (20), Mental Reasoning (20). Scores are normalised across shifts.',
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
        subtitle: 'PDF practice paper',
        questions: day2PdfQuestions,
        passages: day2PdfPassages,
      },
      {
        id: 'day-3',
        label: 'Day 3',
        subtitle: 'PDF practice paper',
        questions: day3PdfQuestions,
        passages: day3PdfPassages,
      },
      {
        id: 'day-4',
        label: 'Day 4',
        subtitle: 'PDF practice paper',
        questions: day4PdfQuestions,
        passages: day4PdfPassages,
      },
      {
        id: 'day-5',
        label: 'Day 5',
        subtitle: 'PDF practice paper',
        questions: day5PdfQuestions,
        passages: day5PdfPassages,
      },
      {
        id: 'day-6',
        label: 'Day 6',
        subtitle: 'Mock test paper',
        questions: day6PdfQuestions,
        passages: day6PdfPassages,
      },
      {
        id: 'day-7',
        label: 'Day 7',
        subtitle: 'Mock test paper',
        questions: day7PdfQuestions,
        passages: day7PdfPassages,
      },
      {
        id: 'day-8',
        label: 'Day 8',
        subtitle: 'Mock test paper',
        questions: day8PdfQuestions,
        passages: day8PdfPassages,
      },
      {
        id: 'day-9',
        label: 'Day 9',
        subtitle: 'Mock test paper',
        questions: day9PdfQuestions,
        passages: day9PdfPassages,
      },
    ],
  },
]

export const DEFAULT_EXAM_ID = EXAMS[0].id
export const DEFAULT_DAY_ID = 'day-3'

export function getExam(id, dayId = DEFAULT_DAY_ID) {
  const base = EXAMS.find((exam) => exam.id === id) || EXAMS[0]
  if (!base.days) return base
  const day = base.days.find((d) => d.id === dayId) || base.days[base.days.length - 1]
  return { ...base, questions: day.questions, passages: day.passages, activeDay: day }
}
