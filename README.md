# Popular Movies - Apple Style

A beautiful movie showcase application with Apple-inspired design, featuring popular movies from TMDB API.

## 🎬 Project Overview

This is a Next.js 14-based web application designed to showcase popular movies in a clean, minimalist Apple-style interface. The website features smooth animations, responsive grid layouts, and interactive controls for language selection, pagination, and items per page customization.

## ✨ Key Features

### 🎨 Design Features
- **Apple-Inspired Interface** - Clean design with glassmorphism effects, subtle shadows, and rounded corners
- **Responsive Layout** - Mobile-first design, perfect adaptation to all screen sizes
- **Apple Fonts** - SF Pro Display/Text system fonts for authentic Apple aesthetic
- **Rating Color System** - Visual rating indicators with color-coded badges (Excellent, Good, Average, Below Average, Poor)

### 🚀 Technical Features
- **TMDB API Integration** - Fetches real-time popular movie data
- **Interactive Controls** - Language selection, pagination, and customizable items per page
- **Smooth Animations** - Framer Motion powered transitions and hover effects
- **Performance Optimized** - Next.js Image optimization, lazy loading, code splitting
- **Memory Leak Prevention** - Proper cleanup with AbortController and mounted checks

### 🎭 Core Functionality
- **Movie Cards** - Beautiful card layout with poster, title, rating, and overview
- **Dynamic Grid Layout** - Responsive grid that adapts based on items per page (2, 4, 6, 8, 12)
- **Fixed Bottom Controls** - Always accessible language, pagination, and items per page controls
- **Real-time Data** - Live movie data from TMDB API with error handling and fallbacks

## 🛠 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **UI Library**: React 18
- **Animations**: Framer Motion
- **Styling**: Tailwind CSS + Custom Apple-style CSS
- **API**: TMDB (The Movie Database) API
- **Package Manager**: pnpm
- **Image Optimization**: Next.js Image component with remote patterns

## 🚀 Quick Start

### Prerequisites
- Node.js 18.17.0 or higher
- pnpm package manager

### Install Dependencies
```bash
pnpm install
```

### Environment Variables
Create a `.env.local` file in the root directory:
```env
NEXT_PUBLIC_TMDB_BEARER_TOKEN=your_bearer_token_here
```

Get your Bearer Token from: https://developer.themoviedb.org/docs

### Development Mode
```bash
pnpm dev
```

### Build Production Version
```bash
pnpm build
```

### Start Production Server
```bash
pnpm start
```

## 📱 Responsive Design

The website uses a mobile-first responsive design strategy:
- **Mobile** (< 768px): Single column layout with optimized touch interactions
- **Tablet** (768px - 1024px): Two-column layout
- **Desktop** (> 1024px): Multi-column grid layout (up to 6 columns)

## 🎨 Design System

### Color Scheme
- **Primary**: Apple Blue (#007AFF)
- **Rating Colors**:
  - Excellent (≥8.0): Emerald Green
  - Good (7.0-7.9): Blue
  - Average (6.0-6.9): Yellow
  - Below Average (5.0-5.9): Orange
  - Poor (<5.0): Red
- **Neutral**: Gray scale matching Apple's design language

### Typography
- **Primary Font**: SF Pro Display/Text (-apple-system)
- **System Font Stack**: Uses native Apple fonts on macOS/iOS, falls back gracefully

### Animation System
- **Card Animations**: Fade in with stagger effect
- **Hover Effects**: Subtle lift and shadow changes
- **Page Transitions**: Smooth fade and scale transitions
- **Loading States**: Elegant spinner animations

## 🔧 Project Structure

```
app/
├── components/              # Reusable components
│   └── MovieCard.jsx       # Movie card component with rating display
├── lib/                    # Utility functions
│   └── tmdb.js             # TMDB API integration
├── movies/                 # Movies page
│   └── page.jsx            # Main movies listing page
├── globals.css             # Global styles with Apple design system
├── layout.jsx              # Root layout with metadata
└── page.jsx                # Home page (redirects to movies)
```

## 📈 Performance Optimization

- **Image Optimization**: Next.js Image component with automatic format conversion
- **Code Splitting**: Automatic splitting by pages and components
- **API Request Cancellation**: AbortController for preventing memory leaks
- **Memoization**: useMemo for expensive computations
- **Lazy Loading**: Images load only when needed

## 🌐 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🎯 Key Features Highlights

### Movie Card Display
- Beautiful poster images with fallback handling
- Color-coded rating badges based on score
- Truncated overview text for clean layout
- Release date formatting
- Ranking indicators

### Interactive Controls
- **Language Selection**: 8 supported languages (English, Chinese, Japanese, Korean, French, Spanish, German)
- **Pagination**: Previous/Next buttons with page counter
- **Items Per Page**: Customizable grid size (2, 4, 6, 8, 12 items)

### API Integration
- TMDB API v3 with Bearer token authentication
- Error handling with graceful fallbacks
- Default sample data when API is unavailable
- Proper request cancellation on component unmount

## 📄 License

MIT License - See [LICENSE](LICENSE) file for details

## 🤝 Contributing

Welcome to submit Issues and Pull Requests to improve this project!

---

**Note**: This project demonstrates modern web development with Apple design principles, featuring clean UI, smooth animations, and excellent user experience.
