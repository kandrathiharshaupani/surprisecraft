import React, { useRef, useState } from 'react'
import { toPng } from 'html-to-image'
import { Download, Share2, Sparkles, Check, AlertCircle } from 'lucide-react'
import { shareNative } from '../services/shareService'

export default function ImageCardExport({
  recipient = 'Someone Special',
  sender = '',
  caption = undefined,
  occasion = 'Birthday',
  message = '',
  photo = null,
  boxColor = '#ff8fa3',
  ribbonColor = '#ffd166',
  fontFamily = 'font-body'
}) {
  const cardRef = useRef(null)
  const [generating, setGenerating] = useState(false)
  const [downloadSuccess, setDownloadSuccess] = useState(false)
  const [shareMsg, setShareMsg] = useState('')

  const handleGenerateAndDownload = async () => {
    if (!cardRef.current) return
    setGenerating(true)
    setDownloadSuccess(false)
    setShareMsg('')

    try {
      const dataUrl = await toPng(cardRef.current, {
        cacheBust: true,
        quality: 0.95,
        pixelRatio: 2
      })

      const link = document.createElement('a')
      link.download = `surprise-for-${(recipient || 'special').toLowerCase().replace(/\s+/g, '-')}.png`
      link.href = dataUrl
      link.click()

      setDownloadSuccess(true)
      setTimeout(() => setDownloadSuccess(false), 3000)
    } catch (err) {
      console.error('Failed to export image card:', err)
      setShareMsg('Unable to render image. You can take a screenshot or copy the text message!')
    } finally {
      setGenerating(false)
    }
  }

  const handleDirectShareImage = async () => {
    if (!cardRef.current) return
    setGenerating(true)
    setShareMsg('')

    try {
      const dataUrl = await toPng(cardRef.current, {
        cacheBust: true,
        quality: 0.95,
        pixelRatio: 2
      })

      // Convert dataUrl to Blob & File for Web Share
      const res = await fetch(dataUrl)
      const blob = await res.blob()
      const file = new File([blob], `surprise-${Date.now()}.png`, { type: 'image/png' })

      const shareResult = await shareNative({
        title: `Surprise for ${recipient}`,
        text: `Here is a surprise gift box for ${recipient}! 🎁`,
        files: [file]
      })

      if (!shareResult.supported) {
        // Fallback: download automatically and instruct user
        const link = document.createElement('a')
        link.download = `surprise-for-${(recipient || 'friend').toLowerCase()}.png`
        link.href = dataUrl
        link.click()
        setShareMsg('Image downloaded! You can attach it directly in your WhatsApp or Instagram chat.')
      } else if (shareResult.success) {
        setShareMsg('Shared successfully!')
      }
    } catch (err) {
      console.error('Image share failed:', err)
      setShareMsg('Share not supported on this device. Image downloaded instead.')
    } finally {
      setGenerating(false)
    }
  }

  return (
    <div style={{ marginTop: '10px' }}>
      <div style={{ marginBottom: '14px', textAlign: 'center' }}>
        <p style={{ fontSize: '0.88rem', color: '#6b5876', marginBottom: '12px' }}>
          Generate a high-quality preview image containing your customized gift box, recipient's name, and personalized wish to send directly into WhatsApp chats or Instagram Stories.
        </p>

        <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={handleGenerateAndDownload}
            disabled={generating}
            className="btn btn-primary btn-sm"
          >
            {generating ? (
              <>Generating Image...</>
            ) : downloadSuccess ? (
              <><Check size={16} /> Saved to Downloads!</>
            ) : (
              <><Download size={16} /> Download Preview Image</>
            )}
          </button>

          <button
            type="button"
            onClick={handleDirectShareImage}
            disabled={generating}
            className="btn btn-secondary btn-sm"
          >
            <Share2 size={16} /> Share Image to Chat
          </button>
        </div>

        {shareMsg && (
          <div
            style={{
              marginTop: '10px',
              padding: '8px 12px',
              background: '#f0fdf4',
              border: '1px solid #bbf7d0',
              borderRadius: '8px',
              color: '#166534',
              fontSize: '0.84rem'
            }}
          >
            {shareMsg}
          </div>
        )}
      </div>

      {/* Visual Card to Capture */}
      <div
        style={{
          border: '1px solid var(--color-border)',
          borderRadius: 'var(--radius-lg)',
          overflow: 'hidden',
          boxShadow: 'var(--shadow-sm)',
          background: '#ffffff'
        }}
      >
        <div
          ref={cardRef}
          style={{
            padding: '32px 24px',
            background: 'linear-gradient(135deg, #fff5f7 0%, #f3e8ff 50%, #fffdfa 100%)',
            textAlign: 'center',
            position: 'relative'
          }}
        >
          {/* Decorative Corner Accents */}
          <div style={{ position: 'absolute', top: '12px', left: '16px', fontSize: '1.2rem' }}>✨</div>
          <div style={{ position: 'absolute', top: '12px', right: '16px', fontSize: '1.2rem' }}>💖</div>
          <div style={{ position: 'absolute', bottom: '12px', left: '16px', fontSize: '1.2rem' }}>🎈</div>
          <div style={{ position: 'absolute', bottom: '12px', right: '16px', fontSize: '1.2rem' }}>🌸</div>

          <div style={{ display: 'inline-block', marginBottom: '8px' }}>
            <span
              style={{
                background: '#ffffff',
                padding: '4px 14px',
                borderRadius: '20px',
                fontSize: '0.8rem',
                fontWeight: 600,
                color: '#ff758f',
                boxShadow: '0 2px 6px rgba(0,0,0,0.06)'
              }}
            >
              🎁 {occasion} Surprise
            </span>
          </div>

          <h3
            style={{
              fontSize: '1.6rem',
              color: '#33213a',
              marginBottom: '14px',
              fontFamily: 'var(--font-heading)'
            }}
          >
            For {recipient || 'Someone Special'}!
          </h3>

          {/* Mini 3D Box Illustration */}
          <div style={{ margin: '14px auto', width: '90px', height: '80px', position: 'relative' }}>
            {/* Box Body */}
            <div
              style={{
                width: '80px',
                height: '60px',
                backgroundColor: boxColor,
                borderRadius: '8px',
                margin: '18px auto 0 auto',
                position: 'relative',
                boxShadow: '0 8px 16px rgba(0,0,0,0.12)'
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: '32px',
                  width: '16px',
                  height: '100%',
                  backgroundColor: ribbonColor
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  top: '22px',
                  left: 0,
                  width: '100%',
                  height: '16px',
                  backgroundColor: ribbonColor
                }}
              />
            </div>
            {/* Box Lid */}
            <div
              style={{
                position: 'absolute',
                top: '12px',
                left: '2px',
                width: '86px',
                height: '18px',
                backgroundColor: boxColor,
                borderRadius: '4px',
                boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: '35px',
                  width: '16px',
                  height: '100%',
                  backgroundColor: ribbonColor
                }}
              />
            </div>
          </div>

          {/* Optional Photo */}
          {photo && (
            <div
              style={{
                background: '#ffffff',
                padding: '8px 8px 16px 8px',
                borderRadius: '6px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                display: 'inline-block',
                maxWidth: '180px',
                margin: '8px auto',
                transform: 'rotate(-2deg)'
              }}
            >
              <img
                src={photo}
                alt="Memory"
                style={{ width: '100%', height: '120px', objectFit: 'cover', borderRadius: '4px' }}
              />
            </div>
          )}

          {/* Wish Message */}
          <p
            style={{
              fontSize: '1rem',
              color: '#4a284e',
              lineHeight: 1.5,
              margin: '14px 0',
              whiteSpace: 'pre-wrap',
              maxHeight: '160px',
              overflow: 'hidden'
            }}
            className={fontFamily}
          >
            {message ? (message.length > 220 ? `${message.slice(0, 220)}...` : message) : 'Wishing you endless joy and happiness!'}
          </p>

          {/* Custom Handwritten Caption / Closing Message */}
          {caption !== undefined ? (
            caption && caption.trim() ? (
              <div style={{ fontFamily: 'var(--font-script)', fontSize: '1.3rem', color: '#ff758f' }}>
                {caption.trim()}
              </div>
            ) : null
          ) : sender ? (
            <div style={{ fontFamily: 'var(--font-script)', fontSize: '1.3rem', color: '#ff758f' }}>
              With love, {sender} 💖
            </div>
          ) : null}

          <div style={{ marginTop: '14px', fontSize: '0.72rem', color: '#999' }}>
            Created with SurpriseCraft ✨
          </div>
        </div>
      </div>
    </div>
  )
}
