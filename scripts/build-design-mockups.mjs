import { mkdir, readFile, readdir, writeFile } from "node:fs/promises"
import path from "node:path"
import sharp from "sharp"

const originals = "public/Mockups"
const output = "public/mockup-media"
const files = {
  "move-it": "Move it.png",
  "the-eye": "the_eye.png",
  "umuhinzi-link": "Umuhinzi link.png",
  "umupira-live": "Umupira live.png",
  certificate: "Certificate.png",
  "hr-pro": "HR Pro.png",
}

await mkdir(output, { recursive: true })
for (const file of await readdir(originals)) {
  const input = await readFile(path.join(originals, file))
  const { width, height, format } = await sharp(input, { unlimited: true }).metadata()
  console.log(`${file}: ${width} × ${height}, ${format}, ${input.length} bytes`)
}

const assets = {}
for (const [slug, file] of Object.entries(files)) {
  const input = sharp(path.join(originals, file))
  const { width, height } = await input.metadata()
  const { dominant, isOpaque } = await input.stats()
  const limit = Math.min(width, 3000)
  const widths = [640, 1280, 1920].filter(size => size < limit).concat(limit)
  const sources = { avif: [], webp: [] }
  for (const size of widths) {
    for (const format of ["avif", "webp"]) {
      const name = `${slug}-${size}.${format}`
      await input.clone().resize(size).toFormat(format, { quality: 88 }).toFile(path.join(output, name))
      sources[format].push(`/mockup-media/${name} ${size}w`)
    }
  }
  const extension = isOpaque ? "jpg" : "png"
  const fallback = `${slug}-fallback.${extension}`
  const resized = input.clone().resize(Math.min(limit, 1920))
  await (isOpaque ? resized.jpeg({ quality: 88, mozjpeg: true }) : resized.png()).toFile(path.join(output, fallback))
  const blur = await input.clone().resize(20).webp({ quality: 60 }).toBuffer()
  assets[slug] = {
    src: `/mockup-media/${fallback}`,
    width,
    height,
    blur: `data:image/webp;base64,${blur.toString("base64")}`,
    artwork: {
      avif: sources.avif.join(", "), webp: sources.webp.join(", "),
      tint: `rgb(${dominant.r} ${dominant.g} ${dominant.b})`,
    },
  }
}
await writeFile("data/design-mockups.json", JSON.stringify(assets, null, 2) + "\n")
