import React, { useState, useEffect } from 'react'
import {
  Gift,
  MessageSquare,
  Sparkles,
  Camera,
  Trash2,
  Share2,
  Eye,
  Check,
  AlertCircle,
  Cpu,
  Info
} from 'lucide-react'
import GiftBox from '../components/GiftBox'
import ColorPicker from '../components/ColorPicker'
import TemplatePicker from '../components/TemplatePicker'
import ShareModal from '../components/ShareModal'
import { compressAndResizeImage } from '../utils/imageUtils'
import { saveSurprise, saveDraft, getDraft, clearDraft } from '../services/storageService'
import { buildSurpriseUrl, formatTextMessage } from '../services/shareService'
import { OCCASIONS, FONT_OPTIONS, BG_THEMES } from '../data/templates'

export default function CreateSurprisePage() {
  // Mode: 'giftbox' | 'simple'
  const [mode, setMode] = useState('giftbox')

  // Form Fields
  const [recipient, setRecipient] = useState('')
  const [sender, setSender] = useState('')
  const [caption, setCaption] = useState('With lots of love, Harshaupani 💗')
  const [occasion, setOccasion] = useState('Birthday')
  const [message, setMessage] = useState('')
  const [photo, setPhoto] = useState(null)
  const [boxColor, setBoxColor] = useState('#ff8fa3')
  const [ribbonColor, setRibbonColor] = useState('#ffd166')
  const [fontFamily, setFontFamily] = useState('font-heading')
  const [bgTheme, setBgTheme] = useState('pastel-mesh')

  // UI States
  const [saving, setSaving] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [shareModalOpen, setShareModalOpen] = useState(false)
  const [savedSurpriseId, setSavedSurpriseId] = useState(null)
  const [previewTab, setPreviewTab] = useState('closed') // 'closed' | 'opened'

  // Restore draft on initial load
  useEffect(() => {
    const draft = getDraft()
    if (draft) {
      if (draft.mode) setMode(draft.mode)
      if (draft.recipient) setRecipient(draft.recipient)
      if (draft.sender) setSender(draft.sender)
      if (draft.caption !== undefined) setCaption(draft.caption)
      if (draft.occasion) setOccasion(draft.occasion)
      if (draft.message) setMessage(draft.message)
      if (draft.photo) setPhoto(draft.photo)
      if (draft.boxColor) setBoxColor(draft.boxColor)
      if (draft.ribbonColor) setRibbonColor(draft.ribbonColor)
      if (draft.fontFamily) setFontFamily(draft.fontFamily)
      if (draft.bgTheme) setBgTheme(draft.bgTheme)
    } else {
      // Default initial welcome message
      setMessage(
        'May your life always be filled with happiness, laughter, and beautiful surprises. Keep shining and making every moment special! 💖'
      )
    }
  }, [])

  // Auto-save draft on changes
  useEffect(() => {
    saveDraft({
      mode,
      recipient,
      sender,
      caption,
      occasion,
      message,
      photo,
      boxColor,
      ribbonColor,
      fontFamily,
      bgTheme
    })
  }, [mode, recipient, sender, caption, occasion, message, photo, boxColor, ribbonColor, fontFamily, bgTheme])

  // Handle Photo Upload
  const handlePhotoUpload = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    setErrorMessage('')
    try {
      const compressed = await compressAndResizeImage(file, 800, 800, 0.8)
      setPhoto(compressed)
    } catch (err) {
      setErrorMessage(err.message || 'Failed to process image.')
    }
  }

  // Handle Save and Open Share Hub
  const handleSaveAndShare = async () => {
    setErrorMessage('')

    if (!message || !message.trim()) {
      setErrorMessage('Please write a heartfelt wish message before sharing!')
      return
    }

    setSaving(true)
    try {
      const surprisePayload = {
        mode,
        recipient: (recipient || '').trim() || 'Someone Special',
        sender: (sender || '').trim() || '',
        caption: (caption || '').trim(),
        occasion,
        message: (message || '').trim(),
        photo: photo || null,
        boxColor,
        ribbonColor,
        fontFamily,
        bgTheme,
        createdAt: new Date().toISOString()
      }

      // If updating an already created surprise, maintain the ID so edits appear on the same link
      if (savedSurpriseId) {
        surprisePayload.id = savedSurpriseId
      }

      // Save to persistent storage backend
      const result = await saveSurprise(surprisePayload)
      if (result.success && result.id) {
        setSavedSurpriseId(result.id)
        setShareModalOpen(true)
      } else {
        throw new Error('Could not obtain unique surprise ID.')
      }
    } catch (err) {
      console.error('Save failed:', err)
      setErrorMessage(err.message || 'Unable to save surprise across devices. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  const surpriseUrl = savedSurpriseId ? buildSurpriseUrl(savedSurpriseId) : ''

  return (
    <div className="bg-pastel-mesh" style={{ minHeight: 'calc(100vh - 70px)', padding: '30px 0 60px 0' }}>
      <div className="container">
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <span className="badge badge-pink" style={{ marginBottom: '8px' }}>
            🎨 Surprise Studio
          </span>
          <h1 style={{ fontSize: '2.3rem', color: 'var(--color-text-main)', marginBottom: '8px' }}>
            Create Your Custom Surprise
          </h1>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '1rem', maxWidth: '600px', margin: '0 auto' }}>
            Personalize your message, choose colors, add an optional photo, and share via WhatsApp, Instagram, or persistent link.
          </p>
        </div>

        {/* Mode Switcher: Animated Gift Box vs Simple Message */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            marginBottom: '30px'
          }}
        >
          <div
            style={{
              background: '#ffffff',
              padding: '6px',
              borderRadius: 'var(--radius-full)',
              boxShadow: 'var(--shadow-sm)',
              display: 'inline-flex',
              gap: '6px',
              border: '1px solid var(--color-border)'
            }}
          >
            <button
              type="button"
              onClick={() => setMode('giftbox')}
              className={`btn btn-sm ${mode === 'giftbox' ? 'btn-primary' : 'btn-outline'}`}
              style={{ border: 'none', boxShadow: mode === 'giftbox' ? 'var(--shadow-sm)' : 'none' }}
            >
              <Gift size={16} /> 🎁 Animated Gift Box
            </button>
            <button
              type="button"
              onClick={() => setMode('simple')}
              className={`btn btn-sm ${mode === 'simple' ? 'btn-primary' : 'btn-outline'}`}
              style={{ border: 'none', boxShadow: mode === 'simple' ? 'var(--shadow-sm)' : 'none' }}
            >
              <MessageSquare size={16} /> ✍️ Simple Text Message
            </button>
          </div>
        </div>

        {/* Error Alert */}
        {errorMessage && (
          <div
            style={{
              background: '#fef2f2',
              border: '1px solid #fecaca',
              color: '#991b1b',
              padding: '12px 18px',
              borderRadius: 'var(--radius-md)',
              marginBottom: '20px',
              display: 'flex',
              alignItems: 'center',
              gap: '10px'
            }}
          >
            <AlertCircle size={18} /> {errorMessage}
          </div>
        )}

        {/* Main Grid: Customization Form & Live Preview */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: '30px',
            alignItems: 'start'
          }}
        >
          {/* LEFT COLUMN: Customization Controls */}
          <div className="card" style={{ padding: '28px' }}>
            <h2 style={{ fontSize: '1.35rem', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Sparkles size={18} color="#ff758f" /> Customize Details
            </h2>

            {/* Recipient & Sender Names */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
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
                <label className="form-label">Your Name (Sender):</label>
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
                <span style={{ fontSize: '0.78rem', color: '#888' }}>Handwritten pink style • Leave empty to hide</span>
              </div>
              <input
                type="text"
                className="form-input"
                placeholder="e.g. With lots of love, Harshaupani 💗"
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
              />
            </div>

            {/* Occasion Selection */}
            <div className="form-group">
              <label className="form-label">Occasion:</label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {OCCASIONS.map((occ) => (
                  <button
                    key={occ.id}
                    type="button"
                    onClick={() => setOccasion(occ.id)}
                    className={`btn btn-sm ${occasion === occ.id ? 'btn-primary' : 'btn-outline'}`}
                    style={{ fontSize: '0.82rem' }}
                  >
                    {occ.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Wish Message & Templates */}
            <div className="form-group">
              <label className="form-label">Personalized Wish:</label>
              <TemplatePicker
                occasion={occasion}
                onSelectTemplate={(text) => setMessage(text)}
                onInsertEmoji={(emoji) => setMessage((prev) => prev + ' ' + emoji)}
              />
              <textarea
                className="form-textarea"
                rows={5}
                placeholder="Write your heartfelt message here..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>

            {/* Optional Photo Upload */}
            <div className="form-group">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <label className="form-label" style={{ margin: 0 }}>Optional Photo Memory:</label>
                <span style={{ fontSize: '0.78rem', color: '#888' }}>Works with or without photo</span>
              </div>

              {photo ? (
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px', background: '#f8fafc', padding: '10px 14px', borderRadius: '12px' }}>
                  <img
                    src={photo}
                    alt="Uploaded preview"
                    style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '8px' }}
                  />
                  <div style={{ flex: 1 }}>
                    <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#166534', display: 'block' }}>
                      Photo attached! ✨
                    </span>
                    <span style={{ fontSize: '0.75rem', color: '#666' }}>Will appear in a cute Polaroid frame</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPhoto(null)}
                    className="btn btn-outline btn-sm"
                    style={{ color: '#dc2626', borderColor: '#fca5a5' }}
                  >
                    <Trash2 size={15} /> Remove
                  </button>
                </div>
              ) : (
                <label
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '20px',
                    border: '2px dashed var(--color-border)',
                    borderRadius: 'var(--radius-md)',
                    cursor: 'pointer',
                    background: '#ffffff',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.borderColor = '#ff8fa3')}
                  onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'var(--color-border)')}
                >
                  <Camera size={24} color="#ff758f" style={{ marginBottom: '6px' }} />
                  <span style={{ fontSize: '0.86rem', fontWeight: 600, color: '#33213a' }}>
                    Click to upload a sweet photo (Optional)
                  </span>
                  <span style={{ fontSize: '0.76rem', color: '#888' }}>
                    JPG, PNG, WebP — automatically optimized
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    style={{ display: 'none' }}
                  />
                </label>
              )}
            </div>

            {/* Gift Box Customization (only shown if mode is 'giftbox') */}
            {mode === 'giftbox' && (
              <div
                style={{
                  borderTop: '1px solid var(--color-border)',
                  paddingTop: '20px',
                  marginTop: '10px'
                }}
              >
                <h3 style={{ fontSize: '1.15rem', marginBottom: '16px', color: '#ff758f' }}>
                  🎁 Gift Box Appearance
                </h3>

                <ColorPicker
                  boxColor={boxColor}
                  setBoxColor={setBoxColor}
                  ribbonColor={ribbonColor}
                  setRibbonColor={setRibbonColor}
                />

                {/* Font Picker */}
                <div className="form-group" style={{ marginTop: '20px' }}>
                  <label className="form-label">Greeting Font Style:</label>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {FONT_OPTIONS.map((font) => (
                      <button
                        key={font.id}
                        type="button"
                        onClick={() => setFontFamily(font.className)}
                        className={`btn btn-sm ${fontFamily === font.className ? 'btn-primary' : 'btn-outline'}`}
                        style={{ fontSize: '0.82rem' }}
                      >
                        {font.name}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Future AI Image Placeholder Section */}
            <div
              style={{
                marginTop: '20px',
                padding: '14px 16px',
                background: 'linear-gradient(135deg, #fdf4ff 0%, #fff1f2 100%)',
                borderRadius: 'var(--radius-md)',
                border: '1px solid #f5d0fe'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                <Cpu size={16} color="#c084fc" />
                <span style={{ fontWeight: 600, fontSize: '0.86rem', color: '#7e22ce' }}>
                  AI Image Generation Feature
                </span>
                <span className="badge badge-lavender" style={{ fontSize: '0.68rem', padding: '2px 8px' }}>
                  Architecture Ready
                </span>
              </div>
              <p style={{ fontSize: '0.8rem', color: '#6b5876', lineHeight: 1.4 }}>
                A dedicated modular service is prepared in the codebase for future AI art generation. The current release works completely free without any API keys or paid tools!
              </p>
            </div>

            {/* Save & Share Action Button */}
            <div style={{ marginTop: '28px' }}>
              <button
                type="button"
                onClick={handleSaveAndShare}
                disabled={saving}
                className="btn btn-primary btn-lg"
                style={{ width: '100%', boxShadow: '0 6px 20px rgba(255, 117, 143, 0.4)' }}
              >
                {saving ? (
                  <>Saving Your Surprise...</>
                ) : (
                  <>
                    <Share2 size={20} /> Save & Open Share Options
                  </>
                )}
              </button>
              <p style={{ fontSize: '0.78rem', color: '#888', textAlign: 'center', marginTop: '8px' }}>
                Saves to persistent cross-device storage and opens WhatsApp, direct link, and image sharing.
              </p>
            </div>
          </div>

          {/* RIGHT COLUMN: Live Preview */}
          <div style={{ position: 'sticky', top: '90px' }}>
            <div className="card" style={{ padding: '24px', textAlign: 'center' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <span style={{ fontSize: '0.9rem', fontWeight: 600, color: '#ff758f', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Eye size={16} /> Live Real-Time Preview
                </span>

                {mode === 'giftbox' && (
                  <div style={{ display: 'flex', gap: '6px' }}>
                    <button
                      type="button"
                      onClick={() => setPreviewTab('closed')}
                      className={`btn btn-sm ${previewTab === 'closed' ? 'btn-primary' : 'btn-outline'}`}
                      style={{ padding: '4px 10px', fontSize: '0.75rem' }}
                    >
                      Closed Box
                    </button>
                    <button
                      type="button"
                      onClick={() => setPreviewTab('opened')}
                      className={`btn btn-sm ${previewTab === 'opened' ? 'btn-primary' : 'btn-outline'}`}
                      style={{ padding: '4px 10px', fontSize: '0.75rem' }}
                    >
                      Opened Card
                    </button>
                  </div>
                )}
              </div>

              {/* Gift Box Preview */}
              {mode === 'giftbox' ? (
                <div
                  style={{
                    minHeight: '380px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: 'radial-gradient(circle, #fff5f7 0%, #fffdfa 100%)',
                    borderRadius: 'var(--radius-lg)',
                    padding: '20px 10px'
                  }}
                >
                  <GiftBox
                    key={`${boxColor}-${ribbonColor}-${previewTab}`}
                    recipient={recipient || 'Ananya'}
                    sender={sender}
                    caption={caption}
                    occasion={occasion}
                    message={message}
                    photo={photo}
                    boxColor={boxColor}
                    ribbonColor={ribbonColor}
                    fontFamily={fontFamily}
                    interactive={true}
                    initialOpened={previewTab === 'opened'}
                  />
                </div>
              ) : (
                /* Simple Text Preview */
                <div style={{ textAlign: 'left', padding: '10px 0' }}>
                  <div style={{ fontSize: '0.82rem', color: '#888', marginBottom: '8px' }}>
                    WhatsApp Chat Bubble Preview:
                  </div>
                  <div
                    style={{
                      background: '#e7ffdb',
                      border: '1px solid #c8e6c9',
                      borderRadius: '16px 16px 4px 16px',
                      padding: '16px',
                      fontSize: '0.94rem',
                      lineHeight: 1.6,
                      whiteSpace: 'pre-wrap',
                      wordBreak: 'break-word',
                      color: '#111b21',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.06)'
                    }}
                  >
                    {formatTextMessage({ recipient, message, sender, occasion, caption })}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Share Modal Dialog */}
      <ShareModal
        isOpen={shareModalOpen}
        onClose={() => setShareModalOpen(false)}
        surpriseData={{
          recipient,
          sender,
          caption,
          occasion,
          message,
          photo,
          boxColor,
          ribbonColor,
          fontFamily,
          mode
        }}
        surpriseUrl={surpriseUrl}
      />
    </div>
  )
}
