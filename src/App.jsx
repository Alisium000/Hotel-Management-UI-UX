import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx'

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'

  return path === '/login' ? <Login /> : <Home />
}
