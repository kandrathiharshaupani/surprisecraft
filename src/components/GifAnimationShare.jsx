import React, { useState, useEffect } from 'react'
import { Download, Share2, Sparkles, Check, Film, RefreshCw, AlertCircle, Image as ImageIcon } from 'lucide-react'
import { createSurpriseGif } from '../services/gifService'
import { shareNative } from '../services/shareService'
import ImageCardExport from './ImageCardExport'

export default function GifAnimationShare({
  recipient = 'Someone Special',
  sender = '',
  caption = '',
  occasion = 'Birthday',
  message = '',
  photo = null,
  boxColor = '#ff8fa3',
  ribbonColor = '#ffd166',
  fontFamily = 'font-body'
}) {
  const [gifResult, setGifResult] = useState(null)
  const [generating, setGenerating] = useState(false)
  const [downloadSuccess, setDownloadSuccess] = useState(false)
  const [shareFeedback, setShareFeedback] = useState('')
  const [activeMediaMode, setActiveMediaMode] = useState('gif') // 'gif' | 'static'

  // Generate GIF on mount or when key props change
  useEffect(() => {
    let isCancelled = false

    async function generate() {
      setGenerating(true)
      setShareFeedback('')
      try {
        const result = await createSurpriseGif({
          recipient,
          sender,
          caption,
          occasion,
          message,
          boxColor,
          ribbonColor
        })
        if (!isCancelled) {
          setGifResult(result)
        }
      } catch (err) {
        console.error('GIF generation error:', err)
        if (!isCancelled) {
          setShareFeedback('Could not create animated GIF automatically. You can export a static card image.')
        }
      } finally {
        if (!isCancelled) {
          setGenerating(false)
        }
      }
    }

    generate()

    return () => {
      isCancelled = true
    }
  }, [recipient, sender, caption, occasion, message, boxColor, ribbonColor])

  const handleDownloadGif = () => {
    if (!gifResult) return
    const link = document.createElement('a')
    link.href = gifResult.dataUrl
    link.download = gifResult.filename
    link.click()

    setDownloadSuccess(true)
    setTimeout(() => setDownloadSuccess(false), 3000)
  }

  const handleShareGifMedia = async () => {
    if (!gifResult) return
    setShareFeedback('')

    const result = await shareNative({
      title: `${occasion} Surprise for ${recipient}`,
      text: `Here is a surprise gift box for ${recipient}! 🎁✨`,
      files: [gifResult.file]
    })

    if (!result.supported) {
      // Browser does not support native file sharing (e.g. desktop WhatsApp Web)
      handleDownloadGif()
      setShareFeedback(
        'Direct media sharing is not supported by your browser. The GIF has been saved to your Downloads—simply attach it directly into your WhatsApp or Instagram chat!'
      )
    } else if (result.success) {
      setShareFeedback('Shared animated GIF successfully!')
      setTimeout(() => setShareFeedback(''), 4000)
    }
  }

  return (
    <div style={{ marginTop: '6px' }}>
      {/* Sub-tabs: Animated GIF vs Static Card */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginBottom: '16px' }}>
        <button
          type="button"
          onClick={() => setActiveMediaMode('gif')}
          className={`btn btn-sm ${activeMediaMode === 'gif' ? 'btn-primary' : 'btn-outline'}`}
        >
          <Film size={15} /> Animated Surprise GIF
        </button>
        <button
          type="button"
          onClick={() => setActiveMediaMode('static')}
          className={`btn btn-sm ${activeMediaMode === 'static' ? 'btn-primary' : 'btn-outline'}`}
        >
          <ImageIcon size={15} /> Static PNG Card
        </button>
      </div>

      {activeMediaMode === 'gif' ? (
        <div>
          <div style={{ textAlign: 'center', marginBottom: '16px' }}>
            <p style={{ fontSize: '0.88rem', color: '#6b5876', marginBottom: '14px', lineHeight: 1.5 }}>
              Send a real animated GIF directly into your chat! It shows the <strong>closed gift box</strong>, watch it <strong>open with confetti</strong>, see the <strong>message and emojis emerge</strong>, and pauses on a <strong>clear, readable final scene</strong>.
            </p>

            <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={handleDownloadGif}
                disabled={generating || !gifResult}
                className="btn btn-primary"
              >
                {downloadSuccess ? (
                  <><Check size={16} /> Saved to Downloads!</>
                ) : (
                  <><Download size={16} /> Download Animated GIF</>
                )}
              </button>

              <button
                type="button"
                onClick={handleShareGifMedia}
                disabled={generating || !gifResult}
                className="btn btn-secondary"
              >
                <Share2 size={16} /> Share GIF as Media
              </button>
            </div>

            {shareFeedback && (
              <div
                style={{
                  marginTop: '12px',
                  padding: '10px 14px',
                  background: '#fdf4ff',
                  border: '1px solid #f5d0fe',
                  borderRadius: '10px',
                  color: '#7e22ce',
                  fontSize: '0.84rem',
                  lineHeight: 1.4,
                  textAlign: 'left'
                }}
              >
                💡 {shareFeedback}
              </div>
            )}
          </div>

          {/* Animated GIF Preview Container */}
          <div
            style={{
              border: '2px solid var(--color-border)',
              borderRadius: 'var(--radius-lg)',
              overflow: 'hidden',
              boxShadow: 'var(--shadow-md)',
              background: '#ffffff',
              textAlign: 'center',
              padding: '16px',
              maxWidth: '460px',
              margin: '0 auto'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
              <span className="badge badge-pink" style={{ fontSize: '0.75rem' }}>
                <Film size={12} /> Live Animated Preview
              </span>
              <span style={{ fontSize: '0.75rem', color: '#888' }}>
                Loops automatically
              </span>
            </div>

            {generating ? (
              <div
                style={{
                  height: '340px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'var(--color-pink-50)',
                  borderRadius: '12px'
                }}
              >
                <div className="animate-sparkle" style={{ marginBottom: '12px' }}>
                  <Sparkles size={32} color="#ff758f" />
                </div>
                <div style={{ fontWeight: 600, color: '#ff758f', fontSize: '0.95rem' }}>
                  Rendering animated unboxing frames...
                </div>
                <div style={{ fontSize: '0.8rem', color: '#888', marginTop: '4px' }}>
                  Creating closed box, opening sequence & readable wish scene
                </div>
              </div>
            ) : gifResult ? (
              <img
                src={gifResult.dataUrl}
                alt={`Animated surprise for ${recipient}`}
                style={{
                  width: '100%',
                  maxWidth: '420px',
                  height: 'auto',
                  borderRadius: '12px',
                  display: 'block',
                  margin: '0 auto',
                  boxShadow: '0 4px 14px rgba(0,0,0,0.08)'
                }}
              />
            ) : (
              <div style={{ padding: '40px', color: '#888' }}>
                GIF generation ready.
              </div>
            )}

            {/* Explanatory browser limitation footer */}
            <div
              style={{
                marginTop: '14px',
                padding: '10px 12px',
                background: '#f8fafc',
                borderRadius: '8px',
                fontSize: '0.78rem',
                color: '#6b5876',
                lineHeight: 1.4,
                textAlign: 'left'
              }}
            >
              <strong>Direct Chat Note:</strong> WhatsApp Web and desktop chat applications do not allow external web browsers to inject image/GIF files directly into a conversation window without user action. On desktop, click <strong>Download Animated GIF</strong>, then drag or attach it into your chat. On mobile browsers with media sharing, click <strong>Share GIF as Media</strong>!
            </div>
          </div>
        </div>
      ) : (
        /* Static Card Export Alternative */
        <ImageCardExport
          recipient={recipient}
          sender={sender}
          caption={caption}
          occasion={occasion}
          message={message}
          photo={photo}
          boxColor={boxColor}
          ribbonColor={ribbonColor}
          fontFamily={fontFamily}
        />
      )}
    </div>
  )
}
