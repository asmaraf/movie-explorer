import React, { useState, useMemo, useEffect } from 'react';
import MovieCard from './MovieCard';
import SkeletonCard from './SkeletonCard';
import { Film, AlertCircle, RefreshCw, Filter } from 'lucide-react';

/**
 * MovieGrid Component
 * Renders responsive grid with loading skeletons, empty states, and error handling
 */
export default function MovieGrid({
  shows,
  isLoading,
  error,
  onRetry,
  onSelectShow,
  onClearSearch,
  query,
}) {
  const [selectedGenre, setSelectedGenre] = useState('All');

  // Reset genre filter when search query changes
  useEffect(() => {
    setSelectedGenre('All');
  }, [query]);

  // Extract unique genres for quick filter pill bar
  const availableGenres = useMemo(() => {
    const genreSet = new Set();
    shows.forEach((show) => {
      if (Array.isArray(show.genres)) {
        show.genres.forEach((g) => genreSet.add(g));
      }
    });
    return ['All', ...Array.from(genreSet).sort()];
  }, [shows]);

  // Filter shows by selected genre pill if active
  const filteredShows = useMemo(() => {
    if (selectedGenre === 'All') return shows;
    return shows.filter(
      (show) => Array.isArray(show.genres) && show.genres.includes(selectedGenre)
    );
  }, [shows, selectedGenre]);

  // Loading State with Skeletons
  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div className="h-6 w-48 bg-slate-800 rounded animate-shimmer" />
          <div className="h-6 w-24 bg-slate-800 rounded animate-shimmer" />
        </div>
        {/* Responsive CSS Grid: 1 col mobile, 2 col tablet, 3-4+ col desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, idx) => (
            <SkeletonCard key={idx} />
          ))}
        </div>
      </div>
    );
  }

  // Error State
  if (error) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <div className="p-4 rounded-3xl bg-rose-500/10 border border-rose-500/20 inline-flex mb-4 text-rose-400">
          <AlertCircle className="w-12 h-12" />
        </div>
        <h3 className="text-2xl font-bold text-white mb-2">Unable to Load Shows</h3>
        <p className="text-slate-400 text-sm mb-6 leading-relaxed">
          {error.message || 'An unexpected error occurred while communicating with the TVMaze API.'}
        </p>
        <button
          type="button"
          onClick={onRetry}
          id="retry-btn"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-white bg-gradient-to-r from-cyan-500 to-violet-600 hover:from-cyan-400 hover:to-violet-500 shadow-glow-cyan transition-all"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Try Again</span>
        </button>
      </div>
    );
  }

  // Empty Search Results State
  if (shows.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-24 text-center">
        <div className="p-4 rounded-3xl bg-slate-800/80 border border-white/10 inline-flex mb-4 text-slate-400">
          <Film className="w-12 h-12 text-neon-cyan" />
        </div>
        <h3 className="text-2xl font-bold text-white mb-2">No Movies or Shows Found</h3>
        <p className="text-slate-400 text-sm mb-6">
          We couldn't find any results matching <span className="text-neon-cyan font-semibold">"{query}"</span>.
          Try searching for another keyword or browse popular titles.
        </p>
        {onClearSearch && (
          <button
            type="button"
            onClick={onClearSearch}
            id="empty-clear-btn"
            className="px-6 py-3 rounded-xl font-bold text-white bg-slate-800 hover:bg-slate-700 border border-white/10 transition-colors"
          >
            Clear Search & Show All
          </button>
        )}
      </div>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Optional Genre Filter Bar */}
      {availableGenres.length > 2 && (
        <div className="mb-8 flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-400 mr-2 shrink-0">
            <Filter className="w-3.5 h-3.5 text-neon-cyan" />
            <span>Genre:</span>
          </div>
          {availableGenres.slice(0, 10).map((genre) => (
            <button
              key={genre}
              type="button"
              aria-pressed={selectedGenre === genre}
              onClick={() => setSelectedGenre(genre)}
              className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                selectedGenre === genre
                  ? 'bg-gradient-to-r from-neon-cyan to-neon-violet text-white shadow-glow-cyan'
                  : 'bg-white/5 hover:bg-white/10 text-slate-300 border border-white/5'
              }`}
            >
              {genre}
            </button>
          ))}
        </div>
      )}

      {/* Responsive CSS Grid: 1 col mobile, 2 col tablet, 3-4+ col desktop */}
      <div
        id="movie-grid"
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8 py-2"
      >
        {filteredShows.map((show) => (
          <MovieCard
            key={show.id}
            show={show}
            onSelect={onSelectShow}
          />
        ))}
      </div>

    </section>
  );
}
