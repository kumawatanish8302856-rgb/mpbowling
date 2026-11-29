import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'
import { loadEnv } from 'vite'
import { DEFAULT_SITE_URL, normalizeSiteUrl } from './src/site-url.js'

function siteMetadataPlugin(siteUrl) {
  const isPreview = siteUrl.toLowerCase().includes('.pages.dev')
  return {
    name: 'mpba-site-metadata',
    transformIndexHtml(html) {
      return html
        .replaceAll('__SITE_URL__', siteUrl)
        .replaceAll('__ROBOTS__', isPreview ? 'noindex, nofollow' : 'index, follow')
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  const siteUrl = normalizeSiteUrl(env.VITE_SITE_URL || DEFAULT_SITE_URL)

  return {
    plugins: [react(), siteMetadataPlugin(siteUrl)],
    build: {
      sourcemap: false,
    },
    test: {
      environment: 'jsdom',
      setupFiles: './src/test/setup.js',
      include: ['src/**/*.{test,spec}.{js,jsx}'],
      coverage: {
        provider: 'v8',
        reporter: ['text', 'lcov'],
      },
    },
    server: {
      proxy: {
        '/api': 'http://localhost:3001',
      },
    },
  }
})
