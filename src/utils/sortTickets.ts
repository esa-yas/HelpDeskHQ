import type { Ticket } from '../types'
import { priorityRank } from './priority'

export type TicketSort = 'updated' | 'created' | 'priority' | 'number'

export function sortTickets(tickets: Ticket[], sort: TicketSort): Ticket[] {
  const copy = [...tickets]
  copy.sort((a, b) => {
    if (sort === 'priority') return priorityRank(b.priority) - priorityRank(a.priority)
    if (sort === 'created') return b.createdAt.localeCompare(a.createdAt)
    if (sort === 'number') return b.number.localeCompare(a.number)
    return b.updatedAt.localeCompare(a.updatedAt)
  })
  return copy
}
