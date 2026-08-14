import type { TicketPriority } from '../types'

export const TICKET_PRIORITIES: TicketPriority[] = ['low', 'medium', 'high', 'urgent']

export function priorityRank(priority: TicketPriority): number {
  if (priority === 'low') return 1
  if (priority === 'medium') return 2
  if (priority === 'high') return 3
  return 4
}

export function priorityLabel(priority: TicketPriority): string {
  if (priority === 'urgent') return 'Urgent'
  if (priority === 'high') return 'High'
  if (priority === 'medium') return 'Medium'
  return 'Low'
}
