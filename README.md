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

## Update the portfolio

- Run `node scripts/capture.mjs` with Chrome installed to refresh public project captures. Set `CAPTURE_CHROME` to an alternate Chrome executable when needed. Pass project slugs to retry only those captures. Master PNGs stay in the ignored `assets-src/` folder. No account is required or used by the capture script.
- Add verified certificates, references and testimonials to their typed files in `data/`. Set `NEXT_PUBLIC_CAL_URL` in Vercel if a scheduling link should appear.

- Add projects in `data/projects.ts`. Use a unique `slug` and numeric `rank`, and choose matching filters from `data/project-filters.ts`. The first four ranks get large cards. The work index, sitemap and next-project links follow the same ordering.
- Add authentic media to `public/work/<slug>/`. Set `hero.src` and each `screenshots[].src` to its public path. Each image needs descriptive alt text. Update the demo path in the face recognition project when the clip is ready.
- Keep short projects in `moreWork`. Check the destination before adding a public Live or Code link.
- Add public design exports to `public/design/` and update `data/design.ts` with the project slug, type, image and tools. Keep private links outside the public repository even when using the optional project metadata fields in a private copy.
- Add or edit questions in `data/faq.ts`. Both accordions and the FAQ schema share that file.
- When a public site shows only a loader, label any illustrative assets as an interface preview. The TeleHealth preview source is `scripts/previews/telehealth.html` and the capture command renders it when the public route only shows its opening screen.
- Replace `public/Izere_Shema_Leandre_CV.pdf` when the CV changes. The hero and share card use the optimized portrait at `public/shema-leandre.webp`.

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
