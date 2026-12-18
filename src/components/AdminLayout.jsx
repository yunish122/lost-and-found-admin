import { useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Sidebar from './Sidebar.jsx'
import Topbar from './Topbar.jsx'

const pageTitles = {
  '/dashboard': 'Dashboard',
  '/users': 'User Management',
  '/reports': 'Report Management',
  '/claims': 'Claim Management',
  '/disputes': 'Dispute Management',
  '/audit-logs': 'Audit Logs',
  '/settings': 'Settings',
}

function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const { pathname } = useLocation()
  const pageTitle = pageTitles[pathname] || 'Dashboard'

  return (
    <div className="admin-shell">
      <Sidebar isOpen={sidebarOpen} onNavigate={() => setSidebarOpen(false)} />
      {sidebarOpen && (
        <button
          aria-label="Close navigation menu"
          className="sidebar-backdrop"
          onClick={() => setSidebarOpen(false)}
          type="button"
        />
      )}
      <div className="admin-main">
        <Topbar
          pageTitle={pageTitle}
          onMenuClick={() => setSidebarOpen((open) => !open)}
        />
        <main className="page-content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default AdminLayout
