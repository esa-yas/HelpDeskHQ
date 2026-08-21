import type { Ticket, TicketFilters, User } from '../types'

export function filterTickets(
  tickets: Ticket[],
  filters: TicketFilters,
  customersById: Record<string, { name: string; company: string }>,
  usersById: Record<string, User>,
): Ticket[] {
  const q = filters.query.trim().toLowerCase()
  return tickets.filter((ticket) => {
    if (filters.status !== 'all' && ticket.status !== filters.status) return false
    if (filters.priority !== 'all' && ticket.priority !== filters.priority) return false
    if (filters.channel && filters.channel !== 'all' && ticket.channel !== filters.channel) return false
    if (filters.assigneeId === 'unassigned' && ticket.assigneeId) return false
    if (
      filters.assigneeId !== 'all' &&
      filters.assigneeId !== 'unassigned' &&
      ticket.assigneeId !== filters.assigneeId
    ) {
      return false
    }
    if (!q) return true
    const customer = customersById[ticket.customerId]
    const assignee = ticket.assigneeId ? usersById[ticket.assigneeId] : undefined
    const haystack = [
      ticket.number,
      ticket.subject,
      ticket.description,
      customer?.name,
      customer?.company,
      assignee?.name,
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase()
    return haystack.includes(q)
  })
}
