/* global RELEASE */
import { clientsClaim } from "workbox-core"
import { precache, matchPrecache, cleanupOutdatedCaches } from "workbox-precaching"
import { registerRoute } from "workbox-routing"
import { CacheFirst, NetworkFirst, StaleWhileRevalidate } from "workbox-strategies"
import { ExpirationPlugin } from "workbox-expiration"

clientsClaim()
cleanupOutdatedCaches()
const shell = ["/", "/offline", "/icons/icon-192.png", "/icons/icon-512.png", "/shema-leandre-avatar.webp"]
precache(shell.map(url => ({ url, revision: RELEASE })))
const prefix = "shema-" + RELEASE + "-"
const options = (name, maxEntries) => ({
  cacheName: prefix + name,
  plugins: [new ExpirationPlugin({ maxEntries, maxAgeSeconds: 30 * 86400 }), {
    cacheWillUpdate: async ({ response }) =>
      response.status === 200 && !response.redirected &&
      !/private|no-store/i.test(response.headers.get("cache-control") || "") ? response : null,
  }],
})
const pages = new NetworkFirst({ ...options("pages", 18), networkTimeoutSeconds: 4 })
const images = new StaleWhileRevalidate(options("images", 18))
const assets = new CacheFirst(options("assets", 24))
function safe({ request, url, sameOrigin }) {
  return sameOrigin && request.method === "GET" && !url.search && !request.headers.has("Authorization") &&
    !request.headers.has("RSC") && !/^\/(api|cv|health|resume|sw\.js|_next\/data)/i.test(url.pathname)
}
registerRoute(ctx => safe(ctx) && ctx.request.mode === "navigate", async ctx => {
  try { return await pages.handle(ctx) }
  catch { return await matchPrecache(ctx.url.pathname) || await matchPrecache("/offline") }
})
registerRoute(ctx => safe(ctx) && ctx.url.pathname.startsWith("/_next/static/"), assets)
registerRoute(ctx => safe(ctx) && ctx.request.destination === "image", async ctx =>
  await matchPrecache(ctx.url.pathname) || images.handle(ctx))
self.addEventListener("message", event => {
  if (event.data === "SKIP_WAITING") event.waitUntil(self.skipWaiting())
})
self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key =>
    key.startsWith("shema-") && !key.startsWith(prefix)).map(key => caches.delete(key)))))
})
