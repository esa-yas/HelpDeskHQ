import type { TicketChannel, TicketFilters, User } from '../types'
import type { TicketSort } from '../utils/sortTickets'
import { SearchInput } from './SearchInput'

export function TicketFiltersBar({
  filters,
  onChange,
  agents,
  sort,
  onSort,
}: {
  filters: TicketFilters
  onChange: (next: TicketFilters) => void
  agents: User[]
  sort: TicketSort
  onSort: (sort: TicketSort) => void
}) {
  return (
    <div className="mb-4 flex flex-wrap items-end gap-3">
      <SearchInput
        label="Search tickets"
        value={filters.query}
        onChange={(query) => onChange({ ...filters, query })}
        placeholder="Search subject, customer, or ticket #"
      />
      <label className="block">
        <span className="mb-1 block text-xs font-medium text-slate-500">Status</span>
        <select
          value={filters.status}
          onChange={(e) => onChange({ ...filters, status: e.target.value as TicketFilters['status'] })}
          className="rounded-md border border-slate-200 bg-white px-2.5 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
        >
          <option value="all">All statuses</option>
          <option value="open">Open</option>
          <option value="pending">Pending</option>
          <option value="resolved">Resolved</option>
          <option value="closed">Closed</option>
        </select>
      </label>
      <label className="block">
        <span className="mb-1 block text-xs font-medium text-slate-500">Priority</span>
        <select
          value={filters.priority}
          onChange={(e) => onChange({ ...filters, priority: e.target.value as TicketFilters['priority'] })}
          className="rounded-md border border-slate-200 bg-white px-2.5 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
        >
          <option value="all">All priorities</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
          <option value="urgent">Urgent</option>
        </select>
      </label>
      <label className="block">
        <span className="mb-1 block text-xs font-medium text-slate-500">Assignee</span>
        <select
          value={filters.assigneeId}
          onChange={(e) => onChange({ ...filters, assigneeId: e.target.value as TicketFilters['assigneeId'] })}
          className="rounded-md border border-slate-200 bg-white px-2.5 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
        >
          <option value="all">Anyone</option>
          <option value="unassigned">Unassigned</option>
          {agents.map((agent) => (
            <option key={agent.id} value={agent.id}>
              {agent.name}
            </option>
          ))}
        </select>
      </label>
      <label className="block">
        <span className="mb-1 block text-xs font-medium text-slate-500">Channel</span>
        <select
          value={filters.channel ?? 'all'}
          onChange={(e) => onChange({ ...filters, channel: e.target.value as TicketChannel | 'all' })}
          className="rounded-md border border-slate-200 bg-white px-2.5 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
        >
          <option value="all">All channels</option>
          <option value="email">Email</option>
          <option value="chat">Chat</option>
          <option value="phone">Phone</option>
          <option value="portal">Portal</option>
        </select>
      </label>
      <label className="block">
        <span className="mb-1 block text-xs font-medium text-slate-500">Sort</span>
        <select
          value={sort}
          onChange={(e) => onSort(e.target.value as TicketSort)}
          className="rounded-md border border-slate-200 bg-white px-2.5 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
        >
          <option value="updated">Recently updated</option>
          <option value="created">Newest</option>
          <option value="priority">Priority</option>
          <option value="number">Ticket #</option>
        </select>
      </label>
    </div>
  )
}

