import { describe, expect, it } from 'vitest'
import { ticketAgeHours } from './ticketAge'

describe('ticketAgeHours', () => {
  it('returns zero for a timestamp in the future', () => {
    expect(ticketAgeHours('2099-01-01T00:00:00.000Z', Date.parse('2026-01-01T00:00:00.000Z'))).toBe(0)
  })

  it('counts elapsed hours', () => {
    const created = '2026-01-01T00:00:00.000Z'
    const now = Date.parse('2026-01-01T05:00:00.000Z')
    expect(ticketAgeHours(created, now)).toBe(5)
  })
})
