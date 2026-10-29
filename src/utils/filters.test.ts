import { describe, expect, it } from 'vitest'
import { filterTickets } from './filters'
import type { Ticket, TicketFilters, User } from '../types'

const tickets: Ticket[] = [
  {
    id: '1',
    number: 'TCK-1',
    subject: 'Login loop',
    description: 'Okta bounce',
    status: 'open',
    priority: 'urgent',
    customerId: 'c1',
    assigneeId: 'u1',
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-01-01T00:00:00.000Z',
  },
  {
    id: '2',
    number: 'TCK-2',
    subject: 'CSV export',
    description: 'Fails on large files',
    status: 'pending',
    priority: 'medium',
    customerId: 'c2',
    assigneeId: null,
    createdAt: '2026-01-02T00:00:00.000Z',
    updatedAt: '2026-01-02T00:00:00.000Z',
  },
]

const customers = {
  c1: { name: 'Nina Patel', company: 'Vesper Payments' },
  c2: { name: 'Sam Okonkwo', company: 'Brightline Media' },
}

const users: Record<string, User> = {
  u1: {
    id: 'u1',
    name: 'Alex Rivera',
    email: 'alex@helpdeskhq.com',
    role: 'agent',
    password: 'x',
    title: 'Agent',
    theme: 'light',
    notificationPrefs: { email: true, desktop: false, ticketAssigned: true, dailyDigest: false },
  },
}

const base: TicketFilters = { query: '', status: 'all', priority: 'all', assigneeId: 'all' }

describe('filterTickets', () => {
  it('filters by search text across subject and company', () => {
    const result = filterTickets(tickets, { ...base, query: 'vesper' }, customers, users)
    expect(result.map((t) => t.id)).toEqual(['1'])
  })

  it('filters by status and unassigned', () => {
    const result = filterTickets(
      tickets,
      { ...base, status: 'pending', assigneeId: 'unassigned' },
      customers,
      users,
    )
    expect(result).toHaveLength(1)
    expect(result[0].id).toBe('2')
  })

  it('filters by assignee', () => {
    const result = filterTickets(tickets, { ...base, assigneeId: 'u1' }, customers, users)
    expect(result.map((t) => t.number)).toEqual(['TCK-1'])
  })

  it('filters by channel when set', () => {
    const withChannel = tickets.map((t, i) => ({ ...t, channel: i === 0 ? 'email' : 'chat' })) as typeof tickets
    const result = filterTickets(
      withChannel,
      { ...base, channel: 'email' },
      customers,
      users,
    )
    expect(result.map((t) => t.id)).toEqual(['1'])
  })
})
