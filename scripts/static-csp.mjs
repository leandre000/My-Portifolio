import { createHash } from "node:crypto"
import { readFileSync, writeFileSync, readdirSync } from "node:fs"
import { join, sep } from "node:path"

// Next embeds the route-specific hydration stream in each static document.
// Hash its exact bytes after rendering so the pages remain CDN-cacheable.
const root = ".next/server/app"
const manifestPath = ".next/routes-manifest.json"
const routes = JSON.parse(readFileSync(manifestPath, "utf8"))
const policy = routes.headers.flatMap(route => route.headers).find(header => header.key === "Content-Security-Policy")
if (!policy) throw Error("Missing base CSP")
let count = 0
for (const file of readdirSync(root, { recursive: true })) {
  if (!file.endsWith(".html") || file.startsWith("_")) continue
  const path = join(root, file)
  const source = file === "index.html" ? "/" : "/" + file.slice(0,-5).split(sep).join("/")
  if (!/^\/[a-z0-9/-]*$/.test(source)) throw Error("Review CSP path " + source)
  const html = readFileSync(path, "utf8")
  const hashes = new Set()
  for (const match of html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)) {
    if (match[1]) hashes.add("'sha256-" + createHash("sha256").update(match[1].replace(/\r\n?/g,"\n")).digest("base64") + "'")
  }
  if (!hashes.size) throw Error("No inline scripts for " + source)
  const scripts = "script-src 'self' " + [...hashes].join(" ")
  const value = policy.value.replace(/script-src [^;]+/, scripts)
  if (value.length > 12000) throw Error("CSP header too large for " + source)
  routes.headers.push({ source, regex: "^" + source + (source === "/" ? "$" : "/?$"), headers: [{ key: policy.key, value }] })
  // Static hosts can disregard custom route headers. Retain an HTML-level restriction.
  writeFileSync(path, html.replace("<head>", '<head><meta http-equiv="Content-Security-Policy" content="' + scripts + '">'))
  count++
}
if (!count) throw Error("No static pages found")
writeFileSync(manifestPath, JSON.stringify(routes))
console.log("Hashed inline scripts for", count, "static routes")
