import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'

const links = [
  { label: 'Home', href: '#home' },
  { label: 'Rooms & Suites', href: '#rooms' },
  { label: 'Amenities', href: '#amenities' },
  { label: 'About Us', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="site-header">
      <nav className="navbar page-container" aria-label="Main navigation">
        <a className="wordmark" href="#home" onClick={closeMenu} aria-label="Amihan House home">
          <span className="wordmark__symbol" aria-hidden="true">A</span>
          <span className="wordmark__text">AMIHAN <span>HOUSE</span></span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <div
          className={`navbar__links${menuOpen ? ' navbar__links--open' : ''}`}
          id="primary-navigation"
        >
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={closeMenu}>{link.label}</a>
          ))}
          <a className="button button--nav" href="#contact" onClick={closeMenu}>
            Book a Stay <ArrowUpRight size={15} strokeWidth={1.8} />
          </a>
        </div>
      </nav>
    </header>
  )
}
