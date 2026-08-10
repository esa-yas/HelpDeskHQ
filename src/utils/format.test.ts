import { describe, expect, it } from 'vitest'
import { initials } from './format'
import { dayKey, lastNDays } from './dates'
import { canManageTeam, canMutate, roleLabel } from './roles'

describe('format helpers', () => {
  it('builds initials from a full name', () => {
    expect(initials('Maya Chen')).toBe('MC')
    expect(initials('Priya')).toBe('P')
  })
})

describe('dates', () => {
  it('returns seven day buckets', () => {
    expect(lastNDays(7)).toHaveLength(7)
    expect(lastNDays(7)[6].key).toBe(dayKey(new Date().toISOString()))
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
  })
})
