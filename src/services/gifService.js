import { GIFEncoder, quantize, applyPalette } from 'gifenc'

/**
 * Helper to wrap text into multiple lines on an HTML5 canvas.
 */
function wrapText(ctx, text, maxWidth) {
  if (!text) return []
  const paragraphs = text.split('\n')
  const lines = []

  for (const para of paragraphs) {
    if (para.trim() === '') {
      lines.push('')
      continue
    }
    const words = para.split(' ')
    let currentLine = words[0] || ''

    for (let i = 1; i < words.length; i++) {
      const word = words[i]
      const testLine = currentLine + ' ' + word
      const metrics = ctx.measureText(testLine)
      if (metrics.width > maxWidth) {
        lines.push(currentLine)
        currentLine = word
      } else {
        currentLine = testLine
      }
    }
    if (currentLine) {
      lines.push(currentLine)
    }
  }
  return lines
}

/**
 * Draws rounded rectangle on canvas.
 */
function roundRect(ctx, x, y, width, height, radius) {
  ctx.beginPath()
  ctx.moveTo(x + radius, y)
  ctx.lineTo(x + width - radius, y)
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius)
  ctx.lineTo(x + width, y + height - radius)
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height)
  ctx.lineTo(x + radius, y + height)
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius)
  ctx.lineTo(x, y + radius)
  ctx.quadraticCurveTo(x, y, x + radius, y)
  ctx.closePath()
}

/**
 * Generates an animated GIF showing:
 * 1. Closed gift box
 * 2. Box opening
 * 3. Message, emojis, recipient name & caption emerging
 * 4. Final readable scene with extended pause
 */
export async function createSurpriseGif({
  recipient = 'Someone Special',
  occasion = 'Birthday',
  message = '',
  caption = '',
  sender = '',
  boxColor = '#ff8fa3',
  ribbonColor = '#ffd166',
  width = 460,
  height = 460
}) {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  if (!ctx) throw new Error('Canvas 2D context not available')

  const gif = GIFEncoder()
  const totalFrames = 15

  // Confetti particles for scenes 2 & 3
  const confettiParticles = Array.from({ length: 32 }, (_, i) => ({
    x: width / 2 + (Math.sin(i * 1.3) * (width * 0.45)),
    y: height / 2 + (Math.cos(i * 1.7) * (height * 0.4)),
    size: 4 + (i % 5) * 2,
    color: ['#ff758f', '#ffd166', '#c8b6ff', '#80ed99', '#f72585', '#48cae4'][i % 6],
    rotation: i * 0.4
  }))

  const finalCaption = caption !== undefined ? caption.trim() : (sender ? `With love, ${sender.trim()} 💖` : '')

  for (let frame = 0; frame < totalFrames; frame++) {
    // 1. Draw Background
    const bgGrad = ctx.createLinearGradient(0, 0, width, height)
    bgGrad.addColorStop(0, '#fff5f7')
    bgGrad.addColorStop(0.5, '#fdf4ff')
    bgGrad.addColorStop(1, '#fffbf0')
    ctx.fillStyle = bgGrad
    ctx.fillRect(0, 0, width, height)

    // Corner decorative accents
    ctx.font = '18px sans-serif'
    ctx.fillText('✨', 18, 30)
    ctx.fillText('💖', width - 36, 30)
    ctx.fillText('🎈', 18, height - 16)
    ctx.fillText('🌸', width - 36, height - 16)

    // SCENE 1: Closed Gift Box (Frames 0 - 3)
    if (frame <= 3) {
      const bounce = Math.sin(frame * 0.8) * 6
      const boxW = 160
      const boxH = 120
      const boxX = (width - boxW) / 2
      const boxY = 200 + bounce

      // Occasion Header
      ctx.textAlign = 'center'
      ctx.fillStyle = '#ff758f'
      ctx.font = 'bold 15px "Plus Jakarta Sans", sans-serif'
      ctx.fillText(`🎁 ${occasion.toUpperCase()} SURPRISE`, width / 2, 75)

      ctx.fillStyle = '#33213a'
      ctx.font = 'bold 24px "Fredoka", cursive, sans-serif'
      ctx.fillText(`For ${recipient || 'Someone Special'}!`, width / 2, 115)

      ctx.fillStyle = '#6b5876'
      ctx.font = '14px "Plus Jakarta Sans", sans-serif'
      ctx.fillText('Tap to unbox your special surprise...', width / 2, 145)

      // Box Body
      ctx.fillStyle = boxColor
      roundRect(ctx, boxX, boxY, boxW, boxH, 10)
      ctx.fill()

      // Vertical & Horizontal Ribbon
      ctx.fillStyle = ribbonColor
      ctx.fillRect(boxX + (boxW - 32) / 2, boxY, 32, boxH)
      ctx.fillRect(boxX, boxY + (boxH - 28) / 2, boxW, 28)

      // Box Lid
      const lidW = boxW + 16
      const lidH = 34
      const lidX = (width - lidW) / 2
      const lidY = boxY - 14

      ctx.fillStyle = boxColor
      roundRect(ctx, lidX, lidY, lidW, lidH, 6)
      ctx.fill()

      // Lid Ribbon
      ctx.fillStyle = ribbonColor
      ctx.fillRect(lidX + (lidW - 32) / 2, lidY, 32, lidH)

      // Bow on Top
      ctx.beginPath()
      ctx.ellipse(width / 2 - 20, lidY - 10, 18, 12, -0.4, 0, Math.PI * 2)
      ctx.ellipse(width / 2 + 20, lidY - 10, 18, 12, 0.4, 0, Math.PI * 2)
      ctx.fill()

      ctx.beginPath()
      ctx.arc(width / 2, lidY - 6, 9, 0, Math.PI * 2)
      ctx.fill()

      // Gift Tag
      ctx.save()
      ctx.translate(boxX + boxW - 20, boxY + 25)
      ctx.rotate(0.2)
      ctx.fillStyle = '#ffffff'
      roundRect(ctx, 0, 0, 90, 28, 6)
      ctx.fill()
      ctx.strokeStyle = ribbonColor
      ctx.lineWidth = 2
      ctx.stroke()
      ctx.fillStyle = '#33213a'
      ctx.font = 'bold 12px "Fredoka", cursive, sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText(`To: ${recipient || 'You'} ✨`, 45, 18)
      ctx.restore()
    }

    // SCENE 2: Box Opening & Light Rays Burst (Frames 4 - 6)
    else if (frame >= 4 && frame <= 6) {
      const openProgress = (frame - 3) / 3
      const boxW = 160
      const boxH = 120
      const boxX = (width - boxW) / 2
      const boxY = 240

      // Glowing rays from open box
      const rayGrad = ctx.createRadialGradient(width / 2, boxY + 20, 10, width / 2, boxY + 20, 160)
      rayGrad.addColorStop(0, 'rgba(255, 230, 100, 0.8)')
      rayGrad.addColorStop(0.5, 'rgba(255, 143, 163, 0.4)')
      rayGrad.addColorStop(1, 'rgba(255, 255, 255, 0)')
      ctx.fillStyle = rayGrad
      ctx.beginPath()
      ctx.arc(width / 2, boxY + 20, 150 * openProgress, 0, Math.PI * 2)
      ctx.fill()

      // Flying Lid
      const lidOffset = openProgress * 90
      const lidAngle = -0.35 * openProgress
      ctx.save()
      ctx.translate(width / 2, boxY - 10 - lidOffset)
      ctx.rotate(lidAngle)
      ctx.fillStyle = boxColor
      roundRect(ctx, -88, -17, 176, 34, 6)
      ctx.fill()
      ctx.fillStyle = ribbonColor
      ctx.fillRect(-16, -17, 32, 34)
      ctx.restore()

      // Box Body
      ctx.fillStyle = boxColor
      roundRect(ctx, boxX, boxY, boxW, boxH, 10)
      ctx.fill()
      ctx.fillStyle = ribbonColor
      ctx.fillRect(boxX + (boxW - 32) / 2, boxY, 32, boxH)
      ctx.fillRect(boxX, boxY + (boxH - 28) / 2, boxW, 28)

      // Bursting Confetti
      confettiParticles.slice(0, 18).forEach(p => {
        ctx.save()
        ctx.translate(p.x * openProgress + (width / 2) * (1 - openProgress), p.y * openProgress + boxY * (1 - openProgress))
        ctx.rotate(p.rotation)
        ctx.fillStyle = p.color
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size)
        ctx.restore()
      })

      // Header
      ctx.textAlign = 'center'
      ctx.fillStyle = '#ff758f'
      ctx.font = 'bold 22px "Fredoka", cursive, sans-serif'
      ctx.fillText('Opening your surprise... ✨', width / 2, 70)
    }

    // SCENE 3: Message & Card Emerging from Box (Frames 7 - 10)
    else if (frame >= 7 && frame <= 10) {
      const riseProgress = (frame - 6) / 4
      const cardW = 380 * (0.85 + 0.15 * riseProgress)
      const cardH = 340 * (0.85 + 0.15 * riseProgress)
      const cardX = (width - cardW) / 2
      const cardY = 190 - riseProgress * 130

      // Card Background
      ctx.fillStyle = '#ffffff'
      roundRect(ctx, cardX, cardY, cardW, cardH, 18)
      ctx.fill()
      ctx.strokeStyle = '#f0e4ec'
      ctx.lineWidth = 2
      ctx.stroke()

      // Flying Emojis
      ctx.font = '24px sans-serif'
      ctx.fillText('🎂', cardX + 20, cardY + 35)
      ctx.fillText('🎉', cardX + cardW - 35, cardY + 35)
      ctx.fillText('💖', cardX + 30, cardY + cardH - 20)
      ctx.fillText('✨', cardX + cardW - 40, cardY + cardH - 20)

      // Card Header
      ctx.textAlign = 'center'
      ctx.fillStyle = '#ff758f'
      ctx.font = 'bold 13px "Plus Jakarta Sans", sans-serif'
      ctx.fillText(`✨ ${occasion.toUpperCase()} WISH ✨`, width / 2, cardY + 35)

      ctx.fillStyle = '#33213a'
      ctx.font = 'bold 22px "Fredoka", cursive, sans-serif'
      ctx.fillText(`For ${recipient || 'Someone Special'} 💖`, width / 2, cardY + 68)

      // Unfolding Message Preview
      ctx.fillStyle = '#4a284e'
      ctx.font = '14px "Plus Jakarta Sans", sans-serif'
      const lines = wrapText(ctx, message, cardW - 60)
      lines.slice(0, 4).forEach((line, idx) => {
        ctx.fillText(line, width / 2, cardY + 105 + idx * 22)
      })

      // Custom Caption if provided
      if (finalCaption) {
        ctx.fillStyle = '#ff758f'
        ctx.font = 'bold 18px "Caveat", cursive, sans-serif'
        ctx.fillText(finalCaption, width / 2, cardY + cardH - 32)
      }
    }

    // SCENE 4: Final Scene - Clear, Readable Greeting Card (Frames 11 - 14)
    else {
      const cardW = 390
      const cardH = 360
      const cardX = (width - cardW) / 2
      const cardY = 50

      // Card Box Shadow Effect
      ctx.fillStyle = 'rgba(232, 175, 190, 0.25)'
      roundRect(ctx, cardX + 4, cardY + 6, cardW, cardH, 20)
      ctx.fill()

      // Card Background
      ctx.fillStyle = '#ffffff'
      roundRect(ctx, cardX, cardY, cardW, cardH, 20)
      ctx.fill()
      ctx.strokeStyle = '#ffd1dc'
      ctx.lineWidth = 2.5
      ctx.stroke()

      // Decorative Top Ribbon Banner
      ctx.fillStyle = '#fff0f3'
      roundRect(ctx, cardX + 30, cardY + 14, cardW - 60, 26, 13)
      ctx.fill()

      ctx.textAlign = 'center'
      ctx.fillStyle = '#ff758f'
      ctx.font = 'bold 12px "Plus Jakarta Sans", sans-serif'
      ctx.fillText(`🎉 SPECIAL ${occasion.toUpperCase()} GREETING 🎉`, width / 2, cardY + 31)

      // Recipient Heading
      ctx.fillStyle = '#33213a'
      ctx.font = 'bold 23px "Fredoka", cursive, sans-serif'
      ctx.fillText(`For ${recipient || 'Someone Special'} 💖`, width / 2, cardY + 68)

      // Mini Separator Line
      ctx.strokeStyle = '#fbcfe8'
      ctx.lineWidth = 1.5
      ctx.beginPath()
      ctx.moveTo(width / 2 - 40, cardY + 80)
      ctx.lineTo(width / 2 + 40, cardY + 80)
      ctx.stroke()

      // Full Message - Cleanly Wrapped & Readable
      ctx.fillStyle = '#33213a'
      ctx.font = '14px "Plus Jakarta Sans", sans-serif'
      const lines = wrapText(ctx, message || 'Wishing you endless happiness and sweet moments today and always!', cardW - 50)
      const maxDisplayLines = finalCaption ? 5 : 7
      lines.slice(0, maxDisplayLines).forEach((line, idx) => {
        ctx.fillText(line, width / 2, cardY + 108 + idx * 23)
      })

      // Custom Handwritten Caption
      if (finalCaption) {
        ctx.fillStyle = '#ff758f'
        ctx.font = 'bold 21px "Caveat", cursive, sans-serif'
        ctx.fillText(finalCaption, width / 2, cardY + cardH - 42)
      }

      // Small Branding Footnote
      ctx.fillStyle = '#a898aa'
      ctx.font = '10px "Plus Jakarta Sans", sans-serif'
      ctx.fillText('SurpriseCraft ✨', width / 2, cardY + cardH - 14)
    }

    // 2. Encode Canvas Frame into GIF
    const { data } = ctx.getImageData(0, 0, width, height)
    const palette = quantize(data, 256)
    const index = applyPalette(data, palette)

    // Frame delay:
    // Scene 1: 450ms per frame
    // Scene 2: 180ms per frame
    // Scene 3: 220ms per frame
    // Scene 4 (final readable pause): 2800ms on frame 14!
    let delay = 220
    if (frame <= 3) delay = 420
    else if (frame <= 6) delay = 180
    else if (frame <= 10) delay = 240
    else if (frame === totalFrames - 1) delay = 2800 // Extended readable pause
    else delay = 600

    gif.writeFrame(index, width, height, { palette, delay })
  }

  gif.finish()
  const bytes = gif.bytes()
  const blob = new Blob([bytes], { type: 'image/gif' })
  const dataUrl = URL.createObjectURL(blob)
  const filename = `surprise-for-${(recipient || 'special').toLowerCase().replace(/\s+/g, '-')}.gif`
  const file = new File([blob], filename, { type: 'image/gif' })

  return {
    bytes,
    blob,
    dataUrl,
    file,
    filename
  }
}
