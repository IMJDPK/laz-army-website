import { NextResponse } from 'next/server'

export const revalidate = 3600

const cacheHeaders = {
  'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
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
    const searchUrl = new URL('https://www.googleapis.com/youtube/v3/search')
    searchUrl.searchParams.set('part', 'snippet')
    searchUrl.searchParams.set('channelId', channelId)
    searchUrl.searchParams.set('type', 'video')
    searchUrl.searchParams.set('videoDuration', 'short')
    searchUrl.searchParams.set('order', 'date')
    searchUrl.searchParams.set('maxResults', '25')
    searchUrl.searchParams.set('key', apiKey)

    const searchResponse = await fetch(searchUrl, {
      next: { revalidate: 3600 },
    })
    if (!searchResponse.ok) {
      throw new Error(`YouTube Shorts search failed (${searchResponse.status}).`)
    }

    const searchData = await searchResponse.json()
    const videoIds = (searchData.items || [])
      .map((item: any) => item.id?.videoId)
      .filter(Boolean)

    if (videoIds.length === 0) {
      return NextResponse.json({ shorts: [] }, { headers: cacheHeaders })
    }

    const videosUrl = new URL('https://www.googleapis.com/youtube/v3/videos')
    videosUrl.searchParams.set('part', 'snippet,statistics,contentDetails')
    videosUrl.searchParams.set('id', videoIds.join(','))
    videosUrl.searchParams.set('key', apiKey)

    const videosResponse = await fetch(videosUrl, {
      next: { revalidate: 3600 },
    })
    if (!videosResponse.ok) {
      throw new Error(`YouTube Shorts details failed (${videosResponse.status}).`)
    }

    const videosData = await videosResponse.json()
    const shorts = (videosData.items || [])
      .filter((item: any) => {
        const duration = item.contentDetails?.duration || ''
        const match = duration.match(/PT(?:(\d+)M)?(?:(\d+)S)?/)
        if (!match) return false
        const seconds = Number(match[1] || 0) * 60 + Number(match[2] || 0)
        return seconds > 0 && seconds <= 180
      })
      .map((item: any) => ({
        id: item.id,
        title: item.snippet?.title || 'Lazarus Short',
        publishedAt: item.snippet?.publishedAt || '',
        views: Number(item.statistics?.viewCount || 0),
        thumbnail:
          item.snippet?.thumbnails?.maxres?.url ||
          item.snippet?.thumbnails?.high?.url ||
          `https://img.youtube.com/vi/${item.id}/hqdefault.jpg`,
      }))

    return NextResponse.json({ shorts }, { headers: cacheHeaders })
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Unable to fetch YouTube Shorts.'
    return NextResponse.json(
      { error: message },
      { status: 502, headers: { 'Cache-Control': 'no-store' } }
    )
  }
}
