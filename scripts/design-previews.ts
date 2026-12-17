import { chromium } from "playwright-core"
import { writeFile } from "node:fs/promises"
import { designs, type Design } from "../data/design"
import { saveCapture } from "./capture-output.mjs"

function scene(design: Design, index: number) {
  const mobile = design.platform === "Mobile"
  const screen = design.screens[index]
  const cards = '<div class="cards">' + design.sample.map((label, item) =>
    '<article><span class="glyph">' + (item + 1) + '</span><strong>' + label +
    '</strong><div class="trace"></div><div class="trace short"></div></article>').join("") + '</div>'
  const feature = '<div class="feature"><div class="shapes"><i></i><i></i><i></i></div><strong>' + design.sample[index] + '</strong></div>'
  return '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">' +
    '<style>' + css + '</style><body style="--accent:' + design.accent + '"><main class="' + (mobile ? "mobile" : "desktop") + '">' +
    '<div class="plate"><div><p>' + design.category + ' / ' + design.platform + '</p><h1>' + design.title +
    '</h1></div><span>Illustrative preview</span></div><div class="device"><div class="chrome"><i></i><i></i><i></i><b>' + design.title + '</b></div>' +
    '<div class="interface"><aside><strong>' + design.title + '</strong>' +
    design.screens.map((label, row) => '<p class="' + (row === index ? "active" : "") + '">' + label + '</p>').join("") +
    '</aside><section><small>' + design.category + '</small><h2>' + screen + '</h2><p>' +
    (index === 0 ? design.description : index === 1 ? "A closer look at layout and navigation." : "An interface study using sample content.") + '</p>' +
    (index === 0 ? feature + cards : index === 1 ? cards + feature : '<div class="split">' + feature + cards + '</div>') +
    '</section></div></div><footer>Illustrative preview · Sample interface</footer></main></body></html>'
}

const css = `
*{box-sizing:border-box}body{margin:0;font-family:system-ui,sans-serif;background:#0b1723;color:#eef5fb}
main{min-height:100vh;padding:36px 62px;background:radial-gradient(ellipse at 20% 0%,color-mix(in srgb,var(--accent) 55%,#0b1723),#0b1723 68%);}
.plate{max-width:1200px;margin:0 auto 24px;display:flex;justify-content:space-between;align-items:end;gap:14px}
.plate p,footer{margin:0;color:#b7cbda;font-size:13px;letter-spacing:.07em}.plate h1{margin:4px 0 0;font-size:42px;line-height:1.06;letter-spacing:-.05em}
.plate span{border:1px solid #7792a1;border-radius:24px;padding:7px 12px;font-size:12px;white-space:nowrap}
.device{border-radius:25px;max-width:1200px;margin:auto;background:#202e40;padding:9px;overflow:hidden;border:1px solid #718599;box-shadow:0 32px 80px #0006}
.chrome{height:34px;display:flex;gap:5px;align-items:center;padding:0 12px;font-size:11px;color:#c2d3db}.chrome i{background:#7b8ba2;width:6px;height:6px;border-radius:50%}.chrome b{margin-left:8px}
.interface{display:grid;grid-template-columns:230px 1fr;min-height:570px;border-radius:12px;background:#f5f7fa;color:#182637;overflow:hidden;border:1px solid #dce5ed}
aside{background:#fff;border-right:1px solid #dde6ed;padding:24px 17px}aside strong{display:block;margin-bottom:21px;font-size:17px;letter-spacing:-.03em}
aside p{padding:11px;margin:4px 0;color:#46596d;font-size:13px;border-radius:8px}.active{color:#142449;background:color-mix(in srgb,var(--accent) 14%,#fff);font-weight:710}
section{padding:34px}section small{color:#384d64;font-weight:700;font-size:12px;letter-spacing:.07em;text-transform:uppercase}
h2{font-size:clamp(25px,4vw,47px);letter-spacing:-.05em;margin:4px 0 7px;line-height:1.04}section p{font-size:15px;color:#475d71;line-height:1.5;margin:0 0 14px}
.feature{border-radius:16px;min-height:140px;background:color-mix(in srgb,var(--accent) 15%,#fff);padding:21px;margin:12px 0;display:grid;align-content:center;gap:10px;color:#182637}
.shapes{display:flex;gap:7px;align-items:flex-end;height:44px}.shapes i{display:block;background:var(--accent);width:31%;height:16px;border-radius:5px;opacity:.75}.shapes i:nth-child(2){height:29px;opacity:.55}.shapes i:nth-child(3){height:40px;opacity:.85}
.cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:11px}.cards article{background:#fff;border:1px solid #dce5ed;border-radius:13px;padding:13px;display:grid;gap:6px}
.glyph{display:grid;place-items:center;font:600 11px system-ui;width:25px;height:25px;border-radius:7px;background:color-mix(in srgb,var(--accent) 16%,#fff);color:#182637}.cards strong{font-size:14px}.trace{background:#dbe5ed;width:90%;height:5px;border-radius:5px}.short{width:55%}
.split{display:grid;grid-template-columns:1fr 1fr;gap:12px}.split .feature{margin:0}.split .cards{grid-template-columns:1fr}
footer{max-width:1200px;margin:16px auto 0}
.mobile{padding:19px 22px}.mobile .plate{display:block;margin-bottom:12px}.mobile .plate h1{font-size:33px;margin:2px 0 13px}.mobile .plate p,.mobile footer{font-size:11px}.mobile .plate span{display:inline-block;font-size:11px;padding:4px 8px}
.mobile .device{max-width:365px;padding:7px;border-radius:26px}.mobile .chrome{height:25px}.mobile .interface{display:block;min-height:550px;border-radius:16px}.mobile aside{display:none}
.mobile section{padding:17px}.mobile section p,.mobile .cards strong{font-size:12px}.mobile .cards{grid-template-columns:1fr;gap:6px}.mobile .cards article{padding:8px 10px;grid-template-columns:25px 1fr;align-items:center}.mobile .trace{grid-column:2}.mobile .feature{min-height:86px;padding:11px}.mobile .split{grid-template-columns:1fr}.mobile .feature .shapes{height:36px}.mobile .shapes i:nth-child(3){height:34px}.mobile footer{text-align:center}
`

async function main() {
  const browser = await chromium.launch(process.env.CAPTURE_CHROME
    ? { executablePath: process.env.CAPTURE_CHROME, headless: true }
    : { channel: "chrome", headless: true })
  try {
    const catalog: Record<string, Awaited<ReturnType<typeof saveCapture>>[]> = {}
    for (const design of designs) {
      const mobile = design.platform === "Mobile"
      const page = await browser.newPage({ viewport: mobile ? { width: 390, height: 844 } : { width: 1440, height: 850 }, deviceScaleFactor: mobile ? 3 : 2 })
      try {
        catalog[design.slug] = []
        for (const [index, label] of design.screens.entries()) {
          await page.setContent(scene(design, index))
          await page.evaluate(() => document.fonts.ready)
          catalog[design.slug].push(await saveCapture(page, design.slug, "screen-" + (index + 1), design.title + " illustrated " + label.toLowerCase(), "design"))
        }
      } finally { await page.close() }
      console.log(design.slug + ": three labelled previews")
    }
    await writeFile("data/design-previews.json", JSON.stringify(catalog, null, 2) + "\n")
  } finally { await browser.close() }
}

void main().catch(error => { console.error(error.message); process.exitCode = 1 })
