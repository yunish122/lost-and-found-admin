import { Construction } from 'lucide-react'

function PlaceholderPage({ title }) {
  return (
    <div className="page-stack">
      <section className="page-intro">
        <div>
          <p className="eyebrow">ADMINISTRATION</p>
          <h2>{title}</h2>
          <p className="intro-copy">This navigation destination is reserved for a future admin feature.</p>
        </div>
        <span className="data-notice">UI placeholder</span>
      </section>
      <section className="panel coming-soon">
        <span className="coming-soon-icon"><Construction aria-hidden="true" size={23} /></span>
        <h3>{title} workspace</h3>
        <p>No management operations or backend data are connected in this UI foundation.</p>
      </section>
    </div>
  )
}

export default PlaceholderPage
