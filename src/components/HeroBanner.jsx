import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Play, Compass } from 'lucide-react';
import AnimatedBackground from './AnimatedBackground';

export default function HeroBanner() {
  return (
    <section className="relative min-h-[86vh] flex items-center justify-center overflow-hidden bg-gradient-to-b from-cinema-950 via-[#0d1226] to-cinema-950">
      {/* Antigravity SVG Layer */}
      <AnimatedBackground />

      {/* Decorative ambient gradients */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-cyan-500/15 via-violet-600/20 to-pink-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 text-center flex flex-col items-center">
        
        {/* Subtle Pill Badge */}
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md text-xs sm:text-sm text-cyan-300 font-medium mb-8 animate-float shadow-lg shadow-black/20">
          <span className="w-2 h-2 rounded-full bg-neon-cyan animate-ping shrink-0" />
          <span className="tracking-wide">Powered by TVMaze Live Database</span>
        </div>

        {/* Centered Main Heading */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight uppercase text-white leading-none mb-6">
          DISCOVER{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan via-neon-violet to-neon-magenta drop-shadow-[0_0_35px_rgba(139,92,246,0.3)]">
            MOVIES
          </span>
        </h1>

        {/* Short description text */}
        <p className="max-w-2xl text-base sm:text-lg md:text-xl text-slate-300/90 font-normal leading-relaxed mb-10 text-balance">
          Explore and discover your favorite movies from around the world.
        </p>

        {/* CTA Button with matching cosmic hover glow effect */}
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
          <Link
            to="/movies"
            id="hero-explore-btn"
            className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl font-bold text-base sm:text-lg text-white transition-all duration-300 w-full sm:w-auto overflow-hidden bg-gradient-to-r from-cyan-500 via-violet-600 to-pink-500 hover:from-cyan-400 hover:via-violet-500 hover:to-pink-400 shadow-[0_0_30px_rgba(6,182,212,0.4)] hover:shadow-[0_0_50px_rgba(236,72,153,0.7)] hover:scale-105 active:scale-95"
          >
            {/* Shimmer sweep effect */}
            <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/25 to-transparent ease-out" />
            
            <Compass className="w-5 h-5 transition-transform group-hover:rotate-45" />
            <span>Explore Now</span>
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </Link>

          <a
            href="#featured-preview"
            className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl font-semibold text-sm sm:text-base text-slate-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-all duration-200 w-full sm:w-auto"
          >
            <Play className="w-4 h-4 text-neon-cyan" />
            <span>Quick Highlights</span>
          </a>
        </div>

        {/* Feature Highlights micro-bar */}
        <div className="mt-16 sm:mt-20 grid grid-cols-3 gap-4 sm:gap-8 max-w-xl w-full pt-8 border-t border-white/10 text-slate-400 text-xs sm:text-sm">
          <div className="flex flex-col items-center">
            <span className="text-xl sm:text-2xl font-black text-white">50K+</span>
            <span>Global Shows</span>
          </div>
          <div className="flex flex-col items-center border-x border-white/10 px-2">
            <span className="text-xl sm:text-2xl font-black text-neon-cyan">
              Live
            </span>
            <span>Ratings & Reviews</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-xl sm:text-2xl font-black text-neon-violet">Instant</span>
            <span>Real-time Search</span>
          </div>
        </div>

      </div>
    </section>
  );
}
