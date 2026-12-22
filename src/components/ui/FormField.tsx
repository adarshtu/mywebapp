type FormFieldProps = {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  type?: string
  error?: string | null
  autoComplete?: string
  placeholder?: string
}

export default function FormField({
  id,
  label,
  value,
  onChange,
  type = 'text',
  error = null,
  autoComplete,
  placeholder,
}: FormFieldProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-extrabold text-backwater-900">
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        autoComplete={autoComplete}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`w-full rounded-2xl border-2 bg-white px-4 py-3 text-base font-semibold text-ink outline-none transition focus:border-backwater-500 focus:ring-4 focus:ring-backwater-100 ${
          error ? 'border-clay-500' : 'border-backwater-100'
        }`}
      />
      {error && (
        <p id={`${id}-error`} className="mt-1 text-sm font-bold text-clay-700" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}
