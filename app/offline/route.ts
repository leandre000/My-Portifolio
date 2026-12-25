export const dynamic = "force-static"

export function GET() {
  return new Response(`<!doctype html><html lang="en"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Offline | Shema Leandre</title>
<style>body{background:#0B1F2A;color:#f7fafb;font:1.1rem/1.6 system-ui;margin:15vh auto;max-width:35rem;padding:1.5rem}a{display:inline-block;padding:.8rem 0;color:#76e6de}</style>
<main><p>Shema Leandre</p><h1>You’re offline</h1>
<p>This page hasn’t been saved on this device. Reconnect and refresh, or return to the portfolio.</p>
<a href="/">Back to the homepage</a></main></html>`, {
    headers: { "Content-Type": "text/html; charset=utf-8", "X-Robots-Tag": "noindex" },
  })
}
