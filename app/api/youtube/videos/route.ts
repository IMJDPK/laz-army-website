import { NextResponse } from 'next/server'

export const revalidate = 3600

const cacheHeaders = {
  'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
}

interface YouTubeVideo {
  id: string
  title: string
  publishedAt: string
  views: number
  thumbnail: string
}

export async function GET() {
  const apiKey = process.env.YOUTUBE_API_KEY || process.env.NEXT_PUBLIC_YOUTUBE_API_KEY
  const channelId = process.env.YOUTUBE_CHANNEL_ID || 'UCBl2tOeRn9f6fun70Afl_ww'

  if (!apiKey) {
    return NextResponse.json(
      { error: 'YouTube API key is not configured.' },
      { status: 503, headers: { 'Cache-Control': 'no-store' } }
    )
  }

  try {
    const channelUrl = new URL('https://www.googleapis.com/youtube/v3/channels')
    channelUrl.searchParams.set('part', 'contentDetails')
    channelUrl.searchParams.set('id', channelId)
    channelUrl.searchParams.set('key', apiKey)

    const channelResponse = await fetch(channelUrl, {
      next: { revalidate: 86400 },
    })
    if (!channelResponse.ok) {
      throw new Error(`YouTube channel request failed (${channelResponse.status}).`)
    }

    const channelData = await channelResponse.json()
    const uploadsPlaylistId =
      channelData.items?.[0]?.contentDetails?.relatedPlaylists?.uploads

    if (!uploadsPlaylistId) {
      throw new Error('YouTube uploads playlist was not found.')
    }

    const playlistUrl = new URL('https://www.googleapis.com/youtube/v3/playlistItems')
    playlistUrl.searchParams.set('part', 'snippet,contentDetails')
    playlistUrl.searchParams.set('playlistId', uploadsPlaylistId)
    playlistUrl.searchParams.set('maxResults', '50')
    playlistUrl.searchParams.set('key', apiKey)

    const playlistResponse = await fetch(playlistUrl, {
      next: { revalidate: 3600 },
    })
    if (!playlistResponse.ok) {
      throw new Error(`YouTube playlist request failed (${playlistResponse.status}).`)
    }

    const playlistData = await playlistResponse.json()
    const items = playlistData.items || []
    const videoIds = items
      .map((item: any) => item.contentDetails?.videoId)
      .filter(Boolean)

    if (videoIds.length === 0) {
      return NextResponse.json({ videos: [] }, { headers: cacheHeaders })
    }

    const videosUrl = new URL('https://www.googleapis.com/youtube/v3/videos')
    videosUrl.searchParams.set('part', 'snippet,statistics')
    videosUrl.searchParams.set('id', videoIds.join(','))
    videosUrl.searchParams.set('key', apiKey)

    const videosResponse = await fetch(videosUrl, {
      next: { revalidate: 3600 },
    })
    if (!videosResponse.ok) {
      throw new Error(`YouTube videos request failed (${videosResponse.status}).`)
    }

    const videosData = await videosResponse.json()
    const videoById = new Map<string, any>(
      (videosData.items || []).map((item: any) => [item.id, item])
    )

    const videos: YouTubeVideo[] = items.flatMap((item: any) => {
      const videoId = item.contentDetails?.videoId
      const video = videoById.get(videoId)
      if (!video) return []

      return [{
        id: videoId,
        title: video.snippet?.title || item.snippet?.title || 'Lazarus video',
        publishedAt: video.snippet?.publishedAt || item.snippet?.publishedAt || '',
        views: Number(video.statistics?.viewCount || 0),
        thumbnail:
          video.snippet?.thumbnails?.high?.url ||
          video.snippet?.thumbnails?.medium?.url ||
          `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`,
      }]
    })

    return NextResponse.json({ videos }, { headers: cacheHeaders })
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Unable to fetch YouTube videos.'
    return NextResponse.json(
      { error: message },
      { status: 502, headers: { 'Cache-Control': 'no-store' } }
    )
  }
}
