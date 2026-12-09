import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import HeroBanner from '../components/HeroBanner';
import Footer from '../components/Footer';
import MovieCard from '../components/MovieCard';
import MovieModal from '../components/MovieModal';
import SkeletonCard from '../components/SkeletonCard';
import { fetchShows } from '../services/api';
import { ArrowRight, Flame, Film } from 'lucide-react';

export default function HomePage() {
  const [featuredShows, setFeaturedShows] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedShow, setSelectedShow] = useState(null);

  useEffect(() => {
    let isMounted = true;

    async function loadFeatured() {
      try {
        setIsLoading(true);
        const allShows = await fetchShows();
        if (isMounted) {
          // Sort by rating or select popular picks
          const topRated = [...allShows]
            .filter((s) => s.rating?.average && s.image?.medium)
            .sort((a, b) => (b.rating?.average || 0) - (a.rating?.average || 0))
            .slice(0, 4);
          setFeaturedShows(topRated);
        }
      } catch (err) {
        console.error('Failed to load featured preview on homepage:', err);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    }

    loadFeatured();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-cinema-950 text-slate-100">
      {/* Sticky Navbar */}
      <Navbar />

      {/* Hero Banner with Antigravity Glow SVG */}
      <HeroBanner />

      {/* Featured Preview Section */}
      <section id="featured-preview" className="py-16 sm:py-24 relative overflow-hidden bg-cinema-900/40 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-neon-cyan/10 border border-neon-cyan/20 text-xs font-semibold text-neon-cyan mb-2">
                <Flame className="w-3.5 h-3.5 text-neon-gold" />
                <span>Top Rated Picks</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                Featured Highlights
              </h2>
              <p className="text-slate-400 text-sm mt-1">
                Highest rated series and films currently trending across the globe.
              </p>
            </div>

            <Link
              to="/movies"
              className="inline-flex items-center gap-2 text-sm font-bold text-neon-cyan hover:text-cyan-300 transition-colors group shrink-0"
            >
              <span>Explore All Titles</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Grid Preview */}
          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {Array.from({ length: 4 }).map((_, idx) => (
                <SkeletonCard key={idx} />
              ))}
            </div>
          ) : featuredShows.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 py-2">
              {featuredShows.map((show) => (
                <MovieCard
                  key={show.id}
                  show={show}
                  onSelect={(s) => setSelectedShow(s)}
                />
              ))}
            </div>
          ) : (
            <div className="py-12 text-center rounded-2xl bg-white/5 border border-white/10">
              <Film className="w-10 h-10 text-slate-500 mx-auto mb-3" />
              <p className="text-slate-400 text-sm">
                Featured highlights are temporarily unavailable. Browse all titles instead.
              </p>
            </div>
          )}

          {/* Bottom Banner CTA */}
          <div className="mt-16 p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-cinema-900 via-purple-950/40 to-cinema-900 border border-white/10 relative overflow-hidden text-center flex flex-col items-center">
            <div className="absolute inset-0 bg-radial from-neon-cyan/10 via-transparent to-transparent pointer-events-none" />
            <h3 className="text-2xl sm:text-3xl font-black text-white mb-3">
              Ready to Explore Thousands of Shows?
            </h3>
            <p className="text-slate-400 text-sm sm:text-base max-w-xl mb-6">
              Search by title, filter by genres, check premiere dates and ratings from the TVMaze database.
            </p>
            <Link
              to="/movies"
              className="px-8 py-3.5 rounded-xl font-bold text-white bg-gradient-to-r from-cyan-500 to-violet-600 hover:from-cyan-400 hover:to-violet-500 shadow-glow-cyan hover:scale-105 transition-all"
            >
              Start Exploring Movies
            </Link>
          </div>

        </div>
      </section>

      {/* Details Modal */}
      <MovieModal
        show={selectedShow}
        onClose={() => setSelectedShow(null)}
      />

      {/* Footer */}
      <Footer />
    </div>
  );
}
