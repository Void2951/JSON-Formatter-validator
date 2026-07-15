import { Link } from 'react-router-dom'
import { FiCheck, FiMaximize2, FiMinimize2, FiCopy, FiDownload, FiSearch, FiGitBranch, FiCode, FiArrowRight, FiClock } from 'react-icons/fi'
import useJsonStore from '../store/useJsonStore'

const features = [
  {
    icon: <FiCheck />,
    title: 'Validate',
    desc: 'Instantly verify JSON syntax with detailed error messages and line numbers.',
    color: '#4ade80',
  },
  {
    icon: <FiMaximize2 />,
    title: 'Beautify',
    desc: 'Format JSON with proper indentation for maximum readability.',
    color: '#60a5fa',
  },
  {
    icon: <FiMinimize2 />,
    title: 'Minify',
    desc: 'Compress JSON by removing whitespace to minimize payload size.',
    color: '#f472b6',
  },
  {
    icon: <FiGitBranch />,
    title: 'Tree View',
    desc: 'Visualize JSON structure as an interactive, collapsible tree.',
    color: '#c084fc',
  },
  {
    icon: <FiSearch />,
    title: 'Search Keys',
    desc: 'Find specific keys instantly with real-time search and highlighting.',
    color: '#fbbf24',
  },
  {
    icon: <FiCopy />,
    title: 'Copy & Download',
    desc: 'Copy JSON to clipboard or download as a file with one click.',
    color: '#22d3ee',
  },
]

function Dashboard() {
  const recentFiles = useJsonStore((s) => s.recentFiles)

  return (
    <div className="dashboard" id="dashboard-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-badge">⚡ Developer Tool</div>
          <h1 className="hero-title">
            JSON Formatter<br />
            <span className="hero-accent">& Validator</span>
          </h1>
          <p className="hero-subtitle">
            Format, validate, beautify, minify, and visualize JSON data
            with a powerful, developer-friendly interface.
          </p>
          <div className="hero-actions">
            <Link to="/editor" className="btn btn-primary" id="btn-start-editing">
              <FiCode /> Start Editing
              <FiArrowRight className="btn-arrow" />
            </Link>
            <Link to="/history" className="btn btn-secondary" id="btn-view-history">
              <FiClock /> View History
              {recentFiles.length > 0 && (
                <span className="badge">{recentFiles.length}</span>
              )}
            </Link>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-code-block">
            <div className="code-header">
              <span className="code-dot dot-red" />
              <span className="code-dot dot-yellow" />
              <span className="code-dot dot-green" />
              <span className="code-filename">data.json</span>
            </div>
            <pre className="code-body"><code>{`{\n  "name": "JSONTool",\n  "version": "1.0.0",\n  "features": [\n    "validate",\n    "beautify",\n    "minify",\n    "tree-view"\n  ],\n  "premium": true\n}`}</code></pre>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <h2 className="section-title">Powerful Features</h2>
        <p className="section-subtitle">Everything you need to work with JSON data efficiently</p>
        <div className="features-grid">
          {features.map((f) => (
            <div className="feature-card" key={f.title}>
              <div className="feature-icon" style={{ color: f.color, borderColor: f.color + '30' }}>
                {f.icon}
              </div>
              <h3 className="feature-title">{f.title}</h3>
              <p className="feature-desc">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Quick Stats */}
      {recentFiles.length > 0 && (
        <section className="stats-section">
          <div className="stat-card">
            <span className="stat-number">{recentFiles.length}</span>
            <span className="stat-label">Saved Files</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">
              {(recentFiles.reduce((a, f) => a + f.json.length, 0) / 1024).toFixed(1)}KB
            </span>
            <span className="stat-label">Total Data</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">
              {recentFiles[0] ? new Date(recentFiles[0].createdAt).toLocaleDateString() : '—'}
            </span>
            <span className="stat-label">Last Saved</span>
          </div>
        </section>
      )}
    </div>
  )
}

export default Dashboard
