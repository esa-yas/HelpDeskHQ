import type { TicketChannel } from '../types'

export const TICKET_CHANNELS: TicketChannel[] = ['email', 'chat', 'phone', 'portal']

export function channelLabel(channel: TicketChannel): string {
  if (channel === 'email') return 'Email'
  if (channel === 'chat') return 'Chat'
  if (channel === 'phone') return 'Phone'
  return 'Portal'
}
