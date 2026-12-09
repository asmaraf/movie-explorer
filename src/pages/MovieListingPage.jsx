import React, { useState, useEffect, useCallback, useRef } from 'react';
import Navbar from '../components/Navbar';
import SearchBar from '../components/SearchBar';
import MovieGrid from '../components/MovieGrid';
import MovieModal from '../components/MovieModal';
import Footer from '../components/Footer';
import { fetchShows, searchShows } from '../services/api';

export default function MovieListingPage() {
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [shows, setShows] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedShow, setSelectedShow] = useState(null);

  // Cache default shows so returning to empty search doesn't refetch unnecessarily
  const defaultShowsRef = useRef(null);

  // Keep page title synced with active search query
  useEffect(() => {
    const trimmed = debouncedQuery.trim();
    document.title = trimmed
      ? `"${trimmed}" — Search | MovieExplorer`
      : 'Browse Movies & Shows | MovieExplorer';

    return () => {
      document.title = 'MovieExplorer | Discover Your Next Favorite Show';
    };
  }, [debouncedQuery]);

  // Debounce query input by 350ms
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedQuery(query);
    }, 350);

    return () => {
      clearTimeout(handler);
    };
  }, [query]);

  // Fetch shows based on debounced query
  const loadData = useCallback(async (searchQuery) => {
    setIsLoading(true);
    setError(null);

    try {
      const trimmed = searchQuery.trim();
      if (!trimmed) {
        // If we already cached default shows, use them
        if (defaultShowsRef.current) {
          setShows(defaultShowsRef.current);
          setIsLoading(false);
          return;
        }
        const data = await fetchShows();
        defaultShowsRef.current = data;
        setShows(data);
      } else {
        const results = await searchShows(trimmed);
        setShows(results);
      }
    } catch (err) {
      console.error('Error fetching shows in MovieListingPage:', err);
      setError(err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Trigger search whenever debouncedQuery changes
  useEffect(() => {
    loadData(debouncedQuery);
  }, [debouncedQuery, loadData]);

  // Handle manual retry
  const handleRetry = () => {
    loadData(debouncedQuery);
  };

  // Handle clearing search
  const handleClearSearch = () => {
    setQuery('');
    setDebouncedQuery('');
  };

  return (
    <div className="min-h-screen flex flex-col bg-cinema-950 text-slate-100">
      {/* Sticky Navbar */}
      <Navbar />

      {/* Sticky Search Bar */}
      <SearchBar
        query={query}
        onChange={setQuery}
        onClear={handleClearSearch}
        isLoading={isLoading}
        totalResults={shows.length}
      />

      {/* Main Content Area: Responsive Movie Grid */}
      <main className="flex-1">
        <MovieGrid
          shows={shows}
          isLoading={isLoading}
          error={error}
          onRetry={handleRetry}
          onSelectShow={(show) => setSelectedShow(show)}
          onClearSearch={handleClearSearch}
          query={query}
        />
      </main>

      {/* Movie Details Modal */}
      <MovieModal
        show={selectedShow}
        onClose={() => setSelectedShow(null)}
      />

      {/* Footer */}
      <Footer />
    </div>
  );
}
