import { DEFAULT_SITE_URL, normalizeSiteUrl } from './site-url.js'

export const SITE_URL = normalizeSiteUrl(import.meta.env.VITE_SITE_URL || DEFAULT_SITE_URL)
export const IS_PREVIEW = SITE_URL.toLowerCase().includes('.pages.dev')
export const SOCIAL_IMAGE = `${SITE_URL}/og-image.jpg`

export const pageMetadata = {
  '/': {
    title: 'Madhya Pradesh Bowling Association | MPBA Lawn Bowls',
    description: 'Madhya Pradesh Bowling Association shares lawn ball selection trials, registration guidance and official notices for players, coaches and districts.',
  },
  '/about': {
    title: 'About MPBA | Madhya Pradesh Lawn Bowls Association',
    description: 'Learn about Madhya Pradesh Bowling Association (MPBA), its BFI affiliation and lawn bowls players, coaches and district associations across Madhya Pradesh.',
  },
  '/registration': {
    title: 'Player Registration | MPBA Lawn Bowls Madhya Pradesh',
    description: 'Find player registration, renewal guidance and eligibility information for lawn ball competitions with Madhya Pradesh Bowling Association (MPBA).',
  },
  '/events': {
    title: 'Lawn Ball Selection Trials | MPBA Madhya Pradesh State',
    description: 'See official lawn ball selection trial details for Madhya Pradesh, including age eligibility, venue, dates and entry requirements from the MPBA.',
  },
  '/notices': {
    title: 'Lawn Ball Notices & Results | MPBA Madhya Pradesh India',
    description: 'Browse official Madhya Pradesh Bowling Association lawn ball circulars, selection trial notices and results. Check dates, eligibility and BFI rules.',
  },
  '/committee': {
    title: 'MPBA Committee & Districts | Madhya Pradesh Lawn Bowls',
    description: 'Find Madhya Pradesh Bowling Association committee and district association contact information for lawn bowls players and coaches throughout the state.',
  },
  '/gallery': {
    title: 'Lawn Bowls Gallery Photos | MPBA Madhya Pradesh, India',
    description: 'View lawn bowls photos and event albums from India, featuring MPBA association events, state trials and district fixtures in Madhya Pradesh.',
  },
  '/news': {
    title: 'Lawn Bowls News | Madhya Pradesh Bowling Association',
    description: 'Read official lawn bowls news, state selection trial announcements and player updates from Madhya Pradesh Bowling Association (MPBA) for districts.',
  },
  '/contact': {
    title: 'Contact MPBA | Madhya Pradesh Bowling Association Lawn Bowls',
    description: 'Contact Madhya Pradesh Bowling Association (MPBA) for lawn ball registration, selection trials, district details and official announcements.',
  },
  '/faq': {
    title: 'Lawn Ball FAQs | MPBA Madhya Pradesh Players & Coaches',
    description: 'Get answers about lawn ball trial eligibility, BFI uniform rules, registration fees and selection trials in Madhya Pradesh from MPBA for players.',
  },
}

const pageLabels = {
  '/': 'Home',
  '/about': 'About MPBA',
  '/registration': 'Player registration',
  '/events': 'Events and selection trials',
  '/notices': 'Circulars and results',
  '/committee': 'Committee and districts',
  '/gallery': 'Gallery',
  '/news': 'News',
  '/contact': 'Contact',
  '/faq': 'Frequently asked questions',
}

const eventSchema = {
  '@type': 'SportsEvent',
  name: '1st Under 18 & 6th Under 25 State Lawn Ball Selection Trial 2026 (Boys & Girls)',
  description: 'Madhya Pradesh state lawn ball selection trial for eligible Under 18 and Under 25 boys and girls. Full uniform is required under Bowling Federation of India rules. Registration fee: Rs. 500.',
  startDate: '2026-10-04T00:00:00+05:30',
  eventStatus: 'https://schema.org/EventCompleted',
  eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
  sport: 'Lawn bowls',
  location: {
    '@type': 'Place',
    name: 'Dewas, Madhya Pradesh',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Dewas',
      addressRegion: 'Madhya Pradesh',
      addressCountry: 'IN',
    },
  },
  organizer: { '@id': `${SITE_URL}/#organization` },
  audience: [
    { '@type': 'Audience', audienceType: 'Under 18 boys and girls' },
    { '@type': 'Audience', audienceType: 'Under 25 boys and girls' },
  ],
  offers: {
    '@type': 'Offer',
    price: '500',
    priceCurrency: 'INR',
    url: `${SITE_URL}/events`,
  },
}

const faqQuestions = [
  {
    question: 'Who was eligible for the 2026 state lawn ball selection trial?',
    answer: 'The supplied MPBA circular lists Under 18 and Under 25 players as eligible. The event information specifies boys and girls. Confirm age calculation and other entry requirements with MPBA.',
  },
  {
    question: 'What uniform and equipment were required?',
    answer: 'The circular required players to wear full uniform as mandated by Bowling Federation of India rules and regulations.',
  },
  {
    question: 'What was the registration fee for this selection trial?',
    answer: 'The fee stated in the supplied 2026 selection-trial circular was Rs. 500, payable to Madhya Pradesh Bowling Association. This is specific to that trial, not a general registration fee.',
  },
  {
    question: 'When and where was the 2026 selection trial held?',
    answer: 'The supplied circular lists 4 October 2026 at Dewas, Madhya Pradesh. This event has passed; check current MPBA circulars for new dates.',
  },
  {
    question: 'Which rules applied to the selection trial?',
    answer: 'The circular states that the selection trial was held according to the Bowling Federation of India rules in force at the time.',
  },
]

export function getStructuredData(pathname) {
  const metadata = pageMetadata[pathname]
  const label = pageLabels[pathname]
  const items = [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: 'Madhya Pradesh Bowling Association',
      alternateName: 'MPBA',
      inLanguage: 'en-IN',
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
    {
      '@type': 'SportsOrganization',
      '@id': `${SITE_URL}/#organization`,
      name: 'Madhya Pradesh Bowling Association',
      alternateName: 'MPBA',
      url: SITE_URL,
      sport: 'Lawn bowls',
      email: 'mpawnball@gmail.com',
      telephone: '+91-761-2410570',
      address: {
        '@type': 'PostalAddress',
        streetAddress: '179, Lordganj, Kachhyana',
        addressLocality: 'Jabalpur',
        addressRegion: 'Madhya Pradesh',
        postalCode: '482002',
        addressCountry: 'IN',
      },
      memberOf: [
        { '@type': 'SportsOrganization', name: 'Madhya Pradesh Olympic Association' },
        { '@type': 'SportsOrganization', name: 'Bowling Federation of India' },
      ],
    },
  ]

  if (pathname === '/events') items.push(eventSchema)
  if (pathname === '/notices') {
    items.push({
      '@type': 'NewsArticle',
      headline: 'State Lawn Ball Selection Trial 2026 circular',
      description: 'Official MPBA notice for the Under 18 and Under 25 state lawn ball selection trial in Dewas, including eligibility, uniform, BFI rules and Rs. 500 registration fee.',
      datePublished: '2026-09-25',
      dateModified: '2026-09-25',
      inLanguage: 'en-IN',
      mainEntityOfPage: `${SITE_URL}/notices`,
      publisher: { '@id': `${SITE_URL}/#organization` },
      image: SOCIAL_IMAGE,
    })
  }
  if (pathname === '/faq') {
    items.push({
      '@type': 'FAQPage',
      mainEntity: faqQuestions.map(({ question, answer }) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer },
      })),
    })
  }

  if (metadata) {
    items.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        ...(pathname === '/' ? [] : [{ '@type': 'ListItem', position: 2, name: label, item: `${SITE_URL}${pathname}` }]),
      ],
    })
  }

  return { '@context': 'https://schema.org', '@graph': items }
}

export { faqQuestions }
