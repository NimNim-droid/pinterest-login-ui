// =============================================
// app/login/page.tsx
// This is your LOGIN PAGE  →  url: "/login"
// 
// "use client" means this page can use:
//   - useState (to store values like email/password)
//   - onClick, onChange (button & input events)
// =============================================

'use client'

import { useState } from 'react'
import styles from './login.module.css'

export default function LoginPage() {
  // useState = a variable that React watches for changes
  const [email, setEmail]       = useState('')       // stores email input
  const [password, setPassword] = useState('')       // stores password input
  const [showPw, setShowPw]     = useState(false)    // toggle show/hide password
  const [loading, setLoading]   = useState(false)    // button loading state
  const [message, setMessage]   = useState('')       // success/error message

  // Called when user clicks "Log in"
  function handleLogin() {
    // Validation: check if fields are empty
    if (!email || !password) {
      setMessage('error')
      setTimeout(() => setMessage(''), 2000)
      return
    }

    // Show loading state
    setLoading(true)
    setMessage('')

    // Simulate an API call (replace this with real auth later)
    setTimeout(() => {
      setLoading(false)
      setMessage('success')
    }, 1500)
  }

  // Allow pressing Enter to submit
  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Enter') handleLogin()
  }

  return (
    <div className={styles.page}>
      <div className={styles.splitLayout}>

        {/* ── LEFT SIDE: decorative panel (hidden on mobile) ── */}
        <div className={styles.decoSide}>
          <div className={styles.decoPins}>
            <div className={styles.pinCard}>🌸</div>
            <div className={styles.pinCard}>🏡</div>
            <div className={styles.pinCard}>🍜</div>
            <div className={styles.pinCard}>✈️</div>
            <div className={styles.pinCard}>👗</div>
            <div className={styles.pinCard}>🎨</div>
          </div>
          <div className={styles.decoTagline}>
            <h2>Find your next great idea</h2>
            <p>Millions of pins to inspire your next project</p>
          </div>
        </div>

        {/* ── RIGHT SIDE: login form ── */}
        <div className={styles.formSide}>

          {/* Pinterest Logo */}
          <div className={styles.logo}>
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
              <circle cx="20" cy="20" r="20" fill="#E60023"/>
              <path
                d="M20.5 8C14.15 8 9 13.15 9 19.5c0 4.77 2.87 8.88 7.02 10.72-.1-.87-.18-2.2.04-3.14.2-.85 1.33-5.64 1.33-5.64s-.34-.68-.34-1.68c0-1.57.91-2.75 2.05-2.75.97 0 1.44.73 1.44 1.6 0 .97-.62 2.43-.94 3.78-.27 1.13.56 2.04 1.66 2.04 2 0 3.53-2.1 3.53-5.14 0-2.68-1.93-4.56-4.68-4.56-3.19 0-5.06 2.39-5.06 4.86 0 .96.37 1.99.83 2.56.09.11.1.21.08.32-.08.35-.27 1.13-.31 1.28-.05.2-.17.25-.38.15-1.41-.66-2.3-2.72-2.3-4.38 0-3.56 2.59-6.83 7.47-6.83 3.92 0 6.97 2.79 6.97 6.52 0 3.89-2.45 7.01-5.85 7.01-1.14 0-2.22-.59-2.59-1.29l-.7 2.63c-.25.98-.94 2.2-1.4 2.94.56.17 1.14.26 1.74.26 6.35 0 11.5-5.15 11.5-11.5C32 13.15 26.85 8 20.5 8z"
                fill="white"
              />
            </svg>
          </div>

          <h1 className={styles.title}>Welcome to Pinterest</h1>
          <p className={styles.subtitle}>Find new ideas to try</p>

          {/* Google Button */}
          <button className={styles.oauthBtn}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            Continue with Google
          </button>

          {/* Facebook Button */}
          <button className={styles.oauthBtn}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="#1877F2">
              <path d="M24 12.073C24 5.404 18.627 0 12 0S0 5.404 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.41c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.97h-1.514c-1.491 0-1.956.93-1.956 1.874v2.25h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z"/>
            </svg>
            Continue with Facebook
          </button>

          {/* Divider */}
          <div className={styles.divider}>or</div>

          {/* Email Input */}
          <input
            className={styles.input}
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onKeyDown={handleKeyDown}
            autoComplete="email"
          />

          {/* Password Input */}
          <div className={styles.pwWrap}>
            <input
              className={styles.input}
              type={showPw ? 'text' : 'password'}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={handleKeyDown}
              autoComplete="current-password"
            />
            <button
              className={styles.pwToggle}
              onClick={() => setShowPw(!showPw)}
              type="button"
            >
              {/* Eye icon */}
              {showPw ? '🙈' : '👁️'}
            </button>
          </div>

          {/* Forgot Password */}
          <div className={styles.forgotRow}>
            <a href="#" className={styles.forgotLink}>Forgot your password?</a>
          </div>

          {/* Log In Button */}
          <button
            className={`${styles.loginBtn} ${message === 'error' ? styles.loginBtnError : ''} ${message === 'success' ? styles.loginBtnSuccess : ''}`}
            onClick={handleLogin}
            disabled={loading}
          >
            {loading ? 'Logging in…' : message === 'success' ? '✓ Welcome back!' : message === 'error' ? 'Please fill in all fields' : 'Log in'}
          </button>

          {/* Divider line */}
          <div className={styles.sepLine} />

          {/* Sign up link */}
          <p className={styles.signupText}>
            Not on Pinterest yet?{' '}
            <a href="#" className={styles.signupLink}>Sign up</a>
          </p>

          {/* Terms */}
          <p className={styles.terms}>
            By continuing, you agree to Pinterest&apos;s{' '}
            <a href="#">Terms of Service</a> and acknowledge you&apos;ve read our{' '}
            <a href="#">Privacy Policy</a>.
          </p>

        </div>
      </div>
    </div>
  )
}
