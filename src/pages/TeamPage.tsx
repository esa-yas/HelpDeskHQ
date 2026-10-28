import { useState } from 'react'
import { AgentForm } from '../components/AgentForm'
import { Avatar } from '../components/Avatar'
import { PageHeader } from '../components/PageHeader'
import { useStore } from '../store/StoreContext'
import type { User } from '../types'
import { roleLabel } from '../utils/roles'

export function TeamPage() {
  const { users, tickets, createUser, updateUser, deleteUser } = useStore()
  const [editing, setEditing] = useState<User | null | 'new'>(null)
  const [error, setError] = useState('')

  return (
    <div>
      <PageHeader
        title="Team"
        subtitle="Invite agents, change roles, and watch open load"
        actions={
          <button
            type="button"
            onClick={() => setEditing('new')}
            className="rounded-md bg-brand-700 px-3 py-2 text-sm font-medium text-white"
          >
            Add teammate
          </button>
        }
      />
      {error ? <p className="mb-3 text-sm text-rose-600">{error}</p> : null}
      {editing ? (
        <div className="mb-6 max-w-lg">
          <AgentForm
            agent={editing === 'new' ? null : editing}
            onCancel={() => setEditing(null)}
            onSave={async (values) => {
              try {
                setError('')
                if (editing === 'new') await createUser(values)
                else await updateUser(editing.id, values)
                setEditing(null)
              } catch {
                setError('Could not save teammate')
              }
            }}
          />
        </div>
      ) : null}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500 dark:bg-slate-800/70">
            <tr>
              <th className="px-3 py-2 font-medium">Teammate</th>
              <th className="px-3 py-2 font-medium">Role</th>
              <th className="px-3 py-2 font-medium">Open assigned</th>
              <th className="px-3 py-2 font-medium">Timezone</th>
              <th className="px-3 py-2 font-medium" />
            </tr>
          </thead>
          <tbody>
            {users.map((member) => {
              const openAssigned = tickets.filter(
                (t) => t.assigneeId === member.id && (t.status === 'open' || t.status === 'pending'),
              ).length
              return (
                <tr key={member.id} className="border-t border-slate-100 dark:border-slate-800">
                  <td className="px-3 py-2">
                    <div className="flex items-center gap-2">
                      <Avatar name={member.name} />
                      <div>
                        <div className="font-medium">{member.name}</div>
                        <div className="text-xs text-slate-400">{member.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-3 py-2">
                    {roleLabel(member.role)}
                    <div className="text-xs text-slate-400">{member.title}</div>
                  </td>
                  <td className="px-3 py-2">{openAssigned}</td>
                  <td className="px-3 py-2 text-xs text-slate-500">{member.timezone ?? '—'}</td>
                  <td className="px-3 py-2 text-right">
                    <button
                      type="button"
                      onClick={() => setEditing(member)}
                      className="mr-3 text-xs font-medium text-slate-500 hover:text-brand-700"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteUser(member.id)}
                      className="text-xs font-medium text-rose-600"
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
