import React from 'react'
import { Heart, Sparkles, Gift } from 'lucide-react'

export default function Footer({ onNavigate }) {
  const navigateTo = (route) => {
    if (onNavigate) {
      onNavigate(route)
    } else {
      window.location.hash = `#/${route === 'home' ? '' : route}`
    }
  }

  return (
    <footer
      style={{
        backgroundColor: '#ffffff',
        borderTop: '1px solid var(--color-border)',
        padding: '40px 0 30px 0',
        marginTop: '60px'
      }}
    >
      <div className="container" style={{ textAlign: 'center' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
          <div
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '8px',
              background: 'linear-gradient(135deg, #ff8fa3, #ffd166)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <Gift size={18} color="#ffffff" />
          </div>
          <span style={{ fontFamily: 'var(--font-heading)', fontSize: '1.25rem', fontWeight: 700, color: '#33213a' }}>
            Surprise<span style={{ color: '#ff758f' }}>Craft</span>
          </span>
        </div>

        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', maxWidth: '480px', margin: '0 auto 20px auto' }}>
          Making birthdays, anniversaries, and friendship moments unforgettable with personalized interactive surprises and sweet wishes.
        </p>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap', marginBottom: '24px' }}>
          <button
            type="button"
            onClick={() => navigateTo('create')}
            className="btn btn-outline btn-sm"
          >
            🎁 Create a Surprise
          </button>
          <button
            type="button"
            onClick={() => navigateTo('simple')}
            className="btn btn-outline btn-sm"
          >
            ✍️ Simple Message
          </button>
          <button
            type="button"
            onClick={() => navigateTo('my-surprises')}
            className="btn btn-outline btn-sm"
          >
            💌 My Saved Surprises
          </button>
        </div>

        <div style={{ fontSize: '0.8rem', color: '#9c8a9e', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
          Crafted with <Heart size={13} fill="#ff758f" color="#ff758f" /> to bring genuine smiles everywhere.
        </div>
      </div>
    </footer>
  )
}
