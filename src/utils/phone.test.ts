import { describe, expect, it } from 'vitest'
import { formatPhone } from './phone'

describe('formatPhone', () => {
  it('formats a 10-digit US number', () => {
    expect(formatPhone('4155550142')).toBe('(415) 555-0142')
  })

  it('leaves already formatted values alone', () => {
    expect(formatPhone('415-555-0142')).toBe('(415) 555-0142')
  })
})
