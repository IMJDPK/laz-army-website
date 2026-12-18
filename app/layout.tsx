import './globals.css'
import type { Metadata } from 'next'
import { ReactNode } from 'react'
import Analytics from '../components/Analytics'
import WebsiteIntro from '../components/WebsiteIntro'

const base =
  (globalThis as any)?.process?.env?.NEXT_PUBLIC_SITE_URL ||
  'https://www.lazarmyrecords.com'
const baseUrl = base.replace(/\/$/, '')

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: 'Lazarus - Hip Hop Artist, Rapper & Physician | Laz Army Records',
    template: '%s | Laz Army Records',
  },
  description: 'Official website of Lazarus (Kamran Rashid Khan) — Detroit-born American rapper, songwriter, and physician of Pakistani descent. A Wayne State and Michigan State graduate, Lazarus combines a hospital medicine career with hip-hop, releases, tours, and community.',
  keywords: ['Lazarus rapper', 'Kamran Rashid Khan', 'Laz Army Records', 'Detroit hip hop', 'physician rapper', 'rap music', 'new hip hop', 'underground hip hop', 'Wu-Tang tour'],
  authors: [{ name: 'Lazarus' }],
  creator: 'Lazarus',
  publisher: 'Laz Army Records',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: 'Lazarus - Hip Hop Artist, Rapper & Physician | Laz Army Records',
    description: 'Official website of Lazarus (Kamran Rashid Khan) — rapper, songwriter, and physician. Stream releases, shop Laz Army merch, and follow tours.',
    url: baseUrl,
    siteName: 'Laz Army Records',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: `${baseUrl}/assets/Lazarmy-logo.png`,
        width: 1200,
        height: 630,
        alt: 'Laz Army Records - Lazarus Official Logo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Lazarus - Hip Hop Artist, Rapper & Physician | Laz Army Records',
    description: 'Official website of Lazarus — Detroit-born rapper and physician. Stream music, shop merch, and follow new releases.',
    images: [`${baseUrl}/assets/Lazarmy-logo.png`],
    creator: '@lazdetroit',
  },
  icons: {
    icon: [
      { url: '/favicon.png', type: 'image/png' },
      { url: '/assets/Lazarmy-logo.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: [
      { url: '/assets/Lazarmy-logo.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  manifest: '/site.webmanifest',
  alternates: {
    canonical: baseUrl,
  },
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@graph': [
                {
                  '@type': 'Person',
                  '@id': `${baseUrl}/#lazarus`,
                  name: 'Lazarus',
                  alternateName: ['Kamran Rashid Khan', 'Laz Army'],
                  url: baseUrl,
                  image: `${baseUrl}/assets/Lazarmy-logo.png`,
                  description:
                    'Detroit-born American rapper, songwriter, and physician of Pakistani descent. A Wayne State and Michigan State graduate, Lazarus earned his medical degree in 2010 and later specialized in hospital medicine.',
                  jobTitle: ['Rapper', 'Songwriter', 'Physician'],
                  knowsLanguage: ['English', 'Urdu'],
                  knowsAbout: ['Hip-hop', 'Songwriting', 'Hospital medicine'],
                  alumniOf: [
                    {
                      '@type': 'CollegeOrUniversity',
                      name: 'Wayne State University',
                      sameAs: 'https://en.wikipedia.org/wiki/Wayne_State_University',
                    },
                    {
                      '@type': 'CollegeOrUniversity',
                      name: 'Michigan State University',
                      sameAs:
                        'https://en.wikipedia.org/wiki/Michigan_State_University',
                    },
                  ],
                  sameAs: [
                    'http://www.lazarmy.com/',
                    'https://en.wikipedia.org/wiki/Lazarus_(rapper)',
                    'https://www.youtube.com/@LazDetroit',
                    'https://open.spotify.com/artist/5KZfRaQHfjizCZsoRV9vqA',
                    'https://www.instagram.com/lazdetroit/',
                    'https://www.facebook.com/LazDetroit',
                    'https://www.tiktok.com/@lazdetroit',
                  ],
                  affiliation: {
                    '@id': `${baseUrl}/#laz-army-records`,
                  },
                },
                {
                  '@type': 'Organization',
                  '@id': `${baseUrl}/#laz-army-records`,
                  name: 'Laz Army Records',
                  url: baseUrl,
                  founder: {
                    '@id': `${baseUrl}/#lazarus`,
                  },
                },
                {
                  '@type': 'Organization',
                  '@id': 'https://imjdagency.com/#organization',
                  name: 'IMJD Agency',
                  url: 'https://imjdagency.com/',
                  description: 'Website design and development agency.',
                },
                {
                  '@type': 'WebSite',
                  '@id': `${baseUrl}/#website`,
                  url: baseUrl,
                  name: 'Laz Army Records',
                  description:
                    'Official website of Lazarus, with music, releases, tours, merchandise, news, and community.',
                  inLanguage: 'en-US',
                  publisher: {
                    '@id': `${baseUrl}/#laz-army-records`,
                  },
                  creator: {
                    '@id': 'https://imjdagency.com/#organization',
                  },
                  copyrightHolder: {
                    '@id': 'https://imjdagency.com/#organization',
                  },
                  copyrightNotice: 'Copyright © 2007–2027 IMJD. All Rights Reserved.',
                },
                {
                  '@type': 'WebPage',
                  '@id': `${baseUrl}/#webpage`,
                  url: baseUrl,
                  name:
                    'Lazarus - Hip Hop Artist, Rapper & Physician | Laz Army Records',
                  description:
                    'Official website of Lazarus, with music, releases, tours, merchandise, news, and community.',
                  isPartOf: {
                    '@id': `${baseUrl}/#website`,
                  },
                  about: {
                    '@id': `${baseUrl}/#lazarus`,
                  },
                  mainEntity: {
                    '@id': `${baseUrl}/#lazarus`,
                  },
                  inLanguage: 'en-US',
                  dateModified: '2026-12-18',
                },
              ],
            }),
          }}
        />
      </head>
      <body>
        <WebsiteIntro />
        {children}
        <Analytics />
      </body>
    </html>
  )
}