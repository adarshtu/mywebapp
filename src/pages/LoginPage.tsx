import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import AuthLayout from '../layouts/AuthLayout'
import FormField from '../components/ui/FormField'
import PreviewNotice from '../components/ui/PreviewNotice'
import { validateEmail } from '../utils/validation'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [emailError, setEmailError] = useState<string | null>(null)
  const [passwordError, setPasswordError] = useState<string | null>(null)
  const [showNotice, setShowNotice] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextEmailError = validateEmail(email)
    const nextPasswordError = password ? null : 'Please enter your password.'
    setEmailError(nextEmailError)
    setPasswordError(nextPasswordError)
    setShowNotice(!nextEmailError && !nextPasswordError)
  }

  return (
    <AuthLayout
      title="Welcome back!"
      subtitle="Log in to continue your Kerala adventure."
      footer={
        <>
          New to Kerala Quest?{' '}
          <Link to="/register" className="text-clay-700 underline">
            Create an account
          </Link>
        </>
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
        <FormField
          id="password"
          label="Password"
          type="password"
          value={password}
          onChange={setPassword}
          error={passwordError}
          autoComplete="current-password"
        />
        <div className="text-right">
          <Link to="/forgot-password" className="text-sm font-extrabold text-backwater-700 underline">
            Forgot password?
          </Link>
        </div>
        {showNotice && (
          <PreviewNotice>
            Your details look good. Real login will be connected to Supabase in Phase 4.
          </PreviewNotice>
        )}
        <button
          type="submit"
          className="w-full rounded-full bg-black px-6 py-3 text-lg font-extrabold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-ink"
        >
          Log in
        </button>
      </form>
      <p className="mt-4 text-center text-sm font-bold text-ink/70">
        <Link to="/dashboard" className="text-backwater-700 underline">
          Preview the dashboard (sample data)
        </Link>
      </p>
    </AuthLayout>
  )
}

