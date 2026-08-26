import type {
  Activity,
  Comment,
  Customer,
  Database,
  Ticket,
  TicketPriority,
  TicketStatus,
  TimelineEvent,
  User,
} from '../types'
import { delay } from './delay'
import { createSeed } from './seed'
import { storage } from './storage'

const STORAGE_KEY = 'helpdeskhq.db'

let db: Database = createSeed()
const listeners = new Set<() => void>()

function persist() {
  storage.setItem(STORAGE_KEY, JSON.stringify(db))
}

function notify() {
  persist()
  listeners.forEach((fn) => fn())
}

function load() {
  try {
    const raw = storage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as Database
      if (parsed?.users?.length && parsed?.tickets?.length) {
        db = parsed
        return
      }
    }
  } catch {
    // fall through to seed
  }
  db = createSeed()
  persist()
}

load()

function uid(prefix: string) {
  return `${prefix}-${Math.random().toString(36).slice(2, 8)}${Date.now().toString(36).slice(-4)}`
}

function now() {
  return new Date().toISOString()
}

function snapshot(): Database {
  return {
    users: db.users.map((u) => ({ ...u, notificationPrefs: { ...u.notificationPrefs } })),
    customers: db.customers.map((c) => ({ ...c })),
    tickets: db.tickets.map((t) => ({ ...t })),
    comments: db.comments.map((c) => ({ ...c })),
    events: db.events.map((e) => ({ ...e })),
    activities: db.activities.map((a) => ({ ...a })),
  }
}

export function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export function getSnapshot(): Database {
  return snapshot()
}

export function resetStore() {
  db = createSeed()
  persist()
  listeners.forEach((fn) => fn())
}

function pushActivity(actorId: string, message: string) {
  const activity: Activity = { id: uid('act'), actorId, message, createdAt: now() }
  db.activities.unshift(activity)
}

function pushEvent(ticketId: string, actorId: string, type: TimelineEvent['type'], message: string) {
  const event: TimelineEvent = {
    id: uid('evt'),
    ticketId,
    actorId,
    type,
    message,
    createdAt: now(),
  }
  db.events.push(event)
}

export async function authenticate(email: string, password: string): Promise<User | null> {
  await delay()
  const user = db.users.find(
    (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password,
  )
  return user ? { ...user } : null
}

export async function getUser(id: string): Promise<User | undefined> {
  await delay(80)
  const user = db.users.find((u) => u.id === id)
  return user ? { ...user } : undefined
}

export async function listUsers(): Promise<User[]> {
  await delay()
  return snapshot().users
}

export async function createUser(input: Omit<User, 'id'>): Promise<User> {
  await delay()
  const user: User = { ...input, id: uid('usr') }
  db.users.push(user)
  notify()
  return { ...user }
}

export async function updateUser(id: string, patch: Partial<User>): Promise<User> {
  await delay()
  const idx = db.users.findIndex((u) => u.id === id)
  if (idx < 0) throw new Error('User not found')
  db.users[idx] = { ...db.users[idx], ...patch, id }
  notify()
  return { ...db.users[idx] }
}

export async function deleteUser(id: string): Promise<void> {
  await delay()
  db.users = db.users.filter((u) => u.id !== id)
  db.tickets = db.tickets.map((t) => (t.assigneeId === id ? { ...t, assigneeId: null } : t))
  notify()
}

export async function listCustomers(): Promise<Customer[]> {
  await delay()
  return snapshot().customers
}

export async function createCustomer(input: Omit<Customer, 'id' | 'createdAt'>): Promise<Customer> {
  await delay()
  const customer: Customer = { ...input, id: uid('cus'), createdAt: now() }
  db.customers.unshift(customer)
  notify()
  return { ...customer }
}

export async function updateCustomer(id: string, patch: Partial<Customer>): Promise<Customer> {
  await delay()
  const idx = db.customers.findIndex((c) => c.id === id)
  if (idx < 0) throw new Error('Customer not found')
  db.customers[idx] = { ...db.customers[idx], ...patch, id }
  notify()
  return { ...db.customers[idx] }
}

export async function deleteCustomer(id: string): Promise<void> {
  await delay()
  db.customers = db.customers.filter((c) => c.id !== id)
  db.tickets = db.tickets.filter((t) => t.customerId !== id)
  db.comments = db.comments.filter((c) => db.tickets.some((t) => t.id === c.ticketId))
  db.events = db.events.filter((e) => db.tickets.some((t) => t.id === e.ticketId))
  notify()
}

export async function listTickets(): Promise<Ticket[]> {
  await delay()
  return snapshot().tickets
}

export async function getTicket(id: string): Promise<Ticket | undefined> {
  await delay()
  const ticket = db.tickets.find((t) => t.id === id)
  return ticket ? { ...ticket } : undefined
}

function nextNumber() {
  const nums = db.tickets.map((t) => Number(t.number.replace('TCK-', ''))).filter((n) => !Number.isNaN(n))
  const max = nums.length ? Math.max(...nums) : 1000
  return `TCK-${max + 1}`
}

export async function createTicket(
  input: Omit<Ticket, 'id' | 'number' | 'createdAt' | 'updatedAt'>,
  actorId: string,
): Promise<Ticket> {
  await delay()
  const createdAt = now()
  const ticket: Ticket = {
    ...input,
    id: uid('tck'),
    number: nextNumber(),
    channel: input.channel ?? 'portal',
    tags: input.tags ?? [],
    createdAt,
    updatedAt: createdAt,
  }
  db.tickets.unshift(ticket)
  pushEvent(ticket.id, actorId, 'created', 'Ticket created')
  if (ticket.assigneeId) {
    const assignee = db.users.find((u) => u.id === ticket.assigneeId)
    pushEvent(ticket.id, actorId, 'assigned', `Assigned to ${assignee?.name ?? 'an agent'}`)
  }
  pushActivity(actorId, `Created ${ticket.number} · ${ticket.subject}`)
  notify()
  return { ...ticket }
}

export async function updateTicket(
  id: string,
  patch: Partial<Pick<Ticket, 'subject' | 'description' | 'status' | 'priority' | 'customerId' | 'assigneeId' | 'channel' | 'tags' | 'dueAt'>>,
  actorId: string,
): Promise<Ticket> {
  await delay()
  const idx = db.tickets.findIndex((t) => t.id === id)
  if (idx < 0) throw new Error('Ticket not found')
  const prev = db.tickets[idx]
  const next: Ticket = { ...prev, ...patch, id, updatedAt: now() }
  db.tickets[idx] = next

  if (patch.status && patch.status !== prev.status) {
    const label = patch.status.charAt(0).toUpperCase() + patch.status.slice(1)
    pushEvent(id, actorId, 'status_change', `Status changed to ${label}`)
    pushActivity(actorId, `${patch.status === 'closed' ? 'Closed' : patch.status === 'resolved' ? 'Resolved' : 'Updated'} ${next.number}`)
  }
  if (patch.assigneeId !== undefined && patch.assigneeId !== prev.assigneeId) {
    const assignee = db.users.find((u) => u.id === patch.assigneeId)
    pushEvent(id, actorId, 'assigned', patch.assigneeId ? `Assigned to ${assignee?.name ?? 'an agent'}` : 'Unassigned')
    pushActivity(actorId, patch.assigneeId ? `Assigned ${next.number} to ${assignee?.name}` : `Unassigned ${next.number}`)
  }
  notify()
  return { ...next }
}

export async function bulkUpdateTickets(
  ids: string[],
  patch: { status?: TicketStatus; assigneeId?: string | null },
  actorId: string,
): Promise<void> {
  await delay(280)
  ids.forEach((id) => {
    const idx = db.tickets.findIndex((t) => t.id === id)
    if (idx < 0) return
    const prev = db.tickets[idx]
    const next: Ticket = { ...prev, ...patch, id, updatedAt: now() }
    db.tickets[idx] = next
    if (patch.status && patch.status !== prev.status) {
      const label = patch.status.charAt(0).toUpperCase() + patch.status.slice(1)
      pushEvent(id, actorId, 'status_change', `Status changed to ${label}`)
    }
    if (patch.assigneeId !== undefined && patch.assigneeId !== prev.assigneeId) {
      const assignee = db.users.find((u) => u.id === patch.assigneeId)
      pushEvent(id, actorId, 'assigned', patch.assigneeId ? `Assigned to ${assignee?.name ?? 'an agent'}` : 'Unassigned')
    }
  })
  if (patch.status === 'closed') {
    pushActivity(actorId, `Closed ${ids.length} ticket${ids.length === 1 ? '' : 's'}`)
  } else if (patch.assigneeId) {
    const assignee = db.users.find((u) => u.id === patch.assigneeId)
    pushActivity(actorId, `Assigned ${ids.length} ticket${ids.length === 1 ? '' : 's'} to ${assignee?.name ?? 'an agent'}`)
  }
  notify()
}

export async function listComments(ticketId: string): Promise<Comment[]> {
  await delay()
  return db.comments.filter((c) => c.ticketId === ticketId).map((c) => ({ ...c }))
}

export async function addComment(ticketId: string, authorId: string, body: string): Promise<Comment> {
  await delay()
  const comment: Comment = {
    id: uid('cmt'),
    ticketId,
    authorId,
    body,
    createdAt: now(),
  }
  db.comments.push(comment)
  const ticket = db.tickets.find((t) => t.id === ticketId)
  if (ticket) ticket.updatedAt = now()
  pushEvent(ticketId, authorId, 'comment', 'Added a comment')
  pushActivity(authorId, `Commented on ${ticket?.number ?? 'a ticket'}`)
  notify()
  return { ...comment }
}

export async function listEvents(ticketId: string): Promise<TimelineEvent[]> {
  await delay(120)
  return db.events.filter((e) => e.ticketId === ticketId).map((e) => ({ ...e }))
}

export async function listActivities(): Promise<Activity[]> {
  await delay()
  return snapshot().activities
}

export type { TicketPriority, TicketStatus }
