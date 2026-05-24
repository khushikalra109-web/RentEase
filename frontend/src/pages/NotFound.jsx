import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4 py-20">
      <div className="rounded-[2rem] bg-white p-12 text-center shadow-2xl shadow-slate-200/70">
        <h1 className="text-6xl font-bold text-slate-900 mb-4">404</h1>
        <p className="text-xl text-slate-600 mb-8">Oops! The page you are looking for does not exist.</p>
        <Link
          to="/"
          className="inline-flex rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-500 px-8 py-3 text-white font-semibold shadow-lg shadow-indigo-500/20 transition hover:-translate-y-0.5"
        >
          Go Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
