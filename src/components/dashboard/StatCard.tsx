type StatCardProps = {
  icon: string
  label: string
  value: string
}

export default function StatCard({ icon, label, value }: StatCardProps) {
  return (
    <div className="rounded-3xl border-b-4 border-kasavu-500 bg-white p-4 shadow-lg sm:p-5">
      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-kasavu-300 text-2xl">
        {icon}
      </div>
      <p className="mt-3 text-sm font-extrabold uppercase tracking-wide text-ink/60">{label}</p>
      <p className="font-display text-3xl font-extrabold text-backwater-900">{value}</p>
    </div>
  )
}
