import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { Activity, Comment, Customer, Ticket, TimelineEvent, User } from '../types'
import * as api from '../mock/store'

interface StoreContextValue {
  ready: boolean
  users: User[]
  customers: Customer[]
  tickets: Ticket[]
  activities: Activity[]
  refresh: () => void
  createTicket: typeof api.createTicket
  updateTicket: typeof api.updateTicket
  bulkUpdateTickets: typeof api.bulkUpdateTickets
  createCustomer: typeof api.createCustomer
  updateCustomer: typeof api.updateCustomer
  deleteCustomer: typeof api.deleteCustomer
  createUser: typeof api.createUser
  updateUser: typeof api.updateUser
  deleteUser: typeof api.deleteUser
  addComment: typeof api.addComment
  listComments: typeof api.listComments
  listEvents: typeof api.listEvents
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined)

export function StoreProvider({ children }: { children: ReactNode }) {
  const [tick, setTick] = useState(0)
  const [ready, setReady] = useState(false)
  const [users, setUsers] = useState<User[]>([])
  const [customers, setCustomers] = useState<Customer[]>([])
  const [tickets, setTickets] = useState<Ticket[]>([])
  const [activities, setActivities] = useState<Activity[]>([])

  useEffect(() => {
    return api.subscribe(() => setTick((n) => n + 1))
  }, [])

  useEffect(() => {
    let cancelled = false
    Promise.all([api.listUsers(), api.listCustomers(), api.listTickets(), api.listActivities()]).then(
      ([nextUsers, nextCustomers, nextTickets, nextActivities]) => {
        if (cancelled) return
        setUsers(nextUsers)
        setCustomers(nextCustomers)
        setTickets(nextTickets)
        setActivities(nextActivities)
        setReady(true)
      },
    )
    return () => {
      cancelled = true
    }
  }, [tick])

  const value = useMemo<StoreContextValue>(
    () => ({
      ready,
      users,
      customers,
      tickets,
      activities,
      refresh: () => setTick((n) => n + 1),
      createTicket: api.createTicket,
      updateTicket: api.updateTicket,
      bulkUpdateTickets: api.bulkUpdateTickets,
      createCustomer: api.createCustomer,
      updateCustomer: api.updateCustomer,
      deleteCustomer: api.deleteCustomer,
      createUser: api.createUser,
      updateUser: api.updateUser,
      deleteUser: api.deleteUser,
      addComment: api.addComment,
      listComments: api.listComments,
      listEvents: api.listEvents,
    }),
    [ready, users, customers, tickets, activities],
  )

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used within StoreProvider')
  return ctx
}

export type { Comment, TimelineEvent }
