import React, { useState, useEffect } from 'react'
import { Gift, ExternalLink, Share2, Calendar, User, ArrowRight, Trash2 } from 'lucide-react'
import { getLocalHistory } from '../services/storageService'
import { buildSurpriseUrl } from '../services/shareService'
import ShareModal from '../components/ShareModal'

export default function MySurprisesPage({ onNavigate }) {
  const [surprises, setSurprises] = useState([])
  const [selectedSurprise, setSelectedSurprise] = useState(null)
  const [shareModalOpen, setShareModalOpen] = useState(false)

  useEffect(() => {
    setSurprises(getLocalHistory())
  }, [])

  const goToCreate = () => {
    if (onNavigate) onNavigate('create')
    else window.location.hash = '#/create'
  }

  const handleOpenShare = (item) => {
    setSelectedSurprise(item)
    setShareModalOpen(true)
  }

  return (
    <div className="bg-pastel-mesh" style={{ minHeight: 'calc(100vh - 70px)', padding: '40px 0 60px 0' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '36px' }}>
          <span className="badge badge-lavender" style={{ marginBottom: '8px' }}>
            💌 Your Creations
          </span>
          <h1 style={{ fontSize: '2.2rem', color: 'var(--color-text-main)', marginBottom: '8px' }}>
            My Created Surprises
          </h1>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.98rem' }}>
            Quickly re-open or share any surprise you've designed on this browser.
          </p>
        </div>

        {surprises.length === 0 ? (
          <div
            className="card"
            style={{
              maxWidth: '500px',
              margin: '0 auto',
              textAlign: 'center',
              padding: '40px 24px'
            }}
          >
            <div
              style={{
                width: '60px',
                height: '60px',
                borderRadius: '50%',
                background: 'var(--color-pink-100)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 16px auto'
              }}
            >
              <Gift size={28} color="#ff758f" />
            </div>
            <h3 style={{ fontSize: '1.3rem', marginBottom: '8px' }}>No surprises created yet!</h3>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.92rem', marginBottom: '20px' }}>
              Create your very first personalized surprise box or sweet text message now.
            </p>
            <button
              type="button"
              onClick={goToCreate}
              className="btn btn-primary"
            >
              Create a Surprise <ArrowRight size={16} />
            </button>
          </div>
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '20px'
            }}
          >
            {surprises.map((item) => {
              const url = buildSurpriseUrl(item.id)
              const dateStr = item.createdAt ? new Date(item.createdAt).toLocaleDateString() : 'Recently'

              return (
                <div key={item.id} className="card card-hover" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                      <span className="badge badge-pink">
                        {item.occasion || 'Event'}
                      </span>
                      <span style={{ fontSize: '0.78rem', color: '#999', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Calendar size={13} /> {dateStr}
                      </span>
                    </div>

                    <h3 style={{ fontSize: '1.3rem', color: '#33213a', marginBottom: '8px' }}>
                      For {item.recipient || 'Someone Special'}
                    </h3>

                    {item.sender && (
                      <p style={{ fontSize: '0.85rem', color: '#888', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <User size={13} /> From: {item.sender}
                      </p>
                    )}

                    <p
                      style={{
                        fontSize: '0.9rem',
                        color: '#6b5876',
                        lineHeight: 1.5,
                        display: '-webkit-box',
                        WebkitLineClamp: 3,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                        marginBottom: '16px'
                      }}
                    >
                      {item.message}
                    </p>
                  </div>

                  <div style={{ display: 'flex', gap: '8px', borderTop: '1px solid var(--color-border)', paddingTop: '14px' }}>
                    <a
                      href={url}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-outline btn-sm"
                      style={{ flex: 1 }}
                    >
                      <ExternalLink size={14} /> View
                    </a>

                    <button
                      type="button"
                      onClick={() => handleOpenShare(item)}
                      className="btn btn-primary btn-sm"
                      style={{ flex: 1 }}
                    >
                      <Share2 size={14} /> Share
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {selectedSurprise && (
        <ShareModal
          isOpen={shareModalOpen}
          onClose={() => setShareModalOpen(false)}
          surpriseData={selectedSurprise}
          surpriseUrl={buildSurpriseUrl(selectedSurprise.id)}
        />
      )}
    </div>
  )
}
