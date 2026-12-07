import { createHash, timingSafeEqual } from 'node:crypto'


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
<title>GENESIS Coin sign-in</title>
<style>
:root{color-scheme:dark;font:16px/1.5 system-ui;background:#0b1320;color:#edf3fc}
main{max-width:26rem;margin:10vh auto;padding:1.5rem}
label,input,button{display:block}input,button{box-sizing:border-box;width:100%;font:inherit;padding:.65rem;margin:.4rem 0 1rem;border-radius:.4rem}
input{border:1px solid #677993;background:#151f31;color:inherit}
button{background:#9decd1;color:#081913;border:0;font-weight:700} [role=alert]{color:#ffb9b9}
</style>
<main><h1>GENESIS Coin (GNC)</h1><p>Enter your demo password to continue.</p>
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
  if (!process.env.GENESIS_DEMO_PASSWORD) return unavailable()
  return signIn()
}

export async function POST(request) {
  const expected = process.env.GENESIS_DEMO_PASSWORD
  if (!expected) return unavailable()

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

  return html(demo, 200,
    "script-src 'unsafe-inline'; form-action 'none'")
}

const demo = `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>GENESIS Coin sandbox</title><style>:root{color-scheme:dark;font:16px/1.6 system-ui;background:#101314;color:#e5e7eb}main{max-width:800px;margin:auto;padding:24px}section{border:1px solid #52615f;border-radius:12px;padding:20px;margin:16px 0}button,input{font:inherit;padding:8px;margin:4px}pre{white-space:pre-wrap;overflow-wrap:anywhere}h1{color:#99f6e4}</style><main><h1>GENESIS Coin (GNC)</h1><p>Private educational ledger sandbox. Simulated balances only. This is not the GENESIS Coin protocol implementation or a live network.</p><section><h2>Transaction testing</h2><p id="balances"></p><label>Amount <input id="amount" type="number" min="1" step="1" value="10"></label><button id="send">Transfer Alice → Bob</button><p id="status" role="status"></p></section><section><h2>Local ledger explorer</h2><pre id="ledger"></pre><button id="reset">Reset sandbox</button></section><section><h2>Development roadmap</h2><p>Protocol integration, signed transactions, consensus testing and security review remain separate from this demonstration.</p></section></main><script>
let a=100,b=0,blocks=[];const el=id=>document.getElementById(id);function render(){el('balances').textContent='Alice: '+a+' test GNC | Bob: '+b+' test GNC';el('ledger').textContent=JSON.stringify(blocks,null,2)}el('send').onclick=()=>{const n=Number(el('amount').value);if(!Number.isSafeInteger(n)||n<=0||n>a){el('status').textContent='Rejected: invalid amount or insufficient balance';return}a-=n;b+=n;blocks.push({index:blocks.length+1,from:'Alice',to:'Bob',amount:n});el('status').textContent='Accepted in local simulation';render()};el('reset').onclick=()=>{a=100;b=0;blocks=[];el('status').textContent='Reset';render()};render();
</script></html>`;
