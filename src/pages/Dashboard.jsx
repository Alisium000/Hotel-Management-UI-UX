import { ArrowRight, ArrowUpRight, LogOut, UserRound } from 'lucide-react'
import RoomCard from '../components/RoomCard.jsx'
import { rooms } from '../data/rooms.js'
import { endDemoSession, getDemoSession } from '../utils/demoSession.js'
import './Dashboard.css'

function greetingName(email) {
  const localPart = email.split('@')[0]
  const words = localPart.replace(/[._-]+/g, ' ').trim().split(/\s+/)
  return words.map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')
}

export default function Dashboard() {
  const { email } = getDemoSession()
  const name = greetingName(email)

  const handleLogout = () => {
    endDemoSession()
    window.location.assign('/')
  }

  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <div className="page-container dashboard-header__inner">
          <a className="wordmark" href="/" aria-label="Amihan House home">
            <span className="wordmark__symbol" aria-hidden="true">A</span>
            <span className="wordmark__text">AMIHAN <span>HOUSE</span></span>
          </a>
          <div className="dashboard-header__account">
            <span className="dashboard-header__email"><UserRound size={16} />{email}</span>
            <button className="dashboard-header__logout" type="button" onClick={handleLogout}>
              <LogOut size={16} /> Log out
            </button>
          </div>
        </div>
      </header>

      <main className="dashboard-main">
        <section className="dashboard-welcome page-container" aria-labelledby="dashboard-title">
          <div>
            <p className="eyebrow">YOUR AMIHAN HOUSE</p>
            <h1 id="dashboard-title">Welcome back, <em>{name || 'traveler'}.</em></h1>
            <p className="dashboard-welcome__text">
              Your own little corner to find inspiration for a slower kind of stay.
            </p>
            <a className="button button--dark" href="/#rooms">
              Explore rooms <ArrowUpRight size={16} />
            </a>
          </div>
          <p className="dashboard-welcome__note">A QUIET ESCAPE BY THE SEA</p>
        </section>

        <section className="dashboard-rooms section-pad" id="rooms" aria-labelledby="dashboard-rooms-title">
          <div className="page-container">
            <div className="dashboard-section-heading">
              <div>
                <p className="eyebrow">A PLACE OF YOUR OWN</p>
                <h2 id="dashboard-rooms-title">Find your <em>room.</em></h2>
              </div>
              <a className="text-link" href="/#rooms">See the hotel <ArrowRight size={16} /></a>
            </div>
            <div className="rooms-grid dashboard-rooms-grid">
              {rooms.map((room) => (
                <RoomCard key={room.id} room={room} linkHref={`/rooms/${room.id}?from=dashboard`} />
              ))}
            </div>
          </div>
        </section>

        <section className="dashboard-stays section-pad" aria-labelledby="dashboard-stays-title">
          <div className="page-container dashboard-stays__inner">
            <div>
              <p className="eyebrow">YOUR TIME AWAY</p>
              <h2 id="dashboard-stays-title">My stays</h2>
            </div>
            <div className="dashboard-empty">
              <span className="dashboard-empty__mark" aria-hidden="true">A</span>
              <h3>No stays just yet</h3>
              <p>When you’re ready to plan a visit, explore the rooms and imagine your time by the sea.</p>
              <a className="text-link" href="/#rooms">Browse rooms <ArrowRight size={16} /></a>
            </div>
          </div>
        </section>

        <section className="dashboard-profile" aria-label="Demo profile">
          <div className="page-container dashboard-profile__inner">
            <div>
              <p className="eyebrow">YOUR PROFILE</p>
              <h2>Demo account</h2>
              <p>{email}</p>
            </div>
            <span>This is a simulated, browser-only session. No password is saved.</span>
          </div>
        </section>
      </main>
      <footer className="dashboard-footer">
        <div className="page-container">
          <a href="/">← Back to Amihan House</a>
          <span>© {new Date().getFullYear()} Amihan House</span>
        </div>
      </footer>
    </div>
  )
}
