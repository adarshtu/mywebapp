import type { RegionProgress } from '../types/region'

// Sample progress for previewing the map.
// In Phase 4 this will come from the player's saved progress in Supabase.

export const sampleRegionProgress: RegionProgress[] = [
  { regionId: 'north-malabar', unlocked: true, missionsDone: 5, missionsTotal: 5 },
  { regionId: 'wayanad', unlocked: true, missionsDone: 3, missionsTotal: 5 },
  { regionId: 'malabar-coast', unlocked: true, missionsDone: 1, missionsTotal: 5 },
  { regionId: 'palakkad', unlocked: false, missionsDone: 0, missionsTotal: 5 },
  { regionId: 'central-kerala', unlocked: false, missionsDone: 0, missionsTotal: 5 },
  { regionId: 'hills-backwaters', unlocked: false, missionsDone: 0, missionsTotal: 5 },
  { regionId: 'south-kerala', unlocked: false, missionsDone: 0, missionsTotal: 5 },
]
