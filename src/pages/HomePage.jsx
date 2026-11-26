import React, { useState } from 'react'
import { Sparkles, Gift, Heart, Send, MessageSquare, Camera, ArrowRight, Share2, Star } from 'lucide-react'
import GiftBox from '../components/GiftBox'

export default function HomePage({ onNavigate }) {
  const [demoOpened, setDemoOpened] = useState(false)

  const goToCreate = () => {
    if (onNavigate) onNavigate('create')
    else window.location.hash = '#/create'
  }

  const goToSimple = () => {
    if (onNavigate) onNavigate('simple')
    else window.location.hash = '#/simple'
  }

  return (
    <div className="bg-pastel-mesh" style={{ minHeight: 'calc(100vh - 70px)', padding: '40px 0 60px 0' }}>
      <div className="container">
        {/* HERO SECTION */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '40px',
            alignItems: 'center',
            marginBottom: '70px'
          }}
        >
          {/* Left Column: Copy & Actions */}
          <div style={{ maxWidth: '560px' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
              <span className="badge badge-pink animate-pulse-glow">
                <Sparkles size={14} /> The Sweetest Way to Celebrate
              </span>
            </div>

            <h1
              style={{
                fontSize: 'clamp(2.4rem, 5vw, 3.4rem)',
                lineHeight: 1.15,
                color: 'var(--color-text-main)',
                marginBottom: '18px'
              }}
            >
              Make Someone's Day <span style={{ color: '#ff758f' }}>Special</span> 💖
            </h1>

            <p
              style={{
                fontSize: '1.15rem',
                color: 'var(--color-text-muted)',
                lineHeight: 1.6,
                marginBottom: '28px'
              }}
            >
              Create heartwarming, interactive birthday surprises, anniversary messages, and friendship greetings. Customize an animated 3D gift box with confetti or send an instant formatted WhatsApp wish!
            </p>

            {/* CTAs */}
            <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', marginBottom: '28px' }}>
              <button
                type="button"
                onClick={goToCreate}
                className="btn btn-primary btn-lg"
              >
                <Gift size={20} /> Create a Surprise
              </button>

              <button
                type="button"
                onClick={goToSimple}
                className="btn btn-outline btn-lg"
              >
                <MessageSquare size={19} color="#ff758f" /> Simple Text Wish
              </button>
            </div>

            {/* Micro perks */}
            <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', color: '#6b5876', fontSize: '0.88rem' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Star size={16} fill="#ffd166" color="#ffd166" /> 100% Free
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Star size={16} fill="#ffd166" color="#ffd166" /> No Login Required
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Star size={16} fill="#ffd166" color="#ffd166" /> Works on Any Phone
              </span>
            </div>
          </div>

          {/* Right Column: Interactive Demo Gift Box */}
          <div
            className="card card-hover"
            style={{
              background: 'rgba(255, 255, 255, 0.92)',
              backdropFilter: 'blur(10px)',
              borderRadius: 'var(--radius-xl)',
              padding: '30px 20px',
              textAlign: 'center',
              boxShadow: 'var(--shadow-lg)',
              border: '2px solid var(--color-border)',
              position: 'relative'
            }}
          >
            <div style={{ marginBottom: '8px' }}>
              <span className="badge badge-lavender">
                ✨ Interactive Live Demo
              </span>
            </div>
            <p style={{ fontSize: '0.86rem', color: '#888', marginBottom: '10px' }}>
              Tap the box below to try the unboxing experience!
            </p>

            <GiftBox
              recipient="Ananya"
              sender="Harshaupani"
              caption="With lots of love, Harshaupani 💗"
              occasion="Birthday"
              message="May your life always be filled with happiness, laughter, and beautiful surprises. Keep shining and making every moment special! 🎂💖"
              boxColor="#ff8fa3"
              ribbonColor="#ffd166"
              interactive={true}
              initialOpened={false}
              onOpen={() => setDemoOpened(true)}
            />
          </div>
        </div>

        {/* FEATURES GRID */}
        <div style={{ marginBottom: '70px' }}>
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <span className="badge badge-pink" style={{ marginBottom: '8px' }}>
              ✨ Designed with Love
            </span>
            <h2 style={{ fontSize: '2.2rem', color: 'var(--color-text-main)', marginBottom: '12px' }}>
              Everything You Need to Create Delight
            </h2>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '1rem', maxWidth: '580px', margin: '0 auto' }}>
              Whether you want an elaborate animated unboxing experience or a quick heartwarming text message, we have you covered.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '24px'
            }}
          >
            {/* Feature 1 */}
            <div className="card card-hover" style={{ textAlign: 'left' }}>
              <div
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '14px',
                  background: 'var(--color-pink-100)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '16px'
                }}
              >
                <Gift size={24} color="#ff758f" />
              </div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '8px' }}>3D Interactive Gift Box</h3>
              <p style={{ fontSize: '0.92rem', color: 'var(--color-text-muted)', lineHeight: 1.6 }}>
                Recipients receive a closed gift box with their name on the tag. When tapped, the lid pops off with celebration chimes and a burst of confetti!
              </p>
            </div>

            {/* Feature 2 */}
            <div className="card card-hover" style={{ textAlign: 'left' }}>
              <div
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '14px',
                  background: 'var(--color-mint-100)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '16px'
                }}
              >
                <MessageSquare size={24} color="#15803d" />
              </div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '8px' }}>Simple Text Wishes</h3>
              <p style={{ fontSize: '0.92rem', color: 'var(--color-text-muted)', lineHeight: 1.6 }}>
                Don't want a gift box? Create a personalized formatted text wish and send it directly via WhatsApp. No website visit required for the recipient.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="card card-hover" style={{ textAlign: 'left' }}>
              <div
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '14px',
                  background: 'var(--color-lavender-100)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '16px'
                }}
              >
                <Camera size={24} color="#7e22ce" />
              </div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '8px' }}>Optional Photo Memory</h3>
              <p style={{ fontSize: '0.92rem', color: 'var(--color-text-muted)', lineHeight: 1.6 }}>
                Add your favorite picture in a cute Polaroid-style frame. Works seamlessly with or without photos!
              </p>
            </div>

            {/* Feature 4 */}
            <div className="card card-hover" style={{ textAlign: 'left' }}>
              <div
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '14px',
                  background: 'var(--color-peach-100)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '16px'
                }}
              >
                <Share2 size={24} color="#ea580c" />
              </div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '8px' }}>4 Flexible Sharing Options</h3>
              <p style={{ fontSize: '0.92rem', color: 'var(--color-text-muted)', lineHeight: 1.6 }}>
                Share as plain text, persistent surprise links, downloadable card images, or a personalized invitation message.
              </p>
            </div>
          </div>
        </div>

        {/* OCCASIONS SHOWCASE */}
        <div
          style={{
            background: 'linear-gradient(135deg, #fff5f7 0%, #f3e8ff 100%)',
            borderRadius: 'var(--radius-xl)',
            padding: '40px 30px',
            border: '2px solid var(--color-pink-200)',
            textAlign: 'center',
            marginBottom: '60px'
          }}
        >
          <h2 style={{ fontSize: '2rem', marginBottom: '12px' }}>
            Perfect For Every Meaningful Moment
          </h2>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.98rem', maxWidth: '540px', margin: '0 auto 28px auto' }}>
            Celebrate birthdays, milestones, weddings, anniversaries, or simply remind a friend how much they mean to you.
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '14px', flexWrap: 'wrap' }}>
            <span className="badge badge-pink" style={{ padding: '8px 16px', fontSize: '0.9rem' }}>
              🎂 Birthdays
            </span>
            <span className="badge badge-lavender" style={{ padding: '8px 16px', fontSize: '0.9rem' }}>
              💍 Anniversaries
            </span>
            <span className="badge badge-mint" style={{ padding: '8px 16px', fontSize: '0.9rem' }}>
              🌸 Best Friends
            </span>
            <span className="badge badge-pink" style={{ padding: '8px 16px', fontSize: '0.9rem' }}>
              🥂 Congratulations
            </span>
            <span className="badge badge-lavender" style={{ padding: '8px 16px', fontSize: '0.9rem' }}>
              💐 Thank You
            </span>
          </div>

          <div style={{ marginTop: '30px' }}>
            <button
              type="button"
              onClick={goToCreate}
              className="btn btn-primary btn-lg"
            >
              Start Creating Now <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
