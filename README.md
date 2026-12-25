# Shema Leandre · Software Engineer

[Visit the portfolio](https://shemaleandre.vercel.app) to explore backend systems, web applications, design and AI features through project case studies.

![Portfolio homepage in the light theme](docs/screenshots/home.jpg)

## What is inside

The [project index](https://shemaleandre.vercel.app/work) has 15 case studies. The first six appear on the homepage. The [design gallery](https://shemaleandre.vercel.app/design) contains six public mockups. Original design files require permission.

Capabilities link to confirmed examples. The chatbot answers questions from published data. Private CV access requires approval, expires after seven days and allows three downloads. The site supports light, dark and system themes. Image skeletons reserve space while the artwork loads.

| Design gallery · dark | Work index · light |
|---|---|
| ![Designs](docs/screenshots/gallery.jpg) | ![Project filters](docs/screenshots/work.jpg) |

## Install as an app

On a supported browser, choose **Install app** in the footer when offered. In Safari on iOS use Share → Add to Home Screen. Visit a page online before trying it offline. Some features, including forms, chat, private CV access and uncached images, require a connection.

## Architecture

| Area | Implementation |
|---|---|
| Pages | Next.js App Router, TypeScript and React in app/ |
| UI | Tailwind CSS, Framer Motion and accessible components in components/ |
| Content | Typed records in data/ and build-time generators in scripts/ |
| Messaging | Resend and optional Anthropic responses with local retrieval |
| Private files | Vercel Blob, signed access links and Redis counters |
| Offline | Workbox bundled locally with esbuild |

The prebuild step derives public answers, skill counts and static homepage sections. The FAQ and structured data use the same questions. A postbuild step hashes inline scripts in the generated static documents. Re-test this step on every framework upgrade.

## Getting started

Use Node 22 or 24, npm and Chrome for the browser checks. Copy .env.example to .env.local for optional integrations. Keep values out of version control.

```sh
npm ci
npm run dev
```

Run production checks before pushing.

```sh
npm run lint
npm run typecheck
npm run build
node --require tsx/cjs scripts/contact-smoke.cjs
node --require tsx/cjs scripts/cv-smoke.cjs
npm start
```

In a second terminal run the following against the production server. The chat test uses the local 15-question allowance.

```sh
npm run smoke
node scripts/chat-smoke.mjs http://127.0.0.1:3000
node scripts/responsive.mjs http://127.0.0.1:3000
node scripts/offline-smoke.mjs http://127.0.0.1:3000
```

## Publishing and configuration

Push a feature branch for a Vercel preview. Check it before merging to main. The linked project deploys main to production. Use the Hobby plan. Configure production values interactively with `vercel env add NAME production`.

- NEXT_PUBLIC_SITE_URL sets the canonical origin. NEXT_PUBLIC_CAL_URL is optional.
- CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL and RESEND_API_KEY enable mail. Use a verified sender for external recipients. With a sandbox sender the owner must forward approved links.
- CV_ACCESS_SECRET requires at least 32 random bytes encoded as text. Keep cv.pdf at the root of a private store with BLOB_READ_WRITE_TOKEN. Use KV_REST_API_URL and KV_REST_API_TOKEN or the UPSTASH_REDIS_REST equivalents.
- ANTHROPIC_API_KEY is optional. Without it chat uses the public knowledge index.
- NEXT_PUBLIC_SUPPORT_URL enables an optional hosted HTTPS link. Check provider onboarding and Rwanda payout eligibility directly with Buy Me a Coffee, Ko-fi or GitHub Sponsors before choosing one. A hosted page may also explain MTN MoMo or Airtel Money options. The portfolio does not process payments.

## Maintaining content

1. Add projects to data/projects.ts with unique slugs and ranks. Mark a stack confirmed only after verification. Refresh public images with `node scripts/capture.mjs rcil the-eye` and review desktop and mobile captures. Update the smoke expectations.
2. Add a design to data/design.ts, map artwork in data/design-shots.ts and set visibility explicitly. Keep private source files out of public/.
3. Add an approved certificate PDF and preview, then update data/certifications.ts. Review the public document for personal details first.
4. Add a skill to data/skills.ts, map an icon in components/capability-icons.tsx and cite dated work when available. Run `npm run chat:knowledge` and `node scripts/skills-readme.mjs` to refresh the table.

<!-- skills-start -->
### Skills

| Level | Skills |
|---|---|
| Learning | Swift, Django, REST API design, Authentication, Authorisation, System design, Testing, React Native, SwiftUI, LLM applications, Agentic AI workflows, Prompt design, Model evaluation, Safe AI deployment, Machine learning, Computer vision (ArcFace ONNX, MediaPipe), Web3 fundamentals, MySQL, Supabase, Schema design, Data structures and algorithms, ESP32, MQTT, Sensors, Real-time systems, Linux, Docker, CI/CD, Vercel, Render, Cloud deployment, Security basics, Figma, Interface design, User research basics, Accessibility, User flows, Wireframes, Prototyping, Design systems, Design-to-code handoff, Forex pairs and sessions, Leverage and risk management, Fundamental and technical analysis, Charts and economic indicators, Position sizing |
| Working | Java, Python, JavaScript, TypeScript, C++, Spring Boot, Node.js, React, Framer Motion, Tailwind CSS, LangChain, PostgreSQL, Servo control, Git and GitHub |
| Proficient | Next.js |
| Advanced | None listed |

Finance and Markets covers educational analysis only. No trading results or financial advice are offered.
<!-- skills-end -->

## Performance, accessibility and security

Production mobile Lighthouse baseline at commit 423bde8, median of five runs before the offline update.

| Performance | Accessibility | Best practices | SEO |
|---|---|---|---|
| 91 | 100 | 100 | 100 |

Public pages are prerendered with local fonts, responsive images and deferred interactions. Keyboard navigation, reduced motion and no-JavaScript content are tested separately. Review [security reporting and repository settings](SECURITY.md). The offline worker excludes APIs, CV paths, submissions and query strings. Use /health and /api/health to check connectivity independently of the full homepage.

## Commit conventions

Use `type(scope): imperative summary` with a lowercase verb, fewer than 72 characters and one concern per commit. Explain non-obvious tradeoffs in the body. Use real timestamps. Enable the local template with `git config commit.template .gitmessage`.

## Roadmap

Verify the remaining project stacks, replace the two labeled previews when real captures are available and review the email sending domain.

## Contact

[Email](mailto:iamshemaleandre@gmail.com) · [GitHub](https://github.com/leandre000) · [LinkedIn](https://www.linkedin.com/in/shema-leandre-122768454) · [X](https://x.com/shema_Leandre) · [Instagram](https://www.instagram.com/leandre.rw)

## License

All rights reserved for code and content. See [LICENSE](LICENSE).
