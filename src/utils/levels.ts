export const XP_PER_LEVEL = 300

export type LevelProgress = {
  level: number
  xpIntoLevel: number
  xpForNextLevel: number
}

export function getLevelProgress(totalXp: number): LevelProgress {
  const safeXp = Math.max(0, Math.floor(totalXp))
  return {
    level: Math.floor(safeXp / XP_PER_LEVEL) + 1,
    xpIntoLevel: safeXp % XP_PER_LEVEL,
    xpForNextLevel: XP_PER_LEVEL,
  }
}
