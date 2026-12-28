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
  const q92 = QUESTIONS.find((question) => question.id === 92)
  const q95 = QUESTIONS.find((question) => question.id === 95)
  const q100 = QUESTIONS.find((question) => question.id === 100)

  assert.equal(q61.answer, 3)
  assert.ok(q61.text.includes('Exactly one of S2 and S3 is Occupied'))
  assert.equal(q70.answer, 2)
  assert.ok(q70.text.includes('Q is at the top'))
  assert.equal(q92.answer, 0)
  assert.ok(q92.text.includes("in the given code language"))
  assert.equal(q95.answer, 2)
  assert.equal(q100.answer, 2)
  assert.ok(q100.text.includes('C6 is ahead of C4'))
})

test('Day 3 bank is complete and its keying corrections are applied', async () => {
  const { QUESTIONS, PASSAGES } = await import('./day3Pdf.js')

  assert.equal(QUESTIONS.length, 100)
  assert.equal(QUESTIONS.filter((question) => question.section === 'scienceMath').length, 30)
  assert.equal(QUESTIONS.filter((question) => question.section === 'dataAnalysis').length, 30)
  assert.equal(QUESTIONS.filter((question) => question.section === 'logical').length, 20)
  assert.equal(QUESTIONS.filter((question) => question.section === 'mental').length, 20)
  assert.ok(PASSAGES.stepwells && PASSAGES.heatIslands)
  assert.ok(QUESTIONS.every((question) => Array.isArray(question.steps) && question.steps.length >= 2))

  const q11 = QUESTIONS.find((question) => question.id === 11)
  const q18 = QUESTIONS.find((question) => question.id === 18)
  const q50 = QUESTIONS.find((question) => question.id === 50)
  const q56 = QUESTIONS.find((question) => question.id === 56)
  const q82 = QUESTIONS.find((question) => question.id === 82)

  assert.equal(q11.answer, 1)
  assert.ok(q11.text.includes('expenditures are in the ratio 3 : 4'))
  assert.equal(q18.answer, 0)
  assert.ok(q18.text.includes('x + 2y − z = 2'))
  assert.equal(q50.answer, 1)
  assert.equal(q50.options[1], 'B')
  assert.equal(q56.answer, 2)
  assert.ok(q56.text.includes('T is immediately above R'))
  assert.equal(q82.answer, 0)
})

test('Day 4 bank is the Revised Edition and is complete', async () => {
  const { QUESTIONS, PASSAGES } = await import('./day4Pdf.js')

  assert.equal(QUESTIONS.length, 100)
  assert.equal(QUESTIONS.filter((question) => question.section === 'scienceMath').length, 30)
  assert.equal(QUESTIONS.filter((question) => question.section === 'dataAnalysis').length, 30)
  assert.equal(QUESTIONS.filter((question) => question.section === 'logical').length, 20)
  assert.equal(QUESTIONS.filter((question) => question.section === 'mental').length, 20)
  assert.ok(PASSAGES.monsoon && PASSAGES.storage)
  assert.ok(QUESTIONS.every((question) => Array.isArray(question.steps) && question.steps.length >= 2))

  const q1 = QUESTIONS.find((question) => question.id === 1)
  const q35 = QUESTIONS.find((question) => question.id === 35)
  const q61 = QUESTIONS.find((question) => question.id === 61)
  const q82 = QUESTIONS.find((question) => question.id === 82)

  assert.equal(q1.answer, 1)
  assert.equal(q1.options[1], 'Watt')
  assert.equal(q35.answer, 1)
  assert.equal(q35.options[1], '46.3°')
  assert.equal(q61.answer, 1)
  assert.equal(q61.options[1], 'B is a Truth-teller and A is a Liar')
  assert.equal(q82.answer, 0)
  assert.equal(q82.options[0], 'UWY')
})

test('Day 5 bank is complete and its keying corrections are applied', async () => {
  const { QUESTIONS, PASSAGES } = await import('./day5Pdf.js')

  assert.equal(QUESTIONS.length, 100)
  assert.equal(QUESTIONS.filter((question) => question.section === 'scienceMath').length, 30)
  assert.equal(QUESTIONS.filter((question) => question.section === 'dataAnalysis').length, 30)
  assert.equal(QUESTIONS.filter((question) => question.section === 'logical').length, 20)
  assert.equal(QUESTIONS.filter((question) => question.section === 'mental').length, 20)
  assert.ok(PASSAGES.parks && PASSAGES.rainwater)
  assert.ok(QUESTIONS.every((question) => Array.isArray(question.steps) && question.steps.length >= 2))

  const q41 = QUESTIONS.find((question) => question.id === 41)
  const q82 = QUESTIONS.find((question) => question.id === 82)

  assert.equal(q41.answer, 2)
  assert.ok(q41.text.includes('E is immediate left of D'))
  assert.equal(q82.answer, 0)
  assert.equal(q82.options[0], 'LAMP – ALMP – PMAL')
  assert.equal(q82.options[1], 'STOP – TSOP – POST')
  assert.equal(q82.options[2], 'RATE – ARTE – TEAR')
  assert.equal(q82.options[3], 'LIVE – ILVE – VEIL')
})

test('Day 6 bank is complete and its keying corrections are applied', async () => {
  const { QUESTIONS, PASSAGES } = await import('./day6Pdf.js')

  assert.equal(QUESTIONS.length, 100)
  assert.equal(QUESTIONS.filter((question) => question.section === 'scienceMath').length, 30)
  assert.equal(QUESTIONS.filter((question) => question.section === 'dataAnalysis').length, 30)
  assert.equal(QUESTIONS.filter((question) => question.section === 'logical').length, 20)
  assert.equal(QUESTIONS.filter((question) => question.section === 'mental').length, 20)
  assert.ok(PASSAGES.cycling && PASSAGES.compost)
  assert.ok(QUESTIONS.every((question) => Array.isArray(question.steps) && question.steps.length >= 2))

  const q43 = QUESTIONS.find((question) => question.id === 43)
  const q44 = QUESTIONS.find((question) => question.id === 44)

  assert.equal(q43.answer, 2)
  assert.ok(q43.text.includes('T is immediate right of S'))
  assert.equal(q44.answer, 3)
  assert.ok(q44.text.includes('D is at the extreme left end'))
})

test('topic tags resolve for current questions in both Day 1 and Day 2', async () => {
  const { getExam } = await import('./exams.js')
  const { getTopicOfQuestion } = await import('./topics.js')
  const day1 = getExam('station-master', 'day-1')
  const day2 = getExam('station-master', 'day-2')
  const day3 = getExam('station-master', 'day-3')
  const day4 = getExam('station-master', 'day-4')
  const day5 = getExam('station-master', 'day-5')
  const day6 = getExam('station-master', 'day-6')

  assert.equal(
    getTopicOfQuestion(day1.questions.find((question) => question.id === 1), day1),
    'Work, Power, Energy, Kinetic Energy, Friction',
  )
  assert.equal(
    getTopicOfQuestion(day2.questions.find((question) => question.id === 31), day2),
    'Data Analysis & Interpretation (30 marks)',
  )
  assert.equal(
    getTopicOfQuestion(day3.questions.find((question) => question.id === 17), day3),
    'Algebra, Linear Equations, Arithmetic Progression, LCM & HCF',
  )
  assert.equal(
    getTopicOfQuestion(day3.questions.find((question) => question.id === 50), day3),
    'Statistical curves, Venn Diagrams, Data Sufficiency & Data Arrangement',
  )
  assert.equal(
    getTopicOfQuestion(day4.questions.find((question) => question.id === 21), day4),
    'Algebra, Linear Equations, Arithmetic Progression, LCM & HCF',
  )
  assert.equal(
    getTopicOfQuestion(day4.questions.find((question) => question.id === 50), day4),
    'Statistical curves, Venn Diagrams, Data Sufficiency & Data Arrangement',
  )
  assert.equal(
    getTopicOfQuestion(day5.questions.find((question) => question.id === 17), day5),
    'Algebra, Linear Equations, Arithmetic Progression, LCM & HCF',
  )
  assert.equal(
    getTopicOfQuestion(day5.questions.find((question) => question.id === 50), day5),
    'Statistical curves, Venn Diagrams, Data Sufficiency & Data Arrangement',
  )
  assert.equal(
    getTopicOfQuestion(day6.questions.find((question) => question.id === 17), day6),
    'Algebra, Linear Equations, Arithmetic Progression, LCM & HCF',
  )
  assert.equal(
    getTopicOfQuestion(day6.questions.find((question) => question.id === 50), day6),
    'Statistical curves, Venn Diagrams, Data Sufficiency & Data Arrangement',
  )
})

test('topic badges use syllabus-chip names with no off-syllabus tags', async () => {
  const { getExam } = await import('./exams.js')
  const { getTopicOfQuestion } = await import('./topics.js')
  const { OFFICIAL_SYLLABUS_SECTIONS } = await import('./stationMaster.js')
  const topicOf = (exam, id) => getTopicOfQuestion(exam.questions.find((question) => question.id === id), exam)
  const day1 = getExam('station-master', 'day-1')
  const day2 = getExam('station-master', 'day-2')
  const day3 = getExam('station-master', 'day-3')
  const day4 = getExam('station-master', 'day-4')
  const day5 = getExam('station-master', 'day-5')
  const day6 = getExam('station-master', 'day-6')

  assert.equal(topicOf(day1, 1), 'Work, Power, Energy, Kinetic Energy, Friction')
  assert.equal(topicOf(day1, 17), 'Algebra, Linear Equations, Arithmetic Progression, LCM & HCF')
  assert.equal(topicOf(day1, 28), 'Number System, Ratio & Proportion, Averages, Percentages')
  assert.equal(topicOf(day2, 28), 'Number System, Ratio & Proportion, Averages, Percentages')
  assert.equal(topicOf(day1, 49), 'Statistical curves, Venn Diagrams, Data Sufficiency & Data Arrangement')
  assert.equal(topicOf(day1, 95), 'Ranking & Arrangements')
  assert.equal(topicOf(day2, 70), 'Statistical curves, Venn Diagrams, Data Sufficiency & Data Arrangement')
  assert.equal(topicOf(day2, 95), 'Ranking & Arrangements')
  assert.equal(topicOf(day3, 17), 'Algebra, Linear Equations, Arithmetic Progression, LCM & HCF')
  assert.equal(topicOf(day3, 95), 'Ranking & Arrangements')
  assert.equal(day3.questions.length, 100)
  assert.equal(topicOf(day4, 21), 'Algebra, Linear Equations, Arithmetic Progression, LCM & HCF')
  assert.equal(topicOf(day4, 96), 'Ranking & Arrangements')
  assert.equal(day4.questions.length, 100)
  assert.equal(topicOf(day5, 17), 'Algebra, Linear Equations, Arithmetic Progression, LCM & HCF')
  assert.equal(topicOf(day5, 95), 'Ranking & Arrangements')
  assert.equal(day5.questions.length, 100)
  assert.equal(topicOf(day6, 17), 'Algebra, Linear Equations, Arithmetic Progression, LCM & HCF')
  assert.equal(topicOf(day6, 95), 'Ranking & Arrangements')
  assert.equal(day6.questions.length, 100)

  const chips = OFFICIAL_SYLLABUS_SECTIONS.flatMap((section) => section.topics)
  // Bare sub-chips used for Data Sufficiency / Reading Comprehension questions.
  const allowed = new Set([...chips, 'Data Sufficiency', 'Reading Comprehension (English only)'])
  for (const exam of [day1, day2, day3, day4, day5, day6]) {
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

test('Day 1 Q40 Venn uses only-counts and Day 2 Q35–38 is a quadrant scatter plot', async () => {
  const { VISUALS } = await import('./visuals.js')

  const venn = VISUALS['station-master:day-1'][40]
  assert.equal(venn.type, 'venn2')
  assert.equal(venn.left, 55)
  assert.equal(venn.both, 50)
  assert.equal(venn.right, 45)
  assert.equal(venn.left + venn.both, 105)
  assert.equal(venn.right + venn.both, 95)
  assert.equal(venn.left + venn.both + venn.right + venn.outside, 180)

  const spec = VISUALS['station-master:day-2'][35]
  assert.equal(spec.type, 'scatter')
  assert.equal(spec.thresholdX, 0.6)
  assert.equal(spec.thresholdY, 0.75)
  assert.equal(spec.points.length, 60)
  const counts = { I: 0, II: 0, III: 0, IV: 0 }
  for (const [x, y] of spec.points) {
    if (x > spec.thresholdX && y > spec.thresholdY) counts.I++
    else if (x <= spec.thresholdX && y > spec.thresholdY) counts.II++
    else if (x <= spec.thresholdX && y <= spec.thresholdY) counts.III++
    else counts.IV++
  }
  assert.deepEqual(counts, { I: 21, II: 6, III: 24, IV: 9 })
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
