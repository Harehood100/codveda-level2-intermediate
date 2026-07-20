import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header.jsx';
import Loader from './components/Loader.jsx';

// Route-level code splitting: each page is its own chunk, fetched only
// when the person actually navigates there, instead of all pages
// (and their dependencies) landing in one large initial bundle.
const Home = lazy(() => import('./pages/Home.jsx'));
const About = lazy(() => import('./pages/About.jsx'));
const Contact = lazy(() => import('./pages/Contact.jsx'));
const UserProfile = lazy(() => import('./pages/UserProfile.jsx'));
const NotFound = lazy(() => import('./pages/NotFound.jsx'));

export default function App() {
  return (
    <div className="app-shell">
      <Header />
      <main className="wrap">
        <Suspense fallback={<div className="page-section"><Loader label="Loading page…" /></div>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/user/:username" element={<UserProfile />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
    </div>
  );
}
