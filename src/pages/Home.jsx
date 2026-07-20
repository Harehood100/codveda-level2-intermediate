import { useEffect, useRef, useState } from 'react';
import { searchUsers, describeApiError } from '../api/github.js';
import { useDebounce } from '../hooks/useDebounce.js';
import UserCard from '../components/UserCard.jsx';
import Loader from '../components/Loader.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';

export default function Home() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [error, setError] = useState('');
  const debouncedQuery = useDebounce(query, 400);
  const controllerRef = useRef(null);

  useEffect(() => {
    const trimmed = debouncedQuery.trim();

    // Cancel any in-flight request before starting a new one, so a slow
    // response for an old query can't overwrite fresher results.
    if (controllerRef.current) controllerRef.current.abort();

    if (!trimmed) {
      setResults([]);
      setStatus('idle');
      setError('');
      return;
    }

    const controller = new AbortController();
    controllerRef.current = controller;

    setStatus('loading');
    setError('');

    searchUsers(trimmed, { signal: controller.signal })
      .then((items) => {
        setResults(items);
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
  }, [debouncedQuery]);

  return (
    <section className="page-section">
      <div className="page-head">
        <p className="eyebrow">GitHub profile explorer</p>
        <h1>Find anyone on GitHub.</h1>
        <p className="page-sub">
          Search by username, save the profiles you want to revisit, and pull up
          their repos and stats — all without leaving the page.
        </p>
      </div>

      <div className="search-bar">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <circle cx="7" cy="7" r="5.2" stroke="currentColor" strokeWidth="1.4" />
          <path d="M11 11L14.5 14.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search a GitHub username…"
          aria-label="Search GitHub users"
          autoComplete="off"
        />
      </div>

      <div className="results-area">
        {status === 'loading' && <Loader label="Searching GitHub…" />}
        {status === 'error' && <ErrorMessage message={error} />}

        {status === 'success' && results.length === 0 && (
          <p className="empty-state">No users matched “{debouncedQuery.trim()}”.</p>
        )}

        {status === 'idle' && (
          <p className="empty-state">Start typing to search GitHub users.</p>
        )}

        {results.length > 0 && (
          <ul className="user-grid">
            {results.map((user) => (
              <UserCard key={user.id} user={user} />
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
