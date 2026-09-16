import React from 'react';

/**
 * AnimatedBackground
 * Pure SVG + CSS "antigravity" cosmic particle background
 * - Multiple soft glowing orbs (8px to 55px) drifting upward and sideways in zero-g paths
 * - Color shifting in real-time through cyan -> violet -> magenta -> gold
 * - feGaussianBlur glow filter, semi-transparent
 * - Parallax depth: smaller orbs drift slower, larger orbs drift faster
 * - Occasional gentle pulsing glow bursts
 * - Pure SVG + CSS, lightweight and responsive
 */
export default function AnimatedBackground() {
  // Orb particle data with varying sizes, initial coordinates, drift durations, and animation classes
  const orbs = [
    // Large orbs (faster, deeper glow)
    { cx: 200, cy: 750, r: 52, anim: 'drift-large-1', pulse: 'pulse-burst-1', dur: '10s', delay: '0s', opacity: 0.45, gradientId: 'grad-cosmic-1' },
    { cx: 850, cy: 800, r: 48, anim: 'drift-large-2', pulse: 'pulse-burst-2', dur: '11s', delay: '-3s', opacity: 0.4, gradientId: 'grad-cosmic-2' },
    { cx: 1250, cy: 700, r: 42, anim: 'drift-large-3', pulse: 'pulse-burst-3', dur: '9.5s', delay: '-5s', opacity: 0.38, gradientId: 'grad-cosmic-1' },
    
    // Medium orbs
    { cx: 420, cy: 680, r: 28, anim: 'drift-med-1', pulse: 'pulse-burst-2', dur: '13s', delay: '-2s', opacity: 0.5, gradientId: 'grad-cosmic-2' },
    { cx: 680, cy: 850, r: 32, anim: 'drift-med-2', pulse: 'pulse-burst-1', dur: '14s', delay: '-6s', opacity: 0.48, gradientId: 'grad-cosmic-1' },
    { cx: 1050, cy: 650, r: 25, anim: 'drift-med-3', pulse: 'pulse-burst-3', dur: '12.5s', delay: '-4s', opacity: 0.52, gradientId: 'grad-cosmic-2' },
    { cx: 120, cy: 600, r: 24, anim: 'drift-med-1', pulse: 'pulse-burst-1', dur: '15s', delay: '-8s', opacity: 0.45, gradientId: 'grad-cosmic-1' },

    // Small orbs (slower parallax drift, star-like luminescence)
    { cx: 310, cy: 780, r: 14, anim: 'drift-small-1', pulse: 'pulse-burst-2', dur: '18s', delay: '-1s', opacity: 0.65, gradientId: 'grad-cosmic-1' },
    { cx: 540, cy: 720, r: 10, anim: 'drift-small-2', pulse: 'pulse-burst-3', dur: '19s', delay: '-7s', opacity: 0.7, gradientId: 'grad-cosmic-2' },
    { cx: 770, cy: 640, r: 16, anim: 'drift-small-3', pulse: 'pulse-burst-1', dur: '17s', delay: '-11s', opacity: 0.6, gradientId: 'grad-cosmic-1' },
    { cx: 960, cy: 820, r: 12, anim: 'drift-small-1', pulse: 'pulse-burst-2', dur: '20s', delay: '-4s', opacity: 0.75, gradientId: 'grad-cosmic-2' },
    { cx: 1180, cy: 790, r: 9, anim: 'drift-small-2', pulse: 'pulse-burst-1', dur: '21s', delay: '-9s', opacity: 0.8, gradientId: 'grad-cosmic-1' },
    { cx: 1380, cy: 620, r: 15, anim: 'drift-small-3', pulse: 'pulse-burst-3', dur: '17.5s', delay: '-13s', opacity: 0.6, gradientId: 'grad-cosmic-2' },
    { cx: 80, cy: 820, r: 11, anim: 'drift-small-1', pulse: 'pulse-burst-2', dur: '22s', delay: '-5s', opacity: 0.7, gradientId: 'grad-cosmic-1' },
  ];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0" aria-hidden="true">
      <svg
        className="w-full h-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Soft luminous glow filter */}
          <filter id="soft-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur1" />
            <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="blur2" />
            <feMerge>
              <feMergeNode in="blur1" />
              <feMergeNode in="blur2" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="gentle-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="5" />
          </filter>

          {/* Cosmic shifting radial gradient 1 */}
          <radialGradient id="grad-cosmic-1" cx="50%" cy="50%" r="50%">
            <stop offset="0%">
              <animate
                attributeName="stop-color"
                values="#06b6d4;#8b5cf6;#ec4899;#f59e0b;#06b6d4"
                dur="16s"
                repeatCount="indefinite"
              />
              <animate
                attributeName="stop-opacity"
                values="0.95;0.8;0.95"
                dur="6s"
                repeatCount="indefinite"
              />
            </stop>
            <stop offset="65%">
              <animate
                attributeName="stop-color"
                values="#8b5cf6;#ec4899;#f59e0b;#06b6d4;#8b5cf6"
                dur="16s"
                repeatCount="indefinite"
              />
              <animate
                attributeName="stop-opacity"
                values="0.6;0.4;0.6"
                dur="6s"
                repeatCount="indefinite"
              />
            </stop>
            <stop offset="100%" stop-color="#06080e" stop-opacity="0" />
          </radialGradient>

          {/* Cosmic shifting radial gradient 2 (offset phase) */}
          <radialGradient id="grad-cosmic-2" cx="50%" cy="50%" r="50%">
            <stop offset="0%">
              <animate
                attributeName="stop-color"
                values="#ec4899;#f59e0b;#06b6d4;#8b5cf6;#ec4899"
                dur="18s"
                repeatCount="indefinite"
              />
              <animate
                attributeName="stop-opacity"
                values="0.9;0.7;0.9"
                dur="8s"
                repeatCount="indefinite"
              />
            </stop>
            <stop offset="70%">
              <animate
                attributeName="stop-color"
                values="#8b5cf6;#06b6d4;#f59e0b;#ec4899;#8b5cf6"
                dur="18s"
                repeatCount="indefinite"
              />
              <animate
                attributeName="stop-opacity"
                values="0.55;0.35;0.55"
                dur="8s"
                repeatCount="indefinite"
              />
            </stop>
            <stop offset="100%" stop-color="#06080e" stop-opacity="0" />
          </radialGradient>

          <style>
            {`
              /* Antigravity zero-gravity drifting keyframes */
              @keyframes antigravity-large-1 {
                0% { transform: translate(0, 0) scale(1); }
                30% { transform: translate(60px, -240px) scale(1.1); }
                60% { transform: translate(-40px, -460px) scale(0.95); }
                85% { transform: translate(30px, -620px) scale(1.05); }
                100% { transform: translate(0, -780px) scale(1); }
              }

              @keyframes antigravity-large-2 {
                0% { transform: translate(0, 0) scale(0.95); }
                35% { transform: translate(-70px, -260px) scale(1.15); }
                70% { transform: translate(50px, -520px) scale(1); }
                100% { transform: translate(-20px, -790px) scale(0.95); }
              }

              @keyframes antigravity-large-3 {
                0% { transform: translate(0, 0) scale(1); }
                40% { transform: translate(50px, -290px) scale(1.08); }
                75% { transform: translate(-60px, -550px) scale(0.92); }
                100% { transform: translate(10px, -770px) scale(1); }
              }

              @keyframes antigravity-med-1 {
                0% { transform: translate(0, 0); }
                33% { transform: translate(-45px, -200px); }
                66% { transform: translate(35px, -420px); }
                100% { transform: translate(-10px, -680px); }
              }

              @keyframes antigravity-med-2 {
                0% { transform: translate(0, 0); }
                35% { transform: translate(55px, -220px); }
                70% { transform: translate(-40px, -450px); }
                100% { transform: translate(25px, -710px); }
              }

              @keyframes antigravity-med-3 {
                0% { transform: translate(0, 0); }
                40% { transform: translate(-50px, -240px); }
                75% { transform: translate(45px, -470px); }
                100% { transform: translate(-15px, -690px); }
              }

              @keyframes antigravity-small-1 {
                0% { transform: translate(0, 0); }
                25% { transform: translate(30px, -150px); }
                50% { transform: translate(-25px, -320px); }
                75% { transform: translate(35px, -500px); }
                100% { transform: translate(0, -680px); }
              }

              @keyframes antigravity-small-2 {
                0% { transform: translate(0, 0); }
                30% { transform: translate(-35px, -170px); }
                60% { transform: translate(40px, -360px); }
                85% { transform: translate(-20px, -530px); }
                100% { transform: translate(10px, -700px); }
              }

              @keyframes antigravity-small-3 {
                0% { transform: translate(0, 0); }
                35% { transform: translate(25px, -180px); }
                70% { transform: translate(-30px, -390px); }
                100% { transform: translate(15px, -670px); }
              }

              /* Gentle pulsing bursts */
              @keyframes burst-pulse-1 {
                0%, 100% { opacity: 0.4; filter: url(#soft-glow); }
                45% { opacity: 0.85; filter: url(#soft-glow); }
                70% { opacity: 0.3; }
              }

              @keyframes burst-pulse-2 {
                0%, 100% { opacity: 0.5; filter: url(#soft-glow); }
                55% { opacity: 0.9; }
                80% { opacity: 0.35; }
              }

              @keyframes burst-pulse-3 {
                0%, 100% { opacity: 0.45; filter: url(#soft-glow); }
                35% { opacity: 0.88; }
                65% { opacity: 0.4; }
              }

              .drift-large-1 { animation: antigravity-large-1 var(--dur) ease-in-out infinite, burst-pulse-1 7s ease-in-out infinite; }
              .drift-large-2 { animation: antigravity-large-2 var(--dur) ease-in-out infinite, burst-pulse-2 8s ease-in-out infinite; }
              .drift-large-3 { animation: antigravity-large-3 var(--dur) ease-in-out infinite, burst-pulse-3 9s ease-in-out infinite; }
              
              .drift-med-1 { animation: antigravity-med-1 var(--dur) ease-in-out infinite, burst-pulse-2 6.5s ease-in-out infinite; }
              .drift-med-2 { animation: antigravity-med-2 var(--dur) ease-in-out infinite, burst-pulse-3 7.5s ease-in-out infinite; }
              .drift-med-3 { animation: antigravity-med-3 var(--dur) ease-in-out infinite, burst-pulse-1 8.5s ease-in-out infinite; }

              .drift-small-1 { animation: antigravity-small-1 var(--dur) ease-in-out infinite, burst-pulse-3 5.5s ease-in-out infinite; }
              .drift-small-2 { animation: antigravity-small-2 var(--dur) ease-in-out infinite, burst-pulse-1 6s ease-in-out infinite; }
              .drift-small-3 { animation: antigravity-small-3 var(--dur) ease-in-out infinite, burst-pulse-2 7s ease-in-out infinite; }
            `}
          </style>
        </defs>

        {/* Dynamic Orbs */}
        {orbs.map((orb, idx) => (
          <circle
            key={idx}
            cx={orb.cx}
            cy={orb.cy}
            r={orb.r}
            fill={`url(#${orb.gradientId})`}
            filter="url(#soft-glow)"
            className={orb.anim}
            style={{
              '--dur': orb.dur,
              animationDelay: orb.delay,
              transformOrigin: `${orb.cx}px ${orb.cy}px`,
            }}
          />
        ))}
      </svg>

      {/* Subtle cosmic vignette overlay to blend edges seamlessly */}
      <div className="absolute inset-0 bg-gradient-to-b from-cinema-950/70 via-transparent to-cinema-950 pointer-events-none" />
      <div className="absolute inset-0 bg-radial from-transparent via-cinema-950/40 to-cinema-950 pointer-events-none" />
    </div>
  );
}
