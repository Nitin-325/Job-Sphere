import { useState, useEffect, useRef, useCallback } from 'react'
import './App.css'
import Navbar from './components/Navbar.jsx'
import Card from './components/Card.jsx'
import JobForm from './components/JobForm.jsx'

const API_URL = 'http://localhost:5000/api/jobs'

const App = () => {
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [loadingMore, setLoadingMore] = useState(false)
  const [hasMore, setHasMore] = useState(true)
  const [page, setPage] = useState(1)
  const [showForm, setShowForm] = useState(false)
  const [activeTab, setActiveTab] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [inputValue, setInputValue] = useState('')
  const [error, setError] = useState(null)
  const observerRef = useRef(null)
  const sentinelRef = useRef(null)
  const LIMIT = 20

  // ─── Fetch jobs (reset on tab/search change) ────────────────────────────────
  const fetchJobs = useCallback(async (tab, query, pageNum, append = false) => {
    try {
      if (!append) setLoading(true)
      else setLoadingMore(true)

      const params = new URLSearchParams({
        tab,
        q: query,
        page: pageNum,
        limit: LIMIT,
      })
      const res = await fetch(`${API_URL}?${params}`)
      if (!res.ok) throw new Error('Failed to fetch jobs')
      const data = await res.json()

      const newJobs = data.jobs || []
      setHasMore(data.hasMore ?? false)

      if (append) {
        setJobs(prev => {
          // Deduplicate by id + guid
          const existingKeys = new Set(prev.map(j => j.guid || j.id))
          const fresh = newJobs.filter(j => !existingKeys.has(j.guid || j.id))
          return [...prev, ...fresh]
        })
      } else {
        setJobs(newJobs)
      }
      setError(null)
    } catch (err) {
      console.error(err)
      setError('Could not connect to backend. Make sure your Express server is running on port 5000.')
    } finally {
      setLoading(false)
      setLoadingMore(false)
    }
  }, [])

  // ─── On tab or search change → reset ───────────────────────────────────────
  useEffect(() => {
    setPage(1)
    setJobs([])
    setHasMore(true)
    fetchJobs(activeTab, searchQuery, 1, false)
  }, [activeTab, searchQuery, fetchJobs])

  // ─── Infinite scroll sentinel ───────────────────────────────────────────────
  useEffect(() => {
    if (observerRef.current) observerRef.current.disconnect()

    observerRef.current = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !loading && !loadingMore) {
          const nextPage = page + 1
          setPage(nextPage)
          fetchJobs(activeTab, searchQuery, nextPage, true)
        }
      },
      { threshold: 0.1 }
    )

    if (sentinelRef.current) {
      observerRef.current.observe(sentinelRef.current)
    }

    return () => {
      if (observerRef.current) observerRef.current.disconnect()
    }
  }, [hasMore, loading, loadingMore, page, activeTab, searchQuery, fetchJobs])

  // ─── Search submit ──────────────────────────────────────────────────────────
  const handleSearch = (e) => {
    e.preventDefault()
    setSearchQuery(inputValue.trim())
  }

  const handleClearSearch = () => {
    setInputValue('')
    setSearchQuery('')
  }

  // ─── Add manual job ─────────────────────────────────────────────────────────
  const handleAddJob = async (jobData) => {
    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(jobData),
      })
      if (!res.ok) throw new Error('Failed to add job')
      const newJob = await res.json()
      setJobs(prev => [newJob, ...prev])
      setShowForm(false)
    } catch (err) {
      console.error(err)
      alert('Error adding job card. Please try again.')
    }
  }

  // ─── Toggle save for DB/manual jobs ────────────────────────────────────────
  const handleToggleSave = async (id) => {
    try {
      const res = await fetch(`${API_URL}/${id}/toggle-save`, { method: 'PUT' })
      if (!res.ok) throw new Error('Failed')
      const data = await res.json()
      setJobs(prev => prev.map(j => j.id === id ? { ...j, saved: data.saved } : j))
    } catch (err) {
      console.error(err)
    }
  }

  // ─── Toggle save for external Himalayas jobs ────────────────────────────────
  const handleExternalToggleSave = async (jobMeta) => {
    try {
      const res = await fetch(`${API_URL.replace('/api/jobs', '')}/api/jobs/external-save`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(jobMeta),
      })
      if (!res.ok) throw new Error('Failed')
      const data = await res.json()
      setJobs(prev =>
        prev.map(j => (j.guid === data.guid ? { ...j, saved: data.saved } : j))
      )
    } catch (err) {
      console.error(err)
    }
  }

  // ─── Delete job ──────────────────────────────────────────────────────────────
  const handleDeleteJob = async (id, guid, isExternal) => {
    if (!window.confirm('Delete this job card?')) return
    try {
      if (isExternal && guid) {
        const res = await fetch(`${API_URL}/external/${encodeURIComponent(guid)}`, { method: 'DELETE' })
        if (!res.ok) throw new Error('Failed')
        setJobs(prev => prev.filter(j => j.guid !== guid))
      } else {
        const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' })
        if (!res.ok) throw new Error('Failed')
        setJobs(prev => prev.filter(j => j.id !== id))
      }
    } catch (err) {
      console.error(err)
      alert('Error deleting job.')
    }
  }

  const savedCount = jobs.filter(j => j.saved).length

  return (
    <div className="app-container">
      <Navbar
        onAddJobClick={() => setShowForm(true)}
        savedCount={savedCount}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      <main className="main-content">

        {/* ── Search Bar ── */}
        {activeTab === 'all' && (
          <div className="search-section">
            <form className="search-bar" onSubmit={handleSearch}>
              <i className="ri-search-line search-icon"></i>
              <input
                type="text"
                placeholder="Search jobs by title, company, or location..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                className="search-input"
              />
              {inputValue && (
                <button type="button" className="clear-btn" onClick={handleClearSearch}>
                  <i className="ri-close-line"></i>
                </button>
              )}
              <button type="submit" className="search-btn">
                <i className="ri-search-line"></i> Search
              </button>
            </form>
            {searchQuery && (
              <p className="search-context">
                Results for: <span>"{searchQuery}"</span>
                <button onClick={handleClearSearch} className="clear-search-link">Clear</button>
              </p>
            )}
          </div>
        )}

        {/* ── Error Banner ── */}
        {error && (
          <div className="error-banner">
            <i className="ri-error-warning-line"></i>
            <p>{error}</p>
            <button onClick={() => fetchJobs(activeTab, searchQuery, 1, false)}>Retry</button>
          </div>
        )}

        {/* ── Section Header ── */}
        {!loading && (
          <div className="section-header">
            <h1>
              {activeTab === 'saved' ? (
                <><i className="ri-bookmark-fill"></i> Saved Jobs</>
              ) : searchQuery ? (
                <><i className="ri-search-line"></i> Search Results</>
              ) : (
                <><i className="ri-briefcase-line"></i> Live Job Openings</>
              )}
              <span className="results-count">{jobs.length} jobs</span>
            </h1>
            <p className="section-sub">
              {activeTab === 'saved'
                ? 'Your bookmarked opportunities'
                : 'Real-time jobs from top remote portals — scroll for more'}
            </p>
          </div>
        )}

        {/* ── Initial Loading ── */}
        {loading && (
          <div className="status-container">
            <div className="spinner"></div>
            <p>Fetching live jobs from global portals…</p>
          </div>
        )}

        {/* ── Empty State ── */}
        {!loading && jobs.length === 0 && !error && (
          <div className="status-container empty-state">
            <i className={activeTab === 'saved' ? 'ri-bookmark-line' : 'ri-search-line'}></i>
            <h3>{activeTab === 'saved' ? 'No saved jobs yet' : 'No jobs found'}</h3>
            <p>
              {activeTab === 'saved'
                ? "Browse job openings and bookmark ones you like."
                : searchQuery
                ? "Try different keywords."
                : "No jobs available right now. Try again later."}
            </p>
          </div>
        )}

        {/* ── Job Cards Grid ── */}
        {!loading && jobs.length > 0 && (
          <div className="heropage">
            {jobs.map((job, idx) => (
              <Card
                key={job.guid || job.id || idx}
                id={job.id}
                guid={job.guid}
                logo={job.logo}
                company={job.company}
                postedTime={job.postedTime}
                role={job.role}
                tags={job.tags || []}
                salary={job.salary}
                location={job.location}
                applicationLink={job.applicationLink}
                saved={job.saved}
                isExternal={!!job.isExternal}
                isManual={!!job.isManual}
                onToggleSave={handleToggleSave}
                onExternalToggleSave={handleExternalToggleSave}
                onDelete={handleDeleteJob}
                animationDelay={`${Math.min(idx * 70, 350)}ms`}
              />
            ))}
          </div>
        )}

        {/* ── Load More Sentinel + Spinner ── */}
        {!loading && (
          <div ref={sentinelRef} className="scroll-sentinel">
            {loadingMore && (
              <div className="load-more-spinner">
                <div className="spinner small"></div>
                <span>Loading more jobs…</span>
              </div>
            )}
            {!hasMore && jobs.length > 0 && (
              <p className="end-of-results">
                <i className="ri-check-double-line"></i> You've seen all available jobs
              </p>
            )}
          </div>
        )}

      </main>

      {showForm && (
        <JobForm onClose={() => setShowForm(false)} onSubmit={handleAddJob} />
      )}
    </div>
  )
}

export default App