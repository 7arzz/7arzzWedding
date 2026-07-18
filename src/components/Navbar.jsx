import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import logo from '../assets/logo.png'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navLinks = [
    { label: 'THE EXPERIENCE', to: '/' },
    { label: 'PORTFOLIO', to: '/gallery' },
    { label: 'PRICING', to: '/pricing' },
  ]

  const isActive = (to) => location.pathname === to

  return (
    <>
      <header
        style={{
          position: 'fixed',
          top: 0,
          width: '100%',
          zIndex: 50,
          height: scrolled ? '64px' : '80px',
          transition: 'height 0.4s ease, box-shadow 0.4s ease',
          boxShadow: scrolled ? '0 4px 30px rgba(115,92,0,0.06)' : 'none',
        }}
        className="glass-nav"
      >
        <nav
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            height: '100%',
            maxWidth: 'var(--container-max)',
            margin: '0 auto',
            padding: '0 var(--spacing-margin-mobile)',
          }}
        >
          {/* Logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <span
              className="mobile-only material-symbols-outlined"
              style={{ color: 'var(--color-primary)', cursor: 'pointer' }}
              onClick={() => setMenuOpen(!menuOpen)}
              id="nav-menu-btn"
            >menu</span>
            <Link
              to="/"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                textDecoration: 'none',
              }}
            >
              <img src={logo} alt="7arzz Wedding Logo" style={{ height: '40px' }} />
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '20px',
                  fontWeight: 600,
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  color: 'var(--color-primary)',
                }}
              >7arzz Wedding</span>
            </Link>
          </div>

          {/* Desktop Links */}
          <div style={{ display: 'flex', gap: '40px', alignItems: 'center' }}
            className="desktop-nav">
            {navLinks.map(link => (
              <Link
                key={link.label}
                to={link.to}
                style={{
                  fontFamily: 'var(--font-label)',
                  fontSize: '12px',
                  fontWeight: 600,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  textDecoration: 'none',
                  color: isActive(link.to) ? 'var(--color-primary)' : 'var(--color-on-surface-variant)',
                  transition: 'opacity 0.2s',
                }}
                onMouseEnter={e => e.target.style.opacity = '0.7'}
                onMouseLeave={e => e.target.style.opacity = '1'}
              >{link.label}</Link>
            ))}
          </div>

          {/* CTA Button */}
          <Link to="/booking">
            <button
              id="nav-book-btn"
              style={{
                background: 'var(--color-primary-container)',
                color: 'var(--color-on-primary-container)',
                border: 'none',
                padding: '12px 28px',
                fontFamily: 'var(--font-label)',
                fontSize: '14px',
                fontWeight: 600,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                cursor: 'pointer',
                transition: 'transform 0.2s',
              }}
              onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.02)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
            >BOOK NOW</button>
          </Link>
        </nav>
      </header>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div
          style={{
            position: 'fixed',
            top: '80px',
            left: 0,
            right: 0,
            zIndex: 49,
            background: 'rgba(252,249,248,0.95)',
            backdropFilter: 'blur(20px)',
            borderBottom: '1px solid rgba(115,92,0,0.1)',
            padding: '24px var(--spacing-margin-mobile)',
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
          }}
        >
          {navLinks.map(link => (
            <Link
              key={link.label}
              to={link.to}
              onClick={() => setMenuOpen(false)}
              style={{
                fontFamily: 'var(--font-label)',
                fontSize: '14px',
                fontWeight: 600,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                textDecoration: 'none',
                color: isActive(link.to) ? 'var(--color-primary)' : 'var(--color-on-surface-variant)',
              }}
            >{link.label}</Link>
          ))}
        </div>
      )}

      <style>{`
        @media (min-width: 769px) {
          .mobile-only { display: none !important; }
        }
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
        }
      `}</style>
    </>
  )
}
