import { describe, expect, it } from 'vitest'
import { pluralize } from './pluralize'

describe('pluralize', () => {
  it('uses the singular for one', () => {
    expect(pluralize(1, 'ticket')).toBe('1 ticket')
  })

  it('uses the plural otherwise', () => {
    expect(pluralize(0, 'ticket')).toBe('0 tickets')
    expect(pluralize(4, 'person', 'people')).toBe('4 people')
  })
})
