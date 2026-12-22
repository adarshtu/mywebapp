import type { Game, GameCategory } from '../types/game'

export const gameCategories: GameCategory[] = ['Quizzes', 'Memory & Matching', 'Map Challenges']

// "available" is true for games that can be played now.
// The other games are built in Phase 3.

export const games: Game[] = [
  {
    id: 'general-knowledge-quiz',
    title: 'Kerala General Knowledge Quiz',
    icon: '🧠',
    category: 'Quizzes',
    difficulty: 'Easy',
    summary: 'Ten questions about Kerala’s history, people and places.',
    description:
      'Test what you know about God’s Own Country. From famous people to important dates, see how many answers you can get right.',
    instructions: [
      'You get 10 multiple-choice questions.',
      'Pick one answer before the 20-second timer runs out.',
      'Each correct answer gives you 10 XP.',
      'You see the right answer after every question.',
    ],
    maxXp: 100,
    minutes: 4,
    available: true,
  },
  {
    id: 'culture-quiz',
    title: 'Kerala Culture Quiz',
    icon: '🎭',
    category: 'Quizzes',
    difficulty: 'Medium',
    summary: 'Festivals, art forms and traditions of Kerala.',
    description:
      'Kathakali, Theyyam, Onam and more. Show how well you know the traditions that make Kerala special.',
    instructions: [
      'You get 10 multiple-choice questions.',
      'Pick one answer before the 20-second timer runs out.',
      'Each correct answer gives you 10 XP.',
      'You see the right answer after every question.',
    ],
    maxXp: 100,
    minutes: 4,
    available: true,
  },
  {
    id: 'memory-matching',
    title: 'Memory Matching Game',
    icon: '🃏',
    category: 'Memory & Matching',
    difficulty: 'Easy',
    summary: 'Flip cards and match Kerala’s icons.',
    description:
      'Flip two cards at a time and find the matching pairs of Kerala icons, like houseboats, coconuts and boats.',
    instructions: [
      'Tap a card to flip it, then tap a second card.',
      'If the two cards match, they stay open.',
      'Match all 8 pairs to finish.',
      'Fewer moves earn more XP.',
    ],
    maxXp: 80,
    minutes: 3,
    available: false,
  },
  {
    id: 'food-matching',
    title: 'Traditional Food Matching',
    icon: '🍛',
    category: 'Memory & Matching',
    difficulty: 'Medium',
    summary: 'Match sadya dishes and snacks to their names.',
    description:
      'Kerala food is famous around the world. Match each dish with its correct name and learn what goes on a sadya leaf.',
    instructions: [
      'Tap a dish, then tap the name that belongs to it.',
      'Correct matches stay in place.',
      'Match all 8 dishes to finish.',
      'Fewer mistakes earn more XP.',
    ],
    maxXp: 80,
    minutes: 3,
    available: false,
  },
  {
    id: 'geography-challenge',
    title: 'Kerala Geography Challenge',
    icon: '🗺️',
    category: 'Map Challenges',
    difficulty: 'Medium',
    summary: 'Rivers, hills, backwaters and coastlines.',
    description:
      'How well do you know Kerala’s land and water? Answer questions about rivers, mountains, lakes and beaches.',
    instructions: [
      'You get 10 multiple-choice questions.',
      'Pick one answer before the 20-second timer runs out.',
      'Each correct answer gives you 10 XP.',
      'You see the right answer after every question.',
    ],
    maxXp: 100,
    minutes: 4,
    available: true,
  },
  {
    id: 'district-identification',
    title: 'Kerala District Identification',
    icon: '📍',
    category: 'Map Challenges',
    difficulty: 'Hard',
    summary: 'Find all 14 districts on the map.',
    description:
      'A district name appears and you tap the right place on the map of Kerala. Can you find all 14 districts?',
    instructions: [
      'A district name appears at the top.',
      'Tap where that district is on the map.',
      'Go through all 14 districts.',
      'Each correct tap on the first try earns XP.',
    ],
    maxXp: 140,
    minutes: 5,
    available: false,
  },
]

export function findGame(gameId: string | undefined): Game | undefined {
  return games.find((game) => game.id === gameId)
}
