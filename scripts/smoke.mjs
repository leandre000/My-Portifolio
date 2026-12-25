import assert from "node:assert/strict"

const base = new URL(process.argv[2] ?? "http://127.0.0.1:3000")

async function check(path) {
  const response = await fetch(new URL(path, base), { redirect: "manual", signal: AbortSignal.timeout(25000) })
  assert.equal(response.status, 200, path)
  return response
}

for (const path of ["/health", "/api/health", "/offline", "/sw.js"]) await check(path)
const sitemap = await (await check("/sitemap.xml")).text()
const publicPaths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => new URL(url).pathname)
const cases = publicPaths.filter(path => /^\/work\/[^/]+$/.test(path))
const expectedCases = ["echo-solutions", "guestroll", "move-it", "rizeup", "the-eye", "rcil", "healthlink",
  "accesstalk", "r-seeds", "face-recognition", "soilsm", "gerayo-amahoro", "umbrella-academy", "iwacu-hub", "telehealth"].map(slug => "/work/" + slug)
assert.deepEqual(cases, expectedCases, "Sitemap project rank")
assert.equal(new Set(cases).size, cases.length, "Duplicate case study paths")
const home = await (await check("/")).text()
const featured = [...new Set([...home.matchAll(/href="(\/work\/[^"/]+)"/g)].map(([, path]) => path))]
assert.deepEqual(featured, expectedCases.slice(0, 6), "Only the six highest-ranked case studies are featured")
assert.match(home, />View all projects /)
assert.doesNotMatch(home, /id="project-index"/)
const work = await (await check("/work")).text()
const indexPaths = [...new Set([...work.matchAll(/href="(\/work\/[^"/]+)"/g)].map(([, path]) => path))]
assert.deepEqual(indexPaths, cases, "Sitemap and work index must agree on project rank")

const designPage = await (await check("/design")).text()
const designs = [...new Set([...designPage.matchAll(/href="(\/design\/[^"/]+)"/g)].map(([, path]) => path))]
assert.deepEqual(designs, ["move-it", "the-eye", "umuhinzi-link", "umupira-live", "certificate", "hr-pro"].map(slug => "/design/" + slug))
assert.deepEqual(publicPaths.filter(path => path.startsWith("/design/")), designs)
const archivedDesigns = ["telehealth", "healthlink", "ride-connect", "lawconnect", "wigo", "braillewalk", "monitor-pro", "wefix"]
for (const slug of archivedDesigns) {
  const path = `/design/${slug}`
  const response = await fetch(new URL(path, base), { signal: AbortSignal.timeout(25000) })
  assert.equal(response.status, 404, path)
}
const privateDesignURL = /(?:https?:\/\/|\/\/)(?:www\.)?figma\.com\/(?:design|file|proto)\//i
assert.doesNotMatch(sitemap, privateDesignURL)
assert.doesNotMatch(designPage, privateDesignURL)

const paths = new Set([...publicPaths, ...[...cases, ...designs].map(path => path + "/opengraph-image"), "/design/opengraph-image",
  "/robots.txt", "/manifest.webmanifest", "/opengraph-image", "/twitter-image",
  "/favicon.ico", "/icon.svg", "/apple-icon.png", "/icons/icon-192.png", "/icons/icon-512.png", "/icons/maskable-512.png"])
paths.delete("/work")
paths.delete("/")
paths.delete("/design")
const certificates = await (await check("/certifications")).text()
const certificatePaths = new Set([...certificates.matchAll(/href="(\/certificates\/[^"/]+\.pdf)"/g)].map(([, path]) => path))
assert(certificatePaths.size > 0, "No PDF credentials linked from the public certificates page")
certificatePaths.forEach(path => paths.add(path))
paths.delete("/certifications")
await Promise.all([...paths].map(async path => {
  const response = await check(path)
  if (response.headers.get("content-type")?.startsWith("text/html")) {
    assert(!privateDesignURL.test(await response.text()), "Private design URL on " + path)
  }
  if (path.endsWith("graph-image") || path === "/twitter-image") {
    assert.match(response.headers.get("content-type") ?? "", /^image\//, path)
  }
  if (path.endsWith(".pdf")) {
    assert.match(response.headers.get("content-type") ?? "", /^application\/pdf/, path)
    assert.equal(Buffer.from(await response.arrayBuffer()).subarray(0, 5).toString(), "%PDF-")
  }
  const iconType = { svg: /^image\/svg\+xml/, ico: /^image\/(?:x-icon|vnd.microsoft.icon)/, png: /^image\/png/ }[path.split(".").pop()]
  if (iconType) assert.match(response.headers.get("content-type") ?? "", iconType, path)
}))
console.log(`${paths.size + 9} routes returned HTTP 200, including ${cases.length} case studies, ${designs.length} designs and ${certificatePaths.size} certificate PDFs.`)

for (const path of ["/Izere_Shema_Leandre_CV.pdf","/cv.pdf"]) assert.equal((await fetch(new URL(path,base))).status,404)
