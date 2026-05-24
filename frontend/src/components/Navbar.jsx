import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Menu, X, Heart, LogOut, LogIn, UserPlus } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsOpen(false);
  };

  return (
    <nav className="bg-slate-50 border-b border-slate-200 sticky top-0 z-40 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center gap-3">
            <div className="h-11 w-11 rounded-3xl bg-gradient-to-r from-indigo-600 to-violet-500 shadow-lg flex items-center justify-center text-white text-lg font-bold">
              R
            </div>
            <div>
              <p className="text-lg font-semibold text-slate-900">RentEase</p>
              <p className="text-sm text-slate-500">Modern rental experience</p>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-slate-700 hover:text-indigo-600 transition font-medium">
              Home
            </Link>
            <Link to="/browse" className="text-slate-700 hover:text-indigo-600 transition font-medium">
              Browse
            </Link>
            <Link to="/dashboard" className="text-slate-700 hover:text-indigo-600 transition font-medium">
              Dashboard
            </Link>
            <div className="flex items-center gap-3">
              {user ? (
                <>
                  <Link to="/wishlist" className="text-slate-700 hover:text-indigo-600 transition flex items-center gap-2">
                    <Heart size={18} /> Wishlist
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-500 px-4 py-2 text-white font-semibold shadow-lg hover:shadow-2xl transition-all duration-300"
                  >
                    <LogOut size={16} /> Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="text-slate-700 hover:text-indigo-600 transition font-medium"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-500 px-4 py-2 text-white font-semibold shadow-lg hover:shadow-2xl transition-all duration-300"
                  >
                    <UserPlus size={16} /> Register
                  </Link>
                </>
              )}
            </div>
          </div>

          <button
            className="md:hidden inline-flex items-center justify-center rounded-full border border-slate-200 bg-white p-2 shadow-sm text-slate-700 hover:bg-slate-100 transition"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden mt-4 space-y-3 pb-4">
            <Link to="/" onClick={() => setIsOpen(false)} className="block rounded-2xl px-4 py-3 text-slate-700 hover:bg-slate-100 transition">
              Home
            </Link>
            <Link to="/browse" onClick={() => setIsOpen(false)} className="block rounded-2xl px-4 py-3 text-slate-700 hover:bg-slate-100 transition">
              Browse
            </Link>
            <Link to="/dashboard" onClick={() => setIsOpen(false)} className="block rounded-2xl px-4 py-3 text-slate-700 hover:bg-slate-100 transition">
              Dashboard
            </Link>
            {user ? (
              <>
                <Link to="/wishlist" onClick={() => setIsOpen(false)} className="block rounded-2xl px-4 py-3 text-slate-700 hover:bg-slate-100 transition">
                  Wishlist
                </Link>
                <button
                  onClick={handleLogout}
                  className="w-full rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-500 px-4 py-3 text-white font-semibold shadow-lg hover:shadow-2xl transition-all duration-300"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => setIsOpen(false)}
                  className="block rounded-2xl px-4 py-3 text-slate-700 hover:bg-slate-100 transition"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  onClick={() => setIsOpen(false)}
                  className="block rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-500 px-4 py-3 text-white font-semibold shadow-lg hover:shadow-2xl transition-all duration-300"
                >
                  Register
                </Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
