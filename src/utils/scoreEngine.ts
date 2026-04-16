import type { Question } from '../types/question'
import type { Persona } from '../types/persona'
import type { QuizResult } from '../types/quiz'

export function calcResult(
  answers: Record<string, string>,
  questions: Question[],
  personas: Persona[],
): QuizResult {
  const scores: Record<string, number> = {}
  personas.forEach(p => (scores[p.id] = 0))

  let laobaEaster = 0
  let sakeeEaster = 0

  for (const q of questions) {
    const selectedOptionId = answers[q.id]
    if (!selectedOptionId) continue

    const option = q.options.find(o => o.id === selectedOptionId)
    if (!option) continue

    // 累积权重
    for (const [pid, weight] of Object.entries(option.weights)) {
      if (pid in scores) scores[pid] += weight
    }

    // 彩蛋计数
    if (option.easterTag === 'laoba') laobaEaster++
    if (option.easterTag === 'sakee') sakeeEaster++
  }

  // 排序（从高到低）
  const sorted = personas
    .filter(p => !p.isHidden)
    .sort((a, b) => scores[b.id] - scores[a.id])

  // 彩蛋判定（优先级高于普通结果）
  const isEasterEgg = laobaEaster >= 3 || sakeeEaster >= 3

  let mainPersona: Persona
  let subPersona: Persona

  if (laobaEaster >= 3) {
    mainPersona = personas.find(p => p.id === 'laoba')!
    subPersona = sorted[0]
  } else if (sakeeEaster >= 3) {
    mainPersona = personas.find(p => p.id === 'sakee')!
    subPersona = sorted[0]
  } else {
    mainPersona = sorted[0]
    subPersona = sorted[1]
  }

  return {
    mainPersona,
    subPersona,
    scores,
    isEasterEgg,
    timestamp: Date.now(),
  }
}
