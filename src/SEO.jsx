import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { getStructuredData, IS_PREVIEW, pageMetadata, SITE_URL, SOCIAL_IMAGE } from './seo.js'

function updateMeta(selector, attribute, value) {
  document.querySelector(selector)?.setAttribute(attribute, value)
}

export default function SEO() {
  const { pathname } = useLocation()

  useEffect(() => {
    const metadata = pageMetadata[pathname]
    const title = metadata?.title || 'Page not found | MPBA'
    const description = metadata?.description || 'Madhya Pradesh Bowling Association official website.'
    const canonical = new URL(pathname === '/' ? '/' : pathname, `${SITE_URL}/`).href

    document.title = title
    updateMeta('meta[name="description"]', 'content', description)
    updateMeta('meta[name="robots"]', 'content', IS_PREVIEW ? 'noindex, nofollow' : 'index, follow')
    updateMeta('link[rel="canonical"]', 'href', canonical)
    updateMeta('meta[property="og:title"]', 'content', title)
    updateMeta('meta[property="og:description"]', 'content', description)
    updateMeta('meta[property="og:url"]', 'content', canonical)
    updateMeta('meta[property="og:image"]', 'content', SOCIAL_IMAGE)
    updateMeta('meta[name="twitter:title"]', 'content', title)
    updateMeta('meta[name="twitter:description"]', 'content', description)
    updateMeta('meta[name="twitter:image"]', 'content', SOCIAL_IMAGE)

    const schema = document.getElementById('structured-data-jsonld')
    if (schema) schema.textContent = JSON.stringify(getStructuredData(pathname))
  }, [pathname])

  return null
}
