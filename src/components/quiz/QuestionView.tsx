import { useState } from 'react'
import type { QuizQuestion } from '../../types/quiz'
import ProgressBar from '../ui/ProgressBar'
import { useCountdown } from '../../hooks/useCountdown'
import { QUESTION_SECONDS, XP_PER_CORRECT } from '../../utils/quiz'

type QuestionViewProps = {
  question: QuizQuestion
  number: number
  total: number
  onAnswered: (correct: boolean) => void
  onNext: () => void
}

const letters = ['A', 'B', 'C', 'D', 'E', 'F']

export default function QuestionView({ question, number, total, onAnswered, onNext }: QuestionViewProps) {
  const [selected, setSelected] = useState<number | null>(null)
  const [timedOut, setTimedOut] = useState(false)

  const answered = selected !== null || timedOut
  const secondsLeft = useCountdown(QUESTION_SECONDS, !answered, handleExpire)

  function handleExpire() {
    setTimedOut(true)
    onAnswered(false)
  }

  function handleChoose(optionIndex: number) {
    if (answered) return
    setSelected(optionIndex)
    onAnswered(optionIndex === question.correctIndex)
  }

  const gotItRight = selected === question.correctIndex
  const isLast = number === total

  function optionClass(optionIndex: number): string {
    const base =
      'flex w-full items-center gap-3 rounded-2xl border-2 px-4 py-3 text-left text-lg font-bold transition '
    if (!answered) {
      return base + 'border-backwater-100 bg-white text-backwater-900 hover:-translate-y-0.5 hover:border-backwater-500'
    }
    if (optionIndex === question.correctIndex) {
      return base + 'border-palm-500 bg-palm-300/50 text-palm-700'
    }
    if (optionIndex === selected) {
      return base + 'border-clay-500 bg-clay-400/20 text-clay-700'
    }
    return base + 'border-backwater-100 bg-white/60 text-ink/50'
  }

  return (
    <section className="rounded-3xl bg-white p-5 shadow-lg sm:p-8" aria-label={`Question ${number} of ${total}`}>
      <div className="flex items-center justify-between gap-3">
        <p className="font-extrabold text-backwater-700">
          Question {number} of {total}
        </p>
        <p className={`font-extrabold ${secondsLeft <= 5 && !answered ? 'text-clay-500' : 'text-ink/70'}`}>
          ⏱️ {secondsLeft}s
        </p>
      </div>
      <div className="mt-2">
        <ProgressBar
          value={secondsLeft}
          max={QUESTION_SECONDS}
          label="Time left"
          colorClass={secondsLeft <= 5 ? 'bg-clay-500' : 'bg-backwater-500'}
        />
      </div>

      <h2 className="mt-6 text-2xl font-extrabold text-backwater-900 sm:text-3xl">{question.question}</h2>

      <ul className="mt-5 space-y-3">
        {question.options.map((option, optionIndex) => (
          <li key={option}>
            <button
              type="button"
              disabled={answered}
              onClick={() => handleChoose(optionIndex)}
              className={optionClass(optionIndex)}
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-backwater-100 text-sm font-extrabold text-backwater-900">
                {letters[optionIndex]}
              </span>
              <span>{option}</span>
            </button>
          </li>
        ))}
      </ul>

      <div aria-live="polite">
        {answered && (
          <div className="mt-6 rounded-2xl bg-backwater-50 p-4">
            <p className="text-xl font-extrabold text-backwater-900">
              {timedOut ? '⏰ Time’s up!' : gotItRight ? `✅ Correct! +${XP_PER_CORRECT} XP` : '❌ Not quite'}
            </p>
            <p className="mt-1 font-semibold text-ink/80">{question.explanation}</p>
            <button
              type="button"
              onClick={onNext}
              className="mt-4 w-full rounded-full bg-black px-6 py-3 text-lg font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-ink sm:w-auto"
            >
              {isLast ? 'See results' : 'Next question →'}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
