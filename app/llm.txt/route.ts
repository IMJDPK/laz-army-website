import { NextResponse } from 'next/server'
import { getLlmsText } from '../../lib/llms'

export const revalidate = 86400

export async function GET() {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.lazarmyrecords.com')
    .replace(/\/$/, '')

  return new NextResponse(getLlmsText(baseUrl), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, s-maxage=86400, stale-while-revalidate=604800',
      'X-Content-Type-Options': 'nosniff',
    },
  })
}
