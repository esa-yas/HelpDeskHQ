import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'
import { BulkActionBar } from '../components/BulkActionBar'
import { EmptyState } from '../components/EmptyState'
import { Spinner } from '../components/Spinner'
import { PageHeader } from '../components/PageHeader'
import { PriorityBadge } from '../components/PriorityBadge'
import { RoleGate } from '../components/RoleGate'
import { ChannelBadge } from '../components/ChannelBadge'
import { RelativeTime } from '../components/RelativeTime'
import { StatusBadge } from '../components/StatusBadge'
import { TicketFiltersBar } from '../components/TicketFilters'
import { TicketSlideOver } from '../components/TicketSlideOver'
import { useStore } from '../store/StoreContext'
import type { Ticket, TicketFilters } from '../types'
import type { TicketSort } from '../utils/sortTickets'
import { sortTickets } from '../utils/sortTickets'
import { csvFilename, downloadCsv, toCsv } from '../utils/csv'
import { formatDate } from '../utils/format'
import { pluralize } from '../utils/pluralize'
import { filterTickets } from '../utils/filters'
import { canMutate } from '../utils/roles'

const emptyFilters: TicketFilters = {
  query: '',
  status: 'all',
  priority: 'all',
  assigneeId: 'all',
  channel: 'all',
}

export function TicketsPage() {
  const { user } = useAuth()
  const { tickets, customers, users, createTicket, updateTicket, bulkUpdateTickets } = useStore()
  const [filters, setFilters] = useState<TicketFilters>(emptyFilters)
  const [selected, setSelected] = useState<string[]>([])
  const [panel, setPanel] = useState<Ticket | null | 'new'>(null)
  const [loading] = useState(false)
  const [sort, setSort] = useState<TicketSort>('updated')

  const agents = users.filter((u) => u.role !== 'viewer')
  const customersById = Object.fromEntries(customers.map((c) => [c.id, c]))
  const usersById = Object.fromEntries(users.map((u) => [u.id, u]))

  const visible = useMemo(
    () => sortTickets(filterTickets(tickets, filters, customersById, usersById), sort),
    [tickets, filters, customersById, usersById, sort],
  )

  function toggleAll(checked: boolean) {
    setSelected(checked ? visible.map((t) => t.id) : [])
  }

  function toggleOne(id: string, checked: boolean) {
    setSelected((curr) => (checked ? [...curr, id] : curr.filter((x) => x !== id)))
  }

  function exportCsv() {
    const rows = visible.map((ticket) => ({
      number: ticket.number,
      subject: ticket.subject,
      status: ticket.status,
      priority: ticket.priority,
      customer: customersById[ticket.customerId]?.company ?? '',
      assignee: ticket.assigneeId ? usersById[ticket.assigneeId]?.name ?? '' : '',
      channel: ticket.channel ?? '',
      createdAt: ticket.createdAt,
    }))
    downloadCsv(csvFilename('tickets'), toCsv(rows))
  }

  return (
    <div>
      <PageHeader
        title="Tickets"
        subtitle={`${pluralize(visible.length, 'ticket')} in this view`}
        actions={
          <>
            <button
              type="button"
              onClick={exportCsv}
              className="rounded-md border border-slate-200 bg-white px-3 py-2 text-sm font-medium dark:border-slate-700 dark:bg-slate-900"
            >
              Export view
            </button>
            <RoleGate allow="mutate">
              <button
                type="button"
                onClick={() => setPanel('new')}
                className="rounded-md bg-brand-700 px-3 py-2 text-sm font-medium text-white"
              >
                New ticket
              </button>
            </RoleGate>
          </>
        }
      />

      <TicketFiltersBar filters={filters} onChange={setFilters} agents={agents} sort={sort} onSort={setSort} />

      {canMutate(user) ? (
        <BulkActionBar
          count={selected.length}
          agents={agents}
          onAssign={(assigneeId) => {
            if (user) bulkUpdateTickets(selected, { assigneeId }, user.id)
            setSelected([])
          }}
          onCloseTickets={() => {
            if (user) bulkUpdateTickets(selected, { status: 'closed' }, user.id)
            setSelected([])
          }}
          onClear={() => setSelected([])}
        />
      ) : null}

      {loading ? (
        <Spinner label="Loading tickets" />
      ) : visible.length === 0 ? (
        <EmptyState title="No tickets match" body="Clear filters or create a ticket to get this view moving." />
      ) : (
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500 dark:bg-slate-800/70">
              <tr>
                {canMutate(user) ? (
                  <th className="w-10 px-3 py-2">
                    <input
                      type="checkbox"
                      aria-label="Select all tickets"
                      checked={selected.length > 0 && selected.length === visible.length}
                      onChange={(e) => toggleAll(e.target.checked)}
                    />
                  </th>
                ) : null}
                <th className="px-3 py-2 font-medium">Ticket</th>
                <th className="px-3 py-2 font-medium">Customer</th>
                <th className="px-3 py-2 font-medium">Status</th>
                <th className="px-3 py-2 font-medium">Priority</th>
                <th className="px-3 py-2 font-medium">Channel</th>
                <th className="px-3 py-2 font-medium">Assignee</th>
                <th className="px-3 py-2 font-medium">Updated</th>
                <th className="px-3 py-2 font-medium" />
              </tr>
            </thead>
            <tbody>
              {visible.map((ticket) => (
                <tr key={ticket.id} className="border-t border-slate-100 dark:border-slate-800">
                  {canMutate(user) ? (
                    <td className="px-3 py-2">
                      <input
                        type="checkbox"
                        aria-label={`Select ${ticket.number}`}
                        checked={selected.includes(ticket.id)}
                        onChange={(e) => toggleOne(ticket.id, e.target.checked)}
                      />
                    </td>
                  ) : null}
                  <td className="px-3 py-2">
                    <Link to={`/tickets/${ticket.id}`} className="font-medium text-brand-700 hover:underline">
                      {ticket.number}
                    </Link>
                    <div className="truncate-2 text-slate-500">{ticket.subject}</div>
                  </td>
                  <td className="px-3 py-2">
                    <div>{customersById[ticket.customerId]?.company}</div>
                    <div className="text-xs text-slate-400">{customersById[ticket.customerId]?.name}</div>
                  </td>
                  <td className="px-3 py-2">
                    <StatusBadge status={ticket.status} />
                  </td>
                  <td className="px-3 py-2">
                    <PriorityBadge priority={ticket.priority} />
                  </td>
                  <td className="px-3 py-2">
                    <ChannelBadge channel={ticket.channel} />
                  </td>
                  <td className="px-3 py-2">{ticket.assigneeId ? usersById[ticket.assigneeId]?.name : 'Unassigned'}</td>
                  <td className="px-3 py-2 text-slate-500">
                    <RelativeTime iso={ticket.updatedAt} />
                  </td>
                  <td className="px-3 py-2 text-right">
                    <RoleGate allow="mutate">
                      <button
                        type="button"
                        onClick={() => setPanel(ticket)}
                        className="text-xs font-medium text-slate-500 hover:text-brand-700"
                      >
                        Edit
                      </button>
                    </RoleGate>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {panel !== null ? (
        <TicketSlideOver
          ticket={panel === 'new' ? null : panel}
          customers={customers}
          agents={agents}
          onClose={() => setPanel(null)}
          onSave={async (values) => {
            if (!user) return
            if (panel === 'new') {
              await createTicket(
                {
                  subject: values.subject,
                  description: values.description,
                  status: values.status,
                  priority: values.priority,
                  customerId: values.customerId,
                  assigneeId: values.assigneeId || null,
                  channel: values.channel,
                },
                user.id,
              )
            } else {
              await updateTicket(
                panel.id,
                {
                  subject: values.subject,
                  description: values.description,
                  status: values.status,
                  priority: values.priority,
                  customerId: values.customerId,
                  assigneeId: values.assigneeId || null,
                  channel: values.channel,
                },
                user.id,
              )
            }
          }}
        />
      ) : null}
    </div>
  )
}
