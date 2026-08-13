import type { TicketStatus } from '../types'

export const TICKET_STATUSES: TicketStatus[] = ['open', 'pending', 'resolved', 'closed']

export function statusLabel(status: TicketStatus): string {
  if (status === 'open') return 'Open'
  if (status === 'pending') return 'Pending'
  if (status === 'resolved') return 'Resolved'
  return 'Closed'
}

export function isOpenStatus(status: TicketStatus): boolean {
  return status === 'open' || status === 'pending'
}

export function isDoneStatus(status: TicketStatus): boolean {
  return status === 'resolved' || status === 'closed'
}
