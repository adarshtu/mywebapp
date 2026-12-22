import { useState } from 'react'
import AppLayout from '../layouts/AppLayout'
import PreviewNotice from '../components/ui/PreviewNotice'
import KeralaMap from '../components/map/KeralaMap'
import RegionDetails from '../components/map/RegionDetails'
import { regions } from '../data/regions'
import { sampleRegionProgress } from '../data/sampleProgress'

export default function AdventureMapPage() {
  const [selectedId, setSelectedId] = useState(regions[0].id)

  const selectedRegion = regions.find((region) => region.id === selectedId) ?? regions[0]
  const unlockedCount = sampleRegionProgress.filter((item) => item.unlocked).length

  return (
    <AppLayout>
      <div className="space-y-6">
        <PreviewNotice>
          The map shows sample progress. Your real progress will appear after Supabase is connected in Phase 4.
        </PreviewNotice>

        <div>
          <h1 className="text-4xl font-extrabold text-backwater-900">Kerala Adventure Map</h1>
          <p className="mt-1 font-bold text-ink/70">
            {unlockedCount} of {regions.length} regions unlocked. Tap a marker to explore.
          </p>
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-2">
          <KeralaMap
            regions={regions}
            progress={sampleRegionProgress}
            selectedId={selectedId}
            onSelect={setSelectedId}
          />
          <RegionDetails
            region={selectedRegion}
            progress={sampleRegionProgress.find((item) => item.regionId === selectedRegion.id)}
          />
        </div>
      </div>
    </AppLayout>
  )
}
