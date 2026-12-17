import sharp from "sharp"
import { mkdir } from "node:fs/promises"
import { join } from "node:path"

export async function saveCapture(page, slug, name, alt, section = "work") {
  const source = section === "work" ? join("assets-src", slug) : join("assets-src", section, slug, "generated")
  const master = join(source, name + ".png")
  const output = join("public", section, slug)
  await mkdir(source, { recursive: true })
  await mkdir(output, { recursive: true })
  const png = await page.screenshot({ path: master, animations: "disabled" })
  const image = sharp(png).resize({ width: 2400, withoutEnlargement: true })
  const webp = await image.clone().webp({ quality: 85 }).toFile(join(output, name + ".webp"))
  await image.clone().avif({ quality: 82, effort: 2 }).toFile(join(output, name + ".avif"))
  const blur = await image.clone().resize({ width: 18, withoutEnlargement: true }).webp({ quality: 35 }).toBuffer()
  return {
    src: "/" + section + "/" + slug + "/" + name + ".webp",
    avif: "/" + section + "/" + slug + "/" + name + ".avif",
    alt,
    width: webp.width,
    height: webp.height,
    blur: "data:image/webp;base64," + blur.toString("base64"),
  }
}
