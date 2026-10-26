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
            <div className="footer-socials" aria-label="Social media (sample links)">
              <a href="#contact" aria-label="Instagram, sample link"><Instagram size={17} /></a>
              <a href="#contact" aria-label="Facebook, sample link"><Facebook size={17} /></a>
            </div>
          </div>
          <div className="footer-column">
            <h3>Explore</h3>
            <a href="#about">Our story</a>
            <a href="#rooms">Rooms & suites</a>
            <a href="#amenities">Amenities</a>
            <a href="#testimonials">Guest notes</a>
          </div>
          <div className="footer-column">
            <h3>Say hello</h3>
            <p>123 Placeholder Shoreline<br />Sample City, Philippines</p>
            <a href="mailto:hello@example.com">hello@example.com</a>
            <a href="tel:+630000000000">+63 (0)00 000 0000</a>
          </div>
          <a className="footer-cta" href="#contact">
            Have a question?
            <span>We’d love to hear from you <ArrowUpRight size={16} /></span>
          </a>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Amihan House. Concept website for demonstration.</p>
          <a href="#home">Back to top ↑</a>
        </div>
      </div>
    </footer>
  )
}
