import React, { useState, useEffect } from 'react'
import { Gift, Heart, Sparkles, Volume2, VolumeX, Menu, X, PlusCircle } from 'lucide-react'
import { isSoundEnabled, setSoundEnabled } from '../utils/sound'

export default function Navbar({ currentRoute = 'home', onNavigate }) {
  const [soundOn, setSoundOn] = useState(isSoundEnabled())
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleToggleSound = () => {
    const next = !soundOn
    setSoundOn(next)
    setSoundEnabled(next)
  }

  const navigateTo = (route) => {
    if (onNavigate) {
      onNavigate(route)
    } else {
      window.location.hash = `#/${route === 'home' ? '' : route}`
    }
    setMobileMenuOpen(false)
  }

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        backgroundColor: 'rgba(255, 255, 255, 0.88)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--color-border)',
        boxShadow: 'var(--shadow-sm)'
      }}
    >
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '70px' }}>
        {/* Logo */}
        <div
          onClick={() => navigateTo('home')}
          style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', userSelect: 'none' }}
        >
          <div
            style={{
              width: '42px',
              height: '42px',
              borderRadius: '12px',
              background: 'linear-gradient(135deg, #ff8fa3, #ffd166)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 12px rgba(255, 143, 163, 0.35)'
            }}
          >
            <Gift size={22} color="#ffffff" />
          </div>
          <div>
            <span style={{ fontFamily: 'var(--font-heading)', fontSize: '1.4rem', fontWeight: 700, color: 'var(--color-text-main)' }}>
              Surprise<span style={{ color: '#ff758f' }}>Craft</span>
            </span>
            <span style={{ display: 'block', fontSize: '0.68rem', color: '#888', marginTop: '-4px', letterSpacing: '0.5px' }}>
              MAKE SOMEONE'S DAY ✨
            </span>
          </div>
        </div>

        {/* Desktop Nav Links */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: '12px' }} className="desktop-nav">
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className={`btn btn-sm ${currentRoute === 'home' ? 'btn-primary' : 'btn-outline'}`}
            style={{ border: 'none', background: currentRoute === 'home' ? undefined : 'transparent' }}
          >
            Home
          </button>

          <button
            type="button"
            onClick={() => navigateTo('create')}
            className={`btn btn-sm ${currentRoute === 'create' ? 'btn-primary' : 'btn-outline'}`}
            style={{ border: 'none', background: currentRoute === 'create' ? undefined : 'transparent' }}
          >
            🎁 Create Surprise
          </button>

          <button
            type="button"
            onClick={() => navigateTo('simple')}
            className={`btn btn-sm ${currentRoute === 'simple' ? 'btn-primary' : 'btn-outline'}`}
            style={{ border: 'none', background: currentRoute === 'simple' ? undefined : 'transparent' }}
          >
            ✍️ Text Wish
          </button>

          <button
            type="button"
            onClick={() => navigateTo('my-surprises')}
            className={`btn btn-sm ${currentRoute === 'my-surprises' ? 'btn-primary' : 'btn-outline'}`}
            style={{ border: 'none', background: currentRoute === 'my-surprises' ? undefined : 'transparent' }}
          >
            💌 Saved
          </button>

          {/* Sound Toggle */}
          <button
            type="button"
            onClick={handleToggleSound}
            className="btn btn-outline btn-sm"
            style={{ borderRadius: '50%', width: '38px', height: '38px', padding: 0, marginLeft: '8px' }}
            title={soundOn ? 'Celebration sounds enabled' : 'Celebration sounds muted'}
            aria-label="Toggle sound effects"
          >
            {soundOn ? <Volume2 size={18} color="#ff758f" /> : <VolumeX size={18} color="#888" />}
          </button>
        </nav>

        {/* Mobile Menu Button */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }} className="mobile-menu-btn">
          <button
            type="button"
            onClick={handleToggleSound}
            className="btn btn-outline btn-sm"
            style={{ borderRadius: '50%', width: '36px', height: '36px', padding: 0 }}
            aria-label="Toggle sound"
          >
            {soundOn ? <Volume2 size={16} color="#ff758f" /> : <VolumeX size={16} color="#888" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="btn btn-outline btn-sm"
            style={{ padding: '8px' }}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          style={{
            background: '#ffffff',
            borderTop: '1px solid var(--color-border)',
            padding: '16px 20px',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px'
          }}
        >
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className={`btn btn-sm ${currentRoute === 'home' ? 'btn-primary' : 'btn-outline'}`}
            style={{ justifyContent: 'flex-start' }}
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => navigateTo('create')}
            className={`btn btn-sm ${currentRoute === 'create' ? 'btn-primary' : 'btn-outline'}`}
            style={{ justifyContent: 'flex-start' }}
          >
            🎁 Create Surprise Box
          </button>
          <button
            type="button"
            onClick={() => navigateTo('simple')}
            className={`btn btn-sm ${currentRoute === 'simple' ? 'btn-primary' : 'btn-outline'}`}
            style={{ justifyContent: 'flex-start' }}
          >
            ✍️ Simple Text Wish
          </button>
          <button
            type="button"
            onClick={() => navigateTo('my-surprises')}
            className={`btn btn-sm ${currentRoute === 'my-surprises' ? 'btn-primary' : 'btn-outline'}`}
            style={{ justifyContent: 'flex-start' }}
          >
            💌 Saved Surprises
          </button>
        </div>
      )}
    </header>
  )
}
