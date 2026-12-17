type Bucket = { count: number; resetTime: number }

const buckets = new Map<string, Bucket>()

const WINDOW_MS = 60 * 60 * 1000
let nextCleanup = 0

/** Best-effort limit. Serverless isolates do not share this map. */
function allowRequest(ip: string, limit: number) {
  const now = Date.now()
  if (now >= nextCleanup) {
    for (const [key, bucket] of buckets) {
      if (now >= bucket.resetTime) buckets.delete(key)
    }
    nextCleanup = now + WINDOW_MS
  }

  const current = buckets.get(ip)

  if (!current || now >= current.resetTime) {
    buckets.set(ip, { count: 1, resetTime: now + WINDOW_MS })
    return { ok: true as const }
  }

  if (current.count >= limit) {
    return { ok: false as const, retryAt: current.resetTime }
  }

  current.count += 1
  return { ok: true as const }
}

export const allowContact = (ip: string) => allowRequest("contact:" + ip, 5)
export const allowChat = (ip: string) => allowRequest("chat:" + ip, 15)
