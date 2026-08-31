import { Link, useNavigate, useParams } from 'react-router-dom'
import { PriorityBadge } from '../components/PriorityBadge'
import { StatusBadge } from '../components/StatusBadge'
import { useStore } from '../store/StoreContext'
import { formatDate } from '../utils/format'
import { formatPhone } from '../utils/phone'

export function CustomerDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { customers, tickets, users } = useStore()
  const customer = customers.find((c) => c.id === id)
  const linked = tickets.filter((t) => t.customerId === id)
  const usersById = Object.fromEntries(users.map((u) => [u.id, u]))

  if (!customer) {
    return (
      <div>
        <p className="text-sm text-slate-500">Contact not found.</p>
        <button type="button" className="mt-2 text-sm text-brand-700" onClick={() => navigate('/customers')}>
          Back
        </button>
      </div>
    )
  }

  return (
    <div>
      <button type="button" onClick={() => navigate('/customers')} className="mb-3 text-sm text-slate-500">
        ← Customers
      </button>
      <h1 className="text-xl font-semibold text-slate-900 dark:text-white">{customer.name}</h1>
      <p className="text-sm text-slate-500">{customer.company}</p>
      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-4 text-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="text-xs text-slate-400">Email</div>
          <div>{customer.email}</div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 text-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="text-xs text-slate-400">Phone</div>
          <div>{customer.phone ? formatPhone(customer.phone) : '—'}</div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 text-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="text-xs text-slate-400">Open tickets</div>
          <div>{linked.filter((t) => t.status === 'open' || t.status === 'pending').length}</div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 text-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="text-xs text-slate-400">Industry</div>
          <div>{customer.industry || '—'}</div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 text-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="text-xs text-slate-400">Plan</div>
          <div>{customer.plan || '—'}</div>
        </div>
      </div>
      {customer.notes ? (
        <p className="mt-4 rounded-xl border border-slate-200 bg-white p-4 text-sm dark:border-slate-800 dark:bg-slate-900">
          {customer.notes}
        </p>
      ) : null}
      <h2 className="mb-3 mt-8 text-sm font-semibold">Linked tickets</h2>
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500 dark:bg-slate-800/70">
            <tr>
              <th className="px-3 py-2 font-medium">Ticket</th>
              <th className="px-3 py-2 font-medium">Status</th>
              <th className="px-3 py-2 font-medium">Priority</th>
              <th className="px-3 py-2 font-medium">Assignee</th>
              <th className="px-3 py-2 font-medium">Updated</th>
            </tr>
          </thead>
          <tbody>
            {linked.map((ticket) => (
              <tr key={ticket.id} className="border-t border-slate-100 dark:border-slate-800">
                <td className="px-3 py-2">
                  <Link to={`/tickets/${ticket.id}`} className="font-medium text-brand-700 hover:underline">
                    {ticket.number}
                  </Link>
                  <div className="text-slate-500">{ticket.subject}</div>
                </td>
                <td className="px-3 py-2">
                  <StatusBadge status={ticket.status} />
                </td>
                <td className="px-3 py-2">
                  <PriorityBadge priority={ticket.priority} />
                </td>
                <td className="px-3 py-2">{ticket.assigneeId ? usersById[ticket.assigneeId]?.name : 'Unassigned'}</td>
                <td className="px-3 py-2 text-slate-500">{formatDate(ticket.updatedAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
