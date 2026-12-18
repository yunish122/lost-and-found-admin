import { Navigate, Route, Routes } from 'react-router-dom'
import AdminLayout from './components/AdminLayout.jsx'
import DashboardPage from './pages/DashboardPage.jsx'
import PlaceholderPage from './pages/PlaceholderPage.jsx'
import UsersPage from './pages/UsersPage.jsx'

const placeholderPages = [
  { path: 'reports', title: 'Report Management' },
  { path: 'claims', title: 'Claim Management' },
  { path: 'disputes', title: 'Dispute Management' },
  { path: 'audit-logs', title: 'Audit Logs' },
  { path: 'settings', title: 'Settings' },
]

function App() {
  return (
    <Routes>
      <Route element={<AdminLayout />}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="users" element={<UsersPage />} />
        {placeholderPages.map(({ path, title }) => (
          <Route
            key={path}
            path={path}
            element={<PlaceholderPage title={title} />}
          />
        ))}
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Route>
    </Routes>
  )
}

export default App
