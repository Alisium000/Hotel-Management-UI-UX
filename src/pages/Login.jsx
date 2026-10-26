import { useState } from 'react'
import { ArrowLeft, Eye, EyeOff } from 'lucide-react'
import './Login.css'

export default function Login() {
  const [passwordVisible, setPasswordVisible] = useState(false)
  const [notice, setNotice] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    setNotice('Account sign-in is not connected on this site yet.')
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

        <form className="login-form" onSubmit={handleSubmit}>
          <label className="login-form__field">
            <span>Email address</span>
            <input
              type="email"
              name="email"
              autoComplete="email"
              placeholder="you@example.com"
              required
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
              onClick={() => setNotice('Password recovery is not available on this site yet.')}
            >
              Forgot password?
            </button>
          </div>

          <button className="button button--dark login-form__submit" type="submit">
            Log in
          </button>
          <p className="login-form__notice" role="status" aria-live="polite">{notice}</p>
        </form>

        <a className="login-card__back" href="/">
          <ArrowLeft size={15} /> Back to home
        </a>
      </section>
    </main>
  )
}
