import { memo } from 'react';
import { Link } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext.jsx';

function UserCard({ user }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const saved = isFavorite(user.login);

  return (
    <li className="user-card">
      <button
        type="button"
        className={'favorite-toggle' + (saved ? ' is-active' : '')}
        onClick={() => toggleFavorite(user)}
        aria-pressed={saved}
        aria-label={saved ? `Remove ${user.login} from favorites` : `Save ${user.login} to favorites`}
      >
        <svg width="15" height="15" viewBox="0 0 16 16" fill={saved ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.4">
          <path d="M8 13.5 3.2 9.8C1.3 8.3 1.1 5.6 2.8 4a3.4 3.4 0 0 1 4.9.3L8 4.7l.3-.4a3.4 3.4 0 0 1 4.9-.3c1.7 1.6 1.5 4.3-.4 5.8L8 13.5Z" />
        </svg>
      </button>

      <Link to={`/user/${user.login}`} className="user-card-link">
        <img src={user.avatar_url} alt="" width="48" height="48" className="user-avatar" loading="lazy" />
        <div className="user-card-body">
          <span className="user-login">{user.login}</span>
          <span className="user-meta">View profile →</span>
        </div>
      </Link>
    </li>
  );
}

export default memo(UserCard);
