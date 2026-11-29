const trialTitle = '1st Under 18 & 6th Under 25 State Lawn Ball Selection Trial 2026'

export const trials = [
  {
    slug: 'under-18-under-25-state-trial-2026',
    date: '2026-10-04',
    noticeDate: '2026-09-25',
    displayDate: '4 October 2026',
    displayNoticeDate: '25 September 2026',
    title: trialTitle,
    venue: 'Dewas, Madhya Pradesh',
    fee: 500,
    eligibility: 'Under 18 and Under 25 boys and girls',
    equipment: 'Full uniform as required by Bowling Federation of India rules and regulations.',
    rules: 'The trial will follow the BFI rules in force on the event date.',
    contact: 'Mr. Anil Shrivastava, 9827005467.',
  },
]

export const notices = [
  {
    slug: 'state-selection-trial-circular-2026',
    type: 'CIRCULAR',
    date: '2026-09-25',
    displayDate: '25 Sep 2026',
    title: trialTitle,
    detail: 'Dewas · 04 Oct 2026 · Registration fee: ₹500',
    venue: trials[0].venue,
    trialDate: trials[0].date,
    fee: trials[0].fee,
    eligibility: trials[0].eligibility,
  },
]
