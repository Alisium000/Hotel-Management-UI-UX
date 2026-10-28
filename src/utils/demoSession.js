const SESSION_KEY = 'amihan-demo-session'

export function getDemoSession() {
  try {
    const session = JSON.parse(window.sessionStorage.getItem(SESSION_KEY))
    if (typeof session?.email !== 'string') return null

    // Sessions created before role selection remain valid customer sessions.
    return { email: session.email, role: session.role || 'customer' }
  } catch {
    return null
  }
}

export function startDemoSession(email) {
  window.sessionStorage.setItem(SESSION_KEY, JSON.stringify({ email, role: 'customer' }))
}

export function endDemoSession() {
  window.sessionStorage.removeItem(SESSION_KEY)
}
