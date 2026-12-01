import { useEffect, useRef, useState } from 'react'
import { BrowserRouter, Link, NavLink, Outlet, Route, Routes, useLocation } from 'react-router-dom'
import SEO from './SEO.jsx'
import { notices, trials } from './data.js'
import { faqQuestions, getStructuredData, SITE_URL } from './seo.js'
import { LanguageProvider, useLanguage } from './i18n.jsx'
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
  const { language, setLanguage, t } = useLanguage()
  const closeMenu = () => setMenuOpen(false)
  const navClass = ({ isActive }) => isActive ? 'active' : undefined

  return (
    <>
      <section className="topline" aria-label={t('Association affiliation and contact')}>
        <div className="container topline-inner">
          <span>{t("Madhya Pradesh Bowling Association · Affiliated to MP Olympic Association & BFI")}</span>
          <Link to="/contact">{t("Contact MPBA")}{' '}<Arrow diagonal /></Link>
        </div>
      </section>
      <header className="site-header">
        <div className="container header-inner">
          <Link className="brand" to="/" onClick={closeMenu}>
            <span className="brand-mark" aria-hidden="true"><span>MP</span><i /></span>
            <span className="brand-copy"><strong>MPBA</strong><small>MADHYA PRADESH<br />BOWLING ASSOCIATION</small></span>
          </Link>
          <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="primary-navigation" aria-label={t("Toggle navigation")} onClick={() => setMenuOpen(!menuOpen)}>
            <span /><span /><span />
          </button>
          <nav id="primary-navigation" className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label={t("Main navigation")}>
            <NavLink to="/about" className={navClass} onClick={closeMenu}>{t("About")}</NavLink>
            <NavLink to="/registration" className={navClass} onClick={closeMenu}>{t("Registration")}</NavLink>
            <NavLink to="/events" className={navClass} onClick={closeMenu}>{t("Events")}</NavLink>
            <NavLink to="/notices" className={navClass} onClick={closeMenu}>{t("Circulars & results")}</NavLink>
            <NavLink to="/committee" className={navClass} onClick={closeMenu}>{t("Committee")}</NavLink>
            <NavLink to="/gallery" className={navClass} onClick={closeMenu}>{t("Gallery")}</NavLink>
            <NavLink to="/news" className={navClass} onClick={closeMenu}>{t("News")}</NavLink>
            <NavLink to="/faq" className={navClass} onClick={closeMenu}>{t("FAQ")}</NavLink>
            <NavLink to="/contact" className={navClass} onClick={closeMenu}>{t("Contact")}</NavLink>
            <button className="language-toggle" type="button" aria-label={t(language === 'en' ? 'Switch language to Hindi' : 'Switch language to English')} onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}>
              {language === 'en' ? 'हिंदी' : 'English'}
            </button>
            <Link className="nav-cta" to="/registration" onClick={closeMenu}>{t("Player registration")}{' '}<Arrow diagonal /></Link>
          </nav>
        </div>
      </header>
    </>
  )
}

function Footer() {
  const { t } = useLanguage()
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <Link className="brand footer-brand" to="/"><span className="brand-mark" aria-hidden="true"><span>MP</span><i /></span><span className="brand-copy"><strong>MPBA</strong><small>MADHYA PRADESH<br />BOWLING ASSOCIATION</small></span></Link>
        <p>{t("Bowling in Madhya Pradesh.")}<br /><em>{t("One association. One community.")}</em></p>
        <div className="footer-nav">
          <Link to="/registration">{t("Registration")}</Link><Link to="/notices">{t("Circulars & results")}</Link>
          <Link to="/events">{t("Events")}</Link><Link to="/committee">{t("Committee")}</Link>
          <Link to="/gallery">{t("Gallery")}</Link><Link to="/news">{t("News")}</Link><Link to="/contact">{t("Contact")}</Link>
          <Link to="/faq">{t("FAQs")}</Link>
        </div>
      </div>
      <div className="container footer-bottom"><span>{t("© 2026 Madhya Pradesh Bowling Association")}</span><Link to="/">{t("Back to top ↑")}</Link><span>{t("Affiliated to MP Olympic Association & BFI")}</span></div>
    </footer>
  )
}

function PageHero({ eyebrow, title, highlight, intro }) {
  const { t } = useLanguage()
  return (
    <section className="page-banner">
      <div className="container">
        <p className="eyebrow light-eyebrow"><span /> {t(eyebrow)}</p>
        <h1>{t(title)}<br /><em>{t(highlight)}</em></h1>
        <p>{t(intro)}</p>
        <div className="breadcrumbs"><Link to="/">{t("Home")}</Link><span>/</span><span>{t(eyebrow)}</span></div>
      </div>
    </section>
  )
}

function HomePage() {
  const { t } = useLanguage()
  return (
    <>
      <section className="hero" id="home">
        <img className="hero-photo" src={indiaTeamImage} srcSet={indiaTeamImageSet} sizes="100vw" width="1280" height="692" loading="eager" fetchPriority="high" decoding="async" alt={t("India's lawn bowls contingent meeting the Prime Minister in New Delhi in 2022")} />
        <div className="hero-shade" />
        <div className="container hero-content">
          <p className="eyebrow light-eyebrow"><span /> MADHYA PRADESH BOWLING ASSOCIATION</p>
          <h1>{t("Find your line.")}<br /><em>{t("Play with purpose.")}</em></h1>
          <p className="hero-lede">{t("Bringing players, districts and bowling communities together across Madhya Pradesh.")}</p>
          <div className="hero-actions">
            <Link className="button button-orange" to="/notices">{t("Latest circular")}{' '}<Arrow /></Link>
            <Link className="button button-ghost" to="/about">{t("About MPBA")}{' '}<Arrow /></Link>
          </div>
          <div className="hero-caption"><span className="caption-line" />{' '}{t("Indian lawn bowls contingent ·")}{' '}<a href="https://commons.wikimedia.org/wiki/File:PM_with_Lawn_Bowls_contingent_for_Commonwealth_Games_2022,_in_New_Delhi_on_August_13,_2022.jpg" target="_blank" rel="noopener noreferrer">{t("Photo: Prime Minister’s Office, Government of India (GODL-India)")}</a></div>
        </div>
        <a className="hero-scroll" href="#home-links"><span />{' '}{t("EXPLORE MPBA")}</a>
      </section>
      <section className="quick-links" id="home-links" aria-label={t("Quick links")}>
        <div className="container quick-grid">
          <Link className="quick-card" to="/registration"><span className="quick-icon">01</span><span><small>{t("PLAYERS & COACHES")}</small><strong>{t("Registration")}</strong></span><Arrow diagonal /></Link>
          <Link className="quick-card" to="/notices"><span className="quick-icon">02</span><span><small>{t("OFFICIAL NOTICES")}</small><strong>{t("Circulars & results")}</strong></span><Arrow diagonal /></Link>
          <Link className="quick-card" to="/events"><span className="quick-icon">03</span><span><small>{t("STATE CALENDAR")}</small><strong>{t("Events & trials")}</strong></span><Arrow diagonal /></Link>
        </div>
      </section>
      <section className="section home-intro">
        <div className="container home-intro-grid">
          <div><p className="eyebrow"><span />{' '}{t("ABOUT MPBA")}</p><h2>{t("One state.")}<br /><em>{t("Many ways to play.")}</em></h2></div>
          <div><p className="body-copy">{t("Madhya Pradesh Bowling Association supports the development of bowling and its players throughout the state. MPBA is affiliated with the Madhya Pradesh Olympic Association and the Bowling Federation of India.")}</p><Link className="text-link" to="/about">{t("Discover the association")}{' '}<Arrow /></Link></div>
        </div>
      </section>
      <section className="section home-notice">
        <div className="container home-notice-inner">
          <div><p className="eyebrow"><span /> {t('LATEST CIRCULAR')} · {notice.displayDate.toUpperCase()}</p><h2>{t(notice.title)}</h2><p>{t(notice.detail)}</p></div>
          <Link className="button button-dark" to="/notices">{t("Read notice")}{' '}<Arrow /></Link>
        </div>
      </section>
    </>
  )
}

function AboutPage() {
  const { t } = useLanguage()
  return (
    <>
      <PageHero eyebrow={t("ABOUT MPBA")} title="Bowling for" highlight="Madhya Pradesh." intro="A state association connecting players, districts and the wider bowling community." />
      <section className="section">
        <div className="container about-grid">
          <div className="about-image-wrap"><img src={indiaTeamImage} srcSet={indiaTeamImageSet} sizes="(max-width: 680px) 100vw, 50vw" width="1280" height="692" alt={t("Indian lawn bowls athletes at a Commonwealth Games 2022 contingent event")} loading="lazy" decoding="async" /><div className="image-note"><span className="note-mark">MP</span><span>{t("STATEWIDE")}<br /><strong>{t("BOWLING")}</strong></span></div></div>
          <div className="about-copy">
            <p className="eyebrow"><span />{' '}{t("WHO WE ARE")}</p><h2>{t("One state.")}<br /><em>{t("Many ways to play.")}</em></h2>
            <p className="body-copy">{t("Madhya Pradesh Bowling Association (MPBA) supports the development of bowling and its players throughout Madhya Pradesh. The association is affiliated with the Madhya Pradesh Olympic Association and the Bowling Federation of India.")}</p>
            <p className="body-copy">{t("MPBA shares official circulars, selection-trial information and player guidance. Players can contact the association or their district body to confirm registration and current requirements.")}</p>
            <Link className="text-link" to="/contact">{t("Contact the association")}{' '}<Arrow /></Link>
            <div className="stat-row"><div><strong>MP<span>BA</span></strong><small>{t("State association")}</small></div><div><strong>BFI</strong><small>{t("Federation affiliation")}</small></div><div><strong>MP</strong><small>{t("Olympic affiliation")}</small></div></div>
          </div>
        </div>
      </section>
      <section className="section affiliation-section"><div className="container"><p className="eyebrow"><span />{' '}{t("OUR AFFILIATIONS")}</p><h2>{t("Connected to the sport.")}</h2><div className="affiliation-grid"><article><span>01</span><h3>{t("Madhya Pradesh Olympic Association")}</h3><p>{t("State-level sports affiliation as stated in MPBA correspondence.")}</p></article><article><span>02</span><h3>{t("Bowling Federation of India")}</h3><p>{t("National federation rules and regulations apply to selection trials.")}</p></article></div></div></section>
    </>
  )
}

function RegistrationPage() {
  const { t } = useLanguage()
  const [registrationNumber, setRegistrationNumber] = useState('')
  const [lookupMessage, setLookupMessage] = useState('')
  function checkRegistration(event) {
    event.preventDefault()
    setLookupMessage(registrationNumber.trim() ? 'Online member lookup is being set up. Please contact the association to confirm your registration.' : 'Enter your registration number to continue.')
  }
  return (
    <>
      <PageHero eyebrow={t("PLAYER SERVICES")} title={t("Get match-")} highlight={t("ready.")} intro={t("Registration, renewal and trial-entry information for MPBA players.")} />
      <section className="section registration-section">
        <div className="container">
          <div className="section-heading heading-split"><div><p className="eyebrow"><span />{' '}{t("REGISTRATION")}</p><h2>{t("Start with the right details.")}</h2></div><p>{t("Contact your district association or MPBA to confirm current registration steps, fees and deadlines.")}</p></div>
          <div className="registration-grid">
            <article className="registration-card"><div className="card-overline"><span>01</span><span>{t("NEW PLAYERS")}</span></div><h3>{t("Player registration")}</h3><p>{t("Ask MPBA or your district association about registration and the correct event category.")}</p><ul><li>{t("Confirm the age group and competition")}</li><li>{t("Keep proof of age and player details ready")}</li><li>{t("Check each circular for current fees and deadlines")}</li></ul><Link className="button button-dark" to="/contact">{t("Ask about registration")}{' '}<Arrow /></Link></article>
            <article className="registration-card registration-card-dark"><div className="card-overline"><span>02</span><span>{t("EXISTING PLAYERS")}</span></div><h3>{t("Renewal & trial entry")}</h3><p>{t("Confirm your membership status and trial eligibility with the association before entering.")}</p><ul><li>{t("Have your existing registration number ready")}</li><li>{t("Follow current Bowling Federation of India rules")}</li><li>{t("Trial fees and dates are stated in each official circular")}</li></ul><Link className="button button-light" to="/notices">{t("View official notices")}{' '}<Arrow /></Link></article>
            <article className="lookup-card" id="lookup"><span className="lookup-symbol" aria-hidden="true">⌕</span><p className="eyebrow">{t("MEMBER SERVICES")}</p><h3>{t("Find your")}<br />{t("registration.")}</h3><p>{t("Enter your number and we’ll direct you to the MPBA team for a membership check.")}</p><form className="lookup-form" onSubmit={checkRegistration}><label className="sr-only" htmlFor="registration-number">{t("Registration number")}</label><input id="registration-number" value={registrationNumber} onChange={(event) => setRegistrationNumber(event.target.value)} placeholder={t("Your registration number")} /><button type="submit" aria-label={t("Search registration")}><Arrow /></button></form>{lookupMessage && <output className="form-message">{t(lookupMessage)}</output>}<small className="small-note">{t("Need help?")}{' '}<Link to="/contact">{t("Call or email MPBA")}</Link></small></article>
          </div>
          <div className="fee-note"><strong>{t("Trial fee in the supplied 2026 circular: ₹500.")}</strong>{' '}{t("This is the fee for that selection trial only, not a general registration or renewal fee.")}</div>
        </div>
      </section>
    </>
  )
}

function NoticeContent(noticeData, t) {
  const noticeTrial = trials.find(({ date }) => date === noticeData.trialDate)
  return `${t(noticeData.title)}
${t('Notice date')}: ${noticeData.displayDate}
${t('Venue')}: ${t(noticeData.venue)}
${t('Trial date')}: ${noticeTrial.displayDate}
${t('Eligibility')}: ${t(noticeData.eligibility)}.
${t('Equipment')}: ${t(noticeTrial.equipment)}
${t('Rules')}: ${t(noticeTrial.rules)}
${t('Registration fee')}: ₹${noticeData.fee}, ${t('payable to Madhya Pradesh Bowling Association')}.
${t('Contact')}: ${noticeTrial.contact}

${t('This is a text summary of the circular image supplied to the website team; it is not the signed original document.')}`
}

export function NoticeCard({ notice: noticeData, index = 0 }) {
  const { language, t } = useLanguage()
  const displayDate = language === 'hi'
    ? new Date(`${noticeData.date}T00:00:00Z`).toLocaleDateString('hi-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })
    : noticeData.displayDate
  return (
    <article className="notice-row">
      <div className="notice-number">{String(index + 1).padStart(2, '0')}</div>
      <div className="notice-body">
        <div className="notice-meta"><span className="notice-tag">{t(noticeData.type)}</span><time dateTime={noticeData.date}>{displayDate}</time></div>
        <h3>{t(noticeData.title)}</h3>
        <p>{t(noticeData.detail)}</p>
        <p className="notice-extra">{t('Eligibility:')} {t(noticeData.eligibility)} · {t('Full uniform required under BFI rules')}</p>
        <p className="notice-extra">{t('Trial date:')} <time dateTime={noticeData.trialDate}>{language === 'hi' ? new Date(`${noticeData.trialDate}T00:00:00Z`).toLocaleDateString('hi-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }) : trial.displayDate}</time> · {t('Venue:')} {t(noticeData.venue)} · {t('Fee: Rs.')} {noticeData.fee}</p>
      </div>
      <a className="download-link" href={`data:text/plain;charset=utf-8,${encodeURIComponent(NoticeContent(noticeData, t))}`} download="MPBA-lawn-ball-selection-trial-2026-summary.txt" aria-label={t("Download selection trial notice summary")}><Arrow diagonal /></a>
    </article>
  )
}

export function TrialCard({ trial: trialData }) {
  const { language, t } = useLanguage()
  const date = new Date(`${trialData.date}T00:00:00Z`)
  const locale = language === 'hi' ? 'hi-IN' : 'en-IN'
  const day = date.toLocaleString(locale, { day: '2-digit', timeZone: 'UTC' })
  const month = date.toLocaleString(locale, { month: 'short', timeZone: 'UTC' }).toUpperCase()
  const displayDate = language === 'hi'
    ? date.toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
    : trialData.displayDate
  return (
    <article className="event-row">
      <div className="event-date"><time dateTime={trialData.date}><strong>{day}</strong><span>{month}</span></time></div>
      <div className="event-info">
        <span className="event-tag">{t("PAST SELECTION TRIAL · 2026")}</span>
        <h3>{t(trialData.title)}</h3>
        <p>{t(trialData.venue)} · {t('Trial date')} <time dateTime={trialData.date}>{displayDate}</time> · {t('Fee: Rs.')} {trialData.fee}</p>
      </div>
      <Link className="event-link" to="/notices" aria-label={t("Read the selection trial circular")}><Arrow diagonal /></Link>
    </article>
  )
}

function NoticesPage() {
  const { t } = useLanguage()
  const [year, setYear] = useState('2026')
  return (
    <>
      <PageHero eyebrow={t("OFFICIAL NOTICE BOARD")} title={t("Know before")} highlight={t("you play.")} intro={t("Find MPBA circulars, trial information and results by year.")} />
      <section className="section updates-section">
        <div className="container">
          <div className="section-heading heading-split"><div><p className="eyebrow light-eyebrow"><span />{' '}{t("CIRCULARS & RESULTS")}</p><h2>{t("Official updates.")}</h2></div><Link className="text-link light-link" to="/contact">{t("Ask MPBA a question")}{' '}<Arrow /></Link></div>
          <div className="updates-grid">
            <div className="updates-list">{year === '2026' ? notices.map((noticeData, index) => <NoticeCard key={noticeData.slug} notice={noticeData} index={index} />) : <p className="empty-notices">{t("No notices are listed for")}{' '}{year}. {t("Contact MPBA for archived circulars and results.")}</p>}</div>
            <aside className="updates-aside"><div className="aside-year">{year}</div><h3>{t("One clear line")}<br />{t("to your next")}<br /><em>{t("competition.")}</em></h3><p>{t("Read the official circular carefully for eligibility, equipment, venue and payment details.")}</p><label htmlFor="year-select">{t("BROWSE BY YEAR")}</label><select id="year-select" value={year} onChange={(event) => setYear(event.target.value)}><option>2026</option><option>2025</option><option>2024</option></select><Link className="button button-orange" to="/contact">{t("Request a document")}{' '}<Arrow /></Link></aside>
          </div>
          <p className="sample-disclaimer">{t("The downloadable file is an accessible text summary of the supplied circular image, not the signed original. Request the official circular from MPBA.")}</p>
        </div>
      </section>
    </>
  )
}

function EventsPage() {
  const { t } = useLanguage()
  return (
    <>
      <PageHero eyebrow={t("EVENTS & TRIALS")} title={t("Competition")} highlight={t("starts here.")} intro={t("Check official circulars for dates, venues, eligibility and entry requirements.")} />
      <section className="section events-section"><div className="container"><div className="section-heading heading-split"><div><p className="eyebrow"><span />{' '}{t("ARCHIVED EVENT NOTICE")}</p><h2>{t("State selection trial.")}</h2></div><Link className="text-link" to="/notices">{t("Read the full notice")}{' '}<Arrow /></Link></div><div className="event-list"><TrialCard trial={trial} /></div><div className="event-facts"><section id="eligibility"><h3>{t("Eligibility")}</h3><p>{t("Under 18 and Under 25 boys and girls are eligible, as stated in the supplied selection-trial notice.")}</p></section><section id="rules"><h3>{t("Uniform and rules")}</h3><p>{t("Players must wear full uniform as required by Bowling Federation of India rules and regulations. The trial follows the BFI rules in force at the time.")}</p></section><section><h3>{t("Registration fee")}</h3><p>{t("Rs. 500 for this selection trial, payable to Madhya Pradesh Bowling Association. This is not a general registration fee.")}</p></section></div><p className="sample-disclaimer">{t("This event date is reproduced from the supplied circular and has passed. Check MPBA announcements for future events.")}</p><div className="event-guidance"><h3>{t("Planning to enter a future trial?")}</h3><p>{t("Confirm your eligibility, player registration, uniform and applicable fees in the latest MPBA circular.")}</p><Link className="button button-dark" to="/registration">{t("Player registration guidance")}{' '}<Arrow /></Link></div></div></section>
    </>
  )
}

export function FAQPage() {
  const { t } = useLanguage()
  const [openQuestion, setOpenQuestion] = useState(null)
  return (
    <>
      <PageHero eyebrow={t("PLAYER INFORMATION")} title={t("Questions about")} highlight={t("lawn bowls.")} intro={t("Answers based on the supplied MPBA selection-trial notice. Confirm current requirements in official circulars.")} />
      <section className="section">
        <div className="container">
          <div className="section-heading"><p className="eyebrow"><span /> {t("FREQUENTLY ASKED QUESTIONS")}</p><h2>{t("Trial guidance.")}</h2></div>
          <div className="affiliation-grid faq-list">
            {faqQuestions.map(({ question, answer }, index) => {
              const isOpen = openQuestion === index
              const answerId = `faq-answer-${index}`
              return (
                <article className="faq-item" key={question}>
                  <h3><button className="faq-question" type="button" aria-expanded={isOpen} aria-controls={answerId} onClick={() => setOpenQuestion(isOpen ? null : index)}>{t(question)}<span aria-hidden="true">{isOpen ? '−' : '+'}</span></button></h3>
                  <p id={answerId} hidden={!isOpen}>{t(answer)}</p>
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
  const { t } = useLanguage()
  return (
    <>
      <PageHero eyebrow={t("GOVERNANCE & DISTRICTS")} title={t("People behind")} highlight={t("the game.")} intro={t("Find association leadership, selection information and district connections.")} />
      <section className="section committee-section"><div className="container"><div className="section-heading heading-split"><div><p className="eyebrow"><span />{' '}{t("MPBA ORGANIZATION")}</p><h2>{t("Connected across the state.")}</h2></div><Link className="text-link" to="/contact">{t("Contact MPBA")}{' '}<Arrow /></Link></div><div className="committee-grid office-grid"><article className="office-card"><span>{t("01 / LEADERSHIP")}</span><h3>{t("Office bearers")}</h3><p>{t("Contact the association office for the current president and office bearer list.")}</p><Link to="/contact">{t("Association contact")}{' '}<Arrow /></Link></article><article className="office-card"><span>{t("02 / COMPETITION")}</span><h3>{t("Selection & trials")}</h3><p>{t("Trial eligibility, equipment and entry requirements are published in official circulars.")}</p><Link to="/notices">{t("Read the latest notice")}{' '}<Arrow /></Link></article><article className="office-card"><span>{t("03 / STATEWIDE")}</span><h3>{t("District associations")}</h3><p>{t("Players can ask their district association about registration and local participation.")}</p><Link to="/contact">{t("Get in touch")}{' '}<Arrow /></Link></article></div><p className="sample-disclaimer">{t("Verified office bearer names and photographs will be added when MPBA provides its current roster.")}</p></div></section>
    </>
  )
}

function GalleryPage() {
  const { t } = useLanguage()
  return (
    <>
      <PageHero eyebrow={t("MPBA GALLERY")} title={t("Life on")} highlight={t("the green.")} intro={t("A place for moments from MPBA tournaments, selection trials and district fixtures.")} />
      <section className="gallery-section gallery-page"><div className="container"><div className="section-heading heading-split"><div><p className="eyebrow light-eyebrow"><span />{' '}{t("EVENT PHOTOGRAPHS")}</p><h2>{t("Every end tells a story.")}</h2></div><Link className="text-link light-link" to="/contact">{t("Share event photos")}{' '}<Arrow /></Link></div><div className="gallery-grid"><a className="album-card album-1" href="https://commons.wikimedia.org/wiki/File:PM_with_Lawn_Bowls_contingent_for_Commonwealth_Games_2022,_in_New_Delhi_on_August_13,_2022.jpg" target="_blank" rel="noopener noreferrer"><img src={indiaTeamImage} srcSet={indiaTeamImageSet} sizes="(max-width: 680px) 100vw, 50vw" width="1280" height="692" alt={t("India's lawn bowls contingent for the Commonwealth Games 2022")} loading="lazy" decoding="async" /><span className="album-overlay" /><span className="album-info"><small>{t("INDIA · COMMONWEALTH GAMES 2022")}</small><strong>{t("Lawn bowls contingent")}</strong></span><span className="album-arrow" aria-hidden="true">↗</span></a><div className="album-card album-placeholder"><span className="album-placeholder-mark">MPBA</span><span className="album-info"><small>{t("OFFICIAL PHOTOS COMING SOON")}</small><strong>{t("State events")}</strong></span></div><div className="album-card album-placeholder album-placeholder-alt"><span className="album-placeholder-mark">MPBA</span><span className="album-info"><small>{t("OFFICIAL PHOTOS COMING SOON")}</small><strong>{t("District fixtures")}</strong></span></div></div><p className="sample-disclaimer light-disclaimer">{t("Photo: Prime Minister’s Office, Government of India, licensed under GODL-India. The image is not an MPBA event photo and does not imply Government of India endorsement.")}</p></div></section>
    </>
  )
}

function NewsPage() {
  const { t } = useLanguage()
  return (
    <>
      <PageHero eyebrow={t("MPBA NEWS")} title={t("News from")} highlight={t("the association.")} intro={t("Association announcements and player updates, gathered in one place.")} />
      <section className="section stories-section"><div className="container"><div className="section-heading heading-split"><div><p className="eyebrow"><span />{' '}{t("LATEST UPDATE")}</p><h2>{t("From the notice board.")}</h2></div><Link className="text-link" to="/notices">{t("Browse circulars")}{' '}<Arrow /></Link></div><div className="news-feature"><div className="news-feature-date"><span>25</span>{' '}{t("SEP")}<br />2026</div><div><span className="event-tag">{t("OFFICIAL CIRCULAR")}</span><h3>{t("State Lawn Ball Selection Trial notice")}</h3><p>{t("Eligibility, uniform, BFI rules and registration fee details for the Under 18 and Under 25 trial in Dewas.")}</p></div><Link className="event-link" to="/notices" aria-label="Read the selection trial notice"><Arrow diagonal /></Link></div><p className="sample-disclaimer">{t("Verified association stories and championship results will be published here as MPBA provides them.")}</p></div></section>
    </>
  )
}

export function ContactPage() {
  const { t } = useLanguage()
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
    if (!payload.name) validationErrors.push(t('Enter your name.'))
    if (payload.name.length > 100) validationErrors.push(t('Your name must be 100 characters or fewer.'))
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) validationErrors.push(t('Enter a valid email address.'))
    if (!payload.subject) validationErrors.push(t('Select an enquiry type.'))
    if (!payload.message) validationErrors.push(t('Enter a message.'))
    if (payload.message.length > 3000) validationErrors.push(t('Your message must be 3000 characters or fewer.'))
    if (validationErrors.length) {
      setFormState('error')
      setFormMessage(validationErrors.join(' '))
      return
    }

    if (Date.now() - formStartedAt.current < 3000) {
      setFormState('error')
      setFormMessage(t('Please wait a moment before submitting your enquiry.'))
      return
    }

    const accessKey = import.meta.env.VITE_WEB3FORMS_KEY?.trim()
    if (!accessKey) {
      setFormState('error')
      setFormMessage(t('The online form is not configured yet. Please use the contact details above.'))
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
      setFormMessage(t('We could not send your enquiry. Please try again or use the contact details above.'))
    }
  }
  return (
    <>
      <PageHero eyebrow={t("CONTACT MPBA")} title={t("Let’s get")} highlight={t("in touch.")} intro={t("Reach the Madhya Pradesh Bowling Association for registration, trials and general enquiries.")} />
        <section className="contact-section"><div className="container contact-grid"><div className="contact-copy"><p className="eyebrow light-eyebrow"><span />{' '}{t("ASSOCIATION OFFICE")}</p><h2>{t("Here to")}<br /><em>{t("help.")}</em></h2><p>{t("For registration, selection trials, district association details and general enquiries, contact the MPBA office.")}</p><div className="contact-detail"><span>{t("EMAIL")}</span><a href="mailto:mpawnball@gmail.com">mpawnball@gmail.com</a><a href="mailto:vidyarthi552@gmail.com">vidyarthi552@gmail.com</a></div><div className="contact-detail"><span>{t("PHONE")}</span><a href="tel:+917612410570">0761-2410570</a><a href="tel:+918989497115">08989497115</a><span>{t("FAX · 0761-2480045")}</span></div><div className="contact-detail"><span>{t("OFFICE")}</span><p>179, Lordganj, Kachhyana,<br />Jabalpur, Madhya Pradesh 482 002</p></div><div className="contact-detail"><span>{t("WEBSITE")}</span><a href={SITE_URL} target="_blank" rel="noopener noreferrer">{new URL(SITE_URL).host} <Arrow diagonal /></a></div><div className="contact-detail"><span>{t("TRIAL CONTACT · 2026 NOTICE")}</span><a href="tel:+919827005467">Mr. Anil Shrivastava · 9827005467</a></div></div><form className="contact-form" noValidate onSubmit={submitEnquiry}><div className="honeypot-field" aria-hidden="true"><label htmlFor="website">{t("Leave this field empty")}</label><input id="website" type="text" name="botcheck" tabIndex="-1" autoComplete="off" /></div><div className="form-row"><label>{t("Your name")}<input name="name" autoComplete="name" required minLength="1" maxLength="100" placeholder={t("How should we address you?")} /></label><label>{t("Email address")}<input name="email" type="email" autoComplete="email" required maxLength="254" placeholder="you@example.com" /></label></div><label>{t("What can we help with?")}<select name="subject" required defaultValue=""><option value="" disabled>{t("Select an enquiry type")}</option><option>{t("Player registration")}</option><option>{t("Selection trial")}</option><option>{t("District association")}</option><option>{t("General enquiry")}</option></select></label><label>{t("Your message")}<textarea name="message" rows="4" required minLength="1" maxLength="3000" placeholder={t("Tell us a little more...")} /></label>{formState === 'error' && <p className="form-feedback error-feedback" role="alert">{t(formMessage)}</p>}{formState !== 'idle' && formState !== 'error' && <output className="form-feedback success-feedback">{formState === 'sending' ? t('Sending your enquiry…') : t(formMessage)}</output>}<button className="button button-orange submit-button" type="submit" disabled={formState === 'sending'}>{formState === 'sending' ? t('Sending…') : t('Send your enquiry')} <Arrow /></button><p className="form-privacy">{t("Your enquiry is sent to the association using Web3Forms. Do not include sensitive personal information.")}</p></form></div></section>
    </>
  )
}

function Layout() {
  const { t } = useLanguage()
    return <><a className="skip-link" href="#main">{t("Skip to main content")}</a><ScrollToTop /><SEO /><script id="structured-data-jsonld" type="application/ld+json">{JSON.stringify(getStructuredData(window.location.pathname))}</script><Header /><main id="main"><Outlet /></main><Footer /></>
}

function LanguageChooser() {
  const { setLanguage } = useLanguage()

  return (
    <main className="language-screen">
      <section className="language-card" aria-labelledby="language-title">
        <span className="language-brand">MPBA</span>
        <h1 id="language-title">Choose your language<br /><span lang="hi">अपनी भाषा चुनें</span></h1>
        <p>Select a language to continue to the Madhya Pradesh Bowling Association website.</p>
        <p lang="hi">मध्य प्रदेश बॉलिंग एसोसिएशन की वेबसाइट देखने के लिए भाषा चुनें।</p>
        <div className="language-options">
          <button type="button" onClick={() => setLanguage('en')}>Continue in English</button>
          <button type="button" lang="hi" onClick={() => setLanguage('hi')}>हिंदी में आगे बढ़ें</button>
        </div>
      </section>
    </main>
  )
}

function SiteContent() {
  const { language } = useLanguage()
  if (!language) return <LanguageChooser />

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

function App() {
  return (
    <LanguageProvider>
      <SiteContent />
    </LanguageProvider>
  )
}

export default App
