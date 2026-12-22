import type { QuizQuestion } from '../types/quiz'

export const QUESTION_SECONDS = 20
export const XP_PER_CORRECT = 10

export function calculateXp(correctAnswers: number): number {
  return Math.max(0, correctAnswers) * XP_PER_CORRECT
}

function shuffle<T>(items: T[]): T[] {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

// Mixes the question order and the answer order, and keeps track of the correct answer.
export function prepareQuiz(questions: QuizQuestion[]): QuizQuestion[] {
  return shuffle(questions).map((question) => {
    const correctAnswer = question.options[question.correctIndex]
    const options = shuffle(question.options)
    return { ...question, options, correctIndex: options.indexOf(correctAnswer) }
  })
}
