# MovieExplorer

A modern, cinema-grade, fully responsive Movie Explorer web application built with **React**, **Tailwind CSS**, **React Router**, and the **TVMaze API**.

![MovieExplorer Preview](./screenshot.png)

---

## Features

- **Cinematic Home Page**:
  - **Antigravity SVG Background**: Pure SVG and CSS drifting glowing orbs with real-time cosmic color transitions (`cyan → violet → magenta → gold`), soft blur filters (`feGaussianBlur`), parallax depth, and pulsing glow bursts.
  - **Hero Banner**: Bold typography, engaging copy, and cosmic CTA button with hover glow effects.
  - **Featured Highlights**: Live top-rated shows preview loaded dynamically from the TVMaze API.
- **Movie Listing Page**:
  - **Sticky Search Bar**: Search input with real-time debouncing (350ms) calling `https://api.tvmaze.com/search/shows?q={query}`.
  - **Fallback Catalog**: Automatically loads all shows from `https://api.tvmaze.com/shows` when search input is empty.
  - **Responsive CSS Grid**: 1 column on mobile, 2 on tablet, and 3–4+ columns on desktop.
  - **Genre Quick Filter**: Filter shows by genre tags dynamically.
  - **Skeleton Loaders**: Shimmer cards displayed during network requests.
  - **Empty & Error States**: Clear UX when no results are found or if network fails.
- **Movie Details Modal**:
  - High-res poster/backdrop preview.
  - Title, rating (`⭐ 8.5`), premiere date, and runtime.
  - Clean synopsis / overview with HTML tags stripped.
  - Metadata badges: Network, Status, Language, Official Site link.
  - Smooth scale-in / fade-in transitions.
  - Scroll-locking on body while active.
  - Closeable via ✕ button, backdrop click, or `Escape` key.
- **Responsive Sticky Navbar**:
  - Glassmorphic backdrop blur.
  - Mobile slide-out drawer menu with hamburger toggle.
- **Footer**:
  - App brand, copyright (`© 2026 MovieExplorer`), and social links.
- **Accessibility & Shortcuts**:
  - Press `Escape` key or click outside to dismiss the movie details dialog.
  - Keyboard-accessible interactive controls and smooth transitions.

---

## 🛠️ Tech Stack

- **Framework**: [React 18](https://react.dev/) (Functional components & hooks: `useState`, `useEffect`, `useCallback`, `useMemo`, `useRef`)
- **Bundler**: [Vite](https://vitejs.dev/)
- **Routing**: [React Router v6](https://reactrouter.com/)
- **Styling**: [Tailwind CSS v3](https://tailwindcss.com/) with PostCSS & Autoprefixer
- **Icons**: [Lucide React](https://lucide.dev/)
- **Data Source**: [TVMaze Public API](https://www.tvmaze.com/api) (no API key required)

---

## 🚀 Getting Started Locally

### Prerequisites
- Node.js (v18+ recommended)
- npm (v9+)

### Installation
1. Clone or open the repository directory:
   ```bash
   cd d:\Projects\MovieExplorer
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to:
   ```
   http://localhost:5173
   ```

### Building for Production
To build the optimized production bundle:
```bash
npm run build
```

To preview the production build locally:
```bash
npm run preview
```

---

## 📁 Project Structure

```
MovieExplorer/
├── index.html                   # HTML entry with Google Fonts (Outfit & Inter)
├── package.json                 # Project scripts and dependencies
├── vite.config.js               # Vite bundler configuration
├── tailwind.config.js           # Cinema dark theme & custom animation definitions
├── postcss.config.js            # PostCSS configuration
├── powershell.cmd               # System shell launcher wrapper
└── src/
    ├── main.jsx                 # React root renderer
    ├── App.jsx                  # React Router setup
    ├── index.css                # Tailwind imports, custom keyframes & glassmorphism
    ├── components/
    │   ├── Navbar.jsx           # Sticky glassmorphic navbar with mobile menu
    │   ├── HeroBanner.jsx       # Hero section with cosmic CTA & copy
    │   ├── AnimatedBackground.jsx # Pure SVG+CSS Antigravity glowing orbs layer
    │   ├── SearchBar.jsx        # Sticky debounced live search bar
    │   ├── MovieCard.jsx        # Responsive movie card with poster & ratings
    │   ├── MovieGrid.jsx        # Responsive CSS grid with genre filter pills
    │   ├── MovieModal.jsx       # Detailed movie dialog with scroll-lock & backdrop
    │   ├── SkeletonCard.jsx     # Shimmer skeleton loader
    │   └── Footer.jsx           # Cinema footer with copyright & links
    ├── pages/
    │   ├── HomePage.jsx         # Home page with Hero & Featured preview
    │   └── MovieListingPage.jsx # Movies listing page with live search & modal
    ├── services/
    │   └── api.js               # TVMaze API integration & response normalization
    └── utils/
        └── helpers.js           # HTML strip, year extractor & rating formatter
```

---

## 📄 License
MIT License © 2026 MovieExplorer
