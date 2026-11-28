// Lightweight topic classifier used by the topic-wise practice feature.
// Questions are grouped by keywords in their text/explanation and by section.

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

export function getQuestionsForTopic(exam, topic, limit = 10) {
  return exam.questions.filter((q) => getTopicOfQuestion(q, exam) === topic).slice(0, limit)
}
