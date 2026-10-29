import { useState } from 'react'
import type { Comment, User } from '../types'
import { formatDateTime } from '../utils/format'
import { Avatar } from './Avatar'

export function CommentThread({
  comments,
  users,
  canReply,
  onReply,
}: {
  comments: Comment[]
  users: User[]
  canReply: boolean
  onReply: (body: string) => Promise<void>
}) {
  const [body, setBody] = useState('')
  const [sending, setSending] = useState(false)
  const byId = Object.fromEntries(users.map((u) => [u.id, u]))

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    if (!body.trim()) return
    setSending(true)
    await onReply(body.trim())
    setBody('')
    setSending(false)
  }

  return (
    <section>
      <h3 className="mb-3 text-sm font-semibold text-slate-800 dark:text-slate-100">Comments</h3>
      <div className="space-y-3">
        {comments.length === 0 ? (
          <p className="text-sm text-slate-500">No comments yet.</p>
        ) : (
          comments.map((comment) => {
            const author = byId[comment.authorId]
            return (
              <div key={comment.id} className="flex gap-3 rounded-lg border border-slate-200 p-3 dark:border-slate-800">
                <Avatar name={author?.name ?? 'Unknown'} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-sm font-medium">{author?.name ?? 'Unknown'}</span>
                    <span className="text-xs text-slate-400">{formatDateTime(comment.createdAt)}</span>
                  </div>
                  <p className="mt-1 whitespace-pre-wrap text-sm text-slate-600 dark:text-slate-300">{comment.body}</p>
                  {comment.internal ? (
                    <div className="mt-1 text-[11px] font-medium uppercase tracking-wide text-amber-600">Internal</div>
                  ) : null}
                </div>
              </div>
            )
          })
        )}
      </div>
      {canReply ? (
        <form onSubmit={submit} className="mt-4">
          <label className="block">
            <span className="mb-1 block text-sm font-medium">Add a comment</span>
            <textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              rows={3}
              className="w-full rounded-md border border-slate-200 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
            />
          </label>
          <button
            type="submit"
            disabled={sending || !body.trim()}
            className="mt-2 rounded-md bg-brand-700 px-3 py-1.5 text-sm font-medium text-white disabled:opacity-50"
          >
            {sending ? 'Posting…' : 'Post comment'}
          </button>
        </form>
      ) : null}
    </section>
  )
}
