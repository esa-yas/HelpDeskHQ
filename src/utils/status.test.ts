import { describe, expect, it } from 'vitest'
import { isDoneStatus, isOpenStatus, statusLabel, TICKET_STATUSES } from './status'

describe('statusLabel', () => {
  it('returns display names', () => {
    expect(statusLabel('open')).toBe('Open')
    expect(statusLabel('closed')).toBe('Closed')
  })

  it('lists every status', () => {
    expect(TICKET_STATUSES).toHaveLength(4)
  })

  it('groups open vs done', () => {
    expect(isOpenStatus('open')).toBe(true)
    expect(isOpenStatus('closed')).toBe(false)
    expect(isDoneStatus('resolved')).toBe(true)
    expect(isDoneStatus('pending')).toBe(false)
  })
})
