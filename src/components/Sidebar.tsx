import { NavLink } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'
import { canManageTeam } from '../utils/roles'

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium ${
    isActive
      ? 'bg-brand-700 text-white'
      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
  }`

export function Sidebar() {
  const { user } = useAuth()

  return (
    <aside className="flex h-full w-60 shrink-0 flex-col bg-slate-950 text-slate-200">
      <div className="flex items-center gap-2 border-b border-slate-800 px-5 py-4">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600 text-xs font-bold text-white">
          HD
        </span>
        <div>
          <div className="text-sm font-semibold text-white">HelpDeskHQ</div>
          <div className="text-[11px] text-slate-400">Production workspace</div>
        </div>
      </div>
      <nav className="flex flex-1 flex-col gap-1 p-3">
        <NavLink to="/" end className={linkClass}>
          Dashboard
        </NavLink>
        <NavLink to="/tickets" className={linkClass}>
          Tickets
        </NavLink>
        <NavLink to="/customers" className={linkClass}>
          Customers
        </NavLink>
        {canManageTeam(user) ? (
          <NavLink to="/team" className={linkClass}>
            Team
          </NavLink>
        ) : null}
        <NavLink to="/settings" className={linkClass}>
          Settings
        </NavLink>
      </nav>
      <div className="border-t border-slate-800 px-4 py-3 text-xs text-slate-500">
        Signed in as {user?.role}
      </div>
    </aside>
  )
}
