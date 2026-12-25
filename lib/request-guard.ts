// Limit bytes as they arrive, including chunked requests without Content-Length.
export async function readSubmission(request: Request, limit: number) {
  const target = new URL(request.url)
  // Next normalizes loopback addresses to localhost in request.url.
  const host = request.headers.get("host") ?? target.host
  const expected = target.protocol + "//" + host
  const origin = request.headers.get("origin")
  const referrer = request.headers.get("referer")
  if (origin !== expected || (referrer && !referrer.startsWith(expected + "/"))) {
    return Response.json({ error: "Invalid origin" }, { status: 403 })
  }
  const tooLarge = () => Response.json({ error: "Request too large" }, { status: 413 })
  if (Number(request.headers.get("content-length")) > limit) return tooLarge()
  const reader = request.body?.getReader()
  if (!reader) return Response.json({ error: "Missing data" }, { status: 400 })
  const bytes = new Uint8Array(limit)
  let size = 0
  let expired = false
  const timeout = setTimeout(() => { expired = true; void reader.cancel().catch(() => undefined) }, 10000)
  try {
    for (;;) {
      const { done, value } = await reader.read()
      if (expired) return Response.json({ error: "Request timed out" }, { status: 408 })
      if (done) break
      if (size + value.byteLength > limit) {
        void reader.cancel().catch(() => undefined)
        return tooLarge()
      }
      bytes.set(value, size)
      size += value.byteLength
    }
    return new TextDecoder("utf-8", { fatal: true }).decode(bytes.subarray(0, size))
  } catch {
    return Response.json({ error: "Invalid data" }, { status: 400 })
  } finally {
    clearTimeout(timeout)
  }
}
