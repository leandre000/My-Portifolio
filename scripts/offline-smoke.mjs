import { chromium } from "playwright-core"
import assert from "node:assert/strict"

const url = process.argv[2] ?? "http://127.0.0.1:3074"
for (const mobile of [false, true]) {
  const context = await chromium.launchPersistentContext("", { channel: "chrome", isMobile: mobile, hasTouch: mobile,
      viewport: mobile ? {width:390,height:844} : {width:1440,height:900}, reducedMotion: "reduce" })
  try {
    const page = context.pages()[0]
    const errors = []
    page.on("pageerror", error => errors.push(error.name))
    page.on("console", message => { if (/violates.*content security/i.test(message.text())) errors.push("CSP") })
    await page.goto(url, {waitUntil:"domcontentloaded", timeout:60000})
    await page.waitForFunction(() => navigator.serviceWorker.controller !== null, null, {timeout:60000})
    const cdp = await context.newCDPSession(page)
    const {installabilityErrors} = await cdp.send("Page.getInstallabilityErrors")
    console.log(mobile ? "mobile" : "desktop", "installability issues", installabilityErrors.map(e=>e.errorId))
    await page.goto(url + "/design", {waitUntil:"domcontentloaded",timeout:60000})
    await page.waitForSelector(".design-bento-hero")
    const gaps = await page.locator(".design-bento-card").evaluateAll(cards => cards.map(card =>
      card.querySelector("a").getBoundingClientRect().top - card.querySelector("p").getBoundingClientRect().bottom))
    assert.equal(gaps.length,6)
    assert.ok(gaps.every(n => n >= 12 && n <= 24), JSON.stringify(gaps))
    await page.goto(url + "/cv", {waitUntil:"domcontentloaded",timeout:60000})
    await page.waitForSelector("form[action='/api/cv']")
    await page.evaluate(() => fetch("/api/health"))
    const privateEntries = await page.evaluate(async () => {
      const entries = await Promise.all((await caches.keys()).map(async key => (await caches.open(key)).keys()))
      return entries.flat().filter(req=>/^\/(cv|api)/.test(new URL(req.url).pathname)).length
    })
    assert.equal(privateEntries, 0)
    await context.setOffline(true)
    await page.goto(url+"/design", {waitUntil:"domcontentloaded"})
    await page.waitForSelector(".design-bento-hero")
    await page.goto(url+"/never-visited", {waitUntil:"domcontentloaded"})
    assert.match(await page.title(), /Offline/)
    assert.deepEqual(errors, [])
    assert.deepEqual(installabilityErrors, [])
    console.log("Gallery, cache exclusions, saved page and offline fallback passed")
  } finally { await context.close() }
}
