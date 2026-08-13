import { describe, expect, it } from 'vitest'
import { statusLabel, TICKET_STATUSES } from './status'

describe('statusLabel', () => {
  it('returns display names', () => {
    expect(statusLabel('open')).toBe('Open')
    expect(statusLabel('closed')).toBe('Closed')
  })

  it('lists every status', () => {
    expect(TICKET_STATUSES).toHaveLength(4)
  })
})
