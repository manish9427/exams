// Lightweight topic classifier used by the topic-wise practice feature.
// Station Master PDF papers use explicit per-question topics taken from the
// actual question paper; other banks fall back to keyword classification.
import { TOPIC_BY_ID } from './questionTopics.js'

const MATH_PATTERNS = [
  ['Number System', /LCM|HCF|prime|divisible|remainder|four-digit|number system/i],
  ['Ratio & Proportion', /ratio|proportion|mean proportional|third proportional/i],
  ['Profit, Loss & Discounts', /profit|loss|discount|cost price|selling price|marked price|dealer|false weight/i],
  ['Time, Speed & Distance', /speed|km\/h|m\/s|train|distance|walks|travel|cross/i],
  ['Work & Time', /work in|work together|completes a work|finish a work|days$/i],
  ['Algebra & Progressions', /equation|roots|x²|linear|progression|arithmetic progression|\bAP\b/i],
  ['Geometry & Mensuration', /angle|triangle|circle|area|volume|cylinder|cone|cube|radius|square|sin |cos |trigonom/i],
  ['Data Interpretation & Statistics', /median|mode|probability|scatter|pie chart|venn|sufficiency|data |statistics|graph|chart|table|survey|sales|production/i],
  ['Averages & Percentages', /average|mean|percent|%|increased by|decreased by/i],
  ['Basic Science', /force|momentum|energy|power|mirror|density|heat|electric|lever|isotope|alloy|chemical|work done|mass|temperature|friction|velocity|sublimes|atom/i],
]

function mathTopic(q) {
  const text = `${q.text} ${q.explanation}`
  const match = MATH_PATTERNS.find(([, re]) => re.test(text))
  return match ? match[0] : null
}

function mentalTopic(q) {
  const text = q.text
  if (/::/.test(text) || /analogy/i.test(text)) return 'Analogy'
  if (/series|next number|missing term|next term/i.test(text)) return 'Series Completion'
  if (/coded|code|written as/i.test(text)) return 'Coding–Decoding'
  return 'Ranking & Arrangements'
}

export function getTopicOfQuestion(q, exam) {
  const key = `${exam.id}:${exam.activeDay?.id || 'main'}`
  const tagged = TOPIC_BY_ID[key]?.[q.id]
  if (tagged) return tagged
  if (q.passageId) {
    if (exam.id === 'cat' && q.section === 'dilr') return 'Data Interpretation & Statistics'
    return 'Reading Comprehension'
  }
  if (q.section === 'ga') return 'General Awareness'
  if (q.section === 'mental') return mentalTopic(q)
  if (q.section === 'logical') return 'Logical Reasoning'
  if (q.section === 'varc') return 'Verbal Ability'
  if (q.section === 'dilr') return 'Data Interpretation & Statistics'
  if (q.section === 'qa') return mathTopic(q) || 'Quantitative Ability'
  // Exams with fully tagged topics (ETC) always resolve above; any untagged
  // question in a tagged-day exam falls back by section keyword match.
  if (q.section.startsWith('eto')) return mathTopic(q) || 'Theory'
  return mathTopic(q) || 'Basic Science'
}

export function getTopicCounts(exam) {
  const counts = new Map()
  exam.questions.forEach((q) => {
    const topic = getTopicOfQuestion(q, exam)
    counts.set(topic, (counts.get(topic) || 0) + 1)
  })
  return [...counts.entries()].map(([name, count]) => ({ name, count }))
}

export function getQuestionsForTopic(exam, topic, limit = 10, sectionId = null) {
  return exam.questions
    .filter((q) => getTopicOfQuestion(q, exam) === topic && (sectionId === null || q.section === sectionId))
    .slice(0, limit)
}

// Groups topics with the exact question numbers from the paper. Numbers are
// section-relative (as printed in the paper), e.g. Q54–Q56.
export function getTopicGroups(exam) {
  const sectionNumbers = new Map()
  exam.sections.forEach((section) => {
    exam.questions
      .filter((q) => q.section === section.id)
      .forEach((q, index) => sectionNumbers.set(q.id, index + 1))
  })

  const groups = new Map()
  exam.questions.forEach((q) => {
    const name = getTopicOfQuestion(q, exam)
    const key = `${name}|${q.section}` // keep the same topic in different sections separate
    if (!groups.has(key)) groups.set(key, { name, section: q.section, ids: [], numbers: [] })
    const group = groups.get(key)
    group.ids.push(q.id)
    group.numbers.push(sectionNumbers.get(q.id))
  })
  return [...groups.values()].map((group) => ({ ...group, count: group.ids.length }))
}

export function formatQuestionRanges(numbers) {
  const sorted = [...numbers].sort((a, b) => a - b)
  const ranges = []
  let start = sorted[0]
  let end = sorted[0]
  for (let i = 1; i <= sorted.length; i += 1) {
    if (sorted[i] === end + 1) {
      end = sorted[i]
    } else {
      ranges.push(start === end ? `Q${start}` : `Q${start}–Q${end}`)
      start = sorted[i]
      end = sorted[i]
    }
  }
  return ranges
}
