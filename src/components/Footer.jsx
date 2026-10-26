import { Instagram, Facebook, ArrowUpRight } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a className="wordmark wordmark--footer" href="#home">
              <span className="wordmark__symbol" aria-hidden="true">A</span>
              <span className="wordmark__text">AMIHAN <span>HOUSE</span></span>
            </a>
            <p>A little closer to the things that matter. Your quiet corner by the coast.</p>
            <div className="footer-socials" aria-label="Social media">
              <a href="#contact" aria-label="Instagram"><Instagram size={17} /></a>
              <a href="#contact" aria-label="Facebook"><Facebook size={17} /></a>
            </div>
          </div>
          <div className="footer-column">
            <h3>Explore</h3>
            <a href="#about">Our story</a>
            <a href="#rooms">Rooms & suites</a>
            <a href="#amenities">Amenities</a>
            <a href="#testimonials">The Amihan feeling</a>
          </div>
          <div className="footer-column">
            <h3>Find your rhythm</h3>
            <p>Thoughtful rooms, quiet corners, and easygoing moments by the sea.</p>
            <a href="#rooms">Explore rooms & suites</a>
            <a href="#amenities">Discover the amenities</a>
          </div>
          <a className="footer-cta" href="#rooms">
            Your time by the sea
            <span>Find your kind of escape <ArrowUpRight size={16} /></span>
          </a>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Amihan House. All rights reserved.</p>
          <a href="#home">Back to top ↑</a>
        </div>
      </div>
    </footer>
  )
}
