import { chromium } from "playwright-core"
import sharp from "sharp"
import { mkdir, readFile, writeFile } from "node:fs/promises"
import { join } from "node:path"

const targets = [
  ["echo-solutions", "https://www.echo-solution.com/", "Echo Solutions engineering company website", ["Featured Projects", "Want to Work With Us"]],
  ["move-it", "https://move-it-updated.vercel.app/", "Move It public task management homepage", ["Key Features", "How it works", "Pricing Plans"]],
  ["accesstalk", "https://accesstalk-web.vercel.app/", "AccessTalk Kinyarwanda voice assistant public homepage", ["AccessTalk Features", "Know about AccessTalk"]],
  ["soilsm", "https://soilsm-web.vercel.app/", "SoilSmart public agricultural technology homepage", ["SoilSmart Objectives", "Explore our wide range of services"]],
  ["gerayo-amahoro", "https://gerayo-amahoro-web-app.vercel.app/", "Gerayo Amahoro public delivery website", ["Why Choose Gerayo Amahoro", "Get Our Mobile App"]],
  ["guestroll", "https://www.guestroll.pro/", "Guestroll event camera product overview", ["Create your event", "What you get", "Pay once per event"]],
  ["rizeup", "https://rizeup.neurolab.cc/", "RizeUp daily confidence practice homepage", ["From raw nerves to polished confidence", "Simple plans for every stage"]],
  ["rcil", "https://lang-lab-gamma.vercel.app/", "RCIL research platform and second-reader example", ["A second reader", "Cohort"]],
  ["healthlink", "https://healtlink.echo-solution.com/auth/login", "HealthLink portal sign-in and patient registration entry", [], true],
  ["r-seeds", "https://r-seeds-web.onrender.com/", "R-Seeds funding platform for graduates", ["Download Our App", "Explore Projects"]],
  ["telehealth", "https://telehealth-web.vercel.app/", "TeleHealth public presentation", []],
  ["clinixpro", "https://clinix-pro-iota.vercel.app/", "ClinixPro hospital management public page", [], false, true],
  ["talent-connect", "https://talent-connect-app.vercel.app/", "Talent-Connect public page", [], false, true],
  ["genzura", "https://genzura-tau.vercel.app/", "Genzura inventory public page", [], false, true],
  ["stoka", "https://stoka-green.vercel.app/", "Stoka inventory public page", [], false, true],
  ["aguuka", "https://aguka-one.vercel.app/", "Aguuka public page", [], false, true],
  ["android-apk-builder", "https://android-apk-builder.vercel.app/", "Android APK Builder public page", [], false, true],
  ["eduplatform", "https://eduplatform-iota.vercel.app/", "EduPlatform public learning page", [], false, true],
]
const profiles = [
  ["desktop", { width: 1440, height: 900 }, 2],
  ["mobile", { width: 390, height: 844 }, 3],
]
const newPublicCaptures = new Set(["echo-solutions", "move-it", "accesstalk", "soilsm", "gerayo-amahoro"])
const browser = await chromium.launch(process.env.CAPTURE_CHROME
  ? { executablePath: process.env.CAPTURE_CHROME, headless: true }
  : { headless: true, channel: "chrome" })
const requested = new Set(process.argv.slice(2))
const selected = requested.size ? targets.filter(([slug]) => requested.has(slug)) : targets
const results = requested.size ? JSON.parse(await readFile("data/captures.json", "utf8")) : {}

async function settle(page) {
  await page.waitForLoadState("networkidle", { timeout: 4000 }).catch(() => {})
  await page.evaluate(async () => {
    await document.fonts.ready
    await Promise.race([
      Promise.all([...document.images].filter(img => img.complete).map(img => img.decode().catch(() => {}))),
      new Promise(resolve => setTimeout(resolve, 1200)),
    ])
  })
}

async function save(page, slug, name, alt) {
  const master = join("assets-src", slug, name + ".png")
  const output = join("public", "work", slug)
  await mkdir(join("assets-src", slug), { recursive: true })
  await mkdir(output, { recursive: true })
  const png = await page.screenshot({ path: master, animations: "disabled" })
  const image = sharp(png).resize({ width: 2400, withoutEnlargement: true })
  const webp = await image.clone().webp({ quality: 85 }).toFile(join(output, name + ".webp"))
  await image.clone().avif({ quality: 82, effort: 2 }).toFile(join(output, name + ".avif"))
  const blur = await image.clone().resize({ width: 18, withoutEnlargement: true }).webp({ quality: 35 }).toBuffer()
  return {
    src: "/work/" + slug + "/" + name + ".webp",
    avif: "/work/" + slug + "/" + name + ".avif",
    alt, width: webp.width, height: webp.height,
    blur: "data:image/webp;base64," + blur.toString("base64"),
  }
}

async function capture([slug, url, alt, headings, allowLogin, discoverSections]) {
  const shots = { gallery: [] }
  const failures = []
  for (const [profile, viewport, deviceScaleFactor] of profiles) {
    const context = await browser.newContext({ viewport, deviceScaleFactor, reducedMotion: "reduce", isMobile: profile === "mobile", hasTouch: profile === "mobile" })
    const page = await context.newPage()
    try {
      const response = await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60000 })
      if (!response?.ok()) throw new Error("HTTP " + response?.status())
      if (allowLogin) await page.locator('input[type="password"]').first().waitFor({ state: "visible", timeout: 16000 })
      await settle(page)
      const reject = page.getByRole("button", { name: /reject all|decline|necessary only|reject cookies/i }).first()
      if (await reject.isVisible()) await reject.click()
      await page.evaluate(async () => {
        for (const step of [1, 2, 3]) {
          window.scrollTo({ top: innerHeight * step, behavior: "instant" })
          await new Promise(resolve => setTimeout(resolve, 120))
        }
        window.scrollTo({ top: 0, behavior: "instant" })
      })
      await settle(page)
      if (newPublicCaptures.has(slug)) await page.waitForTimeout(1000)
      const words = await page.locator("body").innerText()
      if (words.replace(/\s/g, "").length < 70 || /checking your browser|verify you are human/i.test(words)) {
        throw new Error("Only a loader or access challenge is visible")
      }
      if (!allowLogin && await page.locator('input[type="password"]').first().isVisible()) {
        throw new Error("The public route opens to a login wall")
      }
      const heading = await page.getByRole("heading", { level: 1 }).first().isVisible()
      if (!heading && words.length < 120) throw new Error("No meaningful public view")
      if (slug !== "accesstalk") {
        shots[profile] = await save(page, slug, profile + "-hero", alt + (profile === "mobile" ? " on mobile" : ""))
      }
      const sections = slug === "r-seeds" && profile === "desktop" ? [] : discoverSections
        ? await page.locator("main h2").evaluateAll(nodes => [...new Set(nodes.map(node => node.textContent.trim()).filter(Boolean))].slice(0, 2))
        : headings
      for (const [index, text] of sections.entries()) {
        const pattern = text.replace(/[.*+?^$${}()|[\]\\]/g, "\\$&")
        const match = page.getByRole("heading", { name: new RegExp(pattern, "i") }).first()
        if (!(await match.isVisible())) continue
        await match.evaluate((el, align) => window.scrollTo({
          top: el.getBoundingClientRect().top + scrollY - (align === "start" ? 96 : innerHeight / 2),
          behavior: "instant",
        }), slug === "rizeup" || newPublicCaptures.has(slug) ? "start" : "center")
        await page.waitForTimeout(newPublicCaptures.has(slug) ? 1250 : 750)
        await settle(page)
        const section = await save(page, slug, profile + "-section-" + (index + 1), text + " in " + slug + " on " + profile)
        if (slug === "accesstalk" && index === 0) shots[profile] = section
        else shots.gallery.push(section)
      }
    } catch (error) {
      failures.push(profile + ": " + error.message)
    } finally {
      await context.close()
    }
  }
  if (slug === "telehealth" && !shots.desktop && !shots.mobile) {
    const html = await readFile("scripts/previews/telehealth.html", "utf8")
    for (const [profile, viewport, deviceScaleFactor] of profiles) {
      const page = await browser.newPage({ viewport, deviceScaleFactor })
      try {
        await page.setContent(html)
        await settle(page)
        const preview = await save(page, slug, profile + "-interface-preview",
          "TeleHealth interface preview for health tracking, guidance and access to care on " + profile)
        shots[profile] = { ...preview, kind: "interface-preview" }
        if (profile === "desktop") {
          await page.locator("h1").evaluate(heading => { heading.textContent = "Review your health entries." })
          await page.locator(".hero p:last-child").evaluate(text => {
            text.textContent = "Open your symptom log to review what you recorded before your next care visit."
          })
          await page.locator("li:first-child").evaluate(card => {
            card.style.borderColor = "#224bc4"
            card.querySelector("p").textContent = "Example entry: reviewed today. Add symptoms or leave a note for your care visit."
          })
          shots.gallery.push({ ...await save(page, slug, "desktop-tracking-preview",
            "TeleHealth interface preview with the health tracking card and an example symptom log entry selected"), kind: "interface-preview" })
        }
      } finally {
        await page.close()
      }
    }
    shots.gallery.push(shots.mobile)
  }
  if (slug === "rizeup") {
    // The public page's hero embeds previews that can remain empty. Use the visible feature sections.
    for (const [profile] of profiles) {
      const feature = shots.gallery.find(shot => shot.src.endsWith(profile + "-section-1.webp"))
      if (feature) shots[profile] = feature
    }
    shots.gallery = shots.gallery.filter(shot => shot !== shots.desktop && shot !== shots.mobile)
  }
  return { slug, ...shots, failures }
}

try {
  for (let start = 0; start < selected.length; start += 2) {
    const group = await Promise.all(selected.slice(start, start + 2).map(capture))
    for (const { slug, failures, ...shots } of group) {
      if (shots.desktop || shots.mobile) results[slug] = shots
      console.log(slug, JSON.stringify({ desktop: !!shots.desktop, mobile: !!shots.mobile, sections: shots.gallery.length, failures }))
    }
  }
  await writeFile("data/captures.json", JSON.stringify(results, null, 2) + "\n")
} finally {
  await browser.close()
}
