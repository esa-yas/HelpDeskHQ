import { describe, expect, it } from 'vitest'
import { countBy, groupBy, unique } from './collections'

describe('collections', () => {
  it('dedupes values', () => {
    expect(unique(['a', 'a', 'b'])).toEqual(['a', 'b'])
  })

  it('counts by key', () => {
    expect(countBy(['open', 'open', 'closed'], (s) => s)).toEqual({ open: 2, closed: 1 })
  })

  it('groups by key', () => {
    const groups = groupBy(
      [
        { t: 'a', n: 1 },
        { t: 'b', n: 2 },
        { t: 'a', n: 3 },
      ],
      (x) => x.t,
    )
    expect(groups.a).toHaveLength(2)
    expect(groups.b).toHaveLength(1)
  })
})
