export default function About() {
  return (
    <section className="page-section">
      <div className="page-head">
        <p className="eyebrow">About</p>
        <h1>What Orbit does.</h1>
        <p className="page-sub">
          Orbit is a small single-page app for searching GitHub users and getting a
          fast read on their public profile — followers, repos, and recent activity —
          without bouncing between GitHub pages.
        </p>
      </div>

      <div className="about-grid">
        <div className="about-card">
          <p className="eyebrow">Routing</p>
          <p>
            Built with React Router, so moving between Home, a user's profile,
            About, and Contact never triggers a full page reload.
          </p>
        </div>
        <div className="about-card">
          <p className="eyebrow">Data</p>
          <p>
            Pulls live from the public GitHub REST API using Axios, with debounced
            search input and cancellation of stale requests as you type.
          </p>
        </div>
        <div className="about-card">
          <p className="eyebrow">State</p>
          <p>
            Favorited profiles are held in React Context and persisted locally,
            so they follow you across every page of the app.
          </p>
        </div>
      </div>
    </section>
  );
}
