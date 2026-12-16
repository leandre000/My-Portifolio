import assert from "node:assert/strict"

const base = new URL(process.argv[2] ?? "http://127.0.0.1:3000")

async function check(path) {
  const response = await fetch(new URL(path, base), { redirect: "manual", signal: AbortSignal.timeout(25000) })
  assert.equal(response.status, 200, path)
  return response
}

const sitemap = await (await check("/sitemap.xml")).text()
const publicPaths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => new URL(url).pathname)
const cases = publicPaths.filter(path => /^\/work\/[^/]+$/.test(path))
assert(cases.length > 0, "No case studies are listed in the sitemap")
assert.equal(new Set(cases).size, cases.length, "Duplicate case study paths")
const work = await (await check("/work")).text()
const indexPaths = [...new Set([...work.matchAll(/href="(\/work\/[^"/]+)"/g)].map(([, path]) => path))]
assert.deepEqual(indexPaths, cases, "Sitemap and work index must agree on project rank")

const paths = new Set([...publicPaths, ...cases.map(path => path + "/opengraph-image"),
  "/robots.txt", "/manifest.webmanifest", "/opengraph-image", "/twitter-image", "/Izere_Shema_Leandre_CV.pdf",
  "/favicon.ico", "/icon.svg", "/apple-icon.png", "/icons/icon-192.png", "/icons/icon-512.png", "/icons/maskable-512.png"])
paths.delete("/work")
await Promise.all([...paths].map(async path => {
  const response = await check(path)
  if (path.endsWith("graph-image") || path === "/twitter-image") {
    assert.match(response.headers.get("content-type") ?? "", /^image\//, path)
  }
  if (path.endsWith(".pdf")) assert.equal(Buffer.from(await response.arrayBuffer()).subarray(0, 5).toString(), "%PDF-")
  const iconType = { svg: /^image\/svg\+xml/, ico: /^image\/(?:x-icon|vnd.microsoft.icon)/, png: /^image\/png/ }[path.split(".").pop()]
  if (iconType) assert.match(response.headers.get("content-type") ?? "", iconType, path)
}))
console.log(`${paths.size + 2} routes returned HTTP 200. ${cases.length} case studies match the rank order in the sitemap and work index.`)
