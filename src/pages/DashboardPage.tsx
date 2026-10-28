import { useMemo } from 'react'
import { useStore } from '../store/StoreContext'
import { ActivityTable } from '../components/ActivityTable'
import { KPICard } from '../components/KPICard'
import { PageHeader } from '../components/PageHeader'
import { StatusDonut } from '../components/StatusDonut'
import { TicketsBarChart } from '../components/TicketsBarChart'
import { dayKey, inLastDays, lastNDays } from '../utils/dates'
import { isOpenStatus } from '../utils/status'
import { ticketAgeHours } from '../utils/ticketAge'
import type { TicketStatus } from '../types'

export function DashboardPage() {
  const { tickets, activities, users } = useStore()

  const open = tickets.filter((t) => t.status === 'open').length
  const pending = tickets.filter((t) => t.status === 'pending').length
  const unassigned = tickets.filter((t) => !t.assigneeId && isOpenStatus(t.status)).length
  const urgent = tickets.filter((t) => t.priority === 'urgent' && isOpenStatus(t.status)).length
  const aging = tickets.filter((t) => isOpenStatus(t.status) && ticketAgeHours(t.createdAt) >= 48).length
  const resolvedWeek = tickets.filter((t) => t.status === 'resolved' && inLastDays(t.updatedAt, 7)).length

  const counts = useMemo(() => {
    const next: Record<TicketStatus, number> = { open: 0, pending: 0, resolved: 0, closed: 0 }
    tickets.forEach((t) => {
      next[t.status] += 1
    })
    return next
  }, [tickets])

  const points = lastNDays(7).map((day) => ({
    label: day.label,
    value: tickets.filter((t) => dayKey(t.createdAt) === day.key).length,
  }))

  return (
    <div>
      <PageHeader title="Dashboard" subtitle="Live queue health across open work" />
      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <KPICard label="Open" value={open} hint="Needs a first response or follow-up" />
        <KPICard label="Pending" value={pending} hint="Waiting on customer or vendor" />
        <KPICard label="Resolved this week" value={resolvedWeek} />
        <KPICard label="Unassigned" value={unassigned} hint="Sitting in the shared inbox" />
        <KPICard label="Urgent" value={urgent} hint="Open items that need a same-day look" />
        <KPICard label="Aging 48h+" value={aging} hint="Open tickets older than two days" />
      </div>
      <div className="mb-6 grid gap-4 lg:grid-cols-2">
        <StatusDonut counts={counts} />
        <TicketsBarChart points={points} />
      </div>
      <ActivityTable activities={activities} users={users} />
    </div>
  )
}
