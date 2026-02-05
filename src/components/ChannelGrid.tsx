import { Channel } from '../types'
import { Play } from 'lucide-react'

interface ChannelGridProps {
  channels: Channel[]
  selectedChannel: Channel | null
  onChannelSelect: (channel: Channel) => void
}

export function ChannelGrid({ channels, selectedChannel, onChannelSelect }: ChannelGridProps) {
  return (
    <div className="flex-1 overflow-y-auto">
      <div className="grid grid-cols-1 gap-2 p-2">
        {channels.map((channel) => (
          <button
            key={channel.id}
            onClick={() => onChannelSelect(channel)}
            className={`channel-card flex items-center gap-3 p-3 text-left transition-all ${
              selectedChannel?.id === channel.id
                ? 'ring-2 ring-accent bg-accent/10'
                : 'hover:bg-muted'
            }`}
            aria-label={`Select ${channel.name}`}
          >
            {channel.logo ? (
              <img
                src={channel.logo}
                alt={channel.name}
                className="w-12 h-12 object-contain rounded flex-shrink-0"
                onError={(e) => {
                  e.currentTarget.style.display = 'none'
                }}
              />
            ) : (
              <div className="w-12 h-12 rounded bg-muted flex items-center justify-center flex-shrink-0">
                <Play className="w-6 h-6 text-muted-foreground" />
              </div>
            )}

            <div className="flex-1 min-w-0">
              <p className="font-medium truncate text-sm">{channel.name}</p>
              {channel.category && (
                <p className="text-xs text-muted-foreground truncate">{channel.category}</p>
              )}
            </div>

            {selectedChannel?.id === channel.id && (
              <div className="flex-shrink-0 w-2 h-2 rounded-full bg-accent"></div>
            )}
          </button>
        ))}
      </div>

      {channels.length === 0 && (
        <div className="flex items-center justify-center h-full text-muted-foreground">
          No channels available
        </div>
      )}
    </div>
  )
}
