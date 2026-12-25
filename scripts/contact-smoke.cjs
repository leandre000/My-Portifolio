/* eslint-disable @typescript-eslint/no-require-imports */
// Exercise the real SDK serializer without sending mail.
const assert = require("node:assert/strict")
Object.assign(process.env, {
  RESEND_API_KEY: "mock", CONTACT_FROM_EMAIL: "sender@example.test", CONTACT_TO_EMAIL: "owner@example.test",
})
const messages = []
global.fetch = async (url, options) => {
  assert.equal(String(url), "https://api.resend.com/emails")
  messages.push(JSON.parse(options.body))
  return Response.json({ id: "mock" })
}
const { POST } = require("../app/api/contact/route.ts")
async function run() {
  for (const subject of ["Other", "UI/UX design access"]) {
    const payload = { subject, name: "Test User", email: "visitor@example.test",
      message: "Please review <example>", project: subject === "Other" ? undefined : "move-it" }
    const response = await POST(new Request("https://example.test/api/contact", { method: "POST", headers: { origin: "https://example.test" }, body: JSON.stringify(payload) }))
    assert.equal(response.status, 200)
    const message = messages.at(-1)
    assert.equal(message.reply_to, payload.email)
    assert.ok([message.to].flat().includes(process.env.CONTACT_TO_EMAIL))
    assert.ok(message.html.includes("&lt;example&gt;"))
    if (payload.project) assert.ok(message.subject.includes("Move It"))
  }
  assert.equal(messages.length, 2)
  console.log("Contact and design email serialization passed")
}
run().catch(error => { console.error(error); process.exitCode = 1 })
