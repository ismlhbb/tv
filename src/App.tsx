import { useEffect, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Globe, Play, Volume2, VolumeX } from 'lucide-react'
import { ChannelGrid } from './components/ChannelGrid'
import { CountrySelector } from './components/CountrySelector'
import { VideoPlayer } from './components/VideoPlayer'
import { fetchChannels, AVAILABLE_COUNTRIES } from './api/channelApi'
import { Channel } from './types'

function App() {
  const [selectedCountry, setSelectedCountry] = useState<string>('id')
  const [selectedChannel, setSelectedChannel] = useState<Channel | null>(null)
  const [isMuted, setIsMuted] = useState(false)

  const { data: channels, isLoading, error } = useQuery({
    queryKey: ['channels', selectedCountry],
    queryFn: () => fetchChannels(selectedCountry),
  })

  // Request permission for fullscreen on app load
  useEffect(() => {
    const requestFullscreen = async () => {
      if (document.documentElement.requestFullscreen) {
        try {
          await document.documentElement.requestFullscreen()
        } catch (err) {
          console.log('Fullscreen request denied or not supported')
        }
      }
    }

    if ('ontouchstart' in window) {
      requestFullscreen()
    }
  }, [])

  return (
    <div className="w-full h-full flex flex-col bg-black text-white overflow-hidden">
      {/* Header */}
      <header className="bg-card border-b border-border p-4 flex items-center justify-between gap-4 flex-shrink-0">
        <div className="flex items-center gap-2">
          <Globe className="w-6 h-6 text-accent" />
          <h1 className="text-xl font-bold text-white">TV Streaming</h1>
        </div>

        {/* Country Selector */}
        <CountrySelector
          countries={AVAILABLE_COUNTRIES}
          selectedCountry={selectedCountry}
          onCountryChange={setSelectedCountry}
        />

        {/* Mute Button */}
        <button
          onClick={() => setIsMuted(!isMuted)}
          className="p-2 hover:bg-muted rounded-lg transition-colors"
          aria-label={isMuted ? 'Unmute' : 'Mute'}
        >
          {isMuted ? (
            <VolumeX className="w-5 h-5" />
          ) : (
            <Volume2 className="w-5 h-5" />
          )}
        </button>
      </header>

      {/* Main Content */}
      <div className="flex-1 overflow-hidden flex">
        {/* Video Player */}
        {selectedChannel ? (
          <div className="hidden md:flex flex-1 flex-col">
            <VideoPlayer channel={selectedChannel} muted={isMuted} />
            <div className="bg-card p-4 border-b border-border">
              <h2 className="text-lg font-semibold mb-2">{selectedChannel.name}</h2>
              <p className="text-sm text-muted-foreground">
                {selectedChannel.category || 'Entertainment'}
              </p>
            </div>
          </div>
        ) : (
          <div className="hidden md:flex flex-1 items-center justify-center bg-gradient-to-br from-card to-background">
            <div className="text-center">
              <Play className="w-16 h-16 text-accent mx-auto mb-4 opacity-50" />
              <p className="text-muted-foreground">Select a channel to start watching</p>
            </div>
          </div>
        )}

        {/* Channels List */}
        <div className="md:w-80 w-full flex flex-col border-l border-border bg-card overflow-hidden">
          <div className="p-4 border-b border-border flex-shrink-0">
            <h2 className="font-semibold text-lg">
              {isLoading ? 'Loading channels...' : `${channels?.length || 0} Channels`}
            </h2>
          </div>

          {error && (
            <div className="p-4 text-sm text-destructive">
              Error loading channels. Please try again.
            </div>
          )}

          {isLoading ? (
            <div className="flex-1 flex items-center justify-center">
              <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-accent"></div>
            </div>
          ) : (
            <ChannelGrid
              channels={channels || []}
              selectedChannel={selectedChannel}
              onChannelSelect={setSelectedChannel}
            />
          )}
        </div>
      </div>

      {/* Mobile Video Player Overlay */}
      {selectedChannel && window.innerWidth < 768 && (
        <div className="absolute inset-0 z-50 flex flex-col">
          <VideoPlayer channel={selectedChannel} muted={isMuted} onClose={() => setSelectedChannel(null)} />
        </div>
      )}
    </div>
  )
}

export default App
