import { describe, expect, it } from 'vitest'
import { csvFilename, toCsv } from './csv'

describe('toCsv', () => {
  it('returns an empty string for no rows', () => {
    expect(toCsv([])).toBe('')
  })

  it('escapes commas and quotes', () => {
    const csv = toCsv([
      { number: 'TCK-1', subject: 'Hello, "world"', status: 'open' },
    ])
    expect(csv).toBe('number,subject,status\nTCK-1,"Hello, ""world""",open')
  })

  it('builds a dated filename', () => {
    expect(csvFilename('tickets', new Date('2026-08-17T12:00:00.000Z'))).toBe('tickets-2026-08-17.csv')
  })
})
