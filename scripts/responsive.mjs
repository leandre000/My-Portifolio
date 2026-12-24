import { chromium } from "playwright-core"
import assert from "node:assert/strict"
const base = process.argv[2] || "http://127.0.0.1:3061"
const browser = await chromium.launch({ channel: "chrome" })
const errors = new Set()
let checks = 0
try {
  const routes = ["/","/work","/design","/cv","/certifications","/work/the-eye","/design/move-it","/work/iwacu-hub","/work/umbrella-academy"]
  for (const colorScheme of ["dark","light"]) {
    const page = await browser.newPage({colorScheme,reducedMotion:"reduce"})
    page.on("pageerror", error => errors.add(error.message.slice(0,120)))
    page.on("console", m => {if (/violates.*content security/i.test(m.text())) errors.add(m.text().slice(0,110))})
    for (const route of routes) {
      await page.goto(base+route,{waitUntil:"domcontentloaded",timeout:60000})
      await page.waitForSelector("h1")
      for (const width of [320,360,390,640,768,844,1024,1440,1920,2560]) {
        await page.setViewportSize({width,height:width===844?390:900})
        await page.evaluate(() => new Promise(resolve=> requestAnimationFrame(()=> requestAnimationFrame(()=>resolve(true)))))
        const data=await page.evaluate(()=>[document.documentElement.scrollWidth-innerWidth,document.querySelectorAll("h1").length])
        if (data[0]>0 || data[1]!==1) errors.add([route,colorScheme,width,...data].join(" "))
        checks++
      }
    }
    await page.close()
  }
  const page = await browser.newPage({javaScriptEnabled:false})
  for (const route of routes) {
    await page.goto(base+route,{waitUntil:"domcontentloaded"})
    if (!(await page.locator("h1").isVisible())) errors.add("No JS "+route)
  }
  console.log(checks,"viewport checks",routes.length,"no-JS checks")
  assert.deepEqual([...errors],[])
} finally { await browser.close() }
