import { describe, expect, it } from 'vitest'
import { priorityLabel, priorityRank } from './priority'

describe('priority helpers', () => {
  it('ranks urgent above high', () => {
    expect(priorityRank('urgent')).toBeGreaterThan(priorityRank('high'))
    expect(priorityRank('low')).toBe(1)
  })

  it('labels priorities', () => {
    expect(priorityLabel('urgent')).toBe('Urgent')
    expect(priorityLabel('medium')).toBe('Medium')
  })
})
