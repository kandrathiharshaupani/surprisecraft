import React, { useState, useEffect } from 'react'
import { Gift, Heart, Sparkles, AlertCircle, ArrowRight, Share2, Copy, Check } from 'lucide-react'
import GiftBox from '../components/GiftBox'
import { getSurpriseById } from '../services/storageService'
import { copyToClipboard } from '../services/shareService'

export default function ViewSurprisePage({ surpriseId, onNavigate }) {
  const [loading, setLoading] = useState(true)
  const [surprise, setSurprise] = useState(null)
  const [error, setError] = useState(null)
  const [hasOpened, setHasOpened] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    async function loadSurprise() {
      if (!surpriseId) {
        setError('No surprise ID provided in the link.')
        setLoading(false)
        return
      }

      setLoading(true)
      try {
        const result = await getSurpriseById(surpriseId)
        if (result && result.data) {
          setSurprise(result.data)
        } else {
          setError(result?.error || `Surprise ID "${surpriseId}" could not be found.`)
        }
      } catch (err) {
        console.error('Error fetching surprise:', err)
        setError(`Failed to load surprise (${err.message}). Please verify the URL and server connection.`)
      } finally {
        setLoading(false)
      }
    }

    loadSurprise()
  }, [surpriseId])

  const goToCreate = () => {
    if (onNavigate) onNavigate('create')
    else window.location.hash = '#/create'
  }

  const handleCopyWish = async () => {
    if (!surprise) return
    const success = await copyToClipboard(surprise.message)
    if (success) {
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    }
  }

  if (loading) {
    return (
      <div
        className="bg-pastel-mesh"
        style={{
          minHeight: 'calc(100vh - 70px)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '40px 20px',
          textAlign: 'center'
        }}
      >
        <div
          style={{
            width: '64px',
            height: '64px',
            borderRadius: '20px',
            background: 'linear-gradient(135deg, #ff8fa3, #ffd166)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 8px 24px rgba(255, 143, 163, 0.4)',
            marginBottom: '20px'
          }}
          className="animate-float"
        >
          <Gift size={32} color="#ffffff" />
        </div>
        <h2 style={{ fontSize: '1.6rem', color: '#33213a', marginBottom: '8px' }}>
          Unwrapping your surprise... ✨
        </h2>
        <p style={{ color: '#6b5876', fontSize: '0.95rem' }}>
          Fetching something special just for you!
        </p>
      </div>
    )
  }

  if (error || !surprise) {
    return (
      <div
        className="bg-pastel-mesh"
        style={{
          minHeight: 'calc(100vh - 70px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '40px 20px'
        }}
      >
        <div
          className="card"
          style={{
            maxWidth: '480px',
            width: '100%',
            textAlign: 'center',
            padding: '36px 24px'
          }}
        >
          <div
            style={{
              width: '56px',
              height: '56px',
              borderRadius: '50%',
              background: '#fef2f2',
              color: '#ef4444',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 16px auto'
            }}
          >
            <AlertCircle size={28} />
          </div>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '10px', color: '#33213a' }}>
            Surprise Not Found
          </h2>
          <p style={{ color: '#6b5876', fontSize: '0.92rem', marginBottom: '24px', lineHeight: 1.5 }}>
            {error || 'We could not locate this surprise.'}
          </p>
          <button
            type="button"
            onClick={goToCreate}
            className="btn btn-primary"
            style={{ width: '100%' }}
          >
            <Gift size={18} /> Create Your Own Surprise
          </button>
        </div>
      </div>
    )
  }

  return (
    <div
      className={surprise.bgTheme ? `bg-${surprise.bgTheme}` : 'bg-pastel-mesh'}
      style={{
        minHeight: 'calc(100vh - 70px)',
        padding: '40px 20px 80px 20px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center'
      }}
    >
      <div style={{ textAlign: 'center', marginBottom: '20px' }}>
        <span className="badge badge-pink animate-pulse-glow" style={{ marginBottom: '8px' }}>
          ✨ You Have Received a Special Surprise!
        </span>
        <h1 style={{ fontSize: '2.2rem', color: '#33213a', marginTop: '6px' }}>
          For {surprise.recipient || 'You'} 💖
        </h1>
        {surprise.sender && (
          <p style={{ color: '#6b5876', fontSize: '0.95rem' }}>
            Sent with love from <strong>{surprise.sender}</strong>
          </p>
        )}
      </div>

      {/* Main Interactive Surprise: Closed Gift Box with Tap Prompt */}
      <GiftBox
        recipient={surprise.recipient}
        sender={surprise.sender}
        caption={surprise.caption}
        occasion={surprise.occasion}
        message={surprise.message}
        photo={surprise.photo}
        boxColor={surprise.boxColor}
        ribbonColor={surprise.ribbonColor}
        fontFamily={surprise.fontFamily}
        interactive={true}
        initialOpened={false}
        onOpen={() => setHasOpened(true)}
      />

      {/* Copy Wish Button once opened */}
      {hasOpened && (
        <div style={{ marginTop: '16px', textAlign: 'center' }}>
          <button
            type="button"
            onClick={handleCopyWish}
            className="btn btn-outline btn-sm"
            style={{ background: 'rgba(255, 255, 255, 0.9)' }}
          >
            {copied ? <Check size={16} color="#166534" /> : <Copy size={16} />}
            {copied ? 'Copied to clipboard!' : 'Copy This Wish'}
          </button>
        </div>
      )}

      {/* Bottom CTA to Create Their Own */}
      <div
        style={{
          marginTop: '40px',
          textAlign: 'center',
          background: 'rgba(255, 255, 255, 0.85)',
          backdropFilter: 'blur(8px)',
          padding: '24px 30px',
          borderRadius: 'var(--radius-xl)',
          border: '1px solid var(--color-border)',
          boxShadow: 'var(--shadow-sm)',
          maxWidth: '460px',
          width: '100%'
        }}
      >
        <h3 style={{ fontSize: '1.2rem', color: '#33213a', marginBottom: '8px' }}>
          Want to send a surprise too? 🎁
        </h3>
        <p style={{ fontSize: '0.88rem', color: '#6b5876', marginBottom: '16px' }}>
          Create your own interactive animated gift box or a sweet WhatsApp text in seconds!
        </p>
        <button
          type="button"
          onClick={goToCreate}
          className="btn btn-primary"
          style={{ width: '100%' }}
        >
          Create a Surprise Now <ArrowRight size={16} />
        </button>
      </div>
    </div>
  )
}
