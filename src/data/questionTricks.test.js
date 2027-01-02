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

test('Day 1 bank is complete and its corrections are applied', async () => {
  const { QUESTIONS, PASSAGES } = await import('./day1Pdf.js')

  assert.equal(QUESTIONS.length, 100)
  assert.equal(QUESTIONS.filter((question) => question.section === 'scienceMath').length, 30)
  assert.equal(QUESTIONS.filter((question) => question.section === 'dataAnalysis').length, 30)
  assert.equal(QUESTIONS.filter((question) => question.section === 'logical').length, 20)
  assert.equal(QUESTIONS.filter((question) => question.section === 'mental').length, 20)
  assert.ok(PASSAGES.railwayTime)
  assert.ok(PASSAGES.wetlands)
  assert.ok(QUESTIONS.every((question) => Array.isArray(question.steps) && question.steps.length >= 2))
  for (let id = 71; id <= 75; id++) assert.equal(QUESTIONS.find((question) => question.id === id).passageId, 'railwayTime')
  for (let id = 76; id <= 80; id++) assert.equal(QUESTIONS.find((question) => question.id === id).passageId, 'wetlands')

  const byId = (id) => QUESTIONS.find((question) => question.id === id)
  // Documented corrections (see header of day1Pdf.js).
  assert.equal(byId(12).options[0], '405')
  assert.equal(byId(12).answer, 0)
  assert.equal(byId(33).options[2], '88.7%')
  assert.equal(byId(33).answer, 2)
  assert.equal(byId(60).options[2], 'F and E')
  assert.ok(byId(92).text.includes('RAIL = 40'))
  assert.equal(byId(92).options[0], '33')
  assert.equal(byId(92).answer, 0)
  assert.equal(byId(97).options[2], 'Cannot be determined')
  assert.equal(byId(97).answer, 2)
  assert.equal(byId(61).answer, 1)
})

test('topic tags resolve for Day 1 questions', async () => {
  const { getExam } = await import('./exams.js')
  const { getTopicOfQuestion } = await import('./topics.js')
  const day1 = getExam('station-master', 'day-1')

  assert.equal(
    getTopicOfQuestion(day1.questions.find((question) => question.id === 1), day1),
    'Number System',
  )
  assert.equal(
    getTopicOfQuestion(day1.questions.find((question) => question.id === 29), day1),
    'Basic Electricity',
  )
  assert.equal(
    getTopicOfQuestion(day1.questions.find((question) => question.id === 49), day1),
    'Venn Diagrams',
  )
})

test('topic badges use syllabus-chip names with no off-syllabus tags', async () => {
  const { getExam } = await import('./exams.js')
  const { getTopicOfQuestion } = await import('./topics.js')
  const { OFFICIAL_SYLLABUS_SECTIONS } = await import('./stationMaster.js')
  const topicOf = (exam, id) => getTopicOfQuestion(exam.questions.find((question) => question.id === id), exam)
  const day1 = getExam('station-master', 'day-1')

  assert.equal(topicOf(day1, 1), 'Number System')
  assert.equal(topicOf(day1, 21), 'Units & Measurements')
  assert.equal(topicOf(day1, 28), 'Heat & Temperature')
  assert.equal(topicOf(day1, 49), 'Venn Diagrams')
  assert.equal(topicOf(day1, 93), 'Coding-Decoding')
  assert.equal(topicOf(day1, 95), 'Ranking & Arrangements')
  assert.equal(topicOf(day1, 96), 'Ranking & Arrangements')
  assert.equal(day1.questions.length, 100)
  // Every badge is short (<= 30 chars) so it stays readable next to the question.
  assert.ok(day1.questions.every((question) => topicOf(day1, question.id).length <= 30))

  const chips = OFFICIAL_SYLLABUS_SECTIONS.flatMap((section) => section.topics)
  // Short per-question badge labels: specific subtopics of the syllabus chips
  // (the full combined chips are too long to read as a topic badge).
  const shortLabels = [
    'Number System', 'Percentages', 'Time, Speed & Distance', 'Geometry', 'Ratio & Proportion',
    'Averages', 'Profit & Loss', 'Time & Work', 'Algebra', 'Linear Equations',
    'Arithmetic Progression', 'LCM & HCF', 'Area & Volumes', 'Statistics',
    'Units & Measurements', 'Density', 'Power', 'Potential Energy', 'Kinetic Energy', 'Friction',
    'Average Speed', 'Average Velocity', 'Relative Velocity', 'Heat & Temperature',
    'Basic Electricity', 'Levers & Simple Machines', 'Data Interpretation', 'Pie Chart',
    'Bar Chart', 'Line Graph', 'Trigonometry', 'Probability', 'Indices', 'Mass, Weight & Density',
    'Venn Diagrams', 'Data Sufficiency', 'Data Arrangement', 'Binary Logic',
    'Syllogism', 'Clocks', 'Calendars', 'Assumptions', 'Blood Relations', 'Logic Puzzles',
    'Reading Comprehension',
  ]
  const allowed = new Set([...chips, ...shortLabels, 'Reading Comprehension (English only)'])
  for (const exam of [day1]) {
    for (const question of exam.questions) {
      const topic = topicOf(exam, question.id)
      assert.ok(topic, `${exam.activeDay.id} Q${question.id} has a topic`)
      assert.ok(!['Simple Interest', 'Compound Interest', 'Algebra & Progressions'].includes(topic))
      assert.ok(allowed.has(topic), `${exam.activeDay.id} Q${question.id} topic "${topic}" is a syllabus chip or short badge label`)
    }
  }
})

test('ETO bank is complete with no negative marking', async () => {
  const { QUESTIONS, PASSAGES } = await import('./etoPdf.js')
  const { getExam } = await import('./exams.js')
  const { getTopicOfQuestion } = await import('./topics.js')

  assert.equal(QUESTIONS.length, 100)
  assert.equal(QUESTIONS.filter((question) => question.section === 'etoCore').length, 79)
  assert.equal(QUESTIONS.filter((question) => question.section === 'etoElectronics').length, 11)
  assert.equal(QUESTIONS.filter((question) => question.section === 'etoAptitude').length, 10)
  assert.equal(QUESTIONS.find((question) => question.id === 100).passageId, 'etoSafety')
  assert.ok(PASSAGES.etoSafety)
  assert.ok(QUESTIONS.every((question) => Array.isArray(question.steps) && question.steps.length >= 2))

  const eto = getExam('anglo-eastern-eto', 'mock-1')
  assert.equal(eto.negativeMarking, 0)
  assert.equal(eto.durationSeconds, 7200)
  assert.equal(eto.questions.length, 100)
  const topicOf = (id) => getTopicOfQuestion(eto.questions.find((question) => question.id === id), eto)
  assert.equal(topicOf(1), 'General Electrical Engineering')
  assert.equal(topicOf(59), 'Electrical Machines')
  assert.equal(topicOf(88), 'Control Systems')
  assert.equal(topicOf(92), 'English & Comprehension')
  assert.equal(topicOf(96), 'Quantitative Aptitude')
  assert.equal(topicOf(100), 'Reading Comprehension')
  assert.ok(eto.questions.every((question) => topicOf(question.id).length <= 30))
})

test('ETO syllabus notes match the official Online Entrance Test pattern', async () => {
  const { ETO_SYLLABUS_NOTES } = await import('./eto.js')
  const notes = ETO_SYLLABUS_NOTES.join('\n')
  assert.ok(notes.includes('"online entrance test" consists of two parts [Total 3 hours]'))
  assert.ok(notes.includes('Maths, Physics, Chemistry, English, Aptitude and General Knowledge (+ "Electrical Engineering topics" for ETO candidates) [Duration: 2 Hours]'))
  assert.ok(notes.includes('Total 100 marks (Negative marking applies only for DNS candidates, No negative marking for GME/ETO candidates)'))
  assert.ok(notes.includes('degree level for GME and ETO candidates'))
  assert.ok(notes.includes('Part - 2 | Psy Test: "Personality based questions" [Duration: 1 Hour]'))
})

test('syllabus text matches CEN 08/2026 §15.1 exactly', async () => {
  const { OFFICIAL_SYLLABUS_SECTIONS, OFFICIAL_SYLLABUS_NOTES } = await import('./stationMaster.js')
  const allText = OFFICIAL_SYLLABUS_SECTIONS.flatMap((section) => section.text || []).join('\n')

  assert.ok(allText.includes('Basic Science & Mathematics (30 Marks): Number System, Ratio & Proportions, Averages, Percentages'))
  assert.ok(allText.includes('Probability and Statistics (Both only Basic Level).Units, Measurements, Mass Weight and Density, Work Power, Energy, Kinetic Energy, Friction'))
  assert.ok(allText.includes('Multi-source Data Analysis - Examination, analysis and Inference drawing from text, tabular data and data represented graphically (charts, graphs, scatter plot, pie chart, statistical curve distribution, Venn Diagrams, Data Sufficiency, Data Arrangement.'))
  assert.ok(allText.includes('Reading Comprehension Passages and Questions would be given in English language from any subjects on History, Society, Literature, Science, Environment, Abstract, Mythology, Technology and Culture'))
  assert.ok(allText.includes('Analogy - Identifying relationship between two items and applying it to another pair'))
  assert.ok(OFFICIAL_SYLLABUS_NOTES.some((note) => note.includes('illustrative and not necessarily exhaustive')))
  assert.ok(OFFICIAL_SYLLABUS_NOTES.some((note) => note.includes('UR-40%, EWS-40%, OBC (Non creamy layer) -30%, SC-30%, ST-25%')))
})

test('Day 1 DI visuals are a table, pie, bar chart, line graph and Venn with the paper data', async () => {
  const { VISUALS } = await import('./visuals.js')
  const day1 = VISUALS['station-master:day-1']

  assert.equal(day1[31].type, 'table')
  assert.deepEqual(day1[31].rows[1], ['South', '200', '185', '150', '8'])
  assert.equal(day1[35].type, 'pie')
  assert.deepEqual(day1[35].slices.map((s) => s.value), [25, 30, 20, 15, 10])
  assert.equal(day1[39].type, 'bar')
  assert.deepEqual(day1[39].values, [480, 600, 360, 560])
  assert.equal(day1[43].type, 'line')
  assert.deepEqual(day1[43].series[0].values, [120, 132, 150, 165, 180])
  assert.deepEqual(day1[43].series[1].values, [170, 198, 210, 231, 240])
  assert.equal(day1[47].type, 'venn3')
  assert.equal(day1[52], undefined)
})

test('Day 1 Q47 Venn regions sum to the survey totals', async () => {
  const { VISUALS } = await import('./visuals.js')

  const venn = VISUALS['station-master:day-1'][47]
  const v = venn.values
  assert.equal(v.aOnly + v.abOnly + v.acOnly + v.all, 90)
  assert.equal(v.bOnly + v.abOnly + v.bcOnly + v.all, 80)
  assert.equal(v.cOnly + v.acOnly + v.bcOnly + v.all, 70)
  assert.equal(v.abOnly + v.bcOnly + v.acOnly, 45)
  assert.equal(v.aOnly + v.bOnly + v.cOnly + v.abOnly + v.acOnly + v.bcOnly + v.all + v.none, 200)
})

test('normal-curve visual marks ±2σ', async () => {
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
        // Raw-number-list guard for the keyword classifier; ETO questions are
        // formula-first (their own steps), so only apply it to Station Master.
        if (activeExamId(active) === 'station-master') assert.ok(!/\bwith \d/.test(all))
        function activeExamId(e) { return e.id }
        const workTopic = /work|days|complete|finish/i.test(question.text)
        if (!/LCM|HCF|divisible|remainder/i.test(question.text) && !workTopic) {
          assert.ok(!/LCM|HCF/.test(trick.formula), `no LCM/HCF formula leaked into: ${question.text.slice(0, 45)}`)
        }
      }
    }
  }
})
