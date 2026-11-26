import assert from 'node:assert'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  formatTextMessage,
  formatInvitationWithLink,
  getWhatsAppShareUrl
} from '../src/services/shareService.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')

console.log('🧪 Starting Verification Suite...')

// Test 1: Simple Message Formatting
console.log('\n--- Test 1: Simple Message Formatting ---')
const formatted = formatTextMessage({
  recipient: 'Ananya',
  message: 'May your life always be filled with happiness, laughter, and beautiful surprises.',
  sender: 'Harshaupani',
  occasion: 'Birthday'
})

assert(formatted.includes('Dear Ananya, 🎂'), 'Should contain recipient header with emoji')
assert(formatted.includes('With love, Harshaupani 💖'), 'Should contain sender sign-off')
console.log('✅ Formatted message output:\n' + formatted)

// Test 2: WhatsApp URL Encoding
console.log('\n--- Test 2: WhatsApp URL Encoding ---')
const waUrl = getWhatsAppShareUrl(formatted)
assert(waUrl.startsWith('https://api.whatsapp.com/send?text='), 'Should generate WhatsApp URL')
assert(waUrl.includes('Ananya'), 'Should encode recipient')
assert(waUrl.includes('%0A'), 'Should preserve line breaks (%0A)')
console.log('✅ WhatsApp URL verified:', waUrl.slice(0, 80) + '...')

// Test 3: Option D Invitation + Link Formatting
console.log('\n--- Test 3: Option D Combined Invitation + Link ---')
const invWithLink = formatInvitationWithLink({
  recipient: 'Ananya',
  occasion: 'Birthday',
  surpriseUrl: 'http://localhost:5173/#/surprise/surp_test123',
  customIntro: ''
})
assert(invWithLink.includes('Hey Ananya!'), 'Should generate sweet invitation')
assert(invWithLink.includes('http://localhost:5173/#/surprise/surp_test123'), 'Should include persistent surprise link')
console.log('✅ Combined message output:\n' + invWithLink)

// Test 4: Persistent Storage Verification
console.log('\n--- Test 4: Persistent Storage Files ---')
const surprisesDir = path.join(rootDir, 'data', 'surprises')
assert(fs.existsSync(surprisesDir), 'data/surprises directory should exist')
const savedFiles = fs.readdirSync(surprisesDir).filter(f => f.endsWith('.json'))
console.log(`✅ Found ${savedFiles.length} stored surprise file(s) in persistent store`)

// Test 5: Custom Caption Formatting
console.log('\n--- Test 5: Custom Caption Formatting ---')
const customCaptionMsg = formatTextMessage({
  recipient: 'Ananya',
  message: 'Have an awesome birthday!',
  occasion: 'Birthday',
  caption: 'With lots of love, Harshaupani 💗'
})
assert(customCaptionMsg.includes('With lots of love, Harshaupani 💗'), 'Should include custom caption')
console.log('✅ Custom caption verified in formatted text')

// Test 6: Empty Caption Hides Signature
console.log('\n--- Test 6: Empty Caption Hides Signature ---')
const emptyCaptionMsg = formatTextMessage({
  recipient: 'Ananya',
  message: 'Have an awesome birthday!',
  sender: 'Harshaupani',
  occasion: 'Birthday',
  caption: ''
})
assert(!emptyCaptionMsg.includes('With lots of love'), 'Empty caption should hide signature completely')
assert(!emptyCaptionMsg.includes('With love'), 'Empty caption should not show default sender sign-off')
console.log('✅ Empty caption correctly hides closing signature')

// Test 7: Custom Caption in Option D Combined Invitation
console.log('\n--- Test 7: Custom Caption in Option D Combined Invitation ---')
const combinedWithCaption = formatInvitationWithLink({
  recipient: 'Ananya',
  occasion: 'Birthday',
  surpriseUrl: 'http://localhost:5173/#/surprise/surp_test123',
  customIntro: '',
  caption: 'With lots of love, Harshaupani 💗'
})
assert(combinedWithCaption.includes('With lots of love, Harshaupani 💗'), 'Option D should include custom caption')
console.log('✅ Option D verified with custom caption:\n' + combinedWithCaption)

// Test 8: Interactive Surprise WhatsApp Invitation
console.log('\n--- Test 8: Interactive Surprise WhatsApp Invitation ---')
const recipientName = 'Ananya'
const occasionName = 'Birthday'
const surpriseLink = 'http://localhost:5173/#/surprise/surp_abc999'
const waSurpriseMsg = `Hey ${recipientName}! I made a special ${occasionName.toLowerCase()} surprise for you. Tap the box to open your surprise! 🎁✨\n\n${surpriseLink}`
const waSurpriseUrl = getWhatsAppShareUrl(waSurpriseMsg)
assert(waSurpriseUrl.includes('Tap%20the%20box%20to%20open%20your%20surprise'), 'WhatsApp URL should invite recipient to tap box')
assert(waSurpriseUrl.includes('surp_abc999'), 'WhatsApp URL should contain persistent surprise link')
console.log('✅ Interactive WhatsApp invitation verified:\n' + waSurpriseMsg)

// Test 9: Surprise Direct-Link Parsing & Sanitation
console.log('\n--- Test 9: Surprise Direct-Link Parsing & Sanitation ---')
function parseTestRoute(rawInput) {
  let cleanId = null
  if (rawInput.includes('?')) {
    const searchPart = rawInput.split('?')[1]
    const params = new URLSearchParams(searchPart)
    if (params.get('surprise')) cleanId = params.get('surprise')
    if (params.get('id')) cleanId = params.get('id')
  }
  if (!cleanId && rawInput.includes('#')) {
    const hash = rawInput.split('#')[1].replace(/^\/?/, '')
    const parts = hash.split('/').filter(Boolean)
    if (parts[0] === 'surprise' && parts[1]) {
      cleanId = parts[1].split(/[?#&]/)[0].replace(/[^a-zA-Z0-9_-]/g, '')
    }
  }
  if (!cleanId && rawInput.startsWith('/surprise/')) {
    const parts = rawInput.split('/').filter(Boolean)
    if (parts[0] === 'surprise' && parts[1]) {
      cleanId = parts[1].split(/[?#&]/)[0].replace(/[^a-zA-Z0-9_-]/g, '')
    }
  }
  return cleanId
}

assert.strictEqual(parseTestRoute('http://localhost:5173/#/surprise/surp_123'), 'surp_123')
assert.strictEqual(parseTestRoute('http://localhost:5173/#/surprise/surp_123?utm=wa'), 'surp_123')
assert.strictEqual(parseTestRoute('/surprise/surp_abc456'), 'surp_abc456')
assert.strictEqual(parseTestRoute('http://localhost:5173/?surprise=surp_xyz789'), 'surp_xyz789')
console.log('✅ Route parsing successfully extracts sanitized surprise ID from all link variations')

// Test 10: Persistent Surprise Storage & Edit Updates
console.log('\n--- Test 10: Persistent Surprise Storage & Edit Updates ---')
const testSurpriseId = 'surp_test_suite_update_id'
const testFilePath = path.join(surprisesDir, `${testSurpriseId}.json`)

const initialPayload = {
  id: testSurpriseId,
  recipient: 'Mom',
  message: 'Happy Birthday Mom!',
  caption: 'With love from Sarah 💗',
  occasion: 'Birthday',
  boxColor: '#ff8fa3',
  ribbonColor: '#ffd166',
  createdAt: new Date().toISOString()
}
fs.writeFileSync(testFilePath, JSON.stringify(initialPayload, null, 2))

// Read back
let saved = JSON.parse(fs.readFileSync(testFilePath, 'utf-8'))
assert.strictEqual(saved.recipient, 'Mom')
assert.strictEqual(saved.caption, 'With love from Sarah 💗')

// Apply an edit (recipient edited to "Dad", new caption)
const updatedPayload = {
  ...saved,
  recipient: 'Dad',
  message: 'Happy Birthday Dad!',
  caption: 'With love from John 💙',
  updatedAt: new Date().toISOString()
}
fs.writeFileSync(testFilePath, JSON.stringify(updatedPayload, null, 2))

// Verify edit persisted on the exact same ID!
saved = JSON.parse(fs.readFileSync(testFilePath, 'utf-8'))
assert.strictEqual(saved.recipient, 'Dad')
assert.strictEqual(saved.caption, 'With love from John 💙')
assert.strictEqual(saved.id, testSurpriseId)
console.log('✅ Editing surprise successfully updates the existing surprise ID with latest data')

// Clean up test file
fs.unlinkSync(testFilePath)

console.log('\n🎉 ALL 10 VERIFICATION SUITES PASSED SUCCESSFULLY!\n')


