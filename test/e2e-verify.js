import assert from 'node:assert'
import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')

console.log('🧪 Starting End-to-End Server & Routing Verification...')

// Launch server on test port 3999
process.env.PORT = '3999'
const serverModule = await import('../server.js')

function makeRequest(path, method = 'GET', body = null) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: '127.0.0.1',
      port: 3999,
      path,
      method,
      headers: {
        'Content-Type': 'application/json'
      }
    }

    const req = http.request(options, (res) => {
      let data = ''
      res.on('data', chunk => { data += chunk })
      res.on('end', () => {
        resolve({
          statusCode: res.statusCode,
          headers: res.headers,
          body: data
        })
      })
    })

    req.on('error', reject)
    if (body) req.write(JSON.stringify(body))
    req.end()
  })
}

try {
  // Test 1: Create a new surprise via POST /api/surprises
  console.log('\n--- Step 1: Create & Save Surprise ---')
  const newSurprise = {
    recipient: 'Alia',
    sender: 'Harshaupani',
    caption: 'With lots of love, Harshaupani 💗',
    occasion: 'Birthday',
    message: 'Happy Birthday Alia! Wishing you endless smiles and magical moments!',
    boxColor: '#ff8fa3',
    ribbonColor: '#ffd166',
    fontFamily: 'font-heading',
    bgTheme: 'pastel-mesh'
  }

  const createRes = await makeRequest('/api/surprises', 'POST', newSurprise)
  assert.strictEqual(createRes.statusCode, 201, 'Should return 201 Created')
  const createData = JSON.parse(createRes.body)
  assert(createData.success, 'Save should report success')
  assert(createData.id, 'Should generate a surprise ID')
  const surpriseId = createData.id
  console.log(`✅ Surprise created successfully with ID: ${surpriseId}`)

  // Test 2: Fetch surprise in a fresh session via GET /api/surprises/:id
  console.log('\n--- Step 2: Fresh Session Fetch ---')
  const fetchRes = await makeRequest(`/api/surprises/${surpriseId}`, 'GET')
  assert.strictEqual(fetchRes.statusCode, 200, 'Should return 200 OK')
  const fetched = JSON.parse(fetchRes.body)
  assert.strictEqual(fetched.recipient, 'Alia')
  assert.strictEqual(fetched.caption, 'With lots of love, Harshaupani 💗')
  assert.strictEqual(fetched.message, 'Happy Birthday Alia! Wishing you endless smiles and magical moments!')
  console.log('✅ Fresh session retrieved exact surprise data including custom caption & message')

  // Test 3: Edit the surprise and verify update on the same ID
  console.log('\n--- Step 3: Update Surprise with Recent Changes ---')
  const updatedSurprise = {
    ...fetched,
    message: 'Happy 21st Birthday Alia! You are so loved!',
    caption: 'Best wishes always, Harshaupani 🌟'
  }
  const updateRes = await makeRequest('/api/surprises', 'POST', updatedSurprise)
  assert.strictEqual(updateRes.statusCode, 201)
  
  // Re-fetch to confirm update
  const refetchRes = await makeRequest(`/api/surprises/${surpriseId}`, 'GET')
  const refetched = JSON.parse(refetchRes.body)
  assert.strictEqual(refetched.message, 'Happy 21st Birthday Alia! You are so loved!')
  assert.strictEqual(refetched.caption, 'Best wishes always, Harshaupani 🌟')
  console.log('✅ Recent edits successfully persisted and re-loaded on the exact same surprise ID')

  // Test 4: SPA Route fallback for direct browser navigation and refresh
  console.log('\n--- Step 4: Direct Navigation & Refresh Fallback ---')
  const spaRes = await makeRequest(`/surprise/${surpriseId}`, 'GET')
  assert.strictEqual(spaRes.statusCode, 200, 'Direct surprise route should serve SPA index.html')
  assert(spaRes.body.includes('<div id="root"></div>'), 'Should serve SPA index.html containing root mount point')
  console.log('✅ Direct path navigation (/surprise/:id) and page refresh successfully serves the interactive web app')

  // Test 5: Verify 404 behavior on non-existent surprise ID
  console.log('\n--- Step 5: Non-existent Surprise ID Diagnostics ---')
  const missingRes = await makeRequest('/api/surprises/surp_nonexistent_99999', 'GET')
  assert.strictEqual(missingRes.statusCode, 404, 'Non-existent surprise should return 404')
  console.log('✅ Server cleanly returns 404 for missing IDs without crashing or hanging')

  console.log('\n🎉 ALL 5 END-TO-END VERIFICATION STEPS PASSED SUCCESSFULLY!\n')
  process.exit(0)
} catch (err) {
  console.error('❌ E2E Verification failed:', err)
  process.exit(1)
}
