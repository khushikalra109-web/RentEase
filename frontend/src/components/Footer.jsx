import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-slate-200 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <Link to="/" className="text-white text-2xl font-bold inline-flex items-center gap-2">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-3xl bg-gradient-to-r from-indigo-600 to-violet-500 text-white shadow-lg">
                R
              </span>
              RentEase
            </Link>
            <p className="mt-4 text-sm text-slate-400 max-w-[320px]">
              A modern rental platform to help tenants and owners connect with clean, reliable property listings.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Explore</h3>
            <ul className="space-y-3 text-slate-400 text-sm">
              <li><Link to="/browse" className="hover:text-white transition">Browse Properties</Link></li>
              <li><Link to="/dashboard" className="hover:text-white transition">Dashboard</Link></li>
              <li><Link to="/wishlist" className="hover:text-white transition">Wishlist</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Contact</h3>
            <p className="text-slate-400 text-sm">Need help? Reach out to us anytime.</p>
            <p className="mt-4 text-sm text-slate-300">support@rentease.com</p>
            <p className="text-sm text-slate-300">+91 98765 43210</p>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-10 pt-6 text-slate-500 text-sm text-center">
          © {new Date().getFullYear()} RentEase. Crafted for modern rentals.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
