import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'
import { CommentThread } from '../components/CommentThread'
import { ChannelBadge } from '../components/ChannelBadge'
import { PriorityBadge } from '../components/PriorityBadge'
import { TagList } from '../components/TagList'
import { StatusBadge } from '../components/StatusBadge'
import { StatusTimeline } from '../components/StatusTimeline'
import { TicketSlideOver } from '../components/TicketSlideOver'
import { useStore } from '../store/StoreContext'
import type { Comment, TicketStatus, TimelineEvent } from '../types'
import { formatDateTime } from '../utils/format'
import { ticketAgeHours } from '../utils/ticketAge'
import { canMutate } from '../utils/roles'

export function TicketDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const { tickets, customers, users, updateTicket, addComment, listComments, listEvents } = useStore()
  const ticket = tickets.find((t) => t.id === id)
  const [comments, setComments] = useState<Comment[]>([])
  const [events, setEvents] = useState<TimelineEvent[]>([])
  const [editing, setEditing] = useState(false)

  useEffect(() => {
    if (!id) return
    listComments(id).then(setComments)
    listEvents(id).then(setEvents)
  }, [id, ticket?.updatedAt, listComments, listEvents])

  if (!ticket) {
    return (
      <div>
        <p className="text-sm text-slate-500">That ticket is not in the workspace.</p>
        <button type="button" className="mt-3 text-sm text-brand-700" onClick={() => navigate('/tickets')}>
          Back to tickets
        </button>
      </div>
    )
  }

  const customer = customers.find((c) => c.id === ticket.customerId)
  const agents = users.filter((u) => u.role !== 'viewer')
  const writable = canMutate(user)

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_280px]">
      <div>
        <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="text-xs font-medium text-slate-400">{ticket.number}</div>
            <h1 className="text-xl font-semibold text-slate-900 dark:text-white">{ticket.subject}</h1>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <StatusBadge status={ticket.status} />
              <PriorityBadge priority={ticket.priority} />
              <ChannelBadge channel={ticket.channel} />
            </div>
            <div className="mt-2">
              <TagList tags={ticket.tags} />
            </div>
          </div>
          {writable ? (
            <button
              type="button"
              onClick={() => setEditing(true)}
              className="rounded-md border border-slate-200 px-3 py-1.5 text-sm dark:border-slate-700"
            >
              Edit ticket
            </button>
          ) : null}
        </div>
        <p className="mb-6 whitespace-pre-wrap rounded-xl border border-slate-200 bg-white p-4 text-sm leading-6 dark:border-slate-800 dark:bg-slate-900">
          {ticket.description}
        </p>
        <CommentThread
          comments={comments}
          users={users}
          canReply={writable}
          onReply={async (body) => {
            if (!user) return
            await addComment(ticket.id, user.id, body)
            setComments(await listComments(ticket.id))
            setEvents(await listEvents(ticket.id))
          }}
        />
      </div>
      <aside className="space-y-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4 text-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-3 font-semibold">Details</div>
          <dl className="space-y-3">
            <div>
              <dt className="text-xs text-slate-400">Customer</dt>
              <dd>
                {customer ? (
                  <Link to={`/customers/${customer.id}`} className="text-brand-700 hover:underline">
                    {customer.company}
                  </Link>
                ) : (
                  'Unknown'
                )}
                <div className="text-xs text-slate-500">{customer?.name}</div>
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-400">Assignee</dt>
              <dd>
                {writable ? (
                  <select
                    value={ticket.assigneeId ?? ''}
                    onChange={(e) => user && updateTicket(ticket.id, { assigneeId: e.target.value || null }, user.id)}
                    className="mt-1 w-full rounded-md border border-slate-200 px-2 py-1.5 text-sm dark:border-slate-700 dark:bg-slate-950"
                  >
                    <option value="">Unassigned</option>
                    {agents.map((agent) => (
                      <option key={agent.id} value={agent.id}>
                        {agent.name}
                      </option>
                    ))}
                  </select>
                ) : (
                  users.find((u) => u.id === ticket.assigneeId)?.name ?? 'Unassigned'
                )}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-400">Status</dt>
              <dd>
                {writable ? (
                  <select
                    value={ticket.status}
                    onChange={(e) =>
                      user && updateTicket(ticket.id, { status: e.target.value as TicketStatus }, user.id)
                    }
                    className="mt-1 w-full rounded-md border border-slate-200 px-2 py-1.5 text-sm dark:border-slate-700 dark:bg-slate-950"
                  >
                    <option value="open">Open</option>
                    <option value="pending">Pending</option>
                    <option value="resolved">Resolved</option>
                    <option value="closed">Closed</option>
                  </select>
                ) : (
                  <span className="capitalize">{ticket.status}</span>
                )}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-400">Updated</dt>
              <dd>{formatDateTime(ticket.updatedAt)}</dd>
            </div>
            <div>
              <dt className="text-xs text-slate-400">Age</dt>
              <dd>{Math.round(ticketAgeHours(ticket.createdAt))} hours</dd>
            </div>
          </dl>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <StatusTimeline events={events} users={users} />
        </div>
      </aside>
      {editing ? (
        <TicketSlideOver
          ticket={ticket}
          customers={customers}
          agents={agents}
          onClose={() => setEditing(false)}
          onSave={async (values) => {
            if (!user) return
            await updateTicket(
              ticket.id,
              {
                subject: values.subject,
                description: values.description,
                status: values.status,
                priority: values.priority,
                customerId: values.customerId,
                assigneeId: values.assigneeId || null,
              },
              user.id,
            )
          }}
        />
      ) : null}
    </div>
  )
}
