import { useState } from 'react'
import { ArrowLeft, Eye, EyeOff } from 'lucide-react'
import { startAdminDemoSession, startDemoSession } from '../utils/demoSession.js'
import './Login.css'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const demoAccounts = {
  'user@gmail.com': { password: '123', role: 'customer' },
  'admin@gmail.com': { password: '123', role: 'admin' },
}

export default function Login() {
  const [passwordVisible, setPasswordVisible] = useState(false)
  const [notice, setNotice] = useState('')
  const [error, setError] = useState('')
  const [errorField, setErrorField] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const email = String(formData.get('email') || '').trim().toLowerCase()
    const password = String(formData.get('password') || '')

    setError('')
    setErrorField('')
    setNotice('')

    if (!email) {
      setErrorField('email')
      setError('Enter your email address to continue.')
      return
    }

    if (!emailPattern.test(email)) {
      setErrorField('email')
      setError('Enter a valid email address.')
      return
    }

    if (!password) {
      setErrorField('password')
      setError('Enter a password to continue.')
      return
    }

    const account = demoAccounts[email]
    if (!account || account.password !== password) {
      setErrorField('credentials')
      setError('Those demo account details were not recognized.')
      return
    }

    try {
      if (account.role === 'admin') {
        startAdminDemoSession(email)
        window.location.assign('/admin')
        return
      }

      startDemoSession(email)
      window.location.assign('/dashboard')
    } catch {
      setErrorField('')
      setError('This browser could not start a demo session. Please try again.')
    }
  }

  return (
    <main className="login-page">
      <section className="login-card" aria-labelledby="login-title">
        <a className="wordmark login-wordmark" href="/" aria-label="Amihan House home">
          <span className="wordmark__symbol" aria-hidden="true">A</span>
          <span className="wordmark__text">AMIHAN <span>HOUSE</span></span>
        </a>

        <div className="login-card__intro">
          <p className="eyebrow">A WARM WELCOME, ALWAYS</p>
          <h1 id="login-title">Welcome back</h1>
          <p>Your next escape starts here.</p>
        </div>

        <form className="login-form" onSubmit={handleSubmit} noValidate>
          <label className="login-form__field">
            <span>Email address</span>
            <input
              type="email"
              name="email"
              autoComplete="email"
              placeholder="you@example.com"
              required
              aria-invalid={errorField === 'email' || errorField === 'credentials'}
              aria-describedby={errorField === 'email' || errorField === 'credentials' ? 'login-feedback' : undefined}
            />
          </label>

          <label className="login-form__field">
            <span>Password</span>
            <span className="login-form__password">
              <input
                type={passwordVisible ? 'text' : 'password'}
                name="password"
                autoComplete="current-password"
                placeholder="Enter your password"
                required
                aria-invalid={errorField === 'password' || errorField === 'credentials'}
                aria-describedby={errorField === 'password' || errorField === 'credentials' ? 'login-feedback' : undefined}
              />
              <button
                className="login-form__visibility"
                type="button"
                aria-label={passwordVisible ? 'Hide password' : 'Show password'}
                aria-pressed={passwordVisible}
                onClick={() => setPasswordVisible((visible) => !visible)}
              >
                {passwordVisible ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </span>
          </label>

          <div className="login-form__options">
            <label className="login-form__remember">
              <input type="checkbox" name="remember" />
              <span>Remember me</span>
            </label>
            <button
              className="login-form__forgot"
              type="button"
              onClick={() => {
                setError('')
                setErrorField('')
                setNotice('Password recovery is not available on this site yet.')
              }}
            >
              Forgot password?
            </button>
          </div>

          <button className="button button--dark login-form__submit" type="submit">
            Login
          </button>
          <p id="login-feedback" className={`login-form__notice${error ? ' login-form__notice--error' : ''}`} role={error ? 'alert' : 'status'} aria-live="polite">
            {error || notice}
          </p>
        </form>

        <a className="login-card__back" href="/">
          <ArrowLeft size={15} /> Back to home
        </a>
      </section>
    </main>
  )
}
