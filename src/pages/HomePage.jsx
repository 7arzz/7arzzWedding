import { useState } from 'react'
import { Link } from 'react-router-dom'
import { HOME_DATA, TESTIMONIALS_DATA } from '../data'

const { HERO_IMG, ABOUT_IMG, SVC_IMGS, SERVICES, WHY } = HOME_DATA

export default function HomePage() {
  const [activeIdx, setActiveIdx] = useState(0)
  const total = TESTIMONIALS_DATA.length
  const prev = () => setActiveIdx(i => (i - 1 + total) % total)
  const next = () => setActiveIdx(i => (i + 1) % total)
  const t = TESTIMONIALS_DATA[activeIdx]
  return (
    <main>
      {/* Hero */}
      <section style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0 }}>
          <div style={{ width: '100%', height: '100%', backgroundImage: `url('${HERO_IMG}')`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
          <div className="hero-overlay" style={{ position: 'absolute', inset: 0 }} />
        </div>
        <div style={{ position: 'relative', zIndex: 1, textAlign: 'center', padding: '0 var(--spacing-margin-mobile)', maxWidth: '900px' }}>
          <h1 className="animate-fadeInUp-d1" style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(40px, 7vw, 84px)', fontWeight: 600, letterSpacing: '-0.02em', color: 'var(--color-on-surface)', marginBottom: '24px', lineHeight: 1.1 }}>
            Creating Timeless Wedding Memories
          </h1>
          <p className="animate-fadeInUp-d2" style={{ fontFamily: 'var(--font-body)', fontSize: '18px', color: 'var(--color-secondary)', marginBottom: '32px', maxWidth: '680px', margin: '0 auto 32px', lineHeight: 1.6 }}>
            Your dream wedding deserves flawless planning. We curate high-end experiences that reflect your unique love story through architectural design and bespoke coordination.
          </p>
          <div className="animate-fadeInUp-d3" style={{ display: 'flex', gap: '24px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/booking">
              <button id="hero-book-btn" style={{ background: 'var(--color-primary)', color: 'var(--color-on-primary)', border: 'none', padding: '20px 40px', fontFamily: 'var(--font-label)', fontSize: '14px', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', cursor: 'pointer', boxShadow: '0 20px 40px rgba(0,0,0,0.15)', transition: 'opacity 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.opacity = '0.9'}
                onMouseLeave={e => e.currentTarget.style.opacity = '1'}
              >Book Consultation</button>
            </Link>
            <Link to="/gallery">
              <button id="hero-gallery-btn" style={{ background: 'transparent', color: 'var(--color-primary)', border: '1px solid var(--color-primary)', padding: '20px 40px', fontFamily: 'var(--font-label)', fontSize: '14px', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', cursor: 'pointer', transition: 'background 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(115,92,0,0.05)'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >Explore Gallery</button>
            </Link>
          </div>
        </div>
      </section>

      {/* Logo Slider */}
      <section style={{ padding: '80px 0', background: 'var(--color-surface-container-lowest)', overflow: 'hidden', borderTop: '1px solid rgba(208,197,175,0.2)', borderBottom: '1px solid rgba(208,197,175,0.2)' }}>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <span style={{ fontFamily: 'var(--font-label)', fontSize: '12px', fontWeight: 600, letterSpacing: '0.3em', color: 'var(--color-primary)', textTransform: 'uppercase' }}>Trusted By Leading Publications</span>
        </div>
        <div className="infinite-scroll">
          {[...Array(2)].map((_, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-around', width: '1250px', opacity: 0.4, filter: 'grayscale(1)', transition: 'all 0.3s' }}
              onMouseEnter={e => { e.currentTarget.style.opacity = '1'; e.currentTarget.style.filter = 'grayscale(0)' }}
              onMouseLeave={e => { e.currentTarget.style.opacity = '0.4'; e.currentTarget.style.filter = 'grayscale(1)' }}
            >
              {['VOGUE', "Harper's BAZAAR", 'ELLE', 'BRIDES', 'The Knot'].map(pub => (
                <span key={pub} style={{ fontFamily: 'var(--font-display)', fontSize: '22px', fontWeight: 700, whiteSpace: 'nowrap' }}>{pub}</span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section style={{ padding: 'var(--spacing-section-gap) var(--spacing-margin-mobile)', maxWidth: 'var(--container-max)', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '80px', alignItems: 'center' }}>
          <div style={{ position: 'relative' }}>
            <div style={{ aspectRatio: '4/5', backgroundImage: `url('${ABOUT_IMG}')`, backgroundSize: 'cover', backgroundPosition: 'center', boxShadow: '0 40px 80px rgba(0,0,0,0.12)' }} />
            <div style={{ position: 'absolute', bottom: '-40px', right: '-40px', background: 'var(--color-primary-container)', padding: '40px', display: 'none' }} className="stat-badge">
              <p style={{ fontFamily: 'var(--font-display)', fontSize: '36px', fontWeight: 600, color: 'var(--color-on-primary-container)' }}>1000+</p>
              <p style={{ fontFamily: 'var(--font-label)', fontSize: '12px', letterSpacing: '0.2em', color: 'var(--color-on-primary-container)' }}>HAPPY COUPLES</p>
            </div>
          </div>
          <div>
            <span style={{ fontFamily: 'var(--font-label)', fontSize: '12px', fontWeight: 600, letterSpacing: '0.2em', color: 'var(--color-primary)', textTransform: 'uppercase', display: 'block', marginBottom: '16px' }}>OUR PHILOSOPHY</span>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: 600, color: 'var(--color-on-surface)', marginBottom: '32px', lineHeight: 1.2 }}>Crafting Weddings as Unique as Your Signature</h2>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '18px', color: 'var(--color-secondary)', marginBottom: '32px', lineHeight: 1.7 }}>
              Since 2012, 7arzz Wedding has been the premier choice for couples who value architectural precision and emotional depth. We don&apos;t just plan events; we architect memories that linger in the soul long after the last dance.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px', borderTop: '1px solid rgba(208,197,175,0.3)', paddingTop: '32px' }}>
              {[['12+', 'Years of Excellence'], ['15', 'Global Awards']].map(([num, label]) => (
                <div key={label}>
                  <p style={{ fontFamily: 'var(--font-display)', fontSize: '32px', fontWeight: 600, color: 'var(--color-primary)', marginBottom: '8px' }}>{num}</p>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: '16px', color: 'var(--color-secondary)' }}>{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section style={{ padding: 'var(--spacing-section-gap) 0', background: 'var(--color-surface-container-low)' }}>
        <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: '0 var(--spacing-margin-mobile)' }}>
          <div style={{ textAlign: 'center', marginBottom: '80px' }}>
            <span style={{ fontFamily: 'var(--font-label)', fontSize: '12px', fontWeight: 600, letterSpacing: '0.2em', color: 'var(--color-primary)', textTransform: 'uppercase', display: 'block', marginBottom: '16px' }}>WHY 7ARZZ WEDDING</span>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 500, color: 'var(--color-on-surface)' }}>The Standard of Luxury</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '32px' }}>
            {WHY.map(({ icon, title, desc }) => (
              <div key={title} id={`why-card-${icon}`} style={{ background: 'var(--color-surface)', padding: '48px', transition: 'all 0.5s', border: '1px solid rgba(208,197,175,0.1)', cursor: 'default' }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = 'var(--color-primary)'
                  e.currentTarget.querySelectorAll('[data-text]').forEach(el => el.style.color = 'white')
                  e.currentTarget.querySelector('[data-icon]').style.color = 'white'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = 'var(--color-surface)'
                  e.currentTarget.querySelectorAll('[data-text]').forEach(el => el.style.color = '')
                  e.currentTarget.querySelector('[data-icon]').style.color = ''
                }}
              >
                <span className="material-symbols-outlined filled" data-icon style={{ fontSize: '36px', color: 'var(--color-primary)', display: 'block', marginBottom: '32px', transition: 'color 0.5s' }}>{icon}</span>
                <h3 data-text style={{ fontFamily: 'var(--font-display)', fontSize: '24px', fontWeight: 500, color: 'var(--color-on-surface)', marginBottom: '16px', transition: 'color 0.5s' }}>{title}</h3>
                <p data-text style={{ fontFamily: 'var(--font-body)', fontSize: '16px', color: 'var(--color-secondary)', lineHeight: 1.6, transition: 'color 0.5s' }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section style={{ padding: 'var(--spacing-section-gap) var(--spacing-margin-mobile)', maxWidth: 'var(--container-max)', margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '80px', flexWrap: 'wrap', gap: '32px' }}>
          <div style={{ maxWidth: '480px' }}>
            <span style={{ fontFamily: 'var(--font-label)', fontSize: '12px', fontWeight: 600, letterSpacing: '0.2em', color: 'var(--color-primary)', textTransform: 'uppercase', display: 'block', marginBottom: '16px' }}>CURATED SERVICES</span>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 500, color: 'var(--color-on-surface)' }}>Comprehensive Excellence for Every Chapter</h2>
          </div>
          <button style={{ fontFamily: 'var(--font-label)', fontSize: '14px', fontWeight: 600, color: 'var(--color-primary)', background: 'none', border: 'none', borderBottom: '1px solid var(--color-primary)', paddingBottom: '4px', cursor: 'pointer', letterSpacing: '0.05em' }}>VIEW ALL SERVICES</button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '32px' }}>
          {SERVICES.map(({ title, desc }, i) => (
            <div key={title} style={{ position: 'relative', overflow: 'hidden', height: '500px', cursor: 'pointer' }}
              onMouseEnter={e => e.currentTarget.querySelector('[data-bg]').style.transform = 'scale(1.1)'}
              onMouseLeave={e => e.currentTarget.querySelector('[data-bg]').style.transform = 'scale(1)'}
            >
              <div data-bg style={{ position: 'absolute', inset: 0, backgroundImage: `url('${SVC_IMGS[i]}')`, backgroundSize: 'cover', backgroundPosition: 'center', transition: 'transform 0.7s ease' }} />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(27,28,28,0.8), transparent)' }} />
              <div style={{ position: 'absolute', inset: 0, padding: '32px', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
                <div className="glass-card" style={{ padding: '24px', transform: 'translateY(4px)', transition: 'transform 0.5s' }}>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '24px', fontWeight: 500, color: 'var(--color-on-surface)', marginBottom: '8px' }}>{title}</h3>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: '16px', color: 'var(--color-on-surface-variant)', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ padding: 'var(--spacing-section-gap) 0', background: 'var(--color-surface-bright)' }}>
        <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: '0 var(--spacing-margin-mobile)' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '80px', flexWrap: 'wrap' }} className="testimonial-grid">
            <div>
              <span style={{ fontFamily: 'var(--font-label)', fontSize: '12px', fontWeight: 600, letterSpacing: '0.2em', color: 'var(--color-primary)', textTransform: 'uppercase', display: 'block', marginBottom: '16px' }}>OUR LEGACY</span>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px,4vw,42px)', fontWeight: 500, color: 'var(--color-on-surface)', marginBottom: '32px' }}>What Our Couples Say</h2>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '18px', color: 'var(--color-secondary)', marginBottom: '40px', lineHeight: 1.6 }}>We pride ourselves on relationships that last long after the celebration is over.</p>
              <div style={{ display: 'flex', gap: '16px', marginBottom: '32px' }}>
                {[['arrow_back', prev], ['arrow_forward', next]].map(([icon, fn]) => (
                  <button key={icon} onClick={fn} style={{ width: '56px', height: '56px', border: '1px solid var(--color-primary)', background: 'transparent', color: 'var(--color-primary)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s' }}
                    onMouseEnter={e => { e.currentTarget.style.background = 'var(--color-primary)'; e.currentTarget.querySelector('span').style.color = 'white' }}
                    onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.querySelector('span').style.color = 'var(--color-primary)' }}
                  >
                    <span className="material-symbols-outlined" style={{ color: 'var(--color-primary)', transition: 'color 0.2s' }}>{icon}</span>
                  </button>
                ))}
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                {TESTIMONIALS_DATA.map((_, i) => (
                  <button key={i} onClick={() => setActiveIdx(i)} style={{ width: i === activeIdx ? '28px' : '8px', height: '8px', borderRadius: '4px', background: i === activeIdx ? 'var(--color-primary)' : 'rgba(115,92,0,0.25)', border: 'none', cursor: 'pointer', transition: 'all 0.3s', padding: 0 }} />
                ))}
              </div>
            </div>
            <div>
              <div key={activeIdx} style={{ background: 'white', padding: '48px', boxShadow: '0 20px 60px rgba(0,0,0,0.08)', borderLeft: '4px solid var(--color-primary)', animation: 'fadeInUp 0.4s ease' }}>
                <div style={{ display: 'flex', gap: '4px', marginBottom: '32px' }}>
                  {[...Array(t.rating)].map((_, i) => <span key={i} className="material-symbols-outlined filled" style={{ color: 'var(--color-primary)' }}>star</span>)}
                </div>
                <p style={{ fontFamily: 'var(--font-display)', fontSize: '22px', fontWeight: 400, fontStyle: 'italic', color: 'var(--color-on-surface)', marginBottom: '40px', lineHeight: 1.6 }}>
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <span style={{ fontFamily: 'var(--font-display)', fontSize: '18px', fontWeight: 600, color: 'white', lineHeight: 1 }}>{t.name.charAt(0)}</span>
                  </div>
                  <div>
                    <p style={{ fontFamily: 'var(--font-label)', fontSize: '12px', fontWeight: 700, letterSpacing: '0.1em', color: 'var(--color-on-surface)', textTransform: 'uppercase' }}>{t.name}</p>
                    <p style={{ fontFamily: 'var(--font-body)', fontSize: '14px', color: 'var(--color-secondary)' }}>{t.location}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <style>{`
        @media (max-width: 768px) {
          .testimonial-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </main>
  )
}
