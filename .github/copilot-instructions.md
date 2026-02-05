# Copilot instructions for this repository

## Purpose
Help AI coding agents develop and maintain the TV Streaming app efficiently.

## Project Overview

**TV Streaming App**: A modern React/Vite web app for watching live TV channels via m3u8 streams.

- **Core Tech**: React 18 + Vite + TanStack Query + Tailwind + shadcn/ui
- **Primary Feature**: Stream live TV from 16+ countries by fetching channel data from famelack-channels GitHub repo
- **Deployment**: PWA-first (web, Android phone, Android TV via Chrome)
- **Architecture**: React component-based with TanStack Query for data fetching and HLS.js for streaming

## Quick Start Commands

```bash
npm install                    # Install dependencies (pako, hls.js, axios, TanStack packages)
npm run dev                    # Start Vite dev server on 5173
npm run build                  # Build for production (dist/)
npm run preview               # Preview production build locally
npm run type-check            # TypeScript validation
npm run lint                  # ESLint check
```

## Project Structure

```
src/
├── App.tsx                   # Main app: state management, layout, header
├── components/
│   ├── VideoPlayer.tsx       # HLS.js player, controls, fullscreen, mute
│   ├── ChannelGrid.tsx       # Channel list, selection, logo fallbacks
│   ├── CountrySelector.tsx   # Dropdown country selector
├── api/
│   └── channelApi.ts         # Fetch from famelack-channels, gzip decompression
├── types/
│   └── index.ts              # Channel, Country, ApiResponse interfaces
├── main.tsx                  # React + QueryClient setup
├── index.css                 # Tailwind directives + TV-optimized base styles
vite.config.ts               # Vite + PWA config, service worker
index.html                    # PWA meta tags, viewport, app title
```

## Architecture Decisions & Patterns

### Data Fetching (TanStack Query)
- **Key file**: `src/api/channelApi.ts`
- Channels fetched via `useQuery()` with country code as key
- 5-min staleTime, 10-min gcTime (cache durations)
- Gzip decompression with `pako` (famelack-channels stores compressed JSON)

### Video Streaming (HLS.js)
- **File**: `src/components/VideoPlayer.tsx`
- Detects `.m3u8` URL → creates HLS instance
- Fallback for Safari native HLS support
- Direct streams (MPEG-TS, RTMP) play directly via `<video>`
- Auto-hiding controls (3s timeout) optimized for TV/touch

### Component Patterns
- **VideoPlayer**: Container for streaming logic, error boundary, loading state
- **ChannelGrid**: Lightweight list with keyboard/touch support
- **CountrySelector**: Radix UI patterns for accessible dropdown
- **App.tsx**: Orchestrates state, layout (responsive desktop + mobile)

### PWA Configuration (Mobile/TV)
- **Service Worker**: `src/sw.ts` with Workbox caching
- **Manifest**: Fullscreen display, maskable icons, TV orientation
- **Vite Plugin**: `vite-plugin-pwa` in vite.config.ts
- Caches channel data (24h) and static assets; streams remain live (NetworkOnly)

### Styling
- Tailwind CSS in `src/index.css` with custom dark theme (black/dark gray for TV)
- No CSS modules; all utility classes
- Custom components in `@layer components` (e.g., `.btn-primary`, `.channel-card`)

## Key Integration Points

### Adding New Countries
Edit `src/api/channelApi.ts` → `AVAILABLE_COUNTRIES` array:
```typescript
{ code: 'cc', name: 'Country Name' }  // Auto-fetches from famelack-channels repo
```

### Extending VideoPlayer
- HLS config in `VideoPlayer.tsx` lines ~40–60 (buffer, bitrate settings)
- Controls UI in bottom overlay section
- Auto-hiding logic uses `showControls` state + timeout

### Tweaking TanStack Query
- Cache settings in `src/main.tsx` (staleTime, gcTime)
- Per-query overrides in `useQuery()` calls

### Modifying UI/Colors
- Update CSS variables in `src/index.css` (`:root` section)
- Tailwind extends in `tailwind.config.js`
- Theme works for both light/dark (currently dark-only, can add light mode via Tailwind theme switching)

## Development Workflow

1. **Start dev server**: `npm run dev`
2. **Test streams**: Select country → pick channel → verify HLS playback
3. **Mobile/TV testing**: Use DevTools device emulation or actual Android device (PWA install)
4. **Type safety**: Run `npm run type-check` before commits
5. **Build & preview**: `npm run build && npm run preview` to test production

## Testing Challenges & Solutions

| Challenge | Solution |
|-----------|----------|
| HLS streams may fail due to CORS | Verify famelack-channels URLs are public; use axios with no auth headers |
| Gzip decompression errors | Use `pako` library; fallback to browser DecompressionStream |
| PWA not updating on Android | Service worker (`src/sw.ts`) uses auto-update strategy; clear browser cache if needed |
| Controls hidden too fast | Adjust timeout in `VideoPlayer.tsx` (currently 3000ms) |
| Channel logos not loading | UI already handles with icon fallback via `onError` handler |

## Performance Considerations

- **Channel data caching**: 5 min (avoid re-fetching on country toggle; adjust in `main.tsx`)
- **HLS buffer tuning**: 30s buffer, 600s max cap (in `VideoPlayer.tsx`)
- **Service worker**: Workbox caches static assets + channel JSON (24h); streams stay live
- **Image lazy loading**: Logos via `<img>` with error handling (no external lazy-load library needed yet)

## Conventions & Code Style

- **Naming**: PascalCase for components, camelCase for functions/variables
- **Imports**: Use `@/` alias (configured in `tsconfig.json`)
- **Error handling**: Console.error + user-facing toast or error message in UI
- **TypeScript**: Strict mode enabled; use interfaces for data shapes
- **Commits**: `<scope>: short description` (e.g., `player: fix hls buffer timeout`)

## Common Pitfalls & Fixes

1. **"pako is not defined"** → Ensure `pako` in package.json dependencies
2. **HLS errors** → Check console for CORS or network issues; verify stream URL format
3. **Controls not hiding** → Check if `showControls` state is stuck true (timeout issue)
4. **Channel logos missing** → App has fallback; UI works fine with placeholder icon
5. **Service worker not updating** → PWA caches; clear browser cache and hard-refresh (`Ctrl+Shift+R`)

## When Building Native APK

If converting to native Android via Capacitor:
1. Run `npm run build` (produces `dist/` folder)
2. Use Capacitor to wrap: `npx cap init && npx cap add android`
3. Android Studio build produces APK/AAB
4. Ensure WebView supports HLS (most modern WebViews do)
5. Handle fullscreen/screen-lock differently (Capacitor plugins available)

## References & Links

- **Repo**: famelack-channels by ismlhbb
- **Vite Docs**: https://vitejs.dev
- **TanStack Query**: https://tanstack.com/query
- **HLS.js**: https://github.com/video-dev/hls.js
- **Vite PWA**: https://vite-pwa-org.netlify.app
- **Tailwind CSS**: https://tailwindcss.com
- **shadcn/ui**: https://ui.shadcn.com

## Next Steps for New Agents

1. Read [README.md](../../README.md) for feature overview
2. Run `npm install && npm run dev` to see the app live
3. Pick a country, select a channel, verify streaming works
4. Review `src/App.tsx` to understand component hierarchy
5. Check `src/api/channelApi.ts` for data fetching patterns
6. Look at `vite.config.ts` for PWA + build setup
