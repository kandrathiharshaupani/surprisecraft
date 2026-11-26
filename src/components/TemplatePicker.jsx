import React, { useState } from 'react'
import { Sparkles, Check } from 'lucide-react'
import { OCCASION_TEMPLATES, QUICK_EMOJIS } from '../data/templates'

export default function TemplatePicker({ occasion, onSelectTemplate, onInsertEmoji }) {
  const [isOpen, setIsOpen] = useState(false)
  const templates = OCCASION_TEMPLATES[occasion] || OCCASION_TEMPLATES.Birthday

  return (
    <div style={{ marginBottom: '16px' }}>
      {/* Quick Emoji Bar */}
      <div style={{ marginBottom: '10px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
          <span style={{ fontSize: '0.82rem', fontWeight: 600, color: '#6b5876' }}>
            Quick Emojis:
          </span>
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="btn btn-outline btn-sm"
            style={{ padding: '4px 10px', fontSize: '0.78rem' }}
          >
            <Sparkles size={13} color="#ff758f" /> {isOpen ? 'Hide Templates' : '✨ Wish Templates'}
          </button>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {QUICK_EMOJIS.map((emoji) => (
            <button
              key={emoji}
              type="button"
              onClick={() => onInsertEmoji(emoji)}
              style={{
                background: '#ffffff',
                border: '1px solid var(--color-border)',
                borderRadius: '8px',
                padding: '4px 8px',
                fontSize: '1.1rem',
                cursor: 'pointer',
                transition: 'transform 0.15s ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.2)')}
              onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
              title={`Insert ${emoji}`}
            >
              {emoji}
            </button>
          ))}
        </div>
      </div>

      {/* Expanded Templates Drawer */}
      {isOpen && (
        <div
          style={{
            background: 'var(--color-pink-50)',
            border: '1px solid var(--color-pink-200)',
            borderRadius: 'var(--radius-md)',
            padding: '16px',
            marginTop: '10px',
            animation: 'slideUpFade 0.3s ease'
          }}
        >
          <div style={{ fontWeight: 600, fontSize: '0.9rem', marginBottom: '10px', color: '#ff758f' }}>
            ✨ Ready-to-Use {occasion} Wishes:
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {templates.map((tpl, i) => (
              <div
                key={i}
                style={{
                  background: '#ffffff',
                  border: '1px solid var(--color-border)',
                  borderRadius: '12px',
                  padding: '12px',
                  boxShadow: 'var(--shadow-sm)'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                  <span style={{ fontWeight: 600, fontSize: '0.85rem', color: '#33213a' }}>
                    {tpl.title}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectTemplate(tpl.text)
                      setIsOpen(false)
                    }}
                    className="btn btn-primary btn-sm"
                    style={{ padding: '4px 10px', fontSize: '0.78rem' }}
                  >
                    <Check size={12} /> Use This
                  </button>
                </div>
                <div style={{ fontSize: '0.82rem', color: '#666', whiteSpace: 'pre-wrap', lineHeight: 1.4 }}>
                  {tpl.text}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
