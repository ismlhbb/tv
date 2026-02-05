# Development Guide

## Quick Start

### Prerequisites
- Node.js 16+ ([Download](https://nodejs.org/))
- npm 7+ (comes with Node.js)

### Setup

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Open browser to http://localhost:5173
```

## Common Tasks

### Adding a New Country

1. Get the country code from [famelack-channels](https://github.com/ismlhbb/famelack-channels/tree/main/channels/compressed/countries)
2. Edit `src/api/channelApi.ts`
3. Add to `AVAILABLE_COUNTRIES`:

```typescript
{ code: 'xx', name: 'Country Name' }
```

4. The app automatically fetches channels for that country

### Customizing HLS Buffer

In `src/components/VideoPlayer.tsx`, find the HLS initialization:

```typescript
const hls = new HLS({
  maxBufferLength: 30,      // Increase for more buffering
  maxMaxBufferLength: 600,  // Max allowed buffer
  backBufferLength: 90,     // Keep 90s in memory
})
```

### Changing Colors

In `src/index.css`, modify the CSS variables:

```css
:root {
  --accent: 0 100% 50%;     /* Bright red - change this */
  --background: 0 0% 0%;    /* Black background */
}
```

### Adjusting Control Auto-Hide Timeout

In `src/components/VideoPlayer.tsx`:

```typescript
setTimeout(() => {
  if (isPlaying) setShowControls(false)
}, 3000)  // Change 3000 to milliseconds you want
```

## Testing

### Running Type Checks

```bash
npm run type-check
```

### Linting

```bash
npm run lint
```

### Manual Testing on Mobile

1. Build the app: `npm run build`
2. Start a local server: `npm run preview`
3. Find your computer's IP: `ipconfig getifaddr en0` (Mac) or check network settings
4. Open on phone: `http://<YOUR_IP>:4173`
5. Try to install as PWA (browser menu)

### Testing on Android TV Emulator

1. Use Android Studio emulator
2. Forward port: `adb forward tcp:4173 tcp:5173`
3. Open chrome on emulator and go to `http://localhost:4173`

## Project Structure Details

```
src/
├── App.tsx
│   └── Main component handling state and layout
│   └── Manages country selection and channel selection
│
├── components/
│   ├── VideoPlayer.tsx
│   │   ├── HLS.js initialization
│   │   ├── Controls (play, fullscreen, mute)
│   │   └── Error handling
│   │
│   ├── ChannelGrid.tsx
│   │   ├── Scrollable list of channels
│   │   └── Selection state binding
│   │
│   └── CountrySelector.tsx
│       └── Dropdown country selection
│
├── api/
│   └── channelApi.ts
│       ├── Fetches from famelack-channels repo
│       ├── Handles gzip decompression with pako
│       └── Normalizes channel data format
│
├── types/
│   └── index.ts
│       └── TypeScript interfaces (Channel, Country)
│
└── For styling:
    └── index.css (Tailwind directives + custom theme)
```

## Key Concepts

### HLS Streaming

The app detects if a URL ends with `.m3u8` and uses HLS.js to play it:

```typescript
if (channel.url.includes('.m3u8')) {
  const hls = new HLS({...})
  hls.loadSource(channel.url)
}
```

### Data Fetching with TanStack Query

Channels are fetched and cached using TanStack Query:

```typescript
const { data: channels } = useQuery({
  queryKey: ['channels', selectedCountry],
  queryFn: () => fetchChannels(selectedCountry),
})
```

Cache settings in `src/main.tsx`:
- `staleTime: 5 min` - How long before refetch
- `gcTime: 10 min` - How long to keep unused data

### PWA Support

The app works offline thanks to:
- Service Worker: `src/sw.ts`
- Workbox caching: `vite.config.ts`
- Manifest: `vite.config.ts` manifest section

## Debugging

### HLS Stream Not Playing

1. Open DevTools (F12)
2. Check Console for errors
3. Check Network tab for 404s
4. Verify URL format (should end in .m3u8)

### Controls Not Hiding

- Timeout in VideoPlayer might be wrong
- Check browser console for errors
- Verify `showControls` state updates

### PWA Not Installing

- Only works on HTTPS (dev works on localhost)
- Check manifest in Network tab
- Clear browser cache: `Ctrl+Shift+Delete`

## Building for Production

```bash
# Create optimized build
npm run build

# Test production build
npm run preview
```

Output will be in `dist/` folder, ready to deploy to:
- Netlify
- Vercel
- GitHub Pages
- Any static hosting

## Performance Optimization

### Current Optimizations
✅ Gzip decompression with pako (fast)
✅ TanStack Query caching
✅ Lazy image loading
✅ HLS.js adaptive bitrate
✅ Workbox service worker

### Future Optimizations
- Virtual scrolling for 1000+ channels
- Image CDN for logos
- Streaming quality selector
- Subtitle/EPG support

## Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| `pako is not defined` | Run `npm install pako` |
| Stream loads but no video | Check browser console, verify CORS |
| Controls always showing | Adjust timeout in VideoPlayer.tsx |
| Channels list slow | Implement virtual scrolling |
| High data usage | Increase buffer duration in HLS config |

## Dependencies

### Core
- `react` - UI framework
- `@tanstack/react-query` - Data fetching
- `vite` - Build tool

### Streaming
- `hls.js` - HLS/m3u8 support
- `pako` - Gzip decompression
- `axios` - HTTP client

### UI
- `tailwindcss` - CSS utility framework
- `lucide-react` - Icons
- `@radix-ui/*` - Accessible components

### Dev
- `typescript` - Type safety
- `eslint` - Code linting
- `vite-plugin-pwa` - PWA support

## Need Help?

- Check [README.md](../README.md) for feature overview
- Review [copilot-instructions.md](../.github/copilot-instructions.md) for architecture
- Look at component files for implementation examples
- Check HLS.js docs: https://github.com/video-dev/hls.js/

## Future Features to Consider

- [x] Multi-country support
- [x] HLS streaming
- [x] PWA support
- [ ] Search/filter channels
- [ ] Favorites/bookmarks
- [ ] Stream quality selector
- [ ] Channel categories
- [ ] EPG integration
- [ ] VPN detection
- [ ] Arabic/non-English UI support
