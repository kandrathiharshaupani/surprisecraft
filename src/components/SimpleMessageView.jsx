import React, { useState } from 'react'
import { Copy, Send, Check, Sparkles, MessageCircle, Heart } from 'lucide-react'
import { openWhatsApp, copyToClipboard, shareNative, formatTextMessage } from '../services/shareService'
import { OCCASIONS, QUICK_EMOJIS, OCCASION_TEMPLATES } from '../data/templates'

export default function SimpleMessageView() {
  const [recipient, setRecipient] = useState('Ananya')
  const [sender, setSender] = useState('Harshaupani')
  const [caption, setCaption] = useState('With lots of love, Harshaupani 💖')
  const [occasion, setOccasion] = useState('Birthday')
  const [message, setMessage] = useState(
    'May your life always be filled with happiness, laughter, and beautiful surprises. Keep shining and making every moment special! 💖'
  )
  const [copied, setCopied] = useState(false)
  const [feedback, setFeedback] = useState('')

  const fullFormattedText = formatTextMessage({ recipient, message, sender, occasion, caption })

  const handleCopy = async () => {
    const success = await copyToClipboard(fullFormattedText)
    if (success) {
      setCopied(true)
      setFeedback('Message copied to clipboard!')
      setTimeout(() => {
        setCopied(false)
        setFeedback('')
      }, 2500)
    }
  }

  const handleWhatsApp = () => {
    openWhatsApp(fullFormattedText)
  }

  const handleNativeShare = async () => {
    const res = await shareNative({
      title: `${occasion} Wish for ${recipient}`,
      text: fullFormattedText
    })
    if (!res.supported) {
      await handleCopy()
    }
  }

  const handleInsertEmoji = (emoji) => {
    setMessage((prev) => prev + ' ' + emoji)
  }

  const handleApplyTemplate = (tplText) => {
    setMessage(tplText)
  }

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '20px 0' }}>
      <div style={{ textAlign: 'center', marginBottom: '28px' }}>
        <span className="badge badge-mint" style={{ marginBottom: '8px' }}>
          ✍️ Quick & Clean Text Wish
        </span>
        <h1 style={{ fontSize: '2.1rem', color: 'var(--color-text-main)', marginBottom: '8px' }}>
          Create & Send a Text Surprise
        </h1>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.98rem', maxWidth: '620px', margin: '0 auto' }}>
          Compose a warm, personalized greeting to send directly as a normal WhatsApp or chat message. No gift box, no images, and no website required for your recipient!
        </p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '24px',
          alignItems: 'start'
        }}
      >
        {/* Editor Column */}
        <div className="card">
          <h3 style={{ fontSize: '1.25rem', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <MessageCircle size={20} color="#ff758f" /> Compose Your Message
          </h3>

          {/* Occasion Selection */}
          <div className="form-group">
            <label className="form-label">Select Occasion:</label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {OCCASIONS.map((occ) => (
                <button
                  key={occ.id}
                  type="button"
                  onClick={() => {
                    setOccasion(occ.id)
                    const sampleTpl = OCCASION_TEMPLATES[occ.id]?.[0]
                    if (sampleTpl) {
                      setMessage(sampleTpl.text)
                    }
                  }}
                  className={`btn btn-sm ${occasion === occ.id ? 'btn-primary' : 'btn-outline'}`}
                  style={{ fontSize: '0.82rem' }}
                >
                  {occ.label}
                </button>
              ))}
            </div>
          </div>

          {/* Names */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div className="form-group">
              <label className="form-label">Recipient's Name:</label>
              <input
                type="text"
                className="form-input"
                placeholder="e.g. Ananya"
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Your Name (Optional):</label>
              <input
                type="text"
                className="form-input"
                placeholder="e.g. Harshaupani"
                value={sender}
                onChange={(e) => setSender(e.target.value)}
              />
            </div>
          </div>

          {/* Closing Message / Caption */}
          <div className="form-group">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', flexWrap: 'wrap', gap: '4px' }}>
              <label className="form-label" style={{ margin: 0 }}>Your closing message (Caption):</label>
              <span style={{ fontSize: '0.78rem', color: '#888' }}>Leave empty to hide</span>
            </div>
            <input
              type="text"
              className="form-input"
              placeholder="e.g. With lots of love, Harshaupani 💖"
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
            />
          </div>

          {/* Quick Emojis */}
          <div style={{ marginBottom: '12px' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 600, color: '#6b5876', display: 'block', marginBottom: '6px' }}>
              Tap to add emojis:
            </span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              {QUICK_EMOJIS.map((emoji) => (
                <button
                  key={emoji}
                  type="button"
                  onClick={() => handleInsertEmoji(emoji)}
                  style={{
                    background: '#ffffff',
                    border: '1px solid var(--color-border)',
                    borderRadius: '8px',
                    padding: '4px 8px',
                    fontSize: '1.1rem',
                    cursor: 'pointer'
                  }}
                  title={`Add ${emoji}`}
                >
                  {emoji}
                </button>
              ))}
            </div>
          </div>

          {/* Message Textarea */}
          <div className="form-group">
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
              <label className="form-label" style={{ margin: 0 }}>Wish Message:</label>
              <span style={{ fontSize: '0.78rem', color: '#888' }}>Preserves line breaks & emojis</span>
            </div>
            <textarea
              className="form-textarea"
              rows={7}
              placeholder="Write your heartfelt message here..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              style={{ fontSize: '0.95rem', lineHeight: 1.6 }}
            />
          </div>

          {/* Quick Templates Drawer */}
          <div style={{ marginBottom: '14px' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 600, color: '#ff758f', display: 'block', marginBottom: '6px' }}>
              ✨ Inspiration Templates for {occasion}:
            </span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {(OCCASION_TEMPLATES[occasion] || []).map((tpl, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => handleApplyTemplate(tpl.text)}
                  className="btn btn-outline btn-sm"
                  style={{
                    justifyContent: 'flex-start',
                    textAlign: 'left',
                    padding: '8px 12px',
                    fontSize: '0.8rem',
                    fontWeight: 500
                  }}
                >
                  <Sparkles size={14} color="#ff758f" /> {tpl.title}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Live Preview & Sharing Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Chat Preview Card */}
          <div
            className="card"
            style={{
              background: 'linear-gradient(135deg, #fdf8f5 0%, #fffbf0 100%)',
              border: '2px solid var(--color-pink-200)'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#ff758f', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <Heart size={14} fill="#ff758f" /> WhatsApp Message Preview
              </span>
              <span style={{ fontSize: '0.75rem', color: '#999' }}>Live preview</span>
            </div>

            {/* Simulated Chat Bubble */}
            <div
              style={{
                background: '#e7ffdb',
                border: '1px solid #c8e6c9',
                borderRadius: '16px 16px 4px 16px',
                padding: '16px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                color: '#111b21',
                fontSize: '0.94rem',
                lineHeight: 1.6,
                whiteSpace: 'pre-wrap',
                wordBreak: 'break-word'
              }}
            >
              {fullFormattedText}
            </div>

            {/* Sharing Action Buttons */}
            <div style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <button
                type="button"
                onClick={handleWhatsApp}
                className="btn btn-whatsapp btn-lg"
                style={{ width: '100%' }}
              >
                <Send size={18} /> Send Directly via WhatsApp
              </button>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="btn btn-outline"
                >
                  {copied ? <Check size={16} color="#166534" /> : <Copy size={16} />}
                  {copied ? 'Copied!' : 'Copy Message'}
                </button>

                <button
                  type="button"
                  onClick={handleNativeShare}
                  className="btn btn-outline"
                >
                  <Send size={16} /> Native Share
                </button>
              </div>

              {feedback && (
                <div
                  style={{
                    padding: '8px 12px',
                    background: '#f0fdf4',
                    color: '#166534',
                    borderRadius: '8px',
                    fontSize: '0.84rem',
                    textAlign: 'center'
                  }}
                >
                  {feedback}
                </div>
              )}
            </div>
          </div>

          {/* Quick Notice */}
          <div
            style={{
              padding: '14px',
              background: '#ffffff',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--color-border)',
              fontSize: '0.82rem',
              color: '#6b5876',
              lineHeight: 1.5
            }}
          >
            💡 <strong>Instant Text Greeting:</strong> When you tap "Send Directly via WhatsApp", your message will open prefilled in WhatsApp. You can review and edit it again before hitting send!
          </div>
        </div>
      </div>
    </div>
  )
}
