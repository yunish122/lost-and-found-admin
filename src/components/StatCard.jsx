function StatCard({ label, value, note, icon: Icon, tone }) {
  return (
    <article className="stat-card">
      <div className="stat-card-top">
        <span className={`stat-icon stat-icon--${tone}`}>
          <Icon aria-hidden="true" size={19} strokeWidth={1.8} />
        </span>
        <span className="placeholder-tag">Sample</span>
      </div>
      <p className="stat-label">{label}</p>
      <p className="stat-value">{value}</p>
      <p className="stat-note">{note}</p>
    </article>
  )
}

export default StatCard
