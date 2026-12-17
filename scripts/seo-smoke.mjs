import assert from "node:assert/strict"

const origin = new URL(process.argv[2] ?? "http://127.0.0.1:3071")
const canonicalOrigin = "https://shemaleandre.vercel.app"
const imagePaths = new Set()
const titles = new Set()
const descriptions = new Set()

const get = path => fetch(new URL(path, origin), { signal: AbortSignal.timeout(30000), redirect: "manual" })
function attributes(tag) {
  return Object.fromEntries([...tag.matchAll(/([\w:-]+)="([^"]*)"/g)].map(([,key,value]) => [key,value
    .replaceAll("&amp;", "&").replaceAll("&#x27;", "'").replaceAll("&quot;", '"')]))
}

const robots = await get("/robots.txt")
assert.equal(robots.status, 200)
assert.match(await robots.text(), /Sitemap:\s+https:\/\/shemaleandre\.vercel\.app\/sitemap\.xml/)
const sitemap = await get("/sitemap.xml")
assert.equal(sitemap.status, 200)
const paths = [...(await sitemap.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => new URL(url).pathname)
assert.equal(new Set(paths).size, paths.length, "Duplicate sitemap routes")

for (const path of paths) {
  const response = await get(path)
  assert.equal(response.status, 200, path)
  const html = await response.text()
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1]
  const links = [...html.matchAll(/<link\b[^>]+>/g)].map(([tag]) => attributes(tag))
  const meta = [...html.matchAll(/<meta\b[^>]+>/g)].map(([tag]) => attributes(tag))
  const value = key => meta.find(tag => tag.name === key || tag.property === key)?.content
  const description = value("description")
  assert(title && !titles.has(title), path + " needs a unique title")
  assert(description && !descriptions.has(description), path + " needs a unique description")
  titles.add(title)
  descriptions.add(description)
  if (title.length >= 60 || description.length < 120 || description.length > 155) {
    console.log(`Metadata length review ${path}: title ${title.length}, description ${description.length}`)
  }
  assert.match(html, /<html[^>]+lang="en"/, path)
  assert.equal([...html.matchAll(/<h1(?:\s|>)/g)].length, 1, path + " heading count")
  const canonical = links.find(tag => tag.rel === "canonical")?.href
  assert(canonical, path + " canonical")
  assert.equal(new URL(canonical).href, new URL(path, canonicalOrigin).href, path + " canonical")
  assert.equal(value("twitter:card"), "summary_large_image", path)
  assert(value("og:title") && value("og:description") && value("og:url"), path + " Open Graph metadata")
  const imageUrl = value("og:image")
  assert(imageUrl, path + " Open Graph image")
  const image = new URL(imageUrl, canonicalOrigin)
  assert.equal(image.origin, canonicalOrigin, path + " Open Graph image origin")
  imagePaths.add(image.pathname)
  const json = [...html.matchAll(/<script type="application\/ld\+json">([^<]+)<\/script>/g)].map(([, block]) => JSON.parse(block))
  assert(json.length <= 1, path + " structured data block count")
  const types = json[0]?.["@graph"]?.map(entry => entry["@type"]) ?? []
  if (path === "/") assert.deepEqual(types, ["Person", "WebSite", "FAQPage"])
  if (/^\/work\/[^/]+$/.test(path)) assert.deepEqual(types, ["BreadcrumbList", "CreativeWork"])
  if (/^\/design\/[^/]+$/.test(path)) assert.deepEqual(types, ["BreadcrumbList"])
  assert.doesNotMatch(html, /https?:\/\/(?:www\.)?figma\.com\/(?:design|file|proto)\//i, path)
}

const missing = await get("/missing-portfolio-page")
assert.equal(missing.status, 404)
assert.match(await missing.text(), /<meta name="robots" content="noindex"\s*\/>/)
for (const path of imagePaths) {
  const response = await get(path)
  assert.equal(response.status, 200, path)
  assert.match(response.headers.get("content-type"), /image\/png/, path)
  const body = Buffer.from(await response.arrayBuffer())
  assert.equal(body.readUInt32BE(16), 1200, path)
  assert.equal(body.readUInt32BE(20), 630, path)
}
console.log(`${paths.length} canonical pages and ${imagePaths.size} social images passed. Robots, sitemap and the noindex 404 also passed.`)
