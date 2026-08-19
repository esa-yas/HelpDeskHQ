import { describe, expect, it } from 'vitest'
import type { Ticket } from '../types'
import { sortTickets } from './sortTickets'

const tickets: Ticket[] = [
  {
    id: 'a',
    number: 'TCK-1',
    subject: 'A',
    description: '',
    status: 'open',
    priority: 'low',
    customerId: 'c',
    assigneeId: null,
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-01-03T00:00:00.000Z',
  },
  {
    id: 'b',
    number: 'TCK-2',
    subject: 'B',
    description: '',
    status: 'open',
    priority: 'urgent',
    customerId: 'c',
    assigneeId: null,
    createdAt: '2026-01-02T00:00:00.000Z',
    updatedAt: '2026-01-02T00:00:00.000Z',
  },
]

describe('sortTickets', () => {
  it('sorts by priority', () => {
    expect(sortTickets(tickets, 'priority').map((t) => t.id)).toEqual(['b', 'a'])
  })

  it('sorts by created date', () => {
    expect(sortTickets(tickets, 'created').map((t) => t.id)).toEqual(['b', 'a'])
  })
})
