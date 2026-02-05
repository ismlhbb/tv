# TV Streaming App

A modern, responsive web application for streaming live TV channels worldwide. Built with React, Vite, TanStack Query, and shadcn/ui components. Supports PWA installation on mobile devices and Android TV.

## Features

✨ **Live Streaming**: Watch channels from multiple countries (currently 16 countries supported)
📱 **PWA Support**: Install as a standalone app on Android phones and tablets
📺 **TV Optimized**: Responsive design works great on Android TV and large screens
🎨 **Modern UI**: Clean, dark theme optimized for TV watching
⚡ **Fast Performance**: Built with Vite for instant development and optimized production builds
🌐 **Offline Support**: Caches channel data for offline browsing
🎬 **HLS Streaming**: Full support for m3u8 streams via HLS.js
♿ **Accessible**: WCAG compliant with proper ARIA labels

## Tech Stack

- **React 18**: UI framework
- **Vite**: Lightning-fast build tool
- **TanStack Query**: Server state management
- **shadcn/ui**: Unstyled, accessible component primitives
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide Icons**: Beautiful, consistent icons
- **HLS.js**: HLS/m3u8 streaming support
- **Pako**: Gzip decompression for compressed channel data
- **Vite PWA**: Progressive Web App support

## Supported Countries

- United States
- United Kingdom
- Canada
- Australia
- India
- Indonesia
- Brazil
- Mexico
- Germany
- France
- Spain
- Italy
- Japan
- South Korea
- Singapore
- Thailand

## Getting Started

### Prerequisites

- Node.js 16+ and npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The app will open at `http://localhost:5173`

### Production Build

```bash
npm run build
npm run preview
```

## Architecture

### Data Flow

```
App Component
├── useQuery (TanStack Query) → Fetches channels
├── channelApi.ts → Handles API calls to famelack-channels repo
├── VideoPlayer → Plays HLS streams with HLS.js
└── ChannelGrid → Displays available channels
```

### Key Files & Directories

- `src/main.tsx` - App entry point with QueryClientProvider
- `src/App.tsx` - Main component, handles state and layout
- `src/components/` - Reusable UI components
  - `VideoPlayer.tsx` - Core streaming player with HLS support
  - `ChannelGrid.tsx` - Channel list with selection
  - `CountrySelector.tsx` - Dropdown for country selection
- `src/api/channelApi.ts` - Fetches data from famelack-channels repo
- `src/types/index.ts` - TypeScript interfaces
- `vite.config.ts` - Vite + PWA configuration

### Component Breakdown

#### VideoPlayer
- Handles HLS.js initialization for m3u8 streams
- Auto-hiding controls on mobile
- Play/pause, fullscreen, mute controls
- Error handling and loading states
- Supports both HLS streams and direct URLs

#### ChannelGrid
- Scrollable list of channels
- Shows channel logo (falls back to icon if missing)
- Category information
- Selection indicator
- Optimized for touch and keyboard navigation

#### CountrySelector
- Dropdown menu with all supported countries
- Keyboard accessible
- Closes when selection made or clicked outside

## PWA Installation

### Android Phone/Tablet

1. Open the app in Chrome or other supporting browser
2. Tap the menu (three dots)
3. Tap "Install app" or "Add to Home screen"
4. The app installs as a fullscreen standalone app

### Android TV

1. Use TvLauncher or similar app launcher
2. Open Chrome or Chromium
3. Navigate to the app URL
4. Use remote to add to home screen

## Building APK (Optional)

To build a native Android APK, you can use:
- React Native (rewrite required)
- Capacitor (recommended for PWA-to-native conversion)
- Android Studio (wrap PWA)

For Capacitor approach:
```bash
npm install @capacitor/core @capacitor/cli
npx cap init
npm run build
npx cap add android
npx cap open android
```

## Configuration

### Adding New Countries

Edit `src/api/channelApi.ts` and add to `AVAILABLE_COUNTRIES`:

```typescript
{ code: 'xx', name: 'Country Name' }
```

The app will automatically fetch from: `https://raw.githubusercontent.com/ismlhbb/famelack-channels/main/channels/compressed/countries/xx.json`

### HLS Configuration

In `src/components/VideoPlayer.tsx`, adjust HLS parameters:

```typescript
const hls = new HLS({
  maxBufferLength: 30,      // Total buffer duration
  maxMaxBufferLength: 600,  // Max buffer cap
  backBufferLength: 90,     // Duration to retain in buffer
})
```

## Performance Optimizations

- ✅ Gzip decompression with pako (fast)
- ✅ TanStack Query caching (5 min default)
- ✅ Lazy image loading (channel logos)
- ✅ Virtual scrolling ready (via react-window integration possible)
- ✅ Workbox caching for assets and channel data
- ✅ HLS.js adaptive bitrate (auto quality)

## Troubleshooting

### Streams Not Playing

1. Check browser console for HLS errors
2. Some regions block certain streams
3. Try different country
4. Verify internet connection

### PWA Not Installing

- Must be HTTPS (dev only works on localhost)
- Manifest file must be valid
- Browser must support PWA

### Controls Not Showing

- Controls auto-hide after 3 seconds on mobile
- Tap/click to show again
- Hover on desktop

## Development Workflow

### Running Tests

```bash
npm run type-check
npm run lint
```

### Code Structure

- Use `@` alias for imports: `import { Channel } from '@/types'`
- Components in `src/components/`
- API logic in `src/api/`
- Types in `src/types/`
- Styling with Tailwind (no CSS files needed for most components)

### Adding Features

1. Create new component in `src/components/`
2. Add TypeScript types if needed
3. Use `useQuery()` for data fetching
4. Test with `npm run dev`

## Browser Support

- Chrome/Chromium 70+
- Firefox 68+
- Safari 12+
- Edge 79+
- Mobile: iOS Safari, Chrome Android

## License

MIT

## Credits

- Channel data from [famelack-channels](https://github.com/ismlhbb/famelack-channels)
- Built with ❤️ for cord cutters worldwide