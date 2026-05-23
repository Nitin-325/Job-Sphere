import './Navbar.css'

const Navbar = ({ onAddJobClick, savedCount, activeTab, setActiveTab }) => {
  return (
    <nav className="navbar">
      <div className="nav-container">
        {/* Logo */}
        <div className="nav-logo" onClick={() => setActiveTab('all')}>
          <img src="/logo.png" alt="JobSphere logo" className="logo-image" />
          <span>JobSphere</span>
        </div>

        {/* Tab Links */}
        <div className="nav-links">
          <a
            href="#jobs"
            className={activeTab === 'all' ? 'active' : ''}
            onClick={(e) => { e.preventDefault(); setActiveTab('all') }}
          >
            <i className="ri-search-line"></i> Find Jobs
          </a>
          <a
            href="#saved"
            className={activeTab === 'saved' ? 'active' : ''}
            onClick={(e) => { e.preventDefault(); setActiveTab('saved') }}
          >
            <i className="ri-bookmark-line"></i> Saved
            {savedCount > 0 && <span className="badge">{savedCount}</span>}
          </a>
        </div>

        {/* Right side */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <span className="nav-live">Live Jobs</span>
          <button className="add-job-nav-btn" onClick={onAddJobClick}>
            <i className="ri-add-line"></i>
            <span>Post a Job</span>
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
