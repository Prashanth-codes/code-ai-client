import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50 text-slate-800">
        <header className="bg-slate-900 text-white">
          <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
            <Link to="/" className="flex items-center gap-3">
              <svg className="w-8 h-8 text-amber-400" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
              </svg>
              <h1 className="text-lg font-semibold">Code Analyzer</h1>
            </Link>
            <nav className="text-sm opacity-80">
              <a href="https://github.com" className="hover:underline">GitHub</a>
            </nav>
          </div>
        </header>

        <main className="max-w-5xl mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/results/:id" element={<Dashboard />} />
          </Routes>
        </main>

        <footer className="bg-white border-t mt-8">
          <div className="max-w-5xl mx-auto px-4 py-4 text-sm text-slate-500">MERN Analyzer • Tailwind UI</div>
        </footer>
      </div>
    </BrowserRouter>
  );
}
