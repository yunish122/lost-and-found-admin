import { ChevronDown, Menu } from 'lucide-react'

function Topbar({ pageTitle, onMenuClick }) {
  return (
    <header className="topbar">
      <div className="topbar-title">
        <button
          aria-label="Open navigation menu"
          className="icon-button menu-button"
          onClick={onMenuClick}
          type="button"
        >
          <Menu size={21} />
        </button>
        <div>
          <p className="breadcrumb">Haraayo Admin <span>/</span> {pageTitle}</p>
          <h1>{pageTitle}</h1>
        </div>
      </div>

      <button
        aria-label="Admin account menu placeholder"
        className="account-button"
        disabled
        title="Admin account menu is not connected"
        type="button"
      >
        <span className="avatar">A</span>
        <span className="account-copy">
          <strong>Admin account</strong>
          <small>UI placeholder</small>
        </span>
        <ChevronDown aria-hidden="true" size={16} />
      </button>
    </header>
  )
}

export default Topbar
