import { chromium } from "playwright-core"
import { writeFile } from "node:fs/promises"
import { saveCapture } from "./capture-output.mjs"

const interfacePreview = "interface-preview"
const conceptVisual = "concept-visual"

const products = {
  healthlink: {
    name: "HealthLink", accent: "#1268ce", mark: "+", kind: interfacePreview,
    views: [
      ["appointments", "Appointment calendar", "Review example bookings by day and care team.", [
        ["Today's schedule", "09:00 · Check-in", "10:30 · Follow-up", "14:00 · Consultation"],
        ["Care team", "General practice", "Patient registration", "Appointments"],
      ], "calendar"],
      ["patient-record", "Patient record", "A sample record arranged around care history and follow-up.", [
        ["Demo patient", "Record · DEMO-HL-01", "Visit note · Example follow-up", "Care history · Sample entry"],
        ["Next steps", "Review visit notes", "Check upcoming appointment", "Open patient documents"],
      ]],
      ["doctor-dashboard", "Doctor dashboard", "See the day’s work at a glance.", [
        ["Today", "Upcoming consultations", "Patient records", "Review follow-ups"],
        ["Care queue", "Awaiting check-in", "Ready for review", "Follow-up booked"],
      ]],
    ],
  },
  telehealth: {
    name: "TeleHealth", accent: "#4969d9", mark: "+", kind: interfacePreview,
    views: [
      ["chronic-care", "Chronic care tracker", "Review example blood-pressure and glucose entries alongside your care guidance.", [
        ["Blood pressure", "Illustrative readings", "Morning check-in", "Evening check-in"],
        ["Glucose", "Illustrative readings", "Fasting entry", "After-meal entry"],
      ], "trend"],
      ["guidance", "Care guidance", "Reminders and next steps arranged in one place.", [
        ["My guidance", "Review your recent entries", "Prepare questions for a care visit", "Update your symptom note"],
        ["Book a consultation", "Choose a care service", "Select an available time", "Review your request"],
      ]],
      ["low-bandwidth", "Low-bandwidth access", "An example of how a care menu could work by text message.", [
        ["TeleHealth SMS", "1 · Track a reading", "2 · View care reminders", "3 · Request a consultation"],
        ["Example reply", "Reply with an option number.", "No personal data is shown.", "Proposed workflow"],
      ]],
    ],
  },
  genzura: {
    name: "Genzura", accent: "#2b6d61", mark: "G", kind: interfacePreview,
    views: [
      ["stock-dashboard", "Inventory overview", "Review stock and identify items that need replenishment.", [
        ["Stock levels", "Storage boxes · In stock", "Packing tape · Low stock", "Shipping labels · In stock"],
        ["Low-stock alerts", "Packing tape", "Review reorder level", "Check stock movement"],
      ], "table"],
      ["sales-activity", "Sales activity", "Illustrative stock movements and example sales activity.", [
        ["Activity", "Sale · Packing tape", "Stock received · Storage boxes", "Stock adjustment · Shipping labels"],
        ["Review", "Products sold", "Recent stock changes", "Items needing attention"],
      ], "trend"],
    ],
  },
  stoka: {
    name: "Stoka", accent: "#435ac7", mark: "S", kind: interfacePreview,
    views: [
      ["inventory", "Stock dashboard", "See product availability and sample reorder alerts.", [
        ["Products", "Desk lamp · In stock", "USB cable · Low stock", "Power adaptor · In stock"],
        ["Stock alerts", "USB cable", "Check reorder level", "Review pending restock"],
      ], "table"],
      ["sales", "Sales and stock activity", "Review an example history for the shop’s products.", [
        ["Activity", "Sale · Desk lamp", "Delivery received · Power adaptor", "Sale · USB cable"],
        ["Product status", "In stock", "Low stock", "Reorder planned"],
      ], "trend"],
    ],
  },
  "face-recognition": {
    name: "Face Recognition and IoT", accent: "#247d75", mark: "S", kind: conceptVisual,
    views: [
      ["monitor", "Recognition monitor", "An illustrative view of recognition events and the servo prototype.", [
        ["Detection events", "Sample target detected", "Alignment ready", "Match check complete"],
        ["Servo and MQTT", "Broker · Connected", "Tracking command · Received", "Servo · Ready"],
      ], "camera"],
      ["hardware", "Hardware and message flow", "How a webcam, MQTT broker, ESP32 and servo could work together.", [
        ["Vision path", "Camera → host vision process", "Aligned crop → match", "Host → MQTT broker"],
        ["Control path", "Broker → ESP32", "ESP32 signal → servo", "Power and shared ground"],
      ], "diagram"],
    ],
  },
  "the-eye": {
    name: "THE EYE", accent: "#2c6480", mark: "E", kind: conceptVisual,
    views: [
      ["crisis-map", "Crisis map", "Switch between example hazard layers and see what feeds each alert.", [
        ["Alert layers", "Flood · River corridor", "Fire · Northern sector", "Landslide · Hillside", "Earthquake · Regional feed"],
        ["Source feeds", "Satellite · Example pass", "Ground sensor · Sample signal", "Public bulletin · Demo"],
      ], "map"],
      ["incident-timeline", "Incident timeline", "An illustrative sequence from the first signal through review.", [
        ["Timeline", "Signal flagged for review", "Satellite layer added", "Operator compared sources"],
        ["Context", "Source confidence: for review", "Location: example sector", "Status: assessment in progress"],
      ]],
    ],
  },
}

const style = `
*{box-sizing:border-box}body{margin:0;background:#edf1f5;color:#162437;font:16px/1.5 system-ui,sans-serif}
.app{width:min(1270px,100% - 100px);margin:52px auto;min-height:780px;background:#fff;border:1px solid #dce4eb;border-radius:26px;box-shadow:0 24px 75px #19344a19;overflow:hidden}
header{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:18px 25px;border-bottom:1px solid #e1e8ed}
.brand{display:flex;align-items:center;gap:10px;font-weight:750;line-height:1.18}.logo{display:grid;place-items:center;width:35px;height:35px;flex:0 0 35px;border-radius:11px;color:white;background:var(--accent);font-size:20px}.chip{padding:5px 12px;border-radius:999px;background:color-mix(in srgb,var(--accent) 9%,white);color:var(--accent);font-size:12px;font-weight:730;white-space:nowrap}
.shell{display:grid;grid-template-columns:178px 1fr;min-height:700px}aside{padding:27px 16px;border-right:1px solid #e5ebef;background:#f8fafc}aside span{display:block;padding:9px 11px;border-radius:8px;margin-bottom:4px;color:#465970;font-size:13px}.current{background:color-mix(in srgb,var(--accent) 10%,white);color:var(--accent);font-weight:720}
main{padding:30px 33px}main>p{margin:4px 0 18px;color:#43566e;max-width:66ch}h1,h2{margin:0;line-height:1.12;letter-spacing:-.035em}h1{font-size:clamp(29px,4vw,49px)}h2{font-size:19px}
.visual{width:100%;height:240px;display:block;margin:16px 0;border:1px solid #dae3ed;border-radius:16px;background:color-mix(in srgb,var(--accent) 6%,white);color:var(--accent)}
.cards{display:grid;grid-template-columns:1fr 1fr;gap:13px}.card{border:1px solid #dfe7ed;border-radius:16px;padding:16px 17px;background:#fff}.card ul{list-style:none;padding:0;margin:10px 0 0}.card li{padding:8px 0;border-top:1px solid #e8edf0;color:#43566e;font-size:14px}
footer{padding-top:14px;color:#576980;font-size:12px}
@media(max-width:660px){.app{width:calc(100% - 18px);margin:9px auto;min-height:calc(100vh - 18px);border-radius:18px}header{padding:12px}.shell{display:block}aside{display:none}main{padding:18px 13px}main>p{font-size:13px;margin:6px 0 11px}.visual{height:157px;margin:11px 0}.cards{grid-template-columns:1fr;gap:8px}.card{padding:10px}.card ul{margin-top:5px}.card li{padding:4px 0;font-size:12px}h2{font-size:16px}}
`

const charts = {
  trend: '<path d="M60 115H520M60 85H520M60 55H520M60 25H520" stroke="#bdcad8" fill="none"/><path d="m65 93 70-28 65 16 70-42 65 34 75-33 94 10" stroke="currentColor" stroke-width="4" fill="none"/><path d="m65 102 70-12 65 9 70-23 65 5 75-13 94-16" stroke="currentColor" stroke-opacity=".43" stroke-width="3" fill="none"/>',
  camera: '<rect x="147" y="15" width="290" height="105" rx="10" fill="#d6e5ea"/><path d="M260 42h-20v20m82-20h20v20m-82 29h-20V71m82 20h20V71" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="291" cy="64" r="11" fill="none" stroke="currentColor" stroke-width="2"/>',
  diagram: '<g fill="#fff" stroke="currentColor"><rect x="35" y="42" width="90" height="49" rx="8"/><rect x="175" y="42" width="90" height="49" rx="8"/><rect x="315" y="42" width="90" height="49" rx="8"/><rect x="455" y="42" width="90" height="49" rx="8"/></g><path d="M125 66h50m90 0h50m90 0h50" stroke="currentColor" stroke-dasharray="5 3"/><g text-anchor="middle" font-size="14" fill="#162437"><text x="80" y="71">Camera host</text><text x="220" y="71">MQTT broker</text><text x="360" y="71">ESP32</text><text x="500" y="71">Servo</text></g>',
  map: '<path d="M30 27q135 78 246 45 59-19 129-3t148 20M62 122q26-60 90-63t111-36m62 105 24-91m-156 75 11-83m231 97 29-85" stroke="#a8c0ca" stroke-width="5" fill="none"/><path d="M60 81q36-42 119-18t158 0 138 12" stroke="#4b93b2" stroke-width="16" stroke-opacity=".18" fill="none"/><g fill="currentColor"><circle cx="168" cy="63" r="7"/><circle cx="259" cy="94" r="7"/><circle cx="354" cy="60" r="7"/><circle cx="456" cy="79" r="7"/></g>',
  calendar: '<path d="M35 33H545M35 62H545M35 91H545M35 120H545M35 23v97m102-97v97m102-97v97m102-97v97m102-97v97m102-97v97" stroke="#c6d4e0" fill="none"/><g fill="currentColor" fill-opacity=".64"><rect x="54" y="42" width="63" height="11" rx="4"/><rect x="155" y="70" width="65" height="11" rx="4"/><rect x="359" y="100" width="65" height="11" rx="4"/><rect x="461" y="42" width="63" height="11" rx="4"/></g>',
  table: '<path d="M40 58H540M40 84H540M40 111H540" stroke="#c5d2df"/><g fill="currentColor" fill-opacity=".6"><rect x="40" y="27" width="125" height="10" rx="3"/><rect x="40" y="68" width="187" height="7" rx="3"/><rect x="40" y="94" width="149" height="7" rx="3"/><rect x="456" y="68" width="83" height="7" rx="3"/><rect x="463" y="94" width="76" height="7" rx="3"/></g>',
}

function render(product, view) {
  const [key, title, description, sections, chart] = view
  const badge = product.kind === conceptVisual ? "Concept visual" : "Interface preview"
  const visual = charts[chart]
    ? '<svg class="visual" aria-hidden="true" viewBox="0 0 580 140">' + charts[chart] + "</svg>"
    : ""
  const nav = product.views.map(([id, label]) => '<span class="' + (id === key ? "current" : "") + '">' + label + "</span>").join("")
  const cards = sections.map(([label, ...items]) => '<section class="card"><h2>' + label + "</h2><ul>" +
    items.map(item => "<li>" + item + "</li>").join("") + "</ul></section>").join("")
  return '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    "<title>" + product.name + ' · ' + title + '</title><style>' + style + '</style>' +
    '<div class="app" style="--accent:' + product.accent + '"><header><div class="brand"><span class="logo">' + product.mark + "</span>" +
    product.name + '</div><span class="chip">' + badge + '</span></header><div class="shell"><aside>' + nav + '</aside><main><h1>' +
    title + "</h1><p>" + description + '</p>' + visual + '<div class="cards">' + cards +
    '</div><footer>Illustrative sample data</footer></main></div></div></html>'
}

const browser = await chromium.launch(process.env.CAPTURE_CHROME
  ? { executablePath: process.env.CAPTURE_CHROME, headless: true }
  : { channel: "chrome", headless: true })
const results = {}
try {
  for (const [slug, product] of Object.entries(products)) {
    const frames = []
    for (const [mode, width, height, deviceScaleFactor, views] of [
      ["desktop", 1440, 900, 2, product.views],
      ["mobile", 390, 844, 3, [product.views.at(-1)]],
    ]) {
      const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor, reducedMotion: "reduce" })
      try {
        for (const view of views) {
          await page.setContent(render(product, view))
          await page.evaluate(() => document.fonts.ready)
          const alt = product.name + ": " + view[1] + " on " + mode + ". " + view[2]
          const visual = await saveCapture(page, slug, "preview-" + mode + "-" + view[0], alt)
          frames.push({ ...visual, kind: product.kind })
        }
      } finally {
        await page.close()
      }
    }
    const [desktop, ...gallery] = frames
    results[slug] = { desktop, mobile: gallery.at(-1), gallery }
    console.log(slug, frames.length, product.kind)
  }
  await writeFile("data/interface-previews.json", JSON.stringify(results, null, 2) + "\n")
} finally {
  await browser.close()
}
