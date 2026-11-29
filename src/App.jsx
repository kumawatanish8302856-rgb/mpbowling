import { useEffect, useRef, useState } from 'react'
import { BrowserRouter, Link, NavLink, Outlet, Route, Routes, useLocation } from 'react-router-dom'
import SEO from './SEO.jsx'
import { notices, trials } from './data.js'
import { faqQuestions, getStructuredData, SITE_URL } from './seo.js'
import './App.css'

const indiaTeamImage = '/lawn-bowls-contingent-v1-1280.webp'
const indiaTeamImageSet = '/lawn-bowls-contingent-v1-640.webp 640w, /lawn-bowls-contingent-v1-1280.webp 1280w'
const notice = notices[0]
const trial = trials[0]

function Arrow({ diagonal = false }) {
  return <span aria-hidden="true">{diagonal ? '↗' : '→'}</span>
}

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname])
  return null
}

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)
  const navClass = ({ isActive }) => isActive ? 'active' : undefined

  return (
    <>
      <section className="topline" aria-label="Association affiliation and contact">
        <div className="container topline-inner">
          <span>Madhya Pradesh Bowling Association · Affiliated to MP Olympic Association &amp; BFI</span>
          <Link to="/contact">Contact MPBA <Arrow diagonal /></Link>
        </div>
      </section>
      <header className="site-header">
        <div className="container header-inner">
          <Link className="brand" to="/" onClick={closeMenu}>
            <span className="brand-mark" aria-hidden="true"><span>MP</span><i /></span>
            <span className="brand-copy"><strong>MPBA</strong><small>MADHYA PRADESH<br />BOWLING ASSOCIATION</small></span>
          </Link>
          <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="primary-navigation" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>
            <span /><span /><span />
          </button>
          <nav id="primary-navigation" className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
            <NavLink to="/about" className={navClass} onClick={closeMenu}>About</NavLink>
            <NavLink to="/registration" className={navClass} onClick={closeMenu}>Registration</NavLink>
            <NavLink to="/events" className={navClass} onClick={closeMenu}>Events</NavLink>
            <NavLink to="/notices" className={navClass} onClick={closeMenu}>Circulars &amp; results</NavLink>
            <NavLink to="/committee" className={navClass} onClick={closeMenu}>Committee</NavLink>
            <NavLink to="/gallery" className={navClass} onClick={closeMenu}>Gallery</NavLink>
            <NavLink to="/news" className={navClass} onClick={closeMenu}>News</NavLink>
            <NavLink to="/faq" className={navClass} onClick={closeMenu}>FAQ</NavLink>
            <NavLink to="/contact" className={navClass} onClick={closeMenu}>Contact</NavLink>
            <Link className="nav-cta" to="/registration" onClick={closeMenu}>Player registration <Arrow diagonal /></Link>
          </nav>
        </div>
      </header>
    </>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <Link className="brand footer-brand" to="/"><span className="brand-mark" aria-hidden="true"><span>MP</span><i /></span><span className="brand-copy"><strong>MPBA</strong><small>MADHYA PRADESH<br />BOWLING ASSOCIATION</small></span></Link>
        <p>Bowling in Madhya Pradesh.<br /><em>One association. One community.</em></p>
        <div className="footer-nav">
          <Link to="/registration">Registration</Link><Link to="/notices">Circulars &amp; results</Link>
          <Link to="/events">Events</Link><Link to="/committee">Committee</Link>
          <Link to="/gallery">Gallery</Link><Link to="/news">News</Link><Link to="/contact">Contact</Link>
          <Link to="/faq">FAQs</Link>
        </div>
      </div>
      <div className="container footer-bottom"><span>© 2026 Madhya Pradesh Bowling Association</span><Link to="/">Back to top ↑</Link><span>Affiliated to MP Olympic Association &amp; BFI</span></div>
    </footer>
  )
}

function PageHero({ eyebrow, title, highlight, intro }) {
  return (
    <section className="page-banner">
      <div className="container">
        <p className="eyebrow light-eyebrow"><span /> {eyebrow}</p>
        <h1>{title}<br /><em>{highlight}</em></h1>
        <p>{intro}</p>
        <div className="breadcrumbs"><Link to="/">Home</Link><span>/</span><span>{eyebrow}</span></div>
      </div>
    </section>
  )
}

function HomePage() {
  return (
    <>
      <section className="hero" id="home">
        <img className="hero-photo" src={indiaTeamImage} srcSet={indiaTeamImageSet} sizes="100vw" width="1280" height="692" loading="eager" fetchPriority="high" decoding="async" alt="India's lawn bowls contingent meeting the Prime Minister in New Delhi in 2022" />
        <div className="hero-shade" />
        <div className="container hero-content">
          <p className="eyebrow light-eyebrow"><span /> MADHYA PRADESH BOWLING ASSOCIATION</p>
          <h1>Find your line.<br /><em>Play with purpose.</em></h1>
          <p className="hero-lede">Bringing players, districts and bowling communities together across Madhya Pradesh.</p>
          <div className="hero-actions">
            <Link className="button button-orange" to="/notices">Latest circular <Arrow /></Link>
            <Link className="button button-ghost" to="/about">About MPBA <Arrow /></Link>
          </div>
          <div className="hero-caption"><span className="caption-line" /> Indian lawn bowls contingent · <a href="https://commons.wikimedia.org/wiki/File:PM_with_Lawn_Bowls_contingent_for_Commonwealth_Games_2022,_in_New_Delhi_on_August_13,_2022.jpg" target="_blank" rel="noopener noreferrer">Photo: Prime Minister’s Office, Government of India (GODL-India)</a></div>
        </div>
        <a className="hero-scroll" href="#home-links"><span /> EXPLORE MPBA</a>
      </section>
      <section className="quick-links" id="home-links" aria-label="Quick links">
        <div className="container quick-grid">
          <Link className="quick-card" to="/registration"><span className="quick-icon">01</span><span><small>PLAYERS &amp; COACHES</small><strong>Registration</strong></span><Arrow diagonal /></Link>
          <Link className="quick-card" to="/notices"><span className="quick-icon">02</span><span><small>OFFICIAL NOTICES</small><strong>Circulars &amp; results</strong></span><Arrow diagonal /></Link>
          <Link className="quick-card" to="/events"><span className="quick-icon">03</span><span><small>STATE CALENDAR</small><strong>Events &amp; trials</strong></span><Arrow diagonal /></Link>
        </div>
      </section>
      <section className="section home-intro">
        <div className="container home-intro-grid">
          <div><p className="eyebrow"><span /> ABOUT MPBA</p><h2>One state.<br /><em>Many ways to play.</em></h2></div>
          <div><p className="body-copy">Madhya Pradesh Bowling Association supports the development of bowling and its players throughout the state. MPBA is affiliated with the Madhya Pradesh Olympic Association and the Bowling Federation of India.</p><Link className="text-link" to="/about">Discover the association <Arrow /></Link></div>
        </div>
      </section>
      <section className="section home-notice">
        <div className="container home-notice-inner">
          <div><p className="eyebrow"><span /> LATEST CIRCULAR · {notice.displayDate.toUpperCase()}</p><h2>{notice.title}</h2><p>{notice.detail}</p></div>
          <Link className="button button-dark" to="/notices">Read notice <Arrow /></Link>
        </div>
      </section>
    </>
  )
}

function AboutPage() {
  return (
    <>
      <PageHero eyebrow="ABOUT MPBA" title="Bowling for" highlight="Madhya Pradesh." intro="A state association connecting players, districts and the wider bowling community." />
      <section className="section">
        <div className="container about-grid">
          <div className="about-image-wrap"><img src={indiaTeamImage} srcSet={indiaTeamImageSet} sizes="(max-width: 680px) 100vw, 50vw" width="1280" height="692" alt="Indian lawn bowls athletes at a Commonwealth Games 2022 contingent event" loading="lazy" decoding="async" /><div className="image-note"><span className="note-mark">MP</span><span>STATEWIDE<br /><strong>BOWLING</strong></span></div></div>
          <div className="about-copy">
            <p className="eyebrow"><span /> WHO WE ARE</p><h2>One state.<br /><em>Many ways to play.</em></h2>
            <p className="body-copy">Madhya Pradesh Bowling Association (MPBA) supports the development of bowling and its players throughout Madhya Pradesh. The association is affiliated with the Madhya Pradesh Olympic Association and the Bowling Federation of India.</p>
            <p className="body-copy">MPBA shares official circulars, selection-trial information and player guidance. Players can contact the association or their district body to confirm registration and current requirements.</p>
            <Link className="text-link" to="/contact">Contact the association <Arrow /></Link>
            <div className="stat-row"><div><strong>MP<span>BA</span></strong><small>State association</small></div><div><strong>BFI</strong><small>Federation affiliation</small></div><div><strong>MP</strong><small>Olympic affiliation</small></div></div>
          </div>
        </div>
      </section>
      <section className="section affiliation-section"><div className="container"><p className="eyebrow"><span /> OUR AFFILIATIONS</p><h2>Connected to the sport.</h2><div className="affiliation-grid"><article><span>01</span><h3>Madhya Pradesh Olympic Association</h3><p>State-level sports affiliation as stated in MPBA correspondence.</p></article><article><span>02</span><h3>Bowling Federation of India</h3><p>National federation rules and regulations apply to selection trials.</p></article></div></div></section>
    </>
  )
}

function RegistrationPage() {
  const [registrationNumber, setRegistrationNumber] = useState('')
  const [lookupMessage, setLookupMessage] = useState('')
  function checkRegistration(event) {
    event.preventDefault()
    setLookupMessage(registrationNumber.trim() ? 'Online member lookup is being set up. Please contact the association to confirm your registration.' : 'Enter your registration number to continue.')
  }
  return (
    <>
      <PageHero eyebrow="PLAYER SERVICES" title="Get match-" highlight="ready." intro="Registration, renewal and trial-entry information for MPBA players." />
      <section className="section registration-section">
        <div className="container">
          <div className="section-heading heading-split"><div><p className="eyebrow"><span /> REGISTRATION</p><h2>Start with the right details.</h2></div><p>Contact your district association or MPBA to confirm current registration steps, fees and deadlines.</p></div>
          <div className="registration-grid">
            <article className="registration-card"><div className="card-overline"><span>01</span><span>NEW PLAYERS</span></div><h3>Player registration</h3><p>Ask MPBA or your district association about registration and the correct event category.</p><ul><li>Confirm the age group and competition</li><li>Keep proof of age and player details ready</li><li>Check each circular for current fees and deadlines</li></ul><Link className="button button-dark" to="/contact">Ask about registration <Arrow /></Link></article>
            <article className="registration-card registration-card-dark"><div className="card-overline"><span>02</span><span>EXISTING PLAYERS</span></div><h3>Renewal &amp; trial entry</h3><p>Confirm your membership status and trial eligibility with the association before entering.</p><ul><li>Have your existing registration number ready</li><li>Follow current Bowling Federation of India rules</li><li>Trial fees and dates are stated in each official circular</li></ul><Link className="button button-light" to="/notices">View official notices <Arrow /></Link></article>
            <article className="lookup-card" id="lookup"><span className="lookup-symbol" aria-hidden="true">⌕</span><p className="eyebrow">MEMBER SERVICES</p><h3>Find your<br />registration.</h3><p>Enter your number and we’ll direct you to the MPBA team for a membership check.</p><form className="lookup-form" onSubmit={checkRegistration}><label className="sr-only" htmlFor="registration-number">Registration number</label><input id="registration-number" value={registrationNumber} onChange={(event) => setRegistrationNumber(event.target.value)} placeholder="Your registration number" /><button type="submit" aria-label="Search registration"><Arrow /></button></form>{lookupMessage && <output className="form-message">{lookupMessage}</output>}<small className="small-note">Need help? <Link to="/contact">Call or email MPBA</Link></small></article>
          </div>
          <div className="fee-note"><strong>Trial fee in the supplied 2026 circular: ₹500.</strong> This is the fee for that selection trial only, not a general registration or renewal fee.</div>
        </div>
      </section>
    </>
  )
}

function NoticeContent(noticeData) {
  const noticeTrial = trials.find(({ date }) => date === noticeData.trialDate)
  return `${noticeData.title}
Notice date: ${noticeData.displayDate}
Venue: ${noticeData.venue}
Trial date: ${noticeTrial.displayDate}
Eligibility: ${noticeData.eligibility}.
Equipment: ${noticeTrial.equipment}
Rules: ${noticeTrial.rules}
Registration fee: Rs. ${noticeData.fee}, payable to Madhya Pradesh Bowling Association.
Contact: ${noticeTrial.contact}

This is a text summary of the circular image supplied to the website team; it is not the signed original document.`
}

export function NoticeCard({ notice: noticeData, index = 0 }) {
  return (
    <article className="notice-row">
      <div className="notice-number">{String(index + 1).padStart(2, '0')}</div>
      <div className="notice-body">
        <div className="notice-meta"><span className="notice-tag">{noticeData.type}</span><time dateTime={noticeData.date}>{noticeData.displayDate}</time></div>
        <h3>{noticeData.title}</h3>
        <p>{noticeData.detail}</p>
        <p className="notice-extra">Eligibility: {noticeData.eligibility} · Full uniform required under BFI rules</p>
        <p className="notice-extra">Trial date: <time dateTime={noticeData.trialDate}>{trial.displayDate}</time> · Venue: {noticeData.venue} · Fee: Rs. {noticeData.fee}</p>
      </div>
      <a className="download-link" href={`data:text/plain;charset=utf-8,${encodeURIComponent(NoticeContent(noticeData))}`} download="MPBA-lawn-ball-selection-trial-2026-summary.txt" aria-label="Download selection trial notice summary"><Arrow diagonal /></a>
    </article>
  )
}

export function TrialCard({ trial: trialData }) {
  const date = new Date(`${trialData.date}T00:00:00Z`)
  const day = date.toLocaleString('en-IN', { day: '2-digit', timeZone: 'UTC' })
  const month = date.toLocaleString('en-IN', { month: 'short', timeZone: 'UTC' }).toUpperCase()
  return (
    <article className="event-row">
      <div className="event-date"><time dateTime={trialData.date}><strong>{day}</strong><span>{month}</span></time></div>
      <div className="event-info">
        <span className="event-tag">PAST SELECTION TRIAL · 2026</span>
        <h3>{trialData.title}</h3>
        <p>{trialData.venue} · Trial date <time dateTime={trialData.date}>{trialData.displayDate}</time> · Fee: Rs. {trialData.fee}</p>
      </div>
      <Link className="event-link" to="/notices" aria-label="Read the selection trial circular"><Arrow diagonal /></Link>
    </article>
  )
}

function NoticesPage() {
  const [year, setYear] = useState('2026')
  return (
    <>
      <PageHero eyebrow="OFFICIAL NOTICE BOARD" title="Know before" highlight="you play." intro="Find MPBA circulars, trial information and results by year." />
      <section className="section updates-section">
        <div className="container">
          <div className="section-heading heading-split"><div><p className="eyebrow light-eyebrow"><span /> CIRCULARS &amp; RESULTS</p><h2>Official updates.</h2></div><Link className="text-link light-link" to="/contact">Ask MPBA a question <Arrow /></Link></div>
          <div className="updates-grid">
            <div className="updates-list">{year === '2026' ? notices.map((noticeData, index) => <NoticeCard key={noticeData.slug} notice={noticeData} index={index} />) : <p className="empty-notices">No notices are listed for {year}. Contact MPBA for archived circulars and results.</p>}</div>
            <aside className="updates-aside"><div className="aside-year">{year}</div><h3>One clear line<br />to your next<br /><em>competition.</em></h3><p>Read the official circular carefully for eligibility, equipment, venue and payment details.</p><label htmlFor="year-select">BROWSE BY YEAR</label><select id="year-select" value={year} onChange={(event) => setYear(event.target.value)}><option>2026</option><option>2025</option><option>2024</option></select><Link className="button button-orange" to="/contact">Request a document <Arrow /></Link></aside>
          </div>
          <p className="sample-disclaimer">The downloadable file is an accessible text summary of the supplied circular image, not the signed original. Request the official circular from MPBA.</p>
        </div>
      </section>
    </>
  )
}

function EventsPage() {
  return (
    <>
      <PageHero eyebrow="EVENTS & TRIALS" title="Competition" highlight="starts here." intro="Check official circulars for dates, venues, eligibility and entry requirements." />
      <section className="section events-section"><div className="container"><div className="section-heading heading-split"><div><p className="eyebrow"><span /> ARCHIVED EVENT NOTICE</p><h2>State selection trial.</h2></div><Link className="text-link" to="/notices">Read the full notice <Arrow /></Link></div><div className="event-list"><TrialCard trial={trial} /></div><div className="event-facts"><section id="eligibility"><h3>Eligibility</h3><p>Under 18 and Under 25 boys and girls are eligible, as stated in the supplied selection-trial notice.</p></section><section id="rules"><h3>Uniform and rules</h3><p>Players must wear full uniform as required by Bowling Federation of India rules and regulations. The trial follows the BFI rules in force at the time.</p></section><section><h3>Registration fee</h3><p>Rs. 500 for this selection trial, payable to Madhya Pradesh Bowling Association. This is not a general registration fee.</p></section></div><p className="sample-disclaimer">This event date is reproduced from the supplied circular and has passed. Check MPBA announcements for future events.</p><div className="event-guidance"><h3>Planning to enter a future trial?</h3><p>Confirm your eligibility, player registration, uniform and applicable fees in the latest MPBA circular.</p><Link className="button button-dark" to="/registration">Player registration guidance <Arrow /></Link></div></div></section>
    </>
  )
}

export function FAQPage() {
  const [openQuestion, setOpenQuestion] = useState(null)
  return (
    <>
      <PageHero eyebrow="PLAYER INFORMATION" title="Questions about" highlight="lawn bowls." intro="Answers based on the supplied MPBA selection-trial notice. Confirm current requirements in official circulars." />
      <section className="section">
        <div className="container">
          <div className="section-heading"><p className="eyebrow"><span /> FREQUENTLY ASKED QUESTIONS</p><h2>Trial guidance.</h2></div>
          <div className="affiliation-grid faq-list">
            {faqQuestions.map(({ question, answer }, index) => {
              const isOpen = openQuestion === index
              const answerId = `faq-answer-${index}`
              return (
                <article className="faq-item" key={question}>
                  <h3><button className="faq-question" type="button" aria-expanded={isOpen} aria-controls={answerId} onClick={() => setOpenQuestion(isOpen ? null : index)}>{question}<span aria-hidden="true">{isOpen ? '−' : '+'}</span></button></h3>
                  <p id={answerId} hidden={!isOpen}>{answer}</p>
              </article>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}

function CommitteePage() {
  return (
    <>
      <PageHero eyebrow="GOVERNANCE & DISTRICTS" title="People behind" highlight="the game." intro="Find association leadership, selection information and district connections." />
      <section className="section committee-section"><div className="container"><div className="section-heading heading-split"><div><p className="eyebrow"><span /> MPBA ORGANIZATION</p><h2>Connected across the state.</h2></div><Link className="text-link" to="/contact">Contact MPBA <Arrow /></Link></div><div className="committee-grid office-grid"><article className="office-card"><span>01 / LEADERSHIP</span><h3>Office bearers</h3><p>Contact the association office for the current president and office bearer list.</p><Link to="/contact">Association contact <Arrow /></Link></article><article className="office-card"><span>02 / COMPETITION</span><h3>Selection &amp; trials</h3><p>Trial eligibility, equipment and entry requirements are published in official circulars.</p><Link to="/notices">Read the latest notice <Arrow /></Link></article><article className="office-card"><span>03 / STATEWIDE</span><h3>District associations</h3><p>Players can ask their district association about registration and local participation.</p><Link to="/contact">Get in touch <Arrow /></Link></article></div><p className="sample-disclaimer">Verified office bearer names and photographs will be added when MPBA provides its current roster.</p></div></section>
    </>
  )
}

function GalleryPage() {
  return (
    <>
      <PageHero eyebrow="MPBA GALLERY" title="Life on" highlight="the green." intro="A place for moments from MPBA tournaments, selection trials and district fixtures." />
      <section className="gallery-section gallery-page"><div className="container"><div className="section-heading heading-split"><div><p className="eyebrow light-eyebrow"><span /> EVENT PHOTOGRAPHS</p><h2>Every end tells a story.</h2></div><Link className="text-link light-link" to="/contact">Share event photos <Arrow /></Link></div><div className="gallery-grid"><a className="album-card album-1" href="https://commons.wikimedia.org/wiki/File:PM_with_Lawn_Bowls_contingent_for_Commonwealth_Games_2022,_in_New_Delhi_on_August_13,_2022.jpg" target="_blank" rel="noopener noreferrer"><img src={indiaTeamImage} srcSet={indiaTeamImageSet} sizes="(max-width: 680px) 100vw, 50vw" width="1280" height="692" alt="India's lawn bowls contingent for the Commonwealth Games 2022" loading="lazy" decoding="async" /><span className="album-overlay" /><span className="album-info"><small>INDIA · COMMONWEALTH GAMES 2022</small><strong>Lawn bowls contingent</strong></span><span className="album-arrow" aria-hidden="true">↗</span></a><div className="album-card album-placeholder"><span className="album-placeholder-mark">MPBA</span><span className="album-info"><small>OFFICIAL PHOTOS COMING SOON</small><strong>State events</strong></span></div><div className="album-card album-placeholder album-placeholder-alt"><span className="album-placeholder-mark">MPBA</span><span className="album-info"><small>OFFICIAL PHOTOS COMING SOON</small><strong>District fixtures</strong></span></div></div><p className="sample-disclaimer light-disclaimer">Photo: Prime Minister’s Office, Government of India, licensed under GODL-India. The image is not an MPBA event photo and does not imply Government of India endorsement.</p></div></section>
    </>
  )
}

function NewsPage() {
  return (
    <>
      <PageHero eyebrow="MPBA NEWS" title="News from" highlight="the association." intro="Association announcements and player updates, gathered in one place." />
      <section className="section stories-section"><div className="container"><div className="section-heading heading-split"><div><p className="eyebrow"><span /> LATEST UPDATE</p><h2>From the notice board.</h2></div><Link className="text-link" to="/notices">Browse circulars <Arrow /></Link></div><div className="news-feature"><div className="news-feature-date"><span>25</span> SEP<br />2026</div><div><span className="event-tag">OFFICIAL CIRCULAR</span><h3>State Lawn Ball Selection Trial notice</h3><p>Eligibility, uniform, BFI rules and registration fee details for the Under 18 and Under 25 trial in Dewas.</p></div><Link className="event-link" to="/notices" aria-label="Read the selection trial notice"><Arrow diagonal /></Link></div><p className="sample-disclaimer">Verified association stories and championship results will be published here as MPBA provides them.</p></div></section>
    </>
  )
}

export function ContactPage() {
  const [formState, setFormState] = useState('idle')
  const [formMessage, setFormMessage] = useState('')
  const formStartedAt = useRef(null)
  useEffect(() => {
    formStartedAt.current = Date.now()
  }, [])
  async function submitEnquiry(event) {
    event.preventDefault()
    const form = event.currentTarget
    const formData = new FormData(form)
    if (String(formData.get('botcheck') || '').trim()) {
      setFormState('sent')
      setFormMessage('Thank you. Your enquiry has been received.')
      form.reset()
      return
    }

    const payload = Object.fromEntries([...formData.entries()].filter(([field]) => field !== 'botcheck'))
    for (const field of ['name', 'email', 'subject', 'message']) {
      payload[field] = String(payload[field] || '').trim()
    }
    const validationErrors = []
    if (!payload.name) validationErrors.push('Enter your name.')
    if (payload.name.length > 100) validationErrors.push('Your name must be 100 characters or fewer.')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) validationErrors.push('Enter a valid email address.')
    if (!payload.subject) validationErrors.push('Select an enquiry type.')
    if (!payload.message) validationErrors.push('Enter a message.')
    if (payload.message.length > 3000) validationErrors.push('Your message must be 3000 characters or fewer.')
    if (validationErrors.length) {
      setFormState('error')
      setFormMessage(validationErrors.join(' '))
      return
    }

    if (Date.now() - formStartedAt.current < 3000) {
      setFormState('error')
      setFormMessage('Please wait a moment before submitting your enquiry.')
      return
    }

    const accessKey = import.meta.env.VITE_WEB3FORMS_KEY?.trim()
    if (!accessKey) {
      setFormState('error')
      setFormMessage('The online form is not configured yet. Please use the contact details above.')
      return
    }

    setFormState('sending')
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...payload, access_key: accessKey }),
      })
      const result = await response.json()
      if (!response.ok || result.success !== true) throw new Error('Form submission failed.')
      setFormState('sent')
      setFormMessage('Thank you. Your enquiry has been received.')
      form.reset()
    } catch {
      setFormState('error')
      setFormMessage('We could not send your enquiry. Please try again or use the contact details above.')
    }
  }
  return (
    <>
      <PageHero eyebrow="CONTACT MPBA" title="Let’s get" highlight="in touch." intro="Reach the Madhya Pradesh Bowling Association for registration, trials and general enquiries." />
        <section className="contact-section"><div className="container contact-grid"><div className="contact-copy"><p className="eyebrow light-eyebrow"><span /> ASSOCIATION OFFICE</p><h2>Here to<br /><em>help.</em></h2><p>For registration, selection trials, district association details and general enquiries, contact the MPBA office.</p><div className="contact-detail"><span>EMAIL</span><a href="mailto:mpawnball@gmail.com">mpawnball@gmail.com</a><a href="mailto:vidyarthi552@gmail.com">vidyarthi552@gmail.com</a></div><div className="contact-detail"><span>PHONE</span><a href="tel:+917612410570">0761-2410570</a><a href="tel:+918989497115">08989497115</a><span>FAX · 0761-2480045</span></div><div className="contact-detail"><span>OFFICE</span><p>179, Lordganj, Kachhyana,<br />Jabalpur, Madhya Pradesh 482 002</p></div><div className="contact-detail"><span>WEBSITE</span><a href={SITE_URL} target="_blank" rel="noopener noreferrer">{new URL(SITE_URL).host} <Arrow diagonal /></a></div><div className="contact-detail"><span>TRIAL CONTACT · 2026 NOTICE</span><a href="tel:+919827005467">Mr. Anil Shrivastava · 9827005467</a></div></div><form className="contact-form" noValidate onSubmit={submitEnquiry}><div className="honeypot-field" aria-hidden="true"><label htmlFor="website">Leave this field empty</label><input id="website" type="text" name="botcheck" tabIndex="-1" autoComplete="off" /></div><div className="form-row"><label>Your name<input name="name" autoComplete="name" required minLength="1" maxLength="100" placeholder="How should we address you?" /></label><label>Email address<input name="email" type="email" autoComplete="email" required maxLength="254" placeholder="you@example.com" /></label></div><label>What can we help with?<select name="subject" required defaultValue=""><option value="" disabled>Select an enquiry type</option><option>Player registration</option><option>Selection trial</option><option>District association</option><option>General enquiry</option></select></label><label>Your message<textarea name="message" rows="4" required minLength="1" maxLength="3000" placeholder="Tell us a little more..." /></label>{formState === 'error' && <p className="form-feedback error-feedback" role="alert">{formMessage}</p>}{formState !== 'idle' && formState !== 'error' && <output className="form-feedback success-feedback">{formState === 'sending' ? 'Sending your enquiry…' : formMessage}</output>}<button className="button button-orange submit-button" type="submit" disabled={formState === 'sending'}>{formState === 'sending' ? 'Sending…' : 'Send your enquiry'} <Arrow /></button><p className="form-privacy">Your enquiry is sent to the association using Web3Forms. Do not include sensitive personal information.</p></form></div></section>
    </>
  )
}

function Layout() {
    return <><a className="skip-link" href="#main">Skip to main content</a><ScrollToTop /><SEO /><script id="structured-data-jsonld" type="application/ld+json">{JSON.stringify(getStructuredData(window.location.pathname))}</script><Header /><main id="main"><Outlet /></main><Footer /></>
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="registration" element={<RegistrationPage />} />
          <Route path="events" element={<EventsPage />} />
          <Route path="notices" element={<NoticesPage />} />
          <Route path="committee" element={<CommitteePage />} />
          <Route path="gallery" element={<GalleryPage />} />
          <Route path="news" element={<NewsPage />} />
          <Route path="faq" element={<FAQPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="*" element={<PageHero eyebrow="PAGE NOT FOUND" title="We couldn’t find" highlight="that page." intro="Use the menu to find MPBA registration, events and official notices." />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
