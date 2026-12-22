import type { Achievement, DailyChallenge, PlayerProfile } from '../types/player'

// Sample data for previewing the dashboard.
// In Phase 4 this will be replaced with real data from Supabase.

export const samplePlayer: PlayerProfile = {
  username: 'KeralaExplorer',
  avatar: '🧑‍🌾',
  xp: 1420,
  coins: 350,
  gamesCompleted: 4,
  totalGames: 6,
}

export const sampleChallenges: DailyChallenge[] = [
  { id: 'c1', title: 'Finish one quiz', rewardXp: 50, progress: 1, goal: 1 },
  { id: 'c2', title: 'Score 80% or more in any game', rewardXp: 80, progress: 0, goal: 1 },
  { id: 'c3', title: 'Match 10 pairs in Memory Matching', rewardXp: 60, progress: 6, goal: 10 },
]

export const sampleAchievements: Achievement[] = [
  { id: 'a1', icon: '🏆', title: 'First Steps', description: 'Completed your first game.', earnedOn: '2026-12-18' },
  { id: 'a2', icon: '🗺️', title: 'Map Reader', description: 'Identified 5 districts correctly.', earnedOn: '2026-12-19' },
  { id: 'a3', icon: '🍛', title: 'Sadya Master', description: 'Matched every dish in Food Matching.', earnedOn: '2026-12-21' },
]
