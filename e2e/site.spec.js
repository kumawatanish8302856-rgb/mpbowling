import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

test.beforeEach(async ({ browserName }) => {
  test.skip(process.platform === 'win32' && browserName === 'webkit', 'Playwright WebKit needs sfparse.dll, which is not present on this Windows host')
})

test('home page shows the current selection trial notice', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Find your line.')
  await expect(page.getByText(/1st Under 18 & 6th Under 25 State Lawn Ball Selection Trial/)).toBeVisible()
  await page.getByRole('link', { name: /Latest circular/ }).click()
  await expect(page).toHaveURL(/\/notices$/)
  await expect(page.getByRole('link', { name: 'Download selection trial notice summary' })).toBeVisible()
})

test('events page opens eligibility and rules sections directly', async ({ page }) => {
  await page.goto('/events#eligibility')
  await expect(page.getByRole('heading', { name: 'Eligibility' })).toBeVisible()
  await page.goto('/events#rules')
  await expect(page.getByRole('heading', { name: 'Uniform and rules' })).toBeVisible()
})

test('contact form submits through a mocked Web3Forms request', async ({ page }) => {
  let submittedPayload
  await page.route('https://api.web3forms.com/submit', async (route) => {
    submittedPayload = route.request().postDataJSON()
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ success: true }),
    })
  })
  await page.goto('/contact')
  await page.getByLabel('Your name').fill('Asha Player')
  await page.getByLabel('Email address').fill('asha@example.com')
  await page.getByLabel('What can we help with?').selectOption('Selection trial')
  await page.getByLabel('Your message').fill('Please share the next trial details.')
  await page.waitForTimeout(3100)
  await page.getByRole('button', { name: 'Send your enquiry' }).click()

  await expect(page.getByText('Thank you. Your enquiry has been received.')).toBeVisible()
  expect(submittedPayload).toMatchObject({ name: 'Asha Player', access_key: 'playwright-test-key' })
})

test('unknown paths render the not-found page on direct navigation and refresh', async ({ page }) => {
  const response = await page.goto('/unknown-route')
  expect(response.status()).toBe(404)
  await expect(page.getByRole('heading', { level: 1 })).toContainText('We couldn’t find')
  await page.reload()
  await expect(page.getByRole('heading', { level: 1 })).toContainText('We couldn’t find')
})

test('all pages have unique SEO metadata and valid structured data', async ({ page }) => {
  const routes = [
    ['/', 'Madhya Pradesh Bowling Association'],
    ['/about', 'About MPBA'],
    ['/registration', 'Player Registration'],
    ['/events', 'Lawn Ball Selection Trials'],
    ['/notices', 'Lawn Ball Notices'],
    ['/committee', 'MPBA Committee'],
    ['/gallery', 'Lawn Bowls Gallery'],
    ['/news', 'Lawn Bowls News'],
    ['/faq', 'Lawn Ball FAQs'],
    ['/contact', 'Contact MPBA'],
  ]
  const titles = new Set()
  const descriptions = new Set()

  for (const [route, titlePart] of routes) {
    const response = await page.goto(route)
    expect(response.status()).toBe(200)
    await expect(page).toHaveTitle(new RegExp(titlePart))
    await expect(page.locator('h1')).toHaveCount(1)
    const title = await page.title()
    const description = await page.locator('meta[name="description"]').getAttribute('content')
    const canonical = await page.locator('link[rel="canonical"]').getAttribute('href')
    const canonicalUrl = new URL(canonical)
    const openGraphTitle = await page.locator('meta[property="og:title"]').getAttribute('content')
    const openGraphUrl = await page.locator('meta[property="og:url"]').getAttribute('content')
    const structuredData = JSON.parse(await page.locator('#structured-data-jsonld').textContent())

    expect(title).toBeTruthy()
    expect(description).toBeTruthy()
    expect(openGraphTitle).toBe(title)
    expect(openGraphUrl).toBe(canonical)
    expect(canonicalUrl.protocol).toBe('https:')
    expect(canonicalUrl.pathname).toBe(route)
    expect(structuredData['@context']).toBe('https://schema.org')
    expect(structuredData['@graph']).toBeInstanceOf(Array)
    titles.add(title)
    descriptions.add(description)
  }

  expect(titles.size).toBe(routes.length)
  expect(descriptions.size).toBe(routes.length)

  const sitemapResponse = await page.request.get('/sitemap.xml')
  const robotsResponse = await page.request.get('/robots.txt')
  expect(sitemapResponse.ok()).toBe(true)
  expect(robotsResponse.ok()).toBe(true)
  const sitemap = await sitemapResponse.text()
  const robots = await robotsResponse.text()
  for (const [route] of routes) expect(sitemap).toContain(`<loc>${new URL(await page.locator('link[rel="canonical"]').getAttribute('href')).origin}${route}</loc>`)
  expect(robots).toMatch(/Disallow: \/|Allow: \//)
})

test('built pages have valid internal links and load their images', async ({ page }) => {
  const routes = ['/', '/about', '/registration', '/events', '/notices', '/committee', '/gallery', '/news', '/faq', '/contact']
  for (const route of routes) {
    await page.goto(route)
    const internalLinks = await page.locator('a[href^="/"]').evaluateAll((anchors) => anchors.map((anchor) => new URL(anchor.href).pathname))
    for (const path of internalLinks) expect(routes).toContain(path.replace(/\/$/, '') || '/')

    const images = page.locator('img')
    for (let index = 0; index < await images.count(); index += 1) {
      const image = images.nth(index)
      await image.scrollIntoViewIfNeeded()
      await expect.poll(() => image.evaluate((element) => element.complete && element.naturalWidth > 0)).toBe(true)
    }
  }
})

test('keyboard-only navigation reaches the notice page', async ({ page }) => {
  await page.goto('/')
  await page.keyboard.press('Tab')
  await expect(page.locator(':focus')).toHaveText('Skip to main content')
  await page.keyboard.press('Enter')
  await page.keyboard.press('Tab')
  await expect(page.locator(':focus')).toHaveAttribute('href', '/notices')
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL(/\/notices$/)
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Know before')
})

test('home, FAQ, and contact pages have no axe accessibility violations', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  for (const route of ['/', '/faq', '/contact']) {
    await page.goto(route)
    const results = await new AxeBuilder({ page }).analyze()
    expect(results.violations, `${route} accessibility violations`).toEqual([])
  }
})
