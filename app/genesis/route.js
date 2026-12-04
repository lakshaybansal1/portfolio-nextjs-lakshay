import { createHash, timingSafeEqual } from 'node:crypto'
import { brotliDecompressSync } from 'node:zlib'

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

const headers = {
  'Cache-Control': 'private, no-store',
  'X-Robots-Tag': 'noindex, nofollow',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'no-referrer',
}

export function GET(request) {
  const password = process.env.GENESIS_DEMO_PASSWORD
  const document = process.env.GENESIS_DEMO_HTML
  if (!password || !document) return new Response('Not found', { status: 404, headers })

  const digest = input => createHash('sha256').update(input).digest()
  const expected = 'Basic ' + Buffer.from('genesis:' + password).toString('base64')
  if (!timingSafeEqual(digest(request.headers.get('authorization') ?? ''), digest(expected))) {
    return new Response('Sign in to open GENESIS.', {
      status: 401,
      headers: { ...headers, 'WWW-Authenticate': 'Basic realm="GENESIS", charset="UTF-8"' },
    })
  }

  return new Response(brotliDecompressSync(Buffer.from(document, 'base64')), {
    headers: {
      ...headers,
      'Content-Type': 'text/html; charset=utf-8',
      'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; worker-src blob:; base-uri 'none'; frame-ancestors 'none'; form-action 'none'",
    },
  })
}
