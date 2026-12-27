import { useState } from 'react';
import { Link } from 'react-router-dom';

function Navbar({ Title = "SnapNote", mode, toggleMode, changeTheme }) {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const closeDrawer = () => setIsDrawerOpen(false);

  return (
    <nav className={`navbar p-3 ${
      mode === 'dark' ? 'bg-dark' :
      mode === 'purple' ? 'bg-purple' :
      'bg-primary'
    }`}>
      <div className="container-fluid snap-navbar-content">
        <a className="navbar-brand" href="#">{Title}</a>

        <ul className="navbar-nav flex-row gap-3 ms-4 me-auto snap-navbar-links">
          <li className="nav-item">
            <Link className="nav-link" to="/">Home</Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" to="/about">About</Link>
          </li>
        </ul>

        <div className="d-flex align-items-center gap-2 ms-auto snap-navbar-controls">
          <div className="switch">
            <input
              className="switch-input"
              type="checkbox"
              role="switch"
              id="Switch"
              onChange={toggleMode}
              checked={mode === 'dark'}
            />
          </div>
          <div
            className="theme-primary px-2 py-1 rounded theme-option"
            onClick={() => changeTheme('purple')}
          >
            <span className="badge theme-muted">Purple mode</span>
          </div>
        </div>

        <button
          className="snap-menu-toggle"
          type="button"
          aria-controls="mobileNavigationDrawer"
          aria-expanded={isDrawerOpen}
          aria-label={isDrawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setIsDrawerOpen(!isDrawerOpen)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        {isDrawerOpen && (
          <button
            className="snap-drawer-backdrop"
            type="button"
            aria-label="Close navigation menu"
            onClick={closeDrawer}
          />
        )}

        <aside
          className={`snap-navigation-drawer${isDrawerOpen ? ' is-open' : ''}`}
          id="mobileNavigationDrawer"
          aria-hidden={!isDrawerOpen}
        >
          <div className="snap-drawer-header">
            <span>{Title}</span>
            <button type="button" aria-label="Close navigation menu" onClick={closeDrawer}>
              &times;
            </button>
          </div>
          <ul className="navbar-nav">
            <li className="nav-item">
              <Link className="nav-link" to="/" onClick={closeDrawer}>Home</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/about" onClick={closeDrawer}>About</Link>
            </li>
          </ul>
        </aside>
      </div>
    </nav>
  );
}

export default Navbar;
