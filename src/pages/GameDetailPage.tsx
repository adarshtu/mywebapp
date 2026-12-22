import { Link, useParams } from 'react-router-dom'
import AppLayout from '../layouts/AppLayout'
import DifficultyBadge from '../components/games/DifficultyBadge'
import { findGame } from '../data/games'

export default function GameDetailPage() {
  const { gameId } = useParams<{ gameId: string }>()
  const game = findGame(gameId)

  if (!game) {
    return (
      <AppLayout>
        <div className="rounded-3xl bg-white p-8 text-center shadow-lg">
          <h1 className="text-3xl font-extrabold text-backwater-900">Game not found</h1>
          <p className="mt-2 font-semibold text-ink/70">We could not find that game.</p>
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

  return (
    <AppLayout>
      <div className="mx-auto max-w-3xl space-y-6">
        <Link to="/games" className="font-extrabold text-backwater-700 underline">
          ← All games
        </Link>

        <article className="rounded-3xl bg-white p-6 shadow-lg sm:p-8">
          <div className="flex items-center gap-4">
            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl bg-kasavu-300 text-5xl">
              {game.icon}
            </div>
            <div>
              <p className="text-sm font-extrabold uppercase tracking-wide text-ink/60">{game.category}</p>
              <h1 className="text-3xl font-extrabold text-backwater-900 sm:text-4xl">{game.title}</h1>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <DifficultyBadge difficulty={game.difficulty} />
            <span className="font-bold text-ink/70">⏱️ About {game.minutes} min</span>
            <span className="font-bold text-ink/70">⭐ Up to {game.maxXp} XP</span>
          </div>

          <p className="mt-5 text-lg font-semibold leading-relaxed text-ink/80">{game.description}</p>

          <h2 className="mt-6 text-2xl font-extrabold text-backwater-900">How to play</h2>
          <ol className="mt-3 space-y-2">
            {game.instructions.map((step, index) => (
              <li key={step} className="flex items-start gap-3 font-semibold text-ink/80">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-palm-500 text-sm font-extrabold text-white">
                  {index + 1}
                </span>
                <span className="pt-0.5">{step}</span>
              </li>
            ))}
          </ol>

          <div className="mt-8">
            {game.available ? (
              <Link
                to={`/games/${game.id}/play`}
                className="block rounded-full bg-black px-8 py-4 text-center text-xl font-extrabold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-ink"
              >
                ▶ Start game
              </Link>
            ) : (
              <>
                <button
                  type="button"
                  disabled
                  className="block w-full cursor-not-allowed rounded-full bg-ink/20 px-8 py-4 text-xl font-extrabold text-ink/50"
                >
                  Playable in Phase 3
                </button>
                <p className="mt-2 text-center text-sm font-bold text-ink/60">
                  This game is built in Phase 3 of the project.
                </p>
              </>
            )}
          </div>
        </article>
      </div>
    </AppLayout>
  )
}
