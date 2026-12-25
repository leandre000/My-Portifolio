# Leandre Portfolio

## Local checks

Use Node 22 or 24. Run `npm ci`, `npm run lint`, `npm run typecheck`, `npm run build` and `npm start`.
With Chrome installed, run the following against a clean local server.

- `npm run smoke` checks the sitemap, featured order, galleries, certificate PDFs and removed CV URLs.
- `node scripts/chat-smoke.mjs http://127.0.0.1:3000` uses the entire hourly local chat allowance.
- `node scripts/responsive.mjs http://127.0.0.1:3000` checks overflow and headings in both themes and with JavaScript off.
- `node --require tsx/cjs scripts/cv-smoke.cjs` simulates email, Blob and Redis in an isolated process.

## Content

Edit data/projects.ts. Unique rank determines sitemap and index order. The first six appear on the homepage.
Use `node scripts/capture.mjs rcil the-eye umbrella-academy iwacu-hub` to refresh captures. Check both profiles before committing.
Original PNGs stay in ignored assets-src. Only optimised derivatives and the capture manifest belong in the release.
The knowledge build generates skill counts and public chatbot data. Confirm start years before publishing them.

## Private CV

Use a private Blob store containing cv.pdf at its root, a Redis database supporting GETDEL and EVAL, and a Resend sender verified for external delivery.
Add each production variable interactively with `vercel env add NAME production`. Never paste values in issues or logs.

- CV_ACCESS_SECRET must contain at least 32 random bytes encoded as text.
- BLOB_READ_WRITE_TOKEN, KV_REST_API_URL and KV_REST_API_TOKEN connect storage.
- RESEND_API_KEY, CONTACT_FROM_EMAIL and CONTACT_TO_EMAIL handle mail.
- ANTHROPIC_API_KEY is optional. Search works without it.

When using the Resend sandbox, approved external requests send forwarding instructions to the owner. A verified sender enables direct delivery. Redeploy after configuration. Test the owner confirmation, declined and expired links and a fourth download with dedicated test addresses.
Decision links require a POST. A failed email after consuming an approval requires a new request. Redact token query strings from logging.
Keep the public production origin in NEXT_PUBLIC_SITE_URL. Preview forms require their own matching origin and isolated test credentials.

## Domain migration

Keep https://shemaleandre.vercel.app until a new domain is chosen. In the Vercel project add the apex and www under Domains.
At the DNS provider set A @ to the exact IPv4 value Vercel displays and CNAME www to the displayed project target. Remove conflicting records only after checking what they serve.
Verify both names and certificates, select the apex as production, and set permanent redirects from www and the production vercel.app alias to the apex.
Set NEXT_PUBLIC_SITE_URL to the HTTPS apex, redeploy and verify a single redirect, canonical metadata, sitemap and robots. Leave preview URLs independent.
