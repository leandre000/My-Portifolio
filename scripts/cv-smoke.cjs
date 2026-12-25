/* eslint-disable @typescript-eslint/no-require-imports */
// Run in its own process with node --require tsx/cjs scripts/cv-smoke.cjs
const assert = require("node:assert/strict")
const origin = "https://example.test"
Object.assign(process.env, {
  NEXT_PUBLIC_SITE_URL: origin, CV_ACCESS_SECRET: require("node:crypto").randomUUID(),
  CONTACT_TO_EMAIL:"owner@example.test", CONTACT_FROM_EMAIL:"mail@example.test",
  RESEND_API_KEY:"mock", BLOB_READ_WRITE_TOKEN:"mock", KV_REST_API_URL:origin, KV_REST_API_TOKEN:"mock"
})
const emails = [], store = new Map()
let reads = 0
require("@vercel/blob").get = async () => {
  reads++
  return {statusCode:200,stream:new Response("mock file").body}
}
global.fetch = async (url,opts) => {
  if (String(url).startsWith("https://api.resend.com/")) {
    emails.push(JSON.parse(opts.body))
    return Response.json({id:"mock"})
  }
  assert.equal(url,origin)
  const [cmd,key,value,id] = JSON.parse(opts.body)
  let result
  if (cmd === "SET") store.set(key,value)
  else if (cmd === "GET") result = store.get(key) ?? null
  else if (cmd === "GETDEL") { result = store.get(key); store.delete(key) }
  else if (cmd === "EVAL") {
    const n = store.get(id) || 0
    if (key.includes("INCR")) { result = n+1; store.set(id,result) }
    else { result = n>0 ? 1 : 0; store.set(id,n-result) }
  } else throw Error(String(cmd))
  return Response.json({result})
}
const {POST,GET} = require("../app/api/cv/route.ts")
const request = fields => POST(new Request(origin+"/api/cv",{method:"POST",headers:{origin},body:new URLSearchParams(fields)}))
const details = {name:"Test User",email:"visitor@example.test",organisation:"Test",reason:"Review for a role"}
async function test() {
  assert.equal((await request({})).status,400)
  assert.equal((await request({website:"bot"})).status,200)
  assert.equal(emails.length,0)
  for (const action of ["approve","decline","expire"]) {
    assert.equal((await request(details)).status,200)
    const [approve,decline] = emails.at(-1).text.match(/https:\/\/\S+/g)
    const decide = url => request({token:new URL(url).searchParams.get("t")})
    assert.equal((await GET(new Request(approve))).status,200)
    if (action === "expire") {
      const now = Date.now
      Date.now = () => now()+8*86400000
      assert.equal((await decide(approve)).status,410)
      Date.now = now
      continue
    }
    const before = emails.length
    assert.equal((await decide(action === "approve" ? approve : decline)).status,200)
    assert.equal((await decide(approve)).status,410)
    assert.equal((await decide(decline)).status,410)
    if(action === "decline") { assert.equal(emails.length,before); continue }
    const url=emails.at(-1).text.split("\n").at(-1)
    assert.equal((await GET(new Request(url+"a"))).status,410)
    for (const status of [200,200,200,410]) assert.equal((await GET(new Request(url))).status,status)
  }
  assert.equal((await request(details)).status,429)
  assert.equal(reads,3)
  process.env.CONTACT_FROM_EMAIL = "Portfolio <onboarding@resend.dev>"
  store.clear()
  await request(details)
  const approve = emails.at(-1).text.match(/https:\/\/\S+/)[0]
  assert.equal((await request({token:new URL(approve).searchParams.get("t")})).status,200)
  assert.match(emails.at(-1).text,/Forward the message below only to visitor@example.test/)
  assert.ok([emails.at(-1).to].flat().includes("owner@example.test"))
  console.log("Simulated CV lifecycle passed")
}
test().catch(error => {console.error(error.message); process.exitCode=1})
