import { Link, useParams } from 'react-router-dom'
import AppLayout from '../layouts/AppLayout'
import QuizRunner from '../components/quiz/QuizRunner'
import { findGame } from '../data/games'
import { quizQuestions } from '../data/quizQuestions'

export default function QuizPage() {
  const { gameId } = useParams<{ gameId: string }>()
  const game = findGame(gameId)
  const questionBank = gameId ? quizQuestions[gameId] : undefined

  if (!game || !game.available || !questionBank) {
    return (
      <AppLayout>
        <div className="rounded-3xl bg-white p-8 text-center shadow-lg">
          <h1 className="text-3xl font-extrabold text-backwater-900">This quiz is not available</h1>
          <p className="mt-2 font-semibold text-ink/70">Try one of the other games instead.</p>
          <Link
            to="/games"
            className="mt-5 inline-block rounded-full bg-black px-6 py-3 font-extrabold text-white"
          >
            Back to the library
          </Link>
        </div>
      </AppLayout>
    )
  }

  return <QuizRunner key={game.id} game={game} questionBank={questionBank} />
}
