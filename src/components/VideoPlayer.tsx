import { useEffect, useRef, useState } from 'react'
import { Play, Pause, Volume2, VolumeX, Maximize, X } from 'lucide-react'
import HLS from 'hls.js'
import { Channel } from '../types'

interface VideoPlayerProps {
  channel: Channel
  muted: boolean
  onClose?: () => void
}

export function VideoPlayer({ channel, muted, onClose }: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [showControls, setShowControls] = useState(true)
  const controlsTimeoutRef = useRef<NodeJS.Timeout>()

  // Initialize player
  useEffect(() => {
    const video = videoRef.current
    if (!video || !channel.url) return

    setIsLoading(true)
    setIsPlaying(false)
    setError(null)

    const playVideo = async () => {
      try {
        // Check if it's an HLS stream (m3u8)
        if (channel.url.includes('.m3u8') || channel.url.includes('m3u8')) {
          if (HLS.isSupported()) {
            const hls = new HLS({
              maxBufferLength: 30,
              maxMaxBufferLength: 600,
              backBufferLength: 90,
            })

            hls.attachMedia(video)

            hls.on(HLS.Events.MANIFEST_PARSED, () => {
              setIsLoading(false)
              video.play().catch((err) => {
                console.error('Play error:', err)
                setError('Failed to play stream')
              })
              setIsPlaying(true)
            })

            hls.on(HLS.Events.ERROR, (event, data) => {
              if (data.fatal) {
                console.error('HLS fatal error:', data)
                setError('Stream error. Please try another channel.')
              }
            })

            hls.loadSource(channel.url)

            return () => {
              hls.destroy()
            }
          } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
            // Safari native HLS support
            video.src = channel.url
            video.play().catch((err) => {
              console.error('Play error:', err)
              setError('Failed to play stream')
            })
            setIsLoading(false)
            setIsPlaying(true)
          } else {
            setError('HLS streams not supported in your browser')
          }
        } else {
          // Direct stream URL (MPEG-TS, RTMP, etc.)
          video.src = channel.url
          video.play().catch((err) => {
            console.error('Play error:', err)
            // Some streams fail silently, that's okay
          })
          setIsLoading(false)
          setIsPlaying(true)
        }
      } catch (err) {
        console.error('Error loading stream:', err)
        setError('Failed to load stream')
      }
    }

    playVideo()
  }, [channel])

  // Handle muting
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = muted
    }
  }, [muted])

  // Auto-hide controls on touch/desktop
  const handleMouseMove = () => {
    setShowControls(true)
    clearTimeout(controlsTimeoutRef.current)
    controlsTimeoutRef.current = setTimeout(() => {
      if (isPlaying) setShowControls(false)
    }, 3000)
  }

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause()
        setIsPlaying(false)
      } else {
        videoRef.current.play()
        setIsPlaying(true)
      }
    }
  }

  const requestFullscreen = () => {
    if (containerRef.current?.requestFullscreen) {
      containerRef.current.requestFullscreen()
    }
  }

  return (
    <div
      ref={containerRef}
      className="flex-1 flex flex-col bg-black relative group cursor-none"
      onMouseMove={handleMouseMove}
    >
      {/* Video Element */}
      <video
        ref={videoRef}
        className="flex-1 w-full h-full object-contain"
        controls={false}
        crossOrigin="anonymous"
      />

      {/* Loading Spinner */}
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-accent"></div>
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="absolute inset-0 flex items-center justify-center bg-destructive/20 backdrop-blur-sm">
          <div className="bg-destructive/90 text-white px-6 py-4 rounded-lg text-center max-w-sm">
            <p className="font-semibold mb-2">Playback Error</p>
            <p className="text-sm">{error}</p>
          </div>
        </div>
      )}

      {/* Controls */}
      {showControls && (
        <div className="absolute inset-0 pointer-events-none">
          {/* Top Gradient Overlay */}
          <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-black/60 to-transparent"></div>

          {/* Bottom Controls */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4">
            {/* Progress Bar */}
            <div className="mb-4 h-1 bg-black/40 rounded-full cursor-pointer group/progress hover:h-2 transition-all pointer-events-auto">
              <div className="h-full bg-accent rounded-full"></div>
            </div>

            {/* Control Buttons */}
            <div className="flex items-center justify-between pointer-events-auto">
              <div className="flex items-center gap-2">
                <button
                  onClick={togglePlay}
                  className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                  aria-label={isPlaying ? 'Pause' : 'Play'}
                >
                  {isPlaying ? (
                    <Pause className="w-6 h-6" />
                  ) : (
                    <Play className="w-6 h-6" />
                  )}
                </button>

                <div className="text-sm font-medium max-w-xs truncate">{channel.name}</div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={requestFullscreen}
                  className="p-2 hover:bg-white/20 rounded-lg transition-colors md:flex hidden"
                  aria-label="Fullscreen"
                >
                  <Maximize className="w-5 h-5" />
                </button>

                {onClose && (
                  <button
                    onClick={onClose}
                    className="p-2 hover:bg-white/20 rounded-lg transition-colors md:hidden"
                    aria-label="Close"
                  >
                    <X className="w-5 h-5" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Play Button Overlay */}
          {!isPlaying && !isLoading && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <button
                onClick={togglePlay}
                className="p-6 bg-accent/80 hover:bg-accent rounded-full transition-colors pointer-events-auto shadow-lg"
                aria-label="Play"
              >
                <Play className="w-8 h-8 text-black" />
              </button>
            </div>
          )}
        </div>
      )}

      {/* Tap to show controls (mobile) */}
      {!showControls && (
        <button
          onClick={handleMouseMove}
          className="absolute inset-0 cursor-pointer"
          aria-label="Show controls"
        />
      )}
    </div>
  )
}
