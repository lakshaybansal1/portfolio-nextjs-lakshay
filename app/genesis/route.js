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

function html(body, status, permissions) {
  return new Response(body, {
    status,
    headers: {
      ...headers,
      'Content-Type': 'text/html; charset=utf-8',
      'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; frame-ancestors 'none'; " + permissions,
    },
  })
}

function signIn(rejected = false) {
  return html(`<!doctype html><html lang="en"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>GENESIS sign-in</title>
<style>
:root{color-scheme:dark;font:16px/1.5 system-ui;background:#0b1320;color:#edf3fc}
main{max-width:26rem;margin:10vh auto;padding:1.5rem}
label,input,button{display:block}input,button{box-sizing:border-box;width:100%;font:inherit;padding:.65rem;margin:.4rem 0 1rem;border-radius:.4rem}
input{border:1px solid #677993;background:#151f31;color:inherit}
button{background:#9decd1;color:#081913;border:0;font-weight:700} [role=alert]{color:#ffb9b9}
</style>
<main><h1>GENESIS</h1><p>Enter your demo password to continue.</p>
${rejected ? '<p role="alert">That password didn’t match. Try the password saved in Netlify under Production.</p>' : ''}
<form method="post"><label for="password">Password</label>
<input type="password" id="password" name="password" required autocomplete="current-password" maxlength="1024">
<button type="submit">Sign in</button></form></main></html>`,
  rejected ? 401 : 200, "form-action 'self'")
}

function unavailable() {
  return new Response('Not found', { status: 404, headers })
}

export function GET() {
  if (!process.env.GENESIS_DEMO_PASSWORD || !process.env.GENESIS_DEMO_HTML) return unavailable()
  return signIn()
}

export async function POST(request) {
  const expected = process.env.GENESIS_DEMO_PASSWORD
  const document = process.env.GENESIS_DEMO_HTML
  if (!expected || !document) return unavailable()

  const type = request.headers.get('content-type')?.split(';', 1)[0]
  if (type !== 'application/x-www-form-urlencoded') return signIn(true)
  const reader = request.body?.getReader()
  if (!reader) return signIn(true)
  const chunks = []
  let size = 0
  for (;;) {
    const { done, value } = await reader.read()
    if (done) break
    size += value.byteLength
    if (size > 16384) {
      await reader.cancel()
      return new Response('Request too large', { status: 413, headers })
    }
    chunks.push(Buffer.from(value))
  }

  const password = new URLSearchParams(Buffer.concat(chunks).toString('utf8')).get('password')
  const digest = input => createHash('sha256').update(input).digest()
  if (password === null || !timingSafeEqual(digest(password), digest(expected))) return signIn(true)

  return html(brotliDecompressSync(Buffer.from(document, 'base64')), 200,
    "script-src 'unsafe-inline'; worker-src blob:; form-action 'none'")
}
