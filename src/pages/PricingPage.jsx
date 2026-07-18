import { Link } from 'react-router-dom'
import { PRICING_DATA } from '../data'

const { PACKAGES, IMG1, IMG2 } = PRICING_DATA

export default function PricingPage() {
  return (
    <main style={{ paddingTop: '80px', minHeight: '100vh', background: 'var(--color-background)' }}>
      {/* Hero */}
      <section style={{ padding: '96px var(--spacing-margin-mobile)', maxWidth: 'var(--container-max)', margin: '0 auto', textAlign: 'center' }}>
        <span style={{ fontFamily: 'var(--font-label)', fontSize: '12px', fontWeight: 600, letterSpacing: '0.3em', color: 'var(--color-primary)', textTransform: 'uppercase', display: 'block', marginBottom: '24px' }}>INVESTMENT & CURATION</span>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(40px, 7vw, 84px)', fontWeight: 600, letterSpacing: '-0.01em', color: 'var(--color-on-surface)', marginBottom: '32px', lineHeight: 1.1 }}>Unforgettable Beginnings</h1>
        <p style={{ fontFamily: 'var(--font-body)', fontSize: '18px', color: 'var(--color-secondary)', maxWidth: '640px', margin: '0 auto', lineHeight: 1.7 }}>
          Discover a suite of wedding collections tailored to the most discerning tastes. Every detail is handled with architectural precision and romantic grace.
        </p>
      </section>

      {/* Pricing Cards */}
      <section style={{ paddingBottom: 'var(--spacing-section-gap)', padding: '0 var(--spacing-margin-mobile) var(--spacing-section-gap)', maxWidth: 'var(--container-max)', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '24px', alignItems: 'start' }}>
          {PACKAGES.map(({ tier, name, price, featured, features, cta }) => (
            <div
              key={name}
              id={`pricing-${name.toLowerCase()}`}
              className={featured ? 'glass-card luxury-shadow-gold' : 'glass-card luxury-shadow'}
              style={{
                padding: '32px',
                borderRadius: '8px',
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
                border: featured ? '2px solid var(--color-primary)' : '1px solid rgba(208,197,175,0.3)',
                position: 'relative',
                transform: featured ? 'scale(1.05)' : 'scale(1)',
                zIndex: featured ? 10 : 1,
                transition: 'box-shadow 0.5s, transform 0.3s',
              }}
              onMouseEnter={e => { if (!featured) e.currentTarget.style.transform = 'translateY(-8px)' }}
              onMouseLeave={e => { if (!featured) e.currentTarget.style.transform = 'translateY(0)' }}
            >
              {featured && (
                <div className="gold-shimmer" style={{ position: 'absolute', top: '-16px', left: '50%', transform: 'translateX(-50%)', padding: '4px 24px', borderRadius: '999px' }}>
                  <span style={{ fontFamily: 'var(--font-label)', fontSize: '10px', fontWeight: 600, color: 'var(--color-on-primary-container)', letterSpacing: '0.15em', whiteSpace: 'nowrap', textTransform: 'uppercase' }}>MOST COVETED</span>
                </div>
              )}
              <div style={{ marginBottom: '32px' }}>
                <span style={{ fontFamily: 'var(--font-label)', fontSize: '12px', fontWeight: 600, letterSpacing: '0.1em', color: featured ? 'var(--color-primary)' : 'rgba(94,94,92,0.6)', textTransform: 'uppercase', display: 'block', marginBottom: '8px' }}>{tier}</span>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '24px', fontWeight: 500, color: 'var(--color-on-surface)' }}>{name}</h3>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px', marginTop: '16px' }}>
                  <span style={{ fontFamily: 'var(--font-body)', fontSize: '16px', color: 'var(--color-secondary)' }}>$</span>
                  <span style={{ fontFamily: 'var(--font-display)', fontSize: '36px', fontWeight: 600, color: featured ? 'var(--color-primary)' : 'var(--color-on-surface)' }}>{price}</span>
                </div>
              </div>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '16px', flexGrow: 1, marginBottom: '32px' }}>
                {features.map(f => (
                  <li key={f} style={{ display: 'flex', alignItems: 'center', gap: '12px', fontFamily: 'var(--font-body)', fontSize: '16px', color: featured ? 'var(--color-on-surface)' : 'var(--color-secondary)' }}>
                    <span className="material-symbols-outlined filled" style={{ color: featured ? 'var(--color-primary)' : 'rgba(115,92,0,0.6)', fontSize: '18px' }}>check_circle</span>
                    {f}
                  </li>
                ))}
              </ul>
              <Link to="/booking">
                <button style={{
                  width: '100%',
                  padding: '16px',
                  fontFamily: 'var(--font-label)',
                  fontSize: '14px',
                  fontWeight: 600,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  transition: 'all 0.3s',
                  background: featured ? 'var(--color-primary)' : 'transparent',
                  color: featured ? 'var(--color-on-primary)' : 'var(--color-primary)',
                  border: featured ? 'none' : '1px solid rgba(115,92,0,0.2)',
                  boxShadow: featured ? '0 8px 24px rgba(115,92,0,0.2)' : 'none',
                }}
                  onMouseEnter={e => {
                    if (featured) { e.currentTarget.style.boxShadow = '0 12px 32px rgba(115,92,0,0.3)'; e.currentTarget.style.transform = 'translateY(-2px)' }
                    else { e.currentTarget.style.background = 'rgba(115,92,0,0.05)' }
                  }}
                  onMouseLeave={e => {
                    if (featured) { e.currentTarget.style.boxShadow = '0 8px 24px rgba(115,92,0,0.2)'; e.currentTarget.style.transform = 'none' }
                    else { e.currentTarget.style.background = 'transparent' }
                  }}
                >{cta}</button>
              </Link>
            </div>
          ))}
        </div>
        <div style={{ marginTop: '100px', display: 'flex', justifyContent: 'center' }}>
          <button style={{ display: 'flex', alignItems: 'center', gap: '16px', background: 'none', border: 'none', cursor: 'pointer' }}
            onMouseEnter={e => e.currentTarget.querySelector('[data-text]').style.color = 'var(--color-primary)'}
            onMouseLeave={e => e.currentTarget.querySelector('[data-text]').style.color = 'var(--color-secondary)'}
          >
            <span data-text style={{ fontFamily: 'var(--font-label)', fontSize: '12px', fontWeight: 600, letterSpacing: '0.2em', color: 'var(--color-secondary)', textTransform: 'uppercase', transition: 'color 0.3s' }}>COMPARE ALL FEATURES</span>
            <div style={{ width: '48px', height: '48px', borderRadius: '50%', border: '1px solid rgba(115,92,0,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span className="material-symbols-outlined" style={{ color: 'var(--color-primary)' }}>expand_more</span>
            </div>
          </button>
        </div>
      </section>

      {/* Gallery Images */}
      <section style={{ paddingBottom: 'var(--spacing-section-gap)', maxWidth: 'var(--container-max)', margin: '0 auto', padding: '0 var(--spacing-margin-mobile) var(--spacing-section-gap)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '7fr 5fr', gap: '24px' }} className="pricing-imgs">
          {[{ img: IMG1, ratio: '16/9', tag: 'THE EXPERIENCE', title: 'Unrivaled Atmosphere', mt: 0 },
            { img: IMG2, ratio: '4/5', tag: 'THE DETAILS', title: 'Curated Excellence', mt: 96 }].map(({ img, ratio, tag, title, mt }) => (
            <div key={title} style={{ aspectRatio: ratio, overflow: 'hidden', borderRadius: '8px', position: 'relative', marginTop: mt, boxShadow: '0 20px 60px rgba(0,0,0,0.12)', cursor: 'pointer' }}
              onMouseEnter={e => e.currentTarget.querySelector('img').style.transform = 'scale(1.05)'}
              onMouseLeave={e => e.currentTarget.querySelector('img').style.transform = 'scale(1)'}
            >
              <img src={img} alt={title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.7s ease', display: 'block' }} />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(27,28,28,0.4), transparent)' }} />
              <div style={{ position: 'absolute', bottom: '40px', left: '40px', color: 'white' }}>
                <p style={{ fontFamily: 'var(--font-label)', fontSize: '11px', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '8px' }}>{tag}</p>
                <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '24px', fontWeight: 500 }}>{title}</h4>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section style={{ background: 'var(--color-surface-container-low)', padding: 'var(--spacing-section-gap) var(--spacing-margin-mobile)', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: '1px', height: '128px', background: 'linear-gradient(to bottom, rgba(115,92,0,0.4), transparent)' }} />
        <div style={{ maxWidth: '640px', margin: '0 auto' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px,5vw,42px)', fontWeight: 500, color: 'var(--color-on-surface)', marginBottom: '32px' }}>Ready to begin your journey?</h2>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '18px', color: 'var(--color-secondary)', marginBottom: '48px', lineHeight: 1.6 }}>Consult with our lead planners to tailor a package that fits your unique vision and legacy.</p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/booking"><button id="pricing-cta-book" style={{ background: 'var(--color-primary)', color: 'white', border: 'none', padding: '20px 48px', fontFamily: 'var(--font-label)', fontSize: '14px', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', cursor: 'pointer', boxShadow: '0 8px 32px rgba(115,92,0,0.2)', transition: 'all 0.3s' }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 12px 40px rgba(115,92,0,0.3)'; e.currentTarget.style.transform = 'translateY(-2px)' }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow = '0 8px 32px rgba(115,92,0,0.2)'; e.currentTarget.style.transform = 'none' }}
            >BOOK CONSULTATION</button></Link>
            <Link to="/gallery"><button style={{ background: 'transparent', border: '1px solid var(--color-outline)', color: 'var(--color-on-surface-variant)', padding: '20px 48px', fontFamily: 'var(--font-label)', fontSize: '14px', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', cursor: 'pointer', transition: 'background 0.2s' }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(228,226,225,0.5)'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >VIEW PORTFOLIO</button></Link>
          </div>
        </div>
      </section>
      <style>{`
        @media (max-width: 768px) {
          .pricing-imgs { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </main>
  )
}
