import React from 'react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-slate-50">
      <div className="absolute inset-0 bg-gradient-to-tr from-indigo-600 via-violet-500 to-pink-500 opacity-10" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex rounded-full bg-indigo-100 px-4 py-1 text-sm font-semibold text-indigo-700 shadow-sm">
              Modern rentals for every lifestyle
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
              Find your next home with confidence.
            </h1>
            <p className="max-w-xl text-lg text-slate-600 leading-8">
              Browse premium rental listings, save favorites, and connect with trusted owners — all in one clean, user-friendly experience.
            </p>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <Link to="/browse" className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-500 px-8 py-3 text-white text-base font-semibold shadow-lg shadow-indigo-500/20 hover:shadow-2xl transition-all duration-300">
                Browse Properties
              </Link>
              <Link to="/register" className="inline-flex items-center justify-center rounded-2xl border border-slate-200 bg-white px-8 py-3 text-slate-900 text-base font-semibold shadow-sm hover:bg-slate-50 transition">
                Sign Up Free
              </Link>
            </div>
          </div>

          <div className="rounded-[2rem] bg-white p-6 shadow-2xl shadow-slate-200/70 ring-1 ring-slate-200">
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-3xl overflow-hidden bg-slate-100">
                <img src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80" alt="Modern apartment" className="h-48 w-full object-cover" />
              </div>
              <div className="rounded-3xl overflow-hidden bg-slate-100">
                <img src="https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=800&q=80" alt="Living room" className="h-48 w-full object-cover" />
              </div>
            </div>
            <div className="mt-6 space-y-4">
              <div className="rounded-3xl bg-indigo-50 p-4">
                <p className="text-sm font-semibold text-indigo-700">Trusted by renters</p>
                <p className="mt-1 text-sm text-slate-600">Verified listings and modern amenities.</p>
              </div>
              <div className="rounded-3xl bg-violet-50 p-4">
                <p className="text-sm font-semibold text-violet-700">Flexible booking</p>
                <p className="mt-1 text-sm text-slate-600">Easy communication with owners and smooth booking flow.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
