import { useState } from 'react'
import AppLayout from '../layouts/AppLayout'
import GameCard from '../components/games/GameCard'
import { gameCategories, games } from '../data/games'
import type { GameCategory } from '../types/game'

type Filter = 'All' | GameCategory

const filters: Filter[] = ['All', ...gameCategories]

export default function GameLibraryPage() {
  const [filter, setFilter] = useState<Filter>('All')

  const visibleGames = filter === 'All' ? games : games.filter((game) => game.category === filter)

  return (
    <AppLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-4xl font-extrabold text-backwater-900">Mini-game Library</h1>
          <p className="mt-1 font-bold text-ink/70">Pick a game and start earning XP.</p>
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Game categories">
          {filters.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              aria-pressed={filter === item}
              className={`rounded-full px-5 py-2 font-extrabold transition ${
                filter === item
                  ? 'bg-backwater-900 text-white'
                  : 'bg-white text-backwater-900 shadow hover:bg-backwater-100'
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleGames.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      </div>
    </AppLayout>
  )
}
