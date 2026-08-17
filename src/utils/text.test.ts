import { describe, expect, it } from 'vitest'
import { compactWhitespace, truncate } from './text'

describe('text helpers', () => {
  it('truncates long strings', () => {
    expect(truncate('abcdef', 4)).toBe('abc…')
    expect(truncate('hi', 10)).toBe('hi')
  })

  it('compacts whitespace', () => {
    expect(compactWhitespace('  hello   there ')).toBe('hello there')
  })
})
