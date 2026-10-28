const SESSION_KEY = 'amihan-demo-session'
const ADMIN_SESSION_KEY = 'amihan-admin-demo-session'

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
  window.sessionStorage.removeItem(ADMIN_SESSION_KEY)
  window.sessionStorage.setItem(SESSION_KEY, JSON.stringify({ email, role: 'customer' }))
}

export function endDemoSession() {
  window.sessionStorage.removeItem(SESSION_KEY)
}

export function getAdminDemoSession() {
  try {
    const session = JSON.parse(window.sessionStorage.getItem(ADMIN_SESSION_KEY))
    return typeof session?.email === 'string' && session.role === 'admin' ? session : null
  } catch {
    return null
  }
}

export function startAdminDemoSession(email) {
  window.sessionStorage.removeItem(SESSION_KEY)
  window.sessionStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify({ email, role: 'admin' }))
}

export function endAdminDemoSession() {
  window.sessionStorage.removeItem(ADMIN_SESSION_KEY)
}
