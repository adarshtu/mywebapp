export type Region = {
  id: string
  name: string
  tagline: string
  description: string
  districts: string[]
  highlights: string[]
  markerX: number
  markerY: number
  colorClass: string
  unlockHint: string
}

export type RegionProgress = {
  regionId: string
  unlocked: boolean
  missionsDone: number
  missionsTotal: number
}
