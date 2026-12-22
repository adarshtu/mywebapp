import { Link } from 'react-router-dom'
import type { Game } from '../../types/game'
import DifficultyBadge from './DifficultyBadge'

type GameCardProps = {
  game: Game
}

export default function GameCard({ game }: GameCardProps) {
  return (
    <article className="flex flex-col rounded-3xl border-b-4 border-kasavu-500 bg-white p-5 shadow-lg transition hover:-translate-y-1 hover:shadow-xl">
      <div className="flex items-start justify-between gap-3">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-kasavu-300 text-3xl">
          {game.icon}
        </div>
        <DifficultyBadge difficulty={game.difficulty} />
      </div>

      <h2 className="mt-4 text-2xl font-extrabold text-backwater-900">{game.title}</h2>
      <p className="mt-1 flex-1 font-semibold text-ink/70">{game.summary}</p>

      <p className="mt-3 text-sm font-bold text-ink/60">
        ⏱️ About {game.minutes} min · ⭐ Up to {game.maxXp} XP
      </p>

      <Link
        to={`/games/${game.id}`}
        className="mt-4 rounded-full bg-black px-6 py-3 text-center font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-ink"
      >
        {game.available ? '▶ Play' : 'See details'}
      </Link>
      {!game.available && (
        <p className="mt-2 text-center text-sm font-extrabold text-clay-700">Playable in Phase 3</p>
      )}
    </article>
  )
}
