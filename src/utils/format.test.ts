import { describe, expect, it } from 'vitest'
import { initials, formatTime } from './format'
import { dayKey, inLastDays, lastNDays } from './dates'
import { canManageTeam, canMutate, isAdmin, isAgent, isViewer, roleLabel } from './roles'

describe('format helpers', () => {
  it('builds initials from a full name', () => {
    expect(initials('Maya Chen')).toBe('MC')
    expect(initials('Priya')).toBe('P')
  })

  it('formats a time of day', () => {
    const label = formatTime('2026-08-17T15:04:00.000Z')
    expect(label.length).toBeGreaterThan(3)
  })
})

describe('dates', () => {
  it('returns seven day buckets', () => {
    expect(lastNDays(7)).toHaveLength(7)
    expect(lastNDays(7)[6].key).toBe(dayKey(new Date().toISOString()))
  })

  it('detects timestamps in the last n days', () => {
    expect(inLastDays(new Date().toISOString(), 1)).toBe(true)
    expect(inLastDays('2019-01-01T00:00:00.000Z', 7)).toBe(false)
  })
})

describe('roles', () => {
  const admin = { role: 'admin' } as const
  it('gates write access and team management', () => {
    expect(canMutate({ role: 'agent' } as never)).toBe(true)
    expect(canMutate({ role: 'viewer' } as never)).toBe(false)
    expect(canManageTeam({ role: 'admin' } as never)).toBe(true)
    expect(canManageTeam({ role: 'agent' } as never)).toBe(false)
    expect(roleLabel(admin.role)).toBe('Admin')
    expect(isAdmin({ role: 'admin' } as never)).toBe(true)
    expect(isAgent({ role: 'agent' } as never)).toBe(true)
    expect(isViewer({ role: 'viewer' } as never)).toBe(true)
  })
})
