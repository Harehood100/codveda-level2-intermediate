import axios from 'axios';

const client = axios.create({
  baseURL: 'https://api.github.com',
  headers: { Accept: 'application/vnd.github+json' },
});

/**
 * Search GitHub users by login/name fragment.
 * Accepts an AbortSignal so callers can cancel stale requests
 * when the search term changes before the previous call resolves.
 */
export async function searchUsers(query, { signal, perPage = 12 } = {}) {
  const { data } = await client.get('/search/users', {
    params: { q: query, per_page: perPage },
    signal,
  });
  return data.items;
}

export async function getUser(username, { signal } = {}) {
  const { data } = await client.get(`/users/${username}`, { signal });
  return data;
}

export async function getUserRepos(username, { signal, perPage = 5 } = {}) {
  const { data } = await client.get(`/users/${username}/repos`, {
    params: { sort: 'updated', per_page: perPage },
    signal,
  });
  return data;
}

/** Turns raw Axios/GitHub errors into a short, user-facing message. */
export function describeApiError(error) {
  if (axios.isCancel(error)) return null;
  const status = error?.response?.status;
  if (status === 403) return 'GitHub API rate limit reached — wait a minute and try again.';
  if (status === 404) return 'No user found with that username.';
  if (status === 422) return 'Enter at least one character to search.';
  return 'Something went wrong reaching GitHub. Check your connection and try again.';
}
