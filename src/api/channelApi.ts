import axios from 'axios'
import { Channel } from '../types'

// Using raw (uncompressed) JSON for simplicity
const FAMELACK_BASE_URL = 'https://raw.githubusercontent.com/ismlhbb/famelack-channels/main/channels/raw/countries'

export const AVAILABLE_COUNTRIES = [
  { code: 'us', name: 'United States' },
  { code: 'uk', name: 'United Kingdom' },
  { code: 'ca', name: 'Canada' },
  { code: 'au', name: 'Australia' },
  { code: 'in', name: 'India' },
  { code: 'id', name: 'Indonesia' },
  { code: 'br', name: 'Brazil' },
  { code: 'mx', name: 'Mexico' },
  { code: 'de', name: 'Germany' },
  { code: 'fr', name: 'France' },
  { code: 'es', name: 'Spain' },
  { code: 'it', name: 'Italy' },
  { code: 'jp', name: 'Japan' },
  { code: 'kr', name: 'South Korea' },
  { code: 'sg', name: 'Singapore' },
  { code: 'th', name: 'Thailand' },
]

/**
 * Fetches channels for a specific country from famelack-channels repository
 * Uses raw uncompressed JSON for simplicity
 */
export async function fetchChannels(countryCode: string): Promise<Channel[]> {
  try {
    const url = `${FAMELACK_BASE_URL}/${countryCode}.json`
    console.log(`[fetchChannels] Fetching from ${url}`)

    const response = await axios.get(url, {
      timeout: 10000,
    })

    console.log(`[fetchChannels] Got response, checking data type`)

    let data = response.data
    console.log(`[fetchChannels] Data type:`, typeof data, "isArray:", Array.isArray(data))

    // Handle if data is wrapped
    if (!Array.isArray(data) && typeof data === 'object') {
      const possibleArray = data.channels || data.results || data.data || data.items
      if (Array.isArray(possibleArray)) {
        data = possibleArray
      }
    }

    // Must be an array at this point
    if (!Array.isArray(data)) {
      console.error(`[fetchChannels] Data is not an array:`, typeof data)
      throw new Error('Invalid data format - expected array of channels')
    }

    console.log(`[fetchChannels] Processing ${data.length} channels`)

    // Map to our Channel interface
    const channels: Channel[] = data
      .filter((item: any) => item && typeof item === 'object')
      .map((ch: any, index: number) => {
        // Get the first m3u8 URL from iptv_urls or youtube URL
        const streamUrl = 
          (Array.isArray(ch.iptv_urls) && ch.iptv_urls.length > 0 && ch.iptv_urls[0]) ||
          (Array.isArray(ch.youtube_urls) && ch.youtube_urls.length > 0 && ch.youtube_urls[0]) ||
          undefined

        return {
          id: ch.nanoid || ch.id || `${countryCode}-${index}`,
          name: ch.name || 'Unknown Channel',
          logo: ch.logo || ch.image || undefined,
          url: streamUrl,
          category: ch.category || undefined,
          epg: ch.epg || undefined,
        }
      })

    // Filter out channels without URLs
    const validChannels = channels.filter((ch) => ch.url && ch.url.trim())
    console.log(`[fetchChannels] Valid channels: ${validChannels.length} (filtered from ${channels.length})`)

    if (validChannels.length === 0) {
      console.warn(`[fetchChannels] No channels with URLs found`)
    }

    return validChannels
  } catch (error) {
    console.error(`[fetchChannels] Error:`, error)
    throw new Error(`Failed to fetch channels for ${countryCode}: ${error instanceof Error ? error.message : String(error)}`)
  }
}

