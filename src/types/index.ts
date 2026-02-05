export interface Channel {
  id: string
  name: string
  logo?: string
  image?: string
  url: string
  category?: string
  epg?: string
}

export interface Country {
  code: string
  name: string
  flag?: string
}

export interface ApiResponse {
  channels: Channel[]
  updated?: number
}
