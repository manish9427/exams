import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { EXAMS, DEFAULT_EXAM_ID, DEFAULT_DAY_ID, getExam } from './data/exams.js'
import { getQuestionsForTopic, getTopicCounts } from './data/topics.js'
import { getTrickGroups } from './data/tricks.js'
import { getSolveTrick } from './data/questionTricks.js'
import { getCurrentWeek, getPlan } from './data/planner.js'
import { getVisual } from './data/visuals.js'
import Visual from './components/Visual.jsx'
import {
  exportProgress,
  importProgress,
  loadProgress,
  saveProgress,
  summarizeProgress,
} from './lib/progress.js'

const OPTION_LABELS = ['A', 'B', 'C', 'D']

const questionById = (id, questions) => questions.find((q) => q.id === id)
const questionsInSection = (sectionId, questions) => questions.filter((q) => q.section === sectionId)

function formatScore(value) {
  return Number.isInteger(value) ? String(value) : value.toFixed(2)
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

export default function App() {
  const initialProgress = useMemo(() => loadProgress(), [])
  const [progress, setProgress] = useState(initialProgress)
  const [examId, setExamId] = useState(initialProgress.examId || DEFAULT_EXAM_ID)
  const [dayId, setDayId] = useState(initialProgress.dayId || DEFAULT_DAY_ID)
  const exam = useMemo(() => getExam(examId, dayId), [examId, dayId])
  const examConfig = EXAMS.find((item) => item.id === examId)
  const [screen, setScreen] = useState('instructions')
  const [candidate, setCandidate] = useState('')
  const [language, setLanguage] = useState(initialProgress.language || 'en')
  const [examData, setExamData] = useState(null)
  const [quizExam, setQuizExam] = useState(null)
  const [showProgress, setShowProgress] = useState(false)

  const activeExam = quizExam || exam

  const result = useMemo(
    () => (examData ? evaluate(examData.answers, examData.marked, activeExam) : null),
    [examData, activeExam],
  )

  useEffect(() => saveProgress(progress), [progress])
  useEffect(() => {
    setProgress((prev) => ({ ...prev, examId, dayId, language }))
  }, [examId, dayId, language])

  const selectExam = (id) => {
    const next = getExam(id)
    setExamId(next.id)
    if (next.days) setDayId(next.days[next.days.length - 1].id)
    setLanguage(next.languages[0].code)
    setQuizExam(null)
    setExamData(null)
    setScreen('instructions')
  }

  const startExam = (name) => {
    setQuizExam(null)
    setCandidate(name)
    setExamData(null)
    setScreen('exam')
  }

  const startTopicQuiz = (topic, name) => {
    const questions = getQuestionsForTopic(exam, topic, 10)
    if (!questions.length) return
    const sections = exam.sections.filter((s) => questions.some((q) => q.section === s.id))
    setQuizExam({
      ...exam,
      questions,
      sections,
      sectionTimeLimit: null,
      durationSeconds: Math.max(600, questions.length * 90),
      isTopicQuiz: true,
      topicName: topic,
    })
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
      date: new Date().toISOString(),
    }
    setProgress((prev) => ({ ...prev, attempts: [...prev.attempts, attempt] }))
    setExamData(data)
    setScreen('result')
  }

  const retake = () => {
    setExamData(null)
    setScreen('instructions')
  }

  return (
    <div className="app-shell">
      <nav className="exam-navbar">
        <div className="navbar-brand">
          <span className="brand-mark small">iON</span>
          <span className="navbar-title">Digital Assessments</span>
        </div>
        <div className="exam-switcher" role="tablist" aria-label="Choose an exam">
          {EXAMS.map((item) => (
            <button
              key={item.id}
              role="tab"
              aria-selected={item.id === exam.id}
              className={`exam-switch-btn ${item.id === exam.id ? 'active' : ''}`}
              onClick={() => selectExam(item.id)}
            >
              <span>{item.shortName}</span>
              <small>{item.tagline}</small>
            </button>
          ))}
        </div>
        {examConfig?.days && (
          <label className="day-selector">
            <span>Practice Day</span>
            <select
              value={dayId}
              onChange={(e) => {
                setDayId(e.target.value)
                setQuizExam(null)
                setExamData(null)
                setScreen('instructions')
              }}
            >
              {examConfig.days.map((day) => (
                <option key={day.id} value={day.id}>
                  {day.label} — {day.subtitle}
                </option>
              ))}
            </select>
          </label>
        )}
        <button className="navbar-progress-btn" onClick={() => setShowProgress(true)}>
          📊 Progress
        </button>
      </nav>

      {screen === 'instructions' && (
        <InstructionsScreen
          exam={exam}
          language={language}
          onLanguageChange={setLanguage}
          onStart={startExam}
          onStartTopic={startTopicQuiz}
          onOpenProgress={() => setShowProgress(true)}
          progress={progress}
        />
      )}
      {screen === 'exam' && (
        <ExamScreen
          exam={activeExam}
          candidate={candidate}
          language={language}
          onFinish={finishExam}
        />
      )}
      {screen === 'result' && result && (
        <ResultScreen
          exam={activeExam}
          candidate={candidate}
          language={language}
          result={result}
          timeTaken={examData.timeTaken}
          onRetake={retake}
        />
      )}
      {showProgress && (
        <ProgressDrawer
          progress={progress}
          exam={exam}
          week={getCurrentWeek(progress.startDate)}
          onClose={() => setShowProgress(false)}
          onExport={() => exportProgress(progress)}
          onImport={async (file) => {
            try {
              const imported = await importProgress(file)
              setProgress(imported)
              setExamId(imported.examId || DEFAULT_EXAM_ID)
              setDayId(imported.dayId || DEFAULT_DAY_ID)
              setLanguage(imported.language || 'en')
            } catch {
              window.alert('That file does not contain valid progress data.')
            }
          }}
          onResetStart={() =>
            setProgress((prev) => ({ ...prev, startDate: new Date().toISOString() }))
          }
        />
      )}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Instructions / landing screen                                       */
/* ------------------------------------------------------------------ */

function InstructionsScreen({
  exam,
  language,
  onLanguageChange,
  onStart,
  onStartTopic,
  onOpenProgress,
  progress,
}) {
  const [name, setName] = useState('')
  const [agreed, setAgreed] = useState(false)
  const [error, setError] = useState('')
  const currentWeek = getCurrentWeek(progress.startDate)
  const [selectedWeek, setSelectedWeek] = useState(currentWeek)
  const plan = getPlan(exam.id)
  const weekPlan = plan[selectedWeek - 1]
  const topics = useMemo(() => getTopicCounts(exam), [exam])
  const trickGroups = getTrickGroups(exam.id)
  const [activeTrick, setActiveTrick] = useState(trickGroups[0]?.topic || '')
  const activeTrickGroup = trickGroups.find((g) => g.topic === activeTrick) || trickGroups[0]
  const summary = summarizeProgress(progress, exam.id, exam.activeDay?.id || null)
  const selectedLanguage = exam.languages.find((l) => l.code === language) || exam.languages[0]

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

  const handleTopicStart = (topic) => {
    const candidateName = validate()
    if (candidateName) onStartTopic(topic, candidateName)
  }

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
            {exam.sections.map((s, i) => (
              <div className="syllabus-card" key={s.id}>
                <div className="syllabus-card-head">
                  <span className="pattern-index">{i + 1}</span>
                  <strong>{s.name}</strong>
                  <span className="pattern-count">
                    {questionsInSection(s.id, exam.questions).length} Q
                  </span>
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
          <h2>
            Weekly Study Plan
            <span className="target-tag">Week {currentWeek} of 4</span>
          </h2>
          <p className="pattern-note">
            Your plan starts from the day you first opened the app. You are currently in
            <b> Week {currentWeek}</b>. Select any week to see its focus topics.
          </p>
          <div className="week-tabs">
            {plan.map((p) => (
              <button
                key={p.week}
                className={`week-tab ${selectedWeek === p.week ? 'active' : ''}`}
                onClick={() => setSelectedWeek(p.week)}
              >
                Week {p.week}
              </button>
            ))}
          </div>
          <div className="week-focus">
            <strong>{weekPlan.title}</strong>
            <div className="topic-chips">
              {weekPlan.topics.map((topic) => (
                <span className="topic-chip" key={topic}>{topic}</span>
              ))}
            </div>
          </div>
        </section>

        <section className="section-card">
          <h2>
            Topic-wise Practice
            <span className="target-tag">10 questions each</span>
          </h2>
          <p className="pattern-note">
            Choose a topic for a quick quiz from the current paper. It uses the usual
            palette, timer and marking scheme.
          </p>
          <div className="topic-quiz-grid">
            {topics.map((topic) => (
              <button
                key={topic.name}
                className="topic-quiz-btn"
                onClick={() => handleTopicStart(topic.name)}
              >
                <strong>{topic.name}</strong>
                <small>{topic.count} question{topic.count === 1 ? '' : 's'} available</small>
              </button>
            ))}
          </div>
        </section>

        <section className="section-card">
          <h2>Short Tricks</h2>
          <p className="pattern-note">
            Quick rules and formulas. The first trick also appears beside each question
            during a test.
          </p>
          <div className="trick-tabs">
            {trickGroups.map((group) => (
              <button
                key={group.topic}
                className={`trick-tab ${activeTrick === group.topic ? 'active' : ''}`}
                onClick={() => setActiveTrick(group.topic)}
              >
                {group.topic}
              </button>
            ))}
          </div>
          {activeTrickGroup && (
            <ul className="trick-list">
              {activeTrickGroup.tips.map((tip) => <li key={tip}>{tip}</li>)}
            </ul>
          )}
        </section>

        <section className="section-card">
          <h2>Save My Progress</h2>
          <div className="mini-stats">
            <div><strong>{summary.totalTests}</strong><span>Tests taken</span></div>
            <div><strong>{summary.best}</strong><span>Best score</span></div>
            <div><strong>{summary.accuracy}%</strong><span>Average accuracy</span></div>
          </div>
          <p className="pattern-note">
            Saved automatically in this browser. Download a JSON backup to keep it safe
            or move to another device.
          </p>
          <button className="action-btn outline" onClick={onOpenProgress}>
            View progress &amp; backup
          </button>
        </section>

        <section className="section-card">
          <h2>Medium of Examination</h2>
          {exam.languages.length === 1 ? (
            <p className="pattern-note">
              The {exam.name} paper is conducted in <b>English only</b>, including all
              Reading Comprehension passages and questions.
            </p>
          ) : (
            <>
              <p className="pattern-note">
                As per the official notification, CBT questions are available in English,
                Hindi and 13 regional Indian languages — Assamese, Bengali, Gujarati,
                Kannada, Konkani, Malayalam, Manipuri, Marathi, Odia, Punjabi, Tamil,
                Telugu and Urdu. Questions are displayed in the language opted <b>and in
                English</b>. No change in the language option is allowed once selected at
                the application stage. Reading Comprehension passages and questions are
                given in English only. This practice test displays the English version
                for all questions.
              </p>
              <label className="field-label" htmlFor="medium-select">Select your medium</label>
              <select
                id="medium-select"
                className="text-input language-select"
                value={language}
                onChange={(e) => onLanguageChange(e.target.value)}
              >
                {exam.languages.map((l) => (
                  <option key={l.code} value={l.code}>
                    {l.name} — {l.native}
                  </option>
                ))}
              </select>
              <p className="language-note">
                Selected medium: <b>{selectedLanguage.name} ({selectedLanguage.native})</b>
                {' · '}English display paired. RC questions are English only.
              </p>
            </>
          )}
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
            {exam.languages.length > 1 && (
              <li>
                Your medium is locked once selected here, as in the real application.
                English is displayed alongside the opted language; RC is English only.
              </li>
            )}
            <li>You may move between questions and sections at any time during the test.</li>
            <li>
              Use <b>Save &amp; Next</b> to store your answer, <b>Clear Response</b> to
              remove it, and <b>Mark for Review &amp; Next</b> to revisit a question later.
            </li>
            <li>The question palette shows the status of every question by colour.</li>
            <li>The test ends automatically when the timer reaches zero. Do not refresh the page.</li>
            <li>
              In practice mode you can <b>stop the timer</b> with the Stop Timer button
              (or the <kbd>P</kbd> key) and resume whenever you are ready. This is not
              allowed in the real exam.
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

function ExamScreen({ exam, candidate, language, onFinish }) {
  const selectedLanguage = exam.languages.find((l) => l.code === language) || exam.languages[0]
  const [answers, setAnswers] = useState({})
  const [marked, setMarked] = useState([])
  const [visited, setVisited] = useState([1])
  const [currentId, setCurrentId] = useState(1)
  const [section, setSection] = useState(exam.sections[0].id)
  const [secondsLeft, setSecondsLeft] = useState(exam.durationSeconds)
  const [sectionTimes, setSectionTimes] = useState(() =>
    exam.sectionTimeLimit
      ? Object.fromEntries(exam.sections.map((s) => [s.id, exam.sectionTimeLimit]))
      : {},
  )
  const [sectionNotice, setSectionNotice] = useState('')
  const [showSubmit, setShowSubmit] = useState(false)
  const [showInstructions, setShowInstructions] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const [solutionOpen, setSolutionOpen] = useState(false)
  const submittedRef = useRef(false)

  const currentQuestion = questionById(currentId, exam.questions)
  const visual = getVisual(exam, currentId)
  const solveTrick = getSolveTrick(currentQuestion)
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
  }, [answers, marked, visited])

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

  const timeWarning = secondsLeft <= 300

  return (
    <div className="exam-screen">
      <header className="exam-header">
        <div className="exam-header-left">
          <span className="brand-mark small">iON</span>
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
          {exam.languages.length > 1 && (
            <span className="medium-pill" title="Medium locked at application stage">
              🌐 {selectedLanguage.name}
            </span>
          )}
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
          <button
            className={`pause-btn ${isPaused ? 'resume' : ''}`}
            onClick={() => setIsPaused((v) => !v)}
            title="Shortcut: P"
          >
            {isPaused ? '▶ Resume' : '⏸ Stop Timer'}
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

          {language !== 'en' && (
            <div className="language-banner">
              <span aria-hidden="true">🌐</span>
              {currentQuestion.passageId
                ? 'English Reading Comprehension is available in English only.'
                : `Medium: ${selectedLanguage.name} (${selectedLanguage.native}) — English version displayed for practice.`}
            </div>
          )}

          {sectionNotice && (
            <div className="section-notice" role="status">⏱ {sectionNotice}</div>
          )}

          <div className="question-content">
            <div className="question-meta">
              <div>
                <span className="question-no">Question No. {currentNumberInSection}</span>
                <span className="question-of"> / {sectionList.length}</span>
              </div>
              <div className="marks-meta">
                <span className="marks-positive">+{exam.marksPerQuestion}</span>
                <span className={currentQuestion.type === 'tita' ? 'marks-tita' : 'marks-negative'}>
                  {currentQuestion.type === 'tita' ? 'No negative' : `−${exam.negativeLabel}`}
                </span>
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

            {visual && <Visual spec={visual} />}

            <p className="question-text">{currentQuestion.text}</p>

            <div className={`solution-card ${solutionOpen ? 'open' : ''}`}>
              <div className="solution-head">
                <span className="solution-bolt" aria-hidden="true">⚡</span>
                <span className="solution-title">Step-by-Step Solution</span>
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
              <div className="solution-body" id="solution-body" role="region" aria-label="Step-by-Step Solution">
                <div className="solution-inner">
                  <div className="solution-content">
                    <ol className="solution-steps">
                      {solveTrick.steps.map((step, i) => <li key={i}>{step}</li>)}
                    </ol>
                    <div className="solution-box formula-box">
                      <strong>Formula / Rule Used</strong>
                      <p>{solveTrick.formula}</p>
                    </div>
                    <div className="solution-box tip-box">
                      <strong>Quick Tip</strong>
                      <p>{solveTrick.quickTip}</p>
                    </div>
                    <div className="solution-box warning-box">
                      <strong>Watch out</strong>
                      <p>{solveTrick.watchOut}</p>
                    </div>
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
            <p>Question Palette</p>
          </div>

          <div className="legend-grid">
            <div className="legend-item">
              <span className="legend-box status-answered" /> Answered
            </div>
            <div className="legend-item">
              <span className="legend-box status-not-answered" /> Not Answered
            </div>
            <div className="legend-item">
              <span className="legend-box status-marked" /> Marked for Review
            </div>
            <div className="legend-item">
              <span className="legend-box status-answered-marked" /> Answered &amp; Marked
            </div>
            <div className="legend-item">
              <span className="legend-box status-not-visited" /> Not Visited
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
              <li>Your medium can be changed from the header; English is always paired with it. English RC is English only.</li>
              <li>English RC questions share a passage displayed above the question; answer only from the passage.</li>
              <li>Answered questions appear green, not answered appear red in the palette.</li>
              <li>Questions marked for review appear purple.</li>
              <li>Use "Clear Response" to deselect your chosen option.</li>
              <li>The timer runs continuously and the test submits automatically at zero.</li>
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

function ResultScreen({ exam, candidate, language, result, timeTaken, onRetake }) {
  const selectedLanguage = exam.languages.find((l) => l.code === language) || exam.languages[0]
  const [filter, setFilter] = useState('all')
  const [expanded, setExpanded] = useState(null)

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
          <span className="brand-mark">iON</span>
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
              <span>
                {exam.languages.length > 1
                  ? `Medium: ${selectedLanguage.name} · English paired`
                  : 'Medium: English only'}
              </span>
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
        </section>

        <section className="section-card">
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

function ProgressDrawer({ progress, exam, week, onClose, onExport, onImport, onResetStart }) {
  const fileRef = useRef(null)
  const summary = summarizeProgress(progress, exam.id, exam.activeDay?.id || null)
  const attempts = [...progress.attempts].reverse().slice(0, 10)

  return (
    <div className="drawer-overlay" onClick={onClose}>
      <div className="instructions-drawer progress-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <h3>Saved Progress</h3>
          <button className="icon-btn" onClick={onClose}>✕</button>
        </div>
        <p className="pattern-note">
          Progress is stored in this browser. You are in Week {week} of your 4-week plan.
        </p>
        <div className="progress-summary">
          <div><strong>{summary.totalTests}</strong><span>Total tests</span></div>
          <div><strong>{summary.examTests}</strong><span>This paper</span></div>
          <div><strong>{summary.best}</strong><span>Best score</span></div>
          <div><strong>{summary.accuracy}%</strong><span>Avg accuracy</span></div>
        </div>
        <h4 className="drawer-subhead">Recent attempts</h4>
        {attempts.length === 0 && <p className="pattern-note">No tests taken yet.</p>}
        <div className="attempt-list">
          {attempts.map((a) => (
            <div className="attempt-row" key={a.id}>
              <div>
                <strong>{a.label || a.topic || 'Practice test'}</strong>
                <span>{new Date(a.date).toLocaleString()}</span>
              </div>
              <div>
                <strong>{formatScore(a.score)}/{a.maxScore}</strong>
                <span>{a.accuracy}% accuracy · {a.kind === 'topic' ? 'Topic quiz' : 'Full paper'}</span>
              </div>
            </div>
          ))}
        </div>
        <h4 className="drawer-subhead">Backup</h4>
        <div className="backup-actions">
          <button className="action-btn primary" onClick={onExport}>Download backup</button>
          <button className="action-btn outline" onClick={() => fileRef.current?.click()}>
            Import backup
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json"
            hidden
            onChange={(e) => {
              const file = e.target.files?.[0]
              if (file) onImport(file)
              e.target.value = ''
            }}
          />
        </div>
        <button className="reset-plan-btn" onClick={onResetStart}>
          Restart my 4-week plan from today
        </button>
      </div>
    </div>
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
