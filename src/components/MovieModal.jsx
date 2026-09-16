import React, { useEffect } from 'react';
import { X, Star, Calendar, Globe, Clock, Tv, Film, ExternalLink, ShieldCheck } from 'lucide-react';
import { stripHtmlTags, extractYear, formatRating } from '../utils/helpers';

/**
 * MovieModal Component
 * Cinema details dialog with backdrop blur, smooth animation, and body scroll lock
 */
export default function MovieModal({ show, onClose }) {
  // Body scroll lock and ESC key handling
  useEffect(() => {
    if (!show) return;

    // Prevent body scrolling
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Handle Escape key
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [show, onClose]);

  if (!show) return null;

  const posterUrl = show.image?.original || show.image?.medium;
  const year = extractYear(show.premiered);
  const ratingText = formatRating(show.rating?.average);
  const cleanSummary = stripHtmlTags(show.summary);
  const networkName = show.network?.name || show.webChannel?.name || 'Unknown Network';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      {/* Dark backdrop overlay with blur (click outside to close) */}
      <div
        id="modal-backdrop"
        onClick={onClose}
        className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity animate-fadeIn cursor-pointer"
        aria-hidden="true"
      />

      {/* Modal Dialog Container */}
      <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto glass-panel rounded-3xl border border-white/15 bg-cinema-900 shadow-2xl shadow-black/80 z-10 animate-scaleIn my-auto">
        
        {/* Top-right close button */}
        <button
          id="modal-close-btn"
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-black/60 hover:bg-black/90 text-slate-300 hover:text-white border border-white/10 hover:border-neon-cyan/50 backdrop-blur-md transition-all duration-200 hover:rotate-90"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-0">
          
          {/* Left / Poster Column */}
          <div className="md:col-span-5 relative bg-slate-950 flex items-center justify-center overflow-hidden min-h-[320px] md:min-h-[500px]">
            {posterUrl ? (
              <img
                src={posterUrl}
                alt={show.name}
                className="w-full h-full object-cover object-center max-h-[550px]"
              />
            ) : (
              <div className="flex flex-col items-center justify-center p-8 text-center text-slate-500">
                <Film className="w-16 h-16 text-slate-600 mb-2" />
                <span className="text-sm font-semibold">No Poster Available</span>
              </div>
            )}
            {/* Soft edge gradient */}
            <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-transparent via-transparent to-cinema-900/90 pointer-events-none" />
          </div>

          {/* Right / Details Column */}
          <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
            
            <div>
              {/* Header Badges: Rating & Status */}
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-300 font-bold text-sm">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span>{ratingText}</span>
                </div>

                {show.status && (
                  <span className="px-3 py-1 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 font-medium text-xs">
                    {show.status}
                  </span>
                )}

                {show.type && (
                  <span className="px-3 py-1 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-300 font-medium text-xs">
                    {show.type}
                  </span>
                )}
              </div>

              {/* Title */}
              <h2
                id="modal-title"
                className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight mb-3"
              >
                {show.name}
              </h2>

              {/* Genres Pills */}
              {show.genres && show.genres.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-5">
                  {show.genres.map((genre) => (
                    <span
                      key={genre}
                      className="px-3 py-1 rounded-lg text-xs font-semibold bg-white/5 border border-white/10 text-slate-300 hover:border-neon-cyan/40 transition-colors"
                    >
                      {genre}
                    </span>
                  ))}
                </div>
              )}

              {/* Summary / Overview */}
              <div className="mb-6">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Storyline / Overview
                </h4>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-h-48 overflow-y-auto pr-2 custom-scrollbar">
                  {cleanSummary}
                </p>
              </div>

              {/* Meta Grid: Network, Language, Premiered, Runtime */}
              <div className="grid grid-cols-2 sm:grid-cols-2 gap-3 p-4 rounded-2xl bg-white/[0.03] border border-white/5 text-xs sm:text-sm mb-6">
                
                <div className="flex items-center gap-2.5">
                  <Tv className="w-4 h-4 text-neon-cyan shrink-0" />
                  <div>
                    <span className="block text-slate-500 text-[11px] uppercase tracking-wider">Network</span>
                    <span className="font-medium text-white truncate block">{networkName}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <Globe className="w-4 h-4 text-neon-violet shrink-0" />
                  <div>
                    <span className="block text-slate-500 text-[11px] uppercase tracking-wider">Language</span>
                    <span className="font-medium text-white">{show.language || 'English'}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <Calendar className="w-4 h-4 text-neon-magenta shrink-0" />
                  <div>
                    <span className="block text-slate-500 text-[11px] uppercase tracking-wider">Premiered</span>
                    <span className="font-medium text-white">{show.premiered || 'N/A'}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-neon-gold shrink-0" />
                  <div>
                    <span className="block text-slate-500 text-[11px] uppercase tracking-wider">Runtime</span>
                    <span className="font-medium text-white">
                      {show.averageRuntime || show.runtime ? `${show.averageRuntime || show.runtime} mins` : 'N/A'}
                    </span>
                  </div>
                </div>

              </div>
            </div>

            {/* Modal Footer Actions */}
            <div className="flex items-center justify-between gap-4 pt-4 border-t border-white/10">
              {show.officialSite ? (
                <a
                  href={show.officialSite}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-xs sm:text-sm text-neon-cyan bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 transition-all hover:scale-105"
                >
                  <span>Official Website</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              ) : (
                <span className="text-xs text-slate-500 italic">No official website listed</span>
              )}

              <button
                onClick={onClose}
                className="px-5 py-2.5 rounded-xl font-semibold text-xs sm:text-sm text-white bg-slate-800 hover:bg-slate-700 transition-colors"
              >
                Close
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
