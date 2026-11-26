import confetti from 'canvas-confetti'

export function triggerCelebrationConfetti() {
  // Center burst
  confetti({
    particleCount: 80,
    spread: 90,
    origin: { y: 0.6 },
    colors: ['#ff8fa3', '#ffd166', '#c8b6ff', '#80ed99', '#f72585', '#48cae4']
  })

  // Left and right side fountains
  setTimeout(() => {
    confetti({
      particleCount: 50,
      angle: 60,
      spread: 60,
      origin: { x: 0.1, y: 0.7 },
      colors: ['#ff8fa3', '#ffd166', '#e7c6ff']
    })
    confetti({
      particleCount: 50,
      angle: 120,
      spread: 60,
      origin: { x: 0.9, y: 0.7 },
      colors: ['#80ed99', '#ff758f', '#90e0ef']
    })
  }, 200)
}
