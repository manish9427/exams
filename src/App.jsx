import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { EXAMS, DEFAULT_EXAM_ID, DEFAULT_DAY_ID, getExam } from './data/exams.js'
import { OFFICIAL_SYLLABUS_SECTIONS } from './data/stationMaster.js'
import {
  formatQuestionRanges,
  getQuestionsForTopic,
  getTopicGroups,
  getTopicOfQuestion,
} from './data/topics.js'
import { getSolveTrick } from './data/questionTricks.js'
import { getVisual } from './data/visuals.js'
import Visual from './components/Visual.jsx'
import logo from './assets/logo.svg'
import { loadProgress, saveProgress, summarizeProgress } from './lib/progress.js'

const OPTION_LABELS = ['A', 'B', 'C', 'D']

const questionById = (id, questions) => questions.find((q) => q.id === id)
const questionsInSection = (sectionId, questions) => questions.filter((q) => q.section === sectionId)

function formatScore(value) {
  return Number.isInteger(value) ? String(value) : value.toFixed(2)
}

const DI_DIRECTIONS = {
  'station-master:day-9': [
    { from: 31, to: 35, text: 'The table shows monthly freight wagon loading (in Thousands), average wagon load (in Tonnes) and yard detention time (in Hours) across five Railway Divisions during November 2025.' },
    { from: 36, to: 40, text: 'A metropolitan rail authority records 6,00,000 daily passenger trips across five fare slabs; the pie chart shows their central angles.' },
  ],
  'station-master:day-8': [
    { from: 31, to: 35, text: 'The table shows monthly originating passenger bookings (in Lakhs), reserved ticket revenue (in ₹ Crore) and unreserved ticket revenue (in ₹ Crore) across five Railway Zones during December 2025.' },
    { from: 36, to: 40, text: 'A railway signalling project allocates a ₹900 Crore budget across five subsystems; the pie chart shows their percentage shares.' },
    { from: 41, to: 45, text: 'A Coaching Maintenance Depot overhauled 400 passenger coaches across LHB AC, LHB Non-AC and ICF Conventional categories; a caselet and table summarise counts and turnaround times.' },
  ],
  'station-master:day-7': [
    { from: 31, to: 35, text: 'The table shows monthly freight tonnage (in Lakh Tonnes) and freight revenue (in ₹ Crore) across five major Commodity Groups handled by Indian Railways during October 2025.' },
    { from: 36, to: 40, text: 'A zonal railway accounts office tracks a ₹2,400 Crore pension and staff welfare fund across five heads; the pie chart shows their central angles.' },
  ],
  'station-master:day-6': [
    { from: 31, to: 33, text: 'Study the tabular summary of monthly passenger boarding (in thousands) and ticket revenue (in ₹ lakhs) across five Metro Corridors during Q2 FY 2026–27.' },
    { from: 34, to: 34, text: 'Scatter Plot: 400 freight trips are plotted by Speed (x, km/h) vs. Delay (y, mins), split at x = 60 and y = 15: Q-I (x > 60, y > 15) = 80; Q-II (x ≤ 60, y > 15) = 120; Q-III (x ≤ 60, y ≤ 15) = 80; Q-IV (x > 60, y ≤ 15) = 120.' },
    { from: 35, to: 35, text: 'Statistical Normal Distribution Curve: Ticket-printing times follow a normal distribution with mean μ = 10 s and σ = 2 s. Use ≈68% within μ ± 1σ, ≈95% within μ ± 2σ, and ≈99.7% within μ ± 3σ.' },
    { from: 41, to: 42, text: '3-Set Venn Diagram: Out of 200 railway staff surveyed, 110 know App A, 90 know App B, and 70 know App C. 40 know both A and B, 30 know both B and C, 20 know both A and C, and 10 know all three.' },
  ],
  'station-master:day-5': [
    { from: 31, to: 33, text: 'Study the tabular summary of monthly freight tonnage (in thousand tonnes) and handling revenue (in ₹ lakhs) across five Railway Terminals during Q1 FY 2026–27.' },
    { from: 34, to: 34, text: 'Scatter Plot: 500 EMU services are plotted by Passenger Load (x, %) vs. Dwell Time (y, seconds), split at x = 80 and y = 45: Q-I (x > 80, y > 45) = 160; Q-II (x ≤ 80, y > 45) = 40; Q-III (x ≤ 80, y ≤ 45) = 210; Q-IV (x > 80, y ≤ 45) = 90.' },
    { from: 35, to: 35, text: 'Statistical Normal Distribution Curve: Signal response times follow a normal distribution with mean μ = 120 ms and σ = 15 ms. Use ≈68% within μ ± 1σ, ≈95% within μ ± 2σ, and ≈99.7% within μ ± 3σ.' },
  ],
  'station-master:day-4': [
    { from: 31, to: 34, text: 'Text / Caselet DI: A railway division operates three express trains—Train A, Train B, and Train C. In January 2026, the three trains carried a combined total of 12,000 passengers. Train A carried 40% of the total passengers, while the remaining passengers were distributed between Train B and Train C in the ratio 5 : 4. In Train A, 25% of the passengers travelled in AC coaches and the rest in Sleeper coaches. Train B carried 1,200 AC passengers, and Train C carried 800 AC passengers.' },
    { from: 35, to: 38, text: 'Tabular Data & Pie Chart: Study the tabular summary of five Railway Stations\' daily passenger traffic (in thousands) and ticket revenue (in ₹ lakhs) during Q4 FY 2025–26.' },
    { from: 39, to: 42, text: 'Line Graph — Monthly Freight Load: Jan 12.4 MT, Feb 14.2 MT, Mar 15.8 MT, Apr 13.8 MT, May 16.1 MT, Jun 17.5 MT.' },
    { from: 43, to: 45, text: 'Scatter Plot: 400 freight runs are plotted by Load (x, in \'00 tonnes) vs. Fuel Use (y, in L/km), split at x = 30 and y = 4: Q-I (x > 30, y > 4): 140 runs (avg. fuel = 5.2 L/km) | Q-II (x ≤ 30, y > 4): 40 runs | Q-III (x ≤ 30, y ≤ 4): 160 runs (avg. fuel = 3.2 L/km) | Q-IV (x > 30, y ≤ 4): 60 runs.' },
    { from: 46, to: 47, text: 'Statistical Curve Distribution: Rake turnaround times follow a normal distribution with mean μ = 40 mins and standard deviation σ = 5 mins (use the empirical 68–95–99.7 rule; ≈68% within μ ± 1σ, ≈95% within μ ± 2σ).' },
    { from: 48, to: 50, text: 'Venn Diagrams: In a survey of passengers availing station amenities—WiFi (W), Reserved Seating (R), and Catering (C)—counts are: Only W = 120 | Only R = 150 | Only C = 110 | W & R only = 45 | W & C only = 30 | R & C only = 35 | All three (W, R & C) = 18.' },
  ],
  'station-master:day-3': [
    { from: 31, to: 34, text: 'Study the multi-source operational table below showing freight wagons dispatched, turnaround time (hours), damaged-wagon rate (%), and revenue (₹ crores) across five Railway Zones during Q3 FY 2025–26, and answer the questions that follow.' },
    { from: 35, to: 38, text: 'A scatter plot of 500 locomotive trips plots gross trailing load (x, in \u201900 tonnes) on the horizontal axis against specific energy consumption (y, in kWh per 1,000 GTKM) on the vertical axis, partitioned by x = 35 and y = 12: Quadrant I (x > 35, y > 12) = 110 trips; Quadrant II (x ≤ 35, y > 12) = 140 trips; Quadrant III (x ≤ 35, y ≤ 12) = 100 trips; Quadrant IV (x > 35, y ≤ 12) = 150 trips.' },
    { from: 39, to: 41, text: 'A statistical normal distribution curve models daily ticket-booking latencies (in seconds) with mean (μ) = 24 s and standard deviation (σ) = 4 s. Use ≈68% within μ ± 1σ, ≈95% within μ ± 2σ, and ≈99.7% within μ ± 3σ.' },
    { from: 42, to: 44, text: 'In a survey of 500 station staff, 260 know Hindi (H), 240 know English (E), and 180 know Kannada (K); 110 know both H and E, 80 know both E and K, 70 know both H and K, and 40 know all three.' },
  ],
  'station-master:day-2': [
    { from: 31, to: 34, text: 'Study the table showing total scheduled trains, punctuality (%), average delay per delayed train and daily footfall across five Railway Divisions during Q2 FY 2025–26, and answer the questions that follow.' },
    { from: 35, to: 38, text: 'A Railway Safety & Operations audit plotted 600 freight trains on a scatter plot where the horizontal axis (x) represents train load (in \u201900 tonnes) and the vertical axis (y) represents braking distance (in metres) from a standard speed of 60 km/h. The reference lines x = 30 (3,000 tonnes) and y = 750 m divide the points into quadrants: I (x > 30, y > 750) = 210; II (x ≤ 30, y > 750) = 60; III (x ≤ 30, y ≤ 750) = 240; IV (x > 30, y ≤ 750) = 90.' },
    { from: 39, to: 41, text: 'In a normal distribution of daily EMU turnaround times, the mean is 48 minutes and the standard deviation is 6 minutes. Use the empirical rule: ≈68% within μ ± 1σ, ≈95% within μ ± 2σ, and ≈99.7% within μ ± 3σ.' },
    { from: 42, to: 44, text: 'Out of 400 station supervisors surveyed, 220 are certified in Automated Signalling (A), 190 in Crew Management Systems (B) and 160 in Freight Operations Information System (C); 85 are certified in both A and B, 70 in both B and C, 65 in both A and C, and 30 in all three.' },
  ],
  'station-master:day-1': [
    { from: 31, to: 35, text: 'Study the table below showing the number of locomotives overhauled, spare-parts expenditure (in ₹ Crore), and average turnaround time (in Days) across five Railway Loco Sheds during FY 2025–26, and answer the questions that follow.' },
    { from: 36, to: 38, text: 'A freight terminal dispatches 2,400 container wagons per month distributed across five commodity categories (represented in a pie chart by central angles): Coal = 108°, Iron Ore = 72°, Food Grains = 63°, Cement = 54°, and Fertilizers = 63°.' },
    { from: 41, to: 43, text: 'A zonal freight control office plotted train trailing load (x-axis, in tonnes) against average corridor speed (y-axis, in km/h) across 800 loaded freight rakes belonging to three commodity streams: Coal, Iron Ore, and Cement. Coal rakes accounted for 55% of the total rakes, while the remaining rakes were divided between Iron Ore and Cement in the ratio 5 : 4. In the scatter plot, the threshold line y = 45 km/h separated high-speed rakes from slow-moving rakes: 70% of Coal rakes, 60% of Iron Ore rakes, and 85% of Cement rakes lay above the y = 45 km/h line.' },
    { from: 57, to: 58, text: 'In a survey of 250 daily commuters at a railway junction, 140 use Suburban Trains, 110 use Metro Rail, and 80 use Feeder Buses. Further, 45 use both Suburban Trains and Metro Rail, 35 use both Metro Rail and Feeder Buses, 30 use both Suburban Trains and Feeder Buses, and 15 use all three modes.' },
    { from: 59, to: 60, text: 'Study the following quarterly revenue (in ₹ Crore) and punctuality data across five Railway Zones during FY 2025–26 and answer the questions that follow.' },
  ],
}

function getDirections(exam, question) {
  const key = `${exam.id}:${exam.activeDay?.id || 'main'}`
  const entry = (DI_DIRECTIONS[key] || []).find((d) => question.id >= d.from && question.id <= d.to)
  return entry ? entry.text.replace(/^Directions for Q[^:]+:\s*/, '') : null
}

function questionTextWithoutDirections(text) {
  return text
    .replace(/^Directions:.*?\.\s+(?=[A-Z])/s, '')
    .replace(/^(Data Sufficiency|Data Arrangement):\s*/, '')
}

function explanationLines(text) {
  if (!text) return []
  return text
    .split(/\n+/)
    .flatMap((line) => line.split(/,\s*/))
    .flatMap((line) => line.split(/(?<=\.)\s+(?=[A-Z])/))
    .map((line) => line.trim())
    .filter(Boolean)
}

function formatTime(totalSeconds) {
  const pad = (n) => String(n).padStart(2, '0')
  const h = Math.floor(totalSeconds / 3600)
  const m = Math.floor((totalSeconds % 3600) / 60)
  const s = totalSeconds % 60
  return `${pad(h)}:${pad(m)}:${pad(s)}`
}

function getStatus(question, answers, marked, visited) {
  const answered =
    answers[question.id] !== undefined &&
    !(question.type === 'tita' && String(answers[question.id]).trim() === '')
  const isMarked = marked.includes(question.id)
  const isVisited = visited.includes(question.id)
  if (answered && isMarked) return 'answered-marked'
  if (isMarked) return 'marked'
  if (answered) return 'answered'
  if (isVisited) return 'not-answered'
  return 'not-visited'
}

function evaluate(answers, marked, exam) {
  const details = exam.questions.map((q) => {
    const given = answers[q.id]
    const empty = given === undefined || (q.type === 'tita' && String(given).trim() === '')
    const isCorrect = q.type === 'tita'
      ? !empty && Math.abs(Number(given) - q.answer) <= (q.tolerance ?? 0.01)
      : given === q.answer
    const status = empty ? 'skipped' : isCorrect ? 'correct' : 'incorrect'
    return { ...q, given, status, marked: marked.includes(q.id) }
  })
  const correct = details.filter((d) => d.status === 'correct').length
  const incorrect = details.filter((d) => d.status === 'incorrect').length
  const skipped = details.filter((d) => d.status === 'skipped').length
  const attempted = correct + incorrect
  const penalized = details.filter((d) => d.status === 'incorrect' && d.type !== 'tita').length
  const score = correct * exam.marksPerQuestion - penalized * exam.negativeMarking
  const maxScore = exam.questions.length * exam.marksPerQuestion
  const accuracy = attempted ? Math.round((correct / attempted) * 100) : 0

  const sections = exam.sections.map((s) => {
    const list = details.filter((d) => d.section === s.id)
    const c = list.filter((d) => d.status === 'correct').length
    const w = list.filter((d) => d.status === 'incorrect').length
    return {
      ...s,
      total: list.length,
      correct: c,
      incorrect: w,
      skipped: list.length - c - w,
      score: c * exam.marksPerQuestion - list.filter((d) => d.status === 'incorrect' && d.type !== 'tita').length * exam.negativeMarking,
      max: list.length * exam.marksPerQuestion,
    }
  })

  return { details, correct, incorrect, skipped, attempted, score, maxScore, accuracy, sections }
}

function buildQuizExam(exam, topic, sectionId = null) {
  const questions = getQuestionsForTopic(exam, topic, 10, sectionId)
  if (!questions.length) return null
  const sections = exam.sections.filter((section) => questions.some((q) => q.section === section.id))
  return {
    ...exam,
    questions,
    sections,
    sectionTimeLimit: null,
    durationSeconds: Math.max(600, questions.length * 90),
    isTopicQuiz: true,
    topicName: topic,
  }
}

function buildAttemptExam(attempt, fallbackDayId) {
  const dayId = attempt.dayId || fallbackDayId
  const baseExam = getExam(attempt.examId, dayId)
  if (attempt.kind !== 'topic') return baseExam
  const ids = new Set(attempt.questionIds || [])
  const questions = baseExam.questions.filter((q) => ids.has(q.id))
  if (!questions.length) {
    return attempt.topic ? buildQuizExam(baseExam, attempt.topic) : baseExam
  }
  const sections = baseExam.sections.filter((s) => questions.some((q) => q.section === s.id))
  return {
    ...baseExam,
    questions,
    sections,
    sectionTimeLimit: null,
    durationSeconds: Math.max(600, questions.length * 90),
    isTopicQuiz: true,
    topicName: attempt.topic || '',
  }
}

function buildSummaryResult(attempt, exam) {
  const total = exam.questions.length
  const correct = Math.min(attempt.correct || 0, total)
  const attempted = Math.min(attempt.attempted ?? correct, total)
  const sections = exam.sections.map((s) => ({
    ...s,
    total: 0,
    correct: 0,
    incorrect: 0,
    skipped: 0,
    score: 0,
    max: 0,
  }))
  return {
    details: [],
    correct,
    incorrect: Math.max(0, attempted - correct),
    skipped: Math.max(0, total - attempted),
    attempted,
    score: attempt.score || 0,
    maxScore: attempt.maxScore || total,
    accuracy: attempt.accuracy || 0,
    sections,
    summaryOnly: true,
  }
}

export default function App() {
  const initialProgress = useMemo(() => loadProgress(), [])
  const savedSession = initialProgress.session
  const [progress, setProgress] = useState(initialProgress)
  const [examId, setExamId] = useState(
    savedSession && EXAMS.some((item) => item.id === savedSession.examId)
      ? savedSession.examId
      : EXAMS.some((item) => item.id === initialProgress.examId)
        ? initialProgress.examId
        : DEFAULT_EXAM_ID,
  )
  const [dayId, setDayId] = useState(savedSession?.dayId || initialProgress.dayId || DEFAULT_DAY_ID)
  const exam = useMemo(() => getExam(examId, dayId), [examId, dayId])
  const examConfig = EXAMS.find((item) => item.id === examId)
  const [screen, setScreen] = useState(savedSession ? 'exam' : 'instructions')
  const [candidate, setCandidate] = useState(savedSession?.candidate || '')
  const [examData, setExamData] = useState(null)
  const [startAtId, setStartAtId] = useState(savedSession?.currentId || 1)
  const [quizExam, setQuizExam] = useState(() =>
    savedSession?.topicName
      ? buildQuizExam(getExam(examId, savedSession.dayId || dayId), savedSession.topicName)
      : null,
  )
  const [resumeSession, setResumeSession] = useState(savedSession || null)
  const [showProgress, setShowProgress] = useState(false)
  const [replay, setReplay] = useState(null)
  const [liveStats, setLiveStats] = useState({
    answered: savedSession?.answered || 0,
    total: exam.questions.length,
    elapsed: savedSession?.elapsed || 0,
  })

  const activeExam = quizExam || exam
  const handleProgress = useCallback((stats) => {
    setLiveStats(stats)
    if (stats.session) setProgress((prev) => ({ ...prev, session: stats.session }))
  }, [])

  const result = useMemo(
    () => (examData ? evaluate(examData.answers, examData.marked, activeExam) : null),
    [examData, activeExam],
  )

  useEffect(() => saveProgress(progress), [progress])
  useEffect(() => {
    setProgress((prev) => ({ ...prev, examId, dayId }))
  }, [examId, dayId])

  const startExam = (name, questionId = 1) => {
    setQuizExam(null)
    setReplay(null)
    setResumeSession(null)
    setProgress((prev) => ({ ...prev, session: null }))
    setLiveStats({ answered: 0, total: exam.questions.length, elapsed: 0 })
    setStartAtId(questionId)
    setCandidate(name)
    setExamData(null)
    setScreen('exam')
  }

  const jumpToQuestion = (questionId, name) => {
    startExam(name, questionId)
  }

  const startTopicQuiz = (topic, section, name) => {
    const nextQuiz = buildQuizExam(exam, topic, section)
    if (!nextQuiz) return
    setReplay(null)
    setResumeSession(null)
    setProgress((prev) => ({ ...prev, session: null }))
    setStartAtId(nextQuiz.questions[0].id)
    setLiveStats({ answered: 0, total: nextQuiz.questions.length, elapsed: 0 })
    setQuizExam(nextQuiz)
    setCandidate(name)
    setExamData(null)
    setScreen('exam')
  }

  const finishExam = (data) => {
    const computed = evaluate(data.answers, data.marked, activeExam)
    const attempt = {
      id: Date.now(),
      kind: activeExam.isTopicQuiz ? 'topic' : 'full',
      examId,
      dayId: examId === 'station-master' && !activeExam.isTopicQuiz ? dayId : null,
      topic: activeExam.topicName || null,
      label: activeExam.isTopicQuiz
        ? `${activeExam.topicName} · ${activeExam.questions.length} Q`
        : activeExam.activeDay?.label || activeExam.name,
      score: computed.score,
      maxScore: computed.maxScore,
      accuracy: computed.accuracy,
      correct: computed.correct,
      attempted: computed.attempted,
      answers: data.answers,
      marked: data.marked,
      candidateName: candidate,
      timeTaken: data.timeTaken,
      questionIds: activeExam.questions.map((q) => q.id),
      date: new Date().toISOString(),
    }
    setProgress((prev) => ({ ...prev, attempts: [...prev.attempts, attempt], session: null }))
    setResumeSession(null)
    setReplay(null)
    setExamData(data)
    setScreen('result')
  }

  const openAttempt = (attempt) => {
    const attemptExam = buildAttemptExam(attempt, dayId)
    if (!attemptExam) return
    setReplay({
      exam: attemptExam,
      result: attempt.answers
        ? evaluate(attempt.answers, attempt.marked || [], attemptExam)
        : buildSummaryResult(attempt, attemptExam),
      timeTaken: attempt.timeTaken || 0,
      candidate: attempt.candidateName || candidate,
      date: attempt.date,
    })
    setQuizExam(null)
    setExamId(attempt.examId)
    setDayId(attempt.dayId || dayId)
    setShowProgress(false)
    setScreen('result')
  }

  const retake = () => {
    setProgress((prev) => ({ ...prev, session: null }))
    setResumeSession(null)
    setReplay(null)
    setExamData(null)
    setScreen('instructions')
  }

  const goHome = () => {
    setProgress((prev) => ({ ...prev, session: null }))
    setResumeSession(null)
    setStartAtId(1)
    setQuizExam(null)
    setReplay(null)
    setExamData(null)
    setScreen('instructions')
  }

  const changeExam = (id) => {
    const next = getExam(id)
    setProgress((prev) => ({ ...prev, session: null }))
    setResumeSession(null)
    setExamId(next.id)
    setDayId(next.days ? next.days[next.days.length - 1].id : DEFAULT_DAY_ID)
    setStartAtId(1)
    setQuizExam(null)
    setReplay(null)
    setExamData(null)
    setScreen('instructions')
  }

  return (
    <div className="app-shell">
      <nav className="exam-navbar">
        <div className="navbar-brand" onClick={goHome} style={{ cursor: 'pointer' }}>
          <img src={logo} alt="Track Mock Logo" className="brand-logo" />
          <span className="navbar-title">Track Mock</span>
        </div>
        <HeaderSelect
          label="Choose Exam"
          value={examId}
          onChange={changeExam}
          options={[
            ...EXAMS.map((item) => ({
              value: item.id,
              label: item.name,
              meta: item.tagline,
              sub: `${item.questions.length} Q · ${item.durationSeconds / 60} min`,
            })),
            { value: 'soon', label: 'More exams coming soon', meta: 'Soon', disabled: true },
          ]}
        />
        {examConfig?.days && (
          <HeaderSelect
            label="Practice Day"
            value={dayId}
            onChange={(id) => {
              setDayId(id)
              setProgress((prev) => ({ ...prev, session: null }))
              setResumeSession(null)
              setStartAtId(1)
              setLiveStats({ answered: 0, total: exam.questions.length, elapsed: 0 })
              setQuizExam(null)
              setExamData(null)
              setScreen('instructions')
            }}
            options={examConfig.days.map((day) => ({
              value: day.id,
              label: `${day.label} — ${day.subtitle}`,
              meta: `${day.questions.length} Q`,
              sub: '60 + 20 + 20 · 120 min',
            }))}
          />
        )}
        <div className="navbar-right">
          <span className="navbar-count" title="Questions answered in this test">
            <b>{liveStats.answered}</b> / {liveStats.total} answered
          </span>
          <button className="navbar-progress-btn" onClick={() => setShowProgress(true)}>
            📊 Progress
          </button>
        </div>
      </nav>

      {screen === 'instructions' && (
        <InstructionsScreen
          exam={exam}
          onStart={startExam}
          onStartTopic={startTopicQuiz}
          onJumpToQuestion={jumpToQuestion}
          onOpenProgress={() => setShowProgress(true)}
          progress={progress}
        />
      )}
      {screen === 'exam' && (
        <ExamScreen
          exam={activeExam}
          candidate={candidate}
          examId={examId}
          dayId={dayId}
          startAtId={startAtId}
          resumeSession={resumeSession}
          onProgress={handleProgress}
          onFinish={finishExam}
        />
      )}
      {screen === 'result' && (replay || result) && (
        <ResultScreen
          exam={replay ? replay.exam : activeExam}
          candidate={replay ? replay.candidate : candidate}
          result={replay ? replay.result : result}
          timeTaken={replay ? replay.timeTaken : examData.timeTaken}
          viewedDate={replay ? replay.date : null}
          onRetake={retake}
        />
      )}
      {showProgress && (
        <ProgressDrawer
          progress={progress}
          exam={exam}
          onOpenAttempt={openAttempt}
          onClose={() => setShowProgress(false)}
        />
      )}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Tricks & Formulas Modal                                            */
/* ------------------------------------------------------------------ */

function TricksModal({ exam, onClose }) {
  useEffect(() => {
    const onEsc = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onEsc)
    return () => window.removeEventListener('keydown', onEsc)
  }, [onClose])

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card tricks-modal" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close guide-close" onClick={onClose} aria-label="Close">✕</button>
        <div className="tricks-guide">
          <div>
            <h1>TRICKS &amp; FORMULAS GUIDE</h1>
            <p className="guide-subtitle">Complete Topic-Wise Reference for RRB Station Master (CEN No. 08/2026)</p>
            <h2>1. MATHEMATICS: FORMULAS &amp; SHORTCUTS</h2>
            <h3>Number System &amp; Arithmetic</h3>
            <div className="guide-table">
              <div className="guide-table-row"><strong>LCM &amp; HCF</strong><div><p>LCM × HCF = Product of two numbers (a × b)</p><p>HCF of fractions = (HCF of Numerators) / (LCM of Denominators)</p><p>LCM of fractions = (LCM of Numerators) / (HCF of Denominators)</p></div></div>
              <div className="guide-table-row"><strong>Percentages &amp; Successive Changes</strong><div><p>Percentage Change = [(New - Old) / Old] × 100</p><p>Successive Percentage (x% and y%): Net % = x + y + (xy / 100)</p><p>If price increases by R%, reduction in consumption to keep expenditure same = [R / (100 + R)] × 100%</p></div></div>
              <div className="guide-table-row"><strong>Profit, Loss &amp; Discount</strong><div><p>Profit % = (Profit / CP) × 100</p><p>Loss % = (Loss / CP) × 100</p><p>Selling Price (SP) = CP × [(100 ± Profit/Loss %) / 100]</p><p>Discount is always calculated on Marked Price (MP). SP = MP - Discount</p></div></div>
              <div className="guide-table-row"><strong>Simple &amp; Compound Interest</strong><div><p>SI = (P × R × T) / 100</p><p>Amount in CI = P[1 + (R/100)]<sup>T</sup></p><p>Diff between CI and SI for 2 years = P(R/100)<sup>2</sup></p></div></div>
            </div>
            <h3>Time, Speed, Distance &amp; Work</h3>
            <div className="guide-table">
              <div className="guide-table-row"><strong>Speed &amp; Distance Conversions</strong><div><p>Speed = Distance / Time</p><p>km/h to m/s: Multiply by 5/18</p><p>m/s to km/h: Multiply by 18/5</p></div></div>
              <div className="guide-table-row"><strong>Average Speed</strong><div><p>If equal distances are covered at speeds x and y, Average Speed = (2xy) / (x + y)</p></div></div>
            </div>
          </div>

          <div>
            <div className="guide-table">
              <div className="guide-table-row"><strong>Trains &amp; Relative Speed</strong><div><p>Same direction relative speed: S1 − S2</p><p>Opposite direction relative speed: S1 + S2</p><p>Time to cross a stationary pole = (Length of Train) / Speed</p><p>Time to cross a platform = (Length of Train + Length of Platform) / Speed</p></div></div>
              <div className="guide-table-row"><strong>Time &amp; Work</strong><div><p>If A does a work in x days and B in y days, together they take: (xy) / (x + y) days</p><p>Chain Rule: (M1 × D1 × H1) / W1 = (M2 × D2 × H2) / W2</p></div></div>
            </div>
            <h3>Algebra, Progression &amp; Geometry</h3>
            <div className="guide-table">
              <div className="guide-table-row"><strong>Algebraic Identities</strong><div><p>a<sup>2</sup> − b<sup>2</sup> = (a − b)(a + b)</p><p>a<sup>3</sup> ± b<sup>3</sup> = (a ± b)(a<sup>2</sup> ∓ ab + b<sup>2</sup>)</p><p>If x + (1/x) = k, then x<sup>2</sup> + (1/x<sup>2</sup>) = k<sup>2</sup> − 2</p></div></div>
              <div className="guide-table-row"><strong>Arithmetic Progression (AP)</strong><div><p>nth term (Tn) = a + (n − 1)d</p><p>Sum of n terms (Sn) = (n/2)[2a + (n − 1)d] = (n/2)[a + l] (where l is last term)</p></div></div>
              <div className="guide-table-row"><strong>Geometry &amp; Mensuration (2D/3D)</strong><div><p>Circle: Area = πr<sup>2</sup>, Circumference = 2πr</p><p>Triangle Area = ½ × base × height</p><p>Cylinder: Volume = πr<sup>2</sup>h, Curved Surface Area = 2πrh</p><p>Cone: Volume = ⅓πr<sup>2</sup>h</p><p>Sphere: Volume = 4/3πr<sup>3</sup>, Surface Area = 4πr<sup>2</sup></p></div></div>
              <div className="guide-table-row"><strong>Trigonometry Basics</strong><div><p>sin<sup>2</sup>θ + cos<sup>2</sup>θ = 1</p><p>Standard values: sin 30° = 1/2, cos 60° = 1/2, tan 45° = 1</p></div></div>
            </div>
            <h2>2. BASIC SCIENCE: LAWS &amp; FORMULAS</h2>
            <div className="guide-table">
              <div className="guide-table-row"><strong>Kinematics &amp; Motion</strong><div><p>v = u + at (Velocity-Time relation)</p><p>s = ut + ½at<sup>2</sup> (Position-Time relation)</p><p>v<sup>2</sup> = u<sup>2</sup> + 2as (Position-Velocity relation)</p></div></div>
            </div>
          </div>

          <div>
            <div className="guide-table">
              <div className="guide-table-row"><strong>Force, Work &amp; Energy</strong><div><p>Force (F) = m × a (Newton's Second Law)</p><p>Work (W) = F × d × cos(θ)</p><p>Kinetic Energy (KE) = ½mv<sup>2</sup></p><p>Potential Energy (PE) = mgh</p><p>Power (P) = Work / Time = Energy / Time</p></div></div>
              <div className="guide-table-row"><strong>Properties of Matter</strong><div><p>Density (ρ) = Mass / Volume</p><p>Weight (W) = m × g (Gravity on earth ≈ 9.8 m/s<sup>2</sup>. Moon's gravity is 1/6 of Earth's)</p></div></div>
              <div className="guide-table-row"><strong>Heat &amp; Temperature</strong><div><p>Conversion: C / 5 = (F − 32) / 9 = (K − 273.15) / 5</p><p>Specific Heat: Q = mcΔT</p></div></div>
              <div className="guide-table-row"><strong>Basic Electricity</strong><div><p>Ohm's Law: V = I × R</p><p>Electric Power: P = V × I = I<sup>2</sup>R = V<sup>2</sup>/R</p><p>Resistors in Series: Req = R1 + R2 + ...</p><p>Resistors in Parallel: 1/Req = 1/R1 + 1/R2 + ...</p></div></div>
            </div>
            <div className="guide-callout">
              <strong>Trick to Remember Levers (FLE = 123):</strong>
              <p>What is in the middle?</p>
              <p><b>Class 1:</b> Fulcrum is in the middle (e.g., Scissors, Seesaw).</p>
              <p><b>Class 2:</b> Load is in the middle (e.g., Wheelbarrow, Nutcracker).</p>
              <p><b>Class 3:</b> Effort is in the middle (e.g., Tweezers, Fishing rod).</p>
            </div>
            <h2>3. LOGICAL &amp; MENTAL REASONING SHORTCUTS</h2>
            <div className="guide-table">
              <div className="guide-table-row"><strong>Clocks</strong><div><p>Angle Formula: Angle between hands = |30H − 5.5M| (where H is hours, M is minutes).</p><p>Coincidence (0°): 22 times in 24 hours.</p><p>Straight line (180°): 22 times in 24 hours.</p><p>Right angle (90°): 44 times in 24 hours.</p></div></div>
              <div className="guide-table-row"><strong>Calendars (Odd Days)</strong><div><p>Non-leap year = 365 days = 52 weeks + 1 odd day.</p><p>Leap year = 366 days = 52 weeks + 2 odd days.</p><p>100 years = 5 odd days; 200 years = 3 odd days; 300 years = 1 odd day; 400 years = 0 odd days.</p></div></div>
            </div>
          </div>

          <div>
            <div className="guide-table">
              <div className="guide-table-row"><strong>Ranking &amp; Arrangements</strong><div><p>Total Persons in a Row = (Rank from Left/Top) + (Rank from Right/Bottom) − 1</p><p>Rank from Left = Total + 1 − Rank from Right</p><p>When two people swap positions, the difference in their new and old ranks is the same.</p></div></div>
              <div className="guide-table-row"><strong>Syllogism Rules</strong><div><p>Positive statements yield positive conclusions.</p><p>"All A are B" does NOT mean "All B are A". It means "Some B are A".</p><p>"No A is B" implies "No B is A" and "Some A are not B".</p></div></div>
              <div className="guide-table-row"><strong>Blood Relations</strong><div><p>Draw a Family Tree: Use a Square/Box for Males (+), Circle for Females (-).</p><p>Use horizontal lines for siblings (—), double lines for couples (=), and vertical lines for generations (|).</p></div></div>
            </div>
            <h2>4. DATA ANALYSIS &amp; INTERPRETATION QUICK TIPS</h2>
            <div className="guide-callout">
              <strong>Venn Diagram Formula (2 Sets):</strong>
              <p>Total = n(A) + n(B) − n(Both) + n(Neither)</p>
              <p>If the population consists only of people who belong to at least one group, then n(Neither) = 0.</p>
            </div>
            <div className="guide-table">
              <div className="guide-table-row"><strong>Pie Charts</strong><div><p>Total Value = 100% = 360°</p><p>To convert Percentage to Degrees: multiply by 3.6 (e.g., 20% = 20 × 3.6 = 72°).</p><p>To convert Degrees to Percentage: divide by 3.6.</p></div></div>
              <div className="guide-table-row"><strong>Data Sufficiency</strong><div><p>Do not solve the problem completely. Stop as soon as you establish whether the data provides a unique answer.</p><p>Check Statement I alone, then Statement II alone. If both fail, combine them.</p><p>For equations: To find the value of n variables, you generally need n distinct equations.</p></div></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Progress Drawer                                                    */
/* ------------------------------------------------------------------ */

function InstructionsScreen({
  exam,
  onStart,
  onStartTopic, // (topic, sectionId, name)
  onJumpToQuestion,
  onOpenProgress,
  progress,
}) {
  const [name, setName] = useState('')
  const [agreed, setAgreed] = useState(false)
  const [error, setError] = useState('')
  const [coverageView, setCoverageView] = useState('grouped')
  const [sectionFilter, setSectionFilter] = useState('all')
  const [coverageSearch, setCoverageSearch] = useState('')
  const groups = useMemo(() => getTopicGroups(exam), [exam])
  const summary = summarizeProgress(progress, exam.id, exam.activeDay?.id || null)

  const validate = () => {
    if (!name.trim()) {
      setError('Please enter your name to continue.')
      return null
    }
    if (!agreed) {
      setError('Please accept the declaration before starting the test.')
      return null
    }
    setError('')
    return name.trim()
  }

  const handleStart = () => {
    const candidateName = validate()
    if (candidateName) onStart(candidateName)
  }

  const handleTopicStart = (topic, section) => {
    const candidateName = validate()
    if (candidateName) onStartTopic(topic, section, candidateName)
  }

  const handleJump = (questionId) => {
    const candidateName = validate()
    if (candidateName) onJumpToQuestion(questionId, candidateName)
  }

  const sectionCounts = exam.sections.map((section) => ({
    ...section,
    count: exam.questions.filter((q) => q.section === section.id).length,
  }))

  const searchText = coverageSearch.trim().toLowerCase()
  const visibleGroups = groups.filter((group) => {
    if (sectionFilter !== 'all' && group.section !== sectionFilter) return false
    if (!searchText) return true
    if (group.name.toLowerCase().includes(searchText)) return true
    return group.numbers.some((n) => `q${n}`.includes(searchText) || String(n).includes(searchText))
  })

  const TopicCard = ({ group, questionCount }) => (
    <div className="coverage-topic-card">
      <div className="coverage-topic-head">
        <button type="button" className="coverage-topic-title" onClick={() => handleTopicStart(group.name, group.section)}>
          {group.name}
        </button>
        <span className="coverage-count">{group.count} questions in paper</span>
      </div>
      <div className="coverage-pills">
        {formatQuestionRanges(group.numbers).map((range) => (
          <button
            type="button"
            key={range}
            className="coverage-pill"
            onClick={() => handleJump(group.ids[group.numbers.indexOf(Number(range.match(/\d+/)[0]))])}
          >
            {range}
          </button>
        ))}
      </div>
    </div>
  )

  return (
    <div className="landing">
      <main className="landing-main">
        <section className="intro-card">
          <div className="rail-badge">{exam.id === 'cat' ? 'CAT' : 'RRB'}</div>
          <div>
            <p className="eyebrow">
              {exam.id === 'cat' ? 'Management Aptitude Test' : 'Railway Recruitment Board'}
            </p>
            <h1>{exam.name}<br />Online Mock Test</h1>
            {exam.activeDay && (
              <p className="day-badge">
                📅 {exam.activeDay.label} · {exam.activeDay.subtitle}
                {' · '}Fresh set of {exam.questions.length} questions
              </p>
            )}
            <p className="intro-sub">{exam.patternNote}</p>
          </div>
        </section>

        <section className="info-grid">
          <div className="info-card">
            <span className="info-label">{exam.sectionTimeLimit ? 'Sectional + Total' : 'Duration'}</span>
            <strong>{exam.durationSeconds / 60} Minutes</strong>
          </div>
          <div className="info-card">
            <span className="info-label">Questions</span>
            <strong>{exam.questions.length}</strong>
          </div>
          <div className="info-card">
            <span className="info-label">Maximum Marks</span>
            <strong>{exam.questions.length * exam.marksPerQuestion}</strong>
          </div>
          <div className="info-card">
            <span className="info-label">Negative Marking</span>
            <strong>{exam.negativeLabel} mark</strong>
          </div>
        </section>

        <section className="section-card">
          <h2>
            Syllabus &amp; Exam Pattern
            <span className="target-tag">{exam.tagline}</span>
          </h2>
          <p className="pattern-note">{exam.patternNote}</p>
          <div className="syllabus-grid">
            {OFFICIAL_SYLLABUS_SECTIONS.map((s, i) => (
              <div className="syllabus-card" key={s.id}>
                <div className="syllabus-card-head">
                  <span className="pattern-index">{i + 1}</span>
                  <strong>{s.name}</strong>
                  <span className="pattern-count">{s.count} Q</span>
                </div>
                <div className="topic-chips">
                  {s.topics.map((topic) => (
                    <span className="topic-chip" key={topic}>{topic}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="section-card">
          <h2>Save My Progress</h2>
          <div className="mini-stats">
            <div><strong>{summary.examTests}</strong><span>Tests taken</span></div>
            <div><strong>{formatScore(summary.best)}</strong><span>Best score</span></div>
            <div><strong>{summary.accuracy}%</strong><span>Average accuracy</span></div>
          </div>
          <p className="pattern-note">Saved automatically in this browser on this device.</p>
          <button className="action-btn outline" onClick={onOpenProgress}>
            View progress
          </button>
        </section>

        <section className="section-card">
          <h2>General Instructions</h2>
          <ol className="instruction-list">
            <li>
              The paper has {exam.sections.length} sections and {exam.questions.length}
              questions for {exam.questions.length * exam.marksPerQuestion} marks, with a
              total duration of {exam.durationSeconds / 60} minutes.
            </li>
            <li>
              Passage-based questions show the passage above them — answer strictly
              from the passage, not from outside knowledge.
            </li>
            <li>
              Each correct answer awards <b>+{exam.marksPerQuestion} mark</b>. Each wrong
              answer carries <b>{exam.negativeLabel} mark</b>
              {exam.id === 'cat' ? ' for MCQs; TITA questions have no negative marking.' : '.'}
            </li>
            {exam.sectionTimeLimit && (
              <li>
                Each section has a separate <b>{exam.sectionTimeLimit / 60}-minute</b> limit.
                When a section timer expires you move to the next section automatically.
              </li>
            )}
            <li>The paper is in English only; Reading Comprehension is also in English.</li>
            <li>You may move between questions and sections at any time during the test.</li>
            <li>
              Use <b>Save &amp; Next</b> to store your answer, <b>Clear Response</b> to
              remove it, and <b>Mark for Review &amp; Next</b> to revisit a question later.
            </li>
            <li>The question palette shows the status of every question by colour.</li>
            <li>The test ends automatically when the timer reaches zero. Do not refresh the page.</li>
            <li>
              In practice mode you can <b>stop the timer</b> with the Stop Timer button
              (or the <kbd>P</kbd> key) and resume whenever you are ready. Use <b>Reset Timer</b>
              to restore the full {exam.durationSeconds / 60}-minute countdown without clearing
              your answers. Neither is allowed in the real exam.
            </li>
          </ol>
        </section>

        {exam.showSelectionProcess && (
        <section className="section-card">
          <h2>Qualification &amp; Selection (Official)</h2>
          <div className="selection-grid">
            <div>
              <h3>CBT qualifying marks</h3>
              <p>
                UR / EWS: <b>40%</b> · OBC (NCL): <b>30%</b> · SC: <b>30%</b> · ST:{' '}
                <b>25%</b>. Same for Ex-servicemen as per their community.
              </p>
            </div>
            <div>
              <h3>Computer Based Aptitude Test</h3>
              <p>
                Candidates equal to 8 times the vacancies (RRB-wise) from each
                community are shortlisted for CBAT. Questions and options only in
                English and Hindi. Minimum <b>T-Score of 42</b> in each battery;
                <b> no negative marking</b>.
              </p>
            </div>
            <div>
              <h3>Final merit</h3>
              <p>
                <b>70%</b> weightage for normalized CBT marks and <b>30%</b> for CBAT.
                Ties are resolved by age, then alphabetical order of the given name.
              </p>
            </div>
          </div>
        </section>
        )}

        <section className="section-card start-card">
          <h2>Candidate Details</h2>
          <label className="field-label" htmlFor="candidate-name">Full Name</label>
          <input
            id="candidate-name"
            className="text-input"
            type="text"
            placeholder="Enter your name as on the admit card"
            value={name}
            onChange={(e) => {
              setName(e.target.value)
              setError('')
            }}
            onKeyDown={(e) => e.key === 'Enter' && handleStart()}
          />
          <label className="checkbox-row">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => {
                setAgreed(e.target.checked)
                setError('')
              }}
            />
            <span>
              I have read and understood all the instructions and I am ready to
              begin the test.
            </span>
          </label>
          {error && <p className="form-error">{error}</p>}
          <button className="primary-btn start-btn" onClick={handleStart}>
            I am Ready to Begin <span aria-hidden="true">→</span>
          </button>
        </section>
      </main>

      <footer className="landing-footer">
        This is a practice application and is not affiliated with RRB or TCS iON.
      </footer>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Exam screen                                                         */
/* ------------------------------------------------------------------ */

function ExamScreen({ exam, candidate, examId, dayId, startAtId, resumeSession, onProgress, onFinish }) {
  const [answers, setAnswers] = useState(resumeSession?.answers || {})
  const [marked, setMarked] = useState(resumeSession?.marked || [])
  const [visited, setVisited] = useState(resumeSession?.visited || [startAtId])
  const [currentId, setCurrentId] = useState(resumeSession?.currentId || startAtId)
  const [section, setSection] = useState(
    () =>
      resumeSession?.section ||
      exam.questions.find((q) => q.id === startAtId)?.section ||
      exam.sections[0].id,
  )
  const [secondsLeft, setSecondsLeft] = useState(
    resumeSession?.secondsLeft ?? exam.durationSeconds,
  )
  const [sectionTimes, setSectionTimes] = useState(() =>
    resumeSession?.sectionTimes ||
    (exam.sectionTimeLimit
      ? Object.fromEntries(exam.sections.map((s) => [s.id, exam.sectionTimeLimit]))
      : {}),
  )
  const [sectionNotice, setSectionNotice] = useState('')
  const [showSubmit, setShowSubmit] = useState(false)
  const [showInstructions, setShowInstructions] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const [solutionOpen, setSolutionOpen] = useState(false)
  const submittedRef = useRef(false)

  const currentQuestion = questionById(currentId, exam.questions)
  const visual = getVisual(exam, currentId)
  const directions = getDirections(exam, currentQuestion)
  const questionText = directions ? questionTextWithoutDirections(currentQuestion.text) : currentQuestion.text
  const currentTopic = getTopicOfQuestion(currentQuestion, exam)

  const sectionList = questionsInSection(section, exam.questions)
  const currentNumberInSection = sectionList.findIndex((q) => q.id === currentId) + 1

  const stats = useMemo(() => {
    let answered = 0
    let notAnswered = 0
    let markedCount = 0
    let notVisited = 0
    exam.questions.forEach((q) => {
      const s = getStatus(q, answers, marked, visited)
      if (s === 'answered' || s === 'answered-marked') answered++
      if (s === 'not-answered') notAnswered++
      if (s === 'marked' || s === 'answered-marked') markedCount++
      if (s === 'not-visited') notVisited++
    })
    return { answered, notAnswered, markedCount, notVisited }
  }, [answers, marked, visited, exam.questions])

  const sectionCounts = { answered: 0, notAnswered: 0, marked: 0, answeredMarked: 0, notVisited: 0 }
  sectionList.forEach((q) => {
    const status = getStatus(q, answers, marked, visited)
    if (status === 'answered') sectionCounts.answered++
    else if (status === 'not-answered') sectionCounts.notAnswered++
    else if (status === 'marked') sectionCounts.marked++
    else if (status === 'answered-marked') sectionCounts.answeredMarked++
    else sectionCounts.notVisited++
  })

  const answeredCount = Object.entries(answers).filter(([id, value]) => {
    const question = exam.questions.find((q) => q.id === Number(id))
    return value !== undefined && !(question?.type === 'tita' && String(value).trim() === '')
  }).length

  useEffect(() => {
    onProgress?.({
      answered: answeredCount,
      total: exam.questions.length,
      elapsed: exam.durationSeconds - secondsLeft,
      session: {
        kind: exam.isTopicQuiz ? 'topic' : 'full',
        examId,
        dayId,
        candidate,
        topicName: exam.topicName || null,
        answers,
        marked,
        visited,
        currentId,
        section,
        secondsLeft,
        sectionTimes,
        answered: answeredCount,
      },
    })
  }, [
    answeredCount,
    secondsLeft,
    exam,
    exam.durationSeconds,
    examId,
    dayId,
    candidate,
    answers,
    marked,
    visited,
    currentId,
    section,
    sectionTimes,
    onProgress,
  ])

  const finish = useCallback(() => {
    if (submittedRef.current) return
    submittedRef.current = true
    onFinish({
      answers,
      marked,
      timeTaken: exam.durationSeconds - secondsLeft,
    })
  }, [answers, marked, secondsLeft, onFinish])

  useEffect(() => {
    if (isPaused) return undefined
    const timer = window.setInterval(() => {
      setSecondsLeft((s) => Math.max(0, s - 1))
      if (exam.sectionTimeLimit) {
        setSectionTimes((prev) => ({
          ...prev,
          [section]: Math.max(0, (prev[section] ?? exam.sectionTimeLimit) - 1),
        }))
      }
    }, 1000)
    return () => window.clearInterval(timer)
  }, [exam, section, isPaused])

  useEffect(() => {
    if (secondsLeft === 0) finish()
  }, [secondsLeft, finish])

  useEffect(() => {
    if (!exam.sectionTimeLimit || (sectionTimes[section] ?? exam.sectionTimeLimit) > 0) return
    const index = exam.sections.findIndex((s) => s.id === section)
    const nextSection = exam.sections[index + 1]
    if (!nextSection) {
      finish()
      return
    }
    const first = questionsInSection(nextSection.id, exam.questions)[0]
    if (first) {
      setCurrentId(first.id)
      setSection(nextSection.id)
      setVisited((prev) => (prev.includes(first.id) ? prev : [...prev, first.id]))
    }
    setSectionNotice(`Time for "${exam.sections[index].name}" is over. You are now in ${nextSection.name}.`)
  }, [sectionTimes, section, exam, finish])

  const goTo = (id) => {
    const q = questionById(id, exam.questions)
    if (!q) return
    if (
      exam.sectionTimeLimit &&
      q.section !== section &&
      (sectionTimes[q.section] ?? exam.sectionTimeLimit) <= 0
    ) {
      setSectionNotice(`The time for "${exam.sections.find((s) => s.id === q.section)?.name}" has ended.`)
      return
    }
    setSectionNotice('')
    setCurrentId(id)
    setSection(q.section)
    setVisited((prev) => (prev.includes(id) ? prev : [...prev, id]))
  }

  const nextQuestion = useCallback(() => {
    const idx = exam.questions.findIndex((q) => q.id === currentId)
    if (idx < exam.questions.length - 1) goTo(exam.questions[idx + 1].id)
  }, [currentId])

  const previousQuestion = useCallback(() => {
    const idx = exam.questions.findIndex((q) => q.id === currentId)
    if (idx > 0) goTo(exam.questions[idx - 1].id)
  }, [currentId])

  useEffect(() => {
    const handler = (e) => {
      if (showSubmit || showInstructions) return
      const tag = e.target?.tagName
      if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return
      if (e.key === 'ArrowRight') nextQuestion()
      if (e.key === 'ArrowLeft') previousQuestion()
      if (e.key.toLowerCase() === 'p') setIsPaused((v) => !v)
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [nextQuestion, previousQuestion, showSubmit, showInstructions])

  const selectOption = (optionIndex) => {
    setAnswers((prev) => ({ ...prev, [currentId]: optionIndex }))
  }

  const clearResponse = () => {
    setAnswers((prev) => {
      const next = { ...prev }
      delete next[currentId]
      return next
    })
  }

  const markForReviewAndNext = () => {
    setMarked((prev) =>
      prev.includes(currentId) ? prev : [...prev, currentId],
    )
    nextQuestion()
  }

  const switchSection = (sectionId) => {
    const first = questionsInSection(sectionId, exam.questions)[0]
    if (first) goTo(first.id)
  }

  const resetTimer = () => {
    setSecondsLeft(exam.durationSeconds)
    if (exam.sectionTimeLimit) {
      setSectionTimes(
        Object.fromEntries(exam.sections.map((s) => [s.id, exam.sectionTimeLimit])),
      )
    }
    setIsPaused(false)
    setSectionNotice(`Timer reset to ${formatTime(exam.durationSeconds)}. Your answers were kept.`)
  }

  const timeWarning = secondsLeft <= 300

  return (
    <div className="exam-screen">
      <header className="exam-header">
        <div className="exam-header-left">
          <img src={logo} alt="Track Mock Logo" className="brand-logo small" />
          <div className="exam-title-block">
            <strong>
              {exam.isTopicQuiz
                ? `Topic Practice — ${exam.topicName}`
                : `${exam.name} — Mock Test${exam.activeDay ? ` · ${exam.activeDay.label}` : ''}`}
            </strong>
            <span>Candidate: {candidate}</span>
          </div>
        </div>
        <div className="exam-header-right">
          {exam.sectionTimeLimit && (
            <div className={`timer section-timer ${isPaused ? 'timer-paused' : ''}`}>
              <span className="timer-label">{isPaused ? 'Section paused' : 'Section'}</span>
              <strong>{formatTime(sectionTimes[section] ?? exam.sectionTimeLimit)}</strong>
            </div>
          )}
          <div className={`timer ${timeWarning && !isPaused ? 'timer-warning' : ''} ${isPaused ? 'timer-paused' : ''}`}>
            <ClockIcon />
            <span className="timer-label">{isPaused ? 'Paused' : 'Time Left'}</span>
            <strong>{formatTime(secondsLeft)}</strong>
          </div>
          <div className="timer pace-timer" title="Average time spent per answered question">
            <span className="timer-label">Avg / Q</span>
            <strong>
              {answeredCount
                ? formatTime(Math.round((exam.durationSeconds - secondsLeft) / answeredCount))
                : '—'}
            </strong>
          </div>
          <button
            className={`pause-btn ${isPaused ? 'resume' : ''}`}
            onClick={() => setIsPaused((v) => !v)}
            title="Shortcut: P"
          >
            {isPaused ? '▶ Resume' : '⏸ Stop Timer'}
          </button>
          <button
            className="header-btn"
            onClick={resetTimer}
            title="Reset the countdown to the full duration; answers are kept"
          >
            ↺ Reset Timer
          </button>
          <button
            className="header-btn"
            onClick={() => setShowInstructions((v) => !v)}
          >
            Instructions
          </button>
          <button className="submit-header-btn" onClick={() => setShowSubmit(true)}>
            Submit
          </button>
        </div>
      </header>

      {isPaused && (
        <div className="paused-banner" role="status">
          ⏸ Timer stopped — take your time. Press <kbd>P</kbd> or click <b>Resume</b> in the
          header to continue. This is only available in practice mode.
        </div>
      )}

      <div className="exam-body">
        <main className="question-panel">
          <div className="section-tabs">
            {exam.sections.map((s) => (
              <button
                key={s.id}
                className={`section-tab ${section === s.id ? 'active' : ''}`}
                onClick={() => switchSection(s.id)}
              >
                {s.name}
              </button>
            ))}
          </div>

          {sectionNotice && (
            <div className="section-notice" role="status">⏱ {sectionNotice}</div>
          )}

          <div className="question-content">
            <div className="question-meta">
              <div className="question-meta-left">
                <div>
                  <span className="question-no">Question No. {currentNumberInSection}</span>
                  <span className="question-of"> / {sectionList.length}</span>
                </div>
                {currentTopic && (
                  <span className="question-topic" title="Topic covered in this paper">
                    Topic: {currentTopic}
                  </span>
                )}
              </div>
              <div className="question-meta-actions">
                <LensButton text={currentQuestion.text} />
                <div className="marks-meta">
                  <span className="marks-positive">+{exam.marksPerQuestion}</span>
                  <span className={currentQuestion.type === 'tita' ? 'marks-tita' : 'marks-negative'}>
                    {currentQuestion.type === 'tita' ? 'No negative' : `−${exam.negativeLabel}`}
                  </span>
                </div>
              </div>
            </div>

            {currentQuestion.passageId && exam.passages[currentQuestion.passageId] && (
              <div className="passage-box">
                <div className="passage-head">
                  <span className="passage-icon">📖</span>
                  <strong>{exam.passages[currentQuestion.passageId].title}</strong>
                  <span className="passage-tag">Read the passage and answer the questions</span>
                </div>
                <p>{exam.passages[currentQuestion.passageId].text}</p>
              </div>
            )}

            {directions && <div className="directions-box">{directions}</div>}

            {visual && <Visual spec={visual} />}

            <p className="question-text">{questionText}</p>

            <div className={`solution-card ${solutionOpen ? 'open' : ''}`}>
              <div className="solution-head">
                <span className="solution-bolt" aria-hidden="true">⚡</span>
                <span className="solution-title">Explanation</span>
                <button
                  type="button"
                  className="solution-toggle"
                  aria-expanded={solutionOpen}
                  aria-controls="solution-body"
                  onClick={() => setSolutionOpen((value) => !value)}
                >
                  {solutionOpen ? 'Hide Solution' : 'Show Solution'}
                  <span className="solution-chevron" aria-hidden="true">▾</span>
                </button>
              </div>
              <div className="solution-body" id="solution-body" role="region" aria-label="Explanation">
                <div className="solution-inner">
                  <div className="solution-content">
                    <div className="explanation-label">Calculation</div>
                    {currentQuestion.steps ? (
                      currentQuestion.steps.map((step, index) => (
                        <div className="solution-step" key={index}>
                          <span className="step-number">{index + 1}</span>
                          <div className="step-body">
                            {typeof step === 'string' ? (
                              <p className="step-text">{step}</p>
                            ) : (
                              <>
                                {step.title && <p className="step-heading">{step.title}:</p>}
                                {step.text && <p className="step-text">{step.text}</p>}
                                {step.math && <p className="step-math">{step.math}</p>}
                              </>
                            )}
                          </div>
                        </div>
                      ))
                    ) : explanationLines(currentQuestion.explanation).length === 0 ? (
                      <p className="solution-explanation">No explanation available.</p>
                    ) : (
                      explanationLines(currentQuestion.explanation).map((line, index) => (
                        <p
                          key={index}
                          className={`solution-explanation ${/=/.test(line) ? 'explanation-math' : ''}`}
                        >
                          {line}
                        </p>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </div>

            {currentQuestion.type === 'tita' ? (
              <div className="tita-box">
                <label htmlFor="tita-answer">Enter your answer (numeric)</label>
                <input
                  id="tita-answer"
                  className="tita-input"
                  type="number"
                  step="any"
                  inputMode="decimal"
                  placeholder="Type your answer"
                  value={answers[currentId] ?? ''}
                  onChange={(e) =>
                    setAnswers((prev) => ({ ...prev, [currentId]: e.target.value }))
                  }
                />
                <span className="tita-hint">TITA questions have no negative marking.</span>
              </div>
            ) : (
              <div className="options-list" role="radiogroup" aria-label="Answer options">
                {currentQuestion.options.map((option, index) => {
                  const selected = answers[currentId] === index
                  return (
                    <button
                      key={index}
                      className={`option-row ${selected ? 'selected' : ''}`}
                      onClick={() => selectOption(index)}
                      role="radio"
                      aria-checked={selected}
                    >
                      <span className="option-label">{OPTION_LABELS[index]}</span>
                      <span className="option-text">{option}</span>
                      <span className={`radio-dot ${selected ? 'checked' : ''}`} />
                    </button>
                  )
                })}
              </div>
            )}

            <div className="question-actions">
              <button className="action-btn ghost" onClick={clearResponse}>
                Clear Response
              </button>
              <div className="action-right">
                <button className="action-btn outline" onClick={markForReviewAndNext}>
                  Mark for Review &amp; Next
                </button>
                <button className="action-btn primary" onClick={nextQuestion}>
                  Save &amp; Next <span aria-hidden="true">→</span>
                </button>
              </div>
            </div>

            <div className="nav-hint">
              Use <kbd>←</kbd> <kbd>→</kbd> keys to move between questions.
            </div>
          </div>
        </main>

        <aside className="palette-panel">
          <div className="palette-header">
            <h3>{exam.sections.find((s) => s.id === section)?.name}</h3>
            <p>Choose a Question</p>
          </div>

          <div className="legend-grid">
            <div className="legend-item">
              <span className="legend-shape answered">{sectionCounts.answered}</span>
              <span>Answered</span>
            </div>
            <div className="legend-item">
              <span className="legend-shape not-answered">{sectionCounts.notAnswered}</span>
              <span>Not Answered</span>
            </div>
            <div className="legend-item">
              <span className="legend-shape marked">{sectionCounts.marked}</span>
              <span>Marked for Review</span>
            </div>
            <div className="legend-item">
              <span className="legend-shape answered-marked">
                {sectionCounts.answeredMarked}<span className="legend-tick">✓</span>
              </span>
              <span>Answered &amp; Marked</span>
            </div>
            <div className="legend-item">
              <span className="legend-shape not-visited">{sectionCounts.notVisited}</span>
              <span>Not Visited</span>
            </div>
          </div>

          <div className="palette-grid">
            {sectionList.map((q, index) => {
              const status = getStatus(q, answers, marked, visited)
              return (
                <button
                  key={q.id}
                  className={`palette-btn ${status} ${currentId === q.id ? 'current' : ''}`}
                  aria-current={currentId === q.id ? 'true' : undefined}
                  onClick={() => goTo(q.id)}
                  title={`Question ${index + 1} — ${status.replace('-', ' ')}`}
                >
                  {index + 1}
                  {status === 'answered-marked' && (
                    <span className="palette-tick">✓</span>
                  )}
                </button>
              )
            })}
          </div>

          <div className="palette-stats">
            <div className="stat-line">
              <span>Answered</span>
              <strong className="text-green">{stats.answered}</strong>
            </div>
            <div className="stat-line">
              <span>Not Answered</span>
              <strong className="text-red">{stats.notAnswered}</strong>
            </div>
            <div className="stat-line">
              <span>Marked for Review</span>
              <strong className="text-purple">{stats.markedCount}</strong>
            </div>
            <div className="stat-line">
              <span>Not Visited</span>
              <strong className="text-grey">{stats.notVisited}</strong>
            </div>
          </div>

          <button className="palette-submit" onClick={() => setShowSubmit(true)}>
            Submit Test
          </button>
        </aside>
      </div>

      {showInstructions && (
        <div className="drawer-overlay" onClick={() => setShowInstructions(false)}>
          <div className="instructions-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-header">
              <h3>General Instructions</h3>
              <button className="icon-btn" onClick={() => setShowInstructions(false)}>✕</button>
            </div>
            <ol>
              <li>
                Each question carries {exam.marksPerQuestion} mark; {exam.negativeLabel} mark is
                deducted for a wrong answer
                {exam.id === 'cat' ? ' (MCQs only — TITA has no negative marking).' : '.'}
              </li>
              {exam.sectionTimeLimit && (
                <li>Each section has {exam.sectionTimeLimit / 60} minutes and advances automatically.</li>
              )}
              <li>English RC questions share a passage displayed above the question; answer only from the passage.</li>
              <li>Answered questions appear green, not answered appear red in the palette.</li>
              <li>Questions marked for review appear purple.</li>
              <li>Use "Clear Response" to deselect your chosen option.</li>
              <li>The timer runs continuously and the test submits automatically at zero. Reset Timer restores the full duration without clearing answers.</li>
            </ol>
            <h4 className="drawer-subhead">Syllabus Coverage</h4>
            <div className="drawer-syllabus">
              {exam.sections.map((s) => (
                <div key={s.id} className="drawer-syllabus-group">
                  <strong>{s.name}</strong>
                  <div className="topic-chips">
                    {s.topics.map((topic) => (
                      <span className="topic-chip" key={topic}>{topic}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {showSubmit && (
        <SubmitModal
          exam={exam}
          stats={stats}
          onCancel={() => setShowSubmit(false)}
          onConfirm={finish}
        />
      )}
    </div>
  )
}

function SubmitModal({ exam, stats, onCancel, onConfirm }) {
  return (
    <div className="modal-overlay">
      <div className="modal-card" role="dialog" aria-modal="true">
        <div className="modal-icon">!</div>
        <h2>Submit your test?</h2>
        <p>
          Once submitted, you will not be able to change any answers. Please
          review the summary below before you continue.
        </p>
        <div className="modal-summary">
          <div><span>Total Questions</span><strong>{exam.questions.length}</strong></div>
          <div><span>Answered</span><strong className="text-green">{stats.answered}</strong></div>
          <div><span>Not Answered</span><strong className="text-red">{stats.notAnswered}</strong></div>
          <div><span>Marked for Review</span><strong className="text-purple">{stats.markedCount}</strong></div>
          <div><span>Not Visited</span><strong className="text-grey">{stats.notVisited}</strong></div>
        </div>
        <div className="modal-actions">
          <button className="action-btn outline" onClick={onCancel}>
            Back to Test
          </button>
          <button className="action-btn primary" onClick={onConfirm}>
            Yes, Submit Test
          </button>
        </div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Result screen                                                       */
/* ------------------------------------------------------------------ */

function ResultScreen({ exam, candidate, result, timeTaken, viewedDate, onRetake }) {
  const [filter, setFilter] = useState('all')
  const [expanded, setExpanded] = useState(null)
  const summaryOnly = !!result.summaryOnly

  const filters = [
    { id: 'all', label: 'All Questions' },
    { id: 'correct', label: 'Correct' },
    { id: 'incorrect', label: 'Incorrect' },
    { id: 'skipped', label: 'Skipped' },
    { id: 'marked', label: 'Marked' },
  ]

  const visible = result.details.filter((d) => {
    if (filter === 'all') return true
    if (filter === 'marked') return d.marked
    return d.status === filter
  })

  const percentage = Math.round((result.score / result.maxScore) * 100)
  const message =
    percentage >= 75
      ? 'Excellent performance! You are well on track for the exam.'
      : percentage >= 50
        ? 'Good effort. Review the solutions to strengthen your weak areas.'
        : 'Keep practising. Go through the explanations and try again.'

  return (
    <div className="result-screen">
      <header className="result-header">
        <div className="brand">
          <img src={logo} alt="Track Mock Logo" className="brand-logo" />
          <span className="brand-divider" />
          <span className="brand-text">Result</span>
        </div>
        <button className="header-btn light" onClick={onRetake}>← Back to Instructions</button>
      </header>

      <main className="result-main">
        <section className="score-hero">
          <div className="score-left">
            <p className="eyebrow light">Test Completed</p>
            <h1>Well done, {candidate}!</h1>
            <p className="score-message">{message}</p>
            <div className="score-meta">
              <span>Time taken: {formatTime(timeTaken)}</span>
              <span>
                {exam.isTopicQuiz
                  ? `Topic practice: ${exam.topicName} · ${exam.questions.length} questions`
                  : `${exam.questions.length} questions · ${exam.sections.length} sections`}
                {!exam.isTopicQuiz && exam.activeDay ? ` · ${exam.activeDay.label}` : ''}
              </span>
              <span>Medium: English only</span>
              {viewedDate && <span>Saved attempt: {new Date(viewedDate).toLocaleString()}</span>}
              <span>
                {exam.showSelectionProcess
                  ? 'Score shown is raw; actual scores are normalised across shifts.'
                  : 'This is a practice score; no normalisation applies.'}
              </span>
            </div>
          </div>
          <div className="score-circle">
            <div className="score-value">{formatScore(result.score)}</div>
            <div className="score-max">out of {result.maxScore}</div>
            <div className="score-percent">{percentage}%</div>
          </div>
        </section>

        <section className="stat-cards">
          <div className="stat-card correct">
            <span className="stat-number">{result.correct}</span>
            <span className="stat-caption">Correct Answers</span>
          </div>
          <div className="stat-card incorrect">
            <span className="stat-number">{result.incorrect}</span>
            <span className="stat-caption">Incorrect Answers</span>
          </div>
          <div className="stat-card skipped">
            <span className="stat-number">{result.skipped}</span>
            <span className="stat-caption">Skipped</span>
          </div>
          <div className="stat-card accuracy">
            <span className="stat-number">{result.accuracy}%</span>
            <span className="stat-caption">Accuracy</span>
          </div>
        </section>

        <section className="section-card">
          <h2>Section-wise Performance</h2>
          {summaryOnly ? (
            <p className="pattern-note">Section-wise details were not saved for this attempt.</p>
          ) : (
            <div className="performance-table">
              <div className="perf-head">
                <span>Section</span>
                <span>Correct</span>
                <span>Incorrect</span>
                <span>Skipped</span>
                <span>Score</span>
              </div>
              {result.sections.map((s) => (
                <div className="perf-row" key={s.id}>
                  <span className="perf-name">{s.name}</span>
                  <span className="text-green">{s.correct}</span>
                  <span className="text-red">{s.incorrect}</span>
                  <span className="text-grey">{s.skipped}</span>
                  <span className="perf-score">
                    {formatScore(s.score)}/{s.max}
                    <span className="perf-bar">
                      <span style={{ width: `${Math.max(0, (s.score / s.max) * 100)}%` }} />
                    </span>
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="section-card">
          {summaryOnly && (
            <>
              <h2>Answer Review</h2>
              <p className="pattern-note">
                Question-by-question answers were not saved for this older attempt. Retake the
                paper to get a full review with explanations.
              </p>
            </>
          )}
          {!summaryOnly && (
          <>
          <div className="review-header">
            <h2>Answer Review</h2>
            <div className="filter-tabs">
              {filters.map((f) => (
                <button
                  key={f.id}
                  className={`filter-tab ${filter === f.id ? 'active' : ''}`}
                  onClick={() => setFilter(f.id)}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="review-list">
            {visible.length === 0 && (
              <p className="empty-state">No questions in this category.</p>
            )}
            {visible.map((d) => {
              const isOpen = expanded === d.id
              const statusLabel =
                d.status === 'correct'
                  ? 'Correct'
                  : d.status === 'incorrect'
                    ? 'Incorrect'
                    : 'Skipped'
              return (
                <div className={`review-item ${d.status}`} key={d.id}>
                  <button
                    className="review-question-row"
                    onClick={() => setExpanded(isOpen ? null : d.id)}
                  >
                    <span className="review-num">Q{d.id}</span>
                    <span className="review-text">{d.text}</span>
                    <span className={`status-badge ${d.status}`}>{statusLabel}</span>
                    <span className="chevron">{isOpen ? '▴' : '▾'}</span>
                  </button>
                  {isOpen && (
                    <div className="review-detail">
                      <div className="review-lens"><LensButton text={d.text} /></div>
                      {getVisual(exam, d.id) && <Visual spec={getVisual(exam, d.id)} />}
                      {d.passageId && exam.passages[d.passageId] && (
                        <div className="review-passage">
                          <strong>{exam.passages[d.passageId].title}</strong>
                          <p>{exam.passages[d.passageId].text}</p>
                        </div>
                      )}
                      {d.type === 'tita' ? (
                        <div className="answer-comparison">
                          <div>
                            <span className="detail-label">Your Answer</span>
                            <span className={d.status === 'correct' ? 'text-green' : 'text-red'}>
                              {d.given === undefined || String(d.given).trim() === ''
                                ? 'Not attempted'
                                : d.given}
                            </span>
                          </div>
                          <div>
                            <span className="detail-label">Correct Answer</span>
                            <span className="text-green">{d.answer}</span>
                          </div>
                        </div>
                      ) : (
                        <div className="review-options">
                          {d.options.map((option, index) => {
                            const isCorrect = index === d.answer
                            const isChosen = d.given === index
                            return (
                              <div
                                key={index}
                                className={`option-row ${isCorrect ? 'is-correct' : ''} ${isChosen && !isCorrect ? 'is-incorrect' : ''}`}
                              >
                                <span className="option-label">{OPTION_LABELS[index]}</span>
                                <span className="option-text">{option}</span>
                                {isCorrect && <span className="option-state-tag correct">Correct</span>}
                                {isChosen && !isCorrect && <span className="option-state-tag incorrect">Your answer</span>}
                              </div>
                            )
                          })}
                        </div>
                      )}
                      <div className="explanation">
                        <strong>Explanation:</strong> {d.explanation}
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
          </>
          )}
        </section>

        <div className="result-footer">
          <button className="primary-btn" onClick={onRetake}>
            Take the Test Again
          </button>
        </div>
      </main>
    </div>
  )
}

function ProgressDrawer({ progress, exam, onOpenAttempt, onClose }) {
  const summary = summarizeProgress(progress, exam.id, exam.activeDay?.id || null)
  const attemptKey = (a) => a.kind === 'topic'
    ? `${a.examId}|topic|${a.topic || a.label || ''}`
    : `${a.examId}|${a.dayId || a.label || 'full'}`
  const attempts = [...progress.attempts]
    .reverse()
    .filter((a, index, list) => list.findIndex((b) => attemptKey(b) === attemptKey(a)) === index)
    .slice(0, 10)

  return (
    <div className="drawer-overlay" onClick={onClose}>
      <div className="instructions-drawer progress-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <h3>Saved Progress</h3>
          <button className="icon-btn" onClick={onClose}>✕</button>
        </div>
        <p className="pattern-note">Your {exam.activeDay?.label || exam.name} results, saved on this device.</p>
        <div className="progress-summary">
          <div><strong>{summary.examTests}</strong><span>Tests taken</span></div>
          <div><strong>{formatScore(summary.best)}</strong><span>Best score</span></div>
          <div><strong>{summary.accuracy}%</strong><span>Avg accuracy</span></div>
        </div>
        <h4 className="drawer-subhead">Your Latest Attempts</h4>
        <p className="pattern-note">One result per paper — tap to reopen its full report.</p>
        {attempts.length === 0 && <p className="pattern-note">No tests taken yet.</p>}
        <div className="attempt-list">
          {attempts.map((a) => (
            <button
              type="button"
              className="attempt-row"
              key={a.id}
              onClick={() => onOpenAttempt(a)}
              title={a.answers ? 'View this attempt result' : 'View saved result summary'}
            >
              <div>
                <strong>{a.label || a.topic || 'Practice test'}</strong>
                <span>{new Date(a.date).toLocaleString()}</span>
              </div>
              <div>
                <strong>{formatScore(a.score)}/{a.maxScore}</strong>
                <span>{a.accuracy}% accuracy · {a.kind === 'topic' ? 'Topic quiz' : 'Full paper'}</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

function HeaderSelect({ label, value, options, onChange }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    if (!open) return undefined
    const close = (event) => {
      if (!ref.current?.contains(event.target)) setOpen(false)
    }
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [open])

  const current = options.find((option) => option.value === value) || options[0]

  return (
    <div className={`header-select ${open ? 'open' : ''}`} ref={ref}>
      <span className="header-select-label">{label}</span>
      <button
        type="button"
        className="header-select-btn"
        onClick={() => setOpen((wasOpen) => !wasOpen)}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span className="header-select-value">{current?.label}</span>
        {current?.meta && <span className="header-select-meta">{current.meta}</span>}
        <span className="header-select-chevron" aria-hidden="true">▾</span>
      </button>
      {open && (
        <div className="header-select-menu" role="listbox" aria-label={label}>
          {options.map((option) => (
            <button
              key={option.value}
              type="button"
              role="option"
              aria-selected={option.value === value}
              className={option.value === value ? 'selected' : ''}
              disabled={option.disabled}
              onClick={() => {
                setOpen(false)
                if (!option.disabled && option.value !== value) onChange(option.value)
              }}
            >
              <span className="header-option-main">
                <strong>{option.label}</strong>
                {option.sub && <small>{option.sub}</small>}
              </span>
              <span className="header-option-meta">{option.meta}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

function LensButton({ text }) {
  const query = encodeURIComponent(text)
  return (
    <a
      className="lens-btn"
      href={`https://www.google.com/search?q=${query}&udm=50`}
      target="_blank"
      rel="noopener noreferrer"
      title="Open in Google AI Mode"
      aria-label="Open in Google AI Mode"
    >
      <LensIcon /> <span>Google AI Mode</span>
    </a>
  )
}

function LensIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 9V5a1 1 0 0 1 1-1h4" stroke="#4285f4" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M15 4h4a1 1 0 0 1 1 1v4" stroke="#34a853" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M20 15v4a1 1 0 0 1-1 1h-4" stroke="#fbbc05" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M9 20H5a1 1 0 0 1-1-1v-4" stroke="#ea4335" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="12" cy="12" r="3.2" fill="#4285f4" />
      <circle cx="12" cy="12" r="1.3" fill="#fff" />
    </svg>
  )
}

function ClockIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  )
}
