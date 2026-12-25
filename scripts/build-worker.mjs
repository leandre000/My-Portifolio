import { build } from "esbuild"
import { randomUUID } from "node:crypto"

await build({
  entryPoints: ["scripts/service-worker.mjs"], outfile: "public/sw.js", bundle: true,
  target: "es2020", minify: true, legalComments: "inline",
  define: { RELEASE: JSON.stringify(process.env.VERCEL_GIT_COMMIT_SHA || randomUUID()),
    "process.env.NODE_ENV": '"production"' },
})
