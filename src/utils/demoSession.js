const SESSION_KEY = 'amihan-demo-session'

export function getDemoSession() {
  try {
    const session = JSON.parse(window.sessionStorage.getItem(SESSION_KEY))
    return typeof session?.email === 'string' ? session : null
  } catch {
    return null
  }
}

export function startDemoSession(email) {
  window.sessionStorage.setItem(SESSION_KEY, JSON.stringify({ email }))
}

export function endDemoSession() {
  window.sessionStorage.removeItem(SESSION_KEY)
}
