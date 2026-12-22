type PreviewNoticeProps = {
  children: string
}

export default function PreviewNotice({ children }: PreviewNoticeProps) {
  return (
    <div
      className="rounded-2xl border-2 border-kasavu-400 bg-kasavu-300/40 px-4 py-3 text-sm font-bold text-kasavu-700"
      role="status"
    >
      {children}
    </div>
  )
}
