type ProgressBarProps = {
  value: number
  max: number
  label: string
  colorClass?: string
}

export default function ProgressBar({
  value,
  max,
  label,
  colorClass = 'bg-palm-500',
}: ProgressBarProps) {
  const percent = max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 0

  return (
    <div
      className="h-3 w-full overflow-hidden rounded-full bg-backwater-100"
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={Math.min(value, max)}
    >
      <div
        className={`h-full rounded-full transition-all duration-500 ${colorClass}`}
        style={{ width: `${percent}%` }}
      />
    </div>
  )
}
