import React from 'react';
import { Star, Calendar, Info, Film } from 'lucide-react';
import { extractYear, formatRating } from '../utils/helpers';

/**
 * MovieCard Component
 * Ultra-smooth, cinema-grade hover lift animation with subtle ambient glow and poster zoom.
 * Clean, stable, highly responsive, and professional UI experience.
 */
export default function MovieCard({ show, onSelect }) {
  const posterUrl = show.image?.medium || show.image?.original;
  const year = extractYear(show.premiered);
  const rating = show.rating?.average ? Number(show.rating.average).toFixed(1) : 'N/A';
  const genres = show.genres || [];

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelect(show);
    }
  };

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => onSelect(show)}
      onKeyDown={handleKeyDown}
      aria-label={`View details for ${show.name}`}
      className="group glass-card rounded-2xl overflow-hidden flex flex-col transition-all duration-300 ease-out hover:-translate-y-2.5 hover:shadow-[0_20px_40px_-12px_rgba(6,182,212,0.25)] hover:border-neon-cyan/50 focus:outline-none focus:ring-2 focus:ring-neon-cyan/60 border border-white/10 relative cursor-pointer select-none"
    >
      
      {/* Poster Image or Fallback Placeholder */}
      <div className="relative aspect-[2/3] w-full overflow-hidden bg-slate-900">
        {posterUrl ? (
          <img
            src={posterUrl}
            alt={show.name}
            loading="lazy"
            className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.style.display = 'none';
              e.currentTarget.nextSibling.style.display = 'flex';
            }}
          />
        ) : null}

        {/* Fallback stylized gradient poster when image is null or fails */}
        <div
          className={`w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-b from-slate-900 via-cinema-900 to-cinema-950 ${
            posterUrl ? 'hidden' : 'flex'
          }`}
        >
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-neon-violet mb-3 transition-transform duration-300 group-hover:scale-110">
            <Film className="w-10 h-10" />
          </div>
          <span className="text-sm font-semibold text-slate-300 line-clamp-2">
            {show.name}
          </span>
          <span className="text-xs text-slate-500 mt-1">No Image Available</span>
        </div>

        {/* Rating Badge floating over poster */}
        <div className="absolute top-3 right-3 z-10">
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-black/80 backdrop-blur-md border border-white/15 text-xs font-bold text-amber-300 shadow-lg transition-colors duration-300 group-hover:border-amber-400/40">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span>{rating}</span>
          </div>
        </div>

        {/* Year tag floating over poster */}
        <div className="absolute top-3 left-3 z-10">
          <div className="flex items-center gap-1 px-2.5 py-1 rounded-xl bg-black/80 backdrop-blur-md border border-white/15 text-xs font-semibold text-slate-300 shadow-lg transition-colors duration-300 group-hover:border-cyan-400/40">
            <Calendar className="w-3 h-3 text-neon-cyan" />
            <span>{year}</span>
          </div>
        </div>

        {/* Ambient Bottom Gradient on poster */}
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-cinema-950 via-cinema-950/60 to-transparent pointer-events-none" />
      </div>

      {/* Card Content Details */}
      <div className="p-4 sm:p-5 flex flex-col flex-1 justify-between bg-cinema-900/85">
        <div>
          {/* Genre badges */}
          {genres.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-2.5">
              {genres.slice(0, 2).map((genre) => (
                <span
                  key={genre}
                  className="text-[11px] font-medium px-2.5 py-0.5 rounded-md bg-white/5 border border-white/10 text-slate-400 transition-colors duration-300 group-hover:border-white/20"
                >
                  {genre}
                </span>
              ))}
              {genres.length > 2 && (
                <span className="text-[11px] text-slate-400 px-1 self-center">
                  +{genres.length - 2}
                </span>
              )}
            </div>
          )}

          {/* Show Title */}
          <h3
            className="text-base sm:text-lg font-bold text-white transition-colors duration-300 group-hover:text-neon-cyan line-clamp-1"
            title={show.name}
          >
            {show.name}
          </h3>

          {/* Network / Type Subtitle */}
          <div className="text-xs text-slate-400 mt-1 flex items-center gap-2">
            <span>{show.network?.name || show.webChannel?.name || show.type || 'TV Show'}</span>
            {show.status && (
              <>
                <span>•</span>
                <span className={show.status === 'Ended' ? 'text-slate-400' : 'text-emerald-400'}>
                  {show.status}
                </span>
              </>
            )}
          </div>
        </div>

        {/* "See Details" Action Button */}
        <div className="pt-4 mt-3 border-t border-white/5">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelect(show);
            }}
            id={`details-btn-${show.id}`}
            className="w-full py-2.5 px-4 rounded-xl text-xs sm:text-sm font-semibold text-slate-200 bg-white/5 hover:bg-gradient-to-r hover:from-cyan-500 hover:to-violet-600 hover:text-white border border-white/10 hover:border-transparent transition-all duration-300 flex items-center justify-center gap-2 group-hover:border-neon-cyan/40 group-hover:shadow-glow-cyan active:scale-95"
            aria-label={`See details for ${show.name}`}
          >
            <Info className="w-4 h-4 text-neon-cyan group-hover:text-white transition-colors duration-300" />
            <span>See Details</span>
          </button>
        </div>

      </div>
    </div>
  );
}
