'use client'

import { useEffect, useRef, useState } from 'react'

interface Video {
  id: string
  videoId: string
  title: string
  views: number
  publishedAt: string
  thumbnail: string
}

// Animated counter component
function AnimatedCounter({ value, suffix = '' }: { value: number; suffix?: string }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    const duration = 2000 // 2 seconds
    const steps = 60
    const increment = value / steps
    let current = 0

    const timer = setInterval(() => {
      current += increment
      if (current >= value) {
        setCount(value)
        clearInterval(timer)
      } else {
        setCount(Math.floor(current))
      }
    }, duration / steps)

    return () => clearInterval(timer)
  }, [value])

  const formatViews = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`
    return num.toLocaleString()
  }

  return (
    <span className="font-bold tabular-nums">
      {formatViews(count)}{suffix}
    </span>
  )
}

export default function Music() {
  const [videos, setVideos] = useState<Video[]>([])
  const [videoViews, setVideoViews] = useState<Record<string, number>>({})
  const [isLoadingViews, setIsLoadingViews] = useState(true)
  const [hasError, setHasError] = useState(false)
  const [isInView, setIsInView] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const [activeVideoId, setActiveVideoId] = useState('')
  const [isAutoplayReady, setIsAutoplayReady] = useState(false)
  const feedRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const fetchVideoData = async () => {
      try {
        const response = await fetch('/api/youtube/videos')
        const data = await response.json()
        if (!response.ok) {
          throw new Error(data.error || 'Unable to load YouTube videos.')
        }

        const videoData: Video[] = (data.videos || []).map((video: any, index: number) => ({
          id: String(index + 1),
          videoId: video.id,
          title: video.title,
          views: Number(video.views || 0),
          publishedAt: video.publishedAt,
          thumbnail: video.thumbnail,
        }))

        setVideos(videoData)
        const viewCounts: Record<string, number> = {}
        videoData.forEach((video) => {
          if (video.views) viewCounts[video.videoId] = video.views
        })
        setVideoViews(viewCounts)
      } catch {
        setHasError(true)
      } finally {
        setIsLoadingViews(false)
      }
    }

    fetchVideoData()
  }, [])

  useEffect(() => {
    const element = feedRef.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.35 }
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [videos.length])

  useEffect(() => {
    if (!isInView || isPaused || videos.length < 2) return

    const timer = window.setInterval(() => {
      const element = feedRef.current
      if (!element) return

      const nextPosition = element.scrollLeft + element.clientWidth * 0.72
      const atEnd = element.scrollLeft + element.clientWidth >= element.scrollWidth - 8
      element.scrollTo({
        left: atEnd ? 0 : nextPosition,
        behavior: 'smooth',
      })
    }, 3200)

    return () => window.clearInterval(timer)
  }, [isInView, isPaused, videos.length])

  useEffect(() => {
    if (!isInView || videos.length === 0) return

    const timer = window.setTimeout(() => {
      setActiveVideoId(videos[0].videoId)
      setIsAutoplayReady(true)
    }, 5000)

    return () => window.clearTimeout(timer)
  }, [isInView, videos])

  useEffect(() => {
    if (!isInView) {
      setActiveVideoId('')
      setIsAutoplayReady(false)
    }
  }, [isInView])

  const handleFeedScroll = () => {
    const container = feedRef.current
    if (!container) return

    const cards = Array.from(
      container.querySelectorAll<HTMLElement>('[data-video-card]')
    )
    const containerCenter = container.scrollLeft + container.clientWidth / 2
    let nearestVideoId = ''
    let nearestDistance = Number.POSITIVE_INFINITY

    cards.forEach((card) => {
      const cardCenter = card.offsetLeft + card.offsetWidth / 2
      const distance = Math.abs(cardCenter - containerCenter)
      if (distance < nearestDistance) {
        nearestVideoId = card.dataset.videoId || ''
        nearestDistance = distance
      }
    })

    if (nearestVideoId) {
      setActiveVideoId(nearestVideoId)
      setIsAutoplayReady(true)
    }
  }

  // JHOOTE KA JANAZA (THE LIAR'S FUNERAL) – Latest Release
  const featuredRelease = {
    artwork: "/assets/JHOOTE KA JANAZA (THE LIAR'S FUNERAL).jpeg",
    videoId: 'BGw1taS5tq0',
    title: "JHOOTE KA JANAZA (THE LIAR'S FUNERAL)",
    artists: 'Lazarus',
    description: "Lazarus returns on the mic to orchestrate a liar's funeral, with proof.",
    credits: [
      { label: 'Written & Performed by', value: 'Lazarus' },
      { label: 'Music Produced by', value: 'Kaky Thou$and' },
      { label: 'Music Engineered by', value: 'Hugo Castillo' },
      { label: 'Music Mastered by', value: 'Andray Higgins' },
      { label: 'Edited & Directed by', value: 'Matt Alonzo' },
      { label: 'Executive Producer', value: 'Lazarus' },
    ],
    youtubeLink: 'https://youtu.be/BGw1taS5tq0?si=3pqkJzhAdFZ81zC-'
  }

  // Deathblow – Lazarus & Swifty McVay
  const trackArtwork = '/assets/Deathblow.png'
  const trackTitle = 'Deathblow'
  const trackArtists = 'Lazarus & Swifty McVay (D12)'
  const trackDescription = "Lazarus and Swifty McVay of D12 show why you don't mess with DETROIT!"
  const trackCredits = {
    written: 'Lazarus & Swifty McVay',
    produced: 'Stan Da Man',
    engineered: 'Hugo Castillo',
    mixed: 'Jake Bass',
    mastered: 'Andray Higgins',
    video: 'Matt Alonzo',
    executive: 'Lazarus'
  }
  const platformLinks: { name: string; url: string; style: string }[] = [
    {
      name: 'YouTube',
      url: 'https://youtu.be/JADGm6fdotQ',
      style: 'bg-red-600 hover:bg-red-700'
    }
  ]

  return (
    <section id="music" className="py-12 sm:py-16 px-4 sm:px-6 bg-black">
      <div className="max-w-7xl mx-auto">
        {/* Visually Appealing Header */}
        <div className="text-center mb-16 relative">
          {/* Decorative line above */}
          <div className="flex items-center justify-center mb-6">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-yellow-400"></div>
            <div className="mx-4">
              <svg className="w-8 h-8 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                <path d="M18 3a1 1 0 00-1.196-.98l-10 2A1 1 0 006 5v9.114A4.369 4.369 0 005 14c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2V7.82l8-1.6v5.894A4.37 4.37 0 0015 12c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2V3z" />
              </svg>
            </div>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-yellow-400"></div>
          </div>
          
          <h2 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 bg-clip-text text-transparent animate-fadeInUp">
            Official Music Videos
          </h2>
          <p className="text-gray-400 text-lg md:text-xl font-light animate-fadeInUp animation-delay-200">
            Experience the visual artistry of Lazarus
          </p>
          
          {/* Decorative line below */}
          <div className="mt-6 flex items-center justify-center">
            <div className="h-1 w-24 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full"></div>
          </div>
        </div>

        {/* Featured Release Section */}
        <div className="mb-12 grid lg:grid-cols-3 gap-8 items-stretch">
          <div className="lg:col-span-1 flex flex-col">
            <div className="relative overflow-hidden rounded-xl border border-red-500/30 shadow-lg shadow-red-500/10">
              <img
                src={featuredRelease.artwork}
                alt={`${featuredRelease.title} cover art`}
                className="w-full aspect-square object-cover"
                loading="lazy"
                onError={(e) => {
                  // Fallback to video thumbnail if artwork doesn't exist yet
                  const target = e.currentTarget;
                  target.src = `https://img.youtube.com/vi/${featuredRelease.videoId}/maxresdefault.jpg`;
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <h3 className="text-xl font-bold text-white mb-1">{featuredRelease.title}</h3>
                <p className="text-sm text-red-300 tracking-wide">{featuredRelease.artists}</p>
                <p className="text-xs text-gray-400 mt-2">© 2026 Laz Army Records</p>
                {/* Animated View Counter */}
                {!isLoadingViews && videoViews[featuredRelease.videoId] && (
                  <div className="mt-3 flex items-center gap-2 text-gray-300">
                    <svg className="w-4 h-4 text-red-500 animate-pulse" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                      <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-xs font-semibold">
                      <AnimatedCounter value={videoViews[featuredRelease.videoId]} suffix="+ views & counting" />
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
          <div className="lg:col-span-2 flex flex-col justify-between">
            <div>
              <h4 className="text-2xl font-bold mb-4 bg-gradient-to-r from-red-500 via-orange-500 to-yellow-400 bg-clip-text text-transparent">
                Newest Release: {featuredRelease.title}
              </h4>
              <p className="text-gray-300 mb-4 max-w-prose">
                {featuredRelease.description}
              </p>
              <div className="mb-6 text-sm text-gray-400 space-y-1">
                {featuredRelease.credits.map((credit) => (
                  <p key={credit.label}><span className="text-gray-500">{credit.label}:</span> {credit.value}</p>
                ))}
              </div>
              <p className="text-gray-400 mb-6 text-sm">
                Watch now and visit the official site:
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={featuredRelease.youtubeLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-5 py-3 rounded-full font-semibold text-sm shadow hover:shadow-lg transition-all"
                  aria-label="Watch on YouTube"
                >
                  <span>YouTube</span>
                  <svg
                    className="w-4 h-4 opacity-70 group-hover:opacity-100 transition-opacity"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 5l7 7-7 7M5 12h15" />
                  </svg>
                </a>
              </div>
            </div>
            <div className="mt-8 text-xs text-gray-500">
              <p>
                Official release page and video are live now. Additional platform availability may vary by region and release timing.
              </p>
            </div>
          </div>
        </div>

        {/* Deathblow Featured Track Section */}
        <div className="mb-20 grid lg:grid-cols-3 gap-8 items-stretch">
          <div className="lg:col-span-1 flex flex-col">
            <div className="relative overflow-hidden rounded-xl border border-yellow-500/30 shadow-lg shadow-yellow-500/10">
              <img
                src={trackArtwork}
                alt={`${trackTitle} cover art`}
                className="w-full aspect-square object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <h3 className="text-xl font-bold text-white mb-1">{trackTitle}</h3>
                <p className="text-sm text-yellow-300 tracking-wide">{trackArtists}</p>
                <p className="text-xs text-gray-400 mt-2">© 2026 Laz Army Records</p>
                {/* Animated View Counter */}
                {!isLoadingViews && videoViews['JADGm6fdotQ'] && (
                  <div className="mt-3 flex items-center gap-2 text-gray-300">
                    <svg className="w-4 h-4 text-red-500 animate-pulse" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                      <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-xs font-semibold">
                      <AnimatedCounter value={videoViews['JADGm6fdotQ']} suffix="+ views & counting" />
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
          <div className="lg:col-span-2 flex flex-col justify-between">
            <div>
              <h4 className="text-2xl font-bold mb-4 bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 bg-clip-text text-transparent">
                Deathblow
              </h4>
              <p className="text-gray-300 mb-4 max-w-prose">
                {trackDescription}
              </p>
              <div className="mb-6 text-sm text-gray-400 space-y-1">
                <p><span className="text-gray-500">Written & Performed by:</span> {trackCredits.written}</p>
                <p><span className="text-gray-500">Produced by:</span> {trackCredits.produced}</p>
                <p><span className="text-gray-500">Engineered by:</span> {trackCredits.engineered}</p>
                <p><span className="text-gray-500">Mixed by:</span> {trackCredits.mixed}</p>
                <p><span className="text-gray-500">Mastered by:</span> {trackCredits.mastered}</p>
                <p><span className="text-gray-500">Video by:</span> {trackCredits.video}</p>
                <p><span className="text-gray-500">Executive Producer:</span> {trackCredits.executive}</p>
              </div>
              <p className="text-gray-400 mb-6 text-sm">
                Stream now on all major platforms:
              </p>
              <div className="flex flex-wrap gap-3">
                {platformLinks.map(pl => (
                  <a
                    key={pl.name}
                    href={pl.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group inline-flex items-center gap-2 ${pl.style} text-white px-5 py-3 rounded-full font-semibold text-sm shadow hover:shadow-lg transition-all`}
                    aria-label={`Listen on ${pl.name}`}
                  >
                    <span>{pl.name}</span>
                    <svg
                      className="w-4 h-4 opacity-70 group-hover:opacity-100 transition-opacity"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 5l7 7-7 7M5 12h15" />
                    </svg>
                  </a>
                ))}
              </div>
            </div>
            <div className="mt-8 text-xs text-gray-500">
              <p>
                Available on Apple Music, Spotify, YouTube, and YouTube Music. Some platforms may require account login or regional availability.
              </p>
            </div>
          </div>
        </div>

        <div
          ref={feedRef}
          onScroll={handleFeedScroll}
          className="flex gap-5 overflow-x-auto overscroll-x-contain snap-x snap-mandatory pb-4 touch-pan-x"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
          aria-label="Swipe through Lazarus YouTube videos"
        >
          {isLoadingViews && (
            <div className="w-full text-center text-neutral-400 py-12">
              Loading official YouTube videos…
            </div>
          )}

          {!isLoadingViews && hasError && (
            <div className="w-full rounded-2xl border border-red-500/30 bg-red-500/10 p-6 text-neutral-300">
              The YouTube feed could not be loaded. Use the official channel link below.
            </div>
          )}

          {!isLoadingViews && !hasError && videos.map((video) => (
            <article
              key={video.videoId}
              data-video-card
              data-video-id={video.videoId}
              className="group min-w-[82vw] sm:min-w-[360px] md:min-w-[420px] snap-start overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-950"
            >
              <div className="relative aspect-video overflow-hidden">
                {isAutoplayReady && activeVideoId === video.videoId ? (
                  <iframe
                    key={video.videoId}
                    src={`https://www.youtube.com/embed/${video.videoId}?autoplay=1&mute=1&controls=1&playsinline=1&rel=0`}
                    title={video.title}
                    className="h-full w-full"
                    allow="autoplay; encrypted-media; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setActiveVideoId(video.videoId)
                      setIsAutoplayReady(true)
                    }}
                    className="h-full w-full"
                    aria-label={`Play ${video.title} muted`}
                  >
                    <img
                      src={video.thumbnail}
                      alt={`Lazarus - ${video.title}`}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <span className="absolute inset-0 bg-black/20 group-hover:bg-black/5 transition-colors" />
                    <span className="absolute inset-0 flex items-center justify-center">
                      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-red-600 shadow-xl transition-transform group-hover:scale-110">
                        <svg className="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </span>
                    </span>
                  </button>
                )}
              </div>
              <div className="p-5">
                <h4 className="text-white font-semibold line-clamp-2 min-h-[3rem]">
                  {video.title}
                </h4>
                <div className="mt-3 flex items-center justify-between gap-3 text-xs text-neutral-500">
                  <span>
                    {video.publishedAt
                      ? new Date(video.publishedAt).toLocaleDateString(undefined, {
                          timeZone: 'UTC',
                        })
                      : 'Official Lazarus video'}
                  </span>
                  {videoViews[video.videoId] > 0 && (
                    <span><AnimatedCounter value={videoViews[video.videoId]} /> views</span>
                  )}
                  <a
                    href={`https://www.youtube.com/watch?v=${video.videoId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-red-400 hover:text-red-300"
                  >
                    Open on YouTube
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* View All Button */}
        <div className="mt-12 text-center">
          <a
            href="https://www.youtube.com/@LazDetroit/videos"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 text-white font-bold px-8 py-4 rounded-full transition-all duration-300 shadow-lg hover:shadow-purple-500/50"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
            </svg>
            View All Videos on YouTube
          </a>
        </div>
      </div>
    </section>
  )
}
