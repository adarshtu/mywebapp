type PalmProps = {
  x: number
  scale?: number
  delay?: number
}

const leafAngles = [-165, -130, -95, -60, -25, 10]

function Palm({ x, scale = 1, delay = 0 }: PalmProps) {
  return (
    <g transform={`translate(${x} 470) scale(${scale})`}>
      <g className="animate-sway" style={{ animationDelay: `${delay}s` }}>
        <path
          d="M0 0 C 8 -60 -8 -120 4 -190"
          stroke="#7a4a21"
          strokeWidth="9"
          fill="none"
          strokeLinecap="round"
        />
        <g transform="translate(4 -190)">
          {leafAngles.map((angle) => (
            <path
              key={angle}
              d="M0 0 C 20 -24 62 -30 100 -8 C 64 -14 28 -8 0 0Z"
              fill="#2f9a37"
              transform={`rotate(${angle})`}
            />
          ))}
          <circle cx="-6" cy="8" r="7" fill="#8a5a2b" />
          <circle cx="8" cy="9" r="7" fill="#7a4a21" />
        </g>
      </g>
    </g>
  )
}

function Cloud({ className }: { className: string }) {
  return (
    <svg
      className={`absolute animate-drift opacity-90 ${className}`}
      width="140"
      height="60"
      viewBox="0 0 140 60"
      aria-hidden="true"
    >
      <ellipse cx="70" cy="40" rx="62" ry="16" fill="#fff" />
      <circle cx="48" cy="30" r="20" fill="#fff" />
      <circle cx="78" cy="22" r="24" fill="#fff" />
      <circle cx="104" cy="32" r="16" fill="#fff" />
    </svg>
  )
}

export default function KeralaScene() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-gradient-to-b from-sky-day via-backwater-100 to-backwater-50" />

      <div className="absolute right-[12%] top-[12%] h-24 w-24 animate-float rounded-full bg-kasavu-300 shadow-[0_0_80px_30px_rgba(255,204,77,0.55)] sm:h-32 sm:w-32" />

      <Cloud className="left-0 top-[10%]" />
      <Cloud className="left-0 top-[26%] scale-75 [animation-delay:-18s] [animation-duration:55s]" />
      <Cloud className="left-0 top-[6%] scale-90 [animation-delay:-30s] [animation-duration:48s]" />

      <svg
        className="absolute bottom-0 left-0 h-[62%] w-full"
        viewBox="0 0 1440 600"
        preserveAspectRatio="xMidYMax slice"
      >
        {/* distant hills */}
        <path
          d="M0 330 C 160 240 300 260 440 320 C 580 380 700 250 860 270 C 1020 290 1160 230 1440 320 L1440 600 L0 600Z"
          fill="#8fd6a8"
        />
        <path
          d="M0 380 C 200 310 360 340 520 380 C 700 420 880 320 1080 350 C 1240 372 1360 330 1440 360 L1440 600 L0 600Z"
          fill="#5cbf7e"
        />

        {/* Kerala house with tiled roof */}
        <g transform="translate(1040 330)">
          <rect x="0" y="40" width="150" height="70" fill="#fff1d0" />
          <polygon points="-18,42 75,-18 168,42" fill="#e4572e" />
          <polygon points="-18,42 75,-18 168,42" fill="none" stroke="#a73a1a" strokeWidth="4" />
          <rect x="60" y="62" width="30" height="48" rx="4" fill="#7a4a21" />
          <rect x="14" y="62" width="26" height="22" rx="3" fill="#bfeeff" />
          <rect x="110" y="62" width="26" height="22" rx="3" fill="#bfeeff" />
          <rect x="-6" y="106" width="162" height="8" fill="#a73a1a" />
        </g>

        {/* land strip */}
        <path
          d="M0 440 C 240 420 480 450 720 438 C 960 426 1200 446 1440 430 L1440 600 L0 600Z"
          fill="#3fae3a"
        />

        {/* backwater */}
        <path
          d="M0 500 C 240 480 480 510 720 498 C 960 486 1200 506 1440 490 L1440 600 L0 600Z"
          fill="#12a58b"
        />
        <path
          d="M0 540 C 300 526 560 552 820 540 C 1080 528 1280 548 1440 536 L1440 600 L0 600Z"
          fill="#0b6b5e"
        />

        {/* ripples */}
        <g stroke="#c9f4ea" strokeWidth="3" strokeLinecap="round" opacity="0.8">
          <line className="animate-ripple" x1="120" y1="520" x2="200" y2="520" />
          <line className="animate-ripple [animation-delay:-1s]" x1="520" y1="530" x2="620" y2="530" />
          <line className="animate-ripple [animation-delay:-2s]" x1="1100" y1="522" x2="1190" y2="522" />
          <line className="animate-ripple [animation-delay:-1.5s]" x1="860" y1="556" x2="940" y2="556" />
        </g>

        {/* houseboat */}
        <g transform="translate(300 470)" className="animate-float">
          <path d="M0 40 L230 40 L205 72 L25 72Z" fill="#7a4a21" />
          <path d="M20 40 C 20 -14 210 -14 210 40Z" fill="#e8c36a" />
          <path d="M20 40 C 20 -14 210 -14 210 40" fill="none" stroke="#b77d00" strokeWidth="4" />
          <rect x="52" y="14" width="26" height="20" rx="4" fill="#bfeeff" />
          <rect x="100" y="14" width="26" height="20" rx="4" fill="#bfeeff" />
          <rect x="148" y="14" width="26" height="20" rx="4" fill="#bfeeff" />
        </g>

        {/* coconut palms */}
        <Palm x={90} scale={1.1} />
        <Palm x={210} scale={0.8} delay={-1.5} />
        <Palm x={780} scale={0.9} delay={-0.8} />
        <Palm x={1260} scale={1.2} delay={-2.2} />
        <Palm x={1370} scale={0.85} delay={-3} />
      </svg>
    </div>
  )
}