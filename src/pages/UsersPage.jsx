import { ChevronDown, Download, Search, SlidersHorizontal } from 'lucide-react'

const sampleUsers = [
  { initials: 'AM', name: 'Aarav Maharjan', email: 'aarav@example.com', status: 'Active', registered: 'Mar 18, 2025' },
  { initials: 'ST', name: 'Sita Thapa', email: 'sita@example.com', status: 'Active', registered: 'Mar 12, 2025' },
  { initials: 'RK', name: 'Rohan Karki', email: 'rohan@example.com', status: 'Suspended', registered: 'Mar 06, 2025' },
  { initials: 'PM', name: 'Priya Manandhar', email: 'priya@example.com', status: 'Active', registered: 'Feb 27, 2025' },
  { initials: 'BS', name: 'Bikash Shrestha', email: 'bikash@example.com', status: 'Active', registered: 'Feb 19, 2025' },
]

function UsersPage() {
  return (
    <div className="page-stack">
      <section className="page-intro">
        <div>
          <p className="eyebrow">ADMINISTRATION</p>
          <h2>User Management</h2>
          <p className="intro-copy">View the user-management workspace structure.</p>
        </div>
        <span className="data-notice">Static sample records · No user actions are enabled</span>
      </section>

      <section className="panel users-panel">
        <div className="users-toolbar">
          <div>
            <h3>Users</h3>
            <p>Example records for layout preview</p>
          </div>
          <button className="secondary-button" disabled title="Export is not implemented" type="button">
            <Download size={16} /> Export
          </button>
        </div>

        <div className="filter-bar">
          <label className="search-field">
            <Search aria-hidden="true" size={17} />
            <input disabled placeholder="Search users (coming soon)" />
          </label>
          <button className="filter-button" disabled title="Filters are not connected" type="button">
            <SlidersHorizontal size={16} /> Filters <ChevronDown size={15} />
          </button>
          <span className="sample-label">Sample table</span>
        </div>

        <div className="table-scroll">
          <table className="users-table">
            <thead>
              <tr>
                <th scope="col">User</th>
                <th scope="col">Email</th>
                <th scope="col">Account status</th>
                <th scope="col">Registration date</th>
                <th scope="col">Actions</th>
              </tr>
            </thead>
            <tbody>
              {sampleUsers.map((user) => (
                <tr key={user.email}>
                  <td>
                    <div className="user-cell">
                      <span className="user-avatar">{user.initials}</span>
                      <strong>{user.name}</strong>
                    </div>
                  </td>
                  <td className="email-cell">{user.email}</td>
                  <td>
                    <span className={`status-pill status-pill--${user.status.toLowerCase()}`}>
                      <span />{user.status}
                    </span>
                  </td>
                  <td className="date-cell">{user.registered}</td>
                  <td>
                    <div className="action-buttons">
                      <button disabled title="Viewing is not implemented" type="button">View</button>
                      {user.status === 'Active' ? (
                        <button className="action-danger" disabled title="Account changes are not implemented" type="button">Suspend</button>
                      ) : (
                        <button className="action-positive" disabled title="Account changes are not implemented" type="button">Activate</button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="table-footer">
          <span>Showing example records only</span>
          <span>Page 1 of 1</span>
        </div>
      </section>
    </div>
  )
}

export default UsersPage
