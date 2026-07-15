import { NavLink } from 'react-router-dom'
import { FiHome, FiCode, FiClock, FiTerminal } from 'react-icons/fi'

function Navbar() {
  const links = [
    { to: '/', label: 'Dashboard', icon: <FiHome /> },
    { to: '/editor', label: 'Editor', icon: <FiCode /> },
    { to: '/history', label: 'History', icon: <FiClock /> },
  ]

  return (
    <nav className="navbar" id="main-navbar">
      <div className="navbar-inner">
        <NavLink to="/" className="navbar-logo">
          <span className="logo-icon"><FiTerminal /></span>
          <span className="logo-text">JSON<span className="logo-accent">Tool</span></span>
        </NavLink>
        <div className="navbar-links">
          {links.map(({ to, label, icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `nav-link ${isActive ? 'nav-link-active' : ''}`
              }
              end={to === '/'}
            >
              <span className="nav-icon">{icon}</span>
              <span className="nav-label">{label}</span>
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  )
}

export default Navbar
