export const buildId = process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 12) || "local"
export const diagnosticHeaders = { "X-Robots-Tag": "noindex", "Cache-Control": "no-store" }
