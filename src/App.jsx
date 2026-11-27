import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  SECTIONS,
  PASSAGES,
  LANGUAGES,
  QUESTIONS,
  EXAM_DURATION_SECONDS,
  MARKS_PER_QUESTION,
  NEGATIVE_MARKING,
  NEGATIVE_MARKING_LABEL,
} from './data/questions.js'

const OPTION_LABELS = ['A', 'B', 'C', 'D']

const questionById = (id) => QUESTIONS.find((q) => q.id === id)
const questionsInSection = (sectionId) => QUESTIONS.filter((q) => q.section === sectionId)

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
  const answered = answers[question.id] !== undefined
  const isMarked = marked.includes(question.id)
  const isVisited = visited.includes(question.id)
  if (answered && isMarked) return 'answered-marked'
  if (isMarked) return 'marked'
  if (answered) return 'answered'
  if (isVisited) return 'not-answered'
  return 'not-visited'
}

function evaluate(answers, marked) {
  const details = QUESTIONS.map((q) => {
    const given = answers[q.id]
    const status =
      given === undefined ? 'skipped' : given === q.answer ? 'correct' : 'incorrect'
    return { ...q, given, status, marked: marked.includes(q.id) }
  })
  const correct = details.filter((d) => d.status === 'correct').length
  const incorrect = details.filter((d) => d.status === 'incorrect').length
  const skipped = details.filter((d) => d.status === 'skipped').length
  const attempted = correct + incorrect
  const score = correct * MARKS_PER_QUESTION - incorrect * NEGATIVE_MARKING
  const maxScore = QUESTIONS.length * MARKS_PER_QUESTION
  const accuracy = attempted ? Math.round((correct / attempted) * 100) : 0

  const sections = SECTIONS.map((s) => {
    const list = details.filter((d) => d.section === s.id)
    const c = list.filter((d) => d.status === 'correct').length
    const w = list.filter((d) => d.status === 'incorrect').length
    return {
      ...s,
      total: list.length,
      correct: c,
      incorrect: w,
      skipped: list.length - c - w,
      score: c * MARKS_PER_QUESTION - w * NEGATIVE_MARKING,
      max: list.length * MARKS_PER_QUESTION,
    }
  })

  return { details, correct, incorrect, skipped, attempted, score, maxScore, accuracy, sections }
}

export default function App() {
  const [screen, setScreen] = useState('instructions')
  const [candidate, setCandidate] = useState('')
  const [language, setLanguage] = useState('en')
  const [examData, setExamData] = useState(null)

  const result = useMemo(
    () => (examData ? evaluate(examData.answers, examData.marked) : null),
    [examData],
  )

  const startExam = (name) => {
    setCandidate(name)
    setExamData(null)
    setScreen('exam')
  }

  const finishExam = (data) => {
    setExamData(data)
    setScreen('result')
  }

  const retake = () => {
    setExamData(null)
    setScreen('instructions')
  }

  return (
    <div className="app-shell">
      {screen === 'instructions' && (
        <InstructionsScreen
          language={language}
          onLanguageChange={setLanguage}
          onStart={startExam}
        />
      )}
      {screen === 'exam' && (
        <ExamScreen
          candidate={candidate}
          language={language}
          onFinish={finishExam}
        />
      )}
      {screen === 'result' && result && (
        <ResultScreen
          candidate={candidate}
          language={language}
          result={result}
          timeTaken={examData.timeTaken}
          onRetake={retake}
        />
      )}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Instructions / landing screen                                       */
/* ------------------------------------------------------------------ */

function InstructionsScreen({ language, onLanguageChange, onStart }) {
  const [name, setName] = useState('')
  const [agreed, setAgreed] = useState(false)
  const [error, setError] = useState('')
  const selectedLanguage = LANGUAGES.find((l) => l.code === language) || LANGUAGES[0]

  const handleStart = () => {
    if (!name.trim()) {
      setError('Please enter your name to continue.')
      return
    }
    if (!agreed) {
      setError('Please accept the declaration before starting the test.')
      return
    }
    setError('')
    onStart(name.trim())
  }

  return (
    <div className="landing">
      <header className="landing-header">
        <div className="brand">
          <span className="brand-mark">iON</span>
          <span className="brand-divider" />
          <span className="brand-text">Digital Assessments</span>
        </div>
        <span className="mode-pill">Practice Mode</span>
      </header>

      <main className="landing-main">
        <section className="intro-card">
          <div className="rail-badge">RRB</div>
          <div>
            <p className="eyebrow">Railway Recruitment Board</p>
            <h1>Station Master / NTPC<br />Online Mock Test</h1>
            <p className="intro-sub">
              Based on the official CEN 08/2026 syllabus: 100 questions in 120
              minutes — 60 from Basic Science, Mathematical and Analytical
              Capability, 20 from Logical Capability and 20 from Mental Reasoning.
            </p>
          </div>
        </section>

        <section className="info-grid">
          <div className="info-card">
            <span className="info-label">Composite Duration</span>
            <strong>120 Minutes</strong>
          </div>
          <div className="info-card">
            <span className="info-label">Questions</span>
            <strong>{QUESTIONS.length}</strong>
          </div>
          <div className="info-card">
            <span className="info-label">Maximum Marks</span>
            <strong>{QUESTIONS.length * MARKS_PER_QUESTION}</strong>
          </div>
          <div className="info-card">
            <span className="info-label">Negative Marking</span>
            <strong>1/3 mark</strong>
          </div>
        </section>

        <section className="section-card">
          <h2>
            Syllabus &amp; Exam Pattern
            <span className="target-tag">CEN 08/2026</span>
          </h2>
          <p className="pattern-note">
            Section-wise distribution (60 + 20 + 20 = 100 questions, 1 mark each) is
            indicative and may vary in the actual paper. Topics listed are
            illustrative, not exhaustive.
          </p>
          <div className="syllabus-grid">
            {SECTIONS.map((s, i) => (
              <div className="syllabus-card" key={s.id}>
                <div className="syllabus-card-head">
                  <span className="pattern-index">{i + 1}</span>
                  <strong>{s.name}</strong>
                  <span className="pattern-count">
                    {questionsInSection(s.id).length} Q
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
          <h2>Medium of Examination</h2>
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
          <label className="field-label" htmlFor="medium-select">
            Select your medium
          </label>
          <select
            id="medium-select"
            className="text-input language-select"
            value={language}
            onChange={(e) => onLanguageChange(e.target.value)}
          >
            {LANGUAGES.map((l) => (
              <option key={l.code} value={l.code}>
                {l.name} — {l.native}
              </option>
            ))}
          </select>
          <p className="language-note">
            Selected medium: <b>{selectedLanguage.name} ({selectedLanguage.native})</b>
            {' · '}English display paired. RC questions are English only.
          </p>
        </section>

        <section className="section-card">
          <h2>General Instructions</h2>
          <ol className="instruction-list">
            <li>
              The question paper consists of {SECTIONS.length} sections as shown
              above, with {QUESTIONS.length} questions in total.
            </li>
            <li>
              English RC questions are based on the passage shown above them —
              answer strictly from the passage, not from outside knowledge.
            </li>
            <li>
              The paper has 100 questions for 100 marks and a composite duration of
              120 minutes. The score is normalised across multiple shifts.
            </li>
            <li>
              Each correct answer awards <b>+{MARKS_PER_QUESTION} mark</b>. For every
              incorrect answer, <b>{NEGATIVE_MARKING_LABEL} mark</b> will be deducted.
            </li>
            <li>
              Your medium is locked once selected here, as in the real application.
              English is displayed alongside the opted language; RC is English only.
            </li>
            <li>You may move between questions and sections at any time during the test.</li>
            <li>
              Use <b>Save &amp; Next</b> to store your answer, <b>Clear Response</b> to
              remove it, and <b>Mark for Review &amp; Next</b> to revisit a question later.
            </li>
            <li>The question palette shows the status of every question by colour.</li>
            <li>The test ends automatically when the timer reaches zero. Do not refresh the page.</li>
          </ol>
        </section>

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

function ExamScreen({ candidate, language, onFinish }) {
  const selectedLanguage = LANGUAGES.find((l) => l.code === language) || LANGUAGES[0]
  const [answers, setAnswers] = useState({})
  const [marked, setMarked] = useState([])
  const [visited, setVisited] = useState([1])
  const [currentId, setCurrentId] = useState(1)
  const [section, setSection] = useState(SECTIONS[0].id)
  const [secondsLeft, setSecondsLeft] = useState(EXAM_DURATION_SECONDS)
  const [showSubmit, setShowSubmit] = useState(false)
  const [showInstructions, setShowInstructions] = useState(false)
  const submittedRef = useRef(false)

  const currentQuestion = questionById(currentId)
  const sectionList = questionsInSection(section)
  const currentNumberInSection = sectionList.findIndex((q) => q.id === currentId) + 1

  const stats = useMemo(() => {
    let answered = 0
    let notAnswered = 0
    let markedCount = 0
    let notVisited = 0
    QUESTIONS.forEach((q) => {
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
      timeTaken: EXAM_DURATION_SECONDS - secondsLeft,
    })
  }, [answers, marked, secondsLeft, onFinish])

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSecondsLeft((s) => Math.max(0, s - 1))
    }, 1000)
    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    if (secondsLeft === 0) finish()
  }, [secondsLeft, finish])

  const goTo = (id) => {
    const q = questionById(id)
    if (!q) return
    setCurrentId(id)
    setSection(q.section)
    setVisited((prev) => (prev.includes(id) ? prev : [...prev, id]))
  }

  const nextQuestion = useCallback(() => {
    const idx = QUESTIONS.findIndex((q) => q.id === currentId)
    if (idx < QUESTIONS.length - 1) goTo(QUESTIONS[idx + 1].id)
  }, [currentId])

  const previousQuestion = useCallback(() => {
    const idx = QUESTIONS.findIndex((q) => q.id === currentId)
    if (idx > 0) goTo(QUESTIONS[idx - 1].id)
  }, [currentId])

  useEffect(() => {
    const handler = (e) => {
      if (showSubmit || showInstructions) return
      if (e.key === 'ArrowRight') nextQuestion()
      if (e.key === 'ArrowLeft') previousQuestion()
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
    const first = questionsInSection(sectionId)[0]
    if (first) goTo(first.id)
  }

  const timeWarning = secondsLeft <= 300

  return (
    <div className="exam-screen">
      <header className="exam-header">
        <div className="exam-header-left">
          <span className="brand-mark small">iON</span>
          <div className="exam-title-block">
            <strong>RRB Station Master / NTPC — Mock Test</strong>
            <span>Candidate: {candidate}</span>
          </div>
        </div>
        <div className="exam-header-right">
          <span className="medium-pill" title="Medium locked at application stage">
            🌐 {selectedLanguage.name}
          </span>
          <div className={`timer ${timeWarning ? 'timer-warning' : ''}`}>
            <ClockIcon />
            <span className="timer-label">Time Left</span>
            <strong>{formatTime(secondsLeft)}</strong>
          </div>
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

      <div className="exam-body">
        <main className="question-panel">
          <div className="section-tabs">
            {SECTIONS.map((s) => (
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

          <div className="question-content">
            <div className="question-meta">
              <div>
                <span className="question-no">Question No. {currentNumberInSection}</span>
                <span className="question-of"> / {sectionList.length}</span>
              </div>
              <div className="marks-meta">
                <span className="marks-positive">+{MARKS_PER_QUESTION}</span>
                <span className="marks-negative">−{NEGATIVE_MARKING_LABEL}</span>
              </div>
            </div>

            {currentQuestion.passageId && PASSAGES[currentQuestion.passageId] && (
              <div className="passage-box">
                <div className="passage-head">
                  <span className="passage-icon">📖</span>
                  <strong>{PASSAGES[currentQuestion.passageId].title}</strong>
                  <span className="passage-tag">Read the passage and answer the questions</span>
                </div>
                <p>{PASSAGES[currentQuestion.passageId].text}</p>
              </div>
            )}

            <p className="question-text">{currentQuestion.text}</p>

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
            <h3>{SECTIONS.find((s) => s.id === section)?.name}</h3>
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
              <li>Each question carries {MARKS_PER_QUESTION} mark; {NEGATIVE_MARKING_LABEL} mark is deducted for a wrong answer.</li>
              <li>Your medium can be changed from the header; English is always paired with it. English RC is English only.</li>
              <li>English RC questions share a passage displayed above the question; answer only from the passage.</li>
              <li>Answered questions appear green, not answered appear red in the palette.</li>
              <li>Questions marked for review appear purple.</li>
              <li>Use "Clear Response" to deselect your chosen option.</li>
              <li>The timer runs continuously and the test submits automatically at zero.</li>
            </ol>
            <h4 className="drawer-subhead">Syllabus Coverage</h4>
            <div className="drawer-syllabus">
              {SECTIONS.map((s) => (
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
          stats={stats}
          onCancel={() => setShowSubmit(false)}
          onConfirm={finish}
        />
      )}
    </div>
  )
}

function SubmitModal({ stats, onCancel, onConfirm }) {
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
          <div><span>Total Questions</span><strong>{QUESTIONS.length}</strong></div>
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

function ResultScreen({ candidate, language, result, timeTaken, onRetake }) {
  const selectedLanguage = LANGUAGES.find((l) => l.code === language) || LANGUAGES[0]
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
              <span>{QUESTIONS.length} questions · {SECTIONS.length} sections</span>
              <span>Medium: {selectedLanguage.name} · English paired</span>
              <span>Score shown is raw; actual scores are normalised across shifts.</span>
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
                      {d.passageId && PASSAGES[d.passageId] && (
                        <div className="review-passage">
                          <strong>{PASSAGES[d.passageId].title}</strong>
                          <p>{PASSAGES[d.passageId].text}</p>
                        </div>
                      )}
                      <div className="answer-comparison">
                        <div>
                          <span className="detail-label">Your Answer</span>
                          <span className={d.status === 'correct' ? 'text-green' : 'text-red'}>
                            {d.given === undefined
                              ? 'Not attempted'
                              : `${OPTION_LABELS[d.given]}. ${d.options[d.given]}`}
                          </span>
                        </div>
                        <div>
                          <span className="detail-label">Correct Answer</span>
                          <span className="text-green">
                            {OPTION_LABELS[d.answer]}. {d.options[d.answer]}
                          </span>
                        </div>
                      </div>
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

function ClockIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  )
}
