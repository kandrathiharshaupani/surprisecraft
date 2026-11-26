import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const dataDir = path.resolve(__dirname, 'data', 'surprises')

if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true })
}

function surpriseApiPlugin() {
  const handler = async (req, res, next) => {
    // Only handle /api/surprises routes
    if (!req.url.startsWith('/api/surprises')) {
      return next()
    }

    res.setHeader('Access-Control-Allow-Origin', '*')
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type')

    if (req.method === 'OPTIONS') {
      res.statusCode = 204
      return res.end()
    }

    const urlObj = new URL(req.url, 'http://localhost')
    const pathname = urlObj.pathname

    // Extract surprise ID from /api/surprises/:id or query param ?id=xxx
    const parts = pathname.split('/').filter(Boolean)
    const idFromPath = parts.length > 2 ? parts[2] : null
    const id = idFromPath || urlObj.searchParams.get('id')

    if (req.method === 'GET') {
      if (id) {
        // Sanitize ID to prevent path traversal
        const safeId = id.replace(/[^a-zA-Z0-9_-]/g, '')
        const filePath = path.join(dataDir, `${safeId}.json`)

        if (fs.existsSync(filePath)) {
          try {
            const content = fs.readFileSync(filePath, 'utf-8')
            res.setHeader('Content-Type', 'application/json')
            res.statusCode = 200
            return res.end(content)
          } catch (err) {
            res.statusCode = 500
            return res.end(JSON.stringify({ error: 'Failed to read surprise' }))
          }
        } else {
          res.statusCode = 404
          res.setHeader('Content-Type', 'application/json')
          return res.end(JSON.stringify({ error: 'Surprise not found' }))
        }
      } else {
        // List recent surprises
        try {
          const files = fs.readdirSync(dataDir).filter(f => f.endsWith('.json'))
          const list = files.slice(-20).map(file => {
            const raw = fs.readFileSync(path.join(dataDir, file), 'utf-8')
            const parsed = JSON.parse(raw)
            return {
              id: parsed.id,
              recipient: parsed.recipient,
              sender: parsed.sender,
              occasion: parsed.occasion,
              createdAt: parsed.createdAt,
            }
          })
          res.setHeader('Content-Type', 'application/json')
          return res.end(JSON.stringify({ success: true, count: list.length, items: list }))
        } catch (err) {
          res.statusCode = 500
          return res.end(JSON.stringify({ error: 'Failed to list surprises' }))
        }
      }
    }

    if (req.method === 'POST') {
      let bodyStr = ''
      req.on('data', chunk => {
        bodyStr += chunk
      })

      req.on('end', () => {
        try {
          const payload = JSON.parse(bodyStr || '{}')
          const generatedId =
            payload.id ||
            `surp_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`
          
          const safeId = generatedId.replace(/[^a-zA-Z0-9_-]/g, '')
          const surpriseData = {
            ...payload,
            id: safeId,
            createdAt: payload.createdAt || new Date().toISOString()
          }

          const filePath = path.join(dataDir, `${safeId}.json`)
          fs.writeFileSync(filePath, JSON.stringify(surpriseData, null, 2), 'utf-8')

          res.setHeader('Content-Type', 'application/json')
          res.statusCode = 201
          return res.end(JSON.stringify({
            success: true,
            id: safeId,
            message: 'Surprise stored successfully'
          }))
        } catch (err) {
          res.statusCode = 400
          res.setHeader('Content-Type', 'application/json')
          return res.end(JSON.stringify({ error: 'Invalid JSON payload', details: err.message }))
        }
      })
      return
    }

    res.statusCode = 405
    res.end(JSON.stringify({ error: 'Method not allowed' }))
  }

  return {
    name: 'surprise-api',
    configureServer(server) {
      server.middlewares.use(handler)
    },
    configurePreviewServer(server) {
      server.middlewares.use(handler)
    }
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), surpriseApiPlugin()],
  server: {
    host: true, // Listen on all network addresses (LAN / mobile testing)
    port: 5173,
  },
  preview: {
    host: true,
    port: 4173,
  }
})
