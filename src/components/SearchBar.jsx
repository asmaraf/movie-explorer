import React from 'react';
import { Search, X, Loader2 } from 'lucide-react';

/**
 * SearchBar component
 * Sticky search input with icon, clear button, and debounce indicator
 */
export default function SearchBar({
  query,
  onChange,
  onClear,
  isLoading,
  totalResults,
}) {
  return (
    <div className="sticky top-16 sm:top-20 z-30 py-4 backdrop-blur-xl bg-cinema-950/85 border-b border-white/10 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative max-w-2xl mx-auto">
          
          {/* Search Icon / Loader */}
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
            {isLoading ? (
              <Loader2 className="w-5 h-5 animate-spin text-neon-cyan" />
            ) : (
              <Search className="w-5 h-5 text-slate-400" />
            )}
          </div>

          {/* Input field */}
          <input
            id="movie-search-input"
            type="text"
            value={query}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Escape' && query) {
                onClear();
              }
            }}
            placeholder="Search for a movie or TV show (e.g. Batman, Friends, Witcher)..."
            className="w-full pl-12 pr-12 py-3.5 sm:py-4 rounded-2xl bg-cinema-900/90 border border-white/10 text-white placeholder-slate-400 text-sm sm:text-base shadow-xl shadow-black/40 focus:outline-none focus:border-neon-cyan focus:ring-2 focus:ring-neon-cyan/40 transition-all"
            autoComplete="off"
            aria-label="Search movies"
          />

          {/* Clear button */}
          {query && (
            <button
              id="clear-search-btn"
              type="button"
              onClick={onClear}
              className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-white transition-colors"
              aria-label="Clear search"
              title="Clear search"
            >
              <div className="p-1 rounded-full bg-white/10 hover:bg-white/20 transition-colors">
                <X className="w-4 h-4" />
              </div>
            </button>
          )}

        </div>

        {/* Results metadata info bar */}
        <div className="max-w-2xl mx-auto mt-2 flex items-center justify-between text-xs text-slate-400 px-2">
          <span>
            {query ? (
              <>
                Search results for <span className="text-neon-cyan font-medium">"{query}"</span>
              </>
            ) : (
              <span>Showing popular & featured shows</span>
            )}
          </span>
          {typeof totalResults === 'number' && (
            <span className="font-mono text-slate-400">
              {totalResults} {totalResults === 1 ? 'show' : 'shows'} found
            </span>
          )}
        </div>

      </div>
    </div>
  );
}
