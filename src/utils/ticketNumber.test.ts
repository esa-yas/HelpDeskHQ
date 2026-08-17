import { describe, expect, it } from 'vitest'
import { parseTicketNumber } from './ticketNumber'

describe('parseTicketNumber', () => {
  it('reads the trailing digits', () => {
    expect(parseTicketNumber('TCK-1042')).toBe(1042)
    expect(parseTicketNumber('none')).toBe(0)
  })
})
