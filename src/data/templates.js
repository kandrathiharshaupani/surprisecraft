// Pre-written heartfelt, cute, and funny templates for various occasions

export const OCCASIONS = [
  { id: 'Birthday', label: '🎂 Birthday', icon: '🎂' },
  { id: 'Anniversary', label: '💍 Anniversary', icon: '💍' },
  { id: 'Friendship', label: '🌸 Friendship', icon: '🌸' },
  { id: 'Other', label: '✨ Other / Celebration', icon: '✨' },
]

export const OCCASION_TEMPLATES = {
  Birthday: [
    {
      title: 'Sweet & Warm 💖',
      text: `Happy Birthday! 🎂✨

May your year ahead be sprinkled with laughter, sweet surprises, and countless moments that make your heart smile. Never stop shining! 🌟

With lots of love,`
    },
    {
      title: 'Best Friend Energy 🥳',
      text: `HAPPY BIRTHDAY TO MY ABSOLUTE FAVORITE PERSON! 🎉🥳

Another year of making memories, laughing at our own silly jokes, and being utterly iconic. I'm so grateful to have you in my life. Let's celebrate big! 🍰🥂

Hugs and love,`
    },
    {
      title: 'Short & Cute 🎈',
      text: `Happy Birthday! 🎈 Wishing you the happiest of days, delicious cake, and dreams coming true. Have a blast today! 🎂💖`
    }
  ],
  Anniversary: [
    {
      title: 'Romantic & Deep 💍',
      text: `Happy Anniversary, my love! 💍🌹

Every single day with you is a gift I cherish. Thank you for filling my world with gentle love, shared laughter, and beautiful memories. Here's to us, today and always! 🥂✨

Forever yours,`
    },
    {
      title: 'Milestone Celebration 🥂',
      text: `Happy Anniversary! 🥂💖

To the most wonderful couple: may the love you share continue to grow deeper and brighter with every passing year. Wishing you endless happiness! 💐`
    }
  ],
  Friendship: [
    {
      title: 'Gratitude & Care 🌸',
      text: `Hey you! 🌸

Just wanted to remind you how special you are to me. Thank you for always listening, making me laugh, and being a truly wonderful friend. So lucky to have you! 💕`
    },
    {
      title: 'Cheer Up & Love ☀️',
      text: `Sending you a pocket full of sunshine and a big warm hug today! ☀️💛 Keep being the kind, amazing person that you are.`
    }
  ],
  Other: [
    {
      title: 'Congratulations 🎉',
      text: `Huge Congratulations! 🎉🥳

So incredibly proud of your hard work and achievements. You earned this moment—enjoy every second of it! Onward and upward! 🚀✨`
    },
    {
      title: 'Thank You 💐',
      text: `A heartfelt thank you for your kindness and support! 💐 It meant the world to me and brought a big smile to my face. 💖`
    }
  ]
}

export const QUICK_EMOJIS = ['🎂', '🎉', '💖', '🥳', '🎈', '🌸', '✨', '🥂', '💐', '🥰', '🎁', '⭐', '💌', '🧁']

export const COLOR_PRESETS = [
  { name: 'Blossom Pink', box: '#ff8fa3', ribbon: '#ffd166' },
  { name: 'Lavender Dream', box: '#c8b6ff', ribbon: '#ffc6ff' },
  { name: 'Mint Delight', box: '#95d5b2', ribbon: '#ffd166' },
  { name: 'Sky Sparkle', box: '#90e0ef', ribbon: '#ff758f' },
  { name: 'Sweet Peach', box: '#fbc4ab', ribbon: '#ffb5a7' },
  { name: 'Royal Plum', box: '#7b2cbf', ribbon: '#ffd166' },
  { name: 'Midnight Rose', box: '#3d348b', ribbon: '#f72585' },
]

export const RIBBON_PRESETS = [
  { name: 'Gold Silk', color: '#ffd166' },
  { name: 'Rose Petal', color: '#ff758f' },
  { name: 'Pure Pearl', color: '#ffffff' },
  { name: 'Lilac', color: '#e7c6ff' },
  { name: 'Mint Green', color: '#80ed99' },
  { name: 'Sky Blue', color: '#48cae4' },
]

export const BG_THEMES = [
  { id: 'pastel-mesh', name: 'Pastel Dream 🌸', style: 'bg-pastel-mesh' },
  { id: 'soft-cream', name: 'Vanilla Cream 🍦', style: 'bg-soft-cream' },
  { id: 'starry-lavender', name: 'Starry Lavender 🔮', style: 'bg-starry-lavender' },
  { id: 'mint-fresh', name: 'Mint Breeze 🌿', style: 'bg-mint-fresh' },
]

export const FONT_OPTIONS = [
  { id: 'heading', name: 'Playful (Fredoka)', className: 'font-heading' },
  { id: 'script', name: 'Handwritten (Caveat)', className: 'font-script' },
  { id: 'serif', name: 'Elegant (Playfair)', className: 'font-serif' },
  { id: 'pacifico', name: 'Bubbly (Pacifico)', className: 'font-pacifico' },
  { id: 'sans', name: 'Modern Sans', className: 'font-sans' },
]
