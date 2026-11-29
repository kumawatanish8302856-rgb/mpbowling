import { describe, expect, it } from 'vitest'
import { notices, trials } from './data.js'

const requiredFields = ['slug', 'date', 'title', 'venue', 'fee']

describe('trial and notice data', () => {
  it('contains required fields and valid ISO dates', () => {
    for (const item of [...trials, ...notices]) {
      for (const field of requiredFields) expect(item[field]).toBeTruthy()
      expect(Number.isNaN(Date.parse(item.date))).toBe(false)
      expect(new Date(item.date).toISOString().slice(0, 10)).toBe(item.date)
    }

    expect(trials[0]).toHaveProperty('noticeDate')
    expect(notices[0]).toHaveProperty('trialDate')
    expect(notices[0]).toHaveProperty('detail')
  })

  it('uses unique slugs across trials and notices', () => {
    const slugs = [...trials, ...notices].map(({ slug }) => slug)
    expect(new Set(slugs).size).toBe(slugs.length)
  })
})
