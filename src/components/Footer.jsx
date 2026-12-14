import { Link, useLocation } from 'react-router-dom'

export default function Footer() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'

  return (
    <footer className="site-footer">
      <div className="container-wide footer-inner">
        <Link to="/" className="footer-brand">
          <span className="brand-badge" aria-hidden="true">
            S
          </span>
          <span className="brand-name">Sahil Maths</span>
        </Link>

        <div className="footer-center">
          <strong>Sahil Maths · Tutor: Sahil</strong>
          <span>One-to-one online mathematics tutoring for Classes 6–12.</span>
        </div>

        <div className="footer-links">
          <Link to="/blog">Math Blog</Link>
          <Link to="/privacy">Privacy Policy</Link>
          <a href={isHome ? '#home' : '/#home'}>Back to top ↑</a>
        </div>
      </div>
    </footer>
  )
}
