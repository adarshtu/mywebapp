import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import AuthLayout from '../layouts/AuthLayout'
import FormField from '../components/ui/FormField'
import PreviewNotice from '../components/ui/PreviewNotice'
import { validateEmail, validatePassword, validateUsername } from '../utils/validation'

type FieldErrors = {
  username: string | null
  email: string | null
  password: string | null
  confirmPassword: string | null
}

const noErrors: FieldErrors = { username: null, email: null, password: null, confirmPassword: null }

export default function RegisterPage() {
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [errors, setErrors] = useState<FieldErrors>(noErrors)
  const [showNotice, setShowNotice] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors: FieldErrors = {
      username: validateUsername(username),
      email: validateEmail(email),
      password: validatePassword(password),
      confirmPassword: password !== confirmPassword ? 'Passwords do not match.' : null,
    }
    setErrors(nextErrors)
    setShowNotice(Object.values(nextErrors).every((error) => error === null))
  }

  return (
    <AuthLayout
      title="Join Kerala Quest"
      subtitle="Create your player and start exploring."
      footer={
        <>
          Already have an account?{' '}
          <Link to="/login" className="text-clay-700 underline">
            Log in
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <FormField
          id="username"
          label="Username"
          value={username}
          onChange={setUsername}
          error={errors.username}
          autoComplete="username"
          placeholder="KeralaExplorer"
        />
        <FormField
          id="email"
          label="Email"
          type="email"
          value={email}
          onChange={setEmail}
          error={errors.email}
          autoComplete="email"
          placeholder="you@example.com"
        />
        <FormField
          id="password"
          label="Password (at least 8 characters)"
          type="password"
          value={password}
          onChange={setPassword}
          error={errors.password}
          autoComplete="new-password"
        />
        <FormField
          id="confirm-password"
          label="Confirm password"
          type="password"
          value={confirmPassword}
          onChange={setConfirmPassword}
          error={errors.confirmPassword}
          autoComplete="new-password"
        />
        {showNotice && (
          <PreviewNotice>
            Your details look good. Real accounts will be created with Supabase in Phase 4.
          </PreviewNotice>
        )}
        <button
          type="submit"
          className="w-full rounded-full bg-black px-6 py-3 text-lg font-extrabold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-ink"
        >
          Create account
        </button>
      </form>
    </AuthLayout>
  )
}
