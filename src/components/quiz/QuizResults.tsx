import { Link } from 'react-router-dom'
import PreviewNotice from '../ui/PreviewNotice'

type QuizResultsProps = {
  gameTitle: string
  correct: number
  total: number
  xpEarned: number
  maxXp: number
  onRestart: () => void
}

function getMessage(percent: number): { emoji: string; text: string } {
  if (percent === 100) return { emoji: '🏆', text: 'Perfect score! You are a true Kerala expert.' }
  if (percent >= 70) return { emoji: '🌟', text: 'Great job! You know Kerala very well.' }
  if (percent >= 40) return { emoji: '👍', text: 'Good effort! Play again to learn even more.' }
  return { emoji: '🌱', text: 'A good start! Every round teaches you something new.' }
}

export default function QuizResults({
  gameTitle,
  correct,
  total,
  xpEarned,
  maxXp,
  onRestart,
}: QuizResultsProps) {
  const percent = total > 0 ? Math.round((correct / total) * 100) : 0
  const message = getMessage(percent)

  return (
    <section className="rounded-3xl bg-white p-6 text-center shadow-lg sm:p-10" aria-label="Quiz results">
      <div className="text-6xl" aria-hidden="true">
        {message.emoji}
      </div>
      <h2 className="mt-3 text-3xl font-extrabold text-backwater-900 sm:text-4xl">Quiz complete!</h2>
      <p className="mt-1 font-bold text-ink/70">{gameTitle}</p>
      <p className="mt-3 text-lg font-semibold text-ink/80">{message.text}</p>

      <div className="mt-6 grid grid-cols-3 gap-3">
        <div className="rounded-2xl bg-backwater-50 p-3">
          <p className="text-sm font-extrabold uppercase text-ink/60">Correct</p>
          <p className="font-display text-3xl font-extrabold text-backwater-900">
            {correct}/{total}
          </p>
        </div>
        <div className="rounded-2xl bg-backwater-50 p-3">
          <p className="text-sm font-extrabold uppercase text-ink/60">Score</p>
          <p className="font-display text-3xl font-extrabold text-backwater-900">{percent}%</p>
        </div>
        <div className="rounded-2xl bg-kasavu-300/50 p-3">
          <p className="text-sm font-extrabold uppercase text-ink/60">XP</p>
          <p className="font-display text-3xl font-extrabold text-kasavu-700">
            +{xpEarned}
            <span className="text-base text-ink/50">/{maxXp}</span>
          </p>
        </div>
      </div>

      <div className="mt-6 text-left">
        <PreviewNotice>
          This XP is only a preview. In Phase 4, scores will be checked and saved securely on the server.
        </PreviewNotice>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
        <button
          type="button"
          onClick={onRestart}
          className="rounded-full bg-black px-8 py-3 text-lg font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-ink"
        >
          🔁 Play again
        </button>
        <Link
          to="/games"
          className="rounded-full bg-backwater-100 px-8 py-3 text-lg font-extrabold text-backwater-900 transition hover:-translate-y-0.5"
        >
          More games
        </Link>
        <Link
          to="/dashboard"
          className="rounded-full bg-backwater-100 px-8 py-3 text-lg font-extrabold text-backwater-900 transition hover:-translate-y-0.5"
        >
          Dashboard
        </Link>
      </div>
    </section>
  )
}
