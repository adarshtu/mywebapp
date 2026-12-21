type LogoProps = {
  light?: boolean
}

export default function Logo({ light = false }: LogoProps) {
  return (
    <a href="#top" className="flex items-center gap-2" aria-label="Kerala Quest home">
      <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-kasavu-400 text-2xl shadow-md">
        🌴
      </span>
      <span
        className={`font-display text-2xl font-extrabold tracking-tight ${
          light ? 'text-white' : 'text-backwater-900'
        }`}
      >
        Kerala <span className="text-kasavu-500">Quest</span>
      </span>
    </a>
  )
}