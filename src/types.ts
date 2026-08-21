export type Role = 'admin' | 'agent' | 'viewer'

export type TicketStatus = 'open' | 'pending' | 'resolved' | 'closed'
export type TicketPriority = 'low' | 'medium' | 'high' | 'urgent'
export type TicketChannel = 'email' | 'chat' | 'phone' | 'portal'

export type ThemeMode = 'light' | 'dark'

export interface NotificationPrefs {
  email: boolean
  desktop: boolean
  ticketAssigned: boolean
  dailyDigest: boolean
  slack?: boolean
}

export interface User {
  id: string
  name: string
  email: string
  role: Role
  password: string
  title: string
  theme: ThemeMode
  timezone?: string
  notificationPrefs: NotificationPrefs
}

export interface Customer {
  id: string
  name: string
  email: string
  company: string
  phone: string
  notes: string
  industry?: string
  plan?: string
  createdAt: string
}

export interface Ticket {
  id: string
  number: string
  subject: string
  description: string
  status: TicketStatus
  priority: TicketPriority
  customerId: string
  assigneeId: string | null
  channel?: TicketChannel
  tags?: string[]
  dueAt?: string | null
  createdAt: string
  updatedAt: string
}

export interface Comment {
  id: string
  ticketId: string
  authorId: string
  body: string
  internal?: boolean
  createdAt: string
}

export interface TimelineEvent {
  id: string
  ticketId: string
  actorId: string
  type: 'created' | 'status_change' | 'assigned' | 'comment'
  message: string
  createdAt: string
}

export interface Activity {
  id: string
  actorId: string
  message: string
  createdAt: string
}

export interface TicketFilters {
  query: string
  status: TicketStatus | 'all'
  priority: TicketPriority | 'all'
  assigneeId: string | 'all' | 'unassigned'
  channel?: TicketChannel | 'all'
}

export interface Database {
  users: User[]
  customers: Customer[]
  tickets: Ticket[]
  comments: Comment[]
  events: TimelineEvent[]
  activities: Activity[]
}
