import {
  ArrowUpRight,
  CircleAlert,
  FileCheck2,
  FileSearch,
  Handshake,
  UsersRound,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import StatCard from '../components/StatCard.jsx'

const stats = [
  { label: 'Total Users', value: '1,284', note: 'Illustrative value', icon: UsersRound, tone: 'green' },
  { label: 'Lost Reports', value: '346', note: 'Illustrative value', icon: FileSearch, tone: 'teal' },
  { label: 'Found Reports', value: '219', note: 'Illustrative value', icon: FileCheck2, tone: 'lime' },
  { label: 'Active Claims', value: '42', note: 'Illustrative value', icon: Handshake, tone: 'amber' },
  { label: 'Open Disputes', value: '7', note: 'Illustrative value', icon: CircleAlert, tone: 'rose' },
]

const recentActivity = [
  { title: 'New user registration', detail: 'Sample activity · User account created', time: 'Today, 10:24 AM', type: 'user' },
  { title: 'Found report submitted', detail: 'Sample activity · Report #FR-2048', time: 'Today, 09:16 AM', type: 'report' },
  { title: 'Claim request updated', detail: 'Sample activity · Claim #CL-0983', time: 'Yesterday, 04:42 PM', type: 'claim' },
]

const quickLinks = [
  { label: 'Manage users', detail: 'Review account records', to: '/users', icon: UsersRound },
  { label: 'Review reports', detail: 'Browse report workspace', to: '/reports', icon: FileSearch },
  { label: 'Review claims', detail: 'Open claim workspace', to: '/claims', icon: Handshake },
  { label: 'View disputes', detail: 'Open dispute workspace', to: '/disputes', icon: CircleAlert },
]

function DashboardPage() {
  return (
    <div className="page-stack">
      <section className="page-intro">
        <div>
          <p className="eyebrow">OVERVIEW</p>
          <h2>Welcome to your workspace</h2>
          <p className="intro-copy">A central view of the Haraayo platform administration.</p>
        </div>
        <span className="data-notice">Sample data · Not connected to live statistics</span>
      </section>

      <section aria-label="Platform statistics" className="stats-grid">
        {stats.map((stat) => <StatCard key={stat.label} {...stat} />)}
      </section>

      <div className="dashboard-grid">
        <section className="panel activity-panel">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">PLATFORM</p>
              <h3>Recent activity</h3>
            </div>
            <span className="sample-label">Static examples</span>
          </div>
          <div className="activity-list">
            {recentActivity.map((item) => (
              <article className="activity-row" key={item.title}>
                <span className={`activity-icon activity-icon--${item.type}`}>
                  {item.type === 'user' ? <UsersRound size={17} /> : item.type === 'report' ? <FileSearch size={17} /> : <Handshake size={17} />}
                </span>
                <div className="activity-copy">
                  <strong>{item.title}</strong>
                  <span>{item.detail}</span>
                </div>
                <time>{item.time}</time>
              </article>
            ))}
          </div>
        </section>

        <section className="panel quick-links-panel">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">SHORTCUTS</p>
              <h3>Quick navigation</h3>
            </div>
          </div>
          <div className="quick-links">
            {quickLinks.map(({ label, detail, to, icon: Icon }) => (
              <Link className="quick-link" key={to} to={to}>
                <span className="quick-link-icon"><Icon aria-hidden="true" size={18} /></span>
                <span className="quick-link-copy"><strong>{label}</strong><small>{detail}</small></span>
                <ArrowUpRight aria-hidden="true" className="quick-link-arrow" size={16} />
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}

export default DashboardPage
