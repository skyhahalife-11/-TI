import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import questionsRaw from '../data/questions.json'
import personasRaw from '../data/personas.json'
import { calcResult } from '../utils/scoreEngine'
import { useStorage } from './useStorage'
import type { Question } from '../types/question'
import type { Persona } from '../types/persona'
import type { QuizResult } from '../types/quiz'

const questions = questionsRaw as unknown as Question[]
const personas = personasRaw as unknown as Persona[]

const answers = ref<Record<string, string>>({})
const currentIndex = ref(0)
const result = ref<QuizResult | null>(null)

export function useQuiz() {
  const router = useRouter()
  const storage = useStorage()

  const currentQuestion = computed(() => questions[currentIndex.value])
  const totalQuestions = computed(() => questions.length)
  const progress = computed(() => (currentIndex.value / totalQuestions.value) * 100)
  const isFirst = computed(() => currentIndex.value === 0)
  const isLast = computed(() => currentIndex.value === totalQuestions.value - 1)
  const currentAnswer = computed(() => answers.value[currentQuestion.value?.id])

  function selectOption(optionId: string) {
    const qid = currentQuestion.value.id
    answers.value[qid] = optionId
    storage.saveProgress(answers.value, currentIndex.value)
  }

  function next() {
    if (!currentAnswer.value) return
    if (isLast.value) {
      finish()
    } else {
      currentIndex.value++
    }
  }

  function prev() {
    if (!isFirst.value) currentIndex.value--
  }

  function finish() {
    const r = calcResult(answers.value, questions, personas)
    result.value = r
    storage.saveResult(r)
    router.push('/result')
  }

  function restart() {
    answers.value = {}
    currentIndex.value = 0
    result.value = null
    storage.clearProgress()
    router.push('/quiz')
  }

  function restoreFromStorage() {
    const saved = storage.loadProgress()
    if (saved) {
      answers.value = saved.answers
      currentIndex.value = saved.currentIndex
    }
  }

  return {
    questions,
    personas,
    answers,
    currentIndex,
    currentQuestion,
    totalQuestions,
    progress,
    isFirst,
    isLast,
    currentAnswer,
    result,
    selectOption,
    next,
    prev,
    restart,
    restoreFromStorage,
  }
}
