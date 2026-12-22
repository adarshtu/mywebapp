import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import AuthLayout from '../layouts/AuthLayout'
import FormField from '../components/ui/FormField'
import PreviewNotice from '../components/ui/PreviewNotice'
import { validateEmail } from '../utils/validation'

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [emailError, setEmailError] = useState<string | null>(null)
  const [showNotice, setShowNotice] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextError = validateEmail(email)
    setEmailError(nextError)
    setShowNotice(!nextError)
  }

  return (
    <AuthLayout
      title="Forgot password?"
      subtitle="Enter your email and we will send you a reset link."
      footer={
        <Link to="/login" className="text-clay-700 underline">
          Back to log in
        </Link>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <FormField
          id="email"
          label="Email"
          type="email"
          value={email}
          onChange={setEmail}
          error={emailError}
          autoComplete="email"
          placeholder="you@example.com"
        />
        {showNotice && (
          <PreviewNotice>
            Your email looks good. Password reset emails will work after Supabase is connected in Phase 4.
          </PreviewNotice>
        )}
        <button
          type="submit"
          className="w-full rounded-full bg-black px-6 py-3 text-lg font-extrabold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-ink"
        >
          Send reset link
        </button>
      </form>
    </AuthLayout>
  )
}
