# Leandre Portfolio

## Performance

- Keep original design exports in the local `public/Mockups` folder. Vercel excludes the unpublished originals. Run `node scripts/build-design-mockups.mjs` to regenerate the responsive AVIF and WebP assets and image metadata. The generated copies are served from `public/mockup-media`.
- The homepage portrait uses responsive files from `public/portraits`. Featured project screenshots load near the viewport. Certificates and the full design gallery load on their own routes.
- Before deployment, run `npm run lint`, `npm run build`, and `npm run typecheck`. Check the build table for static portfolio routes and investigate first-load JavaScript above 200 kB. Review the size of tracked `public` assets separately from ignored source files.
- Start the production build with `npm run start` and run `npm run smoke -- http://localhost:3000`. Check the homepage, work, design, and CV pages with an empty cache, Fast 3G, and JavaScript disabled. Repeat the HTTP checks and five mobile Lighthouse runs on production.
