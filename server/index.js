import express from 'express'
import { appendFile, mkdir } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const app = express()
const port = Number(process.env.PORT) || 3001
const currentDir = path.dirname(fileURLToPath(import.meta.url))
const dataDir = path.join(currentDir, 'data')
const distDir = path.resolve(currentDir, '..', 'dist')
const pageRoutes = new Set([
  '/',
  '/about',
  '/registration',
  '/events',
  '/notices',
  '/committee',
  '/gallery',
  '/news',
  '/faq',
  '/contact',
])

app.use(express.json({ limit: '20kb' }))

app.post('/api/contact', async (request, response, next) => {
  const { name, email, subject, message } = request.body ?? {}
  if (
    typeof name !== 'string' || name.trim().length < 1 || name.trim().length > 100 ||
    typeof email !== 'string' || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    typeof subject !== 'string' || !['Player registration', 'Selection trial', 'District association', 'General enquiry'].includes(subject) ||
    typeof message !== 'string' || message.trim().length < 1 || message.trim().length > 3000
  ) {
    return response.status(400).json({ error: 'Please provide a valid name, email, enquiry type and message.' })
  }

  try {
    await mkdir(dataDir, { recursive: true })
    const inquiry = {
      name: name.trim(),
      email: email.trim(),
      subject,
      message: message.trim(),
      receivedAt: new Date().toISOString(),
    }
    await appendFile(path.join(dataDir, 'inquiries.jsonl'), `${JSON.stringify(inquiry)}\n`, 'utf8')
    return response.status(201).json({ message: 'Enquiry received.' })
  } catch (error) {
    return next(error)
  }
})

app.use('/api', (request, response) => {
  response.status(404).json({ error: 'API route not found.' })
})

app.use(express.static(distDir, {
  setHeaders(response, filePath) {
    const assetDirectory = `${path.join(distDir, 'assets')}${path.sep}`
    const fileName = path.basename(filePath)
    if (filePath.startsWith(assetDirectory) || /^lawn-bowls-contingent-v1-\d+\.webp$/.test(fileName)) {
      response.setHeader('Cache-Control', 'public, max-age=31536000, immutable')
    } else if (fileName.endsWith('.html')) {
      response.setHeader('Cache-Control', 'public, max-age=0, must-revalidate')
    }
  },
}))
app.get(/.*/, (request, response, next) => {
  const route = request.path.replace(/\/+$/, '') || '/'
  response.status(pageRoutes.has(route) ? 200 : 404).sendFile(path.join(distDir, 'index.html'), (error) => {
    if (error) next(error)
  })
})

app.use((error, request, response, next) => {
  console.error('Request failed:', error)
  if (response.headersSent) return next(error)
  return response.status(500).json({ error: 'The request could not be completed. Please try again later.' })
})

app.listen(port, () => {
  console.log(`MPBA website server listening on http://localhost:${port}`)
})
