import './Card.css'

const DEFAULT_LOGO = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" fill="%23667eea"/><text x="50" y="65" font-size="40" text-anchor="middle" fill="white" font-family="Arial">J</text></svg>`

const Card = ({
  id, guid, logo, company, postedTime, role, tags, salary, location,
  saved, applicationLink, isExternal, isManual,
  onToggleSave, onExternalToggleSave, onDelete, animationDelay = '0ms'
}) => {

  const handleApply = () => {
    if (applicationLink) {
      window.open(applicationLink, '_blank', 'noopener,noreferrer')
    } else {
      alert('No application link available for this job.')
    }
  }

  const handleSaveClick = () => {
    if (isExternal && onExternalToggleSave) {
      onExternalToggleSave({ guid, company, logo, postedTime, role, tags, salary, location, applicationLink })
    } else if (onToggleSave) {
      onToggleSave(id)
    }
  }

  const handleDelete = () => {
    if (onDelete) onDelete(id, guid, isExternal)
  }

  const imgSrc = logo && logo.trim() !== '' ? logo : DEFAULT_LOGO

  return (
    <div className='card' style={{ animationDelay }}>
      {/* Top Row: Logo + Actions */}
      <div className="top">
        <div className="logo-wrap">
          <img
            src={imgSrc}
            alt={`${company} logo`}
            onError={(e) => { e.target.src = DEFAULT_LOGO }}
          />
        </div>
        <div className="top-right">
          <span
            className={saved ? 'saved-badge' : 'save-badge'}
            onClick={handleSaveClick}
            title={saved ? 'Remove bookmark' : 'Save job'}
          >
            <i className={saved ? 'ri-bookmark-fill' : 'ri-bookmark-line'}></i>
            <span className="badge-label">{saved ? 'Saved' : 'Save'}</span>
          </span>
          {(isManual || !isExternal) && (
            <button
              className="delete-btn"
              onClick={handleDelete}
              title="Delete job card"
            >
              <i className="ri-delete-bin-line"></i>
            </button>
          )}
        </div>
      </div>

      {/* Middle: Company + Role + Tags */}
      <div className="middle">
        <div className="company-row">
          <h2 className="company-name">{company}</h2>
          <span className="posted-time">
            <i className="ri-time-line"></i> {postedTime}
          </span>
        </div>
        <h1 className="role-title">{role}</h1>
        <div className='tags'>
          {Array.isArray(tags) && tags.slice(0, 3).map((tag, idx) => (
            <div key={idx} className={`tag tag${(idx % 4) + 1}`}>
              {tag}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom: Salary + Location + Apply */}
      <div className="bottom">
        <div className='prizeplace'>
          <h2 className="salary">
            <i className="ri-money-dollar-circle-line"></i> {salary}
          </h2>
          <span className="location">
            <i className="ri-map-pin-line"></i> {location}
          </span>
        </div>
        <button
          className={`apply-btn ${applicationLink ? 'has-link' : ''}`}
          onClick={handleApply}
          title={applicationLink ? 'Apply on job portal' : 'No link available'}
        >
          Apply Now <i className="ri-arrow-right-up-line"></i>
        </button>
      </div>

      {/* External badge */}
      {isExternal && (
        <div className="external-badge">
          <i className="ri-global-line"></i> Remote
        </div>
      )}
    </div>
  )
}

export default Card
