import { useState } from 'react'
import { ArrowLeft, Eye, EyeOff } from 'lucide-react'
import { startDemoSession } from '../utils/demoSession.js'
import './Login.css'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const roles = [
  { id: 'customer', label: 'Customer' },
  { id: 'reception', label: 'Reception' },
  { id: 'kitchen_staff', label: 'Kitchen Staff' },
  { id: 'admin', label: 'Admin' },
]

export default function Login() {
  const [selectedRole, setSelectedRole] = useState(roles[0].id)
  const [passwordVisible, setPasswordVisible] = useState(false)
  const [notice, setNotice] = useState('')
  const [error, setError] = useState('')
  const [errorField, setErrorField] = useState('')
  const selectedRoleDetails = roles.find((role) => role.id === selectedRole)

  const handleRoleChange = (roleId) => {
    setSelectedRole(roleId)
    setError('')
    setErrorField('')
    setNotice('')
  }

  const handleRoleKeyDown = (event) => {
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.key)) return

    event.preventDefault()
    const currentIndex = roles.findIndex((role) => role.id === selectedRole)
    const direction = event.key === 'ArrowRight' || event.key === 'ArrowDown' ? 1 : -1
    const nextIndex = (currentIndex + direction + roles.length) % roles.length
    handleRoleChange(roles[nextIndex].id)
    event.currentTarget.parentElement.children[nextIndex].focus()
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const email = String(formData.get('email') || '').trim()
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

    if (selectedRole !== 'customer') {
      setNotice('This login portal is being prepared. Please check back soon.')
      return
    }

    try {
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
          <h1 id="login-title">{selectedRoleDetails.label} Login</h1>
          <p>{selectedRole === 'customer' ? 'Your next escape starts here.' : 'Sign in to the Amihan House portal.'}</p>
        </div>

        <fieldset className="login-role-selector">
          <legend>Choose a login role</legend>
          <div className="login-role-selector__options" role="radiogroup" aria-label="Login role">
            {roles.map((role) => (
              <button
                key={role.id}
                className={`login-role-selector__option${selectedRole === role.id ? ' login-role-selector__option--active' : ''}`}
                type="button"
                role="radio"
                aria-checked={selectedRole === role.id}
                tabIndex={selectedRole === role.id ? 0 : -1}
                onClick={() => handleRoleChange(role.id)}
                onKeyDown={handleRoleKeyDown}
              >
                {role.label}
              </button>
            ))}
          </div>
        </fieldset>

        <form className="login-form" onSubmit={handleSubmit} noValidate>
          <label className="login-form__field">
            <span>Email address</span>
            <input
              type="email"
              name="email"
              autoComplete="email"
              placeholder="you@example.com"
              required
              aria-invalid={errorField === 'email'}
              aria-describedby={errorField === 'email' ? 'login-feedback' : undefined}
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
                aria-invalid={errorField === 'password'}
                aria-describedby={errorField === 'password' ? 'login-feedback' : undefined}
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
            Log in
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
