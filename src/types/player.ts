export type PlayerProfile = {
  username: string
  avatar: string
  xp: number
  coins: number
  gamesCompleted: number
  totalGames: number
}

export type DailyChallenge = {
  id: string
  title: string
  rewardXp: number
  progress: number
  goal: number
}

export type Achievement = {
  id: string
  icon: string
  title: string
  description: string
  earnedOn: string
}
