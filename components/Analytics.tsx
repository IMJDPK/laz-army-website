'use client'

import { useEffect, useState, Suspense } from 'react'
import { usePathname, useSearchParams } from 'next/navigation'

// Google Analytics tracking ID
const GA_TRACKING_ID = process.env.NEXT_PUBLIC_GA_ID || 'G-XLSDCP2LE0'
const CONSENT_KEY = 'laz-army-cookie-consent-v2'
const ENABLE_TILT_EVENT = 'laz-army-enable-tilt'

// Page view tracking
export function pageview(url: string) {
  if (typeof window !== 'undefined' && (window as any).gtag) {
    (window as any).gtag('config', GA_TRACKING_ID, {
      page_path: url,
    })
  }
}

// Event tracking
export function event({ action, category, label, value }: {
  action: string
  category: string
  label?: string
  value?: number
}) {
  if (typeof window !== 'undefined' && (window as any).gtag) {
    (window as any).gtag('event', action, {
      event_category: category,
      event_label: label,
      value: value,
    })
  }
}

// Analytics tracking component
function AnalyticsTracker() {
  const pathname = usePathname()
  const searchParams = useSearchParams()

  useEffect(() => {
    if (pathname) {
      const url = pathname + (searchParams?.toString() ? `?${searchParams.toString()}` : '')
      pageview(url)
    }
  }, [pathname, searchParams])

  return null
}

// Analytics component to include in layout
export default function Analytics() {
  const [consent, setConsent] = useState<'accepted' | 'declined' | null>(null)
  const [isReady, setIsReady] = useState(false)

  useEffect(() => {
    const savedConsent = window.localStorage.getItem(CONSENT_KEY)
    if (savedConsent === 'accepted' || savedConsent === 'declined') {
      setConsent(savedConsent)
    }
    setIsReady(true)
  }, [])

  useEffect(() => {
    if (consent !== 'accepted' || document.getElementById('google-analytics-script')) {
      return
    }

    const analyticsWindow = window as Window & {
      dataLayer?: unknown[][]
      gtag?: (...args: unknown[]) => void
    }
    analyticsWindow.dataLayer = analyticsWindow.dataLayer || []
    analyticsWindow.gtag = (...args: unknown[]) => {
      analyticsWindow.dataLayer?.push(args)
    }
    analyticsWindow.gtag('js', new Date())
    analyticsWindow.gtag('config', GA_TRACKING_ID, {
      anonymize_ip: true,
      page_path: window.location.pathname,
    })

    const script = document.createElement('script')
    script.id = 'google-analytics-script'
    script.async = true
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_TRACKING_ID}`
    document.head.appendChild(script)
  }, [consent])

  const saveConsent = (value: 'accepted' | 'declined') => {
    window.localStorage.setItem(CONSENT_KEY, value)
    setConsent(value)

    if (value === 'accepted') {
      window.dispatchEvent(new Event(ENABLE_TILT_EVENT))
    }
  }

  return (
    <>
      {consent === 'accepted' && (
        <Suspense fallback={null}>
          <AnalyticsTracker />
        </Suspense>
      )}

      {isReady && consent === null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cookie-banner-title"
          className="fixed inset-x-0 bottom-0 z-[100] border-t border-neutral-700 bg-neutral-950/95 p-4 shadow-2xl backdrop-blur-md sm:p-6"
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-3xl">
              <h2 id="cookie-banner-title" className="font-bold text-white">
                Cookies and analytics
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-neutral-300">
                We use optional analytics cookies to understand site usage and improve the experience.
                On supported phones, accepting also enables a subtle device-tilt parallax effect.
                You can accept or decline.{' '}
                <a href="/privacy" className="underline hover:text-yellow-300">
                  Read our privacy policy
                </a>
                .
              </p>
            </div>
            <div className="flex flex-col gap-2 sm:flex-row sm:flex-shrink-0">
              <button
                type="button"
                onClick={() => saveConsent('declined')}
                className="rounded-full border border-neutral-600 px-5 py-3 text-sm font-semibold text-white hover:bg-neutral-800"
              >
                Decline
              </button>
              <button
                type="button"
                onClick={() => saveConsent('accepted')}
                className="rounded-full bg-yellow-400 px-5 py-3 text-sm font-bold text-black hover:bg-yellow-300"
              >
                Accept analytics & tilt
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

// Custom hooks for tracking specific events
export function useTrackEvent() {
  return (action: string, category: string, label?: string, value?: number) => {
    event({ action, category, label, value })
  }
}

// Pre-defined event trackers for common actions
export const trackStreamClick = (platform: string) => {
  event({
    action: 'click',
    category: 'Music',
    label: `Stream on ${platform}`,
  })
}

export const trackGearClick = (item: string) => {
  event({
    action: 'click',
    category: 'Gear',
    label: item,
  })
}

export const trackEmailSignup = () => {
  event({
    action: 'signup',
    category: 'Newsletter',
    label: 'Email List Join',
  })
}

export const trackTicketPurchase = (venue: string, value?: number) => {
  event({
    action: 'purchase',
    category: 'Tour',
    label: venue,
    value: value,
  })
}

export const trackSocialClick = (platform: string) => {
  event({
    action: 'click',
    category: 'Social',
    label: platform,
  })
}

export const trackContactSubmit = () => {
  event({
    action: 'submit',
    category: 'Contact',
    label: 'Contact Form',
  })
}
