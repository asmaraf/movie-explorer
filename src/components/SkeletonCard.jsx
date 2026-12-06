import React from 'react';

export default function SkeletonCard() {
  return (
    <div
      aria-hidden="true"
      role="presentation"
      className="glass-card rounded-2xl overflow-hidden flex flex-col border border-white/5 animate-pulse"
    >
      {/* Poster Skeleton */}
      <div className="relative aspect-[2/3] w-full bg-slate-800/80 animate-shimmer" />

      {/* Card Content Skeleton */}
      <div className="p-4 flex flex-col flex-1 gap-3">
        {/* Title */}
        <div className="h-5 bg-slate-800 rounded-md w-3/4 animate-shimmer" />
        
        {/* Year and Rating */}
        <div className="flex items-center justify-between">
          <div className="h-4 bg-slate-800 rounded w-16 animate-shimmer" />
          <div className="h-4 bg-slate-800 rounded w-14 animate-shimmer" />
        </div>

        {/* Tags */}
        <div className="flex gap-1.5 pt-1">
          <div className="h-5 bg-slate-800/70 rounded-full w-14 animate-shimmer" />
          <div className="h-5 bg-slate-800/70 rounded-full w-16 animate-shimmer" />
        </div>

        {/* Button */}
        <div className="mt-auto pt-3">
          <div className="h-10 bg-slate-800 rounded-xl w-full animate-shimmer" />
        </div>
      </div>
    </div>
  );
}
