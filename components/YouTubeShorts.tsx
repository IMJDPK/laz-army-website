'use client'

import { useEffect, useState } from 'react'

interface Short {
  id: string
  title: string
  publishedAt: string
  views: number
  thumbnail: string
}

export default function YouTubeShorts() {
  const [shorts, setShorts] = useState<Short[]>([])
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const loadShorts = async () => {
      try {
        const response = await fetch('/api/youtube/shorts')
        const data = await response.json()
        if (!response.ok) {
          throw new Error(data.error || 'Unable to load YouTube Shorts.')
        }
        setShorts(data.shorts || [])
      } catch (requestError) {
        setError(
          requestError instanceof Error
            ? requestError.message
            : 'Unable to load YouTube Shorts.'
        )
      } finally {
        setIsLoading(false)
      }
    }

    loadShorts()
  }, [])

  return (
    <section id="shorts" className="py-16 px-6 scroll-mt-24">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-red-400 mb-3">
              YouTube Shorts
            </p>
            <h2 className="text-4xl md:text-5xl font-black">Latest Reels</h2>
            <p className="text-neutral-400 mt-3 max-w-2xl">
              Swipe through the newest short-form videos from the official Lazarus channel.
            </p>
          </div>
          <a
            href="https://www.youtube.com/@LazDetroit/shorts"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full border border-red-500/50 px-5 py-3 text-sm font-semibold text-red-300 hover:bg-red-500 hover:text-white transition-colors"
          >
            View all Shorts
          </a>
        </div>

        {isLoading && (
          <div className="flex gap-4 overflow-hidden">
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="min-w-[240px] aspect-[9/16] rounded-2xl bg-neutral-900 animate-pulse" />
            ))}
          </div>
        )}

        {!isLoading && error && (
          <div className="rounded-2xl border border-red-500/30 bg-red-500/10 p-6 text-neutral-300">
            {error}
          </div>
        )}

        {!isLoading && !error && shorts.length === 0 && (
          <p className="text-neutral-400">No YouTube Shorts are currently available.</p>
        )}

        {!isLoading && shorts.length > 0 && (
          <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory overscroll-x-contain pb-4 touch-pan-x">
            {shorts.map((short) => (
              <a
                key={short.id}
                href={`https://www.youtube.com/shorts/${short.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative min-w-[240px] sm:min-w-[280px] aspect-[9/16] snap-start overflow-hidden rounded-2xl bg-neutral-900"
                aria-label={`Watch ${short.title} on YouTube`}
              >
                <img
                  src={short.thumbnail}
                  alt={short.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="font-semibold text-white line-clamp-3">{short.title}</p>
                  <p className="mt-2 text-xs text-neutral-300">
                    {short.views > 0 ? `${short.views.toLocaleString()} views` : 'YouTube Short'}
                  </p>
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
