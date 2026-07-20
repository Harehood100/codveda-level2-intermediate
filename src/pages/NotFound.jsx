import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="page-section">
      <div className="page-head">
        <p className="eyebrow">404</p>
        <h1>Nothing out here.</h1>
        <p className="page-sub">That page doesn't exist. Head back and try a search.</p>
        <Link to="/" className="btn btn-primary" style={{ marginTop: 24, display: 'inline-flex' }}>
          Back to Orbit
        </Link>
      </div>
    </section>
  );
}
