'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'

const INTRO_STORAGE_KEY = 'laz-army-intro-shown'

export default function WebsiteIntro() {
  const [phase, setPhase] = useState<'hidden' | 'visible' | 'fading'>('hidden')

  useEffect(() => {
    if (window.sessionStorage.getItem(INTRO_STORAGE_KEY) === 'true') {
      return
    }

    window.sessionStorage.setItem(INTRO_STORAGE_KEY, 'true')
    setPhase('visible')

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const fadeTimer = window.setTimeout(() => {
      setPhase('fading')
    }, 1400)

    const hideTimer = window.setTimeout(() => {
      setPhase('hidden')
      document.body.style.overflow = previousOverflow
    }, 2200)

    return () => {
      window.clearTimeout(fadeTimer)
      window.clearTimeout(hideTimer)
      document.body.style.overflow = previousOverflow
    }
  }, [])

  if (phase === 'hidden') return null

  return (
    <div
      role="presentation"
      aria-hidden="true"
      className={`fixed inset-0 z-[999] flex items-center justify-center bg-black transition-opacity duration-700 ${
        phase === 'fading' ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div className="relative h-72 w-72 sm:h-96 sm:w-96">
        <Image
          src="/favicon.png"
          alt=""
          fill
          priority
          className="object-contain"
          sizes="(max-width: 640px) 288px, 384px"
        />
      </div>
    </div>
  )
}
