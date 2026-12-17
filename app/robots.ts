import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  const base =
    (globalThis as any)?.process?.env?.NEXT_PUBLIC_SITE_URL ||
    'https://www.lazarmyrecords.com'
  const baseUrl = base.replace(/\/$/, '')
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/'],
      },
    ],
    sitemap: [`${baseUrl}/sitemap.xml`],
    host: baseUrl,
  }
}
