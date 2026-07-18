import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer style={{
      background: 'var(--color-surface-container-lowest)',
      borderTop: '1px solid rgba(208,197,175,0.3)',
      padding: 'var(--spacing-section-gap) 0 40px',
    }}>
      <div style={{
        maxWidth: 'var(--container-max)',
        margin: '0 auto',
        padding: '0 var(--spacing-margin-mobile)',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
        gap: '40px',
      }}>
        {/* Brand */}
        <div>
          <div style={{
            fontFamily: 'var(--font-display)',
            fontSize: '28px',
            fontWeight: 600,
            color: 'var(--color-primary)',
            letterSpacing: '0.15em',
            marginBottom: '16px',
            textTransform: 'uppercase',
          }}>7ARZZ WEDDING</div>
          <p style={{
            fontFamily: 'var(--font-body)',
            fontSize: '16px',
            color: 'var(--color-secondary)',
            lineHeight: 1.6,
            maxWidth: '240px',
          }}>Redefining the wedding experience through architectural design and bespoke planning.</p>
        </div>

        {/* Explore */}
        <div>
          <h4 style={{ fontFamily: 'var(--font-label)', fontSize: '12px', fontWeight: 600, letterSpacing: '0.15em', color: 'var(--color-primary)', textTransform: 'uppercase', marginBottom: '24px' }}>EXPLORE</h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {[['The Experience', '/'], ['Portfolio', '/gallery'], ['Pricing', '/pricing']].map(([label, to]) => (
              <li key={label}>
                <Link to={to} style={{ fontFamily: 'var(--font-body)', fontSize: '16px', color: 'var(--color-secondary)', textDecoration: 'none', transition: 'color 0.2s' }}
                  onMouseEnter={e => e.target.style.color = 'var(--color-primary)'}
                  onMouseLeave={e => e.target.style.color = 'var(--color-secondary)'}
                >{label}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Concierge & Newsletter sections removed */}
      </div>

      <div style={{
        borderTop: '1px solid rgba(208,197,175,0.15)',
        marginTop: '60px',
        paddingTop: '24px',
        textAlign: 'center',
      }}>
        <p style={{ fontFamily: 'var(--font-label)', fontSize: '10px', letterSpacing: '0.2em', color: 'rgba(94,94,92,0.6)', textTransform: 'uppercase' }}>
          © 2024 7ARZZ WEDDINGS. ALL RIGHTS RESERVED.
        </p>
      </div>
    </footer>
  )
}
