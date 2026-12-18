import {
  Activity,
  FileSearch,
  LayoutDashboard,
  Settings,
  ShieldCheck,
  UsersRound,
  X,
} from 'lucide-react'
import { NavLink } from 'react-router-dom'

const navigation = [
  { label: 'Dashboard', to: '/dashboard', icon: LayoutDashboard },
  { label: 'User Management', to: '/users', icon: UsersRound },
  { label: 'Report Management', to: '/reports', icon: FileSearch },
  { label: 'Claim Management', to: '/claims', icon: ShieldCheck },
  { label: 'Dispute Management', to: '/disputes', icon: Activity },
  { label: 'Audit Logs', to: '/audit-logs', icon: FileSearch },
  { label: 'Settings', to: '/settings', icon: Settings },
]

function Sidebar({ isOpen, onNavigate }) {
  return (
    <aside className={`sidebar${isOpen ? ' sidebar--open' : ''}`}>
      <div className="sidebar-heading">
        <NavLink
          aria-label="Haraayo Admin dashboard"
          className="admin-brand"
          onClick={onNavigate}
          to="/dashboard"
        >
          <img alt="Haraayo" className="brand-logo" src="/haraayo-logo.png" />
          <span className="brand-copy">
            <small>ADMIN PLATFORM</small>
          </span>
        </NavLink>
        <button
          aria-label="Close navigation menu"
          className="icon-button sidebar-close"
          onClick={onNavigate}
          type="button"
        >
          <X size={20} />
        </button>
      </div>

      <p className="nav-caption">WORKSPACE</p>
      <nav aria-label="Admin navigation" className="sidebar-nav">
        {navigation.map(({ label, to, icon: Icon }) => (
          <NavLink
            key={to}
            className={({ isActive }) =>
              `nav-link${isActive ? ' nav-link--active' : ''}`
            }
            onClick={onNavigate}
            to={to}
          >
            <Icon aria-hidden="true" size={18} strokeWidth={1.8} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <span className="status-dot" />
        <span>Admin UI foundation</span>
      </div>
    </aside>
  )
}

export default Sidebar
