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

test('Day 1 bank is the Revised Edition, complete, with its corrections applied', async () => {
  const { QUESTIONS, PASSAGES } = await import('./day1Pdf.js')

  assert.equal(QUESTIONS.length, 100)
  assert.equal(QUESTIONS.filter((question) => question.section === 'scienceMath').length, 30)
  assert.equal(QUESTIONS.filter((question) => question.section === 'dataAnalysis').length, 30)
  assert.equal(QUESTIONS.filter((question) => question.section === 'logical').length, 20)
  assert.equal(QUESTIONS.filter((question) => question.section === 'mental').length, 20)
  assert.ok(PASSAGES.timezones && PASSAGES.regenbraking)
  assert.ok(QUESTIONS.every((question) => Array.isArray(question.steps) && question.steps.length >= 2))

  const q48 = QUESTIONS.find((question) => question.id === 48)
  const q61 = QUESTIONS.find((question) => question.id === 61)
  const q82 = QUESTIONS.find((question) => question.id === 82)
  const q95 = QUESTIONS.find((question) => question.id === 95)

  assert.equal(q48.answer, 3)
  assert.equal(q61.answer, 3)
  assert.equal(q82.answer, 1)
  assert.equal(q82.options[1], 'BALD – ALDB – LDBA')
  assert.ok(q95.text.includes("'RAIL' is written as 'TYKJ'"))
  assert.equal(q95.options[q95.answer], 'RMUR')
})

test('topic tags resolve for Day 1 questions', async () => {
  const { getExam } = await import('./exams.js')
  const { getTopicOfQuestion } = await import('./topics.js')
  const day1 = getExam('station-master', 'day-1')

  assert.equal(
    getTopicOfQuestion(day1.questions.find((question) => question.id === 1), day1),
    'Work, Power, Energy, Kinetic Energy, Friction',
  )
  assert.equal(
    getTopicOfQuestion(day1.questions.find((question) => question.id === 29), day1),
    'Probability & Statistics (basic level)',
  )
  assert.equal(
    getTopicOfQuestion(day1.questions.find((question) => question.id === 49), day1),
    'Statistical curves, Venn Diagrams, Data Sufficiency & Data Arrangement',
  )
})

test('topic badges use syllabus-chip names with no off-syllabus tags', async () => {
  const { getExam } = await import('./exams.js')
  const { getTopicOfQuestion } = await import('./topics.js')
  const { OFFICIAL_SYLLABUS_SECTIONS } = await import('./stationMaster.js')
  const topicOf = (exam, id) => getTopicOfQuestion(exam.questions.find((question) => question.id === id), exam)
  const day1 = getExam('station-master', 'day-1')

  assert.equal(topicOf(day1, 1), 'Work, Power, Energy, Kinetic Energy, Friction')
  assert.equal(topicOf(day1, 21), 'Algebra, Linear Equations, Arithmetic Progression, LCM & HCF')
  assert.equal(topicOf(day1, 28), 'Probability & Statistics (basic level)')
  assert.equal(topicOf(day1, 49), 'Statistical curves, Venn Diagrams, Data Sufficiency & Data Arrangement')
  assert.equal(topicOf(day1, 95), 'Coding-Decoding')
  assert.equal(topicOf(day1, 96), 'Ranking & Arrangements')
  assert.equal(day1.questions.length, 100)

  const chips = OFFICIAL_SYLLABUS_SECTIONS.flatMap((section) => section.topics)
  // Bare sub-chips used for Data Sufficiency / Reading Comprehension questions.
  const allowed = new Set([...chips, 'Data Sufficiency', 'Reading Comprehension (English only)'])
  for (const exam of [day1]) {
    for (const question of exam.questions) {
      const topic = topicOf(exam, question.id)
      assert.ok(topic, `${exam.activeDay.id} Q${question.id} has a topic`)
      assert.ok(!['Simple Interest', 'Compound Interest', 'Data Arrangement', 'Algebra & Progressions'].includes(topic))
      assert.ok(allowed.has(topic), `${exam.activeDay.id} Q${question.id} topic "${topic}" is a syllabus chip`)
    }
  }
})

test('Day 1 freight-rake visual is a scatter plot and does not reveal derived counts', async () => {
  const { VISUALS } = await import('./visuals.js')
  const spec = VISUALS['station-master:day-1'][41]

  assert.equal(spec.type, 'scatter')
  assert.deepEqual(
    VISUALS['station-master:day-1'][42],
    spec,
  )
  assert.deepEqual(
    VISUALS['station-master:day-1'][43],
    spec,
  )
  assert.equal(spec.thresholdY, 0.5)
  assert.deepEqual(spec.legend.map((item) => item.label), ['Coal', 'Iron Ore', 'Cement'])
  assert.equal(spec.points.length, 60)
  assert.ok(spec.points.every((point) => point.length === 3 && point[2]))

  const byColor = {}
  for (const [x, y, color] of spec.points) {
    byColor[color] ??= { total: 0, above: 0 }
    byColor[color].total++
    if (y > spec.thresholdY) byColor[color].above++
  }
  assert.deepEqual(Object.values(byColor).map((g) => g.above / g.total), [0.7, 0.6, 0.85])
})

test('Day 1 Q40 Venn uses only-counts', async () => {
  const { VISUALS } = await import('./visuals.js')

  const venn = VISUALS['station-master:day-1'][40]
  assert.equal(venn.type, 'venn2')
  assert.equal(venn.left, 55)
  assert.equal(venn.both, 50)
  assert.equal(venn.right, 45)
  assert.equal(venn.left + venn.both, 105)
  assert.equal(venn.right + venn.both, 95)
  assert.equal(venn.left + venn.both + venn.right + venn.outside, 180)
})

test('normal-curve visual marks ±2σ used by Day 1 Q39 and Day 2 Q39–41', async () => {
  const { readFile } = await import('node:fs/promises')
  const source = await readFile(new URL('../components/Visual.jsx', import.meta.url), 'utf8')

  assert.ok(source.includes('+2σ'))
  assert.ok(source.includes('−2σ'))
  assert.ok(source.includes('x="330"'))
  assert.ok(source.includes('x="90"'))
})

test('Google AI Mode search is a real anchor, not a popup-prone window.open button', async () => {
  const { readFile } = await import('node:fs/promises')
  const source = await readFile(new URL('../App.jsx', import.meta.url), 'utf8')

  assert.ok(source.includes('target="_blank"'))
  assert.ok(source.includes('rel="noopener noreferrer"'))
  assert.ok(source.includes('https://www.google.com/search?q='))
  assert.ok(source.includes('&udm=50'))
  assert.ok(!source.includes("window.open(`https://www.google.com/search"))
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
