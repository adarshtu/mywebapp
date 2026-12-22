import type { Region, RegionProgress } from '../../types/region'
import ProgressBar from '../ui/ProgressBar'

type RegionDetailsProps = {
  region: Region
  progress: RegionProgress | undefined
}

export default function RegionDetails({ region, progress }: RegionDetailsProps) {
  const unlocked = progress?.unlocked ?? false
  const done = progress?.missionsDone ?? 0
  const total = progress?.missionsTotal ?? 0

  return (
    <article className="rounded-3xl bg-white p-6 shadow-lg" aria-live="polite">
      <div className="flex flex-wrap items-center gap-2">
        <span
          className={`rounded-full px-3 py-1 text-sm font-extrabold ${
            unlocked ? 'bg-palm-300 text-palm-700' : 'bg-ink/10 text-ink/70'
          }`}
        >
          {unlocked ? '🔓 Unlocked' : '🔒 Locked'}
        </span>
      </div>

      <h2 className="mt-3 text-3xl font-extrabold text-backwater-900">{region.name}</h2>
      <p className="font-bold text-clay-700">{region.tagline}</p>

      <p className="mt-4 font-semibold leading-relaxed text-ink/80">{region.description}</p>

      <h3 className="mt-5 text-sm font-extrabold uppercase tracking-wide text-ink/60">Districts</h3>
      <ul className="mt-2 flex flex-wrap gap-2">
        {region.districts.map((district) => (
          <li key={district} className="rounded-full bg-backwater-100 px-3 py-1 font-bold text-backwater-900">
            {district}
          </li>
        ))}
      </ul>

      <h3 className="mt-5 text-sm font-extrabold uppercase tracking-wide text-ink/60">Highlights</h3>
      <ul className="mt-2 space-y-1 font-semibold text-ink/80">
        {region.highlights.map((highlight) => (
          <li key={highlight}>📍 {highlight}</li>
        ))}
      </ul>

      <div className="mt-6 rounded-2xl bg-backwater-50 p-4">
        {unlocked ? (
          <>
            <p className="font-extrabold text-backwater-900">Missions completed</p>
            <div className="mt-2">
              <ProgressBar value={done} max={total} label={`${region.name} missions`} />
            </div>
            <p className="mt-1 text-sm font-bold text-ink/70">
              {done} / {total}
            </p>
          </>
        ) : (
          <p className="font-bold text-ink/80">🔒 {region.unlockHint}</p>
        )}
      </div>
    </article>
  )
}
