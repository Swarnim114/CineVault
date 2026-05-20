import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useSearch } from '../context/SearchContext'
import './Navbar.css'

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/movies', label: 'Movies' },
  { to: '/tv', label: 'TV Shows' },
  { to: '/anime', label: 'Anime' },
]

export default function Navbar() {
  const location = useLocation()
  const navigate = useNavigate()
  const { query, setQuery, isOpen, setIsOpen } = useSearch()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  const handleSearch = (e) => {
    const val = e.target.value
    setQuery(val)
    if (val.trim() && location.pathname !== '/search') {
      navigate('/search')
    }
  }

  const toggleSearch = () => {
    setIsOpen(!isOpen)
    if (isOpen) {
      setQuery('')
      if (location.pathname === '/search') navigate(-1)
    }
  }

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__inner">
        {/* Logo */}
        <Link to="/" className="navbar__logo">
          <span className="navbar__logo-icon">▶</span>
          <span className="navbar__logo-text">Stream<span>Vault</span></span>
        </Link>

        {/* Desktop Nav */}
        <ul className="navbar__links">
          {NAV_LINKS.map((l) => (
            <li key={l.to}>
              <Link
                to={l.to}
                className={`navbar__link ${location.pathname === l.to ? 'active' : ''}`}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right Controls */}
        <div className="navbar__right">
          {/* Search */}
          <div className={`navbar__search ${isOpen ? 'open' : ''}`}>
            <input
              type="text"
              placeholder="Search movies, shows, anime…"
              value={query}
              onChange={handleSearch}
              className="navbar__search-input"
              autoFocus={isOpen}
            />
            <button
              className="navbar__search-btn"
              onClick={toggleSearch}
              aria-label="Toggle search"
            >
              {isOpen
                ? <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                : <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
              }
            </button>
          </div>
        </div>

        {/* Hamburger */}
        <button
          className={`navbar__hamburger ${mobileOpen ? 'open' : ''}`}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Menu"
        >
          <span /><span /><span />
        </button>
      </div>

      {/* Mobile menu */}
      <div className={`navbar__mobile ${mobileOpen ? 'open' : ''}`}>
        {NAV_LINKS.map((l) => (
          <Link
            key={l.to}
            to={l.to}
            className={`navbar__mobile-link ${location.pathname === l.to ? 'active' : ''}`}
          >
            {l.label}
          </Link>
        ))}
        <div className="navbar__mobile-search">
          <input
            type="text"
            placeholder="Search…"
            value={query}
            onChange={handleSearch}
            className="input"
          />
        </div>
      </div>
    </nav>
  )
}
