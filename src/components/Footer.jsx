import React from 'react';
import { Link } from 'react-router-dom';
import { Clapperboard, Github, Twitter, Heart, Film } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-cinema-950 border-t border-white/10 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Brand Info */}
          <div className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-left">
            <div className="p-2 rounded-xl bg-slate-900 border border-white/10 text-neon-cyan">
              <Clapperboard className="w-5 h-5" />
            </div>
            <div>
              <span className="text-lg font-bold text-white tracking-tight">
                Movie<span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan to-neon-violet">Explorer</span>
              </span>
              <p className="text-xs text-slate-500 mt-0.5">
                Your portal to cinema and television from around the world.
              </p>
            </div>
          </div>

          {/* Center Links */}
          <div className="flex items-center gap-6 text-sm font-medium text-slate-400">
            <Link to="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <Link to="/movies" className="hover:text-neon-cyan transition-colors">
              Movies
            </Link>
            <a
              href="https://www.tvmaze.com/api"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors flex items-center gap-1"
            >
              TVMaze API
            </a>
          </div>

          {/* Social Icons & Copyright */}
          <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-right">
            <div className="flex items-center gap-3">
              <a
                href="https://github.com/asmaraf/movie-explorer"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub repository"
                className="p-2 rounded-lg bg-white/5 hover:bg-white/10 hover:text-white text-slate-400 transition-all hover:scale-110"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Twitter profile"
                className="p-2 rounded-lg bg-white/5 hover:bg-white/10 hover:text-white text-slate-400 transition-all hover:scale-110"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>
            <span className="text-xs text-slate-500">
              © 2026 MovieExplorer. All rights reserved.
            </span>
          </div>

        </div>
      </div>
    </footer>
  );
}
