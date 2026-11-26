// Standalone Node.js server for production deployment
import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const dataDir = path.resolve(__dirname, 'data', 'surprises')
const distDir = path.resolve(__dirname, 'dist')
const PORT = process.env.PORT || 3000

if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true })
}

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2'
}

const server = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')

  if (req.method === 'OPTIONS') {
    res.statusCode = 204
    return res.end()
  }

  const urlObj = new URL(req.url, `http://${req.headers.host || 'localhost'}`)
  const pathname = urlObj.pathname

  // Handle /api/surprises API
  if (pathname.startsWith('/api/surprises')) {
    const parts = pathname.split('/').filter(Boolean)
    const idFromPath = parts.length > 2 ? parts[2] : null
    const id = idFromPath || urlObj.searchParams.get('id')

    if (req.method === 'GET') {
      if (id) {
        const safeId = id.replace(/[^a-zA-Z0-9_-]/g, '')
        const filePath = path.join(dataDir, `${safeId}.json`)
        if (fs.existsSync(filePath)) {
          const content = fs.readFileSync(filePath, 'utf-8')
          res.setHeader('Content-Type', 'application/json')
          res.statusCode = 200
          return res.end(content)
        } else {
          res.statusCode = 404
          res.setHeader('Content-Type', 'application/json')
          return res.end(JSON.stringify({ error: 'Surprise not found' }))
        }
      } else {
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
          return res.end(JSON.stringify({ error: 'Invalid JSON payload' }))
        }
      })
      return
    }
  }

  // Static files in dist/
  if (fs.existsSync(distDir)) {
    let filePath = path.join(distDir, pathname === '/' ? 'index.html' : pathname)
    if (!fs.existsSync(filePath)) {
      filePath = path.join(distDir, 'index.html') // SPA fallback
    }

    const ext = path.extname(filePath).toLowerCase()
    const contentType = MIME_TYPES[ext] || 'application/octet-stream'

    try {
      const data = fs.readFileSync(filePath)
      res.setHeader('Content-Type', contentType)
      res.statusCode = 200
      return res.end(data)
    } catch {
      res.statusCode = 404
      return res.end('Not Found')
    }
  }

  res.statusCode = 200
  res.setHeader('Content-Type', 'text/html; charset=utf-8')
  res.end('<h1>Surprise API Server Running. Please build frontend with npm run build</h1>')
})

server.listen(PORT, '0.0.0.0', () => {
  console.log(`🎁 Surprise Server running at http://localhost:${PORT}`)
})
