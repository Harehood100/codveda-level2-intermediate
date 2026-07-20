import { NavLink } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext.jsx';

const navLinkClass = ({ isActive }) => 'nav-link' + (isActive ? ' is-active' : '');

export default function Header() {
  const { favorites } = useFavorites();

  return (
    <header className="site-header">
      <div className="header-inner">
        <NavLink to="/" className="brand" end>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <circle cx="10" cy="10" r="8.5" stroke="currentColor" strokeWidth="1.4" />
            <ellipse cx="10" cy="10" rx="8.5" ry="3.2" stroke="currentColor" strokeWidth="1.4" />
            <ellipse cx="10" cy="10" rx="3.2" ry="8.5" stroke="currentColor" strokeWidth="1.4" />
          </svg>
          <span>Orbit</span>
        </NavLink>

        <nav className="primary-nav" aria-label="Primary">
          <NavLink to="/" className={navLinkClass} end>Home</NavLink>
          <NavLink to="/about" className={navLinkClass}>About</NavLink>
          <NavLink to="/contact" className={navLinkClass}>Contact</NavLink>
        </nav>

        <div className="header-meta" aria-live="polite">
          <span className="favorites-pill">
            <svg width="13" height="13" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
              <path d="M8 13.5 3.2 9.8C1.3 8.3 1.1 5.6 2.8 4a3.4 3.4 0 0 1 4.9.3L8 4.7l.3-.4a3.4 3.4 0 0 1 4.9-.3c1.7 1.6 1.5 4.3-.4 5.8L8 13.5Z" />
            </svg>
            {favorites.length}
          </span>
        </div>
      </div>
    </header>
  );
}
