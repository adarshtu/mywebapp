import type { Difficulty } from '../../types/game'

type DifficultyBadgeProps = {
  difficulty: Difficulty
}

const styles: Record<Difficulty, string> = {
  Easy: 'bg-palm-300 text-palm-700',
  Medium: 'bg-kasavu-300 text-kasavu-700',
  Hard: 'bg-clay-400/30 text-clay-700',
}

export default function DifficultyBadge({ difficulty }: DifficultyBadgeProps) {
  return (
    <span className={`rounded-full px-3 py-1 text-sm font-extrabold ${styles[difficulty]}`}>
      {difficulty}
    </span>
  )
}
