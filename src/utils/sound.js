// Web Audio API Synthesizer - Zero external audio file dependencies

let audioCtx = null

function getAudioContext() {
  if (typeof window === 'undefined') return null
  if (!audioCtx) {
    const AudioContext = window.AudioContext || window.webkitAudioContext
    if (AudioContext) {
      audioCtx = new AudioContext()
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume()
  }
  return audioCtx
}

export function isSoundEnabled() {
  if (typeof window === 'undefined') return true
  const saved = localStorage.getItem('surprisecraft_sound_enabled')
  return saved !== 'false' // default to true
}

export function setSoundEnabled(enabled) {
  if (typeof window === 'undefined') return
  localStorage.setItem('surprisecraft_sound_enabled', enabled ? 'true' : 'false')
}

// Celebration Arpeggio (Sparkling Chime)
export function playCelebrationChime() {
  if (!isSoundEnabled()) return
  const ctx = getAudioContext()
  if (!ctx) return

  // Play a sparkling major arpeggio: C5, E5, G5, B5, C6
  const notes = [523.25, 659.25, 783.99, 987.77, 1046.50]
  const now = ctx.currentTime

  notes.forEach((freq, idx) => {
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()

    osc.type = 'triangle'
    osc.frequency.setValueAtTime(freq, now + idx * 0.1)

    // Soft gentle envelope
    gain.gain.setValueAtTime(0, now + idx * 0.1)
    gain.gain.linearRampToValueAtTime(0.25, now + idx * 0.1 + 0.02)
    gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.1 + 0.8)

    osc.connect(gain)
    gain.connect(ctx.destination)

    osc.start(now + idx * 0.1)
    osc.stop(now + idx * 0.1 + 0.9)
  })
}

// Gentle pop sound when tapping or opening lid
export function playPopSound() {
  if (!isSoundEnabled()) return
  const ctx = getAudioContext()
  if (!ctx) return

  const now = ctx.currentTime
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()

  osc.type = 'sine'
  osc.frequency.setValueAtTime(400, now)
  osc.frequency.exponentialRampToValueAtTime(160, now + 0.08)

  gain.gain.setValueAtTime(0.2, now)
  gain.gain.exponentialRampToValueAtTime(0.01, now + 0.08)

  osc.connect(gain)
  gain.connect(ctx.destination)

  osc.start(now)
  osc.stop(now + 0.09)
}
