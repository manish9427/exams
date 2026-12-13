import test from 'node:test'
import assert from 'node:assert/strict'
import { getSolveTrick } from './questionTricks.js'

const q = (text, explanation = '') => ({
  id: 1,
  section: 'scienceMath',
  text,
  options: [],
  answer: 0,
  explanation,
})

function allText(trick) {
  return [...trick.steps, trick.formula, trick.quickTip, trick.watchOut].join(' ')
}

function assertStructure(trick) {
  assert.ok(Array.isArray(trick.steps), 'steps must be an array')
  assert.ok(trick.steps.length >= 2 && trick.steps.length <= 4, '2–4 short steps required')
  for (const key of ['formula', 'quickTip', 'watchOut']) {
    assert.equal(typeof trick[key], 'string', `${key} must be a string`)
    assert.ok(trick[key].length > 0, `${key} must not be empty`)
  }
}

function assertClean(trick, questionText) {
  const all = allText(trick)
  assert.ok(!all.includes('For "'), 'no quoted question stem')
  assert.ok(!all.includes(questionText), 'no full question repeated')
  assert.ok(!/\bwith \d/.test(all), 'no raw number list like "with 3, 5"')
}

test('linear equation uses move-and-divide steps and a general algebra rule', () => {
  const question = q('Solve 3x - 5 = 16.')
  const trick = getSolveTrick(question)
  assertStructure(trick)
  assertClean(trick, question.text)
  const all = allText(trick)
  assert.ok(trick.steps.join(' ').includes('21') && trick.steps.join(' ').includes('7'))
  assert.ok(!all.includes('quadratic') && !all.includes('x²'), 'no quadratic formula on a linear question')
  assert.ok(trick.formula.includes('variable'), 'formula states the general rule')
  assert.ok(!trick.formula.includes('21') && !trick.formula.includes('7'), 'formula does not repeat step numbers')
  assert.ok(!trick.watchOut.toLowerCase().includes('unit'), 'algebra trap is not about units')
  assert.ok(trick.quickTip.toLowerCase().includes('move'), 'quick tip is algebra specific')
})

test('quadratic question is recognised by x² and uses the root rule', () => {
  const question = q('Find the sum of the roots of x² - 7x + 12 = 0.')
  const trick = getSolveTrick(question)
  assertStructure(trick)
  assertClean(trick, question.text)
  const all = allText(trick)
  assert.ok(trick.steps.join(' ').includes('x²'))
  assert.ok(trick.steps.join(' ').includes('a = 1') && trick.steps.join(' ').includes('b = -7'))
  assert.ok(trick.formula.includes('-b ÷ a'), 'general root formula shown')
  assert.ok(!trick.steps.join(' ').includes('Move the'), 'no linear move-and-divide step')
  assert.ok(trick.quickTip.includes('x²'), 'quick tip is quadratic specific')
})

test('percentage word problem follows the explanation and gives a general percent rule', () => {
  const question = q('If 40% of a number is 120, what is the number?', 'If 40% is 120, then 1% is 120 ÷ 40 = 3. So 100% is 3 × 100 = 300.')
  const trick = getSolveTrick(question)
  assertStructure(trick)
  assertClean(trick, question.text)
  const steps = trick.steps.join(' ')
  assert.ok(steps.includes('40') && steps.includes('120') && steps.includes('3'))
  assert.ok(trick.formula.includes('New') || trick.formula.includes('Old') || trick.formula.includes('Change'))
  assert.ok(!trick.formula.includes('120'), 'formula does not repeat the step numbers')
})

test('ratio problem uses ratio parts and a general ratio rule', () => {
  const question = q('Divide ₹720 in the ratio 3:5. What is the value of the larger part?')
  const trick = getSolveTrick(question)
  assertStructure(trick)
  assertClean(trick, question.text)
  const steps = trick.steps.join(' ')
  assert.ok(steps.includes('3 + 5 = 8'))
  assert.ok(steps.includes('720 ÷ 8 = 90'))
  assert.ok(steps.includes('450'))
  assert.ok(trick.formula.includes('sum of ratio parts'))
  assert.ok(trick.quickTip.includes('part'))
})

test('triangle area halves at the end and states the general area rule', () => {
  const question = q('What is the area of a triangle with base 10 and height 6?')
  const trick = getSolveTrick(question)
  assertStructure(trick)
  assertClean(trick, question.text)
  const steps = trick.steps.join(' ')
  assert.ok(steps.includes('10 × 6 = 60'))
  assert.ok(steps.includes('÷ 2'))
  assert.ok(trick.formula.includes('base × height'))
  assert.ok(trick.watchOut.includes('halve') || trick.watchOut.includes('divide'), 'trap about halving')
})

test('conceptual RC question gets a key concept, not a maths formula', () => {
  const question = q('What is the main idea of the passage?', 'The passage explains the role of Kavach and ends with what its success requires.')
  const trick = getSolveTrick(question)
  assertStructure(trick)
  assertClean(trick, question.text)
  assert.ok(trick.formula.toLowerCase().includes('key concept'))
  assert.ok(!trick.formula.includes('='), 'no fake equation for RC')
  assert.ok(trick.quickTip.toLowerCase().includes('paragraph'))
})

test('unknown question type gets a generic step-by-step breakdown', () => {
  const question = q('Riya likes blue and Arun likes red. Who likes blue?')
  const trick = getSolveTrick(question)
  assertStructure(trick)
  assertClean(trick, question.text)
  assert.ok(!allText(trick).includes('x²'))
  assert.ok(!trick.watchOut.toLowerCase().includes('unit'))
})

test('paper answer-key corrections are applied', async () => {
  const { QUESTIONS: day1Questions } = await import('./day1Pdf.js')

  const day1Q18 = day1Questions.find((question) => question.id === 18)
  const day1Q29 = day1Questions.find((question) => question.id === 29)
  const day1Q48 = day1Questions.find((question) => question.id === 48)
  const day1Q52 = day1Questions.find((question) => question.id === 52)
  const day1Q59 = day1Questions.find((question) => question.id === 59)
  const day1Q67 = day1Questions.find((question) => question.id === 67)
  const day1Q90 = day1Questions.find((question) => question.id === 90)
  const day1Q92 = day1Questions.find((question) => question.id === 92)
  const day1Q98 = day1Questions.find((question) => question.id === 98)

  assert.equal(day1Q18.answer, 3)
  assert.equal(day1Q29.answer, 1)
  assert.equal(day1Q48.answer, 3)
  assert.equal(day1Q52.answer, 1)
  assert.equal(day1Q59.answer, 1)
  assert.equal(day1Q67.answer, 1)
  assert.ok(day1Q67.text.includes("'G # N + V % K # T'"))
  assert.ok(day1Q67.text.includes('Based on the above'))
  assert.equal(day1Q90.answer, 2)
  assert.equal(day1Q92.answer, 0)
  assert.ok(day1Q92.explanation.includes('digit 4 occurs only in EDIT'))
  assert.equal(day1Q98.answer, 2)
})

test('Day 2 bank is complete and its keying corrections are applied', async () => {
  const { QUESTIONS, PASSAGES } = await import('./day2Pdf.js')

  assert.equal(QUESTIONS.length, 100)
  assert.equal(QUESTIONS.filter((question) => question.section === 'scienceMath').length, 30)
  assert.equal(QUESTIONS.filter((question) => question.section === 'dataAnalysis').length, 30)
  assert.equal(QUESTIONS.filter((question) => question.section === 'logical').length, 20)
  assert.equal(QUESTIONS.filter((question) => question.section === 'mental').length, 20)
  assert.ok(PASSAGES.sacredGroves && PASSAGES.pistonEffect)
  assert.ok(QUESTIONS.every((question) => Array.isArray(question.steps) && question.steps.length >= 2))

  const q61 = QUESTIONS.find((question) => question.id === 61)
  const q70 = QUESTIONS.find((question) => question.id === 70)
  const q95 = QUESTIONS.find((question) => question.id === 95)
  const q100 = QUESTIONS.find((question) => question.id === 100)

  assert.equal(q61.answer, 3)
  assert.ok(q61.text.includes('Exactly one of S2 and S3 is Occupied'))
  assert.equal(q70.answer, 2)
  assert.ok(q70.text.includes('Q is at the top'))
  assert.equal(q95.answer, 2)
  assert.equal(q100.answer, 2)
  assert.ok(q100.text.includes('C6 is ahead of C4'))
})

test('topic tags resolve for current questions in both Day 1 and Day 2', async () => {
  const { getExam } = await import('./exams.js')
  const { getTopicOfQuestion } = await import('./topics.js')
  const day1 = getExam('station-master', 'day-1')
  const day2 = getExam('station-master', 'day-2')

  assert.equal(
    getTopicOfQuestion(day1.questions.find((question) => question.id === 1), day1),
    'Work, Energy & Power',
  )
  assert.equal(
    getTopicOfQuestion(day2.questions.find((question) => question.id === 31), day2),
    'Data Interpretation & Statistics',
  )
})

test('every question in the live banks produces a clean card with no topic leakage', async () => {
  const { EXAMS, getExam } = await import('./exams.js')
  for (const exam of EXAMS) {
    const days = exam.days || [{ id: null }]
    for (const day of days) {
      const active = exam.days ? getExam(exam.id, day.id) : exam
      for (const question of active.questions) {
        const trick = getSolveTrick(question)
        assertStructure(trick)
        const all = allText(trick)
        assert.ok(!all.includes('For "'))
        assert.ok(!/\bwith \d/.test(all))
        const workTopic = /work|days|complete|finish/i.test(question.text)
        if (!/LCM|HCF|divisible|remainder/i.test(question.text) && !workTopic) {
          assert.ok(!/LCM|HCF/.test(trick.formula), `no LCM/HCF formula leaked into: ${question.text.slice(0, 45)}`)
        }
      }
    }
  }
})
