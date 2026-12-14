import { Link, useLocation } from 'react-router-dom'
import { CalendarIcon } from './Icons'

export default function Header() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const isBlog = pathname.startsWith('/blog')

  return (
    <header className="site-header">
      <div className="container-wide header-inner">
        <Link to="/" className="brand-link" aria-label="Sahil Maths home">
          <span className="brand-badge" aria-hidden="true">
            S
          </span>
          <span className="brand-name">Sahil Maths</span>
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          <a href={isHome ? '#home' : '/#home'} className={`nav-link${isHome ? ' active' : ''}`}>
            Home
          </a>
          <a href={isHome ? '#about' : '/#about'} className="nav-link">
            About
          </a>
          <a href={isHome ? '#process' : '/#process'} className="nav-link">
            How It Works
          </a>
          <a href={isHome ? '#subjects' : '/#subjects'} className="nav-link">
            Subjects
          </a>
          <a href={isHome ? '#faq' : '/#faq'} className="nav-link">
            FAQ
          </a>
          <Link to="/blog" className={`nav-link${isBlog ? ' active' : ''}`}>
            Math Blog
          </Link>
        </nav>

        <div className="header-actions">
          <Link to="/blog" className="compact-blog-link">
            Math Blog
          </Link>
          <a
            href={isHome ? '#consultation-form' : '/#consultation-form'}
            className="header-cta"
            aria-label="Book a Free Consultation"
          >
            <CalendarIcon size={18} />
            <span>Book a Free Consultation</span>
          </a>
        </div>
      </div>
    </header>
  )
}
