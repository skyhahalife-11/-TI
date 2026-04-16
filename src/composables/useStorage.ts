import type { QuizResult } from '../types/quiz'

const KEYS = {
  answers:    'cyber_ti_answers',
  progress:   'cyber_ti_progress',
  lastResult: 'cyber_ti_last_result',
  cardTheme:  'cyber_ti_last_card_theme',
} as const

export function useStorage() {
  function saveProgress(answers: Record<string, string>, currentIndex: number) {
    localStorage.setItem(KEYS.answers,  JSON.stringify(answers))
    localStorage.setItem(KEYS.progress, String(currentIndex))
  }

  function loadProgress(): { answers: Record<string, string>; currentIndex: number } | null {
    const raw = localStorage.getItem(KEYS.answers)
    const idx = localStorage.getItem(KEYS.progress)
    if (!raw || idx === null) return null
    try {
      return { answers: JSON.parse(raw), currentIndex: Number(idx) }
    } catch {
      return null
    }
  }

  function clearProgress() {
    localStorage.removeItem(KEYS.answers)
    localStorage.removeItem(KEYS.progress)
  }

  function saveResult(result: QuizResult) {
    localStorage.setItem(KEYS.lastResult, JSON.stringify(result))
  }

  function loadResult(): QuizResult | null {
    const raw = localStorage.getItem(KEYS.lastResult)
    if (!raw) return null
    try { return JSON.parse(raw) } catch { return null }
  }

  return { saveProgress, loadProgress, clearProgress, saveResult, loadResult }
}
