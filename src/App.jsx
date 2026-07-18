import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import GalleryPage from './pages/GalleryPage'
import BookingPage from './pages/BookingPage'
import PricingPage from './pages/PricingPage'
import { Link } from 'react-router-dom'

// Mobile Bottom Nav
function MobileNav() {
  const loc = useLocation()
  const items = [
    { icon: 'home', label: 'Home', to: '/' },
    { icon: 'payments', label: 'Pricing', to: '/pricing' },
    { icon: 'auto_awesome', label: 'Gallery', to: '/gallery' },
    { icon: 'edit_calendar', label: 'Book', to: '/booking' },
  ]
  return (
    <nav style={{
      position: 'fixed', bottom: 0, left: 0, width: '100%',
      display: 'flex', justifyContent: 'space-around', alignItems: 'center',
      padding: '12px 24px', background: 'rgba(252,249,248,0.8)',
      backdropFilter: 'blur(32px)', borderTop: '1px solid rgba(115,92,0,0.1)',
      zIndex: 50,
    }} className="mobile-nav">
      {items.map(({ icon, label, to }) => {
        const active = loc.pathname === to
        return (
          <Link key={to} to={to} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textDecoration: 'none', color: active ? 'var(--color-primary)' : 'rgba(94,94,92,0.6)', transition: 'transform 0.2s' }}
            onMouseDown={e => e.currentTarget.style.transform = 'scale(0.9)'}
            onMouseUp={e => e.currentTarget.style.transform = 'scale(1)'}
          >
            <span className={`material-symbols-outlined ${active ? 'filled' : ''}`}>{icon}</span>
            <span style={{ fontFamily: 'var(--font-label)', fontSize: '10px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '4px' }}>{label}</span>
          </Link>
        )
      })}
    </nav>
  )
}

function Layout() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/booking" element={<BookingPage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="*" element={
          <div style={{ minHeight: '80vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '24px', paddingTop: '80px' }}>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '96px', color: 'var(--color-primary)', lineHeight: 1 }}>404</h1>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '18px', color: 'var(--color-secondary)' }}>This page does not exist.</p>
            <Link to="/" style={{ fontFamily: 'var(--font-label)', fontSize: '14px', color: 'var(--color-primary)', textDecoration: 'none', border: '1px solid var(--color-primary)', padding: '12px 32px', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Return Home</Link>
          </div>
        } />
      </Routes>
      <Footer />
      <MobileNav />
      <style>{`
        @media (min-width: 769px) { .mobile-nav { display: none !important; } }
        @media (max-width: 768px) { body { padding-bottom: 72px; } }
      `}</style>
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  )
}
