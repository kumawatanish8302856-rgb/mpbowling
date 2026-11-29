export const DEFAULT_SITE_URL = 'https://yourproject.pages.dev'

export function normalizeSiteUrl(value = DEFAULT_SITE_URL) {
  let url
  try {
    url = new URL(value.trim())
  } catch {
    throw new Error('VITE_SITE_URL must be a valid HTTPS origin.')
  }

  if (
    url.protocol !== 'https:' ||
    url.username ||
    url.password ||
    url.pathname !== '/' ||
    url.search ||
    url.hash
  ) {
    throw new Error('VITE_SITE_URL must be an HTTPS origin without a path, query, or fragment.')
  }

  return url.origin
}
