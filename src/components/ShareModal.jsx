import React, { useState, useEffect } from 'react'
import {
  X,
  MessageSquare,
  Link2,
  Image as ImageIcon,
  Send,
  Copy,
  Check,
  Share2,
  ExternalLink,
  Info,
  AlertTriangle
} from 'lucide-react'
import {
  openWhatsApp,
  copyToClipboard,
  shareNative,
  formatTextMessage,
  formatInvitationWithLink,
  isLocalEnvironment
} from '../services/shareService'
import ImageCardExport from './ImageCardExport'

function InstagramIcon({ size = 18 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}


export default function ShareModal({
  isOpen,
  onClose,
  surpriseData,
  surpriseUrl
}) {
  // Tabs: 'text' (Option A), 'link' (Option B), 'image' (Option C), 'combined' (Option D)
  const [activeTab, setActiveTab] = useState(surpriseData.mode === 'simple' ? 'text' : 'link')
  
  // State for editable text message (Option A)
  const [editableTextMessage, setEditableTextMessage] = useState(() => 
    formatTextMessage({
      recipient: surpriseData.recipient,
      message: surpriseData.message,
      sender: surpriseData.sender,
      occasion: surpriseData.occasion,
      caption: surpriseData.caption
    })
  )

  // State for editable invitation (Option D)
  const [editableIntro, setEditableIntro] = useState(() => {
    const baseIntro = `Hey ${surpriseData.recipient || 'there'}! I made a little ${surpriseData.occasion ? surpriseData.occasion.toLowerCase() : 'event'} surprise for you. Open it here! 🎁✨`
    if (surpriseData.caption && surpriseData.caption.trim()) {
      return `${baseIntro}\n\n${surpriseData.caption.trim()}`
    }
    return baseIntro
  })

  // Synchronize state whenever surpriseData or surpriseUrl changes so recent edits always appear
  useEffect(() => {
    setEditableTextMessage(
      formatTextMessage({
        recipient: surpriseData.recipient,
        message: surpriseData.message,
        sender: surpriseData.sender,
        occasion: surpriseData.occasion,
        caption: surpriseData.caption
      })
    )

    const baseIntro = `Hey ${surpriseData.recipient || 'there'}! I made a special ${surpriseData.occasion ? surpriseData.occasion.toLowerCase() : 'birthday'} surprise for you. Tap the box to open your surprise! 🎁✨`
    if (surpriseData.caption && surpriseData.caption.trim()) {
      setEditableIntro(`${baseIntro}\n\n${surpriseData.caption.trim()}`)
    } else {
      setEditableIntro(baseIntro)
    }
  }, [surpriseData, surpriseUrl])

  const [copiedType, setCopiedType] = useState(null)
  const [feedback, setFeedback] = useState('')

  const handleCopyText = async (text, typeName) => {
    const success = await copyToClipboard(text)
    if (success) {
      setCopiedType(typeName)
      setFeedback('Copied to clipboard!')
      setTimeout(() => {
        setCopiedType(null)
        setFeedback('')
      }, 2500)
    } else {
      setFeedback('Please select and copy the text manually.')
    }
  }

  const handleWhatsAppShare = (text) => {
    openWhatsApp(text)
  }

  const handleNativeShare = async (title, text, url) => {
    const res = await shareNative({ title, text, url })
    if (!res.supported) {
      // Fallback: Copy to clipboard and notify
      await copyToClipboard(url || text)
      setFeedback('Native sharing is not available on this browser. Link copied to clipboard!')
      setTimeout(() => setFeedback(''), 4000)
    }
  }

  if (!isOpen) return null

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(51, 33, 58, 0.6)',
        backdropFilter: 'blur(5px)',
        zIndex: 1000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px'
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: '#ffffff',
          borderRadius: 'var(--radius-xl)',
          width: '100%',
          maxWidth: '680px',
          maxHeight: '90vh',
          overflowY: 'auto',
          boxShadow: 'var(--shadow-lg)',
          border: '2px solid var(--color-border)',
          animation: 'slideUpFade 0.3s ease',
          padding: '28px 24px'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <div>
            <h3 style={{ fontSize: '1.45rem', color: 'var(--color-text-main)' }}>
              Choose How to Share 🎁
            </h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
              Pick the best way to surprise {surpriseData.recipient || 'your friend'}!
            </p>
          </div>
          <button
            onClick={onClose}
            className="btn btn-outline"
            style={{ padding: '8px', borderRadius: '50%', width: '36px', height: '36px' }}
            aria-label="Close share dialog"
          >
            <X size={18} />
          </button>
        </div>

        {/* Tab Navigation */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
            gap: '8px',
            marginBottom: '20px',
            background: 'var(--color-pink-50)',
            padding: '6px',
            borderRadius: 'var(--radius-md)'
          }}
        >
          <button
            type="button"
            onClick={() => setActiveTab('link')}
            className={`btn btn-sm ${activeTab === 'link' ? 'btn-primary' : 'btn-outline'}`}
            style={{ border: 'none', boxShadow: activeTab === 'link' ? 'var(--shadow-sm)' : 'none' }}
          >
            <Link2 size={15} /> Surprise Link
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('text')}
            className={`btn btn-sm ${activeTab === 'text' ? 'btn-primary' : 'btn-outline'}`}
            style={{ border: 'none', boxShadow: activeTab === 'text' ? 'var(--shadow-sm)' : 'none' }}
          >
            <MessageSquare size={15} /> Normal Text
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('image')}
            className={`btn btn-sm ${activeTab === 'image' ? 'btn-primary' : 'btn-outline'}`}
            style={{ border: 'none', boxShadow: activeTab === 'image' ? 'var(--shadow-sm)' : 'none' }}
          >
            <ImageIcon size={15} /> Card Image
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('combined')}
            className={`btn btn-sm ${activeTab === 'combined' ? 'btn-primary' : 'btn-outline'}`}
            style={{ border: 'none', boxShadow: activeTab === 'combined' ? 'var(--shadow-sm)' : 'none' }}
          >
            <Send size={15} /> Message + Link
          </button>
        </div>

        {/* Feedback alert */}
        {feedback && (
          <div
            style={{
              padding: '10px 14px',
              background: '#f0fdf4',
              color: '#166534',
              borderRadius: '8px',
              fontSize: '0.86rem',
              marginBottom: '16px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            <Check size={16} /> {feedback}
          </div>
        )}

        {/* TAB 1: OPTION A - NORMAL TEXT MESSAGE */}
        {activeTab === 'text' && (
          <div>
            <div style={{ marginBottom: '14px' }}>
              <span className="badge badge-mint" style={{ marginBottom: '8px' }}>
                Option A: Direct Text Message
              </span>
              <p style={{ fontSize: '0.88rem', color: '#6b5876' }}>
                Sends a normal, beautifully formatted text message directly to WhatsApp or chat. The recipient receives your wish as plain text—no link or website visit required!
              </p>
            </div>

            <div className="form-group">
              <label className="form-label" style={{ fontSize: '0.84rem' }}>
                Edit message before sharing:
              </label>
              <textarea
                className="form-textarea"
                rows={6}
                value={editableTextMessage}
                onChange={(e) => setEditableTextMessage(e.target.value)}
                style={{ fontSize: '0.92rem', lineHeight: 1.5 }}
              />
            </div>

            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={() => handleWhatsAppShare(editableTextMessage)}
                className="btn btn-whatsapp"
              >
                <Send size={16} /> Send via WhatsApp
              </button>

              <button
                type="button"
                onClick={() => handleCopyText(editableTextMessage, 'text')}
                className="btn btn-outline"
              >
                {copiedType === 'text' ? <Check size={16} color="#166534" /> : <Copy size={16} />}
                {copiedType === 'text' ? 'Copied Text!' : 'Copy Text'}
              </button>

              <button
                type="button"
                onClick={() => handleNativeShare(`Wish for ${surpriseData.recipient}`, editableTextMessage, '')}
                className="btn btn-outline"
              >
                <Share2 size={16} /> Native Share
              </button>
            </div>
          </div>
        )}

        {/* TAB 2: OPTION B - CLICKABLE SURPRISE LINK */}
        {activeTab === 'link' && (
          <div>
            <div style={{ marginBottom: '14px' }}>
              <span className="badge badge-lavender" style={{ marginBottom: '8px' }}>
                Option B: Interactive Surprise Link
              </span>
              <p style={{ fontSize: '0.88rem', color: '#6b5876' }}>
                Share this unique link. When your recipient opens it on their phone, tablet, or PC, they will see your closed 3D gift box with their name on the tag. Tapping it opens the box with confetti and celebration chimes!
              </p>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                background: '#f8fafc',
                border: '2px solid var(--color-border)',
                borderRadius: 'var(--radius-md)',
                padding: '10px 14px',
                marginBottom: '16px'
              }}
            >
              <input
                type="text"
                readOnly
                value={surpriseUrl}
                style={{
                  border: 'none',
                  background: 'transparent',
                  width: '100%',
                  fontSize: '0.88rem',
                  color: '#33213a',
                  outline: 'none'
                }}
              />
              <button
                type="button"
                onClick={() => handleCopyText(surpriseUrl, 'link')}
                className="btn btn-primary btn-sm"
                style={{ whiteSpace: 'nowrap' }}
              >
                {copiedType === 'link' ? <Check size={14} /> : <Copy size={14} />}
                {copiedType === 'link' ? 'Copied' : 'Copy Link'}
              </button>
            </div>

            {isLocalEnvironment() && (
              <div
                style={{
                  background: '#fef3c7',
                  border: '1px solid #fde68a',
                  borderRadius: 'var(--radius-md)',
                  padding: '10px 14px',
                  marginBottom: '14px',
                  display: 'flex',
                  gap: '8px',
                  alignItems: 'flex-start',
                  fontSize: '0.82rem',
                  color: '#92400e'
                }}
              >
                <AlertTriangle size={16} style={{ flexShrink: 0, marginTop: '2px', color: '#b45309' }} />
                <div>
                  <strong>Local Dev Environment ({typeof window !== 'undefined' ? window.location.host : 'localhost'}):</strong> This link is currently hosted on your local machine. To share with recipients on their phones across the internet, deploy SurpriseCraft to a public HTTPS domain.
                </div>
              </div>
            )}

            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '20px' }}>
              <button
                type="button"
                onClick={() => {
                  const defaultInvite = formatInvitationWithLink({
                    recipient: surpriseData.recipient,
                    occasion: surpriseData.occasion,
                    surpriseUrl,
                    caption: surpriseData.caption
                  })
                  handleWhatsAppShare(defaultInvite)
                }}
                className="btn btn-whatsapp"
                style={{ fontWeight: 600 }}
              >
                <Send size={16} /> Share Surprise on WhatsApp 🎁
              </button>

              <button
                type="button"
                onClick={() => handleNativeShare(`Surprise for ${surpriseData.recipient}`, 'I made a surprise for you! Tap to open:', surpriseUrl)}
                className="btn btn-outline"
              >
                <Share2 size={16} /> Native Share
              </button>

              <a
                href={surpriseUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline"
              >
                <ExternalLink size={16} /> Test Link (New Tab)
              </a>
            </div>

            {/* Instagram Sharing Guidance */}
            <div
              style={{
                background: 'linear-gradient(135deg, #fff1f2 0%, #fdf4ff 100%)',
                border: '1px solid #fbcfe8',
                borderRadius: 'var(--radius-md)',
                padding: '14px',
                marginTop: '12px'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px', fontWeight: 600, color: '#be185d', fontSize: '0.9rem' }}>
                <InstagramIcon size={18} /> Instagram Sharing Tips:
              </div>
              <p style={{ fontSize: '0.83rem', color: '#6b5876', lineHeight: 1.4, marginBottom: '8px' }}>
                To share on Instagram:
                <br />
                1. Click <strong>Copy Link</strong> above.
                <br />
                2. Open Instagram & create a <strong>Story</strong> (or send a Direct Message).
                <br />
                3. In Stories, use the <strong>LINK sticker 🔗</strong> and paste your surprise link!
                <br />
                4. (Optional) You can also use the <strong>Card Image</strong> tab to attach the preview picture as the story background!
              </p>
            </div>
          </div>
        )}

        {/* TAB 3: OPTION C - GIFT BOX PREVIEW IMAGE */}
        {activeTab === 'image' && (
          <div>
            <div style={{ marginBottom: '14px' }}>
              <span className="badge badge-pink" style={{ marginBottom: '8px' }}>
                Option C: Gift Box Card Image
              </span>
              <p style={{ fontSize: '0.88rem', color: '#6b5876', marginBottom: '12px' }}>
                Download a custom greeting card image featuring your customized gift box, colors, recipient's name, and personalized wish to attach in WhatsApp or post to Instagram Stories.
              </p>

              <div
                style={{
                  background: '#eff6ff',
                  border: '1px solid #bfdbfe',
                  borderRadius: 'var(--radius-md)',
                  padding: '12px 14px',
                  marginBottom: '14px',
                  display: 'flex',
                  gap: '10px',
                  alignItems: 'flex-start',
                  fontSize: '0.86rem',
                  color: '#1e40af',
                  textAlign: 'left'
                }}
              >
                <Info size={18} style={{ flexShrink: 0, marginTop: '2px', color: '#2563eb' }} />
                <div>
                  <strong>Static Image Preview:</strong> You can download or share a greeting card image directly to chat. For the recipient to experience the 3D gift box opening step-by-step with floating animations, tap prompt, and confetti, use the <strong>Surprise Link</strong> option!
                </div>
              </div>
            </div>

            <ImageCardExport
              recipient={surpriseData.recipient}
              sender={surpriseData.sender}
              caption={surpriseData.caption}
              occasion={surpriseData.occasion}
              message={surpriseData.message}
              photo={surpriseData.photo}
              boxColor={surpriseData.boxColor}
              ribbonColor={surpriseData.ribbonColor}
              fontFamily={surpriseData.fontFamily}
            />
          </div>
        )}

        {/* TAB 4: OPTION D - MESSAGE + SURPRISE LINK */}
        {activeTab === 'combined' && (
          <div>
            <div style={{ marginBottom: '14px' }}>
              <span className="badge badge-mint" style={{ marginBottom: '8px' }}>
                Option D: Personalized Invitation + Link
              </span>
              <p style={{ fontSize: '0.88rem', color: '#6b5876' }}>
                Send a sweet personalized note inviting the recipient to open their surprise, bundled with the clickable interactive link in one message.
              </p>
            </div>

            <div className="form-group">
              <label className="form-label" style={{ fontSize: '0.84rem' }}>
                Customize your invitation message:
              </label>
              <textarea
                className="form-textarea"
                rows={3}
                value={editableIntro}
                onChange={(e) => setEditableIntro(e.target.value)}
                style={{ fontSize: '0.92rem' }}
              />
            </div>

            <div
              style={{
                background: '#f8fafc',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-md)',
                padding: '12px 14px',
                fontSize: '0.88rem',
                color: '#33213a',
                whiteSpace: 'pre-wrap',
                marginBottom: '16px'
              }}
            >
              <strong>Message Preview:</strong>
              <br /><br />
              {editableIntro}
              <br /><br />
              🎁 {surpriseUrl}
            </div>

            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={() =>
                  handleWhatsAppShare(
                    formatInvitationWithLink({
                      recipient: surpriseData.recipient,
                      occasion: surpriseData.occasion,
                      surpriseUrl,
                      customIntro: editableIntro
                    })
                  )
                }
                className="btn btn-whatsapp"
              >
                <Send size={16} /> Send via WhatsApp
              </button>

              <button
                type="button"
                onClick={() =>
                  handleCopyText(
                    formatInvitationWithLink({
                      recipient: surpriseData.recipient,
                      occasion: surpriseData.occasion,
                      surpriseUrl,
                      customIntro: editableIntro
                    }),
                    'combined'
                  )
                }
                className="btn btn-outline"
              >
                {copiedType === 'combined' ? <Check size={16} color="#166534" /> : <Copy size={16} />}
                {copiedType === 'combined' ? 'Copied Invitation!' : 'Copy Invitation + Link'}
              </button>
            </div>
          </div>
        )}

        {/* Sharing Limitations Clarification Footer */}
        <div
          style={{
            marginTop: '24px',
            paddingTop: '16px',
            borderTop: '1px solid var(--color-border)',
            display: 'flex',
            gap: '8px',
            alignItems: 'flex-start',
            color: '#6b5876',
            fontSize: '0.8rem',
            lineHeight: 1.4
          }}
        >
          <Info size={16} style={{ flexShrink: 0, marginTop: '2px', color: '#ff758f' }} />
          <span>
            <strong>Sharing Note:</strong> Standard chat apps (WhatsApp & Instagram) do not execute interactive JavaScript games inside chat bubbles. Surprise links securely open the interactive 3D gift box in the recipient's mobile browser, while images and text messages appear directly inside the chat!
          </span>
        </div>
      </div>
    </div>
  )
}
