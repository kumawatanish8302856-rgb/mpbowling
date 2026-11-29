import { copyFile, mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { loadEnv } from 'vite'
import { DEFAULT_SITE_URL, normalizeSiteUrl } from '../src/site-url.js'

const scriptDir = path.dirname(fileURLToPath(import.meta.url))
const distDir = path.resolve(scriptDir, '..', 'dist')
const env = loadEnv('production', process.cwd(), 'VITE_')
const siteUrl = normalizeSiteUrl(env.VITE_SITE_URL || DEFAULT_SITE_URL)
const isPreview = siteUrl.toLowerCase().includes('.pages.dev')
const routes = [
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
]

const robots = isPreview
  ? 'User-agent: *\nDisallow: /\n'
  : `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map((route) => `  <url><loc>${siteUrl}${route}</loc></url>`).join('\n')}
</urlset>
`

await mkdir(distDir, { recursive: true })
await Promise.all([
  writeFile(path.join(distDir, 'robots.txt'), robots, 'utf8'),
  writeFile(path.join(distDir, 'sitemap.xml'), sitemap, 'utf8'),
  copyFile(path.join(distDir, 'index.html'), path.join(distDir, '404.html')),
])

console.log(`Generated robots.txt and sitemap.xml for ${siteUrl}${isPreview ? ' (preview: no indexing)' : ''}`)
