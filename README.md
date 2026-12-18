# Izere Shema Leandre

Portfolio for a software engineer in Kigali. Built with Next.js App Router, TypeScript, Tailwind CSS and Framer Motion.

## Run locally

Use Node.js 20 or newer.

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Run `npm run lint`, `npm run typecheck` and `npm run build` before deploying. Audit mobile performance against the production build served by `npm run start`.

Run `npm run smoke -- http://127.0.0.1:3000` against the started build. It reads case-study routes from the sitemap, verifies their order against the work index, and checks each case study and social image. Pass the production URL for the same checks after deploy.

## Contact email

Copy `.env.example` to `.env.local`.

| Variable | Value |
| --- | --- |
| `RESEND_API_KEY` | Server-only Resend API key. |
| `CONTACT_TO_EMAIL` | Destination inbox. Defaults to `iamshemaleandre@gmail.com`. |
| `CONTACT_FROM_EMAIL` | Address on a domain verified in Resend. |

For initial testing, use `onboarding@resend.dev` as the sender and the email registered to the Resend account as the destination. After verifying a sending domain, use an address on that domain and set the production destination. The API sets Reply-To to the visitor's email. The form allows five requests per hour per IP within each running instance. Vercel instances have independent counters.

## Portfolio chat

Set `ANTHROPIC_API_KEY` as a server-only Production secret in Vercel. Set `CHAT_MODEL` to override the default `claude-haiku-5-5`. The chatbot searches public portfolio and CV material when the model is unavailable. Its 15-per-hour IP limit applies within each running server instance. The build regenerates the server knowledge from an allowlist of public data and the CV PDF.

The design showcase uses the original `public/Mockups/Health-Link.png` board for HealthLink, with responsive AVIF and WebP variants in `public/mockup-media`. Other entries retain their verified content until a matching original is available. Unmatched originals in `public/Mockups` are ignored for releases. Keep private design references in `private/design-links.local.json` and share access only after approving a request.

The homepage features the six highest-ranked case studies. The complete ranked index, filters and More work archive live at `/work`. The four Common Queries and three references feed the build-time chatbot knowledge, with FAQ structured data generated from the same query file.

## Update the portfolio

- Run `node scripts/capture.mjs` with Chrome installed to refresh public project captures. Set `CAPTURE_CHROME` to an alternate Chrome executable when needed. Pass project slugs to retry only those captures. Master PNGs stay in the ignored `assets-src/` folder. No account is required or used by the capture script.
- Add a verified personal certificate to `data/certifications.ts` with its title, issuer and issue date. Put the public PDF in `public/certificates/` and its WebP preview in `public/certificates/previews/`. Extract only the portfolio owner's page from any multi-recipient document before publishing. The gallery at `/certifications` links to each PDF, and the smoke test checks those links.
- Add referees in `data/references.ts` once they agree to be listed. Add approved quotes in `data/testimonials.ts`. References remain available on request when the list is empty, and testimonials appear only after an entry is added.
- Run `node scripts/icons.mjs` to regenerate the SL browser, Apple and installable icons. The manifest is in `app/manifest.ts`.

- Add projects in `data/projects.ts`. Use a unique `slug` and numeric `rank`, and choose matching filters from `data/project-filters.ts`. The first four ranks get large cards. The work index, sitemap and next-project links follow the same ordering.
- Add authentic media to `public/work/<slug>/`. Set `hero.src` and each `screenshots[].src` to its public path. Each image needs descriptive alt text. Update the demo path in the face recognition project when the clip is ready.
- Keep short projects in `moreWork`. Check the destination before adding a public Live or Code link.
- Add public design exports to `public/design/` and update `data/design.ts` with the project slug, type, image and tools. Keep private links outside the public repository even when using the optional project metadata fields in a private copy.
- Add or edit questions in `data/faq.ts`. The home accordion and FAQ schema share that file.
- Run `node scripts/preview-projects.mjs` to regenerate the labelled interface and concept visuals in `data/interface-previews.json`. The PNG masters stay in `assets-src/`. Keep real captures for publicly available screens and replace illustrative views as genuine assets become available.
- Replace `public/Izere_Shema_Leandre_CV.pdf` when the CV changes. The hero and share card use the optimized portrait at `public/shema-leandre.webp`.

### Scheduling

Create an event type in Cal.com, set the duration and availability, and copy its public booking link. Set `NEXT_PUBLIC_CAL_URL` for Production in the Vercel project and redeploy. The hero scheduling button appears when the variable is set. The FAQ call button uses email in the meantime.

## Deploy

Use this directory as the Vercel project root, select the Next.js preset, and add the three contact environment variables. From this directory, run `vercel deploy` for a preview. Ship the production deployment after verifying email delivery, public links, and Lighthouse scores in the preview.

## Confirm before launch

| Project | Details to confirm |
| --- | --- |
| Guestroll | Solo or team scope and the exact stack. |
| HealthLink | Exact features and stack, including API, database and authentication. |
| RizeUp | Exact stack and how coach memory works across sessions. |
| RCIL | Exact stack. |
| TeleHealth | What shipped, your role, the exact stack, and a working consultation screen. |
| R-Seeds | Your role and the exact stack. |
| Face recognition | Full integration repository URL, if public. The case study links to the public ArcFace recognition code. Record a short demo. |
| THE EYE | Public demo URL, if it is available to share. |

## Asset checklist

Each case study should have a hero and three to five screenshots. Use sample data where appropriate.

| Project | Already captured | Still needed |
| --- | --- | --- |
| Guestroll | Event setup hero and invite entry | Mobile camera, host album controls, shared album or ZIP export |
| RizeUp | Public homepage hero and sign-in | Daily challenge, reflection journal, returning coach conversation, voice or video feedback |
| RCIL | Public homepage hero, programme cohorts, AI platform overview | Signed-in claim flags, counter-questions and data storefront |
| HealthLink | Portal sign-in hero and patient registration | Role dashboard, booking, institution management |
| Face recognition | | Tracking hero, face alignment, MediaPipe tracking, ESP32 rig, dashboard and a short video or GIF showing the rig responding |
| R-Seeds | Project listing hero | Donor project detail, donor or graduate sign-up, verification marker |
| TeleHealth | | Consultation hero, entry, consultation flow and consultation screen |
| THE EYE | | Decision-support hero, hazard map or feed, signal detail, operator view |

For Design, add one genuine export per slot in `data/design.ts`.
## Search Console and Bing

1. Add `https://shemaleandre.vercel.app/` as a URL-prefix property in Google Search Console.
2. Choose HTML tag verification. Save the tag’s content value as `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` in Vercel Production, redeploy, and verify the property. The tag is omitted when the variable is unset.
3. Submit `https://shemaleandre.vercel.app/sitemap.xml` under **Sitemaps**.
4. In Bing Webmaster Tools, import the verified property from Search Console or add the site and use its HTML meta tag. Save the Bing tag’s content value as `NEXT_PUBLIC_BING_SITE_VERIFICATION` and redeploy if using that method. Submit the same sitemap.
