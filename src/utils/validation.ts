export function validateEmail(email: string): string | null {
  const value = email.trim()
  if (!value) return 'Please enter your email.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Please enter a valid email address.'
  return null
}

export function validatePassword(password: string): string | null {
  if (!password) return 'Please enter a password.'
  if (password.length < 8) return 'Password must be at least 8 characters.'
  return null
}

export function validateUsername(username: string): string | null {
  const value = username.trim()
  if (!value) return 'Please choose a username.'
  if (value.length < 3 || value.length > 20) return 'Username must be 3 to 20 characters.'
  if (!/^[A-Za-z0-9_]+$/.test(value)) return 'Use only letters, numbers and underscores.'
  return null
}