import sharp from "sharp"
import { mkdir, writeFile } from "node:fs/promises"

const ink = "#0B1F2A"
const teal = "#2DD4BF"
const letters = '<path d="M29 22c-2.2-2.5-5.3-4-9-4-5.2 0-8.5 2.9-8.5 7 0 8.4 17.5 4 17.5 13.2 0 4.6-3.8 7.8-9.3 7.8-4 0-7.4-1.6-10.2-4.7M38 18v28h15" fill="none" stroke="' + teal + '" stroke-linecap="round" stroke-linejoin="round" stroke-width="5.5"/>'

function icon({ rounded = false, padding = 0 } = {}) {
  const mark = padding ? `<g transform="translate(${padding} ${padding}) scale(${(64 - padding * 2) / 64})">${letters}</g>` : letters
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="${rounded ? 14 : 0}" fill="${ink}"/>${mark}</svg>`
}

function png(svg, size) {
  return sharp(Buffer.from(svg), { density: 600 }).resize(size, size).png().toBuffer()
}

function ico(images) {
  const header = Buffer.alloc(6 + 16 * images.length)
  header.writeUInt16LE(1, 2)
  header.writeUInt16LE(images.length, 4)
  let offset = header.length
  for (const [index, { size, bytes }] of images.entries()) {
    const position = 6 + index * 16
    header[position] = size
    header[position + 1] = size
    header.writeUInt16LE(1, position + 4)
    header.writeUInt16LE(32, position + 6)
    header.writeUInt32LE(bytes.length, position + 8)
    header.writeUInt32LE(offset, position + 12)
    offset += bytes.length
  }
  return Buffer.concat([header, ...images.map(({ bytes }) => bytes)])
}

await mkdir("public/icons", { recursive: true })
const rounded = icon({ rounded: true })
const favicon = await Promise.all([16, 32, 48].map(async size => ({ size, bytes: await png(rounded, size) })))
await Promise.all([
  writeFile("app/icon.svg", rounded + "\n"),
  writeFile("app/favicon.ico", ico(favicon)),
  writeFile("app/apple-icon.png", await png(icon({ padding: 6 }), 180)),
  writeFile("public/icons/icon-192.png", await png(rounded, 192)),
  writeFile("public/icons/icon-512.png", await png(rounded, 512)),
  writeFile("public/icons/maskable-512.png", await png(icon({ padding: 8 }), 512)),
])
