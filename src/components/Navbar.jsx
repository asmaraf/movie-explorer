import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Film, Menu, X, Clapperboard, Home } from 'lucide-react';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  // Listen to scroll to adjust background intensity
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const isActive = (path) => location.pathname === path;

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-cinema-950/90 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-black/40'
          : 'bg-cinema-950/60 backdrop-blur-md border-b border-white/5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Logo / Brand */}
          <Link
            to="/"
            id="brand-logo"
            className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan rounded-lg"
          >
            <div className="relative p-2 rounded-xl bg-gradient-to-tr from-cyan-500/20 to-purple-600/20 border border-white/10 group-hover:border-neon-cyan/50 transition-all duration-300 group-hover:scale-105">
              <Clapperboard className="w-6 h-6 text-neon-cyan transition-transform group-hover:rotate-6" />
              <div className="absolute inset-0 rounded-xl bg-neon-cyan/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <span className="text-xl sm:text-2xl font-black tracking-tight text-white flex items-center">
              Movie<span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan via-neon-violet to-neon-magenta">Explorer</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-2">
            <Link
              to="/"
              id="nav-home"
              className={`relative px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 flex items-center gap-2 group overflow-hidden border ${
                isActive('/')
                  ? 'text-white bg-white/15 border-white/20 shadow-[0_0_20px_rgba(255,255,255,0.12)]'
                  : 'text-slate-300 bg-slate-800/40 border-white/10 hover:text-white hover:border-neon-cyan/50 hover:bg-gradient-to-r hover:from-cyan-500/20 hover:to-violet-600/20 hover:shadow-glow-cyan hover:scale-105 active:scale-95'
              }`}
            >
              <Home className="w-4 h-4 text-neon-cyan transition-transform duration-300 group-hover:scale-110 group-hover:-translate-y-0.5" />
              <span className="relative z-10 transition-colors">Home</span>
              <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none" />
            </Link>

            <Link
              to="/movies"
              id="nav-movies"
              className={`relative px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 flex items-center gap-2 group ${
                isActive('/movies')
                  ? 'text-white bg-gradient-to-r from-neon-cyan/30 via-neon-violet/30 to-neon-magenta/30 border border-neon-cyan/40 shadow-glow-cyan'
                  : 'text-slate-200 bg-slate-800/60 hover:bg-gradient-to-r hover:from-cyan-500 hover:to-violet-600 hover:text-white hover:shadow-glow-cyan border border-white/10'
              }`}
            >
              <Film className="w-4 h-4 transition-transform group-hover:scale-110" />
              <span>Movies</span>
            </Link>
          </nav>

          {/* Mobile Hamburger Button */}
          <div className="md:hidden flex items-center">
            <button
              id="mobile-menu-btn"
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2.5 rounded-xl bg-slate-800/80 border border-white/10 text-slate-300 hover:text-white hover:bg-slate-700/80 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan"
              aria-label="Toggle navigation menu"
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden px-4 pt-2 pb-6 bg-cinema-900/95 backdrop-blur-2xl border-b border-white/10 animate-fadeIn">
          <div className="flex flex-col gap-2">
            <Link
              to="/"
              id="mobile-nav-home"
              className={`px-4 py-3 rounded-xl text-base font-medium flex items-center gap-2.5 transition-all ${
                isActive('/')
                  ? 'text-white bg-gradient-to-r from-cyan-500/20 to-violet-600/20 border border-neon-cyan/40 font-semibold'
                  : 'text-slate-300 hover:text-white hover:bg-white/5 border border-transparent'
              }`}
            >
              <Home className="w-5 h-5 text-neon-cyan" />
              <span>Home</span>
            </Link>
            <Link
              to="/movies"
              id="mobile-nav-movies"
              className={`px-4 py-3 rounded-xl text-base font-medium flex items-center justify-between transition-all ${
                isActive('/movies')
                  ? 'text-white bg-gradient-to-r from-neon-cyan/30 to-neon-violet/30 border border-neon-cyan/30'
                  : 'text-white bg-gradient-to-r from-cyan-600 to-violet-600 shadow-glow-cyan'
              }`}
            >
              <span className="flex items-center gap-2">
                <Film className="w-5 h-5" />
                Explore Movies
              </span>
              <span className="text-xs uppercase tracking-wider font-bold px-2 py-0.5 rounded-full bg-white/20">
                Browse
              </span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
