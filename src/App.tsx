import { lazyWithReload } from './lib/chunkReload';
import { Suspense } from 'react';
import { Link, Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import SubjectPage from './pages/SubjectPage';

const TodayPage = lazyWithReload(() => import('./learn/TodayPage'));

export default function App() {
  return (
    <div className="app">
      <header className="topbar">
        <Link to="/" className="brand">
          <span className="logo">Ψ</span> Psychologie Lernapp
        </Link>
      </header>
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/heute"
            element={
              <Suspense fallback={<p className="muted">Lade …</p>}>
                <TodayPage />
              </Suspense>
            }
          />
          <Route path="/:semester/:subject" element={<SubjectPage />} />
          <Route path="*" element={<p>Seite nicht gefunden. <Link to="/">Zur Übersicht</Link></p>} />
        </Routes>
      </main>
    </div>
  );
}
