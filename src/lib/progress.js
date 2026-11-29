const STORAGE_KEY = 'rrb-mock-progress-v1'

export function defaultProgress() {
  return {
    startDate: new Date().toISOString(),
    attempts: [],
    session: null,
    examId: 'station-master',
    dayId: 'day-2',
    language: 'en',
  }
}

export function loadProgress() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return defaultProgress()
    const parsed = JSON.parse(raw)
    return {
      ...defaultProgress(),
      ...parsed,
      attempts: Array.isArray(parsed.attempts) ? parsed.attempts : [],
      session: parsed.session && typeof parsed.session === 'object' ? parsed.session : null,
    }
  } catch {
    return defaultProgress()
  }
}

export function saveProgress(progress) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
  } catch {
    // Storage may be unavailable in private mode — the app still works in memory.
  }
}

export function exportProgress(progress) {
  const blob = new Blob([JSON.stringify(progress, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `rrb-progress-${new Date().toISOString().slice(0, 10)}.json`
  document.body.appendChild(link)
  link.click()
  link.remove()
  URL.revokeObjectURL(url)
}

export async function importProgress(file) {
  const text = await file.text()
  const parsed = JSON.parse(text)
  if (!parsed || !Array.isArray(parsed.attempts)) throw new Error('Invalid progress file')
  return { ...defaultProgress(), ...parsed }
}

export function summarizeProgress(progress, examId, dayId) {
  const attempts = progress.attempts || []
  const relevant = attempts.filter((a) => a.examId === examId && (!dayId || a.dayId === dayId))
  const best = relevant.length ? Math.max(...relevant.map((a) => a.score)) : 0
  const accuracy = relevant.length
    ? Math.round(relevant.reduce((sum, a) => sum + (a.accuracy || 0), 0) / relevant.length)
    : 0
  return {
    totalTests: attempts.length,
    examTests: relevant.length,
    best,
    accuracy,
    last: attempts[attempts.length - 1] || null,
  }
}
