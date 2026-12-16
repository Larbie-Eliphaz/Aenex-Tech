import { useState } from 'react'
import { Navigate, useLocation } from 'react-router'
import Logo from '@/components/ui/Logo/Logo'
import Button from '@/components/ui/Button/Button'
import Seo from '@/components/Seo/Seo'
import { useAuth } from '@/features/auth/useAuth'
import './AdminLogin.css'

export default function AdminLogin() {
  const { user, login } = useAuth()
  const location = useLocation()
  const from = location.state?.from ?? '/admin/posts'

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)

  // Already logged in, or just logged in: go where they were headed
  if (user) return <Navigate to={from} replace />

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setSending(true)
    try {
      await login(email.trim(), password)
    } catch (err) {
      setError(err.message)
      setSending(false)
    }
  }

  return (
    <main className="login">
      <Seo title="Admin login" noindex />

      <form className="login__card" onSubmit={handleSubmit}>
        <Logo />
        <h1 className="login__title">Team login</h1>

        <div className="login__field">
          <label htmlFor="login-email">Email</label>
          <input
            id="login-email"
            type="email"
            autoComplete="username"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="login__field">
          <label htmlFor="login-password">Password</label>
          <input
            id="login-password"
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        {error && <p className="login__error" role="alert">{error}</p>}

        <Button type="submit" disabled={sending}>
          {sending ? 'Logging in…' : 'Log in'}
        </Button>
      </form>
    </main>
  )
}