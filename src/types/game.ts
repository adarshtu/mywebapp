export type GameCategory = 'Quizzes' | 'Memory & Matching' | 'Map Challenges'

export type Difficulty = 'Easy' | 'Medium' | 'Hard'

export type Game = {
  id: string
  title: string
  icon: string
  category: GameCategory
  difficulty: Difficulty
  summary: string
  description: string
  instructions: string[]
  maxXp: number
  minutes: number
  available: boolean
}
