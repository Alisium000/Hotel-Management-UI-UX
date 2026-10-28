import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx'
import Dashboard from './pages/Dashboard.jsx'
import AdminDashboard from './pages/AdminDashboard.jsx'
import RoomDetails from './pages/RoomDetails.jsx'
import { getAdminDemoSession, getDemoSession } from './utils/demoSession.js'

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'

  if (path === '/login') return <Login />
  if (path === '/admin') {
    if (!getAdminDemoSession()) {
      window.location.replace('/login')
      return null
    }
    return <AdminDashboard />
  }
  const roomMatch = path.match(/^\/rooms\/([a-z0-9-]+)$/i)
  if (roomMatch) return <RoomDetails roomId={roomMatch[1]} />
  if (path === '/dashboard') {
    const session = getDemoSession()
    if (!session || session.role !== 'customer') {
      window.location.replace('/login')
      return null
    }
    return <Dashboard />
  }
  return <Home />
}
