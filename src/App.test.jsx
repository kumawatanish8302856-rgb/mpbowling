import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import App, { ContactPage, FAQPage, Header, NoticeCard, TrialCard } from './App.jsx'
import { notices, trials } from './data.js'
import ErrorBoundary from './ErrorBoundary.jsx'

describe('Header navigation', () => {
  it('opens and closes the mobile navigation', async () => {
    const user = userEvent.setup()
    render(<MemoryRouter><Header /></MemoryRouter>)
    const toggle = screen.getByRole('button', { name: 'Toggle navigation' })
    const navigation = screen.getByRole('navigation', { name: 'Main navigation' })

    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    await user.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'true')
    expect(navigation).toHaveClass('is-open')
    await user.click(screen.getByRole('link', { name: 'About', exact: true }))
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
  })
})

describe('Hindi language selection', () => {
  it('switches the page to Hindi and persists the selection', async () => {
    const user = userEvent.setup()
    window.localStorage.removeItem('mpba-language')
    window.history.replaceState({}, '', '/')
    const { unmount } = render(<App />)

    expect(screen.getByRole('heading', { name: /Choose your language/ })).toBeInTheDocument()
    expect(screen.queryByRole('navigation')).not.toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'हिंदी में आगे बढ़ें' }))

    expect(screen.getByRole('navigation', { name: 'मुख्य नेविगेशन' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'परिचय' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /अपनी दिशा चुनें/ })).toBeInTheDocument()
    expect(document.documentElement).toHaveAttribute('lang', 'hi')
    expect(window.localStorage.getItem('mpba-language')).toBe('hi')

    unmount()
    render(<App />)
    expect(screen.getByRole('navigation', { name: 'मुख्य नेविगेशन' })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'भाषा अंग्रेज़ी में बदलें' }))
    expect(screen.getByRole('navigation', { name: 'Main navigation' })).toBeInTheDocument()
    expect(document.documentElement).toHaveAttribute('lang', 'en')
    window.localStorage.removeItem('mpba-language')
  })
})

describe('trial and notice cards', () => {
  it('renders the trial date, venue, and fee', () => {
    render(<MemoryRouter><TrialCard trial={trials[0]} /></MemoryRouter>)

    expect(screen.getByText('4 October 2026')).toBeInTheDocument()
    expect(screen.getByText(/Dewas, Madhya Pradesh/)).toBeInTheDocument()
    expect(screen.getByText(/Fee: Rs\. 500/)).toBeInTheDocument()
  })

  it('renders the notice date, venue, and fee', () => {
    render(<NoticeCard notice={notices[0]} />)

    expect(screen.getByText('25 Sep 2026')).toBeInTheDocument()
    expect(screen.getByText(/Dewas · 04 Oct 2026/)).toBeInTheDocument()
    expect(screen.getByText(/Fee: Rs\. 500/)).toBeInTheDocument()
  })
})

describe('FAQ accordion', () => {
  it('opens and closes an answer with its question button', async () => {
    const user = userEvent.setup()
    render(<MemoryRouter><FAQPage /></MemoryRouter>)
    const question = screen.getByRole('button', { name: /Who was eligible for the 2026 state lawn ball selection trial/ })
    const answer = document.getElementById(question.getAttribute('aria-controls'))

    expect(question).toHaveAttribute('aria-expanded', 'false')
    expect(answer).not.toBeVisible()
    await user.click(question)
    expect(question).toHaveAttribute('aria-expanded', 'true')
    expect(answer).toBeVisible()
    await user.click(question)
    expect(question).toHaveAttribute('aria-expanded', 'false')
    expect(answer).not.toBeVisible()
  })

  describe('ErrorBoundary', () => {
    it('shows a friendly fallback and logs the error only in development', () => {
      const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {})
      function BrokenContent() {
        throw new Error('render failure')
      }

      render(<ErrorBoundary><BrokenContent /></ErrorBoundary>)

      expect(screen.getByRole('heading', { name: 'Something went wrong' })).toBeInTheDocument()
      expect(consoleError).toHaveBeenCalledWith(
        'Unhandled application error:',
        expect.objectContaining({ message: 'render failure' }),
        expect.any(String),
      )
    })
  })
})

describe('contact form', () => {
  let fetchMock

  beforeEach(() => {
    vi.stubEnv('VITE_WEB3FORMS_KEY', 'test-access-key')
    fetchMock = vi.fn()
    vi.stubGlobal('fetch', fetchMock)
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  async function renderAndFillContact() {
    const user = userEvent.setup()
    render(<MemoryRouter><ContactPage /></MemoryRouter>)
    await user.type(screen.getByLabelText('Your name'), 'Asha Player')
    await user.type(screen.getByLabelText('Email address'), 'asha@example.com')
    await user.selectOptions(screen.getByLabelText('What can we help with?'), 'Selection trial')
    await user.type(screen.getByLabelText('Your message'), 'Please share the next trial details.')
    return user
  }

  it('shows validation errors for empty and invalid fields', async () => {
    const user = userEvent.setup()
    render(<MemoryRouter><ContactPage /></MemoryRouter>)
    await user.click(screen.getByRole('button', { name: /Send your enquiry/ }))
    expect(screen.getByRole('alert')).toHaveTextContent('Enter your name.')
    expect(screen.getByRole('alert')).toHaveTextContent('Enter a valid email address.')
    expect(screen.getByRole('alert')).toHaveTextContent('Select an enquiry type.')
    expect(screen.getByRole('alert')).toHaveTextContent('Enter a message.')

    await user.type(screen.getByLabelText('Your name'), '   ')
    await user.type(screen.getByLabelText('Email address'), 'not-an-email')
    await user.type(screen.getByLabelText('Your message'), '   ')
    await user.click(screen.getByRole('button', { name: /Send your enquiry/ }))
    expect(screen.getByRole('alert')).toHaveTextContent('Enter your name.')
    expect(screen.getByRole('alert')).toHaveTextContent('Enter a valid email address.')
    expect(screen.getByRole('alert')).toHaveTextContent('Enter a message.')
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('silently blocks submission when the honeypot is filled', async () => {
    const user = userEvent.setup()
    const { container } = render(<MemoryRouter><ContactPage /></MemoryRouter>)
    fireEvent.change(container.querySelector('[name="botcheck"]'), { target: { value: 'bot' } })
    await user.click(screen.getByRole('button', { name: /Send your enquiry/ }))

    expect(screen.getByRole('status')).toHaveTextContent('Thank you.')
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('blocks submissions made too quickly', async () => {
    const now = vi.spyOn(Date, 'now').mockReturnValue(1000)
    const user = await renderAndFillContact()
    await user.click(screen.getByRole('button', { name: /Send your enquiry/ }))

    expect(screen.getByRole('alert')).toHaveTextContent('Please wait a moment')
    expect(fetchMock).not.toHaveBeenCalled()
    now.mockRestore()
  })

  it('shows success after a successful mocked request', async () => {
    const now = vi.spyOn(Date, 'now').mockReturnValue(1000)
    const user = await renderAndFillContact()
    now.mockReturnValue(5000)
    fetchMock.mockResolvedValue({ ok: true, json: async () => ({ success: true }) })
    await user.click(screen.getByRole('button', { name: /Send your enquiry/ }))

    expect(await screen.findByRole('status')).toHaveTextContent('Thank you.')
    expect(fetchMock).toHaveBeenCalledTimes(1)
    const [, options] = fetchMock.mock.calls[0]
    expect(JSON.parse(options.body)).toMatchObject({ name: 'Asha Player', access_key: 'test-access-key' })
    expect(JSON.parse(options.body)).not.toHaveProperty('botcheck')
    now.mockRestore()
  })

  it('shows an error when the mocked request fails', async () => {
    const now = vi.spyOn(Date, 'now').mockReturnValue(1000)
    const user = await renderAndFillContact()
    now.mockReturnValue(5000)
    fetchMock.mockRejectedValue(new Error('offline'))
    await user.click(screen.getByRole('button', { name: /Send your enquiry/ }))

    expect(await screen.findByRole('alert')).toHaveTextContent('We could not send your enquiry.')
    now.mockRestore()
  })

  it('disables the submit button while the mocked request is pending', async () => {
    const now = vi.spyOn(Date, 'now').mockReturnValue(1000)
    const user = await renderAndFillContact()
    now.mockReturnValue(5000)
    let resolveRequest
    fetchMock.mockReturnValue(new Promise((resolve) => { resolveRequest = resolve }))
    await user.click(screen.getByRole('button', { name: /Send your enquiry/ }))

    const submitButton = screen.getByRole('button', { name: /Sending/ })
    expect(submitButton).toBeDisabled()
    resolveRequest({ ok: true, json: async () => ({ success: true }) })
    await waitFor(() => expect(screen.getByRole('button', { name: /Send your enquiry/ })).toBeEnabled())
    now.mockRestore()
  })
})

describe('application routes', () => {
  const routes = [
    ['/', /Find your line.*Play with purpose/],
    ['/about', /Bowling for.*Madhya Pradesh/],
    ['/registration', /Get match-.*ready/],
    ['/events', /Competition.*starts here/],
    ['/notices', /Know before.*you play/],
    ['/committee', /People behind.*the game/],
    ['/gallery', /Life on.*the green/],
    ['/news', /News from.*the association/],
    ['/faq', /Questions about.*lawn bowls/],
    ['/contact', /Let’s get.*in touch/],
  ]

  it.each(routes)('renders %s with one page heading', (path, headingText) => {
    window.localStorage.setItem('mpba-language', 'en')
    window.history.replaceState({}, '', path)
    render(<App />)
    const headings = screen.getAllByRole('heading', { level: 1 })

    expect(headings).toHaveLength(1)
    expect(headings[0]).toHaveTextContent(headingText)
    window.localStorage.removeItem('mpba-language')
  })

  it('renders the not-found page for an unknown URL', () => {
    window.localStorage.setItem('mpba-language', 'en')
    window.history.replaceState({}, '', '/not-a-page')
    render(<App />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('We couldn’t find')
    window.localStorage.removeItem('mpba-language')
  })
})
