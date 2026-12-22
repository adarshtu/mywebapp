import type { Region, RegionProgress } from '../../types/region'

type KeralaMapProps = {
  regions: Region[]
  progress: RegionProgress[]
  selectedId: string
  onSelect: (regionId: string) => void
}

const mountains = [
  [244, 100],
  [270, 135],
  [286, 330],
  [313, 450],
  [326, 560],
]

export default function KeralaMap({ regions, progress, selectedId, onSelect }: KeralaMapProps) {
  return (
    <div className="relative mx-auto aspect-[5/8] w-full max-w-sm overflow-hidden rounded-3xl border-4 border-white bg-backwater-100 shadow-xl">
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 400 640"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <g transform="scale(1 0.8)">
          {/* sea */}
          <rect x="0" y="0" width="400" height="800" fill="#bfeeff" />
          <g stroke="#ffffff" strokeWidth="4" strokeLinecap="round" opacity="0.7">
            <path d="M20 120 q10 -8 20 0 t20 0" fill="none" />
            <path d="M30 300 q10 -8 20 0 t20 0" fill="none" />
            <path d="M60 470 q10 -8 20 0 t20 0" fill="none" />
            <path d="M110 640 q10 -8 20 0 t20 0" fill="none" />
            <path d="M40 720 q10 -8 20 0 t20 0" fill="none" />
          </g>

          {/* neighbouring land beyond the Western Ghats */}
          <path
            d="M230 0 L230 25 C 258 90 262 150 266 220 C 270 280 284 330 300 400 C 318 470 324 540 330 600 C 336 660 335 720 315 760 L 330 800 L 400 800 L 400 0 Z"
            fill="#f3e3b5"
          />

          {/* Kerala land */}
          <path
            d="M120 30 C 108 90 112 150 118 210 C 126 270 136 330 150 390 C 166 460 180 520 200 580 C 222 650 250 720 290 775 L 315 760 C 335 720 336 660 330 600 C 324 540 318 470 300 400 C 284 330 270 280 266 220 C 262 150 258 90 230 25 Z"
            fill="#7fd36b"
            stroke="#25782b"
            strokeWidth="5"
            strokeLinejoin="round"
          />

          {/* Vembanad backwater */}
          <path
            d="M196 540 C 206 556 190 574 204 592 C 212 604 208 616 214 628"
            fill="none"
            stroke="#bfeeff"
            strokeWidth="9"
            strokeLinecap="round"
          />

          {/* Western Ghats */}
          {mountains.map(([x, y]) => (
            <path
              key={`${x}-${y}`}
              d={`M${x - 16} ${y + 18} L${x} ${y - 16} L${x + 16} ${y + 18} Z`}
              fill="#2f7d3a"
              stroke="#1d5a28"
              strokeWidth="3"
              strokeLinejoin="round"
            />
          ))}
        </g>
      </svg>

      <span className="pointer-events-none absolute left-[6%] top-[42%] animate-float text-3xl" aria-hidden="true">
        ⛵
      </span>
      <span className="pointer-events-none absolute left-[12%] top-[78%] animate-float text-2xl [animation-delay:-2s]" aria-hidden="true">
        🛶
      </span>
      <span className="pointer-events-none absolute left-[40%] top-[3%] text-sm font-extrabold uppercase tracking-widest text-backwater-900/60" aria-hidden="true">
        North
      </span>

      {regions.map((region, index) => {
        const regionProgress = progress.find((item) => item.regionId === region.id)
        const unlocked = regionProgress?.unlocked ?? false
        const selected = region.id === selectedId

        return (
          <button
            key={region.id}
            type="button"
            onClick={() => onSelect(region.id)}
            aria-label={`${region.name}${unlocked ? '' : ', locked'}`}
            aria-pressed={selected}
            style={{ left: `${region.markerX}%`, top: `${region.markerY}%` }}
            className={`absolute flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-4 border-white text-xl font-extrabold text-white shadow-lg transition ${
              unlocked ? region.colorClass : 'bg-ink/70'
            } ${selected ? 'z-10 scale-125 ring-4 ring-kasavu-400' : 'hover:scale-110'}`}
          >
            {unlocked ? index + 1 : '🔒'}
          </button>
        )
      })}
    </div>
  )
}
