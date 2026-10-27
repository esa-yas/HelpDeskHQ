import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CustomerForm } from '../components/CustomerForm'
import { EmptyState } from '../components/EmptyState'
import { PageHeader } from '../components/PageHeader'
import { RoleGate } from '../components/RoleGate'
import { SearchInput } from '../components/SearchInput'
import { useAuth } from '../auth/AuthContext'
import { useStore } from '../store/StoreContext'
import type { Customer } from '../types'
import { formatDate } from '../utils/format'
import { formatPhone } from '../utils/phone'
import { ConfirmDialog } from '../components/ConfirmDialog'
import { canMutate } from '../utils/roles'

export function CustomersPage() {
  const { user } = useAuth()
  const { customers, tickets, createCustomer, updateCustomer, deleteCustomer } = useStore()
  const [query, setQuery] = useState('')
  const [editing, setEditing] = useState<Customer | null | 'new'>(null)
  const [pendingDelete, setPendingDelete] = useState<Customer | null>(null)

  const visible = customers.filter((c) => {
    const q = query.toLowerCase()
    return (
      c.name.toLowerCase().includes(q) ||
      c.company.toLowerCase().includes(q) ||
      c.email.toLowerCase().includes(q)
    )
  })

  return (
    <div>
      <PageHeader
        title="Customers"
        subtitle="Companies and people linked to tickets"
        actions={
          <RoleGate allow="mutate">
            <button
              type="button"
              onClick={() => setEditing('new')}
              className="rounded-md bg-brand-700 px-3 py-2 text-sm font-medium text-white"
            >
              New contact
            </button>
          </RoleGate>
        }
      />
      <div className="mb-4 max-w-md">
        <SearchInput label="Search customers" value={query} onChange={setQuery} placeholder="Search name, company, email" />
      </div>
      {editing ? (
        <div className="mb-6 max-w-lg">
          <CustomerForm
            customer={editing === 'new' ? null : editing}
            onCancel={() => setEditing(null)}
            onSave={async (values) => {
              if (editing === 'new') await createCustomer(values)
              else await updateCustomer(editing.id, values)
              setEditing(null)
            }}
          />
        </div>
      ) : null}
      {visible.length === 0 ? (
        <EmptyState title="No contacts found" body="Add a contact so new tickets have somewhere to land." />
      ) : (
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500 dark:bg-slate-800/70">
              <tr>
                <th className="px-3 py-2 font-medium">Contact</th>
                <th className="px-3 py-2 font-medium">Company</th>
                <th className="px-3 py-2 font-medium">Tickets</th>
                <th className="px-3 py-2 font-medium">Added</th>
                <th className="px-3 py-2 font-medium" />
              </tr>
            </thead>
            <tbody>
              {visible.map((customer) => {
                const count = tickets.filter((t) => t.customerId === customer.id).length
                return (
                  <tr key={customer.id} className="border-t border-slate-100 dark:border-slate-800">
                    <td className="px-3 py-2">
                      <Link to={`/customers/${customer.id}`} className="font-medium text-brand-700 hover:underline">
                        {customer.name}
                      </Link>
                      <div className="text-xs text-slate-400">{customer.email}</div>
                    </td>
                    <td className="px-3 py-2">{customer.company}</td>
                    <td className="px-3 py-2">{count}</td>
                    <td className="px-3 py-2 text-slate-500">{formatDate(customer.createdAt)}</td>
                    <td className="px-3 py-2 text-right">
                      {canMutate(user) ? (
                        <>
                          <button
                            type="button"
                            onClick={() => setEditing(customer)}
                            className="mr-3 text-xs font-medium text-slate-500 hover:text-brand-700"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => setPendingDelete(customer)}
                            className="text-xs font-medium text-rose-600"
                          >
                            Delete
                          </button>
                        </>
                      ) : null}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
      {pendingDelete ? (
        <ConfirmDialog
          title="Delete contact"
          body={`Remove ${pendingDelete.name} and their tickets from the workspace?`}
          confirmLabel="Delete"
          onCancel={() => setPendingDelete(null)}
          onConfirm={() => {
            deleteCustomer(pendingDelete.id)
            setPendingDelete(null)
          }}
        />
      ) : null}
    </div>
  )
}

