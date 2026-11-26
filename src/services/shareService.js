// Sharing Service for Text Messages, Persistent Surprise Links, WhatsApp & Instagram

/**
 * Detects if the current page is being hosted locally (e.g. localhost, 127.0.0.1).
 */
export function isLocalEnvironment() {
  if (typeof window === 'undefined') return false
  const host = window.location.hostname
  return host === 'localhost' || host === '127.0.0.1' || host === '::1'
}

/**
 * Builds the full public URL for a persistent surprise ID.
 * Priority:
 * 1. VITE_PUBLIC_APP_URL environment variable if provided (e.g. https://surprisecraft.app)
 * 2. Window location origin (HTTPS if deployed, or current host)
 */
export function buildSurpriseUrl(surpriseId) {
  if (typeof window === 'undefined') return ''

  const envUrl = typeof import.meta !== 'undefined' && import.meta.env ? import.meta.env.VITE_PUBLIC_APP_URL : null
  if (envUrl && typeof envUrl === 'string' && envUrl.trim()) {
    const base = envUrl.trim().replace(/\/$/, '')
    return `${base}/#/surprise/${surpriseId}`
  }

  const origin = window.location.origin
  const pathname = window.location.pathname.replace(/\/$/, '')
  return `${origin}${pathname}/#/surprise/${surpriseId}`
}

/**
 * Encodes text into a WhatsApp direct link with line breaks and emojis preserved.
 */
export function getWhatsAppShareUrl(text) {
  return `https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`
}

/**
 * Open WhatsApp directly in new window or mobile app.
 */
export function openWhatsApp(text) {
  const url = getWhatsAppShareUrl(text)
  window.open(url, '_blank', 'noopener,noreferrer')
}

/**
 * Formats a clean simple text message with recipient, message, and sender.
 */
export function formatTextMessage({ recipient, message, sender, occasion, caption }) {
  const parts = []
  
  if (recipient) {
    if (occasion === 'Birthday') {
      parts.push(`Dear ${recipient.trim()}, 🎂`)
    } else if (occasion === 'Anniversary') {
      parts.push(`Dearest ${recipient.trim()}, 💍`)
    } else {
      parts.push(`Hey ${recipient.trim()}! ✨`)
    }
    parts.push('')
  }

  if (message) {
    parts.push(message.trim())
  }

  if (caption !== undefined) {
    if (caption && caption.trim()) {
      parts.push('')
      parts.push(caption.trim())
    }
  } else if (sender) {
    parts.push('')
    parts.push(`With love, ${sender.trim()} 💖`)
  }

  return parts.join('\n')
}

/**
 * Formats combined invitation message + surprise link for Option D.
 */
export function formatInvitationWithLink({ recipient, occasion, surpriseUrl, customIntro, caption }) {
  if (customIntro && customIntro.trim()) {
    return `${customIntro.trim()}\n\n🎁 ${surpriseUrl}`
  }

  const name = recipient ? recipient.trim() : 'there'
  const event = occasion && occasion !== 'Other' ? occasion.toLowerCase() : 'special'

  let text = `Hey ${name}! I made a little ${event} surprise for you. Tap to open it here! 🎁✨`
  if (caption && caption.trim()) {
    text += `\n\n${caption.trim()}`
  }
  return `${text}\n\n${surpriseUrl}`
}

/**
 * Copies text to the clipboard with modern API and legacy fallback.
 */
export async function copyToClipboard(text) {
  if (!text) return false

  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text)
      return true
    } catch (err) {
      console.warn('navigator.clipboard.writeText failed, using fallback:', err)
    }
  }

  // Fallback for older browsers or non-HTTPS contexts
  try {
    const textArea = document.createElement('textarea')
    textArea.value = text
    textArea.style.position = 'fixed'
    textArea.style.left = '-9999px'
    textArea.style.top = '0'
    document.body.appendChild(textArea)
    textArea.focus()
    textArea.select()
    const successful = document.execCommand('copy')
    document.body.removeChild(textArea)
    return successful
  } catch (err) {
    console.error('Clipboard copy failed:', err)
    return false
  }
}

/**
 * Invokes native Web Share API where supported on mobile/desktop.
 */
export async function shareNative({ title, text, url, files }) {
  if (typeof navigator === 'undefined' || !navigator.share) {
    return { supported: false, success: false, reason: 'Web Share API not supported on this browser' }
  }

  const shareData = {}
  if (title) shareData.title = title
  if (text) shareData.text = text
  if (url) shareData.url = url
  if (files && navigator.canShare && navigator.canShare({ files })) {
    shareData.files = files
  }

  try {
    await navigator.share(shareData)
    return { supported: true, success: true }
  } catch (err) {
    if (err.name === 'AbortError') {
      return { supported: true, success: false, reason: 'Share cancelled by user' }
    }
    return { supported: true, success: false, reason: err.message }
  }
}
