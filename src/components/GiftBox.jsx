import React, { useState, useEffect } from 'react'
import { Sparkles, RotateCcw, Heart, Volume2, VolumeX } from 'lucide-react'
import { playCelebrationChime, playPopSound, isSoundEnabled, setSoundEnabled } from '../utils/sound'
import { triggerCelebrationConfetti } from './ConfettiEffect'

const BURST_EMOJIS = [
  { emoji: '🎂', tx: '-110px', ty: '-90px', rot: '-20deg' },
  { emoji: '🎉', tx: '110px', ty: '-85px', rot: '25deg' },
  { emoji: '💖', tx: '-60px', ty: '-140px', rot: '-10deg' },
  { emoji: '✨', tx: '60px', ty: '-135px', rot: '15deg' },
  { emoji: '🥳', tx: '-135px', ty: '-35px', rot: '-30deg' },
  { emoji: '🎈', tx: '135px', ty: '-30px', rot: '20deg' }
]

export default function GiftBox({
  recipient = 'Someone Special',
  sender = '',
  caption = undefined,
  occasion = 'Birthday',
  message = 'Wishing you a day filled with love and laughter!',
  photo = null,
  boxColor = '#ff8fa3',
  ribbonColor = '#ffd166',
  fontFamily = 'font-body',
  interactive = true,
  initialOpened = false,
  onOpen = null
}) {
  const [isOpen, setIsOpen] = useState(initialOpened)
  const [soundOn, setSoundOn] = useState(isSoundEnabled())
  const [animatingBurst, setAnimatingBurst] = useState(false)

  useEffect(() => {
    setIsOpen(initialOpened)
  }, [initialOpened])

  const handleToggleSound = (e) => {
    e.stopPropagation()
    const nextState = !soundOn
    setSoundOn(nextState)
    setSoundEnabled(nextState)
  }

  const handleOpenBox = () => {
    if (!interactive) return
    if (isOpen) return

    playPopSound()
    setAnimatingBurst(true)
    setTimeout(() => {
      playCelebrationChime()
      triggerCelebrationConfetti()
    }, 150)

    setTimeout(() => {
      setAnimatingBurst(false)
    }, 2000)

    setIsOpen(true)
    if (onOpen) onOpen()
  }

  const handleReplay = (e) => {
    e.stopPropagation()
    playPopSound()
    setIsOpen(false)
    setTimeout(() => {
      handleOpenBox()
    }, 380)
  }

  const handleWrapBack = (e) => {
    e.stopPropagation()
    playPopSound()
    setIsOpen(false)
  }

  const cssVariables = {
    '--box-color': boxColor || '#ff8fa3',
    '--ribbon-color': ribbonColor || '#ffd166'
  }

  return (
    <div className="giftbox-wrapper" style={cssVariables}>
      {/* Background Glow */}
      <div className="giftbox-aura" />

      {/* Sound Toggle Control */}
      {interactive && (
        <div style={{ position: 'absolute', top: '10px', right: '15px', zIndex: 30 }}>
          <button
            onClick={handleToggleSound}
            className="btn btn-outline btn-sm"
            style={{ borderRadius: '50%', width: '36px', height: '36px', padding: 0 }}
            title={soundOn ? 'Sound On' : 'Sound Muted'}
            aria-label={soundOn ? 'Mute sound' : 'Enable sound'}
          >
            {soundOn ? <Volume2 size={18} color="#ff758f" /> : <VolumeX size={18} color="#888" />}
          </button>
        </div>
      )}

      {/* 3D Gift Box Container */}
      <div
        className={`giftbox-stage ${isOpen ? 'is-opened' : 'animate-float'}`}
        onClick={handleOpenBox}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            handleOpenBox()
          }
        }}
        aria-label={isOpen ? 'Gift box is opened' : 'Tap the box to open your surprise'}
      >
        {/* Box Lid */}
        <div className="giftbox-lid">
          <div className="ribbon-lid-v" />
          {/* 3D Bow */}
          <div className="giftbox-bow">
            <div className="bow-loop left" />
            <div className="bow-loop right" />
            <div className="bow-knot" />
          </div>
        </div>

        {/* Box Body */}
        <div className="giftbox-body">
          <div className="ribbon-v" />
          <div className="ribbon-h" />
        </div>

        {/* Gift Tag */}
        <div className="gift-tag">
          To: {recipient || 'You'} ✨
        </div>

        {/* Tap To Open Prompt (Requirements 4 & 5) */}
        {!isOpen && interactive && (
          <div className="tap-to-open-hint animate-pulse-glow">
            <Sparkles size={16} /> Tap the box to open your surprise 🎁
          </div>
        )}

        {/* Bursting Floating Emojis (Requirement 7) */}
        {animatingBurst && (
          <div className="burst-emoji-container">
            {BURST_EMOJIS.map((item, idx) => (
              <span
                key={idx}
                className="bursting-emoji"
                style={{
                  '--tx': item.tx,
                  '--ty': item.ty,
                  '--rot': item.rot,
                  animationDelay: `${idx * 0.08}s`
                }}
              >
                {item.emoji}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Staged Revealed Surprise Card (Requirements 7, 8, 9) */}
      {isOpen && (
        <div className="revealed-card-container">
          <div className="revealed-card">
            {/* Stage 1: Occasion Header & Recipient Name */}
            <div className="stage-step-1" style={{ marginBottom: '16px' }}>
              <span className="badge badge-pink">
                <Heart size={14} fill="#ff758f" /> {occasion} Surprise
              </span>
              <h2
                style={{
                  fontSize: '1.9rem',
                  marginTop: '10px',
                  color: 'var(--color-text-main)'
                }}
                className={fontFamily}
              >
                For {recipient || 'Someone Special'} 💖
              </h2>
            </div>

            {/* Stage 2: Optional Photo in Polaroid Frame */}
            {photo && (
              <div className="polaroid-frame stage-step-2">
                <img
                  src={photo}
                  alt={`Memory for ${recipient}`}
                  className="polaroid-img"
                  loading="lazy"
                />
                <div style={{ marginTop: '8px', fontSize: '0.85rem', color: '#888', fontStyle: 'italic' }}>
                  A sweet memory ✨
                </div>
              </div>
            )}

            {/* Stage 3: Heartfelt Wish Message */}
            <div className={`revealed-message ${fontFamily} stage-step-3`}>
              {message}
            </div>

            {/* Stage 4: Custom Handwritten Caption (Hidden if empty - Requirement 9) */}
            {caption !== undefined ? (
              caption && caption.trim() ? (
                <div className="revealed-signature stage-step-4">
                  {caption.trim()}
                </div>
              ) : null
            ) : sender ? (
              <div className="revealed-signature stage-step-4">
                With lots of love, {sender} 💌
              </div>
            ) : null}

            {/* Stage 5: Replay & Interactive Buttons (Requirement 8) */}
            {interactive && (
              <div
                className="stage-step-5"
                style={{ display: 'flex', gap: '12px', justifyContent: 'center', marginTop: '24px', flexWrap: 'wrap' }}
              >
                <button
                  type="button"
                  onClick={handleReplay}
                  className="btn btn-primary btn-sm"
                  title="Replay unboxing animation"
                >
                  <RotateCcw size={16} /> Replay Surprise
                </button>
                <button
                  type="button"
                  onClick={handleWrapBack}
                  className="btn btn-outline btn-sm"
                  title="Wrap the box back up"
                >
                  Wrap Box
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
