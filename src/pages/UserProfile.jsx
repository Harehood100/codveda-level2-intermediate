import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getUser, getUserRepos, describeApiError } from '../api/github.js';
import { useFavorites } from '../context/FavoritesContext.jsx';
import Loader from '../components/Loader.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';

export default function UserProfile() {
  const { username } = useParams();
  const { isFavorite, toggleFavorite } = useFavorites();

  const [user, setUser] = useState(null);
  const [repos, setRepos] = useState([]);
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    setStatus('loading');
    setError('');

    Promise.all([
      getUser(username, { signal: controller.signal }),
      getUserRepos(username, { signal: controller.signal }),
    ])
      .then(([userData, repoData]) => {
        setUser(userData);
        setRepos(repoData);
        setStatus('success');
      })
      .catch((err) => {
        const message = describeApiError(err);
        if (message) {
          setError(message);
          setStatus('error');
        }
      });

    return () => controller.abort();
  }, [username]);

  if (status === 'loading') {
    return (
      <section className="page-section">
        <Loader label={`Loading ${username}…`} />
      </section>
    );
  }

  if (status === 'error') {
    return (
      <section className="page-section">
        <ErrorMessage message={error} />
        <Link to="/" className="back-link">← Back to search</Link>
      </section>
    );
  }

  const saved = isFavorite(user.login);

  return (
    <section className="page-section">
      <Link to="/" className="back-link">← Back to search</Link>

      <div className="profile-header">
        <img src={user.avatar_url} alt="" width="88" height="88" className="profile-avatar" />
        <div>
          <h1>{user.name || user.login}</h1>
          <a href={user.html_url} target="_blank" rel="noopener noreferrer" className="profile-handle">
            @{user.login}
          </a>
          {user.bio && <p className="profile-bio">{user.bio}</p>}
        </div>
        <button
          type="button"
          className={'btn btn-outline favorite-toggle-large' + (saved ? ' is-active' : '')}
          onClick={() => toggleFavorite({ login: user.login, avatar_url: user.avatar_url, id: user.id })}
          aria-pressed={saved}
        >
          {saved ? 'Saved ✓' : 'Save profile'}
        </button>
      </div>

      <dl className="stat-row">
        <div>
          <dt>Followers</dt>
          <dd>{user.followers.toLocaleString()}</dd>
        </div>
        <div>
          <dt>Following</dt>
          <dd>{user.following.toLocaleString()}</dd>
        </div>
        <div>
          <dt>Public repos</dt>
          <dd>{user.public_repos.toLocaleString()}</dd>
        </div>
        <div>
          <dt>Joined</dt>
          <dd>{new Date(user.created_at).getFullYear()}</dd>
        </div>
      </dl>

      <div className="repo-section">
        <h2>Recently updated repos</h2>
        {repos.length === 0 ? (
          <p className="empty-state">No public repositories yet.</p>
        ) : (
          <ul className="repo-list">
            {repos.map((repo) => (
              <li key={repo.id}>
                <a href={repo.html_url} target="_blank" rel="noopener noreferrer">
                  {repo.name}
                </a>
                {repo.description && <p>{repo.description}</p>}
                <div className="repo-meta">
                  {repo.language && <span>{repo.language}</span>}
                  <span>★ {repo.stargazers_count}</span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
