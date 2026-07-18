import { useState } from 'react'
import { GALLERY_DATA } from '../data'

const { ITEMS: GALLERY_ITEMS, FILTERS } = GALLERY_DATA

export default function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [search, setSearch] = useState('')

  const filtered = GALLERY_ITEMS.filter(item => {
    const matchFilter = activeFilter === 'All' || item.category === activeFilter
    const matchSearch = item.title.toLowerCase().includes(search.toLowerCase()) || item.tag.toLowerCase().includes(search.toLowerCase())
    return matchFilter && matchSearch
  })

  return (
    <main style={{ paddingTop: '128px', paddingBottom: 'var(--spacing-section-gap)', minHeight: '100vh' }}>
      <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: '0 var(--spacing-margin-mobile)' }}>

        {/* Header */}
        <header style={{ marginBottom: '48px', maxWidth: '720px' }}>
          <p style={{ fontFamily: 'var(--font-label)', fontSize: '12px', fontWeight: 600, letterSpacing: '0.25em', color: 'var(--color-primary)', textTransform: 'uppercase', marginBottom: '16px' }}>VISUAL ANTHOLOGY</p>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(32px, 6vw, 84px)', fontWeight: 600, color: 'var(--color-on-surface)', lineHeight: 1.1, marginBottom: '24px' }}>
            Curated Moments of <em style={{ color: 'var(--color-primary)', fontWeight: 400 }}>Timeless Romance</em>
          </h1>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '18px', color: 'var(--color-secondary)', lineHeight: 1.7 }}>
            A photographic odyssey through 7arzz Wedding&apos;s most prestigious celebrations. Each image is a testament to meticulous planning and the quiet luxury of bespoke wedding design.
          </p>
        </header>

        {/* Filters & Search */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '24px', borderBottom: '1px solid rgba(208,197,175,0.3)', paddingBottom: '24px', marginBottom: '48px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {FILTERS.map(f => (
              <button
                key={f}
                id={`filter-${f.toLowerCase()}`}
                onClick={() => setActiveFilter(f)}
                style={{
                  fontFamily: 'var(--font-label)',
                  fontSize: '12px',
                  fontWeight: 600,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  padding: '8px 16px',
                  background: 'transparent',
                  border: 'none',
                  borderBottom: activeFilter === f ? '2px solid var(--color-primary)' : '2px solid transparent',
                  color: activeFilter === f ? 'var(--color-primary)' : 'var(--color-secondary)',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                }}
              >{f}</button>
            ))}
          </div>
          <div style={{ position: 'relative', minWidth: '240px' }}>
            <input
              type="text"
              placeholder="Search our portfolio..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{
                width: '100%',
                background: 'transparent',
                border: 'none',
                borderBottom: '1px solid var(--color-outline-variant)',
                padding: '8px 0 8px 0',
                fontFamily: 'var(--font-body)',
                fontSize: '16px',
                color: 'var(--color-on-surface)',
                outline: 'none',
                paddingRight: '32px',
                transition: 'border-color 0.3s',
              }}
              onFocus={e => e.target.style.borderBottomColor = 'var(--color-primary)'}
              onBlur={e => e.target.style.borderBottomColor = 'var(--color-outline-variant)'}
            />
            <span className="material-symbols-outlined" style={{ position: 'absolute', right: 0, bottom: '8px', color: 'var(--color-outline-variant)', fontSize: '20px' }}>search</span>
          </div>
        </div>

        {/* Masonry Gallery */}
        <div className="masonry-grid">
          {filtered.map(({ img, ratio, tag, title }) => (
            <div key={title} className="masonry-item" style={{ borderRadius: '4px', overflow: 'hidden', cursor: 'pointer', position: 'relative' }}
              onMouseEnter={e => { e.currentTarget.querySelector('[data-img]').style.transform = 'scale(1.1)'; e.currentTarget.querySelector('[data-overlay]').style.opacity = '1' }}
              onMouseLeave={e => { e.currentTarget.querySelector('[data-img]').style.transform = 'scale(1)'; e.currentTarget.querySelector('[data-overlay]').style.opacity = '0' }}
            >
              <div style={{ aspectRatio: ratio, overflow: 'hidden', position: 'relative' }}>
                <img
                  data-img
                  src={img}
                  alt={title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.7s ease', display: 'block' }}
                />
                <div data-overlay style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.2)', opacity: 0, transition: 'opacity 0.5s', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: '24px', backdropFilter: 'blur(2px)' }}>
                  <span style={{ fontFamily: 'var(--font-label)', fontSize: '10px', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'white', marginBottom: '4px' }}>{tag}</span>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '22px', fontWeight: 500, color: 'white' }}>{title}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </main>
  )
}
