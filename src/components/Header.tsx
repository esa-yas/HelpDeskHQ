import { useLocation } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'
import { Avatar } from './Avatar'
import { ThemeToggle } from './ThemeToggle'

const titles: Record<string, string> = {
  '/': 'Dashboard',
  '/tickets': 'Tickets',
  '/customers': 'Customers',
  '/team': 'Team',
  '/settings': 'Settings',
}

export function Header() {
  const { user, logout } = useAuth()
  const location = useLocation()
  const title =
    titles[location.pathname] ??
    (location.pathname.startsWith('/tickets/')
      ? 'Ticket'
      : location.pathname.startsWith('/customers/')
        ? 'Customer'
        : 'HelpDeskHQ')

  return (
    <header className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-3 dark:border-slate-800 dark:bg-slate-900">
      <div className="text-sm font-medium text-slate-500 dark:text-slate-400">{title}</div>
      <div className="flex items-center gap-3">
        <ThemeToggle />
        <div className="flex items-center gap-2">
          <Avatar name={user?.name ?? 'User'} />
          <div className="hidden sm:block">
            <div className="text-sm font-medium text-slate-800 dark:text-slate-100">{user?.name}</div>
            <div className="text-[11px] capitalize text-slate-500">{user?.role} · {user?.email}</div>
          </div>
        </div>
        <button
          type="button"
          onClick={logout}
          className="rounded-md px-2 py-1 text-xs font-medium text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          Sign out
        </button>
      </div>
    </header>
  )
}
